#!/usr/bin/env node
/**
 * 把一批已有 Markdown 导入本博客。
 *
 *   node scripts/import.mjs <源目录> --category src-shilu [--dry]
 *
 * 做四件事：
 *  1. 递归找 *.md（跳过 node_modules、.git、以 _ 开头的目录）
 *  2. 已有 frontmatter 的跳过（不覆盖你手写的元数据）
 *  3. 没有的补 title / pubDate / category / tags / draft
 *  4. 正文开头的第一个 "# 标题" 去掉（避免和页面 h1 重复）
 *
 * 日期取文件修改时间，可在导入后手工校正。
 */
import { readdir, readFile, stat, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const catIndex = args.indexOf('--category');
const category = catIndex >= 0 ? args[catIndex + 1] : null;
const source = args.find((a, i) => !a.startsWith('--') && i !== catIndex + 1);

if (!source || !category) {
  console.error('用法：node scripts/import.mjs <源目录> --category <栏目id> [--dry]');
  process.exit(1);
}

const target = path.join('src', 'content', 'posts', category);
const SKIP = new Set(['node_modules', '.git', 'dist', '.astro', '.obsidian']);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_') || SKIP.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (entry.name.toLowerCase().endsWith('.md')) out.push(full);
  }
  return out;
}

function slugify(name) {
  const slug = name
    .replace(/\.md$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return slug;
}

function stripLeadingH1(body) {
  const lines = body.split(/\r?\n/);
  let i = 0;
  while (i < lines.length && lines[i].trim() === '') i += 1;
  if (lines[i] && /^#\s+/.test(lines[i])) {
    const title = lines[i].replace(/^#\s+/, '').trim();
    return { title, body: lines.slice(i + 1).join('\n').replace(/^\s*\n/, '') };
  }
  return { title: null, body };
}

function yamlString(value) {
  return `"${String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

const files = await walk(path.resolve(source));
const stamp = new Date();
const seen = new Set();
let imported = 0;
let skipped = 0;

await mkdir(target, { recursive: true });

for (const [index, file] of files.entries()) {
  const raw = await readFile(file, 'utf8');
  if (/^---\r?\n/.test(raw)) {
    skipped += 1;
    continue;
  }

  const info = await stat(file);
  const { title: h1, body } = stripLeadingH1(raw);
  const title = h1 || path.basename(file).replace(/\.md$/i, '');
  const date = new Date(info.mtime).toISOString().slice(0, 10);

  let slug = slugify(path.basename(file));
  if (!slug) slug = `post-${String(index + 1).padStart(2, '0')}`;
  while (seen.has(slug)) slug = `${slug}-2`;
  seen.add(slug);

  const description = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('#') && !line.startsWith('```') && !line.startsWith('>'));
  const frontmatter = [
    '---',
    `title: ${yamlString(title)}`,
    `description: ${yamlString((description || '').slice(0, 90))}`,
    `pubDate: ${date}`,
    `category: ${category}`,
    'tags: []',
    'draft: false',
    '---',
    '',
  ].join('\n');

  const output = path.join(target, `${slug}.md`);
  if (!dry) await writeFile(output, frontmatter + body, 'utf8');
  imported += 1;
  console.log(`${dry ? '[dry] ' : ''}${path.relative(process.cwd(), output)}  <-  ${title}`);
}

console.log(`\n共 ${files.length} 个文件：导入 ${imported}，跳过（已有 frontmatter）${skipped}`);
if (dry) console.log('这是预览，去掉 --dry 才会真正写入。');
if (imported > 0 && !dry) console.log('接着跑 npm run build 检查，日期和 tags 建议人工过一遍。');

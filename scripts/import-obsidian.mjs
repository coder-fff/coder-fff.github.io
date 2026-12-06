#!/usr/bin/env node
/**
 * 导入 Obsidian 笔记：抽图片 + 转 WebP + 改写 wiki 链接 + 补 frontmatter。
 *
 *   node scripts/import-obsidian.mjs scripts/import-map.json [--dry]
 *
 * 配置格式：
 * {
 *   "attachDir": "E:/knowledge base/渗透测试/attachments",
 *   "items": [
 *     { "file": "信息收集.md", "slug": "xinxi-shouji", "category": "xuexi-biji",
 *       "title": "…", "description": "…", "tags": ["…"], "pubDate": "2026-09-29" }
 *   ]
 * }
 *
 * 图片落在 public/images/<slug>/img-01.webp，正文里的
 *   ![[Pasted image 123.png]]  →  ![图 1](/images/<slug>/img-01.webp)
 *   ![[Pasted image 123.png|700]] → <img src="/images/<slug>/img-01.webp" width="700" alt="图 1">
 *
 * Obsidian callout 会转成带粗体标题的引用块：
 *   > [!warning] 前提        →   > **前提**
 */
import { readFile, writeFile, mkdir, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

/** Obsidian callout → 普通引用块（标题加粗） */
const CALLOUT_DEFAULT = {
  note: '说明',
  info: '说明',
  tip: '提示',
  hint: '提示',
  important: '要点',
  warning: '注意',
  caution: '注意',
  danger: '警告',
  question: '疑问',
  quote: '摘录',
  example: '示例',
  todo: '待办',
};

function convertCallouts(body) {
  return body.replace(
    /^([ \t]*)>[ \t]*\[!(\w+)\][ \t]*([^\n]*)$/gm,
    (whole, indent, type, title) => {
      const label = (title || '').trim() || CALLOUT_DEFAULT[type.toLowerCase()] || '';
      return label ? `${indent}> **${label}**` : `${indent}>`;
    },
  );
}

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const onlyIndex = args.indexOf('--only');
const only = onlyIndex >= 0 ? args[onlyIndex + 1] : null;
const configPath = args.find(
  (a, i) => !a.startsWith('--') && i !== onlyIndex + 1 && i - 1 !== onlyIndex,
);
if (!configPath) {
  console.error('用法：node scripts/import-obsidian.mjs <config.json> [--only 文件名] [--dry]');
  process.exit(1);
}

const config = JSON.parse(await readFile(configPath, 'utf8'));
const attachDir = config.attachDir;
const width = config.maxWidth ?? 1100;
const quality = config.quality ?? 88;

const yamlString = (v) => `"${String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;

/** 正文开头的一级标题去掉，避免和页面 h1 重复 */
function stripLeadingH1(body) {
  const lines = body.split(/\r?\n/);
  let i = 0;
  while (i < lines.length && lines[i].trim() === '') i += 1;
  if (lines[i] && /^#\s+/.test(lines[i])) {
    return lines.slice(i + 1).join('\n').replace(/^\s*\n/, '');
  }
  return body;
}

const report = [];
let outBytes = 0;

const targets = only ? config.items.filter((it) => it.file === only || it.slug === only) : config.items;
if (only && targets.length === 0) {
  console.error(`配置里没有匹配 "${only}" 的条目`);
  process.exit(1);
}

for (const item of targets) {
  const srcPath = path.isAbsolute(item.file)
    ? item.file
    : path.join(config.sourceDir ?? '', item.file);
  const raw = await readFile(srcPath, 'utf8');
  const body0 = /^---\r?\n/.test(raw) ? raw.replace(/^---[\s\S]*?\r?\n---\r?\n/, '') : raw;

  // 1) 收集图片引用（按出现顺序编号，同一张图多次引用复用同一编号）
  const used = new Map();
  const resolved = [];
  const missing = [];

  const bodyWithBlank = convertCallouts(stripLeadingH1(body0)).replace(
    /!\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g,
    (whole, name, opts) => {
      const fileName = name.trim();
      let index = used.get(fileName);
      if (index === undefined) {
        index = used.size + 1;
        used.set(fileName, index);
        resolved.push({ fileName, index, opts: opts ? opts.trim() : null });
      }
      return `\u0000IMG${index}\u0000`;
    },
  );

  // 2) 处理图片：转 WebP、限宽
  const outDir = path.join('public', 'images', item.slug);
  const images = [];
  if (resolved.length > 0 && !dry) await mkdir(outDir, { recursive: true });

  for (const img of resolved) {
    const from = path.join(item.attachDir ?? attachDir, img.fileName);
    const outName = `img-${String(img.index).padStart(2, '0')}.webp`;
    try {
      const buf = await readFile(from);
      const meta = await sharp(buf).metadata();
      const target = Math.min(meta.width ?? width, width);
      if (!dry) {
        const info = await sharp(buf)
          .resize({ width: target, withoutEnlargement: true })
          .webp({ quality })
          .toFile(path.join(outDir, outName));
        outBytes += info.size;
      }
      images.push({
        name: img.fileName,
        out: `/images/${item.slug}/${outName}`,
        from: meta.width,
        to: target,
        bytes: buf.length,
      });
    } catch {
      missing.push(img.fileName);
      images.push({ name: img.fileName, out: null, opts: img.opts });
    }
  }

  // 3) 回填图片标记
  let body = bodyWithBlank.replace(/\u0000IMG(\d+)\u0000/g, (whole, n) => {
    const img = images[Number(n) - 1];
    if (!img || !img.out) return whole;
    const size = img.opts && /^\d+$/.test(img.opts) ? Number(img.opts) : null;
    if (size) {
      return `<img src="${img.out}" width="${size}" alt="图 ${n}" loading="lazy" />`;
    }
    return `![图 ${n}](${img.out})`;
  });

  // 4) frontmatter
  const date = item.pubDate ?? new Date((await stat(srcPath)).mtime).toISOString().slice(0, 10);
  const front = [
    '---',
    `title: ${yamlString(item.title)}`,
    `description: ${yamlString(item.description ?? '')}`,
    `pubDate: ${date}`,
    `category: ${item.category}`,
    `tags: [${(item.tags ?? []).map((t) => yamlString(t)).join(', ')}]`,
    'draft: false',
    '---',
    '',
    '',
  ].join('\n');

  const target = path.join('src', 'content', 'posts', item.category, `${item.slug}.md`);
  if (!dry) {
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, front + body, 'utf8');
  }

  const savedBytes = images.reduce((s, i) => s + (i.bytes ?? 0), 0);
  report.push({
    file: item.file,
    target: path.relative(process.cwd(), target),
    images: images.filter((i) => i.out).length,
    missing,
    srcMB: +(savedBytes / 1048576).toFixed(1),
  });
  console.log(
    `${dry ? '[dry] ' : ''}${report.at(-1).target}  ←  ${item.file}  (${images.filter((i) => i.out).length} 图${missing.length ? `, 缺 ${missing.length}` : ''})`,
  );
}

if (!dry) {
  const total = report.reduce((s, r) => s + r.srcMB, 0);
  console.log(
    `\n导入 ${report.length} 篇，原图 ${total.toFixed(1)} MB → public/images 共 ${(outBytes / 1048576).toFixed(1)} MB`,
  );
}

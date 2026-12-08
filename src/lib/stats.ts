import fs from 'node:fs';
import path from 'node:path';
import type { Post } from './posts';

const IMAGE_DIR = path.join(process.cwd(), 'public', 'images');
const IMAGE_EXT = new Set(['.webp', '.png', '.jpg', '.jpeg', '.gif', '.avif']);

function countImages(dir: string): number {
  if (!fs.existsSync(dir)) return 0;
  let total = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      total += countImages(full);
    } else if (IMAGE_EXT.has(path.extname(entry.name).toLowerCase())) {
      total += 1;
    }
  }
  return total;
}

/**
 * 字数：先剥掉图片与链接语法（不然本地路径也会被算进字数），
 * 再去掉空白，按字符计。中文一个字算一个，英文一个词根算若干字符。
 */
function countChars(body: string): number {
  return body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(```|~~~).*$/gm, '')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/[*_`>|]/g, '')
    .replace(/\s+/g, '').length;
}

export interface SiteStats {
  posts: number;
  chars: number;
  images: number;
}

export function computeStats(posts: Post[]): SiteStats {
  const chars = posts.reduce((sum, post) => sum + countChars(post.body ?? ''), 0);
  return { posts: posts.length, chars, images: countImages(IMAGE_DIR) };
}

/** 3.7万 这种写法，四位数以内保持原样。 */
export function formatCount(value: number): string {
  if (value < 10000) return String(value);
  const wan = value / 10000;
  return `${wan >= 100 ? Math.round(wan) : wan.toFixed(1)}万`;
}

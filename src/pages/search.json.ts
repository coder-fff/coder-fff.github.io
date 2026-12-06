import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { getCategory } from '../data/categories';
import { postPath } from '../lib/paths';
import { isoDate } from '../lib/dates';

/** 去掉 Markdown 语法，只留可搜索的纯文本；截断避免索引过大。 */
function plainText(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^>\s?/gm, ' ')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/[*_~`|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1600);
}

export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const items = posts.map((post) => ({
    title: post.data.title,
    url: postPath(post.id),
    category: getCategory(post.data.category).name,
    date: isoDate(post.data.pubDate),
    description: post.data.description,
    tags: post.data.tags,
    text: plainText(post.body ?? ''),
  }));

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};

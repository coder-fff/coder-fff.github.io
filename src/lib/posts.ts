import { getCollection, type CollectionEntry } from 'astro:content';
import { getCategory, type CategoryId } from '../data/categories';

export type Post = CollectionEntry<'posts'>;

/** 时间倒序：新的在前。同日按 id 排，保证每次构建顺序稳定。 */
export function compareByDateDesc(a: Post, b: Post): number {
  const delta = b.data.pubDate.getTime() - a.data.pubDate.getTime();
  if (delta !== 0) return delta;
  return a.id.localeCompare(b.id);
}

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => data.draft !== true);
  return posts.sort(compareByDateDesc);
}

export function postsInCategory(posts: Post[], id: CategoryId): Post[] {
  return posts.filter((post) => post.data.category === id).sort(compareByDateDesc);
}

export function countInCategory(posts: Post[], id: CategoryId): number {
  return posts.reduce((total, post) => (post.data.category === id ? total + 1 : total), 0);
}

/** 同栏目内的上一篇 / 下一篇，用于连续阅读；跨栏目不串。 */
export function neighbors(
  posts: Post[],
  current: Post,
): { prev: Post | undefined; next: Post | undefined } {
  const sequence = postsInCategory(posts, current.data.category);
  const index = sequence.findIndex((post) => post.id === current.id);
  return {
    prev: index > 0 ? sequence[index - 1] : undefined,
    next: index >= 0 && index < sequence.length - 1 ? sequence[index + 1] : undefined,
  };
}

export function categoryLabel(post: Post): string {
  return getCategory(post.data.category).name;
}

/** 首页取最近 N 篇 */
export function recentPosts(posts: Post[], limit = 8): Post[] {
  return posts.slice(0, limit);
}

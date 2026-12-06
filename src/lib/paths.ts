/**
 * 所有站内链接都过这里。BASE_URL 在用户站是 "/"，
 * 若以后改成项目仓库（/<repo>/），只改 astro.config.mjs 的 base，这里自动跟随。
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function withBase(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function postPath(id: string): string {
  return withBase(`/posts/${id}/`);
}

export function categoryPath(id: string): string {
  return withBase(`/heji/${id}/`);
}

export const homePath = withBase('/');
export const catalogPath = withBase('/heji/');

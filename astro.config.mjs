// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 用户站：仓库名必须是 <用户名>.github.io，站点才发布在域名根路径。
// TODO(deploy): 把 site 换成你的真实地址，例如 https://hackerx.github.io
export default defineConfig({
  site: 'https://USERNAME.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});

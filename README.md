# molt's blog · Astro + GitHub Pages

个人 SRC 挖洞记录站。Astro 静态构建，GitHub Actions 自动部署到 GitHub Pages，无数据库、无服务器。

线上地址：https://coder-fff.github.io

## 想改的话，主要看这三个文件

| 文件 | 改什么 |
| --- | --- |
| `astro.config.mjs` | `site`（当前 `https://coder-fff.github.io`）、`base` |
| `src/data/site.ts` | 站名、署名、简介、头像、免责声明、社交链接 |
| `src/data/categories.ts` | 栏目名称与顺序（改 `id` 会让已有文章路径失效） |

换头像就是把 `public/avatar.jpg` 换掉；不要头像就把 `site.ts` 里的 `avatar` 留空，会回退成 `</>` 字母标。

## 本地开发

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 产物在 dist/
npm run preview  # 预览构建结果
```

## 写文章

新建 `src/content/posts/<栏目id>/<文件名>.md`，URL 就是 `/posts/<栏目id>/<文件名>/`。

```md
---
title: "标题"
description: "列表页和 SEO 用的摘要，一两句"
pubDate: 2026-12-06
category: shentou-shizhan
tags: ["未授权访问", "信息收集"]
draft: false
---
```

- `category` 必须是 `src/data/categories.ts` 里的 `id`，写错构建会直接报错。
- `draft: true` 的文章不会出现在任何页面，但保留在仓库里。
- 文件名建议用英文或拼音，改文件名等于改 URL。
- 代码块用 ``` 围栏，构建时由 Shiki 预渲染高亮，访客不需要加载 JS。

## 批量导入已有 Markdown

把文件按栏目放进 `src/content/posts/<栏目id>/`，缺 frontmatter 的用 `scripts/import.mjs` 补齐（标题取首个 `#` 或文件名，日期取文件修改时间），再手工校正：

```bash
node scripts/import.mjs <你的目录> --category xuexi-biji --dry   # 先预览
node scripts/import.mjs <你的目录> --category xuexi-biji         # 再写入
```

三个栏目：`xuexi-biji` 学习笔记、`bachang-fupan` 靶场复盘、`shentou-shizhan` 渗透实战。

### 从 Obsidian 笔记导入（带图片）

Obsidian 的图片是 `![[xxx.png]]` 这种 wiki 链接，上面的 `import.mjs` 不认识。用专用脚本：

```bash
node scripts/import-obsidian.mjs scripts/import-map.json --dry   # 先看清单
node scripts/import-obsidian.mjs scripts/import-map.json         # 真正写入
```

配置写在 `scripts/import-map.json`：源目录、`attachDir` 附件目录，以及每篇的 `file` / `slug` / `category` / `title` / `description` / `tags`。脚本会：

1. 把 `![[图]]` 抽到 `public/images/<slug>/img-NN.webp`（限宽 1100、质量 88；实测 18.4 MB 原图压到 1.9 MB）
2. `![[图|700]]` 这种带宽度的写法转成 `<img width="700">`
3. 补 frontmatter，并去掉正文开头与页面 h1 重复的一级标题


## 搜索

构建时由 `src/pages/search.json.ts` 生成 `/search.json`（标题、摘要、标签、栏目、正文纯文本，每篇截断 1600 字），前端在 `SearchDialog.astro` 里做纯本地匹配，没有第三方服务，也不上传任何数据。

- 入口：头部「搜索」按钮，或 `Ctrl K` / `⌘ K`，或在页面任意处按 `/`
- 匹配：空格分词后要求全部命中；标题 > 标签 > 栏目 > 摘要 > 正文的加权排序
- 交互：↑↓ 选择、Enter 打开、Esc 关闭；关键词在标题和摘要里高亮
- 索引体积：6 篇约 11 KB，100 篇大约 150 KB，首次打开弹层时才加载

## 部署

1. 在 GitHub 建一个名为 `<你的用户名>.github.io` 的仓库（必须是这个格式，站点才会发布在域名根路径）。
2. 推到 `main` 分支。
3. 仓库 `Settings → Pages → Build and deployment → Source` 选 **GitHub Actions**。
4. 之后每次 push 都会自动构建部署，地址是 `https://<用户名>.github.io`。

> 第 3 步不能省。若 Source 仍是 `Deploy from a branch`，GitHub 会另起一个 Jekyll 构建，它发布的是仓库源码（没有 `index.html`），一旦它在 Actions 之后完成，成品就被覆盖成 404。判断方法：`GET /repos/{owner}/{repo}/pages` 返回的 `build_type` 应为 `workflow`，是 `legacy` 就说明还没切。

日常写文章的流程就是：`src/content/posts/<栏目>/` 下加一个 `.md` → commit → push，剩下的交给 Actions。

如果你想绑自定义域名：仓库根目录加 `CNAME` 文件写域名，DNS 加一条 `CNAME` 指向 `<用户名>.github.io`，并在 Pages 里勾上 Enforce HTTPS。

## 发布前自查

- [ ] 厂商名、域名、账号、员工信息全部脱敏（自建靶场的私有网段可直接保留）
- [ ] 未修复漏洞不写可直接利用的细节
- [ ] 页脚免责声明与事实一致（`src/data/site.ts`）
- [ ] `npm run build` 本地通过

## 目录结构

```
src/
  content.config.ts        文章 schema
  content/posts/<栏目>/     Markdown 正文
  data/site.ts             站点身份
  data/categories.ts       栏目与顺序
  layouts/BaseLayout.astro 页面骨架、主题切换
  components/              头部、侧栏、列表、页脚、搜索弹层
  pages/                   首页、合集、栏目、文章、404、search.json
  lib/                     排序、路径、日期
  pages/search.json.ts     构建期生成搜索索引
  styles/global.css        设计令牌与排版
public/                    favicon 等原样拷贝的资源
```

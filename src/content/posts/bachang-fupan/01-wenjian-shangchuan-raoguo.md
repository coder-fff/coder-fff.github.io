---
title: "漏洞复现：一个文件上传绕过点从环境搭建到 getshell"
description: "以 CVE-XXXX-XXXX 为例的本地复现流程：Docker 起环境、定位校验逻辑、构造绕过 payload、验证影响面。"
pubDate: 2026-12-01
category: bachang-fupan
tags: ["文件上传", "复现", "Docker"]
draft: false
---

> 示例文章。请替换成你自己复现过的漏洞，并确认漏洞已修复或已公开足够细节再发布。

## 环境

尽量用官方镜像，省掉一半排错时间：

```yaml
services:
  app:
    image: vendor/app:1.2.3
    ports: ["8080:8080"]
    environment:
      - DB_HOST=db
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
```

`docker compose up -d` 之后访问 `http://127.0.0.1:8080`，默认口令在镜像 README 里。

## 定位校验逻辑

上传点在校验扩展名时用了黑名单，且只取第一个 `.` 之后的部分：

```php
$ext = substr($filename, strpos($filename, '.') + 1);
if (in_array($ext, ['php', 'phtml', 'php5'])) {
    die('not allowed');
}
```

文件名 `shell.php.jpg` 会被判成 `jpg`，而中间件按最后一个点解析，于是 `shell.php.jpg` 实际以 php 执行。

## 验证

```bash
curl -F "file=@shell.php.jpg;filename=shell.php.jpg" http://127.0.0.1:8080/upload
```

返回路径后访问，命令执行成功。**只在自己的容器里验证，不要对线上环境做这一步。**

## 影响面判断

- 需要登录后才能上传 → 中危
- 上传目录可执行 → 高危
- 有 WAF 但仅检测 Content-Type → 可绕过

## 修复建议

改为扩展名白名单 + 重命名存储 + 上传目录禁用解析，三者缺一不可。

## 参考

- 官方安全公告（补上链接）
- 厂商修复 commit（补上链接）

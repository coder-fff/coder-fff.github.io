---
title: "一个 40 行的小脚本：把一批 URL 的指纹和标题一次收齐"
description: "不用重型扫描器，只做三件事：并发探活、抓标题、按关键字打标签，输出成能直接粘进报告的表。"
pubDate: 2026-12-04
category: xuexi-biji
tags: ["Python", "指纹", "脚本"]
draft: false
---

> 示例文章。工具类文章建议附完整代码和已知限制。

## 为什么自己写

`httpx`、`whatweb` 已经很好用了，我需要的只是**在它们之间少一次手工导出**：一条命令拿到“URL / 状态码 / 标题 / 命中关键字”，并且能直接进表格。

## 代码

```python
import asyncio, re, sys
import httpx

PROBES = {
    "spring": r"Whitelabel Error Page",
    "shiro": r"rememberMe=deleteMe",
    "swagger": r"Swagger UI",
    "jeecg": r"jeecg-boot",
}

async def probe(client, url):
    try:
        r = await client.get(url, follow_redirects=True, timeout=8)
    except Exception as exc:
        return (url, "-", "ERR", str(exc)[:40])
    title = re.search(r"<title>(.*?)</title>", r.text, re.S | re.I)
    title = (title.group(1).strip()[:40] if title else "")
    hits = [k for k, p in PROBES.items() if re.search(p, r.text, re.I)]
    return (url, r.status_code, title, ",".join(hits))

async def main(path):
    urls = [l.strip() for l in open(path) if l.strip()]
    async with httpx.AsyncClient(verify=False, headers={"User-Agent": "Mozilla/5.0"}) as c:
        for row in await asyncio.gather(*(probe(c, u) for u in urls)):
            print("\t".join(map(str, row)))

if __name__ == "__main__":
    asyncio.run(main(sys.argv[1]))
```

## 用法

```bash
python probe.py urls.txt | column -t -s $'\t' | less -S
```

## 已知限制

- 并发没做限速，别直接怼生产环境，会打到自己的 SRC 信誉
- 只读响应体前 64KB，大页面可能漏关键字
- 不跟随 JS 渲染，SPA 一律没标题

## 下一步

把 `PROBES` 换成从 YAML 读，规则和代码解耦，改指纹就不用动 py 文件。

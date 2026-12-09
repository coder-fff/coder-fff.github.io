---
title: "渗透前置知识-TCP,UDP,HTTP协议与端口号"
description: "端口号的作用与取值范围、TCP/UDP/HTTP 的分层关系与区别，以及 IP、域名和 DNS 各自负责什么。"
pubDate: 2026-12-09
category: xuexi-biji
tags: ["TCP", "UDP", "HTTP", "端口号", "DNS"]
draft: false
---

## 端口号

端口号是TCP/UDP协议中，用来区分同一台主机上不同服务的数字。

ip,域名找到主机,端口号找到服务

端口号范围:
0-65535 ，总共65536个

## TCP、UDP、HTTP 协议

互联网上很多数据通过HTTP协议传输，但HTTP只是应用层协议之-我们也听说过TCP、UDP协议，这俩是干啥的?

实际上HTTP通常寄托在TCP或UDP 上传输。有些数据交互也不用HTTP，比如直接通过工具连接数据库、Redis、SSH 服务器，底层常用TCP，但上层还有自己的协议。


### 传输流程

1 MySQL 协议 -> TCP -> IP  
2 SSH 协议 -> TCP -> IP  
3 Redis 协议 -> TCP -> IP

| 对比     | HTTP      | TCP                    | UDP              |
| ------ | --------- | ---------------------- | ---------------- |
| 所在层    | 应用层       | 传输层                    | 传输层              |
| 作用     | 规定请求/响应格式 | 可靠传输                   | 快速传输             |
| 是否连接   | 不关心       | 面向连接                   | 无连接              |
| 是否可靠   | 不负责       | 可靠                     | 不可靠              |
| 常见用途   | 网页、API    | HTTP/1.1、HTTPS、SSH、数据库 | DNS、直播、游戏、HTTP/3 |
| Burp 里 | 主要看它      | 底层连接                   | 底层连接             |
## ip,域名和DNS服务器

IP：机器的地址，用来找到主机。

域名：给人看的好记名字，比如 [example.com](https://example.com/)。

DNS 服务器：翻译官，把域名翻译成 IP。

一句话理解：域名给人看，IP给机器用，DNS服务器负责翻译。

![图 1](/images/qianzhi-xieyi-yu-duankou/img-01.webp)
---
title: "渗透前置知识-网站状态码"
description: "HTTP 状态码的五类划分与速查表：每个码的含义、常见场景，以及排查时该怎么看。"
pubDate: 2026-12-09
category: xuexi-biji
tags: ["HTTP", "状态码", "响应码"]
draft: false
---

## 定义
网站状态码也叫HTTP状态码，是服务器在HTTP响应第一行返回的三位数字

## 状态码五大分类
|开头|分类|含义|记忆|
|---|---|---|---|
|1xx|信息性|请求已收到，继续处理|信息|
|2xx|成功|请求成功处理|成功|
|3xx|重定向|需要进一步跳转|重定向|
|4xx|客户端错误|请求方有问题|客户端错|
|5xx|服务器错误|服务器有问题|服务器错|

## 状态码速查表
|状态码|含义|常见场景|
|---|---|---|
|100|Continue|继续发送请求体|
|101|Switching Protocols|协议切换，如 WebSocket|
|200|OK|请求成功|
|201|Created|创建成功|
|204|No Content|成功，但没有响应体|
|301|Moved Permanently|永久重定向|
|302|Found|临时重定向|
|304|Not Modified|缓存未修改|
|400|Bad Request|请求格式错误|
|401|Unauthorized|未认证|
|403|Forbidden|已认证但无权限|
|404|Not Found|资源不存在|
|405|Method Not Allowed|方法不允许|
|408|Request Timeout|请求超时|
|429|Too Many Requests|请求过多，被限速|
|500|Internal Server Error|服务器内部错误|
|502|Bad Gateway|网关错误|
|503|Service Unavailable|服务不可用|
|504|Gateway Timeout|网关超时|

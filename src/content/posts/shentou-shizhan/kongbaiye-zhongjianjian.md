---
title: "空白页，中间件如何渗透？"
description: "看起来空的页面也可能藏着后台路径：目录爆破字典命中率、以及用谷歌语法从浏览器留痕里翻出内部系统。"
pubDate: 2026-12-08
category: shentou-shizhan
tags: ["目录爆破", "谷歌语法", "隐藏路径"]
draft: false
---


## 下面图中的页面，其实有隐藏的路径

![图 1](/images/kongbaiye-zhongjianjian/img-01.webp)![图 2](/images/kongbaiye-zhongjianjian/img-02.webp)![图 3](/images/kongbaiye-zhongjianjian/img-03.webp)![图 4](/images/kongbaiye-zhongjianjian/img-04.webp)
## 1.使用密探，无影，dirsearch等工具进行fuzz爆破

主要看网站目录是否在爆破工具的字典内，并非百分百成功

![图 5](/images/kongbaiye-zhongjianjian/img-05.webp)

## 很骚的思路：谷歌语法
```
site:xxx.com
```
https://ght.se7ensec.cn/#

这些隐藏了路径的网站其实是内部工作人员使用的网站，对外不公开，但是公司内部人员在平时使用的时候，访问次数多了，就会被浏览器记录，那么使用谷歌语法进行搜索，就有概率找到隐藏的网站。
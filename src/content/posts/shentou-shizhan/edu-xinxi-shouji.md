---
title: "EDU特殊信息收集"
description: "面向教育网的专项信息收集：学号来源、统一认证默认口令、密保与改密逻辑，以及社交平台和 GitHub 上的泄露面。"
pubDate: 2026-12-08
category: shentou-shizhan
tags: ["EDU", "学号", "统一认证", "信息收集"]
draft: false
---

## 1.edu学号收集：

1.1 2024-2025全国大学学号
http://www.moe.gov.cn/srcsite/A05/s7505/202512/t20251225_1424488.html
![图 1](/images/edu-xinxi-shouji/img-01.webp)


1.2 拿到学号了如何渗透？

大部分大学的登录系统默认账号都是学号，密码是身份证后六位,通过上面的方法获得学生信息之后可以简单溯源其他信息
![图 2](/images/edu-xinxi-shouji/img-02.webp)
一些密保的信息也很好猜

![图 3](/images/edu-xinxi-shouji/img-03.webp)


还有就是利用逻辑漏洞绕过改密验证，比如说后端没有将人与手机号进行绑定，逻辑上只是验证手机号与验证码是否对应，那就可以抓包修改手机号，再用自己手机收到的验证码填上去，再发包，绕过验证

![图 4](/images/edu-xinxi-shouji/img-04.webp)

## 2.账号租赁

部分大学的图书馆系统就是要登统一身份认证的，可以在闲鱼上租一个号

注意：这属于钓鱼手段，平时src不建议使用，一般护网红队都是允许的，具体看项目规则

![图 5](/images/edu-xinxi-shouji/img-05.webp)

## 3. dy，ks，xhs等社交平台信息泄露
```
大学学生证失物招领
大学身份证失物招领
xxx大学录取通知书
```

## 4.学校官网信息泄漏
edu有一个规定，只要是官方泄露的身份证号，只要是没打码的，一条就收。
所以说对于官方泄露的各种证书中，如果泄露了身份证号可以直接提交，获取1rank，
要注意，必须是官方发布的，比如官网、官方小程序、官方app、官方公众号这种
第三方的不算!

![图 6](/images/edu-xinxi-shouji/img-06.webp)

## 5.github-泄漏密码
5.1 学校项目系统

直接github搜索目标大学的域名还有子域名，有概率有学生把帐号密码泄漏到github

```
"xxx.edu.cn"
"xxx.edu.cn" "password="
```
![图 7](/images/edu-xinxi-shouji/img-07.webp)

5.2 学生抢课、签到脚本-泄漏密码
```
"edu.cn" "password=" "抢课"  
"edu.cn" "抢课"  
"edu.cn" "签到"  
"edu.cn" "password"
```
![图 8](/images/edu-xinxi-shouji/img-08.webp)


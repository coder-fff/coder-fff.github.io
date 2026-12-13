---
title: "文件上传漏洞"
description: "前端校验、MIME 类型绕过、黑名单与白名单（图片马）四类绕过思路，快速判断黑白名单的方法，以及实战里只用 phpinfo 或 echo 证明解析、绝不上木马的边界。"
pubDate: 2026-12-13
category: xuexi-biji
tags: ["文件上传", "绕过", "webshell", "图片马"]
draft: false
---

文件上传漏洞是指Web应用程序在处理用户上传文件时，由于验证不严格或安全措施不足，导致攻击者能够上传恶意文件到服务器的一种安全漏洞。

```
<?php @eval($_POST['cmd']);?>
```

## 前端校验

这个方法知道就好，实战基本上用不到，先不说现在大部分网站都是后端校验，就算是前端校验，用的方法都是bp抓包，将png后缀改成php，因为禁用js会导致浏览器大部分功能不能使用，这个方法实战中纯鸡肋

### 禁用js

按f12,如图选择设置

![图 1](/images/wenjian-shangchuan-loudong/img-01.webp)

选择停用js

![图 2](/images/wenjian-shangchuan-loudong/img-02.webp)

### bp抓包

先写shell.php，里面写一句话木马，然后把后缀改成png

![图 3](/images/wenjian-shangchuan-loudong/img-03.webp)

然后bp抓包改回

![图 4](/images/wenjian-shangchuan-loudong/img-04.webp)

## MIME类型绕过

bp中将Content-Type类型改为后端校验合法的文件类型

![图 5](/images/wenjian-shangchuan-loudong/img-05.webp)

## 黑名单绕过

```
.phtml、.pht、.php2、.php3、.php4、.php5、.php6、.php7、.phar、.inc、.html、.htm、.cgi
、.phps
```

后端设置黑名单文件后缀校验时,可以修改冷门的后缀,尝试绕过检验,这些后缀同样会执行php代码

```
.htaccess（超文本访问）
```

```
AddType application/x-httpd-php .png
(意思是：告诉 Apache 服务器，把这目录下所有的 `.png` 图片，都当作 PHP 代码去执行)
```

## 白名单绕过--图片马

白名单是最难绕过的，所谓图片马需要同时存在文件解析漏洞和文件包含漏洞，本来有一个漏洞概率就低，两个一起更难遇到了，实战中遇到白名单校验基本没招。图片马学下制作思路就行。

## 实战快速判断黑白名单技巧

实战中我们需要快速判断这个网站后端是白名单校验还是黑名单校验  
方法很简单：  
随便上传一个绝对不存的的后缀的文件，如test.hcdau,  
如果上传成功，就是黑名单，  
失败就是白名单

## 实战测试边界

除了红队授权的项目，所有的src都是禁止上传webshell的，不要上传木马！不要上传木马！不要上传木马！  
实战中只需要证明文件可以解析就可以，比如说phpinfo或者echo的打印。

### phpinfo

使用方法:  
1.上传phpinfo.php到目标服务器  
2.通过浏览器访问: http://目标站点/上传路径/phpinfo.php  
3.如果看到PHP的配置信息页面，证明文件上传成功且PHP代码被执行
```
<?php phpinfo();?>
```
看到这个页面截个图就能交报告啦

![图 6](/images/wenjian-shangchuan-loudong/img-06.webp)

### echo 打印

使用方法同上
```
<?php echo "123"; ?>
```

![图 7](/images/wenjian-shangchuan-loudong/img-07.webp)

## 其他文件后缀

虽然靶场传的都是php文件的木马，但是实战中具体要看网页的后端是什么开发的，后端是php，你才能上传php的webshell。如果后端是jsp写的，那就需要上传jsp的webshell，要看菜下碟，别靶场打傻了。


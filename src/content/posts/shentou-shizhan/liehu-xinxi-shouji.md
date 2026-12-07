---
title: "信息收集"
description: "从根域名到边缘资产的五个方向：企业信息平台、ICP 备案、空间搜索引擎、小程序与 APP，以及证书和 C 段这类模糊资产。"
pubDate: 2026-12-07
category: shentou-shizhan
tags: ["信息收集", "子域名", "小程序", "FOFA"]
draft: false
---

## 1.根域名收集

### 1.1 爱企查，企查查，凤鸟(现在注册送五年svip)

![图 1](/images/liehu-xinxi-shouji/img-01.webp)

### 1.2 icp备案查询（https://beian.miit.gov.cn）
![图 2](/images/liehu-xinxi-shouji/img-02.webp)

### 1.3 站长之家（https://whois.chinaz.com/history）
可能可以用一个域名查出另一个域名，查出后要用icp备案查归属
![图 3](/images/liehu-xinxi-shouji/img-03.webp)


### 1.4 注册人反查
![图 4](/images/liehu-xinxi-shouji/img-04.webp)

### 1.5小蓝本
小蓝本可以搜集企业信息、小程序、app、网站、根域名  
![图 5](/images/liehu-xinxi-shouji/img-05.webp)

## 2.子域名收集

### 2.1 网络空间搜索引擎
1 Fofa [https://fofa.info/](https://fofa.info/)  
2 Hunter [https://hunter.qianxin.com/](https://hunter.qianxin.com/)  
3 360Quake [https://quake.360.net/quake/#/index](https://quake.360.net/quake/#/index)  
4 Shodon [https://www.shodan.io/dashboard](https://www.shodan.io/dashboard)

### 2.2 灯塔（一定要搭在公网vps服务器）

灯塔（ARL）是自动化资产侦察平台，子域、端口、指纹、站点截图一次跑完。部署在公网 VPS 才行，本地跑很多域名解析不到。


### 2.3 子域名挖掘机爆破
https://gitee.com/yemur/layer

![图 6](/images/liehu-xinxi-shouji/img-06.webp)


### 2.4 SSL证书获取子域名
https://myssl.com/

![图 7](/images/liehu-xinxi-shouji/img-07.webp)

### 2.5 oneforall

OneForAll 把子域名收集做成一条流水线：调用多个公开接口，再做爆破补充和存活验证，输出比单个接口全。


## 3. 微信小程序信息收集

### 3.1 微信直接搜小程序
![图 8](/images/liehu-xinxi-shouji/img-08.webp)


### 3.2 小蓝本
小蓝本搜到的app名，都可以在微信搜索搜一搜看看有没有对应的小程序

### 3.3 icp备案查询小程序
![图 9](/images/liehu-xinxi-shouji/img-09.webp)


### 3.4 搜不到的小程序
部分小程序pc端搜不到，手机端却可以搜到，可以手机转发pc在进行测试

### 3.5影子小程序appid跳转
反编译获取appid，然后使用appid进行跳转，找到隐藏资产

## 4.安卓APP信息收集
### 4.1 小蓝本

小蓝本按企业维度把 App、小程序、网站、根域名汇总在一起，适合一次性铺开资产面。


### 4.2 app版本

https://www.wandoujia.com/

在app老版本中，可能会存在app不加壳，并且可以正常使用。


### 4.3 app 提取资产

https://github.com/kelvinBen/AppInfoScanner

可以直接提取未加壳的app里面的所有url等信
```
python app.py android -i base.apk
```

![图 10](/images/liehu-xinxi-shouji/img-10.webp)

## 5. 边缘模糊资产
### 5.1icp备案号 fofa查询
![图 11](/images/liehu-xinxi-shouji/img-11.webp)
![图 12](/images/liehu-xinxi-shouji/img-12.webp)

### 5.2 SSL证书

![图 13](/images/liehu-xinxi-shouji/img-13.webp)![图 14](/images/liehu-xinxi-shouji/img-14.webp)![图 15](/images/liehu-xinxi-shouji/img-15.webp)![图 16](/images/liehu-xinxi-shouji/img-16.webp)


### 5.3 title
```
FOFA
title="xxx公司\学校"
```

### 5.4 body
```
FOFA
body="xxx公司\学校"
```

### 5.5 ICON图标hash

网站域名拼接 /favicon.ico获取icon图片再去fofa搜索

![图 17](/images/liehu-xinxi-shouji/img-17.webp)

### 5.6 C段查询

某些企业可能会买下c段其他的地址，c段内其他ip也可能属于这个公司

`x.x.x.0` 到 `x.x.x.255` 的**256个IP地址**

![图 18](/images/liehu-xinxi-shouji/img-18.webp)

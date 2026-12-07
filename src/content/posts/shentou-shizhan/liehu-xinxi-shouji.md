---
title: "猎洞实战：企业资产信息收集"
description: "从根域名到边缘资产的五个方向：企业信息平台、ICP 备案、空间搜索引擎、小程序与 APP，以及证书和 C 段这类模糊资产。"
pubDate: 2026-12-07
category: shentou-shizhan
tags: ["信息收集", "子域名", "小程序", "FOFA"]
draft: false
---

## 1.根域名收集

### 1.1 爱企查，企查查，凤鸟(现在注册送五年svip)

用企业全名查工商信息，页面里的「官网」字段往往就是根域名；凤鸟还能看到历史备案和对外投资，用来扩关联公司。

### 1.2 icp备案查询（https://beian.miit.gov.cn）

在工信部备案系统按单位名称或域名查备案主体，顺带能看到同一主体名下备案的其它域名，反查主体最快的一步。

### 1.3 站长之家（https://whois.chinaz.com/history）
可能可以用一个域名查出另一个域名，查出后要用icp备案查归属

### 1.4 注册人反查

拿注册人姓名或邮箱去反查名下其它域名，把「名字上看不出关系」的资产串起来。

### 1.5小蓝本
小蓝本可以搜集企业信息、小程序、app、网站、根域名  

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

### 2.4 SSL证书获取子域名
https://myssl.com/

### 2.5 oneforall

OneForAll 把子域名收集做成一条流水线：调用多个公开接口，再做爆破补充和存活验证，输出比单个接口全。

## 3. 微信小程序信息收集

### 3.1 微信直接搜小程序

微信里直接搜企业名或产品名，能捞到官方小程序；搜不到的先看 3.4、3.5 那两个路子。

### 3.2 小蓝本
小蓝本搜到的app名，都可以在微信搜索搜一搜看看有没有对应的小程序

### 3.3 icp备案查询小程序

小程序同样要备案，按备案主体反查，能看到同一主体已上架的其他小程序。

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

## 5. 边缘模糊资产
### 5.1icp备案号 fofa查询

拿到备案号后直接在 FOFA 搜 `icp="备案号"`，能捞出同一备案主体下的其他 IP 和站点。

### 5.2 SSL证书

按证书里的 Organization 或证书本身在测绘平台反查，能发现没挂在同一域名下的旁站。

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

### 5.6 C段查询

某些企业可能会买下c段其他的地址，c段内其他ip也可能属于这个公司

`x.x.x.0` 到 `x.x.x.255` 的**256个IP地址**


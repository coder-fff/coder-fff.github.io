---
title: "权限提升与权限维持工具汇总"
description: "Linux / Windows 提权枚举、AD 域内凭据攻击、C2 持久化等公开工具的整理与出处。"
pubDate: 2026-09-29
category: xuexi-biji
tags: ["提权", "权限维持", "工具"]
draft: false
---

> 整理日期：2026-09-29
> 用途说明：本文档面向渗透测试、红蓝对抗与安全研究场景，梳理公开资料中常见的权限提升与权限维持工具，并附出处。所有工具仅应在获得授权的测试环境中使用；未经授权的使用可能违反法律。

---

## 一、权限提升工具

### 1.1 通用枚举与提权辅助（Linux / 跨平台）

| 工具 | 平台 | 说明 |
| --- | --- | --- |
| **LinPEAS** | Linux/Unix/macOS | PEASS-ng 项目的 Linux 本地提权枚举脚本，检查项超过 200 项（SUID/SGID、sudo 配置、Capabilities、cron、可写文件、内核版本等），彩色分级输出可疑配置 [掘金实战文章](https://juejin.cn/post/7683788281025019914 "citation") |
| **WinPEAS** | Windows | PEASS-ng 的 Windows 版本，.exe/.bat 两种形态，枚举服务权限、注册表、已存凭证、补丁缺失等本地提权向量 [博客园 THM 学习笔记](https://www.cnblogs.com/Hekeats-L/p/16879325.html "citation") |
| **PEASS-ng** | 全平台 | 由 Carlos Polop 发起的开源提权检测工具集，GitHub Star 约两万，社区持续更新 [CN-SEC 工具推荐](https://cn-sec.com/archives/5046901.html "citation") |
| **GTFOBins** | Linux | 并非可执行工具，而是 Unix 二进制文件提权利用姿势的在线参考库（`gtfobins.github.io`），配合 SUID/sudo 滥用 [掘金实战文章](https://juejin.cn/post/7683788281025019914 "citation") |
| **LinEnum** | Linux | 轻量级 Linux 提权信息收集脚本，执行速度快、输出简洁，适合快速扫描 [1earn OS-Exploits](https://github.com/ffffffff0x/1earn/blob/master/1earn/Security/RedTeam/OS%E5%AE%89%E5%85%A8/OS-Exploits.md "citation") |
| **linux-exploit-suggester / les2** | Linux | 根据内核版本自动匹配公开 EXP 的提权建议工具 [1earn OS-Exploits](https://github.com/ffffffff0x/1earn/blob/master/1earn/Security/RedTeam/OS%E5%AE%89%E5%85%A8/OS-Exploits.md "citation") |
| **traitor** | Linux | 自动利用"低垂果实"完成 Linux 提权，覆盖 GTFOBins、PwnKit、Dirty Pipe、可写 docker.sock 等 [1earn OS-Exploits](https://github.com/ffffffff0x/1earn/blob/master/1earn/Security/RedTeam/OS%E5%AE%89%E5%85%A8/OS-Exploits.md "citation") |
| **SUDO_KILLER** | Linux | 识别并利用 sudo 规则错误配置与漏洞的工具 [1earn OS-Exploits](https://github.com/ffffffff0x/1earn/blob/master/1earn/Security/RedTeam/OS%E5%AE%89%E5%85%A8/OS-Exploits.md "citation") |
| **pspy** | Linux | 无需 root 即可监视 Linux 进程与 cron 任务，常用于发现定时任务提权机会 [1earn OS-Exploits](https://github.com/ffffffff0x/1earn/blob/master/1earn/Security/RedTeam/OS%E5%AE%89%E5%85%A8/OS-Exploits.md "citation") |
| **unix-privesc-check** | Unix | 检测 Unix 系统错误配置与潜在提权漏洞的审计脚本 [微信公众号：Kali Linux 2025 工具指南](http://mp.weixin.qq.com/s?__biz=MzkxMzIwNTY1OA==&mid=2247513904&idx=1&sn=bc08667b430982e3d0280995d739dd24 "citation") |

### 1.2 Windows 本地提权

| 工具 | 说明 |
| --- | --- |
| **PrivescCheck** | PowerShell 脚本，搜索常见 Windows 本地提权向量，无需落地二进制，是 WinPEAS 的替代方案 [博客园 THM 学习笔记](https://www.cnblogs.com/Hekeats-L/p/16879325.html "citation") |
| **WES-NG（Windows Exploit Suggester - Next Generation）** | 在攻击机上运行的 Python 脚本，结合目标 `systeminfo` 输出比对缺失补丁与对应漏洞 [博客园 THM 学习笔记](https://www.cnblogs.com/Hekeats-L/p/16879325.html "citation") |
| **Seatbelt** | Windows 安全审计枚举工具，被纳入渗透测试工具链的标准组件 [arXiv: PentestGPT v2 工具表](https://arxiv.org/html/2602.17622v1 "citation") |
| **PowerUp** | PowerSploit 中的服务滥用模块，可自动发现并利用弱服务权限（`Invoke-ServiceAbuse`） [codefather.cn 提权方法技能](https://ai.codefather.cn/skills/2014279417218936834 "citation") |
| **Potato 家族（SweetPotato / RottenPotatoNG 等）** | 利用 Windows 令牌模拟与命名管道机制提权，适用于拥有 `SeImpersonatePrivilege` 的服务账户场景 [codefather.cn 提权方法技能](https://ai.codefather.cn/skills/2014279417218936834 "citation") |
| **SharpGPOAbuse** | 滥用 GPO（组策略）提权，例如通过 GPO 添加计划任务执行高权限命令 [codefather.cn 提权方法技能](https://ai.codefather.cn/skills/2014279417218936834 "citation") |
| **Metasploit `local_exploit_suggester`** | Meterpreter 下的 `multi/recon/local_exploit_suggester` 模块可列出目标可能适用的本地提权漏洞；另有 `bypassuac` 系列模块绕过 UAC [博客园 THM 学习笔记](https://www.cnblogs.com/Hekeats-L/p/16879325.html "citation") |

### 1.3 Active Directory / 域内提权与凭据攻击

| 工具 | 说明 |
| --- | --- |
| **Mimikatz** | 经典的凭据提取工具，可从 LSASS 内存读取明文密码、NTLM Hash、Kerberos 票据，支持 Pass-the-Hash、黄金/白银票据、DCSync 等 [UZCERT 攻击工具综述](https://uzcert.uz/en/attacks-on-active-directory-tools-vulnerabilities-and-modern-defense-techniques/ "citation") |
| **Rubeus** | C# 编写的 Kerberos 攻击工具箱，覆盖票据抓取、Kerberoasting、AS-REP Roasting、Over-Pass-the-Hash 等 [iT 邦幫忙：AD 常用工具](https://ithelp.ithome.com.tw/articles/10394099 "citation") |
| **Impacket** | Python 编写的 Windows 协议工具集，含 `secretsdump.py`（DCSync/脱库）、`psexec.py`、`wmiexec.py`、`ntlmrelayx.py` 等，是域渗透必备基础工具 [iT 邦幫忙：AD 常用工具](https://ithelp.ithome.com.tw/articles/10394099 "citation") |
| **BloodHound / SharpHound** | SharpHound 负责在目标域内收集账号、组、权限、会话、信任关系等数据，BloodHound 将其转化为图分析结果，秒级找出通往域管理员的最短攻击路径 [iT 邦幫忙：AD 常用工具](https://ithelp.ithome.com.tw/articles/10394099 "citation") |
| **PowerView** | PowerShell 编写的 AD 枚举工具，适合低权限账号下的域内侦查 [UZCERT 攻击工具综述](https://uzcert.uz/en/attacks-on-active-directory-tools-vulnerabilities-and-modern-defense-techniques/ "citation") |
| **CrackMapExec / NetExec** | 多功能后渗透框架，支持 SMB/WinRM/RDP/LDAP 协议的密码喷洒、Hash 传递、批量命令执行与横向移动 [iT 邦幫忙：AD 常用工具](https://ithelp.ithome.com.tw/articles/10394099 "citation") |
| **Certipy / Certify** | 针对 AD CS（证书服务）错误配置的证书攻击工具（ESC1–ESC8 等），可伪造身份证书 [在线工具：windows-ad 技能](https://tool.lu/skill/s/bCu "citation") |
| **Responder** | LLMNR/NBT-NS 投毒工具，用于捕获网络中的凭据哈希 [在线工具：windows-ad 技能](https://tool.lu/skill/s/bCu "citation") |
| **kerbrute** | Kerberos 用户枚举与密码喷洒工具 [arXiv: PentestGPT v2 工具表](https://arxiv.org/html/2602.17622v1 "citation") |
| **hashcat / John the Ripper** | 离线密码/哈希破解工具，用于 Kerberoasting 等场景获取的票据哈希破解 [arXiv: PentestGPT v2 工具表](https://arxiv.org/html/2602.17622v1 "citation") |

---

## 二、权限维持（Persistence）工具

### 2.1 C2 框架内置的持久化能力

| 工具 | 说明 |
| --- | --- |
| **Metasploit（Persistence / Metsvc 模块）** | 通过 Meterpreter 的 `persistence` 模块（启动项/注册表自启动回连）和 `metsvc` 模块（安装系统服务）维持权限 [bypass007：三大渗透框架权限维持](https://bypass007.github.io/Emergency-Response-Notes/privilege/%E7%AC%AC6%E7%AF%87%EF%BC%9A%E4%B8%89%E5%A4%A7%E6%B8%97%E9%80%8F%E6%B5%8B%E8%AF%95%E6%A1%86%E6%9E%B6%E6%9D%83%E9%99%90%E7%BB%B4%E6%8C%81%E6%8A%80%E6%9C%AF.html "citation") |
| **Empire / Starkiller** | 其 persistence 模块提供 18 种权限维持方法，涵盖注册表、计划任务、WMI 事件订阅等 [bypass007：三大渗透框架权限维持](https://bypass007.github.io/Emergency-Response-Notes/privilege/%E7%AC%AC6%E7%AF%87%EF%BC%9A%E4%B8%89%E5%A4%A7%E6%B8%97%E9%80%8F%E6%B5%8B%E8%AF%95%E6%A1%86%E6%9E%B6%E6%9D%83%E9%99%90%E7%BB%B4%E6%8C%81%E6%8A%80%E6%9C%AF.html "citation") |
| **Cobalt Strike** | 商业 C2 框架，官方 persistence 功能配合大量 Aggressor 脚本插件（Web Delivery 自启动、系统服务、计划任务等）实现权限维持 [CobaltStrike_ALL 资源汇总](https://github.com/Nswhisper/CobaltStrike_ALL "citation") |
| **Sliver / Havoc** | 开源 C2 框架，支持多种监听协议与持久化 payload，是 CS 的开源替代 [CobaltStrike_ALL 资源汇总](https://github.com/Nswhisper/CobaltStrike_ALL "citation") |

### 2.2 Windows 权限维持工具

| 工具 | 说明 |
| --- | --- |
| **EasyPersistent（Cobalt Strike CNA）** | 集成注册表启动项（Run/RunOnce/Winlogon）、系统服务、计划任务、启动目录、DLL 劫持（MSDTC/Explorer）、BITS 任务、WMI 事件订阅等权限维持方法的可视化脚本，项目地址 github.com/yanghaoi/CobaltStrike_CNA [CN-SEC：红队工具分享](https://cn-sec.com/archives/2085653.html "citation") |
| **Erebus** | Cobalt Strike 插件，加载 cna 脚本后可在 GUI 中选择多种 persistence 方法 [雨苁ℒ：C2 工具](https://www.ddosi.org/c2-2/ "citation") |
| **SharpHide / 注册表隐藏类工具** | 通过隐藏注册表键值或滥用 Winlogon、Image File Execution Options 等键实现持久化（详见 CobaltStrike_ALL 中的 Persistence 分类脚本） [CobaltStrike_ALL 资源汇总](https://github.com/Nswhisper/CobaltStrike_ALL "citation") |
| **Whisker / pyWhisker** | 利用 AD 的 Shadow Credentials（影子凭证，写入 `msDS-KeyCredentialLink` 属性）实现域内权限维持，配合 Rubeus 申请 TGT 恢复权限 [sechub.in：Shadow Credentials 技术](https://sechub.in/view/2525359 "citation") |

### 2.3 Linux 权限维持与 Rootkit

| 工具 | 说明 |
| --- | --- |
| **Reptile** | LKM（可加载内核模块）级 Rootkit，可隐藏进程、文件、网络连接，并自带远程控制客户端，常用于替代易被发现的 TCP 反弹 shell [CSDN：Rootkit 权限维持](https://blog.csdn.net/2301_76227305/article/details/146419965 "citation") |
| **Diamorphine** | 内核级 Rootkit，通过向内核发送特殊信号实现进程隐藏与控制 [博客园：Linux 后门手法](https://www.cnblogs.com/17bdw/p/10564902.html "citation") |
| **Mafix / brookit** | 应用级 Rootkit，通过替换 ls/ps/netstat 等系统命令隐藏文件、进程和网络连接，配置简单 [长亭百川云：Linux 权限维持](https://rivers.chaitin.cn/blog/cqk3ra10lnebepb58ka0 "citation") |
| **Cymothoa** | 进程注入后门，向活跃进程注入恶意代码以获得同等权限，不创建新进程、隐蔽性较好 [bypass007：Linux 权限维持-隐藏篇](https://bypass007.github.io/Emergency-Response-Notes/privilege/%E7%AC%AC3%E7%AF%87%EF%BC%9ALinux%E6%9D%83%E9%99%90%E7%BB%B4%E6%8C%81--%E9%9A%90%E8%97%8F%E7%AF%87.html "citation") |
| **linux-inject** | 基于 ptrace 的共享库注入工具，可向运行中的进程注入恶意 so 文件 [博客园：Linux 后门手法](https://www.cnblogs.com/17bdw/p/10564902.html "citation") |
| **Boopkit** | 基于 eBPF 的 Linux Rootkit/后门，利用已开放的任意 TCP 端口作为隐蔽 C2 通道，具备进程自隐藏能力，传统 LKM 扫描工具无法检出 [cnxct.com：boopkit 原理分析](https://www.cnxct.com/ebpf-rootkit-how-boopkit-works/ "citation") |
| **TripleCross** | eBPF Rootkit 概念验证工具，挂钩 execve 等系统调用监控并操纵进程执行 [QQ 浏览器转载：eBPF Rootkit 演进](https://browser.qq.com/mobile/news?doc_id=93269ae238f10852 "citation") |

### 2.4 隧道与代理（辅助持久化访问）

| 工具 | 说明 |
| --- | --- |
| **FRP** | 支持 TCP/UDP 的内网穿透工具，配置简单，常用于稳定持久的通道搭建 [finesail.cn：渗透测试技术体系](https://finesail.cn/article/stcsjstxsdjxcffldszqzn.html "citation") |
| **Neo-reGeorg / Chisel / EarthWorm** | 分别侧重 HTTP 流量伪装、快速 SOCKS 代理、多级代理跳转的内网穿透工具 [finesail.cn：渗透测试技术体系](https://finesail.cn/article/stcsjstxsdjxcffldszqzn.html "citation") |

---

## 三、防御视角速览

- PEASS 家族工具的文件哈希、特征字符串已有公开的威胁情报与 YARA 规则，EDR/杀软可直接比对落地文件实现告警 [掘金实战文章](https://juejin.cn/post/7683788281025019914 "citation")
- 传统 Rootkit 检测工具 chkrootkit 与 rkhunter 主要针对 LKM 类威胁；eBPF/ io_uring 类新型 Rootkit 不会出现在 /proc/modules 中，需借助 Tetragon、Falco、Tracee 等运行时监控工具审计可疑 eBPF 程序与异常 io_uring 调用 [FDCservers：Linux Rootkit 检测](https://fdcservers.net/zh-hans/blog/linux-rootkit-detection-tools-and-techniques "citation")
- AD 防御侧建议：限制域管理员登录范围、启用 Credential Guard、监控 DCSync 事件与异常 GPO 修改、定期审计 ACL/SPN/信任关系 [takake.com：域渗透测试](https://blog.takake.com/posts/61927/ "citation")

---

## 参考来源

1. [1earn - OS-Exploits.md（GitHub）](https://github.com/ffffffff0x/1earn/blob/master/1earn/Security/RedTeam/OS%E5%AE%89%E5%85%A8/OS-Exploits.md "citation")
2. [掘金：LinPEAS、WinPEAS 提权辅助工具实战](https://juejin.cn/post/7683788281025019914 "citation")
3. [博客园：THM Windows Privilege Escalation 学习](https://www.cnblogs.com/Hekeats-L/p/16879325.html "citation")
4. [CN-SEC：PEASS-ng 开源安全工具推荐](https://cn-sec.com/archives/5046901.html "citation")
5. [codefather.cn：Privilege Escalation Methods 技能](https://ai.codefather.cn/skills/2014279417218936834 "citation")
6. [UZCERT：Attacks on Active Directory — Tools & Defense](https://uzcert.uz/en/attacks-on-active-directory-tools-vulnerabilities-and-modern-defense-techniques/ "citation")
7. [iT 邦幫忙：AD 渗透常用工具](https://ithelp.ithome.com.tw/articles/10394099 "citation")
8. [arXiv：PentestGPT v2 工具与技能层（Table 11）](https://arxiv.org/html/2602.17622v1 "citation")
9. [bypass007：三大渗透测试框架权限维持技术](https://bypass007.github.io/Emergency-Response-Notes/privilege/%E7%AC%AC6%E7%AF%87%EF%BC%9A%E4%B8%89%E5%A4%A7%E6%B8%97%E9%80%8F%E6%B5%8B%E8%AF%95%E6%A1%86%E6%9E%B6%E6%9D%83%E9%99%90%E7%BB%B4%E6%8C%81%E6%8A%80%E6%9C%AF.html "citation")
10. [bypass007：Linux 权限维持—隐藏篇](https://bypass007.github.io/Emergency-Response-Notes/privilege/%E7%AC%AC3%E7%AF%87%EF%BC%9ALinux%E6%9D%83%E9%99%90%E7%BB%B4%E6%8C%81--%E9%9A%90%E8%97%8F%E7%AF%87.html "citation")
11. [CN-SEC：CobaltStrike 权限维持插件 EasyPersistent](https://cn-sec.com/archives/2085653.html "citation")
12. [Nswhisper/CobaltStrike_ALL（GitHub）](https://github.com/Nswhisper/CobaltStrike_ALL "citation")
13. [sechub.in：红队域渗透权限维持—Shadow Credentials](https://sechub.in/view/2525359 "citation")
14. [CSDN：权限维持—Linux 系统 & Rootkit 后门](https://blog.csdn.net/2301_76227305/article/details/146419965 "citation")
15. [博客园：Linux 后门权限维持手法](https://www.cnblogs.com/17bdw/p/10564902.html "citation")
16. [cnxct.com：eBPF 后门 boopkit 原理分析](https://www.cnxct.com/ebpf-rootkit-how-boopkit-works/ "citation")
17. [长亭百川云：Linux 权限维持](https://rivers.chaitin.cn/blog/cqk3ra10lnebepb58ka0 "citation")
18. [FDCservers：Linux Rootkit 检测工具和技术](https://fdcservers.net/zh-hans/blog/linux-rootkit-detection-tools-and-techniques "citation")
19. [微信公众号：Kali Linux 2025 工具指南—权限提升持久篇](http://mp.weixin.qq.com/s?__biz=MzkxMzIwNTY1OA==&mid=2247513904&idx=1&sn=bc08667b430982e3d0280995d739dd24 "citation")
20. [finesail.cn：渗透测试技术体系深度解析](https://finesail.cn/article/stcsjstxsdjxcffldszqzn.html "citation")
21. [takake.com：AD 域渗透测试](https://blog.takake.com/posts/61927/ "citation")
22. [tool.lu：windows-ad 技能](https://tool.lu/skill/s/bCu "citation")
23. [雨苁ℒ：渗透测试框架 C2 工具](https://www.ddosi.org/c2-2/ "citation")

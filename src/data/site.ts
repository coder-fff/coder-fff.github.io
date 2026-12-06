/**
 * 站点身份。换站名、署名、简介、免责声明只改这一个文件。
 */
export const site = {
  title: "molt's blog",
  /** 署名，显示在页脚与首页 */
  author: 'molt',
  description: '个人 SRC 挖洞记录：学习笔记、靶场复盘与渗透实战。',
  /** 首页 hero 的副标题 */
  tagline: '记录每一次从信息收集到拿到权限的完整链路，也记录没打进去的那些。',
  /** 头部头像，放在 public/ 下的文件名；留空则显示 </> 字母标 */
  avatar: '/avatar.jpg',
  /** 页脚免责声明 */
  disclaimer:
    '本站在授权范围内记录个人测试与学习过程。文中涉及的厂商、域名、账号均已脱敏，不含可直接利用的未修复漏洞细节，不构成任何攻击指导。',
  /** 联系方式，不需要就删掉对应条目 */
  links: [{ label: 'GitHub', href: 'https://github.com/coder-fff' }],
} as const;

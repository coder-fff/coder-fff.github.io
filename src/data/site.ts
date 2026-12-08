/**
 * 站点身份。换站名、署名、简介、免责声明只改这一个文件。
 */
export const site = {
  title: "molt's blog",
  /** 署名，显示在页脚与首页 */
  author: 'molt',
  description: '个人 SRC 挖洞记录：学习笔记、靶场复盘与渗透实战。',
  /** 首页 hero 的副标题 */
  tagline: '纸上得来终觉浅，绝知安全要躬行。技术交流请备注来源: bW9sdDczNDA=',
  /** 头部头像，放在 public/ 下的文件名；留空则显示 </> 字母标 */
  avatar: '/avatar.png',
  /** 页脚免责声明 */
  disclaimer:
    '本站内容均为自建靶场与授权测试环境下的学习记录，文中地址、口令属于内网实验环境，不对应任何真实业务目标。仅供个人备忘与技术交流，不构成任何攻击指导。',
  /** 联系方式，不需要就删掉对应条目 */
  links: [{ label: 'GitHub', href: 'https://github.com/coder-fff' }],
} as const;

/**
 * 「信息收集」（猎洞实战）导入后的补丁脚本。
 * 原始 Obsidian 笔记里多个小节的内容就是一张截图，正文本身没字；
 * 这里给那些小节补一句说明，让文章脱离截图也能读。可重复执行（已存在则跳过）。
 *
 * 用法：node scripts/patch-liehu-xinxi.mjs
 */
import { readFile, writeFile } from 'node:fs/promises';

const FILE = 'src/content/posts/shentou-shizhan/liehu-xinxi-shouji.md';

/** 标题文字（不含 # 与空格）→ 需要补在标题下方的说明 */
const NOTES = {
  '1.1 爱企查，企查查，凤鸟(现在注册送五年svip)':
    '用企业全名查工商信息，页面里的「官网」字段往往就是根域名；凤鸟还能看到历史备案和对外投资，用来扩关联公司。',
  '1.2 icp备案查询（https://beian.miit.gov.cn）':
    '在工信部备案系统按单位名称或域名查备案主体，顺带能看到同一主体名下备案的其它域名，反查主体最快的一步。',
  '1.4 注册人反查':
    '拿注册人姓名或邮箱去反查名下其它域名，把「名字上看不出关系」的资产串起来。',
  '2.2 灯塔（一定要搭在公网vps服务器）':
    '灯塔（ARL）是自动化资产侦察平台，子域、端口、指纹、站点截图一次跑完。部署在公网 VPS 才行，本地跑很多域名解析不到。',
  '2.5 oneforall':
    'OneForAll 把子域名收集做成一条流水线：调用多个公开接口，再做爆破补充和存活验证，输出比单个接口全。',
  '3.1 微信直接搜小程序':
    '微信里直接搜企业名或产品名，能捞到官方小程序；搜不到的先看 3.4、3.5 那两个路子。',
  '3.3 icp备案查询小程序':
    '小程序同样要备案，按备案主体反查，能看到同一主体已上架的其他小程序。',
  '4.1 小蓝本':
    '小蓝本按企业维度把 App、小程序、网站、根域名汇总在一起，适合一次性铺开资产面。',
  '5.1icp备案号 fofa查询':
    '拿到备案号后直接在 FOFA 搜 `icp="备案号"`，能捞出同一备案主体下的其他 IP 和站点。',
  '5.2 SSL证书':
    '按证书里的 Organization 或证书本身在测绘平台反查，能发现没挂在同一域名下的旁站。',
};

/** 标题层级修正：原文误用了与父级同层的级别 */
const LEVEL_FIX = [{ from: '## 2.5 oneforall', to: '### 2.5 oneforall' }];

const text = await readFile(FILE, 'utf8');
const lines = text.split('\n');
const out = [];
let added = 0;
let fixed = 0;

for (let i = 0; i < lines.length; i += 1) {
  let line = lines[i];

  for (const f of LEVEL_FIX) {
    if (line.trim() === f.from) {
      line = f.to;
      fixed += 1;
    }
  }
  out.push(line);

  const m = /^#{2,6}\s+(.*)$/.exec(line.trim());
  if (!m) continue;

  const note = NOTES[m[1].trim()];
  if (!note) continue;

  // 已经有正文（下一条非空行不是标题）就说明补过了，跳过
  let j = i + 1;
  while (j < lines.length && lines[j].trim() === '') j += 1;
  const alreadyHasText = j < lines.length && !/^#{2,6}\s/.test(lines[j].trim());
  if (alreadyHasText) continue;

  out.push('', note);
  added += 1;
}

await writeFile(FILE, out.join('\n'), 'utf8');
console.log(`补充说明 ${added} 处，标题层级修正 ${fixed} 处`);

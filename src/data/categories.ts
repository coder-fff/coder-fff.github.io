/**
 * 栏目配置。`order` 决定首页导航、合集页、侧栏的展示顺序，
 * 任何时候都不要改成按名称或按文章数排序。
 * 改 `id` 会让已有文章路径失效，改 `name` 不会。
 */
export const categories = [
  {
    order: 1,
    id: 'xuexi-biji',
    name: '学习笔记',
    description: '协议、框架、漏洞原理，以及工具与脚本的整理，写成能复用的形状。',
  },
  {
    order: 2,
    id: 'bachang-fupan',
    name: '靶场复盘',
    description: '靶机与复现环境的完整记录：环境、路径、卡点，以及最后为什么能打通。',
  },
  {
    order: 3,
    id: 'shentou-shizhan',
    name: '渗透实战',
    description: '授权范围内的真实项目：信息收集、打点、横向与提权，含脱敏后的请求与判断依据。',
  },
] as const;

export type Category = (typeof categories)[number];
export type CategoryId = Category['id'];

export const categoryIds = categories.map((category) => category.id) as [
  CategoryId,
  ...CategoryId[],
];

export function orderedCategories(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order);
}

export function getCategory(id: CategoryId): Category {
  const found = categories.find((category) => category.id === id);
  if (!found) throw new Error(`未知栏目：${id}`);
  return found;
}

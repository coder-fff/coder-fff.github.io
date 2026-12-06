/**
 * 栏目配置。`order` 决定首页导航、合集页、侧栏的展示顺序，
 * 任何时候都不要改成按名称或按文章数排序。
 * 改这里同时影响 URL：/heji/<id>/
 */
export const categories = [
  {
    order: 1,
    id: 'src-shilu',
    name: 'SRC 实录',
    description: '真实项目里的挖掘过程：信息收集、打点、权限维持，以及每一步的判断依据。',
  },
  {
    order: 2,
    id: 'fuxian',
    name: '漏洞复现',
    description: '公开漏洞与 CVE 的本地复现记录，含环境搭建、payload 与踩坑点。',
  },
  {
    order: 3,
    id: 'gongju',
    name: '工具与脚本',
    description: '自用工具、批量脚本、指纹与字典的整理，以及改造别人的轮子。',
  },
  {
    order: 4,
    id: 'fupan',
    name: '复盘与思路',
    description: '打完之后的回头看：思路偏差、效率问题、方法论沉淀。',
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

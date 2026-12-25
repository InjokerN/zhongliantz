import { companies, categories, scenes, products } from './site';
import { featuredCases } from './cases';

export const stats = [
  [String(companies.length), '家', '企业与平台'],
  [String(categories.length), '类', '产品系列'],
  [String(products.length), '款', '示例产品'],
  [String(scenes.length), '种', '应用场景'],
];
// 模板展示，按模块确认后再换成经过授权的真实内容。
export const capabilities = [
  ['产品研发', '结合环境、用水负荷和用电需求，验证设备与控制方案。'],
  ['生产装配', '从零部件入库到整机装配，按工序记录关键部件与批次。'],
  ['品质检测', '按设备类型核对运行工况、密封性能和出厂检测记录。'],
  ['售后支持', '根据设备编号追溯出厂资料，协助排查问题和匹配配件。'],
];
export const projects = featuredCases().map((c) => ({
  slug: c.slug,
  name: c.name,
  href: c.href,
  image: c.image,
  scene: c.scene,
  scope: c.scope,
  detail: c.detail,
  equipment: c.equipment,
  productIds: c.productIds,
  result: c.result,
}));

// 入口同时保留可导航的联系页地址和站内咨询弹窗。
export const consultationCards = [
  {
    kind: 'product',
    image: 'p1',
    title: '产品与售后服务',
    description: ['了解设备规格与选型，', '或获取售后支持。'],
    actions: [
      { topic: '产品选型', label: '咨询选型' },
      { topic: '售后服务', label: '售后服务' },
    ],
  },
  {
    kind: 'project',
    image: 'group',
    title: '工程与渠道合作',
    description: ['洽谈项目配套方案，', '或了解区域经销合作。'],
    actions: [
      { topic: '项目配套', label: '工程咨询' },
      { topic: '渠道合作', label: '渠道合作' },
    ],
  },
];

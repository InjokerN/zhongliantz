import { companies, categories, scenes, products } from './site';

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
export const projects = [
  {
    name: '云栖湖畔度假酒店',
    image: 'resort',
    scene: 'hotel',
    scope: '180 间客房 · 集中热水改造',
    detail:
      '酒店早晚洗浴集中，远端客房等待时间较长。项目按入住率安排预热时段，分区调整回水循环，并保留原有备用热源。',
    equipment: '商用热水机组 4 台、循环泵 2 台、保温水箱 2 组',
    result: '分区完成客房末端水温与高峰补热测试。',
  },
  {
    name: '青岚山居住宅区',
    image: 'residence',
    scene: 'home',
    scope: '36 户住宅 · 分户采暖',
    detail:
      '各栋住宅朝向和保温条件不同。项目按户核算采暖需求，分别匹配地暖回路、主机与缓冲水箱。',
    equipment: '空气源热泵、热水循环泵、缓冲水箱各 36 套',
    result: '逐户完成分区温控与地暖回路调试。',
  },
  {
    name: '新洲智造产业园',
    image: 'park',
    scene: 'factory',
    scope: '6 栋厂房 · 园区供水与热水',
    detail:
      '园区各楼栋高差较大，员工交接班时用水集中。项目将生活供水与宿舍热水分开布置，分区增压并安排错峰制热。',
    equipment: '立式多级泵 6 台、组合式水箱 2 组、商用热水机组 3 台',
    result: '按楼栋完成增压供水与宿舍热水系统的分期交付。',
  },
];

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

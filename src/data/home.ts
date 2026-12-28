import { companies, categories, scenes, products } from './site';
import { featuredCases } from './cases';

export interface HeroSlide {
  id: string;
  label: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleAccent: string;
  descLine1: string;
  descLine2: string;
  theme: 'blue' | 'orange';
  wideImage: string;
  squareImage?: string;
  tallImage?: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string; icon: 'down' | 'right' };
}

export const heroSlides: HeroSlide[] = [
  {
    id: 'system',
    label: '系统配套',
    eyebrow: 'Energy & Water',
    titleLine1: '能源与水系统',
    titleLine2Prefix: '从单品选型到',
    titleAccent: '系统配套',
    descLine1: '热泵、水泵、水箱、电控、太阳能与光伏，',
    descLine2: '为住宅、商业建筑和工业园区提供配套方案。',
    theme: 'blue',
    wideImage: '/screen-wide.webp',
    squareImage: '/screen-square.webp',
    tallImage: '/screen-tall.webp',
    imageWidth: 1536,
    imageHeight: 1024,
    alt: '空气源热泵、不锈钢保温水箱和离心泵组合示意',
    primaryCta: { label: '查看产品系列', href: '#products' },
    secondaryCta: { label: '按场景选方案', href: '#solutions', icon: 'down' },
  },
  {
    id: 'repengxia',
    label: '热泵侠平台',
    eyebrow: 'Repengxia Platform · 热泵侠',
    titleLine1: '热泵侠产业平台',
    titleLine2Prefix: '买卖换修与',
    titleAccent: '同城师傅接单',
    descLine1: '自产直供 + 同行优品囤货，集成以旧换新与官方保修，',
    descLine2: '开放兼职销售、认证师傅抢单与合伙人批采入驻。',
    theme: 'orange',
    wideImage: '/hero-repengxia.webp',
    imageWidth: 1344,
    imageHeight: 756,
    alt: '热泵侠能源与水系统产业互联网平台与同城服务网络示意',
    primaryCta: { label: '进入热泵侠平台', href: '/platform/' },
    secondaryCta: { label: '查看旗下矩阵', href: '#group', icon: 'down' },
  },
  {
    id: 'campus',
    label: '智慧制造',
    eyebrow: 'Smart Manufacturing · 众联智造',
    titleLine1: '五大实业协同',
    titleLine2Prefix: '30,000+㎡ ',
    titleAccent: '智慧制造基地',
    descLine1: '统筹热泵、水泵、水箱、电控与光热光伏多品类制造，',
    descLine2: '服务全国 10+ 重点地区商业与园区工程交付。',
    theme: 'blue',
    wideImage: '/hero-campus.webp',
    imageWidth: 1344,
    imageHeight: 756,
    alt: '众联投资集团清洁能源与水系统智慧制造产业基地示意',
    primaryCta: { label: '了解众联投资集团', href: '/about/' },
    secondaryCta: { label: '浏览工程案例', href: '/cases/', icon: 'right' },
  },
];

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

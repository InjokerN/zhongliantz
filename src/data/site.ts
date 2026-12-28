const owner = '众联投资集团';
export const brand = {
  name: '众联投资集团',
  owner,
  shortName: '众联投资',
  endorsement: '能源与水系统产业集团',
  logo: '/logos/zhonglian-mark.webp',
  fullLogo: '/logos/zhonglian.webp',
  favicon: '/logos/zhonglian-favicon.png',
  channels: ['官网', '小程序', '商城', '公众号'],
};

export interface Company {
  id: string;
  name: string;
  kind: 'company' | 'platform';
  logo: string;
  types: string[];
  badge: string;
  shortScope: string;
  tagline: string;
  profile: string;
  highlights: string[];
  serviceFocus: string;
  platformTags?: string[];
  hideSampleNotice?: boolean;
  workshopGallery?: { src: string; title: string; caption: string }[];
  deliveredCases?: {
    title: string;
    region: string;
    scene: string;
    scope: string;
    image: string;
    note?: string;
  }[];
}

export const companies: Company[] = [
  {
    id: 'zhidian',
    name: '众联智电',
    kind: 'company',
    logo: '/logos/zhidian.webp',
    types: ['control', 'solar', 'pv'],
    badge: '电控 · 太阳能 · 光伏',
    shortScope: '电控、太阳能、光伏',
    tagline: '专注系统电控与太阳能、光伏用能设备研发制造',
    profile:
      '众联智电负责集团电控、太阳能集热及光伏发电三大业务板块，提供系统控制柜、水泵变频调速设备、太阳能集热热水系统及屋顶光伏组件与逆变器配套，满足多能源协同运行与集中监测需求（示例资料）。',
    highlights: [
      '覆盖多回路系统控制柜与水泵变频调速，支持设备联动与远程监测',
      '提供真空管及平板太阳能集热设备，适配住宅及集中热水工程',
      '配置屋顶光伏组件与并网逆变器，支撑工商业及住宅清洁用电',
    ],
    serviceFocus:
      '对接多设备联动控制逻辑、屋面日照与用电负荷评估，协助确定电控及光热光伏配套方案。',
  },
  {
    id: 'yitong',
    name: '壹筒江湖',
    kind: 'company',
    logo: '/logos/yitong.webp',
    types: ['tank'],
    badge: '水箱制造',
    shortScope: '水箱',
    tagline: 'SUS304 食品级不锈钢全系储水与缓冲容器制造',
    profile:
      '壹筒江湖专注不锈钢水箱与系统缓冲容器研发制造，严格选用 SUS304 食品级不锈钢板材，具备 0.125m³–5000m³ 组合式方形水箱现场全焊接拼装能力，标准配置 40–50mm 聚氨酯或橡塑保温层。产品覆盖组合式方形水箱、立式圆形保温与法兰水箱、卧式水箱、消防水箱及采暖空调缓冲水箱，服务商业综合体、院校宿舍、酒店民宿与工业园区项目。',
    highlights: [
      '选用 SUS304 食品级不锈钢板材，内壁光滑耐腐蚀，保障生活用水与热水储存卫生',
      '支持 0.125m³–5000m³ 模块化组合式现场全焊接拼装，灵活适配屋顶与复杂机房空间',
      '标配 40–50mm 聚氨酯发泡或橡塑保温层，兼顾立式圆筒、卧式、消防与缓冲全线容器制造',
    ],
    serviceFocus:
      '结合项目用水高峰、安装场地尺寸、基础承重与保温工况，协助规划水箱容积、板厚配置与管路接口布局。',
    hideSampleNotice: true,
    workshopGallery: [
      {
        src: '/yitong/workshop-tank.webp',
        title: '大型不锈钢罐体成型与吊装',
        caption: '标准立式圆筒及大容积罐体在车间完成卷圆成型与安全吊装转运。',
      },
      {
        src: '/yitong/workshop-sheet.webp',
        title: 'SUS304 不锈钢板材加工工序',
        caption: '食品级不锈钢板材经过模压冲孔与折边预处理，确保拼装精度与结构强度。',
      },
      {
        src: '/yitong/workshop-welding.webp',
        title: '大型水箱全焊接制造现场',
        caption: '模块化水箱采用规范氩弧焊接工艺与内部拉筋加固，保障长期承压密封。',
      },
    ],
    deliveredCases: [
      {
        title: '国金中心屋顶水箱供水配套',
        region: '湖南 · 长沙',
        scene: '商业综合体',
        scope: '屋顶大容积不锈钢组合式水箱供水配套工程',
        image: '/yitong/case-ifs.webp',
        note: '屋顶不锈钢组合式水箱供水配套（水箱制造交付）',
      },
      {
        title: '航空学院屋顶集中热水系统',
        region: '湖南 · 长沙',
        scene: '院校宿舍',
        scope: '屋顶集中热水储水系统与保温水箱阵列交付',
        image: '/yitong/case-aviation.webp',
      },
      {
        title: '湘潭技术学院水箱与泵组管路配套',
        region: '湖南 · 湘潭',
        scene: '院校宿舍',
        scope: '学生宿舍热水储水箱及泵组管路联动配套',
        image: '/yitong/case-xiangtan.webp',
      },
      {
        title: '长沙高档民宿酒店双圆水箱项目',
        region: '湖南 · 长沙',
        scene: '酒店民宿',
        scope: '双台立式圆形不锈钢保温水箱集中供热配套',
        image: '/yitong/case-changsha-hotel.webp',
      },
      {
        title: '郴州民宿热泵与水箱供水项目',
        region: '湖南 · 郴州',
        scene: '酒店民宿',
        scope: '空气源热泵耦合不锈钢保温水箱热水供水配套',
        image: '/yitong/case-chenzhou.webp',
      },
    ],
  },
  {
    id: 'yibeng',
    name: '壹泵江湖',
    kind: 'company',
    logo: '/logos/yibeng.webp',
    types: ['pump'],
    badge: '水泵制造',
    shortScope: '水泵',
    tagline: '专注循环输送、供水增压与多工况水泵设备供应',
    profile:
      '壹泵江湖专注于水路循环、介质输送与建筑供水增压设备研发制造，产品覆盖卧式离心泵、立式多级泵及热水循环泵等系列，注重水力效率与运行稳定性，广泛配套暖通、热水及园区供水工程（示例资料）。',
    highlights: [
      '卧式离心泵满足机房冷热水大流量循环与地面便捷检修需求',
      '立式多级泵结构紧凑，适配高层建筑及工业园区增压供水场景',
      '热水循环泵平稳维持采暖及回水管路水力循环，降低末端等待',
    ],
    serviceFocus:
      '依据设计流量、扬程、介质温度及管路阻力条件，提供水泵选型与工况复核支持。',
  },
  {
    id: 'zhishui',
    name: '众联智水',
    kind: 'company',
    logo: '/logos/zhishui.webp',
    types: ['pump'],
    badge: '水泵制造',
    shortScope: '水泵',
    tagline: '专注循环输送、供水增压与多工况水泵设备供应',
    profile:
      '众联智水专注于水路循环、介质输送与建筑供水增压设备研发制造，产品覆盖卧式离心泵、立式多级泵及热水循环泵等系列，注重水力效率与运行稳定性，广泛配套暖通、热水及园区供水工程（示例资料）。',
    highlights: [
      '卧式离心泵满足机房冷热水大流量循环与地面便捷检修需求',
      '立式多级泵结构紧凑，适配高层建筑及工业园区增压供水场景',
      '热水循环泵平稳维持采暖及回水管路水力循环，降低末端等待',
    ],
    serviceFocus:
      '依据设计流量、扬程、介质温度及管路阻力条件，提供水泵选型与工况复核支持。',
  },
  {
    id: 'meisennier',
    name: '梅森尼尔',
    kind: 'company',
    logo: '/logos/meisennier.webp',
    types: ['heat'],
    badge: '热泵制造',
    shortScope: '热泵',
    tagline: '专注家用采暖、低温供热及商用集中热水热泵机组',
    profile:
      '梅森尼尔专注空气源热泵机组研发与生产，覆盖家用采暖、严寒地区低温采暖及酒店宿舍商用集中热水等应用，针对不同气候带与末端温差优化换热及除霜控制，提供可靠清洁热源方案（示例资料）。',
    highlights: [
      '家用空气源热泵灵活适配地暖与风机盘管，满足独立住宅采暖需求',
      '低温采暖机组针对北方冬季气候优化，保障低温环境下稳定制热',
      '商用热水机组支持分时制热与多机并联，契合酒店及园区集中供水',
    ],
    serviceFocus:
      '结合项目所在城市气候、建筑热负荷、末端形式与目标水温，提供热泵选型配套建议。',
  },
  {
    id: 'repengxia',
    name: '热泵侠',
    kind: 'platform',
    logo: '/logos/repengxia.webp',
    types: [],
    badge: '产业互联网小程序平台',
    shortScope: '双源货盘 · 以旧换新 · 官方保修 · 师傅接单 · 合伙与兼职入驻',
    tagline: '集产品销售、同行囤货、换新保修与同城师傅接单于一体的微信小程序平台',
    profile:
      '热泵侠是众联投资集团打造的一站式能源与水系统产业互联网微信小程序平台，整合集团自有产品销售与同行优秀产品集中囤货售卖，提供以旧换新与官方产品保修服务，并开放兼职销售入驻、同城师傅即时接单与合伙人批量采购优惠体系。',
    highlights: [
      '聚合集团自有 5 企全系与行业优秀产品集中囤货售卖，一站配齐现货直发',
      '打通以旧换新、官方产品保修与同城师傅即时接单履约闭环',
      '同步开放合伙人批量优采、兼职销售零囤货推广与认证师傅本地抢单入驻',
    ],
    serviceFocus:
      '通过热泵侠微信小程序直连终端用户、认证安装师傅、兼职销售与区域合伙人，提供买卖、换新、保修与本地服务一站式体验。',
    platformTags: [
      '自产+同行囤货',
      '以旧换新·官方保修',
      '同城师傅接单',
      '合伙人·兼职入驻',
    ],
  },
];

export const productFirms = companies.filter((c) => c.kind === 'company');

export function businessNames(types: string[]) {
  return types
    .map((id) => categories.find((c) => c.id === id)?.role)
    .join('、');
}
export function companiesFor(type: string) {
  return productFirms.filter((company) => company.types.includes(type));
}

export const contact = {
  // 企业微信二维码图片路径：填入后显示在右下角「咨询电话」面板与联系我们页中，供客户扫码联系业务人员
  wechatQR: '',
  phone: '',
  email: '',
  address: '',
  hours: '',
  wechat: '',
  icp: '',
};

// 模板期间只作展示。正式联系方式填写在 contact，示例地址永远不会用于发送。
export const sampleContact = {
  phone: '400-XXX-6688',
  email: 'service@zhonglian.example',
  address: '示例市 · 智造产业园 8 号楼',
  hours: '工作日 08:30–17:30（示例）',
  wechat: '众联投资集团（示例）',
};

export type ContactFieldKey = 'phone' | 'email' | 'address' | 'hours' | 'wechat';

export interface ResolvedContactField {
  key: ContactFieldKey;
  value: string;
  isSample: boolean;
  href?: string;
}

export function resolveContactField(
  key: ContactFieldKey,
): ResolvedContactField {
  const raw = (contact[key] || '').trim();
  if (raw) {
    const href =
      key === 'phone'
        ? 'tel:' + raw
        : key === 'email'
          ? 'mailto:' + raw
          : undefined;
    return { key, value: raw, isSample: false, href };
  }
  return { key, value: sampleContact[key], isSample: true };
}

export function contactChannelStatus() {
  const fields: Record<ContactFieldKey, ResolvedContactField> = {
    phone: resolveContactField('phone'),
    email: resolveContactField('email'),
    address: resolveContactField('address'),
    hours: resolveContactField('hours'),
    wechat: resolveContactField('wechat'),
  };
  const values = Object.values(fields);
  const hasReal =
    values.some((f) => !f.isSample) || Boolean(contact.wechatQR.trim());
  const allReal = values.every((f) => !f.isSample);
  return {
    fields,
    hasReal,
    allReal,
    isSampleOnly: !hasReal,
  };
}
export const pages = {
  home: {
    name: '首页',
    en: 'ENERGY & WATER',
    desc: '众联投资集团聚焦能源与水系统产业，统筹 5 家实业企业与热泵侠产业集成平台，提供热泵、水泵、水箱、电控、太阳能和光伏产品选型与项目配套服务。',
  },
  platform: {
    name: '产业平台',
    en: 'PLATFORM',
    desc: '热泵侠微信小程序产业平台：集成自家产品销售与同行优秀产品囤货售卖，提供以旧换新、官方产品保修、货拉拉式同城师傅接单、兼职销售与合伙人批量采购入驻服务。',
  },
  products: {
    name: '产品中心',
    en: 'PRODUCTS',
    desc: '浏览热泵、水泵、水箱、电控、太阳能和光伏六大系列，按用途或企业查找产品。',
  },
  solutions: {
    name: '解决方案',
    en: 'SOLUTIONS',
    desc: '从供暖、供水和用能需求出发，了解不同场景的设备组合。',
  },
  cases: {
    name: '行业案例',
    en: 'CASE STUDIES',
    desc: '覆盖酒店民宿、住宅采暖、工业园区、医院学校与屋顶能源等代表性工程案例，支持按行业与核心设备快速检索。',
  },
  service: {
    name: '服务支持',
    en: 'SUPPORT',
    desc: '获取选型建议，准备项目资料，了解设备使用与售后服务。',
  },
  about: {
    name: '关于我们',
    en: 'ABOUT US',
    desc: '了解众联投资集团的产业布局，以及旗下 5 家实业企业与热泵侠产业集成平台的协同分工。',
  },
  contact: {
    name: '联系我们',
    en: 'CONTACT US',
    desc: '产品选型、工程配套、渠道合作与售后服务，欢迎与我们沟通。',
  },
} as const;
export type Page = keyof typeof pages;
export const bannerMedia: Record<Page, string> = {
  home: 'hero',
  platform: 'group',
  products: 'hero',
  solutions: 'hotel',
  cases: 'resort',
  service: 'factory',
  about: 'group',
  contact: 'home',
};
export const nav = (Object.keys(pages) as Page[]).map((key) => ({
  key,
  name: pages[key].name,
  href: key === 'home' ? '/' : '/' + key + '/',
}));

export const categories = [
  {
    id: 'heat',
    name: '热泵系列',
    en: 'HEAT PUMPS',
    image: 1,
    role: '热泵',
    usage: '住宅采暖 · 集中热水',
    detail: '结合项目所在地的气候、供水温度和供热需求，匹配空气源热泵机组。',
  },
  {
    id: 'pump',
    name: '水泵系列',
    en: 'WATER PUMPS',
    image: 2,
    role: '水泵',
    usage: '循环输送 · 供水增压',
    detail: '根据水路长度、高差和末端用水需求，匹配循环、输送及增压设备。',
  },
  {
    id: 'tank',
    name: '水箱系列',
    en: 'WATER TANKS',
    image: 3,
    role: '水箱',
    usage: '热水储存 · 系统缓冲',
    detail: '结合用水高峰、安装空间与保温需求，规划储水容量和接口布局。',
  },
  {
    id: 'control',
    name: '电控系列',
    en: 'CONTROLS',
    image: 10,
    photographic: true,
    role: '电控',
    usage: '设备联动 · 运行控制',
    detail: '根据设备数量、控制策略和通信接口，匹配电控设备。',
  },
  {
    id: 'solar',
    name: '太阳能系列',
    en: 'SOLAR THERMAL',
    image: 11,
    photographic: true,
    role: '太阳能',
    usage: '太阳能集热 · 热水供应',
    detail: '结合日照、用水量与安装面积，评估集热及辅助加热需求。',
  },
  {
    id: 'pv',
    name: '光伏系列',
    en: 'PHOTOVOLTAICS',
    image: 12,
    photographic: true,
    role: '光伏',
    usage: '屋顶发电 · 就地用电',
    detail: '结合可用屋面、遮挡情况和用电曲线，评估光伏系统配置。',
  },
];
// 系列经营范围由 companies.types 维护。仅在单品归属核实后填写 companyIds。
export interface Product {
  id: number;
  type: string;
  slug: string;
  subcategory: string;
  subtype: string;
  name: string;
  model: string;
  description: string;
  criteria: string;
  specs: [string, string][];
  companyIds?: string[];
  documents?: { label: string; href: string }[];
  featured?: boolean;
  status: 'sample' | 'published';
  image?: string;
  gallery?: { src: string; caption: string }[];
  variants?: {
    model: string;
    name: string;
    capacity: string;
    spec: string;
    scene: string;
    image?: string;
    specs?: [string, string][];
  }[];
}
export function productImage(p: Product): string {
  return p.image ?? '/p' + p.id + '.webp';
}
export const products: Product[] = [
  {
    id: 1,
    slug: 'home-heat-pump',
    subcategory: 'heating',
    subtype: '采暖',
    model: 'HP-08',
    status: 'sample',
    specs: [
      ['制热量', '8 kW'],
      ['电源', '220 V'],
      ['安装方式', '室外落地'],
    ],
    type: 'heat',
    name: '家用空气源热泵',
    description: '为独立住宅提供采暖热源，可配合地暖或风机盘管使用。',
    criteria: '住宅面积、当地冬季气温、末端类型及目标水温',
  },
  {
    id: 4,
    slug: 'cold-climate-heat-pump',
    subcategory: 'heating',
    subtype: '采暖',
    model: 'HP-16L',
    status: 'sample',
    specs: [
      ['制热量', '16 kW'],
      ['电源', '380 V'],
      ['安装方式', '室外落地'],
    ],
    type: 'heat',
    name: '低温采暖热泵',
    description: '面向冬季气温较低地区的住宅和小型公共建筑采暖项目。',
    criteria: '冬季设计温度、建筑热负荷、供回水温度及备用热源',
  },
  {
    id: 7,
    slug: 'commercial-hot-water',
    subcategory: 'hot-water',
    subtype: '热水',
    model: 'HW-36',
    status: 'sample',
    specs: [
      ['制热量', '36 kW'],
      ['电源', '380 V'],
      ['应用方式', '集中供热水'],
    ],
    type: 'heat',
    name: '商用热水机组',
    description: '适用于酒店、宿舍等需要分时制热和集中供应热水的场所。',
    criteria: '每日用水量、高峰时段、进出水温及机位面积',
  },
  {
    id: 2,
    slug: 'horizontal-centrifugal-pump',
    subcategory: 'transfer',
    subtype: '输送',
    model: 'CP-25',
    status: 'sample',
    specs: [
      ['流量', '25 m³/h'],
      ['扬程', '32 m'],
      ['结构', '卧式'],
    ],
    type: 'pump',
    name: '卧式离心泵',
    description: '用于机房水路输送和冷热水循环，便于在地面布置检修。',
    criteria: '设计流量、扬程、介质温度及基础尺寸',
  },
  {
    id: 5,
    slug: 'vertical-multistage-pump',
    subcategory: 'booster',
    subtype: '增压',
    model: 'VP-12',
    status: 'sample',
    specs: [
      ['流量', '12 m³/h'],
      ['扬程', '60 m'],
      ['结构', '立式多级'],
    ],
    type: 'pump',
    name: '立式多级泵',
    description: '适用于安装面积有限、对供水压力有较高要求的增压系统。',
    criteria: '入口压力、目标压力、峰值流量及机房净高',
  },
  {
    id: 8,
    slug: 'circulation-pump',
    subcategory: 'circulation',
    subtype: '循环',
    model: 'RP-04',
    status: 'sample',
    specs: [
      ['流量', '4 m³/h'],
      ['扬程', '8 m'],
      ['用途', '热水循环'],
    ],
    type: 'pump',
    name: '热水循环泵',
    description: '用于小型采暖回路或适配的热水回水管路，维持水流循环。',
    criteria: '回路长度、管径、介质温度及连接方式',
  },
  {
    id: 3,
    slug: 'insulated-water-tank',
    subcategory: 'storage',
    subtype: '保温储水',
    model: 'WT-2000',
    status: 'published',
    image: '/p3.webp',
    specs: [
      ['容积范围', '2,000–10,000 L'],
      ['保温层', '40–50 mm'],
      ['结构', '立式圆筒 / 法兰定制'],
    ],
    type: 'tank',
    name: '不锈钢保温水箱',
    description: '采用 SUS304 食品级不锈钢内胆与 40–50mm 聚氨酯发泡或橡塑保温层，储存预先加热的生活热水，配合热泵应对集中用水高峰。',
    criteria: '有效容积、工作压力、保温要求及进出水口位置',
    companyIds: ['yitong'],
    gallery: [
      { src: '/p3.webp', caption: '立式圆筒保温水箱标准结构图' },
      { src: '/yitong/cylindrical-flange.webp', caption: '带法兰接口立式圆筒水箱实拍' },
      { src: '/yitong/cylindrical-manhole.webp', caption: '顶部密封人孔与排气接口细节' },
      { src: '/yitong/cylindrical-body.webp', caption: 'SUS304 不锈钢罐体焊接与外观细节' },
    ],
    variants: [
      {
        model: 'WT-2000P',
        name: '立式聚氨酯发泡保温型',
        capacity: '2 m³',
        spec: '50mm 聚氨酯发泡 + 彩钢外护',
        scene: '酒店与民宿集中热水',
        image: '/p3.webp',
        specs: [
          ['容积', '2,000 L（2 m³）'],
          ['保温层', '50 mm 聚氨酯发泡'],
          ['外护材质', '彩钢板 / SUS304 定制'],
          ['内胆材质', 'SUS304 食品级不锈钢'],
        ],
      },
      {
        model: 'WT-5000F',
        name: '带法兰商用立式圆筒型',
        capacity: '5 m³',
        spec: 'SUS304 + 标准法兰接口',
        scene: '学校与医院热泵储热',
        image: '/yitong/cylindrical-flange.webp',
        specs: [
          ['容积', '5,000 L（5 m³）'],
          ['接口形式', '标准法兰接口'],
          ['保温层', '50 mm 聚氨酯发泡'],
          ['内胆材质', 'SUS304 食品级不锈钢'],
        ],
      },
      {
        model: 'WT-10000R',
        name: '工程大容量橡塑保温型',
        capacity: '10 m³',
        spec: '40–50mm 橡塑海绵 + 铝箔外护',
        scene: '园区与大型集中供热',
        image: '/yitong/cylindrical-body.webp',
        specs: [
          ['容积', '10,000 L（10 m³）'],
          ['保温层', '40–50 mm 橡塑海绵'],
          ['外护材质', '铝箔 / 不锈钢外护'],
          ['内胆材质', 'SUS304 食品级不锈钢'],
        ],
      },
    ],
  },
  {
    id: 6,
    slug: 'modular-water-tank',
    subcategory: 'modular',
    subtype: '组合式',
    model: 'WT-10000',
    status: 'published',
    image: '/p6.webp',
    specs: [
      ['容积范围', '0.125–5,000 m³'],
      ['材质', 'SUS304 不锈钢'],
      ['结构', '模块全焊接拼装'],
    ],
    type: 'tank',
    name: '组合式不锈钢水箱',
    description: '由 SUS304 食品级模压板材现场全焊接拼装，支持 0.125–5000 m³ 灵活定制，适合酒店、院校、园区及消防等大容量储水项目。',
    criteria: '储水用途、场地尺寸、基础承重及检修通道',
    companyIds: ['yitong'],
    gallery: [
      { src: '/yitong/modular-cutaway.webp', caption: '组合式不锈钢水箱内部拉筋与结构解剖图' },
      { src: '/yitong/modular-rooftop.webp', caption: '建筑屋顶大型组合式水箱交付实景' },
      { src: '/yitong/modular-skeleton.webp', caption: '内部槽钢底座与不锈钢支撑骨架细节' },
      { src: '/yitong/modular-workshop.webp', caption: '工厂车间模块化板材焊接成型现场' },
      { src: '/yitong/modular-long.webp', caption: '狭长机房定制型组合式水箱安装实景' },
      { src: '/p6.webp', caption: '组合式不锈钢水箱标准外观示意' },
    ],
    variants: [
      {
        model: 'WT-10000L',
        name: '组合式生活饮用水箱',
        capacity: '0.125–5000 m³ 定制',
        spec: 'SUS304 食品级全焊接拼装',
        scene: '住宅小区、学校与写字楼',
        image: '/yitong/modular-rooftop.webp',
        specs: [
          ['容积范围', '0.125–5,000 m³ 定制'],
          ['板材材质', 'SUS304 食品级不锈钢'],
          ['拼装工艺', '现场全焊接模压板'],
          ['适用场景', '住宅小区、学校与写字楼'],
        ],
      },
      {
        model: 'WT-20000B',
        name: '组合式商用保温水箱',
        capacity: '10–500 m³ 定制',
        spec: '40–50mm 聚氨酯或橡塑全保温',
        scene: '酒店、医院与热泵热水站',
        image: '/yitong/modular-workshop.webp',
        specs: [
          ['容积范围', '10–500 m³ 定制'],
          ['保温配置', '40–50 mm 聚氨酯/橡塑'],
          ['板材材质', 'SUS304 食品级不锈钢'],
          ['适用场景', '酒店、医院与热泵热水站'],
        ],
      },
      {
        model: 'WT-30000F',
        name: '组合式专用消防水箱',
        capacity: '18–1000 m³ 定制',
        spec: '环氧防腐槽钢底座 + 溢流透气滤网',
        scene: '建筑屋顶与地下消防储水',
        image: '/yitong/modular-cutaway.webp',
        specs: [
          ['容积范围', '18–1,000 m³ 定制'],
          ['底座结构', '环氧防腐槽钢底座'],
          ['标配附件', '溢流透气滤网与检修人孔'],
          ['适用场景', '建筑屋顶与地下消防储水'],
        ],
      },
    ],
  },
  {
    id: 16,
    slug: 'horizontal-water-tank',
    subcategory: 'horizontal',
    subtype: '卧式储水',
    model: 'WH-3000',
    status: 'published',
    image: '/yitong/horizontal-tank.webp',
    specs: [
      ['容积范围', '2–10 m³'],
      ['材质', 'SUS304 不锈钢'],
      ['结构', '卧式带加强支架'],
    ],
    type: 'tank',
    name: '卧式不锈钢水箱',
    description: '卧式筒体搭配加强不锈钢支架，重心低、受压均匀，适合层高受限的机房、车库或室外集中储水与转运场景。',
    criteria: '有效容积、安装地面承重、接口高度及保温需求',
    companyIds: ['yitong'],
    gallery: [
      { src: '/yitong/horizontal-tank.webp', caption: '卧式不锈钢储水罐与加强支架实拍' },
      { src: '/yitong/cylindrical-body.webp', caption: 'SUS304 不锈钢罐体表面工艺细节' },
      { src: '/yitong/cylindrical-manhole.webp', caption: '标准检修人孔与密封结构细节' },
    ],
    variants: [
      {
        model: 'WH-2000',
        name: '标准卧式不锈钢储水箱',
        capacity: '2 m³',
        spec: 'SUS304 筒体 + 加强不锈钢支架',
        scene: '小型机房与农饮储水',
        image: '/yitong/horizontal-tank.webp',
        specs: [
          ['容积', '2 m³'],
          ['罐体材质', 'SUS304 不锈钢'],
          ['支撑结构', '卧式加强不锈钢支架'],
          ['适用场景', '小型机房与农饮储水'],
        ],
      },
      {
        model: 'WH-5000',
        name: '商用卧式不锈钢储水箱',
        capacity: '5 m³',
        spec: 'SUS304 加厚板材 + 多路法兰接口',
        scene: '宾馆、工厂与清洗储水',
        image: '/yitong/cylindrical-body.webp',
        specs: [
          ['容积', '5 m³'],
          ['罐体材质', 'SUS304 加厚板材'],
          ['接口配置', '多路标准法兰接口'],
          ['适用场景', '宾馆、工厂与清洗储水'],
        ],
      },
      {
        model: 'WH-10000',
        name: '工程卧式不锈钢储水罐',
        capacity: '10 m³',
        spec: '加强不锈钢支架卧式储水罐',
        scene: '低层高机房与园区大容量储水',
        image: '/yitong/cylindrical-manhole.webp',
        specs: [
          ['容积', '10 m³'],
          ['罐体材质', 'SUS304 不锈钢'],
          ['支撑结构', '重载加强卧式支架'],
          ['适用场景', '低层高机房与园区大容量储水'],
        ],
      },
    ],
  },
  {
    id: 17,
    slug: 'fire-water-tank',
    subcategory: 'fire',
    subtype: '消防储水',
    model: 'WF-36000',
    status: 'published',
    image: '/yitong/modular-rooftop.webp',
    specs: [
      ['容积范围', '18–100 m³+'],
      ['材质', 'SUS304 不锈钢'],
      ['底座', '环氧防腐槽钢底座'],
    ],
    type: 'tank',
    name: '不锈钢消防水箱',
    description: '针对建筑屋顶高位消防与地下消防水池工况设计，标配环氧防腐槽钢底座、内部拉筋加固及防虫透气溢流组件。',
    criteria: '消防储水容积、屋顶荷载、进出水管径及防腐要求',
    companyIds: ['yitong'],
    gallery: [
      { src: '/yitong/modular-rooftop.webp', caption: '屋顶高位不锈钢消防水箱安装实景' },
      { src: '/yitong/modular-cutaway.webp', caption: '内部拉筋加固与结构解剖图' },
      { src: '/yitong/modular-skeleton.webp', caption: '环氧防腐槽钢底座与支撑骨架' },
    ],
    variants: [
      {
        model: 'WF-18000',
        name: '屋顶高位消防水箱',
        capacity: '18 m³',
        spec: 'SUS304 模块拼装 + 溢流透气滤网',
        scene: '多层商业楼与办公建筑',
        image: '/yitong/modular-rooftop.webp',
        specs: [
          ['容积', '18 m³'],
          ['拼装方式', 'SUS304 模块全焊接'],
          ['附件配置', '防虫溢流透气滤网'],
          ['适用场景', '多层商业楼与办公建筑'],
        ],
      },
      {
        model: 'WF-36000',
        name: '商建专用消防水箱',
        capacity: '36 m³',
        spec: '加厚拉筋结构 + 环氧防腐槽钢底座',
        scene: '综合体、医院与高层住宅',
        image: '/yitong/modular-cutaway.webp',
        specs: [
          ['容积', '36 m³'],
          ['底座结构', '环氧防腐槽钢底座'],
          ['结构加强', '内部加厚拉筋支撑'],
          ['适用场景', '综合体、医院与高层住宅'],
        ],
      },
      {
        model: 'WF-100000',
        name: '园区大容量消防水池',
        capacity: '100 m³+',
        spec: '现场全焊接拼装 + 定制消防管口',
        scene: '工业园区与大型物流基地',
        image: '/yitong/modular-skeleton.webp',
        specs: [
          ['容积', '100 m³+'],
          ['拼装方式', '现场全焊接模块化拼装'],
          ['接口配置', '定制大口径消防管口'],
          ['适用场景', '工业园区与大型物流基地'],
        ],
      },
    ],
  },
  {
    id: 18,
    slug: 'cylindrical-water-tank',
    subcategory: 'cylindrical',
    subtype: '圆形法兰',
    model: 'WC-5000',
    status: 'published',
    image: '/yitong/cylindrical-flange.webp',
    specs: [
      ['容积范围', '2–15 m³'],
      ['接口', '标准法兰定制'],
      ['结构', '波纹加强筋圆筒'],
    ],
    type: 'tank',
    name: '圆形法兰不锈钢水箱',
    description: '立式圆形筒体配合标准法兰接口，受力均匀、安装便捷、密封可靠，广泛用于生活储水与热泵工程集中配套。',
    criteria: '有效容积、法兰口径规格、承压条件及摆放空间',
    companyIds: ['yitong'],
    gallery: [
      { src: '/yitong/cylindrical-flange.webp', caption: '立式圆形法兰不锈钢水箱实拍' },
      { src: '/yitong/cylindrical-manhole.webp', caption: '顶部人孔与排气口细节' },
      { src: '/yitong/cylindrical-body.webp', caption: 'SUS304 罐体焊缝与表面工艺' },
    ],
    variants: [
      {
        model: 'WC-2000',
        name: '生活储水圆形水箱',
        capacity: '2 m³',
        spec: 'SUS304 立式圆筒 + 标准接口',
        scene: '民宿、别墅与小型商用',
        image: '/yitong/cylindrical-flange.webp',
        specs: [
          ['容积', '2 m³'],
          ['结构形式', '立式圆筒波纹加强'],
          ['接口形式', '标准进出水接口'],
          ['适用场景', '民宿、别墅与小型商用'],
        ],
      },
      {
        model: 'WC-5000F',
        name: '带法兰工程圆箱',
        capacity: '5 m³',
        spec: 'SUS304 加厚板材 + 标准法兰接口',
        scene: '酒店、学校与热泵机房',
        image: '/yitong/cylindrical-manhole.webp',
        specs: [
          ['容积', '5 m³'],
          ['板材材质', 'SUS304 加厚板材'],
          ['接口形式', '标准法兰接口'],
          ['适用场景', '酒店、学校与热泵机房'],
        ],
      },
      {
        model: 'WC-15000F',
        name: '批量定制大容量圆箱',
        capacity: '15 m³',
        spec: '工程定制法兰布局 + 加强底座',
        scene: '厂房与集中热水站配套',
        image: '/yitong/cylindrical-body.webp',
        specs: [
          ['容积', '15 m³'],
          ['接口形式', '工程定制多向法兰'],
          ['支撑结构', '加强承重底座'],
          ['适用场景', '厂房与集中热水站配套'],
        ],
      },
    ],
  },
  {
    id: 9,
    slug: 'buffer-tank',
    subcategory: 'buffer',
    subtype: '缓冲',
    model: 'BT-200',
    status: 'sample',
    specs: [
      ['容积', '200 L'],
      ['保温层', '40 mm'],
      ['用途', '冷热水缓冲'],
    ],
    type: 'tank',
    name: '缓冲水箱',
    description: '增加采暖或空调回路的水容量，缓和小负荷时的水温波动。',
    criteria: '机组最小水容量、现有管路水量及系统压力',
  },
  {
    id: 10,
    slug: 'control-cabinet',
    subcategory: 'cabinet',
    subtype: '控制柜',
    model: 'EC-04',
    status: 'sample',
    specs: [
      ['控制回路', '4 路'],
      ['通信接口', 'RS485'],
      ['安装方式', '落地式'],
    ],
    type: 'control',
    name: '系统控制柜',
    description: '集中管理泵组与热源设备的启停、运行状态和故障提示。',
    criteria: '受控设备清单、功率、联动逻辑及通信方式',
  },
  {
    id: 13,
    slug: 'pump-drive',
    subcategory: 'drive',
    subtype: '变频调速',
    model: 'VF-055',
    status: 'sample',
    specs: [
      ['功率', '5.5 kW'],
      ['电源', '380 V'],
      ['控制方式', '变频调速'],
    ],
    type: 'control',
    name: '水泵变频器',
    description: '根据压力或流量需求调节电机转速，适用于变流量水系统。',
    criteria: '电机铭牌参数、调速范围和反馈信号',
  },
  {
    id: 11,
    slug: 'solar-water-heater',
    subcategory: 'heater',
    subtype: '热水器',
    model: 'ST-200',
    status: 'sample',
    specs: [
      ['容积', '200 L'],
      ['集热管', '20 支'],
      ['集热形式', '真空管'],
    ],
    type: 'solar',
    name: '太阳能热水器',
    description: '通过真空管集热并储存热水，适用于日照充足的住宅屋面。',
    criteria: '日均用水量、屋面朝向、管路距离和辅助热源',
  },
  {
    id: 14,
    slug: 'flat-plate-collector',
    subcategory: 'collector',
    subtype: '集热器',
    model: 'SC-20',
    status: 'sample',
    specs: [
      ['集热面积', '2 m²'],
      ['结构', '平板式'],
      ['布置方式', '分组排列'],
    ],
    type: 'solar',
    name: '平板集热器',
    description: '用于集中热水系统，可根据屋面条件分组布置集热阵列。',
    criteria: '集热面积、日照条件、循环方式和用水时段',
  },
  {
    id: 12,
    slug: 'pv-module',
    subcategory: 'module',
    subtype: '组件',
    model: 'PV-550',
    status: 'sample',
    specs: [
      ['峰值功率', '550 W'],
      ['电池类型', '单晶硅'],
      ['安装场景', '屋顶'],
    ],
    type: 'pv',
    name: '光伏组件',
    description: '将太阳光转化为直流电，可用于住宅及工商业屋顶发电。',
    criteria: '可用面积、屋面条件、遮挡情况和用电需求',
  },
  {
    id: 15,
    slug: 'pv-inverter',
    subcategory: 'inverter',
    subtype: '逆变器',
    model: 'INV-10',
    status: 'sample',
    specs: [
      ['输出功率', '10 kW'],
      ['输出电压', '380 V'],
      ['输出类型', '三相交流'],
    ],
    type: 'pv',
    name: '光伏逆变器',
    description: '将光伏组件输出的直流电转换为交流电，配合现场用电系统。',
    criteria: '组件参数、阵列配置、接入电压和安装环境',
  },
];

export type CategoryId = 'heat' | 'pump' | 'tank' | 'control' | 'solar' | 'pv';

export interface SceneSystemRole {
  categoryId: CategoryId;
  role: string;
}

export interface Scene {
  id: string;
  name: string;
  shortName: string;
  en: string;
  image: string;
  title: string;
  intro: string;
  metrics: [string, string][];
  challenges: string[];
  steps: string[];
  systemRoles: SceneSystemRole[];
  products: number[];
  needs: string;
}

export const scenes: Scene[] = [
  {
    id: 'home',
    name: '住宅采暖',
    shortName: '住宅',
    en: 'RESIDENTIAL',
    image: 'home',
    title: '让不同房间按需供暖',
    intro:
      '住宅的朝向、保温条件和使用时段各不相同。先按房间梳理热负荷，再确定热源和水路配置。',
    metrics: [
      ['典型末端', '地暖 / 风机盘管'],
      ['配置方式', '一户一策分室控温'],
      ['系统组成', '热泵 + 循环泵 + 缓冲水箱'],
    ],
    challenges: [
      '不同朝向、外窗面积与墙体保温差异明显，仅按建筑面积估算易造成热负荷偏差。',
      '部分房间关闭末端后系统水容量下降、阻力变化，易引发水力失衡或主机频繁启停。',
      '室外机位通风、化霜排水与夜间静音条件受限，需在选型阶段同步核对安装边界。',
    ],
    steps: [
      '以当地冬季气温和地暖、风机盘管的供水需求为依据选择热泵。',
      '根据各分区的管路阻力匹配循环泵，核对部分房间关闭后的流量。',
      '按系统水容量评估缓冲水箱的需求，并预留室外机通风和检修空间。',
    ],
    systemRoles: [
      {
        categoryId: 'heat',
        role: '作为核心清洁热源，结合当地冬季气温与末端供水温度要求稳定制热。',
      },
      {
        categoryId: 'pump',
        role: '维持采暖闭式回路水力循环，兼顾部分房间关闭后的管路流量平衡。',
      },
      {
        categoryId: 'tank',
        role: '通过缓冲水箱增加系统水容量，缓和小负荷工况下的水温波动并保护主机。',
      },
    ],
    products: [1, 8, 9],
    needs: '项目城市、采暖面积、房屋保温情况、末端类型',
  },
  {
    id: 'hotel',
    name: '酒店热水',
    shortName: '酒店',
    en: 'HOSPITALITY',
    image: 'hotel',
    title: '应对早晚集中用水高峰',
    intro:
      '酒店的用水量随入住率和时段变化。将加热时间与储水容量一起规划，兼顾客房高峰和夜间低负荷。',
    metrics: [
      ['负荷特征', '早晚集中洗浴高峰'],
      ['运行策略', '分时预热 + 储水补热'],
      ['系统组成', '商用热泵 + 离心泵 + 保温水箱'],
    ],
    challenges: [
      '客房入住率随淡旺季与节假日波动，早晚集中洗浴时段瞬时热水需求陡增。',
      '建筑楼层高、供回水管路长，若循环水力不均，远端客房易出现等待热水时间偏长问题。',
      '既有营业场所改造机房空间与停水窗口有限，常需兼顾原备用热源接口与分批切换。',
    ],
    steps: [
      '按客房数、入住率和洗浴时段估算高峰热水需求，区分客房与后勤用水。',
      '结合机组可运行时间安排预热和补热，预留高峰时段的储水量。',
      '结合建筑分区规划供回水管路，核对远端客房的等水时间。',
    ],
    systemRoles: [
      {
        categoryId: 'heat',
        role: '承担集中热水制备任务，支持按入住率与时段分时制热及多机并联。',
      },
      {
        categoryId: 'pump',
        role: '负责机房冷热水大流量循环与远端回水输送，缩短客房末端等水时间。',
      },
      {
        categoryId: 'tank',
        role: '利用不锈钢保温水箱预先储存热水，削峰填谷应对集中洗浴高峰。',
      },
    ],
    products: [7, 2, 3],
    needs: '客房数量、入住率、用水时段、现有机房及管路情况',
  },
  {
    id: 'factory',
    name: '工业园区',
    shortName: '园区',
    en: 'INDUSTRIAL',
    image: 'factory',
    title: '分区规划园区供水与热水',
    intro:
      '生产配套、员工宿舍和后勤用水的压力与时段各不相同。分开梳理各区域的需求，便于分期建设和检修。',
    metrics: [
      ['建筑特点', '多楼栋 / 高差分区'],
      ['建设方式', '按需分期 + 备用冗余'],
      ['系统组成', '商用热泵 + 多级泵 + 组合水箱'],
    ],
    challenges: [
      '厂房生产配套、办公楼与员工宿舍用水时段与压力标准不同，共网运行易相互干扰。',
      '园区占地广、楼栋高差较大，交接班淋浴高峰与生产用水叠加时易导致末端水压不足。',
      '园区常分期投产或后期扩建，对机房模块化拼装、检修通道及并网预留提出较高要求。',
    ],
    steps: [
      '按楼栋和班次记录用水量，分别核算各区域的水压与储水需求。',
      '生活供水分区增压，结合机房空间选择水箱规格和进出水口位置。',
      '宿舍淋浴区按交接班时间安排集中制热，规划分期投用和备用设备。',
    ],
    systemRoles: [
      {
        categoryId: 'heat',
        role: '针对宿舍淋浴区与后勤集中热水按交接班时段错峰制热，支持分期并联扩展。',
      },
      {
        categoryId: 'pump',
        role: '通过立式多级泵实现高低区生活供水分区增压，保障远端及高层水压稳定。',
      },
      {
        categoryId: 'tank',
        role: '采用模块拼装式组合不锈钢水箱，灵活适配机房尺寸并满足大容量储水需求。',
      },
    ],
    products: [7, 5, 6],
    needs: '园区总图、各楼栋用途、班次人数、供水高差及扩建计划',
  },
  {
    id: 'rooftop',
    name: '屋顶能源',
    shortName: '屋顶',
    en: 'SOLAR ENERGY',
    image: 'rooftop',
    title: '屋顶空间如何兼顾热水与发电',
    intro:
      '楼顶面积有限时，可根据热水需求和白天的用电量，比较太阳能集热、光伏发电与两者分区布置的可行性。',
    metrics: [
      ['能源形态', '太阳能集热 + 光伏发电'],
      ['规划原则', '日照遮挡与荷载复核'],
      ['系统组成', '光热 + 光伏 + 集中电控'],
    ],
    challenges: [
      '建筑可用屋面面积有限，且受女儿墙、风机、水箱等构件遮挡影响，需精细规划分区排布。',
      '生活热水与白天用电负荷曲线并存，需综合权衡光热集热面积与光伏发电装机比例。',
      '多能源设备并存时，集热补热、光伏发电与既有热源状态分散，需要统一监测与联动控制。',
    ],
    steps: [
      '梳理可用屋面、日照遮挡和设备检修空间，由专业团队复核建筑条件。',
      '根据用水时段估算集热需求，结合现有热源和储水设备安排补热。',
      '对照白天用电负荷评估光伏配置，明确电控设备的监测与联动需求。',
    ],
    systemRoles: [
      {
        categoryId: 'solar',
        role: '利用屋面日照直接集热制备生活热水，优先承担日间基础预热负荷。',
      },
      {
        categoryId: 'pv',
        role: '在无遮挡主屋面布置光伏组件，将太阳能转化为电能供白天负载就地消纳。',
      },
      {
        categoryId: 'control',
        role: '通过系统控制柜统一监测集热、补热与用电设备运行状态，实现多回路联动管理。',
      },
    ],
    products: [11, 12, 10],
    needs: '屋面平面图、日均热水量、分时用电记录和现有设备清单',
  },
];
export const faq = [
  [
    '产品选型',
    '选热泵只需要看建筑面积吗？',
    '还需要了解项目所在城市、建筑保温、层高和供暖末端。相同面积的住宅，使用地暖与使用暖气片时，所需的供水温度可能不同。',
  ],
  [
    '产品选型',
    '怎样确定水泵需要的流量和扬程？',
    '先明确水泵用于闭式循环还是供水增压。准备设计流量、管径、管长、阀件与末端压力要求，供水项目还需说明入口压力和供水高差。',
  ],
  [
    '产品选型',
    '保温水箱和缓冲水箱有什么区别？',
    '生活热水保温水箱主要用于储存热水，选型要看高峰用水量和补热能力。缓冲水箱主要用于采暖或制冷回路，选型要看系统水容量和运行条件。两者的材质、承压和适用介质需分别核对。',
  ],
  [
    '项目配套',
    '改造项目能否沿用原来的设备？',
    '可先整理原设备铭牌、系统图、运行记录和现场照片，再逐项核对接口、压力、温度与控制方式，确定保留和更换范围。',
  ],
  [
    '项目配套',
    '询价前需要准备哪些资料？',
    '请列出项目所在地、使用场景、计划数量和交付时间。已有选型清单或设计图纸时，可一并提供设备参数和安装限制。',
  ],
  [
    '售后服务',
    '设备出现故障，如何描述问题？',
    '请记录型号、序列号、故障代码、发生时间和异常现象，保留显示屏照片及购买凭证。联系原销售或安装服务商时，说明设备所在区域和可联系时间。',
  ],
  [
    '售后服务',
    '如何确认保修范围和期限？',
    '请查看随设备提供的保修凭证和采购合同。整机、配件与安装服务可能有不同的责任主体，建议按订单和设备编号向原销售方核实。',
  ],
  [
    '产品选型',
    '太阳能集热和光伏发电怎么选？',
    '太阳能集热直接加热介质，适合有稳定热水需求的项目。光伏组件将太阳光转化成电能，选型前要了解屋面条件和用电时段。两类需求可以一起评估。',
  ],
  [
    '项目配套',
    '电控设备选型需要哪些资料？',
    '请准备设备清单、运行时段、控制逻辑以及已有设备的通信接口资料，标明需要集中监测和联动的设备。',
  ],
  [
    '产品选型',
    '水泵业务可以联系哪家公司？',
    '壹泵江湖和众联智水均有水泵业务。已有合作公司可在咨询时注明公司名称，新项目可先说明使用场景、流量和扬程需求。',
  ],
];
export const topics = ['产品选型', '项目配套', '渠道合作', '售后服务'];

export const topicGuides: Record<string, string[]> = {
  产品选型: [
    '使用场景、设备类型、参考型号或关键参数（如制热量、流量/扬程、容积）',
    '项目所在城市、气候条件、供回水温度或末端形式',
    '采购数量、期望交货时间及意向企业（如有）',
  ],
  项目配套: [
    '项目城市、建筑用途、面积、客房/班次人数或负荷条件',
    '改造项目可附原设备铭牌、系统图与现有机房/管路条件',
    '分期投用计划、控制联动要求与整体交付节奏',
  ],
  渠道合作: [
    '意向经营区域与目前服务的客户类型及网络覆盖',
    '重点关注的产品系列、主营业务方向与合作意向',
    '现有售前勘察、工程安装及售后维保承接能力',
  ],
  售后服务: [
    '设备型号、机身序列号、铭牌照片及购买凭证',
    '故障代码、发生时间、异常运行现象与显示屏状态',
    '原销售或安装单位、设备所在区域及可联系时段',
  ],
};

export const aliases: Record<number, string> = {
  1: '空气能 家用热泵 供暖热泵 地暖',
  4: '空气能 供暖热泵 采暖机',
  7: '空气能 热泵机组 酒店热水 商用热泵',
  2: '循环泵 离心泵',
  5: '增压泵 加压泵 多级泵',
  8: '回水泵 循环泵',
  3: '不锈钢水箱 储水箱 热水箱 壹筒江湖',
  6: '拼装水箱 储水箱 组合水箱 方形水箱 壹筒江湖',
  9: '缓冲罐',
  16: '卧式水箱 储水罐 不锈钢水箱 壹筒江湖',
  17: '消防水箱 高位水箱 消防水池 不锈钢水箱 壹筒江湖',
  18: '圆形水箱 法兰水箱 圆筒水箱 不锈钢水箱 壹筒江湖',
  10: '电控柜 控制箱 配电柜',
  13: '变频调速',
  11: '光热 真空管',
  14: '光热 太阳能板',
  12: '太阳能板 发电板',
  15: '并网逆变器',
};
export function productPath(id: number) {
  const product = products.find((p) => p.id === id);
  if (!product) throw new Error('未找到目录产品 ' + id);
  return '/products/' + product.slug + '/';
}
export function categoryPath(id: string) {
  return '/products/series/' + id + '/';
}
export function solutionPath(id: string) {
  return '/solutions/' + id + '/';
}
export function categoryProducts(categoryId: string): Product[] {
  return products.filter((p) => p.type === categoryId);
}
export function featuredProducts(categoryId: string, limit = 3): Product[] {
  const list = categoryProducts(categoryId);
  const pinned = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);
  return [...pinned, ...rest].slice(0, limit);
}
export function companyDetailPath(company: Pick<Company, 'id' | 'kind'>): string {
  if (company.kind === 'platform') return '/platform/';
  return `/about/${company.id}/`;
}
export function companyProductsPath(
  company: Pick<Company, 'id' | 'kind' | 'types'>,
) {
  if (company.kind === 'platform') return '/platform/';
  if (company.types.length === 1) {
    return categoryPath(company.types[0]) + '?company=' + company.id;
  }
  return '/products/#company-' + company.id;
}
export function companyProducts(company: Pick<Company, 'types'>): Product[] {
  return products.filter((p) => company.types.includes(p.type));
}
export function productCompanies(p: Product) {
  return companiesFor(p.type).filter(
    (c) => !p.companyIds?.length || p.companyIds.includes(c.id),
  );
}
export function sceneProducts(scene: Scene): Product[] {
  return scene.products
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}
export function sceneRequirement(scene: Scene) {
  const names = sceneProducts(scene).map((p) => p.name);
  return names.length
    ? `${scene.name}配套方案（${names.join('、')}）`
    : `${scene.name}配套方案`;
}
export function sceneNeeds(scene: Scene) {
  return scene.needs
    .split(/[、，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export type Category = (typeof categories)[number];

export function companyCategories(company: Pick<Company, 'types'>): Category[] {
  return company.types
    .map((id) => categories.find((c) => c.id === id))
    .filter((c): c is Category => Boolean(c));
}

export function companyProductCount(company: Pick<Company, 'types'>) {
  return products.filter((p) => company.types.includes(p.type)).length;
}

export interface CooperationMode {
  id: string;
  title: string;
  badge?: string;
  desc: string;
  topic: string;
  item?: string;
  ctaLabel?: string;
  prep: string[];
}

export const cooperationModes: CooperationMode[] = [
  {
    id: 'equipment',
    title: '设备采购',
    badge: '产品选型',
    desc: '按项目清单核对产品类型、设备参数、数量和交付安排。',
    topic: '产品选型',
    item: '设备采购与产品选型咨询',
    ctaLabel: '咨询设备采购',
    prep: [
      '项目所在城市与计划交付周期',
      '设备品类、参考型号或关键参数',
      '采购数量及意向企业（如有）',
    ],
  },
  {
    id: 'channel',
    title: '渠道合作',
    badge: '合伙人 / 经销',
    desc: '面向区域经销商与城市合伙人，支持集团自有全系与同行优质货源一站式混批集采，享合伙人阶梯批采优惠与区域经营支持。',
    topic: '渠道合作',
    item: '区域渠道与合伙人批采合作',
    ctaLabel: '咨询渠道合作',
    prep: [
      '意向经营区域与现有销售服务网络',
      '重点关注的产品系列与混批集采方向',
      '区域经销、合伙人合作及售后承接能力',
    ],
  },
  {
    id: 'sales',
    title: '兼职销售',
    badge: '轻资产推广',
    desc: '面向家装设计、建材门店、物业工程及拥有暖通人脉的个人推广者，通过「热泵侠」小程序零囤货推广设备与以旧换新业务，成交即享透明佣金收益，选型与售后全由平台兜底。',
    topic: '渠道合作',
    item: '热泵侠兼职销售入驻咨询',
    ctaLabel: '申请兼职销售',
    prep: [
      '所在城市与常覆盖的客户场景（住宅/商业/园区）',
      '现有家装、建材、物业或工程渠道人脉情况',
      '个人推广或团队兼职分销合作意向',
    ],
  },
  {
    id: 'installer',
    title: '师傅入驻',
    badge: '同城即时接单',
    desc: '面向暖通、水电、热泵及太阳能安装维保师傅与本地服务团队，依托「热泵侠」小程序类似货拉拉模式的同城即时派单与抢单大厅，就近承接安装、以旧换新拆装与官方保修工单。',
    topic: '渠道合作',
    item: '热泵侠认证师傅入驻接单咨询',
    ctaLabel: '申请师傅入驻',
    prep: [
      '常驻服务城市及可覆盖的同城接单半径',
      '擅长品类（热泵、水泵、水箱、电控、太阳能/光伏）及施工经验',
      '个人技师或本地维保服务团队人数与工具配置',
    ],
  },
];

export interface SynergyStep {
  step: string;
  title: string;
  desc: string;
}

export const synergySteps: SynergyStep[] = [
  {
    step: '01',
    title: '集团统筹协同',
    desc: '众联投资集团统筹旗下 5 家实业企业与热泵侠产业集成平台，围绕能源与水系统梳理业务分工与跨企资源衔接。',
  },
  {
    step: '02',
    title: '五企实业专精',
    desc: '众联智电、壹筒江湖、壹泵江湖、众联智水、梅森尼尔五家实业企业分别承接热泵、水泵、水箱、电控、太阳能与光伏六类业务，保持品类专注。',
  },
  {
    step: '03',
    title: '平台集成赋能',
    desc: '热泵侠产业集成平台汇集集团自有全系与行业优品，在官网、小程序、商城与公众号承载品牌宣发、终端触达、经销集采与安装师傅活动。',
  },
  {
    step: '04',
    title: '项目联合选型',
    desc: '面对多品类配套需求，按场景联动对应实业企业与集成平台核对参数、接口与交付节奏，简化对接链路。',
  },
];

export interface SupportChannel {
  id: string;
  badge: string;
  title: string;
  desc: string;
  image: string;
  prep: string[];
  cta: string;
  href: string;
  topic?: string;
  openModal?: boolean;
}

export const supportChannels: SupportChannel[] = [
  {
    id: 'selection',
    badge: '售前选型',
    title: '产品选型',
    desc: '按工况与负荷快速匹配热泵、水泵、水箱、电控及光热光伏六大系列型号。',
    image: '/service/selection.webp',
    prep: [
      '项目城市、气候条件与介质温度',
      '建筑面积、用水量或扬程负荷参数',
      '末端形式及安装空间条件',
    ],
    cta: '浏览产品',
    href: '/products/',
  },
  {
    id: 'solution',
    badge: '系统配套',
    title: '项目配套',
    desc: '面向住宅、酒店、园区与屋顶能源项目，提供多品类协同配置与改造评估。',
    image: '/service/solution.webp',
    prep: [
      '建筑类型、规模与高峰用能规律',
      '现有机房空间或改造接口约束',
      '分期投用及联动控制需求',
    ],
    cta: '查找方案',
    href: '/solutions/',
  },
  {
    id: 'aftersales',
    badge: '售后支持',
    title: '售后服务',
    desc: '核对设备编号与运行异常，快速衔接原厂技术排查、备件调拨与同城响应。',
    image: '/service/aftersales.webp',
    prep: [
      '设备型号、机身编号及铭牌照片',
      '故障代码或异常运行现象说明',
      '采购凭证、所在区域与联系时段',
    ],
    cta: '售后咨询',
    href: '/contact/?topic=售后服务',
    topic: '售后服务',
    openModal: true,
  },
];

export const serviceBoundaries: string[] = [
  '选型核对：目录展示参数为示例参考，正式选型需结合当地气候、系统负荷与现场安装条件逐项复核。',
  '配套联调：涉及多品类组合或旧系统改造时，建议一并提供原设备铭牌与系统图，便于核对接口与控制方式。',
  '凭证核验：整机、配件与安装服务的保修范围及期限以采购合同和随附保修凭证为准，请按订单与设备编号核实。',
  '水泵对接：壹泵江湖与众联智水均负责水泵业务，已有合作公司可在咨询时注明，新项目可先提供使用场景、流量与扬程需求。',
];

export const searchItems = [
  ...categories.map((c) => ({
    name: c.name,
    group: '产品系列',
    href: categoryPath(c.id),
    keywords: c.usage + ' ' + c.en,
  })),
  ...products.map((p) => ({
    name: p.name,
    group: '产品',
    href: productPath(p.id),
    keywords: [
      categories.find((c) => c.id === p.type)?.role,
      aliases[p.id],
      p.model,
      p.subtype,
      p.description,
    ].join(' '),
  })),
  ...scenes.map((s) => ({
    name: s.name,
    group: '应用方案',
    href: solutionPath(s.id),
    keywords: s.intro,
  })),
  ...topics.map((topic) => ({
    name: topic,
    group: '业务咨询',
    href: '/contact/?topic=' + topic,
    keywords: topic === '售后服务' ? '报修 维修' : '咨询',
  })),
  {
    name: brand.name,
    group: '集团',
    href: '/about/',
    keywords: [
      brand.shortName,
      brand.endorsement,
      ...brand.channels,
      '集团 总部 旗下企业 产业平台',
    ].join(' '),
  },
  ...companies.map((c) => ({
    name: c.name,
    group: c.kind === 'platform' ? '产业平台' : '旗下企业',
    href: companyDetailPath(c),
    keywords: [
      c.shortScope,
      businessNames(c.types),
      c.badge,
      ...(c.platformTags ?? []),
      c.kind === 'platform'
        ? '产业平台 小程序 同行囤货 优品集成 以旧换新 产品保修 兼职销售 师傅接单 货拉拉 合伙人 批量采购'
        : '',
    ]
      .filter(Boolean)
      .join(' '),
  })),
  ...nav
    .slice(1)
    .filter((n) => n.key !== 'platform')
    .map((n) => ({
      name: n.name,
      group: '页面',
      href: n.href,
      keywords: n.key === 'contact' ? '电话 邮箱 地址' : '',
    })),
  ...faq.map(([group, name], i) => ({
    name,
    group: '问答',
    href: '/service/#q' + i,
    keywords: group,
  })),
];

import type { Company } from './site';

export const caseIndustries = [
  { id: 'hotel', name: '酒店民宿' },
  { id: 'residence', name: '住宅采暖' },
  { id: 'park', name: '工业园区' },
  { id: 'hospital', name: '医院康养' },
  { id: 'school', name: '学校宿舍' },
  { id: 'commercial', name: '商业综合体' },
  { id: 'energy', name: '光伏与屋顶能源' },
] as const;

export type CaseIndustryId = (typeof caseIndustries)[number]['id'];
export type CaseSceneId = 'home' | 'hotel' | 'factory' | 'rooftop';

export interface CaseStudy {
  slug: string;
  name: string;
  href: string;
  featured: boolean;
  industry: CaseIndustryId;
  scene: CaseSceneId;
  tag: string;
  image: string;
  region: string;
  year: number;
  scale: string;
  scope: string;
  equipment: string;
  productIds: number[];
  categoryIds: string[];
  challenge: string;
  detail: string;
  highlights: string[];
  result: string;
  metrics: [string, string][];
  status: 'sample' | 'published';
}

export const cases: CaseStudy[] = [
  {
    slug: 'yunqi-lakeside-resort',
    name: '云栖湖畔度假酒店',
    href: '/cases/detail/',
    featured: true,
    industry: 'hotel',
    scene: 'hotel',
    tag: '集中热水改造 · 标杆示例',
    image: 'resort',
    region: '华东 · 浙江（示例）',
    year: 2025,
    scale: '180 间客房 · 日均热水 28 吨',
    scope: '180 间客房 · 集中热水改造',
    equipment: '商用热水机组 4 台、卧式离心泵 2 台、不锈钢保温水箱 2 组、系统控制柜 1 套',
    productIds: [7, 2, 3, 10],
    categoryIds: ['heat', 'pump', 'tank', 'control'],
    challenge:
      '酒店早晚洗浴时段高度集中，原有系统在入住率超过 80% 时远端客房等待热水时间较长，且夜间低负荷段机组启停频繁，能耗与噪音难以兼顾。',
    detail:
      '项目按客房入住率与洗浴曲线重新划分预热时段，将主楼与湖景翼楼的回水循环分路平衡，并保留原有备用热源接口，通过系统控制柜统一协调热泵补热与循环泵启停。',
    highlights: [
      '分时段预热与谷电蓄热策略结合，平抑早晚洗浴高峰负荷',
      '主楼与远端翼楼独立回水循环，缩短客房末端冷水排放等待',
      '保留既有备用热源切换接口，改造期间分批施工不停业',
    ],
    result: '分区完成客房末端水温与高峰补热测试，系统在模拟满房工况下运行平稳。',
    metrics: [
      ['客房规模', '180 间'],
      ['储热容积', '28 m³（示例）'],
      ['末端响应', '分区循环达标'],
    ],
    status: 'sample',
  },
  {
    slug: 'qinglan-mountain-residence',
    name: '青岚山居住宅区',
    href: '/cases/detail/',
    featured: true,
    industry: 'residence',
    scene: 'home',
    tag: '分户采暖配套 · 标杆示例',
    image: 'residence',
    region: '华北 · 河北（示例）',
    year: 2025,
    scale: '36 户独立住宅 · 地暖与末端分室控温',
    scope: '36 户住宅 · 分户采暖',
    equipment: '家用空气源热泵、热水循环泵、缓冲水箱各 36 套',
    productIds: [1, 8, 9],
    categoryIds: ['heat', 'pump', 'tank'],
    challenge:
      '社区内各栋住宅朝向、外窗面积与保温条件差异明显，部分户型存在客餐厅与卧室同时开启或局部关闭时的水力失衡与主机短循环风险。',
    detail:
      '项目按户逐一核算冬季设计热负荷，分别匹配空气源热泵主机、地暖循环泵与 200L 级缓冲水箱，并在室外机位预留充足通风与防冻检修通道。',
    highlights: [
      '一户一策核算热负荷，兼顾不同朝向与楼层保温差异',
      '配置缓冲水箱稳定小负荷工况水量，减少热泵压缩机频繁启停',
      '标准化管路与静音减振安装，方便后期逐户巡检与配件维护',
    ],
    result: '逐户完成分区温控、水力平衡与地暖回路满载调试，交付完整户内档案。',
    metrics: [
      ['交付户数', '36 户'],
      ['采暖末端', '地暖 + 温控'],
      ['水力配置', '独立缓冲回路'],
    ],
    status: 'sample',
  },
  {
    slug: 'xinzhou-smart-industrial-park',
    name: '新洲智造产业园',
    href: '/cases/detail/',
    featured: true,
    industry: 'park',
    scene: 'factory',
    tag: '园区供水与热水 · 标杆示例',
    image: 'park',
    region: '华东 · 江苏（示例）',
    year: 2024,
    scale: '6 栋厂房与配套宿舍 · 1,200 人班次用水',
    scope: '6 栋厂房 · 园区供水与热水',
    equipment: '立式多级泵 6 台、组合式不锈钢水箱 2 组、商用热水机组 3 台、水泵变频器 2 套',
    productIds: [7, 5, 6, 13],
    categoryIds: ['heat', 'pump', 'tank', 'control'],
    challenge:
      '园区占地广、楼栋高差较大，生产后勤供水与员工宿舍交接班淋浴高峰叠加，单一管网难以兼顾末端水压稳定与错峰节能运行。',
    detail:
      '项目将厂房生活供水与宿舍集中热水分开规划，采用立式多级泵配合变频调速实现分区恒压增压，宿舍区按交接班时间错峰制热并配置模块拼装水箱。',
    highlights: [
      '供水与热水双系统解耦布置，避免生产用水与淋浴高峰相互干扰',
      '变频恒压增压覆盖高低区楼栋，兼顾高峰流量与低谷节能',
      '模块化组合水箱适配现有机房空间，预留二期扩建并网接口',
    ],
    result: '按楼栋完成增压供水与宿舍热水系统的分期交付与联调验收。',
    metrics: [
      ['覆盖建筑', '6 栋厂房'],
      ['班次保障', '1,200 人'],
      ['建设方式', '分区两期交付'],
    ],
    status: 'sample',
  },
  {
    slug: 'kangning-rehab-hospital',
    name: '康宁康复医院热水与采暖项目',
    href: '/cases/detail/',
    featured: false,
    industry: 'hospital',
    scene: 'hotel',
    tag: '医养恒温热水 · 示例案例',
    image: 'hotel',
    region: '华中 · 湖北（示例）',
    year: 2025,
    scale: '240 张康养床位 · 24 小时恒温热水与采暖',
    scope: '240 床位 · 全天候热水与采暖保障',
    equipment: '低温采暖热泵 4 台、商用热水机组 3 台、卧式离心泵 2 台、不锈钢保温水箱 2 组',
    productIds: [4, 7, 2, 3],
    categoryIds: ['heat', 'pump', 'tank'],
    challenge:
      '康养病房对水温稳定性与夜间低噪运行要求高，且全天多时段均有用水需求，系统需兼顾连续运行可靠性与检修冗余。',
    detail:
      '采用多机并联与主备轮值策略配置热泵与水泵，生活热水与冬季采暖分回路独立控制，保障病房区全天候稳定供温与低噪环境。',
    highlights: [
      '多机组并联互为备用，单机检修不影响病房连续供热与热水',
      '低噪机房隔振与夜间静音策略，匹配康养休息环境要求',
      '水温分级监控与定期高温巡检逻辑，兼顾舒适与卫生管理',
    ],
    result: '完成病房区 24 小时水温波动复核与主备切换演练。',
    metrics: [
      ['服务床位', '240 床'],
      ['供热模式', '主备并联'],
      ['运行周期', '24 小时连续'],
    ],
    status: 'sample',
  },
  {
    slug: 'zhixing-college-dormitory',
    name: '知行学院学生宿舍集中热水项目',
    href: '/cases/detail/',
    featured: false,
    industry: 'school',
    scene: 'hotel',
    tag: '校园光热联供 · 示例案例',
    image: 'workshop',
    region: '西南 · 四川（示例）',
    year: 2024,
    scale: '4 栋学生公寓 · 1,600 名在校生淋浴热水',
    scope: '4 栋宿舍 · 太阳能与热泵联供热水',
    equipment: '商用热水机组 4 台、平板集热器阵列、不锈钢保温水箱 4 组、热水循环泵 4 台',
    productIds: [7, 3, 8, 14],
    categoryIds: ['heat', 'tank', 'pump', 'solar'],
    challenge:
      '学生晚间下课后 21:00–23:00 集中洗浴，瞬时用水峰值极高，而白天宿舍楼空置率高，需要充分利用日间日照与谷电时段蓄热。',
    detail:
      '在宿舍楼屋面布置平板太阳能集热阵列承担白天基础预热，阴雨天及晚间高峰由商用空气源热泵自动补热，实现校园集中热水的低成本稳定供应。',
    highlights: [
      '平板太阳能优先集热 + 空气源热泵智能补热，适应多云天气',
      '按楼栋分设保温储水与回水循环，满足晚间 2 小时集中淋浴峰值',
      '预留校园后勤计量与远程状态监测接口，降低日常巡检人力',
    ],
    result: '顺利通过开学季集中洗浴压力测试，各楼层高峰水压水温稳定。',
    metrics: [
      ['覆盖宿舍', '4 栋公寓'],
      ['服务师生', '1,600 人'],
      ['能源方式', '太阳能 + 热泵'],
    ],
    status: 'sample',
  },
  {
    slug: 'xinghui-commercial-plaza',
    name: '星汇商业广场综合能源站',
    href: '/cases/detail/',
    featured: false,
    industry: 'commercial',
    scene: 'factory',
    tag: '商业综合体机房 · 示例案例',
    image: 'factory',
    region: '华南 · 广东（示例）',
    year: 2024,
    scale: '3.2 万㎡商业综合体 · 机房循环与集中控制',
    scope: '3.2 万㎡商业体 · 机房泵组与电控升级',
    equipment: '低温采暖热泵 6 台、卧式离心泵 4 台、组合式不锈钢水箱 1 组、系统控制柜与水泵变频器 3 套',
    productIds: [4, 2, 6, 10, 13],
    categoryIds: ['heat', 'pump', 'tank', 'control'],
    challenge:
      '商业综合体餐饮、零售与影院营业时段与负荷变化跨度大，原定频水泵在过渡季长期满负荷运行，机房能耗偏高且设备状态分散。',
    detail:
      '对既有冷热水机房实施变频调速与集中电控升级，依据管网压差自动调节卧式离心泵频率，并接入热源与水箱液位联动监测。',
    highlights: [
      '变流量变频控制匹配商业峰谷客流，显著降低过渡季泵组空耗',
      '系统控制柜集成多路启停、压差反馈与异常告警，便于物业值守',
      '标准化机房管路标识与维修旁路，缩短日常维保停机窗口',
    ],
    result: '完成机房全自动群控联调，物业团队实现单屏查看泵组与热源状态。',
    metrics: [
      ['商业面积', '3.2 万㎡'],
      ['控制策略', '压差变频群控'],
      ['机房改造', '不停业切换'],
    ],
    status: 'sample',
  },
  {
    slug: 'green-rooftop-pv-solar',
    name: '绿能屋顶分布式光伏与太阳能联供示范',
    href: '/cases/detail/',
    featured: false,
    industry: 'energy',
    scene: 'rooftop',
    tag: '屋顶光热光伏协同 · 示例案例',
    image: 'rooftop',
    region: '华东 · 山东（示例）',
    year: 2025,
    scale: '2,400 ㎡工业与办公屋面 · 光伏发电 + 太阳能热水',
    scope: '2,400 ㎡屋面 · 光伏与太阳能分区联供',
    equipment: '光伏组件阵列、光伏逆变器 4 台、太阳能热水器与集热系统、系统控制柜 1 套',
    productIds: [11, 12, 15, 10],
    categoryIds: ['solar', 'pv', 'control'],
    challenge:
      '建筑屋面面积有限且存在女儿墙与风机遮挡，既要满足办公与宿舍生活热水需求，又希望在白天用电高峰就地消纳光伏电力。',
    detail:
      '结合屋面日照阴影分析，将南向无遮挡主区域布置高功率光伏组件与三相并网逆变器，次区域布置太阳能集热热水系统，并通过系统控制柜统一监测发电与热源状态。',
    highlights: [
      '光热与光伏分区错落排布，避开建筑阴影并预留屋面检修通道',
      '白天光伏电力优先供给办公与设备负载，提升屋面综合用能价值',
      '电控系统统一采集发电、储热与补热状态，实现屋顶能源可视化管理',
    ],
    result: '完成屋面荷载复核、并网调试及光热协同运行验收。',
    metrics: [
      ['利用屋面', '2,400 ㎡'],
      ['协同形态', '光伏 + 太阳能'],
      ['监测方式', '统一电控联动'],
    ],
    status: 'sample',
  },
  {
    slug: 'hunan-aviation-college-hot-water',
    name: '航空学院屋顶集中热水系统',
    href: '/cases/detail/',
    featured: false,
    industry: 'school',
    scene: 'factory',
    tag: '屋顶集中热水 · 真实交付',
    image: '/yitong/case-aviation.webp',
    region: '华中 · 湖南',
    year: 2025,
    scale: '院校宿舍楼屋顶 · 集中热水储水阵列',
    scope: '屋顶组合式保温水箱阵列与集中热水配套',
    equipment: '组合式不锈钢水箱、商用热水机组、卧式离心泵',
    productIds: [6, 7, 2],
    categoryIds: ['tank', 'heat', 'pump'],
    challenge:
      '院校学生宿舍晚间集中洗浴峰值高，屋顶安装空间紧凑且需兼顾冬季保温与长期耐腐蚀运行。',
    detail:
      '采用 SUS304 食品级组合式不锈钢水箱现场全焊接拼装，配合 40–50mm 保温层与商用热泵机组实现分时段蓄热与稳定供水。',
    highlights: [
      '现场模块化全焊接拼装，灵活适配教学宿舍屋顶结构尺寸',
      '标配厚层保温结构，降低夜间蓄热损耗保障高峰洗浴水温',
      '水箱与热泵、循环泵组管路协同布置，便于校园后勤统一维保',
    ],
    result: '顺利交付投入使用，满足院校宿舍日常集中热水供应需求。',
    metrics: [
      ['项目地区', '湖南 · 长沙'],
      ['核心容器', '组合式保温水箱'],
      ['交付状态', '已交付运行'],
    ],
    status: 'published',
  },
  {
    slug: 'xiangtan-tech-college-tank-piping',
    name: '湘潭技术学院水箱与泵组管路项目',
    href: '/cases/detail/',
    featured: false,
    industry: 'school',
    scene: 'factory',
    tag: '院校水箱管路 · 真实交付',
    image: '/yitong/case-xiangtan.webp',
    region: '华中 · 湖南',
    year: 2025,
    scale: '学生宿舍集中热水 · 水箱与泵组管路联动',
    scope: '组合式不锈钢水箱、泵组及标准管路配套交付',
    equipment: '组合式不锈钢水箱、卧式离心泵、商用热水机组',
    productIds: [6, 2, 7],
    categoryIds: ['tank', 'pump', 'heat'],
    challenge:
      '多栋宿舍楼用水距离不一，需要统筹水箱储水容积、泵组循环动力与屋面管路保温防冻布局。',
    detail:
      '围绕宿舍高峰用水特征配置组合式不锈钢水箱及规范化泵组管路系统，统一接口标准并预留日常检修通道。',
    highlights: [
      '水箱与循环泵组紧凑成套布置，有效利用有限屋面设备区域',
      '规范化不锈钢管路与保温防护，提升长期运行稳定性与耐久性',
      '结合热源补热节奏优化液位与循环联动，保障远端用水响应',
    ],
    result: '完成整套水箱与泵组管路安装验收，系统运行稳定。',
    metrics: [
      ['项目地区', '湖南 · 湘潭'],
      ['交付内容', '水箱 + 泵组管路'],
      ['交付状态', '已交付运行'],
    ],
    status: 'published',
  },
  {
    slug: 'changsha-boutique-hotel-cylindrical-tanks',
    name: '长沙高档民宿酒店双圆水箱项目',
    href: '/cases/detail/',
    featured: false,
    industry: 'hotel',
    scene: 'hotel',
    tag: '双圆保温水箱 · 真实交付',
    image: '/yitong/case-changsha-hotel.webp',
    region: '华中 · 湖南',
    year: 2025,
    scale: '精品民宿酒店 · 双台立式圆形不锈钢水箱',
    scope: '双台立式圆形法兰保温水箱集中热水储水配套',
    equipment: '圆形法兰不锈钢水箱、不锈钢保温水箱',
    productIds: [18, 3],
    categoryIds: ['tank'],
    challenge:
      '精品民宿酒店对热水连续性与水质卫生要求较高，且设备区占地受限，需兼顾整洁美观与便捷检修。',
    detail:
      '选用双台立式圆形法兰不锈钢水箱并联运行，采用 SUS304 食品级板材与规范保温护层，兼顾卫生品质与高峰蓄热冗余。',
    highlights: [
      '双圆水箱并联互为缓冲，提升旺季入住高峰期供水可靠性',
      '标准法兰接口密封严密，检修清洗方便快捷',
      '外观整洁利落，与高档民宿酒店设备环境协调匹配',
    ],
    result: '顺利交付并稳定运行，满足客房全天候品质热水需求。',
    metrics: [
      ['项目地区', '湖南 · 长沙'],
      ['容器配置', '双台圆形法兰水箱'],
      ['交付状态', '已交付运行'],
    ],
    status: 'published',
  },
];

export function caseImage(c: CaseStudy): string {
  return c.image.startsWith('/') ? c.image : '/' + c.image + '.webp';
}

export function featuredCases(): CaseStudy[] {
  return cases.filter((c) => c.featured);
}

export function regularCases(): CaseStudy[] {
  return cases.filter((c) => !c.featured);
}

export function casesForScene(sceneId: string, limit = 2): CaseStudy[] {
  return cases.filter((c) => c.scene === sceneId).slice(0, limit);
}

export function casesForCompany(
  company: Pick<Company, 'types'>,
  limit?: number,
): CaseStudy[] {
  const matched = cases.filter((c) =>
    c.categoryIds.some((id) => company.types.includes(id)),
  );
  return typeof limit === 'number' ? matched.slice(0, limit) : matched;
}

export function industryName(id: CaseIndustryId): string {
  return caseIndustries.find((item) => item.id === id)?.name ?? id;
}

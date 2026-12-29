export type PlatformTone = 'orange' | 'blue';

export interface MiniProgramScreen {
  id: 'home' | 'mall' | 'center' | 'partner';
  label: string;
  badge: string;
  title: string;
  caption: string;
  src: string;
  width: number;
  height: number;
}

export interface SideNavItem {
  id: string;
  href: string;
  label: string;
}

export interface HeroPillar {
  label: string;
  value: string;
  href: string;
}

export interface PeerStockPillar {
  title: string;
  detail: string;
}

export interface TradeInStep {
  step: string;
  title: string;
  desc: string;
}

export interface WarrantyGuarantee {
  title: string;
  desc: string;
}

export interface DispatchFeature {
  title: string;
  desc: string;
}

export interface DispatchOrderSample {
  tag: string;
  tone: PlatformTone;
  title: string;
  flow: string;
  meta: string;
}

export interface PlatformRoleAction {
  label: string;
  href: string;
  primary?: boolean;
  qrTitle?: string;
  openContact?: boolean;
  topic?: string;
  item?: string;
}

export interface PartnerMetric {
  label: string;
  value: string;
}

export interface PartnerPerk {
  title: string;
  desc: string;
}

export interface PartnerProgram {
  id: 'role-partner';
  eyebrow: string;
  badge: string;
  title: string;
  headlineBenefit: string;
  lead: string;
  boardTitle: string;
  boardMeta: string;
  previewImage: string;
  quickHighlights: PartnerMetric[];
  perks: PartnerPerk[];
  steps: string[];
  qrAction: PlatformRoleAction;
  contactAction: PlatformRoleAction;
}

export interface SalesAdvantage {
  tag: string;
  title: string;
  desc: string;
}

export interface SalesProgram {
  id: 'role-sales';
  eyebrow: string;
  badge: string;
  title: string;
  headlineBenefit: string;
  lead: string;
  visualImage: string;
  visualAlt: string;
  audiences: string[];
  advantages: SalesAdvantage[];
  steps: string[];
  qrAction: PlatformRoleAction;
  contactAction: PlatformRoleAction;
}

export interface ChannelMatrixItem {
  id: 'miniprogram' | 'web' | 'mall' | 'wechat';
  name: string;
  role: string;
  desc: string;
  statusLabel: '已上线' | '筹备中';
  status: 'published' | 'planned';
  highlight?: boolean;
}

export const platformSideNav: SideNavItem[] = [
  { id: 'hero', href: '#hero', label: '平台总览' },
  { id: 'supply', href: '#supply', label: '双源货盘' },
  { id: 'trust', href: '#trust', label: '以旧换新' },
  { id: 'warranty', href: '#warranty', label: '官方保修' },
  { id: 'role-partner', href: '#role-partner', label: '合伙人' },
  { id: 'role-sales', href: '#role-sales', label: '兼职销售' },
  { id: 'dispatch', href: '#dispatch', label: '师傅接单' },
  { id: 'miniprogram', href: '#miniprogram', label: '扫码体验' },
];

export const miniProgramAssets = {
  name: '热泵侠微信小程序',
  qrImage: '/platform/miniprogram-qr.webp',
  qrWidth: 453,
  qrHeight: 453,
  scanTitle: '微信扫码直达「热泵侠」小程序',
  scanSub: '源头买货 · 以旧换新 · 官方保修 · 师傅接单 · 合伙人与兼职入驻',
  screens: [
    {
      id: 'home',
      label: '平台首页',
      badge: '全生态入口',
      title: '商城与本地服务一站直达',
      caption: '直达我要赚钱、我要入驻、安装报修与以旧换新。',
      src: '/platform/screen-home.webp',
      width: 414,
      height: 780,
    },
    {
      id: 'mall',
      label: '双源商城',
      badge: '自产 + 行业严选现货',
      title: '自有 5 企与行业优品直供',
      caption: '涵盖梅森尼尔、众联智水、壹筒江湖、壹泵江湖、众联智电及行业严选现货。',
      src: '/platform/screen-mall.webp',
      width: 414,
      height: 780,
    },
    {
      id: 'partner',
      label: '会员商城',
      badge: '合伙人专享价',
      title: '合伙人与经销商批采专享',
      caption: '开通合伙人中心，批量采购即享阶梯拿货专享优惠。',
      src: '/platform/screen-partner.webp',
      width: 414,
      height: 780,
    },
    {
      id: 'center',
      label: '身份中心',
      badge: '多角色工作台',
      title: '师傅销售经销商三端合一',
      caption: '按需开通对应身份，工单、佣金与订单明细一站可查。',
      src: '/platform/screen-center.webp',
      width: 414,
      height: 780,
    },
  ] satisfies MiniProgramScreen[],
};

export const platformOverview = {
  eyebrow: '众联投资集团旗舰生态 · 微信小程序已上线',
  titleLead: '热泵侠',
  titleMain: '能源与水系统一站式产业平台',
  lead: '依托集团五大实业制造底座，以「热泵侠」微信小程序为中枢，一站贯通自产直供、行业严选现货集采、以旧换新、官方保修、同城师傅接单及合伙人与兼职入驻。',
  highlights: [
    { label: '货盘格局', value: '自产 + 行业严选现货', href: '#supply' },
    { label: '服务保障', value: '以旧换新 · 官方保修', href: '#trust' },
    { label: '本地履约', value: '同城即时派单抢单', href: '#dispatch' },
    { label: '共赢入驻', value: '合伙人 · 兼职 · 师傅', href: '#role-partner' },
  ] satisfies HeroPillar[],
};

export const peerSourcing = {
  kicker: '行业优品中心仓',
  badge: '严选集采 · 现货直供',
  title: '行业优选品牌集中备货直供',
  image: '/platform/supply-warehouse.webp',
  intro:
    '严选暖通与水系统口碑品牌及高频工程辅材，由热泵侠中心仓集中备货、现货直发，整套项目一次配齐。',
  pillars: [
    {
      title: '口碑品牌主机互补',
      detail: '引入行业热销品牌空气能与集成模块，覆盖多价位带需求。',
    },
    {
      title: '工程辅材集中备货',
      detail: '末端换热、阀件保温与水处理配件中心仓集中备货，省去多头采购。',
    },
    {
      title: '现货直发售后协同',
      detail: '统一质检入仓，并直连本地认证师傅网络完成安装与维保。',
    },
  ] satisfies PeerStockPillar[],
  chips: ['口碑品牌严选', '平台统一备货', '售后全国协同'],
  ctaLabel: '扫码逛双源商城',
  qrTitle: '微信扫码逛「热泵侠」双源商城',
  secondaryLabel: '同行供货 / 入仓合作',
  ctaTopic: '渠道合作',
  ctaItem: '热泵侠行业优品中心仓入仓合作',
};

export const tradeInData = {
  badge: '存量焕新通道',
  title: '以旧换新：旧机折抵，拆旧装新一步到位',
  lead: '老旧热泵、太阳能、水泵水箱一键线上评估，拆旧清运与新机安装全流程闭环。',
  image: '/platform/tradein-visual.webp',
  imageAlt: '热泵侠以旧换新旧机评估与新机安装实景',
  flowFrom: '旧设备评估折价',
  flowTo: '高效热泵新机升级',
  highlights: ['品牌不限', '透明折抵', '拆装一次上门'],
  steps: [
    { step: '01', title: '线上提交旧机', desc: '小程序上传设备类型与地址。' },
    { step: '02', title: '确认换新权益', desc: '按机型直观核定抵扣政策。' },
    { step: '03', title: '师傅上门拆旧', desc: '同城认证师傅规范拆除清运。' },
    { step: '04', title: '装新质保建档', desc: '新机调试完工生成电子质保。' },
  ] satisfies TradeInStep[],
  note: '具体参与品类与实时换新权益以小程序「以旧换新」专区展示为准。',
  qrTitle: '微信扫码进入「以旧换新」专区',
};

export const warrantyData = {
  badge: '官方全周期保障',
  title: '官方保修：一机一码，源头原厂规范联保',
  lead: '把原厂制造实力与同城师傅响应网络拧成一股绳，每台设备皆有透明售后闭环。',
  image: '/platform/warranty-visual.webp',
  imageAlt: '热泵侠官方保修与一机一码溯源服务实景',
  badges: ['原厂直保', '一机一码溯源'],
  serviceNodes: ['线上报修', '就近派单', '完工回访'],
  guarantees: [
    { title: '一机一码电子保修', desc: '订单与完工记录自动归档。' },
    { title: '小程序一键报修', desc: '直连对应型号与装机档案。' },
    { title: '同城师傅就近上门', desc: '本地认证网络快速响应。' },
    { title: '中心仓常备配件', desc: '核心配件直调维修高效。' },
  ] satisfies WarrantyGuarantee[],
  note: '具体质保范围与联保条款以小程序订单及随附保修凭证为准。',
  qrTitle: '微信扫码体验「安装报修」服务',
};

export const dispatchNetwork = {
  eyebrow: 'WIN-WIN ECOSYSTEM 03 / 03 · 同城即时服务网',
  badge: '同城即时调度',
  title: '师傅入驻与接单：让本地好手艺，随时有单可接',
  lead: '小程序内置暖通水电「本地即时接单大厅」，按区域定位与专业技能精准派单，安装、换新与保修工单就近抢单、透明结算。',
  image: '/platform/dispatch-network.webp',
  features: [
    { title: 'LBS 同城派单抢单', desc: '按区域与工种精准推送，就近接单不空跑。' },
    { title: '三类高需求真单源', desc: '覆盖商城安装、以旧换新拆装与官方保修多类真实工单。' },
    { title: '完工验收透明结算', desc: '标准节点清晰，服务费直入「师傅中心」。' },
    { title: '原厂规范与技术赋能', desc: '开放安装工艺指导与区域技术交流支持。' },
  ] satisfies DispatchFeature[],
  orderSamples: [
    {
      tag: '安装工单',
      tone: 'orange',
      title: '空气源热泵主机 + 集成热水模块标准安装',
      flow: '下单 → 附近师傅抢单 → 安装调试 → 验收建档',
      meta: '同城就近匹配 · 线上结算',
    },
    {
      tag: '以旧换新',
      tone: 'orange',
      title: '老旧热水设备规范拆旧 + 新机组换装交付',
      flow: '预约上门 → 拆旧核销 → 新机联调 → 客户确认',
      meta: '拆装一体 · 高效增收',
    },
    {
      tag: '官方保修',
      tone: 'blue',
      title: '热泵 / 水泵 / 电控系统上门巡检与维修',
      flow: '一键报修 → 认证师傅接单 → 备件置换 → 回访',
      meta: '高频稳健单源 · 原厂支持',
    },
  ] satisfies DispatchOrderSample[],
  onboardingSteps: [
    '扫码进入「我要入驻」',
    '提交区域与技能认证',
    '开通「师傅中心」抢单',
  ],
  sampleFootnote: '以上为同城工单流转机制示意，实时工单以小程序「师傅中心」为准。',
  ctaPrimary: '扫码申请师傅入驻',
  qrTitle: '微信扫码申请「师傅入驻」接单',
  ctaSecondary: '区域服务团队合作',
};

export const partnerProgram: PartnerProgram = {
  id: 'role-partner',
  eyebrow: 'WIN-WIN ECOSYSTEM 01 / 03 · 合伙人入驻',
  badge: '批量采购更优惠',
  title: '合伙人入驻：批量采购更优惠，双源货盘轻仓周转',
  headlineBenefit: '自有 + 同行混批拿货，批量越大价格越优',
  lead: '面向暖通工程商、区域经销商与水电门店，开通小程序「会员商城」即享自产与同行双源货盘阶梯批采价，轻仓周转更省心。',
  boardTitle: '热泵侠 · 合伙人会员商城',
  boardMeta: '批量采购 · 阶梯专享价',
  previewImage: '/platform/screen-partner.webp',
  quickHighlights: [
    { label: '价盘权益', value: '阶梯批采专享价' },
    { label: '货盘组合', value: '自产 + 同行混批' },
    { label: '履约保障', value: '现货直发 + 售后协同' },
  ],
  perks: [
    {
      title: '会员商城阶梯批采价',
      desc: '开通合伙人身份解锁专属拿货价，采购量越大折扣越优，实时查价透明下单。',
    },
    {
      title: '双源货盘一站混批',
      desc: '自有五企主力机型与同行口碑爆品同单采购，主机、水泵、水箱与辅材一次配齐。',
    },
    {
      title: '共享中心仓轻资产',
      desc: '依托平台集中备货与现货直发，按项目节奏分批提货，大幅降低自身备货压资。',
    },
    {
      title: '全国售后协同交付',
      desc: '直连同城认证师傅网络与官方保修体系，一键派单施工验收，省心搞定落地。',
    },
  ],
  steps: ['扫码进入「我要入驻」', '核定合伙人阶梯权限', '解锁「会员商城」批采价'],
  qrAction: {
    label: '扫码开通合伙人',
    href: '#miniprogram',
    primary: true,
    qrTitle: '微信扫码开通「合伙人」会员商城',
  },
  contactAction: {
    label: '大宗集采咨询',
    href: '/contact/?topic=渠道合作&item=热泵侠合伙人入驻（批量采购）',
    openContact: true,
    topic: '渠道合作',
    item: '热泵侠合伙人入驻（批量采购）',
  },
};

export const salesProgram: SalesProgram = {
  id: 'role-sales',
  eyebrow: 'WIN-WIN ECOSYSTEM 02 / 03 · 兼职销售入驻',
  badge: '轻资产推广合作',
  title: '兼职销售入驻：免囤货免垫资，资源变现灵活增收',
  headlineBenefit: '免囤货、免垫资，分享报备按成交结算佣金',
  lead: '适合暖通从业者、水电工长、社区团长及行业人脉资源方，无需备货与垫资，在小程序转发爆品或报备工程线索，按成交核销结算推广收益。',
  visualImage: '/platform/sales-center-visual.webp',
  visualAlt: '热泵侠兼职销售中心实景与分佣体系展示',
  audiences: [
    '暖通从业者',
    '水电安装工长',
    '建材门店老板',
    '社区团长',
    '工程人脉资源方',
  ],
  advantages: [
    {
      tag: '轻资产起步',
      title: '免囤货免垫资，一部手机对接全平台',
      desc: '无需租仓进货与资金周转，一键转发爆品海报或以旧换新链接，系统自动锁客归属清晰。',
    },
    {
      tag: '全流程协同',
      title: '选型、物流、安装与售后由平台协同承接',
      desc: '家用采暖与商用工程线索快速提报，平台专员协助选型报价，发货、施工与售后全程协同跟进。',
    },
    {
      tag: '阳光结算',
      title: '销售中心实时对账，成交核销按规结算',
      desc: '每笔推广订单进度与预计佣金透明可查，订单签收完工后佣金自动入账，按平台规则申请提现。',
    },
  ],
  steps: ['扫码进入「我要赚钱」', '实名开通「销售中心」', '分享报备成交提现'],
  qrAction: {
    label: '扫码进入我要赚钱',
    href: '#miniprogram',
    primary: true,
    qrTitle: '微信扫码进入「我要赚钱」销售中心',
  },
  contactAction: {
    label: '兼职推广咨询',
    href: '/contact/?topic=渠道合作&item=热泵侠兼职销售入驻',
    openContact: true,
    topic: '渠道合作',
    item: '热泵侠兼职销售入驻',
  },
};

export const channelMatrix: ChannelMatrixItem[] = [
  {
    id: 'miniprogram',
    name: '热泵侠小程序',
    role: '核心交易与同城调度中枢',
    desc: '承载自产与行业严选现货售卖、以旧换新、安装报修、师傅接单及合伙人会员商城。',
    statusLabel: '已上线',
    status: 'published',
    highlight: true,
  },
  {
    id: 'web',
    name: '集团官网',
    role: '集团实力与产业架构总站',
    desc: '呈现众联投资集团五大实业制造基地、全系产品参数与工程应用方案。',
    statusLabel: '已上线',
    status: 'published',
  },
  {
    id: 'mall',
    name: '会员集采商城',
    role: '合伙人阶梯批采通道',
    desc: '内嵌于小程序体系，为入驻合伙人与经销商提供专属批量采购价与现货补货。',
    statusLabel: '已上线',
    status: 'published',
  },
  {
    id: 'wechat',
    name: '官方公众号',
    role: '品牌宣发与生态动态阵地',
    desc: '持续输出新品发布、工程案例拆解、换新资讯与安装实操干货。',
    statusLabel: '已上线',
    status: 'published',
  },
];

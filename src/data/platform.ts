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

export interface PlatformAnchor {
  id: string;
  label: string;
  hint: string;
  href: string;
}

export interface EcosystemTile {
  id: string;
  kicker: string;
  title: string;
  desc: string;
  tags: string[];
  href: string;
  tone: PlatformTone;
  span: 'wide' | 'normal';
  icon:
    | 'factory'
    | 'warehouse'
    | 'refresh'
    | 'shield'
    | 'radar'
    | 'users'
    | 'sparkles';
}

export interface PeerStockPillar {
  title: string;
  scope: string;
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
  openContact?: boolean;
  topic?: string;
  item?: string;
}

export interface PlatformRole {
  id: 'role-partner' | 'role-sales' | 'role-installer';
  tabLabel: string;
  badge: string;
  tone: PlatformTone;
  title: string;
  headlineBenefit: string;
  desc: string;
  points: string[];
  steps: string[];
  screenId: MiniProgramScreen['id'];
  actions: PlatformRoleAction[];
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

export const miniProgramAssets = {
  name: '热泵侠微信小程序',
  qrImage: '/platform/miniprogram-qr.webp',
  qrWidth: 453,
  qrHeight: 453,
  scanTitle: '微信扫码直达「热泵侠」小程序',
  scanSub: '买源头好货 · 享以旧换新与官方保修 · 师傅接单 · 合伙人与兼职入驻',
  screens: [
    {
      id: 'home',
      label: '平台首页',
      badge: '全生态入口',
      title: '一站式聚合商城与本地服务',
      caption:
        '首页直达我要赚钱、我要入驻、安装报修、以旧换新与热水集成热销专区，一站开启全部服务。',
      src: '/platform/screen-home.webp',
      width: 414,
      height: 780,
    },
    {
      id: 'mall',
      label: '双源商城',
      badge: '自产 + 同行囤货',
      title: '自有 5 企与同行优品同台直供',
      caption:
        '涵盖梅森尼尔、壹筒江湖、壹泵变频水泵及行业优选品牌热泵与配件辅材，现货配齐。',
      src: '/platform/screen-mall.webp',
      width: 414,
      height: 780,
    },
    {
      id: 'partner',
      label: '会员商城',
      badge: '合伙人专享价',
      title: '合伙人与经销商专属批量采购价',
      caption:
        '入驻开通合伙人/经销商身份后解锁会员商城专属阶梯拿货价，批量采购更优惠。',
      src: '/platform/screen-partner.webp',
      width: 414,
      height: 780,
    },
    {
      id: 'center',
      label: '身份中心',
      badge: '多角色工作台',
      title: '师傅 · 销售 · 经销商三大中心合一',
      caption:
        '同一账号按需开通师傅中心、销售中心与经销商中心，订单、服务费与佣金明细一目了然。',
      src: '/platform/screen-center.webp',
      width: 414,
      height: 780,
    },
  ] satisfies MiniProgramScreen[],
};

export const platformOverview = {
  eyebrow: '众联投资集团旗舰生态 · 热泵侠微信小程序已上线',
  titleLead: '热泵侠',
  titleMain: '能源与水系统一站式产业互联网平台',
  lead: '依托众联投资集团五大实业制造底座，以「热泵侠」微信小程序为交易与调度中枢，打通自家产品直供、同行优品集中囤货售卖、以旧换新、官方产品保修、同城师傅即时接单、兼职销售推广与合伙人批量优采全链路闭环。',
  anchors: [
    {
      id: 'anchor-supply',
      label: '超级双源货盘',
      hint: '自产直供 + 同行囤货',
      href: '#supply',
    },
    {
      id: 'anchor-trust',
      label: '换新与保修',
      hint: '以旧换新 + 官方质保',
      href: '#trust',
    },
    {
      id: 'anchor-dispatch',
      label: '师傅同城接单',
      hint: '货拉拉式即时派单',
      href: '#dispatch',
    },
    {
      id: 'anchor-roles',
      label: '合伙人与兼职',
      hint: '批采优惠 / 轻推赚佣',
      href: '#roles',
    },
  ] satisfies PlatformAnchor[],
  highlights: [
    { label: '货盘格局', value: '自产 + 同行囤货' },
    { label: '服务保障', value: '以旧换新 · 官方保修' },
    { label: '本地履约', value: '货拉拉式师傅接单' },
    { label: '共赢入驻', value: '合伙人 · 兼职 · 师傅' },
  ],
};

export const ecosystemBento: EcosystemTile[] = [
  {
    id: 'tile-own',
    kicker: '01 · 源头制造直供',
    title: '集团 5 企全系产品直销',
    desc: '梅森尼尔热泵、壹筒江湖水箱、壹泵江湖与众联智水水泵、众联智电电控光热光伏全系直发，源头品控与交付直通小程序。',
    tags: ['热泵', '水箱', '水泵', '电控', '光热光伏'],
    href: '#supply',
    tone: 'blue',
    span: 'normal',
    icon: 'factory',
  },
  {
    id: 'tile-peer',
    kicker: '02 · 供应链囤货仓',
    title: '同行优秀产品集中囤货 · 现货售卖',
    desc: '精选行业口碑品牌主机与高频配套辅材，由热泵侠提前集中集采囤货，替工程商和门店解决多头找货、缺货慢发难题。',
    tags: ['行业优品', '平台囤货', '一站配齐'],
    href: '#supply',
    tone: 'orange',
    span: 'normal',
    icon: 'warehouse',
  },
  {
    id: 'tile-tradein',
    kicker: '03 · 存量焕新引擎',
    title: '以旧换新 · 拆旧换装一步到位',
    desc: '针对老旧热泵、热水与水系统设备开通换新通道，小程序提交评估并直连同城师傅拆旧装新，打通老旧替换最后一公里。',
    tags: ['旧机评估', '拆旧拉运', '换新装机'],
    href: '#trust',
    tone: 'orange',
    span: 'normal',
    icon: 'refresh',
  },
  {
    id: 'tile-warranty',
    kicker: '04 · 官方履约盾牌',
    title: '产品保修 · 一机一码全周期护航',
    desc: '线上质保建档、小程序一键安装报修、就近认证师傅上门检修与原厂备件协同，让大件暖通设备买得放心、用得省心。',
    tags: ['全国联保', '一键报修', '原厂配件'],
    href: '#trust',
    tone: 'blue',
    span: 'normal',
    icon: 'shield',
  },
  {
    id: 'tile-dispatch',
    kicker: '05 · 热泵界「货拉拉」',
    title: '师傅入驻与同城即时接单',
    desc: '打造暖通水电本地服务即时调度大厅，按所在区域与技能精准推送安装、以旧换新拆装与保修工单，师傅就近抢单、透明结算。',
    tags: ['LBS 就近派单', '自由抢单', '安装/维修/拆旧', '完工结算'],
    href: '#dispatch',
    tone: 'orange',
    span: 'wide',
    icon: 'radar',
  },
  {
    id: 'tile-partner',
    kicker: '06 · 渠道事业共同体',
    title: '合伙人入驻 · 批量采购更优惠',
    desc: '面向区域经销商与工程伙伴开放会员商城专属通道，自有产品与同行囤货混合集采，批量采购解锁更具竞争力的阶梯拿货价。',
    tags: ['会员商城', '批量阶梯价', '混合集采'],
    href: '#roles',
    tone: 'orange',
    span: 'normal',
    icon: 'users',
  },
  {
    id: 'tile-sales',
    kicker: '07 · 轻资产裂变通道',
    title: '兼职销售入驻 · 零囤货推广赚佣',
    desc: '零资金压款、无需懂复杂安装，小程序一键分享好物与换新线索、报备锁客，成交即享透明推广佣金与可提现明细。',
    tags: ['0 囤货', '一键锁客', '佣金可提现'],
    href: '#roles',
    tone: 'orange',
    span: 'normal',
    icon: 'sparkles',
  },
];

export const peerSourcing = {
  kicker: '同行优品囤货仓',
  badge: '严选囤货 · 现货售卖',
  title: '同行优秀产品集中囤货与售卖',
  intro:
    '热泵侠不止销售集团自家产品，更以平台规模优势深入行业上游，严选暖通与水系统同行口碑品牌与高复购配套单品，通过平台集中囤货、统一品控、现货直发，让终端与渠道在一个小程序里把整套工程货品一次配齐。',
  pillars: [
    {
      title: '严选行业口碑品牌主机',
      scope: '品牌空气能热泵 · 热水集成模块 · 商用冷暖机组',
      detail: '与集团自有产品形成多品牌、多价位带互补，满足不同甲方的指定品牌或工况需求。',
    },
    {
      title: '高频工程辅材集中囤货',
      scope: '末端换热 · 分集水器 · 阀件保温 · 水质处理组件',
      detail: '平台提前备货压低采购成本，打破零散采购议价难、交期慢的痛点。',
    },
    {
      title: '统一发货与售后口径',
      scope: '现货周转 · 质检入仓 · 售后协同',
      detail: '所有入仓同行优品纳入热泵侠统一品控标准，并与本地师傅安装维保网络协同交付。',
    },
  ] satisfies PeerStockPillar[],
  criteria: [
    '品控与口碑双审：仅引入具备成熟制造资质、市场口碑稳定的行业优秀单品',
    '平台规模化囤货：以集采囤货换取成本优势与现货交付速度，直接反哺买家与合伙人',
    '全链路售后协同：打通配件调拨与本地师傅安装保修，拒绝“只卖不管”',
  ],
  ctaLabel: '扫码逛小程序双源商城',
  secondaryLabel: '同行品牌供货 / 入仓合作',
  ctaTopic: '渠道合作',
  ctaItem: '热泵侠同行优品囤货入仓合作',
};

export const tradeInData = {
  eyebrow: 'TRADE-IN PROGRAM',
  badge: '存量焕新通道',
  title: '以旧换新 · 旧机折抵与换装一步到位',
  lead: '家里的老旧热水器、低效热泵、老化太阳能或高耗能水泵不必自己找人拆卖。通过热泵侠小程序提交旧机信息，换新抵扣、拆旧拉运与新机安装全流程闭环省心办理。',
  steps: [
    {
      step: '01',
      title: '小程序提交旧机',
      desc: '在热泵侠首页进入「以旧换新」，上传旧设备类型、使用场景与所在地址。',
    },
    {
      step: '02',
      title: '透明评估享换新政策',
      desc: '按对应新机与旧机情况核算换新权益，具体抵扣政策在小程序内直观确认。',
    },
    {
      step: '03',
      title: '同城师傅上门拆旧',
      desc: '系统自动调度热泵侠认证本地师傅上门规范拆除并妥善清运旧设备。',
    },
    {
      step: '04',
      title: '新机安装与质保归档',
      desc: '同步完成新机安装、水电联调与开机验收，一键生成官方电子保修凭证。',
    },
  ] satisfies TradeInStep[],
  note: '具体可参与品类与实时换新权益以热泵侠微信小程序「以旧换新」专区展示为准。',
};

export const warrantyData = {
  eyebrow: 'OFFICIAL WARRANTY',
  badge: '官方全周期保障',
  title: '产品保修 · 买得放心，用得长期安心',
  lead: '大件能源与水系统设备，交付只是开始。热泵侠把原厂制造实力与同城师傅响应网络拧成一股绳，为每一台通过平台交付的设备建立透明可查的售后保修闭环。',
  guarantees: [
    {
      title: '一机一码电子保修档案',
      desc: '订单与完工验收数据同步归档至小程序「我的订单 / 质保记录」，凭证永不丢失。',
    },
    {
      title: '小程序「安装报修」一键直达',
      desc: '遇到异常随时在小程序一键提交报修单，自动匹配对应型号与历史装机记录。',
    },
    {
      title: '同城认证师傅快速上门',
      desc: '直连热泵侠本地接单师傅网络，缩短跨区等待时间，把售后响应拉到家门口。',
    },
    {
      title: '原厂及囤货仓备件保障',
      desc: '依托集团 5 企原厂供应链与平台备件库存，核心零部件供应透明、维修更高效。',
    },
  ] satisfies WarrantyGuarantee[],
  note: '具体质保范围、联保条款与延保服务以热泵侠微信小程序订单及随附保修凭证为准。',
};

export const dispatchNetwork = {
  eyebrow: 'LOCAL DISPATCH NETWORK · 热泵界「货拉拉」',
  badge: '本地服务即时调度',
  title: '师傅入驻与接单：让本地好手艺，随时有单可接',
  lead: '区别于传统松散的行业微信群，热泵侠小程序内置面向暖通与水电师傅的「本地即时接单大厅」——就像货拉拉调度运力一样，把周边的热泵安装、以旧换新拆装与官方保修工单精准推到就近认证师傅手机上，干活不空跑、收入更透明。',
  features: [
    {
      title: 'LBS 同城派单 · 自由抢单',
      desc: '按常驻区域与擅长品类智能推送周边需求，旺季爆单不停，淡季稳接维保与换新单。',
    },
    {
      title: '三类高需求工单源源不断',
      desc: '全面承接小程序商城安装单、以旧换新拆装单与官方保修维修单，单源稳定真实。',
    },
    {
      title: '标准流程 · 完工透明结算',
      desc: '清晰的服务规范与验收节点，完工上传凭证进入「师傅中心」服务费结算明细。',
    },
    {
      title: '认证体系与实操技术赋能',
      desc: '同步面向入驻师傅开放原厂安装规范、故障排查指导与区域技术交流，越干越专业。',
    },
  ] satisfies DispatchFeature[],
  orderSamples: [
    {
      tag: '安装工单',
      tone: 'orange',
      title: '空气源热泵主机 + 集成热水模块标准安装',
      flow: '小程序下单 → 附近师傅抢单 → 上门安装调试 → 验收建档',
      meta: '同城就近匹配 · 完工线上结算',
    },
    {
      tag: '以旧换新',
      tone: 'orange',
      title: '老旧热水设备规范拆旧 + 新机组换装交付',
      flow: '预约上门时段 → 拆旧核销 → 新机管路联调 → 客户确认',
      meta: '拆装一体工单 · 高效增收',
    },
    {
      tag: '官方保修',
      tone: 'blue',
      title: '热泵 / 水泵 / 电控系统上门巡检与售后维修',
      flow: '客户一键报修 → 认证师傅接单 → 原厂备件置换 → 质保回访',
      meta: '高频稳健单源 · 原厂技术支持',
    },
  ] satisfies DispatchOrderSample[],
  onboardingSteps: [
    '扫码进入小程序「我要入驻」',
    '提交常驻区域与技能认证资料',
    '开通「师傅中心」开启同城抢单',
  ],
  sampleFootnote: '以上为热泵侠小程序同城服务工单流转机制示意，实际实时工单以小程序「师傅中心」推送为准。',
  ctaPrimary: '扫码申请师傅入驻',
  ctaSecondary: '大区团队 / 维保网点合作咨询',
};

export const platformRoles: PlatformRole[] = [
  {
    id: 'role-partner',
    tabLabel: '合伙人入驻',
    badge: '批量采购更优惠',
    tone: 'orange',
    title: '合伙人入驻 · 解锁会员商城阶梯拿货价',
    headlineBenefit: '自有 5 企 + 同行囤货混批采购，批量越大拿货越优惠',
    desc: '面向区域暖通经销商、工程集成商、建材门店与大宗采购伙伴。入驻开通热泵侠合伙人/经销商中心后，直接进入小程序「会员商城」享专属采购价，省去多头压货烦恼，并共享平台本地师傅交付与保修网络。',
    points: [
      '批量采购享专属会员采购价，自有主机与同行囤货辅材支持一站式混合集采',
      '依托平台集中囤货仓，降低自身囤货资金占用与库存周转风险',
      '同步复用热泵侠本地认证师傅网络，跨区接工程也不愁安装与售后落地',
      '在小程序「经销商中心」实时查价、下单、对账与追踪交付进度',
    ],
    steps: [
      '微信扫码进入小程序「我要入驻」或提交合作意向',
      '核定经营区域、主营品类与合伙人批采权益',
      '开通「经销商中心」解锁会员商城专享采购价',
    ],
    screenId: 'partner',
    actions: [
      {
        label: '扫码开通合伙人权益',
        href: '#miniprogram',
        primary: true,
      },
      {
        label: '大宗集采 / 区域合伙咨询',
        href: '/contact/?topic=渠道合作&item=热泵侠合伙人入驻（批量采购）',
        openContact: true,
        topic: '渠道合作',
        item: '热泵侠合伙人入驻（批量采购）',
      },
    ],
  },
  {
    id: 'role-sales',
    tabLabel: '兼职销售入驻',
    badge: '零成本轻创业变现',
    tone: 'orange',
    title: '兼职销售入驻 · 人脉资源一键变现',
    headlineBenefit: '0 囤货、0 资金压款，分享好物或报备客户成交即享佣金',
    desc: '面向家装设计师、水电工长、物业工程、建材导购及拥有暖通/热水人脉的个人推广者。在热泵侠小程序「我要赚钱 / 销售中心」轻装上阵，您只管推荐客户，产品选型、发货、安装与保修全由平台专业团队兜底。',
    points: [
      '零囤货、零门槛启动，无需垫资也不必自己处理复杂安装与售后服务',
      '全系自有设备、同行爆品及以旧换新业务均可推广，客单价高、需求真实',
      '小程序内一键分享产品卡片或报备线索，自动关联归属关系',
      '「我的账户」清晰查看可提现佣金收入与订单进度，每一笔收益明明白白',
    ],
    steps: [
      '微信扫码打开热泵侠小程序，点击「我要赚钱」',
      '完成实名认证并开通「销售中心」推广权限',
      '分享爆品/报备需求线索，成交后线上结算提现',
    ],
    screenId: 'center',
    actions: [
      {
        label: '扫码进入「我要赚钱」',
        href: '#miniprogram',
        primary: true,
      },
      {
        label: '兼职推广 / 团购渠道咨询',
        href: '/contact/?topic=渠道合作&item=热泵侠兼职销售入驻',
        openContact: true,
        topic: '渠道合作',
        item: '热泵侠兼职销售入驻',
      },
    ],
  },
  {
    id: 'role-installer',
    tabLabel: '认证师傅入驻',
    badge: '货拉拉式本地接单',
    tone: 'blue',
    title: '认证师傅入驻 · 同城抢单稳定增收',
    headlineBenefit: '安装、以旧换新拆装、官方保修三大工单就近推送',
    desc: '面向具备空气源热泵、太阳能、水泵、水箱及暖通水电安装维修经验的本地师傅与维保团队。入驻热泵侠「师傅中心」，用手机像货拉拉一样随时查看周边工单，就近接单不空跑，好手艺直接换好收入。',
    points: [
      '同城就近派单与大厅自由抢单并行，减少跨城空跑与闲置等待时间',
      '打通商城安装单、以旧换新拆旧换装单与官方保修单，全年淡旺季单源互补',
      '平台提供清晰工艺标准与原厂技术支持，复杂故障排查有集团工程师兜底',
      '服务费明细实时进入小程序「我的账户」，完工验收透明结算',
    ],
    steps: [
      '微信扫码进入小程序「我要入驻」选择师傅通道',
      '填写常驻服务区域、工种技能与过往施工经验',
      '审核通过后开通「师傅中心」，开启同城接单',
    ],
    screenId: 'home',
    actions: [
      {
        label: '扫码申请师傅入驻',
        href: '#miniprogram',
        primary: true,
      },
      {
        label: '区域安装团队合作对接',
        href: '/contact/?topic=渠道合作&item=热泵侠认证师傅与服务网点入驻',
        openContact: true,
        topic: '渠道合作',
        item: '热泵侠认证师傅与服务网点入驻',
      },
    ],
  },
];

export const channelMatrix: ChannelMatrixItem[] = [
  {
    id: 'miniprogram',
    name: '热泵侠小程序',
    role: '核心交易与同城调度中枢',
    desc: '现已正式上线运行，一站式承载自产与同行囤货售卖、以旧换新、安装报修、师傅接单、兼职销售与合伙人会员商城。',
    statusLabel: '已上线',
    status: 'published',
    highlight: true,
  },
  {
    id: 'web',
    name: '集团官网',
    role: '集团实力与产业架构总站',
    desc: '全景呈现众联投资集团五大实业制造基地、全系产品技术参数、工程应用方案与热泵侠生态蓝图。',
    statusLabel: '已上线',
    status: 'published',
  },
  {
    id: 'mall',
    name: '会员集采商城',
    role: '合伙人阶梯批采通道',
    desc: '内嵌于热泵侠小程序体系，为入驻合伙人与经销商提供专属批量采购价、爆品囤货直发与配件补货服务。',
    statusLabel: '已上线',
    status: 'published',
  },
  {
    id: 'wechat',
    name: '官方公众号',
    role: '品牌宣发与生态动态阵地',
    desc: '持续输出新品发布、工程案例拆解、换新补贴资讯、安装实操干货与热泵侠区域政策通知。',
    statusLabel: '筹备中',
    status: 'planned',
  },
];

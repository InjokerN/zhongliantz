export type PlatformContentStatus = 'published' | 'sample' | 'planned';

export interface PlatformAnchor {
  id: string;
  label: string;
  href: string;
  hint: string;
}

export interface PlatformOverview {
  eyebrow: string;
  title: string;
  lead: string;
  anchors: PlatformAnchor[];
  supplySummary: {
    label: string;
    items: { title: string; detail: string }[];
  };
  ecosystemPillars: {
    label: string;
    items: string[];
  };
  boundaryNote: string;
  status: PlatformContentStatus;
}

export interface PeerSourcingInfo {
  badge: string;
  status: PlatformContentStatus;
  title: string;
  intro: string;
  directions: { name: string; scope: string }[];
  criteria: string[];
  boundaryNote: string;
  ctaLabel: string;
  ctaTopic: string;
  ctaItem: string;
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
  id: 'role-user' | 'role-dealer' | 'role-installer';
  index: string;
  badge: string;
  title: string;
  desc: string;
  points: string[];
  prepHint: string;
  actions: PlatformRoleAction[];
  status: PlatformContentStatus;
}

export interface InstallerActivityFormat {
  id: string;
  index: string;
  formatBadge: string;
  title: string;
  desc: string;
  topics: string[];
  participation: string;
  status: PlatformContentStatus;
}

export interface ChannelMatrixItem {
  id: 'web' | 'miniprogram' | 'mall' | 'wechat';
  name: string;
  role: string;
  desc: string;
  statusLabel: '已上线' | '筹备中';
  status: PlatformContentStatus;
}

export const platformOverview: PlatformOverview = {
  eyebrow: '众联投资集团 · 产业集成平台',
  title: '热泵侠产业集成平台',
  lead: '依托众联投资集团五大实业制造基础，聚合集团自有全系设备与行业同行优秀产品，面向终端用户、区域经销商与安装师傅提供选型、集采、宣发与社群协同支持。',
  anchors: [
    {
      id: 'anchor-user',
      label: '终端用户',
      href: '#role-user',
      hint: '选型与场景方案',
    },
    {
      id: 'anchor-dealer',
      label: '经销商采购',
      href: '#role-dealer',
      hint: '多品类集采对接',
    },
    {
      id: 'anchor-installer',
      label: '安装师傅',
      href: '#community',
      hint: '活动与技术交流',
    },
  ],
  supplySummary: {
    label: '双源产品集成',
    items: [
      {
        title: '集团自有 5 企 6 大系列',
        detail: '热泵、水泵、水箱、电控、太阳能、光伏一站式协同供给',
      },
      {
        title: '行业同行优品集成',
        detail: '围绕末端配件与互补设备严选协同，完善系统配套深度',
      },
    ],
  },
  ecosystemPillars: {
    label: '四维生态承接',
    items: ['品牌宣发', '终端用户', '经销采购', '师傅活动'],
  },
  boundaryNote:
    '说明：平台部分同行优品集成与安装师傅活动板块当前为规划/示例展示，具体排期与合作目录以正式沟通为准。',
  status: 'planned',
};

export const peerSourcing: PeerSourcingInfo = {
  badge: '规划展示',
  status: 'planned',
  title: '行业同行优品集成',
  intro:
    '在集团自有六大核心产品系列之外，热泵侠面向暖通、水系统及清洁能源产业链开放优品协同，围绕项目交付中的互补品类逐步引入行业优秀制造伙伴。',
  directions: [
    {
      name: '末端换热与辅材',
      scope: '地暖分集水器、风机盘管、保温管件及系统阀件等工程常用配套',
    },
    {
      name: '水质处理与保护',
      scope: '软水处理、除污过滤、膨胀定压与水路保护类协同组件',
    },
    {
      name: '智慧监测与计量',
      scope: '热计量表、远传传感器及多能互补场景下的辅助采集单元',
    },
  ],
  criteria: [
    '品控与资质核验：具备规范的生产制造资质与稳定的出厂检测体系',
    '系统接口协同：参数规格清晰，便于与热泵、水泵、水箱及电控联动',
    '售后权责明确：配件供应周期透明，支持区域工程与安装端协同响应',
  ],
  boundaryNote:
    '边界提示：以上为行业优品集成方向与协同准入标准规划，页面不展示未签约或虚构的合作品牌名称。',
  ctaLabel: '行业优品集成合作咨询',
  ctaTopic: '渠道合作',
  ctaItem: '热泵侠行业优品集成合作',
};

export const platformRoles: PlatformRole[] = [
  {
    id: 'role-user',
    index: '01',
    badge: '终端用户',
    title: '清晰选型与系统配套参考',
    desc: '面向住宅采暖、酒店热水、工业园区与屋顶能源项目方，按场景梳理热泵、水泵、水箱及光热光伏组合方案。',
    points: [
      '直达集团 5 企 6 大系列产品目录，按用途与企业快速筛选型号',
      '对照典型应用场景了解设备组合逻辑、工况要点与改造注意事项',
      '可随时发起在线需求单，由对应业务团队协助复核参数与配置',
    ],
    prepHint: '对接建议：准备项目所在城市、建筑面积或用水量及末端形式。',
    actions: [
      {
        label: '浏览产品中心',
        href: '/products/',
        primary: true,
      },
      {
        label: '查看解决方案',
        href: '/solutions/',
      },
    ],
    status: 'published',
  },
  {
    id: 'role-dealer',
    index: '02',
    badge: '经销商采购',
    title: '多品类一站式集采与渠道协同',
    desc: '面向区域暖通经销商、工程集成商与配套渠道商，打通集团自有全系与行业优品资源，减少多头对接成本。',
    points: [
      '覆盖热泵、水泵、水箱、电控、太阳能与光伏多品类协同采购',
      '依托集团品牌矩阵与多端宣发素材，辅助区域市场推广与展业',
      '针对多设备联合报价与项目交付节奏，提供统一对接窗口',
    ],
    prepHint: '对接建议：说明意向经营区域、主营品类与现有工程服务网络。',
    actions: [
      {
        label: '经销商集采对接',
        href: '/contact/?topic=渠道合作&item=热泵侠经销商集采对接',
        primary: true,
        openContact: true,
        topic: '渠道合作',
        item: '热泵侠经销商集采对接',
      },
    ],
    status: 'published',
  },
  {
    id: 'role-installer',
    index: '03',
    badge: '安装师傅',
    title: '技术交流、实操赋能与区域社群',
    desc: '面向一线暖通水电安装师傅与维保技师，搭建围绕热泵与水系统安装调试的常态化交流与活动阵地。',
    points: [
      '聚焦水力平衡、低温热泵调试与电控联动等高频一线实操议题',
      '规划开展技术交流会、实操培训与区域沙龙，沉淀现场施工经验',
      '畅通一线安装反馈通道，反哺产品易装性与项目售后协同体验',
    ],
    prepHint: '对接建议：注明常驻城市、主要承接工程类型及关注议题。',
    actions: [
      {
        label: '查看活动规划',
        href: '#community',
      },
      {
        label: '师傅活动与生态咨询',
        href: '/contact/?topic=渠道合作&item=热泵侠安装师傅活动与生态咨询',
        primary: true,
        openContact: true,
        topic: '渠道合作',
        item: '热泵侠安装师傅活动与生态咨询',
      },
    ],
    status: 'planned',
  },
];

export const installerActivities: InstallerActivityFormat[] = [
  {
    id: 'tech-exchange',
    index: '01',
    formatBadge: '技术交流',
    title: '系统选型与工况复盘交流',
    desc: '围绕热泵采暖、集中热水与多泵循环系统中的典型工况问题，组织工程师与一线师傅展开案例拆解与答疑。',
    topics: [
      '北方低温工况下的热泵选型与化霜排水规范',
      '多台水泵并联扬程匹配与缓冲水箱容积核算',
      '电控柜联动逻辑、常见故障代码排查经验分享',
    ],
    participation: '规划形态：线上/线下专题交流，按区域意向分批组织。',
    status: 'planned',
  },
  {
    id: 'hands-on-training',
    index: '02',
    formatBadge: '实操培训',
    title: '标准安装工艺与调试实训',
    desc: '结合集团五大实业产品结构特点，梳理规范化管路施工、电气接线与开机调试流程，降低返工与运维隐患。',
    topics: [
      '热泵主机落地减振、管路保温与防冻保护要点',
      '变频水泵参数整定与不锈钢水箱接口规范',
      '光伏/太阳能与热泵多能互补系统的现场联调',
    ],
    participation: '规划形态：结合实操样机与工艺手册开展分阶段培训。',
    status: 'planned',
  },
  {
    id: 'regional-salon',
    index: '03',
    formatBadge: '区域沙龙',
    title: '区域师傅同行联谊与经验沙龙',
    desc: '面向地方安装团队与服务网点搭建轻松务实的交流场域，促进区域同行互助、项目信息互通与品牌共创。',
    topics: [
      '区域旺季施工组织、旺季备件协同与售后配合',
      '一线施工痛点收集与产品易安装改进建议直通',
      '本地经销商与安装团队资源对接及服务口碑共建',
    ],
    participation: '规划形态：按重点区域巡回筹办，开放师傅提前登记意向。',
    status: 'planned',
  },
];

export const channelMatrix: ChannelMatrixItem[] = [
  {
    id: 'web',
    name: '官网',
    role: '品牌与选型总站',
    desc: '集中呈现众联投资集团产业架构、全系产品目录、行业解决方案与热泵侠平台全景信息。',
    statusLabel: '已上线',
    status: 'published',
  },
  {
    id: 'miniprogram',
    name: '小程序',
    role: '移动查品与轻触达',
    desc: '面向移动端用户、经销商与安装师傅，提供轻量化产品速查、活动报名与快捷对接入口。',
    statusLabel: '筹备中',
    status: 'planned',
  },
  {
    id: 'mall',
    name: '商城',
    role: '多品类集采与配件流通',
    desc: '承接热泵侠自有及行业严选优品的在线选配、辅材补货与经销商常态化集采体验。',
    statusLabel: '筹备中',
    status: 'planned',
  },
  {
    id: 'wechat',
    name: '公众号',
    role: '品牌宣发与案例动态',
    desc: '持续发布新品解读、工程案例复盘、安装技术干货与热泵侠区域活动资讯。',
    statusLabel: '筹备中',
    status: 'planned',
  },
];

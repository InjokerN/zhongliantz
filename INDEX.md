# 项目文件索引（INDEX.md）

本文档为 **众联投资集团**（能源与水系统产业集团）官网项目（`repengxia-group`）的全量文件与目录索引，用于快速定位运行时源码、配置、静态资源、文档、端到端测试及非运行归档目录。

---

## 1. 项目概览与常用命令

- **项目名称**：`repengxia-group`（`version: 0.1.0`，`type: module`）
- **品牌归属**：主品牌为 **众联投资集团**（**能源与水系统产业集团**），统筹 6 家成员——5 家实业企业（众联智电、壹筒江湖、壹泵江湖、众联智水、梅森尼尔）与 1 个产业集成平台（**热泵侠**产业集成平台），覆盖 6 大产品系列（热泵、水泵、水箱、电控、太阳能、光伏）。
- **主题色系**：全站采用众联蓝系视觉体系（主色 `--accent: #0471bc`、深蓝 `--accent-dark: #0a538e`、亮蓝 `--accent-bright: #05aaee`、深底亮蓝 `--accent-on-dark: #38bdf8`、浅蓝底 `--accent-tint: #eaf5fd`、浅蓝边框 `--accent-border: #b3d7f2`）。
- **技术栈**：
  - 框架与语言：`Astro ^7.5.3`、`TypeScript ^5.9.3`（`@astrojs/check ^0.9.12`）
  - 图标与图像处理：`lucide-astro ^0.556.0`、`Sharp ^0.35.6`
  - 测试与格式化：`Playwright ^1.66.1`、`Prettier ^3.10.3`（`prettier-plugin-astro ^1.1.2`）

### NPM 脚本（`package.json`）

| 命令 | 实际执行 | 用途说明 |
| --- | --- | --- |
| `npm run dev` | `astro dev` | 启动本地开发服务器（默认监听 `http://127.0.0.1:4321/`，关闭 Astro Dev Toolbar） |
| `npm run build` | `astro build` | 编译并生成静态站点输出至 `dist/`，可直接部署至域名根目录 |
| `npm run preview` | `astro preview` | 本地预览 `dist/` 构建产物 |
| `npm run check` | `astro check` | 运行 TypeScript 与 Astro 模板静态类型检查 |
| `npm test` | `node tests/smoke.mjs` | 基于 Playwright（默认本机 Edge）执行全站响应式、搜索、筛选、弹窗与交互冒烟测试（需先启动开发服务器） |

### 四大核心入口文件

| 文件路径 | 核心职责 |
| --- | --- |
| `src/layouts/BaseLayout.astro` | 全站 HTML 骨架、SEO/OG Meta、`noindex` 控制及全局导航/页脚/弹窗挂载 |
| `src/pages/index.astro` | 官网首页（`/`），串联首屏、产品系列、解决方案、品牌企业、工程案例与底部咨询 |
| `src/data/site.ts` | 全站单一数据源：品牌、企业、联系方式、页面配置、6 大系列、15 款示例产品、4 大场景、FAQ 与搜索索引 |
| `src/styles/site.css` | 全局 CSS 变量、品牌色、版心与栅格、悬浮细滚动条及响应式断点 |

---

## 2. 目录总览与边界划分

### 顶层目录树

```text
.
├── .gitignore                # Git 忽略规则
├── INDEX.md                  # 本文件：全项目文件与目录索引
├── README.md                 # 项目使用、维护与发布前指南
├── agent.md                  # 品牌口径、图片占位与多角色评审长期规则
├── astro.config.mjs          # Astro 站点构建与本地服务配置
├── package.json              # 项目元信息、依赖与 NPM 脚本
├── package-lock.json         # NPM 精确依赖锁文件
├── tsconfig.json             # TypeScript 严格模式与目录排除配置
├── src/                      # 运行时核心源码（数据、布局、页面、组件、脚本、样式）
│   ├── components/           # 13 个 Astro UI 与交互组件
│   ├── data/                 # 站点、产业平台、行业案例与首页结构化数据（site.ts、platform.ts、cases.ts、home.ts）
│   ├── layouts/              # 全局布局骨架（BaseLayout.astro）
│   ├── pages/                # 静态路由页面（含 products/[slug].astro 动态生成 15 页及 cases/ 行业案例与详情模板）
│   ├── scripts/              # 前端交互脚本（catalog.ts、categoryCatalog.ts、productsOverview.ts、casesCatalog.ts、productLinks.ts、inquiry.ts）
│   └── styles/               # 全局样式表（site.css）
├── public/                   # 静态资源根目录（原样拷贝至 dist/ 根路径）
├── tests/                    # 端到端冒烟测试（smoke.mjs）
├── docs/                     # 项目说明文档与非运行时页面预览截图
├── backups/                  # 历史版本完整备份快照（非运行）
├── .taste-skill/             # 视觉与页面检查快照及报告（非运行）
└── .workbuddy/               # 协作工作记忆日志（非运行）
```

### 四类目录边界划分

| 边界分类 | 包含路径 | 是否参与构建/运行 | 说明 |
| --- | --- | --- | --- |
| **运行时源码与静态资源** | `src/`、`public/`、`astro.config.mjs`、`package.json`、`package-lock.json`、`tsconfig.json` | 是 | Astro 构建和本地预览直接读取的核心代码、配置与静态资源 |
| **文档与预览图** | `README.md`、`agent.md`、`INDEX.md`、`docs/` | 否 | 面向开发/运维的维护文档、图片生成记录及非运行时截图 |
| **端到端测试** | `tests/` | 仅测试运行 | 通过 `npm test` 驱动 Playwright 对运行中的站点执行验收检查 |
| **非运行归档与工具目录** | `backups/`、`.taste-skill/`、`.workbuddy/`；以及 `.gitignore` 忽略的 `node_modules/`、`dist/`、`.astro/`、`tmp/` | 否 | 历史快照、视觉检查存档、工作日志与本地依赖/构建缓存；`backups/`、`dist/`、`tmp/` 已被 `tsconfig.json` 排除 |

---

## 3. 根目录配置与测试文件

| 文件路径 | 类型 | 作用与关键配置/测试范围 |
| --- | --- | --- |
| `.gitignore` | Git 配置 | 忽略 `node_modules/`、`.astro/`、`dist/`、`tmp/`、`.env`、`*.log` |
| `astro.config.mjs` | Astro 配置 | 从 `process.env.SITE_URL` 读取 `site`（留空时触发页面 `noindex`）；绑定开发服务 `host: '127.0.0.1'`；关闭 `devToolbar` |
| `package.json` | 项目清单 | 定义项目名 `repengxia-group`、ESM 模块类型、5 个 NPM 脚本及 Astro / lucide-astro / Playwright / Sharp / Prettier / TypeScript 依赖 |
| `package-lock.json` | 依赖锁文件 | 锁定 `npm ci` 安装的精确依赖树版本 |
| `tsconfig.json` | TS 配置 | 继承 `astro/tsconfigs/strict`，包含 `.astro/types.d.ts` 与全项目源码，显式排除 `dist`、`tmp`、`backups` |
| `tests/smoke.mjs` | 端到端测试 | 使用 Playwright（支持 `BASE_URL`、`BROWSER_CHANNEL` 环境变量）遍历 7 大主路由（含 `/platform/`）及产品详情页，校验全局结构、主品牌「众联投资集团」口径与禁用词、6 家成员卡片与热泵侠产业平台联动（含角色分流卡、宣发矩阵与咨询弹窗）、多视口零横向溢出、首屏高度适配、悬浮滚动条、解决方案页防滚动卡死回归、站内搜索、产品筛选/分页、咨询弹窗与剪贴板、快捷联系、场景切换、案例弹窗与 FAQ 锚点展开 |

---

## 4. 核心源码索引（`src/`）

### 4.1 数据层（`src/data/`）

| 文件路径 | 职责与状态说明 | 关键导出 | 主要引用方 |
| --- | --- | --- | --- |
| `src/data/site.ts` | 全站核心数据源。定义主品牌「众联投资集团（能源与水系统产业集团）」、6 家成员（5 家实业企业 `productFirms` + 热泵侠产业集成平台，均附官方 Logo 路径与详尽业务介绍）、联系方式与示例联系方式、7 大页面配置（含 `platform` 产业平台）、横幅映射、7 项导航、6 大产品系列、15 款示例产品、4 大应用场景、10 条 FAQ、咨询主题与分主题资料清单、字段级联系方式状态解析、搜索别名与全站搜索索引。<br>**当前状态**：`contact` 字段当前全部留空（逐字段回退显示 `sampleContact`，绝不将示例值写入 `tel:`/`mailto:`）；15 款产品均为 `status: 'sample'` 示例状态。 | `brand`、`companies`、`productFirms`、`businessNames`、`companiesFor`、`contact`、`sampleContact`、`resolveContactField`、`contactChannelStatus`、`pages`、`Page`、`bannerMedia`、`nav`、`categories`、`Product`、`products`、`scenes`、`topics`、`topicGuides`、`faq`、`aliases`、`productPath`、`productCompanies`、`searchItems` | `BaseLayout.astro`、全部页面与大部分组件 |
| `src/data/platform.ts` | 产业平台（热泵侠）独立数据源。定义平台概览与角色快速锚点、行业同行优品集成规划与准入标准、三类角色服务分流卡（终端用户/经销商采购/安装师傅）、安装师傅三大活动形态（技术交流/实操培训/区域沙龙）及多渠道品牌宣发状态矩阵，均带显性 `status` 边界位。 | `platformOverview`、`peerSourcing`、`platformRoles`、`installerActivities`、`channelMatrix` | `src/pages/platform.astro` |
| `src/data/cases.ts` | 行业案例独立数据源。定义 7 个细分子行业（`caseIndustries`）、`CaseStudy` 结构化接口与 7 条示例工程案例（3 条大型标杆 `featured: true` + 4 条标准行业案例，均标注 `status: 'sample'` 并先指向 `/cases/detail/`），导出 `featuredCases`、`regularCases`、`casesForScene`、`industryName`。 | `caseIndustries`、`CaseStudy`、`cases`、`featuredCases`、`regularCases`、`casesForScene`、`industryName` | `src/data/home.ts`、`src/pages/cases/index.astro`、`src/pages/cases/detail.astro`、`src/pages/solutions.astro` |
| `src/data/home.ts` | 首页专属展示数据。包含动态汇总的 4 项统计指标、4 项制造能力（模板展示，待授权替换）、从 `src/data/cases.ts` 派生的 3 个精选标杆示例工程项目、2 张底部咨询卡配置。 | `stats`、`capabilities`、`projects`、`consultationCards` | `Group.astro`、`Projects.astro`、`HomeInquiry.astro` |

### 4.2 布局层（`src/layouts/`）

| 文件路径 | 职责与关键行为 | 关键 Props / 挂载组件 | 引用方 |
| --- | --- | --- | --- |
| `src/layouts/BaseLayout.astro` | 全站统一 HTML5 骨架（`lang="zh-CN"`），导入 `src/styles/site.css`；生成 `<title>`、`<meta name="description">` 与 OG 标签；当 `Astro.site` 为空时输出 `<meta name="robots" content="noindex" />`，有值时输出 `og:image` 与 `canonical`；配置 favicon `/logos/zhonglian-favicon.png` 与默认分享图 `/cover-1440.webp`。 | Props：`page`、`title?`、`description?`、`shareImage?`、`showInquiry?`。<br>固定挂载：`Header`、`Footer`、`QuickContact`、`ContactModal`、`ScrollIndicator`。 | `src/pages/` 下全部 8 个页面 |

### 4.3 页面路由（`src/pages/`）

| 文件路径 | 生成路由 | 页面职责与核心板块 | 引用组件 / 脚本 |
| --- | --- | --- | --- |
| `src/pages/index.astro` | `/` | 官网首页：响应式三图全屏 Hero（`screen-wide`/`screen-square`/`screen-tall`）、6 大产品系列入口网格、行业解决方案、关于热泵侠与企业分工、精选工程案例、底部双咨询卡。 | `BaseLayout`、`Title`、`Applications`、`Group`、`Projects`、`HomeInquiry` |
| `src/pages/platform.astro` | `/platform/` | 产业平台（热泵侠）独立页：定制双栏浅色轻 Hero（热泵侠白底铭牌、角色直达胶囊与定位速览卡）、双源产品集成架构（集团自有 5 企 6 大系列索引 + 行业同行优品集成规划）、三类角色服务分流卡（终端用户/经销商采购/安装师傅）、安装师傅生态与活动深海蓝区、多渠道品牌宣发状态矩阵与底部双咨询卡。 | `BaseLayout`、`Title`、`HomeInquiry` |
| `src/pages/products.astro` | `/products/` | L1 产品中心总览页：标准 `PageBanner`、6 大类目快速锚点索引 + 5 家经营企业直达条（多类企业众联智电页内高亮，单类企直跳 L2）、白/浅灰交替的 6 大类目代表作展陈区（固定 3 列左对齐，每类至多 3 款代表作 + 「查看全部」直链 L2）、按场景选设备（`ProductScenes`）与底部双咨询卡。 | `BaseLayout`、`PageBanner`、`ProductCard`、`ProductScenes`、`HomeInquiry`、`src/scripts/productsOverview.ts` |
| `src/pages/products/series/[category].astro` | `/products/series/<category>/` | L2 类目全量产品子页：`getStaticPaths()` 静态生成 6 个大类子页（`heat`/`pump`/`tank`/`control`/`solar`/`pv`）；含面包屑、类目概要与经营企业徽标（水泵平权共展双企）、6 类目快切条、渐进增强的类目内筛选（细分类型/多企筛选/关键词搜索/分页）与全量产品网格。 | `BaseLayout`、`ProductCard`、`HomeInquiry`、`src/scripts/categoryCatalog.ts` |
| `src/pages/products/[slug].astro` | `/products/<slug>/` | L3 单品详情模板：通过 `getStaticPaths()` 遍历 `products` 静态生成 **15 个单品详情页**；含面包屑（类目直连 L2）、产品大图与示例标签、型号/参数概览、适用场景、关联企业、资料下载位、同系列推荐、返回所属 L2 按钮与一键咨询入口。 | `BaseLayout`、`ProductCard`、`src/scripts/productLinks.ts` |
| `src/pages/solutions.astro` | `/solutions/` | 解决方案页：顶部横幅（`/hotel.webp`）、4 大场景锚点导航、分场景图文与实施要点、建议设备组合卡片、每场景最多 2 条关联案例轻量弹窗与详情/更多案例入口及底部双咨询卡。 | `BaseLayout`、`PageBanner`、`HomeInquiry` |
| `src/pages/cases/index.astro` | `/cases/` | 行业案例 L1 目录页：标准 `PageBanner`、M2 3 条大型标杆案例展陈区（1 主推横卡 + 2 精装双栏卡）、M3 多维筛选工具栏（7 子行业 + 6 核心设备 + 关键词 + 排序）与 4 槽位案例库（默认 3+4 零重复，筛选时全库检索与每页 12 条分页）及底部双咨询卡。 | `BaseLayout`、`PageBanner`、`Title`、`HomeInquiry`、`src/scripts/casesCatalog.ts` |
| `src/pages/cases/detail.astro` | `/cases/detail/` | 工程案例详情模板页：面包屑与带参数返回按钮、模板提示条、左 16:10 主图与 3 枚多图画廊切换位 + 右 4 项工况指标与咨询入口、三段式工程档案（背景痛点与方案亮点、关联真实 `<ProductCard>` 设备清单与水泵平权说明、量化成效与深海蓝交付保障条）、关联推荐与底部双咨询卡。 | `BaseLayout`、`ProductCard`、`HomeInquiry` |
| `src/pages/service.astro` | `/service/` | 服务支持页：顶部横幅（`/factory.webp`）、3 张服务引导卡（产品选型/项目配套/售后服务）、10 条可折叠 FAQ（支持 `#q0`~`#q9` URL 锚点自动展开）。 | `BaseLayout`（`showInquiry`）、`PageBanner`、`Title` |
| `src/pages/about.astro` | `/about/` | 关于我们页：顶部横幅（`/group.webp`）、众联投资集团介绍、6 家成员（5 家实业企业 + 热泵侠产业集成平台）带官方 Logo 与详尽业务介绍 3×2 矩阵（支持 `#company-<id>` 直达锚点）、协同机制与 3 种合作方式入口。 | `BaseLayout`（`showInquiry`）、`PageBanner`、`Title` |
| `src/pages/contact.astro` | `/contact/` | 联系我们页：顶部横幅（`/home.webp`）、结构化直连信息卡与企业微信二维码占位、咨询需求单工作台（4 枚水平分段胶囊与原生下拉双向同步、表单内嵌分主题 3 条资料清单、本地生成与剪贴板/真实邮箱发送）、6 成员（5 家实业企业 + 热泵侠产业集成平台）速查与本地/示例边界说明。 | `BaseLayout`（`showInquiry={false}`）、`PageBanner`、`Title`、`src/scripts/inquiry.ts` |

### 4.4 组件层（`src/components/`，共 13 个）

| 文件路径 | 职责说明 | 主要引用方 |
| --- | --- | --- |
| `src/components/Header.astro` | 顶部固定导航栏（`#masthead`）：左上角集团 Logo +「众联投资集团 / 能源与水系统产业集团」、主导航与产品下拉菜单、移动端抽屉菜单、全站即时搜索弹窗（基于 `searchItems`）。 | `BaseLayout.astro` |
| `src/components/Footer.astro` | 全站页脚与可选顶部通用咨询条（`aside.inquiry`，由 `showInquiry` 控制）；含品牌标识、系列/场景快捷导航、联系方式/备案号、返回顶部及 `/image-credits.txt` 许可链接。 | `BaseLayout.astro` |
| `src/components/Applications.astro` | 首页「行业解决方案」交互板块（`#solutions`）：4 大应用场景 Tab 切换、场景图文介绍、关联设备组合与跳转方案/咨询入口。 | `src/pages/index.astro` |
| `src/components/Group.astro` | 首页「关于众联投资集团」板块（`#group`）：集团简介、4 项核心统计指标（`stats`）、制造与服务能力（`capabilities`）及 6 家成员（5 家实业企业 + 热泵侠产业集成平台）带官方 Logo 分工展示。 | `src/pages/index.astro` |
| `src/components/Projects.astro` | 首页「精选工程案例」板块（`#cases`）：展示 3 个示例工程项目卡片，点击打开原生 `<dialog>` 案例详情弹窗（附无 JS 降级展示）。 | `src/pages/index.astro` |
| `src/components/HomeInquiry.astro` | 首页与产品页底部双卡咨询板块（`#inquiry`）：渲染「产品与售后服务」与「工程与渠道合作」两张图文卡片，点击可打开站内咨询弹窗或跳转联系页。 | `src/pages/index.astro`、`src/pages/products.astro` |
| `src/components/ContactModal.astro` | 全站通用业务咨询弹窗（`#contact-modal`）：拦截带 `data-open-contact` 的链接，复用 `src/scripts/inquiry.ts` 自动预填咨询主题与产品/场景名称并在浏览器端生成结构化需求单；位于 `/contact/` 时自动防叠层并聚焦至页内 `#request` 表单。 | `BaseLayout.astro` |
| `src/components/QuickContact.astro` | 右下角悬浮快捷工具栏（`#quick-contact`）：返回顶部按钮、联系方式面板（电话与企业微信二维码/占位提示）、本地样式预览版在线聊天面板。 | `BaseLayout.astro` |
| `src/components/PageBanner.astro` | 内页顶部统一图文横幅（`.banner`），接收 `en`、`title`、`desc`、`media`（渲染 `/<media>.webp`）。 | `solutions.astro`、`service.astro`、`about.astro`、`contact.astro` |
| `src/components/ProductCard.astro` | 通用产品卡片（`.item`）：展示产品图、示例标签、系列/企业、型号、前 2 项核心参数与详情/咨询入口；在产品目录页附加筛选与搜索所需的 `data-*` 属性。 | `src/pages/products.astro`、`src/pages/products/[slug].astro` |
| `src/components/ProductScenes.astro` | 产品中心「按场景选设备」板块（`#scene-picker`）：4 大场景 Tab 面板，支持查看场景设备清单、一键联动筛选目录或带入整套方案发起咨询。 | `src/pages/products.astro` |
| `src/components/ScrollIndicator.astro` | 全局右侧悬浮细滚动条（`.scroll-indicator`）：配合 `site.css` 隐藏原生滚动条，支持按页面滚动比例更新滑块位置与指针拖拽滚动。 | `BaseLayout.astro` |
| `src/components/Title.astro` | 通用区块标题组件（`.section-title`）：渲染英文眉标 `eyebrow`、中文 `h2` 标题及可选右侧跳转链接。 | `index.astro`、`Applications.astro`、`Group.astro`、`Projects.astro`、`ProductScenes.astro`、`service.astro`、`about.astro` |

### 4.5 脚本与样式层（`src/scripts/`、`src/styles/`）

| 文件路径 | 职责与核心功能 | 主要引用方 |
| --- | --- | --- |
| `src/scripts/productsOverview.ts` | L1 产品中心总览交互控制器：管理按场景选设备 Tab 切换、多类企业（众联智电）类目高亮、旧链接/锚点平滑兼容（`#p7`、`#company-*`、`?scene=`、`?category=`）及 `[data-enter]` 轻动效。 | `src/pages/products.astro` |
| `src/scripts/categoryCatalog.ts` | L2 类目子页筛选控制器：基于 `location.pathname` 管理类目内细分类型（`sub`）、多经营企业（`company`）、关键词（`q`）与分页（`page`）的 URL 参数同步、卡片过滤、单品参数透传与返回定位（`#return-p<id>`）。 | `src/pages/products/series/[category].astro` |
| `src/scripts/casesCatalog.ts` | 行业案例目录页交互控制器：管理 7 子行业、场景、核心设备、关键词搜索、排序（精选优先/最新交付）与每页 12 条经典页码分页，自动协调默认 3+4 视图与筛选全库检索视图并同步 URL 查询参数与详情页回传参数。 | `src/pages/cases/index.astro` |
| `src/scripts/catalog.ts` | 旧版单页全量产品目录脚本（已由 `productsOverview.ts` 与 `categoryCatalog.ts` 接替，保留供参考）。 | — |
| `src/scripts/productLinks.ts` | 产品链接与咨询上下文辅助模块：导出 `setInquiry`、`productContext`、`readCatalogParams`、`withQuery`，用于在列表页与详情页间保留筛选参数并同步咨询弹窗/链接的 `item` 参数。 | `src/scripts/catalog.ts`、`src/pages/products/[slug].astro` |
| `src/scripts/inquiry.ts` | 咨询需求单共享纯逻辑模块：提供预填文案与 `generated` 前缀保护、咨询主题同步、需求单拼装与必填校验、真实邮箱 `mailto:` 安全构造及剪贴板写入/选中降级。 | `src/pages/contact.astro`、`src/components/ContactModal.astro` |
| `src/styles/site.css` | 全站基础样式表：定义众联蓝系主题变量（`--accent: #0471bc`、`--accent-dark: #0a538e`、`--accent-bright: #05aaee`、`--accent-on-dark: #38bdf8`、`--accent-tint: #eaf5fd`、`--accent-border: #b3d7f2`、`--ink`、`--gray`、`--line`、`--soft`）、导航高度 `--header-height`、间距变量、悬浮滚动条、通用按钮/版心/栅格与多端响应式基础规则。 | `src/layouts/BaseLayout.astro` |

---

## 5. 静态资源索引（`public/`）

> **动态命名拼接规则（必须与 `src/data/site.ts` 保持一致）**：
> - 产品主图：`/p<id>.webp`（由 `products[i].id` 拼接，替换实拍图时请沿用原文件名）
> - 应用场景图：`/<scene.id>.webp`（对应 `scenes` 的 `home`、`hotel`、`factory`、`rooftop`）
> - 内页横幅图：`/<media>.webp`（由 `bannerMedia` 映射并传入 `PageBanner.astro`）
> - 首页案例与卡片图：`/<project.image>.webp`、`/<card.image>.webp`（由 `src/data/home.ts` 映射）

### 5.1 品牌标识、官方 Logo（`public/logos/`）、首屏与横幅图

| 文件路径 | 用途与引用位置 | 备注 |
| --- | --- | --- |
| `public/logos/zhonglian.webp` | 众联投资集团完整官方 Logo（`brand.fullLogo`） | 官方 Logo 资源 |
| `public/logos/zhonglian-mark.webp` | 众联投资集团标志图形（页眉、页脚 `brand.logo`） | 官方 Logo 资源 |
| `public/logos/zhonglian-favicon.png` | 网站 Favicon（`brand.favicon`，`BaseLayout.astro`） | 官方 Logo 资源 |
| `public/logos/zhidian.webp` | 众联智电官方 Logo | 首页、关于我们页、联系页 |
| `public/logos/yitong.webp` | 壹筒江湖官方 Logo | 首页、关于我们页、联系页 |
| `public/logos/yibeng.webp` | 壹泵江湖官方 Logo | 首页、关于我们页、联系页 |
| `public/logos/zhishui.webp` | 众联智水官方 Logo | 首页、关于我们页、联系页 |
| `public/logos/meisennier.webp` | 梅森尼尔官方 Logo | 首页、关于我们页、联系页 |
| `public/logos/repengxia.webp` | 热泵侠产业集成平台官方 Logo | 首页、关于我们页、联系页 |
| `public/logo.jpg` | 旧版品牌 Logo 留存图 | 历史留存（已由 `public/logos/` 替代） |
| `public/screen-wide.webp` | 首页横屏主视觉（3:2，设备居右、左侧留白） | `src/pages/index.astro` `<picture>` 默认源 |
| `public/screen-square.webp` | 首页平板/方屏主视觉（1:1，`max-aspect-ratio: 5/4`） | `src/pages/index.astro` `<picture>` |
| `public/screen-tall.webp` | 首页手机竖屏主视觉（1:2，`max-aspect-ratio: 5/8`） | `src/pages/index.astro` `<picture>` |
| `public/hero.webp` | 产品中心顶部横幅背景图（`bannerMedia.products`） | `src/pages/products.astro` |
| `public/cover-1440.webp` | 全站默认 Open Graph 分享图（`shareImage` 默认值） | `src/layouts/BaseLayout.astro` |
| `public/cover-2041.webp` | 旧版首页宽屏封面留存图 | **当前 `src/` 未直接引用**（旧版留存） |
| `public/cover-mobile.webp` | 旧版首页移动端封面留存图 | **当前 `src/` 未直接引用**（旧版留存） |

### 5.2 产品图（`p1.webp` ~ `p15.webp`）

| 文件路径 | 所属系列 | 对应示例产品名称 | 来源与状态说明 |
| --- | --- | --- | --- |
| `public/p1.webp` | 热泵系列（`heat`） | 家用空气源热泵 | 旧版合成产品示意图（同时用于首页底部咨询卡 `p1`） |
| `public/p4.webp` | 热泵系列（`heat`） | 低温采暖热泵 | 旧版合成产品示意图 |
| `public/p7.webp` | 热泵系列（`heat`） | 商用热水机组 | 旧版合成产品示意图 |
| `public/p2.webp` | 水泵系列（`pump`） | 卧式离心泵 | 旧版合成产品示意图 |
| `public/p5.webp` | 水泵系列（`pump`） | 立式多级泵 | 旧版合成产品示意图 |
| `public/p8.webp` | 水泵系列（`pump`） | 热水循环泵 | 旧版合成产品示意图 |
| `public/p3.webp` | 水箱系列（`tank`） | 不锈钢保温水箱 | 旧版合成产品示意图 |
| `public/p6.webp` | 水箱系列（`tank`） | 组合式不锈钢水箱 | 旧版合成产品示意图 |
| `public/p9.webp` | 水箱系列（`tank`） | 缓冲水箱 | 旧版合成产品示意图 |
| `public/p10.webp` | 电控系列（`control`） | 系统控制柜 | **Wikimedia Commons CC 占位图**（CC BY-SA 4.0，详见 `image-credits.txt`） |
| `public/p13.webp` | 电控系列（`control`） | 水泵变频器 | **Wikimedia Commons CC 占位图**（CC BY-SA 3.0，详见 `image-credits.txt`） |
| `public/p11.webp` | 太阳能系列（`solar`） | 太阳能热水器 | **Wikimedia Commons CC 占位图**（CC BY 3.0，详见 `image-credits.txt`） |
| `public/p14.webp` | 太阳能系列（`solar`） | 平板集热器 | **Wikimedia Commons CC 占位图**（CC0 1.0，详见 `image-credits.txt`） |
| `public/p12.webp` | 光伏系列（`pv`） | 光伏组件 | **Wikimedia Commons CC 占位图**（CC BY-SA 4.0，详见 `image-credits.txt`） |
| `public/p15.webp` | 光伏系列（`pv`） | 光伏逆变器 | **Wikimedia Commons CC 占位图**（CC BY-SA 4.0，详见 `image-credits.txt`） |

### 5.3 场景、建筑与工程案例图

| 文件路径 | 用途与引用位置 | 备注 |
| --- | --- | --- |
| `public/home.webp` | 「家庭供暖与热水」场景图、`contact` 页顶部横幅 | `scenes.home`、`bannerMedia.contact` |
| `public/hotel.webp` | 「酒店与商业热水」场景图、`solutions` 页顶部横幅 | `scenes.hotel`、`bannerMedia.solutions` |
| `public/factory.webp` | 「园区供水与生产」场景图、`service` 页横幅、关于我们与首页企业区配图 | `scenes.factory`、`bannerMedia.service`、`about.astro`、`Group.astro` |
| `public/rooftop.webp` | 「屋顶太阳能与光伏」场景图 | **Wikimedia Commons CC0 1.0 占位图**（详见 `image-credits.txt`） |
| `public/group.webp` | `about` 页顶部横幅、首页底部「工程与渠道合作」咨询卡配图 | `bannerMedia.about`、`HomeInquiry.astro` |
| `public/workshop.webp` | 首页「关于热泵侠」制造能力区域配图 | `src/components/Group.astro` |
| `public/resort.webp` | 首页精选案例「云栖湖畔度假酒店」配图 | `src/data/home.ts`、`Projects.astro` |
| `public/residence.webp` | 首页精选案例「青岚山居住宅区」配图 | `src/data/home.ts`、`Projects.astro` |
| `public/park.webp` | 首页精选案例「新洲智造产业园」配图 | `src/data/home.ts`、`Projects.astro` |

### 5.4 许可声明文件

| 文件路径 | 用途与引用位置 |
| --- | --- |
| `public/image-credits.txt` | 记录 `p10.webp`~`p15.webp` 与 `rooftop.webp` 的 Wikimedia Commons 原始来源、作者与 CC 许可链接；页脚（`src/components/Footer.astro`）直接链接 `/image-credits.txt`。 |

---

## 6. 项目文档与预览截图（根目录文档与 `docs/`）

### 6.1 项目文档

| 文件路径 | 内容与用途 |
| --- | --- |
| `README.md` | 本地启动、构建、测试命令，内容维护位置映射表，产品中心维护规范及正式发布前检查清单。 |
| `agent.md` | 长期维护规则：明确「热泵侠（众联投资旗下品牌）」品牌口径、5 家企业与 6 大业务分工、网络占位图规范以及「多角色反共识深度评审」流程与先备份后动手规则。 |
| `docs/图片说明.md` | 记录新增网络占位图清单及历史版本图片生成提示词存档。 |
| `docs/首页优化方案.md` | **历史改版草稿**：记录早期首页诊断与改版思路。*注：该历史草稿中包含已弃用的旧称谓，不作为现行品牌口径，正式口径请一律以 `agent.md` 与 `tests/smoke.mjs` 为准。* |

### 6.2 `docs/` 非运行时预览截图（共 15 张，按用途分组）

- **首屏与多端视口预览（3 张）**：
  - `docs/hero-desktop.webp`（桌面端首屏）
  - `docs/hero-tablet.png`（平板端首屏）
  - `docs/hero-mobile.webp`（移动端首屏）
- **首页各迭代版本预览（6 张）**：
  - `docs/home-preview.png`（早期首页整页预览）
  - `docs/home-desktop.webp`（桌面端首页）
  - `docs/home-mobile.webp`（移动端首页）
  - `docs/home-v3-desktop.webp`（首页 v3 桌面端）
  - `docs/home-v3-mobile.webp`（首页 v3 移动端）
  - `docs/home-v3-consultation.webp`（首页 v3 底部咨询区特写）
- **产品中心与单品详情页预览（4 张）**：
  - `docs/products-desktop.webp`（产品中心桌面端）
  - `docs/products-mobile.webp`（产品中心移动端）
  - `docs/product-detail-desktop.webp`（单品详情桌面端）
  - `docs/product-detail-mobile.webp`（单品详情移动端）
- **悬浮快捷联系与交互预览（2 张）**：
  - `docs/quick-tools.png`（右下角快捷联系工具栏）
  - `docs/chat-preview.png`（本地预览版在线聊天面板）

---

## 7. 非运行目录（归档、视觉检查与日志）

| 目录/文件模式 | 包含内容 | 用途说明 |
| --- | --- | --- |
| `backups/` | `backups/brand-20261225-100626/`<br>`backups/home-20261225-102253/`<br>`backups/products-20261225-104305/` | 品牌调整、首页改版与产品页改版前的历史完整项目快照；`tsconfig.json` 已显式排除，不参与运行时构建。 |
| `.taste-skill/inspect/` | `.taste-skill/inspect/home-before/`<br>`.taste-skill/inspect/products-before/`<br>`.taste-skill/inspect/products-after/`<br>`.taste-skill/inspect/products-final/`<br>`.taste-skill/inspect/products-v2/`<br>`.taste-skill/inspect/products-v2-final/` | 历次页面视觉与结构检查留存的截图与 `report.json` 检查报告（非运行资产）。 |
| `.workbuddy/memory/` | `.workbuddy/memory/2026-12-24.md`<br>`.workbuddy/memory/2026-12-25.md` | 协作开发过程中的工作记忆与变更日志（非运行资产）。 |
| `.gitignore` 忽略目录 | `node_modules/`、`.astro/`、`dist/`、`tmp/`、`.env`、`*.log` | 本地依赖包、Astro 生成类型缓存、静态构建输出、临时目录、环境变量与日志文件，不纳入版本库。 |

---

## 8. 高频维护速查表

| 常见维护场景 | 目标文件清单 |
| --- | --- |
| **修改品牌信息、6 家成员（5 实业 + 热泵侠平台）、导航或联系方式** | `src/data/site.ts`（`brand`、`companies`、`productFirms`、`pages`、`nav`、`contact`、`sampleContact`）；品牌口径规则参考 `agent.md` |
| **增删产品、修改型号/参数/别名或资料链接** | `src/data/site.ts`（`products`、`aliases`、`searchItems`）；单品页模板 `src/pages/products/[slug].astro` |
| **替换产品图、场景图或首页主图** | `public/p<id>.webp`、`public/<scene.id>.webp`、`public/screen-*.webp`；同步更新 `public/image-credits.txt` 与 `docs/图片说明.md` |
| **修改首页统计数据、制造能力、案例或底部咨询卡** | `src/data/home.ts`（`stats`、`capabilities`、`projects`、`consultationCards`）；对应展示组件 `src/components/Group.astro`、`Projects.astro`、`HomeInquiry.astro` |
| **调整全站配色、字体、导航高度或响应式断点** | `src/styles/site.css`；局部样式在对应页面或组件的 `<style>` 块中 |
| **修改产品中心筛选、分页、场景联动或咨询预填** | `src/scripts/catalog.ts`、`src/scripts/productLinks.ts`、`src/pages/products.astro`、`src/components/ProductScenes.astro`、`src/components/ContactModal.astro` |
| **运行类型检查与端到端冒烟测试** | 先运行 `npm run check`；再启动 `npm run dev` 后执行 `npm test`（测试脚本位于 `tests/smoke.mjs`） |
| **正式上线前检查** | 1. 在 `src/data/site.ts` 补齐真实 `contact` 并将已核实产品改为 `status: 'published'`；<br>2. 替换 `src/data/home.ts` 与 `public/` 中的示例案例与图片并更新 `public/image-credits.txt`；<br>3. 配置正式 `SITE_URL` 环境变量重新运行 `npm run build`（移除 `noindex` 并启用 `canonical` / `og:image`）；<br>4. 核对 `QuickContact.astro` 客服接入与 `Footer.astro` 备案信息。 |

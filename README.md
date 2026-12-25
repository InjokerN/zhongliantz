# 热泵侠中文站 · 众联投资旗下品牌

基于 Astro 的静态网站。当前版本包含首页、产品中心、解决方案、服务支持、关于我们和联系我们。

## 本地预览

已在 Node.js 24 和 npm 11 下验证。首次安装运行 `npm ci`，随后运行 `npm run dev`，打开终端显示的地址。默认地址为 http://127.0.0.1:4321/ 。

- `npm run check` 检查类型和 Astro 模板。
- `npm run build` 生成静态目录 `dist/`，可部署至域名根目录。
- `npm run preview` 预览构建结果。
- `npm test` 使用 Playwright 和本机 Edge 检查所有页面的响应式布局、搜索、系列筛选、咨询、快捷联系、应用切换、案例弹窗与常见问题。运行测试前启动开发服务器。测试地址可用环境变量 `BASE_URL` 指定，浏览器通道可用 `BROWSER_CHANNEL` 指定。测试会向浏览器剪贴板写入一条示例需求。

## 更新内容

| 内容 | 维护位置 |
| --- | --- |
| 导航、页面标题和简介 | `src/data/site.ts` 的 pages |
| 电话、邮箱、地址、备案号 | 同文件 contact 的 phone、email、address、icp，企业微信图片路径为 wechatQR，示例信息在 sampleContact |
| 品牌、公司与六类业务 | `src/data/site.ts` 的 brand、companies 和 categories，types 对应系列 id。两家水泵企业共享系列，未划分具体型号 |
| 产品目录 | 同文件 products，使用固定 id 和 type 关联图片、方案和系列。单品资料与地址维护见下文 |
| 应用方案、服务问答 | 同文件 scenes、faq |
| 首页首屏及产品区 | `src/pages/index.astro` |
| 目录统计、制造能力、精选项目与服务入口 | `src/data/home.ts` 的 stats、capabilities、projects、consultationCards |
| 方案、集团、项目、快捷咨询 | `src/components/` 下 Applications、Group、Projects、QuickContact |
| 搜索词 | `src/data/site.ts` 的 aliases、searchItems |
| 共用页眉、搜索、页脚 | `src/layouts/BaseLayout.astro`、`Header.astro`、`Footer.astro` |
| 品牌色、布局及响应式断点 | `src/styles/site.css` |
| Logo 和图片 | `public/` ，图片生成记录见 [图片说明](docs/图片说明.md) |

## 产品中心与详情维护

- 只维护一个详情模板 `src/pages/products/[slug].astro`。Astro 构建时从 `src/data/site.ts` 的 products 读取产品并生成各自的静态地址 `/products/<slug>/`。新产品使用唯一的数字 id 与稳定的英文 slug。替换图片时沿用 `public/p<id>.webp`。
- type 对应 categories 的 id。subcategory 和 subtype 分别是子类标识和名称。同类产品使用相同的标识和名称。model 为型号，specs 是按展示顺序排列的名称、数值对。前两项自动显示在卡片和详情概览中。documents 可选，每份资料提供 label 和 href。
- 未核实的产品保留 status 为 sample。核实后改为 published，按需填写 companyIds。若未分配，仅根据 companies.types 展示系列经营企业，不推断型号所有权。全站搜索与产品搜索的别名在 aliases 维护。
- `src/scripts/catalog.ts` 管理筛选、每页数量及组合浏览。页面地址支持 category、company、sub、q、scene、page。场景组合中保留相关企业的对接意向，跨企业的设备仍可完整浏览。首页和已有外链的旧锚点继续兼容。
- 列表和详情中的咨询使用同一个弹窗。联系方式与收件逻辑仍按下方上线说明配置。

## 正式发布前

1. 总部、品牌、企业及业务分工已经确认，详见 [agent.md](agent.md)。上线前核实经营资料、项目、制造能力及授权，替换示例内容。
2. 十五款产品和四组应用组合均为示例，请核对实际产品、适用范围及设备图片。首页主图是 AI 示意图。横屏使用 `screen-wide.webp`（3∶2），设备在右侧，左侧留白。平板使用 `screen-square.webp`（1∶1），手机竖屏使用 `screen-tall.webp`（1∶2），设备在下半幅。保留图片边缘空间，方便浏览器裁切。首屏高度随浏览器可见高度变化，导航高度变量在 `src/styles/site.css`。产品图片使用方图。后续只用网络图片占位，不自行生成或绘制。公司实拍图按原路径替换，及时更新 `public/image-credits.txt`。
3. 补充真实联系信息。咨询需求单在浏览器内生成，不会写入后台。配置 email 后，联系页会显示可点击的邮箱和“打开邮箱发送”，由访客在自己的邮件客户端确认发送。若需要在线收件、工单或 CRM，需另接提交接口。
4. 模板演示时保持环境变量 `SITE_URL` 为空，网页会声明 `noindex`。资料核准后再设置正式站点 URL 并重新构建，启用 canonical 和分享图片地址。部署前核对页脚备案信息和隐私说明。
5. 首页右下角由 `QuickContact.astro` 控制，仅保留返回顶部、电话与在线联系。电话使用 `contact.phone`，为空时显示不可拨打的占位号码。在线聊天为本地样式预览，刷新即清空。正式接入时用客服平台替换预览面板和消息事件，避免重复显示悬浮入口。

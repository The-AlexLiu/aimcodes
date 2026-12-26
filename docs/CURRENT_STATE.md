# AimCodes 当前状态

## 2026-12-26 集合入口、地图可见性与审核准备

分支 `codex/adsense-search-quality-dec26`，基线 `c07eb82`。本条记录代码范围，发布和 Google 审核状态以实际平台为准。

- 190 个在用集合入口均提供可直接查看的真实代码。精选卡片提供原尺寸与放大视图，部分集合支持明暗背景切换。普通静态图库与交互版、ItemList 使用相同的外观去重顺序。精选推荐允许引用完整的来源档案。
- 首页、可见性集合与准星详情提供 3 张地图的 9 处固定取样。对比度只计算纯色和背景取样的相对亮度，图形沿用准星的轮廓、线条和透明度。颜色信息不完整的详情保留提示。颜色指南同时提供 HEX 和完整准星代码，短横点、圆点、粉色试配可对照后复制。
- 五语场景练习、隐私说明与联系入口已更新。工具在加载失败时保留说明和准星库入口。授权文件、测量配置、广告投放和索引范围不变。不要将技术检查通过当成 AdSense 获批。
- 数据源和预览范围保持 548 条源记录、540 种外观、269 个可索引配置。主站点地图 1,537 项。共享显示组件变化不批量刷新详情日期。回归参考 `scripts/test-map-contrast.mjs`、`scripts/test-preview-footprint.mjs`、`scripts/test-profile-choices.mjs` 和 [复审清单](ADSENSE_SUBMISSION.md)。

## 2026-12-22 搜索入口与准星试配

五语圆点、粉色和拉伸准星页新增原尺寸地图试配与可复制代码。七个集合按实际设置或主题筛选，单点与警长集合保留原有首选款，其他圆点可从集合链接查看。原创准星的详情展示尺寸、像素占用和同系列对比，支持将当前配置带入编辑器。尺寸均指网站预览，游戏内效果需实际试用。

沿用 548 条来源、540 种外观、3,315 个多语言页面和主站点地图的 1,537 个网址。仅为有实质更新的 37 个集合与指南入口、988 个详情网址更新主站点地图日期。回归用例见 `scripts/test-profile-choices.mjs`。分支 `codex/search-intent-recovery` 基于 `b9bda06`，正式版本与线上验收见本次 PR。回退时还原本次合并并核对原站点地图及首屏复制入口。

## 2026-12-15 搜索入口与 AdSense 复审准备

本次版本保留全部 548 个来源记录、540 种外观和 3,315 个多语言页面。搜索索引清单与推荐顺序分开，主站点地图 1,537 个网址，其中 1,077 个为准星详情。首页、九个集合、详情及地图对比工具提供中心区域测量，五语关于页提供计算示例和来源说明。首页和详情无需等待脚本即可查看真实预览与代码。待发布版本、生产状态和复审结果须分别核实。操作与回退见 [AdSense 复审清单](ADSENSE_SUBMISSION.md)。

## 2026-10-20：禁灭英雄页（已授权发布，待正式核验）

专用分支`codex/veto-page-release`，基线`9634439`。新增五语`/valorant-veto/`、四技能官方图标与演示、GIVE THEM NOTHING角色预告、双图灯箱、青蓝色分体护盾准星，复用完整地图/5×/复制/编辑器交互。五语noindex,follow、自canonical、无hreflang、不入Sitemap。用户要求完成后直接发布；来源、验收与正式版本见`docs/VETO_RELEASE_2026-10-20.md`。原混合工作树、名为veto的miks工作树及旧英雄配置全部跳过。

## 2026-10-20：维斯英雄页（已授权发布，待正式核验）

专用分支`codex/vyse-page-release`，基线`e7003b7`。新增五语`/valorant-vyse/`、四技能官方图标和演示、ALL PATHS END HERE动画与双图灯箱、紫色竖向荆棘准星。复用共享英雄与准星组件，保留地图/5×/复制/完整编辑器配置。五语noindex,follow、自canonical、无hreflang、不入Sitemap。用户要求完成后直接发布；实际验收、PR及Cloudflare版本见`docs/VYSE_RELEASE_2026-10-20.md`。原混合工作树、既有waylay工作树及旧英雄配置全部跳过。


## 2026-10-20：钢锁英雄页（已授权发布，待正式核验）

独立分支`codex/deadlock-agent-page`，基线`e7003b7`。新增五语`/valorant-deadlock/`、四技能官方图标/演示、UNMADE动画与双图灯箱、白色细竖线配左右宽线块准星，复用完整地图/复制/5×/编辑器交互。当前按键按10.04补丁和国服官方资料校正。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权完成后直接发布；正式PR/预览/Cloudflare结果与来源见`docs/DEADLOCK_RELEASE_2026-10-20.md`。保留原混合工作树及其他英雄。

## 2026-10-20：奇乐英雄页（已授权发布，待正式核验）

独立分支`codex/killjoy-agent-page`，新增五语`/valorant-killjoy/`、官方四技能图标/演示、WARM UP动画与双图灯箱、黄色横轨配上下短刻线准星。复用共享英雄组件，复制/地图/5×/编辑器配置完整。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权完成后直接发布；正式PR、预览与Cloudflare版本实测见`docs/KILLJOY_RELEASE_2026-10-20.md`。原混合工作树及旧英雄配置跳过。

## 2026-10-20：零英雄页（已授权发布，待正式核验）

独立分支`codex/cypher-agent-page`，基线`98ffa5f`。新增五语`/valorant-cypher/`、四技能官方图标/演示、CHECKMATE特别短片与双图灯箱、冰蓝镜头轮廓主题准星。按补丁纠正国际官网旧机制，复用共享英雄/准星交互。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权完成后直接发布；验证、正式PR/预览/Cloudflare结果见`docs/CYPHER_RELEASE_2026-10-20.md`。原混合工作树和旧英雄跳过。

## 2026-10-20：暮蝶英雄页（已授权发布，待正式核验）

独立分支codex/clove-agent-page，基线7ee749e。新增五语/valorant-clove/、四技能官方图标/视频、2 WORLDS动画与双图灯箱、粉紫宽双翼配中心点准星，以及完整地图/复制/生成器交互。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权完成后直接发布；正式验收和来源见docs/CLOVE_RELEASE_2026-10-20.md。原混合工作树及其他英雄配置跳过。

## 2026-10-20：迷核英雄页（已授权发布，待正式核验）

独立分支`codex/miks-agent-page`，基线`7ee749e`。新增五语`/valorant-miks/`、官方四技能图标/演示、角色预告与双图灯箱、紫色中心点配左右双层声波刻线准星。复用共享英雄组件，生成器保留独立外线竖长。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权完成后直接发布；本地25项完整检查及桌面/手机、播放、灯箱、复制与编辑器一致已通过。正式PR/预览/生产版本核验见`docs/MIKS_RELEASE_2026-10-20.md`；原混合工作树与其他英雄跳过。

## 2026-10-20：海神英雄页（已授权发布，待正式核验）

专用分支`codex/harbor-agent-page`，基线`c95e033`。新增五语`/valorant-harbor/`，当前版本乱涌/狂潮/海盾/怒涛四技能图标与演示、官方角色预告、双图灯箱、水绿色竖长空框准星及完整地图/复制/生成器入口。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权完成后直接发布，完整发布检查25项通过；最终PR、预览、Cloudflare正式版本及线上交互核验见`docs/HARBOR_RELEASE_2026-10-20.md`。原混合工作树及旧英雄配置未改。

## 2026-10-20：盖可英雄页（已授权发布，待正式核验）

独立分支`codex/gekko-agent-page`，基线`eda3dc9`。新增五语`/valorant-gekko/`、官方四技能/角色动画、双图灯箱和中心留空的青柠色双横线准星。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。修复Canvas长度0仍画1像素的问题，保持已有正长度线条。用户授权完成后直接发布；正式PR预览、CI及线上版本/交互核验后确认上线。来源、数据边界、验收与回滚见`docs/GEKKO_RELEASE_2026-10-20.md`；原混合工作树和其他英雄配置未改。



## 2026-10-20：黑梦英雄页（已授权发布，待正式核验）

独立分支`codex/fade-agent-page`，基线`eda3dc9`。新增五语`/valorant-fade/`、四技能官方演示、角色动画与图集、冰蓝横向扁环配中心点准星。复用共享英雄交互；五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户明确授权完成后直接发布，待PR预览、CI与生产版本/交互核验。来源与验收见`docs/FADE_RELEASE_2026-10-20.md`；保留原混合工作树与旧英雄。


## 2026-10-20：星礈英雄页（已授权发布，待正式核验）

专用分支 `codex/astra-agent-page`，基线 `eda3dc9`。新增五语 `/valorant-astra/`，五组官方技能演示（含独立星界形态）、官方预告与双图灯箱、紫色横长星芒准星，复用共享英雄交互。五语均 noindex,follow、自 canonical、无 hreflang、不入 Sitemap；用户已授权完成后直接发布。实际PR、Cloudflare与正式域名版本/交互核验后确认上线，来源和完整验收见 `docs/ASTRA_RELEASE_2026-10-20.md`。原混合工作树、其他英雄及追踪/支付配置保持不变。

## 2026-10-20：钛狐英雄页（已授权发布，待正式核验）

独立分支`codex/tejo-agent-page`，基线`eda3dc9`。新增五语`/valorant-tejo/`、官方四技能、实机预告与人物图集、金色横臂/中心点/外刻线准星。复用共享英雄交互；五语noindex,follow、自canonical、无hreflang、不入Sitemap。用户要求完成后直接发布，待PR预览/CI/正式域名验证后确认上线。来源及验收见`docs/TEJO_RELEASE_2026-10-20.md`。原混合工作树和旧英雄保持不变。

## 2026-10-20：K/O 英雄页（已授权发布，待正式核验）

独立分支`codex/kayo-agent-page`，基线`6f9c3aa`。新增五语`/valorant-kayo/`、官方四技能、官方角色预告和战斗图集、淡紫色细长竖轨配中心点准星，复用共享英雄交互。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权制作后直接发布；待PR预览、CI和正式域名版本/交互核验后确认上线。来源与验收见`docs/KAYO_RELEASE_2026-10-20.md`。原混合工作树及旧英雄配置保持不变。

## 2026-10-20：斯凯英雄页（已授权发布，待正式核验）

独立分支`codex/skye-agent-page`，基线`6f9c3aa`。新增五语`/valorant-skye/`、四技能官方图标/视频、角色预告与双图灯箱、绿色纵长双层准星。复用共享英雄组件；五语均noindex,follow、自canonical、无hreflang、不进Sitemap。用户明确授权完成后直接发布；待PR预览、CI、正式域名版本与交互核验后认定上线。来源及验收见`docs/SKYE_RELEASE_2026-10-20.md`。原混合工作树与其他英雄/准星目录保持不变，无追踪、支付或托管配置变更。

## 2026-10-20：铁臂英雄页（已授权发布，待正式核验）

独立分支`codex/breach-agent-page`，基线`181efd4`。新增五语`/valorant-breach/`、官方四技能与INCURSIONS角色图集、橙色长横臂/短竖臂准星。复用共享英雄交互，编辑器保留独立竖线长度。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户授权制作后直接发布；正式PR、预览、CI与生产版本核验后确认上线。来源及验收见`docs/BREACH_RELEASE_2026-10-20.md`；原混合工作树及其他英雄数据保持不变。

## 2026-10-20：幻棱英雄页（已授权发布，待正式核验）

独立分支 `codex/waylay-agent-page`，基线 `df820d6`。新增五语 `/valorant-waylay/`、官方四技能与Dawn Breaks人物图集、浅金连通长十字配四枚外点准星，复用共享英雄组件。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户明确要求制作后直接发布；待PR预览、CI和正式域名版本核验后认定上线。来源与验收见 `docs/WAYLAY_RELEASE_2026-10-20.md`。保留原混合工作树，未改旧英雄、目录、追踪、支付或托管配置。


## 2026-10-20：壹决英雄页（已授权发布，待正式核验）

独立分支`codex/iso-agent-page`，基线`df820d6`。新增五语`/valorant-iso/`、官方四技能图标/演示、MYTHS角色动画与双图灯箱、紫色双层方环准星。五语均noindex,follow、自canonical、无hreflang、不入Sitemap；用户明确授权完成后直接发布，正式版本核验后才认定上线。保留原混合工作树与旧英雄配置；来源、索引及验收见`docs/ISO_RELEASE_2026-10-20.md`。

## 2026-10-20：霓虹英雄页（已授权发布，待正式核验）

独立分支 `codex/neon-agent-page`，基线 `ebfa6f8`。新增五语 `/valorant-neon/`、四段官方技能、Spark人物图集与青蓝中心细小十字配四条分离粗外线准星。五语均noindex,follow、自canonical、无hreflang、不入Sitemap。用户已明确授权制作后直接发布；需待PR预览、CI及Cloudflare正式域名版本核验后认定上线。完整来源与验收见 `docs/NEON_RELEASE_2026-10-20.md`。保留原混合工作树；未改旧英雄、目录或追踪/支付/部署配置。

## 2026-10-20：芮娜英雄页（已授权发布，待正式核验）

分支 `codex/reyna-agent-preview`，基线 `177a6b4`，独立工作目录。新增五语 `/valorant-reyna/`、官方四技能演示、动画图集与紫色细线方框准星，复用共享英雄组件。五语均 noindex,follow、自 canonical、无 hreflang、排除 Sitemap；用户已授权发布当前页面，需待PR、Cloudflare与正式域名核验后认定上线；索引保持关闭。来源、索引决策与验收见 `docs/REYNA_PREVIEW_2026-10-20.md`。
## 2026-10-19：捷风五语英雄页（已授权发布，待正式站核验）

用户已批准当前捷风样稿发布。基线为正式站与远端 main 的 `4ff4e41`；本次只新增捷风页、五组官方技能图标/演示、动画图集、冰蓝五点主题准星，以及首页/生成器/路由接入。既有英雄和准星目录不变。

五语 `/valorant-jett/` 均保持 `noindex,follow`、自身 canonical、无 hreflang，排除三份 Sitemap；发布许可不自动开放英语或中文索引。保留首页可发现入口。正式平台已实时核对为 Cloudflare Workers Builds；无 DNS、支付、GA4/GSC 后台或部署平台配置变更。回滚使用仅恢复本次变更的 PR，不覆盖其他工作树。

本地验收、官方素材与语言/索引决策见 `docs/JETT_PREVIEW_2026-10-19.md`；正式 PR、合并提交及线上实测将写入该 PR 交付记录。外部动画正常观看页可播放，本地隐私嵌入曾触发 YouTube 登录验证；五段站内技能视频已实际播放。


## 2026-10-20：雷兹英雄页（已授权发布，待正式核验）

用户批准雷兹四技能与主题准星页发布。五语 `/valorant-raze/` 均保持 noindex,follow、自 canonical、无 hreflang，排除 Sitemap；不新增中文索引例外。官方技能图标和演示、WARM UP角色图集、橙色实心十字及完整地图/复制/编辑器交互已完成本地验收。发布前整合最新主线，保护其他英雄。来源、验证与授权见 `docs/RAZE_PREVIEW_2026-10-19.md`，正式PR/部署结果发布后补充。
## 2026-10-19：尚勃勒英雄页（已授权发布）

分支 `codex/chamber-agent-preview`，基于 `4ff4e41`，独立工作树制作。新增五语 `/valorant-chamber/`、四段官方技能视频、动画图集及中心点配四枚分离方块的主题准星；五语均 noindex,follow，不入 Sitemap。正式构建预览端口4211，完整来源、浏览器限制和验证记录见 `docs/CHAMBER_PREVIEW_2026-10-19.md`。用户已要求继续至发布完成；已合入幽影生产基线 `eb82683e`，原工作树与其他英雄页未改动。正式PR与部署结果在本页记录中追加，授权不等于已发布。

## 2026-10-19：炼狱英雄页（已授权发布）

五语新增 `/valorant-brimstone/`，四技能官方图标／演示、角色动画入口、双图灯箱、方点与四枚外刻线主题准星。五语均noindex，不进Sitemap／hreflang；未改变已有英雄索引。复用不死鸟布局抽出AgentAbilityPage，不改其文案、素材和准星。完整25项检查通过，复制与编辑器逐字一致；YouTube隐私嵌入要求登录，保留官方观看入口。授权只适用于当前炼狱页面；PR、部署和正式站结果在任务文档及PR交付记录中补充。详情见 `docs/BRIMSTONE_PREVIEW_2026-10-19.md`。

## 2026-10-19：幽影英雄页（已授权发布）

用户批准幽影技能与主题准星页面上线。新增五语 `/valorant-omen/`，全部 `noindex,follow`，不进入三份 Sitemap，也不声明 hreflang；中文未开放英雄索引例外。页面复用已验收不死鸟完整交互，使用官方四技能图标／演示和《RECKONING》动画人物截图，主题准星为中心留空的四枚分离紫蓝方块。原有英雄及目录准星数量保持不变。来源、修改文件、桌面／手机验收及 YouTube 内嵌限制见 `docs/OMEN_PREVIEW_2026-10-19.md`。实际 PR、合并提交与 Cloudflare 部署版本在发布后追加，授权不等于已发布。

## 2026-10-19：不死鸟英雄页与复用 Skill（已授权发布）

用户批准当前不死鸟页面上线。以正式域名 `build-meta.json` 对应的 `62c7342` 为基线，仅新增不死鸟与必要入口／索引接入，不修改遐思和贤者内容。五语 `/valorant-phoenix/`：英语允许索引，另外四语产品访问且 `noindex,follow`；不开放中文英雄索引例外。主 Sitemap 由 1,893 增至 1,894，准星和图片 Sitemap 的目录数量保持不变，以最终线上核验为准。

图集使用官方《决斗》35／49／77秒人物特写；准星为中心留空的分段细十字及独立短外线，复制与编辑器往返一致。首页加入橙金入口。来源、用户反馈修订与验收见 `docs/PHOENIX_PREVIEW_2026-10-19.md`。

新增仓库真源 `automation/skills/aimcodes-agent-page/`，安装到本机 Codex skills。Skill 保留最新模板复用、媒体／造型筛选、五语与索引分离、正式构建及线上验收门；不授予未来英雄的发布权限。实际 PR、合并提交与 Cloudflare 部署结果在对应 PR 交付记录中追加，避免把授权先写成发布完成。

## 2026-10-19：遐思页面中文与间距精简（已授权发布）

移除中文技能标题的英文对照，视频无障碍名称和静态 HTML 同步使用中文效果描述；其他语言保留原有名称。技能标题到说明的桌面实测留白由约 51px 收至 23px，技能图标缩至 36px。五语种主题准星区域均移除“原创主题设计”标注。桌面与 390px 无溢出，完整发布检查 25/25 通过（36.6 秒）。本次不改技能视频、准星代码、路由、索引或埋点；原始媒体不纳入提交。用户已授权上线，发布提交与 Cloudflare 核验记录见本次 PR。

## 2026-10-19：遐思中文技能标题（已授权发布）

中文技能卡改用效果说明作为主标题：远程互动、锚点位移、引导闪光、牵引与震荡、范围浮空；英文技能名作为次要对照，不声称为官方中文命名。中文首屏、面包屑和摘要中的角色名统一为“遐思”，移除 Hush 对照。其他语言、技能视频、键位与索引规则保持不变。中文桌面与 390px 布局已验收，无横向溢出；完整发布检查 25/25 通过；Cloudflare 发布结果见本次 PR。用户已明确授权上线。

## 2026-10-19：遐思主题准星与移除浮窗（已授权发布）

Hush 页面底部新增 AimCodes 原创主题准星，支持三地图、1×/5×预览、一键复制与带入生成器；五语种和静态内容同步。移除全站 FinderNudge 挂载与触发信号，保留常规反应测试入口及复制提示。主题代码经解析验证，浏览器复制结果与生成器代码完全一致；桌面、390px/320px 无溢出。完整检查 25/25 通过（54.7 秒），Sitemap 仍为 1892 条。用户已授权上线；发布前基线 `91feeac`，最终 Cloudflare 构建与线上提交见本次 PR。详情见 `docs/HUSH_THEME_CROSSHAIR_2026-10-19.md`。

## 2026-10-19：共享授权恢复与 Cloudflare 自动发布

用户明确授权重新安装共享 GitHub 应用；旧失效安装已移除，用户完成新的 Install & Authorize。`The-AlexLiu/aimcodes` 已重新连接到生产 Worker `aimcodes`，构建触发器 `86c09b4a-138a-4436-8702-45384a184165` 仅匹配 `main`，根目录 `/`，构建 `pnpm build:cloudflare`，部署 `pnpm deploy:cloudflare`。Netlify 自动构建继续停止。

首次云端验证构建 `2d0691ec-ed50-47c5-8017-e8dceb94ae86` 已成功，部署版本 `625e73ef-1cfc-4602-ba81-779e32356764`。分支预览使用固定版本 `npx --yes wrangler@4.151.1 preview` 与 `pnpm build:cloudflare`；`wrangler.jsonc` 显式声明预览变量 `CONTEXT=deploy-preview` 并启用预览 URL。生产 CLI 同样固定 4.151.1。未修改其他 Worker 的部署配置。此记录取代下方“共享授权未修复、只能手动发布”的历史限制。本轮完整发布检查 25/25 通过（81.2 秒），正式域名的默认网络访问已读回 Hush 发布提交，大招视频实际播放正常，页面无购买入口。

## 已上线核验：2026-10-19

PR #90 已合并，正式代码 `dae95d0eb2ba3fab730a3309d6de55aa92afa7f1`。先验证免费基线，再发布 Hush，Cloudflare 正式 Worker 版本 `dce53821-f3ef-44ae-87c6-9b273a57df9b`。通过 Cloudflare 公共 DNS 的 HTTPS 请求确认 build-meta 与合并提交一致；本机默认递归 DNS 仍缓存旧 Netlify 地址，不能把本地旧响应误判为部署失败。

五语种 Hush 均为 200；canonical 和既有语言索引政策正常（英语/日语 index，中文/西语/葡语 noindex）。主 Sitemap 1892、准星 Sitemap 1585、图片 Sitemap 1739，robots 正常。五段 MP4 均可下载，浏览器预览技能与大招播放成功；服务端目前对 Range 请求返回完整 200 文件，不能声称已验证 206。390px 手机及桌面布局无横向溢出，桌面大招卡占满整行。

购买/领取/找回/退款旧地址转免费库并清除查询参数，支付 API 410，www 正确跳转根域。除两条网站来源记录外，其余 11 条 DNS 记录逐项对比均未变化。Netlify 自动构建停止，旧站和历史数据保留；未读取或迁移支付凭据、未修改 GA4/GSC 设置。原用户工作树与未提交原始媒体均未处理。

自动发布尚未接通：Cloudflare 构建 API 返回 Git 账户 disconnected（8000008），尽管 GitHub 应用已安装。当前账户 9 个 Worker 均无构建触发器。共享 GitHub 应用重装可能影响其他账户/项目，未执行；已向用户询问保留手动发布还是修复共享授权。当前可用的发布方式为 `pnpm build:cloudflare` + `pnpm deploy:cloudflare`。

## 2026-10-19：Cloudflare 迁移与永久免费准星库

准星包售卖永久取消：五语种购买、领取、找回及退款入口已移除，旧链接 301 跳转免费准星库并清除查询参数，旧 API 返回 410。历史支付代码和 Netlify 数据仅保留存档，不迁移凭据或订单，不再接入支付。

免费基线已部署到 Cloudflare Worker `aimcodes`，版本 `6b9f7c82-a348-4f50-be0f-cca5b060858d`，标记 `2b75ffe…-free-migration`。权威 DNS 与 1.1.1.1 已指向 Cloudflare；定向访问新边缘验证五语言首页、1890 条主 Sitemap、robots、404 和旧购买跳转均正常。部分本地 DNS 缓存仍指向旧站，须待传播后再次普通访问验证。Netlify 自动构建已停止，原站保留；邮箱记录保持不变。

Hush 与取消售卖代码位于 `codex/hush-agent-page`、PR #90；完整发布检查 25/25、Cloudflare 测试 4/4、两项 GitHub CI 通过。Cloudflare Hush 预览版本 `12a5de54-4728-4e86-9d0d-0808d55368c8` 已验证五个视频、手机无溢出及无购买入口。正式 Hush 发布与 Cloudflare 自动发布连接仍需完成。部署方式为 `pnpm build:cloudflare` 后 `pnpm deploy:cloudflare`，不得恢复 Netlify 自动发布。以下较早的付费 MVP 与 Netlify 发布记录均为历史状态。

状态日期：2026-10-13

## 已发布：2026-10-13 Clarity 成功事件；同页漏斗待后台入库

PR #84 已将 Clarity 成功事件桥接发布至生产提交 `4876f4dc1e38675f615459edebf00fbb19e50564`，Netlify 部署 `6acd99fecb973ac84199970b` ready，正式站 build-meta.json 已匹配。仅新增 `crosshair_code_copy`、`finder_start`、`finder_complete` 和有战术元素的 `playbook_export`；GA4 计数定义和 consentv2 denied 保持不变。

完整 release 检查 25/25、Clarity 测试 16/16、GitHub CI 和产品代码 Deploy Preview 通过。生产复制、完整三轮及战术图实际下载均已核对相应事件发送；采集请求返回 HTTP 204。QA 页面和移除 URL 参数后的同一浏览器会话均不加载 Clarity。四个代表 URL 的状态、canonical 和 robots 指令已读回，未改路由、准星数据、图片、支付和性能逻辑。

Clarity 后台本轮仍显示“未检测到 API 事件”，不能将前端发送或 HTTP 204 当作后台报表已入库。用户已选择后台就绪后自动续做并在完成时通知；待 API 事件和同页录制关联可核查后，创建 `AC · 目录到复制 · v1`（中文目录访问→复制成功）和 `AC · 测试开始到完成 · v1`（中文测试页访问→开始→完成）。验收发现当前结果页没有免费推荐复制入口，因此第二条漏斗不含复制步骤，不修改免费/付费结果页。第 6 项慢页面优化明确暂缓。详见 `docs/CLARITY_EVENTS_2026-10-13.md`。

## 已发布：2026-10-13 PayPal 收款与 SEO 合并版本

PR83 已合并，生产代码提交 d3a26de78850893e87b6e30af9fd97fb0dcc5498，Netlify 6acdcd76beef58e998aafbfe ready，正式站 build-meta 匹配。包含 PayPal 替换 Whop、付款/交付/找回体验与 SEO be42d8d（集成时为049ac16）。搜索重叠已保留独立来源与英文名称/颜色/代码别名，交付使用完整源数据，原用户 GA4 工作树及历史订单保留。支付宝接入暂停。

合并版本完整 release 25/25、GitHub CI、Netlify 预览通过；新笔 Sandbox 付款实际交付五卡、初始次数2，中文邮件进入自己的 Gmail 收件箱。Production 已配置 Live 凭据、固定关联商户、正式通知与专域发信密钥；Deploy Preview 仍为 Sandbox。正式站实际建单成功进入 PayPal 中文付款页，取消返回后成绩及三项偏好恢复，邮箱未保存；未真实扣款，不将建单当作已验证 Live capture、通知或邮件交付。

线上35个SEO页面HTTP200且title/lang/canonical/robots与构建一致；主Sitemap1887、准星Sitemap1584、图片Sitemap1736，robots三份Sitemap均可访问。390px三色地图对比无溢出，Bind绿色链接和代码复制成功。正式通知接口拒绝无签名请求401。独立买家真实付款、Live通知/邮件及提现仍待验证；旧Whop凭据暂留回退窗口，产品源码、SDK和专属函数已移除。详见 docs/PAYPAL_SEO_RELEASE_2026-10-13.md；以下为此前预览验收历史。

## 预览已发布：2026-10-13 付款与已购体验优化

沿用 PR83：取消后恢复成绩与非敏感偏好；已购入口与新购确认；用途理由、地图/换色/导入、历史版本免费切换；生成确认、故障重试、并发额度保护；紧凑手机结账；正确的阅读提示、跨语言搜索和 PayPal locale。24 项回归、25 项完整 release 检查通过；本地浏览器恢复、版本切换、复制与390px布局正常。旧订单和原始配置保留，未切换生产。发信域名已验证：新增 3 条 DNS，原 10 条记录保留；自有域名找回邮件实际进入 Gmail 收件箱，链接可打开原包。真实 Sandbox 取消后原结果和三项偏好保持，PayPal 中文结账页正常。真实通知及重发均最终 DELIVERED，未重置权益或重复发邮件；开发者账户显示 Business / Go live 权限，用户已确认 PayPal.cn 关联，AimCodes Live 应用及单一付款完成通知已建立；Netlify 正式凭据与生产邮件配置及合并发布仍待最终确认。另一次买家截图验收发现并修复完整源与去重展示目录不一致导致的四卡交付；2f9816b 预览已实际显示五卡，邮件无凭证领取、实际重生成与旧版本切回通过，20 个节点截图在本地 output 保留。详见 `docs/PAYPAL_UX_OPTIMIZATION_2026-10-13.md` 与 `docs/PAYPAL_PAYMENT_WALKTHROUGH_2026-10-13.md`。

## Sandbox 主流程验收通过：2026-10-13 PayPal 替换 Whop

- 用户确认 PayPal.cn 已审核且网站收单已开通，并明确授权清除 Whop；用户反馈 Whop 从未成功生产交付。历史 2026-09-13 Sandbox 验证不代表生产交付成功。
- 工作分支 `codex/aimcodes-paypal-checkout`，独立工作目录；已提交并推送草稿 PR #83；Netlify PR 预览已部署，尚未合并生产。正式站当前 build-meta 为 `4876f4d`（另一项 Clarity PR84 已发布），支付仍使用 Whop；本付款分支已同步最新主线。
- 移除 Whop 浏览器 SDK、服务端 SDK、配置模块和 Webhook；保留订单存储。新 PayPal Orders v2 使用固定 USD 1.99、数字商品、无需收货地址、同标签页结账；服务器校验订单、收款账户、金额与扣款状态后创建权益。通知经 PayPal 签名校验并重新查询订单。
- 新增付款取消、确认失败重试；找回失败不再显示邮件已发送。五语种支付、隐私和退款说明同步。将误称渲染完成的 `checkout_loaded` 改为 `checkout_redirect`。
- 19 项支付自动测试通过；390px 交付预览无溢出、五槽显示和两次重新生成正常。完整验收和待上线配置见 `docs/PAYPAL_MIGRATION_2026-10-13.md`。
- PR83 预览 bd0983f 已实际完成 USD 1.99 Sandbox 买家付款、服务器确认、五槽交付、刷新保留、复制代码、两次重新生成限额、邮件交付和无访问 Cookie 的邮件找回。Resend 两封邮件 Delivered，Gmail 实收但进入垃圾邮件；390px 实付权益页面无横向溢出。
- 生产仍未切换。上线前必须核验 PayPal.cn 对应 Live 商户、配置正式凭据及 Webhook、验证自有发信域名并复测收件箱送达。PayPal 后台已重新登录，实际 Webhook 与重发最终 DELIVERED，权益及邮件幂等已复核；当前 Go live 权限可见，PayPal.cn 关联已获用户确认；Live 应用与正式通知已建立，正式 Netlify 配置及发布待最终确认。保留下面 Whop 历史记录供追溯。

## 已发布：2026-10-09 Microsoft Clarity 与依赖漏洞修复

Clarity 项目 `yuxaq5sl26` 已通过 PR #81 发布到生产提交 `ea03ba732507051ffa7e5b269f8ba0115ae942d9`，Netlify 部署 `6ac8a114cdb8b80008389f88` ready，正式站 build-meta.json 与提交一致。Clarity 仅在正式域名异步加载，排除 QA、opt-out、预览环境、付费交付/找回页面及敏感链接；默认 consentv2 denied，无 Cookie 模式。五语种隐私说明已同步，付费隐私说明保留。

完整 release 检查 25/25、10 项 Clarity 测试、GitHub 两项 CI 和 Netlify Deploy Preview 均通过；`source-map-js` 已固定到 1.2.2，依赖审计无已知漏洞。正式浏览器 tag 请求为 200，两个 collect 请求返回 204；QA 持续排除、opt-out 与交付/找回页均为零 Clarity 请求。英语首页、中日隐私页、准星图片、robots 与 Sitemap 均返回 200；Sitemap 保持 1,887 个 URL。Clarity 后台随后识别到 1 位在线验收用户；历史回放与热力图仍待汇总处理，尚未验证历史回放可查看。

本次发布从最新主线建立独立分支 `codex/clarity-release`；旧 GA4 审计工作树及全部未提交用户修改均保留。未修改 GA4 后台、GSC、支付逻辑或执行真实付款。详见 `docs/CLARITY_SETUP_2026-10-09.md`。

## 已发布：2026-09-23 反应测试与结果页体验优化

反应测试现已使用更简洁且不重复平铺的测试背景，三轮进度会直接显示已完成轮次的毫秒数；结果页使用同一套坐标计算刻度、段位色带和成绩标记，并将免费分享入口前置。付费准星包改为更清楚的介绍、价格、交付样例与场景槽位层级，同时明确这是结合测试记录与玩法偏好的选型建议，不代表竞技水平或保证提升成绩。五种产品界面语言已同步更新，计分区间、支付后端、准星数据、URL 与索引范围均未改变。

本轮通过 PR #78 合并至 `main`，功能提交为 `75ac71f`；`pnpm check:release` 通过 24/24，GitHub CI 与 Netlify Deploy Preview 均通过。Netlify 正式部署 `6ab2b146f4670f0008d12b41` 已就绪，线上中文反应测试页及准星库返回 200，canonical、robots 指令和桌面首屏显示已复查。正式环境未执行真实付款。

## 已发布：2026-09-22 GA4 + GSC 搜索增长优化

本轮统一比较 2026-09-06 至 09-19 与 2026-08-23 至 09-05 两个完整 14 天窗口：GSC 点击由 662 降至 388，展示由 23,238 降至 11,232；GA4 的 `google / organic` 落地会话由 718 降至 480。Funny 页面贡献约 47.4% 的 GSC 净点击损失，但 URL Inspection 显示该页面已提交并正常收录，因此本轮没有增加近义词页面或改变索引范围。

英语 Dot、Plus 页面已强化代码、设置与导入搜索任务；Funny 保留高 CTR 标题并补充分类选型、导入方法和上下文内链。三个页面的首屏相关集合链接也写入预生成 HTML，Sitemap 只为实际修改页面更新 `lastmod`。本轮通过 PR #76 合并至 `main`，生产功能提交为 `56e274e`；24 项完整发布检查、GitHub CI、Netlify Deploy Preview 与生产部署均通过，线上三个页面的标题、canonical、robots 和内链已复测。完整数据口径与 14/28 天观察标准见 `docs/SEO_REVIEW_2026-09-22.md`。

## 已发布：2026-09-15 反应测试转化路径与全站引导

当前功能分支新增行为触发的“帮你选准星”浮窗，用于把浏览准星、调整预览、筛选、排序、搜索或复制代码后的高意图用户带入三轮反应测试及其后续付费转化页。它不会在首次加载时打断用户：需至少停留 8 秒，并发生一次有意义操作或达到阅读滚动阈值后才显示；每个会话最多显示一次，关闭后 14 天不再显示，点击后 30 天不再重复引导。反应测试、付费/交付、信任、404 与职业资料页被显式排除；组件同步提供英语、中文、日语、西语、葡语文案，并支持键盘关闭、手机紧凑入口和减少动态效果偏好。

GA4 新增 `finder_nudge_view`、`finder_nudge_click`、`finder_nudge_dismiss`，并在进入测试的所有事件上下文中加入安全枚举 `finder_entry`（`nudge` 或 `direct`），用于计算浮窗曝光→点击→测试开始→完成→付费的漏斗；不发送搜索词、完整来源 URL 或任何个人数据。

反应测试结果页已将免费价值与付费交付重新分层：完成测试后先展示计分成绩、段位和通用瞄准风格，随后呈现五槽个人准星包与一次性 USD 1.99 行动入口。付款前使用遮罩代码和通用地图样例说明交付形式，不暴露实际交付的准星名称、逐款地图预览或完整代码；用户需选择模式、视觉偏好和主要武器，填写一次交付邮箱后再进入 Whop 结账。孤立的异常停顿会按 `browser-v4` 规则从三轮计分中排除，原始数据仍在折叠明细中显示并标记“未计入”。成绩明细、个人趋势、重新测试、挑战分享和免费准星库入口仍保持免费；低优先级内容默认折叠，手机标题与付费偏好步骤同步优化。

本轮通过 PR #72 合并至 `main`，生产构建提交为 `1bcdc61`。`pnpm check:release` 通过 24/24，GitHub 的 `product-data`、`build-and-seo` 与 Netlify Deploy Preview 均通过。线上复测确认中文准星库在停留并产生阅读行为后展示引导，点击后正确进入反应测试页；测试页不显示浮窗，canonical 为 `https://aimcodes.com/zh-cn/reaction-time-test/`，robots 为 `index,follow,max-image-preview:large`。正式环境未执行真实付款。

## 已实现：AimCodes Crosshair Pack 付费 MVP

反应测试结果页已新增一次性 USD 1.99 的 `AimCodes Crosshair Pack`：用户选择主要模式与视觉偏好后，通过 Whop 安全结账；只有经过签名校验且账号、金额、币种、Checkout 与 Plan 全部匹配的 `payment.succeeded` 才会创建权益。交付内容为 5 款不同用途的准星、地图预览、可复制代码、长期访问和最多 2 次重新生成；重新生成后保留 3 个版本。订单、付款与权益写入 Netlify Blobs，Webhook 按付款 ID 幂等处理；私有交付页、找回页和所有付费 API 均为 `noindex`、`no-store`。

2026-09-13 已用 Whop Sandbox 完成真实浏览器端到端验证：USD 1.99 测试付款成功后自动进入 5 款准星交付页，两次重新生成依次把额度从 2 降至 0，第三次按钮禁用；390px 手机视口无横向溢出。生产环境使用正式 Whop 账号，Deploy Preview 保持 Sandbox；未执行真实生产付款。即时浏览器交付是上线所需核心路径，Resend 邮件发送和 GA4 Measurement Protocol 仅在对应密钥配置后启用，不影响已付款用户当场领取。

## 已发布：2026-09-11 SEO 范围收缩与运维固化

本轮通过 PR #68 合并至 `main`，生产构建提交为 `79a52a0`。五语种产品界面与 SEO 索引范围现已拆开：英语、日语作为增长语言，西语与葡语进入维护；中文保留完整产品界面，但仅首页、准星库与反应测试允许索引。Meme 近义集合已永久重定向至 Funny；职业选手资料库和职业聚合页已重定向至准星库；具体选手准星代码页继续支持预览与复制，但不再显示人物资料。新增 SEO 范围报告、搜索意图门、构建提交标识，以及按变更范围运行 CI/IndexNow 的规则。线上验收确认：中文首页和英语 Funny 页均返回 200；Meme 与职业资料库重定向正确；中文低意图指南返回 `noindex,follow`；robots.txt 声明三份 Sitemap；主 Sitemap 为 1,887 个 URL，准星 Sitemap 为 1,584 个 URL。构建继续生成 3,145 个可访问页面，图片 Sitemap 覆盖 1,736 个页面和 3,320 个图片引用。社媒每日 9 条自动发布工作流未改动。

## 已发布：2026-09-11 反应测试瞄准档案与挑战分享

本轮通过 PR #66 合并至 `main`，生产提交为 `0e40fec`。反应测试现已采用更贴近日常设备表现的九档反应区间，并在完成三轮后保存本地“个人瞄准档案”：显示个人最佳、近期均值、稳定性和趋势，不创建账号也不上传个人成绩。结果页的分享能力升级为可访问的战绩卡预览、保存图片、复制挑战文案、系统分享与微信兼容兜底；下载或复制不会误计为成功分享。同步新增隐私安全的 GA4 漏斗事件，用于区分分享面板曝光、点击、实际系统交接与档案操作。`pnpm check:release` 通过 22/22，GitHub `product-data`、`build-and-seo` 和 Netlify Deploy Preview 均通过；Netlify 生产部署确认使用该合并提交，线上中文反应测试页返回 200，canonical、robots.txt 与 sitemap.xml 正常。实际分享目的地由用户设备与平台决定，未自动代用户发布。

## 已发布：2026-09-08 聚合页视觉基线

所有非 Funny 的准星聚合页复用首页训练场视觉作为默认首屏背景，并使用左侧高对比文字遮罩与右上角青色 HUD 标记；Funny 聚合页继续使用独立的趣味准星视觉。此轮只调整视觉呈现，不改变 URL、索引规则、正文、准星数据、Sitemap 或 GA4 事件。

## 已发布：2026-09-08 反应测试转化与埋点优化

本轮通过 PR #62 合并至 `main`，生产提交为 `65d04ee`。反应测试结果页将推荐准星与复制操作前置，新增三轮成绩明细和测试规则提示；新增 `finder_round_complete` 与 `finder_result_view` GA4 事件，并同步五语种文案。`pnpm check:release` 通过 22/22，Netlify Deploy Preview 与生产部署均通过；线上英语反应测试页、首页、robots.txt 与 sitemap.xml 返回 200，canonical 与 robots 指令正常。后续可在 GA4 中建立 `reaction_rank`、`recommendation_profile` 与 `attempt_outcome` 事件级自定义维度。

本文件用于 GPT/Codex、Cursor 和人工开发者快速恢复项目上下文。发生生产发布、重要合并、路由变化或权限变化后必须更新。

## 已发布：2026-09-07 首页体验与交互完善

本轮通过 PR #60 合并至 `main`，生产提交为 `24c7dd2`。首页使用两张站内原创 WebP 视觉素材，趣味准星成为首页的主推荐集合；“查看全部趣味准星”操作移入左侧文案区，不遮挡视觉素材。首页不再展示职业选手资料模块，独立选手页与既有职业准星页面继续保留。同步完善键盘、触控与分享等交互反馈，并将 GA4 验证事件基线更新为 27 个。`pnpm check:release` 通过 22/22；GitHub 的 `product-data`、`build-and-seo` 与 Netlify Deploy Preview 均通过。生产验证确认中文首页返回 200、canonical 为 `https://aimcodes.com/zh-cn/`、robots 为 `index,follow,max-image-preview:large`，三份 Sitemap 声明以及两张新增首页素材均可访问。未新增或移除任何可索引 URL；后续仅需观察实际用户的首页 CTA 点击与趣味准星集合转化。

## 已发布：2026-09-07 搜索意图扩页与 IndexNow

本次后续扩页已通过 PR #58 合并到 `main`，生产提交为 `c67fb12`。新增动物准星与表情包准星两组集合，五语种共 10 个 canonical URL；线上构建为 3,105 个 HTML 路由、2,330 个 canonical URL、2,140 个图片 Sitemap 页面。两组页面均使用真实可解析准星、独立 OG 图、五语种元数据和上下文内链；IndexNow 已对 10 个新页面、首页和 Sitemap 发送 12 个更新通知并获 HTTP 200。符号准星集合暂未发布，以保持入口脚本性能预算。

基于最近 28 天 GA4/GSC，新增静态与横向宽准星合集，以及黄色敌人轮廓配色、偏心、拉伸与不可见排查 4 篇指南，五语种共 30 个新 URL。构建为 3,095 个 HTML 路由、2,320 个 canonical URL、2,130 个图片 Sitemap 页面；准星数据与 396 个索引详情不变。新增两个 OG 图及语义校验，页尾说明按需加载。详情见 `docs/SEO_DATA_REVIEW_2026-09-04.md`。

本轮已通过 PR #57 合并到 `main`，生产提交为 `9770942`。Netlify 生产部署已就绪；30 个五语种搜索意图页面、IndexNow 验证文件与自动通知工作流均已上线。`pnpm check:release` 通过 22/22；IndexNow 已接受首页与 Sitemap 的 2 个更新通知（HTTP 202）。搜索引擎实际抓取与排名仍需等待平台处理，不能将通知接受视为已收录。原 GA4 埋点审计工作树保留不动；下方生产记录和旧基线保留供追溯。

## 生产环境

- 正式域名：<https://aimcodes.com>
- 线上渲染器：<https://aimcodes.com/tools/social-renderer/>
- Netlify 项目：`aimcodes`
- Netlify Project ID：`b244d8b7-4cce-46de-b9b5-2b4f29e30392`
- 2026-09-03 关键词覆盖扩展：最近完整 14 天 GSC 达到 527 次点击、22,430 次展示、CTR 2.35%，较前 14 天分别增长 454.7%、201.5% 与 84.0%（相对）。依据已出现但尚无独立落地页的 Tracker、Double Cross、Plus 查询簇，新增 60 个几何不同的原创准星与 3 个五语集合；构建基线更新为 548 条源数据、540 种可见样式、396 个可索引详情、3,065 个路由、2,290 个主 Sitemap URL。完整记录见 `docs/SEO_DATA_REVIEW_2026-09-03.md`。
- 2026-09-02 GA4 + GSC 数据优化：最近完整 14 天 GSC 为 494 次点击、21,626 次展示、CTR 2.28%，较前 14 天分别增长 495.2%、233.9% 与 78.2%；GA4 最近 28 个完整日的 Google Organic 为 614 个会话、69.1% 互动率。本轮只优化英语 Dot、英语首页、英语射击误差意图分工和日语作战板，并为实际修改的 locale/route 写入精确 Sitemap `lastmod`；Funny、Small、Pink、Movement Error、White 保持观察。数据与复查门槛见 `docs/SEO_DATA_REVIEW_2026-09-02.md`。
- 2026-08-27 Funny Crosshair 赢家集群第二轮扩充：结合 GSC 中 funny 查询的有效流量与 ChatGPT 检索引用复现结果，现有 Funny 集合新增 48 个几何不同、代码可解析的 AimCodes 原创准星，覆盖角色、街机、太空、符号、故障和派对六类主题；合集由 52 款扩至 100 款，五语种共新增 240 个可索引详情 URL。完整记录见 `docs/FUNNY_CROSSHAIR_EXPANSION_2026-08-27.md`。
- 2026-08-24 目录与加载体验优化通过 PR #51 发布：手机目录搜索框的实际触控高度提升至 44px，界面显示的 `/` 快捷键可直接聚焦搜索；结果数量使用可访问状态反馈；筛选按钮显示当前分类并支持 Escape 关闭和焦点返回；按需加载页面新增五语种可见提示，避免冷加载时被误认为空白页。本轮未改动准星、路由、Sitemap、分析事件和索引数量，发布基线仍为 440 条源数据、2,505 个本地化路由和 1,730 个 canonical Sitemap URL。
- 2026-08-23 Funny Crosshair 赢家集群扩充：依据站点所有者在 GSC 看到的 `funny crosshair valorant` 赢家查询，现有 Funny 集合新增 32 个几何不同、代码可解析的原创趣味准星，并补齐五语种名称、参数、适用场景与取舍说明；集合由 20 款扩至 52 款，五语种共新增 160 个可索引详情 URL。完整记录见 `docs/FUNNY_CROSSHAIR_EXPANSION_2026-08-23.md`。
- 2026-08-21 无畏契约地图战术板新增五语种 `/tools/valorant-playbook/` 入口：支持 13 张本地化地图、29 名特工与 116 个技能标记，允许放置攻守阵容、绘制路线、标记爆能器与危险点、导出战术图和复制可继续编辑的链接。方向型技能可旋转；治疗、复活、神经窃取等目标型技能不会伪装成范围效果；同一阵营限制为五名且不能重复选择同一特工。地图与特工素材均保存在站内，第三方来源及许可证记录在 `third_party/icarus/`。
- 2026-08-19 职业选手资料库通过 PR #45 发布：新增五语种 `/pro-players/` 入口与首页选手推荐，为 Aspas、Sacy、Saadhak、mwzera、Cortezia、Sato、Tteuw 7 位已有可靠准星来源的选手补充站内真实头像、人物简介、战队、位置与代表成绩；职业准星详情继续以地图试用和复制代码为首要操作，选手资料作为补充。所有外设核对、未来购买入口与分佣规划仅保留在内部数据和文档中，不向 C 端展示。发布构建基线为 2,340 个本地化路由、1,565 个主 Sitemap URL、1,280 个准星 URL和 1,405 个图片 Sitemap 页面。
- 2026-08-17 日语本地化已通过 PR #40 发布到生产提交 `4a3a2b3`：新增 `/ja/` 固定目录、设备语言跳转、完整 UI、408 个准星名称与说明、25 个合集、22 个指南、4 个真实工具及信任页面；日语页面使用日本玩家常用的“クロスヘア・おすすめ・コード・プロ・ドット・コピー・設定・インポート”等搜索表达，而不是逐字翻译英语模板。线上验收确认日语首页、合集、工具及旧英语入口均为 HTTP 200，日语设备请求从根路径 302 到 `/ja/`，三份 Sitemap 正常返回；构建基线更新为 5 种语言、2,335 个本地化路由、1,560 个主 Sitemap URL、1,280 个准星详情 URL；详情见 `docs/JAPANESE_LOCALIZATION_2026-08-17.md`。
- 2026-08-17 Catalog Scale Phase 3：在不改变既有 308 条记录及图片的前提下，12 个原创形态家族精确新增 100 个可解析、外观不同的准星；全部具备四语种名称、参数说明、优缺点、Collection 内链、独立图片和 OG 图，并进入详情 Sitemap。构建基线更新为 408 条源数据、400 种可见样式、256 个可索引详情、1,868 个本地化路由和 1,248 个主 Sitemap URL；详情见 `docs/CATALOG_SCALE_PHASE_3_2026-08-17.md`。
- 2026-08-17 GSC 点击率优化：基于 2026-08-03 至 2026-08-14 的 60 次点击、4,658 次展示，优化英语首页、移动误差、圆形准星、导入报错和 Sato 五个已有 URL；不新增 URL、不继续开放 `noindex`，并保护 Small、Pink、Green、One-Tap 与葡语 Dot 赢家页面。数据与观察指标见 `docs/SEO_DATA_REVIEW_2026-08-17.md`。
- 2026-08-17 SEO 内容扩张：依据 Google Trends 最近 90 天的全球趋势和现有主题缺口，新增 Funny、白色、红色、细、粗、中心点、带轮廓、无轮廓、开放中心与闭合中心 10 个集合，以及导出、分享、重置、多配置、自定义颜色、轮廓、中心点、内外线、粗细与间隙 10 个指南；四语种新增 80 个 canonical URL，详情见 `docs/SEO_CONTENT_EXPANSION_2026-08-17.md`。
- 2026-08-15 GA4 + GSC 联合优化：指南页快速结论新增“试现成代码”和“打开工具”入口，四语种同步；英语 Best 页面和四语种颜色指南按现有查询意图调整标题、摘要与内容承接，不新增 URL，也不继续开放剩余 `noindex` 详情。数据口径与观察指标见 `docs/SEO_DATA_REVIEW_2026-08-15.md`。
- 2026-08-12 社媒发布流水线：新增 Instagram、TikTok、YouTube、Facebook 的 Buffer 草稿生成与校验，默认禁止排期和公开发布；账号映射、素材 URL、草稿包与台账只保存在 Git 忽略的 `output/social-publishing/`。
- 2026-08-13 社媒素材质量门：四语种发布视频写入 AimCodes 原创合成背景音乐与时间轴同步的等待/开始/点击/出分反馈音；可复现素材种子会轮换开场、成绩、准星、封面、CTA、发布文案与音乐配置。每条素材必须同时具备 1080 × 1920 PNG 封面；跨平台 MP4 音轨、时长、视频轨与封面尺寸检查失败时，草稿流水线会直接阻止继续。
- 2026-08-16 每日社媒自动化扩量：GitHub Actions 每天北京时间 01:30 为 TikTok、Instagram、YouTube 各生成 3 条、合计 9 条不同英文素材；三轮发布时间为 08:10–08:50、18:10–18:50、23:10–23:50。视频与封面上传 Cloudflare R2，AIHubMix 负责玩家口吻文案与五帧画面检查，硬性检查或 90 分质量门未通过时不写入 Buffer。GitHub Artifact 仅保留 7 天轻量报告，不再重复存储媒体文件；月度成本假设与升级阈值见 `docs/SOCIAL_AUTOMATION_COST.md`。
- 2026-08-16 首次正式自动排期已经完成：Instagram、YouTube 与 TikTok 素材分别以 98、98、100 分通过检查并进入 Buffer；已新增文案发布字段检查，阻止技术准星 ID、素材 Seed 与自动化术语进入平台正文。
- 2026-08-17 社媒任务可靠性修复已通过 PR #42 发布到生产提交 `c6307d5`：定位到视觉模型在“画面事实一致”的同时返回 85 分失败，且旧流程会因此中断后续 Instagram、YouTube 与其他时段。新流程保持 90 分门槛，新增独立复核、每时段最多 3 次重新生成、九个时段隔离执行、失败报告和三平台各 3 条的最终严格配额检查；R2 Manifest 继续阻止重跑产生重复帖子。正式工作流 #32008397022 已验证 TikTok、Instagram、YouTube 均为 3/3，共 9 条、全部 100 分进入 Buffer；部分时段在第 2–3 次尝试通过，证明质量重试与跨频道隔离生效。
- 2026-08-17 AI 视觉质检二次收紧：明确封面允许提前展示最终成绩，五张视频抽检帧是跨时间点采样而非连续帧，避免把正常的 Round 1 → Round 3 跳转误判为缺帧；同时拒绝 `282/100` 等越界评分，继续保留 90 分门槛与真实画面缺陷拦截。
- 2026-08-12 第二批目录索引与职业候选管线：开放 50 个既有高质量详情，索引总数提升至 150；职业候选只保存研究线索并强制等待一手来源，生产提交 `06eebb6`、PR #25。
- 2026-08-12 首批玩家来源职业配置：新增 Sacy、Saadhak、mwzera、Cortezia、Sato、Tteuw，并把 Aspas 更新为玩家频道指令中的配置；所有记录均保存直播命令或命令链接文档快照，普通目录保持外观去重。
- 2026-08-12 页面加载与玩家文案修复：准星详情不再展示“代码已检查/检查日期”，生成器移除检查式提示；正常加载时隐藏静态 SEO 兜底，避免进入语言首页时闪现整页链接，生产提交 `2d01a4f`、PR #22。
- 2026-08-12 P0 搜索增长发布：英语高展示页与葡语小圆点集合完成搜索意图优化，内部验收流量支持浏览器级持久排除；生产提交 `2b8eaf7`、PR #20。
- 2026-08-11 最近一次产品代码生产发布：目录架构统一，对应生产提交 `9dbfdf1`、PR #18。
- 当前架构效率版本把索引详情、集合关系、图片和 Sitemap 统一到 `src/data/catalogManifest.js`，并将 `App.jsx` 的目录视图模型和主要页面区域拆分为独立 Hook/组件。
- Netlify 已绑定 GitHub `The-AlexLiu/aimcodes`，生产分支为 `main`，构建命令为 `pnpm build`，发布目录为 `dist`。

## GitHub

- 主仓库：<https://github.com/The-AlexLiu/aimcodes>
- 当前生产基线分支：`main`
- 最近产品代码生产提交：`c6307d5 fix: harden daily social publishing (#42)`
- 最近产品代码发布 PR：<https://github.com/The-AlexLiu/aimcodes/pull/42>
- P0 搜索增长发布 PR：<https://github.com/The-AlexLiu/aimcodes/pull/20>
- 渲染器仓库：<https://github.com/The-AlexLiu/AimCodes-Social-Creative-Renderer>
- 渲染器最近提交：`d2eef82 新增社媒视频配套封面`
- 渲染器草稿 PR：<https://github.com/The-AlexLiu/AimCodes-Social-Creative-Renderer/pull/1>

## 当前产品基线

- 5 种语言；
- 548 条准星源数据，去重后 540 种可见样式；职业选手同款允许共享外观但保留独立档案；
- 3 张地图预览；
- 3 轮反应测试；
- 9 个反应段位；
- 51 个 GA4 验证事件；付费漏斗覆盖真实曝光、方案点击、偏好页曝光、邮箱错误、手机 CTA 跳转、免费目录退出、结账加载/退出、浏览器完成、交付确认与首次复制代码，并包含反应测试引导的曝光、点击与关闭；成功分享统一进入 `share`，Playbook 图片导出单独进入 `playbook_export`；
- 准星详情可一键分享当前语言、地图和颜色；接收方打开后直接还原预览并可复制最终代码；
- 站内交互来源统一使用 `interaction_source`，标准 `source` 只用于对外链接的渠道归因；
- 3,065 个生成 HTML 路由；
- 2,290 个 sitemap canonical URL；
- 396 个可索引准星详情，另有 152 个可访问但保持 `noindex,follow` 的目录详情；
- 396 张索引准星独立预览图、396 张对应 OG 图和 28 张集合页 OG 图；
- 独立准星 Sitemap 覆盖 1,980 个五语种准星详情 URL；
- 图片 Sitemap 覆盖 2,120 个五语种集合/详情页，共声明 4,100 个图片引用；
- 社媒视频、方形图和配套封面生成工具。

## 图片 SEO 基线

- `pnpm build` 会先从真实准星代码和现有地图素材确定性生成图片，不依赖手工导出或外部图片服务；
- 独立准星图位于 `public/images/crosshairs/`，尺寸为 1080 × 1080 WebP；
- 页面分享图位于 `public/images/og/crosshairs/` 与 `public/images/og/collections/`，尺寸为 1200 × 630 JPG；
- 准星详情页和集合页使用独立 OG 图片、图片替代文本、宽高属性和 `ImageObject` 结构化数据；
- 构建产物包含 `sitemap-images.xml`，并由 `robots.txt` 同时声明网页 Sitemap 与图片 Sitemap；
- `pnpm validate:images` 会检查文件数量、格式、尺寸、页面元数据、图片 Sitemap 覆盖率和 robots 声明。

## 已发布 SEO 基线

- 5 类四语种 SEO 主题集合页；
- 新增四语种准星参数说明和准星颜色指南；
- 导入页已扩充导出、观战复制、常见报错和 FAQ；
- 可索引高价值准星详情由 8 个增加到 16 个；
- 生产构建生成 308 个本地化 HTML 路由；
- sitemap 由 48 个 canonical URL 增加到 112 个；
- 已推送 GitHub、合并到 `main` 并发布 Netlify；四语种代表页面、robots、sitemap、canonical 和 JSON-LD 已在线验证。
- GitHub PR 自动生成 Netlify Deploy Preview；合并 `main` 后自动发布生产环境。

## SEO Knowledge Base Phase 1

- 新增 10 个集合搜索意图：圆形、粉色、青色、绿色、极简、瞄头、新手、单点、Vandal 与 Phantom；
- 新增 10 个指南搜索意图：复制、代码排错、点状/圆形制作、移动误差、射击误差、误差对比、静态/动态、点状/十字与准星预瞄；
- 新增 4 个真实可用工具：生成器、代码解析器、预览器与对比器；
- 24 个英语搜索意图同步生成四语种 canonical，共新增 96 个可索引 URL；
- 25 个待补职业选手页因缺少可验证代码、来源和日期而未发布；
- 完整 100 URL 状态见 `docs/SEO_EXPANSION_REPORT_2026-08-10.md`。

## SEO Knowledge Base Phase 2

- 新增 10 个集合搜索意图：Funny、白色、红色、细、粗、中心点、带轮廓、无轮廓、开放中心与闭合中心；
- 新增 10 个指南搜索意图：导出、分享、重置、多配置、自定义颜色、轮廓、中心点、内外线、粗细与间隙；
- 20 个英语搜索意图同步生成四语种 canonical，共新增 80 个可索引 URL；
- 集合从 15 个增加至 25 个，每个新集合承接 20–24 个真实可用准星；指南总数从 12 个增加至 22 个；
- 首页主脚本通过按需加载保持在 338.8 KB raw / 109.9 KB gzip，新增内容没有挤入首屏主包；
- 完整选题依据、URL 和数据筛选规则见 `docs/SEO_CONTENT_EXPANSION_2026-08-17.md`。

## 开发效率基线

- `pnpm task:context` 输出本次变更 Scope、风险等级和推荐检查；
- `check:quick`、`check:data`、`check:seo` 与 `check:release` 提供四档验证；
- `pnpm validate:manifest` 统一检查完整目录、288 个索引记录和 25 个集合之间的关系；
- `pnpm validate:verified-pros` 交叉检查玩家频道来源快照与正式职业配置，阻止二手候选自动发布；
- 检查报告位于 `.aimcodes-reports/current/`，只在本地和 CI 使用，不提交 Git；
- 图片生成使用内容 Hash，缓存命中只跳过重新渲染，不跳过最终图片验证；
- `automation/skills/aimcodes-maintainer/` 是 Codex Skill 的仓库内单一来源；Cursor 使用相同脚本；
- 计划、差异、QA、发布和线上结果始终需要 GPT/Cursor 审核。

## Catalog Scale Phase 1

- 新增 240 条原创有效代码，分布在 Micro Gap、Tap Dot、Compact Cross、Open Cross、Tracker、Twin Line、Pinpoint、Outer Mark、Tall Axis、Wide Axis、Burst Ring 与 Guard Frame 12 个家族；
- 不冒充职业选手代码，不通过同一形状换颜色凑数量；
- 目录首屏显示 48 项，用户可继续加载；搜索、分类、排序和随机选择仍使用全部 300 种可见造型；
- 每个家族先开放 7 个详情索引，共新增 84 个可索引准星详情；剩余页面保留 `noindex,follow`；
- 现有集合页承接新增详情，并让索引详情只推荐其他可索引详情，控制爬虫进入低价值路径；
- `sitemap-crosshairs.xml` 单独管理 400 个四语种准星详情 URL，主 Sitemap 继续汇总全部 544 个规范 URL。

## Catalog Scale Phase 2

- 在不新增重复代码的前提下，从原有 202 个 `noindex,follow` 详情中开放 50 个具有完整四语种说明、独立图片并被集合页承接的代表造型；
- 第二批原创家族仍维持 150 个索引详情护栏，本轮额外加入 6 个具备玩家控制来源的职业详情，总计 156 个；剩余 152 个详情继续保持 `noindex,follow`；
- 每个原创家族开放 11 个代表，Micro Gap 与 Tap Dot 各开放 12 个；职业详情使用独立来源快照与职业集合入口，不占用原创家族配额；
- 主 Sitemap 增至 768 个 URL，准星 Sitemap 增至 624 个 URL；图片 Sitemap 增至 684 个页面和 1,308 个图片引用；
- 职业选手采集管线发现 121 条公开候选，其中 105 条能被 AimCodes 解析，16 条进入异常清单；二手候选仍不自动发布；当前仅 7 条具有玩家控制来源的记录进入正式目录，其中 6 条为新增索引详情，Aspas 为既有详情更新。
- PR #25 的 GitHub `product-data`、`build-and-seo` 与 Netlify Deploy Preview 均通过；生产 Netlify 已确认构建提交 `06eebb6`。
- 上一生产版本已确认英/中代表详情、独立图片、OG 图和 robots 返回 200；本轮发布后需重新实测 768 / 624 / 684 页面与 1,308 个图片引用。

## Catalog Scale Phase 3

- 在原有 12 个原创家族中新增 100 个几何不同的有效代码：Micro Gap、Tap Dot、Compact Cross、Open Cross 各新增 9 个，其余 8 个家族各新增 8 个；
- 生成器采用“先完整复现原 240 个，再追加新候选”的两阶段策略，防止扩容改变旧 ID、代码、颜色或图片；
- 新增条目全部具备 EN / ES / PT-BR / ZH-CN 独立名称、实际参数摘要、适用场景和取舍说明，不使用职业选手身份或未经验证的外部代码；
- 100 个新详情全部被至少一个现有 Collection 承接，并生成 100 张 1080 × 1080 WebP 和 100 张 1200 × 630 JPG；
- 可索引详情由 156 增至 256，主 Sitemap 增至 1,248 个 URL，准星 Sitemap 增至 1,024 个 URL，图片 Sitemap 增至 1,124 个页面和 2,148 个图片引用；
- 发布后应以 21–30 天为首轮观察窗口，按 GSC 的抓取、收录、展示、详情页长尾词和 Collection→详情点击表现决定下一批扩容，而不是继续按数量无条件开放。

## 已确认验证基线

2026-08-11 第一批目录本地复核已经确认：

- ESLint 通过；
- Vite 生产构建通过；
- 四语种词条验证通过；
- 多语种路由验证通过；
- 1,364 个生成路由和 544 个主 Sitemap URL 验证通过；
- 400 个独立准星 Sitemap URL 验证通过；
- 54,723 条生成页面站内链接验证通过，无断链；
- 100 张索引准星图、115 张必需 OG 图、460 个图片 Sitemap 页面和 860 个图片引用通过自动验证；
- 4 个新增工具的代码生成、解析、无效代码拒绝与数据库代码兼容验证通过；
- 网站公开联系入口统一为 `contact@aimcodes.com`，不暴露开发者 GitHub 地址；
- 线上 `/en/`、`/es/`、`/pt-br/`、`/zh-cn/` 和渲染器均返回 200；
- 根域语言识别仍由 Netlify 直接返回 302；正式语言页正常加载时不再显示静态 SEO 兜底，脚本禁用或长时间失败时仍可回退；
- 四语种准星详情已移除用户可见的检查标签和日期，中文 Aspas 详情在桌面与 390px 手机端无横向溢出、无控制台错误；
- 三份渲染器副本 SHA-1 相同：`361c61af9ab91f965939ef7f36b05033fe1bb04f`。
- 反应测试超过 2 秒会判定为本轮超时，不计入成绩并自动重开当前轮；真实浏览器验证进度仍为 `0 / 3`；
- 渲染器可实际导出英文 Bunny 准星的 MP4、封面 PNG 和方形 PNG，手机宽度下控制项可用；
- `pnpm audit --prod` 无已知漏洞，构建链中的 `nanoid` 已锁定到修复版本。
- PR #4 的 GitHub CI、Netlify Deploy Preview 和 `main` 自动生产部署均通过；线上构建包含 `interaction_source`，四语种入口、robots.txt、sitemap.xml 与 108 个 canonical URL 已复核。
- 本轮分享增长功能已通过桌面端、390px 手机端、五语种准星详情、地图与颜色还原、语言切换保参和反应挑战结果页的真实浏览器验收；自动检查覆盖 26 个 GA4 事件和五语种分享链接。2026-08-23 进一步统一为“先选分享方式”的可访问面板；2026-08-24 修复微信好友选择不可用：微信内置浏览器不再展示系统分享按钮，改为右上角发送引导和复制链接兜底；中文普通手机端保留系统分享，并补充“复制链接，发到微信”。微信兜底成功在 GA4 `share.method` 中记为 `wechat_link_copy`。
- AdSense 准备分支已通过 ESLint、全量产品验证、生产构建、SEO/路由验证和新增 `validate:adsense`；真实浏览器在 1440px 桌面与 390px 手机宽度下无横向溢出，四语种信任页、页脚入口、robots 和广告禁用标记均符合预期。

## 当前已知问题

1. 渲染器有三份副本，尚未实现单一源自动同步。
2. GA4 已创建事件范围自定义维度 `interaction_source`、`shared_entry`（2026-08-12）以及 `content_type`、`method`（2026-08-21）；均自创建时起采集，不回填历史数据，通常需等待约 24 小时进入标准报表。正式站支持用 `?analytics_optout=1` 将当前内部测试浏览器永久排除，访问 `?analytics_optin=1` 可恢复。
3. Funny 赢家集群新增 48 个详情后应观察 14–28 天的抓取、收录、展示、复制和分享；未验证信号前不继续无条件扩充该集群，也不顺带开放剩余 152 个详情索引。
4. AdSense 已验证站点所有权。构建从根域 `ads.txt` 生成静态账号元标记，不加载广告脚本。文件抓取状态会变化，须在后台单独核对。参见 [AdSense 复审清单](ADSENSE_SUBMISSION.md)。
5. 联系入口已统一为域名邮箱 `contact@aimcodes.com`；邮箱实际收件与回复流程需由站点所有者持续维护。
6. 职业候选库仍以二手公开来源为研究入口；只有 `data_raw/verified-pro-crosshair-sources.json` 中具备玩家频道控制证据的记录可以发布，候选日期不得描述为 AimCodes 已核验日期。
7. 每日社媒任务依赖 Buffer、AIHubMix 和 R2 凭据；凭据只在 GitHub Secrets 中维护。任一凭据到期或平台撤销授权时，对应时段会失败但其他平台继续处理，最终配额检查会报警并保留 Actions 报告，不会降级为未检查发布。

## GSC 赢家集群优化（2026-08-12）

- 英语 Small 页已从泛“小准星”说明升级为 small / tiny / smallest 统一搜索任务，补充可见度判断、尺寸选择与相关 FAQ；URL、canonical 和索引状态保持不变。
- 英语 Dot 页明确“纯中心点”与“微型十字替代方案”的边界，避免与 Small 页完全重叠。
- Circle 集合负责直接预览和复制现成代码；How to Make Circle 教程负责自行调整参数，二者互相链接但不争抢同一任务。
- Dot、Small、One-Tap、Circle 在四语种页面均新增相关合集入口，且相同链接已经写入预生成 HTML，搜索引擎无需等待客户端脚本即可抓取。
- 葡语 Dot 页面继续保留 `mira ponto` / `mira pontinho` 表达，并新增到 Small、One-Tap 与 Circle 集合的下一步入口。
- 自动发布门槛复核通过：1,388 个生成路由、768 个主 Sitemap URL、624 个准星 Sitemap URL、60,553 条内部链接、684 个图片 Sitemap 页面均无异常；桌面与 390px 手机端无横向溢出、无控制台错误。

## 推荐后续顺序

1. 按复审清单核对生产内容和审核状态，审核中不重复请求。
2. GSC 已存在 `sitemap.xml`、`sitemap-crosshairs.xml` 与 `sitemap-images.xml` 提交记录；当前构建包含 1,537、1,077 与 1,236 个页面，发布后检查抓取与 canonical。
3. 观察 Tracker、Double Cross、Plus 三个新集合 7/14/28 天的查询、展示、排名和复制；Funny 新增六类主题继续完成 14–28 天观察，未验证信号前不继续无条件扩充。
4. 通过 AdSense 审核后再核实 Google 认证 CMP 和少量手动广告位。禁止在反应测试与复制按钮附近投放。

## 猎枭英雄页（2026-10-20）

新增五语猎枭技能与蓝色双层刻线主题准星页面，复用共享完整交互；四技能官方视频/图标、RECKONING动画与已逐图核验的近景。五语均noindex,follow、自canonical、无hreflang、不进Sitemap；目录及索引数量保持。来源、裁切、验证与本次发布记录见 `docs/SOVA_RELEASE_2026-10-20.md`。用户已授权本页完成后直接发布；不延伸到下一英雄。

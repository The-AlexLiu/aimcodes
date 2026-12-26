# AimCodes AdSense 复审与上线清单

更新于 2026-12-26

## 核查范围

分别检查网站所有权、网站审批、`ads.txt` 状态和实际展示。前三项以 AdSense「网站」列表和详情为准。复审前重点检查原创工具、内容来源、相似页面和移动端操作。完整检查通过不能预测 Google 的审核结果。

- 首页、具备对比模块的集合和详情页可直接比较两个配置在同一中心区域的占用。具备同系列配置的详情优先选择形状参数变动最少的已收录候选，列出影响画面的参数差异。五语「关于」说明 1 倍预览的算法、示例、局限和勘误入口。
- 检查脚本加载失败时的第一屏。首页和详情需有准星、可选择的真实代码、说明及可用链接，不依赖脚本显示主要内容。
- 目录保留全部 548 个来源记录和 540 个外观。推荐与图片资源沿用原有的 396 个配置，独立索引范围为 269 个配置。只调整搜索入口，禁止对审核人员和普通访客返回不同内容。
- 对自动生成的相似变体，以 2026-09-14 至 12-13 的搜索和落地页表现为依据，保留已有搜索点击、重要展示、互动、关键事件或编辑推荐的配置。其余 127 个变体的 508 个原索引页改为 `noindex,follow`，保留各自 canonical 和分享路径，移出主站、详情及图片站点地图。该策略只解决重复入口，不保证通过广告审核。
- 单个配置详情、工具、测试、信任页和所有不索引的页面都不展示广告。HTML 的资格标记不加载广告。

## 审核前的实用性检查

- 以普通访客身份关闭脚本，打开任一语言的集合，展开准星代码并跳转详情。检查工具页的使用说明和准星库退路。模拟模块加载失败后，正文仍应可读，重试可恢复操作。
- 在可见性页固定一个形状，轮换 Ascent、Haven、Bind。每图三处的色值来自地图原图 10×10 像素的通道均值。按照 [W3C 亮度对比公式](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html#dfn-contrast-ratio) 比较纯色，不能据此推断游戏内命中或无障碍达标。还原原色后，复制结果必须匹配原代码。
- 在 320px 和常见手机宽度检查指南、短横点、圆点与粉色试配。确认 HEX 为六位纯色值，整码可以解析。验证同层描边不覆盖另一条线的颜色。核对五语页脚、联系方式、浏览器端统计偏好及禁用存储时的反馈。
- 若后台提示内容价值不足，应比较具体页面的独立任务和可交付的结果。不能用补写相同问答、添加验证代码、切换广告开关或只更新日期代替实际改进。详情页是否继续索引单独评估，不按某一天没有点击直接删除。

## 核对授权文件和网站所有权

- `public/ads.txt` 是当前唯一的卖方记录。构建时从中取出发布商 ID，生成静态 `google-adsense-account` 元标记。它只用于所有权验证，不发送广告请求，也不能刷新后台的 `ads.txt` 状态。变更记录时须与 AdSense 提供的完整代码逐字核对。
- 发现「未找到」时，检查 HTTPS 根域的 `/ads.txt` 是否直接返回 200、纯文本和正确记录。另测 HTTP 和 www 的重定向、`robots.txt`、Cloudflare 历史响应码与防火墙事件。Search Console 的实际网址测试可验证抓取内容，但不能代表 AdSense 抓取结果。无需请求将该文件编入搜索索引。
- 如果网站详情提供「检查是否更新」，确认文件无误后使用一次。记录检查时间与后台回读结果。「最后更新时间」指审批状态变动，不能用来推算文件抓取时间。

## 发布与复审

1. 运行 `pnpm check:auto` 和 `pnpm check:release`。其中 `pnpm validate:adsense` 会校验五语信任页面、广告范围、授权文件格式、测量示例和全部准星的计算结果。
2. 检查手机和桌面布局、键盘操作、关闭脚本时的内容、换色和切换地图后的复制。验证现有搜索入口以及保留在目录中的新 noindex 页面。
3. PR 检查及 Cloudflare 预览通过再合并。正式站 `/build-meta.json` 的 commit 要与合并版本一致，复查五语页面的账号元标记、robots、站点地图、资源、联系入口和 `ads.txt`。浏览器验收用 `?qa=1`。
4. 到 AdSense → 网站 → aimcodes.com 核对提示，确认已处理问题后申请审核。回读审核状态并记录日期。处于审核中时不重复申请，不删除再添加站点。
5. 按相同时间窗检查搜索点击、索引覆盖、落地页互动与复制。新变体须有独立内容和需求证据才考虑恢复搜索入口。若发布导致功能或索引异常，回退相应 PR 后重建并复核以上项目。

## 获得广告资格后

1. 核对隐私说明和认证 CMP 的地区、语言与发布状态。单独确认正式广告上线范围，保留现有 `ads.txt`。
2. 优先评估教程正文、集合说明和首页指南后的少量手动广告位。始终远离复制、导入、分享、随机选择和反应测试操作。避免遮挡内容或诱导点击。
3. 分开核实审核状态、广告请求、展示和预估收入。不得通过点击自己的广告验收。

## 官方依据

- [准备好网站内容和用户体验](https://support.google.com/adsense/answer/10015918?hl=zh-Hans)
- [确保网站已准备好使用 AdSense](https://support.google.com/adsense/answer/7299563?hl=zh-Hans)
- [AdSense 资格与原创内容](https://support.google.com/adsense/answer/9724?hl=en)
- [Google 发布商政策](https://support.google.com/publisherpolicies/answer/10502938?hl=en)
- [低价值或无发布商内容页面](https://support.google.com/publisherpolicies/answer/11112688?hl=en)
- [广告展示位置与误触](https://support.google.com/adsense/answer/1346295?hl=en)
- [Google 认证 CMP 要求](https://support.google.com/adsense/answer/13554116?hl=en)
- [关联网站与验证方式](https://support.google.com/adsense/answer/7584263?hl=zh-Hans)
- [`ads.txt` 指南](https://support.google.com/adsense/answer/12171612?hl=zh-Hans)
- [排查抓取问题](https://support.google.com/adsense/answer/7679060?hl=zh-Hans)
- [查看 AdSense 网站状态](https://support.google.com/adsense/answer/12170222?hl=zh-Hans)

# 搜索查找接入 / Searching integration — 2026-11-10

## 范围与来源

从干净的 `5146a7af` 开始，只接入用户已选的 A「双人协作搜索」。新增 `IllustrationScene scene="searching"`，默认暂停、不循环，沿用播放、暂停、重播、慢放、可见性与减弱动效接口。已接受的挥手、两款行走、阅读、消息和现有 SVG 场景均保持原素材与时序。

原作是 Abdul Latif 的 [Seo specialists work on high-quality organic search traffic](https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2)，1000 × 656、60 fps、完整 301 帧，原时长约 5.017 秒。许可为 [Lottie Simple License](https://lottiefiles.com/page/license)，不是 CC。完整原档、可编辑 JSON、来源、下载地址、哈希、双语署名与随包第三方声明均保留。矢量、动作、层级与颜色逐项沿用原作，无位图、表达式、字体或外部资源。

正式播放每轮 3 秒，采用已有 ±15% 单周期非线性时间映射；慢放为 12 秒。调速保持完整区间，循环首尾速度连续，不修改人体关节。海报从首帧生成，保持原生横向比例；补充海报生成器的宽高参数，避免横向插画在非正方形容器中出现双重留白。旧海报保持原字节。

官网逐项提供包装后的组件示例、作者来源和播放控件。双语指南、API、更新日志和生成语料同步新增 `searching`。本轮没有新增运行时或依赖。

## 实际画面与交互

[正式速度](../../images/illustration-scenes/searching/normal.mp4)、[¼ 速度](../../images/illustration-scenes/searching/quarter.mp4)、[十轮循环](../../images/illustration-scenes/searching/ten-loops.mp4)、[16 个关键姿态](../../images/illustration-scenes/searching/poses.png)及四张主题／视口截图随库保存，校验值见同目录 `SHA256SUMS`。与候选审阅页的原速 5.017 秒区分，这组预览使用正式的 3 秒时间映射。

三段正式预览均在浏览器完整播放至结束，时长分别为 3/12/30 秒，解码帧数为 180/720/1800；恢复后的 4390 页面也确认新示例可播放至完成，并提供独立代码。

实际渲染保留站立男士的小幅躯干、头部与手势响应，坐姿女性持续操作；背景搜索栏、图表和放大镜沿用原作。没有重编人体动作或以接触误差作机械淘汰。检查完整及轻量渲染器的 64 个采样帧，搜索场景像素差为零；四个原生素材共 256 帧对照均无差异。新海报重生成检查通过。

58 项浏览器检查全部首过，覆盖现有三个人物、五个场景、390/1440px、浅深主题、播放／暂停／重播、完成、慢放、循环关闭、多实例隔离、离屏恢复、实时减弱动效、失败回退与重播恢复。搜索另有实际十轮播放和浅深色方形／横竖容器首帧边界对照。3 项插画路由布局检查通过。

本机 Chromium 的 3.2 秒真实时钟采样记录 190 个有效帧间隔：中位数 16.6ms，P95 18.1ms；冷实例就绪观测 98ms，包含自动化轮询。搜索 JSON 按需加载 351,399 字节。这是本地观察，不是性能保证；详见[原始记录](illustration-searching-performance-2026-11-10.json)。

## 验证与范围限制

- 聚焦 Vitest 8 文件、84 项通过；双语文档一致性另有 4 项通过。`typecheck`、`typecheck:tests`、库构建、文档构建、lint、原档确定性与海报／渲染保真检查均退出 0。
- `docs:llm:generate --built-dir <frozen-build> --output <scratch>` 从实际文档构建抓取 130 路由 × 两语言；生成结果同步到规范语料。`docs:llm:check --built-dir <frozen-build>` 退出 0，260 页无漂移。
- `docs:readme:screenshots:check` 退出 0，8 页面 × 两主题无漂移，不需要更新 PNG。
- 实际 tarball 安装后的 ESM/CJS、SSR、按需资源、许可、样式与字体检查共 22 项通过。三个模板均在独立目录安装该 tarball、类型检查、构建并通过 portable-package 浏览器检查。
- 包为 27,387,634 字节、650 文件，相比上阶段增加 405,621 字节（约 1.50%）。现有全部包体预算通过。

安装包与模板检查使用未改变的现有依赖锁，限定 `--frozen-lockfile --offline --trust-lockfile`，并核对安装未改锁文件。这些结果覆盖离线包消费能力，**不覆盖在线供应链重新验证**。正常在线路径本轮另行重试：181 个包安装完成后仍不退出，600 秒后被终止，退出 1。根因仍未查明，继续作为独立尾项保留；没有修改仓库安装策略。复现与限制另见[候选审阅审计](illustration-searching-candidates-2026-11-10.md)。

任务路径规划器将新素材视为未知输入，并因组件／示例关联选中了 341 个单测文件、63 个浏览器规范及全站路由。未执行这份过宽计划；以上聚焦检查覆盖本轮公共接口、插画页面、包资源与三个实际消费者。没有全仓通过声明。任务文件清单和命令日志保存在本地 scratch，未纳入提交。

现有 4390 本地预览服务已退出；恢复为本轮构建产物的独立静态服务。该服务恢复不改变组件实现或验证结果。

## English

Starting from clean commit `5146a7af`, this stage integrates only the selected two-person search illustration as `IllustrationScene scene="searching"`. It preserves the complete Abdul Latif original, its vector artwork, motion, palette and draw order under Lottie Simple License. There are no bitmap assets, expressions, fonts or external dependencies. Editable originals, hashes and bilingual attribution ship in the repository; full third-party terms accompany the package.

The complete 301-frame, 60 fps composition plays in 3 seconds using the existing single-period ±15% timing curve; quarter speed lasts 12 seconds. A native-aspect poster and landscape fitting regression protect static-to-animated continuity. Existing approved illustration sources and timing remain unchanged. The website includes a ready-to-use component-tag example and source attribution for the new scene.

Normal, quarter-speed, ten-loop and pose previews use the production timing. Full and light renderers match at 64 sampled frames per native asset, 256 samples total. All 58 illustration browser cases and three selected-route layout cases pass without retries, including both themes, mobile/desktop, rectangular fitting, failures, visibility, live reduced motion and ten actual cycles. The focused unit suites pass 84 tests and bilingual parity adds four. Library/docs builds, source/test types, lint, source checks, screenshot determinism and package budgets pass.

The installed tarball passes 22 ESM/CJS, SSR, lazy-resource and packaging checks. All three independently copied templates pass installation, types, build and browser acceptance. Frozen offline installation uses the existing lockfile with `--trust-lockfile`; online supply-chain revalidation is explicitly excluded. Its separate normal-path retry installs all packages but hangs before exit and times out after 600 seconds. This unresolved tail is not reported as passed.

The tarball totals 27,387,634 bytes, up 405,621 bytes (1.50%). Local frame intervals have a 16.6ms median and 18.1ms P95; cold readiness was observed at 98ms including polling. These are observations rather than benchmark guarantees. The broad automatic planner is replaced with focused equivalents for the actual contracts; no whole-repository success is claimed. Corpus generation and the read-only determinism check pass for all 260 pages. All three production videos play to completion at 3/12/30 seconds (180/720/1800 decoded frames). The previous local preview process had exited; its restored service also plays the new example to completion and includes the standalone code.

## 在线验证补记 / Online verification follow-up

同日后续验证已补齐普通在线路径，三个独立模板的安装、类型、构建与浏览器检查均通过，脚本退出 0。先前限时重试存在字符串 timeout 参数问题，已在诊断调用中纠正。详细原因、默认参数复查和范围见后续记录。[在线消费者验证](illustration-online-consumers-2026-11-10.md)

Later verification on the same date completed the normal online path for all three isolated templates, including installation, types, builds and browser checks, with script exit 0. The previous bounded diagnostic had passed its timeout as a string and the invocation is now corrected. The follow-up records the cause, default-options recheck and scope. [Online consumer verification](illustration-online-consumers-2026-11-10.md)

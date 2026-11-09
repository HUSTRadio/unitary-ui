# 全身人物挥手替换

起点为 `02dbeaa1`，工作区干净。用户排除 Akshay V Prabhu 的黄色上衣人物后，要求继续寻找与存留人物画风接近的挥手原作。本轮检查七个新的公开源文件，并制作两项完整动态对照。用户选择 A，即 Suhayra Sarwar 的蓝紫外套全身男士。

## 候选结果

| 原作 | 检查结论 |
| --- | --- |
| Guy waving · Suhayra Sarwar | 用户选定。全身、普通比例、蓝紫外套和深色长裤，保留交叉腿站姿与小幅挥手。[原作](https://lottiefiles.com/free-animation/guy-waving-y3EuqSvqix) |
| Female Character Waving · Agung Setya Nugraha | 已提供动态对照。抬臂、手腕、头部和身体响应较丰富，采用圆形半身构图。[原作](https://lottiefiles.com/free-animation/female-character-waving-oYgMNzLvAh) |
| Character Waving · Christian MH | 排除。原画声明来自 Prakasit Khuansuwan 的 Vecteezy 素材。原画许可限制源文件再分发，不能仅依赖动画页面的 Simple License 标签完成本库接入。源码另有六处表达式。[动画来源](https://lottiefiles.com/free-animation/character-waving-9DE8aXknpu)、[原画来源](https://www.vecteezy.com/vector-art/2920504-handsome-man-constructor-in-flat-style-parts-of-body-legs-and-arms-face-emotions-haircuts-and-hands-gestures-vector-cartoon-man-character)、[原画许可](https://www.vecteezy.com/licensing-agreement) |
| Waving girl · Konstantin Suvorov | 排除。半身贴纸构图及头身风格与现有全身人物差异较大。[原作](https://lottiefiles.com/free-animation/waving-girl-fuwbz0VJyB) |
| Customer Service Man Waving · Jeba Fariha | 排除。人物与手机维修道具绑定，挥手幅度小。[原作](https://lottiefiles.com/free-animation/customer-service-man-waving-mobile-phone-repair-hRQt7nt1Ec) |
| Hi · Vishal Supali | 排除。半身浏览器构图，含一项位图，主要变化集中在头部。[原作](https://lottiefiles.com/free-animation/hi-Y82rV1zDeI) |
| Welcome Animation · Mahendra Bhunwal | 排除。机器人形象，与本轮人物方向不符。[原作](https://lottiefiles.com/free-animation/welcome-animation-iq9P4zDNkx) |

两项动态对照均提供原速、四分之一速度、十轮循环、关键姿态及现有阅读和消息人物参考。浏览器在 390/1440px 检查页面、参考图片和横向溢出，并实际播放六段视频至结束。Suhayra 原速视频为 129 帧、60fps、2.15 秒，视频端点向上取整。生产组件按原始帧区间播放约 2.135 秒。

## 接入

- 继续使用 `IllustrationCharacter action="wave"`。公开 Props 和 Ref 保持现有接口，各项示例继续提供独立的公共组件标签。
- 原作归档及提取 JSON 保留原始字节，生产 JSON 保留原作结构、画布、部件、关节、配色与绘制顺序。源码为纯矢量，无表达式、位图、文字或外部字体。
- 动作覆盖原始完整区间 `[0, 64.0000026067734)`，帧率为 `29.9700012207031`，默认原速约 `2.1354688021354695` 秒。保留原作举手站姿，单次播放保持末帧，循环重复完整动作。该原速选择由本次实现确定。
- 挥手复用现有完整原作时间线描述，采用零幅度时间映射。行走仍读取其分段标记。`IllustrationScene` 的公开场景范围保持 analytics、security、message、reading。
- 海报取实际首帧。完整和生产轻量播放器各 64 个实际采样帧逐像素一致，海报确定性校验通过。原作与播放数据哈希记录于 `src/vendor/illustration/characters/manifest.json`。
- 资源适用 Lottie Simple License FL 9.13.21。双语指南、官网、CREDITS 和第三方声明同步更新。早期 Raihan 源工程继续作为 CC BY 4.0 研究档案保留署名。

## 验证

聚焦运行时、组件、来源、场景与文档契约共 75 项通过。库和真实文档构建、测试 TypeScript、lint、原稿及海报确定性检查通过。实际安装包的 20 项 ESM/CJS、SSR、水合、按需加载与许可检查通过，确认包内提供 wave-scene.json，并移除旧 wave-vector.json 的生产依赖。

53 项组件浏览器用例通过，覆盖三个人物、四类场景、逐项代码复制、正常与四分之一速度、十轮循环、暂停、重播、循环关闭、加载失败、离屏、减弱动效、主题、390/1440px，以及方形和横竖矩形的静态回退。插画路由的三项布局检查通过。四张挥手卡片截图来自本次实际组件渲染，随原速、慢放、十轮循环与关键姿态一同记录在 images/illustration-characters/，SHA256SUMS 记录各媒体字节。

完整 260 页双语 LLM 语料由冻结的真实文档构建生成，并通过完整确定性检查。README 八页、两主题共 16 张截图只读复查通过。

实际 tarball 为 26,982,013 字节，相比起点 27,108,830 字节减少 126,817 字节。wave-scene.json 为 48,105 字节。真实时钟观测冷启动 67ms，2.2 秒内取得 132 个有效帧间隔，中位数 16.6ms、P95 为 18ms。环境与观察范围记录在 illustration-wave-performance-2026-11-09.json。

三个独立模板的首次安装在 npm 镜像处遭遇 fsevents 元数据 TLS 失败，进程由既有超时机制结束，退出 1。环境变量形式的 registry 覆盖未生效，随后明确指定官方 registry，并使用仓库声明的 pnpm 11.20.0 重试，仍遇到元数据 ECONNRESET。离线安装能够复用全部包字节，但在线供应链策略的后台元数据请求仍使进程等待。

最终通过临时验证脚本使用 pnpm 11.20.0 的 `--offline --frozen-lockfile --trust-lockfile`。根 package.json 与 pnpm-lock.yaml 相对起点没有变更，消费者锁仍由既有脚本从该根锁裁剪生成，绑定新 tarball 的 SHA-512。包文件、安装后内容、冻结锁未变、类型、构建和浏览器检查均保留执行。dashboard、docs、homepage 三个独立消费者通过，使用相同 libraryIntegrity。临时脚本仅增加安装参数与日志输出，仓库验证脚本和包管理配置保留原有行为。该选项跳过在线供应链元数据策略复查，本次验证范围据此限定。[pnpm 安装选项](https://pnpm.io/cli/install#--trust-lockfile)

日志保留在 `.scratch/illustration-wave-search-2026-11-09/`，包含首次失败、各次重试及最终 templates-frozen 日志。在线供应链元数据复查仍受网络故障影响。

精确路径校验规划因公共运行时、文档壳层和新资源路径触发全量回退。本轮采用上述聚焦命令覆盖实际变更契约，包含 run-locked-script.mjs 的构建、类型、lint、语料与截图入口，以及既有 Playwright、原稿渲染和安装包检查脚本。全仓单元、全站浏览器和独立官网全矩阵不属于本轮覆盖范围。

## English

The user declined the previous yellow-shirt character and selected Suhayra Sarwar’s Guy waving from a second review. Seven public originals were inspected. The selected greeting preserves the complete vector original, crossed-leg stance, palette and approximately 2.135-second authored timing. It uses the existing IllustrationCharacter action="wave" interface, matching first-frame poster and shared local playback lifecycle. Full and light renderers match at 64 sampled frames.

The original and derivatives retain Lottie Simple License. Credits and notices distinguish this current greeting from the earlier Raihan CC BY 4.0 research archive. The comparison page was checked at 390/1440px and all six preview videos played through to completion.

All 75 focused unit/documentation checks, 53 component browser cases, three layout checks, 20 installed-package checks, full corpus determinism and 16 README screenshot rechecks passed. The package is 26,982,013 bytes, decreasing by 126,817 bytes. Real-clock sampling observed 16.6ms median and 18ms P95 frame intervals.

The three independent template consumers passed using pnpm 11.20.0 with offline frozen installation and --trust-lockfile after mirror TLS and official-registry metadata failures. Their locks derive from the unchanged root lock and bind the new package SHA-512. Package integrity, installed contents, unchanged lock, types, builds and browser checks remained enabled. This scope excludes the online supply-chain metadata policy refresh, which remains affected by the network failure. Repository verification scripts and package-manager configuration retain their existing behavior.

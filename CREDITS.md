# CREDITS

简体中文主版本；英文替代版本见 [`CREDITS.en.md`](./CREDITS.en.md)。

本仓库的实现参考并受益于以下项目与设计系统。按影响力排序。

## 1. Vercel Geist 设计系统

- 站点：<https://vercel.com/geist>
- 性质：**设计规范参考**（非代码派生）。本框架的 token 体系、排版、经典平面材质、组件行为、Best Practices 与 Web Interface Guidelines 以其官方文档为基准；全局模糊与玻璃材质为本项目扩展。
- 参考范围：整体视觉语言、颜色/排版/材质 token 角色、组件 API 形态与交互/无障碍约定。
- 唯一基础参考调色盘：**Vercel Geist Colors**。基础色阶的证据快照是 `docs/geist-markdown-refs/foundations/colors.md`，运行时 owner 是 `src/styles/index.css`。
- `--uni-*` 是语义映射层，不是第二套调色盘；Apple HIG 提供布局、行为和无障碍原则，也为材质层级提供参考，不提供额外调色盘。用户强制 override 必须具名来源、理由和作用域。

## 2. Apple Human Interface Guidelines

- 站点：<https://developer.apple.com/design/human-interface-guidelines/>
- 性质：**平台规范参考**。Phone 组件的 iOS 状态栏布局、Safari chrome 形态与安全区语义，以及材质的层级、上下文和可读性原则，以其公开文档描述为参照。
- 参考范围：仅公开文档描述；**未复制或打包任何 Apple 官方图标、Product Bezels 或营销素材**，状态栏/Safari 图标均为独立绘制的通用几何图形。

## 3. react-mockframe

- 仓库：<https://github.com/mbdev3/react-mockframe>
- 作者：Mohammed Banani
- 许可：MIT（完整声明见 `THIRD_PARTY_NOTICES.md`）
- 使用范围：npm 依赖，提供 iPhone 17 设备外框（CSS + React 组件）、七种机身颜色、横屏、`hideNotch` 与模块化 iPhone CSS。

## 4. Marvel devices.css

- 仓库：<https://github.com/marvelapp/devices.css>
- 版权：© 2014 Marvelapp（MIT）
- 关系：react-mockframe 的设备样式自其改编（indirect derivation），随 react-mockframe 的 MIT 声明一并保留署名。

## 5. telephone

- 仓库：<https://github.com/sneas/telephone>
- 作者：Dimah Snisarenko
- 许可：MIT（完整声明见 `THIRD_PARTY_NOTICES.md`）
- 参考范围：状态栏结构与比例的实现思路；未安装其依赖、未复制整块设备 SVG，也未采用其固定 `9:41` 时间实现。

## 6. liquidframe

- 仓库：<https://github.com/CVERInc/liquidframe>
- 版权：CVERInc / liquidframe contributors（MIT）
- 参考范围：Safari 三种 chrome 布局（compact/bottom/top）与安全区 inset 的组织方式；未安装依赖、未复制完整外框。其原脚本无网址修改 API，本项目改为声明式 React prop。

## 7. JetBrains Maple Mono

- 来源：JetBrains Maple Mono（JetBrains Mono + Maple Mono 融合，含 Nerd Font 图标）
- 许可：OFL-1.1（SIL Open Font License v1.1）
- 站点：<https://github.com/JetBrains/JetBrainsMono> / <https://github.com/subframe7536/Maple-font>
- 使用范围：本框架自托管**分级子集**（latin / GB2312 一级 / GB2312 二级，三字重 9 个 woff2），unicode-range 按需加载。完整字体文件未打包，仅裁剪约 71-99% 体积用于代码/终端场景。OFL 许可允许修改、子集化与再分发，完整许可原文随 npm 包提供为 [`OFL-1.1.txt`](./OFL-1.1.txt)。

## 8. OPPO Sans 4.0

- 来源：OPPO Sans 4.0（OPPO 官方品牌字体）
- 许可：免费商用（官方条款「免费商用，不提供下载渠道」）
- 公开来源状态：此前引用的 OPPO 品牌字体页面现已失效，当前没有可复现的官方公开下载/许可页。
- 使用范围：本框架自托管**分级子集**（~0.9MB/1.6MB，显著裁剪），**不含完整字体文件**。这 3 个子集仍随 npm 包提供；现有「免费商用」表述不足以单独构成对子集化和再次分发的完整授权链，二次发布者须自行完成法务核验。

## 9. HarmonyOS Sans

- 来源：HarmonyOS Sans（华为鸿蒙系统字体，含 SC 简体 / TC 繁体变量字体）
- 许可：HarmonyOS Font License（免费商用，可修改、子集化、再分发）
- 官方资源页：<https://developer.huawei.com/consumer/en/design/resource>
- 使用范围：本框架自托管 SC/TC 可变字体（woff2-variations）与分级子集，作为 `data-font-tier="hmos"` 档位的兜底字体。3 个子集随 npm 包提供；当前官方资源页提供字体下载，但未提供可固定到本仓库的许可原文和对子集再次分发的完整证据，二次发布者须自行完成法务核验。

## 10. Tremor Raw

- 仓库：<https://github.com/tremorlabs/tremor>
- 版权：© Tremor contributors（Apache-2.0，完整声明见 `THIRD_PARTY_NOTICES.md`）
- 参考范围：图表组件族（`src/components/ui/charts/`）以 Tremor Raw v1.0.0 源码为基线，按其官方推荐的源码复制方式内置；本地适配仅限类名 token 化、字体系统对齐与图标/工具替换，交互与数据契约保持上游一致。

## 11. recharts

- 仓库：<https://github.com/recharts/recharts>
- 版权：© 2016-2024 Recharts Group（MIT，完整声明见 `THIRD_PARTY_NOTICES.md`）
- 参考范围：npm 运行时依赖，作为内置图表组件的渲染底层；本仓库未修改其源码。

## 12. Material Symbols Rounded

- 来源：[Google Material Design Icons](https://github.com/google/material-design-icons/tree/master/variablefont)
- 许可：Apache-2.0；完整许可原文及修改说明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- 使用范围：使用 fonttools 从上游可变字体提取四个修饰键字形，以 `material-symbols-rounded-keycaps.woff2` 自托管，用于 KeyboardInput / Kbd；修改后的子集随 npm 包分发。

## 代码主题颜色参考 / Code theme color references

- 来源：[VS Code Light+/Dark+](https://github.com/microsoft/vscode/tree/main/extensions/theme-defaults/themes)、[Monokai](https://github.com/microsoft/vscode/blob/main/extensions/theme-monokai/themes/monokai-color-theme.json)、[Solarized](https://ethanschoonover.com/solarized/)。
- 理由：按用户要求提供独立于 UI 色盘的公认代码主题。仅将公开色值适配到 Prism 语法角色，不复制完整编辑器主题规则或实现代码。
- 作用域：显式应用的行内代码与代码块容器及其 CSS 导出。UI 基础色阶仍由项目既有色盘提供；品牌蓝来自 Unitary logo。

## 材质演示风景照片

- 作品：*View of lake in forest*（Alpsee，巴伐利亚），摄影：mirobo。
- 来源与许可记录：[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:View_of_lake_in_forest.jpg)。
- 许可：[CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)，独立于仓库的 MIT 许可。
- 使用范围：材质文档的演示背景，原图 4288×2704，仅随文档站打包；文件与校验记录见 [素材声明](docs/site/src/assets/materials-alpsee.LICENSE.md)。

## Glass 材质视觉参考

当前 CSS Glass 的视觉参考为 [whu.sb](https://www.whu.sb/) / [ClosedWHU/Luotopia](https://github.com/ClosedWHU/Luotopia/tree/b734870ae8ebdfd0e4649eaad7484858b6b3485b)，研究版本为 `b734870ae8ebdfd0e4649eaad7484858b6b3485b`。本项目仅研究其背景模糊、半透明填充、方向高光、细边及克制交互的渲染机制，并以自身配色、尺寸和圆角独立实现；未复制或分发其源码、素材，也未新增第三方运行时依赖。

历史参考：[shuding/liquid-glass](https://github.com/shuding/liquid-glass)（MIT）、[rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react)（MIT）、[Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass)（Apache-2.0）、[heyarny/oc_liquid_glass](https://github.com/heyarny/oc_liquid_glass)（MIT）。这些项目曾用于已弃用的 Glass 透镜方案设计研究；旧 SVG 折射与位移实现已移除，当前 CSS Glass 不再采用该方案。本项目未打包上述项目的源码片段、运行时库或演示资产。

## 人物动画

### 当前挥手 · Suhayra Sarwar

[Guy waving](https://lottiefiles.com/free-animation/guy-waving-y3EuqSvqix) 由 **Suhayra Sarwar** 创作，采用 **Lottie Simple License（FL 9.13.21）**。Unitary UI contributors 于 2026 年提取公开 dotLottie 原稿，制作匹配海报并接入本地播放控制。人物原画、配色、交叉腿站姿、关节运动与完整循环均保留原作，按约 29.97fps 播放约 2.14 秒。原始归档、矢量 JSON 和哈希位于 src/vendor/illustration/characters/wave/，许可原文见该父目录 LICENSE.txt 及第三方声明。

### 早期 CC 动作研究档案

- 作品：[*Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!*](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/)
- 作者：**Raihan_DesignPX**。
- 许可：[Creative Commons Attribution 4.0 International（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/)，独立于本仓库的 MIT 许可；[完整许可条款](https://creativecommons.org/licenses/by/4.0/legalcode)。
- 使用范围为早期米色人物挥手与行走改编研究。`lottie-study/wave-vector.json`、旧行走与原始 20,532 字节 `expressive-character.riv` 作为研究档案保留原归属。
- 本地改编：Unitary UI contributors，2026。保留人物比例、曲线原画与配色，改编挥手和身体响应，通过真实矢量绘制操作烘焙为轮廓关键帧，保留裁剪、透明度和绘制顺序，并增加播放控制及静态回退。肩胯、前后腿遮挡、足部接触和连续步态起停改编属于保留的旧行走研究。
- 配色作用域：`IllustrationCharacter` 保留各动作作者的原配色。此选择仅作用于该动画内容，UI 基础色盘继续使用现有 token。
- HiTu 静态原画仍独立来自 [ant-design/HiTu](https://github.com/ant-design/HiTu/tree/92119663fb5e551ccab5d0b46532c0a3317e0cc8)，采用 MIT 许可。人物动画的来源记录见 [SOURCE.md](src/vendor/hitu/characters/SOURCE.md)；第三方许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

### 当前行走 — Haider Irshad

- 作品为 **Character Walk Using Rubber hose**，作者为 **Haider Irshad**。[原作页面](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS)
- 使用 **Lottie Simple License（FL 9.13.21）**。资源及衍生资源保持该条款，许可允许商用、修改和分发，并限制收集或汇编素材以复制或开发同类竞争服务。完整条款见随包 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 与制作源 [LICENSE.txt](src/vendor/hitu/characters/haider-walk/LICENSE.txt)。[官方许可](https://lottiefiles.com/page/license)
- `IllustrationCharacter action="walk"` 加载 `haider-walk/walk-sequence.json`，以完整原作预合成保持人物、路径、动作、配色和绘制顺序。原始 `walk-native.json` 为 114,965 字节、25fps、30 帧，每轮 1.2 秒；衍生时间线只添加透明度过渡。`poster.png` 取原作第 4 帧，保持 613×1080 比例。资源及衍生物继续适用 Simple License。
- 本地工作为 Unitary UI contributors，2026，包含居中等比适配、播放控制、静态回退和各 0.16 秒的淡入淡出。循环保持连续步态；结束淡出，不添加站姿或身体起停动作。可编辑源为原始及衍生矢量 JSON，原始 AE 工程尚未取得。[源记录](src/vendor/hitu/characters/haider-walk/SOURCE.md)

### 真人动作研究参考

- [West Virginia University — Normal Gait](https://anatomyresources.hsc.wvu.edu/nm_deficits/lower_limb.html)：Neurobiology & Anatomy Department，视频片尾©2007；用于观察真人承重、经过和脚部接触关系，不作为CC动画素材，不分发原片或抽帧。
- [Ketut Subiyanto — A Man Greeting and Waving His Hand](https://www.pexels.com/video/a-man-greeting-and-waving-his-hand-4586958/)：Pexels License，用于观察真人抬手、掌面、注视和表情配合；未将视频或抽帧纳入本库。
- [NMu11er — HandWaveExample](https://commons.wikimedia.org/wiki/File:HandWaveExample.webm)：CC BY-SA 4.0，2022-09-29，自制真人视频；本次仅本地观察，未随包分发。
- 这些参考用于[真人动作复审](docs/audits/human-motion-reference-review-2026-10-26.md)，历史研究的观察范围与当前原作的验收分别记录。


### 动作源文件与 Lottie 生产资源

- 可编辑 RML / REV、骨骼与约束位于 [expressive-study](src/vendor/hitu/characters/expressive-study/SOURCE.md)，对应 Raihan_DesignPX 的早期改编研究。官方 Rive 导出仍保留原字节及 `watermarked` 状态。
- [lottie-study](src/vendor/hitu/characters/lottie-study/SOURCE.md) 为 Raihan_DesignPX 作品的格式改编，包含早期挥手、行走 JSON 与 dotLottie v2 归档。署名为 **Raihan_DesignPX / Unitary UI contributors，CC BY 4.0**。当前行走使用上节 Haider 原作及其 Simple License，归档继续保留在制作源目录。
- Raihan 的本地矢量烘焙保留真实轮廓与遮挡。原 Rive 文件继续按原始字节和导出状态存档，当前生产资源通过 Lottie 直接播放矢量动作。
- 播放运行时 [lottie-web 5.13.0](https://github.com/airbnb/lottie-web) 使用 MIT 许可，完整版权声明随包提供；Rive 2.45.0 仅保留为离线制作开发依赖。[转换审计](docs/audits/lottie-character-conversion-2026-10-28.md) 区分转换一致性和动作自然度，后者仍需要实际观看审阅。

### CC 原作候选审阅（2026-10-29）

- [Walk Cycle — animatedom](https://rive.app/marketplace/9779-18650-walk-cycle/)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。历史文档研究包含原作挥手、行走、十轮循环的离线录制、慢放和关键姿态图，动作、人物比例与配色均取自原作。该素材保留为历史研究资源，不暗示原作者认可本项目。预览与来源记录见[候选审计](docs/audits/cc-character-candidate-review-2026-10-29.md)。
- 首批其余七项及追加五项仅作筛选，来源、作者与排除原因列于历史候选审计；没有随包分发其动画或原画。LottieFiles 的免费许可不被当作 CC。
- 此节记录历史审阅。当前挥手采用上节 Suhayra Sarwar 原作，各动作的静态回退来自其实际参考帧。

## 插画扩充

新增 12 幅静态插画来自 ant-design/HiTu 的固定版本 `92119663fb5e551ccab5d0b46532c0a3317e0cc8`，继续使用 MIT。包括讲解、思考、电脑、盆栽、团队、日历、数据图表、云端、服务器、护盾、文档和灯泡。保留几何与绘制顺序，适配主题配色与独立引用 ID。[原稿及变更说明](src/vendor/hitu/library/SOURCE.md)

**Walking Man Character Animation** 由 **Poritos Roy** 创作，使用 **Lottie Simple License（FL 9.13.21）**，完整条款见 THIRD_PARTY_NOTICES.md，原稿及衍生物继续适用。Unitary UI contributors 于 2026 年加入整体淡入淡出、等比适配、静态回退和播放控制，保留 Poritos 人物原画，并按 Haider Irshad 的日常行走轨迹适配直立姿态、摆臂与交替落脚，补齐关节重叠轮廓。循环为 25fps、1.2 秒，两端整体淡入淡出各 0.16 秒。[人物原作](https://lottiefiles.com/free-animation/walking-man-character-animation-orpHAMNQNB) · [步态参考](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [来源与许可原文](src/vendor/hitu/characters/poritos-walk/SOURCE.md)

## 阅读学习 · Aniee

[reading book](https://lottiefiles.com/free-animation/reading-book-912aaJXfUf) 采用 Lottie Simple License FL 9.13.21。原作为约 29.97fps、6.006 秒，完整动作默认以 ±15% 单周期非线性调速播放 3 秒。Unitary UI contributors 于 2026 年提取公开 dotLottie 的矢量 JSON，制作匹配海报与预览。归档、源码与哈希记录于 src/vendor/illustration/characters/，完整许可位于该目录 LICENSE.txt 及第三方声明。

## Hitu 动态产品场景

数据分析与安全检查基于 ant-design/HiTu 固定版本 `92119663fb5e551ccab5d0b46532c0a3317e0cc8` 的 MIT 原画。Unitary UI contributors 于 2026 年拆分部件、适配主题并制作时间线及反馈标记。[原稿、哈希及修改记录](src/vendor/hitu/scenes/SOURCE.md)

## 消息送出 · Abdul Latif

- [Mail sent Animation](https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn) 采用 Lottie Simple License FL 9.13.21，完整条款位于第三方声明和 `src/vendor/illustration/characters/LICENSE.txt`。
- Unitary UI contributors 于 2026 年提取公开 dotLottie 的原始矢量 JSON，制作实际海报与原速、慢放、十轮循环预览。人物、信封、纸飞机及遮挡采用完整原作，默认从 6 秒调整为 3 秒，使用 ±15% 单周期非线性时间映射。原始归档、播放数据、海报和 SHA-256 记录于 `src/vendor/illustration/characters/`。

## 搜索查找候选审阅 · Abdul Latif

[Seo specialists work on high-quality organic search traffic](https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2) 与 [Search files with magnifying glass](https://lottiefiles.com/free-animation/search-files-with-magnifying-glass-fXUyEczlBc) 均由 Abdul Latif 创作，适用 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留完整原作并制作等比海报、关键姿态、原速、慢放和十轮循环视频，未改动作、配色或绘制顺序。用户选择前者进入后续接入，后者仅为未采用的研究对照。[审阅资源、出处与完整许可](images/illustration-candidates/searching/SOURCE.md)

## 搜索查找 · Abdul Latif

[Seo specialists work on high-quality organic search traffic](https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2) 使用 Lottie Simple License FL 9.13.21，完整条款见 src/vendor/illustration/characters/LICENSE.txt 和第三方声明。Unitary UI contributors 于 2026 年保留原作双人人物、1000×656 画布、配色、绘制顺序和完整 301 帧动作，制作原比例首帧海报并接入本地播放控制。原作为 60fps、约 5.017 秒，默认以 ±15% 单周期非线性调速播放 3 秒。原始归档、可编辑 JSON、播放数据及 SHA-256 见 src/vendor/illustration/characters/manifest.json。

## 任务完成与暂无结果候选审阅

Man with task list 由 Boltbite 创作，Checklist man 由 Tan Tran 创作，No Data Found 由 Mirza Arslan 创作，Search 由 Fernando Ron Pedrique 创作，四项均使用 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年制作等比海报、原速、四分之一速度和十轮循环视频，保留完整原作归档、动作、配色与绘制顺序。用户于 2026-11-10 选择继续寻找，四项保留为未采纳的审阅记录。[原作链接、区间、哈希与完整许可](images/illustration-candidates/status-scenes/SOURCE.md)

## 人物状态第二轮审阅

Character animation（Good job）由 Yaroslavna Akulina 创作，Thinking 由 Basheer Ahemad 创作，两项采用 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留原始归档、人物原画和关节动作，制作等比海报、原速与慢放预览，选取 Thinking 前 5 秒的疑惑查找段，并制作整幅画面淡入淡出的循环提案。两项均未采纳，用户要求后续人物画风更接近现有阅读、消息。[原作、分段、哈希与完整许可](images/illustration-candidates/status-scenes/round-2/SOURCE.md)

## 人物状态第三轮审阅 · Alibaba Groznaya

[high five](https://lottiefiles.com/free-animation/high-five-XsXTujfHuR) 由 Alibaba Groznaya 创作，采用 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留完整约 5.005 秒的双人办公与击掌动作，制作等比海报、原速、四分之一速度和十轮循环预览。原档中的 3 个 PNG 部件按原始字节嵌入审阅 JSON，动作、配色与绘制顺序保持原作。用户查看后选择继续寻找，G 保留为未采纳的研究记录。[原作归档、区间、哈希与完整许可](images/illustration-candidates/status-scenes/round-3/SOURCE.md)

## 人物状态第四轮审阅 · Md. Imam Hossain

[Business plan](https://lottiefiles.com/free-animation/business-plan-zHvKR0xWyF) 由 Md. Imam Hossain 创作，采用 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留完整 6 秒原作，制作等比海报、关键姿态、原速、四分之一速度和十轮循环预览。人物、清单勾选、末尾复位、配色和绘制顺序保留原作。用户未采纳，主要问题为巨型清单／屈膝构图及动作观感。[原档、区间、哈希与完整许可](images/illustration-candidates/status-scenes/round-4/SOURCE.md)

## 第六轮思考人物审阅 · Restful Designs 与 Kazi Habiba

Question mark with lady 由 Restful Designs 创作，Boy thinking 由 Kazi Habiba 创作，两项采用 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年制作完整原作的等比海报、姿态图、原速、四分之一速度和十轮循环视频，保留人物、动作、配色与绘制顺序。另用现有构建方法将原作三个表达式采样成数值时间线，作为轻量运行时接入研究；仍有稀疏边缘像素差异。用户未采纳两项，并要求后续画风参考 OPPO ColorOS 13 无国界插画。[原作、作者链接、采样记录及完整许可](images/illustration-candidates/status-scenes/round-6/SOURCE.md)

## 第七轮完整人物审阅 · Brian Karungani 与 Gergely Bakos

Success 由 Brian Karungani 创作，Waiting 由 Gergely Bakos 创作，两项公开页面标注 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留原始 dotLottie 与 JSON 字节，制作等比海报、姿态图、原速、四分之一速度和十轮循环预览。人物、关节动作、配色与绘制顺序沿用原作。用户于 2026-11-11 选择继续寻找，两项保留为未采纳记录。Waiting 的等待语义与四个循环表达式、Success 的末尾复位均在来源说明中记录。画风检索参考 OPPO ColorOS 13 官方插画图组。[原作、完整许可与制作说明](images/illustration-candidates/status-scenes/round-7/SOURCE.md)

## 第八轮疑惑人物审阅 · konstaner

Thoughtful guy 由 konstaner 创作，公开页面标注 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留原始 dotLottie 与 JSON 字节，制作膝上原构图的等比海报、姿态图、原速、四分之一速度和十轮循环视频。人物、动作、配色与绘制顺序沿用完整原作，用户于 2026-11-11 选择继续寻找，本项保留为未采纳研究记录。64 帧完整／轻量播放器实际渲染对照的变化像素为零。[作者原作、完整许可与制作说明](images/illustration-candidates/status-scenes/round-8/SOURCE.md)

## 第九轮清单与空结果人物审阅

Task Assigning 由 Vectors Market 发布，No data Found 由 Tharanga Dilshan 发布，两项公开页面标注 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留原始归档和 JSON 字节，制作等比海报、原速、慢放与十轮视频。清单选择第 0 至 100 帧的完整勾选段落并提供整体循环淡出复位提案。蓝衣女士使用 Canvas 目标的两字段遮罩适配，原 SVG 回看使用原始 JSON。原作人物、关节动作、配色与绘制顺序沿用源文件。用户于 2026-11-11 因画风或人物比例选择继续寻找，两项保留为未采纳记录。表达式采样与隐藏文字元数据问题保留为研究尾项。[作者、完整许可、区间与适配说明](images/illustration-candidates/status-scenes/round-9/SOURCE.md)

## 第十轮持镜人物审阅 · Antox

Empty State 由 Antox 创作，公开页面标注 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留原始归档／JSON 字节，制作完整四秒原作的等比海报、姿态图、原速、四分之一速度及十轮预览。海报取第 180 帧，人物、配色、关节动作与绘制顺序沿用原作；十轮重复包含部件入场的完整段落。用户于 2026-11-11 选择继续寻找，P 保留为未采纳记录，任务完成继续保留空缺。[作者、完整许可与筛选说明](images/illustration-candidates/status-scenes/round-10/SOURCE.md)

## 第十二轮寻找方向人物审阅 · Boltbite

Choosing a path 由 Boltbite 创作，公开页面标注 Lottie Simple License FL 9.13.21。Unitary UI contributors 于 2026 年保留完整原始归档／JSON 字节，制作等比海报、姿态图、原速、¼ 速及十轮预览。海报取第 120 帧，完整原作约 4.0167 秒，人物原画、动作、配色和绘制顺序沿用源文件。原作表达方向选择，作为暂无结果备选，用户于 2026-11-11 反馈颜色偏浅，现提供由 Unitary UI contributors 调整的加深配色版，共调整 17 色、60 个填色属性，原作与调整后矢量源和预览均可查阅。[作者、完整许可与来源说明](images/illustration-candidates/status-scenes/round-12/SOURCE.md)

用户已批准 Choosing a path 的加深配色版，现用于 `IllustrationScene scene="empty"`。Boltbite 原作适用 Lottie Simple License FL 9.13.21，Unitary UI contributors 调整 17 色并制作海报，保留完整动作与绘制顺序。

The approved deeper Choosing a path variant is used by `IllustrationScene scene="empty"`. Original artwork and motion by Boltbite under Lottie Simple License FL 9.13.21. Unitary UI contributors adjusted 17 colors and generated the matching poster, preserving the complete motion and paint order.

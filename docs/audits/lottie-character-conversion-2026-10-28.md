# CC 人物动画的 Lottie 接入

转换始于 2026-10-28；生产接入与验证记录更新于 2026-10-29。

`HituCharacter` 现在按需加载本地 Lottie JSON，以官方 `lottie-web` 5.13.0 的轻量 Canvas 版本播放。生产资源中没有 Rive 品牌片头，也不加载 Rive 播放器、WASM 或第三方 CDN。旧 `.riv` 保留原字节和 `watermarked` 标记。没有购买方案、发布社区作品或修改官方导出标记。

## 来源与转换决策

人物来自 **Raihan_DesignPX** 的 [Expressive Character Animation Showcase](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/)，使用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。Unitary UI contributors 在 2026 年制作的动作与格式改编也保留该署名与许可；详见 [CREDITS](../../CREDITS.md) 和[来源说明](../../src/vendor/hitu/characters/SOURCE.md)。HiTu 静态人物仍独立保留。

[LottieFiles 在线转换器](https://lottiefiles.com/tools/rive-to-lottie) 对两个源文件均报告成功，但结果没有人物 Bezier 轮廓：原始文件只剩 Body / Body Bone / Background，制作版也丢失人物。这些结果被拒绝，未进入组件。

本地导出器 `scripts/hitu/bake-cc-character-lottie.mjs` 用固定的 Rive 2.45.0 离线求值原生骨骼与约束，记录真实 Canvas 矢量绘制。它保留曲线、裁剪、透明度和绘制顺序，遇到不支持的图像、渐变、描边、混合、拓扑或绘制顺序变化会失败。它没有以火柴人运动、光栅帧或运行时关节脚本替代人物。路径缓存的内部接口仅存在于制作工具，受版本和接口检查保护；升级 Rive 后必须重新审阅。

可编辑骨骼源保留为 RML / REV。Lottie 是采样后的轮廓关键帧，不能当作可编辑骨骼工程。轻量播放器不启用表达式引擎。两个 JSON 按动作分别加载；双动画 `characters.lottie` 归档保留在制作源目录。

## 播放行为与成本

| 项目 | 当前值 |
| --- | --- |
| 挥手 | 91 / 60 秒完成，约 1.52 秒；含两次招手与回到站姿 |
| 单次行走 | 109 / 60 秒完成，约 1.82 秒 |
| 连续行走 | 起步 0–18 帧、双步 18–78 帧、停步 78–109 帧；循环不重复起停 |
| 四分之一速度 | 挥手约 6.07 秒、行走约 7.27 秒，不计暂停 |
| JSON 原始大小 | 挥手 857,096 字节；行走 1,900,342 字节 |
| JSON gzip | Node zlib 默认参数实测 174,341 / 392,821 字节；构建工具压缩估算可不同 |
| dotLottie 归档 | 557,367 字节，含两个动作；不是当前组件的请求格式 |

公开接口保持 `action`、`defaultPlay=false`、`loop=false`、`playbackRate`、回调及 ref 三个方法。暂停冻结当前姿态，重播从预备姿态开始；关闭行走循环后完成当前周期再停稳。单次完成只回调一次。离屏、页面隐藏、减弱动效、多实例隔离、卸载清理、固定配色和静态 PNG 回退由原组件生命周期继续管理。

生产画布以 DPR=1、512px 在本机 Chromium 同步绘制抽样：挥手 p95 约 0.9ms，行走约 0.7ms；这不是端到端帧率、移动设备性能或所有消费者的保证。JSON 比原始 `.riv` 大，收益是无需生产 Rive 播放器和 WASM；按动作延迟加载控制首次请求成本。

## 已观察的画面

- SVG Lottie 与原生 Rive 全部 234 帧逐帧对照：像素最大 RGB 通道差的平均值最高约 0.0128 / 255，差值超过 20 的像素最多 46 个。
- 实际生产轻量 Canvas 的 23 个关键帧，与原生 Canvas 直接像素对照：平均差最高约 0.00237 / 255，差值超过 20 的像素最多 2 个。直接读 Canvas 避免页面元素截图亚像素边界影响。
- 慢放素材实际渲染了 424 / 512 个分数帧，检查相邻四分之一帧确实插值；十轮行走素材包含起步、十个连续周期和停步。
- 官网 390px / 1440px、浅深主题、播放/冻结/重播/完成、十轮循环、离屏恢复、主题切换、实时减弱动效与加载失败回退，稳定复跑 6 项全部通过且无重试。第一次轻量入口加载触发 Vite 依赖预构建刷新，该轮不作为稳定证据。

预览：[挥手](../../images/hitu-characters/lottie-wave-normal.mp4)、[行走](../../images/hitu-characters/lottie-walk-normal.mp4)、[挥手慢放](../../images/hitu-characters/lottie-wave-quarter.mp4)、[行走慢放](../../images/hitu-characters/lottie-walk-quarter.mp4)、[十轮行走](../../images/hitu-characters/lottie-walk-ten-loops.mp4)。关键姿态与资源哈希见 [lottie-capture.json](../../images/hitu-characters/lottie-capture.json) 及同目录 PNG。

这些检查证明格式转换和播放行为；不把测试通过视为真人运动自然度验收，也不声称已达到所有支撑脚接触误差小于 1px 的目标。真人参考视频及提取帧没有分发。

## 验证范围

任务开始前保留了已有修改清单，当前任务只认领转换器、Lottie 资源、播放器适配、相关测试、双语文档、许可和新预览。精确路径 `verify --dry-run` 仍因公共依赖、未知媒体路径及 `.workbuddy` 历史归档误选 343 个单测文件、62 个浏览器文件及无关独立应用；采用现有聚焦命令覆盖实际影响范围，不声明全仓通过。

已通过：作者素材/确定性烘焙/dotLottie 归档/制作源/验证策略等 76 项检查，组件与适配器等 23 项检查，更新后的双语文档 11 项检查，源码与测试类型检查、聚焦 lint。最终安装包与消费者、语料及截图复核结果追加在下方。

`node scripts/test-packed-package.mjs` 的包内文件、原生 ESM/CJS、SSR、水合及 CJS 浏览器 11 项通过，独立文档消费者安装和构建通过，完整语料比较通过；后续全站浏览器扩展在导航 `/components/hitu-player` 时出现 `ERR_NETWORK_IO_SUSPENDED`，130 项通过、704 项未执行，因此该完整命令未通过。后续使用独立安装包的相关人物路由覆盖，不将此扩展失败当作组件通过或全站通过的证据。

## 最终复核

| 范围 | 新鲜证据 |
| --- | --- |
| 轻量入口与类型 | 适配器 10 项、双语文档 11 项通过；库、文档及测试 TypeScript 检查退出 0 |
| 源码官网 | 人物浏览器 6 项通过，无重试；浅深主题、390 / 1440px |
| 实际安装包 | 新 tarball 独立安装，包测试 11 项通过；独立文档消费者类型及构建通过，人物浏览器 6 项通过，无重试 |
| 消费者 | `node scripts/test-template-package.mjs` 退出 0；dashboard / docs / homepage 全部独立安装、类型、构建和 portable-package 浏览器通过 |
| 语料 | `pnpm run docs:llm:generate` 生成 124 路由 × 2 语言；`pnpm run docs:llm:check` 退出 0，无漂移 |
| 截图 | `pnpm run docs:readme:screenshots` 后只读复核退出 0，8 页 × 2 主题 |
| 包内容 | 含两份 JSON、ESM/CJS 入口、静态回退和双语 CC / MIT 声明；没有 `.riv`、WASM、REV、RML 或预览视频 |

轻量播放器在实际文档消费者中形成约 205.91KB / gzip 56.43KB 的延迟块（含适配器），首次播放才请求。最终 tarball 的 SHA-256 为 `5011e39fa8fa7ef1592c68a671c3471e96300ec7b1b82a08f0e2a0b632f628da`，包体约 26.77MB，包含项目原有字体等资源；这不是本次增量大小。三个模板与独立文档消费者使用相同 tarball 完整性标识。

聚焦安装包检查曾在 Windows 的托管预览进程退出阶段停留；确认用例已完成后终止该次检查自己的预览服务，驱动最终退出 0。另用已运行的同一安装包预览服务、关闭自动服务管理复跑人物 6 项，1.1 分钟完成，无重试，避免把退出阶段问题掩盖为通过。完整包命令的全站扩展失败记录仍保留。

未扩展执行网站、dev-shell 或全部组件的浏览器矩阵：这些独立应用的行为未改变，公共依赖与包边界已由安装包、文档消费者及三个模板覆盖。已有其他修改未纳入本次覆盖声明。没有提交或推送。

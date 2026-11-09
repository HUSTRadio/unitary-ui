# 消息送出替换

起点为 c02c5231，阅读学习已独立提交，工作区干净。第二轮对照中，用户仅采纳第三项 Abdul Latif 的消息送出。随后两项上传候选均被拒绝，上传替代仍未完成。

## 实现与来源

- `IllustrationScene scene="message"` 采用 Abdul Latif 的 [Mail sent Animation](https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn)，Lottie Simple License FL 9.13.21。完整原作为 30fps、180 帧、6 秒，纯矢量，无表达式、位图、文字或外部字体。
- 原始 dotLottie、归档内 JSON、匹配海报和 SHA-256 均纳入版本管理。轻量播放数据与原作结构一致，64 个实际渲染采样帧像素一致。
- 默认播放 3 秒，采用 ±15% 单周期非线性时间映射。这两个参数由本次实现选择。保留人物、信封、纸飞机及完整原作循环，单次完成后保持末帧。名称统一为消息送出。
- 移除旧 SVG 消息编排，消息复用现有本地按需加载、播放控制、可见性、减弱动效和静态回退。manifest 逐项记录作者，官网、双语指南、CREDITS 和第三方声明同步署名。

## 验证

- 53 项场景、运行时、来源及既有人物单元检查通过，21 项双语和文档契约检查通过。
- 17 项相关浏览器检查均首过，包含四类原生场景、三类 SVG 场景、原作媒体、暂停与完成、循环、浅深主题、390/1440px，以及消息加载失败与矩形回退。该路由全部布局视口检查通过。
- 22 项实际 tarball 的 ESM/CJS、SSR、水合、按需资源和许可检查通过。三个模板的完整安装包消费证据位于上一提交，模板均未使用 message；本次保持公开场景标识、props 和依赖契约。
- 文档和测试 TypeScript、库和文档构建、lint、原稿与海报确定性检查通过。既有 lint 警告单列于日志。
- tarball 为 27,437,670 字节，相比阅读阶段增加 91,218 字节，全部现有预算通过。真实时钟观测冷加载为 171ms，3.2 秒的 189 个帧间隔中位数和 P95 均为 16.7ms，包含并行验证活动。
- 正常速度、四分之一速度、十轮循环、关键姿态及两主题截图已由实际组件生成，原作视频单独保留。260 页双语语料由冻结的真实文档构建生成并做完整确定性检查。

精确路径 dry-run 因共享文档和媒体资源触发全套回退，本轮使用上述聚焦检查。README 首屏静态捕获区域未受影响。上传尚无获采纳的替代稿，作为明确未完成项记录。

## English

The user selected Abdul Latif’s Mail sent Animation from the second review. `scene="message"` now uses its complete 6-second vector original under Lottie Simple License. The implementation chooses 3-second playback with ±15% single-period nonlinear timing. Source bytes, authored paint order, all motion, local playback behavior and matching fallback are preserved. The old SVG message sequencing is removed.

All 74 focused unit/documentation checks, 17 related browser cases, route layout coverage and 22 installed-package checks passed. Source and light-renderer output match at all 64 sampled frames. Builds, TypeScript, lint, deterministic resources and existing package budgets passed. The package is 27,437,670 bytes, adding 91,218 bytes. Real-clock sampling observed 16.7ms median and P95 frame intervals. The preceding commit contains all three template-consumer checks. This change preserves scene identifiers, props and dependencies, and none of those templates uses message.

Actual rendered previews, theme captures and the full 260-page deterministic corpus accompany the change. Upload replacement remains unfinished after all reviewed upload candidates were declined.

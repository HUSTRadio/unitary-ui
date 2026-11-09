# 阅读学习动态插画

起点为 e047da1f，工作区干净。第一轮六项动态对照中，用户仅采纳 Aniee 的阅读学习。上传与消息的替换另行筛选。

## 接入

- 新增 `IllustrationScene scene="reading"`，保留约 6.006 秒原作的完整人体动作、绘制顺序与配色。原作含纯矢量，采用 Lottie Simple License FL 9.13.21。公开 dotLottie 归档、提取的原始 JSON、兼容 JSON、海报及哈希均保留。
- 默认完整播放 3 秒，采用 ±15% 的单周期非线性时间映射。这两个参数由本次实现选择。原始 29.9700012207031fps 与分数帧区间保持精度。
- 原生场景的时长与曲线从现有 manifest 读取，替代所有原生场景固定为 2 秒的内部假设。工作和讲解继续使用各自已有参数。
- 海报、原速与慢放、十轮循环和关键姿态来自实际渲染。原作与轻量播放器的 64 个采样帧像素一致。浅深主题及 390/1440px 截图已记录。

## 验证

- 聚焦单元检查 51 项、动效文档契约 13 项、双语与公开导出契约 8 项通过。公开导出检查补充了已有 `illustration-scene` 模块对应 `illustration` 页面这一归属。
- 52 项相关浏览器契约具有通过证据。首轮 48 项通过，四项原作媒体检查发现十轮视频的分数帧编码时长舍入差异。断言改为按 60fps 输出帧计算，四项复验均首过。原有人物的 36 项检查保留完整通过记录。
- 实际 tarball 安装后的 20 项 ESM/CJS、SSR、水合、按需加载、资源与许可检查通过。dashboard、docs、homepage 三个独立模板的类型、构建和浏览器检查通过。
- 文档与测试 TypeScript、库与文档构建、lint、源码确定性及海报保真检查均退出 0。lint 保留仓库既有警告。
- tarball 为 27,346,452 字节，相比前阶段 27,218,646 字节增加 127,806 字节。全部现有包体预算通过，Button-only 消费者的图表、插画与 Prism 诊断标记均为零。
- 单实例真实时钟采样 3.2 秒，192 个帧间隔的中位数为 16.7ms，P95 为 16.8ms。冷加载到 ready 观测为 128ms，包含自动化开销。数据与环境记录在同目录性能 JSON 中。

精确路径 dry-run 因共享文档元数据和新增资源选择全套回退，本轮采用上述聚焦等价检查。完整双语语料从冻结的真实文档构建生成，并执行 260 页确定性检查。README 顶部静态捕获区域未受新增下方场景影响。

## English

The user selected only Aniee’s reading original from the initial six candidates. Reading is integrated as `IllustrationScene scene="reading"` under Lottie Simple License, with the complete authored action, archived source bytes and matching poster. The implementation chooses 3-second playback with ±15% single-period nonlinear timing. Native scene timing now reads the existing manifest, preserving working and presenting presets.

All 72 focused unit/documentation checks passed. Browser evidence covers 52 related contracts, including 36 existing-character cases. Four media checks initially failed because a fractional source duration rounds up to complete 60fps encoded frames. Corrected duration calculations passed all four reruns. Twenty installed-package checks and all three independent template consumers passed. TypeScript, builds, lint, deterministic resources, poster fidelity and package budgets passed. The 27,346,452-byte package adds 127,806 bytes. A real-clock sample observed 16.7ms median and 16.8ms P95 frame intervals. These local measurements include concurrent verification activity.

Verification stayed focused after the planner selected broad fallbacks. The complete 260-page bilingual corpus is generated and checked from a frozen documentation build. Upload and message replacement are tracked separately.

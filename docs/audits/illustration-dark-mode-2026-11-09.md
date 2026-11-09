# 动态插画深色配色与讲解时长修正

起点为 85243e9b，工作区干净。

四类产品场景原先把纸张、物体表面、阴影和线条直接绑定到界面颜色，深色模式使这些材质的明暗关系颠倒。现在在父层解析现有主题 token，再在子层绑定材质颜色。纸张、云体和勾选保持亮面，信封内侧保持暗面，蓝色与橙色适度柔化。两层变量隔离避免同名自引用，主题切换由 CSS 即时响应。

讲解的完整 150 帧在 2 秒内播放，四分之一速度为 8 秒。源作品为 25fps、6 秒，运行时平均加速 3 倍，继续使用首尾速度连续、局部速度变化 ±12.5% 的周期映射。已同步展示时长、双语指南、署名、manifest、视频与关键姿态。

- 聚焦 Vitest 49 项通过，更新后的原作与播放比例检查另 3 项通过。文档和测试 TypeScript、构建及 lint 均退出 0。
- 两个场景浏览器规格覆盖 12 项契约，包括双主题与 390/1440px、材质颜色、暂停、重播、循环、离屏、减弱动效和失败回退。首批一个短动画像素轮询重试通过，随后将运动采样放在循环段进行，再验证单次完成。更新后的四个人物矩阵用例均首过。实时切换主题保持暂停帧的补充检查通过。
- 原速、慢放与十轮讲解预览由实际组件重新渲染，ffprobe 分别确认 2、8、20 秒。深色产品终态截图覆盖 390/1440px，讲解两主题截图均已更新。一次截图导航等待超时，单独补拍通过。媒体哈希重新生成。
- 冻结的真实文档构建生成 260 页，随后完整确定性检查无漂移并正常退出。
- 精确路径 dry-run 对共享指南、声明和新增媒体仍选择全套回退，采用上述聚焦检查。此次验证覆盖场景配色和内部时间参数。完整包与模板矩阵的前阶段记录另存于扩充审计。README 捕获顶部 900px，更新的场景位于后续区段。

命令记录位于本地 .scratch/illustration-dark-2026-11-09/。

## English

Four product scenes now use scene-local material colors derived from existing theme tokens. Paper, clouds and checks retain bright surfaces, envelope shadows stay dark, and blue and amber are softened. Parent token resolution precedes child bindings to avoid variable cycles. Live theme switching preserves a paused pose.

The complete presenting action now takes 2 seconds, or 8 seconds at quarter speed. Its original 150 frames at 25fps remain in the source. Runtime timing uses a mean speed of 3 with the existing ±12.5% periodic variation and matching endpoint velocity. Documentation, attribution, metadata, rendered previews and media hashes are synchronized.

Focused unit, type, build, lint and scene browser checks passed. The initial short-motion pixel poll required a retry, then passed all four native display cases after the fixture sampled motion while looping. One screenshot navigation was recaptured successfully. Media inspection confirmed 2/8/20-second normal, quarter-speed and ten-loop clips. The complete 260-page frozen-build corpus check passed. Verification remained scoped to these changes, with earlier package and template results recorded separately.

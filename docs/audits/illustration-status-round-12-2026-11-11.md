# 第十二轮寻找方向人物审阅

本轮从干净的 `e7e39d93` 开始，取得八份新原作，继续筛选普通成人比例、简化五官与平涂服装。新增 Q 为 Boltbite 的 Choosing a path，橙色衬衫、领带与深色长裤的全身人物站在路牌旁，头颈、手臂及手腕有小幅响应。原作表达方向选择，用于“暂无结果”的语义仍待用户选择。[完整对照](../../images/illustration-candidates/status-scenes/round-12/index.html)

完整原作为 241 帧、60fps、约 4.0167 秒。归档与提取 JSON 保留原始字节，位图、表达式、文字层和外部字体均为零。原速、四分之一速度和十轮完整原作约为 4.0167／16.0667／40.1667 秒，均以 512 × 512 居中等比呈现。海报取第 120 帧。路牌及问号的入场与淡出属于原作，人物原画、动作、配色和绘制顺序沿用作者时间线。[来源、完整许可和帧区间](../../images/illustration-candidates/status-scenes/round-12/SOURCE.md)

其余七项在造型或语义阶段筛除，包括位图卡通人物、颜文字、线描半身人物、局部碰杯手部及单色奖杯场景。八份原作均核对公开页面及 Lottie Simple License，提取原档、核对结构并查看多姿态实际画面。Shrug 分类公开一页另取得九个链接。“任务完成”继续保留空缺。[筛选记录](../../images/illustration-candidates/status-scenes/round-12/research.json)

## 验证记录

本阶段二十二个精确任务路径 dry-run 退出 0，因未知研究媒体路径回退选择 341 个单测文件、63 个浏览器规格及全站／包构建。该选择超出独立候选页契约，执行聚焦验证。

- `.scratch/illustration-status-round-13-2026-11-11/check-original-runtime.mjs` 退出 0。原始 JSON 在完整与 canvas-light 播放器的 64 帧实际渲染中，透明及浅深底合成的变化像素和最大通道差均为零。
- `.scratch/illustration-status-round-13-2026-11-11/check-review.mjs` 退出 0。八份公开许可／原档／提取 JSON 哈希通过。Q 的实际分发原档与 JSON 字节等于下载源，海报像素、源区间和时长公式通过。
- 同一检查实际完整播放原速、¼ 速和十轮至结束，时长为 4.016667／16.066667／40.166667 秒。390px／1440px 的卡片、海报、九个本地链接、无页面横向溢出、初始无 MP4 请求及父／子目录 47 个文件哈希通过，脚本错误为零。
- `node node_modules/vitest/vitest.mjs run tests/license-contract.test.ts` 退出 0，十项许可契约通过。
- 用户配色反馈后，`check-revision.mjs` 退出 0，再次核对修订状态、八份来源、原始字节、时长、两种视口、九个链接和 47 个哈希，十项许可契约再次通过。原作视频沿用本阶段完整播放证据。

已查看八份姿态图、Q 原速视频逐 0.2 秒实际帧以及两种视口页面。自然度与用途仍以用户视觉选择为准。用户回复“颜色浅了点”，本阶段结论更新为请求加深配色，接入尚待该项修订。独立审阅页面为浅色，渲染比较另覆盖浅深底合成。公共组件、依赖、包入口、模板和规范指南／语料输入无本阶段更改，全站类型检查、构建、包消费者、LLM 语料与 README 截图超出本阶段契约。

## English

The tree started clean at `e7e39d93`. Eight new originals were inspected. Q is Choosing a path by Boltbite, a full-body adult in an orange shirt, tie and dark trousers beside directional signs. The original includes restrained head/neck, arm and wrist responses. It expresses choosing a direction. Its use for empty search results remains a visual/semantic selection. Completion research remains open.

The complete original contains 241 frames at 60fps, approximately 4.0167 seconds. Raw archive/JSON bytes retain the source. Bitmap, expression, text-layer and external-font counts are zero. Proportional original-speed, quarter-speed and ten-loop previews last approximately 4.0167/16.0667/40.1667 seconds. The poster uses frame 120. Original sign/question entrance and fading remain. Seven other originals were excluded during visual/semantic screening. A public shrug category page yielded nine links.

The exact 22-path dry-run returned 0 with broad fallback for unknown media paths. Focused checks passed eight source-license/archive/JSON records, raw distributed bytes, poster/range/timing formulas, all three complete video playthroughs, both layouts, nine local links and 47 hashes. Full/light Canvas rendering matches over 64 frames, including light/dark composites. Ten license contracts passed. Pose sheets, 0.2-second rendered-video samples and both layout captures were inspected. The user requested deeper colors, so the outcome is a palette revision. Visual/semantic selection remains pending. Production and canonical corpus inputs have no changes in this research stage.

After the color feedback, revision state, eight source records, raw bytes, timings, both layouts, nine links and 47 hashes passed again. Ten license contracts passed again. Original video playthrough evidence is retained.

## 配色修订

从干净的 `1b0bdb9b` 继续处理“颜色浅了点”的反馈。人物、路牌、背景及植物共 17 色、60 个填色属性加深一档。加深版置于对照页首位，两版均提供可编辑矢量 JSON、海报、姿态图、原速、¼ 速与十轮视频。CREDITS 和来源说明记录原作者 Boltbite 及 Unitary UI contributors 的配色修改。[精确修改记录](../../images/illustration-candidates/status-scenes/round-12/palette-adjustment.json)

`check-palette.mjs` 退出 0，60 项修改均位于填色 RGB，复原这些颜色后完整数据与原始 JSON 一致。64 帧原版／加深版渲染的透明度差异为零，加深版完整／轻量 Canvas 的 RGBA 变化像素及最大通道差均为零。[实际渲染核对](../../images/illustration-candidates/status-scenes/round-12/palette-comparison.json)

本阶段十六个精确任务路径 dry-run 退出 0，未知研究媒体路径仍触发全量回退，继续采用独立对照页的聚焦验证。`check-palette-review.mjs` 退出 0，60 项 RGB 修改复原通过，七份原作源文件／媒体的原有哈希通过，海报实际发生颜色变化。两种视口的两张卡片、十一条本地链接、海报入口完整边界及初始无媒体请求通过。两版共六段视频均在浏览器播放至结束，时长为各自 4.016667／16.066667／40.166667 秒，脚本错误为零。父／子目录 55 个哈希通过。十项许可契约退出 0。已查看原作／加深版海报与两种视口的实际并排或上下对照截图。

配色待用户审阅。公共组件及规范指南／语料仍处于本阶段范围之外，沿用上阶段的范围判断。

The palette follow-up started clean at `1b0bdb9b`. Seventeen colors across 60 paint properties were deepened for the person, signs, background and plants. The revised variant appears first. Both variants include editable vector JSON, posters, poses and three playback modes. Credits identify Boltbite and the palette modifications by Unitary UI contributors. Restoring the 60 RGB changes reproduces the complete original data. Original/revised alpha and full/light revised RGBA match over 64 rendered frames.

The exact sixteen-path dry-run returned 0 with the same broad fallback. Focused checks passed RGB restoration, seven original source/media hashes, visibly changed poster colors, both layouts, eleven local links, complete poster boundaries and no initial media requests. All six videos played to completion at 4.016667/16.066667/40.166667 seconds per variant, with zero script errors. Fifty-five hashes and ten license contracts passed. Both posters and both layout captures were inspected. Palette selection remains pending.

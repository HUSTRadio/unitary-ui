# 第八轮疑惑人物审阅

本轮从干净的 `da4dcb7e` 开始，继续按用户指定的 ColorOS 13 人物方向筛选。检查八项新 Lottie 原作，另复查一项 Abdul Latif 的持奖杯人物，并查看 Tay Alon 的 UnDraw Scenes 公开目录。[来源与筛选结果](../../images/illustration-candidates/status-scenes/round-8/research.json)

进入「暂无结果」视觉选择的 M 为 konstaner 的 Thoughtful guy。完整原作为 238 帧、60fps、约 3.9667 秒，820 × 1476 画布，膝上构图。人物穿紫色外套、条纹内搭和黑色长裤，以托腮、眨眼、眉眼与小幅摆手表达疑惑。用户查看后选择继续寻找，M 保留为未采纳的研究记录。[作者、原档与制作说明](../../images/illustration-candidates/status-scenes/round-8/SOURCE.md)

原档采用 Lottie Simple License FL 9.13.21。位图、表达式、文字图层和外部字体均为零。完整与 canvas-light 播放器使用同一份原始 JSON，64 帧实际渲染在透明、浅底及深底合成中均为零变化像素。该结果覆盖播放兼容性，动作自然度与画风取舍继续由实际视觉选择决定。[对照记录](../../images/illustration-candidates/status-scenes/round-8/renderer-comparison.json)

复查的持奖杯人物在十二秒原作中有较长静止及数秒腾空保持，故筛除。其余检查包括大头耸肩表情、订单界面、头像分裂效果、404 图形，以及图表／靶心主导的场景。UnDraw Scenes 目录展示高级资源标记，其单件免费许可与公开源尚待核实。任务完成继续保留素材空缺。

## 验证记录

本阶段拥有独立审阅媒体、来源、双语署名、入口和审计，共 21 个任务文件。全部精确路径 dry-run 退出 0，未知媒体路径回退选择 341 个单测文件、63 个浏览器规格及全站构建和包消费者。以上选择超出独立候选审阅契约，采用以下聚焦验证。

- `.scratch/illustration-status-round-8-2026-11-11/check-original-runtime.mjs` 退出 0。64 帧实际完整／轻量播放器渲染对照为零变化像素，浅深底合成也为零差异。
- `.scratch/illustration-status-round-8-2026-11-11/check-review.mjs` 退出 0。九项来源的原档／JSON 哈希及公开许可记录一致，三个视频分别以约 3.9667／15.8667／39.6667 秒实际播放至结束。
- 同一检查覆盖 390px／1440px 下的候选、参考海报、展开后的八条筛选记录、全部九个本地链接以及父／子目录共 46 个文件哈希。初始静态海报可见，点击前视频保持隐藏且没有 MP4 请求。点击海报播放原作、切换慢放与十轮视频均通过，页面脚本错误为零。
- 初始浏览器原生加载指示曾遮挡海报，改为点击海报后展示视频，并实际查看两种视口的新截图。原档及所有视频的内容与字节保持一致。
- 未采纳反馈后，状态、两种视口、海报入口、展开记录、本地链接、原始字节及 46 个文件哈希再次通过。十项许可契约再次通过。
- `node node_modules/vitest/vitest.mjs run tests/license-contract.test.ts` 退出 0，10 项通过。`git diff --check` 退出 0。

已查看九项八姿态图、持奖杯人物十二秒分段图、M 的分段动作图与两种视口的实际页面。M 的外形与动作未获采纳。独立候选页使用明确的浅色呈现，渲染兼容性对照同时覆盖浅／深底合成。本阶段影响独立审阅、媒体与署名，组件、公共导出、规范语料、依赖和模板输入均无更改。全量类型检查、构建、包消费者、规范语料生成与 README 截图超出本阶段契约。

## English

The starting tree was clean at `da4dcb7e`. Eight new Lottie originals, one revisited Abdul Latif trophy source and the public Tay Alon UnDraw Scenes directory were inspected. M is Thoughtful guy by konstaner, a knee-up character spanning 238 frames at 60fps, approximately 3.9667 seconds, on an 820 × 1476 artboard. Chin-resting, blinks, facial changes and restrained hand motion express uncertainty. The user declined M and requested further research.

The source uses Lottie Simple License FL 9.13.21 and contains zero bitmaps, expressions, text layers and external fonts. Full and canvas-light players rendered the same original JSON at 64 frames. Transparent and light/dark composited differences were zero. The trophy source was excluded after observing its long stationary opening and airborne hold. Other sources were emoji-like, object-led or icon-led. Individual free licenses and public sources for the premium-marked directory remain to be verified. Completion research remains open.

The exact 21-path dry-run returned 0 with broad fallback for unknown media paths. Focused checks verified all nine original/source-license records, all three complete video playthroughs, 390px/1440px layouts, eight expanded screening rows, nine local links and all 46 hashes. The initial poster is visible with no MP4 requests. Its play action, quarter-speed and ten-loop controls passed. Browser script errors were zero. A native loading indicator had obscured the initial poster, so video display now begins after the poster is clicked. Both updated captures were inspected. After the user declined M, status, layout, poster entry, links, original bytes and hashes passed again. Ten license contracts and diff whitespace checks passed. Production component, package, dependency, template and canonical corpus inputs have no changes in this stage.

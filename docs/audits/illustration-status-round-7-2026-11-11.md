# ColorOS 13 方向的完整人物审阅

本轮从干净的 `630ffa30` 开始，落实用户给出的 OPPO ColorOS 13 无国界插画方向。实际查看官方 Empty State Illustration 图组，观察到完整成人姿态、小头身、简化五官、平涂服装和充分留白。较大的场景道具也出现在官方参考中，后续结合具体构图判断其适配性。[官方画风参考](https://www.oppo.com/uk/coloros13/)

七项新 Lottie 原作完成公开页面、许可、源文件及八姿态检查，另复查两项 Lukius Jonathan 原作。筛选出的 K 为 Brian Karungani 的 Success，L 为 Gergely Bakos 的 Waiting。用户查看后选择继续寻找，两项均未采纳。[原作与筛选记录](../../images/illustration-candidates/status-scenes/round-7/SOURCE.md)

K 是完整 252 帧、60fps、4.2 秒的双人庆祝，前段举臂，后段保持姿态并播放彩纸与气球。原作入场有缩放，末尾复位需要在选中后的接入阶段处理。L 是完整 48 帧、24fps、2 秒的坐姿等待，头部、眼神和自由脚有轻微变化。L 的语义偏向等待反馈，作为暂无结果备选仍需用户选择。L 含四个 pingpong 表达式，其轻量运行时转换仍待接入阶段验证。

两项均为纯矢量，位图、文字图层和外部字体计数均为零。完整 dotLottie 与原始 JSON 保留原始字节。两项公开页面标注 Lottie Simple License FL 9.13.21，随审阅资源提供全文与双语署名。[清单与哈希](../../images/illustration-candidates/status-scenes/round-7/manifest.json)

Humaaans 官方提供 Pablo Stanley 的 CC0 静态混搭插画，其完整人物和平涂方向可继续用来查找视觉相近的原作。与 OPPO 的视觉相似性属于本次观察，OPPO 的素材来源仍需来源证据。[Humaaans 官方页面](https://humaaans.com/)

## 验证记录

本阶段拥有候选媒体、来源、许可、双语署名、审阅入口和审计，共 27 个任务文件。全部精确路径 dry-run 退出 0，媒体路径关联回退选择了 341 个单测文件、63 个浏览器规格及全站构建和包消费者。该选择超出独立候选页的受影响契约，执行以下聚焦检查。

- `.scratch/illustration-status-round-7-2026-11-10/check-review.mjs` 退出 0。六段视频均实际播放至结束，K 的原速／慢放／十轮分别为 4.2／16.8／42 秒，L 为 2／8／20 秒。
- 同一检查确认 390px／1440px 下两张候选卡片、参考海报、每页十个本地链接、原档及原始 JSON 字节、海报可见性、公开页面许可与父／子目录共 52 个文件哈希通过。两种视口均无文档横向溢出，播放期间页面脚本错误为零。
- 已查看两项八姿态图、K 前 1.6 秒的 16 帧动作图、透明海报及两种视口的实际页面截图。K 的入场缩放、后段保持姿态及末尾复位，L 的等待语义与表达式转换，继续作为视觉选择和接入尾项记录。
- `node node_modules/vitest/vitest.mjs run tests/license-contract.test.ts` 退出 0，10 项许可契约通过。
- `git diff --check` 退出 0。

审阅服务从退出状态重新启动在独立端口 37290，`/round-7/index.html` 返回 HTTP 200。本阶段影响独立审阅页面与素材署名，采用候选页的两个视口和完整视频播放检查。组件、规范文档、公共导出、依赖和模板输入均无本阶段更改，全量类型检查、构建、包消费者、规范语料生成与 README 截图验证超出本阶段契约。

用户未采纳反馈后，十个任务路径的 dry-run 退出 0，仍因独立媒体路径选择全量回退，采用反馈状态、两种视口、全部本地链接、原档字节和 52 个文件哈希的聚焦检查。该检查退出 0，十项许可契约也再次通过。原有六段视频的字节相同，沿用本阶段已有完整播放证据。

## English

This round began with a clean tree at `630ffa30` and follows the user's ColorOS 13 illustration reference. The official Empty State Illustration gallery was visually inspected for complete adult poses, smaller heads, simplified faces, solid clothing blocks and generous space. Seven new Lottie originals and two previously inspected Lukius Jonathan sources were reviewed.

K is Success by Brian Karungani, a complete 252-frame, 60fps, 4.2-second celebration. Arm motion occurs early, followed by a celebratory hold with balloons and confetti. Source entrance scaling and the final reset remain for integration review. L is Waiting by Gergely Bakos, a complete 48-frame, 24fps, two-second seated idle with restrained head, gaze and free-foot motion. Its waiting-for-feedback meaning requires user selection for empty results. Four pingpong expressions remain for lightweight-runtime verification after selection. The user requested further research. Both candidates were declined.

Both use Lottie Simple License FL 9.13.21 and contain zero bitmap assets, text layers and external fonts. Original archives and JSON retain their original bytes. Humaaans supplies a visually similar CC0 static illustration direction. OPPO asset provenance requires source evidence.

The exact 27-path dry-run returned 0. Unknown media associations selected 341 unit files, 63 browser specs and full builds/package consumers. Focused checks covered this standalone review contract. All six clips played to completion, two viewports had no document overflow, all local links and references loaded, archive/JSON bytes matched, and all 52 parent/child file hashes passed. Public license evidence and poster visibility passed. Browser script errors were zero. Ten license contracts passed. Pose sheets, the first 1.6 seconds of K at 16 sampled frames, transparent posters and both actual page captures were visually inspected. Both candidates were declined. K's reset and L's expression conversion remain documented research limitations. The review server was restarted on port 37290 and the exact page returned HTTP 200. Canonical component, package, template and corpus inputs have no changes in this stage.

After the user declined K/L, the exact ten-path dry-run returned 0 with the same broad media fallback. Focused checks verified declined states, both viewports, local links, original bytes and all 52 hashes. Ten license contracts passed again. The six video files retain the bytes covered by the preceding complete-playback checks.

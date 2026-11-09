# 动态场景审阅预览

这些视频与关键姿态来自实际 `IllustrationScene` 官网示例。正常速度、四分之一速度与一个完整循环逐帧截取浏览器合成结果，模拟时钟每 16ms 推进一次，按 62.5fps 输入重采样为 60fps。十轮视频拼接同一实际捕获循环十次，并另外推进播放器九轮，验证持续播放。它不用于真实帧率性能测量。关键姿态为正常速度的首帧、三分之一、三分之二与末帧。

云端上传、分析和安全场景采用 HiTu MIT 原画及本项目编排，来源和哈希见 [SOURCE](../../src/vendor/hitu/scenes/SOURCE.md)。捕获参数见同目录 JSON；使用 `node scripts/illustration/capture-scene-previews.mjs --built-dir <docs-build>` 重建。四场景捕获 JSON 记录 2026-11-08 的初版，消息的当前捕获参数位于 `message-capture.json`。

## English

Previews capture the actual public component rendered in the documentation. The browser clock advances by 16ms; 62.5fps input is resampled to 60fps. Ten-loop videos repeat one captured cycle ten times, with nine additional cycles exercised in the player. These controlled captures do not measure real frame performance. Pose sheets show the first, one-third, two-thirds and last frames. Hitu product scenes use MIT artwork and local sequencing; source provenance is linked above.

工作与讲解由 Aniee 创作，采用 Lottie Simple License FL 9.13.21。此处为接入后均为 2 秒的非线性调速预览，工作采用 ±20% 单周期调速，讲解采用 ±40% 双周期调速；官网原作审阅仍保留 3 秒与 6 秒。完整作者源文件、兼容数据、海报及哈希见 [人物场景来源](../../src/vendor/illustration/characters/SOURCE.md)。

Working and presenting are by Aniee under Lottie Simple License FL 9.13.21. These previews use 2-second nonlinear timing, with ±20% single-period modulation for working and ±40% two-period modulation for presenting. Original review videos remain at 3 and 6 seconds. Original editable JSON, compatible vectors, posters and hashes are recorded in the character source directory.

阅读学习同样来自 Aniee，采用 Lottie Simple License FL 9.13.21。此处完整播放 3 秒，采用 ±15% 单周期非线性调速；官网原作审阅保留约 6.006 秒的完整原作。`reading-capture.json` 记录实际捕获参数，主题截图覆盖浅深主题与 390/1440px。

Reading is also by Aniee under Lottie Simple License FL 9.13.21. These previews play the complete action in 3 seconds with ±15% single-period nonlinear timing. The original review retains the approximately 6.006-second source. `reading-capture.json` records actual capture settings. Theme screenshots cover light and dark at 390/1440px.

消息送出由 Abdul Latif 创作，采用 Lottie Simple License FL 9.13.21。完整 6 秒原作默认以 ±15% 单周期非线性调速播放 3 秒，单次和循环均保留原作段落。当前预览、关键姿态与两主题截图来自实际组件。原稿与许可见 [人物场景来源](../../src/vendor/illustration/characters/SOURCE.md)。

Message sent is by Abdul Latif under Lottie Simple License FL 9.13.21. The complete 6-second original plays in 3 seconds with ±15% single-period nonlinear timing. Current previews, key poses and theme captures use the actual component. `message-capture.json` records current settings. The four-scene capture JSON records the initial 2026-11-08 version. Source and license are linked above.

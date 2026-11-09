# 动态场景预览

分析和安全采用 HiTu MIT 原画。阅读由 Aniee 创作，消息由 Abdul Latif 创作，采用 Lottie Simple License FL 9.13.21。完整来源、原稿与哈希位于 src/vendor/hitu/scenes/ 和 src/vendor/illustration/characters/。

视频与关键姿态来自实际 IllustrationScene 官网示例。模拟时钟每 16ms 推进，按 62.5fps 输入重采样为 60fps。十轮视频拼接同一实际捕获循环十次，并额外推进播放器九轮，验证持续播放。受控捕获用于动作审阅。真实帧间隔性能记录于 docs/audits/ 下相应 JSON。

阅读和消息完整播放 3 秒，采用 ±15% 单周期非线性调速。同目录 capture JSON 保留捕获参数。使用 node scripts/illustration/capture-scene-previews.mjs --built-dir <docs-build> 重建。

## English

Analytics and security use MIT Hitu artwork. Reading by Aniee and message by Abdul Latif use Lottie Simple License FL 9.13.21. Provenance, originals and hashes are recorded in the vendor directories above.

Previews capture the actual public component. The clock advances by 16ms and 62.5fps input is resampled to 60fps. Ten-loop media repeats one captured cycle ten times and exercises nine additional cycles in the player. Controlled captures support visual review. Real frame-interval observations live in docs/audits/. Reading and message each take 3 seconds with ±15% periodic timing. Capture JSON records the settings. The command above rebuilds previews.

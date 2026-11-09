# 人物场景原作

工作、讲解与阅读由 Aniee 创作，消息送出由 Abdul Latif 创作。四项原作使用 Lottie Simple License FL 9.13.21，完整条款见 `LICENSE.txt`。`manifest.json` 逐项保留作者、公开下载地址、原始 SHA-256、帧率和完整动作范围。

| 场景 | 原作 | 范围 | 转换观察 |
| --- | --- | --- | --- |
| 工作 | [Coding office work](https://lottiefiles.com/free-animation/coding-office-work-MOWsw1vdNz) | 30fps，0–90，3 秒 | 153 个配色表达式回退到已存颜色，移除后 64 个实际采样帧像素一致。 |
| 讲解 | [Business man explaining](https://lottiefiles.com/free-animation/business-man-explaining-0O734Qb0va) | 25fps，0–150，6 秒 | 21 个循环表达式由完整播放器按 0.25 帧间隔烘焙。64 帧对照中，差异超过 1/255 的像素占比最高约 0.019%，保留实际分数帧插值误差记录。 |
| 阅读 | [reading book](https://lottiefiles.com/free-animation/reading-book-912aaJXfUf) | 29.9700012207031fps，0–180.00000733155，约 6.006 秒 | 纯矢量，无表达式、位图或外部字体，兼容版本与原作结构一致，64 个实际采样帧像素一致。 |
| 消息送出 | [Mail sent Animation](https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn) | 30fps，0–180，6 秒 | 纯矢量，无表达式、位图或外部字体，兼容版本与原作结构一致，64 个实际采样帧像素一致。 |

消息送出原作已获用户采纳，保留人物、信封和纸飞机的完整动作与绘制前后顺序。默认播放 3 秒，采用 ±15% 单周期非线性调速。消息目录保留公开 dotLottie 归档、提取 JSON、匹配海报及各自哈希。

阅读目录额外保留公开下载的 `original.lottie`，`original.json` 为归档内动画 JSON 的原始字节。该原作已获用户采纳，默认完整播放 3 秒，采用 ±15% 的单周期非线性调速。原作的帧率、分数帧和人体动作均保留，海报取实际首帧。压缩归档、提取 JSON、播放 JSON 与海报分别记录 SHA-256。

两个目录中的 `original.json` 保留作者下载字节。`working-scene.json` / `presenting-scene.json` 为 Unitary UI contributors 于 2026 年制作的表达式兼容版本，继承原许可。原作视频由完整 Canvas 播放器渲染，保留作者绘制、动作和配色。用户已接受两项原作，并要求加快播放及加入非线性调速。默认播放均为 2 秒，使用周期时间映射。工作速度相对平均值变化 ±20%，讲解变化 ±40%，工作采用一段慢—快—慢，讲解在抬臂、收臂时加速，在指示阶段放慢。首尾速度和加速度连续。

```sh
node scripts/illustration/prepare-scene-characters.mjs
node scripts/illustration/prepare-scene-characters.mjs --check
node scripts/illustration/review-scene-characters.mjs
```

审阅脚本分别保存原作视频和转换对照记录。`--check` 检查实际海报、最坏平均通道差异和受影响像素比例。转换阈值允许少量分数帧插值与边缘采样差异，完整指标保存在 `evidence.json`。视频和关键姿态图随官网提供。

## English

Working, presenting and reading are by Aniee. Message sent is by Abdul Latif. All four use Lottie Simple License FL 9.13.21. `LICENSE.txt` retains the complete terms. `manifest.json` records each author, public download, original SHA-256 hash, frame rate and complete action range.

The user accepted Mail sent Animation with its complete character, envelope, paper-plane motion and paint order. The 6-second original spans frames 0–180 at 30fps and plays in 3 seconds with ±15% single-period nonlinear timing. It contains vectors without expressions, bitmaps or external fonts. Compatible data retains the original structure and matches all 64 rendered samples exactly. The message folder preserves the public archive, extracted source JSON, matching poster and hashes.

Reading lasts about 6.006 seconds at 29.9700012207031fps over frames 0–180.00000733155. It contains vectors with no expressions, bitmaps or external fonts. Its compatible data matches the original structure and produces identical pixels at 64 rendered samples. The user accepted this original. Its full action plays in 3 seconds with ±15% single-period nonlinear timing. The reading folder retains the public `original.lottie` archive and the exact animation JSON extracted from it. Archive, extracted JSON, playback JSON and actual first-frame poster each have a SHA-256 record.

Working lasts 3 seconds at 30fps, frames 0–90. Its 153 color expressions fall back to stored colors. Removing them produces identical pixels at 64 rendered samples. Presenting lasts 6 seconds at 25fps, frames 0–150, with 21 loop expressions sampled from the full renderer every quarter frame. Across 64 comparisons, pixels differing by more than 1/255 occupy at most about 0.019% of a frame. The recorded metrics retain interpolation differences between samples.

`original.json` preserves downloaded bytes. `working-scene.json` / `presenting-scene.json` are expression-compatible versions by Unitary UI contributors, 2026, under the same terms. Original videos use the full Canvas renderer and retain authored drawings, motion and colors. The user accepted both originals and requested faster, nonlinear playback. Target durations are 2 seconds each. Periodic time mapping varies working speed by ±20% and presenting speed by ±40% around the mean and joins endpoint velocity and acceleration. Working gently accelerates through one speed pulse. Presenting uses two pulses to speed up the lift and return and slow down the pointing phase. The commands above rebuild and check the resources. The review check validates actual posters, worst mean channel error and changed-pixel fraction, allowing small subframe interpolation and edge-sampling differences. Videos and key poses belong to the documentation site.

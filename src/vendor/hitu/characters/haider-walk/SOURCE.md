# Haider Irshad 行走原作

## 作者、来源与许可

- 作品为 **Character Walk Using Rubber hose**，作者为 **Haider Irshad**。[原作页面](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS)
- 来源为该页面公开提供的原生 Lottie JSON。[原始下载](https://assets-v2.lottiefiles.com/a/edb52f00-117c-11ee-b016-5b3af7f51067/azgOPnBgTQ.json)
- 适用 **Lottie Simple License（FL 9.13.21）**，2026-11-06 核查。资源及其衍生资源按该许可同条款分发，保留允许商用、修改和分发的授权及同类竞争服务汇编限制。完整条款随本目录 [LICENSE.txt](./LICENSE.txt) 和 npm 包两份第三方声明提供。[官方许可](https://lottiefiles.com/page/license)

## 交付文件

| 文件 | 内容与规格 |
| --- | --- |
| `walk-native.json` | 原始 114,965 字节，SHA-256 `b09c8799dbba60e96555606ea2ccc5745060bad0ef5de0222f8aac4ddd240116`。613×1080，25fps，`ip=0`，`op=30`，每轮 1.2 秒。 |
| `walk-sequence.json` / `authoring.json` | 完整原作预合成与透明度过渡；原始图层保持不变，制作参数另存。 / Complete original precomposition and opacity fades; original layers remain unchanged and authoring parameters are retained. |
| `poster.png` | 原作 frame4 的 613×1080 Canvas 渲染，居中等比适配，供 SSR、加载、失败和减弱动效。该衍生资源继续适用 Simple License。 |
| `LICENSE.txt` | Lottie Simple License（FL 9.13.21）完整原文。 |

原始 JSON 包含可编辑的矢量路径、图层和关键帧。原作者 AE 工程尚未取得。动作不含 marker、表达式、图像资产或字体依赖。

## 本地使用与改动

Unitary UI contributors 于 2026 年提供居中等比显示、播放控制、静态回退与各 4 帧（0.16 秒）的淡入淡出。`walk-native.json` 保持原始字节，其完整图层作为未修改的预合成嵌入 `walk-sequence.json`。原作空手侧身步态贯穿淡入和淡出，不添加站姿或身体起停动作。

时间线为淡入 `[0,4)`、完整周期 `[4,34)`、淡出 `[34,38)`，完成后透明。循环仅重复 `[4,34)`，中间不淡出；关闭循环后完成当前周期并淡出。单次 38/25=1.52 秒，四分之一速度 6.08 秒。暂停冻结当前画面。`start` / `stop` marker 驱动合成后画布的整体透明度，内部部件始终不透明；`rest` 标记整体透明的完成状态；海报取 `poster` 第 4 帧。

海报可从仓库根目录重新生成或核对。

```sh
node scripts/hitu/author-haider-transitions.mjs
node scripts/hitu/render-character-poster.mjs --walk
node scripts/hitu/render-character-poster.mjs --walk --check
```

该行走使用自身的 Simple License。当前米色挥手继续来自 Raihan_DesignPX，适用 CC BY 4.0。[全部人物来源](../SOURCE.md)

# Haider Irshad original walk

## Author, source and license

- **Character Walk Using Rubber hose** is by **Haider Irshad**. [Original work](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS)
- The native Lottie JSON is the public download provided by that work page. [Original download](https://assets-v2.lottiefiles.com/a/edb52f00-117c-11ee-b016-5b3af7f51067/azgOPnBgTQ.json)
- **Lottie Simple License (FL 9.13.21)** applies, checked on 2026-11-06. The asset and its derivatives retain the same terms, including commercial-use, modification and distribution permission and the restriction on compiling files for a similar or competing service. Full terms are included in [LICENSE.txt](./LICENSE.txt) and both npm package third-party notices. [Official license](https://lottiefiles.com/page/license)

## Delivered files

| File | Contents and specification |
| --- | --- |
| `walk-native.json` | Original 114,965 bytes, SHA-256 `b09c8799dbba60e96555606ea2ccc5745060bad0ef5de0222f8aac4ddd240116`. 613×1080 at 25fps, `ip=0`, `op=30`, lasting 1.2 seconds per cycle. |
| `poster.png` | 613×1080 Canvas render of original frame4 with centered proportional fitting, for SSR, loading, failure and reduced motion. This derivative remains under Simple License. |
| `LICENSE.txt` | Complete Lottie Simple License (FL 9.13.21). |

The original JSON contains editable vector paths, layers and keyframes. The author's original AE project remains unavailable. The action contains no markers, expressions, bitmap assets or font dependency.

## Local usage and changes

Unitary UI contributors added centered proportional fitting, playback controls, static fallback and four-frame (0.16-second) opacity fades in 2026. `walk-native.json` retains its exact original bytes. Its complete layers are embedded unchanged in `walk-sequence.json`. The empty-handed side-view gait continues through both fades, with no added standing or physical startup/stopping poses.

The timeline contains fade-in `[0,4)`, complete cycle `[4,34)` and fade-out `[34,38)`, completing transparently. Looping repeats only `[4,34)` without intermediate fades. Disabling looping finishes the current cycle and fades out. Single playback takes 38/25=1.52 seconds, or 6.08 seconds at quarter speed. Pause freezes the current image. `start` / `stop` markers drive opacity on the final composited canvas, with internal parts remaining opaque; `rest` marks transparent completion and `poster` uses frame 4.

The commands in the Chinese section regenerate or check the poster from the repository root. This walk retains its own Simple License. The accepted beige-shirt wave remains Raihan_DesignPX's work under CC BY 4.0. [All character sources](../SOURCE.md)

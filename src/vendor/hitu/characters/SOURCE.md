# 人物动画来源

`IllustrationCharacter` 提供本地 Lottie 人物动作。挥手来自 Raihan_DesignPX，行走来自 Haider Irshad 与 Poritos Roy。HiTu 静态人物原画继续独立采用 MIT 许可。

## 当前资源与许可

| 动作 | 作品与来源 | 许可与本地工作 |
| --- | --- | --- |
| `wave` | Raihan_DesignPX 的 [Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。Unitary UI contributors 于 2026 年改编挥手与身体响应，并保留人物比例、曲线原画和配色。 |
| `walk` | Haider Irshad 的 [Character Walk Using Rubber hose](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) | [Lottie Simple License（FL 9.13.21）](https://lottiefiles.com/page/license)。原始 JSON 保持原字节，本地提供居中等比适配、播放控制、第 4 帧静态海报与透明度过渡。 |

署名、来源和修改说明随 [CREDITS.md](../../../../CREDITS.md)、[CREDITS.en.md](../../../../CREDITS.en.md) 以及两份第三方声明提供。人物资源各自适用上述许可。Haider 资源及其海报衍生保持 Simple License 的同条款分发要求，完整许可同时保留在 [haider-walk/LICENSE.txt](./haider-walk/LICENSE.txt)。

## 文件与播放

| 文件 | 当前用途 |
| --- | --- |
| `lottie-study/wave-vector.json` | 已认可的米色人物挥手，活动段到 frame91，60fps，约 1.52 秒。 |
| `poster.png` | 挥手 `rest` 标记的 512×512 静态图，用于 SSR、加载、失败和减弱动效。 |
| `haider-walk/walk-native.json` | Haider 原作，613×1080、25fps、区间 `[0,30)`，完整循环 1.2 秒。 |
| `haider-walk/walk-sequence.json` | 完整原作预合成，仅加入淡入淡出，单次 1.52 秒、循环核心 1.2 秒。 |
| `haider-walk/poster.png` | 第 4 帧的 613×1080 海报，保持原始比例，适用 Simple License。 |
| `lottie-study/walk-vector.json` | 被替换的 Raihan 改编行走历史研究，保留早期起步、循环、停步时间线。 |
| `lottie-study/characters.lottie` | 早期 Raihan 挥手与行走双动画制作归档。 |
| `expressive-character.riv` | 历史上游原始运行时文件，20,532 字节，SHA-256 `e906c409a828030b2b3ff0e64e3c4ef5291ea61fff42ffc21d6510a200527f29`。 |

生产播放按需使用 MIT 许可的 **lottie-web 5.13.0** 与本地 JSON，静态图和动画均居中等比适配。暂停冻结当前画面。挥手通过连续肩、肘、腕曲线抬臂，完成后回到 `rest`。行走保留原作完整步态，淡入和淡出各 0.16 秒，循环中间不重复淡入淡出；结束透明，不添加站姿或身体起停。

挥手原速与四分之一速度约为 1.52 / 6.07 秒；行走单次为 1.52 / 6.08 秒，循环核心为 1.2 秒。运行时读取资源帧率与 marker。Haider 原始及衍生矢量 JSON 可编辑，原作者 AE 工程尚未取得。[Haider 源记录](./haider-walk/SOURCE.md)

从仓库根目录重建两组参考海报。

```sh
node scripts/hitu/render-character-poster.mjs
node scripts/hitu/render-character-poster.mjs --walk
```

Raihan 的最新可编辑 RML 与旧 REV 继续保留在 [expressive-study](./expressive-study/SOURCE.md)。原始 Rive 导出保留其 `watermarked` 状态和字节，当前 Lottie 生产资源直接播放矢量动作。[转换审计](../../../../docs/audits/lottie-character-conversion-2026-10-28.md) 保留转换一致性与动作审阅的各自证据。

最新编辑器源、整体淡入淡出和当前安装包测量汇总在[交付审计](../../../../docs/audits/hitu-greeting-and-continuous-walk-2026-11-07.md)。

## 保留的历史制作资料

以下资料记录早期自制 HiTu 动画和旧 Raihan 行走研究，继续保留其历史归属。

- `designer.svg`、`product-manager.svg`。
- `scene.rml`、`rive.yaml`、`characters.riv`、`characters.rev`。
- `posters.json` 与旧 `manifest.json`。
- `scripts/build-illustration-characters.mjs` 与早期制作辅助脚本。
- `lottie-study/walk-vector.json` 与其 RML / REV 制作源。

这些历史生成命令的输出属于早期研究。当前 Haider 原作的精确字节和来源记录由独立的 `haider-walk` 目录维护。[早期动作审计](../../../../docs/audits/hitu-human-motion-2026-10-24.md)、[修整审计](../../../../docs/audits/hitu-motion-refinement-2026-10-25.md) 和 [账户交付审计](../../../../docs/audits/hitu-rive-handoff-2026-10-24.md) 继续描述其对应阶段，研究参考的作者署名保留在第三方声明中。

# Character animation provenance

`IllustrationCharacter` provides local Lottie character motion. Raihan_DesignPX supplies the wave, with walking by Haider Irshad and Poritos Roy. HiTu static character illustrations remain independently MIT-licensed.

## Current resources and licenses

| Action | Work and source | License and local work |
| --- | --- | --- |
| `wave` | Raihan_DesignPX's [Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Unitary UI contributors adapted waving and body response in 2026, preserving proportions, curved artwork and palette. |
| `walk` | Haider Irshad's [Character Walk Using Rubber hose](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) | [Lottie Simple License (FL 9.13.21)](https://lottiefiles.com/page/license). The original JSON remains byte-identical, with local centered proportional fitting, playback controls, frame-4 poster and opacity fades. |

Attribution, sources and changes ship in [CREDITS.md](../../../../CREDITS.md), [CREDITS.en.md](../../../../CREDITS.en.md) and both third-party notices. Each character resource remains under its respective license. Haider's asset and derived poster retain Simple License's same-terms distribution requirement. Full terms also remain in [haider-walk/LICENSE.txt](./haider-walk/LICENSE.txt).

## Files and playback

| File | Current role |
| --- | --- |
| `lottie-study/wave-vector.json` | Accepted beige-shirt greeting, active to frame 91 at 60fps, about 1.52 seconds. |
| `poster.png` | 512×512 rendering of the wave `rest` marker for SSR, loading, failure and reduced motion. |
| `haider-walk/walk-native.json` | Haider's original, 613×1080 at 25fps with interval `[0,30)`, lasting 1.2 seconds per complete cycle. |
| `haider-walk/walk-sequence.json` | Complete original precomposition with opacity fades only; single playback 1.52 seconds, core cycle 1.2 seconds. |
| `haider-walk/poster.png` | Frame-4 poster at 613×1080, preserving the source aspect ratio under Simple License. |
| `lottie-study/walk-vector.json` | Replaced Raihan walking adaptation retained as historical research with its earlier start/loop/stop timeline. |
| `lottie-study/characters.lottie` | Earlier Raihan dual-animation wave/walk authoring archive. |
| `expressive-character.riv` | Historical unchanged upstream runtime, 20,532 bytes, SHA-256 `e906c409a828030b2b3ff0e64e3c4ef5291ea61fff42ffc21d6510a200527f29`. |

Production lazily uses MIT-licensed **lottie-web 5.13.0** and local JSON, with centered proportional fitting for posters and animation. Pause freezes the current image. Greeting uses continuous shoulder/elbow/wrist curves and completes at `rest`. Walking preserves the complete original gait with 0.16-second boundary fades, loops without repeated fades, and completes transparently without added standing or physical startup/stopping poses.

Normal and quarter-speed single durations are approximately 1.52 / 6.07 seconds for wave and 1.52 / 6.08 seconds for walk; the original walk cycle takes 1.2 seconds. Playback reads each asset’s frame rate and markers. Haider’s original and derived vector JSON are editable; the author’s original AE project remains unavailable. [Haider source record](./haider-walk/SOURCE.md)

The commands in the Chinese section rebuild both reference posters from the repository root. The corrected editable Raihan RML and earlier REV remain in [expressive-study](./expressive-study/SOURCE.md). Original Rive exports retain their `watermarked` status and bytes. Current production Lottie resources play the vector motion directly. The [conversion audit](../../../../docs/audits/lottie-character-conversion-2026-10-28.md) preserves separate conversion-fidelity and motion-review evidence.

Current editor sources, whole-character fades and installed-package measurements
are recorded in the delivery audit. [Delivery audit](../../../../docs/audits/hitu-greeting-and-continuous-walk-2026-11-07.md)

## Retained historical authoring material

The historical list in the Chinese section retains the earlier custom HiTu studies and the replaced Raihan walking adaptation with their attribution. Those historical generation commands produce the earlier studies. The independent `haider-walk` directory maintains the current original's exact bytes and provenance. The earlier [motion audit](../../../../docs/audits/hitu-human-motion-2026-10-24.md), [refinement audit](../../../../docs/audits/hitu-motion-refinement-2026-10-25.md) and [account handoff audit](../../../../docs/audits/hitu-rive-handoff-2026-10-24.md) continue to document their respective stages. Historical reference authors remain attributed in the third-party notices.

## Walking Man

`action="walk" variant="man"` 使用 Poritos Roy 的人物原画，按 Haider Irshad 的日常步态适配姿态、摆臂与交替落脚，并采用整体淡入淡出。[来源、哈希与完整条款](./poritos-walk/SOURCE.md)

`action="walk" variant="man"` uses Poritos Roy’s artwork with posture, arm swing and alternating steps adapted from Haider Irshad’s casual gait, plus whole-character fades. [Source, hashes and full terms](./poritos-walk/SOURCE.md)

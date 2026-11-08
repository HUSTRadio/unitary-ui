# Raihan 人物 Lottie 资源 / Raihan character Lottie assets

本目录保存 Raihan_DesignPX 的 CC BY 4.0 人物转换资源，制作始于 2026-10-28。
`wave-vector.json` 用于当前 `IllustrationCharacter action="wave"`。`walk-vector.json`
和 `characters.lottie` 中的行走属于历史改编记录。当前 `action="walk"` 使用
Haider Irshad 的原始 Lottie，采用 Lottie Simple License，制作源与许可记录见
[Haider 原作目录](../haider-walk/SOURCE.md)。当前播放通过本地 lottie-web 5.13.0
按动作加载资源。

This directory retains Raihan_DesignPX’s CC BY 4.0 character conversions, begun
2026-10-28. `wave-vector.json` supplies the current `IllustrationCharacter action="wave"`.
`walk-vector.json` and the walk inside `characters.lottie` are historical motion
adaptations. Current `action="walk"` uses Haider Irshad’s original Lottie under
Lottie Simple License, with source and license records in the
[Haider directory](../haider-walk/SOURCE.md). Current playback lazily loads each
action’s local resource through lottie-web 5.13.0.

Original artwork: [Expressive Character Animation Showcase: Hello, Walk Cycle,
Angry & More!](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/)
by **Raihan_DesignPX**, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
([legal terms](https://creativecommons.org/licenses/by/4.0/legalcode)). The 2026
Unitary UI motion adaptation and these format adaptations retain that credit and
license. They do not imply endorsement by the artist, Rive or LottieFiles.

The corrected editable bone/IK authoring sources are the RML and
`exports/hello-corrected.rev` in
[`expressive-study`](../expressive-study/SOURCE.md). Reimporting the REV and baking
its compiled scene reproduces the production wave vectors byte for byte.
These Lottie files contain sampled vector paths, positions, opacity and masks,
not an editable copy of the Rive rig or state machine. No photos, image-frame
sequence, JavaScript joint simulation, embedded expression, remote asset or font
is substituted for the artwork. Playing the generated Lottie needs a Lottie
player; it does not load the Rive runtime or contact a Rive account.

## Files and timings

当前挥手画布为 512×512，60fps 播放到第 91 帧，单次约 1.52 秒，四分之一速度
约 6.07 秒，静态海报同样取第 91 帧。旧行走与双动画归档在本目录保留历史制作数据。

- `wave-vector.json` supplies the current greeting at 512×512, 60 fps, 106 frames. Greeting
  reaches Idle at frame 91, followed by a short standing reference tail.
  Single playback takes 91/60 seconds, about 1.52 seconds, or about 6.07 seconds
  at quarter speed. Its static poster is rendered from frame 91.
- `walk-vector.json` retains the historical walk at 512×512, 60 fps, 128 frames,
  with start 0–18, repeated double-step range 18–78, stop 78–109 and a standing
  reference tail. The first native
  `Walk Stop` state event is frame 79; frame 78 is the shared boundary pose.
- `characters.lottie` retains a historical deterministic dotLottie v2 ZIP containing
  Raihan’s greeting and old walk, IDs `wave` and `walk`. The timelines retain
  start/loop/stop markers for an archive consumer to sequence.
- `bake-evidence.json`: pinned input hash, tool version, tolerance and observed
  source-state changes.

The archive has no Rive splash animation or brand overlay, and no Rive player is
included in it. The original official Rive export is retained unchanged with its
`watermarked` status; this study does not relabel it as an unbranded Rive export.

## Rebuild

以下命令从仓库根目录重建本目录中的 Raihan 转换资源，包括历史行走与双动画归档。
Haider 原作保存在 `../haider-walk/walk-native.json`，生产使用 `walk-sequence.json`
包裹完整原作周期与各 0.16 秒的淡入淡出；循环核心 1.2 秒，单次共 1.52 秒。
结束透明，不添加站姿或身体起停动作。海报取原作第 4 帧，保留 613×1080 比例。

From the repository root, this command rebuilds the Raihan conversions in this
directory, including the historical walk and dual-animation archive. Haider’s
original remains in `../haider-walk/walk-native.json`. Production `walk-sequence.json`
wraps its complete 1.2-second cycle with 0.16-second opacity fades, totaling 1.52
seconds for single playback. Completion is transparent, with no authored standing
or physical startup/stopping poses. Its poster uses original frame 4 at 613×1080.

```sh
node scripts/hitu/bake-cc-character-lottie.mjs
```

Optional positional arguments select a different input `.riv` and output folder.
The default input is `expressive-study/exports/hello-shoulder-study.riv`, the pinned
unsigned authoring build with continuous shoulder/elbow/wrist tracks. The exporter
uses `@rive-app/canvas-lite` **2.45.0** offline to evaluate the authored shapes,
records the actual vector draw operations and fails for unsupported image,
gradient, stroke, blend, draw-order or contour-topology cases. The internal path
cache hook is confined to authoring and guarded by the exact runtime version;
it is not shipped as a runtime dependency of the Lottie artifact.

Native path identities are retained across opacity culling. Disjoint straight
contours with identical clip and paint can share one fill. Translation is kept
separate from contour data; linear keyframes are reduced with a 0.002 coordinate
channel tolerance. This preserves curves and draw order rather than replacing
the character with a simplified rig.

The LottieFiles online converter returned success for both source files but
omitted the native character contours. Its output is rejected. The local vector
bake is a separate implementation, not that automatic conversion result. Actual
player comparisons, normal/quarter-speed previews and remaining work are recorded
in the [conversion audit](../../../../../docs/audits/lottie-character-conversion-2026-10-28.md).

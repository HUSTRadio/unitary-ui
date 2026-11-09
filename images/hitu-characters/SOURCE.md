# Character previews

## Archived component capture through 2026-11-07

The current Suhayra greeting previews are in ../illustration-characters/. The files below retain the earlier Raihan greeting and walking captures.

`current-wave-*` records the corrected Raihan_DesignPX greeting under CC BY 4.0,
with continuous shoulder/elbow/wrist curves and fixed open-palm width.
`current-walk-*` records Haider Irshad’s original continuous gait under Lottie
Simple License, adding only 0.16-second opacity fades. Walking completes
transparently and contains no added standing or physical startup/stopping poses.
Sources and licenses are recorded in [CREDITS](../../CREDITS.en.md).

Normal and quarter-speed videos are actual fractional-frame renders using the
production light Canvas player at 60fps output. `current-capture.json` records
source hashes and frame steps. Output endpoints round up to whole video frames;
component completion remains 91/60 seconds for wave and 38/25 seconds for walk.
These captures are motion review artifacts and do not measure realtime performance.

`current-wave-arm-poses.png` enlarges the shoulder, elbow and wrist across ten
rendered phases. Its frame indices are retained in `current-capture.json`.

The sections and files below retain earlier source captures and motion studies.

These normal-speed videos, quarter-speed videos and key-pose sheets are captures
of the pre-Lottie `HituCharacter`, using **Raihan_DesignPX**'s
[*Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!*](https://rive.app/community/files/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/),
licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The original character, rig, palette and animation curves are unchanged. Local
adaptations provide playback controls and quarter-speed elapsed-time scaling.
`wave-*` records the original `Hello`; `walk-*` records the original `Walk`.
Walking repeats the original full sequence, including its start and stop.

`capture.json` records frame counts, elapsed times and frame-interval summaries.
Raw browser timestamps remain in the local `.scratch/hitu-character/review/`
recordings; video encoding at 60 fps does not itself establish rendering performance.
The original 20,532-byte `.riv`, SHA-256 and component adaptation are documented in
[the asset source record](../../src/vendor/hitu/characters/SOURCE.md) and
[CREDITS.md](../../CREDITS.md).

The retained `contact.json` predates this replacement and describes the rejected
custom HiTu rig. It is historical evidence, not a contact measurement of this CC
animation.

## Motion study (2026-10-27)

The study-* files are rendered from the editable motion study, the source now baked into Lottie. The official runtime export is still watermarked and is not used directly by the production component. See ../../src/vendor/hitu/characters/expressive-study/SOURCE.md and ../../docs/audits/character-motion-study-2026-10-27.md for artist attribution, CC BY 4.0 modifications and review limits. study-capture.json records the exact source/export hashes. No human reference video frames are included in these study media.

## Lottie adaptation captures (conversion begun 2026-10-28)

- `lottie-wave-normal.mp4`, `lottie-walk-normal.mp4`: rendered vector playback at 60 fps.
- `lottie-wave-quarter.mp4`, `lottie-walk-quarter.mp4`: actual fractional-frame rendering at quarter speed, 60 fps output.
- `lottie-walk-ten-loops.mp4`: start, ten continuous cycles and stop.
- `lottie-wave-key-poses.png` and `lottie-walk-key-poses.png`: selected frames from the actual production Canvas adapter.
- `lottie-capture.json`: source/resource hashes, compressed sizes, native-vector comparisons and scoped browser results.

The wave/walk films retain the standing reference tails (106 / 128 source frames).
The component completes earlier at frames 91 / 109; these tails are not extra
playback latency. Quarter-speed films contain 424 / 512 actually rendered frames.

These use the same **Raihan_DesignPX / Unitary UI contributors, CC BY 4.0** artwork and motion adaptation as the local JSON. No source human video or extracted reference frames are included. Original Rive and adapted Lottie previews are distinct historical artifacts. Conversion fidelity is checked against native rendered contours; video frame rate alone does not establish playback performance or motion naturalness. See the [conversion audit](../../docs/audits/lottie-character-conversion-2026-10-28.md).

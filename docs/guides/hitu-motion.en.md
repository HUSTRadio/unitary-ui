# Hitu + Motion integration guide

[简体中文](./hitu-motion.md)

Motion handles React content entering, exiting and changing state; Hitu handles keyframes inside SVG illustrations. Import every public API from the `@hustradio/unitary-ui` root. Full APIs and live examples are available at `/components/motion` and `/components/hitu-player` in the documentation site; their [bilingual guide source](../site/src/content/component-guides/guides-26-motion.ts) agrees with this guide.

## Installation and setup

```sh
pnpm add @hustradio/unitary-ui
```

The project requires React / ReactDOM 19. The library already pins `motion@14.0.0` as a regular dependency; no separate Motion or upstream Hitu npm installation is needed. Import styles in the browser application entry. Native Node server code imports the package root without importing CSS directly:

```tsx
import "@hustradio/unitary-ui/styles.css";
```

Wrap content using `motion` in `MotionProvider`. It combines `MotionConfig` and `LazyMotion`, loading `domAnimation` on demand; the exported `motion` uses the slim `m` implementation. The default `reducedMotion="user"` follows system preferences; `"always"` enforces static presentation.

## State animations and scoped timing

This example works as a standalone React component. `AnimatePresence` retains the exit-animation lifecycle when content is removed; the application still owns business state, keyboard operation and focus.

```tsx
import { useState, type CSSProperties } from "react";
import {
  AnimatePresence, Button, MotionProvider, motion, useMotionTransition,
} from "@hustradio/unitary-ui";

function StatePanel() {
  const [shown, setShown] = useState(true);
  const [scope, setScope] = useState<HTMLDivElement | null>(null);
  const transition = useMotionTransition("state", { target: scope });

  return (
    <div ref={setScope} style={{ "--uni-motion-state": "180ms" } as CSSProperties}>
      <Button typeName="button" onClick={() => setShown(!shown)}>Toggle</Button>
      <AnimatePresence initial={false}>
        {shown && (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={transition}
          >
            Content follows the scoped timing token.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MotionDemo() {
  return <MotionProvider><StatePanel /></MotionProvider>;
}
```

`useMotionTransition(tier, options)` defaults to the `state` tier, and `options` uses the public `TokenOptions`. Omitting `target` reads the document root; `target: null` means the target has not mounted. Apply local overrides to the element passed to the hook. It reads computed CSS values and responds to token API writes, ancestor theme/style attributes and relevant media changes.

| Tier | Duration token | Easing token |
| --- | --- | --- |
| `feedback` | `--uni-motion-feedback` | `--ease-snap` |
| `state` | `--uni-motion-state` | `--ease-snap` |
| `overlay` | `--uni-motion-overlay` | `--ease-snap` |
| `expansive` | `--uni-motion-expansive` | `--ease-snap` |

The four default durations are 150 / 250 / 350 / 500ms. All use `--ease-snap: cubic-bezier(0.22, 1, 0.36, 1)` for a quick response and soft finish. Durations support `ms` / `s`, converted into Motion's seconds. Easing supports valid nonlinear `cubic-bezier(...)` values and `ease`, `ease-in`, `ease-out`, `ease-in-out`. Missing or invalid tokens, `linear` or an identity Bezier, zero durations, and reduced motion return a zero-duration, zero-delay transition with `skipAnimations: true`; no numeric fallback duration is added.

These values are this project's design choices, not official Apple parameters or spring animations. See the [nonlinear motion specification](../design/apple-motion-curves.en.md) for provenance, CSS / JS consistency and migration steps.

## Illustrations, playback controls and EmptyState

`HituBox` and `HituFile` use existing theme color tokens and both have intrinsic dimensions of 1024 × 1024. Player `width` / `height` define canvas coordinates; CSS can scale its display proportionally. Keep `shapes` outside the component or preserve its reference with `useMemo`, so ordinary rerenders are not treated as scene changes.

```tsx
import { useId, useRef, useState, type SVGProps } from "react";
import {
  Button, EmptyState, HituBox, HituFile, HituPlayer, MotionProvider,
  motion, useMotionTransition, type HituPlayerRef, type HituShape,
} from "@hustradio/unitary-ui";

function BoxSurface({ front = false, ...props }: SVGProps<SVGSVGElement> & { front?: boolean }) {
  const id = useId();
  const edge = 300.348; // 186 + 114.348 in the original box geometry.
  return (
    <svg viewBox="0 0 1024 1024" width={1024} height={1024} {...props}>
      <defs>
        <clipPath id={id}>
          <rect x={0} y={front ? edge : 0} width={1024} height={front ? 1024 - edge : edge} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}><HituBox /></g>
    </svg>
  );
}

const BoxBack = Object.assign(BoxSurface, { width: 1024, height: 1024 });
const BoxFront = Object.assign(
  (props: SVGProps<SVGSVGElement>) => <BoxSurface {...props} front />,
  { width: 1024, height: 1024 },
);

const shapes: readonly HituShape[] = [
  {
    source: BoxBack, x: 96, y: 160,
    scaleX: 0.32, scaleY: 0.32, originX: 0, originY: 0,
  },
  {
    source: HituFile, x: 160, y: 32,
    scaleX: 0.2, scaleY: 0.2, originX: 0, originY: 0,
    frames: [{ frame: 0, y: 32 }, { frame: 36, y: 160 }, { frame: 71, y: 32 }],
  },
  {
    source: BoxFront, x: 96, y: 160,
    scaleX: 0.32, scaleY: 0.32, originX: 0, originY: 0,
  },
];

function Illustration() {
  const player = useRef<HituPlayerRef>(null);
  const [playing, setPlaying] = useState(false);
  const transition = useMotionTransition("feedback");

  return (
    <EmptyState
      title="No files yet"
      description="Add a file to start organizing your workspace."
      icon={
        <motion.div animate={{ y: playing ? -4 : 0 }} transition={transition}>
          <HituPlayer
            ref={player} width={512} height={512} frames={72} shapes={shapes}
            onPlay={setPlaying} style={{ width: 240, maxWidth: "100%", height: "auto" }}
          />
        </motion.div>
      }
    >
      <Button typeName="button" onClick={() => player.current?.triggerMotion(true)}>Play</Button>
      <Button typeName="button" onClick={() => player.current?.triggerMotion(false)}>Pause</Button>
      <Button typeName="button" onClick={() => {
        player.current?.setFrame(0);
        player.current?.triggerMotion(true);
      }}>Replay</Button>
      <p role="status">{playing ? "Playing" : "Paused"}</p>
    </EmptyState>
  );
}

export function IllustrationDemo() {
  return <MotionProvider><Illustration /></MotionProvider>;
}
```

This composition uses the existing `EmptyState.icon` slot. Motion writes transforms on the outer `div`, and Hitu writes transforms on internal SVG layers. Keep each engine's transform ownership on separate nodes.

`shapes` paints from back to front in array order; later entries cover earlier entries. This example clips the same `HituBox` at its mouth and composes the rear surface, file and front surface in that order. The file covers the rear surface while the front surface hides its lower portion, placing it inside the box. Both box surfaces keep identical intrinsic dimensions and transforms; `useId` gives each clipping region its own ID so repeated instances remain independent.

The file-in-box example uses 72 frames: approximately 1.2 seconds at 60 fps, 40% shorter than the original 120-frame, approximately 2-second example. This adjusts the example timeline; the player still advances at 60 fps and its public frame count remains configurable.

### Character artwork

Four additional character assets are available from the package root. Each has intrinsic dimensions of 512 × 1024 and uses existing theme color tokens:

| Asset | Pose |
| --- | --- |
| `HituGreeting` | A standing designer greeting someone |
| `HituWorking` | A seated programmer working |
| `HituWalking` | A product manager walking while looking at a computer |
| `HituCelebrating` | A user researcher raising their arms in celebration |

Use a character asset directly as a `source` in `HituPlayer.shapes`, for example:

```tsx
import { HituGreeting, type HituShape } from "@hustradio/unitary-ui";

export const greetingShapes: readonly HituShape[] = [{
  source: HituGreeting, x: 256, y: 256, scaleX: 0.42, scaleY: 0.42,
}];
```

The [character artwork gallery](../site/src/examples/hitu-player/people.example.tsx) displays four static illustrations with a ground shadow aligned to their feet and a chair supporting the seated pose. Each illustration retains its complete pose and internal paint order, displayed with `frames={0}` and `defaultPlay={false}`. Character animation uses `HituCharacter`, described below. The preference for expressive people and actions in OPPO Borderless Illustration informed the selection. These four static assets come from MIT-licensed HiTu; no OPPO assets are used. See [SOURCE.md](../../src/vendor/hitu/SOURCE.md) for the pinned commit and original file paths.

| Configuration or method | Behavior |
| --- | --- |
| `width`, `height`, `shapes` | Required canvas dimensions and React SVG layers |
| `frames` | Total frame count, default `0`; `120` means indices `0`–`119`, advancing on a 60 fps timeline |
| `defaultFrame`, `defaultPlay`, `loop` | Initially `0`, `false`, `false`; `loop` can update dynamically |
| `ref.triggerMotion(true / false)` | Requests play or pause; omitting the argument toggles playback intent; requesting play at the final frame replays |
| `ref.setFrame(frame)` | Seeks within valid indices; does not seek under reduced motion |
| `ref.getFramerInfo()` | Returns `{ play, frame }`, where `play` is effective playback state |
| `onPlay(play)` | Reports effective playback changes, including pauses caused by visibility or reduced motion |
| `onFrame(frame)` | Reports initial/seek frames and every crossed timeline frame, including loop wrapping |

`defaultFrame` and `defaultPlay` are initial values, not controlled props; use the ref for subsequent control. Zero-frame scenes remain static. Replacing the `shapes` reference restores the initial frame; changing the frame count clamps the current frame and resets the playback clock.

## Custom React SVG shapes

`source` must be a React SVG component matching `HituShapeSource`, with static numeric `width` / `height`. A `viewBox` alone does not provide the layer engine's origin dimensions.

```tsx
import type { SVGProps } from "react";
import type { HituShape, HituShapeSource } from "@hustradio/unitary-ui";

const Dot: HituShapeSource = Object.assign(
  (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" width={48} height={48} {...props}>
      <circle cx={24} cy={24} r={20} fill="var(--gray-700)" />
    </svg>
  ),
  { width: 48, height: 48 },
);

export const dotShapes: readonly HituShape[] = [{
  source: Dot, x: 64, y: 64, originX: 0.5, originY: 0.5,
  frames: [
    { frame: 0, rotate: 0, opacity: 1, cubic: [0.22, 1, 0.36, 1] },
    { frame: 119, rotate: 180, scaleX: 1.2, scaleY: 1.2, opacity: 0.5 },
  ],
}];
```

Supported transforms are `x` / `y`, `rotate`, `scaleX` / `scaleY`, `originX` / `originY` and `opacity`. Origins are fractions of the asset dimensions; rotation is in degrees. List keyframes in increasing index order. Omitted transforms inherit the shape and preceding keyframes; `cubic` belongs to the segment starting at that keyframe. Missing, invalid or identity-linear `cubic` uses `[0.42, 0, 0.58, 1]` for a smooth start and finish. Valid explicit nonlinear curves remain supported; the example selects a quick finish. Bezier interpolation solves for time progress and reaches keyframe values exactly at the endpoints. Translation and rotation default to `0`, scale and opacity to `1`, and origins to `0.5`. Custom assets using gradients, masks or clipPath must isolate reference IDs per instance, for example with React `useId`.

## Reduced motion, visibility and server rendering

- When the system preference dynamically enables reduced motion, active Motion animations complete and Hitu stops JS playback at its initial frame. `MotionProvider reducedMotion="always"` enforces this for both engines within it; nested providers cannot cancel the outer static policy.
- Hitu pauses offscreen or while the page is hidden. Visibility restoration resumes only instances that still request playback; manual pause prevents automatic resumption. Pause, scene changes and unmounting clean up RAF.
- Package-root imports and SSR do not access browser globals. Hitu renders a deterministic static initial frame on the server, then reads preferences and visibility on the client. Do not make first-screen content depend on animation.
- Hitu is decorative by default with `aria-hidden` set to `true`. Give meaningful illustrations an `aria-label` or `aria-labelledby`; they receive `role="img"` by default. Keep explanatory text, playback buttons and status outside the SVG. Animations do not replace keyboard operation, focus or content semantics.

## Provenance, scope and validation

The embedded runtime adapts [ant-design/HiTu at the pinned commit](https://github.com/ant-design/HiTu/tree/92119663fb5e551ccab5d0b46532c0a3317e0cc8) `92119663fb5e551ccab5d0b46532c0a3317e0cc8`. The upstream prototype explicitly warns against direct production use; this project maintains its local React 19, lifecycle, SSR and preference adaptation. See [SOURCE.md](../../src/vendor/hitu/SOURCE.md), [LICENSE](../../src/vendor/hitu/LICENSE) and the [third-party notices](../../THIRD_PARTY_NOTICES.en.md).

This release supports complete React SVG layers, the Box/File assets and the four character poses above. HituPlayer does not support `svgText`, chip subpath animation, articulated limbs, an illustration editor or the complete asset library. The separate HituCharacter actions are documented below. Modal, Drawer, Toast, Collapse and Tabs retain their animation implementations and lifecycles while consuming the shared nonlinear easing tokens. The [integration verification report](../audits/hitu-motion-2026-10-08.md) records production compatibility, measured consumer-build increments and validation commands from the initial integration; it is a historical record. See the [nonlinear motion specification](../design/apple-motion-curves.en.md) for the later curve migration. Unified root exports add a regular dependency and do not imply zero cost for every consumer.

[Live Motion example source](../site/src/examples/motion/default.example.tsx) · [Live Hitu example source](../site/src/examples/hitu-player/default.example.tsx) · [Live people example source](../site/src/examples/hitu-player/people.example.tsx)

## Character animation with HituCharacter

`HituCharacter` plays greeting and walking actions through local Lottie assets shipped with the package. `action="wave"` uses **Raihan_DesignPX**’s beige-shirt character and palette, with adapted motion converted to Lottie under CC BY 4.0. [Greeting original](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

`action="walk"` uses **Haider Irshad**’s original Lottie *Character Walk Using Rubber hose*, retaining the authored character, palette and two-step motion. The empty-handed figure faces right in side view and stays centered, under Lottie Simple License. The user has accepted both the beige-shirt greeting and this walking motion. The four static HiTu characters are available through their own components. [Walking original](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [Lottie Simple License](https://lottiefiles.com/page/license)

```tsx
import { useRef } from "react";
import { Button, HituCharacter, MotionProvider, type HituCharacterRef } from "@hustradio/unitary-ui";

export function Greeting() {
  const character = useRef<HituCharacterRef>(null);
  return <MotionProvider>
    <HituCharacter ref={character} action="wave" width={320} aria-label="A character greeting" />
    <Button onClick={() => character.current?.play()}>Play</Button>
    <Button onClick={() => character.current?.pause()}>Pause</Button>
    <Button onClick={() => character.current?.replay()}>Replay</Button>
  </MotionProvider>;
}
```

| Setting | Behavior |
| --- | --- |
| `action` | Defaults to `"wave"` and supports Haider’s original `"walk"` |
| `defaultPlay` / `loop` | Both default to `false`. Loads on the first visible playback request. Walking loops continuously; disabling looping finishes the current cycle and fades out |
| `playbackRate` | Default `1`, with `0.25` for slow review. Changing action or rate resets the scene and preserves playback intent |
| `width` / `height`, `className` / `style` | Optional CSS dimensions and styling for a proportionally scaled 512 × 512 display canvas |
| `ref.play()` / `pause()` / `replay()` | Resume, freeze, or restart from the selected action’s opening frame. Completed actions can play again |
| `onPlay(playing)` | Reports effective playback after loading, visibility and reduced-motion policy |
| `onComplete()` | Fires once after single playback completes: wave reaches `rest`, walk finishes fading out. Pause and looping do not trigger completion |

| Action | Normal speed | Quarter speed | Single-play completion pose |
| --- | --- | --- | --- |
| `wave` | About **1.52 seconds** | About **6.07 seconds** | The wave resource’s `rest` frame |
| `walk` | **1.52 seconds** | **6.08 seconds** | Transparent after fading out |

The greeting plays at 60fps to frame 91, about 1.52 seconds. Continuous walking preserves the complete original two-step cycle, with 0.16-second fade-in and fade-out while the gait keeps advancing. Single playback takes 1.52 seconds, or 6.08 seconds at quarter speed; the core cycle takes 1.2 seconds. Disabling looping finishes the current cycle and fades out. Completion is transparent, with no added standing or physical startup/stopping poses. Pause freezes the current image. These timings exclude pauses.

Reduced motion, SSR, loading and failure display the selected action’s static PNG. The wave poster comes from `rest`; walking uses original frame 4 at its native 613 × 1080 aspect ratio. Static and animated content share centered proportional fitting. Offscreen and hidden-page playback pauses and resumes only while still requested. Authored palettes remain fixed while surrounding UI uses theme tokens. Name meaningful illustrations with aria-label or aria-labelledby.

Lazy **lottie-web 5.13.0** plays packaged JSON. The corrected greeting uses continuous shoulder, elbow and wrist curves; Current editable sources include RML and `expressive-study/exports/hello-corrected.rev`. Reimporting the REV reproduces the production wave vectors byte for byte. Haider’s original paths and keyframes remain complete in `walk-native.json`. `walk-sequence.json` wraps the complete original timeline with opacity fades only. Current playback loads `lottie-study/wave-vector.json` or `haider-walk/walk-sequence.json`; Raihan’s older dual-animation archive remains historical authoring material.

[Provenance](../../src/vendor/hitu/characters/SOURCE.md), the [Haider source record](../../src/vendor/hitu/characters/haider-walk/SOURCE.md), [CREDITS.en.md](../../CREDITS.en.md) and [third-party notices](../../THIRD_PARTY_NOTICES.en.md) record the two authors, their respective licenses and adaptation scope. Historical Rive exports and their watermarked status are retained in the authoring records. The [conversion audit](../audits/lottie-character-conversion-2026-10-28.md) records Raihan’s format conversion.

[Live character animation demo](../site/src/examples/hitu-player/characters.example.tsx)


## Original reviews and static fallback

The live character example directly shows the beige-shirt greeting and Haider’s side-view walk, with one-shot, loop and quarter-speed controls. Early CC screening and animatedom comparisons are archived in the candidate audit, linked from the formal example. Raihan’s old walk is retained in historical authoring assets. Playback reads the selected asset’s frame rate, action markers or complete original loop interval. Each action’s poster is rendered from its static reference frame, with the same centered proportional fit as animation in rectangular containers. Motion quality and interaction regression are assessed against the current assets.

## Rebuilding and reviewing current assets

Install Rive CLI **1.7.0** on `PATH`, or set `RIVE_CLI` to its executable. Preview generation also requires FFmpeg on `PATH`, or `FFMPEG_BIN`. Authoring uses the repository’s pinned canvas-lite 2.45.0 and lottie-web 5.13.0 development dependencies.

```sh
pnpm run hitu:characters:build
pnpm run hitu:characters:build --previews
pnpm run hitu:characters:check
pnpm run hitu:characters:export-rev
pnpm run test:hitu-characters
```

Build stages RML, native Rive, current Lottie vectors and matching posters in a temporary workspace before replacing validated outputs. `--previews` also regenerates normal-speed and quarter-speed videos, key poses and capture hashes under `images/hitu-characters`. Check regenerates seven canonical outputs in temporary storage and compares their bytes. Native builds and checks run offline. Export requires an authenticated Rive CLI, works on a copy because the editor export can rewrite IDs, then reimports the REV and verifies a byte-identical production wave before replacing the handoff and provenance. Source changes invalidate the previous REV provenance until export succeeds again.

The focused browser command builds real documentation, serves it on an owned random port, exercises character and Hitu playback contracts, and closes the preview in its cleanup path. Browser evidence is saved under `.scratch/hitu-characters`.

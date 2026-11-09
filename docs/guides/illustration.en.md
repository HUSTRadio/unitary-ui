# Illustration

Use static SVG artwork and character motion for empty states, onboarding and supporting content. The static collection covers people, work, collaboration, data and security, with colors bound to library theme tokens.

## Static artwork

```tsx
import { IllustrationComputer } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export function WorkspaceArtwork() {
  return <IllustrationComputer width={240} height={240} aria-label="Workspace" role="img" />;
}
```

Static assets accept standard SVG props. Use `aria-hidden` for decoration and keep essential information in adjacent text. The documentation artwork collection groups assets by theme and displays each exported name.

## Animated scenes

```tsx
import { useRef } from "react";
import { Button, IllustrationScene, type IllustrationSceneRef } from "@hustradio/unitary-ui";

export function UploadIllustration() {
  const scene = useRef<IllustrationSceneRef>(null);
  return <>
    <IllustrationScene ref={scene} scene="upload" width={320} height={240} aria-label="Document uploading to the cloud" />
    <Button onClick={() => scene.current?.play()}>Play</Button>
    <Button onClick={() => scene.current?.pause()}>Pause</Button>
    <Button onClick={() => scene.current?.replay()}>Replay</Button>
  </>;
}
```

| `scene` | Content | Single duration |
| --- | --- | --- |
| `upload` | Cloud upload | 1.4 seconds |
| `analytics` | Data analysis | 1.2 seconds |
| `security` | Security check | 1.2 seconds |
| `message` | Message sent | 3 seconds |
| `working` | Seated work | 2 seconds |
| `presenting` | Presenting | 2 seconds |
| `reading` | Reading | 3 seconds |

`scene` is required. Playback defaults to paused and non-looping. Single playback holds the terminal pose and reports `onComplete` once. `loop` repeats complete sequences. Upload, analytics and security fade and reset as a whole. Message and character scenes retain their authored loops. Pause freezes the current pose. Disabling looping completes the current sequence.

`playbackRate={0.25}` provides slow playback. Changing speed resets the scene and preserves playback intent. `onPlay` reports effective playback after visibility and reduced-motion policy. Server rendering and reduced motion show the initial composition. Square and rectangular containers use centered proportional fitting. Upload, analytics and security colors follow the theme while preserving material highlights, shadows and outlines, with softer blue and amber in dark mode. Characters retain authored colors. Working and presenting are by Aniee under Lottie Simple License. Their original 3- and 6-second actions play in 2 seconds each, using periodic time mapping with matched endpoint velocity and ±20% speed variation for working and ±40% for presenting. Working gently accelerates through one pulse. Presenting speeds up the lift and return and slows down the pointing phase. Posters use the actual first frame.

Reading is also by Aniee under Lottie Simple License. The complete original lasts about 6.006 seconds and plays in 3 seconds with ±15% single-period nonlinear timing. Source data retains the authored approximately 29.97fps frame rate and fractional frame range. Its poster uses the actual first frame. The site includes original-speed, quarter-speed and ten-loop comparisons.

Message sent uses Abdul Latif’s Mail sent Animation under Lottie Simple License. The complete 6-second character, envelope and paper-plane original plays in 3 seconds with ±15% single-period nonlinear timing. Authored colors and occlusion are retained. The dark-mode demo uses a white matte.

## Character motion

```tsx
import { useRef } from "react";
import { Button, IllustrationCharacter, type IllustrationCharacterRef } from "@hustradio/unitary-ui";

export function WalkingCharacter() {
  const character = useRef<IllustrationCharacterRef>(null);
  return <>
    <IllustrationCharacter ref={character} action="walk" variant="man" loop aria-label="Side-view walking" />
    <Button onClick={() => character.current?.play()}>Play</Button>
    <Button onClick={() => character.current?.pause()}>Pause</Button>
  </>;
}
```

| Action | Character | Single playback | Walking cycle |
| --- | --- | --- | --- |
| `action="wave"` | Default greeting | About 1.52 seconds | — |
| `action="walk"` | Default walker | About 1.52 seconds | 1.2 seconds |
| `action="walk" variant="man"` | Walking Man | About 1.52 seconds | 1.2 seconds |

Walking Man retains Poritos Roy's character with an upright posture, arm swing and alternating steps adapted from Haider Irshad's casual walk. Motion is fitted to the character's proportions and keeps the character centered.

Playback starts paused and non-looping. `play()` resumes, `pause()` freezes the current image and `replay()` restarts. `onPlay` reports effective playback and `onComplete` fires once after single playback finishes. Walking fades the whole character at playback boundaries and keeps walking while looping. Disabling looping finishes the current cycle and fades out. Use `playbackRate={0.25}` for slow playback.

Server rendering, loading, failure and reduced motion use matching posters. Playback pauses offscreen and while the page is hidden, then follows the retained playback request on return. Posters and motion fit proportionally in rectangular frames. Character motion retains authored colors while surrounding UI follows the theme.

## Layered scenes

```tsx
import { Illustration, IllustrationCloud, type IllustrationShape } from "@hustradio/unitary-ui";

const shapes: readonly IllustrationShape[] = [{
  source: IllustrationCloud, x: 256, y: 256, scaleX: 0.35, scaleY: 0.35,
}];

export function CloudScene() {
  return <Illustration width={512} height={512} shapes={shapes} aria-label="Cloud workspace" className="h-48 w-48" />;
}
```

`width` and `height` define SVG coordinates, with CSS controlling display size. `shapes` paints back to front in array order. Each source supplies intrinsic dimensions and defaults to a centered transform origin. Set a positive `frames` value and shape keyframes to play a 60fps timeline. `ref.triggerMotion()` controls playback and `ref.setFrame()` seeks. Keep `shapes` references stable to preserve the scene across ordinary rerenders.

When combining `Illustration` with `MotionProvider`, give each engine its own nodes. Use library motion tokens for transition durations and easing.

## Migration

This breaking migration removes the old exports and documentation path. `HituPlayer` becomes `Illustration`, `HituCharacter` becomes `IllustrationCharacter`, and their Props, Ref, Shape, Frame and built-in asset names use the `Illustration` prefix. The component page moves to `/components/illustration`.

Static HiTu artwork uses MIT, greeting uses CC BY 4.0 and walking, working and presenting use Lottie Simple License. Sources, attribution, terms and adaptation details are included in [CREDITS](../../CREDITS.en.md) and [third-party notices](../../THIRD_PARTY_NOTICES.en.md).

Run `node scripts/illustration/import-hitu-artwork.mjs --check` to verify static originals and generated output, or `pnpm run illustration:characters:check` to verify character authoring outputs. Editable sources and provenance are maintained under `src/vendor/hitu/`.

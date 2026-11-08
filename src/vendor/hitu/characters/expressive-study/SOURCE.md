# Character motion study — 2026-10-27

**The official Rive export remains `watermarked` and is not a production runtime
resource. Current `IllustrationCharacter` uses the separate [Lottie vector adaptation](../lottie-study/SOURCE.md)
of this motion source. The Rive export and its provenance are retained unchanged.**

The historical `componentRuntimeReplaced: false` in `provenance.json` records that
the official Rive export was not installed as the component runtime. It does not
describe the later, separate Lottie adaptation.

## Credit and license

- Original: [Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!](https://rive.app/community/files/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/).
- Artist: **Raihan_DesignPX**.
- Artwork/source license: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  with [full legal terms](https://creativecommons.org/licenses/by/4.0/legalcode).
- Adaptations: Unitary UI contributors, 2026. The adapted artwork and motion remain
  CC BY 4.0. This does not imply endorsement by the original artist or Rive.
- The original downloaded editor source and imported SVG are retained under
  `original-source/`; their hashes and the export hashes are in `provenance.json`.

## What changed

The original character proportions, curved garment artwork and bone lengths are
retained. A frontal / slightly three-quarter gait replaces the rejected sideward
motion: leg flexion is projected into depth, garment segments keep their width,
and the far leg is shaded for readable overlap. The original front shoe artwork
is reused for both feet, with toe contour deformation and small heel contact
shapes. Motion hierarchy and drawing order are maintained separately.

The greeting keeps the original hand and facial drawings, two waves, restrained
weight shift and delayed head response. Its corrected lift and return use continuous
shoulder, elbow and wrist rotation tracks. The upper arm stays outward, the elbow
flexes without changing solver branches, and the wrist follows the forearm with a
small delayed wave. Open-palm width remains constant. IK blends only at the still
endpoints. It settles into the same standing pose.

Native Rive timelines: `Idle`, `Hello` (1.5s), `Walk Start` (0.3s), `Walk` (1s per
double step), and `Walk Stop` (0.5s). State machine `State Machine 1` has triggers
`Hello` / `Walk` and a `Loop` boolean. Looping stays in `Walk`; disabling the input
finishes a cycle and enters `Walk Stop`. These are editable keyframes and native
constraints, with **no runtime scripts**.

The real-human references in [CREDITS](../../../../../CREDITS.en.md) inform the
movement phases; no joint angles were measured from those uncalibrated videos,
and no footage or extracted human frames are included in this project.

## Rebuild and review

```sh
node scripts/hitu/author-cc-character-study.mjs
rive src/vendor/hitu/characters/expressive-study --verify
rive inspect src/vendor/hitu/characters/expressive-study --summary
rive src/vendor/hitu/characters/expressive-study
```

Rive CLI version: **1.7.0**. The generator is deterministic and can also write a
separate directory supplied as its first argument, containing an
`original-source/scene.rml` snapshot.

`scene.rml` contains the corrected greeting; its offline `--once` build is retained
as `exports/hello-shoulder-study.riv` for reproducible Lottie baking.
`exports/hello-corrected.rev` is the current editable editor handoff. It was
reimported, compiled and baked back to wave vectors that match the production
`wave-vector.json` byte for byte. Source and artifact hashes are recorded in
`provenance.json`. `exports/character-motion.rev` records the earlier motion study.
`exports/preview-watermarked.riv` is explicitly a **review export**. Use the
official `--publish=local` workflow and inspect its result before any production
replacement; a local `--once` build is not evidence of an unbranded export.
Private account bindings are intentionally absent from the checked-in config.

Rendered normal/quarter-speed videos, key poses, ten-cycle playback and limited
contact measurements are documented in the
[motion study audit](../../../../../docs/audits/character-motion-study-2026-10-27.md).
Functional tests and pixel contact measurements do not establish naturalness.

The 512px standing reference in `exports/standing.png` is prepared for later fallback integration; it is not the current component poster.

# CC original motion review — 2026-10-29

The videos, posters and pose sheets capture **animatedom**'s [Walk Cycle](https://rive.app/marketplace/9779-18650-walk-cycle/), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) ([legal terms](https://creativecommons.org/licenses/by/4.0/legalcode)). They preserve the original proportions, palette, artboard frame and authored motion. Changes are limited to offline rendering, video encoding, contact-sheet layout and quarter-speed review. Inclusion does not imply endorsement by animatedom or Rive.

These are documentation review assets, not a replacement for `HituCharacter`. The original Rive file is not redistributed here or in the npm package. The work contains original bitmap parts: the current vector-only Lottie baker cannot convert it without further work. Visual acceptance is also pending.

`review-evidence.json` records original download hashes, source/license URLs, actual native timelines and render captures, preview hashes, and the current component poster's rest-frame source. Other candidates' artwork and animations are not redistributed; the screening table records their sources and exclusion reasons only.

The native preview used the full Rive Canvas 2.45.0 authoring runtime, kept outside production dependencies. Canvas Lite failed to load the animatedom file in the earlier screening, so that load failure is not evidence of absent motion. Full Canvas loads and renders Wave, Walk, Stop and Idle. The normal/quarter wave films have 175 / 700 frames; the walk films have 60 / 240 frames, all encoded at 60 fps. The ten-cycle film advances and renders the native Walk timeline for 600 frames; it is not made by copying a single rendered loop.

No naturalness acceptance, complete two-dimensional foot-contact result or production conversion result is claimed by these captures.

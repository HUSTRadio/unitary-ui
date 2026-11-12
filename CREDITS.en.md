# CREDITS

English alternative — the Simplified Chinese primary version is [`CREDITS.md`](./CREDITS.md).

This repository's implementation references and benefits from the following projects and design systems, ordered by influence.

## 1. Vercel Geist design system

- Site: <https://vercel.com/geist>
- Nature: **design-spec reference** (no code derivation). The framework's token system, typography, classic flat materials, component behavior, best practices, and Web Interface Guidelines use its official documentation as a baseline; global blur and glass materials are project extensions.
- Sole foundation reference palette: **Vercel Geist Colors**. Its evidence snapshot is `docs/geist-markdown-refs/foundations/colors.md`; `src/styles/index.css` is the runtime owner of the foundation scales.
- `--uni-*` is a semantic mapping layer, not a second palette; Apple HIG supplies layout, behavior, and accessibility principles and informs material hierarchy without adding another palette. A user-forced override must name its source, reason, and scope.

## 2. Apple Human Interface Guidelines

- Site: <https://developer.apple.com/design/human-interface-guidelines/>
- Nature: **platform-spec reference**. The Phone component's iOS status-bar layout, Safari chrome shapes, safe-area semantics, and the materials' hierarchy, context, and readability principles reference its public documentation. No official Apple icons, product bezels, or marketing assets are copied or bundled; status-bar/Safari icons are independently drawn generic geometry.

## 3. react-mockframe

- Repository: <https://github.com/mbdev3/react-mockframe>
- Author: Mohammed Banani
- License: MIT (full notice in [`THIRD_PARTY_NOTICES.en.md`](./THIRD_PARTY_NOTICES.en.md))
- Usage: npm dependency providing iPhone 17 device frames (CSS + React components), seven body colors, landscape mode, `hideNotch`, and modular iPhone CSS.

## 4. Marvel devices.css

- Repository: <https://github.com/marvelapp/devices.css>
- Copyright: © 2014 Marvelapp (MIT)
- Relation: react-mockframe's device styles are adapted from it (indirect derivation); attribution is preserved alongside react-mockframe's MIT notice.

## 5. telephone

- Repository: <https://github.com/sneas/telephone>
- Author: Dimah Snisarenko
- License: MIT (full notice in [`THIRD_PARTY_NOTICES.en.md`](./THIRD_PARTY_NOTICES.en.md))
- Usage: implementation ideas for status-bar structure and proportions; its dependencies are not installed, no device SVG blocks are copied, and its fixed `9:41` time implementation is not used.

## 6. liquidframe

- Repository: <https://github.com/CVERInc/liquidframe>
- Copyright: CVERInc / liquidframe contributors (MIT)
- Usage: reference for the three Safari chrome layouts (compact/bottom/top) and safe-area inset organization; no dependencies installed, no full frames copied. This project replaced its imperative URL-change API with declarative React props.

## 7. JetBrains Maple Mono

- Source: JetBrains Maple Mono (JetBrains Mono + Maple Mono fusion, including Nerd Font icons)
- License: OFL-1.1 (SIL Open Font License v1.1)
- Sites: <https://github.com/JetBrains/JetBrainsMono> / <https://github.com/subframe7536/Maple-font>
- Usage: self-hosted **tiered subsets** (latin / GB2312 level-1 / level-2, three weights, nine woff2 files) loaded on demand via unicode-range. Full font files are not bundled. OFL permits modification, subsetting, and redistribution; the full text ships in [`OFL-1.1.txt`](./OFL-1.1.txt).

## 8. OPPO Sans 4.0

- Source: OPPO Sans 4.0 (official OPPO brand font)
- License: free for commercial use (official terms: "free for commercial use, no download channel provided")
- Public-source status: the previously referenced OPPO brand-font page is no longer available, and no reproducible official public download/license page is currently known.
- Usage: three self-hosted **tiered subsets**, with no full font files included, still ship in the npm package. The existing “free for commercial use” statement alone is not a complete authorization chain for subsetting and onward redistribution; republishers must perform their own legal review.

## 9. HarmonyOS Sans

- Source: HarmonyOS Sans (Huawei system font, SC Simplified / TC Traditional variable fonts)
- License: HarmonyOS Font License (free for commercial use; modification, subsetting, and redistribution permitted)
- Official resource page: <https://developer.huawei.com/consumer/en/design/resource>
- Usage: three self-hosted SC/TC variable-font subsets ship in the npm package as the fallback tier for `data-font-tier="hmos"`. The current official resource page provides the font download but not a license text fixed in this repository or a complete reproducible record for onward subset redistribution; republishers must perform their own legal review.

## 10. Tremor Raw

- Repository: <https://github.com/tremorlabs/tremor>
- Copyright: © Tremor contributors (Apache-2.0; full notice in [`THIRD_PARTY_NOTICES.en.md`](./THIRD_PARTY_NOTICES.en.md))
- Usage: the chart component family (`src/components/ui/charts/`) is vendored from Tremor Raw v1.0.0 under its official source-copy distribution model. Local adaptations are limited to token-based class names, alignment with this project's typography system, and icon/utility replacements; interaction and data contracts stay upstream-identical.

## 11. recharts

- Repository: <https://github.com/recharts/recharts>
- Copyright: © 2016-2024 Recharts Group (MIT; full notice in [`THIRD_PARTY_NOTICES.en.md`](./THIRD_PARTY_NOTICES.en.md))
- Usage: npm runtime dependency serving as the rendering engine beneath the vendored chart components; its source is not modified in this repository.

## 12. Material Symbols Rounded

- Source: [Google Material Design Icons](https://github.com/google/material-design-icons/tree/master/variablefont)
- License: Apache-2.0; full license text and modification notice in [THIRD_PARTY_NOTICES.en.md](./THIRD_PARTY_NOTICES.en.md).
- Usage: a fonttools subset of four modifier-key glyphs, self-hosted as `material-symbols-rounded-keycaps.woff2` for KeyboardInput / Kbd. The subset is modified from the upstream variable font and ships with the npm package.

## Code theme color references

- Sources: [VS Code Light+/Dark+](https://github.com/microsoft/vscode/tree/main/extensions/theme-defaults/themes), [Monokai](https://github.com/microsoft/vscode/blob/main/extensions/theme-monokai/themes/monokai-color-theme.json), [Solarized](https://ethanschoonover.com/solarized/).
- Reason: the user requested recognized code themes independent of the UI palette. Published color values are adapted to Prism roles; complete editor theme rules and implementation code are not copied.
- Scope: explicitly selected inline code and code block containers and their CSS exports. UI scales continue to use the existing project palette; brand blue comes from the Unitary logo.

## Materials demonstration photograph

- Work: *View of lake in forest* (Alpsee, Bavaria), photographed by mirobo.
- Source and license record: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:View_of_lake_in_forest.jpg).
- License: [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/), separate from the repository's MIT license.
- Scope: materials documentation backgrounds, original 4288×2704 image bundled only with the docs site; file details and checksum are retained in the [asset notice](docs/site/src/assets/materials-alpsee.LICENSE.md).

## Glass material visual references

The current CSS Glass visual reference is [whu.sb](https://www.whu.sb/) / [ClosedWHU/Luotopia](https://github.com/ClosedWHU/Luotopia/tree/b734870ae8ebdfd0e4649eaad7484858b6b3485b), inspected at `b734870ae8ebdfd0e4649eaad7484858b6b3485b`. This project studies only its rendering mechanisms for backdrop blur, translucent fill, directional sheen, fine edges and restrained interaction, independently implemented with this project's palettes, dimensions and radii. No source code or assets are copied or distributed, and no third-party runtime dependency is added.

Historical references: [shuding/liquid-glass](https://github.com/shuding/liquid-glass) (MIT), [rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react) (MIT), [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) (Apache-2.0), and [heyarny/oc_liquid_glass](https://github.com/heyarny/oc_liquid_glass) (MIT). These projects informed design research for the retired Glass lens approach. The former SVG refraction and displacement implementation has been removed; current CSS Glass no longer uses that approach. No source snippets, runtime packages or demonstration assets from these projects are bundled.

## Character animation

### Actual-human movement references

- [West Virginia University — Normal Gait](https://anatomyresources.hsc.wvu.edu/nm_deficits/lower_limb.html): Neurobiology & Anatomy Department, ©2007 in the video credits. Used to study weight-bearing, passing and foot contact; neither the footage nor extracted frames are distributed as CC animation assets.
- [Ketut Subiyanto — A Man Greeting and Waving His Hand](https://www.pexels.com/video/a-man-greeting-and-waving-his-hand-4586958/): Pexels License. Used to study arm lifting, palm perspective, gaze and expression; no source video or frames are bundled.
- [NMu11er — HandWaveExample](https://commons.wikimedia.org/wiki/File:HandWaveExample.webm): CC BY-SA 4.0, own work dated 2022-09-29. Observed locally only; not distributed with the package.
- These sources inform the [actual-human motion review](docs/audits/human-motion-reference-review-2026-10-26.md). Historical study observations and current original-motion acceptance are recorded separately.

### Current greeting · Suhayra Sarwar

[Guy waving](https://lottiefiles.com/free-animation/guy-waving-y3EuqSvqix) is by **Suhayra Sarwar** under **Lottie Simple License (FL 9.13.21)**. Unitary UI contributors extracted the public dotLottie source, rendered a matching poster and added local playback controls in 2026. The original artwork, palette, crossed-leg stance, joint motion and complete cycle are retained at approximately 29.97fps and 2.14 seconds. The archive, vector JSON and hashes live in src/vendor/illustration/characters/wave/. Full terms are retained in the parent directory LICENSE.txt and third-party notices.

### Earlier CC motion research archive

- Work: [*Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!*](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/)
- Author: **Raihan_DesignPX**.
- License: [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/), independently of this repository's MIT license; [full legal terms](https://creativecommons.org/licenses/by/4.0/legalcode).
- Usage covers the earlier beige-shirt greeting and walking studies. The wave-vector.json, earlier walking data and original 20,532-byte expressive-character.riv retain their provenance in the research archive.
- Local adaptation by Unitary UI contributors, 2026, preserves character proportions, curved artwork and palette, adapting waving and body response. Actual vector drawing operations are baked into contour keyframes with clipping, opacity and paint order, alongside playback controls and static fallback. Shoulder/hip response, leg overlap, foot contact and continuous-gait startup/stopping belong to the retained earlier walking study.
- Palette scope is the original palette of each action's author within `IllustrationCharacter` content. UI foundation colors continue to use existing tokens.
- HiTu static illustrations remain independently sourced from [ant-design/HiTu](https://github.com/ant-design/HiTu/tree/92119663fb5e551ccab5d0b46532c0a3317e0cc8) under MIT. See the animation [SOURCE.md](src/vendor/hitu/characters/SOURCE.md) and [THIRD_PARTY_NOTICES.en.md](THIRD_PARTY_NOTICES.en.md) for provenance and license notices.

### Current walk — Haider Irshad

- **Character Walk Using Rubber hose** is by **Haider Irshad**. [Original work](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS)
- **Lottie Simple License (FL 9.13.21)** applies to the asset and its derivatives. It permits commercial use, modification and distribution under the same terms, and restricts collecting or compiling assets to replicate or develop a similar or competing service. Full terms ship in [THIRD_PARTY_NOTICES.en.md](THIRD_PARTY_NOTICES.en.md) and the source [LICENSE.txt](src/vendor/hitu/characters/haider-walk/LICENSE.txt). [Official license](https://lottiefiles.com/page/license)
- `IllustrationCharacter action="walk"` loads `haider-walk/walk-sequence.json`, preserving the complete original precomposition, character, paths, motion, palette and paint order. Original `walk-native.json` is 114,965 bytes at 25fps with a 30-frame, 1.2-second cycle. The derivative adds opacity fades only. `poster.png` uses original frame 4 at 613×1080. The asset and derivatives retain Simple License.
- Local work by Unitary UI contributors, 2026, includes centered proportional fitting, playback controls, static fallback and 0.16-second opacity fades. Looping keeps the gait continuous and completion fades out, without authored standing or physical startup/stopping poses. Editable sources are the original and derived vector JSON; the original AE project remains unavailable. [Source record](src/vendor/hitu/characters/haider-walk/SOURCE.md)


### Motion sources and production Lottie assets

- Editable RML / REV sources, bones and constraints remain in [expressive-study](src/vendor/hitu/characters/expressive-study/SOURCE.md) for the earlier Raihan_DesignPX adaptation study. Official Rive exports retain their original bytes and `watermarked` status.
- [lottie-study](src/vendor/hitu/characters/lottie-study/SOURCE.md) adapts Raihan_DesignPX's work into the earlier greeting, walking JSON and dotLottie v2 archive, credited **Raihan_DesignPX / Unitary UI contributors, CC BY 4.0**. The current walk uses Haider's original and Simple License above. The archive remains with authoring sources.
- Raihan's local vector baking retains actual contours and occlusion. Original Rive files retain their bytes and export status in the archive. Current production resources play vector motion directly through Lottie.
- Production playback uses [lottie-web 5.13.0](https://github.com/airbnb/lottie-web) under MIT, with its full notice shipped in the package. Rive 2.45.0 remains an offline authoring development dependency. The [conversion audit](docs/audits/lottie-character-conversion-2026-10-28.md) distinguishes conversion fidelity from naturalness, which still requires visual review.

### CC original candidate review (2026-10-29)

- [Walk Cycle — animatedom](https://rive.app/marketplace/9779-18650-walk-cycle/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The archived docs research presents offline captures, slow playback and key poses of the author's original wave, walk and ten cycles. The candidate remains a historical research resource. Inclusion does not imply endorsement. Previews and sources are linked from the [candidate audit](docs/audits/cc-character-candidate-review-2026-10-29.md).
- Seven other initial works and five additional works were screened only. The review and audit list their authors, sources and exclusions; their animations and artwork are not redistributed with the package. LottieFiles’ free license is not treated as CC.
- This section records historical review. The current greeting uses Suhayra Sarwar’s original above, and each action’s fallback uses its actual reference frame.

## Illustration additions

Twelve static illustrations come from ant-design/HiTu revision `92119663fb5e551ccab5d0b46532c0a3317e0cc8` under MIT. They cover presenting, thinking, computer, plant, team, calendar, analytics, cloud, server, shield, document and idea. Geometry and paint order are retained, with theme color bindings and per-instance reference IDs. [Originals and adaptation details](src/vendor/hitu/library/SOURCE.md)

**Walking Man Character Animation** is by **Poritos Roy**, under **Lottie Simple License (FL 9.13.21)**. The full Lottie Simple License in THIRD_PARTY_NOTICES.en.md applies to the original and derivatives. Unitary UI contributors added whole-character fades, proportional fitting, posters and playback controls in 2026, retaining Poritos's artwork and adapting upright posture, arm swing and alternating steps from Haider Irshad's casual walk, with rounded joint overlaps. The cycle runs at 25fps for 1.2 seconds with 0.16-second whole-character fades. [Artwork](https://lottiefiles.com/free-animation/walking-man-character-animation-orpHAMNQNB) · [Gait reference](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [Provenance and full license](src/vendor/hitu/characters/poritos-walk/SOURCE.md)

## Reading · Aniee

[reading book](https://lottiefiles.com/free-animation/reading-book-912aaJXfUf) uses Lottie Simple License FL 9.13.21. Its complete approximately 29.97fps, 6.006-second action plays in 3 seconds with ±15% single-period nonlinear timing. Unitary UI contributors extracted the public dotLottie vector JSON and prepared matching posters and previews in 2026. Archives, editable source and hashes are recorded in src/vendor/illustration/characters/. Full terms are in that directory’s LICENSE.txt and the third-party notices.

## Hitu animated product scenes

Analytics and security checks adapt MIT artwork from ant-design/HiTu revision `92119663fb5e551ccab5d0b46532c0a3317e0cc8`. Unitary UI contributors separated parts, applied theme colors and authored timelines and feedback marks in 2026. [Originals, hashes and modifications](src/vendor/hitu/scenes/SOURCE.md)

## Message sent · Abdul Latif

- [Mail sent Animation](https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn) uses Lottie Simple License FL 9.13.21. Complete terms ship in the third-party notices and `src/vendor/illustration/characters/LICENSE.txt`.
- Unitary UI contributors extracted the original vector JSON from the public dotLottie archive and prepared matching posters, normal-speed, slow and ten-loop previews in 2026. The complete authored character, envelope, paper plane and paint order play in 3 seconds from a 6-second original, with ±15% single-period nonlinear timing. Source archives, playback data, posters and SHA-256 records are retained in `src/vendor/illustration/characters/`.

## Search candidate review · Abdul Latif

[Seo specialists work on high-quality organic search traffic](https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2) and [Search files with magnifying glass](https://lottiefiles.com/free-animation/search-files-with-magnifying-glass-fXUyEczlBc) are by Abdul Latif under Lottie Simple License FL 9.13.21. Unitary UI contributors retained the complete originals and rendered proportional posters, key poses, original-speed, quarter-speed and ten-loop videos in 2026 without changing motion, palette or paint order. The user selected the first for subsequent integration. The second remains an unselected research comparison. [Review assets, sources and full license](images/illustration-candidates/searching/SOURCE.md)

## Searching · Abdul Latif

[Seo specialists work on high-quality organic search traffic](https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2) uses Lottie Simple License FL 9.13.21. Full terms are in src/vendor/illustration/characters/LICENSE.txt and the third-party notices. Unitary UI contributors retained the two characters, 1000×656 canvas, palette, paint order and complete 301-frame motion in 2026, prepared a native-aspect first-frame poster and added local playback controls. The 60fps original takes approximately 5.017 seconds and plays in 3 seconds with ±15% single-period nonlinear timing. Original archives, editable JSON, playback data and SHA-256 records are in src/vendor/illustration/characters/manifest.json.

## Completion and empty-result candidate review

Man with task list is by Boltbite, Checklist man by Tan Tran, No Data Found by Mirza Arslan and Search by Fernando Ron Pedrique, all under Lottie Simple License FL 9.13.21. Unitary UI contributors rendered proportional posters, original-speed, quarter-speed and ten-loop videos in 2026, retaining complete source archives, motion, palette and draw order. On 2026-11-10 the user requested further research. All four remain declined review references. [Original links, ranges, hashes and full license](images/illustration-candidates/status-scenes/SOURCE.md)

## Second character-state review

Character animation (Good job) is by Yaroslavna Akulina and Thinking by Basheer Ahemad, both under Lottie Simple License FL 9.13.21. Unitary UI contributors retained the original archives, artwork and joint motion in 2026, prepared proportional posters and original-speed/slow previews, selected Thinking's first five seconds of uncertainty and searching, and prepared whole-image fade proposals for repeating. Both were declined. The user requested character styling closer to the accepted reading and message scenes. [Originals, segments, hashes and complete license](images/illustration-candidates/status-scenes/round-2/SOURCE.md)

## Third character-state review · Alibaba Groznaya

[high five](https://lottiefiles.com/free-animation/high-five-XsXTujfHuR) is by Alibaba Groznaya under Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors preserved the complete approximately 5.005-second office and high-five action and prepared proportional posters, original-speed, quarter-speed and ten-loop previews. Three source PNG components are embedded byte-for-byte in the review JSON. Motion, palette and draw order retain the original data. The user requested further research. G remains a declined review reference. [Original archive, ranges, hashes and full license](images/illustration-candidates/status-scenes/round-3/SOURCE.md)

## Fourth character-state review · Md. Imam Hossain

[Business plan](https://lottiefiles.com/free-animation/business-plan-zHvKR0xWyF) is by Md. Imam Hossain under Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors retained the complete six-second original and prepared proportional posters, poses, original-speed, quarter-speed and ten-loop previews. Character motion, checklist ticks, the final reset, palette and draw order retain the source data. The user declined the giant checklist/crouched composition and motion quality. [Archive, ranges, hashes and full license](images/illustration-candidates/status-scenes/round-4/SOURCE.md)

## Sixth thinking-character review · Restful Designs and Kazi Habiba

Question mark with lady is by Restful Designs and Boy thinking is by Kazi Habiba, both under Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors prepared proportional posters, poses, original-speed, quarter-speed and ten-loop videos using the complete originals, retaining character artwork, motion, palette and draw order. The existing build method also sampled three source expressions into numeric timelines for a lightweight-runtime study. Sparse edge-pixel differences remain. The user declined both and identified OPPO ColorOS 13 borderless illustrations as the visual reference. [Originals, author links, sampling records and full license](images/illustration-candidates/status-scenes/round-6/SOURCE.md)

## Seventh full-body character review · Brian Karungani and Gergely Bakos

Success is by Brian Karungani and Waiting is by Gergely Bakos. Both public pages specify Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors retained the original dotLottie and JSON bytes and prepared proportional posters, poses, original-speed, quarter-speed and ten-loop previews. Character artwork, joint motion, palette and draw order retain the originals. The user requested further research on 2026-11-11. Both remain declined review records. Waiting's feedback-waiting meaning and four loop expressions, and Success's final reset, are documented. Visual research follows the official OPPO ColorOS 13 illustration gallery. [Originals, full license and preparation notes](images/illustration-candidates/status-scenes/round-7/SOURCE.md)

## Eighth uncertainty-character review · konstaner

Thoughtful guy is by konstaner. The public page specifies Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors retained the original dotLottie and JSON bytes and prepared proportional posters, poses, original-speed, quarter-speed and ten-loop videos using the original knee-up composition. Artwork, motion, palette and draw order retain the complete original. The user requested further research on 2026-11-11. It remains a declined review record. Across 64 actual full/lightweight-player rendered comparisons, changed pixels were zero. [Original, full license and preparation notes](images/illustration-candidates/status-scenes/round-8/SOURCE.md)

## Ninth checklist and empty-results character review

Task Assigning is published by Vectors Market and No data Found by Tharanga Dilshan. Both public pages specify Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors retained raw archives/JSON and prepared proportional posters, original-speed, slow and ten-loop previews. The checklist uses the complete confirmation in source frames 0–100 with a whole-image fade/reset loop proposal. The blue-shirted character uses a two-field Canvas-targeted mask adaptation. SVG review uses original JSON. Artwork, joint motion, palette and draw order retain the sources. The user declined both on 2026-11-11 because of visual style or proportions. Expression sampling and hidden text metadata remain documented research limitations. [Creators, full license, ranges and adaptation notes](images/illustration-candidates/status-scenes/round-9/SOURCE.md)

## Tenth magnifier-character review · Antox

Empty State is by Antox under Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors retained raw archive/JSON bytes and prepared proportional posters, poses, original-speed, quarter-speed and ten-loop previews of the complete four-second original. The poster uses frame 180. Artwork, palette, joint motion and draw order retain the original. Each loop includes its part-by-part entrance. The user declined P on 2026-11-11 and requested further research. Completion research remains open. [Creator, full license and screening notes](images/illustration-candidates/status-scenes/round-10/SOURCE.md)

## Twelfth direction-choice character review · Boltbite

Choosing a path is by Boltbite under Lottie Simple License FL 9.13.21. In 2026, Unitary UI contributors retained complete raw archive/JSON bytes and prepared proportional posters, poses, original-speed, quarter-speed and ten-loop previews. The poster uses frame 120 and the complete original lasts approximately 4.0167 seconds. Artwork, motion, palette and draw order retain the source. The original expresses choosing a direction. The user requested deeper colors on 2026-11-11, with a comparison now available. Unitary UI contributors deepened 17 colors across 60 paint properties. Both original and modified vector sources/previews are provided. [Creator, full license and source notes](images/illustration-candidates/status-scenes/round-12/SOURCE.md)

## Choosing a path · Boltbite

The approved deeper palette is used by `IllustrationScene scene="empty"`. Original artwork and complete 241-frame motion by Boltbite under Lottie Simple License FL 9.13.21. Unitary UI contributors deepened 17 colors and generated a matching frame-zero production poster. Editable source, palette changes and hashes are in `src/vendor/illustration/characters/`. [Original source](https://lottiefiles.com/free-animation/choosing-a-path-LLdYTJwO5p)

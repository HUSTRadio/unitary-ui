# Third-Party Notices

English alternative — the Simplified Chinese primary version is [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

Code distributed from this repository contains or is derived from the following third-party projects. Their full copyright and license notices are preserved as required.

> The Vercel Geist design system and Apple Human Interface Guidelines are documentation/spec references only (no code derivation) and are not listed here; see [`CREDITS.en.md`](./CREDITS.en.md).

## react-mockframe

- Source: <https://github.com/mbdev3/react-mockframe>
- Dependency form: npm package `react-mockframe` (includes `styles/mockframe-iphones.css`)

```
MIT License

Copyright (c) 2026 Mohammed Banani

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Marvel devices.css (indirect derivation via react-mockframe)

- Source: <https://github.com/marvelapp/devices.css>

```
MIT License

Copyright (c) 2014 Marvelapp

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## telephone (implementation reference, not distributed)

- Source: <https://github.com/sneas/telephone>
- Note: the status-bar structure references its MIT implementation ideas; no code is copied from it, and the notice is preserved as required.

```
MIT License

Copyright (c) 2024 Dimah Snisarenko

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## liquidframe (implementation reference, not distributed)

- Source: <https://github.com/CVERInc/liquidframe>
- Note: the Safari chrome layouts and safe-area insets reference its MIT implementation ideas; no full frames are copied, and the notice is preserved as required.

```
MIT License

Copyright (c) 2026 liquidframe contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Tremor Raw (vendored source)

- Source: <https://github.com/tremorlabs/tremor>
- Dependency form: vendored source (copied under its official source-distribution model into `src/components/ui/charts/`)
- Note: the chart component family (AreaChart / BarChart / LineChart / ComboChart / DonutChart / SparkChart / CategoryBar / BarList / Tracker / ProgressCircle plus supporting modules) derives from Tremor Raw v1.0.0. Attribution comments are preserved at the top of each file; local adaptations are limited to token-based class names and icon/utility replacements, while interaction and data contracts stay upstream-identical.

```
Apache License
Version 2.0, January 2004
http://www.apache.org/licenses/

TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

1. Definitions.

"License" shall mean the terms and conditions for use, reproduction, and
distribution as defined by Sections 1 through 9 of this document.

"Licensor" shall mean the copyright owner or entity authorized by the
copyright owner that is granting the License.

"Legal Entity" shall mean the union of the acting entity and all other
entities that control, are controlled by, or are under common control with
that entity. For the purposes of this definition, "control" means (i) the
power, direct or indirect, to cause the direction or management of such
entity, whether by contract or otherwise, or (ii) ownership of fifty
percent (50%) or more of the outstanding shares, or (iii) beneficial
ownership of such entity.

"You" (or "Your") shall mean an individual or Legal Entity exercising
permissions granted by this License.

"Source" form shall mean the preferred form for making modifications,
including but not limited to software source code, documentation source,
and configuration files.

"Object" form shall mean any form resulting from mechanical transformation
or translation of a Source form, including but not limited to compiled
object code, generated documentation, and conversions to other media types.

"Work" shall mean the work of authorship, whether in Source or Object form,
made available under the License, as indicated by a copyright notice that
is included in or attached to the work (an example is provided in the
Appendix below).

"Derivative Works" shall mean any work, whether in Source or Object form,
that is based on (or derived from) the Work and for which the editorial
revisions, annotations, elaborations, or other modifications represent, as
a whole, an original work of authorship. For the purposes of this License,
Derivative Works shall not include works that remain separable from, or
merely link (or bind by name) to the interfaces of, the Work and Derivative
Works thereof.

"Contribution" shall mean any work of authorship, including the original
version of the Work and any modifications or additions to that Work or
Derivative Works thereof, that is intentionally submitted to Licensor for
inclusion in the Work by the copyright owner or by an individual or Legal
Entity authorized to submit on behalf of the copyright owner. For the
purposes of this definition, "submitted" means any form of electronic,
verbal, or written communication sent to the Licensor or its
representatives, including but not limited to communication on electronic
mailing lists, source code control systems, and issue tracking systems that
are managed by, or on behalf of, the Licensor for the purpose of discussing
and improving the Work, but excluding communication that is conspicuously
marked or otherwise designated in writing by the copyright owner as "Not a
Contribution."

"Contributor" shall mean Licensor and any individual or Legal Entity on
behalf of whom a Contribution has been received by Licensor and
subsequently incorporated within the Work.

2. Grant of Copyright License. Subject to the terms and conditions of this
License, each Contributor hereby grants to You a perpetual, worldwide,
non-exclusive, no-charge, royalty-free, irrevocable copyright license to
reproduce, prepare Derivative Works of, publicly display, publicly perform,
sublicense, and distribute the Work and such Derivative Works in Source or
Object form.

3. Grant of Patent License. Subject to the terms and conditions of this
License, each Contributor hereby grants to You a perpetual, worldwide,
non-exclusive, no-charge, royalty-free, irrevocable (except as stated in
this section) patent license to make, have made, use, offer to sell, sell,
import, and otherwise transfer the Work, where such license applies only to
those patent claims licensable by such Contributor that are necessarily
infringed by their Contribution(s) alone or by combination of their
Contribution(s) with the Work to which such Contribution(s) was submitted.
If You institute patent litigation against any entity (including a
cross-claim or counterclaim in a lawsuit) alleging that the Work or a
Contribution incorporated within the Work constitutes direct or
contributory patent infringement, then any patent licenses granted to You
under this License for that Work shall terminate as of the date such
litigation is filed.

4. Redistribution. You may reproduce and distribute copies of the Work or
Derivative Works thereof in any medium, with or without modifications, and
in Source or Object form, provided that You meet the following conditions:

(a) You must give any other recipients of the Work or Derivative Works a
copy of this License; and

(b) You must cause any modified files to carry prominent notices stating
that You changed the files; and

(c) You must retain, in the Source form of any Derivative Works that You
distribute, all copyright, patent, trademark, and attribution notices from
the Source form of the Work, excluding those notices that do not pertain to
any part of the Derivative Works; and

(d) If the Work includes a "NOTICE" text file as part of its distribution,
then any Derivative Works that You distribute must include a readable copy
of the attribution notices contained within such NOTICE file, excluding
those notices that do not pertain to any part of the Derivative Works, in
at least one of the following places: within a NOTICE text file distributed
as part of the Derivative Works; within the Source form or documentation,
if provided along with the Derivative Works; or, within a display generated
by the Derivative Works, if and wherever such third-party notices normally
appear. The contents of the NOTICE file are for informational purposes only
and do not modify the License. You may add Your own attribution notices
within Derivative Works that You distribute, alongside or as an addendum to
the NOTICE text from the Work, provided that such additional attribution
notices cannot be construed as modifying the License.

You may add Your own copyright statement to Your modifications and may
provide additional or different license terms and conditions for use,
reproduction, or distribution of Your modifications, or for any such
Derivative Works as a whole, provided Your use, reproduction, and
distribution of the Work otherwise complies with the conditions stated in
this License.

5. Submission of Contributions. Unless You explicitly state otherwise, any
Contribution intentionally submitted for inclusion in the Work by You to
the Licensor shall be under the terms and conditions of this License,
without any additional terms or conditions. Notwithstanding the above,
nothing herein shall supersede or modify the terms of any separate license
agreement you may have executed with Licensor regarding such Contributions.

6. Trademarks. This License does not grant permission to use the trade
names, trademarks, service marks, or product names of the Licensor, except
as required for reasonable and customary use in describing the origin of
the Work and reproducing the content of the NOTICE file.

7. Disclaimer of Warranty. Unless required by applicable law or agreed to
in writing, Licensor provides the Work (and each Contributor provides its
Contributions) on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
KIND, either express or implied, including, without limitation, any
warranties or conditions of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or
FITNESS FOR A PARTICULAR PURPOSE. You are solely responsible for
determining the appropriateness of using or redistributing the Work and
assume any risks associated with Your exercise of permissions under this
License.

8. Limitation of Liability. In no event and under no legal theory, whether
in tort (including negligence), contract, or otherwise, unless required by
applicable law (such as deliberate and grossly negligent acts) or agreed to
in writing, shall any Contributor be liable to You for damages, including
any direct, indirect, special, incidental, or consequential damages of any
character arising as a result of this License or out of the use or
inability to use the Work (including but not limited to damages for loss of
goodwill, work stoppage, computer failure or malfunction, or any and all
other commercial damages or losses), even if such Contributor has been
advised of the possibility of such damages.

9. Accepting Warranty or Additional Liability. While redistributing the
Work or Derivative Works thereof, You may choose to offer, and charge a fee
for, acceptance of support, warranty, indemnity, or other liability
obligations and/or rights consistent with this License. However, in
accepting such obligations, You may act only on Your own behalf and on Your
sole responsibility, not on behalf of any other Contributor, and only if
You agree to indemnify, defend, and hold each Contributor harmless for any
liability incurred by, or claims asserted against, such Contributor by
reason of your accepting any such warranty or additional liability.

END OF TERMS AND CONDITIONS

Copyright 2024 Tremor contributors

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
```

## recharts

- Source: <https://github.com/recharts/recharts>
- Dependency form: npm package `recharts` (runtime dependency, the rendering engine beneath the chart components)

```
MIT License

Copyright (c) 2016-2024 Recharts Group.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Fonts (self-hosted tiered subsets)

All 16 woff2 subsets under `public/fonts/` (15 text-font subsets and one keycap icon subset) are copied to `dist/fonts/` and distributed with the npm package. None are covered by this repository's MIT license. The publisher has explicitly chosen to retain every processed font and disclose the differing risks below in the README.

### Material Symbols Rounded

- Source: [Google Material Design Icons variable fonts](https://github.com/google/material-design-icons/tree/master/variablefont)
- License: Apache-2.0; the complete Apache License 2.0 text is reproduced in the Tremor Raw section above and also applies to this font. [Upstream license](https://github.com/google/material-design-icons/blob/master/LICENSE).
- Modified asset: `material-symbols-rounded-keycaps.woff2`, a fonttools-generated subset containing U+EAE7, U+E5F2, U+EAE8 and U+EAE6; the CSS family name is Material Symbols Rounded Keycaps.
- Usage: self-hosted modifier-key glyphs in KeyboardInput / Kbd; this modified subset ships in `dist/fonts/`.

### JetBrains Maple Mono

- Source: <https://github.com/JetBrains/JetBrainsMono> / <https://github.com/subframe7536/Maple-font>
- License: SIL Open Font License 1.1 (OFL-1.1); copyright notices and the full license text ship as [`OFL-1.1.txt`](./OFL-1.1.txt)
- Usage: three weights across nine tiered subsets (latin / GB2312 level-1 / level-2), for code and terminal contexts
- Status: the license text ships with the package; modification, subsetting, and redistribution are permitted under OFL-1.1

### OPPO Sans 4.0

- Source: official OPPO brand font; the previously public page is no longer available, and no reproducible official public download/license page is currently known
- License evidence: retained official “free for commercial use” statement
- Usage: three tiered variable-font subsets (l1/l2/l3) ship with the npm package
- Risk: available public evidence does not fully cover subsetting, modification, and onward redistribution; republishers must perform their own legal review

### HarmonyOS Sans

- Official resource page: <https://developer.huawei.com/consumer/en/design/resource>
- License statement: HarmonyOS Font License (free for commercial use; modification, subsetting, and redistribution permitted)
- Usage: three SC Simplified / TC Traditional tiered subsets ship with the npm package
- Risk: the current resource page does not provide a license text fixed in this repository or a complete reproducible authorization chain; republishers must perform their own legal review

> Downstreams requiring a strict, auditable license chain should not directly redistribute these six OPPO Sans and HarmonyOS Sans subsets.


## Motion (motion.dev)

- Source: <https://github.com/motiondivision/motion>
- Dependency form: runtime dependency pinned to `motion@14.0.0`, providing React interaction animations; distributed by the package manager.

```
The MIT License (MIT)

Copyright (c) 2024 [Motion](https://motion.dev) B.V.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```


## HiTu runtime and selected assets

- Source and pinned commit: <https://github.com/ant-design/HiTu/tree/92119663fb5e551ccab5d0b46532c0a3317e0cc8>
- Dependency form: vendored and adapted Hitu layer interpolation and frame engine, plus the Box/File assets and four character SVG assets: `IllustrationGreeting`, `IllustrationWorking`, `IllustrationWalking` and `IllustrationCelebrating`. Each character has intrinsic dimensions of 512 × 1024; original paths and pinned provenance are recorded in [`src/vendor/hitu/SOURCE.md`](src/vendor/hitu/SOURCE.md).
- Local changes include React 19 types, SSR, playback lifecycle, visibility and reduced-motion policy, token colors, and React `useId` isolation for character mask references. The four assets above retain their original geometry and internal paint order, displayed as complete static poses in the character artwork gallery. The separate `IllustrationCharacter` uses Suhayra Sarwar's Simple License greeting and Haider Irshad's Simple License walk below. This project maintains the HiTu adaptation and upstream remains a prototype.
- The preference for expressive people and actions in OPPO Borderless Illustration informed the asset selection. These characters come from MIT-licensed HiTu at the pinned commit; no OPPO assets are used or claimed as OPPO artwork.
- Full license and provenance: `src/vendor/hitu/LICENSE` and `src/vendor/hitu/SOURCE.md`. The complete license below ships in the published package.

```
The MIT License (MIT)

Copyright (c) 2019-present afc163

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Glass material visual references

The current CSS Glass visual reference is [whu.sb](https://www.whu.sb/) / [ClosedWHU/Luotopia](https://github.com/ClosedWHU/Luotopia/tree/b734870ae8ebdfd0e4649eaad7484858b6b3485b), inspected at `b734870ae8ebdfd0e4649eaad7484858b6b3485b`. This project studies only its rendering mechanisms for backdrop blur, translucent fill, directional sheen, fine edges and restrained interaction, independently implemented with this project's palettes, dimensions and radii. No source code or assets are copied or distributed, and no third-party runtime dependency is added.

Historical references: [shuding/liquid-glass](https://github.com/shuding/liquid-glass) (MIT), [rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react) (MIT), [Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass) (Apache-2.0), and [heyarny/oc_liquid_glass](https://github.com/heyarny/oc_liquid_glass) (MIT). These projects informed design research for the retired Glass lens approach. The former SVG refraction and displacement implementation has been removed; current CSS Glass no longer uses that approach. No source snippets, runtime packages or demonstration assets from these projects are bundled.

## Character animation runtimes and references

`@rive-app/canvas-lite` 2.45.0 remains an offline authoring development dependency, with its MIT notice retained below. Production uses local Lottie resources. The greeting uses Suhayra Sarwar's Lottie Simple License and the walk uses Haider Irshad's Lottie Simple License. [Rive source](https://github.com/rive-app/rive-wasm)

### Current greeting · Suhayra Sarwar

[Guy waving](https://lottiefiles.com/free-animation/guy-waving-y3EuqSvqix) is by **Suhayra Sarwar** under **Lottie Simple License (FL 9.13.21)**. Unitary UI contributors extracted the public dotLottie source, rendered a matching poster and added local playback controls in 2026. The original artwork, palette, crossed-leg stance, joint motion and complete cycle are retained at approximately 29.97fps and 2.14 seconds. The archive, vector JSON and hashes live in src/vendor/illustration/characters/wave/. Full terms are retained in the parent directory LICENSE.txt and third-party notices.

### Research archive artwork · Raihan_DesignPX

- Work: [*Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!*](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/)
- Author: **Raihan_DesignPX**.
- License: [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/); [full legal terms](https://creativecommons.org/licenses/by/4.0/legalcode). This artwork and its extracted static frames are not relicensed under the repository's MIT license.
- Original download: <https://public.rive.app/community/runtime-files/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more.riv>.
- The earlier greeting file lottie-study/wave-vector.json and walking data in that directory remain historical motion research. The original `expressive-character.riv` remains in the source archive at 20,532 bytes with SHA-256 `e906c409a828030b2b3ff0e64e3c4ef5291ea61fff42ffc21d6510a200527f29`.
- Local work by Unitary UI contributors, 2026, preserves Raihan_DesignPX's proportions, curved artwork and palette for the earlier greeting, adapting waving and body response and sampling native contours, clipping, opacity and paint order into Lottie. Leg overlap, foot contact and continuous-gait startup/stopping belong to the retained historical walking adaptation, with its archived RML / REV bone sources. React adds playback, pause, replay, loop, slow review, visibility, reduced motion and static fallback. Official watermarked Rive exports remain unchanged.
- See [`src/vendor/hitu/characters/SOURCE.md`](src/vendor/hitu/characters/SOURCE.md) and [`CREDITS.en.md`](CREDITS.en.md) for provenance.

### Current walking artwork — Haider Irshad

**Character Walk Using Rubber hose**, by **Haider Irshad**, supplies `IllustrationCharacter action="walk"`. Original `haider-walk/walk-native.json` is 114,965 bytes with SHA-256 `b09c8799dbba60e96555606ea2ccc5745060bad0ef5de0222f8aac4ddd240116`, at 613×1080, 25fps and 30 frames, lasting 1.2 seconds per cycle. [Original work](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [Original download](https://assets-v2.lottiefiles.com/a/edb52f00-117c-11ee-b016-5b3af7f51067/azgOPnBgTQ.json)

The original, opacity-only `walk-sequence.json` and frame-4 `haider-walk/poster.png` remain under **Lottie Simple License (FL 9.13.21)**. The license permits commercial use, modification and distribution, requires the same terms for the files and their derivatives, and restricts collecting or compiling files to replicate or develop a similar or competing service. This animation's license applies separately from the historical archive's CC BY 4.0 and the repository's MIT license. Full terms follow and also remain in the source `haider-walk/LICENSE.txt`. [Official license](https://lottiefiles.com/page/license)

Local work by Unitary UI contributors, 2026, includes centered proportional fitting, playback controls, static fallback and 0.16-second opacity fades. Original JSON and the embedded complete original layers remain unchanged. Looping keeps the gait continuous; completion fades out without authored standing or physical startup/stopping. Editable delivery is original and derived vector JSON; the original AE project remains unavailable. [Source record](src/vendor/hitu/characters/haider-walk/SOURCE.md)

```text
Lottie Simple License (FL 9.13.21)

Copyright © 2021 Design Barn Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy of the public animation files available for download at the LottieFiles site (“Files”) to download, reproduce, modify, publish, distribute, publicly display, and publicly digitally perform such Files, including for commercial purposes, provided that any display, publication, performance, or distribution of Files must contain (and be subject to) the same terms and conditions of this license. Modifications to Files are deemed derivative works and must also be expressly distributed under the same terms and conditions of this license. You may not purport to impose any additional or different terms or conditions on, or apply any technical measures that restrict exercise of, the rights granted under this license. This license does not include the right to collect or compile Files from LottieFiles to replicate or develop a similar or competing service.

Use of Files without attributing the creator(s) of the Files is permitted under this license, though attribution is strongly encouraged. If attributions are included, such attributions should be visible to the end user.

FILES ARE PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. EXCEPT TO THE EXTENT REQUIRED BY APPLICABLE LAW, IN NO EVENT WILL THE CREATOR(S) OF FILES OR DESIGN BARN, INC. BE LIABLE ON ANY LEGAL THEORY FOR ANY SPECIAL, INCIDENTAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES ARISING OUT OF THIS LICENSE OR THE USE OF SUCH FILES.
```

### Earlier authoring research

The earlier custom HiTu animation study referenced [Walk Demo — JcToon](https://rive.app/community/files/1708-3378-walk-demo/), [Mixing Animations — JcToon](https://rive.app/community/files/3470-7902-mixing-animations/), and [Character Rig — Bobbeh](https://rive.app/community/files/3061-6472-character-rig/), all under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Attribution remains for this historical research. The current greeting uses Suhayra Sarwar’s original above, with walking characters by Haider Irshad and Poritos Roy. Earlier Remix analysis and custom previews remain recorded in `docs/audits/hitu-rive-handoff-2026-10-24.md`, `docs/audits/hitu-human-motion-2026-10-24.md` and `docs/audits/hitu-motion-refinement-2026-10-25.md`. Historical studies and current-resource validation are recorded separately.

```text
MIT License

Copyright (c) 2020-2021 Rive

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```


## lottie-web 5.13.0

Lazy production playback dependency of `IllustrationCharacter`, under MIT. The character wave uses CC BY 4.0 and the walk uses Lottie Simple License. [lottie-web source](https://github.com/airbnb/lottie-web)

```text
The MIT License (MIT)

Copyright (c) 2015 Bodymovin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```


## Walk Cycle — animatedom (archived docs candidate previews only)

Original source: https://rive.app/marketplace/9779-18650-walk-cycle/ . Creator: animatedom. License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [legal terms](https://creativecommons.org/licenses/by/4.0/legalcode).

The archived candidate audit links offline captures, slow review and key poses of the original motion, without changing motion, proportions or palette or implying endorsement. The candidate includes original image parts and has not passed production conversion or visual acceptance. The npm package contains neither these previews nor the candidate source.

## Illustration additions

Twelve static illustrations come from ant-design/HiTu revision `92119663fb5e551ccab5d0b46532c0a3317e0cc8` under MIT. They cover presenting, thinking, computer, plant, team, calendar, analytics, cloud, server, shield, document and idea. Geometry and paint order are retained, with theme color bindings and per-instance reference IDs. [Originals and adaptation details](src/vendor/hitu/library/SOURCE.md)

**Walking Man Character Animation** is by **Poritos Roy**, under **Lottie Simple License (FL 9.13.21)**. The full Lottie Simple License already reproduced in this notice applies to the original and derivatives. Unitary UI contributors added whole-character fades, proportional fitting, posters and playback controls in 2026, retaining Poritos's artwork and adapting upright posture, arm swing and alternating steps from Haider Irshad's casual walk, with rounded joint overlaps. The cycle runs at 25fps for 1.2 seconds with 0.16-second whole-character fades. [Artwork](https://lottiefiles.com/free-animation/walking-man-character-animation-orpHAMNQNB) · [Gait reference](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [Provenance and full license](src/vendor/hitu/characters/poritos-walk/SOURCE.md)

## Reading · Aniee

[reading book](https://lottiefiles.com/free-animation/reading-book-912aaJXfUf) uses Lottie Simple License FL 9.13.21. Its complete approximately 29.97fps, 6.006-second action plays in 3 seconds with ±15% single-period nonlinear timing. Unitary UI contributors extracted the public dotLottie vector JSON and prepared matching posters and previews in 2026. Archives, editable source and hashes are recorded in src/vendor/illustration/characters/. Full terms are in that directory’s LICENSE.txt and the third-party notices.

## Hitu animated product scenes

Analytics and security checks adapt MIT artwork from ant-design/HiTu revision `92119663fb5e551ccab5d0b46532c0a3317e0cc8`. Unitary UI contributors separated parts, applied theme colors and authored timelines and feedback marks in 2026. [Originals, hashes and modifications](src/vendor/hitu/scenes/SOURCE.md)

## Message sent · Abdul Latif

[Mail sent Animation](https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn) uses Lottie Simple License FL 9.13.21. Complete terms appear in this file’s Lottie Simple License section and `src/vendor/illustration/characters/LICENSE.txt`. Unitary UI contributors extracted the vector JSON from the public dotLottie archive and prepared posters and previews in 2026. The complete 6-second action plays in 3 seconds with ±15% single-period nonlinear timing. Provenance, editable source and hashes are retained in that resource directory.

## Searching · Abdul Latif

[Seo specialists work on high-quality organic search traffic](https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2) uses Lottie Simple License FL 9.13.21. Full terms are in src/vendor/illustration/characters/LICENSE.txt and the third-party notices. Unitary UI contributors retained the two characters, 1000×656 canvas, palette, paint order and complete 301-frame motion in 2026, prepared a native-aspect first-frame poster and added local playback controls. The 60fps original takes approximately 5.017 seconds and plays in 3 seconds with ±15% single-period nonlinear timing. Original archives, editable JSON, playback data and SHA-256 records are in src/vendor/illustration/characters/manifest.json.

## Choosing a path · Boltbite

The approved deeper palette is used by `IllustrationScene scene="empty"`. Original artwork and complete 241-frame motion by Boltbite under Lottie Simple License FL 9.13.21. Unitary UI contributors deepened 17 colors and generated a matching frame-zero production poster. Editable source, palette changes and hashes are in `src/vendor/illustration/characters/`. [Original source](https://lottiefiles.com/free-animation/choosing-a-path-LLdYTJwO5p)

# Third-Party Notices

简体中文主版本；英文替代版本见 [`THIRD_PARTY_NOTICES.en.md`](./THIRD_PARTY_NOTICES.en.md)。

本仓库分发的代码包含或派生自以下第三方项目。按许可要求保留其完整版权与许可声明。

> Vercel Geist 设计系统与 Apple Human Interface Guidelines 仅为文档/规范参考（无代码衍生），不在此列；见 `CREDITS.md`。

## react-mockframe

- 来源：<https://github.com/mbdev3/react-mockframe>
- 依赖形式：npm 包 `react-mockframe`（含 `styles/mockframe-iphones.css`）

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

## Marvel devices.css（经 react-mockframe 间接派生）

- 来源：<https://github.com/marvelapp/devices.css>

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

## telephone（参考实现，未分发）

- 来源：<https://github.com/sneas/telephone>
- 说明：状态栏结构参考其 MIT 源码实现思路；本仓库未复制其代码，仅按要求保留声明。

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

## liquidframe（参考实现，未分发）

- 来源：<https://github.com/CVERInc/liquidframe>
- 说明：Safari chrome 布局与安全区 inset 参考其 MIT 源码实现思路；本仓库未复制其完整外框，仅按要求保留声明。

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

## Tremor Raw（源码内置）

- 来源：<https://github.com/tremorlabs/tremor>
- 依赖形式：源码内置（按其官方推荐的源码复制分发方式，位于 `src/components/ui/charts/`）
- 说明：图表组件族（AreaChart / BarChart / LineChart / ComboChart / DonutChart / SparkChart / CategoryBar / BarList / Tracker / ProgressCircle 及支撑模块）派生自 Tremor Raw v1.0.0；各文件头部保留归属注释，本地适配仅涉类名 token 化与图标/工具替换，交互与数据契约保持上游一致。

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

- 来源：<https://github.com/recharts/recharts>
- 依赖形式：npm 包 `recharts`（运行时依赖，图表组件的渲染底层）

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

## 字体（自托管分级子集）

本仓库 `public/fonts/` 下的 16 个 woff2 子集（15 个文字字体子集和 1 个键帽图标子集）会全部复制到 `dist/fonts/` 并随 npm 包分发。它们均不适用本仓库的 MIT 许可证；发布者明确选择保留全部处理后字体，并在 README 披露下述差异化风险。

### Material Symbols Rounded

- 来源：[Google Material Design Icons 可变字体](https://github.com/google/material-design-icons/tree/master/variablefont)
- 许可：Apache-2.0；上方 Tremor Raw 章节已完整收录 Apache License 2.0 原文，该许可同样适用于本字体。[上游许可](https://github.com/google/material-design-icons/blob/master/LICENSE)。
- 修改后的资产：`material-symbols-rounded-keycaps.woff2`，使用 fonttools 保留 U+EAE7、U+E5F2、U+EAE8、U+EAE6 四个字形的子集；CSS 字体族名为 Material Symbols Rounded Keycaps。
- 使用范围：KeyboardInput / Kbd 的自托管修饰键字形；修改后的子集随 `dist/fonts/` 分发。

### JetBrains Maple Mono

- 来源：<https://github.com/JetBrains/JetBrainsMono> / <https://github.com/subframe7536/Maple-font>
- 许可：SIL Open Font License 1.1（OFL-1.1）；版权声明与完整许可原文随包提供为 [`OFL-1.1.txt`](./OFL-1.1.txt)
- 使用范围：三字重 9 个分级子集（latin / GB2312 一级 / 二级），用于代码与终端场景
- 状态：许可文本随包，允许在 OFL-1.1 条件下修改、子集化和再分发

### OPPO Sans 4.0

- 来源：OPPO 官方品牌字体；此前公开页面已失效，当前无可复现的官方公开下载/许可页
- 许可证据：保留的官方「免费商用」表述
- 使用范围：3 个分级子集（l1/l2/l3 可变字体），随 npm 包提供
- 风险：现有公开证据未完整覆盖子集化、修改与再次分发；二次发布者须自行完成法务核验

### HarmonyOS Sans

- 官方资源页：<https://developer.huawei.com/consumer/en/design/resource>
- 许可表述：HarmonyOS Font License（免费商用，允许修改、子集化、再分发）
- 使用范围：SC 简体 / TC 繁体 3 个分级子集，随 npm 包提供
- 风险：当前资源页未提供可固定到本仓库的许可原文与完整可复现授权链；二次发布者须自行完成法务核验

> 需要严格、可审计许可链的下游不应直接再分发 OPPO Sans 与 HarmonyOS Sans 的这 6 个子集。


## Motion (motion.dev)

- 来源：<https://github.com/motiondivision/motion>
- 依赖形式：固定为 `motion@14.0.0` 的运行时依赖，提供 React 交互动效；依赖由包管理器分发。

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

- 来源与固定提交：<https://github.com/ant-design/HiTu/tree/92119663fb5e551ccab5d0b46532c0a3317e0cc8>
- 依赖形式：内置并适配的 Hitu 图层插值与逐帧引擎，以及箱子、文件和 `IllustrationGreeting`、`IllustrationWorking`、`IllustrationWalking`、`IllustrationCelebrating` 四个人物 SVG 资产。人物固有尺寸均为 512 × 1024；原始路径和固定版本记录见 [`src/vendor/hitu/SOURCE.md`](src/vendor/hitu/SOURCE.md)。
- 本地修改：React 19 类型、SSR、播放生命周期、可见性和减少动画偏好、token 配色，以及用 React `useId` 隔离人物遮罩引用；上述四个人物资产保留原始几何与内部绘制顺序，人物原画图库固定展示这些完整静态姿态。独立的 `IllustrationCharacter` 使用下述 Suhayra Sarwar 的 Simple License 挥手与 Haider Irshad 的 Simple License 行走。本项目负责 HiTu 适配版本的维护，上游仍为原型。
- OPPO 无国界插画中的人物动作偏好启发了素材选取；上述人物来自该固定提交下 MIT 许可的 HiTu，未采用 OPPO 资产，也不声明为 OPPO 作品。
- 完整许可和来源记录位于 `src/vendor/hitu/LICENSE` 与 `src/vendor/hitu/SOURCE.md`。以下完整许可随发布包分发。

```
The MIT License (MIT)

Copyright (c) 2019-present afc163

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```

## Glass 材质视觉参考

当前 CSS Glass 的视觉参考为 [whu.sb](https://www.whu.sb/) / [ClosedWHU/Luotopia](https://github.com/ClosedWHU/Luotopia/tree/b734870ae8ebdfd0e4649eaad7484858b6b3485b)，研究版本为 `b734870ae8ebdfd0e4649eaad7484858b6b3485b`。本项目仅研究其背景模糊、半透明填充、方向高光、细边及克制交互的渲染机制，并以自身配色、尺寸和圆角独立实现；未复制或分发其源码、素材，也未新增第三方运行时依赖。

历史参考：[shuding/liquid-glass](https://github.com/shuding/liquid-glass)（MIT）、[rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react)（MIT）、[Kyant0/AndroidLiquidGlass](https://github.com/Kyant0/AndroidLiquidGlass)（Apache-2.0）、[heyarny/oc_liquid_glass](https://github.com/heyarny/oc_liquid_glass)（MIT）。这些项目曾用于已弃用的 Glass 透镜方案设计研究；旧 SVG 折射与位移实现已移除，当前 CSS Glass 不再采用该方案。本项目未打包上述项目的源码片段、运行时库或演示资产。

## Character animation runtimes and references

`@rive-app/canvas-lite` 2.45.0 作为离线制作开发依赖保留，MIT 声明见下文。生产使用本地 Lottie 资源，挥手适用 Suhayra Sarwar 的 Lottie Simple License，行走适用 Haider Irshad 的 Lottie Simple License。 [Rive 源码](https://github.com/rive-app/rive-wasm)

### 当前挥手 · Suhayra Sarwar

[Guy waving](https://lottiefiles.com/free-animation/guy-waving-y3EuqSvqix) 由 **Suhayra Sarwar** 创作，采用 **Lottie Simple License（FL 9.13.21）**。Unitary UI contributors 于 2026 年提取公开 dotLottie 原稿，制作匹配海报并接入本地播放控制。人物原画、配色、交叉腿站姿、关节运动与完整循环均保留原作，按约 29.97fps 播放约 2.14 秒。原始归档、矢量 JSON 和哈希位于 src/vendor/illustration/characters/wave/，许可原文见该父目录 LICENSE.txt 及第三方声明。

### 研究档案人物作品 · Raihan_DesignPX

- 作品：[*Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!*](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/)
- 作者：**Raihan_DesignPX**。
- 许可：[Creative Commons Attribution 4.0 International（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/)；[完整许可条款](https://creativecommons.org/licenses/by/4.0/legalcode)。该作品及其静态帧不改以本仓库 MIT 许可分发。
- 原始下载：<https://public.rive.app/community/runtime-files/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more.riv>。
- 早期挥手文件 `lottie-study/wave-vector.json` 与同目录旧 `walk-vector.json` 保留为历史动作研究。上游原始 `expressive-character.riv` 为 20,532 字节，SHA-256 `e906c409a828030b2b3ff0e64e3c4ef5291ea61fff42ffc21d6510a200527f29`，继续保留在源目录。
- 使用与改动由 Unitary UI contributors 于 2026 年完成。早期挥手改编保留 Raihan_DesignPX 的人物比例、曲线原画与配色，改编挥手及身体响应，采样原生矢量轮廓、裁剪、透明度和绘制顺序为 Lottie。腿部遮挡、足部接触及连续步态起停属于保留的历史行走改编，RML / REV 骨骼源继续存档。React 适配播放、暂停、重播、循环、慢放、可见性、减弱动效及静态回退。官方 watermarked Rive 导出保留原样。
- 来源细节见 [`src/vendor/hitu/characters/SOURCE.md`](src/vendor/hitu/characters/SOURCE.md) 与 [`CREDITS.md`](CREDITS.md)。

### 当前行走作品 — Haider Irshad

**Character Walk Using Rubber hose**，作者 **Haider Irshad**，用于 `IllustrationCharacter action="walk"`。原始 `haider-walk/walk-native.json` 为 114,965 字节，SHA-256 `b09c8799dbba60e96555606ea2ccc5745060bad0ef5de0222f8aac4ddd240116`，613×1080、25fps、30 帧，每轮 1.2 秒。[原作页面](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [原始下载](https://assets-v2.lottiefiles.com/a/edb52f00-117c-11ee-b016-5b3af7f51067/azgOPnBgTQ.json)

原始资源、仅添加透明度过渡的 `walk-sequence.json` 及第 4 帧海报 `haider-walk/poster.png` 继续按 **Lottie Simple License（FL 9.13.21）** 分发。该许可允许商用、修改和分发，要求资源及衍生资源保持同条款，并限制收集或汇编素材以复制或开发同类竞争服务。此动画的许可与上文历史档案的 CC BY 4.0 及仓库 MIT 分别适用。完整原文如下，也保留于制作源的 `haider-walk/LICENSE.txt`。[官方许可](https://lottiefiles.com/page/license)

本地工作由 Unitary UI contributors 于 2026 年完成，包含居中等比适配、播放控制、静态回退与各 0.16 秒的淡入淡出。原始 JSON 及嵌入的完整原作图层保持不变；循环持续步态，结束淡出，不添加站姿或身体起停。可编辑交付为原始及衍生矢量 JSON，原始 AE 工程尚未取得。[源记录](src/vendor/hitu/characters/haider-walk/SOURCE.md)

```text
Lottie Simple License (FL 9.13.21)

Copyright © 2021 Design Barn Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy of the public animation files available for download at the LottieFiles site (“Files”) to download, reproduce, modify, publish, distribute, publicly display, and publicly digitally perform such Files, including for commercial purposes, provided that any display, publication, performance, or distribution of Files must contain (and be subject to) the same terms and conditions of this license. Modifications to Files are deemed derivative works and must also be expressly distributed under the same terms and conditions of this license. You may not purport to impose any additional or different terms or conditions on, or apply any technical measures that restrict exercise of, the rights granted under this license. This license does not include the right to collect or compile Files from LottieFiles to replicate or develop a similar or competing service.

Use of Files without attributing the creator(s) of the Files is permitted under this license, though attribution is strongly encouraged. If attributions are included, such attributions should be visible to the end user.

FILES ARE PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. EXCEPT TO THE EXTENT REQUIRED BY APPLICABLE LAW, IN NO EVENT WILL THE CREATOR(S) OF FILES OR DESIGN BARN, INC. BE LIABLE ON ANY LEGAL THEORY FOR ANY SPECIAL, INCIDENTAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES ARISING OUT OF THIS LICENSE OR THE USE OF SUCH FILES.
```

### 早期制作研究

此前自制 HiTu 动作研究参考了 [Walk Demo — JcToon](https://rive.app/community/files/1708-3378-walk-demo/)、[Mixing Animations — JcToon](https://rive.app/community/files/3470-7902-mixing-animations/) 与 [Character Rig — Bobbeh](https://rive.app/community/files/3061-6472-character-rig/)，均为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。它们作为早期研究参考保留署名。当前挥手使用上文 Suhayra Sarwar 原作，行走使用 Haider Irshad 与 Poritos Roy 的人物。早期 Remix 工程分析与自制预览记录保留在 `docs/audits/hitu-rive-handoff-2026-10-24.md`、`docs/audits/hitu-human-motion-2026-10-24.md` 和 `docs/audits/hitu-motion-refinement-2026-10-25.md`，其历史研究与当前资源的验证分别记录。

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

`IllustrationCharacter` 按需加载的生产播放依赖，采用 MIT 许可。人物挥手适用 CC BY 4.0，行走适用 Lottie Simple License。 [lottie-web 源码](https://github.com/airbnb/lottie-web)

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


## Walk Cycle — animatedom（历史文档候选预览）

原作来源: https://rive.app/marketplace/9779-18650-walk-cycle/ . 作者: animatedom. 许可: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [legal terms](https://creativecommons.org/licenses/by/4.0/legalcode).

历史候选审计链接原作动作的离线录制、慢放及关键姿态图，没有改动动作、比例或配色，不代表原作者认可本项目。候选包含原作图像部件，尚未通过生产转换与视觉验收。npm 包不包含这些预览或候选原作。

## 插画扩充

新增 12 幅静态插画来自 ant-design/HiTu 的固定版本 `92119663fb5e551ccab5d0b46532c0a3317e0cc8`，继续使用 MIT。包括讲解、思考、电脑、盆栽、团队、日历、数据图表、云端、服务器、护盾、文档和灯泡。保留几何与绘制顺序，适配主题配色与独立引用 ID。[原稿及变更说明](src/vendor/hitu/library/SOURCE.md)

**Walking Man Character Animation** 由 **Poritos Roy** 创作，使用 **Lottie Simple License（FL 9.13.21）**，完整条款同本文现有 Lottie Simple License，原稿及衍生物继续适用。Unitary UI contributors 于 2026 年加入整体淡入淡出、等比适配、静态回退和播放控制，保留 Poritos 人物原画，并按 Haider Irshad 的日常行走轨迹适配直立姿态、摆臂与交替落脚，补齐关节重叠轮廓。循环为 25fps、1.2 秒，两端整体淡入淡出各 0.16 秒。[人物原作](https://lottiefiles.com/free-animation/walking-man-character-animation-orpHAMNQNB) · [步态参考](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [来源与许可原文](src/vendor/hitu/characters/poritos-walk/SOURCE.md)

## 阅读学习 · Aniee

[reading book](https://lottiefiles.com/free-animation/reading-book-912aaJXfUf) 采用 Lottie Simple License FL 9.13.21。原作为约 29.97fps、6.006 秒，完整动作默认以 ±15% 单周期非线性调速播放 3 秒。Unitary UI contributors 于 2026 年提取公开 dotLottie 的矢量 JSON，制作匹配海报与预览。归档、源码与哈希记录于 src/vendor/illustration/characters/，完整许可位于该目录 LICENSE.txt 及第三方声明。

## Hitu 动态产品场景

数据分析与安全检查基于 ant-design/HiTu 固定版本 `92119663fb5e551ccab5d0b46532c0a3317e0cc8` 的 MIT 原画。Unitary UI contributors 于 2026 年拆分部件、适配主题并制作时间线及反馈标记。[原稿、哈希及修改记录](src/vendor/hitu/scenes/SOURCE.md)

## 消息送出 · Abdul Latif

[Mail sent Animation](https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn) 采用 Lottie Simple License FL 9.13.21。完整条款位于本文件的 Lottie Simple License 节及 `src/vendor/illustration/characters/LICENSE.txt`。Unitary UI contributors 于 2026 年提取公开 dotLottie 的矢量 JSON，制作海报与预览，并以 ±15% 单周期非线性调速将完整 6 秒原作调整为 3 秒。来源、可编辑原稿与哈希记录于该资源目录。

## 搜索查找 · Abdul Latif

[Seo specialists work on high-quality organic search traffic](https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2) 使用 Lottie Simple License FL 9.13.21，完整条款见 src/vendor/illustration/characters/LICENSE.txt 和第三方声明。Unitary UI contributors 于 2026 年保留原作双人人物、1000×656 画布、配色、绘制顺序和完整 301 帧动作，制作原比例首帧海报并接入本地播放控制。原作为 60fps、约 5.017 秒，默认以 ±15% 单周期非线性调速播放 3 秒。原始归档、可编辑 JSON、播放数据及 SHA-256 见 src/vendor/illustration/characters/manifest.json。

## 寻找方向 · Boltbite

`IllustrationScene scene="empty"` 使用已批准的加深配色。Boltbite 原画及完整 241 帧动作适用 Lottie Simple License FL 9.13.21。Unitary UI contributors 加深 17 色，生成与动画首帧一致的生产海报。可编辑原稿、配色修改及哈希见 `src/vendor/illustration/characters/`。[原作来源](https://lottiefiles.com/free-animation/choosing-a-path-LLdYTJwO5p)

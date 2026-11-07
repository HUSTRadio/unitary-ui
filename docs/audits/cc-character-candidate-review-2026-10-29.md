# 成熟 CC 人物动作选型与回退修复

## 结果边界

用户随后明确：**保留米色上衣现版挥手**；行走只接受侧身，优先朝右、人物在画面中央且相对跟随镜头静止。现版正面步态与这次展示的橙衣行走均未采用。旧行走已在官网折叠为历史对照，不再作为主示例。

首批八个作品已读取原始文件、核实官方 CC BY 4.0 链接并用完整 Rive Canvas 实际渲染。**本轮没有通过全部视觉与生产转换验收的替代品；没有把新候选替换进生产组件。** 原速、真正分数帧慢放、十轮循环及八项筛选结果已加入官网 Hitu Player 的“CC 原作候选审阅”。

animatedom 的完整侧身人物曾是首轮优先审阅项，随后没有获得行走采用决定。旧 Raihan 步态及改编、几何 Waving Woman、简化 Walk Demo 未重新进入合格池。LottieFiles 的平台免费许可没有当作 CC。

## 八项筛选

| 原作与作者 | 实际观察／决定 |
| --- | --- |
| [Walk Cycle — animatedom](https://rive.app/marketplace/9779-18650-walk-cycle/) | 完整成人侧身人物；原生 Wave、Walk、Stop、Idle 均可渲染。抬臂、腕部、腿部与鞋形变化比几何小人完整；比例明显修长，普通步态自然度仍需审阅。原作包含位图部件，不能直接通过现有矢量烘焙器。优先审阅，未采用。 |
| [Walking Character — Sutrisno_88](https://rive.app/marketplace/21534-40466-walking-character/) | 实际是花朵吉祥物；按形态排除，不将其卡通步态作为成人运动标准。 |
| [Nala Waving Animation — jade-944RX](https://rive.app/marketplace/21248-39923-nala-waving-animation/) | 拟人动物，排除。 |
| [Wave, Hear and talk — japarj](https://rive.app/marketplace/5628-11215-wave-hear-and-talk/) | 雪怪半身吉祥物，排除。 |
| [Assistant Character — HaiDo](https://rive.app/marketplace/20733-39021-assistant-character/) | 立体猫形吉祥物，排除。 |
| [Working man — emanuelcabezas](https://rive.app/marketplace/21529-40731-working-man/) | 夸张卡通比例、披风及公文包，非普通空手步行，排除。 |
| [RP Walk Cycle — paulogomescsf](https://rive.app/marketplace/18020-33806-rp-walk-cycle/) | 大头短肢与夸张鞋手，排除。 |
| [Moving Character — parthasarathy.g.developer](https://rive.app/marketplace/22587-42260-moving-character/) | Q 版男孩半身；公开默认动作是 Hover，不作为成人挥手或行走，排除。 |

形态筛除项不声称通过真人步态审阅，也不为已不匹配的角色编造关节修正。官方源文件、作者、许可、哈希与渲染证据记录于 [review-evidence.json](../site/src/assets/cc-character-review/review-evidence.json)。

明确侧身要求后又补看五项原作：alisketch 的 Character Walk 是持火把的 Q 版女巫；Skyl4rk 的 Walking cycle 是方块机器人；The Happy Walker 为教程式大头短肢；Yellow Old man 为夸张老者细腿靴子步态；little walk 为抽象拆分头部、夸张靴子和弹跳风格。它们均未进入普通成人侧身步行的合格池；没有通过改装或镜像把形态不符的原作硬塞进官网。追加来源与原生时间线记录也包含在证据 JSON 中。

## animatedom 的复用可行性

此前 Canvas Lite 的文件加载未完成。完整 Canvas 2.45.0 则加载成功，读取到 Wave、Walk、Stop、Idle 等原生时间线，原作 Walk 的有效循环约 1 秒，Wave 约 2.92 秒。此次保留原作动作与比例；没有重绑定、投影重建腿部、修改关节或移植其他模型数值。

原速、四分之一速度和十轮原生循环均实际求值并渲染后编码。逐帧绘制探针在 31 次绘制中记录 155 次图像绘制；示例中的 HTMLImageElement 包括 286×526、258×107、167×473 原作部件。这是原作内含图像的证据，不能将其称为纯矢量。现有烘焙器会主动拒绝图像，故没有生成一份漏部件的“成功转换”。

进入生产之前仍需：确认这种修长人物风格及原作动作可接受，再选择保留原作图像部件的转换实现或继续筛选。不能以当前原生 Rive 预览替代最终 Lottie 验收；也没有声称完整支撑期二维接触误差达到 1px。

## 已实施的独立修复

- 播放适配器从素材自身的 `fr` 和连续动作标记读取帧率、起步／循环／停步／站姿区间；移除 60fps 和 18／78／91／109 等固定帧号。缺失或不连续标记保留静态回退，并允许重播重试。
- 静态图片使用居中 `contain`，与 Canvas 的等比适配一致。
- 当前海报从当前 Lottie 的 `rest` 帧重新渲染，修复旧原作站姿与改编站姿不同的问题。`node scripts/hitu/render-character-poster.mjs --check` 比较实际渲染像素，而非只比较文件名或元数据。
- 官网保留已接受的米色挥手；旧行走折叠为历史对照，候选片段记录筛选结果。接口、默认暂停、可见性及减弱动效策略不变。

## 验证

本轮检查保留原有未提交修改，没有购买、发布、提交或推送。运行时和资源包的检查通过，不等于缺失的行走动作通过自然度验收。

| 检查 | 实际结果 |
| --- | --- |
| `pnpm exec vitest run tests/hitu-character-runtime.test.ts tests/hitu-character.test.tsx` | 21 项通过，退出 0；覆盖帧率、动作标记、播放／暂停／循环、完成回调、卸载、可见性与减弱动效。 |
| `pnpm exec vitest run tests/motion-docs-contract.test.tsx --exclude '.workbuddy/**'` | 13 项通过，退出 0；双语 demo ID、13 项筛选记录、显式播放及实际慢放资源切换。 |
| `pnpm exec vitest run tests/hitu-cc-assets.test.ts --exclude '.workbuddy/**'` | 1 项通过，退出 0；检查现用资源、许可与署名。 |
| `node scripts/hitu/render-character-poster.mjs --check` | 退出 0；海报与实际 Lottie rest 帧的 RGBA 像素一致。 |
| `pnpm exec tsc --noEmit -p docs/site/tsconfig.source.json`、`pnpm exec tsc --noEmit -p tsconfig.tests.json` | 均退出 0。最初误用了不存在的 `tsconfig.docs.json`，该次退出 1，不计为通过。 |
| 聚焦 `oxlint` 与 verification-policy 的 52 项回归 | 均退出 0。 |
| `pnpm run build:lib`、冻结 tarball 的独立安装与 `scripts/test-package-imports.mjs` | 退出 0；11 项原生 ESM／CJS、SSR、CJS 浏览器懒加载、包内容与许可证检查通过。 |
| 冻结 tarball 的独立文档消费者 | 类型和生产构建通过；18 项浏览器用例全部通过，0 跳过、0 失败、0 重试。覆盖两主题、390／1440px、方形与横竖矩形、站姿切换、加载失败、多实例、循环和离屏恢复，以及中英文候选视频。 |
| 同一 tarball 的 dashboard／docs／homepage 模板消费者 | 三个模板各自独立安装、类型检查、构建通过；模板浏览器检查通过。 |
| `pnpm run docs:llm:generate`、`pnpm run docs:llm:check` | 真实文档构建生成 124 路由 × 两语言；只读确定性检查无漂移，退出 0。 |
| `pnpm run docs:readme:screenshots`、`pnpm run docs:readme:screenshots:check` | 8 页 × 两主题生成及只读检查通过，退出 0。 |

安装包浏览器首轮有两项失败及一项重试：旧行走折叠后，加载失败测试没有先展开；单独的挥手卡片变大，多实例测试把另一个实例滚出视口。已约束卡片宽度，并让多实例检查同时保持两个实例可见、加载失败检查显式展开历史对照；随后完整 18 项通过。没有通过删除可见性断言来掩盖问题。

验证入口的最终精确路径 dry-run 退出 0，但仍发现归档副本与共享文档依赖，过选为 343 个单元文件、62 个浏览器 spec 和全站路由。没有执行这份宽泛计划，采用上表聚焦等价检查。普通 Vitest 路径过滤也曾同时选中 `.workbuddy/` 归档测试，因归档缺少相对导入而退出 1；根目录当前测试本身 13 项通过，随后用官方支持的附加 [`--exclude`](https://vitest.dev/config/exclude) 明确排除归档，命令退出 0。归档文件未被删除或修改。

本地完整记录在 `.scratch/hitu-character/cc-selection-2026-10-29/`：`verification-plan-final.txt`、`packaged-browser-initial-failure.json`、`packaged-browser.json`、`final-package-validation.json`、`final-packaged-browser.log`、`final-visual.json` 和 `package-size.json`。三个模板证据为 `.scratch/template-package-cc-selection/summary.json`。这些是本地审阅证据，不作为发布内容。

## 包体与播放观察

冻结安装包为 **26,791,278 B**，SHA-256 `2edb41e140527d541d0f7b10ad9deddd6b67a6dd3a9be51fbfdaf315ed06a9a3`；相对此前本地 Lottie tarball 增加 18,352 B。真实站姿海报从 11,912 B 增至 19,478 B，内联在入口中。ESM 入口从 880,254 B 增至 890,398 B，CJS 从 732,452 B 增至 742,584 B；运行时适配器从 2,648 B 增至 3,789 B。现有 wave／walk JSON 分别为 857,096／1,900,342 B，没有更换或增大。候选视频、Rive 源工程、Rive WASM 均不在实际 npm 包中。

本机无网络限速的 Chromium／Vite 开发预览，390／1440px 和两主题各取一次冷上下文：请求前到 ready 为约 **223–265ms**；每次观察 135–136 次实际 Canvas 清屏绘制，间隔中位数约 **16.6–16.7ms**，p95 约 **18.1–18.6ms**。这是本机短时绘制观察，包含按钮操作开销，不能代表生产设备的硬件显示帧率，也不证明人物运动自然。静态及动画等比适配的边界比较误差不超过 1px；这项结果只针对站姿切换，不代表行走全程接触残差合格。

## 预览退出与未完成项

使用独立端口的最小无动画页面，复现过断言通过后托管 Playwright WebServer 等待退出。对本次探针所属进程树执行与 Playwright 相同的 Windows `taskkill /T /F` 后结束；增加命令追踪的第二次最小运行则正常退出。现有证据尚不能确定间歇性根因，没有据此修改公共进程管理。最终安装包检查由父进程持有随机端口预览，并在浏览器结束后关闭连接和服务器，完整退出 0。

此前全站包验收的 `ERR_NETWORK_IO_SUSPENDED`、未执行用例及退出挂起，仍保留为历史未完成记录；本轮通过的是人物路由和实际安装包的聚焦验收，不是全仓通过。

**仍缺合格的侧身行走原作及其生产转换。** 待选中原作后，才能继续转换轮廓／位图／遮挡核对、完整二维脚地接触和起停质量检查。当前没有以简化模型关节、几何变装或新编步态填补该空缺；不扩展其他人物动作。


## 正式文档迁出后的审阅归档 / Archived source review

当前人物示例使用已验收的米色挥手与 Haider 连续侧身行走。十三项历史候选及预览保存在本审计中。

The accepted greeting and Haider continuous walk appear in the current component examples. The thirteen historical candidates and preview references are retained here.

| Work / creator | 中文记录 | English record |
| --- | --- | --- |
| [Walk Cycle — animatedom](https://rive.app/marketplace/9779-18650-walk-cycle/) · CC BY 4.0 | 未采用：行走未获认可；挥手保留米色现版。此原作比例修长，含位图部件，未转为生产 Lottie。 | Not adopted: the walk was not accepted; the beige-shirt greeting is retained. This original has elongated proportions and bitmap parts, with no production Lottie conversion. |
| [Walking Character — Sutrisno_88](https://rive.app/marketplace/21534-40466-walking-character/) · CC BY 4.0 | 淘汰：花朵吉祥物，不是人物插画。 | Excluded: a flower mascot rather than a human illustration. |
| [Nala Waving Animation — jade-944RX](https://rive.app/marketplace/21248-39923-nala-waving-animation/) · CC BY 4.0 | 淘汰：拟人动物，不符合成人插画。 | Excluded: an anthropomorphic animal, outside the adult illustration style. |
| [Wave, Hear and talk — japarj](https://rive.app/marketplace/5628-11215-wave-hear-and-talk/) · CC BY 4.0 | 淘汰：雪怪半身吉祥物。 | Excluded: a half-body yeti mascot. |
| [Assistant Character — HaiDo](https://rive.app/marketplace/20733-39021-assistant-character/) · CC BY 4.0 | 淘汰：立体猫形吉祥物。 | Excluded: a shaded cat-like mascot. |
| [Working man — emanuelcabezas](https://rive.app/marketplace/21529-40731-working-man/) · CC BY 4.0 | 淘汰：夸张卡通人物，带公文包与披风。 | Excluded: exaggerated cartoon proportions with a briefcase and cape. |
| [RP Walk Cycle — paulogomescsf](https://rive.app/marketplace/18020-33806-rp-walk-cycle/) · CC BY 4.0 | 淘汰：大头短肢，鞋手夸张。 | Excluded: oversized head, short limbs and exaggerated hands and shoes. |
| [Moving Character — parthasarathy.g.developer](https://rive.app/marketplace/22587-42260-moving-character/) · CC BY 4.0 | 淘汰：Q 版男孩半身，原动作是悬停交互。 | Excluded: a chibi half-body boy with a hover interaction. |
| [Character Walk — alisketch](https://rive.app/marketplace/26246-49068-character-walk/) · CC BY 4.0 | 追加筛除：Q 版女巫，持火把与披风。 | Additional exclusion: a chibi witch carrying a torch and wearing a cape. |
| [Yellow Old man — crixantus1](https://rive.app/marketplace/5704-11148-yellow-old-man/) · CC BY 4.0 | 追加未采用：侧身老者，但细腿、靴子和抬腿幅度夸张，不作为普通人物步行成品。 | Additional work not adopted: a side-view older man with exaggerated thin legs, boots and leg lift; not selected as ordinary walking. |
| [The Happy Walker — Akitha_Madusanga](https://rive.app/marketplace/16154-30424-the-happy-walker/) · CC BY 4.0 | 追加筛除：教程式大头短肢，鞋手简化。 | Additional exclusion: tutorial-style oversized head and short limbs with simplified hands and shoes. |
| [Walking cycle — Skyl4rk](https://rive.app/marketplace/4233-8769-walking-cycle/) · CC BY 4.0 | 追加筛除：方块机器人，非成人插画。 | Additional exclusion: a block robot rather than an adult illustration. |
| [little walk — faurafaure](https://rive.app/marketplace/20006-37641-little-walk/) · CC BY 4.0 | 追加未采用：夸张靴子、抽象拆分头部与弹跳风格，尚不符合普通侧身步行。 | Additional work not adopted: exaggerated boots, an abstract separated head and bouncy styling, outside ordinary side-view walking. |

[Wave](../site/src/assets/cc-character-review/animatedom-wave-normal.mp4) · [Wave quarter speed](../site/src/assets/cc-character-review/animatedom-wave-quarter.mp4) · [Walk](../site/src/assets/cc-character-review/animatedom-walk-normal.mp4) · [Walk quarter speed](../site/src/assets/cc-character-review/animatedom-walk-quarter.mp4) · [Ten cycles](../site/src/assets/cc-character-review/animatedom-walk-ten-loops.mp4)

[Archived preview source](./attachments/hitu-candidates.example.tsx.txt) · [Creator and license evidence](../site/src/assets/cc-character-review/review-evidence.json)

# CC 人物动画替换验收（2026-10-26）

> 后续用户视觉复审未通过：当前 `Walk` 不符合普通真人步态，`Hello` 仍需补足自然协同。本页记录的通过项仅限功能、打包、布局与文档，不是人体运动质量验收。见[真人参考复审](./human-motion-reference-review-2026-10-26.md)。

采用 Raihan_DesignPX 的 [Expressive Character Animation Showcase: Hello, Walk Cycle, Angry & More!](https://rive.app/community/files/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/)，许可为 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。`HituCharacter` 保留公共接口，`wave` / `walk` 调用同一人物原作的 `Hello` / `Walk`；HiTu 静态人物图库继续独立保留。

## 素材与行为

- 原始 `.riv` 为 20,532 字节，SHA-256 `e906c409a828030b2b3ff0e64e3c4ef5291ea61fff42ffc21d6510a200527f29`；未修改几何、蒙皮、骨架、调色板、动作曲线或原状态机。
- 静态 PNG 为 512 × 512、11,912 字节，从原作 `Idle` 实际渲染得到；内联到包入口，避免静态回退图引入依赖 `import.meta.url` 的顶层初始化。
- 保留回到 `Idle` 后的 200ms 原作转场，完整单次约 2.55 / 2.73 秒；慢放只缩放时间推进。循环重复原作整段，包含起步和停步，不将它描述成无缝步态。
- 正常速度、四分之一速度、关键姿态图来自真实官网浏览器录制；已观看实际渲染关键帧。它们用于审阅原作的风格和动作，不构成医学步态或接地误差认证。
- 本机 Chromium 录制的四段视频，帧间隔中位数约 16.7ms、P95 约 16.8ms；汇总及编码记录见 `images/hitu-characters/capture.json`，原始帧时间戳保留在本地 `.scratch/hitu-character/review/`。编码帧率本身不作为运行性能证据。
- 旧自制 HiTu 源文件和历史审计保留，当前组件不再导入它们；旧 `contact.json` 不用于证明本次 CC 动画。

## 新鲜验证

| 范围 | 命令或证据 | 结果 |
| --- | --- | --- |
| 运行时、组件、素材、双语文档及验证策略 | 聚焦 6 个 Vitest 文件 | 71 项通过 |
| 静态图打包修正后的组件与文档 | 聚焦 3 个 Vitest 文件 | 22 项通过 |
| 类型 | `pnpm run typecheck`、`typecheck:docs`、`typecheck:tests` | 全部通过 |
| 本次代码与测试 | 聚焦 `pnpm exec oxlint` | 通过 |
| 源码官网行为与录制 | `hitu-character.spec.ts`、`hitu-character-review.spec.ts` | 7 项通过；双主题、390 / 1440px、十轮、慢放、失败回退 |
| 实际 tarball 的包入口 | 现有 `scripts/test-package-imports.mjs` | 11 项通过，含原生 ESM / CJS、SSR 水合、本地 WASM / 动画、按需加载与署名 |
| 独立冻结文档消费者 | 原有 `buildDocsConsumer`、`checkDocsConsumer(..., { corpusOnly: true })` | 构建及完整双语语料检查通过 |
| 冻结安装包的人物路由 | 原有 `hitu-character.spec.ts` 与 `docs-layout.spec.ts`，独立端口 | 9 项通过；行为双主题窄宽屏，布局保留 6 视口 × 双主题 |
| 三个独立模板消费者 | `node scripts/test-template-package.mjs` | dashboard / docs / homepage 的安装、类型、构建与 3 个便携包浏览器用例通过 |
| 生成文档 | `pnpm run docs:llm:generate`、`docs:llm:check` | 248 页；无漂移 |
| README 图集 | `pnpm run docs:readme:screenshots`、对应 `:check` | 8 页 × 双主题，共 16 张；只读复查通过 |

安装包中的动画 SHA、内联 PNG、双语署名和三个模板使用相同 tarball 的核验，记录于本地 `.scratch/hitu-character/cc-final-evidence.json`。冻结包行为与布局的 JSON 记录位于 `.scratch/hitu-character/cc-package-evidence/`。

## 发现、修复与验证范围

首次实际包检查发现，外置 PNG 的顶层 URL 初始化会使 IIFE 消费者水合失败；按 Vite 的 `?inline` 资源机制修复后，11 个包入口用例全部通过。随后完整包入口在尚未重新生成的 5 个文档输出处停止；已显式生成并复查，独立冻结包语料也已通过。配置路由筛选 JSON 和独立端口时发生的两次启动失败均未执行页面用例，修正后保留了 9 项完整通过的证据。

统一验证规划器对新增二进制、说明文档和共享文档注册表回退到全库单元、全站浏览器及网站检查。补齐新文件读取测试的间接输入后，本次按仓库规则执行上述现有聚焦检查；未将此前大量无关修改纳入验证，也未运行无关的完整浏览器 / 网站套件。完整 `test:package` 命令不被报告为整套通过，其停止后的相关契约由冻结消费者的完整语料、目标路由和实际包入口检查覆盖。

`CREDITS.md`、英文版及第三方声明记录作者、作品、来源、许可与本地适配范围。未提交、推送或发布。

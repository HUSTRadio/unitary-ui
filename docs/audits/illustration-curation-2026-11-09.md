# 插画预设精简与开箱即用示例

起点为 `4ee00739`，工作区干净。本轮按用户要求删除坐姿工作、云端上传和讲解演示，同时调整实时实例与代码展示。

## 实现

- `IllustrationScene` 公开场景收敛为 `analytics`、`security`、`message`、`reading`。删除 `working`、`upload`、`presenting` 的编排、生产资源和相关预览，双语 API、指南、署名与生成语料同步更新。静态 HiTu 插画保持现有范围。
- 实时实例和首页插画采用已获接受的消息送出预设。该选择由本次实现确定，使用 `IllustrationScene scene="message"`，保留播放、暂停、重播和循环控制。
- 七个人物与场景动画逐项提供可展开、可复制的公共组件示例，分别使用 `IllustrationCharacter` 或 `IllustrationScene`。18 款静态插画也提供相应公开标签示例。集合页隐藏整段示例容器源码。
- `DemoShowCode` 使用公开国际化上下文，支持独立样式指南和文档应用。动画与 Lottie 继续按需加载，运行时与依赖保持原有接入方式。

## 挥手候选

新候选 [Waving — Akshay V Prabhu](https://lottiefiles.com/free-animation/waving-rUy2cDYpcP) 为黄色上衣、蓝紫长裤的平涂人物，页面标注 Lottie Simple License。已取得公开原稿，检查为纯矢量，生成原速、四分之一速度和十轮循环对照。预览将原作画布从 1000×800 扩为 1400×2000，显示原稿内已有的全身部件，保留原作关节与时间线。候选尚待用户视觉选择，生产挥手仍为现有 Raihan 版本。

同时检查了 Olena Tieriekhova 的 Hello、Aman Jha 的 Wave hello 和 Piedro Rockembach Nunes 的 Waving。前者偏黑白线描，后两者人物夸张或构图不符，均未进入接入阶段。

## 新鲜验证证据

检查日志保留在 `.scratch/illustration-curation-2026-11-09/`。该目录为本地验证输出，未纳入提交。

| 检查 | 结果 |
| --- | --- |
| 聚焦 Vitest，运行时、预设、来源、文档、双语与导出契约 | 8 个文件、73 项通过 |
| Playwright，四类场景、三个人物、实时实例、逐项代码与剪贴板 | 71 项通过，6 项既有无障碍台账用例仍跳过 |
| 插画路由布局 | 3 项通过，覆盖既有主题与视口矩阵 |
| 文档和测试 TypeScript、库和文档构建、lint | 通过，既有 lint 警告保留在日志 |
| HiTu 拆层与 Lottie 原稿准备确定性 | 通过 |
| 阅读与消息的轻量渲染保真 | 每项 64 个实际采样帧逐像素一致 |
| 实际安装包 ESM/CJS、SSR、水合、按需加载、许可及删除资源检查 | 18 项通过 |
| dashboard、docs、homepage 独立 tarball 消费 | 三个模板的类型、构建与浏览器检查通过 |
| 包预算 | 通过，tarball 为 27,108,830 字节，比起点减少 328,840 字节 |
| README 截图 | 完整 8 页、浅深色共 16 张重新捕获并只读复查，实际更新动效页两张 |
| 场景截图与哈希 | 四类场景、浅深色、390/1440px 共 16 张刷新 |
| 双语 LLM 语料 | 从真实冻结文档构建生成完整 260 页并通过确定性检查 |

使用的入口包括 `scripts/run-locked-script.mjs` 下的 `build:lib`、`typecheck:docs`、`typecheck:tests`、`lint`、`test:templates:package`、`docs:readme:screenshots`、`docs:readme:screenshots:check`、`docs:llm:generate`、`docs:llm:check`，以及既有 Playwright 配置和安装包检查脚本。原稿准备、拆层和渲染保真使用 `scripts/illustration/` 下的对应脚本。

精确路径 dry-run 因共享文档壳层、媒体删除和未关联来源路径，建议全量回退。本轮采用上述聚焦命令覆盖实际受影响契约。全站浏览器、全部单元测试和独立官网全矩阵未执行，本轮记录限定于表内范围。

## English

Starting from clean commit `4ee00739`, this change removes the working, upload and presenting animation presets and their production resources. Four scene identifiers remain. The live example now uses the approved message preset, an implementation choice made in this task. Every retained animation and static illustration has an individual, copyable public-component example. Collection implementation source is hidden from the code panels.

All 73 focused unit/documentation checks, 71 executed browser cases, route layout checks, 18 installed-package checks and three independent template consumers passed. Six existing accessibility-ledger browser cases remain skipped. Builds, types, lint, resource determinism, renderer fidelity at 64 frames per resource, package budgets, the complete README screenshot recheck and full 260-page corpus determinism passed. The package is 27,108,830 bytes, decreasing by 328,840 bytes.

Akshay V Prabhu’s Waving is available for visual selection with original-speed, quarter-speed and ten-loop previews. Only the canvas is expanded to expose the existing full-body artwork. This candidate has not replaced the current production wave. Full-repository unit coverage, all-site browser coverage and the separate website matrix were outside this task’s focused verification scope.

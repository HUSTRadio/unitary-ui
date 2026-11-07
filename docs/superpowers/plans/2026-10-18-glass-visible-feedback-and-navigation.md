# Glass 可见交互与固定导航透射修复

历史计划。当前 Glass 实现与参数以 [CREDITS](../../../CREDITS.md) 和组件源码为准。

Historical plan. Current Glass implementation and values are documented in [CREDITS](../../../CREDITS.md) and component sources.

日期：2026-10-18。状态：实现完成，Chrome 与行为验收通过；跨引擎原生模糊像素及全量性能仍待补齐。起点：`c73c4c73` 加现有未提交工作。

## 本轮问题与范围

用户反馈：交互光效不可见、按钮 hover 不过渡、fixed/hover 功能层显得完全实色；明确优先顶栏及其悬浮面板。保留此前增透参数、三档用途、无公共 props 变更和均匀基材。

- 真实材质页的内部按钮共享 Dense 外层，无法获得独立 SVG 交互滤镜；原反馈仅覆盖可独立采样的表面。
- hover 替换 `background-image` 渐变，而实际 `background-color` 不变，因此颜色 transition 无法插值。
- 顶栏仅 1px 模糊；SiteNavigation hover 面板没有接入 Glass 材质，且在顶栏范围之外，不能与顶栏共享采样。

起始 210 个已修改/未跟踪文件的哈希与 diff 保存在忽略目录 `.scratch/glass-feedback/`。保护既有工作，不提交、不推送。

## 实现

1. 保持 SVG 结构光学，补充局部 CSS Schlick 轮廓近似，覆盖嵌套控件和实际 Firefox/WebKit 回退。方向在一帧内合并，有界法线变化，按压冻结接触方向；不新增背景采样、不移动文字/布局，不使用径向追光。
2. 按钮状态改为均匀背景颜色插值，保留作者 transition、hover/active 颜色、禁用、取消与减少动效优先级。
3. Navbar 由独立背景层采样，宿主保留清晰前景；SiteNavigation 外伸的 hover 面板独立 Dense 透射。`--material-texture-glass-overlay-blur` 默认 8px，普通透镜基准仍 1px。作者明确接管背景、滤镜、before 或 static 定位时不抢占装饰层；作者滤镜接管后退出材质采样。Solid/Acrylic/Aero 的默认外观不变。
4. 保留 Navbar 隐藏/恢复、移动 Sheet、Escape 与焦点归还。继续遵守强制颜色及减少透明度回退。

Backdrop Root 与裁切排查参考 [Filter Effects Level 2 草案](https://drafts.csswg.org/filter-effects-2/#BackdropRoot)。其定义仍是草案，最终以实际浏览器像素证据为准。

## 验收与记录

- 使用真实 `/materials` 页面，验证 hover 中间帧、方向改变的可见轮廓像素、中心文字稳定；真实 Firefox/WebKit 浅深主题。
- 固定 Navbar 与 hover 菜单：六视口、浅深主题；滚动背景确实透过；关闭模糊的像素对照；键盘与作者样式、辅助设置。
- 定向单元、类型、构建、token、双语文档确定性、受影响截图和三个模板。审阅精确路径的统一验证计划，保留范围保护。
- 先前 324 次性能矩阵因主机中断和 Solid 对照失标而未完成；本轮不将旧结果标记通过，不以视觉修复代替完整性能证据。

### 实际命令与结果

原始日志统一位于忽略目录 `.scratch/glass-feedback/`。生产测试使用冻结的 `artifact-v2/`，不依赖热更新。

| 检查 | 实际命令或范围 | 结果及日志 |
|---|---|---|
| Token | `pnpm run tokens:generate`；构建与类型检查内的 `tokens:check` | 退出 0；新增 overlay blur 元数据，其余默认值保留 |
| 生产文档 | `UNITARY_DOCS_TEST_FIXTURES=1 pnpm run build:docs` | 退出 0；`build-final.log`，含私有导航验收场景 |
| 定向单元 | `pnpm run test -- tests/glass-interaction.test.tsx tests/glass-runtime.test.ts tests/navbar-api.test.tsx tests/website-navigation.test.tsx tests/texture-materials.test.ts tests/texture-docs.test.tsx tests/glass-optics.test.ts tests/glass-structure-response.test.ts` | 81 项通过，退出 0；`unit-verified.log` |
| 可见反馈与导航 | `pnpm run test:docs-layout -- tests/e2e/glass-feedback.spec.ts --retries=0 --max-failures=1` | 27 项通过、4 项受控跳过，退出 0；`feedback-verified.log`。包括真实嵌套按钮左右轮廓像素、hover 中间颜色、背景滚动与关闭滤镜对照、局部 token/预设、辅助设置恢复、作者覆盖、无重建及空闲 RAF |
| 光学与导航回归 | 同一冻结产物执行 `glass-structure-response.spec.ts`、`glass-optics.spec.ts`、`glass-stability.spec.ts`、`texture.spec.ts`、`website-shell.spec.ts`，`--retries=0 --max-failures=1` | 164 项通过，退出 0；`browser-remaining.log`。包含三档、六视口、浅深主题、DPR 1/2、四角、中心/前景稳定、对比度、Portal 与生命周期 |
| Aero 保护 | 最初合并浏览器批次中的 `glass-controls.spec.ts` | 33 项逐项通过；该批次整体退出 1，原因与后续复测见下文。未把批次记为通过 |
| 布局与截图 | `UNITARY_VERIFY_ROUTES='["/materials","/components/site-navigation"]' pnpm run test:docs-layout -- tests/e2e/docs-layout.spec.ts --retries=0 --max-failures=1` | 55 项通过，退出 0；`layout-final.log`，保留脚本固定的其他截图/浮层检查 |
| README | `pnpm run docs:readme:screenshots:check` | 8 页 × 2 主题通过，退出 0；`screenshots.log`，无管理资产漂移 |
| 类型与 lint | `pnpm run typecheck`、`typecheck:tests`；对任务 TS/TSX 执行 `pnpm run lint --` | 均退出 0；`typecheck-final.log`、`typecheck-tests-latest.log`、`lint.log`、`lint-latest.log`。文档类型同时由生产文档构建检查 |
| 生成语料 | `pnpm run docs:llm:generate`、`pnpm run docs:llm:check` | 248 页生成并通过无漂移检查，均退出 0；`llm-generate.log`、`llm-check.log` |
| 三个模板 | `pnpm run typecheck:templates`、`build:templates`、`test:templates` | 类型、公共库及模板生产构建退出 0；浏览器 84 项通过，退出 0；`templates-*.log` |
| 统一验证 | 27 个精确任务路径执行 `pnpm run verify -- --dry-run`，审阅后执行 `pnpm run verify --` | dry-run 退出 0；执行退出 2、`BLOCKED_SCOPE`，无检查执行；`verify-plan-final.log`、`verify-execution.log` |

统一验证报告：`.scratch/verification/50607162-7cf9-4365-a8a3-6cf5bfdbf039/summary.json`。规划器因共享 CSS 与未映射新浏览器用例选择全量单元、全站浏览器和包验收，保留该保护并采用上述明确覆盖的定向命令。未更改验证器，也未使用 `--full` 或 `--allow-broad`。本轮没有包入口、依赖或归档清单变更，不执行独立 tarball 验收；公共样式消费者由三个模板和库构建覆盖。官网进度条与 FullPageScroller 未改动，不扩大到整站官网验收。

### 失败、修正与证据边界

- 最初原生 Firefox/WebKit 导航像素检查失败：滤镜声明存在但像素不变。分别排除了 isolation、transform、定位和祖先边界，并验证文档画布及显式条纹兄弟背景的独立模糊对照，本机两种引擎仍未绘制原生 backdrop blur。`fallback-probe.json`、`fallback-control.log`、`fallback-sibling-control.log` 保留结果。最终用例只在独立对照无法绘制时跳过，并附带能力结果；4 项原生模糊像素证据仍未完成。真实两引擎的局部轮廓反馈、状态行为及 CSS 门禁已通过。
- 首次合并批次为 66 项通过、2 项失败、4 项跳过、156 项未执行，退出 1（`browser-regression-final.log`）。失败分别来自把其他独立表面初始编码计入稳定交互，以及旧用例要求 hover 渐变图片。改为等待实际独立表面 live/renderer 就绪，并验证可插值的实际颜色；`probe-corrected.log` 2 项退出 0，随后完整反馈文件及其余回归均重新验证。相关失败截图和 trace 保存在 `failed-regressions/`，没有将失败批次改写为成功。
- 初次文档单元的两个旧短句断言也已同步为透镜/overlay 两档模糊描述，最终 81 项完整定向单元退出 0。初次 Firefox/WebKit 手动启动继承 Chromium channel 的配置错误已修正为独立 engine launch，日志保留。
- 本轮既有已预热脚本滚动冒烟中，三档 Glass 的页面帧调度 P95 均为约 16.8ms，采样无超过 50ms 长任务（`warmed-scroll.json`，源为 `.scratch/texture/frame-times-.json`）。该测试每档 180 帧、程序滚动且有明确 500ms 预热，只作为回归冒烟；不是 GPU 呈现时间、INP，也不代替原生输入、首交互或三次独立运行的完整性能验收。
- 先前 324 条性能矩阵的中断、失败和 Solid 对照异常保持原状，仍未完成；本轮未重跑或覆盖旧结果。
- 模板输出仍含已存在的 ResizeObserver 通知警告，当前 84 项通过；相同消息也见前轮 `.scratch/glass-transmission/test-templates-final.log`，未扩展修改无关组件。

### 任务文件

精确清单同时保存在 `.scratch/glass-feedback/task-files.json`；其余起始修改不属于本任务覆盖声明。

```text
CHANGELOG.en.md
CHANGELOG.md
docs/llm/index.json
docs/llm/pages/en-US/api/tokens.md
docs/llm/pages/en-US/components/site-navigation.md
docs/llm/pages/en-US/materials.md
docs/llm/pages/zh-CN/api/tokens.md
docs/llm/pages/zh-CN/components/site-navigation.md
docs/llm/pages/zh-CN/materials.md
docs/site/build/glass-regression-fixture.css
docs/site/build/glass-regression-fixture.tsx
docs/site/src/components/docs-materials-texture.tsx
docs/site/src/content/component-guides/guides-23-website.ts
docs/superpowers/plans/2026-10-18-glass-visible-feedback-and-navigation.md
src/components/ui/navbar.tsx
src/components/ui/site-navigation.tsx
src/lib/glass-interaction.ts
src/lib/glass-runtime.ts
src/lib/token-catalog.ts
src/styles/index.css
tests/e2e/glass-feedback.spec.ts
tests/e2e/glass-optics.spec.ts
tests/glass-interaction.test.tsx
tests/glass-runtime.test.ts
tests/navbar-api.test.tsx
tests/texture-docs.test.tsx
tests/texture-materials.test.ts
```

截图：`.scratch/glass-feedback/topbar-light.png`、`topbar-dark.png`。最终工作区哈希、暂存区与产物摘要记录在 `.scratch/glass-feedback/integrity-final.json`。不提交、不推送。

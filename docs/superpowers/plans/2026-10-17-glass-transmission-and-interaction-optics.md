# Glass 增透与结构交互光学

历史计划。当前 Glass 实现与参数以 [CREDITS](../../../CREDITS.md) 和组件源码为准。

Historical plan. Current Glass implementation and values are documented in [CREDITS](../../../CREDITS.md) and component sources.

日期：2026-10-17。起点：c73c4c73。更新：2026-10-18。状态：实现与功能回归完成；完整性能验收未完成。

## 已确定的契约

- Clear 填充 16%/26%、吸收 .04、粗糙度 .18；Regular 40%/56%、.06、.22；Dense 82%/90%、.08、.32。
- 均匀基材；1px 模糊、IOR 1.5、厚度 1 及现有安全折射约束不变。Regular 用于已验证背景，复杂背景提供独立均匀衬底或采用 Dense。
- 无新公开 props，保留材质身份、偏好迁移、局部 token、resetTokens 和作者样式优先级。
- 覆盖 secondary Button/ButtonLink、卡片 Radio、Toolbar、secondary Tabs、Switch、Toggle。Toggle 增强静态轨道，保留不透明滑块及其动画。
- Tabs/Switch 每项独立宿主；嵌套时共享外层采样。选中填充/语义色为独立均匀状态层，不进入贴图缓存。

## 实施

1. 记录已有 180 个文件的状态与哈希于忽略的任务目录；不纳入提交。先增加定向数学、生命周期和交互回归。
2. 更新预设及 CSS/SVG 平面合成一致性。保留 Snell、Fresnel、GGX/Smith、连续法线、中心零位移及采样防折叠。
3. 按需共享静止、四方向及按压反射基图；法线方向响应不超过 3°。同一背景管线合成膜、状态和反射，反射在线性光空间凸混合，位移编码保持 sRGB。
4. 逐表面轻量滤镜隔离输入。按压位移比例 .92…1；指针只更新系数，无 PNG 编码或全局扫描。构建分片不超过 4ms、逐图解码后发布，最后引用释放资源。
5. 作者事件可取消；Radio 保留无滚动聚焦。精细指针方向、触摸按压、原生键盘语义、受控/非受控及表单重置保持一致。统一 useMotionReduced；辅助设置及卸载清理，无持续空闲 RAF。

## 验收

- 纯数学、全区间采样方向、均匀 RGBA、默认中心 CSS/SVG 一致、前景/布局/作者 transform 稳定、同键独立响应。
- 实际控件、Portal、StrictMode、多根、取消、局部 token、缩放和真实 Firefox/WebKit 回退。
- 六视口、浅深主题、DPR 1/2，网格/摄影/黑白；推荐场景正文 4.5:1、必要标识 3:1。
- 扩展生产测量到 Tabs/Switch/Toggle；每条件三次。保留首次真实输入和冷构建，稳定交互/滚动各至少 5 秒，P95≤20ms、无>50ms长任务、零贴图重建；空闲一秒无持续 RAF。不得用截图或隐含等待预热首次输入。
- 同步双语文档、Changelog、生成语料、受影响截图及三个模板。精确任务路径 verify --dry-run 后执行适用检查；BLOCKED_SCOPE 时保留保护并使用明确的定向等价覆盖。

## 执行记录

起始快照：`.scratch/glass-transmission/starting-status.txt`、`starting-hashes.json`、`starting.diff`。已有 Tabs 和共享 CSS 的修改予以保留。不自动提交或推送。

### 2026-10-18 已完成的实现与检查

- 实现均匀基材增透、六张共享反射姿态图、逐实例滤镜系数、受限球面法线旋转及 .92…1 按压折射。输入不生成 PNG；平面法线不变化。
- Tabs/Switch 使用逐项表面；Toggle 只增强静态轨道。减少动效、增强对比度、禁用、作者背景/圆角和原生事件取消保留各自优先级。
- 最终产品构建固定在忽略目录 `artifact-final-2`，SHA-256 为 `f751be470222c4172b586b94d826129d1c558a965566585608989e71191334c6`。后续验收复用这份产物。
- 34 个任务文件记录在 `.scratch/glass-transmission/task-files.json`；除这些文件外，起始工作区内容保持不变。官网 CSS 已核对与起点字节相同。

以下日志均位于 `.scratch/glass-transmission/`，保留原始输出；不提交临时产物。

| 检查 | 实际命令或范围 | 结果 |
|---|---|---|
| 定向单元 | `pnpm run test --`：glass-optics、glass-structure-response、glass-runtime、glass-interaction、glass-performance、texture-docs、texture-materials、switch-api、tabs-api、toggle-api、toggle-motion 对应测试文件 | 140 项通过，退出 0；`unit-final.log` |
| 测试清理后复核 | `pnpm run test -- tests/glass-runtime.test.ts`；固定产物运行 `pnpm run test:docs-layout -- tests/e2e/glass-structure-response.spec.ts --retries=0 --max-failures=1` | 13 项单元、16 项浏览器通过，均退出 0；`unit-cleanup-final.log`、`structure-cleanup-final.log` |
| 光学与真实浏览器 | `pnpm run test:docs-layout -- tests/e2e/glass-structure-response.spec.ts tests/e2e/glass-optics.spec.ts tests/e2e/glass-stability.spec.ts tests/e2e/glass-controls.spec.ts tests/e2e/texture.spec.ts --max-failures=2 --retries=0`，固定上述产物 | 177 项通过，退出 0；含真实 Firefox/WebKit 浅深回退、六视口、DPR 1/2、实际对比度与边缘像素；`browser-final.log` |
| 文档布局 | `UNITARY_VERIFY_ROUTES='["/materials"]'` 后运行 `pnpm run test:docs-layout -- tests/e2e/docs-layout.spec.ts --retries=0` | 53 项通过，退出 0；保留该文件中的固定浮层/截图检查；`layout-final.log` |
| 官网 | `pnpm run test:website`，包含生产构建 | 37 项通过，退出 0；`website-final.log` |
| 类型 | `pnpm run typecheck`、`typecheck:tests`、`typecheck:website` | 均退出 0 |
| README 截图 | `pnpm run docs:readme:screenshots:check` | 8 页 × 2 主题通过，退出 0，无图片漂移；`screenshots-final.log` |
| 语料生成 | `pnpm run docs:llm:generate` | 248 页生成成功，退出 0；仅预期材质页、token 页和索引变化 |
| 语料确定性 | `pnpm run docs:llm:check` | 无漂移，退出 0；`docs-llm-check-final.log` |
| Token | `pnpm run tokens:check` | 通过，退出 0 |
| 代码检查 | 对任务 TS/TSX/MJS 文件执行 `pnpm run lint --`，并复查清理转义后的两个测试文件 | 均退出 0；`lint-final.log`、`lint-cleanup.log` |
| 模板类型与构建 | `pnpm run typecheck:templates`、`pnpm run build:templates` | 三个模板均通过，退出 0；包含公共库生产构建 |
| 模板浏览器 | `pnpm run test:templates` | 三个模板共 84 项通过，退出 0；六视口、双主题、双语；`test-templates-final.log` |
| 统一验证器 | 对 `task-files.json` 中全部 34 个精确路径先运行 `pnpm run verify -- --dry-run`，再运行 `pnpm run verify --` | dry-run 退出 0；执行退出 2、`BLOCKED_SCOPE`，未执行检查。报告 `.scratch/verification/9335d4a7-68bf-4954-884e-619bac889c5a/summary.json` |
| 生产性能预检 | `node scripts/audit-glass-performance.mjs --artifact .scratch/glass-transmission/artifact-final-2 --output .scratch/glass-transmission/performance-preflight --profiles desktop-light-1 --textures glass --repetitions 1` | 六种用途 6/6 通过，退出 0；稳定阶段 P95 约 5.7ms。此项不是完整矩阵验收 |

验证器将 Glass 内部共享模块、CSS 及未映射的新浏览器 spec 保守扩大为 311 个单元文件、56 个浏览器 spec、全部布局路由和包验收。保留范围保护，以上定向回归、类型、文档/官网/公共库构建、截图和模板覆盖本任务；未更改导出、依赖、字体、许可证或发布入口，不因该回退执行无关包安装验收。未通过 `--full` / `--allow-broad` 绕过。

模板开发服务器记录了 `ResizeObserver loop completed with undelivered notifications`，日志原样保留。相关用例显式固定 Solid，ThemeProvider 仅在 Glass 时获取光学管理器；本轮未对该模板开发日志警告作根因结论，也未扩展修改模板。模板用例退出为 0，不将其描述成无日志警告。

### 完整性能批次：未通过

使用现有 `withPackageLock(..., "workspace-checks", ...)` 独占调用性能脚本的 `runAudit` 默认完整矩阵，与以下 CLI 参数相同，不与构建或其他浏览器任务并行：

```sh
node scripts/audit-glass-performance.mjs --artifact .scratch/glass-transmission/artifact-final-2 --output .scratch/glass-transmission/performance-final
```

- 计划 324 次，已独立落档 **91 次，其中 10 次异常**。运行目录：`.scratch/glass-transmission/performance-final/2026-10-17T23-47-39-542Z-91777d/`；`interrupted-summary.json` 明确记录 `complete: false`，全部失败和原始序列保留。
- 两次主机连接中断后，出现浏览器被测量超时关闭、触摸超时；相邻运行的启动时间跨越约两小时。未确认中断的操作系统原因，不将其判定为 Glass 实现缺陷。
- **Solid 对照也失标**：`080.json` 为 desktop-dark-2 / Switch / Solid，滚动 P95 **23.6ms**，交互阶段存在 >50ms 长任务。其他材质也出现超限，整个批次最高稳定阶段 P95 **30.4ms**。据此将该批标为测量条件不稳定，不能作为 Glass 达标证据。
- 主机 CPU 只读抽样曾为 74%，随后为 31%；可用物理内存约 3.7GiB。这些是环境观察，不构成对超限根因的确定归因。未终止其他应用或修改永久电源配置。
- 中断后曾在本次基准 Node 存活期间持有临时系统唤醒请求；它未能消除后续连接中断。结束批次时按仓库锁 PID 和进程创建时间核对，仅清理本次基准及其子进程；临时请求已自动释放，`wake-request.json` 记录 `released: true`。主动结束的测量命令退出 **255**，不视为通过。
- 不降低折射、分辨率、光学质量，不放宽 P95/长任务门限，也不以 6/6 预检替代完整矩阵。

**未完成项**：在可连续运行、Solid 对照稳定的主机条件下重新执行完整矩阵，保留三次独立重复、所有条件和所有失败；若 Solid 仍失标，继续诊断环境与采样条件。当前没有完整性能通过结论。

最终工作区完整性记录：`.scratch/glass-transmission/final-integrity.json`。34 个任务文件之外无意外变更、无缺失文件，暂存区为空，HEAD 仍为 `c73c4c73`。未提交、未推送。

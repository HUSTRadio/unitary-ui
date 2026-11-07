# HiTu 人物动画本地交付记录

本轮交付设计师挥手和产品经理空手行走两个标杆，使用原生 Rive 骨骼、时间线、IK、脚掌方向约束与颜色绑定。关节父子关系与绘制顺序分别维护。没有嵌入 Luau、文字、音频或自定义 Rive 运行时脚本。本地预览画面未出现品牌片头；这不代表已完成账户正式无片头导出。

截至 2026-10-23，按用户确认，本轮保留本地 RML 和预览；Rive 编辑器 `.rev` 导出与三个参考案例的可编辑 Remix 工程检查留待账户交付。当时已阅读公开说明与预览，未把它们记为已打开的可编辑工程，也未分发案例原画或曲线。作者、许可、改动及固定 HiTu 原画路径见[制作源说明](../../src/vendor/hitu/characters/SOURCE.md)。

2026-10-24 更新：`.rev` 已成功导出并完成本地与账户源文件往返验证，三个 Remix 的实际源码均已审阅。账户绑定后的正式运行时导出仍明确带水印，无片头交付待方案条件满足后完成；没有自动购买方案。编辑器视觉检查及后续结果见[账户交付记录](hitu-rive-handoff-2026-10-24.md)。以下表格保留前一轮本地预览与验证的历史证据。

## 可审阅产物

| 动作 | 正常速度 | 四分之一速度 | 关键姿态 |
| --- | --- | --- | --- |
| 设计师挥手 | [预览](../../images/hitu-characters/wave-normal.mp4) | [慢放](../../images/hitu-characters/wave-quarter.mp4) | [12 个姿态](../../images/hitu-characters/wave-key-poses.png) |
| 产品经理空手行走 | [预览](../../images/hitu-characters/walk-normal.mp4) | [慢放](../../images/hitu-characters/walk-quarter.mp4) | [12 个姿态](../../images/hitu-characters/walk-key-poses.png) |

视频来自官网组件的实际 Canvas 渲染，编码为 512 × 512、30fps MP4；保留了短暂预备和停稳画面。Rive 的制作时间线仍为 60fps。关键姿态按从左到右、从上到下排列。[帧间隔记录](../../images/hitu-characters/capture.json)来自同一浏览器捕获，包含记录开销。

可编辑矢量、RML、配置、调色绑定和导出文件位于 `src/vendor/hitu/characters/`。挥手 84 帧、1.4 秒；行走为 12 帧起步、60 帧双步循环、12 帧停步，共 1.4 秒。循环行走只重复双步段。普通和慢放状态机复用同一组曲线。

## 动作审阅

已检查正常播放、慢放、关键姿态及连续循环：挥手的肩、前臂、腕部错开启动；步态包含承重、经过、摆腿、落脚和回到站姿。检查中修正了过度屈膝的站姿，以及起步、停步时的脚部衔接。采样画面中未见关节裂缝、反折膝盖或明显肢体穿插；人物整体位置不随地面横移。

实际 CLI 渲染在 512px 画布上测量了平脚支撑期的鞋底与同一地面标记：帧 25、29、33、37、41 的相对横坐标分别为 -83、-84、-84、-84、-83.5px，最大漂移 **1px**；鞋底垂直漂移 **0px**。[原始测量](../../images/hitu-characters/contact.json)明确限定为平脚采样，不能替代脚跟、脚尖过渡及整体自然度的观看检查。

行走帧 71/131、72/132、73/133 相隔一轮的画面，RGB 通道平均差均小于 0.000017/255，没有通道差超过 10/255 的像素。实际网页另外检查挥手与行走各至少十轮连续循环、暂停冻结、恢复、完成事件和四分之一速度，避免只凭曲线数据判定。

## 组件与资源

`HituCharacter` 从包根导入，支持 `action`、`defaultPlay`、`loop`、`playbackRate`、尺寸、样式、可访问名称、`onPlay`、`onComplete` 与 `ref.play/pause/replay`。默认暂停、不循环。SSR、减弱动效和加载失败保留自然站姿；离屏与页面隐藏时冻结。颜色通过绑定更新，暂停时换色前后轮廓逐像素相同。

运行时为 `@rive-app/canvas-lite@2.45.0`，制作工具为官方 CLI 1.7.0。WASM 和 `.riv` 随包提供，首次可见播放请求才加载，不请求第三方 CDN。CommonJS 通过一个轻量 ESM 加载桥复用同一原生渲染器，避免浏览器把资源路径错误地解释为网页根路径。现有 `HituPlayer` 和四个静态人物资源接口保留。

采用相同代码与打包配置、仅移除新增人物组件运行时导出的隔离对照构建，测得入口增量如下。gzip 使用 Node 默认压缩设置；这是发布入口的增量，不代表所有应用经过摇树优化后的大小。

| 文件 | 原始大小 | gzip | 相对对照增量 |
| --- | ---: | ---: | ---: |
| ESM 主入口 | 1,010,491 B | 282,463 B | 150,026 B / gzip 61,165 B |
| CJS 主入口 | 862,266 B | 264,281 B | 148,238 B / gzip 60,984 B |
| `.riv` | 93,330 B | 48,290 B | 新增、首次播放加载 |
| WASM | 791,676 B | 328,810 B | 新增、首次播放加载 |

ESM 主入口的增量主要包含组件与 SSR 静态原画；Rive SDK 保持在异步渲染器依赖中。当前独立文档构建中的该异步块约 196kB、gzip 55kB。CJS 加载桥另为 140B。

本机 CLI 在 600 个 512px 行走渲染帧上，advance 平均 0.212ms、p95 0.487ms，render 平均 1.413ms、p95 2.851ms，WASM 内存增长 0 页。浏览器录制四段预览时 RAF 中位间隔约 16.7ms，p95 约 16.8ms。这些是本次本地测量，不是其他设备的性能保证。

## 验证证据

执行范围排除了开工前已有的无关修改，并逐个比较了已有跟踪文件的完整 Git 二进制补丁，未发现这些文件在本轮被改变。没有提交或推送。

| 检查 | 结果 |
| --- | --- |
| CLI `--verify` / `inspect --summary` | 0 错误、0 警告、无问题；两个画板，无脚本 |
| `node scripts/build-hitu-characters.mjs --check` | 原画、RML、静态站姿和清单无生成漂移 |
| 9 个定向 Vitest 文件 | 108 项通过，覆盖人物生命周期、原画转换、现有 HiTu、双语文档、构建与验证关联 |
| 最后打包配置回归 | 3 个文件、55 项通过；测试及文档 TypeScript 检查通过 |
| 源码网页 | 7 项通过，包括预览捕获及两主题、390/1440px、循环、暂停计时、减弱动效和失败回退 |
| 独立安装包 | 冻结安装、类型和构建通过；11 项包检查含 ESM/CJS SSR、CJS 浏览器按需播放、本地 WASM、许可和水合 |
| 安装包官网页面 | 9 项通过，含人物行为和 HiTu 路由 6 个视口 × 2 个主题的完整布局矩阵 |
| 三个模板消费者 | dashboard、docs、homepage 的独立冻结安装、类型、构建与浏览器验收通过 |
| 官网及 `/docs/` 构建 | 通过 |
| 文档生成与确定性检查 | 124 路由 × 2 语言，共 248 页；源码与独立安装包构建均无漂移 |
| README 截图生成与复查 | 8 个实际导航页面 × 2 个主题，共 16 张；复查无漂移 |
| 定向静态检查 / Git 空白检查 | 通过 |

已审阅精确任务路径的统一验证 dry-run。入口、依赖、配置和新的 RML/二进制资源触发保守回退，选择 317 个单测文件及全站 61 个浏览器文件，且包含无关网站交互。按照仓库范围规则，没有使用 `--full` 或 `--allow-broad` 扩大执行；以上定向命令、完整语料与截图校验、真实包和模板验收提供本轮受影响契约的证据。没有把全库检查标为通过。

## 复现入口

```sh
node scripts/build-hitu-characters.mjs --check
rive src/vendor/hitu/characters --verify
pnpm exec vitest run tests/hitu-character.test.tsx tests/hitu-character-authoring.test.ts
pnpm exec playwright test tests/e2e/hitu-character.spec.ts tests/e2e/hitu-character-review.spec.ts
node scripts/render-hitu-previews.mjs .scratch/hitu-character/review images/hitu-characters
```

预览编码需要本地 FFmpeg，可用 `HITU_FFMPEG` 指定其可执行文件；没有将工具二进制放入仓库。当日待账户交付的参考 Remix 检查与 `.rev` 导出已在 2026-10-24 跟进，当前状态见[账户交付记录](hitu-rive-handoff-2026-10-24.md)。

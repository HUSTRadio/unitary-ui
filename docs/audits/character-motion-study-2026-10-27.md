# 人物动作制作审阅（2026-10-27）

## 当前交付状态

已取得 Raihan_DesignPX 原作的可编辑 Remix，保留原始 RML / SVG，另制作了挥手与步态版本，并交付可编辑 `.rev`、正常速度和四分之一速度预览、关键姿态及十轮循环记录。修改已保存到用户新建的 Remix 副本，没有覆盖原先四个工程。

**正式替换仍未完成。** 对已绑定文件执行官方 `--publish=local` 后仍返回 `watermarked`。因此新 `.riv` 明确作为审阅输出保存，组件实际引用的原始 20,532B 资源及静态封面没有更换，也没有购买或升级账户。播放器适配器现已支持新状态机的原生 `Loop` 输入；旧文件的行为保持兼容。

来源、许可、改动和哈希见 [`SOURCE.md`](../../src/vendor/hitu/characters/expressive-study/SOURCE.md)、[`provenance.json`](../../src/vendor/hitu/characters/expressive-study/provenance.json) 和双语 CREDITS。原作与改作图形／动画均按 CC BY 4.0 署名，非本项目 MIT 图形资产。

## 动作设计

- 原画躯干接近正面。第一轮侧向跨步试作仍不协调，未采用；当前版本将腿部屈伸投影到纵深，保持原骨长和裤腿宽度，通过前后颜色区分避免交叉裤腿合成难辨色块。
- 使用原作的正面鞋形，补充鞋尖轮廓变化和小幅脚跟接触形状。支撑、摆腿、肩胯和头部响应分开编排；没有整体平移人物充当行走，也没有把其他角色的二维关节角度直接套用过来。
- 挥手保留原手部与表情绘制，缩为两次招手，加入轻微准备、重心转移、掌面转向和稍后跟随的头部响应，最后回到站姿。
- `Hello` 1.5s；`Walk Start` 0.3s；`Walk` 每个完整双步循环 1s；`Walk Stop` 0.5s。起停时间相对最初规格有所增加，用于完成支撑和收步。预览视频还含少量静止帧，因此视频时长不等于时间线时长。
- Rive 原生时间线、骨骼和约束承担动作；没有运行时自定义脚本。新增的生成脚本只用于制作 RML，简化关键帧时保留有限的通道误差。

## 真人参考与限制

继续使用前一份[真人动作审阅](./human-motion-reference-review-2026-10-26.md)中实际观察的 WVU 正常步态、Ketut Subiyanto 挥手和 NMu11er 持续挥手录像。参考用于阶段和协同关系分析，不把它们当作已标定的三维关节数据。没有把真人原片或参考帧分发到组件包中。

数学投影、编译通过和播放次数均不能替代自然度判断。当前交付是可观看和继续编辑的制作版，并不声称已完成主观自然度验收。

## 实际渲染证据

预览由 `@rive-app/canvas-lite 2.45.0` 实际解码导出的 `New Artboard` 并渲染 512px 帧，再编码为 H.264。导出文件本身仍带官方标记；所选画板的制作预览不构成无品牌导出证明。

| 产物 | 路径 |
| --- | --- |
| 挥手正常 / 四分之一速度 | [normal](../../images/hitu-characters/study-wave-normal.mp4)、[quarter](../../images/hitu-characters/study-wave-quarter.mp4) |
| 单次行走正常 / 四分之一速度 | [normal](../../images/hitu-characters/study-walk-normal.mp4)、[quarter](../../images/hitu-characters/study-walk-quarter.mp4) |
| 连续十轮后停步 | [video](../../images/hitu-characters/study-walk-ten-loops.mp4) |
| 关键姿态 | [挥手](../../images/hitu-characters/study-wave-key-poses.png)、[步态](../../images/hitu-characters/study-walk-key-poses.png) |
| 渲染、状态与接触记录 | [capture](../../images/hitu-characters/study-capture.json)、[states](../../images/hitu-characters/study-states.json)、[contact](../../images/hitu-characters/study-contact.json) |
| 编辑器源工程 | [character-motion.rev](../../src/vendor/hitu/characters/expressive-study/exports/character-motion.rev) |

实际状态记录：循环模式仅出现 `Walk Start → Walk`，持续十个循环后将 `Loop` 设为 false，才出现 `Walk Stop → Idle`。单次模式完整走完起步、循环与收势；暂停由播放器冻结当前状态，恢复时不计入暂停期间的时间。

像素接触检查只覆盖平脚和蹬离的支撑阶段（周期相位 0.10–0.60），分别取得 30 / 29 个实际鞋底边缘样本。三色通道覆盖估计排除了裤腿及浅色地面点；目标地面材质线按镜头运动反向移动。两侧最大绝对偏差约 **0.49px**，相对漂移范围约 **0.25 / 0.31px**。落脚瞬间、全部支撑阶段和衣物遮挡仍不能据此宣称获得完整 1px 接触认证。

## 验证与尚未完成

可编辑源的官方编译和结构检查均无错误、无警告；源生成具有确定性。原生循环、单次收势、播放器对 `Loop` 的传递、暂停恢复和旧资产兼容均有回归覆盖。测试通过只证明这些技术契约。

本轮新鲜验证：

- `vitest` 聚焦制作源、原生状态机、播放器适配、旧资产与验证关联规则：5 个文件、77 项通过；另有 `HituCharacter` 组件 8 项通过，共 85 项。
- `typecheck`、`typecheck:tests`、聚焦 `oxlint`、`build:lib` 均退出 0。
- 当前播放器在浅深主题及 390px / 1440px 的 6 项浏览器回归全部通过，含暂停、恢复、循环、离屏、减弱动效、慢放和加载失败。它们验证的是当前正式组件的兼容性，不是新制作版的自然度。
- 本地对照页在浅深主题及 390px / 1120px 的四个组合中加载六段媒体，且新制作版两个播放器实际验证了慢放、暂停冻结、时间轴和逐帧。
- `docs:llm:check` 完整双语检查退出 0、无漂移；规范指南与当前示例文案没有被改成尚未正式接入的制作版行为。
- 包入口 11 项检查通过，覆盖 ESM / CJS、SSR / hydration、实际 CJS 浏览器加载、动画与本地 WASM。另用当前包管理器打出真实 tarball，确认 CREDITS / notices 均在、当前 `.riv` 仍为原作哈希，并且没有制作版、`.rev` 或带标记的预览混入包中。
- `.rev` 重新导入独立目录后再次编译和结构检查，均无错误、无警告，保留五段时间线、两种动作触发和原生 `Loop`。

Rive CLI 的独立原生截图也检查了步态和挥手。500px 画布、600 帧的本机原生基准：推进 mean 0.206ms / p95 0.427ms，绘制 mean 0.855ms / p95 1.216ms；工具报告 WASM 页增量 0。这不是浏览器 FPS 或跨设备性能结果。工具版本另记录在捕获清单中。

资源范围：审阅 `.riv` 101,583B、可编辑 `.rev` 254,351B；均未进入正式包。正式包的动画仍为 20,532B、WASM 791,676B；新增图形资源入包为 0B，当前懒加载控制片段 3,400B。未将整个脏工作区的包体变化归因于本任务。

已审阅列出全部 35 个任务文件的 `verify --dry-run`。规划器因新设计源路径的未知分类、已有工作树归档缺少间接输入关联及共享策略文件，回退到 342 个单元文件、62 个浏览器规格和全站构建。没有执行这个过宽计划，改用上述聚焦命令覆盖本轮契约。其他既有修改不在本轮覆盖声明内。

未重复 README 全站截图、三个模板消费者和网站／dev-shell 构建：本轮没有更换正式动画或静态封面，没有改公共 API、依赖、入口或共享样式，捕获状态与模板契约不变。正式替换后仍须按最终影响范围执行安装包、消费者和视觉验证。未提交或推送 Git 更改。

剩余事项：取得官方无品牌导出，完成主观动作复审，再替换正式资源与封面、同步官网示例及双语时长说明，并执行实际安装包和相应界面的最终验证。当前正式组件包的旧素材未被这份审阅输出冒充替换。

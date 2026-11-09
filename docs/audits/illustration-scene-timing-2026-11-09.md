# 人物场景速度曲线

起点为 545abf05，工作区干净。将工作与讲解的统一 ±12.5% 调速替换为动作适配曲线，单次均为 2 秒。

时间映射为 u = p − A sin(2πNp)/(2πN)，速度相对平均值为 1 − A cos(2πNp)。工作取 A=0.2、N=1，形成轻微的慢—快—慢。讲解取 A=0.4、N=2，抬臂和收臂阶段较快，指示阶段较慢。两组映射均单调前进，循环首尾的速度与加速度连续。具体参数由本次实现选择，记录在 source manifest 中。

- 49 项聚焦单元检查通过，覆盖实际帧推进、速度范围、循环衔接、暂停、完成事件与既有人物生命周期。文档和测试 TypeScript、lint、真实文档构建均退出 0。
- 六项人物场景浏览器检查均首过，覆盖浅深主题、390/1440px、播放、暂停、重播、慢放、循环、离屏、实时减弱动效及失败回退。
- 两组正常速度、四分之一速度、十轮循环、关键姿态和主题截图均由实际组件重新生成，检查了抬臂、指示、回落与打字画面。媒体哈希已同步，原速片段为 2 秒，慢放为 8 秒。
- 260 页双语语料由冻结构建生成，完整确定性检查无漂移，所有预览进程正常退出。
- 精确路径 dry-run 对共享指南与声明选择全套回退，本轮使用上述人物场景聚焦验证。README 捕获的是初始静态画面，本轮时序变化发生在播放期间。

日志位于本地 .scratch/illustration-timing-2026-11-09/。

## English

Working uses ±20% single-period modulation. Presenting uses ±40% two-period modulation to accelerate the lift and return and slow the pointing phase. Each action takes 2 seconds. The implementation selects these preset parameters and records them in the source manifest. The mapping is strictly forward, with matching loop velocity and acceleration.

All 49 focused unit checks, six native-scene browser checks, TypeScript, lint and the documentation build passed. Actual normal, quarter-speed and ten-loop media, pose sheets and theme captures were regenerated and visually inspected. The complete 260-page frozen-build corpus passed its deterministic check. Verification stayed focused on character pacing and its existing lifecycle contracts.

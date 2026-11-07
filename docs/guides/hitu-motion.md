# Hitu + Motion 接入指南

[English](./hitu-motion.en.md)

Motion 负责 React 内容的进入、退出和状态变化，Hitu 负责 SVG 插画内部的关键帧。所有公共 API 从 `@hustradio/unitary-ui` 根入口导入；完整 API 与真实示例见官网的 `/components/motion` 和 `/components/hitu-player`，其[双语指南源](../site/src/content/component-guides/guides-26-motion.ts)与本指南保持一致。

## 安装与基础配置

```sh
pnpm add @hustradio/unitary-ui
```

项目需要 React / ReactDOM 19。组件库已将 `motion@14.0.0` 固定为常规依赖，无需另外安装 Motion 或原始 Hitu npm 包。在浏览器应用入口导入样式；原生 Node 服务端代码只导入包根，不直接导入 CSS：

```tsx
import "@hustradio/unitary-ui/styles.css";
```

用 `MotionProvider` 包住使用 `motion` 的内容。它组合 `MotionConfig` 与 `LazyMotion`，按需加载 `domAnimation`；根入口的 `motion` 基于精简 `m` 实现。默认 `reducedMotion="user"` 跟随系统偏好，`"always"` 强制静态呈现。

## 状态动画与作用域时序

以下示例可作为独立 React 组件使用。`AnimatePresence` 在内容移除时保留退出动画的生命周期；业务状态、键盘操作和焦点仍由应用管理。

```tsx
import { useState, type CSSProperties } from "react";
import {
  AnimatePresence, Button, MotionProvider, motion, useMotionTransition,
} from "@hustradio/unitary-ui";

function StatePanel() {
  const [shown, setShown] = useState(true);
  const [scope, setScope] = useState<HTMLDivElement | null>(null);
  const transition = useMotionTransition("state", { target: scope });

  return (
    <div ref={setScope} style={{ "--uni-motion-state": "180ms" } as CSSProperties}>
      <Button typeName="button" onClick={() => setShown(!shown)}>Toggle</Button>
      <AnimatePresence initial={false}>
        {shown && (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={transition}
          >
            Content follows the scoped timing token.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MotionDemo() {
  return <MotionProvider><StatePanel /></MotionProvider>;
}
```

`useMotionTransition(tier, options)` 默认档位为 `state`，`options` 使用公共 `TokenOptions`。省略 `target` 时读取文档根；`target: null` 表示目标尚未挂载。局部覆盖应作用于传给 hook 的元素。hook 读取计算后的 CSS 级联，并响应 token API 写入、祖先主题或样式属性与相关媒体查询变化。

| 档位 | 时长 token | 缓动 token |
| --- | --- | --- |
| `feedback` | `--uni-motion-feedback` | `--ease-snap` |
| `state` | `--uni-motion-state` | `--ease-snap` |
| `overlay` | `--uni-motion-overlay` | `--ease-snap` |
| `expansive` | `--uni-motion-expansive` | `--ease-snap` |

四档默认时长分别为 120 / 200 / 280 / 400ms，均使用 `--ease-snap: cubic-bezier(0.22, 1, 0.36, 1)`，快速响应并柔和收尾。时长支持 `ms` / `s`，转换为 Motion 的秒；缓动支持有效的非线性 `cubic-bezier(...)` 及 `ease`、`ease-in`、`ease-out`、`ease-in-out`。缺失、非法、`linear` 或恒等贝塞尔、零时长或减少动画时，返回零时长、零延迟且 `skipAnimations: true` 的过渡，不补入数字默认时长。

这些数值是本项目的设计选择，不是 Apple 官方参数，也不是弹簧动画。曲线来源、CSS / JS 一致性和迁移步骤见[非线性动效规范](../design/apple-motion-curves.md)。

## 插画、播放控制与 EmptyState

`HituBox` 和 `HituFile` 使用现有主题色彩 token，固有尺寸均为 1024 × 1024。播放器的 `width` / `height` 定义画布坐标；CSS 可等比缩放显示尺寸。把稳定的 `shapes` 放在组件外或用 `useMemo` 保持引用，避免普通重渲染被当作场景切换。

```tsx
import { useId, useRef, useState, type SVGProps } from "react";
import {
  Button, EmptyState, HituBox, HituFile, HituPlayer, MotionProvider,
  motion, useMotionTransition, type HituPlayerRef, type HituShape,
} from "@hustradio/unitary-ui";

function BoxSurface({ front = false, ...props }: SVGProps<SVGSVGElement> & { front?: boolean }) {
  const id = useId();
  const edge = 300.348; // 186 + 114.348 in the original box geometry.
  return (
    <svg viewBox="0 0 1024 1024" width={1024} height={1024} {...props}>
      <defs>
        <clipPath id={id}>
          <rect x={0} y={front ? edge : 0} width={1024} height={front ? 1024 - edge : edge} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}><HituBox /></g>
    </svg>
  );
}

const BoxBack = Object.assign(BoxSurface, { width: 1024, height: 1024 });
const BoxFront = Object.assign(
  (props: SVGProps<SVGSVGElement>) => <BoxSurface {...props} front />,
  { width: 1024, height: 1024 },
);

const shapes: readonly HituShape[] = [
  {
    source: BoxBack, x: 96, y: 160,
    scaleX: 0.32, scaleY: 0.32, originX: 0, originY: 0,
  },
  {
    source: HituFile, x: 160, y: 32,
    scaleX: 0.2, scaleY: 0.2, originX: 0, originY: 0,
    frames: [{ frame: 0, y: 32 }, { frame: 36, y: 160 }, { frame: 71, y: 32 }],
  },
  {
    source: BoxFront, x: 96, y: 160,
    scaleX: 0.32, scaleY: 0.32, originX: 0, originY: 0,
  },
];

function Illustration() {
  const player = useRef<HituPlayerRef>(null);
  const [playing, setPlaying] = useState(false);
  const transition = useMotionTransition("feedback");

  return (
    <EmptyState
      title="No files yet"
      description="Add a file to start organizing your workspace."
      icon={
        <motion.div animate={{ y: playing ? -4 : 0 }} transition={transition}>
          <HituPlayer
            ref={player} width={512} height={512} frames={72} shapes={shapes}
            onPlay={setPlaying} style={{ width: 240, maxWidth: "100%", height: "auto" }}
          />
        </motion.div>
      }
    >
      <Button typeName="button" onClick={() => player.current?.triggerMotion(true)}>Play</Button>
      <Button typeName="button" onClick={() => player.current?.triggerMotion(false)}>Pause</Button>
      <Button typeName="button" onClick={() => {
        player.current?.setFrame(0);
        player.current?.triggerMotion(true);
      }}>Replay</Button>
      <p role="status">{playing ? "Playing" : "Paused"}</p>
    </EmptyState>
  );
}

export function IllustrationDemo() {
  return <MotionProvider><Illustration /></MotionProvider>;
}
```

此组合使用现有 `EmptyState.icon` 槽位。Motion 只写外围 `div` 的变换，Hitu 只写内部 SVG 图层；不要让两个引擎共同修改同一节点的变换。

`shapes` 按数组顺序从后向前绘制，后面的条目覆盖前面的条目。此示例在箱口处裁剪同一个 `HituBox`，按后壁、文件、前壁的顺序组合：文件覆盖后壁，下部被前壁遮挡，形成进入箱内的深度关系。两个箱体表面保留相同的固有尺寸和变换；`useId` 为每个裁剪区域生成独立 ID，让多个实例互不干扰。

文件入盒示例使用 72 帧，在 60 fps 下约 1.2 秒，比原先 120 帧、约 2 秒缩短 40%。这是示例时间线的调整；播放器仍按 60 fps 推进，公共帧数配置保持可选。

### 人物原画

新增四个可从包根导入的人物资产，固有尺寸均为 512 × 1024，配色沿用现有主题 token：

| 资产 | 姿态 |
| --- | --- |
| `HituGreeting` | 设计师站立打招呼 |
| `HituWorking` | 程序员坐姿工作 |
| `HituWalking` | 产品经理边走边看电脑 |
| `HituCelebrating` | 用研人员摆手欢呼 |

人物资产可直接作为 `HituPlayer.shapes` 的 `source`，例如：

```tsx
import { HituGreeting, type HituShape } from "@hustradio/unitary-ui";

export const greetingShapes: readonly HituShape[] = [{
  source: HituGreeting, x: 256, y: 256, scaleX: 0.42, scaleY: 0.42,
}];
```

[人物原画示例](../site/src/examples/hitu-player/people.example.tsx)展示四幅静态人物插画，组合对齐脚底的地面阴影，并为坐姿原画补充座椅。每幅原画保留完整姿态与内部绘制顺序，使用 `frames={0}`、`defaultPlay={false}` 固定展示。人物动画见下文的 `HituCharacter`。OPPO 无国界插画中的人物动作偏好启发了这组素材的选取，上述静态素材均来自 MIT 许可的 HiTu，未采用 OPPO 资产；固定提交和原始文件路径见 [SOURCE.md](../../src/vendor/hitu/SOURCE.md)。

| 配置或方法 | 行为 |
| --- | --- |
| `width`、`height`、`shapes` | 必填的画布尺寸和 React SVG 图层 |
| `frames` | 总帧数，默认 `0`；`120` 对应索引 `0`–`119`，时间线按 60 fps 推进 |
| `defaultFrame`、`defaultPlay`、`loop` | 初始值分别为 `0`、`false`、`false`；`loop` 可动态更新 |
| `ref.triggerMotion(true / false)` | 请求播放或暂停；省略参数切换播放意图；在末帧请求播放会重播 |
| `ref.setFrame(frame)` | 定位并限制在有效索引内；减少动画时不执行定位 |
| `ref.getFramerInfo()` | 返回 `{ play, frame }`，其中 `play` 是实际播放状态 |
| `onPlay(play)` | 报告实际播放的变化，包括可见性或减少动画导致的暂停 |
| `onFrame(frame)` | 报告初始帧、定位帧及每个跨过的时间线帧，包含循环回绕 |

`defaultFrame` 与 `defaultPlay` 是初始值，不是受控属性；后续控制使用 ref。零帧场景保持静态。更换 `shapes` 引用会恢复初始帧；帧数变化会限制当前帧并重置播放时钟。

## 自定义 React SVG shape

`source` 必须是符合 `HituShapeSource` 的 React SVG 组件，并提供静态数字 `width` / `height`；只写 `viewBox` 不足以给图层引擎提供原点尺寸。

```tsx
import type { SVGProps } from "react";
import type { HituShape, HituShapeSource } from "@hustradio/unitary-ui";

const Dot: HituShapeSource = Object.assign(
  (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 48" width={48} height={48} {...props}>
      <circle cx={24} cy={24} r={20} fill="var(--gray-700)" />
    </svg>
  ),
  { width: 48, height: 48 },
);

export const dotShapes: readonly HituShape[] = [{
  source: Dot, x: 64, y: 64, originX: 0.5, originY: 0.5,
  frames: [
    { frame: 0, rotate: 0, opacity: 1, cubic: [0.22, 1, 0.36, 1] },
    { frame: 119, rotate: 180, scaleX: 1.2, scaleY: 1.2, opacity: 0.5 },
  ],
}];
```

支持 `x` / `y`、`rotate`、`scaleX` / `scaleY`、`originX` / `originY` 和 `opacity`。原点是资产宽高的比例；旋转单位是度。关键帧按递增索引排列，省略的变换继承图层和前一关键帧；`cubic` 属于从当前关键帧开始的片段。缺省、非法或恒等线性 `cubic` 使用 `[0.42, 0, 0.58, 1]` 平滑起止；有效的显式非线性曲线保留，上例选择快速收尾。贝塞尔按时间进度求解，首末帧准确到达关键帧值。默认位移和旋转为 `0`，缩放和透明度为 `1`，原点为 `0.5`。使用渐变、遮罩或 clipPath 时，由自定义资产用 React `useId` 等方式隔离每个实例的引用 ID。

## 减少动画、可见性与服务端

- 系统偏好动态开启时，在途 Motion 动画完成，Hitu 停止 JS 播放并显示初始帧。`MotionProvider reducedMotion="always"` 同样约束其内的两种动画；嵌套 provider 不能取消外层的强制静态策略。
- Hitu 离屏或页面隐藏时暂停。恢复可见后，只恢复仍请求播放的实例；手动暂停后不会自动恢复。暂停、场景切换和卸载均清理 RAF。
- 导入包根与 SSR 不访问浏览器全局对象。Hitu 在服务端输出确定的静态初始帧，客户端再读取偏好和可见性；不要依赖动画作为首屏内容出现的条件。
- Hitu 默认是装饰插画，`aria-hidden` 为 `true`。说明性插画提供 `aria-label` 或 `aria-labelledby`，会默认得到 `role="img"`；把说明文字、播放按钮和状态放在 SVG 外。动画不替代键盘、焦点和内容语义。

## 来源、范围与验证

运行时内置并适配自 [ant-design/HiTu 固定提交](https://github.com/ant-design/HiTu/tree/92119663fb5e551ccab5d0b46532c0a3317e0cc8) `92119663fb5e551ccab5d0b46532c0a3317e0cc8`。上游是明确标记不可直接用于生产的原型；本项目负责 React 19、生命周期、SSR 与偏好的本地适配维护。来源与 MIT 许可见 [SOURCE.md](../../src/vendor/hitu/SOURCE.md)、[LICENSE](../../src/vendor/hitu/LICENSE) 和[第三方声明](../../THIRD_PARTY_NOTICES.md)。

本期支持完整 React SVG 图层、箱子与文件资产，以及上述四个人物姿态，HituPlayer 不支持 `svgText`、chips 子路径动画、四肢关节动画、插画编辑器或全量资产库。独立的 HituCharacter 人物动画见下文。Modal、Drawer、Toast、Collapse、Tabs 保留各自的动画实现与生命周期，并消费统一的非线性曲线 token。首次接入时的生产兼容性、实际消费构建增量和检查命令见[接入验收报告](../audits/hitu-motion-2026-10-08.md)；该报告是历史记录，后续曲线迁移见[非线性动效规范](../design/apple-motion-curves.md)。统一根入口增加常规依赖，不能理解为所有消费者零成本。

[Motion 真实示例](../site/src/examples/motion/default.example.tsx) · [Hitu 真实示例](../site/src/examples/hitu-player/default.example.tsx) · [人物插画真实示例](../site/src/examples/hitu-player/people.example.tsx)

## 人物动画与 HituCharacter

`HituCharacter` 通过随包提供的本地 Lottie 播放挥手与行走。`action="wave"` 使用 **Raihan_DesignPX** 的米色人物，保留原作人物和配色，按 CC BY 4.0 改编动作并转换为 Lottie。 [挥手原作](https://rive.app/marketplace/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

`action="walk"` 使用 **Haider Irshad** 的 *Character Walk Using Rubber hose* 原始 Lottie，保留原作人物、配色与双步动作。人物侧身朝右、保持居中并且空手，采用 Lottie Simple License。米色挥手与这组行走动作均已获用户认可。四幅 HiTu 静态人物通过各自组件提供。 [行走原作](https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS) · [Lottie Simple License](https://lottiefiles.com/page/license)

```tsx
import { useRef } from "react";
import { Button, HituCharacter, MotionProvider, type HituCharacterRef } from "@hustradio/unitary-ui";

export function Greeting() {
  const character = useRef<HituCharacterRef>(null);
  return <MotionProvider>
    <HituCharacter ref={character} action="wave" width={320} aria-label="人物挥手问候" />
    <Button onClick={() => character.current?.play()}>播放</Button>
    <Button onClick={() => character.current?.pause()}>暂停</Button>
    <Button onClick={() => character.current?.replay()}>重播</Button>
  </MotionProvider>;
}
```

| 设置 | 行为 |
| --- | --- |
| `action` | 默认 `"wave"`，也支持 Haider 原作行走 `"walk"` |
| `defaultPlay` / `loop` | 均默认 `false`，首次可见且请求播放时加载。行走循环保持连续步态，关闭后完成当前周期并淡出 |
| `playbackRate` | 默认 `1`，`0.25` 用于慢放审阅。切换动作或速度重置场景并保留播放请求 |
| `width` / `height`、`className` / `style` | 可选 CSS 尺寸及样式，512 × 512 显示画布等比缩放 |
| `ref.play()` / `pause()` / `replay()` | 继续当前姿态、冻结、从所选动作起始帧重播。完成后可再次播放 |
| `onPlay(playing)` | 回报加载、可见性及减弱动效策略生效后的实际播放状态 |
| `onComplete()` | 单次播放完成后触发一次；挥手回到 `rest`，行走完成淡出。暂停和循环不会触发完成 |

| 动作 | 正常速度 | 四分之一速度 | 单次完成姿态 |
| --- | --- | --- | --- |
| `wave` | 约 **1.52 秒** | 约 **6.07 秒** | 挥手资源的 `rest` 帧 |
| `walk` | **1.52 秒** | **6.08 秒** | 淡出后透明 |

挥手按 60fps 播放到第 91 帧，约 1.52 秒。连续行走保留完整原作双步周期，淡入和淡出各 0.16 秒，淡入淡出期间步态继续前进。单次共 1.52 秒，四分之一速度 6.08 秒；循环核心为 1.2 秒。关闭循环后走完当前周期并淡出，完成画面透明，不补站姿或身体起停动作。暂停冻结当前画面。以上时长不计暂停。

减弱动效、SSR、加载与失败时显示所选动作的静态 PNG。挥手海报取自 `rest` 帧，行走取原作第 4 帧，保持 613 × 1080 原始纵横比；静态与动态画面均居中等比适配。离屏或页面隐藏时暂停，只恢复仍请求播放的实例。人物保留固定配色，外围 UI 使用主题 token。有意义的插画通过 aria-label 或 aria-labelledby 命名。

按需加载的 **lottie-web 5.13.0** 播放随包 JSON。挥手修正采用连续肩、肘、腕曲线，最新可编辑源包含 RML 与 `expressive-study/exports/hello-corrected.rev`，REV 回导后的挥手矢量与当前生产资源字节一致。Haider 原始路径和关键帧完整保留在 `walk-native.json`，`walk-sequence.json` 仅包裹完整原作时间线与透明度过渡。当前分别加载 `lottie-study/wave-vector.json` 和 `haider-walk/walk-sequence.json`；Raihan 的旧双动画归档保留为历史制作资料。

[来源与改编记录](../../src/vendor/hitu/characters/SOURCE.md)、[Haider 原作记录](../../src/vendor/hitu/characters/haider-walk/SOURCE.md)、[CREDITS.md](../../CREDITS.md) 和[第三方声明](../../THIRD_PARTY_NOTICES.md) 分别记录两位作者、各自许可与适配范围。历史 Rive 导出及其 watermarked 状态保存在制作记录中。Raihan 格式转换的经过见[转换审计](../audits/lottie-character-conversion-2026-10-28.md)。

[官网人物动画示例](../site/src/examples/hitu-player/characters.example.tsx)


## 原作审阅与静态回退

官网人物示例直接展示米色挥手与 Haider 侧身行走，提供单次、循环和四分之一速度控制。早期 CC 候选筛选与 animatedom 对照已归档至候选审计，正式页面提供研究记录链接，Raihan 旧行走保留在历史制作资源中。播放器读取所选素材的帧率、动作标记或原作完整循环区间。每个动作的海报由其静态参考帧生成，矩形容器中的静态图与动画使用相同的居中等比适配。动作质量与交互回归按当前素材单独验收。

## 当前资源的重建与审阅

将 Rive CLI **1.7.0** 加入 `PATH`，或通过 `RIVE_CLI` 指定可执行文件。预览生成还需要 `PATH` 中的 FFmpeg，或设置 `FFMPEG_BIN`。制作流程使用仓库锁定的 canvas-lite 2.45.0 与 lottie-web 5.13.0 开发依赖。

```sh
pnpm run hitu:characters:build
pnpm run hitu:characters:build --previews
pnpm run hitu:characters:check
pnpm run hitu:characters:export-rev
pnpm run test:hitu-characters
```

构建先在临时工作区生成 RML、原生 Rive、当前 Lottie 矢量与对应海报，验证完成后统一替换。`--previews` 还会重建 `images/hitu-characters` 中的原速与四分之一速度视频、关键姿态和捕获哈希。校验命令在临时目录重建七项规范产物并比较字节。原生构建和校验可离线运行。导出需要已登录的 Rive CLI，并在副本中操作，避免编辑器导出重写源文件 ID。REV 回导后的生产挥手矢量逐字节一致时，才替换编辑器交付文件及来源记录。源文件变化后，旧 REV 的来源验证记录失效，需重新导出。

聚焦浏览器命令构建真实文档，在自主管理的随机端口提供预览，执行人物及 Hitu 播放契约，并在清理阶段关闭预览。浏览器证据保存在 `.scratch/hitu-characters`。

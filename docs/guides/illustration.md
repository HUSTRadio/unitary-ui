# 插画

使用静态 SVG 和人物动作补充空状态、引导与内容说明。静态插画包含人物、办公协作、数据和安全主题，配色跟随组件库主题。

## 静态插画

```tsx
import { IllustrationComputer } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export function WorkspaceArtwork() {
  return <IllustrationComputer width={240} height={240} aria-label="工作空间" role="img" />;
}
```

静态资源接受标准 SVG 属性。装饰图片使用 `aria-hidden`，重要信息在图片旁用文字说明。可用资源在官网“插画集”中按主题展示，每幅插画同时标注对应导出名称。

## 动态场景

```tsx
import { useRef } from "react";
import { Button, IllustrationScene, type IllustrationSceneRef } from "@hustradio/unitary-ui";

export function UploadIllustration() {
  const scene = useRef<IllustrationSceneRef>(null);
  return <>
    <IllustrationScene ref={scene} scene="upload" width={320} height={240} aria-label="文档上传到云端" />
    <Button onClick={() => scene.current?.play()}>播放</Button>
    <Button onClick={() => scene.current?.pause()}>暂停</Button>
    <Button onClick={() => scene.current?.replay()}>重播</Button>
  </>;
}
```

| `scene` | 内容 | 单次时长 |
| --- | --- | --- |
| `upload` | 云端上传 | 1.4 秒 |
| `analytics` | 数据分析 | 1.2 秒 |
| `security` | 安全检查 | 1.2 秒 |
| `message` | 消息送出 | 3 秒 |
| `working` | 坐姿工作 | 2 秒 |
| `presenting` | 讲解演示 | 2 秒 |
| `reading` | 阅读学习 | 3 秒 |

`scene` 必填。默认暂停且单次播放，完成后保持终态并触发一次 `onComplete`。`loop` 重复完整段落。上传、分析与安全场景整体淡出、复位与淡入，消息与人物场景保留原作循环。暂停保留当前姿态，关闭循环后完成当前段落。

`playbackRate={0.25}` 用于慢放，切换速度会重置场景并保留播放请求。`onPlay` 报告应用可见性和减弱动效偏好后的实际播放状态。静态服务端画面与减弱动效使用场景的初始构图，横竖矩形尺寸均居中等比适配。上传、分析与安全场景的配色跟随主题，纸张、表面、阴影和线条保持材质的明暗关系，深色模式使用柔和的蓝色、橙色。人物保留作者配色。工作与讲解来自 Aniee，使用 Lottie Simple License。原作分别为 3 秒与 6 秒，默认以首尾速度连续的周期时间映射均加速至 2 秒，工作速度相对平均值变化 ±20%，讲解变化 ±40%。工作采用一段慢—快—慢，讲解在抬臂、收臂时加速，在指示阶段放慢。海报取自实际动作首帧。

阅读学习同样来自 Aniee，采用 Lottie Simple License。保留原作约 6.006 秒的完整动作，默认播放 3 秒，使用 ±15% 的单周期非线性调速。源码保留作者约 29.97fps 的帧率和分数帧范围，海报由实际首帧生成。官网提供原速、四分之一速度和十轮循环对照。

消息送出来自 Abdul Latif 的 Mail sent Animation，采用 Lottie Simple License。人物、信封与纸飞机的完整 6 秒原作默认播放 3 秒，采用 ±15% 单周期非线性调速。画面保留原作配色和遮挡，深色界面使用白色画布承托。

## 人物动作

```tsx
import { useRef } from "react";
import { Button, IllustrationCharacter, type IllustrationCharacterRef } from "@hustradio/unitary-ui";

export function WalkingCharacter() {
  const character = useRef<IllustrationCharacterRef>(null);
  return <>
    <IllustrationCharacter ref={character} action="walk" variant="man" loop aria-label="侧身行走" />
    <Button onClick={() => character.current?.play()}>播放</Button>
    <Button onClick={() => character.current?.pause()}>暂停</Button>
  </>;
}
```

| 动作 | 人物 | 单次时长 | 连续步态周期 |
| --- | --- | --- | --- |
| `action="wave"` | 默认挥手人物 | 约 1.52 秒 | — |
| `action="walk"` | 默认行走人物 | 约 1.52 秒 | 1.2 秒 |
| `action="walk" variant="man"` | Walking Man | 约 1.52 秒 | 1.2 秒 |

Walking Man 保留 Poritos Roy 的人物形象，按 Haider Irshad 的日常行走适配直立姿态、摆臂与交替落脚。步态按人物比例调整，人物保持居中。

默认暂停且不循环。`play()` 继续，`pause()` 冻结当前画面，`replay()` 从头开始。`onPlay` 报告实际播放状态，`onComplete` 在单次结束时触发一次。行走在播放边界整体淡入淡出，循环期间持续行走，关闭循环后在当前周期结束时淡出。`playbackRate={0.25}` 提供慢放。

服务端、加载、失败和减弱动效使用对应静态图。离屏或页面隐藏时暂停，恢复可见后根据播放请求继续。图片与动画均居中等比适配，支持矩形显示区域。人物动作保留作者配色，周围界面跟随主题。

## 图层编排

```tsx
import { Illustration, IllustrationCloud, type IllustrationShape } from "@hustradio/unitary-ui";

const shapes: readonly IllustrationShape[] = [{
  source: IllustrationCloud, x: 256, y: 256, scaleX: 0.35, scaleY: 0.35,
}];

export function CloudScene() {
  return <Illustration width={512} height={512} shapes={shapes} aria-label="云端空间" className="h-48 w-48" />;
}
```

`width`、`height` 定义 SVG 坐标，CSS 控制显示尺寸。`shapes` 按数组顺序从后向前绘制。素材提供固有宽高，变换原点默认为中心。为 `frames` 设置正数并在形状中提供关键帧可播放 60fps 时间线，`ref.triggerMotion()` 控制播放，`ref.setFrame()` 定位。稳定保存 `shapes` 引用，避免普通重渲染重置场景。

把 `Illustration` 与 `MotionProvider` 组合时，各自控制自己的节点。过渡时长和缓动使用库的动效 token。

## 从旧接口迁移

此次迁移移除旧名称和旧文档路径。`HituPlayer` 改为 `Illustration`，`HituCharacter` 改为 `IllustrationCharacter`，对应 Props、Ref、Shape、Frame 及内置素材均改用 `Illustration` 前缀。组件页路径改为 `/components/illustration`。

静态 HiTu 素材采用 MIT，挥手采用 CC BY 4.0，两种行走采用 Lottie Simple License。来源、署名、条款和本地适配说明见 [CREDITS](../../CREDITS.md) 与[第三方声明](../../THIRD_PARTY_NOTICES.md)。

资源维护可运行 `node scripts/illustration/import-hitu-artwork.mjs --check` 校验静态原稿与生成结果，或运行 `pnpm run illustration:characters:check` 校验人物制作产物。可编辑原稿与来源记录位于 `src/vendor/hitu/`。

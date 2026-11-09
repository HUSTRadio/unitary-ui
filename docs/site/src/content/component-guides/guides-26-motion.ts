import type { ComponentGuide } from "../component-guide-schema";

function motionGuide(zh: boolean): ComponentGuide {
  return {
    slug: "motion", locale: zh ? "zh-CN" : "en-US",
    summary: zh ? "用 MotionProvider、motion 与 AnimatePresence 为局部内容添加动画，时序来自现有 token。" : "Animate local content with MotionProvider, motion and AnimatePresence, using existing timing tokens.",
    whenToUse: [zh ? "需要可组合的 React 状态动画，并希望沿用组件库时序和减弱动效策略。" : "Compose React state animations with library timing and reduced-motion policy."],
    whenNotToUse: [zh ? "简单颜色反馈继续使用 CSS；不要为添加动效替换现有浮层的焦点和卸载逻辑。" : "Keep simple color feedback in CSS; preserve existing overlay focus and unmount behavior."],
    examples: [{ id: "default", kind: "stateful", title: zh ? "状态切换" : "State changes", description: zh ? "切换局部内容，使用 state 档位与 AnimatePresence 处理退场。" : "Toggle local content with the state tier and AnimatePresence exit animation.", demoKey: "default" }],
    accessibility: { status: "covered", content: [zh ? "reducedMotion=\"user\" 跟随系统偏好；\"always\" 始终关闭动效。useMotionTransition 在减弱动效、无效 token 或线性曲线下返回即时过渡。" : "reducedMotion=\"user\" follows system preferences; \"always\" disables motion. useMotionTransition returns instant transitions for reduced motion, invalid tokens or linear curves.", zh ? "动画不替代内容语义、键盘操作和焦点管理。" : "Animations do not replace content semantics, keyboard operation or focus management."] },
    controlledBehavior: { status: "covered", content: [zh ? "调用方管理业务状态；useMotionTransition 接受 feedback、state、overlay、expansive 四档及可选 TokenOptions.target。四档默认 120 / 200 / 280 / 400ms，均读取 --ease-snap。" : "The caller owns application state; useMotionTransition accepts feedback, state, overlay and expansive tiers plus an optional TokenOptions.target. The four defaults are 120 / 200 / 280 / 400ms, all reading --ease-snap."] },
    responsiveBehavior: { status: "not-applicable", reason: zh ? "不自动改变断点或布局；移动端布局仍由内容组件控制。" : "Breakpoints and layout remain controlled by the content components." },
    themeBehavior: { status: "covered", content: [zh ? "读取目标元素当前级联 token，响应局部覆盖与主题变化；服务器不读取 DOM。--ease-snap 默认 cubic-bezier(0.22, 1, 0.36, 1)，可局部覆盖为有效的非线性曲线；该参数是本项目选择，不是 Apple 官方值或弹簧配置。" : "Reads the target element's cascaded tokens and responds to local overrides and theme changes; the server does not read the DOM. --ease-snap defaults to cubic-bezier(0.22, 1, 0.36, 1) and accepts valid scoped nonlinear curves; these are project-selected values, not official Apple parameters or spring settings."] },
  };
}

function illustrationGuide(zh: boolean): ComponentGuide {
  return {
    slug: "illustration", locale: zh ? "zh-CN" : "en-US",
    summary: zh ? "用插画补充空状态、引导和内容说明，支持主题化 SVG、人物动作和图层编排。" : "Use illustrations for empty states, onboarding and supporting content, with themed SVG artwork, character motion and layered scenes.",
    whenToUse: [zh ? "需要用人物、办公、数据或安全主题增强内容表达时。" : "Use people, work, data or security artwork to support the surrounding content."],
    whenNotToUse: [zh ? "紧凑操作和常规状态反馈优先使用图标。" : "Use icons for compact actions and routine status feedback."],
    examples: [
      { id: "default", kind: "stateful", title: zh ? "消息插画" : "Message illustration", description: zh ? "使用消息预设补充空状态，支持播放、暂停、重播与循环。" : "Use a message preset in an empty state, with play, pause, replay and loop controls.", demoKey: "default" },
      { id: "scenes", kind: "stateful", title: zh ? "动态场景" : "Animated scenes", description: zh ? "数据分析、安全检查、消息送出和阅读学习。每项提供独立的组件标签代码与播放控制。" : "Analytics, security, message sent and reading. Each includes its own component-tag example and playback controls.", demoKey: "scenes" },
      { id: "artwork", kind: "variant", title: zh ? "插画集" : "Artwork", description: zh ? "18 幅主题化 SVG，覆盖人物、办公协作、数据与安全。" : "18 themed SVG illustrations covering people, work, collaboration, data and security.", demoKey: "artwork" },
      { id: "characters", kind: "stateful", title: zh ? "人物动作" : "Character motion", description: zh ? "挥手问候与两种人物的连续侧身行走。Poritos 人物采用 Haider 日常行走的姿态与节奏，支持慢放和循环。" : "A greeting and continuous side-view walking with two characters. The Poritos character follows Haider’s casual-walk posture and cadence, with slow playback and looping.", demoKey: "characters" },

    ],
    accessibility: { status: "covered", content: [zh ? "装饰插画设置 aria-hidden；承载信息的插画通过 aria-label 命名。用文字提供重要说明。" : "Set aria-hidden on decorative artwork and aria-label on meaningful illustrations. Keep essential explanations in text.", zh ? "人物动作遵循减弱动效偏好。加载、失败、服务端和减弱动效状态使用对应静态图，离屏或页面隐藏时暂停。" : "Character motion follows reduced-motion preferences. Loading, errors, server rendering and reduced motion use a matching static image. Playback pauses offscreen and while the page is hidden."] },
    controlledBehavior: { status: "covered", content: [zh ? "IllustrationScene 必填 scene，支持 analytics、security、message、reading，默认暂停且不循环。ref.play/pause/replay 控制播放，onPlay 报告实际状态，onComplete 在单次到达终态时触发一次。分析与安全循环整体淡出复位，消息与人物保留原作循环。阅读和消息均为 3 秒，采用 ±15% 的单周期非线性调速。playbackRate=0.25 提供慢放。" : "IllustrationScene requires scene, supporting analytics, security, message and reading. It defaults to paused and non-looping. ref.play/pause/replay controls playback, onPlay reports effective state and onComplete fires once at the terminal pose. Analytics and security loops fade and reset as a whole. Message and characters retain their authored loops. Reading and message each take 3 seconds with ±15% single-period nonlinear timing. playbackRate=0.25 provides slow playback.", zh ? "IllustrationCharacter 默认 action=wave、variant=default、defaultPlay=false、loop=false。action=walk 可选择 variant=man。ref.play/pause/replay 用于继续、暂停和重播，onPlay 报告实际播放状态，onComplete 在单次结束时触发。" : "IllustrationCharacter defaults to action=wave, variant=default, defaultPlay=false and loop=false. Use variant=man with action=walk. ref.play/pause/replay resumes, pauses or restarts. onPlay reports effective playback and onComplete fires after a single playback finishes.", zh ? "playbackRate=0.25 提供慢放。行走在开始与结束时整体淡入淡出，循环期间保持连续步态，关闭循环后在当前周期末尾淡出。Illustration 的 shapes 按数组顺序从后向前绘制，frames 按 60fps 编排；ref.triggerMotion/setFrame 控制播放和定位。" : "playbackRate=0.25 provides slow playback. Walking fades the whole character at playback boundaries, keeps a continuous gait while looping and fades out at the end of the current cycle when looping is disabled. Illustration paints shapes back to front in array order and uses a 60fps frame timeline. ref.triggerMotion/setFrame controls playback and seeking."] },
    responsiveBehavior: { status: "covered", content: [zh ? "为插画预留空间，使用 width、height 或 className 控制显示尺寸。人物静态图与动画在横竖矩形容器中均居中等比适配；Illustration 的 width/height 定义 SVG 坐标。" : "Reserve space and set display dimensions through width, height or className. Character posters and motion fit proportionally in rectangular frames. Illustration width/height defines the SVG coordinates."] },
    themeBehavior: { status: "covered", content: [zh ? "静态 SVG 使用主题 token，分析与安全场景保留材质明暗关系并使用柔和深色配色，消息与人物动作保留作者配色。HiTu 静态素材使用 MIT 许可，挥手使用 CC BY 4.0，行走、阅读和消息使用 Lottie Simple License；署名和完整条款随包提供。" : "Static SVG artwork uses theme tokens. Analytics and security preserve material highlights and shadows with softer dark-mode colors. Message and characters retain authored palettes. Static HiTu artwork uses MIT, greeting uses CC BY 4.0 and walking, reading and message use Lottie Simple License. Attribution and full terms ship with the package."] },
  };
}

export const MOTION_GUIDES_ZH = { motion: motionGuide(true), illustration: illustrationGuide(true) };
export const MOTION_GUIDES_EN = { motion: motionGuide(false), illustration: illustrationGuide(false) };

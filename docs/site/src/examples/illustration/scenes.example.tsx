import { useRef, useState } from "react";
import { Button, Checkbox, IllustrationScene, MotionProvider, useI18n, type IllustrationSceneName, type IllustrationSceneRef } from "@hustradio/unitary-ui";
import { DemoShowCode } from "../../components/demo-show-code";

const scenes: { id: IllustrationSceneName; zh: string; en: string; seconds: number }[] = [
  { id: "analytics", zh: "数据分析", en: "Data analysis", seconds: 1.2 },
  { id: "security", zh: "安全检查", en: "Security check", seconds: 1.2 },
  { id: "message", zh: "消息送出", en: "Message sent", seconds: 3 },
  { id: "reading", zh: "阅读学习", en: "Reading", seconds: 3 },
  { id: "empty", zh: "暂无结果", en: "No results", seconds: 4.017 },
  { id: "searching", zh: "搜索查找", en: "Searching", seconds: 3 },
];

const nativeSources: Partial<Record<IllustrationSceneName, { author: string; url: string }>> = {
  reading: { author: "Aniee", url: "https://lottiefiles.com/free-animation/reading-book-912aaJXfUf" },
  message: { author: "Abdul Latif", url: "https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn" },
  empty: { author: "Boltbite", url: "https://lottiefiles.com/free-animation/choosing-a-path-LLdYTJwO5p" },
  searching: { author: "Abdul Latif", url: "https://lottiefiles.com/free-animation/seo-specialists-work-on-high-quality-organic-search-traffic-IEAvBRqlp2" },
};

function SceneCard({ scene }: { scene: typeof scenes[number] }) {
  const zh = useI18n().locale === "zh-CN";
  const player = useRef<IllustrationSceneRef>(null);
  const [playing, setPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [loop, setLoop] = useState(false);
  const [slow, setSlow] = useState(false);
  const label = zh ? scene.zh : scene.en;
  const source = nativeSources[scene.id];
  const native = source !== undefined;
  const code = `import { IllustrationScene } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export default function Example() {
  return (
    <IllustrationScene
      scene="${scene.id}"
      defaultPlay${loop ? "\n      loop" : ""}${slow ? "\n      playbackRate={0.25}" : ""}
      width={320}
      height={240}
      aria-label="${label}"
    />
  );
}
`;
  return <div data-scene-demo={scene.id} className="min-w-0 rounded-lg border border-gray-200 bg-background p-4">
    <div className={`mx-auto max-w-xs ${native ? "rounded-md bg-white" : ""}`}>
      <IllustrationScene ref={player} scene={scene.id} loop={loop} playbackRate={slow ? 0.25 : 1} aria-label={label} className="w-full"
        onPlay={value => { setPlaying(value); if (value) setCompleted(false); }} onComplete={() => setCompleted(true)} />
    </div>
    <h3 className="mt-3 text-label-14 font-medium">{label}</h3>
    <p className="mt-1 text-label-12 text-muted-foreground">{scene.seconds}{zh ? " 秒" : " seconds"}</p>
    {source && <p className="mt-1 text-label-12 text-muted-foreground">
      <a className="underline" href={source.url} target="_blank" rel="noreferrer">{source.author}</a>{" · "}
      <a className="underline" href="https://lottiefiles.com/page/license" target="_blank" rel="noreferrer">Lottie Simple License</a>
    </p>}
    <div className="mt-4 flex flex-wrap gap-2">
      <Button size="small" data-scene-play onClick={() => player.current?.play()}>{zh ? "播放" : "Play"}</Button>
      <Button size="small" type="secondary" data-scene-pause onClick={() => player.current?.pause()}>{zh ? "暂停" : "Pause"}</Button>
      <Button size="small" type="secondary" data-scene-replay onClick={() => player.current?.replay()}>{zh ? "重播" : "Replay"}</Button>
    </div>
    <div className="mt-3 flex flex-wrap gap-4">
      <Checkbox checked={loop} data-scene-loop onChange={() => setLoop(!loop)}>{zh ? "循环" : "Loop"}</Checkbox>
      <Checkbox checked={slow} data-scene-slow onChange={() => setSlow(!slow)}>{zh ? "慢放" : "Slow motion"}</Checkbox>
    </div>
    <p role="status" className="mt-2 text-label-12 text-muted-foreground">{playing ? (zh ? "正在播放" : "Playing") : completed ? (zh ? "已完成" : "Completed") : (zh ? "已暂停" : "Paused")}</p>
    <div data-illustration-snippet={scene.id} className="-mx-4 -mb-4 mt-4"><DemoShowCode code={code} /></div>
  </div>;
}

export default function IllustrationScenesExample() {
  return <MotionProvider><div data-illustration-scenes className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
    {scenes.map(scene => <SceneCard key={scene.id} scene={scene} />)}
  </div></MotionProvider>;
}

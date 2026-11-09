import { useRef, useState } from "react";
import { Button, Checkbox, IllustrationCharacter, MotionProvider, useI18n, type IllustrationCharacterRef } from "@hustradio/unitary-ui";
import { DemoShowCode } from "../../components/demo-show-code";

function CharacterCard({ action, variant = "default" }: { action: "wave" | "walk"; variant?: "default" | "man" }) {
  const player = useRef<IllustrationCharacterRef>(null);
  const [playing, setPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [loop, setLoop] = useState(false);
  const [slow, setSlow] = useState(false);
  const zh = useI18n().locale === "zh-CN";
  const man = variant === "man";
  const name = action === "wave" ? "wave" : man ? "walk-man" : "walk";
  const labels = { wave: ["挥手问候", "Greeting"], walk: ["日常行走", "Casual walking"], "walk-man": ["侧身行走", "Walking man"] };
  const label = labels[name][zh ? 0 : 1];
  const code = `import { IllustrationCharacter } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export default function Example() {
  return (
    <IllustrationCharacter
      action="${action}"${man ? '\n      variant="man"' : ""}
      defaultPlay${loop ? "\n      loop" : ""}${slow ? "\n      playbackRate={0.25}" : ""}
      width={320}
      height={320}
      aria-label="${label}"
    />
  );
}
`;
  const source = action === "wave"
    ? { author: "Suhayra Sarwar", url: "https://lottiefiles.com/free-animation/guy-waving-y3EuqSvqix", license: "Lottie Simple License", terms: "https://lottiefiles.com/page/license" }
    : { author: man ? "Poritos Roy" : "Haider Irshad", url: man ? "https://lottiefiles.com/free-animation/walking-man-character-animation-orpHAMNQNB" : "https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS", license: "Lottie Simple License", terms: "https://lottiefiles.com/page/license" };
  return <div data-illustration-character-demo={name} className="min-w-0 rounded-lg border border-gray-200 bg-background p-4">
    <div className="mx-auto max-w-xs overflow-hidden rounded-md bg-white">
      <IllustrationCharacter ref={player} action={action} variant={variant} loop={loop} playbackRate={slow ? 0.25 : 1}
        onPlay={value => { setPlaying(value); if (value) setCompleted(false); }} onComplete={() => setCompleted(true)}
        aria-label={label} className="w-full" />
    </div>
    <h3 className="mt-3 text-label-14 font-medium">{label}</h3>
    {action === "wave" && <p className="mt-1 text-label-12 text-muted-foreground">{zh ? "原作完整循环约 2.14 秒" : "Complete original cycle, about 2.14 seconds"}</p>}
    <p className="mt-1 text-label-12 text-muted-foreground">
      <a href={source.url} target="_blank" rel="noreferrer" className="underline">{source.author}</a>
      {man && action === "walk" && <>{" · "}<a href="https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS" target="_blank" rel="noreferrer" className="underline">{zh ? "步态参考 Haider Irshad" : "Gait reference by Haider Irshad"}</a></>}
      {" · "}<a href={source.terms} target="_blank" rel="noreferrer" className="underline">{source.license}</a>
    </p>
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <Button size="small" data-character-play onClick={() => player.current?.play()}>{zh ? "播放" : "Play"}</Button>
      <Button size="small" type="secondary" data-character-pause onClick={() => player.current?.pause()}>{zh ? "暂停" : "Pause"}</Button>
      <Button size="small" type="secondary" data-character-replay onClick={() => player.current?.replay()}>{zh ? "重播" : "Replay"}</Button>
    </div>
    <div className="mt-3 flex flex-wrap gap-4">
      <Checkbox checked={loop} data-character-loop onChange={() => setLoop(!loop)}>{zh ? "循环" : "Loop"}</Checkbox>
      <Checkbox checked={slow} data-character-slow onChange={() => setSlow(!slow)}>{zh ? "慢放" : "Slow motion"}</Checkbox>
    </div>
    <p role="status" className="mt-2 text-label-12 text-muted-foreground">{playing ? (zh ? "正在播放" : "Playing") : completed ? (zh ? "已完成" : "Completed") : (zh ? "已暂停" : "Paused")}</p>
    <div data-illustration-snippet={name} className="-mx-4 -mb-4 mt-4"><DemoShowCode code={code} /></div>
  </div>;
}

export default function IllustrationCharactersExample() {
  return <MotionProvider><div data-illustration-characters className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
    <CharacterCard action="wave" />
    <CharacterCard action="walk" />
    <CharacterCard action="walk" variant="man" />
  </div></MotionProvider>;
}

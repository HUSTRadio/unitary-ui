import { useRef, useState } from "react";
import { Button, Checkbox, HituCharacter, MotionProvider, useI18n, type HituCharacterRef } from "@hustradio/unitary-ui";

function CharacterCard({ action }: { action: "wave" | "walk" }) {
  const player = useRef<HituCharacterRef>(null);
  const [playing, setPlaying] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [loop, setLoop] = useState(false);
  const [slow, setSlow] = useState(false);
  const zh = useI18n().locale === "zh-CN";
  const label = action === "wave" ? (zh ? "挥手问候 · Hello" : "Greeting · Hello") : (zh ? "行走 · Walk" : "Walking · Walk");
  return <div data-hitu-character-demo={action} className="w-full min-w-0 max-w-sm rounded-lg border border-gray-200 bg-background p-4">
    <div className="rounded-md bg-white">
      <HituCharacter ref={player} action={action} loop={loop} playbackRate={slow ? 0.25 : 1}
        onPlay={value => { setPlaying(value); if (value) setCompleted(false); }} onComplete={() => setCompleted(true)}
        aria-label={label} className="w-full" />
    </div>
    <h3 className="text-label-14 font-medium">{label}</h3>
    <p className="mt-2 text-copy-14 text-muted-foreground">{action === "wave"
      ? (zh ? "抬臂、两次招手与收势，约 1.52 秒。" : "Arm lift, two waves and return, about 1.52 seconds.")
      : (zh ? "连续侧身行走，淡入淡出各 0.16 秒；循环步态约 1.2 秒。" : "Continuous side-view walking, with 0.16-second fades; the walking cycle takes about 1.2 seconds.")}</p>
    <p className="mt-2 text-label-12 text-muted-foreground">
      <a href={action === "walk" ? "https://lottiefiles.com/free-animation/character-walk-using-rubber-hose-P0LT5IHPjS" : "https://rive.app/community/files/8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more/"} target="_blank" rel="noreferrer" className="underline">{action === "walk" ? "Haider Irshad" : "Raihan_DesignPX"}</a>
      {" · "}<a href={action === "walk" ? "https://lottiefiles.com/page/license" : "https://creativecommons.org/licenses/by/4.0/"} target="_blank" rel="noreferrer" className="underline">{action === "walk" ? "Lottie Simple License" : "CC BY 4.0"}</a>
      {action === "walk" ? (zh ? " · 原作步态；仅添加淡入淡出" : " · Original gait; opacity fades added") : (zh ? " · 原人物与配色；动作经过改编" : " · Original character and palette; adapted motion")}
    </p>
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <Button size="small" data-character-play onClick={() => player.current?.play()}>{zh ? "播放" : "Play"}</Button>
      <Button size="small" type="secondary" data-character-pause onClick={() => player.current?.pause()}>{zh ? "暂停" : "Pause"}</Button>
      <Button size="small" type="secondary" data-character-replay onClick={() => player.current?.replay()}>{zh ? "重播" : "Replay"}</Button>
    </div>
    <div className="mt-3 flex flex-wrap gap-4">
      <Checkbox checked={loop} data-character-loop onChange={() => setLoop(!loop)}>{zh ? "循环" : "Loop"}</Checkbox>
      <Checkbox checked={slow} data-character-slow onChange={() => setSlow(!slow)}>{zh ? "¼ 速审阅" : "¼ speed review"}</Checkbox>
    </div>
    <p role="status" className="mt-2 text-label-12 text-muted-foreground">{playing ? (zh ? "正在播放" : "Playing") : completed ? (zh ? "已完成" : "Completed") : (zh ? "已暂停" : "Paused")}</p>
  </div>;
}

export default function HituCharactersExample() {
  const zh = useI18n().locale === "zh-CN";
  return <MotionProvider><div data-hitu-characters className="w-full space-y-4">
    <p className="text-copy-14 text-muted-foreground">{zh ? "米色人物挥手与 Haider 的侧身行走。行走保留作者原动作，以实际观看的自然度与连贯性审阅。" : "The beige-shirt greeting and Haider’s side-view walk. Walking retains the author’s motion, reviewed for naturalness and continuity in actual playback."}</p>
    <CharacterCard action="wave" />
    <CharacterCard action="walk" />
    <p className="text-label-12 text-muted-foreground"><a data-hitu-research href="https://github.com/HUSTRadio/unitary-ui/blob/master/docs/audits/cc-character-candidate-review-2026-10-29.md" target="_blank" rel="noreferrer" className="underline">{zh ? "人物原作研究与来源记录" : "Character source research and attribution"}</a></p>
  </div></MotionProvider>;
}

import { useRef, useState } from "react";
import { Button, Checkbox, EmptyState, IllustrationScene, MotionProvider, useI18n, type IllustrationSceneRef } from "@hustradio/unitary-ui";

export default function IllustrationExample({ autoPlay = false }: { autoPlay?: boolean }) {
  const player = useRef<IllustrationSceneRef>(null);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const zh = useI18n().locale === "zh-CN";
  return <MotionProvider><div data-motion-illustration-demo className="w-full">
    <EmptyState title={zh ? "开启对话" : "Start a conversation"}
      description={zh ? "发送第一条消息，与团队保持联系。" : "Send the first message to connect with your team."}
      icon={<IllustrationScene ref={player} scene="message" defaultPlay={autoPlay} loop={loop}
        width={320} height={240} className="max-w-full rounded-md bg-white" onPlay={setPlaying}
        aria-label={zh ? "消息送出" : "Message sent"} />}>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button size="small" data-motion-play onClick={() => player.current?.play()}>{zh ? "播放" : "Play"}</Button>
        <Button size="small" type="secondary" data-motion-pause onClick={() => player.current?.pause()}>{zh ? "暂停" : "Pause"}</Button>
        <Button size="small" type="secondary" data-motion-replay onClick={() => player.current?.replay()}>{zh ? "重播" : "Replay"}</Button>
        <Checkbox checked={loop} data-motion-loop onChange={() => setLoop(!loop)}>{zh ? "循环" : "Loop"}</Checkbox>
      </div>
      <p role="status" className="text-label-12 text-muted-foreground">
        {playing ? (zh ? "正在播放" : "Playing") : (zh ? "已暂停" : "Paused")}
      </p>
    </EmptyState>
  </div></MotionProvider>;
}

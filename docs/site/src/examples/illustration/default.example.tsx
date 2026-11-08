import { useId, useRef, useState, type SVGProps } from "react";
import { Button } from "@hustradio/unitary-ui";
import { Checkbox } from "@hustradio/unitary-ui";
import { EmptyState } from "@hustradio/unitary-ui";
import { Illustration, type IllustrationRef } from "@hustradio/unitary-ui";
import { IllustrationBox, IllustrationFile } from "@hustradio/unitary-ui";
import { MotionProvider, motion, useMotionTransition } from "@hustradio/unitary-ui";
import { useI18n } from "@hustradio/unitary-ui";

// Split the existing asset at its mouth (186 + 114.348 in source coordinates).
// The file must cover the rear wall while the front wall covers the file.
function BoxSurface({ front = false, ...props }: SVGProps<SVGSVGElement> & { front?: boolean }) {
  const id = useId();
  const edge = 300.348;
  return (
    <svg viewBox="0 0 1024 1024" width={1024} height={1024} {...props}>
      <defs>
        <clipPath id={id}>
          <rect x={0} y={front ? edge : 0} width={1024} height={front ? 1024 - edge : edge} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}><IllustrationBox /></g>
    </svg>
  );
}

const BoxBack = Object.assign(BoxSurface, { width: 1024, height: 1024 });
const BoxFront = Object.assign(
  (props: SVGProps<SVGSVGElement>) => <BoxSurface {...props} front />,
  { width: 1024, height: 1024 },
);
const boxTransform = { x: 96, y: 160, scaleX: 0.32, scaleY: 0.32, originX: 0, originY: 0 };

const shapes = [
  { source: BoxBack, ...boxTransform },
  {
    source: IllustrationFile, x: 160, y: 32, scaleX: 0.2, scaleY: 0.2, originX: 0, originY: 0,
    frames: [{ frame: 0, y: 32 }, { frame: 36, y: 160 }, { frame: 71, y: 32 }],
  },
  { source: BoxFront, ...boxTransform },
];

function ArchiveScene({ autoPlay }: { autoPlay: boolean }) {
  const player = useRef<IllustrationRef>(null);
  const [playing, setPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const transition = useMotionTransition("feedback");
  const zh = useI18n().locale === "zh-CN";
  return (
    <div data-motion-illustration-demo className="w-full">
      <EmptyState
        className="px-4 py-6"
        title={zh ? "暂无文件" : "No Files Yet"}
        description={zh ? "添加文件，开始整理你的工作区。" : "Add a file to start organizing your workspace."}
        icon={
          <motion.div
            initial={transition.skipAnimations ? false : { opacity: 0 }}
            animate={{ opacity: 1, y: playing ? -4 : 0 }}
            transition={transition}
            className="w-60 max-w-full"
          >
            <Illustration
              ref={player}
              width={512}
              height={512}
              frames={72}
              shapes={shapes}
              defaultPlay={autoPlay}
              loop={loop}
              onPlay={setPlaying}
              className="block h-auto w-full"
            />
          </motion.div>
        }
      >
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button typeName="button" size="small" data-motion-play onClick={() => player.current?.triggerMotion(true)}>
            {zh ? "播放" : "Play"}
          </Button>
          <Button typeName="button" type="secondary" size="small" data-motion-pause onClick={() => player.current?.triggerMotion(false)}>
            {zh ? "暂停" : "Pause"}
          </Button>
          <Button typeName="button" type="secondary" size="small" data-motion-replay onClick={() => {
            player.current?.setFrame(0);
            player.current?.triggerMotion(true);
          }}>
            {zh ? "重播" : "Replay"}
          </Button>
          <Checkbox checked={loop} data-motion-loop onChange={() => setLoop(!loop)}>
            {zh ? "循环" : "Loop"}
          </Checkbox>
        </div>
        <p role="status" className="text-label-12 text-muted-foreground">
          {playing ? (zh ? "正在播放" : "Playing") : (zh ? "已暂停" : "Paused")}
        </p>
      </EmptyState>
    </div>
  );
}

export default function IllustrationExample({ autoPlay = false }: { autoPlay?: boolean }) {
  return <MotionProvider><ArchiveScene autoPlay={autoPlay} /></MotionProvider>;
}

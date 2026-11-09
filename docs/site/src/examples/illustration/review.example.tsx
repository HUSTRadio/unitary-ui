import { useState } from "react";
import { Button, useI18n } from "@hustradio/unitary-ui";
import workingNormal from "../../assets/illustration-scene-review/working-normal.mp4?url";
import workingQuarter from "../../assets/illustration-scene-review/working-quarter.mp4?url";
import workingLoops from "../../assets/illustration-scene-review/working-ten-loops.mp4?url";
import presentingNormal from "../../assets/illustration-scene-review/presenting-normal.mp4?url";
import presentingQuarter from "../../assets/illustration-scene-review/presenting-quarter.mp4?url";
import presentingLoops from "../../assets/illustration-scene-review/presenting-ten-loops.mp4?url";
import workingPoster from "@/vendor/illustration/characters/working/poster.png?url";
import presentingPoster from "@/vendor/illustration/characters/presenting/poster.png?url";
import readingNormal from "../../assets/illustration-scene-review/reading-normal.mp4?url";
import readingQuarter from "../../assets/illustration-scene-review/reading-quarter.mp4?url";
import readingLoops from "../../assets/illustration-scene-review/reading-ten-loops.mp4?url";
import readingPoster from "@/vendor/illustration/characters/reading/poster.png?url";
import messageNormal from "../../assets/illustration-scene-review/message-normal.mp4?url";
import messageQuarter from "../../assets/illustration-scene-review/message-quarter.mp4?url";
import messageLoops from "../../assets/illustration-scene-review/message-ten-loops.mp4?url";
import messagePoster from "@/vendor/illustration/characters/message/poster.png?url";

const candidates = [
  { id: "working", author: "Aniee", zh: "坐姿工作", en: "Working", seconds: 3,
    source: "https://lottiefiles.com/free-animation/coding-office-work-MOWsw1vdNz",
    poster: workingPoster, videos: [workingNormal, workingQuarter, workingLoops] },
  { id: "presenting", author: "Aniee", zh: "讲解演示", en: "Presenting", seconds: 6,
    source: "https://lottiefiles.com/free-animation/business-man-explaining-0O734Qb0va",
    poster: presentingPoster, videos: [presentingNormal, presentingQuarter, presentingLoops] },
  { id: "reading", author: "Aniee", zh: "阅读学习", en: "Reading", seconds: 6.006,
    source: "https://lottiefiles.com/free-animation/reading-book-912aaJXfUf",
    poster: readingPoster, videos: [readingNormal, readingQuarter, readingLoops] },
  { id: "message", author: "Abdul Latif", zh: "消息送出", en: "Message sent", seconds: 6,
    source: "https://lottiefiles.com/free-animation/mail-sent-animation-se6gk2i7vn",
    poster: messagePoster, videos: [messageNormal, messageQuarter, messageLoops] },
];

function Candidate({ candidate }: { candidate: typeof candidates[number] }) {
  const zh = useI18n().locale === "zh-CN";
  const [mode, setMode] = useState(0);
  return <figure data-scene-candidate={candidate.id} className="min-w-0 rounded-lg border border-gray-200 bg-background p-4">
    <video key={mode} controls playsInline preload="none" poster={candidate.poster} src={candidate.videos[mode]}
      aria-label={zh ? `${candidate.zh}原作审阅` : `${candidate.en} original review`} className="aspect-square w-full rounded-md bg-white" />
    <figcaption className="mt-3 space-y-2">
      <h3 className="text-label-14 font-medium">{zh ? candidate.zh : candidate.en}</h3>
      <p className="text-copy-14 text-muted-foreground">{zh ? `已接受原作 · ${candidate.seconds} 秒` : `Accepted original · ${candidate.seconds}s`}</p>
      <p className="text-label-12 text-muted-foreground">
        <a href={candidate.source} target="_blank" rel="noreferrer" className="underline">{candidate.author}</a>{" · "}
        <a href="https://lottiefiles.com/page/license" target="_blank" rel="noreferrer" className="underline">Lottie Simple License</a>
      </p>
      <div className="flex flex-wrap gap-2">
        {[zh ? "原速" : "Normal", zh ? "四分之一速度" : "Quarter speed", zh ? "十轮循环" : "Ten loops"].map((label, index) =>
          <Button key={index} size="small" type={mode === index ? "default" : "secondary"} aria-pressed={mode === index} onClick={() => setMode(index)}>{label}</Button>)}
      </div>
    </figcaption>
  </figure>;
}

export default function IllustrationSceneReview() {
  return <div data-illustration-scene-review className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
    {candidates.map(candidate => <Candidate key={candidate.id} candidate={candidate} />)}
  </div>;
}

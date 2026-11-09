import * as React from "react";
import { cubicProgress } from "@/lib/motion-easing";
import { MOTION_EASINGS } from "@/lib/motion-easing-defaults";
import { IllustrationDocument } from "@/vendor/hitu/library/artwork";
import {
  AnalyticsPanel, AnalyticsBarOne, AnalyticsBarTwo, AnalyticsBarThree, AnalyticsBarFour,
  CloudRear, CloudFront, CloudAccent, ShieldBody, ShieldInterior,
  EnvelopeBack, EnvelopeFront, EnvelopeLetter,
} from "./parts";

export type ProductScene = "upload" | "analytics" | "security" | "message";
export const sceneFrames: Record<ProductScene, number> = { upload: 84, analytics: 72, security: 72, message: 72 };

// 先在父层解析界面 token，再在子层绑定材质，避免同名变量循环引用。
// Resolve interface tokens on the parent before rebinding material colors below.
const paletteSources = {
  "--scene-paper": "light-dark(var(--background-100), var(--gray-1000))",
  "--scene-surface": "light-dark(var(--gray-200), color-mix(in srgb, var(--gray-1000) 88%, var(--background-100)))",
  "--scene-shade": "light-dark(var(--gray-300), color-mix(in srgb, var(--gray-1000) 75%, var(--background-100)))",
  "--scene-fold": "light-dark(var(--gray-400), color-mix(in srgb, var(--gray-1000) 65%, var(--background-100)))",
  "--scene-ink": "light-dark(var(--blue-1000), var(--blue-300))",
  "--scene-blue": "light-dark(var(--blue-600), var(--blue-900))",
  "--scene-blue-tint": "light-dark(var(--blue-300), color-mix(in srgb, var(--blue-900) 28%, var(--gray-1000)))",
  "--scene-highlight": "light-dark(var(--blue-100), color-mix(in srgb, var(--blue-900) 12%, var(--gray-1000)))",
  "--scene-amber": "light-dark(var(--amber-500), var(--amber-700))",
  "--scene-red": "light-dark(var(--red-600), var(--red-900))",
  "--scene-green": "light-dark(var(--green-500), var(--green-900))",
} as React.CSSProperties;

const materialColors = {
  "--background-100": "var(--scene-paper)",
  "--gray-200": "var(--scene-surface)",
  "--gray-300": "var(--scene-shade)",
  "--gray-400": "var(--scene-fold)",
  "--blue-1000": "var(--scene-ink)",
  "--blue-600": "var(--scene-blue)",
  "--blue-300": "var(--scene-blue-tint)",
  "--blue-100": "var(--scene-highlight)",
  "--amber-500": "var(--scene-amber)",
  "--red-600": "var(--scene-red)",
  "--green-500": "var(--scene-green)",
} as React.CSSProperties;

function progress(frame: number, start: number, end: number) {
  return cubicProgress((frame - start) / (end - start), MOTION_EASINGS["--ease-snap"]);
}

function CompletionMark({ amount, x, y }: { amount: number; x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`} opacity={amount} data-scene-part="completion">
    <circle r={56} fill="var(--green-700)" />
    <path d="M-24 0 -6 19 28-23" fill="none" stroke="var(--background-100)" strokeWidth={11}
      strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - amount} />
  </g>;
}

function UploadArtwork({ frame }: { frame: number }) {
  const lift = progress(frame, 8, 54);
  return <>
    <g transform="translate(77 -70) scale(.85)" data-scene-part="cloud-rear"><CloudRear /></g>
    <g transform={`translate(384 ${720 - 410 * lift}) scale(.25)`} data-scene-part="document">
      <IllustrationDocument />
    </g>
    <g transform="translate(77 -70) scale(.85)" data-scene-part="cloud-front"><CloudFront /><CloudAccent /></g>
    <path d="M512 745V654M486 681 512 654 538 681" fill="none" stroke="var(--blue-600)" strokeWidth={13}
      strokeLinecap="round" strokeLinejoin="round" opacity={1 - progress(frame, 8, 26)} />
    <CompletionMark amount={progress(frame, 52, 68)} x={770} y={625} />
  </>;
}

const bars = [AnalyticsBarOne, AnalyticsBarTwo, AnalyticsBarThree, AnalyticsBarFour];
function AnalyticsArtwork({ frame }: { frame: number }) {
  return <>
    <AnalyticsPanel />
    {bars.map((Bar, index) => <g key={index} data-scene-part={`bar-${index + 1}`}
      transform={`translate(0 757.3) scale(1 ${Math.max(0.001, progress(frame, 6 + index * 5, 34 + index * 5))}) translate(0 -757.3)`}>
      <Bar />
    </g>)}
    <g data-scene-part="highlight" opacity={progress(frame, 48, 60)}>
      <rect x={512} y={298} width={146} height={50} rx={12} fill="var(--blue-100)" />
      <path d="M538 325H578M590 325H628" stroke="var(--blue-700)" strokeWidth={8} strokeLinecap="round" />
      <path d="M584 348V367" stroke="var(--blue-500)" strokeWidth={4} />
    </g>
  </>;
}

function SecurityArtwork({ frame }: { frame: number }) {
  const mask = React.useId();
  const scan = progress(frame, 6, 44);
  return <>
    <defs><mask id={mask} maskUnits="userSpaceOnUse" x={0} y={0} width={1024} height={1024} style={{ maskType: "alpha" }}>
      <ShieldInterior />
    </mask></defs>
    <ShieldBody />
    <g mask={`url(#${mask})`} data-scene-part="scan" opacity={1 - progress(frame, 42, 48)}>
      <rect x={180} y={140 + scan * 720} width={680} height={72} fill="var(--blue-300)" opacity={0.7} />
      <path d={`M180 ${212 + scan * 720}H860`} stroke="var(--blue-100)" strokeWidth={8} />
    </g>
    <g opacity={progress(frame, 44, 58)} data-scene-part="completion">
      <path d="M380 496 476 590 658 382" fill="none" stroke="var(--background-100)" strokeWidth={42}
        strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - progress(frame, 44, 58)} />
    </g>
  </>;
}

function MessageArtwork({ frame }: { frame: number }) {
  const delivery = progress(frame, 8, 46);
  return <g transform="translate(82 20) scale(.84)">
    <g data-scene-part="envelope-back"><EnvelopeBack /></g>
    <g data-scene-part="letter" transform={`translate(0 ${-172 + delivery * 172})`}><EnvelopeLetter /></g>
    <g data-scene-part="envelope-front"><EnvelopeFront /></g>
    <CompletionMark amount={progress(frame, 48, 60)} x={880} y={840} />
  </g>;
}

const artwork = { upload: UploadArtwork, analytics: AnalyticsArtwork, security: SecurityArtwork, message: MessageArtwork };

/** 每个场景明确维护遮挡与局部坐标，时间推进由 Illustration 负责。
 * Illustration owns timing. Each scene owns its drawing order and local coordinates. */
export function ProductSceneArtwork({ scene, frame }: { scene: ProductScene; frame: number }) {
  const Artwork = artwork[scene];
  return <g style={paletteSources} data-scene-palette="material">
    <g style={materialColors}><Artwork frame={frame} /></g>
  </g>;
}

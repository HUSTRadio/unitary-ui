"use client";

import * as React from "react";
import { useMotionReduced } from "@/lib/motion-policy";
import { ProductSceneArtwork, sceneFrames, type ProductScene } from "@/vendor/hitu/scenes/artwork";
import { Illustration, type IllustrationRef, type IllustrationShape } from "./illustration";
import { IllustrationLottieView } from "./illustration-lottie-view";
import readingPoster from "@/vendor/illustration/characters/reading/poster.png?inline";
import readingDarkPoster from "@/vendor/illustration/characters/reading/poster.dark.png?inline";
import messagePoster from "@/vendor/illustration/characters/message/poster.png?inline";
import messageDarkPoster from "@/vendor/illustration/characters/message/poster.dark.png?inline";
import searchingPoster from "@/vendor/illustration/characters/searching/poster.png?inline";
import searchingDarkPoster from "@/vendor/illustration/characters/searching/poster.dark.png?inline";
import emptyPoster from "@/vendor/illustration/characters/empty/poster.png?inline";
import emptyDarkPoster from "@/vendor/illustration/characters/empty/poster.dark.png?inline";
import type { NativeSceneName } from "./illustration-character-runtime";

export type IllustrationSceneName = ProductScene | NativeSceneName;

export interface IllustrationSceneProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onPlay"> {
  scene: IllustrationSceneName;
  defaultPlay?: boolean;
  loop?: boolean;
  playbackRate?: 1 | 0.25;
  width?: number;
  height?: number;
  onPlay?: (playing: boolean) => void;
  onComplete?: () => void;
}

export interface IllustrationSceneRef {
  play(): void;
  pause(): void;
  replay(): void;
}

const emptyShapes: readonly IllustrationShape[] = [];
const fadeOutFrames = 6;
const resetFrames = 14;

/** 单次保留终态，重复时整体淡出并复位。SVG 时钟复用 Illustration。
 * Holds the completed scene. Repeats reset the whole drawing using Illustration's clock. */
const ProductScenePlayer = /* @__PURE__ */ React.forwardRef<IllustrationSceneRef, Omit<IllustrationSceneProps, "scene"> & { scene: ProductScene }>(function ProductScenePlayer({
  scene, defaultPlay = false, loop = false, playbackRate = 1, width, height, onPlay, onComplete, style, ...props
}, forwardedRef) {
  const player = React.useRef<IllustrationRef>(null);
  const requested = React.useRef(defaultPlay);
  const complete = React.useRef(false);
  const callbacks = React.useRef({ onPlay, onComplete, loop });
  callbacks.current = { onPlay, onComplete, loop };
  const [frame, setFrame] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const reduced = useMotionReduced();
  const rate = playbackRate === 0.25 ? 0.25 : 1;
  const end = sceneFrames[scene];

  const replay = React.useCallback(() => {
    if (reduced) return;
    complete.current = false;
    requested.current = true;
    player.current?.setFrame(0);
    player.current?.triggerMotion(true);
  }, [reduced]);
  React.useImperativeHandle(forwardedRef, () => ({
    play() {
      if (reduced) return;
      if (complete.current) { replay(); return; }
      requested.current = true;
      player.current?.triggerMotion(true);
    },
    pause() { requested.current = false; player.current?.triggerMotion(false); },
    replay,
  }), [reduced, replay]);

  React.useEffect(() => {
    complete.current = false;
    player.current?.setFrame(0);
    player.current?.triggerMotion(requested.current);
  }, [scene, rate]);

  const updateFrame = React.useCallback((value: number) => {
    const position = value * rate;
    setFrame(position);
    if (position !== end || callbacks.current.loop || complete.current) return;
    complete.current = true;
    requested.current = false;
    player.current?.triggerMotion(false);
    callbacks.current.onComplete?.();
  }, [end, rate]);
  const updatePlay = React.useCallback((value: boolean) => {
    setPlaying(value);
    callbacks.current.onPlay?.(value);
  }, []);

  const reset = frame > end + fadeOutFrames;
  const pose = reset ? 0 : Math.min(frame, end);
  const opacity = frame <= end ? 1 : reset
    ? Math.max(0, (frame - end - fadeOutFrames - 1) / (resetFrames - fadeOutFrames - 1))
    : 1 - (frame - end) / fadeOutFrames;
  const named = Boolean(props["aria-label"] || props["aria-labelledby"]);
  return <div {...props} role={props.role ?? (named ? "img" : undefined)}
    aria-hidden={props["aria-hidden"] ?? (named ? undefined : true)} data-slot="illustration-scene" data-scene={scene}
    data-playing={playing} data-state={reduced ? "static" : complete.current ? "complete" : playing ? "playing" : "paused"}
    style={{ aspectRatio: "1", maxWidth: "100%", ...(width === undefined ? {} : { width }), ...(height === undefined ? {} : { height }), ...style }}>
    <Illustration ref={player} width={1024} height={1024} shapes={emptyShapes}
      frames={(end + resetFrames) / rate + 1} defaultPlay={defaultPlay} loop
      onFrame={updateFrame} onPlay={updatePlay} aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}>
      <g opacity={opacity} data-scene-composite><ProductSceneArtwork scene={scene} frame={pose} /></g>
    </Illustration>
  </div>;
});

const posters = {
  empty: { url: emptyPoster, darkUrl: emptyDarkPoster, width: 512, height: 512 },
  reading: { url: readingPoster, darkUrl: readingDarkPoster, width: 512, height: 512 },
  message: { url: messagePoster, darkUrl: messageDarkPoster, width: 512, height: 512 },
  searching: { url: searchingPoster, darkUrl: searchingDarkPoster, width: 1000, height: 656 },
};

export const IllustrationScene = /* @__PURE__ */ React.forwardRef<IllustrationSceneRef, IllustrationSceneProps>(function IllustrationScene({ scene, ...props }, ref) {
  if (scene === "reading" || scene === "message" || scene === "searching" || scene === "empty") {
    return <IllustrationLottieView {...props} ref={ref} action={scene} poster={posters[scene]} dataSlot="illustration-scene" data-scene={scene} />;
  }
  return <ProductScenePlayer {...props} ref={ref} scene={scene} />;
});

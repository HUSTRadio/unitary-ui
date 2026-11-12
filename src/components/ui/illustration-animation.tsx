"use client";

import * as React from "react";
import { useMotionReduced } from "@/lib/motion-policy";
import type { CharacterController, IllustrationAnimationSource } from "./illustration-character-runtime";

export type { IllustrationAnimationSource };

export interface IllustrationAnimationPoster {
  url: string;
  width: number;
  height: number;
}

export interface IllustrationAnimationProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onPlay"> {
  /** Lottie JSON URL or parsed animation object. */
  animation: IllustrationAnimationSource;
  /** Optional dark-theme Lottie JSON URL/object. */
  darkAnimation?: IllustrationAnimationSource;
  poster: IllustrationAnimationPoster;
  /** Optional poster selected when the nearest data-theme is dark. */
  darkPoster?: IllustrationAnimationPoster;
  /** Timeline duration in seconds; must be finite and positive. */
  durationSeconds?: number;
  /** Playback multiplier. */
  rate?: 1 | 0.25;
  defaultPlay?: boolean;
  loop?: boolean;
  width?: number;
  height?: number;
  onPlay?: (playing: boolean) => void;
  onComplete?: () => void;
}

export interface IllustrationAnimationRef { play(): void; pause(): void; replay(): void; }

function readDark(element: HTMLElement | null): boolean {
  const themed = element?.closest<HTMLElement>("[data-theme]")?.dataset.theme;
  if (themed === "dark") return true;
  if (themed === "light") return false;
  return Boolean(element?.ownerDocument.defaultView?.matchMedia?.("(prefers-color-scheme: dark)").matches);
}

export const IllustrationAnimation = React.forwardRef<IllustrationAnimationRef, IllustrationAnimationProps>(function IllustrationAnimation({
  animation, darkAnimation, poster, darkPoster, durationSeconds = 4, rate = 1, defaultPlay = false, loop = false,
  width, height, onPlay, onComplete, style, ...props
}, forwardedRef) {
  const root = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const controller = React.useRef<CharacterController | null>(null);
  const request = React.useRef(defaultPlay);
  const callbacks = React.useRef({ onPlay, onComplete });
  const progress = React.useRef(0);
  const reported = React.useRef(false);
  const [dark, setDark] = React.useState(false);
  const [requested, setRequested] = React.useState(defaultPlay);
  const [status, setStatus] = React.useState<"static" | "loading" | "ready" | "error">("static");
  const [visible, setVisible] = React.useState(false);
  const [pageVisible, setPageVisible] = React.useState(false);
  const [activated, setActivated] = React.useState(false);
  const reduced = useMotionReduced();
  callbacks.current = { onPlay, onComplete };
  const source = dark && darkAnimation ? darkAnimation : animation;
  const shownPoster = dark && darkPoster ? darkPoster : poster;
  const effective = requested && visible && pageVisible && !reduced && status === "ready";
  const setRequest = React.useCallback((value: boolean) => { request.current = value; setRequested(value); }, []);

  React.useImperativeHandle(forwardedRef, () => ({
    play() { if (!reduced) setRequest(true); },
    pause() { controller.current?.pause(); setRequest(false); },
    replay() { if (!reduced) { controller.current?.pause(); setRequest(true); setActivated(false); queueMicrotask(() => setActivated(true)); } },
  }), [reduced, setRequest]);

  React.useEffect(() => {
    const element = root.current, doc = element?.ownerDocument, view = doc?.defaultView;
    if (!element || !doc || !view) return;
    const sync = () => setDark(readDark(element));
    sync();
    const observer = view.MutationObserver ? new view.MutationObserver(sync) : undefined;
    const themed = element.closest<HTMLElement>("[data-theme]");
    observer?.observe(themed ?? doc.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const media = view.matchMedia?.("(prefers-color-scheme: dark)");
    media?.addEventListener?.("change", sync);
    const visibility = () => { setPageVisible(!doc.hidden); };
    visibility(); doc.addEventListener("visibilitychange", visibility);
    const intersection = view.IntersectionObserver ? new view.IntersectionObserver(entries => { const entry = entries.find(item => item.target === element); if (entry) setVisible(entry.isIntersecting); }) : undefined;
    if (intersection) intersection.observe(element); else setVisible(true);
    return () => { observer?.disconnect(); intersection?.disconnect(); media?.removeEventListener?.("change", sync); doc.removeEventListener("visibilitychange", visibility); };
  }, []);

  React.useEffect(() => { if (requested && visible && pageVisible) setActivated(true); }, [requested, visible, pageVisible]);
  React.useEffect(() => {
    if (!activated || reduced || !canvas.current) { setStatus("static"); return; }
    const abort = new AbortController();
    let instance: CharacterController | undefined;
    setStatus("loading");
    import("./illustration-character-runtime").then(({ createCharacter }) => createCharacter(canvas.current!, "wave", rate, () => { if (!abort.signal.aborted && !loop) { setRequest(false); callbacks.current.onComplete?.(); } }, abort.signal, "default", { source, durationSeconds }, "light", progress.current))
      .then(created => { if (abort.signal.aborted) { created.dispose(); return; } instance = created; controller.current = created; created.loop(loop); setStatus("ready"); })
      .catch(() => { if (!abort.signal.aborted) setStatus("error"); });
    return () => { progress.current = instance?.progress() ?? progress.current; abort.abort(); instance?.dispose(); if (controller.current === instance) controller.current = null; };
  }, [activated, reduced, source, durationSeconds, rate, loop, setRequest]);
  React.useEffect(() => { if (effective) controller.current?.play(); else controller.current?.pause(); }, [effective]);
  React.useEffect(() => { controller.current?.loop(loop); }, [loop]);
  React.useEffect(() => {
    if (reported.current !== effective) { reported.current = effective; callbacks.current.onPlay?.(effective); }
  }, [effective]);
  React.useEffect(() => {
    const element = root.current, view = element?.ownerDocument.defaultView;
    if (!element || !view) return;
    const resize = () => controller.current?.resize();
    const observer = view.ResizeObserver ? new view.ResizeObserver(resize) : undefined;
    observer?.observe(element); view.addEventListener("resize", resize);
    return () => { observer?.disconnect(); view.removeEventListener("resize", resize); };
  }, []);
  const named = Boolean(props["aria-label"] || props["aria-labelledby"]);
  return <div {...props} ref={root} role={props.role ?? (named ? "img" : undefined)} aria-hidden={props["aria-hidden"] ?? (named ? undefined : true)} data-slot="illustration-animation" data-state={reduced ? "static" : status} data-playing={effective} data-theme-variant={dark ? "dark" : "light"} style={{ position: "relative", aspectRatio: `${shownPoster.width} / ${shownPoster.height}`, maxWidth: "100%", ...(width === undefined ? {} : { width }), ...(height === undefined ? {} : { height }), ...style }}>
    <img aria-hidden="true" alt="" src={shownPoster.url} width={shownPoster.width} height={shownPoster.height} style={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%", objectFit: "contain", visibility: status === "ready" && !reduced ? "hidden" : "visible" }} />
    <canvas ref={canvas} aria-hidden="true" width="512" height="512" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", visibility: status === "ready" && !reduced ? "visible" : "hidden" }} />
  </div>;
});

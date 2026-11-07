"use client";

import * as React from "react";

import { useMotionReduced } from "@/lib/motion-policy";
// Inline the small fallback so importing the package also works in IIFE/SSR consumers.
import posterUrl from "@/vendor/hitu/characters/poster.png?inline";
import walkPosterUrl from "@/vendor/hitu/characters/haider-walk/poster.png?inline";
import type { CharacterController } from "./hitu-character-runtime";

export interface HituCharacterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onPlay"> {
  /** Attributed character greeting or walking, played as local Lottie vectors. */
  action?: "wave" | "walk";
  defaultPlay?: boolean;
  loop?: boolean;
  /** Normal playback or quarter-speed motion review; changing it restarts the scene. */
  playbackRate?: 1 | 0.25;
  width?: number;
  height?: number;
  /** Effective playback, including loading, visibility and motion preferences. */
  onPlay?: (playing: boolean) => void;
  /** Fires once after a single wave returns to rest or a walk finishes fading out. */
  onComplete?: () => void;
}

export interface HituCharacterRef {
  play(): void;
  pause(): void;
  replay(): void;
}

/** Greeting by Raihan_DesignPX and native walking cycle by Haider Irshad. */
export const HituCharacter = /* @__PURE__ */ React.forwardRef<HituCharacterRef, HituCharacterProps>(function HituCharacter({
  action = "wave", defaultPlay = false, loop = false, playbackRate = 1,
  width, height, onPlay, onComplete, style, ...props
}, forwardedRef) {
  const root = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const controller = React.useRef<CharacterController | null>(null);
  const callbacks = React.useRef({ onPlay, onComplete });
  const request = React.useRef(defaultPlay);
  const [requested, setRequested] = React.useState(defaultPlay);
  const [visible, setVisible] = React.useState(false);
  const [pageVisible, setPageVisible] = React.useState(false);
  const [activated, setActivated] = React.useState(false);
  const [revision, restart] = React.useReducer(value => value + 1, 0);
  const [scene, setScene] = React.useState<{ action: "wave" | "walk"; status: "static" | "loading" | "ready" | "error" }>({ action: action === "walk" ? "walk" : "wave", status: "static" });
  const reduced = useMotionReduced();
  const loopRef = React.useRef(loop);
  loopRef.current = loop;
  callbacks.current = { onPlay, onComplete };
  const allowed = visible && pageVisible && !reduced;
  const actionName = action === "walk" ? "walk" : "wave";
  const status = scene.action === actionName ? scene.status : activated ? "loading" : "static";
  const effective = requested && allowed && status === "ready";
  const rate = playbackRate === 0.25 ? 0.25 : 1;

  const setRequest = React.useCallback((value: boolean) => {
    request.current = value;
    setRequested(value);
  }, []);
  React.useImperativeHandle(forwardedRef, () => ({
    play() { if (!reduced) setRequest(true); },
    pause() { controller.current?.pause(); setRequest(false); },
    replay() { if (!reduced) { controller.current?.pause(); restart(); setRequest(true); } },
  }), [reduced, setRequest]);

  React.useEffect(() => {
    const element = root.current, doc = element?.ownerDocument, view = doc?.defaultView;
    if (!element || !doc || !view) return;
    let active = true;
    const visibility = () => { if (active) setPageVisible(!doc.hidden); };
    visibility();
    doc.addEventListener("visibilitychange", visibility);
    const observer = view.IntersectionObserver ? new view.IntersectionObserver(entries => {
      const entry = entries.find(item => item.target === element);
      if (active && entry) setVisible(entry.isIntersecting);
    }) : undefined;
    if (observer) observer.observe(element); else setVisible(true);
    return () => { active = false; observer?.disconnect(); doc.removeEventListener("visibilitychange", visibility); };
  }, []);

  React.useEffect(() => {
    if (requested && allowed) setActivated(true);
  }, [requested, allowed]);

  React.useEffect(() => {
    if (!activated || reduced || !canvas.current) { setScene({ action: actionName, status: "static" }); return; }
    const abort = new AbortController();
    let instance: CharacterController | undefined;
    setScene({ action: actionName, status: "loading" });
    import("./hitu-character-runtime").then(module => module.createCharacter(
      canvas.current!, actionName, rate,
      () => {
        if (abort.signal.aborted || !request.current || loopRef.current) return;
        setRequest(false);
        callbacks.current.onComplete?.();
      },
      abort.signal,
    )).then(created => {
      if (abort.signal.aborted) { created.dispose(); return; }
      instance = created;
      controller.current = created;
      created.loop(loopRef.current);
      setScene({ action: actionName, status: "ready" });
    }).catch(() => { if (!abort.signal.aborted) setScene({ action: actionName, status: "error" }); });
    return () => {
      abort.abort();
      instance?.dispose();
      if (controller.current === instance) controller.current = null;
    };
  }, [activated, reduced, actionName, rate, revision, setRequest]);

  React.useEffect(() => {
    const instance = controller.current;
    if (effective) instance?.play(); else instance?.pause();
  }, [effective, status, revision]);
  React.useEffect(() => { controller.current?.loop(loop); }, [loop]);
  React.useEffect(() => {
    const element = root.current, view = element?.ownerDocument.defaultView;
    if (!element || !view) return;
    const resize = () => controller.current?.resize();
    const observer = view.ResizeObserver ? new view.ResizeObserver(resize) : undefined;
    observer?.observe(element);
    view.addEventListener("resize", resize);
    return () => { observer?.disconnect(); view.removeEventListener("resize", resize); };
  }, []);
  const reported = React.useRef(false);
  React.useEffect(() => {
    if (reported.current !== effective) {
      reported.current = effective;
      callbacks.current.onPlay?.(effective);
    }
  }, [effective]);

  const named = Boolean(props["aria-label"] || props["aria-labelledby"]);
  return <div
    {...props} ref={root} role={props.role ?? (named ? "img" : undefined)}
    aria-hidden={props["aria-hidden"] ?? (named ? undefined : true)}
    data-slot="hitu-character" data-action={actionName} data-state={reduced ? "static" : status}
    data-playing={effective} data-playback-rate={rate}
    style={{ position: "relative", aspectRatio: "1", maxWidth: "100%", ...(width === undefined ? {} : { width }), ...(height === undefined ? {} : { height }), ...style }}
  >
    <img aria-hidden="true" alt="" src={actionName === "walk" ? walkPosterUrl : posterUrl} width={actionName === "walk" ? 613 : 512} height={actionName === "walk" ? 1080 : 512}
      style={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", visibility: status === "ready" && !reduced ? "hidden" : "visible" }}
      />
    <canvas ref={canvas} aria-hidden="true" width="512" height="512"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", visibility: status === "ready" && !reduced ? "visible" : "hidden" }} />
  </div>;
});

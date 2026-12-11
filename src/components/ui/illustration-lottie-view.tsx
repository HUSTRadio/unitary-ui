"use client";

import * as React from "react";

import { useMotionReduced } from "@/lib/motion-policy";
import type { CharacterController, NativeSceneName } from "./illustration-character-runtime";

export interface LottieViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onPlay"> {
  /** Local vector action with shared playback and fallback lifecycle. */
  action?: "wave" | "walk" | NativeSceneName;
  poster: { url: string; darkUrl?: string; width: number; height: number };
  dataSlot?: "illustration-character" | "illustration-scene";
  /** The additional side-view walking character is available for action="walk". */
  variant?: "default" | "man";
  defaultPlay?: boolean;
  loop?: boolean;
  /** Normal playback or quarter-speed motion review; changing it restarts the scene. */
  playbackRate?: 1 | 0.25;
  width?: number;
  height?: number;
  /** Effective playback, including loading, visibility and motion preferences. */
  onPlay?: (playing: boolean) => void;
  /** Fires once when a non-looping action reaches its final pose. */
  onComplete?: () => void;
}

export interface LottieViewRef {
  play(): void;
  pause(): void;
  replay(): void;
}

/** 本地 Lottie 的共享加载、可见性与静态回退。
 * Shared loading, visibility and static fallback for local Lottie resources. */
export const IllustrationLottieView = /* @__PURE__ */ React.forwardRef<LottieViewRef, LottieViewProps>(function IllustrationLottieView({
  action = "wave", variant = "default", defaultPlay = false, loop = false, playbackRate = 1,
  poster, dataSlot = "illustration-character", width, height, onPlay, onComplete, style, ...props
}, forwardedRef) {
  const actionName = action;
  const variantName = actionName === "walk" && variant === "man" ? "man" : "default";
  const sceneName = variantName === "man" ? "man" : actionName;
  const root = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const controller = React.useRef<CharacterController | null>(null);
  const callbacks = React.useRef({ onPlay, onComplete });
  const request = React.useRef(defaultPlay);
  const [requested, setRequested] = React.useState(defaultPlay);
  const [visible, setVisible] = React.useState(false);
  const [pageVisible, setPageVisible] = React.useState(false);
  const [activated, setActivated] = React.useState(false);
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  const [revision, restart] = React.useReducer(value => value + 1, 0);
  const resume = React.useRef<{ scene: string; rate: number; revision: number; progress: number } | undefined>(undefined);
  const [scene, setScene] = React.useState<{ key: string; status: "static" | "loading" | "ready" | "error" }>({ key: sceneName, status: "static" });
  const reduced = useMotionReduced();
  const loopRef = React.useRef(loop);
  loopRef.current = loop;
  callbacks.current = { onPlay, onComplete };
  const allowed = visible && pageVisible && !reduced;
  const status = scene.key === sceneName ? scene.status : activated ? "loading" : "static";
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
    const syncTheme = () => {
      const value = element.closest<HTMLElement>("[data-theme]")?.dataset.theme;
      setTheme(value === "dark" || (value !== "light" && Boolean(view.matchMedia?.("(prefers-color-scheme: dark)").matches)) ? "dark" : "light");
    };
    syncTheme();
    const themeObserver = view.MutationObserver ? new view.MutationObserver(syncTheme) : undefined;
    themeObserver?.observe(element.closest<HTMLElement>("[data-theme]") ?? doc.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const visibility = () => { if (active) setPageVisible(!doc.hidden); };
    visibility();
    doc.addEventListener("visibilitychange", visibility);
    const observer = view.IntersectionObserver ? new view.IntersectionObserver(entries => {
      const entry = entries.find(item => item.target === element);
      if (active && entry) setVisible(entry.isIntersecting);
    }) : undefined;
    if (observer) observer.observe(element); else setVisible(true);
    return () => { active = false; observer?.disconnect(); themeObserver?.disconnect(); doc.removeEventListener("visibilitychange", visibility); };
  }, []);

  React.useEffect(() => {
    if (requested && allowed) setActivated(true);
  }, [requested, allowed]);

  React.useEffect(() => {
    if (!activated || reduced || !canvas.current) { setScene({ key: sceneName, status: "static" }); return; }
    const abort = new AbortController();
    let instance: CharacterController | undefined;
    const saved = resume.current;
    const initialProgress = saved?.scene === sceneName && saved.rate === rate && saved.revision === revision
      ? saved.progress : undefined;
    setScene({ key: sceneName, status: "loading" });
    import("./illustration-character-runtime").then(module => module.createCharacter(
      canvas.current!, actionName, rate,
      () => {
        if (abort.signal.aborted || !request.current || loopRef.current) return;
        setRequest(false);
        callbacks.current.onComplete?.();
      },
      abort.signal,
      variantName,
      undefined,
      theme,
      initialProgress,
    )).then(created => {
      if (abort.signal.aborted) { created.dispose(); return; }
      instance = created;
      controller.current = created;
      created.loop(loopRef.current);
      setScene({ key: sceneName, status: "ready" });
    }).catch(() => { if (!abort.signal.aborted) setScene({ key: sceneName, status: "error" }); });
    return () => {
      if (instance) resume.current = { scene: sceneName, rate, revision, progress: instance.progress() };
      abort.abort();
      instance?.dispose();
      if (controller.current === instance) controller.current = null;
    };
  }, [activated, reduced, actionName, variantName, sceneName, rate, theme, revision, setRequest]);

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
    data-slot={dataSlot} data-action={actionName} data-variant={variantName} data-state={reduced ? "static" : status}
    data-playing={effective} data-playback-rate={rate}
    style={{ position: "relative", aspectRatio: "1", maxWidth: "100%", ...(width === undefined ? {} : { width }), ...(height === undefined ? {} : { height }), ...style }}
  >
    <img aria-hidden="true" alt="" src={theme === "dark" && poster.darkUrl ? poster.darkUrl : poster.url} width={poster.width} height={poster.height}
      style={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%", objectFit: "contain", objectPosition: "center", visibility: status === "ready" && !reduced ? "hidden" : "visible" }}
      />
    <canvas ref={canvas} aria-hidden="true" width="512" height="512"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", visibility: status === "ready" && !reduced ? "visible" : "hidden" }} />
  </div>;
});

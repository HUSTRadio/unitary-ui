// Imported only after a visible character receives a playback request.
import lottie, { type AnimationConfigWithData, type AnimationItem } from "lottie-web/build/player/lottie_light_canvas";
import waveUrl from "@/vendor/illustration/characters/wave/wave-scene.json?url&no-inline";
import waveDarkUrl from "@/vendor/illustration/characters/wave/wave-scene.dark.json?url&no-inline";
import walkUrl from "@/vendor/hitu/characters/haider-walk/walk-sequence.json?url&no-inline";
import walkDarkUrl from "@/vendor/hitu/characters/haider-walk/walk-sequence.dark.json?url&no-inline";
import manUrl from "@/vendor/hitu/characters/poritos-walk/man-walk-sequence.json?url&no-inline";
import manDarkUrl from "@/vendor/hitu/characters/poritos-walk/man-walk-sequence.dark.json?url&no-inline";
import readingUrl from "@/vendor/illustration/characters/reading/reading-scene.json?url&no-inline";
import readingDarkUrl from "@/vendor/illustration/characters/reading/reading-scene.dark.json?url&no-inline";
import messageUrl from "@/vendor/illustration/characters/message/message-scene.json?url&no-inline";
import messageDarkUrl from "@/vendor/illustration/characters/message/message-scene.dark.json?url&no-inline";
import searchingUrl from "@/vendor/illustration/characters/searching/searching-scene.json?url&no-inline";
import searchingDarkUrl from "@/vendor/illustration/characters/searching/searching-scene.dark.json?url&no-inline";
import emptyUrl from "@/vendor/illustration/characters/empty/empty-scene.json?url&no-inline";
import emptyDarkUrl from "@/vendor/illustration/characters/empty/empty-scene.dark.json?url&no-inline";
import sceneManifest from "@/vendor/illustration/characters/manifest.json";
import characterManifest from "@/vendor/hitu/characters/manifest.json";

export interface CharacterController {
  play(): void;
  pause(): void;
  loop(value: boolean): void;
  colors(values: Readonly<Record<string, string>>): void;
  resize(): void;
  progress(): number;
  seek(value: number): void;
  dispose(): void;
}

export type IllustrationAnimationSource = string | Record<string, unknown>;
export interface IllustrationAnimationOptions {
  source: IllustrationAnimationSource;
  durationSeconds: number;
}

const resources = new Map<string, Promise<unknown>>();
const nativeScenes = { reading: readingUrl, message: messageUrl, searching: searchingUrl, empty: emptyUrl };
const darkScenes = { reading: readingDarkUrl, message: messageDarkUrl, searching: searchingDarkUrl, empty: emptyDarkUrl };
export type NativeSceneName = keyof typeof nativeScenes;
function sequence(data: unknown) {
  if (!data || typeof data !== "object") throw new Error("Character animation has no timeline");
  const { fr, ip, op, markers } = data as { fr?: number; ip?: number; op?: number; markers?: { cm: string; tm: number; dr: number }[] };
  if (!Number.isFinite(fr) || fr! <= 0 || !Number.isFinite(ip) || !Number.isFinite(op) || !Array.isArray(markers)) {
    throw new Error("Character animation has an invalid timeline");
  }
  const marker = (name: string) => {
    const item = markers.find(value => value.cm === name);
    if (!item || !Number.isFinite(item.tm) || !Number.isFinite(item.dr) || item.tm < ip! || item.dr <= 0 || item.tm + item.dr > op!) {
      throw new Error("Character animation has an invalid " + name + " marker");
    }
    return item;
  };
  const begin = marker("start");
  const cycle = marker("loop");
  const rest = marker("rest");
  const cycleEnd = cycle.tm + cycle.dr;
  const stop = marker("stop");
  if (begin.tm + begin.dr !== cycle.tm || cycleEnd !== stop.tm || stop.tm + stop.dr !== rest.tm) throw new Error("Character walk segments are discontinuous");
  // Markers use composition frames; Lottie adds its rounded in point when
  // rendering a goToAndStop frame. Keep our playhead relative to that origin.
  const origin = Math.round(ip!);
  return { fps: fr!, begin: begin.tm - origin, cycle: cycle.tm - origin, cycleEnd: cycleEnd - origin, cycleDuration: cycle.dr, end: rest.tm - origin };
}
function loadAnimationData(source: IllustrationAnimationSource) {
  if (typeof source !== "string") return Promise.resolve(structuredClone(source));
  let pending = resources.get(source);
  if (!pending) {
    pending = fetch(source).then(response => {
      if (!response.ok) throw new Error("Character animation: " + response.status);
      return response.json();
    }).catch(error => { resources.delete(source); throw error; });
    resources.set(source, pending);
  }
  return pending;
}

/** Sequence authored vector timelines; joint motion stays in the animation data. */
export async function createCharacter(
  canvas: HTMLCanvasElement,
  action: "wave" | "walk" | NativeSceneName,
  playbackRate: 1 | 0.25,
  complete: () => void,
  signal: AbortSignal,
  variant: "default" | "man" = "default",
  custom?: IllustrationAnimationOptions,
  theme: "light" | "dark" = "light",
  initialProgress = 0,
): Promise<CharacterController> {
  signal.throwIfAborted();
  const urls = { wave: waveUrl, walk: walkUrl, man: manUrl, ...nativeScenes };
  const darkUrls = { wave: waveDarkUrl, walk: walkDarkUrl, man: manDarkUrl, ...darkScenes };
  const key = action === "walk" && variant === "man" ? "man" : action;
  const url = custom?.source ?? (theme === "dark" ? darkUrls[key] : urls[key]);
  const loaded = await loadAnimationData(url);
  const data = loaded;
  signal.throwIfAborted();
  let timeline: ReturnType<typeof sequence>;
  const native = !custom && action !== "walk";
  const preset = native ? sceneManifest.resources.find(resource => resource.id === action) : undefined;
  try {
    if (custom) {
      const { fr, ip, op } = data as { fr?: number; ip?: number; op?: number };
      if (![fr, ip, op].every(Number.isFinite) || fr! <= 0 || op! <= ip!) throw new Error("Invalid illustration animation timeline");
      if (!Number.isFinite(custom.durationSeconds) || custom.durationSeconds <= 0) throw new Error("Invalid illustration animation duration");
      timeline = { fps: (op! - ip!) / custom.durationSeconds, begin: 0, cycle: 0, cycleEnd: op! - ip!, cycleDuration: op! - ip!, end: op! - ip! };
    } else if (native) {
      const { fr, ip, op } = data as { fr: number; ip: number; op: number };
      if (![fr, ip, op].every(Number.isFinite) || fr <= 0 || op <= ip) throw new Error("Invalid native scene timeline");
      if (!preset || !Number.isFinite(preset.playbackSeconds) || preset.playbackSeconds <= 0) throw new Error("Invalid native scene duration");
      timeline = { fps: (op - ip) / preset.playbackSeconds, begin: 0, cycle: 0, cycleEnd: op - ip, cycleDuration: op - ip, end: op - ip };
    } else {
      timeline = sequence(data);
      const duration = characterManifest.actions[action === "walk" ? "walk" : "wave"].duration;
      if (!Number.isFinite(duration) || duration <= 0) throw new Error("Invalid character duration");
      timeline = { ...timeline, fps: (timeline.end - timeline.begin) / duration };
    }
  }
  catch (error) { if (typeof url === "string") resources.delete(url); throw error; }
  const view = canvas.ownerDocument.defaultView;
  const context = canvas.getContext("2d");
  if (!view || !context) throw new Error("Character canvas is unavailable");
  let animation: AnimationItem | undefined;
  let disposed = false, playing = false, started = initialProgress > 0 && initialProgress < 1, looping = false, stopping = false;
  let frame: number | undefined, previous: number | undefined, position = Math.max(0, Math.min(1, initialProgress)) * timeline.end;
  const end = timeline.end;
  const paint = () => {
    let renderedFrame = position;
    if (preset) {
      // 各场景使用自身的周期调速参数，首尾速度和加速度连续。
      // Each scene uses its own periodic timing with seamless loop derivatives.
      const timing = preset.timeMapping;
      const progress = position / timeline.cycleDuration;
      const frequency = 2 * Math.PI * timing.periodsPerCycle;
      const warped = progress - timing.periodicSpeedAmplitude / frequency * Math.sin(frequency * progress);
      renderedFrame = Math.min(timeline.end - 0.0001, warped * timeline.cycleDuration);
    }
    animation?.goToAndStop(renderedFrame, true);
    // Fade the already-composited character. Propagating alpha into Lottie
    // parts exposes overlapping joints and changes the authored paint order.
    canvas.style.opacity = action === "walk"
      ? String(Math.max(0, Math.min(1, (position - timeline.begin) / (timeline.cycle - timeline.begin), (end - position) / (end - timeline.cycleEnd))))
      : "1";
  };
  const pause = () => {
    playing = false; previous = undefined;
    if (frame !== undefined) view.cancelAnimationFrame(frame);
    frame = undefined;
  };
  const dispose = () => {
    if (disposed) return;
    disposed = true; pause(); signal.removeEventListener("abort", abort);
    animation?.destroy();
  };
  let rejectLoading: ((reason: unknown) => void) | undefined;
  const abort = () => { dispose(); rejectLoading?.(signal.reason); };
  const resize = () => {
    if (disposed) return;
    const bounds = canvas.getBoundingClientRect(), ratio = view.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round((bounds.width || 512) * ratio));
    canvas.height = Math.max(1, Math.round((bounds.height || 512) * ratio));
    animation?.resize(); paint();
  };
  const tick = (timestamp: number) => {
    frame = undefined;
    if (disposed || !playing) return;
    const elapsed = previous === undefined ? 0 : Math.max(0, timestamp - previous) / 1000;
    previous = timestamp;
    position += elapsed * timeline.fps * playbackRate;
    if (!stopping && position >= timeline.cycleEnd) {
      if (looping) position = timeline.cycle + (position - timeline.cycleEnd) % timeline.cycleDuration;
      else stopping = true;
    }
    if (position >= end) {
      if (looping) { position = timeline.begin + (position - end) % (end - timeline.begin); stopping = false; }
      else { position = end; started = false; pause(); paint(); complete(); return; }
    }
    paint();
    if (playing && !disposed) frame = view.requestAnimationFrame(tick);
  };
  try {
    resize();
    // The canvas renderer accepts an external context without a container. The
    // upstream declaration requires container even for this supported mode.
    const config = {
      renderer: "canvas", autoplay: false, loop: false,
      animationData: structuredClone(data),
      rendererSettings: { context, clearCanvas: true, dpr: 1, preserveAspectRatio: "xMidYMid meet" },
    } satisfies Omit<AnimationConfigWithData<"canvas">, "container">;
    animation = lottie.loadAnimation(config as AnimationConfigWithData<"canvas">);
    signal.addEventListener("abort", abort, { once: true });
    await new Promise<void>((resolve, reject) => {
      rejectLoading = reject;
      if (signal.aborted) { abort(); return; }
      if (animation!.isLoaded) { resolve(); return; }
      animation!.addEventListener("DOMLoaded", () => resolve());
      animation!.addEventListener("data_failed", () => reject(new Error("Character animation could not load")));
    });
    rejectLoading = undefined;
    signal.throwIfAborted(); resize();
  } catch (error) { dispose(); throw error; }
  return {
    play() {
      if (disposed || playing) return;
      if (!started) { started = true; stopping = false; position = timeline.begin; }
      playing = true; previous = undefined; frame = view.requestAnimationFrame(tick);
    },
    pause,
    loop(value) { looping = value; },
    colors() { /* Attributed artwork retains its authored palette. */ },
    resize,
    progress() { return end <= 0 ? 0 : Math.max(0, Math.min(1, position / end)); },
    seek(value) { position = Math.max(timeline.begin, Math.min(end, value * end)); paint(); },
    dispose,
  };
}

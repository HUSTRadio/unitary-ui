// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { IllustrationCharacter, type IllustrationCharacterProps, type IllustrationCharacterRef } from "../src/components/ui/illustration-character";
import { MotionPolicyProvider } from "../src/lib/motion-policy";

const runtime = vi.hoisted(() => ({ createCharacter: vi.fn() }));
vi.mock("../src/components/ui/illustration-character-runtime", () => runtime);
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let container: HTMLDivElement, root: Root;
let ref: React.RefObject<IllustrationCharacterRef | null>;
let hidden: boolean, reduced: boolean;
let observers: Observer[], listeners: Set<() => void>;
let instances: ReturnType<typeof controller>[];
function controller(complete: () => void, signal: AbortSignal) {
  return { play: vi.fn(), pause: vi.fn(), loop: vi.fn(), colors: vi.fn(), resize: vi.fn(), progress: vi.fn(() => 0), seek: vi.fn(), dispose: vi.fn(), complete, signal };
}
class Observer {
  target?: Element;
  constructor(readonly callback: IntersectionObserverCallback) { observers.push(this); }
  observe(target: Element) { this.target = target; }
  disconnect() { this.target = undefined; }
}
async function mount(props: IllustrationCharacterProps = {}, forced = false) {
  await act(async () => root.render(<React.StrictMode><MotionPolicyProvider always={forced}>
    <IllustrationCharacter ref={ref} {...props} />
  </MotionPolicyProvider></React.StrictMode>));
}
async function visible(value: boolean) {
  await act(async () => observers.forEach(o => { if (o.target) o.callback([{ target: o.target, isIntersecting: value }] as IntersectionObserverEntry[], o as unknown as IntersectionObserver); }));
}
async function invoke(method: keyof IllustrationCharacterRef) { await act(async () => ref.current![method]()); }
const element = () => container.querySelector('[data-slot="illustration-character"]')!;
beforeEach(() => {
  hidden = reduced = false; observers = []; listeners = new Set(); instances = [];
  ref = React.createRef();
  runtime.createCharacter.mockReset().mockImplementation(async (_canvas, _action, _rate, complete, signal) => {
    const instance = controller(complete, signal); instances.push(instance); return instance;
  });
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("matchMedia", (media: string) => ({ media, get matches() { return reduced; },
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener) }));
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  container = document.createElement("div"); document.body.append(container); root = createRoot(container);
});
afterEach(async () => {
  await act(async () => root.unmount()); container.remove(); vi.restoreAllMocks(); vi.unstubAllGlobals();
});

it("keeps SSR and the default instance static, decorative and free of runtime loading", async () => {
  const markup = renderToString(<IllustrationCharacter action="walk" defaultPlay aria-label="Walking" />);
  expect(markup).toContain('data-playing="false"');
  expect(markup).toContain('role="img"');
  expect(markup).toContain("<img");
  await mount(); await visible(true);
  expect(runtime.createCharacter).not.toHaveBeenCalled();
  expect(element().getAttribute("aria-hidden")).toBe("true");
  await mount({ "aria-label": "Greeting", width: 256, className: "character" });
  expect(element().getAttribute("role")).toBe("img");
  expect(element().getAttribute("aria-hidden")).toBeNull();
  expect((element() as HTMLElement).style.width).toBe("256px");
});

it("selects the matching character poster before playback and during SSR", async () => {
  await mount({ action: "wave" });
  const wave = element().querySelector("img")!.getAttribute("src");
  await mount({ action: "walk" });
  const walk = element().querySelector("img")!.getAttribute("src");
  expect(walk).toBeTruthy();
  expect(walk).not.toBe(wave);
  const markup = renderToString(<IllustrationCharacter action="walk" aria-label="Walking" />);
  expect(markup).toContain(walk!);
  expect(runtime.createCharacter).not.toHaveBeenCalled();
});

it("loads on visible playback, pauses without rebuilding and completes once", async () => {
  const onPlay = vi.fn(), onComplete = vi.fn();
  await mount({ onPlay, onComplete }); await invoke("play");
  expect(instances).toHaveLength(0);
  await visible(true);
  expect(instances).toHaveLength(1);
  const current = instances[0];
  expect(current.play).toHaveBeenCalledTimes(1);
  expect(onPlay).toHaveBeenLastCalledWith(true);
  await invoke("pause");
  expect(current.pause).toHaveBeenCalled(); expect(onPlay).toHaveBeenLastCalledWith(false);
  await invoke("play"); expect(instances).toHaveLength(1);
  await act(async () => { current.complete(); current.complete(); });
  expect(onComplete).toHaveBeenCalledTimes(1);
  expect(element().getAttribute("data-playing")).toBe("false");
});

it("resumes only requested playback after viewport and page visibility changes", async () => {
  await mount({ defaultPlay: true }); await visible(true);
  const current = instances[0];
  await visible(false); expect(element().getAttribute("data-playing")).toBe("false");
  await visible(true); expect(current.play).toHaveBeenCalledTimes(2);
  hidden = true; await act(async () => document.dispatchEvent(new Event("visibilitychange")));
  expect(element().getAttribute("data-playing")).toBe("false");
  hidden = false; await act(async () => document.dispatchEvent(new Event("visibilitychange")));
  expect(element().getAttribute("data-playing")).toBe("true");
  await invoke("pause"); await visible(false); await visible(true);
  expect(element().getAttribute("data-playing")).toBe("false");
});

it("applies loop and token changes without recreating the scene; replay cancels stale completion", async () => {
  const onComplete = vi.fn();
  await mount({ defaultPlay: true, onComplete }); await visible(true);
  const first = instances[0];
  first.progress.mockReturnValue(0.4);
  await mount({ defaultPlay: true, loop: true, onComplete });
  expect(first.loop).toHaveBeenLastCalledWith(true); expect(instances).toHaveLength(1);
  await act(async () => first.complete()); expect(onComplete).not.toHaveBeenCalled();
  await invoke("replay"); expect(first.signal.aborted).toBe(true); expect(first.dispose).toHaveBeenCalled();
  expect(instances).toHaveLength(2);
  expect(runtime.createCharacter.mock.calls.at(-1)?.[8]).toBeUndefined();
  await act(async () => first.complete()); expect(onComplete).not.toHaveBeenCalled();
  await mount({ action: "walk", playbackRate: 0.25 });
  expect(runtime.createCharacter.mock.calls.at(-1)?.slice(1, 3)).toEqual(["walk", 0.25]);
});

it("retains the current pose across a theme switch but restarts when the speed changes", async () => {
  await act(async () => container.setAttribute("data-theme", "light"));
  await mount({ defaultPlay: true }); await visible(true);
  instances[0].progress.mockReturnValue(0.4);
  await act(async () => container.setAttribute("data-theme", "dark"));
  expect(instances[0].signal.aborted).toBe(true);
  expect(runtime.createCharacter.mock.calls.at(-1)?.slice(7)).toEqual(["dark", 0.4]);
  instances[1].progress.mockReturnValue(0.5);
  await mount({ defaultPlay: true, playbackRate: 0.25 });
  expect(runtime.createCharacter.mock.calls.at(-1)?.slice(7)).toEqual(["dark", undefined]);
});

it("shows rest during live reduced motion and disposes on unmount", async () => {
  await mount({ defaultPlay: true }); await visible(true);
  const first = instances[0];
  reduced = true; await act(async () => listeners.forEach(listener => listener()));
  expect(element().getAttribute("data-state")).toBe("static"); expect(first.signal.aborted).toBe(true);
  await invoke("play"); expect(instances).toHaveLength(1);
  reduced = false; await act(async () => listeners.forEach(listener => listener()));
  expect(instances).toHaveLength(2); expect(element().getAttribute("data-playing")).toBe("true");
  await act(async () => root.render(null));
  expect(instances[1].signal.aborted).toBe(true); expect(instances[1].dispose).toHaveBeenCalled();
});

it("keeps the poster after a load failure and retries on replay", async () => {
  runtime.createCharacter.mockRejectedValueOnce(new Error("offline"));
  await mount({ defaultPlay: true }); await visible(true);
  expect(element().getAttribute("data-state")).toBe("error");
  expect(container.querySelector("img")!.style.visibility).toBe("visible");
  await invoke("replay"); expect(element().getAttribute("data-state")).toBe("ready");
});

it("shares the original static artwork while keeping multi-instance playback isolated", async () => {
  const second = React.createRef<IllustrationCharacterRef>();
  await act(async () => root.render(<><IllustrationCharacter ref={ref} action="walk" /><IllustrationCharacter ref={second} action="walk" /></>));
  const posters = [...container.querySelectorAll("img")];
  expect(posters).toHaveLength(2);
  expect(posters[0].src).toBe(posters[1].src);
  await visible(true); await invoke("play");
  expect(instances).toHaveLength(1);
  await act(async () => second.current!.play()); expect(instances).toHaveLength(2);
  const secondPlayCount = instances[1].play.mock.calls.length;
  await invoke("pause"); expect(instances[1].play).toHaveBeenCalledTimes(secondPlayCount);
  expect(container.querySelectorAll('[data-playing="true"]')).toHaveLength(1);
});

it("does not load or play under an enclosing forced reduced-motion policy", async () => {
  await mount({ defaultPlay: true }, true); await visible(true); await invoke("replay");
  expect(runtime.createCharacter).not.toHaveBeenCalled();
  expect(element().getAttribute("data-state")).toBe("static");
});

it("switches walking variants and retains playback intent with independent controllers", async () => {
  await mount({ action: "walk", defaultPlay: true });
  await visible(true);
  await mount({ action: "walk", variant: "man", defaultPlay: true });
  expect(runtime.createCharacter.mock.calls.at(-1)?.[5]).toBe("man");
  expect(container.querySelector("[data-slot=illustration-character]")?.getAttribute("data-variant")).toBe("man");
  expect(container.querySelector("img")?.getAttribute("width")).toBe("1000");
});

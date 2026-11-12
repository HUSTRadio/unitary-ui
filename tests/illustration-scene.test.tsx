// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { afterEach, beforeEach, expect, expectTypeOf, it, vi } from "vitest";
import { IllustrationScene, type IllustrationSceneProps, type IllustrationSceneRef } from "../src/components/ui/illustration-scene";
import sources from "../src/vendor/hitu/scenes/manifest.json";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let container: HTMLDivElement;
let root: Root;
let ref: React.RefObject<IllustrationSceneRef | null>;
let clock: number;
let next: number;
let pending: Map<number, FrameRequestCallback>;
let hidden: boolean;
let reduced: boolean;
let listeners: Set<() => void>;
let observers: Observer[];

class Observer {
  target?: Element;
  constructor(readonly callback: IntersectionObserverCallback) { observers.push(this); }
  observe(target: Element) { this.target = target; }
  disconnect() { this.target = undefined; }
}
function mount(props: Partial<IllustrationSceneProps> = {}) {
  act(() => root.render(<IllustrationScene ref={ref} scene="analytics" {...props} />));
}
function visible(value: boolean) {
  act(() => {
    for (const observer of observers) if (observer.target) observer.callback([{ target: observer.target, isIntersecting: value }] as IntersectionObserverEntry[], observer as unknown as IntersectionObserver);
  });
}
function advance(milliseconds: number) {
  clock += milliseconds;
  const callbacks = [...pending.values()];
  pending.clear();
  act(() => callbacks.forEach(callback => callback(clock)));
}
function frame() { return Number(container.querySelector('[data-slot="illustration"]')!.getAttribute("data-frame")); }

it("publishes the curated scene identifiers", () => {
  expectTypeOf<IllustrationSceneProps["scene"]>().toEqualTypeOf<"analytics" | "security" | "message" | "reading" | "searching" | "empty">();
});

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  ref = React.createRef();
  clock = next = 0;
  pending = new Map();
  hidden = reduced = false;
  listeners = new Set();
  observers = [];
  vi.stubGlobal("IntersectionObserver", Observer);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { pending.set(++next, callback); return next; });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => pending.delete(id));
  vi.stubGlobal("matchMedia", () => ({ matches: reduced, addEventListener: (_event: string, listener: () => void) => listeners.add(listener), removeEventListener: (_event: string, listener: () => void) => listeners.delete(listener) }));
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
});
afterEach(() => {
  act(() => root.unmount());
  expect(pending.size).toBe(0);
  container.remove();
  vi.unstubAllGlobals();
});

it("preserves pinned original drawings and isolates mask references across instances", () => {
  for (const asset of sources.assets) {
    const bytes = readFileSync(`src/vendor/hitu/scenes/original/${asset.id}.svg`);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(asset.sha256);
  }
  container.innerHTML = renderToString(<><IllustrationScene scene="security" /><IllustrationScene scene="security" /><IllustrationScene scene="analytics" /></>);
  const ids = [...container.querySelectorAll("[id]")].map(element => element.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const element of container.querySelectorAll("[mask]")) {
    const id = element.getAttribute("mask")!.slice(5, -1);
    expect(ids).toContain(id);
  }
});

it.each(["analytics", "security"] as const)("keeps %s static by default and serves meaningful SVG on the server", scene => {
  const html = renderToString(<IllustrationScene scene={scene} width={320} height={180} aria-label={scene} />);
  expect(html).toContain('role="img"');
  expect(html).toContain(`data-scene="${scene}"`);
  expect(html).toContain("<path");
  mount({ scene }); visible(true); advance(5000);
  expect(frame()).toBe(0);
  expect(pending.size).toBe(0);
});

it("finishes once at the completed analytics pose and supports replay from completion", () => {
  const complete = vi.fn();
  mount({ defaultPlay: true, onComplete: complete }); visible(true); advance(0); advance(2000);
  expect(frame()).toBe(72);
  expect(complete).toHaveBeenCalledTimes(1);
  expect(container.querySelector('[data-slot="illustration-scene"]')!.getAttribute("data-state")).toBe("complete");
  advance(5000); expect(complete).toHaveBeenCalledTimes(1);
  act(() => ref.current!.play()); advance(0); advance(1200);
  expect(complete).toHaveBeenCalledTimes(2);
});

it("pauses at the current pose, resumes without elapsed hidden time and slows actual timeline advancement", () => {
  mount({ defaultPlay: true, playbackRate: 0.25 }); visible(true); advance(0); advance(400);
  const stopped = frame();
  expect(stopped).toBe(24);
  act(() => ref.current!.pause()); advance(5000); expect(frame()).toBe(stopped);
  act(() => ref.current!.play()); advance(0); advance(400); expect(frame()).toBe(48);
});

it("repeats with whole-scene opacity and completes after loops are disabled", () => {
  const complete = vi.fn();
  mount({ defaultPlay: true, loop: true, onComplete: complete }); visible(true); advance(0); advance(1250);
  expect(frame()).toBe(75);
  expect(Number(container.querySelector("[data-scene-composite]")!.getAttribute("opacity"))).toBeCloseTo(0.5);
  expect(complete).not.toHaveBeenCalled();
  mount({ defaultPlay: true, loop: false, onComplete: complete }); advance(0); advance(4000);
  expect(complete).toHaveBeenCalledTimes(1);
  expect(frame()).toBe(72);
});

it("retains playback intent offscreen and uses a static pose for live reduced motion", () => {
  mount({ defaultPlay: true }); visible(true); advance(0); advance(200);
  const previous = frame();
  visible(false); advance(2000); expect(frame()).toBe(previous);
  visible(true); advance(0); advance(100); expect(frame()).toBeGreaterThan(previous);
  act(() => { reduced = true; listeners.forEach(listener => listener()); });
  expect(frame()).toBe(0); expect(pending.size).toBe(0);
  act(() => { reduced = false; listeners.forEach(listener => listener()); });
  advance(0); advance(100); expect(frame()).toBeGreaterThan(0);
  act(() => { hidden = true; document.dispatchEvent(new Event("visibilitychange")); });
  const hiddenFrame = frame(); advance(3000); expect(frame()).toBe(hiddenFrame);
});

it("replays safely inside a completion callback", () => {
  const complete = vi.fn(() => { if (complete.mock.calls.length === 1) ref.current!.replay(); });
  mount({ defaultPlay: true, onComplete: complete }); visible(true); advance(0); advance(5000);
  expect(complete).toHaveBeenCalledTimes(1);
  expect(frame()).toBe(0);
});
it.each(['reading','message','searching','empty'] as const)('server renders the %s matching poster with proportional sizing', scene => {
  const html = renderToString(<IllustrationScene scene={scene} width={320} height={180} defaultPlay aria-label={scene} />);
  expect(html).toContain('data-slot="illustration-scene"');
  expect(html).toContain('data-playing="false"');
  expect(html).toContain('<img'); expect(html).toContain('object-fit:contain');
  expect(html).toContain('height:180px');
});

import { readFileSync } from "node:fs";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { CharacterController } from "../src/components/ui/illustration-character-runtime";

const library = vi.hoisted(() => ({ loadAnimation: vi.fn() }));
vi.mock("lottie-web/build/player/lottie_light_canvas", () => ({ default: library }));
const json = (action: string) => JSON.parse(readFileSync(action === "walk"
  ? "src/vendor/hitu/characters/haider-walk/walk-sequence.json"
  : "src/vendor/hitu/characters/lottie-study/wave-vector.json", "utf8"));
const markedWalk = () => JSON.parse(readFileSync("src/vendor/hitu/characters/lottie-study/walk-vector.json", "utf8"));
const animation = () => ({ isLoaded: true, goToAndStop: vi.fn(), resize: vi.fn(), destroy: vi.fn(), addEventListener: vi.fn() });
let pending: Map<number, FrameRequestCallback>, next: number;
let paints: ReturnType<typeof animation>[], instances: CharacterController[];
let createCharacter: typeof import("../src/components/ui/illustration-character-runtime").createCharacter;
function surface() {
  return { width: 512, height: 512, style: { opacity: "" }, getContext: () => ({}),
    getBoundingClientRect: () => ({ width: 256, height: 256 }),
    ownerDocument: { defaultView: { devicePixelRatio: 2,
      requestAnimationFrame(callback: FrameRequestCallback) { const id = ++next; pending.set(id, callback); return id; },
      cancelAnimationFrame(id: number) { pending.delete(id); },
    } },
  } as unknown as HTMLCanvasElement;
}
beforeEach(async () => {
  vi.resetModules(); pending = new Map(); next = 0; paints = []; instances = [];
  library.loadAnimation.mockReset().mockImplementation(() => { const result = animation(); paints.push(result); return result; });
  vi.stubGlobal("fetch", vi.fn(async (url: string) => ({ ok: true, json: async () => {
    const scene = ["working", "presenting", "reading", "message"].find(id => url.includes(`${id}-scene`));
    if (scene) return JSON.parse(readFileSync(`src/vendor/illustration/characters/${scene}/${scene}-scene.json`, "utf8"));
    return url.includes("man-walk") ? JSON.parse(readFileSync("src/vendor/hitu/characters/poritos-walk/man-walk-sequence.json", "utf8")) : json(url.includes("wave") ? "wave" : "walk");
  } })));
  ({ createCharacter } = await import("../src/components/ui/illustration-character-runtime"));
});
afterEach(() => { instances.forEach(p => p.dispose()); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
function tick(time: number) { const callbacks = [...pending.values()]; pending.clear(); callbacks.forEach(callback => callback(time)); }
function run(from: number, seconds: number) { for (let i = 0; i <= Math.ceil(seconds * 60); i++) tick(from + i * 1000 / 60); }
async function create(action: Parameters<typeof createCharacter>[1], rate: 1 | 0.25 = 1, signal = new AbortController().signal) {
  const complete = vi.fn(), canvas = surface();
  const player = await createCharacter(canvas, action, rate, complete, signal); instances.push(player);
  return { player, complete, canvas, paint: paints.at(-1)! };
}
it.each(["wave", "walk"] as const)("plays %s and completes exactly once at its final marker", async action => {
  const { player, complete, canvas, paint } = await create(action);
  expect(canvas.width).toBe(512); expect(pending.size).toBe(0);
  expect(library.loadAnimation.mock.calls[0][0]).toMatchObject({ renderer: "canvas", autoplay: false, loop: false });
  player.play(); player.play(); expect(pending.size).toBe(1);
  run(0, 1); expect(complete).not.toHaveBeenCalled();
  run(1000, 1); expect(complete).toHaveBeenCalledTimes(1); expect(pending.size).toBe(0);
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(action === "walk" ? 38 : 91, true);
  run(5000, 4); expect(complete).toHaveBeenCalledTimes(1);
  player.play(); run(10_000, 2); expect(complete).toHaveBeenCalledTimes(2);
});
it("freezes a paused pose and excludes hidden time on resume", async () => {
  const { player, complete, paint } = await create("walk"); player.play(); run(0, 1); player.pause();
  const pose = paint.goToAndStop.mock.calls.at(-1)![0], draws = paint.goToAndStop.mock.calls.length;
  run(1000, 50); expect(paint.goToAndStop).toHaveBeenCalledTimes(draws);
  player.play(); tick(100_000); expect(paint.goToAndStop).toHaveBeenLastCalledWith(pose, true);
  run(100_000, 1); expect(complete).toHaveBeenCalledTimes(1);
});
it("interpolates fractional frames at quarter speed and completes without changing source data", async () => {
  const { player, complete, paint } = await create("wave", 0.25); player.play(); tick(0); tick(1000 / 60);
  expect(paint.goToAndStop.mock.calls.at(-1)![0]).toBeCloseTo(.25);
  run(1000 / 60, 5); expect(complete).not.toHaveBeenCalled();
  run(5017, 2); expect(complete).toHaveBeenCalledTimes(1);
});
it("holds ten native walk cycles and finishes the current cycle when looping is disabled", async () => {
  const { player, complete, paint } = await create("walk"); player.loop(true); player.play(); run(0, 12.5);
  expect(complete).not.toHaveBeenCalled(); expect(pending.size).toBe(1);
  const last = paint.goToAndStop.mock.calls.at(-1)![0]; expect(last).toBeGreaterThanOrEqual(4); expect(last).toBeLessThan(34);
  player.loop(false); run(12_500, 2); expect(complete).toHaveBeenCalledTimes(1); expect(pending.size).toBe(0);
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(38, true);
});
it("fades the completed canvas as a whole and keeps the native parts opaque", async () => {
  const { player, canvas, complete } = await create("walk");
  expect(canvas.style.opacity).toBe("0");
  expect(library.loadAnimation.mock.calls[0][0].animationData.layers[0].ks.o).toEqual({ a: 0, k: 100 });
  player.play(); tick(0); tick(80);
  expect(Number(canvas.style.opacity)).toBeCloseTo(0.5);
  tick(160); expect(canvas.style.opacity).toBe("1");
  player.pause(); const opacity = canvas.style.opacity; run(160, 5);
  expect(canvas.style.opacity).toBe(opacity);
  player.play(); run(6000, 2);
  expect(complete).toHaveBeenCalledTimes(1); expect(canvas.style.opacity).toBe("0");
});
it("uses the asset frame rate instead of assuming sixty frames per second", async () => {
  const data = json("wave"); data.fr = 30;
  vi.mocked(fetch).mockResolvedValueOnce({ ok: true, json: async () => data } as Response);
  const { player, complete, paint } = await create("wave");
  player.play(); run(0, 2); expect(complete).not.toHaveBeenCalled();
  expect(paint.goToAndStop.mock.calls.at(-1)![0]).toBeCloseTo(60);
  run(2000, 2); expect(complete).toHaveBeenCalledTimes(1);
});
it("sequences new start, cycle and stop boundaries from the asset markers", async () => {
  const data = markedWalk();
  data.markers = [{ cm: "start", tm: 0, dr: 24 }, { cm: "loop", tm: 24, dr: 30 }, { cm: "stop", tm: 54, dr: 31 }, { cm: "rest", tm: 85, dr: 19 }];
  vi.mocked(fetch).mockResolvedValueOnce({ ok: true, json: async () => data } as Response);
  const { player, complete, paint } = await create("walk"); player.loop(true); player.play(); run(0, 1);
  expect(paint.goToAndStop.mock.calls.at(-1)![0]).toBeCloseTo(30);
  player.loop(false); run(1000, 2); expect(complete).toHaveBeenCalledTimes(1);
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(85, true);
});
it.each([60, -24])("keeps composition markers relative to an in point of %s during playback, resize and completion", async origin => {
  const data = markedWalk(); data.ip = origin; data.op += origin;
  data.markers.forEach((marker: { tm: number }) => { marker.tm += origin; });
  vi.mocked(fetch).mockResolvedValueOnce({ ok: true, json: async () => data } as Response);
  const { player, complete, paint } = await create("walk");
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(109, true);
  player.loop(true); player.play(); tick(0);
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(0, true);
  run(0, 3); const pose = paint.goToAndStop.mock.calls.at(-1)![0];
  expect(pose).toBeGreaterThanOrEqual(18); expect(pose).toBeLessThan(78);
  player.pause(); player.resize(); expect(paint.goToAndStop).toHaveBeenLastCalledWith(pose, true);
  player.loop(false); player.play(); run(5000, 2);
  expect(complete).toHaveBeenCalledTimes(1); expect(paint.goToAndStop).toHaveBeenLastCalledWith(109, true);
});
it("rejects missing or discontinuous markers before creating a renderer", async () => {
  const data = markedWalk(); data.markers.find((m: { cm: string }) => m.cm === "stop").tm++;
  vi.mocked(fetch).mockResolvedValueOnce({ ok: true, json: async () => data } as Response);
  await expect(create("walk")).rejects.toThrow("discontinuous"); expect(library.loadAnimation).not.toHaveBeenCalled();
  await create("walk"); expect(fetch).toHaveBeenCalledTimes(2);
});
it("isolates multiple players and clones shared data before Lottie mutates it", async () => {
  const a = await create("walk"), b = await create("walk");
  expect(fetch).toHaveBeenCalledTimes(1);
  const configs = library.loadAnimation.mock.calls.map(call => call[0]);
  expect(configs[0].animationData).toEqual(configs[1].animationData);
  expect(configs[0].animationData).not.toBe(configs[1].animationData);
  a.player.loop(true); b.player.loop(true); a.player.play(); b.player.play(); run(0, 1);
  a.player.pause(); const draws = a.paint.goToAndStop.mock.calls.length; run(1000, 1);
  expect(a.paint.goToAndStop).toHaveBeenCalledTimes(draws); expect(b.complete).not.toHaveBeenCalled();
  expect(pending.size).toBe(1);
});
it("aborts live playback and destroys the renderer once", async () => {
  const abort = new AbortController(), { player, paint, complete } = await create("wave", 1, abort.signal);
  player.play(); run(0, .5); abort.abort(); player.dispose();
  expect(paint.destroy).toHaveBeenCalledTimes(1); expect(pending.size).toBe(0);
  player.play(); player.resize(); run(5000, 5); expect(complete).not.toHaveBeenCalled();
});
it("does not create a renderer when loading is canceled", async () => {
  const abort = new AbortController(); let release!: (value: unknown) => void;
  vi.mocked(fetch).mockImplementationOnce(() => new Promise(resolve => { release = resolve as typeof release; }));
  const result = createCharacter(surface(), "wave", 1, vi.fn(), abort.signal);
  abort.abort(); release({ ok: true, json: async () => json("wave") });
  await expect(result).rejects.toMatchObject({ name: "AbortError" }); expect(library.loadAnimation).not.toHaveBeenCalled();
});
it("cleans up cancellation while the renderer is initializing", async () => {
  const abort = new AbortController(), paint = animation(); paint.isLoaded = false;
  library.loadAnimation.mockReturnValueOnce(paint);
  const result = createCharacter(surface(), "wave", 1, vi.fn(), abort.signal);
  await vi.waitFor(() => expect(paint.addEventListener).toHaveBeenCalled());
  abort.abort(); await expect(result).rejects.toMatchObject({ name: "AbortError" });
  expect(paint.destroy).toHaveBeenCalledTimes(1); expect(pending.size).toBe(0);
});
it("clears failed resource loads so replay can retry", async () => {
  vi.mocked(fetch).mockRejectedValueOnce(new Error("offline"));
  await expect(create("wave")).rejects.toThrow("offline");
  const { player } = await create("wave"); player.play(); run(0, 2);
  expect(fetch).toHaveBeenCalledTimes(2);
});

it("plays the additional walking character from its own timeline and resource", async () => {
  const canvas = surface(), complete = vi.fn();
  const player = await createCharacter(canvas, "walk", 1, complete, new AbortController().signal, "man");
  instances.push(player);
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining("man-walk-sequence"));
  player.play(); run(0, 2);
  expect(complete).toHaveBeenCalledTimes(1);
  expect(canvas.style.opacity).toBe("0");
});
it.each([['working', 2, 90], ['presenting', 2, 150]] as const)('plays the complete %s original with smooth nonlinear timing', async (action, seconds, frames) => {
  const {player, paint, complete, canvas} = await create(action);
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(0, true);
  player.play(); tick(0);
  run(0, seconds / 4);
  const expectedProgress = action === "working" ? .25 - .2 / (2 * Math.PI) : .25;
  expect(paint.goToAndStop.mock.calls.at(-1)![0]).toBeCloseTo(frames * expectedProgress);
  const positions = paint.goToAndStop.mock.calls.map(call => call[0]);
  expect(positions.every((value, i) => i === 0 || value >= positions[i - 1])).toBe(true);
  player.pause(); const count = paint.goToAndStop.mock.calls.length; run(10_000, 1);
  expect(paint.goToAndStop).toHaveBeenCalledTimes(count);
  player.play(); run(20_000, seconds); expect(complete).toHaveBeenCalledTimes(1);
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(frames - .0001, true);
  expect(canvas.style.opacity).toBe('1');
  run(30_000, seconds); expect(complete).toHaveBeenCalledTimes(1);
});
it.each(["working", "presenting"] as const)("keeps %s retiming forward and smooth across the loop", async action => {
  const { player, paint } = await create(action);
  const frames = action === "working" ? 90 : 150;
  player.loop(true);
  player.play();
  tick(0);
  let previous = 0;
  const speeds: number[] = [];
  for (let milliseconds = 2; milliseconds <= 2002; milliseconds += 2) {
    tick(milliseconds);
    const current = paint.goToAndStop.mock.calls.at(-1)![0];
    const distance = current < previous ? current + frames - previous : current - previous;
    speeds.push(distance / frames * 1000);
    previous = current;
  }
  const minimum = action === "working" ? .8 : .6;
  const maximum = action === "working" ? 1.2 : 1.4;
  expect(Math.min(...speeds)).toBeCloseTo(minimum, 2);
  expect(Math.max(...speeds)).toBeCloseTo(maximum, 2);
  expect(speeds[0]).toBeCloseTo(speeds.at(-1)!, 3);
  if (action === "presenting") {
    expect(speeds[249]).toBeGreaterThan(speeds[499]);
    expect(speeds[749]).toBeGreaterThan(speeds[499]);
  } else {
    expect(speeds[499]).toBeGreaterThan(speeds[249]);
    expect(speeds[499]).toBeGreaterThan(speeds[749]);
  }
});
it.each(['working','presenting'] as const)('keeps %s quarter speed and loop intent independent', async action => {
  const seconds = 2;
  const {player, complete, paint} = await create(action, .25);
  player.loop(true); player.play(); run(0, seconds * 40);
  expect(complete).not.toHaveBeenCalled(); expect(pending.size).toBe(1);
  const frames = action === 'working' ? 90 : 150;
  expect(paint.goToAndStop.mock.calls.at(-1)![0]).toBeLessThan(frames);
  player.loop(false); run(seconds * 40_000, seconds * 4 + .1);
  expect(complete).toHaveBeenCalledTimes(1); expect(pending.size).toBe(0);
});

it.each(["reading", "message"] as const)("plays %s for its own duration and finishes ten loops safely", async action => {
  const source = JSON.parse(readFileSync(`src/vendor/illustration/characters/${action}/original.json`, "utf8"));
  const frames = source.op - source.ip;
  const { player, paint, complete } = await create(action);
  player.play(); tick(0); tick(750);
  expect(paint.goToAndStop.mock.calls.at(-1)![0]).toBeCloseTo(frames * (.25 - .15 / (2 * Math.PI)));
  run(750, 1.3); expect(complete).not.toHaveBeenCalled();
  run(2050, 1.1); expect(complete).toHaveBeenCalledTimes(1);
  expect(paint.goToAndStop).toHaveBeenLastCalledWith(frames - .0001, true);
  player.loop(true); player.play(); run(10_000, 30.1);
  expect(complete).toHaveBeenCalledTimes(1);
  player.loop(false); run(40_100, 3.1);
  expect(complete).toHaveBeenCalledTimes(2);
  expect(pending.size).toBe(0);
  const slow = await create(action, .25);
  slow.player.play(); run(50_000, 11.9); expect(slow.complete).not.toHaveBeenCalled();
  run(61_900, .2); expect(slow.complete).toHaveBeenCalledTimes(1);
});

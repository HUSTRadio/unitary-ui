import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { copyFileSync, mkdtempSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { afterAll, beforeAll, expect, it, vi } from "vitest";
import { RuntimeLoader } from "@rive-app/canvas-lite";

const project = "src/vendor/hitu/characters/expressive-study";
const provenance = JSON.parse(readFileSync(`${project}/provenance.json`, "utf8"));
const preview = readFileSync(`${project}/exports/preview-watermarked.riv`);
const hash = (value: Uint8Array) => createHash("sha256").update(value).digest("hex");
let runtime: Awaited<ReturnType<typeof RuntimeLoader.awaitInstance>>;

beforeAll(async () => {
  const require = createRequire(import.meta.url);
  const wasm = readFileSync(require.resolve("@rive-app/canvas-lite/rive.wasm"));
  vi.stubGlobal("document", { createElement: () => ({ getContext: () => null }) });
  RuntimeLoader.setWasmBinary(wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength));
  RuntimeLoader.setWasmFallbackUrl(null);
  runtime = await RuntimeLoader.awaitInstance();
});
afterAll(() => vi.unstubAllGlobals());

it("keeps the marked study export distinct from the attributed component asset", () => {
  expect(provenance.status).toBe("local-review-only");
  expect(provenance.formalExport).toBe("watermarked");
  expect(provenance.componentRuntimeReplaced).toBe(false);
  expect(provenance.license).toBe("CC-BY-4.0");
  expect(hash(preview)).toBe(provenance.preview.sha256);
  expect(hash(readFileSync(`${project}/exports/character-motion.rev`))).toBe(provenance.editable.sha256);
  expect(hash(readFileSync(`${project}/original-source/scene.rml`))).toBe(provenance.originalSourceSha256);
  expect(hash(readFileSync(`${project}/original-source/2234581.svg`))).toBe(provenance.originalVectorSha256);
  expect(hash(readFileSync(`${project}/scene.rml`))).toBe(provenance.sourceSha256);
  const greeting = provenance.greetingCorrection;
  expect(hash(readFileSync(`${project}/${greeting.source}`))).toBe(greeting.sha256);
  expect(hash(readFileSync(`${project}/${greeting.editorRev.file}`))).toBe(greeting.editorRev.sha256);
  expect(greeting.editorRev.sourceSha256).toBe(provenance.sourceSha256);
  expect(greeting.editorRev.roundtripWaveSha256).toBe(hash(readFileSync("src/vendor/hitu/characters/lottie-study/wave-vector.json")));
  expect(hash(readFileSync("src/vendor/hitu/characters/expressive-character.riv"))).toBe(provenance.originalRuntimeSha256);
});

it("reproduces the editable scene without the CLI, private account binding or a runtime script", () => {
  const temp = mkdtempSync(join(tmpdir(), "unitary-hitu-study-"));
  if (dirname(resolve(temp)) !== resolve(tmpdir())) throw new Error("Unexpected temporary directory");
  try {
    mkdirSync(join(temp, "original-source"));
    copyFileSync(`${project}/original-source/scene.rml`, join(temp, "original-source/scene.rml"));
    const result = spawnSync(process.execPath, ["scripts/hitu/author-cc-character-study.mjs", temp], { encoding: "utf8" });
    expect(result.status, result.stderr).toBe(0);
    expect(readFileSync(join(temp, "scene.rml"), "utf8")).toBe(readFileSync(`${project}/scene.rml`, "utf8"));
    expect(provenance.runtimeScripts).toBe(0);
  } finally {
    // Only remove the exact task-owned directory returned by mkdtemp.
    rmSync(temp, { recursive: true });
  }
});

it("keeps the greeting elbow outward and the wrist aligned through the complete lift and return", async () => {
  const file = await runtime.load(readFileSync(`${project}/exports/hello-shoulder-study.riv`), undefined, false);
  const board = file.artboardByName("New Artboard");
  const animation = new runtime.LinearAnimationInstance(board.animationByName("Hello"), board);
  const upper = board.bone("Right Hand Bone");
  const forearm = board.bone("Right Forearm Bone");
  const palm = board.bone("Right Palm Bone");
  let previousAngles: number[] | undefined;
  try {
    for (let frame = 0; frame <= 90; frame += 0.25) {
      animation.time = frame / 60;
      animation.apply(1);
      board.advance(0);
      const shoulder = upper.worldTransform();
      const lower = forearm.worldTransform();
      const hand = palm.worldTransform();
      const elbowX = shoulder.tx + shoulder.xx * upper.length;
      expect(elbowX, `elbow at frame ${frame}`).toBeGreaterThanOrEqual(shoulder.tx - 2);
      const difference = Math.atan2(hand.xy, hand.xx) - Math.atan2(lower.xy, lower.xx);
      const wristAngle = Math.atan2(Math.sin(difference), Math.cos(difference));
      expect(Math.abs(wristAngle), `wrist at frame ${frame}`).toBeLessThan(0.95);
      const angles = [shoulder, lower, hand].map(matrix => Math.atan2(matrix.xy, matrix.xx));
      // Catch a solver branch flip between poses, including subframes. This is
      // a generous discontinuity guard; visual review judges the movement.
      if (previousAngles) angles.forEach((angle, index) => {
        const difference = angle - previousAngles![index];
        expect(Math.abs(Math.atan2(Math.sin(difference), Math.cos(difference))), `joint ${index} at frame ${frame}`).toBeLessThan(0.12);
      });
      previousAngles = angles;
    }
  } finally {
    animation.delete(); board.delete(); file.unref();
  }
});

async function scene(action: "Hello" | "Walk", loop: boolean) {
  const file = await runtime.load(preview, undefined, false);
  const board = file.artboardByName("New Artboard");
  const machine = new runtime.StateMachineInstance(board.stateMachineByName("State Machine 1"), board);
  const inputs = Array.from({ length: machine.inputCount() }, (_, i) => machine.input(i));
  const looping = inputs.find(input => input.name === "Loop")!.asBool();
  looping.value = loop;
  machine.advance(0); board.advance(0);
  inputs.find(input => input.name === action)!.asTrigger().fire();
  const states: string[] = [];
  return {
    looping, board, states,
    step() {
      machine.advance(1 / 60); board.advance(1 / 60);
      for (let i = 0; i < machine.stateChangedCount(); i++) states.push(machine.stateChangedNameByIndex(i));
    },
    dispose() { machine.delete(); board.delete(); file.unref(); },
  };
}

it("holds the native walk for ten cycles without periodically returning to Idle", async () => {
  const player = await scene("Walk", true);
  try {
    for (let frame = 0; frame < 618; frame++) player.step();
    expect(player.states).toEqual(["Walk Start", "Walk"]);
    player.looping.value = false;
    for (let frame = 0; frame < 100; frame++) player.step();
    expect(player.states).toEqual(["Walk Start", "Walk", "Walk Stop", "Idle"]);
  } finally { player.dispose(); }
});

it.each(["Hello", "Walk"] as const)("finishes a single %s and remains in its standing pose", async action => {
  const player = await scene(action, false);
  try {
    for (let frame = 0; frame < 180; frame++) player.step();
    expect(player.states).toEqual(action === "Hello" ? ["Hello", "Idle"] : ["Walk Start", "Walk", "Walk Stop", "Idle"]);
    const heel = player.board.node("Left Leg Heel");
    const standing = { x: heel.x, y: heel.y };
    for (let frame = 0; frame < 120; frame++) player.step();
    expect({ x: heel.x, y: heel.y }).toEqual(standing);
    expect(player.states.filter(state => state === "Idle")).toHaveLength(1);
  } finally { player.dispose(); }
});

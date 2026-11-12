import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import manifest from "../src/vendor/illustration/characters/manifest.json";

function expressions(value: unknown): string[] {
  if (!value || typeof value !== "object") return [];
  const object = value as Record<string, unknown>;
  return [
    ...(typeof object.x === "string" ? [object.x] : []),
    ...Object.values(object).flatMap(expressions),
  ];
}

it("preserves the complete published originals and their recorded timing", () => {
  expect(manifest.resources.map(resource => resource.id)).toEqual(["reading", "message", "wave", "searching", "empty"]);
  for (const resource of manifest.resources) {
    const bytes = readFileSync(`src/vendor/illustration/characters/${resource.id}/original.json`);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(resource.sha256);
    for (const [file, hash] of [[`${resource.id}-scene.json`, resource.animationSha256], ["poster.png", resource.posterSha256]]) {
      expect(createHash("sha256").update(readFileSync(`src/vendor/illustration/characters/${resource.id}/${file}`)).digest("hex")).toBe(hash);
    }
    const data = JSON.parse(bytes.toString());
    expect(data.fr).toBe(resource.fps);
    expect(data.op - data.ip).toBe(resource.frames);
    expect(resource.frames / resource.fps / resource.timeMapping.meanSpeed).toBeCloseTo(resource.playbackSeconds, 10);
    expect(data.assets.filter((asset: { p?: string }) => asset.p)).toEqual([]);
    const expressionCounts: Record<string, number> = { reading: 0, message: 0, wave: 0, searching: 0, empty: 0 };
    expect(expressions(data)).toHaveLength(expressionCounts[resource.id]);
    if ("archiveSha256" in resource) {
      const archive = readFileSync(`src/vendor/illustration/characters/${resource.id}/original.lottie`);
      expect(createHash("sha256").update(archive).digest("hex")).toBe(resource.archiveSha256);
    }
  }
});

it("ships a distinct dark resource and poster for every built-in animated character", () => {
  const resources = [
    ["src/vendor/illustration/characters/wave/wave-scene.json", "src/vendor/illustration/characters/wave/wave-scene.dark.json", "src/vendor/illustration/characters/wave/poster.png", "src/vendor/illustration/characters/wave/poster.dark.png"],
    ["src/vendor/illustration/characters/reading/reading-scene.json", "src/vendor/illustration/characters/reading/reading-scene.dark.json", "src/vendor/illustration/characters/reading/poster.png", "src/vendor/illustration/characters/reading/poster.dark.png"],
    ["src/vendor/illustration/characters/message/message-scene.json", "src/vendor/illustration/characters/message/message-scene.dark.json", "src/vendor/illustration/characters/message/poster.png", "src/vendor/illustration/characters/message/poster.dark.png"],
    ["src/vendor/illustration/characters/searching/searching-scene.json", "src/vendor/illustration/characters/searching/searching-scene.dark.json", "src/vendor/illustration/characters/searching/poster.png", "src/vendor/illustration/characters/searching/poster.dark.png"],
    ["src/vendor/illustration/characters/empty/empty-scene.json", "src/vendor/illustration/characters/empty/empty-scene.dark.json", "src/vendor/illustration/characters/empty/poster.png", "src/vendor/illustration/characters/empty/poster.dark.png"],
    ["src/vendor/hitu/characters/haider-walk/walk-sequence.json", "src/vendor/hitu/characters/haider-walk/walk-sequence.dark.json", "src/vendor/hitu/characters/haider-walk/poster.png", "src/vendor/hitu/characters/haider-walk/poster.dark.png"],
    ["src/vendor/hitu/characters/poritos-walk/man-walk-sequence.json", "src/vendor/hitu/characters/poritos-walk/man-walk-sequence.dark.json", "src/vendor/hitu/characters/poritos-walk/poster.png", "src/vendor/hitu/characters/poritos-walk/poster.dark.png"],
  ] as const;
  for (const [lightJson, darkJson, lightPoster, darkPoster] of resources) {
    const light = readFileSync(lightJson);
    const dark = readFileSync(darkJson);
    expect(createHash("sha256").update(light).digest("hex")).not.toBe(createHash("sha256").update(dark).digest("hex"));
    expect(readFileSync(lightPoster).length).toBeGreaterThan(0);
    expect(readFileSync(darkPoster).length).toBeGreaterThan(0);
  }
});

it("retains the complete vector-only reading original without rewriting its motion", () => {
  const original = JSON.parse(readFileSync("src/vendor/illustration/characters/reading/original.json", "utf8"));
  const animation = JSON.parse(readFileSync("src/vendor/illustration/characters/reading/reading-scene.json", "utf8"));
  expect(animation).toEqual(original);
  expect(original.fonts).toBeUndefined();
  expect(original.assets.every((asset: { p?: string; u?: string }) => !asset.p && !asset.u)).toBe(true);
});

it("preserves Abdul Latif's accepted message vectors, motion and authored layer order", () => {
  const resource = manifest.resources.find(resource => resource.id === "message")!;
  expect(resource.author).toBe("Abdul Latif");
  const original = JSON.parse(readFileSync("src/vendor/illustration/characters/message/original.json", "utf8"));
  const animation = JSON.parse(readFileSync("src/vendor/illustration/characters/message/message-scene.json", "utf8"));
  expect(animation).toEqual(original);
  expect(original.fr).toBe(30);
  expect(original.op - original.ip).toBe(180);
  expect(original.fonts).toBeUndefined();
});

it("preserves the accepted Suhayra greeting without changing its authored motion or speed", () => {
  const resource = manifest.resources.find(resource => resource.id === "wave")!;
  expect(resource.author).toBe("Suhayra Sarwar");
  expect(resource.timeMapping.periodicSpeedAmplitude).toBe(0);
  expect(resource.timeMapping.meanSpeed).toBe(1);
  const original = JSON.parse(readFileSync("src/vendor/illustration/characters/wave/original.json", "utf8"));
  const animation = JSON.parse(readFileSync("src/vendor/illustration/characters/wave/wave-scene.json", "utf8"));
  expect(animation).toEqual(original);
  expect(original.fonts).toBeUndefined();
});

it("retains the accepted two-person searching original and its complete native interval", () => {
  const resource = manifest.resources.find(resource => resource.id === "searching")!;
  const original = JSON.parse(readFileSync("src/vendor/illustration/characters/searching/original.json", "utf8"));
  const animation = JSON.parse(readFileSync("src/vendor/illustration/characters/searching/searching-scene.json", "utf8"));
  expect(resource.author).toBe("Abdul Latif");
  expect(animation).toEqual(original);
  expect([original.w, original.h, original.fr, original.ip, original.op]).toEqual([1000, 656, 60, 0, 301]);
  expect(resource.playbackSeconds).toBe(4);
  expect(resource.timeMapping.periodicSpeedAmplitude).toBe(0.15);
  expect(original.fonts).toBeUndefined();
  expect(original.assets.every((asset: { p?: string; u?: string }) => !asset.p && !asset.u)).toBe(true);
});

it("reproduces the approved deeper palette while preserving all authored motion", () => {
  const folder = "src/vendor/illustration/characters/empty";
  const original = JSON.parse(readFileSync(`${folder}/original.json`, "utf8"));
  const animation = JSON.parse(readFileSync(`${folder}/empty-scene.json`, "utf8"));
  const adjustment = JSON.parse(readFileSync(`${folder}/palette-adjustment.json`, "utf8"));
  expect(adjustment.changes).toHaveLength(60);
  for (const change of adjustment.changes) {
    expect(change.path.slice(-2)).toEqual(["c", "k"]);
    let property = animation;
    for (const key of change.path.slice(0, -1)) property = property[key];
    expect(property[change.path.at(-1)]).toEqual(change.after);
    property[change.path.at(-1)] = change.before;
  }
  expect(animation).toEqual(original);
});

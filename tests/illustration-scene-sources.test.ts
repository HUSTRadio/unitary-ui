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
    const expressionCounts: Record<string, number> = { working: 153, presenting: 21, reading: 0, message: 0 };
    expect(expressions(data)).toHaveLength(expressionCounts[resource.id]);
    if ("archiveSha256" in resource) {
      const archive = readFileSync(`src/vendor/illustration/characters/${resource.id}/original.lottie`);
      expect(createHash("sha256").update(archive).digest("hex")).toBe(resource.archiveSha256);
    }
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

it("keeps the working drawing and motion keys when resolving missing color controllers", () => {
  const data = JSON.parse(readFileSync("src/vendor/illustration/characters/working/working-scene.json", "utf8"));
  const original = JSON.parse(readFileSync("src/vendor/illustration/characters/working/original.json", "utf8"));
  function strip(value: Record<string, unknown>) {
    if (typeof value.x === "string") delete value.x;
    for (const child of Object.values(value)) if (child && typeof child === "object") strip(child as Record<string, unknown>);
  }
  strip(original);
  expect(data).toEqual(original);
  expect(expressions(data)).toEqual([]);
});

it("retains the initial blink hold when sampling duration-based loops", () => {
  const data = JSON.parse(readFileSync("src/vendor/illustration/characters/presenting/presenting-scene.json", "utf8"));
  const original = JSON.parse(readFileSync("src/vendor/illustration/characters/presenting/original.json", "utf8"));
  const source = original.assets[3].layers[2].ks.s.k;
  const expanded = data.assets[3].layers[2].ks.s.k;
  expect(source[0].t).toBe(22);
  expect(source.at(-1).t).toBe(37);
  expect(expanded.find((key: { t: number }) => key.t === 22).s).toEqual(source[0].s);
  expect(expanded.find((key: { t: number }) => key.t === 37).s).toEqual(source.at(-1).s);
  expect(expanded.find((key: { t: number }) => key.t === 38).s).toEqual(source.at(-1).s);
  expect(expressions(data)).toEqual([]);
});

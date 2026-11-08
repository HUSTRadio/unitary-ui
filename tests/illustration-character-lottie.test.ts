import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { inflateRawSync } from "node:zlib";
import { expect, it } from "vitest";

const root = "src/vendor/hitu/characters/lottie-study";
const input = "src/vendor/hitu/characters/expressive-study/exports/hello-shoulder-study.riv";
const bytes = (name: string) => readFileSync(`${root}/${name}`);
const hash = (data: Uint8Array) => createHash("sha256").update(data).digest("hex");

it("retains full vector contours, independent action timelines and source-state boundaries", () => {
  const evidence = JSON.parse(bytes("bake-evidence.json").toString());
  expect(evidence.sourceSha256).toBe(hash(readFileSync(input)));
  expect(evidence.runtimeVersion).toBe("2.45.0");
  for (const [action, frames, minimumLayers] of [["wave", 106, 59], ["walk", 128, 54]] as const) {
    const data = JSON.parse(bytes(`${action}-vector.json`).toString());
    expect([data.w, data.h, data.fr, data.op]).toEqual([512, 512, 60, frames]);
    expect(data.assets).toEqual([]);
    expect(data.layers.length).toBe(minimumLayers);
    const shapes = data.layers.flatMap((layer: { shapes: { ty: string }[] }) => layer.shapes);
    expect(shapes.filter((shape: { ty: string }) => shape.ty === "sh").length).toBeGreaterThan(150);
    expect(evidence.animations.find((item: { label: string }) => item.label === action).stableTopology).toBe(true);
    for (const marker of data.markers) expect(marker.tm + marker.dr).toBeLessThanOrEqual(frames);
  }
  const walk = JSON.parse(bytes("walk-vector.json").toString());
  expect(walk.markers).toEqual([{ tm: 0, cm: "start", dr: 18 }, { tm: 18, cm: "loop", dr: 60 }, { tm: 78, cm: "stop", dr: 31 }, { tm: 109, cm: "rest", dr: 19 }]);
});

it("packages exact animation data in a readable, compressed dotLottie v2 archive", () => {
  const zip = bytes("characters.lottie");
  const eocd = zip.length - 22;
  expect(zip.readUInt32LE(eocd)).toBe(0x06054b50);
  expect(zip.readUInt16LE(eocd + 10)).toBe(3);
  let cursor = zip.readUInt32LE(eocd + 16);
  const files = new Map<string, Buffer>();
  for (let i = 0; i < 3; i++) {
    expect(zip.readUInt32LE(cursor)).toBe(0x02014b50);
    const compressed = zip.readUInt32LE(cursor + 20), length = zip.readUInt32LE(cursor + 24);
    const nameLength = zip.readUInt16LE(cursor + 28), extra = zip.readUInt16LE(cursor + 30), comment = zip.readUInt16LE(cursor + 32);
    const name = zip.subarray(cursor + 46, cursor + 46 + nameLength).toString();
    const local = zip.readUInt32LE(cursor + 42);
    expect(zip.readUInt32LE(local)).toBe(0x04034b50);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const data = inflateRawSync(zip.subarray(start, start + compressed));
    expect(data.length).toBe(length); files.set(name, data);
    cursor += 46 + nameLength + extra + comment;
  }
  expect(JSON.parse(files.get("manifest.json")!.toString())).toMatchObject({ version: "2", initial: { animation: "wave" }, animations: [{ id: "wave" }, { id: "walk" }] });
  for (const id of ["wave", "walk"]) expect(hash(files.get(`a/${id}.json`)!)).toBe(hash(bytes(`${id}-vector.json`)));
  expect(zip.length).toBeLessThan(bytes("wave-vector.json").length + bytes("walk-vector.json").length);
});

it("deterministically rebuilds the vectors and compressed archive from the pinned source", () => {
  const temp = mkdtempSync(join(tmpdir(), "unitary-lottie-bake-"));
  if (dirname(resolve(temp)) !== resolve(tmpdir())) throw new Error("Unexpected temporary bake folder");
  try {
    const result = spawnSync(process.execPath, ["scripts/hitu/bake-cc-character-lottie.mjs", input, temp], { encoding: "utf8", timeout: 30_000 });
    expect(result.status, result.stderr).toBe(0);
    for (const name of ["wave-vector.json", "walk-vector.json", "characters.lottie", "bake-evidence.json"]) expect(hash(readFileSync(join(temp, name)))).toBe(hash(bytes(name)));
  } finally { rmSync(temp, { recursive: true }); }
}, 35_000);

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
import { expect, it } from "vitest";

it("ships the exact attributed CC original and a populated 512px static frame", () => {
  const file = readFileSync("src/vendor/hitu/characters/expressive-character.riv");
  expect(file.subarray(0, 4).toString()).toBe("RIVE");
  expect(createHash("sha256").update(file).digest("hex")).toBe("e906c409a828030b2b3ff0e64e3c4ef5291ea61fff42ffc21d6510a200527f29");
  const poster = PNG.sync.read(readFileSync("src/vendor/hitu/characters/poster.png"));
  expect([poster.width, poster.height]).toEqual([512, 512]);
  expect(new Set(poster.data).size).toBeGreaterThan(50);
  for (const path of ["CREDITS.md", "CREDITS.en.md", "THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.en.md"]) {
    const notice = readFileSync(path, "utf8");
    expect(notice).toContain("Raihan_DesignPX");
    expect(notice).toContain("https://creativecommons.org/licenses/by/4.0/");
    expect(notice).toContain("8358-16023-expressive-character-animation-showcase-hello-walk-cycle-angry-and-more");
  }
});

it("ships Haider’s original walk with its own poster and Simple License attribution", () => {
  const file = readFileSync("src/vendor/hitu/characters/haider-walk/walk-native.json");
  expect(createHash("sha256").update(file).digest("hex")).toBe("b09c8799dbba60e96555606ea2ccc5745060bad0ef5de0222f8aac4ddd240116");
  const data = JSON.parse(file.toString());
  expect([data.w, data.h, data.fr, data.ip, data.op]).toEqual([613, 1080, 25, 0, 30]);
  expect(data.markers).toEqual([]);
  const sequence = JSON.parse(readFileSync("src/vendor/hitu/characters/haider-walk/walk-sequence.json", "utf8"));
  const loop = sequence.assets.find((asset: { id: string }) => asset.id === "native-cycle");
  expect(loop.layers).toEqual(data.layers);
  expect(sequence.fr).toBe(data.fr);
  expect(sequence.markers.find((marker: { cm: string }) => marker.cm === "loop").dr).toBe(data.op - data.ip);
  expect(sequence.layers).toHaveLength(1);
  expect(sequence.layers[0].ks.o).toEqual({ a: 0, k: 100 });
  const poster = PNG.sync.read(readFileSync("src/vendor/hitu/characters/haider-walk/poster.png"));
  expect([poster.width, poster.height]).toEqual([data.w, data.h]);
  expect(new Set(poster.data).size).toBeGreaterThan(50);
  for (const path of ["CREDITS.md", "CREDITS.en.md", "THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.en.md"]) {
    const notice = readFileSync(path, "utf8");
    expect(notice).toContain("Haider Irshad");
    expect(notice).toContain("Lottie Simple License");
    expect(notice).toContain("P0LT5IHPjS");
  }
});

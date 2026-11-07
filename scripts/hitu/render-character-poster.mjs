import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";
import { PNG } from "pngjs";

const require = createRequire(import.meta.url);
const walk = process.argv.includes("--walk");
const option = name => { const index = process.argv.indexOf(name); return index < 0 ? undefined : process.argv[index + 1]; };
const source = option("--source") ?? (walk ? "src/vendor/hitu/characters/haider-walk/walk-sequence.json" : "src/vendor/hitu/characters/lottie-study/wave-vector.json");
const output = option("--output") ?? (walk ? "src/vendor/hitu/characters/haider-walk/poster.png" : "src/vendor/hitu/characters/poster.png");
const animationData = JSON.parse(readFileSync(source, "utf8"));
const rest = animationData.markers?.find(marker => marker.cm === (walk ? "poster" : "rest"));
const referenceFrame = rest?.tm;
assert.ok(Number.isFinite(referenceFrame), "A static reference pose is required");
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  // Preserve the source aspect ratio, avoiding a second square letterbox.
  await page.setContent(`<canvas width="${animationData.w}" height="${animationData.h}"></canvas>`);
  await page.addScriptTag({ content: readFileSync(require.resolve("lottie-web/build/player/lottie_light_canvas.min.js"), "utf8") });
  const result = await page.evaluate(async ({ data, frame }) => {
    const canvas = document.querySelector("canvas");
    const player = window.lottie.loadAnimation({ renderer: "canvas", autoplay: false, loop: false, animationData: data,
      rendererSettings: { context: canvas.getContext("2d"), dpr: 1, clearCanvas: true, preserveAspectRatio: "xMidYMid meet" } });
    await new Promise((resolve, reject) => {
      player.addEventListener("DOMLoaded", resolve);
      player.addEventListener("data_failed", () => reject(new Error("Poster animation failed")));
    });
    player.goToAndStop(frame, true);
    const png = canvas.toDataURL("image/png");
    player.destroy();
    return png;
  }, { data: animationData, frame: referenceFrame - Math.round(animationData.ip) });
  const bytes = Buffer.from(result.split(",")[1], "base64");
  if (process.argv.includes("--check")) {
    const expected = PNG.sync.read(bytes), actual = PNG.sync.read(readFileSync(output));
    assert.equal(actual.width, expected.width); assert.equal(actual.height, expected.height);
    assert.deepEqual(actual.data, expected.data, "Poster must match the animation reference pose");
    console.log("Character poster matches its Lottie reference pose");
  } else { writeFileSync(output, bytes); console.log(`Rendered ${output} from reference frame ${referenceFrame}`); }
} finally { await browser.close(); }

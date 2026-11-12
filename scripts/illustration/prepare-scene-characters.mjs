import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";

const root = path.resolve(import.meta.dirname, "../..");
const directory = path.join(root, "src/vendor/illustration/characters");
const manifest = JSON.parse(fs.readFileSync(path.join(directory, "manifest.json"), "utf8"));
const check = process.argv.includes("--check");

// 原作的配色控制器已不存在，表达式明确回退到所存颜色。
// The original color expressions explicitly fall back to the stored colors.
function prepare(original) {
  const data = structuredClone(original);
  const layers = [...data.layers, ...data.assets.flatMap(asset => asset.layers ?? [])];
  assert.ok(!layers.some(layer => layer.nm === "Controller"), "Color controller needs explicit baking");
  let colors = 0, cycles = 0;
  function visit(value) {
    if (!value || typeof value !== "object") return;
    if (typeof value.x === "string") {
      const expression = value.x;
      if (expression.includes("thisComp.layer('Controller')") && expression.includes("$bm_rt = value")) {
        assert.ok(Array.isArray(value.k) && value.a === 0, "Expected a stored static color");
        colors++;
      } else {
        assert.equal(expression.trim(), "var $bm_rt;\n$bm_rt = loopOutDuration('cycle', 0);");
        cycles++;
      }
      if (!expression.includes("loopOutDuration")) delete value.x;
    }
    for (const child of Object.values(value)) if (child && typeof child === "object") visit(child);
  }
  visit(data);
  return { data, colors, cycles };
}

async function bakeExpressions(data) {
  const require = createRequire(import.meta.url);
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.setContent('<canvas width="512" height="512"></canvas>');
    await page.addScriptTag({ content: fs.readFileSync(require.resolve("lottie-web/build/player/lottie_canvas.min.js"), "utf8") });
    return await page.evaluate(async data => {
      const targets = [];
      function mark(value) {
        if (!value || typeof value !== "object") return;
        if (typeof value.x === "string") { value.__sceneExpression = targets.length; targets.push(value); }
        Object.values(value).forEach(mark);
      }
      mark(data);
      const output = structuredClone(data);
      const player = window.lottie.loadAnimation({ renderer: "canvas", autoplay: false, loop: false, animationData: data,
        rendererSettings: { context: document.querySelector("canvas").getContext("2d"), clearCanvas: true, dpr: 1 } });
      await new Promise((resolve, reject) => {
        player.addEventListener("DOMLoaded", resolve);
        player.addEventListener("data_failed", () => reject(new Error("Expression baking failed")));
      });
      player.goToAndStop(0, true);
      const seen = new WeakSet(), properties = new Map();
      const skip = new Set(["data", "animationData", "globalData", "comp", "elem", "ctx", "canvas", "context", "pv", "v"]);
      function collect(value) {
        if (!value || typeof value !== "object" || seen.has(value) || ArrayBuffer.isView(value) || value.nodeType) return;
        seen.add(value);
        if (value.data?.__sceneExpression !== undefined && value.v !== undefined) properties.set(value.data.__sceneExpression, value);
        for (const [key, child] of Object.entries(value)) if (!skip.has(key)) collect(child);
      }
      collect(player.renderer.elements);
      if (properties.size !== targets.length) throw new Error("Not every expression has a resolved property");
      const tracks = targets.map(() => []);
      for (let frame = data.ip; frame <= data.op; frame += 0.25) {
        player.goToAndStop(frame, true);
        for (const [id, property] of properties) {
          const values = typeof property.v === "number" ? [property.v] : Array.from(property.v);
          tracks[id].push({ t: frame, s: values.map(value => Number((value / property.mult).toFixed(9))),
            i: { x: 0.667, y: 0.667 }, o: { x: 0.333, y: 0.333 } });
        }
      }
      function replace(value) {
        if (!value || typeof value !== "object") return;
        if (value.__sceneExpression !== undefined) {
          const keys = tracks[value.__sceneExpression];
          const constant = keys.every(key => JSON.stringify(key.s) === JSON.stringify(keys[0].s));
          value.a = constant ? 0 : 1;
          value.k = constant ? (keys[0].s.length === 1 ? keys[0].s[0] : keys[0].s) : keys;
          delete value.x;
          delete value.__sceneExpression;
        }
        Object.values(value).forEach(replace);
      }
      replace(output);
      player.destroy();
      return output;
    }, data);
  } finally { await browser.close(); }
}

for (const resource of manifest.resources) {
  const folder = path.join(directory, resource.id);
  const bytes = fs.readFileSync(path.join(folder, "original.json"));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), resource.sha256);
  const original = JSON.parse(bytes);
  assert.equal(original.fr, resource.fps);
  assert.equal(original.op - original.ip, resource.frames);
  assert.equal(original.assets.filter(asset => asset.p).length, 0);
  const prepared = prepare(original);
  const { colors, cycles } = prepared;
  const data = cycles ? await bakeExpressions(prepared.data) : prepared.data;
  if (resource.id === "empty") {
    const adjustment = JSON.parse(fs.readFileSync(path.join(folder, "palette-adjustment.json"), "utf8"));
    for (const change of adjustment.changes) {
      let property = data;
      for (const key of change.path.slice(0, -1)) property = property[key];
      const key = change.path.at(-1);
      assert.deepEqual(property[key], change.before);
      property[key] = change.after;
    }
  }
  const output = JSON.stringify(data) + "\n";
  const file = path.join(folder, `${resource.id}-scene.json`);
  if (check) assert.ok(fs.readFileSync(file, "utf8") === output, `${resource.id}: generated scene data differs`);
  else fs.writeFileSync(file, output);
  console.log(`${resource.id}: ${colors} stored colors, ${cycles} sampled loop expressions, ${resource.frames / resource.fps}s`);
}

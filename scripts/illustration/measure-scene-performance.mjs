import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { startDocsPreview } from "../lib/docs-preview.mjs";

const index = process.argv.indexOf("--built-dir");
assert.ok(index >= 0 && process.argv[index + 1], "Provide --built-dir <frozen-docs-build>");
const preview = await startDocsPreview(path.resolve(process.argv[index + 1]));
const browser = await chromium.launch({ headless: true });
const records = [];
try {
  for (const scene of ["upload", "analytics", "security", "message", "working", "presenting"]) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
    try {
      const page = await context.newPage();
      await page.addInitScript(id => {
        localStorage.setItem("unitary-docs-language", "en-US");
        window.scenePaints = [];
        const clear = CanvasRenderingContext2D.prototype.clearRect;
        CanvasRenderingContext2D.prototype.clearRect = function (...args) {
          if (this.canvas.closest(`[data-scene-demo="${id}"]`)) window.scenePaints.push(performance.now());
          return clear.apply(this, args);
        };
      }, scene);
      await page.goto(`${preview.url}/#/components/illustration`);
      const card = page.locator("[data-illustration-scenes]").first().locator(`[data-scene-demo="${scene}"]`);
      await card.scrollIntoViewIfNeeded();
      await card.locator("[data-scene-loop]").setChecked(true);
      await card.evaluate(element => {
        const svg = element.querySelector('[data-slot="illustration"]');
        if (svg) new MutationObserver(() => window.scenePaints.push(performance.now())).observe(svg, { attributes: true, attributeFilter: ["data-frame"] });
        window.sceneRequestedAt = performance.now();
        element.querySelector("[data-scene-play]").click();
      });
      await page.waitForFunction(id => document.querySelector(`[data-scene-demo="${id}"] [data-slot="illustration-scene"]`)?.getAttribute("data-playing") === "true", scene);
      const coldReadyMs = await page.evaluate(() => performance.now() - window.sceneRequestedAt);
      await page.evaluate(() => { window.scenePaints = []; });
      await page.waitForTimeout(2200);
      const times = await page.evaluate(() => window.scenePaints);
      const intervals = times.slice(1).map((time, i) => time - times[i]).filter(value => value > 1).sort((a, b) => a - b);
      assert.ok(intervals.length > 30, `${scene}: insufficient actual rendered frames`);
      const resources = await page.evaluate(() => performance.getEntriesByType("resource").filter(item => /(?:working|presenting)-scene[^/]*\.json/.test(item.name)).map(item => ({ file: new URL(item.name).pathname.split("/").at(-1), bytes: item.decodedBodySize })));
      const record = { scene, coldReadyMs: Math.round(coldReadyMs), intervals: intervals.length, medianMs: Number(intervals[Math.floor(intervals.length / 2)].toFixed(2)), p95Ms: Number(intervals[Math.floor(intervals.length * .95)].toFixed(2)), resources };
      console.log(JSON.stringify(record)); records.push(record);
    } finally { await context.close(); }
  }
  fs.writeFileSync("docs/audits/illustration-scene-performance-2026-11-08.json", JSON.stringify({ browser: await browser.version(), viewport: [1440, 900], sampleMilliseconds: 2200, environment: "Localhost, headless Chromium, real clock, one playing instance, cold context per scene. Cold-ready time includes automation polling and is an observation, not a benchmark guarantee.", records }, null, 2) + "\n");
} finally { await browser.close(); await preview.close(); }

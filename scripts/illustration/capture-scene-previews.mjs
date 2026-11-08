import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import { startDocsPreview } from "../lib/docs-preview.mjs";
import { runConsumerCommand } from "../lib/docs-package-consumer.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const argument = name => { const index = process.argv.indexOf(name); return index < 0 ? undefined : process.argv[index + 1]; };
const built = argument("--built-dir");
assert.ok(built, "Provide the frozen documentation build with --built-dir");
const selected = argument("--scenes")?.split(",");
const output = path.join(root, "images/illustration-scenes");
const scratch = path.join(root, ".scratch/illustration-expansion-2026-11-08/captured-frames");
fs.mkdirSync(output, { recursive: true });
fs.mkdirSync(scratch, { recursive: true });
const preview = await startDocsPreview(path.resolve(built));
const browser = await chromium.launch({ headless: true });
const ffmpeg = process.env.FFMPEG_BIN || "ffmpeg";
const records = [];
try {
  const probe = await browser.newPage();
  probe.setDefaultTimeout(30_000);
  await probe.goto(`${preview.url}/#/components/illustration`);
  await probe.locator("[data-illustration-scenes]").first().waitFor();
  const ids = await probe.locator("[data-illustration-scenes]").first().locator("[data-scene-demo]").evaluateAll(nodes => nodes.map(node => node.dataset.sceneDemo));
  assert.ok(ids.length > 0, "The documentation build contains no scene demos");
  if (selected) assert.ok(selected.every(id => ids.includes(id)), "A requested scene is missing");
  await probe.close();
  for (const scene of ids.filter(id => !selected || selected.includes(id))) {
    assert.match(scene, /^[a-z][a-z0-9-]*$/);
    const record = { scene, videos: [] };
    for (const mode of ["normal", "quarter", "cycle"]) {
      const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });
      page.setDefaultTimeout(30_000);
      try {
        console.log(`Capturing ${scene} ${mode}`);
        await page.addInitScript(() => {
          localStorage.setItem("unitary-docs-language", "en-US");
          localStorage.setItem("unitary-theme-preference", "light");
        });
        await page.clock.install({ time: new Date("2026-11-08T00:00:00Z") });
        await page.goto(`${preview.url}/#/components/illustration`);
        const card = page.locator("[data-illustration-scenes]").first().locator(`[data-scene-demo="${scene}"]`);
        await card.scrollIntoViewIfNeeded();
        const seconds = Number.parseFloat(await card.locator("p").first().innerText());
        assert.ok(Number.isFinite(seconds) && seconds > 0);
        await card.locator("[data-scene-slow]").setChecked(mode === "quarter");
        await card.locator("[data-scene-loop]").setChecked(mode === "cycle");
        const stage = card.locator('[data-slot="illustration-scene"]');
        await stage.evaluate(element => {
          element.style.width = "512px"; element.style.height = "512px"; element.style.maxWidth = "none";
          element.parentElement.style.maxWidth = "none"; element.parentElement.style.width = "512px";
          element.closest("[data-scene-demo]").style.gridColumn = "1 / -1";
        });
        await stage.scrollIntoViewIfNeeded();
        await page.clock.pauseAt(new Date("2026-11-08T01:00:00Z"));
        const svg = stage.locator('[data-slot="illustration"]');
        const vector = await svg.count() > 0;
        await card.locator("[data-scene-play]").evaluate(element => element.click());
        if (vector) await card.locator("[data-scene-pause]").evaluate(element => element.click());
        for (let attempt = 0; !vector && await stage.getAttribute("data-state") !== "ready"; attempt++) {
          assert.ok(attempt < 300, `${scene} did not become ready`);
          await page.clock.runFor(16);
          await page.waitForTimeout(10);
        }
        if (!vector) {
          await card.locator("[data-scene-replay]").evaluate(element => element.click());
          await card.locator("[data-scene-pause]").evaluate(element => element.click());
          await page.waitForTimeout(30);
          assert.equal(await stage.getAttribute("data-state"), "ready");
        }
        await card.locator("[data-scene-play]").evaluate(element => element.click());
        await page.clock.runFor(16);
        const bounds = await stage.boundingBox();
        assert.ok(bounds && bounds.width === 512 && bounds.height === 512);
        const folder = path.join(scratch, `${scene}-${mode}`);
        assert.equal(path.dirname(folder), scratch);
        fs.rmSync(folder, { recursive: true, force: true });
        fs.mkdirSync(folder, { recursive: true });
        const duration = seconds * (mode === "quarter" ? 4 : 1);
        const limit = mode === "cycle" && vector ? Math.ceil((duration + 2) / 0.016) : Math.ceil(duration / 0.016);
        let count = 0, previous = 0;
        for (; count < limit; count++) {
          await page.screenshot({ path: path.join(folder, `${String(count).padStart(5, "0")}.png`), clip: bounds, animations: "disabled" });
          await page.clock.runFor(16);
          if (mode === "cycle" && vector) {
            const next = Number(await svg.getAttribute("data-frame"));
            if (next < previous) { count++; break; }
            previous = next;
          }
        }
        assert.ok(mode !== "cycle" || !vector || count < limit, "The scene did not wrap its loop");
        await runConsumerCommand(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-framerate", "62.5", "-i", path.join(folder, "%05d.png"), "-frames:v", String(Math.ceil(count * 0.016 * 60)), "-r", "60", "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(output, `${scene}-${mode}.mp4`)], root);
        if (mode === "cycle") {
          await page.clock.runFor(count * 16 * 9);
          assert.equal(await stage.getAttribute("data-playing"), "true");
          await runConsumerCommand(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-stream_loop", "9", "-i", path.join(output, `${scene}-cycle.mp4`), "-c", "copy", path.join(output, `${scene}-ten-loops.mp4`)], root);
        }
        record.videos.push({ mode, authoredSeconds: seconds, sampleMilliseconds: 16, capturedFrames: count });
      } finally { await page.close(); }
    }
    console.log(JSON.stringify(record));
    records.push(record);
  }
  fs.writeFileSync(path.join(output, selected ? `${selected.join("-")}-capture.json` : "capture.json"), JSON.stringify({ browser: await browser.version(), records }, null, 2) + "\n");
} finally { await browser.close(); await preview.close(); }

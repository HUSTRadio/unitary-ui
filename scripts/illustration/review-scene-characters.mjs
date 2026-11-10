import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";
import { PNG } from "pngjs";
import { runConsumerCommand } from "../lib/docs-package-consumer.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const require = createRequire(import.meta.url);
const directory = path.join(root, "src/vendor/illustration/characters");
const manifest = JSON.parse(fs.readFileSync(path.join(directory, "manifest.json"), "utf8"));
const output = path.join(root, "docs/site/src/assets/illustration-scene-review");
const scratch = path.join(root, ".scratch/illustration-expansion-2026-11-08/frames");
const check = process.argv.includes("--check");
const previews = !check && !process.argv.includes("--posters-only");
const ffmpeg = process.env.FFMPEG_BIN || "ffmpeg";
fs.mkdirSync(output, { recursive: true });
fs.mkdirSync(scratch, { recursive: true });
const browser = await chromium.launch({ headless: true });
const records = [];
try {
  const page = await browser.newPage();
  await page.setContent('<canvas id="original" width="512" height="512"></canvas><canvas id="baked" width="512" height="512"></canvas>');
  await page.addScriptTag({ content: fs.readFileSync(require.resolve("lottie-web/build/player/lottie_canvas.min.js"), "utf8") });
  await page.evaluate(() => { window.originalLottie = window.lottie; });
  await page.addScriptTag({ content: fs.readFileSync(require.resolve("lottie-web/build/player/lottie_light_canvas.min.js"), "utf8") });
  for (const resource of manifest.resources) {
    const folder = path.join(directory, resource.id);
    const original = JSON.parse(fs.readFileSync(path.join(folder, "original.json"), "utf8"));
    const bakedBytes = fs.readFileSync(path.join(folder, `${resource.id}-scene.json`));
    const baked = JSON.parse(bakedBytes);
    await page.evaluate(async ({ original, baked }) => {
      window.players?.forEach(player => player.destroy());
      for (const canvas of document.querySelectorAll("canvas")) {
        if (canvas.width !== 512 || canvas.height !== 512) { canvas.width = 512; canvas.height = 512; }
      }
      window.players = [original, baked].map((data, index) => {
        const context = document.querySelector(index ? "#baked" : "#original").getContext("2d");
        return (index ? window.lottie : window.originalLottie).loadAnimation({ renderer: "canvas", autoplay: false, loop: false,
          animationData: data, rendererSettings: { context, dpr: 1, clearCanvas: true, preserveAspectRatio: "xMidYMid meet" } });
      });
      await Promise.all(window.players.map(player => new Promise((resolve, reject) => {
        if (player.isLoaded) return resolve();
        player.addEventListener("DOMLoaded", resolve);
        player.addEventListener("data_failed", () => reject(new Error("Review animation failed")));
      })));
    }, { original, baked });
    const record = { id: resource.id, fps: resource.fps, seconds: resource.frames / resource.fps,
      sourceSha256: resource.sha256, animationSha256: createHash("sha256").update(bakedBytes).digest("hex"), comparedFrames: 0, maxChannelDelta: 0, meanChannelDelta: 0, changedPixelFraction: 0 };
    const sheet = new PNG({ width: 1024, height: 512 });
    let savedDifference = false;
    for (let index = 0; index < 64; index++) {
      const frame = index * (resource.frames - 0.25) / 63;
      const images = await page.evaluate(frame => {
        window.players.forEach(player => player.goToAndStop(frame, true));
        return ["original", "baked"].map(id => document.getElementById(id).toDataURL());
      }, frame);
      const [source, target] = images.map(value => PNG.sync.read(Buffer.from(value.split(",")[1], "base64")));
      let totalDelta = 0, changedPixels = 0;
      for (let pixel = 0; pixel < source.data.length; pixel += 4) {
        let pixelDelta = 0;
        for (let channel = pixel; channel < pixel + 4; channel++) {
          const delta = Math.abs(source.data[channel] - target.data[channel]);
          pixelDelta = Math.max(pixelDelta, delta);
          totalDelta += delta;
        }
        record.maxChannelDelta = Math.max(record.maxChannelDelta, pixelDelta);
        if (pixelDelta > 1) changedPixels++;
      }
      record.meanChannelDelta = Math.max(record.meanChannelDelta, totalDelta / source.data.length);
      record.changedPixelFraction = Math.max(record.changedPixelFraction, changedPixels / (source.width * source.height));
      record.comparedFrames++;
      if (record.maxChannelDelta > 1 && !savedDifference) {
        fs.writeFileSync(path.join(scratch, `${resource.id}-original-difference.png`), PNG.sync.write(source));
        fs.writeFileSync(path.join(scratch, `${resource.id}-baked-difference.png`), PNG.sync.write(target));
        savedDifference = true;
      }
    }
    const poster = await page.evaluate(({ frame, width, height }) => {
      const canvas = document.querySelector("#baked");
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width; canvas.height = height;
        window.players[1].resize();
      }
      window.players[1].goToAndStop(frame, true);
      return canvas.toDataURL();
    }, { frame: resource.posterFrame, width: resource.posterWidth ?? 512, height: resource.posterHeight ?? 512 });
    const posterBytes = Buffer.from(poster.split(",")[1], "base64");
    if (check) assert.ok(PNG.sync.read(fs.readFileSync(path.join(folder, "poster.png"))).data.equals(PNG.sync.read(posterBytes).data), `${resource.id}: poster needs rebuilding`);
    else fs.writeFileSync(path.join(folder, "poster.png"), posterBytes);
    for (let index = 0; index < 8; index++) {
      const image = await page.evaluate(frame => {
        window.players[0].goToAndStop(frame, true);
        const canvas = document.createElement("canvas"); canvas.width = canvas.height = 256;
        const context = canvas.getContext("2d"); context.fillStyle = "white"; context.fillRect(0, 0, 256, 256);
        context.drawImage(document.querySelector("#original"), 0, 0, 256, 256);
        return canvas.toDataURL();
      }, index * resource.frames / 8);
      const tile = PNG.sync.read(Buffer.from(image.split(",")[1], "base64"));
      PNG.bitblt(tile, sheet, 0, 0, 256, 256, index % 4 * 256, Math.floor(index / 4) * 256);
    }
    if (previews) {
      fs.writeFileSync(path.join(output, `${resource.id}-poses.png`), PNG.sync.write(sheet));
      for (const [speed, rate] of [["normal", 1], ["quarter", 0.25]]) {
        const frames = path.join(scratch, `${resource.id}-${speed}`);
        fs.mkdirSync(frames, { recursive: true });
        const count = Math.ceil(record.seconds * 60 / rate);
        for (let first = 0; first < count; first += 24) {
          const values = await page.evaluate(({ first, count, rate, fps }) => {
            const canvas = document.createElement("canvas"); canvas.width = canvas.height = 512;
            const context = canvas.getContext("2d"), values = [];
            for (let frame = first; frame < Math.min(first + 24, count); frame++) {
              window.players[0].goToAndStop(frame / 60 * rate * fps, true);
              context.fillStyle = "white"; context.fillRect(0, 0, 512, 512);
              context.drawImage(document.querySelector("#original"), 0, 0);
              values.push(canvas.toDataURL());
            }
            return values;
          }, { first, count, rate, fps: resource.fps });
          values.forEach((value, offset) => fs.writeFileSync(path.join(frames, `${String(first + offset).padStart(5, "0")}.png`), Buffer.from(value.split(",")[1], "base64")));
        }
        await runConsumerCommand(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-framerate", "60", "-i", path.join(frames, "%05d.png"), "-frames:v", String(count), "-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(output, `${resource.id}-${speed}.mp4`)], root);
      }
      await runConsumerCommand(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-stream_loop", "9", "-i", path.join(output, `${resource.id}-normal.mp4`), "-c", "copy", path.join(output, `${resource.id}-ten-loops.mp4`)], root);
    }
    console.log(JSON.stringify(record));
    records.push(record);
  }
  if (!check) fs.writeFileSync(path.join(output, "evidence.json"), JSON.stringify({ renderer: "lottie-web 5.13.0", records }, null, 2) + "\n");
  if (check) assert.ok(records.every(record => record.meanChannelDelta < 0.02 && record.changedPixelFraction < 0.003), "Expression conversion requires further review");
} finally { await browser.close(); }

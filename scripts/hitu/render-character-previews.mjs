import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";
import { PNG } from "pngjs";
import { runConsumerCommand } from "../lib/docs-package-consumer.mjs";
import { withCharacterWorkspace, replaceCharacterFiles } from "./character-tools.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const require = createRequire(import.meta.url);
const option = name => { const index = process.argv.indexOf(name); return index < 0 ? undefined : process.argv[index + 1]; };
const sourceRoot = option("--source-root") ?? root;
const output = option("--output") ?? path.join(root, "images/hitu-characters");
fs.mkdirSync(output, { recursive: true });
const ffmpeg = process.env.FFMPEG_BIN || "ffmpeg";
const ffmpegVersion = (await runConsumerCommand(ffmpeg, ["-version"], root)).split(/\r?\n/)[0];
await withCharacterWorkspace(async directory => {
  const browser = await chromium.launch({ headless: true });
  const reports = [], files = [];
  try {
    const page = await browser.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
    await page.setContent('<canvas width="512" height="512" id="stage"></canvas>');
    await page.addScriptTag({ content: fs.readFileSync(require.resolve("lottie-web/build/player/lottie_light_canvas.min.js"), "utf8") });
    for (const [action, source] of [["wave", "lottie-study/wave-vector.json"], ["walk", "haider-walk/walk-sequence.json"], ["walk-man", "poritos-walk/man-walk-sequence.json"]]) {
      const bytes = fs.readFileSync(path.join(sourceRoot, "src/vendor/hitu/characters", source));
      const data = JSON.parse(bytes);
      const fadeFrames = data.markers.find(marker => marker.cm === "loop")?.tm ?? 0;
      const end = data.markers.find(marker => marker.cm === "rest").tm;
      await page.evaluate(async animationData => {
        window.player?.destroy();
        window.player = lottie.loadAnimation({ renderer: "canvas", autoplay: false, loop: false, animationData,
          rendererSettings: { context: document.querySelector("#stage").getContext("2d"), dpr: 1, clearCanvas: true, preserveAspectRatio: "xMidYMid meet" } });
        await new Promise((resolve, reject) => {
          player.addEventListener("DOMLoaded", resolve);
          player.addEventListener("data_failed", () => reject(new Error("Preview animation failed")));
        });
      }, data);
      const report = { action, source, sourceSha256: createHash("sha256").update(bytes).digest("hex"), fps: data.fr, completeAt: end, videos: [] };
      for (const [speed, multiplier] of [["normal", 1], ["quarter", 0.25]]) {
        const folder = path.join(directory, `${action}-${speed}`);
        fs.mkdirSync(folder);
        const last = Math.ceil(end / data.fr * 60 / multiplier);
        for (let first = 0; first <= last; first += 24) {
          const frames = await page.evaluate(({ first, last, fps, multiplier, end, fadeFrames, wholeFade }) => {
            const frames = [], canvas = document.querySelector("#stage"), composite = document.createElement("canvas");
            composite.width = composite.height = 512;
            const context = composite.getContext("2d");
            for (let i = first; i <= Math.min(first + 23, last); i++) {
              const frame = Math.min(end, i * fps * multiplier / 60);
              player.goToAndStop(frame, true);
              context.globalAlpha = 1;
              context.fillStyle = "white";
              context.fillRect(0, 0, 512, 512);
              context.globalAlpha = wholeFade ? Math.max(0, Math.min(1, frame / fadeFrames, (end - frame) / fadeFrames)) : 1;
              context.drawImage(canvas, 0, 0);
              frames.push({ i, url: composite.toDataURL() });
            }
            return frames;
          }, { first, last, fps: data.fr, multiplier, end, fadeFrames, wholeFade: action !== "wave" });
          for (const { i, url } of frames) fs.writeFileSync(path.join(folder, `frame-${String(i).padStart(4, "0")}.png`), Buffer.from(url.split(",")[1], "base64"));
        }
        const name = `current-${action}-${speed}.mp4`;
        const target = path.join(directory, name);
        await runConsumerCommand(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-framerate", "60", "-i", path.join(folder, "frame-%04d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", target], root);
        files.push([target, path.join(output, name)]);
        report.videos.push({ file: name, frames: last + 1, outputFps: 60, sourceFrameStep: data.fr * multiplier / 60 });
      }
      const poses = action === "wave" ? [0, 8, 14, 20, 26, 44, 62, 74, 82, 91]
        : action === "walk" ? [0, 2, 4, 10, 18, 26, 30, 34, 36, 38]
        : [0, 2, 5, 12, 20, 28, 36, 46, 51, end];
      const images = await page.evaluate(({ poses, end, fadeFrames, wholeFade }) => {
        const composite = document.createElement("canvas");
        composite.width = composite.height = 512;
        const context = composite.getContext("2d");
        return poses.map(frame => {
          player.goToAndStop(frame, true);
          context.clearRect(0, 0, 512, 512);
          context.globalAlpha = wholeFade ? Math.max(0, Math.min(1, frame / fadeFrames, (end - frame) / fadeFrames)) : 1;
          context.drawImage(document.querySelector("#stage"), 0, 0);
          return composite.toDataURL();
        });
      }, { poses, end, fadeFrames, wholeFade: action !== "wave" });
      const sheet = new PNG({ width: 1280, height: 512 });
      sheet.data.fill(255);
      for (let i = 0; i < images.length; i++) {
        const source = PNG.sync.read(Buffer.from(images[i].split(",")[1], "base64"));
        for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
          const from = (y * 2 * 512 + x * 2) * 4;
          const to = ((Math.floor(i / 5) * 256 + y) * 1280 + i % 5 * 256 + x) * 4;
          const alpha = source.data[from + 3] / 255;
          for (let channel = 0; channel < 3; channel++) sheet.data[to + channel] = Math.round(source.data[from + channel] * alpha + 255 * (1 - alpha));
        }
      }
      const name = `current-${action}-key-poses.png`;
      const target = path.join(directory, name);
      fs.writeFileSync(target, PNG.sync.write(sheet));
      files.push([target, path.join(output, name)]);
      report.keyFrames = poses;
      reports.push(report);
    }
  } finally { await browser.close(); }
  const capture = path.join(directory, "current-capture.json");
  fs.writeFileSync(capture, JSON.stringify({ renderer: "lottie-web 5.13.0 light canvas, external 512px context", tools: {
    lottie: JSON.parse(fs.readFileSync(require.resolve("lottie-web/package.json"))).version,
    chromium: browser.version(), ffmpeg: ffmpegVersion,
  }, timing: "Output endpoints round up to the next 60fps frame", actions: reports }, null, 2) + "\n");
  files.push([capture, path.join(output, "current-capture.json")]);
  replaceCharacterFiles(files);
  console.log("Rendered normal speed, quarter speed and key poses for all three character actions");
});

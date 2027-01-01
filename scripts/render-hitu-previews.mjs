// Encode actual browser captures, never synthetic pose data.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { PNG } from "pngjs";

const input = path.resolve(process.argv[2] || ".scratch/illustration-character/review");
const output = path.resolve(process.argv[3] || input);
mkdirSync(output, { recursive: true });
const executable = process.env.HITU_FFMPEG || "ffmpeg";
const version = spawnSync(executable, ["-version"], { encoding: "utf8" });
if (version.status !== 0) throw new Error("Install FFmpeg or set HITU_FFMPEG to its executable.");
const receipt = { encoder: version.stdout.split("\n")[0], captures: [] };
for (const action of ["wave", "walk", "walk-man"]) for (const rate of ["normal", "quarter"]) {
  const name = `${action}-${rate}`;
  const capture = JSON.parse(readFileSync(path.join(input, `${name}.json`), "utf8"));
  const frame = index => path.join(input, `${name}-${String(index).padStart(3, "0")}.png`);
  const lines = [];
  for (let i = 0; i < capture.frames; i++) {
    lines.push(`file '${frame(i).replaceAll("\\", "/").replaceAll("'", "'\\''")}'`);
    lines.push(`duration ${((capture.times[i + 1] ?? capture.times[i] + 33.3333) - capture.times[i]) / 1000}`);
  }
  const list = path.join(input, `${name}.ffconcat`);
  writeFileSync(list, lines.join("\n") + "\n");
  const result = spawnSync(executable, ["-hide_banner", "-loglevel", "error", "-y", "-safe", "0", "-f", "concat", "-i", list,
    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-r", "60", "-movflags", "+faststart", path.join(output, `${name}.mp4`)], { encoding: "utf8" });
  if (result.status !== 0) throw new Error(result.stderr);
  const sorted = capture.intervalsMs.toSorted((a, b) => a - b);
  receipt.captures.push({ name, frames: capture.frames, elapsedMs: capture.times.at(-1) - capture.times[0],
    nominalPlaybackMs: capture.playbackMs, actualPlaybackMs: capture.elapsedMs, missedAt60Hz: capture.missedAt60Hz,
    frameIntervalMedianMs: sorted[Math.floor(sorted.length / 2)], frameIntervalP95Ms: sorted[Math.floor(sorted.length * 0.95)] });
  if (rate === "quarter") {
    const sheet = new PNG({ width: 1024, height: 768 }); sheet.data.fill(255);
    const selected = Array.from({ length: 12 }, (_, i) => Math.round(i * (capture.frames - 1) / 11));
    for (const [index, sourceIndex] of selected.entries()) {
      const source = PNG.sync.read(readFileSync(frame(sourceIndex)));
      for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
        const s = (y * 2 * source.width + x * 2) * 4;
        const d = ((Math.floor(index / 4) * 256 + y) * sheet.width + (index % 4) * 256 + x) * 4;
        for (let channel = 0; channel < 4; channel++) sheet.data[d + channel] = source.data[s + channel];
      }
    }
    writeFileSync(path.join(output, `${action}-key-poses.png`), PNG.sync.write(sheet));
  }
  console.log(`Rendered preview: ${name}.mp4`);
}
writeFileSync(path.join(output, "capture.json"), JSON.stringify(receipt, null, 2) + "\n");

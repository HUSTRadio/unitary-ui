import { expect, test } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// Actual rendered frames for visual review, separate from behavioral checks.
// Encode previews with scripts/render-hitu-previews.mjs after capture.
for (const action of ["wave", "walk", "walk-man"]) {
  for (const slow of [false, true]) {
    const name = `${action}-${slow ? "quarter" : "normal"}`;
    const playbackMs = 4_000 / (slow ? 0.25 : 1);
    test(`capture character review (${name})`, async ({ page }, testInfo) => {
      test.setTimeout(60_000 + playbackMs);
      const output = path.resolve(process.env.HITU_REVIEW_OUTPUT || ".scratch/illustration-character/review");
      mkdirSync(output, { recursive: true });
      await page.setViewportSize({ width: 1440, height: 1100 });
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.addInitScript(() => {
        localStorage.setItem("unitary-docs-language", "en-US"); localStorage.setItem("unitary-theme-preference", "light");
      });
      await page.goto("/#/components/illustration");
      const demo = page.locator(`[data-illustration-character-demo="${action}"]`);
      const character = demo.locator('[data-slot="illustration-character"]');
      await demo.scrollIntoViewIfNeeded();
      await demo.locator("[data-character-slow]").setChecked(slow);
      await demo.locator("[data-character-play]").click();
      await expect(character).toHaveAttribute("data-state", "ready");
      await demo.locator("[data-character-pause]").click();
      await demo.evaluate(element => {
        element.querySelector<HTMLButtonElement>("[data-character-replay]")!.click();
        element.querySelector<HTMLButtonElement>("[data-character-pause]")!.click();
      });
      await expect(character).toHaveAttribute("data-state", "ready");
      await expect(character).toHaveAttribute("data-playing", "false");
      const recording = await demo.evaluateHandle(element => {
        const source = element.querySelector("canvas")!;
        const status = element.querySelector('[role="status"]')!;
        let start = 0, end = 0;
        const observer = new MutationObserver(() => {
          if (status.textContent === "Playing" && !start) start = performance.now();
          if (status.textContent === "Completed") end = performance.now();
        });
        observer.observe(status, { childList: true, characterData: true, subtree: true });
        const canvas = document.createElement("canvas"); canvas.width = canvas.height = 512;
        const context = canvas.getContext("2d")!;
        const frames: string[] = [], times: number[] = [], intervals: number[] = [];
        let raf = 0, last = 0;
        const draw = (time: number) => {
          if (last) intervals.push(time - last); last = time;
          context.globalAlpha = 1;
          context.fillStyle = "white"; context.fillRect(0, 0, 512, 512);
          context.globalAlpha = Number(getComputedStyle(source).opacity);
          context.drawImage(source, 0, 0, 512, 512);
          frames.push(canvas.toDataURL()); times.push(time);
          raf = requestAnimationFrame(draw);
        };
        raf = requestAnimationFrame(draw);
        return () => {
          observer.disconnect();
          cancelAnimationFrame(raf);
          return { frames, times, intervals, start, end };
        };
      });
      await demo.locator("[data-character-play]").click();
      await expect(character).toHaveAttribute("data-playing", "true");
      // 保留逐帧 PNG 编码和浏览器调度的余量。内容时长由受控时钟单测单独校验。
      // Allow for PNG capture and scheduling. A controlled clock checks the timeline separately.
      const schedulingMs = 8_000;
      await expect(demo.getByRole("status")).toHaveText("Completed", { timeout: playbackMs + schedulingMs });
      await expect(character).toHaveAttribute("data-playing", "false");
      await page.waitForTimeout(200);
      const capture = await recording.evaluate(stop => stop());
      await recording.dispose();
      const { frames, times, intervals, start, end } = capture;
      // 以 60 Hz 为诊断基准，排除启动前和完成后的采样。
      // Estimate missed 60 Hz frames only while playing. This is a recording metric.
      const active = intervals.filter((_, i) => times[i] >= start && times[i + 1] <= end);
      const missedAt60Hz = active.reduce((sum, ms) => sum + Math.max(0, Math.round(ms * 60 / 1000) - 1), 0);
      const report = {
        playbackMs, schedulingMs, elapsedMs: end - start, missedAt60Hz,
        frames: frames.length, times, intervalsMs: intervals,
      };
      const json = JSON.stringify(report, null, 2);
      writeFileSync(path.join(output, `${name}.json`), json);
      await testInfo.attach(name, { body: json, contentType: "application/json" });
      expect(start).toBeGreaterThan(0);
      expect(end).toBeGreaterThan(start);
      expect(new Set(frames).size).toBeGreaterThan(10);
      for (const [i, frame] of frames.entries()) {
        writeFileSync(path.join(output, `${name}-${String(i).padStart(3, "0")}.png`), Buffer.from(frame.split(",")[1], "base64"));
      }
    });
  }
}

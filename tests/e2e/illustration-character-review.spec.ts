import { expect, test } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// Actual rendered frames for visual review, separate from behavioral checks.
// Encode previews with scripts/render-hitu-previews.mjs after capture.
test("capture normal and quarter-speed character review", async ({ page }) => {
  test.setTimeout(120_000);
  const output = path.resolve(process.env.HITU_REVIEW_OUTPUT || ".scratch/illustration-character/review");
  mkdirSync(output, { recursive: true });
  await page.setViewportSize({ width: 1440, height: 1100 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    localStorage.setItem("unitary-docs-language", "en-US"); localStorage.setItem("unitary-theme-preference", "light");
  });
  await page.goto("/#/components/illustration");
  for (const action of ["wave", "walk", "walk-man"]) for (const slow of [false, true]) {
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
    await page.evaluate(({ action }) => {
      const source = document.querySelector<HTMLCanvasElement>(`[data-illustration-character-demo="${action}"] canvas`)!;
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
      (window as unknown as { hituReview: () => unknown }).hituReview = () => {
        cancelAnimationFrame(raf); return { frames, times, intervals };
      };
    }, { action });
    await demo.locator("[data-character-play]").click();
    await expect(character).toHaveAttribute("data-playing", "true");
    // A one-shot character runs for four seconds, plus frame scheduling and PNG capture overhead.
    const playbackMs = 4_000 / (slow ? 0.25 : 1);
    await expect(demo.getByRole("status")).toHaveText("Completed", { timeout: playbackMs + 8_000 });
    await page.waitForTimeout(200);
    const capture = await page.evaluate(() => (window as unknown as { hituReview: () => { frames: string[]; times: number[]; intervals: number[] } }).hituReview());
    expect(new Set(capture.frames).size).toBeGreaterThan(10);
    const name = `${action}-${slow ? "quarter" : "normal"}`;
    for (let i = 0; i < capture.frames.length; i++) writeFileSync(path.join(output, `${name}-${String(i).padStart(3, "0")}.png`), Buffer.from(capture.frames[i].split(",")[1], "base64"));
    writeFileSync(path.join(output, `${name}.json`), JSON.stringify({ frames: capture.frames.length, times: capture.times, intervalsMs: capture.intervals }, null, 2));
  }
});

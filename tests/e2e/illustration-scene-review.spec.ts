import { expect, test } from "@playwright/test";

for (const theme of ["light", "dark"] as const) for (const width of [390, 1440]) {
  test(`original scene review media (${theme}, ${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(value => {
      localStorage.setItem("unitary-docs-language", "en-US");
      localStorage.setItem("unitary-theme-preference", value);
    }, theme);
    await page.goto("/#/components/illustration");
    const review = page.locator("[data-illustration-scene-review]").first();
    await expect(review.locator("[data-scene-candidate]")).toHaveCount(4);
    for (const [id, seconds] of [["working", 3], ["presenting", 6], ["reading", 6.006], ["message", 6]] as const) {
      const candidate = review.locator(`[data-scene-candidate="${id}"]`);
      await candidate.scrollIntoViewIfNeeded();
      await expect(candidate).toContainText("Accepted original");
      for (const [label, multiplier] of [["Normal", 1], ["Quarter speed", 4], ["Ten loops", 10]] as const) {
        await candidate.getByRole("button", { name: label, exact: true }).click();
        const video = candidate.locator("video");
        await video.evaluate(element => element.load());
        await expect.poll(() => video.evaluate(element => element.readyState)).toBeGreaterThan(0);
        // 视频按 60fps 编码，分数帧原作的完整循环向上取整至一个输出帧。
        // Encoding rounds a fractional source duration up to a complete 60fps output frame.
        const expectedDuration = multiplier === 10
          ? Math.ceil(seconds * 60) / 60 * 10
          : Math.ceil(seconds * multiplier * 60) / 60;
        expect(await video.evaluate(element => element.duration)).toBeCloseTo(expectedDuration, 2);
        await video.evaluate(element => element.play());
        await expect.poll(() => video.evaluate(element => element.currentTime)).toBeGreaterThan(0);
        await video.evaluate(element => element.pause());
      }
    }
  });
}

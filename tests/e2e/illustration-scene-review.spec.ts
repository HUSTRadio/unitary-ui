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
    await expect(review.locator("[data-scene-candidate]")).toHaveCount(2);
    for (const [id, seconds] of [["working", 3], ["presenting", 6]] as const) {
      const candidate = review.locator(`[data-scene-candidate="${id}"]`);
      await candidate.scrollIntoViewIfNeeded();
      await expect(candidate).toContainText("Accepted original");
      for (const [label, multiplier] of [["Normal", 1], ["Quarter speed", 4], ["Ten loops", 10]] as const) {
        await candidate.getByRole("button", { name: label, exact: true }).click();
        const video = candidate.locator("video");
        await video.evaluate(element => element.load());
        await expect.poll(() => video.evaluate(element => element.readyState)).toBeGreaterThan(0);
        expect(await video.evaluate(element => element.duration)).toBeCloseTo(seconds * multiplier, 1);
        await video.evaluate(element => element.play());
        await expect.poll(() => video.evaluate(element => element.currentTime)).toBeGreaterThan(0);
        await video.evaluate(element => element.pause());
      }
    }
  });
}

import { expect, test, type Page } from "@playwright/test";
import { mkdirSync } from "node:fs";
import path from "node:path";

const scenes = ["analytics", "security"] as const;

for (const theme of ["light", "dark"]) for (const width of [390, 1440]) {
  test(`every animation has copyable preset code (${theme}, ${width}px)`, async ({ page }) => {
    await open(page, theme, width);
    const cards = page.locator('[data-illustration-scenes]').first().locator('[data-scene-demo]')
      .or(page.locator('[data-illustration-characters]').first().locator('[data-illustration-character-demo]'));
    await expect(cards).toHaveCount(7);
    await expect(page.locator('[data-scene-demo="upload"], [data-scene-demo="working"], [data-scene-demo="presenting"]')).toHaveCount(0);
    await expect(page.locator('[data-demo-card="scenes"], [data-demo-card="characters"]')).toHaveCount(0);
    for (const card of await cards.all()) {
      const snippet = card.locator('[data-illustration-snippet]');
      await snippet.scrollIntoViewIfNeeded();
      await snippet.locator('button[aria-expanded]').click();
      const code = await snippet.locator('pre').innerText();
      expect(code).toContain('from "@hustradio/unitary-ui"');
      expect(code).toMatch(/<Illustration(?:Scene|Character)/);
      expect(code).not.toMatch(/<svg|<path|clipPath|BoxSurface|artwork-data/);
      await snippet.locator('[data-slot="copy-button"]').click();
      await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain('Illustration');
      const bounds = await card.boundingBox();
      expect(bounds!.width).toBeLessThanOrEqual(width);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}
async function open(page: Page, theme = "light", width = 1440) {
  await page.setViewportSize({ width, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(value => {
    localStorage.setItem("unitary-docs-language", "en-US");
    localStorage.setItem("unitary-theme-preference", value);
  }, theme);
  await page.goto("/#/components/illustration");
  return page.locator("[data-illustration-scenes]").first();
}

for (const theme of ["light", "dark"]) for (const width of [390, 1440]) {
  test(`product scenes render and complete (${theme}, ${width}px)`, async ({ page }) => {
    const errors: string[] = [], vectors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", request => { if (/wave-vector|walk-sequence|man-walk/.test(request.url())) vectors.push(request.url()); });
    const demo = await open(page, theme, width);
    const output = path.resolve(".scratch/illustration-expansion-2026-11-08/visual");
    mkdirSync(output, { recursive: true });
    for (const scene of scenes) {
      const card = demo.locator(`[data-scene-demo="${scene}"]`);
      await card.scrollIntoViewIfNeeded();
      const svg = card.locator('[data-slot="illustration"]');
      await expect(svg).toHaveAttribute("data-frame", "0");
      await svg.screenshot({ path: path.join(output, `${scene}-${theme}-${width}-static.png`) });
      await card.locator("[data-scene-play]").click();
      await expect(card.getByRole("status")).toHaveText("Completed");
      await expect(svg).toHaveAttribute("data-frame", "72");
      await svg.screenshot({ path: path.join(output, `${scene}-${theme}-${width}-complete.png`) });
    }
    const ids = await demo.locator("[id]").evaluateAll(nodes => nodes.map(node => node.id));
    expect(new Set(ids).size).toBe(ids.length);
    const materials = await demo.evaluate(element => {
      function channels(selector: string, property: "fill" | "stroke" = "fill") {
        const shape = element.querySelector(selector)!;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 1;
        const context = canvas.getContext("2d")!;
        context.fillStyle = getComputedStyle(shape)[property];
        context.fillRect(0, 0, 1, 1);
        return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
      }
      return {
        check: channels('[data-scene-demo="security"] [data-scene-part="completion"] path', "stroke"),
      };
    });
    expect(materials.check.every(channel => channel > 225)).toBe(true);
    expect(vectors).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("product scene pause, replay, reduced motion and rectangular fitting", async ({ page }) => {
  const demo = await open(page);
  const card = demo.locator('[data-scene-demo="security"]');
  const svg = card.locator('[data-slot="illustration"]');
  await card.scrollIntoViewIfNeeded();
  await card.locator("[data-scene-play]").click();
  await expect.poll(async () => Number(await svg.getAttribute("data-frame"))).toBeGreaterThan(5);
  await card.locator("[data-scene-pause]").click();
  const frame = await svg.getAttribute("data-frame");
  await page.waitForTimeout(150);
  await expect(svg).toHaveAttribute("data-frame", frame!);
  await page.getByRole("radio", { name: "Dark", exact: true }).click();
  await expect(svg).toHaveAttribute("data-frame", frame!);
  await expect(svg).toHaveAttribute("data-playing", "false");
  await page.getByRole("radio", { name: "Light", exact: true }).click();
  await expect(svg).toHaveAttribute("data-frame", frame!);
  await card.locator("[data-scene-replay]").click();
  await expect(card.getByRole("status")).toHaveText("Completed");
  for (const [width, height] of [[320, 180], [180, 320], [256, 256]]) {
    await card.locator('[data-slot="illustration-scene"]').evaluate((element, size) => {
      element.style.width = `${size.width}px`; element.style.height = `${size.height}px`;
    }, { width, height });
    const scale = await svg.evaluate(element => {
      const matrix = element.getScreenCTM()!;
      return { x: matrix.a, y: matrix.d };
    });
    expect(scale.x).toBeCloseTo(scale.y, 5);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(svg).toHaveAttribute("data-frame", "0");
  await card.locator("[data-scene-play]").click();
  await expect(svg).toHaveAttribute("data-playing", "false");
});

test("product scene loops fade the entire drawing and stop at a completed pose", async ({ page }) => {
  const demo = await open(page);
  const card = demo.locator('[data-scene-demo="analytics"]');
  const svg = card.locator('[data-slot="illustration"]');
  await card.scrollIntoViewIfNeeded();
  await card.locator("[data-scene-loop]").setChecked(true);
  await card.locator("[data-scene-play]").click();
  await expect.poll(() => card.locator("[data-scene-composite]").getAttribute("opacity"), { intervals: [16, 32, 64] }).not.toBe("1");
  await card.locator("[data-scene-loop]").setChecked(false);
  await expect(card.getByRole("status")).toHaveText("Completed");
  await expect(svg).toHaveAttribute("data-frame", "72");
  await expect(card.locator("[data-scene-composite]")).toHaveAttribute("opacity", "1");
});

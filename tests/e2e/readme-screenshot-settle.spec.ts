import { chromium, expect, test, type Locator, type Page } from "@playwright/test";
import {
  createCapturePage,
  settle,
  startPreview,
  discoverPatterns,
} from "../../scripts/capture-readme-screenshots.mjs";
import { motionFeaturesRequest } from "./docs-artifact";

const messageScene = '[data-slot="illustration-scene"][data-scene="message"]';

async function expectStaticPoster(scene: Locator) {
  await expect(scene).toHaveAttribute("data-state", "static");
  await expect(scene).toHaveAttribute("data-playing", "false");
  const poster = scene.locator("img");
  await expect(poster).toBeVisible();
  await expect.poll(() => poster.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(scene.locator("canvas")).toBeHidden();
  await expect(scene.locator("..")).toHaveCSS("opacity", "1");
}

test("README preview discovers every workflow from the built docs site", async () => {
  const preview = await startPreview();
  let browser;
  try {
    browser = await chromium.launch();
    const page: Page = await createCapturePage(browser);
    await preview.attach(page);
    const requests: string[] = [];
    page.on("request", (request) => requests.push(request.url()));
    await page.goto(preview.url, { waitUntil: "networkidle", timeout: 120_000 });
    const patterns = await discoverPatterns(page);
    await expect(page).toHaveURL(/#\/patterns\/workflows$/);
    const sections = page.locator("#main-content [data-slot=docs-prose-section]");
    expect(patterns.length).toBeGreaterThan(0);
    await expect(sections).toHaveCount(patterns.length);
    for (const [index, item] of patterns.entries()) {
      await expect(sections.nth(index)).toHaveAttribute("data-pattern", item.key);
      await expect(sections.nth(index).locator("h2")).toHaveText(item.labelZh);
    }
    expect(requests.some((url) => new URL(url).pathname === "/@vite/client")).toBe(false);
    expect(requests.some((url) => new URL(url).pathname.startsWith("/src/"))).toBe(false);
    await settle(page);
    const session = await page.context().newCDPSession(page);
    await session.send("DOM.enable");
    await session.send("CSS.enable");
    const { root } = await session.send("DOM.getDocument");
    const { nodeId } = await session.send("DOM.querySelector", {
      nodeId: root.nodeId,
      selector: "#main-content [data-pattern] h2",
    });
    const { fonts } = await session.send("CSS.getPlatformFontsForNode", { nodeId });
    expect(fonts.length).toBeGreaterThan(0);
    expect(
      fonts.every((font) => font.isCustomFont),
      "README captures use shipped fonts even when full fonts are installed",
    ).toBe(true);
    await session.detach();
    expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(
      true,
    );
    await page.goto(`${preview.url}/?lang=en-US`, { waitUntil: "networkidle" });
    expect(await discoverPatterns(page)).toEqual(patterns);
    for (const [index, item] of patterns.entries()) {
      await expect(sections.nth(index).locator("h2")).toHaveText(item.labelEn);
    }
    await page.unrouteAll({ behavior: "wait" });
    await page.close();
  } finally {
    try {
      if (browser) await browser.close();
    } finally {
      await preview.close();
    }
  }
});

test("README discovery rejects incomplete, unsafe or duplicate screenshot metadata", async ({ page }) => {
  const section = (id: string, label = "Example") =>
    `<section data-pattern="${id}" data-readme-label-zh="示例" data-readme-label-en="${label}">Example</section>`;
  const check = async (markup: string) => {
    await page.setContent(
      `<aside data-slot="docs-sidebar"><a href="/patterns/workflows" onclick="return false">Open</a></aside><main id="main-content">${markup}</main>`,
    );
    return discoverPatterns(page);
  };
  await expect(check(section("example", ""))).rejects.toThrow("Invalid docs screenshot metadata");
  await expect(check(section("../unsafe"))).rejects.toThrow("Invalid docs screenshot metadata");
  await expect(check(section("same") + section("same"))).rejects.toThrow("Duplicate data-pattern");
});

for (const theme of ["light", "dark"]) {
  test(`README illustration is visible before lazy animation features load (${theme})`, async ({
    browser,
    baseURL,
  }) => {
    test.setTimeout(60_000);
    const page: Page = await createCapturePage(browser);
    let release!: () => void;
    const ready = new Promise<void>((resolve) => {
      release = resolve;
    });
    let featuresRequested = false;
    await page.route(motionFeaturesRequest(), async (route) => {
      featuresRequested = true;
      await ready;
      await route.continue();
    });
    await page.addInitScript((value) => {
      localStorage.setItem("unitary-theme-preference", value);
    }, theme);
    try {
      await page.goto(`${baseURL}/#/components/illustration`, { waitUntil: "domcontentloaded" });
      const scene = page.locator("[data-motion-illustration-demo]").first().locator(messageScene);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(scene).toBeVisible();
      await scene.scrollIntoViewIfNeeded();
      await expect.poll(() => featuresRequested).toBe(true);
      expect(
        await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches),
      ).toBe(true);
      await settle(page);
      await expectStaticPoster(scene);
    } finally {
      release();
      await page.close();
    }
  });

  test(`README capture stops JavaScript motion and shows the static illustration (${theme})`, async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.addInitScript((value) => {
      localStorage.setItem("unitary-theme-preference", value);
    }, theme);
    await page.goto("/#/components/illustration");
    const demo = page.locator("[data-motion-illustration-demo]").first();
    const scene = demo.locator(messageScene);
    const canvas = scene.locator("canvas");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(scene).toBeVisible();
    await scene.scrollIntoViewIfNeeded();
    await demo.locator("[data-motion-loop]").check();
    await demo.locator("[data-motion-play]").click();
    await expect(scene).toHaveAttribute("data-playing", "true");
    await expect(canvas).toBeVisible();
    const frame = () => canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL());
    const firstFrame = await frame();
    await expect.poll(frame).not.toBe(firstFrame);

    await settle(page);

    expect(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches)).toBe(
      true,
    );
    await expectStaticPoster(scene);
    expect(
      await demo.evaluate(
        (element) =>
          element
            .getAnimations({ subtree: true })
            .filter((animation) => animation.playState === "running" || animation.pending).length,
      ),
    ).toBe(0);
    const settledFrame = await frame();
    await settle(page);
    await expectStaticPoster(scene);
    expect(await frame()).toBe(settledFrame);
  });

  test(`README capture waits for newly mounted images (${theme})`, async ({ page }) => {
    let releaseImage!: () => void;
    const ready = new Promise<void>((resolve) => {
      releaseImage = resolve;
    });
    await page.route("**/delayed.svg", async (route) => {
      await ready;
      await route.fulfill({
        contentType: "image/svg+xml",
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="red"/></svg>',
      });
    });
    await page.route("**/clipped.svg", async (route) => {
      await ready;
      await route.abort();
    });
    await page.setContent(
      `<html class="${theme}"><body><img src="https://fixture.test/delayed.svg" width="80" height="80"><img loading="lazy" src="https://fixture.test/offscreen.svg" style="position:absolute;top:10000px" width="80" height="80"><div style="overflow:hidden;width:80px;height:80px"><img loading="lazy" src="https://fixture.test/clipped.svg" style="margin-left:160px" width="80" height="80"></div></body></html>`,
      { waitUntil: "domcontentloaded" },
    );
    let finished = false;
    const settling = settle(page).then(() => {
      finished = true;
    });
    try {
      await page.waitForTimeout(500);
      expect(finished).toBe(false);
    } finally {
      releaseImage();
    }
    await settling;
    expect(
      await page
        .locator("img")
        .first()
        .evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth === 80),
    ).toBe(true);
    expect(
      await page
        .locator("img")
        .nth(1)
        .evaluate((image: HTMLImageElement) => image.complete),
    ).toBe(false);
  });
}

import { expect, test, type Locator } from "@playwright/test";
import { finishMotion, pauseCSS } from "./helpers/motion";

test.setTimeout(120_000);

async function holdPanelMidpoint(panel: Locator) {
  await expect.poll(() => panel.evaluate(element => element.getAnimations().some(animation =>
    animation instanceof CSSTransition && animation.transitionProperty === "translate"))).toBe(true);
  await panel.evaluate(async element => {
    const animation = element.getAnimations().find(animation =>
      animation instanceof CSSTransition && animation.transitionProperty === "translate")!;
    animation.pause();
    await animation.ready;
    animation.currentTime = Number(animation.effect!.getComputedTiming().duration) / 2;
  });
}

for (const theme of ["light", "dark"] as const) {
  test(`introduction palette fits a narrow scroll area (${theme})`, async ({ page }) => {
    await page.addInitScript(value => localStorage.setItem("unitary-theme-preference", value), theme);
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto("/");
    const card = page.locator('[data-slot="docs-card"][href="#/colors"]');
    const bars = card.locator("[title]");
    await expect(bars).toHaveCount(8);
    // A persistent scrollbar can consume 10px of a 320px viewport.
    for (const width of [320, 310]) {
      await page.setViewportSize({ width, height: 700 });
      const bounds = await card.boundingBox();
      expect(bounds).not.toBeNull();
      for (const bar of await bars.all()) {
        const box = await bar.boundingBox();
        expect(box!.x).toBeGreaterThanOrEqual(bounds!.x);
        expect(box!.x + box!.width).toBeLessThanOrEqual(bounds!.x + bounds!.width);
      }
    }
  });

  test.describe(`Paged media and mobile navigation (${theme})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((value) => {
        localStorage.setItem("unitary-docs-language", "en-US");
        localStorage.setItem("unitary-theme-preference", value);
      }, theme);
    });

    test("mobile topbar has symmetric insets and one working search entry", async ({ page }) => {
      for (const width of [320, 390, 767]) {
        await page.setViewportSize({ width, height: 844 });
        await page.goto("/#/components/pagination");
        const header = page.locator('[data-slot="navbar"]').first();
        const trigger = header.locator('[data-slot="hamburger-trigger"]');
        const search = header.locator('button[aria-label="Search documentation"]');
        await expect(trigger).toBeVisible();
        const geometry = await header.evaluate((element) => {
          const shell = element.getBoundingClientRect();
          const button = element
            .querySelector('[data-slot="hamburger-trigger"]')!
            .getBoundingClientRect();
          const brand = element
            .querySelector('[data-slot="docs-topbar-brand"]')!
            .getBoundingClientRect();
          return {
            inset: button.left - shell.left,
            center: (brand.left + brand.right) / 2 - (shell.left + shell.right) / 2,
          };
        });
        expect(geometry.inset).toBeGreaterThanOrEqual(12);
        expect(Math.abs(geometry.center)).toBeLessThanOrEqual(2);
        await trigger.click();
        const panel = page.locator('[data-slot="expand-panel"][data-state="open"]');
        await expect(panel).toBeVisible();
        await expect(panel.locator('button[aria-label="Search"]')).toHaveCount(0);
        await expect(search).toBeVisible();
        await search.click();
        await expect(page.getByRole("dialog", { name: "Command Menu" })).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(page.getByRole("dialog", { name: "Command Menu" })).toHaveCount(0);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
          ),
        ).toBe(true);
      }
    });

    test("rapid real pointer clicks reverse the same panel and leave no stale lock", async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/#/components/hamburger-menu");
      await pauseCSS(page);
      const trigger = page.locator('[data-slot="navbar"] [data-slot="hamburger-trigger"]').first();
      const panel = page.locator('[data-slot="expand-panel"]');
      const surfaces = page.locator('[data-slot="expand-panel"], [data-material="mask-scrim"]');
      const box = await trigger.boundingBox();
      expect(box).not.toBeNull();
      const click = () => page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
      await click();
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
      await page.locator('[data-slot="expand-panel"]').evaluate((element) => {
        (element as HTMLElement).dataset.continuity = "retained";
      });
      for (let i = 0; i < 10; i++) {
        // 在实际过渡中点发出真实点击，避免协议延迟越过退出终点。
        // Keep real pointer input inside the transition despite protocol latency.
        await holdPanelMidpoint(panel);
        await click();
        await expect(trigger).toHaveAttribute("aria-expanded", i % 2 === 0 ? "false" : "true");
        await expect(page.locator('[data-slot="expand-panel"]')).toHaveAttribute(
          "data-continuity",
          "retained",
        );
      }
      // Rapid reversals may already settle at the open endpoint. Establish a
      // fresh opening and sample its timeline explicitly for the continuity check.
      await click();
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await finishMotion(surfaces);
      await expect(page.locator('[data-slot="expand-panel"]')).toHaveCount(0);
      await click();
      await expect(panel).toHaveAttribute("data-motion-state", "open");
      await holdPanelMidpoint(panel);
      const continuity = await panel.evaluate(async (element) => {
        const opening = element.getAnimations().find((animation) =>
          animation instanceof CSSTransition && animation.transitionProperty === "translate");
        if (!opening?.effect) throw new Error("Expected an opening translate transition");
        opening.pause();
        opening.currentTime = Number(opening.effect.getComputedTiming().duration) / 2;
        const before = getComputedStyle(element).translate;
        document
          .querySelector<HTMLButtonElement>('[data-slot="navbar"] [data-slot="hamburger-trigger"]')!
          .click();
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        const transition = element
          .getAnimations()
          .find((animation) => animation instanceof CSSTransition && animation.transitionProperty === "translate");
        return { before, from: transition?.effect?.getKeyframes()[0].translate };
      });
      // The compositor can advance one frame before React commits the click.
      expect(
        Math.abs(parseFloat(String(continuity.from)) - parseFloat(continuity.before)),
      ).toBeLessThan(8);
      expect(parseFloat(String(continuity.from))).toBeLessThan(0);
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await finishMotion(surfaces);
      await expect(panel).toHaveCount(0);
      expect(await page.evaluate(() => document.body.style.pointerEvents)).not.toBe("none");
      await click();
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Escape");
      await finishMotion(surfaces);
      await expect(panel).toHaveCount(0);
      await expect(trigger).toBeFocused();
    });
  });
}

for (const language of ["zh-CN", "en-US"]) for (const theme of ["light", "dark"]) {
  test(`workflow navigation fits the available space and reports the active route (${language}, ${theme})`, async ({ page }) => {
    await page.addInitScript(value => localStorage.setItem("unitary-theme-preference", value), theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/?lang=${language}#/patterns/workflows`);
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await expect(page.locator("#main-content h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const header = page.locator('[data-slot="navbar"]').first();
    const trigger = header.locator('[data-slot="hamburger-trigger"]');
    // 200% 浏览器缩放时，布局视口的 CSS 宽度减半。
    // At 200% page zoom the available layout width in CSS pixels halves.
    const widths = [390, 767, 768, 820, 900, 1024, 1440];
    for (const width of new Set(widths.flatMap(w => [w, Math.floor(w / 2)]))) {
      await page.setViewportSize({ width, height: 844 });
      const fits = await header.evaluate(element => {
        const boxes = Array.from(element.querySelectorAll("button,a,input"))
          .map(node => node.getBoundingClientRect()).filter(box => box.width > 0);
        return boxes.every((box, i) => box.left >= 0 && box.right <= innerWidth &&
          (i === 0 || box.left >= boxes[i - 1].right)) &&
          document.documentElement.scrollWidth <= innerWidth;
      });
      expect(fits, `header at ${width}px`).toBe(true);
      const mobile = await trigger.isVisible();
      if (mobile) await trigger.press("Enter");
      const nav = page.locator(mobile ? '[data-slot="menu-nav"]' : '[data-slot="docs-sidebar"]');
      const current = nav.locator('[aria-current="page"]');
      await expect(current).toHaveAccessibleName(language === "zh-CN" ? "业务流程" : "Workflows");
      await expect(current).toHaveAttribute("href", "/patterns/workflows");
      if (mobile) {
        const panel = page.locator('[data-slot="expand-panel"]');
        await expect(panel).toHaveAttribute("data-motion-state", "open");
        expect(await panel.evaluate(el => el.clientWidth >= el.scrollWidth &&
          el.getBoundingClientRect().width <= innerWidth), `drawer at ${width}px`).toBe(true);
        expect(await nav.evaluate(el => el.scrollWidth <= el.clientWidth), `menu at ${width}px`).toBe(true);
        expect(await current.locator("span:not([aria-hidden])").first().evaluate(el =>
          el.scrollWidth <= el.clientWidth), `current page at ${width}px`).toBe(true);
        await page.keyboard.press("Escape");
        await expect(panel).toHaveCount(0);
      }
    }
    await trigger.press("Enter");
    await page.locator('[data-slot="menu-nav"] a[href="/patterns/app-shell"]').press("Enter");
    await expect(page).toHaveURL(/#\/patterns\/app-shell$/);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
}

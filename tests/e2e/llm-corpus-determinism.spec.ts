import { chromium, expect, test, type Locator, type Page } from "@playwright/test";
import TurndownService from "turndown";
import { extractMainHtml } from "../../scripts/lib/llm-html";

const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 375, height: 812 },
] as const;

async function extractMarkdown(page: Page) {
  const html = await page.evaluate(extractMainHtml);
  const turndown = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced" });
  turndown.keep(["table"]);
  return { html, markdown: turndown.turndown(html) };
}

async function visibleTruncateText(item: Locator) {
  return item.evaluate((element) =>
    Array.from(element.childNodes)
      .filter((node) => !(node instanceof Element && node.classList.contains("sr-only")))
      .map((node) => node.textContent)
      .join(""),
  );
}

for (const locale of ["zh-CN", "en-US"] as const) {
  test(`Chart examples keep their units, dates and text alternatives (${locale})`, async ({ page }) => {
    const zh = locale === "zh-CN";
    await page.goto(`/?lang=${locale}#/charts/area-chart`);
    const main = page.locator("#main-content");
    const card = main.locator("article").filter({ hasText: zh ? "各类设备的会话数" : "Sessions by device" }).last();
    await expect(card).toContainText(zh ? "2025 年 3月至8月" : "Mar to Aug 2025");
    await card.getByRole("button", { name: zh ? "3 个月" : "3 months" }).click();
    await expect(card).toContainText(zh ? "2025 年 6月至8月" : "Jun to Aug 2025");
    await expect(card.locator(".recharts-legend-wrapper")).toContainText(zh ? "桌面端" : "Desktop");

    await page.goto(`/?lang=${locale}#/charts/line-chart`);
    const line = main.locator('[data-slot="line-chart"]').first();
    await expect(line.locator(".recharts-legend-wrapper")).toContainText(zh ? "乙市" : "City B");
    await expect(line.locator(".recharts-yAxis")).toContainText("mm");
    await expect(line.locator(".recharts-yAxis")).toContainText(zh ? "降水量" : "Rainfall");

    await page.goto(`/?lang=${locale}#/charts/donut-chart`);
    const cities = main.getByRole("list", { name: zh ? "各城市访客数" : "Visitors by city" }).first();
    await expect(cities.getByRole("listitem")).toHaveCount(4);
    await expect(cities).toContainText(zh ? "纽约" : "New York");
    await expect(main.locator('[data-slot="donut-chart"] svg text')).toHaveText("222,707");

    await page.goto(`/?lang=${locale}#/charts/tracker`);
    const tracker = main.locator('[data-slot="tracker"]').first();
    await expect(tracker.locator("..")).toContainText(zh ? "第 6 天，中断" : "Day 6, outage");
    const colors = await tracker.locator(":scope > div > div").evaluateAll(blocks =>
      [...new Set(blocks.map(block => getComputedStyle(block).backgroundColor))]);
    expect(colors).toHaveLength(3);
    expect(colors).not.toContain("rgba(0, 0, 0, 0)");
  });

  for (const theme of ["light", "dark"] as const) {
    for (const viewport of VIEWPORTS) {
      const combination = `${locale}, ${theme}, ${viewport.width}px`;

      test(`Chart corpus is stable across real tooltip payloads (${combination})`, async ({
        baseURL,
      }) => {
        const browser = await chromium.launch();
        try {
          const context = await browser.newContext({ viewport, locale: "en-US" });
          const page = await context.newPage();
          await page.addInitScript((value) => {
            localStorage.setItem("unitary-theme-preference", value);
          }, theme);
          await page.goto(`${baseURL}/?lang=${locale}#/charts`, {
            waitUntil: "domcontentloaded",
          });
          const heading = locale === "zh-CN" ? "图表" : "Charts";
          await expect(page.locator("#main-content h1")).toHaveText(heading);
          await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
          const plot = page.locator('[data-demo-component="area-chart"] .recharts-wrapper');
          await expect(plot).toBeVisible();
          await page.evaluate(() => document.fonts.ready);
          await plot.scrollIntoViewIfNeeded();
          const tooltip = plot.locator(".recharts-tooltip-wrapper");
          const legend = plot.locator(".recharts-legend-wrapper");
          const zh = locale === "zh-CN";
          const series = zh ? ["访客数", "浏览量"] : ["Visitors", "Pageviews"];
          await expect(legend).toContainText(series[0]);
          await expect(legend).toContainText(series[1]);
          await page.mouse.move(0, 0);
          await expect(tooltip).toBeEmpty();
          const baseline = await extractMarkdown(page);
          expect(baseline.markdown).toContain(`# ${heading}`);
          expect(baseline.markdown).toContain(zh ? "## 网站访问统计" : "## Visitor analytics");
          expect(baseline.markdown).toContain(zh ? "2025 年 1 月至 6 月" : "January to June 2025");
          for (const label of series) expect(baseline.markdown).toContain(label);
          await test.info().attach("gallery", {
            body: await plot.screenshot(), contentType: "image/png",
          });

          const payloads: string[] = [];
          for (const { month, visitors, pageviews } of [
            { month: zh ? "1月" : "Jan", visitors: "2,890", pageviews: "4,210" },
            { month: zh ? "6月" : "Jun", visitors: "3,822", pageviews: "5,890" },
          ]) {
            const tick = plot
              .locator(".recharts-xAxis .recharts-cartesian-axis-tick-value")
              .filter({ hasText: new RegExp(`^${month}$`) });
            const tickBox = await tick.boundingBox();
            const plotBox = await plot.boundingBox();
            expect(tickBox).not.toBeNull();
            expect(plotBox).not.toBeNull();
            await page.mouse.move(
              tickBox!.x + tickBox!.width / 2,
              plotBox!.y + plotBox!.height * 0.45,
            );
            await expect(tooltip).toBeVisible();
            await expect(tooltip).toContainText(month);
            for (const label of series) await expect(tooltip).toContainText(label);
            await expect(tooltip).toContainText(visitors);
            await expect(tooltip).toContainText(pageviews);
            payloads.push((await tooltip.textContent())!);
            expect((await extractMarkdown(page)).markdown).toBe(baseline.markdown);
            await expect(legend).toContainText(series[0]);
            await expect(legend).toContainText(series[1]);
          }
          expect(payloads[0]).not.toBe(payloads[1]);
          await page.mouse.move(0, 0);
          await expect(tooltip).toBeEmpty();
          expect((await extractMarkdown(page)).markdown).toBe(baseline.markdown);
        } finally {
          await browser.close();
        }
      });

      test(`MiddleTruncate corpus keeps the complete value across measured widths (${combination})`, async ({
        baseURL,
      }) => {
        const browser = await chromium.launch();
        try {
          const context = await browser.newContext({ viewport, locale: "en-US" });
          const page = await context.newPage();
          await page.addInitScript((value) => {
            localStorage.setItem("unitary-theme-preference", value);
          }, theme);
          await page.goto(`${baseURL}/?lang=${locale}#/components/middle-truncate`, {
            waitUntil: "domcontentloaded",
          });
          const heading = locale === "zh-CN" ? "中间截断" : "Middle Truncate";
          await expect(page.locator("#main-content h1")).toHaveText(heading);
          await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
          const demo = page.locator('[data-demo-component="middle-truncate"]').first();
          const item = demo.locator('[data-slot="middle-truncate"]');
          await expect(item).toBeVisible();
          await page.evaluate(() => document.fonts.ready);
          const showCode = page.getByRole("button", { name: /^(显示代码|Show code)$/ });
          for (const button of await showCode.all()) {
            if ((await button.getAttribute("aria-expanded")) !== "true") await button.click();
            await expect(button).toHaveAttribute("aria-expanded", "true");
          }
          await expect(page.locator("#main-content pre").first()).toBeVisible();
          const value = (await item.getAttribute("data-value"))!;
          expect(value).toBe(
            "https://example.com/teams/hustradio/projects/unitary-ui/deployments/latest",
          );
          const api = page.locator("#main-content table").filter({ hasText: "value" });
          await expect(api).toContainText("string");
          const baseline = await extractMarkdown(page);
          expect(baseline.markdown).toContain(`# ${heading}`);
          expect(baseline.markdown).toContain("import { MiddleTruncate }");
          expect(baseline.markdown).toContain("<MiddleTruncate value=");
          expect(baseline.markdown).toContain(value);
          expect(baseline.markdown).toContain("<table");
          expect(baseline.markdown).toContain("string");

          const rawTexts: string[] = [];
          let previousText = await visibleTruncateText(item);
          for (const width of [120, 480, 900]) {
            await item.evaluate((element, nextWidth) => {
              const parent = element.parentElement!;
              parent.style.width = `${nextWidth}px`;
              parent.style.maxWidth = "none";
            }, width);
            await expect.poll(() => visibleTruncateText(item)).not.toBe(previousText);
            previousText = await visibleTruncateText(item);
            rawTexts.push((await item.textContent())!);
            await expect(item).toHaveAttribute("data-value", value);
            await expect(item).toHaveAttribute("aria-label", value);
            const extracted = await extractMarkdown(page);
            expect(extracted.markdown).toBe(baseline.markdown);
            const normalizedValues = await page.evaluate((html) => {
              const extractedDoc = new DOMParser().parseFromString(html, "text/html");
              return Array.from(
                extractedDoc.querySelectorAll('[data-slot="middle-truncate"][data-value]'),
              ).map((element) => element.textContent);
            }, extracted.html);
            expect(normalizedValues.length).toBeGreaterThan(0);
            expect(normalizedValues.every((text) => text === value)).toBe(true);
          }
          expect(new Set(rawTexts).size).toBe(3);
          expect(previousText).toBe(value);
        } finally {
          await browser.close();
        }
      });
    }
  }
}

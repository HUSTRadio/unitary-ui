import { expect, test } from "@playwright/test";
import { documentRegistry } from "../../../templates/docs/src/documents";
import {
  fitsHorizontally,
  languages,
  LAYOUT_THEMES,
  LAYOUT_VIEWPORTS,
  layout,
  mobileNavigation,
  packageSmoke,
  preferences,
  slowStartup,
  switchPreferences,
} from "./helpers";

for (const locale of languages)
  for (const theme of LAYOUT_THEMES)
    for (const viewport of LAYOUT_VIEWPORTS) {
      test(`docs layout ${locale} ${theme} ${viewport.width}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await preferences(page, "docs", locale, theme);
        for (const document of documentRegistry) {
          await page.goto(`/#/${document.id}`);
          await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
          await layout(page, locale, theme);
        }
        await mobileNavigation(page, locale === "en" ? "Documentation navigation" : "文档导航");
      });
    }
for (const locale of languages)
  test(`Markdown, search, heading links and copy ${locale}`, async ({ page }) => {
    await preferences(page, "docs", locale, "light");
    await page.goto("/#/introduction");
    await expect(page.getByRole("table")).toBeVisible();
    const search = page.getByRole("button", {
      name: locale === "en" ? "Search documentation" : "搜索文档",
      exact: true,
    });
    await search.click();
    const input = page.getByRole("combobox");
    await input.fill("weeklyDigest");
    await page
      .getByRole("option", { name: locale === "en" ? "Configuration" : "配置指南", exact: true })
      .click();
    await expect(page).toHaveURL(/#\/configuration$/);
    await expect(page.getByRole("dialog")).not.toBeVisible();
    const outline = page.getByRole("complementary", {
      name: locale === "en" ? "On this page" : "本页目录",
    });
    await outline.getByRole("link").first().click();
    await expect(page).toHaveURL(/#\/configuration#/);
    await page.reload();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      locale === "en" ? "Configuration" : "配置指南",
    );
    await page.locator('[data-slot="code-block"] button').first().click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain('"weeklyDigest": true');
    await page
      .getByRole("link", { name: /FAQ|常见问题/ })
      .last()
      .click();
    await expect(page).toHaveURL(/#\/faq$/);
    await search.click();
    await page.keyboard.press("Escape");
    await expect(search).toBeFocused();
  });
for (const locale of languages)
  test(`docs mobile empty search announces one query and restores focus ${locale}`, async ({ page }) => {
    await slowStartup(page, "docs", locale);
    const search = page.getByRole("button", {
      name: locale === "en" ? "Search documentation" : "搜索文档",
      exact: true,
    });
    await search.click();
    const input = page.getByRole("combobox");
    const query = "unmatched-" + "x".repeat(160);
    await input.fill(query);
    const status = page.getByRole("status");
    await expect(status).toHaveCount(1);
    await expect(status).toHaveText(
      locale === "en" ? `No results found for "${query}".` : `未找到“${query}”的结果。`,
    );
    await fitsHorizontally(page.getByRole("listbox"));
    await expect(input).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(search).toBeFocused();
    await page.keyboard.press("Control+k");
    await expect(input).toHaveValue("");
    await expect(page.getByRole("option")).toHaveCount(documentRegistry.length);
    await expect(status).toHaveCount(0);
    await input.fill("weeklyDigest");
    await expect(page.getByRole("option")).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#\/configuration$/);
    await expect(page.getByRole("dialog")).toBeHidden();
    await layout(page, locale, "dark");
  });
test("portable package docs", async ({ page }) => {
  await packageSmoke(page, "docs");
});
test("docs language and theme switches", async ({ page }) => {
  await switchPreferences(page, "docs");
});

test("shared sections survive language switches and malformed links keep the document usable", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await preferences(page, "docs", "en", "light");
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto("/#/configuration#connecting-data");
  const section = page.getByRole("heading", { name: "Connecting data" });
  await expect(section).toBeInViewport();
  // The translated heading must be found again even after leaving the section.
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(section).not.toBeInViewport();
  await page.getByRole("button", { name: "切换为中文" }).click();
  await expect(page.getByRole("heading", { name: "数据接入" })).toBeInViewport();
  await page.goto("/#/getting-started#100%");
  await expect(page.getByRole("heading", { name: "快速开始", level: 1 })).toBeVisible();
  await page.goto("/#/missing/document");
  await expect(page.getByRole("heading", { name: "文档不存在" })).toBeVisible();
  expect(errors).toEqual([]);
});

import { expect, test } from "@playwright/test";
import { copy, navigation } from "../../../templates/dashboard/src/content";
import {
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
      test(`dashboard layout ${locale} ${theme} ${viewport.width}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await preferences(page, "dashboard", locale, theme);
        for (const route of navigation) {
          await page.goto(`/#${route.to}`);
          await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
          await layout(page, locale, theme);
        }
        await mobileNavigation(page, copy[locale].navigation);
      });
    }
for (const locale of languages)
  test(`search, filter, paging, details and settings ${locale}`, async ({ page }) => {
    const text = copy[locale];
    await preferences(page, "dashboard", locale, "light");
    await page.goto("/#/projects");
    await expect(page.locator("tbody tr")).toHaveCount(5);
    await expect(page.getByRole("status")).toHaveText(locale === "en" ? "12 projects" : "12 个项目");
    await page
      .getByRole("button", { name: locale === "en" ? "Go to page 3" : "转到第 3 页", exact: true })
      .click();
    await expect(page.locator("tbody tr")).toHaveCount(2);
    await page.getByLabel(text.search, { exact: true }).fill("Atlas");
    await expect(page.locator("tbody tr")).toHaveCount(1);
    await expect(page.getByRole("status")).toHaveText(locale === "en" ? "1 project" : "1 个项目");
    const project = page.getByRole("button", { name: "Atlas", exact: true });
    await project.click();
    await expect(page.getByRole("dialog")).toContainText("Alex");
    await page.keyboard.press("Escape");
    await expect(project).toBeFocused();
    await page.getByLabel(text.search, { exact: true }).fill("");
    await page.getByRole("combobox", { name: text.status, exact: true }).click();
    await page.getByRole("option", { name: text.archived, exact: true }).click();
    await expect(page.locator("tbody tr")).toHaveCount(2);
    await page.getByLabel(text.search, { exact: true }).fill("no-such-project");
    await expect(page.getByText(text.empty, { exact: true })).toBeVisible();
    await expect(page.getByRole("status")).toHaveText(locale === "en" ? "0 projects" : "0 个项目");
    await page.getByRole("button", { name: text.clear, exact: true }).click();
    await expect(page.locator("tbody tr")).toHaveCount(5);
    await page.goto("/#/settings");
    await page.getByLabel(text.workspaceName, { exact: true }).fill("A new team");
    await page.getByRole("button", { name: text.save, exact: true }).click();
    await expect(page.getByRole("status")).toHaveText(text.saved);
    await page.getByRole("link", { name: text.projects, exact: true }).first().click();
    await page.getByRole("link", { name: text.settings, exact: true }).first().click();
    await expect(page.getByLabel(text.workspaceName, { exact: true })).toHaveValue("A new team");
  });
for (const locale of languages)
  test(`dashboard mobile overview and settings recovery ${locale}`, async ({ page }) => {
    const text = copy[locale];
    await slowStartup(page, "dashboard", locale);
    const metrics = page.locator("main > dl");
    await expect(metrics.locator("dt")).toHaveText([
      text.activeProjects,
      text.resources,
      locale === "en" ? "Distinct owner names" : "项目负责人（按姓名去重）",
    ]);
    await expect(metrics.locator("dd")).toHaveText(["8", "198", "4"]);
    await expect(page.locator("tbody button")).toHaveText(["Atlas", "Beacon", "Canvas"]);
    const chart = page
      .locator("section")
      .filter({ has: page.getByRole("heading", { name: text.activity }) });
    await expect(chart).toContainText(/2026/);
    await expect(chart).toContainText(locale === "en" ? "Apr" : "4月");
    await expect(chart).toContainText(locale === "en" ? "Sep" : "9月");
    await chart.locator("summary").click();
    await expect(chart.locator("dd")).toHaveText(["18", "32", "28", "47", "56", "68"]);
    await page.getByRole("link", { name: text.allProjects }).click();
    await page.getByLabel(text.search, { exact: true }).fill("x".repeat(160));
    await expect(page.getByText(text.empty, { exact: true })).toBeVisible();
    await layout(page, locale, "dark");
    await page.goto("/#/settings");
    const name = page.getByLabel(text.workspaceName, { exact: true });
    const save = page.getByRole("button", { name: text.save, exact: true });
    await name.fill("");
    await save.click();
    await expect(name).toBeFocused();
    expect(await name.evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);
    await expect(page.getByRole("status")).toHaveCount(0);
    await name.fill("Workspace".repeat(30));
    await save.click();
    await expect(page.getByRole("status")).toHaveText(text.saved);
    await layout(page, locale, "dark");
  });
test("portable package dashboard", async ({ page }) => {
  await packageSmoke(page, "dashboard");
});
test("dashboard language and theme switches", async ({ page }) => {
  await switchPreferences(page, "dashboard");
});

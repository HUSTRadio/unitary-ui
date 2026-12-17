import { expect, test } from "@playwright/test";
import { LAYOUT_THEMES, LAYOUT_VIEWPORTS } from "./helpers/layout-matrix";

for (const theme of LAYOUT_THEMES) {
  for (const viewport of LAYOUT_VIEWPORTS) {
    test(`workflow patterns · ${theme} · ${viewport.width}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.addInitScript((value) => {
        localStorage.setItem("unitary-theme-preference", value);
      }, theme);
      await page.goto("/?lang=en-US#/patterns/workflows");
      await expect(page.locator("[data-pattern]")).toHaveCount(4);
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await page.evaluate(() => document.fonts.ready);
      for (const section of await page.locator("[data-pattern]").all()) {
        expect(
          await section.evaluate((node) => node.scrollWidth - node.clientWidth),
        ).toBeLessThanOrEqual(1);
      }

      const form = page.locator('[data-pattern="form"]');
      const submit = form.getByRole("button", { name: "Submit member details" });
      await expect(submit).toBeDisabled();
      await form.getByText("I have read and accept the terms.").click();
      await submit.click();
      await expect(form.getByText("Enter a valid email.")).toBeVisible();
      await form.getByRole("button", { name: "Reset form" }).click();
      await expect(submit).toBeDisabled();
      await expect(form.getByText("Enter a valid email.")).toHaveCount(0);

      const table = page.locator('[data-pattern="table"]');
      const thinkpad = table.getByLabel("Select ThinkPad X1 Carbon");
      await thinkpad.check();
      await table.getByLabel("Search assets").fill("SIGLENT");
      await table.getByLabel("Select all").check();
      await expect(table.getByText("2 selected")).toBeVisible();
      await table.getByLabel("Search assets").clear();
      await expect(thinkpad).toBeChecked();

      const workflow = page.locator('[data-pattern="workflow"]');
      await workflow.getByRole("button", { name: "Simulate approval" }).click();
      await expect(workflow.getByRole("tab", { name: "Approved (3)" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
      await workflow.getByRole("button", { name: "Reset workflow" }).click();
      await expect(workflow.getByRole("tab", { name: "Pending (1)" })).toHaveAttribute(
        "aria-selected",
        "true",
      );

      const settings = page.locator('[data-pattern="settings"]');
      const org = settings.getByLabel("Organization name");
      await org.fill("Edited");
      await settings.getByRole("button", { name: "Save changes" }).click();
      await expect(settings.getByRole("button", { name: "Saved" })).toBeVisible();
      await settings.getByRole("button", { name: "Restore defaults" }).click();
      await expect(org).toHaveValue("HUST Radio");
      await settings.getByRole("button", { name: "Show code" }).click();
      await expect(settings).toContainText("SettingsExample");
    });
  }
}

import { expect, test, type Locator, type Page } from "@playwright/test";
import { artifactMode, artifactModule } from "./docs-artifact";

async function chooseColumn(page: Page, field: string, column: "Person" | "Address") {
  const trigger = page.getByRole("combobox", { name: field, exact: true });
  await trigger.focus();
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  // Radix hides the rest of the page while the listbox is open.
  await expect(page.locator('[data-slot="import-mapper"]').getByRole("status")).toHaveCount(1);
  // Radix moves focus asynchronously. Each key must start on the previous option.
  await expect(page.getByRole("option", { name: "—", exact: true })).toBeFocused();
  for (const name of ["Person", "Address"]) {
    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("option", { name, exact: true })).toBeFocused();
    if (name === column) break;
  }
  await page.keyboard.press("Enter");
  await expect(trigger).toBeFocused();
}

test.use({ actionTimeout: 20_000 });

const fixtures = artifactMode ? artifactModule("site/build/browser-fixtures.ts") : "/site/build/browser-fixtures.ts";

async function expectVisibleFocus(button: Locator) {
  await expect(button).toBeFocused();
  await expect.poll(() => button.evaluate(element => {
    const bounds = element.closest("ol")!.getBoundingClientRect();
    const item = element.getBoundingClientRect();
    return item.left >= bounds.left - 1 && item.right <= bounds.right + 1;
  })).toBe(true);
}

for (const theme of ["light", "dark"]) {
  test(`keyboard navigation and contact import (${theme})`, async ({ page, browser }) => {
    test.info().annotations.push({ type: "browser", description: browser.version() });
    await page.addInitScript(value => {
      localStorage.setItem("unitary-theme-preference", value);
      localStorage.setItem("unitary-docs-language", "en-US");
    }, theme);
    await page.goto("/#/components/file-tree");
    const group = page.getByRole("banner").getByRole("radiogroup", { name: "Display theme" });
    const initial = group.getByRole("radio", { checked: true });
    await expect(initial).toHaveAccessibleName(theme === "light" ? "Light" : "Dark");
    await expect(group.locator('[tabindex="0"]')).toHaveCount(1);
    await initial.press(theme === "light" ? "ArrowRight" : "ArrowLeft");
    await expect(group.getByRole("radio", { name: "System", checked: true })).toBeFocused();
    await page.keyboard.press(theme === "light" ? "Home" : "End");
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);

    const tree = page.getByRole("tree", { name: "Files" });
    const folder = tree.getByRole("treeitem", { name: "app", exact: true });
    const child = tree.getByRole("treeitem", { name: "main.tsx" });
    await expect(tree.locator('[tabindex="0"]')).toHaveCount(1);
    await folder.press("ArrowDown");
    await expect(child).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(folder).toBeFocused();
    await page.keyboard.press("ArrowLeft");
    await expect(folder).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("ArrowDown");
    await expect(tree.getByRole("treeitem", { name: "public" })).toBeFocused();
    await page.keyboard.press("Home");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await expect(child).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(tree.locator(":focus")).toHaveCount(0);

    await page.goto("/#/components/import-mapper");
    const picker = page.getByLabel("Choose contacts file");
    const chooser = page.waitForEvent("filechooser", { timeout: 20_000 });
    await picker.press("Enter");
    await (await chooser).setFiles({ name: "bad.csv", mimeType: "text/csv", buffer: Buffer.from("x") });
    await expect(page.getByRole("alert")).toContainText("Choose one JSON file");
    await picker.setInputFiles({ name: "bad.json", mimeType: "application/json", buffer: Buffer.from('[["A","B"],["only one"]]') });
    await expect(page.getByRole("alert")).toContainText("one string per column");
    await page.getByRole("button", { name: "Return to previous preview" }).press("Enter");
    await expect(page.locator('[data-slot="import-mapper-preview"]')).toContainText("ada@example.com");
    const drop = picker.locator("..");
    const dataTransfer = await page.evaluateHandle(() => {
      const data = new DataTransfer();
      data.items.add(new File(['[["Person","Address"],["Lin","lin@example.com"]]'], "contacts.json", { type: "application/json" }));
      return data;
    });
    await drop.dispatchEvent("dragover", { dataTransfer });
    await expect(drop).toContainText("Drop to read");
    await drop.dispatchEvent("drop", { dataTransfer });
    await dataTransfer.dispose();
    const mapper = page.locator('[data-slot="import-mapper"]');
    await expect(mapper.getByRole("status")).toHaveText("Check the mapping for Name and Email");
    await expect(mapper.getByRole("alert")).toHaveCount(0);
    const submit = mapper.getByRole("button", { name: "Import", exact: true });
    await expect(submit).toBeDisabled();
    for (const field of ["Name", "Email"]) {
      const input = mapper.getByRole("combobox", { name: field, exact: true });
      await expect(input).toHaveAttribute("aria-invalid", "true");
      await expect(input).toHaveAccessibleDescription(/Choose a column for this field/);
    }
    await chooseColumn(page, "Name", "Person");
    await expect(mapper.getByRole("status")).toHaveText("Check the mapping for Email");
    await chooseColumn(page, "Email", "Address");
    await expect(mapper.getByRole("status")).toHaveText("Ready to import");
    await expect(mapper.locator('[data-slot="import-mapper-preview"]')).toContainText("lin@example.com");
    await submit.press("Enter");
    await expect(page.locator("[data-demo-status]")).toContainText("Imported 1 row");
  });

  test(`chart legend buttons retain focus and toggle once (${theme})`, async ({ page }) => {
    await page.addInitScript(value => localStorage.setItem("unitary-theme-preference", value), theme);
    await page.goto("/?lang=en-US#/charts");
    await expect(page.locator(".recharts-legend-wrapper")).toBeVisible();
    await page.evaluate(async url => {
      const module = await import(url);
      const { React, AreaChart, BarChart, LineChart, ComboChart } = module;
      const ReactDOM = module.ReactDOM.default ?? module.ReactDOM;
      const host = document.createElement("div");
      host.style.cssText = "position:fixed;inset:0;overflow:auto;z-index:9999;background:var(--background)";
      host.dataset.legendTest = "";
      document.body.append(host);
      const data = [{ month: "Jan", sales: 10, profit: 4 }, { month: "Feb", sales: 13, profit: 7 }];
      ReactDOM.createRoot(host).render([AreaChart, BarChart, LineChart, ComboChart].map((chart, i) =>
        React.createElement(chart, {
          key: i, data, index: "month", enableLegendSlider: true,
          ...(chart === ComboChart
            ? { barSeries: { categories: ["sales"] }, lineSeries: { categories: ["profit"] } }
            : { categories: ["sales", "profit"] }),
          onValueChange: (event: { categoryClicked: string } | null) => {
            host.dataset.events = (host.dataset.events ?? "") + (event?.categoryClicked ?? "-");
          },
        }),
      ));
    }, fixtures);
    const fixture = page.locator("[data-legend-test]");
    let events = "";
    for (const chart of ["area", "bar", "line", "combo"]) {
      const legend = fixture.locator(`[data-slot="${chart}-chart"] .recharts-legend-wrapper`);
      const button = legend.getByRole("button", { name: "sales" });
      await button.press("Enter");
      await expect(button).toBeFocused();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(button).toHaveCSS("text-decoration-line", "underline");
      await page.keyboard.press("Space");
      await expect(button).toHaveAttribute("aria-pressed", "false");
      const profit = legend.getByRole("button", { name: "profit" });
      const list = legend.locator("ol");
      await list.evaluate(element => {
        element.style.maxWidth = "84px";
        window.dispatchEvent(new Event("resize"));
      });
      await expect(legend.getByRole("button", { name: "Scroll right" })).toBeVisible();
      const first = list.getByRole("button").first();
      await first.press("ArrowRight");
      const second = list.getByRole("button").last();
      await expectVisibleFocus(second);
      await page.keyboard.press("ArrowLeft");
      await expectVisibleFocus(first);
      await page.keyboard.press("Tab");
      await expectVisibleFocus(second);
      await page.keyboard.press("Shift+Tab");
      await expectVisibleFocus(first);
      await profit.click();
      events += "sales-profit";
      await expect(fixture).toHaveAttribute("data-events", events);
    }
  });

  test(`chart ranges and empty states agree with the drawing (${theme})`, async ({ page }) => {
    const zh = theme === "dark";
    await page.addInitScript(value => localStorage.setItem("unitary-theme-preference", value), theme);
    await page.goto(`/?lang=${zh ? "zh-CN" : "en-US"}#/charts`);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await page.evaluate(async ({ url, locale }) => {
      const module = await import(url);
      const { React, BarList, CategoryBar, ProgressCircle, I18nProvider } = module;
      const ReactDOM = module.ReactDOM.default ?? module.ReactDOM;
      const host = document.createElement("div");
      host.dataset.rangeTest = "";
      document.body.prepend(host);
      const h = React.createElement;
      ReactDOM.createRoot(host).render(h(I18nProvider, { locale },
        h(ProgressCircle, { value: 130, max: 100 }),
        h(ProgressCircle, { value: 0, max: 0 }),
        h(BarList, { data: [{ name: "A", value: 10 }, { name: "B", value: -5 }] }),
        h(BarList, { data: [{ name: "A", value: 0 }] }),
        h(CategoryBar, { values: [0, 0], marker: { value: 78 } }),
        h(CategoryBar, { values: [] }),
        h(CategoryBar, { values: [2, 3], marker: { value: 78 } }),
      ));
    }, { url: fixtures, locale: zh ? "zh-CN" : "en" });
    const fixture = page.locator("[data-range-test]");
    const rings = fixture.getByRole("progressbar");
    await expect(rings).toHaveCount(2);
    for (const [i, value] of [100, 0].entries()) {
      const ring = rings.nth(i);
      await expect(ring).toHaveAttribute("aria-valuenow", String(value));
      await expect(ring).toHaveAttribute("aria-valuemax", "100");
      const fraction = await ring.locator("circle").last().evaluate(element =>
        1 - Number(element.getAttribute("stroke-dashoffset")) / (element as SVGCircleElement).getTotalLength());
      expect(fraction).toBeCloseTo(value / 100, 2);
    }
    await expect(fixture.getByRole("status")).toHaveText(zh
      ? ["数值必须是非负有限数", "合计为零", "暂无数据"]
      : ["Values must be finite and non-negative", "Total is zero", "No data"]);
    const zeroBar = fixture.locator('[data-slot="bar-list"] span[aria-hidden]');
    await expect(zeroBar).toHaveCSS("width", "0px");
    const marker = fixture.getByRole("meter");
    await expect(marker).toHaveAttribute("aria-valuemax", "5");
    await expect(marker).toHaveAttribute("aria-valuenow", "5");
    await expect(fixture.locator('[role="status"][aria-valuenow]')).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test.describe("mobile touch", () => {
  test.use({ hasTouch: true, reducedMotion: "reduce", viewport: { width: 390, height: 844 } });

  test("tap a folder, switch themes and open Workflows from the drawer", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("unitary-theme-preference", "light"));
    await page.goto("/?lang=en-US#/components/file-tree");
    const folder = page.getByRole("treeitem", { name: "app", exact: true });
    const toggle = folder.getByRole("button", { name: "app", exact: true });
    await toggle.tap();
    await expect(folder).toHaveAttribute("aria-expanded", "false");
    await toggle.tap();
    await expect(folder.getByRole("treeitem", { name: "main.tsx" })).toBeVisible();

    const trigger = page.locator('[data-slot="hamburger-trigger"]');
    await trigger.tap();
    const drawer = page.locator('[data-slot="expand-panel"]');
    const dark = drawer.getByRole("radio", { name: "Dark" });
    // Measure the target once the drawer has settled, clear of fractional translation.
    await dark.tap({ trial: true });
    const bounds = await dark.boundingBox();
    expect(bounds?.width).toBeGreaterThanOrEqual(44);
    expect(bounds?.height).toBeGreaterThanOrEqual(44);
    await dark.tap();
    await expect(dark).toHaveAttribute("aria-checked", "true");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await drawer.locator('a[href="/patterns/workflows"]').tap();
    await expect(drawer).toHaveCount(0);
    await expect(page).toHaveURL(/#\/patterns\/workflows$/);
    await trigger.tap();
    await expect(drawer.locator('[aria-current="page"]')).toHaveAccessibleName("Workflows");
  });
});

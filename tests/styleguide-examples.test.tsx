// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { WorkflowsPage } from "../docs/site/src/components/patterns/workflows";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  act(() =>
    root.render(
      <ThemeProvider>
        <I18nProvider locale="zh-CN">
          <WorkflowsPage language="zh-CN" />
        </I18nProvider>
      </ThemeProvider>,
    ),
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  document.body.innerHTML = "";
  window.localStorage.clear();
  vi.unstubAllGlobals();
});

const pattern = (id: string) => container.querySelector<HTMLElement>(`[data-pattern="${id}"]`)!;

const click = (element: Element) => act(() => (element as HTMLElement).click());

const setInputValue = (input: HTMLInputElement, value: string) => {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
};

describe("workflow patterns", () => {
  test("renders all four localized examples with copyable code", () => {
    expect(
      [...container.querySelectorAll("[data-pattern] h2")].map((node) => node.textContent),
    ).toEqual(["成员表单", "资产表格", "借用审批", "偏好设置"]);
    expect(
      [...container.querySelectorAll("button")].filter((node) => node.textContent === "显示代码"),
    ).toHaveLength(4);
    act(() =>
      root.render(
        <ThemeProvider>
          <I18nProvider locale="en">
            <WorkflowsPage language="en-US" />
          </I18nProvider>
        </ThemeProvider>,
      ),
    );
    expect(
      [...container.querySelectorAll("[data-pattern] h2")].map((node) => node.textContent),
    ).toEqual(["Member form", "Asset table", "Loan approvals", "Preferences"]);
    expect(pattern("table").querySelector('[aria-label="Search assets"]')).toBeTruthy();
    expect(pattern("form").textContent).toContain("Submit member details");
    expect(pattern("workflow").textContent).toContain("Simulate approval");
    expect(pattern("settings").textContent).toContain("Restore defaults");
  });

  test("composite pages use current field, search, checkbox, and button APIs", () => {
    let scope = pattern("form");
    expect(scope.querySelector('[data-slot="input-label"]')?.textContent).toContain("姓名（必填）");
    expect(scope.querySelector('[data-slot="select-label"]')?.textContent).toBe("部门");
    expect(scope.querySelector('[data-slot="textarea-field"] label')?.textContent).toContain(
      "备注",
    );
    expect(scope.querySelector('button[data-slot="button"]')?.textContent).toBe("提交成员信息");
    const termsLabel = [...scope.querySelectorAll('input[type="checkbox"]')]
      .map((input) => input.closest("label"))
      .find((label) => label?.textContent?.includes("我已阅读并同意相关条款"));
    expect(termsLabel?.textContent).toContain("我已阅读并同意相关条款");

    scope = pattern("table");
    expect(
      scope.querySelector('[data-slot="search-input"] input[aria-label="搜索资产"]'),
    ).toBeTruthy();
    expect(
      scope.querySelector<HTMLButtonElement>(
        'button[data-type="tertiary"][aria-label="查看 ThinkPad X1 Carbon"]',
      )?.textContent,
    ).toBe("查看资产");

    scope = pattern("workflow");
    expect(scope.querySelector('button[data-type="tertiary"]')?.textContent).toBe("重置流程");

    scope = pattern("settings");
    expect(scope.querySelector('[data-slot="select-label"]')?.textContent).toBe("界面语言");
    expect(scope.querySelector('[data-slot="input-label"]')?.textContent).toBe("组织名称");
  });

  test("form and settings reset actions restore every interactive default", () => {
    let scope = pattern("form");
    const notify = scope.querySelector<HTMLInputElement>('input[aria-label="邮件通知"]')!;
    const terms = [...scope.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')].find(
      (input) => input.closest("label")?.textContent?.includes("我已阅读并同意相关条款"),
    )!;
    click(notify);
    click(terms);
    expect(notify.checked).toBe(false);
    expect(terms.checked).toBe(true);
    click(
      [...scope.querySelectorAll("button")].find((button) => button.textContent === "重置表单")!,
    );
    expect(notify.checked).toBe(true);
    expect(terms.checked).toBe(false);

    scope = pattern("settings");
    const email = scope.querySelector<HTMLInputElement>('input[aria-label="邮件通知"]')!;
    const organization = scope.querySelector<HTMLInputElement>('input[data-slot="input"]')!;
    setInputValue(organization, "Other");
    click(email);
    expect(email.checked).toBe(false);
    click(
      [...scope.querySelectorAll("button")].find(
        (button) => button.textContent === "恢复默认设置",
      )!,
    );
    expect(email.checked).toBe(true);
    expect(organization.value).toBe("HUST Radio");
  });

  test("filtered table selection only toggles visible rows and preserves hidden selections", () => {
    const scope = pattern("table");
    click(scope.querySelector('input[aria-label="选择 ThinkPad X1 Carbon"]')!);

    const search = scope.querySelector<HTMLInputElement>('input[aria-label="搜索资产"]')!;
    setInputValue(search, "SIGLENT");
    const selectAll = scope.querySelector<HTMLInputElement>('input[aria-label="全选"]')!;
    expect(selectAll.indeterminate).toBe(false);

    click(selectAll);
    expect(scope.textContent).toContain("已选择 2 项");
    click(selectAll);
    expect(scope.textContent).toContain("已选择 1 项");
  });
});

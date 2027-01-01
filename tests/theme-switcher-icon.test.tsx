// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";

import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// jsdom 未实现 matchMedia（ThemeProvider 初始化需要）
if (typeof window.matchMedia !== "function") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) =>
      ({
        matches: false,
        media: query,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  });
}

let container: HTMLDivElement;
let root: Root;

afterEach(() => {
  if (root) act(() => root.unmount());
  container?.remove();
  document.body.innerHTML = "";
  window.localStorage?.removeItem("unitary-theme-preference");
  vi.restoreAllMocks();
});

function mount(children = <ThemeSwitcher />) {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  act(() =>
    root.render(
      <ThemeProvider>
        <I18nProvider locale="en">
          {children}
        </I18nProvider>
      </ThemeProvider>,
    ),
  );
  return container;
}

describe("ThemeSwitcher system icon", () => {
  test("renders both Monitor and Smartphone icons for the system option (CSS viewport switch)", () => {
    const c = mount();
    const html = c.innerHTML;

    // system 按钮同时携带桌面/手机两个图标，由 max-md / md 工具类按视口切换
    expect(html).toContain("lucide-monitor");
    expect(html).toContain("lucide-smartphone");

    // 手机图标仅在窄视口（<md）显示：max-md:static（占位占高度），md:absolute md:invisible（绝对定位+隐藏）
    // 桌面图标仅 ≥md 显示：max-md:absolute max-md:invisible（隐藏占位），md:visible（可见）
    expect(html).toMatch(/lucide-smartphone[^>]*max-md:static/);
    expect(html).toMatch(/lucide-monitor[^>]*max-md:absolute/);
  });

  test("compact variant keeps the same dual-icon behavior with size-3.5", () => {
    const c = mount(<ThemeSwitcher compact />);
    const html = c.innerHTML;
    expect(html).toContain("lucide-monitor");
    expect(html).toContain("lucide-smartphone");
    expect(html).toMatch(/lucide-smartphone[^>]*size-3\.5/);
  });
});

describe("ThemeSwitcher radio group", () => {
  test("hydrates the system snapshot before moving the tab stop to the stored theme", async () => {
    const app = <ThemeProvider><ThemeSwitcher /></ThemeProvider>;
    container = document.createElement("div");
    document.body.append(container);
    container.innerHTML = renderToString(app);
    const radios = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    expect(radios[1].getAttribute("aria-checked")).toBe("true");

    window.localStorage.setItem("unitary-theme-preference", "dark");
    const warning = vi.spyOn(console, "error").mockImplementation(() => {});
    const recover = vi.fn();
    await act(async () => {
      root = hydrateRoot(container, app, { onRecoverableError: recover });
    });
    expect(warning).not.toHaveBeenCalled();
    expect(recover).not.toHaveBeenCalled();
    expect(radios.map((radio) => radio.tabIndex)).toEqual([-1, -1, 0]);
    expect(radios.map((radio) => radio.getAttribute("aria-checked"))).toEqual(["false", "false", "true"]);
    expect(radios[2].classList).toContain("bg-background");
    radios[2].focus();
    act(() => {
      radios[2].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    });
    expect(document.activeElement).toBe(radios[0]);
    expect(radios[0].getAttribute("aria-checked")).toBe("true");
    expect(window.localStorage.getItem("unitary-theme-preference")).toBe("light");
  });

  test("moves the only tab stop with the checked preference", () => {
    const radios = Array.from(mount().querySelectorAll<HTMLButtonElement>('[role="radio"]'));
    act(() => radios[0].click());
    expect(radios.map((radio) => radio.tabIndex)).toEqual([0, -1, -1]);
    radios[0].focus();

    for (const [key, index] of [
      ["ArrowRight", 1],
      ["ArrowDown", 2],
      ["ArrowDown", 0],
      ["ArrowLeft", 2],
      ["ArrowUp", 1],
      ["End", 2],
      ["Home", 0],
    ] as const) {
      const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
      act(() => { document.activeElement!.dispatchEvent(event); });
      expect(event.defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(radios[index]);
      expect(radios.filter((radio) => radio.tabIndex === 0)).toEqual([radios[index]]);
      expect(radios.filter((radio) => radio.getAttribute("aria-checked") === "true")).toEqual([radios[index]]);
    }
  });

  test("follows changes from another switcher and skips a disabled group", () => {
    mount(
      <>
        <ThemeSwitcher compact />
        <ThemeSwitcher />
        <ThemeSwitcher disabled />
      </>,
    );
    const groups = Array.from(container.querySelectorAll('[role="radiogroup"]')).map((group) =>
      Array.from(group.querySelectorAll<HTMLButtonElement>('[role="radio"]')),
    );
    act(() => groups[0][2].click());
    expect(groups[1].map((radio) => radio.tabIndex)).toEqual([-1, -1, 0]);
    expect(groups[2].every((radio) => radio.disabled && radio.tabIndex === -1)).toBe(true);
    act(() => {
      groups[2][0].click();
      groups[2][2].dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    });
    expect(groups[2][2].getAttribute("aria-checked")).toBe("true");
  });
});

// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

import { AreaChart } from "../src/components/ui/charts/area-chart";
import { BarChart } from "../src/components/ui/charts/bar-chart";
import { BarList } from "../src/components/ui/charts/bar-list";
import { CategoryBar } from "../src/components/ui/charts/category-bar";
import { ComboChart } from "../src/components/ui/charts/combo-chart";
import { DonutChart } from "../src/components/ui/charts/donut-chart";
import { LineChart } from "../src/components/ui/charts/line-chart";
import { ProgressCircle } from "../src/components/ui/charts/progress-circle";
import {
  SparkAreaChart,
  SparkBarChart,
  SparkLineChart,
} from "../src/components/ui/charts/spark-chart";
import { Tracker } from "../src/components/ui/charts/tracker";
import { I18nProvider } from "../src/lib/i18n";

// recharts ResponsiveContainer needs ResizeObserver, which jsdom does not provide.
(globalThis as unknown as { ResizeObserver: unknown }).ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let reactRoot: Root;

function render(element: React.ReactElement) {
  container = document.createElement("div");
  document.body.appendChild(container);
  reactRoot = createRoot(container);
  act(() => reactRoot.render(element));
}

afterEach(() => {
  if (reactRoot) act(() => reactRoot.unmount());
  container?.remove();
  vi.restoreAllMocks();
});

const chartData = [
  { month: "Jan", sales: 42, profit: 12 },
  { month: "Feb", sales: 55, profit: 18 },
  { month: "Mar", sales: 47, profit: 15 },
];

describe("chart legends", () => {
  beforeEach(() => {
    // Give the real Recharts ResponsiveContainer a measurable plot in jsdom.
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(() => new DOMRect(0, 0, 480, 320));
  });

  const series = ["sales", "profit"];
  type FixtureProps = { data: Record<string, string | number>[]; index: string; onValueChange?: () => void; startEndOnly?: boolean };
  const charts = [
    ["Area", (props: FixtureProps, categories = series) => <AreaChart {...props} categories={categories} />],
    ["Bar", (props: FixtureProps, categories = series) => <BarChart {...props} categories={categories} />],
    ["Line", (props: FixtureProps, categories = series) => <LineChart {...props} categories={categories} />],
    ["Combo", (props: FixtureProps, [bar, line] = series) =>
      <ComboChart {...props} barSeries={{ categories: [bar] }} lineSeries={{ categories: [line] }} />],
  ] as const;

  test.each(charts)("%s keeps focus and sends one event for each series toggle", (_, chart) => {
    const onValueChange = vi.fn();
    render(chart({ data: chartData, index: "month", onValueChange }));
    const buttons = container.querySelectorAll<HTMLButtonElement>("li > button");
    expect(Array.from(buttons, button => button.textContent)).toEqual(["sales", "profit"]);
    const [sales, profit] = buttons;
    expect(sales.type).toBe("button");
    expect(sales.getAttribute("aria-pressed")).toBe("false");
    sales.focus();
    act(() => sales.click());
    expect(document.activeElement).toBe(sales);
    expect(sales.getAttribute("aria-pressed")).toBe("true");
    act(() => profit.click());
    expect(sales.getAttribute("aria-pressed")).toBe("false");
    expect(profit.getAttribute("aria-pressed")).toBe("true");
    act(() => profit.click());
    expect(profit.getAttribute("aria-pressed")).toBe("false");
    expect(onValueChange.mock.calls).toEqual([
      [{ eventType: "category", categoryClicked: "sales" }],
      [{ eventType: "category", categoryClicked: "profit" }],
      [null],
    ]);
  });

  test.each(charts)("%s keeps static series labels out of the tab order", (_, chart) => {
    render(chart({ data: chartData, index: "month" }));
    const legend = container.querySelector(".recharts-legend-wrapper")!;
    expect(legend.querySelectorAll("li")).toHaveLength(2);
    expect(legend.querySelector('button, [tabindex="0"]')).toBeNull();
  });

  test.each(charts)("%s clears stale series and point highlights when the category keys change", (name, chart) => {
    const onValueChange = vi.fn();
    const original = () => chart({ data: chartData, index: "month", onValueChange });
    const localized = () => chart({
      data: chartData.map(row => ({ month: row.month, 销售额: row.sales, 利润: row.profit })),
      index: "month",
      onValueChange,
    }, ["销售额", "利润"]);
    function changeKeys() {
      expect(container.querySelector('li button[aria-pressed="true"]')).toBeTruthy();
      const calls = onValueChange.mock.calls.length;
      for (const fixture of [localized, original]) {
        act(() => reactRoot.render(fixture()));
        expect(container.querySelectorAll('li button[aria-pressed="false"]')).toHaveLength(2);
        expect(container.querySelector("li .opacity-40")).toBeNull();
        expect(container.querySelector('rect[opacity="0.3"], path[stroke-opacity="0.3"]')).toBeNull();
      }
      expect(onValueChange).toHaveBeenCalledTimes(calls);
    }

    render(original());
    act(() => container.querySelector<HTMLButtonElement>("li button")!.click());
    changeKeys();
    if (name === "Bar" || name === "Combo") {
      const bar = container.querySelector(".recharts-bar-rectangle rect")!;
      act(() => { bar.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
      changeKeys();
    }
    if (name !== "Bar") {
      const plot = container.querySelector(".recharts-wrapper")!;
      Object.defineProperty(plot, "offsetWidth", { value: 480 });
      act(() => {
        plot.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, clientX: 240, clientY: 160 }));
      });
      const dot = container.querySelector(".recharts-active-dot .cursor-pointer")!;
      act(() => { dot.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
      changeKeys();
    }
  });

  test.each(charts)("%s accepts an empty series with endpoint ticks enabled", (_, chart) => {
    render(chart({ data: [], index: "month", startEndOnly: true }));
    expect(container.querySelector(".recharts-wrapper")).toBeTruthy();
  });

  test("Chinese series names keep distinct gradient references across area charts", () => {
    const props = {
      data: chartData.map(row => ({ month: row.month, 销售额: row.sales, 利润: row.profit })),
      categories: ["销售额", "利润"],
      index: "month",
    };
    render(<><AreaChart {...props} /><SparkAreaChart {...props} /></>);
    const gradients = Array.from(container.querySelectorAll("linearGradient"), node => node.id);
    expect(new Set(gradients).size).toBe(4);
    for (const id of gradients) {
      expect(container.querySelectorAll(`path[fill="url(#${id})"]`)).toHaveLength(1);
    }
  });
});

describe("recharts-based charts render their slot container", () => {
  test("AreaChart exposes data-slot and fixed-height layout", () => {
    render(<AreaChart data={chartData} index="month" categories={["sales"]} />);
    const el = container.querySelector('[data-slot="area-chart"]')!;
    expect(el).toBeInstanceOf(HTMLElement);
    expect(el.className).toContain("h-80");
    expect(el.className).toContain("w-full");
  });

  test("BarChart exposes data-slot and fixed-height layout", () => {
    render(<BarChart data={chartData} index="month" categories={["sales"]} />);
    const el = container.querySelector('[data-slot="bar-chart"]')!;
    expect(el).toBeInstanceOf(HTMLElement);
    expect(el.className).toContain("h-80");
  });

  test("LineChart exposes data-slot and fixed-height layout", () => {
    render(<LineChart data={chartData} index="month" categories={["sales"]} />);
    const el = container.querySelector('[data-slot="line-chart"]')!;
    expect(el).toBeInstanceOf(HTMLElement);
    expect(el.className).toContain("h-80");
  });

  test("ComboChart renders with bar and line series", () => {
    render(
      <ComboChart
        data={chartData}
        index="month"
        barSeries={{ categories: ["sales"] }}
        lineSeries={{ categories: ["profit"] }}
      />,
    );
    const el = container.querySelector('[data-slot="combo-chart"]')!;
    expect(el).toBeInstanceOf(HTMLElement);
    expect(el.className).toContain("h-80");
  });

  test("DonutChart exposes data-slot with category/value mapping", () => {
    render(
      <DonutChart data={[{ name: "A", value: 30 }]} category="name" value="value" />,
    );
    const el = container.querySelector('[data-slot="donut-chart"]')!;
    expect(el).toBeInstanceOf(HTMLElement);
    expect(el.className).toContain("h-40");
  });

  test("spark charts render compact containers", () => {
    render(<SparkAreaChart data={chartData} index="month" categories={["sales"]} />);
    expect(container.querySelector('[data-slot="spark-area-chart"]')).toBeInstanceOf(
      HTMLElement,
    );
    render(<SparkLineChart data={chartData} index="month" categories={["sales"]} />);
    expect(
      container.querySelector('[data-slot="spark-line-chart"]'),
    ).toBeInstanceOf(HTMLElement);
    render(<SparkBarChart data={chartData} index="month" categories={["sales"]} />);
    expect(container.querySelector('[data-slot="spark-bar-chart"]')).toBeInstanceOf(
      HTMLElement,
    );
  });
});

describe("non-recharts micro visualizations", () => {
  test.each([-5, NaN, Infinity, -Infinity])("rejects %s without drawing misleading bars", value => {
    const valueFormatter = vi.fn(String);
    render(
      <>
        <BarList data={[{ name: "First", value: 10 }, { name: "Second", value }]} valueFormatter={valueFormatter} />
        <CategoryBar values={[10, value]} marker={{ value: 7 }} />
      </>,
    );
    for (const chart of container.children) {
      expect(chart.textContent).toBe("Values must be finite and non-negative");
      expect(chart.querySelector("[style]")).toBeNull();
      expect(chart.hasAttribute("aria-valuenow")).toBe(false);
    }
    expect(valueFormatter).not.toHaveBeenCalled();
  });

  test("empty charts and zero distributions have distinct localized states", () => {
    render(
      <I18nProvider locale="zh-CN">
        <BarList data={[]} />
        <CategoryBar values={[]} marker={{ value: 78 }} />
        <CategoryBar values={[0, 0, 0]} marker={{ value: 78 }} />
      </I18nProvider>,
    );
    expect(Array.from(container.children, chart => chart.textContent)).toEqual(["暂无数据", "暂无数据", "合计为零"]);
    expect(container.querySelector("[aria-valuenow], [style]")).toBeNull();
  });

  test("BarList keeps zero rows readable and reuses the same units when sorting and formatting", () => {
    const data = [{ name: "First", value: 0 }, { name: "Second", value: 0 }];
    const onValueChange = vi.fn();
    const widths = () => Array.from(container.querySelectorAll<HTMLElement>("[style]"), bar => bar.style.width);
    render(<BarList data={data} />);
    expect(widths()).toEqual(["0%", "0%"]);
    const updated = [{ name: "First", value: 0.5 }, { name: "Second", value: 2 }];
    act(() => reactRoot.render(
      <BarList data={updated} valueFormatter={value => `${value} kg`} onValueChange={onValueChange} />,
    ));
    expect(widths()).toEqual(["100%", "25%"]);
    expect(container.textContent).toContain("0.5 kg");
    const firstRow = container.querySelector("button")!;
    expect(firstRow.type).toBe("button");
    expect(document.getElementById(firstRow.getAttribute("aria-describedby")!)?.textContent).toBe("2 kg");
    act(() => firstRow.click());
    expect(onValueChange).toHaveBeenCalledWith(updated[1]);
    expect(updated[0].name).toBe("First");
  });

  test("BarList lets a user follow a link independently of selecting its row", () => {
    const onValueChange = vi.fn();
    const item = { name: "Sales", value: 10, href: "#sales" };
    render(<BarList data={[item]} onValueChange={onValueChange} />);
    const link = container.querySelector("a")!;
    const button = container.querySelector("button")!;
    expect(button.contains(link)).toBe(false);
    expect(button.getAttribute("aria-describedby")).toBe(link.getAttribute("aria-describedby"));
    link.addEventListener("click", event => event.preventDefault());
    act(() => link.click());
    expect(onValueChange).not.toHaveBeenCalled();
    act(() => button.click());
    expect(onValueChange).toHaveBeenCalledWith(item);
  });

  test("CategoryBar describes separate Chinese values and keeps a small non-zero total visible", () => {
    render(
      <I18nProvider locale="zh-CN">
        <CategoryBar values={[0.01, 0.02]} />
      </I18nProvider>,
    );
    const distribution = container.querySelector('[role="img"]')!;
    expect(distribution.getAttribute("aria-description")).toMatch(/0\.01\D+0\.02/);
    expect(distribution.textContent).toContain("0.03");
    expect(distribution.hasAttribute("aria-valuenow")).toBe(false);
  });

  test.each([
    [1.5, 1.5, "75%"],
    [-1, 0, "0%"],
    [3, 2, "100%"],
  ])("CategoryBar clamps marker %s to the same visual and accessible range", (value, now, left) => {
    render(<CategoryBar values={[0, 0.5, 1.5]} marker={{ value }} showLabels={false} />);
    const bar = container.querySelector('[role="meter"]')!;
    expect(bar.getAttribute("aria-valuemin")).toBe("0");
    expect(bar.getAttribute("aria-valuemax")).toBe("2");
    expect(bar.getAttribute("aria-valuenow")).toBe(String(now));
    expect(bar.querySelector<HTMLElement>('[style*="left"]')!.style.left).toBe(left);
    expect(Array.from(bar.querySelectorAll<HTMLElement>('[style*="width"]'), item => item.style.width))
      .toEqual(["0%", "25%", "75%"]);
  });

  test.each([NaN, Infinity, -Infinity])("CategoryBar omits a non-finite marker %s", value => {
    render(<CategoryBar values={[2, 3]} marker={{ value }} />);
    expect(container.querySelector('[role="meter"], [aria-valuenow], [style*="left"]')).toBeNull();
    expect(container.textContent).toContain("5");
  });

  test("CategoryBar rejects a total too large to represent", () => {
    render(<CategoryBar values={[Number.MAX_VALUE, Number.MAX_VALUE]} />);
    expect(container.textContent).toBe("Values must be finite and non-negative");
    expect(container.querySelector("[style]")).toBeNull();
  });

  test("BarList renders entries with names and formatted values", () => {
    render(
      <BarList
        data={[
          { name: "Twitter", value: 456 },
          { name: "GitHub", value: 352 },
          { name: "Figma", value: 148 },
        ]}
      />,
    );
    expect(container.textContent).toContain("Twitter");
    expect(container.textContent).toContain("456");
    expect(container.textContent).toContain("GitHub");
    expect(container.textContent).toContain("Figma");
  });

  test("Tracker renders one block per data entry", () => {
    render(
      <Tracker
        data={[
          { color: "emerald", tooltip: "Success" },
          { color: "amber", tooltip: "Warning" },
          { color: "rose", tooltip: "Failure" },
        ]}
      />,
    );
    expect(container.querySelector('[data-slot="tracker"]')).toBeInstanceOf(
      HTMLElement,
    );
    expect(
      container.querySelectorAll('[data-slot="tracker"] > div'),
    ).toHaveLength(3);
  });

  test("ProgressCircle renders an svg and value label", () => {
    render(
      <ProgressCircle value={75} max={100} radius={40} strokeWidth={6}>
        <span>75%</span>
      </ProgressCircle>,
    );
    expect(container.querySelector("svg")).toBeInstanceOf(SVGSVGElement);
    expect(container.textContent).toContain("75%");
  });

  test.each([
    [0, 0, 0, 100],
    [130, 100, 100, 100],
    [0.03, 0.04, 0.03, 0.04],
    [150, 100, 100, 100],
    [-4, 12, 0, 12],
    [30, 0, 30, 100],
    [NaN, Infinity, 0, 100],
    [Infinity, NaN, 0, 100],
    [-Infinity, -1, 0, 100],
    [50, -Infinity, 50, 100],
  ])("ProgressCircle synchronizes the SVG and accessible range for %s / %s", (value, max, now, limit) => {
    render(<ProgressCircle value={value} max={max} />);
    const bar = container.querySelector('[role="progressbar"]')!;
    expect(bar.getAttribute("aria-valuemax")).toBe(String(limit));
    expect(bar.getAttribute("aria-valuenow")).toBe(String(now));
    expect(bar.getAttribute("data-max")).toBe(String(limit));
    expect(bar.getAttribute("data-value")).toBe(String(now));
    const ring = bar.querySelectorAll("circle")[1];
    const full = 2 * Math.PI * Number(ring.getAttribute("r"));
    expect(Number(ring.getAttribute("stroke-dashoffset"))).toBeCloseTo(full * (1 - now / limit));
  });

  test("ProgressCircle settles color and value changes without a linear curve", () => {
    render(<ProgressCircle value={25} radius={40} strokeWidth={6} />);
    const circles = container.querySelectorAll("circle");
    expect(circles).toHaveLength(2);
    for (const circle of circles) {
      expect(circle.getAttribute("class")).toContain("ease-snap");
      expect(circle.getAttribute("class")).not.toContain("ease-linear");
    }
    const initialOffset = Number(circles[1].getAttribute("stroke-dashoffset"));

    act(() => reactRoot.render(<ProgressCircle value={75} radius={40} strokeWidth={6} />));
    expect(Number(circles[1].getAttribute("stroke-dashoffset"))).toBeCloseTo(initialOffset / 3);
    expect(circles[1].getAttribute("class")).toContain("transition-all");

    act(() => reactRoot.render(<ProgressCircle value={75} radius={40} strokeWidth={6} showAnimation={false} />));
    expect(circles[1].getAttribute("class")).not.toContain("transition-all");
    expect(circles[1].getAttribute("class")).toContain("ease-snap");
  });

  test("CategoryBar renders segments with cumulative value labels", () => {
    render(<CategoryBar values={[30, 30, 40]} />);
    expect(container.textContent).toContain("30");
    expect(container.textContent).toContain("60");
    expect(container.textContent).toContain("100");
  });
});

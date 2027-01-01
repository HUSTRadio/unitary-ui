# Area Chart

> Route: `/charts/area-chart`

Show trends over time with filled areas, stacking, percentage mode, and custom tooltips.

[Back to Charts](#/charts)

# Area Chart

area-chart

Show trends over time with filled areas, stacking, percentage mode, and custom tooltips.

## When to use

- Showing one or more series over time where the fill reinforces magnitude.
- Communicating totals (stacked) or shares (percent) instead of single-series values.

## When not to use

- Clean trend comparison only — use LineChart.
- Comparing across categories — use BarChart.

## Examples

### Default area

Two gradient-filled series with a shared currency formatter.

### Stacked areas

type="stacked" shows channel composition of total visits.

### Custom tooltip

Use customTooltip to show the total number of online and in-store orders.

### Chart card pattern

The card header carries the title and range filter while the chart renders a total card via customTooltip.

## Accessibility

- With onValueChange set, Tab to a legend button and press Enter or Space to select a series. The selected label is underlined and its button has aria-pressed set to true. Press Enter or Space again to clear the selection. In a scrolling legend, use the left and right arrow keys to move between series.
- Use valueFormatter to include units in axis labels and tooltips.

## Controlled behavior

Not applicable: The chart manages highlighting internally. onValueChange reports the selected item or null when the user clears the selection.

## Responsive behavior

- Width adapts to the parent via ResponsiveContainer; example containers need an explicit height (default h-80).

## Theme behavior

- Axes, grid, and tooltip card use semantic tokens for automatic light/dark adaptation; series colors come from the fixed 9-color palette.
- Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it.

## Live Demo

1.  Sales
2.  Payments

```tsx
import { useI18n, AreaChart } from "@hustradio/unitary-ui";

const sample = [
  [2890, 2453],
  [2756, 2381],
  [3322, 3052],
  [3410, 3270],
  [3870, 3621],
  [4012, 3925],
];

export function AreaChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["销售额", "付款额"] : ["Sales", "Payments"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <AreaChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={
        new Intl.NumberFormat(locale, {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format
      }
    />
  );
}
```

## Stacked

1.  Desktop
2.  Mobile
3.  Embedded

```tsx
import { useI18n, AreaChart } from "@hustradio/unitary-ui";

const sample = [
  [1243, 954, 312],
  [1101, 1001, 367],
  [1452, 1213, 420],
  [1390, 1345, 452],
  [1612, 1490, 511],
  [1705, 1621, 598],
];

export function AreaChartStacked5E4F2A9BExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["桌面端", "移动端", "嵌入式"] : ["Desktop", "Mobile", "Embedded"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
    [categories[2]]: row[2],
  }));
  return (
    <AreaChart
      className="h-72"
      data={chartData}
      index="month"
      categories={categories}
      type="stacked"
      valueFormatter={new Intl.NumberFormat(locale).format}
    />
  );
}
```

## Custom Tooltip

1.  Online orders
2.  In-store orders

```tsx
import {
  useI18n,
  AreaChart,
  type AreaChartTooltipProps as TooltipProps,
} from "@hustradio/unitary-ui";

const sample = [
  [2890, 2453],
  [2756, 2381],
  [3322, 3052],
  [3410, 3270],
  [3870, 3621],
  [4012, 3925],
];

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload || payload.length === 0) return null;
  const total = payload.reduce((sum, item) => sum + (item.value ?? 0), 0);
  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-14 shadow-(--material-shadow-base)">
      <p className="font-medium text-foreground">{label}</p>
      <p className="mt-1 text-muted-foreground tabular-nums">
        {locale === "zh-CN" ? "合计" : "Total"}{" "}
        <span className="font-medium text-foreground">{total.toLocaleString(locale)}</span>
      </p>
    </div>
  );
}

export function AreaChartCustomTooltip8C1D4E7FExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["线上订单", "门店订单"] : ["Online orders", "In-store orders"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <AreaChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={new Intl.NumberFormat(locale).format}
      customTooltip={CustomTooltip}
    />
  );
}
```

## Chart card

### Sessions by device

Mar to Aug 2025

1.  Desktop
2.  Mobile

```tsx
import * as React from "react";

import {
  useI18n,
  AreaChart,
  type AreaChartTooltipProps as TooltipProps,
} from "@hustradio/unitary-ui";
import { getColorClassName } from "@hustradio/unitary-ui";
import { Button } from "@hustradio/unitary-ui";
import { cn } from "@hustradio/unitary-ui";

/**
 * 图表卡模式：卡片头部承载标题与区间筛选，图表用 customTooltip 输出合计卡片。
 * 数据与筛选逻辑都在示例内，组件本身保持展示型契约。
 */

const SERIES = [
  { month: "Jan", desktop: 1860, mobile: 1240 },
  { month: "Feb", desktop: 2010, mobile: 1390 },
  { month: "Mar", desktop: 2240, mobile: 1610 },
  { month: "Apr", desktop: 2120, mobile: 1740 },
  { month: "May", desktop: 2480, mobile: 1980 },
  { month: "Jun", desktop: 2690, mobile: 2210 },
  { month: "Jul", desktop: 2810, mobile: 2350 },
  { month: "Aug", desktop: 3040, mobile: 2520 },
];

/** 合计提示卡：把两条系列汇总成一个总量 + 明细行。 */
function TotalTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload?.length) return null;
  const total = payload.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-13 shadow-[var(--material-shadow-menu)]">
      <p className="font-medium text-foreground">{label}</p>
      <p className="mt-1 text-muted-foreground">
        {locale === "zh-CN" ? "会话数" : "Sessions"}{" "}
        <span className="ml-2 font-medium tabular-nums text-foreground">
          {total.toLocaleString(locale)}
        </span>
      </p>
      <ul className="mt-1 space-y-0.5">
        {payload.map((item) => (
          <li key={item.category} className="flex flex-wrap items-center gap-2">
            <span
              aria-hidden
              className={cn("size-2 shrink-0 rounded-full", getColorClassName(item.color, "bg"))}
            />
            <span className="text-muted-foreground">{item.category}</span>
            <span className="ml-auto tabular-nums text-foreground">
              {item.value.toLocaleString(locale)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AreaChartChartCardE6B2D9F1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const [months, setMonths] = React.useState(6);
  const categories = zh ? ["桌面端", "移动端"] : ["Desktop", "Mobile"];
  const data = SERIES.map(({ month, desktop, mobile }, index) => ({
    month: zh ? `${index + 1}月` : month,
    [categories[0]]: desktop,
    [categories[1]]: mobile,
  })).slice(-months);
  const period = zh
    ? `2025 年 ${data[0].month}至${data.at(-1)!.month}`
    : `${data[0].month} to ${data.at(-1)!.month} 2025`;

  return (
    <article className="rounded-lg border border-border bg-background-100">
      <header className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-label-16 font-medium text-foreground">
            {zh ? "各类设备的会话数" : "Sessions by device"}
          </h3>
          <p className="mt-0.5 text-copy-13 text-muted-foreground">{period}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {[3, 6, SERIES.length].map((count) => (
            <Button
              key={count}
              typeName="button"
              size="small"
              type={count === months ? "secondary" : "tertiary"}
              aria-pressed={count === months}
              onClick={() => setMonths(count)}
            >
              {zh ? `${count} 个月` : `${count} months`}
            </Button>
          ))}
        </div>
      </header>
      <div className="p-4">
        <AreaChart
          key={months}
          data={data}
          index="month"
          categories={categories}
          colors={["blue", "violet"]}
          valueFormatter={new Intl.NumberFormat(locale).format}
          customTooltip={TotalTooltip}
          className="h-72"
        />
      </div>
    </article>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { AreaChart } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.HTMLAttributes<HTMLDivElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Data records; one point per index value.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Field used for the x axis.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">categories</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Series field names rendered as stacked areas.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">colors</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColorsKeys[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Series palette order.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColors</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">type</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default" | "stacked" | "percent"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Series composition mode.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">fill</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"gradient" | "solid" | "none"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Area fill treatment.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"gradient"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Formats axis and tooltip values.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: AreaChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Reports dot / legend interactions.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Replaces the built-in tooltip card.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use AreaChart for trend composition over time; switch to type="stacked" or "percent" when totals or shares matter more than individual series.
- Keep ResponsiveContainer height explicit (default h-80) so the chart never collapses to zero height.
- Provide valueFormatter for unit or currency rendering so axes and tooltips stay consistent.

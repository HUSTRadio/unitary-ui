# Combo Chart

> Route: `/charts/combo-chart`

Combine bars and lines in one chart, with optional dual axes for different units.

[Back to Charts](#/charts)

# Combo Chart

combo-chart

Combine bars and lines in one chart, with optional dual axes for different units.

## When to use

- Two related metrics sharing a category axis (e.g. revenue and margin).
- Enabling enableBiaxial when the series ranges are incomparable.

## When not to use

- More than two main metrics — split into multiple charts or chart cards.
- A single shape suffices — use BarChart / LineChart directly.

## Examples

### Default combo

Bars (revenue) plus a line (costs) on a shared axis.

### Biaxial

enableBiaxial puts currency and percent side by side.

## Accessibility

- With onValueChange set, Tab to a legend button and press Enter or Space to select a series. The selected label is underlined and its button has aria-pressed set to true. Press Enter or Space again to clear the selection. In a scrolling legend, use the left and right arrow keys to move between series.
- Squares represent bars in the legend. Short lines represent line series.

## Controlled behavior

Not applicable: The chart manages highlighting internally. onValueChange reports the selected item or null when the user clears the selection.

## Responsive behavior

- Width adapts; with biaxial mode the right axis reserves space on narrow screens.

## Theme behavior

- Grid, axes, and tooltip card use semantic tokens.
- Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it.

## Live Demo

1.  Revenue
2.  Operating costs

```tsx
import { useI18n, ComboChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 2205],
  [4305, 2310],
  [5230, 2144],
  [5490, 2360],
  [6102, 2278],
  [6204, 2465],
];

export function ComboChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["营收", "运营成本"] : ["Revenue", "Operating costs"];
  const currency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <ComboChart
      data={chartData}
      index="month"
      barSeries={{
        categories: [categories[0]],
        colors: ["blue"],
        valueFormatter: currency.format,
      }}
      lineSeries={{
        categories: [categories[1]],
        colors: ["amber"],
        valueFormatter: currency.format,
      }}
    />
  );
}
```

## Biaxial

1.  Revenue
2.  Margin

```tsx
import { useI18n, ComboChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 0.18],
  [4305, 0.16],
  [5230, 0.21],
  [5490, 0.24],
  [6102, 0.26],
  [6204, 0.25],
];

export function ComboChartBiaxial2A9F5C3EExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["营收", "利润率"] : ["Revenue", "Margin"];
  const currency = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <ComboChart
      data={chartData}
      index="month"
      enableBiaxial
      barSeries={{
        categories: [categories[0]],
        colors: ["blue"],
        valueFormatter: currency.format,
      }}
      lineSeries={{
        categories: [categories[1]],
        colors: ["emerald"],
        valueFormatter: new Intl.NumberFormat(locale, { style: "percent" }).format,
      }}
    />
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { ComboChart } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.HTMLAttributes<HTMLDivElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Data records; one point per index value.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Field used for the category axis.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">barSeries</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ChartSeries &amp; { type?: "default" | "stacked" }</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Bar series config (categories, colors, valueFormatter, axis).</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">lineSeries</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ChartSeries &amp; { connectNulls?: boolean }</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Line series config.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">enableBiaxial</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Renders the line series on a second y axis.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: ComboChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Reports bar / dot / legend interactions.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Replaces the built-in tooltip card.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use ComboChart when two related metrics (e.g. revenue and margin) share the same category axis.
- Enable enableBiaxial when the two series have incompatible value ranges.
- Give both series explicit colors so the legend and tooltip stay distinguishable.

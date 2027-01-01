# Line Chart

> Route: `/charts/line-chart`

Compare continuous trends with lines, axis labels, and custom tooltips.

[Back to Charts](#/charts)

# Line Chart

line-chart

Compare continuous trends with lines, axis labels, and custom tooltips.

## When to use

- Continuous trends where area fills would add visual noise.
- Annotating axis semantics via xAxisLabel / yAxisLabel.

## When not to use

- Emphasizing composition or totals — use the area chart.
- Category comparison — use the bar chart.

## Examples

### Default lines

Compare monthly rainfall in two cities, measured in millimeters.

### Custom tooltip

customTooltip renders a custom value card.

## Accessibility

- With onValueChange set, Tab to a legend button and press Enter or Space to select a series. The selected label is underlined and its button has aria-pressed set to true. Press Enter or Space again to clear the selection. In a scrolling legend, use the left and right arrow keys to move between series.
- Use valueFormatter to include units in axis labels and tooltips.

## Controlled behavior

Not applicable: The chart manages highlighting internally. onValueChange reports the selected item or null when the user clears the selection.

## Responsive behavior

- Width adapts to the parent; the container needs an explicit height.

## Theme behavior

- Axes, grid, and tooltip card use semantic tokens.
- Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it.

## Live Demo

1.  City A
2.  City B

```tsx
import { useI18n, LineChart } from "@hustradio/unitary-ui";

const sample = [
  [4.5, 68],
  [5.2, 61],
  [9.1, 72],
  [13.4, 88],
  [17.8, 95],
  [21.9, 82],
];

export function LineChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["甲市", "乙市"] : ["City A", "City B"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <LineChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={(value) => `${value.toLocaleString(locale, { minimumFractionDigits: 1 })} mm`}
      xAxisLabel={zh ? "月份" : "Month"}
      yAxisLabel={zh ? "降水量" : "Rainfall"}
    />
  );
}
```

## Custom Tooltip

1.  City A
2.  City B

```tsx
import {
  cn,
  getColorClassName,
  useI18n,
  LineChart,
  type LineChartTooltipProps as TooltipProps,
} from "@hustradio/unitary-ui";

const sample = [
  [4.5, 68],
  [5.2, 61],
  [9.1, 72],
  [13.4, 88],
  [17.8, 95],
  [21.9, 82],
];

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-14 shadow-(--material-shadow-base)">
      <p className="font-medium text-foreground">{label}</p>
      {payload.map((item) => (
        <p key={item.category} className="mt-1 flex items-center gap-2 text-muted-foreground">
          <span
            className={cn("size-2 rounded-xs", getColorClassName(item.color, "bg"))}
            aria-hidden="true"
          />
          {item.category}:{" "}
          <span className="font-medium text-foreground tabular-nums">
            {item.value?.toLocaleString(locale, { minimumFractionDigits: 1 })} mm
          </span>
        </p>
      ))}
    </div>
  );
}

export function LineChartCustomTooltip4D7B2E8AExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["甲市", "乙市"] : ["City A", "City B"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <LineChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={(value) => `${value.toLocaleString(locale)} mm`}
      customTooltip={CustomTooltip}
    />
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { LineChart } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.HTMLAttributes<HTMLDivElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Data records; one point per index value.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Field used for the x axis.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">categories</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Series field names rendered as lines.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">connectNulls</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Bridges missing values in a series.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">xAxisLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Optional x axis title.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">yAxisLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Optional y axis title.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Formats axis and tooltip values.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: LineChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Reports dot / legend interactions.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Replaces the built-in tooltip card.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use LineChart for continuous trends where the area fill of AreaChart would add visual noise.
- Add xAxisLabel / yAxisLabel when the data dimensions are not self-evident from the index values.
- Prefer 2-4 series; beyond that, consider small multiples or a table instead.

# Bar Chart

> Route: `/charts/bar-chart`

Compare values across categories with bars, stacking, percentage mode, and horizontal bars.

[Back to Charts](#/charts)

# Bar Chart

bar-chart

Compare values across categories with bars, stacking, percentage mode, and horizontal bars.

## When to use

- Comparing discrete values across categories.
- Showing share (percent) or composition (stacked).
- Using the vertical layout when category labels are long.

## When not to use

- Continuous time trends — use area or line charts.
- Two or three share segments in tight space — use CategoryBar.

## Examples

### Default bars

Grouped two-series chart with a currency formatter.

### Stacked bars

type="stacked" shows platform composition.

### Vertical layout

layout="vertical" fits long category labels.

## Accessibility

- With onValueChange set, Tab to a legend button and press Enter or Space to select a series. The selected label is underlined and its button has aria-pressed set to true. Press Enter or Space again to clear the selection. In a scrolling legend, use the left and right arrow keys to move between series.
- Legend buttons select whole series. Include a data table alongside the chart when readers need individual bar values.

## Controlled behavior

Not applicable: The chart manages highlighting internally. onValueChange reports the selected item or null when the user clears the selection.

## Responsive behavior

- Width adapts to the container; reduce categories or enable startEndOnly when crowded.

## Theme behavior

- Grid, axes, and tooltip card use semantic tokens for both themes.
- Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it.

## Live Demo

1.  Sales
2.  Profit

```tsx
import { useI18n, BarChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 2605],
  [4305, 2410],
  [5230, 3215],
  [5490, 3460],
  [6102, 3922],
  [6204, 4015],
];

export function BarChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["销售额", "利润"] : ["Sales", "Profit"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0],
    [categories[1]]: row[1],
  }));
  return (
    <BarChart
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
import { useI18n, BarChart } from "@hustradio/unitary-ui";

const sample = [
  [1243, 954, 312],
  [1101, 1001, 367],
  [1452, 1213, 420],
  [1390, 1345, 452],
  [1612, 1490, 511],
  [1705, 1621, 598],
];

export function BarChartStacked6B2E8D3AExample() {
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
    <BarChart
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

## Vertical

1.  Visits

```tsx
import { useI18n, BarChart } from "@hustradio/unitary-ui";

const verticalData = [
  { browser: "Chrome", visits: 4245 },
  { browser: "Safari", visits: 2100 },
  { browser: "Firefox", visits: 1301 },
  { browser: "Edge", visits: 876 },
];

export function BarChartVertical9F0A3C5EExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <BarChart
      className="h-64"
      data={verticalData.map(({ browser, visits }) => ({
        browser,
        [zh ? "访问量" : "Visits"]: visits,
      }))}
      index="browser"
      categories={[zh ? "访问量" : "Visits"]}
      layout="vertical"
      valueFormatter={new Intl.NumberFormat(locale).format}
    />
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { BarChart } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.HTMLAttributes<HTMLDivElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">Record&lt;string, any&gt;[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Data records; one point per index value.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">index</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Field used for the category axis.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">categories</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Series field names rendered as bars.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">type</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default" | "stacked" | "percent"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Bar composition mode.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">layout</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"horizontal" | "vertical"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Bar orientation.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"horizontal"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">colors</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColorsKeys[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Series palette order.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColors</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Formats axis and tooltip values.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: BarChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Reports bar / legend interactions.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Replaces the built-in tooltip card.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use BarChart for comparisons across categories; use layout="vertical" when category labels are long.
- Limit the number of categories per series so bars remain readable on narrow containers.
- Use type="percent" to communicate share-of-total instead of absolute values.

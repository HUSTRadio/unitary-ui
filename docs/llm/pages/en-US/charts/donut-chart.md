# Donut Chart

> Route: `/charts/donut-chart`

Show proportions as a donut or pie; the donut center can display a main metric.

[Back to Charts](#/charts)

# Donut Chart

donut-chart

Show proportions as a donut or pie; the donut center can display a main metric.

## When to use

- Share-of-total structures with five or fewer slices.
- A center metric readable without hovering.

## When not to use

- Precise value comparison — bars or a bar list read faster.
- Many slices — bucket into "Other" or switch to BarList.

## Examples

### Default donut

Four-city visitor share with a center total.

### Pie

variant="pie" removes the center hole.

## Accessibility

- Tooltips show slice values. The chart has no built-in legend. List the names and values alongside it for keyboard and screen reader users.

## Controlled behavior

Not applicable: Display-only component.

## Responsive behavior

- Fixed h-40 w-40 square container; mind spacing in horizontal layouts.

## Theme behavior

- The tooltip card uses semantic tokens. Slice colors come from the fixed palette.

## Live Demo

- New York95,574
- London53,925
- Toronto40,751
- Paris32,457

```tsx
import { cn, DonutChart, getColorClassName, useI18n } from "@hustradio/unitary-ui";

const cities = [
  { name: "New York", nameZh: "纽约", value: 95574 },
  { name: "London", nameZh: "伦敦", value: 53925 },
  { name: "Toronto", nameZh: "多伦多", value: 40751 },
  { name: "Paris", nameZh: "巴黎", value: 32457 },
];

export function DonutChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const cityData = cities.map(({ name, nameZh, value }) => ({
    name: zh ? nameZh : name,
    value,
  }));
  const colors = ["blue", "cyan", "violet", "amber"] as const;
  const number = new Intl.NumberFormat(locale);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <DonutChart
        showLabel
        data={cityData}
        category="name"
        value="value"
        colors={[...colors]}
        valueFormatter={number.format}
      />
      <ul className="space-y-1 text-copy-13" aria-label={zh ? "各城市访客数" : "Visitors by city"}>
        {cityData.map(({ name, value }, i) => (
          <li key={name} className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn("size-2 rounded-full", getColorClassName(colors[i], "bg"))}
            />
            {name}
            <span className="ml-auto tabular-nums">{number.format(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## Pie

- New York95,574
- London53,925
- Toronto40,751
- Paris32,457

```tsx
import { cn, DonutChart, getColorClassName, useI18n } from "@hustradio/unitary-ui";

const cities = [
  { name: "New York", nameZh: "纽约", value: 95574 },
  { name: "London", nameZh: "伦敦", value: 53925 },
  { name: "Toronto", nameZh: "多伦多", value: 40751 },
  { name: "Paris", nameZh: "巴黎", value: 32457 },
];

export function DonutChartPie7E3C1B6DExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const cityData = cities.map(({ name, nameZh, value }) => ({
    name: zh ? nameZh : name,
    value,
  }));
  const colors = ["blue", "cyan", "violet", "amber"] as const;
  const number = new Intl.NumberFormat(locale);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <DonutChart
        variant="pie"
        data={cityData}
        category="name"
        value="value"
        colors={[...colors]}
        valueFormatter={number.format}
      />
      <ul className="space-y-1 text-copy-13" aria-label={zh ? "各城市访客数" : "Visitors by city"}>
        {cityData.map(({ name, value }, i) => (
          <li key={name} className="flex items-center gap-2">
            <span
              aria-hidden
              className={cn("size-2 rounded-full", getColorClassName(colors[i], "bg"))}
            />
            {name}
            <span className="ml-auto tabular-nums">{number.format(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { DonutChart } from "@hustradio/unitary-ui";
```

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">any[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Data records; one slice per record.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">category</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Field used for slice labels.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">value</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Field used for slice sizes.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">variant</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"donut" | "pie"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Ring or full pie rendering.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"donut"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Formats tooltip values.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: DonutChartEventProps) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Receives the selected slice or null when the user clears the selection.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">showLabel</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Displays the formatted total in the center of a donut.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">label</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Replaces the total when showLabel is enabled.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">customTooltip</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ComponentType&lt;TooltipProps&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Replaces the built-in tooltip card.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use DonutChart with five or fewer slices; move the rest into an "Other" bucket.
- Enable showLabel to display the total in the center. Set label to replace it with custom text.
- Use variant="pie" only when the center metric is not needed.

# Category Bar

> Route: `/charts/category-bar`

Show proportions in a segmented bar, with optional threshold markers and tooltips.

[Back to Charts](#/charts)

# Category Bar

category-bar

Show proportions in a segmented bar, with optional threshold markers and tooltips.

## When to use

- Compare proportions in a small space, such as a card.
- Set marker to indicate a target or threshold.

## When not to use

- Use BarList for exact values or rankings.
- Use a donut chart for slices or a central value.

## Examples

### Default category bar

Three segments plus a target marker.

## Accessibility

- Use finite, non-negative values with a finite total. An empty array shows “No data”. An all-zero array shows “Total is zero”. Both states omit the segments and marker.
- Labels show cumulative values. A finite marker uses the meter role. Its position and accessible value stay between 0 and the total. Hover to read marker.tooltip. A non-finite marker is hidden.

## Controlled behavior

Not applicable: Static display component.

## Responsive behavior

- Width adapts to the parent container.

## Theme behavior

- Segments use palette colors, and labels use semantic text tokens.

## Live Demo

0

62

80

100

```tsx
import { useI18n, CategoryBar } from "@hustradio/unitary-ui";

export function CategoryBarDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <CategoryBar
      values={[62, 18, 20]}
      colors={["blue", "cyan", "gray"]}
      marker={{ value: 78, tooltip: zh ? "目标 78%" : "Target 78%" }}
    />
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { CategoryBar } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.HTMLAttributes<HTMLDivElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">values</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Finite, non-negative values with a finite total. Each width represents its share of the total.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">colors</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColorsKeys[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Colors in segment order.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">AvailableChartColors</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">marker</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">{ value: number; tooltip?: string; showAnimation?: boolean }</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Clamps the marker to the range from 0 to the total. Hides it for a non-finite value or zero total.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">showLabels</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shows cumulative value labels.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">true</td></tr></tbody></table>

## Best Practices

- Use CategoryBar to compare proportions in a small space.
- Use the same unit for all values. Each segment takes up its share of the total width.
- Limit the bar to 3 to 5 segments so readers can tell them apart.

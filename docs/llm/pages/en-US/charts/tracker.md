# Tracker

> Route: `/charts/tracker`

Show event history, such as uptime or build results, as a sequence of status blocks.

[Back to Charts](#/charts)

# Tracker

tracker

Show event history, such as uptime or build results, as a sequence of status blocks.

## When to use

- Show individual events such as uptime checks or build results.
- Summarize changes in status on a compact timeline.

## When not to use

- Use an area or line chart for continuous metrics.
- Use a table to show exact values.

## Examples

### Default tracker

A 29-day sequence of status blocks.

## Accessibility

- Include the day and status in each tooltip. List incidents next to the chart for keyboard and screen reader users.

## Controlled behavior

Not applicable: Static display component.

## Responsive behavior

- Choose a block count that fits the available width. For longer histories, let the surrounding container scroll horizontally.

## Theme behavior

- Use semantic color tokens for status blocks and a muted color for empty slots.

## Live Demo

Day 6, outage · Day 7, slow response · Day 19, outage. All other days were operational.

```tsx
import { useI18n, Tracker } from "@hustradio/unitary-ui";

export function TrackerDefault37A8EEC1Example() {
  const zh = useI18n().locale === "zh-CN";
  const data = Array.from({ length: 29 }, (_, index) => {
    const day = index + 1;
    const down = day === 6 || day === 19;
    const slow = day === 7;
    const status = zh
      ? down
        ? "中断"
        : slow
          ? "响应慢"
          : "正常"
      : down
        ? "outage"
        : slow
          ? "slow response"
          : "operational";
    return {
      color: down ? "bg-danger" : slow ? "bg-warning" : "bg-success",
      tooltip: zh ? `第 ${day} 天，${status}` : `Day ${day}, ${status}`,
    };
  });
  const incidents = data.filter((day) => day.color !== "bg-success");
  return (
    <figure className="w-full">
      <Tracker data={data} />
      <figcaption className="mt-2 text-copy-13 text-muted-foreground">
        {incidents.map((day) => day.tooltip).join(" · ")}
        {zh ? "。其余日期正常。" : ". All other days were operational."}
      </figcaption>
    </figure>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { Tracker } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.HTMLAttributes<HTMLDivElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">TrackerBlockProps[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Status blocks in order. Pass a background class in color and a text description in tooltip.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">defaultBackgroundColor</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Background class for blocks without a color.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"bg-gray-400"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">hoverEffect</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Dims a block on hover.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use Tracker for individual events such as uptime checks and CI runs. Choose a chart for continuous metrics.
- Describe each status in a tooltip so readers can interpret the blocks without relying on color.
- Choose a block count that fits the container. For longer histories, let the surrounding container scroll horizontally.

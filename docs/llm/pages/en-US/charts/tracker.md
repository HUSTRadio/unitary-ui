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

- Describe each status in a tooltip so users can interpret the blocks without relying on color.

## Controlled behavior

Not applicable: Static display component.

## Responsive behavior

- Choose a block count that fits the available width. For longer histories, let the surrounding container scroll horizontally.

## Theme behavior

- Use semantic color tokens for status blocks and a muted color for empty slots.

## Live Demo

```tsx
import { Tracker } from "@hustradio/unitary-ui";

function createRandomData(days: number) {
  const colors = ["emerald", "amber", "rose"] as const;
  return Array.from({ length: days }, (_, index) => ({
    color: colors[index % 7 === 6 ? (index % 11 === 6 ? 1 : 0) : index % 13 === 5 ? 2 : 0],
    tooltip: `Day ${index + 1}`,
  }));
}

export function TrackerDefault37A8EEC1Example() {
  return <Tracker data={createRandomData(29)} />;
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

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">TrackerBlockProps[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Status blocks rendered left to right.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">defaultBackgroundColor</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Background class for blocks without a color.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"bg-gray-400"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">hoverEffect</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Dims a block on hover.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use Tracker for individual events such as uptime checks and CI runs. Choose a chart for continuous metrics.
- Describe each status in a tooltip so readers can interpret the blocks without relying on color.
- Choose a block count that fits the container. For longer histories, let the surrounding container scroll horizontally.

# Progress Circle

> Route: `/charts/progress-circle`

Show completion or capacity as a ring, with a value and description in the center.

[Back to Charts](#/charts)

# Progress Circle

progress-circle

Show completion or capacity as a ring, with a value and description in the center.

## When to use

- Show how much of a task is complete or how much capacity is in use.
- Display the value and a label in the center of the ring.

## When not to use

- Use Gauge for a dial.
- Use a category bar or donut chart to compare multiple shares of a total.

## Examples

### Default progress circle

Show bandwidth usage with a percentage in the center.

## Accessibility

- The ring and its accessible value use the same range from 0 to max. A nonpositive or non-finite max defaults to 100. A missing or non-finite value defaults to 0.
- The ring always shows determinate progress. Keep the text in children consistent with the ring.

## Controlled behavior

Not applicable: The value and max props determine progress.

## Responsive behavior

- Set radius and strokeWidth to size the ring for its container.

## Theme behavior

- Use variant to choose the ring colors. The track is lighter than the progress arc.

## Live Demo

75%

Bandwidth used

375 GB of 500 GB

```tsx
import { useI18n, ProgressCircle } from "@hustradio/unitary-ui";

export function ProgressCircleDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <div className="flex items-center gap-3">
      <ProgressCircle value={75} max={100} radius={40} strokeWidth={6}>
        <p className="text-copy-14 font-medium text-foreground">75%</p>
      </ProgressCircle>
      <div className="flex flex-col">
        <p className="text-copy-14 font-medium text-foreground">
          {zh ? "已用流量" : "Bandwidth used"}
        </p>
        <p className="text-copy-13 text-muted-foreground">
          {zh ? "已用 375 GB，共 500 GB" : "375 GB of 500 GB"}
        </p>
      </div>
    </div>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { ProgressCircle } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.SVGProps<SVGSVGElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">value</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Clamps progress to the range from 0 to max. Non-finite values count as 0.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">0</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">max</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Sets the value for 100% progress. Nonpositive or non-finite values fall back to 100.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">100</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">radius</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Circle radius in pixels.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">32</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">strokeWidth</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Ring stroke thickness.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">6</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">variant</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default" | "neutral" | "warning" | "error" | "success"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Color scheme for the ring.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">showAnimation</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Animates changes in progress.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">true</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">children</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">React.ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Center content (value, label).</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use ProgressCircle for a single measure of completion or capacity. Use Gauge for a dial.
- Pass the value as children so users can read it without relying on color.
- Set variant to choose the ring color.

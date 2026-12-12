# Slider

> Route: `/components/slider`

Drag a slider to choose a value within a numeric range.

[Back to Components](#/components)

# Slider

slider

Drag a slider to choose a value within a numeric range.

## When to use

- A slider shows where a setting falls within its range as users adjust a bandwidth limit, opacity, volume, or a color channel.
- Pair the slider with a numeric input when users need to type an exact value, such as a memory limit.
- Set min and max to the limits you allow. For percentages, try steps of 1%, 5%, or 10%.

## When not to use

- Use Select, Input, or Combobox when users need to pick a specific value.
- Use Radio Group for fewer than 4 mutually exclusive options.
- Dragging on a touchscreen can be imprecise. Offer a numeric input on mobile.

## Examples

### Default slider

The slider starts at 50.

### Step and maximum

The slider moves in steps of 10 up to a maximum of 50.

### With label

Set label to display a label above the track and give the slider an accessible name.

## Accessibility

- Give the slider an accessible name with label or aria-label. Keep the arrow keys, Page Up/Down, and Home/End available.
- For precise values, enable showStartInput or showEndInput, or show the value and its unit beside the slider.
- Use a tooltip to explain why a slider is disabled.

## Controlled behavior

- Pass value to control the slider or defaultValue to set its initial value. Dragging, pressing a key, and editing a numeric input all report the new value through onValueChange.
- onValueCommit fires when a drag ends or a keyboard change commits. Repeated commits in the same turn produce one notification. For typed changes, use onValueChange.
- Disabling the thumb temporarily blocks mouse and keyboard input.

## Responsive behavior

Not applicable: The track fills its container. Labels keep their size across breakpoints, and the touch target may be smaller than 44px. Check the layout and hit area on mobile.

## Theme behavior

- Theme variables set the track, fill, and thumb colors in light and dark modes.
- Slider has no color prop. Override styles or tokens in the surrounding page to match your brand.

## Live Demo

```tsx
import { Slider } from "@hustradio/unitary-ui";

export function SliderDefault37A8EEC1Example() {
  return <Slider defaultValue={[50]} aria-label="Value" />;
}
```

## Step max

```tsx
import { Slider } from "@hustradio/unitary-ui";

export function SliderStepMax1112E58CExample() {
  return <Slider defaultValue={[20]} step={10} max={50} marks aria-label="Value in steps of 10" />;
}
```

## With label

Volume

```tsx
import { Slider } from "@hustradio/unitary-ui";

export function SliderWithLabelBB9F6883Example() {
  return <Slider label="Volume" defaultValue={[40]} />;
}
```

## Range with inputs

```tsx
import { Slider } from "@hustradio/unitary-ui";
import { useState } from "react";

export function SliderRangeWithInputs16EAD947Example() {
  const [value, setValue] = useState([50, 75]);

  return (
    <Slider showStartInput showEndInput value={value} onValueChange={setValue} aria-label="Range" />
  );
}
```

## Disabled range with inputs

```tsx
import { Slider } from "@hustradio/unitary-ui";

export function SliderDisabledRangeWithInputsFCA5E8B4Example() {
  return <Slider disabled showStartInput showEndInput value={[50, 75]} aria-label="Range" />;
}
```

## Commit on release

Drag then release

Last committed: —

```tsx
import { Slider } from "@hustradio/unitary-ui";
import { useState } from "react";

export function SliderCommitOnRelease97B1700EExample() {
  const [committed, setCommitted] = useState<number | null>(null);

  return (
    <>
      <Slider
        label="Drag then release"
        defaultValue={[50]}
        onValueCommit={(value) => setCommitted(value[0] ?? null)}
      />
      <p className="mt-2 text-copy-13 text-muted-foreground">
        Last committed: {committed === null ? "—" : committed}
      </p>
    </>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { Slider } from "@hustradio/unitary-ui";
```

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">value</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Controlled value.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number[]) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Called for every value change from dragging, keyboard input, or the numeric inputs.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">marks</code><span data-slot="docs-api-extension-badge" class="ml-2 rounded-sm border border-gray-alpha-400 px-1 text-label-12 text-muted-foreground">Extension</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean | Array&lt;{ value: number; label?: string }&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Tick marks: `true` generates one per step (max 50), or an explicit array.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">markLabelFormat</code><span data-slot="docs-api-extension-badge" class="ml-2 rounded-sm border border-gray-alpha-400 px-1 text-label-12 text-muted-foreground">Extension</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Formats labels for marks without an explicit label.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueCommit</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number[]) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Fires when a drag ends or the user adjusts the slider with the keyboard. Use onValueChange for typed values.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use a slider for a value with a defined range, such as a bandwidth limit, opacity, volume, or a color channel.
- Pair the slider with a numeric input when users need to type an exact value, such as a memory limit.
- Set min and max to the limits you allow. For percentages, try steps of 1%, 5%, or 10%.
- Use showStartInput or showEndInput to display a numeric input. If units matter, show the value and its unit beside the slider.
- Give the slider an accessible name with label or aria-label. Keep the arrow keys, Page Up/Down, and Home/End available.

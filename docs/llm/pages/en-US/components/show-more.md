# Show More

> Route: `/components/show-more`

Show a button that lets users expand or collapse content. Your page controls which items appear.

[Back to Components](#/components)

# Show More

show-more

Show a button that lets users expand or collapse content. Your page controls which items appear.

## When to use

- Let users expand a long list of recent activity, repository branches, or attachments.
- Start with 5 to 10 rows so users can see what the list contains before they expand it.
- The English labels are "Show More" and "Show Less". If users need to know how many items remain, show the count next to the button.

## When not to use

- Use Pagination to browse pages of the same dataset and Collapse to reveal optional sections.
- Show short lists in full.
- Keep the list open after users expand it so they don't lose their place.

## Examples

### Default state

The button starts in the collapsed state and reads "Show More".

### Expanded state

The expanded button reads "Show Less".

### No border variant

Remove the trigger button's border.

## Accessibility

- ShowMore renders a native button with aria-expanded. Use aria-controls to link the button to the region it reveals.
- ShowMore leaves focus in place and creates no live region. If users need an announcement, add it to the content region.

## Controlled behavior

- The expanded prop sets the label, arrow direction, and aria-expanded. Update your state in the button's onClick handler.
- Your page controls the content, any expansion animation, and focus.

## Responsive behavior

Not applicable: ShowMore renders a 32px-high button. Your page handles the content layout at each breakpoint.

## Theme behavior

- Unitary theme variables set button colors and hover effects for light and dark themes.
- Use noBorder to remove the default border. Use className for other styles, including border and background colors.

## Live Demo

```tsx
import { ShowMore } from "@hustradio/unitary-ui";
import { useState } from "react";

export function ShowMoreDefault21B111CBExample() {
  const [expanded, setExpanded] = useState(false);

  return <ShowMore expanded={expanded} onClick={() => setExpanded(!expanded)} />;
}
```

## Expanded

```tsx
import { ShowMore } from "@hustradio/unitary-ui";

export function ShowMoreExpandedE72D5D8DExample() {
  return <ShowMore expanded />;
}
```

## No border

```tsx
import { ShowMore } from "@hustradio/unitary-ui";

export function ShowMoreNoBorder5DEDD0A8Example() {
  return <ShowMore noBorder />;
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { ShowMore } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `ButtonHTMLAttributes<HTMLButtonElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">expanded</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Controlled expanded state reflected by the label and arrow.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">noBorder</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Removes the trigger border.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onClick</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">MouseEventHandler&lt;HTMLButtonElement&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Handles expansion requests.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use ShowMore to expand a long list, Pagination to browse pages of the same dataset, and Collapse to reveal optional sections.
- Start with 5 to 10 rows so users can see what the list contains before they expand it.
- The English labels are "Show More" and "Show Less". If users need to know how many items remain, show the count next to the button.
- Keep the list open after users expand it so they don't lose their place.
- If users rely on Find in Page, check that the browser can search collapsed items. For large datasets, you can load the remaining items on expansion.
- ShowMore renders a button with aria-expanded. Use aria-controls to link it to the content region. Your page manages that content, focus, and any live announcements.

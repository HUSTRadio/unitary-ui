# Bar List

> Route: `/charts/bar-list`

Rank items with bars and values. Each name can link to a details page.

[Back to Charts](#/charts)

# Bar List

bar-list

Rank items with bars and values. Each name can link to a details page.

## When to use

- Show a name, value, and link to details in the same row.
- Rank pages or traffic sources by visits.

## When not to use

- Use a donut chart or category bar to compare proportions.
- Use a spark chart for continuous trends.

## Examples

### Default bar list

Page-visit ranking with formatted values.

## Accessibility

- Each row shows a name and value. Zero values keep their rows and have zero-width bars.
- Each value must be finite and non-negative. If any value is invalid, the list shows an error and draws no bars. An empty array shows “No data”.

## Controlled behavior

Not applicable: Your page supplies the data. When a user clicks a bar, onValueChange receives the corresponding item.

## Responsive behavior

- The list fits its container and truncates long names with an ellipsis.

## Theme behavior

- Text uses the theme foreground color. The bars use different shades of blue in light and dark modes.

## Live Demo

/home

123,456

/discover

98,765

/checkout

76,543

/search

54,321

/account

23,456

```tsx
import { useI18n, BarList } from "@hustradio/unitary-ui";

const pagesData = [
  { name: "/home", value: 123456 },
  { name: "/discover", value: 98765 },
  { name: "/checkout", value: 76543 },
  { name: "/search", value: 54321 },
  { name: "/account", value: 23456 },
];

export function BarListDefault37A8EEC1Example() {
  const { locale } = useI18n();
  return <BarList data={pagesData} valueFormatter={new Intl.NumberFormat(locale).format} />;
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { BarList } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `React.HTMLAttributes<HTMLDivElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">data</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">{ name: string; value: number; href?: string; key?: string }[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Ranked entries with finite, non-negative values.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onValueChange</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(item: { name: string; value: number; href?: string; key?: string }) =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Receives the full item when the user clicks a row.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">valueFormatter</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">(value: number) =&gt; string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Formats the trailing value.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">showAnimation</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Extends the transition when bar widths change.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">sortOrder</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"ascending" | "descending" | "none"</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Sorts entries by value.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"descending"</td></tr></tbody></table>

## Best Practices

- Use BarList to compare rankings. Each row can show a name, a value, and a link to details.
- Use valueFormatter to add a currency symbol or percent sign.
- Keep the default for static rankings. Enable showAnimation for a longer transition when bar widths change.

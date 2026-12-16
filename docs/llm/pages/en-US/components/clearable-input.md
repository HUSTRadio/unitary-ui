# Clearable Input

> Route: `/components/clearable-input`

Clear a text field by clicking the Esc button or pressing Escape.

[Back to Components](#/components)

# Clearable Input

clearable-input

Clear a text field by clicking the Esc button or pressing Escape.

## When to use

- Use ClearableInput for searches, filters, and short queries that users often reset.
- The inline Esc button clears the field without taking up extra space beside it.

## When not to use

- If deleting a value such as a credential requires confirmation, use a separate Delete button.
- Avoid one-click clearing when users may want to keep part of a long entry. Use Middle Truncate to shorten long identifiers for display.

## Examples

### Default clearable input

The Esc button appears inside the field when it has a value.

### Clearable input with label

Associate the visible label with the input. Escape still clears the field.

### Command menu shortcut hint

Set cmdk to show a ⌘K hint in the search field. Your app binds the shortcut to open the command menu.

### Disabled clearable input

Disabling the input prevents both editing and clearing.

### Clearable input with clear callback

Use onChange to update the value and onClear to count how often users clear the field.

## Accessibility

- Associate a visible label with the native input so screen readers announce its name.
- The clear button has a built-in accessible name. Users can also press Escape to clear an editable field. Both methods leave disabled and read-only fields unchanged.

## Controlled behavior

- Pass value and onChange to control the input from its parent.
- Clicking the Esc button or pressing Escape clears the field through the native input event, then calls onClear if provided.

## Responsive behavior

- Use the parent layout to set a fixed width, apply min/max widths, or let the field flex.
- Narrow screens hide the CmdK hint. Devices with a coarse pointer hide the Esc button, but keyboard users can still press Escape in the input.

## Theme behavior

- Follows design system color variables to adapt border, text, and background colors automatically across themes.
- The clear keycap inherits semantic foreground colors and uses the same theme tokens for hover and focus states.

## Live Demo

```tsx
import { ClearableInput } from "@hustradio/unitary-ui";
import { useState } from "react";

export function ClearableInputDefault37A8EEC1Example() {
  const [value, setValue] = useState("");

  return (
    <ClearableInput
      aria-label="Demo clearable input"
      onChange={(e) => {
        setValue(e.target.value);
      }}
      placeholder="Enter some text..."
      value={value}
    />
  );
}
```

## With label

Email

```tsx
import { ClearableInput } from "@hustradio/unitary-ui";
import { useState } from "react";

export function ClearableInputWithLabelBB9F6883Example() {
  const [value, setValue] = useState("");

  return (
    <ClearableInput
      label="Email"
      onChange={(e) => {
        setValue(e.target.value);
      }}
      placeholder="Enter your email..."
      value={value}
    />
  );
}
```

## With cmdk

Esc⌘K

```tsx
import { ClearableInput } from "@hustradio/unitary-ui";
import { useState } from "react";

export function ClearableInputWithCmdkC25FADFBExample() {
  const [value, setValue] = useState("");

  return (
    <ClearableInput
      aria-label="Search with cmdk"
      cmdk
      onChange={(e) => {
        setValue(e.target.value);
      }}
      placeholder="Search..."
      value={value}
    />
  );
}
```

## Disabled

```tsx
import { ClearableInput } from "@hustradio/unitary-ui";
import { useState } from "react";

export function ClearableInputDisabled17EB3C01Example() {
  const [value, setValue] = useState("Some text");

  return (
    <ClearableInput
      aria-label="Disabled clearable input"
      disabled
      onChange={(e) => {
        setValue(e.target.value);
      }}
      placeholder="Enter some text..."
      value={value}
    />
  );
}
```

## With clear callback

Cleared 0 times

```tsx
import { ClearableInput } from "@hustradio/unitary-ui";
import { useState } from "react";

export function ClearableInputWithClearCallback3538EFCAExample() {
  const [value, setValue] = useState("");

  const [clearCount, setClearCount] = useState(0);

  return (
    <div className="flex flex-col gap-2">
      <ClearableInput
        aria-label="Clearable input with callback"
        onChange={(e) => {
          setValue(e.target.value);
        }}
        onClear={() => {
          setClearCount((prev) => prev + 1);
        }}
        placeholder="Enter some text and clear..."
        value={value}
      />
      <p className="text-copy-14 text-muted-foreground">Cleared {clearCount} times</p>
    </div>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { ClearableInput } from "@hustradio/unitary-ui";
```

Also accepts props defined by: `InputHTMLAttributes<HTMLInputElement>`

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">label</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Visible label associated with the native input.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">cmdk</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shows the desktop command-menu shortcut suffix.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onClear</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">() =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Called after the user clears the input with the button or Escape.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">layout</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ControlLayout</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Controls root width and input surface height constraints.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use ClearableInput for searches, filters, and short queries that users often reset.
- Associate a visible label with the native input and let users press Escape in the field to clear it.

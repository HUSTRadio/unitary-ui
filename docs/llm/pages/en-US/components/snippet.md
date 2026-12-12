# Snippet

> Route: `/components/snippet`

Display a copyable shell command or short code snippet.

[Back to Components](#/components)

# Snippet

snippet

Display a copyable shell command or short code snippet.

## When to use

- Use Snippet for a shell command users can run directly. It includes a prompt and a copy button.
- Use InlineCode for environment variable names and paths. Use CodeBlock for multiline source code.
- The prompt appears on screen only. Copying the command leaves it out.

## When not to use

- Use CodeBlock for longer scripts so users can read them before copying.
- Keep pseudocode out of Snippet. Users should be able to paste and run the command.
- Give each command its own Snippet so users can copy them separately.

## Examples

### Default snippet

The default Snippet includes a prompt and a copy button.

### Inverted variant

With \`dark\`, light mode shows light text on a dark background. Dark mode reverses the colors.

### Semantic colors

Compare the success, error, and warning text colors.

## Accessibility

- The icon-only copy button has a localized accessible name set through aria-label.
- If you omit copied, a checkmark replaces the copy icon for about 1.5 seconds after a successful copy.
- Snippet tries navigator.clipboard.writeText first. If that fails, it retries with a hidden textarea and execCommand.

## Controlled behavior

- Pass copied to control when the checkmark appears and disappears.
- Snippet calls onCopy only after writing to the clipboard. A failed write never triggers the built-in success indicator.

## Responsive behavior

- Snippet keeps the same padding and font size on narrow screens. Set up wrapping or horizontal scrolling on your page for long commands.
- The copy button stays visible and keeps the same tap target at every screen width.

## Theme behavior

- Theme variables set the background, border, and text colors.
- With \`dark\`, the light theme uses a \`#0a0a0a\` background and \`#f2f2f2\` text. In the dark theme, the background is \`#ffffff\` and the text is \`#1a1a1a\`.
- For \`type="default"\`, the code and copy button inherit the container color through \`text-inherit\`. The \`success\`, \`error\`, and \`warning\` colors stay the same when inverted.

## Live Demo

`$ npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetDefault21B111CBExample() {
  return <Snippet text="npm init next-app" width="300px" />;
}
```

## Inverted

`$ npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetInverted7A2F99B7Example() {
  return <Snippet dark text="npm init next-app" width="300px" />;
}
```

## Multi line

```
$ cd project
$ now
```

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetMultiLine8E24895DExample() {
  return <Snippet text={["cd project", "now"]} width="100%" />;
}
```

## No prompt

`npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetNoPromptFD175ECDExample() {
  return <Snippet prompt={false} text="npm init next-app" width="300px" />;
}
```

## Callback

`$ npm init next-app`

```tsx
import { useState } from "react";
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetCallback32E8D276Example() {
  const [message, setMessage] = useState("");

  return (
    <div className="flex flex-col gap-2">
      <Snippet
        onCopy={() => setMessage("Copied npm init next-app")}
        text="npm init next-app"
        width="300px"
      />
      <span role="status" className="text-copy-13 text-muted-foreground">
        {message}
      </span>
    </div>
  );
}
```

## Variants

`$ npm init next-app`

`$ npm init next-app`

`$ npm init next-app`

```tsx
import { Snippet } from "@hustradio/unitary-ui";

export function SnippetVariants63D2643BExample() {
  return (
    <div className="flex flex-col items-stretch justify-start gap-3 flex-initial">
      <Snippet text="npm init next-app" type="success" width="300px" />
      <Snippet text="npm init next-app" type="error" width="300px" />
      <Snippet text="npm init next-app" type="warning" width="300px" />
    </div>
  );
}
```

## Controlled Copied State

`Copy install prompt`

```tsx
"use client";

import { useCallback, useRef, useState } from "react";
import { Snippet } from "@hustradio/unitary-ui";
import type { JSX } from "react";

const COPY_TEXT = `# About
Unitary UI — a React component library built on the Vercel Geist design language

# Requirements
Install the package, import the stylesheet, and keep components on the semantic token layer so light and dark themes stay consistent across the library.`;

export function SnippetControlledCopiedStateB953E7D9Example(): JSX.Element {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleCopy = useCallback(() => {
    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 1000);
  }, []);

  return (
    <Snippet
      copied={copied}
      copyText={COPY_TEXT}
      onCopy={handleCopy}
      text="Copy install prompt"
      prompt={false}
      width="300px"
    />
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { Snippet } from "@hustradio/unitary-ui";
```

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">text</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string | string[]</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Text available for copying; arrays render multiple lines.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">width</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number | string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Snippet width; numbers are pixels.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">dark</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Uses the inverted surface.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">prompt</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shows the shell prompt without copying it.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">true</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">onCopy</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">() =&gt; void</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Called after copying succeeds.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">type</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">SnippetType</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Semantic text color.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">"default"</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">copied</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Controlled copied state.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">copyText</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Overrides the clipboard payload.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use Snippet for runnable shell commands, InlineCode for environment variable names and paths, and CodeBlock for multiline source code.
- Pass the command as text. Snippet displays the prompt but leaves it out when copying.
- Keep one command per Snippet. Use CodeBlock for longer scripts so users can read them before copying.
- Snippet includes a copy button and calls onCopy only after a successful copy.

# Introduction

> Route: `/`

# Unitary

Unitary is a React component library built on the Vercel Geist design language.

[GitHub Repository](https://github.com/HUSTRadio/unitary-ui)

[

### Icons

Icon set tailored for developer tools.

](#/icons)[

### Colors

A high contrast, accessible color system.

](#/colors)[

OPPO Sans 4.0

HarmonyOS Sans SC

JetBrains Maple Mono

### Typeface

Specifically designed for developers and designers.

](#/layout/typography)[

### Materials

Presets for radii, fills, strokes, and shadows.

](#/materials)[

$ vp dev docs

Collaborate

Project name

unitary-docs

### Components

Building blocks for React applications.

](#/components)

## Get Started

Install the library, import the stylesheet in your browser application, and start using components.

`$ pnpm add @hustradio/unitary-ui@beta`

```tsx
import { Button } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export function App() {
  return <Button>Create the One.</Button>;
}
```

## Motion and Illustrations

Use controllable illustration presets with local interaction motion.

```tsx
import { IllustrationScene } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export default function Example() {
  return <IllustrationScene scene="message" defaultPlay aria-label="Message sent" />;
}
```

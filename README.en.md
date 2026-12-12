# Unitary UI

[简体中文](./README.md)

Unitary UI is a component library for React 19 apps based on the Vercel Geist design language. It includes light and dark themes, design tokens, and typed components with working examples for buttons, forms, data tables, and settings panels.

[Use in a React project](#installation) · [Develop from source](#development)

## Installation

Install the beta in an existing React 19 project.

```bash
pnpm add @hustradio/unitary-ui@beta
```

## Quick start

Import the stylesheet once at your app entry point, then import components from the package root. Start your app and look for a styled “Deploy project” button.

```tsx
import { Button } from "@hustradio/unitary-ui";
import "@hustradio/unitary-ui/styles.css";

export function App() {
  return <Button>Deploy project</Button>;
}
```

With the Next.js App Router, import the stylesheet in `app/layout.tsx`. Pages can render library components directly. Your own wrappers need `"use client"` when they use state, event callbacks, or browser APIs. For more examples, open API → Integrations in the [docs site](./docs/site/README.en.md).

To start with a complete page, copy a [product homepage, project dashboard, or Markdown docs template](./templates/README.en.md).

## Screenshots

<!-- STYLEGUIDE_SCREENSHOTS_START -->

| Page                     | Light                                                                  | Dark                                                                 |
| ------------------------ | ---------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Pagination and media     | ![Pagination and media Light](images/styleguide/paged-media-light.png) | ![Pagination and media Dark](images/styleguide/paged-media-dark.png) |
| Components overview      | ![Components overview Light](images/styleguide/components-light.png)   | ![Components overview Dark](images/styleguide/components-dark.png)   |
| Form example             | ![Form example Light](images/styleguide/form-light.png)                | ![Form example Dark](images/styleguide/form-dark.png)                |
| Data table               | ![Data table Light](images/styleguide/table-light.png)                 | ![Data table Dark](images/styleguide/table-dark.png)                 |
| Workflow                 | ![Workflow Light](images/styleguide/workflow-light.png)                | ![Workflow Dark](images/styleguide/workflow-dark.png)                |
| Settings panel           | ![Settings panel Light](images/styleguide/settings-light.png)          | ![Settings panel Dark](images/styleguide/settings-dark.png)          |
| Global tokens            | ![Global tokens Light](images/styleguide/tokens-light.png)             | ![Global tokens Dark](images/styleguide/tokens-dark.png)             |
| Motion and illustrations | ![Motion and illustrations Light](images/styleguide/motion-light.png)  | ![Motion and illustrations Dark](images/styleguide/motion-dark.png)  |

<!-- STYLEGUIDE_SCREENSHOTS_END -->

## Documentation

- For component props, live examples, and integration guides, start the [docs site](./docs/site/README.en.md).
- For animation, Hitu illustrations, or custom easing, see the [illustration guide](./docs/guides/illustration.en.md) and [motion curve specification](./docs/design/apple-motion-curves.en.md).
- For changes between releases, see the [changelog](./CHANGELOG.en.md).

## Development

Use Node.js 24 and pnpm 12.29.0 (see [package.json](./package.json)). Clone the repository and install the dependencies from its root.

```bash
pnpm install --frozen-lockfile
```

Choose a dev server for the area you want to change and open the URL printed in the terminal.

| What I want to change | Command | Where to edit |
| --- | --- | --- |
| Library components, styles, or examples | `pnpm dev` | `src/components/ui/`, `src/styles/`, and `src/examples/`. Open a component demo to see your change. |
| Component guides or API examples | `pnpm --filter @hustradio/unitary-ui-docs dev` | `docs/site/src/`. Open the relevant page and preview both languages. |
| Product homepage | `pnpm run dev:website` | `website/src/`. The homepage links to the local docs site. |

Before committing a component change, run its test. Here is the command for Button.

```bash
pnpm run test -- tests/button-api.test.ts
```

See the [contributor guide](./docs/guides/contributing.en.md) for broader checks and instructions for editing bilingual docs, building, and releasing.

## Color guidelines

The foundation scales use Vercel Geist Colors and live in `src/styles/index.css`. `--uni-*` maps these colors to specific uses. Apple HIG guides layout, interaction, and accessibility without adding another palette. For color overrides, document their source, reason, and scope. [Geist color reference](./docs/geist-markdown-refs/foundations/colors.md)

## Credits

See the [credits](./CREDITS.en.md) for design references and third-party assets. Redistribution of OPPO Sans and HarmonyOS Sans carries licensing risk. [Third-party notices](./THIRD_PARTY_NOTICES.en.md)

## License

MIT © 2026 HUSTRadio. [License](./LICENSE) · [Simplified Chinese reading guide](./LICENSE.zh-CN.md)

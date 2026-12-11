# Unitary UI docs site

[简体中文](./README.md)

After installing dependencies at the repository root, run the command below. Open the URL printed in the terminal and use the navigation to find components, foundations, or API → Integrations.

```sh
pnpm --filter @hustradio/unitary-ui-docs dev
```

## Edit a page

| What to edit | Location relative to this directory |
| --- | --- |
| Component usage and bilingual guides | `src/content/component-guides/` |
| Props tables and route metadata | `src/data/` |
| Live examples and copyable code | `src/examples/` |
| Standalone pages and the site layout | `src/pages/` and `src/components/` |

The site and its examples import components from `@hustradio/unitary-ui`. The local dev server maps public imports to the repository source, so you can preview library and documentation edits on the same page.

Run `pnpm run typecheck:docs` from the repository root to check types or `pnpm run build:docs` for a static build. See the [contributor guide](../guides/contributing.en.md#edit-docs-or-examples) to regenerate the reference corpus and the [architecture guide](../guides/docs-architecture.en.md) for details about styles, assets, and package mode.

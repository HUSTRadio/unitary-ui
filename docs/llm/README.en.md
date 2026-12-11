# Markdown export of the docs site

[简体中文](./README.md)

Use this export to search the docs, read Markdown locally, or feed a retrieval tool. Chinese pages are in `pages/zh-CN/` and English pages in `pages/en-US/`. The [index](./index.json) lists each page's path, title, category, and SHA-256 checksum in site route order.

## Correct or regenerate a page

If an exported page is wrong, use the route table at `docs/site/src/data/docs-routes.ts` to find the page in the [docs site source](../site/README.en.md). For component usage, check the implementation in `src/components/ui/`, the exported types, and the live examples. Fix the source, then run these commands from the repository root.

```sh
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

The generator starts its own preview, converts the rendered HTML to Markdown, and replaces the exported files. The check creates a temporary copy and compares it byte for byte with the tracked files. It exits with a nonzero status if it finds a difference. See the [contributor guide](../guides/contributing.en.md#edit-docs-or-examples) for first-time browser setup.

See the [documentation maintenance commands](../../.agents/README.en.md) if you work on the automated checks.

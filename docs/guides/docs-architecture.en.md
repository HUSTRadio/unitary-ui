# Documentation code structure

[简体中文](./docs-architecture.md)

To edit a page, start with the [docs site guide](../site/README.en.md). This page explains how the docs site loads the library locally and how to verify the same site with an installed package.

The private `@hustradio/unitary-ui-docs` workspace uses the public library API. Component behavior and tokens live in `src/`, docs pages live in `docs/site/`, and the Markdown export lives in `docs/llm/`.

| Path | Responsibility |
| --- | --- |
| `docs/package.json` | Direct documentation dependencies; never published to npm |
| `docs/vite.config.ts`, `docs/index.html` | Build configuration and application entry |
| `docs/site/src/components`, `pages` | Documentation presentation and page shell |
| `docs/site/src/content`, `data` | Bilingual guides, API registry, route metadata |
| `docs/site/src/examples` | Live examples and paired source; stable demo IDs |
| `docs/site/build` | Source preview and lazy example plugins |
| `src/styles` | Single maintained source of library styles and tokens |
| `public` | Single maintained source of shared media |

## Import components and styles

Documentation code, types, and copyable examples import library symbols from `@hustradio/unitary-ui`. Use relative imports for the site's own modules. If the docs need an API, look for an existing public type before adding an export and check whether it would serve other consumers.

Documentation CSS imports `@hustradio/unitary-ui/styles.css`, references theme and utility definitions through `@hustradio/unitary-ui/tailwind-reference.css`, and scans its own source. The build copies the reference and palette directly from canonical CSS; tokens are not maintained twice. The root living styleguide scans the shared docs examples separately. Docs shell geometry stays in docs CSS.

## Preview from source or an installed package

In local development, the site loads the library from source so you can preview component and documentation edits immediately. `docs/site/tsconfig.source.json` checks source mode. In package mode, `docs/site/tsconfig.json` checks installed declarations with source aliases disabled.

In source mode, the normal stylesheet already provides the complete theme. The reference maps to an empty file to avoid loading the same CSS twice and suppressing runtime variables. Package mode reads the reference file shipped with the package.

## Check the static build and published package

```sh
pnpm run build:docs
pnpm run test:docs:package
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

`test:docs:package` reuses the single pack performed by `test:package`. The same tarball receives library entry checks and complete docs consumer checks. The independent consumer copies only the site source, configuration, plugins, and six declared media files. It does not copy library source, root configuration, or public fonts. A standalone lock freezes installation; the static application receives the full browser suite and bilingual corpus comparison. Evidence remains under ignored `.scratch/npm-release/`.

After publication, `build:docs:registry` validates the receipt's commit, exact version, and tarball integrity, then builds deployable files with the candidate consumer's dependency tree. `publish.yml` retains static files and verification metadata; hosting is configured separately. If static artifact production fails after publication, rerun that stage without republishing an existing npm version. See the [release guide](./npm-release.en.md).

New pages and component guides must keep API metadata, both locales, demo IDs, and generated corpus aligned. The AST import guard, package consumer, and unified `verify` enforce these boundaries. Tests may inspect implementation source for internal contracts; they do not replace actual package consumption checks.

# Contributing

[简体中文](./contributing.md)

For your first local run, follow the [development steps in the README](../../README.en.md#development) to install dependencies and open the app you want to change.

## Edit a component or stylesheet

Edit components in `src/components/ui/`. Shared styles and design tokens live in `src/styles/`. Open the relevant styleguide demo to see how it behaves before and after your change. For layout or interaction changes, check the affected pages, viewports, and themes in a browser.

Run the test for the change first. Then preview the verification plan to see what else needs checking. Replace the Button example paths below with the files you changed, using one `--path` per file.

```sh
pnpm run verify -- --dry-run --path src/components/ui/button.tsx --path tests/button-api.test.ts
pnpm run verify -- --path src/components/ui/button.tsx --path tests/button-api.test.ts
```

If the plan reports `BLOCKED_SCOPE`, check why it selected broader coverage. Use the focused commands in the [testing guide](../../tests/README.md) where they cover your change. Find the run report under `.scratch/verification/`.

## Edit docs or examples

Find the page in the [docs source guide](../site/README.en.md). Open both languages locally. Check whether readers can find the prerequisites, copy the example, and get the result described on the page. When changing a component API, update both languages and the examples together.

After changing docs site content, regenerate the reference corpus from the rendered pages and check it. Install Chromium on your first run.

```sh
pnpm exec playwright install chromium
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

`docs-update` checks the existing corpus and screenshots. If the corpus is out of date, review your changes and run the commands above. If the styleguide looks different or the README screenshot list changes, follow the [screenshot instructions](../../scripts/README.md#readme-截图--readme-screenshots) to update both themes.

## Check CI or prepare a release

- [CI](../../.github/workflows/ci.yml) checks types, unit tests, builds, and package consumption. The [nightly browser workflow](../../.github/workflows/e2e-nightly.yml) covers multiple viewports, both themes, and README screenshots. To run the full unit suite locally, use Python 3.12 for the image audits and install the dependencies from [requirements.txt](../../tests/audit/requirements.txt).
- To build a release candidate, verify an installed package, or recover a failed publication, see the [npm publishing guide](./npm-release.en.md).
- To add the optional workbench beside your component preview, see the [workbench guide](./dev-shell.en.md).

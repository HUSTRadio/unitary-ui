# Contributing

[简体中文](./contributing.md)

For your first local run, follow the [development steps in the README](../../README.en.md#development) to install dependencies and open the app you want to change.

## Edit a component or stylesheet

Edit components in `src/components/ui/`. Shared styles and design tokens live in `src/styles/`. Run `pnpm dev` and open the relevant docs example to see how it behaves before and after your change. For layout or interaction changes, check the affected pages, viewports, and themes in a browser.

Run the test for the change first. Then preview the verification plan to see what else needs checking. Replace the Button example paths below with the files you changed, using one `--path` per file.

```sh
pnpm run verify -- --dry-run --path src/components/ui/button.tsx --path tests/button-api.test.ts
pnpm run verify -- --path src/components/ui/button.tsx --path tests/button-api.test.ts
```

If the plan reports `BLOCKED_SCOPE`, check why it selected broader coverage. Use the focused commands in the [testing guide](../../tests/README.md) where they cover your change. Find the run report under `.scratch/verification/`.

## Edit docs or examples

Find the page in the [docs source guide](../site/README.en.md). Open both languages locally. Check whether readers can find the prerequisites, copy the example, and get the result described on the page. When changing a component API, update both languages and the examples together.

When adding a public prop, describe its purpose and default in the [API table](../site/src/data/component-api.ts). The check compares TypeScript exports, component props and literal defaults. When you document an omission listed in the [existing exceptions](../../tests/helpers/component-api-exceptions.ts), remove its entry. Verify computed defaults with behavior tests.

After changing docs site content, regenerate the reference corpus from the rendered pages and check it. Install Chromium on your first run.

```sh
pnpm exec playwright install chromium
pnpm run docs:llm:generate
pnpm run docs:llm:check
```

Both corpus commands capture pages in a browser without calling a model. If the workflow examples look different or the README screenshot list changes, follow the [screenshot instructions](../../scripts/README.md#readme-截图--readme-screenshots) to update both themes.

## Pre-push checks

Run `pnpm run hooks:install` once from the repository root to enable `pre-push` for this repository. Install Chromium as described above before the first browser check. Pushing requires no Codex installation or model configuration.

After committing, run `git status --short`. Make sure the commit you intend to push is the current `HEAD`, tracked files are clean, and Git tracks all files the checks need. When you run `git push`, the hook selects checks based on the files in the pushed range.

- If **documentation contracts fail**, use the failure details to check component APIs, examples, both languages, and changelogs. The checks catch omissions. Compare the descriptions with actual interactions to confirm their accuracy.
- If **the reference corpus is stale**, regenerate and check it as shown above. Resolve browser or build errors before regenerating.
- If **the hook updates screenshots or the README lists**, it stops the push. Review both themes and the lists before committing the changes.

Follow the recovery steps, review and commit the relevant changes, then retry `git push`. For an optional model-assisted review, run the [documentation maintenance commands](../../.agents/README.en.md) separately. See the [script guide](../../scripts/README.md#llm-语料--llm-corpus) for details on reusing corpus checks.

## Check CI or prepare a release

- [CI](../../.github/workflows/ci.yml) checks types, unit tests, builds, and package consumption. The [nightly browser workflow](../../.github/workflows/e2e-nightly.yml) covers multiple viewports, both themes, and README screenshots. To run the full unit suite locally, use Python 3.12 for the image audits and install the dependencies from [requirements.txt](../../tests/audit/requirements.txt).
- To build a release candidate, verify an installed package, or recover a failed publication, see the [npm publishing guide](./npm-release.en.md).
- To add the optional workbench beside your component preview, see the [workbench guide](./dev-shell.en.md).

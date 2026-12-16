# Documentation maintenance commands

[简体中文](./README.md)

The [pre-push checks](../docs/guides/contributing.en.md#pre-push-checks) run without calling a model. To have Codex compare the Chinese and English docs, examples, and reference corpus with the current code, run `docs-update` separately. It also reviews pages in the order readers use them, looking for missing prerequisites, repetition, and details readers would expect to find elsewhere.

## Run the documentation check

Run these commands from the repository root. The manual check needs a working Codex CLI and no changes to tracked files. Use `--dry-run` first to see the prompts, writable paths, and checks the task will use.

```sh
pnpm run llm -- docs-update --dry-run
pnpm run llm -- docs-update --manual
```

`pnpm run docs:agent:update` is shorthand for the manual command above. By default, the task reviews all documentation it can edit. To limit the review to pages affected by your commits, check that your local base ref points to the intended revision, then supply `--base`. This example compares committed changes between the local `origin/master` ref and `HEAD`.

```sh
pnpm run docs:agent:update -- --base origin/master
```

The task can edit documentation and examples. You decide what to commit and push.

Exit code 0 means the checks passed with no changes. Exit code 2 means they passed and there are edits to review and commit. If a check fails, find the validator name in the terminal output and inspect the changes in your worktree. If the generated corpus differs, follow the [contributor guide](../docs/guides/contributing.en.md#edit-docs-or-examples) to regenerate and check it. Successful run records live under `.scratch/llm-runs/`.

## Maintain task configuration

```sh
pnpm run llm -- list
pnpm run llm -- check
```

`list` shows the available tasks. `check` validates the registry, task definitions, prompt paths, and validators. Each task is configured in `tasks/<task-id>/task.json` and registered in [registry.json](./registry.json). For a new task, reuse [policies/](./policies/), register any new validation commands in the [runner](../scripts/lib/llm-task-runner.mjs), update the [task tests](../tests/llm-task-contract.test.ts), and run `check`. Task definitions name validator IDs so you can look up the actual commands in the runner.

[AGENTS.md](../AGENTS.md) is the entry point for AI assistants. See the [corpus guide](../docs/llm/README.en.md) to find or regenerate the exported pages.

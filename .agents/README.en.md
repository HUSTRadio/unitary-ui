# Documentation maintenance commands

[简体中文](./README.md)

`docs-update` checks whether the Chinese and English docs, examples, and reference corpus match the current code. It also reviews pages in the order readers use them, looking for missing prerequisites, repetition, and details readers would expect to find elsewhere.

## Run the documentation check

Run these commands from the repository root. The manual check needs a working Codex CLI and no changes to tracked files. Use `--dry-run` first to see the prompts, writable paths, and checks the task will use.

```sh
pnpm run llm -- docs-update --dry-run
pnpm run llm -- docs-update --manual
```

Exit code 0 means the checks passed with no changes. Exit code 2 means they passed and there are edits to review and commit. If a check fails, find the validator name in the terminal output and inspect the changes in your worktree. If the generated corpus differs, follow the [contributor guide](../docs/guides/contributing.en.md#edit-docs-or-examples) to regenerate and check it. Successful run records live under `.scratch/llm-runs/`.

## Maintain task configuration

```sh
pnpm run llm -- list
pnpm run llm -- check
```

`list` shows the available tasks. `check` validates the registry, task definitions, prompt paths, and validators. Each task is configured in `tasks/<task-id>/task.json` and registered in [registry.json](./registry.json). For a new task, reuse [policies/](./policies/), register any new validation commands in the [runner](../scripts/lib/llm-task-runner.mjs), update the [task tests](../tests/llm-task-contract.test.ts), and run `check`. Task definitions name validator IDs so you can look up the actual commands in the runner.

[AGENTS.md](../AGENTS.md) is the entry point for AI assistants. See the [corpus guide](../docs/llm/README.en.md) to find or regenerate the exported pages.

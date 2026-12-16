# Documentation synchronization task

## Procedure

1. Read `CHANGELOG.md` and `CHANGELOG.en.md` first. Inspect `[Unreleased]` and the target release entries before reading the wider documentation tree.
2. In manual-diff mode (explicit `--base`), use the supplied base and HEAD commits as the comparison range. Apply the same path and review limits as in push mode. On push, compare those entries with the changes identified by the supplied refs, changed paths and impact paths. In manual mode, start with the human entry points and canonical docs they point to. Use the changelog as a fast freshness signal, never as sufficient proof.
3. If a public behavior or API change has no changelog entry, update both changelogs: Simplified Chinese first in `CHANGELOG.md`, with an equivalent English alternative in `CHANGELOG.en.md`.
4. Reconcile the canonical source, living demo pages in `src/App.tsx` and `src/examples/**`, Show Code, API registry, human documentation, and generated LLM reference corpus against the actual implementation.
5. Treat the living styleguide as documentation: update only `src/App.tsx` and `src/examples/**` when their examples drift from the current public component API. Do not change component runtime behavior or edit `src/components/**` as part of this task.
6. When living demos, themes, navigation, or screenshot metadata change, report the affected pages. Leave `images/styleguide` and `docs/llm` to the generators. The runner checks the existing screenshots and corpus after your turn. If they drift, the maintainer regenerates and rechecks them before committing.
7. Apply the Reader walkthrough in the documentation policy to each affected human-facing page. In manual mode without a base, review the human-facing docs within the manifest's write scope even if no push context is available. In push mode, limit editing to pages affected by the push.
8. Never run repository tooling (`pnpm`, `vp`, `vitest`, `tsx`, or the documentation generators), and never try to work around a sandbox denial: the runner executes the deterministic checks after your turn. A changelog entry never overrides a failing deterministic check; if a required fact cannot be verified from the repository files alone, report the blocker explicitly instead of guessing.

## Completion criteria

Stop only when:

- every changed public behavior has a bilingual changelog entry;
- the human documentation, LLM reference corpus, and API registry match the implementation;
- every deterministic check supplied by the runner passes;
- no file outside the task manifest's allowlisted documentation paths was modified.

If any check fails or any required fact cannot be verified from the repository, report the blocker explicitly instead of guessing.

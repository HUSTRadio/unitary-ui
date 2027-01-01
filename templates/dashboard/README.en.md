# dashboard

[简体中文](./README.md)

An independent bilingual dynamic consumer. See the [template guide](../README.en.md) for copying, source development, and package mode.

Start at the repository root:

```sh
pnpm --filter @hustradio/unitary-template-dashboard dev:source
```

After copying outside the repository, change the library dependency to `beta` and run:

```sh
pnpm install
pnpm dev
pnpm run typecheck
pnpm run build
pnpm preview
```

Copy only this directory. You can remove the source-mode configuration.

## Replace the sample data

Edit `projects` and `activity` in [src/data.ts](./src/data.ts), then reload the page. Settings last for the current page session.

- The overview counts a project as active when its `status` is `active`. It adds up `resources` across all projects, including paused and archived ones.
- The owner count uses distinct names after trimming whitespace. It skips blank names and counts identical names once. To count team members, use a member directory and count distinct member IDs.
- Recently updated lists the three newest projects by `updated` (`YYYY-MM-DD`). Filtering the project list leaves the overview unchanged.
- The delivery chart tracks tasks completed each month. Enter the counts separately in `activity`, earliest month first (`YYYY-MM`). Expand “Monthly totals” below the chart to check each value. The sample runs from April through September 2026.

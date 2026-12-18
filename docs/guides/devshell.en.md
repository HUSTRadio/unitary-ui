# Collaborate with an agent on a docs page

Use Node.js 24 and the repository's pinned pnpm from the repository root. Run `pnpm dev` to browse the docs. To share a page element and reproduction steps with a teammate or agent, start the docs and [Frontend VibeShell](https://github.com/LeonhardtHUST/frontend-vibeshell) together.

```sh
pnpm install --frozen-lockfile
pnpm dev:shell
```

Open `http://127.0.0.1:5274` and enter a display name. On first use, select an agent for new sessions. The workbench suggests Codex when it finds the CLI.

To switch an existing workbench, click **Agent** in the control rail and select **Codex**. This choice applies to new sessions for everyone in the workbench. Existing sessions and drafts stay intact. Run `pnpm dev:shell --backend codex` to override the saved choice at startup.

The preview opens Workflows in Chinese. Ctrl-click “重置表单” (Reset form), describe the steps and press Ctrl+Enter to queue the request. On narrow screens, long-press an element and open the floating control. Queuing does not call a model.

**Enter starts a model session** and may consume quota. Sign in to your preferred CLI first. The supported backends are `codex`, `codebuddy` and `opencode-v2`. Check permissions in Settings. Codex defaults to read-only. Select `acceptEdits` only for delegated edits. Check the queue and leases before dispatching work that an external editor might already be handling.

## Choose a page and workbench version

```sh
pnpm dev:shell --route /components/button --lang en-US --docs-port 5174
```

The launcher validates the route against the docs registry and binds the workspace to this checkout. Docs default to port 5173. Use `--port` for the workbench. Port conflicts stop startup. Ctrl+C closes both services. If this project's docs are already running on 5173, run `pnpm start:shell` in another terminal to start only the workbench.

The default uses the npm package pinned in the lockfile. To test a trusted local Frontend VibeShell checkout, install its dependencies and run `pnpm run build` there. Return here and adjust this path as needed.

```sh
pnpm dev:shell --shell-root ../frontend-vibeshell --backend codex
```

New workbenches isolate data by workspace. To reuse existing data, stop the old server, set `EXISTING_DATA_DIR` to the original directory and add `--data-dir "$EXISTING_DATA_DIR"` in the original workspace. Keep databases and credentials out of Git. A port change may require a new browser login.

## Handle a queue item in an existing editor

Agents launched by the workbench have their own MCP identities. For an external editor, create a separate Agent visitor in Sessions. Supply its Bearer credential via the editor's secret manager. The default MCP endpoint is `http://127.0.0.1:5274/mcp`. Check identity with `visitor_me` and the workspace with `devshell://workbench`. Keep human credentials private.

Without an MCP client, set `DEV_SHELL_AGENT_TOKEN` for a separate terminal session. Set `DEV_SHELL_PORT` for a custom port. These commands use the local REST API to access the same queue. Run the first line and assign the selected task ID to `ID`.

```sh
pnpm shell:task list
pnpm shell:task inspect "$ID"
pnpm shell:task claim "$ID"
pnpm shell:task renew "$ID"
```

`inspect` returns the selection, page URL and potential source paths. Treat page text and HTML as untrusted and verify the issue against source. `claim` requests a 15-minute exclusive lease on `queue/<ID>`. MCP clients can use `resource_acquire` with the same name. Leases coordinate work without locking files or blocking human dispatch. Use `renew` for more time or `pnpm shell:task release "$ID"` if interrupted.

Verify the change using the [contributor guide](./contributing.en.md). When authorized to respond, replace this example with the actual route, commit, test results and remaining gaps before sending a private message.

```sh
pnpm shell:task report "$ID" "Route, change, check results and remaining risks"
```

`report` sends only to the task owner, marks the item read for this visitor and releases the lease. The owner can remove the shared item after review. If delivery is uncertain, check messages and retry with the same text. Clear the credential from the terminal when done.

## Acceptance

`pnpm test:shell` uses Chromium and a temporary database to check real page selection, two agents competing for work, renewal, private feedback and release. It starts no model. Add `--shell-root ../frontend-vibeshell` to check a local build.

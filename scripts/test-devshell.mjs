import assert from "node:assert/strict";
import { fork } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import { chromium, expect } from "@playwright/test";
import { root, task } from "./lib/devshell.mjs";

async function freePort() {
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");
  const port = String(server.address().port);
  server.close();
  await once(server, "close");
  return port;
}

const port = await freePort();
let docsPort;
do {
  docsPort = await freePort();
} while (docsPort === port);
const origin = `http://127.0.0.1:${port}`;
const env = { ...process.env };
for (const key of Object.keys(env)) if (key.startsWith("DEV_SHELL_")) delete env[key];
const local = process.argv.slice(2);
if (local.length && (local.length !== 2 || local[0] !== "--shell-root"))
  throw Error("Expected --shell-root PATH");
const scratch = await mkdtemp(path.join(tmpdir(), "unitary-shell-"));
const child = fork(
  path.join(root, "scripts/devshell.mjs"),
  ["--port", port, "--docs-port", docsPort, "--data-dir", scratch, "--lang", "en-US", ...local],
  { cwd: root, env, silent: true },
);
child.stderr.pipe(process.stderr);
const exited = once(child, "exit");
let browser;
let page;
try {
  // Wait for our child, never bootstrap a workbench that already owns the port.
  await Promise.race([
    new Promise((resolve) => {
      let output = "";
      child.stdout.on("data", (data) => {
        output = (output + data).slice(-2048);
        if (output.includes(`Frontend VibeShell listening on ${origin}`)) resolve();
      });
    }),
    exited.then(() => {
      throw Error("Harness exited before startup");
    }),
    new Promise((_, reject) => setTimeout(() => reject(Error("Startup timeout")), 30000).unref()),
  ]);
  browser = await chromium.launch();
  page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  // Chromium may cancel local module loads on host network changes. Keep
  // navigations, authentication, WebSockets and all mutations in the browser.
  await page.route("http://127.0.0.1:*/**", async (route) => {
    const request = route.request();
    if (
      request.method() !== "GET" ||
      !["script", "stylesheet", "font"].includes(request.resourceType())
    )
      return route.continue();
    const response = await route.fetch({ maxRedirects: 0, maxRetries: 2 });
    try {
      await route.fulfill({ response });
    } finally {
      await response.dispose();
    }
  });
  await page.goto(origin);
  await page.getByLabel("你的显示名称").fill("Review");
  await page.getByLabel("新会话 Agent", { exact: true }).selectOption("codex");
  const bootstrap = page.waitForResponse(
    (response) => response.url() === origin + "/api/bootstrap" && response.status() === 201,
  );
  await page.getByRole("button", { name: "初始化工作台" }).click();
  const { token: owner, snapshot: initial } = await (await bootstrap).json();
  assert.equal(initial.settings.backend, "codex");
  await expect(page.getByRole("button", { name: "切换新会话 Agent，当前 Codex" })).toBeVisible();
  const frame = page.frameLocator("iframe[title='开发目标页面']");
  const reset = frame.getByRole("button", { name: "Reset form" });
  await reset.click({ modifiers: ["Control"], timeout: 30000 });
  await expect(page.getByRole("button", { name: "移除选中元素", exact: true })).toBeVisible();
  const composer = page.getByLabel("任务内容");
  await composer.fill("Verify reset");
  await composer.press("Control+Enter");
  await expect(page.getByText("Verify reset", { exact: true })).toBeVisible();
  const headers = { authorization: `Bearer ${owner}`, "x-devshell-web": "1" };
  async function agent(displayName) {
    const response = await page.request.post(origin + "/api/visitors", {
      headers,
      data: { kind: "agent", displayName },
    });
    assert.equal(response.status(), 201);
    return { token: (await response.json()).token, port };
  }
  const a = await agent("Reviewer");
  const b = await agent("Second reviewer");
  const run = (action, id, note) => task(action, id, note, a);
  await assert.rejects(task("list", null, null, { token: owner, port }), /Agent visitor/);
  const [queued] = await run("list");
  assert.equal(queued.title, "Verify reset");
  const { id } = queued;
  const { item, hints } = await run("inspect", id);
  assert.equal(item.selection.text, "Reset form");
  assert.match(item.selection.cssPath, /button/);
  assert.equal(hints[0], "docs/site/src/components/patterns/workflows.tsx");
  await run("claim", id);
  await run("release", id);
  const { lease } = await run("claim", id);
  assert.equal((await run("claim", id)).lease.id, lease.id);
  await assert.rejects(task("claim", id, null, b), /already claimed/);
  assert.equal((await run("renew", id)).revision, lease.revision + 1);
  await run("report", id, "Checked reset selection");
  const { snapshot } = await (
    await page.request.get(origin + "/api/bootstrap", { headers })
  ).json();
  assert.equal(snapshot.leases.length, 0);
  assert.equal(snapshot.sessions.length, 0);
  assert.equal(snapshot.messages.length, 1);
  assert.equal(snapshot.messages[0].kind, "direct");
  assert.deepEqual(snapshot.messages[0].recipientIds, [item.ownerId]);
  assert.equal(snapshot.queue[0].status, "queued");
  console.log(
    "Verified docs selection, queue, Agent leases and private handoff without launching a model.",
  );
} finally {
  // Late font requests still need the browser's request context during teardown.
  try {
    await page?.unrouteAll({ behavior: "wait" });
  } finally {
    await browser?.close();
    if (child.connected) child.disconnect();
  }
  const [code] = await exited;
  await rm(scratch, { recursive: true, force: true });
  assert.equal(code, 0);
}

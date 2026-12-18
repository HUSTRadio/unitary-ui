import { fork } from "node:child_process";
import { once } from "node:events";
import { readFileSync, realpathSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { createServer } from "vite";
import { packageCommand } from "./lib/package-command.mjs";
import { portNumber, root } from "./lib/devshell.mjs";

const { values } = parseArgs({
  options: {
    route: { type: "string", default: "/patterns/workflows" },
    lang: { type: "string", default: "zh-CN" },
    "docs-port": { type: "string", default: "5173" },
    port: { type: "string", default: process.env.DEV_SHELL_PORT ?? "5274" },
    backend: { type: "string" },
    "data-dir": { type: "string" },
    "shell-root": { type: "string" },
  },
});

if (
  !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(values.route) ||
  !["zh-CN", "en-US"].includes(values.lang)
)
  throw Error("Expected a docs path and zh-CN or en-US");
const docsPort = portNumber(values["docs-port"]);
const port = portNumber(values.port);
if (port === docsPort) throw Error("Choose separate docs and workbench ports");
const [installed] = packageCommand(root, [
  "bin",
  "@leonhardthust/frontend-vibeshell",
  "frontend-vibeshell",
]);
const cli = realpathSync(
  values["shell-root"] ? path.resolve(values["shell-root"], "dist/server/cli.js") : installed,
);
// Each supported release names its IPC shutdown message after its short CLI alias.
const manifest = JSON.parse(readFileSync(path.resolve(cli, "../../../package.json"), "utf8"));
const alias = Object.keys(manifest.bin).find((name) => name !== "frontend-vibeshell");
if (!alias) throw Error("Missing workbench CLI alias");
const target = `http://127.0.0.1:${docsPort}/?lang=${values.lang}#${values.route}`;
const args = ["--workspace", root, "--target", target, "--port", String(port)];
for (const option of ["backend", "data-dir"]) {
  if (values[option]) args.push(`--${option}`, values[option]);
}

// Keep the external visitor's credential out of Vite, the workbench and its children.
delete process.env.DEV_SHELL_AGENT_TOKEN;
const docs = await createServer({
  configFile: path.join(root, "docs/vite.config.ts"),
  server: { host: "127.0.0.1", port: docsPort, strictPort: true },
});
let child;
let stopping = false;
function stop() {
  if (stopping) return;
  stopping = true;
  if (child?.connected)
    child.send(`${alias}:shutdown`, (error) => {
      if (error && child.exitCode === null) child.kill();
    });
}
for (const signal of ["SIGINT", "SIGTERM", "disconnect"]) process.once(signal, stop);
try {
  const { getDocsRoute } = await docs.ssrLoadModule("/site/src/data/docs-routes.ts");
  if (!getDocsRoute(values.route)) throw Error("Unknown docs route");
  await docs.listen();
  console.log(`Docs: ${target}`);
  if (!stopping) {
    child = fork(cli, args, { cwd: root, env: { ...process.env, DEV_SHELL_HOST: "127.0.0.1" } });
    const [code] = await once(child, "exit");
    process.exitCode = code ?? (stopping ? 0 : 1);
  }
} finally {
  await docs.close();
}

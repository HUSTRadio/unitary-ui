// @vitest-environment node
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { expect, test } from "vitest";
import { createServer, normalizePath, type ViteDevServer } from "vite";
import styleguideConfig from "../vite.config";

test("dev watching skips local artifacts while retaining source and versioned agent files", async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), "unitary-dev-watch-"));
  const ignored = [".scratch", ".workbuddy", ".hermes", ".superpowers", ".codex", ".codebuddy", ".pnpm-store"];
  const sources = ["src", "docs/site/src", "public", ".agents"];
  let server: ViteDevServer | undefined;
  try {
    for (const directory of [...ignored.map((name) => `${name}/snapshot/src`), ...sources]) {
      await mkdir(path.join(root, directory), { recursive: true });
      await writeFile(path.join(root, directory, "fixture.ts"), "export const value = 1;\n");
    }
    const devServer = await createServer({
      configFile: false,
      root,
      server: { ...styleguideConfig.server, middlewareMode: true },
      optimizeDeps: { noDiscovery: true, include: [] },
    });
    server = devServer;
    const watcher = devServer.watcher;
    const watchedDirectories = () => Object.fromEntries(Object.entries(watcher.getWatched())
      .map(([directory, files]) => [normalizePath(path.relative(root, directory)), files]));
    // Chokidar can emit ready before all nested directory reads have settled.
    await expect.poll(() => sources.every((directory) =>
      watchedDirectories()[directory]?.includes("fixture.ts"))).toBe(true);
    const watched = watchedDirectories();
    const directories = Object.keys(watched);
    for (const name of ignored) {
      expect(directories.some((directory) => directory === name || directory.startsWith(`${name}/`)), name).toBe(false);
    }
    for (const directory of sources) {
      expect(watched[directory], directory).toContain("fixture.ts");
    }

    const source = path.join(root, "src/fixture.ts");
    await devServer.transformRequest("/src/fixture.ts");
    const changed = new Promise<string>((resolve) => watcher.once("change", resolve));
    await writeFile(source, "export const value = 2;\n");
    expect(normalizePath(await changed)).toBe(normalizePath(source));
    await expect.poll(async () => (await devServer.transformRequest("/src/fixture.ts"))?.code)
      .toContain("value = 2");
  } finally {
    await server?.close();
    await rm(root, { recursive: true, force: true });
  }
});

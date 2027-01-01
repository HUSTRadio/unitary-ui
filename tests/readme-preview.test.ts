// @vitest-environment node
import { readFileSync } from "node:fs";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startPreview } from "../scripts/capture-readme-screenshots.mjs";
import { buildReadmePreview, cleanupReadmePreview } from "../scripts/lib/readme-preview.mjs";

let fixture: string;
let root: string;
const previews: string[] = [];

beforeEach(async () => {
  fixture = await fs.mkdtemp(path.join(os.tmpdir(), "unitary-preview-test-"));
  root = path.join(fixture, "repo with spaces & $(literal)");
  const executableDirectory = path.join(root, "node_modules", "vite");
  await fs.mkdir(executableDirectory, { recursive: true });
  await fs.writeFile(
    path.join(executableDirectory, "package.json"),
    JSON.stringify({ bin: { vite: "vite.mjs" } }),
  );
  await fs.writeFile(
    path.join(executableDirectory, "vite.mjs"),
    `import fs from "node:fs/promises";
import path from "node:path";
const args = process.argv.slice(2);
const outDir = args[args.indexOf("--outDir") + 1];
const settings = JSON.parse(await fs.readFile("scenario.json", "utf8"));
await fs.appendFile("invocations.jsonl", JSON.stringify({ args, cwd: process.cwd(), executable: process.execPath }) + "\\n");
if (settings.empty) process.exit(0);
await fs.writeFile(path.join(outDir, "index.html"), settings.content);
if (settings.fail) {
  console.log("build fixture reached output");
  console.error("build fixture failed deliberately");
  process.exit(23);
}
`,
  );
  await scenario({ content: "fresh preview" });
});

afterEach(async () => {
  vi.restoreAllMocks();
  for (const directory of previews.splice(0)) await cleanupReadmePreview(directory);
  if (
    !path.isAbsolute(fixture) ||
    path.dirname(path.resolve(fixture)) !== path.resolve(os.tmpdir()) ||
    !path.basename(fixture).startsWith("unitary-preview-test-")
  ) {
    throw new Error("Refusing to remove an unexpected test fixture directory");
  }
  await fs.rm(fixture, { recursive: true, force: true });
});

async function scenario(settings: { content?: string; fail?: boolean; empty?: boolean }) {
  await fs.writeFile(path.join(root, "scenario.json"), JSON.stringify(settings));
}

async function invocations(): Promise<{ args: string[]; cwd: string; executable: string }[]> {
  return (await fs.readFile(path.join(root, "invocations.jsonl"), "utf8"))
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
}

async function preview() {
  const directory = await buildReadmePreview(root);
  previews.push(directory);
  return directory;
}

describe("fresh production README previews", () => {
  it("runs the owned package executable with literal argv and preserves existing outputs", async () => {
    for (const name of ["dist", "lib", "package"]) {
      await fs.mkdir(path.join(root, name));
      await fs.writeFile(path.join(root, name, "sentinel"), "original output");
    }
    await fs.writeFile(path.join(root, ".env"), "original environment fixture");
    const directory = await preview();
    expect(path.isAbsolute(directory)).toBe(true);
    expect(path.dirname(directory)).toBe(await fs.realpath(os.tmpdir()));
    expect(await fs.readFile(path.join(directory, "index.html"), "utf8")).toBe("fresh preview");
    expect(await invocations()).toEqual([
      { args: ["build", "--config", "docs/vite.config.ts", "--outDir", directory], cwd: root, executable: process.execPath },
    ]);
    for (const name of ["dist", "lib", "package"]) {
      expect(await fs.readFile(path.join(root, name, "sentinel"), "utf8")).toBe("original output");
    }
    expect(await fs.readFile(path.join(root, ".env"), "utf8")).toBe("original environment fixture");
  });

  it("builds each request in a new directory and cleans only the selected successful preview", async () => {
    const first = await preview();
    await scenario({ content: "next preview" });
    const second = await preview();
    expect(first).not.toBe(second);
    expect(await fs.readFile(path.join(first, "index.html"), "utf8")).toBe("fresh preview");
    expect(await fs.readFile(path.join(second, "index.html"), "utf8")).toBe("next preview");
    await cleanupReadmePreview(second);
    await cleanupReadmePreview(second);
    await expect(fs.stat(second)).rejects.toMatchObject({ code: "ENOENT" });
    expect(await fs.readFile(path.join(first, "index.html"), "utf8")).toBe("fresh preview");
  });

  it("rejects failed builds with status and output, removes partial output, and never reuses a prior build", async () => {
    const first = await preview();
    await scenario({ content: "partial output", fail: true });
    await expect(buildReadmePreview(root)).rejects.toThrow(
      /README preview build failed \(exit 23\)[\s\S]*reached output[\s\S]*failed deliberately/,
    );
    const attempts = await invocations();
    const failed = attempts[1].args.at(-1)!;
    expect(failed).not.toBe(first);
    await expect(fs.stat(failed)).rejects.toMatchObject({ code: "ENOENT" });
    expect(await fs.readFile(path.join(first, "index.html"), "utf8")).toBe("fresh preview");
    await scenario({ content: "successful retry" });
    const retry = await preview();
    expect(retry).not.toBe(failed);
    expect(retry).not.toBe(first);
    expect(await fs.readFile(path.join(retry, "index.html"), "utf8")).toBe("successful retry");
  });

  it("rejects a successful command without a generated entry and removes its empty output", async () => {
    await scenario({ empty: true });
    await expect(buildReadmePreview(root)).rejects.toMatchObject({ code: "ENOENT" });
    const [{ args }] = await invocations();
    await expect(fs.stat(args.at(-1)!)).rejects.toMatchObject({ code: "ENOENT" });
  });

  it("bounds simultaneous module fetches across the README capture", async () => {
    const server = await startPreview({ root });
    let pending = 0;
    let peak = 0;
    const request = {
      async fetch() {
        peak = Math.max(peak, ++pending);
        await new Promise(resolve => setImmediate(resolve));
        pending--;
        return { dispose() {} };
      },
      async fulfill() {},
    };
    try {
      await server.attach({
        route: async (_url: string, handle: (route: typeof request) => Promise<void>) => {
          await Promise.all(Array.from({ length: 64 }, () => handle(request)));
        },
      });
      expect(peak).toBe(16);
      expect(pending).toBe(0);
    } finally {
      await server.close();
    }
  });

  it("closes the server and removes only its own build on success or startup failure", async () => {
    const first = await preview();
    const previewServer = await startPreview({ root });
    const second = (await invocations())[1].args.at(-1)!;
    try {
      expect(await (await fetch(previewServer.url)).text()).toBe("fresh preview");
    } finally {
      await previewServer.close();
    }
    await expect(fs.stat(second)).rejects.toMatchObject({ code: "ENOENT" });
    const startupError = Object.assign(new Error("listen EADDRINUSE"), { code: "EADDRINUSE" });
    const serve = vi.fn(async (directory: string) => {
      expect(readFileSync(path.join(directory, "index.html"), "utf8")).toBe("fresh preview");
      throw startupError;
    });
    await expect(startPreview({ root, serve })).rejects.toBe(startupError);
    expect(serve).toHaveBeenCalledOnce();
    const failed = serve.mock.calls[0][0];
    expect(failed).not.toBe(first);
    await expect(fs.stat(failed)).rejects.toMatchObject({ code: "ENOENT" });
    expect(await fs.readFile(path.join(first, "index.html"), "utf8")).toBe("fresh preview");
  });

  it("cleans the fresh directory when the package command cannot be resolved", async () => {
    await fs.rm(path.join(root, "node_modules", "vite", "package.json"));
    const created = vi.spyOn(fs, "mkdtemp");
    await expect(buildReadmePreview(root)).rejects.toMatchObject({ code: "ENOENT" });
    expect(created).toHaveBeenCalledOnce();
    const directory = await created.mock.results[0].value;
    await expect(fs.stat(directory)).rejects.toMatchObject({ code: "ENOENT" });
  });

  it("refuses arbitrary directories, prefix lookalikes, descendants and relative paths", async () => {
    const directory = await preview();
    const lookalike = path.join(fixture, "unitary-readme-preview-lookalike");
    const child = path.join(directory, "child");
    await fs.mkdir(lookalike);
    await fs.writeFile(path.join(lookalike, "sentinel"), "must survive");
    await fs.mkdir(child);
    for (const target of [os.tmpdir(), root, lookalike, child, path.basename(directory)]) {
      await expect(cleanupReadmePreview(target)).rejects.toThrow(/owned|unowned/);
    }
    expect(await fs.readFile(path.join(lookalike, "sentinel"), "utf8")).toBe("must survive");
    expect((await fs.stat(child)).isDirectory()).toBe(true);
  });

  it("refuses a symlink replacing an owned build directory without touching its target", async () => {
    const directory = await preview();
    const saved = path.join(fixture, "saved-preview");
    const outside = path.join(fixture, "outside");
    await fs.mkdir(outside);
    await fs.writeFile(path.join(outside, "sentinel"), "must survive");
    await fs.rename(directory, saved);
    try {
      await fs.symlink(outside, directory, process.platform === "win32" ? "junction" : "dir");
      await expect(cleanupReadmePreview(directory)).rejects.toThrow("replaced");
      expect(await fs.readFile(path.join(outside, "sentinel"), "utf8")).toBe("must survive");
    } finally {
      await fs.unlink(directory);
      await fs.rename(saved, directory);
    }
  });
});

import fs from "node:fs";
import path from "node:path";
import { afterEach, expect, it, vi } from "vitest";
import { characterTools, replaceCharacterFiles, withCharacterWorkspace } from "../scripts/hitu/character-tools.mjs";
import { startDocsPreview } from "../scripts/lib/docs-preview.mjs";

afterEach(() => vi.restoreAllMocks());

it("cleans its owned workspace after success and failure", async () => {
  let owned = "";
  await withCharacterWorkspace(async (directory: string) => {
    owned = directory;
    fs.writeFileSync(path.join(directory, "partial"), "partial");
  });
  expect(fs.existsSync(owned)).toBe(false);
  await expect(withCharacterWorkspace(async (directory: string) => {
    owned = directory;
    fs.writeFileSync(path.join(directory, "partial"), "partial");
    throw new Error("Failed export");
  })).rejects.toThrow("Failed export");
  expect(fs.existsSync(owned)).toBe(false);
});

it("reads every staged output before replacing canonical files", async () => {
  await withCharacterWorkspace(async (directory: string) => {
    const source = path.join(directory, "source"), target = path.join(directory, "target");
    fs.writeFileSync(source, "new"); fs.writeFileSync(target, "accepted");
    expect(() => replaceCharacterFiles([[source, target], [path.join(directory, "missing"), target]])).toThrow();
    expect(fs.readFileSync(target, "utf8")).toBe("accepted");
  });
});

it("rolls back prior replacements when a later write fails", async () => {
  await withCharacterWorkspace(async (directory: string) => {
    const source = path.join(directory, "source"), first = path.join(directory, "first"), second = path.join(directory, "second");
    fs.writeFileSync(source, "new"); fs.writeFileSync(first, "accepted"); fs.writeFileSync(second, "old");
    const write = fs.writeFileSync;
    let failed = false;
    vi.spyOn(fs, "writeFileSync").mockImplementation((file, ...args) => {
      if (file === second && !failed) { failed = true; throw new Error("Disk failure"); }
      return write(file, ...args);
    });
    expect(() => replaceCharacterFiles([[source, first], [source, second]])).toThrow("Disk failure");
    expect(fs.readFileSync(first, "utf8")).toBe("accepted");
    expect(fs.readFileSync(second, "utf8")).toBe("old");
  });
});

it("rejects unsupported commands before invoking external authoring tools", async () => {
  await expect(characterTools("publish")).rejects.toThrow("Expected build, check or export-rev");
  await expect(characterTools("check", { previews: true })).rejects.toThrow("--previews");
});

it("releases preview connections and its port after an interrupted review", async () => {
  await withCharacterWorkspace(async (directory: string) => {
    fs.writeFileSync(path.join(directory, "index.html"), "preview");
    const preview = await startDocsPreview(directory);
    const port = Number(new URL(preview.url).port);
    try {
      expect(await (await fetch(preview.url)).text()).toBe("preview");
      throw new Error("Review interrupted");
    } catch (error) { expect((error as Error).message).toBe("Review interrupted"); }
    finally { await preview.close(); }
    const retry = await startDocsPreview(directory, port);
    await retry.close();
  });
});

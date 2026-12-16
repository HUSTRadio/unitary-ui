// @vitest-environment node
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { beginCorpusCheck } from "../scripts/lib/corpus-evidence.mjs";

const guide = "docs/site/src/content/component-guides/guides-01.ts";
const page = "docs/llm/pages/en-US/components/button.md";
const cache = ".scratch/verification/corpus-v1.json";
let root: string;

function save(file: string, data: string) {
  mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  writeFileSync(path.join(root, file), data);
}
function git(...args: string[]) {
  execFileSync(
    "git",
    [
      "-c",
      "user.email=test@example.com",
      "-c",
      "user.name=Test",
      "-c",
      "commit.gpgsign=false",
      ...args,
    ],
    { cwd: root },
  );
}

beforeEach(() => {
  vi.stubEnv("CI", undefined);
  root = mkdtempSync(path.join(os.tmpdir(), "unitary-corpus-"));
  git("init", "-q");
  save(".gitignore", ".scratch/\n*.log\n");
  save(guide, "before");
  save("docs/llm/index.json", "{}");
  save(page, "verified");
  save("pnpm-lock.yaml", "first");
});
afterEach(() => {
  vi.unstubAllEnvs();
  rmSync(root, { recursive: true, force: true });
});

describe("local corpus evidence", () => {
  it("requires a full success but can reuse the same bytes after committing", () => {
    expect(beginCorpusCheck(root, true)?.hit).toBe(false);
    beginCorpusCheck(root, false)!.record();
    git("add", ".");
    git("commit", "-qm", "docs: corpus");
    expect(beginCorpusCheck(root, true)?.hit).toBe(true);
    // A failed/interrupted fresh check cannot leave an apparent success.
    expect(beginCorpusCheck(root, false)?.hit).toBe(false);
    expect(beginCorpusCheck(root, true)?.hit).toBe(false);
  });
  it.each([
    "src/index.ts",
    "docs/site/src/data/components.ts",
    "docs/vite.config.ts",
    "scripts/generate-llm-docs.ts",
    "scripts/lib/docs-corpus-scope.ts",
    "pnpm-lock.yaml",
    "docs/.env.local",
  ])("invalidates shared input %s", (file) => {
    beginCorpusCheck(root, false)!.record();
    save(file, "changed");
    expect(beginCorpusCheck(root, true)).toMatchObject({ hit: false, baseline: undefined });
  });
  it.each(["docs/llm/index.json", page, "docs/llm/pages/ignored.log", guide])(
    "never accepts unverified changes to %s",
    (file) => {
      beginCorpusCheck(root, false)!.record();
      save(file, "changed");
      const next = beginCorpusCheck(root, true)!;
      expect(next.hit).toBe(false);
      expect(next.baseline.guides[guide]).toBe("before");
      expect(next.baseline.pageHashes[page]).toMatch(/^[a-f0-9]{64}$/);
    },
  );
  it("rejects corrupt, incomplete or modified evidence", () => {
    beginCorpusCheck(root, false)!.record();
    const old = JSON.parse(readFileSync(path.join(root, cache), "utf8"));
    for (const invalid of [
      "{",
      "{}",
      JSON.stringify({ ...old, result: "failed" }),
      JSON.stringify({ ...old, data: { ...old.data, pageHashes: {} } }),
    ]) {
      save(cache, invalid);
      expect(beginCorpusCheck(root, true)).toMatchObject({ hit: false, baseline: undefined });
    }
  });
  it("disables CI reuse and invalidates environment changes without persisting values", () => {
    vi.stubEnv("VITE_TEST_MARKER", "private-test-marker");
    beginCorpusCheck(root, false)!.record();
    expect(readFileSync(path.join(root, cache), "utf8")).not.toContain("private-test-marker");
    vi.stubEnv("CI", "true");
    expect(beginCorpusCheck(root, true)).toBeUndefined();
    vi.stubEnv("CI", undefined);
    vi.stubEnv("VITE_TEST_MARKER", "new");
    expect(beginCorpusCheck(root, true)?.baseline).toBeUndefined();
  });
  it("rejects both partial and full checks when inputs change mid-run", () => {
    const check = beginCorpusCheck(root, false)!;
    save(guide, "different");
    expect(check.confirm).toThrow("inputs changed");
    expect(check.record).toThrow("inputs changed");
    expect(beginCorpusCheck(root, true)?.baseline).toBeUndefined();
  });
});

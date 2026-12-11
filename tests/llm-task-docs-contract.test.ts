import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fragmentPaths = [
  ".agents/policies/safety.md",
  ".agents/policies/git.md",
  ".agents/policies/documentation.md",
  ".agents/tasks/docs-update/prompt.md",
];

function read(relativePath: string): string {
  return readFileSync(path.join(root, relativePath), "utf8");
}

function expectLiteralDiscovery(content: string): void {
  expect(content).toContain(".agents/registry.json");
  expect(content).toContain(".agents/tasks/docs-update/task.json");
  let cursor = -1;
  for (const fragmentPath of fragmentPaths) {
    const next = content.indexOf(fragmentPath);
    expect(next, fragmentPath).toBeGreaterThan(cursor);
    cursor = next;
  }
}

describe("LLM task documentation contract", () => {
  it("provides bilingual task-package documentation", () => {
    expect(existsSync(path.join(root, ".agents", "README.md"))).toBe(true);
    expect(existsSync(path.join(root, ".agents", "README.en.md"))).toBe(true);
    expect(read(".agents/README.md")).toContain("README.en.md");
    expect(read(".agents/README.en.md")).toContain("README.md");
  });

  it("lets an LLM discover prompt fragments from AGENTS.md without running a command", () => {
    const agents = read("AGENTS.md");
    expectLiteralDiscovery(agents);
    expect(agents).toContain("No command is required to discover these prompt paths");
    expect(agents).toContain("Read the `promptFragments` array in order");
  });

  it("gives maintainers both command modes and points agents to AGENTS.md", () => {
    for (const relativePath of [".agents/README.md", ".agents/README.en.md"]) {
      const readme = read(relativePath);
      expect(readme, relativePath).toContain("../AGENTS.md");
      expect(readme, relativePath).toContain("pnpm run llm -- docs-update --dry-run");
      expect(readme, relativePath).toContain("pnpm run llm -- docs-update --manual");
      for (const fragmentPath of fragmentPaths) {
        expect(readme, relativePath).not.toContain(fragmentPath);
      }
    }
  });

  it("keeps human-facing READMEs concise while linking the task package from corpus documentation", () => {
    for (const relativePath of ["README.md", "README.en.md"]) {
      const readme = read(relativePath);
      expect(readme, relativePath).not.toMatch(/AGENTS\.md|\.agents\/README/);
    }

    for (const relativePath of ["docs/llm/README.md", "docs/llm/README.en.md"]) {
      expect(read(relativePath), relativePath).toContain(".agents/README");
    }
  });

  it("records the migration without retaining legacy configuration paths", () => {
    for (const relativePath of ["CHANGELOG.md", "CHANGELOG.en.md"]) {
      const changelog = read(relativePath);
      expect(changelog).toContain(".agents/registry.json");
      expect(changelog).not.toContain("docs-agent.config.json");
      expect(changelog).not.toContain("docs/llm/update-prompt.md");
    }
  });
});

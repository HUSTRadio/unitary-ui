// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { LOCKED_PACKAGE_SCRIPTS } from "../scripts/lib/locked-package-scripts.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(rel: string): string {
  const filePath = path.join(ROOT, rel);
  expect(existsSync(filePath), `${rel} 必须存在`).toBe(true);
  return readFileSync(filePath, "utf8");
}

function screenshotPaths(markdown: string): string[] {
  return [...markdown.matchAll(/!\[[^\]]*\]\((images\/styleguide\/[^)]+)\)/g)].map(
    (match) => match[1],
  );
}

function screenshotRows(markdown: string): string[] {
  const start = "<!-- STYLEGUIDE_SCREENSHOTS_START -->";
  const end = "<!-- STYLEGUIDE_SCREENSHOTS_END -->";
  const block = markdown.slice(markdown.indexOf(start), markdown.indexOf(end));
  return block.split("\n").filter((line) => /^\| .+ \| !\[/.test(line));
}

describe("README 示例截图生成合同", () => {
  it("提供生成与只读漂移检查命令，但不要求 README 用户执行", () => {
    const pkg = JSON.parse(read("package.json")) as { scripts?: Record<string, string> };
    expect(pkg.scripts?.["docs:readme:screenshots"]).toBe(
      "node scripts/run-locked-script.mjs docs:readme:screenshots",
    );
    expect(pkg.scripts?.["docs:readme:screenshots:check"]).toBe(
      "node scripts/run-locked-script.mjs docs:readme:screenshots:check",
    );
    expect(LOCKED_PACKAGE_SCRIPTS["docs:readme:screenshots"].steps).toEqual([
      ["node", "scripts/capture-readme-screenshots.mjs"],
    ]);
    expect(LOCKED_PACKAGE_SCRIPTS["docs:readme:screenshots:check"].steps).toEqual([
      ["node", "scripts/capture-readme-screenshots.mjs", "--check"],
    ]);

    expect(read("README.md")).not.toContain("vp run docs:readme:screenshots");
    expect(read("README.en.md")).not.toContain("vp run docs:readme:screenshots");
    expect(read("AGENTS.md")).toContain("pnpm run docs:readme:screenshots:check");
  });

  it("双语 README 为每个示例展示同一组明暗截图", () => {
    const zh = read("README.md");
    const en = read("README.en.md");
    const zhPaths = screenshotPaths(zh);
    const enPaths = screenshotPaths(en);

    expect(zh).toContain("<!-- STYLEGUIDE_SCREENSHOTS_START -->");
    expect(zh).toContain("<!-- STYLEGUIDE_SCREENSHOTS_END -->");
    expect(en).toContain("<!-- STYLEGUIDE_SCREENSHOTS_START -->");
    expect(en).toContain("<!-- STYLEGUIDE_SCREENSHOTS_END -->");
    expect(enPaths).toEqual(zhPaths);
    expect(screenshotRows(zh).length).toBeGreaterThan(0);
    expect(screenshotRows(en)).toHaveLength(screenshotRows(zh).length);
    expect(zhPaths).toHaveLength(screenshotRows(zh).length * 2);
    expect(new Set(zhPaths).size).toBe(zhPaths.length);
    for (const [index, imagePath] of zhPaths.entries()) {
      if (index % 2 === 0) {
        expect(imagePath).toMatch(/-light\.png$/);
        expect(zhPaths[index + 1]).toBe(imagePath.replace(/-light\.png$/, "-dark.png"));
      }
      expect(existsSync(path.join(ROOT, imagePath)), `${imagePath} 必须存在`).toBe(true);
    }
  });

  it("双语 README 提供语言入口且不包含代理指令", () => {
    const zh = read("README.md");
    const en = read("README.en.md");
    expect(zh.split("\n").slice(0, 8)).toContain("[English](./README.en.md)");
    expect(en.split("\n").slice(0, 8)).toContain("[简体中文](./README.md)");
    for (const readme of [zh, en]) {
      expect(readme).not.toMatch(/To LLM Agents|## LLM \/ AI agent usage/);
    }
  });
});

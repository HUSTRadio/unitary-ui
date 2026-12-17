// @vitest-environment node
import { describe, expect, it } from "vitest";

import {
  classifyScreenshotImpact,
  documentationPlan,
  parseAngularCommit,
} from "../scripts/lib/pre-push-classifier.mjs";

describe("pre-push Angular Commit 与截图影响分类", () => {
  it("解析 Angular Commit Convention 的 type、scope 与 breaking 标记", () => {
    expect(parseAngularCommit("feat(ui)!: 调整应用外壳")).toEqual({
      type: "feat",
      scope: "ui",
      breaking: true,
    });
    expect(parseAngularCommit("docs: 更新说明\n\nBREAKING CHANGE: 新入口")).toEqual({
      type: "docs",
      scope: "",
      breaking: true,
    });
    expect(parseAngularCommit("not conventional")).toBeNull();
  });

  it("真实视觉路径始终触发截图检查，不依赖提交信息是否正确", () => {
    for (const changedPath of [
      "docs/index.html",
      "docs/vite.config.ts",
      "docs/site/src/App.tsx",
      "docs/site/src/index.css",
      "docs/site/src/components/patterns/form.tsx",
      "docs/site/src/data/docs-routes.ts",
      "docs/site/src/components/patterns/workflows.tsx",
      "docs/site/src/i18n/catalog.ts",
      "scripts/lib/docs-preview.mjs",
      "src/components/ui/button.tsx",
      "src/lib/theme.ts",
      "public/fonts/oppo-sans-l1-vf.woff2",
      "public/gallery-coast.svg",
      "docs/site/build/example-source-plugin.ts",
      "package.json",
    ]) {
      expect(
        classifyScreenshotImpact({
          changedPaths: [changedPath],
          commits: ["chore: misc"],
        }),
        changedPath,
      ).toMatchObject({ required: true, pathMatch: true });
    }
  });

  it("提交元数据只提供诊断信号，不能覆盖权威路径判断", () => {
    for (const subject of [
      "feat(ui): add panel",
      "fix(component): correct button",
      "style(theme): tune dark colors",
      "refactor(styleguide): split examples",
    ]) {
      expect(
        classifyScreenshotImpact({
          changedPaths: ["tests/parser.test.ts"],
          commits: [subject],
        }),
      ).toEqual({ required: false, pathMatch: false, commitMatch: true });
    }
  });

  it("非视觉提交在无影响路径时跳过截图检查", () => {
    expect(
      classifyScreenshotImpact({
        changedPaths: ["tests/parser.test.ts"],
        commits: ["test(parser): add coverage"],
      }),
    ).toEqual({ required: false, pathMatch: false, commitMatch: false });
  });
});

describe("deterministic documentation checks", () => {
  it.each([
    ["src/components/ui/button.tsx", true, true, true],
    ["docs/site/src/content/component-guides/guides-03.ts", true, false, true],
    ["docs/site/src/examples/motion/default.example.tsx", true, true, true],
    ["docs/llm/pages/en-US/components/button.md", true, false, true],
    ["docs/llm/index.json", true, false, true],
    ["scripts/generate-llm-docs.ts", true, false, true],
    ["scripts/lib/readme-preview.mjs", false, true, false],
    ["scripts/lib/docs-corpus-scope.ts", true, false, true],
    ["pnpm-lock.yaml", true, true, true],
    ["README.en.md", false, true, true],
    ["CHANGELOG.md", false, false, true],
    [".agents/tasks/docs-update/prompt.md", false, false, true],
    ["tests/parser.test.ts", false, false, false],
    ["tests/helpers/component-props.ts", false, false, true],
  ])("%s", (file, corpus, screenshots, contracts) => {
    const plan = documentationPlan([file]);
    expect(plan.corpus).toBe(corpus);
    expect(plan.tests.length > 0).toBe(contracts);
    expect(classifyScreenshotImpact({ changedPaths: [file], commits: [] }).required).toBe(
      screenshots,
    );
  });

  it("compiles public examples when their source or API changes, without slowing down prose edits", () => {
    for (const file of [
      "src/lib/index.ts",
      "src/components/ui/input.tsx",
      "docs/site/src/examples/registry.ts",
    ]) {
      expect(documentationPlan([file]).tests).toContain("tests/showcode-typecheck.test.ts");
    }
    expect(
      documentationPlan(["docs/site/src/content/component-guides/guides-03.ts"]).tests,
    ).not.toContain("tests/showcode-typecheck.test.ts");
  });

  it("checks agent metadata only for changes to that tooling", () => {
    const docs = documentationPlan(["docs/site/src/data/components.ts"]);
    expect(docs.tasks).toBe(false);
    expect(docs.tests).not.toContain("tests/ai-docs-prompt-contract.test.ts");
    expect(documentationPlan([".agents/runner.config.json"]).tasks).toBe(true);
    const mixed = documentationPlan([".agents/runner.config.json", "src/index.ts", "CHANGELOG.md"]);
    expect(new Set(mixed.tests).size).toBe(mixed.tests.length);
    expect(mixed.tests).toEqual(
      expect.arrayContaining([
        "tests/ai-docs-prompt-contract.test.ts",
        "tests/component-api-registry.test.ts",
        "tests/changelog-contract.test.ts",
      ]),
    );
  });
});

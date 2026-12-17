const SCREENSHOT_PATH_PATTERNS = [
  /^src\//,
  /^public\//,
  /^(?:index\.html|package\.json|pnpm-lock\.yaml)$/,
  /^(?:vite|tailwind|postcss)\.config\.[cm]?[jt]s$/,
  /^images\/styleguide\//,
  /^scripts\/capture-readme-screenshots\.mjs$/,
  /^scripts\/lib\/(?:readme-screenshots|readme-preview|docs-preview|package-command|package-script-lock)\.mjs$/,
  /^docs\/(?:index\.html|package\.json|tsconfig(?:\.[^.]+)?\.json|vite\.config\.[cm]?[jt]s)$/,
  /^docs\/site\/(?:build\/|tsconfig(?:\.[^.]+)?\.json|src\/(?!__tests__\/|content\/component-guides\/))/,
  /^(?:pnpm-workspace\.yaml|tsconfig(?:\.[^.]+)?\.json)$/,
  /^README(?:\.en)?\.md$/,
];

const VISUAL_TYPES = new Set(["feat", "fix", "style", "refactor"]);
const VISUAL_SCOPES = new Set(["ui", "component", "components", "theme", "styleguide"]);

export function parseAngularCommit(message) {
  const firstLine = String(message).split(/\r?\n/, 1)[0];
  const match = /^(?<type>[a-z]+)(?:\((?<scope>[^)]+)\))?(?<bang>!)?:\s+.+$/.exec(firstLine);
  if (!match?.groups) return null;
  return {
    type: match.groups.type,
    scope: match.groups.scope ?? "",
    breaking: Boolean(match.groups.bang) || /(?:^|\n)BREAKING CHANGE:\s+/m.test(String(message)),
  };
}

export function classifyScreenshotImpact({ changedPaths, commits }) {
  const pathMatch = changedPaths.some(affectsScreenshots);
  const commitMatch = commits.some((message) => {
    const parsed = parseAngularCommit(message);
    if (!parsed) return false;
    return VISUAL_TYPES.has(parsed.type) && VISUAL_SCOPES.has(parsed.scope);
  });
  return { required: pathMatch, pathMatch, commitMatch };
}

export function affectsScreenshots(file) {
  return SCREENSHOT_PATH_PATTERNS.some((pattern) => pattern.test(file.replaceAll("\\", "/")));
}

export const SCREENSHOT_IMPACT_PATTERNS = SCREENSHOT_PATH_PATTERNS;

// These are build inputs, independent of the optional agent's write permissions.
const corpusFiles = new Set([
  "pnpm-lock.yaml",
  "pnpm-workspace.yaml",
  ".npmrc",
  "scripts/generate-llm-docs.ts",
  "scripts/run-locked-script.mjs",
  "scripts/lib/llm-html.ts",
  "scripts/lib/docs-preview.mjs",
  "scripts/lib/docs-corpus-scope.ts",
  "scripts/lib/corpus-evidence.mjs",
  "scripts/lib/verification-context.mjs",
  "scripts/lib/pre-push-classifier.mjs",
  "scripts/lib/package-command.mjs",
  "scripts/lib/package-script-lock.mjs",
  "scripts/lib/locked-package-scripts.mjs",
]);

export function affectsCorpus(file) {
  return (
    corpusFiles.has(file) ||
    /^(?:src|public|docs\/site|docs\/llm|patches)\//.test(file) ||
    /^(?:docs\/)?(?:index\.html|package\.json|tsconfig(?:\.[\w-]+)?\.json|(?:vite|postcss|tailwind)\.config\.[cm]?[jt]s|\.oxfmtrc(?:\.jsonc?)?|\.editorconfig)$/.test(
      file,
    )
  );
}

const api = "tests/component-api-registry.test.ts";
const componentTests = [
  api,
  "tests/component-doc-completeness.test.ts",
  "tests/docs-i18n-parity.test.ts",
  "tests/library-docs-export-parity.test.ts",
];
const exampleTests = ["tests/showcode-coverage.test.ts", "tests/showcode-typecheck.test.ts"];
const changelog = "tests/changelog-contract.test.ts";
const corpus = "tests/llm-docs-export.test.ts";
const prompt = "tests/ai-docs-prompt-contract.test.ts";

export function documentationPlan(paths) {
  const tests = new Set();
  let capture = false;
  let tasks = false;
  for (const file of paths) {
    if (affectsCorpus(file)) {
      capture = true;
      tests.add(corpus);
      if (!file.startsWith("docs/llm/")) {
        for (const test of componentTests) tests.add(test);
        tests.add(changelog);
      }
    }
    if (
      /^(?:(?:README|CHANGELOG|CREDITS|THIRD_PARTY_NOTICES)(?:\.en)?\.md|tests\/fixtures\/npm-publications\.json)$/.test(
        file,
      )
    ) {
      tests.add(changelog);
    }
    if (
      /^(?:\.agents\/|AGENTS\.md$|scripts\/(?:run-llm-task|ai-docs-pre-push|lib\/llm-task-[\w-]+)\.mjs$)/.test(
        file,
      )
    ) {
      tasks = true;
      tests.add(prompt);
    }
    // Type-check what consumers can copy when the examples or their API change.
    if (
      /^(?:src\/(?:components|lib|types)\/|docs\/site\/(?:src\/examples|build)\/|tests\/audit\/showcode|docs\/llm\/pages\/[^/]+\/api\/color-schemes\.md$)/.test(
        file,
      ) ||
      ["package.json", "pnpm-lock.yaml", "tsconfig.lib.json"].includes(file)
    ) {
      for (const test of exampleTests) tests.add(test);
    }
    if (/^tests\/helpers\/component-(?:props|api-exceptions)\.ts$/.test(file)) tests.add(api);
    if (
      /^(?:\.githooks\/pre-push|scripts\/(?:lib\/)?pre-push(?:-classifier|-context)?\.mjs)$/.test(
        file,
      )
    ) {
      tests.add("tests/pre-push-classifier.test.ts");
      tests.add("tests/pre-push-context.test.ts");
      tests.add("tests/pre-push-orchestrator.test.ts");
    }
    if ([...componentTests, ...exampleTests, changelog, corpus, prompt].includes(file))
      tests.add(file);
  }
  return { tests: [...tests], tasks, corpus: capture };
}

export function affectsPush(file) {
  const plan = documentationPlan([file]);
  return affectsScreenshots(file) || plan.tests.length > 0;
}

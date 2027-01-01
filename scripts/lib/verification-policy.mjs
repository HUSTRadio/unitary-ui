import path from "node:path";
import { readFileSync } from "node:fs";
import { affectsScreenshots } from "./pre-push-classifier.mjs";

const names = (text) => text.trim().split(/\s+/);
const unitFiles = (text) => names(text).map((name) => `tests/${name}`);
const workflowFiles = (text) =>
  names(text).map((name) => `docs/site/src/components/patterns/${name}.tsx`);
const workflowInputs = workflowFiles("workflows form data-table workflow settings");

/** Explicit non-import inputs. Exact test identities make new opaque consumers fail closed. */
export const INDIRECT_INPUT_GROUPS = [
  {
    tests: unitFiles("devshell.test.ts"),
    inputs: ["scripts/*devshell*.mjs", "scripts/lib/devshell.mjs", "package.json", "src/components/ui/**", "docs/site/src/examples/**"],
  },
  { tests: unitFiles("select-consumer-contract.test.ts"), inputs: workflowFiles("form data-table settings") },
  { tests: unitFiles("table-consumers.test.ts"), inputs: [...workflowFiles("data-table"), "docs/site/src/components/docs-pages.tsx"] },
  { tests: unitFiles("dev-server-watch.test.ts"), inputs: ["docs/vite.config.ts"] },
  { tests: unitFiles("illustration-scene-sources.test.ts"), inputs: ["src/vendor/illustration/characters/**", "scripts/illustration/prepare-scene-characters.mjs", "scripts/illustration/review-scene-characters.mjs"] },
  { tests: unitFiles("illustration-scene.test.tsx"), inputs: ["src/vendor/hitu/scenes/**", "scripts/illustration/import-scene-artwork.mjs"] },
  { tests: unitFiles("poritos-casual-gait.test.ts"), inputs: ["src/vendor/hitu/characters/poritos-walk/**", "src/vendor/hitu/characters/haider-walk/walk-native.json", "scripts/hitu/author-poritos-casual-walk.mjs"] },
  { tests: unitFiles("illustration-artwork.test.tsx"), inputs: ["src/vendor/hitu/library/**", "scripts/illustration/import-hitu-artwork.mjs"] },
  {
    tests: unitFiles("hitu-production-tooling.test.ts hitu-preview-lifecycle.test.ts"),
    inputs: ["scripts/hitu/character-tools.mjs", "scripts/hitu/render-character-previews.mjs", "scripts/hitu/render-character-poster.mjs", "scripts/hitu/author-haider-transitions.mjs", "scripts/test-illustration-characters.mjs", "playwright.illustration.config.ts", "scripts/lib/docs-preview.mjs", "scripts/lib/docs-package-consumer.mjs", "scripts/lib/locked-package-scripts.mjs", "package.json"],
  },
  {
    tests: unitFiles("root-bundle-audit.test.ts"),
    inputs: ["scripts/audit-root-bundles.mjs", "scripts/lib/root-bundle-fixtures.mjs", "vite.lib.config.ts", "package.json"],
  },
  {
    tests: unitFiles("illustration-character-runtime.test.ts hitu-cc-assets.test.ts"),
    inputs: ["src/vendor/hitu/characters/expressive-character.riv", "src/vendor/hitu/characters/lottie-study/**", "src/vendor/hitu/characters/haider-walk/**", "src/vendor/hitu/characters/poritos-walk/**", "src/vendor/hitu/characters/poster.png", "src/vendor/illustration/characters/**", "CREDITS.md", "CREDITS.en.md", "THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.en.md"],
  },
  {
    tests: unitFiles("illustration-character-authoring.test.ts"),
    inputs: ["scripts/build-illustration-characters.mjs", "scripts/hitu/**", "src/vendor/hitu/characters/**"],
  },
  {
    tests: unitFiles("illustration-character-study.test.ts"),
    inputs: ["scripts/hitu/author-cc-character-study.mjs", "src/vendor/hitu/characters/expressive-study/**", "images/hitu-characters/study-*"],
  },
  {
    tests: unitFiles("illustration-character-lottie.test.ts"),
    inputs: ["scripts/hitu/bake-cc-character-lottie.mjs", "src/vendor/hitu/characters/lottie-study/**", "src/vendor/hitu/characters/expressive-study/exports/preview-watermarked.riv", "src/vendor/hitu/characters/expressive-study/exports/hello-shoulder-study.riv"],
  },
  {
    tests: unitFiles("motion-browser-tooling.test.ts playwright-discovery.test.ts"),
    inputs: ["playwright.motion.config.ts", "playwright.config.ts", "tsconfig.motion-tests.json", "scripts/test-motion-browsers.mjs", "scripts/lib/motion-browsers.mjs", "scripts/lib/locked-package-scripts.mjs", "scripts/lib/package-command.mjs", ".github/workflows/motion-browsers.yml", "tests/e2e/runtime-interactions.spec.ts", "tests/e2e/multi-select-keyboard.spec.ts", "tests/e2e/touch-targets.spec.ts", "tests/e2e/reduced-motion.spec.ts", "tests/e2e/fade-motion.spec.ts", "tests/e2e/carousel-variants.spec.ts", "tests/e2e/motion-chromium.spec.ts", "tests/e2e/helpers/motion.ts", "docs/site/build/motion-regression*", "docs/vite.config.ts", "package.json"],
  },
  {
    tests: unitFiles("glass-performance.test.ts"),
    inputs: ["scripts/audit-glass-performance.mjs", "scripts/lib/select-reopening.mjs", "scripts/lib/docs-preview.mjs", "src/styles/index.css", "docs/site/build/glass-regression*"],
  },
  {
    // M1-02: the responsive visibility contract couples styles with the surfaces that consume it.
    tests: unitFiles("responsive-visibility-contract.test.ts"),
    inputs: ["src/styles/**", "src/components/ui/site-navigation.tsx", "src/components/ui/browser.tsx", "src/components/ui/footer.tsx"],
  },
  {
    tests: unitFiles("select-reopening.test.ts"),
    inputs: ["scripts/diagnose-select-reopening.mjs", "scripts/lib/select-reopening.mjs", "docs/site/build/glass-regression*"],
  },
  {
    // M1-04: the budget contract reads the recorded fixture and the measuring
    // CLI, neither of which is a static import of the test.
    tests: unitFiles("package-budgets.test.ts"),
    inputs: ["tests/fixtures/package-budgets.json", "scripts/check-package-budgets.mjs"],
  },
  {
    tests: unitFiles("native-blur.test.ts native-capture.test.ts glass-native-tooling.test.ts"),
    inputs: ["scripts/lib/native-*.mjs", "scripts/capture-x11.py", "scripts/serve-docs-artifact.mjs", "playwright.glass-native.config.ts", "tests/native-glass/**", "tests/e2e/helpers/layout-matrix.ts", ".github/workflows/glass-native.yml"],
  },
  {
    tests: unitFiles("website-language.test.tsx website-tooling.test.ts website-verification.test.ts"),
    inputs: ["website/**", "scripts/dev-website.mjs", "scripts/lib/locked-package-scripts.mjs", "scripts/lib/verification*.mjs", "docs/vite.config.ts", "package.json", "pnpm-workspace.yaml", "pnpm-lock.yaml", "brand/**", ".github/workflows/**"],
  },
  {
    tests: unitFiles("templates-contract.test.ts templates-tooling.test.ts templates-markdown.test.tsx"),
    inputs: ["templates/**", "scripts/*template*", "scripts/lib/templates.mjs", "package.json", "pnpm-workspace.yaml", "pnpm-lock.yaml", "playwright*config*", ".github/workflows/**", "AGENTS.md", "README*.md"],
  },
  {
    tests: unitFiles("docs-public-imports.test.ts docs-preview.test.ts docs-package-consumer.test.ts library-build-boundary.test.ts"),
    inputs: ["docs/**", "src/**", "scripts/**", "package.json", "pnpm-lock.yaml", "pnpm-workspace.yaml", "*config*", ".github/workflows/**"],
  },
  {
    tests: unitFiles("npm-release.test.ts"),
    inputs: ["package.json", "scripts/clean-library-output.mjs", "scripts/test-packed-package.mjs", "scripts/test-package-imports.mjs", "scripts/test-next-app-router.mjs", "scripts/lib/next-build-trace-guard.cjs", "scripts/lib/package-artifact.mjs", "scripts/lib/npm-release.mjs", "scripts/npm-release.mjs", "tests/fixtures/next-app-router/**", ".github/workflows/**", "docs/guides/npm-release.md", "docs/guides/npm-release.en.md"],
  },
  {
    tests: unitFiles("motion-easing-governance.test.ts"),
    inputs: ["src/**", "docs/site/**", "website/src/**", "templates/*/src/**", "tests/audit/motion-easing-allowlist.json"],
  },
  {
    tests: unitFiles("motion-duration-governance.test.ts"),
    inputs: ["src/**", "docs/site/**", "website/src/**", "templates/*/src/**", "tests/audit/motion-duration-allowlist.json"],
  },
  {
    tests: unitFiles("ci-workflows.test.ts"),
    inputs: [".github/workflows/**", "package.json", "tests/audit/requirements.txt"],
  },
  {
    tests: unitFiles("readme-screenshot-artifacts.test.ts"),
    inputs: ["scripts/capture-readme-screenshots.mjs", "scripts/lib/readme-screenshots.mjs"],
  },
  {
    tests: unitFiles("readme-preview.test.ts"),
    inputs: [
      "scripts/capture-readme-screenshots.mjs",
      "scripts/lib/readme-preview.mjs",
      "scripts/lib/docs-preview.mjs",
      "scripts/lib/package-command.mjs",
      "scripts/lib/package-script-lock.mjs",
    ],
  },
  {
    tests:
      unitFiles(`ai-docs-pre-push.test.ts ai-docs-prompt-contract.test.ts llm-task-contract.test.ts
      llm-task-runner.test.ts llm-task-docs-contract.test.ts pre-push-context.test.ts
      pre-push-orchestrator.test.ts pre-push-classifier.test.ts package-script-lock.test.ts
      verification-context.test.ts verification-policy.test.ts verification-runner.test.ts verification-discovery.test.ts`),
    inputs: [
      "scripts/**",
      ".agents/**",
      ".githooks/**",
      ".github/**",
      "tests/fixtures/**",
      "package.json",
      "AGENTS.md",
      "README*.md",
      ".gitignore",
    ],
  },
  {
    tests: [
      "docs/site/src/__tests__/parity-regression.test.ts",
      "docs/site/src/__tests__/prose-owner-parity.test.ts",
      ...unitFiles(
        "component-examples-plugin.test.ts section-scope-check.test.ts section-without-code.test.ts table-docs-card.test.ts",
      ),
    ],
    inputs: ["docs/**", "src/**", "tests/audit/**"],
  },
  {
    // a11y-test-disable-ledger.test.ts is an indirect reader of the ledger
    // fixture and both runner configs (A11Y-00).
    // rsc-boundaries.test.ts reads the boundary fixture and analyzes src
    // modules through scripts/lib/rsc-module-analysis.mjs (M0-01).
    tests: unitFiles(
      "verification-layout.test.ts a11y-test-disable-ledger.test.ts rsc-boundaries.test.ts",
    ),
    inputs: [
      "tests/e2e/**",
      "playwright.config.ts",
      "vitest.config.ts",
      "tests/fixtures/a11y-test-disable-ledger.json",
      "tests/fixtures/rsc-boundaries.json",
      "scripts/lib/rsc-module-analysis.mjs",
      "docs/site/src/data/**",
    ],
  },
  {
    tests: unitFiles("rsc-boundaries.test.ts"),
    inputs: ["src/**"],
  },
  {
    tests: unitFiles(`audit/comparator-context.test.ts audit/comparator-exemptions.test.ts
      audit/comparator-icon.test.ts audit/comparator-provenance.test.ts audit/comparator-v3.test.ts
      audit/collector-v2.test.ts audit/description-contract.test.ts audit/evidence-cell-v2.test.ts
      audit/evidence-v2.test.ts audit/evidence-v2-builder.test.ts audit/evidence-v2-metrics.test.ts
      audit/ledger-collector.test.ts audit/ledger-comparator.test.ts audit/ledger-consumers.test.ts
      audit/ledger-design-gate.test.ts audit/ledger-schema.test.ts audit/ledger-v2.test.ts
      audit/manifest-v2-contract.test.ts audit/manifest-v2-semantics.test.ts audit/evidence-v2.test.ts`),
    inputs: ["tests/audit/**", "docs/site-replica-acceptance.md", "docs/audits/**"],
  },
  {
    tests:
      unitFiles(`color-palette-governance.test.ts continuous-surface-tokens.test.tsx duration-tokens.test.ts
      ease-tokens.test.ts error-foreground-token.test.ts foundation-colors.test.ts foundation-materials.test.ts
      foundation-contract.test.ts global-token-catalog.test.ts layer-tokens.test.ts motion-duration-governance.test.ts
      overlay-backdrop-tokens.test.ts overlay-blur-boundary.test.ts radius-tokens.test.ts raw-color-governance.test.ts
      surface-shadow-contract.test.ts texture-materials.test.ts texture-theme.test.tsx
      theme-coverage-contract.test.ts theme-switching.test.ts theme-token-pairing.test.ts token-namespace.test.ts
      typography-tokens.test.ts visual-fixes-regression.test.ts audit/uni-token-contract.test.ts`),
    inputs: [
      "src/**",
      "docs/site/**",
      "docs/geist-markdown-refs/**",
      "docs/audits/**",
      "README*.md",
      "CREDITS*.md",
      "public/**",
      "scripts/generate-token-catalog.mjs",
      "docs/index.html", "website/index.html", "templates/*/index.html",
    ],
  },
  { tests: unitFiles("docs-showcode.test.ts"), inputs: ["public/**"] },
  {
    tests:
      unitFiles(`component-api-registry.test.ts component-i18n-source.test.ts docs-api-category.test.ts
      device-mobileonly-contract.test.ts docs-caption.test.tsx docs-block-spacing.test.tsx docs-command-search.test.tsx
      docs-components-page.test.tsx docs-component-subgroups.test.ts docs-controlled-fields.test.ts docs-coverage.test.ts
      docs-foundations.test.tsx docs-i18n.test.ts docs-layout-harness.test.ts docs-registry-integrity.test.ts
      docs-shell-geometry.test.ts docs-shell-nav-tiers.test.tsx docs-showcode.test.ts docs-typography-rhythm.test.tsx
      example-source-imports.test.ts example-source-plugin.test.ts library-docs-export-parity.test.ts
      showcode-audit-lib.test.ts showcode-coverage.test.ts showcode-typecheck.test.ts color-schemes.test.ts`),
    inputs: [
      "docs/**",
      "src/**",
      "tests/e2e/**",
      "tests/audit/showcode*",
      "scripts/generate-llm-docs.ts",
      "scripts/generate-token-catalog.mjs",
    ],
  },
  {
    tests:
      unitFiles(`badge-api.test.ts bottom-sheet.test.tsx breadcrumbs-api.test.tsx book.test.tsx button-api.test.ts
      checkbox-api.test.ts checkbox-matrix.test.ts code-api.test.ts collapse-api.test.tsx combobox-api.test.ts
      context-card-api.test.ts context-card-visual-contract.test.ts context-menu-api.test.ts copy-button-api.test.ts
      data-table-api.test.tsx description-api.test.ts destructive-action-modal-state.test.tsx dots-menu-api.test.ts drawer-api.test.ts
      edit-menu-exit-timing.test.ts empty-state-api.test.ts error-boundary.test.tsx feedback-rating-bar.test.tsx
      field-api.test.tsx fieldset-api.test.tsx hamburger-menu-modes.test.tsx input-api.test.ts
      json-view-api.test.ts keyboard-input-api.test.ts
      label-api.test.ts layout-primitives.test.tsx menu.test.ts middle-truncate-api.test.ts modal-api.test.ts
      modal-typography-geometry.test.ts multi-select-api.test.tsx nav-surface-parity.test.tsx phone-mockframe.test.ts
      progress-api.test.ts quick-actions-api.test.tsx qz-public-api.test.ts radio-api.test.tsx relative-time-card.test.tsx
      search-input-api.test.ts select-api.test.ts separator-api.test.ts sheet-api.test.ts
      side-panel-api.test.tsx slider-api.test.tsx slider-toggle-docs-alignment.test.ts split-button-api.test.ts
      status-dot-visual.test.tsx step-point-geometry.test.tsx table-api.test.ts task-api.test.tsx switch-api.test.tsx
      text-with-copy-button-api.test.ts textarea-api.test.ts toast-api.test.ts toggle-api.test.ts tooltip-api.test.ts
      tooltip-tip.test.ts video-api.test.ts`),
    inputs: ["src/**", "docs/site/**", "docs/llm/**", "docs/geist-markdown-refs/**", "public/**"],
  },
  { tests: unitFiles("changelog-contract.test.ts"), inputs: ["CHANGELOG*.md", "package.json", "tests/fixtures/npm-publications.json"] },
  {
    tests: unitFiles("gitignore-policy.test.ts readme-agents-contract.test.ts"),
    inputs: [".gitignore", "AGENTS.md", "README*.md", ".agents/skills/unitary-ui-engineering/SKILL.md", ".agents/README*.md", "docs/guides/contributing*.md"],
  },
  {
    tests: unitFiles("license-contract.test.ts"),
    inputs: [
      "LICENSE*",
      "OFL*",
      "THIRD_PARTY_NOTICES*.md",
      "CREDITS*.md",
      "public/**",
      "package.json",
      "README*.md",
      "vite.lib.config.ts",
    ],
  },
  {
    tests: unitFiles("component-api-registry.test.ts"),
    inputs: ["tsconfig.lib.json", "package.json", "pnpm-lock.yaml", "src/**", "tests/helpers/component-*.ts"],
  },
  {
    tests: unitFiles("corpus-evidence.test.ts docs-corpus-scope.test.ts"),
    inputs: ["scripts/generate-llm-docs.ts", "scripts/lib/corpus-evidence.mjs", "scripts/lib/docs-corpus-scope.ts", "scripts/lib/pre-push-classifier.mjs", "scripts/lib/verification-context.mjs", "docs/site/src/data/docs-routes.ts"],
  },
  {
    tests: unitFiles("llm-docs-export.test.ts"),
    inputs: ["docs/**", "scripts/generate-llm-docs.ts", "scripts/lib/llm-html.ts", "scripts/lib/corpus-evidence.mjs", "scripts/lib/docs-corpus-scope.ts", "package.json"],
  },
  {
    tests: unitFiles("playwright-discovery.test.ts"),
    inputs: ["playwright*.config.ts", "tests/e2e/**", ".github/**"],
  },
  {
    tests: unitFiles("readme-screenshot-comparison.test.ts"),
    inputs: ["scripts/lib/readme-screenshots.mjs"],
  },
  {
    tests: unitFiles("readme-screenshots-contract.test.ts"),
    inputs: [
      "AGENTS.md",
      "README*.md",
      "images/styleguide/**",
      "scripts/lib/locked-package-scripts.mjs",
      "package.json",
    ],
  },
];

export const matches = (file, patterns) =>
  patterns.some((pattern) => path.posix.matchesGlob(file.replaceAll("\\", "/"), pattern));
const isTestFile = (file) => /\.(?:test|spec)\.[cm]?[jt]sx?$/.test(file);
export const isUnitTest = (file) => isTestFile(file) && !isBrowserTest(file);
export const isBrowserTest = (file) => (file.startsWith("tests/e2e/") || file.startsWith("website/tests/e2e/")) && isTestFile(file);
// A11Y-00：按台账精确禁用的 spec 文件不进入浏览器覆盖清单（完整覆盖检查、
// fullBrowser 选择与 check-docs-artifact 共用本谓词，单一事实源）。
let ledgerDisabledCache;
function ledgerDisabledFiles() {
  if (!ledgerDisabledCache) {
    try {
      const ledger = JSON.parse(
        readFileSync(path.resolve(process.cwd(), "tests/fixtures/a11y-test-disable-ledger.json"), "utf8"),
      );
      ledgerDisabledCache = new Set(
        ledger.entries
          // 仅整文件禁用（kind=file）才把 spec 从浏览器清单剔除；
          // test 级禁用运行时 skip 即可，文件仍在报告中。
          .filter((entry) => entry.action === "disable" && entry.kind === "file")
          .map((entry) => entry.file),
      );
    } catch {
      ledgerDisabledCache = new Set();
    }
  }
  return ledgerDisabledCache;
}
export const isBrowserSpec = (file) =>
  file.startsWith("tests/e2e/") && isBrowserTest(file) &&
  !file.startsWith("tests/e2e/templates/") &&
  !file.split("/").some((part) => part.startsWith(".")) &&
  !matches(file, ["**/_tmp-*", "**/*.tmp.*"]) &&
  !ledgerDisabledFiles().has(file.replaceAll("\\", "/"));
const browserSpecFile = (name) => `tests/e2e/${isTestFile(name) ? name : `${name}.spec.ts`}`;
export const isWebsiteBrowserSpec = (file) =>
  file.startsWith("website/tests/e2e/") && isTestFile(file) &&
  !file.split("/").some(part => part.startsWith(".")) && !matches(file, ["**/_tmp-*", "**/*.tmp.*"]);
export const isTemplateBrowserSpec = (file) =>
  file.startsWith("tests/e2e/templates/") && isTestFile(file) &&
  !file.split("/").some(part => part.startsWith(".")) && !matches(file, ["**/_tmp-*", "**/*.tmp.*"]);

/** Playwright file arguments are regular expressions; preserve literal Git filenames. */
export const browserFileFilters = (files) =>
  files.map((file) => file.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

// Renderer identities come from docs-routes; these are dependency owners, not a second route list.
export const BROWSER_RENDERER_INPUTS = {
  static: {
    introduction: "docs/site/src/components/docs-pages.tsx",
    colors: "docs/site/src/components/docs-pages.tsx",
    typography: "docs/site/src/components/docs-pages.tsx",
    materials: "docs/site/src/components/docs-pages.tsx",
    icons: "docs/site/src/components/docs-icons.tsx",
    grid: "docs/site/src/components/docs-grid-page.tsx",
  },
  localized: {
    "state-and-events": "docs/site/src/pages/state-and-events.tsx",
    workflows: "docs/site/src/components/patterns/workflows.tsx",
    "app-shell": "docs/site/src/components/patterns/app-shell-demo.tsx",
    "site-shell": "docs/site/src/components/patterns/site-shell-demo.tsx",
    charts: "docs/site/src/pages/charts-gallery.tsx",
    tokens: "docs/site/src/pages/tokens.tsx",
    "api-overview": "docs/site/src/pages/api-overview.tsx",
    layer: "docs/site/src/pages/layer.tsx",
    "color-schemes": "docs/site/src/color-schemes/page.tsx",
    "color-scheme-api": "docs/site/src/pages/color-scheme-api.tsx",
    integrations: "docs/site/src/pages/integrations.tsx",
  },
};
export const BROWSER_COMPONENT_RENDERER = "docs/site/src/components/docs-components-page.tsx";
export const BROWSER_SHELL_INPUTS = ["docs/site/src/App.tsx", "docs/site/src/main.tsx"];
// Generated dispatch imports are expanded by their physical example owners separately.
export const BROWSER_DISPATCH_INPUTS = [
  "docs/site/src/data/page-loaders.ts",
  "docs/site/src/examples/registry.ts",
];

// Broad probes keep their complete assertions. Narrow probes declare their component owners.
export const BROWSER_INPUT_GROUPS = [
  {
    specs: names("glass-stability glass-feedback glass-structure-response"),
    inputs: ["src/lib/glass-*", "src/lib/theme.tsx", "src/styles/**", "docs/site/build/glass-regression*"],
    owners: names("button toolbar tabs switch toggle navbar site-navigation select menu modal drawer"),
  },
  {
    specs: names(
      "docs-layout component-geometry continuous-surface-review scroll-owner-bounds",
    ),
    inputs: ["src/**", "docs/site/**"],
  },
  {
    specs: names(
      "docs-startup docs-network-navigation docs-api-origin docs-layout-tokens docs-mobile-navigation docs-mobile-toolbar command-search",
    ),
    inputs: ["docs/site/**"],
    owners: names("hamburger-menu navbar toolbar command-menu sidebar-nav paged-media prefetch"),
  },
  { specs: names("docs-mobile-navigation"), inputs: ["tests/e2e/helpers/motion.ts"] },
  {
    specs: names("activity-view-scroll-edges activity-view-detents"),
    owners: names("activity-view drawer sheet responsive-drawer"),
  },
  {
    specs: names("app-shell-frame layout-api-layer"),
    owners: names("app-shell navbar sidebar-nav toolbar layer layer-context layer-primitives"),
    inputs: ["docs/site/src/pages/**"],
  },
  { specs: names("website-shell"), owners: names("site-navigation navbar footer back-to-top scroll-reveal"), inputs: ["src/lib/use-page-scroll.ts", "src/lib/scroll-animation.ts", "docs/site/src/templates/**", "docs/site/src/components/patterns/site-shell-demo.tsx"] },
  { specs: names("toggle-motion"), owners: names("toggle"), inputs: ["tests/e2e/fixtures/toggle-motion.tsx", "src/lib/motion-easing.ts"] },
  { specs: names("select-lifecycle"), owners: names("select"), inputs: ["src/lib/layer-bridge.tsx", "docs/site/build/select-lifecycle-fixture.tsx", "docs/site/build/browser-fixtures.ts"] },
  { specs: names("carousel-variants"), owners: names("carousel"), inputs: ["tests/e2e/helpers/motion.ts"] },
  { specs: names("fade-motion motion-chromium"), owners: names("carousel modal drawer bottom-sheet responsive-drawer side-panel expand-panel toast"), inputs: ["src/lib/exit-motion.ts", "docs/site/build/motion-regression*", "docs/site/build/browser-fixtures.ts", "tests/e2e/helpers/motion.ts", "playwright.motion.config.ts", "tsconfig.motion-tests.json"] },
  {
    specs: names("chart-motion"),
    owners: names("area-chart bar-chart line-chart combo-chart"),
    inputs: ["src/components/ui/charts/**", "src/lib/motion-policy.tsx", "src/styles/**"],
  },
  {
    specs: names("runtime-interactions"),
    owners: names("theme-switcher file-tree import-mapper select area-chart bar-chart line-chart combo-chart"),
    inputs: ["docs/site/build/browser-fixtures.ts", "src/lib/import-mapping.ts", "src/components/ui/charts/**"],
  },
  { specs: names("multi-select-keyboard"), owners: names("multi-select") },
  { specs: names("reduced-motion"), owners: names("modal context-menu activity-view bottom-sheet command-menu"), inputs: ["src/styles/**"] },
  {
    specs: names("touch-targets"),
    owners: names("toolbar menu-bar multi-select select theme-switcher dots-menu menu app-shell"),
    inputs: ["src/styles/**", "docs/site/src/components/patterns/app-shell-demo.tsx"],
  },
  { specs: names("choicebox-custom-content"), owners: names("choicebox") },
  { specs: names("color-schemes"), inputs: ["docs/site/src/color-schemes/**"] },
  {
    specs: names("combobox-panel-material"),
    owners: names("combobox multi-select command-menu"),
  },
  {
    specs: names("context-menu-quick-actions-touch quick-actions-destructive-confirm"),
    owners: names("context-menu quick-actions dots-menu"),
  },
  {
    specs: names("docs-feedback-typography"),
    owners: names("feedback feedback-rating-bar"),
    inputs: ["docs/site/src/content/**", "docs/site/src/components/docs-prose*"],
  },
  { specs: names("edit-menu"), owners: names("edit-menu") },
  {
    // 单元格编辑与日志跟随都是组件 + 文档示例驱动的交互，按 owner 精确登记。
    specs: names("data-table-edit"),
    owners: names("data-table"),
  },
  { specs: names("log-view-follow"), owners: names("log-view") },
  { specs: names("sheet-motion"), owners: names("sheet") },
  {
    specs: names("illustration-character illustration-character-review"),
    owners: names("illustration"),
    inputs: ["src/components/ui/illustration-character*", "src/vendor/hitu/characters/**", "scripts/hitu/**", "scripts/build-illustration-characters.mjs", "scripts/test-illustration-characters.mjs", "scripts/render-hitu-previews.mjs", "playwright.illustration.config.ts", "docs/site/src/examples/illustration/characters.example.tsx"],
  },
  {
    specs: names("motion-illustration"),
    owners: names("motion illustration empty-state"),
    inputs: [
      "src/lib/motion*.ts*",
      "src/vendor/hitu/**",
      "docs/site/src/components/docs-pages.tsx",
    ],
  },
  {
    specs: names("illustration-scene illustration-scene-native"),
    owners: names("illustration"),
    inputs: ["src/components/ui/illustration-scene.tsx", "src/components/ui/illustration-lottie-view.tsx", "src/components/ui/illustration-character-runtime.ts", "src/vendor/illustration/characters/**", "src/vendor/hitu/scenes/**", "docs/site/src/examples/illustration/scenes.example.tsx"],
  },
  {
    specs: names("global-tokens"),
    inputs: ["src/lib/token*", "src/styles/**", "docs/site/src/pages/localized/tokens*"],
    owners: names("avatar calendar"),
  },
  {
    specs: names("hamburger-menu-states"),
    owners: names("hamburger-menu hamburger-trigger hamburger-icon"),
  },
  { specs: names("input-rounded-capsule"), owners: names("input clearable-input search-input") },
  {
    specs: names("motion-token-consumers"),
    owners: names("book multi-select search-input device"),
    inputs: ["src/styles/**", "src/components/ui/book.module.css"],
  },
  {
    specs: names("menu-token-contract menu-bar-overlay menu-bar-content-height"),
    owners: names("menu menu-bar menu-surface dropdown-menu"),
  },
  {
    specs: names("mobile-overlay-form overlay-route-dismiss overlay-dynamic-viewport"),
    owners: names("modal drawer sheet activity-view select responsive-drawer menu"),
  },
  {
    specs: names("nav-surface-parity"),
    owners: names("navbar toolbar hamburger-menu sidebar-nav"),
  },
  { specs: names("workflows"), owners: names("workflows"), inputs: [...workflowInputs, "docs/site/src/data/docs-routes.ts"] },
  { specs: names("paged-media"), owners: names("paged-media") },
  {
    specs: names("llm-corpus-determinism"),
    inputs: [
      "scripts/generate-llm-docs.ts",
      "scripts/lib/llm-html.ts",
      "scripts/lib/docs-corpus-scope.ts",
      "scripts/lib/corpus-evidence.mjs",
      "docs/site/**",
      "docs/vite.config.ts",
      "docs/index.html",
      "src/components/ui/middle-truncate.tsx",
      "src/components/ui/charts/**",
    ],
  },
  { specs: names("prefetch"), owners: names("prefetch lazy-load") },
  { specs: names("radio-scroll"), owners: names("radio") },
  {
    specs: names("readme-screenshot-settle"),
    inputs: [
      "src/**",
      ...workflowInputs,
      "docs/site/src/examples/illustration/**",
      "scripts/*readme-screenshots*",
      "scripts/lib/readme-screenshots.mjs",
      "scripts/lib/readme-preview.mjs",
      "scripts/lib/docs-preview.mjs",
      "docs/vite.config.ts",
      "docs/index.html",
      "public/**",
    ],
  },
  { specs: names("scroll-tracking"), owners: names("sidebar-nav navbar scroller") },
  {
    specs: names("selection-indicator"),
    owners: names("selection-indicator checkbox radio choicebox"),
  },
  {
    specs: names("texture glass-controls glass-optics mask-unification material-lines"),
    inputs: ["src/styles/**", "docs/site/src/components/docs-materials*", "src/lib/token*", "src/lib/glass-*", "src/lib/theme.tsx"],
    owners: names("button modal calendar-panel menu tooltip navbar toolbar"),
  },
];

export function selectBrowserSpecs(paths, files, routes, groups = BROWSER_INPUT_GROUPS) {
  const available = files.filter(isBrowserSpec);
  const declared = new Set(groups.flatMap(({ specs }) => specs.map(browserSpecFile)));
  const missing = available.filter((file) => !declared.has(file));
  const selected = new Set(paths.filter(isBrowserSpec));
  for (const { specs, inputs = [], owners = [] } of groups) {
    const patterns = [
      ...inputs,
      ...owners.flatMap((name) => [
        `src/components/ui/${name}.*`,
        `docs/site/src/examples/${name}/**`,
      ]),
    ];
    if (
      paths.some((file) => matches(file, patterns)) ||
      routes.some((route) => owners.some((name) => route.endsWith(`/${name}`))) ||
      (routes.includes("/materials") && specs.includes("texture"))
    ) {
      for (const name of specs) selected.add(browserSpecFile(name));
    }
  }
  if (routes.length) selected.add("tests/e2e/docs-layout.spec.ts");
  return { selected: [...selected].filter((file) => available.includes(file)).sort(), missing };
}

export function indirectTests(paths, available) {
  return [
    ...new Set(
      INDIRECT_INPUT_GROUPS.filter(({ inputs }) => paths.some((file) => matches(file, inputs)))
        .flatMap(({ tests: files }) => files)
        .filter((file) => available.includes(file)),
    ),
  ].sort();
}

export function classifyVerification(context, full = false) {
  const reasons = full ? ["Explicit --full"] : [];
  const scope = {
    unit: full,
    fullUnit: full,
    browser: full,
    fullBrowser: full,
    appBuild: full,
    docsBuild: full,
    website: full,
    corpus: full,
    screenshots: full,
    package: full,
    lint: full,
    typecheck: full,
    templates: full,
  };
  const localSources = [];
  for (const change of context.changes) {
    const { file, status } = change;
    if (["D", "R", "C", "T", "U", "X", "B"].includes(status)) reasons.push(`${status}: ${file}`);
    if (
      matches(file, [
        "src/styles/**",
        "src/lib/**",
        "src/hooks/**",
        "src/**/index.*",
        "public/**",
        "package.json",
        "pnpm-lock.yaml",
        "*config*",
        "docs/*config*",
        "src/types/**",
      ])
    ) {
      reasons.push(`Shared input: ${file}`);
    } else if (file.startsWith("website/") || file === "scripts/dev-website.mjs" || file.startsWith("brand/")) {
      Object.assign(scope, { unit: true, lint: true, website: true });
    } else if (file.startsWith("templates/") || file.startsWith("tests/e2e/templates/") || matches(file, ["scripts/*template*", "scripts/lib/templates.mjs"])) {
      Object.assign(scope, { unit: true, lint: true, templates: true });
    } else if (file.startsWith("src/components/ui/")) {
      if (!/^src\/components\/ui\/[^/]+\.[cm]?[jt]sx?$/.test(file))
        reasons.push(`Unknown component input: ${file}`);
      Object.assign(scope, {
        unit: true,
        appBuild: true,
        typecheck: true,
        corpus: true,
        screenshots: true,
        browser: true,
        lint: true,
        templates: true,
        website: true,
      });
      localSources.push(file);
    } else if (file.startsWith("docs/site/") || file === "docs/index.html") {
      Object.assign(scope, {
        unit: true,
        docsBuild: true,
        website: true,
        typecheck: true,
        corpus: true,
        browser: true,
        lint: true,
      });
      if (affectsScreenshots(file)) scope.screenshots = true;
      if (!workflowInputs.includes(file)) {
        scope.package = true;
        if (!file.startsWith("docs/site/src/examples/")) scope.fullBrowser = true;
      }
    } else if (
      file.startsWith("scripts/") ||
      file.startsWith(".agents/") ||
      file.startsWith(".githooks/") ||
      file.startsWith(".github/")
    ) {
      Object.assign(scope, { unit: true, typecheck: true, appBuild: true, lint: true });
      if (affectsScreenshots(file)) scope.screenshots = true;
      if (matches(file, ["scripts/fix-css-font-urls.mjs", "scripts/test-package-imports.mjs", "scripts/test-packed-package.mjs", "scripts/test-next-app-router.mjs", "scripts/lib/next-build-trace-guard.cjs", "scripts/clean-library-output.mjs", "scripts/lib/package-artifact.mjs", "scripts/*docs*artifact*.mjs", "scripts/*docs*package*.mjs", "scripts/build-docs-registry.mjs", "scripts/lib/docs-*.mjs"]))
        scope.package = true;
      if (
        matches(file, [
          "scripts/*verify*",
          "scripts/run-locked-script.mjs",
          "scripts/lib/verification*",
          "scripts/lib/locked-package-scripts.mjs",
          "scripts/lib/package-*.mjs",
        ])
      )
        scope.fullUnit = true;
      if (
        matches(file, [
          "scripts/*llm-docs*",
          "scripts/lib/llm-html.ts",
          "scripts/*readme-screenshots*",
          "scripts/lib/readme-screenshots.mjs",
        ])
      )
        Object.assign(scope, { corpus: true, screenshots: true });
      if (matches(file, ["scripts/lib/docs-corpus-scope.ts", "scripts/lib/corpus-evidence.mjs"])) Object.assign(scope, {corpus: true, browser: true});
      if (matches(file, ["scripts/generate-llm-docs.ts", "scripts/lib/llm-html.ts"]))
        scope.browser = true;
    } else if (file.startsWith("tests/") || isUnitTest(file) || file.startsWith("docs/")) {
      scope.unit = true;
      // The Next fixture is only consumed by the tarball acceptance run.
      if (file.startsWith("tests/fixtures/next-app-router/")) scope.package = true;
      if (isBrowserSpec(file)) scope.browser = true;
      if (file.startsWith("tests/e2e/") && !isBrowserSpec(file))
        Object.assign(scope, { browser: true, fullBrowser: true });
      if (
        file.startsWith("tests/") &&
        !isUnitTest(file) &&
        !matches(file, ["tests/fixtures/**", "tests/audit/**", "tests/e2e/**", "tests/helpers/component-props.ts", "tests/helpers/component-api-exceptions.ts"])
      )
        reasons.push(`Unknown fixture dependency: ${file}`);
      if (
        file.startsWith("docs/") &&
        !matches(file, ["docs/llm/**", "docs/audits/**", "docs/site-replica-acceptance.md", "docs/guides/npm-release.md", "docs/guides/npm-release.en.md", "docs/guides/contributing.md", "docs/guides/contributing.en.md", "docs/guides/devshell.md", "docs/guides/devshell.en.md"])
      )
        reasons.push(`Unknown documentation input: ${file}`);
      if (file.startsWith("docs/llm/")) scope.corpus = true;
    } else if (
      matches(file, [
        "AGENTS.md",
        "README*.md",
        "CHANGELOG*.md",
        "CREDITS*.md",
        "LICENSE*",
        "OFL*",
        "THIRD_PARTY_NOTICES*.md",
        ".gitignore",
        "images/styleguide/**",
      ])
    ) {
      scope.unit = true;
      if (affectsScreenshots(file)) scope.screenshots = true;
      if (matches(file, ["LICENSE*", "OFL*", "THIRD_PARTY_NOTICES*.md"])) scope.package = true;
    } else reasons.push(`Unknown path: ${file}`);
  }
  if (reasons.length)
    Object.keys(scope).forEach((key) => {
      scope[key] = true;
    });
  return { scope, reasons: [...new Set(reasons)], localSources };
}

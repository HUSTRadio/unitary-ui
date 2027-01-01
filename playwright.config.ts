import { defineConfig } from "@playwright/test";

const artifactMode = Boolean(process.env.UNITARY_DOCS_ARTIFACT);

/**
 * docs 布局审计 harness（计划任务 11）。
 * dev server 由 webServer 托管：本 worktree 专用端口 5211，
 * 避免误连其它 worktree 占用的 5200；每次审计都由 Playwright 独占启动并回收实例。
 */
export default defineConfig({
  testDir: "./tests/e2e",
  testIgnore: [
    "**/_tmp-*",
    "**/*.tmp.*",
    "**/.*.spec.ts",
    "**/templates/**",
  ],
  timeout: 15 * 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: 1,
  // 防冷启动 flake 兜底；retried-pass 在 list reporter 中显式标记为 flaky，不冒充首过
  retries: 1,
  reporter: [["list"]],
  outputDir: ".scratch/playwright-results",
  use: {
    baseURL: "http://127.0.0.1:5211",
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        // 默认用完整 Chromium 的无头模式。部分 Linux 主机需要显示器才能启用硬件合成。
        channel: "chromium",
        // Some Linux hosts only expose hardware compositing through a display.
        ...(process.env.UNITARY_DOCS_CHROMIUM_HEADED === "1" ? { headless: false } : {}),
        // /colors Clipboard 真值断言需要剪贴板权限
        contextOptions: { permissions: ["clipboard-read", "clipboard-write"] },
      },
    },
    ...(["firefox", "webkit"] as const).map(browserName => ({
      name: browserName,
      testMatch: "**/runtime-interactions.spec.ts",
      use: { browserName },
    })),
  ],
  webServer: {
    // vp（vite-plus@0.x）是单点依赖：启动失败时回退到原生 vite dev
    command:
      artifactMode
        ? "node scripts/serve-docs-artifact.mjs"
        : "vp dev docs --host 127.0.0.1 --port 5211 --strictPort || vite dev docs --host 127.0.0.1 --port 5211 --strictPort",
    cwd: process.cwd(),
    url: "http://127.0.0.1:5211",
    // 默认仍由 Playwright 独占启动/回收（审计的确定性）；本地迭代视觉核查时
    // 先手动起一个常驻 5211 dev server，再用 PW_REUSE_SERVER=1 复用，
    // 省去每次 ~1min 的 vite 冷启动。
    reuseExistingServer: !artifactMode && process.env.PW_REUSE_SERVER === "1",
    timeout: 120_000,
  },
});

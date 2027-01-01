#!/usr/bin/env tsx
/**
 * generate-llm-docs.ts —— 为每条 canonical docs route 生成 LLM 参考语料。
 *
 * 简体中文为 primary（pages/zh-CN/**），英语为 alternative（pages/en-US/**）。
 * 内容来自构建后的语义 HTML（Playwright 驱动真实预览），禁止用 regex 解析 TS 源码。
 *
 * 用法：
 *   tsx scripts/generate-llm-docs.ts            生成并原子替换 docs/llm
 *   tsx scripts/generate-llm-docs.ts --check    只比较漂移，不写 tracked 文件（漂移时 exit 1）
 *   tsx scripts/generate-llm-docs.ts --check --reuse-verified    本地推送时可复用完整校验结果
 *
 * 安全/确定性合同：
 * - 独占启动预览进程（端口 5212），结束后始终回收；
 * - 生成写入临时目录，成功后原子替换目标目录；
 * - 失败时打印 route 并以非零退出码结束。
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { chromium, type Page } from "@playwright/test";
import TurndownService from "turndown";
import { beginCorpusCheck } from "./lib/corpus-evidence.mjs";
import { CORPUS_LOCALES as LOCALES, pagePath, planCorpusCheck } from "./lib/docs-corpus-scope";
import { extractMainHtml } from "./lib/llm-html";
import { withPackageLock } from "./lib/package-script-lock.mjs";
import { createPreviewProxy, startDocsPreview } from "./lib/docs-preview.mjs";
import { packageCommand } from "./lib/package-command.mjs";

import { COMPONENTS } from "../docs/site/src/data/components";
import { DOCS_ROUTE_SEQUENCE, type DocsRoute } from "../docs/site/src/data/docs-routes";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LLM_DIR = path.join(ROOT, "docs", "llm");
const START_PORT = 5212;
type Locale = (typeof LOCALES)[number];

const CHECK_MODE = process.argv.includes("--check");
const REUSE_VERIFIED = process.argv.includes("--reuse-verified");
if (REUSE_VERIFIED && !CHECK_MODE) {
  throw new Error("--reuse-verified requires --check");
}

function argument(name: string): string | undefined {
  const index = process.argv.indexOf(name);
  if (index < 0) return undefined;
  const value = process.argv[index + 1];
  if (!value || value.startsWith("--")) throw new Error(`Missing value for ${name}`);
  return path.resolve(value);
}
const BUILT_DIR = argument("--built-dir");
const OUTPUT_DIR = argument("--output");
const CUSTOM_COMPARE_DIR = argument("--compare");
const COMPARE_DIR = CUSTOM_COMPARE_DIR ?? LLM_DIR;
if (BUILT_DIR && !CHECK_MODE && !OUTPUT_DIR) {
  throw new Error("Built artifact capture requires --check or an explicit scratch --output");
}
if (OUTPUT_DIR && !OUTPUT_DIR.startsWith(`${path.join(ROOT, ".scratch")}${path.sep}`)) {
  throw new Error("Custom corpus output must be inside the repository .scratch directory");
}

const COMPONENT_BY_NAME = new Map(COMPONENTS.map((component) => [component.name, component]));

function log(message: string): void {
  process.stderr.write(`[generate-llm-docs] ${message}\n`);
}

function fail(message: string): never {
  throw new Error(message);
}

function sha256(content: string): string {
  return `sha256:${createHash("sha256").update(content).digest("hex")}`;
}

/* ---------------- 预览进程生命周期 ---------------- */

async function isServerUp(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const request = http.get(url, (response) => {
      response.resume();
      resolve(response.statusCode !== undefined);
    });
    request.on("error", () => resolve(false));
    request.setTimeout(2000, () => {
      request.destroy();
      resolve(false);
    });
  });
}

async function findAvailablePort(startPort: number): Promise<number> {
  for (let port = startPort; port < startPort + 100; port++) {
    // 仅“能绑定”并不够：残留的预览进程仍可能在端口上应答，而 --strictPort 会让本进程的
    // vp dev 直接退出，随后 Playwright 连到一个正在消失的服务上并超时。因此已有服务应答的
    // 端口一律跳过，保证 startPreview 返回的端口一定由本次 spawn 的进程提供。
    if (await isServerUp(`http://127.0.0.1:${port}`)) continue;
    const available = await new Promise<boolean>((resolve) => {
      const server = net.createServer();
      server.once("error", () => resolve(false));
      server.listen(port, "127.0.0.1", () => {
        server.close(() => resolve(true));
      });
    });
    if (available) return port;
  }
  fail(`找不到可用的本地预览端口（${startPort}-${startPort + 99}）`);
}

async function startPreview(): Promise<{ child: ChildProcess | null; port: number; close?: () => Promise<unknown> }> {
  if (BUILT_DIR) {
    const preview = await startDocsPreview(BUILT_DIR);
    log(`Built artifact preview ${preview.url}`);
    return { child: null, port: Number(new URL(preview.url).port), close: preview.close };
  }
  const port = await findAvailablePort(START_PORT);
  const baseUrl = `http://127.0.0.1:${port}`;
  const child = spawn(
    process.execPath,
    packageCommand(ROOT, ["bin", "vite", "vite", "dev", "docs", "--host", "127.0.0.1", "--port", String(port), "--strictPort"]),
    {
      cwd: ROOT,
      stdio: "ignore",
      detached: false,
      shell: false,
    },
  );
  child.on("error", (error) => {
    log(`预览进程启动失败: ${error.message}`);
  });
  const deadline = Date.now() + 120_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) {
      fail(`预览进程提前退出（exit ${child.exitCode}，port ${port}）`);
    }
    if (await isServerUp(baseUrl)) {
      log(`已启动独占预览服务 ${baseUrl}`);
      return { child, port };
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  stopPreview(child);
  fail(`预览服务在 120 秒内未就绪（${baseUrl}）`);
}

function stopPreview(child: ChildProcess | null): void {
  if (!child || child.killed) return;
  try {
    if (process.platform === "win32") {
      // Windows 下 Node CLI 会派生预览子进程，需要杀整个进程树；必须同步等待结束，否则本进程退出后
      // 预览服务仍占着端口，会让后续 generate/check 复用到它。
      spawnSync("taskkill", ["/pid", String(child.pid), "/t", "/f"], { stdio: "ignore" });
    } else {
      child.kill("SIGTERM");
    }
  } catch {
    // 进程可能已自行退出。
  }
}

/* ---------------- 页面抓取与降噪 ---------------- */

/** 页面元信息前言：保证每页含 route、title、summary 且两种语言结构对齐。 */
function pagePreamble(route: DocsRoute, locale: Locale): string {
  const title = locale === "zh-CN" ? route.labelZh : route.label;
  const component = COMPONENT_BY_NAME.get(
    route.renderer.kind === "component-detail" ? route.renderer.componentName : "",
  );
  const summary =
    locale === "zh-CN"
      ? (component?.descriptionZh ?? component?.description ?? "")
      : (component?.description ?? "");
  const lines = [`# ${title}`, "", `> Route: \`${route.to}\``, ""];
  if (summary) {
    lines.push(summary, "");
  }
  return lines.join("\n");
}

function makeTurndown(): TurndownService {
  const service = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });
  // 保留 CodeBlock 的语言。未声明语言的代码块使用普通围栏。
  service.addRule("fencedPre", {
    filter: (node) => node.nodeName === "PRE",
    replacement: (_content, node) => {
      const element = node as HTMLElement;
      const language = element.closest("[data-language]")?.getAttribute("data-language") ?? "";
      const text = element.textContent ?? "";
      return `\n\n\`\`\`${language}\n${text.replace(/\n+$/, "")}\n\`\`\`\n\n`;
    },
  });
  // 内联 code 保持反引号。
  service.keep(["table"]);
  return service;
}

/* ---------------- index.json 与输出 ---------------- */

function routeTitle(route: DocsRoute): Record<Locale, string> {
  return { "zh-CN": route.labelZh, "en-US": route.label };
}

function routeCategory(route: DocsRoute): string {
  if (route.group === "network" || route.group === "layout" || route.group === "api") return route.group;
  if (route.renderer.kind === "component-detail") return "component";
  if (route.renderer.kind === "component-index") return "components-index";
  if (route.renderer.kind === "localized") return route.group === "patterns" ? "pattern" : route.group;
  return "foundations";
}

interface RouteOutput {
  route: DocsRoute;
  pages: Record<Locale, string>;
}

/**
 * 等待 #main-content 的页面标题就绪，排除异步路由的加载提示与错误占位。
 * 仅 `waitForSelector` 会在语言切换/路由重挂载的空窗期命中一个尚未填充的容器，
 * 从而导致语料静默丢失内容（曾观测到示例代码块被整体丢弃）。
 */
async function waitForRenderedMain(page: Page): Promise<void> {
  await page.waitForSelector("#main-content", { timeout: 30_000 });
  await page.waitForFunction(
    () => {
      const main = document.getElementById("main-content");
      return (
        !!main &&
        !!main.querySelector("h1") &&
        !main.querySelector('[data-slot="docs-page-loading"], [data-slot="docs-examples-loading"], [data-slot="page-render-error"]')
      );
    },
    undefined,
    { timeout: 30_000 },
  );
}

const SHOW_CODE_NAME = /^(显示代码|Show code)$/;

/**
 * 展开全部 “显示代码 / Show code” 折叠块，并确认展开后代码块真正挂载。
 * 未展开或未渲染都会抛错，交由路由级重试处理，绝不静默产出残缺语料。
 */
async function expandAllCodeBlocks(page: Page): Promise<void> {
  const toggles = page.getByRole("button", { name: SHOW_CODE_NAME });
  for (let pass = 0; pass < 2; pass++) {
    const count = await toggles.count();
    for (let i = 0; i < count; i++) {
      const button = toggles.nth(i);
      if ((await button.getAttribute("aria-expanded").catch(() => null)) === "true") continue;
      await button.click({ timeout: 5_000 }).catch(() => undefined);
    }
    let collapsed = 0;
    for (let i = 0; i < count; i++) {
      if ((await toggles.nth(i).getAttribute("aria-expanded").catch(() => null)) !== "true") {
        collapsed += 1;
      }
    }
    if (collapsed === 0) {
      // 展开状态翻转后代码块才挂载，必须等 <pre> 数量追上折叠块数量。
      await page.waitForFunction(
        (expected) => document.querySelectorAll("#main-content pre").length >= expected,
        count,
        { timeout: 20_000 },
      );
      return;
    }
  }
  throw new Error("“显示代码” 折叠块在重试后仍未全部展开");
}

/** 单条 route × locale 的抓取；失败时抛错，由调用方决定重试或终止。 */
async function captureRoute(
  page: Page,
  turndown: TurndownService,
  baseUrl: string,
  route: DocsRoute,
  locale: Locale,
): Promise<string> {
  await page.goto(`${baseUrl}/?lang=${locale}#${route.to}`, {
    waitUntil: "domcontentloaded",
    timeout: 60_000,
  });
  await waitForRenderedMain(page);
  // 等待 hash 路由挂载到位（hash 变化是客户端导航，需等渲染）。
  await page
    .waitForFunction((to) => window.location.hash === `#${to}`, route.to, { timeout: 10_000 })
    .catch(() => undefined);
  // HashRouter 会先更新 URL，再提交新页面内容；main 本身跨路由常驻，因此不能作为
  // 组件详情已就绪的信号。等待当前组件的 demo 标记，防止抓到上一页的 API/示例。
  if (route.renderer.kind === "component-detail") {
    await page.waitForSelector(`[data-demo-component="${route.renderer.componentName}"]`, {
      timeout: 30_000,
    });
  }
  await expandAllCodeBlocks(page);
  // 内容稳定窗口：等待渲染完成。
  await page.waitForLoadState("networkidle", { timeout: 15_000 }).catch(() => undefined);

  const html = await page.evaluate(extractMainHtml);
  if (!html) throw new Error(`route ${route.to} (${locale}) 未渲染出 #main-content`);
  const markdown = turndown
    .turndown(html)
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  if (!markdown) throw new Error(`route ${route.to} (${locale}) 转换后内容为空`);
  return `${pagePreamble(route, locale)}\n${markdown}\n`;
}

async function captureRoutes(routes: readonly DocsRoute[]): Promise<RouteOutput[]> {
  const { child, port, close } = await startPreview();
  const baseUrl = `http://127.0.0.1:${port}`;
  const outputs: RouteOutput[] = [];
  let browser: Awaited<ReturnType<typeof chromium.launch>> | null = null;
  try {
    browser = await chromium.launch();
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    // Avatar demos use third-party profile endpoints whose success/404/latency varies
    // between runs. Keep the rendered semantic image nodes deterministic for the
    // generated corpus; fallback behavior is covered by the component browser tests.
    const avatarHosts = new Set(["github.com", "gitlab.com", "bitbucket.org"]);
    let previewFailure: Error | undefined;
    const proxy = createPreviewProxy((error: Error) => {
      previewFailure ??= error;
    });
    await context.route("**/*", async (route) => {
      const request = route.request();
      // Serve the preview's actual module graph through Playwright's HTTP client.
      // Chromium can cancel loopback requests when a host network adapter changes.
      if (new URL(request.url()).origin === baseUrl && request.method() === "GET" &&
        ["document", "script", "stylesheet"].includes(request.resourceType())) {
        return proxy(route);
      }
      if (request.resourceType() === "image" && avatarHosts.has(new URL(request.url()).hostname)) {
        await route.fulfill({
          status: 200,
          contentType: "image/gif",
          body: Buffer.from("R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=", "base64"),
        });
        return;
      }
      await route.continue();
    });
    const page = await context.newPage();
    const turndown = makeTurndown();

    // 输出按 canonical 路由顺序；每种语言一次完整遍历（语言切换靠 ?lang= 查询参数，
    // HashRouter 下查询参数必须在 # 之前才能被 window.location.search 读到）。
    const pagesByRoute = new Map<string, Partial<Record<Locale, string>>>();
    for (const locale of LOCALES) {
      for (const route of routes) {
        const attempts = 2;
        let captured: string | null = null;
        let lastError: unknown = null;
        for (let attempt = 1; attempt <= attempts && captured === null; attempt++) {
          try {
            // 重试时先卸载当前文档，强制一次全新挂载，避免复用半渲染状态。
            if (attempt > 1) await page.goto("about:blank").catch(() => undefined);
            captured = await captureRoute(page, turndown, baseUrl, route, locale);
          } catch (error) {
            if (previewFailure) throw previewFailure;
            lastError = error;
            const message = error instanceof Error ? error.message : String(error);
            if (attempt < attempts) log(`重试 ${route.to} [${locale}]：${message}`);
          }
        }
        if (previewFailure) throw previewFailure;
        if (captured === null) {
          const message =
            lastError instanceof Error ? (lastError.stack ?? lastError.message) : String(lastError);
          fail(`route ${route.to} (${locale}) 捕获失败：${message}`);
        }
        const record = pagesByRoute.get(route.to) ?? {};
        record[locale] = captured;
        pagesByRoute.set(route.to, record);
        log(`抓取 ${route.to} [${locale}]`);
      }
    }
    await context.unrouteAll({ behavior: "wait" });
    if (previewFailure) throw previewFailure;
    for (const route of routes) {
      const record = pagesByRoute.get(route.to);
      if (!record || !record["zh-CN"] || !record["en-US"]) {
        fail(`route ${route.to} 缺少语言输出`);
      }
      outputs.push({ route, pages: record as Record<Locale, string> });
    }
  } finally {
    if (browser) await browser.close().catch(() => undefined);
    stopPreview(child);
    await close?.();
  }
  return outputs;
}

function writeOutput(
  outputs: RouteOutput[],
  targetDir: string,
  reuse?: Map<string, Buffer>,
): void {
  const pagesDir = path.join(targetDir, "pages");
  for (const { route, pages } of outputs) {
    for (const locale of LOCALES) {
      const file = path.join(targetDir, pagePath(route, locale));
      mkdirSync(path.dirname(file), { recursive: true });
      // 行尾空白归一：turndown 的硬换行（两个尾随空格）与缩进残留在语料里是噪声。
      const normalized = pages[locale]
        .split("\n")
        .map((line) => line.replace(/[ \t]+$/g, ""))
        .join("\n");
      writeFileSync(file, normalized, "utf8");
    }
  }
  runFormatter(pagesDir);
  // 已校验的页面保留原始字节，索引始终根据完整路由表和最终文件重建。
  for (const [relative, bytes] of reuse ?? []) {
    const file = path.join(targetDir, relative);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, bytes);
  }

  const indexRoutes = DOCS_ROUTE_SEQUENCE.map((route) => {
    const locales: Record<string, string> = {};
    const sourceHash: Record<string, string> = {};
    for (const locale of LOCALES) {
      const rel = pagePath(route, locale);
      locales[locale] = rel;
      sourceHash[locale] = sha256(readFileSync(path.join(targetDir, rel), "utf8"));
    }
    return {
      path: route.to,
      title: routeTitle(route),
      category: routeCategory(route),
      locales,
      sourceHash,
    };
  });

  const index = {
    schemaVersion: 1,
    framework: "Unitary UI",
    primaryLocale: "zh-CN",
    alternativeLocales: ["en-US"],
    canonicalSource: "docs/site/src/data/docs-routes.ts",
    routes: indexRoutes,
  };
  const indexPath = path.join(targetDir, "index.json");
  writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`, "utf8");
  runFormatter(indexPath);
}

function runFormatter(targetPath: string): void {
  const result = spawnSync(process.execPath, packageCommand(ROOT, ["bin", "vite-plus", "vp", "fmt", targetPath, "--write"]), {
    cwd: ROOT,
    encoding: "utf8",
    shell: false,
  });
  if (result.error || result.status !== 0) {
    fail(
      `formatter 失败 (${targetPath}, exit ${result.status ?? "not started"}): ${[result.error?.message, result.stdout, result.stderr].filter(Boolean).join("\n")}`,
    );
  }
}

/** 逐字节比较两个目录下的 pages 与 index.json。 */
function findDrift(generatedDir: string, currentDir: string): string[] {
  const drift: string[] = [];
  const listFiles = (dir: string, base = ""): string[] => {
    if (!existsSync(dir)) return [];
    return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const rel = base ? `${base}/${entry.name}` : entry.name;
      return entry.isDirectory() ? listFiles(path.join(dir, entry.name), rel) : [rel];
    });
  };
  const generatedFiles = new Set(listFiles(path.join(generatedDir, "pages")));
  const currentFiles = new Set(listFiles(path.join(currentDir, "pages")));
  for (const rel of generatedFiles) {
    if (!currentFiles.has(rel)) {
      drift.push(`缺失: pages/${rel}`);
      continue;
    }
    const a = readFileSync(path.join(generatedDir, "pages", rel));
    const b = readFileSync(path.join(currentDir, "pages", rel));
    if (!a.equals(b)) drift.push(`漂移: pages/${rel}`);
  }
  for (const rel of currentFiles) {
    if (!generatedFiles.has(rel)) drift.push(`多余: pages/${rel}`);
  }
  const indexA = path.join(generatedDir, "index.json");
  const indexB = path.join(currentDir, "index.json");
  if (!existsSync(indexB) || !readFileSync(indexA).equals(readFileSync(indexB))) {
    drift.push("漂移: index.json");
  }
  return drift;
}

async function main(): Promise<void> {
  log(`模式: ${CHECK_MODE ? "check（只比较，不写）" : "generate（原子替换）"}`);
  // 只有本地默认语料检查可以提供复用依据。CI、发布产物和自定义比较始终完整抓取。
  const evidence = CHECK_MODE && !BUILT_DIR && !OUTPUT_DIR && !CUSTOM_COMPARE_DIR && process.env.CI === undefined
    ? beginCorpusCheck(ROOT, REUSE_VERIFIED)
    : undefined;
  if (evidence?.hit) {
    evidence.confirm();
    log("--check 通过：输入和语料与上次完整检查一致");
    return;
  }
  let scope: ReturnType<typeof planCorpusCheck> = null;
  if (evidence?.baseline) {
    scope = planCorpusCheck(
      evidence.baseline,
      evidence.guides,
      DOCS_ROUTE_SEQUENCE,
      (file) => readFileSync(path.join(ROOT, file)),
    );
    log(
      scope
        ? `增量检查：双语抓取 ${scope.capture.length} 条路由，复用 ${scope.reuse.size} 页`
        : "无法确认变更范围，完整抓取",
    );
  }
  const outputs = await captureRoutes(scope?.capture ?? DOCS_ROUTE_SEQUENCE);

  const stagingDir = mkdtempSync(path.join(os.tmpdir(), "unitary-llm-docs-"));
  try {
    writeOutput(outputs, stagingDir, scope?.reuse);

    if (CHECK_MODE) {
      if (OUTPUT_DIR) {
        mkdirSync(OUTPUT_DIR, { recursive: true });
        cpSync(stagingDir, OUTPUT_DIR, { recursive: true });
      }
      const drift = findDrift(stagingDir, COMPARE_DIR);
      if (drift.length > 0) {
        for (const item of drift) log(item);
        fail(`--check 发现 ${drift.length} 处漂移`);
      }
      if (scope) evidence?.confirm();
      else evidence?.record();
      log("--check 通过：无漂移");
      return;
    }

    // 原子替换：临时目录与目标可能跨卷，无法 rename；清空后整体拷贝。
    const pagesStaging = path.join(stagingDir, "pages");
    const targetDir = OUTPUT_DIR ?? LLM_DIR;
    const pagesTarget = path.join(targetDir, "pages");
    mkdirSync(targetDir, { recursive: true });
    if (existsSync(pagesTarget)) {
      rmSync(pagesTarget, { recursive: true, force: true });
    }
    cpSync(pagesStaging, pagesTarget, { recursive: true });
    writeFileSync(
      path.join(targetDir, "index.json"),
      readFileSync(path.join(stagingDir, "index.json"), "utf8"),
      "utf8",
    );
    log(`已写入 ${outputs.length} 条路由 × ${LOCALES.length} 语言 = ${outputs.length * 2} 页`);
  } finally {
    rmSync(stagingDir, { recursive: true, force: true });
  }
}

withPackageLock(ROOT, "workspace-checks", main).catch((error: unknown) => {
  const message = error instanceof Error ? (error.stack ?? error.message) : String(error);
  log(`错误: ${message}`);
  process.exitCode = 1;
});

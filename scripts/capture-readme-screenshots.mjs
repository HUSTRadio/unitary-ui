import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { chromium } from "@playwright/test";
import { createScreenshotArtifacts, screenshotsMatch } from "./lib/readme-screenshots.mjs";
import { packageCommand } from "./lib/package-command.mjs";
import { withPackageLock } from "./lib/package-script-lock.mjs";
import { proxyPreviewRequest, startDocsPreview } from "./lib/docs-preview.mjs";
import { buildReadmePreview, cleanupReadmePreview } from "./lib/readme-preview.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "images", "styleguide");
const README_ZH = path.join(ROOT, "README.md");
const README_EN = path.join(ROOT, "README.en.md");
const WIDTH = 1440;
const HEIGHT = 900;
/**
 * 每次捕获先构建文档站，再从独立临时目录预览；导航仍使用有限预算。
 * Build the docs site before each capture and keep preview navigation bounded.
 */
const NAVIGATION_TIMEOUT_MS = 120_000;
const CHECK = process.argv.includes("--check");
const UPDATE_ON_DRIFT = process.argv.includes("--update-on-drift");
const BLOCK_START = "<!-- STYLEGUIDE_SCREENSHOTS_START -->";
const BLOCK_END = "<!-- STYLEGUIDE_SCREENSHOTS_END -->";

export async function startPreview({ root = ROOT, serve = startDocsPreview } = {}) {
  const buildDir = await buildReadmePreview(root);
  try {
    const preview = await serve(buildDir);
    let requestError;
    return {
      url: preview.url,
      // 主机切换网络时 Chromium 会取消本地请求，沿用文档抓取的回环代理。
      // Reuse the docs proxy so Chromium network changes don't cancel loopback requests.
      async attach(page) {
        await page.route(`${preview.url}/**`, (route) =>
          proxyPreviewRequest(route, (error) => {
            requestError ??= error;
          }),
        );
      },
      async close() {
        try {
          await preview.close();
          if (requestError) throw requestError;
        } finally {
          await cleanupReadmePreview(buildDir);
        }
      },
    };
  } catch (error) {
    await cleanupReadmePreview(buildDir);
    throw error;
  }
}

export async function settle(page) {
  // 停止 JS 动画并还原静态插画；CSS 覆盖无法终止 Motion 和 Hitu 的播放。
  // Stop JavaScript motion and restore static illustrations before capturing.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await useBundledCaptureFonts(page);
  await page.evaluate(async () => {
    // 路由切换后新挂载的图片也必须完成解码；不等待视口外的 lazy 图片。
    // Decode newly mounted viewport images without waiting for offscreen lazy images.
    const candidates = [...document.images].filter((image) => {
      const rect = image.getBoundingClientRect();
      return (
        getComputedStyle(image).visibility !== "hidden" &&
        rect.width > 0 &&
        rect.height > 0 &&
        rect.top < innerHeight &&
        rect.bottom > 0 &&
        rect.left < innerWidth &&
        rect.right > 0
      );
    });
    // IntersectionObserver 同时考虑祖先 overflow 裁剪，避免等待轮播中不可见的 lazy 图片。
    // Account for ancestor clipping so hidden lazy carousel slides cannot stall the capture.
    const visibleImages = await new Promise((resolve) => {
      if (candidates.length === 0) return resolve([]);
      const entries = new Map();
      const observer = new IntersectionObserver((records) => {
        for (const record of records) entries.set(record.target, record);
        if (entries.size !== candidates.length) return;
        observer.disconnect();
        resolve(
          [...entries.values()]
            .filter(
              (entry) =>
                entry.isIntersecting &&
                entry.intersectionRect.width > 0 &&
                entry.intersectionRect.height > 0,
            )
            .map((entry) => entry.target),
        );
      });
      for (const image of candidates) observer.observe(image);
    });
    await Promise.all(visibleImages.map((image) => image.decode()));
    await document.fonts.ready;
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  });
  await page.addStyleTag({
    content:
      "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}",
  });
  await page.waitForTimeout(300);
}

export async function useBundledCaptureFonts(page) {
  // The library intentionally prefers installed full fonts. Captures must use
  // the shipped subsets so a maintainer's installed fonts cannot change PNGs.
  // Derive paired families from the real stylesheet, including compiled utilities.
  await page.evaluate(() => {
    const visit = (rules) => {
      for (const rule of rules) {
        if (rule.style) {
          for (const property of ["font-family", "--font-sans", "--font-mono"]) {
            const original = rule.style.getPropertyValue(property);
            const families = original.split(",").map((family) => family.trim());
            const names = families.map((family) => family.replace(/^["']|["']$/g, ""));
            const bundled = families.filter(
              (_, index) => !names.includes(`${names[index]} Subset`),
            );
            if (bundled.length !== families.length) {
              rule.style.setProperty(
                property,
                bundled.join(", "),
                rule.style.getPropertyPriority(property),
              );
            }
          }
        }
        if (rule.cssRules) visit(rule.cssRules);
      }
    };
    for (const sheet of document.styleSheets) visit(sheet.cssRules);
  });
}

async function setTheme(page, theme) {
  const button = page
    .locator('[data-slot="docs-topbar-actions"] [data-slot="theme-switcher"] [role="radio"]')
    .nth(theme === "dark" ? 2 : 0);
  await button.waitFor({ state: "visible" });
  if ((await button.getAttribute("aria-checked")) !== "true") await button.click();
  await page.waitForFunction((value) => document.documentElement.dataset.theme === value, theme);
  await page.mouse.move(0, 0);
}

export async function discoverPatterns(page) {
  const link = page.locator('[data-slot="docs-sidebar"] a[href="/patterns/workflows"]');
  await link.click({ timeout: NAVIGATION_TIMEOUT_MS });
  const sections = page.locator("#main-content [data-pattern]");
  await sections.first().waitFor({ state: "visible", timeout: NAVIGATION_TIMEOUT_MS });
  const patterns = await sections.evaluateAll((nodes) =>
    nodes.map((node) => ({
      key: node.dataset.pattern ?? "",
      labelZh: node.dataset.readmeLabelZh?.trim() ?? "",
      labelEn: node.dataset.readmeLabelEn?.trim() ?? "",
    })),
  );
  for (const item of patterns) {
    if (!/^[a-z0-9-]+$/.test(item.key) || !item.labelZh || !item.labelEn) {
      throw new Error(`Invalid docs screenshot metadata: ${JSON.stringify(item)}`);
    }
  }
  if (new Set(patterns.map((item) => item.key)).size !== patterns.length) {
    throw new Error("Duplicate data-pattern values on the workflows page");
  }
  return patterns;
}

export function createCapturePage(browser) {
  return browser.newPage({
    viewport: { width: WIDTH, height: HEIGHT },
    reducedMotion: "reduce",
  });
}

async function capture(outputDir, onPages) {
  const preview = await startPreview();
  let browser;
  try {
    browser = await chromium.launch();
    const page = await createCapturePage(browser);
    await preview.attach(page);
    await page.goto(preview.url, {
      waitUntil: "networkidle",
      timeout: NAVIGATION_TIMEOUT_MS,
    });
    const pages = await discoverPatterns(page);
    onPages(pages);

    for (const theme of ["light", "dark"]) {
      await setTheme(page, theme);
      for (const item of pages) {
        const section = page.locator(`#main-content [data-pattern="${item.key}"]`);
        await section.scrollIntoViewIfNeeded();
        await settle(page);
        await section.screenshot({
          path: path.join(outputDir, `${item.key}-${theme}.png`),
          animations: "disabled",
        });
      }
    }
    await page.unrouteAll({ behavior: "wait" });
    await page.close();
    return pages;
  } finally {
    try {
      if (browser) await browser.close();
    } finally {
      await preview.close();
    }
  }
}

function escapeCell(value) {
  return value.replaceAll("|", "\\|");
}

function renderTable(pages, locale) {
  const header = locale === "zh" ? "| 示例 | Light | Dark |" : "| Example | Light | Dark |";
  const alignment = "| --- | --- | --- |";
  const rows = pages.map((item) => {
    const label = locale === "zh" ? item.labelZh : item.labelEn;
    const safe = escapeCell(label);
    return `| ${safe} | ![${safe} Light](images/styleguide/${item.key}-light.png) | ![${safe} Dark](images/styleguide/${item.key}-dark.png) |`;
  });
  return [BLOCK_START, header, alignment, ...rows, BLOCK_END].join("\n");
}

function replaceBlock(markdown, replacement, filename) {
  const startCount = markdown.split(BLOCK_START).length - 1;
  const endCount = markdown.split(BLOCK_END).length - 1;
  if (startCount !== 1 || endCount !== 1) {
    throw new Error(`${filename} must contain exactly one managed screenshot marker pair`);
  }
  const start = markdown.indexOf(BLOCK_START);
  const end = markdown.indexOf(BLOCK_END);
  if (end < start) {
    throw new Error(`${filename} has invalid managed screenshot marker order`);
  }
  return `${markdown.slice(0, start)}${replacement}${markdown.slice(end + BLOCK_END.length)}`;
}

function runFormatter(targetPath) {
  const args = ["fmt", targetPath, "--write"];
  const result = spawnSync(
    process.execPath,
    packageCommand(ROOT, ["bin", "vite-plus", "vp", ...args]),
    {
      cwd: ROOT,
      encoding: "utf8",
      shell: false,
    },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(
      `Formatter failed for ${targetPath}: ${[result.stdout, result.stderr].filter(Boolean).join("\n")}`,
    );
  }
}

async function formatBlocks(stagingRoot, pages) {
  const zhPath = path.join(stagingRoot, "screenshots.zh.md");
  const enPath = path.join(stagingRoot, "screenshots.en.md");
  await Promise.all([
    fs.writeFile(zhPath, renderTable(pages, "zh"), "utf8"),
    fs.writeFile(enPath, renderTable(pages, "en"), "utf8"),
  ]);
  runFormatter(zhPath);
  runFormatter(enPath);
  const [zh, en] = await Promise.all([fs.readFile(zhPath, "utf8"), fs.readFile(enPath, "utf8")]);
  return { zh: zh.trim(), en: en.trim() };
}

async function compareFile(expectedPath, actualPath) {
  try {
    const [expected, actual] = await Promise.all([
      fs.readFile(expectedPath),
      fs.readFile(actualPath),
    ]);
    return screenshotsMatch(expected, actual);
  } catch {
    return false;
  }
}

async function findDrift(stagingDir, pages, expectedReadmes) {
  const expectedNames = pages.flatMap((item) => [`${item.key}-light.png`, `${item.key}-dark.png`]);
  const actualNames = await fs.readdir(OUT).catch(() => []);
  const drift = [];

  for (const name of expectedNames) {
    if (!(await compareFile(path.join(stagingDir, name), path.join(OUT, name)))) {
      drift.push(`images/styleguide/${name}`);
    }
  }
  for (const name of actualNames) {
    if (name.endsWith(".png") && !expectedNames.includes(name)) {
      drift.push(`images/styleguide/${name} (stale)`);
    }
  }
  const [currentZh, currentEn] = await Promise.all([
    fs.readFile(README_ZH, "utf8"),
    fs.readFile(README_EN, "utf8"),
  ]);
  if (currentZh !== expectedReadmes.zh) drift.push("README.md");
  if (currentEn !== expectedReadmes.en) drift.push("README.en.md");
  return drift;
}

async function applyGenerated(stagingDir, pages, expectedReadmes) {
  await fs.mkdir(OUT, { recursive: true });
  const expectedNames = pages.flatMap((item) => [`${item.key}-light.png`, `${item.key}-dark.png`]);
  const actualNames = await fs.readdir(OUT).catch(() => []);
  await Promise.all(
    actualNames
      .filter((name) => name.endsWith(".png") && !expectedNames.includes(name))
      .map((name) => fs.rm(path.join(OUT, name))),
  );
  await Promise.all(
    expectedNames.map((name) => fs.copyFile(path.join(stagingDir, name), path.join(OUT, name))),
  );
  await Promise.all([
    fs.writeFile(README_ZH, expectedReadmes.zh, "utf8"),
    fs.writeFile(README_EN, expectedReadmes.en, "utf8"),
  ]);
}

async function main() {
  const artifacts = await createScreenshotArtifacts(ROOT, process.argv.slice(2));
  let stagingRoot;
  let pages = [];
  let drift = [];
  try {
    stagingRoot = await fs.mkdtemp(path.join(os.tmpdir(), "unitary-readme-shots-"));
    pages = await capture(stagingRoot, (discovered) => {
      pages = discovered;
    });
    const [currentZh, currentEn] = await Promise.all([
      fs.readFile(README_ZH, "utf8"),
      fs.readFile(README_EN, "utf8"),
    ]);
    const blocks = await formatBlocks(stagingRoot, pages);
    const expectedReadmes = {
      zh: replaceBlock(currentZh, blocks.zh, "README.md"),
      en: replaceBlock(currentEn, blocks.en, "README.en.md"),
    };
    drift = await findDrift(stagingRoot, pages, expectedReadmes);

    if (CHECK) {
      await artifacts?.write(
        {
          status: drift.length > 0 ? "drift" : "passed",
          pages: pages.map((item) => item.key),
          drift,
        },
        stagingRoot,
      );
      if (drift.length > 0) {
        process.stderr.write(
          `[readme-screenshots] drift detected:\n${drift.map((item) => `  ${item}`).join("\n")}\n`,
        );
        if (UPDATE_ON_DRIFT) {
          // 复用发现漂移的同一份采样，避免第二次启动浏览器得到不同结果。
          // Apply the exact capture that detected drift instead of sampling again.
          await applyGenerated(stagingRoot, pages, expectedReadmes);
          console.log(
            `[readme-screenshots] updated ${drift.length} managed files from the checked capture`,
          );
        }
        process.exitCode = 2;
        return;
      }
      console.log(`[readme-screenshots] check passed: ${pages.length} pages × 2 themes`);
      return;
    }

    await applyGenerated(stagingRoot, pages, expectedReadmes);
    console.log(
      JSON.stringify({
        screenshots: pages.length * 2,
        pages: pages.map((item) => item.key),
        viewport: `${WIDTH}x${HEIGHT}`,
        out: OUT,
      }),
    );
  } catch (error) {
    await artifacts
      ?.write(
        {
          status: "error",
          pages: pages.map((item) => item.key),
          drift,
          error: error.message ?? String(error),
        },
        stagingRoot,
      )
      .catch((reportError) => {
        console.error(
          `[readme-screenshots] failed to save diagnostics: ${reportError.message ?? reportError}`,
        );
      });
    throw error;
  } finally {
    if (stagingRoot) await fs.rm(stagingRoot, { recursive: true, force: true });
  }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
  withPackageLock(ROOT, "workspace-checks", main).catch((error) => {
    console.error(error.stack ?? error);
    process.exitCode = 1;
  });
}

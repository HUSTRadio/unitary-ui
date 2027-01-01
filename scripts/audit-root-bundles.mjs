import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { chromium } from "@playwright/test";
import { CONSUMER_TARBALL, pnpmCommand, runConsumerCommand } from "./lib/docs-package-consumer.mjs";
import { startDocsPreview } from "./lib/docs-preview.mjs";
import { rootBundleFixtures, rootBundleSource } from "./lib/root-bundle-fixtures.mjs";
import { characterAsset, validateInstalledPackage } from "./lib/package-artifact.mjs";

// Compress individual responses. Summing the tarball or all emitted assets would
// include unused fonts and lazy illustrations in the initial download.
export function resourceSizes(bytes) {
  return {
    bytes: bytes.length,
    gzip: gzipSync(bytes).length,
    brotli: brotliCompressSync(bytes, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }).length,
  };
}

export function verifyCachedReload(resources, reload) {
  const entries = [...reload.initial, ...reload.play];
  assert.ok(resources.length, "No assets measured");
  assert.deepEqual(entries.map(entry => entry.file).sort(), resources.map(asset => asset.file).sort(), "Reload asset inventory changed");
  for (const asset of resources) {
    assert.match(asset.cacheControl ?? "", /\bimmutable\b/, asset.file);
  }
  for (const entry of entries) assert.equal(entry.transferSize, 0, `Reload downloaded ${entry.file}`);
}

async function measuredResources(page) {
  return page.evaluate(() => performance.getEntriesByType("resource")
    .filter(entry => entry.name.startsWith(location.origin + "/"))
    .map(entry => ({ file: new URL(entry.name).pathname, transferSize: entry.transferSize })));
}

async function waitForConsumer(page) {
  await page.waitForFunction(() => window.consumerReady === true);
  await page.waitForFunction(() => Number.parseFloat(document.documentElement.style.getPropertyValue("--font-metric-cjk-ratio")) > 0);
  await page.evaluate(() => document.fonts.ready);
}

export function compareRootBundles(results, before) {
  for (const result of results) {
    const previous = before.fixtures.find(item => item.id === result.id);
    assert.ok(previous, `Missing baseline ${result.id}`);
    assert.ok(result.initialGzipBytes <= previous.initialGzipBytes, `${result.id} gzip regression`);
    assert.ok(!result.packages.includes("prismjs"), `${result.id} retains an unused highlighter`);
    if (["theme", "button", "select", "illustration-character", "illustration"].includes(result.id)) assert.ok(!result.packages.includes("recharts"), `${result.id} retains unused charts`);
    if (["theme", "button", "select", "chart", "illustration"].includes(result.id)) {
      assert.equal(result.inlineImageBytes, 0, `${result.id} retains character posters`);
      assert.ok(!result.packages.includes("lottie-web"), `${result.id} retains an unused player`);
    }
  }
  for (const id of ["theme", "button", "select"]) assert.ok(results.find(result => result.id === id).initialGzipBytes < before.fixtures.find(result => result.id === id).initialGzipBytes, `${id} must improve`);
}

export async function auditRootBundles({ artifact, output, baseline }) {
  const root = path.resolve(import.meta.dirname, "..");
  const archive = fs.readFileSync(artifact);
  const scratch = path.join(root, ".scratch") + path.sep;
  assert.ok(path.resolve(output).startsWith(scratch), "Bundle reports must stay in .scratch");
  fs.mkdirSync(output, { recursive: true });
  const temporaryParent = fs.realpathSync(os.tmpdir());
  const consumer = fs.mkdtempSync(path.join(temporaryParent, "unitary-root-bundles-"));
  const version = name => JSON.parse(fs.readFileSync(path.join(root, "node_modules", name, "package.json"))).version;
  const results = [];
  let browser;
  try {
    // Use the same relative specifier for both builds so the two locks can be compared.
    fs.writeFileSync(path.join(consumer, CONSUMER_TARBALL), archive);
    fs.writeFileSync(path.join(consumer, "package.json"), JSON.stringify({
      private: true, type: "module", dependencies: {
        "@hustradio/unitary-ui": `file:${CONSUMER_TARBALL}`,
        react: version("react"), "react-dom": version("react-dom"),
      },
    }, null, 2));
    const pnpm = pnpmCommand();
    await runConsumerCommand(pnpm[0], [...pnpm.slice(1), "install", "--ignore-workspace", "--ignore-scripts", "--prefer-offline", "--config.manage-package-manager-versions=false"], consumer, {},
      { logFile: path.join(output, "install.log") });
    const lock = fs.readFileSync(path.join(consumer, "pnpm-lock.yaml"));
    fs.writeFileSync(path.join(output, "pnpm-lock.yaml"), lock);
    fs.copyFileSync(path.join(consumer, "package.json"), path.join(output, "package.json"));
    validateInstalledPackage(path.join(consumer, "node_modules/@hustradio/unitary-ui"), fs.readdirSync(path.join(root, "public/fonts")));
    await runConsumerCommand(process.execPath, ["--test", path.join(root, "scripts/test-package-imports.mjs")], root, { UNITARY_PACKAGE_CONSUMER_ROOT: consumer },
      { logFile: path.join(output, "package-imports.log") });
    browser = await chromium.launch({ headless: true });
    for (const fixture of rootBundleFixtures) {
      const directory = path.join(consumer, fixture.id);
      fs.mkdirSync(directory);
      fs.writeFileSync(path.join(directory, "index.html"), '<!doctype html><html lang="en"><body><div id="root"></div><script type="module" src="./main.js"></script></body></html>');
      fs.writeFileSync(path.join(directory, "main.js"), rootBundleSource(fixture));
      const bundle = await build({ configFile: false, root: directory, base: "./", logLevel: "silent", build: { outDir: "dist", write: true } });
      const emitted = (Array.isArray(bundle) ? bundle : [bundle]).flatMap(result => result.output);
      const chunks = emitted.filter(item => item.type === "chunk");
      const byFile = new Map(chunks.map(chunk => [chunk.fileName, chunk]));
      const initial = new Set();
      const visit = name => {
        if (initial.has(name) || !byFile.has(name)) return;
        initial.add(name);
        byFile.get(name).imports.forEach(visit);
      };
      chunks.filter(chunk => chunk.isEntry).forEach(chunk => visit(chunk.fileName));
      const initialChunks = chunks.filter(chunk => initial.has(chunk.fileName));
      const initialCode = initialChunks.map(chunk => chunk.code).join("\n");
      const packageNames = new Set();
      for (const chunk of initialChunks) for (const [id, module] of Object.entries(chunk.modules)) {
        if (!module.renderedLength) continue;
        const matches = [...id.replaceAll("\\", "/").matchAll(/\/node_modules\/((?:@[^/]+\/)?[^/]+)/g)];
        const name = matches.at(-1)?.[1];
        if (name && name !== ".pnpm") packageNames.add(name);
      }
      // Each fixture uses Vite's content-hashed asset URLs. Only this audit enables caching.
      const preview = await startDocsPreview(path.join(directory, "dist"), 0, { cacheAssets: true });
      const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
      const errors = [], failures = [], requested = [];
      try {
        const page = await context.newPage();
        const assets = new Map();
        page.on("pageerror", error => errors.push(error.message));
        page.on("request", request => requested.push(new URL(request.url()).pathname));
        page.on("requestfailed", request => failures.push(request.failure()?.errorText));
        page.on("response", response => {
          const { pathname, origin } = new URL(response.url());
          if (response.status() >= 400) failures.push(`${response.status()} ${pathname}`);
          if (origin === preview.url && /\.(js|css|json|woff2?|ttf)$/.test(pathname)) assets.set(pathname, response);
        });
        async function measureVisit() {
          await waitForConsumer(page);
          const firstPaintRequests = [...requested];
          assert.equal(firstPaintRequests.filter(characterAsset).length, 0);
          const initial = await measuredResources(page);
          if (fixture.id === "illustration-character") {
            await page.getByRole("button", { name: "Play", exact: true }).click();
            await page.locator('[data-slot="illustration-character"][data-state="ready"]').waitFor();
            assert.deepEqual(requested.map(characterAsset).filter(Boolean), ["wave-scene"]);
          }
          const play = (await measuredResources(page)).filter(entry => !firstPaintRequests.includes(entry.file));
          return { initial, play, firstPaintRequests };
        }
        await page.goto(preview.url);
        const cold = await measureVisit();
        const fontMetricCjkRatio = await page.evaluate(() => Number.parseFloat(document.documentElement.style.getPropertyValue("--font-metric-cjk-ratio")));
        const { firstPaintRequests } = cold;
        const resources = [];
        for (const [file, response] of assets) {
          resources.push({
            file, phase: firstPaintRequests.includes(file) ? "initial" : "play",
            cacheControl: response.headers()["cache-control"],
            ...resourceSizes(await response.body()),
          });
        }
        const requests = [...requested];
        requested.length = 0;
        await page.reload();
        const reload = await measureVisit();
        verifyCachedReload(resources, reload);
        assert.deepEqual(errors, [], `${fixture.id} page errors`);
        assert.deepEqual(failures, [], `${fixture.id} failed requests`);
        const result = {
          id: fixture.id,
          initialBytes: initialChunks.reduce((sum, chunk) => sum + Buffer.byteLength(chunk.code), 0),
          initialGzipBytes: initialChunks.reduce((sum, chunk) => sum + gzipSync(chunk.code).length, 0),
          asyncBytes: chunks.filter(chunk => !initial.has(chunk.fileName)).reduce((sum, chunk) => sum + Buffer.byteLength(chunk.code), 0),
          inlineImageBytes: [...initialCode.matchAll(/data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]+/g)].reduce((sum, match) => sum + match[0].length, 0),
          packages: [...packageNames].sort(), fontMetricCjkRatio, firstPaintRequests, requests, errors, failures,
          resources, cold, reload,
        };
        results.push(result);
        console.log(`${result.id}: ${result.initialBytes} bytes / ${result.initialGzipBytes} gzip`);
      } finally {
        await context.close();
        await preview.close();
      }
    }
    const report = {
      artifactSha256: createHash("sha256").update(archive).digest("hex"), artifactBytes: archive.length,
      lockSha256: createHash("sha256").update(lock).digest("hex"),
      pnpm: (await runConsumerCommand(pnpm[0], [...pnpm.slice(1), "--version"], root)).trim(),
      runtime: process.version, vite: version("vite"), browser: browser.version(), fixtures: results,
    };
    fs.writeFileSync(path.join(output, "summary.json"), JSON.stringify(report, null, 2) + "\n");
    if (baseline) {
      const before = JSON.parse(fs.readFileSync(baseline));
      compareRootBundles(results, before);
    }
    return report;
  } finally {
    await browser?.close();
    assert.equal(fs.realpathSync(consumer), consumer);
    assert.equal(path.dirname(consumer), temporaryParent);
    assert.ok(path.basename(consumer).startsWith("unitary-root-bundles-"));
    fs.rmSync(consumer, { recursive: true, force: true });
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const option = name => { const index = process.argv.indexOf(name); return index < 0 ? undefined : process.argv[index + 1]; };
  const artifact = option("--artifact");
  if (!artifact) throw new Error("--artifact must name a built package tarball");
  await auditRootBundles({ artifact, output: path.resolve(option("--output") ?? ".scratch/root-bundles/current"), baseline: option("--baseline") });
}

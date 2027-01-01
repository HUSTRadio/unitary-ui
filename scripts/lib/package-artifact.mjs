import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

export const PACKAGE_NAME = "@hustradio/unitary-ui";
export const REGISTRY = "https://registry.npmjs.org/";

const requiredDocuments = ["LICENSE", "LICENSE.zh-CN.md", "OFL-1.1.txt",
  "CREDITS.md", "CREDITS.en.md", "CHANGELOG.md", "CHANGELOG.en.md",
  "THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.en.md", "README.md", "README.en.md"];

// 识别原始文件名以及 Vite、Next.js 添加的内容哈希。
// Match the original files and their Vite and Next.js content hashes.
export function characterAsset(pathname) {
  return /\/(wave-scene|(?:man-)?walk-sequence)(?:[.-][\w-]+)*\.json$/.exec(pathname)?.[1];
}

export function packageIntegrity(buffer) {
  return `sha512-${createHash("sha512").update(buffer).digest("base64")}`;
}

// Compare actual modules from the installed entries. Two copies can have identical versions.
export function consumerPeerIdentity(consumer, exports) {
  const app = createRequire(path.join(consumer, "package.json"));
  const peers = ["react", "react/jsx-runtime", "react-dom", "react-dom/client"];
  const entries = Object.entries(exports).filter(([, target]) => target.require);
  return Object.fromEntries(entries.map(([key]) => {
    const fromEntry = createRequire(app.resolve(PACKAGE_NAME + key.slice(1)));
    return [key, Object.fromEntries(peers.map(peer => [peer, fromEntry(peer) === app(peer)]))];
  }));
}

/** Next 使用已校验的候选包副本。The Next fixture installs a private copy of the verified bytes. */
export function stageNextCandidate(consumer, filename, args) {
  if (args.length === 0) return undefined;
  assert.equal(args.length, 2, "Pass the candidate tarball and its integrity together");
  const [candidate, integrity] = args;
  assert.equal(path.basename(candidate), filename, "Unexpected Next candidate filename");
  const bytes = readFileSync(candidate);
  assert.equal(packageIntegrity(bytes), integrity, "Next candidate integrity changed");
  const destination = path.join(consumer, filename);
  writeFileSync(destination, bytes, { flag: "wx" });
  return destination;
}

/** Bind reusable release artifacts to their manifest before following an artifact path. */
export function readValidatedPackageArtifact(root) {
  const output = path.join(root, ".scratch/npm-release");
  const manifest = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
  assert.match(manifest.version, /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/, "Invalid candidate version");
  const summary = JSON.parse(readFileSync(path.join(output, "summary.json"), "utf8"));
  assert.equal(summary.name, PACKAGE_NAME);
  assert.equal(summary.version, manifest.version);
  assert.equal(summary.filename, `hustradio-unitary-ui-${manifest.version}.tgz`);
  const bytes = readFileSync(path.join(output, summary.filename));
  assert.equal(summary.integrity, packageIntegrity(bytes), "Candidate artifact integrity changed");
  assert.equal(summary.sha256, createHash("sha256").update(bytes).digest("hex"), "Candidate artifact SHA256 changed");
  const files = JSON.parse(readFileSync(path.join(output, "files.json"), "utf8"));
  assert.deepEqual(files, summary.files);
  validatePackageFiles(files, manifest);
  return { output, manifest, summary, bytes };
}

export function validatePackageFiles(files, manifest) {
  assert.equal(manifest.name, PACKAGE_NAME);
  assert.deepEqual(manifest.publishConfig, { access: "public", registry: REGISTRY });
  const paths = new Set(files.map(file => typeof file === "string" ? file : file.path));
  for (const file of paths) {
    assert.ok(!file.includes("\\") && !file.split("/").includes("..") && !file.startsWith("/"), `Unsafe package path: ${file}`);
    assert.ok(file.startsWith("dist/") || file === "package.json" || requiredDocuments.includes(file), `Unexpected package file: ${file}`);
    assert.ok(!/\.map$|^dist\/(assets\/|index\.html$|demo|gallery-|prefetch-preview)|\/\.scratch\//.test(file), `Application/scratch output: ${file}`);
  }
  const targets = [manifest.main, manifest.module, manifest.types];
  const visit = value => {
    if (typeof value === "string") targets.push(value);
    else for (const child of Object.values(value ?? {})) visit(child);
  };
  visit(manifest.exports);
  for (const file of [...requiredDocuments, ...targets.map(target => target.replace(/^\.\//, ""))]) {
    assert.ok(paths.has(file), `Missing package file: ${file}`);
  }
  for (const file of ["CREDITS.md", "CREDITS.en.md", "CHANGELOG.md", "CHANGELOG.en.md"])
    assert.ok(manifest.files.includes(file), `Missing files allowlist entry: ${file}`);
  return [...paths].sort();
}

/** Check actual installed files, rather than resolving through repository aliases. */
export function validateInstalledPackage(directory, expectedFonts) {
  const manifest = JSON.parse(readFileSync(path.join(directory, "package.json"), "utf8"));
  function checkRelative(owner, reference) {
    assert.ok(!reference.startsWith("@/"), `Unresolved source alias in ${owner}`);
    if (!reference.startsWith(".")) return;
    const target = path.resolve(path.dirname(owner), reference);
    assert.ok(target.startsWith(directory + path.sep), `Reference escapes package: ${reference}`);
    const candidates = [target];
    if (owner.endsWith(".d.ts")) {
      candidates.push(target.replace(/\.js$/, "") + ".d.ts", path.join(target, "index.d.ts"));
    }
    assert.ok(candidates.some(existsSync), `Missing reference in ${path.relative(directory, owner)}: ${reference}`);
  }
  const scan = current => {
    for (const item of readdirSync(current, { withFileTypes: true })) {
      const file = path.join(current, item.name);
      if (item.isDirectory()) scan(file);
      else if (/\.(?:js|cjs|d\.ts)$/.test(item.name)) {
        const text = readFileSync(file, "utf8");
        for (const match of text.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\s*\(\s*)["']([^"']+)["']/g)) checkRelative(file, match[1]);
        for (const match of text.matchAll(/<reference\s+path="([^"]+)"/g)) checkRelative(file, match[1]);
      }
    }
  };
  scan(path.join(directory, "dist"));
  const css = readFileSync(path.join(directory, manifest.exports["./styles.css"]), "utf8");
  const referenceEntry = manifest.exports["./tailwind-reference.css"];
  if (referenceEntry) {
    const owner = path.join(directory, referenceEntry);
    const reference = readFileSync(owner, "utf8");
    for (const match of reference.matchAll(/@import\s*["']([^"']+)["']/g)) checkRelative(owner, match[1]);
  }
  assert.ok(!/url\(["']?\/fonts\//.test(css), "CSS contains absolute font URLs");
  for (const match of css.matchAll(/url\(["']?((?:\.{1,2}\/)*fonts\/[^)'"\s]+)["']?\)/g)) {
    assert.ok(match[1].startsWith("./fonts/"), `CSS font URL must use ./fonts/: ${match[1]}`);
    assert.ok(existsSync(path.join(directory, "dist", match[1])), `Missing CSS font: ${match[1]}`);
  }
  assert.deepEqual(readdirSync(path.join(directory, "dist/fonts")).sort(), [...expectedFonts].sort(), "Font contents differ from canonical assets");
  for (const name of ["THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.en.md"]) {
    const notice = readFileSync(path.join(directory, name), "utf8");
    for (const family of ["Maple Mono", "OPPO Sans", "HarmonyOS Sans", "Material Symbols Rounded"]) assert.ok(notice.includes(family), `${name} omits ${family}`);
    assert.ok(notice.includes("Apache License"), `${name} omits Apache license text`);
  }
}

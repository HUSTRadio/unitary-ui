import { createHash, randomUUID } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium } from "@playwright/test";
import { affectsCorpus } from "./pre-push-classifier.mjs";
import { verificationFiles } from "./verification-context.mjs";

const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
export const isGuide = (file) =>
  /^docs\/site\/src\/content\/component-guides\/guides-\d+(?:-[\w-]+)?\.ts$/.test(file);

// Playwright selects the separate headless shell by default. Track executable
// replacements within a revision as well as upgrades and cache relocations.
function browserIdentity() {
  const executable = chromium.executablePath();
  const revision = executable.match(/^(.*[\\/])chromium-(\d+)[\\/]/);
  if (!revision) return [executable];
  const shell = path.join(revision[1], "chromium_headless_shell-" + revision[2]);
  const identities = [executable];
  if (existsSync(shell)) {
    for (const file of readdirSync(shell, { recursive: true })) {
      if (/^(?:chrome-)?headless[-_]shell(?:\.exe)?$/i.test(path.basename(file))) {
        const stat = lstatSync(path.join(shell, file), { bigint: true });
        identities.push([file, stat.size, stat.mtimeNs, stat.ctimeNs].join(":"));
      }
    }
  }
  return identities;
}

// Hash the files themselves, including unstaged and untracked inputs. HEAD changes
// on commit and cannot tell us whether a developer verified exactly these bytes.
function snapshot(root) {
  /** @type {Record<string, string>} */
  const guides = {};
  /** @type {Record<string, string>} */
  const pageHashes = {};
  const shared = [];
  let index;
  const listed = verificationFiles(root);
  if (listed.includes(".scratch/verification/corpus-v1.json")) throw new Error("Tracked evidence");
  const files = new Set(listed.filter(affectsCorpus));
  // The drift comparator sees even ignored files, including stale pages.
  const collect = (folder) => {
    for (const entry of readdirSync(path.join(root, folder), { withFileTypes: true })) {
      const file = folder + "/" + entry.name;
      if (entry.isDirectory()) collect(file);
      else files.add(file);
    }
  };
  collect("docs/llm/pages");
  for (const extra of [
    "node_modules/.pnpm/lock.yaml",
    "node_modules/.modules.yaml",
    "docs/.env",
    "docs/.env.local",
    "docs/.env.development",
    "docs/.env.development.local",
  ]) {
    if (existsSync(path.join(root, extra))) files.add(extra);
  }
  for (const file of [...files].sort()) {
    const full = path.join(root, file);
    if (!lstatSync(full).isFile()) throw new Error("Unsupported corpus input");
    const bytes = readFileSync(full);
    if (isGuide(file))
      guides[file] = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    else if (file.startsWith("docs/llm/pages/")) pageHashes[file] = digest(bytes);
    else if (file === "docs/llm/index.json") index = digest(bytes);
    else shared.push([file, digest(bytes)]);
  }
  if (!index || !Object.keys(pageHashes).length) throw new Error("Missing corpus");
  const settings = Object.keys(process.env)
    .filter((key) =>
      /^(VITE_|UNITARY_DOCS_|PLAYWRIGHT_|PW_|NODE_OPTIONS$|NODE_ENV$|LANG$|LC_|TZ$)/.test(key),
    )
    .sort()
    .map((key) => [key, process.env[key]]);
  const inputs = digest(
    JSON.stringify([
      realpathSync(root),
      process.version,
      process.platform,
      process.arch,
      os.release(),
      browserIdentity(),
      Intl.DateTimeFormat().resolvedOptions(),
      settings,
      shared,
    ]),
  );
  return { inputs, guides, pageHashes, index };
}

// Local optimization only. The original successful full capture remains the
// baseline even after incremental checks. CI, package checks and generation
// never consult the file. Missing/unreadable evidence means a fresh capture.
export function beginCorpusCheck(root, reuse) {
  if (process.env.CI !== undefined) return;
  const directory = path.join(root, ".scratch", "verification");
  const file = path.join(directory, "corpus-v1.json");
  let current;
  try {
    current = snapshot(root);
    mkdirSync(directory, { recursive: true });
    if (realpathSync(directory) !== path.join(realpathSync(root), ".scratch", "verification"))
      return;
  } catch {
    return;
  }
  const key = digest(JSON.stringify(current));
  let previous;
  if (reuse) {
    try {
      const record = JSON.parse(readFileSync(file, "utf8"));
      if (
        record.version === 1 &&
        record.result === "passed" &&
        record.data.inputs === current.inputs &&
        record.digest === digest(JSON.stringify(record.data))
      ) {
        previous = record;
      }
    } catch {
      /* cold cache */
    }
  }
  const confirm = () => {
    if (digest(JSON.stringify(snapshot(root))) !== key)
      throw new Error(
        "Corpus inputs changed during verification. Run pnpm run docs:llm:check again.",
      );
  };
  if (!reuse && existsSync(file)) {
    try {
      unlinkSync(file);
    } catch {
      return;
    }
  }
  return {
    guides: current.guides,
    hit: previous?.digest === key,
    baseline: previous?.data,
    confirm,
    record() {
      confirm();
      const temp = path.join(directory, `corpus-${randomUUID()}.tmp`);
      try {
        writeFileSync(
          temp,
          JSON.stringify({ version: 1, result: "passed", digest: key, data: current }),
          { flag: "wx", mode: 0o600 },
        );
        renameSync(temp, file);
      } catch {
        if (existsSync(temp)) unlinkSync(temp);
        console.warn("[docs-corpus] Could not persist local verification evidence.");
      }
    },
  };
}

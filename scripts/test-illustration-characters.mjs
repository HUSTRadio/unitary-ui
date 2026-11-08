import fs from "node:fs";
import path from "node:path";
import { build } from "vite";
import { withCharacterWorkspace } from "./hitu/character-tools.mjs";
import { startDocsPreview } from "./lib/docs-preview.mjs";
import { runConsumerCommand } from "./lib/docs-package-consumer.mjs";
import { packageCommand } from "./lib/package-command.mjs";

const root = path.resolve(import.meta.dirname, "..");
const output = path.join(root, ".scratch/illustration-characters");
fs.mkdirSync(output, { recursive: true });
await withCharacterWorkspace(async directory => {
  const artifact = path.join(directory, "docs");
  await build({ configFile: path.join(root, "docs/vite.config.ts"), build: { outDir: artifact, emptyOutDir: true } });
  const preview = await startDocsPreview(artifact);
  try {
    const stdout = await runConsumerCommand(process.execPath,
      [...packageCommand(root, ["bin", "@playwright/test", "playwright", "test", "-c", "playwright.illustration.config.ts", "--max-failures=1"]), ...process.argv.slice(2)], root,
      { UNITARY_DOCS_ARTIFACT: artifact, UNITARY_ILLUSTRATION_PREVIEW: preview.url });
    fs.writeFileSync(path.join(output, "browser.log"), stdout);
    console.log(stdout);
  } finally { await preview.close(); }
});

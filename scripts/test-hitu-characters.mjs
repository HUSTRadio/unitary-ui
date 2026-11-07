import fs from "node:fs";
import path from "node:path";
import { build } from "vite";
import { withCharacterWorkspace } from "./hitu/character-tools.mjs";
import { startDocsPreview } from "./lib/docs-preview.mjs";
import { runConsumerCommand } from "./lib/docs-package-consumer.mjs";
import { packageCommand } from "./lib/package-command.mjs";

const root = path.resolve(import.meta.dirname, "..");
const output = path.join(root, ".scratch/hitu-characters");
fs.mkdirSync(output, { recursive: true });
await withCharacterWorkspace(async directory => {
  const artifact = path.join(directory, "docs");
  const bundle = await build({ configFile: path.join(root, "docs/vite.config.ts"), build: { outDir: artifact, emptyOutDir: true } });
  // Shared chunks can lose their source entry in Vite's manifest. Resolve the
  // delayed introduction from the actual emitted module graph for this audit.
  const manifestFile = path.join(artifact, ".vite/manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestFile));
  const introduction = "examples/hitu-player/default.example.tsx";
  if (!Object.keys(manifest).some(key => key.endsWith(introduction))) {
    const chunks = (Array.isArray(bundle) ? bundle : [bundle]).flatMap(result => result.output);
    const chunk = chunks.find(item => item.type === "chunk" && Object.keys(item.modules).some(id => id.replaceAll("\\", "/").endsWith(introduction)));
    if (!chunk) throw new Error("Missing emitted introduction illustration");
    manifest[introduction] = { file: chunk.fileName, src: introduction };
    fs.writeFileSync(manifestFile, JSON.stringify(manifest));
  }
  const preview = await startDocsPreview(artifact);
  try {
    const stdout = await runConsumerCommand(process.execPath,
      [...packageCommand(root, ["bin", "@playwright/test", "playwright", "test", "-c", "playwright.hitu.config.ts", "--max-failures=1"]), ...process.argv.slice(2)], root,
      { UNITARY_DOCS_ARTIFACT: artifact, UNITARY_HITU_PREVIEW: preview.url });
    fs.writeFileSync(path.join(output, "browser.log"), stdout);
    console.log(stdout);
  } finally { await preview.close(); }
});

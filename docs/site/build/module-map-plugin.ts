import path from "node:path";
import type { Plugin } from "vite";

/** Retain source ownership when a shared chunk no longer has a facade entry. */
export function moduleMapPlugin(): Plugin {
  let root = "";
  return {
    name: "unitary-docs-module-map",
    apply: "build",
    configResolved(config) { root = config.root.replaceAll("\\", "/"); },
    generateBundle(_options, bundle) {
      const entries: [string, string][] = [];
      for (const output of Object.values(bundle)) {
        if (output.type !== "chunk") continue;
        for (const id of Object.keys(output.modules)) {
          const source = id.replaceAll("\\", "/");
          if (!source.startsWith(`${root}/site/src/`) || !/\.[jt]sx?$/.test(source)) continue;
          entries.push([path.posix.relative(root, source), output.fileName]);
        }
      }
      entries.sort(([a], [b]) => a.localeCompare(b, "en"));
      this.emitFile({ type: "asset", fileName: ".vite/module-map.json",
        source: JSON.stringify(Object.fromEntries(entries), null, 2) + "\n" });
    },
  };
}

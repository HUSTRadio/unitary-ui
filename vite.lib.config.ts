import path from "node:path";
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const dependencies = Object.keys(pkg.dependencies ?? {});

// Keep one data URL per poster in the package. Consumers still inline the selected
// posters at build time, and neither module format fetches an image during SSR.
function sharedPosters(): Plugin {
  return {
    name: "unitary-shared-posters",
    renderChunk(_code, chunk, options) {
      const id = chunk.facadeModuleId?.replaceAll("\\", "/");
      if (!id || !/\/vendor\/(?:illustration|hitu)\/characters\/[^/]+\/poster(?:\.dark)?\.png\?inline$/.test(id)) return;
      const file = id.split("?")[0];
      const name = path.posix.basename(file) + ".json";
      if (options.format === "es") {
        this.emitFile({
          type: "asset",
          fileName: path.posix.join(path.posix.dirname(chunk.fileName), name),
          source: JSON.stringify("data:image/png;base64," + readFileSync(file).toString("base64")),
        });
        return `export { default } from "./${name}" with { type: "json" };\n`;
      }
      if (options.format === "cjs") return `exports.default = require("./${name}");\n`;
    },
  };
}

// Both package entries share the ESM-only lazy renderer. Its import.meta.url
// keeps assets relative to the module when a browser bundles the CJS entry.
function characterRuntime(): Plugin {
  let esm: string | undefined;
  return {
    name: "unitary-character-runtime",
    generateBundle(options, bundle) {
      const runtime = Object.values(bundle).find(item => item.type === "chunk" && item.facadeModuleId?.replaceAll("\\", "/").endsWith("/illustration-character-runtime.ts"));
      if (!runtime || runtime.type !== "chunk") return;
      if (options.format === "es") { esm = runtime.fileName; return; }
      if (options.format !== "cjs") return;
      if (!esm) throw new Error("Build the ESM character renderer before CJS");
      const loader = "illustration-character-loader.js";
      this.emitFile({ type: "asset", fileName: loader,
        source: `export const createCharacter = (...args) => import(${JSON.stringify(`./${esm}`)}).then(module => module.createCharacter(...args));\n` });
      for (const item of Object.values(bundle)) if (item.type === "chunk") {
        const relative = (file: string) => {
          const value = path.posix.relative(path.posix.dirname(item.fileName), file);
          return value.startsWith(".") ? value : `./${value}`;
        };
        for (const quote of ['"', "'", "`"]) {
          item.code = item.code.replaceAll(`${quote}${relative(runtime.fileName)}${quote}`, `${quote}${relative(loader)}${quote}`);
        }
        item.dynamicImports = item.dynamicImports.map(file => file === runtime.fileName ? loader : file);
      }
      delete bundle[runtime.fileName];
    },
  };
}

// Library builds do not load documentation or living-styleguide plugins.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), sharedPosters(), characterRuntime()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  build: {
    emptyOutDir: false,
    lib: {
      // The public root and feature facades share one module graph. Internal
      // boundaries let consumers discard unused component implementations.
      entry: path.resolve(import.meta.dirname, "src/lib/bundle.ts"),
      name: "UnitaryStyleFramework",
      fileName: (format) => (format === "cjs" ? "unitary-ui.cjs" : "unitary-ui.es.js"),
      cssFileName: "unitary-ui",
      formats: ["es", "cjs"],
    },
    rollupOptions: {
      // Dependency CSS is extracted into styles.css for Node and browser consumers.
      external: (id) =>
        !id.endsWith(".css") && !id.includes("?url") &&
        (["react", "react-dom"].some((name) => id === name || id.startsWith(`${name}/`)) ||
          dependencies.some((name) => id === name || id.startsWith(`${name}/`))),
      output: (["es", "cjs"] as const).map(format => ({
        format,
        preserveModules: true,
        preserveModulesRoot: path.resolve(import.meta.dirname, "src"),
        entryFileNames: chunk => chunk.facadeModuleId?.replaceAll("\\", "/") === path.resolve(import.meta.dirname, "src/lib/bundle.ts").replaceAll("\\", "/")
          ? (format === "es" ? "unitary-ui.es.js" : "unitary-ui.cjs")
          : `modules/[name]-[hash].${format === "es" ? "js" : "cjs"}`,
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react-dom/client": "ReactDOM",
          "react/jsx-runtime": "ReactJSXRuntime",
        },
      })),
    },
    cssCodeSplit: false,
    sourcemap: false,
  },
});

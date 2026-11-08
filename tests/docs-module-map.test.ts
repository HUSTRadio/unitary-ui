import path from "node:path";
import { expect, it, vi } from "vitest";
import { moduleMapPlugin } from "../docs/site/build/module-map-plugin";

it("records actual shared-chunk ownership without a facade, external modules or source queries", () => {
  const plugin = moduleMapPlugin();
  const root = path.resolve("docs");
  (plugin.configResolved as Function)({ root });
  const emitFile = vi.fn();
  const id = (file: string) => path.join(root, file);
  (plugin.generateBundle as Function).call({ emitFile }, {}, {
    shared: { type: "chunk", fileName: "assets/shared-123.js", modules: {
      [id("site/src/examples/shared/default.example.tsx")]: {},
      [id("site/src/examples/shared/default.example.tsx?example-source")]: {},
      [id("../node_modules/library/index.js")]: {},
    } },
    main: { type: "chunk", fileName: "assets/main-456.js", modules: { [id("site/src/App.tsx")]: {} } },
    css: { type: "asset", fileName: "assets/main.css" },
  });
  expect(emitFile).toHaveBeenCalledTimes(1);
  const asset = emitFile.mock.calls[0][0];
  expect(asset.fileName).toBe(".vite/module-map.json");
  expect(Object.entries(JSON.parse(asset.source))).toEqual([
    ["site/src/App.tsx", "assets/main-456.js"],
    ["site/src/examples/shared/default.example.tsx", "assets/shared-123.js"],
  ]);
});

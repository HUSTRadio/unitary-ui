import { expect, it } from "vitest";
import { brotliCompressSync, constants, gzipSync } from "node:zlib";
import { compareRootBundles, resourceSizes, verifyCachedReload } from "../scripts/audit-root-bundles.mjs";
import { rootBundleFixtures } from "../scripts/lib/root-bundle-fixtures.mjs";

const baseline = { fixtures: rootBundleFixtures.map(({ id }: { id: string }) => ({ id, initialGzipBytes: 100 })) };
const results = () => rootBundleFixtures.map(({ id }: { id: string }) => ({ id, initialGzipBytes: 90, packages: [] as string[], inlineImageBytes: 0 }));

it("measures each response in bytes, gzip and Brotli without counting JavaScript characters", () => {
  const data = Buffer.from("访客数".repeat(200));
  expect(resourceSizes(data)).toEqual({
    bytes: 1800,
    gzip: gzipSync(data).length,
    brotli: brotliCompressSync(data, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }).length,
  });
});

it("accepts lighter root consumers while allowing chart dependencies for the chart", () => {
  const after = results();
  after.find(item => item.id === "chart")!.packages.push("recharts");
  expect(() => compareRootBundles(after, baseline)).not.toThrow();
});

it.each(["theme", "button", "select", "illustration", "illustration-character"])("rejects unused chart retention in %s", id => {
  const after = results();
  after.find(item => item.id === id)!.packages.push("recharts");
  expect(() => compareRootBundles(after, baseline)).toThrow("retains unused charts");
});

it("rejects a byte regression and character posters leaking into a button consumer", () => {
  const after = results();
  after[0].initialGzipBytes = 101;
  expect(() => compareRootBundles(after, baseline)).toThrow("gzip regression");
  after[0].initialGzipBytes = 90;
  after.find(item => item.id === "button")!.inlineImageBytes = 1;
  expect(() => compareRootBundles(after, baseline)).toThrow("retains character posters");
});

it("keeps the Prism bootstrap confined to consumers that use highlighted code", () => {
  const after = results();
  after.find(item => item.id === "button")!.packages.push("prismjs");
  expect(() => compareRootBundles(after, baseline)).toThrow("unused highlighter");
});

it("checks the cache policy and transfer of initial and lazy resources", () => {
  const resources = ["app.js", "wave.json"].map(file => ({ file, cacheControl: "public, max-age=31536000, immutable" }));
  const reload = { initial: [{ file: "app.js", transferSize: 0 }], play: [{ file: "wave.json", transferSize: 0 }] };
  verifyCachedReload(resources, reload);
  expect(() => verifyCachedReload(resources, { ...reload, play: [] })).toThrow("inventory");
  expect(() => verifyCachedReload(resources, { ...reload, play: [{ file: "wave.json", transferSize: 123 }] })).toThrow("downloaded");
  expect(() => verifyCachedReload([{ file: "app.js", cacheControl: "no-store" }, resources[1]], reload)).toThrow("app.js");
});

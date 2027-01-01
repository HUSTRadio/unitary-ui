// @vitest-environment node
import { mkdirSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { expect, it } from "vitest";
import { createPreviewProxy, startDocsPreview } from "../scripts/lib/docs-preview.mjs";

it("bounds cold module requests and drains the queue after a failed response", async () => {
  const failures: Error[] = [];
  const proxy = createPreviewProxy((error: Error) => failures.push(error));
  let pending = 0;
  let peak = 0;
  let fulfilled = 0;
  let aborted = 0;
  const unavailable = new Error("Preview refused a request");
  await Promise.all(Array.from({ length: 65 }, (_, index) => proxy({
    async fetch() {
      peak = Math.max(peak, ++pending);
      await new Promise(resolve => setImmediate(resolve));
      pending--;
      if (index === 0) throw unavailable;
      return { dispose() {} };
    },
    async fulfill() { fulfilled++; },
    async abort() { aborted++; },
  })));
  expect(peak).toBe(16);
  expect(failures).toEqual([unavailable]);
  expect({ fulfilled, aborted, pending }).toEqual({ fulfilled: 64, aborted: 1, pending: 0 });
});

it.each([false, true])("only caches built assets when the transfer audit opts in (%s)", async cacheAssets => {
  const directory = mkdtempSync(path.join(os.tmpdir(), "unitary-cache-"));
  mkdirSync(path.join(directory, "assets"));
  writeFileSync(path.join(directory, "index.html"), "<main>Fixture</main>");
  writeFileSync(path.join(directory, "assets/app-a1b2c3d4.js"), "window.ready = true;");
  const preview = await startDocsPreview(directory, 0, { cacheAssets });
  try {
    const headers = async (file: string) => (await fetch(preview.url + file, { method: "HEAD" })).headers.get("cache-control");
    expect(await headers("/")).toBe("no-store");
    expect(await headers("/assets/app-a1b2c3d4.js")).toBe(cacheAssets ? "public, max-age=31536000, immutable" : "no-store");
  } finally {
    await preview.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

it("serves the built artifact and range requests without source fallback", async () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), "unitary-docs-preview-"));
  writeFileSync(path.join(directory, "index.html"), "<main>Built docs</main>");
  writeFileSync(path.join(directory, "demo.mp4"), "0123456789");
  const preview = await startDocsPreview(directory);
  try {
    const index = await fetch(preview.url);
    expect(await index.text()).toContain("Built docs");
    expect((await fetch(`${preview.url}/site/src/main.tsx`)).status).toBe(404);
    expect((await fetch(`${preview.url}/%2e%2e%2fpackage.json`)).status).toBe(404);
    const range = await fetch(`${preview.url}/demo.mp4`, { headers: { Range: "bytes=2-5" } });
    expect(range.status).toBe(206);
    expect(range.headers.get("content-range")).toBe("bytes 2-5/10");
    expect(await range.text()).toBe("2345");
    expect((await fetch(`${preview.url}/demo.mp4`, { headers: { Range: "bytes=20-" } })).status).toBe(416);
  } finally {
    await preview.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

it("retries a reset GET, but reports a persistent reset to the capture owner", async () => {
  const { createServer } = await import("node:http");
  const { request } = await import("@playwright/test");
  const { proxyPreviewRequest } = await import("../scripts/lib/docs-preview.mjs");
  let attempts = 0;
  const server = createServer((req, res) => {
    attempts++;
    if (attempts === 1 || req.url === "/broken") req.socket.destroy();
    else res.end("preview");
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Missing test server");
  const client = await request.newContext({ baseURL: `http://127.0.0.1:${address.port}` });
  const errors: Error[] = [];
  const events: string[] = [];
  const fetchPreview = (url: string) => proxyPreviewRequest({
    fetch: (options: Parameters<typeof client.get>[1]) => client.get(url, options),
    fulfill: async ({ response }: { response: { text(): Promise<string> } }) => {
      events.push(await response.text());
    },
    abort: async () => { events.push("abort"); },
  }, (error: Error) => errors.push(error));
  try {
    await fetchPreview("/example");
    expect(attempts).toBe(2);
    expect(events).toEqual(["preview"]);
    expect(errors).toHaveLength(0);
    attempts = 0;
    await fetchPreview("/broken");
    expect(attempts).toBe(3);
    expect(events).toEqual(["preview", "abort"]);
    expect(errors).toHaveLength(1);
    expect(errors[0].message).toMatch(/ECONNRESET|socket hang up/);
  } finally {
    await client.dispose();
    server.closeAllConnections();
    server.close();
  }
}, 20_000);

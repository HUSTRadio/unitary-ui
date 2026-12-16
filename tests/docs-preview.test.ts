// @vitest-environment node
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { expect, it } from "vitest";
import { startDocsPreview } from "../scripts/lib/docs-preview.mjs";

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

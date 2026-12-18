import { existsSync, realpathSync } from "node:fs";
import path from "node:path";

export const root = realpathSync(path.resolve(import.meta.dirname, "../.."));

export function portNumber(value) {
  if (!/^[1-9]\d{0,4}$/.test(value) || Number(value) > 65535) throw Error("Invalid loopback port");
  return Number(value);
}

// DOM descriptors are untrusted. Return hints for inspection, never a command to execute.
export function sourceHints(pageUrl) {
  if (!pageUrl) return [];
  let route;
  try {
    route = new URL(pageUrl).hash.slice(1);
  } catch {
    return [];
  }
  if (route === "/patterns/workflows") return ["docs/site/src/components/patterns/workflows.tsx"];
  const name = /^\/components\/([a-z0-9-]+)$/.exec(route)?.[1];
  if (!name) return [];
  return [
    `src/components/ui/${name}.tsx`,
    `docs/site/src/examples/${name}`,
    `tests/${name}-api.test.ts`,
  ].filter((file) => existsSync(path.join(root, file)));
}

export async function task(action, id, note, { token, port = "5274" }) {
  if (!token || !/^[A-Za-z0-9_-]+$/.test(token))
    throw Error("Set DEV_SHELL_AGENT_TOKEN for a dedicated Agent visitor");
  const base = `http://127.0.0.1:${portNumber(port)}/api`;
  async function request(endpoint, data) {
    const response = await fetch(base + endpoint, {
      method: data ? "POST" : "GET",
      redirect: "error",
      signal: AbortSignal.timeout(10000),
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: data && JSON.stringify(data),
    });
    if (!response.ok) throw Error(`DevShell rejected ${endpoint} (HTTP ${response.status})`);
    if (response.status !== 204) return response.json();
  }
  const { visitor, snapshot } = await request("/bootstrap");
  if (visitor.kind !== "agent" || realpathSync(snapshot.settings.workspace) !== root) {
    throw Error("Expected an Agent visitor for this checkout");
  }
  const resource = (key) => `queue/${key}`;
  const owner = (key) => snapshot.leases.find((item) => item.resource === resource(key));
  if (action === "list")
    return snapshot.queue
      .filter((item) => item.status === "queued")
      .map((item) => ({
        id: item.id,
        owner: item.ownerId,
        claimedBy: owner(item.id)?.ownerId ?? null,
        title: item.body.slice(0, 120),
        page: item.selection?.pageUrl,
      }));
  const item = snapshot.queue.find((entry) => entry.id === id);
  if (!item) throw Error("Unknown queue ID");
  const lease = owner(id);
  const context = { item, hints: sourceHints(item.selection?.pageUrl), lease };
  if (action === "inspect") return context;
  if (action === "claim") {
    if (item.status !== "queued") throw Error("Item is no longer queued");
    if (lease && (lease.mode !== "exclusive" || lease.ownerId !== visitor.id))
      throw Error("Item already claimed");
    if (!lease) {
      const result = await request("/resources/leases", {
        resource: resource(id),
        mode: "exclusive",
        purpose: "Unitary UI review",
        ttlMs: 900000,
        wait: false,
      });
      context.lease = result.lease;
    }
    return context;
  }
  if (lease?.ownerId !== visitor.id || lease.mode !== "exclusive")
    throw Error("Claim this item first");
  const endpoint = `/resources/leases/${lease.id}`;
  if (action === "renew") return request(endpoint + "/renew", {});
  if (action === "release") {
    await request(endpoint + "/release", {});
    return { released: id };
  }
  if (action === "report" && note?.trim()) {
    const body = `[Unitary UI ${id}] ${note.trim()}`;
    const previous = snapshot.messages.find(
      (message) =>
        message.senderId === visitor.id &&
        message.kind === "direct" &&
        message.recipientIds.includes(item.ownerId) &&
        message.body === body,
    );
    const message =
      previous ??
      (await request("/messages", { kind: "direct", recipientIds: [item.ownerId], body }));
    await request(`/queue/${id}/read`, {});
    await request(endpoint + "/release", {});
    return { messageId: message.id, released: id };
  }
  throw Error(
    "Expected list | inspect ID | claim ID | renew ID | release ID | report ID 'verification notes'",
  );
}

import { afterEach, expect, it, vi } from "vitest";
import { portNumber, root, sourceHints, task } from "../scripts/lib/dev-shell.mjs";

afterEach(() => vi.unstubAllGlobals());

it("limits the workbench to a loopback port and treats page metadata as untrusted", () => {
  expect(portNumber("5274")).toBe(5274);
  for (const value of ["0", "65536", "1@host", "80/redirect", "-1"]) {
    expect(() => portNumber(value)).toThrow();
  }
  expect(sourceHints("http://localhost/#/components/button")).toContain(
    "src/components/ui/button.tsx",
  );
  for (const path of ["../../private", "button?run", "%2f..", "button;false"]) {
    expect(sourceHints("http://localhost/#/components/" + path)).toEqual([]);
  }
});

it("refuses missing credentials and a different checkout before any write", async () => {
  const request = vi.fn(async () =>
    Response.json({
      visitor: { kind: "agent" },
      snapshot: { settings: { workspace: root + "/docs" } },
    }),
  );
  vi.stubGlobal("fetch", request);
  await expect(task("claim", "item", "", { token: "" })).rejects.toThrow("DEV_SHELL_AGENT_TOKEN");
  expect(request).not.toHaveBeenCalled();
  await expect(task("claim", "item", "", { token: "fake" })).rejects.toThrow("checkout");
  expect(request).toHaveBeenCalledTimes(1);
  expect(request).toHaveBeenCalledWith(
    "http://127.0.0.1:5274/api/bootstrap",
    expect.objectContaining({
      method: "GET",
      redirect: "error",
    }),
  );
});

it("keeps the lease after a failed handoff and avoids repeating a delivered message", async () => {
  const snapshot = {
    settings: { workspace: root },
    leases: [{ id: "lock", ownerId: "agent", resource: "queue/item", mode: "exclusive" }],
    queue: [{ id: "item", ownerId: "owner", status: "queued" }],
    messages: [] as Record<string, unknown>[],
  };
  const calls: string[] = [];
  vi.stubGlobal("fetch", async (url: string, options: RequestInit) => {
    const endpoint = new URL(url).pathname;
    calls.push(endpoint);
    if (endpoint === "/api/bootstrap")
      return Response.json({ visitor: { id: "agent", kind: "agent" }, snapshot });
    if (endpoint === "/api/messages") {
      snapshot.messages.push({
        ...JSON.parse(String(options.body)),
        id: "sent",
        senderId: "agent",
      });
      throw Error("lost response");
    }
    return new Response(null, { status: 204 });
  });
  const report = () => task("report", "item", "checked", { token: "fake" });
  await expect(report()).rejects.toThrow("lost response");
  expect(calls).toEqual(["/api/bootstrap", "/api/messages"]);
  await expect(report()).resolves.toEqual({ released: "item", messageId: "sent" });
  expect(calls.slice(2)).toEqual([
    "/api/bootstrap",
    "/api/queue/item/read",
    "/api/resources/leases/lock/release",
  ]);
  expect(snapshot.messages).toMatchObject([{ kind: "direct", recipientIds: ["owner"] }]);
});

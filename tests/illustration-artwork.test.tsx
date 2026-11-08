// @vitest-environment jsdom
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import * as artwork from "../src/vendor/hitu/library/artwork";
import manifest from "../src/vendor/hitu/library/manifest.json";

it("preserves pinned source hashes and intrinsic dimensions for all twelve additions", () => {
  expect(manifest.assets).toHaveLength(12);
  for (const asset of manifest.assets) {
    const bytes = readFileSync(`src/vendor/hitu/library/original/${asset.id}.svg`);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(asset.sha256);
    const Component = artwork[asset.name as keyof typeof artwork];
    expect(Component.width).toBeGreaterThan(0);
    expect(Component.height).toBeGreaterThan(0);
  }
});

it("keeps every SVG reference within its own instance and binds artwork to theme tokens", () => {
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(<>{Object.values(artwork).flatMap((Component, i) => [
    <Component key={`${i}-a`} />, <Component key={`${i}-b`} />,
  ])}</>);
  const ids = [...container.querySelectorAll("[id]")].map(node => node.id);
  expect(new Set(ids).size).toBe(ids.length);
  let references = 0;
  for (const svg of container.querySelectorAll("svg")) {
    expect(svg.innerHTML).toContain("var(--");
    for (const node of svg.querySelectorAll("*")) for (const attribute of node.attributes) {
      const id = attribute.value.match(/^#(.+)$/)?.[1] ?? attribute.value.match(/^url\(#(.+)\)$/)?.[1];
      if (!id) continue;
      references++;
      expect([...svg.querySelectorAll("[id]")].some(target => target.id === id)).toBe(true);
    }
  }
  expect(references).toBeGreaterThan(0);
});

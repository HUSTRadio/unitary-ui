import { describe, expect, test } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FieldError } from "@/components/ui/field-error";

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (relativePath: string) => readFile(path.join(root, relativePath), "utf8");

describe("Input official API contract (G06 audit fixes)", () => {
  test("G06-INPUT-01: sizes are small/default/large mapped to h-8/h-9/h-10, no 'medium'", async () => {
    const src = await read("src/components/ui/input.tsx");
    // Size name union is small | default | large (official has no 'medium')
    expect(src).toMatch(/InputSize\s*=\s*"small"\s*\|\s*"default"\s*\|\s*"large"/);
    // No "medium" size name anywhere (font-medium is a font-weight class, allowed)
    expect(src).not.toMatch(/["']medium["']/);
    // Height map: small -> h-8 (32px), default -> h-9 (36px), large -> h-10 (40px)
    expect(src).toMatch(/size === "small" \? "h-8"/);
    expect(src).toMatch(/size === "large" \? "h-10"/);
    expect(src).toMatch(/"h-9"/);
    // Default size prop is "default" (36px), NOT "medium" (32px)
    expect(src).toMatch(/size = "default"/);
    // The fallback (no size / unknown) must not be h-8
    expect(src).not.toMatch(/size === "large" \? "h-10" : "h-8"/);
  });

  test("G06-INPUT-02: prefix/suffix/rounded/prefixStyling/suffixStyling props with correct render order", async () => {
    const src = await read("src/components/ui/input.tsx");
    expect(src).toMatch(/prefix\??:/);
    expect(src).toMatch(/suffix\??:/);
    expect(src).toMatch(/prefixStyling\??:/);
    expect(src).toMatch(/suffixStyling\??:/);
    expect(src).toMatch(/rounded\??:/);
    // prefix renders before input content, suffix after (inner input is the last data-slot="input")
    const prefixSlot = src.indexOf('data-slot="input-prefix"');
    const inputSlot = src.lastIndexOf('data-slot="input"');
    const suffixSlot = src.indexOf('data-slot="input-suffix"');
    expect(prefixSlot).toBeGreaterThan(-1);
    expect(suffixSlot).toBeGreaterThan(-1);
    expect(inputSlot).toBeGreaterThan(-1);
    expect(prefixSlot).toBeLessThan(inputSlot);
    expect(inputSlot).toBeLessThan(suffixSlot);
  });

  test("G06-INPUT-03: label prop renders an associated <label htmlFor>", async () => {
    const src = await read("src/components/ui/input.tsx");
    expect(src).toMatch(/label\??:/);
    expect(src).toMatch(/<label/);
    expect(src).toMatch(/htmlFor/);
    expect(src).toMatch(/data-slot="input-label"/);
  });

  test("G06-INPUT-04: all sizes use rounded-lg (8px, Apple HIG control radius)", async () => {
    const src = await read("src/components/ui/input.tsx");
    expect(src).toContain('const radius = "rounded-lg"');
    expect(src).toContain("rounded-lg");
    expect(src).not.toContain("rounded-[6px]");
  });

  test("G06-INPUT-06: error alert uses the shared FieldError base layer (4px gap, inline-error token)", async () => {
    const src = await read("src/components/ui/input.tsx");
    // Error rendering is delegated to the shared base layer
    expect(src).toMatch(/import \{ FieldError, FIELD_ERROR_RING, joinDescribedBy \}/);
    expect(src).toMatch(/<FieldError id=\{errorId\}/);
    // Error ring styling comes from the shared constant, not a local copy
    expect(src).not.toMatch(/data-slot="input-error"/);
    const shared = await read("src/components/ui/field-error.tsx");
    // Unified control-to-message gap is 4px (mt-1); token stays semantic
    expect(shared).toMatch(/mt-1 /);
    expect(shared).not.toMatch(/\bmt-2\b/);
    expect(shared).toMatch(/text-error-foreground/);
    expect(renderToStaticMarkup(createElement(FieldError, null, "Required"))).toContain('role="alert"');
  });

  test("slider.tsx stays compatible with the Input API change", async () => {
    const slider = await read("src/components/ui/slider.tsx");
    expect(slider).toMatch(/from "@\/components\/ui\/input"/);
    // Slider's live paired inputs are the supported 32px small size; only the removed
    // historical "medium" name remains forbidden.
    expect(slider).toContain('size="small"');
    expect(slider).not.toContain("medium");
  });

  test("label renders mb-2 on inner text div (8px gap, official label[data-version=v1] structure)", async () => {
    const src = await read("src/components/ui/input.tsx");
    const lines = src.split("\n");
    // mb-2 lives on the inner label text div, NOT on the <label> element itself
    expect(src).toMatch(/<label htmlFor=\{id\} className="block cursor-text">/);
    // the inner label text div (data-slot="input-label") carries mb-2
    const labelDivIdx = lines.findIndex((line) => line.includes('data-slot="input-label"'));
    expect(labelDivIdx).toBeGreaterThan(-1);
    const divClassLine = lines[labelDivIdx + 1];
    expect(divClassLine).toMatch(/className="[^"]*\bmb-2\b[^"]*text-copy-13/);
  });
});

import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";

import { DOCS_ROUTE_SEQUENCE } from "../docs/site/src/data/docs-routes";
import { CORPUS_LOCALES, pagePath, planCorpusCheck } from "../scripts/lib/docs-corpus-scope";

const routes = DOCS_ROUTE_SEQUENCE.filter((route) =>
  ["/", "/components/button", "/components/combobox", "/network/prefetch"].includes(route.to),
);
const file = "docs/site/src/content/component-guides/guides-03.ts";
const draft = `
import type { ComponentGuide } from "../component-guide-schema";
const INPUT: ComponentGuide = { slug: "combobox", locale: "en-US", summary: "Pick one" };
export const GUIDES_03_EN: Record<string, ComponentGuide> = {
  combobox: INPUT,
  button: { slug: "button", locale: "en-US", examples: [{ title: "Action", visible: true }] },
};
export const GUIDES_03_ZH: Record<string, ComponentGuide> = {
  prefetch: { slug: "prefetch", locale: "zh-CN", whenToUse: ["准备资源"] },
};`;
const edited = draft.replace("Pick one", "Select an option");

function example() {
  const pages = Object.fromEntries(
    routes.flatMap((route) =>
      CORPUS_LOCALES.map((locale) => {
        const key = `docs/llm/${pagePath(route, locale)}`;
        return [key, Buffer.from(`verified ${key}\n`)] as const;
      }),
    ),
  );
  const pageHashes = Object.fromEntries(
    Object.entries(pages).map(([name, page]) => [
      name,
      createHash("sha256").update(page).digest("hex"),
    ]),
  );
  const baseline = { guides: { [file]: draft }, pageHashes };
  const readPage = (key: string) => pages[key];
  const plan = (source: string) => planCorpusCheck(baseline, { [file]: source }, routes, readPage);
  return { pages, baseline, readPage, plan };
}

describe("incremental bilingual corpus check", () => {
  it("recaptures both locales of a single changed guide in a shared module", () => {
    const { pages, plan } = example();
    delete pages["docs/llm/pages/en-US/components/combobox.md"];
    const result = plan(edited);
    expect(result?.capture.map((route) => route.to)).toEqual(["/components/combobox"]);
    expect(result?.reuse.size).toBe(6);
    for (const locale of ["zh-CN", "en-US"]) {
      expect(result?.reuse.has(`pages/${locale}/components/combobox.md`)).toBe(false);
      expect(result?.reuse.has(`pages/${locale}/introduction.md`)).toBe(true);
      expect(result?.reuse.has(`pages/${locale}/components/button.md`)).toBe(true);
    }
  });

  it("maps literal guide edits to canonical renderer names including non-component URLs", () => {
    const { plan } = example();
    const result = plan(draft.replace("准备资源", "预取资源").replace("Action", "Button"));
    expect(result?.capture.map((route) => route.to)).toEqual([
      "/network/prefetch",
      "/components/button",
    ]);
    expect(result?.reuse.size).toBe(4);
  });

  it("tracks the owning slug even when another guide contains identical prose", () => {
    const { baseline, plan } = example();
    baseline.guides[file] = draft.replace("Action", "Pick one");
    const result = plan(baseline.guides[file].replace("Pick one", "Choose"));
    expect(result?.capture.map((route) => route.to)).toEqual(["/components/combobox"]);
  });

  it("rejects ambiguous renderer ownership even when the two counts coincide", () => {
    const { baseline, readPage } = example();
    const duplicate = routes.find((route) => route.to === "/components/button")!;
    const ambiguous = routes.map((route) =>
      route.to === "/components/combobox" ? { ...route, renderer: duplicate.renderer } : route,
    );
    expect(
      planCorpusCheck(baseline, { [file]: edited.replace("Action", "Click") }, ambiguous, readPage),
    ).toBeNull();
  });

  it.each([
    ["no guide change", draft],
    ["syntax error", edited + "("],
    ["dynamic module", edited + "run();"],
    ["runtime initializer", edited.replace('"Select an option"', "getCopy()")],
    ["spread", edited.replace("summary:", "...shared, summary:")],
    ["changed key", edited.replaceAll("combobox", "other")],
    ["mismatched slug", edited.replace('"combobox"', '"other"')],
    ["changed export", edited.replace("GUIDES_03_EN", "RENAMED_EN")],
    ["unmapped locale", edited.replace('"en-US"', '"de-DE"')],
    [
      "extra guide",
      edited.replace("combobox: INPUT,", 'combobox: INPUT, a: { slug: "a", locale: "en-US" },'),
    ],
  ])("falls back to full capture on %s", (_, source) => {
    expect(example().plan(source)).toBeNull();
  });

  it("rejects removed, renamed and unmapped guides", () => {
    const { baseline, readPage, plan } = example();
    expect(planCorpusCheck(baseline, {}, routes, readPage)).toBeNull();
    expect(planCorpusCheck(baseline, { "new.ts": edited }, routes, readPage)).toBeNull();
    baseline.guides[file] = draft.replaceAll("combobox", "unknown");
    expect(plan(edited.replaceAll("combobox", "unknown"))).toBeNull();
  });

  it("requires full baseline coverage and unchanged bytes even if index hashes were edited", () => {
    const untouched = "docs/llm/pages/zh-CN/components/button.md";
    const { baseline, pages, plan } = example();
    const original = pages[untouched];
    pages[untouched] = Buffer.from("tampered content");
    expect(plan(edited)).toBeNull();
    delete pages[untouched];
    expect(plan(edited)).toBeNull();
    pages[untouched] = original;
    delete baseline.pageHashes["docs/llm/pages/en-US/components/combobox.md"];
    expect(plan(edited)).toBeNull();
  });
});

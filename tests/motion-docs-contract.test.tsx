// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ComponentApiReference } from "../docs/site/src/components/docs-api-reference";
import { IntroductionPage } from "../docs/site/src/components/docs-pages";
import { getComponentGuide } from "../docs/site/src/content/component-guides";
import { getComponentApi } from "../docs/site/src/data/component-api";
import { getDocsRoute } from "../docs/site/src/data/docs-routes";
import HituExample from "../docs/site/src/examples/illustration/default.example";
import IllustrationArtworkExample from "../docs/site/src/examples/illustration/artwork.example";
import IllustrationCharactersExample from "../docs/site/src/examples/illustration/characters.example";
import IllustrationScenesExample from "../docs/site/src/examples/illustration/scenes.example";
import MotionExample from "../docs/site/src/examples/motion/default.example";
import { LanguageProvider, type DocsLanguage } from "../docs/site/src/i18n/language";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;
let reveal: IntersectionObserverCallback;
let observers: { callback: IntersectionObserverCallback; target?: Element; options?: IntersectionObserverInit }[];

beforeEach(() => {
  observers = [];
  vi.stubGlobal("matchMedia", vi.fn((media: string) => ({
    matches: true, media, addEventListener() {}, removeEventListener() {},
    addListener() {}, removeListener() {},
  })));
  vi.stubGlobal("IntersectionObserver", class {
    record: typeof observers[number];
    constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
      this.record = { callback, options };
      observers.push(this.record);
      reveal = callback;
    }
    observe(target: Element) { this.record.target = target; }
    unobserve() {}
    disconnect() {}
  });
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");
  vi.unstubAllGlobals();
});

async function render(children: React.ReactNode, language: DocsLanguage = "en-US") {
  window.history.replaceState(null, "", `/?lang=${language}`);
  await act(async () => root.render(<LanguageProvider>{children}</LanguageProvider>));
}

describe("Motion and Hitu documentation contracts", () => {
  for (const language of ["zh-CN", "en-US"] as const) {
    it(`documents the Lottie action timing and continuous gait in ${language}`, () => {
      const guide = getComponentGuide("illustration", language)!;
      expect(guide.examples.find(({ id }) => id === "characters")?.description).toContain(language === "zh-CN" ? "两种人物" : "two characters");
      expect(guide.controlledBehavior.status).toBe("covered");
      if (guide.controlledBehavior.status === "not-applicable") throw new Error("Missing character behavior documentation");
      const behavior = guide.controlledBehavior.content.join(" ");
      expect(behavior).toContain("variant=man");
      expect(behavior).toContain("onComplete");
    });

    it(`registers a real API, guide and component route in ${language}`, async () => {
      for (const slug of ["motion", "illustration"]) {
        expect(getDocsRoute(`/components/${slug}`)?.renderer).toEqual({
          kind: "component-detail", componentName: slug,
        });
        expect(getComponentGuide(slug, language)?.examples.map(({ demoKey }) => demoKey)).toEqual(slug === "illustration" ? ["default", "scenes", "artwork", "characters"] : ["default"]);
        expect(getComponentApi(slug)?.importPath).toBe("@hustradio/unitary-ui");
      }
      expect(getComponentGuide("illustration", language)?.examples.find(({ id }) => id === "artwork")).toMatchObject({
        kind: "variant", title: language === "zh-CN" ? "插画集" : "Artwork",
      });
      await render(<><ComponentApiReference componentName="motion" /><ComponentApiReference componentName="illustration" /></>, language);
      const imports = [...container.querySelectorAll("pre code")].map((node) => node.textContent);
      expect(imports.join(" ")).toContain("MotionProvider, motion, AnimatePresence, useMotionTransition");
      for (const name of getComponentApi("illustration")!.exports) expect(imports.join(" ")).toContain(name);
      expect(container.textContent).toContain(language === "zh-CN" ? "静态图与动画均居中等比适配" : "Posters and motion use centered proportional fitting");
      expect(getDocsRoute("/components/hitu-player")).toBeUndefined();
    });

    it(`renders translated controls and the message preset in ${language}`, async () => {
      await render(<HituExample />, language);
      const player = container.querySelector('[data-slot="illustration-scene"]')!;
      expect(player.getAttribute("data-scene")).toBe("message");
      expect(player.getAttribute("role")).toBe("img");
      expect(player.querySelector("img")).not.toBeNull();
      expect(container.querySelector("[data-motion-play]")?.textContent).toBe(language === "zh-CN" ? "播放" : "Play");
      expect(container.querySelector("[data-motion-pause]")?.textContent).toBe(language === "zh-CN" ? "暂停" : "Pause");
      expect(container.querySelector("[data-motion-replay]")?.textContent).toBe(language === "zh-CN" ? "重播" : "Replay");
      expect(player.closest('[data-slot="empty-state"]')).not.toBeNull();
      const loop = container.querySelector<HTMLInputElement>("[data-motion-loop]")!;
      expect(loop.checked).toBe(false);
      act(() => loop.click());
      expect(loop.checked).toBe(true);
    });
    it(`shows accepted character actions and the research archive in ${language}`, async () => {
      await render(<IllustrationCharactersExample />, language);
      expect([...container.querySelectorAll("[data-illustration-character-demo]")].map(node => node.getAttribute("data-illustration-character-demo"))).toEqual(["wave", "walk", "walk-man"]);
      expect(container.querySelector("[data-cc-candidate-review], video")).toBeNull();
      expect(container.querySelector("[data-illustration-research]")).toBeNull();
    });

    it(`gives every animation its own ready-to-use public tag in ${language}`, async () => {
      await render(<><IllustrationScenesExample /><IllustrationCharactersExample /></>, language);
      expect([...container.querySelectorAll("[data-scene-demo]")].map(node => node.getAttribute("data-scene-demo")))
        .toEqual(["analytics", "security", "message", "reading", "empty", "searching"]);
      const snippets = [...container.querySelectorAll("[data-illustration-snippet]")];
      expect(snippets).toHaveLength(9);
      for (const snippet of snippets) {
        await act(async () => (snippet.querySelector("button[aria-expanded]") as HTMLButtonElement).click());
        const code = snippet.querySelector("pre")?.textContent ?? "";
        expect(code).toContain('from "@hustradio/unitary-ui"');
        expect(code).toMatch(/<Illustration(?:Scene|Character)/);
        expect(code).not.toMatch(/<svg|<path|clipPath|BoxSurface|artwork-data/);
      }
    });

    it(`completes reduced-motion UI state changes in ${language}`, async () => {
      await render(<MotionExample />, language);
      expect(container.querySelector("[data-motion-content]")).not.toBeNull();
      const toggle = container.querySelector<HTMLButtonElement>("[data-motion-toggle]")!;
      expect(toggle.textContent).toBe(language === "zh-CN" ? "切换内容" : "Toggle Content");
      await act(async () => toggle.click());
      expect(container.querySelector("[data-motion-content]")).toBeNull();
      await act(async () => toggle.click());
      expect(container.querySelector("[data-motion-content]")).not.toBeNull();
    });

    it(`presents four static character artworks without playback controls in ${language}`, async () => {
      await render(<IllustrationArtworkExample />, language);
      const gallery = container.querySelector("[data-illustration-artwork]")!;
      const cards = [...gallery.querySelectorAll("[data-illustration-asset]")];
      expect(cards).toHaveLength(18);
      expect(gallery.querySelector("[data-character-play], [data-scene-play], [role=status]")).toBeNull();
      for (const card of cards) {
        const image = card.querySelector('[data-slot="illustration"]')!;
        expect(image.getAttribute("role")).toBe("img");
        expect(image.getAttribute("data-frame")).toBe("0");
        expect(image.getAttribute("data-playing")).toBe("false");
        expect(image.getAttribute("aria-label")).toBe(card.querySelector("figcaption")?.textContent);
      }
      expect(gallery.textContent).toContain("IllustrationComputer");
      const ids = [...gallery.querySelectorAll("[id]")].map(node => node.id);
      expect(new Set(ids).size).toBe(ids.length);
    });
  }

  it("uses copyable examples in the standalone styleguide without the docs language provider", async () => {
    await act(async () => root.render(<IllustrationScenesExample />));
    const snippet = container.querySelector("[data-illustration-snippet]")!;
    await act(async () => (snippet.querySelector("button[aria-expanded]") as HTMLButtonElement).click());
    expect(snippet.querySelector("pre")?.textContent).toContain("IllustrationScene");
  });

  it("keeps the introduction title and cards rendered while the independent illustration waits for the viewport", async () => {
    await render(<IntroductionPage />);
    expect(container.querySelector("h1")?.textContent).toBe("Unitary");
    expect(container.querySelectorAll('[data-slot="docs-card"]')).toHaveLength(5);
    expect(container.querySelector("[data-motion-intro]")).not.toBeNull();
    expect(container.querySelector('[data-slot="illustration-scene"]')).toBeNull();
    expect(observers[0].options?.rootMargin).toBe("0px");
    await act(async () => reveal([{ isIntersecting: true, intersectionRatio: 1 } as IntersectionObserverEntry], {} as IntersectionObserver));
    await vi.waitFor(async () => {
      await act(async () => {});
      expect(container.querySelector('[data-slot="illustration-scene"]')).not.toBeNull();
    });
    expect(container.querySelector('[data-slot="illustration-scene"]')?.getAttribute("data-playing")).toBe("false");
    expect(container.querySelectorAll('[data-slot="docs-card"]')).toHaveLength(5);
  });
});

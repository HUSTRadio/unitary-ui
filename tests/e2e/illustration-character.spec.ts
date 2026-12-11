import { expect, test, type Locator, type Page } from "@playwright/test";
import { PNG } from "pngjs";
import { readFileSync } from "node:fs";

test.setTimeout(60_000);
async function open(page: Page, theme: "light" | "dark" = "light", width = 1440, language = "en-US") {
  const errors: string[] = [], external: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("request", request => { if (/rive\.app|lottiefiles\.com|unpkg|jsdelivr/.test(request.url())) external.push(request.url()); });
  await page.setViewportSize({ width, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(value => {
    localStorage.setItem("unitary-docs-language", value.language); localStorage.setItem("unitary-theme-preference", value.theme);
  }, { theme, language });
  await page.goto("/#/components/illustration");
  const demo = page.locator('[data-illustration-character-demo="wave"]');
  await demo.scrollIntoViewIfNeeded(); await expect(demo).toBeVisible();
  return { errors, external };
}
const card = (page: Page, action: string) => page.locator(`[data-illustration-character-demo="${action}"]`);
const character = (demo: Locator) => demo.locator('[data-slot="illustration-character"]');
async function pixels(demo: Locator) { return demo.locator("canvas").evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL()); }
async function silhouette(demo: Locator) {
  return demo.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
    const data = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height).data;
    let hash = 2166136261; for (let i = 3; i < data.length; i += 4) hash = Math.imul(hash ^ data[i], 16777619);
    return hash;
  });
}
async function begin(demo: Locator) {
  await demo.locator("[data-character-play]").click();
  await expect(character(demo)).toHaveAttribute("data-state", "ready");
  await expect(character(demo)).toHaveAttribute("data-playing", "true");
}
async function advancing(demo: Locator) { const first = await pixels(demo); await expect.poll(() => pixels(demo)).not.toBe(first); }

function figureBounds(bytes: Buffer, includeNeutral: boolean) {
  const png = PNG.sync.read(bytes);
  let left = png.width, top = png.height, right = -1, bottom = -1;
  const background = 4 * Math.floor(png.width / 2);
  // Compare dark artwork and greetings against the preview surface to retain
  // neutral details. For light walking, chroma excludes the ground shadow.
  for (let y = 8; y < png.height - 8; y++) for (let x = 8; x < png.width - 8; x++) {
    const i = (y * png.width + x) * 4;
    const [red, green, blue] = png.data.subarray(i, i + 3);
    const contrast = includeNeutral
      ? Math.max(Math.abs(red - png.data[background]), Math.abs(green - png.data[background + 1]), Math.abs(blue - png.data[background + 2]))
      : Math.max(red, green, blue) - Math.min(red, green, blue);
    if (contrast > 20) {
      left = Math.min(left, x); right = Math.max(right, x); top = Math.min(top, y); bottom = Math.max(bottom, y);
    }
  }
  expect(right).toBeGreaterThan(left); expect(bottom).toBeGreaterThan(top);
  return [left, top, right, bottom];
}

function expectMatchingBounds(animated: number[], poster: number[]) {
  const difference = Math.max(...animated.map((edge, index) => Math.abs(edge - poster[index])));
  expect(difference, `Animated bounds ${animated}, poster bounds ${poster}`).toBeLessThanOrEqual(1);
}

for (const theme of ["light", "dark"] as const) for (const action of ["wave", "walk", "walk-man"]) test(`fallback matches its reference in square and rectangular frames (${theme}, ${action})`, async ({ page }) => {
  if (action !== "wave") {
    // Freeze the real artwork at the poster phase so this test compares fitting,
    // independently of the continuous walk's intentional transparent completion.
    const sequence = action === "walk-man" ? "poritos-walk/man-walk-sequence" : "haider-walk/walk-sequence";
    const data = JSON.parse(readFileSync(`src/vendor/hitu/characters/${sequence}${theme === "dark" ? ".dark" : ""}.json`, "utf8"));
    data.layers[0].tm = { a: 0, k: data.markers.find((marker: { cm: string }) => marker.cm === "poster").tm / data.fr };
    data.layers[0].ks.o = { a: 0, k: 100 };
    await page.route(/walk-sequence[^/]*\.json(?:\?|$)/, route => route.request().resourceType() === "script" ? route.continue() : route.fulfill({ json: data }));
  }
  const { errors } = await open(page, theme);
  const demo = card(page, action), image = character(demo);
  const includeNeutral = theme === "dark" || action === "wave";
  await demo.scrollIntoViewIfNeeded();
  for (const [width, height] of [[320, 320], [400, 240], [240, 400]]) {
    await image.evaluate((node, size) => { Object.assign((node as HTMLElement).style, { width: `${size[0]}px`, height: `${size[1]}px` }); }, [width, height]);
    await demo.locator("[data-character-replay]").click();
    if (action !== "wave") {
      await expect(image).toHaveAttribute("data-state", "ready");
      await demo.locator("[data-character-pause]").click();
      // Geometry fixture keeps all native parts at the poster phase. Remove the
      // intentional outer fade so this comparison isolates proportional fit.
      await demo.locator("canvas").evaluate(canvas => { canvas.style.opacity = "1"; });
    } else await expect(demo.getByRole("status")).toHaveText("Completed");
    await page.waitForTimeout(80);
    const animated = figureBounds(await image.screenshot(), includeNeutral);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(image).toHaveAttribute("data-state", "static");
    const fallback = figureBounds(await image.screenshot(), includeNeutral);
    expectMatchingBounds(animated, fallback);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(image).toHaveAttribute("data-state", "ready");
  }
  expect(errors).toEqual([]);
});

for (const walk of ["walk", "walk-man"]) test(`continuous ${walk} fades at the boundaries and stays visible across loop seams`, async ({ page }) => {
  const { errors } = await open(page);
  const demo = card(page, walk); await demo.scrollIntoViewIfNeeded();
  await demo.locator("[data-character-loop]").check(); await begin(demo);
  const alpha = () => demo.locator("canvas").evaluate(canvas => Number(getComputedStyle(canvas).opacity));
  await expect.poll(alpha).toBe(1);
  const start = Date.now();
  while (Date.now() - start < 2800) {
    expect(await alpha()).toBe(1);
    await page.waitForTimeout(35);
  }
  await demo.locator("[data-character-loop]").uncheck();
  await expect(demo.getByRole("status")).toHaveText("Completed");
  expect(await alpha()).toBe(0);
  await page.waitForTimeout(150); expect(await alpha()).toBe(0);
  await demo.locator("[data-character-replay]").click(); await advancing(demo);
  await expect.poll(alpha).toBe(1);
  await demo.locator("[data-character-pause]").click();
  expect(errors).toEqual([]);
});

for (const language of ["zh-CN", "en-US"]) for (const theme of ["light", "dark"] as const) for (const width of [390, 1440]) {
  test(`production illustration page displays all artwork and characters (${language}, ${theme}, ${width}px)`, async ({ page }) => {
    const { errors, external } = await open(page, theme, width, language);
    await expect(page.locator("[data-cc-candidate-review]")).toHaveCount(0);
    await expect(page.locator("[data-illustration-research]")).toHaveCount(0);
    await expect(page.locator("[data-illustration-character-demo]")).toHaveCount(3);
    await expect(page.locator("[data-illustration-asset]")).toHaveCount(18);
    expect(errors).toEqual([]); expect(external).toEqual([]);
  });
}

for (const theme of ["light", "dark"] as const) for (const width of [390, 1440]) {
  test(`characters play, freeze and return to rest (${theme}, ${width}px)`, async ({ page }) => {
    const { errors, external } = await open(page, theme, width);
    for (const action of ["wave", "walk", "walk-man"]) {
      const demo = card(page, action);
      await demo.scrollIntoViewIfNeeded();
      await expect(character(demo)).toHaveAttribute("data-state", "static");
      await begin(demo); await advancing(demo);
      await demo.locator("[data-character-pause]").click();
      await expect(character(demo)).toHaveAttribute("data-playing", "false");
      // Wait for the last already-dispatched frame, then prove the pose freezes.
      await page.waitForTimeout(80); const frozen = await pixels(demo);
      await page.waitForTimeout(250); expect(await pixels(demo)).toBe(frozen);
      await demo.locator("[data-character-play]").click();
      await expect(demo.getByRole("status")).toHaveText("Completed", { timeout: 6000 });
      await expect(character(demo)).toHaveAttribute("data-playing", "false");
      await demo.screenshot({ path: `.scratch/illustration-character/browser/${action}-${theme}-${width}.png` });
      await demo.locator("[data-character-replay]").click();
      await expect(character(demo)).toHaveAttribute("data-playing", "true");
      await expect(demo.getByRole("status")).toHaveText("Completed");
    }
    expect(errors).toEqual([]); expect(external).toEqual([]);
  });
}

for (const walk of ["walk", "walk-man"]) test(`${walk} looping survives ten sequences, respects visibility, and switches palette at the same pose`, async ({ page }) => {
  const { errors } = await open(page);
  // Keep both independently playing instances visible in the stacked demo.
  await page.setViewportSize({ width: 1440, height: 1600 });
  await page.locator("[data-illustration-characters]").scrollIntoViewIfNeeded();
  const greeting = card(page, "wave");
  await greeting.locator("[data-character-loop]").check(); await begin(greeting);
  const demo = card(page, walk); await demo.scrollIntoViewIfNeeded();
  await demo.locator("[data-character-loop]").check(); await begin(demo);
  await page.locator("[data-illustration-characters]").evaluate(element => {
    element.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
  });
  await expect(character(greeting)).toHaveAttribute("data-playing", "true");
  await expect(character(demo)).toHaveAttribute("data-playing", "true");
  // Ten complete four-second greetings also cover ten walking cycles.
  await page.waitForTimeout(41_000); await advancing(demo); await advancing(greeting);
  await expect(greeting.getByRole("status")).toHaveText("Playing");
  await greeting.locator("[data-character-pause]").click();
  await expect(demo.getByRole("status")).toHaveText("Playing");
  await character(demo).evaluate(element => { (element as HTMLElement).style.transform = "translateX(-200vw)"; });
  await expect(character(demo)).toHaveAttribute("data-playing", "false");
  await character(demo).evaluate(element => { (element as HTMLElement).style.removeProperty("transform"); });
  await expect(character(demo)).toHaveAttribute("data-playing", "true");
  await demo.locator("[data-character-pause]").click(); await page.waitForTimeout(80);
  const before = await pixels(demo), pose = await silhouette(demo);
  const darkResource = page.waitForResponse(response => /walk-sequence\.dark[^/]*\.json(?:\?|$)/.test(response.url()) && response.request().resourceType() === "fetch");
  await page.getByRole("radio", { name: "Dark", exact: true }).click();
  await darkResource;
  await expect(character(demo)).toHaveAttribute("data-state", "ready");
  expect(await pixels(demo)).not.toBe(before);
  expect(await silhouette(demo)).toBe(pose);
  await expect(character(demo)).toHaveAttribute("data-playing", "false");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(character(demo)).toHaveAttribute("data-state", "static");
  await expect(character(demo).locator("img")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(character(demo)).toHaveAttribute("data-state", "ready");
  await expect(character(demo)).toHaveAttribute("data-playing", "false");
  expect(errors).toEqual([]);
});

for (const theme of ["light", "dark"] as const) for (const width of [390, 1440]) {
  test(`active wave holds its final pose when looping is disabled (${theme}, ${width}px)`, async ({ page }) => {
    const { errors, external } = await open(page, theme, width);
    const demo = card(page, "wave"), image = character(demo);
    const fallback = figureBounds(await image.screenshot(), true);
    await demo.locator("[data-character-loop]").check();
    await begin(demo); await advancing(demo);
    // Cross the four-second playback duration before disabling the active loop.
    await page.waitForTimeout(4200);
    await expect(demo.getByRole("status")).toHaveText("Playing");
    await advancing(demo);
    await demo.locator("[data-character-loop]").uncheck();
    await expect(demo.getByRole("status")).toHaveText("Completed", { timeout: 6000 });
    await expect(image).toHaveAttribute("data-playing", "false");
    await expect(image.locator("canvas")).toBeVisible();
    const rest = figureBounds(await image.screenshot(), true);
    expectMatchingBounds(rest, fallback);
    // Another full sequence must leave both the authored rest and completion UI stable.
    const completed = await pixels(demo);
    await page.waitForTimeout(4200);
    expect(await pixels(demo)).toBe(completed);
    await expect(demo.getByRole("status")).toHaveText("Completed");
    await expect(image).toHaveAttribute("data-playing", "false");
    expect(errors).toEqual([]); expect(external).toEqual([]);
  });

  test(`active wave honors live reduced motion and preserves playback intent (${theme}, ${width}px)`, async ({ page }) => {
    const { errors, external } = await open(page, theme, width);
    const demo = card(page, "wave"), image = character(demo);
    await demo.locator("[data-character-loop]").check();
    await begin(demo); await advancing(demo);
    await expect(demo.getByRole("status")).toHaveText("Playing");

    // An actual intersection change pauses rendering without clearing the request.
    await image.evaluate(element => { (element as HTMLElement).style.transform = "translateX(-200vw)"; });
    await expect(image).toHaveAttribute("data-playing", "false");
    await expect(demo.getByRole("status")).toHaveText("Paused");
    await page.waitForTimeout(80); const offscreen = await pixels(demo);
    await page.waitForTimeout(250); expect(await pixels(demo)).toBe(offscreen);
    await image.evaluate(element => { (element as HTMLElement).style.removeProperty("transform"); });
    await expect(image).toHaveAttribute("data-playing", "true");
    await expect(demo.getByRole("status")).toHaveText("Playing");
    await advancing(demo);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(image).toHaveAttribute("data-state", "static");
    await expect(image).toHaveAttribute("data-playing", "false");
    await expect(demo.getByRole("status")).toHaveText("Paused");
    await expect(image.locator("img")).toBeVisible();
    await expect(image.locator("canvas")).toBeHidden();
    await page.waitForTimeout(80); const reduced = await pixels(demo);
    await page.waitForTimeout(250); expect(await pixels(demo)).toBe(reduced);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(image).toHaveAttribute("data-state", "ready");
    await expect(image).toHaveAttribute("data-playing", "true");
    await expect(demo.getByRole("status")).toHaveText("Playing");
    await expect(image.locator("canvas")).toBeVisible();
    await expect(image.locator("img")).toBeHidden();
    await advancing(demo);

    // A user's pause clears the request, so neither policy nor visibility may resume it.
    await demo.locator("[data-character-pause]").click();
    await expect(image).toHaveAttribute("data-playing", "false");
    await expect(demo.getByRole("status")).toHaveText("Paused");
    await page.waitForTimeout(80); const paused = await pixels(demo);
    await page.waitForTimeout(250); expect(await pixels(demo)).toBe(paused);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(image).toHaveAttribute("data-state", "static");
    await expect(image.locator("img")).toBeVisible();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(image).toHaveAttribute("data-state", "ready");
    await expect(image).toHaveAttribute("data-playing", "false");
    await expect(demo.getByRole("status")).toHaveText("Paused");
    await image.evaluate(element => { (element as HTMLElement).style.transform = "translateX(-200vw)"; });
    await page.waitForTimeout(80);
    await image.evaluate(element => { (element as HTMLElement).style.removeProperty("transform"); });
    await page.waitForTimeout(80); const stillPaused = await pixels(demo);
    await page.waitForTimeout(250); expect(await pixels(demo)).toBe(stillPaused);
    await expect(image).toHaveAttribute("data-playing", "false");
    await expect(demo.getByRole("status")).toHaveText("Paused");
    expect(errors).toEqual([]); expect(external).toEqual([]);
  });
}

test("quarter speed completes in one pass and loading failure retains the static figure", async ({ page }) => {
  const { errors } = await open(page);
  const wave = card(page, "wave"); await wave.locator("[data-character-slow]").check();
  const start = Date.now(); await begin(wave);
  await page.waitForTimeout(500);
  await wave.locator("[data-character-pause]").click();
  await page.waitForTimeout(1000);
  await wave.locator("[data-character-play]").click();
  await expect(wave.getByRole("status")).toHaveText("Completed", { timeout: 20_000 });
  expect(Date.now() - start).toBeGreaterThanOrEqual(16_000);
  await page.reload();
  await page.route(/walk-sequence[^/]*\.json(?:\?|$)/, route => route.abort());
  const broken = card(page, "walk"); await broken.scrollIntoViewIfNeeded();
  await broken.locator("[data-character-play]").click();
  await expect(character(broken)).toHaveAttribute("data-state", "error");
  await expect(character(broken).locator("img")).toBeVisible();
  expect(errors).toEqual([]);
});

test("the adapted walking man completes a daily gait at quarter speed", async ({ page }) => {
  const { errors, external } = await open(page);
  const demo = card(page, "walk-man");
  await demo.scrollIntoViewIfNeeded();
  await demo.locator("[data-character-slow]").check();
  await begin(demo);
  const start = Date.now();
  await expect(demo.getByRole("status")).toHaveText("Completed", { timeout: 20_000 });
  expect(Date.now() - start).toBeGreaterThan(15_500);
  await expect(character(demo)).toHaveAttribute("data-playing", "false");
  await expect(character(demo).locator("canvas")).toHaveCSS("opacity", "0");
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

for (const theme of ["light", "dark"] as const) for (const origin of [60, -24]) test(`nonzero source in point retains the rendered rest frame (${theme}, ${origin})`, async ({ page }) => {
  // Marker times are composition frames; Lottie's scrub API is relative to ip.
  // Two moving fills give an unambiguous actual-render check of the rest pose.
  const data = {
    v: "5.13.0", fr: 60, ip: origin, op: origin + 120, w: 512, h: 512, assets: [],
    markers: [{ cm: "wave", tm: origin, dr: 60 }, { cm: "rest", tm: origin + 60, dr: 60 }],
    layers: [["#ff0000", 64], ["#0000ff", 96]].map(([color, size], index) => ({ ty: 1, ind: index + 1, ip: origin, op: origin + 120, st: 0, sw: size, sh: size, sc: color,
      ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 },
        p: { a: 1, k: [{ t: origin, s: [128, 256, 0], e: [384, 256, 0], i: { x: 1, y: 1 }, o: { x: 0, y: 0 } }, { t: origin + 60, s: [384, 256, 0] }] },
        a: { a: 0, k: [Number(size) / 2, Number(size) / 2, 0] }, s: { a: 0, k: [100, 100, 100] } },
    })),
  };
  await page.route(/wave-scene[^/]*\.json(?:\?|$)/, route => route.request().resourceType() === "script" ? route.continue() : route.fulfill({ json: data }));
  const { errors } = await open(page, theme);
  const demo = card(page, "wave"); await begin(demo);
  await expect(demo.getByRole("status")).toHaveText("Completed");
  const rest = await demo.locator("canvas").evaluate((canvas: HTMLCanvasElement) => Array.from(canvas.getContext("2d")!.getImageData(Math.floor(canvas.width * .75), Math.floor(canvas.height / 2), 1, 1).data));
  expect(rest).toEqual([255, 0, 0, 255]);
  expect(errors).toEqual([]);
});

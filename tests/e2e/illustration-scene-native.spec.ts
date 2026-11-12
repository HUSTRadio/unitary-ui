import { expect, test, type Locator, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { PNG } from 'pngjs';

test.setTimeout(60_000);
const demo = (page: Page, id: string) => page.locator('[data-illustration-scenes]').first().locator(`[data-scene-demo="${id}"]`);
const stage = (card: Locator) => card.locator('[data-slot="illustration-scene"]');
const pixels = (card: Locator) => card.locator('canvas').evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
async function open(page: Page, theme = 'light', width = 1440) {
  await page.setViewportSize({width, height: 900}); await page.emulateMedia({reducedMotion:'no-preference'});
  await page.addInitScript(value => {localStorage.setItem('unitary-docs-language','en-US');localStorage.setItem('unitary-theme-preference',value);}, theme);
  await page.goto('/#/components/illustration');
}
async function begin(card: Locator) {
  await card.scrollIntoViewIfNeeded(); await card.locator('[data-scene-play]').click();
  await expect(stage(card)).toHaveAttribute('data-state','ready');
  await expect(stage(card)).toHaveAttribute('data-playing','true');
}
for(const theme of ['light','dark']) for(const width of [390,1440]) test(`native scenes render and control playback (${theme}, ${width}px)`, async ({page}) => {
  const errors: string[] = []; page.on('pageerror',error=>errors.push(error.message));
  await open(page,theme,width);
  for(const id of ['reading','message','searching','empty']) {
    const card=demo(page,id); await card.scrollIntoViewIfNeeded();
    await expect(stage(card)).toHaveAttribute('data-state','static');
    await expect(card.locator('img')).toBeVisible();
    await expect(card.locator('[data-scene-loop]')).not.toBeChecked();
    await card.locator('[data-scene-loop]').setChecked(true);
    await begin(card); const first=await pixels(card);
    await expect.poll(()=>pixels(card)).not.toBe(first);
    await card.locator('[data-scene-pause]').click(); await expect(stage(card)).toHaveAttribute('data-playing','false');
    const paused=await pixels(card); await page.waitForTimeout(150); expect(await pixels(card)).toBe(paused);
    await card.locator('[data-scene-loop]').setChecked(false);
    await card.locator('[data-scene-replay]').click();
    await expect(card.getByRole('status')).toHaveText('Completed',{timeout:8_000});
    await expect(stage(card)).toHaveAttribute('data-playing','false');
    const final=await pixels(card); await page.waitForTimeout(100); expect(await pixels(card)).toBe(final);
    await card.locator('[data-scene-slow]').setChecked(true); await begin(card);
    await expect(stage(card)).toHaveAttribute('data-playback-rate','0.25');
    await page.waitForTimeout(300); await expect(stage(card)).toHaveAttribute('data-playing','true');
    await card.locator('[data-scene-pause]').click();
  }
  expect(errors).toEqual([]);
});
for (const active of ['message', 'searching', 'empty']) test(`native ${active} isolates playback and follows visibility and live reduced motion`,async({page})=>{
  await open(page); const reading=demo(page,'reading'), message=demo(page,active);
  await reading.locator('[data-scene-loop]').setChecked(true); await begin(reading);
  await message.locator('[data-scene-loop]').setChecked(true); await begin(message);
  await reading.locator('[data-scene-pause]').click(); await expect(stage(message)).toHaveAttribute('data-playing','true');
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const card of [reading,message]) {await expect(stage(card)).toHaveAttribute('data-state','static');await expect(card.locator('img')).toBeVisible();}
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(stage(message)).toHaveAttribute('data-playing','true');await expect(stage(reading)).toHaveAttribute('data-playing','false');
  await stage(message).evaluate(element => { element.style.transform = 'translateX(-200vw)'; });
  await expect(stage(message)).toHaveAttribute('data-playing','false');
  await stage(message).evaluate(element => { element.style.removeProperty('transform'); });
  await expect(stage(message)).toHaveAttribute('data-playing','true');
  await message.locator('[data-scene-loop]').setChecked(false);
  await expect(message.getByRole('status')).toHaveText('Completed',{timeout:8_000});
});
for (const scene of ['reading', 'message', 'searching', 'empty']) test(`${scene} loading failure retains a proportional poster and replay recovers`,async({page})=>{
  await page.route(`**/${scene}-scene*.json*`,route => route.request().resourceType() === "fetch" ? route.abort() : route.continue()); await open(page);
  const card=demo(page,scene);await card.scrollIntoViewIfNeeded();await card.locator('[data-scene-play]').click();
  await expect(stage(card)).toHaveAttribute('data-state','error'); await expect(card.locator('img')).toBeVisible();
  for(const [width,height] of [[320,180],[180,320]]) {
    await stage(card).evaluate((element,size)=>{element.style.width=`${size[0]}px`;element.style.height=`${size[1]}px`;},[width,height]);
    expect(await card.locator('img').evaluate(element=>getComputedStyle(element).objectFit)).toBe('contain');
    const bounds=await stage(card).boundingBox();expect(bounds?.width).toBe(width);expect(bounds?.height).toBe(height);
  }
  await page.unroute(`**/${scene}-scene*.json*`);await card.locator('[data-scene-replay]').click();
  await expect(stage(card)).toHaveAttribute('data-state','ready');await expect(stage(card)).toHaveAttribute('data-playing','true');
});

for (const theme of ['light', 'dark']) test(`searching poster matches its native landscape artwork in every frame shape (${theme})`, async ({ page }) => {
  const original = JSON.parse(readFileSync('src/vendor/illustration/characters/searching/searching-scene.json', 'utf8'));
  // 固定完整原作首帧，只隔离静态与动态的等比适配。
  // Freeze the complete original at frame zero to isolate proportional fitting.
  const data = { ...original, assets: [...original.assets, { id: 'poster-pose', w: original.w, h: original.h, layers: original.layers }],
    layers: [{ ty: 0, refId: 'poster-pose', w: original.w, h: original.h, ip: 0, op: original.op, st: 0, tm: { a: 0, k: 0 },
      ks: { o: { a: 0, k: 100 }, r: { a: 0, k: 0 }, p: { a: 0, k: [0, 0, 0] }, a: { a: 0, k: [0, 0, 0] }, s: { a: 0, k: [100, 100, 100] } } }] };
  await page.route('**/searching-scene*.json', route => route.fulfill({ json: data }));
  await open(page, theme); const card = demo(page, 'searching'); await card.scrollIntoViewIfNeeded();
  const bounds = (bytes: Buffer) => {
    const png = PNG.sync.read(bytes); let left = png.width, top = png.height, right = 0, bottom = 0;
    for (let y = 0; y < png.height; y++) for (let x = 0; x < png.width; x++) {
      const i = (y * png.width + x) * 4; const channels = [png.data[i], png.data[i + 1], png.data[i + 2]];
      if (Math.max(...channels) - Math.min(...channels) > 30) { left = Math.min(left, x); top = Math.min(top, y); right = Math.max(right, x); bottom = Math.max(bottom, y); }
    }
    return [left, top, right, bottom];
  };
  for (const [width, height] of [[320, 320], [400, 240], [240, 400]]) {
    await stage(card).evaluate((element, size) => { element.style.width = `${size[0]}px`; element.style.height = `${size[1]}px`; }, [width, height]);
    await card.locator('[data-scene-replay]').click(); await expect(stage(card)).toHaveAttribute('data-state', 'ready');
    await card.locator('[data-scene-pause]').click(); await page.waitForTimeout(80);
    const animated = bounds(await stage(card).screenshot());
    await page.emulateMedia({ reducedMotion: 'reduce' }); await expect(stage(card)).toHaveAttribute('data-state', 'static');
    const poster = bounds(await stage(card).screenshot());
    animated.forEach((edge, i) => expect(Math.abs(edge - poster[i])).toBeLessThanOrEqual(1));
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  }
});

for (const scene of ['searching', 'empty']) test(`${scene} retains ten complete cycles and stops when looping is disabled`, async ({ page }) => {
  await open(page); const card = demo(page, scene); await card.scrollIntoViewIfNeeded();
  await card.locator('[data-scene-loop]').setChecked(true); await begin(card);
  await page.waitForTimeout(scene === 'empty' ? 40_400 : 30_200); await expect(stage(card)).toHaveAttribute('data-playing', 'true');
  const first = await pixels(card); await expect.poll(() => pixels(card)).not.toBe(first);
  await card.locator('[data-scene-loop]').setChecked(false); await expect(card.getByRole('status')).toHaveText('Completed');
  const final = await pixels(card); await page.waitForTimeout(100); expect(await pixels(card)).toBe(final);
});

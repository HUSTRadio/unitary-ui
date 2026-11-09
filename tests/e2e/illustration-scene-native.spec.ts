import { expect, test, type Locator, type Page } from '@playwright/test';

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
  for(const id of ['working','presenting','reading','message']) {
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
test('native scenes isolate playback and follow visibility and live reduced motion',async({page})=>{
  await open(page); const working=demo(page,'working'), presenting=demo(page,'presenting');
  await working.locator('[data-scene-loop]').setChecked(true); await begin(working);
  await presenting.locator('[data-scene-loop]').setChecked(true); await begin(presenting);
  await working.locator('[data-scene-pause]').click(); await expect(stage(presenting)).toHaveAttribute('data-playing','true');
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const card of [working,presenting]) {await expect(stage(card)).toHaveAttribute('data-state','static');await expect(card.locator('img')).toBeVisible();}
  await page.emulateMedia({reducedMotion:'no-preference'});
  await expect(stage(presenting)).toHaveAttribute('data-playing','true');await expect(stage(working)).toHaveAttribute('data-playing','false');
  await stage(presenting).evaluate(element => { element.style.transform = 'translateX(-200vw)'; });
  await expect(stage(presenting)).toHaveAttribute('data-playing','false');
  await stage(presenting).evaluate(element => { element.style.removeProperty('transform'); });
  await expect(stage(presenting)).toHaveAttribute('data-playing','true');
  await presenting.locator('[data-scene-loop]').setChecked(false);
  await expect(presenting.getByRole('status')).toHaveText('Completed',{timeout:8_000});
});
for (const scene of ['working', 'message']) test(`${scene} loading failure retains a proportional poster and replay recovers`,async({page})=>{
  await page.route(`**/${scene}-scene*.json`,route=>route.abort()); await open(page);
  const card=demo(page,scene);await card.scrollIntoViewIfNeeded();await card.locator('[data-scene-play]').click();
  await expect(stage(card)).toHaveAttribute('data-state','error'); await expect(card.locator('img')).toBeVisible();
  for(const [width,height] of [[320,180],[180,320]]) {
    await stage(card).evaluate((element,size)=>{element.style.width=`${size[0]}px`;element.style.height=`${size[1]}px`;},[width,height]);
    expect(await card.locator('img').evaluate(element=>getComputedStyle(element).objectFit)).toBe('contain');
    const bounds=await stage(card).boundingBox();expect(bounds?.width).toBe(width);expect(bounds?.height).toBe(height);
  }
  await page.unroute(`**/${scene}-scene*.json`);await card.locator('[data-scene-replay]').click();
  await expect(stage(card)).toHaveAttribute('data-state','ready');await expect(stage(card)).toHaveAttribute('data-playing','true');
});

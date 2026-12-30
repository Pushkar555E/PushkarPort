import { test, expect } from '@playwright/test';

for (const width of [320, 390, 768, 1280]) {
  test('Interactive request timeline at ' + width, async ({ browser, baseURL }) => {
    const mobile = width < 900;
    const page = await browser.newPage({
      baseURL, viewport: { width, height: 820 }, isMobile: mobile, hasTouch: mobile,
      reducedMotion: width === 320 ? 'reduce' : 'no-preference',
    });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const activate = selector => mobile ? page.tap(selector) : page.click(selector);
    await page.goto('/pages/lab.html');
    await page.evaluate(() => document.fonts.ready);
    await activate('a[href="#race"]');
    const demo = page.locator('.experiment');
    expect(await demo.locator('[id]').evaluateAll(nodes => nodes.every(node =>
      document.querySelectorAll('#' + CSS.escape(node.id)).length === 1))).toBe(true);
    await expect(demo).toBeInViewport();
    await expect(demo.locator('input').first()).toBeVisible();
    await demo.screenshot({path:'reports/demo-' + width + '.png', animations:'disabled'});
    expect(await demo.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
    expect(await demo.locator('button,input').evaluateAll(nodes =>
      nodes.every(node => node.getBoundingClientRect().height >= 44))).toBeTruthy();
    await expect(page.locator('#gain')).toHaveText('500 ms');
    await demo.locator('input').first().press('End');
    await expect(page.locator('#gain')).toHaveText('700 ms');
    await activate('#replay');
    if (width === 320) expect(await page.locator('#race-tracks').evaluate(el =>
      el.getAnimations({subtree:true}).length)).toBe(0);
    await activate('#restore');
    await expect(page.locator('#timing')).toContainText('900 ms');
    await expect(page.locator('#race-tracks i')).toHaveCount(6);
    expect(errors).toEqual([]);
    await page.close();
  });
}

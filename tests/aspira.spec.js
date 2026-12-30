import { test, expect } from '@playwright/test';

for (const width of [320, 390, 768, 1280]) {
  test('Aspira feature and walkthrough at ' + width, async ({ browser, baseURL }) => {
    const mobile = width < 900;
    const page = await browser.newPage({
      baseURL, viewport: { width, height: 820 }, isMobile: mobile, hasTouch: mobile,
      reducedMotion: width === 320 ? 'reduce' : 'no-preference',
    });
    const click = selector => mobile ? page.tap(selector) : page.click(selector);
    const fits = async () => expect(await page.evaluate(() =>
      document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    await page.goto('/pages/projects.html');
    await expect(page.locator('.project-card')).toHaveCount(10);
    await click('[data-filter="frontend"]');
    await expect(page.locator('#aspira')).toBeHidden();
    await click('[data-filter="ai"]');
    await expect(page.locator('.project-card:visible')).toHaveCount(2);
    await expect(page.locator('#aspira .plink-primary')).toHaveAttribute('href', 'https://aspira-eta.vercel.app/');
    await page.locator('#aspira img').evaluate(img => img.decode());
    await page.locator('#aspira').screenshot({ path:'reports/feature-'+width+'.png',animations:'disabled' });
    await fits();
    await click('#aspira a[href="/pages/case-aspira.html"]');
    await expect(page.locator('h1')).toHaveText('Aspira');
    await page.locator('.case-art').evaluate(img => img.decode());
    await page.screenshot({path:'reports/case-'+width+'.png',animations:'disabled'});
    await fits();
    await click('#try-move');
    await expect(page.locator('#study-time')).toHaveText('8:00 PM');
    await click('#cancel-move');
    await expect(page.locator('#study-time')).toHaveText('6:00 PM');
    await click('#try-move');
    await click('#try-move');
    await expect(page.locator('#move-status')).toContainText('resolved');
    await click('#try-move');
    await expect(page.locator('#study-time')).toHaveText('6:00 PM');
    await page.close();
  });
}

import { test, expect } from '@playwright/test';

for (const width of [320, 390, 768, 1280]) {
  test('Developer ID at ' + width, async ({ browser, baseURL }) => {
    const touch = width <= 768;
    const context = await browser.newContext({
      baseURL,
      viewport: { width, height: 840 },
      hasTouch: touch,
      isMobile: touch,
      reducedMotion: width === 320 ? 'reduce' : 'no-preference',
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    const page = await context.newPage();
    await page.goto('/pages/lab.html');
    await page.evaluate(() => document.fonts.ready);
    const front = page.locator('#identity');
    const mail = page.locator('#board-mail');
    const card = page.locator('.board');
    await expect(page.locator('.credential').first()).toBeVisible();
    await card.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (width === 320)
      expect(await card.evaluate((n) => n.getAnimations({ subtree: true }).length)).toBe(0);
    if (!touch) {
      await front.hover({ position: { x: 80, y: 60 } });
      await expect(front).toHaveAttribute('style', /--x:/);
      await front.focus();
    }
    await card.screenshot({ path: 'reports/id-' + width + '.png', animations: 'disabled' });
    if (touch) await front.tap();
    else await page.keyboard.press('Enter');
    await expect(mail).toBeFocused();
    await expect(mail).toHaveAttribute('href', 'mailto:pushkarbusiness05@gmail.com');
    await expect(card.locator('a[href="/pages/contact.html"]')).toBeVisible();
    await expect(front).toHaveAttribute('aria-expanded', 'true');
    await card.screenshot({ path: 'reports/id-back-' + width + '.png', animations: 'disabled' });
    await page.locator('#board-copy').click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      'pushkarbusiness05@gmail.com',
    );
    if (touch) await page.locator('#board-back').tap();
    else await page.keyboard.press('Escape');
    await expect(front).toBeFocused();
    await expect(front).toHaveAttribute('aria-expanded', 'false');
    await page.locator('#run').click();
    await expect(page.locator('#result')).toContainText('145', { timeout: 15000 });
    await context.close();
  });
}

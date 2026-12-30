import {test, expect} from '@playwright/test';

for (const width of [320,390,768,1280]) {
  test('Aspira homepage schedule at ' + width, async ({browser,baseURL}) => {
    const mobile = width < 900;
    const page = await browser.newPage({baseURL,viewport:{width,height:820},hasTouch:mobile,
      isMobile:mobile,reducedMotion:width === 320 ? 'reduce':'no-preference'});
    await page.goto('/');
    const preview = page.locator('#aspira-preview');
    await preview.scrollIntoViewIfNeeded();
    const status = preview.getByRole('status');
    await expect(status).toHaveText('Two plans at 6 PM');
    const task = preview.locator('.practice');
    // Layout position excludes the short entrance animation.
    const base = await task.evaluate(el=>el.offsetTop);
    for (const slot of [8,7,6]) {
      const button = preview.getByRole('button',{name:slot+' PM'});
      if (mobile) await button.tap();
      else await button.press('Enter');
      await expect(button).toHaveAttribute('aria-pressed','true');
      await expect(status).toHaveText(slot === 6 ? 'Two plans at 6 PM' : 'All clear · Study at '+slot+' PM');
      await expect.poll(() => task.evaluate(el=>Math.round(el.getBoundingClientRect().top -
        el.parentElement.getBoundingClientRect().top))).toBe(Math.round(base)+(slot-6)*40);
      if (slot===8) await preview.screenshot({path:'reports/agenda-'+width+'.png',animations:'disabled'});
    }
    await expect(page.locator('#projectQuickModal')).not.toBeVisible();
    expect(await preview.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
    await page.getByRole('button',{name:'Quick view for Aspira'}).click();
    await page.locator('#projectQuickModal img').evaluate(img=>img.decode());
    await page.close();
  });
}

test('Aspira screenshot fallback',async ({page})=>{
  await page.route('**/assets/aspira-preview-*.js',route=>route.abort());
  await page.goto('/');
  const link = page.locator('#aspira-preview');
  await link.scrollIntoViewIfNeeded();
  await expect(link.locator('img')).toHaveAttribute('src','/project-images/aspira.jpg');
  await expect(link).toHaveAttribute('href','https://aspira-eta.vercel.app/');
});

// Checks that presentation mode really enters full screen and hides the menu.
const { chromium } = require('D:/agent manager/Purple Hiring/Designs/carousel-guest-communications/node_modules/playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(process.env.QA_BASE_URL || 'http://localhost:3100', { waitUntil: 'networkidle' });
  const before = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.slide')).fontSize));
  await page.click('text=Present full screen');
  await page.waitForTimeout(800);
  const r = await page.evaluate(() => ({
    fs: !!document.fullscreenElement,
    cls: document.querySelector('.deck').className,
    navHidden: document.querySelector('.nav').getBoundingClientRect().right <= 0,
    font: parseFloat(getComputedStyle(document.querySelector('.slide')).fontSize),
  }));
  console.log('fullscreen:', r.fs, '| menu hidden:', r.navHidden, '| slide font', before, '->', r.font);
  await page.keyboard.press('ArrowRight'); await page.waitForTimeout(400);
  console.log('arrow key ->', await page.evaluate(() => document.querySelector('.slide').getAttribute('aria-label')));
  await browser.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });

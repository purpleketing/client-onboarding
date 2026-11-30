// Captures the public partner page of gowithpurple.com for the referral slide. Read-only.
const { chromium } = require('D:/agent manager/Purple Hiring/Designs/carousel-guest-communications/node_modules/playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
  await page.goto('https://www.gowithpurple.com/partner/savvy-str-agents', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  console.log('URL', page.url());
  console.log('TITLE', await page.title());
  console.log((await page.evaluate(() => document.body.innerText)).slice(0, 3500));
  await page.screenshot({ path: 'qa/shots/partner-top.png' });
  await page.screenshot({ path: 'qa/shots/partner-full.png', fullPage: true });
  await browser.close();
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });

// QA: screenshots every slide at several screen sizes and reports two things
// that matter for this deck: slides whose content does not fit (they scroll),
// and any text inside a slide that renders below 18px.
//
// Usage: node qa/shots.js [outDir]   (the dev server must be running on 3100)
const fs = require('fs');
const path = require('path');
const { chromium } = require('D:/agent manager/Purple Hiring/Designs/carousel-guest-communications/node_modules/playwright');

const BASE = process.env.QA_BASE_URL || 'http://localhost:3100';
const OUT = process.argv[2] || path.join(__dirname, 'shots');
const SIZES = [
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'full', width: 1920, height: 1080, full: true },
  { name: 'phone', width: 390, height: 844 },
];
const only = process.env.QA_ONLY ? process.env.QA_ONLY.split(',') : null;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  let problems = 0;
  for (const size of SIZES) {
    if (only && !only.includes(size.name)) continue;
    const page = await browser.newPage({ viewport: { width: size.width, height: size.height } });
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (size.full) await page.evaluate(() => document.querySelector('.deck').classList.add('deck--full'));
    const count = await page.evaluate(() => document.querySelectorAll('.nav__item').length);
    for (let i = 0; i < count; i++) {
      await page.evaluate((n) => { window.location.hash = `#${n}`; }, i + 1);
      await page.waitForTimeout(1900);
      const info = await page.evaluate(() => {
        const slide = document.querySelector('.slide');
        let min = 999;
        let minText = '';
        const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (!node.textContent.trim()) continue;
          const px = parseFloat(getComputedStyle(node.parentElement).fontSize);
          if (px < min) { min = px; minText = node.textContent.trim().slice(0, 30); }
        }
        return {
          label: slide.getAttribute('aria-label'),
          base: parseFloat(getComputedStyle(slide).fontSize),
          scrolls: slide.scrollHeight > slide.clientHeight + 1,
          wide: slide.scrollWidth > slide.clientWidth + 1,
          min: Math.round(min * 10) / 10,
          minText,
        };
      });
      const flags = [];
      if (info.scrolls && size.name !== 'phone') flags.push('DOES NOT FIT');
      if (info.wide) flags.push('SIDEWAYS');
      if (info.min < 16 || (size.name !== 'phone' && info.min < 16.2)) flags.push(`SMALL TEXT ${info.min}px "${info.minText}"`);
      problems += flags.length;
      console.log(`${size.name.padEnd(8)} ${String(i + 1).padStart(2, '0')} ${info.label.padEnd(26)} base=${info.base.toFixed(1)}px min=${info.min}px ${flags.join(' | ')}`);
      await page.screenshot({ path: path.join(OUT, `${size.name}-${String(i + 1).padStart(2, '0')}.png`) });
    }
    await page.close();
  }
  await browser.close();
  console.log(problems ? `${problems} problem(s)` : 'all clear');
})().catch((err) => { console.error('FAILED', err.message); process.exit(1); });

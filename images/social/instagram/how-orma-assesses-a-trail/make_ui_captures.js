'use strict';
// Takes the interface captures the assessment carousel uses, from the site's
// own pages, so the slides never show wording the site has dropped.
// Serve the repository root first, then run this and make_assessment_carousel.py:
//   python3 -m http.server 8123
//   node images/social/instagram/how-orma-assesses-a-trail/make_ui_captures.js
const path = require('path');
const { chromium } = require('playwright');

const SITE = process.env.SITE || 'http://localhost:8123';
const OUT = path.join(__dirname, 'ui-captures');
const SCORING = '/how-scoring-works.html';
const TRAIL = '/trails/lago-di-carezza-loop.html';

// `from` and `to` are the first and last pieces of text in the picture, with
// `pad` px of the page kept above and below.
const CAPTURES = [
  { file: 'trail-facts.png', page: TRAIL, width: 1280, from: 'Lago di Carezza Loop', to: 'Climb', left: 16, span: 836, pad: 8 },
  { file: 'two-scores.png', page: SCORING, width: 640, from: 'Two scores on every trail', to: '<60% Low match', pad: 20 },
  { file: 'dog-limits.png', page: SCORING, width: 640, from: 'You add your dog', to: '1200 m', pad: 6 },
  { file: 'held-at-80.png', page: SCORING, width: 640, from: 'Each recorded route caution', to: 'Dogs prohibited on the route', pad: 9 },
];

(async () => {
  const browser = await chromium.launch();
  for (const shot of CAPTURES) {
    const page = await browser.newPage({ viewport: { width: shot.width, height: 1000 }, deviceScaleFactor: 2 });
    await page.goto(SITE + shot.page, { waitUntil: 'load' });
    await page.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true; }));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(3000);
    const box = await page.evaluate(({ from, to }) => {
      const visible = [...document.querySelectorAll('main *, body *')].filter(el => el.getClientRects().length);
      const find = text => visible.filter(el => el.textContent.trim().startsWith(text)).pop();
      const a = find(from).getBoundingClientRect();
      const b = find(to).getBoundingClientRect();
      return { top: a.top + scrollY, bottom: b.bottom + scrollY };
    }, shot);
    const width = shot.span || shot.width;
    const y = box.top - shot.pad;
    const height = box.bottom - box.top + shot.pad * 2;
    await page.screenshot({ path: path.join(OUT, shot.file), fullPage: true, clip: { x: shot.left || 0, y, width, height } });
    await page.close();
  }
  await browser.close();
})();

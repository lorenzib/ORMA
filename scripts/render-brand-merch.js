#!/usr/bin/env node
'use strict';

/**
 * render-brand-merch.js, draw the ORMA lettering and logo files used on merch.
 *
 * Writes images/brand/merch/:
 *   - lettering on its own, ORMA and the tagline, in brand dark green and cream;
 *   - the logo tile beside or above the lettering.
 *
 * The tile on its own at 4096 px (orma-logo-4096.png) comes from
 * scripts/build-app-icons.py. orma-paw-4096.png is the cut-out that script
 * draws the logo from: it is a source file, and nothing here rewrites it.
 *
 * Lettering is outlined, so a printer or embroiderer needs no fonts. The fonts
 * are fixed-weight copies of the site's variable fonts (images/brand/fonts),
 * made with fonttools because opentype.js cannot read a variable instance:
 *   fonttools varLib.instancer BricolageGrotesque.ttf wght=700 opsz=96 wdth=100
 *   fonttools varLib.instancer Inter.ttf wght=600 opsz=32
 *
 * The logo itself is the 1024px picture inside logo.svg, embedded as it is.
 *
 * Usage: node scripts/render-brand-merch.js
 */

const fs = require('fs');
const path = require('path');
const opentype = require('opentype.js');
// puppeteer 25 is ESM-only: load it when a render runs, so requiring this
// file (tests, other scripts) never pulls it in.
const loadPuppeteer = () => import('puppeteer').then(m => m.default);

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'images', 'brand', 'merch');
const FONTS = path.join(ROOT, 'images', 'brand', 'fonts');
const BRICOLAGE = opentype.loadSync(path.join(FONTS, 'BricolageGrotesque-Bold.ttf'));
const INTER = opentype.loadSync(path.join(FONTS, 'Inter-SemiBold.ttf'));

const COLOURS = { green: '#2E4034', light: '#F2EEE2' };
const TAGLINE = 'Dog Trails & Terrain Guide';

const logo = fs.readFileSync(path.join(ROOT, 'logo.svg'), 'utf8');
const embedded = logo.match(/href="(data:image\/[a-z]+;base64,[^"]+)"/);
if (!embedded) throw new Error('logo.svg no longer embeds a raster image; update this script.');
const LOGO = embedded[1];

// The tile clipped a little inside the picture's edge.
const TILE_INSET = 20, TILE_SIZE = 472, TILE_RADIUS = 96;
const tile = (x, y, size) => {
  const k = size / TILE_SIZE;
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <clipPath id="tile"><rect width="${TILE_SIZE}" height="${TILE_SIZE}" rx="${TILE_RADIUS}"/></clipPath>
    <g clip-path="url(#tile)"><image href="${LOGO}" x="${-TILE_INSET}" y="${-TILE_INSET}" width="512" height="512"/></g></g>`;
};

// Each piece is { box: {x1, y1, x2, y2}, body } in font units, ORMA's baseline at y = 0.
const word = () => BRICOLAGE.getPath('ORMA', 0, 0, 300);
// The tagline set at ORMA's width, under it.
function taglineUnder(w) {
  const wb = w.getBoundingBox();
  const probe = INTER.getPath(TAGLINE, 0, 0, 100).getBoundingBox();
  const size = 100 * (wb.x2 - wb.x1) / (probe.x2 - probe.x1);
  const first = INTER.getPath(TAGLINE, 0, 0, size).getBoundingBox();
  return INTER.getPath(TAGLINE, wb.x1 - first.x1, wb.y2 + 48 - first.y1, size);
}
// ORMA | tagline, as in the site header.
function taglineBeside(w, colour) {
  const wb = w.getBoundingBox(), capH = -wb.y1;
  const gap = capH * 0.2, barW = capH * 0.045, barX = wb.x2 + gap;
  const t = INTER.getPath(TAGLINE, barX + barW + gap, 0, capH * 0.42);
  return { t, bar: `<rect x="${barX}" y="${-capH * 0.62}" width="${barW}" height="${capH * 0.62}" fill="${colour}"/>` };
}
const merge = (...boxes) => ({
  x1: Math.min(...boxes.map(b => b.x1)), y1: Math.min(...boxes.map(b => b.y1)),
  x2: Math.max(...boxes.map(b => b.x2)), y2: Math.max(...boxes.map(b => b.y2)),
});
const fill = (colour, ...paths) => `<path fill="${colour}" d="${paths.map(p => p.toPathData(2)).join('')}"/>`;

const PIECES = {
  wordmark(c) {
    const w = word();
    return { box: w.getBoundingBox(), body: fill(c, w) };
  },
  tagline(c) {
    const t = INTER.getPath(TAGLINE, 0, 0, 120);
    return { box: t.getBoundingBox(), body: fill(c, t) };
  },
  'wordmark-tagline-stacked'(c) {
    const w = word(), t = taglineUnder(w);
    return { box: merge(w.getBoundingBox(), t.getBoundingBox()), body: fill(c, w, t) };
  },
  'wordmark-tagline-line'(c) {
    const w = word(), { t, bar } = taglineBeside(w, c);
    return { box: merge(w.getBoundingBox(), t.getBoundingBox()), body: fill(c, w, t) + bar };
  },
  // Logo tile above ORMA and the tagline.
  'logo-stacked'(c) {
    const w = word(), t = taglineUnder(w), wb = w.getBoundingBox();
    const size = 420, x = wb.x1 + (wb.x2 - wb.x1 - size) / 2, y = wb.y1 - 70 - size;
    return { box: merge({ x1: x, y1: y, x2: x + size, y2: y + size }, wb, t.getBoundingBox()), body: tile(x, y, size) + fill(c, w, t) };
  },
  // Logo tile just before ORMA.
  'logo-side'(c) {
    const w = word(), wb = w.getBoundingBox(), capH = -wb.y1;
    const size = capH * 1.55, x = wb.x1 - capH * 0.32 - size, y = -capH / 2 - size / 2;
    return { box: merge({ x1: x, y1: y, x2: x + size, y2: y + size }, wb), body: tile(x, y, size) + fill(c, w) };
  },
  // Logo tile, then ORMA | tagline.
  'logo-side-line'(c) {
    const w = word(), wb = w.getBoundingBox(), capH = -wb.y1, { t, bar } = taglineBeside(w, c);
    const size = capH * 1.55, x = wb.x1 - capH * 0.32 - size, y = -capH / 2 - size / 2;
    return { box: merge({ x1: x, y1: y, x2: x + size, y2: y + size }, wb, t.getBoundingBox()), body: tile(x, y, size) + fill(c, w, t) + bar };
  },
  // Logo tile spanning ORMA and the tagline under it.
  'logo-side-stacked'(c) {
    const w = word(), t = taglineUnder(w), wb = w.getBoundingBox(), tb = t.getBoundingBox();
    const h = tb.y2 - wb.y1, size = h * 1.08, x = wb.x1 - h * 0.2 - size, y = (wb.y1 + tb.y2) / 2 - size / 2;
    return { box: merge({ x1: x, y1: y, x2: x + size, y2: y + size }, wb, tb), body: tile(x, y, size) + fill(c, w, t) };
  },
};

function svg({ box, body }, scale = 1) {
  const pad = 8, w = box.x2 - box.x1 + 2 * pad, h = box.y2 - box.y1 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(box.x1 - pad).toFixed(1)} ${(box.y1 - pad).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" ` +
    `width="${Math.round(w * scale)}" height="${Math.round(h * scale)}">${body}</svg>`;
}

// PNG width for each piece, so the files stay usable without being enormous.
const PNG_WIDTH = 3000;

async function renderPieces(page) {
  for (const [name, make] of Object.entries(PIECES)) {
    for (const [tone, colour] of Object.entries(COLOURS)) {
      const piece = make(colour), file = `orma-${name}-${tone}`;
      fs.writeFileSync(path.join(OUT, file + '.svg'), svg(piece) + '\n');
      const scale = PNG_WIDTH / (piece.box.x2 - piece.box.x1 + 16);
      await page.setViewport({ width: PNG_WIDTH + 100, height: 2000 });
      await page.setContent(`<body style="margin:0"><div id="art" style="display:inline-block">${svg(piece, scale)}</div></body>`, { waitUntil: 'load' });
      await (await page.$('#art')).screenshot({ path: path.join(OUT, file + '.png'), omitBackground: true });
      console.log(`wrote images/brand/merch/${file}.svg and .png`);
    }
  }
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await (await loadPuppeteer()).launch();
  try {
    const page = await browser.newPage();
    await renderPieces(page);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});

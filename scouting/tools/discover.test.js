/**
 * @jest-environment node
 */
'use strict';

const fs = require('fs');
const path = require('path');
const discover = require('./discover');

const ROOT = path.resolve(__dirname, '..', '..');
const URL = 'https://www.outdooractive.com/en/route/hiking-trail/tarvisio/percorso-fuori/804611094/';

// A tour page cut down to what discovery reads: the ld+json block, the
// "Responsible for this content" box with its badge, and the figures row.
function page({ publisher = 'APT Val di Fiemme', partner = true, start = '46.30454 13.322387', km = '5.5', up = '69' } = {}) {
  const ld = { '@type': 'SportsActivityLocation', name: 'Percorso Fuori', publisher: { '@type': 'Organization', name: publisher },
    geo: { '@type': 'GeoShape', line: `${start} 46.3045 13.3224` } };
  return `<html><head><title>Percorso Fuori &bull; Hiking Trail &raquo; outdooractive.com</title>
<script type="application/ld+json">${JSON.stringify(ld)}</script></head><body>
<div>Distance</div><div>${km} km</div><div>Duration</div><div>1:15 h</div><div>Ascent</div><div>${up} m</div><div>Descent</div><div>61 m</div>
<div>Difficulty</div><div>Easy</div>
<div>Responsible for this content</div><div><a href="https://www.outdooractive.com/en/source/x/802798233/">${publisher}</a></div>
${partner ? '<span>Verified partner&nbsp;</span>' : ''}</body></html>`;
}

describe('pool discovery reads a tour page', () => {
  test('publisher, badge, source page, figures and start', () => {
    const tour = discover.parseTourPage(page(), URL);
    expect(tour).toEqual(expect.objectContaining({
      id: '804611094', slug: 'tarvisio', category: 'hiking-trail', title: 'Percorso Fuori', publisher: 'APT Val di Fiemme',
      verifiedPartner: true, sourceId: '802798233', km: 5.5, duration: '1:15', up: 69, down: 61, difficulty: 'easy', start: [46.30454, 13.322387],
    }));
  });

  test('a page without the badge is not a verified partner', () => {
    expect(discover.parseTourPage(page({ partner: false }), URL).verifiedPartner).toBe(false);
  });

  test('thousands separators in the climb are read as one number', () => {
    expect(discover.parseTourPage(page({ up: '1,145' }), URL).up).toBe(1145);
  });
});

describe('only official boards, parks and public bodies count (RULES.md, "Sources")', () => {
  test.each([
    ['Tourismusverband Ötztal', 'official'],
    ['APT Val di Fiemme', 'official'],
    ['Comune di Tremosine sul Garda', 'official'],
    ['Visit Lake Iseo', 'official'],
    ['Parco Naturale Adamello Brenta', 'official'],
    ['Office de Tourisme de Chamonix', 'official'],
    ['Benečija', 'review'],
    ['Rifugio Lagazuoi', 'no'],
    ['Outdooractive Editors', 'no'],
    ['Dolomiti Superski', 'no'],
    ['Alpenverein Innsbruck', 'no'],
    ['DAV Sektion München', 'no'],
    ['CAI Sampierdarena', 'no'],
    ['Hotel Alpenrose Val Gardena', 'no'],
  ])('%s -> %s', (name, kind) => {
    expect(discover.classifyPublisher(name, true)).toBe(kind);
  });

  test('without the verified-partner badge nobody counts', () => {
    expect(discover.classifyPublisher('APT Val di Fiemme', false)).toBe('no');
  });
});

describe('scope is the site\'s own localities', () => {
  const localities = discover.loadLocalities(ROOT);

  test('a start near a locality is in scope, with its region', () => {
    const scope = discover.scopeOf([46.5405, 12.1357], localities);
    expect(scope).toEqual(expect.objectContaining({ inScope: true, region: 'dolomites' }));
  });

  test('a start far from every locality is out (Black Forest)', () => {
    expect(discover.scopeOf([48.0, 8.2], localities).inScope).toBe(false);
  });

  test('no start, no scope', () => {
    expect(discover.scopeOf(null, localities).inScope).toBe(false);
  });
});

describe('pools group the official in-scope tours by publisher', () => {
  const localities = discover.loadLocalities(ROOT);
  const tour = (id, extra = {}) => ({ id, status: 200, category: 'hiking-trail', url: `https://www.outdooractive.com/en/route/hiking-trail/x/y/${id}/`,
    title: `Walk ${id}`, publisher: 'APT Val di Fiemme', verifiedPartner: true, sourceId: '1', km: 6, up: 300, duration: '2:00',
    start: [46.29, 11.46], ...extra });

  test('known tours, bikes, closed tours, users and far starts stay out', () => {
    const result = discover.buildPools([
      tour('1001'), tour('1002'), tour('1003', { km: 22 }),
      tour('1004', { title: 'MTB tour' }), tour('1005', { closed: true }), tour('1006', { verifiedPartner: false }),
      tour('1007', { start: [48.0, 8.2] }), tour('1008'), tour('1001'),
    ], { localities, known: new Set(['1008']) });
    expect(result.official).toHaveLength(1);
    const pool = result.official[0];
    expect(pool.publisher).toBe('APT Val di Fiemme');
    expect(pool.fresh.map(t => t.id).sort()).toEqual(['1001', '1002', '1003']);
    expect(pool.withinSize).toBe(2);
    expect(pool.region).toBe('dolomites');
  });

  test('a candidate row has the columns the backoffice lane reads', () => {
    const row = discover.tsvRow(tour('2001')).split('\t');
    expect(row).toEqual(['APT Val di Fiemme', '1', '6', '300', '2:00', '46.29', '11.46', 'Walk 2001', 'https://www.outdooractive.com/en/route/hiking-trail/x/y/2001/']);
  });

  test('a new pool joins the queue as proposed, which the lane never screens', () => {
    const lane = require('../../backoffice/workflows/board-pool-scouting');
    const result = discover.buildPools([tour('3001'), tour('3002')], { localities });
    const row = discover.queueRow(12, result.official[0], '2026-12-02');
    expect(row).toMatch(/^\| 12 \| APT Val di Fiemme \| dolomites \| \| 2 new walks found by pool discovery on 2026-12-02/);
    expect(row).toMatch(/\| proposed \(discovery 2026-12-02\) \|$/);
    const queue = lane.parseQueue(`# Scouting queue\n\n| # | Pool | Region | Box | Notes | Status |\n|---|---|---|---|---|---|\n${row}\n`);
    const pools = lane.availablePools(queue);
    expect(pools).toHaveLength(1);
    expect(pools[0].skip).toMatch(/proposed/);
  });

  test('publishers already in the queue or claimed by a laptop are known', () => {
    const queue = fs.readFileSync(path.join(ROOT, 'scouting', 'queue.md'), 'utf8');
    const names = discover.queuedPublishersOf(queue);
    expect(names.has('CANAVESE VILLAGE')).toBe(true);
    expect(names.has('UM.PASUBIO')).toBe(true);
  });
});

describe('every request is polite', () => {
  test('ORMA user agent, and a 429 is retried after a pause', async () => {
    const calls = [];
    const responses = [{ status: 429 }, { status: 200, text: async () => 'ok' }];
    const fetchImpl = async (url, options) => { calls.push(options.headers['User-Agent']); return responses.shift(); };
    const sleeps = [];
    const result = await discover.politeGet('https://example.com/', { fetchImpl, sleep: async ms => { sleeps.push(ms); } });
    expect(result).toEqual({ status: 200, body: 'ok' });
    expect(calls).toEqual(['ORMA/1.0 (github lorenzib/ORMA; board-line builder)', 'ORMA/1.0 (github lorenzib/ORMA; board-line builder)']);
    expect(sleeps.some(ms => ms >= 15000)).toBe(true);
  });
});

describe('two downloads may overlap, but starts stay paced', () => {
  test('back-to-back reservations are PACE_MS apart', () => {
    const now = Date.now() + 60000;
    const first = discover.reserveSlot(now);
    const second = discover.reserveSlot(now);
    const third = discover.reserveSlot(now);
    expect(second - first).toBe(discover.PACE_MS);
    expect(third - second).toBe(discover.PACE_MS);
  });

  test('every item is handled once by the workers', async () => {
    const seen = [];
    await discover.inParallel([1, 2, 3, 4, 5], 2, async n => { await new Promise(r => setTimeout(r, 1)); seen.push(n); });
    expect(seen.sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('slug samples', () => {
  test('one sample in the middle, five spread through a big slug', () => {
    expect(discover.samplesOf([1, 2, 3])).toEqual([2]);
    const big = Array.from({ length: 1000 }, (_, i) => i);
    expect(discover.samplesOf(big)).toEqual([100, 300, 500, 700, 900]);
  });

  test('walking categories only', () => {
    expect(discover.WALK_CATEGORIES.has('hiking-trail')).toBe(true);
    expect(discover.WALK_CATEGORIES.has('mountain-biking')).toBe(false);
  });
});

describe('publisher pages size the pools', () => {
  const html = `<html><head><title>APT Valsugana e Lagorai &bull; Outdooractive</title>
<meta name="description" content="APT Valsugana e Lagorai &amp;starf; Levico Terme &amp;middot; 271 routes &amp;middot; 2 authors"/></head><body>
<div>Other publishers: 3 routes</div>
<a href="https://www.outdooractive.com/en/route/hiking-trail/borgo-valsugana/walk-onea/39618204/">a</a>
<a href="https://www.outdooractive.com/en/route/hiking-trail/borgo-valsugana/walk-onea/39618204/">again</a>
<a href="https://www.outdooractive.com/en/route/mountain-hike/levico/lago/1234/">b</a>
<a href="https://www.outdooractive.com/de/route/wanderung/levico/lago/1234/">German copy</a></body></html>`;

  test('name, route count and the listed routes, once each', () => {
    expect(discover.parseSourcePage(html, 4909192)).toEqual({
      sourceId: '4909192', name: 'APT Valsugana e Lagorai', routes: 271,
      listed: ['https://www.outdooractive.com/en/route/hiking-trail/borgo-valsugana/walk-onea/39618204/', 'https://www.outdooractive.com/en/route/mountain-hike/levico/lago/1234/'],
    });
  });

  test('only official and borderline publishers are sized, once each', () => {
    const t = (sourceId, publisher, verifiedPartner = true) => ({ status: 200, sourceId, publisher, verifiedPartner });
    const list = discover.sourcesToSize([t('1', 'APT Trento'), t('1', 'APT Trento'), t('2', 'Benečija'), t('3', 'Rifugio Lagazuoi'), t('4', 'APT Trento', false)]);
    expect(list.map(s => [s.sourceId, s.kind])).toEqual([['1', 'official'], ['2', 'review']]);
  });

  test('tours are read in order: listed by an official publisher, official slugs, borderline, the rest', () => {
    const sampled = [
      { status: 200, slug: 'levico', publisher: 'APT Trento', verifiedPartner: true },
      { status: 200, slug: 'tarvisio', publisher: 'Benečija', verifiedPartner: true },
      { status: 200, slug: 'elsewhere', publisher: 'Some User', verifiedPartner: false },
    ];
    const sources = { 9: { kind: 'official', listed: ['https://www.outdooractive.com/en/route/hiking-trail/elsewhere/x/555/'] } };
    const rank = discover.tourRanker(sampled, sources);
    const item = (slug, id) => ({ parts: { slug, id } });
    expect([rank(item('elsewhere', '555')), rank(item('levico', '1')), rank(item('tarvisio', '2')), rank(item('elsewhere', '3')), rank(item('nowhere', '4'))]).toEqual([0, 1, 2, 3, 3]);
  });
});

describe('proposed rows give the size and flag pools outside the site', () => {
  const pool = (nearKm) => ({ publisher: 'Ötztal', region: 'dolomites', sourceId: '7', withinSize: 2,
    fresh: [{ valley: 'Schnalstal', nearKm }, { valley: 'Schnalstal', nearKm }] });

  test('a pool near the site: size from the publisher page, no flag', () => {
    const row = discover.queueRow(5, pool(4), '2026-12-02', { 7: { routes: 735 } });
    expect(row).toMatch(/^\| 5 \| Ötztal \| dolomites \| \| 735 routes on Outdooractive in all sports; 2 new walks/);
    expect(row).not.toMatch(/owner, in scope/);
  });

  test('a pool far from every locality says the region is only the nearest', () => {
    const row = discover.queueRow(5, pool(25), '2026-12-02');
    expect(row).toMatch(/\| dolomites \(nearest\) \|/);
    expect(row).toMatch(/median 25 km from the nearest site locality/);
  });
});


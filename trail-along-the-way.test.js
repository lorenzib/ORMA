const fs = require('fs');
const path = require('path');
const along = require('./trail-along-the-way.js');
const { roadStretches, fingerprint, applyRoadStretches } = require('./scripts/road-stretches');
const { rowPlace } = require('./scripts/trail-about');

// A straight 4 km line going east, a point every 100 m.
const line = Array.from({ length: 41 }, (_, i) => [46.5, 11.5 + i * 0.1 / 76.5]);
const walk = {
  id: 'test-walk',
  distance: 4,
  path: line,
  elevationProfile: [
    { km: 0, elev: 1000 }, { km: 1, elev: 1050 }, { km: 1.5, elev: 1180 }, { km: 3, elev: 1200 }, { km: 4, elev: 1100 },
  ],
  roadStretches: [{ from: 3.2, to: 4 }],
};
const card = [
  { icon: 'livestock', care: true, title: 'Livestock', text: 'Cows on the pasture.' },
  { icon: 'water', title: 'Water', text: 'A fountain at the start.' },
  { icon: 'dog', care: true, title: 'Keep close', text: 'The last part is on a quiet road.' },
  { icon: 'lead', title: 'On a lead', text: 'The whole walk.' },
];

describe('For your dog, along the way (owner’s Overview option B, 10 Dec 2026)', () => {
  test('the rule first, then stretches with a place in walking order, then care, then notes', () => {
    const rows = along.lines(walk, card);
    expect(rows.map(r => r.title)).toEqual(['On a lead', 'Steep stretch', 'Keep close', 'Livestock', 'Water']);
    expect(along.kmWords(rows[1].ranges)).toBe('1–1.5');
    expect(rows[1].text).toBe('Climbing about 26% at its steepest.');
    // The written road line takes the road stretch's km; no second roads line.
    expect(along.kmWords(rows[2].ranges)).toBe('3.2–4');
    expect(rows.filter(r => r.kind === 'road')).toHaveLength(1);
    expect(rows[3].ranges).toBeUndefined();
  });

  test('a line naming a street (Straße, strada) takes the road km: no second lanes line (15 Dec 2026)', () => {
    const named = [{ icon: 'dog', care: true, title: 'Keep close', text: 'Short stretches on the Bozner Straße at the start and finish: short lead.' }];
    const rows = along.lines(walk, named);
    expect(rows.find(r => r.title === 'Keep close').ranges).toHaveLength(1);
    expect(rows.find(r => r.title === 'Lanes and streets')).toBeUndefined();
  });

  test('the one-line tag shows the first stretch and how many more (owner’s compact layout A, 15 Dec 2026)', () => {
    expect(along.kmShort([{ from: 0, to: 0.4 }, { from: 0.7, to: 1.3 }, { from: 3.1, to: 4.2 }])).toBe('0–0.4 +2');
    expect(along.kmShort([{ from: 0.6, to: 1.1 }])).toBe('0.6–1.1');
  });

  test('no steep line under 15%, and a lanes line only when the card says nothing about roads', () => {
    const gentle = { ...walk, elevationProfile: [{ km: 0, elev: 1000 }, { km: 2, elev: 1100 }, { km: 4, elev: 1000 }] };
    const rows = along.lines(gentle, card.filter(r => r.icon !== 'dog'));
    expect(rows.find(r => r.kind === 'steep')).toBeUndefined();
    const lanes = rows.find(r => r.kind === 'road');
    expect(lanes.title).toBe('Lanes and streets');
    expect(lanes.text).toBe('About 0.8 km where cars may pass: keep your dog close.');
    const short = along.lines({ ...gentle, roadStretches: [{ from: 3.7, to: 4 }] }, card.filter(r => r.icon !== 'dog'));
    expect(short.find(r => r.kind === 'road')).toBeUndefined();
  });

  test('the map marks the steepest stretch, the lanes and the high point on the line', () => {
    const marks = along.marks(walk);
    expect(marks.points.map(p => p.label)).toEqual(['Steepest stretch · 26%', 'Lanes and streets', 'Highest point · 1200 m']);
    expect(marks.steep).toHaveLength(1);
    expect(marks.steep[0].length).toBeGreaterThan(2);
    expect(marks.roads).toHaveLength(1);
    marks.points.forEach(p => expect(line).toContainEqual(p.at));
  });

  test('no high-point label on top of the steep stretch’s label', () => {
    const top = { ...walk, elevationProfile: [{ km: 0, elev: 1000 }, { km: 1.5, elev: 1050 }, { km: 2, elev: 1200 }, { km: 4, elev: 1100 }] };
    expect(along.marks(top).points.map(p => p.kind)).toEqual(['steep', 'road']);
  });

  test('a page translates through the wording function it passes', () => {
    const rows = along.lines(walk, card, { phrase: text => `IT:${text}`, words: text => `it:${text}` });
    expect(rows[0].title).toBe('it:On a lead');
    expect(rows[1].title).toBe('IT:Steep stretch');
  });
});

describe('road stretches from the offline package’s OpenStreetMap ways', () => {
  test('a run on lanes becomes a stretch; a crossing does not', () => {
    const nodes = [[11.5, 46.5], [11.5 + 2 / 76.5 * 0.1 * 10, 46.5], [11.5 + 3 / 76.5 * 0.1 * 10, 46.5], [11.5 + 4 / 76.5 * 0.1 * 10, 46.5]];
    const network = { nodes, edges: [[0, 1, 2000, 'path'], [1, 2, 1000, 'unclassified'], [2, 3, 1000, 'path']] };
    const out = roadStretches(line, network);
    expect(out).toHaveLength(1);
    expect(out[0].from).toBeCloseTo(2, 0);
    expect(out[0].to).toBeCloseTo(3, 0);
  });

  test('stored stretches follow the line they were measured on', () => {
    const data = { trails: { 'test-walk': { fp: fingerprint(line), stretches: [{ from: 1, to: 2 }] } } };
    expect(applyRoadStretches([{ id: 'test-walk', path: line }], data)[0].roadStretches).toEqual([{ from: 1, to: 2 }]);
    expect(applyRoadStretches([{ id: 'test-walk', path: line.slice(1) }], data)[0].roadStretches).toBeUndefined();
  });

  test('the data file is written and carries real walks', () => {
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'road-stretches.json'), 'utf8'));
    expect(Object.keys(data.trails).length).toBeGreaterThan(300);
    expect(data.trails['isere-de-st-pierre-dentremont-a-corbel'].stretches.length).toBeGreaterThan(0);
  });
});

describe('the trail page wiring', () => {
  const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
  test('tabs read Overview and Route details; the summary opens Overview', () => {
    expect(read('trail-layout.js')).toContain("['dog', 'page.trail.tab.overview', 'Overview']");
    expect(read('trail-layout.js')).toContain("['route', 'page.trail.tab.routeDetails', 'Route details', 'page.trail.tab.route', 'Route']");
    expect(read('trail.html')).toContain('id="td2OverviewSummary"');
    expect(read('trail-blueprint.js')).toContain("$('td2OverviewSummary') || $('matchDescription')");
  });
  test('phones show the short Route label, so no tab wraps', () => {
    const css = read('trail-layout.css');
    expect(css).toMatch(/@media \(max-width:600px\)\{[^}]*white-space:nowrap[\s\S]*\.tl-tab-full\{display:none;\}[\s\S]*\.tl-tab-short\{display:inline;\}/);
    expect(read('i18n.js')).toContain("'page.trail.tab.route': 'Percorso'");
  });
  test('map labels in the east half of the walk sit to the left of their dot', () => {
    const js = read('trail.js');
    expect(js).toContain("const flip = near ? !near.flip : p.at[1] > midLng;");
    expect(js).toContain("anchor:flip ? 'right' : 'left'");
    expect(read('trail-page.css')).toContain('.along-mark--flip{flex-direction:row-reverse;}');
  });
  test('the bundle loads the module before trail.js and the blueprint', () => {
    const { SOURCES } = require('./scripts/build-trail-page-bundle');
    expect(SOURCES.indexOf('trail-along-the-way.js')).toBeGreaterThan(-1);
    expect(SOURCES.indexOf('trail-along-the-way.js')).toBeLessThan(SOURCES.indexOf('trail.js'));
  });
  test('season and snow rows still go to When, ground rows to Route details', () => {
    expect(rowPlace({ icon: 'snow' })).toBe('when');
    expect(rowPlace({ icon: 'steepness' })).toBe('about');
    expect(rowPlace({ icon: 'livestock' })).toBe('dog');
  });
});

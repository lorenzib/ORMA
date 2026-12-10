'use strict';

// A stretch of the board's line with no OSM path under it. Until 10 Dec 2026
// one such point refused the walk outright: 115 of the 220 lines the builder
// refused in seven pools, most of them a board line drawn 60 m off a bend or a
// short stretch OSM lacks. The line now goes round on the paths there are, and
// the 95% and 10% checks decide as they always did.
const { buildGraph, matchGuide, judge, meters, main } = require('./build-board-line');

const LAT = 46.47, LNG = 11.70, STEP = 0.0013;            // ~100 m between nodes
const node = j => [LAT, LNG + j * STEP];
function path8km() {
  const elements = [];
  for (let j = 0; j <= 80; j += 1) elements.push({ type: 'node', id: 100 + j, lat: node(j)[0], lon: node(j)[1] });
  elements.push({ type: 'way', id: 1, nodes: [...Array(81).keys()].map(j => 100 + j), tags: { highway: 'path' } });
  return { elements };
}
const OFF = 0.00065;                                        // ~72 m north of the path
/** The path's own line, except from node `from` to node `to`, where it runs 72 m off. */
const guideWithBulge = (from, to) => [node(0), node(from), [LAT + OFF, node(from)[1]], [LAT + OFF, node(to)[1]], node(to), node(80)];
const km = line => line.slice(1).reduce((sum, p, i) => sum + meters(line[i], p), 0) / 1000;

describe('a board line with a gap in the OSM paths under it', () => {
  test('a short gap is walked round and named, and the walk is still judged the same', () => {
    const guide = guideWithBulge(40, 41);
    const drawn = matchGuide(buildGraph([path8km()]), guide);
    expect(drawn.refused).toBeUndefined();
    expect(drawn.gaps.length).toBe(1);
    expect(drawn.gaps[0].km).toBeGreaterThan(3.8);
    expect(drawn.gaps[0].km).toBeLessThan(4.4);
    const verdict = judge(guide, drawn.line, Math.round(km(guide) * 10) / 10);
    expect(verdict.guideCovered).toBeGreaterThanOrEqual(0.95);
    expect(verdict.keep).toBe(true);
  });

  test('the gap is measured along the guide, however many points the guide has', () => {
    const sparse = guideWithBulge(40, 43);
    const dense = [];
    for (let i = 1; i < sparse.length; i += 1) {
      for (let k = 0; k < 60; k += 1) dense.push([sparse[i - 1][0] + (sparse[i][0] - sparse[i - 1][0]) * k / 60, sparse[i - 1][1] + (sparse[i][1] - sparse[i - 1][1]) * k / 60]);
    }
    dense.push(sparse[sparse.length - 1]);
    const metresOf = guide => matchGuide(buildGraph([path8km()]), guide).gaps.reduce((sum, gap) => sum + gap.metres, 0);
    expect(metresOf(dense)).toBeGreaterThan(200);          // the bulge is about 300 m of guide off the path
    expect(metresOf(dense)).toBeLessThan(500);
    expect(metresOf(sparse)).toBeLessThan(500);
  });

  test('a long gap is still refused, by the 95% check, and the refusal says where the paths stop', async () => {
    const guide = guideWithBulge(30, 50);                   // a quarter of the walk off the path
    const gpx = `<gpx><trk><trkseg>${guide.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}"/>`).join('')}</trkseg></trk></gpx>`;
    const result = await main({
      argv: ['--id', 'test-gap', '--name', 'Gap', '--operator', 'Board', '--source', 'https://example.org/a', '--guide', 'https://example.org/a',
        '--km', String(Math.round(km(guide) * 10) / 10), '--ascent', '10', '--time', '1:00'],
      fetchText: async () => gpx, fetchJson: async () => path8km(), pauseMs: 0, log: () => {}, routesPath: '/nonexistent/routes.geojson',
    });
    expect(result.status).toBe('refused');
    expect(result.reasons.join('; ')).toMatch(/of the guide is within 25 m of the line/);
    expect(result.reasons.join('; ')).toMatch(/no OSM path within 50 m of the guide for about \d+ m, first at km [23]\.\d\d/);
  });

  test('a guide wholly off the paths is refused before anything is drawn', () => {
    const far = [[LAT + 0.003, LNG], [LAT + 0.003, LNG + 10 * STEP]];
    expect(matchGuide(buildGraph([path8km()]), far).refused).toMatch(/no OSM path within 50 m of the guide at km 0\.00/);
  });
});

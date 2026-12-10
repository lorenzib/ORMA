'use strict';

// The OSM tiles a walk asks for. Before 10 Dec 2026 every walk cut its own
// tiles from its own bounding box, so nothing was shared between two walks in
// one valley, and a pool of 60 walks fetched the valley 60 times.
const { tilesFor, tilesForBox, main } = require('./build-board-line');

const key = tile => tile.map(v => v.toFixed(2)).join(',');

describe('board-line tiles', () => {
  const loop = [[46.403, 11.603], [46.437, 11.603], [46.437, 11.657], [46.403, 11.657], [46.403, 11.603]];
  const neighbour = [[46.418, 11.641], [46.418, 11.672]];

  test('a tile is a cell of one fixed grid, whichever walk asks', () => {
    for (const tile of [...tilesFor(loop), ...tilesFor(neighbour)]) {
      for (const v of tile) expect(Math.abs(v * 100 - Math.round(v * 100))).toBeLessThan(1e-6);
      expect(tile[2] - tile[0]).toBeCloseTo(0.01, 6);
      expect(tile[3] - tile[1]).toBeCloseTo(0.01, 6);
    }
  });

  test('two walks in one valley share the tiles where they meet', () => {
    const first = new Set(tilesFor(loop).map(key));
    expect(tilesFor(neighbour).map(key).filter(k => first.has(k)).length).toBeGreaterThan(0);
  });

  test('only the cells along the line are asked for, and each once', () => {
    const along = tilesFor(loop).map(key);
    const box = new Set(tilesForBox(loop).map(key));
    expect(new Set(along).size).toBe(along.length);
    expect(along.every(k => box.has(k))).toBe(true);
    expect(along.length).toBeLessThan(box.size);            // the middle of the loop is left out
    expect(box.has('11.63,46.42,11.64,46.43') && !along.includes('11.63,46.42,11.64,46.43')).toBe(true);
  });

  test('every point of the line is inside a tile, with room to snap', () => {
    const tiles = tilesFor(loop);
    for (const [lat, lng] of loop) {
      for (const [dLat, dLng] of [[0.0015, 0], [-0.0015, 0], [0, 0.0015], [0, -0.0015]]) {
        const p = [lat + dLat, lng + dLng];
        expect(tiles.some(([w, s, e, n]) => p[1] >= w && p[1] <= e && p[0] >= s && p[0] <= n)).toBe(true);
      }
    }
  });

  test('a guide the first tiles cannot connect gets the whole box before it is refused', async () => {
    // Two path ends on the guide, joined only by a way through the middle of the box.
    const guide = [[46.4005, 11.6005], [46.4005, 11.6295], [46.4295, 11.6295]];
    const gpx = `<gpx><trk><trkseg>${guide.map(p => `<trkpt lat="${p[0]}" lon="${p[1]}"/>`).join('')}</trkseg></trk></gpx>`;
    const asked = [];
    const fetchJson = async url => { asked.push(url); return { elements: [] }; };
    const result = await main({
      argv: ['--id', 'test-tiles', '--name', 'Tiles', '--operator', 'Board', '--source', 'https://example.org/a', '--guide', 'https://example.org/a', '--km', '5', '--ascent', '10', '--time', '1:30'],
      fetchText: async () => gpx, fetchJson, pauseMs: 0, log: () => {}, routesPath: '/nonexistent/routes.geojson',
    });
    expect(result.status).toBe('refused');
    expect(new Set(asked).size).toBe(asked.length);          // no tile fetched twice
    expect(asked.every(url => /bbox=-?\d+\.\d{2},-?\d+\.\d{2},-?\d+\.\d{2},-?\d+\.\d{2}$/.test(url))).toBe(true);
  });
});

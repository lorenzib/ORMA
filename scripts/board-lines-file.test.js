'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { MAX_BYTES, boardLinesText, mergeBoardLines } = require('./board-lines-file');

const FILE = path.join(__dirname, '..', 'data', 'board-line-routes.geojson');

describe('data/board-line-routes.geojson', () => {
  test('no tracked file comes near the 100 MB that GitHub refuses', () => {
    const root = path.join(__dirname, '..');
    const files = spawnSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8', maxBuffer: 1e9 }).stdout.split('\0').filter(Boolean);
    expect(files.length).toBeGreaterThan(0);
    const size = f => { try { return fs.lstatSync(path.join(root, f)).size; } catch { return 0; } };
    expect(files.filter(f => size(f) >= MAX_BYTES)).toEqual([]);
  });

  test('is written with each coordinate pair on one line', () => {
    const text = fs.readFileSync(FILE, 'utf8');
    expect(boardLinesText(JSON.parse(text)) === text).toBe(true);
  });

  test('the writer changes the layout, never the data', () => {
    const collection = { type: 'FeatureCollection', features: [{
      type: 'Feature',
      properties: { trail_id: 'x', name: 'A [\n 1,\n 2\n ] name', counts: [1, 2, 3], range: [4, 5] },
      geometry: { type: 'LineString', coordinates: [[11.5, 46.25], [-0.000001, 1e-7], [7, 45]] },
    }] };
    const text = boardLinesText(collection);
    expect(JSON.parse(text)).toEqual(collection);
    expect(text).toContain('[11.5,46.25]');
  });
});

describe('joining two branches', () => {
  const walk = (id, x) => ({ type: 'Feature', properties: { trail_id: id }, geometry: { type: 'LineString', coordinates: [[x, 1], [x, 2]] } });
  const set = (...features) => ({ type: 'FeatureCollection', features });
  const ids = c => c.features.map(f => `${f.properties.trail_id}${f.geometry.coordinates[0][0]}`);

  test('keeps both sides\' work, in main\'s order, with the branch\'s new walks last', () => {
    const base = set(walk('a', 1), walk('b', 1), walk('c', 1), walk('d', 1));
    const branch = set(walk('a', 1), walk('b', 2), walk('d', 1), walk('new', 1));
    const main = set(walk('a', 3), walk('b', 1), walk('c', 1), walk('main', 1));
    const { collection, counts } = mergeBoardLines(base, branch, main);
    expect(ids(collection)).toEqual(['a3', 'b2', 'main1', 'new1']);
    expect(counts).toEqual({ added: 1, changed: 1, removed: 1 });
  });

  test('stops when both sides changed the same walk differently, and not when they agree', () => {
    const base = set(walk('a', 1));
    expect(() => mergeBoardLines(base, set(walk('a', 2)), set(walk('a', 3)))).toThrow(/a/);
    expect(() => mergeBoardLines(base, set(walk('a', 2)), set())).toThrow(/a/);
    expect(() => mergeBoardLines(base, set(walk('a', 1), walk('n', 1)), set(walk('a', 1), walk('n', 2)))).toThrow(/n/);
    expect(ids(mergeBoardLines(base, set(walk('a', 2)), set(walk('a', 2))).collection)).toEqual(['a2']);
  });
});

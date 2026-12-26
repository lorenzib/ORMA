const fs = require('fs');
const path = require('path');
const vm = require('vm');

// A page that says "loop" sends a dog walker out expecting to come back to the
// car. In December 2026, 77 live loops had a line that ended 150 m to 6 km from
// its start: the OpenStreetMap "roundtrip" tag had been believed over the line.
// So a loop must close. The few whose published route really stops short are
// listed in data/loop-gaps.json, and their directions must say how to get back.

const MAX_GAP_M = 150;
const DIR = path.join(__dirname, 'data', 'trail-details');
const { walks: allowed } = require('./data/loop-gaps.json');

const rad = d => d * Math.PI / 180;
const metres = ([a, b], [c, d]) => {
  const x = rad(d - b) * Math.cos(rad((a + c) / 2)), y = rad(c - a);
  return Math.hypot(x, y) * 6371000;
};

function loadTrail(file) {
  const window = {};
  const context = { window, globalThis: window, self: window };
  const code = fs.readFileSync(path.join(DIR, file), 'utf8');
  const start = code.indexOf('var trail=');
  if (start < 0) return null;
  vm.createContext(context);
  return vm.runInContext(`(function(){${code.slice(start, code.indexOf('};', start) + 2)};return trail;})()`, context);
}

describe('a walk called a loop comes back to its start', () => {
  const open = [];
  const seen = new Map();
  let loops = 0;
  beforeAll(() => {
    for (const file of fs.readdirSync(DIR)) {
      if (!file.endsWith('.js')) continue;
      if (!/"routeShape":"(loop|lollipop)"/.test(fs.readFileSync(path.join(DIR, file), 'utf8'))) continue;
      const trail = loadTrail(file);
      if (!trail || !Array.isArray(trail.path) || trail.path.length < 2) continue;
      loops += 1;
      const gap = metres(trail.path[0], trail.path[trail.path.length - 1]);
      if (gap <= MAX_GAP_M) continue;
      seen.set(trail.id, trail);
      if (!allowed[trail.id]) open.push(`${trail.id}: the line ends ${Math.round(gap)} m from its start`);
    }
  });

  test('every loop closes, or is a listed exception', () => {
    expect(loops).toBeGreaterThan(800);
    expect(open).toEqual([]);
  });

  test('every listed exception is still open, and its directions say how to get back', () => {
    for (const [id, entry] of Object.entries(allowed)) {
      expect(seen.has(id) ? id : `${id} is no longer an open loop: take it off data/loop-gaps.json`).toBe(id);
      expect(entry.why).toBeTruthy();
      const trail = seen.get(id);
      const words = [trail.tips, (trail.routeNumberGuidance || {}).sequence].join(' ');
      expect(words).toContain(entry.directions);
    }
  });
});

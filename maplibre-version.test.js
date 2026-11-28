const fs = require('fs');
const path = require('path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

// maplibre-gl <= 5.24.0 has an attribution XSS (GHSA-jrc7-96c5-q579); 5.24.1
// backports the fixed sanitizer. Every page must load the same fixed version,
// and every unpkg file must carry its integrity hash so a tampered CDN file is refused.
describe('MapLibre version and integrity', () => {
  const runtime = read('map-runtime.js');
  const version = (runtime.match(/const VERSION = '([\d.]+)'/) || [])[1];
  const scriptHash = (runtime.match(/const SCRIPT_INTEGRITY = '([^']+)'/) || [])[1];
  const styleHash = (runtime.match(/const STYLE_INTEGRITY = '([^']+)'/) || [])[1];

  test('runtime loads a fixed version with integrity on every CDN file', () => {
    expect(version).toBe('5.24.1');
    expect(scriptHash).toMatch(/^sha384-/);
    expect(styleHash).toMatch(/^sha384-/);
    expect(runtime).toMatch(/const CONTOUR_INTEGRITY = 'sha384-/);
    expect((runtime.match(/\.crossOrigin = 'anonymous'/g) || [])).toHaveLength(3);
  });

  test.each(['walk.html', 'route-planner.html'])('%s uses the same version and hashes', file => {
    const html = read(file);
    const tags = html.match(/<(?:script|link)[^>]*unpkg\.com\/maplibre-gl@[^>]*>/g) || [];
    expect(tags).toHaveLength(2);
    tags.forEach(tag => {
      expect(tag).toContain(`maplibre-gl@${version}/`);
      expect(tag).toContain('crossorigin="anonymous"');
      expect(tag).toContain(`integrity="${tag.includes('.css') ? styleHash : scriptHash}"`);
    });
  });

  test('the trail page bundle carries the same runtime', () => {
    const bundle = read('trail-app.bundle.js');
    expect(bundle).toContain(`const VERSION = '${version}'`);
    expect(bundle).toContain(scriptHash);
  });
});

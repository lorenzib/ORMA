const fs = require('fs');

// The Compare page's Back link is built from ?from=. safeReturn must only ever
// give back a link to the browse page, rebuilt from fixed parts (CodeQL #86, #87).
const source = fs.readFileSync('./compare-page.js', 'utf8');
const body = source.match(/function safeReturn\(value\)\{[\s\S]*?\n {2}\}/)[0];
const safeReturn = new Function(`${body}; return safeReturn;`)();

describe('Compare page Back link', () => {
  test.each([
    [null, 'browse-trails.html'],
    ['', 'browse-trails.html'],
    ['browse-trails.html', 'browse-trails.html'],
    ['browse-trails.html?region=dolomites&water=1', 'browse-trails.html?region=dolomites&water=1'],
    ['browse-trails.html?q=lago di braies', 'browse-trails.html?q=lago%20di%20braies'],
    ['browse-trails.html?region=tyrol#map', 'browse-trails.html?region=tyrol'],
    ['javascript:alert(1)', 'browse-trails.html'],
    ['//evil.example/browse-trails.html', 'browse-trails.html'],
    ['https://evil.example/', 'browse-trails.html'],
    ['browse-trails.html.evil.example', 'browse-trails.html'],
    ['browse-trails.html?x="><script>alert(1)</script>', 'browse-trails.html?x=%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E'],
  ])('%p → %p', (from, expected) => {
    expect(safeReturn(from)).toBe(expected);
  });
});

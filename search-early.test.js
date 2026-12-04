const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = __dirname;
const seasonWords = require('./trail-season-words');

function loadIndex() {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, 'data', 'search-index.js'), 'utf8'), context);
  return context.window.ORMA_SEARCH_INDEX;
}

function loadWalks() {
  const dir = path.join(root, 'data', 'regions');
  const context = { window: {} };
  vm.createContext(context);
  fs.readdirSync(dir).filter(file => file.endsWith('-trails.js')).forEach(file => {
    vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), context);
  });
  return context.window.trails;
}

describe('the small search file (data/search-index.js)', () => {
  const rows = loadIndex();
  const walks = loadWalks();

  test('has one row for every walk the site carries', () => {
    expect(rows.map(row => row[0]).sort()).toEqual(walks.map(walk => walk.id).sort());
  });

  test('keeps each walk off the list in the months the full search does', () => {
    const byId = new Map(walks.map(walk => [walk.id, walk]));
    rows.forEach(row => {
      const walk = byId.get(row[0]);
      for (let month = 1; month <= 12; month += 1) {
        const hidden = Boolean(row[10] & (1 << (month - 1)));
        expect([row[0], month, hidden]).toEqual([row[0], month, seasonWords.hiddenThisMonth(walk.season, month)]);
      }
    });
  });

  test('stays a small fraction of the walk files', () => {
    const indexBytes = fs.statSync(path.join(root, 'data', 'search-index.js')).size;
    const dir = path.join(root, 'data', 'regions');
    const walkBytes = fs.readdirSync(dir).filter(file => file.endsWith('-trails.js'))
      .reduce((sum, file) => sum + fs.statSync(path.join(dir, file)).size, 0);
    expect(indexBytes).toBeLessThan(walkBytes / 20);
    // About 300 bytes a walk, so 10,000 walks stay near 3 MB raw, ~0.7 MB gzipped.
    expect(indexBytes / rows.length).toBeLessThan(400);
  });

  test('loads on the homepage ahead of the walk files', () => {
    for (const page of ['index.html', 'it/index.html']) {
      const html = fs.readFileSync(path.join(root, page), 'utf8');
      const early = html.indexOf('search-early.js');
      const index = html.indexOf('data/search-index.js');
      const finder = html.indexOf('trail-search.js');
      const walksLoader = html.indexOf('regional-trails-loader.js');
      expect([early, index, finder].every(at => at > 0 && at < walksLoader)).toBe(true);
    }
  });
});

describe('the homepage search box before the walks arrive (search-early.js)', () => {
  const ROWS = [
    ['braies-lake', 'lago-di-braies-seeweg', 'Lago di Braies Seeweg circuit', 'Giro del Lago di Braies', 'Prags Valley', 'Alta Pusteria – Tre Cime', 'Dolomites', 'Italy', 3.6, '', 0],
    ['seceda', 'seceda-ridge-trail', 'Seceda Ridge Trail', '', 'Val Gardena', 'Val Gardena', 'Dolomites', 'Italy', 10.8, '', 0xFFF],
    ['ortisei', '', 'Ortisei valley promenade', '', 'Ortisei', 'Val Gardena', 'Dolomites', 'Italy', 7.2, '', 0],
  ];

  function setUp() {
    document.body.innerHTML = '<input id="hpSearch"><div id="hpSuggest" hidden></div>';
    delete window.ORMA_FULL_SEARCH_READY;
    window.ORMA_SEARCH_INDEX = ROWS;
    jest.isolateModules(() => {
      window.DoloPawsTrailSearch = require('./trail-search');
      require('./search-early');
    });
    window.DoloPawsTrailSearch.forget();
    return { input: document.getElementById('hpSearch'), box: document.getElementById('hpSuggest') };
  }

  function type(input, text) {
    input.focus();
    input.value = text;
    input.dispatchEvent(new Event('input'));
  }

  test('answers with links to the walks while the walk files load', () => {
    const { input, box } = setUp();
    type(input, 'prags');
    expect(box.hidden).toBe(false);
    const links = Array.from(box.querySelectorAll('a.hp-sug-item')).map(a => a.getAttribute('href'));
    expect(links).toEqual(['trail.html?id=lago-di-braies-seeweg']);
  });

  test('finds a walk by its Italian name and falls back to the id for a link', () => {
    const { input, box } = setUp();
    type(input, 'giro lago');
    expect(box.textContent).toContain('Lago di Braies Seeweg circuit');
    type(input, 'ortisei');
    expect(box.querySelector('a').getAttribute('href')).toBe('trail.html?id=ortisei');
  });

  test('leaves out walks hidden this month, as the full search does', () => {
    const { input, box } = setUp();
    type(input, 'gardena');
    const text = box.textContent;
    expect(text).toContain('Ortisei valley promenade');
    expect(text).not.toContain('Seceda');
  });

  test('steps aside when the full search is ready', () => {
    const { input, box } = setUp();
    window.dispatchEvent(new Event('orma-search-ready'));
    box.innerHTML = 'full search';
    type(input, 'prags');
    expect(box.innerHTML).toBe('full search');
  });
});

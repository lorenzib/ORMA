/**
 * One Explore screen (owner, 11 Dec 2026): the Trails page is retired and the
 * list on the homepage is the only list. browse-trails.html only forwards.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('browse-trails.html is a forwarding page', () => {
  const page = read('browse-trails.html');
  const inline = (page.match(/<script\b[^>]*>([\s\S]*?)<\/script[^>]*>/i) || [])[1] || '';

  // Runs the page's own forwarding script against a pretend address.
  function forwardFrom(pathname, search){
    let target = null;
    const window = { location: { pathname, search, replace: url => { if(target === null) target = url; } } };
    vm.runInNewContext(inline, { window, URLSearchParams });
    return target;
  }

  test('loads no script files, only its own forwarding script', () => {
    expect(page).not.toMatch(/<script\s[^>]*src=/);
    expect(inline).toContain('location.replace(');
    expect(inline).toContain("'./?view=explore'");
  });

  test('forwards to the list on the homepage and keeps what the link carried', () => {
    expect(forwardFrom('/browse-trails.html', '')).toBe('./?view=explore');
    const target = forwardFrom('/browse-trails.html', '?search=lago&theme=winter-walks&distance=u5');
    expect(target.startsWith('./?')).toBe(true);
    const sent = new URLSearchParams(target.split('?')[1]);
    expect(sent.get('view')).toBe('explore');
    expect(sent.get('search')).toBe('lago');
    expect(sent.get('theme')).toBe('winter-walks');
    expect(sent.get('distance')).toBe('u5');
  });

  test('drops the old page number and never lets a link override the view', () => {
    const sent = new URLSearchParams(forwardFrom('/browse-trails.html', '?view=map&page=3&water=1').split('?')[1]);
    expect(sent.getAll('view')).toEqual(['explore']);
    expect(sent.has('page')).toBe(false);
    expect(sent.get('water')).toBe('1');
  });

  test('the Italian copy forwards to the Italian list', () => {
    expect(forwardFrom('/it/browse-trails.html', '?search=lago')).toBe('/it/?view=explore&search=lago');
  });

  test('keeps a heading, one way in for readers without scripts, and the head tags', () => {
    expect(page).toMatch(/<h1[^>]*>Trails<\/h1>/);
    expect(page).toContain('<a href="./?view=explore">');
    expect(page).toMatch(/<title>[^<]+<\/title>/);
    expect(page).toMatch(/<meta name="description" content="[^"]+">/);
    expect(page).toContain('hreflang="it" href="https://www.app-orma.com/it/browse-trails.html"');
  });

  test('keeps the hidden A-Z trail index between its markers', () => {
    const start = page.indexOf('TRAIL-INDEX-START');
    const end = page.indexOf('TRAIL-INDEX-END');
    expect(start).toBeGreaterThan(-1);
    expect(end).toBeGreaterThan(start);
    const index = page.slice(start, end);
    expect((index.match(/<a href="trails\//g) || []).length).toBeGreaterThanOrEqual(900);
    expect(page.slice(0, start)).toMatch(/<details hidden[^>]*>(?![\s\S]*<\/details>)/);
  });

  test('none of the old page furniture is left', () => {
    ['id="browseSearch"', 'class="tcard', 'id="compareTray"', 'browse-pagination', 'class="topnav', '<footer'].forEach(piece => {
      expect(page).not.toContain(piece);
    });
  });
});

describe('the list on the homepage is the only list', () => {
  const script = read('script.js');
  const index = read('index.html');

  test('?view=explore shows the list to everyone', () => {
    expect(script).toMatch(/forced === 'returning' \|\| forced === 'explore'/);
  });

  test('reads the link parameters the Trails page read, through the shared reader', () => {
    const start = script.indexOf('(function liReadAddressState(){');
    expect(start).toBeGreaterThan(-1);
    const reader = script.slice(start, script.indexOf('})();', start));
    expect(reader).toContain('DoloPawsDiscoveryState');
    expect(reader).toContain('reader.normalize(params)');
    const known = (reader.match(/const known = \[([^\]]+)\]/) || [])[1] || '';
    const keys = known.split(',').map(key => key.trim().replace(/'/g, ''));
    expect(keys).toEqual(expect.arrayContaining(
      ['search', 'distance', 'terrain', 'heat', 'shade', 'water', 'duration', 'minMatch', 'theme', 'collection', 'risk']
    ));
    expect(reader).toContain('if(state.theme) liTheme = state.theme;');
    expect(reader).toContain('if(state.search) liQuery = state.search;');
  });

  test('the theme reaches the shared filter', () => {
    const start = script.indexOf('function liRefineState(){');
    expect(start).toBeGreaterThan(-1);
    expect(script.slice(start, start + 400)).toContain('theme: liTheme,');
  });

  test('walks can be ticked for comparing from the list', () => {
    expect(script).toContain('function liCompareButtonHtml(');
    expect(script).toContain('function liRenderCompareTray(');
    expect(script).toMatch(/\$\{liCompareButtonHtml\(t, inApp\)\}/);
  });

  test('index.html loads comparison-state.js before script.js', () => {
    const compare = index.indexOf('<script src="comparison-state.js');
    const main = index.indexOf('<script src="script.js');
    expect(compare).toBeGreaterThan(-1);
    expect(main).toBeGreaterThan(compare);
  });

  test("the list's own bar opens on Explore and no longer points at a second catalogue", () => {
    expect(index).toContain('<a href="./?view=explore" aria-current="page" data-i18n="topbar.tab.explore">Explore</a>');
    expect(index).not.toContain('See the full catalogue');
  });
});

describe('navigation points at the one list', () => {
  const nav = read('mobile-nav.js');
  const styles = read('styles.css');

  test('the top bar, phone tab bar and phone menu share one Explore address', () => {
    expect(nav).toContain("const EXPLORE_HREF = './?view=explore';");
    expect(nav).toContain("'topbar.tab.explore'");
    expect((nav.match(/EXPLORE_HREF/g) || []).length).toBeGreaterThanOrEqual(4);
  });

  test('the top-bar search sends view=explore with the search', () => {
    expect(nav).toMatch(/view\.type = 'hidden';/);
    expect(nav).toMatch(/view\.name = 'view';/);
    expect(nav).toMatch(/view\.value = 'explore';/);
  });

  test('a guest on the list sees the site top bar, not the list bar', () => {
    expect(styles).toContain('body[data-homepage-view="returning"][data-explore-guest] .topnav{display:flex;}');
    expect(styles).toContain('body[data-explore-guest] #returningCustomerHomepage .li-top{display:none;}');
  });

  test('the compare tick and tray are styled in the shared stylesheet', () => {
    expect(styles).toMatch(/\.li-compare\{/);
    expect(styles).toMatch(/\.li-compare\[aria-pressed="true"\]/);
    expect(styles).toMatch(/\.compare-tray\b/);
  });
});

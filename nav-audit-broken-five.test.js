// Navigation audit of 20 Dec 2026: the five broken items.
// 1 Italian from a walk's page in one tap. 2 Back to the collection a walk
// was opened from. 3 The phone website's arrow keeps the place in the list.
// 4 On phones the card's photo opens the walk. 5 Filters live in the address.
const fs = require('fs');
const path = require('path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');

describe('navigation audit: the five broken items', () => {
  const script = read('script.js');
  const trail = read('trail.js');
  const layout = read('trail-layout.js');
  const i18n = read('i18n.js');

  test('1. Italiano on a walk page goes to the walk\'s Italian twin', () => {
    const fn = i18n.slice(i18n.indexOf('function switchLanguage'), i18n.indexOf('function injectFooterLanguage'));
    expect(fn).toMatch(/\\\/trails\\\/\[\\w-\]\+\\\.html\$/);
    expect(fn).toContain("'/it' + path");
    expect(fn).toMatch(/method:'HEAD'/);
    // A walk with no Italian page still reloads instead of landing on a 404.
    expect(fn).toMatch(/else location\.reload\(\)/);
  });

  test('2. a walk opened from a collection goes back to that collection', () => {
    const fn = new Function(trail.slice(trail.indexOf('function safeTrailReturn'), trail.indexOf('// The collection a walk was opened from')) + '; return safeTrailReturn;')();
    expect(fn('collections.html?collection=winter-walks')).toBe('collections.html?collection=winter-walks');
    expect(fn('https://example.com/collections.html')).toBe('');
    expect(fn('//example.com/collections.html')).toBe('');
    expect(fn('saved.html')).toBe('saved.html');
    expect(trail).toContain("returnTarget.startsWith('collections.html') ? collectionReturnLabel(returnTarget)");
    expect(read('collections-page.js')).toContain("sessionStorage.setItem('orma-collection-title'");
    expect(read('i18n-phrases-it.js')).toContain('"Back to the collection": "Torna alla raccolta"');
  });

  test('2. the back link names the collection when the tab knows it', () => {
    const src = trail.slice(trail.indexOf('function collectionReturnLabel'), trail.indexOf('let trailInitStarted'));
    const make = stored => new Function('sessionStorage', 'tx', src + '; return collectionReturnLabel;')({ getItem:() => stored }, s => s);
    expect(make(JSON.stringify({ id:'winter-walks', title:'Winter walks with your dog' }))('collections.html?collection=winter-walks')).toBe('Winter walks with your dog');
    expect(make(JSON.stringify({ id:'lake-loops', title:'Other' }))('collections.html?collection=winter-walks')).toBe('Back to the collection');
    expect(make(null)('collections.html')).toBe('Back to the collection');
    expect(make('not json')('collections.html?collection=x')).toBe('Back to the collection');
  });

  test('3. the phone arrow steps back in history when it came from its target', () => {
    const fn = layout.slice(layout.indexOf("back.addEventListener('click'"), layout.indexOf("tile.addEventListener('click'"));
    expect(fn).toContain('document.referrer');
    expect(fn).toContain('history.back()');
    expect(fn).toContain('from.search === to.search');
    expect(fn).toContain('from.origin === location.origin');
  });

  test('4. on phones the photo opens the walk; on a computer it still finds it on the map', () => {
    expect(script).toContain("if(e.target.closest('a, button')) return;");
    expect(script).toContain("if(e.target.closest('.photo') && !liAppExplore()) return;");
    const photo = script.slice(script.indexOf("listEl.querySelectorAll('.photo[data-trail-id]')"), script.indexOf("listEl.querySelectorAll('.locate-btn')"));
    expect(photo).toContain('if(liAppExplore()) return;');
    expect(photo).toContain('focusMapOnTrail');
  });

  test('5. filters are written to the address with the keys the page reads', () => {
    const src = script.slice(script.indexOf('function liFilterAddress'), script.indexOf('function liWriteAddressState'));
    const run = (filters, inSeason, search) => new Function('liFilters', 'liInSeasonOnly', src + '; return liFilterAddress;')(filters, inSeason)(search);
    const none = { dist:'any', risk:'any', terrain:'any', shade:'any', minMatch:0, water:false, duration:'day', lifts:'' };
    expect(run(none, false, '?view=explore')).toBe('?view=explore');
    expect(run({ ...none, water:true }, false, '?view=explore')).toBe('?view=explore&water=1');
    expect(run({ ...none, dist:'u5', shade:'60', terrain:'soft' }, true, '?view=explore')).toBe('?view=explore&distance=u5&terrain=soft&heat=shade-60&inseason=1');
    // Turning a filter off takes it out again; other keys are left alone.
    expect(run(none, false, '?view=explore&water=1&shade=1&search=bolzano')).toBe('?view=explore&search=bolzano');
    expect(run(none, false, '')).toBe('');
    const reader = script.slice(script.indexOf('(function liReadAddressState'), script.indexOf('function liFilterAddress'));
    ['distance', 'terrain', 'heat', 'water', 'duration', 'minMatch', 'risk', 'inseason'].forEach(key => expect(reader).toContain("'" + key + "'"));
    expect(script).toMatch(/liRenderLocationContext\(profile\);\n\s*liWriteAddressState\(\);/);
    expect(script).toContain('window.history.replaceState(window.history.state');
  });
});

// Navigation audit of 20 Dec 2026: the eleven remaining findings (6 to 16).
// 6 The phone's dog button holds dogs only; the menu holds every place.
// 7 "Look around first" on the website's guest home. 8 The app's menu line
// "Account" opens the list of sections. 9 The app's trail page has the
// website's four cards. 10 The Explore bell shows the number. 11 Italian
// Privacy and Terms open at once; guides get the language link. 12 "Back to
// Explore". 13 Compare names Explore and says how on a phone. 14 44 px tap
// areas. 15 A guest's Offline maps is titled so. 16 #drafts opens the short
// Saved list on My routes.
const fs = require('fs');
const path = require('path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');

describe('navigation audit: the eleven remaining findings', () => {
  const nav = read('mobile-nav.js');
  const i18n = read('i18n.js');
  const phrasesIt = read('i18n-phrases-it.js');
  const styles = read('styles.css');
  const editorial = read('homepage-editorial.css');
  const script = read('script.js');

  test('6. on a phone the dog menu is the dogs only', () => {
    const dogMenu = nav.slice(nav.indexOf('const rest = el =>'), nav.indexOf('function buildPhoneMenu'));
    // Draw a route, Recently viewed, Account settings and Log out are the computer's.
    expect(dogMenu).toMatch(/rest\(menuItem\(copy\('footer\.drawRoute'/);
    expect(dogMenu).toMatch(/rest\(menuItem\(copy\('mobile\.settings'/);
    expect(dogMenu).toContain("'nav-dogmenu-item nav-dogmenu-logout nav-desk-only'");
    // Dog safety and Notifications are no longer repeated in it for phones.
    expect(dogMenu).not.toContain('nav-phone-only');
    expect(styles).toMatch(/@media \(max-width:700px\)\{[\s\S]*\.nav-dogmenu \.nav-desk-only\{display:none !important;\}/);
    const before = styles.slice(0, styles.indexOf('.nav-dogmenu .nav-desk-only'));
    expect(before.lastIndexOf('@media (max-width:700px)')).toBeGreaterThan(before.lastIndexOf('\n}\n'));
  });

  test('6. the phone menu has Draw a route after Offline maps', () => {
    const menu = nav.slice(nav.indexOf('function buildPhoneMenu'));
    const offline = menu.indexOf("item('mobile.offlineMaps'");
    const draw = menu.indexOf("item('footer.drawRoute', 'Draw a route', 'route-planner.html'");
    const record = menu.indexOf("item('mobile.recordInApp'");
    expect(offline).toBeGreaterThan(-1);
    expect(draw).toBeGreaterThan(offline);
    expect(record).toBeGreaterThan(draw);
  });

  test('7. the guest home offers Look around first, in both languages', () => {
    const home = read('index.html');
    const form = home.slice(home.indexOf('id="hpDfNameStep"'), home.indexOf('id="hpDfAboutStep"'));
    expect(form).toContain('<a class="hp-df-look" href="./?view=explore" data-i18n="hp.df.look">Look around first</a>');
    expect(i18n).toContain("'hp.df.look': 'Look around first',");
    expect(i18n).toContain("'hp.df.look': 'Prima dai un’occhiata',");
    expect(editorial).toMatch(/\.hp-df-look\{[^}]*padding:10px 6px/);
  });

  test('8. the app\'s menu says Account and opens the list of sections', () => {
    const menu = nav.slice(nav.indexOf('function buildPhoneMenu'));
    expect(menu).toContain("if(inApp) item('mobile.account', 'Account', 'account.html?sections=1'");
    expect(menu).toContain("else item('mobile.settings', 'Account settings', 'account.html#details', false);");
    expect(i18n.match(/'mobile\.account': 'Account',/g)).toHaveLength(2);
    // app-you.js sends only the plain address to the Journal.
    expect(read('app-you.js')).toContain('if(window.location.search || window.location.hash) return;');
    const area = read('account-area.js');
    expect(area).toContain('setList(!first && !window.location.hash && (!window.location.search || listAsked));');
    const asked = search => /(?:^|[?&])sections=1(?:&|$)/.test(search);
    expect(asked('?sections=1')).toBe(true);
    expect(asked('?edit=1')).toBe(false);
    expect(asked('?sections=10')).toBe(false);
  });

  test('9. the app runs the four cards and keeps its own top of the page', () => {
    const layout = read('trail-layout.js');
    expect(layout).not.toContain("root.classList.contains('orma-app')) return;");
    expect(layout).toContain("root.classList.add(APP ? 'tl-app' : 'tl-d');");
    // The map band, photo tile and quiet line are the website's only.
    const guarded = layout.slice(layout.indexOf('if (!APP) {'), layout.indexOf('// ---- 3. Four cards switched by a menu ----'));
    expect(guarded).toContain('// ---- 1. Map on top, photo as a tile on it ----');
    expect(guarded).toContain('// ---- 2. One quiet line under the title');
    expect(guarded.trim().endsWith('}')).toBe(true);
    const css = read('trail-layout.css');
    expect(css).toContain('html:is(.tl-d,.tl-app) .tl-tabs{position:sticky;');
    expect(css).toContain('html:is(.tl-d,.tl-app) .tl-panel[hidden]{display:none;}');
    // The website-only rules stay the website's.
    expect(css).toContain('html.tl-d .td2 > .tl-mapband');
    expect(css).not.toMatch(/tl-app\) [^{]*tl-mapband/);
    expect(read('app-shell.css')).toContain('html.orma-app.tl-app .tl-tabs{top:env(safe-area-inset-top,0px);}');
    // The app's trail page still loads the layout script.
    expect(read('trail.html')).toContain('<script src="trail-layout.js');
  });

  test('10. the Explore bell shows the number of unread notices', () => {
    const fn = new Function('document', script.slice(script.indexOf('function liPaintBell'), script.indexOf('function refreshLiBellBadge')) + '; return liPaintBell;');
    const dot = { hidden: true, textContent: '' };
    const paint = fn({ getElementById: id => (id === 'liBellDot' ? dot : null) });
    paint(4);
    expect(dot).toEqual({ hidden: false, textContent: '4' });
    paint(0);
    expect(dot).toEqual({ hidden: true, textContent: '' });
    expect(script).not.toMatch(/dot\.hidden = (?:bellUnread|unread) === 0/);
    expect(styles).toMatch(/\.li-bell-dot:not\(:empty\)\{[^}]*min-width:16px[^}]*background:#9C3A25/);
  });

  test('11. with Italian chosen, Privacy and Terms open in Italian at once', () => {
    const fn = new Function(i18n.slice(i18n.indexOf('function italianLegalTwin'), i18n.indexOf('function init(){')) + '; return italianLegalTwin;')();
    expect(fn('/privacy.html', 'it', '')).toBe('/it/privacy.html');
    expect(fn('/terms.html', 'it', 'http://x.test/index.html')).toBe('/it/terms.html');
    // Never on the browser's language alone, never for English, never elsewhere.
    expect(fn('/privacy.html', null, '')).toBe('');
    expect(fn('/privacy.html', 'en', '')).toBe('');
    expect(fn('/about.html', 'it', '')).toBe('');
    expect(fn('/it/privacy.html', 'it', '')).toBe('');
    // "Read the English version" on the Italian page still works.
    expect(fn('/privacy.html', 'it', 'http://x.test/it/privacy.html')).toBe('');
    for(const page of ['privacy.html', 'terms.html']){
      expect(fs.existsSync(path.join(__dirname, 'it', page))).toBe(true);
    }
  });

  test('11. the English guides get the Italiano link at the foot', () => {
    expect(nav).toMatch(/const guide = \/\^\\\/guides\\\/\[\\w-\]\+\\\.html\$\/\.exec\(window\.location\.pathname/);
    expect(nav).toContain("other.href = '/it' + guide[0];");
    // Only where i18n.js, which adds the link elsewhere, is not loaded.
    expect(nav).toContain("if(guide && !window.DoloPawsI18n && !legal.querySelector('.footer-lang')){");
    const guides = fs.readdirSync(path.join(__dirname, 'guides')).filter(name => name.endsWith('.html'));
    expect(guides.length).toBeGreaterThan(0);
    for(const name of guides){
      expect(fs.existsSync(path.join(__dirname, 'it', 'guides', name))).toBe(true);
    }
  });

  test('12. the way back to the list says Explore', () => {
    const trail = read('trail.js');
    expect(trail).toContain("returnTarget.startsWith('/') ? tx('Back to Explore')");
    expect(trail).not.toContain('Back to your matches');
    expect(phrasesIt).toContain('"Back to Explore": "Torna a Esplora",');
    expect(read('trail-app.bundle.js')).toContain("tx('Back to Explore')");
  });

  test('13. Compare with nothing chosen names Explore and says how on a phone', () => {
    const page = read('compare-page.js');
    expect(page).toContain("tx('Choose two or three trails from Explore to compare them here.')");
    expect(page).toContain("tx('On a phone: open a walk, tap ⋯ and choose Compare.')");
    expect(page).not.toContain('from Browse');
    expect(phrasesIt).toContain('"On a phone: open a walk, tap ⋯ and choose Compare.":');
    expect(phrasesIt).toContain('"Choose two or three trails from Explore to compare them here.":');
    // The hint shows on phones only, and the walk's ⋯ menu does have Compare.
    const html = read('compare.html');
    expect(html).toContain('.compare-empty__phone{display:none;}');
    expect(html).toMatch(/@media \(max-width:700px\)\{[^@]*\.compare-empty p\.compare-empty__phone\{display:block;\}/);
    expect(read('trail.html')).toContain('id="tdMoreCompare"');
  });

  test('14. the small pickers and the language link answer to 44 px', () => {
    expect(editorial).toMatch(/@media \(pointer:coarse\)\{\s*\.li-head-tok\{position:relative;\}\s*\.li-head-tok::before\{[^}]*height:44px/);
    expect(i18n).toMatch(/cursor:pointer;min-height:44px;margin:-10px 0;'/);
  });

  test('15. a guest\'s Offline maps page is titled Offline maps', () => {
    expect(nav).toContain("const k = loggedIn ? 'saved.title' : 'mobile.offlineMaps';");
    expect(nav).toContain("if(pageFile.toLowerCase() === 'downloads.html'){");
    expect(read('downloads.html')).toContain('<h1 class="page-title" data-i18n="saved.title">Saved</h1>');
  });

  test('16. a link to My routes opens the short Saved list on that tab', () => {
    const saved = read('saved.html');
    expect(saved).toContain("(!location.hash||location.hash==='#drafts'||location.hash==='#my-routes')");
    const app = read('app-saved.js');
    expect(app).toContain("if(window.location.search || (window.location.hash && !draftsHash)) return;");
    expect(app).toContain("let view = draftsHash ? 'routes' : 'trails';");
  });
});

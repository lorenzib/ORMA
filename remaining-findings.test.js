// Navigation review, findings built on 14 Dec 2026 (owner: "build the
// findings that are not built yet"): B5, B6, B8, B9, B11 and the naming and
// wording mismatches M1, M4, M5, M6, M7.
const fs = require('fs');
const path = require('path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('Record screen (B5, B9)', () => {
  const html = read('walk.html');
  const js = read('walk-page.js');

  test('the back arrow says Back and opens Explore when there is nowhere to go back to', () => {
    expect(html).toContain('<a class="wr-back" href="./?view=explore" id="wrBack" data-i18n="page.walk.back">&larr; Back</a>');
    expect(html).not.toContain('href="browse-trails.html"');
    expect(js).toContain("var exploreHref = inApp ? 'index.html' : './?view=explore';");
    expect(js).toContain('window.history.back();');
    expect(read('i18n.js')).toContain("'page.walk.back': '&larr; Back',");
    expect(read('i18n.js')).toContain("'page.walk.back': '&larr; Indietro',");
  });

  test('a phone keeps the four tabs until a recording starts', () => {
    expect(js).toContain("bar.className = 'site-tabbar wr-tabbar';");
    for(const key of ['topbar.tab.explore', 'saved.nav.saved', 'appTabs.record', 'topbar.tab.journalTab']) expect(js).toContain(`'${key}'`);
    expect(js).toContain("document.body.classList.toggle('wr-tabs', s === 'idle');");
    expect(html).toContain('body:not(.wr-tabs) .wr-tabbar{display:none;}');
    expect(html).toMatch(/body\.wr-tabs \.wr-shell\{bottom:calc\(61px/);
  });

  test('a guest has no Saved tab and is asked to log in before following a saved walk', () => {
    expect(js).toContain("if(savedTab) savedTab.style.display = guest ? 'none' : '';");
    expect(js).toContain("els.follow.href = guest ? '/?view=login&next=saved.html' : 'saved.html';");
  });

  test('a computer is not called a phone', () => {
    expect(js).toContain("tx('Recording on this device')");
    expect(read('i18n-phrases-it.js')).toContain('"Recording on this device"');
  });
});

describe('Trail page hand-over to the phone (B6)', () => {
  const handoff = read('device-handoff.js');
  test('the sheet says what the code does and has room for the App Store button', () => {
    expect(handoff).toContain('class="device-handoff__note" hidden');
    expect(handoff).toContain('class="device-handoff__store" hidden');
    expect(handoff).toContain("const APP_STORE_URL_RAW='';");
    expect(handoff).toContain("store.hidden=!APP_STORE_URL;");
    expect(handoff).not.toContain('Best used outdoors');
    expect(read('hike-mode.js').match(/note:tx\('The code opens this walk on your phone, ready to record\./g)).toHaveLength(2);
  });
});

describe('Adding a dog from an Italian page (B11)', () => {
  function hrefFor(pathname, search = '', hash = ''){
    const source = read('mobile-nav.js');
    const pick = name => {
      const start = source.indexOf(`  function ${name}(){`);
      const end = source.indexOf('\n  }\n', start) + 5;
      return source.slice(start, end);
    };
    const window = { location:{ pathname, search, hash } };
    // eslint-disable-next-line no-new-func
    return new Function('window', 'URLSearchParams', `${pick('currentReturnTarget')}${pick('guestWizardHref')}${pick('addDogAccountHref')}return { guest:guestWizardHref(), member:addDogAccountHref() };`)(window, URLSearchParams);
  }

  test('an Italian trail page asks on the Italian home page and returns to the Italian page', () => {
    expect(hrefFor('/it/trails/lago-di-braies.html').guest).toBe('/it/?wizard=1&next=' + encodeURIComponent('it/trails/lago-di-braies.html'));
    expect(hrefFor('/it/safety-guide.html').guest).toBe('/it/?wizard=1&next=' + encodeURIComponent('it/safety-guide.html'));
    expect(hrefFor('/it/').guest).toBe('/it/?wizard=1');
    expect(hrefFor('/it/index.html').guest).toBe('/it/?wizard=1');
  });

  test('English pages are unchanged', () => {
    expect(hrefFor('/').guest).toBe('/?wizard=1');
    expect(hrefFor('/trails/lago-di-braies.html').guest).toBe('/?wizard=1&next=' + encodeURIComponent('trails/lago-di-braies.html'));
    expect(hrefFor('/trail.html', '?id=x&action=save').guest).toBe('/?wizard=1&next=' + encodeURIComponent('trail.html?id=x'));
  });

  test('a member on the Italian home page comes back to it', () => {
    expect(hrefFor('/it/').member).toBe('/account.html?mode=add&next=' + encodeURIComponent('it/index.html'));
  });

  test('the dog questions return to the dog, about and contact pages too', () => {
    expect(read('homepage-search.js')).toContain('/^(?:it\\/)?(?:(?:trail|browse-trails|compare|saved|journal|dog|collections|collection|safety-guide|route-planner|downloads|how-scoring-works|about|contact)\\.html');
  });
});

describe('Phone menu (B8, M6)', () => {
  const nav = read('mobile-nav.js');
  test('Offline maps is in the menu, and the app reaches its You screen', () => {
    expect(nav).toContain("item('mobile.offlineMaps', 'Offline maps', 'downloads.html'");
    expect(nav).toContain("if(inApp) item('appTabs.you', 'You', 'account.html'");
  });
  test('unread notifications show on the menu button and beside Notifications', () => {
    expect(nav).toContain("dot.className = 'nav-menubtn-badge'");
    expect(nav).toContain("tag.className = 'nav-menu-count'");
    expect(read('styles.css')).toContain('.nav-menubtn-badge{');
  });
});

describe('One name per place (M1, M4, M5)', () => {
  const i18n = read('i18n.js');
  test('offline maps are called Offline maps everywhere', () => {
    for(const key of ['mobile.downloads', 'mobile.offlineMaps', 'dog.row.offline', 'saved.tabs.phone', 'footer.downloads', 'footer.offlineMaps', 'downloads.title']){
      expect(i18n).toContain(`'${key}': 'Offline maps',`);
      expect(i18n).toContain(`'${key}': 'Mappe offline',`);
    }
    for(const page of ['index.html', 'saved.html', 'downloads.html', 'account.html', 'journal.html']){
      expect(read(page)).not.toMatch(/Downloaded trails|On this phone</);
    }
    expect(read('downloads.html')).toContain('<title>Offline maps | ORMA</title>');
  });
  test('the account is Account settings, the bell is Notifications', () => {
    expect(i18n).toContain("'dog.row.settings': 'Account settings',");
    expect(i18n).toContain("'page.index.whatsNew': 'Notifications',");
    expect(read('index.html')).toContain('aria-label="Notifications" data-i18n-aria-label="page.index.whatsNew"');
    expect(read('index.html')).not.toMatch(/What[’']s new/);
  });
  test('offline maps save to this device, not this phone', () => {
    expect(i18n).toContain("'downloads.signedOut.before': 'Maps save to this device without an account.',");
  });
});

describe('App: About ORMA lives on You (M7)', () => {
  test('About, Contact, Privacy and Terms are rows on the You screen', () => {
    const you = read('app-you.js');
    for(const href of ['/about.html', '/contact.html', '/privacy.html', '/terms.html']) expect(you).toContain(`['${href}'`);
    expect(you).toContain('body.appendChild(about());');
  });
  test('from You, the menu\'s Notifications and Account settings open the account page', () => {
    expect(read('app-you.js')).toContain("window.addEventListener('hashchange', () => { if(window.location.hash) window.location.reload(); });");
  });
  test('the website footer is not shown under the account page in the app', () => {
    expect(read('app-shell.css')).toContain('html.orma-app body:has(.acct-wrap) .site-footer{display:none !important;}');
  });
});

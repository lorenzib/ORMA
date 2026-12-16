'use strict';

/**
 * The app's Explore and Trails screens (21 Nov review, mock-ups AppExplore
 * and AppTrails): a title bar instead of the website header, one Where button
 * whose sheet holds the page's own Country / Region / Valley pickers, the
 * season's chips on Explore, and List/Map in the Trails title bar. On the
 * website, the homepage guest bar is one strip on phones.
 */
const fs = require('fs');
const path = require('path');
const { collectAppFiles, APP_SCREENS_TAG } = require('./scripts/build-app');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

function run(){
  delete window.__ormaAppScreens;
  document.documentElement.classList.add('orma-app');
  new Function(read('app-screens.js'))();
}
// The phone website has the app's Explore (owner, 16 Dec 2026): the same
// script, on while the phone layout is (body.mhome-active).
function runOnWebsite(){
  delete window.__ormaAppScreens;
  document.documentElement.classList.remove('orma-app');
  new Function(read('app-screens.js'))();
}

function select(id, options, value){
  return `<span class="area-select-shell"><select id="${id}">${options.map(([v, text]) => `<option value="${v}"${v === value ? ' selected' : ''}>${text}</option>`).join('')}</select></span>`;
}

afterEach(() => {
  document.documentElement.classList.remove('orma-app');
  document.body.innerHTML = '';
  document.body.className = '';
  delete window.OrmaSeasonalChips;
  delete window.DoloPawsDiscoveryState;
  try { window.localStorage.clear(); } catch(error){ /* jsdom */ }
});

describe('the app Explore screen', () => {
  function explore(){
    document.body.innerHTML = '<nav class="topnav"></nav><div id="returningCustomerHomepage"><div class="li-toolbar" id="liToolbar">'
      + '<div class="li-area-pickers" id="liAreaPickers">'
      + select('liCountrySelect', [['all', 'All countries'], ['italy', 'Italy (530)']], 'italy')
      + select('liRegionSelect', [['all', 'All regions'], ['dolomites', 'Dolomites (407)']], 'dolomites')
      + select('liValleySelect', [['all', 'All valleys (407)'], ['gardena', 'Val Gardena (30)']], 'all')
      + '</div></div></div>';
    window.OrmaSeasonalChips = {
      chipsFor: () => ({ id:'winter', label:'This winter', chips:[
        { theme:'winter-walks', text:'Winter walks' },
        { query:'Alpe di Siusi', text:'Alpe di Siusi' },
      ] }),
    };
    window.DoloPawsDiscoveryState = {
      browseHref: state => 'browse-trails.html?' + new URLSearchParams(state).toString(),
    };
    run();
  }

  test('no title bar of its own: the website header shows, as on every app screen', () => {
    explore();
    expect(document.body.classList.contains('app-explore-hub')).toBe(true);
    expect(document.querySelector('.app-titlebar')).toBeNull();
    expect(document.querySelector('.app-dog-pill')).toBeNull();
  });

  test("one search: the page's search takes the header pill's place (owner, 6 Dec)", async () => {
    document.body.innerHTML = '<nav class="topnav"><a class="brand"></a><form class="topbar-search"><input></form></nav>'
      + '<div id="returningCustomerHomepage"><div class="li-toolbar" id="liToolbar">'
      + '<div class="li-search"><input type="search" placeholder="Search walks or places"><div class="li-search-suggest" hidden></div></div>'
      + '</div></div>';
    run();
    const nav = document.querySelector('.topnav');
    expect(nav.querySelector('.topbar-search')).toBeNull();
    expect(nav.querySelector(':scope > .li-search.app-header-search')).not.toBeNull();
    expect(document.getElementById('liToolbar').querySelector('.li-search')).toBeNull();
    expect(document.body.classList.contains('app-search-in-header')).toBe(true);
    expect(nav.querySelector('.li-search input').placeholder).toBe('Search trails');
  });

  test('the header pill added later is still swapped for the page search', async () => {
    document.body.innerHTML = '<nav class="topnav"></nav><div id="returningCustomerHomepage"><div class="li-toolbar" id="liToolbar">'
      + '<div class="li-search"><input type="search"></div></div></div>';
    run();
    const pill = document.createElement('form');
    pill.className = 'topbar-search';
    document.querySelector('.topnav').appendChild(pill);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(document.querySelector('.topnav .topbar-search')).toBeNull();
    expect(document.querySelector('.topnav > .li-search')).not.toBeNull();
  });

  test('one Where button shows the most specific place, without the count', () => {
    explore();
    const where = document.querySelector('#liToolbar .app-where');
    expect(where.querySelector('.app-where-v').textContent).toBe('Dolomites');
    const valley = document.getElementById('liValleySelect');
    valley.value = 'gardena';
    valley.dispatchEvent(new Event('change', { bubbles:true }));
    expect(where.querySelector('.app-where-v').textContent).toBe('Val Gardena');
  });

  test('the pickers move into a sheet that Where opens and Done closes', () => {
    explore();
    const sheet = document.getElementById('appWhereSheet');
    expect(sheet.contains(document.getElementById('liAreaPickers'))).toBe(true);
    expect(sheet.hidden).toBe(true);
    document.querySelector('.app-where').click();
    expect(sheet.hidden).toBe(false);
    expect(document.querySelector('.app-where').getAttribute('aria-expanded')).toBe('true');
    sheet.querySelector('.app-sheet-done').click();
    expect(sheet.hidden).toBe(true);
  });

  test("the season's chips open Trails with the theme or the search", () => {
    explore();
    const row = document.querySelector('.app-where-row .app-season');
    expect(row.querySelector('.app-season-label').textContent).toBe('This winter');
    const links = [...row.querySelectorAll('a.app-season-chip')].map(a => a.getAttribute('href'));
    expect(links).toEqual(['browse-trails.html?theme=winter-walks', 'browse-trails.html?search=Alpe+di+Siusi']);
  });
});

describe('first paint (7 Dec): no website flash before the app scripts run', () => {
  const css = read('app-shell.css');
  test('Explore hides the homepage bar, greeting, footer and page search from the start', () => {
    for(const part of ['.li-top', '.li-greetbar', '.site-footer', '#liToolbar .li-search']){
      expect(css).toContain(`html.orma-app body:has(#returningCustomerHomepage) ${part}`);
    }
  });
  test('Saved and You opened plainly hide the website page under their own screens', () => {
    expect(css).toContain('html.app-plain body:has(#savedTrailsPane) .wrap');
    expect(css).toContain('html.app-plain body:has(.acct-wrap) .acct-wrap');
  });
  test('the header keeps the pill space and hides Log in until mobile-nav.js has drawn it', () => {
    expect(css).toContain('html.orma-app body:not(.has-site-tabbar) > .topnav .links{visibility:hidden;}');
    expect(css).toMatch(/body:not\(\.has-site-tabbar\) > \.topnav > \.brand::after\{[^}]*width:180px;height:36px;/);
  });
});

describe('the website footer in the app', () => {
  test('is hidden on every page except Settings (owner, 7 Dec)', () => {
    expect(read('app-shell.css')).toContain('html.orma-app body:not(:has(.acct-wrap)) .site-footer{display:none !important;}');
  });
});

describe('the app Trails screen', () => {
  test('is the website page itself: nothing is moved or restyled', () => {
    document.body.innerHTML = '<nav class="topnav"></nav>'
      + '<div class="browse-tools" id="browseTools"><div class="browse-area-controls" id="browseAreaControls"></div></div>'
      + '<div class="browse-view-toggle"><button data-browse-view="list">List</button></div>';
    run();
    expect(document.body.classList.contains('app-trails-hub')).toBe(false);
    expect(document.querySelector('.app-titlebar')).toBeNull();
    expect(document.querySelector('.app-where')).toBeNull();
  });
});

describe('wiring and styles', () => {
  const css = read('app-shell.css');

  test('ships in the app, and on the website home page for phones (16 Dec 2026)', () => {
    expect(APP_SCREENS_TAG).toBe('<script src="/app-screens.js" defer></script>');
    expect(collectAppFiles().files.has('app-screens.js')).toBe(true);
    expect(read('scripts/build-app.js')).toContain("${r === 'index.html' || r === 'browse-trails.html' ? `${APP_SCREENS_TAG}\\n` : ''}");
    expect(read('index.html')).toContain('<script src="app-screens.js?v=');
    expect(read('browse-trails.html')).not.toContain('app-screens.js');
    expect(read('_config.yml')).not.toContain('  - app-screens.js');
  });

  test('on the website it waits for the phone layout and a wider screen puts everything back', () => {
    document.body.innerHTML = '<nav class="topnav"><form class="topbar-search"></form></nav><div id="returningCustomerHomepage"><div class="li-toolbar" id="liToolbar">'
      + '<div id="menu"><div class="li-area-pickers" id="liAreaPickers">' + select('liCountrySelect', [['all', 'All countries']], 'all') + '</div></div>'
      + '<div class="li-search"><input placeholder="Search walks or places" data-i18n-ph="hp.search.ph"></div><div id="after"></div></div></div>';
    const changed = () => window.dispatchEvent(new window.CustomEvent('dolopaws-mobile-layout-change'));
    const search = document.querySelector('.li-search');
    const pickers = document.getElementById('liAreaPickers');
    runOnWebsite();
    document.dispatchEvent(new window.Event('DOMContentLoaded'));
    // A computer: nothing moves.
    expect(document.body.classList.contains('app-explore-hub')).toBe(false);
    expect(search.parentElement.id).toBe('liToolbar');
    expect(pickers.parentElement.id).toBe('menu');

    document.body.classList.add('mhome-active');
    changed();
    expect(document.body.classList.contains('app-explore-hub')).toBe(true);
    expect(document.body.classList.contains('app-search-in-header')).toBe(true);
    expect(search.parentElement.className).toBe('topnav');
    expect(search.querySelector('input').placeholder).toBe('Search trails');
    expect(search.querySelector('input').dataset.i18nPh).toBe('topbar.search.ph');
    expect(document.querySelector('.topnav > .topbar-search')).toBeNull();
    expect(pickers.closest('.app-sheet')).not.toBeNull();
    expect(document.querySelector('#menu > .app-where-row .app-where')).not.toBeNull();

    document.body.classList.remove('mhome-active');
    changed();
    expect(document.body.classList.contains('app-explore-hub')).toBe(false);
    expect(document.body.classList.contains('app-search-in-header')).toBe(false);
    expect(search.parentElement.id).toBe('liToolbar');
    expect(search.nextElementSibling.id).toBe('after');
    expect(search.classList.contains('app-header-search')).toBe(false);
    expect(search.querySelector('input').placeholder).toBe('Search walks or places');
    expect(search.querySelector('input').dataset.i18nPh).toBe('hp.search.ph');
    expect(document.querySelector('.topnav > .topbar-search')).not.toBeNull();
    expect(pickers.parentElement.id).toBe('menu');
    expect(document.querySelector('.app-where-row').hidden).toBe(true);

    // A phone again: one Where row, the pickers back in its sheet.
    document.body.classList.add('mhome-active');
    changed();
    expect(document.querySelectorAll('.app-where-row')).toHaveLength(1);
    expect(document.querySelector('.app-where-row').hidden).toBe(false);
    expect(pickers.closest('.app-sheet')).not.toBeNull();
    expect(search.parentElement.className).toBe('topnav');
  });

  test('the website header shows on every app screen (owner, 6 Dec)', () => {
    expect(css).not.toMatch(/-hub \.topnav/);
    expect(css).not.toContain('app-trails-hub');
    expect(css).not.toContain('.app-titlebar');
  });

  test('the tab bar and title bars have Italian labels', () => {
    const i18n = read('i18n.js');
    expect(i18n).toContain("'appTabs.explore': 'Esplora',");
    expect(i18n).toContain("'appTabs.mediumDog': 'Taglia media',");
    expect(read('i18n-phrases-it.js')).toContain('"Where": "Dove",');
  });

  test('on the website, the phone guest bar is one 56 px strip with one sentence', () => {
    const editorial = read('homepage-editorial.css');
    expect(editorial).toContain('.hp-guestbar--homepage{min-height:56px;padding:6px 18px;}');
    expect(editorial).toContain('.hp-guestbar--homepage .hp-guestbar-kicker{display:none;}');
    expect(read('index.html')).toContain('<div class="hp-guestbar hp-guestbar--homepage" data-guest-state="medium">');
    expect(read('homepage-search.js')).toContain("bar.setAttribute('data-guest-state',");
  });
});

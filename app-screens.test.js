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
  // The green bar (logo, search, dog) comes from app-tabbar.js, which every
  // app page loads before this script.
  delete window.__ormaAppTabbar;
  delete window.OrmaAppBar;
  new Function(read('app-tabbar.js'))();
  delete window.__ormaAppScreens;
  new Function(read('app-screens.js'))();
}

function select(id, options, value){
  return `<span class="area-select-shell"><select id="${id}">${options.map(([v, text]) => `<option value="${v}"${v === value ? ' selected' : ''}>${text}</option>`).join('')}</select></span>`;
}

afterEach(() => {
  document.body.innerHTML = '';
  document.body.className = '';
  delete window.OrmaSeasonalChips;
  delete window.DoloPawsDiscoveryState;
  try { window.localStorage.clear(); } catch(error){ /* jsdom */ }
});

describe('the app Explore screen', () => {
  function explore(){
    document.body.innerHTML = '<nav class="topnav"></nav><div id="returningCustomerHomepage"><div class="li-toolbar" id="liToolbar">'
      + '<div class="li-search"><input id="liSearch" type="search"></div>'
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

  test('the bar is the logo, the search and a round dog button, as on the website (6 Dec)', () => {
    explore();
    expect(document.body.classList.contains('app-explore-hub')).toBe(true);
    const bar = document.querySelector('.app-titlebar');
    expect(bar.classList.contains('app-titlebar-brand')).toBe(true);
    expect(bar.firstElementChild.matches('img.app-titlebar-logo')).toBe(true);
    expect(bar.querySelector('h1').textContent).toBe('Explore');
    expect(bar.querySelector('.app-bar-search')).toBeNull();
    expect(bar.querySelector('.li-search #liSearch').placeholder).toBe('Search trails');
    expect(document.getElementById('liToolbar').querySelector('.li-search')).toBeNull();
    const dog = bar.querySelector('.app-dog-btn');
    expect(dog.textContent).toBe('');
    expect(dog.querySelector('svg.orma-dog-avatar')).not.toBeNull();
    expect(dog.getAttribute('aria-label')).toBe('Scores use a medium dog');
    expect(bar.textContent).not.toContain('Medium dog');
  });

  test('the dog added on the welcome screen shows as its initial', () => {
    window.localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify({ name:'Biscuit' }));
    explore();
    const dog = document.querySelector('.app-dog-btn');
    expect(dog.textContent).toBe('B');
    expect(dog.getAttribute('aria-label')).toBe('Scores for Biscuit');
  });

  test("the account's dog shows its initials, never its photo (owner, 6 Dec)", () => {
    window.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({ activeDogId:'d1', dogs:[{ id:'d1', name:'Luna Belle', photo:'https://example.com/b.jpg' }] }));
    explore();
    const dog = document.querySelector('.app-dog-btn');
    expect(dog.textContent).toBe('LB');
    expect(dog.style.backgroundImage).toBe('');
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

describe('the app Trails screen', () => {
  test('the Explore bar (logo, search, dog) and Where, Filters and List/Map in one row', () => {
    document.body.innerHTML = '<nav class="topnav"></nav><div class="hp-guestbar" id="browseGuestBar"></div>'
      + '<div class="browse-tools" id="browseTools"><div class="browse-search-group"><input id="browseSearch" type="search"><button type="button" id="browseSearchBtn">Search</button></div>'
      + '<div class="browse-area-controls" id="browseAreaControls">'
      + select('browseCountrySelect', [['all', 'All countries']], 'all')
      + select('browseRegionSelect', [['all', 'All regions']], 'all')
      + select('browseValleySelect', [['all', 'All valleys']], 'all')
      + '</div><div id="browseFiltersWrap"></div></div>'
      + '<div class="browse-view-toggle"><button data-browse-view="list">List</button><button data-browse-view="map">Map</button></div>';
    run();
    expect(document.body.classList.contains('app-trails-hub')).toBe(true);
    const bar = document.querySelector('.app-titlebar');
    expect(bar.querySelector('h1').textContent).toBe('Trails');
    expect(bar.firstElementChild.matches('img.app-titlebar-logo')).toBe(true);
    expect(bar.querySelector('.browse-search-group #browseSearch').placeholder).toBe('Search trails');
    expect(bar.querySelector('.app-dog-btn')).not.toBeNull();
    const tools = document.getElementById('browseTools');
    expect(tools.firstElementChild.classList.contains('app-where')).toBe(true);
    expect(tools.lastElementChild.classList.contains('browse-view-toggle')).toBe(true);
    let ran = 0;
    document.getElementById('browseSearchBtn').addEventListener('click', () => { ran += 1; });
    document.getElementById('browseSearch').dispatchEvent(new KeyboardEvent('keydown', { key:'Enter', bubbles:true }));
    expect(ran).toBe(1);
    expect(document.querySelector('.app-where-v').textContent).toBe('All areas');
    expect(document.getElementById('appWhereSheet').contains(document.getElementById('browseAreaControls'))).toBe(true);
  });
});

describe('wiring and styles', () => {
  const css = read('app-shell.css');

  test('ships in the app on Explore and Trails only, never on the website', () => {
    expect(APP_SCREENS_TAG).toBe('<script src="/app-screens.js" defer></script>');
    expect(collectAppFiles().files.has('app-screens.js')).toBe(true);
    expect(read('scripts/build-app.js')).toContain("${r === 'index.html' || r === 'browse-trails.html' ? `${APP_SCREENS_TAG}\\n` : ''}");
    expect(read('index.html')).not.toContain('app-screens.js');
    expect(read('browse-trails.html')).not.toContain('app-screens.js');
    expect(read('_config.yml')).toContain('  - app-screens.js');
  });

  test('the website header and banners are hidden on both screens in the app', () => {
    expect(css).toContain('html.orma-app body.app-explore-hub .topnav,');
    expect(css).toContain('html.orma-app body.app-trails-hub #browseGuestBar,');
    expect(css).toContain('html.orma-app body.app-trails-hub .browse-compare-note,');
  });

  test('Explore keeps the map under the title bar and the toolbar', () => {
    expect(css).toContain('html.orma-app body.app-explore-hub.mhome-active .li-toolbar{top:var(--app-titlebar);}');
    expect(css).toContain('html.orma-app body.app-explore-hub.mhome-active .li-map{top:calc(var(--mhome-top,62px) + var(--app-titlebar));}');
  });

  test('Trails cards are short: a 96 px photo beside the name', () => {
    expect(css).toContain('html.orma-app body.app-trails-hub .tcard{display:grid;grid-template-columns:96px minmax(0,1fr);');
    expect(css).toContain('html.orma-app body.app-trails-hub .tcard__foot{display:none;}');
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

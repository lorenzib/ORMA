'use strict';

const fs = require('fs');
const path = require('path');
const { collectAppFiles, APP_EXPLORE_TAG } = require('./scripts/build-app');

const root = __dirname;
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
  // The homepage map's base and layers live in explore-map.js, shared with the Trails page.
  + (file === 'script.js' ? '\n' + fs.readFileSync(path.join(root, 'explore-map.js'), 'utf8') : '');

describe('the app Explore map', () => {
  const source = read('app-explore.js');
  function run(){
    delete window.__ormaAppExplore;
    document.documentElement.classList.add('orma-app');
    new Function(source)();
  }
  afterEach(() => {
    document.documentElement.classList.remove('orma-app');
    document.body.className = '';
  });

  function mapWithControlsAddedLate(){
    document.body.innerHTML = '<div id="trailMap"></div>';
    run();
    const map = document.getElementById('trailMap');
    const layers = document.createElement('button');
    layers.className = 'map-btn';
    layers.setAttribute('aria-expanded', 'false');
    // script.js's own toggle, which flips aria-expanded.
    layers.addEventListener('click', () => {
      layers.setAttribute('aria-expanded', String(layers.getAttribute('aria-expanded') !== 'true'));
    });
    const panel = document.createElement('div');
    panel.className = 'map-panel';
    map.append(layers, panel);
    const styles = document.createElement('div');
    styles.className = 'td-layer-switch td-layer-switch--home';
    styles.innerHTML = '<button data-maplayer="map">Map</button><button data-maplayer="satellite">Satellite</button><button data-map3d>3D</button>';
    map.appendChild(styles);
    return { map, layers, panel, styles };
  }

  test('Layers and a Terrain button sit side by side, even when the map adds its controls late', async () => {
    const { map, layers, panel, styles } = mapWithControlsAddedLate();
    await Promise.resolve();
    const tools = map.querySelector(':scope > .app-map-tools');
    expect(tools).not.toBeNull();
    const [first, terrain] = tools.children;
    expect(first).toBe(layers);
    expect(terrain.textContent).toBe('Terrain');
    // The Layers panel and the style switch stay where script.js put them.
    expect(panel.parentElement).toBe(map);
    expect(styles.parentElement).toBe(map);
    expect(styles.classList.contains('app-terrain-panel')).toBe(true);
  });

  test('Terrain opens Map, Satellite and 3D, and only one panel is open at a time', async () => {
    const { map, layers, styles } = mapWithControlsAddedLate();
    await Promise.resolve();
    const terrain = map.querySelector('.app-terrain-btn');
    terrain.click();
    expect(styles.classList.contains('is-open')).toBe(true);
    expect(terrain.getAttribute('aria-expanded')).toBe('true');
    layers.click();
    expect(layers.getAttribute('aria-expanded')).toBe('true');
    expect(styles.classList.contains('is-open')).toBe(false);
    terrain.click();
    expect(layers.getAttribute('aria-expanded')).toBe('false');
    expect(styles.classList.contains('is-open')).toBe(true);
    // Choosing a style closes the panel.
    styles.querySelector('[data-maplayer="satellite"]').click();
    expect(styles.classList.contains('is-open')).toBe(false);
  });

  // The phone website has the app's Explore (owner, 16 Dec 2026).
  function websiteMap(){
    delete window.__ormaAppExplore;
    document.body.innerHTML = '<div id="trailMap"><button class="map-btn" aria-expanded="false">Layers</button>'
      + '<div class="td-layer-switch td-layer-switch--home"><button data-maplayer="map">Map</button></div></div>';
    new Function(source)();
    return document.getElementById('trailMap');
  }
  const layoutChanged = () => window.dispatchEvent(new window.CustomEvent('dolopaws-mobile-layout-change'));

  test('on the website nothing moves on a computer', () => {
    const map = websiteMap();
    layoutChanged();
    expect(map.querySelector('.app-map-tools')).toBeNull();
    expect(map.querySelector('.td-layer-switch').classList.contains('app-terrain-panel')).toBe(false);
  });

  test('on the phone website Layers and Terrain group as in the app, and a wider screen undoes it', () => {
    const map = websiteMap();
    const layers = map.querySelector('.map-btn');
    const styles = map.querySelector('.td-layer-switch');
    document.body.classList.add('mhome-active');
    layoutChanged();
    const tools = map.querySelector(':scope > .app-map-tools');
    expect(tools).not.toBeNull();
    expect(tools.firstElementChild).toBe(layers);
    expect(styles.classList.contains('app-terrain-panel')).toBe(true);
    tools.querySelector('.app-terrain-btn').click();
    expect(styles.classList.contains('is-open')).toBe(true);

    document.body.classList.remove('mhome-active');
    layoutChanged();
    expect(map.querySelector('.app-map-tools')).toBeNull();
    expect(layers.parentElement).toBe(map);
    expect(styles.classList.contains('app-terrain-panel')).toBe(false);
    expect(styles.classList.contains('is-open')).toBe(false);

    // Back to a phone: one set of buttons, one Terrain.
    document.body.classList.add('mhome-active');
    layoutChanged();
    expect(map.querySelectorAll('.app-map-tools')).toHaveLength(1);
    expect(map.querySelectorAll('.app-terrain-btn')).toHaveLength(1);
  });

  test('ships in the app and on the website home page, and Draw a route leaves the map', () => {
    expect(APP_EXPLORE_TAG).toBe('<script src="/app-explore.js" defer></script>');
    expect(collectAppFiles().files.has('app-explore.js')).toBe(true);
    expect(read('scripts/build-app.js')).toContain("${r === 'index.html' ? `${APP_EXPLORE_TAG}\\n` : ''}");
    // The website publishes it and its home page loads it (16 Dec 2026).
    expect(read('_config.yml')).not.toMatch(/^\s+- app-explore\.js$/m);
    expect(read('index.html')).toContain('<script src="app-explore.js?v=');
    const shell = read('app-shell.css');
    expect(shell).toContain('html.orma-app #homeMapDrawBtn{display:none !important;}');
    // Layers leaves the trail list in place, and "Back to <area>" is gone.
    expect(shell).toContain('html.orma-app body.mhome-active .li-map.map-layers-open{z-index:1;}');
    expect(shell).toContain('html.orma-app #liSearchThisArea{display:none !important;}');
  });
});

describe('the app Explore filters ask three questions', () => {
  const script = read('script.js');
  const body = script.slice(script.indexOf('function renderLiAppFilterQuestions'), script.indexOf('function renderLiControls'));

  test('the app and the phone website take the three-question branch; a computer keeps its chips', () => {
    expect(script).toMatch(/if\(liAppExplore\(\)\)\{\s*renderLiAppFilterQuestions\(\);\s*\} else \{/);
    const fn = script.slice(script.indexOf('function liAppExplore'), script.indexOf('// The iPhone app asks three questions'));
    expect(fn).toContain("if(document.documentElement.classList.contains('orma-app')) return true;");
    expect(fn).toContain("window.matchMedia('(max-width:700px)').matches");
  });

  test('how long, trail level and must have use the existing filter values', () => {
    ['How long?', 'Trail level', 'Must have', 'What kind of walk?'].forEach(label => expect(body).toContain(`tx('${label}')`));
    ["v: 'u5'", "v: '5to10'", "v: '10p'", "v: 'soft'", "v: 'mixed'", "v: 'any'"].forEach(value => expect(body).toContain(value));
    // A second tap on the chosen length goes back to any length.
    expect(body).toContain("liFilters.dist = v; }, 'any');");
  });

  test('the filter badge counts only what you chose, not where the map is looking', () => {
    expect(script).toContain("- (liAppExplore() && liViewIsTheFilter() ? 1 : 0);");
  });

  test('every phone gets Map, Satellite and 3D; the phone browser\'s 3D-only switch is gone', () => {
    expect(script).not.toContain('terrainOnly');
    expect(script).toContain("'<button type=\"button\" data-maplayer=\"satellite\" aria-pressed=\"false\">' + emTx('Satellite') + '</button>'");
  });

  test('Satellite does not wait for every tile, which on a busy map never happens', () => {
    const satellite = script.slice(script.indexOf('function ensureSatelliteLayer'), script.indexOf('(function buildLayerSwitch'));
    expect(satellite).not.toContain('map.isStyleLoaded(');
    expect(satellite).toContain('} catch(err){ return false; }');
    expect(script).toContain("map.once('styledata', () => { if(ensureSatelliteLayer()) showBase(base); });");
  });

  test('trail rating and minimum match are hidden, never left switched on', () => {
    expect(body).toContain("['liRiskSeg', 'liMatchSeg'].forEach");
    expect(body).not.toMatch(/liFilters\.(risk|minMatch)\s*=/);
  });
});

describe('Record is also where a route is planned', () => {
  // Owner, 7 Dec 2026: on the website too, either side of Start, the way
  // Strava's record screen loads a route.
  test('Follow a saved walk and Draw a route sit beside Start, only before a walk begins', () => {
    const walk = read('walk.html');
    expect(walk).toContain('<a class="wr-side wr-follow" id="wrFollow" href="saved.html">');
    expect(walk).toContain('<a class="wr-side wr-plan" id="wrPlan" href="route-planner.html">');
    expect(walk).toContain('<span class="wr-beta" data-i18n="page.walk.beta">Beta</span>');
    expect(walk).not.toContain('.wr-plan{display:none;}');
    expect(read('walk-page.js')).toContain("if(els.plan) els.plan.hidden = s !== 'idle';");
    expect(read('walk-page.js')).toContain("if(els.follow) els.follow.hidden = s !== 'idle';");
  });

  test('the planner opens where Explore was looking', () => {
    expect(read('script.js')).toContain("sessionStorage.setItem('orma-explore-map-view', view)");
    expect(read('walk-page.js')).toContain("sessionStorage.getItem('orma-explore-map-view')");
  });

  test('the Record tab is lit on the recorder; the planner lights Saved', () => {
    // The app uses the website's tab bar (owner, 6 Dec). Drawn routes are
    // kept in Saved, so the planner lights Saved (owner, 27 Dec).
    const nav = read('mobile-nav.js');
    expect(nav).toContain("const current = file === 'walk.html' ? 'record'");
    expect(nav).toContain(": file === 'route-planner.html' ? 'saved'");
  });
});

describe('one button and icon set', () => {
  test('the main buttons share the forest primary, 12 px corners and 44 px height', () => {
    const css = read('styles.css');
    expect(css).toContain('--btn-primary:#3D5445;');
    for(const rule of ['.hp-search-btn{', '.dw-btn-primary{', '.flow-btn{']){
      const body = css.slice(css.indexOf(rule), css.indexOf('}', css.indexOf(rule)));
      expect(body).toContain('background:var(--btn-primary)');
      expect(body).toContain('border-radius:var(--btn-radius)');
      expect(body).toContain('min-height:var(--btn-h)');
    }
  });

  test('Low risk has its own icon; the tick means Verified only', () => {
    const icons = read('icon-system.js');
    expect(icons).toContain("'low-risk': { icon: 'shield' }");
    expect(icons).toContain("verified: { icon: 'verified' }");
  });

  test('the app says Log in, and settings is a cog', () => {
    // The app's You screen went on 14 Dec 2026; the menu holds both now.
    const nav = read('mobile-nav.js');
    expect(nav).not.toMatch(/'Sign in/);
    expect(nav).toContain("'Log in'");
  });

  test('no text characters stand in for the Saved heart', () => {
    for(const page of ['index.html', 'browse-trails.html']){
      expect(read(page)).not.toContain('<span class="orma-saved-heart" aria-hidden="true">♥</span>');
    }
  });
});

describe('the app Explore toolbar grid', () => {
  // A toolbar item placed in a grid area the app's template does not name makes
  // the grid invent extra columns, and the headline, search and location note
  // squeeze into a strip about 47px wide (21 Nov 2026, the "areas" row).
  test('names every area the homepage places a toolbar item in', () => {
    const editorial = read('homepage-editorial.css');
    const shell = read('app-shell.css');
    const used = new Set([...editorial.matchAll(/#liToolbar[^{]*\{[^}]*grid-area:([a-z]+)/g)]
      .map(match => match[1]).filter(name => name !== 'auto'));
    // The app hides Record a walk (#liNewWrap): the tab bar's Record replaces it.
    expect(shell).toContain('html.orma-app #liNewWrap{display:none !important;}');
    used.delete('new');
    // The list header joins the toolbar on the computer website only
    // (liTightenTop returns at once in the app; its rule says html:not(.orma-app)).
    expect(editorial).toContain('html:not(.orma-app) #returningCustomerHomepage.li-tight #liToolbar > .li-list-head{');
    expect(read('script.js')).toContain("if(document.documentElement.classList.contains('orma-app')) return;");
    used.delete('listhead');
    // The Where row (app-screens.js) is named by the template that goes with it.
    expect(shell).toMatch(/html\.orma-app body\.app-explore-hub\.mhome-active #returningCustomerHomepage #liToolbar\{\s*grid-template-areas:[^;]*"where where"/);
    used.delete('where');
    // The phone website says the app's templates again (16 Dec 2026), Where included.
    const web = editorial.match(/html:not\(\.orma-app\) body\.mhome-active #returningCustomerHomepage #liToolbar\{[^}]*grid-template-areas:([^;]+);/);
    expect(web).not.toBeNull();
    const webNamed = new Set(web[1].match(/[a-z]+/g));
    for (const name of [...used, 'where']) expect([name, webNamed.has(name)]).toEqual([name, true]);
    const rule = shell.match(/html\.orma-app body\.mhome-active #returningCustomerHomepage #liToolbar\{[^}]*grid-template-areas:([^;]+);/);
    expect(rule).not.toBeNull();
    const named = new Set(rule[1].match(/[a-z]+/g));
    expect(used.size).toBeGreaterThan(3);
    for (const name of used) expect([name, named.has(name)]).toEqual([name, true]);
  });
});

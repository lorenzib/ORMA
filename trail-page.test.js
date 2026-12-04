const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadTrailScript(overrides = {}){
  const context = {
    console,
    setTimeout,
    clearTimeout,
    URLSearchParams,
    Promise,
    module: {},
    exports: {},
    maplibregl: {},
    localStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    },
    navigator: { userAgent: 'jest' },
    location: { search: '' },
    document: {
      readyState: 'loading',
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => ({
        style: {},
        className: '',
        textContent: '',
        innerHTML: '',
        hidden: false,
        appendChild: () => {},
        addEventListener: () => {},
        setAttribute: () => {},
      }),
      addEventListener: () => {},
    },
    t: (key, params) => {
      const translations = {
        'legendTrail.start': '🚩 Start',
        'legendTrail.dir': '➤ Direction of travel',
        'legendTrail.switch': '🔀 Trail switch',
        'legend.hut': 'Mountain hut',
        'legend.food': 'Food stop',
        'legend.water': 'Water source',
        'safety.low': 'Easy',
        'safety.moderate': 'Moderate',
        'safety.caution': 'Caution',
        'trail.route': `Route · ${(params && params.label) || ''}`.trim(),
      };
      return translations[key] || key;
    },
    window: null,
    globalThis: null,
    ...overrides,
  };
  context.window = context;
  context.globalThis = context;
  context.window.location = context.location;
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8'), context);
  return context;
}

describe('trail page map controls', () => {
  test('an unresolved parking request does not hold the trail loading shell open', async () => {
    const context = loadTrailScript({ fetch: () => new Promise(() => {}) });
    const path = Array.from({ length:21 }, (_, index) => [46.5 + index * 0.00001, 11.6]);
    path[path.length - 1] = path[0];

    const result = await Promise.race([
      context.improveLoopStart({ id:'slow-loop', curated:false, path }, { deferOnMiss:true })
        .then(() => 'render-ready'),
      new Promise(resolve => setTimeout(() => resolve('blocked'), 50)),
    ]);

    expect(result).toBe('render-ready');
  });

  test('renders without waiting for authentication-delayed DOMContentLoaded', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    expect(html).toContain("firebase.src = 'firebase-init.js?v=20261107-1'");
    expect(html).toContain("window.addEventListener('load', scheduleTrailFirebase");
    expect(trail).toContain("if(document.querySelector('.td2')){");
    expect(trail).toContain('if(trailInitStarted) return;');
  });

  test('mobile hike controls stay with the complete hero action shelf', () => {
    const ui = fs.readFileSync(path.join(__dirname, 'trail-detail-ui.js'), 'utf8');
    document.body.innerHTML = `
      <main class="td2">
        <div id="desktopActions"><button id="heroStartHike" hidden>Start hike</button></div>
        <div id="trailMapBox"><div id="mobileMapHikeSlot"></div></div>
      </main>`;
    const hero = document.getElementById('heroStartHike');
    const innerHtml = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    let heroWrites = 0;
    Object.defineProperty(hero, 'innerHTML', {
      configurable:true,
      get(){ return innerHtml.get.call(this); },
      set(value){ heroWrites += 1; innerHtml.set.call(this, value); },
    });
    const callbacks = [];
    const OriginalObserver = window.MutationObserver;
    const originalMatchMedia = window.matchMedia;
    const originalSetInterval = window.setInterval;
    window.MutationObserver = class {
      constructor(callback){ callbacks.push(callback); }
      observe(){}
    };
    window.matchMedia = () => ({ matches:true, addEventListener(){} });
    window.setInterval = () => 1;
    try {
      window.eval(ui);
      expect(hero.parentElement.id).toBe('desktopActions');
      expect(heroWrites).toBe(1);
      expect(callbacks.length).toBeGreaterThan(0);
      callbacks[0]([]);
      callbacks[0]([]);
      expect(heroWrites).toBe(1);
    } finally {
      window.MutationObserver = OriginalObserver;
      window.matchMedia = originalMatchMedia;
      window.setInterval = originalSetInterval;
    }
  });

  test('the hero button mirrors a running hike and stays in the page', () => {
    const ui = fs.readFileSync(path.join(__dirname, 'trail-detail-ui.js'), 'utf8');
    document.body.innerHTML = `
      <main class="td2">
        <div id="desktopActions"><button id="heroStartHike" hidden>Start hike</button></div>
        <div id="trailMapBox"><div id="trailDetailMap">
          <button id="mapStartHikeBtn"></button><button id="mapPauseHikeBtn" hidden></button>
        </div><div id="mobileMapHikeSlot"></div></div>
      </main>`;
    const hero = document.getElementById('heroStartHike');
    const box = document.getElementById('trailMapBox');
    const pause = document.getElementById('mapPauseHikeBtn');
    const callbacks = [];
    const OriginalObserver = window.MutationObserver;
    const originalMatchMedia = window.matchMedia;
    const originalSetInterval = window.setInterval;
    window.MutationObserver = class {
      constructor(callback){ callbacks.push(callback); }
      observe(){}
    };
    window.matchMedia = () => ({ matches:true, addEventListener(){} });
    window.setInterval = () => 1;
    try {
      window.eval(ui);
      const sync = () => callbacks[0]([]);
      // Hike mode starts: Pause shows and the map fills the screen. A phone
      // ends the walk from the recording panel, so the button stays put.
      pause.hidden = false;
      box.classList.add('map-fs');
      sync();
      expect(hero.parentElement.id).toBe('desktopActions');
      expect(hero.classList.contains('recording')).toBe(true);
      // It ends: hike mode keeps its status mark for the last message, but
      // Pause hides.
      document.getElementById('trailDetailMap').classList.add('hike-status-visible');
      pause.hidden = true;
      box.classList.remove('map-fs');
      sync();
      expect(hero.classList.contains('recording')).toBe(false);
    } finally {
      window.MutationObserver = OriginalObserver;
      window.matchMedia = originalMatchMedia;
      window.setInterval = originalSetInterval;
    }
  });

  test('while a hike records on a phone, only the map, the calm panel and the hazard button show', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const live = '.td2 .trail-map-box.map-fs:has(.hk-live)';
    const hidden = html.slice(html.indexOf(`${live} :is(`), html.indexOf('{display:none!important;}', html.indexOf(`${live} :is(`)));
    for(const control of ['#detailLayersBtn', '.maplibregl-ctrl-top-right', '#mapExpandBtn', '.td2-elev',
      '.td-layer-switch', '.map-nearest-directions', '#mapPauseHikeBtn']){
      expect(hidden).toContain(control);
    }
    expect(hidden).not.toContain('hazard');
    expect(html).toContain(`${live} #mapHikeDock:not([hidden]){display:block;}`);
    // The detailed status shows only when it says more than the panel.
    expect(html).toContain('.td2 .trail-map-box.map-fs:has(.hk-live.hk-routine) #mapHikeStatus{display:none!important;}');
    const hikeMode = fs.readFileSync(path.join(__dirname, 'hike-mode.js'), 'utf8');
    expect(hikeMode).toContain("setRoutine(!reliabilityNote && !offline && !lead && !(decision && decision.ahead < 0.5));");
    expect(hikeMode).toContain("<small>/km</small>");
  });

  test('uses the main-map Layers pattern and removes the redundant map key', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    document.body.innerHTML = html;
    expect(document.querySelector('.map-key--bar')).toBeNull();
    expect(document.getElementById('detailLayersBtn')).not.toBeNull();
    const panel = document.getElementById('detailLayersPanel');
    expect(panel).not.toBeNull();
    // Every POI group that is hidden by default has its own chip: things
    // that used to be visible must be reachable, not merely gone.
    expect([...panel.querySelectorAll('button')].map(button => button.id)).toEqual([
      'routesToggle', 'fountainsToggle', 'hutsToggle', 'foodToggle',
      'placesToggle', 'liftsToggle', 'contoursToggle', 'nearbyToggle',
    ]);
    expect(document.getElementById('fountainsToggle').getAttribute('aria-pressed')).toBe('true');
    expect(document.getElementById('hutsToggle').getAttribute('aria-pressed')).toBe('true');
    // No veterinary chip: the OSM coverage behind it was too thin to show
    // someone deciding where to walk a dog, and an empty map read as "no vet
    // nearby" rather than "nobody has mapped one". Removed 2026-10-15.
    expect(document.getElementById('veterinaryToggle')).toBeNull();
    expect(document.getElementById('foodToggle').getAttribute('aria-pressed')).toBe('false');
    expect(document.getElementById('placesToggle').getAttribute('aria-pressed')).toBe('false');
    expect(document.getElementById('routePointToggle')).toBeNull();
    expect(html).not.toContain('Route to a mapped point');
  });

  test('marked routes and relief are on by default, opt-out via the toggle', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    const home = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    document.body.innerHTML = html;
    const toggle = document.getElementById('routesToggle');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.className).toContain('on');
    // The hiking network starts visible on both interactive maps (our own
    // routes via the shared map-style.js helper, Waymarked as the fallback),
    // and both carry the always-on hillshade. The chip hides whichever is drawn.
    expect(trail).toContain('ORMAMapStyle.addHikingRoutes(map');
    expect(trail).toContain('window.ORMAMapStyle.setHikingRoutesVisible(map, showing);');
    expect(home).toContain('style.addHikingRoutes(map, {');
    expect(fs.readFileSync(path.join(__dirname, 'map-style.js'), 'utf8'))
      .toContain("visibility: config.visible === false ? 'none' : 'visible'");
    // Both maps now start with the network on. The detail map always did --
    // it is the navigating surface, where trail numbers are the point -- and
    // the homepage joined it on 2026-10-14, its chip being the way off.
    expect(home).toContain('routes: true');
    expect(home).toContain('routes:   window.ORMAMapStyle.HIKING_LAYER_IDS,');
    expect(trail).toContain("id: 'base-hillshade'");
    expect(home).toContain("id: 'base-hillshade'");
  });

  test('contains a dedicated Nearby trails section and no bottom decision banner', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    document.body.innerHTML = html;

    const nearbyWrap = document.getElementById('nearbyTrails');
    expect(nearbyWrap).not.toBeNull();
    expect(nearbyWrap.querySelector('h3').textContent).toMatch(/Similar trails/i);
    expect(document.getElementById('nearbyToggle')).not.toBeNull();

    expect(document.getElementById('decisionBar')).toBeNull();
    expect(html).not.toContain('Gentler nearby');
  });

  test('nearby trail candidates are distance-ranked and exclude the current trail', () => {
    const context = loadTrailScript();
    const current = { id:'current', path:[[46.64, 11.72], [46.65, 11.73]] };
    const nearby = { id:'nearby', path:[[46.66, 11.74], [46.67, 11.75]] };
    const farther = { id:'farther', path:[[46.75, 11.80], [46.76, 11.81]] };
    const outside = { id:'outside', path:[[47.5, 13.0], [47.51, 13.01]] };

    const result = context.nearbyTrailCandidates(current, [outside, farther, current, nearby], 25, 5);

    expect(result.map(item => item.trail.id)).toEqual(['nearby', 'farther']);
    expect(result[0].distanceKm).toBeLessThan(result[1].distanceKm);
    expect(result[0].mapPoint).toEqual(nearby.path[0]);
    expect(result[0].startPoint).toEqual(nearby.path[0]);
  });

  test('held walks are never offered as a neighbour', () => {
    const context = loadTrailScript();
    const current = { id:'current', path:[[46.64, 11.72], [46.65, 11.73]] };
    const open = { id:'open', distance:6, path:[[46.66, 11.74], [46.67, 11.75]] };
    const withdrawn = { id:'withdrawn', distance:6, withdrawal:{ reason:'no-official-figures' }, path:[[46.66, 11.74], [46.67, 11.75]] };
    const tooLong = { id:'too-long', distance:71.1, path:[[46.66, 11.74], [46.67, 11.75]] };
    const result = context.nearbyTrailCandidates(current, [withdrawn, tooLong, open], 25, 5);
    expect(result.map(item => item.trail.id)).toEqual(['open']);
  });

  test('Similar means the same valley, a length within half again, and a close climb', () => {
    const context = loadTrailScript();
    const here = { valley:'Val di Fassa', distance:6, elevation:300 };
    expect(context.isSimilarWalk(here, { valley:'Val di Fassa', distance:8, elevation:420 })).toBe(true);
    expect(context.isSimilarWalk(here, { valley:'Val di Fassa', distance:9.5, elevation:300 })).toBe(false);
    expect(context.isSimilarWalk(here, { valley:'Val di Fassa', distance:6, elevation:700 })).toBe(false);
    expect(context.isSimilarWalk(here, { valley:'Val Gardena', distance:6, elevation:300 })).toBe(false);
    expect(context.isSimilarWalk({ area:'Alpe di Siusi', distance:5, elevation:100 },
      { area:'Alpe di Siusi', distance:4, elevation:200 })).toBe(true);
    expect(context.isSimilarWalk({ distance:6, elevation:300 }, { distance:6, elevation:300 })).toBe(false);
  });

  // Six neighbours in a row going east, every one closer than the next.
  function neighbourhood(){
    const at = (id, lon, extra) => ({ id, valley:'Val di Fassa', distance:6, elevation:300,
      path:[[46.4, lon], [46.401, lon + 0.001]], ...extra });
    const current = at('here', 11.70);
    const others = [
      at('n1', 11.71, { distance:15 }),
      at('n2', 11.72, { elevation:900 }),
      at('n3', 11.73, { valley:'Val Gardena' }),
      at('n4', 11.74, { distance:2 }),
      at('n5', 11.75, { distance:14 }),
      at('n6', 11.76),
      at('n7', 11.77, { distance:7 }),
    ];
    return { current, others };
  }

  test('the Similar list can reach past the five nearest, and the map pins every walk either list shows', () => {
    const context = loadTrailScript();
    const { current, others } = neighbourhood();
    const sets = context.nearbyWalkSets(current, [current, ...others]);
    expect(sets.all.map(item => item.trail.id)).toEqual(['n1', 'n2', 'n3', 'n4', 'n5']);
    expect(sets.similar.map(item => item.trail.id)).toEqual(['n6', 'n7']);
    expect(sets.pinned.map(item => item.trail.id)).toEqual(['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7']);
    expect(fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8'))
      .toContain("const nearbyTrails = nearbyWalkSets(t, typeof trails !== 'undefined' ? trails : []).pinned;");
  });

  test('the nearby list switches between all walks and similar ones, and offers Similar only when it changes the list', () => {
    document.body.innerHTML = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const { current, others } = neighbourhood();
    const context = loadTrailScript({ document, trails:[current, ...others] });
    // Loading the script swaps in the page's loading shell: put the page back.
    document.body.innerHTML = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const filter = document.getElementById('nearbyWalksFilter');
    const names = () => Array.from(document.querySelectorAll('#nearbyWalksList [data-nearby-show]'))
      .map(button => button.getAttribute('data-nearby-show'));

    context.renderNearbyWalkList(current);
    expect(filter.hidden).toBe(false);
    expect(names()).toEqual(['n1', 'n2', 'n3', 'n4', 'n5']);
    expect(document.getElementById('nearbyWalksNote').hidden).toBe(true);

    context._dolopawsNearbyView = 'similar';
    context.renderNearbyWalkList(current);
    expect(names()).toEqual(['n6', 'n7']);
    expect(document.getElementById('nearbyWalksNote').hidden).toBe(false);
    expect(filter.querySelector('[data-nearby-view="similar"]').getAttribute('aria-pressed')).toBe('true');
    expect(filter.querySelector('[data-nearby-view="all"]').getAttribute('aria-pressed')).toBe('false');

    // Nothing similar nearby: no filter, and back to every walk.
    context.trails = [current, ...others.filter(o => o.id !== 'n6' && o.id !== 'n7')];
    context.renderNearbyWalkList(current);
    expect(filter.hidden).toBe(true);
    expect(names()).toEqual(['n1', 'n2', 'n3', 'n4', 'n5']);
  });

  test('nearby walks show on the map from the start and are listed under it', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    document.body.innerHTML = html;
    const list = document.getElementById('nearbyWalks');
    expect(list).not.toBeNull();
    expect(list.hidden).toBe(true);
    expect(list.closest('.td2-map-stack')).not.toBeNull();
    expect(document.getElementById('nearbyWalksList')).not.toBeNull();
    // Start pins and their names are visible without opening Layers.
    expect(trail).toMatch(/id: 'nearby-trail-points-circle',[\s\S]*?layout: \{ visibility: 'visible' \}/);
    expect(trail).toMatch(/id: 'nearby-trail-points-label',[\s\S]*?visibility: 'visible',/);
    expect(trail).toContain("geometry: { type: 'Point', coordinates: [item.startPoint[1], item.startPoint[0]] },");
    // The card carries the match and a way to the walk's page.
    expect(trail).toContain('nearbyMatchText(match)');
    expect(trail).toContain("tx('Open this trail')");
    expect(trail).toContain('window._dolopawsNearbySubject = effectiveOverrides(profile, null);');
  });

  test('match, safety, risk, and live conditions each have one clear owner', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const blueprint = fs.readFileSync(path.join(__dirname, 'trail-blueprint.js'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    document.body.innerHTML = html;

    expect(document.getElementById('tdRiskLine')).not.toBeNull();
    expect(document.querySelectorAll('#sideForecast')).toHaveLength(1);
    expect(document.getElementById('sideConditions')).toBeNull();
    expect(document.getElementById('matchAdvice')).toBeNull();
    expect(document.querySelector('.td-safety-intro')).toBeNull();

    expect(blueprint).toContain("['route', tx('Route effort')");
    expect(blueprint).toContain('trust.heatAssessment(t, conditions)');
    expect(blueprint).toContain('if (!item || item.ok) return;');
    expect(blueprint).toContain("box.innerHTML = rows.map(rowMarkup).join('');");
    expect(blueprint).not.toContain('more consideration');
    expect(blueprint).not.toContain('rows.slice(0, 3)');
    expect((blueprint.match(/api\.open-meteo\.com/g) || [])).toHaveLength(1);
    expect(trail).not.toContain('api.open-meteo.com');
  });

  test('the description card has the same section-label treatment as other trail cards', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    document.body.innerHTML = html;

    const about = document.querySelector('.td2-about');
    expect(about).not.toBeNull();
    expect(about.querySelector('.td2-kick').textContent.trim()).toBe('About this trail');
    expect(about.querySelector('#matchDescription')).not.toBeNull();
    const legacyTags = about.querySelector('#trailTags');
    expect(legacyTags).not.toBeNull();
    expect(legacyTags.hidden).toBe(true);
    expect(legacyTags.getAttribute('aria-hidden')).toBe('true');
  });

  test('map-rendering scripts rotate their cache keys with the detail markup', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const bundle = fs.readFileSync(path.join(__dirname, 'trail-app.bundle.js'), 'utf8');

    expect(html).toContain('i18n.js?v=20261204-2');
    expect(html).toContain('trail-app.bundle.js?v=20261204-3');
    expect(html).toContain('trail-mobile.css?v=20261201-1');
    [
      'trail-photo-provenance.js', 'trail-weather-window.js', 'hike-mode.js',
      'detail-pois.js', 'trail-access-directions.js', 'footpath-router.js',
      'trail.js', 'trail-reports.js', 'trail-blueprint.js',
      'trail-recommendation.js', 'offline-packages.js', 'trail-detail-ui.js',
      'trail-mobile.js',
    ].forEach(source => expect(bundle).toContain(`// ---- ${source} ----`));
  });

  test('mobile offline actions remain boxed and no app-style tab bar is injected', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const mobile = fs.readFileSync(path.join(__dirname, 'trail-mobile.js'), 'utf8');
    const mobileCss = fs.readFileSync(path.join(__dirname, 'trail-mobile.css'), 'utf8');

    // The offline map lives in More at every width (21 Nov review).
    expect(html).toContain('id="offlineOpenBtn" class="offline-package-open td2-btn-g td2-more-item"');
    expect(html).toContain('id="offlineRemoveBtn" class="td2-btn-g td2-more-item" data-i18n="offlinePanel.action.remove"');
    expect(mobile).not.toContain('placeDownloadAction');
    expect(mobileCss).toContain('.td2-hero-in{padding:12px 16px 20px;}');
    expect(html).toContain('.td2-btn-g:disabled{cursor:not-allowed;opacity:.68;}');
    expect(mobile).not.toContain('mtrailTabs');
    expect(mobileCss).not.toContain('.mtrail-tabs');
  });

  test('has a visible provenance slot and loads photo provenance before photo renderers', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const bundle = fs.readFileSync(path.join(__dirname, 'trail-app.bundle.js'), 'utf8');
    document.body.innerHTML = html;

    // The credit is a caption under the photo, not a round "C" to open.
    expect(document.getElementById('tdHeroCredit').tagName).toBe('P');
    expect(document.querySelector('#tdHeroCredit > summary')).toBeNull();
    expect(document.getElementById('tdHeroCreditText')).not.toBeNull();
    expect(bundle.indexOf('// ---- trail-photo-provenance.js ----')).toBeLessThan(bundle.indexOf('// ---- trail-reports.js ----'));
    expect(bundle.indexOf('// ---- trail-photo-provenance.js ----')).toBeLessThan(bundle.indexOf('// ---- trail.js ----'));
  });

  test('loads the route-aware weather window before the trail blueprint', () => {
    const bundle = fs.readFileSync(path.join(__dirname, 'trail-app.bundle.js'), 'utf8');
    expect(bundle.indexOf('// ---- trail-weather-window.js ----')).toBeLessThan(bundle.indexOf('// ---- trail-blueprint.js ----'));
  });

  test('keeps trail evidence internal and attributes weather beside its card', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const blueprint = fs.readFileSync(path.join(__dirname, 'trail-blueprint.js'), 'utf8');
    document.body.innerHTML = html;
    expect(document.getElementById('trailEvidence')).toBeNull();
    expect(document.getElementById('trailCoords')).toBeNull();
    expect(document.getElementById('trailSourceLinks')).toBeNull();
    expect(document.getElementById('trailReviewMeta')).not.toBeNull();
    expect(blueprint).not.toContain('sourceLinks');
    expect(blueprint).not.toContain('Trail evidence');
    const weatherSource = document.querySelector('.td2-weather-source');
    expect(weatherSource.getAttribute('href')).toBe('https://open-meteo.com/');
    expect(weatherSource.getAttribute('aria-label')).toBe('Weather data by Open-Meteo');
  });

  test('the map workspace places elevation below the map while dog fit stays alongside it', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    document.body.innerHTML = html;

    const heroWeather = document.querySelector('.td2-hero-weather');
    expect(heroWeather.querySelector('#tdConditions')).not.toBeNull();
    expect(heroWeather.querySelector('#sideForecast').tagName).toBe('DETAILS');

    const workspace = document.querySelector('.td2-workspace');
    const contentColumn = workspace.querySelector('.td2-content-column');
    const sidebarColumn = workspace.querySelector('.td2-sidebar-column');
    const mapStack = contentColumn.querySelector('.td2-map-stack');
    expect(workspace.firstElementChild).toBe(contentColumn);
    expect(workspace.lastElementChild).toBe(sidebarColumn);
    expect(contentColumn.firstElementChild).toBe(mapStack);
    // The wide layout titles the map; the card follows it.
    expect(mapStack.firstElementChild.id).toBe('tpMap');
    expect(mapStack.children[1].classList.contains('td2-mapcard')).toBe(true);
    expect(mapStack.children[2].id).toBe('tdElevationPanel');
    expect(mapStack.lastElementChild.id).toBe('mobileWeatherSlot');
    const elevationToggle = document.querySelector('[aria-controls="tdElevationBody"]');
    const weatherToggle = document.querySelector('[aria-controls="tdWeatherBody"]');
    // Phones open the page with the chart closed (4 Dec audit); it is last but one.
    expect(elevationToggle.getAttribute('aria-expanded')).toBe('false');
    expect(document.getElementById('tdElevationPanel').classList.contains('is-mobile-collapsed')).toBe(true);
    expect(weatherToggle.getAttribute('aria-expanded')).toBe('true');
    expect(elevationToggle.textContent).toContain('Elevation');
    expect(weatherToggle.textContent).toContain('Trail weather');
    expect(html).toContain('.td2-map-stack>.td2-elev[hidden]{display:none!important;}');
    const plan = sidebarColumn.querySelector('.td2-plan-stack');
    const fit = plan.querySelector('.td2-fit-shell');
    // 3 Dec trail page: the score card holds the score and the actions; the
    // dog cautions are a section of the page, first in the story.
    const safety = document.getElementById('td2SafetyCard');
    const guides = safety.querySelector('#trailGuideLinks');
    expect(fit.querySelector('#td2SafetyCard')).toBeNull();
    expect(fit.querySelector('#tdSideActions')).not.toBeNull();
    expect(sidebarColumn.querySelector('#tdSideWeather')).not.toBeNull();
    expect(html).toContain('.td2 .td2-sidebar-column{grid-column:2;grid-row:1 / span 12;position:sticky;top:calc(var(--tp-top) + 16px);');
    expect(html).toContain('.td2 .tp-secmenu{position:sticky;top:var(--tp-top);');
    expect(fit.querySelector('#recommendationDecision')).not.toBeNull();
    expect(guides).not.toBeNull();
    expect(document.getElementById('td2DogCard')).toBeNull();
    expect(html).toContain('.td2-sidebar-column{position:sticky;top:88px;align-self:start;}');
    expect(html).toContain('.td2-plan-stack{position:static;height:auto;');
    expect(html).toContain('.td2-fit-shell{height:auto;min-height:0;overflow:visible;');
    expect(html).toContain('.td2-fit-shell{height:auto;overflow:visible;}');
  });

  test('below-map content follows the requested story and logistics sequence', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    document.body.innerHTML = html;

    const story = document.querySelector('.td2-story');
    const contentColumn = document.querySelector('.td2-content-column');
    const sidebarColumn = document.querySelector('.td2-sidebar-column');
    // What to know for the dog, what the walk is, then what other people
    // said, and the hazards walkers reported.
    expect(Array.from(story.children).map(node => node.id || node.className)).toEqual([
      'td2SafetyCard', 'td2AboutCard', 'td2WhenCard', 'tpPeople', 'td2-logistics'
    ]);
    expect(Array.from(document.getElementById('tpPeople').children).map(node => node.id).filter(Boolean)).toEqual([
      'td2PhotosCard', 'td2ReviewsCard'
    ]);
    // Reviews are rated in ORMA paws, five to tap.
    expect(document.getElementById('tpRatePaws')).not.toBeNull();
    expect(fs.readFileSync(path.join(__dirname, 'trail-reports.js'), 'utf8')).not.toMatch(/out of 5 stars|★/);
    expect(story.parentElement).toBe(contentColumn);
    expect(story.previousElementSibling.classList.contains('td2-map-stack')).toBe(true);
    const logistics = document.querySelector('.td2-logistics');
    expect(Array.from(logistics.children).map(node => node.id)).toEqual([
      'td2Hazards'
    ]);
    expect(logistics.parentElement).toBe(story);
    const gettingThere = document.getElementById('td2ParkingCard');
    const gettingAround = document.getElementById('td2GettingAroundCard');
    expect(gettingThere.hidden).toBe(false);
    expect(gettingThere.querySelector('.td2-kick').textContent.trim()).toBe('Getting there');
    expect(gettingThere.parentElement.id).toBe('td2AboutCard');
    expect(gettingThere.classList.contains('td2-card')).toBe(false);
    expect(gettingAround.querySelector('.td2-kick').textContent.trim()).toBe('Getting around');
    expect(gettingAround.previousElementSibling).toBe(gettingThere);
    expect(gettingThere.previousElementSibling.id).toBe('tpRoute');
    expect(gettingThere.querySelector('#td2MapsLink').nextElementSibling.id).toBe('td2MapsStatus');
    const bundle = fs.readFileSync(path.join(__dirname, 'trail-app.bundle.js'), 'utf8');
    expect(bundle.indexOf('// ---- trail-route-refs.js ----')).toBeLessThan(bundle.indexOf('// ---- trail.js ----'));
    const blueprint = fs.readFileSync(path.join(__dirname, 'trail-blueprint.js'), 'utf8');
    expect(blueprint).toContain("verifiedRouteGuidance || (!routeRefs.length && auditDirections.written) ? 'How to follow this route'");
    expect(blueprint).toContain("routeRefs.length ? 'Trail numbers' : 'Following the route'");
    expect(blueprint).not.toMatch(/'Waymarked|Follow waymarked/);
    expect(blueprint).toContain("tx('Begin the hike on trail <b>{trail}</b>.', { trail: esc(routeSwitches[0].from) })");
    expect(blueprint).toContain("tx('At approximately km {km}', { km: esc(item.km.toFixed(1)");
    expect(blueprint).toContain("switch from trail <b>{from}</b> to trail <b>{to}</b>.', switchVars)");
    expect(blueprint).toContain("guidanceIsLandmarkLed ? 'Route' : 'Trail numbers and route'");
    expect(blueprint).toContain("guidanceIsLandmarkLed ? 'Key turns' : 'Where to switch'");
    expect(blueprint).toContain("? `<p>${startLine(text)}</p>`");
    expect(blueprint).toContain('for the final section to the route finish');
    expect(blueprint).toContain('marked only on the verified section');
    expect(blueprint).toContain('aroundGrid.innerHTML = routeRefMarkup ? renderCards([routeCard])');
    expect(blueprint).toContain("'<div class=\"s\"><p><b>' + tx('Trail numbers:') + '</b> ' + tx('No verified numbered sequence is currently recorded for this route.");
    expect(blueprint).toContain('? `${routeBadges}<div class="s">${guidanceSteps ? `<p class="td2-route-badge">');
    expect(blueprint).toContain('guidanceLines.map(([label, text]) => label === \'Start\'');
    expect(blueprint).not.toContain('does not publish a usable trail number or numbered switch');
    expect(html).toContain('.td2-route-ref{display:inline-flex;');
    expect(html).toContain('.td2-route-switch-list{display:grid;');
    expect(document.getElementById('addReportBtn').textContent).toContain('Report a hazard');
    expect(html).toContain('.td2-content-column,.td2-sidebar-column{display:contents;}');
    expect(html).not.toContain('class="td2-lower-grid"');
    expect(html).not.toContain('id="offlineTestBtn"');
  });


  // "About this trail" prints the whole description at the top of the card.
  // "Getting around" used to fall back to the first paragraph of that same
  // description, so on 76 of the 109 Dolomites trails -- every route with no
  // recorded trail numbers -- the visitor read the identical sentence twice,
  // a few centimetres apart, inside one card.
  //
  // Asserted against the section rather than the wording: anything that reads
  // the description back into this card reintroduces the repetition, however
  // it is phrased.
  test('getting around never reprints the description shown above it', () => {
    const blueprint = fs.readFileSync(path.join(__dirname, 'trail-blueprint.js'), 'utf8');
    const start = blueprint.indexOf('Getting there + getting around');
    expect(start).toBeGreaterThan(-1);
    const end = blueprint.indexOf("(function sidebar()", start);
    expect(end).toBeGreaterThan(start);
    // Comments stripped, so the rule is read off the code and a comment that
    // merely explains the fix cannot fail it.
    const codeOnly = text => text.split('\n')
      .filter(line => !/^\s*(?:\/\/|\/\*|\*)/.test(line))
      .join('\n');
    const section = codeOnly(blueprint.slice(start, end));

    // The description is the duplicated material; this card must not read it.
    expect(section).not.toContain('t.desc');
    expect(section).not.toContain('routeOverview');

    // What it says instead when nothing about the route is recorded: the
    // honest note, on its own.
    expect(section).toContain(': noRouteNumbers;');
    expect(section).toContain("'<div class=\"s\"><p><b>' + tx('Trail numbers:') + '</b> ' + tx('No verified numbered sequence is currently recorded for this route.");

    // The sourced cases keep their real guidance.
    expect(section).toContain("? `<p>${startLine(text)}</p>`");
    expect(section).toContain("tx('Begin the hike on trail <b>{trail}</b>.', { trail: esc(routeSwitches[0].from) })");

    // The built bundle is what the browser runs, so it has to carry the fix.
    const bundle = fs.readFileSync(path.join(__dirname, 'trail-app.bundle.js'), 'utf8');
    const bundleStart = bundle.indexOf('Getting there + getting around');
    expect(bundleStart).toBeGreaterThan(-1);
    expect(codeOnly(bundle.slice(bundleStart, bundle.indexOf("(function sidebar()", bundleStart)))).not.toContain('t.desc');
  });


  // The "On this route" card listed water points by km, which the map and
  // the itinerary already show. It was removed on 28 Oct 2026 at the owner's
  // request; nothing on the page may write it back.
  test('the trail page has no "On this route" card', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trailJs = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    const bundle = fs.readFileSync(path.join(__dirname, 'trail-app.bundle.js'), 'utf8');
    const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');

    expect(html).not.toContain('td2OnRouteCard');
    expect(html).not.toContain('>On this route<');
    for (const source of [trailJs, bundle]) {
      expect(source).not.toContain('paintOnRouteCard');
      expect(source).not.toContain('renderOnThisRoute');
      expect(source).not.toContain('td2-onroute');
    }
    expect(bundle).not.toContain('// ---- route-operational-facts.js ----');
    expect(css).not.toContain('.td2-onroute');
    // The map keeps its water markers.
    expect(trailJs).toContain("addWaypoint(w, 'water'");
  });

  test('card copy normalises long dash separators', () => {
    const blueprint = fs.readFileSync(path.join(__dirname, 'trail-blueprint.js'), 'utf8');

    expect(blueprint).toContain(".replace(/\\s*(?:—|--)+\\s*/g, '. ')");
    expect(blueprint).toContain('descEl.textContent = cardCopy(trailWords(t.desc))');
    expect(blueprint).not.toContain('is warm, walk early');
  });

  test('the hero groups compact facts, weather, and every primary trail action', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    document.body.innerHTML = html;

    const copy = document.querySelector('.td2-hero-copy');
    // The Save heart sits beside the name; the verdict follows the pair.
    expect(copy.querySelector('#trailName').nextElementSibling.id).toBe('detailSaveBtn');
    expect(copy.querySelector('.td2-title-row').nextElementSibling.id).toBe('heroVerdict');
    expect(copy.querySelector('#trailFacts')).not.toBeNull();
    expect(copy.querySelector('.td2-hero-weather')).not.toBeNull();
    const actionIds = Array.from(copy.querySelector('.td2-actrow').children)
      .map(node => node.id)
      .filter(Boolean);
    // Two actions in view (Record, or Save for June out of season, and
    // Directions); everything else sits behind More.
    expect(actionIds).toEqual(['heroStartHike', 'tdSaveForSeason', 'getDirectionsBtn', 'tdMoreActions', 'tdSharePop']);
    const moreIds = Array.from(copy.querySelectorAll('#tdMoreActions .td2-more-menu > [id]')).map(node => node.id);
    expect(moreIds).toEqual(['tdMoreRecord', 'detailShareBtn', 'exportGpxBtn', 'logWalkBtn', 'adjustWalkBtn', 'tdMoreCompare', 'offlinePackagePanel']);
    expect(copy.querySelector('#offlineDownloadBtn')).not.toBeNull();
    expect(document.getElementById('tdHeroPhoto')).not.toBeNull();
    expect(html).toContain('grid-template-columns:minmax(0,1.65fr) minmax(340px,.85fr);grid-template-areas:"tags weather"');
    expect(html).toContain('--trail-detail-wrap:1680px;--trail-detail-gutter:clamp(24px,3vw,44px);');
    expect(html).toContain('width:calc(100% - (2 * var(--trail-detail-gutter)));max-width:calc(var(--trail-detail-wrap) - (2 * var(--trail-detail-gutter)));');
    expect(html).toContain('margin-left:var(--trail-detail-gutter);margin-right:var(--trail-detail-gutter);');
    expect(html).toContain('grid-template-areas:"tags weather" "title weather" "facts weather" "actions weather"');
    expect(html).toContain('.td2-hero-weather{grid-area:weather;');
  });

  test('the name gloss sits under the name in light ink on the hero photo', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    // The base rule is dark grey for a light page; on the hero it vanished,
    // and with no grid area it fell below the action row.
    expect(html).toMatch(/\.td2-hero \.trail-name-gloss\{grid-area:gloss;[^}]*color:#D5DED6;/);
    expect(html).toContain('.td2-hero-copy:has(#trailNameGloss:not([hidden])){grid-template-areas:"tags weather" "title weather" "gloss weather" "facts weather" "actions weather";}');
  });

  test('trail detail pages do not link to the scoring explainer', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const generator = fs.readFileSync(path.join(__dirname, 'scripts', 'generate-trail-pages.js'), 'utf8');
    const generatedPages = fs.readdirSync(path.join(__dirname, 'trails'))
      .filter(name => name.endsWith('.html'))
      .map(name => fs.readFileSync(path.join(__dirname, 'trails', name), 'utf8'));

    expect(html).not.toContain('How ORMA assesses trails');
    expect(generator).not.toContain('How ORMA assesses trails');
    generatedPages.forEach(page => expect(page).not.toContain('How ORMA assesses trails'));
  });

  test('the logged-in mobile layout keeps hero actions and the reading order of the page', () => {
    const mobile = fs.readFileSync(path.join(__dirname, 'trail-mobile.js'), 'utf8');
    const mobileCss = fs.readFileSync(path.join(__dirname, 'trail-mobile.css'), 'utf8');
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');

    // About stays where the page puts it: after the dog cautions, hazards and
    // weather, the same order a guest reads (4 Dec audit).
    expect(mobile).not.toContain("insertAdjacentElement('afterend', about)");
    expect(html).toContain('.td2 .td2-story>#td2SafetyCard{order:3;}');
    expect(html).toContain('.td2 .td2-story>.td2-logistics{order:4;}');
    expect(html).toContain('.td2 .td2-story>#td2AboutCard{order:6;}');
    expect(html).toContain('.td2 .td2-map-stack>#tdElevationPanel{order:10;}');
    expect(html).toContain('.td2 .td2-map-stack>#nearbyWalks{order:11;}');
    expect(mobile).not.toContain('bar.appendChild(save)');
    // Actions follow trail.html's one phone row; no separate logged-in grid.
    expect(mobileCss).not.toContain('body.mtrail-active .td2-actrow{');
    expect(mobileCss).not.toContain('body.mtrail-active .td2-actrow{display:none;}');
  });

  test('routes without elevation data remove the current elevation card completely', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');

    expect(trail).toContain("const elevationCard = document.getElementById('tdElevationPanel')");
    expect(trail).not.toContain("document.getElementById('elevCard')");
    expect(html).toContain('.td2-map-stack>.td2-elev[hidden]{display:none!important;}');
  });

  test('the personalised match links to the scoring explanation', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    const scoring = fs.readFileSync(path.join(__dirname, 'how-scoring-works.html'), 'utf8');

    expect(trail).toContain('id="statMatchLink" href="how-scoring-works.html"');
    expect(trail).toContain("statMatchLink.href = 'how-scoring-works.html'");
    expect(html).toContain('.td2-match-link:focus-visible');
    expect(scoring).toContain('id="how-scoring-works"');
  });

  test('addTerrainToggle creates a terrain button anchored with the terrain-specific class', () => {
    const createdButtons = [];
    const mapContainer = {
      style: {},
      appendChild: (el) => createdButtons.push(el),
    };
    const context = loadTrailScript({
      document: {
        readyState: 'loading',
        getElementById: (id) => (id === 'trailDetailMap' ? mapContainer : null),
        querySelector: () => null,
        querySelectorAll: () => [],
        createElement: () => ({
          style: {},
          className: '',
          textContent: '',
          innerHTML: '',
          hidden: false,
          appendChild: () => {},
          addEventListener: () => {},
          setAttribute: () => {},
        }),
        addEventListener: () => {},
      },
    });

    context.addTerrainToggle({}, 'trailDetailMap', 1.5, 45);

    expect(createdButtons).toHaveLength(1);
    expect(createdButtons[0].textContent).toBe('trail.view3d');
    expect(createdButtons[0].className).toContain('map-btn--terrain');
    expect(createdButtons[0].style.left).toBeUndefined();
  });

  test('addTerrainToggle joins the grouped layer switch when given its 3D button', () => {
    jest.useFakeTimers();
    const context = loadTrailScript({
      document: {
        readyState: 'loading',
        getElementById: () => null,
        querySelector: () => null,
        querySelectorAll: () => [],
        createElement: () => ({}),
        addEventListener: () => {},
      },
    });
    const classes = new Set();
    let clickHandler = null;
    const attrs = {};
    const groupBtn = {
      textContent: '3D',
      classList: {
        add: (c) => classes.add(c),
        remove: (c) => classes.delete(c),
        contains: (c) => classes.has(c),
      },
      setAttribute: (k, v) => { attrs[k] = v; },
      addEventListener: (type, fn) => { if(type === 'click') clickHandler = fn; },
    };
    const terrainCalls = [];
    const cameraCalls = [];
    const fakeMap = {
      setTerrain: value => terrainCalls.push(value),
      getLayer: () => true,
      removeLayer: () => {},
      addLayer: () => {},
      easeTo: value => cameraCalls.push(value),
    };

    context.addTerrainToggle(fakeMap, 'trailDetailMap', 1.5, 45, groupBtn);
    expect(typeof clickHandler).toBe('function');

    clickHandler();
    jest.runAllTimers();
    expect(classes.has('on')).toBe(true);
    expect(attrs['aria-pressed']).toBe('true');
    // Label must stay put, the pressed state carries the meaning.
    expect(groupBtn.textContent).toBe('3D');
    expect(terrainCalls[0]).toEqual({ source: 'terrain-dem-3d', exaggeration: 1.5 });
    expect(cameraCalls[0].pitch).toBe(45);
    expect(cameraCalls[0].zoom).toBe(12.25);

    clickHandler();
    expect(classes.has('on')).toBe(false);
    expect(attrs['aria-pressed']).toBe('false');
    expect(terrainCalls[1]).toBeNull();
    jest.useRealTimers();
  });

  test('3D lifts the camera onto the ground before tilting, so the walk stays centred', () => {
    jest.useFakeTimers();
    const context = loadTrailScript({
      document: {
        readyState: 'loading',
        getElementById: () => null,
        querySelector: () => null,
        querySelectorAll: () => [],
        createElement: () => ({}),
        addEventListener: () => {},
      },
    });
    let clickHandler = null;
    const groupBtn = {
      textContent: '3D',
      classList: { add: () => {}, remove: () => {} },
      setAttribute: () => {},
      addEventListener: (type, fn) => { if(type === 'click') clickHandler = fn; },
    };
    const camera = [];
    let terrainHeight = 0;         // the terrain answers 0 until its tiles load
    const fakeMap = {
      setTerrain: () => {},
      getLayer: () => true,
      removeLayer: () => {},
      addLayer: () => {},
      getCenter: () => ({ lng: 11.63, lat: 46.54 }),
      getZoom: () => 13,
      getBearing: () => 0,
      queryTerrainElevation: () => terrainHeight,
      jumpTo: value => camera.push(['jump', value]),
      easeTo: value => camera.push(['ease', value]),
    };
    context.addTerrainToggle(fakeMap, 'trailDetailMap', 1.5, 45, groupBtn);

    clickHandler();
    jest.advanceTimersByTime(200);
    expect(camera).toEqual([]);    // waiting for the ground
    terrainHeight = 2887;
    jest.advanceTimersByTime(100);
    // The lift happens flat, where it does not show; the tilt keeps it.
    expect(camera[0]).toEqual(['jump', { elevation: 2887 }]);
    expect(camera[1][0]).toBe('ease');
    expect(camera[1][1].pitch).toBe(45);

    // Turned off before the terrain answered: no late tilt.
    clickHandler();
    camera.length = 0;
    terrainHeight = 0;
    clickHandler();
    clickHandler();
    jest.advanceTimersByTime(2000);
    expect(camera.filter(([kind, value]) => kind === 'ease' && value.pitch === 45)).toEqual([]);

    // No terrain at all: 3D still tilts after the wait.
    camera.length = 0;
    clickHandler();
    jest.advanceTimersByTime(1600);
    expect(camera).toHaveLength(1);
    expect(camera[0][1].pitch).toBe(45);
    jest.useRealTimers();
  });

  test('hike mode keeps live elevation visible and offers explicit relief choices', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    const hikeMode = fs.readFileSync(path.join(__dirname, 'hike-mode.js'), 'utf8');
    document.body.innerHTML = html;

    expect(document.getElementById('tdElevationPanel')).not.toBeNull();
    expect(document.getElementById('tdElevLive')).not.toBeNull();
    expect(document.querySelector('[data-maplayer="map"]').textContent).toBe('Map');
    expect(document.querySelector('[data-maplayer="satellite"]').textContent).toBe('Satellite');
    expect(document.querySelector('[data-map3d]').textContent).toBe('3D');
    expect(trail).toContain('mapBox.appendChild(elevationPanel)');
    expect(trail).toContain('route elevation`');
    expect(trail).toContain("'hillshade-method': 'igor'");
    expect(trail).toContain("on ? tx('Close map') : tx('Expand map')");
    expect(hikeMode).toContain('rejoin.segmentFraction');
    const bundle = fs.readFileSync(path.join(__dirname, 'trail-app.bundle.js'), 'utf8');
    expect(bundle.indexOf('// ---- hike-distance.js ----')).toBeLessThan(bundle.indexOf('// ---- hike-mode.js ----'));
    expect(hikeMode).toContain("window.t('hike.walked'");
    expect(hikeMode).not.toContain("window.t('hike.kmOf'");
    expect(hikeMode).toContain("rejoinBtn.id = 'mapHikeRejoinBtn'");
    expect(hikeMode).toContain("rejoinBtn.textContent = hikeLabel('hike.rejoinAction', 'Route me to the trail')");
    expect(hikeMode).toContain("rejoinBtn.textContent = hikeLabel('hike.rejoinWaitingGps'");
    // Offered only off the trail, as the off-route banner is.
    expect(hikeMode).toContain("latestAssessment.farFromRoute || latestAssessment.offRouteState === 'confirmed'");
    expect(hikeMode).not.toContain('routeDistanceM > Math.max(15');
    expect(trail).toContain('if(!routeIsLoop)');
  });

  test('mobile map controls have dedicated zones and trail amenities start visible', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const trail = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    const detailPois = fs.readFileSync(path.join(__dirname, 'detail-pois.js'), 'utf8');
    const ui = fs.readFileSync(path.join(__dirname, 'trail-detail-ui.js'), 'utf8');
    document.body.innerHTML = html;

    expect(document.getElementById('mobileMapHikeSlot')).not.toBeNull();
    expect(document.getElementById('routesToggle').getAttribute('aria-pressed')).toBe('true');
    expect(document.getElementById('routePointToggle')).toBeNull();
    // Water and huts start on; food and points of interest are one tap away.
    expect(document.getElementById('fountainsToggle').getAttribute('aria-pressed')).toBe('true');
    expect(document.getElementById('hutsToggle').getAttribute('aria-pressed')).toBe('true');
    expect(document.getElementById('foodToggle').getAttribute('aria-pressed')).toBe('false');
    expect(document.getElementById('placesToggle').getAttribute('aria-pressed')).toBe('false');
    expect(trail).toContain('const poiStates = { fountains: true, huts: true, food: false, places: false }');
    expect(detailPois).toContain("const DEFAULT_VISIBLE_GROUPS = new Set(['water', 'huts'])");
    // Collision handling on the POI symbols: ~40 identical pins over a 7.5 km
    // route made the route the least visible thing on the map.
    expect(detailPois).toContain("'icon-allow-overlap': false");
    expect(detailPois).toContain("'icon-padding': 12");
    // The hiking network is drawn by the shared helper, our own routes with
    // Waymarked's raster as the fallback.
    expect(trail).toMatch(/ORMAMapStyle\.addHikingRoutes\(map, \{\s*beforeId: firstLabelId,/);
    expect(trail).toContain('ORMAMapStyle.quietBasemap(map)');
    expect(trail).not.toContain("'raster-saturation': -0.90");
    expect(trail).not.toContain("'raster-contrast': 0.38");
    // Guests are scored against the medium-dog profile rather than switching
    // the line to the trail's intrinsic risk in a near-identical palette.
    expect(trail).toContain('window.ORMAMapStyle.matchColour(score)');
    expect(trail).toContain('applyDetailRouteColor(detailRouteColorForScore(guestMatchScore(t)))');
    expect(trail).not.toContain('function safetyColor(');
    // The route sits over the dashed routes and under their numbers (under
    // the Waymarked raster when the page has fallen back to it).
    expect(trail).toContain("ORMAMapStyle.addRouteLine(map, {");
    expect(trail).toContain("id: 'single-trail-path-line',");
    expect(trail).toContain('color: selectedRouteColor,');
    expect(trail).toContain('beforeId: window.ORMAMapStyle.walkCorridorBeforeId(map),');
    // A neighbour's line is dashed in its own match colour, never the grey of
    // the marked network.
    expect(trail).toContain("'line-color': ['get', 'colour'],");
    expect(trail).not.toContain("'line-color': '#858D88'");
    // No route-number shields on the detail map: the hiking network numbers
    // every route itself, and shields would only fight those for space.
    expect(trail).not.toContain("id:'single-trail-route-number'");
    expect(trail).not.toContain('window.DoloPawsTrailRouteRefs.addShieldLayer');
    expect(html).toContain('.td2-hero{background:#243128;color:#EAF1E8;position:relative;overflow:visible;z-index:2;}');
    // Overlays still slot in below the first label layer so place names
    // stay on top in flat and 3D alike.
    expect(trail).toContain('const firstLabelId = window.ORMAMapStyle.firstLabelLayerId(map)');
    expect(trail).toMatch(/ORMAMapStyle\.addHikingRoutes\(map, \{\s*beforeId: firstLabelId,/);
    const mapStyle = fs.readFileSync(path.join(__dirname, 'map-style.js'), 'utf8');
    expect(mapStyle).toContain("'raster-resampling': 'linear'");
    expect(mapStyle).toContain("'raster-fade-duration': 120");
    expect(trail).not.toContain("element.textContent = '✓'");
    expect(trail).not.toContain("markerElement('join')");
    expect(detailPois).toContain("'text-field': ['coalesce', ['get', 'name'], '']");
    expect(ui).toContain('hikeHome.insertBefore(heroBtn, hikeNext)');
    expect(ui).not.toContain('mobileHikeSlot.appendChild(heroBtn)');
    expect(html).toContain('.td2 #mapStartHikeBtn{display:none!important;}');
  });

  test('selected route points reuse overlapping published walking graphs', () => {
    const source = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    expect(source).toContain('routingEntriesForPoint(target, origin)');
    expect(source).toContain("plan.mode === 'mapped-point'");
    expect(source).toContain('Open directions to selected point');
  });

  test('labels and positions automatic trail directions above the map-style switch', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    const source = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    expect(html).toContain('<span data-i18n="page.trail.getDirectionsToTrail">Get directions to trail</span>');
    expect(html).toContain('.map-nearest-directions{position:absolute;left:14px;bottom:56px;');
    expect(html).toContain('.td-layer-switch{position:absolute;bottom:14px;left:14px;');
    expect(source).toContain("const defaultLabel = tx('Get directions to trail')");
    expect(source).toContain("setButtonLabel(tx('Calculating directions…'))");
    expect(source).toContain("setButtonLabel(tx('Try again'))");
  });

  test('trail photos form a compact responsive rail without default figure spacing', () => {
    const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
    expect(html).toContain('grid-auto-columns:calc((100% - 24px)/4);gap:8px;');
    expect(html).toContain('.community-photo{margin:0;border:0;background:transparent;scroll-snap-align:start;}');
    expect(html).toContain('grid-auto-columns:calc((100% - 8px)/2);');
    expect(html).toContain('grid-auto-columns:82%;');
  });
});

describe('trail page for a trail that does not exist', () => {
  test('the not-found message has a place to go on the current page', () => {
    // It looked only for the pre-redesign .td-wrap, found nothing, and a
    // withdrawn or mistyped link showed an empty trail with live buttons.
    const script = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    const start = script.indexOf("document.title = window.t('trail.notFound')");
    const block = script.slice(start, script.indexOf('improveLoopStart(trail', start));
    const selectors = Array.from(block.matchAll(/document\.querySelector\('([^']+)'\)/g)).map(match => match[1]);
    expect(selectors.length).toBeGreaterThan(0);
    const page = new DOMParser().parseFromString(fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8'), 'text/html');
    const target = selectors.map(selector => page.querySelector(selector)).find(Boolean);
    expect(target).toBeTruthy();
    expect(target.querySelector('#trailName')).not.toBeNull();
    expect(block).toContain("window.t('trail.notFound')");
  });
});

// Audit 10: the trail page names its neighbours once.
describe('one list of nearby walks',()=>{
  const fs=require('fs'); const path=require('path');
  const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
  test('the list under the map stands the photo gallery down and carries its link',()=>{
    const script=read('trail.js');
    expect(script).toContain("const gallery = document.getElementById('nearbyTrails');");
    expect(script).toContain("if(gallery) gallery.hidden = true;");
    expect(read('trail.html')).toContain('id="nearbyWalksAll"');
  });
  test('the gallery only draws when the list is empty',()=>{
    expect(read('trail-blueprint.js')).toContain("if (nearbyList && !nearbyList.hidden) { wrapEl.hidden = true; return; }");
  });
});

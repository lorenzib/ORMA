const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { evaluateInto } = require('./test-support/page-runtime');

function tForTests(key, params = {}){
  if(key === 'areas.allValleys') return 'All valleys';
  if(key === 'region.savoy') return 'Savoy';
  if(key === 'region.theDolomites') return 'the Dolomites';
  if(key === 'region.dolomites') return 'Dolomites';
  if(key === 'home.bubble') return 'Where are we heading today?';
  if(key === 'home.pickArea') return `Pick a valley below, trails are ranked for ${params.name || 'your dog'}.`;
  if(key === 'home.pickAreaNoName') return 'Pick a valley below, trails are ranked for your dog.';
  if(key === 'home.nTrails') return `${params.n} ${params.n === 1 ? 'trail' : 'trails'}`;
  if(key === 'home.nSaved') return `${params.n} saved trails`;
  if(key === 'home.nSaved1') return '1 saved trail';
  if(key === 'home.savedTrails') return 'Saved trails';
  if(key === 'home.allTrailsBtn') return '← All trails';
  if(key === 'home.editProfile') return 'Edit profile';
  if(key === 'home.noSaved') return 'No saved trails';
  if(key === 'home.noSavedValley') return `No saved trails in ${params.label}`;
  if(key === 'home.noTrailsValley') return `No trails in ${params.label}`;
  if(key === 'safety.low') return 'Low';
  if(key === 'safety.moderate') return 'Moderate';
  if(key === 'safety.caution') return 'Caution';
  if(key === 'page.of') return `${params.a}/${params.b}`;
  if(key === 'page.prev') return 'Prev';
  if(key === 'page.next') return 'Next';
  if(key === 'home.fitLine') return '';
  if(key === 'card.trailRef') return '';
  if(key === 'card.details') return 'Details';
  if(key === 'card.locate') return 'Locate';
  if(key === 'card.save') return 'Save';
  if(key === 'card.saved') return 'Saved';
  if(key === 'card.matchWord') return 'match';
  if(key === 'card.estimated') return 'estimated';
  if(key === 'badge.verified') return 'VERIFIED';
  if(key === 'badge.imported') return 'IMPORTED';
  if(key === 'badge.new') return 'NEW';
  return key;
}

function loadHomepageContext(testTrails){
  document.body.innerHTML = `
    <div id="liToolbar"><span id="liLocationSummary"><small id="liLocationSummaryKick"></small><strong id="liLocationSummaryLabel"></strong><button id="liChangeLocationBtn"></button><button id="liNearMeBtn"></button><button data-li-region="dolomites"><small data-li-region-count></small></button><button data-li-region="savoy"><small data-li-region-count></small></button></span>
      <div id="liLocationNudge" hidden><strong id="liLocationNudgeTitle"></strong><small id="liLocationNudgeDetail"></small><button id="liLocationNudgeBtn"></button><button id="liLocationNudgeDismiss"></button></div>
      <input id="liRecommendationDate" type="date"><button id="liAdjustRecommendationBtn"></button>
      <strong id="liTodayTitle"></strong><span id="liTodayDetail"></span><div id="liToday" hidden></div>
    </div>
    <div class="li-body"></div>
    <div class="li-search"><input id="liSearch"><div id="liSearchSuggest" hidden></div></div>
    <div id="liAreaPickers"><select id="liCountrySelect"></select><select id="liRegionSelect"></select><select id="liValleySelect"></select></div>
    <div id="liChips"></div>
    <div class="li-new-wrap"><button id="liNewBtn"></button>
      <div id="liNewMenu" hidden>
        <a class="li-plan-route" href="route-planner.html">Draft a loop</a>
        <a class="li-record" id="liRecordBtn" href="walk.html">Record a walk</a>
      </div></div>
    <button id="liFiltersBtn"></button><div id="liFiltersMenu" hidden></div>
    <button id="liAccountBtn"></button><div id="liAccountMenu" hidden><div id="liRecentList"></div></div>
    <button id="liSortBtn" aria-expanded="false"><span id="liSortValue">Best fit</span></button>
    <div id="liSortMenu" hidden><button data-li-sort="match" aria-checked="true">Best fit</button><button data-li-sort="distance" aria-checked="false">Shortest</button></div>
    <button id="liInSeason" aria-pressed="false"><span>In season</span></button>
    <button id="liViewSaved" aria-pressed="false"><span id="liSavedOnlyCount"></span></button>
    <span id="liDogCtxName"></span>
    <span id="liDogCtxBreedSep" hidden></span>
    <a id="liDogCtxBreed" href="guides/breed-group-caveats.html" hidden></a>
    <strong id="liToolbarGreeting"></strong>
    <span id="liToolbarDogContext"></span>
    <span id="liAccountName"></span>
    <span id="liAccountAvatar"></span>
    <span id="liGreetAvatar"></span>
    <span id="liDogCtxAvatar"></span>
    <div id="liDogList"></div>
    <div id="liGreetDogList"></div>
    <a id="liManageLink"></a>
    <a id="liGreetManageLink"></a>
    <h1 id="returningHeading"></h1>
    <h2 id="companionListTitle"></h2><span id="companionListCount"></span><button id="liShowAllTrails" type="button" hidden>Show all trails</button>
    <div id="returningTrailList"></div>
    <button id="liSearchThisArea" type="button" class="li-search-area" hidden>Search this area</button>
    <button id="savedTrailsBtn"></button>
    <button id="adjustToggle"></button>
    <div id="adjustPanel"></div>
    <button id="adjustCloseBtn"></button>
  `;

  const context = {
    console,
    setTimeout,
    clearTimeout,
    URLSearchParams,
    Promise,
    module: {},
    exports: {},
    localStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    },
    sessionStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    },
    navigator: { userAgent: 'jest' },
    location: { search: '' },
    document,
    fetch: jest.fn(),
    trails: testTrails,
    t: tForTests,
    scoreTrail: () => 80,
    recommendTrail: jest.fn(() => ({
      scoringVersion: '1.6.0',
      score: 80,
      category: 'possible-with-cautions',
      confidence: 'low',
      positiveReasons: [],
      cautions: [],
    })),
    effectiveOverrides: () => ({ terrain: '1', distance: '10', heatSensitive: false }),
    pathThumbnailSvg: () => '',
    matchColor: () => '#2E4034',
    SAFETY_DOT: { 'low-risk': '#4a7', moderate: '#d9a441', caution: '#d16a6a' },
    maplibregl: {
      LngLatBounds: function LngLatBounds(){ this.extend = () => this; },
      Popup: function Popup(){ return { setHTML(){ return this; } }; },
      Marker: function Marker(){ return { setLngLat(){ return this; }, setPopup(){ return this; }, addTo(){ return this; }, getElement(){ return { style: {}, addEventListener: () => {} }; }, togglePopup: () => {} }; },
    },
    window: null,
    globalThis: null,
    addEventListener: () => {},
  };
  context.window = context;
  context.globalThis = context;
  context.window.location = context.location;
  context.window.addEventListener = () => {};

  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'regions-config.js'), 'utf8'), context);
  // The vocabularies and the view the homepage loads before script.js, in the
  // order it runs them. Leaving one out is how a test ends up asserting on a
  // fallback nobody ships: the card loses its reasoning, or its evidence line
  // renders empty, and every assertion still passes.
  evaluateInto(source => vm.runInContext(source, context), 'index.html', [
    'trust/evidence-v1.js', 'match-verdict.js', 'recommendation-decision.js',
  ]);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8'), context);
  // Existing filter tests exercise catalogue refinements in isolation. The
  // real product never creates this synthetic context; it prevents these
  // unit tests from accidentally depending on a particular mountain area.
  vm.runInContext('liLocationContext = { kind:"catalogue" };', context);
  return context;
}

describe('returning homepage region + valley filters', () => {
  const sampleTrails = [
    { id: 'mau', name: 'Maurienne Trail', region: 'savoy', valley: 'Maurienne', area: 'Modane', lat: 45.2, lng: 6.6, curated: true, distance: 6, elevation: 300, hours: 3, terrainType: 'Mixed', safetyLevel: 'low-risk' },
    { id: 'tar', name: 'Tarentaise Trail', region: 'savoy', valley: 'Tarentaise – Vanoise', area: 'Tignes', lat: 45.46, lng: 6.9, curated: true, distance: 9, elevation: 500, hours: 4, terrainType: 'Mixed', safetyLevel: 'moderate' },
    { id: 'cha', name: 'Chamonix Trail', region: 'savoy', valley: 'Chamonix – Mont Blanc', area: 'Chamonix', lat: 45.92, lng: 6.86, curated: false, distance: 7, elevation: 450, hours: 3.2, terrainType: 'Mixed', safetyLevel: 'moderate' },
    { id: 'vag', name: 'Val Gardena Trail', region: 'dolomites', valley: 'Val Gardena', area: 'Ortisei', lat: 46.57, lng: 11.67, curated: true, distance: 6, elevation: 320, hours: 3, terrainType: 'Mixed', safetyLevel: 'low-risk' },
    { id: 'pri', name: 'Primiero Trail', region: 'dolomites', valley: 'Primiero – Pale', area: 'San Martino', lat: 46.26, lng: 11.80, curated: true, distance: 7, elevation: 400, hours: 3.5, terrainType: 'Rocky', safetyLevel: 'moderate' },
  ];

  test('does not expose source review status as a user filter', () => {
    const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

    expect(script).not.toContain('activeProvenance');
    expect(script).not.toContain('data-prov');
    expect(html).not.toContain('id="areaFilterRow"');
    expect(html).not.toContain('Under review');
  });

  // Italian names a plural range with its article: "nelle Dolomiti", not
  // "in Dolomiti". Countries, regions and valleys keep a bare "in".
  test('the Italian headline says nelle Dolomiti, and in for a valley', () => {
    const context = loadHomepageContext(sampleTrails);
    const it = { 'The Dolomites':'Dolomiti', 'Dolomites':'Dolomiti', 'French Alps':'Alpi francesi', 'Italy':'Italia', 'in {place}':'in {place}' };
    context.DoloPawsI18n = { lang:'it', phrase:(text, vars) => String(it[text] || text).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m)) };
    const phrase = label => vm.runInContext(`liInPlacePhrase(${JSON.stringify(label)})`, context);
    expect(phrase('The Dolomites')).toBe('nelle Dolomiti');
    expect(phrase('Dolomites')).toBe('nelle Dolomiti');
    expect(phrase('French Alps')).toBe('nelle Alpi francesi');
    expect(phrase('Italy')).toBe('in Italia');
    expect(phrase('Alta Pusteria')).toBe('in Alta Pusteria');
    context.DoloPawsI18n = { lang:'en', phrase:(text, vars) => (vars ? text.replace('{place}', vars.place) : text) };
    expect(phrase('The Dolomites')).toBe('in the Dolomites');
  });

  test('the search box narrows the ranked list by trail name', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('activeCountry = "all"; activeRegion = "all"; activeValley = "all"; liQuery = "chamonix";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(1);
    expect(document.querySelector('#returningTrailList .li-row-name').textContent).toBe('Chamonix Trail');
  });

  test('typing a region or country name filters the list like the old dropdown', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('activeCountry = "all"; activeRegion = "all"; activeValley = "all"; liQuery = "savoy";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    // The three Savoy trails match on their region label alone.
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(3);
    vm.runInContext('liQuery = "italy";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(2);
  });

  test('In season keeps only the walks in season this month, in the same order', async () => {
    const month = new Date().getMonth() + 1;
    const notNow = { recommended: { months: [1,2,3,4,5,6,7,8,9,10,11,12].filter(m => m !== month) } };
    const seasonal = sampleTrails.map(trail => trail.id === 'tar' || trail.id === 'pri' ? { ...trail, season: notNow } : trail);
    const context = loadHomepageContext(seasonal);
    vm.runInContext(fs.readFileSync(path.join(__dirname, 'trail-season-words.js'), 'utf8'), context);
    vm.runInContext('activeCountry = "all"; activeRegion = "all"; activeValley = "all";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    const ids = () => [...document.querySelectorAll('#returningTrailList .li-row')].map(row => row.dataset.id);
    const all = ids();
    expect(all).toHaveLength(5);

    const toggle = document.getElementById('liInSeason');
    toggle.click();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(ids()).toEqual(all.filter(id => id !== 'tar' && id !== 'pri'));
    expect(document.getElementById('companionListTitle').textContent).toBe('3 trails');

    // Reset filters takes it off with the rest.
    vm.runInContext('liResetAllFilters();', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(ids()).toHaveLength(5);
  });

  // Filters A (owner, 2 Dec 2026: "so many filters hidden"): every filter is a
  // chip on the bar, one tap away. A menu says how many trails each choice
  // leaves, applies at once, and has its own Clear and a live "Show N trails".
  test('the filter bar shows every filter as a chip, with live counts and Clear', async () => {
    const context = loadHomepageContext(sampleTrails);
    document.getElementById('returningTrailList').insertAdjacentHTML('beforebegin', '<div id="liActiveRow"></div>');
    vm.runInContext('activeCountry = "all"; activeRegion = "all"; activeValley = "all";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    const bar = document.getElementById('liChips');
    const chips = () => [...bar.querySelectorAll('.li-chip')].map(chip => chip.textContent.trim());
    expect(chips()).toEqual(['Distance', 'Trail level', 'Shade', 'Water on the way', 'In season', 'More']);
    expect(bar.querySelector('.li-chip-clearall')).toBeNull();

    // Distance opens a menu under the bar; each option says how many it leaves.
    bar.querySelector('[data-chip="dist"]').click();
    const menu = () => document.querySelector('#liChipMenuHost .li-chipmenu');
    expect(menu()).not.toBeNull();
    const option = label => [...menu().querySelectorAll('.li-chipopt')].find(o => o.querySelector('b').textContent === label);
    // No sample walk is under 5 km, so that choice says 0 and is greyed.
    expect(option('Under 5 km').querySelector('.li-chipopt-count').textContent).toBe('0');
    expect(option('Under 5 km').classList.contains('is-empty')).toBe(true);
    expect(option('5–10 km').querySelector('.li-chipopt-count').textContent).toBe('5');
    expect(menu().querySelector('.li-chipmenu-show').textContent).toBe('Show 5 trails');
    expect(menu().querySelector('.li-chipmenu-clear').disabled).toBe(true);

    // Picking applies at once and keeps the menu open on the new choice.
    option('Under 5 km').click();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(vm.runInContext('liFilters.dist', context)).toBe('u5');
    expect(menu()).not.toBeNull();
    expect(menu().querySelector('.li-chipmenu-show').textContent).toBe('Show 0 trails');
    const distChip = bar.querySelector('[data-chip="dist"]');
    expect(distChip.classList.contains('on')).toBe(true);
    expect(distChip.textContent.trim()).toBe('Under 5 km');
    // What is narrowing the list, in one sentence under the count.
    expect(document.getElementById('liFilterSummary').textContent).toBe('Under 5 km');

    // The menu's Clear takes just that filter off.
    menu().querySelector('.li-chipmenu-clear').click();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(vm.runInContext('liFilters.dist', context)).toBe('any');
    expect(document.getElementById('liFilterSummary').hidden).toBe(true);

    // Water on the way is a switch, not a menu.
    const water = bar.querySelector('[data-chip="water"]');
    expect(water.getAttribute('aria-pressed')).toBe('false');
    water.click();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(vm.runInContext('liFilters.water', context)).toBe(true);
    expect(bar.querySelector('[data-chip="water"]').getAttribute('aria-pressed')).toBe('true');
    expect(document.getElementById('liFilterSummary').textContent).toBe('With water on the way');

    // More holds Multi-day, chairlift routes and minimum match.
    bar.querySelector('[data-chip="more"]').click();
    expect([...menu().querySelectorAll('.li-chipmenu-kick')].map(k => k.textContent))
      .toEqual(['Length', 'Chairlifts', 'Minimum match']);

    // Clear all takes every filter off.
    bar.querySelector('.li-chip-clearall').click();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(vm.runInContext('liFilters.water', context)).toBe(false);
    expect(bar.querySelector('.li-chip-clearall')).toBeNull();
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(5);
  });

  test('the Saved toggle reflects and filters saved trails', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('currentFavorites = { vag: true }; showingSavedOnly = true; activeRegion = "all"; renderLiSavedControl();', context);
    // One button, pressed or not, in the one-line list header.
    expect(document.getElementById('liViewSaved').getAttribute('aria-pressed')).toBe('true');
    expect(document.getElementById('liSavedOnlyCount').textContent).toBe('1');
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(1);
    // The headline says what this is, so the list's label is how many --
    // "1 saved trail" -- and beside it the order they are in.
    expect(document.getElementById('companionListTitle').textContent).toBe('1 saved trail');
    expect(document.getElementById('companionListCount').textContent).toBe('best fit first');
    vm.runInContext('sortKey = "distance";', context);
    await vm.runInContext('renderReturningHomepage(currentProfileForAdjust);', context);
    expect(document.getElementById('companionListCount').textContent).toBe('shortest first');
  });

  test('a new match says "New for" its dog, and what that means', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('activeRegion = "all"; liNewMatchIds = new Set(["vag"]);', context);
    await vm.runInContext('renderReturningHomepage(null, { skipNewMatchSync:true });', context);
    const card = document.querySelector('#returningTrailList .li-row[data-trail-id="vag"]')
      || [...document.querySelectorAll('#returningTrailList .li-row')].find(row => row.querySelector('.li-new-for'));
    const badge = card.querySelector('.li-new-for');
    // Not "NEW MATCH": a score that crossed 70% is not a new trail, so the
    // card says who it is new for and, on the card itself, what new means.
    expect(badge.textContent.trim()).toBe('New for a medium dog');
    expect(badge.getAttribute('title')).toBe('It now scores 70% or more for a medium dog, and it did not at your last visit.');
    // The compact card says it once, in the badge with its meaning on hover,
    // not again as a line under the facts.
    expect(card.querySelector('.li-answer-new')).toBeNull();
    // Nothing heads the list announcing it any more.
    expect(document.getElementById('returningSubline')).toBeNull();
  });

  // The map is a geography, not a filter layered on one. Panning to another
  // valley and pressing "Search this area" shows what is there; it used to show
  // the intersection with whatever area had been typed, which is usually empty.
  const mapArea = (west, south, east, north) =>
    `liSetLocationContext({ kind:"map", bounds:{ west:${west}, south:${south}, east:${east}, north:${north} } });`;

  // A LngLatBounds as maplibre hands one over: liApplyMapViewport reads it
  // through the same four getters the real map exposes.
  const viewport = (west, south, east, north) => ({
    getWest:() => west, getSouth:() => south, getEast:() => east, getNorth:() => north,
  });

  test('moving the map re-ranks the list without being asked first', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    // Something typed in the search box: a pan is not a new search, so it
    // survives -- unlike choosing a place, which replaces what you typed.
    vm.runInContext('liQuery = "loop";', context);
    context.__view = viewport(6, 45, 7, 46);
    await vm.runInContext('liApplyMapViewport(__view);', context);

    expect(vm.runInContext('liLocationContext.kind', context)).toBe('map');
    expect(vm.runInContext('liQuery', context)).toBe('loop');
    // The typed area is gone, so panning to Savoy shows Savoy rather than its
    // empty intersection with the Dolomites.
    expect(vm.runInContext('activeRegion', context)).toBe('all');
    expect(vm.runInContext('activeValley', context)).toBe('all');
    // And the map is left where the reader put it: the framing that follows a
    // render is suppressed while the view is the filter.
    expect(vm.runInContext('liViewIsTheFilter()', context)).toBe(true);
  });

  test('only the reader\'s own map movement counts as looking somewhere else', () => {
    const context = loadHomepageContext(sampleTrails);
    const map = { getZoom:() => 9.5, getCenter:() => ({ lng:11.7, lat:46.5 }) };
    context.__map = map;
    const signature = vm.runInContext('liMapViewSignature(__map)', context);
    expect(signature).toBe('9.500|11.70000,46.50000');

    const readers = (now, until, last) =>
      vm.runInContext(`liMapMoveIsReaders(${JSON.stringify(signature)}, ${JSON.stringify(last)}, ${now}, ${until})`, context);
    // A pan or a zoom: the map is somewhere new, and our framing is done.
    expect(readers(5000, 1000, 'other')).toBe(true);
    // A resize: the box changed, the map did not.
    expect(readers(5000, 1000, signature)).toBe(false);
    // Our own reframing, still settling. An eased fitBounds can end in more
    // than one moveend, and the later ones look exactly like a pan.
    expect(readers(500, 1000, 'other')).toBe(false);
  });

  test('the way back is the area the map replaced, not the last viewport', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    context.__first = viewport(6, 45, 7, 46);
    context.__second = viewport(6.2, 45.2, 6.8, 45.8);
    await vm.runInContext('liApplyMapViewport(__first);', context);
    await vm.runInContext('liApplyMapViewport(__second);', context);
    // Two moves, one remembered origin: the second must not record the first
    // viewport as the place to go back to.
    expect(vm.runInContext('liContextBeforeMapArea.label', context)).toBe('Val Gardena');
    expect(vm.runInContext('liContextBeforeMapArea.kind', context)).toBe('area');
  });

  test('"Show all trails" leaves the area and filters, and "Back to" restores both', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    vm.runInContext('liFilters = { ...liFilters, shade:"good" }; renderReturningHomepage(null);', context);
    const button = document.getElementById('liShowAllTrails');
    expect(button.hidden).toBe(false);
    expect(button.textContent).toBe('Show all trails');

    // The click handler picks the action from data-mode.
    expect(button.dataset.mode).toBe('all');
    vm.runInContext('liShowAllTrails();', context);
    expect(vm.runInContext('liIsAllTrailsContext(liLocationContext)', context)).toBe(true);
    expect(vm.runInContext('liActiveFilterCount()', context)).toBe(0);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(5);
    expect(button.textContent).toBe('Back to Val Gardena');

    expect(button.dataset.mode).toBe('back');
    vm.runInContext('liBackFromAllTrails();', context);
    expect(vm.runInContext('liLocationContext.label', context)).toBe('Val Gardena');
    expect(vm.runInContext('liFilters.shade', context)).toBe('good');
    expect(button.textContent).toBe('Show all trails');
  });

  test('"Show all trails" from a panned map goes back to the area, not the viewport', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    context.__view = viewport(6, 45, 7, 46);
    await vm.runInContext('liApplyMapViewport(__view);', context);
    vm.runInContext('liShowAllTrails();', context);
    expect(document.getElementById('liShowAllTrails').textContent).toBe('Back to Val Gardena');
  });

  test('choosing another area forgets the way back', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    vm.runInContext('liShowAllTrails(); liSetLocationContext(liRegionContext("savoy"));', context);
    expect(vm.runInContext('liContextBeforeShowAll', context)).toBe(null);
    expect(document.getElementById('liShowAllTrails').textContent).toBe('Show all trails');
  });

  test('"Change" with nothing typed offers the areas the map is showing', async () => {
    const context = loadHomepageContext(sampleTrails);
    context.__view = viewport(6, 45, 7, 46);
    await vm.runInContext('liApplyMapViewport(__view);', context);
    vm.runInContext('renderLiSearchSuggestions(null);', context);

    const suggest = document.getElementById('liSearchSuggest');
    expect(suggest.hidden).toBe(false);
    expect(suggest.querySelector('.li-search-kick').textContent).toBe('On the map right now');
    expect([...suggest.querySelectorAll('[role="option"] strong')].map(el => el.textContent))
      .toEqual(['Maurienne', 'Tarentaise – Vanoise', 'Chamonix – Mont Blanc']);

    // Choosing one is choosing a place, exactly as typing its name would be.
    suggest.querySelector('[role="option"]').click();
    expect(vm.runInContext('liLocationContext.kind', context)).toBe('area');
    expect(vm.runInContext('liLocationContext.label', context)).toBe('Maurienne');
  });

  test('a view with no trails in it offers nothing rather than an empty box', () => {
    const context = loadHomepageContext(sampleTrails);
    context.__view = viewport(-40, 30, -35, 35);
    vm.runInContext('liApplyMapViewport(__view);', context);
    vm.runInContext('renderLiSearchSuggestions(null);', context);
    expect(document.getElementById('liSearchSuggest').hidden).toBe(true);
  });

  test('a map area shows what is in view', async () => {
    const context = loadHomepageContext(sampleTrails);
    // A box over the Dolomites samples only.
    vm.runInContext(mapArea(11, 46, 12, 47), context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(2);
  });

  // The regression this replaces: Val Gardena typed, map panned to Savoy.
  test('a map area replaces a typed area instead of intersecting it', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(1);
    // Now frame Savoy. Intersecting would give nothing; replacing gives Savoy.
    vm.runInContext(mapArea(6, 45, 7, 46), context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(3);
    expect(vm.runInContext('activeValley', context)).toBe('all');
    expect(vm.runInContext('activeRegion', context)).toBe('all');
  });

  test('the map view is named by what it shows, not by the area it replaced', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    vm.runInContext(mapArea(6, 45, 7, 46), context);
    // Panning to Savoy must not leave the heading reading "Val Gardena", and
    // "Map area" is true without saying anything: the place holding every
    // trail in view is the answer to where you are looking.
    expect(vm.runInContext('liLocationContextLabel()', context)).toBe('Savoy · on the map');
    expect(vm.runInContext('liRecommendationLocationPhrase()', context)).toBe('in Savoy');
    // Ranked by how many of the view's trails each area holds, so the busiest
    // is both the name above and the first place offered under "Change".
    expect(vm.runInContext('liAreasInView(4).map(a => a.label)', context))
      .toEqual(['Maurienne', 'Tarentaise – Vanoise', 'Chamonix – Mont Blanc']);
  });

  // The screenshot this pins: zoomed out over the Alps, the headline read
  // "in Alta Pusteria" -- the busiest valley in view -- above a list of every
  // trail from Savoy to Friuli. The headline names only a place that holds
  // every trail the map and the list are showing.
  test('the headline names the map view only by a place that holds all of it', async () => {
    const context = loadHomepageContext(sampleTrails);
    const headlineArea = () => document.querySelector('#liToolbarGreeting [data-li-head="area"]').textContent;
    const rows = () => document.querySelectorAll('#returningTrailList .li-row').length;

    // The whole Alps: Savoy and the Dolomites both in view.
    vm.runInContext(mapArea(5, 44, 13, 48), context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(rows()).toBe(5);
    expect(headlineArea()).toBe('in the map view');
    expect(vm.runInContext('liLocationContextLabel()', context)).toBe('The map view');

    // Two Dolomites valleys: the region, not the busier of the two.
    vm.runInContext(mapArea(11, 46, 12, 47), context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(rows()).toBe(2);
    expect(headlineArea()).toBe('in the Dolomites');

    // Val Gardena alone: the valley.
    vm.runInContext(mapArea(11.5, 46.5, 11.8, 46.7), context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(rows()).toBe(1);
    expect(headlineArea()).toBe('in Val Gardena');
  });

  test('a map view with no catalogue area in it still says it is the map', () => {
    const context = loadHomepageContext(sampleTrails);
    // Mid-Atlantic: no trail, so there is no area to name.
    vm.runInContext(mapArea(-40, 30, -35, 35), context);
    expect(vm.runInContext('liAreasInView(4)', context)).toEqual([]);
    expect(vm.runInContext('liLocationContextLabel()', context)).toBe('The map view');
    expect(vm.runInContext('liRecommendationLocationPhrase()', context)).toBe('in the map view');
  });

  // A map area is where you are looking, not where you walk: remembering it
  // would greet the owner with a viewport next visit, and erase the stored area.
  test('a map area is not remembered, and does not erase the area it replaced', async () => {
    const context = loadHomepageContext(sampleTrails);
    // The shared harness stubs storage to a no-op, so this test brings a real
    // one: whether a map area quietly erases the stored area is the whole point.
    // A chosen area is kept between visits, so it lives in localStorage.
    const store = new Map();
    context.localStorage = {
      getItem: key => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => { store.set(key, String(value)); },
      removeItem: key => { store.delete(key); },
    };
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, context);
    const stored = vm.runInContext('localStorage.getItem(LI_AREA_STORAGE_KEY)', context);
    expect(stored).toContain('Val Gardena');
    vm.runInContext(mapArea(6, 45, 7, 46), context);
    // Still the typed area, untouched, so going back to the page comes back to it.
    expect(vm.runInContext('localStorage.getItem(LI_AREA_STORAGE_KEY)', context)).toBe(stored);
  });

  // A map area is applied by a click handler that lives inside the map setup,
  // so these seed the button exactly as that handler leaves it and then take a
  // door out. The bug they pin: the doors nulled the bounds but not the button,
  // so it sat over the new location still offering to clear a map area, and
  // pressing it framed a new one instead.
  const pinMapArea = context => {
    vm.runInContext(`liContextBeforeMapArea = liLocationContext;`, context);
    vm.runInContext(mapArea(6, 45, 7, 46), context);
    const button = document.getElementById('liSearchThisArea');
    button.hidden = false;
    button.classList.add('is-clear');
    button.textContent = 'Clear map area';
  };
  const areaButtonState = () => {
    const button = document.getElementById('liSearchThisArea');
    return button.hidden ? 'hidden' : button.textContent + (button.classList.contains('is-clear') ? ' [clear]' : '');
  };
  const inValGardena = `liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
    valley:"Val Gardena", label:"Val Gardena" });`;

  test('choosing a place after a map area takes the clear button with it', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(inValGardena, context);
    pinMapArea(context);
    expect(areaButtonState()).toBe('Clear map area [clear]');
    // The door #438 opened: a place typed into the search.
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val di Fassa", label:"Val di Fassa" });`, context);
    expect(vm.runInContext('liLocationContextLabel()', context)).toBe('Val di Fassa');
    expect(areaButtonState()).toBe('hidden');
    expect(vm.runInContext('liContextBeforeMapArea', context)).toBeNull();
  });

  test('"Show all" after a map area takes the clear button with it', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(inValGardena, context);
    pinMapArea(context);
    vm.runInContext('liSetLocationContext(liDefaultLocationContext());', context);
    expect(areaButtonState()).toBe('hidden');
    expect(vm.runInContext('liContextBeforeMapArea', context)).toBeNull();
  });

  // The map area counts as a filter, so "Reset filters" clears it. It is also
  // the location, so clearing it has to hand the location back -- otherwise the
  // heading still reads "Map area" with nothing framed, and the button that
  // offered the way out is gone.
  test('resetting the filters hands back the area the map area replaced', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext(inValGardena, context);
    pinMapArea(context);
    expect(vm.runInContext('liLocationContextLabel()', context)).toBe('Savoy · on the map');
    vm.runInContext('liResetAllFilters();', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(vm.runInContext('liLocationContextLabel()', context)).toBe('Val Gardena');
    expect(vm.runInContext('liViewIsTheFilter()', context)).toBe(false);
    expect(areaButtonState()).toBe('hidden');
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(1);
  });

  test('hides multi-day itineraries by default and reveals them with the Duration filter', async () => {
    const withLongRoute = sampleTrails.concat([
      { id: 'alpago', name: 'Sentiero Alpago Natura', region: 'dolomites', valley: 'Val Gardena', area: 'Alpago', lat: 46.15, lng: 12.35, curated: false, distance: 71.2, elevation: 3200, hours: 22, terrainType: 'Rocky', safetyLevel: 'moderate' },
    ]);
    const context = loadHomepageContext(withLongRoute);
    vm.runInContext('activeCountry = "all"; activeRegion = "all"; activeValley = "all"; liQuery = "";', context);
    // Default day-hike view: the 71 km route is out, the five day hikes remain.
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(5);
    expect(document.body.textContent).not.toContain('Sentiero Alpago Natura');
    // Switching Duration to multi-day shows only the long itinerary.
    vm.runInContext('liFilters.duration = "multi";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(1);
    expect(document.querySelector('#returningTrailList .li-row-name').textContent).toBe('Sentiero Alpago Natura');
  });

  test('the Duration chip counts as active only when set to multi-day', () => {
    const context = loadHomepageContext(sampleTrails);
    expect(vm.runInContext('liFilters.duration', context)).toBe('day');
    const baseCount = vm.runInContext('liActiveFilterCount()', context);
    vm.runInContext('liFilters.duration = "multi";', context);
    expect(vm.runInContext('liActiveFilterCount()', context)).toBe(baseCount + 1);
  });

  test('turns the active dog into useful greeting and ranking context', () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('renderLiToolbarContext({ name: "Eddie", breed: "Podenco Andaluz" });', context);
    expect(document.getElementById('liDogCtxName').textContent).toBe('Eddie');
    expect(document.getElementById('liDogCtxBreed').textContent).toBe('Podenco Andaluz');
    expect(document.getElementById('liDogCtxBreed').hidden).toBe(false);
    expect(document.getElementById('liDogCtxBreed').getAttribute('href')).toBe('guides/breed-group-caveats.html');
    expect(document.getElementById('liToolbarGreeting').textContent).toBe('Where are we going today, Eddie?');
  });

  test('keeps the cached active dog when a profile read transiently returns null', async () => {
    const context = loadHomepageContext(sampleTrails);
    context.localStorage.getItem = key => key === 'dolopaws-profile-summary'
      ? JSON.stringify({ hasProfile:true, activeDogId:'teo', name:'Teo', dogs:[{ id:'teo', name:'Teo', breed:'Mutt', fitness:'moderate' }] })
      : null;
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.getElementById('liAccountName').textContent).toBe('Teo');
    expect(document.getElementById('liDogCtxName').textContent).toBe('Teo');
    // "Strong option for Teo": the card's first line, a dot and words, no paw.
    const verdict = document.querySelector('#returningTrailList .li-verdict');
    expect(verdict.textContent).toMatch(/ for Teo$/);
    expect(verdict.querySelector('svg')).toBeNull();
    // The reasons are the card's own Why and Watch lines, not a tooltip of the
    // engine's sentences.
    expect(verdict.hasAttribute('title')).toBe(false);
    expect(document.querySelector('.li-match-reason')).toBeNull();
  });

  test('each dog card opens that dog in account.html, active or not', () => {
    const context = loadHomepageContext(sampleTrails);
    context.localStorage.getItem = key => key === 'dolopaws-profile-summary'
      ? JSON.stringify({ hasProfile:true, activeDogId:'teo', dogs:[
        { id:'teo', name:'Teo', breed:'Mutt', fitness:'moderate' },
        { id:'eddie', name:'Eddie', breed:'Podenco Andaluz', fitness:'high' },
      ] })
      : null;
    vm.runInContext('renderLiHeader({ id:"teo", name:"Teo", breed:"Mutt", fitness:"moderate" });', context);

    // A member with a dog has no separate manage link: the cards are it.
    expect(document.getElementById('liManageLink').hidden).toBe(true);
    expect(document.getElementById('liGreetManageLink').hidden).toBe(true);
    const rows = document.querySelectorAll('#liDogList .nav-dogmenu-row');
    rows[0].click();
    expect(context.location.href).toBe('account.html?dog=teo&next=%2F');
    rows[1].click();
    expect(context.location.href).toBe('account.html?dog=eddie&next=%2F');
  });

  test('keeps a set-up link for a member with no dog yet', () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('renderLiHeader(null);', context);
    expect(document.getElementById('liManageLink').hidden).toBe(false);
    expect(document.getElementById('liGreetManageLink').hidden).toBe(false);
  });

  test('a ?region deep link still scopes the list to that region', async () => {
    const context = loadHomepageContext(sampleTrails);
    // The dropdown is gone, but the underlying region state (set from a deep
    // link) still filters, so /?region=savoy opens on the Savoy trails.
    vm.runInContext('activeCountry = "FR"; activeRegion = "savoy"; activeValley = "all"; showingSavedOnly = false;', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(3);
  });

  test('an explicit catalogue test scope returns the full loaded catalogue', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('activeCountry = "all"; activeRegion = "all"; activeValley = "all"; showingSavedOnly = false;', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(5);
  });

  // A walk is planned in one place, so with nothing chosen the page opens on
  // one region -- the Dolomites when there is nothing to go on -- never on the
  // Dolomites and Savoy mixed. The list is there at once, with no gate.
  test('with nothing chosen it opens on one region, with no gate in front of it', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography();', context);
    await vm.runInContext('renderReturningHomepage(null);', context);

    expect(document.getElementById('liToolbar').hidden).toBe(false);
    const ids = [...document.querySelectorAll('#returningTrailList .li-row')].map(row => row.dataset.id).sort();
    expect(ids).toEqual(['pri', 'vag']);
    expect(document.getElementById('liLocationSummaryLabel').textContent).toBe('The Dolomites');
    expect(document.querySelector('[data-li-region="dolomites"]').getAttribute('aria-pressed')).toBe('true');
    expect(document.querySelector('[data-li-region="savoy"]').getAttribute('aria-pressed')).toBe('false');
    expect(document.querySelector('[data-li-region="savoy"] [data-li-region-count]').textContent).toBe('France · 3 trails');
    // The page's own pick is never remembered; only a reader's choice is.
    expect(context.sessionStorage.getItem('orma-home-selected-area-v1')).toBeNull();
  });

  // Opening one trail elsewhere used to move every later visit to its region:
  // having looked at Laghi di Fusine, a refresh opened on Friuli.
  test('with nothing chosen it opens on the Dolomites, whatever trail was looked at last', () => {
    const context = loadHomepageContext(sampleTrails);
    context.localStorage.getItem = key => (key === 'orma-recent-trails-v1'
      ? JSON.stringify([{ id:'tar', name:'Tarentaise Trail' }, { id:'vag', name:'Val Gardena Trail' }])
      : null);
    const opened = vm.runInContext('liLoadLocationContext()', context);
    expect(opened.region).toBe('dolomites');
    expect(opened.auto).toBe(true);
  });

  test('the whole catalogue is only for a link that asks for it', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('window.DoloPawsHomepageLocation.showAll();', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(5);
    expect(fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8')).not.toContain('All ORMA trails');
  });

  test('a typed place is offered before trails and becomes where the list looks', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    await vm.runInContext('renderReturningHomepage(null);', context);
    const search = document.getElementById('liSearch');
    search.value = 'Maur';
    vm.runInContext('liEnsureAreaChoices(); renderLiSearchSuggestions(null);', context);
    const place = document.querySelector('#liSearchSuggest .li-search-place');
    expect(place).not.toBeNull();
    expect(place.textContent).toContain('Maurienne');
    expect(place.textContent).toContain('Place');
    place.click();
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(document.getElementById('liLocationSummaryLabel').textContent).toBe('Maurienne');
    expect(document.getElementById('liLocationSummaryKick').textContent).toBe('Looking in');
    // A valley inside Savoy: neither whole region is marked as chosen.
    expect(document.querySelector('[data-li-region="savoy"]').getAttribute('aria-pressed')).toBe('false');
    expect(search.value).toBe('');

    // The place is a word in the headline, and pressing it is how you change it.
    const areaToken = document.querySelector('#liToolbarGreeting [data-li-head="area"]');
    expect(areaToken.textContent).toBe('in Maurienne');
    expect(document.querySelector('#liToolbarGreeting [data-li-head="day"]').textContent).toBe('today');

    // "Search a valley or town" goes to the search, which is always there.
    document.getElementById('liChangeLocationBtn').click();
    expect(document.activeElement).toBe(search);
  });

  test('current location limits recommendations to trails within 25 km', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('liLocationContext = { kind:"current", lat:46.57, lng:11.67, radiusKm:25 }; activeCountry="all"; activeRegion="all"; activeValley="all";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);

    expect(document.getElementById('liLocationSummaryLabel').textContent).toBe('Your location · within 25 km');
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(1);
    expect(document.querySelector('#returningTrailList .li-row-name').textContent).toBe('Val Gardena Trail');
  });

  test('a manually chosen valley becomes the geographic recommendation scope', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('liLocationContext = { kind:"area", region:"savoy", valley:"Maurienne", label:"Maurienne" }; activeCountry="FR"; activeRegion="savoy"; activeValley="Maurienne";', context);
    await vm.runInContext('renderReturningHomepage(null);', context);

    expect(document.getElementById('liLocationSummaryLabel').textContent).toBe('Maurienne');
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(1);
    expect(document.querySelector('#returningTrailList .li-row-name').textContent).toBe('Maurienne Trail');
  });

  test('shows Alta Pusteria without the Tre Cime qualifier in homepage location copy', async () => {
    const altaPusteriaTrail = {
      ...sampleTrails[0],
      id:'alta-pusteria',
      name:'Alta Pusteria Trail',
      valley:'Alta Pusteria – Tre Cime',
    };
    const context = loadHomepageContext([altaPusteriaTrail]);
    vm.runInContext('liEnsureAreaChoices(); liLocationContext = { kind:"area", country:"IT", region:"dolomites", valley:"Alta Pusteria – Tre Cime", label:"Alta Pusteria – Tre Cime" }; activeCountry="IT"; activeRegion="dolomites"; activeValley="Alta Pusteria – Tre Cime";', context);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);

    const areaLabels = vm.runInContext('liAreaChoices.map(choice => choice.label)', context);
    expect(areaLabels).toContain('Alta Pusteria');
    expect(areaLabels).not.toContain('Alta Pusteria – Tre Cime');
    expect(document.getElementById('liLocationSummaryLabel').textContent).toBe('Alta Pusteria');
    expect(document.getElementById('returningHeading').textContent).toMatch(/^Walks for Teo in Alta Pusteria /);
    expect(document.getElementById('returningHeading').textContent).not.toContain('Tre Cime');
  });

  // The headline names the scope itself, so there is no line under it: "in
  // Alta Pusteria" for an area, "in the Dolomites" for a region.
  test('the headline names the scope, with no line under it', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('liEnsureAreaChoices(); liLocationContext = { kind:"area", country:"IT", region:"dolomites", valley:"Alta Pusteria – Tre Cime", label:"Alta Pusteria – Tre Cime" };', context);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);
    expect(document.querySelector('#liToolbarGreeting [data-li-head="area"]').textContent).toBe('in Alta Pusteria');

    vm.runInContext('liLocationContext = liDefaultLocationContext();', context);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);
    expect(document.querySelector('#liToolbarGreeting [data-li-head="area"]').textContent).toBe('in the Dolomites');
    expect(fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8')).not.toContain('liToolbarDogContext');
  });

  // The v1 key in localStorage dates from weeks ago and is not this choice.
  test('a new visit forgets an area kept by an older version', () => {
    const context = loadHomepageContext(sampleTrails);
    const durable = new Map([['orma-home-selected-area-v1', JSON.stringify({ kind:'area', country:'IT', region:'dolomites', valley:'Alta Pusteria – Tre Cime', label:'Alta Pusteria – Tre Cime' })]]);
    context.localStorage = {
      getItem: key => (durable.has(key) ? durable.get(key) : null),
      setItem: (key, value) => { durable.set(key, String(value)); },
      removeItem: key => { durable.delete(key); },
    };
    expect(vm.runInContext('liLoadLocationContext().label', context)).toBe('The Dolomites');
    expect(durable.has('orma-home-selected-area-v1')).toBe(false);
  });

  // A page load with this browser's storage: localStorage carries over, and a
  // new visit (a new tab, the app reopened) brings a fresh sessionStorage.
  const storageFrom = map => ({
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); },
    removeItem: key => { map.delete(key); },
  });
  const loadPage = (local, session) => {
    const context = loadHomepageContext(sampleTrails);
    context.localStorage = storageFrom(local);
    context.sessionStorage = storageFrom(session);
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    return context;
  };

  test('a region picked in the headline survives a refresh and a new visit', async () => {
    const local = new Map([['orma-recent-trails-v1', JSON.stringify([{ id:'tar', name:'Tarentaise Trail' }])]]);
    const session = new Map();
    const first = loadPage(local, session);
    expect(vm.runInContext('activeRegion', first)).toBe('dolomites');
    document.querySelector('[data-li-region="savoy"]').click();
    expect(vm.runInContext('activeRegion', first)).toBe('savoy');

    const refreshed = loadPage(local, session);
    expect(vm.runInContext('activeRegion', refreshed)).toBe('savoy');
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', refreshed);
    expect(document.querySelector('#liToolbarGreeting [data-li-head="area"]').textContent).toBe('in Savoy');

    const nextVisit = loadPage(local, new Map());
    expect(vm.runInContext('liLocationContext.label', nextVisit)).toBe('Savoy');
    expect(vm.runInContext('activeRegion', nextVisit)).toBe('savoy');
  });

  // Country, Region and Valley sit beside the search, as on Trails and
  // Collections; the headline only reads the place they set.
  test('the visible pickers set the place, and All countries shows every trail', async () => {
    const context = loadPage(new Map(), new Map());
    const country = document.getElementById('liCountrySelect');
    const region = document.getElementById('liRegionSelect');
    const valley = document.getElementById('liValleySelect');
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);
    expect([country.value, region.value, valley.value]).toEqual(['IT', 'dolomites', 'all']);

    // Regions follow the country: Savoy is offered once France is chosen.
    expect([...region.options].map(option => option.value)).not.toContain('savoy');
    country.value = 'FR';
    country.dispatchEvent(new window.Event('change'));
    expect(vm.runInContext('activeRegion', context)).toBe('all');
    region.value = 'savoy';
    region.dispatchEvent(new window.Event('change'));
    expect(vm.runInContext('activeRegion', context)).toBe('savoy');
    expect(country.value).toBe('FR');
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);
    const place = document.querySelector('#liToolbarGreeting [data-li-head="area"]');
    // The place is pressed to open Where to look (Country, Region, Valley).
    expect(place.tagName).toBe('BUTTON');
    expect(place.textContent).toBe('in Savoy');
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(3);

    country.value = 'all';
    country.dispatchEvent(new window.Event('change'));
    expect([region.value, valley.value]).toEqual(['all', 'all']);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(5);
  });

  test('a valley chosen during the visit is kept, and a reset goes back to the Dolomites', () => {
    const local = new Map();
    const session = new Map();
    const first = loadPage(local, session);
    vm.runInContext(`liSetLocationContext({ kind:"area", country:"IT", region:"dolomites",
      valley:"Val Gardena", label:"Val Gardena" });`, first);
    expect(vm.runInContext('liLoadLocationContext().label', loadPage(local, new Map()))).toBe('Val Gardena');

    // "Show all" and a ?region= link are passing views, not a new choice.
    vm.runInContext('window.DoloPawsHomepageLocation.showAll();', first);
    expect(vm.runInContext('liLoadLocationContext().label', loadPage(local, new Map()))).toBe('Val Gardena');

    vm.runInContext('liResetLocationContext();', first);
    expect(vm.runInContext('liLoadLocationContext().label', loadPage(local, new Map()))).toBe('The Dolomites');
  });

  test('a choice kept under the per-visit key is carried over to the durable one', () => {
    const local = new Map();
    const session = new Map([['orma-home-selected-area-v1', JSON.stringify({ kind:'area', country:'FR', region:'savoy', valley:'all', label:'Savoy' })]]);
    expect(vm.runInContext('activeRegion', loadPage(local, session))).toBe('savoy');
    expect(session.has('orma-home-selected-area-v1')).toBe(false);
    expect(vm.runInContext('activeRegion', loadPage(local, new Map()))).toBe('savoy');
  });

  // Location already allowed moves the page to "near you" when ORMA has a
  // trail there; far from every trail it opens on the nearer region instead.
  test('a granted location opens near you, or else stays on the Dolomites', async () => {
    const at = (lat, lng) => {
      const context = loadHomepageContext(sampleTrails);
      context.navigator.geolocation = { getCurrentPosition: success => success({ coords:{ latitude:lat, longitude:lng } }) };
      context.navigator.permissions = { query: jest.fn(() => Promise.resolve({ state:'granted' })) };
      vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
      return context;
    };
    const london = at(51.5, -0.12);
    await new Promise(resolve => setTimeout(resolve, 0));
    // Chamonix is nearer London than any Dolomites trail, but nobody chose it.
    expect(vm.runInContext('liLocationContext.region', london)).toBe('dolomites');
    expect(vm.runInContext('liLocationContext.kind', london)).toBe('area');

    const gardena = at(46.57, 11.67);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(vm.runInContext('liLocationContext.kind', gardena)).toBe('current');
  });

  test('searching for a destination sets a complete recommendation scope', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    const search = document.getElementById('liSearch');
    search.value = 'Savoy';
    vm.runInContext('liEnsureAreaChoices(); renderLiSearchSuggestions(null);', context);
    const place = [...document.querySelectorAll('#liSearchSuggest .li-search-place')].find(option => option.textContent.includes('Savoy'));
    expect(place).not.toBeUndefined();
    place.click();
    await Promise.resolve();
    expect(document.getElementById('liLocationSummaryLabel').textContent).toBe('Savoy');
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(3);
  });

  // One switch hides every card's reasons, and the choice is remembered; each
  // card's own toggle still opens that card.
  test('every card shows its Why and Watch, with no toggle and no Hide reasons switch', async () => {
    const dolomitesFive = Array.from({ length: 5 }, (_, i) => ({
      id: `dol${i}`, name: `Dolomite Trail ${i}`, region: 'dolomites', valley: 'Val Gardena',
      area: 'Ortisei', lat: 46.57 + i / 100, lng: 11.67, curated: true, distance: 6,
      elevation: 320, hours: 3, terrainType: 'Mixed', safetyLevel: 'low-risk',
    }));
    const context = loadHomepageContext(dolomitesFive);
    const store = new Map();
    context.localStorage.setItem = (key, value) => { store.set(key, String(value)); };
    context.localStorage.removeItem = key => { store.delete(key); };
    context.recommendTrail.mockImplementation(() => ({
      scoringVersion:'1.6.0', score:86, category:'recommended', confidence:'high',
      positiveReasons:[{ message:'The distance suits Teo’s normal range.' }],
      cautions:[{ message:'Bring water for the exposed middle section.' }],
      hardStops:[], unknowns:[],
    }));
    vm.runInContext('liLocationContext = { kind:"area", country:"IT", region:"dolomites", valley:"all", label:"Dolomites" }; liApplyLocationGeography();', context);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);
    // Cards A: every card says its Why and Watch, one line each, with nothing
    // to open or close and no switch to hide them.
    const panels = [...document.querySelectorAll('#returningTrailList .li-answer-explanation')];
    expect(panels).toHaveLength(5);
    expect(panels.every(panel => !panel.hidden)).toBe(true);
    expect(document.querySelector('[data-why-toggle]')).toBeNull();
    expect(document.getElementById('liReasonsToggle')).toBeNull();
    expect(store.has('orma-home-reasons-hidden-v1')).toBe(false);
  });

  test('Sort is a menu: choosing names the choice and re-sorts', async () => {
    const context = loadHomepageContext(sampleTrails);
    const button = document.getElementById('liSortBtn');
    const menu = document.getElementById('liSortMenu');
    button.click();
    expect(menu.hidden).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    menu.querySelector('[data-li-sort="distance"]').click();
    expect(menu.hidden).toBe(true);
    expect(vm.runInContext('sortKey', context)).toBe('distance');
    expect(document.getElementById('liSortValue').textContent).toBe('Shortest');
    expect(menu.querySelector('[data-li-sort="distance"]').getAttribute('aria-checked')).toBe('true');
    expect(menu.querySelector('[data-li-sort="match"]').getAttribute('aria-checked')).toBe('false');
  });

  test('leads with three explained top picks and keeps alternatives compact', async () => {
    // Five in-scope trails so the three top picks and compact alternatives
    // both render.
    const dolomitesFive = Array.from({ length: 5 }, (_, i) => ({
      id: `dol${i}`, name: `Dolomite Trail ${i}`, region: 'dolomites', valley: 'Val Gardena',
      area: 'Ortisei', lat: 46.57 + i / 100, lng: 11.67, curated: true, distance: 6,
      elevation: 320, hours: 3, terrainType: 'Mixed', safetyLevel: 'low-risk',
    }));
    const context = loadHomepageContext(dolomitesFive);
    context.recommendTrail.mockImplementation(() => ({
      scoringVersion:'1.6.0', score:86, category:'recommended', confidence:'high',
      positiveReasons:[{ message:'The distance suits Teo’s normal range.' }],
      cautions:[{ message:'Bring water for the exposed middle section.' }],
      hardStops:[], unknowns:[],
    }));
    vm.runInContext('liLocationContext = { kind:"area", country:"IT", region:"dolomites", valley:"all", label:"Dolomites" };', context);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);

    expect(document.getElementById('returningHeading').textContent).toMatch(/^Walks for Teo in Dolomites /);
    const rows = document.querySelectorAll('#returningTrailList .li-row');
    // The first three are co-equal, fully explained answer cards.
    expect([...rows].slice(0, 3).every(row => row.classList.contains('li-row--answer'))).toBe(true);
    expect(document.querySelectorAll('#returningTrailList .li-row--answer')).toHaveLength(3);
    // Compact cards (owner, 4 Dec 2026): one line under the facts, always
    // shown: the Watch, or the Why when there is nothing to watch.
    const panels = [...document.querySelectorAll('.li-answer-explanation')];
    expect(panels).toHaveLength(5);
    expect(panels.every(panel => !panel.hidden)).toBe(true);
    expect(document.querySelector('[data-why-toggle]')).toBeNull();
    expect(panels[0].querySelectorAll('.li-answer-check')).toHaveLength(1);
    expect(panels[0].querySelector('.li-answer-verdict')).toBeNull();
    expect(panels[0].textContent).not.toContain('What to know today');
    // No button row on the website: the whole card opens the trail, Save is
    // the heart on the photo, the photo finds it on the map.
    expect(rows[0].querySelector('.li-card-actions')).toBeNull();
    expect(rows[0].querySelector('.li-card-photo .li-heart.save-btn').getAttribute('aria-label')).toMatch(/^Save /);
    expect(document.querySelector('.li-answer-open')).toBeNull();
    expect(document.querySelector('#returningTrailList .li-row-bar')).toBeNull();
    // One facts line, its labels kept for screen readers.
    expect(rows[0].querySelector('.li-facts-line').textContent).toMatch(/^Distance: \S+ km.* · Climb: \d+ m up · Time: /);
    const styles = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
    expect(styles).not.toMatch(/\.locate-btn[{:]/);
    // The alternatives heading follows the three picks, before the fourth card.
    expect(document.querySelector('.li-alternatives-heading').textContent).toContain('Other options for Teo');
    expect(rows[3].classList.contains('li-row--answer')).toBe(false);
    expect([...rows].map(row => row.dataset.rank)).toEqual(['1', '2', '3', '4', '5']);
    expect(document.querySelector('.li-verdict').textContent).toBe('Strong option for Teo');
    // Confidence left the verdict column for the evidence line, and "High
    // confidence" is not said beside "Verified by ORMA" because it is the
    // same statement twice. A caveat still appears; an agreement does not.
    expect(document.querySelector('.li-match-confidence')).toBeNull();
    const trust = document.querySelector('.li-row-trust').textContent;
    // The trail page's words, so a card and its trail agree.
    expect(trust).toContain('Verified by ORMA');
    expect(trust).not.toContain('route-audited');
    expect(trust).not.toContain('Based on detailed trail data');
    expect(document.querySelector('.li-row--answer').textContent).not.toContain('86%');
  });

  // The card used to set "Why it fits Teo" (five bullets of equal weight)
  // beside "What to know today" (often one line that was not about today). It
  // is skimmed in a list of a dozen, so it now says one verdict line and the
  // one or two things to check; the trail page has the row-by-row breakdown.
  const answerCard = async recommendation => {
    const context = loadHomepageContext(sampleTrails);
    context.recommendTrail.mockImplementation(() => recommendation);
    vm.runInContext('liLocationContext = { kind:"area", country:"FR", region:"savoy", valley:"all", label:"Savoy" }; liApplyLocationGeography();', context);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);
    return document.querySelector('.li-answer-explanation');
  };

  test('a strong option says its Watch line, or its Why with nothing to watch', async () => {
    const positives = [
      { code:'trail.terrain.within-tolerance', message:'Terrain is fine.' },
      { code:'trail.distance.within-range', message:'Distance is within range.', vars:{ distance:'3.6' } },
      { code:'trail.ascent.within-range', message:'Ascent is within range.', vars:{ ascent:'39' } },
      { code:'trail.exposure.none-known', message:'No exposed section.' },
      { code:'trail.surface-hazards.none-known', message:'No recorded surface hazards.' },
      { code:'trail.dog-access.leash', message:'Dogs allowed on a leash.' },
      { code:'conditions.heat.low', message:'Temperatures are low today.' },
    ];
    const panel = await answerCard({
      scoringVersion:'1.6.0', score:86, category:'strong-option', confidence:'high',
      positiveReasons:positives, factors:positives.map(entry => ({ ...entry, impact:0 })),
      cautions:[{ message:'No confirmed water on the route, so carry it all.' }, { message:'Busy at weekends.' }],
      hardStops:[], unknowns:[],
    });
    // A compact card has one line: with something to watch, that is it.
    expect(panel.querySelector('.li-answer-verdict')).toBeNull();
    expect([...panel.querySelectorAll('.li-answer-check')].map(line => line.textContent))
      .toEqual(['Watch: No confirmed water on the route, so carry it all.']);
    expect(panel.querySelector('ul')).toBeNull();

    // Nothing to watch: the line says why it fits instead. Three facts at
    // most, however many positives there are; the distance is in the facts
    // above, so the Why starts after it.
    const calm = await answerCard({
      scoringVersion:'1.6.0', score:86, category:'strong-option', confidence:'high',
      positiveReasons:positives, factors:positives.map(entry => ({ ...entry, impact:0 })),
      cautions:[], hardStops:[], unknowns:[],
    });
    expect(calm.querySelector('.li-answer-verdict').textContent)
      .toBe('Why: a gentle 39 m climb and no slopes too steep.');
    expect(calm.querySelector('.li-answer-verdict .li-answer-tag.is-fit').textContent).toBe('Why:');
    expect(calm.querySelector('.li-answer-check')).toBeNull();
  });

  test('a Not recommended card asks why not, and never says it fits', async () => {
    const panel = await answerCard({
      scoringVersion:'1.6.0', score:49, category:'not-recommended', confidence:'high',
      positiveReasons:[{ code:'trail.terrain.within-tolerance', message:'Terrain is fine.' }],
      factors:[
        { code:'trail.heat.high', message:'Runs warm.', impact:-10 },
        { code:'trail.terrain.within-tolerance', message:'Terrain is fine.', impact:0 },
      ],
      cautions:[{ message:'This route runs warm.' }],
      hardStops:[], unknowns:[
        { code:'trail.shade.unknown', message:'Shade unknown.' },
        { code:'trail.dog-access.unknown', message:'Dog access unknown.' },
      ],
    });
    // No verdict line under a verdict that says no: its reasons are the cautions.
    expect(panel.querySelector('.li-answer-verdict')).toBeNull();
    // Cautions only: no unknown is a watch line, the dog rules included.
    expect([...panel.querySelectorAll('.li-answer-check')].map(line => line.textContent))
      .toEqual(['Watch: This route runs warm.']);
    expect(panel.textContent).not.toMatch(/dog rules/i);
    expect(document.body.textContent).not.toContain('Why it fits Teo');
    expect(panel.textContent).not.toContain('Why:');
  });

  test('a future date is reflected in the recommendation instead of being labelled today', async () => {
    const context = loadHomepageContext(sampleTrails);
    vm.runInContext('liLocationContext = { kind:"area", country:"FR", region:"savoy", valley:"all", label:"Savoy" }; liSetWalkDate(liDateOffsetIso(1));', context);
    await vm.runInContext('renderReturningHomepage({ name:"Teo" });', context);

    expect(document.getElementById('returningHeading').textContent).toMatch(/^Walks for Teo in Savoy /);
    expect(document.getElementById('returningHeading').textContent).not.toContain(' today');
    expect(document.getElementById('liRecommendationDate').value).toBe(vm.runInContext('liDateOffsetIso(1)', context));
  });

  test('asks for location once on a first visit, and explains a refusal without blocking the list', async () => {
    const context = loadHomepageContext(sampleTrails);
    const getCurrentPosition = jest.fn();
    context.navigator.geolocation = { getCurrentPosition };
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    await vm.runInContext('renderReturningHomepage(null);', context);

    // The homepage follows where the reader is: with nothing chosen, a first
    // visit asks once, and the list is there while the browser waits.
    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(2);
    const nudge = document.getElementById('liLocationNudge');
    getCurrentPosition.mock.calls[0][1]({ code:1 });
    expect(nudge.hidden).toBe(false);
    expect(document.getElementById('liLocationNudgeTitle').textContent).toContain('Location is off');
    expect(document.getElementById('liLocationNudgeBtn').hidden).toBe(true);
    expect(document.getElementById('liToolbar').hidden).toBe(false);
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(2);

    // Not again in the same visit.
    await vm.runInContext('liProbeLocationPermission();', context);
    expect(getCurrentPosition).toHaveBeenCalledTimes(1);

    // A granted position narrows the list and retires the offer.
    document.getElementById('liNearMeBtn').click();
    const onSuccess = getCurrentPosition.mock.calls[1][0];
    onSuccess({ coords:{ latitude:46.57, longitude:11.67 } });
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(document.getElementById('liLocationSummaryLabel').textContent).toBe('Your location · within 25 km');
    expect(nudge.hidden).toBe(true);
  });

  test('somewhere ORMA does not cover keeps the Dolomites and says how far the nearest walk is', async () => {
    const context = loadHomepageContext(sampleTrails);
    const getCurrentPosition = jest.fn();
    context.navigator.geolocation = { getCurrentPosition };
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    await vm.runInContext('renderReturningHomepage(null);', context);
    const rowsBefore = document.querySelectorAll('#returningTrailList .li-row').length;

    // London: nothing within reach.
    getCurrentPosition.mock.calls[0][0]({ coords:{ latitude:51.5, longitude:-0.12 } });
    await new Promise(resolve => setTimeout(resolve, 0));
    const nudge = document.getElementById('liLocationNudge');
    expect(nudge.hidden).toBe(false);
    expect(nudge.dataset.state).toBe('out-of-range');
    expect(document.getElementById('liLocationNudgeTitle').textContent).toBe('ORMA isn’t in your area yet');
    expect(document.getElementById('liLocationNudgeDetail').textContent).toMatch(/^The nearest ORMA walk is [\d,.]+ km away\./);
    expect(document.getElementById('liLocationNudgeBtn').hidden).toBe(true);
    expect(vm.runInContext('liLocationContext.kind', context)).toBe('area');
    expect(document.querySelectorAll('#returningTrailList .li-row')).toHaveLength(rowsBefore);

    // Near me from there does not empty the list either.
    document.getElementById('liNearMeBtn').click();
    getCurrentPosition.mock.calls[1][0]({ coords:{ latitude:51.5, longitude:-0.12 } });
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(vm.runInContext('liLocationContext.kind', context)).toBe('area');
    expect(nudge.dataset.state).toBe('out-of-range');

    // Picking a place answers it.
    vm.runInContext('liSetLocationContext({ kind:"area", country:"FR", region:"savoy", valley:"all", label:"Savoy" });', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(nudge.hidden).toBe(true);
  });

  test('dismissing the location offer sticks past the tab closing', async () => {
    // Closing it is an answer, not a mood. A session-scoped dismissal asked
    // again every time ORMA was opened, which is how an offer becomes nagging.
    const context = loadHomepageContext(sampleTrails);
    const store = new Map();
    context.localStorage = {
      getItem: key => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => { store.set(key, String(value)); },
      removeItem: key => { store.delete(key); },
    };
    const sessionWrites = [];
    context.sessionStorage = {
      getItem: () => null,
      setItem: (key, value) => { sessionWrites.push(key); },
      removeItem: () => {},
    };
    context.navigator.geolocation = { getCurrentPosition: jest.fn() };
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    await vm.runInContext('renderReturningHomepage(null);', context);

    const nudge = document.getElementById('liLocationNudge');
    expect(nudge.hidden).toBe(false);
    document.getElementById('liLocationNudgeDismiss').click();
    expect(nudge.hidden).toBe(true);

    // Written where it outlives the tab, and nowhere that does not.
    const key = vm.runInContext('LI_LOCATION_NUDGE_DISMISSED_KEY', context);
    expect(store.get(key)).toBe('1');
    expect(sessionWrites).not.toContain(key);

    // A fresh visit with the same durable store leaves it dismissed.
    expect(vm.runInContext('liLocationNudgeDismissed()', context)).toBe(true);
  });

  test('asking for Near me on purpose undoes a past dismissal', async () => {
    // The way back for anyone who changes their mind, and the reason a
    // permanent dismissal is not a dead end.
    const context = loadHomepageContext(sampleTrails);
    const store = new Map();
    context.localStorage = {
      getItem: key => (store.has(key) ? store.get(key) : null),
      setItem: (key, value) => { store.set(key, String(value)); },
      removeItem: key => { store.delete(key); },
    };
    context.navigator.geolocation = { getCurrentPosition: jest.fn() };
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    await vm.runInContext('renderReturningHomepage(null);', context);

    document.getElementById('liLocationNudgeDismiss').click();
    const key = vm.runInContext('LI_LOCATION_NUDGE_DISMISSED_KEY', context);
    expect(store.get(key)).toBe('1');

    // Near me moved from the Explore menu to the location summary,
    // beside Change and Show all. The behaviour is unchanged.
    document.getElementById('liNearMeBtn').click();
    expect(store.has(key)).toBe(false);
  });

  test('a permission already granted is used quietly, unless a place was chosen', async () => {
    const context = loadHomepageContext(sampleTrails);
    const getCurrentPosition = jest.fn();
    context.navigator.geolocation = { getCurrentPosition };
    context.navigator.permissions = { query: jest.fn(() => Promise.resolve({ state:'granted' })) };
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(getCurrentPosition).toHaveBeenCalledTimes(1);

    const saved = loadHomepageContext(sampleTrails);
    const getSavedPosition = jest.fn();
    saved.navigator.geolocation = { getCurrentPosition:getSavedPosition };
    saved.navigator.permissions = { query: jest.fn(() => Promise.resolve({ state:'granted' })) };
    vm.runInContext('liLocationContext = { kind:"area", country:"FR", region:"savoy", valley:"all", label:"Savoy" }; initLoggedInShell();', saved);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(getSavedPosition).not.toHaveBeenCalled();
  });

  test('a Near me tap carried over from another page asks for the position once', async () => {
    const context = loadHomepageContext(sampleTrails);
    const getCurrentPosition = jest.fn();
    context.navigator.geolocation = { getCurrentPosition };
    context.location.href = 'https://app-orma.com/?near=1&view=returning';
    context.location.search = '?near=1&view=returning';
    const replaceState = jest.fn();
    context.window.history = { state:null, replaceState };
    vm.runInContext('liLocationContext = liLoadLocationContext(); liApplyLocationGeography(); initLoggedInShell();', context);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(getCurrentPosition).toHaveBeenCalledTimes(1);
    // Read once: the address loses the intent, and keeps everything else.
    expect(replaceState).toHaveBeenCalledWith(null, '', '/?view=returning');
  });

  test('the dog menu lists the last trails opened, newest first', () => {
    const context = loadHomepageContext(sampleTrails);
    const recent = JSON.stringify([
      { id:'vag', name:'Val Gardena Trail', area:'Val Gardena', at:2 },
      { id:'mau', name:'Maurienne Trail', area:'Maurienne', at:1 },
    ]);
    context.localStorage.getItem = key => (key === 'orma-recent-trails-v1' ? recent : null);
    vm.runInContext('liRenderRecentTrails();', context);
    const links = Array.from(document.querySelectorAll('#liRecentList a'));
    // One row each: the name on its own line, the area under it.
    expect(links.map(link => link.querySelector('.li-recent-name').textContent)).toEqual(['Val Gardena Trail', 'Maurienne Trail']);
    expect(links.map(link => link.querySelector('.li-recent-area').textContent)).toEqual(['Val Gardena', 'Maurienne']);
    expect(links[0].querySelector('.li-recent-thumb')).not.toBeNull();
    expect(links[0].getAttribute('href')).toBe('trail.html?id=vag');
    // Recently viewed is a shortlist of places, not a plan: a date is carried
    // only while one is set, and today is not a date worth carrying.
    vm.runInContext('liWalkDate = liDateOffsetIso(3);', context);
    vm.runInContext('liRenderRecentTrails();', context);
    expect(document.querySelector('#liRecentList a').getAttribute('href'))
      .toBe(`trail.html?id=vag&date=${vm.runInContext('liDateOffsetIso(3)', context)}`);
  });

});

describe('map-first returning homepage layout contract', () => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  const mobileCss = fs.readFileSync(path.join(__dirname, 'homepage-mobile.css'), 'utf8');
  const mobileJs = fs.readFileSync(path.join(__dirname, 'homepage-mobile.js'), 'utf8');

  test('integrates the greeting and one filters control into the compact toolbar', () => {
    expect(html).toContain('class="li-toolbar-greet"');
    expect(html).not.toContain('id="liToolbarDogContext"');
    expect(html).toContain('id="liFiltersWrap"');
    // The three geography dropdowns are replaced by the unified search box and
    // the map. Saved moves from the toolbar to a view tab beside Sort.
    expect(html).toContain('id="liNewBtn"');
    expect(html).toContain('id="liViewSaved"');
    expect(html).not.toContain('id="liCountryWrap"');
    expect(html).not.toContain('id="liRegionWrap"');
    expect(html).not.toContain('id="liValleyWrap"');
    expect(html).not.toContain('id="liSavedOnlyBtn"');
    expect(html).not.toContain('id="liShadeSeg"');
    expect(html).not.toContain('id="hpShadeSeg"');
    expect(html).toContain('id="liCollapseTrailsBtn"');
    expect(html).not.toContain('id="liShowTrailsBtn"');
    expect(html).not.toContain('id="liCollapseMapBtn"');
    expect(html).toContain('Tailored to');
    expect(html).toContain('id="liDogCtxBreed"');
    expect(html).not.toContain('id="liDogCtxBtn"');
    expect(html).not.toContain('Live GPS &amp; safety');
    expect(html).toContain('id="liSearchSuggest"');
    expect(html).not.toContain('id="liFiltersWrap" class="li-menuwrap li-mobile-only"');
    expect(css).toMatch(/\.li-greetbar\{\s*display:none;/);
    expect(css).toMatch(/\.li-chiprow\{display:none;/);
  });

  test('opens returning-home search results through the dynamic trail detail route', () => {
    const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    expect(script).toContain('renderLiSearchSuggestions(currentProfileForAdjust)');
    // Every door to a trail is built by one function now, so the return target
    // and the planned day cannot be attached to some of them and not others.
    expect(script).toContain('window.location.href = liTrailHref(trail.id);');
    // Compact cards dropped the Open trail button; the name and the card still use it.
    expect((script.match(/liTrailHref\(/g) || []).length).toBeGreaterThanOrEqual(6);
    expect(script).not.toContain("'trail.html?id=' + ");
    expect(script).not.toContain('focusMapOnTrail(trail.id, matches)');
    expect(script).not.toContain("search.addEventListener('focus', () => {\n      window.location.href = 'search.html");
  });

  test('keeps the public network neutral and uses match score for ORMA routes and markers', () => {
    const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    const routeLayerStart = script.indexOf("id: 'trail-paths-line'");
    const routeLayerEnd = script.indexOf("id: 'trail-paths-hit'", routeLayerStart);
    const routeLayer = script.slice(routeLayerStart, routeLayerEnd);
    const markerLayerStart = script.indexOf("id: 'trail-unclustered'");
    const markerLayer = script.slice(markerLayerStart);
    expect(routeLayer).toContain("'line-color': '#858D88'");
    expect(routeLayer).toContain("'line-color': ['case', lineEmphasis, catalogueMatchColour, otherColour]");
    expect(script).toContain("colour:window.ORMAMapStyle.matchColourExpression('score'),");
    expect(routeLayer).not.toContain("['get', 'safetyLevel']");
    expect(markerLayer).toContain("'circle-color': ['case', pinEmphasis, catalogueMatchColour,");
    expect(markerLayer).toContain("id: 'trail-rank-labels'");
    expect(markerLayer).toContain("'text-field': ['to-string', ['get', 'rank']]");
    expect(markerLayer).toContain("'text-font': global.ORMAMapStyle.FONT_BOLD");
    expect(script).toContain("const otherColour = settings.otherColour || '#9AA19C';");
    expect(script).toContain("tx('Where are we going today, {name}?', { name:profile.name })");
    // The line under the headline is gone; the headline names the scope.
    expect(script).not.toContain('Trails ranked for ${profile.name}\\u2019s needs');
    expect(script).not.toContain('trails scored`');
  });

  test('keeps Record walk in the discovery toolbar and defaults mobile results to the low snap', () => {
    const toolbarStart = html.indexOf('<div class="li-toolbar" id="liToolbar">');
    const record = html.indexOf('id="liRecordBtn"');
    const toolbarEnd = html.indexOf('<!-- ================= BODY:', toolbarStart);
    expect(record).toBeGreaterThan(toolbarStart);
    expect(record).toBeLessThan(toolbarEnd);
    expect(html.indexOf('class="li-plan-route"')).toBeLessThan(record);
    expect(html).not.toContain('id="liRecordFab"');
    expect(html).not.toContain('class="li-pane-toggle"');
    expect(html).not.toContain('<details class="li-legend">');
    // The key folds into one button on the map (owner, 4 Dec 2026).
    expect(html).toContain('<button type="button" class="li-map-key-btn" id="liMapKeyBtn" aria-expanded="false" aria-controls="liMapKey">');
    expect(html).toContain('class="li-rank-map-key" id="liMapKey" hidden aria-label="Map key"');
    // The sheet opens at the middle snap. It used to open at the lowest, which
    // gives the list ~50px while the card at the top of it -- the whole point
    // of the page -- is over 400px tall, so the recommendation arrived as a
    // sliver. The map still has most of the screen and both neighbouring
    // snaps are one drag away.
    expect(mobileJs).toContain('var SHEET_INITIAL = SNAPS[2];');
    expect(mobileJs).toContain('var sheetPct = SHEET_INITIAL;');
    expect(mobileJs).toContain('var lastOpenPct = SHEET_INITIAL;');
    // The CSS height is what renders before the script measures one, so a
    // mismatch here is a visible jump on load.
    expect(mobileCss).toContain('height:35dvh');
    expect(mobileCss).not.toContain('26dvh');
  });

  test('uses a deliberate mobile filter row and compact map controls', () => {
    expect(html).toContain('<div class="li-mobile-actions" aria-label="Trail actions" data-i18n-aria-label="page.index.trailActions">');
    expect(mobileCss).toContain('body.mhome-active .li-toolbar-greet-copy{display:none;}');
    // The location pill and the date share a row while both fit and take a
    // line each below that. At 320px they used to fill the row exactly,
    // leaving the area name 58px -- and an area is not guessable from its
    // first six letters. The basis covers the label plus its scope controls,
    // so the third one ("Near me", rehoused from the Explore menu) wraps the
    // date onto its own line rather than being clipped in half.
    expect(mobileCss).toContain('body.mhome-active .li-location-summary{flex:1 1 250px;');
    expect(mobileCss).toContain('body.mhome-active .li-toolbar-greet{flex-wrap:wrap;');
    // The location offer is a band across the phone toolbar, not a column.
    expect(mobileCss).toContain('body.mhome-active .li-location-nudge{grid-column:1/-1;grid-row:5;');
    expect(mobileCss).toContain('body.mhome-active .li-today{grid-column:1/-1;grid-row:2;');
    expect(mobileCss).toContain('body.mhome-active .li-search{grid-column:1/5;grid-row:3;');
    expect(mobileCss).toContain('body.mhome-active .li-mobile-actions{display:contents;}');
    // Row 2 is the optional conditions band. Search/create and quick filters
    // get their own rows so neither can collapse when conditions arrive.
    expect(mobileCss).toContain('body.mhome-active .li-new-wrap{grid-column:5/7;grid-row:3;');
    expect(mobileCss).toContain('body.mhome-active .li-quick-filters{grid-column:1/5;grid-row:4;');
    expect(mobileCss).toContain('body.mhome-active #liFiltersWrap{grid-column:5/7;grid-row:4;');
    // Country, Region and Valley sit on their own row under search.
    expect((html.match(/geo-filter-control/g) || [])).toHaveLength(3);
    expect(html).not.toContain('id="liValleyWrap"');
    expect(mobileCss).toContain('body.mhome-active .li-saved-count{display:grid;');
    expect(mobileCss).toContain('.li-map.map-layers-open{z-index:47;}');
    expect(mobileCss).toContain('#trailMap .map-btn{height:32px;padding:0 11px;font-size:11.5px;');
    expect(mobileCss).toContain('#trailMap .td-layer-switch{top:auto;right:auto;left:12px;bottom:calc(var(--mhome-sheet,35dvh) + env(safe-area-inset-bottom) + 12px);}');
    const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    expect(script).toContain("mapShell.classList.toggle('map-layers-open', open)");
    expect(script).toContain("layersBtn.setAttribute('aria-expanded', String(open))");
    expect(script).toContain("window.matchMedia('(max-width:700px)').matches");
    // Phones open Map, Satellite and 3D from Terrain (app-explore.js), in the
    // app and on the phone website (owner, 16 Dec 2026); no 3D-only switch.
    expect(script).toContain("'<button type=\"button\" data-map3d aria-pressed=\"false\">3D</button>'");
    expect(script).not.toContain('td-layer-switch--terrain-only');
  });

  test('groups card actions on the left and gives the dog match a larger right panel', () => {
    expect(css).toMatch(/@media \(min-width:641px\)[\s\S]*?\.li-row\{[\s\S]*?display:grid;[\s\S]*?grid-template-columns:66px minmax\(0,1fr\) minmax\(144px,168px\) 34px;/);
    expect(css).toMatch(/\.li-match\{[\s\S]*?grid-column:3;[\s\S]*?grid-row:1\/3;/);
    expect(css).not.toContain('.li-match-reason');
    expect(css).toMatch(/\.li-heart\{grid-column:4;grid-row:1\/3;align-self:center;\}/);
    expect(css).toMatch(/\.li-row-bar\{[\s\S]*?grid-column:1\/3;[\s\S]*?grid-row:2;/);
    // Phones get their own grid rather than the desktop fallback. As one flex
    // line the fixed furniture -- thumbnail, match column, heart -- took 175px
    // before any text, so at 320px the trail name had 59px and every row read
    // "Lago di Braies ...". The name takes the free column and the match drops
    // to its own line.
    const phone = css.slice(css.indexOf('@media (max-width:640px){\n  .li-row{'));
    expect(phone).toMatch(/\.li-row\{[\s\S]*?display:grid;[\s\S]*?grid-template-columns:56px minmax\(0,1fr\) 34px;/);
    expect(phone).toMatch(/\.li-row-body\{grid-column:2;grid-row:1;\}/);
    expect(phone).toMatch(/\.li-match\{[\s\S]*?grid-column:1\/-1;[\s\S]*?grid-row:2;/);
    // The desktop heading reserves 142px beside it for a summary that wraps
    // underneath on a phone; unreserved, it was taking 142 of 320 pixels.
    expect(phone).toMatch(/\.li-list-title-row\{padding-right:0;\}/);
  });

  test('labels the main-map fountain layer as Water', () => {
    const translations = fs.readFileSync(path.join(__dirname, 'i18n.js'), 'utf8');
    const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    expect(translations).toContain("'chips.fountains': 'Water'");
    expect(translations).toContain("'chips.fountains': 'Acqua'");
    expect(script).toContain("mkChip(t('chips.fountains'), 'fountains')");
  });

  test('does not offer veterinary clinics, because the data is too thin', () => {
    // Removed 2026-10-14. The layer was whatever OSM happened to have mapped
    // in a wide radius, and on this catalogue that is sparse enough to be
    // misleading: an empty map reads as "no vet nearby" rather than "nobody
    // has mapped one", which is the wrong thing to tell a dog owner.
    const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    expect(script).not.toContain("icons.chipHtml('veterinary', label)");
    expect(script).not.toContain('care.loadMapLayer(map, veterinaryOrigin)');
    // The module went with it on 2026-10-15, once the trail page's own chip
    // was removed for the same reason and nothing was left using it.
    expect(html).not.toContain('veterinary-care.js');
    expect(fs.existsSync(path.join(__dirname, 'veterinary-care.js'))).toBe(false);
    expect(fs.readFileSync(path.join(__dirname, 'scripts', 'build-trail-page-bundle.js'), 'utf8'))
      .not.toContain("'veterinary-care.js'");
  });

  test('keeps route shields above a stronger ORMA highlight and only clusters five or more trails', () => {
    const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8') + '\n' + fs.readFileSync(path.join(__dirname, 'explore-map.js'), 'utf8');
    const trailScript = fs.readFileSync(path.join(__dirname, 'trail.js'), 'utf8');
    expect(script).toMatch(/id: 'trail-paths-line'[\s\S]*?\}, railsBeforeId\);/);
    expect(script).toMatch(/id: 'trail-paths-casing'[\s\S]*?minzoom: 7[\s\S]*?'line-width': rankWidth\(\[3, 4\.5, 5\.5, 7\][\s\S]*?\}, railsBeforeId\);/);
    // Halo is a white casing beneath the route numbers, not a cream halo above them.
    expect(script).toMatch(/id: 'trail-paths-orma-halo'[\s\S]*?'line-color': '#FFFFFF'[\s\S]*?\}, railsBeforeId\);/);
    // The corridor is the shortlist's, not every trail's. An unmatched walk
    // used to get the same 14px white halo and 10px band with its colour
    // dropped to 0.12 -- a wide white smear with nothing inside it. It is a
    // hairline now, and a hairline can afford to be seen at 0.5.
    expect(script).toMatch(/id: 'trail-paths-orma-line'[\s\S]*?'line-width': rankWidth\(\[1\.5, 2, 2\.5, 3\.5\], \[0\.8, 1\.2, 1\.6, 2\]\)[\s\S]*?\}, railsBeforeId\);/);
    expect(script).not.toContain('0.5, 0.12');
    expect(script).not.toContain("id: 'trail-paths-match-outline'");
    // The guest map is coloured by match score against the medium-dog profile,
    // not by the trail's safety level, green/amber/red has one meaning now.
    expect(script).not.toContain("trailMapInstance.moveLayer('waymarked-hiking-layer', firstLabelLayer.id)");
    // The selected route is now a zoom-scaled cased pair from map-style.js.
    expect(trailScript).toContain('ORMAMapStyle.addRouteLine(map, {');
    // Neighbour walks draw over the marked network (it would hide them) and
    // under the walk on this page.
    expect(trailScript).toMatch(/id: 'other-trails-line'[\s\S]*?\}, neighbourLinesBeforeId\(\)\);/);
    expect(trailScript).toContain("map.getLayer('single-trail-path-line-casing')");
    // Both maps share one hiking-network treatment from map-style.js instead
    // of hand-tuned raster blocks per map.
    expect(script).toContain('style.addHikingRoutes(map, {');
    expect(script).toContain('railsBeforeId:style.walkLineBeforeId(map),');
    expect(script).not.toContain("'raster-saturation': -1");
    expect(script).not.toContain("'raster-contrast': 0.20");
    expect(script).not.toContain("id: 'trail-paths-mapped-line'");
    expect(script).not.toContain("id: 'trail-clusters'");
    expect(script).not.toContain("id: 'trail-cluster-count'");
    expect(script).not.toContain('clusterMinPoints');
    expect(script).not.toContain('getClusterExpansionZoom(feature.properties.cluster_id)');
    expect(trailScript).toContain('ORMAMapStyle.addHikingRoutes(map');
    expect(trailScript).not.toContain("'raster-saturation': -0.90");
    expect(trailScript).not.toContain("'raster-contrast': 0.38");
    const mapStyle = fs.readFileSync(path.join(__dirname, 'map-style.js'), 'utf8');
    expect(mapStyle).toContain("'raster-resampling': 'linear'");
    expect(mapStyle).toContain("'raster-saturation': 0");
    expect(mapStyle).toContain('14, 0.88');
  });
});

// Every trail that carries a shade figure is unreviewed for the heat category:
// 23 hold a value and none is curated. SCORING.md already rules on that case, so
// the card follows it rather than inventing a second standard -- a caution is
// stated in words, reassurance is not stated at all.
describe('shade labels only speak where the evidence rule allows', () => {
  const context = () => loadHomepageContext([]);

  test('low shade becomes a caution in words', () => {
    const ctx = context();
    expect(ctx.liShadeLabel(5)).toBe('little shade');
    expect(ctx.liShadeLabel(19)).toBe('little shade');
    expect(ctx.liShadeLabel(20)).toBe('limited shade');
    expect(ctx.liShadeLabel(35)).toBe('limited shade');
  });

  test('substantial shade is never promised on an unreviewed route', () => {
    const ctx = context();
    // 70% is the engine's "substantial shade" positive. Saying so on a route
    // nobody reviewed reads as a promise, so the measurement stands alone.
    expect(ctx.liShadeLabel(70)).toBe('70% shade');
    expect(ctx.liShadeLabel(70)).not.toContain('shaded');
  });

  test('the bands are the engine’s own, so card and score agree', () => {
    const ctx = context();
    // trail.shade.very-low < 20, trail.shade.low < 40, trail.shade.good >= 60.
    expect(ctx.liShadeLabel(19)).not.toBe(ctx.liShadeLabel(20));
    expect(ctx.liShadeLabel(39)).not.toBe(ctx.liShadeLabel(40));
  });

  test('an unknown shade figure says nothing at all', () => {
    const ctx = context();
    expect(ctx.liShadeLabel(undefined)).toBeNull();
    expect(ctx.liShadeLabel(null)).toBeNull();
    expect(ctx.liRowMeta({ distance:5, elevation:200, hours:'2' })).not.toContain('shade');
  });

  test('the row carries the label alongside the measured facts', () => {
    const ctx = context();
    expect(ctx.liRowMeta({ distance:7.5, elevation:150, hours:'2', shadeCoverage:10 }))
      .toBe('7.5 km · 150 m climb · 2 h · little shade');
  });
});

// Exposure under the same rule as shade, and it is SCORING.md's own example:
// "no exposed section is recorded" reads as a safety claim when it only means
// nobody looked. Three trails carry exposure true and none is curated, but it
// is the heaviest caution the engine has, so those three should say it.
describe('exposure is named when present and never denied when absent', () => {
  const context = () => loadHomepageContext([]);

  test('an exposed route says so', () => {
    expect(context().liExposureLabel(true)).toBe('exposed');
  });

  test('an unexposed route makes no claim about it', () => {
    const ctx = context();
    // trail.exposure.none-known is a positive, and the route is unreviewed.
    expect(ctx.liExposureLabel(false)).toBeNull();
    expect(ctx.liRowMeta({ distance:4, exposure:false })).not.toContain('expos');
  });

  test('unknown exposure says nothing rather than none', () => {
    const ctx = context();
    expect(ctx.liExposureLabel(undefined)).toBeNull();
    expect(ctx.liExposureLabel(null)).toBeNull();
  });

  test('the gravest caution reads first when a row carries both', () => {
    expect(context().liRowMeta({ distance:3.95, elevation:10, hours:'1', exposure:true, shadeCoverage:10 }))
      .toBe('3.95 km · 10 m climb · 1 h · exposed · little shade');
  });
});

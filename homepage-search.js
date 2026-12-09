/**
 * homepage-search.js, controller for the redesigned logged-out homepage
 * (search-first hero + live suggestions + consolidated filters + dog
 * mini-wizard), ported from the Claude Design prototype
 * "ORMA Homepage - final.dc.html" and wired to REAL data + scoring:
 *   - `trails` (trails-data.js + osm-*.js)
 *   - `scoreTrail` / `effectiveOverrides` (scoring.js)
 *   - `pathThumbnailSvg`, `trailSafetyLabel`, `safetyClass` (script.js)
 * The redesign only owns the #newCustomerHomepage block; the returning-user
 * homepage, auth wiring and the full dog wizard are untouched.
 */
(function () {
  'use strict';
  // A walk's name as the reader sees it (i18n.js); search also keeps the English one.
  function trailDisplayName(trail){ var i18n = typeof window !== 'undefined' && window.DoloPawsI18n; return i18n && typeof i18n.trailName === 'function' ? i18n.trailName(trail) : String((trail && trail.name) || ''); }

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  // A number as the reader writes it (6,7 km in Italian); English is unchanged.
  function num(value) {
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.num === 'function' ? i18n.num(value) : value;
  }

  function tx(text, vars) {
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, function (m, k) { return (k in vars ? vars[k] : m); }) : text;
  }

  var root = document.getElementById('newCustomerHomepage');
  if (!root) return;

  // Bail out gracefully if the scoring/data globals never loaded.
  function ready() {
    return typeof trails !== 'undefined' && Array.isArray(trails) &&
      typeof scoreTrail === 'function' && typeof effectiveOverrides === 'function';
  }

  // ---- Preset "preview as" dogs, expressed as REAL profile objects so
  //      scoreTrail/effectiveOverrides read them with zero translation. ----
  var PRESETS = {
    medium: { key: 'medium', name: t('hp.preset.medium.name', 'Medium dog'), sub: t('hp.preset.medium.sub', 'Guest default'), badge: '', badgeIcon: true,
              chipBg: 'var(--sage-dim)', chipColor: 'var(--ink)',
              profile: { name: 'Medium dog', breed: '', fitness: 'moderate', conditions: [], weightBand: '15-20' } },
    // Plain sizes for the walk-of-the-week switch (owner, 9 Dec 2026): a
    // guest with no dog sees sizes, not made-up dogs. Route switch only; the
    // shared dog key (browse, compare) keeps its own list.
    small:  { key: 'small', name: t('hp.preset.small.name', 'Small dog'), sub: t('hp.preset.small.sub', 'Up to 10 kg'), badge: 'S',
              chipBg: 'var(--sage-dim)', chipColor: 'var(--ink)',
              profile: { name: 'Small dog', breed: '', fitness: 'moderate', conditions: [], weightBand: '5-10' } },
    large:  { key: 'large', name: t('hp.preset.large.name', 'Large dog'), sub: t('hp.preset.large.sub', 'Over 25 kg'), badge: 'L',
              chipBg: 'var(--sage-dim)', chipColor: 'var(--ink)',
              profile: { name: 'Large dog', breed: '', fitness: 'moderate', conditions: [], weightBand: '30-40' } },
    rufus:  { key: 'rufus', name: 'Rufus', sub: t('hp.preset.rufus.sub', 'Large · heat-sensitive'), badge: 'R',
              chipBg: 'var(--accent)', chipColor: '#fff',
              profile: { name: 'Rufus', breed: '', fitness: 'moderate', conditions: ['heat'], weightBand: '30-40' } },
    bella:  { key: 'bella', name: 'Bella', sub: t('hp.preset.bella.sub', 'Small · takes it easy'), badge: 'B',
              chipBg: '#8A5A16', chipColor: '#fff',
              profile: { name: 'Bella', breed: '', fitness: 'low', conditions: [], weightBand: '5-10' } },
    milo:   { key: 'milo', name: 'Milo', sub: t('hp.preset.milo.sub', 'High energy'), badge: 'M',
              chipBg: 'var(--success)', chipColor: '#fff',
              profile: { name: 'Milo', breed: '', fitness: 'high', conditions: [], weightBand: '15-20' } },
  };

  var state = {
    query: '', dog: 'medium',
    duration: 'day', dist: 'any', diff: 'any', terrain: 'any', shade: 'any', minMatch: 0, hasWater: false,
    theme: '', searched: false, focused: false, menu: null, custom: null, activeSuggest: -1,
    wizOpen: false, wizStep: 0,
    wiz: { name: '', size: 'medium', energy: 'medium', terrainTol: 'any', heat: false, chairlift: '' },
  };

  // Shared discovery vocabulary: these labels and thresholds match Browse All
  // Trails and the logged-in map so a filter always means the same thing.
  // Day hikes lead everywhere; the long multi-day itineraries are an opt-in, so
  // the guest homepage hides them by default just like Browse and the map.
  // Labels come from i18n.js (loaded before this script) with the English
  // literal as fallback; the values are the shared discovery vocabulary.
  var DURATION_SEG = [{ label: t('hp.filters.dayHikes', 'Day hikes'), v: 'day' }, { label: t('hp.filters.multiDay', 'Multi-day'), v: 'multi' }];
  var DIST_SEG = [{ label: t('hp.filters.any', 'Any'), v: 'any' }, { label: t('hp.filters.under5', 'Under 5 km'), v: 'u5' }, { label: t('hp.filters.5to10', '5–10 km'), v: '5to10' }, { label: t('hp.filters.10plus', '10 km+'), v: '10p' }];
  var DIFF_SEG = [{ label: t('hp.filters.any', 'Any'), v: 'any' }, { label: t('hp.filters.lowRisk', 'Low risk'), v: 'low-risk' }, { label: t('hp.filters.moderate', 'Moderate risk'), v: 'moderate' }, { label: t('hp.filters.caution', 'Higher risk'), v: 'caution' }];
  var TERRAIN_SEG = [{ label: t('hp.filters.any', 'Any'), v: 'any' }, { label: t('hp.filters.gentle', 'Easy only'), v: 'soft' }, { label: t('hp.filters.mixed', 'Up to moderate'), v: 'mixed' }, { label: t('hp.filters.rocky', 'Demanding is okay'), v: 'rocky' }];
  var MATCH_SEG = [{ label: t('hp.filters.any', 'Any'), v: 0 }, { label: '60%+', v: 60 }, { label: '75%+', v: 75 }, { label: '85%+', v: 85 }];

  // The chips under the search box follow the season (seasonal-chips.js):
  // "This autumn: Chestnuts & vineyards" in November, the summer lakes in July.
  var SEASON_ICONS = {
    autumn: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z"></path><path d="M5 19l8-8"></path>',
    winter: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"></path><path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"></path>',
    spring: '<path d="M12 21v-8"></path><path d="M12 13c0-4 3-7 7-7 0 4-3 7-7 7z"></path><path d="M12 15c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z"></path>',
    summer: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"></path>',
  };
  var seasonChips = { id: 'summer', label: '', chips: [] };
  function applyChip(chip) {
    state.query = ''; state.theme = ''; state.searched = true;
    if (chip.theme) state.theme = chip.theme;
    else if (chip.shadyShort) { state.shade = '40'; state.dist = 'u5'; }
    else if (chip.query) state.query = chip.query;
  }

  // ---- element refs ----
  var el = {
    search: document.getElementById('hpSearch'),
    dogPill: document.getElementById('hpDogPill'),
    dogLabel: document.getElementById('hpDogLabel'),
    dogEmoji: document.querySelector('.hp-dog-emoji'),
    dogMenu: document.getElementById('hpDogMenu'),
    dogOptions: document.getElementById('hpDogOptions'),
    filtersBtn: document.getElementById('hpFiltersBtn'),
    filtersBadge: document.getElementById('hpFiltersBadge'),
    filtersPanel: document.getElementById('hpFiltersPanel'),
    filtersReset: document.getElementById('hpFiltersReset'),
    filtersApply: document.getElementById('hpFiltersApply'),
    durationSeg: document.getElementById('hpDurationSeg'),
    distSeg: document.getElementById('hpDistSeg'),
    diffSeg: document.getElementById('hpDiffSeg'),
    terrainSeg: document.getElementById('hpTerrainSeg'),
    matchSeg: document.getElementById('hpMatchSeg'),
    matchLabel: document.getElementById('hpMatchLabel'),
    waterToggle: document.getElementById('hpWaterToggle'),
    suggest: document.getElementById('hpSuggest'),
    searchStatus: document.getElementById('hpSearchStatus'),
    searchBtn: document.getElementById('hpSearchBtn'),
    popular: document.getElementById('hpPopular'),
    popularLabel: document.getElementById('hpPopularLabel'),
    guestTitle: document.getElementById('hpGuestTitle'),
    guestSub: document.getElementById('hpGuestSub'),
    guestCta: document.getElementById('hpGuestCta'),
    guestCtaLabel: document.getElementById('hpGuestCtaLabel'),
    content: document.getElementById('hpContent'),
    wizard: document.getElementById('hpWizard'),
    wizBody: document.getElementById('hpWizBody'),
    wizStepLabel: document.getElementById('hpWizStepLabel'),
    wizTitle: document.getElementById('hpWizTitle'),
    wizBars: [document.getElementById('hpWizBar1'), document.getElementById('hpWizBar2'), document.getElementById('hpWizBar3')],
    wizFoot: document.querySelector('#hpWizard .hp-wiz-foot'),
    wizBack: document.getElementById('hpWizBack'),
    wizNext: document.getElementById('hpWizNext'),
    wizClose: document.getElementById('hpWizClose'),
  };

  // ---- helpers ----
  function esc(s) { var d = document.createElement('div'); d.textContent = s == null ? '' : s; return d.innerHTML; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }

  function activeProfile() {
    if (state.dog === 'custom' && state.custom) return state.custom.profile;
    return (PRESETS[state.dog] || PRESETS.medium).profile;
  }
  function dogMeta() {
    if (state.dog === 'custom' && state.custom) return state.custom.meta;
    return PRESETS[state.dog] || PRESETS.medium;
  }

  // The list is ranked for right now when a forecast has arrived, and exactly
  // as before when one has not: forTrail returns undefined, and the engine then
  // reports conditions as not included -- the same answer the trail page gives,
  // so the two screens cannot disagree about the same trail.
  function conditionsFor(t) {
    var shared = window.ORMAScoringConditions;
    return shared ? shared.forTrail(t) : undefined;
  }

  function scoreOf(t) {
    try { return scoreTrail(t, effectiveOverrides(activeProfile(), null), conditionsFor(t)); }
    catch (e) { return 0; }
  }

  function paintToday() {
    var el = document.getElementById('liToday');
    if (!el) return;
    var area = window.DoloPawsHomeConditions;
    var band = area && typeof area.band === 'function' ? area.band() : null;
    if (!band) { el.hidden = true; return; }
    var title = document.getElementById('liTodayTitle');
    var detail = document.getElementById('liTodayDetail');
    // A signed-in owner sees their own dog here. dogMeta() is the guest preview
    // preset, which would greet Teo's owner as "Medium dog".
    var signedIn = typeof currentProfileForAdjust !== 'undefined' && currentProfileForAdjust
      ? currentProfileForAdjust.name : null;
    var who = signedIn || (dogMeta() || {}).name;
    if (title) title.textContent = who ? tx('Best for {name}, right now', { name: who }) : tx('Best right now');
    if (detail) detail.textContent = band.detail;
    el.setAttribute('data-tone', band.tone);
    el.hidden = false;
  }

  // One request for the middle of the loaded catalogue. Each trail's own
  // altitude corrects it before it reaches a score.
  function loadToday() {
    var area = window.DoloPawsHomeConditions;
    if (!area || typeof area.load !== 'function' || typeof trails === 'undefined' || !Array.isArray(trails)) return;
    // The member homepage establishes its own geographic context. A forecast
    // for the centre of the entire catalogue would mislabel and mis-rank that
    // local workspace, so leave conditions unknown here until a dedicated,
    // privacy-reviewed location forecast is introduced.
    var returning = document.getElementById('returningCustomerHomepage');
    if(returning && !returning.hidden){ paintToday(); return; }
    var lat = 0, lng = 0, seen = 0;
    trails.forEach(function (t) {
      if (typeof t.lat === 'number' && typeof t.lng === 'number') { lat += t.lat; lng += t.lng; seen += 1; }
    });
    if (!seen) return;
    area.load(lat / seen, lng / seen).then(function (ok) {
      if (!ok) return;
      paintToday();
      renderAll();
    });
  }

  // The verdict, from the one module that owns it. This used to be a private
  // table with its own words AND its own thresholds -- "Great match" from 75,
  // where every other surface calls 75 "Possible with cautions" and reserves
  // its top verdict for 85. The same trail was sorted into different tiers
  // depending on which page the reader happened to be on.
  var TIER_BG = { 'strong-option':'#DCEBDD', 'possible-with-cautions':'#F5E4C6', 'not-recommended':'#F3D9D2' };
  function tier(s) {
    var shared = window.OrmaMatchVerdict;
    var verdict = shared ? shared.verdictFor(s) : null;
    // No vocabulary loaded means no verdict to name. Saying nothing beats
    // saying it from a second copy of the table that may have drifted.
    if (!verdict) return { bg:'transparent', color:'inherit', label:'', kind:'unknown' };
    return {
      bg: TIER_BG[verdict.category] || '#F5E4C6',
      color: verdict.color,
      label: verdict.label,
      kind: verdict.tone,
    };
  }

  // The one taxonomy the whole product uses: the trail rating.
  function difficulty(t) {
    var level = t && ['low-risk', 'moderate', 'caution'].indexOf(t.safetyLevel) !== -1
      ? t.safetyLevel : 'moderate';
    var map = {
      'low-risk': { label: tr('hp.difficulty.lowRisk', 'Low risk'), dot: '#2C5C34' },
      'moderate': { label: tr('hp.difficulty.moderate', 'Moderate risk'), dot: '#8A5A16' },
      'caution': { label: tr('hp.difficulty.caution', 'Higher risk'), dot: '#9C3A25' },
    };
    return { value: level, label: map[level].label, dot: map[level].dot };
  }

  var TONE = { low: 'background:#DCEBDD;color:#2C5C34', mod: 'background:#F5E4C6;color:#8A5A16', caution: 'background:#F3D9D2;color:#9C3A25' };
  function badgesFor(t) {
    var out = [];
    var rank = typeof t.terrainRank === 'number' ? t.terrainRank : 1;
    if (rank <= 0) out.push({ label: tx('Graded ground'), tone: 'low' });
    else if (rank >= 2) out.push({ label: tx('Rocky'), tone: 'caution' });
    else out.push({ label: tx('Mixed terrain'), tone: 'mod' });
    var sc = typeof t.shadeCoverage === 'number' ? t.shadeCoverage : 0;
    if (sc >= 60) out.push({ label: tx('Fully shaded'), tone: 'low' });
    else if (sc >= 30) out.push({ label: tx('Part shade'), tone: 'mod' });
    else out.push({ label: tx('Little shade'), tone: 'mod' });
    if (hasWater(t)) out.push({ label: tx('Water access'), tone: 'low' });
    return out;
  }

  function hasWater(t) { return Array.isArray(t.waterSources) && t.waterSources.length > 0; }

  var responsiveThumbs = {
    'images/lago-di-braies.webp':'images/lago-di-braies-480.webp',
    'images/lago-di-carezza.webp':'images/lago-di-carezza-480.webp',
    'images/boucle-du-marais-des-chassettes.webp':'images/boucle-du-marais-des-chassettes-480.webp',
    'images/itineraire-decouverte-de-la-nature.webp':'images/itineraire-decouverte-de-la-nature-480.webp',
  };

  function thumb(t) {
    if (t.imageIcon) return '<img src="' + esc(responsiveThumbs[t.imageIcon] || t.imageIcon) + '" alt="" loading="lazy" decoding="async">';
    if (typeof pathThumbnailSvg === 'function') { var s = pathThumbnailSvg(t.path); if (s) return s; }
    return '';
  }
  function canonicalBrowseState() {
    return {
      search: state.query,
      distance: state.dist === 'any' ? '' : String(state.dist),
      duration: state.duration,
      water: state.hasWater,
      dog: state.dog,
      risk: state.diff === 'any' ? '' : state.diff,
      terrain: state.terrain === 'any' ? '' : state.terrain,
      heat: state.shade === '40' ? 'shade-40' : state.shade === '60' ? 'shade-60' : '',
      minMatch: state.minMatch ? String(state.minMatch) : '',
      theme: state.theme,
    };
  }

  function browseHref() {
    return window.DoloPawsDiscoveryState
      ? window.DoloPawsDiscoveryState.browseHref(canonicalBrowseState())
      : 'browse-trails.html';
  }

  function trailHref(t) {
    return window.DoloPawsDiscoveryState
      ? window.DoloPawsDiscoveryState.trailHref(t.id, canonicalBrowseState())
      : 'trail.html?id=' + encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(t.id) : (t.id)));
  }
  function valleyOf(t) { return t.valley ? tx(t.valley) : (t.area || ''); }
  // "26 km from Alassio" when the search names a town and the walk was found
  // by being near it; otherwise its valley.
  function placeLine(t) {
    var finder = window.DoloPawsTrailSearch;
    var query = state.query.trim();
    if (finder && finder.townDistance && query && !finder.matches(t, query, { townless: true })) {
      var km = finder.townDistance(t, query);
      if (km !== null) return tr('hp.sug.fromTown', '{km} km from {town}', { km: km, town: finder.townName(query) });
    }
    return valleyOf(t);
  }

  function filterCount() {
    return [state.duration !== 'day', state.dist !== 'any', state.diff !== 'any', state.terrain !== 'any',
      state.shade !== 'any', state.minMatch > 0, state.hasWater].filter(Boolean).length;
  }

  // Map the panel's state onto the shared discovery-filter vocabulary. Water
  // stays a local, looser toggle (any mapped source) rather than the shared
  // reviewed-water gate, because the guest catalogue is the runtime bundle where
  // most imported trails carry no category review yet; and match% is scored
  // here, so both are applied as post-filters below.
  function discoveryState() {
    return {
      search: state.query,
      duration: state.duration,
      distance: state.dist === 'any' ? '' : state.dist,
      risk: state.diff === 'any' ? '' : state.diff,
      terrain: state.terrain === 'any' ? '' : state.terrain,
      heat: state.shade === '40' ? 'shade-40' : state.shade === '60' ? 'shade-60' : '',
      water: state.hasWater,
      theme: state.theme,
    };
  }

  // Fallback for the (rare) case discovery-filters.js has not loaded: a literal
  // port of the shared thresholds so the guest homepage still filters sensibly.
  function legacyMatch(t, fstate) {
    var q = String(fstate.search || '').trim().toLowerCase();
    if (q) {
      var hay = (t.name + ' ' + trailDisplayName(t) + ' ' + (t.area || '') + ' ' + (t.valley || '') + ' ' + (t.region || '')).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    if (fstate.duration === 'day' && Number(t.distance) > 25) return false;
    if (fstate.duration === 'multi' && !(Number(t.distance) > 25)) return false;
    if (fstate.distance === 'u5' && t.distance >= 5) return false;
    if (fstate.distance === '5to10' && (t.distance < 5 || t.distance > 10)) return false;
    if (fstate.distance === '10p' && t.distance < 10) return false;
    if (fstate.heat === 'shade-40' && (t.shadeCoverage || 0) < 40) return false;
    if (fstate.heat === 'shade-60' && (t.shadeCoverage || 0) < 60) return false;
    if (fstate.terrain) {
      var rank = window.DoloPawsTrailLevel ? window.DoloPawsTrailLevel.rankOf(t)
        : typeof t.terrainRank === 'number' ? t.terrainRank : 1;
      if (fstate.terrain === 'soft' && rank > 0) return false;
      if (fstate.terrain === 'mixed' && rank > 1) return false;
      if (fstate.terrain === 'rocky' && rank > 2) return false;
    }
    if (fstate.risk && difficulty(t).value !== fstate.risk) return false;
    if (fstate.water && !hasWater(t)) return false;
    return true;
  }

  // Chairlift-assisted routes stay hidden unless the active dog is declared
  // safe on an open chair (and light enough), the same rule as Browse and
  // the logged-in homepage.
  function chairliftSafe() {
    var adapters = window.DoloPawsRecommendationAdaptersV1;
    try { return !!(adapters && typeof adapters.chairliftSafe === 'function' && adapters.chairliftSafe(activeProfile())); }
    catch (e) { return false; }
  }

  function rankedList() {
    var filters = window.DoloPawsDiscoveryFilters;
    var fstate = discoveryState();
    var options = { chairliftSafe: chairliftSafe() };
    var ranked = trails.filter(function (t) {
      if (filters ? !filters.matches(t, fstate, options) : !legacyMatch(t, fstate)) return false;
      return true;
    }).map(function (t) {
      return { t: t, score: scoreOf(t) };
    }).filter(function (e) {
      return state.minMatch === 0 || e.score >= state.minMatch;
    }).sort(function (a, b) { return b.score - a.score; });
    // The walks to go on now first, those out of season this month after.
    var words = window.DoloPawsTrailSeasonWords;
    var seasoned = words ? words.inSeasonFirst(ranked, function (e) { return e.t.season; }, new Date().getMonth() + 1) : ranked;
    // A walk whose name matches the search comes before one that is only in
    // the place; walks that match alike keep the order above (trail-search.js).
    var finder = window.DoloPawsTrailSearch;
    return finder && state.query.trim() ? finder.rank(seasoned, state.query, function (e) { return e.t; }) : seasoned;
  }

  // The walks the search would find that are hidden as out of season this
  // month, so the box can say so instead of "no trails match".
  function hiddenOutOfSeason() {
    var filters = window.DoloPawsDiscoveryFilters;
    if (!filters || typeof filters.hiddenOutOfSeason !== 'function' || !state.query.trim()) return [];
    try { return filters.hiddenOutOfSeason(trails, discoveryState(), { chairliftSafe: chairliftSafe() }); }
    catch (e) { return []; }
  }
  function offSeasonHref() {
    var browse = canonicalBrowseState();
    browse.season = 'all';
    return window.DoloPawsDiscoveryState ? window.DoloPawsDiscoveryState.browseHref(browse) : 'browse-trails.html';
  }
  function offSeasonLine(count, none) {
    var words = none
      ? tr(count === 1 ? 'hp.sug.offSeasonOnlyOne' : 'hp.sug.offSeasonOnlyMany', count === 1 ? '1 walk is out of season now' : '{n} walks are out of season now', { n: count })
      : tr(count === 1 ? 'hp.sug.offSeasonMoreOne' : 'hp.sug.offSeasonMoreMany', count === 1 ? '1 more walk is out of season now' : '{n} more walks are out of season now', { n: count });
    return '<a class="hp-sug-offseason" href="' + esc(offSeasonHref()) + '">' + esc(words) + ' · <strong>' + esc(tr('hp.sug.offSeasonShow', 'Show them')) + '</strong></a>';
  }

  // ---- weekly featured collection (rotating editorial catalogue) ----
  // The homepage features launch regions only: France, Switzerland and Austria
  // are paused (owner, 4 Nov 2026), and Germany too (owner, 4 Dec 2026), so
  // their collections stay on the Collections page but don't take a week here.
  var PAUSED_FEATURE_COUNTRIES = ['FR', 'CH', 'AT', 'DE'];
  function weeklyCollection() {
    var catalogue = window.DoloPawsCollections;
    var all = catalogue && typeof catalogue.all === 'function' ? catalogue.all() : [];
    var collections = all.filter(function (c) { return PAUSED_FEATURE_COUNTRIES.indexOf(c.countryCode) === -1; });
    if (!collections.length) collections = all;
    if (!collections.length) return null;
    var now = new Date();
    // Only collections that suit this month take a week (audit finding 6).
    if (typeof catalogue.fitsMonth === 'function') {
      var month = now.getMonth() + 1;
      var seasonal = collections.filter(function (c) { return catalogue.fitsMonth(c, month); });
      if (seasonal.length) collections = seasonal;
    }
    var wk = Math.floor((now - new Date(now.getFullYear(), 0, 1)) / (7 * 86400000));
    return collections[wk % collections.length];
  }
  function featured(collection) {
    var catalogue = window.DoloPawsCollections;
    var selected = collection && catalogue && typeof catalogue.trailsFor === 'function'
      ? catalogue.trailsFor(collection, trails)
      : [];
    return selected
      .map(function (t) { return { t: t, score: scoreOf(t) }; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
  }

  // ---- renderers ----
  function renderDogPill() {
    var m = dogMeta();
    el.dogLabel.textContent = m.name;
  }

  function renderDogMenu() {
    var keys = state.custom ? ['custom', 'medium', 'rufus', 'bella', 'milo'] : ['medium', 'rufus', 'bella', 'milo'];
    el.dogOptions.innerHTML = keys.map(function (k) {
      var m = k === 'custom' ? state.custom.meta : PRESETS[k];
      var check = k === state.dog ? '<span class="hp-menu-check">✓</span>' : '';
      return '<button type="button" class="hp-menu-item" data-dog="' + k + '">' +
        '<span class="hp-menu-avatar" style="background:' + m.chipBg + ';color:' + m.chipColor + '">' + (m.badgeIcon ? (window.ormaDogAvatarSvg || '') : esc(m.badge)) + '</span>' +
        '<span style="flex:1"><span class="hp-mi-name">' + esc(m.name) + '</span><span class="hp-mi-sub">' + esc(m.sub) + '</span></span>' +
        check + '</button>';
    }).join('');
  }

  function segHtml(opts, cur, kind) {
    return opts.map(function (o) {
      var sel = String(cur) === String(o.v) ? ' sel' : '';
      return '<button type="button" class="hp-segbtn' + sel + '" aria-pressed="' + (sel ? 'true' : 'false') + '" data-seg="' + kind + '" data-val="' + o.v + '">' + esc(o.label) + '</button>';
    }).join('');
  }

  function renderFiltersPanel() {
    el.durationSeg.innerHTML = segHtml(DURATION_SEG, state.duration, 'duration');
    el.distSeg.innerHTML = segHtml(DIST_SEG, state.dist, 'dist');
    // The trail rating was the steepest stretch under another name; Steepness
    // is the one filter for it now (owner, 2 Dec 2026).
    if (el.diffSeg) el.diffSeg.innerHTML = segHtml(DIFF_SEG, state.diff, 'diff');
    el.terrainSeg.innerHTML = segHtml(TERRAIN_SEG, state.terrain, 'terrain');
    el.matchSeg.innerHTML = segHtml(MATCH_SEG, state.minMatch, 'minMatch');
    el.matchLabel.textContent = tr('hp.filters.minMatchFor', 'Minimum match for {name}', { name: dogMeta().name });
    el.waterToggle.classList.toggle('on', state.hasWater);
    el.waterToggle.setAttribute('aria-checked', state.hasWater ? 'true' : 'false');
    var n = rankedList().length;
    el.filtersApply.textContent = tr('hp.filters.showCount', 'Show {count}', { count: countText(n) });
  }

  function renderFiltersButton() {
    var n = filterCount();
    el.filtersBadge.textContent = n > 0 ? ' · ' + n : '';
    el.filtersBtn.classList.toggle('hp-filt-on', n > 0);
  }

  function renderGuestBar() {
    // On phones the bar is one strip with one sentence (homepage-editorial.css):
    // the sub line when no dog is chosen, the title once one is.
    var bar = el.guestTitle && el.guestTitle.closest('.hp-guestbar');
    if (bar) bar.setAttribute('data-guest-state', state.dog === 'custom' && state.custom ? 'custom' : state.dog === 'medium' ? 'medium' : 'preview');
    if (state.dog === 'custom' && state.custom) {
      var custom = { name: state.custom.meta.name };
      el.guestTitle.textContent = t('hp.guest.custom.title', 'Scores are personalised for {name}.', custom);
      el.guestSub.textContent = t('hp.guest.custom.sub', 'Browse all trails to see {name}’s complete ranking.', custom);
      el.guestCtaLabel.textContent = t('hp.guest.custom.cta', 'Browse {name}’s matches', custom);
    } else if (state.dog === 'medium') {
      el.guestTitle.textContent = t('hp.guest.medium.title', 'No dog added yet.');
      el.guestSub.textContent = t('hp.guest.medium.sub', 'Scores use a medium dog until you add yours.');
      el.guestCtaLabel.textContent = t('hp.guest.addDog', 'Add your dog');
    } else {
      var preset = { name: dogMeta().name };
      el.guestTitle.textContent = t('hp.guest.preview.title', 'Previewing scores for {name}.', preset);
      el.guestSub.textContent = t('hp.guest.preview.sub', 'Add your own dog to tune every score to them.');
      el.guestCtaLabel.textContent = t('hp.guest.addDog', 'Add your dog');
    }
  }

  // One welcome, no switching (owner, 5 Dec 2026). With no dog the photo
  // asks for the dog's name (homepage-dog-first.js). With the guest's dog
  // known it carries the dog's name, one button to that dog's walks and a
  // link to change dog. The search box is in the top bar in both cases.
  function renderHero() {
    var title = document.getElementById('hpHeroTitle');
    var sub = document.getElementById('hpHeroSub');
    var links = document.getElementById('hpHeroLinks');
    var best = document.getElementById('hpHeroBest');
    var change = document.getElementById('hpHeroChange');
    if (!title || !sub || !links || !best || !change) return;
    var own = state.dog === 'custom' && state.custom;
    change.setAttribute('href', (window.location.pathname.indexOf('/it/') === 0 ? '/it/' : '/') + '?dog=1');
    links.hidden = false;
    best.hidden = !own;
    if (!own) {
      title.setAttribute('data-i18n', 'hp.df.title');
      sub.setAttribute('data-i18n', 'hero.sub');
      title.textContent = t('hp.df.title', 'Who’s coming on the walk today?');
      sub.textContent = t('hero.sub', 'Walks are scored for a medium dog until you add yours.');
      change.textContent = t('hp.hero.nodog.back', 'Tell us your dog’s name');
      return;
    }
    var name = state.custom.meta.name;
    var named = !!name && [yourDog(), 'Your dog', 'Il tuo cane'].indexOf(name) === -1;
    var vars = { name: name };
    // The page dictionary must not put the plain headline back.
    title.removeAttribute('data-i18n');
    sub.removeAttribute('data-i18n');
    title.textContent = named ? t('hp.hero.dog.h1', 'Where is {name} walking today?', vars) : t('hp.df.title', 'Who’s coming on the walk today?');
    sub.textContent = named ? t('hp.hero.dog.sub', 'Every walk is scored for {name}.', vars) : t('hp.hero.dog.sub.anon', 'Every walk is scored for your dog.');
    best.textContent = named ? t('hp.hero.dog.best', 'See {name}’s best walks', vars) : t('hp.hero.dog.best.anon', 'See your dog’s best walks');
    best.setAttribute('href', browseHref());
    change.textContent = named ? t('hp.hero.dog.change', 'Not {name}? Change dog', vars) : t('hp.hero.dog.change.anon', 'Change dog');
  }

  // ---- live search suggestions ----
  function showingSuggest() {
    return state.focused && state.query.trim() !== '' && !state.searched;
  }

  function renderSuggest() {
    var open = showingSuggest();
    el.suggest.hidden = !open;
    el.search.setAttribute('aria-expanded', open ? 'true' : 'false');
    var scrim = document.getElementById('hpSuggestScrim');
    if (open && !scrim) {
      scrim = document.createElement('div');
      scrim.id = 'hpSuggestScrim';
      scrim.className = 'hp-suggest-scrim';
      scrim.addEventListener('click', function () { state.focused = false; renderSuggest(); });
      document.body.appendChild(scrim);
    } else if (!open && scrim) {
      scrim.remove();
    }
    if (!open) {
      state.activeSuggest = -1;
      el.search.removeAttribute('aria-activedescendant');
      return;
    }

    var m = dogMeta();
    var list = rankedList();
    var n = list.length;
    var countTxt = countText(n);
    var forDog = tr('hp.sug.forDog', 'for {name}', { name: esc(m.name.toLowerCase()) });
    var hidden = hiddenOutOfSeason();
    if (!n && hidden.length) {
      el.suggest.innerHTML =
        '<div class="hp-sug-empty"><div class="hp-sug-empty-h">' + tr('hp.sug.noneInSeason', 'No walks for “{query}” are in season now', { query: esc(state.query.trim()) }) + '</div>' +
        '<p>' + offSeasonLine(hidden.length, true) + '</p></div>';
      el.search.removeAttribute('aria-activedescendant');
      if(el.searchStatus) el.searchStatus.textContent = tr('hp.sug.noneInSeasonStatus', 'No walks in season now; some are out of season.');
      return;
    }
    if (!n) {
      // A misspelt place ("brais") gets the nearest spelling the walks use.
      var finder = window.DoloPawsTrailSearch;
      var better = finder && typeof finder.didYouMean === 'function' ? finder.didYouMean(state.query, trails) : '';
      el.suggest.innerHTML =
        '<div class="hp-sug-empty"><div class="hp-sug-empty-h">' + tr('hp.sug.noMatch', 'No trails match “{query}”', { query: esc(state.query.trim()) }) + '</div>' +
        (better
          ? '<p><button type="button" class="hp-sug-didyoumean" data-action="did-you-mean" data-query="' + esc(better) + '">' + tr('hp.sug.didYouMean', 'Did you mean “{query}”?', { query: '<strong>' + esc(better) + '</strong>' }) + '</button></p>'
          : '<p>' + esc(tr('hp.sug.noMatchHint', 'Try a different valley, or loosen a filter.')) + '</p>') +
        '<button type="button" data-action="reset">' + esc(tr('hp.sug.reset', 'Reset filters')) + '</button></div>';
      el.search.removeAttribute('aria-activedescendant');
      if(el.searchStatus) el.searchStatus.textContent = tr('hp.sug.noneStatus', 'No trail suggestions found.');
      return;
    }
    el.suggest.innerHTML =
      '<div class="hp-sug-head"><span class="hp-sug-kick">' +
        '<span class="hp-sug-chip" style="background:' + m.chipBg + ';color:' + m.chipColor + '">' + (m.badgeIcon ? (window.ormaDogAvatarSvg || '') : esc(m.badge)) + '</span>' +
        tr('hp.sug.topFor', 'Top matches for {name}', { name: esc(m.name) }) + '</span><span class="hp-sug-count">' + countTxt + '</span></div>' +
      list.slice(0, 5).map(function (entry, index) {
        var t = entry.t, s = entry.score, ti = tier(s), df = difficulty(t);
        return '<button type="button" class="hp-sug-item" id="hpSuggestion' + index + '" role="option" aria-selected="' + (state.activeSuggest === index ? 'true' : 'false') + '" data-href="' + esc(trailHref(t)) + '">' +
          '<span class="hp-sug-thumb">' + thumb(t) + '</span>' +
          '<span class="hp-sug-main"><span class="hp-sug-name">' + esc(trailDisplayName(t)) + '</span>' +
          '<span class="hp-sug-meta"><span class="hp-badge-dot" style="background:' + df.dot + '"></span>' + df.label +
          '<span class="hp-sug-sep">·</span>' + esc(num(t.distance)) + ' km · ' + esc(placeLine(t)) + '</span></span>' +
          '<span class="hp-sug-match"><span class="verdict" style="color:' + ti.color + '">' + esc(ti.label) + '</span><span class="lab">' + forDog + '</span></span>' +
        '</button>';
      }).join('') +
      (hidden.length ? offSeasonLine(hidden.length, false) : '') +
      '<button type="button" class="hp-sug-more" data-action="search">' +
        '<span>' + tr('hp.sug.seeAll', 'See all {count} for “{query}” →', { count: countTxt, query: esc(state.query.trim()) }) + '</span>' +
        '<span class="hp-sug-key">' + esc(tr('hp.sug.enter', '↵ Enter')) + '</span></button>';
    var options = el.suggest.querySelectorAll('[role="option"]');
    if(state.activeSuggest >= options.length) state.activeSuggest = options.length - 1;
    if(state.activeSuggest >= 0) el.search.setAttribute('aria-activedescendant', 'hpSuggestion' + state.activeSuggest);
    else el.search.removeAttribute('aria-activedescendant');
    if(el.searchStatus) el.searchStatus.textContent = tx('{count} found. Use the up and down arrow keys to review the top matches.', { count: countTxt });
  }

  // ---- main content: results OR browse sections ----
  function rowHtml(entry) {
    var t = entry.t, s = entry.score, ti = tier(s), df = difficulty(t);
    var badges = '<span class="hp-badge hp-badge-diff"><span class="hp-badge-dot" style="background:' + df.dot + '"></span>' + df.label + '</span>' +
      badgesFor(t).map(function (b) { return '<span class="hp-badge" style="' + TONE[b.tone] + '">' + esc(b.label) + '</span>'; }).join('');
    return '<button type="button" class="hp-trailrow" data-href="' + esc(trailHref(t)) + '">' +
      '<span class="hp-trailrow-thumb">' + thumb(t) + '</span>' +
      '<span class="hp-trailrow-main">' +
        '<span class="hp-trailrow-name">' + esc(trailDisplayName(t)) + '</span>' +
        '<span class="hp-trailrow-meta">' + esc(num(t.distance)) + ' km · +' + esc(t.elevation || 0) + ' m · ' + esc(valleyOf(t)) + '</span>' +
        '<span class="hp-badges">' + badges + '</span>' +
      '</span>' +
      '<span class="hp-trailrow-match">' +
        '<span class="hp-match-pct" style="color:' + ti.color + '">' + s + '<span>%</span></span>' +
        '<span class="hp-tier" style="background:' + ti.bg + ';color:' + ti.color + '">' + ti.label + '</span>' +
      '</span>' +
    '</button>';
  }

  // The homepage card is the one trail card (styles.css .tcard): the
  // verdict for the dog being browsed with on the photo, then the walk's
  // figures, its rating and season. Same words as the Trails page card.
  function cardMetaLine(trail) {
    var routeReturn = window.ORMARouteReturn;
    var oneWayWalk = !!(routeReturn && routeReturn.isOneWay(trail));
    var shown = oneWayWalk ? routeReturn.forView(trail) : trail;
    var back = shown !== trail;
    return [
      shown.distance ? (back ? tr('card.thereAndBack', '{km} km there and back', { km: shown.distance })
        : oneWayWalk ? tr('card.oneWay', '{km} km one way', { km: num(shown.distance) })
        : num(shown.distance) + ' km') : null,
      shown.elevation != null ? tr('card.climb', '{m} m climb', { m: shown.elevation }) : null,
      shown.hours ? (back ? '≈ ' : '') + num(shown.hours) + ' h' : null,
      trail.area || valleyOf(trail),
    ].filter(Boolean).join(' · ');
  }

  // The engine's own verdict, as the Trails page asks for it: a strong option
  // with an unreviewed category that matters is downgraded, which a bare score
  // cannot carry.
  function verdictOf(trail) {
    var shared = window.OrmaMatchVerdict;
    if (!shared) return null;
    try {
      var rec = window.DoloPawsScoring.recommendTrail(trail, effectiveOverrides(activeProfile(), null), conditionsFor(trail));
      var result = shared.verdictFor(rec);
      result.recommendation = rec;
      return result;
    } catch (e) { return shared.verdictFor(scoreOf(trail)); }
  }

  function subjectLabel() {
    var name = state.dog === 'medium' ? tr('recommendation.subject.guest', 'a medium dog') : (dogMeta() || {}).name;
    return tr('browse.card.forDog', 'For {name}', { name: name || tr('recommendation.subject.guest', 'a medium dog') });
  }

  // ---- ideas for this week (owner, 4 Dec 2026) ----
  // Up to four picture tiles right under the welcome: the collections that
  // suit this month, then the season's themes from seasonal-chips.js, then
  // two ideas that fit any week. Each opens its own list of walks.
  //
  // Nothing on the page is shown twice (owner, 5 Dec 2026: "this is
  // repetitive"): a tile is never the theme of the collection featured below
  // it, and never uses a photograph a featured walk or another tile uses.
  var IDEA_FILTERS = ['query', 'theme', 'shade', 'dist', 'terrain', 'searched'];
  function withChip(chip, work) {
    var keep = {};
    IDEA_FILTERS.forEach(function (k) { keep[k] = state[k]; });
    applyChip(chip);
    if (chip.dist) state.dist = chip.dist;
    if (chip.terrain) state.terrain = chip.terrain;
    var out = work();
    IDEA_FILTERS.forEach(function (k) { state[k] = keep[k]; });
    return out;
  }
  // "We stay in nature" (owner, 5 Dec 2026): a tile's cover is a landscape,
  // not a village street or a car park, and no data says which photograph is
  // which. So each idea names the walks whose photograph is a landscape, in
  // order; the first that is in the idea's list this month and not already on
  // the page is used. An idea with none of these falls back to its
  // best-matching walk's photograph.
  var IDEA_COVERS = {
    'below-snow': ['osm-14058492', 'osm-15791408', 'osm-11774783', 'osm-12150790'],
    lakes: ['paganella-giro-del-lago-di-molveno', 'cembra-lago-santo', 'osm-12363235', 'lago-carezza', 'osm-19974724'],
    u5: ['osm-2179746', 'osm-11774783', 'osm-12150790', 'osm-3202880'],
    soft: ['paganella-andalo-tana-ermellino', 'osm-12150790', 'osm-11774783', 'cembra-lago-lases-buse-giaz'],
  };
  function weeklyIdeas(featuredCollection, featuredWalks) {
    var ideas = [];
    var used = {};
    (featuredWalks || []).forEach(function (entry) { if (entry.t.imageIcon) used[entry.t.imageIcon] = true; });
    // This week's collection is the first tile, twice as wide (owner, 5 Dec
    // 2026): one list of ideas, not a tile row and a second "featured" block.
    var lead = null;
    if (featuredCollection && featuredCollection.coverImage) {
      used[featuredCollection.coverImage] = true;
      lead = { wide: true, kicker: tx('This week’s collection'), title: featuredCollection.title, image: featuredCollection.coverImage,
        count: Array.isArray(featuredCollection.trailIds) ? featuredCollection.trailIds.length : 0,
        href: 'collections.html?collection=' + encodeURIComponent(featuredCollection.id), collection: featuredCollection };
    }
    var catalogue = window.DoloPawsCollections;
    var month = new Date().getMonth() + 1;
    var collections = catalogue && typeof catalogue.all === 'function' ? catalogue.all() : [];
    collections.forEach(function (c) {
      if (PAUSED_FEATURE_COUNTRIES.indexOf(c.countryCode) !== -1 || !c.coverImage || used[c.coverImage]) return;
      if (featuredCollection && c.id === featuredCollection.id) return;
      if (typeof catalogue.fitsMonth === 'function' && !catalogue.fitsMonth(c, month)) return;
      used[c.coverImage] = true;
      ideas.push({ title: c.title, image: c.coverImage, count: Array.isArray(c.trailIds) ? c.trailIds.length : 0,
        href: 'collections.html?collection=' + encodeURIComponent(c.id), collection: c });
    });
    // The season's chips, then lake walks, short walks and easy walks, so
    // there are four ideas in most weeks.
    var seasonal = seasonChips.chips.slice();
    var chipsApi = window.OrmaSeasonalChips;
    if (chipsApi && !seasonal.some(function (chip) { return chip.theme === 'lakes'; })) {
      seasonal.push({ theme: 'lakes', text: chipsApi.themeLabel('lakes') });
    }
    seasonal.push({ dist: 'u5', text: t('hp.filters.under5', 'Under 5 km') });
    seasonal.push({ terrain: 'soft', text: tx('Easy walks') });
    seasonal.forEach(function (chip) {
      // The collection featured below is this theme already.
      if (chip.theme && featuredCollection && chip.theme === featuredCollection.id) return;
      // The same walks the tile opens, counted the way the Trails page does.
      var matching = withChip(chip, rankedList);
      if (matching.length < 3) return;
      var withPhoto = matching.filter(function (e) { return e.t.imageIcon && !used[e.t.imageIcon]; });
      var wanted = IDEA_COVERS[chip.theme || chip.dist || chip.terrain || chip.query] || [];
      var named = wanted.map(function (id) {
        return withPhoto.filter(function (e) { return e.t.id === id; })[0];
      }).filter(Boolean)[0];
      // A place (Alpe di Siusi) is a tile only with a named landscape: its
      // best-matching walks are often photographed in the village.
      var cover = named || (chip.query ? null : withPhoto[0]);
      if (!cover) return;
      used[cover.t.imageIcon] = true;
      ideas.push({ title: chip.text, image: responsiveThumbs[cover.t.imageIcon] || cover.t.imageIcon,
        count: matching.length, href: withChip(chip, browseHref), chip: chip });
    });
    // The ideas slide sideways (owner, 5 Dec 2026), so there can be more
    // than four: up to seven besides this week's collection.
    var tiles = ideas.slice(0, 7);
    return lead ? [lead].concat(tiles) : tiles;
  }
  // Each tile peeks at its three best walks for the dog (owner, 5 Dec 2026).
  function ideaWalks(idea) {
    var list = [];
    try {
      if (idea.chip) list = withChip(idea.chip, rankedList);
      else if (idea.collection) list = featured(idea.collection);
    } catch (e) { list = []; }
    return list.slice(0, 3).map(function (entry) {
      return { name: trailDisplayName(entry.t), score: Math.round(entry.score || 0) };
    }).filter(function (w) { return w.name; });
  }
  function ideaHtml(idea) {
    var walks = ideaWalks(idea);
    var peek = walks.length
      ? '<span class="hp-idea-peek"><span class="hp-idea-peek-head">' + esc(tx('Best for {name}', { name: routeDogSubject(state.dog) })) + '</span>' +
        walks.map(function (w) {
          return '<span class="hp-idea-peek-row"><span>' + esc(w.name) + '</span><b>' + esc(String(w.score)) + '%</b></span>';
        }).join('') + '</span>'
      : '';
    return '<a class="hp-idea' + (idea.wide ? ' hp-idea--wide' : '') + '" href="' + esc(idea.href) + '">' +
      '<span class="hp-idea-photo"><img src="' + esc(idea.image) + '" alt="" loading="lazy" decoding="async"></span>' +
      '<span class="hp-idea-body">' + (idea.kicker ? '<span class="hp-idea-kicker">' + esc(idea.kicker) + '</span>' : '') +
      '<span class="hp-idea-title">' + esc(idea.title) + '</span>' +
      (idea.count ? '<span class="hp-idea-count">' + esc(countText(idea.count)) + '</span>' : '') +
      peek + '</span></a>';
  }

  // ---- the preview: one real walk, scored (owner, 5 Dec 2026) ----
  // Shows how ORMA works instead of describing it: a drawn map in the match
  // colours and one walk from this week's collection with its verdict and the
  // few things that decided it. The rows come from the same recommendation
  // the trail page explains (recommendation-decision.js).
  var PREVIEW_FACTS = /^trail\.(distance|ascent|water|heat)\./;
  function fitRows(verdict) {
    var decision = window.DoloPawsRecommendationDecision;
    if (!verdict || !verdict.recommendation || !decision || typeof decision.present !== 'function') return [];
    try {
      var dog = state.dog === 'medium' ? '' : ((dogMeta() || {}).name || '');
      var view = decision.present(verdict.recommendation, { translate: window.t, dogName: dog });
      var rows = Array.isArray(view.factorRows) ? view.factorRows : [];
      var costs = rows.filter(function (r) { return r.tone !== 'ok'; }).slice(0, 1);
      var fits = rows.filter(function (r) { return r.tone === 'ok' && PREVIEW_FACTS.test(String(r.code || '')); });
      return costs.concat(fits).slice(0, 4);
    } catch (e) { return []; }
  }
  function previewWalk(walks) {
    var scored = (walks || []).map(function (entry) {
      var verdict = verdictOf(entry.t);
      return { t: entry.t, verdict: verdict, rows: fitRows(verdict) };
    }).filter(function (w) { return w.verdict && w.verdict.label; });
    // A walk with something to weigh shows more than one where all is fine.
    return scored.filter(function (w) { return w.rows.some(function (r) { return r.tone !== 'ok'; }); })[0] || scored[0] || null;
  }
  // ---- how a walk fits the dog, on its route (owner, 5 Dec 2026) ----
  // The walk's own line, with the places that move its score marked where
  // they are: the steepest stretch and the top (from the height profile) and
  // any water on the way. A switch scores the same walk for another dog.
  var routeDog = '';
  function routeDogs() {
    // The guest's own dog (kept on the device) first, then plain sizes.
    return state.custom ? ['custom', 'small', 'medium', 'large'] : ['small', 'medium', 'large'];
  }
  function routeDogName(key) {
    if (key === 'custom' && state.custom) return state.custom.meta.name;
    return (PRESETS[key] || PRESETS.medium).name;
  }
  // In a sentence: "for a medium dog", "for Bella".
  function routeDogSubject(key) {
    if (key === 'small') return tx('a small dog');
    if (key === 'large') return tx('a large dog');
    return key === 'medium' ? tr('recommendation.subject.guest', 'a medium dog') : routeDogName(key);
  }
  function withDog(key, work) {
    var keep = state.dog;
    state.dog = key;
    try { return work(); } finally { state.dog = keep; }
  }
  function kmAlong(path) {
    var out = [0];
    for (var i = 1; i < path.length; i++) {
      var a = path[i - 1], b = path[i];
      var r = Math.PI / 180;
      var dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
      var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
      out.push(out[i - 1] + 12742 * Math.asin(Math.min(1, Math.sqrt(h))));
    }
    return out;
  }
  function pointAtKm(path, along, km, total) {
    // The profile's km and the line's own length differ a little: scale.
    var want = total && along[along.length - 1] ? km * along[along.length - 1] / total : km;
    for (var i = 1; i < along.length; i++) if (along[i] >= want) return path[i];
    return path[path.length - 1];
  }
  function routePlaces(t, rows) {
    var path = Array.isArray(t.path) ? t.path.filter(function (p) { return Array.isArray(p) && isFinite(p[0]) && isFinite(p[1]); }) : [];
    if (path.length < 2) return null;
    var along = kmAlong(path);
    var prof = Array.isArray(t.elevationProfile) ? t.elevationProfile.filter(function (p) { return p && isFinite(p.km) && isFinite(p.elev); }) : [];
    var total = prof.length ? prof[prof.length - 1].km : 0;
    var toneOf = function (re) {
      var row = rows.filter(function (r) { return re.test(String(r.code || '')); })[0];
      return row ? (row.tone === 'ok' ? 'ok' : 'cost') : '';
    };
    var places = [{ kind: 'start', at: path[0], label: tx('Start'), tone: '' }];
    if (prof.length > 2) {
      var top = prof.reduce(function (a, b) { return b.elev > a.elev ? b : a; });
      var steep = null;
      for (var i = 1; i < prof.length; i++) {
        var run = prof[i].km - prof[i - 1].km;
        if (run <= 0) continue;
        var grade = (prof[i].elev - prof[i - 1].elev) / (run * 10);
        if (!steep || grade > steep.grade) steep = { grade: grade, km: (prof[i].km + prof[i - 1].km) / 2 };
      }
      if (steep && steep.grade >= 8) {
        places.push({ kind: 'steep', at: pointAtKm(path, along, steep.km, total), tone: toneOf(/ascent|steep|grade/),
          label: tx('Steepest stretch · {pct}%', { pct: Math.round(steep.grade) }) });
      }
      if (top.km > 0.2 && total - top.km > 0.2) {
        places.push({ kind: 'top', at: pointAtKm(path, along, top.km, total), tone: '',
          label: tx('Highest point · {m} m', { m: num(Math.round(top.elev)) }) });
      }
    }
    (Array.isArray(t.waterSources) ? t.waterSources : []).filter(function (w) { return w && isFinite(w.lat) && isFinite(w.lng); }).slice(0, 2).forEach(function (w) {
      places.push({ kind: 'water', at: [w.lat, w.lng], tone: toneOf(/water/) || 'ok', label: tx('Water') });
    });
    return { path: path, places: places };
  }
  // `onMap` is the real map's projection ({ W, H, xy }): the marks are drawn
  // in its pixels over its own route line, so no drawn line or contours.
  function routeSvg(route, onMap) {
    var W = onMap ? onMap.W : 600, H = onMap ? onMap.H : 380, pad = 46;
    var lats = route.path.map(function (p) { return p[0]; }).concat(route.places.map(function (p) { return p.at[0]; }));
    var lngs = route.path.map(function (p) { return p[1]; }).concat(route.places.map(function (p) { return p.at[1]; }));
    var minLat = Math.min.apply(null, lats), maxLat = Math.max.apply(null, lats);
    var minLng = Math.min.apply(null, lngs), maxLng = Math.max.apply(null, lngs);
    var k = Math.cos((minLat + maxLat) / 2 * Math.PI / 180);
    var spanX = Math.max((maxLng - minLng) * k, 1e-6), spanY = Math.max(maxLat - minLat, 1e-6);
    var scale = Math.min((W - pad * 2) / spanX, (H - pad * 2) / spanY);
    var ox = (W - spanX * scale) / 2, oy = (H - spanY * scale) / 2;
    var xy = onMap ? onMap.xy : function (p) { return [ox + (p[1] - minLng) * k * scale, oy + (maxLat - p[0]) * scale]; };
    var d = route.path.map(function (p, i) { var q = xy(p); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('');
    var c = (window.ORMAMapStyle && window.ORMAMapStyle.MATCH_COLOURS) || {};
    var colour = { ok: c.good || '#66997A', cost: c.poor || '#9C3A25', '': '#27352B' };
    // Two places can share a spot (the start is often where the water is):
    // a label that would cover an earlier one moves up or down with a short
    // line back to its point, circles that would sit on each other spread
    // apart, and every circle is drawn above every label.
    var boxes = [], dots = [];
    var placed = route.places.map(function (p) {
      var q = xy(p.at);
      var w = Math.min(230, 16 + p.label.length * 7.4);
      // On the side with room, so a label near the edge never covers its dot.
      var left = q[0] - 16 - w >= 4 && (q[0] > W * 0.6 || q[0] + 16 + w > W - 4);
      var bx = left ? q[0] - 16 - w : q[0] + 16;
      bx = Math.max(4, Math.min(W - w - 4, bx));
      var cx = q[0], cy = q[1];
      dots.forEach(function (o) { if (Math.abs(o[0] - cx) < 22 && Math.abs(o[1] - cy) < 22) cx = o[0] + (left ? -24 : 24); });
      dots.push([cx, cy]);
      var by = cy - 13;
      var clash = function (y) { return boxes.some(function (b) { return bx < b.x + b.w + 4 && b.x < bx + w + 4 && y < b.y + 30 && b.y < y + 30; }); };
      for (var step = 1; clash(by) && step < 8; step++) {
        var off = Math.ceil(step / 2) * 32 * (step % 2 ? 1 : -1);
        var y = Math.max(4, Math.min(H - 30, cy - 13 + off));
        if (!clash(y)) { by = y; break; }
      }
      boxes.push({ x: bx, y: by, w: w });
      return { p: p, x: q[0], y: q[1], cx: cx, cy: cy, bx: bx, by: by, w: w };
    });
    var labels = placed.map(function (m) {
      var ly = m.by + 13;
      var lead = Math.abs(ly - m.cy) > 1
        ? '<path d="M' + m.cx.toFixed(1) + ' ' + m.cy.toFixed(1) + 'L' + (m.bx < m.cx ? m.bx + m.w : m.bx).toFixed(1) + ' ' + ly.toFixed(1) + '" stroke="#27352B" stroke-width="1.2" fill="none"/>' : '';
      return '<g class="hp-route-mark hp-route-mark--' + m.p.kind + '">' + lead +
        '<rect x="' + m.bx.toFixed(1) + '" y="' + m.by.toFixed(1) + '" width="' + m.w.toFixed(1) + '" height="26" rx="8" fill="#fff" opacity=".95"/>' +
        '<text x="' + (m.bx + 8).toFixed(1) + '" y="' + (ly + 4.5).toFixed(1) + '">' + esc(m.p.label) + '</text></g>';
    }).join('');
    var marks = labels + placed.map(function (m) {
      var p = m.p;
      var sign = p.kind === 'start' ? 'S' : p.tone === 'cost' ? '−' : p.tone === 'ok' ? '+' : '▲';
      return '<g class="hp-route-mark hp-route-mark--' + p.kind + '">' +
        '<circle cx="' + m.cx.toFixed(1) + '" cy="' + m.cy.toFixed(1) + '" r="11" fill="' + colour[p.tone] + '" stroke="#fff" stroke-width="3"/>' +
        '<text class="hp-route-sign" x="' + m.cx.toFixed(1) + '" y="' + (m.cy + 4.5).toFixed(1) + '" text-anchor="middle">' + sign + '</text></g>';
    }).join('');
    var contours = [0, 1, 2, 3, 4, 5, 6].map(function (i) {
      var y = 30 + i * 55;
      return '<path d="M-10 ' + y + ' C150 ' + (y - 24) + ' 260 ' + (y + 26) + ' 380 ' + (y - 6) + ' S560 ' + (y - 30) + ' 620 ' + (y - 8) + '"/>';
    }).join('');
    return '<svg class="hp-route-svg" viewBox="0 0 ' + Math.round(W) + ' ' + Math.round(H) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="' + esc(tx('The walk’s route with the places that change its score')) + '">' +
      (onMap ? '' :
        '<g fill="none" stroke="#C9D4BE" stroke-width="1.2">' + contours + '</g>' +
        '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="' + d + '" fill="none" stroke="#9C3A25" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>') +
      marks + '</svg>';
  }
  // The route on a real map (owner, 6 Dec: the drawn background was "not
  // accurate, just a sketch"): the trail page's base, marked network and
  // contours, and its walk line in the walk's fit colour (explore-map.js).
  // The marks are drawn again in the map's own pixels so they sit on the
  // line. The drawing above stays until the map is ready, and if it fails.
  // The map is a picture: the card is the link. It is kept when a dog switch
  // re-renders the card, so only the colour and the marks change.
  var routeMap = null;
  var routeShown = null;
  function routeColour(verdict) {
    var style = window.ORMAMapStyle;
    var fit = verdict && style && typeof style.fitForCategory === 'function' ? style.fitForCategory(verdict.category) : '';
    if (fit && style.MATCH_COLOURS && style.MATCH_COLOURS[fit]) return style.MATCH_COLOURS[fit];
    return '#9C3A25';
  }
  function drawRouteMarks() {
    var shown = routeShown;
    var map = routeMap && routeMap.map;
    if (!shown || !map || !routeMap.ready) return;
    var box = map.getContainer();
    var host = box.parentNode && box.parentNode.querySelector('.hp-route-overlay');
    if (!host || !box.clientWidth || !box.clientHeight) return;
    host.innerHTML = routeSvg(shown.route, {
      W: box.clientWidth, H: box.clientHeight,
      xy: function (p) { var q = map.project([Number(p[1]), Number(p[0])]); return [q.x, q.y]; },
    });
    box.parentNode.classList.add('hp-route-map--real');
  }
  function syncRouteMap() {
    var shown = routeShown;
    var map = routeMap && routeMap.map;
    if (!shown || !map || !routeMap.ready) return;
    var explore = window.ORMAExploreMap;
    explore.setSelected(map, shown.t, { routeColor: shown.colour, fit: false });
    if (routeMap.id !== String(shown.t.id)) {
      var bounds = new window.maplibregl.LngLatBounds();
      shown.route.path.concat(shown.route.places.map(function (p) { return p.at; }))
        .forEach(function (p) { bounds.extend([Number(p[1]), Number(p[0])]); });
      map.fitBounds(bounds, { padding: 46, maxZoom: 16, duration: 0 });
      routeMap.id = String(shown.t.id);
    }
    drawRouteMarks();
  }
  function mountRouteMap() {
    var slot = document.getElementById('hpRouteMap');
    var shown = routeShown;
    if (!slot) return;
    // A dog switch: the same map moves into the new card.
    if (routeMap && routeMap.map) {
      var old = routeMap.map.getContainer();
      slot.parentNode.replaceChild(old, slot);
      old.id = 'hpRouteMap';
      routeMap.map.resize();
      syncRouteMap();
      return;
    }
    var explore = window.ORMAExploreMap;
    var runtime = window.DoloPawsMapRuntime;
    if (!shown || !explore || !runtime) return;
    routeMap = { map: null, ready: false, id: '' };
    var mine = routeMap;
    runtime.whenVisible(slot, function () {
      var box = document.getElementById('hpRouteMap');
      if (routeMap !== mine || !box || !window.maplibregl) return null;
      var map = new window.maplibregl.Map(explore.mapOptions({ container: box, interactive: false }));
      mine.map = map;
      map.on('load', function () {
        Promise.resolve(explore.setupBase(map)).then(function (beforeIds) {
          explore.addTrailLayers(map, beforeIds, { colour: '#9AA19C' });
          mine.ready = true;
          syncRouteMap();
        }).catch(function () {});
      });
      map.on('resize', drawRouteMarks);
      return map;
    }, { rootMargin: '400px 0px' });
  }
  var routeWalkCache = null;
  // The walk to show (owner, 7 Dec 2026): one that is very good for the
  // visitor's own dog, so the preview recommends rather than warns. The
  // week's collection first; when none of its walks is a strong option for
  // this dog, the best-ranked walk with a line on the map. The highest score
  // wins; between equal scores, the one that moves most between the dogs, so
  // the switch still shows something.
  function strongFor(score) {
    var shared = window.OrmaMatchVerdict;
    var v = shared && typeof shared.verdictFor === 'function' ? shared.verdictFor(score) : null;
    return !!(v && v.category === 'strong-option');
  }
  function routeWalk() {
    var collection = weeklyCollection();
    var catalogue = window.DoloPawsCollections;
    var who = state.dog === 'custom' && state.custom ? 'custom:' + JSON.stringify(state.custom.profile) : state.dog;
    var cacheKey = (collection && collection.id) + '|' + who;
    if (routeWalkCache && routeWalkCache.key === cacheKey) return routeWalkCache.walk;
    var hasLine = function (t) { return Array.isArray(t.path) && t.path.length > 1; };
    var pick = function (pool) {
      var best = null;
      pool.filter(hasLine).slice(0, 24).forEach(function (t) {
        var mine = withDog(state.dog, function () { return scoreOf(t); });
        var scores = routeDogs().map(function (k) { return withDog(k, function () { return scoreOf(t); }); });
        var spread = Math.max.apply(null, scores) - Math.min.apply(null, scores);
        var verdict = withDog(state.dog, function () { return verdictOf(t); });
        var strong = verdict ? verdict.category === 'strong-option' : strongFor(mine);
        var better = !best || (strong && !best.strong) ||
          (strong === best.strong && (mine > best.mine || (mine === best.mine && spread > best.spread)));
        if (better) best = { t: t, strong: strong, spread: spread, mine: mine };
      });
      return best;
    };
    var fromCollection = pick(collection && catalogue && typeof catalogue.trailsFor === 'function' ? catalogue.trailsFor(collection, trails) : []);
    var best = fromCollection;
    if (!best || !best.strong) {
      var ranked = [];
      try { ranked = rankedList().map(function (e) { return e.t; }); } catch (e) { ranked = []; }
      var overall = pick(ranked);
      if (overall && (overall.strong || !best || overall.mine > best.mine)) best = overall;
    }
    var walk = best ? { t: best.t } : null;
    routeWalkCache = { key: cacheKey, walk: walk };
    return walk;
  }
  function previewHtml(walks) {
    var key = routeDog && routeDogs().indexOf(routeDog) !== -1 ? routeDog
      : routeDogs().indexOf(state.dog) !== -1 ? state.dog : 'medium';
    // The same walk for every dog, so the switch compares like with like:
    // the walk of the week's collection whose score differs most between the
    // dogs, so switching shows something (an easy walk suits every dog).
    var base = routeWalk() || previewWalk(walks);
    if (!base) return '';
    var walk = withDog(key, function () {
      var v = verdictOf(base.t);
      return v && v.label ? { t: base.t, verdict: v, rows: fitRows(v) } : (base.verdict ? base : null);
    });
    if (!walk) return '';
    var route = routePlaces(walk.t, walk.rows);
    routeShown = route ? { t: walk.t, route: route, colour: routeColour(walk.verdict) } : null;
    var title = state.dog === 'custom' && state.custom
      ? tx('How a walk fits {name}', { name: state.custom.meta.name })
      : tx('How a walk fits your dog');
    var pct = typeof walk.verdict.score === 'number' && isFinite(walk.verdict.score) ? Math.round(walk.verdict.score) + '%' : '';
    var dogBtn = function (k) {
      var on = k === key;
      var sub = k === 'custom' ? (state.custom && state.custom.meta.sub) || '' : k === 'medium' ? tx('10–25 kg') : (PRESETS[k] || {}).sub || '';
      return '<button type="button" class="hp-route-dog" data-action="route-dog" data-dog="' + esc(k) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        esc(routeDogName(k)) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</button>';
    };
    // The chosen dog first, then the others under a plain prompt, so it is
    // clear the other chips are there to try.
    var others = routeDogs().filter(function (k) { return k !== key; });
    var onlySizes = others.every(function (k) { return k !== 'custom'; });
    // A guest with no dog is asked to add one; a guest whose dog lives only
    // on this device is asked to save it (owner, 9 Dec 2026). The homepage
    // is the signed-out one, so a device dog is never saved yet.
    var ask = state.custom
      ? '<button type="button" class="hp-route-dog hp-route-add" data-action="route-add-dog">' +
          esc(tx('Save {name}’s profile', { name: state.custom.meta.name })) + '<small>' + esc(tx('Free account')) + '</small></button>'
      : '<button type="button" class="hp-route-dog hp-route-add" data-action="route-add-dog">' +
          esc(tx('+ Add your dog')) + '<small>' + esc(tx('Scores tuned to them')) + '</small></button>';
    var dogs = '<span>' + esc(tx('Scored for')) + '</span>' + dogBtn(key) +
      (others.length ? '<span class="hp-route-try">' + esc(tx(onlySizes ? 'Try another size:' : 'Try another dog:')) + '</span>' + others.map(dogBtn).join('') : '') +
      ask;
    var rows = walk.rows.map(function (r) {
      var ok = r.tone === 'ok';
      return '<li class="hp-fit hp-fit--' + (ok ? 'ok' : 'cost') + '"><b>' + esc(r.topic) + '</b>' +
        (ok && r.detail ? '<span>' + esc(r.detail) + '</span>' : '<span></span>') + '<em>' + esc(r.status) + '</em></li>';
    }).join('');
    return '<section class="hp-preview hp-route" id="hpRoute" aria-labelledby="hpPreviewTitle">' +
      '<div class="hp-coll-head"><h2 class="hp-feat-h2" id="hpPreviewTitle">' + esc(title) + '</h2>' +
        '<a class="hp-how-link hp-ideas-all" href="browse-trails.html#map">' + esc(tx('Open the full map →')) + '</a></div>' +
      '<p class="hp-route-lede">' + esc(tx('The same walk scores differently for each dog. The marks show where things happen on the route.')) + '</p>' +
      '<div class="hp-route-dogs" role="group" aria-label="' + esc(tx('Try another dog:')) + '">' + dogs + '</div>' +
      '<div class="hp-preview-card hp-route-card">' +
        '<a class="hp-preview-map hp-route-map" href="' + esc(trailHref(walk.t)) + '">' +
          (route ? '<span class="hp-route-basemap" id="hpRouteMap"></span><span class="hp-route-overlay">' + routeSvg(route) + '</span>' : '') + '</a>' +
        (route ? '<ul class="hp-route-key">' + route.places.map(function (p) {
          return '<li class="hp-route-key--' + esc(p.tone || 'plain') + '"><i>' + (p.kind === 'start' ? 'S' : p.tone === 'cost' ? '\u2212' : p.tone === 'ok' ? '+' : '\u25B2') + '</i>' + esc(p.label) + '</li>';
        }).join('') + '</ul>' : '') +
        '<div class="hp-preview-walk hp-route-side">' +
          '<span class="hp-preview-meta">' + esc(cardMetaLine(walk.t)) + '</span>' +
          '<span class="hp-preview-name">' + esc(trailDisplayName(walk.t)) + '</span>' +
          '<span class="hp-route-score"><b class="hp-route-pct hp-route-pct--' + esc(walk.verdict.tone) + '">' + esc(pct) + '</b>' +
            '<span class="hp-preview-verdict hp-preview-verdict--' + esc(walk.verdict.tone) + '">' + esc(walk.verdict.label) + ' <small>' + esc(tx('for {name}', { name: routeDogSubject(key) })) + '</small></span></span>' +
          (rows ? '<span class="hp-route-kick">' + esc(tx('What made this score')) + '</span><ul class="hp-fits">' + rows + '</ul>' : '') +
          '<span class="hp-route-go"><a class="hp-route-open" href="' + esc(trailHref(walk.t)) + '">' + esc(tx('Open this walk →')) + '</a>' +
          '<a class="hp-how-link" href="how-scoring-works.html">' + esc(tx('How ORMA scores a walk →')) + '</a></span>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function renderContent() {
    if (state.searched) {
      var list = rankedList();
      var q = state.query.trim();
      var title = q ? tr('hp.results.matching', 'Trails matching “{query}”', { query: esc(q) }) : esc(tr('hp.results.filtered', 'Filtered trails'));
      var sub = tr('hp.results.rankedFor', '{count} · ranked for {name}', { count: countText(list.length), name: esc(dogMeta().name) });
      var body;
      if (list.length) {
        body = '<div class="hp-list">' + list.map(rowHtml).join('') + '</div>';
      } else {
        body = '<div class="hp-empty"><h3>' + esc(tr('hp.results.empty', 'No trails match those filters')) + '</h3>' +
          '<p>' + esc(tr('hp.results.emptyHint', 'Try widening your distance or clearing a filter.')) + '</p>' +
          '<button type="button" class="hp-search-btn" data-action="reset">' + esc(tr('hp.sug.reset', 'Reset filters')) + '</button></div>';
      }
      el.content.innerHTML =
        '<div class="hp-results-head"><div><div class="hp-results-title">' + title + '</div>' +
        '<div class="hp-results-sub">' + sub + '</div></div>' +
        '<button type="button" class="hp-clear" data-action="clear">' + tx('Clear search') + '</button></div>' + body;
    } else {
      var collection = weeklyCollection();
      var feat = featured(collection);
      // Nothing is shown twice: the collection is the first tile, so its
      // walks' photographs are free for the other tiles.
      var ideas = weeklyIdeas(collection, []);
      var ideasHtml = ideas.length
        ? '<section class="hp-ideas" aria-labelledby="hpIdeasTitle">' +
            '<div class="hp-coll-head"><div>' +
              '<div class="hp-kick hp-kick-left">' + esc(seasonChips.label || tx('Ideas')) + '</div>' +
              '<h2 class="hp-feat-h2" id="hpIdeasTitle">' + esc(tx('Ideas for this week')) + '</h2></div>' +
              '<span class="hp-ideas-tools"><a class="hp-how-link hp-ideas-all" href="collections.html">' + esc(tx('All collections →')) + '</a>' +
              '<span class="hp-rail-arrows"><button type="button" class="hp-rail-btn" data-action="ideas-prev" aria-label="' + esc(tx('Previous ideas')) + '">‹</button>' +
              '<button type="button" class="hp-rail-btn" data-action="ideas-next" aria-label="' + esc(tx('More ideas')) + '">›</button></span></span></div>' +
            '<div class="hp-ideas-grid hp-ideas-rail' + (ideas[0] && ideas[0].wide ? ' hp-ideas-grid--lead' : '') + '" id="hpIdeasRail">' + ideas.map(ideaHtml).join('') + '</div>' +
          '</section>'
        : '';
      // Ideas, then the preview. White is only for what can be tapped: the
      // tiles and the preview card. Headings sit on the page.
      el.content.innerHTML = ideasHtml + previewHtml(feat);
      mountRouteMap();
    }
  }

  function closeMenus() { state.menu = null; syncMenus(); }

  function syncMenus() {
    var map = { dog: el.dogMenu, filters: el.filtersPanel };
    var btns = { dog: el.dogPill, filters: el.filtersBtn };
    Object.keys(map).forEach(function (k) {
      var open = state.menu === k;
      map[k].hidden = !open;
      btns[k].setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    var scrim = document.getElementById('hpMenuScrim');
    if (state.menu && !scrim) {
      scrim = document.createElement('div');
      scrim.id = 'hpMenuScrim';
      scrim.className = 'hp-menu-scrim';
      scrim.addEventListener('click', closeMenus);
      document.body.appendChild(scrim);
    } else if (!state.menu && scrim) {
      scrim.remove();
    }
  }

  function renderAll() {
    renderDogPill();
    renderDogMenu();
    renderFiltersPanel();
    renderFiltersButton();
    renderGuestBar();
    renderHero();
    renderSuggest();
    renderContent();
  }

  function resetFilters() {
    state.duration = 'day';
    state.dist = 'any'; state.diff = 'any'; state.terrain = 'any';
    state.shade = 'any'; state.minMatch = 0; state.hasWater = false;
    state.theme = '';
  }

  function runSearch() {
    window.location.href = browseHref();
  }

  // ---- static one-time setup ----
  function setupStatic() {
    var chips = window.OrmaSeasonalChips;
    if (chips) seasonChips = chips.chipsFor(new Date(), trails);
    if (el.popularLabel && seasonChips.label) {
      el.popularLabel.innerHTML = '<svg class="hp-popular-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        (SEASON_ICONS[seasonChips.id] || '') + '</svg>' + esc(seasonChips.label);
      el.popularLabel.setAttribute('data-season', seasonChips.id);
    }
    el.popular.innerHTML = seasonChips.chips.map(function (p, i) {
      return '<button type="button" class="hp-chip" data-pop="' + i + '">' + esc(p.text) + '</button>';
    }).join('');
  }

  // ---- mini-wizard ----
  // Option labels are looked up at render time so a language switch (which
  // reloads the page) and the English fallback both take the same path.
  function sizeOpts() {
    return [{ label: t('hp.wizard.size.small', 'Small'), v: 'small' }, { label: t('hp.wizard.size.medium', 'Medium'), v: 'medium' }, { label: t('hp.wizard.size.large', 'Large'), v: 'large' }];
  }
  function energyOpts() {
    return [{ label: t('hp.wizard.energy.low', 'Low'), v: 'low' }, { label: t('hp.wizard.energy.medium', 'Medium'), v: 'medium' }, { label: t('hp.wizard.energy.high', 'High'), v: 'high' }];
  }
  function terrainOpts() {
    return [{ label: t('hp.wizard.terrain.soft', 'Gentle slopes only'), v: 'soft' }, { label: t('hp.wizard.terrain.gravel', 'Moderately steep is fine'), v: 'gravel' }, { label: t('hp.wizard.terrain.any', 'Steep is fine'), v: 'any' }];
  }
  function heatOpts() {
    return [{ label: t('hp.wizard.heat.yes', 'Yes, gets hot easily'), v: true }, { label: t('hp.wizard.heat.no', 'No, handles heat fine'), v: false }];
  }
  var SIZE_FALLBACK = { small: 'Small', medium: 'Medium', large: 'Large' };
  var ENERGY_SUMMARY_FALLBACK = { low: 'Low energy', medium: 'Medium energy', high: 'High energy' };
  var TERRAIN_SUMMARY_FALLBACK = { soft: 'Gentle slopes only', gravel: 'Up to moderately steep', any: 'Any steepness' };
  // The wizard's steepness answer as the profile's steepnessLimit (scoring/recommendation-v1.js).
  var STEEPNESS_LIMIT = { soft: 0, gravel: 1 };
  function sizeLabel(size) { return t('hp.wizard.size.' + size, SIZE_FALLBACK[size] || cap(size)); }
  function energySummary(energy) { return t('hp.wizard.summary.energy.' + energy, ENERGY_SUMMARY_FALLBACK[energy] || cap(energy) + ' energy'); }
  function terrainSummary(tol) { return t('hp.wizard.summary.terrain.' + tol, TERRAIN_SUMMARY_FALLBACK[tol] || ''); }
  function yourDog() { return t('hp.wizard.yourDogCap', 'Your dog'); }
  // Open chairlifts: asked only for a small dog, because the scorer treats a
  // dog over 8 kg as unsafe on an open chair whatever the owner says (it has
  // to be held on a lap). Same values as the full wizard and the account.
  // Copy comes from i18n.js (loaded before this script); the English literal
  // stays as the fallback so the wizard renders even without the dictionary.
  function t(key, fallback, vars) {
    var s = (typeof window.t === 'function') ? window.t(key, vars) : key;
    if (s === key) { s = fallback; if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]); }
    return s;
  }
  // `t` is shadowed by trail parameters in a few renderers; `tr` is the same lookup under a safe name.
  var tr = t;
  function countText(n) { return tr(n === 1 ? 'hp.count.one' : 'hp.count.many', n === 1 ? '{n} trail' : '{n} trails', { n: n }); }
  function chairliftOpts() {
    return [
      { label: t('hp.wizard.chairlift.never', 'Not for us, or never tried'), v: 'never' },
      { label: t('hp.wizard.chairlift.ok', 'Yes, held on my lap with harness and lead'), v: 'ok' },
    ];
  }
  function asksChairlift(w) { return w.size === 'small'; }
  var releaseWizardFocus = null;

  function optBtns(opts, cur, field, col) {
    return '<div class="hp-wiz-opts' + (col ? ' col' : '') + '">' + opts.map(function (o) {
      var sel = String(cur) === String(o.v) ? ' sel' : '';
      return '<button type="button" class="hp-wiz-opt' + sel + '" aria-pressed="' + (sel ? 'true' : 'false') + '" data-wfield="' + field + '" data-wval="' + o.v + '">' + esc(o.label) + '</button>';
    }).join('') + '</div>';
  }

  function renderWizard() {
    var w = state.wiz;
    if (state.wizStep === 3) {
      var matches = trails.map(function (t) { return { t: t, score: scoreOf(t) }; })
        .sort(function (a, b) { return b.score - a.score; });
      var dogName = state.custom ? state.custom.meta.name : ((w.name || '').trim() || yourDog());
      var backToTrail = /^(?:trail\.html|trails\/)/.test(wizardReturn());
      var backToPage = !backToTrail && !!wizardReturn() && !/^browse-trails\.html/.test(wizardReturn());
      el.wizStepLabel.textContent = t('hp.wizard.done.step', 'Your matches');
      el.wizTitle.textContent = t('hp.wizard.done.title', '{name}’s profile is ready', { name: dogName });
      el.wizBars.forEach(function (b) { if (b) b.className = 'on'; });
      if (el.wizFoot) el.wizFoot.hidden = true;
      el.wizBody.innerHTML = '<div class="hp-wiz-payoff">' +
        '<p class="hp-wiz-payoff-lead">' + t('hp.wizard.done.lead', 'We ranked {count} trails using {name}’s size, energy and sensitivities. Here are the strongest matches.', { count: matches.length, name: esc(dogName) }) + '</p>' +
        '<div class="hp-wiz-matches">' + matches.slice(0, 3).map(function (entry) {
          var t = entry.t, ti = tier(entry.score);
          return '<a class="hp-wiz-match" href="' + esc(trailHref(t)) + '">' +
            '<span><b>' + esc(trailDisplayName(t)) + '</b><small>' + esc(num(t.distance)) + ' km · ' + esc(valleyOf(t)) + '</small></span>' +
            '<strong style="color:' + ti.color + '">' + entry.score + '%</strong></a>';
        }).join('') + '</div>' +
        '<div class="hp-wiz-payoff-actions">' +
          '<button type="button" id="hpSaveAndBrowseBtn" class="hp-search-btn">' + esc(backToTrail ? t('hp.wizard.done.saveTrail', 'Save profile and go back to the trail') : backToPage ? t('hp.wizard.done.savePage', 'Save profile and go back') : t('hp.wizard.done.save', 'Save profile and see all matches')) + '</button>' +
          '<button type="button" id="hpBrowseWithoutSavingBtn" class="hp-wiz-secondary">' + esc(backToTrail ? t('hp.wizard.done.backTrail', 'Back to the trail without saving') : backToPage ? t('hp.wizard.done.backPage', 'Go back without saving') : t('hp.wizard.done.browse', 'See all matches without saving')) + '</button>' +
        '</div>' +
        '<p class="hp-wiz-device-note">' + esc(t('hp.wizard.done.note', 'Without an account, this profile stays only on this device.')) + '</p>' +
      '</div>';
      return;
    }
    el.wizTitle.textContent = t('hp.wizard.title', 'Tell us about your dog');
    if (el.wizFoot) el.wizFoot.hidden = false;
    el.wizStepLabel.textContent = t('hp.wizard.step', 'Step {n} of 3', { n: state.wizStep + 1 });
    el.wizBars.forEach(function (b, i) { if (b) b.className = i <= state.wizStep ? 'on' : ''; });
    el.wizBack.textContent = state.wizStep === 0 ? t('hp.wizard.cancel', 'Cancel') : t('hp.wizard.back', '← Back');
    el.wizNext.textContent = state.wizStep === 2 ? t('hp.wizard.seeTrails', 'See my trails →') : t('hp.wizard.next', 'Next →');
    var body = '';
    if (state.wizStep === 0) {
      body = '<label class="hp-wiz-q" for="hpWizName">' + esc(t('hp.wizard.name', 'Your dog’s name')) + '</label>' +
        '<input class="hp-wiz-input" id="hpWizName" type="text" placeholder="' + esc(t('hp.wizard.namePh', 'e.g. Rufus')) + '" value="' + esc(w.name) + '">' +
        '<div class="hp-wiz-q">' + esc(t('hp.wizard.size', 'How big are they?')) + '</div>' + optBtns(sizeOpts(), w.size, 'size', false);
    } else if (state.wizStep === 1) {
      body = '<div class="hp-wiz-q">' + esc(t('hp.wizard.energy', 'Energy level')) + '</div>' + optBtns(energyOpts(), w.energy, 'energy', false) +
        '<div class="hp-wiz-q">' + esc(t('hp.wizard.terrain', 'How steep can they go?')) + '</div>' + optBtns(terrainOpts(), w.terrainTol, 'terrainTol', true);
    } else {
      body = '<div class="hp-wiz-q">' + esc(t('hp.wizard.heat', 'Do they struggle in the heat?')) + '</div>' + optBtns(heatOpts(), w.heat, 'heat', true) +
        (asksChairlift(w)
          ? '<div class="hp-wiz-q">' + esc(t('hp.wizard.chairlift.question', 'Do they ride an open chairlift calmly on your lap?')) + '</div>' +
            '<p class="hp-wiz-device-note">' + t('hp.wizard.chairlift.note', 'Some routes depend on an open chairlift. Unless you say otherwise, ORMA keeps those routes out of {name}’s matches.', { name: esc((w.name || '').trim() || t('hp.wizard.yourDog', 'your dog')) }) + '</p>' +
            optBtns(chairliftOpts(), w.chairlift, 'chairlift', true)
          : '') +
        '<div class="hp-wiz-summary"><div class="hp-wiz-summary-h">' + esc(t('hp.wizard.summary', 'Profile summary')) + '</div>' +
        summaryRow(t('hp.wizard.summary.name', 'Name'), (w.name || '').trim() || yourDog()) +
        summaryRow(t('hp.wizard.summary.size', 'Size'), sizeLabel(w.size)) +
        summaryRow(t('hp.wizard.summary.energy', 'Energy'), energySummary(w.energy)) +
        summaryRow(t('hp.wizard.summary.terrain', 'Steepness'), terrainSummary(w.terrainTol)) +
        summaryRow(t('hp.wizard.summary.heat', 'Heat'), w.heat ? t('hp.wizard.summary.heat.yes', 'Heat-sensitive') : t('hp.wizard.summary.heat.no', 'Handles heat fine')) +
        (asksChairlift(w) ? summaryRow(t('hp.wizard.chairlift.summary', 'Chairlifts'), { ok: t('hp.wizard.chairlift.ridesOk', 'Rides calmly on a lap'), never: t('hp.wizard.chairlift.notForUs', 'Not for us') }[w.chairlift] || t('hp.wizard.chairlift.unanswered', 'Not answered')) : '') +
        '</div>';
    }
    el.wizBody.innerHTML = body;
    var nameInput = document.getElementById('hpWizName');
    if (nameInput) nameInput.addEventListener('input', function (e) { state.wiz.name = e.target.value; });
  }
  // The page the reader opened the wizard from (mobile-nav.js adds it as
  // ?next=), so finishing returns them to the trail they were reading instead
  // of the list. Only this site's own pages qualify: a crafted link cannot
  // send a reader elsewhere.
  function wizardReturn() {
    var next = new URLSearchParams(window.location.search).get('next') || '';
    if (/^(?:[a-z]+:|\/\/|\/)/i.test(next)) return '';
    return /^(?:(?:trail|browse-trails|compare|saved|journal|collections|collection|safety-guide|route-planner|downloads|how-scoring-works)\.html|(?:trails|guides)\/[a-z0-9-]+\.html)(?:\?[^#]*)?(?:#.*)?$/i.test(next) ? next : '';
  }
  function summaryRow(k, v) { return '<div class="hp-wiz-summary-row"><span>' + esc(k) + '</span><b>' + esc(v) + '</b></div>'; }

  function focusWizardStep() {
    requestAnimationFrame(function(){
      var target = el.wizBody.querySelector('#hpWizName,.hp-wiz-opt.sel,.hp-wiz-opt');
      if(target) target.focus();
    });
  }
  function openWizard() {
    state.wizOpen = true;
    state.wizStep = 0;
    el.wizard.hidden = false;
    document.body.classList.add('auth-modal-open');
    renderWizard();
    if(window.DoloPawsA11y){
      releaseWizardFocus = window.DoloPawsA11y.openDialog(el.wizard, {
        initialFocus:function(){ return el.wizBody.querySelector('#hpWizName,.hp-wiz-opt'); },
        onEscape:closeWizard,
      });
    } else focusWizardStep();
  }
  function closeWizard() {
    state.wizOpen = false;
    el.wizard.hidden = true;
    document.body.classList.remove('auth-modal-open');
    if(releaseWizardFocus){ releaseWizardFocus(); releaseWizardFocus = null; }
  }

  // Build the SAME profile shape dog-wizard.js:buildProfile() produces, so a
  // later login persists it with zero translation.
  var SIZE_WEIGHT = { small: '5-10', medium: '15-20', large: '30-40' };
  var ENERGY_FITNESS = { low: 'low', medium: 'moderate', high: 'high' };
  var SIZE_FROM_BAND = { u5: 'small', '5-10': 'small', '10-15': 'medium', '15-20': 'medium' };
  function customMeta(name, size, energy, heat) {
    return {
      key: 'custom', name: name, 
      sub: sizeLabel(size) + ' · ' + energySummary(energy).toLowerCase() + (heat ? ' · ' + t('hp.wizard.chip.heat', 'heat-sensitive') : ''),
      badge: name.charAt(0).toUpperCase(), chipBg: 'var(--ink)', chipColor: '#fff',
    };
  }
  // A guest's dog lives on the device (dolopaws-pending-dog-profile) until
  // they sign up, written by this wizard or the full one. Pick it up on load
  // so a reload, or coming back from a trail page, keeps scoring for that dog
  // instead of falling back to the medium-dog guest default.
  function restoreDeviceDog() {
    var profile = null;
    try { profile = JSON.parse(localStorage.getItem('dolopaws-pending-dog-profile') || 'null'); } catch (e) {}
    if (!profile || typeof profile !== 'object' || typeof profile.name !== 'string' || !profile.name.trim()) return false;
    var name = profile.name.trim().slice(0, 80);
    var size = SIZE_FROM_BAND[profile.weightBand] || (profile.weightBand ? 'large' : 'medium');
    var energy = profile.fitness === 'low' ? 'low' : profile.fitness === 'high' ? 'high' : 'medium';
    var heat = (Array.isArray(profile.conditions) && profile.conditions.indexOf('heat') !== -1) || !!profile.heatIssues;
    var chairlift = profile.behaviour && (profile.behaviour.chairlift === 'ok' || profile.behaviour.chairlift === 'never') ? profile.behaviour.chairlift : '';
    state.wiz = { name: name, size: size, energy: energy, terrainTol: profile.steepnessLimit === 0 ? 'soft' : profile.steepnessLimit === 1 ? 'gravel' : 'any', heat: heat, chairlift: chairlift };
    state.custom = { profile: profile, meta: customMeta(name, size, energy, heat) };
    state.dog = 'custom';
    return true;
  }

  function buildCustomProfile() {
    var w = state.wiz;
    var conditions = w.heat ? ['heat'] : [];
    var behaviour = {};
    if (asksChairlift(w) && (w.chairlift === 'ok' || w.chairlift === 'never')) behaviour.chairlift = w.chairlift;
    return {
      name: (w.name || '').trim() || yourDog(),
      breed: '',
      fitness: ENERGY_FITNESS[w.energy] || 'moderate',
      dob: null, ageBand: null,
      weightBand: SIZE_WEIGHT[w.size] || '15-20',
      conditions: conditions,
      healthNotes: '',
      jointIssues: false,
      heatIssues: w.heat,
      behaviour: behaviour,
      steepnessLimit: STEEPNESS_LIMIT.hasOwnProperty(w.terrainTol) ? STEEPNESS_LIMIT[w.terrainTol] : null,
    };
  }

  function finishWizard() {
    var profile = buildCustomProfile();
    try { localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify(profile)); } catch (e) {}
    state.custom = {
      profile: profile,
      meta: customMeta(profile.name, state.wiz.size, state.wiz.energy, state.wiz.heat),
    };
    state.dog = 'custom';
    routeDog = '';
    // Reset the browse view to the personalised collection.
    state.searched = false; state.focused = false; state.query = '';
    resetFilters();
    if (el.search) el.search.value = '';
    renderAll();
    state.wizStep = 3;
    renderWizard();
    focusWizardStep();
  }

  // ---- events ----
  function bind() {
    // The suggestions follow every key; the page below them waits until the
    // typing pauses, so a phone does not redraw it on each letter.
    var contentTimer = null;
    el.search.addEventListener('input', function (e) {
      state.query = e.target.value; state.searched = false; state.focused = true; state.activeSuggest = -1;
      renderSuggest();
      if (contentTimer) clearTimeout(contentTimer);
      contentTimer = setTimeout(function () { contentTimer = null; renderContent(); }, 150);
      // The English site finds a walk by its Italian name too, once the names
      // have arrived (trail-search.js).
      var finder = window.DoloPawsTrailSearch;
      if (finder) finder.ensureItalianNames(function () { if (showingSuggest()) renderSuggest(); });
      // A town finds the walks near it once the town list is in.
      if (finder && finder.ensureTowns) finder.ensureTowns(function () { if (showingSuggest()) renderSuggest(); renderContent(); });
    });
    el.search.addEventListener('focus', function () { state.focused = true; renderSuggest(); });
    el.search.addEventListener('keydown', function (e) {
      var options = Array.from(el.suggest.querySelectorAll('[role="option"]'));
      if((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !el.suggest.hidden && options.length){
        e.preventDefault();
        if(state.activeSuggest < 0){
          state.activeSuggest = e.key === 'ArrowDown' ? 0 : options.length - 1;
        }else{
          var delta = e.key === 'ArrowDown' ? 1 : -1;
          state.activeSuggest = (state.activeSuggest + delta + options.length) % options.length;
        }
        renderSuggest();
      } else if(e.key === 'Enter'){
        e.preventDefault();
        var active = state.activeSuggest >= 0 && options[state.activeSuggest];
        if(active) window.location.href = active.getAttribute('data-href');
        else runSearch();
      }
    });
    el.searchBtn.addEventListener('click', runSearch);

    el.dogPill.addEventListener('click', function () { state.menu = state.menu === 'dog' ? null : 'dog'; state.focused = false; syncMenus(); renderSuggest(); });
    el.filtersBtn.addEventListener('click', function () { state.menu = state.menu === 'filters' ? null : 'filters'; state.focused = false; syncMenus(); renderSuggest(); if (state.menu === 'filters') renderFiltersPanel(); });

    el.dogOptions.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dog]'); if (!b) return;
      state.dog = b.getAttribute('data-dog'); closeMenus(); renderAll();
    });

    el.filtersPanel.addEventListener('click', function (e) {
      var seg = e.target.closest('[data-seg]');
      if (seg) {
        var kind = seg.getAttribute('data-seg'), val = seg.getAttribute('data-val');
        if (kind === 'dist') state.dist = val;
        else if (kind === 'minMatch') state.minMatch = parseInt(val, 10);
        else state[kind] = val;
        renderFiltersPanel(); renderFiltersButton();
      }
    });
    el.waterToggle.addEventListener('click', function () {
      state.hasWater = !state.hasWater;
      renderFiltersPanel(); renderFiltersButton();
    });
    el.filtersReset.addEventListener('click', function () {
      resetFilters();
      renderFiltersPanel(); renderFiltersButton();
      if (state.searched) renderContent();
    });
    el.filtersApply.addEventListener('click', runSearch);

    el.suggest.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-href]');
      if (nav) { window.location.href = nav.getAttribute('data-href'); return; }
      var act = e.target.closest('[data-action]');
      if (!act) return;
      var a = act.getAttribute('data-action');
      if (a === 'search') { runSearch(); }
      else if (a === 'did-you-mean') {
        state.query = act.getAttribute('data-query') || '';
        el.search.value = state.query;
        state.activeSuggest = -1;
        renderSuggest();
        el.search.focus();
      }
      else if (a === 'reset') { resetFilters(); renderFiltersPanel(); renderFiltersButton(); renderSuggest(); }
    });

    el.popular.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pop]'); if (!b) return;
      applyChip(seasonChips.chips[parseInt(b.getAttribute('data-pop'), 10)]);
      if (el.search) el.search.value = state.query;
      runSearch();
    });

    var onContentClick = function (e) {
      var nav = e.target.closest('[data-href]');
      if (nav) { window.location.href = nav.getAttribute('data-href'); return; }
      var act = e.target.closest('[data-action]');
      if (!act) return;
      var a = act.getAttribute('data-action');
      if (a === 'route-dog') {
        routeDog = act.getAttribute('data-dog') || '';
        var section = document.getElementById('hpRoute');
        if (section) {
          section.outerHTML = previewHtml(featured(weeklyCollection()));
          mountRouteMap();
          var again = document.querySelector('#hpRoute [data-dog="' + routeDog + '"]');
          if (again) again.focus({ preventScroll: true });
        }
        return;
      }
      if (a === 'route-add-dog') {
        e.preventDefault();
        if (state.custom && window.DoloPawsAuthUI) window.DoloPawsAuthUI.openSignup();
        else if (!state.custom) openWizard();
        return;
      }
      if (a === 'ideas-prev' || a === 'ideas-next') {
        var rail = document.getElementById('hpIdeasRail');
        if (rail) rail.scrollBy({ left: (a === 'ideas-next' ? 1 : -1) * rail.clientWidth * 0.8, behavior: 'smooth' });
        return;
      }
      if (a === 'clear') {
        state.query = ''; state.searched = false; state.focused = false;
        resetFilters();
        if (el.search) el.search.value = '';
        renderFiltersPanel(); renderFiltersButton(); renderContent();
      } else if (a === 'reset') {
        resetFilters();
        renderFiltersPanel(); renderFiltersButton(); renderContent();
      } else if (a === 'edit-dog') {
        e.preventDefault();
        state.menu = 'dog';
        state.focused = false;
        syncMenus();
        renderSuggest();
        window.requestAnimationFrame(function () {
          el.dogPill.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.dogPill.focus({ preventScroll: true });
        });
      } else if (a === 'create-dog-profile') {
        e.preventDefault();
        if (state.dog === 'custom' && window.DoloPawsAuthUI) window.DoloPawsAuthUI.openSignup();
        else openWizard();
      }
    };
    el.content.addEventListener('click', onContentClick);
    el.guestCta.addEventListener('click', function () {
      if (state.dog === 'custom') window.location.href = 'browse-trails.html';
      else openWizard();
    });

    // Mini-wizard
    el.wizClose.addEventListener('click', closeWizard);
    el.wizard.addEventListener('click', function (e) { if (e.target === el.wizard) closeWizard(); });
    el.wizBack.addEventListener('click', function () { if (state.wizStep === 0) closeWizard(); else { state.wizStep--; renderWizard(); focusWizardStep(); } });
    el.wizNext.addEventListener('click', function () { if (state.wizStep < 2) { state.wizStep++; renderWizard(); focusWizardStep(); } else finishWizard(); });
    el.wizBody.addEventListener('click', function (e) {
      if (e.target.closest('#hpSaveAndBrowseBtn')) {
        closeWizard();
        if (window.DoloPawsAuthUI) window.DoloPawsAuthUI.openSignup({ next: wizardReturn() || 'browse-trails.html' });
        return;
      }
      if (e.target.closest('#hpBrowseWithoutSavingBtn')) {
        window.location.href = wizardReturn() || 'browse-trails.html';
        return;
      }
      var b = e.target.closest('[data-wfield]'); if (!b) return;
      var field = b.getAttribute('data-wfield'), val = b.getAttribute('data-wval');
      if (field === 'heat') state.wiz.heat = (val === 'true');
      else state.wiz[field] = val;
      renderWizard();
      var selected = el.wizBody.querySelector('[data-wfield="' + field + '"][data-wval="' + val + '"]');
      if(selected) selected.focus();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.wizOpen) closeWizard();
        else if (state.menu) closeMenus();
        else if (state.focused) { state.focused = false; renderSuggest(); }
      }
    });
  }

  function init() {
    if (!ready()) return;
    setupStatic();
    bind();
    // search-early.js may have been answering the box while the walks loaded;
    // take over from it with whatever has been typed so far.
    window.ORMA_FULL_SEARCH_READY = true;
    try { window.dispatchEvent(new CustomEvent('orma-search-ready')); } catch (error) { /* old browser: nothing to hand over */ }
    if (el.search && el.search.value.trim()) {
      state.query = el.search.value;
      state.focused = document.activeElement === el.search;
    }
    restoreDeviceDog();
    renderAll();
    loadToday();
    // Deep link from the onboarding flow's final CTA: open the dog
    // mini-wizard straight away.
    if (new URLSearchParams(window.location.search).get('wizard') === '1') openWizard();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

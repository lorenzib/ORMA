(function(root, factory){
  const api = factory(root);
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.DoloPawsDiscoveryFilters = api;
})(typeof window !== 'undefined' ? window : globalThis, function(root){
  'use strict';
  // A walk's name as the reader sees it (i18n.js); search also keeps the English one.
  function trailDisplayName(trail){ var i18n = typeof window !== 'undefined' && window.DoloPawsI18n; return i18n && typeof i18n.trailName === 'function' ? i18n.trailName(trail) : String((trail && trail.name) || ''); }

  // Every ORMA region in Italy; "Italy" means all of them, not the Dolomites.
  const ITALIAN_REGIONS = ['dolomites', 'lombardy', 'friuli', 'aosta', 'piedmont', 'veneto', 'liguria', 'apennines'];
  // Each country's regions and code. Austria made a third country, so the
  // filter can no longer read "not Italy" as France.
  const COUNTRY_REGIONS = {
    italy: { regions: ITALIAN_REGIONS, code: 'it' },
    france: { regions: ['savoy', 'frenchalps', 'provence'], code: 'fr' },
    austria: { regions: ['tyrol'], code: 'at' },
    switzerland: { regions: ['switzerland'], code: 'ch' },
    germany: { regions: ['bavaria'], code: 'de' },
  };

  const DISTANCES = [3, 5, 6, 10, 20];
  // Kept in step with trail-trust.js's MULTI_DAY_MIN_KM. Duplicated (not
  // imported) so this module stays standalone for the browser globals build and
  // the Node test harness alike.
  const MULTI_DAY_MIN_KM = 25;
  const FILTER_ORDER = [
    'search', 'country', 'region', 'valley', 'risk', 'distance', 'duration', 'difficulty', 'terrain', 'water', 'heat',
    'exposure', 'access', 'collection', 'theme', 'minMatch', 'lifts',
  ];

  function legacyCategoryState(trail, category){
    const explicit = trail && trail.verification && trail.verification.categories;
    if(explicit && !Array.isArray(explicit)) return explicit[category] || 'unknown';
    const reviewed = new Set(Array.isArray(trail && trail.verified && trail.verified.categories)
      ? trail.verified.categories : []);
    const completed = new Set(Array.isArray(trail && trail.graduation && trail.graduation.completed)
      ? trail.graduation.completed : []);
    return reviewed.has(category) || completed.has(category) ? 'verified' : 'unknown';
  }

  function liftOf(value){
    if(!value || typeof value !== 'object') return { type:'none', dependency:'none' };
    const type = ['none', 'gondola', 'chairlift', 'mixed', 'unknown'].includes(value.type) ? value.type : 'unknown';
    const dependency = ['none', 'optional', 'required'].includes(value.dependency) ? value.dependency : 'none';
    return { type, dependency };
  }

  // A route whose itinerary rides an open chairlift. An unknown lift type on
  // a lift-dependent route counts as open until someone verifies it.
  function ridesOpenChairlift(parts){
    const lift = parts && parts.suitability && parts.suitability.lift;
    return !!lift && lift.dependency === 'required' && ['chairlift', 'mixed', 'unknown'].includes(lift.type);
  }

  function fallbackTrail(trail){
    const text = `${trail && trail.desc || ''} ${trail && trail.tips || ''}`;
    let access = 'unknown';
    if(/\bdogs?\s+(?:are\s+)?not\s+(?:allowed|permitted)|\bdog\s*=\s*no\b/i.test(text)) access = 'prohibited';
    else if(/dogs?.{0,30}(?:must|stay|keep).{0,20}(?:on (?:a )?lead|leash)|leash (?:is )?required/i.test(text)) access = 'leash-required';
    const tier = root && root.DoloPawsEvidenceV1
      ? root.DoloPawsEvidenceV1.tierOf(trail)
      : trail && trail.curated === false ? 'imported' : 'route-audited';
    return {
      metrics: { distanceKm: Number.isFinite(trail && trail.distance) ? trail.distance : null },
      suitability: {
        safetyLevel: trail && trail.safetyLevel || 'unknown',
        terrainRank: Number.isFinite(trail && trail.terrainRank) ? trail.terrainRank : null,
        shadePercent: Number.isFinite(trail && trail.shadeCoverage) ? trail.shadeCoverage : null,
        heatRisk: trail && ['low', 'moderate', 'high'].includes(trail.heatRisk) ? trail.heatRisk : 'unknown',
        exposure: trail && typeof trail.exposure === 'boolean' ? trail.exposure : null,
        dogAccess: { status: access },
        lift: liftOf(trail && trail.liftAccess),
      },
      waypoints: (Array.isArray(trail && trail.waterSources) ? trail.waterSources : [])
        .map((point, index) => ({ id: `water-${index}`, type:'water', status: point && point.status || 'mapped' })),
      verification: {
        tier,
        categories: Object.fromEntries(
          ['route','water','heat','exposure','livestock','surfaceHazards','access']
            .map(category => [category, legacyCategoryState(trail, category)])
        ),
      },
    };
  }

  function normalizedTrail(trail){
    if(trail && trail.metrics && trail.suitability && trail.verification) return trail;
    const adapters = root && root.DoloPawsRecommendationAdaptersV1;
    return adapters && typeof adapters.normalizeTrail === 'function'
      ? adapters.normalizeTrail(trail)
      : fallbackTrail(trail || {});
  }

  function verified(parts, category){
    return parts.verification && parts.verification.categories
      && parts.verification.categories[category] === 'verified';
  }

  // A walk along a ski or sled run is not offered while it is out of season
  // (trail-season-words.js hiddenThisMonth). Saved walks and direct links still
  // reach it: a caller passes includeOutOfSeason for those.
  // The homepage's seasonal chips: "Chestnuts & vineyards" and the rest.
  function seasonalChips(){
    if(root && root.OrmaSeasonalChips) return root.OrmaSeasonalChips;
    if(typeof module === 'object' && module.exports && typeof require === 'function'){
      try{ return require('./seasonal-chips.js'); }catch(error){ return null; }
    }
    return null;
  }

  function seasonWords(){
    if(root && root.DoloPawsTrailSeasonWords) return root.DoloPawsTrailSeasonWords;
    if(typeof module === 'object' && module.exports && typeof require === 'function'){
      try{ return require('./trail-season-words.js'); }catch(error){ return null; }
    }
    return null;
  }
  function hiddenForSeason(trail, options){
    if(options && options.includeOutOfSeason) return false;
    const words = seasonWords();
    if(!words || !trail || !trail.season) return false;
    const month = options && options.month ? options.month : new Date().getMonth() + 1;
    return words.hiddenThisMonth(trail.season, month);
  }

  // The search rule every box shares (trail-search.js): accents, word order
  // and German/Italian place names do not matter.
  function trailSearch(){
    if(root && root.DoloPawsTrailSearch) return root.DoloPawsTrailSearch;
    if(typeof module === 'object' && module.exports && typeof require === 'function'){
      try{ return require('./trail-search.js'); }catch(error){ return null; }
    }
    return null;
  }
  function searchMatches(trail, query){
    const q = String(query || '').trim();
    if(!q) return true;
    const api = trailSearch();
    if(api) return api.matches(trail, q);
    const searchable = [trail.name, trailDisplayName(trail), trail.area, trail.valley, trail.region]
      .filter(Boolean).join(' ').toLocaleLowerCase();
    return searchable.includes(q.toLocaleLowerCase());
  }

  function matches(trail, state, options){
    state = state || {};
    if(hiddenForSeason(trail, options)) return false;
    // The search first: it is the cheap test, and on a keystroke it rules out
    // most walks before any of them is read in full.
    if(!searchMatches(trail, state.search)) return false;
    const parts = normalizedTrail(trail);
    const suitability = parts.suitability || {};
    const metrics = parts.metrics || {};
    if(state.country){
      const country = String(trail.country || '').toLocaleLowerCase();
      const expected = COUNTRY_REGIONS[state.country] || COUNTRY_REGIONS.france;
      if(!expected.regions.includes(trail.region) && country !== state.country && country !== expected.code) return false;
    }
    if(state.region && state.region !== 'all' && trail.region !== state.region) return false;
    if(state.valley && state.valley !== 'all' && trail.valley !== state.valley) return false;
    if(state.risk && state.risk !== 'all' && suitability.safetyLevel !== state.risk) return false;

    if(state.distance && state.distance !== 'all'){
      const d = metrics.distanceKm;
      if(!Number.isFinite(d)) return false;
      if(state.distance === 'u5'){ if(d >= 5) return false; }
      else if(state.distance === '5to10'){ if(d < 5 || d > 10) return false; }
      else if(state.distance === '10p'){ if(d <= 10) return false; }
      else if(d > Number(state.distance)) return false;
    }

    // Day hikes vs multi-day itineraries. A long imported route (or a whole
    // network mapped as one line) is a multi-day trip most visitors are not
    // looking for, so 'day' hides anything past the threshold and 'multi' keeps
    // only those. Unset (or 'all') leaves the list untouched, so existing
    // callers and tests that never set `duration` see every trail as before.
    if(state.duration === 'day' || state.duration === 'multi'){
      const long = Number(metrics.distanceKm) > MULTI_DAY_MIN_KM;
      if(state.duration === 'day' ? long : !long) return false;
    }

    if(state.difficulty){
      const gain = trail && Number.isFinite(trail.elevation) ? trail.elevation
        : Number.isFinite(metrics.ascentM) ? metrics.ascentM : null;
      if(!Number.isFinite(gain) || !Number.isFinite(metrics.distanceKm)
        || !Number.isFinite(suitability.terrainRank)) return false;
      const difficulty = gain >= 400 || (suitability.terrainRank >= 2 && gain >= 250)
        ? 'Hard'
        : gain >= 180 || metrics.distanceKm >= 6 || suitability.terrainRank >= 2
          ? 'Moderate' : 'Easy';
      if(difficulty !== state.difficulty) return false;
    }

    // The terrain filter is the trail level (trail-level.js): soft = Easy
    // only, mixed = up to Moderate, rocky = Demanding too. The state keeps
    // its old values so saved searches and links still work. Without the
    // level module it falls back to the steepness rank alone.
    if(state.terrain){
      const levels = root && root.DoloPawsTrailLevel;
      const rank = levels ? levels.rankOf(trail) : suitability.terrainRank;
      if(!Number.isFinite(rank)) return false;
      if(state.terrain === 'soft' && rank > 0) return false;
      if(state.terrain === 'mixed' && rank > 1) return false;
      if(state.terrain === 'rocky' && rank > 2) return false;
    }

    if(state.water){
      // "Water on route" is a discovery aid: does the route have a water point
      // mapped at all? It is a presence test, like distance or duration, not a
      // reliability claim -- only a handful of trails carry a reviewed-water
      // record, so gating this on review would return almost nothing and mean
      // something different here than on the homepages. The reliability caveat
      // lives on the trail page ("potential water location, availability can
      // change"). Heat/exposure/access below stay reviewed-gated: those are
      // safety claims, not presence filters.
      const hasWater = Array.isArray(parts.waypoints)
        && parts.waypoints.some(point => point && point.type === 'water');
      if(!hasWater) return false;
    }

    if(state.heat === 'shade-40' || state.heat === 'shade-60'){
      // Mirrors the homepage shade filter: raw coverage, no review gate.
      const minShade = state.heat === 'shade-60' ? 60 : 40;
      if(!Number.isFinite(suitability.shadePercent) || suitability.shadePercent < minShade) return false;
    }else if(state.heat === 'shade-reviewed'){
      if(!verified(parts, 'heat') || !Number.isFinite(suitability.shadePercent)
        || suitability.shadePercent < 30) return false;
    }else if(state.heat === 'low-reviewed'){
      if(!verified(parts, 'heat') || suitability.heatRisk !== 'low') return false;
    }

    if(state.exposure === 'none-reviewed'
      && (!verified(parts, 'exposure') || suitability.exposure !== false)) return false;

    if(state.access){
      const status = suitability.dogAccess && suitability.dogAccess.status;
      if(!verified(parts, 'access')) return false;
      if(state.access === 'allowed-reviewed'
        && !['allowed', 'leash-required'].includes(status)) return false;
      if(state.access === 'leash-ok-reviewed'
        && !['allowed', 'leash-required'].includes(status)) return false;
    }

    // Chairlift-assisted routes are hidden unless the visitor asks for them or
    // the dog they are ranked for is declared safe on one. Hiding is the
    // default, not a filter the visitor added, so it never shows as a chip.
    if(state.lifts !== 'include' && !(options && options.chairliftSafe) && ridesOpenChairlift(parts)) return false;

    if(state.collection && options && options.collections && options.collections[state.collection]
      && !options.collections[state.collection](trail)) return false;
    if(state.theme){
      const chips = seasonalChips();
      if(chips && !chips.matches(state.theme, trail, options && options.month)) return false;
    }
    if(state.minMatch && options && typeof options.score === 'function'
      && options.score(trail) < Number(state.minMatch)) return false;
    return true;
  }

  function filter(trails, state, options){
    return (Array.isArray(trails) ? trails : []).filter(trail => matches(trail, state, options));
  }

  // The walks a search would find that are hidden this month because they are
  // out of season (a ski run, a high walk under snow). A page says how many
  // there are and offers to show them, instead of "no trails match".
  // The Trails page asks without a search too (anyQuery), so its count can
  // say where the other walks are.
  function hiddenOutOfSeason(trails, state, options){
    if(!(options && options.anyQuery) && !String((state && state.search) || '').trim()) return [];
    if(options && options.includeOutOfSeason) return [];
    const all = { ...(options || {}), includeOutOfSeason: true };
    return (Array.isArray(trails) ? trails : [])
      .filter(trail => hiddenForSeason(trail, options) && matches(trail, state, all));
  }

  // The chip words, translated where a page has loaded i18n.js (which exposes
  // `t` globally); tests and the build have no dictionary and read the English.
  function tr(key, fallback, vars){
    const g = typeof globalThis !== 'undefined' ? globalThis : null;
    const t = g && typeof g.t === 'function' ? g.t : null;
    let s = t ? t(key, vars) : key;
    if(!s || s === key){
      s = fallback;
      if(vars) for(const k of Object.keys(vars)) s = s.split('{' + k + '}').join(vars[k]);
    }
    return s;
  }

  function labelFor(key, state){
    const labels = {
      search: tr('filters.chip.search', 'Search “{q}”', { q: state.search }),
      country: state.country === 'italy' ? tr('filters.chip.italy', 'Italy')
        : state.country === 'austria' ? tr('filters.chip.austria', 'Austria')
        : state.country === 'switzerland' ? tr('filters.chip.switzerland', 'Switzerland')
        : state.country === 'germany' ? tr('filters.chip.germany', 'Germany')
        : tr('filters.chip.france', 'France'),
      region: state.region === 'dolomites' ? tr('filters.chip.dolomites', 'Dolomites region')
        : state.region === 'tyrol' ? tr('filters.chip.tyrol', 'Austrian Alps region')
        : state.region === 'bavaria' ? tr('filters.chip.bavaria', 'Bavarian Alps region')
        : state.region === 'piedmont' ? tr('filters.chip.piedmont', 'Piedmont region')
        : state.region === 'veneto' ? tr('filters.chip.veneto', 'Veneto region')
        : state.region === 'liguria' ? tr('filters.chip.liguria', 'Liguria region')
        : state.region === 'apennines' ? tr('filters.chip.apennines', 'Apennines region')
        : state.region === 'frenchalps' ? tr('filters.chip.frenchalps', 'French Alps region')
        : state.region === 'provence' ? tr('filters.chip.provence', 'Provence & Côte d’Azur region')
        : state.region === 'switzerland' ? tr('filters.chip.swissRegion', 'Switzerland region')
        : tr('filters.chip.savoy', 'Savoy region'),
      valley: state.valley,
      risk: tr('filters.chip.risk', '{risk} rating', { risk: state.risk }),
      distance: state.distance === 'u5' ? tr('filters.chip.under5', 'Under 5 km')
        : state.distance === '5to10' ? tr('filters.chip.5to10', '5–10 km')
        : state.distance === '10p' ? tr('filters.chip.10plus', 'Over 10 km')
        : tr('filters.chip.upTo', 'Up to {km} km', { km: state.distance }),
      difficulty: tr('filters.chip.difficulty', '{difficulty} route', { difficulty: state.difficulty }),
      terrain: {
        soft: tr('filters.chip.terrainSoft', 'Gentle slopes only'),
        mixed: tr('filters.chip.terrainMixed', 'Up to moderately steep'),
        rocky: tr('filters.chip.terrainRocky', 'Steep slopes are okay'),
      }[state.terrain],
      water: tr('filters.chip.water', 'Water point listed'),
      heat: state.heat === 'low-reviewed' ? tr('filters.chip.heatLow', 'Lower heat exposure')
        : state.heat === 'shade-40' ? tr('filters.chip.shade40', 'Over 40% shade')
        : state.heat === 'shade-60' ? tr('filters.chip.shade60', 'Over 60% shade')
        : tr('filters.chip.shade', 'Shade listed'),
      exposure: tr('filters.chip.exposure', 'No reported exposure'),
      access: state.access === 'allowed-reviewed' ? tr('filters.chip.accessPermitted', 'Dogs permitted') : tr('filters.chip.accessLeash', 'Dogs allowed, lead is okay'),
      duration: tr('filters.chip.multiDay', 'Multi-day routes'),
      collection: tr('filters.chip.collection', '{collection} collection', { collection: state.collection }),
      theme: (seasonalChips() && seasonalChips().themeLabel(state.theme)) || state.theme,
      minMatch: tr('filters.chip.minMatch', '{pct}%+ dog match', { pct: state.minMatch }),
      lifts: tr('filters.chip.lifts', 'Chairlift-assisted routes included'),
    };
    return labels[key] || key;
  }

  function active(state){
    state = state || {};
    return FILTER_ORDER.filter(key => {
      const value = state[key];
      // 'day' is the baseline view, not a filter the visitor added, so it never
      // shows up as a removable chip; only the 'multi' opt-in counts.
      if(key === 'duration') return value === 'multi';
      if(key === 'lifts') return value === 'include';
      return value !== undefined && value !== null && value !== '' && value !== false && value !== 'all';
    }).map(key => ({ key, label: labelFor(key, state) }));
  }

  function without(state, key){
    // Removing the multi-day chip returns to the default day-hike view, not to
    // an unfiltered "show everything" state.
    if(key === 'duration') return { ...state, duration: 'day' };
    return { ...state, [key]: key === 'water' ? false : '' };
  }

  function safeBroadenings(trails, state, options){
    const candidates = [];
    const distance = Number(state && state.distance);
    const nextDistance = DISTANCES.find(value => value > distance);
    if(nextDistance){
      candidates.push({
        key:'distance',
        label: tr('filters.recover.widen', 'Widen distance to {km} km', { km: nextDistance }),
        state:{ ...state, distance:String(nextDistance), page:1 },
      });
    }
    if(state && state.terrain === 'soft'){
      candidates.push({
        key:'terrain',
        label: tr('filters.recover.allowMixed', 'Allow moderately steep walks'),
        state:{ ...state, terrain:'mixed', page:1 },
      });
    }else if(state && state.terrain === 'mixed'){
      candidates.push({
        key:'terrain',
        label: tr('filters.recover.allowRocky', 'Allow steep walks'),
        state:{ ...state, terrain:'rocky', page:1 },
      });
    }
    return candidates.map(candidate => ({
      ...candidate,
      count: filter(trails, candidate.state, options).length,
    })).filter(candidate => candidate.count > 0);
  }

  function diagnoseZero(trails, state, options){
    const restrictive = active(state).map(entry => {
      const relaxed = without(state, entry.key);
      return { ...entry, countWithout: filter(trails, relaxed, options).length, state: relaxed };
    }).filter(entry => entry.countWithout > 0)
      .sort((a, b) => b.countWithout - a.countWithout);
    return { restrictive, broadenings: safeBroadenings(trails, state, options) };
  }

  // The Filters drop-down is tall. On a desktop it opens under its button
  // and gets only the room left on screen (min 320px), so its title and its
  // Show button stay in view and the options scroll between them. If there
  // is less than that room, the page scrolls the button up first. Phones
  // get a sheet from discovery-filters.css and are left alone.
  const FILTER_PANEL_IDS = ['browseFiltersMenu', 'liFiltersMenu', 'hpFiltersPanel'];
  const MIN_PANEL_ROOM = 320;
  function fitFilterPanel(panel, win){
    const w = win || root;
    if(!panel || panel.hidden || !w || !w.getComputedStyle) return;
    panel.style.removeProperty('--dfp-max');
    if(w.getComputedStyle(panel).position === 'fixed') return;
    let room = w.innerHeight - panel.getBoundingClientRect().top - 12;
    if(room < MIN_PANEL_ROOM && typeof w.scrollBy === 'function'){
      w.scrollBy(0, MIN_PANEL_ROOM - room + 24);
      room = w.innerHeight - panel.getBoundingClientRect().top - 12;
    }
    panel.style.setProperty('--dfp-max', Math.max(MIN_PANEL_ROOM, Math.min(680, Math.round(room))) + 'px');
  }
  function watchFilterPanels(doc){
    if(!doc || !root || typeof root.MutationObserver !== 'function') return;
    const panels = FILTER_PANEL_IDS.map(id => doc.getElementById(id)).filter(Boolean);
    if(!panels.length) return;
    const observer = new root.MutationObserver(records => {
      records.forEach(record => fitFilterPanel(record.target));
    });
    panels.forEach(panel => observer.observe(panel, { attributes:true, attributeFilter:['hidden'] }));
    root.addEventListener('resize', () => panels.forEach(panel => fitFilterPanel(panel)));
  }
  if(root && root.document && typeof root.document.getElementById === 'function'){
    if(root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', () => watchFilterPanels(root.document));
    else watchFilterPanels(root.document);
  }

  return Object.freeze({
    DISTANCES, MULTI_DAY_MIN_KM, normalizedTrail, matches, searchMatches, filter, hiddenOutOfSeason, active, without, diagnoseZero, safeBroadenings, ridesOpenChairlift,
    fitFilterPanel,
  });
});

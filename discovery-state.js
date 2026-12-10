(function(root, factory){
  const api = factory();
  if(typeof module === 'object' && module.exports) module.exports = api;
  root.DoloPawsDiscoveryState = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function(){
  'use strict';

  const ALLOWED = Object.freeze({
    country: ['italy', 'france', 'austria', 'switzerland', 'germany'],
    region: ['dolomites', 'savoy', 'frenchalps', 'lombardy', 'friuli', 'aosta', 'piedmont', 'veneto', 'liguria', 'tyrol', 'switzerland', 'bavaria', 'apennines', 'provence'],
    risk: ['low-risk', 'moderate', 'caution'],
    distance: ['3', '5', '6', '10', '20', 'u5', '5to10', '10p'],
    duration: ['day', 'multi'],
    collection: ['shady', 'water', 'meadow', 'gentle'],
    dog: ['medium', 'small', 'large', 'custom'],
    difficulty: ['Easy', 'Moderate', 'Hard'],
    terrain: ['soft', 'mixed', 'rocky'],
    heat: ['shade-reviewed', 'shade-40', 'shade-60', 'low-reviewed'],
    exposure: ['none-reviewed'],
    access: ['allowed-reviewed', 'leash-ok-reviewed'],
    minMatch: ['60', '75', '85'],
    // 'all' also shows the walks hidden this month as out of season, from the
    // "show them" line under a search.
    season: ['all'],
    // The month the visitor plans to walk in (the When menu); absent = now.
    month: ['1','2','3','4','5','6','7','8','9','10','11','12'],
    // The homepage's seasonal chips (seasonal-chips.js): "Chestnuts & vineyards".
    theme: ['larches', 'chestnuts', 'below-snow', 'lakes', 'winter-sun', 'winter-walks', 'flowers', 'orchards'],
  });

  function text(value, maxLength){
    return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
  }

  function allowed(name, value){
    const clean = text(value, 40);
    return ALLOWED[name].includes(clean) ? clean : '';
  }

  function read(source, key){
    if(source && typeof source.get === 'function') return source.get(key);
    return source ? source[key] : null;
  }

  function normalize(source){
    return {
      search: text(read(source, 'search'), 120),
      country: allowed('country', read(source, 'country')),
      region: allowed('region', read(source, 'region')),
      valley: text(read(source, 'valley'), 80),
      risk: allowed('risk', read(source, 'risk')),
      distance: allowed('distance', String(read(source, 'distance') || '')),
      // Absent means the default day-hike view; only an explicit 'multi' opens
      // the long, multi-day itineraries.
      duration: allowed('duration', read(source, 'duration')) || 'day',
      water: read(source, 'water') === '1' || read(source, 'water') === true,
      collection: allowed('collection', read(source, 'collection')),
      dog: allowed('dog', read(source, 'dog')) || 'medium',
      difficulty: allowed('difficulty', read(source, 'difficulty')),
      terrain: allowed('terrain', read(source, 'terrain')),
      heat: allowed('heat', read(source, 'heat')),
      exposure: allowed('exposure', read(source, 'exposure')),
      access: allowed('access', read(source, 'access')),
      shade: read(source, 'shade') === '1' || read(source, 'shade') === true,
      minMatch: allowed('minMatch', String(read(source, 'minMatch') || '')),
      season: allowed('season', read(source, 'season')),
      month: allowed('month', String(read(source, 'month') || '')),
      theme: allowed('theme', read(source, 'theme')),
      page: Math.max(1, Number.parseInt(read(source, 'page'), 10) || 1),
    };
  }

  function toParams(source){
    const state = normalize(source);
    const params = new URLSearchParams();
    if(state.search) params.set('search', state.search);
    if(state.country) params.set('country', state.country);
    if(state.region) params.set('region', state.region);
    if(state.valley) params.set('valley', state.valley);
    if(state.risk) params.set('risk', state.risk);
    if(state.distance) params.set('distance', state.distance);
    if(state.duration === 'multi') params.set('duration', 'multi');
    if(state.water) params.set('water', '1');
    if(state.collection) params.set('collection', state.collection);
    if(state.dog !== 'medium') params.set('dog', state.dog);
    if(state.difficulty) params.set('difficulty', state.difficulty);
    if(state.terrain) params.set('terrain', state.terrain);
    if(state.heat) params.set('heat', state.heat);
    if(state.exposure) params.set('exposure', state.exposure);
    if(state.access) params.set('access', state.access);
    if(state.shade) params.set('shade', '1');
    if(state.minMatch) params.set('minMatch', state.minMatch);
    if(state.season) params.set('season', state.season);
    if(state.month) params.set('month', state.month);
    if(state.theme) params.set('theme', state.theme);
    if(state.page > 1) params.set('page', String(state.page));
    return params;
  }

  function browseHref(source, hash){
    const query = toParams(source).toString();
    return 'browse-trails.html' + (query ? '?' + query : '') + (hash || '');
  }

  // Every browse card links through here, so this is where a trail stops being
  // addressed by its osm id and starts being addressed by its title. The id is
  // still what resolves on arrival, so a card rendered from a cached bundle
  // keeps working.
  function trailHref(trailId, source){
    const browse = browseHref(source);
    const regional = typeof window !== 'undefined' && window.DoloPawsRegionalData;
    if (regional && regional.trailHref) return regional.trailHref(trailId, { from: browse });
    const name = regional && regional.slugFor ? regional.slugFor(trailId) : trailId;
    return 'trail.html?id=' + encodeURIComponent(name) + '&from=' + encodeURIComponent(browse);
  }

  function hasFilters(source){
    const state = normalize(source);
    return Boolean(state.search || state.country || state.region || state.valley || state.risk || state.distance ||
      state.duration === 'multi' ||
      state.water || state.collection || state.difficulty || state.terrain ||
      state.heat || state.exposure || state.access ||
      state.shade || state.minMatch || state.theme);
  }

  return Object.freeze({ normalize, toParams, browseHref, trailHref, hasFilters });
});

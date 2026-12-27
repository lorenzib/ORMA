(function(root, factory){
  const library = factory();
  if(typeof module === 'object' && module.exports) module.exports = library;
  if(root && root.document) root.DoloPawsHomeConditions = library.create(root);
})(typeof window !== 'undefined' ? window : globalThis, function(){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  // One forecast for the area on screen, not one per trail: the discovery list
  // holds well over a hundred routes and nobody needs a hundred requests to be
  // told it is hot.
  //
  // But a single valley reading says nothing useful about a ridge above it.
  // This catalogue spans roughly 900m to 2500m, and air cools about 6.5C per
  // 1000m, so the untreated number can be ten degrees wrong -- the whole
  // distance between "low" and "high" heat risk. Each trail's own summit
  // altitude corrects the area reading before it reaches the score.
  // The correction itself is trail-weather-window.js's altitudeDelta, shared
  // with the trail page so both score the walk at the same height.
  const HOURLY = 'temperature_2m,apparent_temperature,weather_code,snowfall,snow_depth,wind_gusts_10m';
  const DAILY = '&daily=sunrise,sunset';
  // How far from its own point one forecast is believed. A storm is local, and
  // it can rule a walk out, so it reaches less far than the temperature. The
  // list can hold the whole catalogue: beyond this the day is simply unknown.
  const STORM_KM = 50;
  const FORECAST_KM = 150;

  function kmBetween(point, trail){
    if(!point || !trail || ![point.lat, point.lng, trail.lat, trail.lng].every(Number.isFinite)) return 0;
    const rad = Math.PI / 180;
    const x = (trail.lng - point.lng) * Math.cos((trail.lat + point.lat) / 2 * rad);
    return Math.hypot(x, trail.lat - point.lat) * 111.2;
  }

  function create(root){
    let area = null;
    let loadVersion = 0;
    // One snapshot per height and walk length: a list asks for thousands.
    let snapshots = new Map();

    function weather(){
      const api = root.DoloPawsWeatherWindow;
      return api && typeof api.currentConditions === 'function' ? api : null;
    }

    // Trails with no elevation profile keep the area reading unchanged. That
    // reports a summit as warmer than it is, which overstates heat risk.
    function conditionsAt(delta, hours){
      const api = weather();
      if(!area || !api) return undefined;
      const key = `${Math.round(delta * 10)}|${hours == null ? '' : hours}`;
      let snapshot = snapshots.get(key);
      if(!snapshot){
        snapshot = api.currentConditions({
          currentTime: area.currentTime,
          future: area.future,
          temperatureC: area.temperatureC,
          altitudeDeltaC: Math.round(delta * 10) / 10,
          durationHours: hours,
          daily: area.daily,
          hourlyTimes: area.hourlyTimes,
          hourlyTemps: area.hourlyTemps,
          hourly: area.hourly,
          // One forecast for the whole area: its temperature and wind hold across
          // it (forTrail says how far, and storms less far), its snow depth does not, so the season answers for snow here.
          snowIsLocal: false,
          capturedAt: area.capturedAt,
        });
        snapshots.set(key, snapshot);
      }
      return typeof api.scoringConditions === 'function' ? api.scoringConditions(snapshot) : snapshot;
    }

    function adopt(payload, at, targetDate, point){
      let current = payload && payload.current;
      const hourly = payload && payload.hourly;
      let hourlyTimes = (hourly && hourly.time) || null;
      let hourlyTemps = (hourly && hourly.temperature_2m) || null;
      if(targetDate && Array.isArray(hourlyTimes) && Array.isArray(hourlyTemps)){
        const day = hourlyTimes.map((time, index) => ({ time, temperature_2m:Number(hourlyTemps[index]) }))
          .filter(point => String(point.time).startsWith(`${targetDate}T`) && Number.isFinite(point.temperature_2m));
        if(day.length){
          current = day.find(point => String(point.time).slice(11, 16) === '09:00') || day[0];
          hourlyTimes = day.map(point => point.time);
          hourlyTemps = day.map(point => point.temperature_2m);
        }
      }
      if(!current || !Number.isFinite(Number(current.temperature_2m))) return false;
      area = {
        ...point,
        baseAltitude: Number.isFinite(Number(payload.elevation)) ? Number(payload.elevation) : null,
        currentTime: current.time,
        temperatureC: Number(current.temperature_2m),
        hourlyTimes,
        hourlyTemps,
        hourly: hourly || null,
        daily: (payload && payload.daily) || null,
        capturedAt: Number.isFinite(Number(at)) ? Number(at) : Date.now(),
        date:targetDate || String(current.time).slice(0, 10),
        future:!!targetDate,
      };
      snapshots = new Map();
      return true;
    }

    async function load(lat, lng, options){
      const settings = options || {};
      const request = typeof settings.fetch === 'function' ? settings.fetch : root.fetch;
      if(typeof request !== 'function' || !Number.isFinite(Number(lat)) || !Number.isFinite(Number(lng))) return false;
      const targetDate = /^\d{4}-\d{2}-\d{2}$/.test(settings.date || '') ? settings.date : '';
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const futureDate = targetDate && targetDate !== today ? targetDate : '';
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}`
        + (futureDate
          ? `&hourly=${HOURLY}${DAILY}&start_date=${futureDate}&end_date=${futureDate}&timezone=auto`
          : `&current=temperature_2m&hourly=${HOURLY}${DAILY}&forecast_days=1&timezone=auto`);
      const requestVersion = loadVersion;
      try{
        const response = await request(url);
        if(!response || !response.ok) return false;
        const payload = await response.json();
        if(requestVersion !== loadVersion) return false;
        const accepted = adopt(payload, settings.at, futureDate, { lat:Number(lat), lng:Number(lng) });
        // Two independent renderers draw this page. Announcing the forecast lets
        // each repaint itself rather than one reaching into the other.
        if(accepted && root.dispatchEvent && typeof root.CustomEvent === 'function'){
          const announce = () => root.dispatchEvent(new root.CustomEvent('dolopaws-area-conditions-ready'));
          announce();
          // Official storm warnings are a file of their own; most days hold none.
          const shared = root.ORMAScoringConditions;
          if(!settings.fetch && shared && shared.loadStormWarnings) shared.loadStormWarnings().then(found => { if(found) announce(); });
        }
        return accepted;
      }catch(error){ return false; }
    }

    // What the score is handed for one trail, altitude-corrected and subject to
    // the shared staleness rule. Undefined when there is no usable forecast, so
    // the engine reports conditions as not included rather than guessing.
    function forTrail(trail){
      const api = weather();
      const km = kmBetween(area, trail);
      if(km > FORECAST_KM) return undefined;
      const conditions = conditionsAt(area && api && api.altitudeDelta ? api.altitudeDelta(trail, area.baseAltitude) : 0, trail && trail.hours);
      if(!conditions || km <= STORM_KM) return conditions;
      const { storm, stormLaterFrom, stormBackBy, ...rest } = conditions;
      return rest;
    }

    // The area headline. Deliberately not per trail: it describes the day over
    // the region on screen, which is the claim one forecast can actually carry.
    function band(){
      const conditions = conditionsAt(0);
      if(!conditions || conditions.status !== 'known') return null;
      const future = !!area.future;
      if(conditions.storm) return { tone:'high', detail:future
        ? tx('Thunderstorms are forecast here on the selected day. Check the hours before you go.')
        : tx('Thunderstorms are forecast here today. Check the hours before you go.') };
      if(conditions.heatRisk === 'high') return { tone:'high', detail:future
        ? tx('Hot in the selected morning window. Prefer shade and water, or choose another day.')
        : tx('Hot now. Prefer shade and water, or wait for the evening.') };
      if(conditions.heatRisk === 'moderate'){
        return { tone:'moderate', detail: conditions.hotFromLabel
          ? (future
            ? tx('Cooler early, heat rising from {time}.', { time:conditions.hotFromLabel })
            : tx('Cooler now, heat rising from {time}.', { time:conditions.hotFromLabel }))
          : tx('Warm enough to plan around. Prefer shade and water.') };
      }
      return { tone:'low', detail:future ? tx('Cool enough in the selected morning window.') : tx('Cool enough today across this area.') };
    }

    // Compare holds at most three trails and they can sit in different regions,
    // where one area reading would be meaningless. Three requests is affordable
    // where a hundred is not, so each trail gets its own -- still corrected from
    // that forecast's own grid elevation to the trail's summit.
    async function loadTrails(list, options){
      const settings = options || {};
      const request = typeof settings.fetch === 'function' ? settings.fetch : root.fetch;
      const api = weather();
      const found = new Map();
      if(typeof request !== 'function' || !api || !Array.isArray(list)) return found;
      await Promise.all(list.slice(0, 3).map(async trail => {
        if(!trail || !Number.isFinite(Number(trail.lat)) || !Number.isFinite(Number(trail.lng))) return;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${trail.lat}&longitude=${trail.lng}`
          + `&current=temperature_2m&hourly=${HOURLY}${DAILY}&forecast_days=1&timezone=auto`;
        try{
          const response = await request(url);
          if(!response || !response.ok) return;
          const payload = await response.json();
          const current = payload && payload.current;
          if(!current || !Number.isFinite(Number(current.temperature_2m))) return;
          const snapshotAt = Number.isFinite(Number(settings.at)) ? Number(settings.at) : Date.now();
          const conditions = api.currentConditions({
            currentTime: current.time,
            temperatureC: Number(current.temperature_2m),
            altitudeDeltaC: api.altitudeDelta ? api.altitudeDelta(trail, payload.elevation) : 0,
            durationHours: trail.hours,
            daily: payload.daily || null,
            hourlyTimes: (payload.hourly && payload.hourly.time) || null,
            hourlyTemps: (payload.hourly && payload.hourly.temperature_2m) || null,
            hourly: payload.hourly || null,
            elevationM: payload.elevation,
            capturedAt: snapshotAt,
          });
          found.set(trail.id, typeof api.scoringConditions === 'function'
            ? api.scoringConditions(conditions) : conditions);
        }catch(error){ /* one trail without a forecast is scored without one */ }
      }));
      return found;
    }

    function snapshot(){ return area; }

    function reset(){ area = null; snapshots = new Map(); loadVersion += 1; }

    return { load, loadTrails, forTrail, band, snapshot, reset };
  }

  return { create };
});

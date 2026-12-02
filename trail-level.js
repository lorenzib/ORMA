(function(root, factory){
  const api = factory(root);
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.DoloPawsTrailLevel = api;
})(typeof window !== 'undefined' ? window : globalThis, function(root){
  'use strict';

  // The trail level: what the ground itself asks of a dog, the same for every
  // dog. It is the "Trail rating · the mountain" half of How scoring works:
  // terrain, exposure, hazards. Distance and climb are left out on purpose:
  // they depend on the dog, and the match score already weighs them against
  // each dog's profile. Roads, cattle, crowds and bikes are left out too: they
  // are about the day, not the ground, and stay as "Watch:" notes.
  //
  //   Easy       gentle all the way (steepest 300 m stretch under 10%), no
  //              rough ground, no drops.
  //   Demanding  drops beside the path; or a very steep stretch (25% or more,
  //              held for 300 m); or rough ground on a route that is also
  //              steep (10% or more).
  //   Moderate   everything in between.
  //
  // Owner-approved 2 Dec 2026 on the 659 live walks: 102 Easy, 334 Moderate,
  // 223 Demanding.
  const VERY_STEEP_PERCENT = 25;
  const LEVELS = ['easy', 'moderate', 'demanding'];
  const LABELS = { easy: 'Easy', moderate: 'Moderate', demanding: 'Demanding' };

  // Caution notes are free text. A note that says there is none ("no steps
  // or scree") or names a lift ("cable car") is not rough ground.
  const NOT_A_HAZARD = /\bno (steps|scree|rock)|cable[- ]car/i;
  const DROPS = /drop|exposed|ledge|cliff|precip|unprotected|vertig|steep (side|slope|bank|edge)s?\b(?! path)/i;
  const ROUGH = /scree|rock(y)? step|rocky|loose (rock|gravel|stone|scree)|boulder|scrambl|chains?\b|fixed cable|ladder|\bT2\b|need a hand/i;

  function noteText(note){
    if(typeof note === 'string') return note;
    if(note && typeof note === 'object') return String(note.text || note.label || note.note || '');
    return '';
  }

  function suitabilityOf(trail){
    const adapters = root && root.DoloPawsRecommendationAdaptersV1;
    if(adapters && typeof adapters.normalizeTrail === 'function'){
      return adapters.normalizeTrail(trail).suitability;
    }
    return {
      terrainRank: Number.isFinite(trail && trail.terrainRank) ? trail.terrainRank : null,
      steepestPercent: null,
      exposure: trail && typeof trail.exposure === 'boolean' ? trail.exposure : null,
      surfaceHazards: Array.isArray(trail && trail.surfaceHazards) ? trail.surfaceHazards : [],
    };
  }

  const cache = typeof WeakMap === 'function' ? new WeakMap() : null;

  // { level, rank, label, steepRank, steepestPercent, drops, rough } where
  // drops and rough are the caution note that set them ('' when the trail
  // record's exposure flag set drops with no note), or null.
  function assess(trail){
    if(!trail || typeof trail !== 'object') return null;
    if(cache && cache.has(trail)) return cache.get(trail);
    const s = suitabilityOf(trail);
    // An unmeasured walk with no stored rank reads as moderately steep, as the
    // cards always have: neither promised gentle nor called steep.
    const steepRank = [0, 1, 2].includes(s.terrainRank) ? s.terrainRank : 1;
    const percent = Number.isFinite(s.steepestPercent) ? s.steepestPercent : null;
    let drops = s.exposure === true ? '' : null;
    let rough = null;
    (Array.isArray(s.surfaceHazards) ? s.surfaceHazards : []).forEach(note => {
      const text = noteText(note).trim();
      if(!text || NOT_A_HAZARD.test(text)) return;
      if(DROPS.test(text)){ if(!drops) drops = text; }
      else if(ROUGH.test(text) && rough === null) rough = text;
    });
    const verySteep = steepRank >= 2 && percent !== null && percent >= VERY_STEEP_PERCENT;
    let rank;
    if(drops !== null || verySteep || (rough !== null && steepRank >= 1)) rank = 2;
    else if(steepRank === 0 && rough === null) rank = 0;
    else rank = 1;
    const result = Object.freeze({
      level: LEVELS[rank],
      rank,
      label: LABELS[LEVELS[rank]],
      steepRank,
      steepestPercent: percent,
      verySteep,
      drops,
      rough,
    });
    if(cache) cache.set(trail, result);
    return result;
  }

  function rankOf(trail){
    const result = assess(trail);
    return result ? result.rank : null;
  }

  return Object.freeze({ VERY_STEEP_PERCENT, LEVELS, LABELS, assess, rankOf });
});

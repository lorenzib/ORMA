(function(root, factory){
  const api = factory(root);
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.DoloPawsTrailLevel = api;
})(typeof window !== 'undefined' ? window : globalThis, function(root){
  'use strict';

  // The trail level: what the ground itself asks of a dog, the same for every
  // dog. It is the "Trail level" of How scoring works, and the score reads it:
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
  const LEVELS = ['easy', 'moderate', 'demanding'];
  const LABELS = { easy: 'Easy', moderate: 'Moderate', demanding: 'Demanding' };

  // The rule itself lives in the scoring engine, which charges for the level
  // (v1.11.0), so the word on the page and the cost in the score cannot differ.
  const engine = () => (typeof require === 'function' && typeof module === 'object' && module.exports
    ? require('./scoring/recommendation-v1.js') : null)
    || (root && root.DoloPawsRecommendationV1);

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
    // An unmeasured walk with no stored rank reads as moderately steep, as the
    // cards always have: neither promised gentle nor called steep.
    const { rank, steepRank, steepestPercent:percent, verySteep, drops, rough } = engine().groundOf(suitabilityOf(trail));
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

  return Object.freeze({ get VERY_STEEP_PERCENT(){ return engine().VERY_STEEP_PERCENT; }, LEVELS, LABELS, assess, rankOf });
});

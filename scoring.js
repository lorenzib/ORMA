/**
 * scoring.js, browser compatibility facade for canonical recommendation v1.
 * Load after breeds-data.js, trust/evidence-v1.js, recommendation-v1.js, and
 * recommendation-adapters-v1.js.
 *
 * scoreTrail() remains temporarily available to existing views, but contains
 * no scoring rules: it returns the score from recommendTrail().
 */

// Script-written wording goes through i18n.js; the English sentence is its own key.
function tx(text, vars){
  const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
  if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
  return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
}

// ============================================================
// FITNESS DEFAULTS, used both to derive the guest teaser scores
// and to score the real returning-user list against a saved profile.
// ============================================================
const FITNESS_DEFAULTS = {
  low:      { terrain:'0', distance:'5'  },
  moderate: { terrain:'1', distance:'10' },
  high:     { terrain:'2', distance:'18' },
};

const SCORING_VERSION = window.DoloPawsRecommendationV1
  ? window.DoloPawsRecommendationV1.VERSION : 'unavailable';

function recommendTrail(trail, subject, currentConditions){
  const adapter = window.DoloPawsRecommendationAdaptersV1;
  if(!adapter || typeof adapter.recommendLegacyTrail !== 'function'){
    throw new Error('Canonical scoring adapters are unavailable.');
  }
  // A one-way walk is scored there and back unless the reader switched its
  // page to one way, so a card and the trail page give the same number
  // (route-return.js; a copy it has already made passes through unchanged).
  const routeReturn = window.ORMARouteReturn;
  const walked = routeReturn && typeof routeReturn.forView === 'function'
    ? routeReturn.forView(trail) : trail;
  return adapter.recommendLegacyTrail(walked, subject || {}, currentConditions);
}

function scoreTrail(trail, subject, currentConditions){
  return recommendTrail(trail, subject, currentConditions).score;
}

// The profile a visitor is scored against before they add a dog. The site
// already tells them so ("Scores use a medium-dog profile"), so guest maps can
// colour by match honestly rather than falling back to a different meaning.
// It is the same subject the trail page's planning view scores ("Why 92% for
// a medium dog"): no overrides, so the engine's own moderate-fitness default
// applies. The old { terrain:'1', distance:'10' } override capped steepness
// tolerance at 1, which scoring 1.9.0 no longer applies to a healthy dog, so
// maps coloured walks amber that the page beside them called a strong option.
const GUEST_SUBJECT = Object.freeze({});

window.DoloPawsScoring = Object.freeze({
  VERSION: SCORING_VERSION,
  GUEST_SUBJECT,
  recommendTrail,
  scoreTrail,
});

function matchColor(n){
  return n >= 85 ? 'var(--success)' : n >= 60 ? '#8A5A16' : 'var(--ink-soft)';
}
const SAFETY_DOT = { 'low-risk': '#2C5C34', 'moderate': '#8A5A16', 'caution': '#9C3A25' };

// ---- Profile triage: breed traits + age + weight + health conditions ----
// Turns the saved dog profile into effective scoring inputs. The exact
// rules and numbers are documented in SCORING.md, keep the two in sync.

const AGE_BAND_MID = { 'u1':0.5, '1-2':1.5, '3-4':3.5, '5-6':5.5, '7-8':7.5, '9-10':9.5, '11-12':11.5, '13plus':14 };
const WEIGHT_BAND_MID = { 'u5':4, '5-10':7.5, '10-15':12.5, '15-20':17.5, '20-30':25, '30-40':35, '40-55':47.5, '55plus':60 };

function dogAgeYears(profile){
  if(profile.dob){
    const d = new Date(profile.dob);
    if(!isNaN(d)) return Math.max(0, (Date.now() - d.getTime()) / 31557600000);
  }
  if(profile.ageBand && AGE_BAND_MID[profile.ageBand] != null) return AGE_BAND_MID[profile.ageBand];
  if(typeof profile.age === 'number') return profile.age; // legacy plain number
  return null;
}

function dogWeightKg(profile){
  if(profile.weightBand && WEIGHT_BAND_MID[profile.weightBand] != null) return WEIGHT_BAND_MID[profile.weightBand];
  if(typeof profile.weight === 'number') return profile.weight; // legacy plain number
  return null;
}

function dogConditions(profile){
  // 'injury' is the account page's pre-Nov 2026 code for "Recovering from injury".
  if(Array.isArray(profile.conditions)) return profile.conditions.map(code => code === 'injury' ? 'recovering' : code);
  // Legacy profiles: two booleans instead of the conditions list.
  return [profile.jointIssues && 'joints', profile.heatIssues && 'heat'].filter(Boolean);
}

/**
 * profileInsights(profile) → array of { icon, title, sub } insight lines,
 * layering breedInsights() (breed-name based) with insights derived from
 * the SAME weight/age/condition fields and thresholds effectiveOverrides()
 * below already uses for the real match score. This is what makes the
 * homepage card work for "Mixed breed, small/medium/large" and
 * "Rescue / unknown mix" profiles too: even with no breed name, weight,
 * age and declared health conditions are real, structured facts about
 * THIS dog, and every one of them already governs the score, so they
 * should govern the tailored text as well, not just named purebreds.
 */
function profileInsights(profile){
  if(!profile) return [];
  const breedName = profile.breed || '';
  const out = (typeof breedInsights === 'function') ? breedInsights(breedName).slice() : [];
  const alreadyHas = title => out.some(l => l.title === title);

  const tr = (typeof breedTraits === 'function') ? breedTraits(breedName) : {};
  const conds = dogConditions(profile);
  const age = dogAgeYears(profile);
  const kg = dogWeightKg(profile);

  // Weight-derived, breed-agnostic, same >=45kg / <5kg thresholds used
  // below for giant/toy handling, so an unnamed or mixed-breed dog still
  // gets the physically correct caution based on its own declared weight.
  const heavyAlready = tr.giant
    || (typeof HEAVY_BUILD_BREEDS !== 'undefined' && HEAVY_BUILD_BREEDS.includes(breedName));
  if(kg != null && kg >= 45 && !heavyAlready){
    out.push({ icon:'mountain', title:tx('Weight adds up on descents'),
      sub:tx('At this weight, descents load joints hard on rock, favour gradual descents and a slow pace down.') });
  }
  const toyAlready = tr.shortLegged
    || (typeof TOY_BREEDS !== 'undefined' && TOY_BREEDS.includes(breedName));
  if(kg != null && kg < 5 && !toyAlready){
    out.push({ icon:'paw', title:tx('Small strides, long day'),
      sub:tx('At this weight, a normal route is far more steps, scale distance down and watch recovery closely.') });
    // breedInsights() may already carry this line, in English or translated.
    if(!alreadyHas('Loses heat fast when wet') && !alreadyHas(tx('Loses heat fast when wet'))){
      out.push({ icon:'cold', title:tx('Loses heat fast when wet'),
        sub:tx('A small body chills quickly after rain or a stream crossing, carry a dry layer.') });
    }
  }

  // Life stage, same puppy / senior thresholds effectiveOverrides() uses.
  if(age != null && age < 1){
    out.push({ icon:'paw', title:tx('Still growing'),
      sub:tx('Growth plates are still closing, avoid long climbs and let a puppy set the pace, not the itinerary.') });
  } else if(age != null && age >= 8){
    out.push({ icon:'mountain', title:tx('Built for shorter days now'),
      sub:tx('Senior joints and stamina fade before the enthusiasm does, plan shorter routes with flat stretches and frequent rests.') });
  }

  // Declared health conditions, already scored by effectiveOverrides()
  // below, surfaced here in plain terms instead of only moving a number.
  if(conds.includes('joints') || conds.includes('back') || conds.includes('recovering')){
    out.push({ icon:'paw', title:tx('Go easy on the joints'),
      sub:tx('A declared joint, back or recovering condition means technical, uneven ground costs more, favour smoother, gentler trails.') });
  }
  if((conds.includes('heat') || conds.includes('cardiac') || conds.includes('overweight') || conds.includes('breathing')) && !tr.heatSensitive){
    out.push({ icon:'heat', title:tx('Extra care in the heat'),
      sub:tx('A declared heart, breathing, weight or heat-related condition means hot, exposed routes cost more, start early and prioritise shade.') });
  }
  if(conds.includes('vision')){
    out.push({ icon:'mountain', title:tx('Extra care on exposed edges'),
      sub:tx('A vision condition raises the stakes on narrow ledges and drop-offs, favour wider, well-marked paths.') });
  }

  return out;
}

function effectiveOverrides(profile, adjustOverride){
  if(adjustOverride){
    const base = effectiveOverrides(profile, null);
    const adjusted = { ...base, ...adjustOverride, _profile: profile };
    // Only a hand-changed steepness overrides the engine's own rule.
    adjusted._steepnessAdjusted = String(adjusted.terrain) !== String(base.terrain);
    if(adjusted.energy === 'low') adjusted.distance = String(Math.min(5, Number(adjusted.distance) || 5));
    if(adjusted.energy === 'high') adjusted.distance = '18';
    return adjusted;
  }
  const defaults = FITNESS_DEFAULTS[profile.fitness] || FITNESS_DEFAULTS.moderate;
  const traits = (typeof breedTraits === 'function') ? breedTraits(profile.breed)
    : { heatSensitive: (typeof HEAT_SENSITIVE_BREEDS !== 'undefined') && HEAT_SENSITIVE_BREEDS.includes(profile.breed) };
  const conds = dogConditions(profile);
  const age = dogAgeYears(profile);
  const kg = dogWeightKg(profile);

  const puppy = age != null && age < 1;
  const senior = age != null && age >= 8;
  const verySenior = age != null && age >= 11;
  const orthopedic = conds.includes('joints') || conds.includes('back')
    || conds.includes('recovering') || traits.backRisk;
  const giant = traits.giant || (kg != null && kg >= 45);

  // Terrain tolerance: start from fitness, then subtract for life stage
  // and orthopedic risk; short legs and giant builds cap at "mixed rock".
  let terrain = parseInt(defaults.terrain, 10);
  if(puppy || senior) terrain -= 1;
  if(orthopedic) terrain -= 1;
  if((traits.shortLegged || giant) && terrain > 1) terrain = 1;
  terrain = Math.max(0, terrain);

  // Daily range: start from fitness, then scale down for life stage,
  // heart/weight issues, orthopedic risk, and toy builds.
  let distance = parseFloat(defaults.distance);
  if(puppy || verySenior) distance *= 0.5;
  else if(senior) distance *= 0.75;
  if(conds.includes('cardiac')) distance *= 0.6;
  // Every orthopedic dog walks a shorter day, as the engine's own rule says:
  // joints, back, recovering from injury, and back-risk breeds (owner,
  // 16 Dec 2026: "recovering" and the breeds had lost this cut here).
  if(orthopedic) distance *= 0.75;
  if(conds.includes('overweight')) distance *= 0.75;
  if(kg != null && kg < 5) distance *= 0.8;
  distance = Math.max(2, Math.round(distance * 10) / 10);

  // A declared low heat tolerance counts too (owner, 16 Dec 2026): the engine
  // reads it, and this override used to switch it back off.
  const lowHeatTolerance = !!(profile.behaviour && profile.behaviour.heatTolerance === 'low');
  const heatSensitive = !!(traits.heatSensitive || conds.includes('heat')
    || conds.includes('cardiac') || conds.includes('overweight') || conds.includes('breathing')
    || puppy || (age != null && age >= 12) || (kg != null && kg >= 50) || lowHeatTolerance);
  const fragile = orthopedic || senior;

  return {
    terrain: String(terrain),
    distance: String(distance),
    heatSensitive,
    // What the owner told us; the engine adds size, coat and age itself.
    coldSensitive: conds.includes('underweight'),
    hazardMult: fragile ? 1.5 : 1,
    exposureExtra: (fragile || conds.includes('vision')) ? 10 : 0,
    _profile: profile,
  };
}

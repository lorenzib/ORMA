(function(root, factory){
  const api = factory();
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.DoloPawsRecommendationV1 = api;
})(typeof window !== 'undefined' ? window : globalThis, function(){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  // Only sentences with no recommendation.reason.* dictionary entry are wrapped:
  // the rest are translated by key at display (recommendation-decision.js).
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  const VERSION = '1.11.0';
  const FITNESS = {
    low: { terrain: 0, distanceKm: 5, ascentM: 250 },
    moderate: { terrain: 1, distanceKm: 10, ascentM: 600 },
    high: { terrain: 2, distanceKm: 18, ascentM: 1200 },
  };
  // Ordered easiest-to-hardest. The index is the difficulty rank a rule
  // multiplies by, so a scale may gain values only at its end.
  const BEHAVIOUR_SCALES = {
    recall: ['reliable', 'variable', 'unreliable'],
    reactivity: ['none', 'mild', 'strong'],
    preyDrive: ['low', 'moderate', 'high'],
    livestockComfort: ['confident', 'cautious', 'reactive'],
    trafficComfort: ['confident', 'cautious', 'reactive'],
    crowdComfort: ['confident', 'cautious', 'reactive'],
    heatTolerance: ['robust', 'average', 'low'],
    chairlift: ['never', 'ok'],
  };
  const BEHAVIOUR_KEYS = Object.keys(BEHAVIOUR_SCALES);
  // An open chairlift is survivable for a dog only when it is held on a lap
  // for the whole ride, so a declaration counts only for a dog light enough
  // to be held. Above this, or at unknown weight, the route is a hard stop.
  const CHAIRLIFT_MAX_KG = 8;
  // Behaviour is a fit signal layered on top of the physical assessment. It
  // is capped so a behavioural mismatch can move a route out of
  // "strong option" without ever outweighing terrain, exposure and access.
  const BEHAVIOUR_PENALTY_CAP = 45;
  // Reassurance requires evidence. A positive statement resting on a review
  // category ORMA has not reviewed is not shown at all: on an unreviewed
  // route, "no exposed section is recorded" reads as a safety claim when it
  // only means nobody looked. The matching `unknowns` entry is the honest
  // channel for that, and it already exists.
  //
  // Cautions are deliberately NOT filtered this way. Suppressing a warning
  // for want of a review would hide a real hazard and leave its penalty
  // unexplained; unreviewed evidence may fall short of reassuring without
  // falling short of worth mentioning.
  const REASSURANCE_EVIDENCE = [
    ['trail.terrain.', 'route'],
    ['trail.exposure.', 'exposure'],
    ['trail.heat.', 'heat'],
    ['trail.shade.', 'heat'],
    ['trail.surface-hazards.', 'surfaceHazards'],
    ['trail.dog-access.', 'access'],
    ['trail.water.', 'water'],
    ['trail.livestock.', 'livestock'],
  ];
  // Measured route metrics and the five behaviour attributes carry their own
  // evidence: a distance is computed from the geometry, and an attribute is
  // only ever set away from `unknown` by someone recording it.
  function reassuranceIsBacked(entry, categories){
    const rest = REASSURANCE_EVIDENCE.find(([prefix]) => entry.code.startsWith(prefix));
    return !rest || categories[rest[1]] === 'verified';
  }

  // A positioned advisory is only worth showing when ORMA stands behind where
  // it is. An unconfirmed community report waits for confirmation instead.
  const SEGMENT_SHOWN_STATUSES = new Set(['reviewed', 'mapped']);
  const SEGMENT_ADVISORIES = [
    'leash-required', 'leash-recommended', 'avoid', 'caution', 'information',
  ];
  const SEGMENT_TYPE_LABELS = {
    livestock: 'grazing livestock',
    wildlife: 'wildlife activity',
    road: 'road traffic',
    exposure: 'exposed ground',
    crowding: 'heavy foot traffic',
    surface: 'difficult footing',
    'water-scarce': 'no water access',
    other: 'a recorded caution',
  };
  // The same labels for a sentence a reader sees; SEGMENT_TYPE_LABELS stays
  // English because it travels in the advisory's vars.
  function segmentTypeLabel(type){
    switch(type){
      case 'livestock': return tx('grazing livestock');
      case 'wildlife': return tx('wildlife activity');
      case 'road': return tx('road traffic');
      case 'exposure': return tx('exposed ground');
      case 'crowding': return tx('heavy foot traffic');
      case 'surface': return tx('difficult footing');
      case 'water-scarce': return tx('no water access');
      default: return tx('a recorded caution');
    }
  }
  const REVIEW_CATEGORIES = [
    'route', 'water', 'heat', 'exposure', 'livestock',
    'surfaceHazards', 'access',
  ];
  const CRITICAL_CATEGORIES = new Set([
    'route', 'exposure', 'surfaceHazards', 'access',
  ]);

  // A route's sun exposure is a risk only on a warm day. "Little shade" and
  // "hot tarmac" describe a July afternoon; at 11 °C in October they describe
  // nothing a dog will feel. The forecast for the walk day decides: when it
  // stays below the trail page's own "warm" line (22 °C) all day, the route's
  // heat and shade cost nothing. With no forecast, or one without a day
  // maximum, nothing is assumed and the route keeps its summer reading.
  const COOL_DAY_MAX_C = 22;
  const COLD_DAY_MAX_C = 5;
  const SMALL_DOG_KG = 5;

  // The mountain (v1.11.0, owner 25 Dec 2026: "that must have a weight").
  // The trail level, Easy / Moderate / Demanding, is what the ground asks of
  // any dog: drops, a very steep stretch, rough ground on a steep route. It
  // used to be shown beside the score and never read by it, so half of the
  // demanding walks came out as a strong option for an ordinary dog. A very fit
  // dog with nothing against it loses less.
  const VERY_STEEP_PERCENT = 25;
  const MOUNTAIN_COST = Object.freeze({ fit:[0, 3, 10], other:[0, 6, 16] });
  // Caution notes are free text. A note that says there is none ("no steps
  // or scree") or names a lift ("cable car") is not rough ground.
  const NOT_A_HAZARD = /\bno (steps|scree|rock)|cable[- ]car/i;
  // "Exposed to the weather" is about the sky, not a drop beside the path.
  const DROPS = /drop|exposed(?! to (?:the |strong |high |full )*(?:weather|winds?|sun|sunshine|storms?|heat|elements)\b)|ledge|cliff|precip|unprotected|vertig|steep (side|slope|bank|edge)s?\b(?! path)/i;
  const ROUGH = /scree|rock(y)? step|rocky|loose (rock|gravel|stone|scree)|boulder|scrambl|chains?\b|fixed cable|ladder|\bT[23]\b|need a hand/i;

  function noteText(note){
    if(typeof note === 'string') return note;
    if(note && typeof note === 'object') return String(note.text || note.label || note.note || '');
    return '';
  }

  // The one place the level is worked out; trail-level.js shows it. `drops`
  // and `rough` are the note that set them ('' when the exposure flag did).
  function groundOf(suitability){
    const s = suitability || {};
    const steepRank = [0, 1, 2].includes(s.terrainRank) ? s.terrainRank : 1;
    const steepestPercent = Number.isFinite(s.steepestPercent) ? s.steepestPercent : null;
    let drops = s.exposure === true ? '' : null;
    let rough = null;
    (Array.isArray(s.surfaceHazards) ? s.surfaceHazards : []).forEach(note => {
      const text = noteText(note).trim();
      if(!text || NOT_A_HAZARD.test(text)) return;
      if(DROPS.test(text)){ if(!drops) drops = text; }
      else if(ROUGH.test(text) && rough === null) rough = text;
    });
    const verySteep = steepRank >= 2 && steepestPercent !== null && steepestPercent >= VERY_STEEP_PERCENT;
    const rank = drops !== null || verySteep || (rough !== null && steepRank >= 1) ? 2
      : steepRank === 0 && rough === null ? 0 : 1;
    return { rank, steepRank, steepestPercent, verySteep, drops, rough };
  }

  // The day (v1.11.0). Snow, ice and wind cost more on harder ground: [easy,
  // moderate, demanding]. They come from the forecast for the walking hours;
  // with none, nothing is assumed. Rain without thunder costs nothing (owner,
  // 27 Dec 2026).
  const WEATHER_COST = Object.freeze({
    ice:[16, 22, 30],
    snowDeep:[16, 25, 35],
    snow:[8, 16, 25],
    snowThin:[3, 6, 12],
    windStrong:[12, 18, 25],
    wind:[4, 8, 12],
  });
  const WEATHER_LIMITS = Object.freeze({
    snowThinCm:1, snowCm:5, snowDeepCm:30, gustKmh:50, gustStrongKmh:70,
    // Above this height over the forecast point, its snow says nothing.
    snowReachM:300,
  });
  const WEATHER_CAP = 45;

  // Heat and cold by the dog (owner, 27 Dec 2026). Heat follows the Vets Now
  // bands and reads the hottest hour of the walk; cold reads the coldest "feels
  // like" of the walk, and its lowest line and its points are ORMA's own
  // judgement. Each row: from this temperature on, [points, never a strong
  // option, not recommended today].
  const HEAT_BANDS = Object.freeze({
    most:[[32, 0, true, true], [28, 25, true, false], [24, 10, false, false]],
    sensitive:[[28, 0, true, true], [24, 25, true, false], [20, 10, false, false]],
  });
  const COLD_BANDS = Object.freeze({
    hardy:[[-15, 10, false, false], [-10, 0, false, false]],
    most:[[-15, 25, true, false], [-10, 10, false, false], [0, 0, false, false]],
    sensitive:[[-15, 0, true, true], [-10, 25, true, false], [0, 10, false, false], [COLD_DAY_MAX_C, 0, false, false]],
  });
  const HEAVY_DOG_KG = 50;
  const asBand = row => row ? { points:row[1], neverStrong:row[2], stop:row[3] } : null;
  const heatBand = (temp, sensitive) => temp === null ? null
    : asBand(HEAT_BANDS[sensitive ? 'sensitive' : 'most'].find(row => temp >= row[0]));
  const coldBand = (temp, group) => temp === null ? null
    : asBand(COLD_BANDS[group].find(row => temp <= row[0]));

  // The hottest hour of the walk, else the day's high. A snapshot that only
  // names a risk level is read at the bottom of the band it names.
  function walkHeatC(conditions){
    if(Number.isFinite(conditions.walkMaxC)) return conditions.walkMaxC;
    const max = dayMaxOf(conditions);
    if(max !== null) return max;
    return conditions.heatRisk === 'high' ? 28 : conditions.heatRisk === 'moderate' ? 24 : null;
  }

  // The coldest the walk feels. Without a "feels like", the day's high: a day
  // that never climbs above it was at least that cold.
  function walkColdC(conditions){
    return Number.isFinite(conditions.feelsLikeMinC) ? conditions.feelsLikeMinC : dayMaxOf(conditions);
  }

  // An official thunderstorm warning, orange (severe) or red (extreme), that is
  // in force on the walk day.
  function isStormStop(warning, date){
    if(!/thunder|gewitter|orage|temporal/i.test(`${warning.event || ''} ${warning.title || ''}`)) return false;
    if(!/^(severe|extreme)$/i.test(String(warning.severity || '').trim())) return false;
    const from = String(warning.effectiveAt || '').slice(0, 10);
    const to = String(warning.expiresAt || '').slice(0, 10);
    return !date || ((!from || from <= date) && (!to || date <= to));
  }
  const SEASON_COST = 25;

  // The snow a forecast gives for this walk, in cm: what lies, or what falls.
  // Null when it says nothing, or the walk climbs well above the point it is for.
  function forecastSnowCm(conditions, season){
    if(!conditions || conditions.status !== 'known' || !Number.isFinite(conditions.snowDepthCm)) return null;
    const top = season && Number.isFinite(season.highPoint) ? season.highPoint
      : season && season.snow && Number.isFinite(season.snow.highPoint) ? season.snow.highPoint : null;
    if(top !== null && !(Number.isFinite(conditions.elevationM)
      && top - conditions.elevationM <= WEATHER_LIMITS.snowReachM)) return null;
    return Math.max(conditions.snowDepthCm, Number(conditions.snowfallCm) || 0);
  }

  // The season's 25 points stand in for snow nobody has looked at. On a walk
  // below 1,600 m whose only season is "snow possible", a forecast that has
  // looked replaces them. A board's own months, a high walk where snow is
  // likely, a ski run and a winter walk keep them: each says more than snow.
  function seasonIsOnlySnow(season){
    return !!(season && season.snow && season.snow.likelihood === 'possible'
      && !season.recommended && !season.winterWalk
      && !(Array.isArray(season.winterUse) && season.winterUse.length));
  }

  function dayMaxOf(conditions){
    return conditions && conditions.status === 'known' && typeof conditions.dayMaxC === 'number'
      && Number.isFinite(conditions.dayMaxC) ? conditions.dayMaxC : null;
  }

  function isCoolDay(conditions){
    const max = dayMaxOf(conditions);
    return max !== null && max < COOL_DAY_MAX_C
      && conditions.heatRisk === 'low' && !conditions.hotFromLabel;
  }

  // "Today's temperatures are comfortable" is only news when heat was a real
  // risk. In the Alps that is summer (June to August) or an unusually hot
  // spring day; in autumn and winter it is always true, and on 30 Oct 2026 it
  // took a slot from reasons that said something. A spring day counts from a
  // 20 °C high, two degrees under the line where every dog starts losing heat
  // points (COOL_DAY_MAX_C). It
  // costs nothing either way: this only decides whether it is said.
  const SPRING_HEAT_FROM_C = 20;

  function seasonOf(conditions){
    const match = conditions && typeof conditions.date === 'string'
      ? conditions.date.match(/^\d{4}-(\d{2})-\d{2}$/) : null;
    if(!match) return null;
    const month = Number(match[1]);
    if(month >= 6 && month <= 8) return 'summer';
    if(month >= 3 && month <= 5) return 'spring';
    return 'cold';
  }

  function heatWasAQuestion(conditions){
    const season = seasonOf(conditions);
    if(season === 'summer') return true;
    if(season === 'cold') return false;
    // Spring, or a snapshot without a date: the forecast decides.
    const max = dayMaxOf(conditions);
    const peak = max !== null ? max
      : conditions && Number.isFinite(conditions.temperatureC) ? conditions.temperatureC : null;
    return peak === null || peak >= SPRING_HEAT_FROM_C;
  }

  function isColdDay(conditions){
    const max = dayMaxOf(conditions);
    return max !== null && max <= COLD_DAY_MAX_C;
  }

  // A recorded caution that is only about heat: "Hot tarmac (about 80%
  // paved)", "Little shade on hot days". One that also names rain, snow or
  // storms stays, because that half of it is still true on a cool day.
  // `\bhot\b` does not match "Hotel" or "hottest".
  function isHeatOnlyHazard(text){
    text = String(text || '');
    return /\b(?:hot|heats? up|sunny)\b/i.test(text) && !/weather|rain|snow|storm/i.test(text);
  }

  function item(code, message, vars, messageKey){
    return { code, message, vars:vars || null, messageKey:messageKey || code, impact:0 };
  }

  function unique(items){
    const seen = new Set();
    return items.filter(entry => {
      if(seen.has(entry.code)) return false;
      seen.add(entry.code);
      return true;
    });
  }

  function numberOrNull(value){
    return Number.isFinite(value) ? value : null;
  }

  // Returns the difficulty rank of a declared behaviour, or null when the
  // owner has not answered. Null must stay silent: an unanswered question is
  // not evidence of an easy dog.
  function behaviourRank(behaviour, key){
    const index = BEHAVIOUR_SCALES[key].indexOf(behaviour ? behaviour[key] : undefined);
    return index === -1 ? null : index;
  }

  function deriveBehaviour(dog){
    const source = dog && dog.behaviour ? dog.behaviour : {};
    const ranks = {};
    let declaredCount = 0;
    for(const key of BEHAVIOUR_KEYS){
      const rank = behaviourRank(source, key);
      ranks[key] = rank;
      if(rank !== null) declaredCount += 1;
    }
    const preferredDurationMin = Number.isFinite(source.preferredDurationMin)
      && source.preferredDurationMin > 0
      ? source.preferredDurationMin
      : null;
    if(preferredDurationMin !== null) declaredCount += 1;
    return { ...ranks, preferredDurationMin, declaredCount };
  }

  // The dog's steepness limit on the trail scale: 0 gentle slopes only,
  // 1 up to moderately steep, 2 no limit. Shown on the account page.
  function steepnessLimit(dog){
    return deriveDog(dog, []).terrain;
  }

  function deriveDog(dog, unknowns){
    dog = dog || {};
    const fitnessKnown = Object.prototype.hasOwnProperty.call(FITNESS, dog.fitness);
    const base = FITNESS[fitnessKnown ? dog.fitness : 'moderate'];
    if(!fitnessKnown){
      unknowns.push(item('dog.fitness.unknown',
        'Fitness is missing, so moderate fitness is used as a neutral planning default.'));
    }

    const age = numberOrNull(dog.ageYears);
    const weight = numberOrNull(dog.weightKg);
    if(age === null) unknowns.push(item('dog.age.unknown', 'Age is missing, so life-stage adjustments are not applied.'));
    if(weight === null) unknowns.push(item('dog.weight.unknown', 'Weight is missing, so size adjustments are not applied.'));

    // 'injury' is what the account page saved for "Recovering from injury"
    // before Nov 2026; the dog wizard always saved 'recovering'.
    const conditions = new Set((Array.isArray(dog.conditions) ? dog.conditions : [])
      .map(code => code === 'injury' ? 'recovering' : code));
    const traits = dog.traits || {};
    const puppy = age !== null && age < 1;
    const heatSenior = age !== null && age >= 12;
    const senior = age !== null && age >= 8;
    const verySenior = age !== null && age >= 11;
    const orthopedic = conditions.has('joints') || conditions.has('back')
      || conditions.has('recovering') || traits.backRisk === true;
    const giant = traits.giant === true || (weight !== null && weight >= 45);
    const toy = weight !== null && weight < SMALL_DOG_KG;
    const behaviour = deriveBehaviour(dog);
    // A declared low heat tolerance adds sensitivity. A declared robust
    // tolerance deliberately removes nothing: heat injury is fast and
    // irreversible, so an owner's confidence never lowers a safety guard.
    const heatSensitive = traits.heatSensitive === true || conditions.has('heat')
      || conditions.has('cardiac') || conditions.has('overweight') || conditions.has('breathing')
      || puppy || heatSenior || (weight !== null && weight >= HEAVY_DOG_KG)
      || behaviour.heatTolerance === 2;
    const fragile = orthopedic || senior;
    // Declared and small enough to hold: the only dog an open chairlift is
    // not a hard stop for. Undeclared, "never", or too heavy all read as unsafe.
    const chairliftDeclared = !!(dog.behaviour && dog.behaviour.chairlift === 'ok');
    const chairliftSafe = chairliftDeclared && weight !== null && weight <= CHAIRLIFT_MAX_KG;

    let terrain = base.terrain;
    let distanceKm = base.distanceKm;
    let ascentM = base.ascentM;

    if(puppy){
      terrain -= 1;
      distanceKm *= 0.5;
      ascentM *= 0.5;
    }else if(verySenior){
      terrain -= 1;
      distanceKm *= 0.5;
      ascentM *= 0.6;
    }else if(senior){
      terrain -= 1;
      distanceKm *= 0.75;
      ascentM *= 0.7;
    }
    if(orthopedic){
      terrain -= 1;
      distanceKm *= 0.75;
      ascentM *= 0.6;
    }
    if(conditions.has('cardiac')){
      distanceKm *= 0.6;
      ascentM *= 0.6;
    }
    if(conditions.has('overweight')){
      distanceKm *= 0.75;
      ascentM *= 0.75;
    }
    if(toy) distanceKm *= 0.8;
    if((traits.shortLegged === true || giant) && terrain > 1) terrain = 1;
    // A trail's terrain rank is its steepest sustained grade (18% or more is 2),
    // which is most mountain paths, and the climb is charged on its own. For a
    // healthy adult dog that is not a limit: what can stop it is said
    // explicitly, as exposure or a recorded route caution. Steepness still
    // counts for a dog with a reason to mind it, or an owner who asked for
    // flat walks (v1.9.0).
    const steepnessMatters = puppy || senior || orthopedic || traits.shortLegged === true || giant
      || conditions.has('cardiac') || conditions.has('overweight') || base === FITNESS.low;
    if(!steepnessMatters) terrain = Math.max(terrain, FITNESS.high.terrain);
    // One limit (age, joints, a heart or weight condition) softens steepness
    // rather than ruling it out: such a dog still manages a moderately steep
    // path. Only low fitness, or two limits together, leaves no tolerance (v1.10.0).
    const limits = [puppy, senior, orthopedic, conditions.has('cardiac'), conditions.has('overweight')]
      .filter(Boolean).length;
    if(base !== FITNESS.low && limits <= 1) terrain = Math.max(terrain, FITNESS.moderate.terrain);
    // The owner's own answer (homepage wizard: "How steep can they go?"):
    // 0 gentle slopes only, 1 up to moderately steep. It can only lower the
    // limit, never raise it past what age and health allow.
    const ownerLimit = numberOrNull(dog.steepnessLimit);
    if(ownerLimit === 0 || ownerLimit === 1) terrain = Math.min(terrain, ownerLimit);

    return {
      terrain: Math.max(0, terrain),
      distanceKm: Math.max(2, Math.round(distanceKm * 10) / 10),
      ascentM: Math.max(100, Math.round(ascentM)),
      heatSensitive,
      fragile,
      giant,
      chairliftDeclared,
      chairliftSafe,
      mountainFit: base === FITNESS.high && !limits && !(traits.shortLegged === true) && !giant && !toy,
      coldGroup: toy || traits.thinCoat === true || puppy || verySenior || conditions.has('underweight')
        ? 'sensitive' : traits.coldHardy === true ? 'hardy' : 'most',
      soreJoints: conditions.has('joints'),
      impairedVision: conditions.has('vision'),
      small: toy,
      thinCoat: traits.thinCoat === true,
      behaviour,
      // Confidence measures evidence quality, not behavioural detail, so
      // behaviour deliberately does not enter completeness. Adding it would
      // silently restate every reviewed fixture decision.
      completeness: [fitnessKnown, age !== null, weight !== null].filter(Boolean).length,
    };
  }

  // A segment is only usable when it names a real, ordered stretch of the
  // route. A malformed segment is dropped rather than rendered as a vague
  // warning, because "lead on somewhere" is worse than saying nothing.
  function usableSegments(trail){
    const segments = Array.isArray(trail && trail.segments) ? trail.segments : [];
    return segments.filter(segment => segment
      && SEGMENT_ADVISORIES.includes(segment.advisory)
      && Number.isFinite(segment.fromKm) && Number.isFinite(segment.toKm)
      && segment.fromKm >= 0 && segment.toKm > segment.fromKm)
      .slice()
      .sort((a, b) => a.fromKm - b.fromKm);
  }

  function formatKm(value){
    return Number(value.toFixed(1)).toString();
  }

  function trailParts(trail){
    trail = trail || {};
    return {
      metrics: trail.metrics || {},
      suitability: trail.suitability || {},
      waypoints: Array.isArray(trail.waypoints) ? trail.waypoints : [],
      segments: usableSegments(trail),
      verification: trail.verification || {},
    };
  }

  // Kept in step with trail-season-words.js bestMonths.
  function seasonBestMonths(season){
    const winterUse = Array.isArray(season.winterUse) && season.winterUse.length > 0;
    const recommended = season.recommended && Array.isArray(season.recommended.months) ? season.recommended.months : null;
    // Occasional snow (a walk below 800 m) never takes a month out of season.
    const snow = season.snow && Array.isArray(season.snow.months) && season.snow.likelihood !== 'occasional' ? season.snow.months : null;
    if(!recommended && !snow && !winterUse) return null;
    if(season.winterWalk){
      const winter = (recommended || []).filter(m => [11, 12, 1, 2, 3, 4].includes(m));
      return winter.length ? winter.slice().sort((a, b) => a - b) : [1, 2, 3, 4, 11, 12];
    }
    let months = recommended ? recommended.slice() : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(m => !(snow && snow.includes(m)));
    if(winterUse){
      const summer = months.filter(m => ![12, 1, 2, 3, 4].includes(m));
      if(summer.length) months = summer;
    }
    return months.length ? months : null;
  }

  function calculateRecommendation(input){
    const result = scoreWalk(input);
    if(result.category !== 'not-recommended-today') return result;
    // The day is ruled out, not the trail: what it is on any other day.
    const { score, category } = scoreWalk({ ...input, currentConditions:null });
    return { ...result, usual:{ score, category } };
  }

  function scoreWalk(input){
    input = input || {};
    const positives = [];
    const cautions = [];
    const unknowns = [];
    const hardStops = [];
    // What rules out the day rather than the trail.
    const todayStops = [];
    let neverStrongToday = false;
    const dog = deriveDog(input.dog, unknowns);
    const limitOverride = input.effectiveLimits || {};
    if(Number.isFinite(limitOverride.terrainRank)){
      dog.terrain = Math.max(0, Math.min(2, limitOverride.terrainRank));
    }
    if(Number.isFinite(limitOverride.distanceKm)){
      dog.distanceKm = Math.max(2, Math.min(18, limitOverride.distanceKm));
    }
    if(Number.isFinite(limitOverride.ascentM)){
      dog.ascentM = Math.max(100, Math.min(1200, limitOverride.ascentM));
    }
    // A page can add heat sensitivity, never take away what the dog's own age,
    // weight, breed or health says.
    if(limitOverride.heatSensitive === true){
      dog.heatSensitive = true;
    }
    const parts = trailParts(input.trail);
    const metrics = parts.metrics;
    const suitability = parts.suitability;
    const access = suitability.dogAccess || {};
    const categories = parts.verification.categories || {};
    const conditions = input.currentConditions || { status: 'not-provided' };
    let score = 100;

    // Every deduction is recorded on the entry that caused it. P0-1 ranks the
    // breakdown by these numbers, so a penalty applied without one would show
    // up as a factor that silently moved the score.
    function penalise(points, entry, bucket){
      const cost = Math.max(0, Math.round(points));
      score -= cost;
      entry.impact = cost ? -cost : 0;
      (bucket || cautions).push(entry);
      return entry;
    }

    const terrain = numberOrNull(suitability.terrainRank);
    // Shown with the level on the trail page; never scored on its own.
    const steepest = numberOrNull(suitability.steepestPercent);
    if(terrain === null){
      unknowns.push(item('trail.terrain.unknown', 'Terrain difficulty is unknown.'));
    }else if(terrain > dog.terrain){
      // 10 a rank, not 30: the climb that makes a path steep is charged as
      // ascent already, so this is the extra strain of the steep pitch alone.
      const penalty = (terrain - dog.terrain) * 10;
      penalise(penalty, item('trail.terrain.above-tolerance',
        `Terrain is above this dog's effective tolerance (${terrain} versus ${dog.terrain}).`,
        { terrain, tolerance:dog.terrain, steepest }));
    }else{
      positives.push(item('trail.terrain.within-tolerance',
        'Terrain is within this dog’s effective tolerance.', { terrain, tolerance:dog.terrain, steepest }));
    }

    const distance = numberOrNull(metrics.distanceKm);
    if(distance === null){
      unknowns.push(item('trail.distance.unknown', 'Route distance is unknown.'));
    }else if(distance > dog.distanceKm){
      penalise(Math.min(35, Math.round((distance - dog.distanceKm) * 5)), item('trail.distance.above-range',
        `The ${distance} km route exceeds this dog's effective ${dog.distanceKm} km range.`,
        { distance, range:dog.distanceKm }));
    }else{
      positives.push(item('trail.distance.within-range',
        `The ${distance} km route is within this dog’s effective range.`, { distance }));
    }

    const ascent = numberOrNull(metrics.ascentM);
    if(ascent === null){
      unknowns.push(item('trail.ascent.unknown', 'Total ascent is unknown.'));
    }else if(ascent > dog.ascentM){
      penalise(Math.min(20, Math.ceil((ascent - dog.ascentM) / 100) * 4), item('trail.ascent.above-range',
        `The ${ascent} m climb exceeds this dog's effective ${dog.ascentM} m climbing range.`,
        { ascent, range:dog.ascentM }));
    }else{
      positives.push(item('trail.ascent.within-range',
        `The ${ascent} m climb is within this dog’s effective range.`, { ascent }));
    }

    const descent = numberOrNull(metrics.descentM);
    // Descent is only scored for a fragile or giant dog, and only past 400 m,
    // so an unknown descent is only worth saying where it could reach that: a
    // climb over 400 m or unknown, or a walk that is not known to come back to
    // its start (a one-way walk can come down further than it goes up).
    if(descent === null){
      if((dog.fragile || dog.giant) && (ascent === null || ascent > 400 || metrics.routeType !== 'loop')){
        unknowns.push(item('trail.descent.unknown', 'Total descent is unknown.'));
      }
    }else if((dog.fragile || dog.giant) && descent > 400){
      penalise(Math.min(20, Math.ceil((descent - 400) / 100) * 4), item('trail.descent.joint-load',
        'The sustained descent may place extra load on joints.'));
    }

    if(suitability.exposure === null || suitability.exposure === undefined){
      unknowns.push(item('trail.exposure.unknown', 'Exposure and drop-offs have not been established.'));
    }else if(suitability.exposure){
      penalise(30 + ((dog.fragile || dog.impairedVision) ? 10 : 0), item('trail.exposure.present',
        'The route includes exposed terrain or drop-offs.'));
    }else{
      positives.push(item('trail.exposure.none-known', 'No exposed section is recorded.'));
    }

    // On a cool walk day the route's heat and shade are not charged and not
    // praised: today's temperatures already appear as the reason they are fine.
    //
    // Heat risk and shade describe one danger, a dog overheating on the way,
    // and a route's heat risk is largely its want of shade. Charging both took
    // up to 22 points for that one fact, more than a route an hour too long.
    // Both are still said; only the larger is charged (v1.8.0).
    // The mountain itself. Steepness beyond this dog and exposure already charge
    // the same ground, so only what the level adds on top of them counts.
    const ground = groundOf(suitability);
    const groundKnown = terrain !== null || ground.drops !== null;
    if(groundKnown && ground.rank > 0){
      const charged = cautions.filter(entry => entry.code === 'trail.terrain.above-tolerance'
        || entry.code === 'trail.exposure.present').reduce((sum, entry) => sum - entry.impact, 0);
      const due = MOUNTAIN_COST[dog.mountainFit ? 'fit' : 'other'][ground.rank] - charged;
      if(due > 0){
        penalise(due, ground.rank === 2
          ? item('trail.mountain.demanding', 'The ground is demanding: drops, very steep stretches or rough steep paths.')
          : item('trail.mountain.moderate', 'The ground is moderate: steeper stretches or some rough ground.'));
      }
    }

    const coolDay = isCoolDay(conditions);
    const heatCharges = [];
    const known = conditions.status === 'known';
    const heatC = known ? walkHeatC(conditions) : null;
    const dayHeat = heatBand(heatC, dog.heatSensitive);
    if(dayHeat){
      const vars = { max:Math.round(heatC) };
      // "Warm" on its own tells an owner nothing they can act on. When the
      // forecast says when it turns hot, the hour is the advice.
      const hotFrom = typeof conditions.hotFromLabel === 'string' && conditions.hotFromLabel ? conditions.hotFromLabel : null;
      neverStrongToday = neverStrongToday || dayHeat.neverStrong;
      if(dayHeat.stop){
        todayStops.push(item('conditions.heat.stop', `It reaches ${vars.max} °C during the walk, too hot to walk this dog.`,
          vars, dog.heatSensitive && heatC < HEAT_BANDS.most[0][0] ? 'conditions.heat.stop.sensitive' : 'conditions.heat.stop'));
      }else if(dayHeat.points >= 25){
        penalise(dayHeat.points, item('conditions.heat.high', dog.heatSensitive
          ? 'Current heat conditions are high-risk for this heat-sensitive dog.'
          : 'Current heat conditions add material risk.', null,
        dog.heatSensitive ? 'conditions.heat.high.sensitive' : 'conditions.heat.high'));
      }else{
        penalise(dayHeat.points, item('conditions.heat.moderate',
          hotFrom ? `Current conditions add moderate heat load, and it turns hot from ${hotFrom}.`
            : 'Current conditions add moderate heat load.',
          hotFrom ? { hotFrom } : null,
          hotFrom ? 'conditions.heat.moderate.from' : 'conditions.heat.moderate'));
      }
    }
    if(coolDay){
      // nothing: see isCoolDay
    }else if(suitability.heatRisk === 'high'){
      heatCharges.push([dog.heatSensitive ? 25 : 12, item('trail.heat.high', dog.heatSensitive
        ? 'The route has high heat risk and this dog is heat-sensitive.'
        : 'The route has high baseline heat risk.', null,
      dog.heatSensitive ? 'trail.heat.high.sensitive' : 'trail.heat.high')]);
    }else if(suitability.heatRisk === 'moderate'){
      heatCharges.push([dog.heatSensitive ? 10 : 4, item('trail.heat.moderate', dog.heatSensitive
        ? 'Moderate route heat risk matters more for this heat-sensitive dog.'
        : 'The route has moderate baseline heat risk.', null,
      dog.heatSensitive ? 'trail.heat.moderate.sensitive' : 'trail.heat.moderate')]);
    }else if(suitability.heatRisk === 'low'){
      positives.push(item('trail.heat.low', 'The route’s baseline heat risk is low.'));
    }else{
      unknowns.push(item('trail.heat.unknown', 'Baseline heat risk is unknown.'));
    }

    const shade = numberOrNull(suitability.shadePercent);
    if(coolDay){
      // nothing: see isCoolDay
    }else if(shade === null){
      unknowns.push(item('trail.shade.unknown', 'Shade coverage is unknown.'));
    }else if(shade < 20){
      heatCharges.push([10, item('trail.shade.very-low', 'The route has very little shade.')]);
    }else if(shade < 40){
      heatCharges.push([5, item('trail.shade.low', 'Shade is limited on this route.')]);
    }else if(shade >= 60){
      positives.push(item('trail.shade.good', 'The route has substantial shade.'));
    }
    // The larger charge first; on a tie, heat risk, which was recorded first.
    const heatCharge = heatCharges.reduce((top, entry) => entry[0] > top[0] ? entry : top, [0, null]);
    for(const [points, entry] of heatCharges){
      if(entry === heatCharge[1]) penalise(points, entry);
      else cautions.push(entry);
    }

    const recordedHazards = Array.isArray(suitability.surfaceHazards)
      ? suitability.surfaceHazards : null;
    const hazards = recordedHazards && coolDay
      ? recordedHazards.filter(hazard => !isHeatOnlyHazard(hazard))
      : recordedHazards;
    if(hazards === null){
      unknowns.push(item('trail.surface-hazards.unknown', 'Surface hazards are unknown.'));
    }else if(hazards.length){
      // Most recorded cautions are things to know rather than things that
      // stop a dog: a lane shared with bikes, a gondola to check, a farmed
      // meadow. At 8 each, to 20, the usual two or three held nearly every
      // trail below a strong option whatever the dog (v1.8.0).
      const multiplier = dog.fragile ? 1.5 : 1;
      const hazardCost = Math.min(dog.fragile ? 15 : 10, Math.round(hazards.length * 4 * multiplier));
      const hazardList = hazards
        .map(hazard => String(hazard).trim().replace(/[.;]+$/, ''))
        .filter(Boolean);
      const hazardSummary = hazardList.join('; ');
      // first: the homepage card quotes one caution and counts the rest. Some
      // cautions carry a semicolon of their own, so the summary cannot be split.
      penalise(hazardCost, item('trail.surface-hazards.present',
        `Recorded route cautions: ${hazardSummary}.`,
        { count:hazards.length, hazards:hazardSummary, first:hazardList[0] || '' },
        hazards.length === 1 ? 'trail.surface-hazards.present.one' : 'trail.surface-hazards.present.many'));
    }else if(categories.surfaceHazards === 'verified'){
      positives.push(item('trail.surface-hazards.none-known',
        'No material surface hazard is recorded in the reviewed evidence.'));
    }

    // ---- Lifts ---------------------------------------------------------------
    // A closed gondola is a cabin: a note about the operator's rules. An open
    // chairlift the itinerary depends on is different in kind: a dog that is
    // not used to one can panic on an open seat metres above the ground, and
    // that has killed dogs. It is a hard stop for every dog except one the
    // owner has declared safe and that is light enough to be held throughout,
    // and even then it stays a strong caution. An unknown lift type on a
    // lift-dependent route is treated as open until someone verifies it.
    const lift = suitability.lift || {};
    const liftName = lift.name || null;
    let chairliftCaution = false;
    if(lift.dependency === 'required' && ['chairlift', 'mixed', 'unknown'].includes(lift.type)){
      if(!dog.chairliftSafe){
        const stop = item('trail.lift.chairlift', liftName
          ? `This route depends on the ${liftName}, an open chairlift. A dog that is not used to one can panic and fall, which can be fatal.`
          : 'This route depends on an open chairlift. A dog that is not used to one can panic and fall, which can be fatal.',
        { lift: liftName || 'chairlift' }, liftName ? 'trail.lift.chairlift.named' : 'trail.lift.chairlift');
        stop.impact = Math.min(0, 5 - score);
        hardStops.push(stop);
        score = Math.min(score, 5);
        if(!dog.chairliftDeclared){
          unknowns.push(item('dog.chairlift.unknown',
            'Whether this dog rides an open chairlift held on a lap is not recorded, so the lift is treated as unsafe.'));
        }
      }else{
        chairliftCaution = true;
        penalise(20, item('trail.lift.chairlift.declared', liftName
          ? `Rides the ${liftName}, an open chairlift: hold this dog on your lap for the whole ride, harnessed and leashed, and check the lift is running.`
          : 'Rides an open chairlift: hold this dog on your lap for the whole ride, harnessed and leashed, and check the lift is running.',
        { lift: liftName || 'chairlift' }, liftName ? 'trail.lift.chairlift.declared.named' : 'trail.lift.chairlift.declared'));
      }
    }else if(lift.dependency === 'required' && lift.type === 'gondola'){
      cautions.push(item('trail.lift.gondola', liftName
        ? `Rides the ${liftName}, a closed cabin: check the operator's dog rules for a muzzle and a ticket.`
        : 'Rides a closed gondola: check the operator\'s dog rules for a muzzle and a ticket.',
      { lift: liftName || 'gondola' }, liftName ? 'trail.lift.gondola.named' : 'trail.lift.gondola'));
    }

    // The walk's season this month (data/trail-seasons.json), by the rule
    // the "Out of season" tag uses (trail-season-words.js bestMonths): the
    // board's months, else the months the estimate keeps free of snow, less
    // the months ski runs on the line are usually open. Only when a month is
    // given: the engine says nothing about a season it was not asked about.
    const season = suitability.season;
    const month = Number.isInteger(input.month) && input.month >= 1 && input.month <= 12 ? input.month : null;
    const best = season && month ? seasonBestMonths(season) : null;
    const snowCm = forecastSnowCm(conditions, season);
    let seasonCharge = 0;
    if(best && !best.includes(month) && snowCm !== null && seasonIsOnlySnow(season)){
      // The forecast has looked: its snow is charged with the weather below.
    }else if(best && !best.includes(month)){
      seasonCharge = SEASON_COST;
      penalise(SEASON_COST, item('trail.season.outside', 'This walk is out of season this month.', { month }));
    }else if(best && best.length < 12){
      positives.push(item('trail.season.inside', 'This walk is in season this month.', { month }));
    }

    if(access.status === 'prohibited'){
      const stop = item('trail.dog-access.prohibited', 'Dogs are prohibited on this route.');
      // A prohibition is not a deduction, it is a ceiling. Recording the drop
      // it actually caused keeps the breakdown's numbers adding up.
      stop.impact = Math.min(0, 5 - score);
      hardStops.push(stop);
      score = Math.min(score, 5);
    }else if(access.status === 'seasonal-restrictions'){
      const seasonalEntry = item('trail.dog-access.seasonal',
        'Dog access has seasonal restrictions that must be checked for the hike date.');
      seasonalEntry.impact = Math.min(0, 84 - score);
      cautions.push(seasonalEntry);
      score = Math.min(score, 84);
    }else if(access.status === 'leash-required'){
      positives.push(item('trail.dog-access.leash', 'Dogs are allowed when kept on a leash.'));
    }else if(access.status === 'allowed'){
      positives.push(item('trail.dog-access.allowed', 'The reviewed access rule allows dogs.'));
    }else{
      unknowns.push(item('trail.dog-access.unknown', 'The current dog-access rule is unknown.'));
    }

    const reviewedWaterCount = parts.waypoints.filter(point =>
      point.type === 'water' && point.status === 'reviewed').length;
    if(categories.water === 'verified'){
      if(reviewedWaterCount > 0){
        positives.push(item('trail.water.reviewed',
          reviewedWaterCount === 1
            ? tx('Water is available at one reviewed point.')
            : tx('Water is available at {count} reviewed points.', { count:reviewedWaterCount }),
          { count:reviewedWaterCount },
          reviewedWaterCount === 1 ? 'trail.water.reviewed.one' : 'trail.water.reviewed.many'));
      }else{
        cautions.push(item('trail.water.none-reviewed',
          'No usable water point is confirmed; carry the full supply.'));
      }
    }

    // ---- Behaviour-aware fit (v1.2.0) -------------------------------------
    // Every rule below needs BOTH a recorded route attribute and a declared
    // behaviour. An undeclared behaviour stays silent in both directions: it
    // never invents a penalty, and it never invents reassurance. An unknown
    // route attribute is reported as unknown only when the owner declared a
    // behaviour it would have interacted with, so quiet profiles keep a
    // short explanation.
    const behaviour = dog.behaviour;
    const recall = behaviour.recall;
    const preyDrive = behaviour.preyDrive;
    const reactivity = behaviour.reactivity;
    const livestockComfort = behaviour.livestockComfort;
    const trafficComfort = behaviour.trafficComfort;
    const crowdComfort = behaviour.crowdComfort;
    let behaviourPenalty = 0;
    // Behaviour charges are collected raw and settled after the cap, so each
    // entry's recorded impact is its share of what was actually deducted.
    const behaviourCharges = [];

    function chargeBehaviour(points, entry){
      const raw = Math.max(0, Math.round(points));
      behaviourPenalty += raw;
      behaviourCharges.push({ entry, raw });
      cautions.push(entry);
      return entry;
    }

    const rank = value => (value === null ? 0 : value);
    const declaredAny = (...values) => values.some(value => value !== null);

    const livestockPresence = suitability.livestockPresence;
    const stockRelevant = declaredAny(livestockComfort, preyDrive, recall);
    if(livestockPresence === 'likely' || livestockPresence === 'seasonal'){
      const seasonal = livestockPresence === 'seasonal';
      const drivers = [];
      let load = 0;
      if(rank(livestockComfort) > 0){
        load += livestockComfort * 9;
        drivers.push(livestockComfort === 2
          ? tx('this dog reacts to livestock')
          : tx('this dog is unsure around livestock'));
      }
      if(rank(preyDrive) > 0){
        load += preyDrive * 5;
        drivers.push(preyDrive === 2 ? tx('prey drive is high') : tx('prey drive is moderate'));
      }
      if(rank(recall) > 0){
        load += recall * 5;
        drivers.push(recall === 2 ? tx('recall is unreliable') : tx('recall is variable'));
      }
      if(load > 0){
        const summary = drivers.join(', ');
        chargeBehaviour(Math.round(load * (seasonal ? 0.6 : 1)), item('trail.livestock.behaviour-risk',
          seasonal
            ? tx('Livestock graze this route in season, and {drivers}.', { drivers:summary })
            : tx('Grazing livestock is recorded on this route, and {drivers}.', { drivers:summary }),
          { presence:livestockPresence, drivers:summary },
          seasonal ? 'trail.livestock.behaviour-risk.seasonal' : 'trail.livestock.behaviour-risk'));
      }
    }else if(livestockPresence === 'none' && stockRelevant){
      positives.push(item('trail.livestock.none',
        tx('No grazing livestock is recorded on this route.')));
    }else if(stockRelevant){
      unknowns.push(item('trail.livestock.presence-unknown',
        tx('Whether livestock graze this route is unknown. Carry a lead for open pasture.')));
    }

    const wildlifePresence = suitability.wildlifePresence;
    const chaseRelevant = declaredAny(preyDrive, recall);
    if(wildlifePresence === 'high' || wildlifePresence === 'moderate'){
      const high = wildlifePresence === 'high';
      let load = 0;
      if(rank(preyDrive) > 0) load += preyDrive * (high ? 6 : 3);
      if(rank(recall) > 0) load += recall * (high ? 4 : 2);
      if(load > 0){
        chargeBehaviour(Math.round(load), item('trail.wildlife.chase-risk',
          high
            ? tx('Wildlife is active on this route, which matters for a dog that chases.')
            : tx('Some wildlife activity is recorded here, which matters for a dog that chases.'),
          { presence:wildlifePresence },
          high ? 'trail.wildlife.chase-risk.high' : 'trail.wildlife.chase-risk.moderate'));
      }
    }else if(wildlifePresence === 'low' && chaseRelevant){
      positives.push(item('trail.wildlife.low', tx('Little wildlife activity is recorded here.')));
    }

    const sightlines = suitability.sightlines;
    if(rank(recall) > 0){
      if(sightlines === 'open'){
        positives.push(item('trail.sightlines.open',
          tx('Open sightlines keep this dog visible on most sections.')));
      }else if(sightlines === 'restricted'){
        chargeBehaviour(recall * 5, item('trail.sightlines.restricted',
          tx('Enclosed, twisting ground makes it harder to keep this dog in view.')));
      }
    }

    const roadProximity = suitability.roadProximity;
    const trafficRelevant = declaredAny(trafficComfort, recall);
    if(roadProximity === 'alongside' || roadProximity === 'crossings'){
      const alongside = roadProximity === 'alongside';
      let load = 0;
      if(rank(trafficComfort) > 0) load += trafficComfort * (alongside ? 7 : 4);
      if(rank(recall) > 0) load += recall * (alongside ? 4 : 2);
      if(load > 0){
        chargeBehaviour(Math.round(load), item('trail.road.traffic-risk',
          alongside
            ? tx('The route runs alongside a road, which matters for this dog around traffic.')
            : tx('The route crosses a road, which matters for this dog around traffic.'),
          { proximity:roadProximity },
          alongside ? 'trail.road.traffic-risk.alongside' : 'trail.road.traffic-risk.crossings'));
      }
    }else if(roadProximity === 'none' && trafficRelevant){
      positives.push(item('trail.road.none', tx('The route keeps clear of roads and traffic.')));
    }

    const crowding = suitability.crowding;
    const socialRelevant = declaredAny(crowdComfort, reactivity);
    const socialRank = Math.max(rank(crowdComfort), rank(reactivity));
    if(crowding === 'busy' || crowding === 'moderate'){
      const busy = crowding === 'busy';
      if(socialRank > 0){
        chargeBehaviour(Math.round(socialRank * (busy ? 8 : 4)), item('trail.crowding.social-risk',
          busy
            ? tx('This is a busy route, and this dog needs space from other people and dogs.')
            : tx('This route sees steady foot traffic, and this dog needs space from other people and dogs.'),
          { crowding },
          busy ? 'trail.crowding.social-risk.busy' : 'trail.crowding.social-risk.moderate'));
      }
    }else if(crowding === 'quiet' && socialRelevant){
      positives.push(item('trail.crowding.quiet',
        tx('This is a quiet route with room to give other walkers space.')));
    }

    const preferredDurationMin = behaviour.preferredDurationMin;
    const durationMinutes = numberOrNull(metrics.durationMinutes);
    if(preferredDurationMin !== null && durationMinutes !== null){
      if(durationMinutes > preferredDurationMin * 1.25){
        chargeBehaviour(Math.min(10, Math.ceil((durationMinutes - preferredDurationMin) / 30) * 3), item('trail.duration.above-preference',
          tx('At about {minutes} minutes this route runs longer than the preferred {preferred} minutes.', { minutes:Math.round(durationMinutes), preferred:preferredDurationMin }),
          { durationMinutes:Math.round(durationMinutes), preferredDurationMin }));
      }else{
        positives.push(item('trail.duration.within-preference',
          tx('At about {minutes} minutes this route fits the preferred walk length.', { minutes:Math.round(durationMinutes) }),
          { durationMinutes:Math.round(durationMinutes), preferredDurationMin }));
      }
    }

    if(behaviourPenalty > 0){
      const applied = Math.min(BEHAVIOUR_PENALTY_CAP, behaviourPenalty);
      score -= applied;
      // Share the applied total across the charges in proportion to their raw
      // load. Uncapped this is exact; capped, every entry shrinks together
      // rather than one arbitrarily absorbing the whole reduction.
      // Largest-remainder allocation. Rounding each share independently can
      // leave the recorded costs a point or two off what was deducted, which
      // would break the one property the breakdown depends on.
      const ratio = applied / behaviourPenalty;
      const shares = behaviourCharges.map(charge => {
        const exact = charge.raw * ratio;
        const whole = Math.floor(exact);
        return { charge, whole, remainder:exact - whole };
      });
      let allocated = shares.reduce((sum, share) => sum + share.whole, 0);
      shares
        .slice()
        .sort((a, b) => b.remainder - a.remainder)
        .forEach(share => { if(allocated < applied){ share.whole += 1; allocated += 1; } });
      shares.forEach(share => { share.charge.entry.impact = -share.whole; });
    }

    // ---- Route segments ---------------------------------------------------
    // Segments carry the "where" of an advisory. The aggregate rules above
    // already carry the score, so a lead advisory is explanation rather than
    // a second penalty for the same fact. Only "avoid" describes a hazard
    // that no aggregate attribute represents, so only it is scored here.
    const leashAdvisories = [];
    for(const segment of parts.segments){
      if(!SEGMENT_SHOWN_STATUSES.has(segment.status)) continue;
      const label = SEGMENT_TYPE_LABELS[segment.type] || SEGMENT_TYPE_LABELS.other;
      const fromKm = formatKm(segment.fromKm);
      const toKm = formatKm(segment.toKm);
      const vars = {
        fromKm:Number(fromKm), toKm:Number(toKm),
        type:segment.type || 'other', label,
        note:typeof segment.note === 'string' && segment.note.trim() ? segment.note.trim() : null,
      };
      // Two short sentences: what is there, then what to do about it.
      const detail = vars.note || segmentTypeLabel(segment.type);
      const where = tx('{detail} between kilometres {fromKm} and {toKm}.', {
        detail:`${detail.charAt(0).toUpperCase()}${detail.slice(1)}`, fromKm, toKm,
      });
      if(segment.advisory === 'leash-required' || segment.advisory === 'leash-recommended'){
        const required = segment.advisory === 'leash-required';
        leashAdvisories.push({ ...vars, advisory:segment.advisory });
        cautions.push(item(`segment.${segment.advisory}.${vars.type}.${fromKm}-${toKm}`,
          `${where} ${required ? tx('Lead required.') : tx('Lead recommended.')}`,
          vars,
          required ? 'segment.leash-required' : 'segment.leash-recommended'));
      }else if(segment.advisory === 'avoid'){
        penalise(20, item(`segment.avoid.${vars.type}.${fromKm}-${toKm}`,
          `${where} ${tx('Avoid this stretch.')}`, vars, 'segment.avoid'));
      }else if(segment.advisory === 'caution'){
        cautions.push(item(`segment.caution.${vars.type}.${fromKm}-${toKm}`,
          `${where} ${tx('Take care here.')}`, vars, 'segment.caution'));
      }else{
        positives.push(item(`segment.information.${vars.type}.${fromKm}-${toKm}`,
          where, vars, 'segment.information'));
      }
    }

    if(conditions.status === 'known'){
      if(!dayHeat){
        if(heatC === null && conditions.heatRisk !== 'low'){
          unknowns.push(item('conditions.heat.unknown', 'Current heat conditions are unavailable.'));
        }else if(conditions.hotFromLabel){
          // Cool for the walk because it starts early: say so, at no cost.
          cautions.push(item('conditions.heat.later', `It turns hot from ${conditions.hotFromLabel}.`,
            { hotFrom:conditions.hotFromLabel }, 'conditions.heat.moderate.from'));
        }else if(heatWasAQuestion(conditions)){
          positives.push(item('conditions.heat.low', 'Current heat conditions are low-risk.'));
        }
      }

      if(conditions.storm === true){
        todayStops.push(item('conditions.storm', 'Thunderstorms are forecast during the walk.'));
      }else if(conditions.stormLaterFrom){
        neverStrongToday = true;
        cautions.push(item('conditions.storm.later',
          `Storms are forecast from ${conditions.stormLaterFrom}: be back by ${conditions.stormBackBy}.`,
          { from:conditions.stormLaterFrom, by:conditions.stormBackBy }));
      }

      // One charge each for ice, snow, wind and cold, together never more than
      // WEATHER_CAP.
      let weatherLeft = WEATHER_CAP;
      const level = groundKnown ? ground.rank : 1;
      const chargeWeather = (cost, entry) => {
        const due = Math.min(weatherLeft, cost);
        weatherLeft -= due;
        penalise(due, entry);
      };
      if(conditions.freezingRain === true){
        chargeWeather(WEATHER_COST.ice[level], item('conditions.ice', 'Freezing rain is forecast, so the path may be icy.'));
      }
      if(snowCm !== null && snowCm >= WEATHER_LIMITS.snowThinCm){
        const cost = WEATHER_COST[snowCm >= WEATHER_LIMITS.snowDeepCm ? 'snowDeep'
          : snowCm >= WEATHER_LIMITS.snowCm ? 'snow' : 'snowThin'][level] - seasonCharge;
        if(cost > 0) chargeWeather(cost, item('conditions.snow',
          'The forecast shows snow on or near this path.', { cm:Math.round(snowCm) }));
      }
      const gust = Number(conditions.gustKmh) || 0;
      if(gust >= WEATHER_LIMITS.gustKmh){
        chargeWeather(WEATHER_COST[gust >= WEATHER_LIMITS.gustStrongKmh ? 'windStrong' : 'wind'][level],
          item('conditions.wind', 'Strong wind is forecast.', { kmh:Math.round(gust) }));
      }
      const coldC = walkColdC(conditions);
      const cold = coldBand(coldC, dog.coldGroup);
      if(cold){
        const vars = { feels:Math.round(coldC) };
        neverStrongToday = neverStrongToday || cold.neverStrong;
        if(cold.stop){
          todayStops.push(item('conditions.cold.stop',
            `It feels like ${vars.feels} °C during the walk, too cold for this dog.`, vars));
        }else if(dog.coldGroup === 'sensitive'){
          // A coat solves most of it, so it is always said.
          chargeWeather(cold.points, dog.thinCoat
            ? item('conditions.cold.thin-coat', `It feels like ${vars.feels} °C. A thin-coated dog chills fast at rests, so bring a coat.`, vars)
            : dog.small
            ? item('conditions.cold.small', `It feels like ${vars.feels} °C. A small dog chills fast at rests, so bring a coat.`, vars)
            : item('conditions.cold.sensitive', `It feels like ${vars.feels} °C. This dog chills fast at rests, so bring a coat.`, vars));
        }else{
          chargeWeather(cold.points, item('conditions.cold', `It feels like ${vars.feels} °C. Keep rests short and check the paws for ice.`, vars));
        }
      }
      if(dog.soreJoints && coldC !== null && coldC <= 0){
        cautions.push(item('conditions.cold.joints', 'Ice and frozen ground are hard on sore joints.'));
      }
    }else{
      unknowns.push(item('conditions.not-included',
        'Current weather and trail conditions are not included in this recommendation.'));
    }
    // An orange or red thunderstorm warning rules out the day. Any other
    // official area warning (MeteoAlarm rain, yellow thunderstorm, ...) is a
    // caution the reader must weigh, not a penalty ORMA can size: the alert
    // covers a region, not this route, and the source decides its severity.
    // It costs nothing and moves no category, so the breakdown reads it as a
    // note beside the heat line rather than contradicting the weather card.
    const warnings = Array.isArray(conditions.warnings) ? conditions.warnings : [];
    warnings.forEach((warning, index) => {
      if(!warning || typeof warning !== 'object') return;
      const event = String(warning.event || warning.title || '').trim();
      if(!event) return;
      const severity = String(warning.severity || '').trim();
      const key = String(warning.id || index).replace(/[^A-Za-z0-9_-]+/g, '-');
      if(isStormStop(warning, conditions.date)){
        todayStops.push(item(`conditions.warning.${key}`,
          'An official thunderstorm warning is in force for this area.', { event, severity }, 'conditions.warning.storm'));
        return;
      }
      cautions.push(item(`conditions.warning.${key}`,
        `${event} in force for this area${severity ? ` (${severity})` : ''}. Check the weather card before setting out.`,
        { event, severity }, 'conditions.warning'));
    });

    let verifiedCount = 0;
    let criticalUnknown = false;
    for(const category of REVIEW_CATEGORIES){
      if(categories[category] === 'verified'){
        verifiedCount += 1;
      }else{
        const planningGuidance = {
          route: 'Route details are based on available map data.',
          water: 'Plan to carry enough water for the full walk.',
          heat: 'Check the live forecast and plan for limited shade.',
          exposure: 'Check recent local guidance for narrow or exposed sections.',
          livestock: 'Keep a leash ready near grazing land.',
          surfaceHazards: 'Expect variable mountain footing.',
          access: 'Check current local access rules before travelling.',
        };
        unknowns.push(item(`evidence.${category}.unverified`, planningGuidance[category]));
        if(CRITICAL_CATEGORIES.has(category)) criticalUnknown = true;
      }
    }

    if(criticalUnknown && score > 80){
      const ceiling = item('evidence.critical.capped',
        'Unreviewed safety evidence holds this recommendation below a strong option.');
      ceiling.impact = 80 - score;
      // This moved the score, so it belongs in the breakdown rather than in
      // the unknowns disclosure, which factors deliberately does not include.
      cautions.push(ceiling);
      score = 80;
    }
    // A day that is ruled out rests at the lowest score, so it sorts last
    // wherever walks are ranked. The usual match travels beside it (`usual`).
    if(todayStops.length){
      const drop = Math.max(0, Math.round(score) - 5);
      score -= drop;
      todayStops[0].impact = -drop;
      hardStops.push(...todayStops);
    }
    // The breakdown's numbers must add up to the number on the card. When the
    // demands exceed everything the dog has, the floor is what the reader sees,
    // so the floor is recorded rather than left as an unexplained gap.
    const rawScore = Math.round(score);
    score = Math.max(5, Math.min(100, rawScore));
    if(rawScore < 5){
      const floor = item('score.floor',
        'The demands above already exceed what this dog can comfortably take, so the score rests at its floor.');
      floor.impact = 5 - rawScore;
      cautions.push(floor);
    }

    const shownPositives = unique(positives).filter(entry => reassuranceIsBacked(entry, categories));
    const confidencePoints = verifiedCount + dog.completeness;
    const confidence = confidencePoints >= 9
      ? 'high'
      : confidencePoints >= 5 ? 'medium' : 'low';

    let category = score >= 85 ? 'strong-option'
      : score >= 60 ? 'possible-with-cautions'
      : 'not-recommended';
    if(hardStops.length) category = hardStops.length === todayStops.length ? 'not-recommended-today' : 'not-recommended';
    if(neverStrongToday && category === 'strong-option') category = 'possible-with-cautions';
    if(criticalUnknown && category === 'strong-option') category = 'possible-with-cautions';
    // A route that rides an open chairlift is never a strong option, however
    // well the dog is declared to cope: the lift is the thing to think about.
    if(chairliftCaution && category === 'strong-option') category = 'possible-with-cautions';

    return {
      scoringVersion: VERSION,
      score,
      category,
      confidence,
      evidenceTier: parts.verification.tier || 'unknown',
      positiveReasons: shownPositives,
      // Descending order of impact, top negative first. Ties keep the order the
      // engine evaluated them in, so the list is stable between runs.
      factors: [...unique(hardStops), ...unique(cautions), ...shownPositives]
        .map((entry, index) => ({ ...entry, order:index }))
        .sort((a, b) => a.impact - b.impact || a.order - b.order)
        .map(({ order, ...entry }) => entry),
      cautions: unique(cautions),
      unknowns: unique(unknowns),
      hardStops: unique(hardStops),
      effectiveDogLimits: {
        terrainRank: dog.terrain,
        distanceKm: dog.distanceKm,
        ascentM: dog.ascentM,
        heatSensitive: dog.heatSensitive,
        chairliftSafe: dog.chairliftSafe,
      },
      // Ordered by start distance so navigation can consume them directly
      // without re-deriving where a lead advisory begins.
      leashAdvisories,
      behaviourDeclaredCount: dog.behaviour.declaredCount,
    };
  }

  return {
    VERSION,
    FITNESS,
    COOL_DAY_MAX_C,
    SPRING_HEAT_FROM_C,
    COLD_DAY_MAX_C,
    MOUNTAIN_COST,
    WEATHER_COST,
    HEAT_BANDS,
    COLD_BANDS,
    WEATHER_LIMITS,
    WEATHER_CAP,
    SEASON_COST,
    VERY_STEEP_PERCENT,
    groundOf,
    forecastSnowCm,
    isCoolDay,
    heatWasAQuestion,
    isColdDay,
    isHeatOnlyHazard,
    CHAIRLIFT_MAX_KG,
    steepnessLimit,
    calculateRecommendation,
  };
});

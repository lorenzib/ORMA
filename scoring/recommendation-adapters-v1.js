(function(root, factory){
  const api = factory(root);
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.DoloPawsRecommendationAdaptersV1 = api;
})(typeof window !== 'undefined' ? window : globalThis, function(root){
  'use strict';

  const AGE_BAND_MID = {
    u1: 0.5, '1-2': 1.5, '3-4': 3.5, '5-6': 5.5,
    '7-8': 7.5, '9-10': 9.5, '11-12': 11.5, '13plus': 14,
  };
  const WEIGHT_BAND_MID = {
    u5: 4, '5-10': 7.5, '10-15': 12.5, '15-20': 17.5,
    '20-30': 25, '30-40': 35, '40-55': 47.5, '55plus': 60,
  };
  const REVIEW_CATEGORIES = [
    'route', 'water', 'heat', 'exposure', 'livestock',
    'surfaceHazards', 'access',
  ];

  function ageYears(profile, asOfDate){
    if(profile && profile.dob){
      const dob = new Date(`${profile.dob}T00:00:00Z`);
      const now = asOfDate ? new Date(`${asOfDate}T00:00:00Z`) : new Date();
      if(!Number.isNaN(dob.getTime()) && !Number.isNaN(now.getTime())){
        return Math.max(0, (now.getTime() - dob.getTime()) / 31557600000);
      }
    }
    if(profile && AGE_BAND_MID[profile.ageBand] !== undefined) return AGE_BAND_MID[profile.ageBand];
    return profile && Number.isFinite(profile.age) ? profile.age : null;
  }

  function weightKg(profile){
    if(profile && WEIGHT_BAND_MID[profile.weightBand] !== undefined){
      return WEIGHT_BAND_MID[profile.weightBand];
    }
    return profile && Number.isFinite(profile.weight) ? profile.weight : null;
  }

  function conditions(profile){
    if(profile && Array.isArray(profile.conditions)) return profile.conditions.slice();
    return [
      profile && profile.jointIssues ? 'joints' : null,
      profile && profile.heatIssues ? 'heat' : null,
    ].filter(Boolean);
  }

  function traits(profile){
    const derived = root && typeof root.breedTraits === 'function'
      ? root.breedTraits(profile && profile.breed || '') : {};
    return {
      heatSensitive: !!derived.heatSensitive,
      shortLegged: !!derived.shortLegged,
      giant: !!derived.giant,
      backRisk: !!derived.backRisk,
      thinCoat: !!derived.thinCoat,
      coldHardy: !!derived.coldHardy,
    };
  }

  const BEHAVIOUR_SCALES = {
    recall: ['reliable', 'variable', 'unreliable'],
    reactivity: ['none', 'mild', 'strong'],
    preyDrive: ['low', 'moderate', 'high'],
    livestockComfort: ['confident', 'cautious', 'reactive'],
    trafficComfort: ['confident', 'cautious', 'reactive'],
    crowdComfort: ['confident', 'cautious', 'reactive'],
    heatTolerance: ['robust', 'average', 'low'],
    // Open chairlifts: declared safe only when the owner says the dog rides
    // calmly held on a lap. Undeclared is read as not safe.
    chairlift: ['never', 'ok'],
  };
  const LIFT_TYPES = ['none', 'gondola', 'chairlift', 'mixed', 'unknown'];
  const LIFT_DEPENDENCIES = ['none', 'optional', 'required'];
  // A dog on an open chairlift has to be held; above this it cannot be.
  const CHAIRLIFT_MAX_KG = 8;

  function normalizeLift(value){
    if(!value || typeof value !== 'object') return { type:'none', dependency:'none', name:null, notes:null };
    const type = LIFT_TYPES.includes(value.type) ? value.type : 'unknown';
    const dependency = LIFT_DEPENDENCIES.includes(value.dependency) ? value.dependency : 'none';
    return {
      type: type === 'none' ? 'none' : type,
      dependency: type === 'none' ? 'none' : dependency,
      name: typeof value.name === 'string' && value.name.trim() ? value.name.trim() : null,
      notes: typeof value.notes === 'string' && value.notes.trim() ? value.notes.trim() : null,
    };
  }

  // The one question the chairlift rule asks of a profile, answered the same
  // way by the engine, the homepage and Browse.
  function chairliftSafe(profile){
    const declared = profile && profile.behaviour && profile.behaviour.chairlift === 'ok';
    const kg = weightKg(profile || {});
    return !!declared && Number.isFinite(kg) && kg <= CHAIRLIFT_MAX_KG;
  }

  // Only recognised answers are forwarded. An unrecognised or legacy value is
  // dropped rather than coerced, so a stale client cannot silently downgrade a
  // dog to the easiest end of a scale.
  function behaviour(profile){
    const source = profile && profile.behaviour;
    const normalized = {};
    if(source && typeof source === 'object'){
      for(const [key, scale] of Object.entries(BEHAVIOUR_SCALES)){
        if(scale.includes(source[key])) normalized[key] = source[key];
      }
      const minutes = Number(source.preferredDurationMin);
      if(Number.isFinite(minutes) && minutes > 0 && minutes <= 1440){
        normalized.preferredDurationMin = Math.round(minutes);
      }
    }
    return normalized;
  }

  function normalizeDog(profile, options){
    profile = profile || {};
    return {
      ageYears: ageYears(profile, options && options.asOfDate),
      weightKg: weightKg(profile),
      fitness: ['low', 'moderate', 'high'].includes(profile.fitness)
        ? profile.fitness : 'unknown',
      conditions: conditions(profile),
      traits: traits(profile),
      behaviour: behaviour(profile),
      steepnessLimit: profile.steepnessLimit === 0 || profile.steepnessLimit === 1
        ? profile.steepnessLimit : null,
    };
  }

  // Places a commune or park keeps dogs out of without closing the path
  // through or beside them.
  const PARTIAL_BAN_PLACES = /\b(?:meadows?|fields?|farm(?:ed|land)?|land|pastures?|orchards?|vineyards?|(?<!national )parks?|green areas?|playgrounds?|schools?|church(?:es|yards?)?|cemeter(?:y|ies)|fountains?|troughs?|lakes?|water|lidos?|bathing|beach(?:es)?|pools?|spa)\b/i;

  function legacyDogAccess(trail){
    const text = `${trail && trail.desc || ''} ${trail && trail.tips || ''}`;
    // A ban on the walk itself, not on the land beside it. "Dogs are not
    // allowed on farmed meadows" or "in public parks" keeps a dog off the
    // fields, playgrounds or lake next to the path; it does not close the
    // path. Read as a ban on the route, it capped 15 walks at the lowest score.
    const sentences = text.split(/(?<=[.!?])\s+/);
    if(sentences.some(sentence => /\bdogs?\s+(?:are\s+)?not\s+(?:allowed|permitted)|\bdog\s*=\s*no\b/i.test(sentence)
      && !PARTIAL_BAN_PLACES.test(sentence))){
      return { status: 'prohibited', notes: 'The trail record states that dogs are prohibited.' };
    }
    if(/dogs?.{0,30}(?:must|stay|keep).{0,20}(?:on (?:a )?lead|leash)|leash (?:is )?required/i.test(text)){
      return { status: 'leash-required', notes: 'The trail record states that a leash is required.' };
    }
    // The walk's dog rules (trail.dogNotes) are the commune's or park's rule,
    // sourced: "Villnöss requires dogs on a lead of at most 1.5 m on all public
    // paths…". A lead rule there means dogs are allowed on a lead. The bans
    // these notes name are partial (hay meadows, a Kneipp pool, playgrounds),
    // so they never make the whole walk prohibited.
    if(/\b(?:lead|leash)\b/i.test(String(trail && trail.dogNotes || ''))){
      return { status: 'leash-required', notes: 'The walk\'s dog rules require a lead.' };
    }
    return { status: 'unknown', notes: null };
  }

  function verificationCategories(trail, suitability){
    if(trail && trail.verification && trail.verification.categories
      && !Array.isArray(trail.verification.categories)){
      return trail.verification.categories;
    }
    const verified = new Set(
      Array.isArray(trail && trail.verified && trail.verified.categories)
        ? trail.verified.categories : []
    );
    const completed = new Set(
      Array.isArray(trail && trail.graduation && trail.graduation.completed)
        ? trail.graduation.completed : []
    );
    const known = {
      route: Array.isArray(trail && trail.path) && trail.path.length >= 2,
      water: Array.isArray(trail && trail.waterSources),
      heat: suitability.heatRisk !== 'unknown' && suitability.shadePercent !== null,
      exposure: suitability.exposure !== null,
      livestock: /livestock|cattle|herd|pasture|patou|guardian/i.test(
        `${trail && trail.desc || ''} ${trail && trail.tips || ''}`
      ),
      surfaceHazards: Array.isArray(trail && trail.surfaceHazards),
      access: suitability.dogAccess.status !== 'unknown',
    };
    return Object.fromEntries(REVIEW_CATEGORIES.map(category => [
      category,
      verified.has(category) || completed.has(category)
        ? 'verified' : known[category] ? 'unreviewed' : 'unknown',
    ]));
  }

  // Total descent, for a record that states only the climb. A walk that ends
  // where it starts comes down as far as it went up. A one-way walk comes down
  // its climb less the net height gained, read from the ends of its own
  // profile (the same rule as route-return.js); summing the profile points
  // undercounts, so the sum is never used. Null when neither can be said.
  const RETURNING_SHAPES = new Set(['loop', 'circular', 'lollipop', 'out-and-back']);

  function returnsToStart(trail){
    if(RETURNING_SHAPES.has(trail.routeShape)) return true;
    const path = Array.isArray(trail.path) ? trail.path : [];
    if(path.length < 2) return false;
    const [lat1, lng1] = path[0].map(Number);
    const [lat2, lng2] = path[path.length - 1].map(Number);
    if(![lat1, lng1, lat2, lng2].every(Number.isFinite)) return false;
    // Within about 100 m: a traced loop rarely closes on the same vertex.
    const dLat = (lat2 - lat1) * 111.32;
    const dLng = (lng2 - lng1) * 111.32 * Math.cos(lat1 * Math.PI / 180);
    return Math.hypot(dLat, dLng) <= 0.1;
  }

  function descentM(trail){
    if(Number.isFinite(trail.descent)) return trail.descent;
    if(!Number.isFinite(trail.elevation)) return null;
    const ascent = Math.max(0, trail.elevation);
    if(returnsToStart(trail)) return ascent;
    const profile = Array.isArray(trail.elevationProfile) ? trail.elevationProfile : [];
    if(profile.length < 2) return null;
    const first = Number(profile[0] && profile[0].elev);
    const last = Number(profile[profile.length - 1] && profile[profile.length - 1].elev);
    if(!Number.isFinite(first) || !Number.isFinite(last)) return null;
    return Math.round(Math.max(0, ascent - (last - first)));
  }

  // A trail's terrainRank is its steepest grade anywhere, so one short steep
  // step marks a whole walk steep. Read from the height profile, a pitch only
  // counts when it holds over a stretch of 300 m or more. The stored rank is
  // kept when it is lower, or when there is no usable profile (v1.10.0).
  const SUSTAINED_STRETCH_KM = 0.3;
  // The steepest pitch that holds for SUSTAINED_STRETCH_KM, as a fraction
  // (0.14 is 14%), or null with no usable profile. Readers are shown it as a
  // percentage beside the steepness level, so "steep" has a number behind it.
  function steepestSustained(trail){
    const profile = Array.isArray(trail.elevationProfile) ? trail.elevationProfile : [];
    let steepest = 0;
    let measured = false;
    for(let i = 1; i < profile.length; i++){
      const km = Number(profile[i].km) - Number(profile[i - 1].km);
      const rise = Number(profile[i].elev) - Number(profile[i - 1].elev);
      if(!Number.isFinite(km) || !Number.isFinite(rise) || km < SUSTAINED_STRETCH_KM) continue;
      measured = true;
      steepest = Math.max(steepest, Math.abs(rise) / (km * 1000));
    }
    return measured ? steepest : null;
  }

  function sustainedTerrainRank(trail){
    const rank = Number.isFinite(trail.terrainRank) ? trail.terrainRank : null;
    const steepest = steepestSustained(trail);
    if(rank === null || steepest === null) return rank;
    const sustained = steepest < 0.10 ? 0 : steepest < 0.18 ? 1 : 2;
    return Math.min(rank, sustained);
  }

  // The figure shown with the level. Only where it agrees with the level: a
  // stored rank lower than the profile reads (a board's own grade) wins, and
  // a percentage from a steeper band beside it would contradict it.
  function steepestPercent(trail){
    const steepest = steepestSustained(trail);
    const rank = sustainedTerrainRank(trail);
    if(steepest === null || rank === null) return null;
    const band = steepest < 0.10 ? 0 : steepest < 0.18 ? 1 : 2;
    if(band !== rank) return null;
    // Rounded inside its band, so 9.6% beside "Gentle" does not read as 10%.
    const percent = Math.round(steepest * 100);
    return band === 0 ? Math.min(percent, 9) : band === 1 ? Math.max(10, Math.min(percent, 17)) : Math.max(18, percent);
  }

  function normalizeTrail(trail){
    if(trail && trail.metrics && trail.suitability && trail.verification) return trail;
    trail = trail || {};
    const suitability = {
      safetyLevel: ['low-risk', 'moderate', 'caution'].includes(trail.safetyLevel)
        ? trail.safetyLevel : 'unknown',
      terrainRank: sustainedTerrainRank(trail),
      steepestPercent: steepestPercent(trail),
      shadePercent: Number.isFinite(trail.shadeCoverage) ? trail.shadeCoverage : null,
      heatRisk: ['low', 'moderate', 'high'].includes(trail.heatRisk)
        ? trail.heatRisk : 'unknown',
      exposure: typeof trail.exposure === 'boolean' ? trail.exposure : null,
      surfaceHazards: Array.isArray(trail.surfaceHazards) ? trail.surfaceHazards : [],
      dogAccess: legacyDogAccess(trail),
      lift: normalizeLift(trail.liftAccess),
      // When in the year the walk is a walk (data/trail-seasons.json); the
      // engine reads it only when given a month.
      season: trail.season && typeof trail.season === 'object' ? trail.season : null,
      // Legacy presentation records carry no reviewed behaviour attributes.
      // Declaring them unknown keeps the engine's "say nothing without
      // evidence" branch, rather than reading absence as safety.
      livestockPresence: 'unknown',
      wildlifePresence: 'unknown',
      sightlines: 'unknown',
      roadProximity: 'unknown',
      crowding: 'unknown',
    };
    const categories = verificationCategories(trail, suitability);
    const tier = root && root.DoloPawsEvidenceV1
      ? root.DoloPawsEvidenceV1.tierOf(trail)
      : trail.curated === false ? 'imported' : 'route-audited';
    return {
      id: trail.id || null,
      recordVersion: trail.recordVersion || 1,
      metrics: {
        distanceKm: Number.isFinite(trail.distance) ? trail.distance : null,
        ascentM: Number.isFinite(trail.elevation) ? trail.elevation : null,
        descentM: descentM(trail),
        durationMinutes: Number.isFinite(trail.hours) ? Math.round(trail.hours * 60) : null,
      },
      suitability,
      waypoints: (Array.isArray(trail.waterSources) ? trail.waterSources : []).map((water, index) => ({
        id: `${trail.id || 'trail'}-water-${index + 1}`,
        type: 'water',
        status: categories.water === 'verified' ? 'reviewed' : 'mapped',
      })),
      segments: Array.isArray(trail.segments) ? trail.segments : [],
      verification: { tier, categories },
    };
  }

  function subjectProfile(subject){
    if(subject && subject._profile) return subject._profile;
    if(subject && (subject.fitness || subject.conditions || subject.dob || subject.ageBand)){
      return subject;
    }
    const terrain = Number(subject && subject.terrain);
    const distance = Number(subject && subject.distance);
    const fitness = terrain >= 2 || distance > 10 ? 'high'
      : terrain <= 0 && distance <= 5 ? 'low' : 'moderate';
    return {
      fitness,
      conditions: subject && subject.heatSensitive ? ['heat'] : [],
    };
  }

  function effectiveLimits(subject){
    if(!subject || (subject.terrain === undefined && subject.distance === undefined)) return null;
    // A real dog (subject._profile) gets its steepness limit from the engine's
    // own rule (age, health, the owner's steepness answer). The older limit
    // effectiveOverrides() works out from fitness alone only applies when
    // someone changed it by hand, or for a dog with no profile behind it.
    const steepnessFromEngine = !!subject._profile && !subject._steepnessAdjusted;
    const terrain = steepnessFromEngine ? NaN : Number(subject.terrain);
    const distance = Number(subject.distance);
    return {
      terrainRank: Number.isFinite(terrain) ? Math.max(0, Math.min(2, terrain)) : undefined,
      distanceKm: Number.isFinite(distance) ? Math.max(2, Math.min(18, distance)) : undefined,
      heatSensitive: typeof subject.heatSensitive === 'boolean'
        ? subject.heatSensitive : undefined,
    };
  }

  // The month to score the season for: the caller's, else this month on a
  // page, else none, so Node callers and tests that never name a month score
  // exactly as before.
  function scoringMonth(options){
    const given = options && Number(options.month);
    if(Number.isInteger(given) && given >= 1 && given <= 12) return given;
    return root && root.document ? new Date().getMonth() + 1 : null;
  }

  function recommendLegacyTrail(trail, subject, currentConditions, options){
    const engine = root && root.DoloPawsRecommendationV1;
    if(!engine || typeof engine.calculateRecommendation !== 'function'){
      throw new Error('The canonical recommendation engine is unavailable.');
    }
    return engine.calculateRecommendation({
      dog: normalizeDog(subjectProfile(subject), options),
      trail: normalizeTrail(trail),
      currentConditions: currentConditions || { status: 'not-provided' },
      effectiveLimits: effectiveLimits(subject),
      month: scoringMonth(options),
    });
  }

  return Object.freeze({
    AGE_BAND_MID,
    WEIGHT_BAND_MID,
    ageYears,
    weightKg,
    descentM,
    conditions,
    behaviour,
    normalizeDog,
    sustainedTerrainRank,
    steepestPercent,
    normalizeTrail,
    effectiveLimits,
    recommendLegacyTrail,
    chairliftSafe,
    CHAIRLIFT_MAX_KG,
    normalizeLift,
  });
});

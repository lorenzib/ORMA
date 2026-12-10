const filters = require('./discovery-filters');

function trail(overrides = {}){
  return {
    id:'sample',
    name:'Sample loop',
    region:'dolomites',
    valley:'Val di Fassa',
    distance:4,
    terrainRank:0,
    shadeCoverage:60,
    heatRisk:'low',
    safetyLevel:'low-risk',
    exposure:false,
    waterSources:[{ km:1, label:'Fountain' }],
    verification:{
      tier:'route-audited',
      categories:{
        route:'verified', water:'verified', heat:'verified',
        exposure:'verified', livestock:'unknown',
        surfaceHazards:'verified', access:'verified',
      },
    },
    suitability:{
      safetyLevel:'low-risk',
      terrainRank:0,
      shadePercent:60,
      heatRisk:'low',
      exposure:false,
      surfaceHazards:[],
      dogAccess:{ status:'allowed', notes:null },
    },
    metrics:{ distanceKm:4 },
    waypoints:[{ id:'water-1', type:'water', status:'reviewed' }],
    ...overrides,
  };
}

describe('dog-specific discovery filters', () => {
  test('known reviewed facts satisfy all positive safety filters', () => {
    expect(filters.matches(trail(), {
      country:'italy',
      distance:'5',
      terrain:'soft',
      water:true,
      heat:'shade-reviewed',
      exposure:'none-reviewed',
      access:'allowed-reviewed',
    })).toBe(true);
  });

  test('duration splits day hikes from multi-day itineraries and defaults to all', () => {
    const dayHike = trail({ distance:4, metrics:{ distanceKm:4 } });
    const longRoute = trail({ distance:71.2, metrics:{ distanceKm:71.2 } });
    // Unset duration leaves the list untouched, so existing callers see both.
    expect(filters.matches(dayHike, {})).toBe(true);
    expect(filters.matches(longRoute, {})).toBe(true);
    // The default day view hides the long route; 'multi' shows only it.
    expect(filters.matches(dayHike, { duration:'day' })).toBe(true);
    expect(filters.matches(longRoute, { duration:'day' })).toBe(false);
    expect(filters.matches(dayHike, { duration:'multi' })).toBe(false);
    expect(filters.matches(longRoute, { duration:'multi' })).toBe(true);
  });

  test('the multi-day opt-in is the only duration value shown as a removable chip', () => {
    expect(filters.active({ duration:'day' }).some(entry => entry.key === 'duration')).toBe(false);
    const chip = filters.active({ duration:'multi' }).find(entry => entry.key === 'duration');
    expect(chip).toBeTruthy();
    expect(chip.label).toMatch(/multi-day/i);
  });

  test('country and region remain independent geographic filters', () => {
    expect(filters.matches(trail(), { country:'italy', region:'dolomites' })).toBe(true);
    expect(filters.matches(trail(), { country:'france' })).toBe(false);
    expect(filters.matches(trail({ region:'savoy', country:'FR' }), { country:'france', region:'savoy' })).toBe(true);
  });

  test('Italy means every Italian region, not only the Dolomites', () => {
    const lombardy = trail({ region:'lombardy', valley:'Valtellina' });
    expect(filters.matches(lombardy, { country:'italy' })).toBe(true);
    expect(filters.matches(lombardy, { country:'italy', region:'lombardy' })).toBe(true);
    expect(filters.matches(lombardy, { country:'italy', region:'dolomites' })).toBe(false);
    expect(filters.matches(lombardy, { country:'france' })).toBe(false);
  });

  test('Austria is its own country, not Italy because it is not Savoy', () => {
    const lienz = trail({ region:'tyrol', valley:'Lienz – Lienz Dolomites' });
    expect(filters.matches(lienz, { country:'austria' })).toBe(true);
    expect(filters.matches(lienz, { country:'austria', region:'tyrol' })).toBe(true);
    expect(filters.matches(lienz, { country:'italy' })).toBe(false);
    expect(filters.matches(lienz, { country:'france' })).toBe(false);
    expect(filters.matches(trail(), { country:'austria' })).toBe(false);
  });

  test('Switzerland is its own country', () => {
    const scuol = trail({ region:'switzerland', valley:'Lower Engadin – Val Müstair' });
    expect(filters.matches(scuol, { country:'switzerland' })).toBe(true);
    expect(filters.matches(scuol, { country:'switzerland', region:'switzerland' })).toBe(true);
    expect(filters.matches(scuol, { country:'italy' })).toBe(false);
    expect(filters.matches(scuol, { country:'austria' })).toBe(false);
    expect(filters.matches(trail(), { country:'switzerland' })).toBe(false);
  });

  test('Germany is its own country, with the Bavarian Alps as its region', () => {
    const tegernsee = trail({ region:'bavaria', valley:'Tegernseer Tal' });
    expect(filters.matches(tegernsee, { country:'germany' })).toBe(true);
    expect(filters.matches(tegernsee, { country:'germany', region:'bavaria' })).toBe(true);
    expect(filters.matches(tegernsee, { country:'austria' })).toBe(false);
    expect(filters.matches(tegernsee, { country:'italy' })).toBe(false);
    expect(filters.matches(trail(), { country:'germany' })).toBe(false);
  });

  test('the Apennines are an Italian region, inside Italy', () => {
    const sibillini = trail({ region:'apennines', valley:'Monti Sibillini – Norcia' });
    expect(filters.matches(sibillini, { country:'italy' })).toBe(true);
    expect(filters.matches(sibillini, { country:'italy', region:'apennines' })).toBe(true);
    expect(filters.matches(sibillini, { region:'dolomites' })).toBe(false);
    expect(filters.matches(trail(), { region:'apennines' })).toBe(false);
  });

  test('valley narrows results inside the selected region', () => {
    expect(filters.matches(trail(), { region:'dolomites', valley:'Val di Fassa' })).toBe(true);
    expect(filters.matches(trail(), { region:'dolomites', valley:'Val Gardena' })).toBe(false);
  });

  // Heat, exposure and access are safety claims, so an unknown review never
  // satisfies them. Water is a presence filter (see below), so it is not here.
  test.each([
    ['distance', { metrics:{ distanceKm:null } }, { distance:'5' }],
    ['terrain', { suitability:{ terrainRank:null } }, { terrain:'mixed' }],
    ['shade', { verification:{ tier:'route-audited', categories:{ heat:'unknown' } } }, { heat:'shade-reviewed' }],
    ['exposure', { verification:{ tier:'route-audited', categories:{ exposure:'unknown' } } }, { exposure:'none-reviewed' }],
    ['access', { verification:{ tier:'route-audited', categories:{ access:'unknown' } } }, { access:'leash-ok-reviewed' }],
  ])('unknown %s data never becomes a positive match', (_name, overrides, state) => {
    expect(filters.matches(trail(overrides), state)).toBe(false);
  });

  test('water is a presence filter: any mapped water point matches, reviewed or not', () => {
    // A mapped-but-unreviewed water point still satisfies the discovery filter,
    // so "Water on route" means the same thing on every surface. Reliability is
    // caveated on the trail page, not enforced by hiding routes from the filter.
    const mappedOnly = trail({
      verification:{ tier:'route-audited', categories:{ water:'unknown' } },
      waypoints:[{ id:'water-1', type:'water', status:'mapped' }],
    });
    expect(filters.matches(mappedOnly, { water:true })).toBe(true);
    // But a route with no water point mapped at all is still excluded.
    const noWater = trail({ waypoints:[], waterSources:[] });
    expect(filters.matches(noWater, { water:true })).toBe(false);
  });

  test('access filter excludes reviewed prohibitions', () => {
    const prohibited = trail({
      suitability:{
        safetyLevel:'low-risk', terrainRank:0, shadePercent:60,
        heatRisk:'low', exposure:false, surfaceHazards:[],
        dogAccess:{ status:'prohibited', notes:'No dogs' },
      },
    });
    expect(filters.matches(prohibited, { access:'leash-ok-reviewed' })).toBe(false);
  });

  test('zero-result diagnosis names restrictive filters and safe broadening', () => {
    const catalog = [trail(), trail({ id:'long', metrics:{ distanceKm:8 }, distance:8 })];
    const state = { distance:'3', terrain:'soft' };
    const diagnosis = filters.diagnoseZero(catalog, state);

    expect(diagnosis.restrictive.map(item => item.label)).toContain('Up to 3 km');
    expect(diagnosis.broadenings).toEqual(expect.arrayContaining([
      expect.objectContaining({ label:'Widen distance to 5 km', count:1 }),
    ]));
  });
});

describe('chairlift-assisted routes', () => {
  // The helper builds canonical records, so the lift sits in suitability;
  // a presentation record would carry the same fact as liftAccess.
  const withLift = (id, lift) => { const t = trail({ id }); t.suitability.lift = lift; return t; };
  const lifted = withLift('lifted', { type:'chairlift', dependency:'required', name:'5 Torri chairlift' });
  const gondola = withLift('cabin', { type:'gondola', dependency:'required', name:'Cortina Skyline' });
  const plain = trail({ id:'plain' });

  test('are hidden by default, shown on request, and shown for a dog declared safe', () => {
    expect(filters.filter([lifted, gondola, plain], {}).map(t => t.id)).toEqual(['cabin', 'plain']);
    expect(filters.filter([lifted, gondola, plain], { lifts:'include' }).map(t => t.id)).toEqual(['lifted', 'cabin', 'plain']);
    expect(filters.filter([lifted, gondola, plain], {}, { chairliftSafe:true }).map(t => t.id)).toEqual(['lifted', 'cabin', 'plain']);
  });

  test('an unknown lift on a lift-dependent route counts as open', () => {
    const unknown = withLift('unknown', { type:'unknown', dependency:'required' });
    expect(filters.matches(unknown, {})).toBe(false);
    expect(filters.ridesOpenChairlift(filters.normalizedTrail(unknown))).toBe(true);
    // A presentation record carries the fact as liftAccess and is read the same way.
    const legacy = { id:'legacy', name:'Legacy', region:'dolomites', distance:4, liftAccess:{ type:'chairlift', dependency:'required' } };
    expect(filters.matches(legacy, {})).toBe(false);
    expect(filters.matches(legacy, { lifts:'include' })).toBe(true);
  });

  test('hiding is the baseline, so only the opt-in shows as a chip', () => {
    expect(filters.active({ lifts:'' })).toEqual([]);
    expect(filters.active({ lifts:'include' })).toEqual([{ key:'lifts', label:'Chairlift-assisted routes included' }]);
  });
});

describe('chip and recovery words follow the dictionary when one is loaded', () => {
  const italian = key => ({
    'filters.chip.search':'Ricerca “{q}”',
    'filters.chip.under5':'Meno di 5 km',
    'filters.chip.lifts':'Percorsi con seggiovia inclusi',
    'filters.recover.widen':'Allarga la distanza a {km} km',
  })[key] || key;
  const withDictionary = fn => {
    globalThis.t = (key, vars) => { let s = italian(key); if(vars) for(const k of Object.keys(vars)) s = s.split('{' + k + '}').join(vars[k]); return s; };
    try { return fn(); } finally { delete globalThis.t; }
  };

  test('active chips use the translated words and keep their keys', () => {
    const chips = withDictionary(() => filters.active({ search:'Braies', distance:'u5', lifts:'include', water:true }));
    expect(chips.map(c => c.key)).toEqual(['search', 'distance', 'water', 'lifts']);
    expect(chips.map(c => c.label)).toEqual(['Ricerca “Braies”', 'Meno di 5 km', 'Water point listed', 'Percorsi con seggiovia inclusi']);
  });

  test('without a dictionary the English stands, placeholders filled', () => {
    expect(filters.active({ search:'Braies', distance:'3' }).map(c => c.label)).toEqual(['Search “Braies”', 'Up to 3 km']);
  });
});

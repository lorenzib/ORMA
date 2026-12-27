// Owner, 25 Dec 2026: the mountain must have a weight in the score, and so must
// the weather. Before v1.11.0 the trail level was shown and never scored, and
// the only weather the score read was heat.
const engine = require('./scoring/recommendation-v1.js');
const adapters = require('./scoring/recommendation-adapters-v1.js');
const level = require('./trail-level.js');
const weather = require('./trail-weather-window.js');

const verified = Object.fromEntries(['route', 'water', 'heat', 'exposure', 'livestock', 'surfaceHazards', 'access']
  .map(key => [key, 'verified']));
const EASY = { terrainRank: 0 };
const MODERATE = { terrainRank: 1 };
const DEMANDING = { terrainRank: 2, steepestPercent: 30 };
const ORDINARY = { fitness: 'moderate', ageYears: 4, weightKg: 20 };
const FIT = { fitness: 'high', ageYears: 4, weightKg: 20 };
const run = (suitability, { dog = ORDINARY, day, month } = {}) => engine.calculateRecommendation({
  trail: {
    metrics: { distanceKm: 4, ascentM: 100, descentM: 100 },
    suitability: { exposure: false, heatRisk: 'low', shadePercent: 70, surfaceHazards: [],
      dogAccess: { status: 'allowed' }, ...suitability },
    verification: { categories: verified },
  },
  dog, month,
  currentConditions: day ? { status: 'known', heatRisk: 'low', dayMaxC: 15, ...day } : { status: 'not-provided' },
});
const cost = (...args) => 100 - run(...args).score;
const impact = (result, code) => (result.factors.find(entry => entry.code === code) || { impact: 0 }).impact;

describe('the mountain', () => {
  test('harder ground costs more, and less for a very fit dog', () => {
    expect([EASY, MODERATE, DEMANDING].map(ground => cost(ground))).toEqual(engine.MOUNTAIN_COST.other);
    expect([EASY, MODERATE, DEMANDING].map(ground => cost(ground, { dog: FIT }))).toEqual(engine.MOUNTAIN_COST.fit);
  });

  test('a demanding walk is a strong option only for a very fit dog', () => {
    expect(run(DEMANDING).category).toBe('possible-with-cautions');
    expect(run(DEMANDING, { dog: FIT }).category).toBe('strong-option');
  });

  test('ground already charged as drops or steepness is not charged twice', () => {
    expect(cost({ ...DEMANDING, exposure: true })).toBe(30);
    const old = { ...ORDINARY, ageYears: 9 };
    const result = run(DEMANDING, { dog: old });
    expect(impact(result, 'trail.terrain.above-tolerance') + impact(result, 'trail.mountain.demanding')).toBe(-16);
  });

  test('ground nobody has measured is not charged', () => {
    expect(impact(run({ terrainRank: null }), 'trail.mountain.moderate')).toBe(0);
  });

  test('the level on the page is the level in the score', () => {
    const trail = { id: 'x', terrainRank: 2, distance: 5, elevation: 200, surfaceHazards: ['Scree near the top'] };
    expect(level.assess(trail).rank).toBe(2);
    expect(engine.groundOf(adapters.normalizeTrail(trail).suitability).rank).toBe(2);
  });
});

describe('the day', () => {
  test.each([
    ['freezing rain', { freezingRain: true }], ['snow', { snowDepthCm: 12 }], ['strong wind', { gustKmh: 75 }],
  ])('%s costs more on harder ground', (name, day) => {
    const extra = ground => cost(ground, { day }) - cost(ground, { day: {} });
    expect(extra(EASY)).toBeGreaterThan(0);
    expect(extra(MODERATE)).toBeGreaterThan(extra(EASY));
    expect(extra(DEMANDING)).toBeGreaterThan(extra(MODERATE));
  });

  test('rain without thunder changes nothing', () => {
    expect(run(DEMANDING, { day: { rainMm: 30 } })).toEqual(run(DEMANDING, { day: {} }));
  });

  test('snow, ice, wind and cold together stay under their cap, and the sum adds up', () => {
    const result = run(EASY, { day: { freezingRain: true, snowDepthCm: 60, gustKmh: 100, feelsLikeMinC: -12 } });
    expect(100 - result.score).toBe(engine.WEATHER_CAP);
    expect(result.factors.reduce((sum, entry) => sum + entry.impact, 100)).toBe(result.score);
  });

  test('with no forecast the weather is not guessed', () => {
    expect(cost(EASY)).toBe(0);
  });
});

// The owner's rules of 27 Dec 2026. Each band is checked at both of its edges.
const TODAY = 'not-recommended-today';
const outcome = (dog, day) => {
  const result = run(EASY, { dog, day });
  if (result.category === TODAY) return 'out';
  return `${100 - result.score}${result.category === 'strong-option' ? '' : ' never strong'}`;
};
const NEVER = ' never strong';

describe('heat, by the hottest hour of the walk', () => {
  test.each([
    [19, '0', '0'], [20, '0', '10'], [23, '0', '10'], [24, '10', `25${NEVER}`], [27, '10', `25${NEVER}`],
    [28, `25${NEVER}`, 'out'], [31, `25${NEVER}`, 'out'], [32, 'out', 'out'], [38, 'out', 'out'],
  ])('%i °C', (walkMaxC, most, sensitive) => {
    const day = { walkMaxC, dayMaxC: 38, heatRisk: 'low' };
    expect(outcome(ORDINARY, day)).toBe(most);
    expect(outcome({ ...ORDINARY, conditions: ['heat'] }, day)).toBe(sensitive);
  });

  test('without a start time the day’s high is read', () => {
    expect(outcome(ORDINARY, { dayMaxC: 33, heatRisk: 'low' })).toBe('out');
  });

  test('the day’s heat is charged beside the larger of the trail’s heat and its shade', () => {
    const hot = { ...EASY, heatRisk: 'high', shadePercent: 5 };
    expect(100 - run(hot, { day: { walkMaxC: 29, dayMaxC: 29 } }).score).toBe(25 + 12);
    expect(100 - run(hot, { day: { walkMaxC: 25, dayMaxC: 25 } }).score).toBe(10 + 12);
  });

  test.each([
    ['50 kg', { weightKg: 50 }, true], ['49 kg', { weightKg: 49 }, false],
    ['a puppy', { ageYears: 0.5 }, true], ['12 years', { ageYears: 12 }, true], ['11 years', { ageYears: 11.5 }, false],
    ['a breathing condition', { conditions: ['breathing'] }, true], ['overweight', { conditions: ['overweight'] }, true],
  ])('%s: feels the heat is %s', (name, dog, sensitive) => {
    expect(run(EASY, { dog: { ...ORDINARY, ...dog }, day: { walkMaxC: 28, dayMaxC: 28 } }).category === TODAY).toBe(sensitive);
  });
});

test('a page can add heat sensitivity to a dog, never switch it off', () => {
  const at29 = (ageYears, heatSensitive) => engine.calculateRecommendation({
    trail: { metrics: { distanceKm: 4 } }, dog: { ...ORDINARY, ageYears }, effectiveLimits: { heatSensitive },
    currentConditions: { status: 'known', walkMaxC: 29, dayMaxC: 29 } }).category === TODAY;
  expect(at29(13, false)).toBe(true);
  expect(at29(4, false)).toBe(false);
  expect(at29(4, true)).toBe(true);
});

describe('cold, by how cold the walk feels', () => {
  const HARDY = { ...ORDINARY, traits: { coldHardy: true } };
  const THIN = { ...ORDINARY, traits: { thinCoat: true } };
  test.each([
    [5, '0', '0', '0'], [1, '0', '0', '0'], [0, '0', '0', '10'], [-9, '0', '0', '10'],
    [-10, '0', '10', `25${NEVER}`], [-14, '0', '10', `25${NEVER}`], [-15, '10', `25${NEVER}`, 'out'], [-25, '10', `25${NEVER}`, 'out'],
  ])('%i °C', (feelsLikeMinC, hardy, most, sensitive) => {
    const day = { feelsLikeMinC, dayMaxC: 3 };
    expect([HARDY, ORDINARY, THIN].map(dog => outcome(dog, day))).toEqual([hardy, most, sensitive]);
  });

  const notes = (dog, feelsLikeMinC) => run(EASY, { dog, day: { feelsLikeMinC, dayMaxC: 5 } }).cautions
    .map(entry => entry.code).filter(code => code.startsWith('conditions.cold'));
  test('who gets which note', () => {
    expect(notes(THIN, 5)).toEqual(['conditions.cold.thin-coat']);
    expect(notes(ORDINARY, 5)).toEqual([]);
    expect(notes(ORDINARY, 0)).toEqual(['conditions.cold']);
    expect(notes(HARDY, 0)).toEqual([]);
    expect(notes(HARDY, -10)).toEqual(['conditions.cold']);
    expect(notes({ ...ORDINARY, conditions: ['joints'] }, 0)).toContain('conditions.cold.joints');
    expect(cost(EASY, { dog: { ...HARDY, conditions: ['joints'] }, day: { feelsLikeMinC: -5, dayMaxC: 1 } })).toBe(0);
  });

  test.each([
    ['under 5 kg', { weightKg: 4 }, true], ['a puppy', { ageYears: 0.5 }, true], ['11 years', { ageYears: 11 }, true],
    ['9 years', { ageYears: 9 }, false], ['underweight', { conditions: ['underweight'] }, true],
    ['a husky puppy', { ageYears: 0.5, traits: { coldHardy: true } }, true],
  ])('%s: feels the cold is %s', (name, dog, sensitive) => {
    expect(run(EASY, { dog: { ...ORDINARY, ...dog }, day: { feelsLikeMinC: -15, dayMaxC: -10 } }).category === TODAY).toBe(sensitive);
  });
});

describe('storms, and a day that is ruled out', () => {
  test('a storm on the walk rules out the day for every dog and keeps the usual match', () => {
    const usual = run(EASY, { dog: FIT });
    const result = run(EASY, { dog: FIT, day: { storm: true } });
    expect(result).toMatchObject({ category: TODAY, score: 5, usual: { score: usual.score, category: usual.category } });
    expect(result.hardStops[0].code).toBe('conditions.storm');
    expect(result.factors.reduce((sum, entry) => sum + entry.impact, 100)).toBe(5);
  });

  test('a storm later the same day says when to be back, and is never a strong option', () => {
    const result = run(EASY, { dog: FIT, day: { stormLaterFrom: '15:00', stormBackBy: '14:00' } });
    expect(result.category).toBe('possible-with-cautions');
    expect(result.usual).toBeUndefined();
    expect(result.cautions.find(entry => entry.code === 'conditions.storm.later').vars).toEqual({ from: '15:00', by: '14:00' });
  });

  const warned = (warning, date = '2026-07-15') => engine.calculateRecommendation({
    trail: { metrics: { distanceKm: 4 }, suitability: {} }, dog: ORDINARY,
    currentConditions: { status: 'known', heatRisk: 'low', dayMaxC: 15, date, warnings: [{ id: 'w', event: 'Thunderstorm', ...warning }] },
  }).category === TODAY;
  test('an official warning: orange and red thunderstorms only, on the walk day', () => {
    expect(warned({ severity: 'severe' })).toBe(true);
    expect(warned({ severity: 'extreme' })).toBe(true);
    expect(warned({ severity: 'moderate' })).toBe(false);
    expect(warned({ severity: 'severe', event: 'heavy persistent rain' })).toBe(false);
    const span = { severity: 'severe', effectiveAt: '2026-07-15T10:00:00Z', expiresAt: '2026-07-15T20:00:00Z' };
    expect(warned(span)).toBe(true);
    expect(warned(span, '2026-07-18')).toBe(false);
  });

  test('a warning counts with no forecast at all', () => {
    const result = engine.calculateRecommendation({ trail: {}, dog: ORDINARY,
      currentConditions: { status: 'not-provided', warnings: [{ id: 'w', event: 'Thunderstorm', severity: 'severe' }] } });
    expect(result.category).toBe(TODAY);
  });

  test('every page hands the engine the warnings of that walk only, forecast or not', () => {
    const shared = require('./scoring-conditions.js');
    globalThis.OrmaAreaWarnings = [{ id: 'w', event: 'Thunderstorm', severity: 'severe', trailIds: ['a'] }];
    try {
      expect(shared.forTrail({ id: 'a' })).toMatchObject({ status: 'not-provided', warnings: [{ id: 'w' }] });
      expect(shared.forTrail({ id: 'b' })).toBeUndefined();
      shared.declareForTrail('a', { status: 'known', dayMaxC: 12 });
      expect(shared.forTrail({ id: 'a' })).toMatchObject({ status: 'known', dayMaxC: 12, warnings: [{ id: 'w' }] });
    } finally { shared.reset(); delete globalThis.OrmaAreaWarnings; }
  });

  test('a list forecast reaches 150 km, and its storm 50', async () => {
    const times = [...Array(24).keys()].map(hour => `2026-07-15T${String(hour).padStart(2, '0')}:00`);
    const area = require('./homepage-conditions.js').create({ DoloPawsWeatherWindow: weather, fetch: async () => ({ ok: true, json: async () => ({
      elevation: 900, current: { time: times[8], temperature_2m: 14 },
      hourly: { time: times, temperature_2m: times.map(() => 14), weather_code: times.map(() => 95) } }) }) });
    expect(await area.load(46.5, 11.6)).toBe(true);
    expect(area.forTrail({ lat: 46.6, lng: 11.7 }).storm).toBe(true);
    const farther = area.forTrail({ lat: 46.5, lng: 12.6 });
    expect(farther.status).toBe('known');
    expect(farther.storm).toBeUndefined();
    expect(farther.stormLaterFrom).toBeUndefined();
    expect(area.forTrail({ lat: 44.1, lng: 7.6 })).toBeUndefined();
  });

  test('a list of ruled-out walks keeps the order of their usual match', () => {
    const read = file => require('fs').readFileSync(file, 'utf8');
    expect(read('script.js')).toContain('b.score - a.score || liUsualScore(b) - liUsualScore(a)');
    expect(read('app-saved.js')).toContain('b.score - a.score || b.usual - a.usual');
  });

  test('a visitor with no dog sees the list redrawn when the forecast lands', () => {
    expect(require('fs').readFileSync('script.js', 'utf8')).toMatch(/area-conditions-ready'[\s\S]{0,400}profile \|\| \(list && !list\.hidden\)/);
  });

  test('a walk that bans dogs stays not recommended, storm or not', () => {
    const banned = { ...EASY, dogAccess: { status: 'prohibited' } };
    expect(run(banned, { day: { storm: true } }).category).toBe('not-recommended');
  });

  test('the verdict and the usual match are said in one place', () => {
    const verdicts = require('./match-verdict.js');
    const result = run(EASY, { dog: FIT, day: { storm: true } });
    expect(verdicts.verdictFor(result).label).toBe('Not recommended today');
    expect(verdicts.usualLine(result)).toBe(`Usual match: ${result.usual.score}%, Strong option`);
    expect(verdicts.usualLine(run(EASY))).toBe('');
  });
});

describe('snow in the forecast and the season', () => {
  const possible = { highPoint: 1200, snow: { months: [12, 1, 2], likelihood: 'possible', highPoint: 1200 } };
  const december = (season, day) => run({ ...EASY, season }, { month: 12, day });
  const dry = { snowDepthCm: 0, elevationM: 1000 };

  test('a dry forecast replaces the flat season cost where snow was only possible', () => {
    expect(impact(run({ ...EASY, season: possible }, { month: 12 }), 'trail.season.outside')).toBe(-engine.SEASON_COST);
    expect(impact(december(possible, dry), 'trail.season.outside')).toBe(0);
    expect(impact(december(possible, { snowDepthCm: 12, elevationM: 1000 }), 'conditions.snow')).toBeLessThan(0);
  });

  test.each([
    ['a high walk where snow is likely', { ...possible, snow: { ...possible.snow, likelihood: 'likely' } }, dry],
    ['months the board gives', { ...possible, recommended: { months: [6, 7, 8] } }, dry],
    ['a ski run', { ...possible, winterUse: ['piste'] }, dry],
    ['a forecast point far below the walk', possible, { ...dry, elevationM: 400 }],
    ['a forecast with no snow depth', possible, { elevationM: 1000 }],
  ])('%s keeps the season cost', (name, season, day) => {
    expect(impact(december(season, day), 'trail.season.outside')).toBe(-engine.SEASON_COST);
  });
});

describe('reading the forecast', () => {
  const at = hour => `2026-07-15T${String(hour).padStart(2, '0')}:00`;
  const hours = [...Array(24).keys()];
  const read = ({ codes = {}, temps = () => 15, feels, extra = {} } = {}) => weather.currentConditions({
    currentTime: at(7), temperatureC: temps(7), durationHours: '2–3', hourlyTimes: hours.map(at), hourlyTemps: hours.map(temps),
    daily: { time: ['2026-07-15'], sunrise: [at(6)], sunset: [at(21)] },
    hourly: { time: hours.map(at), weather_code: hours.map(hour => codes[hour] || 1),
      ...(feels ? { apparent_temperature: hours.map(feels) } : {}) }, ...extra });

  // A 3-hour walk that starts at nine is over by noon.
  test.each([
    ['during the walk', { 6: 95, 7: 95, 8: 95, 10: 95, 13: 95, 16: 95, 19: 95 }, { storm: true }],
    ['more than an hour after a start moved to eight', { 7: 95, 13: 95, 15: 95, 18: 95 }, { storm: false, stormLaterFrom: '13:00' }],
    ['later the same day', { 15: 95, 16: 99 }, { storm: false, stormLaterFrom: '15:00', stormBackBy: '14:00' }],
    ['none', {}, { storm: false }],
  ])('a storm %s', (name, codes, expected) => {
    const found = read({ codes });
    expect(found).toMatchObject(expected);
    if (!expected.stormLaterFrom) expect(found.stormLaterFrom).toBeUndefined();
  });

  test('the start avoids a storm, and says so when no start can', () => {
    const plan = codes => weather.recommendation({ currentTime: at(5), durationHours: 3, dailyDates: ['2026-07-15'],
      sunrises: [at(6)], sunsets: [at(21)], hourlyTimes: hours.map(at), hourlyTemps: hours.map(() => 15), hourlyCodes: hours.map(hour => codes(hour) ? 95 : 1) });
    expect(plan(hour => hour === 10).startMinutes).toBe(11 * 60);
    const none = plan(() => true);
    expect(none.storm).toBe(true);
    expect(weather.markup(none)).toMatch(/Choose another day/);
  });

  test('heat and cold are those of the walk, at the walk’s height', () => {
    const temps = hour => hour < 14 ? 18 : 34;
    expect(read({ temps, feels: hour => hour - 20 })).toMatchObject({ walkMaxC: 18, dayMaxC: 34, feelsLikeMinC: -11 });
    expect(read({ temps, feels: hour => hour - 20, extra: { altitudeDeltaC: 6.5 } })).toMatchObject({ walkMaxC: 12, dayMaxC: 28, feelsLikeMinC: -17 });
    expect(weather.altitudeDelta({ elevationProfile: [{ elev: 1000 }, { elev: 2000 }] }, 1000)).toBe(6.5);
    expect(weather.altitudeDelta({}, 1000)).toBe(0);
    expect(weather.altitudeDelta({ elevationProfile: [{ elev: 2000 }] }, null)).toBe(0);
  });

  const hourly = {
    time: ['T06:00', 'T10:00', 'T15:00', 'T22:00'].map(hour => `2026-12-25${hour}`),
    weather_code: [95, 61, 71, 95], snowfall: [0, 0, 7, 0], snow_depth: [0.3, 0.1, 0.12, 0.3], wind_gusts_10m: [90, 40, 55, 90],
  };
  const winter = extra => weather.currentConditions({
    currentTime: '2026-12-25T09:00', temperatureC: 1, hourlyTimes: [], hourlyTemps: [], hourly, elevationM: 900, ...extra });

  test('snow, ice and wind count over the walking hours', () => {
    expect(winter()).toMatchObject({ storm: false, freezingRain: false, snowfallCm: 7, snowDepthCm: 12, gustKmh: 55, elevationM: 900 });
  });

  test('an area forecast does not lend its snow depth to every walk in it', () => {
    expect(winter({ snowIsLocal: false }).snowDepthCm).toBeUndefined();
  });

  test('a forecast without these fields says nothing about them', () => {
    const plain = winter({ hourly: { time: hourly.time } });
    ['storm', 'feelsLikeMinC', 'walkMaxC', 'snowDepthCm', 'gustKmh'].forEach(key => expect(plain[key]).toBeUndefined());
  });
});

test('the breeds with a heat or cold mark', () => {
  const vm = require('vm');
  const context = vm.createContext({});
  vm.runInContext(require('fs').readFileSync('breeds-data.js', 'utf8'), context);
  const traits = name => vm.runInContext(`breedTraits(${JSON.stringify(name)})`, context);
  ['Greyhound', 'English Springer Spaniel', 'Golden Retriever', 'Staffordshire Bull Terrier']
    .forEach(name => expect(traits(name).heatSensitive).toBe(true));
  expect(traits('Border Collie').heatSensitive).toBe(false);
  expect(traits('Siberian Husky').coldHardy).toBe(true);
  expect(traits('Greyhound').coldHardy).toBe(false);
});

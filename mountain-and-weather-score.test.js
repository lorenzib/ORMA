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
    ['a storm', { storm: true }], ['freezing rain', { freezingRain: true }], ['heavy rain', { rainMm: 15 }],
    ['rain', { rainMm: 5 }], ['snow', { snowDepthCm: 12 }], ['strong wind', { gustKmh: 75 }],
  ])('%s costs more on harder ground', (name, day) => {
    const extra = ground => cost(ground, { day }) - cost(ground, { day: {} });
    expect(extra(EASY)).toBeGreaterThan(0);
    expect(extra(MODERATE)).toBeGreaterThan(extra(EASY));
    expect(extra(DEMANDING)).toBeGreaterThan(extra(MODERATE));
  });

  test('never a strong option in a storm, even for a very fit dog on easy ground', () => {
    expect(run(EASY, { dog: FIT, day: { storm: true } }).category).not.toBe('strong-option');
  });

  test('all the weather together stays under its cap, and the sum adds up', () => {
    const result = run(EASY, { day: { storm: true, snowDepthCm: 60, gustKmh: 100, dayMaxC: -8 } });
    expect(100 - result.score).toBe(engine.WEATHER_CAP);
    expect(result.factors.reduce((sum, entry) => sum + entry.impact, 100)).toBe(result.score);
  });

  test('a day that stays below freezing costs a senior dog, a cold day above it does not', () => {
    const old = { ...ORDINARY, ageYears: 9 };
    expect(cost(EASY, { dog: old, day: { dayMaxC: -1 } })).toBeGreaterThan(0);
    expect(cost(EASY, { dog: old, day: { dayMaxC: 3 } })).toBe(0);
  });

  test('with no forecast the weather is not guessed', () => {
    expect(cost(EASY)).toBe(0);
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
  const hourly = {
    time: ['T06:00', 'T10:00', 'T15:00', 'T22:00'].map(hour => `2026-12-25${hour}`),
    weather_code: [95, 61, 71, 95], precipitation: [9, 5, 10, 9], snowfall: [0, 0, 7, 0],
    snow_depth: [0.3, 0.1, 0.12, 0.3], wind_gusts_10m: [90, 40, 55, 90],
  };
  const read = extra => weather.currentConditions({
    currentTime: '2026-12-25T09:00', temperatureC: 1, hourlyTimes: [], hourlyTemps: [], hourly, elevationM: 900, ...extra });

  test('only the walking hours count, and snowfall is not counted as rain', () => {
    expect(read()).toMatchObject({ storm: false, freezingRain: false, rainMm: 5, snowfallCm: 7, snowDepthCm: 12, gustKmh: 55, elevationM: 900 });
  });

  test('an area forecast does not lend its snow depth to every walk in it', () => {
    expect(read({ snowIsLocal: false }).snowDepthCm).toBeUndefined();
  });

  test('a forecast without these fields says nothing about them', () => {
    const plain = read({ hourly: { time: hourly.time } });
    ['storm', 'rainMm', 'snowDepthCm', 'gustKmh'].forEach(key => expect(plain[key]).toBeUndefined());
  });
});

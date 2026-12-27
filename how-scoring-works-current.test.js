// How scoring works says what can lower a match, in words. It never lists the
// points (owner, 25 Dec 2026). Before that it left out the season rule, which
// touched 3,609 walks that month, and listed nine deductions no live walk
// could trigger. These checks hold its words to what the engine does.
const fs = require('fs');
const engine = require('./scoring/recommendation-v1.js');
const adapters = require('./scoring/recommendation-adapters-v1.js');

const page = fs.readFileSync('how-scoring-works.html', 'utf8');
const [english, italian] = page.slice(page.indexOf('<div data-lang-block="en">'), page.indexOf('<footer'))
  .split('<div data-lang-block="it" hidden>');
const factors = block => [...block.match(/<ul class="sc-list sc-factors">([\s\S]*?)<\/ul>/)[1]
  .matchAll(/<li><b>([^<]*)<\/b><span>([^<]*)<\/span>/g)].map(match => ({ name: match[1], text: match[2] }));
const textOf = (block, name) => (factors(block).find(factor => factor.name === name) || {}).text;

const verified = Object.fromEntries(['route', 'water', 'heat', 'exposure', 'livestock', 'surfaceHazards', 'access']
  .map(key => [key, 'verified']));
const cost = ({ suitability = {}, metrics = {}, dog = {}, ...rest }) => 100 - engine.calculateRecommendation({
  trail: {
    metrics: { distanceKm: 4, ascentM: 100, descentM: 100, ...metrics },
    suitability: { terrainRank: 0, exposure: false, heatRisk: 'low', shadePercent: 70, surfaceHazards: [],
      dogAccess: { status: 'allowed' }, ...suitability },
    verification: { categories: verified },
  },
  dog: { fitness: 'high', ageYears: 4, weightKg: 20, ...dog },
  ...rest,
}).score;

test('no points on the page, in either language; temperatures below zero are not points', () => {
  [english, italian].forEach(block => {
    const words = block.replace(/<[^>]*>/g, ' ');
    expect(words).not.toMatch(/[−-]\s?\d+(?!\d| °C)/);
  });
});

test('both languages name the same number of things', () => {
  expect(factors(english).length).toBe(factors(italian).length);
});

describe('what the page says lowers a match does', () => {
  test('a month outside the best season', () => {
    expect(cost({ suitability: { season: { recommended: { months: [6, 7, 8] } } }, month: 12 })).toBeGreaterThan(0);
    expect(textOf(english, 'Season')).toBeTruthy();
    expect(textOf(italian, 'Stagione')).toBeTruthy();
  });

  test('route heat and shade, except on a cool day', () => {
    const hot = { heatRisk: 'high', shadePercent: 5 };
    expect(cost({ suitability: hot })).toBeGreaterThan(0);
    expect(cost({ suitability: hot, currentConditions: { status: 'known', heatRisk: 'low', dayMaxC: 12, date: '2026-10-10' } })).toBe(0);
    expect(textOf(english, 'Heat and shade')).toContain(`${engine.COOL_DAY_MAX_C} °C`);
    expect(textOf(italian, 'Caldo e ombra')).toContain(`${engine.COOL_DAY_MAX_C} °C`);
  });

  test('cautions and drops, more for an older dog', () => {
    [{ surfaceHazards: ['scree'] }, { exposure: true }].forEach(suitability => {
      const healthy = cost({ suitability });
      expect(healthy).toBeGreaterThan(0);
      expect(cost({ suitability, dog: { ageYears: 9 } })).toBeGreaterThan(healthy);
    });
    expect(textOf(english, 'Drops')).toContain('More for older dogs');
    expect(textOf(english, 'Route cautions')).toContain('More for older dogs');
  });

  test('descent starts to count at the figure the page gives', () => {
    const older = { ageYears: 9 };
    expect(cost({ dog: older, metrics: { descentM: 400 } })).toBe(0);
    expect(cost({ dog: older, metrics: { descentM: 500 } })).toBeGreaterThan(0);
    expect(textOf(english, 'Long descents')).toContain('400 m');
  });

  test('the chairlift exception is the engine’s weight', () => {
    expect(textOf(english, 'Never recommended')).toContain(`${engine.CHAIRLIFT_MAX_KG} kg`);
    expect(textOf(italian, 'Mai consigliato')).toContain(`${engine.CHAIRLIFT_MAX_KG} kg`);
  });
});

test('it says which answers do not count, while live records cannot use them', () => {
  const live = adapters.normalizeTrail({ id: 'x', distance: 5, elevation: 100, hours: '2–3' });
  ['livestockPresence', 'wildlifePresence', 'sightlines', 'roadProximity', 'crowding']
    .forEach(key => expect(live.suitability[key]).toBe('unknown'));
  expect(live.metrics.durationMinutes).toBeNull();
  expect(english).toContain('do not change the score yet');
  expect(italian).toContain('non cambiano ancora il punteggio');
});

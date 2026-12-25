// How scoring works lists what a walk can cost a dog. On 25 Dec 2026 it left
// out the season rule, which took 25 points off 3,609 walks that month, and
// listed nine deductions no live walk could trigger. These checks read the
// costs from the engine, so a changed rule fails here until the page says it.
const fs = require('fs');
const engine = require('./scoring/recommendation-v1.js');
const adapters = require('./scoring/recommendation-adapters-v1.js');

const page = fs.readFileSync('how-scoring-works.html', 'utf8');
const [english, italian] = page.split('<div data-lang-block="it" hidden>');
const costOf = (block, text) => {
  const row = [...block.matchAll(/<div class="sc-mathrow"><span>([\s\S]*?)<\/span><b>([^<]*)<\/b>/g)]
    .find(match => match[1].startsWith(text));
  return row ? row[2] : null;
};
const minus = points => `−${points}`;

const verified = Object.fromEntries(['route', 'water', 'heat', 'exposure', 'livestock', 'surfaceHazards', 'access']
  .map(key => [key, 'verified']));
const score = ({ suitability = {}, metrics = {}, dog = {}, ...rest }) => engine.calculateRecommendation({
  trail: {
    metrics: { distanceKm: 4, ascentM: 100, descentM: 100, ...metrics },
    suitability: { terrainRank: 0, exposure: false, heatRisk: 'low', shadePercent: 70, surfaceHazards: [],
      dogAccess: { status: 'allowed' }, ...suitability },
    verification: { categories: verified },
  },
  dog: { fitness: 'high', ageYears: 4, weightKg: 20, ...dog },
  ...rest,
}).score;
const cost = input => 100 - score(input);

describe('the scoring page gives the costs the engine charges', () => {
  test('a month outside the best season', () => {
    const points = cost({ suitability: { season: { recommended: { months: [6, 7, 8] } } }, month: 12 });
    expect(points).toBeGreaterThan(0);
    expect(costOf(english, 'A month outside')).toBe(minus(points));
    expect(costOf(italian, 'Un mese fuori')).toBe(minus(points));
  });

  test('a cool day charges nothing for route heat or shade', () => {
    expect(engine.COOL_DAY_MAX_C).toBe(22);
    const hot = { heatRisk: 'high', shadePercent: 5 };
    expect(cost({ suitability: hot })).toBeGreaterThan(0);
    expect(cost({ suitability: hot, currentConditions: { status: 'known', heatRisk: 'low', dayMaxC: 12, date: '2026-10-10' } })).toBe(0);
    expect(costOf(english, `Heat and shade on a day forecast to stay under ${engine.COOL_DAY_MAX_C} °C`)).toMatch(/^no cost/);
    expect(costOf(italian, `Caldo e ombra in una giornata prevista sempre sotto i ${engine.COOL_DAY_MAX_C} °C`)).toMatch(/^nessun costo/);
  });

  test('route cautions, for a healthy dog and for an older one', () => {
    const many = Array(9).fill('scree');
    const healthy = [cost({ suitability: { surfaceHazards: ['scree'] } }), cost({ suitability: { surfaceHazards: many } })];
    const older = [cost({ dog: { ageYears: 9 }, suitability: { surfaceHazards: ['scree'] } }),
      cost({ dog: { ageYears: 9 }, suitability: { surfaceHazards: many } })];
    expect(costOf(english, 'Each recorded route caution')).toBe(`${minus(healthy[0])}, up to ${minus(healthy[1])}`);
    expect(costOf(english, 'The same cautions')).toBe(`${minus(older[0])}, up to ${minus(older[1])}`);
    expect(costOf(italian, 'Ogni avvertenza')).toBe(`${minus(healthy[0])}, fino a ${minus(healthy[1])}`);
    expect(costOf(italian, 'Le stesse avvertenze')).toBe(`${minus(older[0])}, fino a ${minus(older[1])}`);
  });

  test('an exposed route', () => {
    const range = [cost({ suitability: { exposure: true } }), cost({ dog: { ageYears: 9 }, suitability: { exposure: true } })];
    expect(costOf(english, 'A route recorded as exposed')).toBe(`${minus(range[0])} or ${minus(range[1])}`);
    expect(costOf(italian, 'Un percorso registrato come esposto')).toBe(`${minus(range[0])} o ${minus(range[1])}`);
  });
});

describe('it does not promise deductions no live walk can trigger', () => {
  test('behaviour answers are still not read from a live record', () => {
    const live = adapters.normalizeTrail({ id: 'x', distance: 5, elevation: 100, hours: '2–3' });
    ['livestockPresence', 'wildlifePresence', 'sightlines', 'roadProximity', 'crowding']
      .forEach(key => expect(live.suitability[key]).toBe('unknown'));
    expect(live.metrics.durationMinutes).toBeNull();
    expect(english).toContain('do not change the score yet');
    expect(italian).toContain('non cambiano ancora il punteggio');
    expect(costOf(english, 'Grazing livestock')).toBeNull();
    expect(costOf(italian, 'Bestiame al pascolo')).toBeNull();
  });
});

test('both languages list the same number of rules', () => {
  const rows = block => (block.match(/class="sc-mathrow"/g) || []).length;
  expect(rows(english)).toBe(rows(italian));
});

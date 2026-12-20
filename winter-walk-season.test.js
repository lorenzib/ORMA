const fs = require('fs');
const path = require('path');
const words = require('./trail-season-words.js');
const { applyTrailSeasons, validateSeason, carryOwnerCalls } = require('./scripts/trail-seasons');
const { loadProductionTrails } = require('./scripts/load-production-trails');

// A winter walk is the board's winter tour of a path, with its own record
// (id winter-...). It is offered from November to April only: outside those
// months it is out of season and off the lists, like a high-mountain walk.
describe('winter walks are offered only in winter', () => {
  const source = { label: 'Outdooractive', url: 'https://example.com', accessedAt: '2026-11-07' };
  const allYear = { winterWalk: true, highPoint: 1070, recommended: { months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], source } };
  const shortWinter = { winterWalk: true, highPoint: 1320, recommended: { months: [1, 2, 11, 12], source } };

  test('the loader marks a winter- record as a winter walk, and no other', () => {
    const artifact = { trails: { 'winter-a': { highPoint: 1000 }, 'summer-b': { highPoint: 1000 } } };
    const [winter, summer] = applyTrailSeasons([{ id: 'winter-a' }, { id: 'summer-b' }], artifact);
    expect(winter.season.winterWalk).toBe(true);
    expect(summer.season.winterWalk).toBeUndefined();
  });

  test('best months are the board months that fall in November to April', () => {
    expect(words.bestMonths(allYear)).toEqual([1, 2, 3, 4, 11, 12]);
    expect(words.bestMonths(shortWinter)).toEqual([1, 2, 11, 12]);
    expect(words.bestTime(allYear)).toBe('Best time: November to April');
  });

  test('hidden out of winter and in the board’s off months, shown in winter', () => {
    expect(words.hiddenThisMonth(allYear, 7)).toBe(true);
    expect(words.hiddenThisMonth(allYear, 1)).toBe(false);
    expect(words.hiddenThisMonth(shortWinter, 3)).toBe(true);
    expect(words.hiddenThisMonth(shortWinter, 12)).toBe(false);
  });

  test('the month strip and this month’s sentence agree with the tag', () => {
    const shown = words.describe(allYear);
    expect(shown.strip.filter(m => m.state === 'good').map(m => m.month)).toEqual([1, 2, 3, 4, 11, 12]);
    expect(shown.line).toBe('A winter walk, recommended from November to April.');
    expect(words.nowNote(allYear, 7)).toBe('July is outside winter, and this is the winter walk.');
    expect(words.nowNote(allYear, 1)).toBe('January is in this walk’s season.');
  });

  test('the live winter walks: winter-only ones sit out the summer, year-round ones do not', () => {
    const entries = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'trail-seasons.json'), 'utf8')).trails;
    const trails = loadProductionTrails(__dirname).filter(trail => trail.id.startsWith('winter-'));
    expect(trails.map(trail => trail.id).sort()).toEqual([
      'winter-carezza-baita-haeusler-sam',
      'winter-carezza-passeggiata-elisabetta',
      'winter-fischbachau-tregleralm',
      'winter-kreuth-schwarzentenn',
      'winter-maranza-valle-altafossa',
      'winter-neukirchen-rechtegg-steineralm',
      'winter-neukirchen-siggen-hopffeldboden',
      'winter-pozza-canto-acqua',
      'winter-sautens-forchetrunde-411',
      'winter-steinegg-osservatorio',
      'winter-voels-voelser-weiher',
      'winter-wipptal-waldraster-joechl',
    ]);
    trails.forEach(trail => {
      const entry = entries[trail.id];
      expect(Boolean(entry.yearRound) !== Boolean(entry.winterOnly)).toBe(true);
      if (entry.yearRound) {
        expect(trail.season.winterWalk).toBeUndefined();
        [1, 7, 12].forEach(month => {
          expect(words.outOfSeason(trail.season, month)).toBe(false);
          expect(words.hiddenThisMonth(trail.season, month)).toBe(false);
        });
      } else {
        expect(trail.season.winterWalk).toBe(true);
        expect(words.hiddenThisMonth(trail.season, 7)).toBe(true);
        expect(words.hiddenThisMonth(trail.season, 12)).toBe(false);
      }
    });
  });

  test('the match score drops a winter walk in summer, by the same rule', () => {
    const engine = require('./scoring/recommendation-v1');
    const score = month => engine.calculateRecommendation({
      dog: { size: 'medium', age: 'adult', fitness: 'moderate' },
      month,
      trail: {
        metrics: { distanceKm: 5, ascentM: 200, descentM: 200 },
        suitability: { terrainRank: 0, exposure: false, heatRisk: 'low', dogAccess: { status: 'allowed' }, lift: { type: 'none', dependency: 'none' }, season: allYear },
        verification: { tier: 'route-audited', categories: {} },
      },
    });
    expect(score(7).cautions.find(c => c.code === 'trail.season.outside').impact).toBe(-25);
    expect(score(1).positiveReasons.map(c => c.code)).toContain('trail.season.inside');
  });
});

// Owner, 4 December 2026: a winter walk whose line also works without snow is
// year-round, with the summer months of the place beside the winter board's.
describe('winter walks that work without snow are year-round', () => {
  const winterSource = { label: 'Winter board page', url: 'https://example.com/winter', accessedAt: '2026-12-04' };
  const summerSource = { label: 'Summer board page', url: 'https://example.com/summer', accessedAt: '2026-12-04' };
  const entry = {
    highPoint: 1300,
    recommended: { months: [1, 2, 3, 4, 11, 12], source: winterSource, summer: { months: [4, 5, 6, 7, 8, 9, 10], source: summerSource } },
    yearRound: { decided: '2026-12-04', why: 'OSM paths and tracks throughout, no ski run, open in summer' },
  };

  test('the loader joins the winter and summer months and drops the winter-only flag', () => {
    const [walk] = applyTrailSeasons([{ id: 'winter-a' }], { trails: { 'winter-a': entry } });
    expect(walk.season.winterWalk).toBeUndefined();
    expect(walk.season.recommended.months).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(walk.season.recommended.winter).toEqual([1, 2, 3, 4, 11, 12]);
    expect(words.bestTime(walk.season)).toBe('Good all year');
    expect(words.outOfSeasonTag(walk.season, 7)).toBe('');
  });

  test('"When to go" names both boards, each sentence with its own source', () => {
    const [walk] = applyTrailSeasons([{ id: 'winter-a' }], { trails: { 'winter-a': entry } });
    const shown = words.describe(walk.season);
    expect(shown.line).toBe('A winter walk from November to April that also works without snow. The board’s summer walk here is recommended from April to October.');
    expect(shown.sources.map(source => source.url)).toEqual([winterSource.url, summerSource.url]);
    expect(shown.strip.every(m => m.state === 'good')).toBe(true);
    const links = words.quietLinks(shown.line, shown.sources);
    expect(links.map(part => part.url)).toEqual([winterSource.url, summerSource.url]);
  });

  test('a call needs a date and a reason, and summer months need the year-round call', () => {
    expect(() => validateSeason('x', { ...entry, yearRound: { decided: '2026-12-04' } })).toThrow(/reason/);
    expect(() => validateSeason('x', { ...entry, yearRound: undefined })).toThrow(/year-round call/);
    expect(() => validateSeason('x', { ...entry, winterOnly: entry.yearRound })).toThrow(/both/);
    expect(() => validateSeason('x', { highPoint: 1300, recommended: { months: [1, 2, 11, 12], source: winterSource }, winterOnly: { decided: '2026-12-04', why: 'Meadow-only stretch' } })).not.toThrow();
  });

  test('a rebuild from the winter board page keeps the calls', () => {
    const fresh = { highPoint: 1300, recommended: { months: [1, 2, 3, 4, 11, 12], source: winterSource } };
    const carried = carryOwnerCalls(entry, fresh);
    expect(carried.recommended.summer).toEqual(entry.recommended.summer);
    expect(carried.yearRound).toEqual(entry.yearRound);
    expect(carryOwnerCalls({ winterOnly: { decided: '2026-12-04', why: 'Frozen lake' } }, { highPoint: 1 }).winterOnly.why).toBe('Frozen lake');
  });
});

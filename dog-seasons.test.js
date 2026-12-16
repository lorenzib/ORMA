const fs = require('fs');
const path = require('path');
const { applyDogSeasons } = require('./scripts/dog-seasons');
const words = require('./trail-season-words');

const config = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'dog-seasons.json'), 'utf8'));
const walk = (fields) => ({
  id: 'x', region: 'dolomites', province: 'alto-adige', valley: 'Val Gardena',
  elevationProfile: [{ km: 0, elev: 1100 }, { km: 2, elev: 1300 }], desc: 'A walk through the woods.', ...fields,
});
const kinds = (trail) => ((applyDogSeasons([trail], config)[0].season || {}).dogSeasons || []).map((risk) => risk.kind);

describe('which walks a dog season reaches', () => {
  test('caterpillars: Trentino or Vinschgau, below 1,400 m', () => {
    expect(kinds(walk({ province: 'trentino' }))).toContain('caterpillars');
    expect(kinds(walk({ valley: 'Val Venosta – Vinschgau' }))).toContain('caterpillars');
    expect(kinds(walk({}))).not.toContain('caterpillars');
    expect(kinds(walk({ province: 'trentino', elevationProfile: [{ km: 0, elev: 1500 }] }))).not.toContain('caterpillars');
  });

  test('ticks: any Dolomites walk below 1,200 m, none elsewhere', () => {
    expect(kinds(walk({}))).toContain('ticks');
    expect(kinds(walk({ elevationProfile: [{ km: 0, elev: 1250 }] }))).not.toContain('ticks');
    expect(kinds(walk({ elevationProfile: [] }))).not.toContain('ticks');
    expect(kinds(walk({ region: 'savoy' }))).toEqual([]);
  });

  test('cows: a walk whose own text names cattle or pastures', () => {
    expect(kinds(walk({ tips: 'Give the grazing cattle a wide berth.' }))).toContain('cows');
    expect(kinds(walk({}))).not.toContain('cows');
  });

  test('heat: a walk rated high for heat that goes down to 1,000 m or lower', () => {
    const low = [{ km: 0, elev: 400 }, { km: 3, elev: 700 }];
    expect(kinds(walk({ heatRisk: 'high', elevationProfile: low }))).toContain('heat');
    expect(kinds(walk({ heatRisk: 'moderate', elevationProfile: low }))).not.toContain('heat');
    expect(kinds(walk({ heatRisk: 'high', elevationProfile: [{ km: 0, elev: 1100 }] }))).not.toContain('heat');
  });

  test('salt: a walk whose surface is tarmac, streets or village lanes, not a gravel forest road', () => {
    expect(kinds(walk({ terrainType: 'Village lanes, farm tracks and field paths' }))).toContain('salt');
    expect(kinds(walk({ terrainType: 'Asphalt lanes with a short earth path' }))).toContain('salt');
    expect(kinds(walk({ terrainType: 'Sparsely mapped: paved (82%), unpaved (18%), from OSM surface data' }))).toContain('salt');
    expect(kinds(walk({ terrainType: 'Gravel forest roads and forest paths' }))).not.toContain('salt');
    expect(kinds(walk({ terrainType: 'unpaved (99%), paved (1%), from OSM surface data' }))).not.toContain('salt');
    expect(kinds(walk({ terrainType: 'Forest paths', desc: 'Starts from the village streets.' }))).not.toContain('salt');
  });

  test('carries the months and the sources, and keeps the rest of the season', () => {
    const [trail] = applyDogSeasons([walk({ province: 'trentino', season: { highPoint: 1300 } })], config);
    expect(trail.season.highPoint).toBe(1300);
    const caterpillars = trail.season.dogSeasons.find((risk) => risk.kind === 'caterpillars');
    expect(caterpillars.months).toEqual([3, 4]);
    expect(caterpillars.sources[0].url).toMatch(/^https:\/\//);
  });

  test('refuses a risk without a source', () => {
    const bad = { risks: { ticks: { ...config.risks.ticks, sources: [] } } };
    expect(() => applyDogSeasons([walk({})], bad)).toThrow(/no source/);
  });
});

describe('the words', () => {
  const season = applyDogSeasons([walk({ province: 'trentino', tips: 'Cows graze here.' })], config)[0].season;

  test('a tag only in its months', () => {
    expect(words.dogSeasonsNow(season, 3).map((risk) => risk.label)).toEqual(['Caterpillar season', 'Tick season']);
    expect(words.dogSeasonsNow(season, 7).map((risk) => risk.label)).toEqual(['Cows on the pastures']);
    expect(words.dogSeasonsNow(season, 11)).toEqual([]);
  });

  test('a line under When to go, with its months and where they come from', () => {
    const lines = words.describe(season).dogSeasons;
    expect(lines.map((risk) => risk.line)[1]).toBe('March to June: ticks in the woods below about 1200 m, most of all from late May to mid-June. Check your dog after the walk.');
    expect(lines[2].line).toMatch(/^June to September: cows/);
    expect(lines[0].sources.map((source) => source.label)).toEqual(['Province of Trento, forestry service']);
  });
});

describe('heat and salt words', () => {
  test('salt runs across New Year, as one span', () => {
    const line = words.describe({ dogSeasons: [{ kind: 'salt', months: [12, 1, 2], sources: [] }] }).dogSeasons[0].line;
    expect(line).toMatch(/^December to February: the roads and lanes/);
  });

  test('tags only in their months', () => {
    const season = { dogSeasons: [{ kind: 'heat', months: [6, 7, 8] }, { kind: 'salt', months: [12, 1, 2] }] };
    expect(words.dogSeasonsNow(season, 7).map((tag) => tag.label)).toEqual(['Hot months']);
    expect(words.dogSeasonsNow(season, 1).map((tag) => tag.label)).toEqual(['Salted roads']);
    expect(words.dogSeasonsNow(season, 4)).toEqual([]);
  });
});

describe('the pages', () => {
  test('a trail page carries the tags hidden until their month, and the lines', () => {
    const html = require('./test-support/trail-summary-page')('fenn-promenade');
    expect(html).toContain('<span class="dp-badge sp-tag sp-tag--dog" data-season-out="001111000000" hidden><span>Tick season</span></span>');
    expect(html).toContain("document.querySelectorAll('.sp-tag[data-season-out]')");
    expect(html).toContain('<h3 class="sp-season-dog">For your dog</h3>');
    const it = require('./test-support/trail-summary-page')('fenn-promenade', 'it');
    expect(it).toContain('<span>Stagione delle zecche</span>');
    expect(it).toContain('Da marzo a giugno: zecche nei boschi');
  });

  // The Trails page (browse-trails.html) was retired on 11 Dec 2026; its card tag check was removed.
  test('the trail page lists this month\'s risks in the Overview dog list', () => {
    const blueprint = fs.readFileSync(path.join(__dirname, 'trail-blueprint.js'), 'utf8');
    // Rows, not tags under the title (owner, 15 Dec 2026).
    expect(blueprint).not.toContain('trail-season-tag--dog');
    expect(blueprint).toContain('seasonWords.dogSeasonsNow(t.season, month)');
  });
});

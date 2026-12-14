const search = require('./trail-search');
const filters = require('./discovery-filters');

// Walks written the way the catalogue writes them: names in English, German or
// Italian, places with both names where the source gives them.
const WALKS = [
  { id: 'braies-lake', name: 'Lago di Braies Seeweg circuit', area: 'Prags Valley', valley: 'Alta Pusteria – Tre Cime', region: 'dolomites' },
  { id: 'rossalm', name: 'Pragser Wildsee – Rossalm', area: 'Pragser Wildsee – Rossalm, Prags', valley: 'Alta Pusteria – Tre Cime', region: 'dolomites' },
  { id: 'schmieden', name: 'Rundweg Schmieden', area: 'Braies / Prags', valley: 'Alta Pusteria – Tre Cime', region: 'dolomites' },
  { id: 'fie', name: 'Fiè to Siusi by the Laghetto di Fiè', area: 'Völs am Schlern', valley: 'Conca di Bolzano', region: 'dolomites' },
  { id: 'cavalese', name: 'Panoramarundweg', area: 'Cavalese', valley: 'Val di Fiemme – Latemar', region: 'dolomites' },
  { id: 'karer', name: 'Mittlerer Rundweg am Karer See', area: 'Welschnofen / Nova Levante (Karersee)', valley: 'Val di Fiemme – Latemar', region: 'dolomites' },
  { id: 'meadows', name: 'Alpe di Siusi Meadow Loop', area: 'Alpe di Siusi / Seiser Alm', valley: 'Alpe di Siusi – Sciliar', region: 'dolomites' },
  { id: 'ortisei', name: 'Ortisei valley promenade', area: 'Ortisei', valley: 'Val Gardena', region: 'dolomites' },
  { id: 'hut', name: 'Schluderbach – Dürrensteinhütte', area: 'Carbonin / Schluderbach – Dürrensteinhütte, Toblach and Prags', valley: 'Alta Pusteria – Tre Cime', region: 'dolomites' },
];

function found(query, list = WALKS){
  return search.rank(list.filter(walk => search.matches(walk, query, { trails: list })), query, null, { trails: list })
    .map(walk => walk.id);
}

beforeEach(() => search.forget());

describe('the shared trail search', () => {
  test('accents, case and apostrophes do not matter', () => {
    expect(search.fold('Völs am Schlern')).toBe('vols am schlern');
    expect(search.fold('Fiè')).toBe('fie');
    expect(search.fold('dell’Alpe')).toBe(search.fold("dell'Alpe"));
    expect(found('vols')).toContain('fie');
    expect(found('FIÈ')).toContain('fie');
  });

  test('every word counts, in any order', () => {
    expect(found('braies lago')).toEqual(expect.arrayContaining(['braies-lake']));
    expect(found('rundweg karer')).toEqual(['karer']);
    expect(found('braies nowhere')).toEqual([]);
  });

  test('a place finds its walks in German, Italian and English', () => {
    const braies = found('Braies');
    expect(braies).toEqual(expect.arrayContaining(['braies-lake', 'rossalm', 'schmieden', 'hut']));
    expect(found('Prags')).toEqual(expect.arrayContaining(['braies-lake', 'rossalm', 'schmieden']));
    expect(found('Lago di Braies')).toEqual(expect.arrayContaining(['braies-lake', 'rossalm']));
    expect(found('Seiser Alm')).toContain('meadows');
    expect(found('Grödental')).toContain('ortisei');
    expect(found('Carezza')).toContain('karer');
    expect(found('Völs')).toEqual(found('Fiè').filter(id => found('Völs').includes(id)));
  });

  test('pairs the walks write themselves count too', () => {
    expect(search.pairsWritten('Carbonin / Schluderbach – Dürrensteinhütte, Toblach and Prags'))
      .toEqual([['carbonin', 'schluderbach']]);
    expect(found('Carbonin')).toContain('hut');
  });

  test('a walk whose name matches comes before one only in the place', () => {
    const braies = found('Braies');
    expect(braies.indexOf('braies-lake')).toBeLessThan(braies.indexOf('schmieden'));
    expect(found('Lago di Braies')[0]).toBe('braies-lake');
    // A whole word beats the start of a longer one: Fiè before Fiemme.
    expect(found('fie')[0]).toBe('fie');
  });

  test('half-typed words and words inside German compounds are found', () => {
    expect(found('brai')).toContain('braies-lake');
    expect(found('hutte')).toContain('hut');
    // Under four letters only the start of a word counts.
    expect(found('alm')).not.toContain('cavalese');
  });

  test('walks that match alike keep the order they came in', () => {
    const list = [WALKS[2], WALKS[0], WALKS[1]];
    expect(search.rank(list, '')).toEqual(list);
    expect(search.rank(list, 'braies', null, { trails: WALKS }).map(walk => walk.id)).toEqual(['braies-lake', 'rossalm', 'schmieden']);
  });

  test('the Italian name finds a walk once it has loaded', () => {
    global.ORMA_TRAIL_NAMES_IT = { meadows: 'Anello dei prati dell’Alpe di Siusi' };
    search.forget();
    try {
      expect(found("anello dei prati dell'alpe")).toEqual(['meadows']);
    } finally {
      delete global.ORMA_TRAIL_NAMES_IT;
      search.forget();
    }
  });
});

describe('the discovery filter uses it', () => {
  test('search state matches the same walks', () => {
    const hits = WALKS.filter(walk => filters.searchMatches(walk, 'Seiser Alm')).map(walk => walk.id);
    expect(hits).toEqual(['meadows']);
  });

  test('says which walks a search finds that are hidden for the season', () => {
    const skiRun = { ...WALKS[6], id: 'ski', season: { highPoint: 2100, recommended: { months: [6, 7, 8, 9] } } };
    expect(require('./trail-season-words').hiddenThisMonth(skiRun.season, 11)).toBe(true);
    expect(filters.hiddenOutOfSeason([skiRun], { search: 'Seiser Alm' }, { month: 11 })).toEqual([skiRun]);
    expect(filters.hiddenOutOfSeason([skiRun], { search: 'Seiser Alm' }, { month: 7 })).toEqual([]);
    expect(filters.hiddenOutOfSeason([skiRun], { search: '' }, { month: 11 })).toEqual([]);
  });
});

describe('did you mean', () => {
  test('a misspelt place gets the spelling the walks use', () => {
    expect(search.didYouMean('brais', WALKS)).toBe('Braies');
    expect(search.didYouMean('baries', WALKS)).toBe('Braies');
    expect(search.didYouMean('Lago di Brais', WALKS)).toBe('Lago di Braies');
    expect(search.didYouMean('seisser alm', WALKS)).toBe('Seiser Alm');
    expect(search.didYouMean('carreza', WALKS)).toBe('Carezza');
  });

  test('says nothing when the search already finds a walk or nothing is close', () => {
    expect(search.didYouMean('braies', WALKS)).toBe('');
    expect(search.didYouMean('zzzzzz', WALKS)).toBe('');
    expect(search.didYouMean('', WALKS)).toBe('');
    // Three letters are too easy to turn into something else.
    expect(search.didYouMean('xyz', WALKS)).toBe('');
  });
});

describe('a town finds the walks near it', () => {
  const ALASSIO = { name: 'Alassio', names: ['Alassio'], lat: 44.0047, lng: 8.1718 };
  const BOLZANO = { name: 'Bolzano - Bozen', names: ['Bolzano - Bozen', 'Bolzano', 'Bozen'], lat: 46.4983, lng: 11.3548 };
  const LIGURIA = [
    { id: 'nava', name: 'Colle di Nava to Passo di Prale', area: 'Colle di Nava', valley: 'Alta Via – Valle Arroscia', startPoint: { lat: 44.0985, lng: 7.8723 } },
    { id: 'varigotti', name: 'Balcone sul Mare above Varigotti', area: 'Varigotti', valley: 'Finalese', startPoint: { lat: 44.1810, lng: 8.3960 } },
    { id: 'beigua', name: 'Piampaludo to Monte Rama', area: 'Piampaludo', valley: 'Beigua', path: [[44.4370, 8.5690], [44.44, 8.57]] },
    { id: 'alassio-walk', name: 'Alassio coast path', area: 'Alassio', valley: 'Riviera', startPoint: { lat: 44.20, lng: 8.30 } },
  ];

  beforeEach(() => search.setTowns([BOLZANO, ALASSIO]));
  afterAll(() => search.setTowns([]));

  test('"alassio" lists the walks within reach, a walk that names it first, then nearest first', () => {
    expect(found('alassio', LIGURIA)).toEqual(['alassio-walk', 'nava', 'varigotti']);
    expect(search.townDistance(LIGURIA[0], 'Alassio')).toBe(26);
    expect(search.townDistance(LIGURIA[2], 'Alassio')).toBeNull();
  });

  test('any of a town\'s names finds it, accents and case aside, and is shown as typed', () => {
    expect(search.townFor('bozen').name).toBe('Bolzano - Bozen');
    expect(search.townName('BOZEN')).toBe('Bozen');
    // A town name is guessed from five letters on, not before.
    expect(search.townFor('alas')).toBe(null);
    expect(search.townFor('alass').name).toBe('Alassio');
  });

  test('a walk found by its own words still outranks one found only by the town', () => {
    const near = search.relevance(LIGURIA[0], 'alassio');
    expect(near).toBeGreaterThan(0);
    expect(near).toBeLessThan(1);
    expect(search.relevance(LIGURIA[3], 'alassio')).toBeGreaterThanOrEqual(2);
    expect(search.matches(LIGURIA[0], 'alassio', { townless: true })).toBe(false);
  });

  test('a misspelt town gets a "did you mean"', () => {
    expect(search.didYouMean('alasio', LIGURIA.slice(0, 2))).toBe('Alassio');
  });
});

// One Explore screen (owner, 11 Dec 2026): the Trails page is retired, so these
// are the rules of the list on the homepage (script.js), the only list.
describe('the trail list and towns', () => {
  const list = require('fs').readFileSync(require('path').join(__dirname, 'script.js'), 'utf8');

  test('a card found by a town says how far it is from it', () => {
    expect(list).toContain("tx('{km} km from {town}', { km, town:finder.townName(text) })");
    expect(list).toContain('const fromTown = liFromTownText(t, liQuery);');
    expect(list).toContain('${fromTown ? `<strong>${liEscapeHtml(fromTown)}</strong>');
  });

  test('a search already in the address fetches the towns on arrival', () => {
    // The top bar on every page sends ?search= here, and the list reads it
    // (liReadAddressState). The towns must be fetched then, not on the first
    // key: the only fetch today is inside the suggestions box.
    const start = list.indexOf('function renderLiSearchSuggestions(');
    let depth = 0, end = -1;
    for(let i = list.indexOf('{', start); i < list.length; i++){
      if(list[i] === '{') depth++;
      else if(list[i] === '}' && --depth === 0){ end = i + 1; break; }
    }
    expect(start).toBeGreaterThan(-1);
    const outsideSuggestions = list.slice(0, start) + list.slice(end);
    expect(outsideSuggestions).toMatch(/ensureTowns\(/);
  });
});

describe('a village finds the walks near it too', () => {
  const WALKS_NEAR = [
    { id: 'a', name: 'Lago di Braies Seeweg circuit', area: 'Prags', valley: 'Alta Pusteria', startPoint: { lat: 46.694, lng: 12.085 } },
    { id: 'b', name: 'Pragser Wildsee – Rossalm', area: 'Prags', valley: 'Alta Pusteria', startPoint: { lat: 46.695, lng: 12.086 } },
    { id: 'c', name: 'Rundweg Schmieden', area: 'Braies / Prags', valley: 'Alta Pusteria', startPoint: { lat: 46.72, lng: 12.12 } },
    { id: 'd', name: 'Toblacher See loop', area: 'Toblach', valley: 'Alta Pusteria', startPoint: { lat: 46.70, lng: 12.22 } },
    { id: 'e', name: 'Colle di Nava to Passo di Prale', area: 'Colle di Nava', valley: 'Alta Via', startPoint: { lat: 44.0985, lng: 7.8723 } },
  ];
  beforeEach(() => search.setTowns([], [
    ['Braies', ['Prags'], 46.72, 12.13],
    ['Pornassio', 0, 44.07, 7.87],
    ['San Martino', 0, 46.70, 12.20],
    ['San Martino', 0, 44.10, 7.90],
  ]));
  afterAll(() => search.setTowns([]));

  test('a village with no walk of its own lists the walks near it', () => {
    expect(found('pornassio', WALKS_NEAR)).toEqual(['e']);
    expect(search.townDistance(WALKS_NEAR[4], 'Pornassio')).toBe(3);
  });

  test('a place the walks already name stays those walks', () => {
    // Three walks name Braies or Prags, so the village does not bring in
    // Toblach as well.
    expect(found('braies', WALKS_NEAR).sort()).toEqual(['a', 'b', 'c']);
  });

  test('villages sharing a name find the walks near any of them', () => {
    expect(found('san martino', WALKS_NEAR).sort()).toEqual(['a', 'b', 'c', 'd', 'e']);
  });

  test('a village is matched by its whole name only, and never turns a typo into it', () => {
    expect(search.townFor('porna')).toBe(null);
    expect(search.didYouMean('pornasio', WALKS_NEAR)).toBe('');
  });
});

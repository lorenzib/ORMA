const fs = require('fs');
const path = require('path');
const chips = require('./seasonal-chips');
const discoveryState = require('./discovery-state');
const discoveryFilters = require('./discovery-filters');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const day = iso => new Date(iso + 'T12:00:00');
const labels = (iso, trails) => chips.chipsFor(day(iso), trails).chips.map(chip => chip.text);

// A low walk in season all year, and a high one that is shut from November.
const low = { id:'low', name:'Algunder Waalweg', desc:'A level path under the vine pergolas by the lake.', tips:[],
  season:{ highPoint:540, recommended:{ months:[1,2,3,4,5,6,7,8,9,10,11,12] } } };
const high = { id:'high', name:'Seceda Ridge', desc:'Larch woods, then open ridge.', tips:[],
  season:{ highPoint:2426, recommended:{ months:[6,7,8,9,10] } } };

describe('the homepage chips follow the season', () => {
  test('each month names its season', () => {
    expect(chips.chipsFor(day('2026-11-28')).label).toBe('This autumn');
    expect(chips.chipsFor(day('2026-12-15')).label).toBe('This winter');
    expect(chips.chipsFor(day('2027-04-10')).label).toBe('This spring');
    expect(chips.chipsFor(day('2027-07-10')).label).toBe('This summer');
  });

  test('autumn: larches only until mid-November, below the snow only in November', () => {
    expect(labels('2026-10-20')).toEqual(['Golden larches', 'Chestnuts & vineyards', 'Quiet lakes']);
    expect(labels('2026-11-10')).toEqual(['Golden larches', 'Chestnuts & vineyards', 'Below the snow', 'Quiet lakes']);
    expect(labels('2026-11-28')).toEqual(['Chestnuts & vineyards', 'Below the snow', 'Quiet lakes']);
  });

  test('summer keeps the four chips the homepage always had', () => {
    expect(labels('2027-07-10')).toEqual(['Lago di Braies', 'Alpe di Siusi', 'Shady & short', 'Near water']);
  });

  test('a themed chip with fewer than three walks that month is left out', () => {
    const three = [low, { ...low, id:'b' }, { ...low, id:'c' }];
    expect(labels('2026-11-28', three)).toEqual(['Chestnuts & vineyards', 'Below the snow', 'Quiet lakes']);
    expect(labels('2026-11-28', [low])).toEqual([]);
  });

  test('a theme only returns walks that are in season that month', () => {
    expect(chips.matches('larches', high, 10)).toBe(true);
    expect(chips.matches('larches', high, 11)).toBe(false);
    expect(chips.matches('below-snow', low, 11)).toBe(true);
    expect(chips.matches('below-snow', high, 7)).toBe(false);
    expect(chips.matches('chestnuts', low, 11)).toBe(true);
    expect(chips.matches('lakes', low, 11)).toBe(true);
  });

  test('every theme key is allowed in the URL and filters the Trails list the same way', () => {
    for(const key of chips.KEYS){
      expect(discoveryState.normalize({ season:key }).season).toBe(key);
      expect(discoveryState.toParams({ season:key }).get('season')).toBe(key);
    }
    expect(discoveryState.normalize({ season:'nonsense' }).season).toBe('');
    expect(discoveryState.hasFilters({ season:'chestnuts' })).toBe(true);
    expect(discoveryFilters.matches(low, { season:'below-snow' }, { month:11 })).toBe(true);
    expect(discoveryFilters.matches(high, { season:'below-snow' }, { month:11, includeOutOfSeason:true })).toBe(false);
    expect(discoveryFilters.active({ season:'chestnuts' })).toEqual([{ key:'season', label:'Chestnuts & vineyards' }]);
  });

  test('every label has its Italian', () => {
    const dictionary = read('i18n.js');
    const keys = ['hp.season.autumn', 'hp.season.winter', 'hp.season.spring', 'hp.season.summer',
      'hp.season.chip.larches', 'hp.season.chip.chestnuts', 'hp.season.chip.belowSnow', 'hp.season.chip.lakes',
      'hp.season.chip.quietLakes', 'hp.season.chip.winterSun', 'hp.season.chip.winterWalks',
      'hp.season.chip.flowers', 'hp.season.chip.orchards'];
    for(const key of keys){
      expect((dictionary.match(new RegExp(`'${key.replace(/\./g, '\\.')}':`, 'g')) || []).length).toBe(2);
    }
  });

  test('the homepage and the Trails page load the chips before using them', () => {
    for(const page of ['index.html', 'browse-trails.html']){
      const html = read(page);
      const words = html.indexOf('trail-season-words.js');
      const module = html.indexOf('seasonal-chips.js');
      expect(module).toBeGreaterThan(words);
    }
    const controller = read('homepage-search.js');
    expect(controller).toContain('chips.chipsFor(new Date(), trails)');
    expect(controller).toContain('season: state.season');
  });
});

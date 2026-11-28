// The homepage chips under the search box, by season.
//
// "Popular:" always offered the same four summer searches, so in November it
// sent people to lakes under snow. The chips now follow the month: each season
// has its own label ("This autumn") and its own short list, and every chip is a
// search ORMA can already answer from the walk record: words in the walk's own
// text, its high point, the winter-sun hours, or the season months. A themed
// chip only returns walks that are in season that month.
//
// The chip travels to the Trails page as ?season=<key> (discovery-state.js), and
// DoloPawsDiscoveryFilters.matches() asks this module whether a walk fits, so the
// homepage and the Trails page give the same list.
(function(root, factory){
  const api = factory(root);
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.OrmaSeasonalChips = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function(root){
  'use strict';

  function seasonWords(){
    if(root && root.DoloPawsTrailSeasonWords) return root.DoloPawsTrailSeasonWords;
    if(typeof module === 'object' && module.exports && typeof require === 'function'){
      try{ return require('./trail-season-words.js'); }catch(error){ return null; }
    }
    return null;
  }

  function tr(key, fallback){
    const translate = root && typeof root.t === 'function' ? root.t : null;
    const out = translate ? translate(key) : key;
    return out && out !== key ? out : fallback;
  }

  // The walk's own words: its name, description and tips. English text, with
  // the German and Italian names places keep.
  function walkText(trail){
    const tips = Array.isArray(trail.tips) ? trail.tips.join(' ') : (trail.tips || '');
    return [trail.name, trail.desc, tips].filter(Boolean).join(' ');
  }
  const LARCH = /larch|lärch|larice|larici/i;
  const CHESTNUT_VINE = /chestnut|kastanie|keschtn|castagn|vineyard|vigneto|vigneti|weinberg|\bvines?\b|wine-?growing/i;
  const ORCHARD_VINE = /orchard|apple tree|obstwiese|meleti|frutteti|vineyard|vigneto|vigneti|weinberg|\bvines?\b/i;
  const LAKE_TEXT = /\blake|\blag(o|hi|hetto)\b|\blac\b/i;
  const LAKE_NAME = /\blake|\blag(o|hi|hetto)\b|\blac\b|see\b|weiher\b/i;
  const FLOWERS = /flower|orchid|blossom|wildflower|fiori|fioritur/i;
  // A walk that tops out under this stays below the usual snow line from
  // November to April (the early-November snow rule starts at 1,800 m; 1,500 m
  // leaves room for a cold week).
  const BELOW_SNOW_M = 1500;

  function highPoint(trail){
    const value = trail && trail.season && Number(trail.season.highPoint);
    return Number.isFinite(value) ? value : null;
  }
  function inSeason(trail, month){
    const words = seasonWords();
    if(!words || !trail || !trail.season) return false;
    return !!words.bestMonths(trail.season)
      && !words.outOfSeason(trail.season, month)
      && !words.hiddenThisMonth(trail.season, month);
  }
  function goodAllWinter(trail){
    return [12, 1, 2].every(month => inSeason(trail, month));
  }

  // key -> label and test. Labels are looked up when drawn, so the Italian
  // page gets its own words.
  const THEMES = {
    larches: { i18n:'hp.season.chip.larches', label:'Golden larches', test: trail => LARCH.test(walkText(trail)) },
    chestnuts: { i18n:'hp.season.chip.chestnuts', label:'Chestnuts & vineyards', test: trail => CHESTNUT_VINE.test(walkText(trail)) },
    'below-snow': { i18n:'hp.season.chip.belowSnow', label:'Below the snow', test: trail => { const high = highPoint(trail); return high !== null && high < BELOW_SNOW_M; } },
    lakes: { i18n:'hp.season.chip.lakes', label:'Lake walks', test: trail => LAKE_NAME.test(trail.name || '') || LAKE_TEXT.test(trail.desc || '') },
    'winter-sun': { i18n:'hp.season.chip.winterSun', label:'Winter sun', test: (trail, month) => {
      const words = seasonWords();
      const tag = words && words.winterSunTag ? words.winterSunTag(trail.season, month) : null;
      return !!(tag && tag.kind === 'sunny');
    } },
    'winter-walks': { i18n:'hp.season.chip.winterWalks', label:'Winter walks', test: trail => goodAllWinter(trail) },
    flowers: { i18n:'hp.season.chip.flowers', label:'Meadow flowers', test: trail => FLOWERS.test(walkText(trail)) },
    orchards: { i18n:'hp.season.chip.orchards', label:'Orchards & vineyards', test: trail => ORCHARD_VINE.test(walkText(trail)) },
  };
  const KEYS = Object.freeze(Object.keys(THEMES));

  // The four seasons. Each chip is a theme (key), a place search (query), or the
  // summer "shady and short" filters. `from`/`to` are month-day limits.
  const SEASONS = [
    { id:'winter', months:[12, 1, 2], i18n:'hp.season.winter', label:'This winter', chips:[
      { theme:'winter-sun' }, { theme:'winter-walks' }, { theme:'below-snow' },
      { query:'Alpe di Siusi', label:'Alpe di Siusi' },
    ] },
    { id:'spring', months:[3, 4, 5], i18n:'hp.season.spring', label:'This spring', chips:[
      { theme:'below-snow' }, { theme:'flowers', months:[5] }, { theme:'lakes' }, { theme:'orchards' },
    ] },
    { id:'summer', months:[6, 7, 8], i18n:'hp.season.summer', label:'This summer', chips:[
      { query:'Braies', label:'Lago di Braies' },
      { query:'Alpe di Siusi', label:'Alpe di Siusi' },
      { shadyShort:true, i18n:'hp.popular.shadyShort', label:'Shady & short' },
      { query:'Carezza', i18n:'hp.popular.nearWater', label:'Near water' },
    ] },
    { id:'autumn', months:[9, 10, 11], i18n:'hp.season.autumn', label:'This autumn', chips:[
      // Larches turn in October and drop their needles by mid-November.
      { theme:'larches', from:'10-01', to:'11-15' },
      { theme:'chestnuts' },
      { theme:'below-snow', months:[11] },
      { theme:'lakes', i18n:'hp.season.chip.quietLakes', label:'Quiet lakes' },
    ] },
  ];

  function monthDay(date){
    return String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  }
  function seasonFor(date){
    const month = date.getMonth() + 1;
    return SEASONS.find(season => season.months.includes(month));
  }
  function chipOpen(chip, date){
    const month = date.getMonth() + 1;
    if(chip.months && !chip.months.includes(month)) return false;
    const md = monthDay(date);
    if(chip.from && md < chip.from) return false;
    if(chip.to && md > chip.to) return false;
    return true;
  }
  function chipLabel(chip){
    if(chip.i18n) return tr(chip.i18n, chip.label);
    if(chip.theme) return themeLabel(chip.theme);
    return chip.label;
  }
  function themeLabel(key){
    const theme = THEMES[key];
    return theme ? tr(theme.i18n, theme.label) : '';
  }

  function matches(key, trail, month){
    const theme = THEMES[key];
    if(!theme || !trail) return false;
    const m = month || new Date().getMonth() + 1;
    return inSeason(trail, m) && !!theme.test(trail, m);
  }

  // The season and its chips for a date. With `trails`, a themed chip with fewer
  // than `minWalks` walks that month is left out rather than leading to an
  // almost empty list.
  function chipsFor(date, trails, minWalks){
    const day = date instanceof Date ? date : new Date();
    const season = seasonFor(day);
    const month = day.getMonth() + 1;
    const least = Number.isFinite(minWalks) ? minWalks : 3;
    const chips = season.chips.filter(chip => chipOpen(chip, day)).filter(chip => {
      if(!chip.theme || !Array.isArray(trails) || !trails.length) return true;
      let count = 0;
      for(const trail of trails){
        if(matches(chip.theme, trail, month) && ++count >= least) return true;
      }
      return false;
    }).map(chip => ({ ...chip, text: chipLabel(chip) }));
    return { id: season.id, label: tr(season.i18n, season.label), chips };
  }

  return Object.freeze({ KEYS, BELOW_SNOW_M, SEASONS, chipsFor, matches, themeLabel, seasonFor });
});

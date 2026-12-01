// How the search boxes find a walk: the homepage box, the homepage map list
// and the Trails page all ask this file, so a word finds the same walks
// everywhere.
//
// - Accents, case and apostrophes do not matter: "fie" finds Fiè, "vols"
//   finds Völs, "dell'Alpe" finds dell’Alpe.
// - Every word counts, in any order: "carezza lago" finds Lago di Carezza.
// - A place has one meaning in German, Italian and English: Prags is Braies,
//   Seiser Alm is Alpe di Siusi, Gröden is Gardena. The pairs come from the
//   list below and from the "Braies / Prags" pairs the walks already write.
// - A walk is found by its English name, the name on screen and its Italian
//   name (i18n-trail-names-it.js, loaded on first search on the English site).
// - relevance() ranks a walk whose name matches above one that is only in the
//   place, so "Braies" shows the lake walks before a village loop nearby.
//
// Each walk's words are worked out once and kept, not on every keystroke.
(function(root, factory){
  const api = factory(root);
  if(typeof module === 'object' && module.exports) module.exports = api;
  if(root) root.DoloPawsTrailSearch = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function(root){
  'use strict';

  // Places with more than one name. Each line is one place; every name on it
  // finds the walks written with any other. Written folded (no accents, lower
  // case, punctuation as spaces), as fold() leaves them.
  const PLACE_NAMES = [
    ['braies', 'prags', 'pragser'],
    ['lago di braies', 'pragser wildsee', 'lake braies'],
    ['alpe di siusi', 'seiser alm', 'seiseralm'],
    ['siusi', 'seis'],
    ['sciliar', 'schlern'],
    ['castelrotto', 'kastelruth'],
    ['fie', 'vols'],
    ['lago di fie', 'volser weiher'],
    ['tires', 'tiers'],
    ['val gardena', 'grodental', 'grodnertal', 'groden', 'gherdeina'],
    ['gardena', 'groden', 'grodner'],
    ['ortisei', 'st ulrich', 'urtijei'],
    ['santa cristina', 'st christina', 'santa cristina valgardena'],
    ['selva', 'wolkenstein'],
    ['sassolungo', 'langkofel'],
    ['catinaccio', 'rosengarten'],
    ['carezza', 'karersee', 'karer see', 'karer'],
    ['lago di carezza', 'karersee', 'lake carezza'],
    ['nova levante', 'welschnofen'],
    ['nova ponente', 'deutschnofen'],
    ['val d ega', 'eggental', 'ega'],
    ['funes', 'villnoss', 'villnosstal'],
    ['val di funes', 'villnosstal', 'villnoss'],
    ['tre cime', 'drei zinnen', 'tre cime di lavaredo'],
    ['prato piazza', 'platzwiese'],
    ['carbonin', 'schluderbach'],
    ['dobbiaco', 'toblach'],
    ['san candido', 'innichen'],
    ['sesto', 'sexten'],
    ['villabassa', 'niederdorf'],
    ['monguelfo', 'welsberg'],
    ['casies', 'gsies'],
    ['valdaora', 'olang'],
    ['rasun', 'rasen'],
    ['anterselva', 'antholz'],
    ['lago di anterselva', 'antholzer see'],
    ['brunico', 'bruneck'],
    ['plan de corones', 'kronplatz'],
    ['val pusteria', 'pustertal', 'pusteria'],
    ['val badia', 'gadertal'],
    ['san cassiano', 'st kassian'],
    ['colfosco', 'kolfuschg'],
    ['valle aurina', 'ahrntal', 'aurina'],
    ['bressanone', 'brixen'],
    ['chiusa', 'klausen'],
    ['laion', 'lajen'],
    ['velturno', 'feldthurns'],
    ['luson', 'lusen'],
    ['rodengo', 'rodeneck'],
    ['valle isarco', 'eisacktal', 'isarco'],
    ['vipiteno', 'sterzing'],
    ['racines', 'ratschings'],
    ['val sarentino', 'sarntal', 'sarentino', 'sarnthein'],
    ['renon', 'ritten'],
    ['bolzano', 'bozen'],
    ['appiano', 'eppan'],
    ['caldaro', 'kaltern'],
    ['lago di caldaro', 'kalterer see'],
    ['termeno', 'tramin'],
    ['egna', 'neumarkt'],
    ['merano', 'meran'],
    ['lagundo', 'algund'],
    ['scena', 'schenna'],
    ['tirolo', 'dorf tirol'],
    ['avelengo', 'hafling'],
    ['naturno', 'naturns'],
    ['val passiria', 'passeiertal', 'passeier', 'passiria'],
    ['val d ultimo', 'ultental', 'ultimo'],
    ['val venosta', 'vinschgau', 'venosta'],
    ['malles', 'mals'],
    ['glorenza', 'glurns'],
    ['silandro', 'schlanders'],
    ['lasa', 'laas'],
    ['martello', 'martell'],
    ['solda', 'sulden'],
    ['curon', 'graun'],
    ['lago di resia', 'reschensee'],
    ['dolomites', 'dolomiti', 'dolomiten'],
    ['south tyrol', 'alto adige', 'sudtirol'],
    ['upper engadin', 'alta engadina', 'oberengadin', 'engiadin ota'],
    ['lower engadin', 'bassa engadina', 'unterengadin', 'engiadina bassa'],
    ['val mustair', 'val monastero', 'munstertal'],
    ['lake como', 'lago di como', 'lario'],
    ['lake maggiore', 'lago maggiore', 'verbano'],
    ['lake iseo', 'lago d iseo', 'lago di iseo', 'sebino'],
    ['bergamo hills', 'colli di bergamo'],
    ['genova hills', 'colline di genova', 'genoa hills'],
  ];

  function fold(value){
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function words(value){
    const folded = fold(value);
    return folded ? folded.split(' ') : [];
  }

  // "Braies / Prags", "Welschnofen / Nova Levante (Karersee)": two names of one
  // place, as the walks write them in their area and valley. Short names only,
  // so a slash between two different places in a long title is left alone.
  function pairsWritten(text){
    const groups = [];
    String(text || '').replace(/\([^)]*\)/g, ' ').split(/[–—,;:]| - /).forEach(part => {
      if(part.indexOf('/') === -1) return;
      const names = part.split('/').map(fold).filter(Boolean);
      if(names.length < 2) return;
      if(names.some(name => name.length < 3 || name.split(' ').length > 3)) return;
      groups.push(names);
    });
    return groups;
  }

  let cache = new Map();
  let version = 0;
  let pairsFor = null;
  let pairsTrailCount = -1;

  // Every name -> the other names of that place, from the list above and from
  // the walks loaded so far. Rebuilt when more walks arrive (a region loads).
  function placeNames(trails){
    const count = Array.isArray(trails) ? trails.length : 0;
    if(pairsFor && count === pairsTrailCount) return pairsFor;
    const map = new Map();
    function add(group){
      group.forEach(name => {
        if(!map.has(name)) map.set(name, new Set());
        group.forEach(other => { if(other !== name) map.get(name).add(other); });
      });
    }
    PLACE_NAMES.forEach(add);
    (Array.isArray(trails) ? trails : []).forEach(trail => {
      pairsWritten(trail && trail.area).forEach(add);
      pairsWritten(trail && trail.valley).forEach(add);
    });
    pairsFor = map;
    pairsTrailCount = count;
    version += 1;
    return map;
  }

  // The other names of every place written in this text, as extra words.
  function otherNames(text, names){
    const list = words(text);
    const extra = [];
    for(let i = 0; i < list.length; i += 1){
      let phrase = '';
      for(let n = 0; n < 4 && i + n < list.length; n += 1){
        phrase = n ? phrase + ' ' + list[i + n] : list[i];
        const others = names.get(phrase);
        if(others) others.forEach(other => extra.push(other));
      }
    }
    return extra.join(' ');
  }

  function displayName(trail){
    const i18n = root && root.DoloPawsI18n;
    try {
      return i18n && typeof i18n.trailName === 'function' ? i18n.trailName(trail) : '';
    } catch(error){ return ''; }
  }

  function italianName(trail){
    const table = root && root.ORMA_TRAIL_NAMES_IT;
    return table && trail && trail.id && Object.prototype.hasOwnProperty.call(table, trail.id)
      ? table[trail.id] : '';
  }

  // The walk's words: its names, then its place (area, valley, region and the
  // extra place words a page passes, such as the region's label).
  // Kept by walk id, so the copies a page makes of a walk (with its score
  // added) share one entry.
  function cacheKey(trail, extraPlace){
    return trail && trail.id ? String(trail.id) + '|' + (extraPlace || '') : null;
  }

  function entryFor(trail, extraPlace, trails){
    const names = placeNames(trails || (root && root.trails));
    const key = cacheKey(trail, extraPlace);
    const saved = key ? cache.get(key) : null;
    if(saved && saved.version === version) return saved;
    const nameText = [trail.name, displayName(trail), italianName(trail)].filter(Boolean).join(' ');
    const placeText = [trail.area, trail.valley, trail.region, extraPlace].filter(Boolean).join(' ');
    const nameFolded = fold(nameText);
    const entry = {
      version,
      nameFolded,
      names: words(nameText + ' ' + otherNames(nameText, names)),
      place: words(placeText + ' ' + otherNames(placeText, names)),
      namesShown: [trail.name, displayName(trail), italianName(trail)].filter(Boolean).map(fold),
    };
    if(key) cache.set(key, entry);
    return entry;
  }

  // A typed word finds a word that starts with it ("brai" while typing
  // Braies); from four letters on it also finds it inside a word, so "hutte"
  // finds Dürrensteinhütte.
  function wordFound(token, list){
    for(let i = 0; i < list.length; i += 1){
      const word = list[i];
      if(word === token || word.startsWith(token)) return true;
      if(token.length >= 4 && word.indexOf(token) !== -1) return true;
    }
    return false;
  }

  function exactFound(token, list){
    return list.indexOf(token) !== -1;
  }

  // 0 when the walk does not match the search; otherwise higher is a better
  // match: 4 the walk's name starts with the search, 3 every word is in its
  // names, 2 some words are only in its place. A half point when every word
  // is a whole word, so "fie" puts Fiè above Fiemme.
  function relevance(trail, query, options){
    const tokens = words(query);
    if(!tokens.length) return 1;
    if(!trail) return 0;
    const entry = entryFor(trail, options && options.extraPlace, options && options.trails);
    let inNames = true;
    let whole = true;
    for(let i = 0; i < tokens.length; i += 1){
      const token = tokens[i];
      const nameHit = wordFound(token, entry.names);
      if(!nameHit){
        inNames = false;
        if(!wordFound(token, entry.place)) return 0;
      }
      if(!exactFound(token, entry.names) && !exactFound(token, entry.place)) whole = false;
    }
    const folded = tokens.join(' ');
    let score = inNames ? 3 : 2;
    if(entry.namesShown.some(name => name.startsWith(folded))) score = 4;
    return score + (whole ? 0.5 : 0);
  }

  function matches(trail, query, options){
    return relevance(trail, query, options) > 0;
  }

  // Best match first; walks that match equally keep the order they came in
  // (the dog match, in-season first), so a sorted list stays a stable one.
  function rank(list, query, pick, options){
    if(!words(query).length) return list.slice();
    const read = typeof pick === 'function' ? pick : (item => item);
    return list
      .map((item, index) => ({ item, index, score: relevance(read(item), query, options) }))
      .sort((a, b) => (b.score - a.score) || (a.index - b.index))
      .map(entry => entry.item);
  }

  // The Italian names are a separate file that only the Italian pages load.
  // The English search box asks for it the first time someone types, so a walk
  // is found by its Italian name too; done() runs once the names are in.
  let italianRequested = false;
  const scriptBase = (function(){
    try {
      const here = root && root.document && root.document.currentScript && root.document.currentScript.src;
      return here ? here.replace(/[^/]*$/, '') : '';
    } catch(error){ return ''; }
  })();
  function ensureItalianNames(done){
    if(!root || !root.document || root.ORMA_TRAIL_NAMES_IT || italianRequested) return false;
    italianRequested = true;
    const script = root.document.createElement('script');
    script.src = scriptBase + 'i18n-trail-names-it.js?v=20261125-4';
    script.async = true;
    script.onload = function(){
      forget();
      if(typeof done === 'function') done();
      try { root.dispatchEvent(new root.CustomEvent('orma-trail-names-it')); } catch(error){ /* old browser: the next keystroke picks the names up */ }
    };
    root.document.head.appendChild(script);
    return true;
  }

  // Throw away the saved words, after names or walks change.
  function forget(){
    cache = new Map();
    pairsFor = null;
    pairsTrailCount = -1;
  }

  return Object.freeze({
    PLACE_NAMES, fold, words, pairsWritten, relevance, matches, rank, ensureItalianNames, forget,
  });
});

const fs = require('fs');
const path = require('path');
const vm = require('vm');

// The Valle filter, search suggestions, cards and the dog passport show each
// walk's valley as stored. Most valleys are written in Italian already
// ("Val Gardena"); one written in English ("Lake Como") needs an Italian
// phrase, or the Italian site shows English.
const ENGLISH = /\b(lake|lakes|hills?|upper|lower|and|north|south|east|west|valley|mountains?|river|the|of)\b/i;

function valleys(){
  const files = fs.readdirSync(path.join(__dirname, 'data/regions'))
    .filter(name => name.endsWith('.js'))
    .map(name => path.join(__dirname, 'data/regions', name))
    .concat(path.join(__dirname, 'regions-config.js'));
  const found = new Set();
  files.forEach(file => {
    const text = fs.readFileSync(file, 'utf8');
    for(const m of text.matchAll(/"valley"\s*:\s*"([^"]+)"/g)) found.add(m[1]);
    for(const m of text.matchAll(/\bvalley\s*:\s*'([^']+)'/g)) found.add(m[1]);
    // Locality rows: ['Como', 45.8, 9.08, 'Lake Como', 'lombardy', 'como']
    for(const m of text.matchAll(/\[\s*'[^']*'\s*,\s*-?[\d.]+\s*,\s*-?[\d.]+\s*,\s*'([^']+)'/g)) found.add(m[1]);
  });
  return [...found];
}

function phrases(){
  const context = { window:{} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, 'i18n-phrases-it.js'), 'utf8'), context);
  return context.window.ORMA_PHRASES_IT || {};
}

describe('valley names on the Italian site', () => {
  const it_ = phrases();

  test('every valley written in English has an Italian name', () => {
    const all = valleys();
    expect(all).toEqual(expect.arrayContaining(['Upper Engadin', 'Lake Como', 'Val Gardena']));
    const missing = all.filter(name => ENGLISH.test(name)
      && (!Object.prototype.hasOwnProperty.call(it_, name) || it_[name] === name));
    expect(missing).toEqual([]);
  });

  test('the Italian names are the ones chosen', () => {
    expect(it_['Upper Engadin']).toBe('Alta Engadina');
    expect(it_['Lake Como']).toBe('Lago di Como');
    expect(it_['Lake Iseo']).toBe('Lago d’Iseo');
    expect(it_['Beigua – Sassello and Urbe']).toBe('Beigua – Sassello e Urbe');
  });

  test('pages show the valley through the phrase list, not as stored', () => {
    const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
    expect(read('browse-trails.html')).toContain('label:placeName(valley)');
    expect(read('collections-page.js')).toContain('trail.valley ? tx(trail.valley)');
    expect(read('script.js')).toMatch(/own\[value\] : tx\(value\)/);
    expect(read('homepage-search.js')).toContain("t.valley ? tx(t.valley)");
    expect(read('dog-passport.js')).toContain('esc(placeName(v.name))');
  });

  test('search finds a valley by its Italian name', () => {
    const search = require('./trail-search');
    const list = [
      { id:'a', name:'Brunate walk', area:'Brunate', valley:'Lake Como' },
      { id:'b', name:'Muottas loop', area:'Pontresina', valley:'Upper Engadin' },
      { id:'c', name:'Monte Isola', area:'Sulzano', valley:'Lake Iseo' },
    ];
    const ids = query => list.filter(walk => search.matches(walk, query, { trails:list })).map(walk => walk.id);
    expect(ids('lago di como')).toEqual(['a']);
    expect(ids('alta engadina')).toEqual(['b']);
    expect(ids("lago d'iseo")).toEqual(['c']);
  });
});

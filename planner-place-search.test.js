const places = require('./planner-place-search.js');

const trails = [
  { name:'Lago di Braies loop', area:'Braies / Prags', valley:'Alta Pusteria', lat:46.69, lng:12.08 },
  { name:'Prato Piazza', area:'Plätzwiese / Prato Piazza', valley:'Alta Pusteria', lat:46.65, lng:12.18 },
  { name:'Seceda ridge', area:'Ortisei', valley:'Val Gardena', lat:46.6, lng:11.72 },
  { name:'No position', area:'Nowhere', valley:'Nowhere' },
];

describe('Draw a route place search', () => {
  const list = places.build(trails);

  test('a valley is one place in the middle of its walks', () => {
    const valley = list.find(place => place.kind === 'valley' && place.label === 'Alta Pusteria');
    expect(valley.lat).toBeCloseTo(46.67, 2);
    expect(valley.lng).toBeCloseTo(12.13, 2);
    expect(list.some(place => place.label === 'Nowhere')).toBe(false);
  });

  test('accents and word order do not matter', () => {
    expect(places.find('platzwiese', list)[0].label).toBe('Plätzwiese / Prato Piazza');
    expect(places.find('piazza prato', list).map(place => place.kind)).toEqual(['area', 'walk']);
  });

  test('a valley comes before a walk of the same start', () => {
    expect(places.find('alta', list)[0].kind).toBe('valley');
    expect(places.find('seceda', list)[0].label).toBe('Seceda ridge');
  });

  test('one letter, or nothing found, gives no rows', () => {
    expect(places.find('a', list)).toEqual([]);
    expect(places.find('zermatt', list)).toEqual([]);
  });

  test('the page loads it and both languages have its words', () => {
    const fs = require('fs');
    expect(fs.readFileSync('route-planner.html', 'utf8')).toContain('planner-place-search.js');
    const i18n = fs.readFileSync('i18n.js', 'utf8');
    ['planner.place.open', 'planner.place.placeholder', 'planner.place.none'].forEach(key => {
      expect(i18n.split(`'${key}'`).length).toBe(3);
    });
  });
});

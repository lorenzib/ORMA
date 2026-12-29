'use strict';

const fs = require('fs');
const path = require('path');
const { heading } = require('./italian-start.js');

describe('the first step in Italian', () => {
  test.each([
    ['La stazione ferroviaria di Wimmis, la partenza ufficiale', 'Parti dalla stazione ferroviaria di Wimmis, la partenza ufficiale'],
    ['Rifugio di Frâchette', 'Parti dal Rifugio di Frâchette'],
    ['Il centro di Pomarolo', 'Parti dal centro di Pomarolo'],
    ['L’ingresso del parco', 'Parti dall’ingresso del parco'],
    ['Parcheggio di via Pietro Valsecchi', 'Parti dal parcheggio di via Pietro Valsecchi'],
    ['Parcheggio Valbiolo', 'Parti dal Parcheggio Valbiolo'],
    ['Ufficio turistico, Alba', 'Parti dall’ufficio turistico, Alba'],
    ['Piazza del paese, Kals', 'Parti dalla piazza del paese, Kals'],
    ['Sotto la chiesa', 'Parti da sotto la chiesa'],
    ['Sulla Via Völsegg', 'Partenza: Sulla Via Völsegg'],
  ])('%s', (place, line) => expect(heading(place)).toBe(line));

  test.each(['La Chalp, sopra Crévoux', 'Piazza Verdi', 'San Martino di Castrozza', 'Via San Pietro', 'Bergerplatz', 'Selva di Grigno'])('a name keeps "da": %s', place => {
    expect(heading(place)).toBe(`Parti da ${place}`);
  });

  test('no Italian page says "Parti da La stazione" or "Parti da Rifugio"', () => {
    const dir = path.join(__dirname, 'it', 'trails');
    const wrong = fs.readdirSync(dir).filter(file => file.endsWith('.html'))
      .filter(file => /sp-step-k">Parti da (?:(?:Il|La|Lo|I|Gli|Le) \p{Ll}|L[’'&]|(?:Parcheggio|Stazione|Chiesa|Rifugio|Ufficio|Centro|Fermata|Passo)(?![\p{L}]))/u.test(fs.readFileSync(path.join(dir, file), 'utf8')));
    expect(wrong).toEqual([]);
  });
});

test('a lead or muzzle rule is never folded behind the arrow', () => {
  const layout = fs.readFileSync(path.join(__dirname, 'trail-layout.js'), 'utf8');
  const rule = layout.match(/if \((\/\\b\(\?:leads.+?\/i)\.test\(rest\)\) return;/);
  expect(rule).not.toBeNull();
  const kept = eval(rule[1]);
  expect('Palude di Champoussin: guinzaglio tutto l’anno.').toMatch(kept);
  expect('Champoussin fen: lead on all year.').toMatch(kept);
  expect('Porta la museruola.').toMatch(kept);
  expect('Circa metà della passeggiata.').not.toMatch(kept);
});

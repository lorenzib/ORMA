'use strict';

const { refusalKind, refusalDetail, queueRows, slugOf, FLAGS } = require('./prescreen');

describe('scouting pre-screen', () => {
  test('a refused line is counted under the reason the builder gave', () => {
    expect(refusalKind('[board-line] oa1 is not drawable: no OSM path within 50 m of the guide at km 2.40. Nothing was changed.')).toBe('no OSM path under the board line');
    expect(refusalKind('[board-line] oa1 is not drawable: the OSM network does not connect the guide between waypoints 3 and 4.')).toBe('OSM paths do not connect');
    expect(refusalKind('[board-line]   refused: only 91% of the guide is within 25 m of the line')).toBe('line and board line differ');
    expect(refusalKind('[board-line]   refused: the line is 7.10 km against 6 km published (18% apart)')).toBe('length differs from the published km');
    expect(refusalKind('[board-line] https://x carries no published line. Nothing was changed.')).toBe('no line on the page');
    expect(refusalKind('')).toBe('did not run');
  });

  test('a line off the board line and off the published km counts as the line, once', () => {
    const log = '[board-line]   refused: only 80% of the line is within 25 m of the guide\n[board-line]   refused: the line is 9.00 km against 6 km published (50% apart)';
    expect(refusalKind(log)).toBe('line and board line differ');
    expect(refusalDetail(log)).toContain('50% apart');
  });

  test('queue rows are picked by the start of their status, with a box only when it is one', () => {
    const queue = [
      '| # | Pool | Region | Box | Notes | Status |', '|---|---|---|---|---|---|',
      '| 3 | VISITPIEMONTE | piedmont | 44.0,6.6,44.75,7.75 | Cuneo | proposed (discovery) |',
      '| 8 | VISITPIEMONTE | piedmont | not 44.0,6.6,44.75,7.75 | rest | proposed |',
      '| 9 | Heidiland Tourism | switzerland | | 147 | claimed 2 Dec |',
    ].join('\n');
    expect(queueRows('proposed', queue)).toEqual([
      { row: 3, publisher: 'VISITPIEMONTE', box: '44.0,6.6,44.75,7.75' },
      { row: 8, publisher: 'VISITPIEMONTE', box: null },
    ]);
  });

  test('a pool name becomes a plain folder name', () => {
    expect(slugOf('Wildschönau Tourismus')).toBe('wildschonau-tourismus');
    expect(slugOf('Eggental – Val d’Ega')).toBe('eggental-val-d-ega');
  });

  test('the words a scout reads for are flagged in the four page languages', () => {
    const flags = text => FLAGS.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
    expect(flags('Salita con la cabinovia fino al rifugio')).toContain('lift');
    expect(flags('Mit der Bergbahn zur Alm, Schneeschuhe empfohlen')).toEqual(expect.arrayContaining(['lift', 'snowshoes']));
    expect(flags('Montée en télécabine')).toContain('lift');
    expect(flags('Un sentiero nel bosco fino alla malga')).toEqual([]);
  });
});

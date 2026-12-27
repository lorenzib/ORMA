'use strict';

const fs = require('fs');
const path = require('path');
const { loadTrails } = require('./scripts/trail-text-it.js');
const { storedPlain, plainTable } = require('./scripts/plain-wording.js');
const { problems } = require('./scripts/check-trail-wording.js');

// docs/editorial/trail-wording.md. The plain words are only ever shown; the
// record keeps the sentences that scoring, warnings and seasons read.
describe('plain trail wording', () => {
  const trails = new Map(loadTrails().map(trail => [trail.id, trail]));
  const plain = storedPlain();

  test('every rewritten walk follows the guide and matches its record', () => {
    const found = Object.entries(plain).flatMap(([id, words]) =>
      (trails.has(id) ? problems(trails.get(id), words) : ['no such walk']).map(problem => `${id}: ${problem}`));
    expect(found).toEqual([]);
  });

  test('every key is a sentence the record still holds', () => {
    for(const id of Object.keys(plain)){
      const text = JSON.stringify(trails.get(id));
      const missing = Object.keys(plainTable(trails.get(id)).en).filter(key => !text.includes(JSON.stringify(key)));
      expect({ id, missing }).toEqual({ id, missing: [] });
    }
  });

  test('the plain words never enter the record', () => {
    const source = fs.readFileSync(path.join(__dirname, 'scripts/build-regional-runtime-data.js'), 'utf8');
    expect(source).toContain('window.ORMA_TRAIL_PLAIN');
    expect([...trails.values()].filter(trail => 'plain' in trail)).toEqual([]);
  });
});

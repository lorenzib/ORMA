'use strict';

const fs = require('fs');
const path = require('path');
const { loadTrails, readTable } = require('./scripts/trail-text-it.js');
const { gradesOnly, storedPlain, plainTable, plainFor, sourceMark } = require('./scripts/plain-wording.js');
const { source } = require('./scripts/plain-source.js');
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

  // Run `node scripts/plain-wording.js <region> --write`, or read the
  // hand-written text again and update its `from`, when a record has changed.
  test('no rewritten walk is older than its record', () => {
    const stale = Object.entries(plain).filter(([id, words]) => {
      const trail = trails.get(id);
      return words.from ? words.from !== sourceMark(trail) : JSON.stringify(plainFor(trail, readTable(id)).plain) !== JSON.stringify(words);
    }).map(([id]) => id);
    expect(stale).toEqual([]);
  });

  // A walk not rewritten yet: "T2" is said in words, and nothing else moves.
  test('hiking grades turned into words keep every other figure and any lead or muzzle', () => {
    const digits = text => (text.replace(/ (?:of path|del sentiero) \S+/g, '').replace(/\bT\d(?:\s*[-–/]\s*T?\d)?\b/g, '').match(/\d+/g) || []).join(' ');
    const wrong = [];
    for(const trail of trails.values()){
      if(plain[trail.id] && plain[trail.id].en.care) continue;
      const table = gradesOnly(trail);
      if(!table) continue;
      const it = readTable(trail.id);
      for(const line of Object.keys(table.en)) for(const [from, to, dog] of [[line, table.en[line], /\blead\b|\bmuzzle/i], [it[line], table.it[line], /guinzaglio|museruola/i]])
        if(/\bT[1-6]\b/.test(to) || digits(from) !== digits(to) || dog.test(from) !== dog.test(to)) wrong.push(`${trail.id}: ${from} => ${to}`);
    }
    expect(wrong).toEqual([]);
  });

  // "as the board warns" and "SAT path 602" lose their source, never the rule.
  test('a line that loses its source keeps every figure and any lead or muzzle', () => {
    const digits = text => (text.replace(/\bT\d\+?/g, '').match(/\d+/g) || []).join(' ');
    // The length of a gap in the drawn line, which is no fact about the walk.
    const known = ['traversella-le-miniere'];
    const wrong = [];
    for(const trail of trails.values()){
      if(!trail.about) continue;
      const it = readTable(trail.id);
      const lines = [(trail.routeNumberGuidance || {}).start, (trail.routeNumberGuidance || {}).sequence, ...[trail.about.rows, trail.about.dog, trail.walkSteps, trail.surfaceHazards].flatMap(list => (list || []).map(x => (typeof x === 'string' ? x : x.text)))];
      for(const line of lines){
        const pair = source(line, it[line]);
        if(pair) for(const [from, to, dog] of [[line, pair[0], /\blead\b|\bmuzzle/i], [it[line], pair[1], /guinzaglio|museruola/i]])
          if((digits(from) !== digits(to) && !known.includes(trail.id)) || dog.test(from) !== dog.test(to) || /[,;:] ?[,;:.]|\.\.| {2}/.test(to)) wrong.push(`${trail.id}: ${from} => ${to}`);
      }
    }
    expect(wrong).toEqual([]);
  });

  test('the plain words never enter the record', () => {
    const source = fs.readFileSync(path.join(__dirname, 'scripts/build-regional-runtime-data.js'), 'utf8');
    expect(source).toContain('window.ORMA_TRAIL_PLAIN');
    expect([...trails.values()].filter(trail => 'plain' in trail)).toEqual([]);
  });
});

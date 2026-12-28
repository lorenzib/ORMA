// The lead or muzzle rule first in Your dog (owner, 27 Dec 2026).
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadProductionTrails } = require('./scripts/load-production-trails');
const { applyLeadLines, missing, problems, readLeadLines } = require('./scripts/lead-lines');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const data = readLeadLines(__dirname);
const trails = loadProductionTrails(__dirname);

describe('data/trail-lead-lines.json', () => {
  test('every code exists and every walk is published', () => {
    expect(problems(data)).toEqual([]);
    const known = new Set(trails.map(trail => trail.id));
    expect(Object.keys(data.walks).filter(id => !known.has(id))).toEqual([]);
  });

  test('no walk keeps its lead or muzzle rule only in the hidden note', () => {
    // node scripts/lead-lines.js --write codes the plain national rule and
    // prints the notes that need a code (or "none") by hand.
    expect(missing(trails, data).map(trail => trail.id)).toEqual([]);
  });

  test('a line is one short sentence or two, with its Italian', () => {
    const table = {};
    vm.runInNewContext(read('i18n-phrases-it.js'), { window:table });
    const texts = Object.values(data.lines).flatMap(line => [line.title, line.text]);
    expect(texts.filter(text => !table.ORMA_PHRASES_IT[text])).toEqual([]);
    expect(texts.filter(text => text.length > 190 || /[—–]/.test(text))).toEqual([]);
  });

  test('a written lead row wins, and an unknown code is refused', () => {
    const lines = { a:{ title:'On a lead', text:'For the whole walk.' } };
    const written = { id:'x', about:{ dog:[{ icon:'lead', title:'A', text:'B' }] } };
    expect(applyLeadLines([written], { lines, walks:{ x:'a' } })[0].leadRule).toBeUndefined();
    expect(applyLeadLines([{ id:'x' }], { lines, walks:{ x:'a' } })[0].leadRule).toEqual(lines.a);
    expect(applyLeadLines([{ id:'x' }], { lines, walks:{ x:'none' } })[0].leadRule).toBeUndefined();
    expect(() => applyLeadLines([], { lines, walks:{ x:'b' } })).toThrow(/no line "b"/);
  });
});

test('the page data and the static pages carry the line', () => {
  const ids = Object.keys(data.walks).filter(id => data.walks[id] !== 'none');
  const shown = trails.filter(trail => trail.leadRule);
  expect(shown.length).toBeGreaterThan(ids.length * 0.9);
  for(const trail of shown.filter((_, index) => index % 40 === 0)){
    expect([trail.id, read(`data/trail-details/${trail.id}.js`).includes(JSON.stringify(trail.leadRule))]).toEqual([trail.id, true]);
  }
});

test('the app draws it before every other dog line', () => {
  const page = read('trail-blueprint.js');
  const at = page.indexOf('if (t.leadRule) rows.push(');
  expect(at).toBeGreaterThan(0);
  expect(page.indexOf("title: row.title, sub: row.text, guideId: GUIDE[row.icon]")).toBeGreaterThan(at);
});

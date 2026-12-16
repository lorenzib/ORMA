'use strict';

const { translate, main, CHUNK } = require('./cli/translate-missing-italian');

// A stand-in for the model: answers each sentence with a marked Italian, and
// can be told to drop one or invent one, which is what a model does wrong.
function fakeCreate({ drop = new Set(), invent = false } = {}){
  const calls = [];
  const create = async input => {
    const sentences = JSON.parse(input.messages[1].content);
    calls.push(sentences);
    const pairs = sentences.filter(s => !drop.has(s)).map(s => ({ en:s, it:`IT ${s}` }));
    if(invent) pairs.push({ en:'A sentence nobody asked for.', it:'Inventata.' });
    return { data:{ pairs } };
  };
  return { create, calls };
}

describe('the worker writes the Italian a publication needs', () => {
  test('only the sentences asked for are kept, in chunks', async () => {
    const sentences = Array.from({ length:CHUNK + 3 }, (_, i) => `Sentence ${i}.`);
    const { create, calls } = fakeCreate({ invent:true });
    const { dictionary, untranslated } = await translate(sentences, { create });
    expect(calls.map(c => c.length)).toEqual([CHUNK, 3]);
    expect(Object.keys(dictionary)).toHaveLength(sentences.length);
    expect(dictionary['A sentence nobody asked for.']).toBeUndefined();
    expect(untranslated).toEqual([]);
  });

  test('a sentence the model skipped is reported, not invented', async () => {
    const { create } = fakeCreate({ drop:new Set(['Turn left at the hut.']) });
    const { dictionary, untranslated } = await translate(['Start at the car park.', 'Turn left at the hut.'], { create });
    expect(dictionary).toEqual({ 'Start at the car park.':'IT Start at the car park.' });
    expect(untranslated).toEqual(['Turn left at the hut.']);
  });

  test('nothing missing makes no request and applies nothing', async () => {
    const { create, calls } = fakeCreate();
    const applied = [];
    const result = await main({ create, trailText:{ audit:() => ({ missing:new Map() }), apply:d => applied.push(d) } });
    expect(calls).toEqual([]);
    expect(applied).toEqual([]);
    expect(result.translated).toBe(0);
  });

  test('missing sentences are translated and applied by the English key', async () => {
    const { create } = fakeCreate();
    const applied = [];
    const missing = new Map([['Follow route EN04.', 'osm-12127424']]);
    await main({ create, pending:{}, trailText:{ audit:() => ({ missing }), apply:d => applied.push(d) } });
    expect(applied).toEqual([{ 'Follow route EN04.':'IT Follow route EN04.' }]);
  });

  test('hand-written Italian is used first and the model only for the rest', async () => {
    const { create, calls } = fakeCreate();
    const applied = [];
    const missing = new Map([['Follow route EN04.', 'osm-1'], ['Turn left.', 'osm-1']]);
    await main({ create, pending:{ 'Follow route EN04.':'Segui il percorso EN04.' },
      trailText:{ audit:() => ({ missing }), apply:d => applied.push(d) } });
    expect(calls).toEqual([['Turn left.']]);
    expect(applied).toEqual([{ 'Follow route EN04.':'Segui il percorso EN04.', 'Turn left.':'IT Turn left.' }]);
  });

  test('with no model the hand-written Italian still applies and the rest is named in full', async () => {
    const create = async () => { throw new Error('OpenAI request failed (429): no credits'); };
    const applied = []; const lines = [];
    const log = jest.spyOn(console, 'log').mockImplementation(line => lines.push(line));
    const missing = new Map([['Follow route EN04.', 'osm-1'], ['A long sentence that the page shows in full.', 'osm-2']]);
    const result = await main({ create, pending:{ 'Follow route EN04.':'Segui il percorso EN04.' },
      trailText:{ audit:() => ({ missing }), apply:d => applied.push(d) } });
    log.mockRestore();
    expect(applied).toEqual([{ 'Follow route EN04.':'Segui il percorso EN04.' }]);
    expect(result.untranslated).toEqual(['A long sentence that the page shows in full.']);
    expect(lines).toContain('[orma-italian] MISSING {"trail":"osm-2","en":"A long sentence that the page shows in full."}');
  });
});

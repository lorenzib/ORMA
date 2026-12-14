const fs = require('fs');
const path = require('path');
const vm = require('vm');

// The list's card has one Watch line. Where steepness lowered the match it is
// that line (owner, 14 Dec 2026): the retired Trails page said "Steeper than
// Teo likes, up to 38% in places." on its cards and the list did not always.
const script = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');

function fn(name){
  const start = script.indexOf(`function ${name}(`);
  if(start < 0) throw new Error(`${name} not found in script.js`);
  let depth = 0;
  for(let i = script.indexOf('{', start); i < script.length; i++){
    if(script[i] === '{') depth++;
    else if(script[i] === '}' && --depth === 0) return script.slice(start, i + 1);
  }
  throw new Error(`${name} is not closed`);
}

const ctx = vm.createContext({});
vm.runInContext(fn('liSteepnessFirst'), ctx);
const first = (items, recommendation) => ctx.liSteepnessFirst(items, recommendation).map(entry => entry.code);

const STEEP = { code:'trail.terrain.above-tolerance', text:'Steeper than Teo likes, up to 38% in places.' };
const EXPOSED = { code:'trail.exposure.present', text:'An exposed stretch.' };
const COWS = { code:'trail.livestock.present', text:'Cattle in summer.' };
const BAN = { code:'trail.dog-access.banned', text:'Dogs are not allowed.' };

describe('the list card says when steepness lowered the match', () => {
  test('steepness leads the other cautions on a lowered match', () => {
    expect(first([EXPOSED, COWS, STEEP], { category:'good-option', hardStops:[] }))
      .toEqual(['trail.terrain.above-tolerance', 'trail.exposure.present', 'trail.livestock.present']);
  });

  test('a hard stop still comes before it', () => {
    expect(first([BAN, EXPOSED, STEEP], { category:'not-recommended', hardStops:[{ code:BAN.code }] }))
      .toEqual(['trail.dog-access.banned', 'trail.terrain.above-tolerance', 'trail.exposure.present']);
  });

  test('a strong option, and a card with no steepness caution, are left as they are', () => {
    expect(first([EXPOSED, STEEP], { category:'strong-option', hardStops:[] }))
      .toEqual(['trail.exposure.present', 'trail.terrain.above-tolerance']);
    expect(first([EXPOSED, COWS], { category:'good-option', hardStops:[] }))
      .toEqual(['trail.exposure.present', 'trail.livestock.present']);
    expect(first(null, { category:'good-option' })).toEqual([]);
  });

  test('the Watch line is built from that order, and both sentences have Italian', () => {
    expect(script).toContain('liSteepnessFirst(view.cardCautionItems || [], recommendation).filter(ownLine)');
    const it = fs.readFileSync(path.join(__dirname, 'i18n-phrases-it.js'), 'utf8');
    expect(it).toContain('"Steeper than {name} likes, up to {steepest}% in places."');
    expect(it).toContain('"Steeper than {name} likes."');
  });
});

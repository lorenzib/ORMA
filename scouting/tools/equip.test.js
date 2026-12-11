/**
 * @jest-environment node
 */
'use strict';

// equip.py decides which board walks the scouting lane holds for fixed
// protection (cables, chains, ladders, fixed ropes): RULES.md holds them like T3.
// The sentences below are from real board pages.

const { execFileSync } = require('child_process');
const path = require('path');

function equipWords(texts) {
  const code = 'import sys,json\nsys.path.insert(0,sys.argv[1])\nfrom equip import equip_words\n'
    + 'print(json.dumps([equip_words(t) for t in json.load(sys.stdin)]))';
  const out = execFileSync('python3', ['-B', '-c', code, __dirname], { input: JSON.stringify(texts) });
  return JSON.parse(out.toString());
}

const HELD = [
  // Val di Caldenave (APT Valsugana, OA 13177132): the case the first pattern missed
  "I tratti di sentiero esposti sono ben protetti con cordini di sicurezza (non è necessario l'equipaggiamento da ferrata).",
  "Si tratta di creste rocciose protette da cavi d'acciaio, che permettono a un escursionista medio di attraversarle.",
  'Durante la discesa c\'è un breve tratto protetto da corda.',
  'Alcuni tratti particolarmente esposti sono assicurati con corde.',
  'Il sentiero è assicurato con una catena d\'acciaio su placche rocciose molto esposte.',
  'Improvvisamente nel terreno di blocchi compare una cavo di sicurezza che scende in un intaglio.',
  'Usa la fune di sicurezza installata!',
  'Presenta alcune roccette attrezzate con cordino corrimano.',
  'Un tratto con corrimano metallico lungo la cengia.',
  'Immediatamente prima della croce di vetta aiutano ancora due staffe metalliche.',
  // Eremo di San Martino (#1791)
  'Il passaggio esposto della Gola del Re è attrezzato con cavo metallico.',
  // German and French pages that stay untranslated
  'Die Scharte ist mit einem Drahtseil gesichert.',
  'Ein kurzer seilversicherter Abschnitt führt zum Gipfel.',
  'Le passage est équipé de câbles métalliques et d\'une échelle métallique.',
  'Une main courante en câble aide dans la descente.',
];

const NOT_HELD = [
  'Attrezzatura | Scarpe da escursionismo, giacca impermeabile.',
  'La catena montuosa del Lagorai chiude la valle a sud.',
  'Una valle protetta da catene montuose.',
  'Prendere a destra il viottolo con il corrimano e scendere al crocicchio.',
  'Un ponticello di legno senza corrimano ci conduce sul torrente.',
  'Il rifugio prende il nome da Giovanni Ferrata.',
  'Tre cavalli pascolano protetti da cavalli più grandi.',
  'Abzweig zum Madonnen-Klettersteig',
  'Le sentier longe la main courante du pont du village.',
  // Stock Tyrol disclaimer: it says some rocks are NOT protected
  'Non tutte le rocce o precipizi sono protetti da corde o ringhiere. In parte è richiesta sicurezza di passo.',
  'Non tutte le rocce o i precipizi sono assicurati con funi o parapetti.',
  // The CAI grade legend printed on some pages, not this walk
  'EEA (per escursionisti esperti con attrezzatura) | indica percorsi attrezzati con funi metalliche, staffe, scalette.',
];

describe('equip.py: fixed protection that holds a walk', () => {
  test('each held sentence names fixed protection', () => {
    equipWords(HELD).forEach((words, i) => expect([HELD[i], words.length > 0]).toEqual([HELD[i], true]));
  });

  test('gear lists, mountain ranges, railings, surnames, disclaimers and the grade legend do not', () => {
    equipWords(NOT_HELD).forEach((words, i) => expect([NOT_HELD[i], words]).toEqual([NOT_HELD[i], []]));
  });

  test('the Caldenave sentence gives the words the hold reason quotes', () => {
    expect(equipWords([HELD[0]])[0]).toEqual(['protetti con cordini']);
  });

  test('a disclaimer does not hide a real cable later in the same text', () => {
    const text = 'Non tutte le rocce sono protette da corde. | Il passo è assicurato con funi d\'acciaio.';
    expect(equipWords([text])[0]).toEqual(['assicurato con funi']);
  });
});

test('parseoa.py reads the pattern from equip.py', () => {
  const src = require('fs').readFileSync(path.join(__dirname, 'parseoa.py'), 'utf8');
  expect(src).toMatch(/from equip import equip_words/);
  expect(src).toMatch(/equip_words\(o\['desc'\]/);
});

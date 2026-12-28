// Lead code or proposed new line per joined walk. A code is only as wide as the rule; a leadLine is used where no code fits.
'use strict';
// A new wording is looked up by its text in data/trail-lead-lines.json, so the page gets its code (lead-lines-39.py adds the wordings first). Without that file (previews) the wording itself is returned.
const SAME = { 'In the Niesen wildlife area from 1 December to 31 July, and on grazed pasture all year: Bern law.': 'niesen-wildlife-area-1-december-31-july', 'In the Justistal wildlife area and on grazed pasture, all year: Bern law.': 'justistal-reserve-grazed-pasture-all-year-bern-law' };
const file = require('path').join(__dirname, '../../../data/trail-lead-lines.json'), lines = require('fs').existsSync(file) ? require(file).lines : null;
const code = text => { const c = SAME[text] || Object.keys(lines).find(k => lines[k].text === text); if (!c || !lines[c]) throw new Error(`no lead code for: ${text}`); return { leadRule: c }; };
const newLine = (text, it) => (lines ? code(text) : { leadLine: { title: 'On a lead', text, it: { title: 'Al guinzaglio', text: it } } }), C = c => ({ leadRule: c });
const GL = C('woods-along-their-edge-all-year-glarus-law');
const GLRES = newLine('In the woods, along their edge and in the federal reserve, all year: Glarus and federal law.', 'Nei boschi, lungo i loro margini e nella bandita federale, tutto l’anno: legge del Canton Glarona e legge federale.');
const SCHW = newLine('In the woods and along their edge, all year: Glarus law. In the Schwändital rest zone from 21 December to 31 March.', 'Nei boschi e lungo i loro margini, tutto l’anno: legge del Canton Glarona. Nella zona di tranquillità Schwändital dal 21 dicembre al 31 marzo.');
module.exports = {
  'swiss-horbuelpass-from-suftene': newLine('In the Schüpfenfluh wildlife area from 1 December to 30 June, and on grazed pasture all year: Bern law.', 'Nell’area faunistica Schüpfenfluh dal 1° dicembre al 30 giugno, e sui pascoli con bestiame tutto l’anno: legge del Canton Berna.'),
  'swiss-wanigrat-from-matt-schwandital': SCHW, 'swiss-lochegg-from-matt-schwandital': SCHW,
  'swiss-obstock-from-filzbach': GL, 'swiss-marchtliplanggen-from-nuen': GL, 'swiss-jetzloch-from-nuen': GL, 'swiss-chaibenloch-from-eschen': GL,
  'swiss-steinboden-from-schwandi': GLRES, 'swiss-unteres-bortli-from-kies': GLRES,
  'swiss-guggershorn-from-riffenmatt': C('any-pasture-where-animals-are-grazing-bern-law'),
  'swiss-pufel-from-wilerallmi': newLine('In the Justistal wildlife area and on grazed pasture, all year: Bern law.', 'Nell’area faunistica Justistal e sui pascoli con bestiame, tutto l’anno: legge del Canton Berna.'),
  'swiss-obstaldenegg-from-hasle': C('along-forest-from-1-april-31-july-lucerne-law'),
  'swiss-hasli-from-rickenbach': newLine('On public paths and in the Mythen federal reserve, all year: Schwyz and federal law.', 'Sui sentieri pubblici e nella bandita federale Mythen, tutto l’anno: legge del Canton Svitto e legge federale.'),
  'swiss-safierberg-from-turrahus': C('none'), 'swiss-zinols-from-alvaneu': C('none'),
};

// lead.js: lead code or proposed new line per Swiss walk (coordinator, 27 Dec). A code is only as wide as the rule; LINE = no code fits.
'use strict';
// A new wording is looked up by its text in data/trail-lead-lines.json, so the page gets its code (lead-lines-39.py adds the wordings first). Without that file (previews) the wording itself is returned.
const SAME = { 'In the Niesen wildlife area from 1 December to 31 July, and on grazed pasture all year: Bern law.': 'niesen-wildlife-area-1-december-31-july', 'In the Justistal wildlife area and on grazed pasture, all year: Bern law.': 'justistal-reserve-grazed-pasture-all-year-bern-law' };
const file = require('path').join(__dirname, '../../../data/trail-lead-lines.json'), lines = require('fs').existsSync(file) ? require(file).lines : null;
const code = text => { const c = SAME[text] || Object.keys(lines).find(k => lines[k].text === text); if (!c || !lines[c]) throw new Error(`no lead code for: ${text}`); return { leadRule: c }; };
const T = 'On a lead', I = 'Al guinzaglio', newLine = (text, it) => (lines ? code(text) : { leadLine: { title: T, text, it: { title: I, text: it } } }), C = c => ({ leadRule: c });
const BE = C('any-pasture-where-animals-are-grazing-bern-law');
const NIESEN = newLine('In the Niesen wildlife area from 1 December to 31 July, and on grazed pasture all year: Bern law.', 'Nell’area faunistica del Niesen dal 1° dicembre al 31 luglio, e sui pascoli con bestiame tutto l’anno: legge del Canton Berna.');
const by = (o, v, ids) => ids.forEach(i => { o[i] = v; }), R = {};
by(R, BE, [1722728, 3617876, 3618871, 3947258, 4073127, 4238705, 4261118, 4261120, 4589050, 5149857, 5272436, 5272538, 5272540, 12607186, 15345093, 15345469, 10189379]);
by(R, NIESEN, [3047765, 3047779, 3047789, 3881848]);
R[2407584] = newLine('In the Schwarzhorn federal reserve and on grazed pasture, all year: federal and Bern law.', 'Nella bandita federale Schwarzhorn e sui pascoli con bestiame, tutto l’anno: legge federale e del Canton Berna.');
R[3650963] = newLine('In the wildlife rest zone near the top and on grazed pasture, all year: commune rule and Bern law.', 'Nella zona di tranquillità per la fauna vicino alla cima e sui pascoli con bestiame, tutto l’anno: regola del comune e legge del Canton Berna.');
R[3901213] = newLine('In the woods of the Scheibe wildlife area from 1 December to 31 July, and on grazed pasture all year: Bern law.', 'Nei boschi dell’area faunistica Scheibe dal 1° dicembre al 31 luglio, e sui pascoli con bestiame tutto l’anno: legge del Canton Berna.');
module.exports = R;

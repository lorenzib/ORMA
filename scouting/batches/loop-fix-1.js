// Loop correction 1 (24 Dec 2026): 78 live walks of the OSM lanes whose shape or end was wrong.
// The page said "loop" but the drawn line ended far from its start (the OSM roundtrip tag was trusted), or it named a
// place the line never reaches. Checked against the relation and the drawn line of each walk:
//   tb     a one-way path: walked there and back, with the figures measured again; some turn round at a named place
//          before the end of the path, to stay under the length, climb or road limits;
//   close  a real loop with a short gap: drawn closed along mapped paths and lanes, and the page says so;
//   ends   a one-way path that keeps its line and gets the place where the line really ends.
// The facts are corrected in each walk's own batch file; this spec only picks the walks out of their batches.
'use strict';

const list = require('./loop-fix-1/walks.json');
const photos = require('./loop-fix-1/photos.json');

const BY = { ends: 'end corrected', tb: 'shape corrected to there and back', close: 'loop drawn closed' };
const it = n => String(n).replace('.', ',');
const time = min => { const r = Math.round(min / 5) * 5; return `${Math.floor(r / 60)} h${r % 60 ? ` ${String(r % 60).padStart(2, '0')}` : ''}`; };
const colon = min => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;
const list_ = (xs, and) => xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${and} ${xs[xs.length - 1]}`;
const r10 = m => Math.round(m / 10) * 10;
const swap = (o, pairs) => {
  const seen = new Set();
  const go = v => {
    if (typeof v === 'string') return pairs.reduce((s, [a, b], i) => { if (s.includes(a)) seen.add(i); return s.split(a).join(b); }, v);
    if (Array.isArray(v)) return v.map(go);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, go(x)]));
    return v;
  };
  const out = go(o);
  pairs.forEach(([a], i) => { if (!seen.has(i)) throw new Error(`${o.id}: "${a}" is not in the text`); });
  return out;
};

// How the drawn line gets back to its start, where the numbered path stops short of it or runs on past it.
function closing(f) {
  if (f.id === 'apennines-san-lorenzo-round-181') return {
    en: ' The last 270 m or so, through Calenzano back to the church, are on tracks and quiet lanes that are not part of the numbered path.',
    it: ' Gli ultimi 270 m circa, attraverso Calenzano fino alla chiesa, sono su carrarecce e stradine tranquille che non fanno parte del sentiero numerato.',
  };
  if (f.link < 40) return f.cutTail > 150 ? {
    en: ' The waymarks run on past the start: the loop ends where you began.',
    it: ' I segnavia proseguono oltre la partenza: l’anello finisce dove sei partito.',
  } : { en: '', it: '' };
  const m = r10(f.link);
  if (f.link - f.stem < 60) return {
    en: ` The last ${m} m or so go back to the start along the same way you set out on.`,
    it: ` Gli ultimi ${m} m circa tornano alla partenza per la stessa via percorsa all’andata.`,
  };
  const on = f.roads.length;
  return {
    en: ` The waymarks stop short of the start: the last ${m} m or so back to it are ${on ? `along ${list_(f.roads, 'and')}` : 'on mapped paths and lanes'}, off the numbered path.`,
    it: ` I segnavia finiscono poco prima della partenza: gli ultimi ${m} m circa sono ${on ? `lungo ${list_(f.roads, 'e')}` : 'su sentieri e stradine'}, fuori dal sentiero numerato.`,
  };
}

const LITERAL = {
  'fiamignano-osmcai-491-c-le-pacilli': (w, f) => {
    const k = f.km.toFixed(1), k1 = (f.km / 2).toFixed(1), t = time(f.min);
    const figs = `${k} km there and back with ${f.up} m of climb, about ${t}`;
    const figsIt = `${it(k)} km andata e ritorno con ${f.up} m di dislivello, circa ${t}`;
    return { ...w,
      name: 'Colle Pacilli from Settefonti', slug: 'settefonti-to-colle-pacilli', itName: 'Da Settefonti al Colle Pacilli', loop: false,
      gloss: 'CAI path 491 from Settefonti through woods and clearings to Colle Pacilli, and back the same way',
      area: 'Settefonti – Colle Pacilli (Fiamignano, Cicolano)',
      km1: Number(k1), distance: Number(k), elevation: f.up, hours: (f.min / 60).toFixed(2),
      guidance: { ...w.guidance,
        sequence: `Follow the red and white signs for CAI path 491 for ${k1} km to Colle Pacilli. Come back the same way.`,
        switches: 'CAI 491 signs from Settefonti; Colle Pacilli; back the same way.' },
      routeNumbers: 'Follow the red and white signs for CAI path 491 from Settefonti to Colle Pacilli, as the CAI path network numbers it, and come back the same way.',
      shapeNote: `Path 491 runs one way, from Settefonti to Colle Pacilli (${k1} km), and is kept by the Club Alpino Italiano (CAI); no length, climb or time is published for it. ORMA walks it there and back on the same path and measured it on its OSM line: ${figs}.`,
      elevationText: `Measured by ORMA on the OSM line of CAI path 491 (relation 12216979), there and back: ${figs.replace(' there and back', '')} (EU-DEM 25 m, DIN 33466).`,
      terrainDesc: 'A quiet CAI path in the Cicolano: from Settefonti (about 1,133 m) through woods and clearings, up to about 1,471 m and on to Colle Pacilli, then back the same way.',
      tips: `Start at Settefonti: ${k1} km to Colle Pacilli, then the same way back, about ${t} in all with ${f.up} m of climbing, measured by ORMA. It is a long day: turn round earlier if your dog tires.`,
      desc: `CAI path 491 from Settefonti through woods and clearings to Colle Pacilli: ${figs}.`,
      line: { ...w.line, km: Number(k), ascent: f.up, time: colon(f.min) },
      it: { ...w.it,
        gloss: 'il sentiero CAI 491 da Settefonti tra boschi e radure fino al Colle Pacilli, e ritorno per la stessa via',
        desc: `Il sentiero CAI 491 da Settefonti tra boschi e radure fino al Colle Pacilli: ${figsIt}.`,
        tips: `Parti da Settefonti: ${it(k1)} km fino al Colle Pacilli, poi ritorno per la stessa via, circa ${t} in tutto con ${f.up} m di salita, misurate da ORMA. È una giornata lunga: torna indietro prima se il cane è stanco.`,
        terrainDesc: 'Un tranquillo sentiero CAI nel Cicolano: da Settefonti (circa 1.133 m) tra boschi e radure, fino a circa 1.471 m e poi al Colle Pacilli, e ritorno per la stessa via.',
        sequence: `Segui i segnavia bianco-rossi del sentiero CAI 491 per ${it(k1)} km fino al Colle Pacilli. Torna per la stessa via.`,
        switches: 'Segnavia CAI 491 da Settefonti; Colle Pacilli; ritorno per la stessa via.' },
    };
  },
  'prossedi-osmcai-739-fontana-dei-papi-prossedi': (w, f) => loopFigures(w, f, { km: '11.2', up: 499, t: '4 h 10' }, [
    ['towards Fontana dei Papi, Prossedi.', 'round the loop.'], ['in direzione della Fontana dei Papi, Prossedi.', 'lungo l’anello.'],
    ['a fountain at about ', 'a fountain near the start, at about '], ['una fontana a circa ', 'una fontana vicino alla partenza, a circa '],
    ['Le Cimate,,', 'Le Cimate,'],
  ]),
  'foza-osmcai-860-meletta': (w, f) => loopFigures(w, f, { km: '9.3', up: 710, t: '4 h 50' }, [
    ['CAI path 860 towards .', 'CAI path 860.'], ['sentiero CAI 860 in direzione .', 'sentiero CAI 860.'], ['Lora,,', 'Lora,'],
  ]),
};

function loopFigures(w, f, old, more) {
  const k = f.km.toFixed(1), t = time(f.min);
  const { line, comment, hours, ...rest } = w;
  const pairs = [[`${old.km} km`, `${k} km`], [`${it(old.km)} km`, `${it(k)} km`], [`about ${old.t}`, `about ${t}`], [`circa ${old.t}`, `circa ${t}`],
    ...(f.up === old.up ? [] : [[`${old.up} m`, `${f.up} m`]]), ...more];
  return { ...swap(rest, pairs), comment, km1: Number(k), distance: Number(k), elevation: f.up, hours: (f.min / 60).toFixed(2),
    line: { ...line, km: Number(k), ascent: f.up, time: colon(f.min) } };
}

const EXTRA = {
  'apennines-piastra-di-varsi-round-813': w => {
    w.tips = swap(w.tips, [['2.3 km and about 0 m up to Tosca, then the same way back', '2.3 km downhill to Tosca, then the same way back, uphill']]);
    w.it.tips = swap(w.it.tips, [['2,3 km e circa 0 m di salita fino a Tosca, poi ritorno per la stessa via', '2,3 km in discesa fino a Tosca, poi ritorno in salita per la stessa via']]);
    w.comment += ' ORMA walks the first 2.3 km of the path, to Tosca: the whole path there and back climbs more than the limit.';
  },
  'apennines-caprareccia-round-116': w => { w.comment += ' ORMA walks the first 3 km of the path, to the Eremo dell’Acquarella: the whole path there and back climbs more than the limit.'; },
  'tuscany-osm-campigno-percorso-cai-555-taglio-della-regina': w => { w.area = 'Campigno – Taglio della Regina (Marradi)'; },
  // Path 131 also runs from Torpiana to the Foce di Cavagina: this one is path 132, by Costa Cavallara.
  'liguria-osm-torpiana-costa-cavallara-loop': w => { w.name = 'Torpiana to Foce di Cavagina by Costa Cavallara'; w.itName = 'Da Torpiana alla Foce di Cavagina per Costa Cavallara'; w.slug = 'torpiana-to-foce-di-cavagina-by-costa-cavallara'; },
  'tuscany-osm-acqua-zolfina-balze': w => { w.area = 'Acqua Zolfina (Castelfranco Piandiscò)'; },
  'tuscany-osm-biagioni-casoni': w => { w.comment += ' ORMA walks the path as far as Il Puntone: the whole path there and back climbs more than the limit.'; },
  'liguria-osm-san-benedetto-beverino-loop': w => { w.comment += ' ORMA stops 100 m short of the end of the path, to stay under the length limit there and back.'; },
  'tuscany-osm-salutio-loop': w => { w.comment += ' ORMA turns round below Poggio Civitella, 500 m before the end of the path, to stay under the length limit there and back.'; },
  'tuscany-osm-canove-loop': w => { w.comment += ' ORMA walks the path between Canove and Solami only: the rest runs along the SP74.'; },
  'apuane-osm-azzano-cava-delle-cervaiole': w => { w.comment += ' ORMA turns round at the Foce del Giardino: OSM notes the path beyond it as cut by the quarry.'; },
};

const walks = list.map(f => {
  const b = require(`./${f.spec}`);
  let w = b.walks.find(x => x.id === f.id);
  if (!w) throw new Error(`${f.id} is not in ${f.spec}`);
  if (LITERAL[f.id]) w = LITERAL[f.id](w, f);
  const old = w;
  w.source = { ...b.source, ...(w.source || {}), header: () => `${b.source.header(old)}, ${BY[f.act]} 24 Dec 2026` };
  if (f.act === 'close') {
    if (f.shape) w.shape = f.shape;
    const end = closing(f);
    w.guidance = { ...w.guidance, sequence: w.guidance.sequence + end.en };
    w.it.sequence += end.it;
  }
  for (const k of ['gloss', 'desc']) w[k] = w[k].replace('along across', 'across');
  w.terrainDesc = w.terrainDesc.replace('along across', 'across');
  const p = photos[f.id];
  if (p && !(w.photo && w.photo.sourcePage)) {
    const { altIt, creditIt, ...photo } = p;
    w.photo = photo; w.it.alt = altIt; w.it.credit = creditIt; delete w.photoWanted;
  }
  if (EXTRA[f.id]) EXTRA[f.id](w);
  return w;
});

module.exports = {
  batch: 'Loop correction 1 (shape or end of 78 live walks)',
  at: '2026-12-24T18:00:00.000Z',
  source: { ...require('./apennines-osm-1').source, header: undefined },
  countNote: 'no new walks: the shape or the end of 78 live walks is corrected (loop correction 1).',
  // The loops that stay open on purpose (data/loop-gaps.json): how to walk back to the start, in Italian.
  itMore: require('./loop-fix-1/gaps-it.json'),
  corrects: true, // every walk here is live, built by its own batch
  walks,
};

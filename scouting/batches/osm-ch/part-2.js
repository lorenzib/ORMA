// Swiss batch 2 (Valais, Vaud and Fribourg, 26 Dec 2026): parts of long waymarked routes (SchweizMobil 1, 3, 6, 46, 58 and 82, Via Alpina,
// Tour des Muverans, Tour du Val d'Hérens), each from a car park, bus stop or village to a named hut, pass, lake or alp, and back on the same path.
// Lines: the stretch of the OSM relation, chained with no gaps; figures measured by ORMA (swisstopo swissALTI3D heights, DIN 33466).
// Every walk has an openly licensed photo within 500 m of the line or of a named place on it. Left out: La Pierreuse and Vanil Noir (dogs banned),
// Fafleralp (road by permit since the Blatten landslide), Col de Taney (road closed to visitors), Täschalp (access not confirmed), Col de Voré
// (Bern wildlife map not read). Facts: osm-ch/batch-2.json; sentences: osm-ch/lib.js.
'use strict';
const { build } = require('./lib');
const { plainWords } = require('./plain-words');
const facts = require('./batch-2.json');
if (facts.some(f => f.shadeProvisional)) throw new Error('Swiss batch 2: shade is still provisional.');
const RULES = { ...require('./communes.json'), ...require('./communes-2.json') };

const BASE = {
  'CH-VS': {
    en: 'Valais law asks for a lead in villages, beside busy roads and near livestock; elsewhere keep your dog under control.',
    it: 'La legge del Vallese chiede il guinzaglio nei centri abitati, lungo le strade trafficate e vicino al bestiame; altrove tieni il cane sotto controllo.',
    source: 'Valais law on animal protection (LALPA / AGTSchG, SGS 455.1), art. 30: a lead in built-up areas, near schools, play and sports grounds, on public transport and at its stops, in busy public places, beside busy roads, near livestock and where signed; under control elsewhere. The new dog law was sent back by the Grand Conseil on 8 September 2026, so art. 30 still applies',
  },
  'CH-VD': {
    en: 'In the canton of Vaud, dogs must be on a lead in the forest, along its edge and in the meadows beside it from 1 April to 15 July, and in pastures with livestock all year.',
    it: 'Nel Cantone di Vaud il cane va tenuto al guinzaglio nel bosco, ai suoi margini e nei prati vicini dal 1° aprile al 15 luglio, e nei pascoli con bestiame tutto l’anno.',
    source: 'Vaud RLFaune (BLV 922.03.1), art. 7b para. 3–5: a lead in forest, at the forest edge and in the adjoining farm-zone meadows from 1 April to 15 July, in pastures with livestock all year, and in wildlife rest zones and federal reserves; https://www.lexfind.ch/tolv/257542/fr',
  },
  'CH-FR': {
    en: 'In the canton of Fribourg, dogs must be on a lead in the forest from 1 April to 15 July.',
    it: 'Nel Cantone di Friburgo il cane va tenuto al guinzaglio nel bosco dal 1° aprile al 15 luglio.',
    source: 'Canton of Fribourg, dog regulation (RDCh, RSF 725.31), and the forest service’s yearly notice: dogs on a lead in the forest from 1 April to 15 July',
    url: 'https://www.fr.ch/diaf/sfn/actualites/obligation-de-tenir-les-chiens-en-laisse-0', label: 'Canton of Fribourg: dogs on a lead in the forest',
  },
};
const sheet = n => `https://api3.geo.admin.ch/featureattachments/ch.bafu.bundesinventare-jagdbanngebiete/objectsheets/2023revision/nr${n}.pdf`;
const reserve = (n, name) => ({ en: `The walk crosses the ${name} federal hunting reserve: keep your dog on a lead all year.`, it: `Il percorso attraversa la bandita federale di caccia ${name}: tieni il cane al guinzaglio tutto l’anno.`,
  source: `Federal hunting reserve no. ${n} ${name} (geo.admin.ch, ch.bafu.bundesinventare-jagdbanngebiete): dogs on a lead`, url: sheet(n), label: `Federal hunting reserve ${name} (object sheet ${n})` });
const DERB = { en: 'In the Derborence nature reserve dogs must be on a lead and everyone stays on the paths.', it: 'Nella riserva naturale di Derborence il cane va tenuto al guinzaglio e si resta sui sentieri.',
  source: 'Pro Natura, Derborence nature reserve: dogs on a lead, stay on the paths; canton of Valais decision SGS 451.114 (30 March 1961): letting dogs roam is forbidden', url: 'https://www.pronatura.ch/fr/reserve-naturelle-derborence', label: 'Pro Natura: Derborence nature reserve' };
const lex = n => `https://lex.vs.ch/app/de/texts_of_law/${n}`;
const HOPSCH = { en: 'Near the start is the protected Hopschusee moor: dogs must be on a lead there, and nobody may step on the moor.', it: 'Vicino alla partenza c’è la torbiera protetta dell’Hopschusee: lì il cane va tenuto al guinzaglio e non si può camminare sulla torbiera.',
  source: 'Canton of Valais, decision on the protection of the Simplon-Hopschusee moor (SGS 451.328, 19 June 1996): letting dogs run loose and stepping on the moor are forbidden', url: lex('451.328'), label: 'Canton of Valais: Hopschusee moor decision' };
const BARME = { en: 'The path crosses the protected Barme moor: keep your dog on a lead there and stay on the path.', it: 'Il sentiero attraversa la torbiera protetta di Barme: lì tieni il cane al guinzaglio e resta sul sentiero.',
  source: 'Canton of Valais, decision on the protection of the Barme moor (SGS 451.350, 8 June 2011): dogs on a lead, stay on the existing path', url: lex('451.350'), label: 'Canton of Valais: Barme moor decision' };
const ALBRUN = { en: 'In the Albrun nature reserve nobody may step on the moor or the shore plants of the Halsesee: keep your dog on the path with you.', it: 'Nella riserva naturale di Albrun non si può camminare sulla torbiera né sulla vegetazione delle rive dell’Halsesee: tieni il cane con te sul sentiero.',
  source: 'Canton of Valais, decision on the protection of the Albrun moorland, Oxefeld and Blatt (SGS 451.340, 1 December 1999), art. 4: no stepping on the moor or the shore plants of the Halsesee; no lead rule in the text', url: lex('451.340'), label: 'Canton of Valais: Albrun reserve decision' };
const winterRest = (name) => ({ en: 'From 1 December to 15 April the path passes a wildlife rest zone: stay on the signed path with your dog on a lead.', it: 'Dal 1° dicembre al 15 aprile il sentiero passa in una zona di tranquillità per la fauna: resta sul sentiero segnato con il cane al guinzaglio.',
  source: `Wildlife rest zone ${name} (recommended, 1 December to 15 April; geo.admin.ch): signed routes only, dogs on a lead`, url: 'https://www.wildruhezonen.ch/', label: 'Swiss wildlife rest zones' });
const PERCHE = { en: 'Near Perche the path passes a wildlife rest zone: stay on the signed path, as the land beside it is closed while there is snow and from Easter to the end of May.', it: 'Vicino a Perche il sentiero passa in una zona di tranquillità per la fauna: resta sul sentiero segnato, perché il terreno accanto è chiuso quando c’è neve e da Pasqua a fine maggio.',
  source: 'Wildlife rest zone Secteur Perche (nos. 17.2 and 17.3, binding: closed with snow and from Easter to the end of May, except on the permitted paths; geo.admin.ch)', url: 'https://www.vd.ch/environnement/biodiversite-et-paysage/sites-de-protection-de-la-faune-sauvage-et-corridors-a-faune#c2090579', label: 'Canton of Vaud: wildlife protection sites' };
const EXTRA = {
  s001: [reserve(28, 'Grand Muveran')], s002: [reserve(38, 'Haut de Cry/Derborence'), DERB], s003: [reserve(38, 'Haut de Cry/Derborence'), DERB], s015: [reserve(28, 'Grand Muveran')],
  s024: [reserve(38, 'Haut de Cry/Derborence'), DERB], s053: [reserve(36, 'Mauvoisin')], s026: [winterRest('Pra Gra – Arolla (nos. 84 and 85)')], s047: [winterRest('Trient Mont Carraye (no. 120)')], s049: [BARME, winterRest('Barme (no. 131)')], s040: [HOPSCH], s033: [ALBRUN], s045: [PERCHE],
};
const plain = c => c.replace(/’/g, "'");
function dogs(f) {
  const base = BASE[f.region], extra = EXTRA[f.key] || [], sources = [], links = [];
  for (const x of [...extra, base]) { sources.push(x.source); if (x.url) links.push({ label: x.label, url: x.url }); }
  const commune = [];
  for (const c of f.communes) {
    const r = RULES[plain(c)] || RULES[c];
    if (!r) throw new Error(`${f.id}: no dog rule read for ${c}`);
    sources.push(`Commune ${c}: ${[r.article, r.date].filter(Boolean).join(', ') || 'no police regulation with a dog rule found'}: ${r.verdict === 'path-lead' ? 'a lead on the paths' : r.verdict === 'area-lead' ? 'a lead in the built-up area and beside public roads' : r.verdict === 'forest-lead' ? 'a lead in the forest from 1 April to 15 July' : r.verdict === 'village-only' ? 'a lead in the built-up area, control outside' : 'no lead rule for paths found'}`);
    if (r.url) links.push({ label: `Commune ${c}: rules read for dogs`, url: r.url });
    if (r.say) commune.push(r.say);
  }
  // A lead rule for every commune on a Valais walk leaves no "elsewhere" to describe.
  const all = f.region === 'CH-VS' && f.communes.every(c => (RULES[plain(c)] || RULES[c]).verdict === 'path-lead');
  const text = l => [...extra.map(x => x[l]), ...commune.map(x => x[l]), ...(all ? [] : [base[l]])].join(' ');
  return { en: text('en'), it: text('it'), sources, links: [...new Map(links.map(l => [l.url, l])).values()],
    areaNote: 'Federal protected-area layers read on the line (geo.admin.ch, 26 Dec 2026).', communeNote: extra.length || commune.length ? 'a lead rule on this walk, cited' : f.region === 'CH-VS' ? 'lead in built-up areas only' : 'seasonal forest lead, cited' };
}
// What a reserve asks beyond the lead: the lead itself is the walk's leadRule line, first in Your dog, so it is not repeated here.
const STAY = new Map([
  [DERB, { en: 'In the Derborence nature reserve everyone stays on the paths, dogs too', it: 'Nella riserva naturale di Derborence tutti restano sui sentieri, anche i cani' }],
  [HOPSCH, { en: 'Near the start is the protected Hopschusee moor: nobody may step on it, so keep your dog on the path', it: 'Vicino alla partenza c’è la torbiera protetta dell’Hopschusee: non ci si può camminare sopra, quindi tieni il cane sul sentiero' }],
  [BARME, { en: 'The path crosses the protected Barme moor: stay on the path there with your dog', it: 'Il sentiero attraversa la torbiera protetta di Barme: lì resta sul sentiero con il cane' }],
]);
function stayLines(f) {
  return (EXTRA[f.key] || []).filter(x => !/^The walk crosses the .* federal hunting reserve/.test(x.en))
    .map(x => STAY.get(x) || { en: x.en.replace(/\.$/, ''), it: x.it.replace(/\.$/, '') });
}
// The lead line on the page: codes of data/trail-lead-lines.json, only as wide as the rule (share of each line inside its reserve measured 27 Dec 2026).
const LEAD = {
  s000: 'commune', s001: 'commune', s021: 'commune',
  s002: 'all-year-federal-reserve', s003: 'all-year-federal-reserve', s024: 'all-year-federal-reserve',
  s007: 'forest-from-1-april-15-july-fribourg-law', s016: 'forest-from-1-april-15-july-fribourg-law', s014: 'forest-from-1-april-15-july-gypsera-all-year',
  s015: 'grand-muveran-bex-all-year-forest-from-1-april-15-july', s032: 'villeneuve-all-year-forest-from-1-april-15-july',
  s045: 'along-forest-from-1-april-15-july-near-livestock',
  s020: 'villages-near-public-roads-near-livestock', s040: 'hopschusee-visperterminen-all-year-near-livestock',
  s049: 'barme-moor-all-year-villages-near-livestock', s053: 'mauvoisin-reserve-all-year-near-livestock',
};
const leadRule = f => LEAD[f.key] || 'villages-stops-beside-busy-roads-near-livestock-valais-law';
// The OSM route has no operator tag; the route's own website names who keeps it.
const KEEPER = { s001: { name: 'Association du Tour des Muverans', url: 'https://tourdesmuverans.ch/lassociation/', label: 'Association du Tour des Muverans: who keeps the route',
  source: 'Association du Tour des Muverans (founded 1988): with Valrando, Vaud Rando and the communes it looks after the paths, signs and waymarks of the route (its website, read 26 Dec 2026)' } };
const walks = facts.map(f => {
  const w = build(f, { dogs, dir: 'swiss-osm-2', searched: '26 Dec 2026' }), p = f.photo;
  const stay = stayLines(f);
  if (f.key === 's002' || f.key === 's024') stay.unshift({ en: 'A path that branches off near Derborence is closed because of rockfall: keep out of the areas signed as closed.', it: 'Un sentiero che si stacca vicino a Derborence è chiuso per caduta massi: non entrare nelle zone segnalate come chiuse.' });
  if (f.key === 's026') stay.unshift({ en: 'The bridges are taken down for the winter, from late November to the end of May: don’t set out then.', it: 'I ponti vengono smontati per l’inverno, da fine novembre a fine maggio: in quel periodo non partire.' });
  plainWords(f, w, stay);
  w.leadRule = leadRule(f);
  const keeper = KEEPER[f.key];
  if (!f.op && !keeper) throw new Error(`${f.id}: no named keeper`);
  if (keeper) { w.sources = [keeper.source, ...w.sources]; w.links = [{ label: keeper.label, url: keeper.url }, ...w.links]; w.comment = `${w.comment} Keeper: ${keeper.source}.`; }
  return { ...w, source: { publisher: keeper ? `${keeper.name}; line as mapped on OpenStreetMap` : `${f.op === 'Wanderland Schweiz' ? 'SchweizMobil (Wanderland Schweiz)' : f.op}, as mapped on OpenStreetMap` },
    photo: { platform: p.platform, file: p.file, local: `${f.slug}.jpg`, src: `swiss-osm-2/img/${f.slug}.jpg`, creator: p.creator, licence: p.licence, licenceUrl: p.licenceUrl, date: p.date, distance: p.distance, credit: p.credit, alt: p.alt } };
});
module.exports = {
  batch: 'Swiss batch 2 (parts of long waymarked routes in Valais, Vaud and Fribourg)',
  at: '2026-12-26T18:00:00.000Z',
  source: {
    portal: 'the Swiss signposted hiking network on OpenStreetMap', publisher: 'SchweizMobil, Via Alpina, Valrando and the Association du Tour des Muverans, as mapped on OpenStreetMap', operator: 'SchweizMobil',
    authority: 'the body that keeps and waymarks the path, as tagged on the OpenStreetMap route', tag: 'waymarked path', name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the figures are measured by ORMA (swisstopo swissALTI3D, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`, guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`, header: () => 'new-trail Switzerland (Valais, Vaud and Fribourg), waymarked OSM routes batch 2',
  },
  countNote: `with ${walks.length} waymarked walks in Valais, Vaud and Fribourg (Swiss batch 2).`,
  walks,
};

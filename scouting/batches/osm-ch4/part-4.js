// Swiss batch 4 (Valais, Vaud and Fribourg, 28 Dec 2026): more parts of long waymarked routes, each with a photo within 500 m found in the second photo pass.
// Facts: batch-4.json (written by chtable4.py); sentences: lib.js and plain-words.js.
'use strict';
const { build } = require('./lib');
const { plainWords } = require('./plain-words');
const facts = require('./batch-4.json');
if (facts.some(f => f.shadeProvisional)) throw new Error('Swiss batch 4: shade is still provisional.');
const RULES = { ...require('./communes.json'), ...require('./communes-2.json'), ...require('./communes-3.json'), ...require('./communes-4.json') };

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
const winterRest = (name) => ({ en: 'From 1 December to 15 April the path passes a wildlife rest zone: stay on the signed path with your dog on a lead.', it: 'Dal 1° dicembre al 15 aprile il sentiero passa in una zona di tranquillità per la fauna: resta sul sentiero segnato con il cane al guinzaglio.',
  source: `Wildlife rest zone ${name} (recommended, 1 December to 15 April; geo.admin.ch): signed routes only, dogs on a lead`, url: 'https://www.wildruhezonen.ch/', label: 'Swiss wildlife rest zones' });
const FAMELON = { en: 'When there is snow, part of the walk is in the Tour de Famelon wildlife rest zone: stay on the marked route with your dog on a lead.', it: 'Quando c’è neve, una parte del percorso è nella zona di tranquillità per la fauna della Tour de Famelon: resta sul percorso segnato con il cane al guinzaglio.',
  source: 'Wildlife rest zone Tour de Famelon (no. 9.4, binding, when there is snow): marked routes only, dogs on a lead', url: 'https://www.vd.ch/environnement/biodiversite-et-paysage/sites-de-protection-de-la-faune-sauvage-et-corridors-a-faune#c2090579', label: 'Canton of Vaud: wildlife protection sites' };
const GANTER = { en: 'From 1 January to 30 April nobody may walk through the Ganter wildlife rest zone, which the path crosses', it: 'Dal 1° gennaio al 30 aprile nessuno può attraversare a piedi la zona di tranquillità per la fauna Ganter, che il sentiero attraversa',
  source: 'Wildlife rest zone Ganter (no. 1007.0, binding): no entry on foot or on skis from 1 January to 30 April (geo.admin.ch)', url: 'https://www.wildruhezonen.ch/', label: 'Swiss wildlife rest zones' };
const SOREBOIS = { en: 'From 20 November to 15 April the path runs through the Sorebois wildlife rest zone: stay on the signed path with your dog.', it: 'Dal 20 novembre al 15 aprile il sentiero passa nella zona di tranquillità per la fauna Sorebois: resta sul sentiero segnato con il cane.',
  source: 'Wildlife rest zone Sorebois 1 (no. 1011.0, binding, 20 November to 15 April): only pistes, trails and marked routes (geo.admin.ch)', url: 'https://www.wildruhezonen.ch/', label: 'Swiss wildlife rest zones' };
const FERRET = reserve(37, 'Val Ferret/Combe de l’A');
const EXTRA = {
  t014: [winterRest('Les Vernys (no. 58)')], t083: [reserve(28, 'Grand Muveran')],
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
    areaNote: 'Federal protected-area layers read on the line (geo.admin.ch, 28 Dec 2026).', communeNote: extra.length || commune.length ? 'a lead rule on this walk, cited' : f.region === 'CH-VS' ? 'lead in built-up areas only' : 'seasonal forest lead, cited' };
}
// What a reserve asks beyond the lead: the lead itself is the walk's leadRule line, first in Your dog, so it is not repeated here.
const STAY = new Map();
function stayLines(f) {
  return (EXTRA[f.key] || []).filter(x => !/^The walk crosses the .* federal hunting reserve/.test(x.en))
    .map(x => STAY.get(x) || { en: x.en.replace(/\.$/, ''), it: x.it.replace(/\.$/, '') });
}
// The lead line on the page: codes of data/trail-lead-lines.json, only as wide as the rule (share of each line inside its reserve measured 27 Dec 2026).
const LEAD = {
  t018: 'commune', t020: 'along-forest-from-1-april-15-july-near-livestock',
  t011: 'forest-from-1-april-15-july-fribourg-law', t079: 'forest-from-1-april-15-july-fribourg-law', t058: 'forest-from-1-april-15-july-gypsera-all-year',
  t014: 'chalais-all-year-near-livestock', t036: 'ried-brig-all-year-near-livestock', t083: 'all-year-federal-reserve', t072: 'villages-near-public-roads-near-livestock',
  t046: 'along-forest-from-1-april-15-july-near-livestock', t090: 'along-forest-from-1-april-15-july-near-livestock',
};
const leadRule = f => LEAD[f.key] || 'villages-stops-beside-busy-roads-near-livestock-valais-law';
// The OSM route has no operator tag; the route's own website names who keeps it.
const NET = { name: 'the official Swiss network of signposted hiking trails', url: 'https://map.geo.admin.ch/?layers=ch.swisstopo.swisstlm3d-wanderwege', label: 'swisstopo: official signposted hiking trails',
  source: 'Official network of signposted hiking trails (swisstopo swissTLM3D hiking-trail layer, geo.admin.ch), found at 12 of 12 points checked along the line, 28 Dec 2026' };
const KEEPER = { t045: NET, t066: NET };
const walks = facts.map(f => {
  const w = build(f, { dogs, dir: 'swiss-osm-4', searched: '28 Dec 2026' }), p = f.photo;
  const stay = stayLines(f);
  plainWords(f, w, stay);
  w.leadRule = leadRule(f);
  const keeper = KEEPER[f.key];
  if (!f.op && !keeper) throw new Error(`${f.id}: no named keeper`);
  if (keeper) { w.sources = [keeper.source, ...w.sources]; w.links = [{ label: keeper.label, url: keeper.url }, ...w.links]; w.comment = `${w.comment} Keeper: ${keeper.source}.`; }
  return { ...w, source: { publisher: keeper ? `${keeper.name}; line as mapped on OpenStreetMap` : `${f.op === 'Wanderland Schweiz' ? 'SchweizMobil (Wanderland Schweiz)' : f.op}, as mapped on OpenStreetMap` },
    photo: { platform: p.platform, file: p.file, local: `${f.slug}.jpg`, src: `swiss-osm-4/img/${f.slug}.jpg`, creator: p.creator, licence: p.licence, licenceUrl: p.licenceUrl, date: p.date, distance: p.distance, credit: p.credit, alt: p.alt } };
});
module.exports = {
  batch: 'Swiss batch 4 (more parts of long waymarked routes in Valais, Vaud and Fribourg)',
  at: '2026-12-28T18:00:00.000Z',
  source: {
    portal: 'the Swiss signposted hiking network on OpenStreetMap', publisher: 'SchweizMobil, Via Alpina, Valrando and the commune of Obergoms, as mapped on OpenStreetMap', operator: 'SchweizMobil',
    authority: 'the body that keeps and waymarks the path, as tagged on the OpenStreetMap route', tag: 'waymarked path', name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the figures are measured by ORMA (swisstopo swissALTI3D, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`, guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`, header: () => 'new-trail Switzerland (Valais, Vaud and Fribourg), waymarked OSM routes batch 4',
  },
  countNote: `with ${walks.length} waymarked walks in Valais, Vaud and Fribourg (Swiss batch 4).`,
  walks,
};

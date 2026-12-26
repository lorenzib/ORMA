// Swiss batch 1 (waymarked hiking routes in Valais and Vaud, 25 Dec 2026): the yellow-diamond network (Valrando), SchweizMobil
// local routes 131, 133, 185 and 257, and the Heidadorf Visperterminen panorama path, each a named-operator OSM route.
// Lines: OSM relations, chained with no gaps; figures measured by ORMA (swisstopo swissALTI3D heights, DIN 33466).
// L'Ardève joins two Valrando routes that meet at Mayens de l'Ardève; the Sarine walk is the Château-d'Oex–Gérignoz part of route 131.
// Every walk has an openly licensed photo within 500 m of the line or of a named place on it. Held: walks with no photo (photo-wanted list),
// lift-top starts, more than half on lanes, and communes whose dog rules were not read. Facts: osm-ch/batch-1.json; sentences: osm-ch/lib.js.
'use strict';
const { build } = require('./osm-ch/lib');
const facts = require('./osm-ch/batch-1.json');
if (facts.some(f => f.shadeProvisional)) throw new Error('Swiss batch 1: shade is still provisional (on hold, 25 Dec 2026). Measure it with the proven method first.');
const RULES = require('./osm-ch/communes.json');

const VS = {
  en: 'Valais law asks for a lead in villages, beside busy roads and near livestock; elsewhere keep your dog under control.',
  it: 'La legge del Vallese chiede il guinzaglio nei centri abitati, lungo le strade trafficate e vicino al bestiame; altrove tieni il cane sotto controllo.',
  source: 'Valais law on animal protection (LALPA / AGTSchG, SGS 455.1), art. 30: a lead in built-up areas, near schools, play and sports grounds, on public transport and at its stops, in busy public places, beside busy roads, near livestock and where signed; under control elsewhere. The new dog law was sent back by the Grand Conseil on 8 September 2026, so art. 30 still applies',
};
const VD = {
  en: 'In the canton of Vaud, dogs must be on a lead in the forest, along its edge and in the meadows beside it from 1 April to 15 July, and in pastures with livestock all year.',
  it: 'Nel Cantone di Vaud il cane va tenuto al guinzaglio nel bosco, ai suoi margini e nei prati vicini dal 1° aprile al 15 luglio, e nei pascoli con bestiame tutto l’anno.',
  source: 'Vaud RLFaune (BLV 922.03.1), art. 7b para. 3–5: a lead in forest, at the forest edge and in the adjoining farm-zone meadows from 1 April to 15 July, in pastures with livestock all year, and in wildlife rest zones and federal reserves; https://www.lexfind.ch/tolv/257542/fr',
};
const EXTRA = {
  '13237405': { en: 'The walk crosses the Turtmanntal federal hunting reserve: keep your dog on a lead all year.', it: 'Il percorso attraversa la bandita federale di caccia del Turtmanntal: tieni il cane al guinzaglio tutto l’anno.', source: 'Federal hunting reserve no. 40 Turtmanntal, partial protection (geo.admin.ch, ch.bafu.bundesinventare-jagdbanngebiete): dogs on a lead', url: 'https://api3.geo.admin.ch/featureattachments/ch.bafu.bundesinventare-jagdbanngebiete/objectsheets/2023revision/nr40.pdf', label: 'Federal hunting reserve Turtmanntal (object sheet 40)' },
  '14589546': { en: 'Visperterminen asks for a lead on all public roads and paths, all year.', it: 'Visperterminen chiede il guinzaglio su tutte le strade e i sentieri pubblici, tutto l’anno.', source: 'Gemeinde Visperterminen, Polizeireglement (24 November 2004), art. 13: dogs on a lead on public roads, paths and squares, all year' },
  '13350455': { en: 'Along the Sarine the path crosses a wildlife rest zone: from early May to the end of July stay on the signed path with your dog on a lead.', it: 'Lungo la Sarine il sentiero attraversa una zona di tranquillità per la fauna: da inizio maggio a fine luglio resta sul sentiero segnato con il cane al guinzaglio.', source: 'Wildlife rest zone "La Sarine près Château-d’Oex" (no. 3.1, binding, early May to end of July; geo.admin.ch): leisure allowed on the official route networks, dogs on a lead', url: 'https://www.vd.ch/environnement/biodiversite-et-paysage/sites-de-protection-de-la-faune-sauvage-et-corridors-a-faune#c2090579', label: 'Canton of Vaud: wildlife protection sites' },
};
const plain = c => c.replace(/’/g, "'");
function dogs(f) {
  const base = f.region === 'CH-VD' ? VD : VS, x = EXTRA[f.rel], sources = [], links = [];
  if (x) { sources.push(x.source); if (x.url) links.push({ label: x.label, url: x.url }); }
  sources.push(base.source);
  for (const c of f.communes) {
    const r = RULES[plain(c)] || RULES[c];
    if (!r) throw new Error(`${f.id}: no dog rule read for ${c}`);
    sources.push(`Commune ${c}: ${r.article}, ${r.date}: ${r.verdict === 'path-lead' ? 'a lead on the paths' : r.verdict === 'village-only' ? 'a lead in the built-up area, control outside' : 'no lead rule for paths found'}`);
    links.push({ label: `Commune ${c}: rules read for dogs`, url: r.url });
  }
  return { en: [x && x.en, base.en].filter(Boolean).join(' '), it: [x && x.it, base.it].filter(Boolean).join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()],
    areaNote: 'Federal protected-area layers read on the line (geo.admin.ch, 24 Dec 2026).', communeNote: x ? 'a lead rule on this walk, cited' : 'lead in built-up areas only' };
}
const walks = facts.map(f => {
  const w = build(f, { dogs, dir: 'swiss-osm-1', searched: '24 Dec 2026' }), p = f.photo;
  return { ...w, source: { publisher: `${f.op || 'the local signposted network'}, as mapped on OpenStreetMap` },
    photo: { platform: p.platform, ...(p.platform === 'mapillary' ? { key: p.file } : { file: p.file }), local: `${f.slug}.jpg`, src: `swiss-osm-1/img/${f.slug}.jpg`, creator: p.creator, licence: p.licence, licenceUrl: p.licenceUrl, date: p.date, distance: p.distance, credit: p.credit, alt: p.alt } };
});
module.exports = {
  batch: 'Swiss batch 1 (waymarked hiking routes in Valais and Vaud)',
  at: '2026-12-25T12:00:00.000Z',
  source: {
    portal: 'the Swiss signposted hiking network on OpenStreetMap', publisher: 'Valrando and SchweizMobil, as mapped on OpenStreetMap', operator: 'Valrando',
    authority: 'the body that keeps and waymarks the path, as tagged on the OpenStreetMap route', tag: 'waymarked path', name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the figures are measured by ORMA (swisstopo swissALTI3D, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`, guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`, header: () => 'new-trail Switzerland (Valais and Vaud), waymarked OSM routes batch 1',
  },
  countNote: `with ${walks.length} waymarked walks in Valais and Vaud (Swiss batch 1).`,
  walks,
};

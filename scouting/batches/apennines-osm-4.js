// Apennines OSM batch 4 (19 Dec 2026 speed push, lane 5): waymarked OSM/CAI routes in the Umbria–Marche Apennines (San Vicino, Frasassi, Fabriano).
// Pool: the CAI hiking relations of the Catria–Nerone–Furlo ridge and its valleys, chained and measured (EU-DEM 25 m,
// DIN 33466), screened in bulk the osm-west way: one chain with no gap, 1.5–15.5 km and at most 810 m of climb after
// doubling, T3 at most 70 m, tertiary-or-bigger roads under 300 m in all, lanes at most half, a road or car park within
// 200 m of the start, named start and destination, a CAI grade or a keeping body, no overlap of 20 % or more with a live
// walk or another walk of this lane, and under 50 % against the fresh catalogue (dupcheck.py). Parks and reserves
// from the Marche open data (aree protette ufficiali): Gola della Rossa e di Frasassi (lead everywhere, regulation of
// 30 June 2022); Gola del Furlo (zone A ban, zones on paper only), Sasso Simone e Simoncello and every other reserve held.
// Monte Cucco regional park (Umbria; rule never brought into force): any walk touching its communes is held.
// Natura 2000: neither region's measures carry a walker-dog clause (Marche 2025 site sheets, Umbria plans), so a walk
// outside a park carries the national rule.
// Facts per walk: apennines-osm-4.json (made by the lane's mkfacts.py); sentences: osm-west/lib.js.
'use strict';

const { build, NATIONAL_LINK, list } = require('./osm-west/lib');
const facts = require('./apennines-osm-4.json');

const NATIONAL_EN = 'the national rule applies: a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'vale la regola nazionale: guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';
const FRASASSI_LINK = { label: 'Parco Naturale Regionale della Gola della Rossa e di Frasassi: Regolamento del Parco (approved 30 June 2022): dogs on a lead, only on roads and paths', url: 'https://www.parcogolarossa.it/doc-normative/dmdocuments/REG_PARCO_30-06-2022.pdf' };
const MARCHE_AREAS_LINK = { label: 'Regione Marche open data: aree protette ufficiali (parks and reserves)', url: 'https://dati.regione.marche.it/dataset/83ca7c8b-fd6d-4a5e-a81f-692735751c4d' };

function dogs(f) {
  const en = [], it = [], sources = [], links = [NATIONAL_LINK, MARCHE_AREAS_LINK];
  const frasassi = (f.parks || []).some(p => /Frasassi/.test(p));
  if (frasassi) {
    en.push('Keep your dog on a lead for the whole walk: the Gola della Rossa and Frasassi regional park asks for dogs on a lead, on roads and paths only.');
    it.push('Tieni il cane al guinzaglio per tutta la camminata: il Parco regionale della Gola della Rossa e di Frasassi chiede di tenere i cani al guinzaglio, solo su strade e sentieri.');
    sources.push('Parco Naturale Regionale della Gola della Rossa e di Frasassi, Regolamento (approved 30 June 2022): dogs on a lead, on roads and paths only');
    links.push(FRASASSI_LINK);
  } else {
    en.push(`In ${list(f.communes)} ${NATIONAL_EN}.`);
    it.push(`A ${list(f.communes, true)} ${NATIONAL_IT}.`);
  }
  sources.push('Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried');
  sources.push(f.region === 'Umbria'
    ? 'Regione Umbria, Natura 2000 management plans: no measure for walkers’ dogs (only stray and hunting dogs)'
    : 'Regione Marche, Natura 2000 site conservation measures (2025 site sheets): no measure for walkers’ dogs (only guardian, stray and hunting dogs)');
  const areaNote = f.parks.length ? `Parks: ${f.parks.join(', ')}.` : 'No park or reserve on the line (Marche open data; Monte Cucco communes excluded).';
  const communeNote = 'national rule; no commune dog rule used';
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote, communeNote };
}

const walks = facts.map(f => build(f, { dogs, dir: 'apennines-osm-4', searched: '19 Dec 2026' }));

module.exports = {
  batch: 'Apennines OSM batch 4 (waymarked OSM/CAI routes, Umbria–Marche Apennines)',
  at: '2026-12-19T18:09:20Z',
  region: 'apennines',
  source: {
    portal: 'the waymarked path network on OpenStreetMap (CAI paths of the Umbria–Marche Apennines)',
    publisher: 'Club Alpino Italiano (CAI) and the Marche and Umbria path networks, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI)',
    authority: 'the body that keeps and waymarks the path (CAI section, park or commune), as tagged on the OpenStreetMap route',
    tag: 'waymarked path',
    name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the route gives no length, climb or time, so they are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Apennines, waymarked OSM routes batch 4',
  },
  countNote: `with ${walks.length} walks on waymarked OSM/CAI paths in the Umbria–Marche Apennines (San Vicino, Frasassi, Fabriano) (Apennines OSM batch 4).`,
  walks,
};

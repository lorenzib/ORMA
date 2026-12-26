// Apennines OSM batch 5 (24 Dec 2026, lane 5): waymarked OSM/CAI routes in the mountains of southern Umbria, with three walks on the Marche side.
// Pool: the CAI hiking relations of the Valnerina, the Spoleto, Trevi and Foligno mountains and the Amerini and Narni hills,
// chained and measured (EU-DEM 25 m, DIN 33466), screened in bulk the osm-west way: one chain with no gap, 1.5-15.5 km and at
// most 810 m of climb after doubling, T3 at most 70 m, tertiary-or-bigger roads under 300 m in all, lanes at most half, a road
// or car park within 200 m of the start, named start and destination, a CAI grade or a keeping body, no overlap of 20 % or more
// with a live walk or another walk of this lane, and under 50 % against the fresh catalogue (dupcheck.py).
// Photos: 16 walks have an openly licensed photo taken within 500 m of the line, or showing a named place there (searched
// 26 Dec 2026, each viewed at full size); the other 9 show the map (built on 24 Dec, before photos became required).
// Shade: judged by eye on the national aerial photos (MASE/PCN, 2012; 74 of 600 points on the 2006 ones), 24 points per walk;
// a point on a track, gap or wood edge counts half.
// Mountain walks first, low hills a small share (owner, 20 Dec 2026).
// Parks and Natura 2000: official MASE/PCN layers (EUAP, SIC/ZSC/ZPS). Any walk entering a regional park whose dog rule is
// unread (Nera, Tevere, Subasio, Colfiorito) is held. Natura 2000: the region-wide measures carry no walker-dog clause; the
// single plans of the Valnerina, Spoleto and Foligno sites were not found online, and the sources say so.
// Facts per walk: apennines-osm-5.json (made by the lane's mkfacts.py); sentences: osm-west/lib.js.
'use strict';

const { build, NATIONAL_LINK, list } = require('./osm-west/lib');
const facts = require('./apennines-osm-5.json');

const NATIONAL_EN = 'the national rule applies: a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'vale la regola nazionale: guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';
const FRASASSI_LINK = { label: 'Parco Naturale Regionale della Gola della Rossa e di Frasassi: Regolamento del Parco (approved 30 June 2022): dogs on a lead, only on roads and paths', url: 'https://www.parcogolarossa.it/doc-normative/dmdocuments/REG_PARCO_30-06-2022.pdf' };
const MARCHE_AREAS_LINK = { label: 'Regione Marche open data: aree protette ufficiali (parks and reserves)', url: 'https://dati.regione.marche.it/dataset/83ca7c8b-fd6d-4a5e-a81f-692735751c4d' };
const MASE_LINK = { label: 'Ministero dell’Ambiente e della Sicurezza Energetica: official list of protected natural areas (EUAP)', url: 'https://www.mase.gov.it/portale/elenco-ufficiale-delle-aree-naturali-protette' };

function dogs(f) {
  const sellano = (f.communes || []).includes('Visso') && (f.communes || []).includes('Sellano'); // 587 starts in Marche, ends in Umbria
  const en = [], it = [], sources = [], links = sellano ? [NATIONAL_LINK, MASE_LINK, MARCHE_AREAS_LINK] : f.region === 'Umbria' ? [NATIONAL_LINK, MASE_LINK] : [NATIONAL_LINK, MARCHE_AREAS_LINK];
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
  if (f.region === 'Umbria' || sellano) {
    const sites = (f.n2k || []).map(x => `${x.code} ${x.name}`);
    sources.push('Regione Umbria, region-wide Natura 2000 measures (DGR 226/2009): no measure for walkers’ dogs (only hunting-dog training)'
      + (sites.length ? `. The line crosses ${sites.join(', ')}: ${sites.length > 1 ? 'the plans of these sites were' : 'the plan of this site was'} not found online` : ''));
  }
  if (f.region !== 'Umbria') sources.push('Regione Marche, Natura 2000 site conservation measures (2025 site sheets): no measure for walkers’ dogs (only guardian, stray and hunting dogs)');
  const areaNote = f.parks.length ? `Parks: ${f.parks.join(', ')}.` : 'No park or reserve on the line (official MASE/PCN protected-area layer).';
  const communeNote = 'national rule; no commune dog rule used';
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote, communeNote };
}

// The shared sentences say "along through" and "along across" on nearly level paths.
const tidy = v => (typeof v === 'string' ? v.replace(/ along (through|across|past) /g, ' $1 ') : v);
// Points of each walk read on the 2006 photos because the 2012 service failed there.
const FROM_2006 = {"7452773": 5, "7375002": 7, "12165512": 10, "7545357": 11, "7485331": 5, "7577469": 13, "8173588": 1, "8379288": 3, "12210986": 1, "7544867": 10, "12222141": 8};
// Lines cut short of the relation's end, and why.
const TRIMMED = { 12165512: ' Ends at the edge of Patrico, 183 m before the end of the relation: from there the marked track bends round the hamlet beside a shorter path, and the way back would have been drawn on that path. Figures measured on the shortened line.' };
const walks = facts.map(f => build(f, { dogs, dir: 'apennines-osm-5', searched: '24 Dec 2026' }))
  .map(w => Object.assign(w, { gloss: tidy(w.gloss), desc: tidy(w.desc), terrainDesc: tidy(w.terrainDesc),
    comment: w.comment.replace(/Shade (\d+)% on OSM woods\./, (m, n) => `Shade ${n}%, judged on the national aerial photos (${FROM_2006[w.rel] ? `2012, and 2006 for ${FROM_2006[w.rel]} of the points` : '2012'}; 24 points).`) + (TRIMMED[w.rel] || '') }));

module.exports = {
  batch: 'Apennines OSM batch 5 (waymarked OSM/CAI routes, Valnerina and southern Umbria)',
  at: '2026-12-24T18:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the waymarked path network on OpenStreetMap (CAI paths of the Umbrian Apennines)',
    publisher: 'Club Alpino Italiano (CAI) and the Marche and Umbria path networks, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI)',
    authority: 'the body that keeps and waymarks the path (CAI section, park or commune), as tagged on the OpenStreetMap route',
    tag: 'waymarked path',
    name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Apennines, waymarked OSM routes batch 5',
  },
  countNote: `with ${walks.length} walks on waymarked OSM/CAI paths in the Umbrian Apennines (Apennines OSM batch 5).`,
  walks,
};

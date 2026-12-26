// Apennines OSM batch 6 (24 Dec 2026, lane 5): waymarked OSM/CAI routes in the Reggio Emilia, Modena, Bologna and Casentino Apennines.
// Photo first (owner, 24 Dec 2026): every walk has a real, openly licensed photo taken within 500 m of its line, or of a named
// place there; walks that pass everything else but have no usable photo are left out and kept on the lane's photo-wanted list.
// Pool: the CAI hiking relations of the area, chained and measured (EU-DEM 25 m, DIN 33466), screened in bulk the osm-west way:
// one chain with no gap, 1.5-15.5 km and at most 810 m of climb after doubling, T3 at most 70 m, tertiary-or-bigger roads under
// 300 m in all, lanes at most half, a road or car park within 200 m of the start, named start and destination, a CAI grade or a
// keeping body, no overlap of 20 % or more with a live walk or another walk of this lane, under 50 % against the fresh catalogue.
// Parks: official MASE/PCN layer (EUAP). Foreste Casentinesi asks for a lead; the Appennino Tosco-Emiliano park sets no rule for
// walkers' dogs. Natura 2000 from the MASE/PCN layer and the Emilia-Romagna WFS; dog clauses from BURERT 87/2024 Allegato 3.
// Shade: judged by eye on the Emilia-Romagna AGEA 2020 aerial photos, 24 points per walk; a point on a track, gap or wood edge counts half.
// Facts per walk: apennines-osm-6.json (made by the lane's mkfacts.py); sentences: osm-west/lib.js.
'use strict';

const { build, NATIONAL_LINK, list } = require('./osm-west/lib');
const facts = require('./apennines-osm-6.json');

const NATIONAL_EN = 'the national rule applies: a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'vale la regola nazionale: guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';
const PARK_LINK = { label: 'Parco Nazionale delle Foreste Casentinesi: escursioni nel parco (dogs on a lead everywhere; zone A by authorisation only)', url: 'https://www.parcoforestecasentinesi.it/it/news/escursioni-nel-parco' };
const A3_LINK = { label: 'Regione Emilia-Romagna, Misure di conservazione dei siti Natura 2000 (BURERT n. 87 of 25 March 2024), Allegato 3: site-specific measures', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/n-87-del-25-03-2024-parte-seconda/misure-di-conservazione-dei-siti-natura-2000/allegato-3' };
const ER_N2K_LINK = { label: 'Regione Emilia-Romagna, Aree protette e siti Natura 2000 (WFS areeprotette_natura2000)', url: 'https://servizigis.regione.emilia-romagna.it/wfs/areeprotette_natura2000' };

function dogs(f) {
  const en = [], it = [], sources = [], links = [NATIONAL_LINK];
  const leadSites = (f.n2k || []).filter(s => s.dog);
  const otherSites = (f.n2k || []).filter(s => !s.dog);
  if (f.parkLead) {
    en.push('Keep your dog on a lead for the whole walk: the Foreste Casentinesi National Park asks for dogs on a lead everywhere in the park.');
    it.push('Tieni il cane al guinzaglio per tutta la camminata: il Parco Nazionale delle Foreste Casentinesi chiede di tenere i cani al guinzaglio in tutto il parco.');
    sources.push('Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna: dogs on a lead everywhere in the park; zone A only by authorisation (the line is outside zone A)');
    links.push(PARK_LINK);
  }
  if (leadSites.length) {
    const names = list(leadSites.map(s => s.name.replace(/\s+/g, ' ')));
    if (!f.parkLead) {
      en.push(`Keep your dog on a lead on this walk: in the Natura 2000 ${leadSites.length > 1 ? 'sites' : 'site'} ${names} the Emilia-Romagna site measures ask for dogs on a lead.`);
      it.push(`Tieni il cane al guinzaglio su questa camminata: nel${leadSites.length > 1 ? ' siti' : ' sito'} Natura 2000 ${names} le misure di conservazione dell’Emilia-Romagna chiedono di tenere i cani al guinzaglio.`);
    }
    for (const s of leadSites) sources.push(`Regione Emilia-Romagna, Natura 2000 site ${s.code} “${s.name}”, site-specific measures (BURERT n. 87 of 25 March 2024, Allegato 3): ${s.dog[0].slice(0, 240)}`);
    links.push(A3_LINK);
  }
  if (!f.parkLead && !leadSites.length) {
    en.push(`In ${list(f.communes)} ${NATIONAL_EN}.`);
    it.push(`A ${list(f.communes, true)} ${NATIONAL_IT}.`);
  }
  sources.push(`Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried`);
  for (const p of f.parks.filter(p => !/Casentinesi/.test(p))) sources.push(`${p}: no park dog rule (the park sets none for walkers’ dogs)`);
  if (otherSites.length) sources.push(`Natura 2000 on the line with no walker-dog measure in BURERT 87/2024 Allegato 3: ${otherSites.map(s => `${s.code} ${s.name}`).join(', ')}`);
  if (!f.n2k) sources.push('Regione Emilia-Romagna protected areas and Natura 2000 (WFS) and the national MASE/PCN layer: no Natura 2000 site on the line');
  links.push(ER_N2K_LINK);
  const areaNote = [f.parks.length ? `Parks: ${f.parks.join(', ')}.` : 'No park or reserve on the line (Emilia-Romagna WFS and the national MASE/PCN layer).',
    f.n2k ? `Natura 2000: ${f.n2k.map(s => `${s.code}${s.dog ? ' (lead)' : ' (no walker-dog measure)'}`).join(', ')}.` : 'No Natura 2000 site.'].join(' ');
  const communeNote = 'national rule; no commune dog rule used';
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote, communeNote };
}

// The shared sentences say "along through" and "along across" on nearly level paths.
const tidy = v => (typeof v === 'string' ? v.replace(/ along (through|across|past) /g, ' $1 ') : v);
// Short out-and-backs inside a round, each to a named place on the waymarked line.
const SIDE = {
  15916940: [{ km: 5.03, note: 'Out along the ridge to the guidepost by the Passo Belfiore and back, as the waymarked round goes.' }],
  15917036: [{ km: 5.58, note: 'Up to the top of Monte Zuccalone and back, as the waymarked round goes.' }],
  16462613: [{ km: 3.05, note: 'Out to the memorial to Enrico Zambonini and back, as the waymarked round goes.' }, { km: 8.36, note: 'Up to the top of Monte Penna and back, as the waymarked round goes.' }],
};
// A stretch the waymarked round itself uses both ways, declared pass by pass.
const TWICE = {
  15917036: [
    { from: 2.15, to: 2.9, note: 'The path towards Monte Zuccalone on the way out, as the waymarked round goes.' },
    { from: 3.91, to: 4.67, note: 'The same path on the way back, as the waymarked round goes.' },
  ],
};
const walks = facts.map(f => build(f, { dogs, dir: 'apennines-osm-6', searched: '24 Dec 2026' }))
  .map(w => Object.assign(w, SIDE[w.rel] ? { sideTrips: SIDE[w.rel] } : {}, TWICE[w.rel] ? { walkedTwice: TWICE[w.rel] } : {}, { gloss: tidy(w.gloss), desc: tidy(w.desc), terrainDesc: tidy(w.terrainDesc),
    comment: w.comment.replace(/Shade (\d+)% on OSM woods\./, 'Shade $1%, judged on aerial photos (Emilia-Romagna, AGEA 2020; 24 points).') }));

module.exports = {
  batch: 'Apennines OSM batch 6 (waymarked OSM/CAI routes with photos, Emilia-Romagna Apennines)',
  at: '2026-12-24T12:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the waymarked path network on OpenStreetMap (CAI paths of the Emilia-Romagna Apennines)',
    publisher: 'Club Alpino Italiano (CAI) and the Emilia-Romagna path network, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI)',
    authority: 'the body that keeps and waymarks the path (CAI section, park or commune), as tagged on the OpenStreetMap route',
    tag: 'waymarked path',
    name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Apennines, waymarked OSM routes batch 6',
  },
  countNote: `with ${walks.length} walks on waymarked OSM/CAI paths in the Emilia-Romagna Apennines (Apennines OSM batch 6).`,
  walks,
};

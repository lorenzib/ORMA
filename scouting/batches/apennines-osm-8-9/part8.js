// Apennines OSM batch 8 (26-27 Dec 2026, lane 5): waymarked OSM/CAI mountain paths, each kept to its clean stretch between two named places.
// Photo first (owner, 24 Dec 2026): every walk has a real, openly licensed photo taken within 500 m of its line, or of a named place there.
// Pool: CAI routes with a photo near them that failed the first bulk screen on main road or a T3 pitch as mapped end to end. The longest
// stretch without either is used when it starts at a road and ends at a named place; the cut parts are not walked.
// Limits as in batch 8: 1.5-15.5 km and at most 810 m of climb after doubling, main roads under 300 m in all, lanes at most half,
// a CAI grade or a keeping body, under 50 % of the line shared with any live or queued walk.
// Parks: official MASE/PCN layer (EUAP). Corno alle Scale, Frignano, Vena del Gesso and Monti Sibillini ask for a lead (lines checked
// outside the strictest zones of Frignano and Sibillini); the Appennino Tosco-Emiliano park sets no rule for walkers' dogs.
// Shade: judged by eye on aerial photos, 24 points per walk (Emilia-Romagna AGEA 2020; national 2012 and 2006 photos in Marche).
// Facts per walk: facts8.json; sentences: ../osm-west/lib.js.
'use strict';

const { build, NATIONAL_LINK, list } = require('../osm-west/lib');
const facts = require('./facts8.json');
const plainTexts = require('./texts8');

const NATIONAL_EN = 'the national rule applies: a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'vale la regola nazionale: guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';
const PARK_LINK = { label: 'Parco Nazionale delle Foreste Casentinesi: escursioni nel parco (dogs on a lead everywhere; zone A by authorisation only)', url: 'https://www.parcoforestecasentinesi.it/it/news/escursioni-nel-parco' };
const A3_LINK = { label: 'Regione Emilia-Romagna, Misure di conservazione dei siti Natura 2000 (BURERT n. 87 of 25 March 2024), Allegato 3: site-specific measures', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/n-87-del-25-03-2024-parte-seconda/misure-di-conservazione-dei-siti-natura-2000/allegato-3' };
const ER_N2K_LINK = { label: 'Regione Emilia-Romagna, Aree protette e siti Natura 2000 (WFS areeprotette_natura2000)', url: 'https://servizigis.regione.emilia-romagna.it/wfs/areeprotette_natura2000' };

const FRIG_LINK = { label: 'Regione Emilia-Romagna: Piano Territoriale del Parco dell’Alto Appennino Modenese, Norme Tecniche di Attuazione (PDF)', url: 'https://ambiente.regione.emilia-romagna.it/it/parchi-natura2000/consultazione/Programmi-Piani-e-Regolamenti/piani-programmi-e-regolamenti-del-settore-aree-protette/ptp/ptp-appennino-modenese/nta/@@download/file' };
const VENA_LINK = { label: 'Regione Emilia-Romagna, BURERT: Regolamento per la fruizione del Parco regionale della Vena del Gesso Romagnola (Allegato A, art. 12)', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/bollettini-in-lavorazione/gennaio-periodico-parte-seconda-2a-quindicina.2021-01-19.3750957029/approvazione-del-regolamento-per-la-fruizione-del-parco-regionale-della-vena-del-gesso-romagnola-dellente-di-gestione-per-i-parchi-e-la-biodiversita-romagna/allegato-a' };
const SIB_LINK = { label: 'Parco Nazionale dei Monti Sibillini, “Norme sulla conduzione di cani” (D.D. 324 of 18 June 2013, PDF)', url: 'https://www.sibillini.net/attivita/regolamenti/04_attivitaSportive/2013_disposizioneCani.pdf' };
const CERRETO_LINK = { label: 'Appennino Reggiano tourist board: 10 sentieri a Cerreto Laghi (Percorso Viola, to the Bivacco Rosario)', url: 'https://www.appenninoreggiano.it/it/scheda/10-sentieri-cerreto-laghi' };
const MASE_LINK = { label: 'Ministero dell’Ambiente e della Sicurezza Energetica: official list of protected natural areas (EUAP)', url: 'https://www.mase.gov.it/portale/elenco-ufficiale-delle-aree-naturali-protette' };
// Sites whose Allegato 3 measures let dogs use the paths only on a lead and bar them from roaming off the paths.
const LEAD_SITES = { IT4050002: ['Corno alle Scale', 'del Corno alle Scale'], IT4050020: ['Suviana and Brasimone lakes', 'dei Laghi di Suviana e Brasimone'] };

function dogs(f) {
  const en = [], it = [], sources = [], links = [NATIONAL_LINK];
  const has = re => (f.parks || []).some(p => re.test(p));
  const casentino = has(/Casentinesi/), frignano = has(/Alto Appennino Modenese/);
  const site = (f.n2k || []).find(s => LEAD_SITES[s.code]);
  if (casentino) {
    en.push('Keep your dog on a lead for the whole walk: the Foreste Casentinesi National Park asks for dogs on a lead everywhere in the park.');
    it.push('Tieni il cane al guinzaglio per tutta la camminata: il Parco Nazionale delle Foreste Casentinesi chiede di tenere i cani al guinzaglio in tutto il parco.');
    sources.push('Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna: dogs on a lead everywhere in the park; zone A only by authorisation (the line is outside zone A)');
    links.push(PARK_LINK);
  } else if (frignano) {
    en.push('Keep your dog on a lead for the whole walk: the Parco del Frignano allows dogs only on a lead here, and bans them from its strictest zones on the high ridges, so stay on the path.');
    it.push('Tieni il cane al guinzaglio per tutta la camminata: il Parco del Frignano qui ammette i cani solo al guinzaglio e li vieta nelle zone di massima tutela sui crinali, quindi resta sul sentiero.');
    sources.push('Parco regionale dell’Alto Appennino Modenese (Parco del Frignano), Norme Tecniche di Attuazione of the park plan (D.G.R. 3337 of 23 December 1996), art. 9.5: dogs banned in zones A and A1, allowed in zones B and C “solo se tenuti a guinzaglio”; this line lies outside zones A and A1 (checked against the regional zoning layer)');
    links.push(FRIG_LINK);
  } else if (has(/Vena del Gesso/)) {
    en.push('Keep your dog on a lead for the whole walk: the Vena del Gesso Romagnola park asks for dogs on a lead. Stay on the marked path, as the park bans leaving it in its stricter zones.');
    it.push('Tieni il cane al guinzaglio per tutta la camminata: il Parco della Vena del Gesso Romagnola chiede di tenere i cani al guinzaglio. Resta sul sentiero segnato, perché nelle zone più protette il Parco vieta di uscirne.');
    sources.push('Parco regionale della Vena del Gesso Romagnola, Regolamento per la fruizione, art. 12: “I cani devono essere tenuti al guinzaglio”; art. 2: paths open to walkers all year, no leaving the marked paths in zones A and B');
    links.push(VENA_LINK);
  } else if (has(/Sibillini/)) {
    en.push('Keep your dog on a lead for the whole walk: the Monti Sibillini National Park requires a lead everywhere in the park. Stay on the path, as the high ground of the park is zone A, closed to dogs off the park’s routes.');
    it.push('Tieni il cane al guinzaglio per tutta la camminata: il Parco Nazionale dei Monti Sibillini richiede il guinzaglio ovunque nel Parco. Resta sul sentiero, perché le quote alte del Parco sono zona A, chiusa ai cani fuori dai percorsi del Parco.');
    sources.push('Parco Nazionale dei Monti Sibillini, “Norme sulla conduzione di cani” (D.D. 324 of 18 June 2013): dogs always on a lead in the park and banned from zone A except on the park’s own routes; this line lies outside zone A (checked against the park’s zoning map)');
    links.push(SIB_LINK);
  } else if (site) {
    const [n, ni] = LEAD_SITES[site.code];
    en.push(`Keep your dog on a lead for the whole walk: in the ${n} Natura 2000 site dogs may use the paths only on a lead, and must not roam off them.`);
    it.push(`Tieni il cane al guinzaglio per tutta la camminata: nel sito Natura 2000 ${ni} i cani possono percorrere i sentieri solo al guinzaglio e non possono vagare fuori dai sentieri.`);
    sources.push(`Regione Emilia-Romagna, Natura 2000 site ${site.code} “${site.name}”, site-specific measures (BURERT n. 87 of 25 March 2024, Allegato 3): “è consentito percorrere i sentieri con i cani purché tenuti al guinzaglio”, and dogs may not roam off the paths`);
    links.push(A3_LINK);
  } else {
    en.push(`In ${list(f.communes)} ${NATIONAL_EN}.`);
    it.push(`A ${list(f.communes, true)} ${NATIONAL_IT}.`);
  }
  sources.push('Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried');
  for (const p of (f.parks || []).filter(p => /Tosco-Emiliano|Suviana/.test(p))) sources.push(`${p}: no park dog rule (the park sets none for walkers’ dogs)`);
  const other = (f.n2k || []).filter(s => !LEAD_SITES[s.code]);
  if (other.length) sources.push(`Natura 2000 on the line with no walker-dog measure in BURERT 87/2024 Allegato 3: ${other.map(s => `${s.code} ${s.name}`).join(', ')}`);
  if (f.region === 'Marche') sources.push('Regione Marche, Natura 2000 site conservation measures (2025 site sheets): no measure for walkers’ dogs (only guardian, stray and hunting dogs)');
  if (f.rel === 15826259) links.push(CERRETO_LINK);
  links.push(f.region === 'Emilia-Romagna' ? ER_N2K_LINK : MASE_LINK);
  const areaNote = [f.parks.length ? `Parks: ${f.parks.join(', ')}.` : 'No park or reserve on the line (official MASE/PCN protected-area layer).',
    f.n2k ? `Natura 2000: ${f.n2k.map(s => `${s.code}${LEAD_SITES[s.code] ? ' (lead)' : ' (no walker-dog measure)'}`).join(', ')}.` : ''].filter(Boolean).join(' ');
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote, communeNote: 'national rule; no commune dog rule used' };
}

// The shared sentences say "along through" and "along across" on nearly level paths.
const tidy = v => (typeof v === 'string' ? v.replace(/ along (through|across|past) /g, ' $1 ') : v);
// Italian articles the shared sentences miss for these place names.
const IT_FIX = [[/\bal Borgo Tossignano/g, 'a Borgo Tossignano'], [/\b([Dd])al Borgo Tossignano/g, '$1a Borgo Tossignano'], [/\bal Sasso Letroso/g, 'a Sasso Letroso'], [/\ba Grotte di Labante/g, 'alle Grotte di Labante'], [/\bper Grotte di Labante/g, 'per le Grotte di Labante'], [/Ca’(?=Budrio)/g, 'Ca’ '], [/\ba Orrido dei/g, 'all’Orrido dei'], [/\bper Orrido dei/g, 'per l’Orrido dei'], [/\b([Dd])a Diga del/g, '$1alla Diga del'], [/\ba Diga del/g, 'alla Diga del'], [/\ba I Ghiaccioni/g, 'ai Ghiaccioni'], [/\balla Madonna dei Fornelli/g, 'a Madonna dei Fornelli'], [/\bper Passo d/g, 'per il Passo d'], [/\bper Rifugio C/g, 'per il Rifugio C']];
const fixIt = v => (typeof v === 'string' ? IT_FIX.reduce((t, [a, b]) => t.replace(a, b), v) : Array.isArray(v) ? v.map(fixIt) : v);
const AIR = f => (f.region === 'Emilia-Romagna' ? 'Emilia-Romagna, AGEA 2020' : 'national photos, 2012 and 2006');
// Climb and heights: 10 m model (INGV TINITALY), except 24B, 152 and Bivacco Rosario, kept on EU-DEM: no official climb or mapped height backs the 10 m model there.
const TIN = new Set(facts.filter(f => f.tin).map(f => f.rel));
const demText = v => (typeof v === 'string' ? v.replace(/EU-DEM 25 m/g, 'INGV TINITALY 10 m') : Array.isArray(v) ? v.map(demText) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, demText(x)])) : v);
// The walk to the Bivacco Rosario has no path number: say "waymarks", not "signs for the waymarked path".
const plainMarks = w => JSON.parse(JSON.stringify(w)
  .replace(/The red and white signs for the waymarked path start here/g, 'The red and white waymarks start here').replace(/Follow the signs for the waymarked path/g, 'Follow the red and white waymarks').replace(/The waymarked path signs at/g, 'Red and white waymarks at')
  .replace(/Qui partono i segnavia bianco-rossi del sentiero segnato/g, 'Qui partono i segnavia bianco-rossi').replace(/Segui i segnavia del sentiero segnato/g, 'Segui i segnavia bianco-rossi').replace(/Segnavia del sentiero segnato/g, 'Segnavia bianco-rossi'));
const walks = facts.map(f => Object.assign(build(f, { dogs, dir: 'apennines-osm-8-9', searched: '26 Dec 2026' }), { air: AIR(f) }))
  .map(({ air, ...w }) => Object.assign(w, { gloss: tidy(w.gloss), desc: tidy(w.desc), terrainDesc: tidy(w.terrainDesc), itName: fixIt(w.itName),
    it: Object.fromEntries(Object.entries(w.it).map(([k, v]) => [k, k === 'more' ? v : fixIt(v)])),
    comment: w.comment.replace(/Shade (\d+)% on OSM woods\./, `Shade $1%, judged on aerial photos (${air}; 24 points${/24B/.test(w.comment) ? ', the four nearest the start not visible and counted as open' : ''}).`) }))
  .map(w => (TIN.has(w.rel) ? demText(w) : w))
  .map(w => (w.rel === 15826259 ? plainMarks(w) : w))
  .map(w => plainTexts.apply(w))
  // Lead line shown on the page (codes of data/trail-lead-lines.json): the national rule, a park's whole-walk lead, or a Natura 2000 site's.
  .map(w => Object.assign(w, { leadRule: !/^Keep your dog on a lead for the whole walk/.test(w.dogNotes) ? 'national' : /Natura 2000 site/.test(w.dogNotes) ? 'whole-walk' : 'park' }));

module.exports = {
  batch: 'Apennines OSM batch 8 (waymarked OSM/CAI mountain routes with photos)',
  at: '2026-12-26T18:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the waymarked path network on OpenStreetMap (CAI paths of the northern and central Apennines)',
    publisher: 'Club Alpino Italiano (CAI) and the regional path networks, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI)',
    authority: 'the body that keeps and waymarks the path (CAI section, park or commune), as tagged on the OpenStreetMap route',
    tag: 'waymarked path',
    name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the length, climb and time are measured by ORMA (EU-DEM 25 m or INGV TINITALY 10 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Apennines, waymarked OSM routes batch 8',
  },
  countNote: `with ${walks.length} walks on waymarked OSM/CAI paths in the northern and central Apennines (Apennines OSM batch 8).`,
  walks,
};

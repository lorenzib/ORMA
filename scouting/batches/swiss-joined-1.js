// Swiss joined sections batch 1 (27 Dec 2026): each walk joins 2 to 4 neighbouring signposted sections of the official Swiss hiking network,
// because the sections alone start where no bus or car park reaches. Joining was approved by the owner on 27 December 2026; every page names what it joins.
// Every section is an OSM hiking route kept by a hiking association, on the official swisstopo hiking network, with no alpine trail.
// Figures measured by ORMA (swisstopo swissALTI3D heights, DIN 33466); shade judged on swisstopo SWISSIMAGE aerial photos.
// Facts: swiss-joined/batch-1.json; sentences: swiss-joined/lib.js.
'use strict';
const { build, REL } = require('./swiss-joined/lib');
const plain = require('./swiss-joined/plain')(require('./swiss-joined/lib'));
const facts = require('./swiss-joined/batch-1.json');
const LEAD = require('./swiss-joined/lead'); // the short lead line shown first under "Important for your dog"

const BASE = { en: 'Keep your dog on a lead for the whole walk.', it: 'Tieni il cane al guinzaglio per tutto il percorso.' };
const CANTON = {
  BE: { en: 'In Bern, a lead is compulsory on pastures with livestock.', it: 'Nel Canton Berna il guinzaglio è obbligatorio sui pascoli con bestiame.',
    source: 'Kanton Bern, Hundegesetz BSG 916.31 art. 7: a lead on pastures with livestock, at public transport stops and on school, play and sports grounds. No commune rule was found; one may exist.', link: { label: 'Kanton Bern: law collection (BSG 916.31, BSG 922.63)', url: 'https://www.belex.sites.be.ch/' } },
  GL: { en: 'In Glarus, dogs must be on a lead all year in woods and along their edges. Visiting dogs of listed breeds, such as Rottweilers, Dobermanns, German Shepherds and American Staffordshires, also need a muzzle in public.',
    it: 'Nel Canton Glarona il cane va tenuto al guinzaglio tutto l’anno nei boschi e lungo i loro margini. I cani in visita di razze elencate, come Rottweiler, Dobermann, Pastore tedesco e American Staffordshire, devono avere in pubblico anche la museruola.',
    source: 'Kanton Glarus, hunting ordinance VI E/211/2 art. 30 para. 1 (1 January 2026): a lead all year in forest and along its edges; animal welfare law IV G/3/2 art. 31 and veterinary ordinance IX D/633/2 art. 19 and 25a: lead and muzzle in public for listed breeds from outside the canton, unless they hold a permit or a recognised test.',
    link: { label: 'Kanton Glarus: law collection (VI E/211/2, IV G/3/2, IX D/633/2)', url: 'https://gesetze.gl.ch/' } },
  ZG: { en: 'In Zug, dogs must be on a lead in woods and along their edges from 1 April to 31 July.', it: 'Nel Canton Zugo il cane va tenuto al guinzaglio nei boschi e lungo i loro margini dal 1° aprile al 31 luglio.',
    source: 'Kanton Zug, forest law BGS 931.1 as revised on 24 November 2024: a lead in forest and at its edge from 1 April to 31 July; Unterägeri dog regulation (1 January 2024) art. 3–4: the same months.', link: { label: 'Kanton Zug: law collection (BGS 931.1)', url: 'https://bgs.zg.ch/' } },
  LU: { en: 'In Lucerne, dogs must be on a lead in woods and within 50 m of them from 1 April to 31 July.', it: 'Nel Canton Lucerna il cane va tenuto al guinzaglio nei boschi ed entro 50 m da essi dal 1° aprile al 31 luglio.',
    source: 'Kanton Luzern, hunting ordinance SRL 725a § 27: a lead in forest and within 50 m of its edge from 1 April to 31 July. No commune rule was found; one probably exists.', link: { label: 'Kanton Luzern: law collection (SRL 725a)', url: 'https://srl.lu.ch/' } },
  SZ: { en: 'In Schwyz, dogs must be on a lead on public paths and roads all year.', it: 'Nel Canton Svitto il cane va tenuto al guinzaglio sui sentieri e sulle strade pubbliche tutto l’anno.',
    source: 'Kanton Schwyz, SRSZ 546.100 § 2: a lead on public paths and roads, all year. No commune rule was found; one probably exists.', link: { label: 'Kanton Schwyz: law collection (SRSZ 546.100)', url: 'https://www.sz.ch/' } },
  SG: { en: 'In St. Gallen, a lead is required whenever you cannot otherwise control your dog.', it: 'Nel Canton San Gallo il guinzaglio è obbligatorio quando non riesci a controllare il cane in altro modo.',
    source: 'Kanton St. Gallen, dog law sGS 456.1 art. 8–10 (1 January 2020): a lead when the dog cannot otherwise be controlled.', link: { label: 'Kanton St. Gallen: law collection (sGS 456.1)', url: 'https://www.gesetzessammlung.sg.ch/' } },
  UR: { en: 'In Uri, dogs must be on a lead in woods and within 50 m of them from 1 April to 31 July.', it: 'Nel Canton Uri il cane va tenuto al guinzaglio nei boschi ed entro 50 m da essi dal 1° aprile al 31 luglio.',
    source: 'Kanton Uri, hunting ordinance RB 40.3111 art. 28: a lead in forest and within 50 m of its edge from 1 April to 31 July. Spiringen: no commune rule was found; one probably exists.', link: { label: 'Kanton Uri: law collection (RB 40.3111)', url: 'https://rechtsbuch.ur.ch/' } },
  VD: { en: 'In the canton of Vaud, dogs must be on a lead in the forest, along its edge and in the meadows beside it from 1 April to 15 July, and in pastures with livestock all year.', it: 'Nel Canton Vaud il cane va tenuto al guinzaglio nel bosco, lungo i suoi margini e nei prati vicini dal 1° aprile al 15 luglio, e sui pascoli con bestiame tutto l’anno.',
    source: 'Vaud RLFaune (BLV 922.03.1), art. 7b para. 3–5: a lead in forest, at the forest edge and in the adjoining farm-zone meadows from 1 April to 15 July, and in pastures with livestock all year. Gsteig and Ormont-Dessus: no commune rule was found; one may exist.', link: { label: 'Canton of Vaud: wildlife regulation (BLV 922.03.1)', url: 'https://www.lexfind.ch/tolv/257542/fr' } },
  GR: { en: 'Graubünden has no lead law of its own; the commune’s rule and the federal reserve rules apply. Wardens may shoot a dog that kills game.', it: 'Nei Grigioni non c’è una legge cantonale sul guinzaglio: valgono la regola del comune e quelle delle bandite federali. I guardacaccia possono abbattere un cane che uccide selvaggina.',
    source: 'Graubünden has no cantonal lead rule in open country: Veterinärgesetz BR 914.000 art. 64 leaves dog rules to the communes.' },
  NW: { en: 'In Nidwalden, dogs must be on a lead in protected moors, including those at Hohberg and Scheidegg on this walk.', it: 'Nel Canton Nidvaldo il cane va tenuto al guinzaglio nelle torbiere protette, comprese quelle di Hohberg e Scheidegg lungo questo percorso.',
    source: 'Kanton Nidwalden, Biotopschutzverordnung NG 332.11 § 5 para. 2 (as at 1 September 2023): dogs on a lead in protected moors and dry sites, all year; the list names Hohberg-Scheidegg-Seeliboden in Emmetten. Hundegesetz NG 826.3 art. 4 and 7: no dogs loose without supervision; a lead on school and sports grounds.', link: { label: 'Kanton Nidwalden: law collection (NG 332.11, NG 826.3)', url: 'https://gesetze.nw.ch/' } },
};
const COMMUNE = {
  'Davos': { en: 'In Davos, dogs must be on a lead in woodland, wildlife refuges and public parks, all year.', it: 'A Davos il cane va tenuto al guinzaglio nei boschi, nei rifugi della fauna e nei parchi pubblici, tutto l’anno.', source: 'Gemeinde Davos, DRB 32.1 art. 3 (25 February 2020): a lead in woodland, wildlife refuges, public parks and playgrounds, all year.' },
  'Albula/Alvra': { en: 'In Albula/Alvra, dogs may not run loose without supervision, and must be on a lead in public parks and wildlife rest zones.', it: 'Ad Albula/Alvra il cane non può girare libero senza sorveglianza e va tenuto al guinzaglio nei parchi pubblici e nelle zone di tranquillità per la fauna.', source: 'Gemeinde Albula/Alvra, Polizeigesetz art. 14 (1 July 2017): no dogs loose without supervision; a lead on school, play and sports grounds, in public parks, in wildlife rest zones and where the commune says so.' },
  'Bergün Filisur': { en: 'In Bergün Filisur, dogs may not run loose without supervision.', it: 'A Bergün Filisur il cane non può girare libero senza sorveglianza.', source: 'Gemeinde Bergün Filisur, Hundeverordnung: dogs may not run loose without supervision.' },
  'Surses': { en: 'In Surses, dogs must be on a short lead in public squares and wildlife rest zones.', it: 'A Surses il cane va tenuto al guinzaglio corto nelle piazze pubbliche e nelle zone di tranquillità per la fauna.', source: 'Gemeinde Surses, Lescha da pulizeia art. 17 (7 December 2026): a short lead in public squares, playgrounds, sports grounds and wildlife rest zones.' },
  'Trin': { en: 'In Trin, dogs must always be on a lead in the woods.', it: 'A Trin il cane va sempre tenuto al guinzaglio nei boschi.', source: 'Gemeinde Trin, Gemeindepolizeiordnung art. 40, 43 and 45: a lead at all times in the woods.' },
  'Arosa': { en: 'In Arosa, dogs must be on a lead in woods and along their edges, in wildlife rest zones and on grazed land.', it: 'Ad Arosa il cane va tenuto al guinzaglio nei boschi e lungo i loro margini, nelle zone di tranquillità per la fauna e sui pascoli.', source: 'Gemeinde Arosa, Polizeigesetz art. 44 para. 2 (1 December 2024), as stated in the commune’s own leaflet.' },
  'Schmitten (GR)': { source: 'Gemeinde Schmitten (GR): no dog rule found; one probably exists.' },
  'Safiental': { source: 'Gemeinde Safiental: no dog rule found; one probably exists.' },
  'Rheinwald': { source: 'Gemeinde Rheinwald: no dog rule found; one probably exists.' },
  'Emmetten': { source: 'Gemeinde Emmetten: its rule list could not be read; a dog rule probably exists.' },
};
const VEJ = { label: 'Federal ordinance on hunting reserves (VEJ, SR 922.31), art. 5', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1951_1951_1951/de' };
const RESERVE = { 'swiss-steinboden-from-schwandi': 'Kärpf', 'swiss-unteres-bortli-from-kies': 'Kärpf', 'swiss-hasli-from-rickenbach': 'Mythen', 'swiss-aueren-from-hellwald': 'Kärpf' };
const BEZ = { label: 'Kanton Bern: law collection (BSG 922.63, annex 2)', url: 'https://www.belex.sites.be.ch/' }, WRZ = { label: 'Swiss wildlife rest zones', url: 'https://www.wildruhezonen.ch/' };
const SCHW = { en: 'In the Schwändital wildlife rest zone, stay on the marked paths with your dog on a lead from 21 December to 31 March.', it: 'Nella zona di tranquillità per la fauna Schwändital, dal 21 dicembre al 31 marzo, resta sui sentieri segnati con il cane al guinzaglio.',
  source: 'Binding wildlife rest zone Schwändital (no. 3.00), 21 December to 31 March: marked paths only, dogs on a lead (geo.admin.ch, read 27 December 2026).', link: WRZ };
const ZONE = {
  'swiss-aueren-from-hellwald': { en: 'From 1 April to 30 June, the wildlife rest zones on the way may be crossed only on the marked path, with your dog on a lead.', it: 'Dal 1° aprile al 30 giugno le zone di tranquillità per la fauna lungo il percorso si possono attraversare solo sul sentiero segnato, con il cane al guinzaglio.',
    source: 'Binding wildlife rest zones Sedel (no. 29.00) and Mittentaghoren-Gschwämm (no. 28.00), 1 April to 30 June: marked paths only, dogs on a lead (geo.admin.ch, read 27 December 2026).', link: WRZ },
  'swiss-lac-retaud-from-arnensee': { en: 'Near Lac Retaud, the La Palette wildlife rest zone also asks for a lead.', it: 'Vicino al Lac Retaud, anche la zona di tranquillità per la fauna La Palette chiede il guinzaglio.',
    source: 'Binding wildlife rest zone La Palette (no. 14.0), when there is snow: dogs on a lead on the official route (geo.admin.ch, read 27 December 2026).', link: WRZ },
  'swiss-wanigrat-from-matt-schwandital': SCHW, 'swiss-lochegg-from-matt-schwandital': SCHW,
  'swiss-horbuelpass-from-suftene': { en: 'Part of the walk is in the Schüpfenfluh wildlife area, where a lead is compulsory and you must stay on the paths from 1 December to 30 June.', it: 'Una parte del percorso è nell’area di protezione della fauna Schüpfenfluh, dove dal 1° dicembre al 30 giugno il guinzaglio è obbligatorio e bisogna restare sui sentieri.',
    source: 'Kanton Bern, Verordnung über den Wildtierschutz BSG 922.63, annex 2 (as at 1 December 2024), area Schüpfenfluh zones 1a and 1b: dogs on a lead and paths only from 1 December to 30 June.', link: BEZ },
  'swiss-pufel-from-wilerallmi': { en: 'The Justistal is a wildlife area, where a lead is compulsory all year. On its slopes, stay on the marked paths from 1 September to 30 November.', it: 'Il Justistal è un’area di protezione della fauna, dove il guinzaglio è obbligatorio tutto l’anno. Sui suoi versanti, dal 1° settembre al 30 novembre, resta sui sentieri segnati.',
    source: 'Kanton Bern, Verordnung über den Wildtierschutz BSG 922.63, annex 2 (as at 1 December 2024), area Justistal zones 1a and 1b: dogs on a lead, all year; zone 1a marked paths only, 1 September to 30 November.', link: BEZ },
  'swiss-wildspitz-from-fang': { en: 'At the start, the Vorderes Hürital wildlife rest zone asks you to stay on the paths with your dog on a lead all year.', it: 'Alla partenza, la zona di tranquillità per la fauna Vorderes Hürital chiede di restare sui sentieri con il cane al guinzaglio tutto l’anno.',
    source: 'Recommended (not binding) wildlife rest zone Vorderes Hürital (no. 9.9.1), all year: paths only, dogs on a lead (geo.admin.ch, read 27 December 2026).', link: WRZ },
  'swiss-safierberg-from-turrahus': { en: 'From 20 December to 30 April, the wildlife rest zone on the way may be crossed only on the marked path. The walk also passes the Turra nature reserve near the start: stay on the path there.', it: 'Dal 20 dicembre al 30 aprile la zona di tranquillità per la fauna lungo il percorso si può attraversare solo sul sentiero segnato. Vicino alla partenza il percorso passa anche dalla riserva naturale Turra: lì resta sul sentiero.',
    source: 'Binding wildlife rest zone rechte Talseite (no. 123.0), 20 December to 30 April: no entry except on the marked path (geo.admin.ch, read 27 December 2026). Pro Natura reserve Turra: no dog rule of its own was found.', link: WRZ },
};
function dogs(f) {
  const en = [BASE.en], it = [BASE.it], sources = [], links = [];
  for (const c of f.cantons) { const r = CANTON[c]; if (!r) throw new Error(`${f.id}: canton ${c}`); en.push(r.en); it.push(r.it); sources.push(r.source); if (r.link) links.push(r.link); }
  for (const c of f.communes) { const r = COMMUNE[c]; if (!r) continue; if (r.en) { en.push(r.en); it.push(r.it); } sources.push(r.source); }
  const res = RESERVE[f.id], z = ZONE[f.id];
  if (res) { en.push(`The walk enters the ${res} federal hunting reserve, where a lead is required all year.`); it.push(`Il percorso entra nella bandita federale di caccia ${res}, dove il guinzaglio è obbligatorio tutto l’anno.`); sources.push(`${res} federal hunting reserve: VEJ SR 922.31 art. 5 para. 1 lit. c, dogs on a lead, all year.`); links.push(VEJ); }
  if (z) { en.push(z.en); it.push(z.it); sources.push(z.source); if (!links.some(l => l.url === z.link.url)) links.push(z.link); }
  return { en: en.join(' '), it: it.join(' '), sources, links, areaNote: 'Federal reserves, rest zones and trail closures read on the line (geo.admin.ch, 27 Dec 2026).', communeNote: 'dog rules cited' };
}
const SEASON = {
  arnensee: { label: 'Gstaad tourism: the Arnensee road is a toll road in summer and closed to visitors in winter', url: 'https://www.gstaad.ch/planen-buchen/poi/detail/arnensee-uhsopqi9' },
  gaegger: { label: 'SchweizMobil trail closures: the Gäggersteg is closed from 23 November 2026 to 1 May 2027', url: 'https://schweizmobil.ch/' },
  geschloo: { label: 'SchweizMobil trail closures: the path at Geschloo, Schwyz, is closed for forestry work from 10 December 2026 to 28 February 2027', url: 'https://schweizmobil.ch/' },
};
// The sentence that says what is joined. Sections are named end to end when every meeting point has a signpost name; otherwise only the named meeting points are given.
function joined(f) {
  const S = f.sections, ends = S.map(s => s.end), n = S.length, num = ['', '', 'two', 'three', 'four'][n], numIt = ['', '', 'due', 'tre', 'quattro'][n], and = (x, w) => x.length < 2 ? x[0] : `${x.slice(0, -1).join(', ')} ${w} ${x[x.length - 1]}`;
  if (n === 1) return ['The walk follows part of stage 5 of the Tour des Alpes Vaudoises, SchweizMobil route 46.', 'Il percorso segue una parte della tappa 5 del Tour des Alpes Vaudoises, itinerario 46 di SchweizMobil.'];
  if (ends.every(Boolean)) { const p = ends.map((e, i) => `${i ? ends[i - 1] : f.start.name} – ${e}`); const q = ends.map((e, i) => `${i ? ends[i - 1] : (f.start.it || f.start.name)} – ${e}`); return [`The walk joins ${num} neighbouring signposted sections: ${and(p, 'and')}.`, `Il percorso unisce ${numIt} tratti segnati vicini: ${and(q, 'e')}.`]; }
  const m = ends.slice(0, -1).filter(Boolean);
  return m.length ? [`The walk joins ${num} neighbouring signposted sections, with signposts at ${and(m, 'and')} on the way.`, `Il percorso unisce ${numIt} tratti segnati vicini, con segnavia a ${and(m, 'e')} lungo il cammino.`]
    : [`The walk joins ${num} neighbouring signposted sections that meet end to end.`, `Il percorso unisce ${numIt} tratti segnati vicini, uno di seguito all’altro.`];
}
// Said on the page besides the measured cautions.
const EXTRA = { 'swiss-horbuelpass-from-suftene': ['The Gäggersteg on the way is a raised wooden boardwalk, up to 8 m above the ground: keep your dog close', 'Il Gäggersteg lungo il percorso è una passerella di legno rialzata, fino a 8 m da terra: tieni il cane vicino'] };
// Pages behind an access line said on the page.
const ACCESS = { 'swiss-unteres-bortli-from-kies': [{ label: 'glarus24: the Niederental has no access for private cars until the new road opens', url: 'https://www.glarus24.ch/artikel/erschliessung-niderental-gemeinde-konkretisiert-neue-linienfuehrung-2442778' }] };
const walks = facts.map(f => {
  const w0 = build({ ...f, ...(f.seasonMonths ? { season: { months: f.seasonMonths, source: { ...SEASON[f.seasonWhy], accessedAt: '2026-12-27' } } } : {}) }, { dogs, dir: 'swiss-joined-1', searched: '27 Dec 2026' }), p = f.photo, [jEn, jIt] = joined(f), rels = f.sections.map(s => s.rel), w = plain(w0, f, { joined: [jEn, jIt], ...(EXTRA[f.id] ? { hazards: [`${EXTRA[f.id][0]}.`], hazardsIt: [`${EXTRA[f.id][1]}.`] } : {}) });
  const more = rels.slice(1).map(r => ({ label: `OpenStreetMap hiking route (relation ${r}), a joined section`, url: REL(r) }));
  return { ...w, ...LEAD[f.id], shapeNote: `${w.shapeNote} ${jEn}`,
    ...(rels.length < 2 ? {} : { quote: `${w.quote} · joined end to end with ${rels.length > 2 ? 'relations' : 'relation'} ${rels.slice(1).join(', ')}` }),
    comment: w.comment.replace('The line is OSM hiking route ', rels.length < 2 ? `The line is the part between Arnensee and Lac Retaud of OSM hiking route ${rels[0]}. ` : `The line joins ${rels.length} OSM hiking routes end to end (relations ${rels.join(', ')}; owner's approval of 27 Dec 2026). `).replace(/\. +\(relation \d+(, operator [^)]*)?\), /, `, kept by ${f.op}. `),
    links: [...w.links, ...more, ...(ACCESS[f.id] || [])], source: { publisher: `${f.op}, as mapped on OpenStreetMap` },
    photo: { platform: p.platform, file: p.file, local: `${f.slug}.jpg`, src: `swiss-joined-1/img/${f.slug}.jpg`, creator: p.creator, licence: p.licence, licenceUrl: p.licenceUrl, date: p.date, page: p.page, distance: p.distance, credit: p.credit, alt: p.alt } };
});
module.exports = {
  batch: 'Swiss joined sections batch 1 (signposted hiking routes in Bern, Glarus, Schwyz, Lucerne and Graubünden)',
  at: '2026-12-27T12:00:00.000Z',
  source: {
    portal: 'the Swiss signposted hiking network on OpenStreetMap', publisher: 'the cantonal hiking associations and SchweizMobil, as mapped on OpenStreetMap', operator: 'Schweizer Wanderwege',
    authority: 'the body that keeps and waymarks the path, as tagged on the OpenStreetMap route', tag: 'waymarked path', name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the figures are measured by ORMA (swisstopo swissALTI3D, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`, guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`, header: () => 'new-trail Switzerland joined signposted sections batch 1',
  },
  countNote: `with ${walks.length} waymarked walks in northern Switzerland (Swiss joined sections batch 1).`,
  walks, dogs,
};

// Swiss north batch 1 (waymarked hiking routes in Glarus, St. Gallen, Schwyz, Lucerne, Nidwalden and Graubünden, 26 Dec 2026).
// Every walk is an OSM hiking route with a named keeper (SchweizMobil or a hiking association or commune), on the official swisstopo hiking network, with no alpine trail.
// Figures measured by ORMA (swisstopo swissALTI3D heights, DIN 33466); shade judged on swisstopo SWISSIMAGE aerial photos.
// Every walk has an openly licensed photo within 500 m of its line, and a start with an official stop or a mapped car park.
// Held: 31 walks with no access at either end, 15 with an unsettled start, 4 with more than 300 m on bigger roads, 2 with an incomplete line, all of Bern.
// Facts: swiss-north/batch-1.json; sentences: swiss-north/lib.js.
'use strict';
const { build } = require('./swiss-north/lib');
const facts = require('./swiss-north/batch-1.json');
const LEAD = require('./swiss-north/lead'); // the short lead line shown first under "Important for your dog"

const BASE = { en: 'Keep your dog on a lead for the whole walk.', it: 'Tieni il cane al guinzaglio per tutto il percorso.' };
const CANTON = {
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
  'Emmetten': { source: 'Gemeinde Emmetten: its rule list could not be read; a dog rule probably exists.' },
};
// 8646879, 8646885 and 12360191 touch only the Kärpf game-damage perimeter (Wildschadenperimeter), which is not the reserve: no reserve line there.
const RESERVE = { 12345287: 'Kärpf', 12345289: 'Kärpf', 9765379: 'Rauti-Tros', 12427602: 'Rauti-Tros' };
const VEJ = { label: 'Federal ordinance on hunting reserves (VEJ, SR 922.31), art. 5', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1951_1951_1951/de' };
const ZONE = {
  943054: { name: 'Mürtschen and Murgtal', dates: 'from 15 December to 30 April or the end of the ski season',
    en: 'Two wildlife rest zones lie on the way. Murgtal is closed to everyone from 15 December to the end of the ski season. In Mürtschen, stay on the marked paths with your dog on a lead from 21 December to 30 April.',
    it: 'Lungo il percorso ci sono due zone di tranquillità per la fauna. Murgtal è chiusa a tutti dal 15 dicembre alla fine della stagione sciistica. A Mürtschen, dal 21 dicembre al 30 aprile, resta sui sentieri segnati con il cane al guinzaglio.' },
  3914238: { name: 'Scheidegg', dates: '15 December to 15 June',
    en: 'The Scheidegg wildlife rest zone on the way is closed to everyone from 15 December to 15 June.', it: 'La zona di tranquillità per la fauna Scheidegg, lungo il percorso, è chiusa a tutti dal 15 dicembre al 15 giugno.' },
  8335237: { name: 'Got Davains', dates: '20 December to 30 April',
    en: 'From 20 December to 30 April, the Got Davains wildlife rest zone may be crossed only on the marked path.', it: 'Dal 20 dicembre al 30 aprile la zona di tranquillità per la fauna Got Davains si può attraversare solo sul sentiero segnato.' },
  11347309: { name: 'Mittler Nüen', dates: '21 December to 30 June',
    en: 'In the Mittler Nüen wildlife rest zone, stay on the marked paths with your dog on a lead from 21 December to 30 June.', it: 'Nella zona di tranquillità per la fauna Mittler Nüen, dal 21 dicembre al 30 giugno, resta sui sentieri segnati con il cane al guinzaglio.' },
  19714646: { name: 'Arlenwald and Enthalbwald', dates: '20 December to 15 April',
    en: 'Two wildlife rest zones lie on the way from 20 December to 15 April: Arlenwald is closed to everyone, and Enthalbwald may be crossed only on the marked path.',
    it: 'Dal 20 dicembre al 15 aprile lungo il percorso valgono due zone di tranquillità per la fauna: Arlenwald è chiusa a tutti ed Enthalbwald si può attraversare solo sul sentiero segnato.' },
};
// Places on the way with their own dog rule.
const PLACE = { 8682698: { en: 'Stay on the marked path beside the Argseeli moor: people and dogs may not walk on it.', it: 'Resta sul sentiero segnato accanto alla torbiera dell’Argseeli: persone e cani non possono camminarci sopra.',
  source: 'Kanton Uri, Reglement RB 10.5112 art. 8 (moors on the Urnerboden): the fens may be entered only to tend or farm them. The route runs along the edge.', link: { label: 'Kanton Uri: law collection (RB 10.5112)', url: 'https://rechtsbuch.ur.ch/' } },
  17744576: { en: 'Dogs are not allowed in the Caumasee bathing area, so stay on the path outside the fence. Dogs must be on a lead around the Crestasee baths, and the children’s pool and jetty there are closed to dogs.',
  it: 'I cani non possono entrare nel lido del Caumasee: resta sul sentiero fuori dalla recinzione. Nell’area del Crestasee il cane va tenuto al guinzaglio, e la piscina dei bambini e il pontile sono vietati ai cani.',
  source: 'Graubünden Ferien, dog-friendly bathing lakes (read 26 December 2026): no dogs in the Caumasee lido; a lead at the Crestasee, with no dogs in the children’s pool or on the jetty. Gemeinde Flims: no dog rule in its published list of laws; one may exist.',
  link: { label: 'Graubünden Ferien: Hundefreundliche Badeseen', url: 'https://www.graubuenden.ch/de/aktivitaeten/ganzjaehrig/hund/badeseen' } } };

function dogs(f) {
  const en = [BASE.en], it = [BASE.it], sources = [], links = [];
  for (const c of f.cantons) { const r = CANTON[c]; if (!r) throw new Error(`${f.id}: canton ${c}`); if (r.en) { en.push(r.en); it.push(r.it); } sources.push(r.source); if (r.link) links.push(r.link); }
  for (const c of f.communes) { const r = COMMUNE[c]; if (!r) continue; if (r.en) { en.push(r.en); it.push(r.it); } sources.push(r.source); }
  const res = RESERVE[f.rel], z = ZONE[f.rel];
  if (res) { en.push(`The walk crosses the ${res} federal hunting reserve, where a lead is required all year.`); it.push(`Il percorso attraversa la bandita federale di caccia ${res}, dove il guinzaglio è obbligatorio tutto l’anno.`); sources.push(`${res} federal hunting reserve: VEJ SR 922.31 art. 5 para. 1 lit. c, dogs on a lead, all year.`); links.push(VEJ); }
  if (z) { en.push(z.en); it.push(z.it); sources.push(`Binding wildlife rest zone ${z.name}, ${z.dates} (wildlife rest zone layer on geo.admin.ch, read 26 December 2026).`); links.push({ label: 'Swiss wildlife rest zones', url: 'https://www.wildruhezonen.ch/' }); }
  const pl = PLACE[f.rel]; if (pl) { en.push(pl.en); it.push(pl.it); sources.push(pl.source); links.push(pl.link); }
  return { en: en.join(' '), it: it.join(' '), sources, links, areaNote: 'Federal reserves, rest zones and trail closures read on the line (geo.admin.ch, 26 Dec 2026).', communeNote: 'dog rules cited' };
}
const SEASON = {
  zone: f => ({ label: `Wildlife rest zone ${ZONE[f.rel].name}, ${ZONE[f.rel].dates} (wildruhezonen.ch)`, url: 'https://www.wildruhezonen.ch/' }),
  closure: f => ({ label: f.rel === '8682698' ? 'SchweizMobil trail closures: the Fätschbach bridge is closed from 2 November to 30 April' : 'SchweizMobil trail closures: the south shore path of the Klöntalersee is closed in winter', url: 'https://schweizmobil.ch/' }),
};
const walks = facts.map(f => {
  const w = build({ ...f, ...(f.seasonMonths ? { season: { months: f.seasonMonths, source: { ...SEASON[f.seasonWhy](f), accessedAt: '2026-12-26' } } } : {}) }, { dogs, dir: 'swiss-north-1', searched: '26 Dec 2026' }), p = f.photo;
  return { ...w, ...LEAD[f.rel], source: { publisher: `${f.op}, as mapped on OpenStreetMap` },
    photo: { platform: p.platform, file: p.file, local: `${f.slug}.jpg`, src: `swiss-north-1/img/${f.slug}.jpg`, creator: p.creator, licence: p.licence, licenceUrl: p.licenceUrl, date: p.date, page: p.page, distance: p.distance, credit: p.credit, alt: p.alt } };
});
module.exports = {
  batch: 'Swiss north batch 1 (waymarked hiking routes in Glarus, St. Gallen, Schwyz, Lucerne, Nidwalden and Graubünden)',
  at: '2026-12-27T12:00:00.000Z',
  source: {
    portal: 'the Swiss signposted hiking network on OpenStreetMap', publisher: 'the cantonal hiking associations and SchweizMobil, as mapped on OpenStreetMap', operator: 'Schweizer Wanderwege',
    authority: 'the body that keeps and waymarks the path, as tagged on the OpenStreetMap route', tag: 'waymarked path', name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the figures are measured by ORMA (swisstopo swissALTI3D, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`, guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`, header: () => 'new-trail Switzerland (north of the main ridge), waymarked OSM routes batch 1',
  },
  countNote: `with ${walks.length} waymarked walks in northern Switzerland (Swiss north batch 1).`,
  walks, dogs,
};

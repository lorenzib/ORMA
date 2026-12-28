// Swiss Bern batch 1 (waymarked hiking routes in canton Bern, 27 Dec 2026).
// Every walk is an OSM hiking route kept by Berner Wanderwege or a named body, on the official swisstopo hiking network, with no alpine trail.
// Figures measured by ORMA (swisstopo swissALTI3D heights, DIN 33466); shade judged on swisstopo SWISSIMAGE aerial photos.
// Dog rules: Hundegesetz BSG 916.31; wildlife areas in annex 2 of BSG 922.63 (as at 1 December 2024); federal reserves and rest zones on geo.admin.ch.
// Facts: swiss-bern/batch-1.json; sentences: swiss-bern/lib.js.
'use strict';
const { build } = require('./swiss-bern/lib');
const plain = require('./swiss-bern/plain')(require('./swiss-bern/lib'));
const facts = require('./swiss-bern/batch-1.json');
const LEAD = require('./swiss-bern/lead'); // the short lead line shown first under "Important for your dog"
const BASE = { en: 'Keep your dog on a lead for the whole walk.', it: 'Tieni il cane al guinzaglio per tutto il percorso.' };
const BE = { en: 'In Bern, a lead is compulsory on pastures with livestock.', it: 'Nel Canton Berna il guinzaglio è obbligatorio sui pascoli con bestiame.',
  source: 'Kanton Bern, Hundegesetz BSG 916.31 art. 7: a lead on pastures with livestock, at public transport stops and on school, play and sports grounds. No commune rule was found; one may exist.', link: { label: 'Kanton Bern: law collection (BSG 916.31, BSG 922.63)', url: 'https://www.belex.sites.be.ch/' } };
const ANNEX = 'Kanton Bern, Verordnung über den Wildtierschutz BSG 922.63, annex 2 (as at 1 December 2024)';
const NIESEN = { en: 'The walk is in the Niesen wildlife area, where a lead is compulsory from 1 December to 31 July.', it: 'Il percorso è nell’area di protezione della fauna del Niesen, dove il guinzaglio è obbligatorio dal 1° dicembre al 31 luglio.', source: `${ANNEX}, area Niesen: dogs on a lead from 1 December to 31 July.` };
const AREA = {
  3047765: NIESEN, 3047779: NIESEN, 3047789: NIESEN, 3881848: NIESEN, 7447952: NIESEN,
  3901213: { en: 'The upper part is in the Scheibe wildlife area, where a lead is compulsory in the woods from 1 December to 31 July.', it: 'La parte alta è nell’area di protezione della fauna Scheibe, dove il guinzaglio è obbligatorio nei boschi dal 1° dicembre al 31 luglio.', source: `${ANNEX}, area Scheibe: dogs on a lead in the woods from 1 December to 31 July.` },
  2407584: { en: 'The walk touches the Schwarzhorn federal hunting reserve, where a lead is compulsory all year.', it: 'Il percorso tocca la bandita federale di caccia Schwarzhorn, dove il guinzaglio è obbligatorio tutto l’anno.', source: 'Schwarzhorn federal hunting reserve: VEJ SR 922.31 art. 5 para. 1 lit. c, dogs on a lead, all year.', link: { label: 'Federal ordinance on hunting reserves (SR 922.31)', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1951_1951_1951/de' } },
  3650963: { en: 'Near the top, the Tiergarten, Tämperten and Wachthubel wildlife rest zone requires a lead all year, and allows only marked paths from 1 December to 31 March.', it: 'Vicino alla cima, la zona di tranquillità per la fauna Tiergarten, Tämperten e Wachthubel richiede il guinzaglio tutto l’anno e permette solo i sentieri segnati dal 1° dicembre al 31 marzo.', source: 'Binding wildlife rest zone Tiergarten / Tämperten / Wachthubel (no. 1036), Bau- und Zonenreglement Marbach: a lead all year; marked paths only, 1 December to 31 March (geo.admin.ch, read 27 December 2026).', rest: true },
  10189379: { en: 'The Firstweng and Luegenweid wildlife rest zone on the way is closed to everyone from 1 December to 20 April.', it: 'La zona di tranquillità per la fauna Firstweng e Luegenweid lungo il percorso è chiusa a tutti dal 1° dicembre al 20 aprile.', source: 'Binding wildlife rest zone Grindelwald Firstweng-Luegenweid (no. 3), no entry 1 December to 20 April (geo.admin.ch, read 27 December 2026).', rest: true },
};
function dogs(f) {
  const a = AREA[f.rel], links = [BE.link];
  if (a && a.link) links.push(a.link);
  if (a && a.rest) links.push({ label: 'Swiss wildlife rest zones', url: 'https://www.wildruhezonen.ch/' });
  return { en: [BASE.en, BE.en, a && a.en].filter(Boolean).join(' '), it: [BASE.it, BE.it, a && a.it].filter(Boolean).join(' '), sources: [BE.source, a && a.source].filter(Boolean), links,
    areaNote: 'Cantonal wildlife areas, federal reserves, rest zones and trail closures read on the line (27 Dec 2026).', communeNote: 'no commune dog rule found' };
}
const SEASON = {
  zone: { label: 'Wildlife rest zone Firstweng-Luegenweid, closed 1 December to 20 April (wildruhezonen.ch)', url: 'https://www.wildruhezonen.ch/' },
  avalanche: { label: 'SchweizMobil trail closures: the Gimmelwald – Stechelberg trail is closed for avalanches from 8 December to 30 April', url: 'https://schweizmobil.ch/' },
  niesen: { label: 'Niesenbahn: season 2027 from 24 April to 14 November', url: 'https://www.niesen.ch/en/' },
  schynige: { label: 'Jungfrau Railways: the Schynige Platte railway season started on 21 June in 2025', url: 'https://www.jungfrau.ch/en-gb/corporate/news/schynige-platte-railway-season-starts-on-21-june-2025/' },
};
const walks = facts.map(f => {
  const p = f.photo, w = plain(build({ ...f, ...(f.seasonMonths ? { season: { months: f.seasonMonths, source: { ...SEASON[f.seasonWhy], accessedAt: '2026-12-27' } } } : {}) }, { dogs, dir: 'swiss-bern-1', searched: '27 Dec 2026' }), f);
  return { ...w, ...LEAD[f.rel], source: { publisher: `${f.op}, as mapped on OpenStreetMap` },
    photo: { platform: p.platform, file: p.file, local: `${f.slug}.jpg`, src: `swiss-bern-1/img/${f.slug}.jpg`, creator: p.creator, licence: p.licence, licenceUrl: p.licenceUrl, date: p.date, page: p.page, distance: p.distance, credit: p.credit, alt: p.alt } };
});
module.exports = { walks, dogs };

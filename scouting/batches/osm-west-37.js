// OSM west batch 37 (10 Dec 2026 speed push, lane 2): waymarked OSM/CAI routes in the Aosta Valley, Piedmont and Lombardy.
// Trimmed pool (16 Dec 2026): one-way routes too long or too steep whole, walked there and back only to a named place on the line
// (hut, lake, pass, peak, alp, chapel, hamlet) so the walk keeps within 15.5 km and 810 m; figures measured on that part.
// Pool: every hiking relation of the Geofabrik north-west Italy extract (14,156), screened in bulk: officially kept
// (CAI survey, RPE/REI code, an official operator, or a CAI grade on a local/regional network), one chain with no gap,
// 1.5–15.5 km and at most 810 m of climb after doubling, no EE/ferrata grade, T3 at most 70 m, main roads under 300 m,
// lanes at most half, a start a car reaches, top above 600 m, no overlap with a live walk: 2,271 of 14,156. Parks
// whose dog rule bans dogs or is still unread are held. Each walk then had its line drawn by build-board-line on OSM
// paths (dry), roads, shade and grade read on the drawn line, and its figures measured (EU-DEM 25 m, DIN 33466).
// Facts per walk: osm-west/batch-37.json; sentences: osm-west/lib.js; dog rules: osm-west/rules.json.
'use strict';

const { build, fmtKm, NATIONAL_LINK, VDA_LAW_LINK, N2000_LINK, list } = require('./osm-west/lib');
const facts = require('./osm-west/batch-37.json');
const rules = require('./osm-west/rules.json');

const isVda = f => /Aosta/.test(f.region);
const NATIONAL_EN = 'the national rule applies: a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'vale la regola nazionale: guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';
const VDA_EN = '; the Valle d’Aosta regional law 37/2010 also asks for a lead in places open to the public';
const VDA_IT = '; la legge regionale valdostana 37/2010 chiede inoltre il guinzaglio nei luoghi aperti al pubblico';

function dogs(f) {
  const own = f.communes.map(c => [c, rules.communes[c]]).filter(([, r]) => r && /lead|ban|seasonal|muzzle/.test(r.verdict));
  const custody = f.communes.filter(c => rules.communes[c] && rules.communes[c].verdict === 'custody');
  // parent call 16 Dec 2026: a lead rule only for the village or listed places is not a walk rule: national-rule line
  const village = f.communes.filter(c => rules.communes[c] && rules.communes[c].verdict === 'village-only');
  const none = f.communes.filter(c => !own.some(([o]) => o === c) && !custody.includes(c) && !village.includes(c));
  const parks = (f.parkKeys || []).map(k => rules.areas[k]).filter(Boolean);
  const sites = f.n2k || [];
  const STELVIO = ['IT2040044','IT2040001','IT2040002','IT2040004','IT2040008','IT2040009','IT2040010','IT2040014'];
  const siteRules = sites.filter(s => !STELVIO.includes(s.code)).map(s => rules.sites[s.code] && { ...rules.sites[s.code], code: s.code, name: s.name }).filter(Boolean);
  const en = [], it = [], sources = [], links = [NATIONAL_LINK];
  for (const [c, r] of own) { en.push(r.en); it.push(r.it); sources.push(r.en); links.push(r.link); }
  if (none.length) {
    en.push(`${list(none)} ${none.length > 1 ? 'publish' : 'publishes'} no dog rule of its own online, so ${NATIONAL_EN}${isVda(f) ? VDA_EN : ''}.`);
    it.push(`${list(none, true)} non ${none.length > 1 ? 'pubblicano' : 'pubblica'} online un proprio regolamento sui cani, quindi ${NATIONAL_IT}${isVda(f) ? VDA_IT : ''}.`);
    sources.push(`No dog rule found online for ${list(none.map(c => `the Comune di ${c}`))}, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried${isVda(f) ? '. Valle d’Aosta regional law 37/2010, art. 6, also requires a lead in places open to the public' : ''}`);
    if (isVda(f)) links.push(VDA_LAW_LINK);
  }
  if (custody.length) {
    en.push(`${list(custody)}’s own ${custody.length > 1 ? 'rules only ask' : 'rule only asks'} owners to keep dogs under control, so ${NATIONAL_EN}${isVda(f) ? VDA_EN : ''}.`);
    it.push(`${custody.length > 1 ? 'I regolamenti' : 'Il regolamento'} di ${list(custody, true)} ${custody.length > 1 ? 'chiedono' : 'chiede'} solo di tenere i cani sotto controllo, quindi ${NATIONAL_IT}${isVda(f) ? VDA_IT : ''}.`);
    for (const c of custody) { sources.push(`Comune di ${c}: ${rules.communes[c].src}`); if (rules.communes[c].link) links.push(rules.communes[c].link); }
    if (isVda(f)) links.push(VDA_LAW_LINK);
  }
  for (const c of village) {
    const r = rules.communes[c];
    en.push(`${c}’s own lead rule applies only ${r.scopeEn}, not on this walk, so ${NATIONAL_EN}${isVda(f) ? VDA_EN : ''}.`);
    it.push(`Il regolamento di ${c} chiede il guinzaglio solo ${r.scopeIt}, non su questo percorso, quindi ${NATIONAL_IT}${isVda(f) ? VDA_IT : ''}.`);
    sources.push(`${r.en} The rule applies only ${r.scopeEn}, so on this walk the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried${isVda(f) ? '. Valle d’Aosta regional law 37/2010, art. 6, also requires a lead in places open to the public' : ''}`);
    if (r.link) links.push(r.link);
    if (isVda(f)) links.push(VDA_LAW_LINK);
  }
  for (const p of parks) { if (p.verdict === 'lead') { en.push(p.en); it.push(p.it); } sources.push(p.en); links.push(p.link); }
  for (const s of siteRules) { en.push(s.en); it.push(s.it); sources.push(s.en); links.push(s.link); }
  const n2kNone = sites.filter(s => !rules.sites[s.code] && !STELVIO.includes(s.code));
  if (f.stelvio) {
    const zs = Object.entries(f.stelvioZones || {}).filter(([k]) => k !== 'outside').map(([k, m]) => `${k} ${(m / 1000).toFixed(1)} km`).join(', ');
    if (f.stelvio === 'ab') {
      en.push('The walk crosses zone A or B of the Stelvio National Park, inside its Natura 2000 sites. The sites’ rules let dogs into zones A and B only on signed paths from 15 July to 15 September, always on a lead: bring your dog only in those weeks and keep it on a lead the whole way.');
      it.push('Il percorso attraversa la zona A o B del Parco Nazionale dello Stelvio, nei suoi siti Natura 2000. Le misure dei siti ammettono i cani nelle zone A e B solo sui sentieri segnalati dal 15 luglio al 15 settembre, sempre al guinzaglio: porta il cane solo in quelle settimane e tienilo al guinzaglio per tutto il percorso.');
    }
    sources.push(`Parco Nazionale dello Stelvio, Lombardy sector, zoning of the Piano del Parco adopted in 2020 (D.g.r. XI/3087, Tav. G shapefile): the line one way runs ${zs || 'outside the zoned area'}. Regione Lombardia, D.g.r. X/5928 of 30 November 2016, Allegato 1, section 4 (Stelvio Natura 2000 sites): dogs are not to be brought into park zones A and B, except in the valley-floor areas and, from 15 July to 15 September, on signed paths, always on a lead; zones C and D have no dog measure`);
    links.push({ label: 'Regione Lombardia, D.g.r. X/5928/2016: misure di conservazione dei siti Natura 2000 nel Parco Nazionale dello Stelvio', url: 'https://www.regione.lombardia.it/content/dam/rl/canali-tematici-servizi/06-ambiente-e-territorio/05-biodiversita/misure-di-conservazione-zsc-e-sic/allegati/dgr-5928-2016-adozione-misure-conservazione-9-siti-rete-natura-200-nel-parco-dello-stelvio.pdf' },
      { label: 'Parco Nazionale dello Stelvio, Lombardy sector, Piano del Parco adopted 2020: zoning (Tav. G)', url: 'https://lombardia.stelviopark.it/piano-del-parco-2/adozione-piano-del-parco-regione-lombardia/' });
  }
  const regionN2k = rules.n2kRegion[isVda(f) ? 'aosta' : /Piemonte/.test(f.region) ? 'piemonte' : 'lombardia'];
  if (n2kNone.length) { sources.push(`Natura 2000 on the line: ${n2kNone.map(s => `${s.code} ${s.name}`).join(', ')}. ${regionN2k.en}`); links.push(regionN2k.link, N2000_LINK); }
  if (!parks.length) sources.push(`OpenStreetMap protected areas (Geofabrik extract of 10 Dec 2026): no park or reserve on the line`);
  if (Array.isArray(f.n2k) && !f.n2k.length) { sources.push('Regione Lombardia, Rete Natura 2000 layer (SIC/ZSC and ZPS, cartografia.servizirl.it): no Natura 2000 site on the line'); links.push({ label: 'Regione Lombardia, Rete Natura 2000 (geoportale)', url: 'https://www.cartografia.servizirl.it/arcgis2/rest/services/ambiente/Rete_Natura_2000/MapServer' }); }
  if (f.n2k === null) { sources.push(`Natura 2000: ${regionN2k.en} So no Natura 2000 site in the region limits walkers’ dogs`); links.push(regionN2k.link); }
  const areaNote = [parks.length ? `Parks: ${parks.map(p => `${p.name} (${p.verdict})`).join(', ')}.` : 'No park or reserve on the line (OSM protected areas).',
    f.n2k === null ? 'Natura 2000: the regional measures set no walker-dog rule in any site.' : sites.length ? `Natura 2000: ${sites.map(s => `${s.code}${rules.sites[s.code] ? ' (lead)' : ' (no walker-dog measure)'}`).join(', ')}.` : 'No Natura 2000 site.'].join(' ');
  const communeNote = (own.length ? `commune rules: ${own.map(([c, r]) => `${c} ${r.verdict}`).join(', ')}${none.length ? `; none online for ${list(none)}` : ''}` : 'no commune dog rule found online: national rule') + (village.length ? `; village-only lead rule (national line) for ${list(village)}` : '');
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote, communeNote };
}

const REGIONS = (() => { const r = new Set(facts.map(f => /Aosta/.test(f.region) ? 'the Aosta Valley' : /Piemonte/.test(f.region) ? 'Piedmont' : 'Lombardy')); return ['the Aosta Valley', 'Piedmont', 'Lombardy'].filter(x => r.has(x)); })();
const REG = REGIONS.length > 1 ? `${REGIONS.slice(0, -1).join(', ')} and ${REGIONS[REGIONS.length - 1]}` : REGIONS[0];
const PUBLISHER = f => `Club Alpino Italiano (CAI) and the regional path network (${/Aosta/.test(f.region) ? 'Valle d’Aosta path register' : /Piemonte/.test(f.region) ? 'Rete del Patrimonio Escursionistico del Piemonte' : 'Rete Escursionistica Lombarda'}), as mapped on OpenStreetMap`;
// Trimmed walks (16 Dec 2026): the relation runs on past the turnaround; ORMA walks only its first part, there and back.
const trimFix = (f, w) => {
  if (!f.trim) return w;
  const m = w.shapeNote.match(/^(.*) runs one way, from (.*) to (.*) \(([\d.,]+ km)\)\. ORMA walks it there and back on the same path: /);
  if (!m) throw new Error('trimFix: shapeNote shape changed for ' + f.id);
  const shapeNote = w.shapeNote.replace(m[0], `${m[1]} runs on past ${m[3]} (${fmtKm(f.trim.fullKm1)} km one way in all). ORMA walks only its first part, from ${m[2]} to ${m[3]} (${m[4]}), and back on the same path: `);
  const comment = w.comment.replace(/, (\d+(?:\.\d+)?) km one way, chained/, `, ${fmtKm(f.trim.fullKm1)} km one way in all; ORMA uses its first ${fmtKm(f.km1)} km, to ${f.dest.name} (a named place on the line), chained`);
  return { ...w, shapeNote, comment };
};
const roadFix = (f, w) => {
  if (!f.roadcut) return w;
  const a = 'ORMA walks it there and back on the same path: ';
  if (f.trim) {
    const b = 'ORMA walks only its first part, from ';
    if (f.roadcut.walkEnd !== 'start' || !w.shapeNote.includes(b)) throw new Error('roadFix (trimmed): unexpected shape for ' + f.id);
    return { ...w, shapeNote: w.shapeNote.replace(b, `Its first ${fmtKm(f.roadcut.cutKm)} km run along a main road, so ORMA starts where the path leaves the road. ${b}`),
      comment: `${w.comment} Road cut: the relation's first ${fmtKm(f.roadcut.cutKm)} km follow a tertiary-or-bigger road (OSM class) and are left out of the walk.` };
  }
  if (!w.shapeNote.includes(a)) throw new Error('roadFix: shapeNote shape changed for ' + f.id);
  const where = f.roadcut.walkEnd === 'start' ? `its first ${fmtKm(f.roadcut.cutKm)} km, along a main road, so the walk starts where the path leaves the road` : `its last ${fmtKm(f.roadcut.cutKm)} km, along a main road, so the walk turns back where the path meets the road`;
  return { ...w, shapeNote: w.shapeNote.replace(a, `The waymarked route is ${fmtKm(f.roadcut.fullKm1)} km one way in all; ORMA leaves out ${where}, and walks the rest there and back on the same path: `),
    comment: `${w.comment} Road cut: the relation's ${f.roadcut.walkEnd === 'start' ? 'first' : 'last'} ${fmtKm(f.roadcut.cutKm)} km follow a tertiary-or-bigger road (OSM class) and are left out of the walk.` };
};
const loopFix = (f, w) => {
  if (!f.loop || (f.osmName || '').trim()) return w;
  const bad = `${f.start.name} – ${f.start.name}`, good = `Hiking route ${f.ref || f.rel} (loop)`;
  const fix = x => typeof x === 'string' ? x.split(bad).join(good) : Array.isArray(x) ? x.map(fix) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, fix(v)])) : x;
  return fix(w);
};
const unreadFix = (f, w) => {
  if (!f.unreadableCommunes || !f.unreadableCommunes.length) return w;
  return { ...w, comment: `${w.comment} Commune regulation not readable online: ${f.unreadableCommunes.join(', ')} (Albo Pretorio and regulations page tried, 19 Dec 2026), so the national dog line applies; the walk enters no park, reserve, lakeshore or beach.` };
};
const walks = facts.map(f => { const w = unreadFix(f, loopFix(f, roadFix(f, trimFix(f, build(f, { dogs, dir: 'osm-west-37', searched: '16 Dec 2026' }))))); return { ...w, source: { ...(w.source || {}), publisher: PUBLISHER(f) } }; });

module.exports = {
  batch: `OSM west batch 37 (waymarked OSM/CAI routes, ${REG.replace('the ', '')})`,
  at: '2026-12-10T22:00:00.000Z',
  source: {
    portal: 'the waymarked path network on OpenStreetMap (CAI and regional path registers)',
    publisher: 'Club Alpino Italiano (CAI) and the regional path networks (Rete del Patrimonio Escursionistico del Piemonte; Valle d’Aosta path register), as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI)',
    authority: 'the body that keeps and waymarks the path (CAI section, commune or region), as tagged on the OpenStreetMap route',
    tag: 'waymarked path',
    name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and no register gives a length, climb or time for the path, so they are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => `new-trail ${REG.replace('the ', '')}, waymarked OSM routes batch 37`,
  },
  countNote: `with ${walks.length} walks on waymarked OSM/CAI paths in ${REG} (OSM west lane, batch 37).`,
  walks,
};

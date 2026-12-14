// OSM west batch 18 (10 Dec 2026 speed push, lane 2): waymarked OSM/CAI routes in the Aosta Valley, Piedmont and Lombardy.
// Pool: every hiking relation of the Geofabrik north-west Italy extract (14,156), screened in bulk: officially kept
// (CAI survey, RPE/REI code, an official operator, or a CAI grade on a local/regional network), one chain with no gap,
// 1.5–15.5 km and at most 810 m of climb after doubling, no EE/ferrata grade, T3 at most 70 m, main roads under 300 m,
// lanes at most half, a start a car reaches, top above 600 m, no overlap with a live walk: 2,271 of 14,156. Parks
// whose dog rule bans dogs or is still unread are held. Each walk then had its line drawn by build-board-line on OSM
// paths (dry), roads, shade and grade read on the drawn line, and its figures measured (EU-DEM 25 m, DIN 33466).
// Facts per walk: osm-west/batch-18.json; sentences: osm-west/lib.js; dog rules: osm-west/rules.json.
'use strict';

const { build, NATIONAL_LINK, VDA_LAW_LINK, N2000_LINK, list } = require('./osm-west/lib');
const facts = require('./osm-west/batch-18.json');
const rules = require('./osm-west/rules.json');

const isVda = f => /Aosta/.test(f.region);
const NATIONAL_EN = 'the national rule applies: a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_IT = 'vale la regola nazionale: guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito';
const VDA_EN = '; the Valle d’Aosta regional law 37/2010 also asks for a lead in places open to the public';
const VDA_IT = '; la legge regionale valdostana 37/2010 chiede inoltre il guinzaglio nei luoghi aperti al pubblico';

function dogs(f) {
  const own = f.communes.map(c => [c, rules.communes[c]]).filter(([, r]) => r && /lead|ban|seasonal|muzzle/.test(r.verdict));
  const custody = f.communes.filter(c => rules.communes[c] && rules.communes[c].verdict === 'custody');
  const none = f.communes.filter(c => !own.some(([o]) => o === c) && !custody.includes(c));
  const parks = (f.parkKeys || []).map(k => rules.areas[k]).filter(Boolean);
  const sites = f.n2k || [];
  const siteRules = sites.map(s => rules.sites[s.code] && { ...rules.sites[s.code], code: s.code, name: s.name }).filter(Boolean);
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
  for (const p of parks) { if (p.verdict === 'lead') { en.push(p.en); it.push(p.it); } sources.push(p.en); links.push(p.link); }
  for (const s of siteRules) { en.push(s.en); it.push(s.it); sources.push(s.en); links.push(s.link); }
  const n2kNone = sites.filter(s => !rules.sites[s.code]);
  const regionN2k = rules.n2kRegion[isVda(f) ? 'aosta' : /Piemonte/.test(f.region) ? 'piemonte' : 'lombardia'];
  if (n2kNone.length) { sources.push(`Natura 2000 on the line: ${n2kNone.map(s => `${s.code} ${s.name}`).join(', ')}. ${regionN2k.en}`); links.push(regionN2k.link, N2000_LINK); }
  if (!parks.length) sources.push(`OpenStreetMap protected areas (Geofabrik extract of 10 Dec 2026): no park or reserve on the line`);
  if (Array.isArray(f.n2k) && !f.n2k.length) { sources.push('Regione Lombardia, Rete Natura 2000 layer (SIC/ZSC and ZPS, cartografia.servizirl.it): no Natura 2000 site on the line'); links.push({ label: 'Regione Lombardia, Rete Natura 2000 (geoportale)', url: 'https://www.cartografia.servizirl.it/arcgis2/rest/services/ambiente/Rete_Natura_2000/MapServer' }); }
  if (f.n2k === null) { sources.push(`Natura 2000: ${regionN2k.en} So no Natura 2000 site in the region limits walkers’ dogs`); links.push(regionN2k.link); }
  const areaNote = [parks.length ? `Parks: ${parks.map(p => `${p.name} (${p.verdict})`).join(', ')}.` : 'No park or reserve on the line (OSM protected areas).',
    f.n2k === null ? 'Natura 2000: the regional measures set no walker-dog rule in any site.' : sites.length ? `Natura 2000: ${sites.map(s => `${s.code}${rules.sites[s.code] ? ' (lead)' : ' (no walker-dog measure)'}`).join(', ')}.` : 'No Natura 2000 site.'].join(' ');
  const communeNote = own.length ? `commune rules: ${own.map(([c, r]) => `${c} ${r.verdict}`).join(', ')}${none.length ? `; none online for ${list(none)}` : ''}` : 'no commune dog rule found online: national rule';
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote, communeNote };
}

const REGIONS = (() => { const r = new Set(facts.map(f => /Aosta/.test(f.region) ? 'the Aosta Valley' : /Piemonte/.test(f.region) ? 'Piedmont' : 'Lombardy')); return ['the Aosta Valley', 'Piedmont', 'Lombardy'].filter(x => r.has(x)); })();
const REG = REGIONS.length > 1 ? `${REGIONS.slice(0, -1).join(', ')} and ${REGIONS[REGIONS.length - 1]}` : REGIONS[0];
const PUBLISHER = f => `Club Alpino Italiano (CAI) and the regional path network (${/Aosta/.test(f.region) ? 'Valle d’Aosta path register' : /Piemonte/.test(f.region) ? 'Rete del Patrimonio Escursionistico del Piemonte' : 'Rete Escursionistica Lombarda'}), as mapped on OpenStreetMap`;
const walks = facts.map(f => { const w = build(f, { dogs, dir: 'osm-west-18', searched: '10 Dec 2026' }); return { ...w, source: { ...(w.source || {}), publisher: PUBLISHER(f) } }; });

module.exports = {
  batch: `OSM west batch 18 (waymarked OSM/CAI routes, ${REG.replace('the ', '')})`,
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
    header: () => `new-trail ${REG.replace('the ', '')}, waymarked OSM routes batch 18`,
  },
  countNote: `with ${walks.length} walks on waymarked OSM/CAI paths in ${REG} (OSM west lane, batch 18).`,
  walks,
};

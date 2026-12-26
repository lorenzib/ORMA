// OSM French Alps batch 8 (speed push of 10 Dec 2026, lane 2 continued): waymarked FFRandonnée / département routes in
// Haute-Savoie, Savoie, Isère, Hautes-Alpes and the Ubaye–Haut-Verdon corner of Alpes-de-Haute-Provence.
// Pool: every hiking relation of the Geofabrik Rhône-Alpes and PACA extracts, screened in bulk: officially kept (a GR,
// an official operator, a board page of the commune or tourist office, or a yellow département signpost network
// segment), one chain with no gap, 1.5–15.5 km and at most 810 m of climb after doubling, main roads under 300 m,
// lanes at most half, a start a car reaches, a named start and end, no overlap with a live walk: 456 of 1,101. Each
// walk had its line drawn by build-board-line on OSM paths (dry), roads, shade and grade read on the drawn line, and its
// figures measured (EU-DEM 25 m, DIN 33466).
// Held: national-park cores, nature reserves (R8/RNR), biotope (APB) and biological reserves, ENS sites with a dog
// ban or with no read dog rule, communes whose own order wasn't read or bans dogs in places (area bans and seasonal
// alpage bans are held until each line is checked against the named alpages), and walks the coast lane claims.
// Dog lines: only restrictive rules (owner rule): a commune's own lead order, cited, and the Isère ENS lead rule.
// Communes with no order of their own, or only village rules, give no line; the national rule of 16 March 1955 is an
// off-path rule and gives no line either.
// Facts per walk: osm-fr/batch-8.json; sentences: osm-fr/lib.js.
'use strict';

const { build, list, fmtKm } = require('./osm-fr/lib');
const facts = require('./osm-fr/batch-8.json');

const ENS_LINK = { label: 'Département de l’Isère, open data: Espaces naturels sensibles ouverts au public (dog conditions per site)', url: 'https://www.data.gouv.fr/datasets/62a289fa33fdc2bde0364d8a' };

function dogs(f) {
  const rules = f.communeRules;
  const lead = Object.entries(rules).filter(([, r]) => r.verdict === 'lead');
  const quiet = Object.entries(rules).filter(([, r]) => r.verdict !== 'lead');
  const en = [], it = [], sources = [], links = [];
  for (const [c, r] of lead) {
    en.push(r.en); it.push(r.it); sources.push(r.en);
    if (r.url) links.push({ label: `Commune de ${c}: municipal order on dogs`, url: r.url });
  }
  if (f.dogRule) {
    en.push(f.dogRuleLine); it.push(f.dogRuleLineIt); sources.push(`${f.dogRuleOperator}: ${f.dogRuleLine}`);
    links.push({ label: f.dogRuleOperator, url: f.dogRuleUrl });
  }
  for (const e of f.ens || []) {
    en.push(`The walk crosses the Isère sensitive natural area (ENS) ${e.name}, where dogs must be kept on a lead.`);
    it.push(`Il percorso attraversa l’area naturale sensibile (ENS) dell’Isère ${e.name}, dove i cani vanno tenuti al guinzaglio.`);
    sources.push(e.en); links.push(ENS_LINK);
  }
  if (quiet.length) {
    const none = quiet.filter(([, r]) => r.verdict === 'none-found').map(([c]) => c);
    const village = quiet.filter(([, r]) => r.verdict === 'village-only').map(([c]) => c);
    const clear = quiet.filter(([, r]) => r.verdict === 'area-not-entered' && !f.dogRule).map(([c, r]) => [c, r]);
    for (const [c, r] of clear) sources.push(`${r.en} This walk stays clear of those places (named OSM features measured against the line, 15 Dec 2026), so it gives no line`);
    if (none.length) sources.push(`No municipal dog order found online for ${list(none.map(c => `the Commune de ${c}`))} (commune site and published orders read, 14–15 Dec 2026). The national rule (arrêté of 16 March 1955) only concerns dogs off the forest paths, so it gives no line`);
    if (village.length) sources.push(`${list(village.map(c => `Commune de ${c}`))}: dog orders cover only streets, public places and fouling in the village, not the paths`);
    for (const [c, r] of quiet) if (r.url) links.push({ label: `Commune de ${c}: published orders read for dogs`, url: r.url });
  }
  const parks = f.parks || [];
  sources.push(parks.length ? `Protected areas on the line (IGN Géoplateforme layers): ${parks.join(', ')}; none has a walker-dog rule (regional nature parks and national-park outer zones set none)` : 'IGN Géoplateforme protected-area layers (national parks, nature reserves, biotope orders, game reserves): none on the line');
  if (!(f.ensNames || []).length) sources.push('Espaces naturels sensibles (département layers of Isère, Haute-Savoie, Hautes-Alpes and Alpes-de-Haute-Provence): none on the line');
  const areaNote = parks.length ? `Parks: ${parks.join(', ')} (no dog rule).` : 'No park or reserve on the line.';
  const communeNote = lead.length ? `commune lead orders: ${list(lead.map(([c]) => c))}${quiet.length ? `; no path rule for ${list(quiet.map(([c]) => c))}` : ''}` : 'no commune dog order on the paths';
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote, communeNote };
}

const DEPTS = (() => { const r = new Set(facts.map(f => f.dept)); return ['Haute-Savoie', 'Savoie', 'Isère', 'Drôme', 'Hautes-Alpes', 'Alpes-de-Haute-Provence'].filter(x => r.has(x)); })();
const DEP = DEPTS.length > 1 ? `${DEPTS.slice(0, -1).join(', ')} and ${DEPTS[DEPTS.length - 1]}` : DEPTS[0];
const PUBLISHER = f => /^GR/i.test(f.ref || '') ? 'Fédération Française de la Randonnée Pédestre (GR network), as mapped on OpenStreetMap'
  : f.official === 'département network' ? `Département ${f.dept === 'Isère' ? 'de l’Isère' : f.dept === 'Savoie' ? 'de la Savoie' : f.dept === 'Haute-Savoie' ? 'de la Haute-Savoie' : f.dept === 'Hautes-Alpes' ? 'des Hautes-Alpes' : f.dept === 'Drôme' ? 'de la Drôme' : 'des Alpes-de-Haute-Provence'} (signposted walking network, PDIPR), as mapped on OpenStreetMap`
  : `${f.op || 'the commune or tourist office that publishes the route'}, as mapped on OpenStreetMap`;
// Road-cut walks (21 Dec 2026): a main road (OSM tertiary or bigger) at one end of the waymarked route is left out.
const roadFix = (f, w) => {
  if (!f.roadcut) return w;
  const a = 'ORMA walks it there and back on the same path: ';
  if (!w.shapeNote.includes(a)) throw new Error('roadFix: shapeNote shape changed for ' + f.id);
  const where = f.roadcut.walkEnd === 'start' ? `its first ${fmtKm(f.roadcut.cutKm)} km, along a main road, so the walk starts where the path leaves the road` : `its last ${fmtKm(f.roadcut.cutKm)} km, along a main road, so the walk turns back where the path meets the road`;
  return { ...w, shapeNote: w.shapeNote.replace(a, `The waymarked route is ${fmtKm(f.roadcut.fullKm1)} km one way in all; ORMA leaves out ${where}, and walks the rest there and back on the same path: `),
    comment: `${w.comment} Road cut: the relation's ${f.roadcut.walkEnd === 'start' ? 'first' : 'last'} ${fmtKm(f.roadcut.cutKm)} km follow a tertiary-or-bigger road (OSM class) and are left out of the walk.` };
};
const walks = facts.map(f => { const w = roadFix(f, build(f, { dogs, dir: 'osm-fr-8', searched: '15 Dec 2026' })); return { ...w, region: f.region, source: { ...(w.source || {}), publisher: PUBLISHER(f) } }; });

module.exports = {
  batch: `OSM French Alps batch 8 (waymarked FFRandonnée and département routes, ${DEP})`,
  at: '2026-12-15T22:00:00.000Z',
  source: {
    portal: 'the waymarked path network on OpenStreetMap (GR routes and the départements’ signposted networks)',
    publisher: 'Fédération Française de la Randonnée Pédestre and the départements’ walking networks (PDIPR), as mapped on OpenStreetMap',
    operator: 'Fédération Française de la Randonnée Pédestre (FFRandonnée)',
    authority: 'the body that keeps and waymarks the path (FFRandonnée committee, département or commune), as tagged on the OpenStreetMap route',
    tag: 'waymarked path',
    name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and no register gives a length, climb or time for the path, so they are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => `new-trail French Alps (${DEP}), waymarked OSM routes batch 8`,
  },
  countNote: `with ${walks.length} walks on waymarked FFRandonnée and département paths in ${DEP} (OSM French Alps lane, batch 8).`,
  walks,
};

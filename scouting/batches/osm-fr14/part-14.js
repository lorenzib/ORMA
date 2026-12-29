// French GR batch 14 (28 Dec 2026): day walks cut from long waymarked routes in Savoie, Haute-Savoie, Isère, Hautes-Alpes and the Ubaye,
// each with a photo within 500 m. Facts: batch-14.json (written by frtable14.py); sentences: lib.js and plain-words.js.
'use strict';
const { build, list } = require('./lib');
const { plainWords } = require('./plain-words');
const facts = require('./batch-14.json');
if (facts.some(f => f.shadeProvisional)) throw new Error('French batch 14: shade is still provisional.');
const BISE = { en: 'The walk crosses the Bise protected area, where dogs must be on a lead.', it: 'Il percorso attraversa l’area protetta di Bise, dove il cane va tenuto al guinzaglio.', source: 'Prefectoral protection order (APPB) for the mountains of Bise, Cornettes, Chauffé and Arvouin: dogs on a lead' };
const RNN = { en: 'In the Contamines-Montjoie nature reserve dogs must be on a lead.', it: 'Nella riserva naturale di Contamines-Montjoie il cane va tenuto al guinzaglio.', source: 'Contamines-Montjoie national nature reserve: dogs on a lead only' };
const RESERVE = { g177: [BISE], g198: [BISE], g032: [RNN], g151: [RNN],
  g098: [{ en: 'In the Saisies peat bog reserve dogs must be on a lead and stay on the marked paths, and there is no walking in winter.', it: 'Nella riserva della torbiera di Les Saisies il cane va tenuto al guinzaglio sui sentieri segnati, e d’inverno non si cammina.', source: 'Tourbière des Saisies regional nature reserve, management plan 2016–2020 (art. II-1.2 and 1.4): dogs on a lead only, walkers on the marked paths outside winter', label: 'Tourbière des Saisies nature reserve: management plan', url: 'https://www.auvergne-rhone-alpes.developpement-durable.gouv.fr/IMG/pdf/fr8201776_tourbiere_et_lac_des_saisies_docob_2015_plan_de_gestion_rnr_tome1.pdf' }],
  g071: [{ en: 'On the Swiss side Valais law asks for a lead near livestock.', it: 'Sul versante svizzero la legge del Vallese chiede il guinzaglio vicino al bestiame.', source: 'Valais law on animal protection (SGS 455.1), art. 30: a lead near livestock' }] };
function dogs(f) {
  const en = [], it = [], sources = [], links = [], R = Object.entries(f.communeRules), of = v => R.filter(([, r]) => r.verdict === v);
  for (const [c, r] of of('lead')) { en.push(r.en); it.push(r.it); sources.push(`${c}: ${r.en}`); links.push({ label: `${c}: dog rule`, url: r.url }); }
  for (const r of RESERVE[f.key] || []) { en.push(r.en); it.push(r.it); sources.push(r.source); if (r.url) links.push({ label: r.label, url: r.url }); }
  for (const [, r] of of('area-not-entered')) sources.push(`${r.en} This walk does not go there, so it gives no line`);
  const none = of('none-found').map(([c]) => c), vil = of('village-only').map(([c]) => c);
  if (none.length) sources.push(`No commune dog rule for paths found online for ${list(none)} (read in December 2026). The national rule of 16 March 1955 is about dogs off the forest paths, so it gives no line`);
  if (vil.length) sources.push(`${list(vil)}: dog rules only for streets, parks or beaches, not the paths`);
  for (const [c, r] of R) if (r.verdict !== 'lead' && r.url) links.push({ label: `${c}: rules read for dogs`, url: r.url });
  const own = (RESERVE[f.key] || []).length;
  return { en: en.join(' '), it: it.join(' '), sources, links: [...new Map(links.map(l => [l.url, l])).values()], areaNote: own ? 'A reserve or cross-border rule applies on part of the line.' : 'No reserve with a dog rule on the line.', communeNote: of('lead').length ? `lead rule: ${list(of('lead').map(([c]) => c))}` : 'no commune dog rule on the paths' };
}
const QUEYRAS = 'alpine-pastures-state-forests-near-herds-commune';
const LEAD = { g009: 'les-houches-side-commune', g020: 'saint-gervais-side-commune-asks', g025: 'commune-asks-whole-walk', g026: 'la-clusaz-side-commune-asks', g031: 'alpine-pastures-public-roads-commune', g032: 'contamines-reserve-saint-gervais',
  g035: 'commune', g037: 'thones-side-commune', g052: 'commune', g058: 'commune', g062: QUEYRAS, g066: 'villar-d-arene-near-herds', g071: 'swiss-side-near-livestock', g076: 'commune-asks-whole-walk', g079: QUEYRAS, g095: 'commune', g096: 'salette-tourist-board', g098: 'saisies-reserve-crest-voland',
  g126: 'commune-asks-whole-walk', g139: 'eychauda-valley-commune', g148: 'commune', g151: 'contamines-reserve-edge', g161: 'commune', g166: QUEYRAS, g172: QUEYRAS, g175: 'montvalezan-side-commune', g176: QUEYRAS, g177: 'bise-protected-area', g191: QUEYRAS, g192: 'emparis-plateau-commune', g198: 'bise-protected-area',
  g199: 'commune', g209: 'filliere-side-commune', g260: 'commune', g267: 'filliere-side-commune' };
const FF = 'Fédération Française de la Randonnée Pédestre (FFRandonnée)';
const walks = facts.map(f => {
  const w = build(f, { dogs, dir: 'osm-fr-14', searched: '28 Dec 2026' }), p = f.photo;
  plainWords(f, w, []);
  w.leadRule = LEAD[f.key] || 'none';
  const need = Object.values(f.communeRules).some(r => r.verdict === 'lead') || RESERVE[f.key];
  if (!!need !== (w.leadRule !== 'none')) throw new Error(`${f.id}: lead line and rules disagree`);
  const keeper = f.op === 'CCPMB' ? 'Communauté de communes Pays du Mont-Blanc' : f.key === 'g175' ? 'Grand Tour de Tarentaise' : FF;
  return { ...w, region: f.region, source: { publisher: `${keeper}, as mapped on OpenStreetMap` },
    photo: { platform: p.platform, file: p.file, local: `${f.slug}.jpg`, src: `osm-fr-14/img/${f.slug}.jpg`, creator: p.creator, licence: p.licence, licenceUrl: p.licenceUrl, date: p.date, distance: p.distance, credit: p.credit, alt: p.alt } };
});
module.exports = {
  batch: 'OSM French Alps batch 14 (parts of long GR and GR de Pays routes in Savoie, Haute-Savoie, Isère, Hautes-Alpes and the Ubaye)',
  at: '2026-12-28T20:00:00.000Z',
  source: {
    portal: 'the French GR and GR de Pays network on OpenStreetMap', publisher: `${FF}, as mapped on OpenStreetMap`, operator: FF,
    authority: 'the body that keeps and waymarks the path (FFRandonnée or the local authority)', tag: 'waymarked path', name: 'Waymarked paths (OpenStreetMap)',
    oneWayNote: 'and the figures are measured by ORMA (IGN RGE ALTI, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}): ${w.quote}`, guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the waymarked line`,
    linkLabel: w => `Waymarked path ${w.code}: ${w.pageName} (OpenStreetMap)`, header: () => 'new-trail French Alps, waymarked GR routes batch 14',
  },
  countNote: `with ${walks.length} waymarked walks in the French Alps (batch 14).`,
  walks,
};

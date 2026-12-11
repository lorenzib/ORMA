// Apennines batch 8 (Piacenza Apennines, upper Nure valley: paths of the Regione Emilia-Romagna path register, REER).
// Screened 11 December 2026 from the emiliawest pool matched to the register. No park; no Natura 2000 dog clause on these lines (erareas.py).
// Held: 005 Selva–Le Buche (the OSM-snapped line makes an 84 m out-and-back at 1.4 km; needs hand routing), 013 Selva–Monte Crociglia and 203 Cicogni (300 m of road), 031 Rifugio GAEP (vague end at a path junction), 849 Folta (ends on a road), 867, 855 (roads).
'use strict';

const REER = { label: 'Regione Emilia-Romagna, Rete Escursionistica Emilia-Romagna (REER): the regional path register (WFS service)', url: 'https://servizigis.regione.emilia-romagna.it/wfs/rete_escursionistica?service=WFS&request=GetCapabilities' };
const GPX = code => `https://mappegis.regione.emilia-romagna.it/archiviogis/sentieriweb/gpx/${code}.gpx`;
const N2000 = { label: 'Regione Emilia-Romagna, Misure di conservazione dei siti Natura 2000 (BURERT n. 87 of 25 March 2024), Allegato 3: site-specific measures', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/n-87-del-25-03-2024-parte-seconda/misure-di-conservazione-dei-siti-natura-2000/allegato-3' };
const NATIONAL = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const N2000_RULE = 'Regione Emilia-Romagna, Natura 2000 site IT4020020 “Crinale dell’Appennino parmense”, site-specific measures (BURERT n. 87 of 25 March 2024, Allegato 3): “L’accesso al sito dei cani è consentito solo se condotti al guinzaglio” where the site overlaps a protected area (here the Parco regionale Valli del Cedra e del Parma and the Parco Nazionale dell’Appennino Tosco-Emiliano)';
const LEAD_N2000 = 'Keep your dog on a lead for the whole walk: the Natura 2000 site of the Parma ridge allows dogs only on a lead where it lies in the parks, as here.';
const LEAD_N2000_IT = 'Tieni il cane al guinzaglio per tutta la camminata: nel sito Natura 2000 del crinale parmense i cani sono ammessi solo al guinzaglio dove il sito ricade nei parchi, come qui.';
const LEAD = 'Keep your dog on a short lead near flocks, other walkers and the villages, as the national dog ordinance asks in public places.';
const LEAD_IT = 'Tieni il cane al guinzaglio corto vicino alle greggi, agli altri escursionisti e nei paesi, come chiede l’ordinanza nazionale sui cani nei luoghi pubblici.';
const WILD = 'Wolves, deer, roe deer and wild boar live in these mountains: keep your dog close and never let it chase wildlife';
const WILD_IT = 'In queste montagne vivono lupi, cervi, caprioli e cinghiali: tieni il cane vicino e non lasciarlo mai inseguire gli animali selvatici';
const FLOCKS = 'Sheep and cattle graze the open ground from late spring to autumn, sometimes guarded by sheepdogs: keep your dog close and give the flocks a wide berth';
const FLOCKS_IT = 'Da fine primavera all’autunno pecore e bovini pascolano nelle radure, a volte sorvegliati da cani da pastore: tieni il cane vicino e gira largo intorno alle greggi';
const T2 = 'Parts of the path are a rougher mountain path (T2 in OSM): steady footing needed, and turn back in mist, snow or storms';
const T2_IT = 'Alcuni tratti sono un sentiero di montagna più accidentato (T2 in OSM): serve passo sicuro; torna indietro con nebbia, neve o temporali';
const NOPHOTO = 'no Commons photo within 60 m of the line that shows the walk under a licence ORMA can use without a further check, and no Mapillary image within 20 m (checked 10 Dec 2026)';

const walks = [
  {
    id: 'emilia-045-gambaro-monte-carevolo', code: '045', reer: 'CAIPCNHPCO0450', n2000: false,
    name: 'From Gambaro below its Malaspina castle up CAI path 045 to Monte Carevolo and the Pian del Lupo',
    slug: 'ferriere-gambaro-sentiero-045-monte-carevolo',
    gloss: 'CAI path 045 in the Piacenza Apennines, from the village of Gambaro in the upper Nure valley, below the ruins of its Malaspina castle, up tracks and a mountain path to Monte Carevolo and the Pian del Lupo, and back the same way',
    pageName: '045 Gambaro – Monte Carevolo', loop: false,
    quote: 'REER CAIPCNHPCO0450 · 045 · Gambaro - Monte Carevolo · Difficoltà: E · Lunghezza: 3931 m · Dislivello salita/discesa: 602/7 m · Tempo andata 02:00, ritorno 01:30 · Gestore: CAI Piacenza',
    area: 'Gambaro – Monte Carevolo (Ferriere, upper Nure valley)',
    km1: 3.9, distance: 7.9, elevation: 609, hours: '3.5',
    comment: 'Commune: Ferriere. No park; no Natura 2000 site on the line. Register: REER CAIPCNHPCO0450, grade E, kept by CAI Piacenza (updated 29 Apr 2024): 3,931 m one way, 602/7 m up and down, 2 h out and 1 h 30 back. Roads: about 175 m of minor road out of Gambaro; ground: tracks 2.6 km, mountain path 1.1 km. The line is the register’s GPX, drawn from Gambaro (3.84 km); OSM relation 9944229 has the same two ends. EU-DEM: 863 m at Gambaro to 1,457 m. No overlap with any ORMA walk. Shade 40% on OSM woods. No photo: map picture.',
    startLabel: 'The village of Gambaro in the upper Nure valley (Ferriere), where CAI path 045 starts',
    start: 'Start in Gambaro, a village of the upper Nure valley in the commune of Ferriere, below the ruins of the Malaspina castle, where CAI path 045 leaves the village road.',
    sequence: 'Path 045 leaves Gambaro on the road past the castle ruins, then climbs on farm and forest tracks and a mountain path up the slope above the village to Monte Carevolo and the open ground of the Pian del Lupo, at about 1,450 m. Come back the same way.',
    switches: 'CAI 045 signs in Gambaro below the Malaspina castle; the road out of the village; the tracks up the slope; the mountain path to Monte Carevolo; the Pian del Lupo; back the same way.',
    routeNumbers: 'Start in Gambaro below the castle and follow the CAI 045 signs up the tracks and the mountain path to Monte Carevolo and the Pian del Lupo, then come back the same way to Gambaro.',
    shade: 40, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'T2', 'The first stretch out of Gambaro is on the road: keep your dog close'], terrainType: 'Tracks and mountain path',
    shadeDesc: 'Partly in the woods; open on the upper slopes.',
    terrainDesc: 'A steady climb of about 600 m from an old village of the upper Nure valley, guarded by the ruins of a Malaspina castle, through woods and pastures to the open top of Monte Carevolo.',
    waterDesc: 'Water in Gambaro at the start; OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start in Gambaro: 3.9 km and about 600 m up to Monte Carevolo, then the same way back, about 3 h 30 by the register’s times.',
    desc: 'CAI path 045 from Gambaro below its Malaspina castle up to Monte Carevolo and the Pian del Lupo: 7.9 km there and back with 609 m of climb, about 3 h 30.',
    it: {
      itName: 'Da Gambaro al Monte Carevolo e al Pian del Lupo, sentiero CAI 045',
      gloss: 'il sentiero CAI 045 dell’Appennino piacentino, dal paese di Gambaro in alta Val Nure, sotto i ruderi del castello Malaspina, su carrarecce e un sentiero di montagna fino al Monte Carevolo e al Pian del Lupo, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 045 da Gambaro sotto il castello Malaspina fino al Monte Carevolo e al Pian del Lupo: 7,9 km andata e ritorno con 609 m di dislivello, circa 3 h 30.',
      tips: 'Parti da Gambaro: 3,9 km e circa 600 m di salita fino al Monte Carevolo, poi ritorno per la stessa via, circa 3 h 30 secondo i tempi del catasto.',
      terrainType: 'Carrarecce e sentiero di montagna',
      shadeDesc: 'In parte nel bosco; scoperto sui pendii alti.',
      terrainDesc: 'Una salita regolare di circa 600 m da un antico paese dell’alta Val Nure, dominato dai ruderi di un castello Malaspina, tra boschi e pascoli fino alla cima aperta del Monte Carevolo.',
      waterDesc: 'Acqua a Gambaro alla partenza; OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Il paese di Gambaro in alta Val Nure (Ferriere), dove parte il sentiero CAI 045',
      start: 'Parti da Gambaro, paese dell’alta Val Nure nel comune di Ferriere, sotto i ruderi del castello Malaspina, dove il sentiero CAI 045 lascia la strada del paese.',
      sequence: 'Il sentiero 045 lascia Gambaro sulla strada oltre i ruderi del castello, poi sale su carrarecce e piste forestali e un sentiero di montagna sul versante sopra il paese fino al Monte Carevolo e ai prati del Pian del Lupo, a circa 1.450 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 045 a Gambaro sotto il castello Malaspina; la strada fuori dal paese; le carrarecce sul versante; il sentiero di montagna fino al Monte Carevolo; il Pian del Lupo; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'T2', 'Il primo tratto fuori da Gambaro è su strada: tieni il cane vicino'],
      more: { 'Gambaro': 'Gambaro', 'Ferriere': 'Ferriere', 'Malaspina': 'Malaspina', 'Castello Malaspina': 'Castello Malaspina', 'Monte Carevolo': 'Monte Carevolo', 'Pian del Lupo': 'Pian del Lupo', 'Nure': 'Nure', 'Val Nure': 'Val Nure', '045': '045' },
    },
  },
  {
    id: 'emilia-017-selva-cascate-pertuso', code: '017', reer: 'CAIPCNHPCO0170', n2000: false,
    name: 'From Selva along CAI path 017 past the Selva waterfalls through the woods to Pertuso',
    slug: 'ferriere-selva-sentiero-017-cascate-pertuso',
    gloss: 'CAI path 017 in the Piacenza Apennines, from the village of Selva in the upper Nure valley along a mountain path past the Selva waterfalls and through the woods to the hamlet of Pertuso, and back the same way',
    pageName: '017 Selva – Pertuso', loop: false,
    quote: 'REER CAIPCNHPCO0170 · 017 · Selva - Pertuso · Difficoltà: E · Lunghezza: 3741 m · Dislivello salita/discesa: 170/261 m · Tempo andata 01:30, ritorno 01:30 · Gestore: CAI Piacenza',
    area: 'Selva – Pertuso (Ferriere, upper Nure valley)',
    km1: 3.7, distance: 7.5, elevation: 431, hours: '3',
    comment: 'Commune: Ferriere. No park; no Natura 2000 site on the line. Register: REER CAIPCNHPCO0170, grade E, kept by CAI Piacenza (updated 29 Apr 2024): 3,741 m one way, 170/261 m up and down, 1 h 30 each way. Roads: about 75 m of concrete lane; the start is about 100 m from the SS654 in Selva. Ground: mountain path 2.2 km, tracks 1.4 km. The line is the register’s GPX, drawn from Selva (3.74 km); OSM relation 9945224 has the same two ends. EU-DEM: 1,104 m at Selva, 1,024 m at Pertuso. OSM maps the Cascate Selva at about 0.85 km. No overlap with any ORMA walk. Shade 66% on OSM woods. No photo: map picture.',
    startLabel: 'The village of Selva in the upper Nure valley (Ferriere), where CAI path 017 starts',
    start: 'Start in Selva, a village of the upper Nure valley in the commune of Ferriere, just off the SS654, where CAI path 017 leaves the village.',
    sequence: 'Path 017 leaves Selva on a mountain path to the Selva waterfalls, then runs along the slope through the woods on paths and tracks, up and down a little, to the hamlet of Pertuso and its trattoria. Come back the same way.',
    switches: 'CAI 017 signs in Selva; the Selva waterfalls; the path and tracks through the woods; the hamlet of Pertuso; back the same way.',
    routeNumbers: 'Start in Selva and follow the CAI 017 signs past the Selva waterfalls and along the wooded slope to the hamlet of Pertuso, then come back the same way to Selva.',
    shade: 66, heat: 'low', hz: ['WILD', 'FLOCKS', 'The path by the waterfalls can be slippery when wet: keep your dog close there'], terrainType: 'Mountain path and tracks',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A rolling walk from the village of Selva past its waterfalls and along the wooded slopes of the upper Nure valley to the hamlet of Pertuso.',
    waterDesc: 'The stream at the Selva waterfalls; a trattoria at Pertuso. Bring water for your dog.',
    tips: 'Start in Selva: 3.7 km past the waterfalls to Pertuso, then the same way back, about 3 h by the register’s times. The way back climbs a little more than the way out.',
    desc: 'CAI path 017 from Selva past the Selva waterfalls through the woods to Pertuso: 7.5 km there and back with 431 m of climb, about 3 h.',
    it: {
      itName: 'Da Selva alle cascate e a Pertuso nel bosco, sentiero CAI 017',
      gloss: 'il sentiero CAI 017 dell’Appennino piacentino, dal paese di Selva in alta Val Nure su un sentiero di montagna oltre le cascate di Selva e nel bosco fino alla frazione di Pertuso, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 017 da Selva oltre le cascate di Selva nel bosco fino a Pertuso: 7,5 km andata e ritorno con 431 m di dislivello, circa 3 h.',
      tips: 'Parti da Selva: 3,7 km oltre le cascate fino a Pertuso, poi ritorno per la stessa via, circa 3 h secondo i tempi del catasto. Il ritorno sale un po’ più dell’andata.',
      terrainType: 'Sentiero di montagna e carrarecce',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una camminata ondulata dal paese di Selva oltre le sue cascate e lungo i versanti boscosi dell’alta Val Nure fino alla frazione di Pertuso.',
      waterDesc: 'Il torrente alle cascate di Selva; una trattoria a Pertuso. Porta acqua per il cane.',
      startLabel: 'Il paese di Selva in alta Val Nure (Ferriere), dove parte il sentiero CAI 017',
      start: 'Parti da Selva, paese dell’alta Val Nure nel comune di Ferriere, poco fuori dalla SS654, dove il sentiero CAI 017 lascia il paese.',
      sequence: 'Il sentiero 017 lascia Selva su un sentiero di montagna fino alle cascate di Selva, poi corre a mezza costa nel bosco su sentieri e carrarecce, con brevi saliscendi, fino alla frazione di Pertuso e alla sua trattoria. Torna per la stessa via.',
      switches: 'Cartelli CAI 017 a Selva; le cascate di Selva; il sentiero e le carrarecce nel bosco; la frazione di Pertuso; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'Il sentiero presso le cascate può essere scivoloso quando è bagnato: lì tieni il cane vicino'],
      more: { 'Selva': 'Selva', 'Pertuso': 'Pertuso', 'Ferriere': 'Ferriere', 'Cascate Selva': 'Cascate di Selva', 'Selva waterfalls': 'cascate di Selva', 'Nure': 'Nure', 'Val Nure': 'Val Nure', 'SS654': 'SS654', '017': '017' },
    },
  },
];
const HZ = { WILD, FLOCKS, T2 };
const HZ_IT = { WILD: WILD_IT, FLOCKS: FLOCKS_IT, T2: T2_IT };
const hm = h => `${Math.floor(Number(h))}:${String(Math.round((Number(h) % 1) * 60)).padStart(2, '0')}`;
for (const w of walks) {
  const it = w.it;

  w.page = GPX(w.reer);
  w.pageLabelText = `Regione Emilia-Romagna path register (REER): path ${w.code}, ${w.pageName} (${w.reer}, official GPX)`;
  w.guidance = { mode: 'landmarks', start: w.start, sequence: w.sequence, switches: w.switches };
  w.shapeNote = `There and back on the same path: the register’s path ${w.code}, ${w.km1} km each way, walked out and back.`;
  w.elevationText = `The register’s figures, there and back: ${w.distance} km, ${w.elevation} m of climb (up and down added), about ${hm(w.hours).replace(':', ' h ')} (time out plus time back), grade E.`;
  w.photo = null; w.photoWanted = NOPHOTO;
  w.hazards = w.hz.map(h => HZ[h] || h);
  w.dogNotes = w.n2000 ? LEAD_N2000 : LEAD;
  w.sources = w.n2000 ? [N2000_RULE, NATIONAL] : [NATIONAL];
  w.links = [{ label: w.pageLabelText, url: w.page }, REER, ...(w.n2000 ? [N2000] : []), NATIONAL_LINK];
  w.line = { guidefile: `apennines-emilia-4/${w.reer}.gpx`, km: w.distance, ascent: w.elevation, time: hm(w.hours) };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.n2000 ? LEAD_N2000_IT : LEAD_IT,
  };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'n2000', 'keeper']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 8 (Piacenza Apennines, paths of the Regione Emilia-Romagna path register)',
  at: '2026-12-11T15:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the Regione Emilia-Romagna path register (Rete Escursionistica Emilia-Romagna, REER)',
    publisher: 'Regione Emilia-Romagna, Rete Escursionistica Emilia-Romagna (REER), with the CAI sections and parks that keep each path',
    operator: 'Regione Emilia-Romagna (REER)',
    authority: 'Regione Emilia-Romagna, which keeps the regional path register, and the CAI section or park that keeps and waymarks each path',
    tag: 'regional path register',
    name: 'Rete Escursionistica Emilia-Romagna',
    oneWayNote: 'and the register gives one-way figures, so the walk is the path there and back: twice the length, the climb up and down added, the time out plus the time back',
    pageLabel: w => w.pageLabelText,
    guideLabel: w => `Regione Emilia-Romagna path register: GPX of path ${w.code} (${w.reer})`,
    linkLabel: w => `Path ${w.code}: ${w.pageName} (Regione Emilia-Romagna path register)`,
    header: () => 'new-trail Apennines, Piacenza Apennines batch 1',
  },
  countNote: 'with the first walks in the Piacenza Apennines, two paths of the Emilia-Romagna path register in the upper Nure valley: Gambaro to Monte Carevolo and Selva to Pertuso past the Selva waterfalls.',
  walks,
};

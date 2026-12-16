// Apennines batch 15 (Romagna Apennines above Bagno di Romagna: Strabatenza in the Foreste Casentinesi and La Strada).
// Screened 12 December 2026 from the OSM hiking routes of the upper Savio and Bidente valleys (operators Comune di Bagno di Romagna,
// Fumaiolo Sentieri). Dog rules: 299 is in the Foreste Casentinesi National Park (lead, outside zone A) and the Monte Gemelli Natura
// 2000 site (lead); 179 has no park or Natura 2000 dog clause, so the national lead rule applies. Lines are the paths' own
// OSM route relations, chained; length, climb and time measured by ORMA (EU-DEM 25 m, DIN 33466). No photos: map picture.
// Held: VBT2 lakes of Monte Comero (the OSM line is a lollipop, 11% walked twice, and shares 27% with 153), 10351437 Bagno di Romagna–Poggio Vitine (no route number on the ground), VBT1 and VBT8 (OSM loops not closed), VBT3
// (overlaps 153), 339 303A Gorgolaio (no woodland data), the VBT ring loops on roads.
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const PARK_PAGE = { label: 'Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna, “Escursioni nel parco” (dogs on a lead)', url: 'https://www.parcoforestecasentinesi.it/it/news/escursioni-nel-parco' };
const PARK_RULE = 'Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna: dogs on a lead in the park (park page “Escursioni nel parco”); zone A (Sasso Fratino, La Pietra, Monte Falco) only with the park’s authorisation (Piano del Parco, NTA art. 6 c. 2); the path stays outside zone A';
const NATIONAL = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried; the park’s rule (a lead everywhere) is the stricter one';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const LEAD = 'Keep your dog on a short lead near flocks, other walkers and the villages, as the national dog ordinance asks in public places.';
const LEAD_IT = 'Tieni il cane al guinzaglio corto vicino alle greggi, agli altri escursionisti e nei paesi, come chiede l’ordinanza nazionale sui cani nei luoghi pubblici.';
const N2000_ACQ = { label: 'Regione Emilia-Romagna, Misure di conservazione dei siti Natura 2000 (BURERT n. 87 of 25 March 2024), Allegato 3: site-specific measures', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/n-87-del-25-03-2024-parte-seconda/misure-di-conservazione-dei-siti-natura-2000/allegato-3' };
const N2000_RULE_OF = w => `Regione Emilia-Romagna, Natura 2000 site ${w.n2k.code} “${w.n2k.name}”, site-specific measures (BURERT n. 87 of 25 March 2024, Allegato 3): “Obbligo di conduzione dei cani al guinzaglio”`;
const NATIONAL_ONLY = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried';
const DOGS = 'Keep your dog on a lead for the whole walk: the Foreste Casentinesi National Park asks for dogs on a lead everywhere in the park. Stay on the path.';
const DOGS_IT = 'Tieni il cane al guinzaglio per tutta la camminata: il Parco Nazionale delle Foreste Casentinesi chiede di tenere i cani al guinzaglio in tutto il parco. Resta sul sentiero.';
const WILD = 'Wolves, red deer, fallow deer, roe deer and wild boar live in these forests: keep your dog on a short lead and never let it chase wildlife';
const WILD_IT = 'In queste foreste vivono lupi, cervi, daini, caprioli e cinghiali: tieni il cane al guinzaglio corto e non lasciarlo mai inseguire gli animali selvatici';
const NOPHOTO = 'no Commons photo within 60 m of the line that shows the walk under a licence ORMA can use without a further check, and no Mapillary image within 20 m (checked 11 Dec 2026)';

const walks = [
  {
    id: 'romagna-299-strabatenza-sentiero-del-partigiano-janosik', code: '299', rel: 11486795, op: 'Comune di Bagno di Romagna', park: true, isLoop: true,
    n2k: { code: 'IT4080003', name: 'Monte Gemelli, Monte Guffone' },
    name: 'The Partisan Janosik loop on path 299 from Strabatenza through the Foreste Casentinesi woods',
    slug: 'bagno-di-romagna-strabatenza-sentiero-del-partigiano-janosik-299',
    gloss: 'path 299, the Sentiero del Partigiano Janosik, a loop in the Foreste Casentinesi National Park from the old hamlet of Strabatenza in the Pietrapazza valley, through the woods past springs, a waterfall and a wayside shrine, and back to the hamlet',
    pageName: '299 Sentiero del Partigiano Janosik (Strabatenza)',
    quote: 'OSM route 299 · Sentiero del Partigiano Janosik · from Strabatenza to Strabatenza · roundtrip · operator Comune di Bagno di Romagna · distance 5 km',
    area: 'Strabatenza (Bagno di Romagna, Foreste Casentinesi)',
    km1: 5.4, distance: 5.4, elevation: 313, hours: '2.34', time: '2:20',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead), outside zone A (zonecheck.py); Natura 2000 sites IT4080003 Monte Gemelli, Monte Guffone (lead: “Obbligo di conduzione dei cani al guinzaglio”, BURERT 87/2024, Allegato 3) and IT4080011 Rami del Bidente, Monte Marino (no dog clause). Line: OSM relation 11486795 (path 299, Sentiero del Partigiano Janosik, operator Comune di Bagno di Romagna, roundtrip, distance tag 5 km), 5.37 km chained, closed at Strabatenza. Measured by ORMA, EU-DEM 25 m: 708 m at Strabatenza, 313 m up and down; DIN 2 h 20. Roads: about 175 m of the gravel road at Strabatenza. Ground: mountain path 4.9 km, with about 50 m tagged demanding mountain hiking (caution line). OSM: the Fonte di Giovanni, the monument to the partisans of the 8th Garibaldi Brigade and the church of San Donato at Strabatenza; drinking water and the Fonte di Guido picnic place at about 0.9 km; scree at 1.3 km; a waterfall at 1.9 km; the Maestà della Casaccia at 3.5 km. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The hamlet of Strabatenza in the Pietrapazza valley, by the partisan monument and the church, where path 299 starts',
    start: 'Start at Strabatenza, an old hamlet at the end of a gravel road in the Pietrapazza valley, in the Foreste Casentinesi National Park above Bagno di Romagna, by the Fonte di Giovanni, the partisan monument and the church of San Donato, where path 299 starts.',
    sequence: 'Path 299, the Sentiero del Partigiano Janosik, climbs from Strabatenza past the Fonte di Guido and its picnic place, crosses a short scree slope, passes a waterfall and the Fosso del Palaino, reaches the Maestà della Casaccia, a wayside shrine, and comes down through the woods past Trappisa di Sopra and along the Fosso di Strabatenza back to the hamlet.',
    switches: 'Path 299 signs by the church at Strabatenza; the Fonte di Guido; the scree slope; the waterfall; the Fosso del Palaino; the Maestà della Casaccia; Trappisa di Sopra; the Fosso di Strabatenza; back at Strabatenza.',
    routeNumbers: 'Start by the church and the partisan monument at Strabatenza and follow the path 299 signs of the Sentiero del Partigiano Janosik up past the Fonte di Guido and the waterfall to the Maestà della Casaccia, then down through the woods back to Strabatenza.',
    shade: 100, heat: 'low', hz: ['WILD', 'A short scree slope and about 50 m of rougher path: keep your dog close there'], terrainType: 'Mountain path',
    shadeDesc: 'Shaded all the way in the forest.',
    terrainDesc: 'A woodland loop from a remote hamlet deep in the Foreste Casentinesi, past springs, a waterfall and a wayside shrine, on a path named after a partisan of the Second World War.',
    waterDesc: 'The Fonte di Giovanni at Strabatenza and the Fonte di Guido about a kilometre in; streams along the way.',
    tips: 'Start at Strabatenza: a 5.4 km loop with about 310 m of climb, about 2 h 20, measured by ORMA. The spring at the Fonte di Guido is a good first stop for your dog.',
    desc: 'The Sentiero del Partigiano Janosik, path 299, a loop from Strabatenza through the woods of the Foreste Casentinesi past springs and a waterfall: 5.4 km with 313 m of climb, about 2 h 20.',
    it: {
      itName: 'L’anello del Partigiano Janosik da Strabatenza, sentiero 299',
      gloss: 'il sentiero 299, Sentiero del Partigiano Janosik, un anello nel Parco Nazionale delle Foreste Casentinesi dall’antico borgo di Strabatenza in valle di Pietrapazza, nel bosco oltre fonti, una cascata e una maestà, e ritorno al borgo',
      desc: 'Il Sentiero del Partigiano Janosik, sentiero 299, un anello da Strabatenza nei boschi delle Foreste Casentinesi oltre fonti e una cascata: 5,4 km con 313 m di dislivello, circa 2 h 20.',
      tips: 'Parti da Strabatenza: un anello di 5,4 km con circa 310 m di salita, circa 2 h 20, misurate da ORMA. La Fonte di Guido è una buona prima sosta per il cane.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'All’ombra della foresta per tutto il percorso.',
      terrainDesc: 'Un anello nel bosco da un borgo isolato nel cuore delle Foreste Casentinesi, oltre fonti, una cascata e una maestà, su un sentiero dedicato a un partigiano della seconda guerra mondiale.',
      waterDesc: 'La Fonte di Giovanni a Strabatenza e la Fonte di Guido dopo circa un chilometro; torrenti lungo la via.',
      startLabel: 'Il borgo di Strabatenza in valle di Pietrapazza, presso il monumento ai partigiani e la chiesa, dove parte il sentiero 299',
      start: 'Parti da Strabatenza, antico borgo alla fine di una strada sterrata in valle di Pietrapazza, nel Parco Nazionale delle Foreste Casentinesi sopra Bagno di Romagna, presso la Fonte di Giovanni, il monumento ai partigiani e la chiesa di San Donato, dove parte il sentiero 299.',
      sequence: 'Il sentiero 299, Sentiero del Partigiano Janosik, sale da Strabatenza oltre la Fonte di Guido e la sua area picnic, attraversa un breve ghiaione, passa una cascata e il Fosso del Palaino, raggiunge la Maestà della Casaccia e scende nel bosco oltre Trappisa di Sopra e lungo il Fosso di Strabatenza fino al borgo.',
      switches: 'Cartelli del sentiero 299 presso la chiesa di Strabatenza; la Fonte di Guido; il ghiaione; la cascata; il Fosso del Palaino; la Maestà della Casaccia; Trappisa di Sopra; il Fosso di Strabatenza; di nuovo a Strabatenza.',
      hz: ['WILD', 'Un breve ghiaione e circa 50 m di sentiero più impegnativo: lì tieni il cane vicino'],
      more: { 'Strabatenza': 'Strabatenza', 'Partigiano Janosik': 'Partigiano Janosik', 'Janosik': 'Janosik', 'Sentiero del Partigiano Janosik': 'Sentiero del Partigiano Janosik', 'Pietrapazza': 'Pietrapazza', 'Fonte di Giovanni': 'Fonte di Giovanni', 'Fonte di Guido': 'Fonte di Guido', 'Fosso del Palaino': 'Fosso del Palaino', 'Maestà della Casaccia': 'Maestà della Casaccia', 'Trappisa di Sopra': 'Trappisa di Sopra', 'Fosso di Strabatenza': 'Fosso di Strabatenza', 'San Donato': 'San Donato', 'Bagno di Romagna': 'Bagno di Romagna', 'Garibaldi': 'Garibaldi', '299': '299' },
    },
  },
  {
    id: 'romagna-179-la-strada-metato', code: '179', rel: 10685996, op: 'Fumaiolo Sentieri', park: false, isLoop: false,
    name: 'From La Strada along path 179 past Poggio Castellaccio down the forest tracks to Metato',
    slug: 'bagno-di-romagna-la-strada-sentiero-179-metato',
    gloss: 'path 179 in the hills above Bagno di Romagna, from the hamlet of La Strada along forest tracks past Poggio Castellaccio and down past Metato to the junction with path 169 below Villa di Sant’Alessio, and back the same way',
    pageName: '179 La Strada – Metato – Percorso 169',
    quote: 'OSM route 179 · La Strada - Metato - Percorso 169 · from La Strada to Percorso 169 (Villa S.Alessio) · operator Fumaiolo Sentieri · distance 3.4 km',
    area: 'La Strada – Metato (Bagno di Romagna, upper Savio valley)',
    km1: 3.4, distance: 6.8, elevation: 345, hours: '2.756', time: '2:45',
    comment: 'No park; no Natura 2000 site on the line (erareas.py). Line: OSM relation 10685996 (path 179, operator Fumaiolo Sentieri, distance tag 3.4 km), 3.40 km chained, from La Strada. Measured by ORMA, EU-DEM 25 m: 942 m at La Strada to 641 m at the 169 junction, 22/323 m up and down one way (down first); there and back 6.79 km, 345 m, DIN 2 h 45. Roads: none beyond the hamlet lane at La Strada. Ground: forest tracks 3.4 km. OSM: Poggio Castellaccio at about 2 km. Shade 85% on OSM woods. About 1% shared with path 179A (Apennines batch 14). No photo: map picture.',
    startLabel: 'The hamlet of La Strada in the hills above Bagno di Romagna, where path 179 starts',
    start: 'Start at La Strada, a hamlet on the ridge road in the hills above Bagno di Romagna, where path 179 leaves the lane.',
    sequence: 'Path 179 follows forest tracks from La Strada past La Croce and Ronco dell’Asino, past Poggio Castellaccio, and down through the woods past Metato, Vaccareccia and the Val di Scalpello to the junction with path 169 below Villa di Sant’Alessio, at about 640 m. Come back the same way, uphill.',
    switches: 'Path 179 signs at La Strada; La Croce and Ronco dell’Asino; Poggio Castellaccio; Metato; Vaccareccia and the Val di Scalpello; the 169 junction below Villa di Sant’Alessio; back the same way, uphill.',
    routeNumbers: 'Start at La Strada and follow the signs for path 179 along the forest tracks past Poggio Castellaccio and down past Metato to the junction with path 169, then come back the same way, uphill to La Strada.',
    shade: 85, heat: 'low', hz: ['WILD', 'The way out is downhill and the way back climbs about 320 m: keep some energy for the return'], terrainType: 'Forest track',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A walk on forest tracks from a ridge hamlet above Bagno di Romagna down through the woods into a side valley of the Savio, and back up.',
    waterDesc: 'OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start at La Strada: 3.4 km down the forest tracks to the 169 junction, then back up the same way, about 2 h 45 in all, measured by ORMA. The climb comes at the end.',
    desc: 'Path 179 from La Strada past Poggio Castellaccio down the forest tracks to Metato and the 169 junction: 6.8 km there and back with 345 m of climb, about 2 h 45.',
    it: {
      itName: 'Da La Strada a Metato per Poggio Castellaccio, sentiero 179',
      gloss: 'il sentiero 179 sulle colline sopra Bagno di Romagna, dalla frazione di La Strada su piste forestali oltre Poggio Castellaccio e giù oltre Metato fino al bivio con il sentiero 169 sotto Villa di Sant’Alessio, e ritorno per la stessa via',
      desc: 'Il sentiero 179 da La Strada oltre Poggio Castellaccio giù per piste forestali fino a Metato e al bivio con il 169: 6,8 km andata e ritorno con 345 m di dislivello, circa 2 h 45.',
      tips: 'Parti da La Strada: 3,4 km in discesa sulle piste forestali fino al bivio con il 169, poi risali per la stessa via, circa 2 h 45 in tutto, misurate da ORMA. La salita è alla fine.',
      terrainType: 'Pista forestale',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una camminata su piste forestali da una frazione di crinale sopra Bagno di Romagna giù nel bosco in una valle laterale del Savio, e ritorno in salita.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'La frazione di La Strada sulle colline sopra Bagno di Romagna, dove parte il sentiero 179',
      start: 'Parti da La Strada, frazione sulla strada di crinale sulle colline sopra Bagno di Romagna, dove il sentiero 179 lascia la stradina.',
      sequence: 'Il sentiero 179 segue piste forestali da La Strada oltre La Croce e Ronco dell’Asino, oltre Poggio Castellaccio, e scende nel bosco oltre Metato, Vaccareccia e la Val di Scalpello fino al bivio con il sentiero 169 sotto Villa di Sant’Alessio, a circa 640 m. Torna per la stessa via, in salita.',
      switches: 'Cartelli del sentiero 179 a La Strada; La Croce e Ronco dell’Asino; Poggio Castellaccio; Metato; Vaccareccia e la Val di Scalpello; il bivio con il 169 sotto Villa di Sant’Alessio; ritorno per la stessa via, in salita.',
      hz: ['WILD', 'L’andata è in discesa e il ritorno sale di circa 320 m: tieni energie per il rientro'],
      more: { 'La Strada': 'La Strada', 'Metato': 'Metato', 'Poggio Castellaccio': 'Poggio Castellaccio', 'La Croce': 'La Croce', 'Ronco dell’Asino': 'Ronco dell’Asino', 'Vaccareccia': 'Vaccareccia', 'Val di Scalpello': 'Val di Scalpello', 'Villa di Sant’Alessio': 'Villa di Sant’Alessio', 'Villa S.Alessio': 'Villa S.Alessio', 'Bagno di Romagna': 'Bagno di Romagna', 'Savio': 'Savio', '179': '179', '169': '169' },
    },
  },
];

const HZ = { WILD };
const HZ_IT = { WILD: WILD_IT };
for (const w of walks) {
  const it = w.it;
  w.loop = !!w.isLoop;
  w.page = REL(w.rel);
  w.guidance = { mode: 'landmarks', start: w.start, sequence: w.sequence, switches: w.switches };
  w.shapeNote = w.isLoop ? `${w.op.startsWith('CAI') ? 'CAI path' : 'Path'} ${w.code} is a loop: ${w.distance} km with ${w.elevation} m of climb, about ${w.time.replace(':', ' h ')}, the length, climb and time measured by ORMA.` : `${w.op.startsWith('CAI') ? 'CAI path' : 'Path'} ${w.code} runs one way (${w.km1} km). ORMA walks it there and back on the same path: ${w.distance} km with ${w.elevation} m of climb, about ${w.time.replace(':', ' h ')}, the length, climb and time measured by ORMA.`;
  w.elevationText = w.isLoop ? `${w.op.startsWith('CAI') ? 'CAI path' : 'Path'} ${w.code} as a loop: ${w.distance} km with ${w.elevation} m of climb in all, about ${w.time.replace(':', ' h ')}, measured by ORMA on the line (EU-DEM 25 m, DIN 33466).` : `${w.op.startsWith('CAI') ? 'CAI path' : 'Path'} ${w.code} there and back on the same path: ${w.distance} km with ${w.elevation} m of climb in all (up and down added), about ${w.time.replace(':', ' h ')}, measured by ORMA on the line (EU-DEM 25 m, DIN 33466).`;
  w.photo = null; w.photoWanted = NOPHOTO;
  w.hazards = w.hz.map(h => HZ[h] || h);
  w.dogNotes = w.park ? DOGS : LEAD;
  w.sources = w.park ? [PARK_RULE, N2000_RULE_OF(w), NATIONAL] : [NATIONAL_ONLY];
  w.links = w.park ? [PARK_PAGE, N2000_ACQ, NATIONAL_LINK] : [NATIONAL_LINK];
  w.line = { guidefile: `apennines-romagna-2/osm-${w.rel}.gpx`, km: w.distance, ascent: w.elevation, time: w.time };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.park ? DOGS_IT : LEAD_IT };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'time', 'op', 'park', 'isLoop', 'n2k']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 15 (Romagna Apennines above Bagno di Romagna: Strabatenza and La Strada)',
  at: '2026-12-12T15:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the numbered hiking routes of the Romagna Apennines on OpenStreetMap, kept by the CAI sections and the local path groups that waymark them',
    publisher: 'Comune di Bagno di Romagna and Fumaiolo Sentieri, on OpenStreetMap',
    operator: 'Comune di Bagno di Romagna',
    authority: 'the CAI section or local path group that numbers, waymarks and keeps the path',
    tag: 'CAI waymarked path',
    name: 'CAI paths of the Romagna Apennines',
    oneWayNote: 'and the route gives the one-way length only, so the round trip’s length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code}: ${w.pageName} (relation ${w.rel})`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s line`,
    linkLabel: w => `Path ${w.pageName} (OpenStreetMap relation ${w.rel})`,
    header: () => 'new-trail Apennines, Romagna Apennines batch 2',
  },
  countNote: 'with two more walks above Bagno di Romagna: the Partisan Janosik loop at Strabatenza and La Strada to Metato.',
  walks,
};

// Liguria batch 1 (Parco naturale regionale del Beigua), live since #1651: three one-way park
// itineraries, walked there and back on the same path (owner rule of 12 November 2026).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
// Running it on main changes nothing: the batch is already there, and every step is idempotent.
'use strict';

const PARK_LEAD = 'Ente Parco del Beigua, “Perché i cani vanno tenuti al guinzaglio nel Parco del Beigua”: dogs must always be on a lead throughout the regional park (Piano Integrato del Parco, Misure Regolamentari Gestionali art. 27.1.2 f; fines of €1,000–10,000 under LR 28/2009 art. 18 c), and in the linked Natura 2000 sites from 31 March to 31 July';
const N2000 = 'Natura 2000 (EEA): the line crosses the special areas of conservation IT1331402 Beigua – Monte Dente – Gargassa – Pavaglione and IT1331578 Beigua – Turchino';
const COMMUNES = c => `${c}: no police or animal regulation with a dog rule was found online, so the park rule and the Italian national rule (a lead of at most 1.5 m in places open to the public and a muzzle carried) apply`;
const LEAD_LINK = { label: 'Parco del Beigua: why dogs must be on a lead in the park (PDF)', url: 'https://www.parcobeigua.it/pdf/Perche.cani.guinzaglio.nel.Beigua.pdf' };
const EEA_LINK = { label: 'Natura 2000 viewer (EEA)', url: 'https://natura2000.eea.europa.eu/' };
const DOGS = 'Keep your dog on a lead for the whole walk: the Beigua park requires a lead everywhere in the park, all year. ';
const RIDGE = 'The top of the walk is on the open ridge of the Alta Via dei Monti Liguri: turn back in thunderstorms, strong wind or mist';

const walks = [
  {
    id: 'liguria-beigua-vara-monte-argentea',
    parkId: '4135',
    name: 'Vara Inferiore to Monte Argentea',
    slug: 'vara-inferiore-monte-argentea',
    gloss: 'a woodland track and park path from a Beigua hamlet up to the Alta Via ridge at Monte Argentea, and back',
    pageName: 'Collegamento Alta Via dei Monti Liguri: Vara Inferiore – Monte Argentea',
    loop: false,
    quote: 'Partenza: Vara Inferiore (Urbe) · Arrivo: Monte Argentea (Arenzano) · Tempo di percorrenza: 2 ore 15 minuti · Difficoltà: E · Lunghezza: 5 km · Dislivello: 399 m · Segnavia: quadrato giallo pieno',
    area: 'Vara Inferiore (Urbe)',
    km1: 5,
    distance: 10,
    elevation: 414,
    hours: '3.6',
    comment: `Communes: Urbe and Arenzano. Park: Parco naturale regionale del Beigua, lead everywhere in the park. ${N2000}. Roads: Via Dano, a quiet lane, about a fifth of the walk; 80 m on the SP40 at the start. OSM marks about 3 km of the walk (out and back) T2 (mountain_hiking): caution line.`,
    startLabel: 'The church of San Giovanni Gualberto in Vara Inferiore (Urbe), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start by the church of San Giovanni Gualberto and the Albergo Vara in Vara Inferiore, a hamlet of Urbe, the start the park publishes.',
      sequence: 'Follow the park’s yellow square waymarks (path 663C) along Via Dano, a quiet lane past the little Lago del Tin, then take the path and the stony Bucastrella track up through the woods past the Rocca del Lupo and the Fonte del Lupo spring. Keep on the waymarked path as it climbs to the open ridge and the Alta Via dei Monti Liguri near the Passo Pian di Lerca, and on to Monte Argentea. Come back the same way.',
      switches: 'Via Dano lane from the church past Lago del Tin; path and Bucastrella track up through the woods past the Rocca del Lupo and the Fonte del Lupo; waymarked path up to the Alta Via near the Passo Pian di Lerca and on to Monte Argentea; back the same way.',
    },
    routeNumbers: 'From the church in Vara Inferiore, follow the park’s yellow square waymarks (path 663C) along Via Dano and up the Bucastrella track and path to the Alta Via dei Monti Liguri near the Passo Pian di Lerca and on to Monte Argentea, then back the same way.',
    shapeNote: 'The Beigua park publishes this itinerary one way, from Vara Inferiore to Monte Argentea (5 km, 399 m of climb, 2 h 15), and gives no return. ORMA walks it there and back on the same path: 10 km with 414 m up and 418 m down, measured by ORMA from EU-DEM. The time, about 3 h 35, is measured by ORMA (DIN 33466), not the park’s.',
    elevationText: 'Official one way: 5 km, 399 m of climb, 2 h 15 (Parco del Beigua). There and back on the same path: 10 km, 414 m up and 418 m down, between 644 m and 1,042 m on the line; about 3 h 35 measured by ORMA (EU-DEM 25 m, DIN 33466), since the park times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Gita Parco del Beigua WLE 2019 69.jpg',
      local: 'liguria-beigua-argentea-meadow-path.jpg',
      creator: 'Superchilum',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '16 June 2019',
      distance: 3,
      credit: 'The path across the open ridge meadows of the Beigua park, on the walk',
      alt: 'A narrow path crosses a green mountain meadow towards a rounded hill with a few dark pines, under a blue sky with big white clouds',
    },
    shade: 55,
    heat: 'moderate',
    hazards: [
      'About 3 km of the walk, out and back, is a mountain path (T2) with stony, uneven ground: wear proper shoes and watch your dog’s paws',
      RIDGE,
      'The first and last kilometre is on Via Dano, a quiet lane open to cars: keep your dog close',
    ],
    terrainType: 'Quiet lane, stony woodland track and mountain path',
    shadeDesc: 'About half in beech, chestnut and pine woods on the climb; the lane and the ridge at the top are open.',
    terrainDesc: 'A climb from Vara Inferiore, a hamlet of Urbe on the inland side of the Beigua park, through the woods on the old Bucastrella track and a waymarked park path to the open ridge of the Alta Via dei Monti Liguri at Monte Argentea, high above the sea at Arenzano.',
    waterDesc: 'No drinking water is mapped on the line (OSM). The Fonte del Lupo spring is beside the track at about km 3 but is not marked as drinking water. The Albergo Vara at the start serves food and drink when open. Bring water and a bowl for your dog.',
    dogNotes: DOGS + 'Keep your dog close on the lane at the start and on the open ridge.',
    tips: 'Start at the church in Vara Inferiore, above Urbe: 5 km and 399 m of climb one way to Monte Argentea, 2 h 15 as the park lists, and the same way back, about 3 h 35 in all by ORMA’s estimate. On a clear day the ridge looks out over the sea; the park’s 1:25,000 map shows the yellow square waymarks.',
    desc: 'A walk up from the Beigua hamlet of Vara Inferiore through the woods to the open ridge of the Alta Via dei Monti Liguri at Monte Argentea, and back the same way. The park lists 5 km one way; there and back it is 10 km, about 3 h 35.',
    sources: [PARK_LEAD, N2000, COMMUNES('Comuni di Urbe and Arenzano')],
    links: [LEAD_LINK, EEA_LINK],
  },
  {
    id: 'liguria-beigua-piampaludo-monte-rama',
    parkId: '4161',
    name: 'Piampaludo to Monte Rama',
    slug: 'piampaludo-monte-rama',
    gloss: 'lanes and park paths from Piampaludo over the Beigua plateau to the summit of Monte Rama, and back',
    pageName: 'Itinerario Piampaludo – Monte Rama',
    loop: false,
    quote: 'Partenza: Piampaludo (Sassello) · Arrivo: Monte Rama (Cogoleto) · Tempo di percorrenza: 2 ore 45 minuti · Difficoltà: E · Lunghezza: 7.5 km · Dislivello: 289 m · Segnavia: + giallo',
    area: 'Piampaludo (Sassello)',
    km1: 7.5,
    distance: 15,
    elevation: 407,
    hours: '4.75',
    comment: `Communes: Sassello and Cogoleto. Park: Parco naturale regionale del Beigua, lead everywhere in the park. ${N2000}. Roads: lanes out of Piampaludo, about a quarter of the walk; 140 m on the SP Urbe–Piampaludo, crossed. OSM marks about 7 km of the walk (out and back) T2 (mountain_hiking): caution line.`,
    startLabel: 'The village of Piampaludo (Sassello), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Piampaludo, a village of Sassello on the Beigua plateau, the start the park publishes.',
      sequence: 'Follow the park’s yellow cross waymarks (path 633) along the village lanes past the Buschiazzi houses and the sports ground, cross the Urbe–Piampaludo road and keep on the quiet lane, then take the path past Moja del Gattun across the plateau. Join the Alta Via dei Monti Liguri at Prato Ferretto and follow the ridge path past Cima Fontanaccia to the summit of Monte Rama. Come back the same way.',
      switches: 'Village lanes from Piampaludo past Buschiazzi; across the Urbe–Piampaludo road and along the quiet lane; path 633 past Moja del Gattun across the plateau; the Alta Via at Prato Ferretto; ridge path past Cima Fontanaccia to Monte Rama; back the same way.',
    },
    routeNumbers: 'From Piampaludo, follow the park’s yellow cross waymarks (path 633) along the lanes and across the plateau to the Alta Via dei Monti Liguri at Prato Ferretto, then along the ridge to the summit of Monte Rama, and back the same way.',
    shapeNote: 'The Beigua park publishes this itinerary one way, from Piampaludo to Monte Rama (7.5 km, 289 m of climb, 2 h 45), and gives no return. ORMA walks it there and back on the same path: 15 km with 407 m up and 407 m down, measured by ORMA from EU-DEM. The time, about 4 h 45, is measured by ORMA (DIN 33466), not the park’s.',
    elevationText: 'Official one way: 7.5 km, 289 m of climb, 2 h 45 (Parco del Beigua). There and back on the same path: 15 km, 407 m up and 407 m down, between 841 m and 1,129 m on the line; about 4 h 45 measured by ORMA (EU-DEM 25 m, DIN 33466), since the park times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Parco Beigua - fiume di pietre.jpg',
      local: 'liguria-beigua-rama-stone-river.jpg',
      creator: 'Riccardo Ortelli',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '16 June 2019',
      distance: 1,
      credit: 'A river of grey stones across the ridge meadows near Monte Rama, on the walk',
      alt: 'A long band of grey boulders runs across a green mountain meadow below a rounded hill with dark pines along its top, under a clear blue sky',
    },
    shade: 51,
    heat: 'moderate',
    hazards: [
      'About 7 km of the walk, out and back, is a mountain path (T2) with stony, uneven ground: wear proper shoes and watch your dog’s paws',
      RIDGE,
      'The walk crosses the Urbe–Piampaludo road near the start and follows lanes open to cars for about 2 km each way: keep your dog close',
    ],
    terrainType: 'Village lanes, plateau paths and ridge path',
    shadeDesc: 'About half in pine and beech woods on the plateau; the lanes and the ridge near Monte Rama are open.',
    terrainDesc: 'A long walk from Piampaludo, a village of Sassello on the high inland plateau of the Beigua park, across the plateau on waymarked paths to the Alta Via dei Monti Liguri and along the ridge, past the stone rivers of the Beigua geopark, to the summit of Monte Rama above Cogoleto and the sea.',
    waterDesc: 'No drinking water is mapped on the line (OSM). Bring all the water you and your dog need.',
    dogNotes: DOGS + 'Keep your dog close on the lanes at the start and where the walk crosses the road.',
    tips: 'Start in Piampaludo above Sassello: 7.5 km and 289 m of climb one way to Monte Rama, 2 h 45 as the park lists, and the same way back, about 4 h 45 in all by ORMA’s estimate. Go on a clear day for the view to the sea from the summit; the park’s 1:25,000 map shows the yellow cross waymarks.',
    desc: 'A long walk from the Beigua village of Piampaludo across the high plateau and along the ridge of the Alta Via dei Monti Liguri to the summit of Monte Rama, and back the same way. The park lists 7.5 km one way; there and back it is 15 km, about 4 h 45.',
    sources: [PARK_LEAD, N2000, COMMUNES('Comuni di Sassello and Cogoleto')],
    links: [LEAD_LINK, EEA_LINK],
  },
  {
    id: 'liguria-beigua-vara-monte-rama',
    parkId: '4162',
    name: 'Vara Inferiore to Monte Rama',
    slug: 'vara-inferiore-monte-rama',
    gloss: 'a quiet lane and woodland path from a Beigua hamlet up to the Alta Via and the summit of Monte Rama, and back',
    pageName: 'Itinerario Vara Inferiore – Monte Rama',
    loop: false,
    quote: 'Partenza: Vara Inferiore (Urbe) · Arrivo: Monte Rama (Cogoleto) · Tempo di percorrenza: 2 ore 45 minuti · Difficoltà: E · Lunghezza: 6.5 km · Dislivello: 477 m · Segnavia: rombo giallo vuoto',
    area: 'Vara Inferiore (Urbe)',
    km1: 6.5,
    distance: 13,
    elevation: 666,
    hours: '5.25',
    comment: `Communes: Urbe and Cogoleto. Park: Parco naturale regionale del Beigua, lead everywhere in the park. ${N2000}. Roads: Via Dano, a quiet lane, about a third of the walk; 60 m on the SP40 at the start. OSM marks about 9 km of the walk (out and back) T2 (mountain_hiking): caution line. The park notes the path was changed from its printed map, so the line follows the park’s current GPX.`,
    startLabel: 'The church of San Giovanni Gualberto in Vara Inferiore (Urbe), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start by the church of San Giovanni Gualberto in Vara Inferiore, a hamlet of Urbe, the start the park publishes.',
      sequence: 'Walk along Via Dano, a quiet lane past the little Lago del Tin, then follow the park’s empty yellow diamond waymarks (path 636) on the path and lane beyond it and up the long woodland path to the Piano del Bric Damè. Join the Alta Via dei Monti Liguri there and follow the ridge path past Cima Fontanaccia to the summit of Monte Rama. Come back the same way.',
      switches: 'Via Dano lane from the church past Lago del Tin; path 636 and the lane beyond; long woodland path up to the Piano del Bric Damè; the Alta Via along the ridge past Cima Fontanaccia to Monte Rama; back the same way.',
    },
    routeNumbers: 'From the church in Vara Inferiore, walk along Via Dano, then follow the park’s empty yellow diamond waymarks (path 636) up through the woods to the Alta Via dei Monti Liguri at the Piano del Bric Damè and along the ridge to Monte Rama, then back the same way.',
    shapeNote: 'The Beigua park publishes this itinerary one way, from Vara Inferiore to Monte Rama (6.5 km, 477 m of climb, 2 h 45), and gives no return. ORMA walks it there and back on the same path: 13 km with 666 m up and 670 m down, measured by ORMA from EU-DEM. The time, about 5 h 15, is measured by ORMA (DIN 33466), not the park’s.',
    elevationText: 'Official one way: 6.5 km, 477 m of climb, 2 h 45 (Parco del Beigua). There and back on the same path: 13 km, 666 m up and 670 m down, between 644 m and 1,158 m on the line; about 5 h 15 measured by ORMA (EU-DEM 25 m, DIN 33466), since the park times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Pini marittimi parco.jpg',
      local: 'liguria-beigua-rama-pine-meadow.jpg',
      creator: 'BelPatty86',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '16 June 2019',
      distance: 1,
      credit: 'Pines in the long grass of the ridge meadows near Monte Rama, on the walk',
      alt: 'Tall pine trees stand in a sunny meadow of long green grass with scattered rocks and white flowers, under a clear blue sky',
    },
    shade: 50,
    heat: 'moderate',
    hazards: [
      'About 9 km of the walk, out and back, is a mountain path (T2) with stony, uneven ground: wear proper shoes and watch your dog’s paws',
      RIDGE,
      'Via Dano, the lane at the start, is open to cars for about 2 km each way: keep your dog close',
    ],
    terrainType: 'Quiet lane, woodland path and ridge path',
    shadeDesc: 'About half in pine and beech woods on the climb; the lane and the ridge near Monte Rama are open.',
    terrainDesc: 'A steady climb from Vara Inferiore, a hamlet of Urbe on the inland side of the Beigua park, along a quiet lane and up a long woodland path to the Alta Via dei Monti Liguri, then along the open ridge past Cima Fontanaccia to the summit of Monte Rama above Cogoleto and the sea.',
    waterDesc: 'No drinking water is mapped on the line (OSM). Bring all the water you and your dog need.',
    dogNotes: DOGS + 'Keep your dog close on the lane at the start and on the open ridge.',
    tips: 'Start at the church in Vara Inferiore, above Urbe: 6.5 km and 477 m of climb one way to Monte Rama, 2 h 45 as the park lists, and the same way back, about 5 h 15 in all by ORMA’s estimate. The park changed this path from its printed map, so follow the waymarks and the line rather than an old map.',
    desc: 'A climb from the Beigua hamlet of Vara Inferiore through the woods to the Alta Via dei Monti Liguri and along the ridge to the summit of Monte Rama, and back the same way. The park lists 6.5 km one way; there and back it is 13 km, about 5 h 15.',
    sources: [PARK_LEAD, N2000, COMMUNES('Comuni di Urbe and Cogoleto')],
    links: [LEAD_LINK, EEA_LINK],
  },
];

// Italian, sentence by sentence (scripts/trail-text-it.js reads it as a dictionary).
const DOGS_IT = 'Tieni il cane al guinzaglio per tutto il percorso: il Parco del Beigua lo richiede ovunque nel parco, tutto l’anno. ';
const RIDGE_IT = 'La parte alta del percorso è sul crinale aperto dell’Alta Via dei Monti Liguri: torna indietro in caso di temporale, vento forte o nebbia';
const IT = {
  'liguria-beigua-vara-monte-argentea': {
    gloss: 'una mulattiera nel bosco e un sentiero del parco da una frazione del Beigua fino al crinale dell’Alta Via al Monte Argentea, e ritorno',
    desc: 'Un percorso da Vara Inferiore, frazione del Beigua, nel bosco fino al crinale aperto dell’Alta Via dei Monti Liguri al Monte Argentea, e ritorno per la stessa via. Il parco indica 5 km solo andata; andata e ritorno sono 10 km, circa 3 h 35.',
    tips: 'Parti dalla chiesa di Vara Inferiore, sopra Urbe: 5 km e 399 m di dislivello solo andata fino al Monte Argentea, 2 h 15 come indica il parco, e ritorno per la stessa via, circa 3 h 35 in tutto secondo la stima di ORMA. Nelle giornate limpide dal crinale si vede il mare; la carta del parco 1:25.000 riporta i segnavia a quadrato giallo.',
    terrainType: 'Stradina tranquilla, mulattiera sassosa nel bosco e sentiero di montagna',
    shadeDesc: 'Circa metà nei boschi di faggio, castagno e pino durante la salita; la stradina e il crinale in cima sono aperti.',
    terrainDesc: 'Una salita da Vara Inferiore, frazione di Urbe sul versante interno del Parco del Beigua, nel bosco lungo la vecchia mulattiera della Bucastrella e un sentiero segnato del parco fino al crinale aperto dell’Alta Via dei Monti Liguri al Monte Argentea, alto sopra il mare di Arenzano.',
    waterDesc: 'Lungo il percorso non è segnata acqua potabile (OSM). La sorgente Fonte del Lupo è accanto alla mulattiera verso il km 3, ma non è segnata come acqua potabile. L’Albergo Vara alla partenza serve cibo e bevande quando è aperto. Porta acqua e una ciotola per il cane.',
    dogNotes: DOGS_IT + 'Tienilo vicino sulla stradina alla partenza e sul crinale aperto.',
    startLabel: 'La chiesa di San Giovanni Gualberto a Vara Inferiore (Urbe), la partenza ufficiale',
    alt: 'Un sentiero stretto attraversa un prato verde di montagna verso una collina tondeggiante con qualche pino scuro, sotto un cielo azzurro con grandi nuvole bianche',
    credit: 'Il sentiero tra i prati aperti del crinale nel Parco del Beigua, lungo il percorso',
    start: 'Parti dalla chiesa di San Giovanni Gualberto e dall’Albergo Vara a Vara Inferiore, frazione di Urbe, la partenza indicata dal parco.',
    sequence: 'Segui i segnavia del parco a quadrato giallo pieno (sentiero 663C) lungo Via Dano, una stradina tranquilla oltre il laghetto Lago del Tin, poi prendi il sentiero e la mulattiera sassosa della Bucastrella in salita nel bosco oltre la Rocca del Lupo e la sorgente Fonte del Lupo. Resta sul sentiero segnato che sale al crinale aperto e all’Alta Via dei Monti Liguri vicino al Passo Pian di Lerca, e prosegui fino al Monte Argentea. Torna per la stessa via.',
    switches: 'Stradina di Via Dano dalla chiesa oltre il Lago del Tin; sentiero e mulattiera della Bucastrella in salita nel bosco oltre la Rocca del Lupo e la Fonte del Lupo; sentiero segnato fino all’Alta Via vicino al Passo Pian di Lerca e al Monte Argentea; ritorno per la stessa via.',
    hazards: [
      'Circa 3 km del percorso, tra andata e ritorno, sono un sentiero di montagna (T2) sassoso e irregolare: porta scarpe adatte e fai attenzione alle zampe del cane',
      RIDGE_IT,
      'Il primo e l’ultimo chilometro sono su Via Dano, una stradina tranquilla aperta alle auto: tieni il cane vicino',
    ],
  },
  'liguria-beigua-piampaludo-monte-rama': {
    gloss: 'stradine e sentieri del parco da Piampaludo attraverso l’altopiano del Beigua fino alla vetta del Monte Rama, e ritorno',
    desc: 'Un lungo percorso da Piampaludo, borgo del Beigua, attraverso l’altopiano e lungo il crinale dell’Alta Via dei Monti Liguri fino alla vetta del Monte Rama, e ritorno per la stessa via. Il parco indica 7,5 km solo andata; andata e ritorno sono 15 km, circa 4 h 45.',
    tips: 'Parti da Piampaludo sopra Sassello: 7,5 km e 289 m di dislivello solo andata fino al Monte Rama, 2 h 45 come indica il parco, e ritorno per la stessa via, circa 4 h 45 in tutto secondo la stima di ORMA. Scegli una giornata limpida per la vista sul mare dalla vetta; la carta del parco 1:25.000 riporta i segnavia a croce gialla.',
    terrainType: 'Stradine di paese, sentieri sull’altopiano e sentiero di crinale',
    shadeDesc: 'Circa metà nei boschi di pino e faggio sull’altopiano; le stradine e il crinale vicino al Monte Rama sono aperti.',
    terrainDesc: 'Un lungo percorso da Piampaludo, borgo di Sassello sull’alto altopiano interno del Parco del Beigua, attraverso l’altopiano su sentieri segnati fino all’Alta Via dei Monti Liguri e lungo il crinale, oltre i fiumi di pietre del geoparco del Beigua, fino alla vetta del Monte Rama sopra Cogoleto e il mare.',
    waterDesc: 'Lungo il percorso non è segnata acqua potabile (OSM). Porta tutta l’acqua che serve a te e al cane.',
    dogNotes: DOGS_IT + 'Tienilo vicino sulle stradine alla partenza e dove il percorso attraversa la strada.',
    startLabel: 'Il borgo di Piampaludo (Sassello), la partenza ufficiale',
    alt: 'Una lunga fascia di massi grigi attraversa un prato verde di montagna sotto una collina tondeggiante con pini scuri sulla cima, sotto un cielo azzurro limpido',
    credit: 'Un fiume di pietre grigie tra i prati del crinale vicino al Monte Rama, lungo il percorso',
    start: 'Parti da Piampaludo, borgo di Sassello sull’altopiano del Beigua, la partenza indicata dal parco.',
    sequence: 'Segui i segnavia del parco a croce gialla (sentiero 633) lungo le stradine del paese oltre le case Buschiazzi e il campo sportivo, attraversa la strada Urbe–Piampaludo e prosegui sulla stradina tranquilla, poi prendi il sentiero oltre Moja del Gattun attraverso l’altopiano. Raggiungi l’Alta Via dei Monti Liguri a Prato Ferretto e segui il sentiero di crinale oltre Cima Fontanaccia fino alla vetta del Monte Rama. Torna per la stessa via.',
    switches: 'Stradine di paese da Piampaludo oltre Buschiazzi; attraversamento della strada Urbe–Piampaludo e stradina tranquilla; sentiero 633 oltre Moja del Gattun attraverso l’altopiano; l’Alta Via a Prato Ferretto; sentiero di crinale oltre Cima Fontanaccia fino al Monte Rama; ritorno per la stessa via.',
    hazards: [
      'Circa 7 km del percorso, tra andata e ritorno, sono un sentiero di montagna (T2) sassoso e irregolare: porta scarpe adatte e fai attenzione alle zampe del cane',
      RIDGE_IT,
      'Il percorso attraversa la strada Urbe–Piampaludo vicino alla partenza e segue stradine aperte alle auto per circa 2 km all’andata e al ritorno: tieni il cane vicino',
    ],
  },
  'liguria-beigua-vara-monte-rama': {
    gloss: 'una stradina tranquilla e un sentiero nel bosco da una frazione del Beigua fino all’Alta Via e alla vetta del Monte Rama, e ritorno',
    desc: 'Una salita da Vara Inferiore, frazione del Beigua, nel bosco fino all’Alta Via dei Monti Liguri e lungo il crinale fino alla vetta del Monte Rama, e ritorno per la stessa via. Il parco indica 6,5 km solo andata; andata e ritorno sono 13 km, circa 5 h 15.',
    tips: 'Parti dalla chiesa di Vara Inferiore, sopra Urbe: 6,5 km e 477 m di dislivello solo andata fino al Monte Rama, 2 h 45 come indica il parco, e ritorno per la stessa via, circa 5 h 15 in tutto secondo la stima di ORMA. Il parco ha modificato questo sentiero rispetto alla sua carta stampata: segui i segnavia e la traccia, non una carta vecchia.',
    terrainType: 'Stradina tranquilla, sentiero nel bosco e sentiero di crinale',
    shadeDesc: 'Circa metà nei boschi di pino e faggio durante la salita; la stradina e il crinale vicino al Monte Rama sono aperti.',
    terrainDesc: 'Una salita costante da Vara Inferiore, frazione di Urbe sul versante interno del Parco del Beigua, lungo una stradina tranquilla e su per un lungo sentiero nel bosco fino all’Alta Via dei Monti Liguri, poi lungo il crinale aperto oltre Cima Fontanaccia fino alla vetta del Monte Rama sopra Cogoleto e il mare.',
    waterDesc: 'Lungo il percorso non è segnata acqua potabile (OSM). Porta tutta l’acqua che serve a te e al cane.',
    dogNotes: DOGS_IT + 'Tienilo vicino sulla stradina alla partenza e sul crinale aperto.',
    startLabel: 'La chiesa di San Giovanni Gualberto a Vara Inferiore (Urbe), la partenza ufficiale',
    alt: 'Alti pini in un prato soleggiato di erba alta e verde con sassi sparsi e fiori bianchi, sotto un cielo azzurro limpido',
    credit: 'Pini nell’erba alta dei prati del crinale vicino al Monte Rama, lungo il percorso',
    start: 'Parti dalla chiesa di San Giovanni Gualberto a Vara Inferiore, frazione di Urbe, la partenza indicata dal parco.',
    sequence: 'Cammina lungo Via Dano, una stradina tranquilla oltre il laghetto Lago del Tin, poi segui i segnavia del parco a rombo giallo vuoto (sentiero 636) sul sentiero e sulla stradina successiva e su per il lungo sentiero nel bosco fino al Piano del Bric Damè. Lì raggiungi l’Alta Via dei Monti Liguri e segui il sentiero di crinale oltre Cima Fontanaccia fino alla vetta del Monte Rama. Torna per la stessa via.',
    switches: 'Stradina di Via Dano dalla chiesa oltre il Lago del Tin; sentiero 636 e la stradina successiva; lungo sentiero nel bosco fino al Piano del Bric Damè; l’Alta Via lungo il crinale oltre Cima Fontanaccia fino al Monte Rama; ritorno per la stessa via.',
    hazards: [
      'Circa 9 km del percorso, tra andata e ritorno, sono un sentiero di montagna (T2) sassoso e irregolare: porta scarpe adatte e fai attenzione alle zampe del cane',
      RIDGE_IT,
      'Via Dano, la stradina alla partenza, è aperta alle auto per circa 2 km all’andata e al ritorno: tieni il cane vicino',
    ],
  },
};

const LINES = {
  'liguria-beigua-vara-monte-argentea': { km: 10, ascent: 414, time: '3:37' },
  'liguria-beigua-piampaludo-monte-rama': { km: 15, ascent: 407, time: '4:44' },
  'liguria-beigua-vara-monte-rama': { km: 13, ascent: 666, time: '5:16' },
};
const NAMES_IT = {
  'liguria-beigua-vara-monte-argentea': 'Da Vara Inferiore al Monte Argentea',
  'liguria-beigua-piampaludo-monte-rama': 'Da Piampaludo al Monte Rama',
  'liguria-beigua-vara-monte-rama': 'Da Vara Inferiore al Monte Rama',
};
for (const walk of walks) {
  walk.page = `https://www.parcobeigua.it/iti_dettaglio.php?id_iti=${walk.parkId}`;
  // The park publishes each itinerary's line as a GPX file; the figures are the there-and-back ones.
  walk.line = { gpx: `https://www.parcobeigua.it/gpx/PRBEI_${walk.parkId}.gpx`, ...LINES[walk.id] };
  walk.it = IT[walk.id];
  walk.itName = NAMES_IT[walk.id];
}

module.exports = {
  batch: 'Liguria batch 1 (Beigua park)',
  at: '2026-11-21T22:00:00.000Z',
  source: {
    portal: 'the Parco naturale regionale del Beigua (Ente Parco del Beigua), on its own website',
    publisher: 'Parco naturale regionale del Beigua (Ente Parco)',
    operator: 'Parco naturale regionale del Beigua',
    authority: 'Ente Parco del Beigua',
    tag: 'park authority',
    header: () => 'Liguria batch 1, Beigua park; one way on the park’s page, walked there and back, owner rule of 12 November 2026',
    oneWayNote: 'as the park gives only the net gain one way',
    pageLabel: w => `Parco naturale regionale del Beigua, “${w.pageName}” (its itinerary page, with figures and GPX)`,
    guideLabel: w => `Parco del Beigua, ${w.pageName} (itinerary page)`,
    linkLabel: w => `Parco del Beigua, ${w.pageName}`,
  },
  countNote: 'with the first Liguria walks, from the Beigua park: Vara Inferiore to Monte Argentea, Piampaludo to Monte Rama and Vara Inferiore to Monte Rama (each one way on the park\'s page, walked there and back).',
  walks,
};

// Liguria batch 4 (Parco Nazionale delle Cinque Terre, its own itinerary pages): two park paths, screened on
// 1 December 2026 from the park's "rete sentieristica" (55 itineraries: 25 open E/T paths with a destination or
// a length worth walking; 14 dry-built on the park's own KMZ tracks; 5 drawable within ±10%; 2 past roads and
// photo). The park publishes each path one way with its own times out and back, so ORMA walks them there and back
// on the same path (owner rule of 12 November 2026; single stages of multi-day routes such as the AV5T, owner
// 28 November 2026): km doubled, time = the park's outward + return times, climb measured (EU-DEM 25 m), as the
// park gives one height-gain figure only. Both stay below 800 m: good walks in winter.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PAGE = id => `https://www.parconazionale5terre.it/iti_dettaglio.php?id_iti=${id}`;
const PARK_RULE = 'The whole walk is in the Parco Nazionale delle Cinque Terre, which asks for dogs always on a lead in the park (“I cani possono essere condotti sempre al guinzaglio”; park FAQ, item 17), for the wildlife and for safety on narrow, steep paths';
const PARK_LINK = { label: 'Parco Nazionale delle Cinque Terre, FAQ (item 17: dogs always on a lead)', url: 'https://www.parconazionale5terre.it/pagina.php?id=334' };
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const CARD = 'The park charges for the Sentiero Verde Azzurro (the coast path between the villages) only, with the Cinque Terre Card; this path is part of the free network (park FAQ, item 7)';
const DOGS = 'The Cinque Terre park asks for dogs always on a lead; keep yours close on the steps and where the path is narrow.';
const DOGS_IT = 'Il Parco delle Cinque Terre chiede di tenere i cani sempre al guinzaglio; tieni il tuo vicino sulle scalinate e dove il sentiero è stretto.';
const IMG = 'liguria-cinque-terre-1/img/';

const walks = [
  {
    id: 'liguria-cinque-terre-manarola-marvede',
    parkId: 3451,
    name: 'Manarola to the Sella del Monte Marvede (path 506)',
    slug: 'manarola-sella-monte-marvede-path-506',
    gloss: 'the old stepped path from Manarola up through olive groves and vineyard terraces past Volastra to the woods and the ridge of the Cinque Terre at the Sella del Monte Marvede, and back',
    pageName: '506 (ex n. 6) Manarola - Bivio AV5T (Sella di Monte Marvede)',
    loop: false,
    quote: 'Tempo di andata: 2 ore 40 minuti · Tempo di ritorno: 2 ore 15 minuti · Difficoltà: E - Escursionistico · Lunghezza: 4.031 km · Dislivello: 635 m · Comuni interessati: Riomaggiore',
    area: 'Manarola – Piè di Fiesse – Volastra – Case Bovera – Sella del Monte Marvede (Riomaggiore, Cinque Terre)',
    km1: 4,
    distance: 8.1,
    elevation: 640,
    hours: '4.9',
    comment: 'Commune: Riomaggiore (Manarola, Volastra). The whole walk is in the Parco Nazionale delle Cinque Terre: dogs always on a lead (park FAQ 17). Free path (only the Sentiero Verde Azzurro needs the Cinque Terre Card). Roads: about 1.4 km of village street and lane out and back (18%: Via Discovolo in Manarola, Volastra), 230 m on or beside the SP51 (the few metres the page names at Piè di Fiesse and the crossing at Volastra); the rest steps and path. OSM sac_scale: hiking or untagged only. Climb measured (EU-DEM): 640 m up and down there and back (the park gives 635 m one way). Below 700 m: a winter walk. Photo: the stepped mule track up to Volastra, Commons, 4 m from the line.',
    startLabel: 'Manarola, the village centre by the church of San Lorenzo, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Manarola, in the village centre below the church of San Lorenzo, the start the park gives; Manarola has a station on the Cinque Terre railway.',
      sequence: 'Follow path 506 up the valley on the right of the Groppo stream. At Piè di Fiesse, where paths 506V and 502 leave on the right, walk a few metres along the SP51 towards Groppo, then leave the tarmac and climb on the left through olive groves, past a shrine to San Michele. An easy flight of steps climbs the slope to the village of Volastra (fountain); cross the SP51 there and keep climbing on the tarmac lane (the last stretch of path 530, the Via dei Santuari). Take the narrow lane on the left along an olive grove to the junction with path 506V coming up from Groppo, and climb to Case Bovera, where the vineyard terraces end and the woods begin (path 585 leaves on the right). Path 506 climbs on through the woods to the south-east saddle of Monte Marvede, above Corniglia, where it crosses the AV5T ridge path. Come back the same way.',
      switches: 'Path 506 up the Groppo valley from Manarola; a few metres on the SP51 at Piè di Fiesse, then left through the olive groves; steps up to Volastra; across the SP51 and up the lane (path 530); left on the narrow lane to the 506V junction; up to Case Bovera; through the woods to the Sella del Monte Marvede and the AV5T; back the same way.',
    },
    routeNumbers: 'Park path 506 (ex 6) from Manarola by Volastra and Case Bovera to the Sella del Monte Marvede on the AV5T, as the Parco Nazionale delle Cinque Terre describes it, and back the same way.',
    shapeNote: 'The Cinque Terre park publishes path 506 one way, from Manarola up to the AV5T at the Sella del Monte Marvede (4 km, 635 m of climb), with its own times out (2 h 40) and back (2 h 15). ORMA walks it there and back on the same path: 8.1 km, 4 h 55 as the park times it, with 640 m up and 640 m down measured by ORMA from EU-DEM.',
    elevationText: 'Official one way: 4 km, 635 m of climb; 2 h 40 up and 2 h 15 down (Parco Nazionale delle Cinque Terre). There and back on the same path: 8.1 km, 4 h 55, with 640 m up and 640 m down measured by ORMA (EU-DEM 25 m), between 44 m at Manarola and 673 m on the ridge.',
    photo: {
      platform: 'commons',
      file: 'Riomaggiore Volastra lub 2023-06-28 img01 Aufstieg.jpg',
      local: 'liguria-manarola-volastra-stairway.jpg',
      src: IMG + 'manarola-volastra-stairway.jpg',
      creator: 'Lukas Beck',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '28 June 2023',
      distance: 4,
      credit: 'The stepped mule track up to Volastra, on the walk',
      alt: 'A wide stone stairway climbs between an old dry-stone wall with a doorway and olive trees, with a walker high up the steps, on a bright summer day',
    },
    shade: 36,
    heat: 'high',
    hazards: [
      'The whole walk is in the Cinque Terre park, which asks for dogs always on a lead',
      'Long flights of stone steps, up and down: hard work for older dogs and short legs, and hot stone in summer',
      'A few metres on the SP51 at Piè di Fiesse and a crossing at Volastra: keep your dog close on the road',
      'The terraces below Volastra are open and sunny: in summer start early and carry plenty of water',
    ],
    terrainType: 'Stone steps, terrace paths and a woodland path',
    shadeDesc: 'Mostly open on the terraces between Manarola and Case Bovera; shaded in the woods above, to the ridge.',
    terrainDesc: 'The old mule track from Manarola to the ridge: stone steps up the Groppo valley and the terraced slopes of olive groves and vineyards to the village of Volastra and Case Bovera, then a path through maritime pine, chestnut and Mediterranean scrub to the Sella del Monte Marvede on the AV5T.',
    waterDesc: 'The park lists a fountain at the junction of paths 502 and 506V, at Piè di Fiesse, and one at Volastra; bring water and a bowl for your dog all the same.',
    dogNotes: DOGS,
    tips: 'Start in Manarola, reachable by train: 4 km and 635 m of climb one way to the ridge, as the park lists, and the same way back, 4 h 55 in all on the park’s own times. A good winter walk; in summer start early, as the terraces are hot.',
    desc: 'The old stepped path from Manarola up through olive groves and vineyard terraces past Volastra to the woods and the Cinque Terre ridge at the Sella del Monte Marvede, and back the same way. The park lists 4 km one way; there and back it is 8.1 km, 4 h 55.',
    sources: [PARK_RULE, CARD],
    links: [PARK_LINK, NATIONAL_LINK],
    line: { km: 8.1, ascent: 640, time: '4:55', guidefile: 'liguria-cinque-terre-1/manarola-506.gpx' },
    itName: 'Da Manarola alla Sella del Monte Marvede (sentiero 506)',
    it: {
      gloss: 'l’antica mulattiera a gradini da Manarola su tra uliveti e vigneti terrazzati oltre Volastra fino al bosco e al crinale delle Cinque Terre alla Sella del Monte Marvede, e ritorno',
      desc: 'L’antica mulattiera a gradini da Manarola su tra uliveti e vigneti terrazzati oltre Volastra fino al bosco e al crinale delle Cinque Terre alla Sella del Monte Marvede, e ritorno per la stessa via. Il Parco indica 4 km di sola andata; andata e ritorno sono 8,1 km, 4 h 55.',
      tips: 'Parti da Manarola, raggiungibile in treno: 4 km e 635 m di dislivello in sola andata fino al crinale, come indica il Parco, e ritorno per la stessa via, 4 h 55 in tutto con i tempi del Parco. Un bel percorso d’inverno; d’estate parti presto, perché i terrazzamenti sono caldi.',
      terrainType: 'Scalinate in pietra, sentieri tra i terrazzamenti e un sentiero nel bosco',
      shadeDesc: 'Quasi tutto aperto sui terrazzamenti tra Manarola e Case Bovera; all’ombra nel bosco più in alto, fino al crinale.',
      terrainDesc: 'L’antica mulattiera da Manarola al crinale: scalinate in pietra su per la valle del Groppo e i pendii terrazzati di uliveti e vigneti fino al borgo di Volastra e a Case Bovera, poi un sentiero tra pino marittimo, castagno e macchia mediterranea fino alla Sella del Monte Marvede sull’AV5T.',
      waterDesc: 'Il Parco segnala una fontana al bivio dei sentieri 502 e 506V, a Piè di Fiesse, e una a Volastra; porta comunque acqua e una ciotola per il cane.',
      dogNotes: DOGS_IT,
      startLabel: 'Manarola, il centro del paese presso la chiesa di San Lorenzo, la partenza indicata',
      alt: 'Un’ampia scalinata in pietra sale tra un vecchio muro a secco con una porta e gli ulivi, con un escursionista in alto sui gradini, in una luminosa giornata d’estate',
      credit: 'La mulattiera a gradini che sale a Volastra, lungo il percorso',
      start: 'Parti da Manarola, nel centro del paese sotto la chiesa di San Lorenzo, la partenza indicata dal Parco; Manarola ha la stazione sulla ferrovia delle Cinque Terre.',
      sequence: 'Segui il sentiero 506 su per la vallata, sulla destra del torrente Groppo. A Piè di Fiesse, dove a destra si staccano i sentieri 506V e 502, percorri per pochi metri la SP51 in direzione Groppo, poi lascia l’asfalto e sali a sinistra tra gli uliveti, accanto a un’edicola dedicata a San Michele. Una comoda scalinata risale il pendio fino al borgo di Volastra (fontana); lì attraversa la SP51 e continua a salire sulla stradina asfaltata (il tratto finale del sentiero 530, la Via dei Santuari). Imbocca a sinistra lo stretto viottolo lungo un uliveto fino al bivio con la variante 506V che sale da Groppo, e sali a Case Bovera, dove finiscono i terrazzamenti a vigna e inizia il bosco (a destra si stacca il sentiero 585). Il 506 sale ancora nel bosco fino alla sella sud-est del Monte Marvede, sopra Corniglia, dove incrocia il sentiero di crinale AV5T. Torna per la stessa via.',
      switches: 'Sentiero 506 su per la valle del Groppo da Manarola; pochi metri sulla SP51 a Piè di Fiesse, poi a sinistra tra gli uliveti; scalinata fino a Volastra; attraverso la SP51 e su per la stradina (sentiero 530); a sinistra sul viottolo fino al bivio con il 506V; su fino a Case Bovera; nel bosco fino alla Sella del Monte Marvede e all’AV5T; ritorno per la stessa via.',
      hazards: [
        'Tutto il percorso è nel Parco delle Cinque Terre, che chiede di tenere i cani sempre al guinzaglio',
        'Lunghe scalinate in pietra, in salita e in discesa: faticose per i cani anziani o dalle zampe corte, e pietra calda d’estate',
        'Pochi metri sulla SP51 a Piè di Fiesse e un attraversamento a Volastra: tieni il cane vicino sulla strada',
        'I terrazzamenti sotto Volastra sono aperti e soleggiati: d’estate parti presto e porta molta acqua',
      ],
    },
  },
  {
    id: 'liguria-cinque-terre-telegrafo-cigoletta',
    parkId: 3583,
    name: 'Colle del Telegrafo to Cigoletta on the Cinque Terre ridge (AV5T)',
    slug: 'colle-del-telegrafo-cigoletta-av5t',
    gloss: 'the woodland ridge path of the Alta Via delle Cinque Terre from the Colle del Telegrafo past the La Croce pass, Monte Galera and the fallen menhir of Monte Capri to the clearing at Cigoletta above Corniglia, with views down to the five villages, and back',
    pageName: '598-2 (AV5T 1) Telegrafo - Cigoletta',
    loop: false,
    quote: 'Tempo di andata: 2 ore 40 minuti · Tempo di ritorno: 2 ore 40 minuti · Difficoltà: E - Escursionistico · Lunghezza: 6.949 km · Dislivello: 239 m',
    area: 'Colle del Telegrafo – Lo Spaccato – Valico La Croce – Costa Galera – Monte Capri – Sella del Monte Marvede – Cigoletta (Riomaggiore, Cinque Terre)',
    km1: 6.9,
    distance: 13.9,
    elevation: 438,
    hours: '5.35',
    comment: 'Communes: Riomaggiore and the La Spezia side of the ridge (no commune dog rule found online beyond the park’s). The whole walk is in or on the edge of the Parco Nazionale delle Cinque Terre: dogs always on a lead (park FAQ 17). Free path. Roads: 30 m at the Colle del Telegrafo, the rest wide dirt track (3.4 km out and back) and path. OSM sac_scale: about 10.7 km (out and back) T2 (mountain_hiking): caution line. A single stage of the AV5T (owner, 28 Nov 2026: stages of multi-day routes in scope). The page also mentions an unmarked path to the summit of Monte Le Croci: not part of this walk. Climb measured (EU-DEM): 438 m up and down there and back (the park gives 239 m one way). Between 515 m and 743 m: a winter walk. Photo: the view from the ridge over Volastra to Punta Mesco, Commons, 7 m from the line.',
    startLabel: 'Colle del Telegrafo (513 m), on the road from La Spezia to Riomaggiore, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Colle del Telegrafo (513 m), the pass on the road from La Spezia to Riomaggiore, where the AV5T crosses it, the start the park gives.',
      sequence: 'Follow the AV5T up from the Telegrafo to the notch between Monte Verrugoli and Monte Bramapane, at “lo Spaccato”, near the remains of a large military fort. The path becomes a wide dirt track, almost level, with wide views over the Cinque Terre, to the La Croce pass, where path 501 goes down to Riomaggiore. From here the path narrows and climbs towards Monte Galera; on the level Costa Galera it passes path 502 down to Manarola, near a small natural cave, and reaches the little saddle of Monte Capri and its fallen menhir. Stay on the level path, first on the sea side under Monte Capri, then on the Val di Vara side on Monte Cuna, and come back to the Cinque Terre side with a steep descent to the east saddle of Monte Marvede. Between the east and west saddles of Monte Marvede you cross paths 506 and 587, down to Manarola and Corniglia, and a short level stretch through holm oak, Turkey oak and broom brings you to the clearing at Cigoletta (611 m). Come back the same way.',
      switches: 'AV5T up from the Colle del Telegrafo to lo Spaccato; level dirt track to the La Croce pass (path 501); up towards Monte Galera; along the Costa Galera past path 502 to the Monte Capri saddle; level path round Monte Capri and Monte Cuna; steep descent to the Sella del Monte Marvede (paths 506 and 587); level to Cigoletta; back the same way.',
    },
    routeNumbers: 'Park path 598 (AV5T, stage 1) from the Colle del Telegrafo by lo Spaccato, the La Croce pass, the Costa Galera and the Sella del Monte Marvede to Cigoletta, along the Alta Via delle Cinque Terre, as the Parco Nazionale delle Cinque Terre describes it, and back the same way.',
    shapeNote: 'The Cinque Terre park publishes this stretch of the AV5T one way, from the Colle del Telegrafo to Cigoletta (6.9 km, 239 m of climb), with its own times out (2 h 40) and back (2 h 40). ORMA walks it there and back on the same path: 13.9 km, 5 h 20 as the park times it, with 438 m up and 438 m down measured by ORMA from EU-DEM along the ridge’s ups and downs.',
    elevationText: 'Official one way: 6.9 km, 239 m of climb; 2 h 40 each way (Parco Nazionale delle Cinque Terre). There and back on the same path: 13.9 km, 5 h 20, with 438 m up and 438 m down measured by ORMA (EU-DEM 25 m), between 515 m at the Telegrafo and 743 m on the ridge.',
    photo: {
      platform: 'commons',
      file: 'Volastra e punta Mesco - panoramio.jpg',
      local: 'liguria-telegrafo-ridge-volastra-mesco.jpg',
      src: IMG + 'telegrafo-ridge-volastra-mesco.jpg',
      creator: 'Terensky',
      licence: 'CC BY 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
      date: '20 July 2011',
      distance: 7,
      credit: 'The view from the ridge over Volastra to Punta Mesco, on the walk',
      alt: 'A wooded ridge drops to the sea, with the small village of Volastra on its terraces below and the grey cliffs of the Punta Mesco headland across a deep blue bay',
    },
    shade: 97,
    heat: 'moderate',
    hazards: [
      'The whole walk is in the Cinque Terre park, which asks for dogs always on a lead',
      'About 10.7 km (out and back) is graded T2 (mountain path), with a steep, stony descent to the Sella del Monte Marvede (a climb on the way back): take it slowly with older dogs',
      'A long walk with no water on the ridge: carry enough for you and your dog',
      'The start at the Colle del Telegrafo is on a through road: keep your dog close there',
    ],
    terrainType: 'Ridge path and wide dirt track',
    shadeDesc: 'Almost all shaded: maritime pine, holm oak and chestnut woods along the ridge, with open viewpoints over the sea.',
    terrainDesc: 'The first stage of the Alta Via delle Cinque Terre: the wooded ridge between the sea and the Val di Vara, from the Colle del Telegrafo past an old fort, the La Croce pass, Monte Galera and the fallen menhir of Monte Capri to Cigoletta above Corniglia, with the five villages far below.',
    waterDesc: 'The park lists no water on the ridge: bring plenty for you and your dog.',
    dogNotes: DOGS,
    tips: 'Start at the Colle del Telegrafo above Riomaggiore: 6.9 km one way to Cigoletta, as the park lists, and the same way back, 5 h 20 in all on the park’s own times. A good winter walk, shaded in summer.',
    desc: 'The woodland ridge path of the Alta Via delle Cinque Terre from the Colle del Telegrafo past the La Croce pass, Monte Galera and the fallen menhir of Monte Capri to Cigoletta above Corniglia, with views down to the villages, and back the same way. The park lists 6.9 km one way; there and back it is 13.9 km, 5 h 20.',
    sources: [PARK_RULE, CARD],
    links: [PARK_LINK, NATIONAL_LINK],
    line: { km: 13.9, ascent: 438, time: '5:20', guidefile: 'liguria-cinque-terre-1/telegrafo-cigoletta-598.gpx' },
    itName: 'Dal Colle del Telegrafo alla Cigoletta sul crinale delle Cinque Terre (AV5T)',
    it: {
      gloss: 'il sentiero di crinale nel bosco dell’Alta Via delle Cinque Terre dal Colle del Telegrafo oltre il valico La Croce, il Monte Galera e il menhir riverso del Monte Capri fino allo slargo della Cigoletta sopra Corniglia, con la vista sui cinque borghi, e ritorno',
      desc: 'Il sentiero di crinale nel bosco dell’Alta Via delle Cinque Terre dal Colle del Telegrafo oltre il valico La Croce, il Monte Galera e il menhir riverso del Monte Capri fino alla Cigoletta sopra Corniglia, con la vista sui borghi, e ritorno per la stessa via. Il Parco indica 6,9 km di sola andata; andata e ritorno sono 13,9 km, 5 h 20.',
      tips: 'Parti dal Colle del Telegrafo sopra Riomaggiore: 6,9 km di sola andata fino alla Cigoletta, come indica il Parco, e ritorno per la stessa via, 5 h 20 in tutto con i tempi del Parco. Un bel percorso d’inverno, all’ombra d’estate.',
      terrainType: 'Sentiero di crinale e ampio sterrato',
      shadeDesc: 'Quasi tutto all’ombra: pinete a pino marittimo, lecceta e castagneto lungo il crinale, con punti panoramici aperti sul mare.',
      terrainDesc: 'La prima tappa dell’Alta Via delle Cinque Terre: il crinale boscoso tra il mare e la Val di Vara, dal Colle del Telegrafo oltre un vecchio forte, il valico La Croce, il Monte Galera e il menhir riverso del Monte Capri fino alla Cigoletta sopra Corniglia, con i cinque borghi in basso.',
      waterDesc: 'Il Parco non segnala acqua sul crinale: portane molta per te e per il cane.',
      dogNotes: DOGS_IT,
      startLabel: 'Colle del Telegrafo (513 m), sulla strada da La Spezia a Riomaggiore, la partenza indicata',
      alt: 'Un crinale boscoso scende verso il mare, con il piccolo borgo di Volastra sui terrazzamenti in basso e le falesie grigie della Punta Mesco oltre una baia blu intenso',
      credit: 'La vista dal crinale su Volastra e Punta Mesco, lungo il percorso',
      start: 'Parti dal Colle del Telegrafo (513 m), il valico sulla strada da La Spezia a Riomaggiore dove passa l’AV5T, la partenza indicata dal Parco.',
      sequence: 'Segui l’AV5T in salita dal Telegrafo fino all’intaglio tra il Monte Verrugoli e il Monte Bramapane, in località “lo Spaccato”, presso i resti di un grande forte militare. Il sentiero diventa un ampio sterrato, quasi pianeggiante, con grandi vedute sulle Cinque Terre, fino al valico La Croce, dove il sentiero 501 scende verso Riomaggiore. Da qui il sentiero si restringe e risale verso il Monte Galera; nel tratto pianeggiante della Costa Galera passa accanto al sentiero 502 che scende a Manarola, vicino a una piccola grotta naturale, e raggiunge la selletta del Monte Capri con il suo menhir riverso. Resta sul sentiero pianeggiante, prima sul versante a mare sotto il Monte Capri, poi sul versante della Val di Vara sul Monte Cuna, e rientra sulle Cinque Terre con una ripida discesa alla sella est del Monte Marvede. Tra la sella est e quella ovest del Monte Marvede incroci i sentieri 506 e 587, che scendono a Manarola e a Corniglia, e un breve tratto pianeggiante tra lecci, cerri e ginestroni porta allo slargo della Cigoletta (611 m). Torna per la stessa via.',
      switches: 'AV5T in salita dal Colle del Telegrafo fino allo Spaccato; sterrato pianeggiante fino al valico La Croce (sentiero 501); salita verso il Monte Galera; lungo la Costa Galera oltre il sentiero 502 fino alla selletta del Monte Capri; sentiero pianeggiante intorno al Monte Capri e al Monte Cuna; discesa ripida alla Sella del Monte Marvede (sentieri 506 e 587); in piano fino alla Cigoletta; ritorno per la stessa via.',
      hazards: [
        'Tutto il percorso è nel Parco delle Cinque Terre, che chiede di tenere i cani sempre al guinzaglio',
        'Circa 10,7 km (andata e ritorno) sono di grado T2 (sentiero di montagna), con una discesa ripida e sassosa verso la Sella del Monte Marvede (in salita al ritorno): affrontala con calma con i cani anziani',
        'Un percorso lungo senza acqua sul crinale: portane abbastanza per te e per il cane',
        'La partenza al Colle del Telegrafo è su una strada di passaggio: lì tieni il cane vicino',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = PAGE(walk.parkId);
}

module.exports = {
  batch: 'Liguria batch 4 (Parco Nazionale delle Cinque Terre)',
  at: '2026-12-01T22:00:00.000Z',
  source: {
    portal: 'the Parco Nazionale delle Cinque Terre (Ente Parco) on its own website',
    publisher: 'Parco Nazionale delle Cinque Terre (Ente Parco)',
    operator: 'Parco Nazionale delle Cinque Terre',
    authority: 'Ente Parco Nazionale delle Cinque Terre',
    tag: 'park authority',
    name: 'Parco Nazionale delle Cinque Terre',
    header: () => 'Liguria batch 4, Parco Nazionale delle Cinque Terre; one way on the park’s page with its times out and back, walked there and back, owner rules of 12 and 28 November 2026',
    oneWayNote: 'as the park gives one height-gain figure only',
    pageLabel: w => `Parco Nazionale delle Cinque Terre, “${w.pageName}” (its itinerary page, with figures, times and KMZ track)`,
    guideLabel: w => `Parco Nazionale delle Cinque Terre, ${w.pageName} (itinerary page)`,
    linkLabel: w => `Parco Nazionale delle Cinque Terre, ${w.pageName}`,
  },
  countNote: 'with the first Cinque Terre walks, from the national park: Manarola to the Sella del Monte Marvede on path 506 and the AV5T ridge from the Colle del Telegrafo to Cigoletta (each one way on the park\'s page, walked there and back).',
  walks,
};

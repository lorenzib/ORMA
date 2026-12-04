// Seefeld batch 1 (Tourismusverband Seefeld on Outdooractive, queue row 99): three walks from Mösern on
// the Seefeld plateau. The W30 winter walk on the Friedensweg (Path of Peace) round the Möserer See to the
// Friedensglocke, a path the board clears in winter and lists for every month; the loop from the Möserer
// See over the Wildmoos to the Lottenseehütte; and the longer loop round the Brunschkopf to its viewing
// platform, the Wildmoosalm and the Lottensee.
// Screen of queue row 99 on 4 December 2026 (11 tours, 8 in size, all 8 drawn, 3 pass with a photo); the
// funnel and the holds are in the shared notes (screen-seefeld.md).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies: the commune's own rule first, then the Tyrol default.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `seefeld-1/img/${file}` });
const BYSA4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const ALL_YEAR = (name, oaId) => ({ months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], source: { label: `Tourismusverband Seefeld, ${name} (Outdooractive, best season)`, url: `https://www.outdooractive.com/de/r/${oaId}`, accessedAt: '2026-12-04' } });

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];

const SEEFELD = {
  portal: 'the Tourismusverband Seefeld on Outdooractive',
  publisher: 'Tourismusverband Seefeld (on Outdooractive)',
  operator: 'Region Seefeld',
  authority: 'Tourismusverband Seefeld',
  name: 'Region Seefeld',
  pageLabel: w => `Tourismusverband Seefeld on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Region Seefeld, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Region Seefeld on Outdooractive, ${w.pageName}`,
};

const TELFS_RULE = 'Gemeinde Telfs, Leinenzwang-Verordnung, as given on oesterreich.gv.at (“Leben in der Gemeinde Telfs”, read 4 December 2026): dogs on a lead of at most 2 m all year in public places and parks, on public ground in the village, on field, walking, hiking and cycling paths outside the village, and on grazed pasture, except the areas shown on the plan attached to the order';
const PETTNAU_RULE = 'Gemeinde Pettnau, Leinenzwang-Verordnung, as given on oesterreich.gv.at (“Leben in der Gemeinde Pettnau”, read 4 December 2026): outside buildings and fenced grounds, dogs on a short lead or with a muzzle';
const TELFS_NOTE = 'Telfs, which Mösern and the Wildmoos belong to, orders a lead of at most 2 m all year on walking and hiking paths outside the village and on grazed pasture (commune ordinance, as Telfs told oesterreich.gv.at), so keep your dog on a lead for the whole walk and carry a muzzle';
const TELFS_NOTE_IT = 'Telfs, a cui appartengono Mösern e il Wildmoos, impone tutto l’anno un guinzaglio di massimo 2 m su sentieri e strade di campagna fuori dal paese e sui pascoli (ordinanza comunale, come Telfs ha comunicato a oesterreich.gv.at), quindi tieni il cane al guinzaglio per tutto il percorso e porta la museruola';

const MAIN_ROAD = 'The walk starts on the main road through Mösern and crosses it: keep your dog on a short lead there';
const MAIN_ROAD_IT = 'Il percorso parte sulla strada principale di Mösern e la attraversa: tieni il cane al guinzaglio corto';

const walks = [
  {
    id: 'seefeld-w30-winterwanderung-friedensweg',
    oaId: '803723865',
    name: 'The Path of Peace round the Möserer See to the Friedensglocke',
    slug: 'w30-winterwanderung-friedensweg',
    gloss: 'from the information office in Mösern past the old farmhouse museum and the Gföllkapelle, along the Albrecht-Dürer-Weg to the Möserer See, once round the lake, out to the Friedensglocke and back past the church to Mösern',
    pageName: 'W30: Winterwanderung Friedensweg',
    quote: 'Leicht · Strecke 4,6 km · Dauer 1:30 h · Aufstieg 75 hm · Abstieg 75 hm · Beste Jahreszeit Jan–Dez · “Dies ist ein geräumter Winterwanderweg. Es kann dennoch zu eisigen oder rutschigen Stellen kommen.”',
    loop: true,
    // The board clears this path in winter and lists it for every month
    // (Beste Jahreszeit Jan–Dez): its months, not a snow estimate.
    season: ALL_YEAR('W30: Winterwanderung Friedensweg', '803723865'),
    area: 'Telfs – Mösern – Möserer See (Seefeld plateau)',
    km1: 4.6,
    distance: 4.6,
    elevation: 75,
    hours: '1.5',
    comment: 'Communes: Telfs (lead all year on paths outside the village and on pasture); the line touches the Pettnau boundary below the Gföllkapelle (short lead or muzzle outside buildings). No protected area on the line (OSM, every 350 m; the EEA Natura 2000 service was down on 4 December 2026; RIS has no Tyrolean protected-area dog rule). Roads: 110 m along the main road (L36, Möserer Dorfstraße) by the information office at the start and end, and a 15 m crossing of the L36 below Mösern, 125 m in all; 1.4 km of residential lanes (Am Bichl, Albrecht-Dürer-Weg, Möserer Seeweg, Broch-Weg), 33%; the rest gravel track and forest path, T1. No ski run, sled run or cross-country track on the line (OSM piste tags: only the winter walking path). A cleared winter walk on year-round paths. Built on the board’s own loop, 4.4 km drawn against 4.6 km published, with its short out-and-back to the Friedensglocke (sideTrips).',
    startLabel: 'Information office in Mösern, Telfs',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Seefeld information office in Mösern (Informationsbüro Mösern) on the main road, by the “Mösern Kirche” bus stop and car park P2, where the Tourismusverband Seefeld starts the walk.',
      sequence: 'Walk down the lane Am Bichl past the farmhouse of more than 300 years with the Heimatmuseum to the Gföllkapelle. Cross the main road and follow the Albrecht-Dürer-Weg, then the Möserer Seeweg, to the Möserer See in the forest, and walk once round the lake. Come back down the Broch-Weg towards Mösern, go out along the footpath to the Friedensglocke, the great peace bell above the Inn valley, and back, then past the church and the pavilion to the information office.',
      switches: 'Down Am Bichl past the Heimatmuseum to the Gföllkapelle; across the main road onto the Albrecht-Dürer-Weg; the Möserer Seeweg to the lake; once round the Möserer See; down the Broch-Weg; out to the Friedensglocke and back; past the church to the information office.',
    },
    routeNumbers: 'From the information office in Mösern, walk down Am Bichl past the Heimatmuseum to the Gföllkapelle, cross the main road onto the Albrecht-Dürer-Weg and the Möserer Seeweg to the Möserer See, go once round the lake, come back down the Broch-Weg, go out to the Friedensglocke and back, and return past the church to the start.',
    shapeNote: 'One loop from Mösern round the Möserer See, with the short out-and-back to the Friedensglocke, as the board draws it.',
    elevationText: 'Official: 4.6 km, 75 m of climb (Tourismusverband Seefeld), between 1,200 m and 1,290 m. The line ORMA drew from the board’s own measures 4.4 km.',
    sideTrips: [
      { km: 3.88, note: 'out along the footpath to the Friedensglocke, the peace bell above the Inn valley, and back, as on the board’s line' },
    ],
    photo: {
      platform: 'commons',
      file: 'Mösern-Ostteil gegen ÖtztalerAlpen-Nordberge.jpg',
      ...img('seefeld-moesern-friedensweg-winter.jpg'),
      creator: 'Ricardalovesmonuments',
      ...BYSA4,
      date: '8 February 2022',
      distance: 0,
      credit: 'Mösern under snow from the Albrecht-Dürer-Weg, with the mountains across the Inn valley',
      alt: 'Snow-covered meadows and chalets at the edge of a village, with snowy spruce trees on the right and a row of snow-capped mountains under a cloudy sky beyond',
    },
    shade: 54,
    heat: 'low',
    hazards: [
      MAIN_ROAD,
      'In winter the lake freezes: keep your dog off the ice, and expect icy or slippery stretches on the cleared path',
      'About a third of the walk is on quiet village lanes in Mösern: keep your dog on a short lead for cars',
    ],
    terrainType: 'Village lanes, gravel track and forest path',
    shadeDesc: 'Half shaded: the path round the Möserer See runs through spruce forest; the lanes and meadows of Mösern are open.',
    terrainDesc: 'An easy loop on the sunny edge of the Seefeld plateau above the Inn valley, on the Friedensweg (Path of Peace) with its seven reflective stations: past an old farmhouse museum and a chapel to the Möserer See in the forest, once round the lake, and out to the Friedensglocke, one of the largest free-standing bells in the Alps. The board keeps it as a cleared winter walk.',
    waterDesc: 'The Möserer Seestub’n by the lake and the inns and cafés of Mösern are on the way when they are open. Bring water and a bowl.',
    dogNotes: TELFS_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the information office in Mösern: about 4.6 km with 75 m of climb, about 1 h 30. Be at the Friedensglocke at 5 pm, when it rings. The board clears the path in winter and lists it for every month.',
    desc: 'An easy loop from Mösern on the Friedensweg, round the Möserer See and out to the Friedensglocke above the Inn valley, on a path the board clears in winter. 4.6 km, about 1 h 30.',
    sources: [TELFS_RULE, PETTNAU_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 4.6, ascent: 75, time: '1:30' },
    source: SEEFELD,
    itName: 'Il Sentiero della Pace intorno al Möserer See fino alla Campana della Pace',
    it: {
      gloss: 'dall’ufficio informazioni di Mösern oltre il vecchio maso museo e la Gföllkapelle, lungo l’Albrecht-Dürer-Weg fino al Möserer See, un giro del lago, fino alla Campana della Pace e ritorno oltre la chiesa a Mösern',
      desc: 'Un facile anello da Mösern sul Friedensweg, intorno al Möserer See e fino alla Campana della Pace sopra la valle dell’Inn, su un sentiero che l’ente turistico sgombera in inverno. 4,6 km, circa 1 h 30.',
      tips: 'Parti dall’ufficio informazioni di Mösern: circa 4,6 km con 75 m di dislivello, circa 1 h 30. Trovati alla Campana della Pace alle 17, quando suona. L’ente turistico sgombera il sentiero in inverno e lo indica per tutti i mesi.',
      terrainType: 'Stradine di paese, strada sterrata e sentiero nel bosco',
      shadeDesc: 'Per metà all’ombra: il sentiero intorno al Möserer See attraversa un bosco di abeti; le stradine e i prati di Mösern sono aperti.',
      terrainDesc: 'Un facile anello sul bordo soleggiato dell’altopiano di Seefeld, sopra la valle dell’Inn, sul Friedensweg (Sentiero della Pace) con le sue sette stazioni di riflessione: oltre un vecchio maso museo e una cappella fino al Möserer See nel bosco, un giro del lago, e fino alla Campana della Pace, una delle più grandi campane isolate delle Alpi. L’ente turistico la tiene come passeggiata invernale sgomberata.',
      waterDesc: 'Lungo il percorso ci sono la Möserer Seestub’n sul lago e le locande e i caffè di Mösern, quando sono aperti. Porta acqua e una ciotola.',
      dogNotes: TELFS_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Ufficio informazioni di Mösern, Telfs',
      alt: 'Prati e chalet innevati ai margini di un paese, con abeti carichi di neve a destra e una fila di montagne innevate sotto un cielo nuvoloso sullo sfondo',
      credit: 'Mösern sotto la neve dall’Albrecht-Dürer-Weg, con le montagne oltre la valle dell’Inn',
      start: 'Parti dall’ufficio informazioni di Seefeld a Mösern (Informationsbüro Mösern) sulla strada principale, vicino alla fermata dell’autobus “Mösern Kirche” e al parcheggio P2, dove il Tourismusverband Seefeld fa partire l’escursione.',
      sequence: 'Scendi per la stradina Am Bichl oltre il maso di più di 300 anni con l’Heimatmuseum fino alla Gföllkapelle. Attraversa la strada principale e segui l’Albrecht-Dürer-Weg, poi il Möserer Seeweg, fino al Möserer See nel bosco, e fai un giro del lago. Torna giù per il Broch-Weg verso Mösern, vai lungo il sentiero fino alla Campana della Pace, la grande campana sopra la valle dell’Inn, e ritorno, poi oltre la chiesa e il padiglione fino all’ufficio informazioni.',
      switches: 'Giù per Am Bichl oltre l’Heimatmuseum fino alla Gföllkapelle; attraverso la strada principale sull’Albrecht-Dürer-Weg; il Möserer Seeweg fino al lago; un giro del Möserer See; giù per il Broch-Weg; fino alla Campana della Pace e ritorno; oltre la chiesa fino all’ufficio informazioni.',
      hazards: [
        MAIN_ROAD_IT,
        'D’inverno il lago gela: tieni il cane fuori dal ghiaccio, e aspettati tratti ghiacciati o scivolosi sul sentiero sgomberato',
        'Circa un terzo del percorso è su tranquille stradine di paese a Mösern: tieni il cane al guinzaglio corto per le auto',
      ],
    },
  },
  {
    id: 'seefeld-rundwanderung-wildmoos-lottenseehuette',
    oaId: '801883408',
    name: 'From the Möserer See over the Wildmoos to the Lottenseehütte',
    slug: 'rundwanderung-wildmoos-lottenseehuette',
    gloss: 'a loop from the Möserer See car park on paths 60/2 and 61 through the forest to the Wildmoos meadows and the Wildmoossee, on to the Lottensee and the Lottenseehütte, and back past the Friedensglocke and the Möserer See',
    pageName: 'Rundwanderung Wildmoos & Lottenseehütte',
    quote: 'Leicht · Strecke 7,9 km · Dauer 3:00 h · Aufstieg 310 hm · Abstieg 310 hm · Beste Jahreszeit Jan–Dez · Parkplatz P3 beim Möserer See – Weg Nr. 60/2 – Weg Nr. 61 – Wildmoossee – Lottensee – Lottenseehütte – Friedensglocke – Möserer See – Möserer Seestub’n – Parkplatz P3',
    loop: true,
    area: 'Telfs – Möserer See – Wildmoos (Seefeld plateau)',
    km1: 7.9,
    distance: 7.9,
    elevation: 310,
    hours: '3',
    comment: 'Commune: Telfs (lead all year on paths outside the village and on pasture). No protected area on the line (OSM, every 200 m; the EEA Natura 2000 service was down on 4 December 2026; RIS has no Tyrolean protected-area dog rule). Roads: none tertiary or bigger; 1.1 km of the asphalt and gravel road between the Wildmoos and the Lottensee (unclassified) and 50 m of service lane, 15%; the rest forest road and path, T1. Built on the board’s own loop, 7.9 km drawn against 7.9 km published.',
    startLabel: 'Car park P3 by the Möserer See, Mösern',
    guidance: {
      mode: 'numbered',
      start: 'Start at car park P3 by the Möserer See above Mösern, ten minutes’ walk from the “Hinterfeldlift” bus stop in Mösern along the Möserer Seeweg, where the Tourismusverband Seefeld starts the walk.',
      sequence: 'Follow the signs for path 60/2, then path 61, up through the forest round the Brunschkopf to the open meadows of the Wildmoos, with the Hohe Munde ahead, and past the Wildmoossee, a lake that fills and empties with the seasons. Go on along the road across the Wildmoos to the Lottensee and the Lottenseehütte. From the hut take the path back through the forest to the Friedensglocke above Mösern, then to the Möserer See and the Möserer Seestub’n, and back to the car park.',
      switches: 'Path 60/2, then path 61 through the forest to the Wildmoos; past the Wildmoossee; the road across the Wildmoos to the Lottensee and the Lottenseehütte; the forest path to the Friedensglocke; the Möserer See and back to car park P3.',
    },
    routeNumbers: 'Paths 60/2 and 61 from car park P3 at the Möserer See through the forest to the Wildmoos and the Wildmoossee, then on to the Lottensee and the Lottenseehütte, and back past the Friedensglocke and the Möserer See, as the Tourismusverband Seefeld describes it.',
    shapeNote: 'One loop from the Möserer See over the Wildmoos to the Lottenseehütte and back past the Friedensglocke, as the board draws it.',
    elevationText: 'Official: 7.9 km, 310 m of climb (Tourismusverband Seefeld), between 1,199 m and 1,500 m. The line ORMA drew from the board’s own measures 7.9 km.',
    photo: {
      platform: 'commons',
      file: 'Blick auf Hohe Munde Seefeld Bild 2 2023-10-10.jpg',
      ...img('seefeld-wildmoos-hohe-munde.jpg'),
      creator: 'Strubbl',
      ...BYSA4,
      date: '10 October 2023',
      distance: 1,
      credit: 'The Hohe Munde from the edge of the Wildmoos, on the way to the Lottensee',
      alt: 'A grassy clearing among tall spruce trees, with a glimpse of an open meadow and a pale rocky pyramid-shaped mountain under a blue sky with white clouds',
    },
    shade: 90,
    heat: 'low',
    hazards: [
      'Cattle graze round the Wildmoos in summer: keep your dog on a short lead and give the herd room',
      'About 1 km between the Wildmoos and the Lottensee is on a narrow road used by cars to the huts and the golf course: keep your dog on a short lead there',
    ],
    terrainType: 'Forest road, forest path and a quiet road',
    shadeDesc: 'Mostly shaded: nearly all the way runs through spruce and larch forest; the Wildmoos meadows are open.',
    terrainDesc: 'A loop through the forest on the Seefeld plateau above Mösern, round the Brunschkopf to the open meadows of the Wildmoos below the Hohe Munde, past the Wildmoossee and the Lottensee, two lakes that fill and empty with the seasons, and back past the Friedensglocke above the Inn valley and the Möserer See.',
    waterDesc: 'The Lottenseehütte and the Möserer Seestub’n serve food and drink when they are open, and the Möserer See is there for a drink. Bring water and a bowl.',
    dogNotes: TELFS_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at car park P3 by the Möserer See: about 7.9 km with 310 m of climb, about 3 h. Stop at the Lottenseehütte halfway, and at the Friedensglocke at 5 pm, when it rings.',
    desc: 'A forest loop from the Möserer See above Mösern over the Wildmoos meadows to the Lottensee and the Lottenseehütte, and back past the Friedensglocke. 7.9 km, about 3 h.',
    sources: [TELFS_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 7.9, ascent: 310, time: '3:00' },
    source: SEEFELD,
    itName: 'Dal Möserer See per il Wildmoos fino alla Lottenseehütte',
    it: {
      gloss: 'un anello dal parcheggio del Möserer See sui sentieri 60/2 e 61 nel bosco fino ai prati del Wildmoos e al Wildmoossee, poi al Lottensee e alla Lottenseehütte, e ritorno oltre la Campana della Pace e il Möserer See',
      desc: 'Un anello nel bosco dal Möserer See sopra Mösern attraverso i prati del Wildmoos fino al Lottensee e alla Lottenseehütte, e ritorno oltre la Campana della Pace. 7,9 km, circa 3 h.',
      tips: 'Parti dal parcheggio P3 al Möserer See: circa 7,9 km con 310 m di dislivello, circa 3 h. Fermati alla Lottenseehütte a metà strada, e alla Campana della Pace alle 17, quando suona.',
      terrainType: 'Strada forestale, sentiero nel bosco e una strada tranquilla',
      shadeDesc: 'Quasi tutto all’ombra: quasi tutto il percorso attraversa boschi di abeti e larici; i prati del Wildmoos sono aperti.',
      terrainDesc: 'Un anello nel bosco sull’altopiano di Seefeld sopra Mösern, intorno al Brunschkopf fino ai prati aperti del Wildmoos sotto la Hohe Munde, oltre il Wildmoossee e il Lottensee, due laghi che si riempiono e si svuotano con le stagioni, e ritorno oltre la Campana della Pace sopra la valle dell’Inn e il Möserer See.',
      waterDesc: 'La Lottenseehütte e la Möserer Seestub’n servono cibo e bevande quando sono aperte, e il Möserer See permette al cane di bere. Porta acqua e una ciotola.',
      dogNotes: TELFS_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Parcheggio P3 al Möserer See, Mösern',
      alt: 'Una radura erbosa tra alti abeti, con uno scorcio di un prato aperto e una montagna rocciosa chiara a forma di piramide sotto un cielo azzurro con nuvole bianche',
      credit: 'La Hohe Munde dal margine del Wildmoos, sulla via del Lottensee',
      start: 'Parti dal parcheggio P3 al Möserer See sopra Mösern, a dieci minuti a piedi dalla fermata dell’autobus “Hinterfeldlift” a Mösern lungo il Möserer Seeweg, dove il Tourismusverband Seefeld fa partire l’escursione.',
      sequence: 'Segui i cartelli per il sentiero 60/2, poi per il sentiero 61, su per il bosco intorno al Brunschkopf fino ai prati aperti del Wildmoos, con la Hohe Munde davanti, e oltre il Wildmoossee, un lago che si riempie e si svuota con le stagioni. Prosegui sulla strada attraverso il Wildmoos fino al Lottensee e alla Lottenseehütte. Dalla malga prendi il sentiero che torna nel bosco fino alla Campana della Pace sopra Mösern, poi al Möserer See e alla Möserer Seestub’n, e di nuovo al parcheggio.',
      switches: 'Sentiero 60/2, poi sentiero 61 nel bosco fino al Wildmoos; oltre il Wildmoossee; la strada attraverso il Wildmoos fino al Lottensee e alla Lottenseehütte; il sentiero nel bosco fino alla Campana della Pace; il Möserer See e ritorno al parcheggio P3.',
      hazards: [
        'D’estate le mucche pascolano intorno al Wildmoos: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
        'Circa 1 km tra il Wildmoos e il Lottensee è su una strada stretta percorsa dalle auto dirette alle malghe e al campo da golf: lì tieni il cane al guinzaglio corto',
      ],
    },
  },
  {
    id: 'seefeld-rundwanderung-aussichtsplattform-brunschkopf',
    oaId: '45212637',
    name: 'From Mösern round the Brunschkopf to its viewing platform',
    slug: 'rundwanderung-aussichtsplattform-brunschkopf-moesern',
    gloss: 'a loop from the information office in Mösern up the Broch-Weg to the Möserer See, on the panorama path round the Brunschkopf to the Hohe Munde viewpoint and the Brunschkopf viewing platform, down to the Wildmoosalm, on to the Lottensee, and back past the Möserer See and the Friedensglocke',
    pageName: 'Rundwanderung Aussichtsplattform Brunschkopf mit Ausgangspunkt Mösern',
    quote: 'Mittel · Strecke 12,9 km · Dauer 4:00 h · Aufstieg 395 hm · Abstieg 395 hm · Beste Jahreszeit Jan–Dez · Mösern Informationsbüro – Parkplatz Möserer See – Rundwanderweg um den Brunschkopf – Wandersteig – Aussichts- und Fotospot Hohe Munde – Aussichtsplattform Brunschkopf – Wildmoosalm – Lottensee(hütte) – Möserer See(stub’n) – Friedensglocke – Mösern Informationsbüro',
    loop: true,
    area: 'Telfs – Mösern – Brunschkopf – Wildmoos (Seefeld plateau)',
    km1: 12.9,
    distance: 12.9,
    elevation: 395,
    hours: '4',
    comment: 'Commune: Telfs (lead all year on paths outside the village and on pasture). No protected area on the line (OSM, every 200 m; the EEA Natura 2000 service was down on 4 December 2026; RIS has no Tyrolean protected-area dog rule). Roads: 70 m along the main road (L36, Möserer Dorfstraße) at the information office at the start and again at the end, 140 m in all; 1.8 km of residential and unclassified lanes (Broch-Weg; the road between the Wildmoos and the Lottensee), 14%; the rest forest road and path. OSM grades 480 m of the Brunschkopf-Panoramaweg below the viewing platform as mountain_hiking (T2): caution line. Built on the board’s own loop, 12.8 km drawn against 12.9 km published, with its short out-and-back to the Friedensglocke (sideTrips) and the Broch-Weg and the forest road by the Möserer See car park that its line walks both ways (walkedTwice).',
    startLabel: 'Information office in Mösern, Telfs',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Seefeld information office in Mösern (Informationsbüro Mösern) on the main road, by the “Mösern Kirche” bus stop and car park P2, where the Tourismusverband Seefeld starts the walk.',
      sequence: 'Walk a short way down the main road and take the Broch-Weg uphill to the forest and on to the car park at the Möserer See. Join the circular path round the Brunschkopf (Brunschkopf-Panoramaweg) and climb on the walkers’ path to the Hohe Munde viewpoint and the Brunschkopf viewing platform, with the Inn valley and the Mieming range below. Go down to the Wildmoosalm in the Wildmoos meadows, then along the road across the Wildmoos to the Lottensee and the Lottenseehütte. Come back through the forest to the Möserer See and the Möserer Seestub’n, out to the Friedensglocke and back, and down the Broch-Weg to the information office.',
      switches: 'Down the main road a few metres; up the Broch-Weg to the Möserer See car park; the Brunschkopf-Panoramaweg and the walkers’ path to the Hohe Munde viewpoint and the viewing platform; down to the Wildmoosalm; the road to the Lottensee and the Lottenseehütte; back through the forest to the Möserer See; out to the Friedensglocke and back; down the Broch-Weg to the start.',
    },
    routeNumbers: 'From the information office in Mösern, take the Broch-Weg up to the Möserer See car park, follow the Brunschkopf-Panoramaweg and the walkers’ path up to the Hohe Munde viewpoint and the Brunschkopf viewing platform, go down to the Wildmoosalm and on to the Lottensee and the Lottenseehütte, and come back past the Möserer See and the Friedensglocke to the start.',
    shapeNote: 'One loop from Mösern round the Brunschkopf, over the Wildmoos to the Lottensee and back past the Möserer See, with the short out-and-back to the Friedensglocke, as the board draws it.',
    elevationText: 'Official: 12.9 km, 395 m of climb (Tourismusverband Seefeld), between 1,206 m and 1,500 m. The line ORMA drew from the board’s own measures 12.8 km.',
    sideTrips: [
      { km: 12.28, note: 'out along the footpath to the Friedensglocke, the peace bell above the Inn valley, and back, as on the board’s line' },
    ],
    walkedTwice: [
      { from: 0, to: 0.45, note: 'the main road and the Broch-Weg from the information office, on the way out' },
      { from: 1.05, to: 1.4, note: 'the forest road by the Möserer See car park, on the way out' },
      { from: 10.7, to: 11.06, note: 'the same forest road by the Möserer See car park, on the way back' },
      { from: 12.38, to: 12.81, note: 'the Broch-Weg and the main road back to the information office, as on the board’s line' },
    ],
    photo: {
      platform: 'commons',
      file: 'Blick auf den leeren Wildmoossee Seefeld 2023-10-10.jpg',
      ...img('seefeld-brunschkopf-wildmoos-meadow.jpg'),
      creator: 'Strubbl',
      ...BYSA4,
      date: '10 October 2023',
      distance: 1,
      credit: 'The Wildmoos meadows and the dry bed of the Wildmoossee, from the forest road',
      alt: 'A wide autumn meadow with a small wooden hut and a farmstead at the edge of a spruce forest, seen between tall spruce trees under a blue sky',
    },
    shade: 75,
    heat: 'low',
    hazards: [
      MAIN_ROAD,
      'About 480 m of the Brunschkopf-Panoramaweg below the viewing platform is graded a mountain path (T2): sure footing needed, keep your dog close there',
      'Cattle graze round the Wildmoos in summer: keep your dog on a short lead and give the herd room',
      'About 1 km between the Wildmoos and the Lottensee is on a narrow road used by cars to the huts and the golf course: keep your dog on a short lead there',
    ],
    terrainType: 'Forest road, forest path and a short mountain path',
    shadeDesc: 'Mostly shaded: about three quarters of the loop runs through spruce and larch forest; the Wildmoos meadows and the lanes of Mösern are open.',
    terrainDesc: 'A longer loop on the Seefeld plateau above Mösern: through the forest round the Brunschkopf to its viewing platform at 1,500 m, with views over the Inn valley to the Mieming range and the Hohe Munde, down to the Wildmoosalm in the open Wildmoos meadows, past the Lottensee, and back past the Möserer See and the Friedensglocke.',
    waterDesc: 'The Wildmoosalm, the Lottenseehütte and the Möserer Seestub’n serve food and drink when they are open, and the Möserer See is there for a drink. Bring water and a bowl.',
    dogNotes: TELFS_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the information office in Mösern: about 12.9 km with 395 m of climb, about 4 h. The board calls it moderate, for walkers with sure footing. Stop at the Wildmoosalm or the Lottenseehütte on the way.',
    desc: 'A longer forest loop from Mösern round the Brunschkopf to its viewing platform above the Inn valley, over the Wildmoos past the Wildmoosalm and the Lottensee, and back past the Möserer See and the Friedensglocke. 12.9 km, about 4 h.',
    sources: [TELFS_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 12.9, ascent: 395, time: '4:00' },
    source: SEEFELD,
    itName: 'Da Mösern intorno al Brunschkopf fino alla piattaforma panoramica',
    it: {
      gloss: 'un anello dall’ufficio informazioni di Mösern su per il Broch-Weg fino al Möserer See, sul sentiero panoramico intorno al Brunschkopf fino al punto panoramico sulla Hohe Munde e alla piattaforma panoramica del Brunschkopf, giù fino alla Wildmoosalm, poi al Lottensee, e ritorno oltre il Möserer See e la Campana della Pace',
      desc: 'Un anello più lungo nel bosco da Mösern intorno al Brunschkopf fino alla sua piattaforma panoramica sopra la valle dell’Inn, attraverso il Wildmoos oltre la Wildmoosalm e il Lottensee, e ritorno oltre il Möserer See e la Campana della Pace. 12,9 km, circa 4 h.',
      tips: 'Parti dall’ufficio informazioni di Mösern: circa 12,9 km con 395 m di dislivello, circa 4 h. L’ente turistico la considera di media difficoltà, per escursionisti dal passo sicuro. Fermati alla Wildmoosalm o alla Lottenseehütte lungo il percorso.',
      terrainType: 'Strada forestale, sentiero nel bosco e un breve sentiero di montagna',
      shadeDesc: 'Quasi tutto all’ombra: circa tre quarti dell’anello attraversano boschi di abeti e larici; i prati del Wildmoos e le stradine di Mösern sono aperti.',
      terrainDesc: 'Un anello più lungo sull’altopiano di Seefeld sopra Mösern: nel bosco intorno al Brunschkopf fino alla sua piattaforma panoramica a 1.500 m, con vista sulla valle dell’Inn, sulla catena del Mieming e sulla Hohe Munde, giù fino alla Wildmoosalm nei prati aperti del Wildmoos, oltre il Lottensee, e ritorno oltre il Möserer See e la Campana della Pace.',
      waterDesc: 'La Wildmoosalm, la Lottenseehütte e la Möserer Seestub’n servono cibo e bevande quando sono aperte, e il Möserer See permette al cane di bere. Porta acqua e una ciotola.',
      dogNotes: TELFS_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Ufficio informazioni di Mösern, Telfs',
      alt: 'Un ampio prato autunnale con una piccola baita di legno e un maso ai margini di un bosco di abeti, visto tra alti abeti sotto un cielo azzurro',
      credit: 'I prati del Wildmoos e il letto asciutto del Wildmoossee, dalla strada forestale',
      start: 'Parti dall’ufficio informazioni di Seefeld a Mösern (Informationsbüro Mösern) sulla strada principale, vicino alla fermata dell’autobus “Mösern Kirche” e al parcheggio P2, dove il Tourismusverband Seefeld fa partire l’escursione.',
      sequence: 'Scendi per un breve tratto lungo la strada principale e prendi il Broch-Weg in salita fino al bosco e poi al parcheggio del Möserer See. Prendi il sentiero ad anello intorno al Brunschkopf (Brunschkopf-Panoramaweg) e sali sul sentiero escursionistico fino al punto panoramico sulla Hohe Munde e alla piattaforma panoramica del Brunschkopf, con la valle dell’Inn e la catena del Mieming sotto di te. Scendi alla Wildmoosalm nei prati del Wildmoos, poi lungo la strada attraverso il Wildmoos fino al Lottensee e alla Lottenseehütte. Torna nel bosco fino al Möserer See e alla Möserer Seestub’n, vai fino alla Campana della Pace e ritorno, e scendi per il Broch-Weg fino all’ufficio informazioni.',
      switches: 'Pochi metri in discesa sulla strada principale; su per il Broch-Weg fino al parcheggio del Möserer See; il Brunschkopf-Panoramaweg e il sentiero escursionistico fino al punto panoramico sulla Hohe Munde e alla piattaforma; giù fino alla Wildmoosalm; la strada fino al Lottensee e alla Lottenseehütte; ritorno nel bosco fino al Möserer See; fino alla Campana della Pace e ritorno; giù per il Broch-Weg fino alla partenza.',
      hazards: [
        MAIN_ROAD_IT,
        'Circa 480 m del Brunschkopf-Panoramaweg sotto la piattaforma panoramica sono classificati come sentiero di montagna (T2): serve passo sicuro, tieni il cane vicino',
        'D’estate le mucche pascolano intorno al Wildmoos: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
        'Circa 1 km tra il Wildmoos e il Lottensee è su una strada stretta percorsa dalle auto dirette alle malghe e al campo da golf: lì tieni il cane al guinzaglio corto',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Seefeld batch 1 (Tourismusverband Seefeld on Outdooractive)',
  at: '2026-12-04T19:00:00.000Z',
  source: {
    portal: 'the Tourismusverband Seefeld on Outdooractive',
    publisher: 'Tourismusverband Seefeld (on Outdooractive)',
    operator: 'Region Seefeld',
    authority: 'Tourismusverband Seefeld',
    tag: 'tourist board',
    name: 'Region Seefeld',
    header: () => 'Tourismusverband Seefeld on Outdooractive, screen of queue row 99 on 4 December 2026; Austrian dog standard of 27 October 2026',
    pageLabel: w => `Tourismusverband Seefeld on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
    guideLabel: w => `Region Seefeld, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `Region Seefeld on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with three more walks from Mösern on the Seefeld plateau (the W30 Friedensweg winter walk round the Möserer See to the Friedensglocke, the Wildmoos and Lottenseehütte loop, and the Brunschkopf viewing-platform loop).',
  walks,
};

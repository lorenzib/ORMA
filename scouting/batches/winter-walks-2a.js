// Winter walks batch 2, part a (Gitschberg Jochtal): the board's winter walk up the Altfass valley
// above Meransen, published one way with the return "sullo stesso percorso", built there and back.
// Screened 28 November 2026 from the Outdooractive winter-hiking sitemap (6,150 tours) under the
// winter rules (scouting/RULES.md and the winter-walks notes): the board marks the way prepared;
// no ski run, sled run or cross-country track along the line (OSM pistes, 100 m runs); no main road.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PAGE = 'https://www.outdooractive.com/it/r/16570956';
// Measured by ORMA on the there-and-back line (EU-DEM 25 m, DIN 33466); filled after the promote step.
const FIG = { km: 10.2, up: 308, time: '3:22', hours: '3.33', timeText: '3 h 20' };

const MUEHLBACH = 'Gemeinde Mühlbach / Comune di Rio di Pusteria, Verordnung über die Haltung von Hunden (Gemeinderat Nr. 4, 01.03.2010), Art. 4 and 8: a lead of at most 1.5 m on all public land, in the village and outside it, and a muzzle carried; no dogs on meadows in the growing season or on playgrounds';
const PROTECTED = 'Province of Bolzano landscape-plan layers (p_bz-TerritorialPlans: NationalAndNaturalParks, Natura2000, Biotopes, NaturalMonuments, ProtectedAreas): about 3% of the line crosses the Altfassmoos biotope (a low moor) and about 14% the natural monument “Mäanderbach und Moränen im Altfasstal” (the meandering stream and moraines), both kept to the track; about two thirds is in the Altfasstal landscape protection zone, whose rules cover building and changes to the land and set no rule on dogs; no Natura 2000 site or park';

const walks = [
  {
    id: 'winter-maranza-valle-altafossa',
    name: 'The Altfass valley to the Wieserhütte in winter',
    slug: 'altfasstal-wieserhuette-winter',
    gloss: 'a prepared winter path up the quiet Altfass valley above Meransen to the Wieserhütte, and back',
    page: PAGE,
    pageName: 'Escursione invernale in Valle Altafossa presso Maranza',
    quote: 'Escursione invernale · Distanza 5,1 km · Durata 1:36 h · Salita 258 m · Discesa 16 m · Punto più alto 1.848 m · Punto più basso 1.595 m · Percorso preparato · Da punto a punto · “Il ritorno avviene sullo stesso percorso fino al parcheggio della Valle di Altafossa”',
    loop: true,
    shape: 'out-and-back',
    area: 'Altfasstal – Großberghütte – Wieserhütte, Mühlbach (Meransen)',
    km1: 5.1,
    distance: FIG.km,
    elevation: FIG.up,
    hours: FIG.hours,
    comment: 'Commune: Mühlbach (its 2010 dog regulation: lead ≤1.5 m, muzzle carried, no dogs on meadows in the growing season or on playgrounds). About 3% of the line crosses the Altfassmoos biotope and 14% the natural monument of the meandering Altfass stream; about two thirds is in the Altfasstal landscape protection zone; no Natura 2000 site or park (Province of Bolzano landscape-plan layers, WFS). Roads: 190 m of the unpaved Großbergstraße at the start; the rest is the valley’s forest track. No ski run, sled run or cross-country track along the line (OSM pistes). The board files it as a winter walk on a prepared path, published one way with the return on the same path.',
    startLabel: 'The paid car park at the entrance to the Altfass valley above Meransen, the published start',
    guidance: {
      mode: 'numbered',
      start: 'Start at the paid car park at the entrance to the Altfass valley, above Meransen (follow the Altfasstal signs through the village), the start the board publishes.',
      sequence: 'Follow the prepared, almost level winter path through the snowy forest towards the Großberghütte. Out of the wood the sunny Altfass valley opens up: path 15, well signed, follows a small stream up the valley to the Wieserhütte at 1,850 m, at its head. Come back the same way to the car park.',
      switches: 'Prepared winter path through the forest to the Großberghütte; path 15 along the stream up the valley to the Wieserhütte; back the same way.',
    },
    routeNumbers: 'Path 15: from the Altfass valley car park, the prepared winter path through the forest to the Großberghütte, then path 15 along the stream up the valley to the Wieserhütte, and back the same way, as the board describes it.',
    routeText: `Official one-way walk of 5.1 km from the paid car park at the entrance to the Altfass valley to the Wieserhütte, as the Gitschberg Jochtal tourist board publishes it on Outdooractive, with the return on the same path (“Il ritorno avviene sullo stesso percorso”); ORMA shows it there and back. The stored line is drawn on the OSM ways along the board’s published line, out and back, ${FIG.km} km.`,
    shapeNote: `The board publishes this winter walk one way, from the Altfass valley car park to the Wieserhütte (5.1 km, 258 m of climb, 1:36 h), and says to come back the same way. ORMA shows it there and back on the same path: ${FIG.km} km with ${FIG.up} m up and down, measured by ORMA from EU-DEM; the time, about ${FIG.timeText}, is measured by ORMA (DIN 33466), not the board’s.`,
    elevationText: `Official one way: 5.1 km, 258 m up and 16 m down, 1:36 h, between 1,595 m and 1,848 m (Gitschberg Jochtal tourist board, Outdooractive). There and back on the same path: ${FIG.km} km, ${FIG.up} m up and down; about ${FIG.timeText} measured by ORMA (EU-DEM 25 m, DIN 33466), since the board times the walk one way only.`,
    photo: {
      platform: 'mapillary',
      key: '318210066322105',
      local: 'winter-maranza-altafossa-forest-track.jpg',
      src: 'winter-walks-2/img/winter-maranza-altafossa-forest-track.jpg',
      creator: 'mischl7',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '3 July 2017',
      distance: 0,
      credit: 'The forest track at the start of the walk into the Altfass valley, in summer',
      alt: 'A wide gravel forest track runs between tall spruces towards a green mountain top in sunshine at the end of the valley',
    },
    shade: 35,
    heat: 'low',
    hazards: [
      'Icy patches on the prepared path after a frost: spikes help',
      'The valley sides are steep: after heavy snowfall check the avalanche bulletin and stay on the prepared path',
      'The first 190 m is on the Großbergstraße, an unpaved access road: keep your dog close',
    ],
    terrainType: 'A prepared winter path on a wide forest track',
    shadeDesc: 'The first part runs through spruce forest; the upper valley is open and sunny.',
    terrainDesc: 'An easy winter walk above Meransen, through the forest and then up the open Altfass valley beside its meandering stream, past snowed-in hay barns and the Großberghütte, to the Wieserhütte at 1,850 m at the head of the valley.',
    waterDesc: 'Fountains are mapped by the Großberghütte, at about km 3 and at the Wieserhütte (OSM), but they may be turned off in winter: carry water for your dog. The Großberghütte and the Wieserhütte serve food and drink when they are open.',
    dogNotes: 'Mühlbach requires a lead of at most 1.5 m on all public land and a muzzle carried. Part of the valley floor is a protected moor and a natural monument: keep your dog on the path.',
    tips: `Start at the paid car park at the entrance to the Altfass valley above Meransen: 5.1 km and 258 m of climb one way to the Wieserhütte, 1:36 h as the board lists, and back the same way, about ${FIG.timeText} in all. Walk in daylight, take spikes for icy patches, and check the huts’ winter opening times.`,
    desc: `A winter walk on a prepared path from above Meransen, through the forest and up the sunny Altfass valley to the Wieserhütte, and back the same way. The board lists 5.1 km one way; there and back it is ${FIG.km} km, about ${FIG.timeText}.`,
    sources: [MUEHLBACH, PROTECTED],
    links: [
      { label: 'Mühlbach, dog regulation', url: 'https://www.gemeinde.muehlbach.bz.it/de/Verwaltung/Dokumente/Verordnung_-_Haltung_von_Hunden' },
      { label: 'Province of Bolzano geoservices, landscape plan layers (WFS)', url: 'https://geoservices1.civis.bz.it/geoserver/ows?service=WFS&version=2.0.0&request=GetCapabilities' },
    ],
    season: { months: [1, 2, 3, 4, 11, 12], source: { label: 'Gitschberg Jochtal tourist board, Escursione invernale in Valle Altafossa presso Maranza (Outdooractive, recommended months)', url: PAGE, accessedAt: '2026-11-28' } },
    line: { km: FIG.km, ascent: FIG.up, time: FIG.time, thereAndBack: true },
    itName: 'La Valle Altafossa fino al Rifugio Wieser d’inverno',
    it: {
      gloss: 'un sentiero invernale preparato nella tranquilla Valle Altafossa sopra Maranza fino al Rifugio Wieser, e ritorno',
      desc: `Un’escursione invernale su un sentiero preparato da sopra Maranza, nel bosco e poi su per la soleggiata Valle Altafossa fino al Rifugio Wieser, e ritorno per la stessa via. L’ente indica 5,1 km solo andata; andata e ritorno sono ${String(FIG.km).replace('.', ',')} km, circa ${FIG.timeText}.`,
      tips: `Parti dal parcheggio a pagamento all’ingresso della Valle Altafossa sopra Maranza: 5,1 km e 258 m di dislivello solo andata fino al Rifugio Wieser, 1:36 h come indica l’ente, e ritorno per la stessa via, circa ${FIG.timeText} in tutto. Cammina con la luce del giorno, porta i ramponcini per i tratti ghiacciati e controlla gli orari invernali dei rifugi.`,
      terrainType: 'Un sentiero invernale preparato su un’ampia strada forestale',
      shadeDesc: 'La prima parte attraversa il bosco di abeti rossi; la parte alta della valle è aperta e soleggiata.',
      terrainDesc: 'Una facile escursione invernale sopra Maranza, nel bosco e poi su per l’aperta Valle Altafossa accanto al suo torrente a meandri, oltre fienili innevati e la Malga Großberg, fino al Rifugio Wieser a 1.850 m in fondo alla valle.',
      waterDesc: 'Sono segnate fontane presso la Malga Großberg, verso il km 3 e al Rifugio Wieser (OSM), ma d’inverno possono essere chiuse: porta acqua per il cane. La Malga Großberg e il Rifugio Wieser offrono cibo e bevande quando sono aperti.',
      dogNotes: 'Il Comune di Rio di Pusteria richiede un guinzaglio di al massimo 1,5 m su tutto il suolo pubblico e la museruola al seguito. Parte del fondovalle è una torbiera protetta e un monumento naturale: tieni il cane sul sentiero.',
      startLabel: 'Il parcheggio a pagamento all’ingresso della Valle Altafossa sopra Maranza, la partenza ufficiale',
      alt: 'Un’ampia strada forestale sterrata tra alti abeti rossi verso una cima verde al sole in fondo alla valle',
      credit: 'La strada forestale all’inizio del percorso verso la Valle Altafossa, d’estate',
      start: 'Parti dal parcheggio a pagamento all’ingresso della Valle Altafossa, sopra Maranza (in paese segui le indicazioni per la Val di Altafossa), la partenza indicata dall’ente.',
      sequence: 'Segui il sentiero invernale preparato e quasi pianeggiante nel bosco innevato in direzione della Malga Großberg. Usciti dal bosco si apre la soleggiata Valle Altafossa: il sentiero n. 15, ben segnalato, segue un piccolo torrente su per la valle fino al Rifugio Wieser a 1.850 m, in fondo alla valle. Torna per la stessa via fino al parcheggio.',
      switches: 'Sentiero invernale preparato nel bosco fino alla Malga Großberg; sentiero 15 lungo il torrente su per la valle fino al Rifugio Wieser; ritorno per la stessa via.',
      hazards: [
        'Tratti ghiacciati sul sentiero preparato dopo una gelata: i ramponcini aiutano',
        'I fianchi della valle sono ripidi: dopo forti nevicate consulta il bollettino valanghe e resta sul sentiero preparato',
        'I primi 190 m sono sulla Großbergstraße, una strada d’accesso sterrata: tieni il cane vicino',
      ],
    },
  },
];

module.exports = {
  batch: 'Winter walks batch 2a (Gitschberg Jochtal)',
  at: '2026-12-01T18:00:00.000Z',
  source: {
    portal: 'the Gitschberg Jochtal tourist board on Outdooractive',
    publisher: 'Gitschberg Jochtal tourist board (Outdooractive)',
    operator: 'Gitschberg Jochtal',
    authority: 'Gitschberg Jochtal tourist board',
    tag: 'tourist board',
    name: 'Gitschberg Jochtal tourist board',
    header: () => 'Winter walks batch 2, Gitschberg Jochtal; one way on the board’s page with the return on the same path, shown there and back',
    pageLabel: w => `Gitschberg Jochtal tourist board, ${w.pageName} (its Outdooractive winter tour)`,
    guideLabel: w => `Gitschberg Jochtal tourist board, ${w.pageName} (Outdooractive, directions to follow)`,
    linkLabel: w => `Outdooractive, ${w.pageName} (Gitschberg Jochtal tourist board)`,
  },
  countNote: 'with two more winter walks the boards keep cleared or prepared: the Altfass valley above Meransen to the Wieserhütte (Gitschberg Jochtal)',
  walks,
};

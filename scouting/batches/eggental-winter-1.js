// Eggental – Val d’Ega winter walk (backoffice scouting lane, queue row 28, run 47153764232 of 3 December 2026):
// the board's winter walk from the Lago di Carezza to the Häusler Sam hut, published there and back.
// Screened under the winter rules (scouting/RULES.md and the winter-walks notes): the board calls the way
// “largo e ben preparato”; no ski run, sled run or cross-country track within 25 m of the line (OSM, 3 Dec 2026);
// no main road walked. A board's winter tour gets its own record: the summer walk on the same forest road is in
// the eggental-oa-2 spec. Held from the same run: the long winter Carezza loop (55537979), because the board
// says path [12] is not prepared in winter.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PAGE = 'https://www.outdooractive.com/it/r/804175965';

const WELSCHNOFEN_RULE = 'Gemeinde Welschnofen / Comune di Nova Levante, Verordnung über die Haltung und Führung von Hunden (Gemeinderatsbeschluss Nr. 73, 19.12.2023), Art. 4 and 8: a lead of at most 1.5 m on all public ground and a muzzle carried; no dogs in cemeteries, playgrounds, kindergarten and primary-school yards, on farmed land such as meadows and fields, or in tended public green spaces and flower beds';
const DEUTSCHNOFEN_RULE = 'Gemeinde Deutschnofen / Comune di Nova Ponente, Verordnung über die Haltung und Führung von Hunden (Ratsbeschluss Nr. 6, 01.02.2010), Art. 4: a lead of at most 1.5 m in built-up areas and places open to the public, and a muzzle carried; Art. 8: no dogs in cemeteries, playgrounds, kindergarten and primary-school yards, or on farmed land such as meadows and fields';

const walks = [
  {
    id: 'winter-carezza-baita-haeusler-sam',
    name: 'From the Lago di Carezza to the Häusler Sam hut in winter',
    slug: 'lake-carezza-to-haeusler-sam-hut-winter',
    gloss: 'a wide, well-prepared winter path from the snow-covered Lago di Carezza through the Latemar forest to the Häusler Sam hut, and back the same way',
    page: PAGE,
    pageName: 'Escursione invernale dal Lago di Carezza alla baita Häusler Sam',
    quote: 'Escursione invernale · Facile · Distanza 13,1 km · Durata 3:25 h · Salita 155 m · Discesa 155 m · Punto più alto 1.562 m · Punto più basso 1.482 m · “Il percorso, largo e ben preparato, attraversa un bosco innevato” · “Per il ritorno, si segue lo stesso sentiero a ritroso fino al parcheggio”',
    loop: false,
    area: 'Lago di Carezza – Latemar forest – Häusler Sam',
    km1: 13.1,
    distance: 13.1,
    elevation: 155,
    hours: '3.42',
    comment: 'Winter rules: the board calls the way “largo e ben preparato”; no ski run, sled run or cross-country track within 25 m of the line (OSM piste ways in the line’s bounding box, 3 Dec 2026: none); no main road walked (the underpass at the car park goes below the SS241). There and back the same way: the board’s own line goes to the Häusler Sam hut and back, and its 13.1 km already includes the return (155 m up and down; no doubling); drawn 13.06 km. The board’s summer page for the same forest road gives 214 m of climb; this record uses the winter page’s own figures. Communes: Welschnofen / Nova Levante and Deutschnofen / Nova Ponente, both with a dog regulation: lead of at most 1.5 m, muzzle carried, no dogs on farmed meadows. The Karersee is a natural monument with access only up to the fence (landscape plan PPC-21058 Art. 3(4)); no dog ban. No nature park on OSM; Natura 2000 not checked (EEA down 2–3 Dec 2026). Forest road 12.1 km, lakeside footway 0.8 km. Shade 58% on OSM woods. Season: the board’s recommended months, November to April. Photo: the Lago di Carezza and its fenced path, in summer (no winter photo on the line on Commons), 5 m from the line.',
    startLabel: 'The Lago di Carezza car park (paid), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Park at the Lago di Carezza car park (paid) on the SS241 above Nova Levante; bus 180 from Bolzano and Nova Levante stops at the lake.',
      sequence: 'From the car park cross under the road through the underpass, then follow the path to the right along the lake. Soon after, take path [8] towards Obereggen: wide and well prepared, it runs through the snowy forest. After about 30 to 40 minutes turn right onto path [S], the Sam path, which climbs gently to the Häusler Sam hut. Come back the same way to the car park.',
      switches: 'The underpass and the path to the right along the Lago di Carezza; path [8] towards Obereggen; right on the Sam path [S] to the Häusler Sam hut; back the same way.',
    },
    routeNumbers: 'From the Lago di Carezza car park through the underpass and to the right along the lake to path [8] towards Obereggen, then right on the Sam path [S] to the Häusler Sam hut, and back the same way.',
    shapeNote: 'There and back on the same prepared winter path, as Eggental – Val d’Ega draws it: to the Häusler Sam hut and back to the Lago di Carezza (13.1 km in all, 3:25 h).',
    elevationText: 'Official: 13.1 km there and back, 155 m up and down, 3:25 h, Facile, between 1,482 m and 1,562 m (Eggental – Val d’Ega on Outdooractive, winter tour).',
    photo: {
      platform: 'commons',
      licence: 'CC BY 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
      local: 'winter-carezza-haeusler-sam-lake.jpg',
      src: 'eggental-winter-1/img/winter-carezza-haeusler-sam-lake.jpg',
      file: 'Lago di Carezza qui ho detto "Dio c\'è" - panoramio.jpg',
      creator: 'giomodica',
      date: '15 February 2008 (upload date)',
      distance: 5,
      credit: 'The Lago di Carezza and its fenced lakeside path, where the walk starts, in summer',
      alt: 'A clear green and turquoise mountain lake with pale boulders on its shore, seen through dark spruces from a path with a wooden fence',
    },
    shade: 58,
    heat: 'low',
    hazards: [
      'Icy patches on the prepared path after a frost: the board asks for good winter boots and, if needed, spikes',
      'Nova Levante and Nova Ponente require a lead of at most 1.5 m, and dogs are not allowed on farmed meadows: keep your dog on the prepared path',
      'The lake is a protected natural monument: stay behind the fence and keep your dog off the ice',
      'A long walk for a short winter day, 13.1 km: start early and be back before dark',
    ],
    terrainType: 'A prepared winter path on a wide forest road',
    shadeDesc: 'Mostly in the spruce woods of the Latemar forest, with open stretches and the meadow at the hut.',
    terrainDesc: 'An easy winter walk for families and unhurried walkers. From the snow-covered Lago di Carezza a wide, well-prepared path runs almost level through the snowy Latemar forest, with views of the Catinaccio, to the Häusler Sam hut and its South Tyrolean dishes. Long but never steep.',
    waterDesc: 'The Häusler Sam hut and the Sea Bistro at the Lago di Carezza serve food and drink (check opening days and rest days); the page lists no fountain. Bring water and a bowl for your dog.',
    tips: 'Park at the Lago di Carezza (paid): 13.1 km there and back, about three and a half hours, almost level. The right turn onto the Sam path comes after 30 to 40 minutes on path [8]. Take good winter boots and spikes for icy patches, walk in daylight, and check the hut’s winter opening days before you go.',
    desc: 'A winter walk on a wide, well-prepared path from the snow-covered Lago di Carezza through the Latemar forest to the Häusler Sam hut, and back the same way, with dogs on a lead. 13.1 km, about 3 h 25.',
    dogNotes: 'Nova Levante and Nova Ponente require a lead of at most 1.5 m and a muzzle carried, and ban dogs from farmed meadows.',
    sources: [WELSCHNOFEN_RULE, DEUTSCHNOFEN_RULE],
    links: [],
    season: { months: [1, 2, 3, 4, 11, 12], source: { label: 'Eggental – Val d’Ega, Escursione invernale dal Lago di Carezza alla baita Häusler Sam (Outdooractive, recommended months)', url: PAGE, accessedAt: '2026-12-03' } },
    line: { km: 13.1, ascent: 155, time: '3:25', thereAndBack: false },
    itName: 'Dal Lago di Carezza alla Baita Häusler Sam d’inverno',
    it: {
      gloss: 'un sentiero invernale largo e ben preparato dal Lago di Carezza innevato attraverso il bosco del Latemar fino alla baita Häusler Sam, e ritorno per la stessa via',
      desc: 'Un’escursione invernale su un sentiero largo e ben preparato dal Lago di Carezza innevato attraverso il bosco del Latemar fino alla baita Häusler Sam, e ritorno per la stessa via, con il cane al guinzaglio. 13,1 km, circa 3 h 25.',
      tips: 'Parcheggia al Lago di Carezza (a pagamento): 13,1 km andata e ritorno, circa tre ore e mezza, quasi in piano. La svolta a destra sul sentiero Sam arriva dopo 30–40 minuti sul sentiero [8]. Porta buoni scarponi invernali e i ramponcini per i tratti ghiacciati, cammina con la luce del giorno e controlla i giorni di apertura invernale della baita prima di partire.',
      terrainType: 'Un sentiero invernale preparato su un’ampia strada forestale',
      shadeDesc: 'Per lo più tra gli abeti del bosco del Latemar, con tratti aperti e il prato alla baita.',
      terrainDesc: 'Una facile escursione invernale per famiglie e camminatori tranquilli. Dal Lago di Carezza innevato un sentiero largo e ben preparato attraversa quasi in piano il bosco innevato del Latemar, con scorci sul Catinaccio, fino alla baita Häusler Sam e ai suoi piatti altoatesini. Lunga ma mai ripida.',
      waterDesc: 'La baita Häusler Sam e il Sea Bistro al Lago di Carezza offrono cibo e bevande (controlla orari e giorni di riposo); la pagina non indica fontane. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Nova Levante e Nova Ponente richiedono un guinzaglio di al massimo 1,5 m e la museruola al seguito, e vietano i cani sui prati coltivati.',
      startLabel: 'Il parcheggio del Lago di Carezza (a pagamento), la partenza indicata',
      alt: 'Un limpido lago di montagna verde e turchese con chiari massi sulla riva, visto tra scuri abeti da un sentiero con una staccionata di legno',
      credit: 'Il Lago di Carezza e il suo sentiero recintato lungo la riva, da dove parte la camminata, d’estate',
      start: 'Parcheggia al parcheggio del Lago di Carezza (a pagamento) sulla SS241 sopra Nova Levante; l’autobus 180 da Bolzano e Nova Levante ferma al lago.',
      sequence: 'Dal parcheggio attraversa la strada nel sottopassaggio, poi segui il sentiero verso destra, costeggiando il lago. Poco dopo imbocca il sentiero [8] in direzione Obereggen: largo e ben preparato, attraversa il bosco innevato. Dopo circa 30–40 minuti svolta a destra sul sentiero [S], il sentiero Sam, che sale dolcemente fino alla baita Häusler Sam. Torna per la stessa via fino al parcheggio.',
      switches: 'Il sottopassaggio e il sentiero verso destra lungo il Lago di Carezza; il sentiero [8] in direzione Obereggen; a destra sul sentiero Sam [S] fino alla baita Häusler Sam; ritorno per la stessa via.',
      hazards: [
        'Tratti ghiacciati sul sentiero preparato dopo una gelata: l’ente richiede buoni scarponi invernali e, se serve, i ramponcini',
        'Nova Levante e Nova Ponente richiedono un guinzaglio di al massimo 1,5 m, e i cani non sono ammessi sui prati coltivati: tieni il cane sul sentiero preparato',
        'Il lago è un monumento naturale protetto: resta dietro la staccionata e tieni il cane lontano dal ghiaccio',
        'Una camminata lunga per una breve giornata invernale, 13,1 km: parti presto e rientra prima del buio',
      ],
    },
  },
];

module.exports = {
  batch: 'Eggental – Val d’Ega winter walk 1 (Lago di Carezza to the Häusler Sam)',
  at: '2026-12-03T19:00:00.000Z',
  source: {
    portal: 'Eggental – Val d’Ega on Outdooractive',
    publisher: 'Eggental Tourismus – Val d’Ega Turismo (on Outdooractive)',
    operator: 'Eggental – Val d’Ega',
    authority: 'Eggental Tourismus – Val d’Ega Turismo',
    tag: 'tourist board',
    name: 'Eggental – Val d’Ega',
    header: () => 'Eggental – Val d’Ega winter walk, the board’s winter tour on Outdooractive (backoffice scouting lane, queue row 28)',
    pageLabel: w => `Eggental – Val d’Ega, “${w.pageName}” (Outdooractive winter tour 804175965, with figures, directions and line)`,
    guideLabel: w => `Eggental – Val d’Ega, ${w.pageName} (Outdooractive, route description)`,
    linkLabel: w => `Eggental – Val d’Ega, ${w.pageName} (Outdooractive)`,
  },
  countNote: 'with one more winter walk a board keeps prepared: the Lago di Carezza to the Häusler Sam hut (Eggental – Val d’Ega).',
  walks,
};

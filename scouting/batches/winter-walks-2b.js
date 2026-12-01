// Winter walks batch 2, part b (Eggental): the board's winter walk on the Elisabeth Promenade at
// Carezza, published there and back. Screened 28 November 2026 from the Outdooractive winter-hiking
// sitemap under the winter rules: the board marks the way cleared; no ski run, sled run or
// cross-country track along the line (OSM pistes, 100 m runs); about 23% on quiet lanes, no main road.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PAGE = 'https://www.outdooractive.com/it/r/810056053';
const WELSCHNOFEN = 'Gemeinde Welschnofen / Comune di Nova Levante, Verordnung über die Haltung und Führung von Hunden (Gemeinderatsbeschluss Nr. 73, 19.12.2023), Art. 4 and 8: a lead of at most 1.5 m on all public ground and a muzzle carried; no dogs in cemeteries, playgrounds, kindergarten and primary-school yards, on farmed land such as meadows and fields, or in tended public green spaces and flower beds; no bathing in fountains or troughs';
const PROTECTED = 'Province of Bolzano landscape-plan layers (p_bz-TerritorialPlans: NationalAndNaturalParks, Natura2000, Biotopes, NaturalMonuments, ProtectedAreas): no park, Natura 2000 site, biotope, natural monument or landscape protection zone on the line';

const walks = [
  {
    id: 'winter-carezza-passeggiata-elisabetta',
    name: 'The Elisabeth Promenade at Carezza in winter',
    slug: 'carezza-elisabeth-promenade-winter',
    gloss: 'a cleared winter walk past the Grand Hotel and old farms to the Empress Elisabeth monument, and back',
    page: PAGE,
    pageName: 'Escursione invernale sulla Passeggiata Elisabetta a Carezza',
    quote: 'Escursione invernale · Distanza 10,8 km · Durata 2:55 h · Salita 160 m · Discesa 160 m · Punto più alto 1.631 m · Punto più basso 1.527 m · Percorso sgomberato · Andata e ritorno',
    loop: true,
    shape: 'out-and-back',
    area: 'Carezza – Elisabeth monument, Welschnofen',
    km1: 10.8,
    distance: 10.8,
    elevation: 160,
    hours: '2.92',
    comment: 'Commune: Welschnofen (its 2023 dog regulation: lead ≤1.5 m, muzzle carried, no dogs on farmed meadows, in playgrounds or cemeteries, or in fountains and troughs). No park, Natura 2000 site, biotope or natural monument on the line (Province of Bolzano landscape-plan layers, WFS). Roads: about 2.4 km of the 10.8 km (23%) on quiet asphalt lanes and hotel access roads (Via Bellavista, Via Re Laurino, St. Josefs-Weg), within the hamlet-lanes rule; no main road. No ski run, sled run or cross-country track along the line (OSM pistes). The board files it as a winter walk, marks the way cleared, and publishes it there and back.',
    startLabel: 'The Paolina car park and bus stop at Carezza, the published start',
    guidance: {
      mode: 'numbered',
      start: 'Start at the Paolina car park at Carezza (Karersee), the board’s start; buses 180, 184 and 186 stop at Paolina.',
      sequence: 'Path 6 leads past the little church of St. Joseph and along the Grand Hotel Carezza, where Empress Elisabeth stayed, then on through the wood to the old grain mill. Stay on path 6 past the old farms of Pitschöler, Ladritscher and Sohler. At the next junction take path 3, which leads straight to the Empress Elisabeth monument. Come back the same way.',
      switches: 'Path 6 past St. Joseph’s church, the Grand Hotel Carezza and the grain mill; path 6 on past the Pitschöler, Ladritscher and Sohler farms; path 3 at the next junction to the Elisabeth monument; back the same way.',
    },
    routeNumbers: 'Paths 6 and 3: from the Paolina car park, path 6 past St. Joseph’s church, the Grand Hotel Carezza, the grain mill and the Pitschöler, Ladritscher and Sohler farms, then path 3 to the Empress Elisabeth monument, and back the same way, as the board describes it.',
    routeText: 'Official there-and-back walk of 10.8 km from the Paolina car park at Carezza, as the Eggental tourist board publishes it on Outdooractive; the stored line is drawn on the OSM ways along the board’s published line, out and back, 10.8 km.',
    shapeNote: 'There and back the same way: out on paths 6 and 3 to the Empress Elisabeth monument, and back, as the board publishes it (10.8 km, 160 m up and down, 2:55 h).',
    elevationText: 'Official 10.8 km there and back, 160 m up and 160 m down, 2:55 h, between 1,527 m and 1,631 m (Eggental tourist board, Outdooractive). The stored line follows the board’s own Outdooractive tour.',
    photo: {
      platform: 'commons',
      file: 'Kapelle beim Pitschöler (Welschnofen) (06).jpg',
      local: 'winter-carezza-pitschoeler-chapel.jpg',
      src: 'winter-walks-2/img/winter-carezza-pitschoeler-chapel.jpg',
      creator: 'Tommes',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '21 February 2019',
      distance: 0,
      credit: 'The chapel by the Pitschöler farm on the walk, in February',
      alt: 'A small chapel with a stone bell tower and a shingled spire beside a lane with snow on the verges, above a wooded valley with snowy peaks on the horizon, under a clear blue sky',
    },
    shade: 45,
    heat: 'low',
    hazards: [
      'Icy patches on the cleared lanes and paths after a frost: spikes help',
      'About a fifth of the walk is on quiet asphalt lanes and hotel access roads, which may be salted: keep your dog close and rinse its paws afterwards',
      'Busy with skiers and walkers around Carezza at the start: keep your dog close',
    ],
    terrainType: 'Cleared lanes, forest roads and paths',
    shadeDesc: 'Partly shaded: stretches of spruce forest between the open farm meadows, which get the winter sun.',
    terrainDesc: 'A winter walk at 1,530–1,630 m on the Elisabeth Promenade, the path Empress Elisabeth of Austria liked to walk when she stayed at the Grand Hotel Carezza: through the forest and past old farms, with views of the Latemar, to the monument in her honour.',
    waterDesc: 'A drinking tap by the Carezza playground near the start (OSM); none further on. The Albergo Meierei on Via Bellavista serves food and drink when it is open; the Ladritscher farm is closed in winter. Bring water for your dog.',
    dogNotes: 'Welschnofen requires a lead of at most 1.5 m and a muzzle carried, and keeps dogs off farmed meadows, out of playgrounds and cemeteries, and out of fountains and troughs.',
    tips: 'Start at the Paolina car park or bus stop at Carezza (buses 180, 184 and 186): 10.8 km there and back, 160 m up and down, about 2 h 55 as the board lists. Walk in daylight, take spikes for icy patches, and rinse your dog’s paws after the salted lanes.',
    desc: 'A winter walk from Carezza on the Elisabeth Promenade, past the Grand Hotel and old farms with views of the Latemar, to the Empress Elisabeth monument, and back the same way, on a way the board keeps clear. The board lists 10.8 km and 160 m up.',
    sources: [WELSCHNOFEN, PROTECTED],
    links: [
      { label: 'Gemeinde Welschnofen, Hundeverordnung (2023)', url: 'https://www.gemeinde.welschnofen.bz.it/de/Verwaltung/Dokumente/Hundeverordnung' },
      { label: 'Province of Bolzano geoservices, landscape plan layers (WFS)', url: 'https://geoservices1.civis.bz.it/geoserver/ows?service=WFS&version=2.0.0&request=GetCapabilities' },
    ],
    season: { months: [1, 2, 3, 4, 11, 12], source: { label: 'Eggental tourist board, Escursione invernale sulla Passeggiata Elisabetta a Carezza (Outdooractive, recommended months)', url: PAGE, accessedAt: '2026-11-28' } },
    line: { km: 10.8, ascent: 160, time: '2:55' },
    itName: 'La Passeggiata Elisabetta a Carezza d’inverno',
    it: {
      gloss: 'una passeggiata invernale sgomberata oltre il Grand Hotel e vecchi masi fino al monumento all’imperatrice Elisabetta, e ritorno',
      desc: 'Un’escursione invernale da Carezza sulla Passeggiata Elisabetta, oltre il Grand Hotel e vecchi masi con vista sul Latemar, fino al monumento all’imperatrice Elisabetta, e ritorno per la stessa via, su un percorso che l’ente tiene sgomberato. L’ente indica 10,8 km e 160 m di dislivello.',
      tips: 'Parti dal parcheggio o dalla fermata Paolina a Carezza (autobus 180, 184 e 186): 10,8 km andata e ritorno, 160 m in salita e in discesa, circa 2 h 55 come indica l’ente. Cammina con la luce del giorno, porta i ramponcini per i tratti ghiacciati e sciacqua le zampe del cane dopo le strade salate.',
      terrainType: 'Stradine sgomberate, strade forestali e sentieri',
      shadeDesc: 'In parte all’ombra: tratti di bosco di abeti rossi tra i prati aperti dei masi, che prendono il sole d’inverno.',
      terrainDesc: 'Un’escursione invernale a 1.530–1.630 m sulla Passeggiata Elisabetta, il percorso che l’imperatrice Elisabetta d’Austria amava fare quando soggiornava al Grand Hotel Carezza: nel bosco e oltre vecchi masi, con vista sul Latemar, fino al monumento in suo onore.',
      waterDesc: 'Un rubinetto di acqua potabile presso il parco giochi di Carezza vicino alla partenza (OSM); nessuno più avanti. L’Albergo Meierei in Via Bellavista offre cibo e bevande quando è aperto; il Maso Ladritscher è chiuso d’inverno. Porta acqua per il cane.',
      dogNotes: 'Il Comune di Nova Levante richiede un guinzaglio di al massimo 1,5 m e la museruola al seguito, e vieta i cani sui prati coltivati, nei parchi giochi e nei cimiteri, e nelle fontane e negli abbeveratoi.',
      startLabel: 'Il parcheggio e la fermata Paolina a Carezza, la partenza ufficiale',
      alt: 'Una piccola cappella con un campanile in pietra e una guglia di scandole accanto a una stradina con neve ai bordi, sopra una valle boscosa con cime innevate all’orizzonte, sotto un cielo azzurro limpido',
      credit: 'La cappella presso il Maso Pitschöler lungo il percorso, a febbraio',
      start: 'Parti dal parcheggio Paolina a Carezza (Lago di Carezza), la partenza indicata dall’ente; gli autobus 180, 184 e 186 fermano a Paolina.',
      sequence: 'Il sentiero 6 passa davanti alla chiesetta di San Giuseppe e lungo il Grand Hotel Carezza, dove soggiornava l’imperatrice Elisabetta, poi prosegue nel bosco fino al vecchio mulino di grano. Resta sul sentiero 6 oltre gli antichi masi Pitschöler, Ladritscher e Sohler. Al bivio successivo prendi il sentiero 3, che porta direttamente al monumento all’imperatrice Elisabetta. Torna per la stessa via.',
      switches: 'Sentiero 6 oltre la chiesetta di San Giuseppe, il Grand Hotel Carezza e il mulino; sentiero 6 oltre i masi Pitschöler, Ladritscher e Sohler; sentiero 3 al bivio successivo fino al monumento a Elisabetta; ritorno per la stessa via.',
      hazards: [
        'Tratti ghiacciati sulle stradine e sui sentieri sgomberati dopo una gelata: i ramponcini aiutano',
        'Circa un quinto del percorso è su stradine asfaltate tranquille e strade d’accesso agli alberghi, che possono essere salate: tieni il cane vicino e sciacquagli le zampe alla fine',
        'Molti sciatori ed escursionisti intorno a Carezza alla partenza: tieni il cane vicino',
      ],
    },
  },
];

module.exports = {
  batch: 'Winter walks batch 2b (Eggental)',
  at: '2026-12-01T18:00:00.000Z',
  source: {
    portal: 'the Eggental tourist board on Outdooractive',
    publisher: 'Eggental tourist board (Outdooractive)',
    operator: 'Eggental – Val d’Ega',
    authority: 'Eggental tourist board',
    tag: 'tourist board',
    name: 'Eggental tourist board',
    header: () => 'Winter walks batch 2, Eggental; the board’s winter tour, published there and back',
    pageLabel: w => `Eggental tourist board, ${w.pageName} (its Outdooractive winter tour)`,
    guideLabel: w => `Eggental tourist board, ${w.pageName} (Outdooractive, directions to follow)`,
    linkLabel: w => `Outdooractive, ${w.pageName} (Eggental tourist board)`,
  },
  countNote: 'and the Elisabeth Promenade at Carezza (Eggental).', // the count note is written once, by part a; this line completes it by hand
  walks,
};

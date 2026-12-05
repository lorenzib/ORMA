// Katschberg batch 1 (Region Katschberg Lieser-Maltatal on Outdooractive): the first walk in the Lieser and Malta
// valleys, a short history round from the main square of Gmünd in Kärnten past the Alte Burg and the Calvary church
// and back along the Malta. The board lists it for every month (Beste Jahreszeit Jan–Dez) and its high point is
// 820 m, so it is good in winter.
// Screen of queue row 55 on 4 December 2026 (67 walking tours, 50 in size, 1 built); the funnel and the holds are in
// the shared notes (screen-katschberg.md).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies: the commune's own rule first, then the Carinthia default (a lead for the whole walk).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `katschberg-1/img/${file}` });
const BY4 = { licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/' };
const ALL_YEAR = (name, oaId) => ({ months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], source: { label: `Region Katschberg Lieser-Maltatal, ${name} (Outdooractive, best season)`, url: `https://www.outdooractive.com/de/r/${oaId}`, accessedAt: '2026-12-04' } });

const CARINTHIA_LAW = 'Keep your dog on a lead for the whole walk and carry a muzzle: Carinthian law requires a lead at all times in hunting grounds outside villages (K-HHWS-VO § 1), and a lead or a muzzle in busy public places (K-LSiG § 8). Under the Carinthian hunting law a hunting warden may kill a dog that chases game (K-JG § 49).';
const CARINTHIA_LAW_IT = 'Tieni il cane al guinzaglio per tutto il percorso e porta la museruola: la legge della Carinzia chiede il guinzaglio in ogni momento nelle riserve di caccia fuori dai paesi (K-HHWS-VO § 1), e guinzaglio o museruola nei luoghi pubblici affollati (K-LSiG § 8). Secondo la legge della Carinzia sulla caccia, un guardiacaccia può abbattere un cane che insegue la selvaggina (K-JG § 49).';
const CARINTHIA_SOURCES = [
  'Carinthia’s dog rules (ORMA’s Austrian standard, approved 27 October 2026): K-HHWS-VO § 1 (LGBl. 62/2025), a lead at all times in hunting grounds outside villages; K-LSiG § 8, a lead or a muzzle in busy public places; K-JG § 49, a hunting warden may kill a dog that chases game',
];

const walks = [
  {
    id: 'gmuend-history-walk',
    oaId: '1495209',
    name: 'The Gmünd history round past the Alte Burg and the Calvary church',
    slug: 'gmuend-geschichte-erwanderbar',
    shape: 'loop',
    gloss: 'a short round from the main square of Gmünd in Kärnten through the upper town gate, up past the Alte Burg and along the Stations of the Cross to the Calvary church, through the wood to the Bauchwehbründl and back along the Malta past the Porsche museum',
    pageName: 'Gmünd´s Geschichte erwanderbar',
    quote: 'Leicht · Strecke 3 km · Dauer 1:30 h · Aufstieg 78 hm · Abstieg 78 hm · Höchster Punkt Kalvarienbergkirche, 820 m · Beste Jahreszeit Jan–Dez · “Den interessantesten Schauplätzen der Gmünder Vergangenheit lässt sich auf einer reizvollen Runde gemütlich nachspüren.”',
    loop: true,
    season: ALL_YEAR('Gmünd´s Geschichte erwanderbar', '1495209'),
    area: 'Gmünd in Kärnten – Alte Burg – Kalvarienberg',
    km1: 3,
    distance: 3.1,
    elevation: 78,
    hours: '1.5',
    comment: 'Commune: Gmünd in Kärnten for the whole line (Nominatim every 700 m); no commune page on oesterreich.gv.at and no lead order among the town’s published ordinances (stadtgmuend.at, Verordnungen: a dog-tax ordinance only), so the Carinthia default applies. Land Kärnten INSPIRE: no protected site on the line. Roads: 180 m on the Hauptplatz (tertiary) and 10 m across the L12 (secondary) at a zebra crossing, 190 m in all; 890 m of residential and service lanes in the old town and the Schloßbichl estate (29%); the rest path, track, footway and the steps up to the Alte Burg. No sac_scale (T1). Line: 3.06 km drawn against 3 km published, guide 100% / line 100%. Same line as the board’s short winter walk to the Calvary church (OA 1544421), which is not built separately.',
    startLabel: 'Hauptplatz by the town hall (Rathaus), Gmünd in Kärnten',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Hauptplatz, the main square of Gmünd in Kärnten, by the town hall (Rathaus), where the board starts the walk; the bus stop Gmünd Hauptplatz is there and there are public car parks outside the old town.',
      sequence: 'Walk up the square and through the upper town gate (Oberes Stadttor), then turn left past the Altweiberkapelle and up the steps to the Alte Burg. Go straight on and take the right-hand path along the Stations of the Cross to the Calvary church (Kalvarienbergkirche), the highest point. Carry straight on through the wood to the Bauchwehbründl spring. At the end of the forest path keep left through the Schloßbichl estate down to the L12, cross it at the zebra crossing to the cycle path, and turn left along the cycle path beside the Malta to the Porsche museum. Go on to the L12, cross at the zebra crossing to the parish church and follow the Kirchgasse back to the Hauptplatz.',
      switches: 'Through the upper town gate; left past the Altweiberkapelle and up to the Alte Burg; right along the Stations of the Cross to the Calvary church; through the wood to the Bauchwehbründl; left through Schloßbichl to the L12; across to the cycle path and left along the Malta to the Porsche museum; across the L12 to the parish church and back along the Kirchgasse.',
    },
    routeNumbers: 'From the town hall on the Hauptplatz of Gmünd, go through the upper town gate, left past the Altweiberkapelle up to the Alte Burg, right along the Stations of the Cross to the Calvary church, through the wood to the Bauchwehbründl, left through Schloßbichl to the L12, left along the cycle path by the Malta to the Porsche museum, and back past the parish church along the Kirchgasse to the square.',
    shapeNote: 'A loop from the Hauptplatz of Gmünd up past the Alte Burg to the Calvary church and back along the Malta, as the board draws it.',
    elevationText: 'Official: 3 km, 78 m up and down, 1:30 h, Leicht, between 740 m (town hall) and 820 m (Calvary church) (Region Katschberg Lieser-Maltatal on Outdooractive). The line ORMA drew from the board’s own measures 3.1 km.',
    photo: {
      platform: 'commons',
      file: 'Blick auf Gmünd 20190822 007.jpg',
      ...img('gmuend-view-from-alte-burg-path.jpg'),
      creator: 'PantheraLeo1359531',
      ...BY4,
      date: '22 August 2019',
      distance: 8,
      credit: 'Gmünd from the path below the Alte Burg: the parish church, the churchyard and the Malta valley',
      alt: 'The roofs of a small old town with a tall white church spire and a churchyard below, a road along the valley floor and green wooded hills beyond under a grey summer sky',
    },
    shade: 35,
    heat: 'moderate',
    hazards: [
      'In the old town, on the Hauptplatz and on the Kirchgasse, cars share the street: keep your dog on a short lead there, and cross the L12 at the two zebra crossings',
      'Stone steps lead up to the Alte Burg',
      'The path along the Stations of the Cross and through the wood is not cleared in winter; after snow or frost it can be slippery: walk it only when the snow allows, as the board says, and watch your dog’s paws',
    ],
    terrainType: 'Old-town lanes, forest path and riverside cycle path',
    shadeDesc: 'Partly shaded: the wood between the Calvary church and the Bauchwehbründl is shaded; the old town and the cycle path along the Malta are open.',
    terrainDesc: 'A short, easy history round in Gmünd in Kärnten, the artists’ town where the Lieser and the Malta meet: through the medieval upper town gate, up past the Alte Burg with its view over the roofs, along the seven Stations of the Cross to the Calvary church, through the wood to the Bauchwehbründl spring and back along the Malta past the Porsche museum and the parish church to the main square.',
    waterDesc: 'Cafés and inns on the Hauptplatz at the start and the end; no fountain on the way that ORMA can confirm. The Malta is beside the cycle path. Bring water and a bowl.',
    dogNotes: 'Gmünd in Kärnten has no lead order of its own (none on oesterreich.gv.at or among the town’s published ordinances), so ORMA’s Carinthia standard applies; the Hauptplatz and the old town are busy public places. ' + CARINTHIA_LAW,
    tips: 'Start on the Hauptplatz of Gmünd (bus stop Gmünd Hauptplatz; car parks outside the old town): about 3 km with 78 m of climb, about 1 h 30 with time for the sights. The board lists it for every month; in winter the path to the Calvary church is not cleared.',
    desc: 'A short history round from the main square of Gmünd in Kärnten up past the Alte Burg to the Calvary church and back along the Malta. 3 km, about 1 h 30.',
    sources: [
      'Stadtgemeinde Gmünd in Kärnten: no commune page with a lead or muzzle order on oesterreich.gv.at („Leben in der Gemeinde“, Carinthia list, read 4 December 2026); the town’s published ordinances (stadtgmuend.at, Verordnungen, read 4 December 2026) hold a dog-tax ordinance (Hundeabgabeverordnung 2022) and no lead order',
      'Land Kärnten protected sites (INSPIRE, gis.ktn.gv.at, read 4 December 2026): no protected site on the line',
      'Region Katschberg Lieser-Maltatal, Winterspaziergang bis zur Kalvarienbergkirche in Gmünd (Outdooractive 1544421, read 4 December 2026): the path to the Calvary church is not cleared in winter and is walked only when the snow allows',
      ...CARINTHIA_SOURCES,
    ],
    links: [],
    line: { km: 3, ascent: 78, time: '1:30' },
    itName: 'Il giro storico di Gmünd dall’Alte Burg alla chiesa del Calvario',
    it: {
      gloss: 'un breve giro dalla piazza principale di Gmünd in Carinzia attraverso la porta alta della città, su oltre l’Alte Burg e lungo le stazioni della Via Crucis fino alla chiesa del Calvario, nel bosco fino al Bauchwehbründl e ritorno lungo la Malta oltre il museo Porsche',
      desc: 'Un breve giro storico dalla piazza principale di Gmünd in Carinzia su oltre l’Alte Burg fino alla chiesa del Calvario e ritorno lungo la Malta. 3 km, circa 1 h 30.',
      tips: 'Parti dallo Hauptplatz di Gmünd (fermata dell’autobus Gmünd Hauptplatz; parcheggi fuori dal centro storico): circa 3 km con 78 m di dislivello, circa 1 h 30 con il tempo per le cose da vedere. L’ente turistico lo consiglia in tutti i mesi; in inverno il sentiero per la chiesa del Calvario non viene sgomberato dalla neve.',
      terrainType: 'Viuzze del centro storico, sentiero nel bosco e ciclabile lungo il fiume',
      shadeDesc: 'In parte all’ombra: il bosco tra la chiesa del Calvario e il Bauchwehbründl è ombreggiato; il centro storico e la ciclabile lungo la Malta sono aperti.',
      terrainDesc: 'Un breve e facile giro storico a Gmünd in Carinzia, la città degli artisti dove si incontrano la Lieser e la Malta: attraverso la porta medievale alta della città, su oltre l’Alte Burg con la vista sui tetti, lungo le sette stazioni della Via Crucis fino alla chiesa del Calvario, nel bosco fino alla sorgente del Bauchwehbründl e ritorno lungo la Malta oltre il museo Porsche e la chiesa parrocchiale fino alla piazza principale.',
      waterDesc: 'Caffè e locande sullo Hauptplatz alla partenza e all’arrivo; nessuna fontana lungo il percorso che ORMA possa confermare. La Malta scorre accanto alla ciclabile. Porta acqua e una ciotola.',
      dogNotes: 'Gmünd in Carinzia non ha un’ordinanza propria sul guinzaglio (né su oesterreich.gv.at né tra le ordinanze pubblicate dalla città), quindi vale lo standard ORMA per la Carinzia; lo Hauptplatz e il centro storico sono luoghi pubblici affollati. ' + CARINTHIA_LAW_IT,
      startLabel: 'Hauptplatz davanti al municipio (Rathaus), Gmünd in Carinzia',
      alt: 'I tetti di una piccola città antica con un alto campanile bianco e un cimitero sotto, una strada sul fondovalle e verdi colline boscose oltre, sotto un cielo estivo grigio',
      credit: 'Gmünd dal sentiero sotto l’Alte Burg: la chiesa parrocchiale, il cimitero e la valle della Malta',
      start: 'Parti dallo Hauptplatz, la piazza principale di Gmünd in Carinzia, davanti al municipio (Rathaus), dove l’ente turistico fa partire il percorso; lì c’è la fermata dell’autobus Gmünd Hauptplatz e ci sono parcheggi pubblici fuori dal centro storico.',
      sequence: 'Sali lungo la piazza e passa la porta alta della città (Oberes Stadttor), poi gira a sinistra oltre l’Altweiberkapelle e sali i gradini fino all’Alte Burg. Prosegui dritto e prendi il sentiero a destra lungo le stazioni della Via Crucis fino alla chiesa del Calvario (Kalvarienbergkirche), il punto più alto. Continua dritto nel bosco fino alla sorgente del Bauchwehbründl. Alla fine del sentiero nel bosco tieni la sinistra attraverso il quartiere di Schloßbichl fino alla L12, attraversala sulle strisce pedonali fino alla ciclabile e gira a sinistra lungo la ciclabile accanto alla Malta fino al museo Porsche. Prosegui fino alla L12, attraversa sulle strisce pedonali fino alla chiesa parrocchiale e segui la Kirchgasse fino allo Hauptplatz.',
      switches: 'Attraverso la porta alta della città; a sinistra oltre l’Altweiberkapelle e su fino all’Alte Burg; a destra lungo la Via Crucis fino alla chiesa del Calvario; nel bosco fino al Bauchwehbründl; a sinistra attraverso Schloßbichl fino alla L12; oltre fino alla ciclabile e a sinistra lungo la Malta fino al museo Porsche; oltre la L12 fino alla chiesa parrocchiale e ritorno lungo la Kirchgasse.',
      hazards: [
        'Nel centro storico, sullo Hauptplatz e sulla Kirchgasse, le auto condividono la strada: tieni il cane al guinzaglio corto, e attraversa la L12 sulle due strisce pedonali',
        'Gradini di pietra salgono all’Alte Burg',
        'Il sentiero lungo la Via Crucis e nel bosco non viene sgomberato dalla neve in inverno; dopo una nevicata o una gelata può essere scivoloso: percorrilo solo quando la neve lo permette, come dice l’ente turistico, e fai attenzione alle zampe del cane',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Katschberg batch 1 (Region Katschberg Lieser-Maltatal on Outdooractive)',
  at: '2026-12-05T00:30:00.000Z',
  source: {
    portal: 'Region Katschberg Lieser-Maltatal on Outdooractive',
    publisher: 'Region Katschberg Lieser-Maltatal (on Outdooractive)',
    operator: 'Region Katschberg Lieser-Maltatal',
    authority: 'Region Katschberg Lieser-Maltatal',
    tag: 'tourist board',
    name: 'Region Katschberg Lieser-Maltatal',
    header: () => 'Region Katschberg Lieser-Maltatal on Outdooractive, screen of 4 December 2026; Austrian dog standard of 27 October 2026',
    pageLabel: w => `Region Katschberg Lieser-Maltatal on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
    guideLabel: w => `Region Katschberg Lieser-Maltatal, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `Region Katschberg Lieser-Maltatal on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with the first walk in the Lieser and Malta valleys: the history round of Gmünd in Kärnten.',
  walks,
};

// Seeboden batch 2 (Tourismusverband Seeboden am Millstätter See on Outdooractive): the Tschiernock full round,
// a high round from the Sommereggerhütte over the three tops of the Tschiernock ridge above the Millstätter See.
// Held in batch 1 (scout/seeboden-1) for an owner call on variant wording: the page ends "zurück zur
// Sommereggerhütte oder ein paar Meter weiter bis zur Hansbauerhütte". Owner, 4 December 2026: "Build to the
// start." The board's line runs on past the start's junction about 220 m to the Hansbauerhütte and straight back;
// the guide here (seeboden-2/805005563.gpx) is the board's line without that ending, 315 of its 334 points, cut at
// the fork, so the walk ends at the Sommereggerhütte where it starts. km, climb and time are measured by ORMA on
// that line (EU-DEM 25 m, DIN 33466), and the published figures are quoted.
// Summer only: the high point is about 2,100 m, so the season comes from the snow estimate, not the board's
// generic Jan–Dez grid. The start is reached by the Tschiernock Panoramastraße, a toll road (checked in
// data/road-seasons.json: the walk's months sit inside the hut's season).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies: the commune's own rule first, then the Carinthia default (a lead for the whole walk).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `seeboden-2/img/${file}` });

const CARINTHIA_LAW = 'Keep your dog on a lead for the whole walk and carry a muzzle: Carinthian law requires a lead at all times in hunting grounds outside villages (K-HHWS-VO § 1), and a lead or a muzzle in busy public places (K-LSiG § 8). Under the Carinthian hunting law a hunting warden may kill a dog that chases game (K-JG § 49).';
const CARINTHIA_LAW_IT = 'Tieni il cane al guinzaglio per tutto il percorso e porta la museruola: la legge della Carinzia chiede il guinzaglio in ogni momento nelle riserve di caccia fuori dai paesi (K-HHWS-VO § 1), e guinzaglio o museruola nei luoghi pubblici affollati (K-LSiG § 8). Secondo la legge della Carinzia sulla caccia, un guardiacaccia può abbattere un cane che insegue la selvaggina (K-JG § 49).';
const CARINTHIA_SOURCES = [
  'Carinthia’s dog rules (ORMA’s Austrian standard, approved 27 October 2026): K-HHWS-VO § 1 (LGBl. 62/2025), a lead at all times in hunting grounds outside villages; K-LSiG § 8, a lead or a muzzle in busy public places; K-JG § 49, a hunting warden may kill a dog that chases game',
];

const walks = [
  {
    id: 'seeboden-tschiernock-hoehenrundweg',
    oaId: '805005563',
    name: 'The Tschiernock high round from the Sommereggerhütte',
    slug: 'tschiernock-hoehenrundweg-sommereggerhuette',
    shape: 'loop',
    gloss: 'a high round from the Sommereggerhütte above Seeboden onto the Tschiernock ridge, out to the cross on its southern top above the Millstätter See and back, then north along the ridge over the Hochpalfennock to the Tschiernock and down over the alpine pastures to the hut',
    pageName: 'Höhenrundweg (Tschiernock) volle Runde',
    quote: 'T2 · Mittel · Strecke 10,8 km · Dauer 3:30 h · Aufstieg 480 hm · Abstieg 480 hm · Höchster Punkt 2.105 hm · Tiefster Punkt 1.686 hm · “Ausgangspunkt dieser abwechslungsreichen Tour ist der Parkplatz bei der Sommereggerhütte.” · “Über blühende Almwiesen führt der Abstieg zurück zur Sommereggerhütte oder ein paar Meter weiter bis zur Hansbauerhütte.”',
    loop: true,
    area: 'Seeboden – Sommereggerhütte – Tschiernock',
    km1: 10.8,
    distance: 10.3,
    elevation: 417,
    hours: '3.67',
    comment: 'Owner call, 4 Dec 2026 (“Build to the start”): the page’s ending “back to the Sommereggerhütte or a few metres further to the Hansbauerhütte” is not variant wording, because the line is the same; the board’s line runs about 220 m on from the fork above the start to the Hansbauerhütte and straight back, and that ending is cut from the guide, so the walk ends at the Sommereggerhütte, the start. Figures measured by ORMA on that line: 10.3 km, 417 m up and 423 m down, 1,697–2,087 m, 3:41 DIN 33466 (EU-DEM 25 m); published 10.8 km, 480 m, 3:30 with the Hansbauerhütte ending. Line: guide 100% / line 100%; the board’s own out-and-back to the cross on the southern top (km 3.27–3.92) is declared as a side trip. Communes (Nominatim every 500 m): Seeboden am Millstätter See, touching Krems in Kärnten on the ridge; neither has a commune page with a lead order on oesterreich.gv.at, so the Carinthia default applies. Land Kärnten INSPIRE: km 6.3–6.8 in the development zone of the Biosphärenpark Nockberge (no dog rule). Roads: none (the line starts at the car park of the Tschiernock Panoramastraße, a toll road); forest and alp tracks 2.6 km, paths 7.7 km. OSM sac_scale mountain_hiking (T2) from km 0.9 to km 9.5, 8.6 km of 10.3 (the board grades the walk T2): caution line. No snowshoes, cords, ladders, chains or closed status on the page. Summer only: high point about 2,100 m, season from the snow estimate.',
    startLabel: 'Car park by the Sommereggerhütte (Wanderstartplatz Sommereggerhütte), Tschiernock Panoramastraße above Seeboden',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Sommereggerhütte, at about 1,690 m at the end of the Tschiernock Panoramastraße (a toll road) above Seeboden, where the board starts the walk.',
      sequence: 'From the car park take the Jagasteig and path 12 east and then south, up through the larches and over the Sommeregger Alm onto the ridge. Below the southern top, go out to the cross on the Tschierwegernock, with its view straight down to the Millstätter See, and come back the same way. Then follow the ridge path north over the Hochpalfennock, the highest point at about 2,105 m with its summit cross, and on to the Tschiernock. From the Tschiernock go down west and south over the alpine pastures. Where a path branches right to the Hansbauerhütte, a few metres away, turn down left to the Sommereggerhütte and the car park.',
      switches: 'Jagasteig and path 12 up to the ridge; out to the cross on the southern top and back; north along the ridge over the Hochpalfennock to the Tschiernock; down over the pastures; left at the fork to the Hansbauerhütte, down to the Sommereggerhütte.',
    },
    routeNumbers: 'From the car park by the Sommereggerhütte, go east and south on the Jagasteig and path 12 up onto the Tschiernock ridge, out to the cross on its southern top and back, then north along the ridge over the Hochpalfennock to the Tschiernock, and down west over the pastures to the Sommereggerhütte, keeping left where a path branches to the Hansbauerhütte.',
    shapeNote: 'A loop from the Sommereggerhütte along the Tschiernock ridge, as the board draws it, with its short there-and-back to the cross on the southern top, and ending at the Sommereggerhütte rather than going on to the Hansbauerhütte a few metres further (10.3 km in all, about 3 h 40 measured by ORMA).',
    elevationText: 'Official: 10.8 km, 480 m up and down, 3:30 h, T2 Mittel, between 1,686 m and 2,105 m (Tourismusverband Seeboden on Outdooractive), ending a few metres past the start at the Hansbauerhütte. Ending at the Sommereggerhütte, the start: 10.3 km, 417 m up and 423 m down, between 1,697 m and 2,087 m on the line; about 3 h 40 measured by ORMA (EU-DEM 25 m, DIN 33466).',
    sideTrips: [
      { km: 3.6, note: 'out to the cross on the Tschierwegernock, the southern top, and back, as on the board’s line' },
    ],
    photo: {
      platform: 'commons',
      file: 'Blick vom Tschiernock auf das Lurnfeld.JPG',
      ...img('tschiernock-ridge-lurnfeld-view.jpg'),
      creator: 'Haneburger',
      licence: 'Public domain',
      licenceUrl: 'https://commons.wikimedia.org/wiki/File:Blick_vom_Tschiernock_auf_das_Lurnfeld.JPG',
      date: '25 July 2011',
      distance: 28,
      credit: 'The view from the Tschiernock over the Lurnfeld, on the way down from the ridge',
      alt: 'A grassy alpine slope with a few larches in front, and far below a wide green valley with villages and fields, wooded mountains beyond and white clouds over distant peaks under a blue summer sky',
    },
    shade: 11,
    heat: 'moderate',
    hazards: [
      'About 8.6 km of the walk, from the first kilometre to the last, is on mountain paths graded T2 on OpenStreetMap: narrow, stony and rooty in places, with short steep pitches on the ridge. Sure-footed walkers and dogs only; turn back in fog, rain or a thunderstorm on the open ridge',
      'Cattle graze the Sommeregger Alm in summer: keep your dog on a short lead near the herds and go round them calmly',
      'The ridge at about 2,000–2,100 m is open, with no shade and little shelter: carry water for your dog and warm clothes, and watch the weather',
      'The Tschiernock Panoramastraße to the start is a toll road; the Sommereggerhütte is open from mid-May to October',
    ],
    terrainType: 'Mountain path and alp track',
    shadeDesc: 'Almost all in the open: a few larches at the start and end, then alpine pasture and the bare ridge.',
    terrainDesc: 'A high walk on the Tschiernock ridge in the Nockberge above Seeboden, with the Millstätter See below on one side and the Hohe Tauern on the other: up from the Sommereggerhütte through the larches onto the ridge, out to the cross on its southern top with the view straight down to the lake, then north along the grassy ridge over the Hochpalfennock to the Tschiernock, and back down over flowering alpine pastures to the hut. The board calls it a three-summit walk.',
    waterDesc: 'No sure water on the ridge: the board mentions the highest drinking-water spring of the Sommeregger Alm, but carry enough for you and your dog. The Sommereggerhütte at the start serves food from mid-May to October.',
    dogNotes: 'Seeboden am Millstätter See and Krems in Kärnten have no lead order of their own on oesterreich.gv.at, so ORMA’s Carinthia standard applies; a short stretch on the ridge is in the Biosphärenpark Nockberge, which sets no dog rule of its own, and cattle graze the alp in summer. ' + CARINTHIA_LAW,
    tips: 'Drive up the Tschiernock Panoramastraße (toll) to the car park by the Sommereggerhütte: about 10.3 km with 417 m of climb, about 3 h 40 at a walking pace. Go from June to October, on a clear day; the ridge holds snow late into spring.',
    desc: 'A high round on the Tschiernock ridge above the Millstätter See, from the Sommereggerhütte over the Hochpalfennock and back over the alpine pastures. 10.3 km, about 3 h 40.',
    sources: [
      'Marktgemeinde Seeboden am Millstätter See and Gemeinde Krems in Kärnten: no commune page with a lead or muzzle order on oesterreich.gv.at (“Leben in der Gemeinde”, Carinthia list, read 4 December 2026)',
      'Land Kärnten protected sites (INSPIRE, gis.ktn.gv.at, read 4 December 2026): Biosphärenpark Nockberge, development zone, km 6.3–6.8; no dog rule',
      'Sommereggerhütte (sommereggeralm.at, read 4 December 2026): open from mid-May to October, reached by the Tschiernock Panoramastraße',
      ...CARINTHIA_SOURCES,
    ],
    links: [],
    line: { guidefile: 'seeboden-2/805005563.gpx', km: 10.3, ascent: 417, time: '3:40' },
    itName: 'Il giro alto del Tschiernock dalla Sommereggerhütte',
    it: {
      gloss: 'un giro in quota dalla Sommereggerhütte sopra Seeboden sulla cresta del Tschiernock, fino alla croce sulla cima sud sopra il Millstätter See e ritorno, poi verso nord lungo la cresta oltre l’Hochpalfennock fino al Tschiernock e discesa sui pascoli fino al rifugio',
      desc: 'Un giro in quota sulla cresta del Tschiernock sopra il Millstätter See, dalla Sommereggerhütte oltre l’Hochpalfennock e ritorno sui pascoli alpini. 10,3 km, circa 3 h 40.',
      tips: 'Sali in auto lungo la Tschiernock Panoramastraße (a pedaggio) fino al parcheggio della Sommereggerhütte: circa 10,3 km con 417 m di dislivello, circa 3 h 40 a passo di camminata. Vai da giugno a ottobre, in una giornata limpida; la cresta tiene la neve fino a primavera inoltrata.',
      terrainType: 'Sentiero di montagna e strada d’alpeggio',
      shadeDesc: 'Quasi tutto allo scoperto: qualche larice all’inizio e alla fine, poi pascolo alpino e la cresta spoglia.',
      terrainDesc: 'Una camminata in quota sulla cresta del Tschiernock, nei Nockberge sopra Seeboden, con il Millstätter See sotto da un lato e gli Alti Tauri dall’altro: dalla Sommereggerhütte su tra i larici fino alla cresta, fuori fino alla croce sulla cima sud con la vista dritta sul lago, poi verso nord lungo la cresta erbosa oltre l’Hochpalfennock fino al Tschiernock, e ritorno al rifugio sui pascoli alpini fioriti. L’ente turistico lo definisce un giro delle tre cime.',
      waterDesc: 'Nessuna acqua sicura sulla cresta: l’ente turistico cita la sorgente di acqua potabile più alta della Sommeregger Alm, ma porta acqua a sufficienza per te e per il cane. La Sommereggerhütte alla partenza serve da mangiare da metà maggio a ottobre.',
      dogNotes: 'Seeboden am Millstätter See e Krems in Kärnten non hanno un’ordinanza propria sul guinzaglio su oesterreich.gv.at, quindi vale lo standard ORMA per la Carinzia; un breve tratto della cresta è nel Biosphärenpark Nockberge, che non pone regole proprie sui cani, e d’estate sull’alpeggio pascolano le mucche. ' + CARINTHIA_LAW_IT,
      startLabel: 'Parcheggio della Sommereggerhütte (Wanderstartplatz Sommereggerhütte), Tschiernock Panoramastraße sopra Seeboden',
      alt: 'Un pendio alpino erboso con qualche larice in primo piano e, molto più in basso, un’ampia valle verde con paesi e campi, montagne boscose oltre e nuvole bianche su cime lontane in un cielo estivo azzurro',
      credit: 'La vista dal Tschiernock sul Lurnfeld, scendendo dalla cresta',
      start: 'Parti dal parcheggio della Sommereggerhütte, a circa 1.690 m alla fine della Tschiernock Panoramastraße (una strada a pedaggio) sopra Seeboden, dove l’ente turistico fa partire il percorso.',
      sequence: 'Dal parcheggio prendi lo Jagasteig e il sentiero 12 verso est e poi verso sud, su tra i larici e sulla Sommeregger Alm fino alla cresta. Sotto la cima sud, vai fino alla croce sul Tschierwegernock, con la vista dritta sul Millstätter See, e torna per la stessa via. Poi segui il sentiero di cresta verso nord oltre l’Hochpalfennock, il punto più alto a circa 2.105 m con la sua croce di vetta, e avanti fino al Tschiernock. Dal Tschiernock scendi verso ovest e verso sud sui pascoli alpini. Dove un sentiero si stacca a destra verso la Hansbauerhütte, a pochi metri, scendi a sinistra fino alla Sommereggerhütte e al parcheggio.',
      switches: 'Jagasteig e sentiero 12 su fino alla cresta; fino alla croce sulla cima sud e ritorno; verso nord lungo la cresta oltre l’Hochpalfennock fino al Tschiernock; giù sui pascoli; a sinistra al bivio per la Hansbauerhütte, giù fino alla Sommereggerhütte.',
      hazards: [
        'Circa 8,6 km del percorso, dal primo all’ultimo chilometro, sono su sentieri di montagna classificati T2 su OpenStreetMap: stretti, sassosi e con radici in alcuni punti, con brevi tratti ripidi sulla cresta. Solo per escursionisti e cani dal passo sicuro; torna indietro con nebbia, pioggia o temporale sulla cresta aperta',
        'D’estate le mucche pascolano sulla Sommeregger Alm: tieni il cane al guinzaglio corto vicino alle mandrie e aggirale con calma',
        'La cresta a circa 2.000–2.100 m è aperta, senza ombra e con pochi ripari: porta acqua per il cane e vestiti caldi, e tieni d’occhio il tempo',
        'La Tschiernock Panoramastraße per la partenza è a pedaggio; la Sommereggerhütte è aperta da metà maggio a ottobre',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Seeboden batch 2 (Tourismusverband Seeboden am Millstätter See on Outdooractive)',
  at: '2026-12-04T23:30:00.000Z',
  source: {
    portal: 'Tourismusverband Seeboden am Millstätter See on Outdooractive',
    publisher: 'Tourismusverband Seeboden am Millstätter See (on Outdooractive)',
    operator: 'Tourismusverband Seeboden am Millstätter See',
    authority: 'Tourismusverband Seeboden am Millstätter See',
    tag: 'tourist board',
    name: 'Tourismusverband Seeboden',
    header: () => 'Tourismusverband Seeboden am Millstätter See on Outdooractive, screen of 4 December 2026; Austrian dog standard of 27 October 2026; ending at the start, not the hut a few metres further (owner, 4 December 2026)',
    pageLabel: w => `Tourismusverband Seeboden on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
    guideLabel: w => `Tourismusverband Seeboden, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `Tourismusverband Seeboden on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with the Tschiernock high round above Seeboden, ending at its start (owner, 4 Dec 2026).',
  walks,
};

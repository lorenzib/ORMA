// Valle Sabbia batch 1, screened 3 December 2026 from queue row 96 (pool discovery, queued by the
// owner on 3 December): the Outdooractive tours of Turismo Valle Sabbia e Lago d’Idro, the tourist
// office of the Comunità Montana di Valle Sabbia (vallesabbia.info names the Comunità Montana as its
// data controller). 25 tours, 1 out of scope (AVS variant), 11 over the size limits (9 published or
// doubled, 2 one-way AVS stages the page tags as loops), 13 drawn, 1 clean on its own and 2 under
// the walkedTwice rule; Vaiale–Passo della Croce holds for 3.8 km on a tertiary road, Vaiale–Passo
// della Berga is a photo-only hold. One walk built: the lakeside path from Idro to the Rocca d’Anfo,
// published one way with no return, walked there and back on the same path (owner, 12 Nov 2026).
// Shown all year, not the board's April–October (owner, 3 Dec 2026): no season months in the spec,
// so its season entry is the snow estimate from its high point (under 800 m: good in winter).
// Funnel, holds and sources: side-session notes screen-valle-sabbia.md.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const VS = {
  name: 'Turismo Valle Sabbia e Lago d’Idro',
  publisher: 'Turismo Valle Sabbia e Lago d’Idro (the tourist office of the Comunità Montana di Valle Sabbia, on Outdooractive)',
  operator: 'Turismo Valle Sabbia e Lago d’Idro',
  authority: 'Comunità Montana di Valle Sabbia (Turismo Valle Sabbia e Lago d’Idro)',
  portal: 'Turismo Valle Sabbia e Lago d’Idro on Outdooractive',
  tag: 'tourist board',
};
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const RL_SOURCE = 'Regione Lombardia geoportal (Rete Natura 2000, regional and national parks, nature reserves, PLIS): no protected area on the line';

const walks = [
  {
    id: 'valle-sabbia-idro-anfo-lakeside-path',
    oa: 811511510,
    source: VS,
    name: 'The lakeside path from Idro to the Rocca d’Anfo',
    slug: 'lago-d-idro-lakeside-path-idro-to-rocca-d-anfo',
    gloss: 'a flat walk on the gravel lakeside path along the west shore of Lago d’Idro, from the picnic area at Pieve di Idro past the hamlet of Tre Capitelli and along the promenade of Anfo to the park below the Rocca d’Anfo fortress, and back the same way',
    pageName: 'Ciclopedonale Idro-Anfo',
    loop: false,
    quote: 'Distanza 5,6 km · Durata 1:30 h · Salita 34 m · Discesa 7 m · Difficoltà T1 · “Percorso ciclopedonale panoramico lungo la sponda occidentale del Lago d’Idro, che collega la Rocca d’Anfo a Pieve di Idro”',
    area: 'Pieve di Idro – Tre Capitelli – Anfo – Rocca d’Anfo, Lago d’Idro',
    km1: 5.6,
    distance: 11.1,
    elevation: 41,
    hours: '3',
    comment: 'Communes: Idro and Anfo (Comunità Montana di Valle Sabbia); neither publishes a dog rule online that we could read (both commune websites block automated reads of their regulations page), so the national rule applies. No Natura 2000 site, park, reserve or PLIS on the line (Regione Lombardia geoportal). Published one way (5.6 km, 34 m up, 7 m down, 1:30 h) with no return given, so walked there and back on the same path (owner, 12 Nov 2026): 11.2 km with 41 m of climb, time measured by ORMA (EU-DEM 25 m, DIN 33466). Roads: no tertiary or bigger road; 60 m of service lane and the Corso Eolo promenade (footway) in Anfo; the rest is the lakeside path, farm track and the gravel cycle path to the Rocca park. No T2 (OSM: T1 hiking where tagged). High point 391 m. The board recommends April to October; ORMA shows this flat lakeside path all year (owner, 3 Dec 2026), with the usual low-walk snow estimate.',
    routeText: 'Official 5.6 km one way from the picnic area at Pieve di Idro along the west shore of Lago d’Idro to the picnic area in the park of the Rocca d’Anfo, as Turismo Valle Sabbia e Lago d’Idro publishes it on Outdooractive (34 m up, 7 m down, 1:30 h, T1); ORMA walks it there and back on the same path, 11.1 km with 41 m of climb, on the board’s own line.',
    startLabel: 'The picnic area by the lake at Pieve di Idro, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the picnic area by the lake at Pieve di Idro, on the west shore of Lago d’Idro, the board’s start.',
      sequence: 'Follow the lakeside cycle and foot path north along the west shore, on a gravel and dirt surface between the trees and the water, past the hamlet of Tre Capitelli. Farm tracks bring you into Anfo by the Imbarcadero restaurant; carry on along the lakeside promenade, Corso Eolo, past the little beach and the old harbour. The gravel cycle path then runs on along the shore to the picnic area in the park below the Rocca d’Anfo, the Napoleonic fortress above the lake: this is the turning point. Come back the same way to Pieve di Idro.',
      switches: 'The lakeside path north from Pieve di Idro; past Tre Capitelli; farm tracks into Anfo by the Imbarcadero; the Corso Eolo promenade past the beach and the old harbour; the gravel cycle path to the picnic area of the Rocca d’Anfo park, the turning point; back the same way.',
    },
    routeNumbers: 'The Idro–Anfo cycle and foot path (ciclopedonale) along the west shore of Lago d’Idro, from the picnic area at Pieve di Idro to the picnic area in the park of the Rocca d’Anfo, as Turismo Valle Sabbia e Lago d’Idro describes it, then back the same way.',
    shapeNote: 'Turismo Valle Sabbia e Lago d’Idro publishes this walk one way, from Pieve di Idro to the Rocca d’Anfo (5.6 km, 34 m up, 7 m down, 1:30 h), with no return. ORMA walks it there and back on the same path: 11.1 km with 41 m of climb. The time, about 3 h, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 5.6 km, 34 m up and 7 m down, 1:30 h, T1, between 367 m and 397 m (Turismo Valle Sabbia e Lago d’Idro, Outdooractive 811511510). There and back on the same path: 11.1 km with 41 m of climb; about 3 h measured by ORMA (EU-DEM 25 m, DIN 33466), since the board times the walk one way only.',
    photo: {
      ...MLY,
      key: '1129819479506879',
      local: 'idro-anfo-lakeside-path.jpg',
      src: 'valle-sabbia-1/img/idro-anfo-lakeside-path.jpg',
      creator: 'zontad',
      date: '11 October 2026',
      distance: 7,
      credit: 'The gravel lakeside path on the west shore of Lago d’Idro, between Idro and Anfo',
      alt: 'A gravel path runs between a tall green hedge with a green iron gate and a grassy shore, beside a calm lake with reeds, under a wooded rocky mountain and a blue sky with streaks of white cloud',
    },
    shade: 11,
    heat: 'high',
    hazards: [
      'The whole path is shared with cyclists and runners: keep your dog close and on the lake side when bikes pass',
      'Little shade along the shore: in summer go early or late, and carry water for your dog',
      'In Anfo the path runs along the promenade past cafés, a beach and boat moorings: keep your dog on the lead there',
    ],
    terrainType: 'A flat gravel and dirt lakeside path, farm tracks and a short lakeside promenade',
    shadeDesc: 'Mostly open along the shore, with a few trees and hedges between Idro and Anfo.',
    terrainDesc: 'Lago d’Idro is the highest of the Lombard pre-Alpine lakes, at about 370 m, in the Valle Sabbia between Brescia and the Trentino. The path follows its west shore almost level, on a natural surface, with views across the water to the villages on the far shore and the mountains around. At the north end it reaches the park below the Rocca d’Anfo, a huge 19th-century fortress built into the mountainside above the lake.',
    waterDesc: 'OSM maps drinking water in Anfo at about km 3.9 and km 4.5 out (and the same points on the way back), with toilets near the first. None between Idro and Anfo: carry water for your dog.',
    dogNotes: 'Keep your dog close on the shared path and on the lead through Anfo. The beaches along the way can be busy in summer: stay on the path.',
    tips: 'Park at Pieve di Idro: 11.1 km there and back with 41 m of climb, about 3 h by ORMA’s estimate. For a shorter walk, turn round in Anfo (about 4.5 km out). The path up to the Rocca d’Anfo fortress starts from the park at the turning point, as an extra.',
    desc: 'A flat walk on the lakeside path along the west shore of Lago d’Idro, from Pieve di Idro through Anfo to the park below the Rocca d’Anfo fortress, and back the same way: about 11.1 km, 3 h.',
    sources: [
      'Comuni di Idro and Anfo: no dog rule of their own found online, so the national rule applies',
      RL_SOURCE,
    ],
    links: [],
    line: { km: 11.2, ascent: 41, time: '3:00' },
    itName: 'La ciclopedonale del Lago d’Idro da Idro alla Rocca d’Anfo',
    it: {
      gloss: 'una camminata in piano sulla ciclopedonale sterrata lungo la sponda occidentale del Lago d’Idro, dall’area picnic di Pieve di Idro oltre la frazione di Tre Capitelli e lungo il lungolago di Anfo fino al parco sotto la fortezza della Rocca d’Anfo, e ritorno per la stessa via',
      desc: 'Una camminata in piano sulla ciclopedonale lungo la sponda occidentale del Lago d’Idro, da Pieve di Idro attraverso Anfo fino al parco sotto la fortezza della Rocca d’Anfo, e ritorno per la stessa via: circa 11,1 km, 3 h.',
      tips: 'Parcheggia a Pieve di Idro: 11,1 km andata e ritorno con 41 m di dislivello, circa 3 h secondo la stima di ORMA. Per una camminata più corta, torna indietro ad Anfo (circa 4,5 km all’andata). Il sentiero che sale alla fortezza della Rocca d’Anfo parte dal parco al punto di ritorno, come aggiunta.',
      terrainType: 'Una ciclopedonale in piano sterrata e in terra battuta, strade agricole e un breve lungolago',
      shadeDesc: 'Per lo più scoperto lungo la riva, con qualche albero e siepe tra Idro e Anfo.',
      terrainDesc: 'Il Lago d’Idro è il più alto dei laghi prealpini lombardi, a circa 370 m, in Valle Sabbia tra Brescia e il Trentino. Il percorso segue la sua sponda occidentale quasi in piano, su fondo naturale, con vista sull’acqua verso i paesi della sponda opposta e le montagne intorno. All’estremità nord raggiunge il parco sotto la Rocca d’Anfo, una grande fortezza ottocentesca costruita nel fianco della montagna sopra il lago.',
      waterDesc: 'OSM segna acqua potabile ad Anfo verso il km 3,9 e il km 4,5 all’andata (e negli stessi punti al ritorno), con bagni vicino al primo. Tra Idro e Anfo niente: porta acqua per il cane.',
      dogNotes: 'Tieni il cane vicino sulla ciclopedonale e al guinzaglio attraverso Anfo. D’estate le spiagge lungo il percorso possono essere affollate: resta sul sentiero.',
      startLabel: 'L’area picnic sul lago a Pieve di Idro, la partenza ufficiale',
      alt: 'Un sentiero sterrato corre tra un’alta siepe verde con un cancello di ferro verde e una riva erbosa, accanto a un lago calmo con canne, sotto una montagna rocciosa e boscosa e un cielo azzurro con strisce di nuvole bianche',
      credit: 'La ciclopedonale sterrata sulla sponda occidentale del Lago d’Idro, tra Idro e Anfo',
      start: 'Parti dall’area picnic sul lago a Pieve di Idro, sulla sponda occidentale del Lago d’Idro, la partenza indicata dal portale.',
      sequence: 'Segui verso nord la ciclopedonale lungo la sponda occidentale, su fondo sterrato e in terra battuta tra gli alberi e l’acqua, oltre la frazione di Tre Capitelli. Strade agricole ti portano ad Anfo presso il ristorante Imbarcadero; prosegui sul lungolago, Corso Eolo, oltre la piccola spiaggia e il porto vecchio. La ciclabile sterrata continua poi lungo la riva fino all’area picnic nel parco sotto la Rocca d’Anfo, la fortezza napoleonica sopra il lago: qui è il punto di ritorno. Torna per la stessa via a Pieve di Idro.',
      switches: 'La ciclopedonale verso nord da Pieve di Idro; oltre Tre Capitelli; strade agricole fino ad Anfo presso l’Imbarcadero; il lungolago Corso Eolo oltre la spiaggia e il porto vecchio; la ciclabile sterrata fino all’area picnic del parco della Rocca d’Anfo, il punto di ritorno; ritorno per la stessa via.',
      hazards: [
        'Tutto il percorso è condiviso con ciclisti e podisti: tieni il cane vicino e dal lato del lago quando passano le bici',
        'Poca ombra lungo la riva: d’estate parti presto o tardi e porta acqua per il cane',
        'Ad Anfo il percorso segue il lungolago oltre bar, una spiaggia e gli ormeggi delle barche: lì tieni il cane al guinzaglio',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Valle Sabbia batch 1 (Turismo Valle Sabbia e Lago d’Idro)',
  at: '2026-12-03T16:00:00.000Z',
  source: { ...VS, header: () => 'Valle Sabbia batch 1, a walk from Turismo Valle Sabbia e Lago d’Idro on Outdooractive' },
  countNote: 'with the first Valle Sabbia walk: the lakeside path from Idro to the Rocca d’Anfo on Lago d’Idro.',
  walks,
};

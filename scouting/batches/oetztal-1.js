// Ötztal batch 1 (Ötztal Tourismus on Outdooractive, queue row 14, owner "Yes, queue Ötztal", 8 December
// 2026): three walks from Sölden and Obergurgl, all published one way and built there and back on the same
// path. The winter walk up the prepared forest road to the Stallwiesalm, a path the board lists for
// November to April; the summer walk from Obergurgl through the 400-year-old stone-pine forest to the
// Schönwieshütte; and the summer walk from Sölden up the forest road and the old alpine path to the Kleblealm.
// Screen of queue row 14 on 8 December 2026 (222 Ötztal tours, funnel and holds in the shared notes,
// screen-oetztal/).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies: the commune's own rule first, then the Tyrol default; North Tyrol caps 810 m / 15.5 km after
// doubling.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `oetztal-1/img/${file}` });
const BYSA3 = { licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BYSA4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const CC0 = { licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const BOARD_MONTHS = (months, name, oaId) => ({ months, source: { label: `Ötztal Tourismus, ${name} (Outdooractive, recommended season)`, url: `https://www.outdooractive.com/de/r/${oaId}`, accessedAt: '2026-12-08' } });

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];
const SOELDEN_RULE = 'Gemeinde Sölden (with Obergurgl and Vent): no commune lead order on oesterreich.gv.at (“Leben in der Gemeinde Sölden”, read 1 December 2026), so the Tyrol default applies';
const SOELDEN_NOTE = 'Sölden, which Obergurgl belongs to, has no commune lead order on oesterreich.gv.at, so the Tyrol default applies';
const SOELDEN_NOTE_IT = 'Sölden, a cui appartiene Obergurgl, non ha un obbligo comunale di guinzaglio su oesterreich.gv.at, quindi vale la regola generale del Tirolo';

const OETZTAL = {
  portal: 'Ötztal Tourismus on Outdooractive',
  publisher: 'Ötztal Tourismus (on Outdooractive)',
  operator: 'Ötztal Tourismus',
  authority: 'Ötztal Tourismus',
  name: 'Ötztal',
  pageLabel: w => `Ötztal Tourismus on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Ötztal, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Ötztal on Outdooractive, ${w.pageName}`,
};

const GRANBICHL = 'The first 0.8 km, each way, is on the Granbichlstraße lane in Sölden: keep your dog on a short lead for cars';
const GRANBICHL_IT = 'I primi 0,8 km, all’andata e al ritorno, sono sulla Granbichlstraße a Sölden: tieni il cane al guinzaglio corto per le auto';

const walks = [
  {
    id: 'oetztal-stallwiesalm-winter',
    oaId: '23693614',
    name: 'Up the winter forest road from Sölden to the Stallwiesalm',
    slug: 'stallwiesalm-winter-walk-soelden',
    gloss: 'from the Freizeit Arena in Sölden along the Granbichlstraße to the car park below the barrier, up the wide prepared forest road through the pine forest to the Stallwiesalm on the quiet, sunny side of Sölden, and back the same way',
    pageName: 'Winter hiking trail to Stallwiesalm 100 (not operated in winter)',
    quote: 'Media · Distanza 4,8 km · Durata 2:00 h · Salita 550 m · Discesa 9 m · Punto più alto 1.873 m · Punto più basso 1.348 m · Periodo consigliato gen–apr, nov–dic · “Il sentiero ti conduce lungo una larga strada forestale preparata direttamente fino alla Stallwiesalm.”',
    loop: false,
    // The board lists this winter walk for January to April and November to
    // December and prepares the forest road: its months, not a snow estimate.
    season: BOARD_MONTHS([1, 2, 3, 4, 11, 12], 'Winter hiking trail to Stallwiesalm 100', '23693614'),
    area: 'Sölden – Granbichl – Stallwiesalm (Ötztal)',
    km1: 4.8,
    distance: 9.6,
    elevation: 559,
    hours: '4',
    comment: 'One way on the board’s page (4.8 km, 550 m up and 9 m down, 2:00 h, Media; “la discesa avviene sullo stesso percorso della salita”): built there and back on the same path (owner rule of 12 November 2026): 9.6 km, 559 m up and down (513 m on the line by EU-DEM, 1,349–1,866 m), about 3 h 55 measured by ORMA (DIN 33466, EU-DEM 25 m). The board’s own line is already drawn there and back (9.36 km on 35 OSM ways, guide 100% / line 100%, 97% walked twice). Commune: Sölden (no commune lead order on oesterreich.gv.at; Tyrol default). Protected areas: the forest road climbs into the Naturpark Ötztal and the Ruhegebiet Stubaier Alpen (OSM); RIS has no Tyrolean protected-area dog rule. Roads: no tertiary or bigger road; the Granbichlstraße residential lane 0.8 km each way (1.6 km, 17%); the rest is the service forest road (Almwanderweg, fine gravel on OSM; the board counts 2.4 km of it as asphalt, 49.8% of the walk, under half), with about 0.5 km of the steeper unmaintained shortcuts on path 699 (mountain_hiking, T2) that the board allows “in caso di buona neve”: caution line, and the forest road is the walk. No ski run, sled run or cross-country track on the line (OSM piste tags within 20 m: none). Winter walk: the board lists it for January to April and November to December, its winter page, and the forest road is prepared; the alm is not run in winter. Photo: the Stallwiesalm, Commons, 8 June 2024, 5 m from the line at the turning point. Owner check: the shortcuts.',
    startLabel: 'The Freizeit Arena in Sölden',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Freizeit Arena in Sölden, where Ötztal Tourismus starts the walk; the car park below the barrier at Granbichl is the shorter start.',
      sequence: 'Follow the Granbichlstraße up to the hamlet of Granbichl and on to the car park below the barrier. The first two bends are a little steeper, then the wide forest road, prepared in winter, climbs more gently through the pine forest to the turn-off for the Stallwiesalm, on the quiet, sunny side of Sölden. Come back down the same forest road.',
      switches: 'Up the Granbichlstraße to Granbichl; the car park below the barrier; the prepared forest road through the pine forest; the turn-off to the Stallwiesalm; back down the same way.',
    },
    routeNumbers: 'From the Freizeit Arena in Sölden, up the Granbichlstraße to the car park below the barrier, then the wide prepared forest road to the Stallwiesalm, and back down the same way, as Ötztal Tourismus describes it.',
    shapeNote: 'Ötztal Tourismus publishes this walk one way, up from Sölden to the Stallwiesalm (4.8 km, 550 m up, 2:00 h), and comes down the same way. ORMA counts the walk there and back: 9.6 km with 559 m up and 559 m down (the published up and down added). The time, about 3 h 55, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 4.8 km, 550 m up and 9 m down, 2:00 h, Media, between 1,348 m and 1,873 m (Ötztal Tourismus on Outdooractive). There and back on the same path: 9.6 km, 559 m up and down; about 3 h 55 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Stallwiesalm-Sölden.jpg',
      ...img('oetztal-stallwiesalm.jpg'),
      creator: 'Lutzto',
      ...CC0,
      date: '8 June 2024',
      distance: 5,
      credit: 'The Stallwiesalm above Sölden, the turning point',
      alt: 'Wooden alm huts with a sun terrace and a swing on a green meadow behind a split-rail fence, beside a gravel forest road, with snow-streaked mountains across the valley under grey clouds',
    },
    shade: 70,
    heat: 'low',
    hazards: [
      GRANBICHL,
      'The board prepares the forest road in winter, but it can still be icy or slippery: check your dog’s paws for snow and ice, and stay on the forest road; the steeper shortcuts on path 699 are not maintained and are only for good snow',
      'The Stallwiesalm is not run in winter: bring water and food for the whole walk',
      'Cattle graze round the Stallwiesalm in summer: keep your dog on a short lead and give the herd room',
    ],
    terrainType: 'Village lane and a wide forest road',
    shadeDesc: 'Mostly shaded: the forest road climbs through pine and larch forest; the meadows of the Stallwiesalm are open and catch the afternoon sun.',
    terrainDesc: 'A steady winter walk on the quiet side of Sölden, away from the ski slopes: up a wide forest road, prepared in winter, through the pine forest to the Stallwiesalm, one of the most traditional alms in the Ötztal, on its sunny meadow above the valley.',
    waterDesc: 'The Stallwiesalm is not run in winter, and there is no fountain on the way. Bring water and a bowl.',
    dogNotes: SOELDEN_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the Freizeit Arena in Sölden: about 9.6 km there and back with 559 m of climb, about 3 h 55 by ORMA’s estimate. Ask Ötztal Tourismus about the path before you go (+43 57 200 200). The board lists it from November to April.',
    desc: 'A winter walk from Sölden up the prepared forest road through the pine forest to the Stallwiesalm on the quiet, sunny side of the valley, and back the same way. 9.6 km there and back, about 3 h 55.',
    sources: [SOELDEN_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 9.6, ascent: 559, time: '3:55' },
    source: OETZTAL,
    itName: 'Sulla strada forestale invernale da Sölden alla Stallwiesalm',
    it: {
      gloss: 'dalla Freizeit Arena di Sölden lungo la Granbichlstraße fino al parcheggio sotto la sbarra, su per l’ampia strada forestale preparata attraverso la pineta fino alla Stallwiesalm, sul lato tranquillo e soleggiato di Sölden, e ritorno per la stessa via',
      desc: 'Una passeggiata invernale da Sölden su per la strada forestale preparata, attraverso la pineta fino alla Stallwiesalm sul lato tranquillo e soleggiato della valle, e ritorno per la stessa via. 9,6 km andata e ritorno, circa 3 h 55.',
      tips: 'Parti dalla Freizeit Arena di Sölden: circa 9,6 km andata e ritorno con 559 m di dislivello, circa 3 h 55 secondo la stima di ORMA. Prima di partire chiedi a Ötztal Tourismus lo stato del sentiero (+43 57 200 200). L’ente turistico lo indica da novembre ad aprile.',
      terrainType: 'Stradina di paese e un’ampia strada forestale',
      shadeDesc: 'Quasi tutto all’ombra: la strada forestale sale tra pini e larici; i prati della Stallwiesalm sono aperti e prendono il sole del pomeriggio.',
      terrainDesc: 'Una passeggiata invernale regolare sul lato tranquillo di Sölden, lontano dalle piste: su un’ampia strada forestale, preparata d’inverno, attraverso la pineta fino alla Stallwiesalm, una delle baite più autentiche dell’Ötztal, sul suo prato soleggiato sopra la valle.',
      waterDesc: 'D’inverno la Stallwiesalm non è gestita e lungo la via non ci sono fontane. Porta acqua e una ciotola.',
      dogNotes: SOELDEN_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'La Freizeit Arena di Sölden',
      alt: 'Prati e baite di legno con una terrazza al sole e un’altalena dietro uno steccato, accanto a una strada forestale sterrata, con montagne striate di neve oltre la valle sotto nuvole grigie',
      credit: 'La Stallwiesalm sopra Sölden, il punto di ritorno',
      start: 'Parti dalla Freizeit Arena di Sölden, dove Ötztal Tourismus fa partire l’escursione; il parcheggio sotto la sbarra a Granbichl è la partenza più corta.',
      sequence: 'Segui la Granbichlstraße fino alla frazione di Granbichl e al parcheggio sotto la sbarra. Le prime due curve sono un po’ più ripide, poi l’ampia strada forestale, preparata d’inverno, sale più dolce attraverso la pineta fino al bivio per la Stallwiesalm, sul lato tranquillo e soleggiato di Sölden. Torna giù per la stessa strada forestale.',
      switches: 'Su per la Granbichlstraße fino a Granbichl; il parcheggio sotto la sbarra; la strada forestale preparata attraverso la pineta; il bivio per la Stallwiesalm; ritorno per la stessa via.',
      hazards: [
        GRANBICHL_IT,
        'D’inverno l’ente turistico prepara la strada forestale, ma può comunque essere ghiacciata o scivolosa: controlla neve e ghiaccio sulle zampe del cane e resta sulla strada forestale; le scorciatoie più ripide sul sentiero 699 non sono manutenute e sono solo per la neve buona',
        'D’inverno la Stallwiesalm non è gestita: porta acqua e cibo per tutto il percorso',
        'D’estate le mucche pascolano intorno alla Stallwiesalm: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
      ],
    },
  },
  {
    id: 'oetztal-schoenwieshuette-obergurgl',
    oaId: '6842731',
    name: 'From Obergurgl through the stone-pine forest to the Schönwieshütte',
    slug: 'schoenwieshuette-obergurgl',
    gloss: 'from the centre of Obergurgl south to the stone-pine forest and the wayside cross and bench facing the Nasenwand, up through the 400-year-old stone pines, along the west slope of the Hohe Mut into the Rotmoos valley and over the bridge to the Schönwieshütte, and back the same way',
    pageName: 'Schönwieshütte - Obergurgl',
    quote: 'T2 · Media · Distanza 4 km · Durata 1:35 h · Salita 373 m · Discesa 14 m · Punto più alto 2.270 m · Punto più basso 1.892 m · Periodo consigliato giu–set · “in salita pittoresca attraverso il bosco di pini cembro di 400 anni”',
    loop: false,
    season: BOARD_MONTHS([6, 7, 8, 9], 'Schönwieshütte - Obergurgl', '6842731'),
    area: 'Obergurgl – Zirbenwald – Schönwieshütte (Ötztal)',
    km1: 4,
    distance: 7.9,
    elevation: 387,
    hours: '3',
    comment: 'One way on the board’s page (4 km, 373 m up and 14 m down, 1:35 h, T2, Media), with no return given: built there and back on the same path (owner rule of 12 November 2026): 7.9 km (3.97 km drawn each way), 387 m up and down (368 m up and 20 m down on the line by EU-DEM, 1,891–2,258 m), about 3 h 05 measured by ORMA (DIN 33466, EU-DEM 25 m). Built on the board’s own line: 3.97 km on 26 OSM ways, guide 100% / line 100%. Commune: Sölden (Obergurgl; no commune lead order on oesterreich.gv.at; Tyrol default). Protected areas: the hut end is in the Naturpark Ötztal (OSM); RIS has no Tyrolean protected-area dog rule. Roads: a 20 m crossing of the L15 at the south end of Obergurgl; 370 m of residential lanes (Ramolweg, Piccardweg, 9%); the rest is track (1.6 km) and path (2 km). OSM sac_scale: about 980 m mountain_hiking (T2) up the stone-pine forest and the west slope of the Hohe Mut; the board grades it T2: caution line. Top 2,270 m: summer walk (board June to September). The Schönwieshütte is run in summer. Photo: the Schönwieshütte, Commons, 31 July 2017, 8 m from the line at the turning point.',
    startLabel: 'The centre of Obergurgl',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the centre of Obergurgl, at the top of the Ötztal, where Ötztal Tourismus starts the walk; buses from Sölden and the Ötztal station stop in the village.',
      sequence: 'Walk south through the village and, at its end, take the footpath to the stone-pine forest (Zirbenwald). It leads to a little promontory with a wayside cross and a bench facing the Nasenwand. Turn left and climb through the 400-year-old stone pines to a small rise. Then follow the west slope of the Hohe Mut on a good gravel path, gently or moderately uphill, into the Rotmoos valley, and cross the bridge to the Schönwieshütte. From the hut, the board suggests a quarter of an hour over the meadows to the Schönwieskopf for the view down the Rotmoos valley. Come back the same way.',
      switches: 'South through Obergurgl; at the end of the village, the footpath to the stone-pine forest; the cross and bench facing the Nasenwand; left, up through the stone pines; along the west slope of the Hohe Mut; the bridge to the Schönwieshütte; back the same way.',
    },
    routeNumbers: 'From the centre of Obergurgl south to the stone-pine forest, up through the Zirbenwald and along the west slope of the Hohe Mut into the Rotmoos valley, over the bridge to the Schönwieshütte, and back the same way, as Ötztal Tourismus describes it.',
    shapeNote: 'Ötztal Tourismus publishes this walk one way, up from Obergurgl to the Schönwieshütte (4 km, 373 m up, 1:35 h), and gives no return. ORMA walks it there and back on the same path: 7.9 km with 387 m up and 387 m down (the published up and down added). The time, about 3 h 05, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 4 km, 373 m up and 14 m down, 1:35 h, T2, between 1,892 m and 2,270 m (Ötztal Tourismus on Outdooractive). There and back on the same path: 7.9 km, 387 m up and down; about 3 h 05 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Schönwieshütte.jpg',
      ...img('oetztal-schoenwieshuette.jpg'),
      creator: 'Tiia Monto',
      ...BYSA3,
      date: '31 July 2017',
      distance: 8,
      credit: 'The Schönwieshütte above Obergurgl, the turning point',
      alt: 'A modern mountain hut clad in wooden shingles, with a glass-fronted terrace and parasols, above a gravel path on an alpine meadow, with bare rocky peaks under a blue sky',
    },
    shade: 30,
    heat: 'low',
    hazards: [
      'About 1 km of the climb through the stone-pine forest and along the Hohe Mut is a mountain path (T2): sure-footedness needed, keep your dog close',
      'The walk crosses the main road (L15) at the south end of Obergurgl: keep your dog on a short lead there',
      'Cattle and sheep graze in the Rotmoos valley in summer: keep your dog on a short lead and give the herd room',
      'The walk goes up to 2,270 m: the weather turns fast up here, so check the forecast',
    ],
    terrainType: 'Village lanes, gravel path and a mountain path',
    shadeDesc: 'Partly shaded in the stone-pine forest above Obergurgl; open alpine slopes above it to the hut.',
    terrainDesc: 'A walk at the top of the Ötztal from Obergurgl, one of the highest villages in the Alps, through a stone-pine forest some 400 years old, past a wayside cross facing the Nasenwand, and along the slope of the Hohe Mut into the Rotmoos valley, with its stream and glacier views, to the Schönwieshütte.',
    waterDesc: 'The Zirben Alm and the Schönwieshütte serve food and drink in summer, and the stream in the Rotmoos valley is there for a drink. Bring water and a bowl.',
    dogNotes: SOELDEN_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start in the centre of Obergurgl: about 7.9 km there and back with 387 m of climb, about 3 h 05 by ORMA’s estimate. From the hut, a quarter of an hour over the meadows to the Schönwieskopf gives the view down the Rotmoos valley. The board lists it from June to September.',
    desc: 'A summer walk from Obergurgl through a 400-year-old stone-pine forest and along the slope of the Hohe Mut into the Rotmoos valley to the Schönwieshütte, and back the same way. 7.9 km there and back, about 3 h 05.',
    sources: [SOELDEN_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 7.9, ascent: 387, time: '3:05' },
    source: OETZTAL,
    itName: 'Da Obergurgl per il bosco di pini cembri alla Schönwieshütte',
    it: {
      gloss: 'dal centro di Obergurgl verso sud fino al bosco di pini cembri e alla croce con la panchina di fronte alla Nasenwand, su tra i cembri di 400 anni, lungo il versante ovest della Hohe Mut nella valle del Rotmoos e oltre il ponte fino alla Schönwieshütte, e ritorno per la stessa via',
      desc: 'Una passeggiata estiva da Obergurgl attraverso un bosco di pini cembri di 400 anni e lungo il versante della Hohe Mut nella valle del Rotmoos fino alla Schönwieshütte, e ritorno per la stessa via. 7,9 km andata e ritorno, circa 3 h 05.',
      tips: 'Parti dal centro di Obergurgl: circa 7,9 km andata e ritorno con 387 m di dislivello, circa 3 h 05 secondo la stima di ORMA. Dal rifugio, un quarto d’ora sui prati fino allo Schönwieskopf regala la vista sulla valle del Rotmoos. L’ente turistico lo indica da giugno a settembre.',
      terrainType: 'Stradine di paese, sentiero ghiaioso e un sentiero di montagna',
      shadeDesc: 'In parte all’ombra nel bosco di cembri sopra Obergurgl; più in alto, pendii alpini aperti fino al rifugio.',
      terrainDesc: 'Una passeggiata in cima all’Ötztal da Obergurgl, uno dei paesi più alti delle Alpi, attraverso un bosco di pini cembri di circa 400 anni, oltre una croce di fronte alla Nasenwand, e lungo il versante della Hohe Mut nella valle del Rotmoos, con il suo torrente e la vista sui ghiacciai, fino alla Schönwieshütte.',
      waterDesc: 'La Zirben Alm e la Schönwieshütte servono cibo e bevande d’estate, e il torrente nella valle del Rotmoos permette al cane di bere. Porta acqua e una ciotola.',
      dogNotes: SOELDEN_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Il centro di Obergurgl',
      alt: 'Un moderno rifugio rivestito di scandole di legno, con una terrazza vetrata e ombrelloni, sopra un sentiero di ghiaia su un prato alpino, con cime rocciose spoglie sotto un cielo azzurro',
      credit: 'La Schönwieshütte sopra Obergurgl, il punto di ritorno',
      start: 'Parti dal centro di Obergurgl, in cima all’Ötztal, dove Ötztal Tourismus fa partire l’escursione; gli autobus da Sölden e dalla stazione di Ötztal fermano in paese.',
      sequence: 'Attraversa il paese verso sud e, alla fine, prendi il sentiero pedonale fino al bosco di pini cembri (Zirbenwald). Porta a un piccolo promontorio con una croce e una panchina di fronte alla Nasenwand. Gira a sinistra e sali tra i cembri di 400 anni fino a una piccola altura. Poi segui il versante ovest della Hohe Mut su un buon sentiero ghiaioso, in leggera o media salita, nella valle del Rotmoos, e attraversa il ponte fino alla Schönwieshütte. Dal rifugio l’ente turistico consiglia un quarto d’ora sui prati fino allo Schönwieskopf per la vista sulla valle del Rotmoos. Torna per la stessa via.',
      switches: 'Verso sud attraverso Obergurgl; alla fine del paese, il sentiero fino al bosco di cembri; la croce con la panchina di fronte alla Nasenwand; a sinistra, su tra i cembri; lungo il versante ovest della Hohe Mut; il ponte fino alla Schönwieshütte; ritorno per la stessa via.',
      hazards: [
        'Circa 1 km della salita nel bosco di cembri e lungo la Hohe Mut è un sentiero di montagna (T2): serve passo sicuro, tieni il cane vicino',
        'Il percorso attraversa la strada principale (L15) all’estremità sud di Obergurgl: lì tieni il cane al guinzaglio corto',
        'D’estate mucche e pecore pascolano nella valle del Rotmoos: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
        'Il percorso sale fino a 2.270 m: quassù il tempo cambia in fretta, controlla le previsioni',
      ],
    },
  },
  {
    id: 'oetztal-kleblealm-soelden',
    oaId: '7200780',
    name: 'From Sölden up the old alpine path to the Kleblealm',
    slug: 'kleblealm-soelden',
    gloss: 'from the Freizeit Arena in Sölden on the lane to Granbichl, up the wide forest road and the old alpine path, crossing the new road several times, through open forest to the Kleblealm in the Windachtal, and back the same way',
    pageName: 'Kleble Alm',
    quote: 'Media · Distanza 5,1 km · Durata 2:00 h · Salita 638 m · Discesa 3 m · Punto più alto 2.015 m · Punto più basso 1.348 m · Periodo consigliato giu–set · “Sul vecchio sentiero alpino … si raggiunge la Kleblealm attraverso un bosco rado.”',
    loop: false,
    season: BOARD_MONTHS([6, 7, 8, 9], 'Kleble Alm', '7200780'),
    area: 'Sölden – Granbichl – Kleblealm (Ötztal)',
    km1: 5.1,
    distance: 10.2,
    elevation: 641,
    hours: '4.5',
    comment: 'One way on the board’s page (5.1 km, 638 m up and 3 m down, 2:00 h, Media), with no return given (a summer taxi runs from Sölden to the alm): built there and back on the same path (owner rule of 12 November 2026): 10.2 km (5.31 km drawn each way), 641 m up and down (616 m on the line by EU-DEM, 1,349–1,974 m), about 4 h 35 measured by ORMA (DIN 33466, EU-DEM 25 m); under the North Tyrol caps (810 m, 15.5 km). Built on the board’s own line: 5.31 km on 16 OSM ways, guide 100% / line 98%. Commune: Sölden (no commune lead order on oesterreich.gv.at; Tyrol default). Protected areas: the forest road climbs into the Naturpark Ötztal and the Ruhegebiet Stubaier Alpen (OSM); RIS has no Tyrolean protected-area dog rule. Roads: no tertiary or bigger road; the Granbichlstraße residential lane 0.84 km (16%); service forest road 2.8 km and track 1.6 km. OSM sac_scale: none mapped (T1); the board grades it Media. Overlaps the Stallwiesalm walk for 55% (the shared Granbichl approach and forest road; under 70%). Top 2,015 m: summer walk (board June to September). Photo: the chapel at the Kleblealm, Commons, 6 August 2015, 19 m from the line at the turning point.',
    startLabel: 'The Freizeit Arena in Sölden',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Freizeit Arena in Sölden, where Ötztal Tourismus starts the walk.',
      sequence: 'Walk up the asphalt lane to the hamlet of Granbichl, where the way becomes a wide forest road. Higher up, follow the old alpine path, which crosses the new road several times, through open forest into the Windachtal to the Kleblealm. Come back the same way.',
      switches: 'Up the lane to Granbichl; the wide forest road; the old alpine path across the new road several times; through open forest to the Kleblealm; back the same way.',
    },
    routeNumbers: 'From the Freizeit Arena in Sölden up the lane to Granbichl, the forest road, then the old alpine path through open forest to the Kleblealm, and back the same way, as Ötztal Tourismus describes it.',
    shapeNote: 'Ötztal Tourismus publishes this walk one way, up from Sölden to the Kleblealm (5.1 km, 638 m up, 2:00 h), and gives no return. ORMA walks it there and back on the same path: 10.2 km with 641 m up and 641 m down (the published up and down added). The time, about 4 h 35, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 5.1 km, 638 m up and 3 m down, 2:00 h, Media, between 1,348 m and 2,015 m (Ötztal Tourismus on Outdooractive). There and back on the same path: 10.2 km, 641 m up and down; about 4 h 35 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Kleble Alm 01.jpg',
      ...img('oetztal-kleblealm.jpg'),
      creator: 'Doronenko',
      ...BYSA4,
      date: '6 August 2015',
      distance: 19,
      credit: 'The chapel and the old alm house at the Kleblealm, the turning point',
      alt: 'A small white chapel with a wooden bell tower beside an old wooden alm house, on a green slope with a few stone pines under a blue sky with white clouds',
    },
    shade: 65,
    heat: 'low',
    hazards: [
      GRANBICHL,
      'The old alpine path crosses the forest road to the alm several times, and the alm’s summer taxi uses it: keep your dog close at every crossing',
      'Cattle graze round the Kleblealm in summer: keep your dog on a short lead and give the herd room',
      'A long, steady climb of about 640 m: take it slowly with your dog on warm days',
    ],
    terrainType: 'Village lane, forest road and an old alpine path',
    shadeDesc: 'Mostly shaded: the forest road and the old path climb through pine and larch forest; the alm meadows are open.',
    terrainDesc: 'A steady climb from Sölden up the forest road and the old alpine path through open larch and pine forest into the Windachtal, to the Kleblealm on its meadow above the valley, a starting point for many longer walks.',
    waterDesc: 'The Kleblealm serves food and drink in summer. Bring water and a bowl for the climb.',
    dogNotes: SOELDEN_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the Freizeit Arena in Sölden: about 10.2 km there and back with 641 m of climb, about 4 h 35 by ORMA’s estimate. In summer a taxi runs from Sölden to the alm. The board lists it from June to September.',
    desc: 'A summer climb from Sölden up the forest road and the old alpine path through open forest to the Kleblealm in the Windachtal, and back the same way. 10.2 km there and back, about 4 h 35.',
    sources: [SOELDEN_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 10.2, ascent: 641, time: '4:35' },
    source: OETZTAL,
    itName: 'Da Sölden per il vecchio sentiero alpino alla Kleblealm',
    it: {
      gloss: 'dalla Freizeit Arena di Sölden sulla stradina per Granbichl, su per l’ampia strada forestale e il vecchio sentiero alpino, che attraversa più volte la nuova strada, nel bosco rado fino alla Kleblealm nella Windachtal, e ritorno per la stessa via',
      desc: 'Una salita estiva da Sölden per la strada forestale e il vecchio sentiero alpino, nel bosco rado fino alla Kleblealm nella Windachtal, e ritorno per la stessa via. 10,2 km andata e ritorno, circa 4 h 35.',
      tips: 'Parti dalla Freizeit Arena di Sölden: circa 10,2 km andata e ritorno con 641 m di dislivello, circa 4 h 35 secondo la stima di ORMA. D’estate un taxi porta da Sölden alla malga. L’ente turistico lo indica da giugno a settembre.',
      terrainType: 'Stradina di paese, strada forestale e un vecchio sentiero alpino',
      shadeDesc: 'Quasi tutto all’ombra: la strada forestale e il vecchio sentiero salgono tra pini e larici; i prati della malga sono aperti.',
      terrainDesc: 'Una salita regolare da Sölden per la strada forestale e il vecchio sentiero alpino, nel bosco rado di larici e pini, nella Windachtal, fino alla Kleblealm sul suo prato sopra la valle, punto di partenza per molte escursioni più lunghe.',
      waterDesc: 'D’estate la Kleblealm serve cibo e bevande. Porta acqua e una ciotola per la salita.',
      dogNotes: SOELDEN_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'La Freizeit Arena di Sölden',
      alt: 'Una piccola cappella bianca con un campanile di legno accanto a una vecchia casa d’alpeggio di legno, su un pendio verde con qualche pino cembro sotto un cielo azzurro con nuvole bianche',
      credit: 'La cappella e la vecchia casa d’alpeggio alla Kleblealm, il punto di ritorno',
      start: 'Parti dalla Freizeit Arena di Sölden, dove Ötztal Tourismus fa partire l’escursione.',
      sequence: 'Sali sulla stradina asfaltata fino alla frazione di Granbichl, dove il percorso diventa un’ampia strada forestale. Più in alto segui il vecchio sentiero alpino, che attraversa più volte la nuova strada, nel bosco rado della Windachtal fino alla Kleblealm. Torna per la stessa via.',
      switches: 'Su per la stradina fino a Granbichl; l’ampia strada forestale; il vecchio sentiero alpino, attraverso la nuova strada più volte; nel bosco rado fino alla Kleblealm; ritorno per la stessa via.',
      hazards: [
        GRANBICHL_IT,
        'Il vecchio sentiero alpino attraversa più volte la strada forestale per la malga, usata d’estate dal taxi: a ogni attraversamento tieni il cane vicino',
        'D’estate le mucche pascolano intorno alla Kleblealm: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
        'Una salita lunga e regolare di circa 640 m: nei giorni caldi vai piano con il cane',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Ötztal batch 1 (Ötztal Tourismus on Outdooractive)',
  at: '2026-12-08T18:00:00.000Z',
  source: {
    ...OETZTAL,
    tag: 'tourist board',
    header: () => 'Ötztal Tourismus on Outdooractive, screen of queue row 14 on 8 December 2026; Austrian dog standard of 27 October 2026',
  },
  countNote: 'with three walks from Sölden and Obergurgl in the Ötztal (the winter forest road to the Stallwiesalm, the stone-pine forest to the Schönwieshütte, and the old alpine path to the Kleblealm).',
  walks,
};

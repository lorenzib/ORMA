// Ötztal batch 2 (Ötztal Tourismus on Outdooractive, queue row 14, owner "Yes, queue Ötztal", 8 December
// 2026): two summer mountain walks above Oetz, off the Kühtai road. The steep path from the Issbrücke car
// park past the old Obere Issalm to the summit cross of the Zwölferköpfl (published one way, built there and
// back on the same path); and the Sattele round from the car park above Ochsengarten along the
// Kaiser-Franz-Josef-Weg to Marlstein, up to the Grünwasl cross and across the Feldringer Böden to the
// Feldringalm (a loop).
// Screen of queue row 14 on 8 December 2026, second round on 10 December 2026 (funnel and holds in the
// shared notes, screen-oetztal/NOTES.md). Held this round: Sautner Forchet treasure hunt 804275775 (year-round
// forest loop at Sautens, photo only: only 360° street panoramas near the start), Fiegl 7211594 (65% on the
// live Kleblealm walk), Brunnenkogelhaus 802081299 (starts at the Brunnenbergalm, away from any road or car park).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies: the commune's own rule first, then the Tyrol default; North Tyrol caps 810 m / 15.5 km after
// doubling.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `oetztal-2/img/${file}` });
const CC0 = { licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BOARD_MONTHS = (months, name, oaId) => ({ months, source: { label: `Ötztal Tourismus, ${name} (Outdooractive, recommended season)`, url: `https://www.outdooractive.com/de/r/${oaId}`, accessedAt: '2026-12-10' } });

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];
const SILZ_HAIMING_RULE = 'Gemeinden Silz and Haiming: no commune lead order on oesterreich.gv.at (Silz has no page in the Tyrol list; “Leben in der Gemeinde Haiming” has no ordinance section, read 1 December 2026), so the Tyrol default applies';
const SILZ_HAIMING_NOTE = 'Silz and Haiming, the two communes the walk crosses, have no commune lead order on oesterreich.gv.at, so the Tyrol default applies';
const SILZ_HAIMING_NOTE_IT = 'Silz e Haiming, i due comuni che il percorso attraversa, non hanno un obbligo comunale di guinzaglio su oesterreich.gv.at, quindi vale la regola generale del Tirolo';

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

const walks = [
  {
    id: 'oetztal-zwoelferkoepfl-issbruecke',
    oaId: '19894752',
    name: 'From the Issbrücke up the steep path to the Zwölferköpfl',
    slug: 'zwoelferkoepfl-issbruecke',
    gloss: 'from the Issbrücke car park on the Kühtai road up the steep path through the forest, past the old Obere Issalm to the Zwölferköpfl junction at the tree line, right on the steep path to the summit cross of the Zwölferköpfl, and back the same way',
    pageName: 'Parkplatz Issbrücke -> Zwölferköpfl',
    quote: 'T2 · Media · Distanza 2,1 km · Durata 2:00 h · Salita 519 m · Discesa 1 m · Punto più alto 2.253 m · Punto più basso 1.731 m · “dalla cima si gode di una meravigliosa vista verso Kühtai e oltre la valle dell’Inn”',
    loop: false,
    season: BOARD_MONTHS([6, 7, 8, 9, 10], 'Parkplatz Issbrücke -> Zwölferköpfl', '19894752'),
    area: 'Kühtai road – Issbrücke – Obere Issalm – Zwölferköpfl (Ötztal, Oetz side)',
    km1: 2.1,
    distance: 4.3,
    elevation: 520,
    hours: '3',
    comment: 'One way on the board’s page (2.1 km, 519 m up and 1 m down, 2:00 h, T2, Media), with no return given: built there and back on the same path (owner rule of 12 November 2026): 4.2 km, 520 m up and down (the published up and down added), about 3 h 20 measured by ORMA (DIN 33466). The board’s own line is already drawn there and back (4.29 km on 7 OSM ways, guide 100% / line 100%, 98% walked twice). Communes: Silz, with the summit on the boundary with Haiming (Nominatim along the line); no commune lead order on oesterreich.gv.at for either; Tyrol default. Protected areas: none on OSM; RIS has no Tyrolean protected-area dog rule. Roads: none; 80 m of gravel service track at the car park, then 4.21 km of path, all mountain_hiking on OSM (T2), and the board grades it T2 with sure-footedness needed: caution line. Board season June to October; top 2,253 m: summer walk. The start is a car park and bus stop on the Kühtai road (L237), which is kept open all year for the Kühtai ski area. The Obere Issalm is not run. Photo: the Gaiskogel and Pockkogel over the larches, taken from the path, Commons, 13 October 2012, 5 m from the line.',
    startLabel: 'The Issbrücke car park and bus stop on the Kühtai road',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Issbrücke car park and bus stop on the Kühtai road (L237) above Oetz, where Ötztal Tourismus starts the walk.',
      sequence: 'Take the path that climbs steeply through the forest, past the old Obere Issalm, which is no longer run, to the junction for the Zwölferköpfl. Here you are already at the upper edge of the forest. Keep right, following the signs, on a steep path up to the summit cross of the Zwölferköpfl, with its view towards Kühtai and over the Inn valley. Come back down the same path.',
      switches: 'From the Issbrücke car park, up the steep forest path; past the Obere Issalm; the Zwölferköpfl junction at the tree line; right on the steep path to the summit cross; back down the same way.',
    },
    routeNumbers: 'From the Issbrücke car park on the Kühtai road, up the signed path through the forest past the Obere Issalm to the Zwölferköpfl junction, right to the summit cross, and back down the same way, as Ötztal Tourismus describes it.',
    shapeNote: 'Ötztal Tourismus publishes this walk one way, up from the Issbrücke to the Zwölferköpfl (2.1 km, 519 m up, 2:00 h), and gives no return. ORMA walks it there and back on the same path: 4.2 km with 520 m up and 520 m down (the published up and down added). The time, about 3 h 20, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 2.1 km, 519 m up and 1 m down, 2:00 h, T2, between 1,731 m and 2,253 m (Ötztal Tourismus on Outdooractive). There and back on the same path: 4.2 km, 520 m up and down; about 3 h 20 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Gaiskogel und Pockkogel.jpg',
      ...img('oetztal-zwoelferkoepfl.jpg'),
      creator: 'Hermann Hammer',
      ...CC0,
      date: '13 October 2012',
      distance: 5,
      credit: 'The Gaiskogel and Pockkogel over the autumn larches, from the path to the Zwölferköpfl',
      alt: 'Snow-dusted rocky peaks under a pale blue sky, seen past dark stone pines and golden autumn larches on a forested slope',
    },
    shade: 45,
    heat: 'low',
    hazards: [
      'The whole path is a steep mountain path (T2): sure-footedness needed, keep your dog close, above all on the way down',
      'The summit is exposed and the weather turns fast up here: check the forecast and turn back in good time',
      'Cattle or sheep may graze round the Issalm in summer: keep your dog on a short lead and give the herd room',
    ],
    terrainType: 'A steep mountain path',
    shadeDesc: 'Shaded in the forest below the Obere Issalm; open grass and dwarf shrubs above the tree line to the summit.',
    terrainDesc: 'A short, steep climb from the Kühtai road above Oetz: through the forest past the ruins of the old Obere Issalm to the tree line, then up a steep path to the summit cross of the Zwölferköpfl, with a wide view over Kühtai and the Inn valley.',
    waterDesc: 'There is no hut or fountain on the way: the Obere Issalm is not run. Bring water and a bowl.',
    dogNotes: SILZ_HAIMING_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the Issbrücke car park on the Kühtai road: about 4.2 km there and back with 520 m of climb, about 3 h 20 by ORMA’s estimate. The bus to Kühtai stops at the Issbrücke. The board lists it from June to October.',
    desc: 'A short, steep summer climb from the Kühtai road above Oetz, past the old Obere Issalm to the summit cross of the Zwölferköpfl and its view over Kühtai and the Inn valley, and back the same way. 4.2 km there and back, about 3 h 20.',
    sources: [SILZ_HAIMING_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 4.2, ascent: 520, time: '3:20' },
    source: OETZTAL,
    itName: 'Dall’Issbrücke per il sentiero ripido allo Zwölferköpfl',
    it: {
      gloss: 'dal parcheggio dell’Issbrücke sulla strada del Kühtai su per il sentiero ripido nel bosco, oltre la vecchia Obere Issalm fino al bivio per lo Zwölferköpfl al limite del bosco, a destra sul sentiero ripido fino alla croce di vetta dello Zwölferköpfl, e ritorno per la stessa via',
      desc: 'Una breve e ripida salita estiva dalla strada del Kühtai sopra Oetz, oltre la vecchia Obere Issalm fino alla croce di vetta dello Zwölferköpfl e alla sua vista sul Kühtai e sulla valle dell’Inn, e ritorno per la stessa via. 4,2 km andata e ritorno, circa 3 h 20.',
      tips: 'Parti dal parcheggio dell’Issbrücke sulla strada del Kühtai: circa 4,2 km andata e ritorno con 520 m di dislivello, circa 3 h 20 secondo la stima di ORMA. L’autobus per il Kühtai ferma all’Issbrücke. L’ente turistico lo indica da giugno a ottobre.',
      terrainType: 'Un ripido sentiero di montagna',
      shadeDesc: 'All’ombra nel bosco sotto la Obere Issalm; sopra il limite del bosco, erba e arbusti nani aperti fino alla cima.',
      terrainDesc: 'Una salita breve e ripida dalla strada del Kühtai sopra Oetz: nel bosco oltre i ruderi della vecchia Obere Issalm fino al limite degli alberi, poi su un sentiero ripido fino alla croce di vetta dello Zwölferköpfl, con un’ampia vista sul Kühtai e sulla valle dell’Inn.',
      waterDesc: 'Lungo la via non ci sono rifugi né fontane: la Obere Issalm non è gestita. Porta acqua e una ciotola.',
      dogNotes: SILZ_HAIMING_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Il parcheggio e la fermata dell’autobus Issbrücke sulla strada del Kühtai',
      alt: 'Cime rocciose spruzzate di neve sotto un cielo azzurro pallido, viste oltre pini cembri scuri e larici dorati d’autunno su un pendio boscoso',
      credit: 'Il Gaiskogel e il Pockkogel sopra i larici d’autunno, dal sentiero per lo Zwölferköpfl',
      start: 'Parti dal parcheggio e dalla fermata dell’autobus Issbrücke sulla strada del Kühtai (L237) sopra Oetz, dove Ötztal Tourismus fa partire l’escursione.',
      sequence: 'Prendi il sentiero che sale ripido nel bosco, oltre la vecchia Obere Issalm, non più gestita, fino al bivio per lo Zwölferköpfl. Qui sei già al limite superiore del bosco. Tieni la destra, seguendo la segnaletica, su un sentiero ripido fino alla croce di vetta dello Zwölferköpfl, con la vista verso il Kühtai e sulla valle dell’Inn. Torna giù per lo stesso sentiero.',
      switches: 'Dal parcheggio dell’Issbrücke, su per il ripido sentiero nel bosco; oltre la Obere Issalm; il bivio per lo Zwölferköpfl al limite del bosco; a destra sul sentiero ripido fino alla croce di vetta; ritorno per la stessa via.',
      hazards: [
        'Tutto il percorso è un ripido sentiero di montagna (T2): serve passo sicuro, tieni il cane vicino, soprattutto in discesa',
        'La cima è esposta e quassù il tempo cambia in fretta: controlla le previsioni e torna indietro per tempo',
        'D’estate mucche o pecore possono pascolare intorno alla Issalm: tieni il cane al guinzaglio corto e lascia spazio al gregge',
      ],
    },
  },
  {
    id: 'oetztal-sattele-runde-ochsengarten',
    oaId: '804275822',
    name: 'The Sattele round above Ochsengarten, by Marlstein and the Feldringalm',
    slug: 'sattele-runde-ochsengarten',
    gloss: 'a loop from the Sattele car park above Ochsengarten along the Kaiser-Franz-Josef-Weg to Marlstein, up through the forest to the Grünwasl cross below the Faltegartenköpfl, across the pastures, bogs and small lakes of the Feldringer Böden and through the stone-pine forest to the Feldringalm, and back to the Sattele',
    pageName: 'Treasure hunt Ochsengarten Sattele Runde',
    quote: 'Media · Distanza 6,6 km · Durata 3:15 h · Salita 342 m · Discesa 342 m · Punto più alto 2.026 m · Punto più basso 1.684 m · “Attraverso pascoli alpini rigogliosi con piccoli laghi e torbiere prosegue oltre le campagne di Feldringer attraverso la pineta fino alla Feldringeralm”',
    loop: true,
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Treasure hunt Ochsengarten Sattele Runde', '804275822'),
    area: 'Ochsengarten – Sattele – Marlstein – Feldringalm (Ötztal, Kühtai road)',
    km1: 6.6,
    distance: 6.6,
    elevation: 342,
    hours: '3',
    comment: 'A loop as the board draws it: 6.6 km, 342 m up and down, 3:15 h, Media (a themed treasure-hunt round with small caches along the way; the walk itself is on mountain paths and tracks, so it counts as a nature walk, owner call of 5 December 2026 on themed family trails). Drawn 6.54 km on 14 OSM ways, guide 100% / line 100%, 1% walked twice. Communes: Haiming for most of the line, Silz on the Feldringer Böden (Nominatim along the line); no commune lead order on oesterreich.gv.at for either; Tyrol default. Protected areas: none on OSM at the points checked; RIS has no Tyrolean protected-area dog rule. Roads: none; track 1.71 km, path 4.83 km. OSM sac_scale: 2.15 km mountain_hiking (T2) on the climb to the Grünwasl cross and across the Feldringer Böden; the board grades the round Media: caution line. Board months May to October; top 2,026 m: summer walk. Cows and horses graze the Feldringer Böden (the board says so): Almschutz line. The inn at Marlstein and the Feldringalm are on the way. Photo: the path through the stone pines on the Feldringer Böden, with cattle on the pasture behind, Mapillary (mapflymb), 5 August 2020, 6 m from the line; cropped at the right edge to leave out a walker.',
    startLabel: 'The Sattele car park above Ochsengarten',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Sattele car park above Ochsengarten, off the Kühtai road (L237), where Ötztal Tourismus starts the round.',
      sequence: 'Take the Kaiser-Franz-Josef-Weg towards Marlstein: a narrow path at first, then a wider one, past the Brotkastl rock and a bench with a view. At Marlstein, with its inn, playground, goats and sheep, close the gate behind you and take the path towards the Faltegartenköpfl. It climbs more steeply through the forest, which soon opens onto meadows of berries and juniper, up to the Grünwasl cross. Carry on across the wide pastures of the Feldringer Böden, with their small bogs and lakes, then through the stone-pine forest to the Feldringalm. From the alm, go back down to the Sattele on the wide track or on the smaller paths that cut its bends.',
      switches: 'The Kaiser-Franz-Josef-Weg from the Sattele to Marlstein; the path up through the forest towards the Faltegartenköpfl; the Grünwasl cross; across the Feldringer Böden; through the stone pines to the Feldringalm; back down to the Sattele.',
    },
    routeNumbers: 'From the Sattele car park along the Kaiser-Franz-Josef-Weg to Marlstein, up the path towards the Faltegartenköpfl to the Grünwasl cross, across the Feldringer Böden to the Feldringalm, and back down to the Sattele, as Ötztal Tourismus describes it.',
    shapeNote: 'One loop from the Sattele car park by Marlstein, the Grünwasl cross and the Feldringalm, as the board draws it.',
    elevationText: 'Official: 6.6 km, 342 m up and down, 3:15 h, Media, between 1,684 m and 2,026 m (Ötztal Tourismus on Outdooractive). The line ORMA drew from the board’s line measures 6.5 km.',
    photo: {
      ...MLY, ...img('oetztal-sattele-runde.jpg'),
      key: '226855522574714',
      creator: 'mapflymb',
      date: '5 August 2020',
      distance: 6,
      credit: 'The path through the stone pines on the Feldringer Böden, on the walk',
      alt: 'A narrow dirt path winding between tall stone pines and juniper scrub across a green alpine pasture, with cattle grazing on the slope beyond and a wooded crest with a pale rock face under a blue, cloudy sky',
    },
    shade: 35,
    heat: 'low',
    hazards: [
      'About 2 km of the climb to the Grünwasl cross and across the Feldringer Böden is a mountain path (T2): sure-footedness needed, keep your dog close',
      'Cows and horses graze the Feldringer Böden in summer: keep your dog on a short lead and give the herd room; if cattle threaten, let the dog go and move away',
      'Keep your dog out of the bogs and small lakes of the Feldringer Böden: they are home to mountain newts and dragonflies',
      'Goats and sheep are kept at Marlstein: close the gate behind you and keep your dog on a short lead there',
    ],
    terrainType: 'Mountain paths and a forest track',
    shadeDesc: 'Partly shaded in the forest below Marlstein and in the stone-pine forest by the Feldringalm; the Feldringer Böden are open pasture.',
    terrainDesc: 'A round on the high pastures above Ochsengarten: along the old Kaiser-Franz-Josef-Weg to the hamlet of Marlstein, up through the forest to the Grünwasl cross, then across the Feldringer Böden, a plateau of pastures, small bogs and lakes with views over the Inn valley and the Mieminger range, and through the stone pines to the Feldringalm.',
    waterDesc: 'The inn at Marlstein and the Feldringalm serve food and drink when they are open. The lakes are home to newts: bring water and a bowl.',
    dogNotes: SILZ_HAIMING_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the Sattele car park above Ochsengarten: about 6.6 km with 342 m of climb, about 3 h 15. The bus to Ochsengarten stops in the village. The board lists it from May to October.',
    desc: 'A summer round above Ochsengarten along the Kaiser-Franz-Josef-Weg to Marlstein, up to the Grünwasl cross and across the pastures and small lakes of the Feldringer Böden to the Feldringalm. 6.6 km, about 3 h 15.',
    sources: [SILZ_HAIMING_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 6.6, ascent: 342, time: '3:15' },
    source: OETZTAL,
    itName: 'Il giro del Sattele sopra Ochsengarten, per Marlstein e la Feldringalm',
    it: {
      gloss: 'un anello dal parcheggio del Sattele sopra Ochsengarten lungo il Kaiser-Franz-Josef-Weg fino a Marlstein, su nel bosco fino alla croce Grünwasl sotto il Faltegartenköpfl, attraverso i pascoli, le torbiere e i laghetti delle Feldringer Böden e la pineta di cembri fino alla Feldringalm, e ritorno al Sattele',
      desc: 'Un giro estivo sopra Ochsengarten lungo il Kaiser-Franz-Josef-Weg fino a Marlstein, su fino alla croce Grünwasl e attraverso i pascoli e i laghetti delle Feldringer Böden fino alla Feldringalm. 6,6 km, circa 3 h 15.',
      tips: 'Parti dal parcheggio del Sattele sopra Ochsengarten: circa 6,6 km con 342 m di dislivello, circa 3 h 15. L’autobus per Ochsengarten ferma in paese. L’ente turistico lo indica da maggio a ottobre.',
      terrainType: 'Sentieri di montagna e una strada forestale',
      shadeDesc: 'In parte all’ombra nel bosco sotto Marlstein e nella pineta di cembri vicino alla Feldringalm; le Feldringer Böden sono pascolo aperto.',
      terrainDesc: 'Un giro sugli alti pascoli sopra Ochsengarten: lungo il vecchio Kaiser-Franz-Josef-Weg fino alla frazione di Marlstein, su nel bosco fino alla croce Grünwasl, poi attraverso le Feldringer Böden, un altopiano di pascoli, piccole torbiere e laghetti con vista sulla valle dell’Inn e sulla catena del Mieming, e tra i cembri fino alla Feldringalm.',
      waterDesc: 'La locanda di Marlstein e la Feldringalm servono cibo e bevande quando sono aperte. Nei laghetti vivono i tritoni: porta acqua e una ciotola.',
      dogNotes: SILZ_HAIMING_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Il parcheggio del Sattele sopra Ochsengarten',
      alt: 'Uno stretto sentiero di terra che serpeggia tra alti pini cembri e cespugli di ginepro su un verde pascolo alpino, con mucche al pascolo sul pendio e una cresta boscosa con una parete di roccia chiara sotto un cielo azzurro con nuvole',
      credit: 'Il sentiero tra i cembri sulle Feldringer Böden, sul percorso',
      start: 'Parti dal parcheggio del Sattele sopra Ochsengarten, lungo la strada del Kühtai (L237), dove Ötztal Tourismus fa partire il giro.',
      sequence: 'Prendi il Kaiser-Franz-Josef-Weg verso Marlstein: prima un sentiero stretto, poi più largo, oltre la roccia del Brotkastl e una panchina panoramica. A Marlstein, con la locanda, il parco giochi, le capre e le pecore, richiudi il cancello e prendi il sentiero verso il Faltegartenköpfl. Sale più ripido nel bosco, che presto si apre su prati di mirtilli e ginepri, fino alla croce Grünwasl. Prosegui sui vasti pascoli delle Feldringer Böden, con le loro piccole torbiere e laghetti, poi attraverso la pineta di cembri fino alla Feldringalm. Dalla malga torna giù al Sattele sulla strada larga o sui sentieri più piccoli che ne tagliano i tornanti.',
      switches: 'Il Kaiser-Franz-Josef-Weg dal Sattele a Marlstein; il sentiero su nel bosco verso il Faltegartenköpfl; la croce Grünwasl; attraverso le Feldringer Böden; tra i cembri fino alla Feldringalm; ritorno al Sattele.',
      hazards: [
        'Circa 2 km della salita alla croce Grünwasl e della traversata delle Feldringer Böden sono un sentiero di montagna (T2): serve passo sicuro, tieni il cane vicino',
        'D’estate mucche e cavalli pascolano sulle Feldringer Böden: tieni il cane al guinzaglio corto e lascia spazio alla mandria; se il bestiame minaccia, lascia andare il cane e allontanati',
        'Tieni il cane fuori dalle torbiere e dai laghetti delle Feldringer Böden: ci vivono tritoni alpini e libellule',
        'A Marlstein ci sono capre e pecore: richiudi il cancello e tieni il cane al guinzaglio corto',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Ötztal batch 2 (Ötztal Tourismus on Outdooractive)',
  at: '2026-12-10T12:00:00.000Z',
  source: {
    ...OETZTAL,
    tag: 'tourist board',
    header: () => 'Ötztal Tourismus on Outdooractive, screen of queue row 14 on 8 and 10 December 2026; Austrian dog standard of 27 October 2026',
  },
  countNote: 'with two summer mountain walks off the Kühtai road above Oetz (the steep path to the Zwölferköpfl, and the Sattele round by Marlstein and the Feldringalm).',
  walks,
};

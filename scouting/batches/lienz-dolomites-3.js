// Tyrol batch: Lienz Dolomites 3. The Tourismusverband Osttirol's normal route from the Dolomitenhütte
// up to the Karlsbader Hütte at the Laserzsee, in the heart of the Lienz Dolomites (osttirol.com, its own
// tour page with figures and GPX): the hut access track to the Instein Alm, then the waymarked path that
// cuts its bends, and back the same way.
// Lienz Dolomites screen of 4 December 2026 listed it among the size holds; the re-screen of 7 December
// found it within the caps (8.8 km there and back, 640 m of climb; caps 15.5 km and 810 m). Owner rule of
// 5 December 2026: mountain walks on the official waymarked network first. The Austrian standard
// (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026) applies.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PHOTOS = require('os').homedir() + '/orma-wt/lienz-dolomites-3-photos/';

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026). OSM (7 December 2026): the line stays outside the Landschaftsschutzgebiet Kerschbaumeralmtal und Galitzenbachgraben (11 m from its edge) and 180 m from the nearest grouse protection zone (Schutzzone Birkhuhn/Auerhuhn)',
];

const OSTTIROL = {
  portal: 'the Tourismusverband Osttirol on osttirol.com',
  publisher: 'Tourismusverband Osttirol (osttirol.com)',
  operator: 'Osttirol tourist board',
  authority: 'Tourismusverband Osttirol',
  name: 'Osttirol',
  pageLabel: w => `Tourismusverband Osttirol on osttirol.com, “${w.pageName}” (its tour page, with figures and GPX)`,
  guideLabel: w => `Osttirol tourist board, ${w.pageName} (osttirol.com tour)`,
  linkLabel: w => `Osttirol on osttirol.com, ${w.pageName}`,
};

const TRISTACH_RULE = 'Gemeinde Tristach, Verordnung über Pflichten der Hundehalter, Gemeinderat 15 May 2020 (tristach.at, read 4 December 2026), § 1: outside the village, dogs on a lead on all public roads, walking paths, hiking paths and forest roads, except the stretches marked yellow on the attached map';

const walks = [
  {
    id: 'osttirol-karlsbader-huette-normalweg',
    name: 'Karlsbader Hütte from the Dolomitenhütte',
    slug: 'dolomiten-karlsbaderhuette-ueber-normalweg',
    gloss: 'from the Dolomitenhütte up the hut track to the Instein Alm and on by the waymarked path to the Karlsbader Hütte at the Laserzsee, in the heart of the Lienz Dolomites, and back the same way',
    page: 'https://www.osttirol.com/aktiv-outdoor/wandern/detail/dolomiten-karlsbaderhuette-ueber-normalweg',
    pageName: 'Dolomiten - Karlsbaderhütte über Normalweg',
    quote: 'Mittel · Trittsicherheit erforderlich · Gehzeit 4:30 h (Aufstieg 2:30 h, Abstieg 2:00 h) · Distanz 4,4 km · Aufstieg 640 hm · Beste Jahreszeit Mai–September',
    loop: false,
    area: 'Tristach – Dolomitenhütte – Karlsbader Hütte (Lienz Dolomites)',
    km1: 4.4,
    distance: 8.8,
    elevation: 640,
    hours: '4.5',
    comment: 'Commune: Tristach (lead on every path and forest road outside the village, commune ordinance of 15 May 2020), the whole line (Nominatim at five points). No protected area on the line: it passes 11 m from the edge of the Landschaftsschutzgebiet Kerschbaumeralmtal und Galitzenbachgraben and 180 m from a grouse protection zone (OSM); RIS has no Tyrolean protected-area dog rule. Roads: 60 m of car-park road and the Dolomitenstraße at the start; then 3.1 km of the Karlsbader Hütte access track (closed to traffic) and 5.4 km of path tagged sac_scale mountain_hiking (T2, caution line); the board grades it Mittel, sure-footedness needed. The start is the Dolomitenhütte car park at the end of the Dolomitenstraße toll road from Tristach, which the hut keeps open nearly all year (Osttirol hut list: open 28 November 2025 – 1 November 2026); no lift. The page gives 4.4 km one way, 640 m up, 2:30 up and 2:00 down; the board’s GPX already goes there and back: 8.53 km drawn against 8.8 km.',
    startLabel: 'Dolomitenhütte car park (1,620 m), Tristach',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Dolomitenhütte (1,620 m), at the end of the Dolomitenstraße toll road from Tristach, where the Tourismusverband Osttirol starts the walk. In summer a hiking bus runs there on Sundays and Wednesdays.',
      sequence: 'Take the access track to the Karlsbader Hütte, closed to traffic, up the valley past the Premstall to the Instein Alm and its memorial chapel, about 1.4 km. From the Instein Alm follow the waymarked path, which climbs more steeply and cuts across the bends of the track several times, past the Marcherstein memorial, up to the Karlsbader Hütte (2,260 m) by the Laserzsee, under the peaks of the Laserz group. Come back down the same way.',
      switches: 'The hut access track from the Dolomitenhütte car park past the Premstall to the Instein Alm; the waymarked path across the bends of the track, past the Marcherstein memorial, to the Karlsbader Hütte at the Laserzsee; back the same way.',
    },
    routeNumbers: 'From the Dolomitenhütte car park, follow the access track signed for the Karlsbader Hütte to the Instein Alm, then the waymarked path that cuts its bends up to the Karlsbader Hütte at the Laserzsee, and come back the same way.',
    shapeNote: 'There and back on the same way, as the board’s own GPX draws it: up the hut track and the path to the Karlsbader Hütte, and back down.',
    elevationText: 'Official: 4.4 km one way, 640 m of climb (Tourismusverband Osttirol). EU-DEM puts the line between 1,611 m and 2,204 m with 622 m of climb. The line ORMA drew from the board’s own GPX measures 8.53 km there and back.',
    photo: {
      platform: 'commons',
      file: 'Little hut near Karlsbader Hütte in Lienzer Dolomits.jpg',
      local: 'lienz-karlsbader-laserz.jpg',
      src: PHOTOS + 'lienz-karlsbader-laserz.jpg',
      creator: 'Ирина Шатова',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '9 August 2017',
      distance: 17,
      credit: 'The hut track below the Laserz peaks, near the Karlsbader Hütte',
      alt: 'A gravel track running past a small wooden shelter and a boulder, below long grey scree slopes and jagged limestone peaks, with a few larches in the foreground',
    },
    shade: 25,
    heat: 'moderate',
    season: { months: [5, 6, 7, 8, 9], source: { label: 'Tourismusverband Osttirol on osttirol.com, Dolomiten - Karlsbaderhütte über Normalweg (Beste Jahreszeit)', url: 'https://www.osttirol.com/aktiv-outdoor/wandern/detail/dolomiten-karlsbaderhuette-ueber-normalweg', accessedAt: '2026-12-07' } },
    hazards: [
      'Above the Instein Alm the path is a mountain path (T2), narrow and steep in places, with loose scree: keep your dog close and take care on the way down',
      'Cattle may graze round the Instein Alm in summer: keep your dog on a short lead there and give the herd room',
    ],
    terrainType: 'Gravel hut track and rocky mountain path',
    shadeDesc: 'Mostly open: a little shade from larches and spruce on the track at the start; above the Instein Alm the path crosses open scree and meadow.',
    terrainDesc: 'A climb into the heart of the Lienz Dolomites, from the Dolomitenhütte above Tristach up the quiet hut track to the Instein Alm, then on a waymarked mountain path through scree and alpine meadow to the Karlsbader Hütte by the Laserzsee, ringed by the pale limestone towers of the Laserz group.',
    waterDesc: 'The Dolomitenhütte at the start and the Karlsbader Hütte at the top serve food and drink when they are open; the Karlsbader Hütte is a summer hut. There is little running water on the way: bring water and a bowl.',
    dogNotes: 'Tristach, which the whole walk belongs to, orders a lead on every path and forest road outside the village (commune ordinance of 15 May 2020), so keep your dog on a lead for the whole walk and carry a muzzle: ' + TYROL_DEFAULT,
    tips: 'Start at the Dolomitenhütte car park, at the end of the Dolomitenstraße toll road from Tristach (or by the summer hiking bus on Sundays and Wednesdays): about 8.8 km there and back with 640 m of climb, about 4 h 30. The board’s best season is May to September; snow can lie by the Laserzsee into June.',
    desc: 'A mountain walk from the Dolomitenhütte up the hut track and a waymarked path to the Karlsbader Hütte at the Laserzsee, among the peaks of the Lienz Dolomites, and back the same way. 8.8 km, about 4 h 30.',
    sources: [TRISTACH_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 8.8, ascent: 640, time: '4:30', gpx: 'https://tirol.mapservices.eu/nefos_app/api/gpx/osttirol/de/generate/113346320', thereAndBack: false },
    source: OSTTIROL,
    itName: 'Karlsbader Hütte dalla Dolomitenhütte',
    it: {
      gloss: 'dalla Dolomitenhütte su per la strada del rifugio fino all’Instein Alm e poi per il sentiero segnalato fino alla Karlsbader Hütte al Laserzsee, nel cuore delle Dolomiti di Lienz, e ritorno per la stessa via',
      desc: 'Un’escursione in montagna dalla Dolomitenhütte su per la strada del rifugio e un sentiero segnalato fino alla Karlsbader Hütte al Laserzsee, tra le cime delle Dolomiti di Lienz, e ritorno per la stessa via. 8,8 km, circa 4 h 30.',
      tips: 'Parti dal parcheggio della Dolomitenhütte, in fondo alla strada a pedaggio Dolomitenstraße da Tristach (o con il bus escursionistico estivo la domenica e il mercoledì): circa 8,8 km andata e ritorno con 640 m di dislivello, circa 4 h 30. La stagione migliore secondo l’ente turistico va da maggio a settembre; la neve può restare vicino al Laserzsee fino a giugno.',
      terrainType: 'Strada sterrata del rifugio e sentiero di montagna roccioso',
      shadeDesc: 'Quasi tutto al sole: un po’ d’ombra di larici e abeti sulla strada all’inizio; sopra l’Instein Alm il sentiero attraversa ghiaioni e prati alpini aperti.',
      terrainDesc: 'Una salita nel cuore delle Dolomiti di Lienz, dalla Dolomitenhütte sopra Tristach su per la tranquilla strada del rifugio fino all’Instein Alm, poi su un sentiero di montagna segnalato tra ghiaioni e prati alpini fino alla Karlsbader Hütte accanto al Laserzsee, circondata dalle torri di calcare chiaro del gruppo del Laserz.',
      waterDesc: 'La Dolomitenhütte alla partenza e la Karlsbader Hütte in cima servono cibo e bevande quando sono aperte; la Karlsbader Hütte è un rifugio estivo. Lungo la strada c’è poca acqua corrente: porta acqua e una ciotola.',
      dogNotes: 'Tristach, a cui appartiene tutto il percorso, impone il guinzaglio su tutti i sentieri e le strade forestali fuori dal paese (ordinanza comunale del 15 maggio 2020), quindi tieni il cane al guinzaglio per tutto il percorso e porta la museruola: ' + TYROL_DEFAULT_IT,
      startLabel: 'Parcheggio della Dolomitenhütte (1.620 m), Tristach',
      alt: 'Una strada sterrata che passa accanto a un piccolo riparo di legno e a un masso, sotto lunghi ghiaioni grigi e cime frastagliate di calcare, con qualche larice in primo piano',
      credit: 'La strada del rifugio sotto le cime del Laserz, vicino alla Karlsbader Hütte',
      start: 'Parti dal parcheggio accanto alla Dolomitenhütte (1.620 m), in fondo alla strada a pedaggio Dolomitenstraße da Tristach, dove il Tourismusverband Osttirol fa partire il percorso. D’estate un bus escursionistico arriva lì la domenica e il mercoledì.',
      sequence: 'Prendi la strada di accesso alla Karlsbader Hütte, chiusa al traffico, su per la valle oltre il Premstall fino all’Instein Alm e alla sua cappella commemorativa, circa 1,4 km. Dall’Instein Alm segui il sentiero segnalato, che sale più ripido e taglia più volte i tornanti della strada, oltre la lapide del Marcherstein, fino alla Karlsbader Hütte (2.260 m) accanto al Laserzsee, sotto le cime del gruppo del Laserz. Torna giù per la stessa via.',
      switches: 'La strada di accesso al rifugio dal parcheggio della Dolomitenhütte oltre il Premstall fino all’Instein Alm; il sentiero segnalato attraverso i tornanti della strada, oltre la lapide del Marcherstein, fino alla Karlsbader Hütte al Laserzsee; ritorno per la stessa via.',
      hazards: [
        'Sopra l’Instein Alm il sentiero è di montagna (T2), stretto e ripido in alcuni punti, con ghiaia instabile: tieni il cane vicino e fai attenzione in discesa',
        'D’estate le mucche possono pascolare intorno all’Instein Alm: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
      ],
    },
  },
];

module.exports = {
  batch: 'Tyrol batch (Lienz Dolomites) 3',
  at: '2026-12-07T20:00:00.000Z',
  source: {
    portal: 'East Tyrol tourism board',
    publisher: 'East Tyrol tourism board',
    operator: 'Tourismusverband',
    authority: 'Tourismusverband',
    tag: 'tourist board',
    name: 'Tourismusverband',
    header: () => 'Tyrol, Lienz Dolomites (Tourismusverband Osttirol on osttirol.com), re-screen of 7 December 2026; Austrian dog standard of 27 October 2026',
  },
  countNote: 'with the Karlsbader Hütte from the Dolomitenhütte, in the heart of the Lienz Dolomites.',
  walks,
};

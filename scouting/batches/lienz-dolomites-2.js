// Tyrol batch: Lienz Dolomites 2. The Waldpfad Lavant, the Tourismusverband Osttirol's forest round
// from the Wacht part of Lavant to the viewing platform at the Frauenbach waterfall under the north face
// of the Hochstadel, at the eastern foot of the Lienz Dolomites (osttirol.com, its own tour page with
// figures and GPX).
// Lienz Dolomites screen of 4 December 2026: it passed line, roads, T-grade and photo, and was held only
// by the Austrian standard's Lavant rule (the commune's lead order has a map that can be seen only at the
// commune office). Owner, 7 December 2026: build it with a lead for the whole walk, as for Absam's
// map-only zones; and build it with a caution to ask the Osttirol tourist office before going, since the
// board says access is possible only at certain times because of military exercises.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PHOTOS = require('os').homedir() + '/orma-wt/lienz-dolomites-2-photos/';

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026); OSM shows no protected area on the line (7 December 2026)',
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

const LAVANT_RULE = 'Gemeinde Lavant: the commune has a lead order whose map of the stretches concerned can be seen only at the commune office (oesterreich.gv.at, ORMA Austrian standard note). Owner decision, 7 December 2026: state the stricter rule, a lead for the whole walk, as for Absam’s map-only zones';
const MILITARY_NOTE = 'Tourismusverband Osttirol, Waldpfad Lavant tour page (read 7 December 2026): „Zutritt aufgrund von Militärübungen nur zu bestimmten Zeiten möglich! Bitte informiere dich vorher in der Tourismusinformation Osttirol.“ No timetable is published online';

const walks = [
  {
    id: 'osttirol-waldpfad-lavant',
    name: 'Lavant forest trail to the Frauenbach waterfall',
    slug: 'waldpfad-lavant',
    gloss: 'from the Wacht part of Lavant on a gravel track and a narrower path to the viewing platform at the Frauenbach waterfall, and back through the forest along the Frauenbach',
    page: 'https://www.osttirol.com/aktiv-outdoor/wandern/detail/waldpfad-lavant',
    pageName: 'Waldpfad Lavant',
    quote: 'Leicht · Gehzeit 1:00 h · Distanz 3,5 km · Aufstieg 65 hm · Abstieg 65 hm · “Der Waldpfad Lavant startet im Ortsteil Wacht der Gemeinde Lavant und führt zuerst über einen breiten Schotterweg, dann weiter über einen etwas schmäleren, aber leicht begehbaren Steig zum Frauenbach Wasserfall.”',
    loop: true,
    area: 'Lavant – Frauenbach waterfall (Lienz Dolomites)',
    km1: 3.5,
    distance: 3.5,
    elevation: 65,
    hours: '1',
    comment: 'Commune: Lavant (a lead order whose map can be seen only at the commune office; owner, 7 December 2026: state a lead for the whole walk, as for Absam). No protected area on the line (OSM; RIS has no Tyrolean protected-area dog rule). The board says access is possible only at certain times because of military exercises and asks walkers to check with the Osttirol tourist office first; no timetable is published, so the walk carries that caution (owner, 7 December 2026). Roads: 190 m of minor asphalt road at the start (5%); the rest 2.06 km of gravel track, 1.36 km of path and 30 m of steps, no sac_scale on OSM (T1). High point 727 m, so it counts as a winter walk. Built on the board’s own GPX: a forest round with the 191 m out and back to the waterfall platform at km 0.95 that the board’s own line walks twice, 3.64 km drawn against 3.5 km published.',
    startLabel: 'Wacht, Lavant',
    sideTrips: [
      { km: 0.95, note: 'Out to the viewing platform at the Frauenbach waterfall and back to the gravel track, as the page says (“Wieder zurück am Schotterweg führt der Weg weiter”) and the board’s own GPX goes.' },
    ],
    guidance: {
      mode: 'landmarks',
      start: 'Start in Wacht, the hamlet of Lavant at the foot of the Lienz Dolomites, where the Tourismusverband Osttirol starts the walk. Ask the Osttirol tourist office before you go: the forest is used for military exercises and is open only at certain times.',
      sequence: 'Leave Wacht on the broad gravel track into the forest. Turn off onto the narrower, easy path that climbs gently to the Frauenbach waterfall under the north face of the Hochstadel, and walk out to the viewing platform over the falls and the pools the water has carved in the rock. Go back the same short way to the gravel track, then follow it along the Frauenbach through the north-eastern part of the forest, past the carved wooden animals of the nature trail, back to Wacht.',
      switches: 'Broad gravel track from Wacht into the forest; the narrower path to the Frauenbach waterfall; out to the viewing platform and back to the gravel track; along the Frauenbach through the north-eastern forest; back to Wacht.',
    },
    routeNumbers: 'From Wacht, follow the broad gravel track into the forest and the narrower path to the viewing platform at the Frauenbach waterfall, go back the same short way to the gravel track, and follow it along the Frauenbach through the north-eastern part of the forest back to Wacht.',
    shapeNote: 'A forest round with a short out-and-back to the waterfall platform, as the board draws it.',
    elevationText: 'Official: 3.5 km, 65 m of climb and descent (Tourismusverband Osttirol). EU-DEM puts the line between 645 m and 727 m with 78 m of climb. The line ORMA drew from the board’s own GPX measures 3.64 km.',
    photo: {
      platform: 'commons',
      file: 'Frauenbach Wasserfall-04.jpg',
      local: 'lienz-frauenbach-wasserfall.jpg',
      src: PHOTOS + 'lienz-frauenbach-wasserfall.jpg',
      creator: 'Muck',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '28 June 2023',
      distance: 18,
      credit: 'The Frauenbach waterfall from the viewing platform',
      alt: 'A thin waterfall dropping into a small turquoise pool between smooth, water-worn grey limestone walls',
    },
    shade: 85,
    heat: 'low',
    hazards: [
      'The forest is a military training area and is open only at certain times: ask the Osttirol tourist office (+43 50 212 212) before you go, and follow any closure signs',
      'The path to the waterfall platform is narrower and has a few steps; in winter it and the platform can be icy: keep your dog close there',
    ],
    terrainType: 'Gravel track and forest path',
    shadeDesc: 'Almost all shaded: the walk runs through the forest; only the start in Wacht is open.',
    terrainDesc: 'A short, nearly flat forest round from Lavant at the eastern foot of the Lienz Dolomites to the Frauenbach waterfall, where a viewing platform looks onto the falls under the north face of the Hochstadel and the smooth pools the water has worn into the rock. Carved wooden animals along the way make it a family nature trail.',
    waterDesc: 'The Frauenbach runs beside much of the walk, but the platform is above the falls: bring water and a bowl.',
    dogNotes: 'Lavant has a lead order whose map can be seen only at the commune office, so keep your dog on a lead for the whole walk and carry a muzzle: ' + TYROL_DEFAULT,
    tips: 'Start in Wacht, Lavant: about 3.5 km on gravel track and forest path, about 1 h. Check with the Osttirol tourist office (+43 50 212 212, info@osttirol.com) that the forest is open before you go: it is a military training area.',
    desc: 'A short forest round from Lavant to the viewing platform at the Frauenbach waterfall under the Hochstadel, and back along the stream. 3.5 km, about 1 h.',
    sources: [LAVANT_RULE, MILITARY_NOTE, ...TYROL_SOURCES],
    links: [],
    line: { km: 3.5, ascent: 65, time: '1:00', gpx: 'https://tirol.mapservices.eu/nefos_app/api/gpx/osttirol/de/generate/120672870', thereAndBack: false },
    source: OSTTIROL,
    itName: 'Sentiero nel bosco di Lavant alla cascata del Frauenbach',
    it: {
      gloss: 'dalla frazione Wacht di Lavant su una strada sterrata e un sentiero più stretto fino alla piattaforma panoramica sulla cascata del Frauenbach, e ritorno nel bosco lungo il Frauenbach',
      desc: 'Un breve giro nel bosco da Lavant alla piattaforma panoramica sulla cascata del Frauenbach sotto l’Hochstadel, e ritorno lungo il torrente. 3,5 km, circa 1 h.',
      tips: 'Parti da Wacht, Lavant: circa 3,5 km su strada sterrata e sentiero nel bosco, circa 1 h. Prima di partire chiedi all’ufficio turistico dell’Osttirol (+43 50 212 212, info@osttirol.com) se il bosco è aperto: è un’area di esercitazioni militari.',
      terrainType: 'Strada sterrata e sentiero nel bosco',
      shadeDesc: 'Quasi tutto all’ombra: il percorso attraversa il bosco; solo la partenza a Wacht è aperta.',
      terrainDesc: 'Un breve giro quasi in piano nel bosco da Lavant, ai piedi orientali delle Dolomiti di Lienz, fino alla cascata del Frauenbach, dove una piattaforma panoramica guarda la cascata sotto la parete nord dell’Hochstadel e le vasche levigate che l’acqua ha scavato nella roccia. Gli animali di legno intagliato lungo la strada ne fanno un sentiero natura per famiglie.',
      waterDesc: 'Il Frauenbach scorre accanto a gran parte del percorso, ma la piattaforma è sopra la cascata: porta acqua e una ciotola.',
      dogNotes: 'Lavant ha un’ordinanza sul guinzaglio la cui mappa si può vedere solo in municipio, quindi tieni il cane al guinzaglio per tutto il percorso e porta la museruola: ' + TYROL_DEFAULT_IT,
      startLabel: 'Wacht, frazione di Lavant',
      alt: 'Una sottile cascata che cade in una piccola vasca turchese tra pareti di calcare grigio levigate dall’acqua',
      credit: 'La cascata del Frauenbach dalla piattaforma panoramica',
      start: 'Parti da Wacht, la frazione di Lavant ai piedi delle Dolomiti di Lienz, dove il Tourismusverband Osttirol fa partire il percorso. Prima di partire chiedi all’ufficio turistico dell’Osttirol: il bosco è usato per esercitazioni militari ed è aperto solo in certi orari.',
      sequence: 'Lascia Wacht sulla larga strada sterrata che entra nel bosco. Prendi il sentiero più stretto e facile che sale dolcemente alla cascata del Frauenbach sotto la parete nord dell’Hochstadel, e vai fino alla piattaforma panoramica sulla cascata e sulle vasche che l’acqua ha scavato nella roccia. Torna per la stessa breve via alla strada sterrata, poi seguila lungo il Frauenbach nella parte nord-est del bosco, passando per gli animali di legno del sentiero natura, fino a Wacht.',
      switches: 'Larga strada sterrata da Wacht nel bosco; il sentiero più stretto fino alla cascata del Frauenbach; fino alla piattaforma panoramica e ritorno alla strada sterrata; lungo il Frauenbach nel bosco a nord-est; ritorno a Wacht.',
      hazards: [
        'Il bosco è un’area di esercitazioni militari ed è aperto solo in certi orari: prima di partire chiedi all’ufficio turistico dell’Osttirol (+43 50 212 212) e rispetta i cartelli di chiusura',
        'Il sentiero per la piattaforma della cascata è più stretto e ha qualche gradino; d’inverno sentiero e piattaforma possono essere ghiacciati: tieni il cane vicino',
      ],
    },
  },
];

module.exports = {
  batch: 'Tyrol batch (Lienz Dolomites) 2',
  at: '2026-12-07T18:00:00.000Z',
  source: {
    portal: 'East Tyrol tourism board',
    publisher: 'East Tyrol tourism board',
    operator: 'Tourismusverband',
    authority: 'Tourismusverband',
    tag: 'tourist board',
    name: 'Tourismusverband',
    header: () => 'Tyrol, Lienz Dolomites (Tourismusverband Osttirol on osttirol.com), screen of 4 December 2026, owner calls of 7 December 2026; Austrian dog standard of 27 October 2026',
  },
  countNote: 'with a forest round from Lavant to the Frauenbach waterfall at the eastern foot of the Lienz Dolomites.',
  walks,
};

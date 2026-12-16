// Tyrol batch: East Tyrol 2. The two walks left from the 8 December 2026 screen of the Tourismusverband Osttirol's
// own tour pages (osttirol.com, figures and GPX; shared notes lienz/NOTES.md, "East Tyrol batch 1"): the Porzehütte
// above Obertilliach (Hochpustertal) and the Lucknerhütte above Kals (Ködnitztal). Both passed every rule on
// 8 December and waited for a start or season check; redrawn and checked again on 10 December 2026 with the page
// figures as the round trip (the board's GPX length is overstated). The photo-only holds of batch 1 belong to the
// release-holds lane (backoffice rows 522–524). Owner rule of 5 December 2026: mountain walks first.
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies. The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PHOTOS = require('os').homedir() + '/orma-wt/east-tyrol-2-photos/';

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const LEAD = 'Keep your dog on a lead for the whole walk and carry a muzzle: ';
const LEAD_IT = 'Tieni il cane al guinzaglio per tutto il percorso e porta la museruola: ';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];
const NO_ORDER = c => `${c}: no commune lead or muzzle order found on the commune site, oesterreich.gv.at or RIS (checked 10 December 2026); Tyrolean law applies`;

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
const page = slug => `https://www.osttirol.com/aktiv-outdoor/wandern/detail/${slug}`;

const walks = [
  {
    id: 'osttirol-porzehuette-klapfsee',
    name: 'Porzehütte from the Klapfsee',
    slug: 'wanderung-porzehuette-ueber-fahrweg-1942m',
    gloss: 'from the Porzehütte car park by the Klapfsee at the head of the Dorfertal above Obertilliach up the hut track through the larches to the Porzehütte below the Carnic ridge, and back the same way',
    page: page('wanderung-porzehuette-ueber-fahrweg-1942m'),
    pageName: 'Wanderung Porzehütte über Fahrweg 1.942m',
    quote: 'Leicht · für Einsteiger:innen geeignet · Gehzeit 1:40 h (Aufstieg 1:00 h, Abstieg 0:40 h) · Distanz 5,6 km · Aufstieg 258 hm · Familienfreundliche, kurze Wanderung',
    loop: false,
    area: 'Obertilliach – Dorfertal – Porzehütte (Hochpustertal)',
    km1: 5.6,
    distance: 5.6,
    elevation: 258,
    hours: '1.67',
    comment: 'Commune: Obertilliach (no commune order found, Tyrolean law), the whole line (OSM is_in). No protected area on the line (OSM is_in every 400 m). Roads: none; 5.42 km of the hut’s gravel access track (OSM motor_vehicle=no, waymarked 17 and 18), no sac_scale; the board grades it Leicht (blue). The start is the tourist board’s Porzehütte car park in the Dorfertal in front of the Klapfsee, reached from Obertilliach on the Dorfertal gravel road; no lift, no toll found. The page’s 5.6 km is the round trip; the board’s GPX goes there and back: 5.42 km drawn. EU-DEM 1,683–1,907 m with 223 m of climb (the board says 258 m to the hut at 1,942 m).',
    startLabel: 'Porzehütte car park by the Klapfsee, Dorfertal above Obertilliach',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Porzehütte car park in the Dorfertal, right in front of the Klapfsee (about 1,690 m), where the Tourismusverband Osttirol starts the walk. It is reached from Obertilliach on the gravel road up the Dorfertal.',
      sequence: 'Take the hut’s gravel track past the Klapfsee and follow it in long bends up through the larches, about an hour, to the Porzehütte (1,942 m) below the Porze on the Carnic ridge, with its terrace looking back over the Dorfertal. Come back down the same way.',
      switches: 'The gravel track from the Klapfsee car park past the lake and up through the larches to the Porzehütte; back the same way.',
    },
    routeNumbers: 'From the Klapfsee car park, follow the hut track signed for the Porzehütte (waymarks 17 and 18) all the way up, and come back the same way.',
    shapeNote: 'There and back on the same hut track, as the board’s own GPX draws it.',
    elevationText: 'Official: 5.6 km there and back, 258 m of climb (Tourismusverband Osttirol). EU-DEM puts the line between 1,683 m and 1,907 m with 223 m of climb. The line ORMA drew from the board’s own GPX measures 5.42 km.',
    photo: {
      platform: 'commons',
      file: 'Porzehuette.jpg',
      local: 'osttirol-porzehuette.jpg',
      src: PHOTOS + 'osttirol-porzehuette.jpg',
      creator: 'Felsigel',
      licence: 'CC BY 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
      date: '7 September 2008',
      distance: 45,
      credit: 'The Porzehütte at the end of the hut track, with the Spitzköfele behind',
      alt: 'A wooden mountain hut with a balcony beside a gravel track, a larch tree on the left and green grassy peaks under a blue sky',
    },
    shade: 35,
    heat: 'low',
    hazards: [
      'The track is the Porzehütte’s access road: hut vehicles use it, and some guides say cars may drive up at weekends, so keep your dog close',
      'Cattle may graze on the pasture round the hut in summer: keep your dog on a short lead there and give the herd room',
    ],
    terrainType: 'Gravel hut track',
    shadeDesc: 'Light shade from the larches for much of the climb; the last bends to the hut are open.',
    terrainDesc: 'A short family walk at the head of the Dorfertal above Obertilliach, up a broad gravel hut track past the little Klapfsee and through open larch wood to the Porzehütte, right under the Carnic ridge on the Italian border.',
    waterDesc: 'The Porzehütte serves food and drink in summer (the tourist board lists it open from 20 June to 30 September). The Dorferbach runs by the car park and the Klapfsee is beside the start for a drink for the dog; bring water for the climb.',
    dogNotes: 'Obertilliach has no published lead order of its own. ' + LEAD + TYROL_DEFAULT,
    tips: 'Start at the Porzehütte car park in front of the Klapfsee, up the Dorfertal from Obertilliach: about 5.6 km there and back with 258 m of climb, about 1 h 40. The hut is open from late June to the end of September.',
    desc: 'A short family walk from the Klapfsee at the head of the Dorfertal up a gravel hut track through the larches to the Porzehütte under the Carnic ridge, and back the same way. 5.6 km, about 1 h 40.',
    sources: [NO_ORDER('Obertilliach'), ...TYROL_SOURCES],
    links: [
      { label: 'Tourismusverband Osttirol, Porzehütte car park in front of the Klapfsee', url: 'https://www.osttirol.com/en/events-culture/sightseeing-and-places-of-interest/detail/infrastructure/car-park-porzehuette-obertilliach' },
    ],
    line: { km: 5.6, ascent: 258, time: '1:40', gpx: 'https://tirol.mapservices.eu/nefos_app/api/gpx/osttirol/de/generate/87607052', thereAndBack: false },
    source: OSTTIROL,
    itName: 'Porzehütte dal Klapfsee',
    it: {
      gloss: 'dal parcheggio della Porzehütte presso il Klapfsee, in fondo alla Dorfertal sopra Obertilliach, su per la strada del rifugio tra i larici fino alla Porzehütte sotto la cresta carnica, e ritorno per la stessa via',
      desc: 'Una breve passeggiata per famiglie dal Klapfsee, in fondo alla Dorfertal, su una strada sterrata tra i larici fino alla Porzehütte sotto la cresta carnica, e ritorno per la stessa via. 5,6 km, circa 1 h 40.',
      tips: 'Parti dal parcheggio della Porzehütte davanti al Klapfsee, salendo la Dorfertal da Obertilliach: circa 5,6 km andata e ritorno con 258 m di dislivello, circa 1 h 40. Il rifugio è aperto da fine giugno a fine settembre.',
      terrainType: 'Strada sterrata del rifugio',
      shadeDesc: 'Un po’ d’ombra dai larici per gran parte della salita; gli ultimi tornanti fino al rifugio sono aperti.',
      terrainDesc: 'Una breve passeggiata per famiglie in fondo alla Dorfertal sopra Obertilliach, su una larga strada sterrata oltre il piccolo Klapfsee e nel bosco rado di larici fino alla Porzehütte, proprio sotto la cresta carnica al confine con l’Italia.',
      waterDesc: 'La Porzehütte serve cibo e bevande d’estate (l’ente turistico la indica aperta dal 20 giugno al 30 settembre). Il Dorferbach scorre vicino al parcheggio e il Klapfsee è accanto alla partenza, per far bere il cane; porta acqua per la salita.',
      dogNotes: 'Obertilliach non ha pubblicato un’ordinanza propria. ' + LEAD_IT + TYROL_DEFAULT_IT,
      startLabel: 'Parcheggio della Porzehütte presso il Klapfsee, Dorfertal sopra Obertilliach',
      alt: 'Un rifugio di legno con un balcone accanto a una strada sterrata, un larice a sinistra e cime erbose verdi sotto un cielo azzurro',
      credit: 'La Porzehütte in cima alla strada del rifugio, con lo Spitzköfele dietro',
      start: 'Parti dal parcheggio della Porzehütte nella Dorfertal, proprio davanti al Klapfsee (circa 1.690 m), dove il Tourismusverband Osttirol fa partire il percorso. Ci si arriva da Obertilliach per la strada sterrata che risale la Dorfertal.',
      sequence: 'Prendi la strada sterrata del rifugio oltre il Klapfsee e seguila in lunghi tornanti su tra i larici, circa un’ora, fino alla Porzehütte (1.942 m) sotto la Porze sulla cresta carnica, con la terrazza che guarda giù sulla Dorfertal. Torna giù per la stessa via.',
      switches: 'La strada sterrata dal parcheggio del Klapfsee oltre il lago e su tra i larici fino alla Porzehütte; ritorno per la stessa via.',
      hazards: [
        'La strada è l’accesso alla Porzehütte: la usano i mezzi del rifugio e alcune guide dicono che nel fine settimana possono salire anche le auto, quindi tieni il cane vicino',
        'D’estate possono pascolare mucche intorno al rifugio: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
      ],
    },
  },
  {
    id: 'osttirol-lucknerhuette-glocknerwinkel',
    name: 'Lucknerhütte from the Glocknerwinkel',
    slug: 'wanderung-zur-lucknerhuette-2241m',
    gloss: 'from the Glocknerwinkel car park by the Lucknerhaus above Kals up the Ködnitztal past the Huteralm, the Jörgenalm and the little Ködnitz chapel to the Lucknerhütte, with the Großglockner ahead all the way, and back the same way',
    page: page('wanderung-zur-lucknerhuette-2241m'),
    pageName: 'Wanderung zur Lucknerhütte 2.241m',
    quote: 'Mittel · Trittsicherheit erforderlich · Gehzeit 2:20 h (Aufstieg 1:20 h, Abstieg 1:00 h) · Distanz 5,2 km · Aufstieg 320 hm · „Diese einfache, für Kinder und Senioren geeignete, Wanderung startet beim Parkplatz Glocknerwinkel“',
    loop: false,
    area: 'Kals am Großglockner – Ködnitztal – Lucknerhütte',
    km1: 5.2,
    distance: 5.2,
    elevation: 320,
    hours: '2.33',
    comment: 'Commune: Kals am Großglockner (no commune order found, Tyrolean law), the whole line (OSM is_in). OSM is_in every 400 m puts the line outside the Hohe Tauern National Park, whose Ködnitztal information point is at the start. Roads: 60 m of asphalt service road at the car park, then 5.14 km of gravel track (Glor-Berg, AV 702B) and 10 m of mountain path (T2). The board grades it Mittel (red, sure-footedness), but its text calls it an easy walk for children and older walkers; caution line added. The start is the Glocknerwinkel car park at the end of the Kalser Glocknerstraße, a toll road open all year (glocknerstrasse.at, “Ganzjährig geöffnet”, 10 December 2026; recorded under checked in data/road-seasons.json); bus stop Kals a. G. Lucknerhaus; no lift. The page’s 5.2 km is the round trip; the board’s GPX goes there and back: 5.22 km drawn (the 8 December draw was refused against the GPX’s own 9.37 km). EU-DEM 1,923–2,233 m with 310 m of climb.',
    startLabel: 'Glocknerwinkel car park at the Lucknerhaus, above Kals',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Glocknerwinkel car park (1,920 m) beside the Lucknerhaus, at the end of the Kalser Glocknerstraße toll road above Kals, where the Tourismusverband Osttirol starts the walk. The bus stops at Kals a. G. Lucknerhaus.',
      sequence: 'Pass the national-park information point and the Huteralm with its wayside cross and follow the gravel track up the Ködnitztal. After about 600 m you pass the Jörgenalm and the little wooden Herz-Jesu chapel, the Ködnitzkirchl. Cross the Ködnitzbach and then the Leiterbach and keep on the track, AV path 702B, up the open slope to the Lucknerhütte (2,241 m), with the Großglockner straight ahead, about 1 h 20 up. Come back down the same way.',
      switches: 'The gravel track from the Glocknerwinkel car park past the Huteralm and the Jörgenalm chapel up the Ködnitztal; over the Ködnitzbach and the Leiterbach on AV path 702B to the Lucknerhütte; back the same way.',
    },
    routeNumbers: 'From the Glocknerwinkel car park, follow the track signed for the Lucknerhütte (AV path 702B) up the Ködnitztal, and come back the same way.',
    shapeNote: 'There and back on the same track, as the board’s own GPX draws it.',
    elevationText: 'Official: 5.2 km there and back, 320 m of climb (Tourismusverband Osttirol). EU-DEM puts the line between 1,923 m and 2,233 m with 310 m of climb. The line ORMA drew from the board’s own GPX measures 5.22 km.',
    photo: {
      platform: 'commons',
      file: 'Großglockner von der Lucknerhütte aus fotografiert.jpg',
      local: 'osttirol-lucknerhuette-grossglockner.jpg',
      src: PHOTOS + 'osttirol-lucknerhuette-grossglockner.jpg',
      creator: 'Florian Fuchs',
      licence: 'CC BY 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
      date: '25 September 2013',
      distance: 27,
      credit: 'The Großglockner from the Lucknerhütte, at the top of the walk',
      alt: 'A sharp grey rock peak with snow streaks above green and golden grassy slopes and dark rock bands under a deep blue sky',
    },
    shade: 5,
    heat: 'low',
    hazards: [
      'The board marks the walk red (“sure-footedness needed”), though the line is a gravel track almost all the way: watch your footing on the few rougher stretches near the streams',
      'The track is the hut’s access road: the odd hut or farm vehicle may come by, so keep your dog close',
      'Cattle graze in the Ködnitztal in summer: keep your dog on a short lead near the herd and give it room',
      'High and open at over 1,900 m with no shade: bring sun protection and turn back in storms',
    ],
    terrainType: 'Gravel track',
    shadeDesc: 'No shade: the whole walk is on open alpine pasture above the trees.',
    terrainDesc: 'A classic short walk at the foot of the Großglockner, up the open Ködnitztal from the Lucknerhaus past old alm huts and a tiny wooden chapel to the Lucknerhütte, whose terrace looks straight at Austria’s highest mountain. Marmots, ibex and golden eagles are often seen here.',
    waterDesc: 'The Lucknerhaus at the start and the Lucknerhütte at the top serve food and drink in season (the Lucknerhütte was open until 11 October in 2026). The Ködnitzbach and the Leiterbach cross the track for a drink for the dog.',
    dogNotes: 'Kals am Großglockner has no published lead order of its own. The Hohe Tauern National Park, which has its Ködnitztal information point at the start, asks for dogs on a lead everywhere in the park. ' + LEAD + TYROL_DEFAULT,
    tips: 'Drive up the Kalser Glocknerstraße toll road from Kals to the Glocknerwinkel car park by the Lucknerhaus (bus stop Kals a. G. Lucknerhaus): about 5.2 km there and back with 320 m of climb, about 2 h 20. The Lucknerhütte is open in summer and autumn; the walk is at its best from June to early October.',
    desc: 'A short walk up the open Ködnitztal from the Lucknerhaus past old alm huts and a tiny chapel to the Lucknerhütte, with the Großglockner straight ahead, and back the same way. 5.2 km, about 2 h 20.',
    sources: [
      NO_ORDER('Kals am Großglockner'),
      'Nationalpark Hohe Tauern Tirol: the park’s visitor code asks „Im gesamten Nationalpark: Hunde an die Leine!“ (ORMA Austrian standard, docs/editorial/austria-sources-and-dog-rules.md); OSM is_in every 400 m puts this line just outside the park (checked 10 December 2026)',
      ...TYROL_SOURCES,
    ],
    links: [
      { label: 'Großglocknerstraße Kals, the toll road to the Lucknerhaus (open all year)', url: 'https://www.glocknerstrasse.at/' },
      { label: 'Lucknerhütte, the hut’s own site', url: 'https://www.lucknerhuette.at/' },
    ],
    line: { km: 5.2, ascent: 320, time: '2:20', gpx: 'https://tirol.mapservices.eu/nefos_app/api/gpx/osttirol/de/generate/87418815', thereAndBack: false },
    source: OSTTIROL,
    itName: 'Lucknerhütte dal Glocknerwinkel',
    it: {
      gloss: 'dal parcheggio Glocknerwinkel presso il Lucknerhaus sopra Kals su per la Ködnitztal oltre la Huteralm, la Jörgenalm e la piccola cappella della Ködnitz fino alla Lucknerhütte, con il Großglockner davanti per tutta la salita, e ritorno per la stessa via',
      desc: 'Una breve passeggiata su per l’aperta Ködnitztal dal Lucknerhaus oltre vecchie baite e una piccola cappella fino alla Lucknerhütte, con il Großglockner proprio davanti, e ritorno per la stessa via. 5,2 km, circa 2 h 20.',
      tips: 'Sali in auto da Kals per la strada a pedaggio Kalser Glocknerstraße fino al parcheggio Glocknerwinkel presso il Lucknerhaus (fermata dell’autobus Kals a. G. Lucknerhaus): circa 5,2 km andata e ritorno con 320 m di dislivello, circa 2 h 20. La Lucknerhütte è aperta d’estate e in autunno; il periodo migliore va da giugno a inizio ottobre.',
      terrainType: 'Strada sterrata',
      shadeDesc: 'Niente ombra: tutto il percorso è su pascoli alpini aperti, sopra il limite del bosco.',
      terrainDesc: 'Una classica breve passeggiata ai piedi del Großglockner, su per l’aperta Ködnitztal dal Lucknerhaus oltre vecchie baite e una piccola cappella di legno fino alla Lucknerhütte, la cui terrazza guarda dritto sulla montagna più alta d’Austria. Qui si vedono spesso marmotte, stambecchi e aquile reali.',
      waterDesc: 'Il Lucknerhaus alla partenza e la Lucknerhütte in cima servono cibo e bevande in stagione (nel 2026 la Lucknerhütte è rimasta aperta fino all’11 ottobre). Il Ködnitzbach e il Leiterbach attraversano la strada e danno da bere al cane.',
      dogNotes: 'Kals am Großglockner non ha pubblicato un’ordinanza propria. Il Parco nazionale degli Alti Tauri, che ha il suo punto informativo della Ködnitztal alla partenza, chiede di tenere i cani al guinzaglio in tutto il parco. ' + LEAD_IT + TYROL_DEFAULT_IT,
      startLabel: 'Parcheggio Glocknerwinkel presso il Lucknerhaus, sopra Kals',
      alt: 'Una cima rocciosa grigia e appuntita con strisce di neve sopra pendii erbosi verdi e dorati e fasce di roccia scura, sotto un cielo blu intenso',
      credit: 'Il Großglockner visto dalla Lucknerhütte, in cima al percorso',
      start: 'Parti dal parcheggio Glocknerwinkel (1.920 m) accanto al Lucknerhaus, in fondo alla strada a pedaggio Kalser Glocknerstraße sopra Kals, dove il Tourismusverband Osttirol fa partire il percorso. L’autobus ferma a Kals a. G. Lucknerhaus.',
      sequence: 'Supera il punto informativo del parco nazionale e la Huteralm con la sua croce e segui la strada sterrata su per la Ködnitztal. Dopo circa 600 m passi la Jörgenalm e la piccola cappella di legno del Sacro Cuore, il Ködnitzkirchl. Attraversa il Ködnitzbach e poi il Leiterbach e resta sulla strada, sentiero AV 702B, su per il pendio aperto fino alla Lucknerhütte (2.241 m), con il Großglockner proprio davanti, circa 1 h 20 di salita. Torna giù per la stessa via.',
      switches: 'La strada sterrata dal parcheggio Glocknerwinkel oltre la Huteralm e la cappella della Jörgenalm su per la Ködnitztal; oltre il Ködnitzbach e il Leiterbach sul sentiero AV 702B fino alla Lucknerhütte; ritorno per la stessa via.',
      hazards: [
        'L’ente turistico segna il percorso in rosso (“serve passo sicuro”), anche se la linea è quasi tutta su strada sterrata: fai attenzione ai pochi tratti più sconnessi vicino ai torrenti',
        'La strada è l’accesso al rifugio: può passare qualche mezzo del rifugio o degli alpeggi, quindi tieni il cane vicino',
        'D’estate le mucche pascolano nella Ködnitztal: tieni il cane al guinzaglio corto vicino alla mandria e lascia spazio agli animali',
        'In alto e allo scoperto sopra i 1.900 m, senza ombra: porta protezione dal sole e torna indietro in caso di temporale',
      ],
    },
  },
];

module.exports = {
  batch: 'Tyrol batch (East Tyrol) 2',
  at: '2026-12-10T19:00:00.000Z',
  source: {
    portal: 'East Tyrol tourism board',
    publisher: 'East Tyrol tourism board',
    operator: 'Tourismusverband',
    authority: 'Tourismusverband',
    tag: 'tourist board',
    name: 'Tourismusverband',
    header: () => 'Tyrol, East Tyrol valleys (Tourismusverband Osttirol on osttirol.com), screen of 8 December 2026 rechecked 10 December 2026; Austrian dog standard of 27 October 2026',
  },
  countNote: 'with two East Tyrol hut walks: the Porzehütte above Obertilliach and the Lucknerhütte below the Großglockner.',
  walks,
};

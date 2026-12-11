// Apennines batch 3 (Majella National Park: paths the park lists as open to dogs, "Sentieri a 6 zampe").
// Screened 10 December 2026. The Parco Nazionale della Majella bans dogs in zone A of the park plan and opens the rest
// of its path network to dogs on a lead; its page "Sentieri a 6 zampe" lists the itineraries that lie wholly outside
// zone A. Pool: the park's numbered paths on OpenStreetMap (12 within the caps there and back, on the list), 10 pass the
// ground screen. Each walk's own park page must show it open: A1 (Salle's whole network is closed by ordinance), R1
// and D3 (Serramonacesca) are on the park's "Sentieri Chiusi" list and are held. P2, CP1 and CP2 are held because the
// park's KML and the OSM line differ by more than 500 m at one end. The park's KML track and the OSM line have the same
// two ends (within 40 m) on every walk here.
// Each line is the park path's own OSM route relation, chained with no gaps and drawn from the start the park names.
// Figures measured by ORMA (EU-DEM 25 m, DIN 33466), there and back on the same path.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const PAGE = slug => `https://www.parcomajella.it/${slug}.htm`;
const SIXPAWS = { label: 'Parco Nazionale della Majella, “Sentieri a 6 zampe”: the itineraries outside zone A, open to dogs on a lead', url: 'https://www.parcomajella.it/Sentieri-a-6-zampe.htm' };
const CLOSED = { label: 'Parco Nazionale della Majella, “Sentieri Chiusi”: the paths closed by ordinance', url: 'https://www.parcomajella.it/Sentieri-Chiusi.htm' };
const PARK_RULE = code => `Parco Nazionale della Majella, “Sentieri a 6 zampe”: dogs are banned in zone A of the park; the rest of the path network is open to dogs, always on a lead (“sempre tenuti al guinzaglio”), and path ${code} is listed among the itineraries wholly outside zone A; the park’s page for the path shows it open (not on the “Sentieri Chiusi” list, checked 10 Dec 2026)`;
const NATIONAL = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried; the park’s rule (a lead on every path) is the stricter one';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const DOGS = code => `Keep your dog on a lead for the whole walk: the Majella National Park opens its paths outside zone A to dogs on a lead only, and lists path ${code} among them. Stay on the path: the high ground of the Majella is zone A, closed to dogs.`;
const DOGS_IT = code => `Tieni il cane al guinzaglio per tutta la camminata: il Parco Nazionale della Majella apre ai cani solo al guinzaglio i sentieri fuori dalla zona A, e il sentiero ${code} è tra questi. Resta sul sentiero: le quote alte della Majella sono zona A, chiusa ai cani.`;
const WILD = 'Wolves, Marsican bears, deer and wild boar live in the park: keep your dog on a short lead and never let it chase wildlife';
const WILD_IT = 'Nel Parco vivono lupi, orsi marsicani, cervi e cinghiali: tieni il cane al guinzaglio corto e non lasciarlo mai inseguire gli animali selvatici';
const FLOCKS = 'Sheep and cattle graze the open pastures from late spring to autumn, often guarded by Maremma sheepdogs: keep your dog close and give the flocks a wide berth';
const FLOCKS_IT = 'Da fine primavera all’autunno pecore e bovini pascolano nelle radure, spesso sorvegliati da cani da pastore maremmani: tieni il cane vicino e gira largo intorno alle greggi';
const NOPHOTO = 'no Commons photo within 60 m and no Mapillary image within 20 m of the line (checked 10 Dec 2026)';

const walks = [
  {
    id: 'majella-a3-bolognano-musellaro',
    code: 'A3', rel: 9800383, slugPage: 'A3-da-Bolognano-a-Musellaro',
    name: 'From Bolognano to Musellaro on Majella park path A3',
    slug: 'bolognano-musellaro-sentiero-a3',
    gloss: 'park path A3 of the Majella National Park, a short old mule track from the village of Bolognano past the aqueduct and old stone houses, through patches of mixed woods and along a grassy track among olive groves and vineyards to the hamlet of Musellaro, and back the same way',
    pageName: 'A3 da Bolognano a Musellaro',
    loop: false,
    quote: 'A3 - da Bolognano a Musellaro · Località di inizio: Bolognano · Località di arrivo: Musellaro di Bolognano · Difficoltà escursionistica: E · Dislivello in salita: m. 90 circa · Lunghezza: km. 2,600 circa · Tempo di percorrenza: 0 h. 40’ circa',
    area: 'Bolognano – Musellaro (Majella National Park, Orta valley)',
    km1: 2.6, distance: 5.2, elevation: 90, hours: '1.5',
    comment: 'Commune: Bolognano (the park rule, a lead on every path, is stricter than any commune rule). Park: Parco Nazionale della Majella; path A3 is on the park’s “Sentieri a 6 zampe” list (wholly outside zone A, dogs on a lead) and its page shows it open (Sentieri Aperti); the park gives E, 2.6 km, 90 m up, 40 min one way. Roads: the walk starts at the end of Via Neviera in Bolognano (the park’s own directions) and ends where the park path meets the road at the first houses of Musellaro, by a small chapel; the park says the last stretch is a short asphalt road. Ground: mule track, grassy track and farm track (2.6 km one way). The line is OSM hiking route A3 (relation 9800383), 2.6 km one way, chained with no gaps and drawn from Bolognano; the park’s KML track has the same two ends (within 35 m). Figures measured by ORMA (EU-DEM 25 m: 317 m in Bolognano to 393 m in Musellaro; DIN 33466). No overlap with any ORMA walk. Shade 15% on OSM woods. No photo: map picture.',
    startLabel: 'The end of Via Neviera in Bolognano, where Majella park path A3 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Bolognano, a village above the Orta valley at the foot of the Majella: at the end of Via Neviera, by a small car park, the path starts on the left of a large white building.',
      sequence: 'The old mule track runs beside the aqueduct and past the ruins of old stone houses, climbs gently, drops to a spring and climbs again through patches of mixed woods. It passes below the Colle Bianco on a grassy track lined with broom, then becomes a farm track between hedges of downy oak, hornbeam and service trees with olive groves and vineyards beyond, and a short road leads to the first houses of Musellaro, by a little chapel with a stone plaque for the “Strada del Parco”. Come back the same way.',
      switches: 'The path by the white building at the end of Via Neviera; the aqueduct and the old stone houses; the spring; the grassy track below the Colle Bianco; the farm track among olive groves and vineyards; the chapel at Musellaro; back the same way.',
    },
    routeNumbers: 'Follow the park’s signs for path A3 from Bolognano to Musellaro, and come back the same way.',
    shapeNote: 'Park path A3 runs one way, from Bolognano to Musellaro (2.6 km). ORMA walks it there and back on the same path: 5.2 km with 90 m of climb, about 1 h 30, the length, climb and time measured by ORMA.',
    elevationText: 'Park path A3 one way: 2.6 km from Bolognano (about 320 m) to Musellaro (about 395 m), grade E. There and back on the same path: 5.2 km with 90 m of climb in all, about 1 h 30, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: null, photoWanted: NOPHOTO,
    shade: 15, heat: 'high',
    hazards: [WILD, 'Low and open among fields and olive groves: hot in summer, so walk it early or in spring and autumn', 'The last stretch into Musellaro is a short road: keep your dog close'],
    terrainType: 'Old mule track and farm track',
    shadeDesc: 'Mostly open among fields, olive groves and vineyards, with short shaded stretches in mixed woods.',
    terrainDesc: 'A short, easy walk between two villages in the low hills of the Orta valley, at the foot of the Majella: an old mule track past ruined stone houses and a spring, patches of mixed woods where turtle doves call in spring, and a grassy track through broom, olive groves and the vineyards Bolognano is known for.',
    waterDesc: 'The park lists Bolognano as the water point; the path passes a spring on the way. Bring water for your dog in summer.',
    dogNotes: DOGS('A3'),
    tips: 'Start at the end of Via Neviera in Bolognano: 2.6 km and about 90 m up to Musellaro, then the same way back, about 1 h 30 in all, measured by ORMA. A gentle walk for spring and autumn; broom flowers along the way in May.',
    desc: 'Majella park path A3 from Bolognano on an old mule track through mixed woods, olive groves and vineyards to Musellaro: 5.2 km there and back with 90 m of climb, about 1 h 30.',
    sources: [PARK_RULE('A3'), NATIONAL],
    links: [SIXPAWS, CLOSED, NATIONAL_LINK],
    line: { guidefile: 'apennines-majella-1/osm-9800383.gpx', km: 5.2, ascent: 90, time: '1:30' },
    itName: 'Da Bolognano a Musellaro, sentiero A3 del Parco della Majella',
    it: {
      gloss: 'il sentiero A3 del Parco Nazionale della Majella, una breve vecchia mulattiera dal paese di Bolognano lungo l’acquedotto e i ruderi di antiche case in pietra, tra macchie di bosco misto e su una pista erbosa tra oliveti e vigneti fino alla frazione di Musellaro, e ritorno per la stessa via',
      desc: 'Il sentiero A3 del Parco della Majella da Bolognano su una vecchia mulattiera tra bosco misto, oliveti e vigneti fino a Musellaro: 5,2 km andata e ritorno con 90 m di dislivello, circa 1 h 30.',
      tips: 'Parti dalla fine di Via Neviera a Bolognano: 2,6 km e circa 90 m di salita fino a Musellaro, poi ritorno per la stessa via, circa 1 h 30 in tutto, misurate da ORMA. Una camminata dolce per la primavera e l’autunno; a maggio fioriscono le ginestre lungo il percorso.',
      terrainType: 'Vecchia mulattiera e carrareccia',
      shadeDesc: 'Per lo più scoperto tra campi, oliveti e vigneti, con brevi tratti all’ombra nel bosco misto.',
      terrainDesc: 'Una camminata breve e facile tra due paesi sulle colline basse della valle dell’Orta, ai piedi della Majella: una vecchia mulattiera oltre ruderi di case in pietra e una risorgiva, macchie di bosco misto dove in primavera cantano le tortore, e una pista erbosa tra ginestre, oliveti e i vigneti per cui Bolognano è noto.',
      waterDesc: 'Il Parco indica Bolognano come punto acqua; lungo il sentiero si passa accanto a una risorgiva. D’estate porta acqua per il cane.',
      dogNotes: DOGS_IT('A3'),
      startLabel: 'La fine di Via Neviera a Bolognano, dove parte il sentiero A3 del Parco della Majella',
      start: 'Parti da Bolognano, un paese sopra la valle dell’Orta ai piedi della Majella: alla fine di Via Neviera, presso un piccolo parcheggio, il sentiero parte a sinistra di un grosso edificio bianco.',
      sequence: 'La vecchia mulattiera costeggia l’acquedotto e i ruderi di antiche case in pietra, sale dolcemente, scende presso una risorgiva e risale tra macchie di bosco misto. Passa ai piedi del Colle Bianco su una pista erbosa tra le ginestre, poi diventa una carrareccia tra filari di roverelle, carpini e sorbi con oliveti e vigneti al di là, e una breve strada porta alle prime case di Musellaro, presso una piccola cappella con una targa in pietra della “Strada del Parco”. Torna per la stessa via.',
      switches: 'Il sentiero accanto all’edificio bianco in fondo a Via Neviera; l’acquedotto e le vecchie case in pietra; la risorgiva; la pista erbosa ai piedi del Colle Bianco; la carrareccia tra oliveti e vigneti; la cappella di Musellaro; ritorno per la stessa via.',
      hazards: [WILD_IT, 'Basso e scoperto tra campi e oliveti: caldo d’estate, quindi percorrilo presto o in primavera e autunno', 'L’ultimo tratto verso Musellaro è una breve strada: tieni il cane vicino'],
      more: { 'Bolognano': 'Bolognano', 'Musellaro': 'Musellaro', 'Via Neviera': 'Via Neviera', 'Colle Bianco': 'Colle Bianco', 'Orta': 'Orta', 'Strada del Parco': 'Strada del Parco', 'Majella': 'Majella', 'A3': 'A3' },
    },
  },
  {
    id: 'majella-c2-macchia-metola-majelletta',
    code: 'C2', rel: 9802078, slugPage: 'c2-da-macchia-metola-a-localita-maielletta',
    name: 'From Macchia Metola up Majella park path C2 past the stone huts to the Majelletta',
    slug: 'roccamorice-macchia-metola-sentiero-c2-majelletta',
    gloss: 'park path C2 of the Majella National Park, from the end of the road at Macchia Metola above Roccamorice up an old pastoral track past dry-stone shepherds’ huts and great clearance cairns, through fern slopes and beech woods to the Colle Remacinelle and over the high meadows to the Hotel Panorama on the Majelletta, and back the same way',
    pageName: 'C2 da Macchia Metola a località Maielletta',
    loop: false,
    quote: 'C2 - da Macchia Metola a località Maielletta · Località di inizio: Macchia Metola (Roccamorice) · Località di arrivo: Hotel Panorama (Majelletta) · Difficoltà escursionistica: E · Dislivello in salita: m. 760 circa · Lunghezza: km. 6,200 circa · Tempo di percorrenza: 2h.30’ circa · Punto acqua: Fonte “Tettone”',
    area: 'Roccamorice (Macchia Metola) – Colle Remacinelle – Majelletta (Majella National Park)',
    km1: 6.3, distance: 12.5, elevation: 778, hours: '5.75',
    comment: 'Communes: Roccamorice and Pretoro (the park rule, a lead on every path, is stricter than any commune rule). Park: Parco Nazionale della Majella; path C2 is on the park’s “Sentieri a 6 zampe” list (wholly outside zone A, dogs on a lead) and its page shows it open (Sentieri Aperti); the park gives E, 6.2 km, 760 m up, 2 h 30 one way. Roads: the walk starts at the end of the road to Macchia Metola (the park’s own directions: the turning off the road from Roccamorice to Passo Lanciano) and ends at the Hotel Panorama on the Majelletta. The park says the last stretch runs beside one of the ski runs of the Passo Lanciano – Majelletta ski area. The line is OSM hiking route C2 (relation 9802078), 6.3 km one way, chained with no gaps; the park’s KML track has the same two ends (within 15 m). Figures measured by ORMA (EU-DEM 25 m: 818 m at Macchia Metola to 1,596 m at the Majelletta; DIN 33466): 778 m of climb there and back, under the 810 m cap. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The end of the road at Macchia Metola above Roccamorice, where Majella park path C2 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Macchia Metola, above Roccamorice: on the road from Roccamorice up to Passo Lanciano, turn left for Macchia Metola and park at the end of the road, where the park’s signs for path C2 begin.',
      sequence: 'An old pastoral track climbs across bare, open grassland, the old sheep pastures of the northern Majella, lined with great cairns of stones cleared from the fields over the centuries and dotted with dry-stone shepherds’ huts. Higher up it crosses wide slopes of ferns and enters the beech woods, past the Fonte Tettone, a spring. Out of the woods near the Colle Remacinelle, it goes on over high meadows beside one of the ski runs of the Majelletta to the Hotel Panorama at about 1,600 m. Come back the same way.',
      switches: 'C2 signs at the end of the road at Macchia Metola; the old pastoral track past the cairns and stone huts; the fern slopes; the beech woods and the Fonte Tettone; the Colle Remacinelle; the meadows beside the ski run to the Hotel Panorama; back the same way.',
    },
    routeNumbers: 'Follow the park’s signs for path C2 from Macchia Metola to the Hotel Panorama on the Majelletta, and come back the same way.',
    shapeNote: 'Park path C2 runs one way, from Macchia Metola to the Majelletta (6.3 km). ORMA walks it there and back on the same path: 12.5 km with 778 m of climb, about 5 h 45, the length, climb and time measured by ORMA.',
    elevationText: 'Park path C2 one way: 6.3 km from Macchia Metola (about 820 m) to the Hotel Panorama on the Majelletta (about 1,600 m), grade E. There and back on the same path: 12.5 km with 778 m of climb in all, about 5 h 45, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: null, photoWanted: NOPHOTO,
    shade: 30, heat: 'moderate',
    hazards: [WILD, FLOCKS, 'A long climb of almost 800 m: open and exposed to sun and wind above the woods, so turn back in mist or storms', 'The last stretch runs beside a ski run: in the snow season the slopes belong to skiers, so walk it from late spring to autumn'],
    terrainType: 'Old pastoral track and mountain path',
    shadeDesc: 'Open on the pastures at the start and the meadows at the top; shaded in the beech woods in the middle.',
    terrainDesc: 'A long climb up the northern slopes of the Majella through one of the richest areas of dry-stone shepherds’ huts in the park: old sheep pastures with great clearance cairns, fern slopes and beech woods, then high meadows with views over the hills down to the Adriatic, to the Majelletta.',
    waterDesc: 'The park names the Fonte Tettone, a spring in the woods, as the water point on the way. Bring water for your dog for the open climb.',
    dogNotes: DOGS('C2'),
    tips: 'Start at the end of the road at Macchia Metola above Roccamorice: 6.3 km and almost 800 m up to the Majelletta, then the same way back, about 5 h 45 in all, measured by ORMA. A big day: start early and bring plenty of water.',
    desc: 'Majella park path C2 from Macchia Metola past the dry-stone shepherds’ huts and through the beech woods to the Majelletta: 12.5 km there and back with 778 m of climb, about 5 h 45.',
    sources: [PARK_RULE('C2'), NATIONAL],
    links: [SIXPAWS, CLOSED, NATIONAL_LINK],
    line: { guidefile: 'apennines-majella-1/osm-9802078.gpx', km: 12.5, ascent: 778, time: '5:45' },
    itName: 'Da Macchia Metola alla Majelletta tra le capanne in pietra, sentiero C2 del Parco della Majella',
    it: {
      gloss: 'il sentiero C2 del Parco Nazionale della Majella, dalla fine della strada a Macchia Metola sopra Roccamorice su per un’antica via pastorale oltre capanne in pietra a secco e grandi spietramenti, tra felceti e faggete fino al Colle Remacinelle e sui pratoni fino all’Hotel Panorama sulla Majelletta, e ritorno per la stessa via',
      desc: 'Il sentiero C2 del Parco della Majella da Macchia Metola oltre le capanne in pietra a secco e nella faggeta fino alla Majelletta: 12,5 km andata e ritorno con 778 m di dislivello, circa 5 h 45.',
      tips: 'Parti dalla fine della strada a Macchia Metola sopra Roccamorice: 6,3 km e quasi 800 m di salita fino alla Majelletta, poi ritorno per la stessa via, circa 5 h 45 in tutto, misurate da ORMA. Una giornata impegnativa: parti presto e porta molta acqua.',
      terrainType: 'Antica via pastorale e sentiero di montagna',
      shadeDesc: 'Scoperto sui pascoli all’inizio e sui pratoni in alto; all’ombra nella faggeta a metà.',
      terrainDesc: 'Una lunga salita sui versanti settentrionali della Majella in una delle zone del Parco più ricche di capanne in pietra a secco: antichi pascoli con grandi spietramenti, felceti e faggete, poi pratoni con viste sulle colline fino all’Adriatico, fino alla Majelletta.',
      waterDesc: 'Il Parco indica la Fonte Tettone, una sorgente nel bosco, come punto acqua lungo il percorso. Porta acqua per il cane per la salita allo scoperto.',
      dogNotes: DOGS_IT('C2'),
      startLabel: 'La fine della strada a Macchia Metola sopra Roccamorice, dove parte il sentiero C2 del Parco della Majella',
      start: 'Parti da Macchia Metola, sopra Roccamorice: sulla strada che da Roccamorice sale a Passo Lanciano svolta a sinistra per Macchia Metola e parcheggia alla fine della strada, dove iniziano i cartelli del Parco per il sentiero C2.',
      sequence: 'Un’antica via pastorale sale attraverso praterie brulle e spoglie, gli antichi pascoli della Majella settentrionale, fiancheggiata da grandi mucchi di pietre tolte dai campi nei secoli e punteggiata di capanne in pietra a secco dei pastori. Più in alto attraversa ampi felceti ed entra nella faggeta, oltre la Fonte Tettone, una sorgente. Uscita dal bosco vicino al Colle Remacinelle, prosegue sui pratoni accanto a una delle piste da sci della Majelletta fino all’Hotel Panorama, a circa 1.600 m. Torna per la stessa via.',
      switches: 'Cartelli C2 alla fine della strada a Macchia Metola; l’antica via pastorale oltre spietramenti e capanne in pietra; i felceti; la faggeta e la Fonte Tettone; il Colle Remacinelle; i pratoni accanto alla pista da sci fino all’Hotel Panorama; ritorno per la stessa via.',
      hazards: [WILD_IT, FLOCKS_IT, 'Una lunga salita di quasi 800 m: scoperta e esposta a sole e vento sopra il bosco, quindi torna indietro con nebbia o temporali', 'L’ultimo tratto corre accanto a una pista da sci: nella stagione della neve le piste sono degli sciatori, quindi percorrilo da tarda primavera all’autunno'],
      more: { 'Macchia Metola': 'Macchia Metola', 'Roccamorice': 'Roccamorice', 'Pretoro': 'Pretoro', 'Passo Lanciano': 'Passo Lanciano', 'Majelletta': 'Majelletta', 'Maielletta': 'Maielletta', 'Hotel Panorama': 'Hotel Panorama', 'Colle Remacinelle': 'Colle Remacinelle', 'Fonte Tettone': 'Fonte Tettone', 'Majella': 'Majella', 'Adriatic': 'Adriatico', 'C2': 'C2' },
    },
  },
  {
    id: 'majella-o2-rifugio-il-majo-bosco-di-sant-antonio',
    code: 'O2', rel: 9814777, slugPage: 'O2-da-Rifugio-Il-Majo-Cansano-a-Bosco-di-S-Antonio',
    name: 'From the Rifugio Il Majo through the beech woods to the Bosco di Sant’Antonio on Majella park path O2',
    slug: 'cansano-rifugio-il-majo-sentiero-o2-bosco-di-sant-antonio',
    gloss: 'park path O2 of the Majella National Park, a wide forest track from the Rifugio Il Majo above Cansano along a stream through a great beech wood, then across a long meadow past the Masseria Colabrese to the Valico di Sant’Antonio by the Bosco di Sant’Antonio, and back the same way',
    pageName: 'O2 da Rifugio Il Majo (Cansano) a Bosco di S. Antonio',
    loop: false,
    quote: 'O2 - da Rifugio Il Majo (Cansano) a Bosco di S. Antonio · Località di inizio: Rifugio il Majo (Cansano) · Località di arrivo: Bosco di S. Antonio · Difficoltà escursionistica: E · Dislivello in salita: 240 m. circa · Lunghezza: km. 3,300 circa · Tempo di percorrenza: 1 h. 00’ circa · Punti acqua: fontanile c/o rifugio il Majo - Masseria Colabrese',
    area: 'Cansano (Rifugio Il Majo) – Masseria Colabrese – Valico di Sant’Antonio (Majella National Park)',
    km1: 3.3, distance: 6.6, elevation: 218, hours: '2.25',
    comment: 'Communes: Cansano and Pescocostanzo (the park rule, a lead on every path, is stricter than any commune rule). Park: Parco Nazionale della Majella; path O2 is on the park’s “Sentieri a 6 zampe” list (wholly outside zone A, dogs on a lead) and its page shows it open (Sentieri Aperti); the park gives E, 3.3 km, 240 m up, 1 h one way, and calls it suitable for everyone. Roads: the walk starts at the Rifugio Il Majo above Cansano and ends at the Valico di Sant’Antonio, where it meets the SP55 (the park: a track beside the SP55 across the meadow before the pass); the walk does not follow the road. The line is OSM hiking route O2 (relation 9814777), 3.3 km one way, chained with no gaps and drawn from the Rifugio Il Majo; the park’s KML track has the same two ends (within 25 m). Figures measured by ORMA (EU-DEM 25 m: 1,129 m at the Rifugio Il Majo to 1,325 m at the pass; DIN 33466). No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The Rifugio Il Majo above Cansano, where Majella park path O2 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Rifugio Il Majo, a mountain hut in the woods above Cansano, in the south of the Majella National Park; there is a drinking trough by the hut. The park’s signs for path O2 start there.',
      sequence: 'A wide, well-marked forest track heads south along a small stream in the shade of a great beech wood; in a few places the ground is washed out or churned by wild boar, so watch your step. After about half an hour the track gives way to a trail across a long, narrow meadow beside the SP55, with the slopes of Monte Rotella on the right and the Bosco di Sant’Antonio on the left. Past the Masseria Colabrese, where path T4 turns off, the trail reaches the Valico di Sant’Antonio at about 1,330 m. Come back the same way.',
      switches: 'O2 signs at the Rifugio Il Majo; the forest track along the stream through the beech wood; the long meadow beside the SP55; the Masseria Colabrese and the T4 turning; the Valico di Sant’Antonio; back the same way.',
    },
    routeNumbers: 'Follow the park’s signs for path O2 from the Rifugio Il Majo to the Valico di Sant’Antonio, and come back the same way.',
    shapeNote: 'Park path O2 runs one way, from the Rifugio Il Majo to the Valico di Sant’Antonio (3.3 km). ORMA walks it there and back on the same path: 6.6 km with 218 m of climb, about 2 h 15, the length, climb and time measured by ORMA.',
    elevationText: 'Park path O2 one way: 3.3 km from the Rifugio Il Majo (about 1,130 m) to the Valico di Sant’Antonio (about 1,325 m), grade E. There and back on the same path: 6.6 km with 218 m of climb in all, about 2 h 15, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: null, photoWanted: NOPHOTO,
    shade: 55, heat: 'low',
    hazards: [WILD, FLOCKS, 'Near the pass the trail runs beside the SP55: keep your dog on a short lead there'],
    terrainType: 'Forest track and meadow trail',
    shadeDesc: 'Shaded in the beech wood for the first half; open across the meadow to the pass.',
    terrainDesc: 'An easy walk the park recommends for everyone: a wide forest track along a stream through a great beech wood above Cansano, where wolves and Marsican bears roam, then a long meadow between Monte Rotella and the Bosco di Sant’Antonio to the Valico di Sant’Antonio.',
    waterDesc: 'The park names two water points: the drinking trough by the Rifugio Il Majo at the start and the Masseria Colabrese near the pass; the track also follows a small stream through the woods.',
    dogNotes: DOGS('O2'),
    tips: 'Start at the Rifugio Il Majo above Cansano: 3.3 km and about 200 m up to the Valico di Sant’Antonio, then the same way back, about 2 h 15 in all, measured by ORMA. Shady, with water at both ends: good from summer to late autumn.',
    desc: 'Majella park path O2 from the Rifugio Il Majo through a great beech wood and across a long meadow to the Valico di Sant’Antonio: 6.6 km there and back with 218 m of climb, about 2 h 15.',
    sources: [PARK_RULE('O2'), NATIONAL],
    links: [SIXPAWS, CLOSED, NATIONAL_LINK],
    line: { guidefile: 'apennines-majella-1/osm-9814777.gpx', km: 6.6, ascent: 218, time: '2:15' },
    itName: 'Dal Rifugio Il Majo al Bosco di Sant’Antonio nella faggeta, sentiero O2 del Parco della Majella',
    it: {
      gloss: 'il sentiero O2 del Parco Nazionale della Majella, una larga strada forestale dal Rifugio Il Majo sopra Cansano lungo un torrentello in una grande faggeta, poi attraverso un lungo pascolo oltre la Masseria Colabrese fino al Valico di Sant’Antonio presso il Bosco di Sant’Antonio, e ritorno per la stessa via',
      desc: 'Il sentiero O2 del Parco della Majella dal Rifugio Il Majo in una grande faggeta e attraverso un lungo pascolo fino al Valico di Sant’Antonio: 6,6 km andata e ritorno con 218 m di dislivello, circa 2 h 15.',
      tips: 'Parti dal Rifugio Il Majo sopra Cansano: 3,3 km e circa 200 m di salita fino al Valico di Sant’Antonio, poi ritorno per la stessa via, circa 2 h 15 in tutto, misurate da ORMA. All’ombra e con acqua a entrambe le estremità: bello dall’estate al tardo autunno.',
      terrainType: 'Strada forestale e traccia nel pascolo',
      shadeDesc: 'All’ombra nella faggeta per la prima metà; scoperto attraverso il pascolo fino al valico.',
      terrainDesc: 'Una camminata facile che il Parco consiglia a tutti: una larga strada forestale lungo un torrentello in una grande faggeta sopra Cansano, dove vivono il lupo e l’orso marsicano, poi un lungo pascolo tra il Monte Rotella e il Bosco di Sant’Antonio fino al Valico di Sant’Antonio.',
      waterDesc: 'Il Parco indica due punti acqua: il fontanile presso il Rifugio Il Majo alla partenza e la Masseria Colabrese vicino al valico; la strada segue anche un torrentello nel bosco.',
      dogNotes: DOGS_IT('O2'),
      startLabel: 'Il Rifugio Il Majo sopra Cansano, dove parte il sentiero O2 del Parco della Majella',
      start: 'Parti dal Rifugio Il Majo, un rifugio nel bosco sopra Cansano, nel sud del Parco Nazionale della Majella; accanto al rifugio c’è un fontanile. Lì iniziano i cartelli del Parco per il sentiero O2.',
      sequence: 'Una strada sterrata ampia e ben segnata procede verso sud lungo un torrentello all’ombra di una grande faggeta; in qualche tratto il fondo è franato o segnato dal passaggio dei cinghiali, quindi fai attenzione. Dopo circa mezz’ora la sterrata lascia il posto a una traccia attraverso un lungo e stretto pascolo accanto alla SP55, con i versanti del Monte Rotella a destra e il Bosco di Sant’Antonio a sinistra. Oltre la Masseria Colabrese, dove si stacca il sentiero T4, la traccia raggiunge il Valico di Sant’Antonio a circa 1.330 m. Torna per la stessa via.',
      switches: 'Cartelli O2 al Rifugio Il Majo; la strada forestale lungo il torrentello nella faggeta; il lungo pascolo accanto alla SP55; la Masseria Colabrese e il bivio del T4; il Valico di Sant’Antonio; ritorno per la stessa via.',
      hazards: [WILD_IT, FLOCKS_IT, 'Vicino al valico la traccia corre accanto alla SP55: lì tieni il cane al guinzaglio corto'],
      more: { 'Rifugio Il Majo': 'Rifugio Il Majo', 'Cansano': 'Cansano', 'Pescocostanzo': 'Pescocostanzo', 'Bosco di Sant’Antonio': 'Bosco di Sant’Antonio', 'Valico di Sant’Antonio': 'Valico di Sant’Antonio', 'Masseria Colabrese': 'Masseria Colabrese', 'Monte Rotella': 'Monte Rotella', 'SP55': 'SP55', 'Majella': 'Majella', 'T4': 'T4', 'O2': 'O2' },
    },
  },
];

for (const walk of walks) {
  walk.page = PAGE(walk.slugPage);
  walk.links = [{ label: `Parco Nazionale della Majella: path ${walk.pageName}`, url: walk.page }, ...walk.links,
    { label: `OpenStreetMap hiking route ${walk.code} (relation ${walk.rel}), the park path’s line`, url: REL(walk.rel) }];
}

module.exports = {
  batch: 'Apennines batch 3 (Majella National Park, paths open to dogs)',
  at: '2026-12-10T22:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the Parco Nazionale della Majella on its own website (one page per park path, with the park’s KML track)',
    publisher: 'Parco Nazionale della Majella (Ente Parco)',
    operator: 'Parco Nazionale della Majella',
    authority: 'Ente Parco Nazionale della Majella, which numbers, signs and keeps the path',
    tag: 'park authority',
    name: 'Parco Nazionale della Majella',
    oneWayNote: 'and the park gives the one-way length, climb and time only, so the round trip’s length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `Parco Nazionale della Majella, path ${w.pageName}`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the park path’s line`,
    linkLabel: w => `Park path ${w.pageName} (Parco Nazionale della Majella)`,
    header: () => 'new-trail Apennines, Majella National Park batch 1',
  },
  countNote: 'with the first Majella walks, on park paths the Majella National Park opens to dogs on a lead: Bolognano, Macchia Metola and the Rifugio Il Majo.',
  walks,
};

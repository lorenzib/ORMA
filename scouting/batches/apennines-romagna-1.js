// Apennines batch 14 (Romagna Apennines: Monte Comero and Monte Fumaiolo above the Savio valley, and the Tramazzo valley).
// Screened 12 December 2026 from the OSM hiking routes of the Romagna Apennines (operators CAI Cesena, CAI Faenza, Fumaiolo
// Sentieri). Dog rules: no park or Natura 2000 dog clause on 153, 179A and 119A (erareas.py; 119A crosses IT4080015, which has
// none), so the national lead rule applies; 565 is in the Foreste Casentinesi National Park (lead, outside zone A) and the
// Acquacheta Natura 2000 site (lead). Each line is the path's own OSM route relation, chained and drawn from the road end
// (565 reversed); length, climb and time measured by ORMA (EU-DEM 25 m, DIN 33466), there and back. No photos: map picture.
// Held: 105 (measured as a loop; figures unclear), 433 Prato Bovi (shares its top with 565), VBT loops, and the Faenza
// paths on the Tuscan side (Marradi, Crespino, Gamogna, Casaglia: Tuscan Natura 2000 dog rules not checked yet).
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const PARK_PAGE = { label: 'Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna, “Escursioni nel parco” (dogs on a lead)', url: 'https://www.parcoforestecasentinesi.it/it/news/escursioni-nel-parco' };
const PARK_RULE = 'Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna: dogs on a lead in the park (park page “Escursioni nel parco”); zone A (Sasso Fratino, La Pietra, Monte Falco) only with the park’s authorisation (Piano del Parco, NTA art. 6 c. 2); the path stays outside zone A';
const NATIONAL = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried; the park’s rule (a lead everywhere) is the stricter one';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const LEAD = 'Keep your dog on a short lead near flocks, other walkers and the villages, as the national dog ordinance asks in public places.';
const LEAD_IT = 'Tieni il cane al guinzaglio corto vicino alle greggi, agli altri escursionisti e nei paesi, come chiede l’ordinanza nazionale sui cani nei luoghi pubblici.';
const N2000_ACQ = { label: 'Regione Emilia-Romagna, Misure di conservazione dei siti Natura 2000 (BURERT n. 87 of 25 March 2024), Allegato 3: site-specific measures', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/n-87-del-25-03-2024-parte-seconda/misure-di-conservazione-dei-siti-natura-2000/allegato-3' };
const N2000_ACQ_RULE = 'Regione Emilia-Romagna, Natura 2000 site IT4080002 “Acquacheta”, site-specific measures (BURERT n. 87 of 25 March 2024, Allegato 3): “Obbligo di conduzione dei cani al guinzaglio”';
const NATIONAL_ONLY = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried';
const DOGS = 'Keep your dog on a lead for the whole walk: the Foreste Casentinesi National Park asks for dogs on a lead everywhere in the park. Stay on the path.';
const DOGS_IT = 'Tieni il cane al guinzaglio per tutta la camminata: il Parco Nazionale delle Foreste Casentinesi chiede di tenere i cani al guinzaglio in tutto il parco. Resta sul sentiero.';
const WILD = 'Wolves, red deer, fallow deer, roe deer and wild boar live in these forests: keep your dog on a short lead and never let it chase wildlife';
const WILD_IT = 'In queste foreste vivono lupi, cervi, daini, caprioli e cinghiali: tieni il cane al guinzaglio corto e non lasciarlo mai inseguire gli animali selvatici';
const NOPHOTO = 'no Commons photo within 60 m of the line that shows the walk under a licence ORMA can use without a further check, and no Mapillary image within 20 m (checked 11 Dec 2026)';

const walks = [
  {
    id: 'romagna-153-lago-pontini-monte-comero', code: '153', rel: 9741060, op: 'CAI Cesena', park: false,
    name: 'From the Lago Pontini up CAI path 153 through the forest to the top of Monte Comero',
    slug: 'bagno-di-romagna-lago-pontini-sentiero-153-monte-comero',
    gloss: 'CAI path 153 in the Romagna Apennines, from the Lago Pontini above San Piero in Bagno up woodland paths and tracks past old farmsteads to the top of Monte Comero, and back the same way',
    pageName: '153 Lago Pontini – Monte Comero',
    quote: 'OSM route 153 · from Lago Pontini to Monte Comero · operator CAI Cesena / Fumaiolo Sentieri',
    area: 'Lago Pontini – Monte Comero (Bagno di Romagna, upper Savio valley)',
    km1: 5.3, distance: 10.6, elevation: 609, hours: '4.627', time: '4:40',
    comment: 'No park; no Natura 2000 site on the line (erareas.py). Line: OSM relation 9741060 (CAI 153, operator CAI Cesena / Fumaiolo Sentieri), 5.30 km chained, from the Lago Pontini. Measured by ORMA, EU-DEM 25 m: 755 m at the Lago Pontini to 1,358 m on Monte Comero, 609/0 m up and down one way; there and back 10.6 km, 609 m, DIN 4 h 38. Roads: none; the road is about 170 m from the start, by the Trattoria Il Caminetto. Ground: path 4.4 km, tracks 0.9 km. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The Lago Pontini above San Piero in Bagno, where CAI path 153 starts',
    start: 'Start at the Lago Pontini, a small lake with a trattoria on the slopes above San Piero in Bagno in the upper Savio valley, where CAI path 153 starts.',
    sequence: 'Path 153 climbs steadily from the Lago Pontini on woodland paths and tracks past the old farmsteads of Rivoloni and Cà Poggio Piccioni, past La Croce and Ronco dell’Asino, to the top of Monte Comero, at about 1,360 m. Come back the same way.',
    switches: 'CAI 153 signs at the Lago Pontini; Rivoloni; Cà Poggio Piccioni; La Croce; Ronco dell’Asino; the top of Monte Comero; back the same way.',
    routeNumbers: 'Start at the Lago Pontini and follow the CAI 153 signs up through the woods past Rivoloni, La Croce and Ronco dell’Asino to the top of Monte Comero, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'A long climb of about 600 m: carry water for your dog'], terrainType: 'Woodland path and track',
    shadeDesc: 'Shaded almost all the way in the woods.',
    terrainDesc: 'A long, steady woodland climb from a small lake above San Piero in Bagno to Monte Comero, the highest top of the hills between the Savio and the Bidente.',
    waterDesc: 'The Lago Pontini at the start; OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start at the Lago Pontini: 5.3 km and about 600 m up to Monte Comero, then the same way back, about 4 h 40 in all, measured by ORMA.',
    desc: 'CAI path 153 from the Lago Pontini through the forest to the top of Monte Comero: 10.6 km there and back with 609 m of climb, about 4 h 40.',
    it: {
      itName: 'Dal Lago Pontini alla cima del Monte Comero, sentiero CAI 153',
      gloss: 'il sentiero CAI 153 dell’Appennino romagnolo, dal Lago Pontini sopra San Piero in Bagno su sentieri e carrarecce nel bosco oltre vecchi poderi fino alla cima del Monte Comero, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 153 dal Lago Pontini nel bosco fino alla cima del Monte Comero: 10,6 km andata e ritorno con 609 m di dislivello, circa 4 h 40.',
      tips: 'Parti dal Lago Pontini: 5,3 km e circa 600 m di salita fino al Monte Comero, poi ritorno per la stessa via, circa 4 h 40 in tutto, misurate da ORMA.',
      terrainType: 'Sentiero nel bosco e carrareccia',
      shadeDesc: 'All’ombra del bosco quasi per tutto il percorso.',
      terrainDesc: 'Una lunga salita costante nel bosco da un piccolo lago sopra San Piero in Bagno fino al Monte Comero, la cima più alta tra il Savio e il Bidente.',
      waterDesc: 'Il Lago Pontini alla partenza; OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Il Lago Pontini sopra San Piero in Bagno, dove parte il sentiero CAI 153',
      start: 'Parti dal Lago Pontini, piccolo lago con una trattoria sui pendii sopra San Piero in Bagno in alta valle del Savio, dove parte il sentiero CAI 153.',
      sequence: 'Il sentiero 153 sale con costanza dal Lago Pontini su sentieri e carrarecce nel bosco oltre i vecchi poderi di Rivoloni e Cà Poggio Piccioni, oltre La Croce e Ronco dell’Asino, fino alla cima del Monte Comero, a circa 1.360 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 153 al Lago Pontini; Rivoloni; Cà Poggio Piccioni; La Croce; Ronco dell’Asino; la cima del Monte Comero; ritorno per la stessa via.',
      hz: ['WILD', 'Una lunga salita di circa 600 m: porta acqua per il cane'],
      more: { 'Lago Pontini': 'Lago Pontini', 'Monte Comero': 'Monte Comero', 'San Piero in Bagno': 'San Piero in Bagno', 'Bagno di Romagna': 'Bagno di Romagna', 'Rivoloni': 'Rivoloni', 'Cà Poggio Piccioni': 'Cà Poggio Piccioni', 'La Croce': 'La Croce', 'Ronco dell’Asino': 'Ronco dell’Asino', 'Savio': 'Savio', 'Bidente': 'Bidente', '153': '153' },
    },
  },
  {
    id: 'romagna-179a-riti-villa-di-sant-alessio', code: '179A', rel: 10686020, op: 'Fumaiolo Sentieri', park: false,
    name: 'From Riti di Sotto up path 179A on forest tracks towards Villa di Sant’Alessio',
    slug: 'bagno-di-romagna-riti-sentiero-179a-villa-di-sant-alessio',
    gloss: 'path 179A in the Romagna Apennines above Bagno di Romagna, from the road below Riti di Sotto up forest tracks past Riti di Sopra and La Strada towards Villa di Sant’Alessio, and back the same way',
    pageName: '179A Percorso 179 – SP137',
    quote: 'OSM route 179A · from Percorso 179 to SP137 · operator Fumaiolo Sentieri · distance 2.3 km',
    area: 'Riti – Villa di Sant’Alessio (Bagno di Romagna, upper Savio valley)',
    km1: 2.6, distance: 5.1, elevation: 342, hours: '2.456', time: '2:30',
    comment: 'No park; no Natura 2000 site on the line (erareas.py). Line: OSM relation 10686020 (path 179A, operator Fumaiolo Sentieri, distance tag 2.3 km), 2.55 km chained, from the road below Riti di Sotto. Measured by ORMA, EU-DEM 25 m: 597 m at the start to 871 m at the top, 304/37 m up and down one way; there and back 5.1 km, 342 m, DIN 2 h 27. Roads: none beyond the road at the start. Ground: tracks 2.35 km, path 0.2 km. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The road below Riti di Sotto above Bagno di Romagna, where path 179A starts',
    start: 'Start on the road below Riti di Sotto in the hills above Bagno di Romagna, where path 179A leaves the road.',
    sequence: 'Path 179A climbs on forest tracks past Riti di Sotto and Riti di Sopra, past La Strada and the Val di Scalpello, steadily up through the woods towards Villa di Sant’Alessio, to its top end at about 870 m. Come back the same way.',
    switches: 'Path 179A signs on the road below Riti di Sotto; Riti di Sotto and Riti di Sopra; La Strada; the Val di Scalpello; the top end near Villa di Sant’Alessio; back the same way.',
    routeNumbers: 'Start on the road below Riti di Sotto and follow the signs for path 179A up the forest tracks past Riti di Sopra and La Strada to its top end near Villa di Sant’Alessio, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'The start is by the road: keep your dog close there'], terrainType: 'Forest track',
    shadeDesc: 'Shaded all the way in the woods.',
    terrainDesc: 'A short, steady climb on forest tracks through the woods above Bagno di Romagna past old hamlets.',
    waterDesc: 'OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start below Riti di Sotto: 2.6 km and about 300 m up the forest tracks, then the same way back, about 2 h 30 in all, measured by ORMA.',
    desc: 'Path 179A from Riti di Sotto up forest tracks towards Villa di Sant’Alessio: 5.1 km there and back with 342 m of climb, about 2 h 30.',
    it: {
      itName: 'Da Riti di Sotto verso Villa di Sant’Alessio, sentiero 179A',
      gloss: 'il sentiero 179A dell’Appennino romagnolo sopra Bagno di Romagna, dalla strada sotto Riti di Sotto su piste forestali oltre Riti di Sopra e La Strada verso Villa di Sant’Alessio, e ritorno per la stessa via',
      desc: 'Il sentiero 179A da Riti di Sotto su piste forestali verso Villa di Sant’Alessio: 5,1 km andata e ritorno con 342 m di dislivello, circa 2 h 30.',
      tips: 'Parti sotto Riti di Sotto: 2,6 km e circa 300 m di salita sulle piste forestali, poi ritorno per la stessa via, circa 2 h 30 in tutto, misurate da ORMA.',
      terrainType: 'Pista forestale',
      shadeDesc: 'All’ombra del bosco per tutto il percorso.',
      terrainDesc: 'Una salita breve e costante su piste forestali nei boschi sopra Bagno di Romagna, oltre vecchie frazioni.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'La strada sotto Riti di Sotto sopra Bagno di Romagna, dove parte il sentiero 179A',
      start: 'Parti dalla strada sotto Riti di Sotto, sulle colline sopra Bagno di Romagna, dove il sentiero 179A lascia la strada.',
      sequence: 'Il sentiero 179A sale su piste forestali oltre Riti di Sotto e Riti di Sopra, oltre La Strada e la Val di Scalpello, con costanza nel bosco verso Villa di Sant’Alessio, fino alla sua fine a circa 870 m. Torna per la stessa via.',
      switches: 'Cartelli del sentiero 179A sulla strada sotto Riti di Sotto; Riti di Sotto e Riti di Sopra; La Strada; la Val di Scalpello; la fine del sentiero presso Villa di Sant’Alessio; ritorno per la stessa via.',
      hz: ['WILD', 'La partenza è sulla strada: lì tieni il cane vicino'],
      more: { 'Riti di Sotto': 'Riti di Sotto', 'Riti di Sopra': 'Riti di Sopra', 'Riti di sopra': 'Riti di sopra', 'La Strada': 'La Strada', 'Val di Scalpello': 'Val di Scalpello', 'Villa di Sant’Alessio': 'Villa di Sant’Alessio', "Villa di Sant'Alessio": "Villa di Sant'Alessio", 'Bagno di Romagna': 'Bagno di Romagna', 'SP137': 'SP137', '179A': '179A', '179': '179' },
    },
  },
  {
    id: 'romagna-119a-falera-balze', code: '119A', rel: 10269569, op: 'Fumaiolo Sentieri', park: false,
    name: 'From Falera down path 119A through the woods under Monte Fumaiolo to path 119',
    slug: 'verghereto-falera-sentiero-119a',
    gloss: 'path 119A in the Romagna Apennines under Monte Fumaiolo, from the hamlet of Falera by its old convent down forest tracks and a path through the woods past Cava to the junction with path 119, and back the same way',
    pageName: '119A Falera – Percorso 119',
    quote: 'OSM route 119A · from Percorso 119 to Falera · operator Fumaiolo Sentieri · distance 3.8 km',
    area: 'Falera – Percorso 119 (Verghereto, upper Savio valley under Monte Fumaiolo)',
    km1: 3.7, distance: 7.4, elevation: 377, hours: '2.989', time: '3:00',
    comment: 'Natura 2000 site IT4080015 Castel di Colorio, Alto Tevere (about 1.9 km of the walk): no dog clause in its site measures; no park. Line: OSM relation 10269569 (path 119A, operator Fumaiolo Sentieri, distance tag 3.8 km), 3.68 km chained, from Falera. Measured by ORMA, EU-DEM 25 m: 1,025 m at Falera, 713 m at the 119 junction, 37/340 m up and down one way (down first); there and back 7.4 km, 377 m, DIN 2 h 59. Roads: none beyond the lane at the start. Ground: tracks 2.4 km, path 1.2 km. OSM: drinking water and a bench at Falera. Shade 89% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The hamlet of Falera by the old convent square, where path 119A starts',
    start: 'Start in Falera, a hamlet under Monte Fumaiolo in the upper Savio valley, by the little square of the old convent and its fountain, where path 119A starts.',
    sequence: 'Path 119A leaves Falera and drops on forest tracks and a path through the woods, past Cava and the slopes towards Balze, down to the junction with path 119, at about 710 m. Come back the same way, climbing back up to Falera.',
    switches: 'Path 119A signs by the convent square in Falera; the forest tracks down through the woods; Cava; the 119 junction; back the same way, uphill.',
    routeNumbers: 'Start by the convent square in Falera and follow the signs for path 119A down the forest tracks past Cava to the junction with path 119, then come back the same way, uphill to Falera.',
    shade: 89, heat: 'low', hz: ['WILD', 'The way out is downhill and the way back climbs about 340 m: keep some energy for the return'], terrainType: 'Forest track and path',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A woodland walk from a quiet hamlet under Monte Fumaiolo, near the springs of the Tiber, down into the valley and back up.',
    waterDesc: 'A fountain at Falera at the start; OSM maps none on the path.',
    tips: 'Start in Falera: 3.7 km down through the woods to the 119 junction, then back up the same way, about 3 h in all, measured by ORMA. The climb comes at the end.',
    desc: 'Path 119A from Falera under Monte Fumaiolo down through the woods to path 119 and back: 7.4 km with 377 m of climb, about 3 h.',
    it: {
      itName: 'Da Falera nei boschi sotto il Monte Fumaiolo, sentiero 119A',
      gloss: 'il sentiero 119A dell’Appennino romagnolo sotto il Monte Fumaiolo, dalla frazione di Falera presso l’antico convento giù per piste forestali e un sentiero nel bosco oltre Cava fino al bivio con il sentiero 119, e ritorno per la stessa via',
      desc: 'Il sentiero 119A da Falera sotto il Monte Fumaiolo giù nel bosco fino al sentiero 119 e ritorno: 7,4 km con 377 m di dislivello, circa 3 h.',
      tips: 'Parti da Falera: 3,7 km in discesa nel bosco fino al bivio con il 119, poi risali per la stessa via, circa 3 h in tutto, misurate da ORMA. La salita è alla fine.',
      terrainType: 'Pista forestale e sentiero',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una camminata nel bosco da una tranquilla frazione sotto il Monte Fumaiolo, vicino alle sorgenti del Tevere, giù nella valle e ritorno in salita.',
      waterDesc: 'Una fontana a Falera alla partenza; OSM non ne segna lungo il sentiero.',
      startLabel: 'La frazione di Falera presso la piazzetta dell’antico convento, dove parte il sentiero 119A',
      start: 'Parti da Falera, frazione sotto il Monte Fumaiolo in alta valle del Savio, presso la piazzetta dell’antico convento e la sua fontana, dove parte il sentiero 119A.',
      sequence: 'Il sentiero 119A lascia Falera e scende su piste forestali e un sentiero nel bosco, oltre Cava e i pendii verso Balze, fino al bivio con il sentiero 119, a circa 710 m. Torna per la stessa via, risalendo fino a Falera.',
      switches: 'Cartelli del sentiero 119A presso la piazzetta del convento a Falera; le piste forestali in discesa nel bosco; Cava; il bivio con il 119; ritorno per la stessa via, in salita.',
      hz: ['WILD', 'L’andata è in discesa e il ritorno sale di circa 340 m: tieni energie per il rientro'],
      more: { 'Falera': 'Falera', 'Monte Fumaiolo': 'Monte Fumaiolo', 'Fumaiolo': 'Fumaiolo', 'Cava': 'Cava', 'Balze': 'Balze', 'Piazzetta del Convento': 'Piazzetta del Convento', 'Tevere': 'Tevere', 'Tiber': 'Tevere', 'Savio': 'Savio', 'Verghereto': 'Verghereto', '119A': '119A', '119': '119' },
    },
  },
  {
    id: 'romagna-565-scarzana-gigante-del-tramazzo', code: '565', rel: 4030049, op: 'CAI Faenza', park: true,
    name: 'From Scarzana in the Tramazzo valley up CAI path 565 past the Gigante del Tramazzo to the ridge',
    slug: 'tredozio-scarzana-sentiero-565-gigante-del-tramazzo',
    gloss: 'CAI path 565 in the Foreste Casentinesi National Park, from Scarzana on the Tramazzo valley road up a mountain path through the forest past Ca’ Giovannetti and the Gigante del Tramazzo, a giant old tree, to the ridge road at the junction with path 553, and back the same way',
    pageName: '565 SP 86 – Ca’ Giovannetti – Ca’ Valdanda – Percorso 553',
    quote: 'REER CAIFNZHRAR5650 · SP 86 - Percorso 553 · SP 86 - Ca\' Giovannetti - Ca\' Valdanda - Percorso 553 · Difficoltà: E · Lunghezza: 4455 m · Dislivello salita/discesa: 112/479 m · Gestore: CAI Faenza',
    area: 'Scarzana – Gigante del Tramazzo (Tredozio, Foreste Casentinesi)',
    km1: 4.4, distance: 8.8, elevation: 424, hours: '3.462', time: '3:30',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead), outside zone A (zonecheck.py); Natura 2000 site IT4080002 Acquacheta, whose measures require dogs on a lead (“Obbligo di conduzione dei cani al guinzaglio”, BURERT 87/2024, Allegato 3). Line: OSM relation 4030049 (CAI 565, operator CAI Faenza), 4.39 km chained, reversed to start at Scarzana on the Tramazzo road; the register (REER CAIFNZHRAR5650) gives 4,455 m and 112/479 m. Measured by ORMA, EU-DEM 25 m: 582 m at Scarzana to 940 m at the ridge, 391/33 m up and down from Scarzana; there and back 8.78 km, 424 m, DIN 3 h 28. Roads: none beyond the Tramazzo road at the start. Ground: mountain path 4.3 km. OSM: the Gigante del Tramazzo tree at about 2.3 km from Scarzana. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'Scarzana on the Tramazzo valley road above Tredozio, where CAI path 565 starts',
    start: 'Start at Scarzana, a hamlet on the road up the Tramazzo valley above Tredozio, on the Romagna side of the Foreste Casentinesi park, where CAI path 565 leaves the road.',
    sequence: 'Path 565 climbs from Scarzana on a mountain path through the forest past Ca’ Giovannetti and the Gigante del Tramazzo, a huge old tree, past Casa Valdanda and Pian Dragoni, to the ridge road (SP86) at the junction with path 553, at about 940 m. Come back the same way.',
    switches: 'CAI 565 signs at Scarzana on the Tramazzo road; Ca’ Giovannetti; the Gigante del Tramazzo; Casa Valdanda; Pian Dragoni; the SP86 and the 553 junction; back the same way.',
    routeNumbers: 'Start at Scarzana on the Tramazzo road and follow the CAI 565 signs up through the forest past Ca’ Giovannetti and the Gigante del Tramazzo to the ridge and the 553 junction, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'A steady climb of about 390 m: go at your dog’s pace'], terrainType: 'Mountain path',
    shadeDesc: 'Shaded all the way in the forest.',
    terrainDesc: 'A steady forest climb from the quiet Tramazzo valley past one of the park’s giant trees to the ridge between the Tramazzo and the Acquacheta.',
    waterDesc: 'OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start at Scarzana: 4.4 km and about 390 m up past the Gigante del Tramazzo to the ridge, then the same way back, about 3 h 30 in all, measured by ORMA. The giant tree is a good halfway goal.',
    desc: 'CAI path 565 from Scarzana in the Tramazzo valley past the Gigante del Tramazzo to the ridge: 8.8 km there and back with 424 m of climb, about 3 h 30.',
    it: {
      itName: 'Da Scarzana al Gigante del Tramazzo e al crinale, sentiero CAI 565',
      gloss: 'il sentiero CAI 565 nel Parco Nazionale delle Foreste Casentinesi, da Scarzana sulla strada della valle del Tramazzo su un sentiero di montagna nella foresta oltre Ca’ Giovannetti e il Gigante del Tramazzo, un albero monumentale, fino alla strada di crinale al bivio con il sentiero 553, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 565 da Scarzana in valle del Tramazzo oltre il Gigante del Tramazzo fino al crinale: 8,8 km andata e ritorno con 424 m di dislivello, circa 3 h 30.',
      tips: 'Parti da Scarzana: 4,4 km e circa 390 m di salita oltre il Gigante del Tramazzo fino al crinale, poi ritorno per la stessa via, circa 3 h 30 in tutto, misurate da ORMA. L’albero monumentale è una buona meta a metà strada.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'All’ombra della foresta per tutto il percorso.',
      terrainDesc: 'Una salita costante nella foresta dalla tranquilla valle del Tramazzo oltre uno degli alberi monumentali del parco fino al crinale tra il Tramazzo e l’Acquacheta.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Scarzana sulla strada della valle del Tramazzo sopra Tredozio, dove parte il sentiero CAI 565',
      start: 'Parti da Scarzana, frazione sulla strada che sale la valle del Tramazzo sopra Tredozio, sul versante romagnolo del parco delle Foreste Casentinesi, dove il sentiero CAI 565 lascia la strada.',
      sequence: 'Il sentiero 565 sale da Scarzana su un sentiero di montagna nella foresta oltre Ca’ Giovannetti e il Gigante del Tramazzo, un enorme albero secolare, oltre Casa Valdanda e Pian Dragoni, fino alla strada di crinale (SP86) al bivio con il sentiero 553, a circa 940 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 565 a Scarzana sulla strada del Tramazzo; Ca’ Giovannetti; il Gigante del Tramazzo; Casa Valdanda; Pian Dragoni; la SP86 e il bivio con il 553; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita costante di circa 390 m: segui il ritmo del cane'],
      more: { 'Scarzana': 'Scarzana', 'Tramazzo': 'Tramazzo', 'Gigante del Tramazzo': 'Gigante del Tramazzo', 'Ca’ Giovannetti': 'Ca’ Giovannetti', "Ca' Giovannetti": "Ca' Giovannetti", 'Casa Valdanda': 'Casa Valdanda', "Ca' Valdanda": "Ca' Valdanda", 'Pian Dragoni': 'Pian Dragoni', 'Tredozio': 'Tredozio', 'Acquacheta': 'Acquacheta', 'SP86': 'SP86', 'SP 86': 'SP 86', '565': '565', '553': '553' },
    },
  },
];

const HZ = { WILD };
const HZ_IT = { WILD: WILD_IT };
for (const w of walks) {
  const it = w.it;
  w.loop = false;
  w.page = REL(w.rel);
  w.guidance = { mode: 'landmarks', start: w.start, sequence: w.sequence, switches: w.switches };
  w.shapeNote = `${w.op.startsWith('CAI') ? 'CAI path' : w.op.startsWith('Comune') ? 'Path' : 'Park path'} ${w.code} runs one way (${w.km1} km). ORMA walks it there and back on the same path: ${w.distance} km with ${w.elevation} m of climb, about ${w.time.replace(':', ' h ')}, the length, climb and time measured by ORMA.`;
  w.elevationText = `${w.op.startsWith('CAI') ? 'CAI path' : w.op.startsWith('Comune') ? 'Path' : 'Park path'} ${w.code} there and back on the same path: ${w.distance} km with ${w.elevation} m of climb in all (up and down added), about ${w.time.replace(':', ' h ')}, measured by ORMA on the line (EU-DEM 25 m, DIN 33466).`;
  w.photo = null; w.photoWanted = NOPHOTO;
  w.hazards = w.hz.map(h => HZ[h] || h);
  w.dogNotes = w.park ? DOGS : LEAD;
  w.sources = w.park ? [PARK_RULE, N2000_ACQ_RULE, NATIONAL] : [NATIONAL_ONLY];
  w.links = w.park ? [PARK_PAGE, N2000_ACQ, NATIONAL_LINK] : [NATIONAL_LINK];
  w.line = { guidefile: `apennines-romagna-1/osm-${w.rel}.gpx`, km: w.distance, ascent: w.elevation, time: w.time };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.park ? DOGS_IT : LEAD_IT };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'time', 'op', 'park']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 14 (Romagna Apennines: Monte Comero, Monte Fumaiolo and the Tramazzo valley)',
  at: '2026-12-12T11:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the numbered hiking routes of the Romagna Apennines on OpenStreetMap, kept by the CAI sections and the local path groups that waymark them',
    publisher: 'Club Alpino Italiano (sections of Cesena and Faenza) and Fumaiolo Sentieri, on OpenStreetMap',
    operator: 'Club Alpino Italiano',
    authority: 'the CAI section or local path group that numbers, waymarks and keeps the path',
    tag: 'CAI waymarked path',
    name: 'CAI paths of the Romagna Apennines',
    oneWayNote: 'and the route gives the one-way length only, so the round trip’s length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code}: ${w.pageName} (relation ${w.rel})`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s line`,
    linkLabel: w => `Path ${w.pageName} (OpenStreetMap relation ${w.rel})`,
    header: () => 'new-trail Apennines, Romagna Apennines batch 1',
  },
  countNote: 'with four walks in the Romagna Apennines: the Lago Pontini to Monte Comero, Riti above Bagno di Romagna, Falera under Monte Fumaiolo, and Scarzana past the Gigante del Tramazzo.',
  walks,
};

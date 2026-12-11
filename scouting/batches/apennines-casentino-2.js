// Apennines batch 11 (Foreste Casentinesi National Park: park and CAI paths on the Romagna side and above San Godenzo).
// Screened 11 December 2026 from the CAI-numbered OSM route relations in and around the Parco Nazionale delle Foreste
// Casentinesi, Monte Falterona e Campigna (operators the park, CAI Firenze, CAI Cesena, CAI Faenza). 154 routes measured; the ones
// in zone A (Sasso Fratino, La Pietra, Monte Falco: entry only with the park's authorisation) are out. These five have
// a road or village at the start, under 300 m of road, and fit the caps; none touches zone A (zonecheck.py).
// Each line is the path's own OSM route relation, chained way by way and drawn from the road end (323, 421 and 307 reversed).
// The OSM relations are kept by the CAI sections that waymark the paths. Length, climb and time measured by ORMA on the
// line (EU-DEM 25 m, DIN 33466), there and back on the same path. No photos: map picture.
// Held: 423 Bocconi–Bastia (shares the start with 421), 313/317/417/918 (over 300 m of road), 319 (open ground, start on a main road), 329 Anello del Sassello (no road at the loop).
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const PARK_PAGE = { label: 'Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna, “Escursioni nel parco” (dogs on a lead)', url: 'https://www.parcoforestecasentinesi.it/it/news/escursioni-nel-parco' };
const PARK_RULE = 'Parco Nazionale delle Foreste Casentinesi, Monte Falterona e Campigna: dogs on a lead in the park (park page “Escursioni nel parco”); zone A (Sasso Fratino, La Pietra, Monte Falco) only with the park’s authorisation (Piano del Parco, NTA art. 6 c. 2); the path stays outside zone A';
const NATIONAL = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried; the park’s rule (a lead everywhere) is the stricter one';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const DOGS = 'Keep your dog on a lead for the whole walk: the Foreste Casentinesi National Park asks for dogs on a lead everywhere in the park. Stay on the path.';
const DOGS_IT = 'Tieni il cane al guinzaglio per tutta la camminata: il Parco Nazionale delle Foreste Casentinesi chiede di tenere i cani al guinzaglio in tutto il parco. Resta sul sentiero.';
const WILD = 'Wolves, red deer, fallow deer, roe deer and wild boar live in these forests: keep your dog on a short lead and never let it chase wildlife';
const WILD_IT = 'In queste foreste vivono lupi, cervi, daini, caprioli e cinghiali: tieni il cane al guinzaglio corto e non lasciarlo mai inseguire gli animali selvatici';
const NOPHOTO = 'no Commons photo within 60 m of the line that shows the walk under a licence ORMA can use without a further check, and no Mapillary image within 20 m (checked 11 Dec 2026)';

const walks = [
  {
    id: 'casentino-323-premilcuore-piansegni', code: '323', rel: 4030076, op: 'Parco Nazionale delle Foreste Casentinesi',
    name: 'From Premilcuore up park path 323 through the woods of the Rabbi valley to Piansegni',
    slug: 'premilcuore-sentiero-323-piansegni',
    gloss: 'park path 323 of the Foreste Casentinesi National Park, from the village of Premilcuore in the Rabbi valley up a woodland path past old farmsteads to Piansegni on the ridge, and back the same way',
    pageName: '323 Premilcuore – Piansegni',
    quote: 'OSM route 323 · from Premilcuore to Piansegni – Strada Valbura/Bucine – Sent. 401 · operator Parco Nazionale delle Foreste Casentinesi · distance 3.7 km',
    area: 'Premilcuore – Piansegni (Foreste Casentinesi, Rabbi valley)',
    km1: 3.6, distance: 7.2, elevation: 539, hours: '3.77', time: '3:45',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4030076 (path 323, operator the park, distance tag 3.7 km), 3.59 km chained, reversed to start in Premilcuore on Via Valbura. Measured by ORMA, EU-DEM 25 m: 462 m in Premilcuore to 827 m at Piansegni, 452/87 m up and down one way; there and back 7.18 km, 539 m, DIN 3 h 46. Roads: none beyond Via Valbura at the start. Ground: path 3.0 km, track 0.6 km. Shade 92% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'Via Valbura in Premilcuore, where park path 323 starts',
    start: 'Start in Premilcuore, a village in the Rabbi valley on the Romagna side of the park, on Via Valbura near the old Rocchetta, where park path 323 leaves the village.',
    sequence: 'Path 323 climbs out of Premilcuore on a woodland path past the old farmsteads of Riseccoli and Vetreta, then on a track and a path through the woods up the side of the Val della Rocca to Piansegni, at about 830 m, where it meets the Valbura road and path 401. Come back the same way.',
    switches: 'Park path 323 signs on Via Valbura in Premilcuore; the woodland path past Riseccoli and Vetreta; the track up the Val della Rocca; Piansegni and the 401 junction; back the same way.',
    routeNumbers: 'Start on Via Valbura in Premilcuore and follow the park’s signs for path 323 up past Riseccoli and Vetreta through the woods to Piansegni, then come back the same way to the village.',
    shade: 92, heat: 'low', hz: ['WILD', 'A steady climb of about 450 m: go at your dog’s pace'], terrainType: 'Woodland path and track',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A steady woodland climb from an old village of the Rabbi valley, below its castle tower, past abandoned farmsteads to the ridge above the valley.',
    waterDesc: 'Water in Premilcuore at the start; OSM maps none on the path. Bring water for your dog.',
    tips: 'Start in Premilcuore: 3.6 km and about 450 m up to Piansegni, then the same way back, about 3 h 45 in all, measured by ORMA.',
    desc: 'Park path 323 from Premilcuore through the woods of the Rabbi valley to Piansegni: 7.2 km there and back with 539 m of climb, about 3 h 45.',
    it: {
      itName: 'Da Premilcuore a Piansegni nei boschi della valle del Rabbi, sentiero 323',
      gloss: 'il sentiero 323 del Parco Nazionale delle Foreste Casentinesi, dal paese di Premilcuore in valle del Rabbi su per un sentiero nel bosco oltre vecchi poderi fino a Piansegni sul crinale, e ritorno per la stessa via',
      desc: 'Il sentiero 323 del Parco da Premilcuore nei boschi della valle del Rabbi fino a Piansegni: 7,2 km andata e ritorno con 539 m di dislivello, circa 3 h 45.',
      tips: 'Parti da Premilcuore: 3,6 km e circa 450 m di salita fino a Piansegni, poi ritorno per la stessa via, circa 3 h 45 in tutto, misurate da ORMA.',
      terrainType: 'Sentiero nel bosco e carrareccia',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una salita costante nel bosco da un antico paese della valle del Rabbi, sotto la sua torre, oltre poderi abbandonati fino al crinale sopra la valle.',
      waterDesc: 'Acqua a Premilcuore alla partenza; OSM non ne segna lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Via Valbura a Premilcuore, dove parte il sentiero 323 del Parco',
      start: 'Parti da Premilcuore, paese della valle del Rabbi sul versante romagnolo del parco, in Via Valbura vicino all’antica Rocchetta, dove il sentiero 323 del Parco lascia il paese.',
      sequence: 'Il sentiero 323 sale da Premilcuore su un sentiero nel bosco oltre i vecchi poderi di Riseccoli e Vetreta, poi su una carrareccia e un sentiero nel bosco lungo il fianco della Val della Rocca fino a Piansegni, a circa 830 m, dove incontra la strada di Valbura e il sentiero 401. Torna per la stessa via.',
      switches: 'Cartelli del sentiero 323 in Via Valbura a Premilcuore; il sentiero nel bosco oltre Riseccoli e Vetreta; la carrareccia lungo la Val della Rocca; Piansegni e il bivio con il 401; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita costante di circa 450 m: segui il ritmo del cane'],
      more: { 'Premilcuore': 'Premilcuore', 'Piansegni': 'Piansegni', 'Via Valbura': 'Via Valbura', 'Valbura': 'Valbura', 'Rocchetta': 'Rocchetta', 'Riseccoli': 'Riseccoli', 'Vetreta': 'Vetreta', 'Val della Rocca': 'Val della Rocca', 'Rabbi': 'Rabbi', '323': '323', '401': '401' },
    },
  },
  {
    id: 'casentino-421-bocconi-monte-mandria', code: '421', rel: 4030078, op: 'Parco Nazionale delle Foreste Casentinesi',
    name: 'From Bocconi past the Brusia waterfall up park path 421 to Monte Mandria',
    slug: 'bocconi-sentiero-421-cascata-brusia-monte-mandria',
    gloss: 'park path 421 of the Foreste Casentinesi National Park, from the hamlet of Bocconi in the Montone valley past the Brusia waterfall and up through the woods past a viewpoint to Monte Mandria, and back the same way',
    pageName: '421 Bocconi – Monte Mandria',
    quote: 'OSM route 421 · from Bocconi to Sentiero 401 (Monte Mandria) · operator Parco Nazionale delle Foreste Casentinesi · distance 4.2 km',
    area: 'Bocconi – Monte Mandria (Foreste Casentinesi, Montone valley)',
    km1: 4.2, distance: 8.5, elevation: 676, hours: '4.66', time: '4:40',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4030078 (path 421, operator the park, distance tag 4.2 km), 4.23 km chained, reversed to start in Bocconi. Measured by ORMA, EU-DEM 25 m: 383 m in Bocconi to 1,013 m at Monte Mandria, 653/23 m up and down one way; there and back 8.47 km, 676 m, DIN 4 h 40. Roads: none beyond the village lane at the start. Ground: mountain path 3.8 km, track 0.45 km. OSM: car park and drinking water by the start, the Cascata della Brusia at about 0.1 km, a viewpoint at about 2.1 km. Shade 87% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The car park by the Brusia waterfall in Bocconi, where park path 421 starts',
    start: 'Start in Bocconi, a hamlet on the Muraglione road in the Montone valley below Portico, at the car park and fountain by the Brusia waterfall, where park path 421 starts.',
    sequence: 'Path 421 passes the Brusia waterfall and climbs steadily on a mountain path through the woods, past a viewpoint over the Montone valley, to Monte Mandria, at about 1,010 m, where it meets path 401. Come back the same way.',
    switches: 'Park path 421 signs by the car park in Bocconi; the Brusia waterfall; the climb through the woods; the viewpoint; Monte Mandria and the 401 junction; back the same way.',
    routeNumbers: 'Start at the car park by the Brusia waterfall in Bocconi and follow the park’s signs for path 421 up through the woods past the viewpoint to Monte Mandria, then come back the same way.',
    shade: 87, heat: 'low', hz: ['WILD', 'A long climb of about 650 m: go at your dog’s pace', 'Keep your dog away from the rocks at the Brusia waterfall'], terrainType: 'Mountain path',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A long woodland climb from a waterfall at the bottom of the Montone valley to a wooded top on the ridge, with a viewpoint on the way.',
    waterDesc: 'A fountain at the car park and the stream at the Brusia waterfall at the start; OSM maps no water higher up.',
    tips: 'Start at the Brusia waterfall in Bocconi: 4.2 km and about 650 m up to Monte Mandria, then the same way back, about 4 h 40 in all, measured by ORMA. For a short outing, the waterfall is a few minutes from the car park.',
    desc: 'Park path 421 from Bocconi past the Brusia waterfall through the woods to Monte Mandria: 8.5 km there and back with 676 m of climb, about 4 h 40.',
    it: {
      itName: 'Da Bocconi alla cascata della Brusia e al Monte Mandria, sentiero 421',
      gloss: 'il sentiero 421 del Parco Nazionale delle Foreste Casentinesi, dalla frazione di Bocconi in valle del Montone oltre la cascata della Brusia e su nel bosco oltre un belvedere fino al Monte Mandria, e ritorno per la stessa via',
      desc: 'Il sentiero 421 del Parco da Bocconi oltre la cascata della Brusia nel bosco fino al Monte Mandria: 8,5 km andata e ritorno con 676 m di dislivello, circa 4 h 40.',
      tips: 'Parti dalla cascata della Brusia a Bocconi: 4,2 km e circa 650 m di salita fino al Monte Mandria, poi ritorno per la stessa via, circa 4 h 40 in tutto, misurate da ORMA. Per una breve uscita, la cascata è a pochi minuti dal parcheggio.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una lunga salita nel bosco da una cascata sul fondo della valle del Montone fino a una cima boscosa sul crinale, con un belvedere lungo la via.',
      waterDesc: 'Una fontana al parcheggio e il torrente alla cascata della Brusia alla partenza; OSM non segna acqua più in alto.',
      startLabel: 'Il parcheggio presso la cascata della Brusia a Bocconi, dove parte il sentiero 421 del Parco',
      start: 'Parti da Bocconi, frazione sulla strada del Muraglione in valle del Montone sotto Portico, dal parcheggio e dalla fontana presso la cascata della Brusia, dove parte il sentiero 421 del Parco.',
      sequence: 'Il sentiero 421 passa la cascata della Brusia e sale con costanza su un sentiero di montagna nel bosco, oltre un belvedere sulla valle del Montone, fino al Monte Mandria, a circa 1.010 m, dove incontra il sentiero 401. Torna per la stessa via.',
      switches: 'Cartelli del sentiero 421 al parcheggio di Bocconi; la cascata della Brusia; la salita nel bosco; il belvedere; il Monte Mandria e il bivio con il 401; ritorno per la stessa via.',
      hz: ['WILD', 'Una lunga salita di circa 650 m: segui il ritmo del cane', 'Tieni il cane lontano dalle rocce della cascata della Brusia'],
      more: { 'Bocconi': 'Bocconi', 'Cascata della Brusia': 'Cascata della Brusia', 'Brusia': 'Brusia', 'Monte Mandria': 'Monte Mandria', 'Mandria': 'Mandria', 'Montone': 'Montone', 'Portico': 'Portico', 'Muraglione': 'Muraglione', '421': '421', '401': '401' },
    },
  },
  {
    id: 'casentino-920-gamberali-colla-del-pretagnolo', code: '920', rel: 4030329, op: 'CAI Firenze',
    name: 'From Gamberali above San Godenzo up CAI path 920 past Casale to the Colla del Pretagnolo',
    slug: 'san-godenzo-gamberali-sentiero-920-colla-del-pretagnolo',
    gloss: 'CAI path 920 in the Foreste Casentinesi National Park, from the hamlet of Gamberali in the upper Sieve valley above San Godenzo up tracks and paths past the old church of Casale to the Colla del Pretagnolo on the ridge, and back the same way',
    pageName: '920 Gamberali – Colla del Pretagnolo',
    quote: 'OSM route 920 · from Gamberali to Colla del Pretagnolo · operator CAI Firenze · distance 5.3 km',
    area: 'Gamberali – Colla del Pretagnolo (San Godenzo, Foreste Casentinesi)',
    km1: 5.4, distance: 10.7, elevation: 602, hours: '4.59', time: '4:35',
    comment: 'Commune: San Godenzo. Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4030329 (CAI 920, operator CAI Firenze, distance tag 5.3 km), 5.36 km chained, from the road at Gamberali. Measured by ORMA, EU-DEM 25 m: 569 m at Gamberali to 1,092 m at the Colla del Pretagnolo, 561/41 m up and down one way; there and back 10.72 km, 602 m, DIN 4 h 35. Roads: none beyond the road at the start. Ground: path 2.9 km, tracks 2.5 km. OSM: the chapel of Santa Maria at 0.6 km, San Niccolò and the Casale cemetery at 1.3 km. Shade 39% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The hamlet of Gamberali above San Godenzo, where CAI path 920 starts',
    start: 'Start at Gamberali, a hamlet on the road above San Godenzo in the upper Sieve valley, where CAI path 920 leaves the road.',
    sequence: 'Path 920 climbs on tracks past the chapel of Santa Maria and the old church of San Niccolò at Casale, then on a path through woods and clearings up the slope to the Colla del Pretagnolo, at about 1,090 m on the ridge of the park. Come back the same way.',
    switches: 'CAI 920 signs at Gamberali; the chapel of Santa Maria; San Niccolò and Casale; the path through the woods and clearings; the Colla del Pretagnolo; back the same way.',
    routeNumbers: 'Start at Gamberali above San Godenzo and follow the CAI 920 signs past the chapel of Santa Maria and San Niccolò at Casale up to the Colla del Pretagnolo, then come back the same way.',
    shade: 39, heat: 'moderate', hz: ['WILD', 'A steady climb of about 560 m: carry water for your dog'], terrainType: 'Tracks and mountain path',
    shadeDesc: 'Partly in the woods; open in the clearings low down.',
    terrainDesc: 'A steady climb from a hamlet of the upper Sieve valley past old chapels and abandoned fields into the woods, to a pass on the ridge of the Foreste Casentinesi.',
    waterDesc: 'OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start at Gamberali: 5.4 km and about 560 m up to the Colla del Pretagnolo, then the same way back, about 4 h 35 in all, measured by ORMA.',
    desc: 'CAI path 920 from Gamberali above San Godenzo past Casale to the Colla del Pretagnolo: 10.7 km there and back with 602 m of climb, about 4 h 35.',
    it: {
      itName: 'Da Gamberali alla Colla del Pretagnolo, sentiero CAI 920',
      gloss: 'il sentiero CAI 920 nel Parco Nazionale delle Foreste Casentinesi, dalla frazione di Gamberali in alta Val di Sieve sopra San Godenzo su carrarecce e sentieri oltre l’antica chiesa di Casale fino alla Colla del Pretagnolo sul crinale, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 920 da Gamberali sopra San Godenzo oltre Casale fino alla Colla del Pretagnolo: 10,7 km andata e ritorno con 602 m di dislivello, circa 4 h 35.',
      tips: 'Parti da Gamberali: 5,4 km e circa 560 m di salita fino alla Colla del Pretagnolo, poi ritorno per la stessa via, circa 4 h 35 in tutto, misurate da ORMA.',
      terrainType: 'Carrarecce e sentiero di montagna',
      shadeDesc: 'In parte nel bosco; scoperto nelle radure in basso.',
      terrainDesc: 'Una salita costante da una frazione dell’alta Val di Sieve oltre antiche cappelle e campi abbandonati nel bosco, fino a un valico sul crinale delle Foreste Casentinesi.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'La frazione di Gamberali sopra San Godenzo, dove parte il sentiero CAI 920',
      start: 'Parti da Gamberali, frazione sulla strada sopra San Godenzo in alta Val di Sieve, dove il sentiero CAI 920 lascia la strada.',
      sequence: 'Il sentiero 920 sale su carrarecce oltre la cappella di Santa Maria e l’antica chiesa di San Niccolò a Casale, poi su un sentiero tra boschi e radure fino alla Colla del Pretagnolo, a circa 1.090 m sul crinale del parco. Torna per la stessa via.',
      switches: 'Cartelli CAI 920 a Gamberali; la cappella di Santa Maria; San Niccolò e Casale; il sentiero tra boschi e radure; la Colla del Pretagnolo; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita costante di circa 560 m: porta acqua per il cane'],
      more: { 'Gamberali': 'Gamberali', 'San Godenzo': 'San Godenzo', 'Colla del Pretagnolo': 'Colla del Pretagnolo', 'Pretagnolo': 'Pretagnolo', 'Casale': 'Casale', 'San Niccolò': 'San Niccolò', 'Santa Maria': 'Santa Maria', 'Sieve': 'Sieve', 'Val di Sieve': 'Val di Sieve', '920': '920' },
    },
  },
  {
    id: 'casentino-303-fiumicello-poggio-coloreto', code: '303', rel: 4033771, op: 'Parco Nazionale delle Foreste Casentinesi',
    name: 'From Fiumicello up park path 303 over Monte Pozzone to the Poggio di Coloreto',
    slug: 'fiumicello-sentiero-303-poggio-di-coloreto',
    gloss: 'park path 303 of the Foreste Casentinesi National Park, from the hamlet of Fiumicello in the upper Rabbi valley up a ridge path over Monte Pozzone and the Poggio delle Culle to the Poggio di Coloreto, and back the same way',
    pageName: '303 Fiumicello – Poggio di Coloreto',
    quote: 'OSM route 303 · from Fiumicello to Poggio di Coloreto · operator Parco delle Foreste Casentinesi · distance 5.1 km',
    area: 'Fiumicello – Poggio di Coloreto (Foreste Casentinesi, upper Rabbi valley)',
    km1: 4.9, distance: 9.8, elevation: 551, hours: '4.17', time: '4:10',
    comment: 'Commune: Premilcuore. Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4033771 (path 303, operator the park, distance tag 5.1 km), 4.89 km chained, from Fiumicello. Measured by ORMA, EU-DEM 25 m: 620 m at Fiumicello to 1,004 m at the Poggio di Coloreto, 471/80 m up and down one way; there and back 9.79 km, 551 m, DIN 4 h 10. Roads: none; the start is by the Fiumicello–Braccina road. Ground: path 4.9 km. OSM: drinking water at Fiumicello; Monte Pozzone at 1.35 km, Poggio delle Culle at 3.3 km. Shade: OSM maps almost no woods here (1%), though much of the ridge is wooded; given as partly shaded. The first few hundred metres out of Fiumicello may share the line with path 307 (batch 11). No photo: map picture.',
    startLabel: 'The hamlet of Fiumicello in the upper Rabbi valley, where park path 303 starts',
    start: 'Start in Fiumicello, a hamlet in the upper Rabbi valley above Premilcuore, by the fountain, where park path 303 leaves the road to Braccina.',
    sequence: 'Path 303 climbs from Fiumicello past Castelletto onto the ridge, over Monte Pozzone and the Poggio delle Culle, through woods and clearings, to the Poggio di Coloreto, at about 1,000 m. Come back the same way.',
    switches: 'Park path 303 signs at the fountain in Fiumicello; Castelletto; Monte Pozzone; the Poggio delle Culle; the Poggio di Coloreto; back the same way.',
    routeNumbers: 'Start at the fountain in Fiumicello and follow the park’s signs for path 303 past Castelletto and up the ridge over Monte Pozzone and the Poggio delle Culle to the Poggio di Coloreto, then come back the same way.',
    shade: 40, heat: 'moderate', hz: ['WILD', 'A long ridge climb of about 470 m: carry water for your dog'], terrainType: 'Ridge path',
    shadeDesc: 'Partly in the woods; open in the clearings on the ridge.',
    terrainDesc: 'A ridge walk from a quiet hamlet of the upper Rabbi valley over a string of wooded tops, with views over the Romagna side of the park.',
    waterDesc: 'A fountain at Fiumicello at the start; OSM maps no water on the ridge. Bring water for your dog.',
    tips: 'Start at the fountain in Fiumicello: 4.9 km and about 470 m up the ridge to the Poggio di Coloreto, then the same way back, about 4 h 10 in all, measured by ORMA.',
    desc: 'Park path 303 from Fiumicello along the ridge over Monte Pozzone to the Poggio di Coloreto: 9.8 km there and back with 551 m of climb, about 4 h 10.',
    it: {
      itName: 'Da Fiumicello al Poggio di Coloreto per il Monte Pozzone, sentiero 303',
      gloss: 'il sentiero 303 del Parco Nazionale delle Foreste Casentinesi, dalla frazione di Fiumicello in alta valle del Rabbi su un sentiero di crinale oltre il Monte Pozzone e il Poggio delle Culle fino al Poggio di Coloreto, e ritorno per la stessa via',
      desc: 'Il sentiero 303 del Parco da Fiumicello lungo il crinale oltre il Monte Pozzone fino al Poggio di Coloreto: 9,8 km andata e ritorno con 551 m di dislivello, circa 4 h 10.',
      tips: 'Parti dalla fontana di Fiumicello: 4,9 km e circa 470 m di salita lungo il crinale fino al Poggio di Coloreto, poi ritorno per la stessa via, circa 4 h 10 in tutto, misurate da ORMA.',
      terrainType: 'Sentiero di crinale',
      shadeDesc: 'In parte nel bosco; scoperto nelle radure sul crinale.',
      terrainDesc: 'Una camminata di crinale da una tranquilla frazione dell’alta valle del Rabbi oltre una serie di cime boscose, con vedute sul versante romagnolo del parco.',
      waterDesc: 'Una fontana a Fiumicello alla partenza; OSM non segna acqua sul crinale. Porta acqua per il cane.',
      startLabel: 'La frazione di Fiumicello in alta valle del Rabbi, dove parte il sentiero 303 del Parco',
      start: 'Parti da Fiumicello, frazione dell’alta valle del Rabbi sopra Premilcuore, presso la fontana, dove il sentiero 303 del Parco lascia la strada per Braccina.',
      sequence: 'Il sentiero 303 sale da Fiumicello oltre Castelletto sul crinale, oltre il Monte Pozzone e il Poggio delle Culle, tra boschi e radure, fino al Poggio di Coloreto, a circa 1.000 m. Torna per la stessa via.',
      switches: 'Cartelli del sentiero 303 alla fontana di Fiumicello; Castelletto; il Monte Pozzone; il Poggio delle Culle; il Poggio di Coloreto; ritorno per la stessa via.',
      hz: ['WILD', 'Una lunga salita di crinale di circa 470 m: porta acqua per il cane'],
      more: { 'Fiumicello': 'Fiumicello', 'Poggio di Coloreto': 'Poggio di Coloreto', 'Poggio Coloreto': 'Poggio Coloreto', 'Monte Pozzone': 'Monte Pozzone', 'Poggio delle Culle': 'Poggio delle Culle', 'Castelletto': 'Castelletto', 'Braccina': 'Braccina', 'Premilcuore': 'Premilcuore', 'Rabbi': 'Rabbi', '303': '303' },
    },
  },
  {
    id: 'casentino-307-fiumicello-colla-pian-di-mezzano', code: '307', rel: 4033772, op: 'Parco Nazionale delle Foreste Casentinesi',
    name: 'From Fiumicello up park path 307 past the Mengozzi mill to the Pian di Mezzano pass',
    slug: 'fiumicello-sentiero-307-mulino-mengozzi-colla-pian-di-mezzano',
    gloss: 'park path 307 of the Foreste Casentinesi National Park, from the hamlet of Fiumicello past the restored Mengozzi water mill and its nature trail, then up a track and a mountain path to the Colla di Pian di Mezzano, and back the same way',
    pageName: '307 Fiumicello – Colla di Pian di Mezzano',
    quote: 'OSM route 307 · from Fiumicello to Colla Pian di Mezzano · operator Parco Nazionale delle Foreste Casentinesi · distance 3.8 km',
    area: 'Fiumicello – Colla di Pian di Mezzano (Foreste Casentinesi, upper Rabbi valley)',
    km1: 3.9, distance: 7.9, elevation: 458, hours: '3.44', time: '3:25',
    comment: 'Commune: Premilcuore. Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4033772 (path 307, operator the park, distance tag 3.8 km), 3.93 km chained, reversed to start at the Fiumicello car park. Measured by ORMA, EU-DEM 25 m: 616 m at Fiumicello to 1,022 m at the Colla di Pian di Mezzano, 430/29 m up and down one way; there and back 7.86 km, 458 m, DIN 3 h 27. Roads: 50 m of gravel lane. Ground: mountain path 2.8 km, track 1.1 km. OSM: car park, shelter, drinking water and church at Fiumicello; the Mengozzi mill and its nature-trail boards at about 0.4–0.7 km; a small waterfall at about 0.2 km. Shade: OSM maps almost no woods here (2%); given as partly shaded. The first few hundred metres may share the line with path 303 (batch 11). No photo: map picture.',
    startLabel: 'The car park in Fiumicello in the upper Rabbi valley, where park path 307 starts',
    start: 'Start at the car park in Fiumicello, a hamlet in the upper Rabbi valley above Premilcuore, by the church of Santa Maria ad Nives and the fountain, where park path 307 starts.',
    sequence: 'Path 307 leaves Fiumicello past a small waterfall and the restored Mengozzi water mill with its nature-trail boards, then climbs on a track and a mountain path up the side of the valley past Cavina to the Colla di Pian di Mezzano, at about 1,020 m. Come back the same way.',
    switches: 'Park path 307 signs at the car park in Fiumicello; the small waterfall; the Mengozzi mill and its boards; the track and the mountain path past Cavina; the Colla di Pian di Mezzano; back the same way.',
    routeNumbers: 'Start at the car park in Fiumicello and follow the park’s signs for path 307 past the Mengozzi mill and up the track and mountain path past Cavina to the Colla di Pian di Mezzano, then come back the same way.',
    shade: 40, heat: 'moderate', hz: ['WILD', 'Keep your dog away from the mill race and the rocks at the waterfall'], terrainType: 'Track and mountain path',
    shadeDesc: 'Partly in the woods; open in places.',
    terrainDesc: 'A walk past a restored water mill with its nature trail, then a steady climb up the upper Rabbi valley to a saddle on the ridge.',
    waterDesc: 'A fountain at the Fiumicello car park and the stream by the mill; OSM maps no water higher up.',
    tips: 'Start at the Fiumicello car park: 3.9 km and about 430 m up to the Colla di Pian di Mezzano, then the same way back, about 3 h 25 in all, measured by ORMA. The mill is a nice short outing on its own.',
    desc: 'Park path 307 from Fiumicello past the Mengozzi mill to the Colla di Pian di Mezzano: 7.9 km there and back with 458 m of climb, about 3 h 25.',
    it: {
      itName: 'Da Fiumicello al Mulino Mengozzi e alla Colla di Pian di Mezzano, sentiero 307',
      gloss: 'il sentiero 307 del Parco Nazionale delle Foreste Casentinesi, dalla frazione di Fiumicello oltre il Mulino Mengozzi restaurato e il suo percorso didattico, poi su per una carrareccia e un sentiero di montagna fino alla Colla di Pian di Mezzano, e ritorno per la stessa via',
      desc: 'Il sentiero 307 del Parco da Fiumicello oltre il Mulino Mengozzi fino alla Colla di Pian di Mezzano: 7,9 km andata e ritorno con 458 m di dislivello, circa 3 h 25.',
      tips: 'Parti dal parcheggio di Fiumicello: 3,9 km e circa 430 m di salita fino alla Colla di Pian di Mezzano, poi ritorno per la stessa via, circa 3 h 25 in tutto, misurate da ORMA. Il mulino da solo è una bella breve uscita.',
      terrainType: 'Carrareccia e sentiero di montagna',
      shadeDesc: 'In parte nel bosco; scoperto in alcuni tratti.',
      terrainDesc: 'Una camminata oltre un mulino ad acqua restaurato con il suo percorso didattico, poi una salita costante su per l’alta valle del Rabbi fino a una sella sul crinale.',
      waterDesc: 'Una fontana al parcheggio di Fiumicello e il torrente presso il mulino; OSM non segna acqua più in alto.',
      startLabel: 'Il parcheggio di Fiumicello in alta valle del Rabbi, dove parte il sentiero 307 del Parco',
      start: 'Parti dal parcheggio di Fiumicello, frazione dell’alta valle del Rabbi sopra Premilcuore, presso la chiesa di Santa Maria ad Nives e la fontana, dove parte il sentiero 307 del Parco.',
      sequence: 'Il sentiero 307 lascia Fiumicello oltre una piccola cascata e il Mulino Mengozzi restaurato con le bacheche del percorso didattico, poi sale su una carrareccia e un sentiero di montagna lungo il fianco della valle oltre Cavina fino alla Colla di Pian di Mezzano, a circa 1.020 m. Torna per la stessa via.',
      switches: 'Cartelli del sentiero 307 al parcheggio di Fiumicello; la piccola cascata; il Mulino Mengozzi e le sue bacheche; la carrareccia e il sentiero di montagna oltre Cavina; la Colla di Pian di Mezzano; ritorno per la stessa via.',
      hz: ['WILD', 'Tieni il cane lontano dal canale del mulino e dalle rocce della cascata'],
      more: { 'Fiumicello': 'Fiumicello', 'Mulino Mengozzi': 'Mulino Mengozzi', 'Mengozzi': 'Mengozzi', 'Colla di Pian di Mezzano': 'Colla di Pian di Mezzano', 'Colla Pian di Mezzano': 'Colla Pian di Mezzano', 'Pian di Mezzano': 'Pian di Mezzano', 'Cavina': 'Cavina', 'Santa Maria ad Nives': 'Santa Maria ad Nives', 'Premilcuore': 'Premilcuore', 'Rabbi': 'Rabbi', '307': '307' },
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
  w.shapeNote = `${w.op.startsWith('CAI') ? 'CAI path' : 'Park path'} ${w.code} runs one way (${w.km1} km). ORMA walks it there and back on the same path: ${w.distance} km with ${w.elevation} m of climb, about ${w.time.replace(':', ' h ')}, the length, climb and time measured by ORMA.`;
  w.elevationText = `${w.op.startsWith('CAI') ? 'CAI path' : 'Park path'} ${w.code} there and back on the same path: ${w.distance} km with ${w.elevation} m of climb in all (up and down added), about ${w.time.replace(':', ' h ')}, measured by ORMA on the line (EU-DEM 25 m, DIN 33466).`;
  w.photo = null; w.photoWanted = NOPHOTO;
  w.hazards = w.hz.map(h => HZ[h] || h);
  w.dogNotes = DOGS;
  w.sources = [PARK_RULE, NATIONAL];
  w.links = [PARK_PAGE, NATIONAL_LINK];
  w.line = { guidefile: `apennines-casentino-2/osm-${w.rel}.gpx`, km: w.distance, ascent: w.elevation, time: w.time };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: DOGS_IT };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'time', 'op']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 11 (Foreste Casentinesi National Park, park and CAI paths)',
  at: '2026-12-11T18:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the numbered hiking routes of the Foreste Casentinesi National Park on OpenStreetMap, kept by the park and the CAI sections that waymark them',
    publisher: 'Parco Nazionale delle Foreste Casentinesi and Club Alpino Italiano (section of Firenze), on OpenStreetMap',
    operator: 'Club Alpino Italiano',
    authority: 'the CAI section that numbers, waymarks and keeps the path, inside the Parco Nazionale delle Foreste Casentinesi',
    tag: 'CAI waymarked path',
    name: 'CAI paths of the Foreste Casentinesi',
    oneWayNote: 'and the route gives the one-way length only, so the round trip’s length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code}: ${w.pageName} (relation ${w.rel})`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s line`,
    linkLabel: w => `Path ${w.pageName} (OpenStreetMap relation ${w.rel})`,
    header: () => 'new-trail Apennines, Foreste Casentinesi batch 2',
  },
  countNote: 'with five more walks in the Foreste Casentinesi National Park: Premilcuore to Piansegni, Bocconi past the Brusia waterfall to Monte Mandria, Gamberali to the Colla del Pretagnolo, and Fiumicello to the Poggio di Coloreto and past the Mengozzi mill to the Colla di Pian di Mezzano.',
  walks,
};

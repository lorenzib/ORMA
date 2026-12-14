// Apennines batch 12 (Foreste Casentinesi National Park: park, CAI and commune paths in the upper Bidente valley).
// Screened 11 December 2026 from the CAI-numbered OSM route relations in and around the Parco Nazionale delle Foreste
// Casentinesi, Monte Falterona e Campigna (operators the park, the CAI sections and the commune of Santa Sofia). 154 routes measured; the ones
// in zone A (Sasso Fratino, La Pietra, Monte Falco: entry only with the park's authorisation) are out. These five have
// a road or village at the start, under 300 m of road, and fit the caps; none touches zone A (zonecheck.py).
// Each line is the path's own OSM route relation, chained way by way and drawn from the road end (243 reversed).
// The OSM relations are kept by the CAI sections that waymark the paths. Length, climb and time measured by ORMA on the
// line (EU-DEM 25 m, DIN 33466), there and back on the same path. No photos: map picture.
// Held: 309 (a third walk out of Fiumicello), 283 and 257 (same start or end as 255), 233/249/259/267/231/175 (roads), 311/269/203 (near the caps or start on a main road), 335/337/277 (no road end or low hills).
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
    id: 'casentino-255-fiumari-san-paolo-in-alpe', code: '255', rel: 4036918, op: 'CAI Ravenna',
    name: 'From Fiumari up CAI path 255 to the abandoned village of San Paolo in Alpe',
    slug: 'fiumari-sentiero-255-san-paolo-in-alpe',
    gloss: 'CAI path 255 in the Foreste Casentinesi National Park, from the car park at Fiumari in the upper Bidente valley up a mountain path past Campodonatino to the abandoned mountain village of San Paolo in Alpe and its church, and back the same way',
    pageName: '255 Fiumari – San Paolo in Alpe',
    quote: 'OSM route 255 · from Fiumari to San Paolo in Alpe · operator CAI Ravenna · distance 2.6 km',
    area: 'Fiumari – San Paolo in Alpe (Foreste Casentinesi, upper Bidente valley)',
    km1: 2.7, distance: 5.4, elevation: 409, hours: '2.85', time: '2:50',
    comment: 'Commune: Santa Sofia. Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4036918 (CAI 255, operator CAI Ravenna, distance tag 2.6 km), 2.68 km chained, from the car park at Fiumari. Measured by ORMA, EU-DEM 25 m: 697 m at Fiumari to 1,016 m at San Paolo in Alpe, 367/42 m up and down one way; there and back 5.36 km, 409 m, DIN 2 h 51. Roads: none; the car park is 50 m from the start. Ground: mountain path 2.7 km. OSM: the Fosso Fiumicino di San Paolo at 0.7 km, the Fosso del Perone at 1.9 km, the church of Sant’Agostino at San Paolo in Alpe. Shade: OSM maps no woods on this line; given as partly shaded. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The car park at Fiumari in the upper Bidente valley, where CAI path 255 starts',
    start: 'Start at the car park at Fiumari, a hamlet in the upper Bidente valley above Corniolo, where CAI path 255 starts.',
    sequence: 'Path 255 leaves Fiumari, crosses the Fosso Fiumicino di San Paolo and climbs steadily past the ruins of Campodonatino and Casa Campodonato, across the Fosso del Perone, to San Paolo in Alpe, an abandoned mountain village on a wide meadow with the church of Sant’Agostino, at about 1,000 m. Come back the same way.',
    switches: 'CAI 255 signs at the Fiumari car park; the Fosso Fiumicino di San Paolo; Campodonatino and Casa Campodonato; the Fosso del Perone; San Paolo in Alpe and its church; back the same way.',
    routeNumbers: 'Start at the Fiumari car park and follow the CAI 255 signs across the Fosso Fiumicino and up past Campodonatino to San Paolo in Alpe, then come back the same way to Fiumari.',
    shade: 40, heat: 'moderate', hz: ['WILD', 'A steady climb of about 370 m in under 3 km: go at your dog’s pace'], terrainType: 'Mountain path',
    shadeDesc: 'Partly in the woods; open on the meadow of San Paolo in Alpe.',
    terrainDesc: 'A short, steady climb from the upper Bidente valley past abandoned farmsteads to San Paolo in Alpe, a deserted mountain village on a wide meadow with views over the park’s forests.',
    waterDesc: 'Streams at the Fosso Fiumicino and the Fosso del Perone; OSM maps no fountain. Bring water for your dog.',
    tips: 'Start at the Fiumari car park: 2.7 km and about 370 m up to San Paolo in Alpe, then the same way back, about 2 h 50 in all, measured by ORMA. The meadow at the top is a lovely picnic stop.',
    desc: 'CAI path 255 from Fiumari up to the abandoned mountain village of San Paolo in Alpe: 5.4 km there and back with 409 m of climb, about 2 h 50.',
    it: {
      itName: 'Da Fiumari al borgo abbandonato di San Paolo in Alpe, sentiero CAI 255',
      gloss: 'il sentiero CAI 255 nel Parco Nazionale delle Foreste Casentinesi, dal parcheggio di Fiumari in alta valle del Bidente su un sentiero di montagna oltre Campodonatino fino al borgo di montagna abbandonato di San Paolo in Alpe e alla sua chiesa, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 255 da Fiumari fino al borgo di montagna abbandonato di San Paolo in Alpe: 5,4 km andata e ritorno con 409 m di dislivello, circa 2 h 50.',
      tips: 'Parti dal parcheggio di Fiumari: 2,7 km e circa 370 m di salita fino a San Paolo in Alpe, poi ritorno per la stessa via, circa 2 h 50 in tutto, misurate da ORMA. Il prato in cima è una bella sosta per il picnic.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'In parte nel bosco; scoperto sul prato di San Paolo in Alpe.',
      terrainDesc: 'Una salita breve e costante dall’alta valle del Bidente oltre poderi abbandonati fino a San Paolo in Alpe, borgo di montagna disabitato su un ampio prato con vista sulle foreste del parco.',
      waterDesc: 'Torrenti al Fosso Fiumicino e al Fosso del Perone; OSM non segna fontane. Porta acqua per il cane.',
      startLabel: 'Il parcheggio di Fiumari in alta valle del Bidente, dove parte il sentiero CAI 255',
      start: 'Parti dal parcheggio di Fiumari, frazione dell’alta valle del Bidente sopra Corniolo, dove parte il sentiero CAI 255.',
      sequence: 'Il sentiero 255 lascia Fiumari, attraversa il Fosso Fiumicino di San Paolo e sale con costanza oltre i ruderi di Campodonatino e Casa Campodonato, attraverso il Fosso del Perone, fino a San Paolo in Alpe, borgo di montagna abbandonato su un ampio prato con la chiesa di Sant’Agostino, a circa 1.000 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 255 al parcheggio di Fiumari; il Fosso Fiumicino di San Paolo; Campodonatino e Casa Campodonato; il Fosso del Perone; San Paolo in Alpe e la sua chiesa; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita costante di circa 370 m in meno di 3 km: segui il ritmo del cane'],
      more: { 'Fiumari': 'Fiumari', 'San Paolo in Alpe': 'San Paolo in Alpe', 'Campodonatino': 'Campodonatino', 'Casa Campodonato': 'Casa Campodonato', 'Fosso Fiumicino di San Paolo': 'Fosso Fiumicino di San Paolo', 'Fosso Fiumicino': 'Fosso Fiumicino', 'Fosso del Perone': 'Fosso del Perone', 'Sant’Agostino': 'Sant’Agostino', "Sant'Agostino": "Sant'Agostino", 'Corniolo': 'Corniolo', 'Bidente': 'Bidente', '255': '255' },
    },
  },
  {
    id: 'casentino-243-campigna-rifugio-villaneta', code: '243', rel: 4036916, op: 'CAI Ravenna',
    name: 'From Campigna along CAI path 243 past the Villaneta and Ballatoio huts to Le Cullacce',
    slug: 'campigna-sentiero-243-villaneta-ballatoio',
    gloss: 'CAI path 243 in the Foreste Casentinesi National Park, from Campigna and its forest museum through the old fir and beech forest past the Villaneta and Ballatoio huts and the Fonte del Raggio to Le Cullacce, and back the same way',
    pageName: '243 Campigna – Percorso 245',
    quote: 'OSM route 243 · from Campigna to Percorso 245 · operator CAI Ravenna · distance 3.5 km',
    area: 'Campigna – Villaneta – Le Cullacce (Foreste Casentinesi)',
    km1: 5, distance: 9.9, elevation: 563, hours: '4.24', time: '4:15',
    comment: 'Commune: Santa Sofia. Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4036916 (CAI 243, operator CAI Ravenna, distance tag 3.5 km, which looks short), 4.95 km chained, reversed to start at Campigna. Measured by ORMA, EU-DEM 25 m: 1,069 m at Campigna, 1,007 m at Le Cullacce, 252/311 m up and down one way; there and back 9.9 km, 563 m, DIN 4 h 14. Roads: none; the start is by the forest museum and the car park in Campigna. Ground: mountain path 3.8 km, tracks 1.15 km; 25 m tagged T3 (a short rough step). OSM: drinking water at the Rifugio Villaneta and the Bivacco Ragù at about 1.1 km, the Rifugio Ballatoio at about 3 km, the Fonte del Raggio at about 4.5 km. Shade: OSM maps almost no woods here (1%), though the path runs in the forest of Campigna; given as mostly shaded. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The forest museum and car park in Campigna, where CAI path 243 starts',
    start: 'Start in Campigna, the forest settlement high on the Romagna side of the park, by the forest museum, the Hotel Granduca and the car park, where CAI path 243 starts.',
    sequence: 'Path 243 leaves Campigna through the old fir and beech forest to the Rifugio Villaneta, a hut with drinking water, then runs on through the forest, up and down on a mountain path and tracks, past the Rifugio Ballatoio and the Fonte del Raggio to Le Cullacce, where it meets path 245. Come back the same way.',
    switches: 'CAI 243 signs by the forest museum in Campigna; the Rifugio Villaneta; the Rifugio Ballatoio; the Fonte del Raggio; Le Cullacce and the 245 junction; back the same way.',
    routeNumbers: 'Start by the forest museum in Campigna and follow the CAI 243 signs through the forest past the Villaneta and Ballatoio huts and the Fonte del Raggio to Le Cullacce, then come back the same way.',
    shade: 85, heat: 'low', hz: ['WILD', 'One short rough step (about 25 m) on the path: help your dog over it'], terrainType: 'Mountain path and forest track',
    shadeDesc: 'Mostly shaded in the old forest of Campigna.',
    terrainDesc: 'A rolling forest walk from Campigna through some of the oldest fir and beech woods of the Apennines, past two mountain huts and a spring.',
    waterDesc: 'Drinking water at the Rifugio Villaneta and at the Fonte del Raggio.',
    tips: 'Start in Campigna: 5 km through the forest past the Villaneta and Ballatoio huts to Le Cullacce, then the same way back, about 4 h 15 in all, measured by ORMA. For a short walk, turn back at the Rifugio Villaneta.',
    desc: 'CAI path 243 from Campigna through the old forest past the Villaneta and Ballatoio huts to Le Cullacce: 9.9 km there and back with 563 m of climb, about 4 h 15.',
    it: {
      itName: 'Da Campigna ai rifugi Villaneta e Ballatoio e alle Cullacce, sentiero CAI 243',
      gloss: 'il sentiero CAI 243 nel Parco Nazionale delle Foreste Casentinesi, da Campigna e dal suo museo forestale nell’antica foresta di abeti e faggi oltre i rifugi Villaneta e Ballatoio e la Fonte del Raggio fino alle Cullacce, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 243 da Campigna nell’antica foresta oltre i rifugi Villaneta e Ballatoio fino alle Cullacce: 9,9 km andata e ritorno con 563 m di dislivello, circa 4 h 15.',
      tips: 'Parti da Campigna: 5 km nella foresta oltre i rifugi Villaneta e Ballatoio fino alle Cullacce, poi ritorno per la stessa via, circa 4 h 15 in tutto, misurate da ORMA. Per una camminata breve, torna indietro al Rifugio Villaneta.',
      terrainType: 'Sentiero di montagna e pista forestale',
      shadeDesc: 'Per lo più all’ombra nell’antica foresta di Campigna.',
      terrainDesc: 'Una camminata ondulata nella foresta da Campigna, tra alcune delle più antiche abetine e faggete dell’Appennino, oltre due rifugi di montagna e una fonte.',
      waterDesc: 'Acqua potabile al Rifugio Villaneta e alla Fonte del Raggio.',
      startLabel: 'Il museo forestale e il parcheggio di Campigna, dove parte il sentiero CAI 243',
      start: 'Parti da Campigna, il villaggio forestale in alto sul versante romagnolo del parco, presso il museo forestale, l’Hotel Granduca e il parcheggio, dove parte il sentiero CAI 243.',
      sequence: 'Il sentiero 243 lascia Campigna nell’antica foresta di abeti e faggi fino al Rifugio Villaneta, con acqua potabile, poi prosegue nella foresta, con saliscendi su un sentiero di montagna e piste forestali, oltre il Rifugio Ballatoio e la Fonte del Raggio fino alle Cullacce, dove incontra il sentiero 245. Torna per la stessa via.',
      switches: 'Cartelli CAI 243 presso il museo forestale di Campigna; il Rifugio Villaneta; il Rifugio Ballatoio; la Fonte del Raggio; le Cullacce e il bivio con il 245; ritorno per la stessa via.',
      hz: ['WILD', 'Un breve passaggio accidentato (circa 25 m) sul sentiero: aiuta il cane a superarlo'],
      more: { 'Campigna': 'Campigna', 'Rifugio Villaneta': 'Rifugio Villaneta', 'Villaneta': 'Villaneta', 'Rifugio Ballatoio': 'Rifugio Ballatoio', 'Ballatoio': 'Ballatoio', 'Fonte del Raggio': 'Fonte del Raggio', 'Le Cullacce': 'Le Cullacce', 'Cullacce': 'Cullacce', 'Bivacco Ragù': 'Bivacco Ragù', 'Hotel Granduca': 'Hotel Granduca', '243': '243', '245': '245' },
    },
  },
  {
    id: 'casentino-289-tre-faggi-poggio-palaio', code: '289', rel: 4036923, op: 'Parco Nazionale delle Foreste Casentinesi',
    name: 'From the Passo dei Tre Faggi up park path 289 past Secchiete to the Poggio Palaio',
    slug: 'passo-dei-tre-faggi-sentiero-289-poggio-palaio',
    gloss: 'park path 289 of the Foreste Casentinesi National Park, from the Passo dei Tre Faggi on the road between Corniolo and Campigna up tracks and a mountain path past the old farmsteads of Il Poderone and Secchiete to the Poggio Palaio, and back the same way',
    pageName: '289 Tre Faggi – Sentiero 253',
    quote: 'OSM route 289 · from Tre Faggi to Sentiero 253 · operator Parco delle Foreste Casentinesi · distance 4.4 km',
    area: 'Passo dei Tre Faggi – Poggio Palaio (Foreste Casentinesi, upper Bidente valley)',
    km1: 4.3, distance: 8.5, elevation: 498, hours: '3.72', time: '3:45',
    comment: 'Commune: Santa Sofia. Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4036923 (path 289, operator the park, distance tag 4.4 km), 4.26 km chained, from the SP4 del Bidente at the Passo dei Tre Faggi. Measured by ORMA, EU-DEM 25 m: 944 m at the pass to 1,259 m at the 253 junction, 405/93 m up and down one way; there and back 8.53 km, 498 m, DIN 3 h 43. Roads: none beyond the SP4 at the start. Ground: mountain path 2.7 km, track 1.6 km. OSM: the Fosso delle Mandriacce at 1.1 km, the Poggio Palaio at 3.5 km. Shade 12% on OSM woods (patchy mapping); given as partly shaded. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The Passo dei Tre Faggi on the SP4 between Corniolo and Campigna, where park path 289 starts',
    start: 'Start at the Passo dei Tre Faggi, on the SP4 del Bidente road between Corniolo and Campigna, where park path 289 leaves the road.',
    sequence: 'Path 289 leaves the pass on a track past the old farmsteads of Il Poderone and Casina San Francesco, crosses the Fosso delle Mandriacce and climbs on a mountain path past Secchiete and over the Poggio Palaio to the junction with path 253, at about 1,260 m. Come back the same way.',
    switches: 'Park path 289 signs at the Passo dei Tre Faggi; Il Poderone and Casina San Francesco; the Fosso delle Mandriacce; Secchiete; the Poggio Palaio; the 253 junction; back the same way.',
    routeNumbers: 'Start at the Passo dei Tre Faggi on the SP4 and follow the park’s signs for path 289 past Il Poderone and Secchiete up over the Poggio Palaio to the 253 junction, then come back the same way.',
    shade: 50, heat: 'moderate', hz: ['WILD', 'The start is on the SP4 at the pass: keep your dog on a short lead at the road'], terrainType: 'Track and mountain path',
    shadeDesc: 'Partly in the woods; open by the old farmsteads.',
    terrainDesc: 'A steady climb from a road pass past abandoned mountain farmsteads and through the woods to a high top on the ridge of the upper Bidente valley.',
    waterDesc: 'The Fosso delle Mandriacce low down; OSM maps no fountain. Bring water for your dog.',
    tips: 'Start at the Passo dei Tre Faggi: 4.3 km and about 400 m up past the Poggio Palaio to the 253 junction, then the same way back, about 3 h 45 in all, measured by ORMA.',
    desc: 'Park path 289 from the Passo dei Tre Faggi past old farmsteads to the Poggio Palaio: 8.5 km there and back with 498 m of climb, about 3 h 45.',
    it: {
      itName: 'Dal Passo dei Tre Faggi al Poggio Palaio, sentiero 289',
      gloss: 'il sentiero 289 del Parco Nazionale delle Foreste Casentinesi, dal Passo dei Tre Faggi sulla strada tra Corniolo e Campigna su carrarecce e un sentiero di montagna oltre i vecchi poderi del Poderone e di Secchiete fino al Poggio Palaio, e ritorno per la stessa via',
      desc: 'Il sentiero 289 del Parco dal Passo dei Tre Faggi oltre vecchi poderi fino al Poggio Palaio: 8,5 km andata e ritorno con 498 m di dislivello, circa 3 h 45.',
      tips: 'Parti dal Passo dei Tre Faggi: 4,3 km e circa 400 m di salita oltre il Poggio Palaio fino al bivio con il 253, poi ritorno per la stessa via, circa 3 h 45 in tutto, misurate da ORMA.',
      terrainType: 'Carrareccia e sentiero di montagna',
      shadeDesc: 'In parte nel bosco; scoperto presso i vecchi poderi.',
      terrainDesc: 'Una salita costante da un valico stradale oltre poderi di montagna abbandonati e nel bosco fino a una cima alta sul crinale dell’alta valle del Bidente.',
      waterDesc: 'Il Fosso delle Mandriacce in basso; OSM non segna fontane. Porta acqua per il cane.',
      startLabel: 'Il Passo dei Tre Faggi sulla SP4 tra Corniolo e Campigna, dove parte il sentiero 289 del Parco',
      start: 'Parti dal Passo dei Tre Faggi, sulla SP4 del Bidente tra Corniolo e Campigna, dove il sentiero 289 del Parco lascia la strada.',
      sequence: 'Il sentiero 289 lascia il passo su una carrareccia oltre i vecchi poderi del Poderone e di Casina San Francesco, attraversa il Fosso delle Mandriacce e sale su un sentiero di montagna oltre Secchiete e il Poggio Palaio fino al bivio con il sentiero 253, a circa 1.260 m. Torna per la stessa via.',
      switches: 'Cartelli del sentiero 289 al Passo dei Tre Faggi; il Poderone e Casina San Francesco; il Fosso delle Mandriacce; Secchiete; il Poggio Palaio; il bivio con il 253; ritorno per la stessa via.',
      hz: ['WILD', 'La partenza è sulla SP4 al passo: alla strada tieni il cane al guinzaglio corto'],
      more: { 'Passo dei Tre Faggi': 'Passo dei Tre Faggi', 'Tre Faggi': 'Tre Faggi', 'Poggio Palaio': 'Poggio Palaio', 'Il Poderone': 'Il Poderone', 'Poderone': 'Poderone', 'Casina San Francesco': 'Casina San Francesco', 'Secchiete': 'Secchiete', 'Fosso delle Mandriacce': 'Fosso delle Mandriacce', 'SP4': 'SP4', 'Corniolo': 'Corniolo', 'Campigna': 'Campigna', 'Bidente': 'Bidente', '289': '289', '253': '253' },
    },
  },
  {
    id: 'casentino-271-gorgomaggio-poggio-montironi', code: '271', rel: 4040668, op: 'Comune di Santa Sofia',
    name: 'From Gorgomaggio near Spescia up path 271 through the woods to the Poggio Montironi',
    slug: 'santa-sofia-spescia-sentiero-271-poggio-montironi',
    gloss: 'path 271 in the Foreste Casentinesi National Park, from Gorgomaggio near the hamlet of Spescia above Santa Sofia up woodland tracks and a mountain path past a chapel and Alpicella to a viewpoint at the Poggio Montironi on the ridge, and back the same way',
    pageName: '271 Spescia – Poggio Montironi',
    quote: 'OSM route 271 · from Spescia to Sentiero 301 (Poggio Montironi) · operator Comune di Santa Sofia · distance 6.4 km',
    area: 'Spescia – Poggio Montironi (Santa Sofia, Foreste Casentinesi)',
    km1: 6.3, distance: 12.6, elevation: 583, hours: '4.88', time: '4:55',
    comment: 'Commune: Santa Sofia, which keeps the path. Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4040668 (path 271, operator Comune di Santa Sofia, distance tag 6.4 km), 6.32 km chained, from the lane at Gorgomaggio. Measured by ORMA, EU-DEM 25 m: 433 m at Gorgomaggio to 948 m at the Poggio Montironi, 549/35 m up and down one way; there and back 12.64 km, 583 m, DIN 4 h 53. Roads: 25 m of lane. Ground: mountain path 3.45 km, tracks 2.85 km. OSM: a chapel at 1.9 km, Alpicella at 2.7 km, a viewpoint at the top. Shade 83% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'Gorgomaggio near the hamlet of Spescia above Santa Sofia, where path 271 starts',
    start: 'Start at Gorgomaggio, by the lane near the hamlet of Spescia in the Bidente valley above Santa Sofia, where path 271 starts.',
    sequence: 'Path 271 climbs from Gorgomaggio past Spescia and Poggiolino on woodland tracks, past a small chapel and the old farmstead of Alpicella, then on a mountain path up through the woods past Castellonchio to the viewpoint at the Poggio Montironi, at about 950 m, where it meets path 301. Come back the same way.',
    switches: 'Path 271 signs at Gorgomaggio; Spescia and Poggiolino; the chapel; Alpicella; the mountain path through the woods; the viewpoint at the Poggio Montironi and the 301 junction; back the same way.',
    routeNumbers: 'Start at Gorgomaggio near Spescia and follow the signs for path 271 up the woodland tracks past the chapel and Alpicella to the viewpoint at the Poggio Montironi, then come back the same way.',
    shade: 83, heat: 'low', hz: ['WILD', 'A long climb of about 550 m: carry water for your dog'], terrainType: 'Woodland tracks and mountain path',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A long woodland climb from the Bidente valley above Santa Sofia past old farmsteads and a chapel to a viewpoint on the ridge of the park.',
    waterDesc: 'OSM maps no water on the path. Bring plenty of water for your dog.',
    tips: 'Start at Gorgomaggio near Spescia: 6.3 km and about 550 m up to the viewpoint at the Poggio Montironi, then the same way back, about 4 h 55 in all, measured by ORMA. Turn back at the chapel for a shorter walk.',
    desc: 'Path 271 from Gorgomaggio near Spescia through the woods to the viewpoint at the Poggio Montironi: 12.6 km there and back with 583 m of climb, about 4 h 55.',
    it: {
      itName: 'Da Gorgomaggio presso Spescia al Poggio Montironi, sentiero 271',
      gloss: 'il sentiero 271 nel Parco Nazionale delle Foreste Casentinesi, da Gorgomaggio presso la frazione di Spescia sopra Santa Sofia su carrarecce nel bosco e un sentiero di montagna oltre una cappella e Alpicella fino a un belvedere al Poggio Montironi sul crinale, e ritorno per la stessa via',
      desc: 'Il sentiero 271 da Gorgomaggio presso Spescia nel bosco fino al belvedere del Poggio Montironi: 12,6 km andata e ritorno con 583 m di dislivello, circa 4 h 55.',
      tips: 'Parti da Gorgomaggio presso Spescia: 6,3 km e circa 550 m di salita fino al belvedere del Poggio Montironi, poi ritorno per la stessa via, circa 4 h 55 in tutto, misurate da ORMA. Per una camminata più breve torna indietro alla cappella.',
      terrainType: 'Carrarecce nel bosco e sentiero di montagna',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una lunga salita nel bosco dalla valle del Bidente sopra Santa Sofia oltre vecchi poderi e una cappella fino a un belvedere sul crinale del parco.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta molta acqua per il cane.',
      startLabel: 'Gorgomaggio presso la frazione di Spescia sopra Santa Sofia, dove parte il sentiero 271',
      start: 'Parti da Gorgomaggio, sulla stradina presso la frazione di Spescia in valle del Bidente sopra Santa Sofia, dove parte il sentiero 271.',
      sequence: 'Il sentiero 271 sale da Gorgomaggio oltre Spescia e Poggiolino su carrarecce nel bosco, oltre una piccola cappella e il vecchio podere di Alpicella, poi su un sentiero di montagna nel bosco oltre Castellonchio fino al belvedere del Poggio Montironi, a circa 950 m, dove incontra il sentiero 301. Torna per la stessa via.',
      switches: 'Cartelli del sentiero 271 a Gorgomaggio; Spescia e Poggiolino; la cappella; Alpicella; il sentiero di montagna nel bosco; il belvedere del Poggio Montironi e il bivio con il 301; ritorno per la stessa via.',
      hz: ['WILD', 'Una lunga salita di circa 550 m: porta acqua per il cane'],
      more: { 'Gorgomaggio': 'Gorgomaggio', 'Spescia': 'Spescia', 'Poggiolino': 'Poggiolino', 'Alpicella': 'Alpicella', 'Castellonchio': 'Castellonchio', 'Poggio Montironi': 'Poggio Montironi', 'Santa Sofia': 'Santa Sofia', 'Bidente': 'Bidente', '271': '271', '301': '301' },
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
  w.dogNotes = DOGS;
  w.sources = [PARK_RULE, NATIONAL];
  w.links = [PARK_PAGE, NATIONAL_LINK];
  w.line = { guidefile: `apennines-casentino-3/osm-${w.rel}.gpx`, km: w.distance, ascent: w.elevation, time: w.time };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: DOGS_IT };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'time', 'op']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 12 (Foreste Casentinesi National Park, upper Bidente valley)',
  at: '2026-12-11T20:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the numbered hiking routes of the Foreste Casentinesi National Park on OpenStreetMap, kept by the park and the CAI sections that waymark them',
    publisher: 'Parco Nazionale delle Foreste Casentinesi, Club Alpino Italiano (section of Ravenna) and the Comune di Santa Sofia, on OpenStreetMap',
    operator: 'Club Alpino Italiano',
    authority: 'the CAI section that numbers, waymarks and keeps the path, inside the Parco Nazionale delle Foreste Casentinesi',
    tag: 'CAI waymarked path',
    name: 'CAI paths of the Foreste Casentinesi',
    oneWayNote: 'and the route gives the one-way length only, so the round trip’s length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code}: ${w.pageName} (relation ${w.rel})`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s line`,
    linkLabel: w => `Path ${w.pageName} (OpenStreetMap relation ${w.rel})`,
    header: () => 'new-trail Apennines, Foreste Casentinesi batch 3',
  },
  countNote: 'with four more walks in the Foreste Casentinesi National Park, in the upper Bidente valley: Fiumari to San Paolo in Alpe, Campigna past the Villaneta hut, the Passo dei Tre Faggi to the Poggio Palaio and Spescia to the Poggio Montironi.',
  walks,
};

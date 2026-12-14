// Apennines batch 10 (Foreste Casentinesi National Park: CAI paths on both the Tuscan and the Romagna side).
// Screened 11 December 2026 from the CAI-numbered OSM route relations in and around the Parco Nazionale delle Foreste
// Casentinesi, Monte Falterona e Campigna (operators CAI Firenze, CAI Cesena, CAI Faenza). 154 routes measured; the ones
// in zone A (Sasso Fratino, La Pietra, Monte Falco: entry only with the park's authorisation) are out. These five have
// a road or village at the start, under 300 m of road, and fit the caps; none touches zone A (zonecheck.py).
// Each line is the path's own OSM route relation, chained way by way and drawn from the road end (177 and 407 reversed).
// The OSM relations are kept by the CAI sections that waymark the paths. Length, climb and time measured by ORMA on the
// line (EU-DEM 25 m, DIN 33466), there and back on the same path. No photos: map picture.
// Held: 912, 907, 909A, 914A/B (Vallombrosa reserve: dog rule not checked yet), 555 (forest road almost all the way),
// 239 (575 m of road), 221/922/419 (over 300 m of road), 3 Montelleri (no road at either end), 235/233 (no road end).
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
    id: 'casentino-917-borbotto-sorgente-arno', code: '917', rel: 2400076, op: 'CAI Firenze',
    name: 'From the Fonte del Borbotto along CAI path 917 to the spring of the Arno under Monte Falterona',
    slug: 'falterona-borbotto-sentiero-917-sorgente-arno',
    gloss: 'CAI path 917 in the Foreste Casentinesi National Park, from the Fonte del Borbotto picnic area up a mountain path and track past the Gorga Nera and the Valico delle Crocicchie to the spring of the Arno, Capo d’Arno, under Monte Falterona, and back the same way',
    pageName: '917 Fonte del Borbotto – Sorgente dell’Arno',
    quote: 'OSM route 917 · from Fonte del Borbotto to Sorgente dell’Arno · operator CAI Firenze · distance 2.7 km',
    area: 'Fonte del Borbotto – Capo d’Arno (Monte Falterona, Foreste Casentinesi)',
    km1: 2.7, distance: 5.4, elevation: 290, hours: '2.22', time: '2:15',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 2400076 (CAI 917, operator CAI Firenze, distance tag 2.7 km), 2.68 km chained, from the Fonte del Borbotto car park. Measured by ORMA, EU-DEM 25 m: 1,212 m at the Borbotto to 1,376 m at Capo d’Arno, 232/58 m up and down one way; there and back 5.36 km, 290 m, DIN 2 h 13. Roads: 25 m of unpaved road at the start. Ground: mountain path 1.6 km, track 1.0 km. OSM: drinking water, picnic site and the Rifugio Borbotto at the start; a spring at 1.4 km; Capo d’Arno at 2.68 km. Shade 0% on OSM woods (beech woods are mapped patchily here). No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The Fonte del Borbotto picnic area and car park under Monte Falterona, where CAI path 917 starts',
    start: 'Start at the Fonte del Borbotto, a spring, picnic area and car park with a small hut on the road below Monte Falterona, where CAI path 917 starts.',
    sequence: 'Path 917 climbs from the Borbotto on a mountain path and a track past the Gorga Nera and over the Valico delle Crocicchie, past a spring, to Capo d’Arno, the spring of the river Arno, at about 1,360 m under the top of Monte Falterona. Come back the same way.',
    switches: 'CAI 917 signs at the Fonte del Borbotto; the Gorga Nera; the Valico delle Crocicchie; the spring on the way; Capo d’Arno, the spring of the Arno; back the same way.',
    routeNumbers: 'Start at the Fonte del Borbotto car park and follow the CAI 917 signs up past the Gorga Nera and over the Valico delle Crocicchie to Capo d’Arno, the spring of the Arno, then come back the same way.',
    shade: 40, heat: 'low', hz: ['WILD', 'The start is by the road at the Borbotto car park: keep your dog close there'], terrainType: 'Mountain path and track',
    shadeDesc: 'Partly in the beech woods of Monte Falterona; open in places.',
    terrainDesc: 'A short climb through the beech forest of Monte Falterona to Capo d’Arno, the spring where the river Arno is born, one of the best-known places in the park.',
    waterDesc: 'Drinking water at the Fonte del Borbotto at the start, a spring on the way and the Arno spring at the turning point.',
    tips: 'Start at the Fonte del Borbotto: 2.7 km and about 230 m up to Capo d’Arno, then the same way back, about 2 h 15 in all, measured by ORMA. Water for your dog at both ends.',
    desc: 'CAI path 917 from the Fonte del Borbotto through the beech woods of Monte Falterona to the spring of the Arno: 5.4 km there and back with 290 m of climb, about 2 h 15.',
    it: {
      itName: 'Dalla Fonte del Borbotto alla sorgente dell’Arno, sentiero CAI 917',
      gloss: 'il sentiero CAI 917 nel Parco Nazionale delle Foreste Casentinesi, dall’area picnic della Fonte del Borbotto su un sentiero di montagna e una carrareccia oltre la Gorga Nera e il Valico delle Crocicchie fino alla sorgente dell’Arno, Capo d’Arno, sotto il Monte Falterona, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 917 dalla Fonte del Borbotto nelle faggete del Monte Falterona fino alla sorgente dell’Arno: 5,4 km andata e ritorno con 290 m di dislivello, circa 2 h 15.',
      tips: 'Parti dalla Fonte del Borbotto: 2,7 km e circa 230 m di salita fino a Capo d’Arno, poi ritorno per la stessa via, circa 2 h 15 in tutto, misurate da ORMA. Acqua per il cane a entrambe le estremità.',
      terrainType: 'Sentiero di montagna e carrareccia',
      shadeDesc: 'In parte nelle faggete del Monte Falterona; scoperto in alcuni tratti.',
      terrainDesc: 'Una breve salita nella faggeta del Monte Falterona fino a Capo d’Arno, la sorgente dove nasce l’Arno, uno dei luoghi più conosciuti del parco.',
      waterDesc: 'Acqua potabile alla Fonte del Borbotto alla partenza, una sorgente lungo la via e la sorgente dell’Arno al punto di ritorno.',
      startLabel: 'L’area picnic e il parcheggio della Fonte del Borbotto sotto il Monte Falterona, dove parte il sentiero CAI 917',
      start: 'Parti dalla Fonte del Borbotto, fonte, area picnic e parcheggio con un piccolo rifugio sulla strada sotto il Monte Falterona, dove parte il sentiero CAI 917.',
      sequence: 'Il sentiero 917 sale dal Borbotto su un sentiero di montagna e una carrareccia oltre la Gorga Nera e il Valico delle Crocicchie, oltre una sorgente, fino a Capo d’Arno, la sorgente dell’Arno, a circa 1.360 m sotto la cima del Monte Falterona. Torna per la stessa via.',
      switches: 'Cartelli CAI 917 alla Fonte del Borbotto; la Gorga Nera; il Valico delle Crocicchie; la sorgente lungo la via; Capo d’Arno, la sorgente dell’Arno; ritorno per la stessa via.',
      hz: ['WILD', 'La partenza è sulla strada presso il parcheggio del Borbotto: lì tieni il cane vicino'],
      more: { 'Fonte del Borbotto': 'Fonte del Borbotto', 'Borbotto': 'Borbotto', 'Rifugio Borbotto': 'Rifugio Borbotto', 'Gorga Nera': 'Gorga Nera', 'Valico delle Crocicchie': 'Valico delle Crocicchie', 'Capo d’Arno': 'Capo d’Arno', "Capo d'Arno": "Capo d'Arno", 'Arno': 'Arno', 'Sorgente dell’Arno': 'Sorgente dell’Arno', "Sorgente dell'Arno": "Sorgente dell'Arno", 'Monte Falterona': 'Monte Falterona', 'Falterona': 'Falterona', '917': '917' },
    },
  },
  {
    id: 'casentino-407-san-benedetto-acquacheta', code: '407', rel: 4029907, op: 'CAI Faenza',
    name: 'From San Benedetto in Alpe along CAI path 407 up the Acquacheta valley to the waterfall and the Romiti',
    slug: 'san-benedetto-in-alpe-sentiero-407-cascata-acquacheta',
    gloss: 'CAI path 407 in the Foreste Casentinesi National Park, from the village of San Benedetto in Alpe up the wooded valley of the Acquacheta stream to the Acquacheta waterfall and the meadow of I Romiti, and back the same way',
    pageName: '407 San Benedetto in Alpe – I Romiti (Acquacheta)',
    quote: 'OSM route 407 · from San Benedetto in Alpe to I Romiti · operator CAI Faenza · distance 4.4 km',
    area: 'San Benedetto in Alpe – Acquacheta waterfall (Foreste Casentinesi, Romagna side)',
    km1: 4.5, distance: 9, elevation: 262, hours: '2.93', time: '2:55',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4029907 (CAI 407, operator CAI Faenza, distance tag 4.4 km), 4.47 km chained, reversed to start at the visitor centre in San Benedetto in Alpe. Measured by ORMA, EU-DEM 25 m: 524 m at San Benedetto, 712 m at I Romiti; there and back 8.95 km, 262 m, DIN 2 h 56. Roads: none; the start is the park visitor centre and car park on the SS67 in the village. Ground: mountain path 4.5 km. OSM: the Acquacheta waterfall viewpoint, the Lavane and Ca’ del Vento waterfalls, drinking water and a picnic site near I Romiti; the Ca’ del Rospo bivouac at 2.4 km. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture (Commons photos of the Lavane waterfall are 26 m off the line, not of the walk).',
    startLabel: 'The park visitor centre in San Benedetto in Alpe, where CAI path 407 starts',
    start: 'Start in San Benedetto in Alpe, a village on the Muraglione road on the Romagna side of the park, by the park visitor centre and car park, where CAI path 407 starts.',
    sequence: 'Path 407 leaves the village and follows the wooded valley of the Acquacheta stream upstream, gently up and down on a mountain path, past the Ca’ del Rospo bivouac and a small waterfall, to the viewpoint over the Acquacheta waterfall and the meadow of I Romiti with its old hermitage. Come back the same way.',
    switches: 'CAI 407 signs at the visitor centre in San Benedetto in Alpe; the path up the Acquacheta valley; the Ca’ del Rospo bivouac; the viewpoint over the Acquacheta waterfall; the meadow of I Romiti; back the same way.',
    routeNumbers: 'Start at the park visitor centre in San Benedetto in Alpe and follow the CAI 407 signs up the Acquacheta valley past the Ca’ del Rospo bivouac to the Acquacheta waterfall and I Romiti, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'The path runs above the stream in places: keep your dog close where the bank is steep, and away from the rocks at the waterfall'], terrainType: 'Mountain path',
    shadeDesc: 'Shaded almost all the way in the woods of the valley.',
    terrainDesc: 'A classic walk up a wooded stream valley to the Acquacheta waterfall, the cascade Dante describes in the Inferno, and the quiet meadow of the old Romiti hermitage.',
    waterDesc: 'The Acquacheta stream runs beside much of the path; OSM maps drinking water near I Romiti.',
    tips: 'Start at the visitor centre in San Benedetto in Alpe: 4.5 km up the valley to the Acquacheta waterfall, then the same way back, about 3 h in all, measured by ORMA. Busy on summer weekends: go early.',
    desc: 'CAI path 407 from San Benedetto in Alpe up the wooded Acquacheta valley to the Acquacheta waterfall: 9 km there and back with 262 m of climb, about 3 h.',
    it: {
      itName: 'Da San Benedetto in Alpe alla cascata dell’Acquacheta, sentiero CAI 407',
      gloss: 'il sentiero CAI 407 nel Parco Nazionale delle Foreste Casentinesi, dal paese di San Benedetto in Alpe su per la valle boscosa del torrente Acquacheta fino alla cascata dell’Acquacheta e al pianoro dei Romiti, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 407 da San Benedetto in Alpe su per la valle boscosa dell’Acquacheta fino alla cascata: 9 km andata e ritorno con 262 m di dislivello, circa 3 h.',
      tips: 'Parti dal centro visita di San Benedetto in Alpe: 4,5 km su per la valle fino alla cascata dell’Acquacheta, poi ritorno per la stessa via, circa 3 h in tutto, misurate da ORMA. Molto frequentato nei fine settimana d’estate: parti presto.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'All’ombra del bosco della valle quasi per tutto il percorso.',
      terrainDesc: 'Una camminata classica su per una valle boscosa fino alla cascata dell’Acquacheta, quella descritta da Dante nell’Inferno, e al tranquillo pianoro dell’antico eremo dei Romiti.',
      waterDesc: 'Il torrente Acquacheta scorre accanto a gran parte del sentiero; OSM segna acqua potabile presso i Romiti.',
      startLabel: 'Il centro visita del parco a San Benedetto in Alpe, dove parte il sentiero CAI 407',
      start: 'Parti da San Benedetto in Alpe, paese sulla strada del Muraglione sul versante romagnolo del parco, presso il centro visita e il parcheggio, dove parte il sentiero CAI 407.',
      sequence: 'Il sentiero 407 lascia il paese e risale la valle boscosa del torrente Acquacheta, con brevi saliscendi su un sentiero di montagna, oltre il bivacco Ca’ del Rospo e una piccola cascata, fino al belvedere sulla cascata dell’Acquacheta e al pianoro dei Romiti con il suo antico eremo. Torna per la stessa via.',
      switches: 'Cartelli CAI 407 al centro visita di San Benedetto in Alpe; il sentiero su per la valle dell’Acquacheta; il bivacco Ca’ del Rospo; il belvedere sulla cascata dell’Acquacheta; il pianoro dei Romiti; ritorno per la stessa via.',
      hz: ['WILD', 'In alcuni tratti il sentiero corre sopra il torrente: tieni il cane vicino dove la sponda è ripida e lontano dalle rocce della cascata'],
      more: { 'San Benedetto in Alpe': 'San Benedetto in Alpe', 'Acquacheta': 'Acquacheta', 'I Romiti': 'I Romiti', 'Romiti': 'Romiti', 'Ca’ del Rospo': 'Ca’ del Rospo', 'Muraglione': 'Muraglione', 'Dante': 'Dante', 'Inferno': 'Inferno', '407': '407' },
    },
  },
  {
    id: 'casentino-177-gualchiere-passo-di-serra', code: '177', rel: 920690, op: 'CAI Cesena',
    name: 'From Gualchiere up the Mulattiera del Granduca, CAI path 177, through the forest to the Passo di Serra',
    slug: 'gualchiere-mulattiera-del-granduca-sentiero-177-passo-di-serra',
    gloss: 'CAI path 177, the Mulattiera del Granduca, in the Foreste Casentinesi National Park, from Gualchiere up the old grand-ducal mule track through the forest past the Nasseto bivouac to the Passo di Serra on the ridge between Tuscany and Romagna, and back the same way',
    pageName: '177 Mulattiera del Granduca (Gualchiere – Passo di Serra)',
    quote: 'OSM route 177 · Mulattiera del Granduca · from Gualchiere to Passo di Serra · operator CAI Cesena · distance 4.9 km',
    area: 'Gualchiere – Passo di Serra (Mulattiera del Granduca, Foreste Casentinesi)',
    km1: 5.1, distance: 10.1, elevation: 625, hours: '4.6', time: '4:35',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 920690 (CAI 177, “Mulattiera del Granduca”, operator CAI Cesena, distance tag 4.9 km), 5.06 km chained, reversed to start at the Gualchiere car park. Measured by ORMA, EU-DEM 25 m: 535 m at Gualchiere to 1,119 m at the Passo di Serra, 601/24 m up and down one way; there and back 10.13 km, 625 m, DIN 4 h 36. Roads: none; the start is the car park at Gualchiere at the end of the road. Ground: mountain path 4.7 km, track 0.4 km. OSM: the Nasseto bivouac at 2.9 km from the start. Shade 96% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The car park at Gualchiere, where CAI path 177, the Mulattiera del Granduca, starts',
    start: 'Start at the car park at Gualchiere, at the end of the road in the valley below the Passo di Serra, where CAI path 177, the Mulattiera del Granduca, starts.',
    sequence: 'Path 177 follows the old grand-ducal mule track up from Gualchiere past the Maestà Balassini shrine, crosses the Fosso della Bura and climbs steadily through the forest past the Nasseto bivouac to the Passo di Serra, at about 1,120 m on the ridge between Tuscany and Romagna. Come back the same way.',
    switches: 'CAI 177 signs at the Gualchiere car park; the Maestà Balassini; the Fosso della Bura; the Nasseto bivouac; the Passo di Serra; back the same way.',
    routeNumbers: 'Start at the Gualchiere car park and follow the CAI 177 signs up the Mulattiera del Granduca past the Maestà Balassini and the Nasseto bivouac to the Passo di Serra, then come back the same way.',
    shade: 96, heat: 'low', hz: ['WILD', 'A steady climb of about 600 m: go at your dog’s pace and carry water'], terrainType: 'Old mule track',
    shadeDesc: 'Shaded almost all the way in the forest.',
    terrainDesc: 'A historic mule track built for the grand dukes of Tuscany, climbing through deep forest from a hidden valley to an old pass on the Apennine ridge, part of the pilgrims’ Via Romea.',
    waterDesc: 'Several streams cross the path low down; OSM maps no fountain. Bring water for your dog for the upper part.',
    tips: 'Start at the Gualchiere car park: 5.1 km and about 600 m up the Mulattiera del Granduca to the Passo di Serra, then the same way back, about 4 h 35 in all, measured by ORMA. The Nasseto bivouac makes a good halfway stop.',
    desc: 'CAI path 177, the Mulattiera del Granduca, from Gualchiere through the forest to the Passo di Serra: 10.1 km there and back with 625 m of climb, about 4 h 35.',
    it: {
      itName: 'Da Gualchiere al Passo di Serra per la Mulattiera del Granduca, sentiero CAI 177',
      gloss: 'il sentiero CAI 177, la Mulattiera del Granduca, nel Parco Nazionale delle Foreste Casentinesi, da Gualchiere su per l’antica mulattiera granducale nella foresta oltre il bivacco di Nasseto fino al Passo di Serra sul crinale tra Toscana e Romagna, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 177, la Mulattiera del Granduca, da Gualchiere nella foresta fino al Passo di Serra: 10,1 km andata e ritorno con 625 m di dislivello, circa 4 h 35.',
      tips: 'Parti dal parcheggio di Gualchiere: 5,1 km e circa 600 m di salita sulla Mulattiera del Granduca fino al Passo di Serra, poi ritorno per la stessa via, circa 4 h 35 in tutto, misurate da ORMA. Il bivacco di Nasseto è una buona sosta a metà strada.',
      terrainType: 'Antica mulattiera',
      shadeDesc: 'All’ombra della foresta quasi per tutto il percorso.',
      terrainDesc: 'Una mulattiera storica costruita per i granduchi di Toscana, che sale nella foresta fitta da una valle nascosta a un antico valico sul crinale appenninico, lungo la Via Romea dei pellegrini.',
      waterDesc: 'Nella parte bassa il sentiero attraversa diversi fossi; OSM non segna fontane. Porta acqua per il cane per la parte alta.',
      startLabel: 'Il parcheggio di Gualchiere, dove parte il sentiero CAI 177, la Mulattiera del Granduca',
      start: 'Parti dal parcheggio di Gualchiere, alla fine della strada nella valle sotto il Passo di Serra, dove parte il sentiero CAI 177, la Mulattiera del Granduca.',
      sequence: 'Il sentiero 177 segue l’antica mulattiera granducale da Gualchiere oltre la Maestà Balassini, attraversa il Fosso della Bura e sale con costanza nella foresta oltre il bivacco di Nasseto fino al Passo di Serra, a circa 1.120 m sul crinale tra Toscana e Romagna. Torna per la stessa via.',
      switches: 'Cartelli CAI 177 al parcheggio di Gualchiere; la Maestà Balassini; il Fosso della Bura; il bivacco di Nasseto; il Passo di Serra; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita costante di circa 600 m: segui il ritmo del cane e porta acqua'],
      more: { 'Gualchiere': 'Gualchiere', 'Mulattiera del Granduca': 'Mulattiera del Granduca', 'Passo di Serra': 'Passo di Serra', 'Maestà Balassini': 'Maestà Balassini', 'Fosso della Bura': 'Fosso della Bura', 'Nasseto': 'Nasseto', 'Bivacco Nasseto': 'Bivacco Nasseto', 'Via Romea': 'Via Romea', '177': '177' },
    },
  },
  {
    id: 'casentino-405-osteria-nuova-crocione', code: '405', rel: 4030033, op: 'CAI Faenza',
    name: 'From Osteria Nuova on the Muraglione road up CAI path 405 through the woods to Il Crocione',
    slug: 'osteria-nuova-sentiero-405-il-crocione',
    gloss: 'CAI path 405 in the Foreste Casentinesi National Park, from Osteria Nuova on the Muraglione road up a woodland path past old farmhouses to Il Crocione and the Croce all’Eremo, and back the same way',
    pageName: '405 Osteria Nuova – Il Crocione',
    quote: 'OSM route 405 · from S.S. 67 (Osteria Nuova) to Percorso CAI 419 (il Crocione) · operator CAI Faenza · distance 3.2 km',
    area: 'Osteria Nuova – Il Crocione (Foreste Casentinesi, Romagna side)',
    km1: 3, distance: 6.1, elevation: 331, hours: '2.57', time: '2:35',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 4030033 (CAI 405, operator CAI Faenza, distance tag 3.2 km), 3.04 km chained, from the SS67 at Osteria Nuova. Measured by ORMA, EU-DEM 25 m: 638 m at Osteria Nuova to 969 m at Il Crocione, 331/0 m up and down one way; there and back 6.09 km, 331 m, DIN 2 h 34. Roads: none beyond the SS67 crossing at the start. Ground: mountain path 2.65 km, track 0.4 km. OSM: a car park and the Croce all’Eremo at the top. Shade 91% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'Osteria Nuova on the SS67 Muraglione road, where CAI path 405 leaves the road',
    start: 'Start at Osteria Nuova, a hamlet on the SS67 Muraglione road between San Benedetto in Alpe and Portico, where CAI path 405 leaves the road.',
    sequence: 'Path 405 leaves the main road and climbs steadily through the woods past the old farmhouses of Casa Erta and Casa Bargelli, across several streams, to Il Crocione and the Croce all’Eremo, at about 970 m, where it meets path 419. Come back the same way.',
    switches: 'CAI 405 signs at Osteria Nuova on the SS67; Casa Erta and Casa Bargelli; the stream crossings; Il Crocione and the Croce all’Eremo; the 419 junction; back the same way.',
    routeNumbers: 'Start at Osteria Nuova on the SS67 and follow the CAI 405 signs up through the woods past Casa Erta and Casa Bargelli to Il Crocione and the 419 junction, then come back the same way.',
    shade: 91, heat: 'low', hz: ['WILD', 'The path starts on the SS67, a main road: keep your dog on a short lead until you are on the path'], terrainType: 'Woodland path',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A steady woodland climb from the Montone valley past abandoned farmhouses to a cross on the ridge above San Benedetto in Alpe.',
    waterDesc: 'Several streams cross the path; OSM maps no fountain. Bring water for your dog.',
    tips: 'Start at Osteria Nuova: 3 km and about 330 m up to Il Crocione, then the same way back, about 2 h 35 in all, measured by ORMA.',
    desc: 'CAI path 405 from Osteria Nuova up through the woods to Il Crocione: 6.1 km there and back with 331 m of climb, about 2 h 35.',
    it: {
      itName: 'Da Osteria Nuova al Crocione nel bosco, sentiero CAI 405',
      gloss: 'il sentiero CAI 405 nel Parco Nazionale delle Foreste Casentinesi, da Osteria Nuova sulla strada del Muraglione su per un sentiero nel bosco oltre vecchi poderi fino al Crocione e alla Croce all’Eremo, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 405 da Osteria Nuova nel bosco fino al Crocione: 6,1 km andata e ritorno con 331 m di dislivello, circa 2 h 35.',
      tips: 'Parti da Osteria Nuova: 3 km e circa 330 m di salita fino al Crocione, poi ritorno per la stessa via, circa 2 h 35 in tutto, misurate da ORMA.',
      terrainType: 'Sentiero nel bosco',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una salita costante nel bosco dalla valle del Montone oltre poderi abbandonati fino a una croce sul crinale sopra San Benedetto in Alpe.',
      waterDesc: 'Il sentiero attraversa diversi fossi; OSM non segna fontane. Porta acqua per il cane.',
      startLabel: 'Osteria Nuova sulla SS67 del Muraglione, dove il sentiero CAI 405 lascia la strada',
      start: 'Parti da Osteria Nuova, frazione sulla SS67 del Muraglione tra San Benedetto in Alpe e Portico, dove il sentiero CAI 405 lascia la strada.',
      sequence: 'Il sentiero 405 lascia la strada statale e sale con costanza nel bosco oltre i vecchi poderi di Casa Erta e Casa Bargelli, attraversando diversi fossi, fino al Crocione e alla Croce all’Eremo, a circa 970 m, dove incontra il sentiero 419. Torna per la stessa via.',
      switches: 'Cartelli CAI 405 a Osteria Nuova sulla SS67; Casa Erta e Casa Bargelli; gli attraversamenti dei fossi; il Crocione e la Croce all’Eremo; il bivio con il 419; ritorno per la stessa via.',
      hz: ['WILD', 'Il sentiero parte dalla SS67, una strada principale: tieni il cane al guinzaglio corto finché non sei sul sentiero'],
      more: { 'Osteria Nuova': 'Osteria Nuova', 'Osteria Nova': 'Osteria Nova', 'Il Crocione': 'Il Crocione', 'Crocione': 'Crocione', 'Croce all’Eremo': 'Croce all’Eremo', "Croce all'Eremo": "Croce all'Eremo", 'Casa Erta': 'Casa Erta', 'Casa Bargelli': 'Casa Bargelli', 'Muraglione': 'Muraglione', 'Montone': 'Montone', 'Portico': 'Portico', 'San Benedetto in Alpe': 'San Benedetto in Alpe', 'SS67': 'SS67', '405': '405', '419': '419' },
    },
  },
  {
    id: 'casentino-211-molinaccio-casanova-dell-alpe', code: '211', rel: 3958144, op: 'CAI Cesena',
    name: 'From Molinaccio up CAI path 211 through the forest to the mountain hamlet of Casanova dell’Alpe',
    slug: 'molinaccio-sentiero-211-casanova-dell-alpe',
    gloss: 'CAI path 211 in the Foreste Casentinesi National Park, from Molinaccio in the Bidente valley past the old Cortine mill up through the forest to the mountain hamlet of Casanova dell’Alpe and its church, and back the same way',
    pageName: '211 Molinaccio – Casanova dell’Alpe',
    quote: 'OSM route 211 · from Molinaccio to Casanova dell’Alpe · operator CAI Cesena · distance 4.8 km',
    area: 'Molinaccio – Casanova dell’Alpe (Foreste Casentinesi, upper Bidente valley)',
    km1: 4.7, distance: 9.4, elevation: 640, hours: '4.59', time: '4:35',
    comment: 'Park: Parco Nazionale delle Foreste Casentinesi (dogs on a lead); outside zone A (zonecheck.py, 0 m). Line: OSM relation 3958144 (CAI 211, operator CAI Cesena, distance tag 4.8 km), 4.70 km chained, from the Santa Sofia–Pietrapazza road at Molinaccio. Measured by ORMA, EU-DEM 25 m: 480 m at Molinaccio to 959 m at Casanova dell’Alpe, 560/80 m up and down one way; there and back 9.41 km, 640 m, DIN 4 h 35. Roads: none; the turning point is the end of the road at Casanova dell’Alpe. Ground: mountain path 4.65 km. OSM: the Mulino delle Cortine at 0.6 km, a viewpoint at 0.9 km, the Fonte della Spungazza at 3.0 km, drinking water and the church of Santa Maria del Carmine at Casanova. Shade 98% on OSM woods. No overlap with any ORMA walk. No photo: map picture (Commons photos near the mill are 45 m off or show other places).',
    startLabel: 'Molinaccio on the road from Santa Sofia to Pietrapazza, where CAI path 211 starts',
    start: 'Start at Molinaccio, on the road from Santa Sofia to Pietrapazza in the upper Bidente valley, where CAI path 211 leaves the road by the Ponte del Faggio.',
    sequence: 'Path 211 crosses the stream and climbs past the old Mulino delle Cortine and a viewpoint, then steadily up through the forest past the Fonte della Spungazza to Casanova dell’Alpe, a small mountain hamlet with its church of Santa Maria del Carmine, at about 960 m. Come back the same way.',
    switches: 'CAI 211 signs at Molinaccio by the Ponte del Faggio; the Mulino delle Cortine; the viewpoint; the Fonte della Spungazza; Casanova dell’Alpe and its church; back the same way.',
    routeNumbers: 'Start at Molinaccio by the Ponte del Faggio and follow the CAI 211 signs past the Mulino delle Cortine and the Fonte della Spungazza up to Casanova dell’Alpe, then come back the same way.',
    shade: 98, heat: 'low', hz: ['WILD', 'A long climb of about 560 m: go at your dog’s pace'], terrainType: 'Mountain path',
    shadeDesc: 'Shaded almost all the way in the forest.',
    terrainDesc: 'A long woodland climb from a stream in the wild upper Bidente valley past an old water mill to one of the last lived-in mountain hamlets of the park.',
    waterDesc: 'The stream at Molinaccio, the Fonte della Spungazza on the way and drinking water at Casanova dell’Alpe.',
    tips: 'Start at Molinaccio: 4.7 km and about 560 m up to Casanova dell’Alpe, then the same way back, about 4 h 35 in all, measured by ORMA. Water for your dog at the spring and in the hamlet.',
    desc: 'CAI path 211 from Molinaccio through the forest to the mountain hamlet of Casanova dell’Alpe: 9.4 km there and back with 640 m of climb, about 4 h 35.',
    it: {
      itName: 'Da Molinaccio a Casanova dell’Alpe nella foresta, sentiero CAI 211',
      gloss: 'il sentiero CAI 211 nel Parco Nazionale delle Foreste Casentinesi, da Molinaccio in valle del Bidente oltre l’antico mulino delle Cortine su nella foresta fino al borgo di montagna di Casanova dell’Alpe e alla sua chiesa, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 211 da Molinaccio nella foresta fino al borgo di montagna di Casanova dell’Alpe: 9,4 km andata e ritorno con 640 m di dislivello, circa 4 h 35.',
      tips: 'Parti da Molinaccio: 4,7 km e circa 560 m di salita fino a Casanova dell’Alpe, poi ritorno per la stessa via, circa 4 h 35 in tutto, misurate da ORMA. Acqua per il cane alla fonte e nel borgo.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'All’ombra della foresta quasi per tutto il percorso.',
      terrainDesc: 'Una lunga salita nel bosco da un torrente della selvaggia alta valle del Bidente, oltre un antico mulino ad acqua, fino a uno degli ultimi borghi di montagna abitati del parco.',
      waterDesc: 'Il torrente a Molinaccio, la Fonte della Spungazza lungo la via e acqua potabile a Casanova dell’Alpe.',
      startLabel: 'Molinaccio sulla strada da Santa Sofia a Pietrapazza, dove parte il sentiero CAI 211',
      start: 'Parti da Molinaccio, sulla strada da Santa Sofia a Pietrapazza in alta valle del Bidente, dove il sentiero CAI 211 lascia la strada presso il Ponte del Faggio.',
      sequence: 'Il sentiero 211 attraversa il torrente e sale oltre l’antico Mulino delle Cortine e un belvedere, poi con costanza nella foresta oltre la Fonte della Spungazza fino a Casanova dell’Alpe, piccolo borgo di montagna con la chiesa di Santa Maria del Carmine, a circa 960 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 211 a Molinaccio presso il Ponte del Faggio; il Mulino delle Cortine; il belvedere; la Fonte della Spungazza; Casanova dell’Alpe e la sua chiesa; ritorno per la stessa via.',
      hz: ['WILD', 'Una lunga salita di circa 560 m: segui il ritmo del cane'],
      more: { 'Molinaccio': 'Molinaccio', 'Casanova dell’Alpe': 'Casanova dell’Alpe', "Casanova dell'Alpe": "Casanova dell'Alpe", 'Ponte del Faggio': 'Ponte del Faggio', 'Mulino delle Cortine': 'Mulino delle Cortine', 'Fonte della Spungazza': 'Fonte della Spungazza', 'Santa Maria del Carmine': 'Santa Maria del Carmine', 'Santa Sofia': 'Santa Sofia', 'Pietrapazza': 'Pietrapazza', 'Bidente': 'Bidente', '211': '211' },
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
  w.shapeNote = `CAI path ${w.code} runs one way (${w.km1} km). ORMA walks it there and back on the same path: ${w.distance} km with ${w.elevation} m of climb, about ${w.time.replace(':', ' h ')}, the length, climb and time measured by ORMA.`;
  w.elevationText = `CAI path ${w.code} there and back on the same path: ${w.distance} km with ${w.elevation} m of climb in all (up and down added), about ${w.time.replace(':', ' h ')}, measured by ORMA on the line (EU-DEM 25 m, DIN 33466).`;
  w.photo = null; w.photoWanted = NOPHOTO;
  w.hazards = w.hz.map(h => HZ[h] || h);
  w.dogNotes = DOGS;
  w.sources = [PARK_RULE, NATIONAL];
  w.links = [PARK_PAGE, NATIONAL_LINK];
  w.line = { guidefile: `apennines-casentino-1/osm-${w.rel}.gpx`, km: w.distance, ascent: w.elevation, time: w.time };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: DOGS_IT };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'time', 'op']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 10 (Foreste Casentinesi National Park, CAI paths)',
  at: '2026-12-11T17:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the CAI-numbered hiking routes of the Foreste Casentinesi National Park on OpenStreetMap, kept by the CAI sections that waymark them',
    publisher: 'Club Alpino Italiano (sections of Firenze, Cesena and Faenza), on OpenStreetMap',
    operator: 'Club Alpino Italiano',
    authority: 'the CAI section that numbers, waymarks and keeps the path, inside the Parco Nazionale delle Foreste Casentinesi',
    tag: 'CAI waymarked path',
    name: 'CAI paths of the Foreste Casentinesi',
    oneWayNote: 'and the route gives the one-way length only, so the round trip’s length, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code}: ${w.pageName} (relation ${w.rel})`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s line`,
    linkLabel: w => `CAI path ${w.pageName} (OpenStreetMap relation ${w.rel})`,
    header: () => 'new-trail Apennines, Foreste Casentinesi batch 1',
  },
  countNote: 'with the first walks in the Foreste Casentinesi National Park: the spring of the Arno, the Acquacheta waterfall, the Mulattiera del Granduca, Il Crocione and Casanova dell’Alpe, on CAI paths.',
  walks,
};

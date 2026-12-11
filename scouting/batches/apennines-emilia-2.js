// Apennines batch 6 (Modena Apennines: paths of the Regione Emilia-Romagna path register, REER).
// Screened 11 December 2026 from the Tosco-Emiliano OSM pool matched to the register (see apennines-emilia-1.js).
// Dogs: Parco del Frignano NTA art. 9.5 (lead in zones B/C, banned in A/A1); 413 and 419 lie in zone B and the pre-park,
// none in A/A1 (Regione Emilia-Romagna zoning layer Parchi_Riserve_zone). 583 is outside the park: national rule only.
// Held from this pool: 429 Fellicarolo (825 m by the register, over the cap); 461, 475, 455, 403 (roads); hill paths 480, 670A, 624A, 618A, 16 wait for the hills lane.
'use strict';

const REER = { label: 'Regione Emilia-Romagna, Rete Escursionistica Emilia-Romagna (REER): the regional path register (WFS service)', url: 'https://servizigis.regione.emilia-romagna.it/wfs/rete_escursionistica?service=WFS&request=GetCapabilities' };
const GPX = code => `https://mappegis.regione.emilia-romagna.it/archiviogis/sentieriweb/gpx/${code}.gpx`;
const N2000 = { label: 'Regione Emilia-Romagna, Misure di conservazione dei siti Natura 2000 (BURERT n. 87 of 25 March 2024), Allegato 3: site-specific measures', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/n-87-del-25-03-2024-parte-seconda/misure-di-conservazione-dei-siti-natura-2000/allegato-3' };
const NATIONAL = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const N2000_RULE = 'Regione Emilia-Romagna, Natura 2000 site IT4020020 “Crinale dell’Appennino parmense”, site-specific measures (BURERT n. 87 of 25 March 2024, Allegato 3): “L’accesso al sito dei cani è consentito solo se condotti al guinzaglio” where the site overlaps a protected area (here the Parco regionale Valli del Cedra e del Parma and the Parco Nazionale dell’Appennino Tosco-Emiliano)';
const LEAD_N2000 = 'Keep your dog on a lead for the whole walk: the Natura 2000 site of the Parma ridge allows dogs only on a lead where it lies in the parks, as here.';
const LEAD_N2000_IT = 'Tieni il cane al guinzaglio per tutta la camminata: nel sito Natura 2000 del crinale parmense i cani sono ammessi solo al guinzaglio dove il sito ricade nei parchi, come qui.';
const LEAD = 'Keep your dog on a short lead near flocks, other walkers and the villages, as the national dog ordinance asks in public places.';
const LEAD_IT = 'Tieni il cane al guinzaglio corto vicino alle greggi, agli altri escursionisti e nei paesi, come chiede l’ordinanza nazionale sui cani nei luoghi pubblici.';
const WILD = 'Wolves, deer, roe deer and wild boar live in these mountains: keep your dog close and never let it chase wildlife';
const WILD_IT = 'In queste montagne vivono lupi, cervi, caprioli e cinghiali: tieni il cane vicino e non lasciarlo mai inseguire gli animali selvatici';
const FLOCKS = 'Sheep and cattle graze the open ground from late spring to autumn, sometimes guarded by sheepdogs: keep your dog close and give the flocks a wide berth';
const FLOCKS_IT = 'Da fine primavera all’autunno pecore e bovini pascolano nelle radure, a volte sorvegliati da cani da pastore: tieni il cane vicino e gira largo intorno alle greggi';
const T2 = 'Parts of the path are a rougher mountain path (T2 in OSM): steady footing needed, and turn back in mist, snow or storms';
const T2_IT = 'Alcuni tratti sono un sentiero di montagna più accidentato (T2 in OSM): serve passo sicuro; torna indietro con nebbia, neve o temporali';
const NOPHOTO = 'no Commons photo within 60 m of the line that shows the walk under a licence ORMA can use without a further check, and no Mapillary image within 20 m (checked 10 Dec 2026)';

const FRIG_RULE = 'Parco regionale dell’Alto Appennino Modenese (Parco del Frignano), Norme Tecniche di Attuazione of the park plan (D.G.R. 3337 of 23 December 1996), art. 9.5: dogs banned in zones A and A1, allowed in zones B and C “solo se tenuti a guinzaglio”; this path lies in zone B and the pre-park, outside zones A and A1 (checked against the regional zoning layer)';
const FRIG_LINK = { label: 'Regione Emilia-Romagna: Piano Territoriale del Parco dell’Alto Appennino Modenese, Norme Tecniche di Attuazione (PDF)', url: 'https://ambiente.regione.emilia-romagna.it/it/parchi-natura2000/consultazione/Programmi-Piani-e-Regolamenti/piani-programmi-e-regolamenti-del-settore-aree-protette/ptp/ptp-appennino-modenese/nta/@@download/file' };
const LEAD_FRIG = 'Keep your dog on a lead for the whole walk: the Parco del Frignano allows dogs only on a lead here, and bans them from its strictest zones on the high ridges, so stay on the path.';
const LEAD_FRIG_IT = 'Tieni il cane al guinzaglio per tutta la camminata: il Parco del Frignano qui ammette i cani solo al guinzaglio e li vieta nelle zone di massima tutela sui crinali, quindi resta sul sentiero.';

const walks = [
  {
    id: 'emilia-413-ospitale-croce-arcana', code: '413', reer: 'CAIHMOC4130', park: 'frig',
    name: 'From Ospitale up CAI path 413 over the Schiena dell’Asino to the Passo della Croce Arcana',
    slug: 'fanano-ospitale-sentiero-413-croce-arcana',
    gloss: 'CAI path 413 in the Modena Apennines, from the village of Ospitale above Fanano up tracks and paths through beech woods and over the Schiena dell’Asino ridge to the Passo della Croce Arcana, an old pass on the main ridge between Emilia and Tuscany, and back the same way',
    pageName: '413 Ospitale – Schiena dell’Asino – Passo della Croce Arcana', loop: false,
    quote: 'REER CAIHMOC4130 · Ospitale - Schiena dell’Asino - Passo di Croce Arcana · Partenza: Ospitale · Arrivo: Passo della Croce Arcana · Difficoltà: E · Lunghezza: 4568 m · Dislivello salita/discesa: 743/11 m · Tempo andata 02:15, ritorno 01:45 · Gestore: CAI Modena',
    area: 'Ospitale – Passo della Croce Arcana (Fanano, Parco del Frignano)',
    km1: 4.6, distance: 9.1, elevation: 754, hours: '4',
    comment: 'Commune: Fanano. Park: Parco regionale dell’Alto Appennino Modenese (Frignano): dogs on a lead in zones B and C, banned in zones A and A1 (NTA art. 9.5); the line lies in zone B and the pre-park, none in zones A/A1 (regional zoning layer). Register: REER CAIHMOC4130, grade E, kept by CAI Modena (updated 3 Nov 2025): 4,568 m one way, 743/11 m up and down, 2 h 15 out and 1 h 45 back. Roads: about 250 m of minor asphalt road out of Ospitale; ground: path 2.6 km, tracks 1.65 km. The line is the register’s GPX (4.48 km), drawn from Ospitale; OSM relation 1750341 has the same two ends. EU-DEM: 954 m at Ospitale to 1,668 m at the pass. A gravel road also reaches the pass from the Fanano side. OSM maps drinking-water points at Ospitale, at 0.4 km and by the Budale picnic site at 3.4 km. No overlap with any ORMA walk. Shade 66% on OSM woods. No photo: map picture.',
    startLabel: 'The village of Ospitale above Fanano, where CAI path 413 starts',
    start: 'Start in Ospitale, a village above Fanano on the road to the Passo della Croce Arcana, by the fountain in the square; CAI path 413 leaves the village past the cemetery.',
    sequence: 'Path 413 leaves Ospitale on the road past the cemetery and the commemorative pillar, then climbs on tracks and paths through beech woods to the Budale picnic site and its spring, and over the open Schiena dell’Asino ridge to the Passo della Croce Arcana, an old pass at about 1,670 m with a war memorial. Come back the same way.',
    switches: 'CAI 413 signs in the square at Ospitale; the road past the cemetery and the commemorative pillar; the tracks through the beech woods; the Budale picnic site and spring; the Schiena dell’Asino; the Passo della Croce Arcana; back the same way.',
    routeNumbers: 'Start in the square at Ospitale and follow the CAI 413 signs past the cemetery, up through the beech woods to the Budale picnic site and over the Schiena dell’Asino to the Passo della Croce Arcana, then come back the same way.',
    shade: 66, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'A steady climb of about 740 m: turn back in mist, snow or storms on the open ridge', 'The first stretch out of Ospitale is on the road: keep your dog close'], terrainType: 'Forest tracks and mountain path',
    shadeDesc: 'Shaded in the beech woods most of the way up; open on the ridge to the pass.',
    terrainDesc: 'A long, steady climb from the village of Ospitale through beech woods and over the open Schiena dell’Asino to the Passo della Croce Arcana, an old crossing of the main Apennine ridge with wide views over Tuscany and the Frignano.',
    waterDesc: 'Fountains in Ospitale and a spring by the Budale picnic site at about 3.4 km, per OSM. Bring water for your dog for the top.',
    tips: 'Start in Ospitale: 4.6 km and about 740 m up to the Passo della Croce Arcana, then the same way back, about 4 h by the register’s times. Fill up at the Budale spring on the way.',
    desc: 'CAI path 413 from Ospitale through beech woods and over the Schiena dell’Asino to the Passo della Croce Arcana: 9.1 km there and back with 754 m of climb, about 4 h.',
    it: {
      itName: 'Da Ospitale al Passo della Croce Arcana per la Schiena dell’Asino, sentiero CAI 413',
      gloss: 'il sentiero CAI 413 dell’Appennino modenese, dal paese di Ospitale sopra Fanano su carrarecce e sentieri nelle faggete e per il crinale della Schiena dell’Asino fino al Passo della Croce Arcana, antico valico sul crinale tra Emilia e Toscana, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 413 da Ospitale nelle faggete e per la Schiena dell’Asino fino al Passo della Croce Arcana: 9,1 km andata e ritorno con 754 m di dislivello, circa 4 h.',
      tips: 'Parti da Ospitale: 4,6 km e circa 740 m di salita fino al Passo della Croce Arcana, poi ritorno per la stessa via, circa 4 h secondo i tempi del catasto. Riempi la borraccia alla fonte del Budale lungo la salita.',
      terrainType: 'Carrarecce nel bosco e sentiero di montagna',
      shadeDesc: 'All’ombra nelle faggete per quasi tutta la salita; scoperto sul crinale fino al passo.',
      terrainDesc: 'Una salita lunga e regolare dal paese di Ospitale nelle faggete e per l’aperta Schiena dell’Asino fino al Passo della Croce Arcana, antico valico del crinale appenninico con ampie vedute sulla Toscana e sul Frignano.',
      waterDesc: 'Fontane a Ospitale e una fonte presso l’area picnic del Budale a circa 3,4 km, secondo OSM. Porta acqua per il cane per la parte alta.',
      startLabel: 'Il paese di Ospitale sopra Fanano, dove parte il sentiero CAI 413',
      start: 'Parti da Ospitale, paese sopra Fanano sulla strada per il Passo della Croce Arcana, presso la fontana in piazza; il sentiero CAI 413 esce dal paese oltre il cimitero.',
      sequence: 'Il sentiero 413 lascia Ospitale sulla strada oltre il cimitero e il pilastrino commemorativo, poi sale su carrarecce e sentieri nelle faggete fino all’area picnic del Budale con la sua fonte, e per l’aperta Schiena dell’Asino fino al Passo della Croce Arcana, antico valico a circa 1.670 m con un monumento ai caduti. Torna per la stessa via.',
      switches: 'Cartelli CAI 413 in piazza a Ospitale; la strada oltre il cimitero e il pilastrino; le carrarecce nelle faggete; l’area picnic e la fonte del Budale; la Schiena dell’Asino; il Passo della Croce Arcana; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'Una salita regolare di circa 740 m: torna indietro con nebbia, neve o temporali sul crinale aperto', 'Il primo tratto fuori da Ospitale è su strada: tieni il cane vicino'],
      more: { 'Ospitale': 'Ospitale', 'Fanano': 'Fanano', 'Schiena dell’Asino': 'Schiena dell’Asino', 'Passo della Croce Arcana': 'Passo della Croce Arcana', 'Croce Arcana': 'Croce Arcana', 'Budale': 'Budale', 'Frignano': 'Frignano', 'Parco del Frignano': 'Parco del Frignano', '413': '413' },
    },
  },
  {
    id: 'emilia-419-ospitale-passo-del-colombino', code: '419', reer: 'CAIHMOC4190', park: 'frig',
    name: 'From Ospitale up CAI path 419 through the beech woods to the Passo del Colombino and Monte Lancio',
    slug: 'fanano-ospitale-sentiero-419-passo-del-colombino',
    gloss: 'CAI path 419 in the Modena Apennines, from the village of Ospitale above Fanano up a path almost wholly in beech woods to the Passo del Colombino below Monte Lancio, and back the same way',
    pageName: '419 Ospitale – Mirandola – Il Colombino (Monte Lancio)', loop: false,
    quote: 'REER CAIHMOC4190 · Ospitale - Mirandola - Il Colombano · Partenza: Ospitale · Arrivo: Monte Lancio · Difficoltà: E · Lunghezza: 3321 m · Dislivello salita/discesa: 595/8 m · Tempo andata 02:00, ritorno 01:30 · Gestore: CAI Modena',
    area: 'Ospitale – Passo del Colombino (Fanano, Parco del Frignano)',
    km1: 3.3, distance: 6.6, elevation: 603, hours: '3.5',
    comment: 'Commune: Fanano. Park: Parco regionale dell’Alto Appennino Modenese (Frignano): dogs on a lead in zones B and C, banned in zones A and A1 (NTA art. 9.5); the line lies in zone B and the pre-park, none in zones A/A1 (regional zoning layer). Register: REER CAIHMOC4190, grade E, kept by CAI Modena (updated 3 Nov 2025): 3,321 m one way, 595/8 m up and down, 2 h out and 1 h 30 back. Roads: about 50 m of village lane in Ospitale; ground: path 2.9 km, track 0.3 km. The line is the register’s GPX (3.24 km), drawn from Ospitale; OSM relation 357960 has the same two ends (Passo del Colombino). EU-DEM: 951 m at Ospitale to about 1,520 m. OSM maps a drinking-water point in Ospitale. No overlap with any ORMA walk. Shade 95% on OSM woods. No photo: map picture.',
    startLabel: 'The village of Ospitale above Fanano, where CAI path 419 starts',
    start: 'Start in Ospitale, a village above Fanano, by the square; CAI path 419 leaves the village past the cemetery.',
    sequence: 'Path 419 leaves Ospitale past the cemetery and climbs steadily on a path through the beech woods, past the old farms of Casa Gioiello and the Mirandola slope, to the Passo del Colombino, a wooded saddle at about 1,520 m below Monte Lancio. Come back the same way.',
    switches: 'CAI 419 signs in Ospitale by the cemetery; the climb through the beech woods; the old farms on the slope; the Passo del Colombino below Monte Lancio; back the same way.',
    routeNumbers: 'Start by the square in Ospitale and follow the CAI 419 signs past the cemetery and up through the beech woods to the Passo del Colombino below Monte Lancio, then come back the same way.',
    shade: 95, heat: 'low', hz: ['WILD', 'A steady climb of about 600 m: allow time and turn back in snow or storms'], terrainType: 'Woodland path',
    shadeDesc: 'Almost wholly shaded in beech woods.',
    terrainDesc: 'A steady climb from the village of Ospitale through deep beech woods to a wooded saddle below Monte Lancio, a cool walk for hot summer days.',
    waterDesc: 'A fountain in Ospitale at the start; OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start in Ospitale: 3.3 km and about 600 m up to the Passo del Colombino, then the same way back, about 3 h 30 by the register’s times. Almost all in the shade: good on hot days.',
    desc: 'CAI path 419 from Ospitale through the beech woods to the Passo del Colombino below Monte Lancio: 6.6 km there and back with 603 m of climb, about 3 h 30.',
    it: {
      itName: 'Da Ospitale al Passo del Colombino nelle faggete, sentiero CAI 419',
      gloss: 'il sentiero CAI 419 dell’Appennino modenese, dal paese di Ospitale sopra Fanano su un sentiero quasi tutto nelle faggete fino al Passo del Colombino sotto il Monte Lancio, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 419 da Ospitale nelle faggete fino al Passo del Colombino sotto il Monte Lancio: 6,6 km andata e ritorno con 603 m di dislivello, circa 3 h 30.',
      tips: 'Parti da Ospitale: 3,3 km e circa 600 m di salita fino al Passo del Colombino, poi ritorno per la stessa via, circa 3 h 30 secondo i tempi del catasto. Quasi tutto all’ombra: ottimo nelle giornate calde.',
      terrainType: 'Sentiero nel bosco',
      shadeDesc: 'Quasi tutto all’ombra delle faggete.',
      terrainDesc: 'Una salita regolare dal paese di Ospitale in fitte faggete fino a una sella boscosa sotto il Monte Lancio, una camminata fresca per le giornate calde d’estate.',
      waterDesc: 'Una fontana a Ospitale alla partenza; OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Il paese di Ospitale sopra Fanano, dove parte il sentiero CAI 419',
      start: 'Parti da Ospitale, paese sopra Fanano, presso la piazza; il sentiero CAI 419 esce dal paese oltre il cimitero.',
      sequence: 'Il sentiero 419 lascia Ospitale oltre il cimitero e sale regolare su un sentiero nelle faggete, oltre i vecchi poderi di Casa Gioiello e il versante della Mirandola, fino al Passo del Colombino, una sella boscosa a circa 1.520 m sotto il Monte Lancio. Torna per la stessa via.',
      switches: 'Cartelli CAI 419 a Ospitale presso il cimitero; la salita nelle faggete; i vecchi poderi sul versante; il Passo del Colombino sotto il Monte Lancio; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita regolare di circa 600 m: prenditi il tempo e torna indietro con neve o temporali'],
      more: { 'Ospitale': 'Ospitale', 'Fanano': 'Fanano', 'Passo del Colombino': 'Passo del Colombino', 'Il Colombino': 'Il Colombino', 'Il Colombano': 'Il Colombano', 'Monte Lancio': 'Monte Lancio', 'Mirandola': 'Mirandola', 'Casa Gioiello': 'Casa Gioiello', 'Parco del Frignano': 'Parco del Frignano', '419': '419' },
    },
  },
  {
    id: 'emilia-583-barigazzo-monte-cantiere', code: '583', reer: 'CAIHMOC5830', park: null,
    name: 'From Barigazzo up path 583 through the beech woods to Monte Cantiere',
    slug: 'lama-mocogno-barigazzo-sentiero-583-monte-cantiere',
    gloss: 'path 583 in the Modena Apennines, from the village of Barigazzo on the Via Giardini up tracks and paths through beech woods and juniper clearings to the top of Monte Cantiere, and back the same way',
    pageName: '583 Barigazzo – Monte Cantiere', loop: false,
    quote: 'REER CAIHMOC5830 · Barigazzo - Monte Cantiere · Partenza: Barigazzo · Arrivo: Monte Cantiere · Difficoltà: E · Lunghezza: 3026 m · Dislivello salita/discesa: 425/21 m · Tempo andata 01:30, ritorno 01:00',
    area: 'Barigazzo – Monte Cantiere (Lama Mocogno, Modena Apennines)',
    km1: 3.0, distance: 6.1, elevation: 446, hours: '2.5',
    comment: 'Commune: Lama Mocogno (Barigazzo). No park on the line (outside the Parco del Frignano, regional zoning layer); no Natura 2000 dog clause. Register: REER CAIHMOC5830, grade E (updated 7 Nov 2025; keeper not given): 3,026 m one way, 425/21 m up and down, 1 h 30 out and 1 h back. Roads: about 75 m of village lane at the start; ground: tracks about 1.2 km, paths about 1.7 km. The line is the register’s GPX (2.98 km), drawn from Barigazzo; OSM relation 5878159 has the same two ends. EU-DEM: 1,203 m at Barigazzo to 1,592 m on Monte Cantiere. OSM maps a drinking-water point and a board at the start. No overlap with any ORMA walk. Shade 81% on OSM woods. No photo: map picture.',
    startLabel: 'Barigazzo on the Via Giardini (Lama Mocogno), where path 583 starts',
    start: 'Start in Barigazzo, a village on the Via Giardini (the old Modena–Pistoia road) in the commune of Lama Mocogno, by the fountain and board where path 583 leaves Via Boccasuolo.',
    sequence: 'Path 583 leaves Barigazzo on Via Boccasuolo and climbs on tracks and paths through the beech woods, past the Bosco delle Campane and the juniper clearings of I Ginepri, to the top of Monte Cantiere at about 1,600 m. Come back the same way.',
    switches: 'Path 583 board and fountain in Barigazzo; Via Boccasuolo; the tracks through the beech woods; the Bosco delle Campane; I Ginepri; the top of Monte Cantiere; back the same way.',
    routeNumbers: 'Start by the fountain in Barigazzo and follow the path 583 signs along Via Boccasuolo and up through the beech woods past the Bosco delle Campane to the top of Monte Cantiere, then come back the same way.',
    shade: 81, heat: 'low', hz: ['WILD', 'FLOCKS'], terrainType: 'Forest tracks and paths',
    shadeDesc: 'Mostly shaded in beech woods; open on the top.',
    terrainDesc: 'A climb from the village of Barigazzo through beech woods and juniper clearings to Monte Cantiere, a wooded summit of the Modena Apennines with views to Monte Cimone.',
    waterDesc: 'A fountain at the start in Barigazzo; OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start by the fountain in Barigazzo: 3 km and about 400 m up to Monte Cantiere, then the same way back, about 2 h 30 by the register’s times. Mostly in the shade.',
    desc: 'Path 583 from Barigazzo through the beech woods to Monte Cantiere: 6.1 km there and back with 446 m of climb, about 2 h 30.',
    it: {
      itName: 'Da Barigazzo al Monte Cantiere nelle faggete, sentiero 583',
      gloss: 'il sentiero 583 dell’Appennino modenese, dal paese di Barigazzo sulla Via Giardini su carrarecce e sentieri tra faggete e radure di ginepro fino alla cima del Monte Cantiere, e ritorno per la stessa via',
      desc: 'Il sentiero 583 da Barigazzo nelle faggete fino al Monte Cantiere: 6,1 km andata e ritorno con 446 m di dislivello, circa 2 h 30.',
      tips: 'Parti dalla fontana di Barigazzo: 3 km e circa 400 m di salita fino al Monte Cantiere, poi ritorno per la stessa via, circa 2 h 30 secondo i tempi del catasto. Per lo più all’ombra.',
      terrainType: 'Carrarecce e sentieri nel bosco',
      shadeDesc: 'Per lo più all’ombra delle faggete; scoperto in cima.',
      terrainDesc: 'Una salita dal paese di Barigazzo tra faggete e radure di ginepro fino al Monte Cantiere, cima boscosa dell’Appennino modenese con vista sul Monte Cimone.',
      waterDesc: 'Una fontana alla partenza a Barigazzo; OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Barigazzo sulla Via Giardini (Lama Mocogno), dove parte il sentiero 583',
      start: 'Parti da Barigazzo, paese sulla Via Giardini (l’antica strada Modena–Pistoia) nel comune di Lama Mocogno, presso la fontana e la bacheca dove il sentiero 583 lascia Via Boccasuolo.',
      sequence: 'Il sentiero 583 lascia Barigazzo per Via Boccasuolo e sale su carrarecce e sentieri nelle faggete, oltre il Bosco delle Campane e le radure di ginepro dei Ginepri, fino alla cima del Monte Cantiere a circa 1.600 m. Torna per la stessa via.',
      switches: 'Bacheca e fontana del 583 a Barigazzo; Via Boccasuolo; le carrarecce nelle faggete; il Bosco delle Campane; I Ginepri; la cima del Monte Cantiere; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS'],
      more: { 'Barigazzo': 'Barigazzo', 'Lama Mocogno': 'Lama Mocogno', 'Via Giardini': 'Via Giardini', 'Via Boccasuolo': 'Via Boccasuolo', 'Monte Cantiere': 'Monte Cantiere', 'Bosco delle Campane': 'Bosco delle Campane', 'I Ginepri': 'I Ginepri', 'Monte Cimone': 'Monte Cimone', '583': '583' },
    },
  },
];
const HZ = { WILD, FLOCKS, T2 };
const HZ_IT = { WILD: WILD_IT, FLOCKS: FLOCKS_IT, T2: T2_IT };
const hm = h => `${Math.floor(Number(h))}:${String(Math.round((Number(h) % 1) * 60)).padStart(2, '0')}`;
for (const w of walks) {
  const it = w.it;

  w.page = GPX(w.reer);
  w.pageLabelText = `Regione Emilia-Romagna path register (REER): path ${w.code}, ${w.pageName} (${w.reer}, official GPX)`;
  w.guidance = { mode: 'landmarks', start: w.start, sequence: w.sequence, switches: w.switches };
  w.shapeNote = `There and back on the same path: the register’s path ${w.code}, ${w.km1} km each way, walked out and back.`;
  w.elevationText = `The register’s figures, there and back: ${w.distance} km, ${w.elevation} m of climb (up and down added), about ${hm(w.hours).replace(':', ' h ')} (time out plus time back), grade E.`;
  w.photo = null; w.photoWanted = NOPHOTO;
  w.hazards = w.hz.map(h => HZ[h] || h);
  w.dogNotes = w.park ? LEAD_FRIG : LEAD;
  w.sources = w.park ? [FRIG_RULE, NATIONAL] : [NATIONAL];
  w.links = [{ label: w.pageLabelText, url: w.page }, REER, ...(w.park ? [FRIG_LINK] : []), NATIONAL_LINK];
  w.line = { guidefile: `apennines-emilia-2/${w.reer}.gpx`, km: w.distance, ascent: w.elevation, time: hm(w.hours) };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.park ? LEAD_FRIG_IT : LEAD_IT,
  };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'park']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 6 (Modena Apennines, paths of the Regione Emilia-Romagna path register)',
  at: '2026-12-11T02:00:00.000Z',
  region: 'apennines',
  source: {
    portal: 'the Regione Emilia-Romagna path register (Rete Escursionistica Emilia-Romagna, REER)',
    publisher: 'Regione Emilia-Romagna, Rete Escursionistica Emilia-Romagna (REER), with the CAI sections and parks that keep each path',
    operator: 'Regione Emilia-Romagna (REER)',
    authority: 'Regione Emilia-Romagna, which keeps the regional path register, and the CAI section or park that keeps and waymarks each path',
    tag: 'regional path register',
    name: 'Rete Escursionistica Emilia-Romagna',
    oneWayNote: 'and the register gives one-way figures, so the walk is the path there and back: twice the length, the climb up and down added, the time out plus the time back',
    pageLabel: w => w.pageLabelText,
    guideLabel: w => `Regione Emilia-Romagna path register: GPX of path ${w.code} (${w.reer})`,
    linkLabel: w => `Path ${w.code}: ${w.pageName} (Regione Emilia-Romagna path register)`,
    header: () => 'new-trail Apennines, Modena Apennines batch 1',
  },
  countNote: 'with the first walks in the Modena Apennines, three paths of the Emilia-Romagna path register: Ospitale to the Passo della Croce Arcana and to the Passo del Colombino, and Barigazzo to Monte Cantiere.',
  walks,
};

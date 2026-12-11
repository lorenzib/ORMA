// Apennines batch 7 (western Parma Apennines: paths of the Regione Emilia-Romagna path register, REER).
// Screened 11 December 2026: the emiliawest OSM pool (44.42–44.85 N, 9.20–10.05 E) matched to the register.
// Dogs: only IT4020020 (Parma ridge) binds a lead (725). Held: 845A San Vincenzo and 733 Il Tugo (asphalt over 300 m each way), 103 (no road at either end).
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

const walks = [
  {
    id: 'emilia-725-lagdei-bocchetta-del-tavola', code: '725', reer: 'CAIPRMHPRO7250', n2000: true,
    name: 'From the Rifugio Lagdei up CAI path 725 past the Chiastra and Gramigneto springs to the Bocchetta del Tavola',
    slug: 'corniglio-lagdei-sentiero-725-bocchetta-del-tavola',
    gloss: 'CAI path 725 in the Parma Apennines, from the Rifugio Lagdei in the upper Parma valley up through meadows and past mountain springs to the Bocchetta del Tavola and the open ground of the Ronchi di Luciano, and back the same way',
    pageName: '725 Rifugio Lagdei – Bocchetta di Monte Tavola', loop: false,
    quote: 'REER CAIPRMHPRO7250 · Rifugio Lagdei - Bocchetta di Monte Tavola - Percorso 725A · Difficoltà: E · Lunghezza: 3434 m · Dislivello salita/discesa: 74/380 m · Tempo andata 01:45, ritorno 01:30 · Gestore: CAI Parma',
    area: 'Lagdei – Bocchetta del Tavola (Corniglio, upper Parma valley)',
    km1: 3.4, distance: 6.9, elevation: 454, hours: '3.25',
    comment: 'Commune: Corniglio. Protected areas: Parco regionale Valli del Cedra e del Parma (Cento Laghi) and the Parco Nazionale dell’Appennino Tosco-Emiliano (no dog rule in either); Natura 2000 site IT4020020, dogs on a lead (BURERT 87/2024, Allegato 3). Register: REER CAIPRMHPRO7250, grade E, kept by CAI Parma (updated 29 Apr 2024): 3,434 m one way, drawn from the top (74 m up, 380 m down that way), 1 h 45 and 1 h 30; ORMA walks it up from Lagdei. Roads: none; the path starts by the Rifugio Lagdei and its car park. Ground: mountain path 2.5 km, track 0.7 km. The line is the register’s GPX reversed to run from Lagdei (3.43 km); OSM relation 418976 has the same two ends. EU-DEM: 1,252 m at Lagdei to 1,571 m. OSM maps the Chiastra and Gramigneto springs and a drinking-water point at about 1.4 km. Shares only the Lagdei start with the 727 walk. No photo: map picture.',
    startLabel: 'The Rifugio Lagdei in the upper Parma valley, where CAI path 725 starts',
    start: 'Start at the Rifugio Lagdei, a hut at the end of the road up the Parma valley above Bosco di Corniglio, by the car park and the boards of the old peat bog; CAI path 725 starts by the hut.',
    sequence: 'Path 725 leaves Lagdei past the nature-trail boards and the fork with path 725B, climbs past the Chiastra spring and the meadows of Prato della Valle and Roncobuono, past a drinking-water point and the Gramigneto spring, to the Bocchetta del Tavola with its old boundary stone, and on to the open ground of the Ronchi di Luciano, where path 725A branches off. Come back the same way.',
    switches: 'CAI 725 signs by the Rifugio Lagdei; the 725–725B fork; the Chiastra spring; Prato della Valle and Roncobuono; the Gramigneto spring; the Bocchetta del Tavola; the Ronchi di Luciano and the 725A fork; back the same way.',
    routeNumbers: 'Start at the Rifugio Lagdei and follow the CAI 725 signs up past the Chiastra and Gramigneto springs to the Bocchetta del Tavola and the Ronchi di Luciano, then come back the same way to Lagdei.',
    shade: 30, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'T2'], terrainType: 'Mountain path and track',
    shadeDesc: 'Partly in beech woods low down; open in the meadows and at the top.',
    terrainDesc: 'A climb from the Lagdei hut through meadows and patches of beech wood, past several mountain springs, to a saddle under Monte Tavola in the lakes country of the Parma Apennines.',
    waterDesc: 'Water at the Rifugio Lagdei; OSM maps the Chiastra and Gramigneto springs and a drinking-water point along the path.',
    tips: 'Start at the Rifugio Lagdei: 3.4 km and about 380 m up to the Bocchetta del Tavola and the Ronchi di Luciano, then the same way back, about 3 h 15 by the register’s times. Springs on the way for your dog.',
    desc: 'CAI path 725 from the Rifugio Lagdei past mountain springs to the Bocchetta del Tavola: 6.9 km there and back with 454 m of climb, about 3 h 15.',
    it: {
      itName: 'Dal Rifugio Lagdei alla Bocchetta del Tavola per le sorgenti, sentiero CAI 725',
      gloss: 'il sentiero CAI 725 dell’Appennino parmense, dal Rifugio Lagdei in alta Val Parma su per prati e oltre sorgenti di montagna fino alla Bocchetta del Tavola e ai prati dei Ronchi di Luciano, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 725 dal Rifugio Lagdei oltre le sorgenti di montagna fino alla Bocchetta del Tavola: 6,9 km andata e ritorno con 454 m di dislivello, circa 3 h 15.',
      tips: 'Parti dal Rifugio Lagdei: 3,4 km e circa 380 m di salita fino alla Bocchetta del Tavola e ai Ronchi di Luciano, poi ritorno per la stessa via, circa 3 h 15 secondo i tempi del catasto. Lungo la via ci sono sorgenti per il cane.',
      terrainType: 'Sentiero di montagna e carrareccia',
      shadeDesc: 'In parte nelle faggete in basso; scoperto nei prati e in cima.',
      terrainDesc: 'Una salita dal Rifugio Lagdei tra prati e macchie di faggio, oltre diverse sorgenti di montagna, fino a una sella sotto il Monte Tavola, nel paese dei laghi dell’Appennino parmense.',
      waterDesc: 'Acqua al Rifugio Lagdei; OSM segna le sorgenti Chiastra e di Gramigneto e un punto acqua lungo il sentiero.',
      startLabel: 'Il Rifugio Lagdei in alta Val Parma, dove parte il sentiero CAI 725',
      start: 'Parti dal Rifugio Lagdei, alla fine della strada che sale la Val Parma sopra Bosco di Corniglio, presso il parcheggio e le bacheche dell’antica torbiera; il sentiero CAI 725 parte accanto al rifugio.',
      sequence: 'Il sentiero 725 lascia Lagdei oltre le bacheche del percorso didattico e il bivio con il 725B, sale oltre la sorgente Chiastra e i prati di Prato della Valle e Roncobuono, oltre un punto acqua e la sorgente di Gramigneto, fino alla Bocchetta del Tavola con il suo antico cippo di confine, e prosegue fino ai prati dei Ronchi di Luciano, dove si stacca il sentiero 725A. Torna per la stessa via.',
      switches: 'Cartelli CAI 725 presso il Rifugio Lagdei; il bivio 725–725B; la sorgente Chiastra; Prato della Valle e Roncobuono; la sorgente di Gramigneto; la Bocchetta del Tavola; i Ronchi di Luciano e il bivio 725A; ritorno per la stessa via.',
      more: { 'Lagdei': 'Lagdei', 'Rifugio Lagdei': 'Rifugio Lagdei', 'Bosco di Corniglio': 'Bosco di Corniglio', 'Corniglio': 'Corniglio', 'Bocchetta del Tavola': 'Bocchetta del Tavola', 'Bocchetta di Monte Tavola': 'Bocchetta di Monte Tavola', 'Monte Tavola': 'Monte Tavola', 'Ronchi di Luciano': 'Ronchi di Luciano', 'Chiastra': 'Chiastra', 'Gramigneto': 'Gramigneto', 'Prato della Valle': 'Prato della Valle', 'Roncobuono': 'Roncobuono', 'Parma': 'Parma', '725': '725', '725A': '725A', '725B': '725B' },
    },
  },
  {
    id: 'emilia-831-passo-del-chiodo-sella-del-penna', code: '831', reer: 'CAIPRMHPRO8310', n2000: false,
    name: 'From the Passo del Chiodo along path 831 through the beech forest of Monte Penna to the Sella del Penna',
    slug: 'tornolo-passo-del-chiodo-sentiero-831-sella-del-penna',
    gloss: 'path 831 in the Parma Apennines, from the Passo del Chiodo on the road over Monte Penna along a forest track through the great beech forest of the Penna, past the Nave del Penna and a viewpoint, to the Sella del Penna under the summit, and back the same way',
    pageName: '831 Passo del Chiodo – Sella del Penna', loop: false,
    quote: 'REER CAIPRMHPRO8310 · 831 · Passo del Chiodo - Percorso 871 · Difficoltà: E · Lunghezza: 2044 m · Dislivello salita/discesa: 54/199 m · Tempo andata 00:45, ritorno 00:45',
    area: 'Passo del Chiodo – Sella del Penna (Tornolo, upper Taro valley)',
    km1: 2.0, distance: 4.1, elevation: 253, hours: '1.5',
    comment: 'Commune: Tornolo (Santa Maria del Taro), on the Emilia–Liguria border. Natura 2000 site IT4020007 Monte Penna, Monte Trevine (no dog clause). No park. Register: REER CAIPRMHPRO8310, grade E (updated 10 Apr 2025; keeper not given): 2,044 m one way, 54/199 m up and down as drawn from the Sella del Penna, 45 min each way; ORMA walks it up from the Passo del Chiodo, on the Strada Provinciale del Penna. Roads: none on the line; the start is by the road at the pass. Ground: forest track 1.7 km, mountain path 0.3 km. The line is the register’s GPX reversed to run from the Passo del Chiodo (2.04 km); OSM relation 1114296 has the same two ends. EU-DEM: 1,454 m at the pass to 1,603 m at the Sella del Penna. OSM maps a viewpoint at about 1.5 km and old charcoal hearths at the Sella. No overlap with any ORMA walk. Shade 67% on OSM woods. No photo: map picture.',
    startLabel: 'The Passo del Chiodo on the Strada Provinciale del Penna (Tornolo), where path 831 starts',
    start: 'Start at the Passo del Chiodo, a pass on the Strada Provinciale del Penna above Santa Maria del Taro, by the Alta Via board where path 831 leaves the road.',
    sequence: 'Path 831 leaves the Passo del Chiodo on a forest track through the beech forest of Monte Penna, past the boards of the Sentiero Cuori Verdi and the Nave del Penna and a viewpoint, to the Sella del Penna, a saddle at about 1,600 m under the summit where old charcoal hearths lie in the woods. Come back the same way.',
    switches: 'Path 831 and Alta Via board at the Passo del Chiodo; the forest track through the beech forest; the Sentiero Cuori Verdi boards; the Nave del Penna and the viewpoint; the Sella del Penna and the charcoal hearths; back the same way.',
    routeNumbers: 'Start at the Passo del Chiodo by the Alta Via board and follow the path 831 signs along the forest track through the beech forest past the Nave del Penna to the Sella del Penna, then come back the same way.',
    shade: 67, heat: 'low', hz: ['WILD', 'The start is on the road over the pass: keep your dog close at the car park'], terrainType: 'Forest track',
    shadeDesc: 'Mostly shaded in the beech forest.',
    terrainDesc: 'An easy walk through the old beech forest of Monte Penna, one of the finest in the northern Apennines, from a road pass to a saddle under the summit, with views towards the Ligurian Alps on clear days.',
    waterDesc: 'OSM maps no water on the track. Bring water for your dog.',
    tips: 'Start at the Passo del Chiodo: 2 km and about 200 m up through the beech forest to the Sella del Penna, then the same way back, about 1 h 30 by the register’s times. An easy walk, cool in summer.',
    desc: 'Path 831 from the Passo del Chiodo through the beech forest of Monte Penna to the Sella del Penna: 4.1 km there and back with 253 m of climb, about 1 h 30.',
    it: {
      itName: 'Dal Passo del Chiodo alla Sella del Penna nella faggeta, sentiero 831',
      gloss: 'il sentiero 831 dell’Appennino parmense, dal Passo del Chiodo sulla strada del Monte Penna su una pista forestale nella grande faggeta del Penna, oltre la Nave del Penna e un punto panoramico, fino alla Sella del Penna sotto la cima, e ritorno per la stessa via',
      desc: 'Il sentiero 831 dal Passo del Chiodo nella faggeta del Monte Penna fino alla Sella del Penna: 4,1 km andata e ritorno con 253 m di dislivello, circa 1 h 30.',
      tips: 'Parti dal Passo del Chiodo: 2 km e circa 200 m di salita nella faggeta fino alla Sella del Penna, poi ritorno per la stessa via, circa 1 h 30 secondo i tempi del catasto. Una camminata facile e fresca d’estate.',
      terrainType: 'Pista forestale',
      shadeDesc: 'Per lo più all’ombra della faggeta.',
      terrainDesc: 'Una camminata facile nell’antica faggeta del Monte Penna, tra le più belle dell’Appennino settentrionale, da un valico stradale a una sella sotto la cima, con vista sulle Alpi Liguri nelle giornate limpide.',
      waterDesc: 'OSM non segna acqua lungo la pista. Porta acqua per il cane.',
      startLabel: 'Il Passo del Chiodo sulla Strada Provinciale del Penna (Tornolo), dove parte il sentiero 831',
      start: 'Parti dal Passo del Chiodo, un valico sulla Strada Provinciale del Penna sopra Santa Maria del Taro, presso la bacheca dell’Alta Via dove il sentiero 831 lascia la strada.',
      sequence: 'Il sentiero 831 lascia il Passo del Chiodo su una pista forestale nella faggeta del Monte Penna, oltre le bacheche del Sentiero Cuori Verdi, la Nave del Penna e un punto panoramico, fino alla Sella del Penna, una sella a circa 1.600 m sotto la cima dove nel bosco restano antiche aie dei carbonai. Torna per la stessa via.',
      switches: 'Bacheca del sentiero 831 e dell’Alta Via al Passo del Chiodo; la pista forestale nella faggeta; le bacheche del Sentiero Cuori Verdi; la Nave del Penna e il punto panoramico; la Sella del Penna e le aie dei carbonai; ritorno per la stessa via.',
      hz: ['WILD', 'La partenza è sulla strada del valico: tieni il cane vicino al parcheggio'],
      more: { 'Passo del Chiodo': 'Passo del Chiodo', 'Sella del Penna': 'Sella del Penna', 'Monte Penna': 'Monte Penna', 'Nave del Penna': 'Nave del Penna', 'Sentiero Cuori Verdi': 'Sentiero Cuori Verdi', 'Strada Provinciale del Penna': 'Strada Provinciale del Penna', 'Santa Maria del Taro': 'Santa Maria del Taro', 'Tornolo': 'Tornolo', 'Alta Via': 'Alta Via', 'Penna': 'Penna', '831': '831' },
    },
  },
  {
    id: 'emilia-804a-careno-monte-santa-cristina', code: '804A', reer: 'CAIPRFHPRO804A', n2000: false,
    name: 'From Careno up CAI path 804A through the oak woods to Monte Santa Cristina and its hermitage',
    slug: 'pellegrino-parmense-careno-sentiero-804a-monte-santa-cristina',
    gloss: 'CAI path 804A in the Parma hills, from the hamlet of Careno by its sanctuary up farm tracks and paths through oak and chestnut woods to the top of Monte Santa Cristina and the ruins of its hermitage, and back the same way',
    pageName: '804A Careno – Monte Santa Cristina', loop: false,
    quote: 'REER CAIPRFHPRO804A · 804A · Careno - Monte Santa Cristina · Difficoltà: E · Lunghezza: 2878 m · Dislivello salita/discesa: 380/3 m · Tempo andata 01:30, ritorno 01:00 · Gestore: CAI Parma, sottosezione di Fidenza',
    area: 'Careno – Monte Santa Cristina (Pellegrino Parmense)',
    km1: 2.9, distance: 5.8, elevation: 383, hours: '2.5',
    comment: 'Commune: Pellegrino Parmense. Natura 2000 site IT4020003 Torrente Stirone: its lead clause applies only where it overlaps a protected area, and this line is outside any park or reserve, so no dog rule beyond the national one. Register: REER CAIPRFHPRO804A, grade E, kept by CAI Parma (Fidenza sub-section; updated 26 Jul 2024): 2,878 m one way, 380/3 m up and down, 1 h 30 out and 1 h back. Roads: about 225 m of gravel lane and 25 m of asphalt at the start in Careno; ground: farm tracks 2 km, path 0.6 km. The line is the register’s GPX, drawn from Careno (2.84 km); OSM relation 3283002 has the same two ends. EU-DEM: 580 m at Careno to 930 m on the top. No overlap with any ORMA walk. Shade 80% on OSM woods. No photo: map picture.',
    startLabel: 'The hamlet of Careno by its sanctuary (Pellegrino Parmense), where CAI path 804A starts',
    start: 'Start in Careno, a hamlet above Pellegrino Parmense, by the sanctuary and the board where CAI path 804A leaves the lane.',
    sequence: 'Path 804A leaves Careno on a gravel lane, then climbs on farm tracks and a path through oak and chestnut woods, past a rock outcrop, to the top of Monte Santa Cristina at about 930 m, where the ruins of the hermitage of Santa Cristina stand. Come back the same way.',
    switches: 'CAI 804A board by the sanctuary of Careno; the gravel lane out of the hamlet; the farm tracks through the woods; the rock outcrop; the top of Monte Santa Cristina and the hermitage ruins; back the same way.',
    routeNumbers: 'Start by the sanctuary in Careno and follow the CAI 804A signs up the lane and the farm tracks through the woods to the top of Monte Santa Cristina and its hermitage, then come back the same way.',
    shade: 80, heat: 'moderate', hz: ['WILD', 'The first stretch out of Careno is on a lane: keep your dog close'], terrainType: 'Farm tracks and woodland path',
    shadeDesc: 'Mostly shaded in oak and chestnut woods.',
    terrainDesc: 'A steady climb from the hamlet of Careno through oak and chestnut woods to a wooded hilltop of the Parma Apennine foothills, crowned by the ruins of an old hermitage.',
    waterDesc: 'OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start by the sanctuary in Careno: 2.9 km and about 380 m up to Monte Santa Cristina, then the same way back, about 2 h 30 by the register’s times. Mostly in the shade.',
    desc: 'CAI path 804A from Careno through the woods to Monte Santa Cristina and its hermitage: 5.8 km there and back with 383 m of climb, about 2 h 30.',
    it: {
      itName: 'Da Careno al Monte Santa Cristina e al suo eremo, sentiero CAI 804A',
      gloss: 'il sentiero CAI 804A delle colline parmensi, dalla frazione di Careno presso il santuario su carrarecce e sentieri tra boschi di querce e castagni fino alla cima del Monte Santa Cristina e ai ruderi del suo eremo, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 804A da Careno nel bosco fino al Monte Santa Cristina e al suo eremo: 5,8 km andata e ritorno con 383 m di dislivello, circa 2 h 30.',
      tips: 'Parti dal santuario di Careno: 2,9 km e circa 380 m di salita fino al Monte Santa Cristina, poi ritorno per la stessa via, circa 2 h 30 secondo i tempi del catasto. Per lo più all’ombra.',
      terrainType: 'Carrarecce e sentiero nel bosco',
      shadeDesc: 'Per lo più all’ombra di querce e castagni.',
      terrainDesc: 'Una salita regolare dalla frazione di Careno tra boschi di querce e castagni fino a una cima boscosa delle prime colline dell’Appennino parmense, coronata dai ruderi di un antico eremo.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'La frazione di Careno presso il santuario (Pellegrino Parmense), dove parte il sentiero CAI 804A',
      start: 'Parti da Careno, frazione sopra Pellegrino Parmense, presso il santuario e la bacheca dove il sentiero CAI 804A lascia la strada.',
      sequence: 'Il sentiero 804A lascia Careno su una strada bianca, poi sale su carrarecce e un sentiero tra boschi di querce e castagni, oltre uno sperone di roccia, fino alla cima del Monte Santa Cristina a circa 930 m, dove sorgono i ruderi dell’eremo di Santa Cristina. Torna per la stessa via.',
      switches: 'Bacheca del CAI 804A presso il santuario di Careno; la strada bianca fuori dalla frazione; le carrarecce nel bosco; lo sperone di roccia; la cima del Monte Santa Cristina e i ruderi dell’eremo; ritorno per la stessa via.',
      hz: ['WILD', 'Il primo tratto fuori da Careno è su strada: tieni il cane vicino'],
      more: { 'Careno': 'Careno', 'Pellegrino Parmense': 'Pellegrino Parmense', 'Monte Santa Cristina': 'Monte Santa Cristina', 'Santa Cristina': 'Santa Cristina', 'Eremo di Santa Cristina': 'Eremo di Santa Cristina', 'Fidenza': 'Fidenza', '804A': '804A' },
    },
  },
  {
    id: 'emilia-835-corchia-termine-del-gatto', code: '835', reer: 'COMBRCHPRO8350', n2000: false,
    name: 'From Corchia up path 835 over the Groppo dell’Asino and the Pian della Faggeta to the Termine del Gatto',
    slug: 'berceto-corchia-sentiero-835-termine-del-gatto',
    gloss: 'path 835 in the Parma Apennines, from the old mining village of Corchia in the Manubiola valley up a mountain path past the Pian della Faggeta and over the Groppo dell’Asino to the Termine del Gatto on the ridge, and back the same way',
    pageName: '835 Corchia – Groppo dell’Asino – Termine del Gatto', loop: false,
    quote: 'REER COMBRCHPRO8350 · Corchia - Percorso 837 · Corchia - Groppo dell’Asino - Percorso 837 · Difficoltà: E · Lunghezza: 4898 m · Dislivello salita/discesa: 711/58 m · Tempo andata 03:15, ritorno 02:45 · Gestore: Comune di Berceto',
    area: 'Corchia – Termine del Gatto (Berceto, Manubiola valley)',
    km1: 4.9, distance: 9.8, elevation: 769, hours: '6',
    comment: 'Commune: Berceto. Natura 2000 site IT4020013 Belforte, Corchia, Alta Val Manubiola (no dog clause). No park. Register: REER COMBRCHPRO8350, grade E, kept by the Comune di Berceto (updated 4 Jun 2024): 4,898 m one way, 711/58 m up and down, 3 h 15 out and 2 h 45 back. Roads: none on the line; the path leaves Corchia from the village lanes. Ground: mountain path 3.9 km, tracks 0.9 km. The line is the register’s GPX, drawn from Corchia (4.80 km); OSM relation 1246947 has the same two ends. EU-DEM: 652 m at Corchia to 1,299 m at the Termine del Gatto. OSM maps a drinking-water point at about 0.6 km and the bridge over the Manubiola. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The village of Corchia in the Manubiola valley (Berceto), where path 835 starts',
    start: 'Start in Corchia, an old stone village of copper miners in the Manubiola valley in the commune of Berceto, by the board at the top of the village where path 835 leaves the lanes.',
    sequence: 'Path 835 leaves Corchia, crosses the Manubiola on a bridge past a drinking-water point, and climbs a mountain path through the woods to the Pian della Faggeta, then on over the Groppo dell’Asino to the Termine del Gatto, a crossing of paths on the ridge at about 1,300 m. Come back the same way.',
    switches: 'Path 835 board in Corchia; the bridge over the Manubiola and the water point; the climb through the woods; the Pian della Faggeta; the Groppo dell’Asino; the Termine del Gatto; back the same way.',
    routeNumbers: 'Start at the top of Corchia and follow the path 835 signs over the Manubiola bridge and up through the woods past the Pian della Faggeta and the Groppo dell’Asino to the Termine del Gatto, then come back the same way.',
    shade: 50, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'T2', 'A long climb of about 700 m: allow the whole day and turn back in mist, snow or storms'], terrainType: 'Mountain path',
    shadeDesc: 'Partly in the woods; open on the Groppo dell’Asino and the ridge.',
    terrainDesc: 'A long climb from the old copper-mining village of Corchia, one of the best-kept stone villages of the Parma Apennines, through the woods and over the Groppo dell’Asino to the ridge between the Manubiola and the Taro valleys.',
    waterDesc: 'A drinking-water point by the Manubiola bridge at the start, per OSM; none higher up. Bring water for your dog.',
    tips: 'Start in Corchia: 4.9 km and about 700 m up to the Termine del Gatto, then the same way back, about 6 h by the register’s times. A full day: start early.',
    desc: 'Path 835 from the stone village of Corchia over the Groppo dell’Asino to the Termine del Gatto: 9.8 km there and back with 769 m of climb, about 6 h by the register.',
    it: {
      itName: 'Da Corchia al Termine del Gatto per il Groppo dell’Asino, sentiero 835',
      gloss: 'il sentiero 835 dell’Appennino parmense, dall’antico borgo minerario di Corchia in Val Manubiola su per un sentiero di montagna oltre il Pian della Faggeta e il Groppo dell’Asino fino al Termine del Gatto sul crinale, e ritorno per la stessa via',
      desc: 'Il sentiero 835 dal borgo in pietra di Corchia per il Groppo dell’Asino fino al Termine del Gatto: 9,8 km andata e ritorno con 769 m di dislivello, circa 6 h secondo il catasto.',
      tips: 'Parti da Corchia: 4,9 km e circa 700 m di salita fino al Termine del Gatto, poi ritorno per la stessa via, circa 6 h secondo i tempi del catasto. Una giornata intera: parti presto.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'In parte nel bosco; scoperto sul Groppo dell’Asino e sul crinale.',
      terrainDesc: 'Una lunga salita dall’antico borgo minerario di Corchia, tra i borghi in pietra meglio conservati dell’Appennino parmense, nel bosco e per il Groppo dell’Asino fino al crinale tra la Val Manubiola e la Val Taro.',
      waterDesc: 'Un punto acqua presso il ponte sulla Manubiola alla partenza, secondo OSM; nessuno più in alto. Porta acqua per il cane.',
      startLabel: 'Il borgo di Corchia in Val Manubiola (Berceto), dove parte il sentiero 835',
      start: 'Parti da Corchia, antico borgo in pietra di minatori del rame in Val Manubiola nel comune di Berceto, presso la bacheca in cima al paese dove il sentiero 835 lascia le strade del borgo.',
      sequence: 'Il sentiero 835 lascia Corchia, attraversa la Manubiola su un ponte oltre un punto acqua e sale un sentiero di montagna nel bosco fino al Pian della Faggeta, poi prosegue per il Groppo dell’Asino fino al Termine del Gatto, un incrocio di sentieri sul crinale a circa 1.300 m. Torna per la stessa via.',
      switches: 'Bacheca del sentiero 835 a Corchia; il ponte sulla Manubiola e il punto acqua; la salita nel bosco; il Pian della Faggeta; il Groppo dell’Asino; il Termine del Gatto; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'T2', 'Una lunga salita di circa 700 m: calcola l’intera giornata e torna indietro con nebbia, neve o temporali'],
      more: { 'Corchia': 'Corchia', 'Berceto': 'Berceto', 'Manubiola': 'Manubiola', 'Val Manubiola': 'Val Manubiola', 'Groppo dell’Asino': 'Groppo dell’Asino', 'Pian della Faggeta': 'Pian della Faggeta', 'Termine del Gatto': 'Termine del Gatto', 'Taro': 'Taro', 'Val Taro': 'Val Taro', '835': '835', '837': '837' },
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
  w.dogNotes = w.n2000 ? LEAD_N2000 : LEAD;
  w.sources = w.n2000 ? [N2000_RULE, NATIONAL] : [NATIONAL];
  w.links = [{ label: w.pageLabelText, url: w.page }, REER, ...(w.n2000 ? [N2000] : []), NATIONAL_LINK];
  w.line = { guidefile: `apennines-emilia-3/${w.reer}.gpx`, km: w.distance, ascent: w.elevation, time: hm(w.hours) };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.n2000 ? LEAD_N2000_IT : LEAD_IT,
  };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'n2000', 'keeper']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 7 (western Parma Apennines, paths of the Regione Emilia-Romagna path register)',
  at: '2026-12-11T14:00:00.000Z',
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
    header: () => 'new-trail Apennines, western Parma Apennines batch 1',
  },
  countNote: 'with four more paths of the Emilia-Romagna path register in the western Parma Apennines: Lagdei to the Bocchetta del Tavola, the Passo del Chiodo to the Sella del Penna, Careno to Monte Santa Cristina and Corchia to the Termine del Gatto.',
  walks,
};

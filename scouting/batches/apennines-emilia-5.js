// Apennines batch 9 (Ceno, Arda and upper Taro valleys, Parma and Piacenza Apennines: paths of the Regione Emilia-Romagna path register, REER).
// Screened 11 December 2026 from the emiliawest pool matched to the register. No park; 907 crosses N2000 IT4010002 (no dog clause); erareas.py.
// Held: 827B Caneso–Monte Orocco (the register line strays from the OSM paths: 21% longer when drawn, 40 m gap at 0.4 km).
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
    id: 'emilia-907-pelizzone-monte-lama', code: '907', reer: 'CAIPRMHPCO9070', n2000: false,
    name: 'From the Passo del Pelizzone along CAI path 907 over the Groppo di Gora to Monte Lama',
    slug: 'passo-del-pelizzone-sentiero-907-monte-lama',
    gloss: 'CAI path 907 in the Apennines between Parma and Piacenza, from the Passo del Pelizzone along the ridge over the Groppo di Gora and Colle Il Castellaccio to the top of Monte Lama, and back the same way',
    pageName: '907 Passo del Pelizzone – Monte Lama', loop: false,
    quote: 'REER CAIPRMHPCO9070 · Passo Del Pelizzone - Monte Lama · Passo del Pelizzone - Groppo di Gora - Monte Lama · Difficoltà: E · Lunghezza: 6494 m · Dislivello salita/discesa: 504/191 m · Tempo andata 02:00, ritorno 02:00 · Gestore: CAI Parma',
    area: 'Passo del Pelizzone – Monte Lama (upper Ceno and Arda valleys)',
    km1: 6.5, distance: 13, elevation: 695, hours: '4',
    comment: 'Natura 2000 site IT4010002 Monte Menegosa, Monte Lama, Groppo di Gora (about 8.8 km of the walk): no dog clause in its site measures (Allegato 3 text checked); no park. Register: REER CAIPRMHPCO9070, grade E, kept by CAI Parma (updated 29 Apr 2024): 6,494 m one way, 504/191 m up and down, 2 h each way. Roads: none; the start is on the pass road. Ground: path 6.4 km. The line is the register’s GPX, drawn from the Passo del Pelizzone; OSM relation 10057607 has the same two ends. EU-DEM: 1,027 m at the pass to 1,328 m on Monte Lama. No overlap with any ORMA walk. Shade 35% on OSM woods. No photo: map picture.',
    startLabel: 'The Passo del Pelizzone, on the road between the Ceno and Arda valleys, where CAI path 907 starts',
    start: 'Start at the Passo del Pelizzone, a pass on the road between the Ceno and Arda valleys in the Apennines between Parma and Piacenza, where CAI path 907 leaves the road.',
    sequence: 'Path 907 leaves the pass on a path along the ridge, over the Groppo di Gora and past the Colle Il Castellaccio, in and out of the woods, and climbs to the open top of Monte Lama at about 1,330 m. Come back the same way.',
    switches: 'CAI 907 signs at the Passo del Pelizzone; the ridge path; the Groppo di Gora; the Colle Il Castellaccio; the top of Monte Lama; back the same way.',
    routeNumbers: 'Start at the Passo del Pelizzone and follow the CAI 907 signs along the ridge over the Groppo di Gora and past the Colle Il Castellaccio to the top of Monte Lama, then come back the same way.',
    shade: 35, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'A long ridge walk: carry water for your dog and turn back in mist or storms'], terrainType: 'Ridge path',
    shadeDesc: 'Partly in the woods; open on the ridge and at the top.',
    terrainDesc: 'A long ridge walk from a quiet road pass over wooded knolls and open grassy tops to Monte Lama, with wide views over the Ceno and Arda valleys.',
    waterDesc: 'OSM maps no water on the path. Bring plenty of water for your dog.',
    tips: 'Start at the Passo del Pelizzone: 6.5 km along the ridge to Monte Lama, then the same way back, about 4 h by the register’s times. A long day: turn back earlier at the Groppo di Gora for a shorter walk.',
    desc: 'CAI path 907 from the Passo del Pelizzone along the ridge over the Groppo di Gora to Monte Lama: 13 km there and back with 695 m of climb, about 4 h.',
    it: {
      itName: 'Dal Passo del Pelizzone al Monte Lama per il Groppo di Gora, sentiero CAI 907',
      gloss: 'il sentiero CAI 907 dell’Appennino tra Parma e Piacenza, dal Passo del Pelizzone lungo il crinale oltre il Groppo di Gora e il Colle Il Castellaccio fino alla cima del Monte Lama, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 907 dal Passo del Pelizzone lungo il crinale oltre il Groppo di Gora fino al Monte Lama: 13 km andata e ritorno con 695 m di dislivello, circa 4 h.',
      tips: 'Parti dal Passo del Pelizzone: 6,5 km lungo il crinale fino al Monte Lama, poi ritorno per la stessa via, circa 4 h secondo i tempi del catasto. Una giornata lunga: per una camminata più breve torna indietro al Groppo di Gora.',
      terrainType: 'Sentiero di crinale',
      shadeDesc: 'In parte nel bosco; scoperto sul crinale e in cima.',
      terrainDesc: 'Una lunga camminata di crinale da un passo tranquillo, su poggi boscosi e cime erbose aperte, fino al Monte Lama, con ampie vedute sulla Val Ceno e sulla Val d’Arda.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta molta acqua per il cane.',
      startLabel: 'Il Passo del Pelizzone, sulla strada tra la Val Ceno e la Val d’Arda, dove parte il sentiero CAI 907',
      start: 'Parti dal Passo del Pelizzone, valico sulla strada tra la Val Ceno e la Val d’Arda nell’Appennino tra Parma e Piacenza, dove il sentiero CAI 907 lascia la strada.',
      sequence: 'Il sentiero 907 lascia il passo su un sentiero di crinale, oltre il Groppo di Gora e il Colle Il Castellaccio, tra bosco e radure, e sale fino alla cima aperta del Monte Lama, a circa 1.330 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 907 al Passo del Pelizzone; il sentiero di crinale; il Groppo di Gora; il Colle Il Castellaccio; la cima del Monte Lama; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'Una lunga camminata di crinale: porta acqua per il cane e torna indietro con nebbia o temporali'],
      more: { 'Passo del Pelizzone': 'Passo del Pelizzone', 'Pelizzone': 'Pelizzone', 'Monte Lama': 'Monte Lama', 'Groppo di Gora': 'Groppo di Gora', 'Colle Il Castellaccio': 'Colle Il Castellaccio', 'Ceno': 'Ceno', 'Arda': 'Arda', '907': '907' },
    },
  },
  {
    id: 'emilia-917-monte-moria-fontana-delle-croci', code: '917', reer: 'CAIPCNHPCO9170', n2000: false,
    name: 'From the Rifugio Monte Moria along CAI path 917 past Ca’ il Groppo to the Fontana delle Croci',
    slug: 'morfasso-monte-moria-sentiero-917-fontana-delle-croci',
    gloss: 'CAI path 917 in the Piacenza Apennines, from the Rifugio Monte Moria above Morfasso on forest tracks past Ca’ il Groppo to the Fontana delle Croci spring, and back the same way',
    pageName: '917 Rifugio Monte Moria – Fontana delle Croci', loop: false,
    quote: 'REER CAIPCNHPCO9170 · Rifugio Monte Moria - Fontana Delle Croci · Rifugio Monte Moria - Ca\' Il Groppo - Fontana delle Croci - Percorso 901 · Difficoltà: T · Lunghezza: 2781 m · Dislivello salita/discesa: 143/163 m · Tempo andata 01:15, ritorno 01:15 · Gestore: CAI Piacenza',
    area: 'Monte Moria – Fontana delle Croci (Morfasso, upper Arda valley)',
    km1: 2.8, distance: 5.6, elevation: 306, hours: '2.5',
    comment: 'Commune: Morfasso. No park; no Natura 2000 site on the line. Register: REER CAIPCNHPCO9170, grade T, kept by CAI Piacenza (updated 29 Apr 2024): 2,781 m one way, 143/163 m up and down, 1 h 15 each way. Roads: none; the start is at the car park of the Rifugio del Parco on the road. Ground: tracks 2.6 km, path 0.2 km. The line is the register’s GPX, drawn from the hut; OSM relation 10066580 has the same two ends. EU-DEM: 957 m at the hut, 924 m at the spring. OSM maps the Fonte delle Croci at 2.4 km. No overlap with any ORMA walk. Shade 66% on OSM woods. No photo: map picture.',
    startLabel: 'The car park by the Rifugio Monte Moria above Morfasso, where CAI path 917 starts',
    start: 'Start at the car park by the Rifugio Monte Moria (Rifugio del Parco), on the road above Morfasso in the upper Arda valley, where CAI path 917 starts.',
    sequence: 'Path 917 leaves the hut on a forest track through the woods of Monte Moria, past the hamlet of Ca’ il Groppo, gently up and down, to the Fontana delle Croci spring and the fork with path 901. Come back the same way.',
    switches: 'CAI 917 signs at the Rifugio Monte Moria; the forest track; Ca’ il Groppo; the Fontana delle Croci and the 901 fork; back the same way.',
    routeNumbers: 'Start at the Rifugio Monte Moria car park and follow the CAI 917 signs along the forest track past Ca’ il Groppo to the Fontana delle Croci, then come back the same way to the hut.',
    shade: 66, heat: 'low', hz: ['WILD', 'The start is by the road at the hut: keep your dog close at the car park'], terrainType: 'Forest track',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'An easy, gently rolling walk on forest tracks through the woods of Monte Moria to an old spring, good for every dog.',
    waterDesc: 'The Rifugio Monte Moria at the start; the Fontana delle Croci spring at the turning point.',
    tips: 'Start at the Rifugio Monte Moria: 2.8 km on forest tracks to the Fontana delle Croci, then the same way back, about 2 h 30 by the register’s times. Water for your dog at the spring.',
    desc: 'CAI path 917 from the Rifugio Monte Moria on forest tracks to the Fontana delle Croci: 5.6 km there and back with 306 m of climb, about 2 h 30.',
    it: {
      itName: 'Dal Rifugio Monte Moria alla Fontana delle Croci, sentiero CAI 917',
      gloss: 'il sentiero CAI 917 dell’Appennino piacentino, dal Rifugio Monte Moria sopra Morfasso su piste forestali oltre Ca’ il Groppo fino alla Fontana delle Croci, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 917 dal Rifugio Monte Moria su piste forestali fino alla Fontana delle Croci: 5,6 km andata e ritorno con 306 m di dislivello, circa 2 h 30.',
      tips: 'Parti dal Rifugio Monte Moria: 2,8 km su piste forestali fino alla Fontana delle Croci, poi ritorno per la stessa via, circa 2 h 30 secondo i tempi del catasto. Acqua per il cane alla fontana.',
      terrainType: 'Pista forestale',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una camminata facile e dolcemente ondulata su piste forestali nei boschi del Monte Moria fino a un’antica fonte, adatta a ogni cane.',
      waterDesc: 'Il Rifugio Monte Moria alla partenza; la Fontana delle Croci al punto di ritorno.',
      startLabel: 'Il parcheggio del Rifugio Monte Moria sopra Morfasso, dove parte il sentiero CAI 917',
      start: 'Parti dal parcheggio del Rifugio Monte Moria (Rifugio del Parco), sulla strada sopra Morfasso in alta Val d’Arda, dove parte il sentiero CAI 917.',
      sequence: 'Il sentiero 917 lascia il rifugio su una pista forestale nei boschi del Monte Moria, oltre la frazione di Ca’ il Groppo, con dolci saliscendi, fino alla Fontana delle Croci e al bivio con il sentiero 901. Torna per la stessa via.',
      switches: 'Cartelli CAI 917 al Rifugio Monte Moria; la pista forestale; Ca’ il Groppo; la Fontana delle Croci e il bivio 901; ritorno per la stessa via.',
      hz: ['WILD', 'La partenza è sulla strada presso il rifugio: al parcheggio tieni il cane vicino'],
      more: { 'Monte Moria': 'Monte Moria', 'Rifugio Monte Moria': 'Rifugio Monte Moria', 'Rifugio del Parco': 'Rifugio del Parco', 'Morfasso': 'Morfasso', 'Ca’ il Groppo': 'Ca’ il Groppo', "Ca' il Groppo": "Ca' il Groppo", 'Fontana delle Croci': 'Fontana delle Croci', 'Fonte delle Croci': 'Fonte delle Croci', 'Arda': 'Arda', '901': '901', '917': '917' },
    },
  },
  {
    id: 'emilia-925-dadomo-monte-lucchi-luneto', code: '925', reer: 'CAIPCNHPCO9250', n2000: false,
    name: 'From Dadomo up CAI path 925 through the woods over Monte Lucchi to Case Luneto',
    slug: 'dadomo-sentiero-925-monte-lucchi-luneto',
    gloss: 'CAI path 925 in the Piacenza Apennines, from the hamlet of Dadomo up a woodland path and track over Monte Lucchi to the hamlet of Case Luneto, and back the same way',
    pageName: '925 Dadomo – Monte Lucchi – Luneto', loop: false,
    quote: 'REER CAIPCNHPCO9250 · Dadomo - Luneto · Dadomo - Monte Lucchi - Luneto · Difficoltà: E · Lunghezza: 3614 m · Dislivello salita/discesa: 309/109 m · Tempo andata 01:15, ritorno 01:00 · Gestore: CAI Piacenza',
    area: 'Dadomo – Monte Lucchi – Luneto (upper Arda valley)',
    km1: 3.6, distance: 7.2, elevation: 418, hours: '2.25',
    comment: 'No park; no Natura 2000 site on the line. Register: REER CAIPCNHPCO9250, grade E, kept by CAI Piacenza (updated 29 Apr 2024): 3,614 m one way, 309/109 m up and down, 1 h 15 out and 1 h back. Roads: about 200 m of minor road; the turning point at Case Luneto is by the road at the old Colonia San Giorgio. Ground: path 2.45 km, track 0.95 km. The line is the register’s GPX, drawn from Dadomo; OSM relation 10066178 has the same two ends. EU-DEM: 633 m at Dadomo to 842 m at Luneto. No overlap with any ORMA walk. Shade 98% on OSM woods. No photo: map picture.',
    startLabel: 'The hamlet of Dadomo in the Piacenza Apennines, where CAI path 925 starts',
    start: 'Start in Dadomo, a hamlet in the hills of the Piacenza Apennines, where CAI path 925 leaves the hamlet lanes.',
    sequence: 'Path 925 climbs from Dadomo on a path through the woods over the wooded top of Monte Lucchi, then follows a track and a short stretch of minor road to the hamlet of Case Luneto and the old Colonia San Giorgio. Come back the same way.',
    switches: 'CAI 925 signs in Dadomo; the woodland path; Monte Lucchi; the track and the minor road; Case Luneto and the Colonia San Giorgio; back the same way.',
    routeNumbers: 'Start in Dadomo and follow the CAI 925 signs up through the woods over Monte Lucchi and on along the track to Case Luneto by the Colonia San Giorgio, then come back the same way.',
    shade: 98, heat: 'low', hz: ['WILD', 'About 200 m is on a minor road near Luneto: keep your dog close there'], terrainType: 'Woodland path and track',
    shadeDesc: 'Shaded almost all the way in the woods.',
    terrainDesc: 'A shaded climb from a hill hamlet through thick woods over Monte Lucchi to a hamlet on the ridge, cool even in summer.',
    waterDesc: 'OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start in Dadomo: 3.6 km and about 300 m up over Monte Lucchi to Case Luneto, then the same way back, about 2 h 15 by the register’s times. Almost all in the shade.',
    desc: 'CAI path 925 from Dadomo through the woods over Monte Lucchi to Case Luneto: 7.2 km there and back with 418 m of climb, about 2 h 15.',
    it: {
      itName: 'Da Dadomo a Case Luneto per il Monte Lucchi, sentiero CAI 925',
      gloss: 'il sentiero CAI 925 dell’Appennino piacentino, dalla frazione di Dadomo su un sentiero nel bosco e una carrareccia oltre il Monte Lucchi fino alla frazione di Case Luneto, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 925 da Dadomo nel bosco oltre il Monte Lucchi fino a Case Luneto: 7,2 km andata e ritorno con 418 m di dislivello, circa 2 h 15.',
      tips: 'Parti da Dadomo: 3,6 km e circa 300 m di salita oltre il Monte Lucchi fino a Case Luneto, poi ritorno per la stessa via, circa 2 h 15 secondo i tempi del catasto. Quasi tutto all’ombra.',
      terrainType: 'Sentiero nel bosco e carrareccia',
      shadeDesc: 'All’ombra del bosco quasi per tutto il percorso.',
      terrainDesc: 'Una salita ombreggiata da una frazione di collina nei boschi fitti oltre il Monte Lucchi fino a una frazione sul crinale, fresca anche d’estate.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'La frazione di Dadomo nell’Appennino piacentino, dove parte il sentiero CAI 925',
      start: 'Parti da Dadomo, frazione sulle colline dell’Appennino piacentino, dove il sentiero CAI 925 lascia le stradine della frazione.',
      sequence: 'Il sentiero 925 sale da Dadomo su un sentiero nel bosco oltre la cima boscosa del Monte Lucchi, poi segue una carrareccia e un breve tratto di strada secondaria fino alla frazione di Case Luneto e all’ex Colonia San Giorgio. Torna per la stessa via.',
      switches: 'Cartelli CAI 925 a Dadomo; il sentiero nel bosco; il Monte Lucchi; la carrareccia e la strada secondaria; Case Luneto e la Colonia San Giorgio; ritorno per la stessa via.',
      hz: ['WILD', 'Circa 200 m sono su una strada secondaria vicino a Luneto: lì tieni il cane vicino'],
      more: { 'Dadomo': 'Dadomo', 'Monte Lucchi': 'Monte Lucchi', 'Luneto': 'Luneto', 'Case Luneto': 'Case Luneto', 'Colonia San Giorgio': 'Colonia San Giorgio', 'Arda': 'Arda', '925': '925' },
    },
  },
  {
    id: 'emilia-839b-molinatico-monte-borraccia', code: '839B', reer: 'CAIPRMHPRO839B', n2000: false,
    name: 'From the Chalet Molinatico along CAI path 839B on forest tracks to Monte Borraccia',
    slug: 'borgo-val-di-taro-molinatico-sentiero-839b-monte-borraccia',
    gloss: 'CAI path 839B in the Parma Apennines, from the Chalet Molinatico above Borgo Val di Taro along almost level forest tracks to Monte Borraccia, and back the same way',
    pageName: '839B Chalet Molinatico – Monte Borraccia', loop: false,
    quote: 'REER CAIPRMHPRO839B · 839B · Chalet - Monte Borraccia · Difficoltà: E · Lunghezza: 2626 m · Dislivello salita/discesa: 111/136 m · Tempo andata 01:00, ritorno 01:00 · Gestore: CAI Parma',
    area: 'Molinatico – Monte Borraccia (Borgo Val di Taro)',
    km1: 2.6, distance: 5.3, elevation: 247, hours: '2',
    comment: 'No park; no Natura 2000 site on the line. Register: REER CAIPRMHPRO839B, grade E, kept by CAI Parma (updated 4 Jun 2024): 2,626 m one way, 111/136 m up and down, 1 h each way. Roads: none; the start is at the car park by the Chalet Molinatico. Ground: tracks 2.6 km. The line is the register’s GPX, reversed to start at the chalet; OSM relation 10071526 has the same two ends. EU-DEM: 1,237 m at the chalet, 1,240 m at Monte Borraccia. OSM maps a drinking-water point by the car park and a small waterfall at about 2 km. No overlap with any ORMA walk. Shade 16% on OSM woods. No photo: map picture.',
    startLabel: 'The car park by the Chalet Molinatico above Borgo Val di Taro, where CAI path 839B starts',
    start: 'Start at the car park by the Chalet Molinatico, on the Monte Molinatico road above Borgo Val di Taro, where CAI path 839B starts.',
    sequence: 'Path 839B leaves the chalet on forest tracks along the slope of Monte Molinatico, almost level, past the meadows of the Prato del Cucu and a small waterfall, to Monte Borraccia. Come back the same way.',
    switches: 'CAI 839B signs at the Chalet Molinatico; the forest tracks along the slope; the Prato del Cucu; the small waterfall; Monte Borraccia; back the same way.',
    routeNumbers: 'Start at the Chalet Molinatico car park and follow the CAI 839B signs along the forest tracks past the Prato del Cucu and a small waterfall to Monte Borraccia, then come back the same way.',
    shade: 16, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'The start is by the road at the chalet: keep your dog close at the car park'], terrainType: 'Forest track',
    shadeDesc: 'Mostly open; some trees along the way.',
    terrainDesc: 'An easy, almost level walk on wide tracks across the high meadows of Monte Molinatico, good for older dogs and puppies.',
    waterDesc: 'A drinking-water point by the car park at the start; a small stream at the waterfall.',
    tips: 'Start at the Chalet Molinatico: 2.6 km on almost level tracks to Monte Borraccia, then the same way back, about 2 h by the register’s times. Water at the start.',
    desc: 'CAI path 839B from the Chalet Molinatico on almost level forest tracks to Monte Borraccia: 5.3 km there and back with 247 m of climb, about 2 h.',
    it: {
      itName: 'Dallo Chalet Molinatico al Monte Borraccia, sentiero CAI 839B',
      gloss: 'il sentiero CAI 839B dell’Appennino parmense, dallo Chalet Molinatico sopra Borgo Val di Taro su piste forestali quasi in piano fino al Monte Borraccia, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 839B dallo Chalet Molinatico su piste forestali quasi in piano fino al Monte Borraccia: 5,3 km andata e ritorno con 247 m di dislivello, circa 2 h.',
      tips: 'Parti dallo Chalet Molinatico: 2,6 km su piste quasi in piano fino al Monte Borraccia, poi ritorno per la stessa via, circa 2 h secondo i tempi del catasto. Acqua alla partenza.',
      terrainType: 'Pista forestale',
      shadeDesc: 'Per lo più scoperto; qualche albero lungo la via.',
      terrainDesc: 'Una camminata facile e quasi in piano su larghe piste attraverso i prati alti del Monte Molinatico, adatta a cani anziani e cuccioli.',
      waterDesc: 'Un punto acqua presso il parcheggio alla partenza; un piccolo torrente alla cascatella.',
      startLabel: 'Il parcheggio dello Chalet Molinatico sopra Borgo Val di Taro, dove parte il sentiero CAI 839B',
      start: 'Parti dal parcheggio dello Chalet Molinatico, sulla strada del Monte Molinatico sopra Borgo Val di Taro, dove parte il sentiero CAI 839B.',
      sequence: 'Il sentiero 839B lascia lo chalet su piste forestali a mezza costa del Monte Molinatico, quasi in piano, oltre i prati del Prato del Cucu e una piccola cascata, fino al Monte Borraccia. Torna per la stessa via.',
      switches: 'Cartelli CAI 839B allo Chalet Molinatico; le piste forestali a mezza costa; il Prato del Cucu; la piccola cascata; il Monte Borraccia; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'La partenza è sulla strada presso lo chalet: al parcheggio tieni il cane vicino'],
      more: { 'Chalet Molinatico': 'Chalet Molinatico', 'Molinatico': 'Molinatico', 'Monte Molinatico': 'Monte Molinatico', 'Monte Borraccia': 'Monte Borraccia', 'Prato del Cucu': 'Prato del Cucu', 'Borgo Val di Taro': 'Borgo Val di Taro', '839B': '839B' },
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
  w.line = { guidefile: `apennines-emilia-5/${w.reer}.gpx`, km: w.distance, ascent: w.elevation, time: hm(w.hours) };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.n2000 ? LEAD_N2000_IT : LEAD_IT,
  };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'n2000', 'keeper']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 9 (Ceno, Arda and upper Taro valleys, paths of the Regione Emilia-Romagna path register)',
  at: '2026-12-11T16:00:00.000Z',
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
    header: () => 'new-trail Apennines, Ceno, Arda and Taro valleys batch 1',
  },
  countNote: 'with four paths of the Emilia-Romagna path register in the Ceno, Arda and upper Taro valleys: the Passo del Pelizzone to Monte Lama, Monte Moria to the Fontana delle Croci, Dadomo to Luneto and the Chalet Molinatico to Monte Borraccia.',
  walks,
};

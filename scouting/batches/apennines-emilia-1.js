// Apennines batch (Parma and Reggio Apennines: paths of the Regione Emilia-Romagna path register, REER).
// Screened 10 December 2026. Pool: the OSM hiking routes of the Appennino Tosco-Emiliano area (215 within the caps,
// minus the Apuan/Garfagnana box that the coast lane screens), matched to the Regione Emilia-Romagna path register
// (Rete Escursionistica Emilia-Romagna, WFS portale_rete_escursionistica:Percorso_escursionistico), which gives each
// path its keeper (CAI section or park), grade, one-way length, climb up and down and times out and back, and an
// official GPX. Each line here is the register’s own GPX, drawn from the start named below.
// Figures: the register’s, there and back on the same path: twice the one-way length, the climb up and down added,
// the time out plus the time back.
// Dogs: no park rule (Parco Nazionale dell’Appennino Tosco-Emiliano: DPR 21 May 2001 and DPR 2 August 2010 have no dog
// clause; Parco regionale Valli del Cedra e del Parma, L.R. 46/1995: none). The Natura 2000 site IT4020020 “Crinale
// dell’Appennino parmense” requires dogs on a lead where it overlaps a protected area (BURERT n. 87 of 25 March 2024,
// Allegato 3): Lagdei and Lago Santo. The national lead rule applies everywhere.
// Held from this pool: 709 Torrente Colla – Passo di Compione (817 m of climb there and back by the register, over the
// cap), PFV Valditacca (not in the register), 475, 455, 461, 403, 516 (roads over 300 m), 507 (a gravel road).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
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
    id: 'emilia-727-lagdei-sella-del-braiola', code: '727', reer: 'CAIPRMHPRO7270', keeper: 'CAI Parma', n2000: true,
    name: 'From the Rifugio Lagdei up CAI path 727 to the Capanna and Sella del Braiola',
    slug: 'corniglio-lagdei-sentiero-727-sella-del-braiola',
    gloss: 'CAI path 727 in the Parma Apennines, from the Rifugio Lagdei in the upper Parma valley up a mountain path beside the Rio di Monte Orsaro to the Capanna del Braiola and the Sella del Braiola, below Monte Orsaro and Monte Braiola, and back the same way',
    pageName: '727 Rifugio Lagdei – Sella del Braiola', loop: false,
    quote: 'REER CAIPRMHPRO7270 · Rifugio Lagdei - Sella del Braiola · Partenza: Rifugio Lagdei · Arrivo: Capanna del Braiola · Difficoltà: E · Lunghezza: 2440 m · Dislivello salita/discesa: 30/496 m · Tempo andata 01:15, ritorno 00:50 · Gestore: CAI Parma',
    area: 'Lagdei – Capanna del Braiola – Sella del Braiola (Corniglio, upper Parma valley)',
    km1: 2.4, distance: 4.9, elevation: 526, hours: '2.08',
    comment: 'Commune: Corniglio. Protected areas: Parco regionale Valli del Cedra e del Parma (Cento Laghi) and the Parco Nazionale dell’Appennino Tosco-Emiliano (no dog rule in either); Natura 2000 site IT4020020, dogs on a lead (BURERT 87/2024, Allegato 3). Register: REER CAIPRMHPRO7270, grade E, kept by CAI Parma (updated 23 Aug 2024): 2,440 m one way, 30/496 m up and down as drawn, 1 h 15 out and 0 h 50 back. Roads: none; the path starts by the Rifugio Lagdei and its car park. Ground: mountain path (T2 in OSM) 2.3 km. The line is the register’s GPX (2.36 km), drawn from Lagdei; OSM relation 126402 has the same two ends. EU-DEM: 1,252 m at Lagdei to 1,683 m at the Sella del Braiola. No overlap with any ORMA walk. Shade 27% on OSM woods. No photo: map picture.',
    startLabel: 'The Rifugio Lagdei in the upper Parma valley, where CAI path 727 starts',
    start: 'Start at the Rifugio Lagdei, a hut at the end of the road up the Parma valley above Bosco di Corniglio, where there is a car park and the park’s information boards; CAI path 727 starts by the hut.',
    sequence: 'Path 727 climbs from Lagdei beside the Rio di Monte Orsaro through the woods and onto open slopes to the Capanna del Braiola and the Sella del Braiola, a saddle at about 1,680 m below Monte Braiola and Monte Orsaro. Come back the same way.',
    switches: 'CAI 727 signs by the Rifugio Lagdei; the climb beside the Rio di Monte Orsaro; the Capanna del Braiola; the Sella del Braiola; back the same way.',
    routeNumbers: 'Start at the Rifugio Lagdei and follow the red-and-white CAI 727 signs up beside the Rio di Monte Orsaro to the Capanna and the Sella del Braiola, then come back the same way to Lagdei.',
    shade: 27, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'T2'], terrainType: 'Mountain path',
    shadeDesc: 'Shaded in the woods low down; open on the slopes to the saddle.',
    terrainDesc: 'A short, steep climb from the Lagdei hut into the high Parma valley, through beech woods and onto open slopes to a saddle below Monte Orsaro and Monte Braiola, in the lakes country of the Parma Apennines.',
    waterDesc: 'Water at the Rifugio Lagdei at the start; OSM maps no fountain on the path. Bring water for your dog.',
    tips: 'Start at the Rifugio Lagdei: 2.4 km and about 500 m up to the Sella del Braiola, then the same way back, about 2 h by the register’s times. A short but steep climb.',
    desc: 'CAI path 727 from the Rifugio Lagdei up to the Capanna and Sella del Braiola below Monte Orsaro: 4.9 km there and back with 526 m of climb, about 2 h.',
    it: {
      itName: 'Dal Rifugio Lagdei alla Sella del Braiola, sentiero CAI 727',
      gloss: 'il sentiero CAI 727 dell’Appennino parmense, dal Rifugio Lagdei in alta Val Parma su per un sentiero di montagna lungo il Rio di Monte Orsaro fino alla Capanna del Braiola e alla Sella del Braiola, sotto il Monte Orsaro e il Monte Braiola, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 727 dal Rifugio Lagdei alla Capanna e alla Sella del Braiola sotto il Monte Orsaro: 4,9 km andata e ritorno con 526 m di dislivello, circa 2 h.',
      tips: 'Parti dal Rifugio Lagdei: 2,4 km e circa 500 m di salita fino alla Sella del Braiola, poi ritorno per la stessa via, circa 2 h secondo i tempi del catasto. Una salita breve ma ripida.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'All’ombra nel bosco in basso; scoperto sui pendii fino alla sella.',
      terrainDesc: 'Una salita breve e ripida dal Rifugio Lagdei nell’alta Val Parma, tra faggete e pendii aperti, fino a una sella sotto il Monte Orsaro e il Monte Braiola, nel paese dei laghi dell’Appennino parmense.',
      waterDesc: 'Acqua al Rifugio Lagdei alla partenza; OSM non segna fontane lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Il Rifugio Lagdei in alta Val Parma, dove parte il sentiero CAI 727',
      start: 'Parti dal Rifugio Lagdei, alla fine della strada che sale la Val Parma sopra Bosco di Corniglio, dove ci sono un parcheggio e le bacheche del Parco; il sentiero CAI 727 parte accanto al rifugio.',
      sequence: 'Il sentiero 727 sale da Lagdei lungo il Rio di Monte Orsaro nel bosco e poi su pendii aperti fino alla Capanna del Braiola e alla Sella del Braiola, una sella a circa 1.680 m sotto il Monte Braiola e il Monte Orsaro. Torna per la stessa via.',
      switches: 'Cartelli CAI 727 presso il Rifugio Lagdei; la salita lungo il Rio di Monte Orsaro; la Capanna del Braiola; la Sella del Braiola; ritorno per la stessa via.',
      more: { 'Lagdei': 'Lagdei', 'Rifugio Lagdei': 'Rifugio Lagdei', 'Bosco di Corniglio': 'Bosco di Corniglio', 'Corniglio': 'Corniglio', 'Capanna del Braiola': 'Capanna del Braiola', 'Sella del Braiola': 'Sella del Braiola', 'Monte Braiola': 'Monte Braiola', 'Monte Orsaro': 'Monte Orsaro', 'Rio di Monte Orsaro': 'Rio di Monte Orsaro', 'Parma': 'Parma', '727': '727' },
    },
  },
  {
    id: 'emilia-723b-cancelli-lago-santo', code: '723B', reer: 'CAIPRMHPRO723B', keeper: 'CAI Parma', n2000: true,
    name: 'From the Cancelli above Lagdei up CAI path 723B, the Sentiero delle Carbonaie, to the Lago Santo Parmense',
    slug: 'corniglio-cancelli-sentiero-723b-lago-santo-parmense',
    gloss: 'CAI path 723B in the Parma Apennines, the “Sentiero delle Carbonaie”, from the Cancelli car park above Lagdei up a mountain path past old charcoal burners’ hearths to the outlet of the Lago Santo Parmense, the largest natural lake of the northern Apennines, and back the same way',
    pageName: '723B Cancelli Demaniali – Lago Santo (Sentiero delle Carbonaie)', loop: false,
    quote: 'REER CAIPRMHPRO723B · 723B · Partenza: Cancelli Demaniali · Arrivo: Lago Santo · Difficoltà: E · Lunghezza: 2867 m · Dislivello salita/discesa: 66/341 m · Tempo andata 01:45, ritorno 01:30 · Gestore: CAI Parma',
    area: 'Cancelli (Lagdei) – Lago Santo Parmense (Corniglio, upper Parma valley)',
    km1: 2.9, distance: 5.7, elevation: 407, hours: '3.25',
    comment: 'Commune: Corniglio. Protected areas: Parco regionale Valli del Cedra e del Parma (Cento Laghi) and the Parco Nazionale dell’Appennino Tosco-Emiliano (no dog rule in either); Natura 2000 site IT4020020, dogs on a lead (BURERT 87/2024, Allegato 3). Register: REER CAIPRMHPRO723B, grade E, kept by CAI Parma (updated 23 Aug 2024): 2,867 m one way, 66/341 m up and down as drawn, 1 h 45 out and 1 h 30 back. OSM names it “Sentiero delle Carbonaie”. Roads: none; the path starts at the Cancelli car park on the road to Lagdei. Ground: mountain path (T2 in OSM) 2.8 km. The line is the register’s GPX (2.82 km), drawn from the Cancelli; OSM relation 419029 has the same two ends. EU-DEM: 1,247 m at the Cancelli to about 1,520 m at the lake. OSM maps a drinking-water point by the old fish hatchery at the lake. No overlap with any ORMA walk. Shade: OSM maps no woods on the line. No photo: map picture.',
    startLabel: 'The Cancelli car park on the road to Lagdei, where CAI path 723B starts',
    start: 'Start at the Cancelli (I Cancelli Demaniali), a car park on the road up the Parma valley to Lagdei, where CAI path 723B, the Sentiero delle Carbonaie, starts.',
    sequence: 'Path 723B climbs from the Cancelli past the hearths where charcoal was once made, past the fork with path 723C and some carvings in the sandstone, to the outlet of the Lago Santo Parmense and the old fish hatchery on its shore, at about 1,500 m. Come back the same way.',
    switches: 'CAI 723B signs at the Cancelli; the charcoal hearths of the Sentiero delle Carbonaie; the 723B–723C fork; the outlet of the Lago Santo; the old fish hatchery on the shore; back the same way.',
    routeNumbers: 'Start at the Cancelli car park on the road to Lagdei and follow the CAI 723B signs, the Sentiero delle Carbonaie, up to the outlet of the Lago Santo Parmense, then come back the same way.',
    shade: 30, heat: 'moderate', hz: ['WILD', 'T2', 'The shore of the Lago Santo is busy on summer weekends and the Rifugio Mariotti stands by the lake: keep your dog close'], terrainType: 'Mountain path',
    shadeDesc: 'Partly in the woods on the way up; open at the lake.',
    terrainDesc: 'A climb on the old charcoal burners’ path from the Cancelli to the Lago Santo Parmense, a glacial lake at about 1,500 m under Monte Marmagna and Monte Orsaro, the largest natural lake of the northern Apennines.',
    waterDesc: 'OSM maps a drinking-water point by the old fish hatchery at the lake. Bring water for your dog for the climb.',
    tips: 'Start at the Cancelli car park: 2.9 km and about 400 m up to the Lago Santo, then the same way back, about 3 h 15 by the register’s times. Go on a weekday in summer for a quieter lake.',
    desc: 'CAI path 723B, the Sentiero delle Carbonaie, from the Cancelli above Lagdei to the Lago Santo Parmense: 5.7 km there and back with 407 m of climb, about 3 h 15.',
    it: {
      itName: 'Dai Cancelli al Lago Santo Parmense sul Sentiero delle Carbonaie, sentiero CAI 723B',
      gloss: 'il sentiero CAI 723B dell’Appennino parmense, il “Sentiero delle Carbonaie”, dal parcheggio dei Cancelli sopra Lagdei su per un sentiero di montagna oltre le antiche aie dei carbonai fino all’emissario del Lago Santo Parmense, il più grande lago naturale dell’Appennino settentrionale, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 723B, il Sentiero delle Carbonaie, dai Cancelli sopra Lagdei al Lago Santo Parmense: 5,7 km andata e ritorno con 407 m di dislivello, circa 3 h 15.',
      tips: 'Parti dal parcheggio dei Cancelli: 2,9 km e circa 400 m di salita fino al Lago Santo, poi ritorno per la stessa via, circa 3 h 15 secondo i tempi del catasto. D’estate scegli un giorno feriale per trovare il lago più tranquillo.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: 'In parte nel bosco in salita; scoperto al lago.',
      terrainDesc: 'Una salita sull’antico sentiero dei carbonai dai Cancelli al Lago Santo Parmense, un lago glaciale a circa 1.500 m sotto il Monte Marmagna e il Monte Orsaro, il più grande lago naturale dell’Appennino settentrionale.',
      waterDesc: 'OSM segna un punto acqua presso l’ex peschiera al lago. Porta acqua per il cane per la salita.',
      startLabel: 'Il parcheggio dei Cancelli sulla strada per Lagdei, dove parte il sentiero CAI 723B',
      start: 'Parti dai Cancelli (I Cancelli Demaniali), un parcheggio sulla strada che sale la Val Parma verso Lagdei, dove parte il sentiero CAI 723B, il Sentiero delle Carbonaie.',
      sequence: 'Il sentiero 723B sale dai Cancelli oltre le aie dove un tempo si faceva il carbone, oltre il bivio con il sentiero 723C e alcune incisioni sull’arenaria, fino all’emissario del Lago Santo Parmense e all’ex peschiera sulla riva, a circa 1.500 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 723B ai Cancelli; le aie dei carbonai del Sentiero delle Carbonaie; il bivio 723B–723C; l’emissario del Lago Santo; l’ex peschiera sulla riva; ritorno per la stessa via.',
      hz: ['WILD', 'T2', 'La riva del Lago Santo è affollata nei fine settimana d’estate e accanto al lago c’è il Rifugio Mariotti: tieni il cane vicino'],
      more: { 'Cancelli': 'Cancelli', 'Cancelli Demaniali': 'Cancelli Demaniali', 'Lagdei': 'Lagdei', 'Lago Santo': 'Lago Santo', 'Lago Santo Parmense': 'Lago Santo Parmense', 'Sentiero delle Carbonaie': 'Sentiero delle Carbonaie', 'Rifugio Mariotti': 'Rifugio Mariotti', 'Monte Marmagna': 'Monte Marmagna', 'Monte Orsaro': 'Monte Orsaro', 'Corniglio': 'Corniglio', '723B': '723B', '723C': '723C' },
    },
  },
];
walks.push(
  {
    id: 'emilia-730-schia-monte-nocellara', code: '730', reer: 'PARDCTHPRO7300', keeper: 'Parchi del Ducato', n2000: false,
    name: 'From Schia along path 730 over the Monte Caio slopes to Monte Nocellara',
    slug: 'tizzano-schia-sentiero-730-monte-nocellara',
    gloss: 'path 730 of the Parchi del Ducato in the Parma Apennines, from the village and ski area of Schia below Monte Caio along tracks and paths through beech woods and clearings to Monte Nocellara, and back the same way',
    pageName: '730 Schia – Monte Nocellara', loop: false,
    quote: 'REER PARDCTHPRO7300 · Schia - Monte Nocellara · Partenza: Schia · Arrivo: Monte Nocellara · Difficoltà: E · Lunghezza: 6029 m · Dislivello salita/discesa: 279/290 m · Tempo andata 02:00, ritorno 02:15 · Gestore: Parchi del Ducato - Regione Emilia Romagna',
    area: 'Schia – Monte Nocellara (Tizzano Val Parma, Monte Caio)',
    km1: 6.0, distance: 12.1, elevation: 569, hours: '4.25',
    comment: 'Commune: Tizzano Val Parma. Keeper: Parchi del Ducato (Ente di gestione per i Parchi e la Biodiversità Emilia Occidentale); no park dog rule found; no Natura 2000 dog clause here. Register: REER PARDCTHPRO7300, grade E (updated 23 Aug 2024): 6,029 m one way, 279/290 m up and down, 2 h out and 2 h 15 back. Roads: about 225 m of service road at the start in Schia; ground: tracks about 4.6 km, path 1.4 km. The line is the register’s GPX (5.98 km), drawn from Schia; OSM relation 10080346 follows it and goes on to Groppo d’Agna. EU-DEM: 1,233 m at Schia, 1,123–1,372 m along the way. Schia is a small ski area: in the snow season the slopes by the start belong to skiers. No overlap with any ORMA walk. Shade 56% on OSM woods. No photo: map picture.',
    startLabel: 'Schia below Monte Caio (Tizzano Val Parma), where path 730 starts',
    start: 'Start at Schia, a small mountain resort below Monte Caio in the commune of Tizzano Val Parma, by the information board near the Rifugio Noè and the beginners’ ski area; path 730 starts there.',
    sequence: 'Path 730 leaves Schia past the fork with path 730A and runs along tracks and paths through beech woods and clearings on the slopes of Monte Caio, up and down a little, to Monte Nocellara. Come back the same way.',
    switches: 'Path 730 signs in Schia by the Rifugio Noè; the 730–730A fork; the tracks through the beech woods on the Monte Caio slopes; Monte Nocellara; back the same way.',
    routeNumbers: 'Start in Schia by the Rifugio Noè and follow the path 730 signs past the 730A fork along the wooded slopes of Monte Caio to Monte Nocellara, then come back the same way to Schia.',
    shade: 56, heat: 'moderate', hz: ['WILD', 'FLOCKS', 'Schia is a small ski area: in the snow season keep off the slopes by the start'], terrainType: 'Forest tracks and paths',
    shadeDesc: 'Half in beech woods, half in clearings.',
    terrainDesc: 'A long, gently rolling walk from Schia along the slopes of Monte Caio, on forest tracks and paths through beech woods and clearings, to Monte Nocellara.',
    waterDesc: 'Water and a restaurant in Schia at the start; OSM maps no fountain on the path. Bring water for your dog.',
    tips: 'Start in Schia by the Rifugio Noè: 6 km to Monte Nocellara, then the same way back, about 4 h 15 by the register’s times. A long but gentle walk.',
    desc: 'Path 730 from Schia along the wooded slopes of Monte Caio to Monte Nocellara: 12.1 km there and back with 569 m of climb, about 4 h 15.',
    it: {
      itName: 'Da Schia al Monte Nocellara sulle pendici del Monte Caio, sentiero 730',
      gloss: 'il sentiero 730 dei Parchi del Ducato nell’Appennino parmense, dal paese e piccolo comprensorio sciistico di Schia sotto il Monte Caio su carrarecce e sentieri tra faggete e radure fino al Monte Nocellara, e ritorno per la stessa via',
      desc: 'Il sentiero 730 da Schia lungo le pendici boscose del Monte Caio fino al Monte Nocellara: 12,1 km andata e ritorno con 569 m di dislivello, circa 4 h 15.',
      tips: 'Parti da Schia presso il Rifugio Noè: 6 km fino al Monte Nocellara, poi ritorno per la stessa via, circa 4 h 15 secondo i tempi del catasto. Una camminata lunga ma dolce.',
      terrainType: 'Carrarecce e sentieri nel bosco',
      shadeDesc: 'Metà nelle faggete, metà nelle radure.',
      terrainDesc: 'Una camminata lunga e dolcemente ondulata da Schia lungo le pendici del Monte Caio, su carrarecce e sentieri tra faggete e radure, fino al Monte Nocellara.',
      waterDesc: 'Acqua e un ristorante a Schia alla partenza; OSM non segna fontane lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Schia sotto il Monte Caio (Tizzano Val Parma), dove parte il sentiero 730',
      start: 'Parti da Schia, una piccola località di montagna sotto il Monte Caio nel comune di Tizzano Val Parma, presso la bacheca vicino al Rifugio Noè e al campo scuola; lì parte il sentiero 730.',
      sequence: 'Il sentiero 730 lascia Schia oltre il bivio con il 730A e corre su carrarecce e sentieri tra faggete e radure sulle pendici del Monte Caio, con brevi saliscendi, fino al Monte Nocellara. Torna per la stessa via.',
      switches: 'Cartelli 730 a Schia presso il Rifugio Noè; il bivio 730–730A; le carrarecce nelle faggete sulle pendici del Monte Caio; il Monte Nocellara; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'Schia è un piccolo comprensorio sciistico: nella stagione della neve stai lontano dalle piste vicino alla partenza'],
      more: { 'Schia': 'Schia', 'Monte Caio': 'Monte Caio', 'Monte Nocellara': 'Monte Nocellara', 'Rifugio Noè': 'Rifugio Noè', 'Tizzano Val Parma': 'Tizzano Val Parma', 'Groppo d’Agna': 'Groppo d’Agna', 'Parchi del Ducato': 'Parchi del Ducato', '730': '730', '730A': '730A' },
    },
  },
  {
    id: 'emilia-736-capriglio-monte-di-botta', code: '736', reer: 'CAIPRMHPRO7360', keeper: 'Parchi del Ducato', n2000: false,
    name: 'From Capriglio over Monte Lasarino on path 736 to the Croce del Cardinale and Monte di Botta',
    slug: 'tizzano-capriglio-sentiero-736-monte-di-botta',
    gloss: 'path 736 in the Parma Apennines, from the hamlet of Capriglio over the wooded Monte Lasarino to the Croce del Cardinale, a memorial cross to the Blessed Cardinal Ferrari, and Monte di Botta, and back the same way',
    pageName: '736 Capriglio – Monte di Botta', loop: false,
    quote: 'REER CAIPRMHPRO7360 · Capriglio - Percorso 736A · Partenza: Capriglio · Arrivo: Monte Di Botta · Difficoltà: E · Lunghezza: 3748 m · Dislivello salita/discesa: 255/195 m · Tempo andata 01:30, ritorno 01:15',
    area: 'Capriglio – Monte Lasarino – Monte di Botta (Tizzano Val Parma)',
    km1: 3.7, distance: 7.5, elevation: 450, hours: '2.75',
    comment: 'Commune: Tizzano Val Parma. Keeper: OSM gives the Parchi del Ducato up to the park boundary south of Monte Lasarino (the register leaves the keeper blank); no park dog rule found; no Natura 2000 dog clause here. Register: REER CAIPRMHPRO7360, grade E (updated 9 Apr 2025): 3,748 m one way, 255/195 m up and down, 1 h 30 out and 1 h 15 back. Roads: about 175 m of minor road at the start in Capriglio; ground: track 1.9 km, path 1.55 km. The line is the register’s GPX (3.71 km), drawn from Capriglio; OSM relation 10081072 has the same two ends. EU-DEM: 1,030 m at Capriglio, high point 1,256 m. No overlap with any ORMA walk. Shade 67% on OSM woods. No photo: map picture.',
    startLabel: 'Capriglio (Tizzano Val Parma), where path 736 starts',
    start: 'Start at the hamlet of Capriglio, in the commune of Tizzano Val Parma, by the information board where path 736 leaves the road.',
    sequence: 'Path 736 climbs from Capriglio past the fork with path 734 onto the wooded Monte Lasarino, goes on along the ridge past a second 734 fork to the Croce del Cardinale, a memorial cross to the Blessed Cardinal Ferrari, and ends just beyond at Monte di Botta. Come back the same way.',
    switches: 'Path 736 board in Capriglio; the first 734 fork; Monte Lasarino; the second 734 fork; the Croce del Cardinale; Monte di Botta; back the same way.',
    routeNumbers: 'Start at the board in Capriglio and follow the path 736 signs up over Monte Lasarino and along the ridge to the Croce del Cardinale and Monte di Botta, then come back the same way.',
    shade: 67, heat: 'low', hz: ['WILD', 'FLOCKS', 'The first stretch out of Capriglio is on the road: keep your dog close'], terrainType: 'Forest track and path',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A walk from the hamlet of Capriglio over the wooded Monte Lasarino and along the ridge to a memorial cross to the Blessed Cardinal Andrea Carlo Ferrari, born in the Parma valley, and Monte di Botta.',
    waterDesc: 'OSM maps no water on the path. Bring water for your dog.',
    tips: 'Start in Capriglio: 3.7 km over Monte Lasarino to Monte di Botta, then the same way back, about 2 h 45 by the register’s times. Mostly in the woods.',
    desc: 'Path 736 from Capriglio over Monte Lasarino to the Croce del Cardinale and Monte di Botta: 7.5 km there and back with 450 m of climb, about 2 h 45.',
    it: {
      itName: 'Da Capriglio alla Croce del Cardinale e al Monte di Botta, sentiero 736',
      gloss: 'il sentiero 736 dell’Appennino parmense, dalla frazione di Capriglio sul boscoso Monte Lasarino fino alla Croce del Cardinale, croce in memoria del Beato Cardinal Ferrari, e al Monte di Botta, e ritorno per la stessa via',
      desc: 'Il sentiero 736 da Capriglio sul Monte Lasarino fino alla Croce del Cardinale e al Monte di Botta: 7,5 km andata e ritorno con 450 m di dislivello, circa 2 h 45.',
      tips: 'Parti da Capriglio: 3,7 km sul Monte Lasarino fino al Monte di Botta, poi ritorno per la stessa via, circa 2 h 45 secondo i tempi del catasto. Quasi tutto nel bosco.',
      terrainType: 'Carrareccia e sentiero nel bosco',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una camminata dalla frazione di Capriglio sul boscoso Monte Lasarino e lungo il crinale fino alla croce in memoria del Beato Cardinale Andrea Carlo Ferrari, nato in Val Parma, e al Monte di Botta.',
      waterDesc: 'OSM non segna acqua lungo il sentiero. Porta acqua per il cane.',
      startLabel: 'Capriglio (Tizzano Val Parma), dove parte il sentiero 736',
      start: 'Parti dalla frazione di Capriglio, nel comune di Tizzano Val Parma, presso la bacheca dove il sentiero 736 lascia la strada.',
      sequence: 'Il sentiero 736 sale da Capriglio oltre il bivio con il sentiero 734 sul boscoso Monte Lasarino, prosegue lungo il crinale oltre un secondo bivio con il 734 fino alla Croce del Cardinale, in memoria del Beato Cardinal Ferrari, e termina poco oltre al Monte di Botta. Torna per la stessa via.',
      switches: 'Bacheca del 736 a Capriglio; il primo bivio con il 734; il Monte Lasarino; il secondo bivio con il 734; la Croce del Cardinale; il Monte di Botta; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'Il primo tratto fuori da Capriglio è su strada: tieni il cane vicino'],
      more: { 'Capriglio': 'Capriglio', 'Monte Lasarino': 'Monte Lasarino', 'Croce del Cardinale': 'Croce del Cardinale', 'Monte di Botta': 'Monte di Botta', 'Cardinal Ferrari': 'Cardinal Ferrari', 'Andrea Carlo Ferrari': 'Andrea Carlo Ferrari', 'Tizzano Val Parma': 'Tizzano Val Parma', '736': '736', '734': '734' },
    },
  },
);
walks.push(
  {
    id: 'emilia-677a-ramiseto-monte-segalari', code: '677A', reer: 'CAIRGGHREC677A', keeper: 'CAI Reggio Emilia', n2000: false,
    name: 'From Ramiseto up CAI path 677A to Monte Segalari and the Bandita',
    slug: 'ventasso-ramiseto-sentiero-677a-monte-segalari',
    gloss: 'CAI path 677A in the Reggio Apennines, from the village of Ramiseto up a track through fields and woods past the hamlets of the slope to Monte Segalari and the open ground of the Bandita, and back the same way',
    pageName: '677A Ramiseto – Monte Segalari (Bandita)', loop: false,
    quote: 'REER CAIRGGHREC677A · Ramiseto - Bandita · Partenza: Bora · Arrivo: Monte Segalari · Difficoltà: E · Lunghezza: 2599 m · Dislivello salita/discesa: 350/12 m · Tempo andata 01:15, ritorno 00:50 · Gestore: CAI Reggio Emilia',
    area: 'Ramiseto – Monte Segalari (Ventasso, Reggio Apennines)',
    km1: 2.6, distance: 5.2, elevation: 362, hours: '2.08',
    comment: 'Commune: Ventasso (Ramiseto). No park on the line; no Natura 2000 dog clause. Register: REER CAIRGGHREC677A, grade E, kept by CAI Reggio Emilia (updated 29 Apr 2024): 2,599 m one way, 350/12 m up and down, 1 h 15 out and 0 h 50 back; the register’s start “Bora” is the lane above Ramiseto. Roads: about 375 m of village lane (Via delle Costole) out of Ramiseto and 50 m of minor road, within the hamlet-lane rule (under half the walk); ground: tracks about 2.15 km. The line is the register’s GPX (2.56 km), drawn from Ramiseto; OSM relation 6638585 has the same two ends. EU-DEM: 811 m at Ramiseto to 1,134 m at the Bandita. No overlap with any ORMA walk. Shade 15% on OSM woods. No photo: map picture.',
    startLabel: 'Ramiseto (Ventasso), where CAI path 677A leaves the village',
    start: 'Start in Ramiseto, a village in the commune of Ventasso, by the church of Santi Giustina e Cipriano; CAI path 677A climbs out of the village on Via delle Costole.',
    sequence: 'Path 677A climbs from Ramiseto on Via delle Costole past the cemetery, then leaves the lane for a track through fields and woods up the slope to Monte Segalari and the open ground of the Bandita. Come back the same way.',
    switches: 'CAI 677A signs by the church in Ramiseto; Via delle Costole past the cemetery; the track up the slope; Monte Segalari and the Bandita; back the same way.',
    routeNumbers: 'Start by the church in Ramiseto and follow the CAI 677A signs up Via delle Costole and then the track through fields and woods to Monte Segalari, then come back the same way.',
    shade: 15, heat: 'high', hz: ['WILD', 'FLOCKS', 'The first stretch out of Ramiseto is on a village lane: keep your dog close'], terrainType: 'Track',
    shadeDesc: 'Mostly open, with short stretches in the woods.',
    terrainDesc: 'A steady climb from the village of Ramiseto on an old track through fields and woods to Monte Segalari, with views over the upper Val d’Enza and towards Monte Ventasso.',
    waterDesc: 'Water in Ramiseto at the start; OSM maps no fountain on the track. Bring water for your dog.',
    tips: 'Start in Ramiseto: 2.6 km and about 350 m up to Monte Segalari, then the same way back, about 2 h by the register’s times. Mostly open: go early on hot days.',
    desc: 'CAI path 677A from Ramiseto up to Monte Segalari and the Bandita: 5.2 km there and back with 362 m of climb, about 2 h.',
    it: {
      itName: 'Da Ramiseto al Monte Segalari e alla Bandita, sentiero CAI 677A',
      gloss: 'il sentiero CAI 677A dell’Appennino reggiano, dal paese di Ramiseto su per una carrareccia tra campi e boschi fino al Monte Segalari e ai prati della Bandita, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 677A da Ramiseto al Monte Segalari e alla Bandita: 5,2 km andata e ritorno con 362 m di dislivello, circa 2 h.',
      tips: 'Parti da Ramiseto: 2,6 km e circa 350 m di salita fino al Monte Segalari, poi ritorno per la stessa via, circa 2 h secondo i tempi del catasto. Quasi tutto allo scoperto: nelle giornate calde parti presto.',
      terrainType: 'Carrareccia',
      shadeDesc: 'Per lo più scoperto, con brevi tratti nel bosco.',
      terrainDesc: 'Una salita regolare dal paese di Ramiseto su un’antica carrareccia tra campi e boschi fino al Monte Segalari, con vista sull’alta Val d’Enza e verso il Monte Ventasso.',
      waterDesc: 'Acqua a Ramiseto alla partenza; OSM non segna fontane lungo la carrareccia. Porta acqua per il cane.',
      startLabel: 'Ramiseto (Ventasso), dove il sentiero CAI 677A lascia il paese',
      start: 'Parti da Ramiseto, paese del comune di Ventasso, presso la chiesa dei Santi Giustina e Cipriano; il sentiero CAI 677A sale fuori dal paese per Via delle Costole.',
      sequence: 'Il sentiero 677A sale da Ramiseto per Via delle Costole oltre il cimitero, poi lascia la strada per una carrareccia tra campi e boschi fino al Monte Segalari e ai prati della Bandita. Torna per la stessa via.',
      switches: 'Cartelli CAI 677A presso la chiesa di Ramiseto; Via delle Costole oltre il cimitero; la carrareccia in salita; il Monte Segalari e la Bandita; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'Il primo tratto fuori da Ramiseto è su una strada del paese: tieni il cane vicino'],
      more: { 'Ramiseto': 'Ramiseto', 'Ventasso': 'Ventasso', 'Monte Segalari': 'Monte Segalari', 'Bandita': 'Bandita', 'Bora': 'Bora', 'Via delle Costole': 'Via delle Costole', 'Santi Giustina e Cipriano': 'Santi Giustina e Cipriano', 'Val d’Enza': 'Val d’Enza', 'Monte Ventasso': 'Monte Ventasso', '677A': '677A' },
    },
  },
  {
    id: 'emilia-667a-borra-scura-lago-calamone', code: '667A', reer: 'CAIRGGHREC667A', keeper: 'CAI Reggio Emilia', n2000: false,
    name: 'From Borra Scura up CAI path 667A through the beech woods to the Lago Calamone below Monte Ventasso',
    slug: 'ventasso-borra-scura-sentiero-667a-lago-calamone',
    gloss: 'CAI path 667A in the Reggio Apennines, from Borra Scura on the road to the Lago Calamone up tracks and paths through the beech woods of Monte Ventasso to the Lago Calamone, a small glacial lake under the mountain, and back the same way',
    pageName: '667A Lago Calamone – Borra Scura', loop: false,
    quote: 'REER CAIRGGHREC667A · Lago Calamone - Borra Scura · Partenza: Lago Calamone · Arrivo: Borra Scura · Difficoltà: E · Lunghezza: 2618 m · Dislivello salita/discesa: 100/245 m · Tempo andata 01:00, ritorno 01:00 · Gestore: CAI Reggio Emilia',
    area: 'Borra Scura – Lago Calamone (Ventasso, Monte Ventasso)',
    km1: 2.6, distance: 5.2, elevation: 345, hours: '2',
    comment: 'Commune: Ventasso. Natura 2000 site IT4030002 Monte Ventasso (no dog clause; managed by the Parco Nazionale dell’Appennino Tosco-Emiliano, which has no dog rule). Register: REER CAIRGGHREC667A, grade E, kept by CAI Reggio Emilia (updated 29 Apr 2024): 2,618 m one way, 100/245 m up and down from the lake, 1 h each way; ORMA starts at the Borra Scura end, on the road, and walks up to the lake (245 m up, 100 m down that way). Roads: none on the line; the start is on Via Lago Calamone. Ground: path, tracks and a CAI path about 2.6 km. The line is the register’s GPX (2.58 km), reversed to run from Borra Scura; OSM relation 10112795 has the same two ends. EU-DEM: 1,267 m at Borra Scura, 1,477 m high point, 1,407 m at the lake. No overlap with any ORMA walk. Shade 55% on OSM woods. No photo: map picture.',
    startLabel: 'Borra Scura on the road up to the Lago Calamone (Ventasso), where CAI path 667A meets the road',
    start: 'Start at Borra Scura, a spot on Via Lago Calamone, the road up from Ramiseto to the Lago Calamone, where CAI path 667A meets the road.',
    sequence: 'Path 667A climbs from Borra Scura through the beech woods on the slopes of Monte Ventasso, past the boards at La Quarta and the Val d’Albi, and comes down to the Lago Calamone, a small glacial lake under the mountain at about 1,400 m. Come back the same way.',
    switches: 'CAI 667A signs at Borra Scura; the climb through the beech woods; the boards at La Quarta and the Val d’Albi; the Lago Calamone; back the same way.',
    routeNumbers: 'Start at Borra Scura on the road to the lake and follow the CAI 667A signs up through the beech woods past La Quarta and the Val d’Albi to the Lago Calamone, then come back the same way.',
    shade: 55, heat: 'low', hz: ['WILD', 'FLOCKS', 'The Lago Calamone has a road and a hut and is busy on summer weekends: keep your dog close at the lake'], terrainType: 'Woodland path and tracks',
    shadeDesc: 'Half in the beech woods; open at the lake.',
    terrainDesc: 'A climb through the beech woods of Monte Ventasso to the Lago Calamone, a small glacial lake in a hollow under the mountain, with the meadows and the Rifugio Venusta by the shore.',
    waterDesc: 'OSM maps no water on the path; the hut by the Lago Calamone is open in season. Bring water for your dog.',
    tips: 'Start at Borra Scura on the road to the lake: 2.6 km through the woods to the Lago Calamone, then the same way back, about 2 h by the register’s times. Lovely in autumn colours.',
    desc: 'CAI path 667A from Borra Scura through the beech woods of Monte Ventasso to the Lago Calamone: 5.2 km there and back with 345 m of climb, about 2 h.',
    it: {
      itName: 'Da Borra Scura al Lago Calamone nelle faggete del Ventasso, sentiero CAI 667A',
      gloss: 'il sentiero CAI 667A dell’Appennino reggiano, da Borra Scura sulla strada per il Lago Calamone su sentieri e carrarecce nelle faggete del Monte Ventasso fino al Lago Calamone, un piccolo lago glaciale sotto la montagna, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 667A da Borra Scura nelle faggete del Monte Ventasso fino al Lago Calamone: 5,2 km andata e ritorno con 345 m di dislivello, circa 2 h.',
      tips: 'Parti da Borra Scura sulla strada per il lago: 2,6 km nel bosco fino al Lago Calamone, poi ritorno per la stessa via, circa 2 h secondo i tempi del catasto. Bellissimo con i colori d’autunno.',
      terrainType: 'Sentiero e carrarecce nel bosco',
      shadeDesc: 'Metà nelle faggete; scoperto al lago.',
      terrainDesc: 'Una salita nelle faggete del Monte Ventasso fino al Lago Calamone, un piccolo lago glaciale in una conca sotto la montagna, con i prati e il Rifugio Venusta sulla riva.',
      waterDesc: 'OSM non segna acqua lungo il sentiero; il rifugio al Lago Calamone è aperto in stagione. Porta acqua per il cane.',
      startLabel: 'Borra Scura sulla strada per il Lago Calamone (Ventasso), dove il sentiero CAI 667A incontra la strada',
      start: 'Parti da Borra Scura, sulla Via Lago Calamone, la strada che sale da Ramiseto al Lago Calamone, dove il sentiero CAI 667A incontra la strada.',
      sequence: 'Il sentiero 667A sale da Borra Scura nelle faggete sulle pendici del Monte Ventasso, oltre le bacheche della Quarta e della Val d’Albi, e scende al Lago Calamone, un piccolo lago glaciale sotto la montagna a circa 1.400 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 667A a Borra Scura; la salita nelle faggete; le bacheche della Quarta e della Val d’Albi; il Lago Calamone; ritorno per la stessa via.',
      hz: ['WILD', 'FLOCKS', 'Al Lago Calamone arrivano una strada e un rifugio e nei fine settimana d’estate c’è gente: tieni il cane vicino al lago'],
      more: { 'Borra Scura': 'Borra Scura', 'Lago Calamone': 'Lago Calamone', 'Monte Ventasso': 'Monte Ventasso', 'Ventasso': 'Ventasso', 'La Quarta': 'La Quarta', 'Val d’Albi': 'Val d’Albi', 'Rifugio Venusta': 'Rifugio Venusta', 'Via Lago Calamone': 'Via Lago Calamone', 'Ramiseto': 'Ramiseto', '667A': '667A' },
    },
  },
);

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
  w.line = { guidefile: `apennines-emilia-1/${w.reer}.gpx`, km: w.distance, ascent: w.elevation, time: hm(w.hours) };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.n2000 ? LEAD_N2000_IT : LEAD_IT,
  };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'n2000', 'keeper']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 5 (Parma and Reggio Apennines, paths of the Regione Emilia-Romagna path register)',
  at: '2026-12-11T00:30:00.000Z',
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
    header: () => 'new-trail Apennines, Parma and Reggio Apennines batch 1',
  },
  countNote: 'with the first walks in the Parma and Reggio Apennines, six paths of the Emilia-Romagna path register: Lagdei to the Sella del Braiola, the Lago Santo, Schia to Monte Nocellara, Capriglio to Monte di Botta, Ramiseto to Monte Segalari and the Lago Calamone.',
  walks,
};

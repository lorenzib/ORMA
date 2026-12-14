// Apennines batch 13 (Corno alle Scale and the upper Reno valley, Bologna Apennines: paths of the Regione Emilia-Romagna path register, REER).
// Screened 12 December 2026 from the emiliaeast pool matched to the register (CAI Porretta Terme paths). Corno alle Scale N2000 IT4050002: dogs on the paths on a lead (Allegato 3).
// Held: 127 and 131 (over 300 m of road), 147A (road and a main-road start), 113 (over 300 m of road), 115 (same end as 123), 127A (no road end), 131A (lanes at both ends), 141 Casa Pacchioni–Rifugio Monte Cavallo (OSM line only 95% within 25 m of the register GPX).
'use strict';

const REER = { label: 'Regione Emilia-Romagna, Rete Escursionistica Emilia-Romagna (REER): the regional path register (WFS service)', url: 'https://servizigis.regione.emilia-romagna.it/wfs/rete_escursionistica?service=WFS&request=GetCapabilities' };
const GPX = code => `https://mappegis.regione.emilia-romagna.it/archiviogis/sentieriweb/gpx/${code}.gpx`;
const N2000 = { label: 'Regione Emilia-Romagna, Misure di conservazione dei siti Natura 2000 (BURERT n. 87 of 25 March 2024), Allegato 3: site-specific measures', url: 'https://bur.regione.emilia-romagna.it/area-bollettini/n-87-del-25-03-2024-parte-seconda/misure-di-conservazione-dei-siti-natura-2000/allegato-3' };
const NATIONAL = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const N2000_RULE = 'Regione Emilia-Romagna, Natura 2000 site IT4050002 “Corno alle Scale”, site-specific measures (BURERT n. 87 of 25 March 2024, Allegato 3): “è consentito percorrere i sentieri con i cani purché tenuti al guinzaglio”, and dogs may not roam off the paths';
const LEAD_N2000 = 'Keep your dog on a lead for the whole walk: in the Corno alle Scale Natura 2000 site dogs may use the paths only on a lead, and must not roam off them.';
const LEAD_N2000_IT = 'Tieni il cane al guinzaglio per tutta la camminata: nel sito Natura 2000 del Corno alle Scale i cani possono percorrere i sentieri solo al guinzaglio e non possono vagare fuori dai sentieri.';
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
    id: 'emilia-323-pian-d-ivo-sboccata-dei-bagnadori', code: '323', reer: 'CAIHBOE3230', n2000: true,
    name: 'From Pian d’Ivo along CAI path 323 through the beech woods to the Sboccata dei Bagnadori hut',
    slug: 'corno-alle-scale-pian-d-ivo-sentiero-323-sboccata-dei-bagnadori',
    gloss: 'CAI path 323 in the Corno alle Scale regional park, from the park visitor centre at Pian d’Ivo near the Madonna dell’Acero along forest tracks through the beech woods under the Corno alle Scale to the Sboccata dei Bagnadori hut, and back the same way',
    pageName: '323 Pian d’Ivo – Sboccata dei Bagnadori', loop: false,
    quote: 'REER CAIHBOE3230 · 323 · Pian D\'ivo - Sboccata dei Bagnadori · Difficoltà: T · Lunghezza: 3671 m · Dislivello salita/discesa: 128/217 m · Tempo andata 01:45, ritorno 01:45 · Gestore: CAI Porretta Terme',
    area: 'Pian d’Ivo – Sboccata dei Bagnadori (Corno alle Scale, Lizzano in Belvedere)',
    km1: 3.7, distance: 7.3, elevation: 345, hours: '3.5',
    comment: 'Commune: Lizzano in Belvedere. Park: Parco regionale del Corno alle Scale; Natura 2000 site IT4050002 Corno alle Scale (about 4.9 km of the walk), whose site measures allow dogs on the paths on a lead (BURERT 87/2024, Allegato 3). Register: REER CAIHBOE3230, grade T, kept by CAI Porretta Terme (updated 13 Feb 2026): 3,671 m one way, 128/217 m up and down, 1 h 45 each way. Roads: none; the start is the visitor centre car park at Pian d’Ivo. Ground: forest tracks 3.6 km. The line is the register’s GPX, reversed to start at Pian d’Ivo; OSM relation 2688202 has the same two ends. EU-DEM: 1,177 m at Pian d’Ivo, 1,285 m at the Sboccata dei Bagnadori. OSM: drinking water and the park visitor centre at Pian d’Ivo; the Rifugio Sboccata dei Bagnadori and water at the far end. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The park visitor centre at Pian d’Ivo near the Madonna dell’Acero, where CAI path 323 starts',
    start: 'Start at Pian d’Ivo, by the visitor centre of the Corno alle Scale regional park and its car park near the sanctuary of the Madonna dell’Acero, above Lizzano in Belvedere, where CAI path 323 starts.',
    sequence: 'Path 323 follows wide forest tracks through the beech woods under the Corno alle Scale, past the Sentiero del Campanile turn, Cardinaccio and the Fosso della Voluta, gently up and down, to the Sboccata dei Bagnadori, a clearing with a hut and drinking water. Come back the same way.',
    switches: 'CAI 323 signs at the Pian d’Ivo visitor centre; the Sentiero del Campanile turn; Cardinaccio and the Fosso della Voluta; the Fabuino fork; the Sboccata dei Bagnadori hut; back the same way.',
    routeNumbers: 'Start at the park visitor centre at Pian d’Ivo and follow the CAI 323 signs along the forest tracks through the beech woods past Cardinaccio to the Sboccata dei Bagnadori hut, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'Other paths branch off towards the ridge: stay on the 323 tracks'], terrainType: 'Forest track',
    shadeDesc: 'Shaded all the way in the beech woods.',
    terrainDesc: 'An easy, gently rolling walk on wide forest tracks through the beech woods of the Corno alle Scale park, from the visitor centre to a mountain hut in a clearing.',
    waterDesc: 'Drinking water at the Pian d’Ivo visitor centre and at the Sboccata dei Bagnadori hut.',
    tips: 'Start at the Pian d’Ivo visitor centre: 3.7 km on forest tracks to the Sboccata dei Bagnadori, then the same way back, about 3 h 30 by the register’s times. Water at both ends.',
    desc: 'CAI path 323 from Pian d’Ivo through the beech woods of the Corno alle Scale park to the Sboccata dei Bagnadori hut: 7.3 km there and back with 345 m of climb, about 3 h 30.',
    it: {
      itName: 'Da Pian d’Ivo alla Sboccata dei Bagnadori nelle faggete, sentiero CAI 323',
      gloss: 'il sentiero CAI 323 nel Parco regionale del Corno alle Scale, dal centro visita di Pian d’Ivo presso la Madonna dell’Acero su piste forestali nelle faggete sotto il Corno alle Scale fino al rifugio della Sboccata dei Bagnadori, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 323 da Pian d’Ivo nelle faggete del Parco del Corno alle Scale fino al rifugio della Sboccata dei Bagnadori: 7,3 km andata e ritorno con 345 m di dislivello, circa 3 h 30.',
      tips: 'Parti dal centro visita di Pian d’Ivo: 3,7 km su piste forestali fino alla Sboccata dei Bagnadori, poi ritorno per la stessa via, circa 3 h 30 secondo i tempi del catasto. Acqua a entrambe le estremità.',
      terrainType: 'Pista forestale',
      shadeDesc: 'All’ombra delle faggete per tutto il percorso.',
      terrainDesc: 'Una camminata facile e dolcemente ondulata su larghe piste forestali nelle faggete del Parco del Corno alle Scale, dal centro visita a un rifugio di montagna in una radura.',
      waterDesc: 'Acqua potabile al centro visita di Pian d’Ivo e al rifugio della Sboccata dei Bagnadori.',
      startLabel: 'Il centro visita del parco a Pian d’Ivo presso la Madonna dell’Acero, dove parte il sentiero CAI 323',
      start: 'Parti da Pian d’Ivo, presso il centro visita del Parco regionale del Corno alle Scale e il suo parcheggio vicino al santuario della Madonna dell’Acero, sopra Lizzano in Belvedere, dove parte il sentiero CAI 323.',
      sequence: 'Il sentiero 323 segue larghe piste forestali nelle faggete sotto il Corno alle Scale, oltre il bivio del Sentiero del Campanile, Cardinaccio e il Fosso della Voluta, con dolci saliscendi, fino alla Sboccata dei Bagnadori, una radura con un rifugio e acqua potabile. Torna per la stessa via.',
      switches: 'Cartelli CAI 323 al centro visita di Pian d’Ivo; il bivio del Sentiero del Campanile; Cardinaccio e il Fosso della Voluta; il bivio per il Fabuino; il rifugio della Sboccata dei Bagnadori; ritorno per la stessa via.',
      hz: ['WILD', 'Altri sentieri si staccano verso il crinale: resta sulle piste del 323'],
      more: { 'Pian d’Ivo': 'Pian d’Ivo', "Pian d'Ivo": "Pian d'Ivo", 'Sboccata dei Bagnadori': 'Sboccata dei Bagnadori', 'Bagnadori': 'Bagnadori', 'Madonna dell’Acero': 'Madonna dell’Acero', "Madonna dell'Acero": "Madonna dell'Acero", 'Corno alle Scale': 'Corno alle Scale', 'Lizzano in Belvedere': 'Lizzano in Belvedere', 'Cardinaccio': 'Cardinaccio', 'Fosso della Voluta': 'Fosso della Voluta', 'Sentiero del Campanile': 'Sentiero del Campanile', 'Fabuino': 'Fabuino', '323': '323' },
    },
  },
  {
    id: 'emilia-151-pianaccio-bocca-delle-tese', code: '151', reer: 'CAIHBOE1510', n2000: true,
    name: 'From Pianaccio up CAI path 151 past Fiammineda through the beech woods to the Bocca delle Tese',
    slug: 'lizzano-in-belvedere-pianaccio-sentiero-151-bocca-delle-tese',
    gloss: 'CAI path 151 in the Corno alle Scale area, from the mountain village of Pianaccio, birthplace of Enzo Biagi, up woodland paths and tracks past Fiammineda to the Bocca delle Tese saddle, and back the same way',
    pageName: '151 Pianaccio – Fiammineda – Bocca delle Tese', loop: false,
    quote: 'REER CAIHBOE1510 · 151 · Pianaccio - Fiammineda - Bocca delle Tese · Difficoltà: E · Lunghezza: 2759 m · Dislivello salita/discesa: 485/46 m · Tempo andata 01:30, ritorno 01:15 · Gestore: CAI Porretta Terme',
    area: 'Pianaccio – Bocca delle Tese (Lizzano in Belvedere, Corno alle Scale)',
    km1: 2.8, distance: 5.5, elevation: 531, hours: '2.75',
    comment: 'Commune: Lizzano in Belvedere. Natura 2000 site IT4050002 Corno alle Scale (about 7.5 km of the walk), whose site measures allow dogs on the paths on a lead (BURERT 87/2024, Allegato 3). Register: REER CAIHBOE1510, grade E, kept by CAI Porretta Terme (updated 23 Dec 2025): 2,759 m one way, 485/46 m up and down, 1 h 30 out and 1 h 15 back. Roads: about 125 m of village lane in Pianaccio. Ground: path 1.7 km, tracks 0.8 km. The line is the register’s GPX, drawn from Pianaccio; OSM relation 7623528 has the same two ends. EU-DEM: 728 m at Pianaccio to 1,180 m at the Bocca delle Tese. OSM: drinking water at about 0.9 km; the Enzo Biagi documentation centre and birthplace in Pianaccio. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The village of Pianaccio above Lizzano in Belvedere, where CAI path 151 starts',
    start: 'Start in Pianaccio, a mountain village above Lizzano in Belvedere, birthplace of the journalist Enzo Biagi, where CAI path 151 leaves the village lanes.',
    sequence: 'Path 151 climbs out of Pianaccio past Serra and Sambuccione on tracks, past a drinking-water point, then up a woodland path across the Fosso di Fiammineda through the beech woods to the Bocca delle Tese, a saddle at about 1,180 m. Come back the same way.',
    switches: 'CAI 151 signs in Pianaccio; Serra and Sambuccione; the drinking-water point; the Fosso di Fiammineda; the Bocca delle Tese; back the same way.',
    routeNumbers: 'Start in Pianaccio and follow the CAI 151 signs up past Serra and the drinking-water point, across the Fosso di Fiammineda and through the beech woods to the Bocca delle Tese, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'A steep climb of about 450 m in under 3 km: go at your dog’s pace'], terrainType: 'Woodland path and track',
    shadeDesc: 'Shaded all the way in the beech woods.',
    terrainDesc: 'A short, steep woodland climb from an old stone village under the Corno alle Scale to a saddle in the beech forest.',
    waterDesc: 'Water in Pianaccio and a drinking-water point a little way up the path.',
    tips: 'Start in Pianaccio: 2.8 km and about 450 m up to the Bocca delle Tese, then the same way back, about 2 h 45 by the register’s times. Steep but short and all in the shade.',
    desc: 'CAI path 151 from Pianaccio through the beech woods to the Bocca delle Tese: 5.5 km there and back with 531 m of climb, about 2 h 45.',
    it: {
      itName: 'Da Pianaccio alla Bocca delle Tese per Fiammineda, sentiero CAI 151',
      gloss: 'il sentiero CAI 151 nella zona del Corno alle Scale, dal paese di montagna di Pianaccio, paese natale di Enzo Biagi, su sentieri e carrarecce nel bosco oltre Fiammineda fino alla sella della Bocca delle Tese, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 151 da Pianaccio nelle faggete fino alla Bocca delle Tese: 5,5 km andata e ritorno con 531 m di dislivello, circa 2 h 45.',
      tips: 'Parti da Pianaccio: 2,8 km e circa 450 m di salita fino alla Bocca delle Tese, poi ritorno per la stessa via, circa 2 h 45 secondo i tempi del catasto. Ripido ma breve e tutto all’ombra.',
      terrainType: 'Sentiero nel bosco e carrareccia',
      shadeDesc: 'All’ombra delle faggete per tutto il percorso.',
      terrainDesc: 'Una salita breve e ripida nel bosco da un antico paese di pietra sotto il Corno alle Scale fino a una sella nella faggeta.',
      waterDesc: 'Acqua a Pianaccio e un punto acqua poco sopra lungo il sentiero.',
      startLabel: 'Il paese di Pianaccio sopra Lizzano in Belvedere, dove parte il sentiero CAI 151',
      start: 'Parti da Pianaccio, paese di montagna sopra Lizzano in Belvedere, paese natale del giornalista Enzo Biagi, dove il sentiero CAI 151 lascia le stradine del paese.',
      sequence: 'Il sentiero 151 sale da Pianaccio oltre Serra e Sambuccione su carrarecce, oltre un punto acqua, poi su un sentiero nel bosco attraverso il Fosso di Fiammineda nelle faggete fino alla Bocca delle Tese, una sella a circa 1.180 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 151 a Pianaccio; Serra e Sambuccione; il punto acqua; il Fosso di Fiammineda; la Bocca delle Tese; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita ripida di circa 450 m in meno di 3 km: segui il ritmo del cane'],
      more: { 'Pianaccio': 'Pianaccio', 'Fiammineda': 'Fiammineda', 'Fosso di Fiammineda': 'Fosso di Fiammineda', 'Bocca delle Tese': 'Bocca delle Tese', 'Serra': 'Serra', 'Sambuccione': 'Sambuccione', 'Enzo Biagi': 'Enzo Biagi', 'Lizzano in Belvedere': 'Lizzano in Belvedere', 'Corno alle Scale': 'Corno alle Scale', '151': '151' },
    },
  },
  {
    id: 'emilia-123-segavecchia-sboccata-dei-bagnadori', code: '123', reer: 'CAIHBOE1230', n2000: true,
    name: 'From the Rifugio Segavecchia along CAI path 123 through the forest to the Sboccata dei Bagnadori',
    slug: 'corno-alle-scale-segavecchia-sentiero-123-sboccata-dei-bagnadori',
    gloss: 'CAI path 123 in the Corno alle Scale area, from the Rifugio Segavecchia above Pianaccio along a forest track through the beech woods across several streams to the Sboccata dei Bagnadori hut, and back the same way',
    pageName: '123 Rifugio Segavecchia – Sboccata dei Bagnadori', loop: false,
    quote: 'REER CAIHBOE1230 · 123 · Rifugio Segavecchia - Sboccata dei Bagnadori · Difficoltà: T · Lunghezza: 4628 m · Dislivello salita/discesa: 418/62 m · Tempo andata 02:15, ritorno 01:45 · Gestore: CAI Porretta Terme',
    area: 'Rifugio Segavecchia – Sboccata dei Bagnadori (Lizzano in Belvedere, Corno alle Scale)',
    km1: 4.6, distance: 9.3, elevation: 480, hours: '4',
    comment: 'Commune: Lizzano in Belvedere. Natura 2000 site IT4050002 Corno alle Scale (about 8.1 km of the walk), whose site measures allow dogs on the paths on a lead (BURERT 87/2024, Allegato 3). Register: REER CAIHBOE1230, grade T, kept by CAI Porretta Terme (updated 19 Dec 2025): 4,628 m one way, 418/62 m up and down, 2 h 15 out and 1 h 45 back. Roads: about 100 m of the Segavecchia road at the start. Ground: forest track 4.5 km. The line is the register’s GPX, drawn from the Rifugio Segavecchia; OSM relation 7625101 has the same two ends. EU-DEM: 943 m at Segavecchia to 1,285 m at the Sboccata dei Bagnadori. OSM: car park at the Rifugio Segavecchia; the Rifugio Sboccata dei Bagnadori and drinking water at the far end. Shade 100% on OSM woods. Shares its far end with the Pian d’Ivo walk on path 323 (same batch). No photo: map picture.',
    startLabel: 'The Rifugio Segavecchia and its car park above Pianaccio, where CAI path 123 starts',
    start: 'Start at the Rifugio Segavecchia, a mountain hut with a car park at the end of the road above Pianaccio, where CAI path 123 starts.',
    sequence: 'Path 123 follows a forest track up through the beech woods, across the Fosso delle Largucce, the Canale del Fabuino and the Canale di Bonavera, past the turn for Pianaccio, to the Sboccata dei Bagnadori, a clearing with a hut and drinking water at about 1,280 m. Come back the same way.',
    switches: 'CAI 123 signs at the Rifugio Segavecchia; the Fosso delle Largucce; the Canale del Fabuino; the Canale di Bonavera; the Pianaccio turn; the Sboccata dei Bagnadori hut; back the same way.',
    routeNumbers: 'Start at the Rifugio Segavecchia and follow the CAI 123 signs along the forest track across the Fabuino and Bonavera streams to the Sboccata dei Bagnadori hut, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'Several streams cross the track: keep your dog close where the banks are steep'], terrainType: 'Forest track',
    shadeDesc: 'Shaded all the way in the beech woods.',
    terrainDesc: 'A steady climb on a good forest track through the beech woods under the Corno alle Scale, from one mountain hut to another, across several mountain streams.',
    waterDesc: 'Streams along the way and drinking water at the Sboccata dei Bagnadori hut.',
    tips: 'Start at the Rifugio Segavecchia: 4.6 km and about 420 m up the forest track to the Sboccata dei Bagnadori, then the same way back, about 4 h by the register’s times.',
    desc: 'CAI path 123 from the Rifugio Segavecchia through the beech woods to the Sboccata dei Bagnadori hut: 9.3 km there and back with 480 m of climb, about 4 h.',
    it: {
      itName: 'Dal Rifugio Segavecchia alla Sboccata dei Bagnadori, sentiero CAI 123',
      gloss: 'il sentiero CAI 123 nella zona del Corno alle Scale, dal Rifugio Segavecchia sopra Pianaccio su una pista forestale nelle faggete attraverso diversi torrenti fino al rifugio della Sboccata dei Bagnadori, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 123 dal Rifugio Segavecchia nelle faggete fino al rifugio della Sboccata dei Bagnadori: 9,3 km andata e ritorno con 480 m di dislivello, circa 4 h.',
      tips: 'Parti dal Rifugio Segavecchia: 4,6 km e circa 420 m di salita sulla pista forestale fino alla Sboccata dei Bagnadori, poi ritorno per la stessa via, circa 4 h secondo i tempi del catasto.',
      terrainType: 'Pista forestale',
      shadeDesc: 'All’ombra delle faggete per tutto il percorso.',
      terrainDesc: 'Una salita costante su una buona pista forestale nelle faggete sotto il Corno alle Scale, da un rifugio di montagna all’altro, attraverso diversi torrenti.',
      waterDesc: 'Torrenti lungo la via e acqua potabile al rifugio della Sboccata dei Bagnadori.',
      startLabel: 'Il Rifugio Segavecchia e il suo parcheggio sopra Pianaccio, dove parte il sentiero CAI 123',
      start: 'Parti dal Rifugio Segavecchia, rifugio di montagna con parcheggio alla fine della strada sopra Pianaccio, dove parte il sentiero CAI 123.',
      sequence: 'Il sentiero 123 segue una pista forestale nelle faggete, attraverso il Fosso delle Largucce, il Canale del Fabuino e il Canale di Bonavera, oltre il bivio per Pianaccio, fino alla Sboccata dei Bagnadori, una radura con un rifugio e acqua potabile a circa 1.280 m. Torna per la stessa via.',
      switches: 'Cartelli CAI 123 al Rifugio Segavecchia; il Fosso delle Largucce; il Canale del Fabuino; il Canale di Bonavera; il bivio per Pianaccio; il rifugio della Sboccata dei Bagnadori; ritorno per la stessa via.',
      hz: ['WILD', 'Diversi torrenti attraversano la pista: tieni il cane vicino dove le sponde sono ripide'],
      more: { 'Rifugio Segavecchia': 'Rifugio Segavecchia', 'Segavecchia': 'Segavecchia', 'Sboccata dei Bagnadori': 'Sboccata dei Bagnadori', 'Bagnadori': 'Bagnadori', 'Pianaccio': 'Pianaccio', 'Fosso delle Largucce': 'Fosso delle Largucce', 'Canale del Fabuino': 'Canale del Fabuino', 'Fabuino': 'Fabuino', 'Canale di Bonavera': 'Canale di Bonavera', 'Bonavera': 'Bonavera', 'Corno alle Scale': 'Corno alle Scale', '123': '123' },
    },
  },
  {
    id: 'emilia-129a-vidiciatico-croce-dei-colli', code: '129A', reer: 'CAIHBOE129A', n2000: true,
    name: 'From Vidiciatico past the Fontana d’Affrico up CAI path 129A to the Croce dei Colli',
    slug: 'vidiciatico-sentiero-129a-croce-dei-colli',
    gloss: 'CAI path 129A in the Corno alle Scale area, from the village of Vidiciatico past the Fontana d’Affrico up woodland paths and tracks through the beech woods to the Croce dei Colli, and back the same way',
    pageName: '129A Vidiciatico – Croce dei Colli', loop: false,
    quote: 'REER CAIHBOE129A · 129A · Vidiciatico Fontana d\'Affrico - Croce dei Colli (Percorso 129) · Difficoltà: E · Lunghezza: 2103 m · Dislivello salita/discesa: 359/5 m · Tempo andata 01:10, ritorno 00:45 · Gestore: CAI Porretta Terme',
    area: 'Vidiciatico – Croce dei Colli (Lizzano in Belvedere, Corno alle Scale)',
    km1: 2.1, distance: 4.2, elevation: 364, hours: '1.9167',
    comment: 'Commune: Lizzano in Belvedere. Natura 2000 site IT4050002 Corno alle Scale (about 5.7 km of the walk), whose site measures allow dogs on the paths on a lead (BURERT 87/2024, Allegato 3). Register: REER CAIHBOE129A, grade E, kept by CAI Porretta Terme (updated 19 Dec 2025): 2,103 m one way, 359/5 m up and down, 1 h 10 out and 45 min back. Roads: none beyond Via Monte Grande at the start. Ground: path 1.8 km, track 0.3 km. The line is the register’s GPX, drawn from Vidiciatico; OSM relation 5335989 has the same two ends. EU-DEM: 893 m at Vidiciatico to 1,229 m at the Croce dei Colli. OSM: the Fontana d’Affrico near the start, the Rio Quadalto Bedollo at about 0.9 km. Shade 100% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'Via Monte Grande in Vidiciatico, by the Fontana d’Affrico, where CAI path 129A starts',
    start: 'Start in Vidiciatico, a village of the Corno alle Scale area above Lizzano in Belvedere, on Via Monte Grande by the Fontana d’Affrico, where CAI path 129A starts.',
    sequence: 'Path 129A leaves Vidiciatico past the Fontana d’Affrico and climbs steadily on woodland paths and a track through the beech woods, across the Rio Quadalto Bedollo, past Ca’ Lenzi, to the Croce dei Colli, at about 1,230 m, where it meets path 129. Come back the same way.',
    switches: 'CAI 129A signs on Via Monte Grande in Vidiciatico; the Fontana d’Affrico; the Rio Quadalto Bedollo; Ca’ Lenzi; the Croce dei Colli and the 129 junction; back the same way.',
    routeNumbers: 'Start on Via Monte Grande in Vidiciatico and follow the CAI 129A signs past the Fontana d’Affrico and up through the beech woods past Ca’ Lenzi to the Croce dei Colli, then come back the same way.',
    shade: 100, heat: 'low', hz: ['WILD', 'A steep climb of about 360 m in 2 km: go at your dog’s pace'], terrainType: 'Woodland path',
    shadeDesc: 'Shaded all the way in the beech woods.',
    terrainDesc: 'A short, steep woodland climb from a mountain village of the upper Reno valley to a cross on the slopes of the Corno alle Scale.',
    waterDesc: 'The Fontana d’Affrico at the start and a stream on the way.',
    tips: 'Start in Vidiciatico: 2.1 km and about 360 m up to the Croce dei Colli, then the same way back, about 2 h by the register’s times. A good short hill walk.',
    desc: 'CAI path 129A from Vidiciatico past the Fontana d’Affrico through the beech woods to the Croce dei Colli: 4.2 km there and back with 364 m of climb, about 2 h.',
    it: {
      itName: 'Da Vidiciatico alla Croce dei Colli per la Fontana d’Affrico, sentiero CAI 129A',
      gloss: 'il sentiero CAI 129A nella zona del Corno alle Scale, dal paese di Vidiciatico oltre la Fontana d’Affrico su sentieri e carrarecce nelle faggete fino alla Croce dei Colli, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 129A da Vidiciatico oltre la Fontana d’Affrico nelle faggete fino alla Croce dei Colli: 4,2 km andata e ritorno con 364 m di dislivello, circa 2 h.',
      tips: 'Parti da Vidiciatico: 2,1 km e circa 360 m di salita fino alla Croce dei Colli, poi ritorno per la stessa via, circa 2 h secondo i tempi del catasto. Una bella salita breve.',
      terrainType: 'Sentiero nel bosco',
      shadeDesc: 'All’ombra delle faggete per tutto il percorso.',
      terrainDesc: 'Una salita breve e ripida nel bosco da un paese di montagna dell’alta valle del Reno fino a una croce sulle pendici del Corno alle Scale.',
      waterDesc: 'La Fontana d’Affrico alla partenza e un torrente lungo la via.',
      startLabel: 'Via Monte Grande a Vidiciatico, presso la Fontana d’Affrico, dove parte il sentiero CAI 129A',
      start: 'Parti da Vidiciatico, paese della zona del Corno alle Scale sopra Lizzano in Belvedere, in Via Monte Grande presso la Fontana d’Affrico, dove parte il sentiero CAI 129A.',
      sequence: 'Il sentiero 129A lascia Vidiciatico oltre la Fontana d’Affrico e sale con costanza su sentieri e una carrareccia nelle faggete, attraverso il Rio Quadalto Bedollo, oltre Ca’ Lenzi, fino alla Croce dei Colli, a circa 1.230 m, dove incontra il sentiero 129. Torna per la stessa via.',
      switches: 'Cartelli CAI 129A in Via Monte Grande a Vidiciatico; la Fontana d’Affrico; il Rio Quadalto Bedollo; Ca’ Lenzi; la Croce dei Colli e il bivio con il 129; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita ripida di circa 360 m in 2 km: segui il ritmo del cane'],
      more: { 'Vidiciatico': 'Vidiciatico', 'Fontana d’Affrico': 'Fontana d’Affrico', "Fontana d'Affrico": "Fontana d'Affrico", 'Fontana d\'Africo': 'Fontana d\'Africo', 'Croce dei Colli': 'Croce dei Colli', 'Via Monte Grande': 'Via Monte Grande', 'Rio Quadalto Bedollo': 'Rio Quadalto Bedollo', 'Ca’ Lenzi': 'Ca’ Lenzi', "Ca' Lenzi": "Ca' Lenzi", 'Reno': 'Reno', 'Lizzano in Belvedere': 'Lizzano in Belvedere', 'Corno alle Scale': 'Corno alle Scale', '129A': '129A', '129': '129' },
    },
  },
  {
    id: 'emilia-133-granaglione-monte-granaglione', code: '133', reer: 'CAIHBOE1330', n2000: false,
    name: 'From Granaglione up CAI path 133 past an old lime kiln to the beech woods',
    slug: 'alto-reno-terme-granaglione-sentiero-133',
    gloss: 'CAI path 133 in the upper Reno valley, from the village of Granaglione up woodland paths and tracks past an old lime kiln to the junction with path 103 on the slopes of Monte di Granaglione, and back the same way',
    pageName: '133 Granaglione – Percorso 103', loop: false,
    quote: 'REER CAIHBOE1330 · 133 · Granaglione - Percorso 103 · Difficoltà: E · Lunghezza: 2421 m · Dislivello salita/discesa: 405/42 m · Tempo andata 01:10, ritorno 00:55 · Gestore: CAI Porretta Terme',
    area: 'Granaglione – Monte di Granaglione (Alto Reno Terme, upper Reno valley)',
    km1: 2.4, distance: 4.8, elevation: 447, hours: '2.0833',
    comment: 'Commune: Alto Reno Terme. No park; no Natura 2000 site on the line. Register: REER CAIHBOE1330, grade E, kept by CAI Porretta Terme (updated 2 Feb 2026): 2,421 m one way, 405/42 m up and down, 1 h 10 out and 55 min back. Roads: 25 m at the start. Ground: path 1.3 km, tracks 0.95 km. The line is the register’s GPX, drawn from Granaglione; OSM relation 6336508 has the same two ends. EU-DEM: 790 m at Granaglione to 1,122 m at the 103 junction. OSM: drinking water at about 0.2 km, the 103A/133 fork at 0.5 km, ruins of a lime kiln at about 1.55 km, Verginina at 1.8 km. Shade 91% on OSM woods. No overlap with any ORMA walk. No photo: map picture.',
    startLabel: 'The village of Granaglione in the upper Reno valley, where CAI path 133 starts',
    start: 'Start in Granaglione, a hill village of the upper Reno valley above Porretta Terme, by the old inn, where CAI path 133 leaves the road.',
    sequence: 'Path 133 leaves Granaglione past a drinking-water point and the fork with path 103A, then climbs on tracks and woodland paths past the ruins of an old lime kiln and Verginina to the junction with path 103, at about 1,120 m on the slopes of Monte di Granaglione. Come back the same way.',
    switches: 'CAI 133 signs in Granaglione; the drinking-water point; the 103A/133 fork; the old lime kiln; Verginina; the 103 junction; back the same way.',
    routeNumbers: 'Start in Granaglione and follow the CAI 133 signs past the 103A fork and the ruins of the old lime kiln up to the junction with path 103, then come back the same way to the village.',
    shade: 91, heat: 'low', hz: ['WILD', 'A steep climb of about 400 m in under 2.5 km: go at your dog’s pace'], terrainType: 'Woodland path and track',
    shadeDesc: 'Mostly shaded in the woods.',
    terrainDesc: 'A short, steep woodland climb from a hill village above Porretta Terme past the ruins of a lime kiln to the wooded slopes of Monte di Granaglione.',
    waterDesc: 'A drinking-water point just above Granaglione; OSM maps none higher up.',
    tips: 'Start in Granaglione: 2.4 km and about 400 m up to the 103 junction, then the same way back, about 2 h by the register’s times.',
    desc: 'CAI path 133 from Granaglione past an old lime kiln up the woods of Monte di Granaglione: 4.8 km there and back with 447 m of climb, about 2 h.',
    it: {
      itName: 'Da Granaglione ai boschi del Monte di Granaglione, sentiero CAI 133',
      gloss: 'il sentiero CAI 133 dell’alta valle del Reno, dal paese di Granaglione su sentieri e carrarecce nel bosco oltre un’antica fornace da calce fino al bivio con il sentiero 103 sulle pendici del Monte di Granaglione, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 133 da Granaglione oltre un’antica fornace da calce nei boschi del Monte di Granaglione: 4,8 km andata e ritorno con 447 m di dislivello, circa 2 h.',
      tips: 'Parti da Granaglione: 2,4 km e circa 400 m di salita fino al bivio con il 103, poi ritorno per la stessa via, circa 2 h secondo i tempi del catasto.',
      terrainType: 'Sentiero nel bosco e carrareccia',
      shadeDesc: 'Per lo più all’ombra nel bosco.',
      terrainDesc: 'Una salita breve e ripida nel bosco da un paese di collina sopra Porretta Terme oltre i ruderi di una fornace da calce fino alle pendici boscose del Monte di Granaglione.',
      waterDesc: 'Un punto acqua appena sopra Granaglione; OSM non ne segna più in alto.',
      startLabel: 'Il paese di Granaglione in alta valle del Reno, dove parte il sentiero CAI 133',
      start: 'Parti da Granaglione, paese di collina dell’alta valle del Reno sopra Porretta Terme, presso l’antica locanda, dove il sentiero CAI 133 lascia la strada.',
      sequence: 'Il sentiero 133 lascia Granaglione oltre un punto acqua e il bivio con il sentiero 103A, poi sale su carrarecce e sentieri nel bosco oltre i ruderi di un’antica fornace da calce e Verginina fino al bivio con il sentiero 103, a circa 1.120 m sulle pendici del Monte di Granaglione. Torna per la stessa via.',
      switches: 'Cartelli CAI 133 a Granaglione; il punto acqua; il bivio 103A/133; l’antica fornace da calce; Verginina; il bivio con il 103; ritorno per la stessa via.',
      hz: ['WILD', 'Una salita ripida di circa 400 m in meno di 2,5 km: segui il ritmo del cane'],
      more: { 'Granaglione': 'Granaglione', 'Monte di Granaglione': 'Monte di Granaglione', 'Verginina': 'Verginina', 'Porretta Terme': 'Porretta Terme', 'Alto Reno Terme': 'Alto Reno Terme', 'Reno': 'Reno', '133': '133', '103': '103', '103A': '103A' },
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
  w.line = { guidefile: `apennines-emilia-6/${w.reer}.gpx`, km: w.distance, ascent: w.elevation, time: hm(w.hours) };
  w.itName = it.itName;
  w.it = { ...it, hazards: (it.hz || w.hz).map(h => HZ_IT[h] || h), dogNotes: w.n2000 ? LEAD_N2000_IT : LEAD_IT,
  };
  for (const k of ['itName', 'hz']) delete w.it[k];
  for (const k of ['hz', 'start', 'sequence', 'switches', 'n2000', 'keeper']) delete w[k];
}

module.exports = {
  batch: 'Apennines batch 13 (Corno alle Scale and the upper Reno valley, paths of the Regione Emilia-Romagna path register)',
  at: '2026-12-12T09:00:00.000Z',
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
    header: () => 'new-trail Apennines, Corno alle Scale batch 1',
  },
  countNote: 'with the first walks around the Corno alle Scale, five paths of the Emilia-Romagna path register: Pian d’Ivo and the Rifugio Segavecchia to the Sboccata dei Bagnadori, Pianaccio to the Bocca delle Tese, Vidiciatico to the Croce dei Colli, and Granaglione above Porretta Terme.',
  walks,
};

// Lake Garda batch 1 (owner, 2 December 2026: Garda hill walks that need some planning), from the
// 2 December 2026 screen of the Outdooractive tours around Lake Garda (notes: side-session-notes
// local_269a132e…/garda/README.md). West shore: the Comunità Montana Parco Alto Garda Bresciano's
// new Monte Bestone loop above Tremosine. East shore: the Comune di Malcesine’s loop to Faigo and
// San Michele, published on Outdooractive by the Regione del Veneto.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;
const img = file => ({ local: file, src: `garda-1/img/${file}` });

const PARK = {
  name: 'Parco Alto Garda Bresciano',
  publisher: 'Comunità Montana Parco Alto Garda Bresciano (Outdooractive)',
  operator: 'Comunità Montana Parco Alto Garda Bresciano',
  authority: 'Comunità Montana Parco Alto Garda Bresciano',
  tag: 'park authority',
  portal: 'the Comunità Montana Parco Alto Garda Bresciano, the public body that runs the Alto Garda Bresciano regional park, on Outdooractive',
};
const VENETO = {
  name: 'Regione del Veneto',
  publisher: 'Regione del Veneto (Outdooractive; text by the Comune di Malcesine – Visit Malcesine)',
  operator: 'Regione del Veneto',
  authority: 'Regione del Veneto',
  tag: 'regional government',
  portal: 'the Regione del Veneto on Outdooractive, with the Comune di Malcesine’s route text',
};
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const LOMB_GEO = { label: 'Regione Lombardia geoportal, protected-area and Natura 2000 services', url: 'https://www.cartografia.servizirl.it/arcgis2/rest/services/ambiente' };
const ALL_YEAR = (label, url) => ({ months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], source: { label, url, accessedAt: '2026-12-02' } });

const walks = [
  {
    id: 'tremosine-monte-bestone-panorami',
    oa: 811002368,
    source: PARK,
    name: 'Monte Bestone above Tremosine',
    slug: 'monte-bestone-tremosine-loop',
    gloss: 'a short ridge loop from Campi above Tremosine up the Bassa Via del Garda to the Bocchetta Rocca and the bell on top of Monte Bestone, with all of Lake Garda below, and down an old military path to the meadows of Fornaci',
    pageName: 'Bestone – Panorami sul Garda',
    loop: true,
    quote: 'Distanza 3,6 km · Durata 1:25 h · Salita 214 m · Discesa 228 m · Difficoltà T2 · “Il percorso è percorribile in tutte le stagioni”',
    area: 'Campi (Voltino) – Bocchetta Rocca – Monte Bestone – Fornaci, Tremosine sul Garda',
    km1: 3.6,
    distance: 3.6,
    elevation: 214,
    hours: '1.42',
    comment: 'Commune: Tremosine sul Garda (no dog rule of its own online: its regulations list on the Municipium site, the Halley atti generali and ordinances were checked 2 Dec 2026), so the national rule applies. Park: no visitor rule with a dog clause found; the park’s Regolamento faunistico (2019) art. 9 only bans dog training and hunting use in the Parco Naturale. Alto Garda Bresciano regional park on the whole line; no Natura 2000 site (Regione Lombardia geoportal, Rete Natura 2000 and AreeProtette services; national PCN Natura 2000 WMS). Roads: no tertiary or bigger road; about 1.2 km of quiet asphalt lanes (Via delle Balze, Via Gardarama and the communal road back from Fornaci), about a third of the walk. OSM marks about 1.2 km as T2 (mountain_hiking), and the park grades the walk T2: caution line. High point 910 m; the park recommends every month (“percorribile in tutte le stagioni”).',
    startLabel: 'Località Campi above Voltino, Tremosine sul Garda, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Località Campi above Voltino in Tremosine sul Garda, where the park says you can park near the start; you can also leave the car at Pertica near Vesio and walk up the communal road.',
      sequence: 'From Campi follow the signs for the Hotel Le Balze. Past the hotel, keep north to the end of the asphalt, where the signed path of the Bassa Via del Garda (110, BVG) starts on the left. Climb along the ridge to the Bocchetta Rocca saddle, then make the last climb to the top of Monte Bestone, with its bell and the view over the whole lake. From the bell the descent starts: the first stretch is steep, so go carefully. Soon after, turn left onto the old military path, which zigzags down more gently to the meadows of Fornaci. From Fornaci follow the white road south and then the communal road back to Campi.',
      switches: 'Signs for the Hotel Le Balze; at the end of the asphalt, left onto the 110 BVG path; along the ridge to the Bocchetta Rocca; up to the bell on Monte Bestone; steep descent, then left onto the old military path; down to the meadows of Fornaci; the white road south and the communal road back to Campi.',
    },
    routeNumbers: 'From Campi past the Hotel Le Balze to the end of the asphalt, then the signed Bassa Via del Garda path (110 BVG) along the ridge to the Bocchetta Rocca and Monte Bestone; down the old military path to Fornaci and back to Campi on the white road and the communal road.',
    shapeNote: 'A loop from Località Campi, as the park publishes it (3.6 km, 214 m up, 228 m down, 1:25 h, T2): up the ridge to Monte Bestone and down the old military path to Fornaci.',
    elevationText: 'Official: 3.6 km, 214 m up and 228 m down, 1:25 h, T2, between 696 m and 910 m (Comunità Montana Parco Alto Garda Bresciano, Outdooractive).',
    photo: {
      platform: 'mapillary',
      ...img('tremosine-bestone-panorami.jpg'),
      key: '307354710973745',
      creator: 'kalehmann',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '17 October 2019',
      distance: 27,
      credit: 'Lake Garda and Monte Baldo from the Monte Bestone ridge',
      alt: 'Pine branches frame a wide view down to the blue lake, with the hamlets and hotels of Tremosine on a wooded slope and the long grey ridge of Monte Baldo across the water under white clouds',
    },
    shade: 15,
    heat: 'high',
    hazards: [
      'About 1.2 km of mountain path (T2) on the ridge and the summit: stony and steep in places, sure footing needed',
      'The first stretch of the descent from the summit bell is steep and can be slippery after rain: keep your dog close and go slowly',
      'Little shade on the open ridge: in summer go early or late, and carry water for your dog',
      'About 1.2 km on quiet asphalt lanes at the start and the end: keep your dog close for cars',
    ],
    terrainType: 'Quiet lanes, a stony ridge path and an old military path',
    shadeDesc: 'Mostly open: low pines and scrub on the ridge, some trees on the military path down to Fornaci.',
    terrainDesc: 'A short loop on Monte Bestone, one of the classic viewpoints of Tremosine on its terrace high above Lake Garda. The signed Bassa Via del Garda, the path that crosses the Alto Garda Bresciano park from Salò to Limone, climbs a narrow ridge to the Bocchetta Rocca and the summit bell, with the lake and Monte Baldo opening below. An old military path zigzags down to the meadows of Fornaci.',
    waterDesc: 'No drinking water is mapped on the line (OSM). Hotels and restaurants at Campi and Voltino near the start. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog close on the steep summit descent and on the lanes at the start and the end, and carry a lead and a muzzle, as the national rule asks.',
    tips: 'Park at Campi above Voltino: 3.6 km with 214 m of climb, about 1 h 25 as the park gives. Good all year on a clear day; in summer go early, as the ridge has little shade.',
    desc: 'A short loop above Tremosine up a ridge of the Bassa Via del Garda to the bell on Monte Bestone, with one of the widest views over Lake Garda, and down an old military path. The park lists 3.6 km, 214 m up, 1 h 25.',
    sources: [
      'Comune di Tremosine sul Garda publishes no dog regulation online (checked its regulations list, the Halley atti generali and ordinances on 2 December 2026), so the Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in places open to the public and a muzzle carried',
      'Parco Alto Garda Bresciano: no visitor regulation with a dog clause published online; the Regolamento faunistico (Assemblea n. 11 of 1 July 2019) art. 9 only bans dog training and hunting use in the Parco Naturale',
      'Regione Lombardia geoportal (Rete Natura 2000 and AreeProtette services) and the national PCN Natura 2000 service: Parco Alto Garda Bresciano on the line, no Natura 2000 site',
    ],
    links: [NATIONAL_LINK, LOMB_GEO],
    season: ALL_YEAR('Comunità Montana Parco Alto Garda Bresciano, Bestone – Panorami sul Garda (Outdooractive, recommended months: all year; “percorribile in tutte le stagioni”)', OA(811002368)),
    line: { km: 3.6, ascent: 214, time: '1:25' },
    itName: 'Il Monte Bestone sopra Tremosine',
    it: {
      gloss: 'un breve anello in cresta da Campi sopra Tremosine lungo la Bassa Via del Garda fino alla Bocchetta Rocca e alla campana in cima al Monte Bestone, con tutto il Lago di Garda sotto di sé, e discesa per un vecchio sentiero militare fino ai prati di Fornaci',
      desc: 'Un breve anello sopra Tremosine lungo una cresta della Bassa Via del Garda fino alla campana del Monte Bestone, con uno dei panorami più ampi sul Lago di Garda, e discesa per un vecchio sentiero militare. Il parco indica 3,6 km, 214 m di salita, 1 h 25.',
      tips: 'Parcheggia a Campi sopra Voltino: 3,6 km con 214 m di dislivello, circa 1 h 25 come indica il parco. Bello tutto l’anno nelle giornate limpide; d’estate parti presto, perché la cresta ha poca ombra.',
      terrainType: 'Stradine tranquille, un sentiero sassoso in cresta e un vecchio sentiero militare',
      shadeDesc: 'Per lo più scoperto: pini bassi e arbusti in cresta, qualche albero sul sentiero militare che scende a Fornaci.',
      terrainDesc: 'Un breve anello sul Monte Bestone, uno dei belvedere classici di Tremosine sul suo altopiano sospeso sul Lago di Garda. La Bassa Via del Garda, il sentiero segnalato che attraversa il Parco Alto Garda Bresciano da Salò a Limone, sale lungo una cresta stretta fino alla Bocchetta Rocca e alla campana di vetta, con il lago e il Monte Baldo che si aprono sotto. Un vecchio sentiero militare scende a tornanti fino ai prati di Fornaci.',
      waterDesc: 'OSM non segna acqua potabile sul percorso. Alberghi e ristoranti a Campi e Voltino vicino alla partenza. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane vicino nella ripida discesa dalla vetta e sulle stradine all’inizio e alla fine, e porta guinzaglio e museruola, come chiede la regola nazionale.',
      startLabel: 'Località Campi sopra Voltino, Tremosine sul Garda, la partenza ufficiale',
      alt: 'Rami di pino incorniciano un’ampia vista sul lago azzurro, con le frazioni e gli alberghi di Tremosine su un pendio boscoso e la lunga cresta grigia del Monte Baldo oltre l’acqua sotto nuvole bianche',
      credit: 'Il Lago di Garda e il Monte Baldo dalla cresta del Monte Bestone',
      start: 'Parti da località Campi sopra Voltino a Tremosine sul Garda, dove il parco indica che si può parcheggiare vicino alla partenza; in alternativa si lascia l’auto a Pertica vicino a Vesio e si sale a piedi lungo la strada comunale.',
      sequence: 'Da Campi segui le indicazioni per l’Hotel Le Balze. Oltre l’albergo prosegui verso nord fino alla fine dell’asfalto, dove a sinistra inizia il sentiero segnalato della Bassa Via del Garda (110, BVG). Sali lungo la cresta fino alla sella della Bocchetta Rocca, poi affronta l’ultima salita fino alla cima del Monte Bestone, con la sua campana e la vista su tutto il lago. Dalla campana inizia la discesa: il primo tratto è ripido, quindi procedi con cautela. Poco dopo svolta a sinistra sul vecchio sentiero militare, che scende più dolcemente a tornanti fino ai prati di Fornaci. Da Fornaci segui la strada bianca verso sud e poi la strada comunale fino a Campi.',
      switches: 'Indicazioni per l’Hotel Le Balze; alla fine dell’asfalto, a sinistra sul sentiero 110 BVG; lungo la cresta fino alla Bocchetta Rocca; su fino alla campana del Monte Bestone; discesa ripida, poi a sinistra sul vecchio sentiero militare; giù fino ai prati di Fornaci; la strada bianca verso sud e la strada comunale fino a Campi.',
      hazards: [
        'Circa 1,2 km di sentiero di montagna (T2) in cresta e in vetta: sassoso e ripido in alcuni punti, serve passo sicuro',
        'Il primo tratto della discesa dalla campana di vetta è ripido e può essere scivoloso dopo la pioggia: tieni il cane vicino e scendi piano',
        'Poca ombra sulla cresta scoperta: d’estate parti presto o tardi e porta acqua per il cane',
        'Circa 1,2 km su stradine asfaltate tranquille all’inizio e alla fine: tieni il cane vicino per le auto',
      ],
    },
  },
  {
    id: 'malcesine-faigo-san-michele',
    oa: 53073019,
    source: VENETO,
    name: 'Faigo and San Michele above Malcesine',
    slug: 'faigo-san-michele-malcesine-loop',
    gloss: 'a hill loop from the lakeside centre of Malcesine up old mule tracks and path 4 through olive groves and woods to the meadows of Faigo and the chapel of San Michele on the slopes of Monte Baldo, and back down the Sentiero della Salute and the Val di Goa',
    pageName: 'A Faigo e a San Michele sul sentiero della Salute',
    loop: true,
    quote: 'Distanza 9,3 km · Durata 3:28 h · Salita 568 m · Discesa 571 m · Difficoltà Media',
    area: 'Malcesine – Via Navene Vecchia – Faigo – San Michele – Val di Goa, Monte Baldo',
    km1: 9.3,
    distance: 9.3,
    elevation: 568,
    hours: '3.47',
    comment: 'Commune: Malcesine. Dogs: Malcesine Regolamento di decoro urbano (DCC 16 of 28 April 2025) art. 25 c.2, dogs always on a lead outside areas set aside for them, muzzle if dangerous; €50 fine (c.11). Natura 2000: ZSC/ZPS IT3210039 Monte Baldo Ovest on the upper part of the loop (about 1.5 km, 6 of 35 samples; national PCN Natura 2000 WMS). Roads: about 240 m on the SR249 Via Gardesana (primary) at the start and end in Malcesine, under 300 m, plus crossings of the Via Panoramica; lanes (Via Navene Vecchia, Via Bassinel, Via Fubia, Via del Vaas and others) about 44%, under half. OSM marks about 270 m as T2 (mountain_hiking) above Via Fubia: caution line. The page text gives “9,5 km su 780 m di dislivello”; its figure box, used here, gives 9.3 km and 568 m, which the drawn line (9.12 km) matches. One time only (3:28 h). The loop passes near the middle station of the Malcesine – Monte Baldo cable car, which it does not need. High point 656 m; the Regione recommends every month.',
    startLabel: 'The tourist information office on Via Gardesana in Malcesine, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the tourist information office on Via Gardesana in the centre of Malcesine. The page lists car parks at Campogrande behind the information office, Piazza Statuto by the harbour (closed on Saturday mornings for the market), Paina north of the castle and the Ex Colonie Milano on Via Navene Vecchia just past the cable-car station.',
      sequence: 'From Malcesine take Via Navene Vecchia and, at the top of the climb, the road climbing on the right. Carry on along the mule track: keep left at the first fork and right at the second. Cross the Via Panoramica and keep climbing, following the signs for Monte Fubia – San Michele. After a steep climb the concrete ends and the path begins. At the fork keep right and climb on path 4 for Faigo and San Michele. At Faigo there is a large meadow and a level stretch of white road. Where it meets the road, climb left for five minutes on the concrete road of the Prai, then take the first road on the right, downhill, towards the middle station of the Malcesine – Monte Baldo cable car. Just before the station take the path on the left into the wood, signed for San Maggiore. At the chapel of San Michele stay on the upper path and go down through the wood on the Sentiero della Salute. Out of the wood, go on downhill to the left and turn right after the concrete descent. At the wayside shrine keep going down on Via del Vaas, the road on the left. Cross the Via Panoramica on a short mule track that cuts the bend, come out on the Via Panoramica again just above a hotel, take the shortcut on the right just after the hotel and the first descent on the left, which leads from the Val di Goa to Via Monti. In the Val di Goa a small stream may need crossing in a couple of places on rainy days. From Via Monti keep straight on downhill back to Malcesine.',
      switches: 'Via Navene Vecchia, then the road climbing on the right; the mule track, left at the first fork and right at the second; across the Via Panoramica, signs for Monte Fubia – San Michele; right at the fork onto path 4 for Faigo and San Michele; the meadow of Faigo; left for five minutes on the concrete road of the Prai, then the first road right towards the cable-car middle station; the path left into the wood for San Maggiore; at San Michele the upper path, down the Sentiero della Salute; left downhill out of the wood, right after the concrete descent; Via del Vaas from the shrine; across the Via Panoramica, the shortcut right after the hotel and the first descent left through the Val di Goa; Via Monti straight down to Malcesine.',
    },
    routeNumbers: 'From the information office in Malcesine up Via Navene Vecchia and the mule track, across the Via Panoramica and on path 4 (signs Monte Fubia – San Michele, then Faigo and San Michele) to Faigo; the road of the Prai, the path for San Maggiore to the chapel of San Michele; down the Sentiero della Salute, Via del Vaas and the Val di Goa to Via Monti and back into Malcesine.',
    shapeNote: 'A loop from the centre of Malcesine, as the Regione del Veneto publishes the Comune di Malcesine’s route (9.3 km, 568 m up, 571 m down, 3:28 h): up to Faigo by the mule track and path 4, back by San Michele, the Sentiero della Salute and the Val di Goa.',
    elevationText: 'Official: 9.3 km, 568 m up and 571 m down, 3:28 h, Media, between 85 m and 656 m (Regione del Veneto, Outdooractive; the page’s own text rounds the walk to 9.5 km and 780 m).',
    photo: {
      platform: 'commons',
      file: '2017-04-10 04-14 Gardasee 067 Malcesine, Monte Baldo (34208134942).jpg',
      ...img('malcesine-faigo-san-michele.jpg'),
      creator: 'Allie_Caulfield',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
      date: '11 April 2017',
      distance: 4,
      credit: 'Cherry trees in blossom in the meadows between Faigo and San Michele, on the walk',
      alt: 'Two cherry trees in full white blossom stand in a bright green sloping meadow, with more blossoming trees, a wooden fence and wooded hills behind under a pale sky',
    },
    shade: 50,
    heat: 'moderate',
    hazards: [
      'About 240 m on the Via Gardesana (SR249) in the centre of Malcesine at the start and the end, and crossings of the Via Panoramica: keep your dog on a short lead there',
      'Steep concrete and cobbled climbs above Malcesine, and about 270 m of mountain path (T2) above Via Fubia: sure footing needed',
      'In the Val di Goa a small stream may need crossing in a couple of places after rain',
      'Grazing animals are possible in the meadows of Faigo and the Prai: keep your dog close and give them room',
    ],
    terrainType: 'Village lanes, old mule tracks, woodland paths and meadow tracks',
    shadeDesc: 'About half in woods of oak and chestnut on the climb and on the Sentiero della Salute; the olive groves above the town and the meadows of Faigo are open.',
    terrainDesc: 'A loop up the lower slopes of Monte Baldo from Malcesine, the old lakeside town under its Scaliger castle. Old mule tracks paved in stone and a woodland path climb between olive groves to the open meadows of Faigo, with the lake below. The way back passes the small chapel of San Michele and runs down the Sentiero della Salute, a wooded path, and the quiet Val di Goa into town.',
    waterDesc: 'OSM maps drinking water at about km 8.1, near the end in Malcesine; bars and restaurants at the start and near the cable-car middle station at San Michele. Bring water and a bowl for your dog for the climb.',
    dogNotes: 'Keep your dog on a lead for the whole walk: Malcesine requires dogs on a lead everywhere outside dog areas, with a muzzle for dangerous dogs. No dogs in play areas. The upper part of the loop is in the Monte Baldo Natura 2000 site: stay on the path.',
    tips: 'Park in one of Malcesine’s car parks the page lists, or come by boat or bus: 9.3 km with 568 m of climb, about 3 h 30 as the page gives. Good all year; in summer start early, as the olive groves above the town are hot.',
    desc: 'A hill loop from the centre of Malcesine up old mule tracks and path 4 to the meadows of Faigo and the chapel of San Michele on Monte Baldo, and back down the Sentiero della Salute and the Val di Goa. 9.3 km, 568 m up, about 3 h 30.',
    sources: [
      'Comune di Malcesine, Regolamento comunale di decoro urbano (DCC n. 16 of 28 April 2025), art. 25 c.2: dogs must always be on a lead except in places set aside for them, and muzzled if dangerous; art. 25 c.8: no dogs in play areas; €50 fine (art. 25 c.11)',
      'Regione del Veneto, DGR 786/2016 Allegato A (Natura 2000 conservation measures, Alpine region), for ZSC/ZPS IT3210039 Monte Baldo Ovest: no dog ban; art. 99 restates the national lead rule; art. 278 asks walkers to stay on paths near black-grouse display grounds from 1 April to 30 May, 04:00–08:00',
      'National PCN Natura 2000 service (SP.SITIPROTETTI.SIC_ZSC_ZPS): IT3210039 Monte Baldo Ovest on the upper part of the loop',
    ],
    links: [
      { label: 'Comune di Malcesine, Regolamento di decoro urbano 2025 (PDF), art. 25', url: 'https://www.comunemalcesine.it/media/2843/regolamento-malcesine-decoro-urbano-dc-n-16-del-28042025.pdf' },
      { label: 'Regione del Veneto, DGR 786/2016 Allegato A, Natura 2000 conservation measures (PDF)', url: 'https://download.mase.gov.it/Natura2000/Materiale%20Designazione%20ZSC/Veneto/04_Misure%20di%20Conservazione/DGR%20786_27_05_2016-%20Allegato%20A%20MdC%20Alpina.pdf' },
    ],
    season: ALL_YEAR('Regione del Veneto / Comune di Malcesine, A Faigo e a San Michele sul sentiero della Salute (Outdooractive, recommended months: all year)', OA(53073019)),
    line: { km: 9.3, ascent: 568, time: '3:28' },
    itName: 'Faigo e San Michele sopra Malcesine',
    it: {
      gloss: 'un anello in collina dal centro di Malcesine sul lago, su per antiche mulattiere e il sentiero 4 tra ulivi e boschi fino ai prati di Faigo e alla chiesetta di San Michele sulle pendici del Monte Baldo, e ritorno per il sentiero della Salute e la Val di Goa',
      desc: 'Un anello in collina dal centro di Malcesine su per antiche mulattiere e il sentiero 4 fino ai prati di Faigo e alla chiesetta di San Michele sul Monte Baldo, e ritorno per il sentiero della Salute e la Val di Goa. 9,3 km, 568 m di salita, circa 3 h 30.',
      tips: 'Parcheggia in uno dei parcheggi di Malcesine indicati dalla scheda, oppure arriva in battello o in autobus: 9,3 km con 568 m di dislivello, circa 3 h 30 come indica la scheda. Bello tutto l’anno; d’estate parti presto, perché gli uliveti sopra il paese sono caldi.',
      terrainType: 'Vie del paese, antiche mulattiere, sentieri nel bosco e carrarecce tra i prati',
      shadeDesc: 'Per circa metà nei boschi di roverella e castagno in salita e sul sentiero della Salute; gli uliveti sopra il paese e i prati di Faigo sono scoperti.',
      terrainDesc: 'Un anello sulle pendici basse del Monte Baldo da Malcesine, l’antico borgo sul lago sotto il castello scaligero. Antiche mulattiere lastricate in pietra e un sentiero nel bosco salgono tra gli uliveti fino ai prati aperti di Faigo, con il lago sotto. Il ritorno passa dalla chiesetta di San Michele e scende lungo il sentiero della Salute, un sentiero nel bosco, e la tranquilla Val di Goa fino al paese.',
      waterDesc: 'OSM segna acqua potabile verso il km 8,1, vicino all’arrivo a Malcesine; bar e ristoranti alla partenza e vicino alla stazione intermedia della funivia a San Michele. Porta acqua e una ciotola per il cane per la salita.',
      dogNotes: 'Tieni il cane al guinzaglio per tutta la camminata: Malcesine chiede di condurre i cani sempre al guinzaglio fuori dalle aree a loro destinate, con la museruola se pericolosi. Niente cani nelle aree giochi. La parte alta dell’anello è nel sito Natura 2000 del Monte Baldo: resta sul sentiero.',
      startLabel: 'L’ufficio informazioni turistiche in via Gardesana a Malcesine, la partenza ufficiale',
      alt: 'Due ciliegi in piena fioritura bianca in un prato verde in pendenza, con altri alberi fioriti, una staccionata di legno e colline boscose sullo sfondo sotto un cielo chiaro',
      credit: 'Ciliegi in fiore nei prati tra Faigo e San Michele, lungo il percorso',
      start: 'Parti dall’ufficio informazioni turistiche in via Gardesana, nel centro di Malcesine. La scheda indica i parcheggi di Campogrande dietro l’ufficio informazioni, piazza Statuto vicino al porto (chiuso il sabato mattina per il mercato), Paina a nord del castello e l’ex Colonie Milano in via Navene Vecchia subito dopo la stazione della funivia.',
      sequence: 'Da Malcesine prendi via Navene Vecchia e, alla fine della salita, la strada che sale a destra. Prosegui sulla mulattiera: al primo bivio tieni la sinistra e al secondo la destra. Attraversa la via Panoramica e continua a salire seguendo le indicazioni per Monte Fubia – San Michele. Dopo una salita ripida finisce il cemento e inizia il sentiero. Al bivio tieni la destra e sali sul sentiero 4 per Faigo e San Michele. A Faigo trovi un grande prato e un tratto in piano su strada bianca. All’incrocio con la strada sali a sinistra per cinque minuti lungo la strada cementata dei Prai, poi prendi la prima strada a destra, in discesa, verso la stazione intermedia della funivia Malcesine – Monte Baldo. Poco prima della stazione prendi a sinistra il sentiero nel bosco indicato per San Maggiore. Alla chiesetta di San Michele resta sul sentiero più alto e scendi nel bosco lungo il sentiero della Salute. All’uscita dal bosco prosegui in discesa a sinistra e svolta a destra dopo la discesa cementata. Al capitello continua a scendere su via del Vaas, la strada sulla sinistra. Attraversa la via Panoramica su una breve mulattiera che taglia la curva, sbuca di nuovo sulla via Panoramica poco sopra un albergo, prendi subito dopo l’albergo il taglio a destra e la prima discesa a sinistra, che dalla Val di Goa porta in via Monti. Nella Val di Goa, nelle giornate piovose, un piccolo corso d’acqua va attraversato in un paio di punti. Da via Monti prosegui sempre dritto in discesa fino a Malcesine.',
      switches: 'Via Navene Vecchia, poi la strada che sale a destra; la mulattiera, a sinistra al primo bivio e a destra al secondo; attraverso la via Panoramica, indicazioni Monte Fubia – San Michele; a destra al bivio sul sentiero 4 per Faigo e San Michele; il prato di Faigo; a sinistra per cinque minuti sulla strada cementata dei Prai, poi la prima strada a destra verso la stazione intermedia della funivia; il sentiero a sinistra nel bosco per San Maggiore; a San Michele il sentiero più alto, giù per il sentiero della Salute; a sinistra in discesa fuori dal bosco, a destra dopo la discesa cementata; via del Vaas dal capitello; attraverso la via Panoramica, il taglio a destra dopo l’albergo e la prima discesa a sinistra per la Val di Goa; via Monti dritto fino a Malcesine.',
      hazards: [
        'Circa 240 m sulla via Gardesana (SR249) nel centro di Malcesine alla partenza e all’arrivo, e attraversamenti della via Panoramica: tieni il cane al guinzaglio corto',
        'Salite ripide su cemento e acciottolato sopra Malcesine e circa 270 m di sentiero di montagna (T2) sopra via Fubia: serve passo sicuro',
        'Nella Val di Goa, dopo la pioggia, un piccolo corso d’acqua va attraversato in un paio di punti',
        'Nei prati di Faigo e dei Prai possono esserci animali al pascolo: tieni il cane vicino e lascia loro spazio',
      ],
    },
  },
];

for (const w of walks) {
  w.page = OA(w.oa);
  w.source = {
    ...w.source,
    pageLabel: x => `${w.source.name}, “${x.pageName}” (Outdooractive tour ${x.oa}, with figures, directions and line)`,
    guideLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive, route description)`,
    linkLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive)`,
  };
}

module.exports = {
  batch: 'Lake Garda batch 1 (Monte Bestone, Faigo and San Michele)',
  at: '2026-12-02T12:00:00.000Z',
  source: { ...PARK, header: () => 'Lake Garda batch 1, board walk on Outdooractive' },
  countNote: 'with the first Lake Garda hill walks: Monte Bestone above Tremosine and Faigo above Malcesine.',
  walks,
};

'use strict';
// Provence batch 19, writer 1: GR and GR de Pays day stretches in the Alpes-de-Haute-Provence (Vauplane and Ubraye, the
// Chasteuil and Rougon side of the Verdon, the prealps of Digne, Thoard, Saint-Geniez and La Javie, Riez, the Luberon edge
// at Céreste), each walked out to a named destination and back the same way; figures measured by ORMA on the waymarked OSM
// line (21 Dec 2026). Shade is patched afterwards by script: shade 0 and a neutral shadeDesc here.

const FIRE = {
  '04': ['In summer the Alpes-de-Haute-Provence prefecture can close the massifs on high fire-risk days: check the map on risque-prevention-incendie.fr before you go',
         'D’estate la prefettura delle Alpes-de-Haute-Provence può chiudere i massicci nei giorni di forte rischio incendi: controlla la mappa su risque-prevention-incendie.fr prima di partire'],
};
// Shade is not measured yet for these stretches, so the HEAT line avoids the "shade is patchy" claim.
const HEAT = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const PATOU = ['Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
               'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare'];
const T2 = (km, what) => `About ${km} km of the walk, there and back, is mapped as a mountain path (T2)${what}: watch your footing and keep your dog close there`;
const T2_IT = (km, what) => `Circa ${km} km del percorso, tra andata e ritorno, sono segnati come sentiero di montagna (T2)${what}: fai attenzione a dove metti i piedi e lì tieni il cane vicino`;

const DIGNE_SRC = 'Réserve naturelle géologique de Haute-Provence protection perimeter: only taking or damaging fossils, minerals and concretions is banned (DREAL PACA scientific council opinion 2022-05); no rule on dogs';
const DIGNE_LINK = { label: 'DREAL PACA: opinion 2022-05 on the Réserve naturelle géologique de Haute-Provence (PDF)', url: 'https://www.paca.developpement-durable.gouv.fr/IMG/pdf/avis_2022-05_-_reserve_naurelle_-_avant-projet_extention_rnn_geologique_de_haute-provence_v4_signgc.pdf' };
const DIG = 'The walk is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence: don’t let your dog dig, and leave fossils and stones where they lie.';
const DIG_IT = 'Il percorso è nel perimetro di protezione della Réserve naturelle géologique de Haute-Provence: non lasciare scavare il cane e lascia fossili e pietre dove sono.';

const LUB_SRC = 'Réserve naturelle géologique du Luberon (décret 87-827) and its protection perimeter (interprefectoral order 978 of 16 April 1996): only extracting fossils and minerals is banned; no rule on dogs';
const LUB_LINK = { label: 'Interprefectoral order on the protection perimeter of the Réserve naturelle géologique du Luberon (PDF)', url: 'https://www.parcduluberon.fr/wp-content/uploads/2017/01/arrete_perimetre_protection.pdf' };
const LUB_DIG = 'Part of the walk is in the protection perimeter of the Réserve naturelle géologique du Luberon: don’t let your dog dig, and leave fossils where they lie.';
const LUB_DIG_IT = 'Una parte del percorso è nel perimetro di protezione della Réserve naturelle géologique du Luberon: non lasciare scavare il cane e lascia i fossili dove sono.';

const NO_WATER = 'No water point is given for this stretch. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo tratto non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';
const SHADE = 'Shade has not been measured yet for this stretch.';
const SHADE_IT = 'L’ombra non è ancora stata misurata per questo tratto.';

const OWNER = '(owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back)';
const NWN = 'network nwn: national GR network, waymarked by the FFRP';
const RWN = 'network rwn: regional GR de Pays route';
const GR_SRC = (id, pageName, net) => `OpenStreetMap relation ${id} «${pageName}» (${net === 'rwn' ? RWN : NWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`;
const OSM = id => `https://www.openstreetmap.org/relation/${id}`;
const NORULE = 'No dog rule found for the communes; no board lead rule.';
const NORULE1 = 'No dog rule found for the commune; no board lead rule.';

const GR4 = 'GR 4, Monjustin – Cipières';
const GR4L = 'GR 4, Les Roussons – Montjustin';
const THOARD = 'GR de Pays, Thoard – Digne-les-Bains';
const GENIEZ = 'GR de Pays, Saint-Geniez – Thoard';
const SISTERON = 'GR de Pays, Sisteron – Saint-Geniez';
const RIEZ = 'GR, Riez – Saint-Jurs';
const RIEZ_WEB = 'https://larouto.eu/etape-12-riez-saint-jurs';
const JAVIE = 'GR, La Javie – Le Vernet';
const JAVIE_WEB = 'https://larouto.eu/etape-17-la-javie-le-vernet';

module.exports = [
  // ───────────────────────────── 1. Route de Vauplane (Soleilhas) → Église Saint-Pons (GR 4)
  {
    id: 'provence-eglise-saint-pons-soleilhas',
    key: 'gr11866082-14',
    osmRelation: 11866082,
    name: 'Église Saint-Pons from the Route de Vauplane',
    slug: 'eglise-saint-pons-from-the-route-de-vauplane',
    itName: 'Église Saint-Pons dalla Route de Vauplane',
    gloss: 'a there-and-back on the GR 4 from the car park on the Route de Vauplane above Soleilhas, down paths and a track past Le Touyet to the church of Saint-Pons',
    pageName: GR4,
    page: OSM(11866082),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${GR4}» · FFRP (réseau GR) · OpenStreetMap relation 11866082`,
    area: 'Route de Vauplane – Plan des pistes – La Bernarde – Le Touyet – Église Saint-Pons (Soleilhas, Ubraye)',
    km1: 10.7,
    distance: 10.7,
    elevation: 408,
    hours: '3.75',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 11866082, a GR stage with no ref or name whose description «De la Méditerranée à l’Océan, Monjustin - Cipières» names the GR 4 (network nwn), cut from a car park on the Route de Vauplane, north of the village of Soleilhas, to the Église Saint-Pons beyond Le Touyet (5.35 km one way); no figures are published, so the 10.7 km, 408 m and 3:45 h are measured by ORMA, between 1,228 m and 1,614 m. The relation’s start town (Monjustin) is far from this piece. Communes: Soleilhas and Ubraye (Alpes-de-Haute-Provence). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; quiet lanes 24% (the Route de Vauplane, about 790 m at the start, and the D 310, mapped as a minor road, about 490 m at the end, each way). OSM: hiking (T1) 2.68 km and mountain_hiking (T2) 452 m one way, about 0.9 km both ways → caution line; 35 m of steps. Open high ground from about 1,230 m to 1,610 m, ski slopes at the start → patou line. ' + NORULE,
    startLabel: 'The car park on the Route de Vauplane, about 2.5 km north of the village of Soleilhas, where the GR 4 leaves',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the Route de Vauplane, north of the village of Soleilhas, where the GR 4 passes.',
      sequence: 'From the car park follow the red-and-white waymarks of the GR 4 along the Route de Vauplane, a quiet lane, for about 800 m to the Plan des pistes information point (0.8 km). There the GR leaves the lane on a path, which you follow for about 2 km. From about 2.75 km a stretch of rougher mountain path (about 450 m) leads past La Bernarde stream (3.2 km), then the path goes on for about 700 m. From about 3.9 km a track brings you to the Le Touyet information point (4.8 km, 1,259 m) and the Fontaine le Touyet haut. The D 310, a quiet minor road, takes you the last 500 m or so to the Église Saint-Pons, about 5.35 km from the start. Turn round at the Église Saint-Pons and walk back the same way; the climb comes on the way back.',
      switches: 'Route de Vauplane lane to Plan des pistes (0.8 km); path for about 2 km; mountain path past La Bernarde (3.2 km); path, then track to Le Touyet (4.8 km); D 310 to the Église Saint-Pons (5.35 km); back the same way.'
    },
    routeNumbers: 'From the car park on the Route de Vauplane, follow the red-and-white waymarks of the GR 4 along the lane to Plan des pistes, then down the paths past La Bernarde and the track to Le Touyet and the Église Saint-Pons; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 4 (De la Méditerranée à l’Océan): out to the Église Saint-Pons and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.7 km there and back, 408 m of climb, 3:45 h, between 1,228 m and 1,614 m. No figures are published for this stretch; the stored line is the GR 4 in OpenStreetMap (relation 11866082), walked out to the Église Saint-Pons and back.',
    photo: null,
    photoWanted: 'the GR 4 path on the open slopes below Vauplane, or the church of Saint-Pons near Le Touyet',
    shade: 10,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      T2('0.9', ', with a few steps'),
      PATOU[0]
    ],
    terrainType: 'Mountain paths and a track',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 10% of it",
    terrainDesc: 'From the Vauplane road above Soleilhas the GR 4 drops on paths across high open slopes, past La Bernarde stream, to a track and the hamlet of Le Touyet. The descent is moderately steep, with a short rougher stretch; the last few hundred metres are on a quiet minor road to the church.',
    waterDesc: 'OSM maps a drinking-water point, the Fontaine le Touyet haut, by the line at about 4.9 km; no source says it runs all year. Bring water and a bowl for your dog.',
    dogNotes: 'The first 800 m and the last 500 m are on quiet minor roads: keep your dog on a lead there. The way back climbs about 400 m, so save some energy for it.',
    tips: 'Start at the car park on the Route de Vauplane: 10.7 km with 408 m of climb, 3:45 h there and back as measured on the waymarked route. Best from late spring to autumn; the start is above 1,600 m.',
    desc: 'A there-and-back on the GR 4 from the Route de Vauplane above Soleilhas, down across open slopes to Le Touyet and the Église Saint-Pons: 10.7 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(11866082, GR4, 'nwn')],
    links: [{ label: `OpenStreetMap: ${GR4}`, url: OSM(11866082) }],
    line: { guidefile: 'provence-19/gr11866082-14.gpx', km: 10.71, ascent: 408, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR 4 dal parcheggio sulla Route de Vauplane sopra Soleilhas, in discesa su sentieri e una pista oltre Le Touyet fino alla chiesa di Saint-Pons',
      desc: 'Un andata e ritorno sul GR 4 dalla Route de Vauplane sopra Soleilhas, in discesa tra pendii aperti fino a Le Touyet e all’Église Saint-Pons: 10,7 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sulla Route de Vauplane: 10,7 km con 408 m di dislivello, 3:45 h andata e ritorno come misurato sul percorso segnato. Meglio da fine primavera all’autunno; la partenza è sopra i 1.600 m.',
      terrainType: 'Sentieri di montagna e una pista',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 10%",
      terrainDesc: 'Dalla strada di Vauplane sopra Soleilhas il GR 4 scende su sentieri tra alti pendii aperti, oltre il torrente La Bernarde, fino a una pista e alla frazione di Le Touyet. La discesa è moderatamente ripida, con un breve tratto più accidentato; le ultime centinaia di metri sono su una strada secondaria tranquilla fino alla chiesa.',
      waterDesc: 'OSM segna un punto d’acqua potabile, la Fontaine le Touyet haut, vicino al tracciato a circa 4,9 km; nessuna fonte dice se ha acqua tutto l’anno. Porta acqua e una ciotola per il cane.',
      dogNotes: 'I primi 800 m e gli ultimi 500 m sono su strade secondarie tranquille: lì tieni il cane al guinzaglio. Il ritorno sale di circa 400 m, quindi conserva un po’ di energie.',
      startLabel: 'Il parcheggio sulla Route de Vauplane, circa 2,5 km a nord del paese di Soleilhas, da dove parte il GR 4',
      start: 'Parti dal parcheggio sulla Route de Vauplane, a nord del paese di Soleilhas, dove passa il GR 4.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 4 lungo la Route de Vauplane, una stradina tranquilla, per circa 800 m fino al punto informazioni Plan des pistes (0,8 km). Lì il GR lascia la stradina per un sentiero, che segui per circa 2 km. Da circa 2,75 km un tratto di sentiero di montagna più accidentato (circa 450 m) passa vicino al torrente La Bernarde (3,2 km), poi il sentiero prosegue per circa 700 m. Da circa 3,9 km una pista ti porta al punto informazioni Le Touyet (4,8 km, 1.259 m) e alla Fontaine le Touyet haut. La D 310, una strada secondaria tranquilla, ti porta negli ultimi 500 m circa all’Église Saint-Pons, a circa 5,35 km dalla partenza. Torna indietro dall’Église Saint-Pons per la stessa strada; la salita arriva al ritorno.',
      switches: 'Stradina Route de Vauplane fino a Plan des pistes (0,8 km); sentiero per circa 2 km; sentiero di montagna vicino a La Bernarde (3,2 km); sentiero, poi pista fino a Le Touyet (4,8 km); D 310 fino all’Église Saint-Pons (5,35 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        T2_IT('0,9', ', con alcuni gradini'),
        PATOU[1]
      ]
    }
  },

  // ───────────────────────────── 2. Chasteuil → Notre-Dame de la Roche, Rougon (GR 4)
  {
    id: 'provence-notre-dame-de-la-roche-chasteuil',
    key: 'gr11866082-24',
    osmRelation: 11866082,
    name: 'Notre-Dame de la Roche from Chasteuil',
    slug: 'notre-dame-de-la-roche-from-chasteuil',
    itName: 'Notre-Dame de la Roche da Chasteuil',
    gloss: 'a there-and-back on the GR 4 from the hamlet of Chasteuil, along a long track over the Plateau de Suech, to the church of Notre-Dame de la Roche in Rougon',
    pageName: GR4,
    page: OSM(11866082),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${GR4}» · FFRP (réseau GR) · OpenStreetMap relation 11866082`,
    area: 'Chasteuil – Caron – Plateau de Suech – Carrefour de la Barre de Catalan – Notre-Dame de la Roche (Castellane, Rougon)',
    km1: 14.4,
    distance: 14.4,
    elevation: 619,
    hours: '5.25',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 11866082, a GR stage with no ref or name whose description «De la Méditerranée à l’Océan, Monjustin - Cipières» names the GR 4 (network nwn), cut from the hamlet of Chasteuil to the Église Notre-Dame de la Roche in the village of Rougon (7.2 km one way); no figures are published, so the 14.4 km, 619 m and 5:15 h are measured by ORMA, between 896 m and 1,245 m. Communes: Castellane and Rougon (Alpes-de-Haute-Provence), in the Parc naturel régional du Verdon (named as a place only); not on the Sentier Blanc-Martel. Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; no quiet lanes (track 6.85 km, then path and the Chemin de Suech track into Rougon). OSM: no mountain_hiking (T2). ' + NORULE,
    startLabel: 'The hamlet of Chasteuil (Castellane), where the GR 4 leaves',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the hamlet of Chasteuil, by the guest houses where the GR 4 leaves.',
      sequence: 'From Chasteuil follow the red-and-white waymarks of the GR 4 along an unpaved track, which you stay on for almost 7 km. It climbs to the Caron information point (3.8 km, 1,246 m), crosses the Plateau de Suech (information point at 5.2 km, 1,212 m) and passes the Carrefour de la Barre de Catalan (5.3 km). At about 6.85 km the GR takes a short path, then the Chemin de Suech, a track, down into the village of Rougon and its church of Notre-Dame de la Roche, about 7.2 km from the start. Turn round at Notre-Dame de la Roche and walk back the same way.',
      switches: 'Long track from Chasteuil up to Caron (3.8 km); across the Plateau de Suech (5.2 km) past the Carrefour de la Barre de Catalan (5.3 km); short path and Chemin de Suech into Rougon to Notre-Dame de la Roche (7.2 km); back the same way.'
    },
    routeNumbers: 'From the hamlet of Chasteuil, follow the red-and-white waymarks of the GR 4 up the long track past Caron, across the Plateau de Suech and down the Chemin de Suech to Notre-Dame de la Roche in Rougon; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 4 (De la Méditerranée à l’Océan): out to Notre-Dame de la Roche in Rougon and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 14.4 km there and back, 619 m of climb, 5:15 h, between 896 m and 1,245 m. No figures are published for this stretch; the stored line is the GR 4 in OpenStreetMap (relation 11866082), walked out to Notre-Dame de la Roche in Rougon and back.',
    photo: null,
    photoWanted: 'the GR 4 track on the Plateau de Suech, or the village of Rougon with its church',
    shade: 29,
    heat: 'moderate',
    hazards: [FIRE['04'][0]],
    terrainType: 'Long track over a plateau',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 30% of it",
    terrainDesc: 'A long, steady track climbs from the hamlet of Chasteuil above the Verdon to the Plateau de Suech, then drops on a short path and track into the village of Rougon. The climbs are gentle to moderately steep, and there is no road on the way.',
    waterDesc: NO_WATER,
    dogNotes: 'Track and path all the way with no road, but it is a long day: 14.4 km with about 620 m of climb. Take breaks and carry enough water for your dog. ' + DIG,
    tips: 'Start in the hamlet of Chasteuil: 14.4 km with 619 m of climb, 5:15 h there and back as measured on the waymarked route. A long walk: start early, and avoid hot summer afternoons.',
    desc: 'A there-and-back on the GR 4 from Chasteuil along a long track over the Plateau de Suech to Notre-Dame de la Roche in Rougon: 14.4 km, 5:15 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(11866082, GR4, 'nwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${GR4}`, url: OSM(11866082) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr11866082-24.gpx', km: 14.41, ascent: 619, time: '5:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR 4 dalla frazione di Chasteuil, lungo una lunga pista sul Plateau de Suech, fino alla chiesa di Notre-Dame de la Roche a Rougon',
      desc: 'Un andata e ritorno sul GR 4 da Chasteuil lungo una lunga pista sul Plateau de Suech fino a Notre-Dame de la Roche a Rougon: 14,4 km, 5:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di Chasteuil: 14,4 km con 619 m di dislivello, 5:15 h andata e ritorno come misurato sul percorso segnato. Un percorso lungo: parti presto ed evita i pomeriggi caldi d’estate.',
      terrainType: 'Lunga pista su un altopiano',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 30%",
      terrainDesc: 'Una lunga pista regolare sale dalla frazione di Chasteuil, sopra il Verdon, fino al Plateau de Suech, poi scende con un breve sentiero e una pista nel paese di Rougon. Le salite vanno da dolci a moderatamente ripide e lungo il percorso non ci sono strade.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Pista e sentiero per tutto il percorso, senza strade, ma è una giornata lunga: 14,4 km con circa 620 m di dislivello. Fai delle pause e porta abbastanza acqua per il cane. ' + DIG_IT,
      startLabel: 'La frazione di Chasteuil (Castellane), da dove parte il GR 4',
      start: 'Parti dalla frazione di Chasteuil, vicino alle case per ospiti da cui parte il GR 4.',
      sequence: 'Da Chasteuil segui i segnavia bianco-rossi del GR 4 lungo una pista sterrata, su cui resti per quasi 7 km. Sale fino al punto informazioni Caron (3,8 km, 1.246 m), attraversa il Plateau de Suech (punto informazioni a 5,2 km, 1.212 m) e passa il Carrefour de la Barre de Catalan (5,3 km). A circa 6,85 km il GR prende un breve sentiero, poi il Chemin de Suech, una pista, che scende nel paese di Rougon fino alla chiesa di Notre-Dame de la Roche, a circa 7,2 km dalla partenza. Torna indietro da Notre-Dame de la Roche per la stessa strada.',
      switches: 'Lunga pista da Chasteuil fino a Caron (3,8 km); attraverso il Plateau de Suech (5,2 km) oltre il Carrefour de la Barre de Catalan (5,3 km); breve sentiero e Chemin de Suech fino a Notre-Dame de la Roche a Rougon (7,2 km); ritorno per la stessa strada.',
      hazards: [FIRE['04'][1]]
    }
  },

  // ───────────────────────────── 3. Villars-Brandis → Source de Chasteuil (GR 4)
  {
    id: 'provence-source-de-chasteuil-villars-brandis',
    key: 'gr11866082-28',
    osmRelation: 11866082,
    name: 'Source de Chasteuil from Villars-Brandis',
    slug: 'source-de-chasteuil-from-villars-brandis',
    itName: 'Source de Chasteuil da Villars-Brandis',
    gloss: 'a there-and-back on the GR 4 from the hamlet of Villars-Brandis, along tracks and a long hillside path past the Ravin de Brandis and Colle Basse, to the Source de Chasteuil',
    pageName: GR4,
    page: OSM(11866082),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${GR4}» · FFRP (réseau GR) · OpenStreetMap relation 11866082`,
    area: 'Villars-Brandis – Ravin de Brandis – Chapelle St Jean – Carrefour de Colle Basse – Source de Chasteuil (Castellane)',
    km1: 10.3,
    distance: 10.3,
    elevation: 471,
    hours: '3.75',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 11866082, a GR stage with no ref or name whose description «De la Méditerranée à l’Océan, Monjustin - Cipières» names the GR 4 (network nwn), cut from the hamlet of Villars-Brandis to the Source de Chasteuil, a spring by L’abreuvoir à Mulet (5.16 km one way); no figures are published, so the 10.3 km, 471 m and 3:45 h are measured by ORMA, between 863 m and 978 m (the line rises and falls along the hillside, hence the climb). Commune: Castellane (Alpes-de-Haute-Provence), in the Parc naturel régional du Verdon (named as a place only). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes 5% (the Route de Villars Brandis, about 240 m each way at the start). OSM: hiking (T1) 3.07 km one way, no mountain_hiking (T2). ' + NORULE1,
    startLabel: 'The hamlet of Villars-Brandis (Castellane), on the Route de Villars Brandis where the GR 4 passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Route de Villars Brandis by the hamlet of Villars-Brandis, where the GR 4 passes.',
      sequence: 'Follow the red-and-white waymarks of the GR 4 along the Route de Villars Brandis, a quiet lane, for about 240 m, then onto unpaved tracks. The tracks cross near the Ravin de l’Abreuvage (about 1 km) and lead to the Ravin de Brandis information point (2 km, 940 m). There the GR becomes a hillside path, which you follow for about 3 km: past the Chapelle St Jean information point (2.7 km) to the Carrefour de Colle Basse (4.9 km, 870 m). A short track brings you to L’abreuvoir à Mulet and the Source de Chasteuil, about 5.2 km from the start. Turn round at the Source de Chasteuil and walk back the same way.',
      switches: 'Route de Villars Brandis lane (240 m); tracks past the Ravin de l’Abreuvage (1 km) to the Ravin de Brandis (2 km); hillside path past Chapelle St Jean (2.7 km) to the Carrefour de Colle Basse (4.9 km); short track to the Source de Chasteuil (5.2 km); back the same way.'
    },
    routeNumbers: 'From Villars-Brandis, follow the red-and-white waymarks of the GR 4 along the tracks to the Ravin de Brandis, then along the hillside path past Chapelle St Jean and Colle Basse to the Source de Chasteuil; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 4 (De la Méditerranée à l’Océan): out to the Source de Chasteuil and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.3 km there and back, 471 m of climb, 3:45 h, between 863 m and 978 m. No figures are published for this stretch; the stored line is the GR 4 in OpenStreetMap (relation 11866082), walked out to the Source de Chasteuil and back.',
    photo: null,
    photoWanted: 'the GR 4 hillside path between the Ravin de Brandis and Colle Basse, or the spring and old trough at the Source de Chasteuil',
    shade: 11,
    heat: 'high',
    hazards: [FIRE['04'][0], HEAT[0]],
    terrainType: 'Tracks and a hillside path',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 10% of it",
    terrainDesc: 'Unpaved tracks lead from the hamlet of Villars-Brandis to the Ravin de Brandis, then a long path runs along the hillside, rising and falling, past Chapelle St Jean and Colle Basse to the spring of Chasteuil. The ups and downs are gentle to moderately steep.',
    waterDesc: 'The walk turns round at the Source de Chasteuil, a spring with an old mule trough (L’abreuvoir à Mulet), but no source says it always runs. Bring water and a bowl for your dog.',
    dogNotes: 'Only the first 240 m is on a quiet lane; after that it is track and path. ' + DIG,
    tips: 'Start at the hamlet of Villars-Brandis: 10.3 km with 471 m of climb, 3:45 h there and back as measured on the waymarked route. Spring and autumn are the best times.',
    desc: 'A there-and-back on the GR 4 from Villars-Brandis along tracks and a hillside path past Colle Basse to the Source de Chasteuil: 10.3 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(11866082, GR4, 'nwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${GR4}`, url: OSM(11866082) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr11866082-28.gpx', km: 10.32, ascent: 471, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR 4 dalla frazione di Villars-Brandis, lungo piste e un lungo sentiero a mezza costa oltre il Ravin de Brandis e Colle Basse, fino alla Source de Chasteuil',
      desc: 'Un andata e ritorno sul GR 4 da Villars-Brandis lungo piste e un sentiero a mezza costa oltre Colle Basse fino alla Source de Chasteuil: 10,3 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di Villars-Brandis: 10,3 km con 471 m di dislivello, 3:45 h andata e ritorno come misurato sul percorso segnato. Primavera e autunno sono i periodi migliori.',
      terrainType: 'Piste e un sentiero a mezza costa',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 10%",
      terrainDesc: 'Piste sterrate portano dalla frazione di Villars-Brandis al Ravin de Brandis, poi un lungo sentiero corre a mezza costa, salendo e scendendo, oltre Chapelle St Jean e Colle Basse fino alla sorgente di Chasteuil. I saliscendi vanno da dolci a moderatamente ripidi.',
      waterDesc: 'Il percorso torna indietro alla Source de Chasteuil, una sorgente con un vecchio abbeveratoio per muli (L’abreuvoir à Mulet), ma nessuna fonte dice che abbia sempre acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Solo i primi 240 m sono su una stradina tranquilla; poi è tutto pista e sentiero. ' + DIG_IT,
      startLabel: 'La frazione di Villars-Brandis (Castellane), sulla Route de Villars Brandis dove passa il GR 4',
      start: 'Parti dalla Route de Villars Brandis vicino alla frazione di Villars-Brandis, dove passa il GR 4.',
      sequence: 'Segui i segnavia bianco-rossi del GR 4 lungo la Route de Villars Brandis, una stradina tranquilla, per circa 240 m, poi su piste sterrate. Le piste passano vicino al Ravin de l’Abreuvage (circa 1 km) e portano al punto informazioni Ravin de Brandis (2 km, 940 m). Lì il GR diventa un sentiero a mezza costa, che segui per circa 3 km: oltre il punto informazioni Chapelle St Jean (2,7 km) fino al Carrefour de Colle Basse (4,9 km, 870 m). Una breve pista ti porta a L’abreuvoir à Mulet e alla Source de Chasteuil, a circa 5,2 km dalla partenza. Torna indietro dalla Source de Chasteuil per la stessa strada.',
      switches: 'Stradina Route de Villars Brandis (240 m); piste oltre il Ravin de l’Abreuvage (1 km) fino al Ravin de Brandis (2 km); sentiero a mezza costa oltre Chapelle St Jean (2,7 km) fino al Carrefour de Colle Basse (4,9 km); breve pista fino alla Source de Chasteuil (5,2 km); ritorno per la stessa strada.',
      hazards: [FIRE['04'][1], HEAT[1]]
    }
  },

  // ───────────────────────────── 4. car park north of Digne-les-Bains → La Gomberge (GR de Pays Thoard – Digne)
  {
    id: 'provence-la-gomberge-digne',
    key: 'gr12075728-0',
    osmRelation: 12075728,
    name: 'La Gomberge from the car park north of Digne-les-Bains',
    slug: 'la-gomberge-from-the-car-park-north-of-digne-les-bains',
    itName: 'La Gomberge dal parcheggio a nord di Digne-les-Bains',
    gloss: 'a there-and-back on the GR de Pays from Thoard to Digne-les-Bains, from a car park north of Digne up paths and a track past the Baisse des Chatières and the Martignon to the summit of La Gomberge',
    pageName: THOARD,
    page: OSM(12075728),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${THOARD}» · FFRP (GR de Pays) · OpenStreetMap relation 12075728`,
    area: 'Car park north of Digne – Chemin de Blanchard – Baisse des Chatières – Martignon – La Gomberge (Digne-les-Bains)',
    km1: 9.3,
    distance: 9.3,
    elevation: 630,
    hours: '4.5',
    comment: 'GR de Pays stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 12075728, a regional route with no ref or name from Thoard to Digne-les-Bains (network rwn; no waymark colour in OSM; its paths are named Grande Traversée des Préalpes), cut from a car park at 866 m north of Digne-les-Bains up to the summit of La Gomberge (4.63 km one way); no figures are published, so the 9.3 km, 630 m and 4:30 h are measured by ORMA, between 866 m and 1,404 m (the summit is marked 1,490 m in OSM; the terrain model reads lower). Commune: Digne-les-Bains (Alpes-de-Haute-Provence). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes about 1%. OSM: no sac_scale tags, no mountain_hiking (T2). ' + NORULE1,
    startLabel: 'A car park north of Digne-les-Bains where the GR de Pays to Thoard leaves (44.1024, 6.2218)',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park north of Digne-les-Bains where the GR de Pays to Thoard leaves (44.1024, 6.2218).',
      sequence: 'From the car park follow the waymarks of the GR de Pays on the path named Grande Traversée des Préalpes, past the Chemin de Blanchard information point (0.4 km), and on along a second path. At about 1.1 km join an unpaved track past the Pied du relais information point (1.2 km) for about 1 km, to the Baisse des Chatières, a saddle (2.2 km, 1,137 m). From the saddle a path climbs for the last 2.4 km: past the Martignon summit (3.5 km, 1,430 m) and the Le Martignon information point (4 km) to the top of La Gomberge, about 4.6 km from the start. Turn round at La Gomberge and walk back the same way.',
      switches: 'Path past the Chemin de Blanchard (0.4 km); track past the Pied du relais (1.2 km) to the Baisse des Chatières (2.2 km); path up past the Martignon (3.5 km) and Le Martignon (4 km) to La Gomberge (4.6 km); back the same way.'
    },
    routeNumbers: 'From the car park north of Digne-les-Bains, follow the waymarks of the GR de Pays to Thoard up the path and track to the Baisse des Chatières, then up the path past the Martignon to La Gomberge; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays from Thoard to Digne-les-Bains: up to the summit of La Gomberge and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.3 km there and back, 630 m of climb, 4:30 h, between 866 m and 1,404 m. No figures are published for this stretch; the stored line is the GR de Pays from Thoard to Digne-les-Bains in OpenStreetMap (relation 12075728), walked out to La Gomberge and back.',
    photo: null,
    photoWanted: 'the path on the ridge between the Martignon and La Gomberge, with the view over Digne-les-Bains',
    shade: 41,
    heat: 'moderate',
    hazards: [FIRE['04'][0]],
    terrainType: 'Hill paths and a track',
    shadeDesc: "Partly shaded: about 40% of the way runs through woodland, the rest is open",
    terrainDesc: 'Paths and a track climb from the edge of Digne-les-Bains to the saddle of the Baisse des Chatières, then a path follows the ridge over the Martignon to the summit of La Gomberge. The climb is moderately steep, about 630 m in 4.6 km.',
    waterDesc: NO_WATER,
    dogNotes: 'No road on the way: path and track from the car park to the top. A steady climb for fit dogs: take breaks and carry water. ' + DIG,
    tips: 'Start at the car park north of Digne-les-Bains: 9.3 km with 630 m of climb, 4:30 h there and back as measured on the waymarked route. Best in spring and autumn.',
    desc: 'A there-and-back on the GR de Pays from a car park north of Digne-les-Bains, up past the Baisse des Chatières and the Martignon to the summit of La Gomberge: 9.3 km, 4:30 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(12075728, THOARD, 'rwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${THOARD}`, url: OSM(12075728) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr12075728-0.gpx', km: 9.25, ascent: 630, time: '4:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR de Pays da Thoard a Digne-les-Bains, da un parcheggio a nord di Digne su sentieri e una pista oltre la Baisse des Chatières e il Martignon fino alla cima di La Gomberge',
      desc: 'Un andata e ritorno sul GR de Pays da un parcheggio a nord di Digne-les-Bains, in salita oltre la Baisse des Chatières e il Martignon fino alla cima di La Gomberge: 9,3 km, 4:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio a nord di Digne-les-Bains: 9,3 km con 630 m di dislivello, 4:30 h andata e ritorno come misurato sul percorso segnato. Meglio in primavera e in autunno.',
      terrainType: 'Sentieri di collina e una pista',
      shadeDesc: "In parte all’ombra: circa il 40% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Sentieri e una pista salgono dal margine di Digne-les-Bains alla sella della Baisse des Chatières, poi un sentiero segue il crinale oltre il Martignon fino alla cima di La Gomberge. La salita è moderatamente ripida, circa 630 m in 4,6 km.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Nessuna strada lungo il percorso: sentiero e pista dal parcheggio fino in cima. Una salita costante per cani allenati: fai delle pause e porta acqua. ' + DIG_IT,
      startLabel: 'Un parcheggio a nord di Digne-les-Bains, da dove parte il GR de Pays per Thoard (44.1024, 6.2218)',
      start: 'Parti dal parcheggio a nord di Digne-les-Bains da cui parte il GR de Pays per Thoard (44.1024, 6.2218).',
      sequence: 'Dal parcheggio segui i segnavia del GR de Pays sul sentiero chiamato Grande Traversée des Préalpes, oltre il punto informazioni Chemin de Blanchard (0,4 km), e avanti su un secondo sentiero. A circa 1,1 km prendi una pista sterrata oltre il punto informazioni Pied du relais (1,2 km) per circa 1 km, fino alla Baisse des Chatières, una sella (2,2 km, 1.137 m). Dalla sella un sentiero sale per gli ultimi 2,4 km: oltre la cima del Martignon (3,5 km, 1.430 m) e il punto informazioni Le Martignon (4 km) fino in cima a La Gomberge, a circa 4,6 km dalla partenza. Torna indietro da La Gomberge per la stessa strada.',
      switches: 'Sentiero oltre il Chemin de Blanchard (0,4 km); pista oltre il Pied du relais (1,2 km) fino alla Baisse des Chatières (2,2 km); sentiero in salita oltre il Martignon (3,5 km) e Le Martignon (4 km) fino a La Gomberge (4,6 km); ritorno per la stessa strada.',
      hazards: [FIRE['04'][1]]
    }
  },

  // ───────────────────────────── 5. Thoard → Col de la Croix (GR de Pays Thoard – Digne)
  {
    id: 'provence-col-de-la-croix-thoard',
    key: 'gr12075728-2',
    osmRelation: 12075728,
    name: 'Col de la Croix from Thoard',
    slug: 'col-de-la-croix-from-thoard',
    itName: 'Col de la Croix da Thoard',
    gloss: 'a there-and-back on the GR de Pays from the village of Thoard, along quiet lanes past Le Pré du Riou, then up a track and a path past the Stèle des Résistants to the Col de la Croix',
    pageName: THOARD,
    page: OSM(12075728),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${THOARD}» · FFRP (GR de Pays) · OpenStreetMap relation 12075728`,
    area: 'Thoard – Le Pré du Riou – Stèle des Résistants – Sentier du gypse – Col de la Croix (Thoard, Hautes-Duyes)',
    km1: 8.2,
    distance: 8.2,
    elevation: 489,
    hours: '3.75',
    comment: 'GR de Pays stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 12075728, a regional route with no ref or name from Thoard to Digne-les-Bains (network rwn; no waymark colour in OSM; its track and path are named Grande Traversée des Préalpes), cut from the village of Thoard to the Col de la Croix (4.11 km one way); no figures are published, so the 8.2 km, 489 m and 3:45 h are measured by ORMA, between 786 m and 1,275 m. Communes: Thoard and Hautes-Duyes (Alpes-de-Haute-Provence). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes 36% (the Rue des Prés du Riou and the Chemin du Siron, about 1.5 km each way at the start), under half; then track 1.6 km and path 1.05 km. OSM: no mountain_hiking (T2). ' + NORULE,
    startLabel: 'The Place du Village car park in Thoard, by the village centre',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Place du Village car park in Thoard, by the village centre and the town hall.',
      sequence: 'From the village centre follow the waymarks of the GR de Pays along the Rue des Prés du Riou, a quiet lane, past the Pré du Riou information point (0.65 km) and the hamlet of Le Pré du Riou. At about 0.6 km carry on along the Chemin du Siron, another quiet lane, for about 850 m to a parking information point (1.5 km). There the GR leaves the lane on a track named Grande Traversée des Préalpes: it passes the Bataille du Castellard information point and the Stèle des Résistants, a memorial (2.1 km), the chemin de Ste Madeleine (2.5 km) and the Sentier du gypse (2.6 km). From about 3.1 km a path climbs the last kilometre to the Col de la Croix (1,281 m), about 4.1 km from the start. Turn round at the Col de la Croix and walk back the same way.',
      switches: 'Rue des Prés du Riou lane past Le Pré du Riou (0.7 km); Chemin du Siron lane to the parking point (1.5 km); track past the Stèle des Résistants (2.1 km) and the Sentier du gypse (2.6 km); path up to the Col de la Croix (4.1 km); back the same way.'
    },
    routeNumbers: 'From the village of Thoard, follow the waymarks of the GR de Pays along the Rue des Prés du Riou and the Chemin du Siron, then up the track past the Stèle des Résistants and the path to the Col de la Croix; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays from Thoard to Digne-les-Bains: up to the Col de la Croix and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 8.2 km there and back, 489 m of climb, 3:45 h, between 786 m and 1,275 m. No figures are published for this stretch; the stored line is the GR de Pays from Thoard to Digne-les-Bains in OpenStreetMap (relation 12075728), walked out to the Col de la Croix and back.',
    photo: null,
    photoWanted: 'the track above Thoard near the Stèle des Résistants, or the path at the Col de la Croix',
    shade: 29,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      'The first 1.5 km out of Thoard, and the same on the way back, is on quiet tarmac lanes: keep your dog on a lead there and watch for cars'
    ],
    terrainType: 'Lanes, a track and a hill path',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 30% of it",
    terrainDesc: 'Quiet lanes lead out of the village of Thoard past Le Pré du Riou, then a track and a path climb the hillside past a Resistance memorial to the Col de la Croix. The climb is moderately steep, with the steepest part on the last path.',
    waterDesc: NO_WATER,
    dogNotes: 'The first 1.5 km is on quiet lanes out of the village: keep your dog on a lead until the track begins. ' + DIG,
    tips: 'Start at the Place du Village car park in Thoard: 8.2 km with 489 m of climb, 3:45 h there and back as measured on the waymarked route. Spring and autumn are the best times.',
    desc: 'A there-and-back on the GR de Pays from Thoard, along quiet lanes and up a track and path past the Stèle des Résistants to the Col de la Croix: 8.2 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(12075728, THOARD, 'rwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${THOARD}`, url: OSM(12075728) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr12075728-2.gpx', km: 8.22, ascent: 489, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR de Pays dal paese di Thoard, lungo stradine tranquille oltre Le Pré du Riou, poi su una pista e un sentiero oltre la Stèle des Résistants fino al Col de la Croix',
      desc: 'Un andata e ritorno sul GR de Pays da Thoard, lungo stradine tranquille e poi su una pista e un sentiero oltre la Stèle des Résistants fino al Col de la Croix: 8,2 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio della Place du Village a Thoard: 8,2 km con 489 m di dislivello, 3:45 h andata e ritorno come misurato sul percorso segnato. Primavera e autunno sono i periodi migliori.',
      terrainType: 'Stradine, una pista e un sentiero di collina',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 30%",
      terrainDesc: 'Stradine tranquille escono dal paese di Thoard oltre Le Pré du Riou, poi una pista e un sentiero salgono sul pendio oltre un monumento alla Resistenza fino al Col de la Croix. La salita è moderatamente ripida, più ripida sull’ultimo sentiero.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il primo chilometro e mezzo è su stradine tranquille fuori dal paese: tieni il cane al guinzaglio finché non inizia la pista. ' + DIG_IT,
      startLabel: 'Il parcheggio della Place du Village a Thoard, vicino al centro del paese',
      start: 'Parti dal parcheggio della Place du Village a Thoard, vicino al centro del paese e al municipio.',
      sequence: 'Dal centro del paese segui i segnavia del GR de Pays lungo la Rue des Prés du Riou, una stradina tranquilla, oltre il punto informazioni Pré du Riou (0,65 km) e la frazione di Le Pré du Riou. A circa 0,6 km prosegui sul Chemin du Siron, un’altra stradina tranquilla, per circa 850 m fino a un punto informazioni di parcheggio (1,5 km). Lì il GR lascia la stradina per una pista chiamata Grande Traversée des Préalpes: passa il punto informazioni Bataille du Castellard e la Stèle des Résistants, un monumento (2,1 km), il chemin de Ste Madeleine (2,5 km) e il Sentier du gypse (2,6 km). Da circa 3,1 km un sentiero sale l’ultimo chilometro fino al Col de la Croix (1.281 m), a circa 4,1 km dalla partenza. Torna indietro dal Col de la Croix per la stessa strada.',
      switches: 'Stradina Rue des Prés du Riou oltre Le Pré du Riou (0,7 km); stradina Chemin du Siron fino al punto parcheggio (1,5 km); pista oltre la Stèle des Résistants (2,1 km) e il Sentier du gypse (2,6 km); sentiero in salita fino al Col de la Croix (4,1 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        'Il primo chilometro e mezzo fuori da Thoard, e lo stesso al ritorno, è su stradine asfaltate tranquille: lì tieni il cane al guinzaglio e fai attenzione alle auto'
      ]
    }
  },

  // ───────────────────────────── 6. La Tuilière → Sommet du Corbeau (GR de Pays Saint-Geniez – Thoard)
  {
    id: 'provence-sommet-du-corbeau-la-tuiliere',
    key: 'gr12075729-0',
    osmRelation: 12075729,
    name: 'Sommet du Corbeau from La Tuilière',
    slug: 'sommet-du-corbeau-from-la-tuiliere',
    itName: 'Sommet du Corbeau da La Tuilière',
    gloss: 'a there-and-back on the GR de Pays from the hamlet of La Tuilière, along a track and then a path past Vaumuse and up a mountain path to the Sommet du Corbeau',
    pageName: GENIEZ,
    page: OSM(12075729),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${GENIEZ}» · FFRP (GR de Pays) · OpenStreetMap relation 12075729`,
    area: 'La Tuilière – Vaumuse – Le Vanson – Sommet du Corbeau (Le Castellard-Mélan, Thoard, Entrepierres)',
    km1: 10.3,
    distance: 10.3,
    elevation: 672,
    hours: '4.75',
    comment: 'GR de Pays stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 12075729, a regional route with no ref or name from Saint-Geniez to Thoard (network rwn; no waymark colour in OSM; its paths are named Grande Traversée des Préalpes), cut from the hamlet of La Tuilière to the Sommet du Corbeau (5.14 km one way); no figures are published, so the 10.3 km, 672 m and 4:45 h are measured by ORMA, between 852 m and 1,382 m. Communes: Le Castellard-Mélan, Thoard and Entrepierres (Alpes-de-Haute-Provence). Protected area: about 89% of the line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; no quiet lanes (track 1.07 km, path 1.86 km, mountain path 2.17 km each way). OSM: mountain_hiking (T2) 2,173 m one way, about 4.3 km both ways → caution line; no demanding_mountain_hiking. ' + NORULE,
    startLabel: 'The hamlet of La Tuilière (Le Castellard-Mélan), where the GR de Pays passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the hamlet of La Tuilière, near Les Margaillands, where the GR de Pays passes.',
      sequence: 'From La Tuilière follow the waymarks of the GR de Pays along a track for about 1.1 km. The GR then takes a path named Grande Traversée des Préalpes for about 1.9 km, to the Vaumuse information point (3 km). From Vaumuse a mountain path climbs for the last 2.2 km, passing close to Le Vanson stream at about 4.5 km, to the Sommet du Corbeau (1,357 m), about 5.1 km from the start. Turn round at the Sommet du Corbeau and walk back the same way.',
      switches: 'Track from La Tuilière (1.1 km); path to Vaumuse (3 km); mountain path past Le Vanson (4.5 km) up to the Sommet du Corbeau (5.1 km); back the same way.'
    },
    routeNumbers: 'From the hamlet of La Tuilière, follow the waymarks of the GR de Pays from Saint-Geniez to Thoard along the track and path to Vaumuse, then up the mountain path to the Sommet du Corbeau; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays from Saint-Geniez to Thoard: up to the Sommet du Corbeau and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.3 km there and back, 672 m of climb, 4:45 h, between 852 m and 1,382 m. No figures are published for this stretch; the stored line is the GR de Pays from Saint-Geniez to Thoard in OpenStreetMap (relation 12075729), walked out to the Sommet du Corbeau and back.',
    photo: null,
    photoWanted: 'the mountain path below the Sommet du Corbeau, or the view from the summit',
    shade: 65,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      T2('4.3', ' on the climb from Vaumuse to the summit')
    ],
    terrainType: 'Track, path and mountain path',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'A track and a path lead from the hamlet of La Tuilière into the hills to Vaumuse, then a mountain path climbs to the Sommet du Corbeau. The climb is moderately steep to steep, about 670 m there and back, mostly on the last 2 km.',
    waterDesc: NO_WATER,
    dogNotes: 'No road on the way: track and path from La Tuilière to the top. The last 2 km is a rougher mountain path for fit dogs: take breaks and carry water. ' + DIG,
    tips: 'Start at the hamlet of La Tuilière: 10.3 km with 672 m of climb, 4:45 h there and back as measured on the waymarked route. Best in spring and autumn.',
    desc: 'A there-and-back on the GR de Pays from La Tuilière, along a track and path to Vaumuse and up a mountain path to the Sommet du Corbeau: 10.3 km, 4:45 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(12075729, GENIEZ, 'rwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${GENIEZ}`, url: OSM(12075729) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr12075729-0.gpx', km: 10.28, ascent: 672, time: '4:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR de Pays dalla frazione di La Tuilière, lungo una pista e poi un sentiero oltre Vaumuse e su un sentiero di montagna fino al Sommet du Corbeau',
      desc: 'Un andata e ritorno sul GR de Pays da La Tuilière, su pista e sentiero fino a Vaumuse e su un sentiero di montagna fino al Sommet du Corbeau: 10,3 km, 4:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di La Tuilière: 10,3 km con 672 m di dislivello, 4:45 h andata e ritorno come misurato sul percorso segnato. Meglio in primavera e in autunno.',
      terrainType: 'Pista, sentiero e sentiero di montagna',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Una pista e un sentiero portano dalla frazione di La Tuilière tra le colline fino a Vaumuse, poi un sentiero di montagna sale al Sommet du Corbeau. La salita va da moderatamente ripida a ripida, circa 670 m tra andata e ritorno, soprattutto negli ultimi 2 km.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Nessuna strada lungo il percorso: pista e sentiero da La Tuilière fino in cima. Gli ultimi 2 km sono un sentiero di montagna più accidentato, per cani allenati: fai delle pause e porta acqua. ' + DIG_IT,
      startLabel: 'La frazione di La Tuilière (Le Castellard-Mélan), dove passa il GR de Pays',
      start: 'Parti dalla frazione di La Tuilière, vicino a Les Margaillands, dove passa il GR de Pays.',
      sequence: 'Da La Tuilière segui i segnavia del GR de Pays lungo una pista per circa 1,1 km. Poi il GR prende un sentiero chiamato Grande Traversée des Préalpes per circa 1,9 km, fino al punto informazioni Vaumuse (3 km). Da Vaumuse un sentiero di montagna sale per gli ultimi 2,2 km, passando vicino al torrente Le Vanson a circa 4,5 km, fino al Sommet du Corbeau (1.357 m), a circa 5,1 km dalla partenza. Torna indietro dal Sommet du Corbeau per la stessa strada.',
      switches: 'Pista da La Tuilière (1,1 km); sentiero fino a Vaumuse (3 km); sentiero di montagna oltre Le Vanson (4,5 km) fino al Sommet du Corbeau (5,1 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        T2_IT('4,3', ' nella salita da Vaumuse alla cima')
      ]
    }
  },

  // ───────────────────────────── 7. Le Vançon car park → Col de Mounis (GR de Pays Saint-Geniez – Thoard)
  {
    id: 'provence-col-de-mounis-le-vancon',
    key: 'gr12075729-1',
    osmRelation: 12075729,
    name: 'Col de Mounis from Le Vançon',
    slug: 'col-de-mounis-from-le-vancon',
    itName: 'Col de Mounis da Le Vançon',
    gloss: 'a there-and-back on the GR de Pays from the car park by the Le Vançon signpost below Saint-Geniez, along a track past the Ravin de David and up a long mountain path past Le Cognet to the Col de Mounis',
    pageName: GENIEZ,
    page: OSM(12075729),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${GENIEZ}» · FFRP (GR de Pays) · OpenStreetMap relation 12075729`,
    area: 'Le Vançon – Ravin de David – Le Cognet – Col de Mounis (Saint-Geniez, Le Castellard-Mélan)',
    km1: 9.6,
    distance: 9.6,
    elevation: 511,
    hours: '4',
    comment: 'GR de Pays stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 12075729, a regional route with no ref or name from Saint-Geniez to Thoard (network rwn; no waymark colour in OSM), cut from a car park at 721 m by the Le Vançon information point to the Col de Mounis (4.8 km one way); no figures are published, so the 9.6 km, 511 m and 4:00 h are measured by ORMA, between 721 m and 1,239 m. The ways carry the name «D 17» in OSM, but they are a track and a path, not a road. Communes: Saint-Geniez and Le Castellard-Mélan (Alpes-de-Haute-Provence). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; no quiet lanes (track 1.77 km, mountain path 2.88 km, short track to the col). OSM: mountain_hiking (T2) 2,878 m one way, about 5.8 km both ways → caution line; a 10 m ford. ' + NORULE,
    startLabel: 'The car park by the Le Vançon signpost (Saint-Geniez), where the GR de Pays to Thoard passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Le Vançon information point, in the commune of Saint-Geniez, where the GR de Pays to Thoard passes.',
      sequence: 'From the car park follow the waymarks of the GR de Pays along a track, past the Ravin de David information point (0.5 km), for about 1.8 km. From about 1.8 km a mountain path climbs for nearly 3 km, past the Le Cognet information point (3.7 km). A short track brings you to the Col de Mounis (1,234 m), about 4.8 km from the start. Turn round at the Col de Mounis and walk back the same way.',
      switches: 'Track past the Ravin de David (0.5 km) for about 1.8 km; mountain path up past Le Cognet (3.7 km); short track to the Col de Mounis (4.8 km); back the same way.'
    },
    routeNumbers: 'From the car park by the Le Vançon signpost, follow the waymarks of the GR de Pays from Saint-Geniez to Thoard along the track past the Ravin de David, then up the mountain path past Le Cognet to the Col de Mounis; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays from Saint-Geniez to Thoard: up to the Col de Mounis and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.6 km there and back, 511 m of climb, 4:00 h, between 721 m and 1,239 m. No figures are published for this stretch; the stored line is the GR de Pays from Saint-Geniez to Thoard in OpenStreetMap (relation 12075729), walked out to the Col de Mounis and back.',
    photo: null,
    photoWanted: 'the mountain path climbing towards the Col de Mounis, or the col itself',
    shade: 99,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      T2('5.8', ', with a short ford')
    ],
    terrainType: 'Track and mountain path',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'A track leads up the valley from Le Vançon past the Ravin de David, then a long mountain path climbs past Le Cognet to the Col de Mounis. The climb is moderately steep, about 510 m in 4.8 km.',
    waterDesc: NO_WATER,
    dogNotes: 'No road on the way: track and path from the car park to the col. OSM marks a short ford on the line: after rain, check the crossing before you let your dog in. ' + DIG,
    tips: 'Start at the car park by the Le Vançon signpost: 9.6 km with 511 m of climb, 4:00 h there and back as measured on the waymarked route. Best in spring and autumn.',
    desc: 'A there-and-back on the GR de Pays from Le Vançon, along a track and up a long mountain path past Le Cognet to the Col de Mounis: 9.6 km, 4 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(12075729, GENIEZ, 'rwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${GENIEZ}`, url: OSM(12075729) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr12075729-1.gpx', km: 9.6, ascent: 511, time: '4:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR de Pays dal parcheggio vicino alla palina Le Vançon sotto Saint-Geniez, lungo una pista oltre il Ravin de David e su un lungo sentiero di montagna oltre Le Cognet fino al Col de Mounis',
      desc: 'Un andata e ritorno sul GR de Pays da Le Vançon, lungo una pista e su un lungo sentiero di montagna oltre Le Cognet fino al Col de Mounis: 9,6 km, 4 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino alla palina Le Vançon: 9,6 km con 511 m di dislivello, 4:00 h andata e ritorno come misurato sul percorso segnato. Meglio in primavera e in autunno.',
      terrainType: 'Pista e sentiero di montagna',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Una pista risale la valle da Le Vançon oltre il Ravin de David, poi un lungo sentiero di montagna sale oltre Le Cognet fino al Col de Mounis. La salita è moderatamente ripida, circa 510 m in 4,8 km.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Nessuna strada lungo il percorso: pista e sentiero dal parcheggio fino al colle. OSM segna un breve guado sul tracciato: dopo la pioggia controlla il passaggio prima di farci entrare il cane. ' + DIG_IT,
      startLabel: 'Il parcheggio vicino alla palina Le Vançon (Saint-Geniez), dove passa il GR de Pays per Thoard',
      start: 'Parti dal parcheggio vicino al punto informazioni Le Vançon, nel comune di Saint-Geniez, dove passa il GR de Pays per Thoard.',
      sequence: 'Dal parcheggio segui i segnavia del GR de Pays lungo una pista, oltre il punto informazioni Ravin de David (0,5 km), per circa 1,8 km. Da circa 1,8 km un sentiero di montagna sale per quasi 3 km, oltre il punto informazioni Le Cognet (3,7 km). Una breve pista ti porta al Col de Mounis (1.234 m), a circa 4,8 km dalla partenza. Torna indietro dal Col de Mounis per la stessa strada.',
      switches: 'Pista oltre il Ravin de David (0,5 km) per circa 1,8 km; sentiero di montagna in salita oltre Le Cognet (3,7 km); breve pista fino al Col de Mounis (4,8 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        T2_IT('5,8', ', con un breve guado')
      ]
    }
  },

  // ───────────────────────────── 8. Saint-Geniez → Abros (GR de Pays Saint-Geniez – Thoard)
  {
    id: 'provence-abros-saint-geniez',
    key: 'gr12075729-2',
    osmRelation: 12075729,
    name: 'Abros from Saint-Geniez',
    slug: 'abros-from-saint-geniez',
    itName: 'Abros da Saint-Geniez',
    gloss: 'a there-and-back on the GR de Pays from the village of Saint-Geniez, past Pré du Bachas and Le Défends, then down tracks and the long Tour de Dromont path to the ruins of Abros',
    pageName: GENIEZ,
    page: OSM(12075729),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${GENIEZ}» · FFRP (GR de Pays) · OpenStreetMap relation 12075729`,
    area: 'Saint-Geniez – Pré du Bachas – Le Défends – Le Tour de Dromont – Abros (Saint-Geniez)',
    km1: 11.3,
    distance: 11.3,
    elevation: 419,
    hours: '4',
    comment: 'GR de Pays stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 12075729, a regional route with no ref or name from Saint-Geniez to Thoard (network rwn; no waymark colour in OSM), cut from the village of Saint-Geniez to the ruins of Abros (5.66 km one way; the ruins are about 50 m off the line); no figures are published, so the 11.3 km, 419 m and 4:00 h are measured by ORMA, between 703 m and 1,110 m. The walk goes down on the way out, so most of the climb is on the way back. Commune: Saint-Geniez (Alpes-de-Haute-Provence). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes 11% (about 100 m of the Rue du Jacquet and 550 m of the Route de Sorine each way); the rest track and path (the Tour de Dromont path 2.57 km). OSM: hiking (T1) 543 m one way, no mountain_hiking (T2). Partly overlaps the start of the Chapelle Saint-Pierre walk from Saint-Geniez (first km). ' + NORULE1,
    startLabel: 'The village of Saint-Geniez, by the restaurant Le Dromon on the Rue du Jacquet',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the village of Saint-Geniez, near the restaurant Le Dromon, where the GR de Pays leaves along the Rue du Jacquet.',
      sequence: 'From the village follow the waymarks of the GR de Pays along the Rue du Jacquet, which becomes a track past the Pré du Bachas information point (0.1 km), then a path to the Le Défends information point (1 km). At about 1.05 km follow the Route de Sorine, a quiet lane, for about 550 m, then the Impasse de Charnes, a gravel track, for about 900 m. From about 2.5 km the long path named Le Tour de Dromont leads down for about 2.6 km, and a track brings you to the ruins of Abros, about 5.7 km from the start. Turn round at Abros and walk back the same way: the way back climbs about 400 m.',
      switches: 'Rue du Jacquet, track and path past Pré du Bachas (0.1 km) to Le Défends (1 km); Route de Sorine lane (550 m); Impasse de Charnes track; Le Tour de Dromont path down from 2.5 km; track to the ruins of Abros (5.7 km); back the same way.'
    },
    routeNumbers: 'From the village of Saint-Geniez, follow the waymarks of the GR de Pays to Thoard along the Rue du Jacquet past Le Défends, then along the Route de Sorine and down the Tour de Dromont path to the ruins of Abros; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays from Saint-Geniez to Thoard: down to the ruins of Abros and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 11.3 km there and back, 419 m of climb, 4:00 h, between 703 m and 1,110 m. No figures are published for this stretch; the stored line is the GR de Pays from Saint-Geniez to Thoard in OpenStreetMap (relation 12075729), walked out to the ruins of Abros and back.',
    photo: null,
    photoWanted: 'the Tour de Dromont path below Saint-Geniez, or the ruins of Abros',
    shade: 52,
    heat: 'moderate',
    hazards: [FIRE['04'][0]],
    terrainType: 'Tracks and a long hill path',
    shadeDesc: "Partly shaded: about 50% of the way runs through woodland, the rest is open",
    terrainDesc: 'From the hill village of Saint-Geniez a track and path lead past Le Défends, then a short quiet lane and a gravel track bring you to the long Tour de Dromont path, which drops to the ruins of Abros. The descent, and the climb back, are moderately steep.',
    waterDesc: NO_WATER,
    dogNotes: 'About 550 m of the way out, and the same back, is on the Route de Sorine, a quiet lane: keep your dog on a lead there. The climb comes on the way back, so keep water for it. ' + DIG,
    tips: 'Start in the village of Saint-Geniez: 11.3 km with 419 m of climb, 4:00 h there and back as measured on the waymarked route. The walk goes down first and climbs back; avoid the heat of the afternoon.',
    desc: 'A there-and-back on the GR de Pays from Saint-Geniez, past Le Défends and down the Tour de Dromont path to the ruins of Abros: 11.3 km, 4 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(12075729, GENIEZ, 'rwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${GENIEZ}`, url: OSM(12075729) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr12075729-2.gpx', km: 11.33, ascent: 419, time: '4:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR de Pays dal paese di Saint-Geniez, oltre Pré du Bachas e Le Défends, poi in discesa su piste e sul lungo sentiero Tour de Dromont fino alle rovine di Abros',
      desc: 'Un andata e ritorno sul GR de Pays da Saint-Geniez, oltre Le Défends e in discesa sul sentiero Tour de Dromont fino alle rovine di Abros: 11,3 km, 4 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal paese di Saint-Geniez: 11,3 km con 419 m di dislivello, 4:00 h andata e ritorno come misurato sul percorso segnato. Il percorso prima scende e poi risale; evita il caldo del pomeriggio.',
      terrainType: 'Piste e un lungo sentiero di collina',
      shadeDesc: "In parte all’ombra: circa il 50% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Dal paese collinare di Saint-Geniez una pista e un sentiero passano Le Défends, poi una breve stradina tranquilla e una pista ghiaiosa portano al lungo sentiero Tour de Dromont, che scende alle rovine di Abros. La discesa, e la risalita, sono moderatamente ripide.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Circa 550 m all’andata, e altrettanti al ritorno, sono sulla Route de Sorine, una stradina tranquilla: lì tieni il cane al guinzaglio. La salita arriva al ritorno, quindi tieni da parte acqua. ' + DIG_IT,
      startLabel: 'Il paese di Saint-Geniez, vicino al ristorante Le Dromon sulla Rue du Jacquet',
      start: 'Parti dal paese di Saint-Geniez, vicino al ristorante Le Dromon, dove il GR de Pays parte lungo la Rue du Jacquet.',
      sequence: 'Dal paese segui i segnavia del GR de Pays lungo la Rue du Jacquet, che diventa una pista oltre il punto informazioni Pré du Bachas (0,1 km), poi un sentiero fino al punto informazioni Le Défends (1 km). A circa 1,05 km segui la Route de Sorine, una stradina tranquilla, per circa 550 m, poi l’Impasse de Charnes, una pista ghiaiosa, per circa 900 m. Da circa 2,5 km il lungo sentiero chiamato Le Tour de Dromont scende per circa 2,6 km, e una pista ti porta alle rovine di Abros, a circa 5,7 km dalla partenza. Torna indietro da Abros per la stessa strada: il ritorno sale di circa 400 m.',
      switches: 'Rue du Jacquet, pista e sentiero oltre Pré du Bachas (0,1 km) fino a Le Défends (1 km); stradina Route de Sorine (550 m); pista Impasse de Charnes; sentiero Le Tour de Dromont in discesa da 2,5 km; pista fino alle rovine di Abros (5,7 km); ritorno per la stessa strada.',
      hazards: [FIRE['04'][1]]
    }
  },

  // ───────────────────────────── 9. Saint-Geniez → Chapelle Saint-Pierre (GR de Pays Sisteron – Saint-Geniez)
  {
    id: 'provence-chapelle-saint-pierre-saint-geniez',
    key: 'gr12075730-2',
    osmRelation: 12075730,
    name: 'Chapelle Saint-Pierre from Saint-Geniez',
    slug: 'chapelle-saint-pierre-from-saint-geniez',
    itName: 'Chapelle Saint-Pierre da Saint-Geniez',
    gloss: 'a there-and-back on the GR de Pays from the village of Saint-Geniez, past Le Défends on a mountain path, then along the Route de Sorine past the hamlet of Sorine to the Chapelle Saint-Pierre',
    pageName: SISTERON,
    page: OSM(12075730),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${SISTERON}» · FFRP (GR de Pays) · OpenStreetMap relation 12075730`,
    area: 'Saint-Geniez – Pré du Bachas – Le Défends – Sorine – Chapelle Saint-Pierre (Saint-Geniez, Entrepierres)',
    km1: 9.0,
    distance: 9.0,
    elevation: 141,
    hours: '2.5',
    comment: 'GR de Pays stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 12075730, a regional route with no ref or name from Sisteron to Saint-Geniez (network rwn; no waymark colour in OSM), walked from its Saint-Geniez end to the Chapelle Saint-Pierre past the hamlet of Sorine (4.48 km one way; the chapel is about 40 m off the line); no figures are published, so the 9.0 km, 141 m and 2:30 h are measured by ORMA, between 1,052 m and 1,122 m. Communes: Saint-Geniez and Entrepierres (Alpes-de-Haute-Provence). Protected area: about 90% of the line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes 32% (about 170 m of the Rue du Jacquet, 810 m of the Route de Sorine and 450 m of the paved Route des Naux track each way), under half; the rest track and path. OSM: hiking (T1) 543 m and mountain_hiking (T2) 1,760 m one way, about 3.5 km both ways → caution line. Shares its first km with the Abros walk from Saint-Geniez. ' + NORULE,
    startLabel: 'The car park in the village of Saint-Geniez, on the Rue du Jacquet',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park in the village of Saint-Geniez, near the restaurant Le Dromon, where the GR de Pays leaves along the Rue du Jacquet.',
      sequence: 'From the car park follow the waymarks of the GR de Pays along the Rue du Jacquet, which becomes a track past the Pré du Bachas information point (0.2 km), then a path to the Le Défends information point (1.05 km). There the GR takes a mountain path for about 1.8 km. From about 2.8 km follow the Route de Sorine, a quiet lane, for about 800 m to the hamlet of Sorine (3.65 km), then on as a track. The Route des Naux, a paved track, brings you to the Chapelle Saint-Pierre, about 4.5 km from the start. Turn round at the Chapelle Saint-Pierre and walk back the same way.',
      switches: 'Rue du Jacquet, track and path past Pré du Bachas (0.2 km) to Le Défends (1.05 km); mountain path (1.8 km); Route de Sorine lane to Sorine (3.65 km); track and Route des Naux to the Chapelle Saint-Pierre (4.5 km); back the same way.'
    },
    routeNumbers: 'From the car park in Saint-Geniez, follow the waymarks of the GR de Pays to Sisteron along the Rue du Jacquet to Le Défends, then along the mountain path and the Route de Sorine past Sorine to the Chapelle Saint-Pierre; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays from Sisteron to Saint-Geniez, walked from Saint-Geniez: out to the Chapelle Saint-Pierre and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.0 km there and back, 141 m of climb, 2:30 h, between 1,052 m and 1,122 m. No figures are published for this stretch; the stored line is the GR de Pays from Sisteron to Saint-Geniez in OpenStreetMap (relation 12075730), walked out to the Chapelle Saint-Pierre and back.',
    photo: null,
    photoWanted: 'the mountain path between Le Défends and Sorine, or the Chapelle Saint-Pierre',
    shade: 0,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      T2('3.5', ' between Le Défends and the Route de Sorine'),
      'About 1.4 km each way is on quiet lanes and a paved track (the Route de Sorine and the Route des Naux): keep your dog on a lead there and watch for cars'
    ],
    terrainType: 'Path, mountain path and quiet lanes',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'From the village of Saint-Geniez a track and a path lead to Le Défends, then a mountain path crosses the slopes to the Route de Sorine. A quiet lane and tracks take you past the hamlet of Sorine to the Chapelle Saint-Pierre. The ground stays between about 1,050 m and 1,120 m, so the ups and downs are gentle.',
    waterDesc: NO_WATER,
    dogNotes: 'The last 1.6 km or so to the chapel is on the Route de Sorine and the paved Route des Naux: keep your dog on a lead there. ' + DIG,
    tips: 'Start at the car park in Saint-Geniez: 9.0 km with 141 m of climb, 2:30 h there and back as measured on the waymarked route. At over 1,000 m it stays cooler than the valleys in summer.',
    desc: 'A there-and-back on the GR de Pays from Saint-Geniez, past Le Défends on a mountain path and along the Route de Sorine to the Chapelle Saint-Pierre: 9.0 km, 2:30 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(12075730, SISTERON, 'rwn'), DIGNE_SRC],
    links: [{ label: `OpenStreetMap: ${SISTERON}`, url: OSM(12075730) }, DIGNE_LINK],
    line: { guidefile: 'provence-19/gr12075730-2.gpx', km: 8.96, ascent: 141, time: '2:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR de Pays dal paese di Saint-Geniez, oltre Le Défends su un sentiero di montagna, poi lungo la Route de Sorine oltre la frazione di Sorine fino alla Chapelle Saint-Pierre',
      desc: 'Un andata e ritorno sul GR de Pays da Saint-Geniez, oltre Le Défends su un sentiero di montagna e lungo la Route de Sorine fino alla Chapelle Saint-Pierre: 9,0 km, 2:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio di Saint-Geniez: 9,0 km con 141 m di dislivello, 2:30 h andata e ritorno come misurato sul percorso segnato. Sopra i 1.000 m d’estate resta più fresco delle valli.',
      terrainType: 'Sentiero, sentiero di montagna e stradine tranquille',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Dal paese di Saint-Geniez una pista e un sentiero portano a Le Défends, poi un sentiero di montagna attraversa i pendii fino alla Route de Sorine. Una stradina tranquilla e delle piste ti portano oltre la frazione di Sorine fino alla Chapelle Saint-Pierre. Si resta tra circa 1.050 m e 1.120 m, quindi i saliscendi sono dolci.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'L’ultimo chilometro e mezzo circa fino alla cappella è sulla Route de Sorine e sulla Route des Naux asfaltata: lì tieni il cane al guinzaglio. ' + DIG_IT,
      startLabel: 'Il parcheggio nel paese di Saint-Geniez, sulla Rue du Jacquet',
      start: 'Parti dal parcheggio nel paese di Saint-Geniez, vicino al ristorante Le Dromon, dove il GR de Pays parte lungo la Rue du Jacquet.',
      sequence: 'Dal parcheggio segui i segnavia del GR de Pays lungo la Rue du Jacquet, che diventa una pista oltre il punto informazioni Pré du Bachas (0,2 km), poi un sentiero fino al punto informazioni Le Défends (1,05 km). Lì il GR prende un sentiero di montagna per circa 1,8 km. Da circa 2,8 km segui la Route de Sorine, una stradina tranquilla, per circa 800 m fino alla frazione di Sorine (3,65 km), poi avanti su pista. La Route des Naux, una pista asfaltata, ti porta alla Chapelle Saint-Pierre, a circa 4,5 km dalla partenza. Torna indietro dalla Chapelle Saint-Pierre per la stessa strada.',
      switches: 'Rue du Jacquet, pista e sentiero oltre Pré du Bachas (0,2 km) fino a Le Défends (1,05 km); sentiero di montagna (1,8 km); stradina Route de Sorine fino a Sorine (3,65 km); pista e Route des Naux fino alla Chapelle Saint-Pierre (4,5 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        T2_IT('3,5', ' tra Le Défends e la Route de Sorine'),
        'Circa 1,4 km all’andata e altrettanti al ritorno sono su stradine tranquille e una pista asfaltata (la Route de Sorine e la Route des Naux): lì tieni il cane al guinzaglio e fai attenzione alle auto'
      ]
    }
  },

  // ───────────────────────────── 10. Riez (Chapelle Saint-Maxime) → Notre-Dame de Bellevue (GR, Riez – Saint-Jurs)
  {
    id: 'provence-notre-dame-de-bellevue-riez',
    key: 'gr14257633-0',
    osmRelation: 14257633,
    name: 'Notre-Dame de Bellevue from Riez',
    slug: 'notre-dame-de-bellevue-from-riez',
    itName: 'Notre-Dame de Bellevue da Riez',
    gloss: 'a there-and-back on the GR from the car park by the Chapelle Saint-Maxime above Riez, along level farm tracks across Les Plaines to the chapel of Notre-Dame de Bellevue',
    pageName: RIEZ,
    page: RIEZ_WEB,
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${RIEZ}» · FFRP (réseau GR) · OpenStreetMap relation 14257633`,
    area: 'Chapelle Saint-Maxime – Chemin de St-Maxime – Les Plaines – Notre-Dame de Bellevue (Riez, Roumoules)',
    km1: 9.6,
    distance: 9.6,
    elevation: 59,
    hours: '2.5',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 14257633, a GR stage with no ref or name from Riez to Saint-Jurs (network nwn), whose website is the La Routo stage page; cut from the car park by the Chapelle Saint-Maxime above Riez to the chapel of Notre-Dame de Bellevue (4.82 km one way). The relation’s 16 km and 4:35 are for the whole stage to Saint-Jurs, not this piece, so the 9.6 km, 59 m and 2:30 h are measured by ORMA, between 625 m and 676 m. Communes: Riez and Roumoules (Alpes-de-Haute-Provence), in the Parc naturel régional du Verdon (named as a place only). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; quiet lanes 7% (the Chemin de la Chapelle Saint-Maxime, about 350 m each way at the start); the rest farm tracks (Chemin de St-Maxime, Chemin des Plaines, Chemin rural de Puimoisson). OSM: no sac_scale tags, no mountain_hiking (T2). ' + NORULE,
    startLabel: 'The car park by the Chapelle Saint-Maxime, above Riez',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Chapelle Saint-Maxime, on the hill above Riez.',
      sequence: 'From the car park follow the red-and-white waymarks of the GR along the Chemin de la Chapelle Saint-Maxime, a quiet lane, for about 350 m. Then follow the Chemin de St-Maxime, a track, for about 1.3 km, and the Chemin des Plaines, another track, for about 1.4 km past the Les Plaines information point (2.5 km). From about 3.1 km the Chemin rural de Puimoisson, a track, and a last track lead to the chapel of Notre-Dame de Bellevue, about 4.8 km from the start. Turn round at Notre-Dame de Bellevue and walk back the same way.',
      switches: 'Chemin de la Chapelle Saint-Maxime lane (350 m); Chemin de St-Maxime track (1.3 km); Chemin des Plaines track past Les Plaines (2.5 km); Chemin rural de Puimoisson and a track to Notre-Dame de Bellevue (4.8 km); back the same way.'
    },
    routeNumbers: 'From the car park by the Chapelle Saint-Maxime, follow the red-and-white waymarks of the GR from Riez to Saint-Jurs along the Chemin de St-Maxime and the Chemin des Plaines, then the Chemin rural de Puimoisson to Notre-Dame de Bellevue; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR from Riez to Saint-Jurs: out to Notre-Dame de Bellevue and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.6 km there and back, 59 m of climb, 2:30 h, between 625 m and 676 m. No figures are published for this stretch; the stored line is the GR from Riez to Saint-Jurs in OpenStreetMap (relation 14257633), walked out to Notre-Dame de Bellevue and back.',
    photo: null,
    photoWanted: 'the Chemin des Plaines track across the plateau, or the chapel of Notre-Dame de Bellevue',
    shade: 14,
    heat: 'high',
    hazards: [FIRE['04'][0], HEAT[0]],
    terrainType: 'Level farm tracks',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 15% of it",
    terrainDesc: 'Wide farm tracks run almost level across the open plateau of Les Plaines, between the Chapelle Saint-Maxime above Riez and the chapel of Notre-Dame de Bellevue. The ground is gentle all the way.',
    waterDesc: NO_WATER,
    dogNotes: 'Only the first 350 m is on a quiet lane; the rest is farm tracks. Fields line the way: keep your dog out of the crops and close when farm machines pass.',
    tips: 'Start at the car park by the Chapelle Saint-Maxime above Riez: 9.6 km with 59 m of climb, 2:30 h there and back as measured on the waymarked route. An easy, level walk; best in spring and autumn, or early on summer mornings.',
    desc: 'A there-and-back on the GR from the Chapelle Saint-Maxime above Riez, along level farm tracks across Les Plaines to Notre-Dame de Bellevue: 9.6 km, 2:30 h there and back, as measured on the waymarked route.',
    sources: [
      GR_SRC(14257633, RIEZ, 'nwn'),
      `La Routo, stage page Riez – Saint-Jurs (the relation’s website): ${RIEZ_WEB}`
    ],
    links: [
      { label: `OpenStreetMap: ${RIEZ}`, url: OSM(14257633) },
      { label: 'La Routo: stage Riez – Saint-Jurs', url: RIEZ_WEB }
    ],
    line: { guidefile: 'provence-19/gr14257633-0.gpx', km: 9.64, ascent: 59, time: '2:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR dal parcheggio vicino alla Chapelle Saint-Maxime sopra Riez, lungo piste agricole pianeggianti attraverso Les Plaines fino alla cappella di Notre-Dame de Bellevue',
      desc: 'Un andata e ritorno sul GR dalla Chapelle Saint-Maxime sopra Riez, lungo piste agricole pianeggianti attraverso Les Plaines fino a Notre-Dame de Bellevue: 9,6 km, 2:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino alla Chapelle Saint-Maxime sopra Riez: 9,6 km con 59 m di dislivello, 2:30 h andata e ritorno come misurato sul percorso segnato. Un percorso facile e pianeggiante; meglio in primavera e in autunno, o d’estate la mattina presto.',
      terrainType: 'Piste agricole pianeggianti',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 15%",
      terrainDesc: 'Ampie piste agricole corrono quasi in piano attraverso l’altopiano aperto di Les Plaines, tra la Chapelle Saint-Maxime sopra Riez e la cappella di Notre-Dame de Bellevue. Il terreno è dolce per tutto il percorso.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Solo i primi 350 m sono su una stradina tranquilla; il resto è su piste agricole. Il percorso passa tra i campi: tieni il cane fuori dalle colture e vicino quando passano i mezzi agricoli.',
      startLabel: 'Il parcheggio vicino alla Chapelle Saint-Maxime, sopra Riez',
      start: 'Parti dal parcheggio vicino alla Chapelle Saint-Maxime, sulla collina sopra Riez.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR lungo il Chemin de la Chapelle Saint-Maxime, una stradina tranquilla, per circa 350 m. Poi segui il Chemin de St-Maxime, una pista, per circa 1,3 km, e il Chemin des Plaines, un’altra pista, per circa 1,4 km oltre il punto informazioni Les Plaines (2,5 km). Da circa 3,1 km il Chemin rural de Puimoisson, una pista, e un’ultima pista portano alla cappella di Notre-Dame de Bellevue, a circa 4,8 km dalla partenza. Torna indietro da Notre-Dame de Bellevue per la stessa strada.',
      switches: 'Stradina Chemin de la Chapelle Saint-Maxime (350 m); pista Chemin de St-Maxime (1,3 km); pista Chemin des Plaines oltre Les Plaines (2,5 km); Chemin rural de Puimoisson e una pista fino a Notre-Dame de Bellevue (4,8 km); ritorno per la stessa strada.',
      hazards: [FIRE['04'][1], HEAT[1]]
    }
  },

  // ───────────────────────────── 11. Prieuré de Carluc → Sainte-Croix-à-Lauze (GR 4)
  {
    id: 'provence-sainte-croix-a-lauze-carluc',
    key: 'gr17011427-0',
    osmRelation: 17011427,
    name: 'Sainte-Croix-à-Lauze from the Prieuré de Carluc',
    slug: 'sainte-croix-a-lauze-from-the-prieure-de-carluc',
    itName: 'Sainte-Croix-à-Lauze dal Prieuré de Carluc',
    gloss: 'a there-and-back on the GR 4 from the Prieuré de Carluc near Céreste, along tracks and short lanes over the hills to the church of Sainte-Croix-à-Lauze',
    pageName: GR4L,
    page: OSM(17011427),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${GR4L}» · FFRP (réseau GR) · OpenStreetMap relation 17011427`,
    area: 'Prieuré de Carluc – Grotte de Carluc – Route du Grand Vallat – Vallat de la Fouent – Sainte-Croix-à-Lauze (Céreste-en-Luberon, Reillanne, Sainte-Croix-à-Lauze)',
    km1: 9.6,
    distance: 9.6,
    elevation: 335,
    hours: '3.25',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 17011427, a GR stage with no ref or name whose description «De la Méditerranée à l’Océan, Les Roussons - Montjustin» names the GR 4 (network nwn, red-and-white osmc:symbol), cut from the Parking Prieuré de Carluc to the Église de l’Invention-de-la-Sainte-Croix in the village of Sainte-Croix-à-Lauze (4.8 km one way); no figures are published, so the 9.6 km, 335 m and 3:15 h are measured by ORMA, between 406 m and 623 m. Communes: Céreste-en-Luberon, Reillanne and Sainte-Croix-à-Lauze (Alpes-de-Haute-Provence), in the Parc naturel régional du Luberon (named as a place only). Protected area: about 30% of the line is in the protection perimeter of the Réserve naturelle géologique du Luberon (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes 28% (the Chemin des Épinettes 200 m, the Route du Grand Vallat 600 m and the Chemin du Tombereau 480 m into the village, each way), under half; the rest compacted tracks. OSM: no sac_scale tags, no mountain_hiking (T2). The turn-round is the village church; the way there is hill tracks, not a village stroll. ' + NORULE,
    startLabel: 'The Parking Prieuré de Carluc (Céreste-en-Luberon), by the priory',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parking Prieuré de Carluc, by the priory and its information boards, near Céreste.',
      sequence: 'From the car park follow the red-and-white waymarks of the GR 4 across the Ravin de Carluc and along a track for about 900 m, passing near the Grotte de Carluc (0.5 km). At about 1 km follow the Chemin des Épinettes, a quiet lane, for about 200 m, then a compacted track for about 1.1 km. From about 2.4 km the Route du Grand Vallat, a quiet lane, takes you about 600 m to another compacted track, which you follow for about 1.4 km. From about 4.3 km the Chemin du Tombereau, a quiet lane, leads up past the Vallat de la Fouent stream into Sainte-Croix-à-Lauze and its church, the Église de l’Invention-de-la-Sainte-Croix, about 4.8 km from the start. Turn round at the church and walk back the same way.',
      switches: 'Track past the Grotte de Carluc (0.5 km); Chemin des Épinettes lane (1 km); track; Route du Grand Vallat lane (2.4 km); track for 1.4 km; Chemin du Tombereau into Sainte-Croix-à-Lauze to the church (4.8 km); back the same way.'
    },
    routeNumbers: 'From the Parking Prieuré de Carluc, follow the red-and-white waymarks of the GR 4 along the tracks past the Grotte de Carluc, then along the Route du Grand Vallat and the Chemin du Tombereau up to the church of Sainte-Croix-à-Lauze; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 4 (De la Méditerranée à l’Océan): out to the church of Sainte-Croix-à-Lauze and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.6 km there and back, 335 m of climb, 3:15 h, between 406 m and 623 m. No figures are published for this stretch; the stored line is the GR 4 in OpenStreetMap (relation 17011427), walked out to the church of Sainte-Croix-à-Lauze and back.',
    photo: null,
    photoWanted: 'the Prieuré de Carluc and the GR 4 track leaving it, or the track over the hills towards Sainte-Croix-à-Lauze',
    shade: 1,
    heat: 'high',
    hazards: [
      FIRE['04'][0],
      HEAT[0],
      'About 1.3 km each way is on quiet tarmac lanes (the Chemin des Épinettes, the Route du Grand Vallat and the Chemin du Tombereau): keep your dog on a lead there and watch for cars'
    ],
    terrainType: 'Hill tracks and quiet lanes',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'From the old priory of Carluc in its ravine, compacted tracks and short quiet lanes climb over the hills on the edge of the Luberon to the village of Sainte-Croix-à-Lauze. The climbs are gentle to moderately steep.',
    waterDesc: NO_WATER,
    dogNotes: 'Three short stretches on quiet lanes, about 1.3 km each way, the last one into the village: keep your dog on a lead there. ' + LUB_DIG,
    tips: 'Start at the Parking Prieuré de Carluc near Céreste: 9.6 km with 335 m of climb, 3:15 h there and back as measured on the waymarked route. Best in spring and autumn; in summer go early.',
    desc: 'A there-and-back on the GR 4 from the Prieuré de Carluc, along tracks and short lanes over the hills to the church of Sainte-Croix-à-Lauze: 9.6 km, 3:15 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(17011427, GR4L, 'nwn'), LUB_SRC],
    links: [{ label: `OpenStreetMap: ${GR4L}`, url: OSM(17011427) }, LUB_LINK],
    line: { guidefile: 'provence-19/gr17011427-0.gpx', km: 9.6, ascent: 335, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR 4 dal Prieuré de Carluc vicino a Céreste, lungo piste e brevi stradine sulle colline fino alla chiesa di Sainte-Croix-à-Lauze',
      desc: 'Un andata e ritorno sul GR 4 dal Prieuré de Carluc, lungo piste e brevi stradine sulle colline fino alla chiesa di Sainte-Croix-à-Lauze: 9,6 km, 3:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal Parking Prieuré de Carluc vicino a Céreste: 9,6 km con 335 m di dislivello, 3:15 h andata e ritorno come misurato sul percorso segnato. Meglio in primavera e in autunno; d’estate parti presto.',
      terrainType: 'Piste di collina e stradine tranquille',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Dall’antico priorato di Carluc nel suo vallone, piste battute e brevi stradine tranquille salgono sulle colline ai margini del Luberon fino al paese di Sainte-Croix-à-Lauze. Le salite vanno da dolci a moderatamente ripide.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tre brevi tratti su stradine tranquille, circa 1,3 km all’andata e altrettanti al ritorno, l’ultimo fino al paese: lì tieni il cane al guinzaglio. ' + LUB_DIG_IT,
      startLabel: 'Il Parking Prieuré de Carluc (Céreste-en-Luberon), vicino al priorato',
      start: 'Parti dal Parking Prieuré de Carluc, vicino al priorato e ai suoi pannelli informativi, nei pressi di Céreste.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 4 oltre il Ravin de Carluc e lungo una pista per circa 900 m, passando vicino alla Grotte de Carluc (0,5 km). A circa 1 km segui il Chemin des Épinettes, una stradina tranquilla, per circa 200 m, poi una pista battuta per circa 1,1 km. Da circa 2,4 km la Route du Grand Vallat, una stradina tranquilla, ti porta per circa 600 m a un’altra pista battuta, che segui per circa 1,4 km. Da circa 4,3 km il Chemin du Tombereau, una stradina tranquilla, sale oltre il torrente Vallat de la Fouent fino a Sainte-Croix-à-Lauze e alla sua chiesa, l’Église de l’Invention-de-la-Sainte-Croix, a circa 4,8 km dalla partenza. Torna indietro dalla chiesa per la stessa strada.',
      switches: 'Pista oltre la Grotte de Carluc (0,5 km); stradina Chemin des Épinettes (1 km); pista; stradina Route du Grand Vallat (2,4 km); pista per 1,4 km; Chemin du Tombereau fino alla chiesa di Sainte-Croix-à-Lauze (4,8 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        HEAT[1],
        'Circa 1,3 km all’andata e altrettanti al ritorno sono su stradine asfaltate tranquille (il Chemin des Épinettes, la Route du Grand Vallat e il Chemin du Tombereau): lì tieni il cane al guinzaglio e fai attenzione alle auto'
      ]
    }
  },

  // ───────────────────────────── 12. Le Grand Chaudol → Col de Boullard (GR, La Javie – Le Vernet)
  {
    id: 'provence-col-de-boullard-le-grand-chaudol',
    key: 'gr21382785-0',
    osmRelation: 21382785,
    name: 'Col de Boullard from Le Grand Chaudol',
    slug: 'col-de-boullard-from-le-grand-chaudol',
    itName: 'Col de Boullard da Le Grand Chaudol',
    gloss: 'a there-and-back on the GR from the hamlet of Le Grand Chaudol, along the Chemin de Bouisse track and a long path past the Ravin de la Grande Pièce, up to the Col de Boullard',
    pageName: JAVIE,
    page: JAVIE_WEB,
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${JAVIE}» · FFRP (réseau GR) · OpenStreetMap relation 21382785`,
    area: 'Le Grand Chaudol – Chemin de Bouisse – Ravin de la Grande Pièce – Boullard – Col de Boullard (La Javie, Beaujeu)',
    km1: 10.2,
    distance: 10.2,
    elevation: 434,
    hours: '3.75',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 21382785, a GR stage with no ref or name from La Javie to Le Vernet (network nwn), whose website is the La Routo stage page; cut from the hamlet of Le Grand Chaudol to the Col de Boullard (5.09 km one way). The relation’s 19.1 km and 6 h are for the whole stage to Le Vernet, not this piece, so the 10.2 km, 434 m and 3:45 h are measured by ORMA, between 808 m and 1,243 m. Communes: La Javie and Beaujeu (Alpes-de-Haute-Provence). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes about 1%; the rest track (Chemin de Bouisse, Voie de Boullard) and path (2.55 km). OSM: no sac_scale tags, no mountain_hiking (T2). ' + NORULE,
    startLabel: 'The hamlet of Le Grand Chaudol (La Javie), where the GR to Le Vernet passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the hamlet of Le Grand Chaudol, near Le Petit Chaudol, where the GR to Le Vernet passes.',
      sequence: 'From Le Grand Chaudol follow the red-and-white waymarks of the GR along the Chemin de Bouisse, a track, for about 1.3 km, crossing near the Ravin de Merderic (0.5 km), then another track for about 350 m. From about 1.75 km a path climbs for about 2.5 km, past the Ravin de la Grande Pièce information point (2.7 km, 1,030 m). At about 4.3 km join the Voie de Boullard, a track, past the Boullard information point (4.4 km) to the Col de Boullard, about 5.1 km from the start. Turn round at the Col de Boullard and walk back the same way.',
      switches: 'Chemin de Bouisse track past the Ravin de Merderic (0.5 km); track; path up past the Ravin de la Grande Pièce (2.7 km); Voie de Boullard track past Boullard (4.4 km) to the Col de Boullard (5.1 km); back the same way.'
    },
    routeNumbers: 'From the hamlet of Le Grand Chaudol, follow the red-and-white waymarks of the GR from La Javie to Le Vernet along the Chemin de Bouisse, up the path past the Ravin de la Grande Pièce and along the Voie de Boullard to the Col de Boullard; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR from La Javie to Le Vernet: up to the Col de Boullard and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.2 km there and back, 434 m of climb, 3:45 h, between 808 m and 1,243 m. No figures are published for this stretch; the stored line is the GR from La Javie to Le Vernet in OpenStreetMap (relation 21382785), walked out to the Col de Boullard and back.',
    photo: null,
    photoWanted: 'the GR path above the Ravin de la Grande Pièce, or the Col de Boullard',
    shade: 13,
    heat: 'moderate',
    hazards: [FIRE['04'][0]],
    terrainType: 'Tracks and a hill path',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 15% of it",
    terrainDesc: 'Tracks lead out of the hamlet of Le Grand Chaudol, then a long path climbs the hillside past the Ravin de la Grande Pièce to the Voie de Boullard track and the Col de Boullard. The climb is moderately steep, about 430 m in 5 km.',
    waterDesc: NO_WATER,
    dogNotes: 'No road on the way: tracks and path from the hamlet to the col. ' + DIG,
    tips: 'Start at the hamlet of Le Grand Chaudol: 10.2 km with 434 m of climb, 3:45 h there and back as measured on the waymarked route. Best from spring to autumn.',
    desc: 'A there-and-back on the GR from Le Grand Chaudol, along tracks and up a long hill path past the Ravin de la Grande Pièce to the Col de Boullard: 10.2 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [
      GR_SRC(21382785, JAVIE, 'nwn'),
      `La Routo, stage page La Javie – Le Vernet (the relation’s website): ${JAVIE_WEB}`,
      DIGNE_SRC
    ],
    links: [
      { label: `OpenStreetMap: ${JAVIE}`, url: OSM(21382785) },
      { label: 'La Routo: stage La Javie – Le Vernet', url: JAVIE_WEB },
      DIGNE_LINK
    ],
    line: { guidefile: 'provence-19/gr21382785-0.gpx', km: 10.19, ascent: 434, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR dalla frazione di Le Grand Chaudol, lungo la pista Chemin de Bouisse e un lungo sentiero oltre il Ravin de la Grande Pièce, fino al Col de Boullard',
      desc: 'Un andata e ritorno sul GR da Le Grand Chaudol, lungo piste e su un lungo sentiero di collina oltre il Ravin de la Grande Pièce fino al Col de Boullard: 10,2 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di Le Grand Chaudol: 10,2 km con 434 m di dislivello, 3:45 h andata e ritorno come misurato sul percorso segnato. Meglio dalla primavera all’autunno.',
      terrainType: 'Piste e un sentiero di collina',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 15%",
      terrainDesc: 'Delle piste escono dalla frazione di Le Grand Chaudol, poi un lungo sentiero sale sul pendio oltre il Ravin de la Grande Pièce fino alla pista Voie de Boullard e al Col de Boullard. La salita è moderatamente ripida, circa 430 m in 5 km.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Nessuna strada lungo il percorso: piste e sentiero dalla frazione fino al colle. ' + DIG_IT,
      startLabel: 'La frazione di Le Grand Chaudol (La Javie), dove passa il GR per Le Vernet',
      start: 'Parti dalla frazione di Le Grand Chaudol, vicino a Le Petit Chaudol, dove passa il GR per Le Vernet.',
      sequence: 'Da Le Grand Chaudol segui i segnavia bianco-rossi del GR lungo il Chemin de Bouisse, una pista, per circa 1,3 km, passando vicino al Ravin de Merderic (0,5 km), poi un’altra pista per circa 350 m. Da circa 1,75 km un sentiero sale per circa 2,5 km, oltre il punto informazioni Ravin de la Grande Pièce (2,7 km, 1.030 m). A circa 4,3 km prendi la Voie de Boullard, una pista, oltre il punto informazioni Boullard (4,4 km) fino al Col de Boullard, a circa 5,1 km dalla partenza. Torna indietro dal Col de Boullard per la stessa strada.',
      switches: 'Pista Chemin de Bouisse vicino al Ravin de Merderic (0,5 km); pista; sentiero in salita oltre il Ravin de la Grande Pièce (2,7 km); pista Voie de Boullard oltre Boullard (4,4 km) fino al Col de Boullard (5,1 km); ritorno per la stessa strada.',
      hazards: [FIRE['04'][1]]
    }
  },

  // ───────────────────────────── 13. Le Villard (Verdaches) → Col du Labouret (GR, La Javie – Le Vernet)
  {
    id: 'provence-col-du-labouret-le-villard',
    key: 'gr21382785-1',
    osmRelation: 21382785,
    name: 'Col du Labouret from Le Villard',
    slug: 'col-du-labouret-from-le-villard',
    itName: 'Col du Labouret da Le Villard',
    gloss: 'a there-and-back on the GR from the hamlet of Le Villard in Verdaches, along a track to the Col du Mal Hiver, then a path and a gravel track to the Col du Labouret',
    pageName: JAVIE,
    page: JAVIE_WEB,
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${JAVIE}» · FFRP (réseau GR) · OpenStreetMap relation 21382785`,
    area: 'Le Villard – Col du Mal Hiver – Col du Labouret (Verdaches, Le Vernet)',
    km1: 8.3,
    distance: 8.3,
    elevation: 340,
    hours: '3',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 21382785, a GR stage with no ref or name from La Javie to Le Vernet (network nwn), whose website is the La Routo stage page; cut from the hamlet of Le Villard (Verdaches) to the Col du Labouret (4.15 km one way; the saddle point is about 35 m off the end of the line). The relation’s 19.1 km and 6 h are for the whole stage, not this piece, so the 8.3 km, 340 m and 3:00 h are measured by ORMA, between 1,168 m and 1,321 m. Communes: Verdaches and Le Vernet (Alpes-de-Haute-Provence). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger on the line; no quiet lanes (track 1.8 km, path 1.5 km, gravel track 0.9 km each way). The Col du Labouret is also a road pass (D 900, not on the line): dog note to keep close at the turn. OSM: no sac_scale tags, no mountain_hiking (T2). ' + NORULE,
    startLabel: 'The hamlet of Le Villard (Verdaches), where the GR to Le Vernet passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the hamlet of Le Villard in the commune of Verdaches, where the GR to Le Vernet passes.',
      sequence: 'From Le Villard follow the red-and-white waymarks of the GR along a track for about 1.8 km, up to the Col du Mal Hiver information point (1.8 km). From there a path leads on for about 1.5 km, then from about 3.3 km a gravel track takes you the last 900 m or so to the Col du Labouret (1,240 m), about 4.15 km from the start. Turn round at the Col du Labouret and walk back the same way.',
      switches: 'Track from Le Villard up to the Col du Mal Hiver (1.8 km); path (1.5 km); gravel track to the Col du Labouret (4.15 km); back the same way.'
    },
    routeNumbers: 'From the hamlet of Le Villard, follow the red-and-white waymarks of the GR from La Javie to Le Vernet up the track to the Col du Mal Hiver, then along the path and the gravel track to the Col du Labouret; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR from La Javie to Le Vernet: out to the Col du Labouret and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 8.3 km there and back, 340 m of climb, 3:00 h, between 1,168 m and 1,321 m. No figures are published for this stretch; the stored line is the GR from La Javie to Le Vernet in OpenStreetMap (relation 21382785), walked out to the Col du Labouret and back.',
    photo: null,
    photoWanted: 'the GR track near the Col du Mal Hiver, or the path towards the Col du Labouret',
    shade: 87,
    heat: 'moderate',
    hazards: [FIRE['04'][0]],
    terrainType: 'Tracks and a hill path',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'A track climbs from the hamlet of Le Villard to the Col du Mal Hiver, then a path and a gravel track run on across the hillside to the Col du Labouret. The climbs are gentle to moderately steep, with the high point of about 1,320 m before the Col du Labouret.',
    waterDesc: NO_WATER,
    dogNotes: 'Track and path all the way from the hamlet. The Col du Labouret is also crossed by a road: keep your dog close and on a lead when you reach the col to turn round. ' + DIG,
    tips: 'Start at the hamlet of Le Villard in Verdaches: 8.3 km with 340 m of climb, 3:00 h there and back as measured on the waymarked route. Best from late spring to autumn.',
    desc: 'A there-and-back on the GR from Le Villard in Verdaches, up a track to the Col du Mal Hiver and on by path and gravel track to the Col du Labouret: 8.3 km, 3 h there and back, as measured on the waymarked route.',
    sources: [
      GR_SRC(21382785, JAVIE, 'nwn'),
      `La Routo, stage page La Javie – Le Vernet (the relation’s website): ${JAVIE_WEB}`,
      DIGNE_SRC
    ],
    links: [
      { label: `OpenStreetMap: ${JAVIE}`, url: OSM(21382785) },
      { label: 'La Routo: stage La Javie – Le Vernet', url: JAVIE_WEB },
      DIGNE_LINK
    ],
    line: { guidefile: 'provence-19/gr21382785-1.gpx', km: 8.29, ascent: 340, time: '3:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR dalla frazione di Le Villard a Verdaches, lungo una pista fino al Col du Mal Hiver, poi su un sentiero e una pista ghiaiosa fino al Col du Labouret',
      desc: 'Un andata e ritorno sul GR da Le Villard a Verdaches, su una pista fino al Col du Mal Hiver e avanti per sentiero e pista ghiaiosa fino al Col du Labouret: 8,3 km, 3 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di Le Villard a Verdaches: 8,3 km con 340 m di dislivello, 3:00 h andata e ritorno come misurato sul percorso segnato. Meglio da fine primavera all’autunno.',
      terrainType: 'Piste e un sentiero di collina',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Una pista sale dalla frazione di Le Villard al Col du Mal Hiver, poi un sentiero e una pista ghiaiosa proseguono sul pendio fino al Col du Labouret. Le salite vanno da dolci a moderatamente ripide, con il punto più alto, circa 1.320 m, prima del Col du Labouret.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Pista e sentiero per tutto il percorso dalla frazione. Il Col du Labouret è attraversato anche da una strada: quando arrivi al colle per tornare indietro tieni il cane vicino e al guinzaglio. ' + DIG_IT,
      startLabel: 'La frazione di Le Villard (Verdaches), dove passa il GR per Le Vernet',
      start: 'Parti dalla frazione di Le Villard, nel comune di Verdaches, dove passa il GR per Le Vernet.',
      sequence: 'Da Le Villard segui i segnavia bianco-rossi del GR lungo una pista per circa 1,8 km, fino al punto informazioni Col du Mal Hiver (1,8 km). Da lì un sentiero prosegue per circa 1,5 km, poi da circa 3,3 km una pista ghiaiosa ti porta negli ultimi 900 m circa al Col du Labouret (1.240 m), a circa 4,15 km dalla partenza. Torna indietro dal Col du Labouret per la stessa strada.',
      switches: 'Pista da Le Villard fino al Col du Mal Hiver (1,8 km); sentiero (1,5 km); pista ghiaiosa fino al Col du Labouret (4,15 km); ritorno per la stessa strada.',
      hazards: [FIRE['04'][1]]
    }
  },
];

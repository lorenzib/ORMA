'use strict';
// Provence batch 20, walks-0: GR and GR de Pays day stretches in the Alpilles (the GR from Prat-Peyrot to the Petit
// Lubéron: Saint-Étienne-du-Grès to the Table d'orientation des Baux, the Pas de l'Aigle above Saint-Rémy, Alleins to
// Vernègues), La Routo stage 19 from Seyne to the Col de Bernardez, and the GR de Pays Tours du Haut Verdon from Ondres
// (Thorame-Haute) to the Col du Pré de Thorame, each walked there and back on the same path.
// Written from the b20 fact packets (21 Dec 2026). Shade is a placeholder, patched afterwards by script.

const FIRE = {
  '13': ['From 1 June to 30 September the Bouches-du-Rhône prefecture closes the massifs on high fire-risk days (red): check the next day’s map after 6 pm on risque-prevention-incendie.fr/bouches-du-rhone before you go',
         'Dal 1° giugno al 30 settembre la prefettura delle Bouches-du-Rhône chiude i massicci nei giorni di forte rischio incendi (rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/bouches-du-rhone prima di partire'],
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

const ALPILLES_TIP = 'In summer the Alpilles massif is closed on red fire-risk days.';
const ALPILLES_TIP_IT = 'D’estate il massiccio delle Alpilles è chiuso nei giorni di rischio incendi rosso.';

const DIGNE_SRC = 'Réserve naturelle géologique de Haute-Provence protection perimeter: only taking or damaging fossils, minerals and concretions is banned (DREAL PACA scientific council opinion 2022-05); no rule on dogs';
const DIGNE_LINK = { label: 'DREAL PACA: opinion 2022-05 on the Réserve naturelle géologique de Haute-Provence (PDF)', url: 'https://www.paca.developpement-durable.gouv.fr/IMG/pdf/avis_2022-05_-_reserve_naurelle_-_avant-projet_extention_rnn_geologique_de_haute-provence_v4_signgc.pdf' };
const DIG = 'The walk is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence: don’t let your dog dig, and leave fossils and stones where they lie.';
const DIG_IT = 'Il percorso è nel perimetro di protezione della Réserve naturelle géologique de Haute-Provence: non lasciare scavare il cane e lascia fossili e pietre dove sono.';

const NO_WATER = 'No water point is given for this stretch. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo tratto non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';

// Placeholder: the shade figure and sentence are patched afterwards by script.
const SHADE_TBD = 'Shade has not been measured on this stretch yet.';
const SHADE_TBD_IT = 'L’ombra su questo tratto non è ancora stata misurata.';

const OWNER = '(owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back)';
const NWN = 'network nwn: national GR network, waymarked by the FFRP';
const RWN = 'network rwn: regional GR de Pays route, waymarked by the FFRP';
const GR_SRC = (id, pageName, net) => `OpenStreetMap relation ${id} «${pageName}» (${net === 'rwn' ? RWN : NWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`;
const OSM = id => `https://www.openstreetmap.org/relation/${id}`;
const NORULE = 'No dog rule found for the communes; no board lead rule.';
const NORULE1 = 'No dog rule found for the commune; no board lead rule.';

const shapeNote = (route, dest) => `A there-and-back on one stretch of ${route}: out to ${dest} and back the same way; figures measured by ORMA on the waymarked line.`;
const elevText = (km, up, t, lo, hi, route, id, dest) => `Measured by ORMA on the waymarked route: ${km} km there and back, ${up} m of climb, ${t} h, between ${lo} m and ${hi} m. No figures are published for this stretch; the stored line is ${route} in OpenStreetMap (relation ${id}), walked out to ${dest} and back.`;

// Relation 11867252: a GR stage with no ref or name, from Prat-Peyrot to the Petit Lubéron (its start town is far from these pieces).
const ALP = 'GR, Prat-Peyrot – Petit Lubéron';
const ALP_ROUTE = 'the GR from Prat-Peyrot to the Petit Lubéron';
const ALP_REL = 'OSM relation 11867252, a GR stage with no ref or name from Prat-Peyrot to the Petit Lubéron (network nwn, no osmc:symbol on the stage; red-and-white GR waymarks); the relation’s start town is far from this piece';
// Relation 14261345: La Routo stage 19 (website), no ref or name of its own.
const ROUTO19 = 'GR, Seyne-les-Alpes – Vallon du Laverq';
const ROUTO19_ROUTE = 'the GR from Seyne-les-Alpes to the Vallon du Laverq (La Routo, stage 19)';
const ROUTO19_WEB = 'https://larouto.eu/etape-19-seyne-les-alpes-vallon-du-laverq';
// Relation 6289126: a yellow-and-red GR de Pays with no name, ref, from or to; its only parent in OSM is the
// superroute 19867985 «Tours du Haut Verdon» (rwn, operator FFRP).
const HV = 'GR de Pays, Tours du Haut Verdon';
const HV_ROUTE = 'the GR de Pays Tours du Haut Verdon';

module.exports = [
  // ---------------------------------------------------------------- gr11867252-10
  {
    id: 'provence-table-d-orientation-des-baux-mas-de-pommet',
    key: 'gr11867252-10',
    osmRelation: 11867252,
    name: 'Table d’orientation des Baux from Mas de Pommet',
    slug: 'table-d-orientation-des-baux-from-mas-de-pommet',
    itName: 'Table d’orientation des Baux da Mas de Pommet',
    gloss: 'a long there-and-back in the Alpilles on the GR, from the Mas de Pommet car park in Saint-Étienne-du-Grès along forest tracks past the Roche percée to the Table d’orientation des Baux',
    pageName: ALP,
    page: OSM(11867252),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${ALP}» · FFRP (réseau GR) · OpenStreetMap relation 11867252`,
    area: 'Mas de Pommet – Roche percée – Table d’orientation des Baux (Saint-Étienne-du-Grès, Les Baux-de-Provence)',
    km1: 14.9,
    distance: 14.9,
    elevation: 205,
    hours: '4.25',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): ' + ALP_REL + '. Cut from the Mas de Pommet car park to the Table d’orientation des Baux (7.44 km one way; the viewpoint is about 40 m off the line); no figures are published, so the 14.9 km, 205 m and 4:15 h are measured by ORMA, between 67 m and 253 m. Communes: Saint-Étienne-du-Grès and Les Baux-de-Provence (Bouches-du-Rhône). Protected areas: none on the line. Roads: 86 m of tertiary or bigger counting both ways; quiet lanes 6% (about 400 m of asphalt service lane at the end, each way); the rest is track (7.0 km one way). OSM: no sac_scale tags, no mountain_hiking (T2). Alpilles massif: closed on red fire-risk days in summer (FIRE 13 line). ' + NORULE,
    startLabel: 'The Mas de Pommet car park (Saint-Étienne-du-Grès), where the GR passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Mas de Pommet car park in Saint-Étienne-du-Grès, at the northern foot of the Alpilles.',
      sequence: 'From the Mas de Pommet car park follow the red-and-white waymarks of the GR along a compacted track for about 1.4 km, then another track for about 1.5 km. From about 2.95 km a long earth track runs on for about 4 km. At about 7.05 km an asphalt service lane takes you the last 400 m or so, past the Roche percée rock (7.3 km), to the Table d’orientation des Baux, about 7.4 km from the start. Turn round at the Table d’orientation des Baux and walk back the same way.',
      switches: 'Compacted track (1.4 km); track (to about 2.95 km); earth track (about 4 km); asphalt service lane past the Roche percée (7.3 km) to the Table d’orientation des Baux (7.4 km); back the same way.'
    },
    routeNumbers: 'From the Mas de Pommet car park, follow the red-and-white waymarks of the GR along the tracks through the Alpilles, then up the last lane past the Roche percée to the Table d’orientation des Baux; come back the same way.',
    shapeNote: shapeNote(ALP_ROUTE, 'the Table d’orientation des Baux'),
    elevationText: elevText(14.9, 205, '4:15', 67, 253, ALP_ROUTE, 11867252, 'the Table d’orientation des Baux'),
    photo: null,
    photoWanted: 'the GR track through the Alpilles, or the view from the Table d’orientation des Baux',
    shade: 35,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      'The last 400 m or so to the viewpoint, each way, are on an asphalt service lane: keep your dog on a lead there and watch for cars'
    ],
    terrainType: 'Forest tracks in the Alpilles',
    shadeDesc: "Partly shaded: about 35% of the way runs through woodland, the rest is open",
    terrainDesc: 'A long, gentle walk across the Alpilles on tracks, from the plain at Saint-Étienne-du-Grès to the heights above Les Baux-de-Provence. The way rises slowly, about 205 m of climb in all, and ends on a short lane past the Roche percée at the Table d’orientation des Baux.',
    waterDesc: NO_WATER,
    dogNotes: 'Tracks almost all the way, with only a short lane at the end. The walk is long, nearly 15 km, and dry: carry plenty of water and let your dog rest in the shade on the way.',
    tips: 'Start at the Mas de Pommet car park: 14.9 km with 205 m of climb, 4:15 h there and back as measured on the waymarked route. ' + ALPILLES_TIP + ' Best from autumn to spring.',
    desc: 'A long there-and-back in the Alpilles on the GR, from the Mas de Pommet car park along tracks past the Roche percée to the Table d’orientation des Baux: 14.9 km, 4:15 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(11867252, ALP, 'nwn')],
    links: [{ label: `OpenStreetMap: ${ALP}`, url: OSM(11867252) }],
    line: { guidefile: 'provence-20/gr11867252-10.gpx', km: 14.89, ascent: 205, time: '4:15', thereAndBack: true },
    it: {
      gloss: 'un lungo andata e ritorno nelle Alpilles sul GR, dal parcheggio del Mas de Pommet a Saint-Étienne-du-Grès lungo piste forestali oltre la Roche percée fino alla Table d’orientation des Baux',
      desc: 'Un lungo andata e ritorno nelle Alpilles sul GR, dal parcheggio del Mas de Pommet lungo piste oltre la Roche percée fino alla Table d’orientation des Baux: 14,9 km, 4:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio del Mas de Pommet: 14,9 km con 205 m di dislivello, 4:15 h andata e ritorno come misurato sul percorso segnato. ' + ALPILLES_TIP_IT + ' Meglio dall’autunno alla primavera.',
      terrainType: 'Piste forestali nelle Alpilles',
      shadeDesc: "In parte all’ombra: circa il 35% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Un percorso lungo e facile attraverso le Alpilles su piste, dalla pianura di Saint-Étienne-du-Grès fino alle alture sopra Les Baux-de-Provence. Il percorso sale piano, circa 205 m di dislivello in tutto, e finisce su una breve stradina oltre la Roche percée alla Table d’orientation des Baux.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Piste quasi per tutto il percorso, con solo una breve stradina alla fine. Il percorso è lungo, quasi 15 km, e secco: porta molta acqua e fai riposare il cane all’ombra lungo la strada.',
      startLabel: 'Il parcheggio del Mas de Pommet (Saint-Étienne-du-Grès), dove passa il GR',
      start: 'Parti dal parcheggio del Mas de Pommet a Saint-Étienne-du-Grès, ai piedi del versante nord delle Alpilles.',
      sequence: 'Dal parcheggio del Mas de Pommet segui i segnavia bianco-rossi del GR lungo una pista battuta per circa 1,4 km, poi un’altra pista per circa 1,5 km. Da circa 2,95 km una lunga pista in terra prosegue per circa 4 km. A circa 7,05 km una stradina asfaltata di servizio ti porta negli ultimi 400 m circa, oltre la roccia della Roche percée (7,3 km), fino alla Table d’orientation des Baux, a circa 7,4 km dalla partenza. Alla Table d’orientation des Baux torna indietro per la stessa strada.',
      switches: 'Pista battuta (1,4 km); pista (fino a circa 2,95 km); pista in terra (circa 4 km); stradina asfaltata di servizio oltre la Roche percée (7,3 km) fino alla Table d’orientation des Baux (7,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        'Gli ultimi 400 m circa fino al punto panoramico, in andata e al ritorno, sono su una stradina asfaltata di servizio: lì tieni il cane al guinzaglio e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- gr11867252-23
  {
    id: 'provence-chapelle-romane-du-cimetiere-alleins',
    key: 'gr11867252-23',
    osmRelation: 11867252,
    name: 'Chapelle romane du Cimetière from Alleins',
    slug: 'chapelle-romane-du-cimetiere-from-alleins',
    itName: 'Chapelle romane du Cimetière da Alleins',
    gloss: 'a there-and-back on the GR from a car park in Alleins, up a hill path and tracks over the ruins of Le Vieux Vernègues and down the Chemin des Veaux to the Chapelle romane du Cimetière',
    pageName: ALP,
    page: OSM(11867252),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${ALP}» · FFRP (réseau GR) · OpenStreetMap relation 11867252`,
    area: 'Alleins – Chemin du Clau – Le Vieux Vernègues – Chemin des Veaux – Chapelle romane du Cimetière (Alleins, Vernègues)',
    km1: 10.1,
    distance: 10.1,
    elevation: 319,
    hours: '3.25',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): ' + ALP_REL + '. Cut from a car park about 300 m from the village of Alleins, over the hilltop ruins of Le Vieux Vernègues, to the Chapelle romane du Cimetière (mapped as a ruin; 5.04 km one way); no figures are published, so the 10.1 km, 319 m and 3:15 h are measured by ORMA, between 158 m and 368 m. Communes: Alleins and Vernègues (Bouches-du-Rhône). Protected areas: none on the line. Roads: 241 m of tertiary or bigger counting both ways (the last 120 m to the chapel, on the Embranchement d’Alleins, each way); quiet lanes 15% (about 200 m of village lanes at the start and the Route du Clau, 430 m, each way); the rest is path (1.8 km) and tracks. Nature check: not a village-to-village lane walk; the way is a hill path and tracks over the Vieux Vernègues hill. OSM: no sac_scale tags, no mountain_hiking (T2). Alpilles side: FIRE 13 line. ' + NORULE,
    startLabel: 'A car park on the edge of the village of Alleins, where the GR passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park about 300 m from the village of Alleins, where the GR passes.',
      sequence: 'From the car park follow the red-and-white waymarks of the GR along the Chemin du Petit Saint-Anne and the Chemin de Saint-Symphorien, two short village lanes (about 200 m). At about 0.2 km a path leaves the lanes and climbs for about 1.7 km. At about 1.9 km a short track leads to the Route du Clau, a quiet lane, which you follow for about 430 m. At about 2.5 km take the Chemin du Clau, a track, and keep on tracks to the Embranchement du Vieux Vernègues (3.3 km), by the ruins of Le Vieux Vernègues on the hilltop. Carry on past the Les 4 Saisons artwork (3.4 km) and the Le Repaire restaurant (3.5 km), along the Chemin de Tres Moulin, then down the Chemin des Veaux, a rocky then plain track, for about 1.1 km from 3.7 km. At about 4.85 km a short path brings you to the Embranchement d’Alleins road: follow it for the last 120 m to the Chapelle romane du Cimetière, about 5 km from the start. Turn round at the chapel and walk back the same way.',
      switches: 'Village lanes (0.2 km); path up the hill (to 1.9 km); Route du Clau lane (2.05 to 2.5 km); Chemin du Clau and tracks to Le Vieux Vernègues (3.3 km); Chemin de Tres Moulin and Chemin des Veaux tracks (3.5 to 4.85 km); short path and 120 m of road to the Chapelle romane du Cimetière (5 km); back the same way.'
    },
    routeNumbers: 'From the car park in Alleins, follow the red-and-white waymarks of the GR up the hill path and along the Route du Clau and the tracks to Le Vieux Vernègues, then down the Chemin des Veaux to the Chapelle romane du Cimetière; come back the same way.',
    shapeNote: shapeNote(ALP_ROUTE, 'the Chapelle romane du Cimetière'),
    elevationText: elevText(10.1, 319, '3:15', 158, 368, ALP_ROUTE, 11867252, 'the Chapelle romane du Cimetière'),
    photo: null,
    photoWanted: 'the ruins of Le Vieux Vernègues on the hilltop, or the GR path climbing from Alleins',
    shade: 28,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      'There are village lanes at the start, the Route du Clau (about 430 m) and 120 m of road just before the chapel, each way: keep your dog on a lead there and watch for cars'
    ],
    terrainType: 'Hill path and tracks',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 30% of it",
    terrainDesc: 'A path climbs from the edge of Alleins into the hills, then tracks lead over the hilltop with the ruins of Le Vieux Vernègues, the high point at about 370 m. From there the rocky Chemin des Veaux drops to the Chapelle romane du Cimetière, an old Romanesque chapel by the road.',
    waterDesc: NO_WATER,
    dogNotes: 'Most of the way is path and track, but there are short lanes and a stretch of road at both ends: keep your dog on a lead there. The Chemin des Veaux is rocky for about 700 m and gets hot in the sun.',
    tips: 'Start at the car park by the village of Alleins: 10.1 km with 319 m of climb, 3:15 h there and back as measured on the waymarked route. Best from autumn to spring.',
    desc: 'A there-and-back on the GR from Alleins, up a hill path and over the ruins of Le Vieux Vernègues to the Chapelle romane du Cimetière: 10.1 km, 3:15 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(11867252, ALP, 'nwn')],
    links: [{ label: `OpenStreetMap: ${ALP}`, url: OSM(11867252) }],
    line: { guidefile: 'provence-20/gr11867252-23.gpx', km: 10.08, ascent: 319, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR da un parcheggio di Alleins, su per un sentiero di collina e piste oltre i ruderi di Le Vieux Vernègues e giù per il Chemin des Veaux fino alla Chapelle romane du Cimetière',
      desc: 'Un andata e ritorno sul GR da Alleins, su per un sentiero di collina e oltre i ruderi di Le Vieux Vernègues fino alla Chapelle romane du Cimetière: 10,1 km, 3:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino al paese di Alleins: 10,1 km con 319 m di dislivello, 3:15 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera.',
      terrainType: 'Sentiero di collina e piste',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 30%",
      terrainDesc: 'Un sentiero sale dal margine di Alleins verso le colline, poi delle piste passano sulla cima con i ruderi di Le Vieux Vernègues, il punto più alto a circa 370 m. Da lì il Chemin des Veaux, roccioso, scende alla Chapelle romane du Cimetière, una vecchia cappella romanica vicino alla strada.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Gran parte del percorso è su sentiero e pista, ma a entrambe le estremità ci sono brevi stradine e un tratto di strada: lì tieni il cane al guinzaglio. Il Chemin des Veaux è roccioso per circa 700 m e al sole scotta.',
      startLabel: 'Un parcheggio al margine del paese di Alleins, dove passa il GR',
      start: 'Parti dal parcheggio a circa 300 m dal paese di Alleins, dove passa il GR.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR lungo il Chemin du Petit Saint-Anne e il Chemin de Saint-Symphorien, due brevi stradine del paese (circa 200 m). A circa 0,2 km un sentiero lascia le stradine e sale per circa 1,7 km. A circa 1,9 km una breve pista porta alla Route du Clau, una stradina tranquilla, che segui per circa 430 m. A circa 2,5 km prendi il Chemin du Clau, una pista, e resta sulle piste fino all’Embranchement du Vieux Vernègues (3,3 km), vicino ai ruderi di Le Vieux Vernègues in cima alla collina. Prosegui oltre l’opera d’arte Les 4 Saisons (3,4 km) e il ristorante Le Repaire (3,5 km), lungo il Chemin de Tres Moulin, poi giù per il Chemin des Veaux, una pista prima rocciosa poi normale, per circa 1,1 km da 3,7 km. A circa 4,85 km un breve sentiero ti porta sulla strada Embranchement d’Alleins: seguila per gli ultimi 120 m fino alla Chapelle romane du Cimetière, a circa 5 km dalla partenza. Alla cappella torna indietro per la stessa strada.',
      switches: 'Stradine del paese (0,2 km); sentiero in salita sulla collina (fino a 1,9 km); stradina Route du Clau (da 2,05 a 2,5 km); Chemin du Clau e piste fino a Le Vieux Vernègues (3,3 km); piste Chemin de Tres Moulin e Chemin des Veaux (da 3,5 a 4,85 km); breve sentiero e 120 m di strada fino alla Chapelle romane du Cimetière (5 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        'All’inizio ci sono stradine del paese, poi la Route du Clau (circa 430 m) e 120 m di strada poco prima della cappella, in andata e al ritorno: lì tieni il cane al guinzaglio e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- gr11867252-9
  {
    id: 'provence-pas-de-l-aigle-romanin',
    key: 'gr11867252-9',
    osmRelation: 11867252,
    name: 'Pas de l’Aigle from the Château de Romanin',
    slug: 'pas-de-l-aigle-from-chateau-de-romanin',
    itName: 'Pas de l’Aigle dal Château de Romanin',
    gloss: 'a short there-and-back in the Alpilles on the GR, from the car park near the Château de Romanin along a gravel mountain path over the Col de Vallongue to the Pas de l’Aigle',
    pageName: ALP,
    page: OSM(11867252),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${ALP}» · FFRP (réseau GR) · OpenStreetMap relation 11867252`,
    area: 'Col de Vallongue – Pas de l’Aigle (Saint-Rémy-de-Provence)',
    km1: 6.3,
    distance: 6.3,
    elevation: 228,
    hours: '2.25',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): ' + ALP_REL + '. Cut from a car park in the Alpilles (Saint-Rémy-de-Provence; about 215 m from the Château de Romanin) over the Col de Vallongue to the Pas de l’Aigle (3.14 km one way); no figures are published, so the 6.3 km, 228 m and 2:15 h are measured by ORMA, between 156 m and 358 m. Commune: Saint-Rémy-de-Provence (Bouches-du-Rhône). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; no quiet lanes; the whole line is one gravel path. OSM: mountain_hiking (T2) 3,143 m one way, about 6.3 km both ways → caution line. Alpilles massif: closed on red fire-risk days in summer (FIRE 13 line). ' + NORULE1,
    startLabel: 'The car park about 200 m from the Château de Romanin (Saint-Rémy-de-Provence), about 400 m before the Col de Vallongue on the GR',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park about 200 m from the Château de Romanin, in the commune of Saint-Rémy-de-Provence, where the GR leaves for the Col de Vallongue.',
      sequence: 'From the car park follow the red-and-white waymarks of the GR along a gravel mountain path. At about 0.4 km you cross the Col de Vallongue; keep on the same path for about 2.75 km more to the Pas de l’Aigle, a saddle about 3.1 km from the start. Turn round at the Pas de l’Aigle and walk back the same way.',
      switches: 'Gravel mountain path to the Col de Vallongue (0.4 km); same path to the Pas de l’Aigle (3.1 km); back the same way.'
    },
    routeNumbers: 'From the car park in the Alpilles, follow the red-and-white waymarks of the GR along the gravel path over the Col de Vallongue and on to the Pas de l’Aigle; come back the same way.',
    shapeNote: shapeNote(ALP_ROUTE, 'the Pas de l’Aigle'),
    elevationText: elevText(6.3, 228, '2:15', 156, 358, ALP_ROUTE, 11867252, 'the Pas de l’Aigle'),
    photo: null,
    photoWanted: 'the GR path at the Col de Vallongue or the Pas de l’Aigle, with the limestone ridges of the Alpilles',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      T2('6.3', ', the whole way, on gravel')
    ],
    terrainType: 'Gravel mountain path',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'A short walk in the hills of the Alpilles on one gravel path, mapped as a mountain path. It crosses the Col de Vallongue soon after the start and runs on over the slopes to the Pas de l’Aigle, a saddle in the ridges.',
    waterDesc: NO_WATER,
    dogNotes: 'No road at all on this stretch, only one path from the car park, but the gravel is loose and the ground stony: keep your dog close on the steeper bits.',
    tips: 'Start at the car park near the Château de Romanin, Saint-Rémy-de-Provence: 6.3 km with 228 m of climb, 2:15 h there and back as measured on the waymarked route. ' + ALPILLES_TIP + ' Best from autumn to spring.',
    desc: 'A short there-and-back in the Alpilles on the GR, along a gravel mountain path over the Col de Vallongue to the Pas de l’Aigle: 6.3 km, 2:15 h there and back, as measured on the waymarked route.',
    sources: [GR_SRC(11867252, ALP, 'nwn')],
    links: [{ label: `OpenStreetMap: ${ALP}`, url: OSM(11867252) }],
    line: { guidefile: 'provence-20/gr11867252-9.gpx', km: 6.29, ascent: 228, time: '2:15', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno nelle Alpilles sul GR, dal parcheggio vicino al Château de Romanin lungo un sentiero di montagna in ghiaia oltre il Col de Vallongue fino al Pas de l’Aigle',
      desc: 'Un breve andata e ritorno nelle Alpilles sul GR, lungo un sentiero di montagna in ghiaia oltre il Col de Vallongue fino al Pas de l’Aigle: 6,3 km, 2:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino al Château de Romanin, a Saint-Rémy-de-Provence: 6,3 km con 228 m di dislivello, 2:15 h andata e ritorno come misurato sul percorso segnato. ' + ALPILLES_TIP_IT + ' Meglio dall’autunno alla primavera.',
      terrainType: 'Sentiero di montagna in ghiaia',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Un percorso breve sulle colline delle Alpilles su un unico sentiero in ghiaia, segnato come sentiero di montagna. Passa il Col de Vallongue poco dopo la partenza e prosegue sui pendii fino al Pas de l’Aigle, una sella tra le creste.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Nessuna strada su questo tratto, solo un sentiero dal parcheggio, ma la ghiaia è smossa e il fondo sassoso: nei punti più ripidi tieni il cane vicino.',
      startLabel: 'Il parcheggio a circa 200 m dal Château de Romanin (Saint-Rémy-de-Provence), circa 400 m prima del Col de Vallongue sul GR',
      start: 'Parti dal parcheggio a circa 200 m dal Château de Romanin, nel comune di Saint-Rémy-de-Provence, da cui il GR parte verso il Col de Vallongue.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR lungo un sentiero di montagna in ghiaia. A circa 0,4 km passi il Col de Vallongue; resta sullo stesso sentiero per circa altri 2,75 km fino al Pas de l’Aigle, una sella a circa 3,1 km dalla partenza. Al Pas de l’Aigle torna indietro per la stessa strada.',
      switches: 'Sentiero di montagna in ghiaia fino al Col de Vallongue (0,4 km); stesso sentiero fino al Pas de l’Aigle (3,1 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        T2_IT('6,3', ', per tutto il percorso, su ghiaia')
      ]
    }
  },
  // ---------------------------------------------------------------- gr14261345-0
  {
    id: 'provence-col-de-bernardez-seyne',
    key: 'gr14261345-0',
    osmRelation: 14261345,
    name: 'Col de Bernardez from the Maison forestière de Bellevue',
    slug: 'col-de-bernardez-from-maison-forestiere-de-bellevue',
    itName: 'Col de Bernardez dalla Maison forestière de Bellevue',
    gloss: 'a summer there-and-back on La Routo from the car park by the Maison forestière de Bellevue above Seyne, up paths and a track past La Chaumasse and a long mountain path past the La Chandelette spring to the Col de Bernardez',
    pageName: ROUTO19,
    page: ROUTO19_WEB,
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${ROUTO19}» · FFRP (réseau GR) · OpenStreetMap relation 14261345`,
    area: 'Maison forestière de Bellevue – La Chaumasse – La Chandelette – Col de Bernardez (Seyne)',
    km1: 9.6,
    distance: 9.6,
    elevation: 726,
    hours: '5',
    comment: 'GR stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 14261345, a GR stage with no ref or name from Seyne-les-Alpes to the Vallon du Laverq (network nwn), whose website is the La Routo stage 19 page; cut from the car park by the Maison forestière de Bellevue to the Col de Bernardez (2,304 m; 4.82 km one way). The relation’s 21.6 km and 8:10 h are for the whole stage, not this piece, so the 9.6 km, 726 m and 5:00 h are measured by ORMA, between 1,602 m and 2,292 m. Commune: Seyne (Alpes-de-Haute-Provence). Protected area: the whole line is in the protection perimeter of the Réserve naturelle géologique de Haute-Provence (fossils only, no dog rule). Roads: 0 m of tertiary or bigger; quiet lanes about 1%; path 1.2 km, track 0.6 km and mountain path 2.95 km one way. OSM: mountain_hiking (T2) 2,954 m one way, about 5.9 km both ways → caution line. The relation’s description warns of snow on the col until June that can make the crossing dangerous or impassable → summer walk, July to October, and a snow hazard line. Its second description says a flock is at the Col de Bernardez in August and asks walkers to avoid bringing a dog then, or else keep it on a lead → patou line and dog note (route advice, not an order). ' + NORULE1,
    startLabel: 'The car park by the Maison forestière de Bellevue (Seyne), where La Routo leaves for the Col de Bernardez',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Maison forestière de Bellevue information point, above Seyne.',
      sequence: 'From the car park by the Maison forestière de Bellevue follow the red-and-white waymarks of the GR (La Routo) along a path for about 900 m. At about 0.95 km a track takes over for about 600 m, up to the La Chaumasse information point (1.5 km). From there a path goes on for about 300 m, and at about 1.85 km the mountain path starts: it climbs for about 2.95 km, past the La Chandelette spring (3.2 km), to the Col de Bernardez (2,304 m), about 4.8 km from the start. Turn round at the Col de Bernardez and walk back the same way.',
      switches: 'Path from the Maison forestière de Bellevue (to about 0.95 km); track to La Chaumasse (1.5 km); path (to 1.85 km); mountain path past La Chandelette (3.2 km) to the Col de Bernardez (4.8 km); back the same way.'
    },
    routeNumbers: 'From the car park by the Maison forestière de Bellevue, follow the red-and-white waymarks of the GR from Seyne-les-Alpes to the Vallon du Laverq (La Routo) up the path and track to La Chaumasse, then up the mountain path past La Chandelette to the Col de Bernardez; come back the same way.',
    shapeNote: shapeNote(ROUTO19_ROUTE, 'the Col de Bernardez'),
    elevationText: elevText(9.6, 726, '5:00', 1602, 2292, ROUTO19_ROUTE, 14261345, 'the Col de Bernardez'),
    photo: null,
    photoWanted: 'the mountain path above La Chandelette, or the open slopes at the Col de Bernardez',
    shade: 46,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      'Snow can lie on the Col de Bernardez until June and make the crossing dangerous or even impassable, as the route’s own description warns: walk it from July to October only',
      PATOU[0],
      T2('5.9', ' on the climb from La Chaumasse to the col')
    ],
    terrainType: 'Paths, a track and a high mountain path',
    shadeDesc: "Partly shaded: about 45% of the way runs through woodland, the rest is open",
    terrainDesc: 'Paths and a track lead up from the Maison forestière de Bellevue to La Chaumasse, then a long mountain path climbs steadily past the La Chandelette spring to the Col de Bernardez at 2,304 m. It is a steep walk, about 690 m of height gain in under 5 km.',
    waterDesc: 'OpenStreetMap shows a spring, La Chandelette, by the path at about 3.2 km; no water point is given by the route, so don’t count on it. Bring water and a bowl for your dog.',
    dogNotes: 'A flock is at the Col de Bernardez in August: the route’s own description asks walkers to avoid bringing a dog then, or else to keep it on a lead. The climb is long and steep, so give your dog rests on the way up. ' + DIG,
    tips: 'Start at the car park by the Maison forestière de Bellevue above Seyne: 9.6 km with 726 m of climb, 5:00 h there and back as measured on the waymarked route. Walk it from July to October, when the col is clear of snow.',
    desc: 'A summer there-and-back on La Routo from the Maison forestière de Bellevue above Seyne, up paths and a long mountain path past La Chandelette to the Col de Bernardez: 9.6 km, 5 h there and back, as measured on the waymarked route.',
    season: { months: [7, 8, 9, 10], source: { label: 'OpenStreetMap relation 14261345 (La Routo, Seyne-les-Alpes – Vallon du Laverq), description: «risque d’enneigement jusqu’au mois de juin rendant le passage du col dangereux voire impraticable»', url: OSM(14261345), accessedAt: '2026-12-21' } },
    sources: [
      GR_SRC(14261345, ROUTO19, 'nwn'),
      `La Routo, stage page Seyne-les-Alpes – Vallon du Laverq (the relation’s website): ${ROUTO19_WEB}`,
      'OpenStreetMap relation 14261345, description: snow risk on the col until June, making the crossing dangerous or impassable; description:1: flock at the Col de Bernardez in August, «Evitez de randonner avec votre chien, le cas échéant, tenez-le en laisse» (route advice)',
      DIGNE_SRC
    ],
    links: [
      { label: `OpenStreetMap: ${ROUTO19}`, url: OSM(14261345) },
      { label: 'La Routo: stage Seyne-les-Alpes – Vallon du Laverq', url: ROUTO19_WEB },
      DIGNE_LINK
    ],
    line: { guidefile: 'provence-20/gr14261345-0.gpx', km: 9.64, ascent: 726, time: '5:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno estivo sulla Routo dal parcheggio vicino alla Maison forestière de Bellevue sopra Seyne, su per sentieri e una pista oltre La Chaumasse e un lungo sentiero di montagna oltre la sorgente La Chandelette fino al Col de Bernardez',
      desc: 'Un andata e ritorno estivo sulla Routo dalla Maison forestière de Bellevue sopra Seyne, su per sentieri e un lungo sentiero di montagna oltre La Chandelette fino al Col de Bernardez: 9,6 km, 5 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino alla Maison forestière de Bellevue sopra Seyne: 9,6 km con 726 m di dislivello, 5:00 h andata e ritorno come misurato sul percorso segnato. Percorrilo da luglio a ottobre, quando il colle è libero dalla neve.',
      terrainType: 'Sentieri, una pista e un sentiero d’alta montagna',
      shadeDesc: "In parte all’ombra: circa il 45% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Sentieri e una pista salgono dalla Maison forestière de Bellevue fino a La Chaumasse, poi un lungo sentiero di montagna sale costante oltre la sorgente La Chandelette fino al Col de Bernardez a 2.304 m. È un percorso ripido, circa 690 m di dislivello in meno di 5 km.',
      waterDesc: 'OpenStreetMap indica una sorgente, La Chandelette, vicino al sentiero a circa 3,2 km; il percorso non indica punti acqua, quindi non contarci. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Ad agosto c’è un gregge al Col de Bernardez: la descrizione del percorso chiede di evitare di portare il cane in quel periodo, o altrimenti di tenerlo al guinzaglio. La salita è lunga e ripida: fai fare delle pause al cane lungo la strada. ' + DIG_IT,
      startLabel: 'Il parcheggio vicino alla Maison forestière de Bellevue (Seyne), da cui la Routo parte verso il Col de Bernardez',
      start: 'Parti dal parcheggio vicino al punto informazioni Maison forestière de Bellevue, sopra Seyne.',
      sequence: 'Dal parcheggio vicino alla Maison forestière de Bellevue segui i segnavia bianco-rossi del GR (la Routo) lungo un sentiero per circa 900 m. A circa 0,95 km prosegui su una pista per circa 600 m, fino al punto informazioni La Chaumasse (1,5 km). Da lì un sentiero continua per circa 300 m, e a circa 1,85 km comincia il sentiero di montagna: sale per circa 2,95 km, oltre la sorgente La Chandelette (3,2 km), fino al Col de Bernardez (2.304 m), a circa 4,8 km dalla partenza. Al Col de Bernardez torna indietro per la stessa strada.',
      switches: 'Sentiero dalla Maison forestière de Bellevue (fino a circa 0,95 km); pista fino a La Chaumasse (1,5 km); sentiero (fino a 1,85 km); sentiero di montagna oltre La Chandelette (3,2 km) fino al Col de Bernardez (4,8 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        'La neve può restare sul Col de Bernardez fino a giugno e rendere il passaggio pericoloso o addirittura impraticabile, come avverte la descrizione del percorso: percorrilo solo da luglio a ottobre',
        PATOU[1],
        T2_IT('5,9', ' nella salita da La Chaumasse al colle')
      ]
    }
  },
  // ---------------------------------------------------------------- gr6289126-0
  {
    id: 'provence-col-du-pre-de-thorame-ondres',
    key: 'gr6289126-0',
    osmRelation: 6289126,
    name: 'Col du Pré de Thorame from Ondres',
    slug: 'col-du-pre-de-thorame-from-ondres',
    itName: 'Col du Pré de Thorame da Ondres',
    gloss: 'a there-and-back on the yellow-and-red GR de Pays from the hamlet of Ondres in Thorame-Haute, along the Chemin de Ondres and a long hill path to the Col du Pré de Thorame',
    pageName: HV,
    page: OSM(6289126),
    loop: true,
    shape: 'out-and-back',
    quote: `Itinéraire balisé «${HV}» · FFRP (réseau GR de Pays) · OpenStreetMap relation 6289126`,
    area: 'Ondres – Le Pré de Thorame – Col du Pré de Thorame (Thorame-Haute)',
    km1: 9.8,
    distance: 9.8,
    elevation: 567,
    hours: '4.25',
    comment: 'GR de Pays stage as a there-and-back (owner rule: a single stage of a multi-day route is walked as a same-path out-and-back): OSM relation 6289126, a regional route with no name, ref, from or to (network rwn, colour yellow-red, osmc:symbol yellow-over-red); its only parent in OpenStreetMap is the superroute 19867985 «Tours du Haut Verdon» (rwn, operator FFRP), so the page name uses that. Cut from the car park by the Ondres information point, about 290 m from the hamlet of Ondres, to the Col du Pré de Thorame (1,778 m; 4.92 km one way); no figures are published, so the 9.8 km, 567 m and 4:15 h are measured by ORMA, between 1,295 m and 1,782 m. Commune: Thorame-Haute (Alpes-de-Haute-Provence). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; no quiet lanes; track 0.5 km, path 4.0 km, track 0.4 km one way. OSM: no sac_scale tags, no mountain_hiking (T2). Open high ground up to the pasture col at about 1,780 m → patou line. ' + NORULE1,
    startLabel: 'The car park by the Ondres information point (Thorame-Haute), where the GR de Pays passes',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Ondres information point, near the hamlet of Ondres in Thorame-Haute.',
      sequence: 'From the Ondres information point follow the yellow-and-red waymarks of the GR de Pays along the Chemin de Ondres, a track, for about 500 m. At about 0.5 km a path takes over and climbs for about 4 km. At about 4.5 km a track leads the last 400 m or so to the Le Pré de Thorame information point (1,779 m) and the Col du Pré de Thorame, about 4.9 km from the start. Turn round at the Col du Pré de Thorame and walk back the same way.',
      switches: 'Chemin de Ondres track (0.5 km); path up for about 4 km; track to Le Pré de Thorame and the Col du Pré de Thorame (4.9 km); back the same way.'
    },
    routeNumbers: 'From the car park at Ondres, follow the yellow-and-red waymarks of the GR de Pays Tours du Haut Verdon along the Chemin de Ondres, then up the long path and the last track to the Col du Pré de Thorame; come back the same way.',
    shapeNote: shapeNote(HV_ROUTE, 'the Col du Pré de Thorame'),
    elevationText: elevText(9.8, 567, '4:15', 1295, 1782, HV_ROUTE, 6289126, 'the Col du Pré de Thorame'),
    photo: null,
    photoWanted: 'the GR de Pays path on the climb from Ondres, or the meadow at the Col du Pré de Thorame',
    shade: 30,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      PATOU[0]
    ],
    terrainType: 'Track and a long hill path',
    shadeDesc: "Partly shaded: about 30% of the way runs through woodland, the rest is open",
    terrainDesc: 'From the hamlet of Ondres in the upper Verdon valley a track and then a long path climb steadily to the Col du Pré de Thorame at 1,778 m. The climb is moderately steep, about 490 m in 5 km.',
    waterDesc: NO_WATER,
    dogNotes: 'No road on the way: track and path from Ondres to the col. Flocks may graze on the high ground near the col in summer, so keep your dog close there.',
    tips: 'Start at the car park by the Ondres information point in Thorame-Haute: 9.8 km with 567 m of climb, 4:15 h there and back as measured on the waymarked route. Best from late spring to autumn.',
    desc: 'A there-and-back on the GR de Pays Tours du Haut Verdon from Ondres in Thorame-Haute, up a long hill path to the Col du Pré de Thorame: 9.8 km, 4:15 h there and back, as measured on the waymarked route.',
    sources: [
      GR_SRC(6289126, HV, 'rwn') + '; its parent in OpenStreetMap is the superroute 19867985 «Tours du Haut Verdon» (operator FFRP)'
    ],
    links: [{ label: `OpenStreetMap: ${HV}`, url: OSM(6289126) }],
    line: { guidefile: 'provence-20/gr6289126-0.gpx', km: 9.84, ascent: 567, time: '4:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR de Pays giallo-rosso dalla frazione di Ondres a Thorame-Haute, lungo il Chemin de Ondres e un lungo sentiero di collina fino al Col du Pré de Thorame',
      desc: 'Un andata e ritorno sul GR de Pays Tours du Haut Verdon da Ondres a Thorame-Haute, su per un lungo sentiero di collina fino al Col du Pré de Thorame: 9,8 km, 4:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino al punto informazioni di Ondres a Thorame-Haute: 9,8 km con 567 m di dislivello, 4:15 h andata e ritorno come misurato sul percorso segnato. Meglio da fine primavera all’autunno.',
      terrainType: 'Pista e un lungo sentiero di collina',
      shadeDesc: "In parte all’ombra: circa il 30% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Dalla frazione di Ondres, nell’alta valle del Verdon, una pista e poi un lungo sentiero salgono costanti fino al Col du Pré de Thorame a 1.778 m. La salita è moderatamente ripida, circa 490 m in 5 km.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Nessuna strada lungo il percorso: pista e sentiero da Ondres fino al colle. D’estate sui pascoli alti vicino al colle possono esserci greggi, quindi lì tieni il cane vicino.',
      startLabel: 'Il parcheggio vicino al punto informazioni di Ondres (Thorame-Haute), dove passa il GR de Pays',
      start: 'Parti dal parcheggio vicino al punto informazioni di Ondres, vicino alla frazione di Ondres a Thorame-Haute.',
      sequence: 'Dal punto informazioni di Ondres segui i segnavia giallo-rossi del GR de Pays lungo il Chemin de Ondres, una pista, per circa 500 m. A circa 0,5 km comincia un sentiero che sale per circa 4 km. A circa 4,5 km una pista porta negli ultimi 400 m circa al punto informazioni Le Pré de Thorame (1.779 m) e al Col du Pré de Thorame, a circa 4,9 km dalla partenza. Al Col du Pré de Thorame torna indietro per la stessa strada.',
      switches: 'Pista Chemin de Ondres (0,5 km); sentiero in salita per circa 4 km; pista fino a Le Pré de Thorame e al Col du Pré de Thorame (4,9 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        PATOU[1]
      ]
    }
  },
];

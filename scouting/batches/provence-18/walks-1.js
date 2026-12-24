'use strict';
// Provence batch 18, writer 1: GR and GR de Pays day stretches in the Alpes-de-Haute-Provence and Bouches-du-Rhône,
// walked there and back on the same path, written from the b18 fact packets (21 Dec 2026).

const FIRE = {
  '13': ['From 1 June to 30 September the Bouches-du-Rhône prefecture closes the massifs on high fire-risk days (red): check the next day’s map after 6 pm on risque-prevention-incendie.fr/bouches-du-rhone before you go',
         'Dal 1° giugno al 30 settembre la prefettura delle Bouches-du-Rhône chiude i massicci nei giorni di forte rischio incendi (rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/bouches-du-rhone prima di partire'],
  '04': ['In summer the Alpes-de-Haute-Provence prefecture can close the massifs on high fire-risk days: check the map on risque-prevention-incendie.fr before you go',
         'D’estate la prefettura delle Alpes-de-Haute-Provence può chiudere i massicci nei giorni di forte rischio incendi: controlla la mappa su risque-prevention-incendie.fr prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const PATOU = ['Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
               'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare'];

const NO_WATER = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';
const NO_SHADE = 'No shade figure is measured for this stretch: plan for sun on the open parts, especially in summer.';
const NO_SHADE_IT = 'Per questo tratto non è misurata l’ombra: considera tratti al sole, soprattutto d’estate.';

const OWNER = '(owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back)';
const RWN = 'rwn: regional GR de Pays, waymarked by the FFRP';
const NWN = 'nwn: national GR network, waymarked by the FFRP';
const LURE = 'Tour de la Montagne de Lure';
const LURE_URL = 'https://www.tourisme-alpes-haute-provence.com/gr-de-pays-les-tours-de-lure/';
const PLURE = 'Petit Tour de la Montagne de Lure';
const NORULE = 'No dog rule found for the communes; no board lead rule.';

module.exports = [
  // ---------------------------------------------------------------- gr6286519-0
  {
    id: 'provence-col-de-saint-vincent-lange',
    key: 'gr6286519-0',
    osmRelation: 6286519,
    name: 'Col de Saint-Vincent from Lange',
    slug: 'col-de-saint-vincent-from-lange',
    itName: 'Col de Saint-Vincent da Lange',
    gloss: 'a there-and-back from the hamlet of Lange on the GR de Pays Tour de la Montagne de Lure, up long forest tracks to the Col de Saint-Vincent',
    pageName: LURE,
    page: LURE_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Tour de la Montagne de Lure» · FFRP (réseau GR) · OpenStreetMap relation 6286519',
    area: 'Lange – Chemin de Jansiac – Col de Saint-Vincent (Châteauneuf-Miravail, L’Hospitalet)',
    km1: 10.7,
    distance: 10.7,
    elevation: 601,
    hours: '4.5',
    comment: 'GR de Pays stage as a there-and-back: one stretch of the Tour de la Montagne de Lure (OpenStreetMap relation 6286519, network rwn, yellow-and-red waymarks) from Lange to the Col de Saint-Vincent (5.36 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 10.7 km, 601 m of climb and 4:30 h are measured by ORMA on the waymarked line, between 713 m and 1,295 m. Communes: Châteauneuf-Miravail and L’Hospitalet (Alpes-de-Haute-Provence). Park: none. Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; quiet lanes about 3% (74 m of the Chemin des Faïsses at the start). OSM: no mountain_hiking (T2); 3.2 km each way is a track mapped as hiking (T1). No dog rule found for the communes; no board lead rule.',
    startLabel: 'The hamlet of Lange (Châteauneuf-Miravail), by the Chapelle Notre-Dame-des-Anges',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the hamlet of Lange in Châteauneuf-Miravail, by the Chapelle Notre-Dame-des-Anges.',
      sequence: 'From Lange, by the Chapelle Notre-Dame-des-Anges, follow the yellow-and-red waymarks along the Chemin des Faïsses for about 70 m, then onto a track. Stay on the track for about 1.6 km to the Chemin de Jansiac, also a track, at about 1.8 km. Keep on the tracks; from about 2.1 km a long track climbs for about 3.2 km to an information board at the Col de Saint Vincent, at about 5.3 km. A few metres further on you reach the Col de Saint-Vincent (1,294 m), about 5.4 km from the start: turn round at the Col de Saint-Vincent and walk back the same way.',
      switches: 'Chemin des Faïsses to a track (0.1 km); track to the Chemin de Jansiac (1.8 km); long climbing track (from 2.1 km); information board and Col de Saint-Vincent (5.4 km); back the same way.'
    },
    routeNumbers: 'From the hamlet of Lange, follow the yellow-and-red waymarks of the GR de Pays Tour de la Montagne de Lure up the tracks to the Col de Saint-Vincent; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays Tour de la Montagne de Lure: out to the Col de Saint-Vincent and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.7 km there and back, 601 m of climb, 4:30 h, between 713 m and 1,295 m. No figures are published for this stretch; the stored line is the GR de Pays Tour de la Montagne de Lure in OpenStreetMap (relation 6286519), walked out to the Col de Saint-Vincent and back.',
    photo: null,
    photoWanted: 'the track near the Col de Saint-Vincent with the Montagne de Lure behind, or the Chapelle Notre-Dame-des-Anges at Lange',
    shade: 68,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0]
    ],
    terrainType: 'Forest and farm tracks',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'Almost the whole walk is on tracks: from the hamlet of Lange the GR de Pays climbs steadily for nearly 600 m to the Col de Saint-Vincent on the slopes of the Montagne de Lure. The climb is moderately steep but even underfoot.',
    waterDesc: NO_WATER,
    dogNotes: 'A long, steady climb on wide tracks: give your dog regular breaks and water on the way up. The first 70 m are on a quiet village lane in Lange.',
    tips: 'Start in the hamlet of Lange (Châteauneuf-Miravail): 10.7 km with 601 m of climb, 4:30 h there and back as measured on the waymarked route.',
    desc: 'A there-and-back from the hamlet of Lange up the tracks of the GR de Pays Tour de la Montagne de Lure to the Col de Saint-Vincent: 10.7 km, 4:30 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 6286519 «${LURE}» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      `Alpes-de-Haute-Provence tourism, page on the GR de Pays les Tours de Lure: ${LURE_URL}`
    ],
    links: [
      { label: `OpenStreetMap: ${LURE}`, url: 'https://www.openstreetmap.org/relation/6286519' },
      { label: 'Tourisme Alpes-de-Haute-Provence: GR de Pays les Tours de Lure', url: LURE_URL }
    ],
    line: { guidefile: 'provence-18/gr6286519-0.gpx', km: 10.71, ascent: 601, time: '4:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di Lange sul GR de Pays Tour de la Montagne de Lure, su lunghe piste forestali fino al Col de Saint-Vincent',
      desc: 'Un andata e ritorno dalla frazione di Lange sulle piste del GR de Pays Tour de la Montagne de Lure fino al Col de Saint-Vincent: 10,7 km, 4:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di Lange (Châteauneuf-Miravail): 10,7 km con 601 m di dislivello, 4:30 h andata e ritorno come misurato sul percorso segnato.',
      terrainType: 'Piste forestali e di campagna',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Quasi tutto il percorso è su piste: dalla frazione di Lange il GR de Pays sale con costanza per quasi 600 m fino al Col de Saint-Vincent, sui versanti della Montagne de Lure. La salita è moderatamente ripida ma regolare sotto i piedi.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una salita lunga e costante su piste larghe: fai fare al cane pause regolari e dagli da bere durante la salita. I primi 70 m sono su una stradina tranquilla di Lange.',
      startLabel: 'La frazione di Lange (Châteauneuf-Miravail), vicino alla Chapelle Notre-Dame-des-Anges',
      start: 'Parti dalla frazione di Lange a Châteauneuf-Miravail, vicino alla Chapelle Notre-Dame-des-Anges.',
      sequence: 'Da Lange, vicino alla Chapelle Notre-Dame-des-Anges, segui i segnavia giallo-rossi lungo il Chemin des Faïsses per circa 70 m, poi prendi una pista. Resta sulla pista per circa 1,6 km fino al Chemin de Jansiac, anch’esso una pista, a circa 1,8 km. Continua sulle piste; da circa 2,1 km una lunga pista sale per circa 3,2 km fino a un pannello informativo al Col de Saint Vincent, a circa 5,3 km. Pochi metri dopo arrivi al Col de Saint-Vincent (1.294 m), a circa 5,4 km dalla partenza: torna indietro dal Col de Saint-Vincent per la stessa strada.',
      switches: 'Chemin des Faïsses fino a una pista (0,1 km); pista fino al Chemin de Jansiac (1,8 km); lunga pista in salita (da 2,1 km); pannello informativo e Col de Saint-Vincent (5,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1]
      ]
    }
  },

  // ---------------------------------------------------------------- gr6286519-3
  {
    id: 'provence-notre-dame-de-bethleem-les-bastides-bevons',
    key: 'gr6286519-3',
    osmRelation: 6286519,
    name: 'Notre-Dame-de-Bethléem from Les Bastides',
    slug: 'notre-dame-de-bethleem-from-les-bastides',
    itName: 'Notre-Dame-de-Bethléem da Les Bastides',
    gloss: 'a there-and-back from the hamlet of Les Bastides at Bevons on the GR de Pays Tour de la Montagne de Lure, on tracks and paths past the ruins of Le Vieux Noyers to the church of Notre-Dame-de-Bethléem',
    pageName: LURE,
    page: LURE_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Tour de la Montagne de Lure» · FFRP (réseau GR) · OpenStreetMap relation 6286519',
    area: 'Les Bastides – Le Vieux Noyers – Église Notre-Dame-de-Bethléem (Bevons, Noyers-sur-Jabron)',
    km1: 10.2,
    distance: 10.2,
    elevation: 316,
    hours: '3.5',
    comment: 'GR de Pays stage as a there-and-back: one stretch of the Tour de la Montagne de Lure (OpenStreetMap relation 6286519, network rwn, yellow-and-red waymarks) from Les Bastides to the Église Notre-Dame-de-Bethléem (5.11 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 10.2 km, 316 m of climb and 3:30 h are measured by ORMA on the waymarked line, between 677 m and 860 m. Communes: Bevons and Noyers-sur-Jabron (Alpes-de-Haute-Provence). Park: none. Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; quiet lanes about 1% (74 m of gravel lane). OSM: no mountain_hiking (T2). No dog rule found for the communes; no board lead rule.',
    startLabel: 'The hamlet of Les Bastides (Bevons), on the GR de Pays',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the hamlet of Les Bastides in Bevons, where the GR de Pays passes.',
      sequence: 'From Les Bastides, follow the yellow-and-red waymarks west along a track for about 1.7 km, then a path for about 1.1 km. After a short track, a path of about 1.5 km takes you on to about 4.4 km, where you cross a short gravel lane and take a path again. At about 5 km the path passes the ruins of Le Vieux Noyers, just off the line, and soon after you reach the Église Notre-Dame-de-Bethléem, about 5.1 km from the start: turn round at Notre-Dame-de-Bethléem and walk back the same way.',
      switches: 'Track (1.7 km); path (1.1 km); short track; path (1.5 km); short gravel lane at 4.4 km; path past Le Vieux Noyers to Notre-Dame-de-Bethléem (5.1 km); back the same way.'
    },
    routeNumbers: 'From the hamlet of Les Bastides, follow the yellow-and-red waymarks of the GR de Pays Tour de la Montagne de Lure along tracks and paths to Notre-Dame-de-Bethléem; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays Tour de la Montagne de Lure: out to the Église Notre-Dame-de-Bethléem and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.2 km there and back, 316 m of climb, 3:30 h, between 677 m and 860 m. No figures are published for this stretch; the stored line is the GR de Pays Tour de la Montagne de Lure in OpenStreetMap (relation 6286519), walked out to the Église Notre-Dame-de-Bethléem and back.',
    photo: null,
    photoWanted: 'the church of Notre-Dame-de-Bethléem with the ruins of Le Vieux Noyers, or the path through the Jabron valley',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['04'][0],
      HEAT[0]
    ],
    terrainType: 'Tracks and paths',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'Tracks and earth paths, in roughly equal parts, cross the hillsides between Bevons and Noyers-sur-Jabron below the Montagne de Lure. The way ends at the church of Notre-Dame-de-Bethléem, by the ruins of the old village of Noyers. Climbs are gentle to moderately steep.',
    waterDesc: NO_WATER,
    dogNotes: 'Almost all of the walk is on paths and tracks away from traffic. Near the ruins of Le Vieux Noyers keep your dog away from loose old walls.',
    tips: 'Start at the hamlet of Les Bastides (Bevons): 10.2 km with 316 m of climb, 3:30 h there and back as measured on the waymarked route. In summer, start early.',
    desc: 'A there-and-back from Les Bastides at Bevons on the GR de Pays Tour de la Montagne de Lure, past the ruins of Le Vieux Noyers to Notre-Dame-de-Bethléem: 10.2 km, 3:30 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 6286519 «${LURE}» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      `Alpes-de-Haute-Provence tourism, page on the GR de Pays les Tours de Lure: ${LURE_URL}`
    ],
    links: [
      { label: `OpenStreetMap: ${LURE}`, url: 'https://www.openstreetmap.org/relation/6286519' },
      { label: 'Tourisme Alpes-de-Haute-Provence: GR de Pays les Tours de Lure', url: LURE_URL }
    ],
    line: { guidefile: 'provence-18/gr6286519-3.gpx', km: 10.21, ascent: 316, time: '3:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di Les Bastides a Bevons sul GR de Pays Tour de la Montagne de Lure, su piste e sentieri oltre le rovine di Le Vieux Noyers fino alla chiesa di Notre-Dame-de-Bethléem',
      desc: 'Un andata e ritorno da Les Bastides a Bevons sul GR de Pays Tour de la Montagne de Lure, oltre le rovine di Le Vieux Noyers fino a Notre-Dame-de-Bethléem: 10,2 km, 3:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di Les Bastides (Bevons): 10,2 km con 316 m di dislivello, 3:30 h andata e ritorno come misurato sul percorso segnato. D’estate parti presto.',
      terrainType: 'Piste e sentieri',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Piste e sentieri in terra, più o meno in parti uguali, attraversano i versanti tra Bevons e Noyers-sur-Jabron sotto la Montagne de Lure. Il percorso finisce alla chiesa di Notre-Dame-de-Bethléem, vicino alle rovine del vecchio paese di Noyers. Le salite vanno da dolci a moderatamente ripide.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Quasi tutto il percorso è su sentieri e piste lontano dal traffico. Vicino alle rovine di Le Vieux Noyers tieni il cane lontano dai vecchi muri instabili.',
      startLabel: 'La frazione di Les Bastides (Bevons), sul GR de Pays',
      start: 'Parti dalla frazione di Les Bastides a Bevons, dove passa il GR de Pays.',
      sequence: 'Da Les Bastides segui i segnavia giallo-rossi verso ovest lungo una pista per circa 1,7 km, poi un sentiero per circa 1,1 km. Dopo una breve pista, un sentiero di circa 1,5 km ti porta a circa 4,4 km, dove attraversi una breve stradina in ghiaia e riprendi un sentiero. A circa 5 km il sentiero passa vicino alle rovine di Le Vieux Noyers, poco fuori dal tracciato, e subito dopo arrivi all’Église Notre-Dame-de-Bethléem, a circa 5,1 km dalla partenza: torna indietro da Notre-Dame-de-Bethléem per la stessa strada.',
      switches: 'Pista (1,7 km); sentiero (1,1 km); breve pista; sentiero (1,5 km); breve stradina in ghiaia a 4,4 km; sentiero oltre Le Vieux Noyers fino a Notre-Dame-de-Bethléem (5,1 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        HEAT[1]
      ]
    }
  },

  // ---------------------------------------------------------------- gr6286519-9
  {
    id: 'provence-chateau-des-graves-le-riau-jabron',
    key: 'gr6286519-9',
    osmRelation: 6286519,
    name: 'Château des Graves from Le Riau',
    slug: 'chateau-des-graves-from-le-riau',
    itName: 'Château des Graves da Le Riau',
    gloss: 'a there-and-back from Le Riau at Noyers-sur-Jabron on the GR de Pays Tour de la Montagne de Lure, on tracks and paths along the Jabron valley through Saint-Vincent-sur-Jabron to the ruins of the Château des Graves',
    pageName: LURE,
    page: LURE_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Tour de la Montagne de Lure» · FFRP (réseau GR) · OpenStreetMap relation 6286519',
    area: 'Le Riau – Ravin de Verduègne – Saint-Vincent-sur-Jabron – Château des Graves (Noyers-sur-Jabron, Saint-Vincent-sur-Jabron, Châteauneuf-Miravail)',
    km1: 14.8,
    distance: 14.8,
    elevation: 663,
    hours: '5.5',
    comment: 'GR de Pays stage as a there-and-back: one stretch of the Tour de la Montagne de Lure (OpenStreetMap relation 6286519, network rwn, yellow-and-red waymarks) from Le Riau to the ruins of the Château des Graves (7.4 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 14.8 km, 663 m of climb and 5:30 h are measured by ORMA on the waymarked line, between 628 m and 1,054 m. Communes: Noyers-sur-Jabron, Saint-Vincent-sur-Jabron and Châteauneuf-Miravail (Alpes-de-Haute-Provence). Park: none. Protected areas: none on the line. Roads: 161 m of tertiary or bigger counting both ways (the Route Principale, a D-road, crossed in Saint-Vincent-sur-Jabron); quiet lanes about 32% (gravel stretches of the Route de Saint-Martin and the Chemin du Jas, the Route du Vieux Village). OSM: no mountain_hiking (T2). No dog rule found for the communes; no board lead rule.',
    startLabel: 'The GR de Pays at Le Riau (Noyers-sur-Jabron), by the hamlet of Les Bonnets',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the GR de Pays at Le Riau in Noyers-sur-Jabron, about 150 m from the hamlet of Les Bonnets.',
      sequence: 'From Le Riau, follow the yellow-and-red waymarks along the Route de Saint-Martin, a gravel lane, with short path sections in between, for about 1.4 km. Then take a track, a path and a longer track to about 4.1 km, where a path signed as the GRP Tour de la Montagne de Lure runs for about 1 km. At about 5.1 km follow the Chemin du Jas, a gravel lane and then a quiet lane, crossing the Ravin de Verduègne at about 5.6 km. The Route du Vieux Village brings you into Saint-Vincent-sur-Jabron at about 6.5 km: cross the Route Principale (about 80 m on the D-road), then take a gravel lane, a track and a path. At about 7.4 km you reach the ruins of the Château des Graves: turn round at the Château des Graves and walk back the same way.',
      switches: 'Route de Saint-Martin gravel lane with short paths (1.4 km); track, path and track (to 4.1 km); GRP path (1 km); Chemin du Jas over the Ravin de Verduègne (5.1–6.3 km); Route du Vieux Village into Saint-Vincent-sur-Jabron (6.5 km); across the Route Principale; gravel lane, track and path to the Château des Graves (7.4 km); back the same way.'
    },
    routeNumbers: 'From Le Riau, follow the yellow-and-red waymarks of the GR de Pays Tour de la Montagne de Lure along the Jabron valley through Saint-Vincent-sur-Jabron to the Château des Graves; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays Tour de la Montagne de Lure: out to the ruins of the Château des Graves and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 14.8 km there and back, 663 m of climb, 5:30 h, between 628 m and 1,054 m. No figures are published for this stretch; the stored line is the GR de Pays Tour de la Montagne de Lure in OpenStreetMap (relation 6286519), walked out to the Château des Graves and back.',
    photo: null,
    photoWanted: 'the ruins of the Château des Graves above the Jabron valley, or the GR de Pays path on the hillside',
    shade: 5,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      'In Saint-Vincent-sur-Jabron the route crosses the Route Principale, a D-road, and follows it for about 80 m: keep your dog on a short lead there'
    ],
    terrainType: 'Tracks, paths and gravel lanes',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'A long walk along the Jabron valley below the Montagne de Lure: gravel lanes, tracks and earth paths climb over the hillside and come down into the village of Saint-Vincent-sur-Jabron. The last stretch is a track and a path up to the ruins of the Château des Graves. About a third of the way is on quiet lanes, mostly gravel.',
    waterDesc: NO_WATER,
    dogNotes: 'About a third of the walk is on quiet lanes, mostly gravel, and the route crosses the main road in Saint-Vincent-sur-Jabron: put your dog on the lead before the village. At the ruins keep your dog away from loose old walls.',
    tips: 'Start at Le Riau (Noyers-sur-Jabron): 14.8 km with 663 m of climb, 5:30 h there and back as measured on the waymarked route. A long day: take plenty of water.',
    desc: 'A there-and-back from Le Riau along the Jabron valley on the GR de Pays Tour de la Montagne de Lure, through Saint-Vincent-sur-Jabron to the ruins of the Château des Graves: 14.8 km, 5:30 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 6286519 «${LURE}» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      `Alpes-de-Haute-Provence tourism, page on the GR de Pays les Tours de Lure: ${LURE_URL}`
    ],
    links: [
      { label: `OpenStreetMap: ${LURE}`, url: 'https://www.openstreetmap.org/relation/6286519' },
      { label: 'Tourisme Alpes-de-Haute-Provence: GR de Pays les Tours de Lure', url: LURE_URL }
    ],
    line: { guidefile: 'provence-18/gr6286519-9.gpx', km: 14.8, ascent: 663, time: '5:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Le Riau a Noyers-sur-Jabron sul GR de Pays Tour de la Montagne de Lure, su piste e sentieri lungo la valle del Jabron attraverso Saint-Vincent-sur-Jabron fino alle rovine del Château des Graves',
      desc: 'Un andata e ritorno da Le Riau lungo la valle del Jabron sul GR de Pays Tour de la Montagne de Lure, attraverso Saint-Vincent-sur-Jabron fino alle rovine del Château des Graves: 14,8 km, 5:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti da Le Riau (Noyers-sur-Jabron): 14,8 km con 663 m di dislivello, 5:30 h andata e ritorno come misurato sul percorso segnato. Una giornata lunga: porta molta acqua.',
      terrainType: 'Piste, sentieri e stradine in ghiaia',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Una lunga camminata lungo la valle del Jabron sotto la Montagne de Lure: stradine in ghiaia, piste e sentieri in terra salgono sul versante e scendono nel paese di Saint-Vincent-sur-Jabron. L’ultimo tratto è una pista e un sentiero fino alle rovine del Château des Graves. Circa un terzo del percorso è su stradine tranquille, per lo più in ghiaia.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Circa un terzo del percorso è su stradine tranquille, per lo più in ghiaia, e il percorso attraversa la strada principale di Saint-Vincent-sur-Jabron: metti il guinzaglio prima del paese. Alle rovine tieni il cane lontano dai vecchi muri instabili.',
      startLabel: 'Il GR de Pays a Le Riau (Noyers-sur-Jabron), vicino alla frazione di Les Bonnets',
      start: 'Parti dal GR de Pays a Le Riau, a Noyers-sur-Jabron, a circa 150 m dalla frazione di Les Bonnets.',
      sequence: 'Da Le Riau segui i segnavia giallo-rossi lungo la Route de Saint-Martin, una stradina in ghiaia, con brevi tratti di sentiero, per circa 1,4 km. Poi prendi una pista, un sentiero e una pista più lunga fino a circa 4,1 km, dove un sentiero indicato come GRP Tour de la Montagne de Lure prosegue per circa 1 km. A circa 5,1 km segui il Chemin du Jas, prima stradina in ghiaia e poi stradina tranquilla, e attraversi il Ravin de Verduègne a circa 5,6 km. La Route du Vieux Village ti porta a Saint-Vincent-sur-Jabron a circa 6,5 km: attraversa la Route Principale (circa 80 m sulla strada dipartimentale), poi prendi una stradina in ghiaia, una pista e un sentiero. A circa 7,4 km arrivi alle rovine del Château des Graves: torna indietro dal Château des Graves per la stessa strada.',
      switches: 'Stradina in ghiaia Route de Saint-Martin con brevi sentieri (1,4 km); pista, sentiero e pista (fino a 4,1 km); sentiero del GRP (1 km); Chemin du Jas oltre il Ravin de Verduègne (5,1–6,3 km); Route du Vieux Village fino a Saint-Vincent-sur-Jabron (6,5 km); attraverso la Route Principale; stradina in ghiaia, pista e sentiero fino al Château des Graves (7,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        'A Saint-Vincent-sur-Jabron il percorso attraversa la Route Principale, una strada dipartimentale, e la segue per circa 80 m: lì tieni il cane al guinzaglio corto'
      ]
    }
  },

  // ---------------------------------------------------------------- gr6288807-4
  {
    id: 'provence-vieux-redortiers-le-contadour',
    key: 'gr6288807-4',
    osmRelation: 6288807,
    name: 'Le Vieux Redortiers from Le Contadour',
    slug: 'le-vieux-redortiers-from-le-contadour',
    itName: 'Le Vieux Redortiers da Le Contadour',
    gloss: 'a there-and-back from the hamlet of Le Contadour on the GR de Pays Petit Tour de la Montagne de Lure, on gravel tracks and a path past La Grande Borie to the ruined village of Le Vieux Redortiers',
    pageName: PLURE,
    page: 'https://www.openstreetmap.org/relation/6288807',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Petit Tour de la Montagne de Lure» · FFRP (réseau GR) · OpenStreetMap relation 6288807',
    area: 'Le Contadour – Chemin des Coustons – La Grande Borie – Le Vieux Redortiers (Redortiers)',
    km1: 7.2,
    distance: 7.2,
    elevation: 162,
    hours: '2.25',
    comment: 'GR de Pays stage as a there-and-back: one stretch of the Petit Tour de la Montagne de Lure (OpenStreetMap relation 6288807, network rwn, yellow-and-red waymarks) from Le Contadour to the ruins of Le Vieux Redortiers (3.61 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 7.2 km, 162 m of climb and 2:15 h are measured by ORMA on the waymarked line, between 1,019 m and 1,161 m. Commune: Redortiers (Alpes-de-Haute-Provence). Park: none. Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; no quiet lanes (gravel tracks and path only). OSM: no mountain_hiking (T2). No dog rule found for the commune; no board lead rule.',
    startLabel: 'The Église Saint-Jean-Baptiste at Le Contadour (Redortiers)',
    guidance: {
      mode: 'landmarks',
      start: 'Start by the Église Saint-Jean-Baptiste at Le Contadour, in Redortiers.',
      sequence: 'From the Église Saint-Jean-Baptiste at Le Contadour, follow the yellow-and-red waymarks south across the Ravin de la Fontaine de la Croix and along the Chemin des Coustons, a gravel track, for about 700 m. Keep on a gravel track for about 2 km more, then take a path at about 2.7 km. At about 3.25 km the path passes La Grande Borie, a shelter, and at about 3.6 km you reach the ruins of Le Vieux Redortiers (1,047 m): turn round at Le Vieux Redortiers and walk back the same way.',
      switches: 'Chemin des Coustons gravel track (0.7 km); gravel track (2 km); path from 2.7 km past La Grande Borie (3.25 km) to Le Vieux Redortiers (3.6 km); back the same way.'
    },
    routeNumbers: 'From the Église Saint-Jean-Baptiste at Le Contadour, follow the yellow-and-red waymarks of the GR de Pays Petit Tour de la Montagne de Lure along the tracks to Le Vieux Redortiers; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays Petit Tour de la Montagne de Lure: out to the ruins of Le Vieux Redortiers and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 7.2 km there and back, 162 m of climb, 2:15 h, between 1,019 m and 1,161 m. No figures are published for this stretch; the stored line is the GR de Pays Petit Tour de la Montagne de Lure in OpenStreetMap (relation 6288807), walked out to Le Vieux Redortiers and back.',
    photo: null,
    photoWanted: 'the ruins of Le Vieux Redortiers on the plateau, or the dry-stone shelter of La Grande Borie',
    shade: 34,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0]
    ],
    terrainType: 'Gravel tracks and a path',
    shadeDesc: "Partly shaded: about 35% of the way runs through woodland, the rest is open",
    terrainDesc: 'An easy walk on the high plateau south of the Montagne de Lure, above 1,000 m: wide gravel tracks and then a path lead from the hamlet of Le Contadour to the ruined village of Le Vieux Redortiers. Slopes are gentle all the way.',
    waterDesc: NO_WATER,
    dogNotes: 'A quiet walk on tracks with no traffic, good for an easy outing with your dog. At the ruins keep your dog away from loose old walls.',
    tips: 'Start by the church at Le Contadour (Redortiers): 7.2 km with 162 m of climb, 2:15 h there and back as measured on the waymarked route.',
    desc: 'A there-and-back from Le Contadour on the GR de Pays Petit Tour de la Montagne de Lure, past La Grande Borie to the ruined village of Le Vieux Redortiers: 7.2 km, 2:15 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 6288807 «${PLURE}» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      `Alpes-de-Haute-Provence tourism, page on the GR de Pays les Tours de Lure (the relation’s source): ${LURE_URL}`
    ],
    links: [
      { label: `OpenStreetMap: ${PLURE}`, url: 'https://www.openstreetmap.org/relation/6288807' },
      { label: 'Tourisme Alpes-de-Haute-Provence: GR de Pays les Tours de Lure', url: LURE_URL }
    ],
    line: { guidefile: 'provence-18/gr6288807-4.gpx', km: 7.22, ascent: 162, time: '2:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di Le Contadour sul GR de Pays Petit Tour de la Montagne de Lure, su piste in ghiaia e un sentiero oltre La Grande Borie fino al paese in rovina di Le Vieux Redortiers',
      desc: 'Un andata e ritorno da Le Contadour sul GR de Pays Petit Tour de la Montagne de Lure, oltre La Grande Borie fino al paese in rovina di Le Vieux Redortiers: 7,2 km, 2:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti vicino alla chiesa di Le Contadour (Redortiers): 7,2 km con 162 m di dislivello, 2:15 h andata e ritorno come misurato sul percorso segnato.',
      terrainType: 'Piste in ghiaia e un sentiero',
      shadeDesc: "In parte all’ombra: circa il 35% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Una camminata facile sull’altopiano a sud della Montagne de Lure, sopra i 1.000 m: ampie piste in ghiaia e poi un sentiero portano dalla frazione di Le Contadour al paese in rovina di Le Vieux Redortiers. Le pendenze sono dolci per tutto il percorso.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una camminata tranquilla su piste senza traffico, adatta a un’uscita facile con il cane. Alle rovine tieni il cane lontano dai vecchi muri instabili.',
      startLabel: 'L’Église Saint-Jean-Baptiste a Le Contadour (Redortiers)',
      start: 'Parti vicino all’Église Saint-Jean-Baptiste a Le Contadour, nel comune di Redortiers.',
      sequence: 'Dall’Église Saint-Jean-Baptiste a Le Contadour segui i segnavia giallo-rossi verso sud, attraversa il Ravin de la Fontaine de la Croix e prosegui sul Chemin des Coustons, una pista in ghiaia, per circa 700 m. Continua su una pista in ghiaia per altri 2 km circa, poi prendi un sentiero a circa 2,7 km. A circa 3,25 km il sentiero passa vicino a La Grande Borie, un riparo, e a circa 3,6 km arrivi alle rovine di Le Vieux Redortiers (1.047 m): torna indietro da Le Vieux Redortiers per la stessa strada.',
      switches: 'Pista in ghiaia Chemin des Coustons (0,7 km); pista in ghiaia (2 km); sentiero da 2,7 km oltre La Grande Borie (3,25 km) fino a Le Vieux Redortiers (3,6 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1]
      ]
    }
  },

  // ---------------------------------------------------------------- gr6288807-5
  {
    id: 'provence-jas-des-agneaux-le-contadour',
    key: 'gr6288807-5',
    osmRelation: 6288807,
    name: 'Jas des Agneaux from Le Contadour',
    slug: 'jas-des-agneaux-from-le-contadour',
    itName: 'Jas des Agneaux da Le Contadour',
    gloss: 'a there-and-back from the hamlet of Le Contadour on the GR de Pays Petit Tour de la Montagne de Lure, up a quiet lane and over open tracks past the Jas des Terres du Roux to the ruined sheepfold of Le Jas des Agneaux',
    pageName: PLURE,
    page: 'https://www.openstreetmap.org/relation/6288807',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Petit Tour de la Montagne de Lure» · FFRP (réseau GR) · OpenStreetMap relation 6288807',
    area: 'Le Contadour – Route des Fraches – Tinette – Jas des Terres du Roux – La Pévouilloue – Le Jas des Agneaux (Redortiers, Montfroc)',
    km1: 13.6,
    distance: 13.6,
    elevation: 342,
    hours: '4.25',
    comment: 'GR de Pays stage as a there-and-back: one stretch of the Petit Tour de la Montagne de Lure (OpenStreetMap relation 6288807, network rwn, yellow-and-red waymarks) from Le Contadour to the ruins of Le Jas des Agneaux (6.82 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 13.6 km, 342 m of climb and 4:15 h are measured by ORMA on the waymarked line, between 1,133 m and 1,364 m. Communes: Redortiers (Alpes-de-Haute-Provence) and Montfroc (Drôme). Park: none. Protected areas: none on the line. Roads: 30 m of tertiary or bigger counting both ways; quiet lanes about 27% (the Route des Fraches, about 1.8 km each way at the start). OSM: no mountain_hiking (T2). High open ground with sheepfolds (jas) along the line → patou line. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The Église Saint-Jean-Baptiste at Le Contadour (Redortiers)',
    guidance: {
      mode: 'landmarks',
      start: 'Start by the Église Saint-Jean-Baptiste at Le Contadour, in Redortiers.',
      sequence: 'From the Église Saint-Jean-Baptiste at Le Contadour, follow the yellow-and-red waymarks north up the Route des Fraches, a quiet lane, for about 1.8 km, past the Le Trait signpost at about 1.15 km to the Tinette signpost at about 1.8 km, by the Source de Tinette. Leave the lane for a track and then, at about 2.1 km, a path of about 1.3 km to the Jas des Terres du Roux, an old farm, at about 3.4 km. From there a long earth track runs for about 2.8 km past the La Pévouilloue signpost at about 5.3 km, and a last track brings you to the ruins of Le Jas des Agneaux, about 6.8 km from the start: turn round at Le Jas des Agneaux and walk back the same way.',
      switches: 'Route des Fraches lane past Le Trait to Tinette (1.8 km); track and path to the Jas des Terres du Roux (3.4 km); earth track past La Pévouilloue (5.3 km); track to Le Jas des Agneaux (6.8 km); back the same way.'
    },
    routeNumbers: 'From the Église Saint-Jean-Baptiste at Le Contadour, follow the yellow-and-red waymarks of the GR de Pays Petit Tour de la Montagne de Lure up the Route des Fraches, then along tracks to Le Jas des Agneaux; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays Petit Tour de la Montagne de Lure: out to the ruins of Le Jas des Agneaux and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 13.6 km there and back, 342 m of climb, 4:15 h, between 1,133 m and 1,364 m. No figures are published for this stretch; the stored line is the GR de Pays Petit Tour de la Montagne de Lure in OpenStreetMap (relation 6288807), walked out to Le Jas des Agneaux and back.',
    photo: null,
    photoWanted: 'the open track on the slopes of Lure near the Jas des Terres du Roux, or the ruined sheepfold of Le Jas des Agneaux',
    shade: 53,
    heat: 'moderate',
    hazards: [
      FIRE['04'][0],
      PATOU[0],
      'The first 1.8 km each way follow the Route des Fraches, a quiet lane open to cars: keep your dog on a lead there'
    ],
    terrainType: 'Quiet lane, tracks and a path',
    shadeDesc: "Partly shaded: about 55% of the way runs through woodland, the rest is open",
    terrainDesc: 'A long walk on the high ground south of the Montagne de Lure, all above 1,100 m: a quiet lane climbs out of Le Contadour, then a path and long earth tracks cross open slopes past old sheepfolds (jas) to the ruins of Le Jas des Agneaux. Slopes are gentle to moderately steep.',
    waterDesc: NO_WATER,
    dogNotes: 'Flocks graze these open slopes: watch for patous and keep your dog close. The first 1.8 km is on a quiet lane, so start with the lead on.',
    tips: 'Start by the church at Le Contadour (Redortiers): 13.6 km with 342 m of climb, 4:15 h there and back as measured on the waymarked route.',
    desc: 'A there-and-back from Le Contadour on the GR de Pays Petit Tour de la Montagne de Lure, over open slopes past the Jas des Terres du Roux to the ruins of Le Jas des Agneaux: 13.6 km, 4:15 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 6288807 «${PLURE}» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      `Alpes-de-Haute-Provence tourism, page on the GR de Pays les Tours de Lure (the relation’s source): ${LURE_URL}`
    ],
    links: [
      { label: `OpenStreetMap: ${PLURE}`, url: 'https://www.openstreetmap.org/relation/6288807' },
      { label: 'Tourisme Alpes-de-Haute-Provence: GR de Pays les Tours de Lure', url: LURE_URL }
    ],
    line: { guidefile: 'provence-18/gr6288807-5.gpx', km: 13.64, ascent: 342, time: '4:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di Le Contadour sul GR de Pays Petit Tour de la Montagne de Lure, su una stradina tranquilla e piste aperte oltre il Jas des Terres du Roux fino all’ovile in rovina di Le Jas des Agneaux',
      desc: 'Un andata e ritorno da Le Contadour sul GR de Pays Petit Tour de la Montagne de Lure, su versanti aperti oltre il Jas des Terres du Roux fino alle rovine di Le Jas des Agneaux: 13,6 km, 4:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti vicino alla chiesa di Le Contadour (Redortiers): 13,6 km con 342 m di dislivello, 4:15 h andata e ritorno come misurato sul percorso segnato.',
      terrainType: 'Stradina tranquilla, piste e un sentiero',
      shadeDesc: "In parte all’ombra: circa il 55% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Una lunga camminata in quota a sud della Montagne de Lure, sempre sopra i 1.100 m: una stradina tranquilla sale da Le Contadour, poi un sentiero e lunghe piste in terra attraversano versanti aperti oltre vecchi ovili (jas) fino alle rovine di Le Jas des Agneaux. Le pendenze vanno da dolci a moderatamente ripide.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Su questi versanti aperti pascolano greggi: fai attenzione ai patou e tieni il cane vicino. I primi 1,8 km sono su una stradina tranquilla, quindi parti con il guinzaglio.',
      startLabel: 'L’Église Saint-Jean-Baptiste a Le Contadour (Redortiers)',
      start: 'Parti vicino all’Église Saint-Jean-Baptiste a Le Contadour, nel comune di Redortiers.',
      sequence: 'Dall’Église Saint-Jean-Baptiste a Le Contadour segui i segnavia giallo-rossi verso nord sulla Route des Fraches, una stradina tranquilla, per circa 1,8 km, oltre la palina Le Trait a circa 1,15 km fino alla palina Tinette a circa 1,8 km, vicino alla Source de Tinette. Lascia la stradina per una pista e poi, a circa 2,1 km, per un sentiero di circa 1,3 km fino al Jas des Terres du Roux, una vecchia fattoria, a circa 3,4 km. Da lì una lunga pista in terra prosegue per circa 2,8 km oltre la palina La Pévouilloue a circa 5,3 km, e un’ultima pista ti porta alle rovine di Le Jas des Agneaux, a circa 6,8 km dalla partenza: torna indietro da Le Jas des Agneaux per la stessa strada.',
      switches: 'Stradina Route des Fraches oltre Le Trait fino a Tinette (1,8 km); pista e sentiero fino al Jas des Terres du Roux (3,4 km); pista in terra oltre La Pévouilloue (5,3 km); pista fino a Le Jas des Agneaux (6,8 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        PATOU[1],
        'I primi 1,8 km all’andata e al ritorno seguono la Route des Fraches, una stradina tranquilla aperta alle auto: lì tieni il cane al guinzaglio'
      ]
    }
  },

  // ---------------------------------------------------------------- gr6288807-6
  {
    id: 'provence-haut-montsalier-banon',
    key: 'gr6288807-6',
    osmRelation: 6288807,
    name: 'Haut Montsalier from Banon',
    slug: 'haut-montsalier-from-banon',
    itName: 'Haut Montsalier da Banon',
    gloss: 'a short there-and-back from Banon on the GR de Pays Petit Tour de la Montagne de Lure, along a track over the plateau to the ruins of Haut Montsalier',
    pageName: PLURE,
    page: 'https://www.openstreetmap.org/relation/6288807',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Petit Tour de la Montagne de Lure» · FFRP (réseau GR) · OpenStreetMap relation 6288807',
    area: 'Banon – Avenue Pierre de Courtois – Haut Montsalier (Banon, Montsalier)',
    km1: 5.2,
    distance: 5.2,
    elevation: 166,
    hours: '1.75',
    comment: 'GR de Pays stage as a there-and-back: one stretch of the Petit Tour de la Montagne de Lure (OpenStreetMap relation 6288807, network rwn, yellow-and-red waymarks) from Banon to the ruins of Haut Montsalier (2.61 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 5.2 km, 166 m of climb and 1:45 h are measured by ORMA on the waymarked line, between 774 m and 894 m. Communes: Banon and Montsalier (Alpes-de-Haute-Provence). Park: none. Protected areas: none on the line. Roads: 12 m of tertiary or bigger counting both ways; quiet lanes about 5% (112 m of the Avenue Pierre de Courtois at the start). OSM: no mountain_hiking (T2). No dog rule found for the communes; no board lead rule.',
    startLabel: 'The Avenue Pierre de Courtois in Banon, by the fuel station, where the GR de Pays leaves the village',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Avenue Pierre de Courtois in Banon, near the fuel station, where the GR de Pays leaves the village.',
      sequence: 'From the Avenue Pierre de Courtois in Banon, follow the yellow-and-red waymarks along the avenue for about 110 m, past the fuel station, then onto a track. Stay on this track for about 2.5 km over the plateau; at about 1.1 km it passes about 50 m from the Aven du Défens n° 2, a natural shaft. At about 2.6 km you reach the ruins of Haut Montsalier: turn round at Haut Montsalier and walk back the same way.',
      switches: 'Avenue Pierre de Courtois past the fuel station (0.1 km); track over the plateau, past the Aven du Défens n° 2 (1.1 km), to Haut Montsalier (2.6 km); back the same way.'
    },
    routeNumbers: 'From the Avenue Pierre de Courtois in Banon, follow the yellow-and-red waymarks of the GR de Pays Petit Tour de la Montagne de Lure along the track to Haut Montsalier; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR de Pays Petit Tour de la Montagne de Lure: out to the ruins of Haut Montsalier and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 5.2 km there and back, 166 m of climb, 1:45 h, between 774 m and 894 m. No figures are published for this stretch; the stored line is the GR de Pays Petit Tour de la Montagne de Lure in OpenStreetMap (relation 6288807), walked out to Haut Montsalier and back.',
    photo: null,
    photoWanted: 'the ruins of Haut Montsalier, or the track over the plateau west of Banon',
    shade: 47,
    heat: 'high',
    hazards: [
      FIRE['04'][0],
      HEAT[0],
      'About 1.1 km from Banon the track passes about 50 m from the Aven du Défens n° 2, a natural shaft in the limestone: keep your dog on the track and on a lead there'
    ],
    terrainType: 'Track',
    shadeDesc: "Partly shaded: about 45% of the way runs through woodland, the rest is open",
    terrainDesc: 'After a short stretch of street at the edge of Banon, the whole walk is on a single track over the limestone plateau west of the village, out to the ruins of Haut Montsalier. Slopes are gentle.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk starts on an avenue in Banon by a fuel station: keep the lead on until you are on the track. Natural shafts (avens) open in the limestone near the track, so keep your dog close.',
    tips: 'Start on the Avenue Pierre de Courtois in Banon: 5.2 km with 166 m of climb, 1:45 h there and back as measured on the waymarked route. A short walk for cooler days; in summer, start early.',
    desc: 'A short there-and-back from Banon on the GR de Pays Petit Tour de la Montagne de Lure, on a track over the plateau to the ruins of Haut Montsalier: 5.2 km, 1:45 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 6288807 «${PLURE}» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      `Alpes-de-Haute-Provence tourism, page on the GR de Pays les Tours de Lure (the relation’s source): ${LURE_URL}`
    ],
    links: [
      { label: `OpenStreetMap: ${PLURE}`, url: 'https://www.openstreetmap.org/relation/6288807' },
      { label: 'Tourisme Alpes-de-Haute-Provence: GR de Pays les Tours de Lure', url: LURE_URL }
    ],
    line: { guidefile: 'provence-18/gr6288807-6.gpx', km: 5.21, ascent: 166, time: '1:45', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno da Banon sul GR de Pays Petit Tour de la Montagne de Lure, lungo una pista sull’altopiano fino alle rovine di Haut Montsalier',
      desc: 'Un breve andata e ritorno da Banon sul GR de Pays Petit Tour de la Montagne de Lure, su una pista sull’altopiano fino alle rovine di Haut Montsalier: 5,2 km, 1:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dall’Avenue Pierre de Courtois a Banon: 5,2 km con 166 m di dislivello, 1:45 h andata e ritorno come misurato sul percorso segnato. Una camminata breve per le giornate fresche; d’estate parti presto.',
      terrainType: 'Pista',
      shadeDesc: "In parte all’ombra: circa il 45% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Dopo un breve tratto di strada al margine di Banon, tutto il percorso segue un’unica pista sull’altopiano calcareo a ovest del paese, fino alle rovine di Haut Montsalier. Le pendenze sono dolci.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso parte da un viale di Banon vicino a un distributore di benzina: tieni il guinzaglio finché non sei sulla pista. Vicino alla pista si aprono pozzi naturali (aven) nel calcare, quindi tieni il cane vicino.',
      startLabel: 'L’Avenue Pierre de Courtois a Banon, vicino al distributore, dove il GR de Pays lascia il paese',
      start: 'Parti dall’Avenue Pierre de Courtois a Banon, vicino al distributore di benzina, dove il GR de Pays lascia il paese.',
      sequence: 'Dall’Avenue Pierre de Courtois a Banon segui i segnavia giallo-rossi lungo il viale per circa 110 m, oltre il distributore, poi prendi una pista. Resta su questa pista per circa 2,5 km sull’altopiano; a circa 1,1 km passa a circa 50 m dall’Aven du Défens n° 2, un pozzo naturale. A circa 2,6 km arrivi alle rovine di Haut Montsalier: torna indietro da Haut Montsalier per la stessa strada.',
      switches: 'Avenue Pierre de Courtois oltre il distributore (0,1 km); pista sull’altopiano, oltre l’Aven du Défens n° 2 (1,1 km), fino a Haut Montsalier (2,6 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        HEAT[1],
        'A circa 1,1 km da Banon la pista passa a circa 50 m dall’Aven du Défens n° 2, un pozzo naturale nel calcare: lì tieni il cane sulla pista e al guinzaglio'
      ]
    }
  },

  // ---------------------------------------------------------------- gr11301315-3
  {
    id: 'provence-saint-martin-de-bromes-from-greoux-les-bains',
    key: 'gr11301315-3',
    osmRelation: 11301315,
    name: 'Saint-Martin-de-Brômes from Gréoux-les-Bains',
    slug: 'saint-martin-de-bromes-from-greoux-les-bains',
    itName: 'Saint-Martin-de-Brômes da Gréoux-les-Bains',
    gloss: 'a there-and-back from the Promenade Henri Atger at Gréoux-les-Bains on the Tour du lac d’Esparron, over the Canal de Pontoise and up long tracks across the plateau to the church of Saint-Martin at Saint-Martin-de-Brômes',
    pageName: 'Tour du lac d’Esparron',
    page: 'https://www.cheminsdesparcs.fr/trek/64988-GREOUX-LES-BAINS---Le-Tour-du-lac-d-Esparron',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Tour du lac d’Esparron» · FFRP (réseau GR) · OpenStreetMap relation 11301315',
    area: 'Gréoux-les-Bains (L’Iscle) – Canal de Pontoise – La Palud – Draille de la Partie – Basset – Saint-Martin-de-Brômes (Gréoux-les-Bains, Saint-Martin-de-Brômes)',
    km1: 11.3,
    distance: 11.3,
    elevation: 343,
    hours: '3.75',
    comment: 'Regional route stage as a there-and-back: one stretch of the Tour du lac d’Esparron (OpenStreetMap relation 11301315, network rwn, waymarked; no waymark colour in OSM), a five-day tour from Gréoux-les-Bains, from the Promenade Henri Atger near La Paludette to the Église Saint-Martin at Saint-Martin-de-Brômes (5.66 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 11.3 km, 343 m of climb and 3:45 h are measured by ORMA on the waymarked line, between 307 m and 514 m. Communes: Gréoux-les-Bains and Saint-Martin-de-Brômes (Alpes-de-Haute-Provence), in the Parc naturel régional du Verdon (named as a place only). Protected areas: none on the line. Roads: 49 m of tertiary or bigger counting both ways; quiet lanes about 24% (service lanes at Gréoux, the Chemin de Pauron, the Route de Valensole and the Rue Grande into Saint-Martin-de-Brômes). OSM: no mountain_hiking (T2). No dog rule found for the communes; no board lead rule.',
    startLabel: 'The Promenade Henri Atger at Gréoux-les-Bains, near La Paludette',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Promenade Henri Atger at Gréoux-les-Bains, about 300 m from La Paludette.',
      sequence: 'From the Promenade Henri Atger, follow the waymarks of the Tour du lac d’Esparron past the L’Iscle signpost at about 150 m and along a service lane and the Chemin de Babaou past the Saint-Christol signpost, crossing the Canal de Pontoise at about 400 m. At the La Palud signpost, about 600 m from the start, take a track. Tracks, stony for the first 2 km, climb across the plateau to the Marchand de Nuages signpost at about 3.4 km, the Draille de la Partie signpost (515 m) at about 3.8 km and the Basset signpost at about 4.1 km. Keep on the track to about 4.8 km, then follow the Chemin de Pauron, a quiet lane, down to Saint-Martin-de-Brômes. Past the La Combe signpost at about 5.4 km, the Route de Valensole and the Rue Grande bring you to the Église Saint-Martin in the village, about 5.7 km from the start: turn round at the Église Saint-Martin and walk back the same way.',
      switches: 'L’Iscle and Saint-Christol signposts; over the Canal de Pontoise (0.4 km); La Palud signpost, onto a track (0.6 km); tracks over the plateau past Marchand de Nuages (3.4 km), Draille de la Partie (3.8 km) and Basset (4.1 km); Chemin de Pauron down to Saint-Martin-de-Brômes (4.8 km); La Combe signpost, Route de Valensole and Rue Grande to the Église Saint-Martin (5.7 km); back the same way.'
    },
    routeNumbers: 'From the Promenade Henri Atger at Gréoux-les-Bains, follow the waymarks of the Tour du lac d’Esparron over the Canal de Pontoise, up the tracks past the Draille de la Partie and down to Saint-Martin-de-Brômes; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the Tour du lac d’Esparron: out to the Église Saint-Martin at Saint-Martin-de-Brômes and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 11.3 km there and back, 343 m of climb, 3:45 h, between 307 m and 514 m. No figures are published for this stretch; the stored line is the Tour du lac d’Esparron in OpenStreetMap (relation 11301315), walked out to the Église Saint-Martin at Saint-Martin-de-Brômes and back.',
    photo: null,
    photoWanted: 'the track on the plateau near the Draille de la Partie, or Saint-Martin-de-Brômes seen from the Chemin de Pauron',
    shade: 28,
    heat: 'high',
    hazards: [
      FIRE['04'][0],
      HEAT[0],
      'The last 900 m before Saint-Martin-de-Brômes, and the first few hundred metres at Gréoux, are on quiet lanes and village streets: keep your dog on a lead there'
    ],
    terrainType: 'Tracks and quiet lanes',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 30% of it",
    terrainDesc: 'From the edge of Gréoux-les-Bains the route crosses the Canal de Pontoise and climbs on long tracks, stony at first, over the plateau, then drops on a quiet lane into the village of Saint-Martin-de-Brômes. The area lies in the Parc naturel régional du Verdon. Climbs are moderately steep.',
    waterDesc: NO_WATER,
    dogNotes: 'About a quarter of the walk is on quiet lanes and village streets at each end, so keep the lead handy. The stony tracks on the plateau can be hard on paws in the heat.',
    tips: 'Start on the Promenade Henri Atger at Gréoux-les-Bains: 11.3 km with 343 m of climb, 3:45 h there and back as measured on the waymarked route. In summer, start early.',
    desc: 'A there-and-back from Gréoux-les-Bains on the Tour du lac d’Esparron, over the Canal de Pontoise and across the plateau to Saint-Martin-de-Brômes: 11.3 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 11301315 «Tour du lac d’Esparron» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      'Chemins des Parcs page of the tour (the relation’s website): https://www.cheminsdesparcs.fr/trek/64988-GREOUX-LES-BAINS---Le-Tour-du-lac-d-Esparron'
    ],
    links: [
      { label: 'OpenStreetMap: Tour du lac d’Esparron', url: 'https://www.openstreetmap.org/relation/11301315' },
      { label: 'Chemins des Parcs: Gréoux-les-Bains – Le Tour du lac d’Esparron', url: 'https://www.cheminsdesparcs.fr/trek/64988-GREOUX-LES-BAINS---Le-Tour-du-lac-d-Esparron' }
    ],
    line: { guidefile: 'provence-18/gr11301315-3.gpx', km: 11.32, ascent: 343, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla Promenade Henri Atger a Gréoux-les-Bains sul Tour du lac d’Esparron, oltre il Canal de Pontoise e su lunghe piste sull’altopiano fino alla chiesa di Saint-Martin a Saint-Martin-de-Brômes',
      desc: 'Un andata e ritorno da Gréoux-les-Bains sul Tour du lac d’Esparron, oltre il Canal de Pontoise e attraverso l’altopiano fino a Saint-Martin-de-Brômes: 11,3 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla Promenade Henri Atger a Gréoux-les-Bains: 11,3 km con 343 m di dislivello, 3:45 h andata e ritorno come misurato sul percorso segnato. D’estate parti presto.',
      terrainType: 'Piste e stradine tranquille',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 30%",
      terrainDesc: 'Dal margine di Gréoux-les-Bains il percorso attraversa il Canal de Pontoise e sale su lunghe piste, sassose all’inizio, sull’altopiano, poi scende su una stradina tranquilla nel paese di Saint-Martin-de-Brômes. La zona è nel Parc naturel régional du Verdon. Le salite sono moderatamente ripide.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Circa un quarto del percorso è su stradine tranquille e vie di paese alle due estremità, quindi tieni il guinzaglio a portata di mano. Le piste sassose dell’altopiano possono essere dure per i polpastrelli con il caldo.',
      startLabel: 'La Promenade Henri Atger a Gréoux-les-Bains, vicino a La Paludette',
      start: 'Parti dalla Promenade Henri Atger a Gréoux-les-Bains, a circa 300 m da La Paludette.',
      sequence: 'Dalla Promenade Henri Atger segui i segnavia del Tour du lac d’Esparron oltre la palina L’Iscle a circa 150 m e lungo una stradina di servizio e il Chemin de Babaou oltre la palina Saint-Christol, attraversando il Canal de Pontoise a circa 400 m. Alla palina La Palud, a circa 600 m dalla partenza, prendi una pista. Le piste, sassose per i primi 2 km, salgono sull’altopiano fino alla palina Marchand de Nuages a circa 3,4 km, alla palina Draille de la Partie (515 m) a circa 3,8 km e alla palina Basset a circa 4,1 km. Resta sulla pista fino a circa 4,8 km, poi segui il Chemin de Pauron, una stradina tranquilla, in discesa verso Saint-Martin-de-Brômes. Oltre la palina La Combe a circa 5,4 km, la Route de Valensole e la Rue Grande ti portano all’Église Saint-Martin in paese, a circa 5,7 km dalla partenza: torna indietro dall’Église Saint-Martin per la stessa strada.',
      switches: 'Paline L’Iscle e Saint-Christol; oltre il Canal de Pontoise (0,4 km); palina La Palud, su una pista (0,6 km); piste sull’altopiano oltre Marchand de Nuages (3,4 km), Draille de la Partie (3,8 km) e Basset (4,1 km); Chemin de Pauron in discesa verso Saint-Martin-de-Brômes (4,8 km); palina La Combe, Route de Valensole e Rue Grande fino all’Église Saint-Martin (5,7 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        HEAT[1],
        'Gli ultimi 900 m prima di Saint-Martin-de-Brômes, e le prime centinaia di metri a Gréoux, sono su stradine tranquille e vie di paese: lì tieni il cane al guinzaglio'
      ]
    }
  },

  // ---------------------------------------------------------------- gr21646869-1
  {
    id: 'provence-verdon-banks-from-sainte-croix-du-verdon',
    key: 'gr21646869-1',
    osmRelation: 21646869,
    name: 'Banks of the Verdon from Sainte-Croix-du-Verdon',
    slug: 'banks-of-the-verdon-from-sainte-croix-du-verdon',
    itName: 'Rive del Verdon da Sainte-Croix-du-Verdon',
    gloss: 'a there-and-back from a car park at Sainte-Croix-du-Verdon on day 2 of the Tour du lac de Sainte-Croix, on a path and then a track across the Ravin des Cuguillettes down to the Verdon',
    pageName: 'Tour du lac de Sainte-Croix Jour 2 : Sainte-Croix - Baudinard',
    page: 'https://www.cheminsdesparcs.fr/trek/75159-JOUR-2---Tour-du-lac-de-Sainte-Croix-%3A-Sainte-Croix---Baudinard?parentId=75451',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Tour du lac de Sainte-Croix Jour 2 : Sainte-Croix - Baudinard» · FFRP (réseau GR) · OpenStreetMap relation 21646869',
    area: 'Sainte-Croix-du-Verdon – Ravin de la Feriguière – Ravin des Cuguillettes – the Verdon (Sainte-Croix-du-Verdon, Montagnac-Montpezat)',
    km1: 9.3,
    distance: 9.3,
    elevation: 240,
    hours: '3',
    comment: 'Regional route stage as a there-and-back: the first part of day 2 of the Tour du lac de Sainte-Croix (OpenStreetMap relation 21646869, network rwn, waymarked; no waymark colour in OSM), from a car park at Sainte-Croix-du-Verdon to the water of the Verdon (4.64 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back). The relation’s 15.3 km / +587 m are for the whole stage to Baudinard, not this piece; so 9.3 km, 240 m of climb and 3:00 h are measured by ORMA on the waymarked line, between 411 m and 554 m. Communes: Sainte-Croix-du-Verdon and Montagnac-Montpezat (Alpes-de-Haute-Provence), in the Parc naturel régional du Verdon (named as a place only). Not on the Sentier Blanc-Martel and not at the Garde-Canal (Quinson). Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; no quiet lanes (path 2 km, then track 2.6 km each way). OSM: no mountain_hiking (T2). No dog rule found for the communes; no board lead rule.',
    startLabel: 'A car park at Sainte-Croix-du-Verdon, on day 2 of the Tour du lac de Sainte-Croix',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at Sainte-Croix-du-Verdon where day 2 of the Tour du lac de Sainte-Croix sets off.',
      sequence: 'From the car park at Sainte-Croix-du-Verdon, follow the waymarks of the Tour du lac de Sainte-Croix along a path; at about 800 m you pass the Ravin de la Feriguière signpost. Stay on the path for about 2 km in all, then carry on along a track for about 2.6 km, crossing the Ravin des Cuguillettes at about 3.9 km. At about 4.6 km the track reaches the Verdon: turn round at the Verdon and walk back the same way.',
      switches: 'Path past the Ravin de la Feriguière signpost (0.8 km) for about 2 km; track across the Ravin des Cuguillettes (3.9 km) to the Verdon (4.6 km); back the same way.'
    },
    routeNumbers: 'From the car park at Sainte-Croix-du-Verdon, follow the waymarks of the Tour du lac de Sainte-Croix along the path and then the track down to the Verdon; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the Tour du lac de Sainte-Croix (day 2): out to the Verdon and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.3 km there and back, 240 m of climb, 3:00 h, between 411 m and 554 m. No figures are published for this stretch (the 15.3 km and 587 m given for day 2 cover the whole stage to Baudinard); the stored line is the Tour du lac de Sainte-Croix day 2 in OpenStreetMap (relation 21646869), walked out to the Verdon and back.',
    photo: null,
    photoWanted: 'the track where it reaches the Verdon, or the path above Sainte-Croix-du-Verdon',
    shade: 79,
    heat: 'high',
    hazards: [
      FIRE['04'][0],
      HEAT[0]
    ],
    terrainType: 'Path and track',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'The first day-2 stretch of the Tour du lac de Sainte-Croix, described as a stage of lakes, gorges and forests on the old charcoal burners’ paths: a path and then a track lead from Sainte-Croix-du-Verdon across two ravines down to the Verdon, in the Parc naturel régional du Verdon. The way down and back up is gentle to moderately steep.',
    waterDesc: NO_WATER,
    dogNotes: 'There is no road on the way: path and track all along. Near the water keep your dog on a lead.',
    tips: 'Start at the car park at Sainte-Croix-du-Verdon: 9.3 km with 240 m of climb, 3:00 h there and back as measured on the waymarked route. The climb comes on the way back, so keep some energy and water for it.',
    desc: 'A there-and-back from Sainte-Croix-du-Verdon on day 2 of the Tour du lac de Sainte-Croix, on a path and a track down to the Verdon: 9.3 km, 3:00 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 21646869 «Tour du lac de Sainte-Croix Jour 2 : Sainte-Croix - Baudinard» (${RWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`,
      'Chemins des Parcs page of day 2 (the relation’s website): https://www.cheminsdesparcs.fr/trek/75159-JOUR-2---Tour-du-lac-de-Sainte-Croix-%3A-Sainte-Croix---Baudinard?parentId=75451'
    ],
    links: [
      { label: 'OpenStreetMap: Tour du lac de Sainte-Croix Jour 2 : Sainte-Croix - Baudinard', url: 'https://www.openstreetmap.org/relation/21646869' },
      { label: 'Chemins des Parcs: Jour 2 – Tour du lac de Sainte-Croix : Sainte-Croix – Baudinard', url: 'https://www.cheminsdesparcs.fr/trek/75159-JOUR-2---Tour-du-lac-de-Sainte-Croix-%3A-Sainte-Croix---Baudinard?parentId=75451' }
    ],
    line: { guidefile: 'provence-18/gr21646869-1.gpx', km: 9.28, ascent: 240, time: '3:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio a Sainte-Croix-du-Verdon sulla seconda tappa del Tour du lac de Sainte-Croix, su un sentiero e poi una pista oltre il Ravin des Cuguillettes fino al Verdon',
      desc: 'Un andata e ritorno da Sainte-Croix-du-Verdon sulla seconda tappa del Tour du lac de Sainte-Croix, su un sentiero e una pista fino al Verdon: 9,3 km, 3:00 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio di Sainte-Croix-du-Verdon: 9,3 km con 240 m di dislivello, 3:00 h andata e ritorno come misurato sul percorso segnato. La salita arriva al ritorno, quindi tieni da parte energie e acqua.',
      terrainType: 'Sentiero e pista',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Il primo tratto della seconda tappa del Tour du lac de Sainte-Croix, descritta come una tappa tra laghi, gole e boschi sui vecchi sentieri dei carbonai: un sentiero e poi una pista portano da Sainte-Croix-du-Verdon, oltre due valloni, fino al Verdon, nel Parc naturel régional du Verdon. La discesa e la risalita vanno da dolci a moderatamente ripide.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Lungo il percorso non ci sono strade: sentiero e pista per tutto il tragitto. Vicino all’acqua tieni il cane al guinzaglio.',
      startLabel: 'Un parcheggio a Sainte-Croix-du-Verdon, sulla seconda tappa del Tour du lac de Sainte-Croix',
      start: 'Parti dal parcheggio di Sainte-Croix-du-Verdon da cui inizia la seconda tappa del Tour du lac de Sainte-Croix.',
      sequence: 'Dal parcheggio di Sainte-Croix-du-Verdon segui i segnavia del Tour du lac de Sainte-Croix lungo un sentiero; a circa 800 m passi la palina Ravin de la Feriguière. Resta sul sentiero per circa 2 km in tutto, poi prosegui su una pista per circa 2,6 km, attraversando il Ravin des Cuguillettes a circa 3,9 km. A circa 4,6 km la pista arriva al Verdon: torna indietro dal Verdon per la stessa strada.',
      switches: 'Sentiero oltre la palina Ravin de la Feriguière (0,8 km) per circa 2 km; pista oltre il Ravin des Cuguillettes (3,9 km) fino al Verdon (4,6 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['04'][1],
        HEAT[1]
      ]
    }
  },

  // ---------------------------------------------------------------- gr16707877-0
  {
    id: 'provence-pic-des-mouches-puyloubier',
    key: 'gr16707877-0',
    osmRelation: 16707877,
    name: 'Pic des Mouches from Puyloubier',
    slug: 'pic-des-mouches-from-puyloubier',
    itName: 'Pic des Mouches da Puyloubier',
    gloss: 'a there-and-back from Puyloubier on the GR 9, up a steep mountain path past the Oratoire de Malivert and the Garagaï de Cagoloup to the Pic des Mouches, the top of the Sainte-Victoire',
    pageName: 'GR 9, Les 4 Départements – Trets',
    page: 'https://www.openstreetmap.org/relation/16707877',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR 9, Les 4 Départements – Trets» · FFRP (réseau GR) · OpenStreetMap relation 16707877',
    area: 'Puyloubier – Oratoire de Malivert – Garagaï de Cagoloup – Pic des Mouches (Puyloubier, Vauvenargues)',
    km1: 8.9,
    distance: 8.9,
    elevation: 643,
    hours: '4.5',
    comment: 'GR stage as a there-and-back: one stretch of the GR 9 (OpenStreetMap relation 16707877, network nwn, red-and-white waymarks; the relation’s description «Du Jura à la Méditerranée, 4 départements - Trets» names the GR 9) from Puyloubier to the Pic des Mouches (4.45 km), walked out and back on the same path (owner rule: single stage of a multi-day route as same-path out-and-back); no figures are published for this piece, so 8.9 km, 643 m of climb and 4:30 h are measured by ORMA on the waymarked line, between 346 m and 989 m (the summit is marked 1,011 m). Communes: Puyloubier and Vauvenargues (Bouches-du-Rhône). Park: none. Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; quiet lanes about 12% (village streets in Puyloubier, about 480 m each way). OSM: mountain_hiking (T2) 3,932 m each way, about 7.9 km both ways → caution line; no demanding_mountain_hiking. The path passes the Garagaï de Cagoloup, a deep sinkhole, at about 4 km. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The car park by the village of Puyloubier, on the GR 9',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the village of Puyloubier, on the GR 9.',
      sequence: 'From the car park at Puyloubier, follow the red-and-white waymarks of the GR 9 past Le Lavoir along the Avenue Pierre Jacquemet, the Grand Rue and the Rue du Portalet through the village, about 500 m in all. At about 500 m the GR leaves the village on a mountain path and climbs for about 1.7 km; a short track at about 2.3 km passes the Oratoire de Malivert, a wayside shrine. The path then climbs steeply for about 2 km more; at about 4 km it passes close to the Garagaï de Cagoloup, a deep sinkhole. At about 4.45 km you reach the Pic des Mouches (1,011 m), the top of the Sainte-Victoire: turn round at the Pic des Mouches and walk back the same way.',
      switches: 'Village streets of Puyloubier (0.5 km); mountain path (1.7 km); short track past the Oratoire de Malivert (2.4 km); steep mountain path past the Garagaï de Cagoloup (4 km) to the Pic des Mouches (4.45 km); back the same way.'
    },
    routeNumbers: 'From the car park at Puyloubier, follow the red-and-white waymarks of the GR 9 through the village, then up the mountain path past the Oratoire de Malivert to the Pic des Mouches; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 9: out to the Pic des Mouches and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 8.9 km there and back, 643 m of climb, 4:30 h, between 346 m and 989 m. No figures are published for this stretch; the stored line is the GR 9 in OpenStreetMap (relation 16707877), walked out to the Pic des Mouches and back.',
    photo: null,
    photoWanted: 'the GR 9 path on the ridge near the Pic des Mouches with the Sainte-Victoire cliffs, or the Oratoire de Malivert',
    shade: 20,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      'About 7.9 km of the walk, there and back, is mapped as a mountain path (T2): steep and rocky in places, with the Garagaï de Cagoloup, a deep sinkhole, close to the path near the top. Keep your dog close and on a lead there',
      HEAT[0]
    ],
    terrainType: 'Mountain path',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 20% of it",
    terrainDesc: 'From the village of Puyloubier the GR 9 climbs the Sainte-Victoire on a mountain path, past the Oratoire de Malivert, to the Pic des Mouches, the highest point of the massif. The climb is steep: more than 600 m in about 4 km.',
    waterDesc: NO_WATER,
    dogNotes: 'A steep, rocky climb for fit dogs only: take breaks and plenty of water. Near the top the path passes the Garagaï de Cagoloup, a deep sinkhole: keep your dog on a lead there.',
    tips: 'Start at the car park by the village of Puyloubier: 8.9 km with 643 m of climb, 4:30 h there and back as measured on the waymarked route. Best from autumn to spring; in summer start at dawn.',
    desc: 'A there-and-back from Puyloubier on the GR 9, up a steep mountain path past the Oratoire de Malivert and the Garagaï de Cagoloup to the Pic des Mouches: 8.9 km, 4:30 h there and back, as measured on the waymarked route.',
    sources: [
      `OpenStreetMap relation 16707877 «GR 9, Les 4 Départements – Trets» (${NWN}): the waymarked line; figures measured by ORMA on that line ${OWNER}`
    ],
    links: [
      { label: 'OpenStreetMap: GR 9, Les 4 Départements – Trets', url: 'https://www.openstreetmap.org/relation/16707877' }
    ],
    line: { guidefile: 'provence-18/gr16707877-0.gpx', km: 8.91, ascent: 643, time: '4:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Puyloubier sul GR 9, su un ripido sentiero di montagna oltre l’Oratoire de Malivert e il Garagaï de Cagoloup fino al Pic des Mouches, la cima della Sainte-Victoire',
      desc: 'Un andata e ritorno da Puyloubier sul GR 9, su un ripido sentiero di montagna oltre l’Oratoire de Malivert e il Garagaï de Cagoloup fino al Pic des Mouches: 8,9 km, 4:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino al paese di Puyloubier: 8,9 km con 643 m di dislivello, 4:30 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera; d’estate parti all’alba.',
      terrainType: 'Sentiero di montagna',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 20%",
      terrainDesc: 'Dal paese di Puyloubier il GR 9 sale sulla Sainte-Victoire con un sentiero di montagna, oltre l’Oratoire de Malivert, fino al Pic des Mouches, il punto più alto del massiccio. La salita è ripida: più di 600 m in circa 4 km.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una salita ripida e sassosa, solo per cani allenati: fai delle pause e porta molta acqua. Vicino alla cima il sentiero passa accanto al Garagaï de Cagoloup, una profonda voragine: lì tieni il cane al guinzaglio.',
      startLabel: 'Il parcheggio vicino al paese di Puyloubier, sul GR 9',
      start: 'Parti dal parcheggio vicino al paese di Puyloubier, sul GR 9.',
      sequence: 'Dal parcheggio di Puyloubier segui i segnavia bianco-rossi del GR 9 oltre Le Lavoir lungo l’Avenue Pierre Jacquemet, la Grand Rue e la Rue du Portalet attraverso il paese, circa 500 m in tutto. A circa 500 m il GR lascia il paese su un sentiero di montagna e sale per circa 1,7 km; una breve pista a circa 2,3 km passa vicino all’Oratoire de Malivert, un’edicola votiva. Poi il sentiero sale ripido per altri 2 km circa; a circa 4 km passa vicino al Garagaï de Cagoloup, una profonda voragine. A circa 4,45 km arrivi al Pic des Mouches (1.011 m), la cima della Sainte-Victoire: torna indietro dal Pic des Mouches per la stessa strada.',
      switches: 'Vie del paese di Puyloubier (0,5 km); sentiero di montagna (1,7 km); breve pista oltre l’Oratoire de Malivert (2,4 km); ripido sentiero di montagna oltre il Garagaï de Cagoloup (4 km) fino al Pic des Mouches (4,45 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        'Circa 7,9 km del percorso, tra andata e ritorno, sono segnati come sentiero di montagna (T2): ripido e sassoso in alcuni punti, con il Garagaï de Cagoloup, una profonda voragine, vicino al sentiero poco sotto la cima. Tieni il cane vicino e lì al guinzaglio',
        HEAT[1]
      ]
    }
  },
];

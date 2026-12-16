'use strict';
// Provence batch 8, OSM-only waymarked routes with an official keeper (measured figures, landmark directions), written from the osm8 fact packets (15 Dec 2026).

const FIRE = {
  '84': ['From 15 June to 15 September the Vaucluse prefecture closes the massifs on high fire-risk days (red level): check the next day’s map after 6 pm on risque-prevention-incendie.fr/vaucluse before you go',
         'Dal 15 giugno al 15 settembre la prefettura della Vaucluse chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/vaucluse prima di partire'],
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
  '13': ['From 1 June to 30 September the Bouches-du-Rhône prefecture closes the massifs on high fire-risk days (red): check the next day’s map after 6 pm on risque-prevention-incendie.fr/bouches-du-rhone before you go',
         'Dal 1° giugno al 30 settembre la prefettura delle Bouches-du-Rhône chiude i massicci nei giorni di forte rischio incendi (rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/bouches-du-rhone prima di partire'],
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
  '04': ['In summer the Alpes-de-Haute-Provence prefecture can close the massifs on high fire-risk days: check the map on risque-prevention-incendie.fr before you go',
         'D’estate la prefettura delle Alpes-de-Haute-Provence può chiudere i massicci nei giorni di forte rischio incendi: controlla la mappa su risque-prevention-incendie.fr prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
                     'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const NO_WATER = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';

const EOUVIERES_PDF = 'https://www.lacs-gorges-verdon.fr/pdf/8-Eouvieres-A4.pdf';

module.exports = [
  {
    id: 'provence-sentier-des-charbonniers-baudinard',
    key: 'o5438350',
    osmRelation: 5438350,
    name: 'Sentier des Charbonniers loop in the Domaine des Éouvières',
    slug: 'sentier-des-charbonniers-loop-in-the-domaine-des-eouvieres',
    itName: 'Anello del Sentier des Charbonniers nel Domaine des Éouvières',
    gloss: 'a short woodland loop in the Domaine des Éouvières at Baudinard-sur-Verdon, past old charcoal-burning sites to a viewpoint over the Baudinard gorge',
    pageName: 'Sentier des charbonniers',
    page: EOUVIERES_PDF,
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Sentier des charbonniers» · Domaine des Éouvières (Conservatoire du littoral, géré par la commune de Baudinard-sur-Verdon) · OpenStreetMap relation 5438350',
    area: 'Domaine des Éouvières – Charbonnière – Belvédère Gorge Baudinard – Four à charbon de bois (Baudinard-sur-Verdon)',
    km1: 1.9,
    distance: 1.9,
    elevation: 75,
    hours: '0.75',
    comment: 'OSM-only waymarked route: relation 5438350 «Sentier des charbonniers» (yellow bar, local network, no operator tag; its tags give distance 2 km and ascent 90 m, and its description says it leads to the viewpoint over the dam), a loop; ORMA measured 1.9 km, 75 m and 0:45 h on the line (drawn 1.91 km), between 506 m and 585 m, and these figures are used. Keeper: the Domaine des Éouvières, a Conservatoire du littoral property managed day to day by the commune of Baudinard-sur-Verdon; the commune’s discovery booklet «La forêt nourricière», published on the Lacs et Gorges du Verdon tourist office site, maps and describes the Sentier des charbonniers (viewpoint over the dam and the entrance to the Baudinard gorge half way, return down a dry valley with old terraces). Commune: Baudinard-sur-Verdon (Var). Protected areas: none on the line. Roads: none in ways_in_order or roads_shade; the whole line is path (1.91 km). OSM: no mountain_hiking (T2). Shade 100%. Dog rule: the booklet asks walkers to keep dogs on a lead («tenez vos chiens en laisse»); no municipal order found.',
    startLabel: 'The start of the waymarked loop in the Domaine des Éouvières (Baudinard-sur-Verdon)',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the start of the waymarked Sentier des Charbonniers in the Domaine des Éouvières, Baudinard-sur-Verdon.',
      sequence: 'From the start, follow the yellow waymarks along the path into the oak woods. After about 300 m you pass the ruins of a charcoal burner’s hut, and at about 0.8 km an old charcoal-burning site (Charbonnière). Just after, at about 0.9 km, the Belvédère Gorge Baudinard looks out over the dam and the entrance to the Baudinard gorge. The path then turns back down a dry valley with old stone terraces and, just before the end, passes the ruins of a charcoal kiln (Four à charbon de bois) to close the loop at the start, about 1.9 km in all.',
      switches: 'Yellow waymarks into the woods; charcoal burner’s hut ruins (0.3 km); Charbonnière (0.8 km); Belvédère Gorge Baudinard (0.9 km); down the dry valley; Four à charbon de bois and back to the start (1.9 km).'
    },
    routeNumbers: 'From the start in the Domaine des Éouvières, follow the yellow waymarks of the Sentier des Charbonniers up through the woods to the Belvédère Gorge Baudinard, then down the dry valley past the old charcoal kiln back to the start.',
    shapeNote: 'A short loop through the Éouvières woods to a viewpoint over the Baudinard gorge and back down a dry valley, as measured on the waymarked route (1.9 km, 75 m of climb, 0:45 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 1.9 km loop, 75 m of climb, 0:45 h, between 506 m and 585 m. No figures are published on the keeper’s booklet text; the stored line is the waymarked route in OpenStreetMap (relation 5438350), on the Domaine des Éouvières kept by the Conservatoire du littoral and the commune of Baudinard-sur-Verdon.',
    photo: null,
    photoWanted: 'the view from the Belvédère Gorge Baudinard over the dam and the entrance to the Baudinard gorge',
    shade: 100,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT_SHADED[0]
    ],
    terrainType: 'Woodland path',
    shadeDesc: 'Shaded all the way under holm and downy oaks.',
    terrainDesc: 'A stony path climbs through the holm-oak coppice of the Domaine des Éouvières, past old charcoal-burning sites and the ruins of a charcoal burner’s hut, to a viewpoint over the dam and the start of the Baudinard gorge. The way back follows a dry valley where old stone terraces are still easy to see.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on a lead: the Domaine des Éouvières booklet asks walkers to keep dogs on a lead (“tenez vos chiens en laisse”). The path is short and shaded, a good choice for a quiet walk with an older dog.',
    tips: 'Start at the start of the waymarked loop in the Domaine des Éouvières: 1.9 km with 75 m of climb, 0:45 h as measured on the waymarked route. The booklet warns the paths are stony: good shoes help.',
    desc: 'A short shaded loop in the Domaine des Éouvières at Baudinard-sur-Verdon, past old charcoal-burning sites to a viewpoint over the Baudinard gorge: 1.9 km, 0:45 h as measured on the waymarked route.',
    sources: [
      'Commune of Baudinard-sur-Verdon, Domaine des Éouvières discovery booklet «La forêt nourricière» (Conservatoire du littoral property managed by the commune), on the Lacs et Gorges du Verdon tourist office site: the Sentier des charbonniers walk and «tenez vos chiens en laisse»',
      'OpenStreetMap relation 5438350 «Sentier des charbonniers»: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)'
    ],
    links: [
      { label: 'Domaine des Éouvières booklet (Commune of Baudinard-sur-Verdon, PDF)', url: EOUVIERES_PDF },
      { label: 'OpenStreetMap: Sentier des charbonniers', url: 'https://www.openstreetmap.org/relation/5438350' }
    ],
    line: { guidefile: 'provence-8/o5438350.gpx', km: 1.91, ascent: 75, time: '0:45' },
    it: {
      gloss: 'un breve anello nel bosco del Domaine des Éouvières a Baudinard-sur-Verdon, oltre vecchie carbonaie fino a un belvedere sulla gola di Baudinard',
      desc: 'Un breve anello all’ombra nel Domaine des Éouvières a Baudinard-sur-Verdon, oltre vecchie carbonaie fino a un belvedere sulla gola di Baudinard: 1,9 km, 0:45 h come misurato sul percorso segnato.',
      tips: 'Parti dall’inizio dell’anello segnato nel Domaine des Éouvières: 1,9 km con 75 m di dislivello, 0:45 h come misurato sul percorso segnato. L’opuscolo avverte che i sentieri sono sassosi: servono buone scarpe.',
      terrainType: 'Sentiero nel bosco',
      shadeDesc: 'All’ombra per tutto il percorso, sotto lecci e roverelle.',
      terrainDesc: 'Un sentiero sassoso sale nel bosco ceduo di lecci del Domaine des Éouvières, oltre vecchie carbonaie e i ruderi di una capanna di carbonai, fino a un belvedere sulla diga e sull’inizio della gola di Baudinard. Il ritorno segue un vallone secco dove si vedono ancora bene i vecchi terrazzamenti in pietra.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane al guinzaglio: l’opuscolo del Domaine des Éouvières chiede di tenere i cani al guinzaglio (“tenez vos chiens en laisse”). Il sentiero è breve e all’ombra, una buona scelta per una passeggiata tranquilla con un cane anziano.',
      startLabel: 'L’inizio dell’anello segnato nel Domaine des Éouvières (Baudinard-sur-Verdon)',
      start: 'Parti dall’inizio del Sentier des Charbonniers segnato nel Domaine des Éouvières, a Baudinard-sur-Verdon.',
      sequence: 'Dalla partenza segui i segnavia gialli lungo il sentiero nel querceto. Dopo circa 300 m passi i ruderi di una capanna di carbonai e a circa 0,8 km una vecchia carbonaia (Charbonnière). Subito dopo, a circa 0,9 km, il Belvédère Gorge Baudinard guarda sulla diga e sull’inizio della gola di Baudinard. Poi il sentiero torna giù per un vallone secco con vecchi terrazzamenti in pietra e, poco prima della fine, passa i ruderi di un forno da carbone (Four à charbon de bois) e chiude l’anello alla partenza, circa 1,9 km in tutto.',
      switches: 'Segnavia gialli nel bosco; ruderi della capanna dei carbonai (0,3 km); Charbonnière (0,8 km); Belvédère Gorge Baudinard (0,9 km); giù per il vallone secco; Four à charbon de bois e ritorno alla partenza (1,9 km).',
      hazards: [
        FIRE['83'][1],
        HEAT_SHADED[1]
      ]
    }
  },
  {
    id: 'provence-chemin-de-la-chapelle-gassin',
    key: 'o8254335',
    osmRelation: 8254335,
    name: 'Chemin de la Chapelle loop from Gassin',
    slug: 'chemin-de-la-chapelle-loop-from-gassin',
    itName: 'Anello del Chemin de la Chapelle da Gassin',
    gloss: 'a loop from the car parks below Gassin village through woods and vineyards on the Sentier du Vallat and the Sentier des Sources, back up through the village',
    pageName: 'Chemin de la chapelle Notre-Dame-de-la-Compassion',
    page: 'https://gassin.eu/fr/loisirs/loisirs-sportifs/gassin/randonnee-du-chemin-de-la-chapelle-notre-dame-de-la-compassion-4685672/',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Chemin de la chapelle Notre-Dame-de-la-Compassion» · Office de tourisme de Gassin · OpenStreetMap relation 8254335',
    area: 'Chapelle Notre-Dame-de-la-Consolation – Chemin de Riboty – Sentier du Vallat – Sentier des Sources – Gassin village (Gassin)',
    km1: 3.9,
    distance: 3.9,
    elevation: 117,
    hours: '1.25',
    comment: 'OSM-only waymarked route: relation 8254335 «Chemin de la chapelle Notre-Dame-de-la-Compassion», operator Office de tourisme de Gassin, website on gassin.eu, a loop; ORMA measured 3.9 km, 117 m and 1:15 h on the line (drawn 3.86 km), between 60 m and 176 m, and these figures are used. The tourist office page gives 4.1 km and 222 m (no time), with an optional detour to the Brûlat mill not in the line; blue waymarks and signposts. Commune: Gassin (Var). Protected areas: none. Roads (ways_in_order): no tertiary or bigger in the ways (roads_shade counts 120 m of tertiary where the line meets the Route de la Vignus and the Route de Coste Brigade); residential 440 m (Sentier de Gassin, Chemin du Puits Saint-Jean, Rue Saint-Jean-Baptiste), living streets 335 m (Place Neuve, Montée Ven Terraou) and 138 m of service lane: about 0.9 km of 3.86 km (24%), mostly the walk back through the village; the rest is path (2.07 km) and track (0.65 km). OSM: 485 m mountain_hiking (T2) on the Chemin de la Chapelle and the Chemin du Vallat → caution line. Shade 74%. Mostly woodland and vineyard paths; the village stretch is the last 0.9 km. Dog rule: none found; no municipal order known for Gassin.',
    startLabel: 'The car parks below Gassin village (Parking P2 and Parking de la Chapelle), the start of the waymarked loop',
    guidance: {
      mode: 'landmarks',
      start: 'Start by the Parking P2 and the Parking de la Chapelle below Gassin village, next to the Chapelle Notre-Dame-de-la-Consolation.',
      sequence: 'From the car parks, pass the Chapelle Notre-Dame-de-la-Consolation and follow the waymarks down the Chemin de la Chapelle Notre-Dame-de-la-Consolation, a dirt path, for about 500 m. Cross the Sentier de Gassin lane and follow the Chemin de Riboty, a track, for about 650 m. At about 1.3 km the route takes a steeper, rougher path (the Chemin de la Chapelle again) for about 400 m, then the Sentier du Vallat for about 500 m and the Sentier des Sources for about 550 m. A short rough stretch of the Chemin du Vallat brings you, at about 2.8 km, to the Chemin du Puits Saint-Jean. Walk up the lane and the Rue Saint-Jean-Baptiste into Gassin village, past two old wells, across the Place Neuve near the Porte des Sarrazins, then down the Montée Ven Terraou past the Oratoire Saint-Joseph and the Saint-Joseph monument. The last 140 m follow the Chemin de la Chapelle lane back to the car parks.',
      switches: 'Chemin de la Chapelle path (0.5 km); Chemin de Riboty track (0.65 km); rough path from about 1.3 km; Sentier du Vallat; Sentier des Sources; Chemin du Vallat to the Chemin du Puits Saint-Jean (about 2.8 km); Rue Saint-Jean-Baptiste and Place Neuve through the village; Montée Ven Terraou past the Oratoire Saint-Joseph; Chemin de la Chapelle lane back to the start.'
    },
    routeNumbers: 'From the car parks below Gassin, follow the blue waymarks and signposts of the tourist office route down past the chapel, along the Chemin de Riboty, the Sentier du Vallat and the Sentier des Sources, then up through the village and back down the Montée Ven Terraou.',
    shapeNote: 'A loop below Gassin through woods and vineyards and back through the old village, as measured on the waymarked route (3.9 km, 117 m of climb, 1:15 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 3.9 km loop, 117 m of climb, 1:15 h, between 60 m and 176 m. The Office de tourisme de Gassin lists 4.1 km and 222 m of climb (with an optional detour to the Brûlat mill); the stored line is the waymarked route in OpenStreetMap (relation 8254335, operator Office de tourisme de Gassin).',
    photo: null,
    photoWanted: 'the path through the woods or vineyards below Gassin with the hilltop village above',
    shade: 74,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT_SHADED[0],
      'About 0.5 km, on the Chemin de la Chapelle and the Chemin du Vallat, is mapped as a mountain path (T2): keep your dog close and take the steeper, rougher stretches slowly',
      'The last 0.9 km climbs through Gassin village on lanes and narrow streets: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Woodland and vineyard paths, village lanes',
    shadeDesc: 'Mostly shaded (about three-quarters of the walk) on the woodland paths; the village stretch is open.',
    terrainDesc: 'Dirt and stony paths and a farm track lead down from Gassin through the woods and past vineyards, by the Sentier des Sources, where the tourist office mentions a spring and a wash-house. The way back climbs into the old hilltop village on paved lanes and streets.',
    waterDesc: 'The tourist office page mentions a spring and a wash-house on the way but does not say the water is drinkable. Bring water and a bowl for your dog.',
    dogNotes: 'Two short stretches of the path are steep and rough: let your dog take them at its own pace. Clip the lead on before the Chemin du Puits Saint-Jean, where the route joins the village lanes.',
    tips: 'Start by the car parks below Gassin village: 3.9 km with 117 m of climb, 1:15 h as measured on the waymarked route. Best outside the summer heat.',
    desc: 'A loop from the car parks below Gassin through woods and vineyards on the Sentier du Vallat and the Sentier des Sources, back through the hilltop village: 3.9 km, 1:15 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 8254335 «Chemin de la chapelle Notre-Dame-de-la-Compassion», operator Office de tourisme de Gassin: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)',
      'Office de tourisme de Gassin, page «Randonnée du Chemin de la Chapelle Notre-Dame-de-la-Consolation»: 4.1 km, 222 m, blue waymarks and signposts: https://gassin.eu/fr/loisirs/loisirs-sportifs/gassin/randonnee-du-chemin-de-la-chapelle-notre-dame-de-la-compassion-4685672/'
    ],
    links: [
      { label: 'Office de tourisme de Gassin: Chemin de la Chapelle Notre-Dame-de-la-Consolation', url: 'https://gassin.eu/fr/loisirs/loisirs-sportifs/gassin/randonnee-du-chemin-de-la-chapelle-notre-dame-de-la-compassion-4685672/' },
      { label: 'OpenStreetMap: Chemin de la chapelle Notre-Dame-de-la-Compassion', url: 'https://www.openstreetmap.org/relation/8254335' }
    ],
    line: { guidefile: 'provence-8/o8254335.gpx', km: 3.86, ascent: 117, time: '1:15' },
    it: {
      gloss: 'un anello dai parcheggi sotto il villaggio di Gassin tra boschi e vigneti sul Sentier du Vallat e il Sentier des Sources, con ritorno su attraverso il villaggio',
      desc: 'Un anello dai parcheggi sotto Gassin tra boschi e vigneti sul Sentier du Vallat e il Sentier des Sources, con ritorno attraverso il villaggio arroccato: 3,9 km, 1:15 h come misurato sul percorso segnato.',
      tips: 'Parti dai parcheggi sotto il villaggio di Gassin: 3,9 km con 117 m di dislivello, 1:15 h come misurato sul percorso segnato. Meglio fuori dal caldo estivo.',
      terrainType: 'Sentieri nel bosco e tra i vigneti, stradine di paese',
      shadeDesc: 'Quasi tutto all’ombra (circa tre quarti del percorso) sui sentieri nel bosco; il tratto nel villaggio è scoperto.',
      terrainDesc: 'Sentieri di terra e di sassi e una pista agricola scendono da Gassin nel bosco e lungo i vigneti, per il Sentier des Sources, dove l’ufficio del turismo segnala una sorgente e un lavatoio. Il ritorno sale nel vecchio villaggio arroccato su stradine e vie lastricate.',
      waterDesc: 'La pagina dell’ufficio del turismo segnala una sorgente e un lavatoio lungo il percorso, ma non dice se l’acqua è potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Due brevi tratti del sentiero sono ripidi e accidentati: lascia che il cane li affronti con il suo passo. Aggancia il guinzaglio prima del Chemin du Puits Saint-Jean, dove il percorso entra nelle stradine del paese.',
      startLabel: 'I parcheggi sotto il villaggio di Gassin (Parking P2 e Parking de la Chapelle), l’inizio dell’anello segnato',
      start: 'Parti vicino al Parking P2 e al Parking de la Chapelle sotto il villaggio di Gassin, accanto alla Chapelle Notre-Dame-de-la-Consolation.',
      sequence: 'Dai parcheggi passa davanti alla Chapelle Notre-Dame-de-la-Consolation e segui i segnavia giù per il Chemin de la Chapelle Notre-Dame-de-la-Consolation, un sentiero in terra, per circa 500 m. Attraversa la stradina del Sentier de Gassin e segui il Chemin de Riboty, una pista, per circa 650 m. A circa 1,3 km il percorso prende un sentiero più ripido e accidentato (di nuovo il Chemin de la Chapelle) per circa 400 m, poi il Sentier du Vallat per circa 500 m e il Sentier des Sources per circa 550 m. Un breve tratto accidentato del Chemin du Vallat ti porta, a circa 2,8 km, al Chemin du Puits Saint-Jean. Sali per la stradina e la Rue Saint-Jean-Baptiste nel villaggio di Gassin, oltre due vecchi pozzi, attraversa la Place Neuve vicino alla Porte des Sarrazins, poi scendi per la Montée Ven Terraou oltre l’Oratoire Saint-Joseph e il monumento a San Giuseppe. Gli ultimi 140 m seguono la stradina del Chemin de la Chapelle fino ai parcheggi.',
      switches: 'Sentiero del Chemin de la Chapelle (0,5 km); pista del Chemin de Riboty (0,65 km); sentiero accidentato da circa 1,3 km; Sentier du Vallat; Sentier des Sources; Chemin du Vallat fino al Chemin du Puits Saint-Jean (circa 2,8 km); Rue Saint-Jean-Baptiste e Place Neuve nel villaggio; Montée Ven Terraou oltre l’Oratoire Saint-Joseph; stradina del Chemin de la Chapelle fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        HEAT_SHADED[1],
        'Circa 0,5 km, sul Chemin de la Chapelle e sul Chemin du Vallat, sono segnati come sentiero di montagna (T2): tieni il cane vicino e affronta con calma i tratti più ripidi e accidentati',
        'Gli ultimi 0,9 km salgono attraverso il villaggio di Gassin su stradine e vie strette: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  {
    id: 'provence-petite-camargue-saint-chamas',
    key: 'o9532474',
    osmRelation: 9532474,
    name: 'Petite Camargue loop from the D10 near Saint-Chamas',
    slug: 'petite-camargue-loop-from-the-d10-near-saint-chamas',
    itName: 'Anello della Petite Camargue dalla D10 vicino a Saint-Chamas',
    gloss: 'a flat loop on tracks round the wetland of the Petite Camargue on the shore of the Étang de Berre, south of Saint-Chamas',
    pageName: 'La petite Camargue',
    page: 'https://www.marseille-tourisme.com/offres/sentier-de-la-petite-camargue-de-st-chamas-saint-chamas-fr-3947759/',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «La petite Camargue» · Conservatoire d’espaces naturels de Provence-Alpes-Côte d’Azur (site du Conservatoire du littoral) · OpenStreetMap relation 9532474',
    area: 'Petite Camargue – shore of the Étang de Berre (Saint-Chamas, Berre-l’Étang)',
    km1: 3.7,
    distance: 3.7,
    elevation: 12,
    hours: '1',
    comment: 'OSM-only waymarked route: relation 9532474 «La petite Camargue», operator Conservatoire d’espaces naturels de Provence-Alpes-Côte d’Azur (blue bar, local network, roundtrip=yes; distance tag 4.5 km; description: round the Petite Camargue, partly along the Touloubre, which can be crossed to reach Les Palous — an onward option, not on the line), a loop; ORMA measured 3.7 km, 12 m and 1:00 h on the line (drawn 3.73 km), between about sea level and 14 m, and these figures are used. Keeper: the Conservatoire du littoral owns the site and opened the waymarked path, managed by the CEN PACA; the Office de tourisme de Marseille page (Provence Tourisme data) describes the marked trail, with parking on the D10. Communes: Saint-Chamas and Berre-l’Étang (Bouches-du-Rhône). Protected areas: none in the facts. Roads: none; the whole line is track (3.73 km). OSM: no mountain_hiking (T2). Shade 0%. Low but a coastal wetland and reed-bed nature trail, not farmland. Dog rule: none found; no municipal order known.',
    startLabel: 'The start of the waymarked loop near the Petite Camargue, by the D10 south of Saint-Chamas',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the start of the waymarked loop by the D10 south of Saint-Chamas; the tourist office gives the car park on the D10, less than a kilometre past the power station coming from Marseille.',
      sequence: 'From the start, follow the blue waymarks of the Petite Camargue route. The whole loop is on flat tracks round the wetland: the tourist office describes it along the shore of the Étang de Berre, past a viewpoint on the EDF dyke and a bird-watching platform, then round the main pond and back to the start, about 3.7 km in all.',
      switches: 'Blue waymarks from the start; flat tracks along the shore of the Étang de Berre; round the main pond; back to the start (3.7 km).'
    },
    routeNumbers: 'From the start by the D10, follow the blue waymarks of the Petite Camargue route along the shore of the Étang de Berre, then round the main pond and back to the start.',
    shapeNote: 'A flat loop on tracks round the Petite Camargue wetland, as measured on the waymarked route (3.7 km, 12 m of climb, 1:00 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 3.7 km loop, 12 m of climb, 1:00 h, between about sea level and 14 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 9532474, operator Conservatoire d’espaces naturels de Provence-Alpes-Côte d’Azur, on a Conservatoire du littoral site).',
    photo: null,
    photoWanted: 'the track between the reed beds and the Étang de Berre in the Petite Camargue',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0]
    ],
    terrainType: 'Flat wetland tracks',
    shadeDesc: 'No shade: the whole loop is open to the sun.',
    terrainDesc: 'Flat tracks run round the Petite Camargue, a wetland of ponds and reed beds on the shore of the Étang de Berre, owned by the Conservatoire du littoral. The tourist office mentions a viewpoint on the EDF dyke and a bird-watching platform on the way.',
    waterDesc: NO_WATER,
    dogNotes: 'The Petite Camargue is a bird wetland: keep your dog close and out of the ponds and reed beds so the birds are not disturbed.',
    tips: 'Start by the D10 south of Saint-Chamas: 3.7 km with 12 m of climb, 1:00 h as measured on the waymarked route. There is no shade: go in the cool months or early in the morning.',
    desc: 'A flat loop on tracks round the Petite Camargue wetland on the shore of the Étang de Berre near Saint-Chamas: 3.7 km, 1:00 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 9532474 «La petite Camargue», operator Conservatoire d’espaces naturels de Provence-Alpes-Côte d’Azur: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)',
      'Office de tourisme de Marseille, page «Sentier de la Petite Camargue de St Chamas» (Provence Tourisme data): marked path opened by the Conservatoire du littoral, parking on the D10: https://www.marseille-tourisme.com/offres/sentier-de-la-petite-camargue-de-st-chamas-saint-chamas-fr-3947759/'
    ],
    links: [
      { label: 'Office de tourisme de Marseille: Sentier de la Petite Camargue de St Chamas', url: 'https://www.marseille-tourisme.com/offres/sentier-de-la-petite-camargue-de-st-chamas-saint-chamas-fr-3947759/' },
      { label: 'OpenStreetMap: La petite Camargue', url: 'https://www.openstreetmap.org/relation/9532474' }
    ],
    line: { guidefile: 'provence-8/o9532474.gpx', km: 3.73, ascent: 12, time: '1:00' },
    it: {
      gloss: 'un anello pianeggiante su piste intorno alla zona umida della Petite Camargue, sulla riva dell’Étang de Berre, a sud di Saint-Chamas',
      desc: 'Un anello pianeggiante su piste intorno alla zona umida della Petite Camargue, sulla riva dell’Étang de Berre vicino a Saint-Chamas: 3,7 km, 1:00 h come misurato sul percorso segnato.',
      tips: 'Parti dalla D10 a sud di Saint-Chamas: 3,7 km con 12 m di dislivello, 1:00 h come misurato sul percorso segnato. Non c’è ombra: vai nei mesi freschi o la mattina presto.',
      terrainType: 'Piste pianeggianti in zona umida',
      shadeDesc: 'Nessuna ombra: tutto l’anello è al sole.',
      terrainDesc: 'Piste pianeggianti girano intorno alla Petite Camargue, una zona umida di stagni e canneti sulla riva dell’Étang de Berre, di proprietà del Conservatoire du littoral. L’ufficio del turismo segnala lungo il percorso un punto panoramico sulla diga EDF e una piattaforma per osservare gli uccelli.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'La Petite Camargue è una zona umida per gli uccelli: tieni il cane vicino e fuori dagli stagni e dai canneti, per non disturbarli.',
      startLabel: 'L’inizio dell’anello segnato vicino alla Petite Camargue, lungo la D10 a sud di Saint-Chamas',
      start: 'Parti dall’inizio dell’anello segnato lungo la D10 a sud di Saint-Chamas; l’ufficio del turismo indica il parcheggio sulla D10, a meno di un chilometro dopo la centrale elettrica arrivando da Marsiglia.',
      sequence: 'Dalla partenza segui i segnavia blu del percorso della Petite Camargue. Tutto l’anello è su piste pianeggianti intorno alla zona umida: l’ufficio del turismo lo descrive lungo la riva dell’Étang de Berre, oltre un punto panoramico sulla diga EDF e una piattaforma per osservare gli uccelli, poi intorno allo stagno principale e di nuovo alla partenza, circa 3,7 km in tutto.',
      switches: 'Segnavia blu dalla partenza; piste pianeggianti lungo la riva dell’Étang de Berre; intorno allo stagno principale; ritorno alla partenza (3,7 km).',
      hazards: [
        FIRE['13'][1],
        HEAT[1]
      ]
    }
  }
];

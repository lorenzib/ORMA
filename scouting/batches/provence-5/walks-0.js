'use strict';
// Provence batch 5, Randoxygène walks (board_page present), written from the osm5 fact packets (11 Dec 2026).

const FIRE06 = [
  'In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
  'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire',
];
const HEAT = [
  'Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
  'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi',
];
const PATOU = [
  'Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
  'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare',
];
const NO_WATER = 'No water point is given by the Département on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Il Département non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';
const OSM_OP = 'operator Département des Alpes-Maritimes: the waymarked line';

module.exports = [
  // ---------------------------------------------------------------- o11059103
  {
    id: 'provence-grand-palier-lieuche',
    key: 'o11059103',
    osmRelation: 11059103,
    name: 'Baisse du Grand Palier loop from Lieuche',
    slug: 'baisse-du-grand-palier-loop-from-lieuche',
    itName: 'Anello della Baisse du Grand Palier da Lieuche',
    gloss: 'a loop from Lieuche up the old way towards Thiéry to the Baisse du Grand Palier, along a corniche path above the Vallon de l’Arsilane and back down a track past the hamlet of Clot de Marre',
    pageName: 'Circuit du Grand Palier',
    page: 'https://randoxygene.departement06.fr/annuaire-general/circuit-du-grand-palier',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Au départ de Lieuche (880 m) · Dénivelée : +360 m · Durée : 3 heures · Niveau : Moyenne · Période conseillée : Avril à novembre',
    area: 'Lieuche – Baisse du Grand Palier – Vallon de l’Arsilane – l’Arsilane – Clot de Marre (Lieuche, Thiéry)',
    km1: 9.3,
    distance: 9.3,
    elevation: 360,
    hours: '3',
    comment: 'Randoxygène page «Circuit du Grand Palier» (Moyen Pays, Moyen Var, route 24): a loop from Lieuche over the Baisse du Grand Palier and through the hamlet of l’Arsilane; the page gives +360 m and 3 hours but no distance, so the km are measured on the waymarked route (drawn 9.32 km; ORMA’s 30 m terrain model gives 456 m up). Communes: Lieuche, Thiéry (Alpes-Maritimes). The line is the Département’s waymarked route 24 in OpenStreetMap (relation 11059103). Protected areas: none on the line. Roads: no tertiary or bigger on the line (30 m beside the D128 by the village); 350 m unclassified (Rue de l’Égalité and an unnamed lane) and 90 m of village streets in Lieuche: 440 m of 9.31 km (5%); the rest is path (5.95 km) and track (2.92 km, the Piste de Clos de Mares). OSM: no mountain_hiking (T2) on the line (4.96 km tagged hiking). No flocks or pastoral zone in the page text. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Lieuche or Thiéry.',
    startLabel: 'The village square of Lieuche (Lieuche), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the village square of Lieuche (880 m, signpost 103), the page’s start.',
      sequence: 'From the village square of Lieuche (signpost 103), head for the Baisse du Grand Palier on the old way that linked Thiéry with Touët-sur-Var; a Roman bridge over the Vallon de Chaudanne dates from that time. Climb through broken Cretaceous limestone, then a pine forest, to the Baisse du Grand Palier (1,007 m, signpost 92), about an hour from the start; poplars stand round the ruins below the col. Turn left onto the corniche path above the wild Vallon de l’Arsilane and cross north-east under the Crête des Charbonnières (signpost 93). Rolling marls announce the hamlet of l’Arsilane (signpost 107). Take the direction of Lieuche (signpost 105) and go down a track, below the ruins of the Saint-Féréol chapel and through the hamlet of Clot de Marre (signpost 104), then back easily to the village (2.5 km).',
      switches: 'From the square (103) on the old Thiéry way past the Roman bridge; up through limestone and pines to the Baisse du Grand Palier (92); left along the corniche path above the Vallon de l’Arsilane, north-east under the Crête des Charbonnières (93); through the marls to l’Arsilane (107); towards Lieuche (105) down the track, below the Saint-Féréol ruins, through Clot de Marre (104) and back to the village.'
    },
    routeNumbers: 'From the village square of Lieuche, follow the Département’s yellow-waymarked route 24 from signpost 103 up to the Baisse du Grand Palier (92), then left past signposts 93 and 107 and down via 105 and 104 back to the village, as the page describes it.',
    shapeNote: 'A loop from Lieuche up to the Baisse du Grand Palier, along the corniche above the Vallon de l’Arsilane and back down past Clot de Marre, as the Département publishes it (9.3 km measured on the waymarked route, 360 m of climb, 3:00 h).',
    elevationText: 'Official 360 m of climb, 3 hours, level Moyenne (Département des Alpes-Maritimes, Randoxygène page «Circuit du Grand Palier»); distance 9.3 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11059103).',
    photo: null,
    photoWanted: 'the corniche path above the wild Vallon de l’Arsilane, or Lieuche on its sunny shelf with the gorges du Cians behind',
    shade: 24,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      'The corniche path above the Vallon de l’Arsilane runs along a wild, steep-sided valley: keep your dog close on that stretch'
    ],
    terrainType: 'Old paths, pine forest and a farm track',
    shadeDesc: 'About a quarter in shade: the pine forest on the climb to the Baisse du Grand Palier; the corniche, the marls and the track down are open.',
    terrainDesc: 'The walk shows three sides of Lieuche: a cool, shady north-facing forest, a Mediterranean slope of downy oaks and Scots pines, and a farmland descent between cultivation terraces and small valleys of grey marl. Lieuche sits on a sunny shelf in a wooded mountain cirque, looking across to the gorges du Cians, the red earth of the Cluots and the village of Rigaud.',
    waterDesc: NO_WATER,
    dogNotes: 'The way down goes through the hamlet of Clot de Marre and back into Lieuche: keep your dog close and on a lead there.',
    tips: 'Start on the village square of Lieuche (880 m): about 9.3 km measured with 360 m of climb, 3 h as the Département lists. The Département advises April to November. In the church on the square is a 1499 Annunciation by Louis Bréa. Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).',
    desc: 'A loop from Lieuche on the old way to Thiéry, up through pines to the Baisse du Grand Palier and back along a corniche above the wild Vallon de l’Arsilane and down past Clot de Marre: 9.3 km as measured on the waymarked route, 3 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Circuit du Grand Palier»: route, figures and signposts',
      'OpenStreetMap relation 11059103 «Circuit du Grand Palier», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Circuit du Grand Palier', url: 'https://randoxygene.departement06.fr/annuaire-general/circuit-du-grand-palier' }
    ],
    line: { guidefile: 'provence-5/o11059103.gpx', km: 9.32, ascent: 360, time: '3:00' },
    it: {
      gloss: 'un anello da Lieuche sulla vecchia via verso Thiéry fino alla Baisse du Grand Palier, lungo un sentiero a mezza costa sopra il Vallon de l’Arsilane e ritorno su una pista oltre la frazione di Clot de Marre',
      desc: 'Un anello da Lieuche sulla vecchia via per Thiéry, su tra i pini fino alla Baisse du Grand Palier e ritorno a mezza costa sopra il selvaggio Vallon de l’Arsilane e giù oltre Clot de Marre: 9,3 km misurati sul percorso segnato, 3 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dalla piazza del paese di Lieuche (880 m): circa 9,3 km misurati con 360 m di dislivello, 3 h come indica il Département. Il Département consiglia da aprile a novembre. Nella chiesa sulla piazza c’è un’Annunciazione di Louis Bréa del 1499. Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).',
      terrainType: 'Vecchi sentieri, pineta e una pista agricola',
      shadeDesc: 'Ombra per circa un quarto: la pineta in salita verso la Baisse du Grand Palier; il tratto a mezza costa, le marne e la pista in discesa sono aperti.',
      terrainDesc: 'Il percorso mostra tre volti di Lieuche: un bosco a nord fresco e ombroso, un versante mediterraneo di roverelle e pini silvestri e una discesa tra terrazze coltivate e valloncelli di marna grigia. Lieuche sta su un ripiano soleggiato in una conca di montagne boscose, di fronte alle gole del Cians, alle terre rosse dei Cluots e al paese di Rigaud.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'La discesa attraversa la frazione di Clot de Marre e rientra a Lieuche: lì tieni il cane vicino e al guinzaglio.',
      startLabel: 'La piazza del paese di Lieuche (Lieuche), la partenza pubblicata',
      start: 'Parti dalla piazza del paese di Lieuche (880 m, palina 103), la partenza indicata dalla pagina.',
      sequence: 'Dalla piazza di Lieuche (palina 103) vai verso la Baisse du Grand Palier sulla vecchia via che collegava Thiéry a Touët-sur-Var; un ponte romano sul Vallon de Chaudanne risale a quell’epoca. Sali tra calcari cretacei sgretolati, poi in una pineta, fino alla Baisse du Grand Palier (1.007 m, palina 92), a circa un’ora dalla partenza; intorno ai ruderi sotto il colle crescono dei pioppi. Prendi a sinistra il sentiero a mezza costa sopra il selvaggio Vallon de l’Arsilane e attraversa verso nord-est sotto la Crête des Charbonnières (palina 93). Le marne ondulate annunciano la frazione di l’Arsilane (palina 107). Prendi la direzione di Lieuche (palina 105) e scendi su una pista, sotto i ruderi della cappella di Saint-Féréol e attraverso la frazione di Clot de Marre (palina 104), poi torna facilmente al paese (2,5 km).',
      switches: 'Dalla piazza (103) sulla vecchia via di Thiéry oltre il ponte romano; su tra calcari e pini fino alla Baisse du Grand Palier (92); a sinistra a mezza costa sopra il Vallon de l’Arsilane, verso nord-est sotto la Crête des Charbonnières (93); tra le marne fino a l’Arsilane (107); verso Lieuche (105) giù per la pista, sotto i ruderi di Saint-Féréol, attraverso Clot de Marre (104) e ritorno al paese.',
      hazards: [
        FIRE06[1],
        'Il sentiero a mezza costa sopra il Vallon de l’Arsilane segue una valle selvaggia dai fianchi ripidi: in quel tratto tieni il cane vicino'
      ]
    }
  },
  // ---------------------------------------------------------------- o11063487
  {
    id: 'provence-chapelle-saint-jean-villars',
    key: 'o11063487',
    osmRelation: 11063487,
    name: 'Chapelle Saint-Jean loop from Villars-sur-Var',
    slug: 'chapelle-saint-jean-loop-from-villars-sur-var',
    itName: 'Anello della Chapelle Saint-Jean da Villars-sur-Var',
    gloss: 'a loop from Villars-sur-Var up a sunny slope above the Var to the Chapelle Saint-Jean on its rocky plateau, back down the north side and the last part the way you came',
    pageName: 'Chapelle Saint-Jean',
    page: 'https://randoxygene.departement06.fr/annuaire-general/chapelle-saint-jean',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Au départ de Villars-sur-Var (415 m) · Dénivelée : +380 m · Durée : 2 heures 30 · Niveau : Facile · Période conseillée : Toute l’année',
    area: 'Villars-sur-Var – Chapelle Sainte-Brigitte – Chapelle Saint-Jean (Villars-sur-Var)',
    km1: 5,
    distance: 5,
    elevation: 380,
    hours: '2.5',
    comment: 'Randoxygène page «Chapelle Saint-Jean» (Moyen Pays, Moyen Var, route 23): a lollipop from Villars-sur-Var to the Chapelle Saint-Jean, the stem from the village to signpost 59 walked both ways; the page gives +380 m and 2 hours 30 but no distance, so the km are measured on the waymarked route (drawn 5.00 km; ORMA’s terrain model gives 372 m up). Commune: Villars-sur-Var (Alpes-Maritimes). The line is the Département’s waymarked route 23 in OpenStreetMap (relation 11063487). Protected areas: none on the line. Roads: no tertiary or bigger on the line (20 m beside the D26 at the start); 100 m of village street (Rue du Docteur Magnon in OSM), 140 m footway and 60 m steps; the rest is path (4.70 km). OSM: no mountain_hiking (T2) on the line. The chapel is the destination but the walk is a hill walk on paths. The page’s path up to the 10 m cross is a short side trip, not part of the line. No flocks or pastoral zone in the page text (the shepherds it mentions are Roman-era). Dog rule: none found; the Département has no general lead rule and no municipal order was found for Villars-sur-Var.',
    startLabel: 'The car park on the square in Villars-sur-Var (Villars-sur-Var), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the square in Villars-sur-Var (415 m, signpost 58), the page’s start.',
      sequence: 'From the car park on the square (signpost 58), walk up the Rue du Dr Magnan to the top of the village. Pass the Chapelle Sainte-Brigitte (early 16th century), then climb the fairly rough track to the water tower. At signpost 59 the wide Chemin de Saint-Jean climbs gently across a sunny, open slope (signposts 60 and 61). A last effort brings you to a small col (756 m), and in a few moments to the chapel with its Romanesque porch. A path climbs from there to the 10 m cross you can see from the valley. To come back, from the small col take the north side along a little meadow, then a path in quick zigzags down to the Chemin de Sarzit à Villars-sur-Var (signpost 62); follow it right (south-east) down to signpost 59, and return to Villars-sur-Var the way you came up.',
      switches: 'From the square (58) up the Rue du Dr Magnan; past the Chapelle Sainte-Brigitte and up the rough track to the water tower; at 59 onto the Chemin de Saint-Jean, gently up past 60 and 61; to the small col (756 m) and the chapel; back from the col down the north side by the meadow and the zigzag path to the Chemin de Sarzit (62); right, south-east, down to 59; back to the village the way you came.'
    },
    routeNumbers: 'From the car park on the square in Villars-sur-Var, follow the Département’s yellow-waymarked route 23 from signpost 58 up past 59, 60 and 61 to the chapel, then down the north side to signpost 62 and back via 59 to the village, as the page describes it.',
    shapeNote: 'A lollipop from Villars-sur-Var up to the Chapelle Saint-Jean and back down the north side, with the stretch between the village and signpost 59 walked both ways, as the Département publishes it (5 km measured on the waymarked route, 380 m of climb, 2:30 h).',
    elevationText: 'Official 380 m of climb, 2 hours 30, level Facile (Département des Alpes-Maritimes, Randoxygène page «Chapelle Saint-Jean»); distance 5 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11063487).',
    photo: null,
    photoWanted: 'the Chapelle Saint-Jean with its Romanesque porch on the rocky hilltop above the Var valley',
    shade: 33,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'The track from the top of the village to the water tower is steep and rough: take it slowly with your dog'
    ],
    terrainType: 'Village streets, a rough track and wide paths',
    shadeDesc: 'About a third in shade; the Chemin de Saint-Jean crosses a sunny, open south-facing slope.',
    terrainDesc: 'From the village a rough track and then the wide Chemin de Saint-Jean climb a sunny, panoramic slope to the Colline Saint-Jean, a rocky plateau above the Var where a small Roman settlement once stood. The chapel, still a yearly pilgrimage site, sits just past a small col; the way back drops down the north side past a little meadow.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk starts and ends in the streets of Villars-sur-Var: keep your dog on a lead through the village.',
    tips: 'Start at the car park on the square in Villars-sur-Var (415 m): about 5 km measured with 380 m of climb, 2 h 30 as the Département lists. The Département advises it all year; in summer go early, as the slope faces south. The page notes that the Chemins de Fer de Provence train from Nice serves Villars-sur-Var station, below the village on the D26. Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).',
    desc: 'A short loop from Villars-sur-Var up a sunny slope above the Var to the Chapelle Saint-Jean on its rocky plateau and back down the north side: 5 km as measured on the waymarked route, 2 h 30 as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Chapelle Saint-Jean»: route, figures and signposts',
      'OpenStreetMap relation 11063487 «Chapelle Saint-Jean», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Chapelle Saint-Jean', url: 'https://randoxygene.departement06.fr/annuaire-general/chapelle-saint-jean' }
    ],
    line: { guidefile: 'provence-5/o11063487.gpx', km: 5.0, ascent: 380, time: '2:30' },
    sideTrips: [ { km: 2.63, note: 'The Département’s line goes a short way out to the chapel and back here.' } ],
    walkedTwice: [
      { from: 0, to: 0.55, note: 'From the start on the way out, as the Département’s line goes.' },
      { from: 4.48, to: 5.0, note: 'The same stretch back to the start at the end.' }
    ],
    it: {
      gloss: 'un anello da Villars-sur-Var su un versante soleggiato sopra il Var fino alla Chapelle Saint-Jean sul suo pianoro roccioso, ritorno dal versante nord e l’ultimo tratto per la via dell’andata',
      desc: 'Un breve anello da Villars-sur-Var su un versante soleggiato sopra il Var fino alla Chapelle Saint-Jean sul suo pianoro roccioso e ritorno dal versante nord: 5 km misurati sul percorso segnato, 2 h 30 come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dal parcheggio sulla piazza di Villars-sur-Var (415 m): circa 5 km misurati con 380 m di dislivello, 2 h 30 come indica il Département. Il Département lo consiglia tutto l’anno; d’estate parti presto, perché il versante è esposto a sud. La pagina ricorda che il treno dei Chemins de Fer de Provence da Nizza ferma alla stazione di Villars-sur-Var, sotto il paese sulla D26. Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).',
      terrainType: 'Vie del paese, una pista ripida e ampi sentieri',
      shadeDesc: 'Ombra per circa un terzo; il Chemin de Saint-Jean attraversa un versante aperto e soleggiato esposto a sud.',
      terrainDesc: 'Dal paese una pista ripida e poi l’ampio Chemin de Saint-Jean salgono su un versante soleggiato e panoramico fino alla Colline Saint-Jean, un pianoro roccioso sopra il Var dove un tempo sorgeva un piccolo abitato romano. La cappella, ancora meta di un pellegrinaggio annuale, sta appena oltre un colletto; il ritorno scende dal versante nord lungo un piccolo prato.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso parte e finisce nelle vie di Villars-sur-Var: in paese tieni il cane al guinzaglio.',
      startLabel: 'Il parcheggio sulla piazza di Villars-sur-Var (Villars-sur-Var), la partenza pubblicata',
      start: 'Parti dal parcheggio sulla piazza di Villars-sur-Var (415 m, palina 58), la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio sulla piazza (palina 58) sali per la Rue du Dr Magnan fino in cima al paese. Passa davanti alla Chapelle Sainte-Brigitte (inizio XVI secolo), poi sali per la pista piuttosto ripida fino al serbatoio dell’acqua. Alla palina 59 l’ampio Chemin de Saint-Jean sale dolcemente su un versante aperto e soleggiato (paline 60 e 61). Un ultimo sforzo ti porta a un colletto (756 m) e in pochi istanti alla cappella con il suo portico romanico. Da lì un sentiero sale alla croce alta 10 m visibile dalla valle. Per il ritorno, dal colletto prendi il versante nord lungo un piccolo prato, poi un sentiero a tornanti stretti che sbuca sul Chemin de Sarzit à Villars-sur-Var (palina 62); seguilo a destra (sud-est) in discesa fino alla palina 59 e torna a Villars-sur-Var per la via dell’andata.',
      switches: 'Dalla piazza (58) su per la Rue du Dr Magnan; oltre la Chapelle Sainte-Brigitte e su per la pista ripida fino al serbatoio; alla 59 sul Chemin de Saint-Jean, dolcemente su oltre la 60 e la 61; al colletto (756 m) e alla cappella; ritorno dal colletto giù per il versante nord lungo il prato e il sentiero a tornanti fino al Chemin de Sarzit (62); a destra, verso sud-est, giù fino alla 59; ritorno in paese per la via dell’andata.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'La pista dalla cima del paese al serbatoio dell’acqua è ripida e sconnessa: affrontala con calma con il cane'
      ]
    }
  },
  // ---------------------------------------------------------------- o11086038
  {
    id: 'provence-mairise-libre',
    key: 'o11086038',
    osmRelation: 11086038,
    name: 'Mairise ruins loop from Libre',
    slug: 'mairise-ruins-loop-from-libre',
    itName: 'Anello dei ruderi di Mairise da Libre',
    gloss: 'a loop from the hamlet of Libre above the Roya up through olive groves and pine forest to the ruins of Mairise, down the Vallon de Mure and back along a paved path past the hamlets of Cotté, Aubé and Bourgogni',
    pageName: 'Circuit de Libre',
    page: 'https://randoxygene.departement06.fr/annuaire-general/circuit-de-libre',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Au départ de Breil-sur-Roya, hameau de Libre (480 m) · Dénivelée : +500 m · Durée : 3 heures · Niveau : Moyenne · Période conseillée : Toute l’année',
    area: 'Libre – Vallon Audin – Mairise – la Colette – Cotté – Aubé – Bourgogni (Breil-sur-Roya)',
    km1: 7,
    distance: 7,
    elevation: 500,
    hours: '3',
    comment: 'Randoxygène page «Circuit de Libre» (Moyen Pays, Roya, route 55): a loop from the hamlet of Libre up to the ruins of Mairise and back through the hamlets of Cotté, Aubé and Bourgogni; the page gives +500 m and 3 hours but no distance, so the km are measured on the waymarked route (drawn 7.02 km; ORMA’s terrain model gives 544 m up). Commune: Breil-sur-Roya (Alpes-Maritimes). The line is the Département’s waymarked route 55 in OpenStreetMap (relation 11086038). Protected areas: the Mercantour national park’s outer zone (aire d’adhésion, whole line; no dog rule). Roads: no tertiary or bigger; 490 m unclassified (including the page’s 500 m back up the road to Libre) and 120 m service road: 610 m of 7.01 km (9%); the rest is path (6.32 km) and 80 m footway. OSM: no mountain_hiking (T2) on the line. The page leaves the steep path to Mont Tron and Roche Fourquin at signpost 419; that path is not part of the walk. It warns of a slightly uncertain stretch in the marls below la Colette (follow the waymarks). The walk passes farming hamlets but is mostly forest and hillside path. No flocks or pastoral zone in the page text. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Breil-sur-Roya.',
    startLabel: 'The square of Libre by the church (Breil-sur-Roya), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the square of Libre by the church (480 m), the page’s start.',
      sequence: 'From the square of Libre, take the path that climbs between low houses and vegetable gardens (signpost 417); after a plateau of vines and an olive grove, it slants up through a pine forest above the farmland of Giastèvé. You reach a ridge above the Vallon Audin (signpost 418); keep climbing, and soon (signpost 419) leave the steep, winding path that goes up to Mont Tron and Roche Fourquin. Follow the path to the left (north), which crosses several small valleys and spurs above the plateau of Libre (signpost 420), to the ruins of Mairise below the summit of the same name. Then start down the Vallon de Mure, fairly quickly at first, towards the small shelf of la Colette (signpost 421), with a view over the wide Breil basin from a bend. Next comes a slightly uncertain stretch in the marls (follow the waymarks) before a good path to the olive grove and hamlet of Cotté (signpost 422). Go down to the right on a wide paved path past the hamlets of Aubé (signpost 423) and Bourgogni (signpost 415), then return to the square of Libre by walking up the road to the left for 500 m.',
      switches: 'From the square up between houses and gardens (417); past vines and olives, up through pines above Giastèvé to the ridge over the Vallon Audin (418); at 419 leave the Mont Tron path, left (north) across small valleys and spurs (420) to the Mairise ruins; down the Vallon de Mure to la Colette (421); through the marls on the waymarks to Cotté (422); right down the paved path past Aubé (423) and Bourgogni (415); left up the road for 500 m to Libre.'
    },
    routeNumbers: 'From the square of Libre, follow the Département’s yellow-waymarked route 55 up past signposts 417, 418 and 419, left past 420 to the Mairise ruins, then down via 421, 422, 423 and 415 and back up the road to Libre, as the page describes it.',
    shapeNote: 'A loop from Libre up to the ruins of Mairise, down the Vallon de Mure and back through the hamlets of Cotté, Aubé and Bourgogni, as the Département publishes it (7 km measured on the waymarked route, 500 m of climb, 3:00 h).',
    elevationText: 'Official 500 m of climb, 3 hours, level Moyenne (Département des Alpes-Maritimes, Randoxygène page «Circuit de Libre»); distance 7 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11086038).',
    photo: null,
    photoWanted: 'the olive terraces and coloured houses of Libre above the Roya, or the view from the path towards the sea between Menton and Ventimiglia',
    shade: 32,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'Below la Colette the path is faint for a while in the marls: follow the waymarks closely and keep your dog with you',
      'The last 500 m climb back up the narrow road to Libre: keep your dog on a short lead and watch for cars'
    ],
    terrainType: 'Old farm paths, pine forest and a paved mule path',
    shadeDesc: 'About a third in shade: the pine forest on the climb; the olive groves, the marls and the paved path down are open and sunny.',
    terrainDesc: 'Old farm paths climb from Libre, a hamlet on a wooded plateau of olive trees above the Roya, through vines, olive groves and pine forest to the ruins of Mairise, in the outer zone of the Mercantour national park. On the way you look both to the often snowy summits of the upper Roya and to the sea between Menton and Ventimiglia; the return passes the Moorish-looking houses of the hamlets of Cotté, Aubé and Bourgogni.',
    waterDesc: NO_WATER,
    dogNotes: 'The path starts between houses and gardens and the way back runs through the lived-in hamlets of Cotté, Aubé and Bourgogni: keep your dog on a lead there.',
    tips: 'Start on the square of Libre by the church (480 m): about 7 km measured with 500 m of climb, 3 h as the Département lists. The Département advises it all year; in summer go early. Libre is reached by a narrow, very winding road from Piène Basse. Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).',
    desc: 'A loop from the hamlet of Libre above the Roya, up through olive groves and pines to the ruins of Mairise and back past the hamlets of Cotté, Aubé and Bourgogni, with views to the Alps and the sea: 7 km as measured on the waymarked route, 3 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Circuit de Libre»: route, figures and signposts',
      'OpenStreetMap relation 11086038 «Circuit de Libre», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Circuit de Libre', url: 'https://randoxygene.departement06.fr/annuaire-general/circuit-de-libre' }
    ],
    line: { guidefile: 'provence-5/o11086038.gpx', km: 7.02, ascent: 500, time: '3:00' },
    it: {
      gloss: 'un anello dalla frazione di Libre sopra la Roya, su tra uliveti e pinete fino ai ruderi di Mairise, giù per il Vallon de Mure e ritorno su una mulattiera lastricata oltre le frazioni di Cotté, Aubé e Bourgogni',
      desc: 'Un anello dalla frazione di Libre sopra la Roya, su tra uliveti e pini fino ai ruderi di Mairise e ritorno oltre le frazioni di Cotté, Aubé e Bourgogni, con vista sulle Alpi e sul mare: 7 km misurati sul percorso segnato, 3 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dalla piazza di Libre vicino alla chiesa (480 m): circa 7 km misurati con 500 m di dislivello, 3 h come indica il Département. Il Département lo consiglia tutto l’anno; d’estate parti presto. Libre si raggiunge da Piène Basse per una strada stretta e molto tortuosa. Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).',
      terrainType: 'Vecchi sentieri agricoli, pineta e una mulattiera lastricata',
      shadeDesc: 'Ombra per circa un terzo: la pineta in salita; gli uliveti, le marne e la mulattiera in discesa sono aperti e soleggiati.',
      terrainDesc: 'Vecchi sentieri agricoli salgono da Libre, una frazione su un pianoro boscoso di ulivi sopra la Roya, tra vigne, uliveti e pinete fino ai ruderi di Mairise, nella zona esterna del parco nazionale del Mercantour. Lungo la strada vedi sia le cime spesso innevate dell’alta Roya sia il mare tra Mentone e Ventimiglia; il ritorno passa tra le case dall’aria moresca delle frazioni di Cotté, Aubé e Bourgogni.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il sentiero parte tra case e orti e il ritorno attraversa le frazioni abitate di Cotté, Aubé e Bourgogni: lì tieni il cane al guinzaglio.',
      startLabel: 'La piazza di Libre vicino alla chiesa (Breil-sur-Roya), la partenza pubblicata',
      start: 'Parti dalla piazza di Libre vicino alla chiesa (480 m), la partenza indicata dalla pagina.',
      sequence: 'Dalla piazza di Libre prendi il sentiero che sale tra case basse e orti (palina 417); dopo un pianoro di vigne e un uliveto, sale in diagonale in una pineta sopra le campagne di Giastèvé. Arrivi così a una cresta sul Vallon Audin (palina 418); continua a salire e presto (palina 419) lascia il sentiero ripido e tortuoso che sale al Mont Tron e alla Roche Fourquin. Segui a sinistra (nord) il sentiero che attraversa diversi valloncelli e speroni sopra il pianoro di Libre (palina 420) fino ai ruderi di Mairise, sotto la cima omonima. Comincia poi la discesa del Vallon de Mure, all’inizio piuttosto rapida, verso il piccolo ripiano della Colette (palina 421), con vista sull’ampia conca di Breil da un tornante. Segue un tratto un po’ incerto nelle marne (segui la segnaletica) prima del buon sentiero che raggiunge l’uliveto e la frazione di Cotté (palina 422). Scendi a destra su un’ampia mulattiera lastricata oltre le frazioni di Aubé (palina 423) e Bourgogni (palina 415), poi torna alla piazza di Libre risalendo la strada a sinistra per 500 m.',
      switches: 'Dalla piazza su tra case e orti (417); oltre vigne e ulivi, su tra i pini sopra Giastèvé fino alla cresta sul Vallon Audin (418); alla 419 lascia il sentiero del Mont Tron, a sinistra (nord) tra valloncelli e speroni (420) fino ai ruderi di Mairise; giù per il Vallon de Mure fino alla Colette (421); tra le marne seguendo la segnaletica fino a Cotté (422); a destra giù per la mulattiera lastricata oltre Aubé (423) e Bourgogni (415); a sinistra su per la strada per 500 m fino a Libre.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'Sotto la Colette il sentiero per un tratto è poco evidente nelle marne: segui bene la segnaletica e tieni il cane con te',
        'Gli ultimi 500 m risalgono la strada stretta fino a Libre: tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- o11111028
  {
    id: 'provence-pie-martin-tourrettes',
    key: 'o11111028',
    osmRelation: 11111028,
    name: 'Plateau de Pié Martin loop from Tourrettes-sur-Loup',
    slug: 'plateau-de-pie-martin-loop-from-tourrettes-sur-loup',
    itName: 'Anello del Plateau de Pié Martin da Tourrettes-sur-Loup',
    gloss: 'a loop from Tourrettes-sur-Loup up the lanes of Saint-Martin and a forest path through holm oaks towards the Courmettes, then down across the open Plateau de Pié Martin and back by the same lanes',
    pageName: 'Circuit de Pié Martin',
    page: 'https://randoxygene.departement06.fr/annuaire-general/circuit-de-pie-martin',
    loop: true,
    shape: 'lollipop',
    quote: 'Distance : 7,5 km · Dénivelée : +450 m · Durée : 3 heures · Niveau : Randonnée moyenne',
    area: 'Tourrettes-sur-Loup – Saint-Martin – Courmettes – Plateau de Pié Martin – Le Villars (Tourrettes-sur-Loup)',
    km1: 7.5,
    distance: 7.5,
    elevation: 450,
    hours: '3',
    comment: 'Randoxygène page «Circuit de Pié Martin» (Pays Côtier, Pays Vençois, route 25): a lollipop from the centre of Tourrettes-sur-Loup, the lanes of the Saint-Martin quarter walked both ways; the published 7.5 km, +450 m and 3 hours cover the whole walk (drawn 7.82 km). Commune: Tourrettes-sur-Loup (Alpes-Maritimes). The line is the Département’s waymarked route 25 in OpenStreetMap (relation 11111028). Protected areas: none on the line. Roads: no tertiary or bigger on the line (10 m beside the D2210 at the start); 3.11 km of residential lanes (Rue and Route de Saint-Jean, Route des Queinières, Chemin de Saint-Martin, Chemin du Villars) of 7.81 km (40%, under the half-walk limit); the rest is path (3.50 km) and track (1.20 km). OSM: no mountain_hiking (T2) on the line (4.47 km tagged hiking). The page says part of the walk crosses the private Domaine des Courmettes, which has flocks of ewes (close the gates; closed on Thursdays in the hunting season, October to mid-January): patou line. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Tourrettes-sur-Loup.',
    startLabel: 'The central square of Tourrettes-sur-Loup (Tourrettes-sur-Loup), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the central square of Tourrettes-sur-Loup (signpost 160), the page’s start.',
      sequence: 'From the central square of the village (signpost 160), walk up the small road through the residential quarter of Saint-Martin (signposts 161, 180 and 181) for about 2 km, heading north-west. Carry on along a path (signpost 183) into the forest, past the last flower fields, before it climbs in zigzags through holm oaks and a few pines that survived the fires. At a junction of routes (signpost 184), turn right onto the Chemin des Courmettes, then straight away right again (north) onto a wide, shady path that climbs to a level track (signpost 185). Follow that track to the right (east) for about 300 m to find the start of a new track on the right (signpost 186). Then head down due south across the wide, open Plateau de Pié Martin before dropping through a band of rock: a clever path in stacked zigzags (signpost 182) reaches the first houses and the steep asphalt Chemin du Villars (signpost 181). Finish along the Saint-Martin road, which brings you quickly back to the centre of Tourrettes (1.5 km).',
      switches: 'From the square (160) north-west up the Saint-Martin lanes (161, 180, 181) for about 2 km; onto the forest path (183), zigzags up through holm oaks; at 184 right on the Chemin des Courmettes, at once right again (north) up the shady path to the level track (185); right (east) about 300 m to the new track on the right (186); south down across the Plateau de Pié Martin and through the rock band on the zigzag path (182); down the steep Chemin du Villars (181); back along the Saint-Martin road to the centre.'
    },
    routeNumbers: 'From the central square of Tourrettes-sur-Loup, follow the Département’s yellow-waymarked route 25 up the lanes past signposts 161, 180 and 181, then up the path via 183, 184 and 185, back down from 186 via 182 to 181 and the village, as the page describes it.',
    shapeNote: 'A lollipop from Tourrettes-sur-Loup up through the holm oaks towards the Courmettes and down across the Plateau de Pié Martin, with the Saint-Martin lanes walked both ways, as the Département publishes it (7.5 km, 450 m of climb, 3:00 h).',
    elevationText: 'Official 450 m of climb, 3 hours, level Randonnée moyenne (Département des Alpes-Maritimes, Randoxygène page «Circuit de Pié Martin»); distance 7.5 km published. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11111028).',
    photo: null,
    photoWanted: 'the open Plateau de Pié Martin above Tourrettes-sur-Loup with the sea in the distance, or the violet terraces round the village in winter',
    shade: 29,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      PATOU[0],
      'About 3.1 km follows residential lanes, including the steep asphalt Chemin du Villars: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Residential lanes, forest paths and tracks',
    shadeDesc: 'Under a third in shade: the forest path and the shady path up to the level track; the lanes and the Plateau de Pié Martin are open.',
    terrainDesc: 'Lanes climb from the village past villas and the last flower farms, where violets are still grown for bouquets, into a wide coppice of holm oaks on the Courmettes mountain, often swept by fire. Higher up, tracks lead to the wide, open Plateau de Pié Martin, and a zigzag path drops through a band of rock to the first houses.',
    waterDesc: NO_WATER,
    dogNotes: 'Part of the walk crosses the private Domaine des Courmettes, where ewes graze: keep your dog on a lead there, close the gates behind you and pass quietly, as the page asks.',
    tips: 'Start on the central square of Tourrettes-sur-Loup: 7.5 km with 450 m of climb, 3 h as the Département lists. Park at the large free car park 500 m east of the village; a free shuttle runs to the centre. The private Domaine des Courmettes, which the walk crosses, is closed on Thursdays in the hunting season, from October to mid-January. From January to March the terraces round the village turn mauve with violets. Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).',
    desc: 'A loop from Tourrettes-sur-Loup up past flower farms and through holm oaks towards the Courmettes, then down across the open Plateau de Pié Martin: 7.5 km, 3 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Circuit de Pié Martin»: route, figures and signposts',
      'OpenStreetMap relation 11111028 «Circuit de Pié Martin», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Circuit de Pié Martin', url: 'https://randoxygene.departement06.fr/annuaire-general/circuit-de-pie-martin' }
    ],
    line: { guidefile: 'provence-5/o11111028.gpx', km: 7.82, ascent: 450, time: '3:00' },
    it: {
      gloss: 'un anello da Tourrettes-sur-Loup su per le stradine di Saint-Martin e un sentiero nel bosco di lecci verso le Courmettes, poi giù attraverso l’aperto Plateau de Pié Martin e ritorno per le stesse stradine',
      desc: 'Un anello da Tourrettes-sur-Loup su oltre le coltivazioni di fiori e tra i lecci verso le Courmettes, poi giù attraverso l’aperto Plateau de Pié Martin: 7,5 km, 3 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dalla piazza centrale di Tourrettes-sur-Loup: 7,5 km con 450 m di dislivello, 3 h come indica il Département. Parcheggia nel grande parcheggio gratuito 500 m a est del paese; una navetta gratuita porta in centro. Il Domaine des Courmettes, proprietà privata che il percorso attraversa, è chiuso il giovedì durante la stagione di caccia, da ottobre a metà gennaio. Da gennaio a marzo le terrazze intorno al paese si colorano di viola con le violette. Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).',
      terrainType: 'Stradine residenziali, sentieri nel bosco e piste',
      shadeDesc: 'Meno di un terzo all’ombra: il sentiero nel bosco e il sentiero ombreggiato fino alla pista in piano; le stradine e il Plateau de Pié Martin sono aperti.',
      terrainDesc: 'Le stradine salgono dal paese tra ville e le ultime aziende floricole, dove si coltivano ancora le violette per i mazzi, fino a un ampio bosco ceduo di lecci sulla montagna delle Courmettes, spesso percorsa dal fuoco. Più in alto le piste portano all’ampio e aperto Plateau de Pié Martin, e un sentiero a tornanti scende attraverso una fascia rocciosa fino alle prime case.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Parte del percorso attraversa il Domaine des Courmettes, proprietà privata dove pascolano le pecore: lì tieni il cane al guinzaglio, richiudi i cancelli dietro di te e passa in silenzio, come chiede la pagina.',
      startLabel: 'La piazza centrale di Tourrettes-sur-Loup (Tourrettes-sur-Loup), la partenza pubblicata',
      start: 'Parti dalla piazza centrale di Tourrettes-sur-Loup (palina 160), la partenza indicata dalla pagina.',
      sequence: 'Dalla piazza centrale del paese (palina 160) sali per la stradina del quartiere residenziale di Saint-Martin (paline 161, 180 e 181) per circa 2 km, verso nord-ovest. Prosegui su un sentiero (palina 183) nel bosco, oltre le ultime coltivazioni di fiori, prima che salga a tornanti tra i lecci e qualche pino scampato agli incendi. A un bivio di itinerari (palina 184) prendi a destra il Chemin des Courmettes, poi subito di nuovo a destra (nord) un ampio sentiero ombreggiato che sale fino a una pista in piano (palina 185). Segui la pista a destra (est) per circa 300 m fino all’inizio di una nuova pista sulla destra (palina 186). Scendi allora verso sud attraverso l’ampio e aperto Plateau de Pié Martin prima di calare attraverso una fascia rocciosa: un sentiero ingegnoso a tornanti sovrapposti (palina 182) raggiunge le prime case e il ripido Chemin du Villars asfaltato (palina 181). Termina per la strada di Saint-Martin, che riporta rapidamente al centro di Tourrettes (1,5 km).',
      switches: 'Dalla piazza (160) verso nord-ovest su per le stradine di Saint-Martin (161, 180, 181) per circa 2 km; sul sentiero nel bosco (183), a tornanti su tra i lecci; alla 184 a destra sul Chemin des Courmettes, subito di nuovo a destra (nord) su per il sentiero ombreggiato fino alla pista in piano (185); a destra (est) circa 300 m fino alla nuova pista sulla destra (186); verso sud giù per il Plateau de Pié Martin e attraverso la fascia rocciosa sul sentiero a tornanti (182); giù per il ripido Chemin du Villars (181); ritorno al centro per la strada di Saint-Martin.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        PATOU[1],
        'Circa 3,1 km seguono stradine residenziali, tra cui il ripido Chemin du Villars asfaltato: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- o11111414
  {
    id: 'provence-tournairet-granges-de-la-brasque',
    key: 'o11111414',
    osmRelation: 11111414,
    name: 'Tournairet loop from the Granges de la Brasque',
    slug: 'tournairet-loop-from-the-granges-de-la-brasque',
    itName: 'Anello del Tournairet dalle Granges de la Brasque',
    gloss: 'a loop from the Granges de la Brasque up the GR5 through the forest to the Collet des Trous below Mont Tournairet, round the Tête de Cabanal on the Tinée side and back on the flat forest road past the Brasque spring',
    pageName: 'Circuit du Tournairet',
    page: 'https://randoxygene.departement06.fr/annuaire-general/circuit-du-tournairet',
    loop: true,
    shape: 'loop',
    quote: 'Dénivelée : +520 m · Durée : 4 heures · Niveau : Randonnée moyenne · Période conseillée : Juin à Octobre',
    area: 'Granges de la Brasque – Collet des Trous – Tête de Cabanal – Col d’Andrion – Plan d’Utelle (Lantosque, Utelle, Clans, La Tour)',
    km1: 9.5,
    distance: 9.5,
    elevation: 520,
    hours: '4',
    comment: 'Randoxygène page «Circuit du Tournairet» (Haut Pays, Haute Vésubie, route 44): a loop from the Granges de la Brasque over the Collet des Trous and round the Tête de Cabanal; the page gives +520 m and 4 hours but no distance, so the km are measured on the waymarked route (drawn 9.54 km; ORMA’s terrain model gives 492 m up, high point 2,045 m). The page adds a short out-and-back from signpost 319a to the summit of Mont Tournairet (2,086 m); the summit is not on the stored line, so it is given as a side trip. Communes: Lantosque, Utelle, Clans, La Tour (Alpes-Maritimes). The line is the Département’s waymarked route 44 in OpenStreetMap (relation 11111414). Protected areas: none on the line. Roads: no tertiary or bigger; 2.48 km of the M 332 (unclassified), the flat road back via the Plan d’Utelle, of 9.53 km (26%); the rest is path (5.78 km) and track (1.27 km). OSM mountain_hiking (T2) 0.71 km, on the GR5 shortcut just after the start: caution line. Access: the page advises a 4x4 for the forest track from Roquebillière; the other access, from La Tour, is a narrow, winding asphalt road. No flocks or pastoral zone in the page text. Dog rule: none found; the Département has no general lead rule and no municipal order was found for these communes.',
    startLabel: 'The holiday camps at the Granges de la Brasque (Lantosque), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the holiday camps at the Granges de la Brasque (1,685 m, signpost 148), near the chapel of Notre-Dame-des-Victoires, the page’s start.',
      sequence: 'From the holiday camps (signpost 148), follow the GR5 uphill; it uses part of an old military track and cuts several of its big bends. Pass below the Col du Fort (signpost 320), then branch off slightly uphill to the west to reach the Collet des Trous (1,982 m, signpost 319). A few bends bring you to signpost 319a, right by a shelter; from here the page suggests a short out-and-back to the panoramic summit of Mont Tournairet (2,086 m), which is not on the stored line. Then go down about 100 m on the Tinée side (signpost 102) and follow a wide path across the slope that goes a long way round the Tête de Cabanal (1,632 m, signpost 103), before climbing a little to join a track near the Col d’Andrion (1,680 m, signpost 151). Return to the Granges de la Brasque along the flat road via the Plan d’Utelle and the Brasque spring (signpost 147).',
      switches: 'From the holiday camps (148) up the GR5, cutting the bends of the old military track; below the Col du Fort (320), slightly up west to the Collet des Trous (319); a few bends to 319a by the shelter (side trip to the summit if you like); down about 100 m on the Tinée side (102); across the slope round the Tête de Cabanal (103); a short climb to the track near the Col d’Andrion (151); flat road back via the Plan d’Utelle and the Brasque spring (147).'
    },
    routeNumbers: 'From the holiday camps at the Granges de la Brasque, follow the white-and-red GR5 up past signposts 148 and 320 to the Collet des Trous (319), then the Département’s yellow-waymarked route 44 down via 319a, 102, 103 and 151 and back along the road past 147, as the page describes it.',
    shapeNote: 'A loop from the Granges de la Brasque up to the Collet des Trous, round the Tête de Cabanal and back along the flat forest road, as the Département publishes it (9.5 km measured on the waymarked route, 520 m of climb, 4:00 h).',
    elevationText: 'Official 520 m of climb, 4 hours, level Randonnée moyenne (Département des Alpes-Maritimes, Randoxygène page «Circuit du Tournairet»); distance 9.5 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11111414).',
    photo: null,
    photoWanted: 'the forest path below the Collet des Trous, or the view from Mont Tournairet towards the Mercantour peaks',
    shade: 98,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      'About 0.7 km, on the GR5 just after the start, is mapped as a mountain path (T2): keep your dog close and take the steeper stretches slowly',
      'The last 2.5 km follow the M 332, the flat forest road back via the Plan d’Utelle: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Forest paths, an old military track and a forest road',
    shadeDesc: 'Almost all in the forest: spruce, larch and fir woods nearly the whole way.',
    terrainDesc: 'The Tournairet range carries some of the largest working forests in the Alpes-Maritimes, with spruce, larch and fir; the GR5 climbs through them on an old military track to the Collet des Trous. From the summit of Mont Tournairet, a short detour, you see Venanson, Saint-Martin-Vésubie and the Mercantour peaks; the way back crosses the Tinée-side slope and returns on a flat road to the wooded plateau of the Granges de la Brasque.',
    waterDesc: 'The road back passes the Brasque spring (signpost 147), but the page does not say whether it runs all year or is drinking water. Bring water and a bowl for your dog.',
    dogNotes: 'The flat road back is open to cars: keep your dog close on the last 2.5 km.',
    tips: 'Start at the holiday camps at the Granges de la Brasque (1,685 m): about 9.5 km measured with 520 m of climb, 4 h as the Département lists. The Département advises June to October. The page advises a 4x4 for the forest track up from Roquebillière; the other way in is a narrow, winding asphalt road from La Tour. The short out-and-back to the summit of Mont Tournairet (2,086 m) from signpost 319a is not in the stored line.',
    desc: 'A forest loop from the Granges de la Brasque up the GR5 to the Collet des Trous below Mont Tournairet, round the Tête de Cabanal and back on a flat forest road: 9.5 km as measured on the waymarked route, 4 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Circuit du Tournairet»: route, figures and signposts',
      'OpenStreetMap relation 11111414 «Circuit du Tournairet», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Circuit du Tournairet', url: 'https://randoxygene.departement06.fr/annuaire-general/circuit-du-tournairet' }
    ],
    line: { guidefile: 'provence-5/o11111414.gpx', km: 9.54, ascent: 520, time: '4:00' },
    it: {
      gloss: 'un anello dalle Granges de la Brasque su per il GR5 nella foresta fino al Collet des Trous sotto il Mont Tournairet, intorno alla Tête de Cabanal sul versante della Tinée e ritorno sulla strada forestale in piano oltre la sorgente della Brasque',
      desc: 'Un anello nel bosco dalle Granges de la Brasque su per il GR5 fino al Collet des Trous sotto il Mont Tournairet, intorno alla Tête de Cabanal e ritorno su una strada forestale in piano: 9,5 km misurati sul percorso segnato, 4 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dalle colonie estive alle Granges de la Brasque (1.685 m): circa 9,5 km misurati con 520 m di dislivello, 4 h come indica il Département. Il Département consiglia da giugno a ottobre. La pagina consiglia un 4x4 per la pista forestale da Roquebillière; l’altro accesso è una strada asfaltata stretta e tortuosa da La Tour. La breve andata e ritorno alla cima del Mont Tournairet (2.086 m) dalla palina 319a non è nella traccia salvata.',
      terrainType: 'Sentieri nel bosco, una vecchia pista militare e una strada forestale',
      shadeDesc: 'Quasi tutto nel bosco: abeti rossi, larici e abeti bianchi per quasi tutto il percorso.',
      terrainDesc: 'La catena del Tournairet ospita alcune delle più grandi foreste da legname delle Alpi Marittime, con abeti rossi, larici e abeti bianchi; il GR5 le attraversa salendo su una vecchia pista militare fino al Collet des Trous. Dalla cima del Mont Tournairet, una breve deviazione, vedi Venanson, Saint-Martin-Vésubie e le cime del Mercantour; il ritorno attraversa il versante della Tinée e rientra su una strada in piano fino al pianoro boscoso delle Granges de la Brasque.',
      waterDesc: 'La strada del ritorno passa la sorgente della Brasque (palina 147), ma la pagina non dice se scorre tutto l’anno né se l’acqua è potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'La strada in piano del ritorno è aperta alle auto: negli ultimi 2,5 km tieni il cane vicino.',
      startLabel: 'Le colonie estive alle Granges de la Brasque (Lantosque), la partenza pubblicata',
      start: 'Parti dalle colonie estive alle Granges de la Brasque (1.685 m, palina 148), vicino alla cappella di Notre-Dame-des-Victoires, la partenza indicata dalla pagina.',
      sequence: 'Dalle colonie estive (palina 148) segui in salita il GR5, che usa in parte una vecchia pista militare e ne taglia diversi grandi tornanti. Passa sotto il Col du Fort (palina 320), poi devia in leggera salita verso ovest fino al Collet des Trous (1.982 m, palina 319). Qualche tornante ti porta alla palina 319a, proprio accanto a un riparo; da qui la pagina propone una breve andata e ritorno alla cima panoramica del Mont Tournairet (2.086 m), che non è nella traccia salvata. Scendi poi di circa 100 m sul versante della Tinée (palina 102) e segui a mezza costa un ampio sentiero che aggira a lungo la Tête de Cabanal (1.632 m, palina 103), prima di risalire un poco fino a una pista vicino al Col d’Andrion (1.680 m, palina 151). Torna alle Granges de la Brasque per la strada in piano passando per il Plan d’Utelle e la sorgente della Brasque (palina 147).',
      switches: 'Dalle colonie (148) su per il GR5, tagliando i tornanti della vecchia pista militare; sotto il Col du Fort (320), in leggera salita verso ovest fino al Collet des Trous (319); qualche tornante fino alla 319a accanto al riparo (deviazione alla cima se vuoi); giù di circa 100 m sul versante della Tinée (102); a mezza costa intorno alla Tête de Cabanal (103); breve salita alla pista vicino al Col d’Andrion (151); strada in piano fino al ritorno passando per il Plan d’Utelle e la sorgente della Brasque (147).',
      hazards: [
        FIRE06[1],
        'Circa 0,7 km, sul GR5 subito dopo la partenza, sono segnati come sentiero di montagna (T2): tieni il cane vicino e affronta con calma i tratti più ripidi',
        'Gli ultimi 2,5 km seguono la M 332, la strada forestale in piano del ritorno per il Plan d’Utelle: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- o11129940
  {
    id: 'provence-col-d-anelle-saint-etienne-de-tinee',
    key: 'o11129940',
    osmRelation: 11129940,
    name: 'Bois d’Anelle and Col d’Anelle loop from Saint-Étienne-de-Tinée',
    slug: 'bois-d-anelle-and-col-d-anelle-loop-from-saint-etienne-de-tinee',
    itName: 'Anello del Bois d’Anelle e del Col d’Anelle da Saint-Étienne-de-Tinée',
    gloss: 'a loop from Saint-Étienne-de-Tinée up the GR5 through the farmland of Ublan to the Plateau d’Anelle, through the Bois d’Anelle to the Col d’Anelle and back down the GR5',
    pageName: 'Circuit du Bois d’Anelle',
    page: 'https://randoxygene.departement06.fr/annuaire-general/circuit-du-bois-danelle',
    loop: true,
    shape: 'lollipop',
    quote: 'Dénivelée : +630 m · Durée : 4 heures · Niveau : Randonnée moyenne · Période conseillée : Mai à Novembre',
    area: 'Saint-Étienne-de-Tinée – Ublan – Plateau d’Anelle – Bois d’Anelle – Col d’Anelle (Saint-Étienne-de-Tinée, Saint-Dalmas-le-Selvage)',
    km1: 11.3,
    distance: 11.3,
    elevation: 630,
    hours: '4',
    comment: 'Randoxygène page «Circuit du bois d’Anelle» (Haut Pays, Haute Tinée 1, route 18): a lollipop from the Collège Jean Franco in Saint-Étienne-de-Tinée, the GR5 between the village and the lower Plateau d’Anelle (signpost 81) walked both ways; the page gives +630 m and 4 hours but no distance, so the km are measured on the waymarked route (drawn 11.34 km; ORMA’s terrain model gives 674 m up and 5:00 h). Communes: Saint-Étienne-de-Tinée, Saint-Dalmas-le-Selvage (Alpes-Maritimes). The line is the Département’s waymarked route 18 in OpenStreetMap (relation 11129940). Protected areas: none on the line. Roads: essentially none (20 m of the Route d’Ublan); path 5.67 km and track 5.64 km (the Ublan farm track and the Chemin du Col d’Anelle). OSM: no mountain_hiking (T2) on the line (1.56 km tagged hiking). The page describes a dry sheep-grazing zone below the Bois d’Anelle: patou line. It also says the path crosses the steep slopes of la Buisse. The Abri d’Anelle (OSM wilderness hut) is by the line near the col. Dog rule: none found; the Département has no general lead rule and no municipal order was found for these communes.',
    startLabel: 'The Collège Jean Franco in Saint-Étienne-de-Tinée (Saint-Étienne-de-Tinée), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Collège Jean Franco in Saint-Étienne-de-Tinée (1,161 m, signpost 77), the page’s start.',
      sequence: 'From the Collège Jean Franco (signpost 77), take the white-and-red GR5 (signpost 78), which climbs through the farmland of Ublan between two box hedges. Cross the Ublan dirt track, which serves the scattered houses, several times, and slant up (past a wayside shrine and a channel) to the Ublan Ouest quarter (signpost 80). On the newer path built in 2007 to avoid the farm track, reach the lower part of the Plateau d’Anelle (signpost 81). Leave the GR5 here and turn right, first on the track, then on a path lined with low stone walls. It brings you into the northern part of the Bois d’Anelle (firs and spruces), crossing the steep slopes of la Buisse towards the great larch wood of Saint-Dalmas-le-Selvage. Further on, a forest track leads to the Col d’Anelle (1,739 m, signposts 70 and 71), from where you return straight to Saint-Étienne-de-Tinée on the GR5 (signposts 81, 80, 78 and 77).',
      switches: 'From the Collège Jean Franco (77) up the GR5 (78) through Ublan; across the farm track several times to Ublan Ouest (80); on the 2007 path to the lower Plateau d’Anelle (81); right off the GR5, track then walled path into the Bois d’Anelle; across the steep slopes of la Buisse; forest track to the Col d’Anelle (70, 71); back down the GR5 via 81, 80 and 78 to 77.'
    },
    routeNumbers: 'From the Collège Jean Franco in Saint-Étienne-de-Tinée, go up the white-and-red GR5 past signposts 77, 78 and 80 to 81, then right on the Département’s yellow-waymarked route 18 through the Bois d’Anelle to the Col d’Anelle (70, 71) and back down the GR5, as the page describes it.',
    shapeNote: 'A lollipop from Saint-Étienne-de-Tinée up to the Plateau d’Anelle, round through the Bois d’Anelle to the Col d’Anelle and back, with the GR5 from the village to signpost 81 walked both ways, as the Département publishes it (11.3 km measured on the waymarked route, 630 m of climb, 4:00 h).',
    elevationText: 'Official 630 m of climb, 4 hours, level Randonnée moyenne (Département des Alpes-Maritimes, Randoxygène page «Circuit du bois d’Anelle»); distance 11.3 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11129940).',
    photo: null,
    photoWanted: 'the larch-wood hay barns (butières) on the Plateau d’Anelle, or Mont Ténibre seen from the north side of the Cime d’Anelle',
    shade: 24,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      PATOU[0],
      'The path through the Bois d’Anelle crosses the steep slopes of la Buisse: keep your dog close on that stretch'
    ],
    terrainType: 'Mountain paths, farm and forest tracks',
    shadeDesc: 'About a quarter in shade: the fir, spruce and larch woods of the Bois d’Anelle; the farmland of Ublan and the grazing slopes are open and sunny.',
    terrainDesc: 'The GR5 climbs through the sunny, still-farmed fields, orchards and gardens of Ublan to the Plateau d’Anelle, an old summer-pasture area with many larch-wood hay barns, the “butières”. Above a dry sheep-grazing zone, the path enters the cool woods of the Bois d’Anelle, with views to the frontier ridge and Mont Ténibre (3,031 m), the highest point of the upper Tinée.',
    waterDesc: NO_WATER,
    dogNotes: 'The lower part crosses the lived-in farmland of Ublan, with houses, gardens and orchards along the GR5: keep your dog on a lead there.',
    tips: 'Start at the Collège Jean Franco in Saint-Étienne-de-Tinée (1,161 m): about 11.3 km measured with 630 m of climb, 4 h as the Département lists (allow longer at a gentle pace). The Département advises May to November. Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).',
    desc: 'A loop from Saint-Étienne-de-Tinée up through the farmland of Ublan to the barns of the Plateau d’Anelle, through the Bois d’Anelle to the Col d’Anelle and back down the GR5: 11.3 km as measured on the waymarked route, 4 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Circuit du bois d’Anelle»: route, figures and signposts',
      "OpenStreetMap relation 11129940 «Circuit du Bois d'Anelle», " + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Circuit du Bois d’Anelle', url: 'https://randoxygene.departement06.fr/annuaire-general/circuit-du-bois-danelle' }
    ],
    line: { guidefile: 'provence-5/o11129940.gpx', km: 11.34, ascent: 630, time: '4:00' },
    it: {
      gloss: 'un anello da Saint-Étienne-de-Tinée su per il GR5 tra le campagne di Ublan fino al Plateau d’Anelle, attraverso il Bois d’Anelle fino al Col d’Anelle e ritorno giù per il GR5',
      desc: 'Un anello da Saint-Étienne-de-Tinée su tra le campagne di Ublan fino ai fienili del Plateau d’Anelle, attraverso il Bois d’Anelle fino al Col d’Anelle e ritorno giù per il GR5: 11,3 km misurati sul percorso segnato, 4 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dal Collège Jean Franco a Saint-Étienne-de-Tinée (1.161 m): circa 11,3 km misurati con 630 m di dislivello, 4 h come indica il Département (con passo tranquillo calcola di più). Il Département consiglia da maggio a novembre. Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).',
      terrainType: 'Sentieri di montagna, piste agricole e forestali',
      shadeDesc: 'Ombra per circa un quarto: i boschi di abeti e larici del Bois d’Anelle; le campagne di Ublan e i pascoli sono aperti e soleggiati.',
      terrainDesc: 'Il GR5 sale tra i campi, i frutteti e gli orti soleggiati e ancora coltivati di Ublan fino al Plateau d’Anelle, un antico alpeggio estivo con molti fienili in legno di larice, le “butières”. Oltre una zona arida di pascolo per le pecore, il sentiero entra nei boschi freschi del Bois d’Anelle, con vista sulla cresta di confine e sul Mont Ténibre (3.031 m), la cima più alta dell’alta Tinée.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'La parte bassa attraversa le campagne abitate di Ublan, con case, orti e frutteti lungo il GR5: lì tieni il cane al guinzaglio.',
      startLabel: 'Il Collège Jean Franco a Saint-Étienne-de-Tinée (Saint-Étienne-de-Tinée), la partenza pubblicata',
      start: 'Parti dal Collège Jean Franco a Saint-Étienne-de-Tinée (1.161 m, palina 77), la partenza indicata dalla pagina.',
      sequence: 'Dal Collège Jean Franco (palina 77) prendi il GR5 segnato bianco e rosso (palina 78), che sale tra le campagne di Ublan fra due siepi di bosso. Attraversa più volte la pista sterrata di Ublan, che serve le case sparse, e sali in diagonale (oltre un’edicola votiva e un canale) fino al quartiere di Ublan Ouest (palina 80). Sul sentiero nuovo, costruito nel 2007 per evitare la pista agricola, raggiungi la parte bassa del Plateau d’Anelle (palina 81). Qui lascia il GR5 e prendi a destra, prima la pista, poi un sentiero fiancheggiato da muretti a secco. Arrivi così nella parte nord del Bois d’Anelle (abeti bianchi e rossi), dove il sentiero attraversa a mezza costa i pendii ripidi della Buisse verso il grande lariceto di Saint-Dalmas-le-Selvage. Più avanti una pista forestale porta al Col d’Anelle (1.739 m, paline 70 e 71), da dove torni direttamente a Saint-Étienne-de-Tinée per il GR5 (paline 81, 80, 78 e 77).',
      switches: 'Dal Collège Jean Franco (77) su per il GR5 (78) tra le campagne di Ublan; attraverso più volte la pista agricola fino a Ublan Ouest (80); sul sentiero del 2007 fino alla parte bassa del Plateau d’Anelle (81); a destra fuori dal GR5, pista e poi sentiero tra i muretti nel Bois d’Anelle; a mezza costa sui pendii ripidi della Buisse; pista forestale fino al Col d’Anelle (70, 71); ritorno giù per il GR5 per la 81, la 80 e la 78 fino alla 77.',
      hazards: [
        FIRE06[1],
        PATOU[1],
        'Il sentiero nel Bois d’Anelle attraversa i pendii ripidi della Buisse: in quel tratto tieni il cane vicino'
      ]
    }
  },
  // ---------------------------------------------------------------- o11144447
  {
    id: 'provence-col-de-tate-bergue',
    key: 'o11144447',
    osmRelation: 11144447,
    name: 'Col de Tate and Granges d’Amatte loop from Bergue Inférieur',
    slug: 'col-de-tate-and-granges-d-amatte-loop-from-bergue-inferieur',
    itName: 'Anello del Col de Tate e delle Granges d’Amatte da Bergue Inférieur',
    gloss: 'a loop from the hamlet of Bergue Inférieur above the Roya up through the woods to the Col de Tate below the Cime de Corvo, round the west side to the Céva track and the Granges d’Amatte and back on a traverse under the Brecs cliffs',
    pageName: 'Cime de Corvo',
    page: 'https://randoxygene.departement06.fr/annuaire-general/cime-de-corvo',
    loop: true,
    shape: 'loop',
    quote: 'Dénivelée : +670 m · Durée : 4 heures · Niveau : Randonnée sportive · Période conseillée : Avril à Novembre',
    area: 'Bergue Inférieur – Vallon de Bergue – Col de Tate – Granges d’Amatte (Fontan)',
    km1: 7.7,
    distance: 7.7,
    elevation: 670,
    hours: '4',
    comment: 'Randoxygène page «Cime de Corvo» (Haut Pays, Haute Roya, route 58): a loop from Bergue Inférieur over the Col de Tate and back by the Céva track and the Granges d’Amatte; the page gives +670 m and 4 hours but no distance, so the km are measured on the waymarked route (drawn 7.74 km; ORMA’s terrain model gives 617 m up, high point 1,464 m). The page adds a brief out-and-back from the Col de Tate (1,450 m) to the Cime de Corvo (1,525 m); the summit is not on the stored line, so it is given as a side trip and the walk is named after the col. Commune: Fontan (Alpes-Maritimes). The line is the Département’s waymarked route 58 in OpenStreetMap (relation 11144447). Protected areas: none on the line. Roads: 130 m of the Route de Berghe (tertiary) at the start, under the 300 m limit (160 m beside the D42); the rest is path (6.72 km) and track (0.88 km, the Céva track). OSM mountain_hiking (T2) 2.57 km, on the west-side descent and the return traverse: caution line. The page’s “ambiance pastorale” refers to the old alpine barns; no flocks or patous are mentioned. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Fontan.',
    startLabel: 'The hamlet of Bergue Inférieur (Fontan), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the hamlet of Bergue Inférieur (863 m, signpost 212), the page’s start.',
      sequence: 'From the hamlet of Bergue Inférieur (signpost 212), take the path that runs along the houses a little above the road; ignore the line that carries a water pipe and climb gently towards the hidden Vallon de Bergue (signpost 213). Climb steadily through woodland, through the ruined barns of l’Ubac (1,208 m), then up tight bends, still in the forest, to the Col de Tate (1,450 m, signpost 214). The Cime de Corvo (1,525 m) is just to the left; the page makes a brief out-and-back to it, which is not on the stored line. From the col, follow the waymarked line that goes round the summit and its spurs on the west side, down to the Céva track at about 1,200 m (signpost 215), and follow the track to the left. After the Granges d’Amatte (signpost 216), cut two bends, take the track again for 500 m, then leave it once more (signpost 217) to return to Bergue Inférieur (signpost 218) on a gently descending traverse under the Corvo ridge and the cliffs of the Brecs.',
      switches: 'From Bergue Inférieur (212) along the houses above the road, ignoring the water-pipe line; gently up to the Vallon de Bergue (213); through the woods past the ruined barns of l’Ubac, tight bends up to the Col de Tate (214) (side trip to the Cime de Corvo if you like); round the west side down to the Céva track (215), left; past the Granges d’Amatte (216), cut two bends, 500 m on the track; off it at 217 and along the traverse under the Brecs back to Bergue Inférieur (218).'
    },
    routeNumbers: 'From the hamlet of Bergue Inférieur, follow the Département’s yellow-waymarked route 58 up past signposts 212 and 213 to the Col de Tate (214), then round the west side down to the Céva track (215), past 216 and 217 and back to 218, as the page describes it.',
    shapeNote: 'A loop from Bergue Inférieur up to the Col de Tate, round the west side of the Cime de Corvo to the Céva track and back on a traverse, as the Département publishes it (7.7 km measured on the waymarked route, 670 m of climb, 4:00 h).',
    elevationText: 'Official 670 m of climb, 4 hours, level Randonnée sportive (Département des Alpes-Maritimes, Randoxygène page «Cime de Corvo»); distance 7.7 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11144447).',
    photo: null,
    photoWanted: 'the old stone barns of the Granges d’Amatte in the Céva valley, or the Cime de Corvo seen from the Col de Tate',
    shade: 75,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      'About 2.6 km is mapped as a mountain path (T2), on the way down the west side and the traverse under the Brecs cliffs: keep your dog close and take the steeper, narrower stretches slowly'
    ],
    terrainType: 'Forest and mountain paths, a stretch of track',
    shadeDesc: 'Mostly shaded (about three quarters): woodland on the climb to the Col de Tate and on much of the way round; the traverse under the Brecs is more open.',
    terrainDesc: 'Paths climb from the old hamlet of Bergue Inférieur, clinging to a thin sunny slope above the gorges where the green Roya flows, through woods and past ruined barns to the Col de Tate. The way back goes round into the hidden Céva valley with its hamlets of alpine barns, not far from the Vallée des Merveilles, and returns on a traverse below the Corvo ridge, where eagles nest in the cliffs.',
    waterDesc: NO_WATER,
    dogNotes: 'This is a long, steady climb of 670 m, which the Département rates as a sporty walk: give your dog breaks in the shade of the woods.',
    tips: 'Start in the hamlet of Bergue Inférieur (863 m), reached from Fontan up the many bends of the D42: about 7.7 km measured with 670 m of climb, 4 h as the Département lists. The Département advises April to November. The brief out-and-back from the Col de Tate to the Cime de Corvo (1,525 m) is not in the stored line. Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).',
    desc: 'A loop from the hamlet of Bergue Inférieur up through the woods to the Col de Tate below the Cime de Corvo and back through the Céva valley past the Granges d’Amatte: 7.7 km as measured on the waymarked route, 4 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Cime de Corvo»: route, figures and signposts',
      'OpenStreetMap relation 11144447 «Cime de Corvo», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Cime de Corvo', url: 'https://randoxygene.departement06.fr/annuaire-general/cime-de-corvo' }
    ],
    line: { guidefile: 'provence-5/o11144447.gpx', km: 7.74, ascent: 670, time: '4:00' },
    it: {
      gloss: 'un anello dalla frazione di Bergue Inférieur sopra la Roya su nei boschi fino al Col de Tate sotto la Cime de Corvo, intorno al versante ovest fino alla pista della Céva e alle Granges d’Amatte e ritorno a mezza costa sotto le pareti dei Brecs',
      desc: 'Un anello dalla frazione di Bergue Inférieur su nei boschi fino al Col de Tate sotto la Cime de Corvo e ritorno per la valle della Céva oltre le Granges d’Amatte: 7,7 km misurati sul percorso segnato, 4 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dalla frazione di Bergue Inférieur (863 m), che si raggiunge da Fontan per i molti tornanti della D42: circa 7,7 km misurati con 670 m di dislivello, 4 h come indica il Département. Il Département consiglia da aprile a novembre. La breve andata e ritorno dal Col de Tate alla Cime de Corvo (1.525 m) non è nella traccia salvata. Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).',
      terrainType: 'Sentieri nel bosco e di montagna, un tratto di pista',
      shadeDesc: 'Per lo più all’ombra (circa tre quarti): il bosco in salita verso il Col de Tate e per buona parte del giro; il traverso sotto i Brecs è più aperto.',
      terrainDesc: 'I sentieri salgono dalla vecchia frazione di Bergue Inférieur, aggrappata a un magro versante soleggiato sopra le gole dove scorre la verde Roya, tra boschi e fienili in rovina fino al Col de Tate. Il ritorno gira nella nascosta valle della Céva con le sue frazioni di fienili d’alpeggio, non lontano dalla Vallée des Merveilles, e rientra a mezza costa sotto la cresta del Corvo, dove le aquile nidificano nelle pareti.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'È una salita lunga e costante di 670 m, che il Département classifica come escursione sportiva: fai fare pause al cane all’ombra del bosco.',
      startLabel: 'La frazione di Bergue Inférieur (Fontan), la partenza pubblicata',
      start: 'Parti dalla frazione di Bergue Inférieur (863 m, palina 212), la partenza indicata dalla pagina.',
      sequence: 'Dalla frazione di Bergue Inférieur (palina 212) prendi il sentiero che costeggia le case poco sopra la strada; ignora il tracciato che porta un tubo dell’acqua e sali dolcemente verso il nascosto Vallon de Bergue (palina 213). Sali con regolarità nel bosco, attraverso i fienili in rovina dell’Ubac (1.208 m), poi a tornanti stretti, sempre nella foresta, fino al Col de Tate (1.450 m, palina 214). La Cime de Corvo (1.525 m) è subito a sinistra; la pagina propone una breve andata e ritorno, che non è nella traccia salvata. Dal colle segui il tracciato segnato che aggira la cima e i suoi contrafforti sul versante ovest, giù fino alla pista della Céva a circa 1.200 m (palina 215), e seguila a sinistra. Dopo le Granges d’Amatte (palina 216) taglia due tornanti, riprendi la pista per 500 m, poi lasciala di nuovo (palina 217) per tornare a Bergue Inférieur (palina 218) con un traverso in leggera discesa sotto la cresta del Corvo e le pareti dei Brecs.',
      switches: 'Da Bergue Inférieur (212) lungo le case sopra la strada, ignorando il tracciato del tubo; dolcemente su fino al Vallon de Bergue (213); nel bosco oltre i fienili in rovina dell’Ubac, tornanti stretti fino al Col de Tate (214) (deviazione alla Cime de Corvo se vuoi); intorno al versante ovest giù fino alla pista della Céva (215), a sinistra; oltre le Granges d’Amatte (216), taglia due tornanti, 500 m sulla pista; lasciala alla 217 e traverso sotto i Brecs fino a Bergue Inférieur (218).',
      hazards: [
        FIRE06[1],
        'Circa 2,6 km sono segnati come sentiero di montagna (T2), nella discesa sul versante ovest e nel traverso sotto le pareti dei Brecs: tieni il cane vicino e affronta con calma i tratti più ripidi e stretti'
      ]
    }
  },
  // ---------------------------------------------------------------- o13491024
  {
    id: 'provence-mont-chauve-aspremont',
    key: 'o13491024',
    osmRelation: 13491024,
    name: 'Mont Chauve d’Aspremont loop from Aspremont',
    slug: 'mont-chauve-d-aspremont-loop-from-aspremont',
    itName: 'Anello del Mont Chauve d’Aspremont da Aspremont',
    gloss: 'a loop from Aspremont up the GR5 above the village and along old terraces to the foot of the Mont Chauve d’Aspremont, up a military road to the summit fort and back down a path via the Baisse de Guigo',
    pageName: 'Tour du Mont Chauve',
    page: 'https://randoxygene.departement06.fr/annuaire-general/tour-du-mont-chauve',
    loop: true,
    shape: 'lollipop',
    quote: 'Distance : 8,4 km · Dénivelée : +460 m · Durée : 3 heures',
    area: 'Aspremont – Chemin du Campoun – Mont Chauve d’Aspremont – Baisse de Guigo (Aspremont, Tourrette-Levens)',
    km1: 8.4,
    distance: 8.4,
    elevation: 460,
    hours: '3',
    comment: 'Randoxygène page «Tour du mont Chauve» (Pays Côtier, Pays Niçois, route 16): a lollipop from the Aspremont car park to the summit of the Mont Chauve d’Aspremont, the Chemin de la Vallière and the Chemin du Campoun walked both ways; the published 8.4 km, +460 m and 3 hours cover the whole walk (drawn 8.38 km). The page’s level field is garbled, so no level is given. Communes: Aspremont, Tourrette-Levens (Alpes-Maritimes). The line is the Département’s waymarked route 16 in OpenStreetMap (relation 13491024). Protected areas: none on the line. Roads: 120 m of the Route de Nice (tertiary; the walk follows the footpath beside it and crosses it), under the 300 m limit (180 m beside the M14); 2.76 km of the Route du Mont Chauve, the small asphalt military road to the summit fort, plus 350 m unclassified and 140 m residential on the Chemin du Campoun and 110 m service on the Chemin de la Bergerie: 3.36 km of 8.37 km (40%, under the half-walk limit); the rest is path (3.72 km), track (1.06 km) and 110 m of steps. OSM: no mountain_hiking (T2) on the line (1.17 km tagged hiking). The summit is a fort among telecom masts; the walk is a hill walk with a view over Nice. No flocks or pastoral zone in the page text. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Aspremont or Tourrette-Levens.',
    startLabel: 'The Aspremont car park (Aspremont), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Aspremont car park (500 m), the page’s start.',
      sequence: 'From the Aspremont car park, take the footpath below, the Chemin de la Vallière, which runs beside the Route de Nice (Gairaut, signpost 830); soon cross the road and go up the wide Chemin du Campoun opposite (signpost 831) to a fork of paths. Take the GR5 to the right, which climbs in a few stony zigzags above the village of Aspremont (signpost 832). You reach a viewpoint over the whole Var valley; the going gets easy, and a long level traverse on old terraces (south) leads to the foot of the summit bastion of the Mont Chauve d’Aspremont (signpost 833). Go up to the left on the Morgues fire track, which soon cuts across a small asphalt military road (signpost 834); through clumps of holm oaks, the road then climbs in eight panoramic bends to the summit fort among the antennas and dishes. Go back down the road to a barrier (signpost 835) and find on the left the return path towards the village via the Baisse de Guigo (747 m, signpost 837). Finish along the Bergerie track, then the Chemin du Campoun and the Chemin de la Vallière you took on the way out (signposts 838 and 839).',
      switches: 'From the car park along the Chemin de la Vallière beside the Route de Nice (830); across the road and up the Chemin du Campoun (831) to the fork; right on the GR5, stony zigzags above the village (832); level traverse south on old terraces to the foot of the summit (833); left up the Morgues fire track to the military road (834); eight bends up to the summit fort; back down the road to the barrier (835), left on the return path via the Baisse de Guigo (837); Bergerie track, Chemin du Campoun and Chemin de la Vallière back to the car park (838, 839).'
    },
    routeNumbers: 'From the Aspremont car park, follow the Département’s yellow-waymarked route 16 past signposts 830 and 831, then the white-and-red GR5 up past 832 and 833, the military road via 834 to the summit, and back down via 835, 837, 838 and 839, as the page describes it.',
    shapeNote: 'A lollipop from Aspremont up the GR5 and a military road to the summit of the Mont Chauve d’Aspremont and back down via the Baisse de Guigo, with the Chemin de la Vallière and the Chemin du Campoun walked both ways, as the Département publishes it (8.4 km, 460 m of climb, 3:00 h).',
    elevationText: 'Official 460 m of climb, 3 hours (Département des Alpes-Maritimes, Randoxygène page «Tour du mont Chauve»; the page gives no readable level); distance 8.4 km published. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 13491024).',
    photo: null,
    photoWanted: 'the view from the Mont Chauve d’Aspremont over Nice and the Baie des Anges, or the GR5 traverse on old terraces above the Var valley',
    shade: 1,
    heat: 'high',
    hazards: [
      FIRE06[0],
      'Summer days are very hot here and there is almost no shade: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
      'About 2.8 km follows the small asphalt military road up to the summit fort, and the start crosses the Route de Nice: keep your dog on a short lead on the roads and watch for cars'
    ],
    terrainType: 'Stony paths, old terraces and a small asphalt road',
    shadeDesc: 'Almost no shade: open terraces, scrub and a few clumps of holm oaks.',
    terrainDesc: 'The GR5 climbs in stony zigzags above Aspremont, a village grouped on its sunny knoll, to a viewpoint over the Var valley, then traverses old terraces to the foot of the Mont Chauve d’Aspremont (853 m). A small military road winds up through holm oaks to the summit fort among telecom masts, with an unusual view over Nice: the port, the Baie des Anges, the airport and the hills from the Estérel to the Estéron.',
    waterDesc: NO_WATER,
    dogNotes: 'The start and finish follow the Chemin de la Vallière beside the Route de Nice and cross it: keep your dog on a lead there.',
    tips: 'Start at the Aspremont car park (500 m): 8.4 km with 460 m of climb, 3 h as the Département lists. With almost no shade, this is a walk for the cooler months or an early start. Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).',
    desc: 'A loop from Aspremont up the GR5 and along old terraces to the Mont Chauve d’Aspremont, with a wide view over Nice and the sea from the summit fort: 8.4 km, 3 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Tour du mont Chauve»: route, figures and signposts',
      'OpenStreetMap relation 13491024 «Tour du Mont Chauve», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Tour du Mont Chauve', url: 'https://randoxygene.departement06.fr/annuaire-general/tour-du-mont-chauve' }
    ],
    line: { guidefile: 'provence-5/o13491024.gpx', km: 8.38, ascent: 460, time: '3:00' },
    sideTrips: [ { km: 4.21, note: 'The Département’s line goes up to the summit of Mont Chauve and back here, about 1.1 km out and back.' } ],
    walkedTwice: [
      { from: 0, to: 0.66, note: 'From the start on the way out, as the Département’s line goes.' },
      { from: 7.92, to: 8.54, note: 'The same stretch back to the start at the end.' }
    ],
    it: {
      gloss: 'un anello da Aspremont su per il GR5 sopra il paese e lungo vecchie terrazze fino ai piedi del Mont Chauve d’Aspremont, su per una strada militare fino al forte in cima e ritorno per un sentiero passando per la Baisse de Guigo',
      desc: 'Un anello da Aspremont su per il GR5 e lungo vecchie terrazze fino al Mont Chauve d’Aspremont, con un’ampia vista su Nizza e sul mare dal forte in cima: 8,4 km, 3 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dal parcheggio di Aspremont (500 m): 8,4 km con 460 m di dislivello, 3 h come indica il Département. Quasi senza ombra, è un giro per i mesi più freschi o per una partenza all’alba. Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).',
      terrainType: 'Sentieri sassosi, vecchie terrazze e una stradina asfaltata',
      shadeDesc: 'Quasi niente ombra: terrazze aperte, macchia e qualche gruppo di lecci.',
      terrainDesc: 'Il GR5 sale a tornanti sassosi sopra Aspremont, un paese raccolto sul suo poggio soleggiato, fino a un belvedere sulla valle del Var, poi attraversa vecchie terrazze fino ai piedi del Mont Chauve d’Aspremont (853 m). Una stradina militare sale tra i lecci fino al forte in cima tra le antenne, con una vista insolita su Nizza: il porto, la Baie des Anges, l’aeroporto e le colline dall’Estérel all’Estéron.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'La partenza e l’arrivo seguono il Chemin de la Vallière accanto alla Route de Nice e la attraversano: lì tieni il cane al guinzaglio.',
      startLabel: 'Il parcheggio di Aspremont (Aspremont), la partenza pubblicata',
      start: 'Parti dal parcheggio di Aspremont (500 m), la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio di Aspremont prendi in basso il sentiero pedonale, il Chemin de la Vallière, che costeggia la Route de Nice (Gairaut, palina 830); presto attraversa la strada e sali di fronte per l’ampio Chemin du Campoun (palina 831) fino a un bivio di sentieri. Prendi a destra il GR5, che sale con qualche tornante sassoso sopra il paese di Aspremont (palina 832). Arrivi a un belvedere su tutta la valle del Var; il cammino si fa facile e un lungo traverso in piano su vecchie terrazze (verso sud) porta ai piedi del bastione sommitale del Mont Chauve d’Aspremont (palina 833). Sali allora a sinistra per la pista antincendio delle Morgues, che presto taglia una stradina militare asfaltata (palina 834); tra gruppi di lecci, la strada sale poi con otto tornanti panoramici fino al forte in cima, tra antenne e parabole. Riscendi per la strada fino a una sbarra (palina 835) e prendi a sinistra il sentiero del ritorno verso il paese passando per la Baisse de Guigo (747 m, palina 837). Termina per la pista della Bergerie, poi il Chemin du Campoun e il Chemin de la Vallière fatti all’andata (paline 838 e 839).',
      switches: 'Dal parcheggio lungo il Chemin de la Vallière accanto alla Route de Nice (830); attraversa la strada e sali per il Chemin du Campoun (831) fino al bivio; a destra sul GR5, tornanti sassosi sopra il paese (832); traverso in piano verso sud su vecchie terrazze fino ai piedi della cima (833); a sinistra su per la pista antincendio delle Morgues fino alla strada militare (834); otto tornanti fino al forte in cima; giù per la strada fino alla sbarra (835), a sinistra sul sentiero del ritorno per la Baisse de Guigo (837); pista della Bergerie, Chemin du Campoun e Chemin de la Vallière fino al parcheggio (838, 839).',
      hazards: [
        FIRE06[1],
        'D’estate qui fa molto caldo e non c’è quasi ombra: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi',
        'Circa 2,8 km seguono la stradina militare asfaltata fino al forte in cima, e la partenza attraversa la Route de Nice: sulle strade tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
];

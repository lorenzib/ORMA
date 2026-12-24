'use strict';
// Provence batch 17, GR day stages built as same-path there-and-backs (measured figures, landmark directions), written from the b17 fact packets (21 Dec 2026).

const FIRE06 = ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
                'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'];
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const NO_WATER = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';
const NO_SHADE = 'No shade figure was measured for this line: expect open stretches and plan for sun.';
const NO_SHADE_IT = 'Per questo percorso non è stata misurata l’ombra: aspettati tratti scoperti e preparati al sole.';

const RULE_SRC = '(owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back)';

module.exports = [
  {
    id: 'provence-colle-basse-le-bar-sur-loup',
    key: 'gr15966600-0',
    osmRelation: 15966600,
    name: 'Colle Basse from Le Bar-sur-Loup',
    slug: 'colle-basse-from-le-bar-sur-loup',
    itName: 'Colle Basse da Le Bar-sur-Loup',
    gloss: 'a there-and-back from Le Bar-sur-Loup on the GR along the Canal du Loup and up the Chemin du Paradis to Gourdon, then on to the top of Colle Basse',
    pageName: 'GR, Cipières – Mandelieu',
    page: 'https://www.openstreetmap.org/relation/15966600',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR, Cipières – Mandelieu» · FFRP (réseau GR) · OpenStreetMap relation 15966600',
    area: 'Le Bar-sur-Loup – Canal du Loup – Chemin du Paradis – Gourdon – Colle Basse (Le Bar-sur-Loup, Gourdon)',
    km1: 9.8,
    distance: 9.8,
    elevation: 478,
    hours: '3.75',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 15966600, the GR (red-and-white waymarks) from Cipières to Mandelieu (network nwn, no ref or name on the relation), cut from Le Bar-sur-Loup to the summit of Colle Basse (856 m) at 4.9 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 9.8 km, 478 m and 3:45 h are measured by ORMA on the doubled line, between 421 m and 844 m. Communes: Le Bar-sur-Loup and Gourdon (Alpes-Maritimes). Protected areas: none on the line. Roads: 269 m of tertiary or bigger counting both ways, the Route de Caussols in Gourdon (tertiary, about 120 m each way); lanes 13% of the walk; the rest is the Canal du Loup path and the Chemin du Paradis mule path. OSM: no mountain_hiking (T2) on the line (4.25 km hiking one-way), so no caution line. The line crosses the village of Gourdon at about 3.9 km. No dog rule found for the communes; no board lead rule.',
    startLabel: 'Le Bar-sur-Loup, on the GR about 240 m from the village centre',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the GR in Le Bar-sur-Loup, about 240 m from the village centre.',
      sequence: 'From the start, follow the red-and-white waymarks along the Canal du Loup, a pebbly path, for about 2.2 km. Then take the Chemin du Paradis, a gravel mule path that climbs for about 1.7 km to Gourdon; its last few metres are tarmac. At about 3.9 km you reach the village of Gourdon, by the Château de Gourdon and its cafés and restaurants. Follow the Montée du Village lane for about 150 m and the Route de Caussols, a road with traffic, for about 120 m. At about 4.2 km a short path leads to the Chemin du Colombier, a lane, and the Chemin de la Carraire, for about 360 m together. The last 250 m are a path up to the top of Colle Basse (856 m), about 4.9 km from the start: turn round at Colle Basse and walk back the same way.',
      switches: 'Canal du Loup path (2.2 km); Chemin du Paradis up to Gourdon (about 3.9 km); Montée du Village and about 120 m of the Route de Caussols; short path, Chemin du Colombier and Chemin de la Carraire; path to Colle Basse (4.9 km); back the same way.'
    },
    routeNumbers: 'From Le Bar-sur-Loup, follow the red-and-white waymarks of the GR from Cipières to Mandelieu along the Canal du Loup, up the Chemin du Paradis to Gourdon, then on to Colle Basse; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Cipières to Mandelieu: out to Colle Basse and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.8 km there and back, 478 m of climb, 3:45 h, between 421 m and 844 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Cipières to Mandelieu in OpenStreetMap (relation 15966600), walked out to Colle Basse and back.',
    photo: null,
    photoWanted: 'the Chemin du Paradis mule path climbing to Gourdon, or the view from the top of Colle Basse',
    shade: 61,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'In Gourdon the route follows the Route de Caussols, a road with traffic, for about 120 m: keep your dog on a short lead there'
    ],
    terrainType: 'Canal path, mule path, a short village stretch',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'The first part follows the Canal du Loup on a pebbly path, then the old Chemin du Paradis mule path climbs on gravel to the hilltop village of Gourdon. Beyond the village, short lanes and a path lead up to Colle Basse, 856 m.',
    waterDesc: NO_WATER,
    dogNotes: 'Gourdon is busy with visitors and the route crosses the village and a short stretch of road: clip the lead on before you reach it. The Chemin du Paradis climbs steadily, so take breaks on warm days.',
    tips: 'Start in Le Bar-sur-Loup: 9.8 km with 478 m of climb, 3:45 h there and back, as measured on the waymarked route. Gourdon, at about 3.9 km, has cafés and restaurants.',
    desc: 'A there-and-back from Le Bar-sur-Loup along the Canal du Loup and up the Chemin du Paradis to Gourdon and the top of Colle Basse: 9.8 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 15966600 «GR, Cipières – Mandelieu» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC
    ],
    links: [
      { label: 'OpenStreetMap: GR, Cipières – Mandelieu', url: 'https://www.openstreetmap.org/relation/15966600' }
    ],
    line: { guidefile: 'provence-17/gr15966600-0.gpx', km: 9.79, ascent: 478, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Le Bar-sur-Loup sul GR lungo il Canal du Loup e su per il Chemin du Paradis fino a Gourdon, poi fino in cima alla Colle Basse',
      desc: 'Un andata e ritorno da Le Bar-sur-Loup lungo il Canal du Loup e su per il Chemin du Paradis fino a Gourdon e alla cima della Colle Basse: 9,8 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti da Le Bar-sur-Loup: 9,8 km con 478 m di dislivello, 3:45 h andata e ritorno, come misurato sul percorso segnato. A Gourdon, verso il km 3,9, ci sono bar e ristoranti.',
      terrainType: 'Sentiero lungo il canale, mulattiera, un breve tratto in paese',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'La prima parte segue il Canal du Loup su un sentiero di ciottoli, poi la vecchia mulattiera del Chemin du Paradis sale su ghiaia fino al borgo di Gourdon, in cima alla collina. Dopo il paese, brevi stradine e un sentiero portano alla Colle Basse, 856 m.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Gourdon è piena di visitatori e il percorso attraversa il paese e un breve tratto di strada: metti il guinzaglio prima di arrivarci. Il Chemin du Paradis sale con costanza, quindi fai delle pause nelle giornate calde.',
      startLabel: 'Le Bar-sur-Loup, sul GR a circa 240 m dal centro del paese',
      start: 'Parti sul GR a Le Bar-sur-Loup, a circa 240 m dal centro del paese.',
      sequence: 'Dalla partenza segui i segnavia bianco-rossi lungo il Canal du Loup, un sentiero di ciottoli, per circa 2,2 km. Poi prendi il Chemin du Paradis, una mulattiera in ghiaia che sale per circa 1,7 km fino a Gourdon; gli ultimi metri sono asfaltati. Verso il km 3,9 arrivi al paese di Gourdon, vicino al Château de Gourdon e ai suoi bar e ristoranti. Segui la stradina della Montée du Village per circa 150 m e la Route de Caussols, una strada con traffico, per circa 120 m. Verso il km 4,2 un breve sentiero porta al Chemin du Colombier, una stradina, e al Chemin de la Carraire, per circa 360 m in tutto. Gli ultimi 250 m sono un sentiero fino in cima alla Colle Basse (856 m), a circa 4,9 km dalla partenza: torna indietro dalla Colle Basse per la stessa strada.',
      switches: 'Sentiero del Canal du Loup (2,2 km); Chemin du Paradis fino a Gourdon (circa 3,9 km); Montée du Village e circa 120 m di Route de Caussols; breve sentiero, Chemin du Colombier e Chemin de la Carraire; sentiero fino alla Colle Basse (4,9 km); ritorno per la stessa strada.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'A Gourdon il percorso segue per circa 120 m la Route de Caussols, una strada con traffico: lì tieni il cane al guinzaglio corto'
      ]
    }
  },
  {
    id: 'provence-croix-de-cabris-cabris',
    key: 'gr15966600-5',
    osmRelation: 15966600,
    name: 'Croix de Cabris from Cabris',
    slug: 'croix-de-cabris-from-cabris',
    itName: 'Croix de Cabris da Cabris',
    gloss: 'a short there-and-back from Cabris on the GR, along two lanes and an unpaved track past a tumulus to the Croix de Cabris',
    pageName: 'GR, Cipières – Mandelieu',
    page: 'https://www.openstreetmap.org/relation/15966600',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR, Cipières – Mandelieu» · FFRP (réseau GR) · OpenStreetMap relation 15966600',
    area: 'Cabris – Chemin des Audides – Chemin du Cartinet – Tumulus – Croix de Cabris (Cabris, Saint-Vallier-de-Thiey)',
    km1: 4.4,
    distance: 4.4,
    elevation: 169,
    hours: '1.5',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 15966600, the GR (red-and-white waymarks) from Cipières to Mandelieu (network nwn, no ref or name on the relation), cut from Cabris to the tumulus by the Croix de Cabris at 2.18 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 4.4 km, 169 m and 1:30 h are measured by ORMA on the doubled line, between 548 m and 716 m. Communes: Cabris and Saint-Vallier-de-Thiey (Alpes-Maritimes). Protected areas: none on the line. Roads: 64 m of tertiary or bigger counting both ways; lanes 43% of the walk (Chemin des Audides and Chemin du Cartinet, residential, about 870 m one-way), under half; the rest is an unpaved track (1.18 km one-way). OSM: no sac_scale on the line, no T2, so no caution line. No dog rule found for the communes; no board lead rule.',
    startLabel: 'Cabris, on the GR by the village primary school, about 200 m from the village centre',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the GR in Cabris, by the village primary school, about 200 m from the village centre.',
      sequence: 'From the start by the school, follow the red-and-white waymarks onto the Chemin des Audides, a residential lane, for about 230 m, then the Chemin du Cartinet, another lane, for about 630 m. At about 1 km the tarmac ends and the route carries on along an unpaved track. At about 1.9 km the track passes a tumulus, an ancient burial mound, and at about 2.1 km it reaches the Croix de Cabris and its information board (720 m). Turn round at the tumulus just beyond, about 2.2 km from the start, and walk back the same way.',
      switches: 'Chemin des Audides (0.2 km); Chemin du Cartinet (0.6 km); unpaved track from about 1 km; tumulus at about 1.9 km; Croix de Cabris at about 2.1 km; turn round at about 2.2 km; back the same way.'
    },
    routeNumbers: 'From Cabris, follow the red-and-white waymarks of the GR from Cipières to Mandelieu along the Chemin des Audides and the Chemin du Cartinet, then up the track past the tumulus to the Croix de Cabris; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Cipières to Mandelieu: out to the Croix de Cabris and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 4.4 km there and back, 169 m of climb, 1:30 h, between 548 m and 716 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Cipières to Mandelieu in OpenStreetMap (relation 15966600), walked out to the Croix de Cabris and back.',
    photo: null,
    photoWanted: 'the track up to the Croix de Cabris, or the tumulus beside it',
    shade: 34,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'The first 900 m or so are on residential lanes out of Cabris: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Village lanes, then an unpaved track',
    shadeDesc: "Partly shaded: about 35% of the way runs through woodland, the rest is open",
    terrainDesc: 'Two quiet residential lanes lead out of Cabris, then an unpaved track climbs gently to the Croix de Cabris, past a tumulus, an ancient burial mound.',
    waterDesc: NO_WATER,
    dogNotes: 'Almost half of this short walk is on lanes out of the village: keep the lead on until the track starts. Please keep your dog off the tumulus.',
    tips: 'Start by the primary school in Cabris: 4.4 km with 169 m of climb, 1:30 h there and back, as measured on the waymarked route. A short walk for a cool morning or evening.',
    desc: 'A short there-and-back from Cabris along two lanes and an unpaved track, past a tumulus, to the Croix de Cabris: 4.4 km, 1:30 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 15966600 «GR, Cipières – Mandelieu» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC
    ],
    links: [
      { label: 'OpenStreetMap: GR, Cipières – Mandelieu', url: 'https://www.openstreetmap.org/relation/15966600' }
    ],
    line: { guidefile: 'provence-17/gr15966600-5.gpx', km: 4.35, ascent: 169, time: '1:30', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno da Cabris sul GR, lungo due stradine e una pista sterrata, oltre un tumulo, fino alla Croix de Cabris',
      desc: 'Un breve andata e ritorno da Cabris lungo due stradine e una pista sterrata, oltre un tumulo, fino alla Croix de Cabris: 4,4 km, 1:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti vicino alla scuola elementare di Cabris: 4,4 km con 169 m di dislivello, 1:30 h andata e ritorno, come misurato sul percorso segnato. Una passeggiata breve per una mattina o una sera fresca.',
      terrainType: 'Stradine di paese, poi una pista sterrata',
      shadeDesc: "In parte all’ombra: circa il 35% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Due stradine residenziali tranquille escono da Cabris, poi una pista sterrata sale dolcemente alla Croix de Cabris, oltre un tumulo, un antico tumulo funerario.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Quasi metà di questa breve passeggiata è su stradine fuori dal paese: tieni il guinzaglio finché non inizia la pista. Per favore, non far salire il cane sul tumulo.',
      startLabel: 'Cabris, sul GR vicino alla scuola elementare, a circa 200 m dal centro del paese',
      start: 'Parti sul GR a Cabris, vicino alla scuola elementare, a circa 200 m dal centro del paese.',
      sequence: 'Dalla partenza vicino alla scuola segui i segnavia bianco-rossi sul Chemin des Audides, una stradina residenziale, per circa 230 m, poi sul Chemin du Cartinet, un’altra stradina, per circa 630 m. Verso il km 1 finisce l’asfalto e il percorso continua su una pista sterrata. Verso il km 1,9 la pista passa accanto a un tumulo, un antico tumulo funerario, e verso il km 2,1 arriva alla Croix de Cabris e al suo pannello informativo (720 m). Torna indietro al tumulo poco oltre, a circa 2,2 km dalla partenza, e rientra per la stessa strada.',
      switches: 'Chemin des Audides (0,2 km); Chemin du Cartinet (0,6 km); pista sterrata da circa 1 km; tumulo verso il km 1,9; Croix de Cabris verso il km 2,1; inversione a circa 2,2 km; ritorno per la stessa strada.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'I primi 900 m circa sono su stradine residenziali fuori da Cabris: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  {
    id: 'provence-mont-gros-roquebrune-cap-martin',
    key: 'gr11862674-3',
    osmRelation: 11862674,
    name: 'Mont Gros from Roquebrune-Cap-Martin',
    slug: 'mont-gros-from-roquebrune-cap-martin',
    itName: 'Mont Gros da Roquebrune-Cap-Martin',
    gloss: 'a there-and-back from a car park above Roquebrune-Cap-Martin on the GR, along a track and a path to Mont Gros',
    pageName: 'GR, Roquebrune – Cipières',
    page: 'https://www.openstreetmap.org/relation/11862674',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR, Roquebrune – Cipières» · FFRP (réseau GR) · OpenStreetMap relation 11862674',
    area: 'Car park – Mont Gros (Roquebrune-Cap-Martin)',
    km1: 5.3,
    distance: 5.3,
    elevation: 260,
    hours: '2',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 11862674, the GR (red-and-white waymarks) from Roquebrune to Cipières (network nwn, no ref or name on the relation), cut from a car park on the route to Mont Gros (summit marked 686 m) at 2.63 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 5.3 km, 260 m and 2:00 h are measured by ORMA on the doubled line, between 469 m and 638 m (the 30 m terrain model reads lower than the marked summit; the line reaches the summit point). Commune: Roquebrune-Cap-Martin (Alpes-Maritimes). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; lanes 0%; an unnamed track (874 m one-way), then an unnamed path (1.76 km one-way). OSM: no sac_scale on the line, no T2, so no caution line. No named landmark along the line, so the directions use the track, the path and the summit. No dog rule found for the commune; no board lead rule.',
    startLabel: 'A car park on the GR above Roquebrune-Cap-Martin',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park where the GR from Roquebrune to Cipières passes, above Roquebrune-Cap-Martin.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR along a track for about 900 m. Then the route carries on as a path for about 1.8 km, climbing to Mont Gros (686 m), about 2.6 km from the start. Turn round at Mont Gros and walk back the same way.',
      switches: 'Track from the car park (0.9 km); path to Mont Gros (about 2.6 km); back the same way.'
    },
    routeNumbers: 'From the car park above Roquebrune-Cap-Martin, follow the red-and-white waymarks of the GR from Roquebrune to Cipières along the track, then up the path to Mont Gros; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Roquebrune to Cipières: out to Mont Gros and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 5.3 km there and back, 260 m of climb, 2:00 h, between 469 m and 638 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Roquebrune to Cipières in OpenStreetMap (relation 11862674), walked out to Mont Gros and back.',
    photo: null,
    photoWanted: 'the path near the top of Mont Gros with the coast at Roquebrune-Cap-Martin below',
    shade: 9,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0]
    ],
    terrainType: 'Track, then a hill path',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 10% of it",
    terrainDesc: 'A track and then a path climb from a car park above Roquebrune-Cap-Martin to Mont Gros, a 686 m hill above the coast. There are no roads after the car park.',
    waterDesc: NO_WATER,
    dogNotes: 'There is no road after the car park, so this is a quiet walk for your dog. The path climbs to the summit: take it slowly on warm days and carry all the water you need.',
    tips: 'Start at the car park on the GR above Roquebrune-Cap-Martin: 5.3 km with 260 m of climb, 2:00 h there and back, as measured on the waymarked route.',
    desc: 'A there-and-back from a car park above Roquebrune-Cap-Martin, along a track and a path to Mont Gros: 5.3 km, 2:00 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 11862674 «GR, Roquebrune – Cipières» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC
    ],
    links: [
      { label: 'OpenStreetMap: GR, Roquebrune – Cipières', url: 'https://www.openstreetmap.org/relation/11862674' }
    ],
    line: { guidefile: 'provence-17/gr11862674-3.gpx', km: 5.27, ascent: 260, time: '2:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio sopra Roquebrune-Cap-Martin sul GR, lungo una pista e un sentiero fino al Mont Gros',
      desc: 'Un andata e ritorno da un parcheggio sopra Roquebrune-Cap-Martin, lungo una pista e un sentiero fino al Mont Gros: 5,3 km, 2:00 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR sopra Roquebrune-Cap-Martin: 5,3 km con 260 m di dislivello, 2:00 h andata e ritorno, come misurato sul percorso segnato.',
      terrainType: 'Pista, poi un sentiero di collina',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 10%",
      terrainDesc: 'Una pista e poi un sentiero salgono da un parcheggio sopra Roquebrune-Cap-Martin al Mont Gros, una collina di 686 m sopra la costa. Dopo il parcheggio non ci sono strade.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Dopo il parcheggio non ci sono strade, quindi è una passeggiata tranquilla per il cane. Il sentiero sale fino alla cima: vai con calma nelle giornate calde e porta tutta l’acqua che ti serve.',
      startLabel: 'Un parcheggio sul GR sopra Roquebrune-Cap-Martin',
      start: 'Parti dal parcheggio dove passa il GR da Roquebrune a Cipières, sopra Roquebrune-Cap-Martin.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR lungo una pista per circa 900 m. Poi il percorso continua come sentiero per circa 1,8 km e sale fino al Mont Gros (686 m), a circa 2,6 km dalla partenza. Torna indietro dal Mont Gros per la stessa strada.',
      switches: 'Pista dal parcheggio (0,9 km); sentiero fino al Mont Gros (circa 2,6 km); ritorno per la stessa strada.',
      hazards: [
        FIRE06[1],
        HEAT[1]
      ]
    }
  },
  {
    id: 'provence-saint-jeannet-panorama-gattieres',
    key: 'gr11862674-4',
    osmRelation: 11862674,
    name: 'Saint-Jeannet viewpoint from Gattières',
    slug: 'saint-jeannet-viewpoint-from-gattieres',
    itName: 'Belvedere di Saint-Jeannet da Gattières',
    gloss: 'a there-and-back from Gattières on the GR, along lanes and hill paths to the viewpoint in the village of Saint-Jeannet',
    pageName: 'GR, Roquebrune – Cipières',
    page: 'https://www.openstreetmap.org/relation/11862674',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR, Roquebrune – Cipières» · FFRP (réseau GR) · OpenStreetMap relation 11862674',
    area: 'Gattières – Chemin des Ferraillons – Chemin de Bézaudun – Chemin de Château Bresson – Saint-Jeannet (Gattières, Saint-Jeannet)',
    km1: 9.8,
    distance: 9.8,
    elevation: 565,
    hours: '4.25',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 11862674, the GR (red-and-white waymarks) from Roquebrune to Cipières (network nwn, no ref or name on the relation), cut from Gattières to the viewpoint («Panorama») in Saint-Jeannet at 4.9 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 9.8 km, 565 m and 4:15 h are measured by ORMA on the doubled line, between 257 m and 633 m. Communes: Gattières and Saint-Jeannet (Alpes-Maritimes). Protected areas: none on the line. Roads: 49 m of tertiary or bigger counting both ways; lanes 49% of the walk (residential and unclassified lanes in Gattières, the Chemin de Château Bresson and the streets of Saint-Jeannet), just under half (hamlet-lanes rule: lanes up to half the walk OK); the rest is path. OSM: 396 m of mountain_hiking (T2) one-way, 0.8 km both ways → caution line. The turn-round is inside the village of Saint-Jeannet. No dog rule found for the communes; no board lead rule.',
    startLabel: 'Gattières village centre, by the Église Saint-Nicolas; car parks at the Place des Déportés and by the cemetery',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the centre of Gattières, by the Église Saint-Nicolas. The Place des Déportés car park is about 220 m away.',
      sequence: 'From the centre of Gattières, follow the red-and-white waymarks along the Rue des Anciens Combattants past the town hall and the war memorial, then about 160 m of the Route des Sauces, a lane. At about 0.5 km a short path leads to the Chemin des Ferraillons, a lane and then a path. At about 1.2 km follow the Vieille Route de Carros and the Chemin de Bézaudun, both tarmac lanes, for about 350 m. From about 1.6 km the route is a hill path for about 2 km; between about 2.7 km and 3.1 km it is a rougher mountain path. At about 3.6 km join the Chemin de Château Bresson, a lane, for about 800 m, then the Promenade Sainte-Pétronille and the Rue du Vallon into the village of Saint-Jeannet. Turn round at the viewpoint by the Saint-Jeannet town hall, about 4.9 km from the start, and walk back the same way.',
      switches: 'Rue des Anciens Combattants and Route des Sauces out of Gattières; Chemin des Ferraillons (from 0.5 km); Vieille Route de Carros and Chemin de Bézaudun (1.2 km); hill path from 1.6 km, mountain path 2.7–3.1 km; Chemin de Château Bresson (3.6 km); Promenade Sainte-Pétronille and Rue du Vallon to the viewpoint in Saint-Jeannet (4.9 km); back the same way.'
    },
    routeNumbers: 'From the centre of Gattières, follow the red-and-white waymarks of the GR from Roquebrune to Cipières along the lanes out of the village, then up the hill paths and down the Chemin de Château Bresson to Saint-Jeannet; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Roquebrune to Cipières: out to the viewpoint in Saint-Jeannet and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.8 km there and back, 565 m of climb, 4:15 h, between 257 m and 633 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Roquebrune to Cipières in OpenStreetMap (relation 11862674), walked out to the viewpoint in Saint-Jeannet and back.',
    photo: null,
    photoWanted: 'the hill path between Gattières and Saint-Jeannet, or the view from the Saint-Jeannet viewpoint',
    shade: 20,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'About 0.8 km of the walk (0.4 km each way, between about 2.7 km and 3.1 km from Gattières) is mapped as a mountain path (T2): keep your dog close and take the steeper stretches slowly',
      'About half of the walk is on village lanes in Gattières and Saint-Jeannet: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Village lanes and hill paths, a short mountain path',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 20% of it",
    terrainDesc: 'Lanes lead out of the hill village of Gattières to a hill path that crosses the slopes towards Saint-Jeannet, with a short, rougher mountain stretch. The last part is the Chemin de Château Bresson lane down into the village of Saint-Jeannet.',
    waterDesc: NO_WATER,
    dogNotes: 'About half of this walk is on lanes at both ends: keep the lead on there, and let your dog stretch out only on the paths in the middle. Saint-Jeannet, at the turn-round, has cafés and restaurants.',
    tips: 'Start in the centre of Gattières (car park at the Place des Déportés): 9.8 km with 565 m of climb, 4:15 h there and back, as measured on the waymarked route. Best on a cool day outside summer.',
    desc: 'A there-and-back from Gattières along lanes and hill paths to the viewpoint in the village of Saint-Jeannet: 9.8 km, 4:15 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 11862674 «GR, Roquebrune – Cipières» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC
    ],
    links: [
      { label: 'OpenStreetMap: GR, Roquebrune – Cipières', url: 'https://www.openstreetmap.org/relation/11862674' }
    ],
    line: { guidefile: 'provence-17/gr11862674-4.gpx', km: 9.8, ascent: 565, time: '4:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Gattières sul GR, lungo stradine e sentieri di collina fino al belvedere nel paese di Saint-Jeannet',
      desc: 'Un andata e ritorno da Gattières lungo stradine e sentieri di collina fino al belvedere nel paese di Saint-Jeannet: 9,8 km, 4:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal centro di Gattières (parcheggio in Place des Déportés): 9,8 km con 565 m di dislivello, 4:15 h andata e ritorno, come misurato sul percorso segnato. Meglio in una giornata fresca, fuori dall’estate.',
      terrainType: 'Stradine di paese e sentieri di collina, un breve sentiero di montagna',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 20%",
      terrainDesc: 'Le stradine escono dal borgo collinare di Gattières verso un sentiero che attraversa i pendii in direzione di Saint-Jeannet, con un breve tratto di montagna più accidentato. L’ultima parte è la stradina del Chemin de Château Bresson che scende nel paese di Saint-Jeannet.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Circa metà di questa passeggiata è su stradine, alle due estremità: lì tieni il guinzaglio e lascia più libertà al cane solo sui sentieri centrali. A Saint-Jeannet, al punto di ritorno, ci sono bar e ristoranti.',
      startLabel: 'Il centro di Gattières, vicino all’Église Saint-Nicolas; parcheggi in Place des Déportés e vicino al cimitero',
      start: 'Parti dal centro di Gattières, vicino all’Église Saint-Nicolas. Il parcheggio di Place des Déportés è a circa 220 m.',
      sequence: 'Dal centro di Gattières segui i segnavia bianco-rossi lungo la Rue des Anciens Combattants, oltre il municipio e il monumento ai caduti, poi per circa 160 m sulla Route des Sauces, una stradina. Verso il km 0,5 un breve sentiero porta al Chemin des Ferraillons, prima stradina e poi sentiero. Verso il km 1,2 segui la Vieille Route de Carros e il Chemin de Bézaudun, due stradine asfaltate, per circa 350 m. Dal km 1,6 circa il percorso è un sentiero di collina per circa 2 km; tra il km 2,7 e il km 3,1 circa è un sentiero di montagna più accidentato. Verso il km 3,6 prendi il Chemin de Château Bresson, una stradina, per circa 800 m, poi la Promenade Sainte-Pétronille e la Rue du Vallon fino al paese di Saint-Jeannet. Torna indietro dal belvedere vicino al municipio di Saint-Jeannet, a circa 4,9 km dalla partenza, per la stessa strada.',
      switches: 'Rue des Anciens Combattants e Route des Sauces fuori da Gattières; Chemin des Ferraillons (da 0,5 km); Vieille Route de Carros e Chemin de Bézaudun (1,2 km); sentiero di collina da 1,6 km, sentiero di montagna 2,7–3,1 km; Chemin de Château Bresson (3,6 km); Promenade Sainte-Pétronille e Rue du Vallon fino al belvedere di Saint-Jeannet (4,9 km); ritorno per la stessa strada.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'Circa 0,8 km del percorso (0,4 km per senso, tra il km 2,7 e il km 3,1 circa da Gattières) sono segnati come sentiero di montagna (T2): tieni il cane vicino e affronta con calma i tratti più ripidi',
        'Circa metà del percorso è su stradine di paese a Gattières e a Saint-Jeannet: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  {
    id: 'provence-eglise-sainte-rosalie-cantaron',
    key: 'gr11862674-9',
    osmRelation: 11862674,
    name: 'Église Sainte-Rosalie from Cantaron',
    slug: 'eglise-sainte-rosalie-from-cantaron',
    itName: 'Église Sainte-Rosalie da Cantaron',
    gloss: 'a there-and-back from a car park in Cantaron on the GR, over the Baisse de Bordinas and along hill paths to the Église Sainte-Rosalie',
    pageName: 'GR, Roquebrune – Cipières',
    page: 'https://www.openstreetmap.org/relation/11862674',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR, Roquebrune – Cipières» · FFRP (réseau GR) · OpenStreetMap relation 11862674',
    area: 'Car park – Baisse de Bordinas – Chemin de Tralatorre – Chemin de la Colette – Église Sainte-Rosalie (Cantaron, Tourrette-Levens)',
    km1: 7.2,
    distance: 7.2,
    elevation: 390,
    hours: '3',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 11862674, the GR (red-and-white waymarks) from Roquebrune to Cipières (network nwn, no ref or name on the relation), cut from a car park in Cantaron to the Église Sainte-Rosalie at 3.6 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 7.2 km, 390 m and 3:00 h are measured by ORMA on the doubled line, between 268 m and 477 m. Communes: Cantaron and Tourrette-Levens (Alpes-Maritimes). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; lanes 12% of the walk (the Chemin de Tralatorre, unclassified, 386 m one-way); the rest is path, a short track and 82 m of footway at the church. OSM: no mountain_hiking (T2) on the line (426 m hiking one-way), so no caution line. No dog rule found for the communes; no board lead rule.',
    startLabel: 'A car park on the GR in Cantaron, about 440 m below the Baisse de Bordinas',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park where the GR from Roquebrune to Cipières passes in Cantaron, about 440 m below the Baisse de Bordinas.',
      sequence: 'From the car park, follow the red-and-white waymarks up a dirt path to the Baisse de Bordinas, a saddle at 483 m, after about 440 m. Carry on along a track for about 260 m, then a path for about 1.7 km. At about 2.4 km follow the Chemin de Tralatorre, a lane, for about 390 m, then a path again for about 560 m. At about 3.3 km take the Chemin de la Colette path and a short footway, the Rue Général Joseph Tordo, to the Église Sainte-Rosalie by the village hall, about 3.6 km from the start. Turn round at the church and walk back the same way.',
      switches: 'Dirt path to the Baisse de Bordinas (0.4 km); track, then path (1.7 km); Chemin de Tralatorre lane (2.4 km); path; Chemin de la Colette and Rue Général Joseph Tordo to the Église Sainte-Rosalie (3.6 km); back the same way.'
    },
    routeNumbers: 'From the car park in Cantaron, follow the red-and-white waymarks of the GR from Roquebrune to Cipières up to the Baisse de Bordinas, then along the paths and the Chemin de Tralatorre to the Église Sainte-Rosalie; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Roquebrune to Cipières: out to the Église Sainte-Rosalie and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 7.2 km there and back, 390 m of climb, 3:00 h, between 268 m and 477 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Roquebrune to Cipières in OpenStreetMap (relation 11862674), walked out to the Église Sainte-Rosalie and back.',
    photo: null,
    photoWanted: 'the path at the Baisse de Bordinas, or the Église Sainte-Rosalie at the end of the walk',
    shade: 47,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0]
    ],
    terrainType: 'Hill paths, a short track and lane',
    shadeDesc: "Partly shaded: about 45% of the way runs through woodland, the rest is open",
    terrainDesc: 'Hill paths cross the Baisse de Bordinas saddle and the slopes beyond, with a short track and one lane, the Chemin de Tralatorre. The walk ends at the Église Sainte-Rosalie, by the village hall.',
    waterDesc: NO_WATER,
    dogNotes: 'Almost all of this walk is on paths, with one lane of about 390 m: keep the lead short there. Clip the lead on again as you reach the church and the village hall at the turn-round.',
    tips: 'Start at the car park on the GR in Cantaron: 7.2 km with 390 m of climb, 3:00 h there and back, as measured on the waymarked route.',
    desc: 'A there-and-back from Cantaron over the Baisse de Bordinas and along hill paths to the Église Sainte-Rosalie: 7.2 km, 3:00 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 11862674 «GR, Roquebrune – Cipières» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC
    ],
    links: [
      { label: 'OpenStreetMap: GR, Roquebrune – Cipières', url: 'https://www.openstreetmap.org/relation/11862674' }
    ],
    line: { guidefile: 'provence-17/gr11862674-9.gpx', km: 7.2, ascent: 390, time: '3:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio a Cantaron sul GR, oltre la Baisse de Bordinas e lungo sentieri di collina fino all’Église Sainte-Rosalie',
      desc: 'Un andata e ritorno da Cantaron oltre la Baisse de Bordinas e lungo sentieri di collina fino all’Église Sainte-Rosalie: 7,2 km, 3:00 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR a Cantaron: 7,2 km con 390 m di dislivello, 3:00 h andata e ritorno, come misurato sul percorso segnato.',
      terrainType: 'Sentieri di collina, una breve pista e una stradina',
      shadeDesc: "In parte all’ombra: circa il 45% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Sentieri di collina attraversano la sella della Baisse de Bordinas e i pendii oltre, con una breve pista e una stradina, il Chemin de Tralatorre. La passeggiata finisce all’Église Sainte-Rosalie, vicino alla sala delle feste.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Quasi tutta la passeggiata è su sentieri, con una stradina di circa 390 m: lì tieni il guinzaglio corto. Rimetti il guinzaglio quando arrivi alla chiesa e alla sala delle feste, al punto di ritorno.',
      startLabel: 'Un parcheggio sul GR a Cantaron, circa 440 m sotto la Baisse de Bordinas',
      start: 'Parti dal parcheggio dove passa il GR da Roquebrune a Cipières a Cantaron, circa 440 m sotto la Baisse de Bordinas.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi su per un sentiero di terra fino alla Baisse de Bordinas, una sella a 483 m, dopo circa 440 m. Prosegui su una pista per circa 260 m, poi su un sentiero per circa 1,7 km. Verso il km 2,4 segui il Chemin de Tralatorre, una stradina, per circa 390 m, poi di nuovo un sentiero per circa 560 m. Verso il km 3,3 prendi il sentiero del Chemin de la Colette e un breve passaggio pedonale, la Rue Général Joseph Tordo, fino all’Église Sainte-Rosalie vicino alla sala delle feste, a circa 3,6 km dalla partenza. Torna indietro dalla chiesa per la stessa strada.',
      switches: 'Sentiero di terra fino alla Baisse de Bordinas (0,4 km); pista, poi sentiero (1,7 km); stradina del Chemin de Tralatorre (2,4 km); sentiero; Chemin de la Colette e Rue Général Joseph Tordo fino all’Église Sainte-Rosalie (3,6 km); ritorno per la stessa strada.',
      hazards: [
        FIRE06[1],
        HEAT[1]
      ]
    }
  },
  {
    id: 'provence-eglise-saint-michel-seranon',
    key: 'gr6062350-26',
    osmRelation: 6062350,
    name: 'Église Saint-Michel from Séranon',
    slug: 'eglise-saint-michel-from-seranon',
    itName: 'Église Saint-Michel da Séranon',
    gloss: 'a short there-and-back from Séranon on the GR 406, along paths and the Chemin de Curnier past the Chapelle Sainte-Brigitte to the ruined Église Saint-Michel',
    pageName: 'GR 406 – Route Napoléon à pied',
    page: 'https://www.tourisme-alpes-haute-provence.com/sports-de-pleine-nature/randonnee-pedestre/randonnees-de-la-route-napoleon/',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR 406 – Route Napoléon à pied» · FFRP · OpenStreetMap relation 6062350',
    area: 'Séranon – Chemin de Curnier – Chapelle Sainte-Brigitte – Église Saint-Michel (Séranon)',
    km1: 4.8,
    distance: 4.8,
    elevation: 168,
    hours: '1.75',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 6062350, GR 406 «Route Napoléon à pied» (Grasse – Sisteron, network nwn, operator FFRP), cut from Séranon to the ruins of the Église Saint-Michel at 2.39 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 4.8 km, 168 m and 1:45 h are measured by ORMA on the doubled line, between 1,122 m and 1,289 m. Commune: Séranon (Alpes-Maritimes). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; lanes 16% of the walk (the Chemin de Curnier, unclassified, about 310 m one-way, and 80 m of residential lane at the start); the rest is path and short tracks. OSM: no sac_scale on the line, no T2, so no caution line. High point 1,289 m, under the patou threshold and no pastoral landmark. The GR 510 walk from Valderoure (gr2366584-28) turns round at the same ruins. No dog rule found for the commune; no board lead rule.',
    startLabel: 'Séranon, on the GR 406 by the village',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the GR 406 at the car park by the village of Séranon.',
      sequence: 'From the start, follow the red-and-white waymarks of the GR 406 along a short lane and then a path for about 500 m. At about 0.6 km follow the Chemin de Curnier, a lane, for about 300 m, then a short track. From about 1 km a path runs for about 800 m; after a short track you pass the Chapelle Sainte-Brigitte at about 1.9 km. The last 540 m are a path to the ruins of the Église Saint-Michel, about 2.4 km from the start: turn round at the ruins and walk back the same way.',
      switches: 'Short lane and path (0.5 km); Chemin de Curnier (0.6 km); path from about 1 km; Chapelle Sainte-Brigitte (1.9 km); path to the ruined Église Saint-Michel (2.4 km); back the same way.'
    },
    routeNumbers: 'From Séranon, follow the red-and-white waymarks of the GR 406 Route Napoléon à pied along the Chemin de Curnier and the paths past the Chapelle Sainte-Brigitte to the Église Saint-Michel; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 406 Route Napoléon à pied: out to the ruined Église Saint-Michel and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 4.8 km there and back, 168 m of climb, 1:45 h, between 1,122 m and 1,289 m. No figures are published for this stretch; the stored line is the GR 406 Route Napoléon à pied in OpenStreetMap (relation 6062350), walked out to the Église Saint-Michel and back.',
    photo: null,
    photoWanted: 'the ruins of the Église Saint-Michel above Séranon, or the Chapelle Sainte-Brigitte on the way',
    shade: 0,
    heat: 'moderate',
    hazards: [
      FIRE06[0]
    ],
    terrainType: 'Paths, a short lane and tracks',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'Paths and a short lane lead out of Séranon, at about 1,100 m, past the Chapelle Sainte-Brigitte to the ruins of the Église Saint-Michel. This is a short piece of the GR 406, which follows Napoleon’s route from Grasse to Sisteron.',
    waterDesc: NO_WATER,
    dogNotes: 'The first 400 m or so use a lane out of the village and the Chemin de Curnier: keep the lead on there. Keep your dog off the old walls at the ruins.',
    tips: 'Start by the village of Séranon: 4.8 km with 168 m of climb, 1:45 h there and back, as measured on the waymarked route. At over 1,100 m it stays cooler than the coast in summer.',
    desc: 'A short there-and-back from Séranon on the GR 406, past the Chapelle Sainte-Brigitte to the ruined Église Saint-Michel: 4.8 km, 1:45 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 6062350 «GR 406 – Route Napoléon à pied» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC,
      'Alpes de Haute-Provence tourism, page on the Route Napoléon walks: https://www.tourisme-alpes-haute-provence.com/sports-de-pleine-nature/randonnee-pedestre/randonnees-de-la-route-napoleon/'
    ],
    links: [
      { label: 'OpenStreetMap: GR 406 – Route Napoléon à pied', url: 'https://www.openstreetmap.org/relation/6062350' },
      { label: 'Tourisme Alpes de Haute-Provence: randonnées de la Route Napoléon', url: 'https://www.tourisme-alpes-haute-provence.com/sports-de-pleine-nature/randonnee-pedestre/randonnees-de-la-route-napoleon/' }
    ],
    line: { guidefile: 'provence-17/gr6062350-26.gpx', km: 4.79, ascent: 168, time: '1:45', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno da Séranon sul GR 406, lungo sentieri e il Chemin de Curnier, oltre la Chapelle Sainte-Brigitte, fino ai ruderi dell’Église Saint-Michel',
      desc: 'Un breve andata e ritorno da Séranon sul GR 406, oltre la Chapelle Sainte-Brigitte, fino ai ruderi dell’Église Saint-Michel: 4,8 km, 1:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti vicino al paese di Séranon: 4,8 km con 168 m di dislivello, 1:45 h andata e ritorno, come misurato sul percorso segnato. Sopra i 1.100 m d’estate fa più fresco che sulla costa.',
      terrainType: 'Sentieri, una breve stradina e piste',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Sentieri e una breve stradina escono da Séranon, a circa 1.100 m, oltre la Chapelle Sainte-Brigitte fino ai ruderi dell’Église Saint-Michel. È un breve tratto del GR 406, che segue il percorso di Napoleone da Grasse a Sisteron.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'I primi 400 m circa usano una stradina fuori dal paese e il Chemin de Curnier: lì tieni il guinzaglio. Non far salire il cane sui vecchi muri dei ruderi.',
      startLabel: 'Séranon, sul GR 406 vicino al paese',
      start: 'Parti sul GR 406 dal parcheggio vicino al paese di Séranon.',
      sequence: 'Dalla partenza segui i segnavia bianco-rossi del GR 406 lungo una breve stradina e poi un sentiero per circa 500 m. Verso il km 0,6 segui il Chemin de Curnier, una stradina, per circa 300 m, poi una breve pista. Dal km 1 circa un sentiero continua per circa 800 m; dopo una breve pista passi la Chapelle Sainte-Brigitte verso il km 1,9. Gli ultimi 540 m sono un sentiero fino ai ruderi dell’Église Saint-Michel, a circa 2,4 km dalla partenza: torna indietro dai ruderi per la stessa strada.',
      switches: 'Breve stradina e sentiero (0,5 km); Chemin de Curnier (0,6 km); sentiero da circa 1 km; Chapelle Sainte-Brigitte (1,9 km); sentiero fino ai ruderi dell’Église Saint-Michel (2,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE06[1]
      ]
    }
  },
  {
    id: 'provence-chapelle-saint-martin-saint-vallier-de-thiey',
    key: 'gr6062350-11',
    osmRelation: 6062350,
    name: 'Chapelle Saint-Martin from Saint-Vallier-de-Thiey',
    slug: 'chapelle-saint-martin-from-saint-vallier-de-thiey',
    itName: 'Chapelle Saint-Martin da Saint-Vallier-de-Thiey',
    gloss: 'a there-and-back from a car park at Saint-Vallier-de-Thiey on the GR 406, along the Chemin de la Siagne and the old Route Napoléon track to the Chapelle Saint-Martin',
    pageName: 'GR 406 – Route Napoléon à pied',
    page: 'https://www.tourisme-alpes-haute-provence.com/sports-de-pleine-nature/randonnee-pedestre/randonnees-de-la-route-napoleon/',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR 406 – Route Napoléon à pied» · FFRP · OpenStreetMap relation 6062350',
    area: 'Chemin de la Siagne – Ancienne Route Napoléon – Chapelle Saint-Martin (Saint-Vallier-de-Thiey, Escragnolles)',
    km1: 9.6,
    distance: 9.6,
    elevation: 482,
    hours: '3.75',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 6062350, GR 406 «Route Napoléon à pied» (Grasse – Sisteron, network nwn, operator FFRP), cut from a car park at Saint-Vallier-de-Thiey to the Chapelle Saint-Martin at 4.81 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 9.6 km, 482 m and 3:45 h are measured by ORMA on the doubled line, between 593 m and 922 m. Communes: Saint-Vallier-de-Thiey and Escragnolles (Alpes-Maritimes). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; lanes 34% of the walk (the Chemin de la Siagne, 1.26 km, and 350 m of the Ancienne Route Napoléon, both unclassified, one-way); the rest is the unpaved Ancienne Route Napoléon track (about 3.2 km one-way). OSM: no sac_scale on the line, no T2, so no caution line. No dog rule found for the communes; no board lead rule.',
    startLabel: 'A car park on the GR 406 at Saint-Vallier-de-Thiey, at the start of the Chemin de la Siagne',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park where the GR 406 leaves along the Chemin de la Siagne, at Saint-Vallier-de-Thiey.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 406 along the Chemin de la Siagne, a lane, for about 1.3 km. At about 1.3 km carry on along the Ancienne Route Napoléon, the old road, first as a lane for about 350 m, passing near the Chapelle Saint-Jean, and from about 1.6 km as an unpaved track. Follow the track for about 3.2 km to the Chapelle Saint-Martin, about 4.8 km from the start. Turn round at the chapel and walk back the same way.',
      switches: 'Chemin de la Siagne lane (1.3 km); Ancienne Route Napoléon, lane past the Chapelle Saint-Jean, then track from about 1.6 km; Chapelle Saint-Martin (4.8 km); back the same way.'
    },
    routeNumbers: 'From the car park at Saint-Vallier-de-Thiey, follow the red-and-white waymarks of the GR 406 Route Napoléon à pied along the Chemin de la Siagne, then up the Ancienne Route Napoléon track to the Chapelle Saint-Martin; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 406 Route Napoléon à pied: out to the Chapelle Saint-Martin and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 9.6 km there and back, 482 m of climb, 3:45 h, between 593 m and 922 m. No figures are published for this stretch; the stored line is the GR 406 Route Napoléon à pied in OpenStreetMap (relation 6062350), walked out to the Chapelle Saint-Martin and back.',
    photo: null,
    photoWanted: 'the old Route Napoléon track climbing towards the Chapelle Saint-Martin',
    shade: 77,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'The first 1.6 km or so follow the Chemin de la Siagne and the start of the Ancienne Route Napoléon, both lanes: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Lane, then a wide unpaved track',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'A lane, the Chemin de la Siagne, leads to the Ancienne Route Napoléon, the old road Napoleon followed in 1815, which becomes a wide unpaved track and climbs steadily to the Chapelle Saint-Martin.',
    waterDesc: NO_WATER,
    dogNotes: 'About a third of the walk, at the start, is on lanes: keep the lead on until the track begins. The long track is wide and easy for dogs, but carry water: none is given on the way.',
    tips: 'Start at the car park at the start of the Chemin de la Siagne, Saint-Vallier-de-Thiey: 9.6 km with 482 m of climb, 3:45 h there and back, as measured on the waymarked route.',
    desc: 'A there-and-back from Saint-Vallier-de-Thiey along the Chemin de la Siagne and the old Route Napoléon track to the Chapelle Saint-Martin: 9.6 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 6062350 «GR 406 – Route Napoléon à pied» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC,
      'Alpes de Haute-Provence tourism, page on the Route Napoléon walks: https://www.tourisme-alpes-haute-provence.com/sports-de-pleine-nature/randonnee-pedestre/randonnees-de-la-route-napoleon/'
    ],
    links: [
      { label: 'OpenStreetMap: GR 406 – Route Napoléon à pied', url: 'https://www.openstreetmap.org/relation/6062350' },
      { label: 'Tourisme Alpes de Haute-Provence: randonnées de la Route Napoléon', url: 'https://www.tourisme-alpes-haute-provence.com/sports-de-pleine-nature/randonnee-pedestre/randonnees-de-la-route-napoleon/' }
    ],
    line: { guidefile: 'provence-17/gr6062350-11.gpx', km: 9.63, ascent: 482, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio a Saint-Vallier-de-Thiey sul GR 406, lungo il Chemin de la Siagne e la pista della vecchia Route Napoléon fino alla Chapelle Saint-Martin',
      desc: 'Un andata e ritorno da Saint-Vallier-de-Thiey lungo il Chemin de la Siagne e la pista della vecchia Route Napoléon fino alla Chapelle Saint-Martin: 9,6 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio all’inizio del Chemin de la Siagne, a Saint-Vallier-de-Thiey: 9,6 km con 482 m di dislivello, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      terrainType: 'Stradina, poi un’ampia pista sterrata',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Una stradina, il Chemin de la Siagne, porta all’Ancienne Route Napoléon, la vecchia strada seguita da Napoleone nel 1815, che diventa un’ampia pista sterrata e sale con costanza fino alla Chapelle Saint-Martin.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Circa un terzo della passeggiata, all’inizio, è su stradine: tieni il guinzaglio finché non inizia la pista. La lunga pista è ampia e comoda per i cani, ma porta acqua: lungo il percorso non è indicato nessun punto acqua.',
      startLabel: 'Un parcheggio sul GR 406 a Saint-Vallier-de-Thiey, all’inizio del Chemin de la Siagne',
      start: 'Parti dal parcheggio dove il GR 406 imbocca il Chemin de la Siagne, a Saint-Vallier-de-Thiey.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 406 lungo il Chemin de la Siagne, una stradina, per circa 1,3 km. Verso il km 1,3 prosegui sull’Ancienne Route Napoléon, la vecchia strada, prima come stradina per circa 350 m, vicino alla Chapelle Saint-Jean, e dal km 1,6 circa come pista sterrata. Segui la pista per circa 3,2 km fino alla Chapelle Saint-Martin, a circa 4,8 km dalla partenza. Torna indietro dalla cappella per la stessa strada.',
      switches: 'Stradina del Chemin de la Siagne (1,3 km); Ancienne Route Napoléon, stradina vicino alla Chapelle Saint-Jean, poi pista da circa 1,6 km; Chapelle Saint-Martin (4,8 km); ritorno per la stessa strada.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'I primi 1,6 km circa seguono il Chemin de la Siagne e l’inizio dell’Ancienne Route Napoléon, due stradine: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  {
    id: 'provence-belvedere-du-chateau-valderoure',
    key: 'gr2366584-28',
    osmRelation: 2366584,
    name: 'Belvédère du Château from Valderoure',
    slug: 'belvedere-du-chateau-from-valderoure',
    itName: 'Belvédère du Château da Valderoure',
    gloss: 'a there-and-back from Valderoure on the GR 510, along a dirt track and a path to the ruined Église Saint-Michel and the Belvédère du Château',
    pageName: 'GR 510 – Sentier des Huit Vallées',
    page: 'https://www.openstreetmap.org/relation/2366584',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «GR 510 – Sentier des Huit Vallées» · FFRP · OpenStreetMap relation 2366584',
    area: 'Valderoure – Église Saint-Roch – Église Saint-Michel – Belvédère du Château (Valderoure, Séranon)',
    km1: 7.4,
    distance: 7.4,
    elevation: 278,
    hours: '2.5',
    comment: 'GR stage as a there-and-back: OpenStreetMap relation 2366584, GR 510 «Sentier des Huit Vallées» (network nwn, operator FFRP), cut from Valderoure to the Belvédère du Château at 3.68 km and walked back the same way (owner rule: a single stage of a multi-day route as a same-path out-and-back). No figures are published for this piece, so the 7.4 km, 278 m and 2:30 h are measured by ORMA on the doubled line, between 1,053 m and 1,291 m. Communes: Valderoure and Séranon (Alpes-Maritimes). Protected areas: none on the line. Roads: 109 m of tertiary or bigger counting both ways; lanes 14% of the walk (the Rue du Lavoir and short lanes out of the village, about 450 m one-way); the rest is a dirt track (1.81 km one-way) and a path (1.34 km one-way). OSM: no sac_scale on the line, no T2, so no caution line. High point 1,291 m, under the patou threshold and no pastoral landmark. The GR 406 walk from Séranon (gr6062350-26) turns round at the same ruins. No dog rule found for the communes; no board lead rule.',
    startLabel: 'Valderoure village, by the Église Saint-Roch',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the village of Valderoure, about 130 m from the Église Saint-Roch.',
      sequence: 'From the village, follow the red-and-white waymarks of the GR 510 along the Rue du Lavoir, past the Église Saint-Roch and the primary school, then along two short lanes for about 300 m. At about 0.5 km the tarmac ends and the route follows a dirt track for about 1.8 km. At about 2.3 km it becomes a path for the last 1.3 km. At about 3.7 km you pass the ruins of the Église Saint-Michel and reach the Belvédère du Château, a viewpoint just beyond. Turn round at the viewpoint and walk back the same way.',
      switches: 'Rue du Lavoir past the Église Saint-Roch, short lanes (0.5 km); dirt track (1.8 km); path from about 2.3 km; ruined Église Saint-Michel and the Belvédère du Château (3.7 km); back the same way.'
    },
    routeNumbers: 'From Valderoure, follow the red-and-white waymarks of the GR 510 Sentier des Huit Vallées past the Église Saint-Roch, along the dirt track and then up the path to the Belvédère du Château; come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 510 Sentier des Huit Vallées: out to the Belvédère du Château and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 7.4 km there and back, 278 m of climb, 2:30 h, between 1,053 m and 1,291 m. No figures are published for this stretch; the stored line is the GR 510 Sentier des Huit Vallées in OpenStreetMap (relation 2366584), walked out to the Belvédère du Château and back.',
    photo: null,
    photoWanted: 'the view from the Belvédère du Château, or the ruined Église Saint-Michel beside it',
    shade: 35,
    heat: 'moderate',
    hazards: [
      FIRE06[0]
    ],
    terrainType: 'Dirt track and path, short village lanes',
    shadeDesc: "Partly shaded: about 35% of the way runs through woodland, the rest is open",
    terrainDesc: 'Short lanes leave the mountain village of Valderoure, at about 1,050 m, for a dirt track and then a path that climbs gently to the ruined Église Saint-Michel and the Belvédère du Château viewpoint.',
    waterDesc: NO_WATER,
    dogNotes: 'The first 500 m are lanes through the village, past the school: keep the lead on there. Keep your dog off the old walls at the ruins.',
    tips: 'Start in the village of Valderoure: 7.4 km with 278 m of climb, 2:30 h there and back, as measured on the waymarked route. At over 1,000 m it stays cooler than the coast in summer.',
    desc: 'A there-and-back from Valderoure along a dirt track and a path to the ruined Église Saint-Michel and the Belvédère du Château: 7.4 km, 2:30 h there and back, as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 2366584 «GR 510 – Sentier des Huit Vallées» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line ' + RULE_SRC
    ],
    links: [
      { label: 'OpenStreetMap: GR 510 – Sentier des Huit Vallées', url: 'https://www.openstreetmap.org/relation/2366584' }
    ],
    line: { guidefile: 'provence-17/gr2366584-28.gpx', km: 7.36, ascent: 278, time: '2:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Valderoure sul GR 510, lungo una pista sterrata e un sentiero fino ai ruderi dell’Église Saint-Michel e al Belvédère du Château',
      desc: 'Un andata e ritorno da Valderoure lungo una pista sterrata e un sentiero fino ai ruderi dell’Église Saint-Michel e al Belvédère du Château: 7,4 km, 2:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal paese di Valderoure: 7,4 km con 278 m di dislivello, 2:30 h andata e ritorno, come misurato sul percorso segnato. Sopra i 1.000 m d’estate fa più fresco che sulla costa.',
      terrainType: 'Pista sterrata e sentiero, brevi stradine di paese',
      shadeDesc: "In parte all’ombra: circa il 35% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Brevi stradine escono dal paese di montagna di Valderoure, a circa 1.050 m, verso una pista sterrata e poi un sentiero che sale dolcemente ai ruderi dell’Église Saint-Michel e al belvedere del Belvédère du Château.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'I primi 500 m sono stradine in paese, oltre la scuola: lì tieni il guinzaglio. Non far salire il cane sui vecchi muri dei ruderi.',
      startLabel: 'Il paese di Valderoure, vicino all’Église Saint-Roch',
      start: 'Parti dal paese di Valderoure, a circa 130 m dall’Église Saint-Roch.',
      sequence: 'Dal paese segui i segnavia bianco-rossi del GR 510 lungo la Rue du Lavoir, oltre l’Église Saint-Roch e la scuola elementare, poi lungo due brevi stradine per circa 300 m. Verso il km 0,5 finisce l’asfalto e il percorso segue una pista sterrata per circa 1,8 km. Verso il km 2,3 diventa un sentiero per gli ultimi 1,3 km. Verso il km 3,7 passi i ruderi dell’Église Saint-Michel e arrivi al Belvédère du Château, un belvedere subito dopo. Torna indietro dal belvedere per la stessa strada.',
      switches: 'Rue du Lavoir oltre l’Église Saint-Roch, brevi stradine (0,5 km); pista sterrata (1,8 km); sentiero da circa 2,3 km; ruderi dell’Église Saint-Michel e Belvédère du Château (3,7 km); ritorno per la stessa strada.',
      hazards: [
        FIRE06[1]
      ]
    }
  }
];

'use strict';
// Provence batch 17, GR day stages built as same-path there-and-backs (measured figures, landmark directions), written from the b17 fact packets (20–21 Dec 2026).

const FIRE = {
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
};
// No shade share is measured for these stretches, so the neutral heat line is used.
const HEAT = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const PATOU = ['Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
               'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare'];

const NO_WATER = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';
const NO_SHADE = 'ORMA has no shade measurement for this stretch of the GR: expect sun on the open stretches.';
const NO_SHADE_IT = 'ORMA non ha una misura dell’ombra per questo tratto del GR: aspettati sole nei tratti aperti.';

const GR510 = 'GR 510 – Sentier des Huit Vallées';
const GR510_URL = 'https://www.openstreetmap.org/relation/2366584';
const GR510_QUOTE = 'Itinéraire balisé «GR 510 – Sentier des Huit Vallées» · FFRP · OpenStreetMap relation 2366584';
const GR510_SRC = 'OpenStreetMap relation 2366584 «GR 510 – Sentier des Huit Vallées» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line (owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back)';
const GR510_LINK = { label: 'OpenStreetMap: GR 510 – Sentier des Huit Vallées', url: GR510_URL };

const GRSN = 'GR, Saint-Étienne-de-Tinée – Nice';
const GRSN_URL = 'https://www.openstreetmap.org/relation/18813517';
const GRSN_QUOTE = 'Itinéraire balisé «GR, Saint-Étienne-de-Tinée – Nice» · FFRP (réseau GR) · OpenStreetMap relation 18813517';
const GRSN_SRC = 'OpenStreetMap relation 18813517 «GR, Saint-Étienne-de-Tinée – Nice» (network nwn: national GR network, waymarked by the FFRP; the relation has no ref or name, only from/to): the waymarked line; figures measured by ORMA on that line (owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back)';
const GRSN_LINK = { label: 'OpenStreetMap: GR, Saint-Étienne-de-Tinée – Nice', url: GRSN_URL };

const NO_RULE = 'No dog rule found for the communes; no board lead rule.';

module.exports = [
  // ── gr2366584-24 ─────────────────────────────────────────────
  {
    id: 'provence-chapelle-saint-jean-baptiste-la-tour',
    key: 'gr2366584-24',
    osmRelation: 2366584,
    name: 'Chapelle Saint-Jean-Baptiste from La Tour',
    slug: 'chapelle-saint-jean-baptiste-from-la-tour',
    itName: 'Chapelle Saint-Jean-Baptiste da La Tour',
    gloss: 'a there-and-back from La Tour on the GR 510, along a hillside path to the Chapelle Saint-Jean-Baptiste',
    pageName: GR510,
    page: GR510_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GR510_QUOTE,
    area: 'La Tour – GR 510 – Chapelle Saint-Jean-Baptiste (La Tour)',
    km1: 7.5,
    distance: 7.5,
    elevation: 357,
    hours: '2.75',
    comment: 'GR stage as a there-and-back: one stretch of the GR 510 (Sentier des Huit Vallées, OSM relation 2366584, FFRP, network nwn) from the M 332 lane about 290 m from La Tour village out to the Chapelle Saint-Jean-Baptiste (3.75 km) and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 7.49 km, 357 m and 2:45 h are measured by ORMA on the waymarked line, between 544 m and 659 m. Commune: La Tour (Alpes-Maritimes). Protected areas: none on the line. Roads: no tertiary or bigger (0 m); the M 332 (unclassified) for about 320 m one way in two pieces at the start, 8% of the walk; the rest is path (about 3.4 km each way). OSM: no mountain_hiking (T2) on the line, so no caution line. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The M 332 lane about 300 m from La Tour village (La Tour), where this stretch of the GR 510 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the M 332 lane about 300 m from the village of La Tour, where the red-and-white waymarks of the GR 510 run along it.',
      sequence: 'From the start, follow the red-and-white waymarks of the GR 510 along the M 332 lane for about 90 m, then on a short path of about 120 m and back on the M 332 for about 230 m. At about 0.4 km the GR leaves the lane on a path: stay on this path, which rises and falls along the hillside, for about 3.3 km. At about 3.75 km you reach the Chapelle Saint-Jean-Baptiste, just beside the path: turn round at the Chapelle Saint-Jean-Baptiste and walk back the same way.',
      switches: 'M 332 lane and a short path (0.4 km); path along the hillside (3.3 km); Chapelle Saint-Jean-Baptiste at about 3.75 km; back the same way.'
    },
    routeNumbers: 'From La Tour, follow the red-and-white waymarks of the GR 510 (Sentier des Huit Vallées) along the M 332 lane and then the path all the way to the Chapelle Saint-Jean-Baptiste, then come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 510 (Sentier des Huit Vallées): out to the Chapelle Saint-Jean-Baptiste and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 7.5 km there and back, 357 m of climb, 2:45 h, between 544 m and 659 m. No figures are published for this stretch; the stored line is the GR 510 (Sentier des Huit Vallées) in OpenStreetMap (relation 2366584), walked out to the Chapelle Saint-Jean-Baptiste and back.',
    photo: null,
    photoWanted: 'the GR 510 path on the hillside near La Tour, or the Chapelle Saint-Jean-Baptiste beside the path',
    shade: 17,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT[0]
    ],
    terrainType: 'Hillside path',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 15% of it",
    terrainDesc: 'After a short stretch on the M 332 lane near La Tour, the GR 510 follows a single path along the hillside. The path rises and falls rather than climbing hard, staying between about 540 m and 660 m, and ends at the Chapelle Saint-Jean-Baptiste.',
    waterDesc: NO_WATER,
    dogNotes: 'The first 400 m follow the M 332 lane: keep your dog on a lead there until the GR turns off onto the path.',
    tips: 'Start on the M 332 about 300 m from La Tour village: 7.5 km with 357 m of climb, 2:45 h there and back as measured on the waymarked route. Spring and autumn are the pleasant seasons at this height.',
    desc: 'A there-and-back from La Tour on the GR 510, along a hillside path to the Chapelle Saint-Jean-Baptiste: 7.5 km, 2:45 h there and back, as measured on the waymarked route.',
    sources: [
      GR510_SRC
    ],
    links: [
      GR510_LINK
    ],
    line: { guidefile: 'provence-17/gr2366584-24.gpx', km: 7.49, ascent: 357, time: '2:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da La Tour sul GR 510, lungo un sentiero a mezza costa fino alla Chapelle Saint-Jean-Baptiste',
      desc: 'Un andata e ritorno da La Tour sul GR 510, lungo un sentiero a mezza costa fino alla Chapelle Saint-Jean-Baptiste: 7,5 km, 2:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla M 332 a circa 300 m dal paese di La Tour: 7,5 km con 357 m di dislivello, 2:45 h andata e ritorno come misurato sul percorso segnato. Primavera e autunno sono le stagioni più piacevoli a questa quota.',
      terrainType: 'Sentiero a mezza costa',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 15%",
      terrainDesc: 'Dopo un breve tratto sulla stradina M 332 vicino a La Tour, il GR 510 segue un unico sentiero a mezza costa. Il sentiero sale e scende senza grandi salite, tra circa 540 e 660 m, e finisce alla Chapelle Saint-Jean-Baptiste.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'I primi 400 m seguono la stradina M 332: tieni il cane al guinzaglio finché il GR non entra nel sentiero.',
      startLabel: 'La stradina M 332 a circa 300 m dal paese di La Tour (La Tour), dove inizia questo tratto del GR 510',
      start: 'Parti dalla stradina M 332 a circa 300 m dal paese di La Tour, dove passano i segnavia bianco-rossi del GR 510.',
      sequence: 'Dalla partenza segui i segnavia bianco-rossi del GR 510 lungo la stradina M 332 per circa 90 m, poi su un breve sentiero di circa 120 m e di nuovo sulla M 332 per circa 230 m. A circa 0,4 km il GR lascia la stradina e prende un sentiero: resta su questo sentiero, che sale e scende lungo il versante, per circa 3,3 km. A circa 3,75 km arrivi alla Chapelle Saint-Jean-Baptiste, proprio accanto al sentiero: torna indietro dalla Chapelle Saint-Jean-Baptiste per la stessa strada.',
      switches: 'Stradina M 332 e un breve sentiero (0,4 km); sentiero a mezza costa (3,3 km); Chapelle Saint-Jean-Baptiste a circa 3,75 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        HEAT[1]
      ]
    }
  },

  // ── gr2366584-25 ─────────────────────────────────────────────
  {
    id: 'provence-eglise-saint-pierre-auvare-puget-rostang',
    key: 'gr2366584-25',
    osmRelation: 2366584,
    name: 'Église Saint-Pierre in Auvare from Puget-Rostang',
    slug: 'eglise-saint-pierre-in-auvare-from-puget-rostang',
    itName: 'Église Saint-Pierre ad Auvare da Puget-Rostang',
    gloss: 'a there-and-back from Puget-Rostang on the GR 510, along the Chemin du Facteur path to the church of Auvare',
    pageName: GR510,
    page: GR510_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GR510_QUOTE,
    area: 'Puget-Rostang – Chemin du Facteur – Auvare, Église Saint-Pierre (Puget-Rostang, Auvare)',
    km1: 5.9,
    distance: 5.9,
    elevation: 381,
    hours: '2.75',
    comment: 'GR stage as a there-and-back: one stretch of the GR 510 (Sentier des Huit Vallées, OSM relation 2366584, FFRP, network nwn) from the car park in Puget-Rostang village out to the Église Saint-Pierre in the village of Auvare (2.95 km) and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 5.91 km, 381 m and 2:45 h are measured by ORMA on the waymarked line, between 717 m and 1,102 m. Communes: Puget-Rostang and Auvare (Alpes-Maritimes). Protected areas: none on the line. Roads: no tertiary or bigger (0 m); 84 m of the Chemin de Sainte-Catherine (residential, tarmac) at the start, 4% of the walk with the village streets; the rest is path, 1.87 km of it the Chemin du Facteur. OSM: no mountain_hiking (T2) on the line (40 m tagged hiking), so no caution line. Not a village stroll: the two villages are the ends, the walk between them is a hill path. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The car park in Puget-Rostang village, by the Église de la Trinité (Puget-Rostang)',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park in the village of Puget-Rostang, close to the Église de la Trinité and the Place des Maronniers car park.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 510 through the village past the Mairie, the Église de la Trinité and the Écomusée du pays de la Roudoule, then along the Chemin de Sainte-Catherine, a short tarmac lane. At about 0.2 km the GR leaves the lane on a path. Stay on the path: at about 1 km it becomes the Chemin du Facteur, and at about 1.5 km it passes close to the Torrent de Mayola. Follow the Chemin du Facteur for nearly 1.9 km up to the village of Auvare and its Église Saint-Pierre, about 2.95 km from the start: turn round at the Église Saint-Pierre and walk back the same way.',
      switches: 'Through Puget-Rostang village and along the Chemin de Sainte-Catherine; path from about 0.2 km; Chemin du Facteur from about 1 km, near the Torrent de Mayola at 1.5 km; Église Saint-Pierre in Auvare at about 2.95 km; back the same way.'
    },
    routeNumbers: 'From Puget-Rostang, follow the red-and-white waymarks of the GR 510 (Sentier des Huit Vallées) out of the village and up the Chemin du Facteur all the way to the Église Saint-Pierre in Auvare, then come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 510 (Sentier des Huit Vallées): out to the Église Saint-Pierre in Auvare and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 5.9 km there and back, 381 m of climb, 2:45 h, between 717 m and 1,102 m. No figures are published for this stretch; the stored line is the GR 510 (Sentier des Huit Vallées) in OpenStreetMap (relation 2366584), walked out to the Église Saint-Pierre in Auvare and back.',
    photo: null,
    photoWanted: 'the Chemin du Facteur path between Puget-Rostang and Auvare, or Auvare village with its Église Saint-Pierre',
    shade: 35,
    heat: 'moderate',
    hazards: [
      FIRE['06'][0]
    ],
    terrainType: 'Hill path between two villages',
    shadeDesc: "Partly shaded: about 35% of the way runs through woodland, the rest is open",
    terrainDesc: 'From the village of Puget-Rostang the GR 510 leaves the lanes almost at once for a hill path. The old Chemin du Facteur climbs past the Torrent de Mayola to the small village of Auvare, at about 1,100 m.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk starts and ends among village streets: keep your dog on a lead through Puget-Rostang and Auvare.',
    tips: 'Start at the car park in Puget-Rostang village: 5.9 km with 381 m of climb, 2:45 h there and back as measured on the waymarked route.',
    desc: 'A there-and-back from Puget-Rostang on the GR 510, along the Chemin du Facteur path to the Église Saint-Pierre in Auvare: 5.9 km, 2:45 h there and back, as measured on the waymarked route.',
    sources: [
      GR510_SRC
    ],
    links: [
      GR510_LINK
    ],
    line: { guidefile: 'provence-17/gr2366584-25.gpx', km: 5.91, ascent: 381, time: '2:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Puget-Rostang sul GR 510, lungo il sentiero del Chemin du Facteur fino alla chiesa di Auvare',
      desc: 'Un andata e ritorno da Puget-Rostang sul GR 510, lungo il sentiero del Chemin du Facteur fino all’Église Saint-Pierre di Auvare: 5,9 km, 2:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio nel paese di Puget-Rostang: 5,9 km con 381 m di dislivello, 2:45 h andata e ritorno come misurato sul percorso segnato.',
      terrainType: 'Sentiero collinare tra due paesi',
      shadeDesc: "In parte all’ombra: circa il 35% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Dal paese di Puget-Rostang il GR 510 lascia quasi subito le stradine per un sentiero collinare. Il vecchio Chemin du Facteur sale passando vicino al Torrent de Mayola fino al piccolo paese di Auvare, a circa 1.100 m.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso inizia e finisce tra le vie dei paesi: tieni il cane al guinzaglio a Puget-Rostang e ad Auvare.',
      startLabel: 'Il parcheggio nel paese di Puget-Rostang, vicino all’Église de la Trinité (Puget-Rostang)',
      start: 'Parti dal parcheggio nel paese di Puget-Rostang, vicino all’Église de la Trinité e al parcheggio della Place des Maronniers.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 510 attraverso il paese, oltre il municipio, l’Église de la Trinité e l’Écomusée du pays de la Roudoule, poi lungo il Chemin de Sainte-Catherine, una breve stradina asfaltata. A circa 0,2 km il GR lascia la stradina e prende un sentiero. Resta sul sentiero: a circa 1 km diventa il Chemin du Facteur e a circa 1,5 km passa vicino al Torrent de Mayola. Segui il Chemin du Facteur per quasi 1,9 km in salita fino al paese di Auvare e alla sua Église Saint-Pierre, a circa 2,95 km dalla partenza: torna indietro dall’Église Saint-Pierre per la stessa strada.',
      switches: 'Attraverso il paese di Puget-Rostang e lungo il Chemin de Sainte-Catherine; sentiero da circa 0,2 km; Chemin du Facteur da circa 1 km, vicino al Torrent de Mayola a 1,5 km; Église Saint-Pierre ad Auvare a circa 2,95 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1]
      ]
    }
  },

  // ── gr2366584-31 ─────────────────────────────────────────────
  {
    id: 'provence-eglise-saint-cesaire-le-content',
    key: 'gr2366584-31',
    osmRelation: 2366584,
    name: 'Église Saint-Césaire from Le Content',
    slug: 'eglise-saint-cesaire-from-le-content',
    itName: 'Église Saint-Césaire da Le Content',
    gloss: 'a there-and-back from the hamlet of Le Content on the GR 510, on hill paths past the Canal de la Siagne up to the church of Saint-Cézaire-sur-Siagne',
    pageName: GR510,
    page: GR510_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GR510_QUOTE,
    area: 'Le Content – Canal de la Siagne – Saint-Cézaire-sur-Siagne, Église Saint-Césaire (Saint-Cézaire-sur-Siagne)',
    km1: 13.6,
    distance: 13.6,
    elevation: 670,
    hours: '5.25',
    comment: 'GR stage as a there-and-back: one stretch of the GR 510 (Sentier des Huit Vallées, OSM relation 2366584, FFRP, network nwn) from the GR about 240 m from the hamlet of Le Content out to the Église Saint-Césaire in the centre of Saint-Cézaire-sur-Siagne (6.81 km) and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 13.63 km, 670 m and 5:15 h are measured by ORMA on the waymarked line, between 186 m and 470 m. Commune: Saint-Cézaire-sur-Siagne (Alpes-Maritimes). Protected areas: none on the line. Roads: no tertiary or bigger (0 m); the Chemin du Content (residential, 320 m), the Chemin de la Valmoura (unclassified, tarmac, 298 m) and 81 m of the Rue du Docteur Aubin at the village end: about 700 m one way, 10% of the walk; the rest is path (about 5.7 km) and 445 m of track. OSM: 1,383 m one way tagged mountain_hiking (T2), 2.77 km counting both ways, in the first 2.5 km (899 m from 0.29 km, and 484 m on rock from 2.02 km): caution line. No variant, ladder, cable or exposed passage in the facts. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The GR 510 about 250 m from the hamlet of Le Content (Saint-Cézaire-sur-Siagne), where this stretch starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the GR 510 about 250 m from the hamlet of Le Content, in the commune of Saint-Cézaire-sur-Siagne.',
      sequence: 'From the start, follow the red-and-white waymarks of the GR 510 along a path for about 300 m, then a rougher mountain path for about 900 m. At about 1.2 km the GR follows the Chemin du Content, a residential lane, for about 320 m and then the tarmac Chemin de la Valmoura for about 300 m. At about 1.8 km it leaves the lane on a path, and from about 2 km a rocky mountain path climbs for about 480 m; at about 2.4 km the line passes close to the Canal de la Siagne. A short path leads to a track at about 2.7 km; follow it for about 450 m, then stay on the path for about 3.6 km more up to the edge of Saint-Cézaire-sur-Siagne. The last 80 m follow the Rue du Docteur Aubin into the village, to the Église Saint-Césaire at about 6.8 km: turn round at the Église Saint-Césaire and walk back the same way.',
      switches: 'Path and mountain path (1.2 km); Chemin du Content and Chemin de la Valmoura lanes (0.6 km); path, then rocky mountain path from about 2 km; near the Canal de la Siagne at 2.4 km; track from about 2.7 km; path for about 3.6 km; Rue du Docteur Aubin to the Église Saint-Césaire at about 6.8 km; back the same way.'
    },
    routeNumbers: 'From Le Content, follow the red-and-white waymarks of the GR 510 (Sentier des Huit Vallées) along the paths and lanes, past the Canal de la Siagne and up to the Église Saint-Césaire in Saint-Cézaire-sur-Siagne, then come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR 510 (Sentier des Huit Vallées): out to the Église Saint-Césaire in Saint-Cézaire-sur-Siagne and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 13.6 km there and back, 670 m of climb, 5:15 h, between 186 m and 470 m. No figures are published for this stretch; the stored line is the GR 510 (Sentier des Huit Vallées) in OpenStreetMap (relation 2366584), walked out to the Église Saint-Césaire and back.',
    photo: null,
    photoWanted: 'the GR 510 path on the slopes below Saint-Cézaire-sur-Siagne, or the village with its Église Saint-Césaire',
    shade: 85,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT[0],
      'About 2.8 km of the walk, counting both ways, is mapped as a mountain path (T2), partly on rock, in the first 2.5 km from Le Content: keep your dog close and take the rougher stretches slowly'
    ],
    terrainType: 'Hill paths, some rocky, and short lanes',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'The GR 510 links the hamlet of Le Content with the village of Saint-Cézaire-sur-Siagne on hill paths, with two short lanes and a stretch of track. The first 2.5 km include rough and rocky mountain path, and the line passes close to the Canal de la Siagne before the long path up to the village.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk crosses two short lanes near Le Content and ends among village streets in Saint-Cézaire-sur-Siagne: keep your dog on a lead there.',
    tips: 'Start on the GR 510 about 250 m from Le Content: 13.6 km with 670 m of climb, 5:15 h there and back as measured on the waymarked route. A long day: go in spring or autumn, and start early.',
    desc: 'A there-and-back from Le Content on the GR 510, on hill paths past the Canal de la Siagne up to the Église Saint-Césaire in Saint-Cézaire-sur-Siagne: 13.6 km, 5:15 h there and back, as measured on the waymarked route.',
    sources: [
      GR510_SRC
    ],
    links: [
      GR510_LINK
    ],
    line: { guidefile: 'provence-17/gr2366584-31.gpx', km: 13.63, ascent: 670, time: '5:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di Le Content sul GR 510, su sentieri collinari oltre il Canal de la Siagne fino alla chiesa di Saint-Cézaire-sur-Siagne',
      desc: 'Un andata e ritorno da Le Content sul GR 510, su sentieri collinari oltre il Canal de la Siagne fino all’Église Saint-Césaire di Saint-Cézaire-sur-Siagne: 13,6 km, 5:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal GR 510 a circa 250 m da Le Content: 13,6 km con 670 m di dislivello, 5:15 h andata e ritorno come misurato sul percorso segnato. Una giornata lunga: vai in primavera o in autunno e parti presto.',
      terrainType: 'Sentieri collinari, in parte rocciosi, e brevi stradine',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Il GR 510 collega la frazione di Le Content al paese di Saint-Cézaire-sur-Siagne con sentieri collinari, due brevi stradine e un tratto di pista. I primi 2,5 km comprendono sentiero di montagna irregolare e roccioso, e il percorso passa vicino al Canal de la Siagne prima della lunga salita al paese.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso attraversa due brevi stradine vicino a Le Content e finisce tra le vie di Saint-Cézaire-sur-Siagne: lì tieni il cane al guinzaglio.',
      startLabel: 'Il GR 510 a circa 250 m dalla frazione di Le Content (Saint-Cézaire-sur-Siagne), dove inizia questo tratto',
      start: 'Parti dal GR 510 a circa 250 m dalla frazione di Le Content, nel comune di Saint-Cézaire-sur-Siagne.',
      sequence: 'Dalla partenza segui i segnavia bianco-rossi del GR 510 lungo un sentiero per circa 300 m, poi un sentiero di montagna più irregolare per circa 900 m. A circa 1,2 km il GR segue il Chemin du Content, una stradina residenziale, per circa 320 m e poi il Chemin de la Valmoura, asfaltato, per circa 300 m. A circa 1,8 km lascia la stradina e prende un sentiero, e da circa 2 km un sentiero di montagna roccioso sale per circa 480 m; a circa 2,4 km il percorso passa vicino al Canal de la Siagne. Un breve sentiero porta a una pista a circa 2,7 km; seguila per circa 450 m, poi resta sul sentiero per altri 3,6 km circa fino al margine di Saint-Cézaire-sur-Siagne. Gli ultimi 80 m seguono la Rue du Docteur Aubin nel paese, fino all’Église Saint-Césaire a circa 6,8 km: torna indietro dall’Église Saint-Césaire per la stessa strada.',
      switches: 'Sentiero e sentiero di montagna (1,2 km); stradine Chemin du Content e Chemin de la Valmoura (0,6 km); sentiero, poi sentiero di montagna roccioso da circa 2 km; vicino al Canal de la Siagne a 2,4 km; pista da circa 2,7 km; sentiero per circa 3,6 km; Rue du Docteur Aubin fino all’Église Saint-Césaire a circa 6,8 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        HEAT[1],
        'Circa 2,8 km del percorso, tra andata e ritorno, sono un sentiero di montagna (T2), in parte su roccia, nei primi 2,5 km da Le Content: tieni il cane vicino e affronta con calma i tratti più irregolari'
      ]
    }
  },

  // ── gr18813517-6 ─────────────────────────────────────────────
  {
    id: 'provence-belvedere-des-chamois-roya',
    key: 'gr18813517-6',
    osmRelation: 18813517,
    name: 'Belvédère des Chamois from Roya',
    slug: 'belvedere-des-chamois-from-roya',
    itName: 'Belvédère des Chamois da Roya',
    gloss: 'a there-and-back from the hamlet of Roya on the GR from Saint-Étienne-de-Tinée to Nice, up a long mountain path over the Col du Blainon to the Belvédère des Chamois',
    pageName: GRSN,
    page: GRSN_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GRSN_QUOTE,
    area: 'Roya – Col du Blainon – Belvédère des Chamois (Saint-Étienne-de-Tinée)',
    km1: 10.3,
    distance: 10.3,
    elevation: 758,
    hours: '5.25',
    comment: 'GR stage as a there-and-back: one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice (OSM relation 18813517, network nwn; no ref or name on the relation, so no GR number is given) from the hamlet of Roya, by the Chapelle Saint-Roch, over the Col du Blainon (3.97 km) to the Belvédère des Chamois viewpoint (1,810 m, 5.13 km), and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 10.25 km, 758 m and 5:15 h are measured by ORMA on the waymarked line, between 1,510 m and 2,015 m. Commune: Saint-Étienne-de-Tinée (Alpes-Maritimes). Protected areas: none on the line. Roads: no tertiary or bigger (0 m); 66 m of the Route de Roya (unclassified) at the start, 1% of the walk; the rest is path (4.94 km one way) and 107 m of track. OSM: no mountain_hiking (T2) on the line (5.06 km one way tagged hiking), so no caution line. High open ground at 1,500–2,000 m: patou line. The last 1.2 km (Col du Blainon – Belvédère des Chamois) is shared with gr18813517-7 from the other side. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The hamlet of Roya, by the Chapelle Saint-Roch (Saint-Étienne-de-Tinée)',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the hamlet of Roya, by the Chapelle Saint-Roch and the memorial plaque of the hamlet.',
      sequence: 'From the Chapelle Saint-Roch, follow the red-and-white waymarks of the GR along the Route de Roya for about 70 m, past the ND Assomption wayside shrine and the Gîte de Roya. At about 0.1 km the GR leaves the road on a mountain path: stay on this path, a long steady climb, for about 4.7 km. At about 4 km you cross the Col du Blainon, the high point of the walk at about 2,015 m. Beyond the col the path drops; at about 4.8 km it follows a track for about 100 m, then a path again for about 190 m to the Belvédère des Chamois viewpoint (1,810 m), about 5.1 km from Roya: turn round at the Belvédère des Chamois and walk back the same way, over the Col du Blainon again.',
      switches: 'Route de Roya past the ND Assomption shrine (0.1 km); mountain path up to the Col du Blainon at about 4 km; down on the path, a short track and path to the Belvédère des Chamois at about 5.1 km; back the same way over the col.'
    },
    routeNumbers: 'From Roya, follow the red-and-white waymarks of the GR from Saint-Étienne-de-Tinée to Nice up the mountain path over the Col du Blainon and down to the Belvédère des Chamois, then come back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice: out to the Belvédère des Chamois and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.3 km there and back, 758 m of climb, 5:15 h, between 1,510 m and 2,015 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice in OpenStreetMap (relation 18813517), walked out to the Belvédère des Chamois and back.',
    photo: null,
    photoWanted: 'the view from the Belvédère des Chamois, or the GR path at the Col du Blainon',
    shade: 12,
    heat: 'moderate',
    hazards: [
      FIRE['06'][0],
      PATOU[0]
    ],
    terrainType: 'Mountain path over a col',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 10% of it",
    terrainDesc: 'From the hamlet of Roya the GR climbs on a single long mountain path to the Col du Blainon at about 2,015 m, then drops a little to the Belvédère des Chamois viewpoint at 1,810 m. Almost all of it is path, with only a few metres of road at Roya and a short track near the viewpoint.',
    waterDesc: NO_WATER,
    dogNotes: 'This is a long climb at altitude with the col to cross twice: let your dog set the pace and stop for water on the way up.',
    tips: 'Start in the hamlet of Roya by the Chapelle Saint-Roch: 10.3 km with 758 m of climb, 5:15 h there and back as measured on the waymarked route. At 1,500–2,000 m the path is under snow in winter: go from late spring to autumn.',
    desc: 'A there-and-back from Roya on the GR from Saint-Étienne-de-Tinée to Nice, over the Col du Blainon to the Belvédère des Chamois: 10.3 km, 5:15 h there and back, as measured on the waymarked route.',
    sources: [
      GRSN_SRC
    ],
    links: [
      GRSN_LINK
    ],
    line: { guidefile: 'provence-17/gr18813517-6.gpx', km: 10.25, ascent: 758, time: '5:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di Roya sul GR da Saint-Étienne-de-Tinée a Nizza, su un lungo sentiero di montagna oltre il Col du Blainon fino al Belvédère des Chamois',
      desc: 'Un andata e ritorno da Roya sul GR da Saint-Étienne-de-Tinée a Nizza, oltre il Col du Blainon fino al Belvédère des Chamois: 10,3 km, 5:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di Roya, vicino alla Chapelle Saint-Roch: 10,3 km con 758 m di dislivello, 5:15 h andata e ritorno come misurato sul percorso segnato. Tra 1.500 e 2.000 m il sentiero d’inverno è coperto di neve: vai da tarda primavera all’autunno.',
      terrainType: 'Sentiero di montagna oltre un colle',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 10%",
      terrainDesc: 'Dalla frazione di Roya il GR sale con un unico lungo sentiero di montagna fino al Col du Blainon, a circa 2.015 m, poi scende un poco fino al punto panoramico del Belvédère des Chamois, a 1.810 m. Quasi tutto è sentiero, con pochi metri di strada a Roya e una breve pista vicino al belvedere.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'È una lunga salita in quota con il colle da passare due volte: lascia che il cane detti il ritmo e fermati a farlo bere durante la salita.',
      startLabel: 'La frazione di Roya, vicino alla Chapelle Saint-Roch (Saint-Étienne-de-Tinée)',
      start: 'Parti dalla frazione di Roya, vicino alla Chapelle Saint-Roch e alla targa commemorativa della frazione.',
      sequence: 'Dalla Chapelle Saint-Roch segui i segnavia bianco-rossi del GR lungo la Route de Roya per circa 70 m, oltre l’edicola votiva ND Assomption e il Gîte de Roya. A circa 0,1 km il GR lascia la strada e prende un sentiero di montagna: resta su questo sentiero, una lunga salita regolare, per circa 4,7 km. A circa 4 km passi il Col du Blainon, il punto più alto del percorso, a circa 2.015 m. Oltre il colle il sentiero scende; a circa 4,8 km segue una pista per circa 100 m, poi di nuovo un sentiero per circa 190 m fino al punto panoramico del Belvédère des Chamois (1.810 m), a circa 5,1 km da Roya: torna indietro dal Belvédère des Chamois per la stessa strada, ripassando il Col du Blainon.',
      switches: 'Route de Roya oltre l’edicola ND Assomption (0,1 km); sentiero di montagna fino al Col du Blainon a circa 4 km; discesa su sentiero, breve pista e sentiero fino al Belvédère des Chamois a circa 5,1 km; ritorno per la stessa strada oltre il colle.',
      hazards: [
        FIRE['06'][1],
        PATOU[1]
      ]
    }
  },

  // ── gr18813517-7 ─────────────────────────────────────────────
  {
    id: 'provence-col-du-blainon-saint-etienne-de-tinee',
    key: 'gr18813517-7',
    osmRelation: 18813517,
    name: 'Col du Blainon from Saint-Étienne-de-Tinée',
    slug: 'col-du-blainon-from-saint-etienne-de-tinee',
    itName: 'Col du Blainon da Saint-Étienne-de-Tinée',
    gloss: 'a there-and-back from a car park at about 1,600 m above Saint-Étienne-de-Tinée on the GR to Nice, up the Chemin du Puy, over the Riou d’Auron and on tracks and paths past the Belvédère des Chamois to the Col du Blainon',
    pageName: GRSN,
    page: GRSN_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GRSN_QUOTE,
    area: 'Chemin du Puy – Riou d’Auron – Belvédère des Chamois – Col du Blainon (Saint-Étienne-de-Tinée)',
    km1: 10.3,
    distance: 10.3,
    elevation: 605,
    hours: '4.5',
    comment: 'GR stage as a there-and-back: one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice (OSM relation 18813517, network nwn; no ref or name on the relation, so no GR number is given) from a car park at about 1,600 m in the commune of Saint-Étienne-de-Tinée (no named place within 500 m in the facts; the landmarks along the first kilometre are a resort centre with the École départementale de Neige et d’Altitude, hotels, cafés and the Riou d’Auron stream), past the Belvédère des Chamois (1,810 m, 3.99 km) to the Col du Blainon (5.15 km), and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 10.29 km, 605 m and 4:30 h are measured by ORMA on the waymarked line, between 1,600 m and 2,015 m. Commune: Saint-Étienne-de-Tinée (Alpes-Maritimes). Protected areas: none on the line. Roads: 74 m one way of tertiary or bigger (148 m both ways); residential lanes (107 m and the Chemin du Puy, 905 m) and 385 m of service road: 29% of the walk, under half; the rest is footway (195 m), track (877 m) and path (2.54 km) one way. OSM: no mountain_hiking (T2) on the line (4.92 km one way tagged hiking), so no caution line. High open ground at 1,600–2,000 m: patou line. The Belvédère des Chamois – Col du Blainon stretch (1.2 km) is shared with gr18813517-6 from Roya. No dog rule found for the communes; no board lead rule.',
    startLabel: 'A car park at about 1,600 m at the foot of the Chemin du Puy (Saint-Étienne-de-Tinée), where this stretch of the GR starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at about 1,600 m at the foot of the Chemin du Puy, in the commune of Saint-Étienne-de-Tinée.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR along a residential lane for about 100 m and then up the Chemin du Puy, a tarmac lane, for about 900 m, past the École départementale de Neige et d’Altitude. At about 1 km you pass hotels and cafés and the Victor de Cessole artwork; at about 1.1 km the GR takes a footway and crosses the Riou d’Auron at about 1.3 km. Follow a track for about 400 m, a service road for about 400 m and another track for about 350 m, past the Le Fabran restaurant at about 2.3 km. At about 2.5 km the GR becomes a path: climb on it for about 1.7 km to the Belvédère des Chamois viewpoint (1,810 m) at about 4 km. Carry on along a short track and then the path for about 860 m up to the Col du Blainon, about 5.15 km from the start: turn round at the Col du Blainon and walk back the same way.',
      switches: 'Residential lane and the Chemin du Puy (1 km); footway over the Riou d’Auron (1.3 km); tracks and a service road past Le Fabran (to 2.5 km); path to the Belvédère des Chamois at about 4 km; path to the Col du Blainon at about 5.15 km; back the same way.'
    },
    routeNumbers: 'From the car park at the foot of the Chemin du Puy, follow the red-and-white waymarks of the GR from Saint-Étienne-de-Tinée to Nice up the lane, then along tracks and the path past the Belvédère des Chamois to the Col du Blainon, and back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice: out to the Col du Blainon and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.3 km there and back, 605 m of climb, 4:30 h, between 1,600 m and 2,015 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice in OpenStreetMap (relation 18813517), walked out to the Col du Blainon and back.',
    photo: null,
    photoWanted: 'the GR path at the Col du Blainon, or the view from the Belvédère des Chamois',
    shade: 38,
    heat: 'moderate',
    hazards: [
      FIRE['06'][0],
      PATOU[0]
    ],
    terrainType: 'Lanes, tracks and mountain path',
    shadeDesc: "Partly shaded: about 40% of the way runs through woodland, the rest is open",
    terrainDesc: 'The first kilometre climbs the Chemin du Puy, a tarmac lane through a resort with hotels and cafés. After the Riou d’Auron the GR follows tracks and a service road, then a mountain path up to the Belvédère des Chamois viewpoint and on to the Col du Blainon at about 2,015 m.',
    waterDesc: NO_WATER,
    dogNotes: 'The first kilometre is on tarmac lanes between hotels and cafés, with a short stretch of bigger road: keep your dog on a lead until the tracks beyond the Riou d’Auron.',
    tips: 'Start at the car park at the foot of the Chemin du Puy: 10.3 km with 605 m of climb, 4:30 h there and back as measured on the waymarked route. At 1,600–2,000 m the path is under snow in winter: go from late spring to autumn.',
    desc: 'A there-and-back on the GR from Saint-Étienne-de-Tinée to Nice, up the Chemin du Puy and on tracks and paths past the Belvédère des Chamois to the Col du Blainon: 10.3 km, 4:30 h there and back, as measured on the waymarked route.',
    sources: [
      GRSN_SRC
    ],
    links: [
      GRSN_LINK
    ],
    line: { guidefile: 'provence-17/gr18813517-7.gpx', km: 10.29, ascent: 605, time: '4:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio a circa 1.600 m sopra Saint-Étienne-de-Tinée sul GR per Nizza, su per il Chemin du Puy, oltre il Riou d’Auron e su piste e sentieri passando dal Belvédère des Chamois fino al Col du Blainon',
      desc: 'Un andata e ritorno sul GR da Saint-Étienne-de-Tinée a Nizza, su per il Chemin du Puy e su piste e sentieri passando dal Belvédère des Chamois fino al Col du Blainon: 10,3 km, 4:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio ai piedi del Chemin du Puy: 10,3 km con 605 m di dislivello, 4:30 h andata e ritorno come misurato sul percorso segnato. Tra 1.600 e 2.000 m il sentiero d’inverno è coperto di neve: vai da tarda primavera all’autunno.',
      terrainType: 'Stradine, piste e sentiero di montagna',
      shadeDesc: "In parte all’ombra: circa il 40% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Il primo chilometro sale lungo il Chemin du Puy, una stradina asfaltata in una località turistica con alberghi e caffè. Dopo il Riou d’Auron il GR segue piste e una strada di servizio, poi un sentiero di montagna fino al punto panoramico del Belvédère des Chamois e oltre fino al Col du Blainon, a circa 2.015 m.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il primo chilometro è su stradine asfaltate tra alberghi e caffè, con un breve tratto di strada più grande: tieni il cane al guinzaglio fino alle piste oltre il Riou d’Auron.',
      startLabel: 'Un parcheggio a circa 1.600 m ai piedi del Chemin du Puy (Saint-Étienne-de-Tinée), dove inizia questo tratto del GR',
      start: 'Parti dal parcheggio a circa 1.600 m ai piedi del Chemin du Puy, nel comune di Saint-Étienne-de-Tinée.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR lungo una stradina residenziale per circa 100 m e poi su per il Chemin du Puy, una stradina asfaltata, per circa 900 m, oltre l’École départementale de Neige et d’Altitude. A circa 1 km passi alberghi e caffè e l’opera d’arte Victor de Cessole; a circa 1,1 km il GR prende un passaggio pedonale e attraversa il Riou d’Auron a circa 1,3 km. Segui una pista per circa 400 m, una strada di servizio per circa 400 m e un’altra pista per circa 350 m, oltre il ristorante Le Fabran a circa 2,3 km. A circa 2,5 km il GR diventa un sentiero: sali per circa 1,7 km fino al punto panoramico del Belvédère des Chamois (1.810 m), a circa 4 km. Prosegui su una breve pista e poi sul sentiero per circa 860 m fino al Col du Blainon, a circa 5,15 km dalla partenza: torna indietro dal Col du Blainon per la stessa strada.',
      switches: 'Stradina residenziale e Chemin du Puy (1 km); passaggio pedonale oltre il Riou d’Auron (1,3 km); piste e strada di servizio oltre Le Fabran (fino a 2,5 km); sentiero fino al Belvédère des Chamois a circa 4 km; sentiero fino al Col du Blainon a circa 5,15 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        PATOU[1]
      ]
    }
  },

  // ── gr18813517-11 ────────────────────────────────────────────
  {
    id: 'provence-chapelle-des-salettes-levens',
    key: 'gr18813517-11',
    osmRelation: 18813517,
    name: 'Chapelle des Salettes from Levens',
    slug: 'chapelle-des-salettes-from-levens',
    itName: 'Chapelle des Salettes da Levens',
    gloss: 'a there-and-back from a car park in the commune of Levens on the GR from Saint-Étienne-de-Tinée to Nice, on tracks and hill paths to the Chapelle des Salettes',
    pageName: GRSN,
    page: GRSN_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GRSN_QUOTE,
    area: 'Levens – Saint-Blaise – Tourrette-Levens – Chapelle des Salettes (Aspremont)',
    km1: 10.8,
    distance: 10.8,
    elevation: 458,
    hours: '4',
    comment: 'GR stage as a there-and-back: one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice (OSM relation 18813517, network nwn; no ref or name on the relation, so no GR number is given) from a car park on the GR in the commune of Levens (no named place within 500 m in the facts) out to the Chapelle des Salettes (5.38 km) and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 10.76 km, 458 m and 4:00 h are measured by ORMA on the waymarked line, between 520 m and 746 m. Communes: Levens, Saint-Blaise, Tourrette-Levens and Aspremont (Alpes-Maritimes). Protected areas: none on the line. Roads: no tertiary or bigger (0 m); 252 m of residential lane at the start and 98 m of the Route de la Cima (residential) at the end: 350 m one way, 8% of the walk; the rest is track (1.54 km) and path (3.3 km) with 71 m of steps one way. OSM: no mountain_hiking (T2) on the line (2.63 km one way tagged hiking), so no caution line. The facts name no landmark between start and chapel and no named way before the end, so the directions follow the ground types and the waymarks. No dog rule found for the communes; no board lead rule.',
    startLabel: 'A car park on the GR in the commune of Levens, where this stretch starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the GR in the commune of Levens, where the red-and-white waymarks leave along a residential lane.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR along a residential lane for about 250 m, then onto a track for about 1 km. At about 1.2 km the GR leaves the track on a path: stay on the path, which runs on through the hills for about 2.9 km, crossing into the communes of Saint-Blaise and Tourrette-Levens. At about 4.1 km it follows a track for about 560 m, then a path again for about 400 m and a short flight of steps. The last 100 m follow the Route de la Cima, a residential lane, to the Chapelle des Salettes, about 5.4 km from the start: turn round at the Chapelle des Salettes and walk back the same way.',
      switches: 'Residential lane (250 m); track (1 km); path for about 2.9 km; track from about 4.1 km (560 m); path and steps; Route de la Cima to the Chapelle des Salettes at about 5.4 km; back the same way.'
    },
    routeNumbers: 'From the car park in Levens, follow the red-and-white waymarks of the GR from Saint-Étienne-de-Tinée to Nice along the lane, then on tracks and paths all the way to the Chapelle des Salettes, and back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice: out to the Chapelle des Salettes and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 10.8 km there and back, 458 m of climb, 4:00 h, between 520 m and 746 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice in OpenStreetMap (relation 18813517), walked out to the Chapelle des Salettes and back.',
    photo: null,
    photoWanted: 'the GR path in the hills between Levens and Aspremont, or the Chapelle des Salettes',
    shade: 30,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT[0]
    ],
    terrainType: 'Tracks and hill paths',
    shadeDesc: "Partly shaded: about 30% of the way runs through woodland, the rest is open",
    terrainDesc: 'Between short lanes at each end, the GR follows a track and then a long hill path through the communes of Levens, Saint-Blaise and Tourrette-Levens, with another stretch of track and a few steps before the Chapelle des Salettes. The line stays between about 520 m and 750 m.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk starts and ends on residential lanes: keep your dog on a lead for the first 250 m and the last 100 m before the chapel.',
    tips: 'Start at the car park on the GR in Levens: 10.8 km with 458 m of climb, 4:00 h there and back as measured on the waymarked route. Spring and autumn are the best seasons at this height.',
    desc: 'A there-and-back from Levens on the GR from Saint-Étienne-de-Tinée to Nice, on tracks and hill paths to the Chapelle des Salettes: 10.8 km, 4:00 h there and back, as measured on the waymarked route.',
    sources: [
      GRSN_SRC
    ],
    links: [
      GRSN_LINK
    ],
    line: { guidefile: 'provence-17/gr18813517-11.gpx', km: 10.76, ascent: 458, time: '4:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio nel comune di Levens sul GR da Saint-Étienne-de-Tinée a Nizza, su piste e sentieri collinari fino alla Chapelle des Salettes',
      desc: 'Un andata e ritorno da Levens sul GR da Saint-Étienne-de-Tinée a Nizza, su piste e sentieri collinari fino alla Chapelle des Salettes: 10,8 km, 4:00 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR a Levens: 10,8 km con 458 m di dislivello, 4:00 h andata e ritorno come misurato sul percorso segnato. Primavera e autunno sono le stagioni migliori a questa quota.',
      terrainType: 'Piste e sentieri collinari',
      shadeDesc: "In parte all’ombra: circa il 30% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Tra brevi stradine alle due estremità, il GR segue una pista e poi un lungo sentiero collinare attraverso i comuni di Levens, Saint-Blaise e Tourrette-Levens, con un altro tratto di pista e qualche gradino prima della Chapelle des Salettes. Il percorso resta tra circa 520 e 750 m.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso inizia e finisce su stradine residenziali: tieni il cane al guinzaglio per i primi 250 m e per gli ultimi 100 m prima della cappella.',
      startLabel: 'Un parcheggio sul GR nel comune di Levens, dove inizia questo tratto',
      start: 'Parti dal parcheggio sul GR nel comune di Levens, dove i segnavia bianco-rossi partono lungo una stradina residenziale.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR lungo una stradina residenziale per circa 250 m, poi su una pista per circa 1 km. A circa 1,2 km il GR lascia la pista e prende un sentiero: resta sul sentiero, che prosegue tra le colline per circa 2,9 km, entrando nei comuni di Saint-Blaise e Tourrette-Levens. A circa 4,1 km segue una pista per circa 560 m, poi di nuovo un sentiero per circa 400 m e una breve scalinata. Gli ultimi 100 m seguono la Route de la Cima, una stradina residenziale, fino alla Chapelle des Salettes, a circa 5,4 km dalla partenza: torna indietro dalla Chapelle des Salettes per la stessa strada.',
      switches: 'Stradina residenziale (250 m); pista (1 km); sentiero per circa 2,9 km; pista da circa 4,1 km (560 m); sentiero e gradini; Route de la Cima fino alla Chapelle des Salettes a circa 5,4 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        HEAT[1]
      ]
    }
  },

  // ── gr18813517-14 ────────────────────────────────────────────
  {
    id: 'provence-chapelle-saint-antoine-du-desert-la-madone',
    key: 'gr18813517-14',
    osmRelation: 18813517,
    name: 'Chapelle Saint-Antoine du Désert from La Madone',
    slug: 'chapelle-saint-antoine-du-desert-from-la-madone',
    itName: 'Chapelle Saint-Antoine du Désert da La Madone',
    gloss: 'a there-and-back from the hamlet of La Madone in Utelle on the GR from Saint-Étienne-de-Tinée to Nice, through Le Cros d’Utelle and up the Chemin du Cros à Utelle to the Chapelle Saint-Antoine du Désert',
    pageName: GRSN,
    page: GRSN_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GRSN_QUOTE,
    area: 'La Madone – Le Cros d’Utelle – Chemin du Cros à Utelle – Chapelle Saint-Antoine du Désert (Utelle)',
    km1: 8.5,
    distance: 8.5,
    elevation: 649,
    hours: '4.5',
    comment: 'GR stage as a there-and-back: one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice (OSM relation 18813517, network nwn; no ref or name on the relation, so no GR number is given) from the hamlet of La Madone, through the hamlet of Le Cros d’Utelle (0.73 km), up the Chemin du Cros à Utelle to the Chapelle Saint-Antoine du Désert (4.26 km), and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 8.53 km, 649 m and 4:30 h are measured by ORMA on the waymarked line, between 233 m and 682 m. Commune: Utelle (Alpes-Maritimes). Protected areas: none on the line. Roads: 172 m of tertiary or bigger counting both ways (86 m each way), in the gaps between the path pieces before Le Cros d’Utelle; lanes 3% of the walk; the rest is path (4.0 km one way, 3.38 km of it the Chemin du Cros à Utelle) and 88 m of steps. OSM: no mountain_hiking (T2) on the line (3.53 km one way tagged hiking), so no caution line. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The hamlet of La Madone (Utelle), where this stretch of the GR starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the hamlet of La Madone, in the commune of Utelle.',
      sequence: 'From La Madone, follow the red-and-white waymarks of the GR on a path for about 250 m; the GR then runs beside a road for a short way (about 170 m in all before Le Cros d’Utelle) and back onto a path. At about 0.65 km a flight of steps climbs into the hamlet of Le Cros d’Utelle, past the Mairie annexe, the memorial plaque and the Église de la Sainte-Trinité. Beyond the church the GR takes a path and, at about 0.9 km, the Chemin du Cros à Utelle: follow this path, a steady climb, for about 3.4 km up to the Chapelle Saint-Antoine du Désert, about 4.3 km from the start: turn round at the Chapelle Saint-Antoine du Désert and walk back the same way.',
      switches: 'Path from La Madone with a short road stretch; steps up into Le Cros d’Utelle past the Église de la Sainte-Trinité (0.75 km); Chemin du Cros à Utelle path from about 0.9 km (3.4 km); Chapelle Saint-Antoine du Désert at about 4.3 km; back the same way.'
    },
    routeNumbers: 'From La Madone, follow the red-and-white waymarks of the GR from Saint-Étienne-de-Tinée to Nice up to Le Cros d’Utelle, then along the Chemin du Cros à Utelle path to the Chapelle Saint-Antoine du Désert, and back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice: out to the Chapelle Saint-Antoine du Désert and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 8.5 km there and back, 649 m of climb, 4:30 h, between 233 m and 682 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice in OpenStreetMap (relation 18813517), walked out to the Chapelle Saint-Antoine du Désert and back.',
    photo: null,
    photoWanted: 'the Chemin du Cros à Utelle path climbing above Le Cros d’Utelle, or the Chapelle Saint-Antoine du Désert',
    shade: 3,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT[0],
      'Near the start the GR runs beside a road for about 170 m before Le Cros d’Utelle: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Hill path with a steady climb',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'From the hamlet of La Madone the GR climbs by paths and steps into Le Cros d’Utelle. From there the Chemin du Cros à Utelle, an old path, climbs steadily for about 3.4 km to the Chapelle Saint-Antoine du Désert, some 450 m above the start.',
    waterDesc: NO_WATER,
    dogNotes: 'The climb is steady and the low start gets hot early: give your dog water on the way up and keep the lead on through Le Cros d’Utelle.',
    tips: 'Start in the hamlet of La Madone (Utelle): 8.5 km with 649 m of climb, 4:30 h there and back as measured on the waymarked route. Best outside the summer months.',
    desc: 'A there-and-back from La Madone on the GR from Saint-Étienne-de-Tinée to Nice, through Le Cros d’Utelle and up the Chemin du Cros à Utelle to the Chapelle Saint-Antoine du Désert: 8.5 km, 4:30 h there and back, as measured on the waymarked route.',
    sources: [
      GRSN_SRC
    ],
    links: [
      GRSN_LINK
    ],
    line: { guidefile: 'provence-17/gr18813517-14.gpx', km: 8.53, ascent: 649, time: '4:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di La Madone a Utelle sul GR da Saint-Étienne-de-Tinée a Nizza, attraverso Le Cros d’Utelle e su per il Chemin du Cros à Utelle fino alla Chapelle Saint-Antoine du Désert',
      desc: 'Un andata e ritorno da La Madone sul GR da Saint-Étienne-de-Tinée a Nizza, attraverso Le Cros d’Utelle e su per il Chemin du Cros à Utelle fino alla Chapelle Saint-Antoine du Désert: 8,5 km, 4:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dalla frazione di La Madone (Utelle): 8,5 km con 649 m di dislivello, 4:30 h andata e ritorno come misurato sul percorso segnato. Meglio fuori dai mesi estivi.',
      terrainType: 'Sentiero collinare con una salita costante',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Dalla frazione di La Madone il GR sale con sentieri e gradini fino a Le Cros d’Utelle. Da lì il Chemin du Cros à Utelle, un vecchio sentiero, sale costante per circa 3,4 km fino alla Chapelle Saint-Antoine du Désert, circa 450 m più in alto della partenza.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'La salita è costante e la partenza in basso si scalda presto: fai bere il cane durante la salita e tienilo al guinzaglio attraverso Le Cros d’Utelle.',
      startLabel: 'La frazione di La Madone (Utelle), dove inizia questo tratto del GR',
      start: 'Parti dalla frazione di La Madone, nel comune di Utelle.',
      sequence: 'Da La Madone segui i segnavia bianco-rossi del GR su un sentiero per circa 250 m; poi il GR corre per un breve tratto accanto a una strada (circa 170 m in tutto prima di Le Cros d’Utelle) e torna su un sentiero. A circa 0,65 km una scalinata sale nella frazione di Le Cros d’Utelle, oltre il municipio distaccato, la targa commemorativa e l’Église de la Sainte-Trinité. Dopo la chiesa il GR prende un sentiero e, a circa 0,9 km, il Chemin du Cros à Utelle: segui questo sentiero, una salita costante, per circa 3,4 km fino alla Chapelle Saint-Antoine du Désert, a circa 4,3 km dalla partenza: torna indietro dalla Chapelle Saint-Antoine du Désert per la stessa strada.',
      switches: 'Sentiero da La Madone con un breve tratto di strada; gradini fino a Le Cros d’Utelle oltre l’Église de la Sainte-Trinité (0,75 km); sentiero del Chemin du Cros à Utelle da circa 0,9 km (3,4 km); Chapelle Saint-Antoine du Désert a circa 4,3 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        HEAT[1],
        'Vicino alla partenza il GR corre accanto a una strada per circa 170 m prima di Le Cros d’Utelle: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },

  // ── gr18813517-15 ────────────────────────────────────────────
  {
    id: 'provence-chapelle-saint-claude-nice',
    key: 'gr18813517-15',
    osmRelation: 18813517,
    name: 'Chapelle Saint-Claude from Nice',
    slug: 'chapelle-saint-claude-from-nice',
    itName: 'Chapelle Saint-Claude da Nizza',
    gloss: 'a there-and-back from the Aire Saint-Michel above Nice on the GR from Saint-Étienne-de-Tinée to Nice, on hill paths past the Cabane des Graus to the Chapelle Saint-Claude in Aspremont',
    pageName: GRSN,
    page: GRSN_URL,
    loop: true,
    shape: 'out-and-back',
    quote: GRSN_QUOTE,
    area: 'Aire Saint-Michel – Cabane des Graus – Aspremont, Chapelle Saint-Claude (Nice, Falicon, Aspremont)',
    km1: 13.0,
    distance: 13.0,
    elevation: 545,
    hours: '4.75',
    comment: 'GR stage as a there-and-back: one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice (OSM relation 18813517, network nwn; no ref or name on the relation, so no GR number is given) from a car park by the Auberge de l’aire Saint-Michel in Nice (no named place within 500 m in the facts; the Auberge is 90 m along the line), past the Aire Saint-Michel and the Cabane des Graus to the Chapelle Saint-Claude in the village of Aspremont (6.51 km), and back the same way (owner rule: a single stage of a multi-day route is screened as a same-path out-and-back); no figures are published for this piece, so the 13.03 km, 545 m and 4:45 h are measured by ORMA on the waymarked line, between 315 m and 681 m. Communes: Nice, Falicon and Aspremont (Alpes-Maritimes). Protected areas: none on the line. Roads: 216 m of tertiary or bigger counting both ways (108 m each way), 97 m of it the Route de Nice (tertiary, tarmac) into Aspremont at the turn; the Chemin de Chateaurenard (unclassified, 564 m) at the start and 175 m of the Chemin de Campoun (unclassified): lanes 14% of the walk; the rest is path (5.4 km one way) and 128 m of track. OSM: no mountain_hiking (T2) on the line (4.31 km one way tagged hiking), so no caution line. Overlap: dup check gives 34% shared line with provence-mont-chauve-aspremont. No dog rule found for the communes; no board lead rule.',
    startLabel: 'The car park by the Auberge de l’aire Saint-Michel (Nice), where this stretch of the GR starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Auberge de l’aire Saint-Michel, in the hills of Nice.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR past the Auberge de l’aire Saint-Michel and along the Chemin de Chateaurenard, a quiet lane, for about 560 m to the Aire Saint-Michel information point at about 0.7 km. There the GR leaves the lane on a path: stay on it for about 3.4 km, passing the Cabane des Graus at about 2.2 km, and carry on along the path for about 1.8 km more. At about 5.8 km the GR follows the Chemin de Campoun, first a track and then a lane, for about 300 m, then the Chemin de la Vallière path for about 220 m. The last 100 m follow the Route de Nice into Aspremont, to the Chapelle Saint-Claude, about 6.5 km from the start: turn round at the Chapelle Saint-Claude and walk back the same way.',
      switches: 'Chemin de Chateaurenard lane to the Aire Saint-Michel (0.7 km); path past the Cabane des Graus (2.2 km) for about 5.2 km; Chemin de Campoun track and lane from about 5.8 km; Chemin de la Vallière path; Route de Nice to the Chapelle Saint-Claude at about 6.5 km; back the same way.'
    },
    routeNumbers: 'From the Auberge de l’aire Saint-Michel, follow the red-and-white waymarks of the GR from Saint-Étienne-de-Tinée to Nice along the lane, then the path past the Cabane des Graus to the Chapelle Saint-Claude in Aspremont, and back the same way.',
    shapeNote: 'A there-and-back on one stretch of the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice: out to the Chapelle Saint-Claude in Aspremont and back the same way; figures measured by ORMA on the waymarked line.',
    elevationText: 'Measured by ORMA on the waymarked route: 13.0 km there and back, 545 m of climb, 4:45 h, between 315 m and 681 m. No figures are published for this stretch; the stored line is the GR (red-and-white waymarks) from Saint-Étienne-de-Tinée to Nice in OpenStreetMap (relation 18813517), walked out to the Chapelle Saint-Claude and back.',
    photo: null,
    photoWanted: 'the GR path in the hills between the Aire Saint-Michel and Aspremont, or the village of Aspremont with the Chapelle Saint-Claude',
    shade: 12,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT[0],
      'The last 100 m into Aspremont follow the Route de Nice, a busier road, and there are about 120 m more of bigger road along the way: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Hill paths with lanes at each end',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 10% of it",
    terrainDesc: 'From the Aire Saint-Michel in the hills above Nice, the GR follows a long hill path past the Cabane des Graus through the communes of Nice and Falicon towards Aspremont. Short lanes and a track lead into the village of Aspremont, where the walk turns at the Chapelle Saint-Claude.',
    waterDesc: NO_WATER,
    dogNotes: 'The first 560 m are on the Chemin de Chateaurenard lane and the turn is on the Route de Nice in Aspremont: keep your dog on a lead on both.',
    tips: 'Start at the car park by the Auberge de l’aire Saint-Michel: 13.0 km with 545 m of climb, 4:45 h there and back as measured on the waymarked route. Best from autumn to spring.',
    desc: 'A there-and-back from the Aire Saint-Michel above Nice on the GR from Saint-Étienne-de-Tinée to Nice, on hill paths past the Cabane des Graus to the Chapelle Saint-Claude in Aspremont: 13.0 km, 4:45 h there and back, as measured on the waymarked route.',
    sources: [
      GRSN_SRC
    ],
    links: [
      GRSN_LINK
    ],
    line: { guidefile: 'provence-17/gr18813517-15.gpx', km: 13.03, ascent: 545, time: '4:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dall’Aire Saint-Michel sopra Nizza sul GR da Saint-Étienne-de-Tinée a Nizza, su sentieri collinari oltre la Cabane des Graus fino alla Chapelle Saint-Claude ad Aspremont',
      desc: 'Un andata e ritorno dall’Aire Saint-Michel sopra Nizza sul GR da Saint-Étienne-de-Tinée a Nizza, su sentieri collinari oltre la Cabane des Graus fino alla Chapelle Saint-Claude ad Aspremont: 13,0 km, 4:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino all’Auberge de l’aire Saint-Michel: 13,0 km con 545 m di dislivello, 4:45 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera.',
      terrainType: 'Sentieri collinari con stradine alle due estremità',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 10%",
      terrainDesc: 'Dall’Aire Saint-Michel, sulle colline sopra Nizza, il GR segue un lungo sentiero collinare oltre la Cabane des Graus attraverso i comuni di Nizza e Falicon verso Aspremont. Brevi stradine e una pista portano nel paese di Aspremont, dove il percorso torna indietro alla Chapelle Saint-Claude.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'I primi 560 m sono sulla stradina del Chemin de Chateaurenard e il punto di ritorno è sulla Route de Nice ad Aspremont: in entrambi i tratti tieni il cane al guinzaglio.',
      startLabel: 'Il parcheggio vicino all’Auberge de l’aire Saint-Michel (Nizza), dove inizia questo tratto del GR',
      start: 'Parti dal parcheggio vicino all’Auberge de l’aire Saint-Michel, sulle colline di Nizza.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR oltre l’Auberge de l’aire Saint-Michel e lungo il Chemin de Chateaurenard, una stradina tranquilla, per circa 560 m fino al punto informazioni dell’Aire Saint-Michel, a circa 0,7 km. Lì il GR lascia la stradina e prende un sentiero: restaci per circa 3,4 km, passando la Cabane des Graus a circa 2,2 km, e prosegui sul sentiero per altri 1,8 km circa. A circa 5,8 km il GR segue il Chemin de Campoun, prima pista e poi stradina, per circa 300 m, poi il sentiero del Chemin de la Vallière per circa 220 m. Gli ultimi 100 m seguono la Route de Nice dentro Aspremont, fino alla Chapelle Saint-Claude, a circa 6,5 km dalla partenza: torna indietro dalla Chapelle Saint-Claude per la stessa strada.',
      switches: 'Stradina del Chemin de Chateaurenard fino all’Aire Saint-Michel (0,7 km); sentiero oltre la Cabane des Graus (2,2 km) per circa 5,2 km; pista e stradina del Chemin de Campoun da circa 5,8 km; sentiero del Chemin de la Vallière; Route de Nice fino alla Chapelle Saint-Claude a circa 6,5 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        HEAT[1],
        'Gli ultimi 100 m dentro Aspremont seguono la Route de Nice, una strada più trafficata, e lungo il percorso ci sono circa 120 m in più di strada più grande: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  }
];

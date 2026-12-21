'use strict';
// Provence batch 16 (provence-16), part 1: Département des Alpes-Maritimes, Randoxygène guide walk (Pays Côtier), line joining the Département's numbered signposts in OSM (20 Dec 2026).

const FIRE = {
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
};

const NO_WATER = 'No water point is given by the Département on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Il Département non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const PC_PDF = 'https://randoxygene.departement06.fr/sites/randoxygene/files/media/downloads/guide-randonnees-pedestre-pays-cotier.pdf';

const RX_SRC = (guide, num, title) => `Département des Alpes-Maritimes, Randoxygène guide «Randonnées pédestres – ${guide}» (2025), walk n°${num} «${title}»: route, figures and signposts`;
const OSM_SRC = (first, last) => `OpenStreetMap: the Département’s numbered signposts (b.${first}–b.${last}) and the paths between them: the line`;
const RX_LINKS = (pageName, page, guide, pdf) => [
  { label: `Randoxygène: ${pageName}`, url: page },
  { label: `Randoxygène guide ${guide} (PDF)`, url: pdf },
];

const CAVILLORE_TITLE = 'Plateau de Cavillore';
const CAVILLORE_PAGE = PC_PDF + '#page=74';

module.exports = [
  // ───────────────────────── Plateau de Cavillore, Gourdon (lollipop)
  {
    id: 'provence-plateau-de-cavillore-gourdon',
    key: 'cc39',
    name: 'Plateau de Cavillore loop from Gourdon',
    slug: 'plateau-de-cavillore-loop-from-gourdon',
    itName: 'Anello del Plateau de Cavillore da Gourdon',
    gloss: 'a loop from Gourdon up the GR 51 past Colle Basse to the east col of Cavillore, across the limestone plateau past two sinkholes to the west col and down past the chapel of Saint-Vincent',
    pageName: CAVILLORE_TITLE,
    page: CAVILLORE_PAGE,
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Au départ de Gourdon, parking d\'entrée (740 m) · Distance : 6 km · Dénivelée : +300 m · Durée : 3 h · Randonneur : Débutant · Effort : Facile · Technicité : Facile · Période conseillée : Toute l’année',
    area: 'Parking d’entrée de Gourdon – Colle Basse – col est de Cavillore – col ouest de Cavillore – chapelle Saint-Vincent (Gourdon)',
    km1: 6,
    distance: 6,
    elevation: 300,
    hours: '3',
    comment: 'Département des Alpes-Maritimes, Randoxygène guide Pays Côtier (2025), walk n°39 «Plateau de Cavillore», p. 74: from the entrance car park of Gourdon a few metres up the Caussols road, right on the GR 51 (b.7) to a calvary (b.8), up the small route du Colombier through a residential quarter, a path (b.9) to Colle Basse, east above a truffle farm, stacked bends up to the east col of Cavillore (1,030 m, b.10), left (west, GR 51) on a level path past two sinkholes (avens) through limestone pavement and dolines to the old Gourdon–Cipières path (b.11), left to the west col of Cavillore, down a wide path in four bends to the RD 12 (b.12), across it and down past the chapel of Saint-Vincent to a level lane (b.13), left on it back to the RD 12 at b.8 and down the same short path to the car park. Guide figures used everywhere: 6 km, +300 m, 3 h, level Débutant, effort Facile, technicité Facile, all year. Line: the Département’s numbered signposts in OpenStreetMap joined on OSM paths in the guide’s order (7, 8, 9, 10, 11, 12, 13, 8; none missing), drawn 5.52 km as a lollipop (the car park–b.8 stem walked both ways); DEM 270 m up, between 752 m and 1,030 m. Commune: Gourdon (Alpes-Maritimes). Protected areas: none in the INPN check. Roads: 35 m of D-road (the RD 12 crossing), about 0.9 km of quiet lanes (683 m unclassified incl. the level lane after b.13, 243 m residential on the route du Colombier), 281 m track, the rest path (4.3 km). Not a village visit: the walk is on the plateau; the castle and history notes are background. No cables, ladders or delicate passages; no flocks or pastoral zone named, so no patou line. High point 1,030 m, so no heat line. Dogs: the Département has no general lead rule; no municipal order found.',
    startLabel: 'The entrance car park of Gourdon, below the castle (740 m), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the free entrance car park of Gourdon, below the castle (740 m).',
      sequence: 'From the entrance car park, walk a few metres up the road to Caussols and turn right on the GR 51 (signpost 7) to reach a calvary (signpost 8). Climb the small route du Colombier through a residential quarter. A good path (signpost 9) then leads to Colle Basse and crosses east above a large truffle farm. A stack of bends climbs to the east col of Cavillore (1,030 m, signpost 10), the end of the climb. Turn left (west, still the GR 51) on a small level path that passes close to two sinkholes and runs on through limestone pavement and dolines to the old path from Gourdon to Cipières (signpost 11). Go left to the west col of Cavillore and follow a wide path down in four big bends to the RD 12 (signpost 12). Cross the road and carry on below it on the path past the chapel of Saint-Vincent to a small level lane (signpost 13). Follow it left back to the RD 12 at the calvary (signpost 8), just above Gourdon, and go back down to the car park on the short path you came up.',
      switches: 'Car park; up the Caussols road, right on the GR 51 (7); calvary (8); route du Colombier up through the houses; path (9) to Colle Basse; east above the truffle farm; bends up to the east col of Cavillore (1,030 m, 10); left (west, GR 51) past two sinkholes across the plateau to the old Cipières path (11); left to the west col; four bends down to the RD 12 (12); across, past the chapel of Saint-Vincent to the level lane (13); left to the calvary (8); same path down to the car park.'
    },
    routeNumbers: 'From the Gourdon entrance car park, follow the GR 51 up by signposts 7, 8 and 9 to Colle Basse and the east col of Cavillore at 10, then west along the GR 51 across the plateau to 11, down to the RD 12 at 12, past Saint-Vincent to 13 and back to 8 above the village, as the guide describes it.',
    shapeNote: 'A loop from Gourdon up to the east col of Cavillore, across the plateau and down past the chapel of Saint-Vincent, with the short first stretch from the car park walked both ways, as the guide publishes it (6 km, 300 m, 3 h).',
    elevationText: 'Official 6 km, 300 m of climb, 3 h, effort Facile, path Facile (Département des Alpes-Maritimes, Randoxygène guide Pays Côtier, walk n°39). The stored line joins the Département’s numbered signposts in OpenStreetMap on the paths between them.',
    photo: null,
    photoWanted: 'the path across the limestone plateau of Cavillore with the coast far below',
    shade: 0,
    heat: 'moderate',
    hazards: [
      FIRE['06'][0],
      'The path on the plateau passes close to two sinkholes (avens) with narrow openings: keep your dog close and on the path there',
      'The loop crosses the RD 12 twice above Gourdon: put your dog on a lead at the crossings'
    ],
    terrainType: 'Limestone plateau paths and a short lane',
    shadeDesc: 'The limestone plateau is open, with little shade; the guide names no woods on the walk.',
    terrainDesc: 'A climb from the perched village of Gourdon to the plateau of Cavillore, a karst upland of limestone pavement, dolines and sinkholes that cavers explore. The guide calls the view over the Côte, 1,000 m below, magnificent when the fog stays away; paragliders know the plateau well, and old traces such as a Roman road and hill forts dot it.',
    waterDesc: NO_WATER,
    dogNotes: 'A short, easy climb that suits most dogs; keep your dog close by the sinkholes and on a lead in the residential quarter and at the RD 12.',
    tips: 'Start at the free entrance car park below the castle in Gourdon (740 m), reached on the RD 3 from Cagnes-sur-Mer, Vence or Grasse via Pré-du-Lac: 6 km, 300 m of climb, 3 h as the Département lists. The Département lists it for all year. On a foggy day the view over the coast can disappear.',
    desc: 'A loop from Gourdon up to the east col of Cavillore and across the limestone plateau past two sinkholes, back down past the chapel of Saint-Vincent: 6 km, 3 h as the Département des Alpes-Maritimes lists.',
    sources: [
      RX_SRC('Pays Côtier', 39, CAVILLORE_TITLE),
      OSM_SRC(7, 13),
    ],
    links: RX_LINKS(CAVILLORE_TITLE, CAVILLORE_PAGE, 'Pays Côtier', PC_PDF),
    line: { guidefile: 'provence-16/cc39.gpx', km: 5.52, ascent: 300, time: '3:00' },
    it: {
      gloss: 'un anello da Gourdon su per il GR 51 oltre Colle Basse fino al col est di Cavillore, attraverso l’altopiano calcareo vicino a due inghiottitoi fino al col ovest e giù oltre la cappella di Saint-Vincent',
      desc: 'Un anello da Gourdon su fino al col est di Cavillore e attraverso l’altopiano calcareo vicino a due inghiottitoi, ritorno in discesa oltre la cappella di Saint-Vincent: 6 km, 3 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dal parcheggio gratuito all’ingresso di Gourdon, sotto il castello (740 m), raggiungibile dalla RD 3 da Cagnes-sur-Mer, Vence o Grasse passando per Pré-du-Lac: 6 km, 300 m di dislivello, 3 h come indica il Département. Il Département lo indica per tutto l’anno. Nelle giornate di nebbia la vista sulla costa può sparire.',
      terrainType: 'Sentieri su altopiano calcareo e una breve stradina',
      shadeDesc: 'L’altopiano calcareo è aperto e poco ombreggiato; la guida non indica boschi lungo il percorso.',
      terrainDesc: 'Una salita dal villaggio arroccato di Gourdon all’altopiano di Cavillore, un altopiano carsico di campi solcati, doline e inghiottitoi esplorati dagli speleologi. La guida definisce magnifica la vista sulla Costa, 1.000 m più in basso, quando la nebbia non ci si mette; i parapendisti conoscono bene l’altopiano, segnato da antiche tracce come una strada romana e castellari.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una salita breve e facile adatta a quasi tutti i cani; tieni il cane vicino accanto agli inghiottitoi e al guinzaglio nel quartiere residenziale e sulla RD 12.',
      startLabel: 'Il parcheggio all’ingresso di Gourdon, sotto il castello (740 m), la partenza ufficiale',
      start: 'Parti dal parcheggio gratuito all’ingresso di Gourdon, sotto il castello (740 m).',
      sequence: 'Dal parcheggio d’ingresso sali per pochi metri sulla strada per Caussols e gira a destra sul GR 51 (palina 7) fino a un calvario (palina 8). Sali per la stradina del Colombier attraverso un quartiere residenziale. Un bel sentiero (palina 9) porta poi a Colle Basse e traversa verso est sopra una grande tartufaia. Una serie di tornanti sale fino al col est di Cavillore (1.030 m, palina 10), dove finisce la salita. Gira a sinistra (verso ovest, sempre GR 51) su un piccolo sentiero pianeggiante che passa vicino a due inghiottitoi e prosegue tra campi solcati e doline fino al vecchio sentiero da Gourdon a Cipières (palina 11). Vai a sinistra fino al col ovest di Cavillore e segui un ampio sentiero che scende con quattro grandi tornanti fino alla RD 12 (palina 12). Attraversa la strada e prosegui più in basso sul sentiero che passa davanti alla cappella di Saint-Vincent fino a una stradina pianeggiante (palina 13). Seguila a sinistra fino alla RD 12 al calvario (palina 8), appena sopra Gourdon, e torna al parcheggio sul breve sentiero dell’andata.',
      switches: 'Parcheggio; su per la strada di Caussols, a destra sul GR 51 (7); calvario (8); stradina del Colombier su tra le case; sentiero (9) fino a Colle Basse; a est sopra la tartufaia; tornanti fino al col est di Cavillore (1.030 m, 10); a sinistra (ovest, GR 51) vicino a due inghiottitoi attraverso l’altopiano fino al vecchio sentiero per Cipières (11); a sinistra fino al col ovest; quattro tornanti giù fino alla RD 12 (12); attraversa, oltre la cappella di Saint-Vincent fino alla stradina (13); a sinistra fino al calvario (8); stesso sentiero giù fino al parcheggio.',
      hazards: [
        FIRE['06'][1],
        'Sull’altopiano il sentiero passa vicino a due inghiottitoi (avens) dall’imbocco stretto: lì tieni il cane vicino e sul sentiero',
        'L’anello attraversa due volte la RD 12 sopra Gourdon: metti il cane al guinzaglio agli attraversamenti'
      ]
    }
  },
];

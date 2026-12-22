'use strict';
// Provence batch 16 (provence-16), part 0: Département des Alpes-Maritimes, Randoxygène guide walks (Haut Pays, Moyen Pays), lines joining the Département's numbered signposts in OSM (20 Dec 2026).

const FIRE = {
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
};

const NO_WATER = 'No water point is given by the Département on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Il Département non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const HP_PDF = 'https://randoxygene.departement06.fr/sites/randoxygene/files/media/downloads/guide-randonnees-pedestre-haut-pays.pdf';
const MP_PDF = 'https://randoxygene.departement06.fr/sites/randoxygene/files/media/downloads/guide-randonnees-pedestre-moyen-pays.pdf';

const RX_SRC = (guide, num, title) => `Département des Alpes-Maritimes, Randoxygène guide «Randonnées pédestres – ${guide}» (2025), walk n°${num} «${title}»: route, figures and signposts`;
const OSM_SRC = (first, last) => `OpenStreetMap: the Département’s numbered signposts (b.${first}–b.${last}) and the paths between them: the line`;
const RX_LINKS = (pageName, page, guide, pdf) => [
  { label: `Randoxygène: ${pageName}`, url: page },
  { label: `Randoxygène guide ${guide} (PDF)`, url: pdf },
];

const PELENS_TITLE = 'Boucle de Pelens';
const PELENS_PAGE = HP_PDF + '#page=32';
const SELASSE_TITLE = 'Circuit de Sélasse';
const SELASSE_PAGE = HP_PDF + '#page=60';
const BRAUS_TITLE = 'Circuit du Grand Braus';
const BRAUS_PAGE = MP_PDF + '#page=90';

module.exports = [
  // ───────────────────────── Boucle de Pelens, Saint-Martin-d'Entraunes (loop)
  {
    id: 'provence-boucle-de-pelens-saint-martin-dentraunes',
    key: 'ch05',
    name: 'Saint-Barnabé chapel loop from Saint-Martin-d’Entraunes',
    slug: 'saint-barnabe-chapel-loop-from-saint-martin-dentraunes',
    itName: 'Anello della cappella Saint-Barnabé da Saint-Martin-d’Entraunes',
    gloss: 'a loop from the church of Saint-Martin-d’Entraunes up through the hamlet of Le Villard and the Bramus forest to Val Pelens and the chapel of Saint-Barnabé, back down past the chapel of Saint-Jean',
    pageName: PELENS_TITLE,
    page: PELENS_PAGE,
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Au départ de St-Martin-d\'Entraunes (1 050 m) · Distance : 9 km · Dénivelée : +680 m · Durée : 4 h · Randonneur : Initié · Effort : Moyen · Technicité : Moyen · Période conseillée : Avril à Octobre',
    area: 'Église Saint-Martin – Le Villard – Val Pelens – chapelle Saint-Barnabé – chapelle Saint-Jean (Saint-Martin-d’Entraunes)',
    km1: 9,
    distance: 9,
    elevation: 680,
    hours: '4',
    comment: 'Département des Alpes-Maritimes, Randoxygène guide Haut Pays (2025), walk n°5 «Boucle de Pelens», p. 32: a loop from the church of Saint-Martin-d’Entraunes (b.230) by Le Villard (b.231, 232), the Bramus forest (b.239, 238), the auberge des Aiguilles at Val Pelens, the chapel of Saint-Barnabé (1,630 m, b.237), a panoramic crest down to the RD 78 (b.236), the chapel of Saint-Jean (b.235) and a shady path back to the village (b.234, 233, 229, 228, 227). Guide figures used everywhere: 9 km, +680 m, 4 h, level Initié, effort Moyen, technicité Moyen, April to October. Line: the Département’s numbered signposts in OpenStreetMap joined on OSM paths in the guide’s order (signposts found 230, 231, 239, 237, 236, 235, 234; none missing), drawn 8.63 km; DEM 634 m up, high point 1,641 m (the chapel). Commune: Saint-Martin-d’Entraunes (Alpes-Maritimes). Protected areas: none. Roads: 129 m of D-road (the RD 78 crossings), about 1.0 km of quiet lanes (750 m unclassified, 256 m village street, 18 m service), 391 m track, the rest path (7.1 km). No cables, ladders or delicate passages named; the path crosses the rock bands of Bramus. No flocks or pastoral zone named, so no patou line. Dogs: the Département has no general lead rule; no municipal order found.',
    startLabel: 'The church of Saint-Martin in Saint-Martin-d’Entraunes (1,050 m), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the church of Saint-Martin (signpost 230) in Saint-Martin-d’Entraunes, a Romanesque church with a richly decorated interior.',
      sequence: 'From the church (signpost 230), climb partly on the lane and partly on the path through the fields to the hamlet of Le Villard (signposts 231 and 232). Take the path that carries on north from the hamlet: it soon crosses the rock bands of Bramus and then makes a long rising traverse through the Bramus forest (signposts 239 and 238) to the auberge des Aiguilles at Val Pelens. From the inn, follow a small road and then a track through thin larch wood, by signpost 237, to the chapel of Saint-Barnabé at 1,630 m, below the Aiguilles de Pelens. Head back down along a panoramic crest (signpost 236) to the RD 78 and reach the chapel of Saint-Jean (signpost 235) quickly, cutting two bends of the road. A good shady path then drops towards Saint-Martin-d’Entraunes, crossing the road several times (signposts 234, 233, 229, 228 and 227). A short climb at the end brings you back to the village.',
      switches: 'Church (230); lane and path to Le Villard (231, 232); north over the Bramus rock bands and through the forest (239, 238) to the auberge des Aiguilles; road and track by 237 to the chapel of Saint-Barnabé (1,630 m); crest (236) down to the RD 78 and the chapel of Saint-Jean (235); shady path down across the road (234, 233, 229, 228, 227); short climb back to the village.'
    },
    routeNumbers: 'From the church of Saint-Martin, follow the Département’s numbered signposts up past 230, 231 and 232 to Le Villard, then through the Bramus forest by 239 and 238 to Val Pelens, up by 237 to Saint-Barnabé and back down by 236, 235, 234, 233, 229, 228 and 227 to the village, as the guide describes it.',
    shapeNote: 'A loop on a short stem walked both ways, from the village up through the Bramus forest to the chapel of Saint-Barnabé and back down past the chapel of Saint-Jean, as the guide publishes it (9 km, 680 m, 4 h).',
    elevationText: 'Official 9 km, 680 m of climb, 4 h, effort Moyen, path Moyen (Département des Alpes-Maritimes, Randoxygène guide Haut Pays, walk n°5). The stored line joins the Département’s numbered signposts in OpenStreetMap on the paths between them.',
    photo: null,
    photoWanted: 'the chapel of Saint-Barnabé in the thin larch wood with the Aiguilles de Pelens above',
    shade: 0,
    heat: 'moderate',
    hazards: [
      FIRE['06'][0],
      'The path crosses the rock bands of Bramus above Le Villard: keep your dog close on that stretch',
      'On the way down the path crosses the RD 78 several times: put your dog on a lead at each crossing'
    ],
    terrainType: 'Mountain paths, forest and a short track',
    shadeDesc: 'The way down from the chapel of Saint-Jean is on a good shady path; the larch wood near Saint-Barnabé is thin and the crest is open.',
    terrainDesc: 'A climb from the village through farmland and the hamlet of Le Villard, then a long traverse through the Bramus forest to Val Pelens, below the Aiguilles de Pelens. The old postman’s route links hamlets and chapels above Saint-Martin-d’Entraunes; in the warm months the guide names lavender, chamomile and orchids along the way.',
    waterDesc: NO_WATER,
    dogNotes: 'A steady mountain climb for fit dogs; keep your dog on a lead in the village and at each road crossing on the way down.',
    tips: 'Start at the church in Saint-Martin-d’Entraunes (1,050 m): 9 km, 680 m of climb, 4 h as the Département lists. The Département advises April to October. The auberge des Aiguilles at Val Pelens is on the way.',
    desc: 'A loop from Saint-Martin-d’Entraunes through the Bramus forest to the chapel of Saint-Barnabé below the Aiguilles de Pelens, back down past the chapel of Saint-Jean: 9 km, 4 h as the Département des Alpes-Maritimes lists.',
    sources: [
      RX_SRC('Haut Pays', 5, PELENS_TITLE),
      OSM_SRC(230, 227),
    ],
    links: RX_LINKS(PELENS_TITLE, PELENS_PAGE, 'Haut Pays', HP_PDF),
    line: { guidefile: 'provence-16/ch05.gpx', km: 8.63, ascent: 680, time: '4:00' },
    it: {
      gloss: 'un anello dalla chiesa di Saint-Martin-d’Entraunes su per la frazione di Le Villard e la foresta di Bramus fino a Val Pelens e alla cappella di Saint-Barnabé, ritorno in discesa oltre la cappella di Saint-Jean',
      desc: 'Un anello da Saint-Martin-d’Entraunes attraverso la foresta di Bramus fino alla cappella di Saint-Barnabé sotto le Aiguilles de Pelens, ritorno in discesa oltre la cappella di Saint-Jean: 9 km, 4 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dalla chiesa di Saint-Martin-d’Entraunes (1.050 m): 9 km, 680 m di dislivello, 4 h come indica il Département. Il Département consiglia da aprile a ottobre. Lungo il percorso trovi l’auberge des Aiguilles a Val Pelens.',
      terrainType: 'Sentieri di montagna, bosco e un breve tratto di pista',
      shadeDesc: 'La discesa dalla cappella di Saint-Jean segue un buon sentiero ombreggiato; il lariceto vicino a Saint-Barnabé è rado e la cresta è aperta.',
      terrainDesc: 'Una salita dal villaggio tra i campi e la frazione di Le Villard, poi un lungo traverso nella foresta di Bramus fino a Val Pelens, sotto le Aiguilles de Pelens. È il vecchio percorso del postino, che collega frazioni e cappelle sopra Saint-Martin-d’Entraunes; nella bella stagione la guida segnala lavanda, camomilla e orchidee lungo il cammino.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una salita di montagna costante per cani allenati; tieni il cane al guinzaglio nel villaggio e a ogni attraversamento della strada in discesa.',
      startLabel: 'La chiesa di Saint-Martin a Saint-Martin-d’Entraunes (1.050 m), la partenza ufficiale',
      start: 'Parti dalla chiesa di Saint-Martin (palina 230) a Saint-Martin-d’Entraunes, una chiesa romanica con un interno riccamente decorato.',
      sequence: 'Dalla chiesa (palina 230) sali un po’ sulla stradina e un po’ sul sentiero tra i campi fino alla frazione di Le Villard (paline 231 e 232). Prendi il sentiero che prosegue verso nord dalla frazione: presto supera le bancate rocciose di Bramus e poi sale con un lungo traverso nella foresta di Bramus (paline 239 e 238) fino all’auberge des Aiguilles a Val Pelens. Dalla locanda segui una stradina e poi una pista in un lariceto rado, passando dalla palina 237, fino alla cappella di Saint-Barnabé a 1.630 m, sotto le Aiguilles de Pelens. Torna giù lungo una cresta panoramica (palina 236) fino alla RD 78 e raggiungi in fretta la cappella di Saint-Jean (palina 235), tagliando due tornanti della strada. Un buon sentiero ombreggiato scende poi verso Saint-Martin-d’Entraunes, attraversando più volte la strada (paline 234, 233, 229, 228 e 227). Una breve risalita finale ti riporta al villaggio.',
      switches: 'Chiesa (230); stradina e sentiero fino a Le Villard (231, 232); a nord oltre le bancate di Bramus e nel bosco (239, 238) fino all’auberge des Aiguilles; stradina e pista dalla 237 alla cappella di Saint-Barnabé (1.630 m); cresta (236) giù fino alla RD 78 e alla cappella di Saint-Jean (235); sentiero ombreggiato in discesa attraverso la strada (234, 233, 229, 228, 227); breve risalita al villaggio.',
      hazards: [
        FIRE['06'][1],
        'Il sentiero supera le bancate rocciose di Bramus sopra Le Villard: tieni il cane vicino in quel tratto',
        'In discesa il sentiero attraversa più volte la RD 78: metti il cane al guinzaglio a ogni attraversamento'
      ]
    }
  },

  // ───────────────────────── Circuit de Sélasse, Saint-Étienne-de-Tinée (loop)
  {
    id: 'provence-circuit-de-selasse-saint-etienne-de-tinee',
    key: 'ch27',
    name: 'Croix de Sélasse and Fournels loop from Saint-Étienne-de-Tinée',
    slug: 'croix-de-selasse-and-fournels-loop-from-saint-etienne-de-tinee',
    itName: 'Anello della Croix de Sélasse e di Fournels da Saint-Étienne-de-Tinée',
    gloss: 'a loop from the pont Saint-Antoine in Saint-Étienne-de-Tinée up through hazel and larch to the Croix de Sélasse, across the Ténibre to the barns of Fournels and back down through the old fields of Chaussavillans',
    pageName: SELASSE_TITLE,
    page: SELASSE_PAGE,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Au départ de St-Etienne-de-Tinée, pont Saint-Antoine (1 140 m) · Distance : 7 km · Dénivelée : +700 m · Durée : 4 h 30 · Randonneur : Initié · Effort : Moyen · Technicité : Moyen · Période conseillée : Mai à Octobre',
    area: 'Pont Saint-Antoine – plateau de Duminière – croix de Sélasse – vallon de Ténibre – Fournels (Saint-Étienne-de-Tinée)',
    km1: 7,
    distance: 7,
    elevation: 700,
    hours: '4.5',
    comment: 'Département des Alpes-Maritimes, Randoxygène guide Haut Pays (2025), walk n°27 «Circuit de Sélasse», p. 60: a loop from the pont Saint-Antoine over the Tinée at the upper end of Saint-Étienne-de-Tinée (b.100), up a paved path through the Dailoutre fields and hazel woods to the Duminière plateau and the Sélasse larch wood, to the Croix de Sélasse (1,710 m, b.101), left across the steep ubac of Sélasse and an irrigation channel, over the Ténibre on a footbridge, up to the highest barn of Fournels (1,742 m, b.109), then down through the old fields of Chaussavillans beside the Ténibre to the communal lavoir (b.108). Guide figures used everywhere: 7 km, +700 m, 4 h 30, level Initié, effort Moyen, technicité Moyen, May to October. Line: the Département’s numbered signposts in OpenStreetMap joined on OSM paths in the guide’s order (100, 101, 109, 108; none missing), drawn 6.54 km; DEM 664 m up, high point 1,745 m. Commune: Saint-Étienne-de-Tinée (Alpes-Maritimes). Protected areas: none. Roads: 127 m of D-road (the start at the bridge), 61 m unclassified, 14 m service, the rest path (6.3 km). The guide names a steep slope crossing and a footbridge; no cables, ladders or delicate passages. No flocks or pastoral zone named, so no patou line. Dogs: the Département has no general lead rule; no municipal order found.',
    startLabel: 'The pont Saint-Antoine at the upper end of Saint-Étienne-de-Tinée (1,140 m), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the pont Saint-Antoine (signpost 100), the bridge over the Tinée at the upper end of Saint-Étienne-de-Tinée.',
      sequence: 'From the pont Saint-Antoine (signpost 100), take the paved path that climbs through the Dailoutre fields. A series of bends under thick hazel cover leads to the Duminière plateau, with its wide abandoned terraces and empty barns. Soon after, enter the Sélasse larch wood and climb to the Croix de Sélasse (1,710 m, signpost 101). Turn left there to cross the steep north-facing slope of Sélasse and step over an irrigation channel. Drop gently into the Ténibre valley, cross it on a footbridge and climb the other side to the Fournels quarter and its highest barn (1,742 m, signpost 109). Start the descent towards Saint-Étienne on a panoramic path that winds down through the old fields of Chaussavillans between low stone walls. Near the village the path runs beside the Ténibre torrent to a communal washhouse (signpost 108), at the edge of the village by the start.',
      switches: 'Pont Saint-Antoine (100); paved path up through Dailoutre; hazel bends to the Duminière plateau; larch wood up to the Croix de Sélasse (1,710 m, 101); left across the steep ubac and an irrigation channel; footbridge over the Ténibre; up to the Fournels barn (1,742 m, 109); bends down through Chaussavillans; along the Ténibre to the washhouse (108) and the village.'
    },
    routeNumbers: 'From the pont Saint-Antoine, follow the Département’s numbered signposts up from 100 to the Croix de Sélasse at 101, then left across the Ténibre to 109 at Fournels and back down to 108 by the washhouse, as the guide describes it.',
    shapeNote: 'A loop from the village up to the Croix de Sélasse, across the Ténibre to Fournels and back down through the old fields, as the guide publishes it (7 km, 700 m, 4 h 30).',
    elevationText: 'Official 7 km, 700 m of climb, 4 h 30, effort Moyen, path Moyen (Département des Alpes-Maritimes, Randoxygène guide Haut Pays, walk n°27). The stored line joins the Département’s numbered signposts in OpenStreetMap on the paths between them.',
    photo: null,
    photoWanted: 'the barn of Fournels on its slope with the Tinée valley and Saint-Étienne-de-Tinée below',
    shade: 0,
    heat: 'moderate',
    hazards: [
      FIRE['06'][0],
      'After the Croix de Sélasse the path crosses a steep north-facing slope: keep your dog close there',
      'The path crosses the Ténibre on a footbridge and runs beside the fast torrent near the village: keep your dog out of the water'
    ],
    terrainType: 'Steep mountain paths through old farmland and larch',
    shadeDesc: 'The guide says the path is well shaded: hazel hedges, poplars and thin larch wood take turns to cover it.',
    terrainDesc: 'A morning walk on the sunny slope above Saint-Étienne-de-Tinée, through old farming quarters where nature is taking back the terraces, with a few still kept. From the Croix de Sélasse and the lone barn of Fournels the view runs over the Tinée, the cirque of Demandols and the Lieuson-Bercha ski area.',
    waterDesc: 'The path steps over an irrigation channel and crosses the Ténibre on a footbridge, and ends by a communal washhouse; the guide names no drinking water. Bring water and a bowl for your dog.',
    dogNotes: 'A steep climb for fit dogs; keep your dog close on the north-facing slope after the cross and by the Ténibre torrent.',
    tips: 'Start at the pont Saint-Antoine at the upper end of Saint-Étienne-de-Tinée (1,140 m): 7 km, 700 m of climb, 4 h 30 as the Département lists. The Département advises May to October. The Croix de Sélasse and the Fournels barn are good places to stop.',
    desc: 'A loop from Saint-Étienne-de-Tinée up through hazel and larch to the Croix de Sélasse, over the Ténibre to the barns of Fournels and down through the old fields of Chaussavillans: 7 km, 4 h 30 as the Département des Alpes-Maritimes lists.',
    sources: [
      RX_SRC('Haut Pays', 27, SELASSE_TITLE),
      OSM_SRC(100, 108),
    ],
    links: RX_LINKS(SELASSE_TITLE, SELASSE_PAGE, 'Haut Pays', HP_PDF),
    line: { guidefile: 'provence-16/ch27.gpx', km: 6.54, ascent: 700, time: '4:30' },
    it: {
      gloss: 'un anello dal pont Saint-Antoine a Saint-Étienne-de-Tinée su tra noccioli e larici fino alla Croix de Sélasse, oltre il Ténibre fino ai fienili di Fournels e ritorno in discesa tra i vecchi campi di Chaussavillans',
      desc: 'Un anello da Saint-Étienne-de-Tinée su tra noccioli e larici fino alla Croix de Sélasse, oltre il Ténibre fino ai fienili di Fournels e giù tra i vecchi campi di Chaussavillans: 7 km, 4 h 30 come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dal pont Saint-Antoine all’uscita alta di Saint-Étienne-de-Tinée (1.140 m): 7 km, 700 m di dislivello, 4 h 30 come indica il Département. Il Département consiglia da maggio a ottobre. La Croix de Sélasse e il fienile di Fournels sono buoni posti per una sosta.',
      terrainType: 'Ripidi sentieri di montagna tra vecchi campi e larici',
      shadeDesc: 'La guida dice che il sentiero è ben ombreggiato: siepi di noccioli, pioppi e un lariceto rado si danno il cambio a coprirlo.',
      terrainDesc: 'Un giro da mattinata sul versante soleggiato sopra Saint-Étienne-de-Tinée, tra vecchi quartieri agricoli dove la natura si sta riprendendo i terrazzamenti, con qualche campo ancora curato. Dalla Croix de Sélasse e dal fienile isolato di Fournels la vista spazia sulla Tinée, sul circo di Demandols e sul comprensorio sciistico di Lieuson-Bercha.',
      waterDesc: 'Il sentiero scavalca un canale d’irrigazione, attraversa il Ténibre su una passerella e finisce vicino a un lavatoio comunale; la guida non indica acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Una salita ripida per cani allenati; tieni il cane vicino sul versante nord dopo la croce e lungo il torrente Ténibre.',
      startLabel: 'Il pont Saint-Antoine all’uscita alta di Saint-Étienne-de-Tinée (1.140 m), la partenza ufficiale',
      start: 'Parti dal pont Saint-Antoine (palina 100), il ponte sulla Tinée all’uscita alta di Saint-Étienne-de-Tinée.',
      sequence: 'Dal pont Saint-Antoine (palina 100) prendi il sentiero lastricato che sale tra i campi di Dailoutre. Una serie di tornanti sotto una fitta copertura di noccioli porta al pianoro di Duminière, con le sue ampie terrazze abbandonate e i fienili muti. Poco dopo entri nel lariceto di Sélasse e sali fino alla Croix de Sélasse (1.710 m, palina 101). Lì gira a sinistra per attraversare il ripido versante nord di Sélasse e scavalcare un canale d’irrigazione. Scendi dolcemente nel vallone del Ténibre, attraversalo su una passerella e risali dall’altra parte fino al quartiere di Fournels e al suo fienile più alto (1.742 m, palina 109). Inizia la discesa verso Saint-Étienne su un sentiero panoramico che scende a tornanti tra i vecchi campi di Chaussavillans, tra muretti di pietra. Vicino al villaggio il sentiero costeggia il torrente Ténibre fino a un lavatoio comunale (palina 108), al margine del villaggio vicino alla partenza.',
      switches: 'Pont Saint-Antoine (100); sentiero lastricato su per Dailoutre; tornanti tra i noccioli fino al pianoro di Duminière; lariceto fino alla Croix de Sélasse (1.710 m, 101); a sinistra sul ripido versante nord e oltre un canale; passerella sul Ténibre; su al fienile di Fournels (1.742 m, 109); tornanti giù per Chaussavillans; lungo il Ténibre fino al lavatoio (108) e al villaggio.',
      hazards: [
        FIRE['06'][1],
        'Dopo la Croix de Sélasse il sentiero attraversa un ripido versante esposto a nord: lì tieni il cane vicino',
        'Il sentiero attraversa il Ténibre su una passerella e costeggia il torrente impetuoso vicino al villaggio: tieni il cane fuori dall’acqua'
      ]
    }
  },

  // ───────────────────────── Circuit du Grand Braus, Lucéram (loop)
  {
    id: 'provence-circuit-du-grand-braus-luceram',
    key: 'cm47',
    name: 'Grand Braus and Col de l’Ablé loop from Lucéram',
    slug: 'grand-braus-and-col-de-lable-loop-from-luceram',
    itName: 'Anello del Grand Braus e del Col de l’Ablé da Lucéram',
    gloss: 'a loop from Lucéram across the Paillon and up the GR 510 to the Croix de la Plastra, along the flank of the Grand Braus ridge to the Col de l’Ablé and back through the state forest and the old fields of Clapou',
    pageName: BRAUS_TITLE,
    page: BRAUS_PAGE,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Au départ de Lucéram (650 m) · Distance : 10 km · Dénivelée : +740 m · Durée : 4 h · Randonneur : Initié · Effort : Moyen · Technicité : Moyen · Période conseillée : Mars à Novembre',
    area: 'Lucéram – croix de la Plastra – crête du Grand Braus – col de l’Ablé – Clapou (Lucéram)',
    km1: 10,
    distance: 10,
    elevation: 740,
    hours: '4',
    comment: 'Département des Alpes-Maritimes, Randoxygène guide Moyen Pays (2025), walk n°47 «Circuit du Grand Braus», p. 90: a loop from the centre of Lucéram (b.171) down the rue de l’église and over the Paillon (604 m) on the GR 510, up the left bank to the Croix de la Plastra (977 m, b.173), by a narrow path through broom to a forest path along the south side of Mont Auri, over to the north side of the Caire de Braus at the 1,181 m point, along the path flanking the Grand Braus ridge (1,331 m) to the road pass of the Col de l’Ablé (1,149 m, b.53), back west on a track through the state forest, then down through the fields of Clapou and Clauset to the col de l’Orme path and the upper car park (b.180, 183, 184). Guide figures used everywhere: 10 km, +740 m, 4 h, level Initié, effort Moyen, technicité Moyen, March to November. Line: the Département’s numbered signposts in OpenStreetMap joined on OSM paths in the guide’s order (171, 173, 53, 180; none missing), drawn 9.68 km; DEM 744 m up, high point 1,246 m (the path flanks the ridge below the 1,331 m top, as the guide says). Commune: Lucéram (Alpes-Maritimes). Protected areas: none. Roads: 18 m of D-road (the crossing at the Col de l’Ablé), 41 m village street and service, 126 m footway and 73 m steps in the village, 944 m track, the rest path (8.5 km). Not a village visit: the guide suggests seeing the church after the walk, but the walk itself is in the forest. No cables, ladders or delicate passages; no flocks named, so no patou line. Dogs: the Département has no general lead rule; no municipal order found.',
    startLabel: 'The centre of Lucéram (650 m), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the centre of Lucéram (signpost 171).',
      sequence: 'From the centre of the village (signpost 171), take the rue de l’église and go down to cross the Paillon (604 m) on the GR 510. The path climbs the left bank at an even pace, with views through tall woods and bracken over the village gathered round its ruined keep. It brings you easily to the Croix de la Plastra (977 m, signpost 173), on a wide shoulder where several tracks meet by a water tank. Climb above a track (north-east) on a narrow path through broom to a forest path; follow it along the south side of Mont Auri, then from the 1,181 m point cross to the north side of the Caire de Braus. Follow the path that flanks the Grand Braus ridge (1,331 m) to the road pass of the Col de l’Ablé (1,149 m, signpost 53), at the head of the Roccanièra valley. Start back towards Lucéram on a track that runs west through the state forest across two side valleys. On a rounded spur, turn left and drop towards the village through the old fields of Clapou, with a fine lime tree and a small stone house, and Clauset. A wide bend brings you to the col de l’Orme path; follow it by signposts 180, 183 and 184 to the upper car park of the village.',
      switches: 'Village centre (171); rue de l’église down to the Paillon on the GR 510; up the left bank to the Croix de la Plastra (977 m, 173); path through broom north-east to the forest path; south side of Mont Auri, then north side of the Caire de Braus; along the flank of the Grand Braus to the Col de l’Ablé (1,149 m, 53); track west through the state forest; left on the spur down through Clapou and Clauset; col de l’Orme path by 180, 183, 184 to the upper car park.'
    },
    routeNumbers: 'From the centre of Lucéram, follow the GR 510 down over the Paillon and up to the Croix de la Plastra at signpost 173, then the path along the Grand Braus to the Col de l’Ablé at 53, and back on the forest track and down by 180, 183 and 184 to the village, as the guide describes it.',
    shapeNote: 'A loop from Lucéram up to the Croix de la Plastra, along the flank of the Grand Braus to the Col de l’Ablé and back through the state forest, as the guide publishes it (10 km, 740 m, 4 h).',
    elevationText: 'Official 10 km, 740 m of climb, 4 h, effort Moyen, path Moyen (Département des Alpes-Maritimes, Randoxygène guide Moyen Pays, walk n°47). The stored line joins the Département’s numbered signposts in OpenStreetMap on the paths between them.',
    photo: null,
    photoWanted: 'Lucéram’s tall stone houses on their rock seen from the path above the Paillon',
    shade: 0,
    heat: 'moderate',
    hazards: [
      FIRE['06'][0],
      'The walk starts and ends in the steep streets and steps of Lucéram: keep your dog on a lead in the village',
      'The loop crosses the road at the Col de l’Ablé: put your dog on a lead there'
    ],
    terrainType: 'Forest paths and tracks on a wooded ridge',
    shadeDesc: 'Much of the climb is under tall trees and the return runs through the state forest; the path through broom above the Croix de la Plastra is open.',
    terrainDesc: 'A climb from the old village of Lucéram, perched above the gorges of the Paillon de l’Escarène below the Peïra Cava forest, through tall woods and bracken to a broad shoulder at the Croix de la Plastra. The path then runs along the wooded flanks of Mont Auri and the Grand Braus to the Col de l’Ablé, and the return crosses the state forest and old fields above the village.',
    waterDesc: NO_WATER,
    dogNotes: 'A steady forest climb that suits fit dogs; keep your dog on a lead in the village streets and at the Col de l’Ablé road.',
    tips: 'Start in the centre of Lucéram (650 m): 10 km, 740 m of climb, 4 h as the Département lists. The Département advises March to November. The guide suggests a look at the church’s altarpieces after the walk.',
    desc: 'A loop from Lucéram over the Paillon and up through the woods to the Croix de la Plastra, along the flank of the Grand Braus to the Col de l’Ablé and back through the state forest: 10 km, 4 h as the Département des Alpes-Maritimes lists.',
    sources: [
      RX_SRC('Moyen Pays', 47, BRAUS_TITLE),
      OSM_SRC(171, 184),
    ],
    links: RX_LINKS(BRAUS_TITLE, BRAUS_PAGE, 'Moyen Pays', MP_PDF),
    line: { guidefile: 'provence-16/cm47.gpx', km: 9.68, ascent: 740, time: '4:00' },
    it: {
      gloss: 'un anello da Lucéram oltre il Paillon e su per il GR 510 fino alla Croix de la Plastra, lungo il fianco della cresta del Grand Braus fino al Col de l’Ablé e ritorno attraverso la foresta demaniale e i vecchi campi di Clapou',
      desc: 'Un anello da Lucéram oltre il Paillon e su per i boschi fino alla Croix de la Plastra, lungo il fianco del Grand Braus fino al Col de l’Ablé e ritorno attraverso la foresta demaniale: 10 km, 4 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dal centro di Lucéram (650 m): 10 km, 740 m di dislivello, 4 h come indica il Département. Il Département consiglia da marzo a novembre. La guida consiglia di vedere le pale d’altare della chiesa dopo il giro.',
      terrainType: 'Sentieri forestali e piste su una cresta boscosa',
      shadeDesc: 'Gran parte della salita è sotto alberi d’alto fusto e il ritorno attraversa la foresta demaniale; il sentiero tra le ginestre sopra la Croix de la Plastra è aperto.',
      terrainDesc: 'Una salita dal vecchio villaggio di Lucéram, arroccato sopra le gole del Paillon de l’Escarène sotto la foresta di Peïra Cava, tra alti boschi e felci fino a un’ampia spalla alla Croix de la Plastra. Il sentiero corre poi lungo i fianchi boscosi del Mont Auri e del Grand Braus fino al Col de l’Ablé, e il ritorno attraversa la foresta demaniale e i vecchi campi sopra il villaggio.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una salita costante nel bosco adatta a cani allenati; tieni il cane al guinzaglio nelle vie del villaggio e sulla strada del Col de l’Ablé.',
      startLabel: 'Il centro di Lucéram (650 m), la partenza ufficiale',
      start: 'Parti dal centro di Lucéram (palina 171).',
      sequence: 'Dal centro del villaggio (palina 171) prendi la rue de l’église e scendi ad attraversare il Paillon (604 m) sul GR 510. Il sentiero sale in riva sinistra con pendenza regolare, con scorci tra alti boschi e felci sul villaggio raccolto attorno al suo torrione in rovina. Arrivi così senza fatica alla Croix de la Plastra (977 m, palina 173), su un’ampia spalla dove si incontrano diverse piste, vicino a un serbatoio d’acqua. Sali sopra una pista (verso nord-est) su una traccia tra le ginestre fino a un sentiero forestale; seguilo lungo il versante sud del Mont Auri, poi dalla quota 1.181 m passa sul versante nord del Caire de Braus. Segui il sentiero che fiancheggia la cresta del Grand Braus (1.331 m) fino al passo stradale del Col de l’Ablé (1.149 m, palina 53), in testa al vallone di Roccanièra. Inizia il ritorno verso Lucéram su una pista che corre verso ovest nella foresta demaniale, attraversando due valloni. Su un dosso gira a sinistra e scendi verso il villaggio tra i vecchi campi di Clapou, con un bel tiglio e una casetta di pietra, e di Clauset. Con un’ampia curva arrivi al sentiero del col de l’Orme; seguilo dalle paline 180, 183 e 184 fino al parcheggio alto del villaggio.',
      switches: 'Centro del villaggio (171); rue de l’église giù fino al Paillon sul GR 510; su in riva sinistra fino alla Croix de la Plastra (977 m, 173); traccia tra le ginestre verso nord-est fino al sentiero forestale; versante sud del Mont Auri, poi versante nord del Caire de Braus; lungo il fianco del Grand Braus fino al Col de l’Ablé (1.149 m, 53); pista verso ovest nella foresta demaniale; a sinistra sul dosso giù per Clapou e Clauset; sentiero del col de l’Orme dalle paline 180, 183, 184 fino al parcheggio alto.',
      hazards: [
        FIRE['06'][1],
        'Il giro parte e finisce tra le vie ripide e le scalinate di Lucéram: tieni il cane al guinzaglio nel villaggio',
        'L’anello attraversa la strada al Col de l’Ablé: lì metti il cane al guinzaglio'
      ]
    }
  },
];

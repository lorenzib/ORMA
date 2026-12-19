'use strict';
// Provence batch 11 (provence-11), part 1: Vaucluse walk pages from provenceguide.com (Vaucluse Provence Attractivité, Apidae) (16 Dec 2026).

const FIRE = {
  '84': ['From 15 June to 15 September the Vaucluse prefecture closes the massifs on high fire-risk days (red level): check the next day’s map after 6 pm on risque-prevention-incendie.fr/vaucluse before you go',
         'Dal 15 giugno al 15 settembre la prefettura della Vaucluse chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/vaucluse prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning and carry plenty of water for your dog',
                     'D’estate qui fa caldo: cammina la mattina presto e porta molta acqua per il cane'];
const PATOU = ['Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
               'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare'];

const NO_WATER = 'No water point is given by the tourist board on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ente del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const VPA_SRC = (title, office) => `Vaucluse Provence Attractivité, walk page «${title}» on provenceguide.com: route, figures, directions and GPX (Apidae, ${office})`;
const VPA_LINKS = (title, url) => [{ label: `Vaucluse Provence: ${title}`, url }];

// Réserve naturelle géologique du Luberon: fossils only, no dog rule.
const LUB_SRC = 'Réserve naturelle géologique du Luberon (décret 87-827) and its protection perimeter (interprefectoral order 978 of 16 April 1996): only extracting fossils and minerals is banned; no rule on dogs';
const LUB_LINK = { label: 'Interprefectoral order on the protection perimeter of the Réserve naturelle géologique du Luberon (PDF)', url: 'https://www.parcduluberon.fr/wp-content/uploads/2017/01/arrete_perimetre_protection.pdf' };
const FOSSILS = 'Part of the line is inside the protection perimeter of the Réserve naturelle géologique du Luberon: don’t let your dog dig, and leave fossils where they lie.';
const FOSSILS_IT = 'Parte del percorso è nel perimetro di protezione della Réserve naturelle géologique du Luberon: non lasciare che il cane scavi e lascia i fossili dove sono.';
const LUB_COMMENT = pct => `Protected areas: about ${pct}% of the line is inside the protection perimeter of the Réserve naturelle géologique du Luberon, where only extracting fossils and minerals is banned; no rule on dogs.`;

module.exports = [
  // ───────────────────────── vg6718910 Beaumont-de-Pertuis
  {
    id: 'provence-beaumont-de-pertuis-collines',
    key: 'vg6718910',
    name: 'Wooded hills and farmland loop from Beaumont-de-Pertuis',
    slug: 'wooded-hills-and-farmland-loop-from-beaumont-de-pertuis',
    itName: 'Anello tra colline boscose e campi da Beaumont-de-Pertuis',
    gloss: 'a long loop from Beaumont-de-Pertuis north-west through fields, garrigue and pine and broadleaf woods of the Luberon and back',
    pageName: 'BEAUMONT-DE-PERTUIS - Entre collines boisées et cultures ancestrales',
    page: 'https://www.provenceguide.com/equipements/luberon/beaumont-de-pertuis-entre-collines-boisees-et-cultures-ancestrales/provence-6718910-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking Gaston Bremond, Beaumont-de-Pertuis · Boucle · Distance : 12 km · Dénivelé : +283 m · Durée : 4h · Difficulté : Difficile',
    area: 'Parking Gaston Brémond – fields and woods north-west of the village (Beaumont-de-Pertuis)',
    km1: 12.7,
    distance: 12.7,
    elevation: 283,
    hours: '4',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): walk L14 of the Parc naturel régional du Luberon’s own selected walks, published by the agency, with a quote from a Chemins des Parcs trainee at the park. A loop from the Parking Gaston Brémond at Beaumont-de-Pertuis; the published 12 km, 283 m and 4h cover the whole walk (measured on the board’s GPX: 12.70 km, 238 m), so km1 uses the measured 12.7 km; the page gives 12 km. Commune: Beaumont-de-Pertuis (the page lists it under Pertuis), Vaucluse. Park: Parc naturel régional du Luberon. ' + LUB_COMMENT(11) + ' Roads, as the page gives them: the car park is at the south entrance of the village on the route de Mirabeau (D198); the page names no road stretch on the walk itself. The page calls it a long walk without much climb or technical difficulty, through farmland, garrigue and conifer and broadleaf woods. No flocks or pastoral zone in the page text. Dog rule: none on the page.',
    startLabel: 'Parking Gaston Brémond (Beaumont-de-Pertuis), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parking Gaston Brémond, at the south entrance of Beaumont-de-Pertuis on the route de Mirabeau (D198), the page’s start.',
      sequence: 'From the Parking Gaston Brémond, follow the yellow PR waymarks out of Beaumont-de-Pertuis and head north-west through the fields of this old farming country, with garrigue between them and stretches of pine and broadleaf woodland. The loop reaches its far end about 4.5 km north-west of the village after some 7 km, then comes back by a different way, again alternating fields and woods, to the car park.',
      switches: 'Out of the village from the Parking Gaston Brémond; north-west through fields, garrigue and woods; round the far end about 4.5 km out; back by a different way through woods and fields to the car park.'
    },
    routeNumbers: 'From the Parking Gaston Brémond, follow the yellow PR waymarks north-west out of Beaumont-de-Pertuis through fields and woods, then round the loop and back to the car park, as the Luberon park’s walk L14 runs.',
    shapeNote: 'A long loop from Beaumont-de-Pertuis north-west through farmland and woods and back, as the board publishes it (12 km, 283 m of climb, 4:00 h).',
    elevationText: 'Official 12 km loop, 283 m of climb, 4 h, Difficile, between 342 m and 524 m (Vaucluse Provence Attractivité, walk page on provenceguide.com; Parc naturel régional du Luberon walk L14). Measured on the board’s GPX: 12.7 km, 238 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the path between lavandin fields and pine woods in the hills above Beaumont-de-Pertuis',
    shade: 0,
    heat: 'high',
    hazards: [FIRE['84'][0], HEAT[0]],
    terrainType: 'Field tracks, garrigue and woodland paths',
    shadeDesc: 'Some shade in the pine and broadleaf woods; the fields and the garrigue between them are open.',
    terrainDesc: 'A long walk with little steep ground through the farming country of the southern Luberon: crop fields and lavandin, garrigue that flowers in spring, and stretches of pine and broadleaf woodland. The page suggests spring for the crops and flowers, or early summer for the cicadas and the lavandin.',
    waterDesc: NO_WATER,
    dogNotes: 'The loop crosses farmland: keep your dog out of the crops and close to you near working fields. ' + FOSSILS,
    tips: 'Start at the Parking Gaston Brémond at Beaumont-de-Pertuis: 12.7 km with 283 m of climb, 4 h as the page lists, Difficile for its length. Spring is the best time; in summer go early.',
    desc: 'A long, gentle loop from Beaumont-de-Pertuis through fields, flowering garrigue and pine and broadleaf woods of the southern Luberon: 12.7 km, 4 h as Vaucluse Provence lists.',
    sources: [
      VPA_SRC('BEAUMONT-DE-PERTUIS - Entre collines boisées et cultures ancestrales', 'Parc naturel régional du Luberon'),
      LUB_SRC
    ],
    links: [...VPA_LINKS('BEAUMONT-DE-PERTUIS - Entre collines boisées et cultures ancestrales', 'https://www.provenceguide.com/equipements/luberon/beaumont-de-pertuis-entre-collines-boisees-et-cultures-ancestrales/provence-6718910-1.html'), LUB_LINK],
    line: { guidefile: 'provence-11/vg6718910.gpx', km: 12.7, ascent: 238, time: '4:00' },
    it: {
      gloss: 'un lungo anello da Beaumont-de-Pertuis verso nord-ovest tra campi, gariga e boschi di pini e latifoglie del Luberon, e ritorno',
      desc: 'Un lungo anello tranquillo da Beaumont-de-Pertuis tra campi, gariga fiorita e boschi di pini e latifoglie del Luberon meridionale: 12,7 km, 4 h come indica Vaucluse Provence.',
      tips: 'Parti dal Parking Gaston Brémond a Beaumont-de-Pertuis: 12,7 km con 283 m di dislivello, 4 h come indica la pagina, Difficile per la lunghezza. La primavera è il periodo migliore; d’estate parti presto.',
      terrainType: 'Strade di campagna, gariga e sentieri nel bosco',
      shadeDesc: 'Un po’ d’ombra nei boschi di pini e latifoglie; i campi e la gariga in mezzo sono aperti.',
      terrainDesc: 'Un lungo giro con pochi tratti ripidi nella campagna coltivata del Luberon meridionale: campi, lavandino, gariga che fiorisce in primavera e tratti di bosco di pini e latifoglie. La pagina consiglia la primavera per le colture e i fiori, oppure l’inizio dell’estate per le cicale e il lavandino.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'L’anello attraversa terreni coltivati: tieni il cane fuori dai campi e vicino a te accanto ai coltivi. ' + FOSSILS_IT,
      startLabel: 'Parking Gaston Brémond (Beaumont-de-Pertuis), la partenza ufficiale',
      start: 'Parti dal Parking Gaston Brémond, all’ingresso sud di Beaumont-de-Pertuis sulla route de Mirabeau (D198), la partenza indicata dalla pagina.',
      sequence: 'Dal Parking Gaston Brémond segui i segnavia gialli PR fuori da Beaumont-de-Pertuis e vai verso nord-ovest tra i campi di questa vecchia terra agricola, con gariga in mezzo e tratti di bosco di pini e latifoglie. L’anello raggiunge il punto più lontano circa 4,5 km a nord-ovest del paese dopo circa 7 km, poi torna per un’altra via, sempre alternando campi e boschi, fino al parcheggio.',
      switches: 'Fuori dal paese dal Parking Gaston Brémond; verso nord-ovest tra campi, gariga e boschi; giro del punto più lontano a circa 4,5 km; ritorno per un’altra via tra boschi e campi fino al parcheggio.',
      hazards: [FIRE['84'][1], HEAT[1]]
    }
  },

  // ───────────────────────── vg6718925 Cucuron–Vaugines
  {
    id: 'provence-cucuron-vaugines-pelerinage',
    key: 'vg6718925',
    name: 'Cucuron–Vaugines pilgrims’ way loop from Cucuron',
    slug: 'cucuron-vaugines-pilgrims-way-loop-from-cucuron',
    itName: 'Anello del cammino di pellegrinaggio Cucuron–Vaugines da Cucuron',
    gloss: 'a loop from Cucuron through vineyards and wooded land west to Vaugines and back, past the chapelle de l’Ermitage',
    pageName: 'CUCURON-VAUGINES - Chemin de pèlerinage',
    page: 'https://www.provenceguide.com/equipements/luberon/cucuron-vaugines-chemin-de-pelerinage/provence-6718925-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Office de tourisme (cours Pourrières), Cucuron · Boucle · Distance : 8 km · Dénivelé : +214 m · Durée : 1h30 · Difficulté : Facile',
    area: 'Cucuron – chapelle de l’Ermitage – Vaugines (Cucuron, Vaugines)',
    km1: 7.9,
    distance: 7.9,
    elevation: 214,
    hours: '1.5',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): walk L12 of the Parc naturel régional du Luberon’s own selected walks, published by the agency, with a quote from a hiking guide of the compagnie Cèdres. A loop from the tourist office on the cours Pourrières in Cucuron, west to Vaugines and back; the published 8 km, 214 m and 1h30 cover the whole walk (measured on the board’s GPX: 7.88 km, 142 m), so km1 uses the measured 7.9 km; the page gives 8 km. Communes: Cucuron and Vaugines (Vaucluse). Park: Parc naturel régional du Luberon. ' + LUB_COMMENT(100) + ' Roads, as the page gives them: the walk crosses a road twice (before its point 4 and after point 6: “prudence en traversant la route”) and goes through the two villages; Vaugines’s centre bus stop is on the route. The page’s quote dwells on the heritage of the two villages, but the page sums the walk up as a walk between vineyards, a pond and wooded land, with the chapelle de l’Ermitage on the way; the line runs outside the villages between them. The page names a short balcony passage between its points 5 and 6. No flocks or pastoral zone in the page text. Dog rule: none on the page.',
    startLabel: 'The tourist office on the cours Pourrières (Cucuron), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the tourist office on the cours Pourrières in Cucuron, the page’s start; park in front of it or below the Cave Louérion.',
      sequence: 'From the tourist office in Cucuron, follow the yellow PR waymarks out of the village and north through vineyards and wooded land; the page names the chapelle de l’Ermitage on the way. The loop then turns west to Vaugines, crossing a road with care, and goes through the village. From Vaugines it comes back east towards Cucuron; there is a short balcony stretch above the slope, and a second road crossing before you return into Cucuron, home to the Bassin de l’Étang.',
      switches: 'Out of Cucuron from the tourist office; north through vineyards and woods, past the chapelle de l’Ermitage; west to Vaugines, crossing a road with care; through Vaugines; back east along a short balcony stretch; across the road again; back into Cucuron.'
    },
    routeNumbers: 'From the tourist office in Cucuron, follow the yellow PR waymarks north through vineyards and woods, then west to Vaugines and back east to Cucuron, as the Luberon park’s walk L12 runs.',
    shapeNote: 'A loop from Cucuron through vineyards and woods west to Vaugines and back, as the board publishes it (8 km, 214 m of climb, 1:30 h).',
    elevationText: 'Official 8 km loop, 214 m of climb, 1 h 30, Facile, between 338 m and 486 m (Vaucluse Provence Attractivité, walk page on provenceguide.com; Parc naturel régional du Luberon walk L12). Measured on the board’s GPX: 7.9 km, 142 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the path through the vineyards between Cucuron and Vaugines with the Luberon behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0],
      'The loop crosses a road twice, once on the way out to Vaugines and once on the way back to Cucuron: keep your dog on a short lead at the crossings',
      'On the way back there is a short balcony stretch above the slope: keep your dog close and on a lead there'
    ],
    terrainType: 'Vineyard tracks, woodland paths and village streets',
    shadeDesc: 'Some shade in the wooded stretches; the vineyards are open.',
    terrainDesc: 'Tracks and paths between vineyards and wooded land at the foot of the Luberon link the villages of Cucuron and Vaugines, with the chapelle de l’Ermitage on the way. The page connects the route with the history of the Vaudois and names the Bassin de l’Étang in Cucuron.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk goes through two villages and past vineyards: keep your dog on a lead in the streets and out of the vines, as the page asks walkers to respect the farmers’ and winegrowers’ work. ' + FOSSILS,
    tips: 'Start at the tourist office on the cours Pourrières in Cucuron: 7.9 km with 214 m of climb, 1 h 30 as the page lists, Facile. Zou! buses stop in Cucuron and in the centre of Vaugines, on the route.',
    desc: 'A loop from Cucuron through vineyards and wooded land to the village of Vaugines and back, past the chapelle de l’Ermitage: 7.9 km, 1 h 30 as Vaucluse Provence lists.',
    sources: [
      VPA_SRC('CUCURON-VAUGINES - Chemin de pèlerinage', 'Parc naturel régional du Luberon'),
      LUB_SRC
    ],
    links: [...VPA_LINKS('CUCURON-VAUGINES - Chemin de pèlerinage', 'https://www.provenceguide.com/equipements/luberon/cucuron-vaugines-chemin-de-pelerinage/provence-6718925-1.html'), LUB_LINK],
    line: { guidefile: 'provence-11/vg6718925.gpx', km: 7.88, ascent: 142, time: '1:30' },
    sideTrips: [{ km: 1.94, note: 'the short there-and-back to the chapel of l’Ermitage above Cucuron' }],
    it: {
      gloss: 'un anello da Cucuron tra vigne e terre boscose verso ovest fino a Vaugines e ritorno, passando dalla chapelle de l’Ermitage',
      desc: 'Un anello da Cucuron tra vigne e terre boscose fino al paese di Vaugines e ritorno, passando dalla chapelle de l’Ermitage: 7,9 km, 1 h 30 come indica Vaucluse Provence.',
      tips: 'Parti dall’ufficio del turismo sul cours Pourrières a Cucuron: 7,9 km con 214 m di dislivello, 1 h 30 come indica la pagina, Facile. Gli autobus Zou! fermano a Cucuron e nel centro di Vaugines, sul percorso.',
      terrainType: 'Strade tra le vigne, sentieri nel bosco e vie di paese',
      shadeDesc: 'Un po’ d’ombra nei tratti boscosi; le vigne sono aperte.',
      terrainDesc: 'Strade e sentieri tra vigne e terre boscose ai piedi del Luberon collegano i paesi di Cucuron e Vaugines, con la chapelle de l’Ermitage lungo la via. La pagina lega il percorso alla storia dei Valdesi e cita il Bassin de l’Étang a Cucuron.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso attraversa due paesi e costeggia vigne: tieni il cane al guinzaglio nelle vie e fuori dai filari, perché la pagina chiede di rispettare il lavoro di agricoltori e viticoltori. ' + FOSSILS_IT,
      startLabel: 'L’ufficio del turismo sul cours Pourrières (Cucuron), la partenza ufficiale',
      start: 'Parti dall’ufficio del turismo sul cours Pourrières a Cucuron, la partenza indicata dalla pagina; parcheggia davanti o sotto la Cave Louérion.',
      sequence: 'Dall’ufficio del turismo di Cucuron segui i segnavia gialli PR fuori dal paese e verso nord tra vigne e terre boscose; la pagina cita la chapelle de l’Ermitage lungo la via. L’anello gira poi a ovest fino a Vaugines, attraversando con prudenza una strada, e passa per il paese. Da Vaugines torna verso est in direzione di Cucuron; c’è un breve tratto a balcone sul pendio e un secondo attraversamento della strada prima di rientrare a Cucuron, dove si trova il Bassin de l’Étang.',
      switches: 'Fuori da Cucuron dall’ufficio del turismo; a nord tra vigne e boschi, oltre la chapelle de l’Ermitage; a ovest fino a Vaugines, attraversando con prudenza una strada; attraverso Vaugines; ritorno verso est lungo un breve tratto a balcone; di nuovo attraverso la strada; rientro a Cucuron.',
      hazards: [
        FIRE['84'][1],
        HEAT[1],
        'L’anello attraversa due volte una strada, all’andata verso Vaugines e al ritorno verso Cucuron: agli attraversamenti tieni il cane al guinzaglio corto',
        'Al ritorno c’è un breve tratto a balcone sul pendio: lì tieni il cane vicino e al guinzaglio'
      ]
    }
  },

  // ───────────────────────── vg6718937 Goult
  {
    id: 'provence-tour-de-mange-tian-goult',
    key: 'vg6718937',
    name: 'Tour de Mange-Tian loop from Goult',
    slug: 'tour-de-mange-tian-loop-from-goult',
    itName: 'Anello del Tour de Mange-Tian da Goult',
    gloss: 'a short loop from Goult west through garrigue and woods, past bories, a windmill, a cave chapel and a miniature dry-stone village, and back up to the village',
    pageName: 'GOULT - Tour de Mange-Tian',
    page: 'https://www.provenceguide.com/equipements/luberon/goult-tour-de-mange-tian/provence-6718937-1.html',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Parking place de la Libération, Goult · Boucle · Distance : 4 km · Dénivelé : +253 m · Durée : 1h30 · Difficulté : Facile',
    area: 'Place de la Libération – Mange-Tian – Goult (Goult)',
    km1: 4.2,
    distance: 4.2,
    elevation: 253,
    hours: '1.5',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): one of the Parc naturel régional du Luberon’s own selected walks, published by the agency, with a quote from a trainee at the park. A loop from the car park on the place de la Libération in Goult; the published 4 km, 253 m and 1h30 cover the whole walk (measured on the board’s GPX: 4.22 km, 225 m), so km1 uses the measured 4.2 km; the page gives 4 km. Commune: Goult (Vaucluse). Park: Parc naturel régional du Luberon. Protected areas: none given. Roads, as the page gives them: two crossings of the D60 (at its points 2 and 6: “prudence lors de la traversée de route”) and the calades (stepped lanes) of Goult at the end. The page names two fords (after points 2 and 5: turn back if the stream is in spate after rain) and, after point 4, a steep descent with a passage along a ledge (corniche) on a wooden footbridge. The walk alternates garrigue and forest and passes rural dry-stone heritage (bories, a windmill, a cave chapel, a miniature dry-stone village); it is a short hill walk, not a village stroll. No flocks or pastoral zone in the page text. Dog rule: none on the page.',
    startLabel: 'The car park on the place de la Libération, in front of the church (Goult), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the place de la Libération, in front of the church of Goult, the page’s start.',
      sequence: 'From the car park in front of the church, follow the yellow PR waymarks out of Goult and west. Cross the D60 with care, then ford the stream. The path alternates garrigue and forest past hidden bories, a windmill, a cave chapel and a miniature village built in dry stone. Further on comes a steep descent with a stretch along a ledge on a wooden footbridge; after it you ford the stream a second time. Cross the D60 again with care and climb back into Goult by its calades to the place de la Libération.',
      switches: 'West out of Goult from the place de la Libération; across the D60; ford; through garrigue and forest past bories, the windmill, the cave chapel and the dry-stone miniature village; steeply down along the ledge and the wooden footbridge; second ford; across the D60 again; up the calades back to the start.'
    },
    routeNumbers: 'From the place de la Libération, follow the yellow PR waymarks west out of Goult, across the D60 and the stream, then round through garrigue and woods and back up the calades to the village, as the Luberon park describes it.',
    shapeNote: 'A short loop on a stem walked both ways from Goult west through garrigue and woods past dry-stone heritage and back up to the village, as the board publishes it (4 km, 253 m of climb, 1:30 h).',
    elevationText: 'Official 4 km loop, 253 m of climb, 1 h 30, Facile, between 139 m and 253 m (Vaucluse Provence Attractivité, walk page on provenceguide.com; Parc naturel régional du Luberon). Measured on the board’s GPX: 4.2 km, 225 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'a borie or the dry-stone miniature village in the garrigue below Goult',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0],
      'The walk fords a stream twice: after rain, if it is in spate, turn back, as the page advises',
      'A steep descent includes a stretch along a ledge on a wooden footbridge: keep your dog on a short lead and take it slowly'
    ],
    terrainType: 'Garrigue and woodland paths, two fords, stepped lanes',
    shadeDesc: 'Shade in the forest stretches; the garrigue is open.',
    terrainDesc: 'Short but with some climb: paths alternate garrigue and forest below Goult, past rural heritage in dry stone such as bories, a windmill, a cave chapel and a miniature village, with views of the Luberon, the Monts de Vaucluse and Mont Ventoux. The walk ends up the stepped calades of the village.',
    waterDesc: 'The walk fords a stream twice, but the page gives no drinking-water point. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a short lead at the two crossings of the D60 and in the streets of Goult at the end.',
    tips: 'Start at the place de la Libération in Goult, in front of the church: 4.2 km with 253 m of climb, 1 h 30 as the page lists, Facile. Skip it after heavy rain, when the fords can be in spate.',
    desc: 'A short loop from Goult through garrigue and woods past bories, a windmill and a cave chapel, with views of the Luberon and Mont Ventoux: 4.2 km, 1 h 30 as Vaucluse Provence lists.',
    sources: [
      VPA_SRC('GOULT - Tour de Mange-Tian', 'Parc naturel régional du Luberon')
    ],
    links: VPA_LINKS('GOULT - Tour de Mange-Tian', 'https://www.provenceguide.com/equipements/luberon/goult-tour-de-mange-tian/provence-6718937-1.html'),
    line: { guidefile: 'provence-11/vg6718937.gpx', km: 4.22, ascent: 225, time: '1:30' },
    it: {
      gloss: 'un breve anello da Goult verso ovest tra gariga e boschi, oltre bories, un mulino a vento, una cappella rupestre e un villaggio in miniatura in pietra a secco, e risalita al paese',
      desc: 'Un breve anello da Goult tra gariga e boschi, oltre bories, un mulino a vento e una cappella rupestre, con vista sul Luberon e sul Mont Ventoux: 4,2 km, 1 h 30 come indica Vaucluse Provence.',
      tips: 'Parti dalla place de la Libération a Goult, davanti alla chiesa: 4,2 km con 253 m di dislivello, 1 h 30 come indica la pagina, Facile. Evitalo dopo forti piogge, quando i guadi possono essere in piena.',
      terrainType: 'Sentieri in gariga e nel bosco, due guadi, viuzze a gradini',
      shadeDesc: 'Ombra nei tratti di bosco; la gariga è aperta.',
      terrainDesc: 'Breve ma con un po’ di salita: i sentieri alternano gariga e bosco sotto Goult, oltre testimonianze rurali in pietra a secco come bories, un mulino a vento, una cappella rupestre e un villaggio in miniatura, con vista sul Luberon, sui Monts de Vaucluse e sul Mont Ventoux. Il giro finisce risalendo le calades a gradini del paese.',
      waterDesc: 'Il percorso guada due volte un torrente, ma la pagina non indica punti d’acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio corto ai due attraversamenti della D60 e nelle vie di Goult alla fine.',
      startLabel: 'Il parcheggio della place de la Libération, davanti alla chiesa (Goult), la partenza ufficiale',
      start: 'Parti dal parcheggio della place de la Libération, davanti alla chiesa di Goult, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio davanti alla chiesa segui i segnavia gialli PR fuori da Goult verso ovest. Attraversa con prudenza la D60, poi guada il torrente. Il sentiero alterna gariga e bosco oltre bories nascoste, un mulino a vento, una cappella rupestre e un villaggio in miniatura in pietra a secco. Più avanti c’è una discesa ripida con un tratto lungo una cornice su una passerella di legno; dopo guadi il torrente una seconda volta. Riattraversa con prudenza la D60 e risali a Goult per le calades fino alla place de la Libération.',
      switches: 'A ovest fuori da Goult dalla place de la Libération; attraverso la D60; guado; tra gariga e bosco oltre bories, mulino, cappella rupestre e villaggio in miniatura; giù ripido lungo la cornice e la passerella di legno; secondo guado; di nuovo attraverso la D60; su per le calades fino alla partenza.',
      hazards: [
        FIRE['84'][1],
        HEAT[1],
        'Il percorso guada due volte un torrente: dopo la pioggia, se è in piena, torna indietro, come consiglia la pagina',
        'Una discesa ripida comprende un tratto lungo una cornice su una passerella di legno: tieni il cane al guinzaglio corto e vai piano'
      ]
    }
  },

  // ───────────────────────── vg6718944 Lagnes
  {
    id: 'provence-tete-du-soldat-lagnes',
    key: 'vg6718944',
    name: 'Tête du Soldat and Mur de la Peste loop from Lagnes',
    slug: 'tete-du-soldat-and-mur-de-la-peste-loop-from-lagnes',
    itName: 'Anello della Tête du Soldat e del Mur de la Peste da Lagnes',
    gloss: 'a loop from Lagnes up north-east into the Monts de Vaucluse through garrigue and cedar woods to the Tête du Soldat and along the Mur de la Peste, and back past old farming terraces',
    pageName: 'LAGNES - Tête du soldat et Mur de la peste',
    page: 'https://www.provenceguide.com/equipements/isle-sur-la-sorgues/lagnes-tete-du-soldat-et-mur-de-la-peste/provence-6718944-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Place de la Mairie, Lagnes · Boucle · Distance : 9 km · Dénivelé : +300 m · Durée : 3h · Difficulté : Difficile',
    area: 'Place de la Mairie – Tête du Soldat – Mur de la Peste (Lagnes)',
    km1: 8.5,
    distance: 8.5,
    elevation: 300,
    hours: '3',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): walk L02 of the Parc naturel régional du Luberon’s own selected walks, published by the agency, with a quote from the park’s sports-nature officer. A loop from the Place de la Mairie in Lagnes; the published 9 km, 300 m and 3h cover the whole walk (measured on the board’s GPX: 8.51 km, 241 m), so km1 uses the measured 8.5 km; the page gives 9 km. Commune: Lagnes (Vaucluse). Park: Parc naturel régional du Luberon. Protected areas: none given. Roads, as the page gives them: “Partie sur route au départ de la randonnée”, a stretch of road out of the village at the start (length not given); the rest is path through garrigue and Mediterranean forest. The page warns of a rocky path (“sentier rocailleux”) and asks for good shoes. The quote mentions a longer combined walk that runs the other way and the separate Lagnes discovery trail; neither is a variant of this walk. No flocks or pastoral zone in the page text. Dog rule: none on the page.',
    startLabel: 'The Place de la Mairie (Lagnes), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Place de la Mairie in Lagnes, the page’s start; park there or in the Allée des Tilleuls car park next to it.',
      sequence: 'From the Place de la Mairie, leave the perched village of Lagnes on the road for a short way, watching for cars. Then follow the yellow PR waymarks up north-east into the Monts de Vaucluse on rocky paths through garrigue and cedar woods. The high part of the loop takes in the Tête du Soldat and runs along a stretch of the Mur de la Peste, the dry-stone wall built against the plague. The loop then turns east and comes back south-west past old cultivation terraces, with wide views, to Lagnes.',
      switches: 'Out of Lagnes on the road from the Place de la Mairie; north-east up rocky paths through garrigue and cedars; Tête du Soldat; along the Mur de la Peste; east, then back south-west past the terraces; down to the Place de la Mairie.'
    },
    routeNumbers: 'From the Place de la Mairie, follow the road out of Lagnes, then the yellow PR waymarks up north-east to the Tête du Soldat and along the Mur de la Peste, and back down past the terraces to the village, as the Luberon park’s walk L02 runs.',
    shapeNote: 'A loop from Lagnes up into the Monts de Vaucluse to the Tête du Soldat and along the Mur de la Peste and back, as the board publishes it (9 km, 300 m of climb, 3:00 h).',
    elevationText: 'Official 9 km loop, 300 m of climb, 3 h, Difficile, between 114 m and 326 m (Vaucluse Provence Attractivité, walk page on provenceguide.com; Parc naturel régional du Luberon walk L02). Measured on the board’s GPX: 8.5 km, 241 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the dry-stone Mur de la Peste among the garrigue and cedars above Lagnes',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0],
      'The path is rocky, as the page warns: wear good shoes and check your dog’s paws',
      'The walk starts with a stretch on the road out of Lagnes: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Rocky paths in garrigue and cedar woods',
    shadeDesc: 'Shade in the cedar and Mediterranean woods; the garrigue is open.',
    terrainDesc: 'A classic of the Monts de Vaucluse: rocky paths climb from the perched village of Lagnes through garrigue and Mediterranean forest with cedars, along the dry-stone Mur de la Peste and past old cultivation terraces, with wide views over the Luberon country.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on a lead on the road at the start; up on the hill the rocky ground is hard on paws.',
    tips: 'Start on the Place de la Mairie in Lagnes: 8.5 km with 300 m of climb, 3 h as the page lists, Difficile. Zou! line 914 from L’Isle-sur-la-Sorgue stops on the square.',
    desc: 'A loop from the perched village of Lagnes up rocky paths through garrigue and cedar woods to the Tête du Soldat and along the Mur de la Peste: 8.5 km, 3 h as Vaucluse Provence lists.',
    sources: [
      VPA_SRC('LAGNES - Tête du soldat et Mur de la peste', 'Parc naturel régional du Luberon')
    ],
    links: VPA_LINKS('LAGNES - Tête du soldat et Mur de la peste', 'https://www.provenceguide.com/equipements/isle-sur-la-sorgues/lagnes-tete-du-soldat-et-mur-de-la-peste/provence-6718944-1.html'),
    line: { guidefile: 'provence-11/vg6718944.gpx', km: 8.51, ascent: 241, time: '3:00' },
    it: {
      gloss: 'un anello da Lagnes su verso nord-est nei Monts de Vaucluse tra gariga e boschi di cedri fino alla Tête du Soldat e lungo il Mur de la Peste, e ritorno oltre vecchi terrazzamenti',
      desc: 'Un anello dal paese arroccato di Lagnes su sentieri sassosi tra gariga e boschi di cedri fino alla Tête du Soldat e lungo il Mur de la Peste: 8,5 km, 3 h come indica Vaucluse Provence.',
      tips: 'Parti dalla Place de la Mairie a Lagnes: 8,5 km con 300 m di dislivello, 3 h come indica la pagina, Difficile. La linea Zou! 914 da L’Isle-sur-la-Sorgue ferma sulla piazza.',
      terrainType: 'Sentieri sassosi in gariga e boschi di cedri',
      shadeDesc: 'Ombra nei boschi di cedri e mediterranei; la gariga è aperta.',
      terrainDesc: 'Un classico dei Monts de Vaucluse: sentieri sassosi salgono dal paese arroccato di Lagnes tra gariga e bosco mediterraneo con cedri, lungo il Mur de la Peste in pietra a secco e oltre vecchi terrazzamenti, con ampie vedute sul paesaggio del Luberon.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane al guinzaglio sulla strada all’inizio; in collina il terreno sassoso è duro per le zampe.',
      startLabel: 'La Place de la Mairie (Lagnes), la partenza ufficiale',
      start: 'Parti dalla Place de la Mairie a Lagnes, la partenza indicata dalla pagina; parcheggia lì o nel parcheggio dell’Allée des Tilleuls lì accanto.',
      sequence: 'Dalla Place de la Mairie esci dal paese arroccato di Lagnes per un breve tratto di strada, attento alle auto. Poi segui i segnavia gialli PR su verso nord-est nei Monts de Vaucluse, su sentieri sassosi tra gariga e boschi di cedri. La parte alta dell’anello tocca la Tête du Soldat e segue un tratto del Mur de la Peste, il muro in pietra a secco costruito contro la peste. L’anello gira poi a est e torna verso sud-ovest oltre vecchi terrazzamenti, con ampie vedute, fino a Lagnes.',
      switches: 'Fuori da Lagnes sulla strada dalla Place de la Mairie; su verso nord-est per sentieri sassosi tra gariga e cedri; Tête du Soldat; lungo il Mur de la Peste; a est, poi ritorno verso sud-ovest oltre i terrazzamenti; giù fino alla Place de la Mairie.',
      hazards: [
        FIRE['84'][1],
        HEAT[1],
        'Il sentiero è sassoso, come avverte la pagina: metti buone scarpe e controlla le zampe del cane',
        'Il percorso inizia con un tratto sulla strada fuori da Lagnes: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },

  // ───────────────────────── vg6718953 Lioux
  {
    id: 'provence-falaise-de-la-madeleine-lioux',
    key: 'vg6718953',
    name: 'Falaise de la Madeleine loop from Lioux',
    slug: 'falaise-de-la-madeleine-loop-from-lioux',
    itName: 'Anello della Falaise de la Madeleine da Lioux',
    gloss: 'a loop from the hamlet of La Combe at Lioux up onto the long limestone cliff of the Madeleine, along its edge over broken limestone and back down through the combes',
    pageName: 'LIOUX - Falaise de la Madeleine',
    page: 'https://www.provenceguide.com/equipements/luberon/lioux-falaise-de-la-madeleine/provence-6718953-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking hameau de la Combe, Lioux · Boucle · Distance : 7 km · Dénivelé : +310 m · Durée : 2h30 · Difficulté : Difficile',
    area: 'Hameau de la Combe – Falaise de la Madeleine (Lioux)',
    km1: 7.2,
    distance: 7.2,
    elevation: 310,
    hours: '2.5',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): one of the Parc naturel régional du Luberon’s own selected walks, published by the agency, with a quote from a trainee of the network of regional nature parks of the Région Sud. A loop from the car park at the hamlet of La Combe (Lioux’s “village bas”) on the D60a; the published 7 km, 310 m and 2h30 cover the whole walk (measured on the board’s GPX: 7.24 km, 259 m), so km1 uses the measured 7.2 km; the page gives 7 km. Commune: Lioux (Vaucluse). Park: Parc naturel régional du Luberon. ' + LUB_COMMENT(18) + ' Roads, as the page gives them: the car park is on the edge of the D60a; the page names no road stretch on the walk. Between its points 2 and 4 the page asks for “vigilance extrême” on the path that runs along the cliff edge, with a hole shaped like a shaft at the edge of the drop close to the path, warns of rocky, broken limestone (lapiaz) underfoot and of many side paths; it does not call the path aérien or vertiginous and names no hands-on passage. No flocks or pastoral zone in the page text. Dog rule: none on the page.',
    startLabel: 'The car park at the hamlet of La Combe on the D60a (Lioux), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the edge of the D60a at the end of the hamlet of La Combe, Lioux’s lower village, the page’s start.',
      sequence: 'From the car park at La Combe, follow the yellow PR waymarks south out of the hamlet, then up east and north-east onto the top of the Falaise de la Madeleine, the long limestone cliff above Lioux. The path then runs along the cliff edge: keep well back, as the page warns of a shaft-like hole at the edge of the drop close to the path. Underfoot is broken, rocky limestone (lapiaz), and many side paths branch off, so watch the waymarks closely. The loop then turns back south down through the combes and ravines to La Combe.',
      switches: 'South out of La Combe; up east and north-east onto the Falaise de la Madeleine; along the cliff edge, well back from the drop, over the lapiaz; follow the waymarks past the many side paths; back south down the combes to the car park.'
    },
    routeNumbers: 'From the car park at La Combe, follow the yellow PR waymarks south, then up east onto the Falaise de la Madeleine, along the cliff top and back down south to the hamlet, as the Luberon park describes it.',
    shapeNote: 'A loop from La Combe at Lioux up onto the Falaise de la Madeleine, along its edge and back down through the combes, as the board publishes it (7 km, 310 m of climb, 2:30 h).',
    elevationText: 'Official 7 km loop, 310 m of climb, 2 h 30, Difficile, between 279 m and 540 m (Vaucluse Provence Attractivité, walk page on provenceguide.com; Parc naturel régional du Luberon). Measured on the board’s GPX: 7.2 km, 259 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the grey and honey-coloured limestone cliff of the Madeleine above the village of Lioux',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0],
      'For a stretch the path runs along the edge of the cliff, with a shaft-like hole at the edge of the drop close to the path: keep your dog on a short lead and stay well back from the edge',
      'The limestone up top is broken and rocky (lapiaz), with many side paths: watch your step and your dog’s paws, and follow the waymarks closely'
    ],
    terrainType: 'Cliff-top path over broken limestone, combes',
    shadeDesc: 'Little shade: the cliff top and the limestone are open.',
    terrainDesc: 'Massive grey, honey and moss-coloured limestone, twisted combes and ravines, and a long cliff that towers over the little village of Lioux. The path climbs onto the cliff and follows its edge over broken limestone, with wide views, then comes back down through the combes.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on a short lead along the whole cliff-top stretch: the path runs close to the drop. ' + FOSSILS,
    tips: 'Start at the car park at La Combe, Lioux’s lower village: 7.2 km with 310 m of climb, 2 h 30 as the page lists, Difficile. Not for a dog that pulls or roams off the path.',
    desc: 'A loop from Lioux onto the long limestone cliff of the Madeleine, along its edge over broken rock with wide views, and back down through the combes: 7.2 km, 2 h 30 as Vaucluse Provence lists.',
    sources: [
      VPA_SRC('LIOUX - Falaise de la Madeleine', 'Parc naturel régional du Luberon'),
      LUB_SRC
    ],
    links: [...VPA_LINKS('LIOUX - Falaise de la Madeleine', 'https://www.provenceguide.com/equipements/luberon/lioux-falaise-de-la-madeleine/provence-6718953-1.html'), LUB_LINK],
    line: { guidefile: 'provence-11/vg6718953.gpx', km: 7.24, ascent: 259, time: '2:30' },
    it: {
      gloss: 'un anello dalla frazione di La Combe a Lioux su fino alla lunga falesia calcarea della Madeleine, lungo il suo bordo su calcare rotto e ritorno giù per le combe',
      desc: 'Un anello da Lioux sulla lunga falesia calcarea della Madeleine, lungo il suo bordo su roccia rotta con ampie vedute, e ritorno giù per le combe: 7,2 km, 2 h 30 come indica Vaucluse Provence.',
      tips: 'Parti dal parcheggio di La Combe, la parte bassa di Lioux: 7,2 km con 310 m di dislivello, 2 h 30 come indica la pagina, Difficile. Non adatto a un cane che tira o si allontana dal sentiero.',
      terrainType: 'Sentiero in cima alla falesia su calcare rotto, combe',
      shadeDesc: 'Poca ombra: la cima della falesia e il calcare sono aperti.',
      terrainDesc: 'Calcare massiccio grigio, color miele e muschio, combe e burroni tormentati e una lunga falesia che sovrasta il piccolo paese di Lioux. Il sentiero sale sulla falesia e ne segue il bordo su calcare rotto, con ampie vedute, poi torna giù per le combe.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane al guinzaglio corto per tutto il tratto in cima alla falesia: il sentiero passa vicino al vuoto. ' + FOSSILS_IT,
      startLabel: 'Il parcheggio della frazione di La Combe sulla D60a (Lioux), la partenza ufficiale',
      start: 'Parti dal parcheggio sul bordo della D60a alla fine della frazione di La Combe, la parte bassa di Lioux, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio di La Combe segui i segnavia gialli PR verso sud fuori dalla frazione, poi su verso est e nord-est fino in cima alla Falaise de la Madeleine, la lunga falesia calcarea sopra Lioux. Il sentiero corre poi lungo il bordo della falesia: stai ben lontano, perché la pagina avverte di un buco a forma di pozzo sul bordo del vuoto vicino al sentiero. Sotto i piedi c’è calcare rotto e sassoso (lapiaz) e molte deviazioni si staccano dal sentiero, quindi segui con attenzione i segnavia. L’anello torna poi verso sud giù per combe e burroni fino a La Combe.',
      switches: 'A sud fuori da La Combe; su verso est e nord-est sulla Falaise de la Madeleine; lungo il bordo della falesia, ben lontano dal vuoto, sul lapiaz; segui i segnavia oltre le molte deviazioni; ritorno a sud giù per le combe fino al parcheggio.',
      hazards: [
        FIRE['84'][1],
        HEAT[1],
        'Per un tratto il sentiero corre sul bordo della falesia, con un buco a forma di pozzo sul bordo del vuoto vicino al sentiero: tieni il cane al guinzaglio corto e stai ben lontano dal bordo',
        'In alto il calcare è rotto e sassoso (lapiaz), con molte deviazioni: guarda dove metti i piedi e le zampe del cane, e segui con attenzione i segnavia'
      ]
    }
  },

  // ───────────────────────── vg6806177 Aurel (measured figures)
  {
    id: 'provence-sources-du-riou-aurel',
    key: 'vg6806177',
    name: 'Sources du Riou loop from Aurel',
    slug: 'sources-du-riou-loop-from-aurel',
    itName: 'Anello delle Sources du Riou da Aurel',
    gloss: 'a loop from the perched village of Aurel west and north-west past lavender fields and a botanical trail to the springs of the Riou stream, and back through a scree slope and pine woods',
    pageName: 'AUREL - Les sources du Riou',
    page: 'https://www.provenceguide.com/equipements/mont-ventoux/aurel-les-sources-du-riou/provence-6806177-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Place de la Mairie, Aurel · Boucle · Distance : 7 km · Dénivelé : +268 m · Durée : 3h · Difficulté : Facile',
    area: 'Place de la Mairie – sentier botanique – sources du Riou (Aurel)',
    km1: 8.4,
    distance: 8.4,
    elevation: 306,
    hours: '3',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): a loop from the Place de la Mairie in Aurel, with the Parc naturel régional du Mont-Ventoux as the page’s contact and a quote from the director of the Office de Tourisme Intercommunal Ventoux Sud. The page gives 7 km, 268 m and 3h, but the board’s own GPX measures 8.43 km (20% more) and 306 m, so the walk uses the measured figures: 8.4 km, 306 m, 3:00 h (the measured time matches the page’s 3h). Commune: Aurel (Vaucluse). Park: Parc naturel régional du Mont-Ventoux. Protected areas: none given. Roads, as the page gives them: two crossings of the D942 (at its points 4 and 5: “prudence lors de la traversée de la D942”); the quote says the walk alternates paths and tracks. The page says to walk round any flock and follow the rules with protection dogs (“chiens de protection”): patou line. It also asks walkers not to pick plants on the botanical trail or lavender in the fields, and to wear bright colours in the hunting season. No dog rule on the page.',
    startLabel: 'The Place de la Mairie (Aurel), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Place de la Mairie in Aurel, where you can park, the page’s start.',
      sequence: 'From the Place de la Mairie, leave the perched village of Aurel and follow the yellow PR waymarks west, then north-west, on paths and tracks past lavender fields and along a botanical trail with the local trees and shrubs named, to the springs of the Riou, a small stream that runs dry in summer. The loop crosses the D942 twice: take care each time. On the way you pass a scree slope, where the page’s author saw mouflons, before entering pine woods; the loop then comes back south-east to Aurel.',
      switches: 'West out of Aurel from the Place de la Mairie; north-west past lavender fields and along the botanical trail; to the springs of the Riou; across the D942 twice with care; past the scree slope into the pine woods; back south-east to Aurel.'
    },
    routeNumbers: 'From the Place de la Mairie, follow the yellow PR waymarks west out of Aurel, then north-west to the springs of the Riou, across the D942 and back south-east through the pine woods to the village.',
    shapeNote: 'A loop from Aurel west and north-west to the springs of the Riou and back through scree and pine woods; the stored figures are measured on the board’s GPX (8.4 km, 306 m of climb, 3:00 h).',
    elevationText: 'Measured on the board’s GPX: 8.4 km loop, 306 m of climb, about 3:00 h, between 692 m and 841 m. The page gives 7 km, 268 m, 3 h, Facile, between 682 m and 785 m (Vaucluse Provence Attractivité, walk page on provenceguide.com). The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the perched village of Aurel above flowering lavender fields in July',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT_SHADED[0],
      PATOU[0],
      'The loop crosses the D942 twice: keep your dog on a short lead and cross with care'
    ],
    terrainType: 'Paths and tracks through fields, scree and pine woods',
    shadeDesc: 'Many stretches in pine woods; the lavender fields are open.',
    terrainDesc: 'Varied country below the perched village of Aurel: paths and tracks alternate, past lavender fields that flower in July and a botanical trail, to the springs of the little Riou. A scree slope, where mouflons can sometimes be seen, leads into pine woods.',
    waterDesc: 'The Riou is a small stream that runs dry in summer, as the page says; no drinking-water point is given. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a lead in the lavender fields and on the botanical trail, where nothing may be picked, and close to you on the scree, where wild mouflons live.',
    tips: 'Start on the Place de la Mairie in Aurel: 8.4 km with 306 m of climb, about 3 h (measured; the page says 7 km, 268 m, 3 h, Facile). July is lavender time; in the hunting season wear bright colours.',
    desc: 'A loop from the perched village of Aurel past lavender fields and a botanical trail to the springs of the Riou and back through scree and pine woods: 8.4 km, about 3 h as measured on the Vaucluse Provence line.',
    sources: [
      VPA_SRC('AUREL - Les sources du Riou', 'Parc naturel régional du Mont-Ventoux, Office de Tourisme Intercommunal Ventoux Sud'),
      'Figures measured on the board’s GPX (Terrarium elevation model): 8.43 km, 306 m of climb'
    ],
    links: VPA_LINKS('AUREL - Les sources du Riou', 'https://www.provenceguide.com/equipements/mont-ventoux/aurel-les-sources-du-riou/provence-6806177-1.html'),
    line: { guidefile: 'provence-11/vg6806177.gpx', km: 8.43, ascent: 306, time: '3:00' },
    it: {
      gloss: 'un anello dal paese arroccato di Aurel verso ovest e nord-ovest oltre campi di lavanda e un sentiero botanico fino alle sorgenti del torrente Riou, e ritorno per una pietraia e boschi di pini',
      desc: 'Un anello dal paese arroccato di Aurel oltre campi di lavanda e un sentiero botanico fino alle sorgenti del Riou, e ritorno per una pietraia e boschi di pini: 8,4 km, circa 3 h misurati sulla traccia di Vaucluse Provence.',
      tips: 'Parti dalla Place de la Mairie ad Aurel: 8,4 km con 306 m di dislivello, circa 3 h (misurati; la pagina indica 7 km, 268 m, 3 h, Facile). Luglio è il mese della lavanda; durante la stagione di caccia vesti colori vivaci.',
      terrainType: 'Sentieri e strade sterrate tra campi, pietraie e boschi di pini',
      shadeDesc: 'Molti tratti nei boschi di pini; i campi di lavanda sono aperti.',
      terrainDesc: 'Paesaggio vario sotto il paese arroccato di Aurel: sentieri e sterrate si alternano, oltre campi di lavanda che fioriscono a luglio e un sentiero botanico, fino alle sorgenti del piccolo Riou. Una pietraia, dove a volte si vedono mufloni, porta nei boschi di pini.',
      waterDesc: 'Il Riou è un piccolo torrente che d’estate è in secca, come dice la pagina; non è indicato nessun punto d’acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio nei campi di lavanda e sul sentiero botanico, dove non si raccoglie nulla, e vicino a te sulla pietraia, dove vivono mufloni selvatici.',
      startLabel: 'La Place de la Mairie (Aurel), la partenza ufficiale',
      start: 'Parti dalla Place de la Mairie ad Aurel, dove puoi parcheggiare, la partenza indicata dalla pagina.',
      sequence: 'Dalla Place de la Mairie lascia il paese arroccato di Aurel e segui i segnavia gialli PR verso ovest, poi nord-ovest, su sentieri e sterrate oltre campi di lavanda e lungo un sentiero botanico con alberi e arbusti del posto, fino alle sorgenti del Riou, un piccolo torrente che d’estate è in secca. L’anello attraversa due volte la D942: fai attenzione ogni volta. Lungo la via passi una pietraia, dove l’autrice della pagina ha visto dei mufloni, prima di entrare nei boschi di pini; poi l’anello torna verso sud-est ad Aurel.',
      switches: 'A ovest fuori da Aurel dalla Place de la Mairie; a nord-ovest oltre i campi di lavanda e lungo il sentiero botanico; fino alle sorgenti del Riou; due volte attraverso la D942 con prudenza; oltre la pietraia nei boschi di pini; ritorno a sud-est ad Aurel.',
      hazards: [
        FIRE['84'][1],
        HEAT_SHADED[1],
        PATOU[1],
        'L’anello attraversa due volte la D942: tieni il cane al guinzaglio corto e attraversa con prudenza'
      ]
    }
  },

  // ───────────────────────── vg6806252 Mormoiron
  {
    id: 'provence-gypse-mormoiron',
    key: 'vg6806252',
    name: 'Le Gypse loop from Mormoiron',
    slug: 'le-gypse-loop-from-mormoiron',
    itName: 'Anello Le Gypse da Mormoiron',
    gloss: 'a short loop from Mormoiron through cherry orchards, vines and olive groves into a Scots pine wood with views to the Dentelles de Montmirail, and back with Mont Ventoux ahead',
    pageName: 'MORMOIRON – Le gypse',
    page: 'https://www.provenceguide.com/equipements/mont-ventoux/mormoiron-le-gypse/provence-6806252-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Mormoiron - Parking du chemin de Ratoneau · Boucle · Distance : 4 km · Dénivelé : +147 m · Durée : 2h · Difficulté : Facile',
    area: 'Parking du chemin de Ratoneau – pine wood west of the village (Mormoiron)',
    km1: 4.3,
    distance: 4.3,
    elevation: 147,
    hours: '2',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): a loop from the car park on the chemin de Ratoneau in Mormoiron, with the Parc naturel régional du Mont-Ventoux as the page’s contact and a quote from the Office de Tourisme Intercommunal Ventoux Sud. The published 4 km, 147 m and 2h cover the whole walk (measured on the board’s GPX: 4.30 km, 116 m), so km1 uses the measured 4.3 km; the page gives 4 km. Commune: Mormoiron (Vaucluse). Park: Parc naturel régional du Mont-Ventoux. Protected areas: none given. Roads, as the page gives them: none named; the walk runs between cherry orchards, vineyards and olive groves and through a Scots pine wood. The page says to walk round any flock and follow the rules with protection dogs (“chiens de protection”): patou line. It asks walkers not to pick anything and to wear bright colours in the hunting season. No dog rule on the page.',
    startLabel: 'The car park on the chemin de Ratoneau (Mormoiron), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the chemin de Ratoneau in Mormoiron, the page’s start.',
      sequence: 'From the car park on the chemin de Ratoneau, follow the yellow PR waymarks south-west out of Mormoiron between cherry orchards, vineyards and old olive trees with gnarled trunks. The path turns west into a fragrant Scots pine wood, with viewpoints over the vineyards to the Dentelles de Montmirail. The loop then bends north and back east; near the end there is a wide view of Mont Ventoux and Mormoiron before you return to the car park.',
      switches: 'South-west out of Mormoiron from the chemin de Ratoneau; between cherry orchards, vines and olive trees; west into the Scots pine wood and its viewpoints; north and back east, with Mont Ventoux ahead; back to the car park.'
    },
    routeNumbers: 'From the car park on the chemin de Ratoneau, follow the yellow PR waymarks south-west out of Mormoiron, then west through the pine wood and back east to the car park.',
    shapeNote: 'A short loop from Mormoiron through orchards and a pine wood with views and back, as the board publishes it (4 km, 147 m of climb, 2:00 h).',
    elevationText: 'Official 4 km loop, 147 m of climb, 2 h, Facile, between 240 m and 342 m (Vaucluse Provence Attractivité, walk page on provenceguide.com). Measured on the board’s GPX: 4.3 km, 116 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the view from the pine wood over the vineyards towards the Dentelles de Montmirail, or Mont Ventoux above Mormoiron',
    shade: 0,
    heat: 'high',
    hazards: [FIRE['84'][0], HEAT[0], PATOU[0]],
    terrainType: 'Paths and tracks among orchards, vines and pines',
    shadeDesc: 'Shade in the Scots pine wood; the orchards, vines and olive groves are open.',
    terrainDesc: 'Small hills west of Mormoiron: the path runs between cherry orchards, vineyards and olive trees with gnarled trunks, then through a fragrant Scots pine wood with views over the vineyards to the Dentelles de Montmirail. The last stretch looks out over Mont Ventoux and the village.',
    waterDesc: NO_WATER,
    dogNotes: 'The loop runs between orchards and vines: keep your dog out of the crops and close to you, as the page asks walkers not to pick anything.',
    tips: 'Start at the car park on the chemin de Ratoneau in Mormoiron: 4.3 km with 147 m of climb, 2 h as the page lists, Facile. In the hunting season wear bright colours.',
    desc: 'A short loop from Mormoiron between cherry orchards, vines and olive trees and through a Scots pine wood, with views to the Dentelles de Montmirail and Mont Ventoux: 4.3 km, 2 h as Vaucluse Provence lists.',
    sources: [
      VPA_SRC('MORMOIRON – Le gypse', 'Parc naturel régional du Mont-Ventoux, Office de Tourisme Intercommunal Ventoux Sud')
    ],
    links: VPA_LINKS('MORMOIRON – Le gypse', 'https://www.provenceguide.com/equipements/mont-ventoux/mormoiron-le-gypse/provence-6806252-1.html'),
    line: { guidefile: 'provence-11/vg6806252.gpx', km: 4.3, ascent: 116, time: '2:00' },
    it: {
      gloss: 'un breve anello da Mormoiron tra ciliegeti, vigne e ulivi fino a un bosco di pini silvestri con vista sulle Dentelles de Montmirail, e ritorno con il Mont Ventoux davanti',
      desc: 'Un breve anello da Mormoiron tra ciliegeti, vigne e ulivi e dentro un bosco di pini silvestri, con vista sulle Dentelles de Montmirail e sul Mont Ventoux: 4,3 km, 2 h come indica Vaucluse Provence.',
      tips: 'Parti dal parcheggio del chemin de Ratoneau a Mormoiron: 4,3 km con 147 m di dislivello, 2 h come indica la pagina, Facile. Durante la stagione di caccia vesti colori vivaci.',
      terrainType: 'Sentieri e sterrate tra frutteti, vigne e pini',
      shadeDesc: 'Ombra nel bosco di pini silvestri; ciliegeti, vigne e uliveti sono aperti.',
      terrainDesc: 'Piccole colline a ovest di Mormoiron: il sentiero passa tra ciliegeti, vigne e ulivi dai tronchi nodosi, poi in un profumato bosco di pini silvestri con vista sulle vigne fino alle Dentelles de Montmirail. L’ultimo tratto guarda sul Mont Ventoux e sul paese.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'L’anello passa tra frutteti e vigne: tieni il cane fuori dalle colture e vicino a te, perché la pagina chiede di non raccogliere nulla.',
      startLabel: 'Il parcheggio del chemin de Ratoneau (Mormoiron), la partenza ufficiale',
      start: 'Parti dal parcheggio del chemin de Ratoneau a Mormoiron, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio del chemin de Ratoneau segui i segnavia gialli PR verso sud-ovest fuori da Mormoiron, tra ciliegeti, vigne e vecchi ulivi dai tronchi nodosi. Il sentiero gira a ovest in un profumato bosco di pini silvestri, con punti panoramici sulle vigne fino alle Dentelles de Montmirail. L’anello piega poi a nord e torna verso est; verso la fine c’è un’ampia vista sul Mont Ventoux e su Mormoiron prima di rientrare al parcheggio.',
      switches: 'A sud-ovest fuori da Mormoiron dal chemin de Ratoneau; tra ciliegeti, vigne e ulivi; a ovest nel bosco di pini silvestri e ai suoi punti panoramici; a nord e ritorno verso est, con il Mont Ventoux davanti; rientro al parcheggio.',
      hazards: [FIRE['84'][1], HEAT[1], PATOU[1]]
    }
  },

  // ───────────────────────── vg6806317 Saint-Léger-du-Ventoux (out-and-back)
  {
    id: 'provence-toulourenc-saint-leger-du-ventoux',
    key: 'vg6806317',
    name: 'Toulourenc valley heritage path from Saint-Léger-du-Ventoux',
    slug: 'toulourenc-valley-heritage-path-from-saint-leger-du-ventoux',
    itName: 'Sentiero del patrimonio della valle del Toulourenc da Saint-Léger-du-Ventoux',
    gloss: 'a there-and-back walk from the Chanteperdrix forest house at Saint-Léger-du-Ventoux east along the Toulourenc valley, with information panels on its geology and history',
    pageName: 'ST-LEGER-DU-VENTOUX - Patrimoine géologique et historique',
    page: 'https://www.provenceguide.com/equipements/mont-ventoux/st-leger-du-ventoux-patrimoine-geologique-et-historique/provence-6806317-1.html',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Parking Maison forestière Chanteperdrix, St-Léger-du-Ventoux · Aller-retour · Distance : 8 km · Dénivelé : +426 m · Durée : 3h · Difficulté : Intermédiaire',
    area: 'Maison forestière de Chanteperdrix – vallée du Toulourenc (Saint-Léger-du-Ventoux)',
    km1: 8.3,
    distance: 8.3,
    elevation: 426,
    hours: '3',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): a there-and-back walk (Aller-retour) from the car park of the Maison forestière de Chanteperdrix at Saint-Léger-du-Ventoux, with the Parc naturel régional du Mont-Ventoux as the page’s contact. The published 8 km, 426 m and 3h cover the whole walk out and back (measured on the board’s GPX: 8.30 km, 394 m; the line goes out about 4.15 km and comes back the same way), so km1 uses the measured 8.3 km; the page gives 8 km. The visitor quote on the page says 350 m of climb; the page’s own figure of 426 m matches the measured line better (394 m) and is the one used. Commune: Saint-Léger-du-Ventoux (Vaucluse). Park: Parc naturel régional du Mont-Ventoux. Protected areas: none given. Roads, as the page gives them: the car park is just off the D40 after the bridge; no road stretch is named on the walk. A heritage trail on the geology and history of the Toulourenc valley with information panels along the way, in the hills of the valley, not a village stroll. The page says to walk round any flock and follow the rules with protection dogs (“chiens de protection”): patou line. It asks walkers not to pick anything and to wear bright colours in the hunting season. No dog rule on the page.',
    startLabel: 'The car park of the Maison forestière de Chanteperdrix (Saint-Léger-du-Ventoux), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of the Maison forestière de Chanteperdrix: from Saint-Léger-du-Ventoux take the D40 towards Sault and turn right into the car park just after the bridge, the page’s start.',
      sequence: 'From the car park of the Maison forestière de Chanteperdrix, follow the yellow PR waymarks east along the Toulourenc valley. The path climbs above the valley to viewpoints, with information panels along the way on the valley’s geology and history. At the far end, about 4 km out, turn round and come back the same way to the car park.',
      switches: 'East from the Chanteperdrix car park along the Toulourenc valley; up to the viewpoints past the information panels; turn round about 4 km out; back the same way.'
    },
    routeNumbers: 'From the car park of the Maison forestière de Chanteperdrix, follow the yellow PR waymarks east along the Toulourenc valley past the information panels, then back the same way to the car park.',
    shapeNote: 'A there-and-back walk from Chanteperdrix east along the Toulourenc valley and back the same way, as the board publishes it (8 km, 426 m of climb, 3:00 h).',
    elevationText: 'Official 8 km there and back, 426 m of climb, 3 h, Intermédiaire, between 400 m and 700 m (Vaucluse Provence Attractivité, walk page on provenceguide.com). Measured on the board’s GPX: 8.3 km, 394 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the Toulourenc valley below the north face of Mont Ventoux from a viewpoint on the path',
    shade: 0,
    heat: 'high',
    hazards: [FIRE['84'][0], HEAT[0], PATOU[0]],
    terrainType: 'Valley-side paths with a steady climb',
    shadeDesc: 'The page gives no detail on shade; expect open stretches at the viewpoints.',
    terrainDesc: 'A heritage path in the Toulourenc valley: it climbs some 400 m in all to fine viewpoints, with information panels along the way on the valley’s rocks and history, and comes back the same way.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog close near the car park by the D40 at the start and end.',
    tips: 'Start at the car park of the Maison forestière de Chanteperdrix, off the D40 just after the bridge: 8.3 km there and back with 426 m of climb, 3 h as the page lists, Intermédiaire. In the hunting season wear bright colours.',
    desc: 'A there-and-back walk from Saint-Léger-du-Ventoux up the side of the Toulourenc valley to fine viewpoints, past panels on its geology and history: 8.3 km, 3 h as Vaucluse Provence lists.',
    sources: [
      VPA_SRC('ST-LEGER-DU-VENTOUX - Patrimoine géologique et historique', 'Parc naturel régional du Mont-Ventoux')
    ],
    links: VPA_LINKS('ST-LEGER-DU-VENTOUX - Patrimoine géologique et historique', 'https://www.provenceguide.com/equipements/mont-ventoux/st-leger-du-ventoux-patrimoine-geologique-et-historique/provence-6806317-1.html'),
    line: { guidefile: 'provence-11/vg6806317.gpx', km: 8.3, ascent: 394, time: '3:00' },
    it: {
      gloss: 'un’andata e ritorno dalla casa forestale di Chanteperdrix a Saint-Léger-du-Ventoux verso est lungo la valle del Toulourenc, con pannelli sulla sua geologia e storia',
      desc: 'Un’andata e ritorno da Saint-Léger-du-Ventoux su per il fianco della valle del Toulourenc fino a bei punti panoramici, oltre pannelli sulla sua geologia e storia: 8,3 km, 3 h come indica Vaucluse Provence.',
      tips: 'Parti dal parcheggio della Maison forestière de Chanteperdrix, sulla D40 subito dopo il ponte: 8,3 km andata e ritorno con 426 m di dislivello, 3 h come indica la pagina, Intermédiaire. Durante la stagione di caccia vesti colori vivaci.',
      terrainType: 'Sentieri sul fianco della valle con una salita costante',
      shadeDesc: 'La pagina non dà dettagli sull’ombra; aspettati tratti aperti ai punti panoramici.',
      terrainDesc: 'Un sentiero del patrimonio nella valle del Toulourenc: sale in tutto circa 400 m fino a bei punti panoramici, con pannelli lungo la via sulle rocce e sulla storia della valle, e torna per la stessa strada.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane vicino accanto al parcheggio sulla D40, all’inizio e alla fine.',
      startLabel: 'Il parcheggio della Maison forestière de Chanteperdrix (Saint-Léger-du-Ventoux), la partenza ufficiale',
      start: 'Parti dal parcheggio della Maison forestière de Chanteperdrix: da Saint-Léger-du-Ventoux prendi la D40 verso Sault e gira a destra nel parcheggio subito dopo il ponte, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio della Maison forestière de Chanteperdrix segui i segnavia gialli PR verso est lungo la valle del Toulourenc. Il sentiero sale sopra la valle fino ai punti panoramici, con pannelli lungo la via sulla geologia e sulla storia della valle. Al punto più lontano, a circa 4 km, torna indietro per la stessa strada fino al parcheggio.',
      switches: 'A est dal parcheggio di Chanteperdrix lungo la valle del Toulourenc; su fino ai punti panoramici oltre i pannelli; inversione a circa 4 km; ritorno per la stessa strada.',
      hazards: [FIRE['84'][1], HEAT[1], PATOU[1]]
    }
  },

  // ───────────────────────── vg7497719 Roussillon (measured figures)
  {
    id: 'provence-bois-saint-jean-roussillon',
    key: 'vg7497719',
    name: 'Bois Saint-Jean loop from the Écomusée de l’ocre, Roussillon',
    slug: 'bois-saint-jean-loop-from-the-ecomusee-de-l-ocre-roussillon',
    itName: 'Anello del Bois Saint-Jean dall’Écomusée de l’ocre, Roussillon',
    gloss: 'a loop from the Écomusée de l’ocre at Roussillon south-east into the ochre sands and pine woods of the Bois Saint-Jean, with views over the Calavon plain to the Luberon, and back',
    pageName: 'ROUSSILLON - Balade du Bois Saint Jean',
    page: 'https://www.provenceguide.com/equipements/luberon/roussillon-balade-du-bois-saint-jean/provence-7497719-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Ecomusée de l’ocre, à Roussillon · Boucle · Distance : 6 km · Dénivelé : +130 m · Durée : 2h · Difficulté : Facile',
    area: 'Écomusée de l’ocre – Bois Saint-Jean (Roussillon)',
    km1: 6.2,
    distance: 6.2,
    elevation: 76,
    hours: '1.75',
    comment: 'Vaucluse Provence Attractivité walk page (Apidae): a loop from the Écomusée de l’ocre at Roussillon, with the Parc naturel régional du Luberon as the page’s contact and a quote from the Office de tourisme Pays d’Apt Luberon. The page gives 6 km, 130 m and 2h; the board’s own GPX measures 6.23 km but only 76 m of climb (42% less), so the walk uses the measured figures: 6.2 km, 76 m, about 1:45 h. Commune: Roussillon (Vaucluse). Park: Parc naturel régional du Luberon. ' + LUB_COMMENT(50) + ' Roads, as the page gives them: 100 m of the route d’Apt (D104) at the start and the end (“prudence à la circulation”), and a narrow road with traffic between its points 3 and 4 (length not given); the rest is paths and tracks in the woods. Waymarking: GRP (red and yellow) and PR (yellow), as the page says. The page asks walkers to keep to the marked paths (the ochre sands erode easily), to stay back from the ochre cliffs, whose edges can be undercut, and to take nothing (plants, ochre). The page suggests visiting the old Mathieu ochre works after the walk: an onward visit, not a variant. No flocks or pastoral zone in the page text. Dog rule: none on the page.',
    startLabel: 'The car park of the Écomusée de l’ocre on the D104 (Roussillon), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of the Écomusée de l’ocre, 1.5 km from Roussillon on the D104 towards Apt, the page’s start.',
      sequence: 'From the car park of the Écomusée de l’ocre, walk 100 m along the route d’Apt (D104) with care, then follow the GRP (red and yellow) and PR (yellow) waymarks south-east into the Bois Saint-Jean. The paths wind through ochre sands and woods of Scots and maritime pine, heather and cistus, with views over the Calavon plain and its vineyards to the perched villages and the Luberon. The loop turns east and comes back west; on the way round a stretch follows a narrow road with traffic. The last 100 m are again on the D104, back to the Écomusée.',
      switches: '100 m along the D104 from the Écomusée car park; south-east on the GRP and PR waymarks into the Bois Saint-Jean; through ochre sands and pine woods with views of the Luberon; east, then back west, including a stretch of narrow road; 100 m on the D104 back to the car park.'
    },
    routeNumbers: 'From the car park of the Écomusée de l’ocre, walk 100 m along the D104, then follow the GRP (red and yellow) and PR (yellow) waymarks south-east into the Bois Saint-Jean and round back to the Écomusée, as the page describes it.',
    shapeNote: 'A loop from the Écomusée de l’ocre through the ochre sands and pine woods of the Bois Saint-Jean and back; the stored figures are measured on the board’s GPX (6.2 km, 76 m of climb, 1:45 h).',
    elevationText: 'Measured on the board’s GPX: 6.2 km loop, 76 m of climb, about 1:45 h, between 234 m and 299 m. The page gives 6 km, 130 m, 2 h, Facile, between 229 m and 297 m (Vaucluse Provence Attractivité, walk page on provenceguide.com). The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the flame-coloured ochre sands among the pines of the Bois Saint-Jean',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0],
      'The walk uses 100 m of the D104 at the start and the end, and a narrow road with traffic on the way round: keep your dog on a short lead there',
      'Stay back from the ochre cliffs: the page warns that their edges can be undercut and crumbly'
    ],
    terrainType: 'Sandy ochre paths and pine woods',
    shadeDesc: 'Shade in the pine woods; the ochre sands and viewpoints are open.',
    terrainDesc: 'A quiet loop in the ochre country of the Luberon, away from the busy Sentier des ocres: flame-coloured ochre sands, Scots and maritime pines, heather and cistus, with views over the Calavon plain, its vineyards and perched villages, to the Luberon.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on the marked paths and out of the ochre sands, which erode easily, and away from the cliff edges. ' + FOSSILS,
    tips: 'Start at the car park of the Écomusée de l’ocre on the D104: 6.2 km with 76 m of climb, about 1 h 45 (measured; the page says 6 km, 130 m, 2 h, Facile). Zou! line 917 from Apt stops at the Conservatoire des ocres.',
    desc: 'A quiet loop from the Écomusée de l’ocre at Roussillon through ochre sands and pine woods, with views over the Calavon plain to the Luberon: 6.2 km, about 1 h 45 as measured on the Vaucluse Provence line.',
    sources: [
      VPA_SRC('ROUSSILLON - Balade du Bois Saint Jean', 'Parc naturel régional du Luberon, Office de tourisme Pays d’Apt Luberon'),
      'Figures measured on the board’s GPX (Terrarium elevation model): 6.23 km, 76 m of climb',
      LUB_SRC
    ],
    links: [...VPA_LINKS('ROUSSILLON - Balade du Bois Saint Jean', 'https://www.provenceguide.com/equipements/luberon/roussillon-balade-du-bois-saint-jean/provence-7497719-1.html'), LUB_LINK],
    line: { guidefile: 'provence-11/vg7497719.gpx', km: 6.23, ascent: 76, time: '1:45' },
    it: {
      gloss: 'un anello dall’Écomusée de l’ocre a Roussillon verso sud-est tra le sabbie ocra e le pinete del Bois Saint-Jean, con vista sulla piana del Calavon fino al Luberon, e ritorno',
      desc: 'Un anello tranquillo dall’Écomusée de l’ocre a Roussillon tra sabbie ocra e pinete, con vista sulla piana del Calavon fino al Luberon: 6,2 km, circa 1 h 45 misurati sulla traccia di Vaucluse Provence.',
      tips: 'Parti dal parcheggio dell’Écomusée de l’ocre sulla D104: 6,2 km con 76 m di dislivello, circa 1 h 45 (misurati; la pagina indica 6 km, 130 m, 2 h, Facile). La linea Zou! 917 da Apt ferma al Conservatoire des ocres.',
      terrainType: 'Sentieri sabbiosi nell’ocra e pinete',
      shadeDesc: 'Ombra nelle pinete; le sabbie ocra e i punti panoramici sono aperti.',
      terrainDesc: 'Un anello tranquillo nella terra dell’ocra del Luberon, lontano dal frequentato Sentier des ocres: sabbie ocra color fiamma, pini silvestri e marittimi, erica e cisti, con vista sulla piana del Calavon, le sue vigne e i paesi arroccati, fino al Luberon.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane sui sentieri segnati e fuori dalle sabbie ocra, che si erodono facilmente, e lontano dal bordo delle falesie. ' + FOSSILS_IT,
      startLabel: 'Il parcheggio dell’Écomusée de l’ocre sulla D104 (Roussillon), la partenza ufficiale',
      start: 'Parti dal parcheggio dell’Écomusée de l’ocre, a 1,5 km da Roussillon sulla D104 in direzione di Apt, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio dell’Écomusée de l’ocre percorri con prudenza 100 m della route d’Apt (D104), poi segui i segnavia GRP (rosso e giallo) e PR (giallo) verso sud-est nel Bois Saint-Jean. I sentieri si snodano tra sabbie ocra e boschi di pini silvestri e marittimi, erica e cisti, con vista sulla piana del Calavon e le sue vigne fino ai paesi arroccati e al Luberon. L’anello gira a est e torna verso ovest; lungo il giro un tratto segue una strada stretta con traffico. Gli ultimi 100 m sono di nuovo sulla D104, fino all’Écomusée.',
      switches: '100 m lungo la D104 dal parcheggio dell’Écomusée; a sud-est sui segnavia GRP e PR nel Bois Saint-Jean; tra sabbie ocra e pinete con vista sul Luberon; a est, poi ritorno a ovest, con un tratto di strada stretta; 100 m sulla D104 fino al parcheggio.',
      hazards: [
        FIRE['84'][1],
        HEAT[1],
        'Il percorso usa 100 m della D104 all’inizio e alla fine e una strada stretta con traffico lungo il giro: lì tieni il cane al guinzaglio corto',
        'Stai lontano dalle falesie d’ocra: la pagina avverte che i loro bordi possono essere scavati e friabili'
      ]
    }
  }
];

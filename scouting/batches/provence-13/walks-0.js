'use strict';
// Provence batch 13 (provence-13), part 0: Golfe de Saint-Tropez tourism office walk pages on golfe-saint-tropez-information.com (17 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const NO_WATER = 'No water point is given by the tourist office on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ufficio del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const GST_SRC = (title, office) => `Golfe de Saint-Tropez tourism office, walk page «${title}» on golfe-saint-tropez-information.com: route, figures, directions and GPX (Apidae, ${office} tourist office)`;
const GST_LINKS = (title, url, pdf) => [
  { label: `Golfe de Saint-Tropez: ${title}`, url },
  ...(pdf ? [{ label: 'Walk sheet (PDF)', url: pdf }] : []),
];

// Dog lines from the walk pages themselves
const CV_LEAD = 'Keep your dog on a lead: the tourist office’s walk page says dogs are accepted on a lead only (“Chiens acceptés en laisse uniquement”). ';
const CV_LEAD_IT = 'Tieni il cane al guinzaglio: la pagina del percorso dell’ufficio del turismo dice che i cani sono ammessi solo al guinzaglio (“Chiens acceptés en laisse uniquement”). ';
const CV_SRC = title => `Golfe de Saint-Tropez tourism office, walk page «${title}», animals: «Chiens acceptés en laisse uniquement»`;

const LARDIER_LEAD = 'Keep your dog on a lead: the walk page says dogs are accepted in the Domaine du Cap Lardier on a lead only (“Les chiens sont acceptés dans le domaine du Cap Lardier, en laisse uniquement”). ';
const LARDIER_LEAD_IT = 'Tieni il cane al guinzaglio: la pagina del percorso dice che i cani sono ammessi nel Domaine du Cap Lardier solo al guinzaglio (“Les chiens sont acceptés dans le domaine du Cap Lardier, en laisse uniquement”). ';
const LARDIER_BEACH = 'On the beaches dogs may only cross, not stay (“Ils ont le droit d’accéder aux plages, si ce n’est que pour traverser”). ';
const LARDIER_BEACH_IT = 'Sulle spiagge i cani possono solo attraversare, non fermarsi (“Ils ont le droit d’accéder aux plages, si ce n’est que pour traverser”). ';
const LARDIER_SRC = title => `Golfe de Saint-Tropez tourism office, walk page «${title}», animals: «Les chiens sont acceptés dans le domaine du Cap Lardier, en laisse uniquement. Ils ont le droit d’accéder aux plages, si ce n’est que pour traverser.»`;

const RAMA_LEAD = 'Keep your dog on a lead: the walk page asks for dogs to be kept on a lead (“Chiens tenus en laisse”). ';
const RAMA_LEAD_IT = 'Tieni il cane al guinzaglio: la pagina del percorso chiede di tenere i cani al guinzaglio (“Chiens tenus en laisse”). ';
const RAMA_SRC = title => `Golfe de Saint-Tropez tourism office, walk page «${title}», animals: «Chiens tenus en laisse»`;

const ESCALET_TITLE = '"Plage de l\'Escalet - Isthme du cap Taillat" - Sentier du littoral - Ramatuelle';

module.exports = [
  // ───────────────────────── Panoramas, La Croix-Valmer (loop)
  {
    id: 'provence-panoramas-la-croix-valmer',
    key: 'gst6086223',
    name: 'Vineyards and GR51 crest loop from La Croix-Valmer',
    slug: 'vineyards-and-gr51-crest-loop-from-la-croix-valmer',
    itName: 'Anello dei vigneti e della cresta del GR51 da La Croix-Valmer',
    gloss: 'a loop from the village of La Croix-Valmer up through the vineyards and the forest to the GR51 on the crest, with views over the Golfe de Saint-Tropez',
    pageName: 'Panoramas',
    page: 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-croix-valmer/panoramas-6086223',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Office de Tourisme, 287 rue Louis Martin, La Croix-Valmer · Boucle · Distance : 8,5 km · Dénivelé : +289 m · Durée : 2 h 15 · Niveau : orange (assez difficile)',
    area: 'La Croix-Valmer village – vignoble – GR51 des crêtes (La Croix-Valmer)',
    km1: 8.5,
    distance: 8.5,
    elevation: 289,
    hours: '2.25',
    comment: 'Golfe de Saint-Tropez tourism office walk page on golfe-saint-tropez-information.com (Apidae, La Croix-Valmer tourist office): a loop from the tourist office in the village up through the vineyards and the forest to the GR51 crest path and back down to the village. The page gives 8.5 km, 289 m and 135 min, orange grade (assez difficile); measured on the board’s GPX 8.52 km and 269 m, within the tolerances, so the page’s figures are used. Commune: La Croix-Valmer (Var), in the partner zone (aire d’adhésion) of the Port-Cros national park, no park rule. Roads, as the page gives them: the Rue Louis Martin and the Rue Frédéric Mistral, village streets, at the start and on the way back to the village; the rest is paths and tracks; no D-road named. A hill walk through vineyards and forest to the crest (high point 310 m) with sea and mountain views; not a village stroll. The page warns of a hard climb and a long steep descent, and that walking in the vineyard is strictly banned. No flocks in the page text. Dog rule: the page says dogs on a lead only.',
    startLabel: 'The tourist office, 287 rue Louis Martin, La Croix-Valmer, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the tourist office in La Croix-Valmer, 287 rue Louis Martin, the page’s start.',
      sequence: 'Walk up the Rue Louis Martin. At the top, take the Rue Frédéric Mistral ahead and to the left, signed “CCE Air France”. About 50 m past the wine estate, take the path climbing on your left. At the small gate, go into the vineyard, turn right and keep along the fence as far as the bank: walking among the vines is strictly banned. Follow the path on your right, a hard climb. At the top, take the track ahead of you. At the junction with the GR51, with a green water tank in front of you, turn left. After the reservoir, turn left, and at the junction 50 m further on turn left again. After a long, steep descent, take the path on the right towards the wine estate and go back into the village.',
      switches: 'Up the Rue Louis Martin; ahead-left on the Rue Frédéric Mistral (“CCE Air France”); left up the path 50 m past the wine estate; through the gate, right along the fence to the bank; right up the steep path; ahead on the track; left on the GR51 at the green water tank; left after the reservoir, left again 50 m on; long steep descent; right on the path to the wine estate and back to the village.'
    },
    routeNumbers: 'From the tourist office, go up the Rue Louis Martin and the Rue Frédéric Mistral, then up the yellow-signed path through the vineyard to the GR51 on the crest, left along it and down back to the village, as the tourist office describes it.',
    shapeNote: 'A loop on a long stem walked both ways, from the village up to the GR51 on the crest and back down past the wine estate, as the board publishes it (8.5 km, 289 m, 2 h 15).',
    elevationText: 'Official 8.5 km loop, 289 m of climb, 2 h 15 (135 min), orange grade (assez difficile), between 90 m and 310 m (Golfe de Saint-Tropez tourism office, walk page on golfe-saint-tropez-information.com). Measured on the board’s GPX: 8.5 km and 269 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the view from the GR51 on the crest above La Croix-Valmer over the vineyards to the Golfe de Saint-Tropez',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The path up from the vineyard is a hard climb and the way down is a long, steep descent: take your time and let your dog set the pace',
      HEAT[0]
    ],
    terrainType: 'Village streets, vineyard edge, forest paths and tracks',
    shadeDesc: 'The page gives no detail on shade; the vineyards are open and the crest part runs through forest.',
    terrainDesc: 'From the village the walk climbs along the edge of the vineyards of La Croix-Valmer, then up a steep path into the forest to the GR51 on the crest. From there the views reach over the Golfe de Saint-Tropez, the sea and the hills, before a long steep track drops back to the vineyards.',
    waterDesc: NO_WATER,
    dogNotes: CV_LEAD + 'Walking among the vines is strictly banned: keep your dog by the fence along the vineyard.',
    tips: 'Start at the tourist office in the village: 8.5 km, 289 m of climb, 2 h 15 as the tourist office lists, orange grade. Best from autumn to spring, early in the day.',
    desc: 'A loop from La Croix-Valmer up through the vineyards and the forest to the GR51 on the crest, with views over the Golfe de Saint-Tropez: 8.5 km, 2 h 15 as the Golfe de Saint-Tropez tourism office lists.',
    sources: [
      GST_SRC('Panoramas', 'La Croix-Valmer'),
      CV_SRC('Panoramas')
    ],
    links: GST_LINKS('Panoramas', 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-croix-valmer/panoramas-6086223', null),
    line: { guidefile: 'provence-13/gst6086223.gpx', km: 8.52, ascent: 289, time: '2:15' },
    it: {
      gloss: 'un anello dal paese di La Croix-Valmer su tra i vigneti e il bosco fino al GR51 sulla cresta, con vista sul Golfe de Saint-Tropez',
      desc: 'Un anello da La Croix-Valmer su tra i vigneti e il bosco fino al GR51 sulla cresta, con vista sul Golfe de Saint-Tropez: 8,5 km, 2 h 15 come indica l’ufficio del turismo del Golfe de Saint-Tropez.',
      tips: 'Parti dall’ufficio del turismo in paese: 8,5 km, 289 m di dislivello, 2 h 15 come indica l’ufficio del turismo, livello arancione. Meglio dall’autunno alla primavera, di buon’ora.',
      terrainType: 'Vie del paese, bordo dei vigneti, sentieri e piste nel bosco',
      shadeDesc: 'La pagina non dice nulla sull’ombra; i vigneti sono aperti e il tratto di cresta passa nel bosco.',
      terrainDesc: 'Dal paese il percorso sale lungo il bordo dei vigneti di La Croix-Valmer, poi per un sentiero ripido nel bosco fino al GR51 sulla cresta. Da lì la vista spazia sul Golfe de Saint-Tropez, sul mare e sulle colline, prima che una lunga pista ripida riporti giù ai vigneti.',
      waterDesc: NO_WATER_IT,
      dogNotes: CV_LEAD_IT + 'È severamente vietato camminare tra le vigne: tieni il cane lungo la recinzione del vigneto.',
      startLabel: 'L’ufficio del turismo, 287 rue Louis Martin, La Croix-Valmer, la partenza ufficiale',
      start: 'Parti dall’ufficio del turismo di La Croix-Valmer, 287 rue Louis Martin, la partenza indicata dalla pagina.',
      sequence: 'Sali per la Rue Louis Martin. In cima prendi la Rue Frédéric Mistral di fronte a sinistra, indicazione “CCE Air France”. Circa 50 m dopo l’azienda vinicola prendi il sentiero che sale a sinistra. Al cancelletto entra nel vigneto, gira a destra e costeggia la recinzione fino alla scarpata: è severamente vietato camminare tra le vigne. Segui il sentiero a destra, una salita impegnativa. In cima prendi la pista di fronte. All’incrocio con il GR51, con una cisterna verde davanti, gira a sinistra. Dopo il serbatoio gira a sinistra e all’incrocio 50 m più avanti ancora a sinistra. Dopo una lunga discesa ripida, riprendi il sentiero a destra verso l’azienda vinicola e rientra in paese.',
      switches: 'Su per la Rue Louis Martin; di fronte a sinistra sulla Rue Frédéric Mistral (“CCE Air France”); a sinistra sul sentiero 50 m dopo l’azienda vinicola; oltre il cancelletto, a destra lungo la recinzione fino alla scarpata; a destra su per il sentiero ripido; dritto sulla pista; a sinistra sul GR51 alla cisterna verde; a sinistra dopo il serbatoio, di nuovo a sinistra 50 m dopo; lunga discesa ripida; a destra sul sentiero verso l’azienda vinicola e ritorno in paese.',
      hazards: [
        FIRE['83'][1],
        'Il sentiero che sale dal vigneto è una salita impegnativa e la discesa è lunga e ripida: prenditela con calma e lascia che sia il cane a dettare il passo',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Les 2 Caps, La Croix-Valmer (loop)
  {
    id: 'provence-les-2-caps-gigaro-la-croix-valmer',
    key: 'gst6086817',
    name: 'Cap Lardier and Cap Taillat loop from the Plage de Gigaro',
    slug: 'cap-lardier-and-cap-taillat-loop-from-the-plage-de-gigaro',
    itName: 'Anello di Cap Lardier e Cap Taillat dalla Plage de Gigaro',
    gloss: 'a loop from the Plage de Gigaro along the coastal path round Cap Lardier to the isthmus of Cap Taillat and back over the forest roads of the Domaine du Cap Lardier',
    pageName: 'Les 2 Caps',
    page: 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-croix-valmer/les-2-caps-6086817',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Plage de Gigaro, entrée du Domaine du Cap Lardier · Boucle · Distance : 14 km · Dénivelé : +700 m · Durée : 5 h · Niveau : rouge (difficile)',
    area: 'Plage de Gigaro – Cap Lardier – Plage de la Briande – isthme du Cap Taillat – La Douane (La Croix-Valmer, Ramatuelle)',
    km1: 14,
    distance: 14,
    elevation: 700,
    hours: '5',
    comment: 'Golfe de Saint-Tropez tourism office walk page on golfe-saint-tropez-information.com (Apidae, La Croix-Valmer tourist office): a loop from the Plage de Gigaro at the entrance of the Domaine du Cap Lardier along the coastal path round Cap Lardier, past the Plage de la Briande and the isthmus of Cap Taillat to the old customs house (La Douane), then back inland on forest roads. The page gives 14 km, 700 m and 300 min, red grade (difficile, “Réservé aux experts/confirmés”); measured on the board’s GPX 13.05 km and 295 m: the km is within 15%, and the page’s climb is kept, as climbs on this up-and-down coast read low on the DEM (the page’s 700 m is used, measured 295 m). Communes: La Croix-Valmer and Ramatuelle (Var), both in the partner zone (aire d’adhésion) of the Port-Cros national park, no park rule. Roads, as the page gives them: the track up from La Douane meets a tarmac road, which you only cross onto the barred Route Forestière de La Tourraque Ouest; the way back is on forest roads (Tourraque Ouest, Brouis) and paths; no D-road. A coastal walk on rocky, sandy paths through pine woods (high point 160 m) with views over the sea and the vineyards; not a village stroll. No flocks in the page text. Dog rule: the page says dogs on a lead only in the Domaine du Cap Lardier, and on the beaches only to cross them.',
    startLabel: 'The Plage de Gigaro at the entrance of the Domaine du Cap Lardier (La Croix-Valmer), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Plage de Gigaro, at the entrance of the Domaine du Cap Lardier in La Croix-Valmer, the page’s start.',
      sequence: 'Follow the yellow waymarks. From the Plage de Gigaro, take the Sentier du Littoral signed “Cap Lardier”. At Cap Lardier, keep on along the path to the Plage de la Briande and the isthmus of Cap Taillat. Carry on along the Sentier du Littoral. At the long building of the old customs house (La Douane), take the track going off to the left and follow it up to the tarmac road. There, take the Route Forestière de La Tourraque Ouest past its white and red barrier. At water tank RTE04 turn left and keep on to water tank CVR02 (don’t go up to the right), where you meet the Route Forestière des Brouis. Turn left on it to the next junction, then right and straight away left, leaving the umbrella pines behind you. Follow the signs “plage de Gigaro” back to the start.',
      switches: 'Yellow waymarks; Sentier du Littoral “Cap Lardier” from the Plage de Gigaro; on round Cap Lardier to the Plage de la Briande and the isthmus of Cap Taillat; on along the coast to La Douane; left up the track to the tarmac road; across onto the Route Forestière de La Tourraque Ouest (white and red barrier); left at tank RTE04 to tank CVR02; left on the Route Forestière des Brouis; right then straight away left past the umbrella pines; “plage de Gigaro” signs back to the start.'
    },
    routeNumbers: 'From the Plage de Gigaro, follow the yellow-waymarked Sentier du Littoral round Cap Lardier to Cap Taillat and La Douane, then up to the forest roads past tanks RTE04 and CVR02 and back along the “plage de Gigaro” signs, as the tourist office describes it.',
    shapeNote: 'A loop along the coast round Cap Lardier to Cap Taillat and back inland on forest roads, as the board publishes it (14 km, 700 m, 5 h).',
    elevationText: 'Official 14 km loop, 700 m of climb, 5 h (300 min), red grade (difficile), between sea level and 160 m (Golfe de Saint-Tropez tourism office, walk page on golfe-saint-tropez-information.com). Measured on the board’s GPX: 13.1 km and 295 m; the page’s climb is kept. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the isthmus of Cap Taillat with its two beaches seen from the coastal path, pines in the foreground',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'A long, hard walk (red grade, for experienced walkers on the page) on rocky and sandy coastal path with many short climbs: start early and check your dog’s paws on the rock',
      HEAT[0]
    ],
    terrainType: 'Rocky and sandy coastal path, then forest roads',
    shadeDesc: 'The page gives no detail on shade; the coastal path is mostly in the open, with pine woods inland.',
    terrainDesc: 'The coastal path winds round Cap Lardier above small coves and beaches to the Plage de la Briande and the sandy isthmus of Cap Taillat, on rock, earth and sand. From the old customs house the way back climbs inland on forest roads through the pines, with views over the vineyards and the sea.',
    waterDesc: NO_WATER,
    dogNotes: LARDIER_LEAD + LARDIER_BEACH + 'The walk crosses several beaches: keep moving across them with your dog close.',
    tips: 'Park near the Plage de Gigaro (parking charged June to September): 14 km, 700 m of climb, 5 h as the tourist office lists, red grade. Best from autumn to spring; take plenty of water.',
    desc: 'A long loop from the Plage de Gigaro along the coastal path round Cap Lardier to the isthmus of Cap Taillat and back on forest roads through the pines: 14 km, 5 h as the Golfe de Saint-Tropez tourism office lists.',
    sources: [
      GST_SRC('Les 2 Caps', 'La Croix-Valmer'),
      LARDIER_SRC('Les 2 Caps')
    ],
    links: GST_LINKS('Les 2 Caps', 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-croix-valmer/les-2-caps-6086817', null),
    line: { guidefile: 'provence-13/gst6086817.gpx', km: 13.05, ascent: 700, time: '5:00' },
    it: {
      gloss: 'un anello dalla Plage de Gigaro sul sentiero costiero attorno a Cap Lardier fino all’istmo di Cap Taillat e ritorno sulle strade forestali del Domaine du Cap Lardier',
      desc: 'Un lungo anello dalla Plage de Gigaro sul sentiero costiero attorno a Cap Lardier fino all’istmo di Cap Taillat e ritorno su strade forestali tra i pini: 14 km, 5 h come indica l’ufficio del turismo del Golfe de Saint-Tropez.',
      tips: 'Parcheggia vicino alla Plage de Gigaro (a pagamento da giugno a settembre): 14 km, 700 m di dislivello, 5 h come indica l’ufficio del turismo, livello rosso. Meglio dall’autunno alla primavera; porta molta acqua.',
      terrainType: 'Sentiero costiero roccioso e sabbioso, poi strade forestali',
      shadeDesc: 'La pagina non dice nulla sull’ombra; il sentiero costiero è per lo più allo scoperto, con pinete nell’interno.',
      terrainDesc: 'Il sentiero costiero gira attorno a Cap Lardier sopra piccole calette e spiagge fino alla Plage de la Briande e all’istmo sabbioso di Cap Taillat, su roccia, terra e sabbia. Dall’antica casa della dogana il ritorno sale nell’interno su strade forestali tra i pini, con vista sui vigneti e sul mare.',
      waterDesc: NO_WATER_IT,
      dogNotes: LARDIER_LEAD_IT + LARDIER_BEACH_IT + 'Il percorso attraversa diverse spiagge: attraversale senza fermarti, con il cane vicino.',
      startLabel: 'La Plage de Gigaro all’ingresso del Domaine du Cap Lardier (La Croix-Valmer), la partenza ufficiale',
      start: 'Parti dalla Plage de Gigaro, all’ingresso del Domaine du Cap Lardier a La Croix-Valmer, la partenza indicata dalla pagina.',
      sequence: 'Segui i segnavia gialli. Dalla Plage de Gigaro prendi il Sentier du Littoral indicato “Cap Lardier”. A Cap Lardier prosegui sul sentiero fino alla Plage de la Briande e all’istmo di Cap Taillat. Continua sul Sentier du Littoral. All’edificio lungo dell’antica dogana (La Douane) prendi la pista che parte a sinistra e risalila fino alla strada asfaltata. Lì prendi la Route Forestière de La Tourraque Ouest oltre la sbarra bianca e rossa. Alla cisterna RTE04 gira a sinistra e prosegui fino alla cisterna CVR02 (non salire a destra), dove ritrovi la Route Forestière des Brouis. Gira a sinistra fino all’incrocio successivo, poi a destra e subito a sinistra, lasciandoti alle spalle i pini domestici. Segui le indicazioni “plage de Gigaro” per tornare alla partenza.',
      switches: 'Segnavia gialli; Sentier du Littoral “Cap Lardier” dalla Plage de Gigaro; attorno a Cap Lardier fino alla Plage de la Briande e all’istmo di Cap Taillat; lungo la costa fino a La Douane; a sinistra su per la pista fino alla strada asfaltata; di fronte sulla Route Forestière de La Tourraque Ouest (sbarra bianca e rossa); a sinistra alla cisterna RTE04 fino alla cisterna CVR02; a sinistra sulla Route Forestière des Brouis; a destra e subito a sinistra oltre i pini domestici; indicazioni “plage de Gigaro” fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        'Un percorso lungo e impegnativo (livello rosso, per escursionisti esperti secondo la pagina) su sentiero costiero roccioso e sabbioso con molti brevi saliscendi: parti presto e controlla le zampe del cane sulla roccia',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Sémaphore, La Croix-Valmer (loop)
  {
    id: 'provence-semaphore-gigaro-la-croix-valmer',
    key: 'gst6086515',
    name: 'Vieux Sémaphore loop from the Plage de Gigaro',
    slug: 'vieux-semaphore-loop-from-the-plage-de-gigaro',
    itName: 'Anello del Vieux Sémaphore dalla Plage de Gigaro',
    gloss: 'a loop from the Plage de Gigaro along the coastal path past the Jovat and Brouis beaches, up to the old signal station and back down a valley by the vineyard',
    pageName: 'Sémaphore',
    page: 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-croix-valmer/semaphore-6086515',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Plage de Gigaro, entrée du Domaine du Cap Lardier · Boucle · Distance : 6 km · Dénivelé : +341 m · Durée : 2 h · Niveau : bleu (modéré)',
    area: 'Plage de Gigaro – Plage des Brouis – Pointe d’Andati – Pins Blancs – Vieux Sémaphore (La Croix-Valmer)',
    km1: 6,
    distance: 6,
    elevation: 341,
    hours: '2',
    comment: 'Golfe de Saint-Tropez tourism office walk page on golfe-saint-tropez-information.com (Apidae, La Croix-Valmer tourist office): a loop from the Plage de Gigaro at the entrance of the Domaine du Cap Lardier along the coastal path past the Jovat and Brouis beaches and the Pointe d’Andati, up to the Pins Blancs and the old signal station (Vieux Sémaphore), and back down a valley by the vineyard. The page gives 6 km, 341 m and 120 min, blue grade (modéré); measured on the board’s GPX 6.16 km and 162 m: the km is within the tolerance, and the page’s climb is kept, as climbs on this up-and-down coast read low on the DEM and the page names a long flight of steps (the page’s 341 m is used, measured 162 m). Commune: La Croix-Valmer (Var). The page places it “au cœur du Parc national de Port-Cros”; La Croix-Valmer is in the park’s partner zone (aire d’adhésion), so no park rule is applied. Roads, as the page gives them: the coastal path, a track to the signal station, a path down the valley and the Route Forestière de Gigaro back to the start; no D-road. A coastal and hill walk (high point 135 m) over rock and earth with wide sea views; not a village stroll. The page warns of wet, slippery stretches from the waves, a hard climb to the Pins Blancs and a big flight of steps after the Plage des Brouis. No flocks in the page text. Dog rule: the page says dogs on a lead only in the Domaine du Cap Lardier, and on the beaches only to cross them.',
    startLabel: 'The Plage de Gigaro at the entrance of the Domaine du Cap Lardier (La Croix-Valmer), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Plage de Gigaro, at the entrance of the Domaine du Cap Lardier in La Croix-Valmer, the page’s start.',
      sequence: 'Follow the yellow waymarks. From the Plage de Gigaro, take the Sentier du Littoral past the Plage de Jovat and the Plage des Brouis, where a long flight of steps climbs away from the beach, and round the Pointe d’Andati. Climb hard up to the Pins Blancs and carry on along the track towards the Vieux Sémaphore; you pass it at the water tank. After the tank, leave the way to Cap Lardier on your right and turn left, down towards the vineyard. At the wooden barriers, turn left following “plage de Gigaro” and go down the valley to a metal gate. Take the path to the right of the gate and follow the stream. At the Route Forestière de Gigaro, turn right back to the start.',
      switches: 'Yellow waymarks; Sentier du Littoral from the Plage de Gigaro past Jovat and the Plage des Brouis (long steps); round the Pointe d’Andati; steep climb to the Pins Blancs; track to the Vieux Sémaphore and its water tank; left after the tank (Cap Lardier to the right) down to the vineyard; left at the wooden barriers (“plage de Gigaro”) down the valley to the metal gate; path to its right along the stream; right on the Route Forestière de Gigaro to the start.'
    },
    routeNumbers: 'From the Plage de Gigaro, follow the yellow-waymarked Sentier du Littoral past the Plage des Brouis up to the Pins Blancs and the Vieux Sémaphore, then down the valley along the “plage de Gigaro” signs back to the start, as the tourist office describes it.',
    shapeNote: 'A loop along the coast to the Pointe d’Andati, up to the old signal station and back down a valley to Gigaro, as the board publishes it (6 km, 341 m, 2 h).',
    elevationText: 'Official 6 km loop, 341 m of climb, 2 h (120 min), blue grade (modéré), between sea level and 135 m (Golfe de Saint-Tropez tourism office, walk page on golfe-saint-tropez-information.com). Measured on the board’s GPX: 6.2 km and 162 m; the page’s climb is kept. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the coastal path near the Pointe d’Andati above the Plage des Brouis, with the sea and Cap Lardier behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'Some stretches of the coastal path are wet and slippery from the waves: keep your dog close there, and stay off the path in a rough sea',
      'A long flight of steps after the Plage des Brouis and a hard climb to the Pins Blancs: take it slowly with your dog',
      HEAT[0]
    ],
    terrainType: 'Rocky coastal path, steps, tracks and a valley path',
    shadeDesc: 'The page gives no detail on shade; the coastal path is mostly in the open, with some woodland inland.',
    terrainDesc: 'The coastal path runs over rock and earth past the small beaches of Jovat and the Brouis, climbs a long flight of steps and rounds the Pointe d’Andati before a hard climb to the Pins Blancs. A track leads on to the old signal station, and a path drops back down a valley by the vineyard and along a stream.',
    waterDesc: NO_WATER,
    dogNotes: LARDIER_LEAD + LARDIER_BEACH + 'The walk passes the Jovat and Brouis beaches: cross them without stopping, with your dog close.',
    tips: 'Park near the Plage de Gigaro (parking charged June to September): 6 km, 341 m of climb, 2 h as the tourist office lists, blue grade. Avoid days with a heavy swell; best from autumn to spring.',
    desc: 'A loop from the Plage de Gigaro along the coast past small beaches and up to the old signal station, back down a quiet valley by the vineyard: 6 km, 2 h as the Golfe de Saint-Tropez tourism office lists.',
    sources: [
      GST_SRC('Sémaphore', 'La Croix-Valmer'),
      LARDIER_SRC('Sémaphore')
    ],
    links: GST_LINKS('Sémaphore', 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-croix-valmer/semaphore-6086515', null),
    line: { guidefile: 'provence-13/gst6086515.gpx', km: 6.16, ascent: 341, time: '2:00' },
    it: {
      gloss: 'un anello dalla Plage de Gigaro sul sentiero costiero oltre le spiagge di Jovat e dei Brouis, su fino al vecchio semaforo e giù per un vallone accanto al vigneto',
      desc: 'Un anello dalla Plage de Gigaro lungo la costa oltre piccole spiagge e su fino al vecchio semaforo, con ritorno per un tranquillo vallone accanto al vigneto: 6 km, 2 h come indica l’ufficio del turismo del Golfe de Saint-Tropez.',
      tips: 'Parcheggia vicino alla Plage de Gigaro (a pagamento da giugno a settembre): 6 km, 341 m di dislivello, 2 h come indica l’ufficio del turismo, livello blu. Evita i giorni di mare grosso; meglio dall’autunno alla primavera.',
      terrainType: 'Sentiero costiero roccioso, scalinata, piste e sentiero nel vallone',
      shadeDesc: 'La pagina non dice nulla sull’ombra; il sentiero costiero è per lo più allo scoperto, con un po’ di bosco nell’interno.',
      terrainDesc: 'Il sentiero costiero corre su roccia e terra oltre le piccole spiagge di Jovat e dei Brouis, sale una lunga scalinata e aggira la Pointe d’Andati prima di una salita impegnativa fino ai Pins Blancs. Una pista porta al vecchio semaforo e un sentiero ridiscende un vallone accanto al vigneto e lungo un ruscello.',
      waterDesc: NO_WATER_IT,
      dogNotes: LARDIER_LEAD_IT + LARDIER_BEACH_IT + 'Il percorso passa dalle spiagge di Jovat e dei Brouis: attraversale senza fermarti, con il cane vicino.',
      startLabel: 'La Plage de Gigaro all’ingresso del Domaine du Cap Lardier (La Croix-Valmer), la partenza ufficiale',
      start: 'Parti dalla Plage de Gigaro, all’ingresso del Domaine du Cap Lardier a La Croix-Valmer, la partenza indicata dalla pagina.',
      sequence: 'Segui i segnavia gialli. Dalla Plage de Gigaro prendi il Sentier du Littoral oltre la Plage de Jovat e la Plage des Brouis, dove una lunga scalinata sale dalla spiaggia, e aggira la Pointe d’Andati. Sali con fatica fino ai Pins Blancs e prosegui sulla pista verso il Vieux Sémaphore; lo superi all’altezza della cisterna. Dopo la cisterna lascia a destra la direzione Cap Lardier e gira a sinistra, scendendo verso il vigneto. Alle barriere di legno gira a sinistra seguendo “plage de Gigaro” e scendi il vallone fino a un cancello metallico. Prendi il sentiero a destra del cancello e costeggia il ruscello. Alla Route Forestière de Gigaro gira a destra e torna alla partenza.',
      switches: 'Segnavia gialli; Sentier du Littoral dalla Plage de Gigaro oltre Jovat e la Plage des Brouis (lunga scalinata); attorno alla Pointe d’Andati; salita ripida fino ai Pins Blancs; pista fino al Vieux Sémaphore e alla sua cisterna; a sinistra dopo la cisterna (Cap Lardier a destra) giù verso il vigneto; a sinistra alle barriere di legno (“plage de Gigaro”) giù per il vallone fino al cancello metallico; sentiero alla sua destra lungo il ruscello; a destra sulla Route Forestière de Gigaro fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        'Alcuni tratti del sentiero costiero sono bagnati e scivolosi per le onde: lì tieni il cane vicino, e con il mare mosso non percorrere il sentiero',
        'Una lunga scalinata dopo la Plage des Brouis e una salita impegnativa fino ai Pins Blancs: prendila con calma insieme al cane',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Plage de l'Escalet – Cap Taillat, Ramatuelle (there and back)
  {
    id: 'provence-cap-taillat-escalet-ramatuelle',
    key: 'gst4757939',
    name: 'Cap Taillat watchtower from the Plage de l’Escalet',
    slug: 'cap-taillat-watchtower-from-the-plage-de-l-escalet',
    itName: 'Torre di Cap Taillat dalla Plage de l’Escalet',
    gloss: 'a there-and-back walk on the coastal path of Ramatuelle from the Plage de l’Escalet past pines and coves to the isthmus and the old watchtower of Cap Taillat',
    pageName: ESCALET_TITLE,
    page: 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/ramatuelle/plage-de-l-escalet-isthme-du-cap-taillat-sentier-du-littoral-ramatuelle-4757939',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Parking de la plage de l’Escalet, à côté des tennis · Aller-retour · Distance : 5,5 km · Dénivelé : +113 m · Durée : 2 h 20',
    area: 'Plage de l’Escalet – Pointe de la Douane – isthme du Cap Taillat (Ramatuelle)',
    km1: 5.5,
    distance: 5.5,
    elevation: 113,
    hours: '2.33',
    comment: 'Golfe de Saint-Tropez tourism office walk page on golfe-saint-tropez-information.com (Apidae, Ramatuelle tourist office): a there-and-back walk from the car park of the Plage de l’Escalet along the coastal path to the Pointe de la Douane, up across the isthmus of Cap Taillat to the old watchtower on its top, and back the same way as the page says. The page gives 5.5 km, 113 m and 140 min, no level; the board’s GPX is drawn out and back: measured 5.40 km and 62 m, within the tolerances, so the page’s figures are used. Commune: Ramatuelle (Var), in the partner zone (aire d’adhésion) of the Port-Cros national park, no park rule. Roads, as the page gives them: from the car park, a short walk up a boulevard that ends in a dead end, then the coastal path; no D-road. A coastal walk among pines, coves and turquoise water (high point a low headland) with a 360° view from the tower; not a village stroll. The page warns that the start of the path can be under water in a rough sea and advises sports shoes. No flocks in the page text. Dog rule: the page says dogs on a lead.',
    startLabel: 'The car park of the Plage de l’Escalet, next to the tennis courts (Ramatuelle), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of the Plage de l’Escalet in Ramatuelle, next to the tennis courts, the page’s start.',
      sequence: 'From the car park, walk up the boulevard heading south-west, which ends in a dead end. There, take the coastal path starting on the left; a little higher up it joins the Sentier du Littoral, waymarked yellow. Keep on along it to the Pointe de la Douane, then take the path climbing towards the isthmus and follow the clear path to the small top of Cap Taillat with its old watchtower and a view all round, from Cap Camarat and its signal station to the islands of Porquerolles, over the Bastide Blanche vineyard and Cap Lardier. Come back the same way to the car park.',
      switches: 'Up the boulevard south-west to the dead end; left on the coastal path, up to the yellow Sentier du Littoral; along it to the Pointe de la Douane; up the path to the isthmus and on to the watchtower on Cap Taillat; back the same way.'
    },
    routeNumbers: 'From the car park of the Plage de l’Escalet, walk up the boulevard to its dead end, then along the yellow-waymarked Sentier du Littoral to the Pointe de la Douane and up to the watchtower of Cap Taillat, and back the same way, as the tourist office describes it.',
    shapeNote: 'A there-and-back walk on the coastal path to the watchtower of Cap Taillat and back the same way, as the board publishes it (5.5 km, 113 m, 2 h 20).',
    elevationText: 'Official 5.5 km there and back, 113 m of climb, 2 h 20 (140 min), no level given, from near sea level to the low top of Cap Taillat (Golfe de Saint-Tropez tourism office, walk page on golfe-saint-tropez-information.com). Measured on the board’s GPX, drawn out and back: 5.4 km and 62 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the old watchtower on Cap Taillat above the isthmus and its turquoise water, seen from the coastal path',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'Near the start the path has a stretch that the sea covers when it is rough: don’t set off in a heavy swell',
      HEAT[0]
    ],
    terrainType: 'Coastal path among pines and coves',
    shadeDesc: 'The page mentions pines along the path; much of the coastal path is in the open.',
    terrainDesc: 'The coastal path of Ramatuelle runs among pines above small coves and turquoise water to the Pointe de la Douane. A short climb crosses the isthmus to the small top of Cap Taillat, where an old watchtower looks out over Cap Camarat, the Golfe de Saint-Tropez, Cap Lardier and the islands of Porquerolles.',
    waterDesc: NO_WATER,
    dogNotes: RAMA_LEAD + 'The path runs close above the water: keep your dog away from the edge of the rocks.',
    tips: 'Park at the Plage de l’Escalet car park next to the tennis courts: 5.5 km, 113 m of climb, 2 h 20 as the tourist office lists. Wear sports shoes, as the page advises; best outside the summer months.',
    desc: 'A there-and-back walk on Ramatuelle’s coastal path among pines and coves from the Plage de l’Escalet to the old watchtower on Cap Taillat: 5.5 km, 2 h 20 as the Golfe de Saint-Tropez tourism office lists.',
    sources: [
      GST_SRC(ESCALET_TITLE, 'Ramatuelle'),
      RAMA_SRC(ESCALET_TITLE)
    ],
    links: GST_LINKS(ESCALET_TITLE, 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/ramatuelle/plage-de-l-escalet-isthme-du-cap-taillat-sentier-du-littoral-ramatuelle-4757939', null),
    line: { guidefile: 'provence-13/gst4757939.gpx', km: 5.4, ascent: 113, time: '2:20' },
    it: {
      gloss: 'un’andata e ritorno sul sentiero costiero di Ramatuelle dalla Plage de l’Escalet tra pini e calette fino all’istmo e alla vecchia torre di guardia di Cap Taillat',
      desc: 'Un’andata e ritorno sul sentiero costiero di Ramatuelle tra pini e calette dalla Plage de l’Escalet fino alla vecchia torre di guardia di Cap Taillat: 5,5 km, 2 h 20 come indica l’ufficio del turismo del Golfe de Saint-Tropez.',
      tips: 'Parcheggia al parcheggio della Plage de l’Escalet accanto ai campi da tennis: 5,5 km, 113 m di dislivello, 2 h 20 come indica l’ufficio del turismo. Usa scarpe sportive, come consiglia la pagina; meglio fuori dai mesi estivi.',
      terrainType: 'Sentiero costiero tra pini e calette',
      shadeDesc: 'La pagina cita i pini lungo il sentiero; gran parte del sentiero costiero è allo scoperto.',
      terrainDesc: 'Il sentiero costiero di Ramatuelle corre tra i pini sopra piccole calette e acqua turchese fino alla Pointe de la Douane. Una breve salita attraversa l’istmo fino alla piccola cima di Cap Taillat, dove una vecchia torre di guardia guarda Cap Camarat, il Golfe de Saint-Tropez, Cap Lardier e le isole di Porquerolles.',
      waterDesc: NO_WATER_IT,
      dogNotes: RAMA_LEAD_IT + 'Il sentiero corre vicino all’acqua: tieni il cane lontano dal bordo degli scogli.',
      startLabel: 'Il parcheggio della Plage de l’Escalet, accanto ai campi da tennis (Ramatuelle), la partenza ufficiale',
      start: 'Parti dal parcheggio della Plage de l’Escalet a Ramatuelle, accanto ai campi da tennis, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio risali il viale verso sud-ovest, che finisce a fondo cieco. Lì prendi a sinistra il sentiero costiero, che poco più in alto si unisce al Sentier du Littoral, con segnavia gialli. Proseguilo fino alla Pointe de la Douane, poi prendi il sentiero che sale verso l’istmo e segui il sentiero evidente fino alla piccola cima di Cap Taillat con la sua vecchia torre di guardia e una vista a 360°, da Cap Camarat con il suo semaforo fino alle isole di Porquerolles, sopra il vigneto della Bastide Blanche e Cap Lardier. Torna al parcheggio per la stessa strada.',
      switches: 'Su per il viale verso sud-ovest fino al fondo cieco; a sinistra sul sentiero costiero, su fino al Sentier du Littoral giallo; lungo di esso fino alla Pointe de la Douane; su per il sentiero fino all’istmo e alla torre di Cap Taillat; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'Vicino alla partenza il sentiero ha un tratto che il mare copre quando è mosso: non partire con mare grosso',
        HEAT[1]
      ]
    }
  }
];

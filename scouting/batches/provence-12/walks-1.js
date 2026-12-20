'use strict';
// Provence batch 12 (provence-12), part 1: Estérel Côte d’Azur tourism office walk pages on circuits.esterel-cotedazur.com (Apidae GPX) (16 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning and carry plenty of water for your dog',
                     'D’estate qui fa caldo: cammina la mattina presto e porta molta acqua per il cane'];
const HUNT = ['From September to March driven hunts may be held in the massifs; they are signposted',
              'Da settembre a marzo nei massicci si possono svolgere battute di caccia; sono segnalate da cartelli'];

const NO_WATER = 'No water point is given by the tourism office on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ufficio del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

// Estérel massif: lead line from the Saint-Raphaël tourist office.
const EST_LEAD = 'Keep your dog on a lead: Saint-Raphaël’s tourist office says dogs are welcome in the Estérel massif on a lead (“Nos amis les chiens sont autorisés dans le Massif, tenus en laisse”).';
const EST_LEAD_IT = 'Tieni il cane al guinzaglio: l’ufficio del turismo di Saint-Raphaël dice che i cani sono benvenuti nel massiccio dell’Estérel al guinzaglio (“Nos amis les chiens sont autorisés dans le Massif, tenus en laisse”).';
const EST_SRC = 'Saint-Raphaël tourist office, page «Massif de l’Estérel»: «Nos amis les chiens sont autorisés dans le Massif, tenus en laisse» (dogs on a lead in the Estérel massif)';
const EST_LINK = { label: 'Saint-Raphaël tourist office: Massif de l’Estérel (dogs on a lead)', url: 'https://www.saint-raphael.com/fr/saint-raphael/nature/massif-de-l-esterel' };
const EST_COMMENT = 'Dog rule: in the Massif de l’Estérel, so the Saint-Raphaël tourist office’s lead line applies (“Nos amis les chiens sont autorisés dans le Massif, tenus en laisse”).';

const EC_SRC = title => `Estérel Côte d’Azur tourism office, walk page «${title}» on circuits.esterel-cotedazur.com: route, figures, directions and GPX (Apidae)`;
const EC_LINKS = (title, url, pdf) => [
  { label: `Estérel Côte d’Azur: ${title}`, url },
  ...(pdf ? [{ label: 'Walk sheet (PDF)', url: pdf }] : []),
];

module.exports = [
  // ───────────────────────── randonnee-grand-tour-de-lours (Saint-Raphaël)
  {
    id: 'provence-grand-tour-de-lours-saint-raphael',
    key: 'randonnee-grand-tour-de-lours',
    name: 'Pic de l’Ours and Dent de l’Ours loop from Le Trayas',
    slug: 'pic-de-lours-and-dent-de-lours-loop-from-le-trayas',
    itName: 'Anello del Pic de l’Ours e della Dent de l’Ours da Le Trayas',
    gloss: 'a loop from Le Trayas station up through the pines of the eastern Estérel to the Col Notre-Dame and the top of the Pic de l’Ours, along a balcony path below the Dent de l’Ours to the Col des Lentisques and back down towards the sea',
    pageName: 'Randonnée : Grand Tour de l’Ours',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-grand-tour-de-lours/',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Parking du Col de Notre-Dame · Boucle · Distance : 8,5 km · Dénivelé : +500 m · Durée : 4h30 · Difficulté : Difficile',
    area: 'Gare du Trayas – Col Notre-Dame – Pic de l’Ours – Dent de l’Ours – Col des Lentisques (Saint-Raphaël)',
    km1: 8.5,
    distance: 8.5,
    elevation: 500,
    hours: '4.5',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): a loop in the eastern Massif de l’Estérel; the page gives 8.5 km, 500 m and 4 h 30, Difficile; measured on the board’s GPX 8.33 km and 517 m, within the tolerances, so the page’s figures are used. Start: the page labels it “Parking du Col de Notre-Dame”, but its GPS point (43.474951, 6.924650), its access text (small car park by Le Trayas station) and the first steps all start at Le Trayas station; the Col Notre-Dame car park is reached after about 2 km, so the station car park is given as the start. Commune: Saint-Raphaël (Var). Waymarks: yellow, then blue up the Pic de l’Ours and round the antenna, then yellow again, as the page says. Roads, as the page gives them: the tarmac car park at the Col Notre-Dame; a short stretch on the summit road towards the antenna (no length given, the blue path leaves it round the antenna); the road crossed at the Col des Lentisques; the rest is track and path. A mountain walk (high point 463 m measured) through pines and maquis with sea views; the page calls the direct climb of the Pic de l’Ours steep. No flocks in the page text. ' + EST_COMMENT,
    startLabel: 'The small car park by Le Trayas station (Saint-Raphaël), the published start point',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the small car park by Le Trayas station, reached by the road that climbs from the Corniche d’Or at the hotel “Le Relais des Calanques”; the TER stops at Le Trayas too.',
      sequence: 'From the station, take the track that runs beside the railway towards the Pic de l’Ours. After about 300 m, turn right onto a yellow-waymarked path. About 450 m further on, at a fork with a cairn, turn sharp right, still on the yellow waymarks (straight on is marked with a yellow cross). The path gains height with views to the mountains of the Mercantour in the distance and, after about 1.3 km, reaches the tarmac car park at the Col Notre-Dame, with a picnic table. At the information board, take the blue path towards the Pic de l’Ours and, 50 m on at the junction, turn left on “Pic de l’Ours direct”. The climb is steep, through pines on a clear path, up to the top and its wide view from the Îles de Lérins to the bay of Saint-Raphaël and Fréjus. Carry on along the road towards the antenna and take the blue path that goes round the antenna on the right; it leads you down to the foot of the huge rock of the Dent de l’Ours. Turn left onto the yellow waymarks and follow the balcony path, partly shaded, with views into the heart of the massif. After about 3 km you reach a road at the Col des Lentisques: cross it and take the track going down, still on yellow. It drops towards the sea and brings you back to the start.',
      switches: 'Track beside the railway; right on yellow after 300 m; sharp right at the cairn after 450 m; up to the Col Notre-Dame car park; blue path, left on “Pic de l’Ours direct”; steep climb to the top; road towards the antenna, blue path round it on the right down to the Dent de l’Ours; left on the yellow balcony path; across the road at the Col des Lentisques; down the yellow track to the start.'
    },
    routeNumbers: 'From Le Trayas station, follow the yellow waymarks up to the Col Notre-Dame, then the blue “Pic de l’Ours direct” path up to the top and round the antenna down to the Dent de l’Ours, then the yellow waymarks along the balcony path past the Col des Lentisques and back down to the station, as the tourism office describes it.',
    shapeNote: 'A loop on a short stem walked both ways, from Le Trayas up to the Pic de l’Ours, along a balcony path below the Dent de l’Ours and back down towards the sea, as the board publishes it (8.5 km, 500 m of climb, 4:30 h).',
    elevationText: 'Official 8.5 km loop, 500 m of climb, 4 h 30, Difficile, between 35 m and 463 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 8.3 km, 517 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the red rock of the Dent de l’Ours above the balcony path, or the view from the Pic de l’Ours over the Îles de Lérins and the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The direct climb up the Pic de l’Ours is steep, the page warns: take it slowly with your dog and give it breaks in the shade of the pines',
      HUNT[0]
    ],
    terrainType: 'Mountain paths, tracks and a short summit road',
    shadeDesc: 'Pines give some shade on the climb and on parts of the balcony path; the rest is open maquis in full sun.',
    terrainDesc: 'Tracks and stony paths climb from the coast through pines and maquis of asphodel, cistus, juniper, daphne and tree heath to the top of the Pic de l’Ours, with views over the red peaks of the Estérel, the Mercantour, the sea and the bays of Cannes and Saint-Raphaël. A balcony path then runs below the huge rock of the Dent de l’Ours before a track drops back towards the sea.',
    waterDesc: NO_WATER,
    dogNotes: EST_LEAD + ' The steep climb and the stony descent are hard on paws in the heat: go in the cool part of the day.',
    tips: 'Start at the small car park by Le Trayas station (the TER stops there): 8.5 km with 500 m of climb, 4 h 30 as the tourism office lists, Difficile. Autumn, winter and spring suit it best.',
    desc: 'A loop from Le Trayas up through the pines of the eastern Estérel to the Pic de l’Ours and its view over the sea, back along a balcony path below the Dent de l’Ours: 8.5 km, 4 h 30 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Grand Tour de l’Ours'),
      EST_SRC
    ],
    links: [...EC_LINKS('Randonnée : Grand Tour de l’Ours', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-grand-tour-de-lours/'), EST_LINK],
    line: { guidefile: 'provence-12/randonnee-grand-tour-de-lours.gpx', km: 8.33, ascent: 517, time: '4:30' },
    sideTrips: [{ km: 2.93, note: 'the short there-and-back to the summit of the Pic de l’Ours' }],
    it: {
      gloss: 'un anello dalla stazione di Le Trayas su tra i pini dell’Estérel orientale fino al Col Notre-Dame e alla cima del Pic de l’Ours, lungo un sentiero a balcone sotto la Dent de l’Ours fino al Col des Lentisques e ritorno in discesa verso il mare',
      desc: 'Un anello da Le Trayas su tra i pini dell’Estérel orientale fino al Pic de l’Ours e alla sua vista sul mare, ritorno lungo un sentiero a balcone sotto la Dent de l’Ours: 8,5 km, 4 h 30 come indica Estérel Côte d’Azur.',
      tips: 'Parti dal piccolo parcheggio presso la stazione di Le Trayas (ci ferma il TER): 8,5 km con 500 m di dislivello, 4 h 30 come indica l’ufficio del turismo, Difficile. Autunno, inverno e primavera sono le stagioni migliori.',
      terrainType: 'Sentieri di montagna, piste e un breve tratto di strada in cima',
      shadeDesc: 'I pini danno un po’ d’ombra sulla salita e su parti del sentiero a balcone; il resto è macchia aperta in pieno sole.',
      terrainDesc: 'Piste e sentieri sassosi salgono dalla costa tra pini e macchia di asfodeli, cisti, ginepri, dafne ed erica arborea fino alla cima del Pic de l’Ours, con vista sulle cime rosse dell’Estérel, sul Mercantour, sul mare e sulle baie di Cannes e Saint-Raphaël. Un sentiero a balcone corre poi sotto l’enorme roccia della Dent de l’Ours prima che una pista riscenda verso il mare.',
      waterDesc: NO_WATER_IT,
      dogNotes: EST_LEAD_IT + ' La salita ripida e la discesa sassosa sono dure per le zampe col caldo: vai nelle ore fresche.',
      startLabel: 'Il piccolo parcheggio presso la stazione di Le Trayas (Saint-Raphaël), il punto di partenza indicato',
      start: 'Parti dal piccolo parcheggio presso la stazione di Le Trayas, raggiunto dalla strada che sale dalla Corniche d’Or all’altezza dell’hotel “Le Relais des Calanques”; a Le Trayas ferma anche il TER.',
      sequence: 'Dalla stazione prendi la pista che corre lungo la ferrovia verso il Pic de l’Ours. Dopo circa 300 m gira a destra su un sentiero segnato in giallo. Circa 450 m più avanti, a un bivio con un ometto di pietre, gira tutto a destra, sempre sul segnavia giallo (dritto è segnato con una croce gialla). Il sentiero prende quota con vista sulle montagne del Mercantour in lontananza e, dopo circa 1,3 km, arriva al parcheggio asfaltato del Col Notre-Dame, con un tavolo da picnic. Al pannello informativo prendi il sentiero blu verso il Pic de l’Ours e, 50 m dopo, all’incrocio gira a sinistra su “Pic de l’Ours direct”. La salita è ripida, tra i pini su un sentiero ben tracciato, fino alla cima e alla sua ampia vista dalle Îles de Lérins alla baia di Saint-Raphaël e Fréjus. Prosegui sulla strada verso l’antenna e prendi il sentiero blu che aggira l’antenna sulla destra; ti porta in discesa ai piedi dell’enorme roccia della Dent de l’Ours. Gira a sinistra sul segnavia giallo e segui il sentiero a balcone, in parte all’ombra, con vista sul cuore del massiccio. Dopo circa 3 km arrivi a una strada al Col des Lentisques: attraversala e prendi la pista in discesa, sempre sul giallo. Scende verso il mare e ti riporta alla partenza.',
      switches: 'Pista lungo la ferrovia; a destra sul giallo dopo 300 m; tutto a destra all’ometto dopo 450 m; su fino al parcheggio del Col Notre-Dame; sentiero blu, a sinistra su “Pic de l’Ours direct”; salita ripida alla cima; strada verso l’antenna, sentiero blu che la aggira a destra giù fino alla Dent de l’Ours; a sinistra sul sentiero a balcone giallo; oltre la strada al Col des Lentisques; giù sulla pista gialla fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'La salita diretta al Pic de l’Ours è ripida, avverte la pagina: falla con calma col cane e concedigli pause all’ombra dei pini',
        HUNT[1]
      ]
    }
  },
  // ───────────────────────── randonnee-le-mont-aigre (Fréjus)
  {
    id: 'provence-mont-aigre-testanier-frejus',
    key: 'randonnee-le-mont-aigre',
    name: 'Mont Aigre loop from the Col du Testanier',
    slug: 'mont-aigre-loop-from-the-col-du-testanier',
    itName: 'Anello del Mont Aigre dal Col du Testanier',
    gloss: 'a loop from the Col du Testanier in the western Estérel down a stream valley and up to the Maison Forestière des Cantonniers, the Pas d’Adam and the top of the Mont Aigre, back along the ridge past the Maison Forestière du Malpey',
    pageName: 'Randonnée : Le Mont Aigre',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-le-mont-aigre/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking du Col du Testanier · Boucle · Distance : 6,13 km · Dénivelé : +185 m · Durée : 2h15 · Difficulté : Moyen',
    area: 'Col du Testanier – Maison Forestière des Cantonniers – Pas d’Adam – Mont Aigre – Maison Forestière du Malpey (Fréjus)',
    km1: 6.1,
    distance: 6.1,
    elevation: 185,
    hours: '2.25',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): a loop from the Col du Testanier car park off the DN7 in the western Massif de l’Estérel; the page gives 6.13 km, 185 m and 2 h 15, Moyen (its teaser calls it easy); measured on the board’s GPX 6.12 km and 222 m, within the tolerances, so the page’s figures are used. Commune: Fréjus (Var). Waymarks: the page names the Piste des Charbonniers, the Piste de l’Aigre, a blue-waymarked main track and the GR51 at the end. Roads, as the page gives them: two stretches on the Route d’Italie (up to the Maison Forestière des Cantonniers, and from the foot of the zigzag descent to the Maison Forestière du Malpey; no lengths given and the page does not say whether it is tarmac), then 100 m down the road from the Malpey to its car park; the last part follows the GR51 on a path below the road back to the start. A hill walk (high point 441 m measured) through forest to a summit with sea views. No flocks in the page text. ' + EST_COMMENT,
    startLabel: 'The Col du Testanier car park (Fréjus), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the Col du Testanier, reached from Fréjus by the DN7 towards Les Adrets-de-l’Estérel.',
      sequence: 'From the car park, take the Piste des Charbonniers, which leaves on the right below the road to the Mont Vinaigre. At the first junction, turn right and go down to the bottom of the valley, level with the stream. The track then climbs again to a junction: turn left, and a few metres on, at a hairpin junction, turn right. Keep climbing to the Route d’Italie and follow it right to the Maison Forestière des Cantonniers. Leave the main way here for the Piste de l’Aigre, just right of the green water tank. About 400 m on, at the Pas d’Adam junction, keep left past the rocks on your left to a flat open area. Carry on along the main track, waymarked blue. At the next junction go left, then leave the track by the path on the right that climbs to the top of the Mont Aigre (450 m), with a bench, a cairn and a sign. Carry on the same way along the ridge, with a wide view over the Estérel and the bay of Fréjus and Saint-Raphaël, and take the path that zigzags down to the Route d’Italie. Turn right to the Maison Forestière du Malpey and walk 100 m down the road to the car park. Climb the steps to the left of the tourist board about the Estérel and follow the GR51 waymarks left, on a path below the road, back to your car park.',
      switches: 'Piste des Charbonniers below the Mont Vinaigre road; right at the first junction, down to the stream; left, then right at the hairpin junction; up to the Route d’Italie, right to the Maison Forestière des Cantonniers; Piste de l’Aigre right of the green tank; left at the Pas d’Adam past the rocks; blue main track, left, then right up to the top of the Mont Aigre; along the ridge, zigzag path down to the Route d’Italie; right to the Malpey, 100 m down the road; steps left of the board, GR51 left below the road back to the start.'
    },
    routeNumbers: 'From the Col du Testanier, follow the Piste des Charbonniers down to the stream and up to the Route d’Italie, then the Piste de l’Aigre and the blue-waymarked track up to the Mont Aigre, then back down past the Malpey on the GR51 waymarks to the car park, as the tourism office describes it.',
    shapeNote: 'A loop from the Col du Testanier down a stream valley, up past two forest houses to the top of the Mont Aigre and back along the ridge, as the board publishes it (6.13 km, 185 m of climb, 2:15 h).',
    elevationText: 'Official 6.13 km loop, 185 m of climb, 2 h 15, Moyen, between 263 m and 441 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 6.1 km, 222 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the bench on the top of the Mont Aigre with the bay of Fréjus and Saint-Raphaël and the Rocher de Roquebrune behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      HUNT[0]
    ],
    terrainType: 'Forest tracks and paths to a small summit',
    shadeDesc: 'Part of the walk runs through forest; the summit and the ridge are open.',
    terrainDesc: 'Forest tracks drop to a small stream and climb past the old forest houses of the Cantonniers and the Malpey to the top of the Mont Aigre. From the summit and the ridge the view takes in the red Estérel, the bay of Fréjus and Saint-Raphaël and the Rocher de Roquebrune.',
    waterDesc: NO_WATER,
    dogNotes: EST_LEAD + ' Keep it close on the short stretch down the road at the Malpey.',
    tips: 'Start at the Col du Testanier car park (free) on the DN7 above Fréjus: 6.13 km with 185 m of climb, 2 h 15 as the tourism office lists, Moyen. The page suggests the summit at sunset; leave enough daylight for the way down.',
    desc: 'A loop from the Col du Testanier through the forest of the western Estérel to the top of the Mont Aigre, with a wide view over the bay of Fréjus: 6.13 km, 2 h 15 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Le Mont Aigre'),
      EST_SRC
    ],
    links: [...EC_LINKS('Randonnée : Le Mont Aigre', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-le-mont-aigre/'), EST_LINK],
    line: { guidefile: 'provence-12/randonnee-le-mont-aigre.gpx', km: 6.12, ascent: 222, time: '2:15' },
    it: {
      gloss: 'un anello dal Col du Testanier nell’Estérel occidentale giù in un vallone e su fino alla Maison Forestière des Cantonniers, al Pas d’Adam e alla cima del Mont Aigre, ritorno lungo la cresta oltre la Maison Forestière du Malpey',
      desc: 'Un anello dal Col du Testanier nel bosco dell’Estérel occidentale fino alla cima del Mont Aigre, con un’ampia vista sulla baia di Fréjus: 6,13 km, 2 h 15 come indica Estérel Côte d’Azur.',
      tips: 'Parti dal parcheggio (gratuito) del Col du Testanier sulla DN7 sopra Fréjus: 6,13 km con 185 m di dislivello, 2 h 15 come indica l’ufficio del turismo, Moyen. La pagina consiglia la cima al tramonto; lascia abbastanza luce per la discesa.',
      terrainType: 'Piste forestali e sentieri fino a una piccola cima',
      shadeDesc: 'Parte del giro passa nel bosco; la cima e la cresta sono scoperte.',
      terrainDesc: 'Piste forestali scendono a un piccolo ruscello e risalgono oltre le vecchie case forestali dei Cantonniers e del Malpey fino alla cima del Mont Aigre. Dalla cima e dalla cresta la vista abbraccia l’Estérel rosso, la baia di Fréjus e Saint-Raphaël e il Rocher de Roquebrune.',
      waterDesc: NO_WATER_IT,
      dogNotes: EST_LEAD_IT + ' Tienilo vicino nel breve tratto in discesa sulla strada al Malpey.',
      startLabel: 'Il parcheggio del Col du Testanier (Fréjus), la partenza ufficiale',
      start: 'Parti dal parcheggio del Col du Testanier, raggiunto da Fréjus sulla DN7 in direzione di Les Adrets-de-l’Estérel.',
      sequence: 'Dal parcheggio prendi la Piste des Charbonniers, che parte a destra sotto la strada del Mont Vinaigre. Al primo incrocio gira a destra e scendi in fondo al vallone, all’altezza del ruscello. La pista poi risale fino a un incrocio: gira a sinistra e, pochi metri dopo, a un incrocio a tornante gira a destra. Continua a salire fino alla Route d’Italie e seguila a destra fino alla Maison Forestière des Cantonniers. Qui lascia la via principale per la Piste de l’Aigre, appena a destra della cisterna verde. Circa 400 m dopo, all’incrocio del Pas d’Adam, tieni la sinistra oltre le rocce alla tua sinistra fino a uno spiazzo. Prosegui sulla pista principale, segnata in blu. Al bivio successivo vai a sinistra, poi lascia la pista per il sentiero a destra che sale in cima al Mont Aigre (450 m), con una panchina, un ometto di pietre e un cartello. Prosegui nello stesso senso lungo la cresta, con ampia vista sull’Estérel e sulla baia di Fréjus e Saint-Raphaël, e prendi il sentiero che scende a tornanti fino alla Route d’Italie. Gira a destra fino alla Maison Forestière du Malpey e scendi 100 m sulla strada fino al parcheggio. Sali i gradini a sinistra del pannello turistico sull’Estérel e segui a sinistra il segnavia del GR51, su un sentiero sotto la strada, fino al parcheggio di partenza.',
      switches: 'Piste des Charbonniers sotto la strada del Mont Vinaigre; a destra al primo incrocio, giù fino al ruscello; a sinistra, poi a destra all’incrocio a tornante; su fino alla Route d’Italie, a destra fino alla Maison Forestière des Cantonniers; Piste de l’Aigre a destra della cisterna verde; a sinistra al Pas d’Adam oltre le rocce; pista principale blu, a sinistra, poi a destra su fino alla cima del Mont Aigre; lungo la cresta, sentiero a tornanti giù fino alla Route d’Italie; a destra fino al Malpey, 100 m giù per la strada; gradini a sinistra del pannello, GR51 a sinistra sotto la strada fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        HUNT[1]
      ]
    }
  },
  // ───────────────────────── randonnee-le-rastel-dagay-depuis-le-plateau-dantheor (Saint-Raphaël)
  {
    id: 'provence-rastel-dagay-antheor-saint-raphael',
    key: 'randonnee-le-rastel-dagay-depuis-le-plateau-dantheor',
    name: 'Rastel d’Agay from the Plateau d’Anthéor',
    slug: 'rastel-dagay-from-the-plateau-dantheor',
    itName: 'Rastel d’Agay dal Plateau d’Anthéor',
    gloss: 'a there-and-back from the Rastel track near the Plateau d’Anthéor along a track above the sea to the oratory of Saint-Honorat, up a forest path to the viewpoint of the Rastel d’Agay and along the ridge to the Drapeau',
    pageName: 'Randonnée : Le Rastel d’Agay depuis le Plateau d’Anthéor',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-le-rastel-dagay-depuis-le-plateau-dantheor/',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Piste du Rastel · Aller-retour · Distance : 5,4 km · Dénivelé : +155 m · Durée : 2h30',
    area: 'Piste du Rastel – oratoire Saint-Honorat – Rastel d’Agay – le Drapeau (Saint-Raphaël)',
    km1: 5.4,
    distance: 5.4,
    elevation: 155,
    hours: '2.5',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): a there-and-back (“Retour par le même itinéraire”) from the small parking area at the start of the Rastel track (H323) on the H32 forest road near the Plateau d’Anthéor; the board’s GPX is drawn both ways. The page gives 5.4 km, 155 m and 2 h 30, no difficulty level (its highlights call it easy and ideal for families); measured on the GPX 5.40 km and 127 m, within the tolerances, so the page’s figures are used. Commune: Saint-Raphaël (Var). Roads, as the page gives them: the access drive on the H32 forest road; the walk itself is on the Rastel track and forest and ridge paths. The page names a steeper climb in zigzags and a small rocky path along the crest to the Drapeau; it names no exposed or hands-on passage. Hill walk, high point 256 m measured. No flocks in the page text. ' + EST_COMMENT,
    startLabel: 'The small parking area at the Rastel track (H323) on the H32 near the Plateau d’Anthéor (Saint-Raphaël), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the small parking area on the right of the H32 forest road at the Rastel track (H323), 600 m before the Plateau d’Anthéor; you can also park at the Plateau d’Anthéor and walk back. Leave the barriers clear for the fire service.',
      sequence: 'Go past the barrier and follow the track for 1.2 km. It runs high above the Estérel, the sea and the Anthéor viaduct, with the peaks of the Cap Roux behind you. At the junction of the oratory of Saint-Honorat, go right in front of the oratory and leave the track at once for a small path on your left. The path climbs steadily through the forest for 700 m, then more steeply in zigzags. At a small rocky flat, turn left: the path carries on up to the crest of the Rastel and the viewpoint table of the Rastel d’Agay. On your right, take the small rocky path (the right-hand one) that follows the crest in about 10 minutes to the Drapeau (500 m). Come back the same way.',
      switches: 'Past the barrier, 1.2 km along the track; right at the oratory of Saint-Honorat, at once left on the small path; 700 m up through the forest, then zigzags; left at the rocky flat, up to the Rastel viewpoint table; right on the small rocky path along the crest to the Drapeau; back the same way.'
    },
    routeNumbers: 'From the Rastel track barrier on the H32, walk along the H323 track to the oratory of Saint-Honorat, then up the small forest path to the Rastel d’Agay viewpoint and along the crest to the Drapeau, and back the same way, as the tourism office describes it.',
    shapeNote: 'A there-and-back from the Rastel track along a track above the sea and up a forest path to the Rastel d’Agay and the Drapeau, as the board publishes it (5.4 km, 155 m of climb, 2:30 h).',
    elevationText: 'Official 5.4 km there and back, 155 m of climb, 2 h 30, between 123 m and 256 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com; no difficulty level given); measured on the board’s GPX: 5.4 km, 127 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the view from the viewpoint table of the Rastel d’Agay over the bay of Agay and the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The last climb goes up in steeper zigzags and the path along the crest to the Drapeau is small and rocky: keep your dog close there',
      HUNT[0]
    ],
    terrainType: 'Forest track, forest path and a rocky crest path',
    shadeDesc: 'The track is open to the sun; the path up through the forest gives some shade; the crest is open.',
    terrainDesc: 'A wide track runs high above the red rocks of the Estérel, the sea and the Anthéor viaduct, with the peaks of the Cap Roux behind. A forest path then climbs to the crest of the Rastel d’Agay, with a viewpoint table over the bay of Agay, and a small rocky path follows the crest to the Drapeau.',
    waterDesc: NO_WATER,
    dogNotes: EST_LEAD + ' The rocky crest path is narrow: let your dog go ahead of you on a short lead.',
    tips: 'Start at the Rastel track on the H32, reached from the Agay roundabout via the Massif de l’Estérel road, the Gratadis forest house and the H32 “Cap Roux”: 5.4 km with 155 m of climb, 2 h 30 as the tourism office lists. The page says the massif can be closed on hot, windy summer days; autumn to spring suit it best.',
    desc: 'A there-and-back from the Plateau d’Anthéor along a track above the sea and up through the forest to the viewpoint of the Rastel d’Agay and the Drapeau, high over the bay of Agay: 5.4 km, 2 h 30 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Le Rastel d’Agay depuis le Plateau d’Anthéor'),
      EST_SRC
    ],
    links: [...EC_LINKS('Randonnée : Le Rastel d’Agay depuis le Plateau d’Anthéor', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-le-rastel-dagay-depuis-le-plateau-dantheor/'), EST_LINK],
    line: { guidefile: 'provence-12/randonnee-le-rastel-dagay-depuis-le-plateau-dantheor.gpx', km: 5.4, ascent: 127, time: '2:30' },
    it: {
      gloss: 'un andata e ritorno dalla pista del Rastel vicino al Plateau d’Anthéor lungo una pista sopra il mare fino all’oratorio di Saint-Honorat, su per un sentiero nel bosco fino al belvedere del Rastel d’Agay e lungo la cresta fino al Drapeau',
      desc: 'Un andata e ritorno dal Plateau d’Anthéor lungo una pista sopra il mare e su nel bosco fino al belvedere del Rastel d’Agay e al Drapeau, alti sulla baia di Agay: 5,4 km, 2 h 30 come indica Estérel Côte d’Azur.',
      tips: 'Parti dalla pista del Rastel sulla H32, raggiunta dalla rotonda di Agay per la strada del Massif de l’Estérel, la casa forestale del Gratadis e la H32 “Cap Roux”: 5,4 km con 155 m di dislivello, 2 h 30 come indica l’ufficio del turismo. La pagina dice che d’estate, nei giorni caldi e ventosi, il massiccio può essere chiuso; da autunno a primavera è il periodo migliore.',
      terrainType: 'Pista forestale, sentiero nel bosco e un sentiero roccioso di cresta',
      shadeDesc: 'La pista è al sole; il sentiero nel bosco dà un po’ d’ombra; la cresta è scoperta.',
      terrainDesc: 'Un’ampia pista corre alta sopra le rocce rosse dell’Estérel, il mare e il viadotto di Anthéor, con le cime del Cap Roux alle spalle. Un sentiero nel bosco sale poi alla cresta del Rastel d’Agay, con una tavola d’orientamento sulla baia di Agay, e un piccolo sentiero roccioso segue la cresta fino al Drapeau.',
      waterDesc: NO_WATER_IT,
      dogNotes: EST_LEAD_IT + ' Il sentiero roccioso di cresta è stretto: fai andare il cane davanti a te al guinzaglio corto.',
      startLabel: 'La piccola area di sosta alla pista del Rastel (H323) sulla H32 vicino al Plateau d’Anthéor (Saint-Raphaël), la partenza ufficiale',
      start: 'Parti dalla piccola area di sosta a destra della strada forestale H32 alla pista del Rastel (H323), 600 m prima del Plateau d’Anthéor; puoi anche parcheggiare al Plateau d’Anthéor e tornare a piedi. Lascia libere le sbarre per i pompieri.',
      sequence: 'Oltrepassa la sbarra e segui la pista per 1,2 km. Corre alta sopra l’Estérel, il mare e il viadotto di Anthéor, con le cime del Cap Roux alle spalle. All’incrocio dell’oratorio di Saint-Honorat vai a destra davanti all’oratorio e lascia subito la pista per un sentierino sulla sinistra. Il sentiero sale regolare nel bosco per 700 m, poi più ripido a tornanti. A un piccolo ripiano roccioso gira a sinistra: il sentiero continua a salire fino alla cresta del Rastel e alla tavola d’orientamento del Rastel d’Agay. Sulla destra prendi il sentierino roccioso (quello di destra) che segue la cresta in circa 10 minuti fino al Drapeau (500 m). Torna per la stessa via.',
      switches: 'Oltre la sbarra, 1,2 km sulla pista; a destra all’oratorio di Saint-Honorat, subito a sinistra sul sentierino; 700 m su nel bosco, poi tornanti; a sinistra al ripiano roccioso, su fino alla tavola d’orientamento del Rastel; a destra sul sentierino roccioso di cresta fino al Drapeau; ritorno per la stessa via.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'L’ultima salita è a tornanti più ripidi e il sentiero di cresta fino al Drapeau è piccolo e roccioso: lì tieni il cane vicino',
        HUNT[1]
      ]
    }
  },
  // ───────────────────────── randonnee-le-tour-du-mont-vinaigre (Fréjus)
  {
    id: 'provence-mont-vinaigre-testanier-frejus',
    key: 'randonnee-le-tour-du-mont-vinaigre',
    name: 'Mont Vinaigre from the Col du Testanier',
    slug: 'mont-vinaigre-from-the-col-du-testanier',
    itName: 'Mont Vinaigre dal Col du Testanier',
    gloss: 'a there-and-back from the Col du Testanier up through the woods of the western Estérel past a helicopter pad and the fire lookout tower to the platform of the Mont Vinaigre',
    pageName: 'Randonnée : Le tour du Mont Vinaigre',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-le-tour-du-mont-vinaigre/',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Parking du col du Testanier · Aller-retour · Distance : 7,25 km · Dénivelé : +343 m · Durée : 2h00 · Difficulté : Moyen',
    area: 'Col du Testanier – tour de guet – Mont Vinaigre (Fréjus)',
    km1: 7.3,
    distance: 7.3,
    elevation: 343,
    hours: '2',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): despite its title, a there-and-back (“Le retour se fait dans le sens opposé à l’identique”) from the Col du Testanier car park near the Maison Forestière du Malpey up to the Mont Vinaigre, the highest summit of the Estérel; the board’s GPX is drawn both ways. The page gives 7.25 km, 343 m and 2 h, Moyen; measured on the GPX 7.25 km and 258 m, within the tolerances, so the page’s figures are used. Commune: Fréjus (Var). Roads, as the page gives them: the access by the forest road off the Les Adrets road; on the walk “la route” is met twice: crossed at once (left, then the path on the right), then followed to the right up to the helicopter pad (no length given, and the page does not say whether it is tarmac); the rest is path. The page says the walk is mostly in the shade of trees. Mountain walk, high point 572 m measured. No flocks in the page text. ' + EST_COMMENT,
    startLabel: 'The Col du Testanier car park (Fréjus), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the Col du Testanier: from the A8 exit 38 at Fréjus follow Cannes-Mandelieu and the Route du Gargalon to the Cocteau roundabout, turn left towards Les Adrets-de-l’Estérel for 6 km and turn right at the junction; park at once on the left, or carry on to the Maison Forestière du Malpey, turn left past a barrier and park 50 m on.',
      sequence: 'Go back to the barrier you passed by car, take the path and, a few metres on, the path on the right; there are picnic tables near the start. Head left towards the Mont Vinaigre. About 400 m on, go through the barrier on your left and carry on along the path. At the fork, take the right-most path. When you reach the road, go left and take the path straight away on the right. Carry on to the road on the right and follow it to keep climbing. At the helicopter pad, go right to the fire lookout tower. Then go left and keep to the left-most path up to the platform of the Mont Vinaigre. Come back the same way.',
      switches: 'Path from the barrier, then right; left towards the Mont Vinaigre; through the barrier on the left after 400 m; right-most path at the fork; left at the road, at once right on the path; right on the road, up to the helicopter pad; right to the lookout tower; left, left-most path to the Mont Vinaigre platform; back the same way.'
    },
    routeNumbers: 'From the Col du Testanier, follow the path through the barrier towards the Mont Vinaigre, then up the road to the helicopter pad and the lookout tower and on to the summit platform, and back the same way, as the tourism office describes it.',
    shapeNote: 'A there-and-back from the Col du Testanier up through the woods to the summit platform of the Mont Vinaigre, as the board publishes it (7.25 km, 343 m of climb, 2:00 h).',
    elevationText: 'Official 7.25 km there and back, 343 m of climb, 2 h, Moyen, between 309 m and 572 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 7.25 km, 258 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the 360° view from the platform of the Mont Vinaigre over the red Estérel towards the bay of Cannes',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT_SHADED[0],
      HUNT[0]
    ],
    terrainType: 'Woodland paths and a forest road to the summit',
    shadeDesc: 'The page says the walk is mostly in the shade of the trees; the summit platform is open.',
    terrainDesc: 'Paths and a forest road climb through the woods of the western Estérel to the fire lookout tower and the platform of the Mont Vinaigre, the highest point of the massif. The view goes all round: the Estérel, the Pre-Alps, the gulf of Saint-Tropez and the bay of Cannes.',
    waterDesc: NO_WATER,
    dogNotes: EST_LEAD + ' Keep it close where the walk follows the road up to the helicopter pad.',
    tips: 'Start at the Col du Testanier car park near the Maison Forestière du Malpey, with picnic tables: 7.25 km with 343 m of climb, 2 h as the tourism office lists, Moyen. Clear winter days give the longest views.',
    desc: 'A there-and-back from the Col du Testanier up through the woods to the Mont Vinaigre, the highest summit of the Estérel, with a view all round from the Alps to the sea: 7.25 km, 2 h as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Le tour du Mont Vinaigre'),
      EST_SRC
    ],
    links: [...EC_LINKS('Randonnée : Le tour du Mont Vinaigre', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-le-tour-du-mont-vinaigre/'), EST_LINK],
    line: { guidefile: 'provence-12/randonnee-le-tour-du-mont-vinaigre.gpx', km: 7.25, ascent: 258, time: '2:00' },
    sideTrips: [{ km: 1.81, note: 'the short there-and-back to the fire lookout tower by the helicopter pad' }],
    it: {
      gloss: 'un andata e ritorno dal Col du Testanier su nei boschi dell’Estérel occidentale oltre una piazzola per elicotteri e la torre di avvistamento fino alla piattaforma del Mont Vinaigre',
      desc: 'Un andata e ritorno dal Col du Testanier su nei boschi fino al Mont Vinaigre, la cima più alta dell’Estérel, con una vista a tutto tondo dalle Alpi al mare: 7,25 km, 2 h come indica Estérel Côte d’Azur.',
      tips: 'Parti dal parcheggio del Col du Testanier vicino alla Maison Forestière du Malpey, con tavoli da picnic: 7,25 km con 343 m di dislivello, 2 h come indica l’ufficio del turismo, Moyen. Le giornate limpide d’inverno danno le viste più lunghe.',
      terrainType: 'Sentieri nel bosco e una strada forestale fino in cima',
      shadeDesc: 'La pagina dice che il percorso è in gran parte all’ombra degli alberi; la piattaforma in cima è scoperta.',
      terrainDesc: 'Sentieri e una strada forestale salgono nei boschi dell’Estérel occidentale fino alla torre di avvistamento e alla piattaforma del Mont Vinaigre, il punto più alto del massiccio. La vista è a tutto tondo: l’Estérel, le Prealpi, il golfo di Saint-Tropez e la baia di Cannes.',
      waterDesc: NO_WATER_IT,
      dogNotes: EST_LEAD_IT + ' Tienilo vicino dove il percorso segue la strada fino alla piazzola per elicotteri.',
      startLabel: 'Il parcheggio del Col du Testanier (Fréjus), la partenza ufficiale',
      start: 'Parti dal parcheggio del Col du Testanier: dall’uscita 38 della A8 a Fréjus segui Cannes-Mandelieu e la Route du Gargalon fino alla rotonda Cocteau, gira a sinistra verso Les Adrets-de-l’Estérel per 6 km e all’incrocio gira a destra; parcheggia subito a sinistra, oppure prosegui fino alla Maison Forestière du Malpey, gira a sinistra oltre una sbarra e parcheggia 50 m più avanti.',
      sequence: 'Torna alla sbarra che hai visto in auto, prendi il sentiero e, pochi metri dopo, il sentiero a destra; vicino alla partenza ci sono tavoli da picnic. Vai a sinistra verso il Mont Vinaigre. Circa 400 m dopo oltrepassa la sbarra sulla sinistra e prosegui sul sentiero. Al bivio prendi il sentiero più a destra. Arrivato alla strada vai a sinistra e prendi subito il sentiero a destra. Prosegui fino alla strada sulla destra e seguila per continuare a salire. Alla piazzola per elicotteri vai a destra fino alla torre di avvistamento. Poi vai a sinistra e tieni il sentiero più a sinistra fino alla piattaforma del Mont Vinaigre. Torna per la stessa via.',
      switches: 'Sentiero dalla sbarra, poi a destra; a sinistra verso il Mont Vinaigre; oltre la sbarra a sinistra dopo 400 m; sentiero più a destra al bivio; a sinistra alla strada, subito a destra sul sentiero; a destra sulla strada, su fino alla piazzola per elicotteri; a destra fino alla torre di avvistamento; a sinistra, sentiero più a sinistra fino alla piattaforma del Mont Vinaigre; ritorno per la stessa via.',
      hazards: [
        FIRE['83'][1],
        HEAT_SHADED[1],
        HUNT[1]
      ]
    }
  },
  // ───────────────────────── randonnee-sentier-des-douaniers-sentier-du-littoral-saint-aygulf (Fréjus)
  {
    id: 'provence-sentier-douaniers-saint-aygulf-frejus',
    key: 'randonnee-sentier-des-douaniers-sentier-du-littoral-saint-aygulf',
    name: 'Pointe de la Tête Noire from the port of Saint-Aygulf',
    slug: 'pointe-de-la-tete-noire-from-the-port-of-saint-aygulf',
    itName: 'Pointe de la Tête Noire dal porto di Saint-Aygulf',
    gloss: 'a there-and-back on the old customs officers’ coastal path from the port of Saint-Aygulf past the Pointe de Saint-Aygulf, small rocky coves and beaches to the Pointe de la Tête Noire',
    pageName: 'Randonnée : Sentier des Douaniers (Sentier du littoral) – Saint-Aygulf',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-sentier-des-douaniers-sentier-du-littoral-saint-aygulf/',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Port de Saint-Aygulf à Fréjus · Distance : 3,4 km · Dénivelé : +10 m · Durée : 1h30',
    area: 'Port de Saint-Aygulf – Pointe de Saint-Aygulf – calanques – Pointe de la Tête Noire (Fréjus)',
    km1: 3.4,
    distance: 6.8,
    elevation: 20,
    hours: '1.75',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): the coastal path (sentier des douaniers, sentier du littoral) from the port of Saint-Aygulf to the Pointe de la Tête Noire. The board’s GPX is drawn one way only (3.41 km, matching the page’s 3.4 km), so the page’s 3.4 km, 10 m and 1 h 30 describe the one-way path; ORMA builds it as a there-and-back on the same path: 6.8 km measured, about 20 m of climb (10 m each way; the elevation model reads almost nothing on this flat path, high point 7 m), 1 h 45 measured DIN time (used instead of doubling the page’s 1 h 30). No difficulty level on the page. Commune: Fréjus (Saint-Aygulf, Var). Roads, as the page gives them: the access by the D559 or the D7 and the walk from the car park on the Avenue de la Corniche d’Or to the port; the walk itself is the waymarked coastal path with “pas vraiment de bifurcation”; the page warns of a few rocky passages and that one or two passages may be closed but are “rapidement contournables par la route” (short road detours, no length given). A natural coast walk through small coves (Pont de Bois, Louvans, Corailleurs, Four à Chaux) and beaches, not a promenade. Dog rule: none on the page (outside the Estérel massif); no beach rule given.',
    startLabel: 'The port of Saint-Aygulf (Fréjus), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the port of Saint-Aygulf: park in the car park on the Avenue de la Corniche d’Or (from the D559 from Saint-Raphaël or the D7 from Roquebrune-sur-Argens) and walk to the port.',
      sequence: 'From the port of Saint-Aygulf, follow the coast on the customs officers’ path towards the Pointe de Saint-Aygulf. There are no real turnings: the path is waymarked and stays by the sea. It is nearly flat and takes you through the small coves of Pont de Bois, Louvans, the Corailleurs and the Four à Chaux and past several beaches to the Pointe de la Tête Noire. A few passages are over rocks; if one is closed, the page says a short detour by the road gets round it. From the Pointe de la Tête Noire, come back the same way.',
      switches: 'From the port along the coastal path towards the Pointe de Saint-Aygulf; through the coves of Pont de Bois, Louvans, the Corailleurs and the Four à Chaux; on to the Pointe de la Tête Noire; back the same way.'
    },
    routeNumbers: 'From the port of Saint-Aygulf, follow the waymarked sentier du littoral along the sea past the Pointe de Saint-Aygulf and the coves to the Pointe de la Tête Noire, then back the same way, as the tourism office describes it.',
    shapeNote: 'A there-and-back on the coastal path from the port of Saint-Aygulf to the Pointe de la Tête Noire; the board publishes the one-way path (3.4 km, 10 m of climb, 1:30 h), walked back the same way here (6.8 km, 1:45 h measured).',
    elevationText: 'Official 3.4 km one way, 10 m of climb, 1 h 30 (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com; no difficulty level given); walked as a there-and-back on the same path: 6.8 km measured on the board’s GPX, about 20 m of climb, 1 h 45, between sea level and 7 m. The stored line follows the board’s own GPX out and back.',
    photo: null,
    photoWanted: 'the coastal path above one of the small rocky coves of Saint-Aygulf, with the red rocks and the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'A few passages go over rocks above the sea, the page warns: keep your dog close and on a short lead there'
    ],
    terrainType: 'Coastal path over rocks and beaches',
    shadeDesc: 'Almost no shade: the path runs in the open along the sea.',
    terrainDesc: 'The old customs officers’ path follows the wild coast of Saint-Aygulf between land and sea, over rocks and through small coves and beaches. It is almost flat all the way to the dark rocks of the Pointe de la Tête Noire.',
    waterDesc: 'No drinking water is given by the tourism office on this walk. Bring water and a bowl for your dog, and don’t let it drink sea water.',
    dogNotes: 'The page gives no rule for the beaches you pass: check the signs at each beach before you let your dog on the sand. On the rocky passages keep it on a short lead.',
    tips: 'Start at the port of Saint-Aygulf, with parking on the Avenue de la Corniche d’Or: the page gives 3.4 km and 1 h 30 for the path one way; there and back it is 6.8 km, about 1 h 45 of walking. Go outside the summer season, when the coves are quiet.',
    desc: 'A flat there-and-back on the old customs officers’ path along the wild coast of Saint-Aygulf, through small rocky coves to the Pointe de la Tête Noire: 6.8 km there and back, about 1 h 45 (Estérel Côte d’Azur gives 3.4 km one way).',
    sources: [
      EC_SRC('Randonnée : Sentier des Douaniers (Sentier du littoral) – Saint-Aygulf'),
      'Figures for the walk back measured on the board’s GPX (Terrarium elevation model): 6.82 km there and back'
    ],
    links: EC_LINKS('Randonnée : Sentier des Douaniers (Sentier du littoral) – Saint-Aygulf', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-sentier-des-douaniers-sentier-du-littoral-saint-aygulf/'),
    line: { guidefile: 'provence-12/randonnee-sentier-des-douaniers-sentier-du-littoral-saint-aygulf.gpx', km: 6.82, ascent: 0, time: '1:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul vecchio sentiero costiero dei doganieri dal porto di Saint-Aygulf oltre la Pointe de Saint-Aygulf, piccole calette rocciose e spiagge fino alla Pointe de la Tête Noire',
      desc: 'Un andata e ritorno pianeggiante sul vecchio sentiero dei doganieri lungo la costa selvaggia di Saint-Aygulf, tra piccole calette rocciose, fino alla Pointe de la Tête Noire: 6,8 km andata e ritorno, circa 1 h 45 (Estérel Côte d’Azur indica 3,4 km solo andata).',
      tips: 'Parti dal porto di Saint-Aygulf, con parcheggio sull’Avenue de la Corniche d’Or: la pagina indica 3,4 km e 1 h 30 per il sentiero solo andata; andata e ritorno sono 6,8 km, circa 1 h 45 di cammino. Vai fuori dalla stagione estiva, quando le calette sono tranquille.',
      terrainType: 'Sentiero costiero tra rocce e spiagge',
      shadeDesc: 'Quasi niente ombra: il sentiero corre allo scoperto lungo il mare.',
      terrainDesc: 'Il vecchio sentiero dei doganieri segue la costa selvaggia di Saint-Aygulf tra terra e mare, sulle rocce e attraverso piccole calette e spiagge. È quasi pianeggiante fino alle rocce scure della Pointe de la Tête Noire.',
      waterDesc: 'L’ufficio del turismo non indica acqua potabile su questo percorso. Porta acqua e una ciotola per il cane e non lasciargli bere acqua di mare.',
      dogNotes: 'La pagina non indica regole per le spiagge che attraversi: controlla i cartelli di ogni spiaggia prima di lasciare il cane sulla sabbia. Nei passaggi rocciosi tienilo al guinzaglio corto.',
      startLabel: 'Il porto di Saint-Aygulf (Fréjus), la partenza ufficiale',
      start: 'Parti dal porto di Saint-Aygulf: parcheggia nel parcheggio sull’Avenue de la Corniche d’Or (dalla D559 da Saint-Raphaël o dalla D7 da Roquebrune-sur-Argens) e raggiungi a piedi il porto.',
      sequence: 'Dal porto di Saint-Aygulf segui la costa sul sentiero dei doganieri verso la Pointe de Saint-Aygulf. Non ci sono veri bivi: il sentiero è segnato e resta lungo il mare. È quasi pianeggiante e ti porta attraverso le calette di Pont de Bois, Louvans, dei Corailleurs e del Four à Chaux e oltre diverse spiagge fino alla Pointe de la Tête Noire. Alcuni passaggi sono sulle rocce; se uno è chiuso, la pagina dice che una breve deviazione sulla strada lo aggira. Dalla Pointe de la Tête Noire torna per la stessa via.',
      switches: 'Dal porto lungo il sentiero costiero verso la Pointe de Saint-Aygulf; attraverso le calette di Pont de Bois, Louvans, dei Corailleurs e del Four à Chaux; fino alla Pointe de la Tête Noire; ritorno per la stessa via.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Alcuni passaggi sono sulle rocce sopra il mare, avverte la pagina: lì tieni il cane vicino e al guinzaglio corto'
      ]
    }
  },
  // ───────────────────────── randonnee-tour-des-lacs-des-peguieres (Saint-Raphaël)
  {
    id: 'provence-lacs-des-peguieres-valescure-saint-raphael',
    key: 'randonnee-tour-des-lacs-des-peguieres',
    name: 'Lacs des Péguières loop from Valescure',
    slug: 'lacs-des-peguieres-loop-from-valescure',
    itName: 'Anello dei Lacs des Péguières da Valescure',
    gloss: 'a loop from the Rue Jean Rostand in Valescure through a valley of mimosas, across a ford and along the Piste Castelli to the three small lakes of the Péguières on the edge of the Estérel and back',
    pageName: 'Randonnée : Tour des Lacs des Peguières',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-tour-des-lacs-des-peguieres/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : rue Jean Rostand · Boucle · Distance : 6 km · Dénivelé : +130 m · Durée : 2h00',
    area: 'Rue Jean Rostand – vallon des mimosas – pont de Barban – Lacs des Péguières (Saint-Raphaël)',
    km1: 6.0,
    distance: 6.0,
    elevation: 63,
    hours: '1.75',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): a loop from the Rue Jean Rostand in Valescure, Saint-Raphaël (start point from the board’s GPX, 43.45918, 6.802934; the page gives no GPS point), to the lakes of the Péguières on the western edge of the Massif de l’Estérel. The page gives 6 km, 130 m and 2 h, no difficulty level; measured on the board’s GPX 5.99 km and 63 m: the page’s climb is more than 40% above the measured one, so the measured figures are used (6.0 km, 63 m, 1 h 45 measured DIN time; the page gives 6 km, 130 m, 2 h). Commune: Saint-Raphaël (Var). Waymarks: yellow around the lakes, as the page says. Roads, as the page gives them: the start beside the Rue Jean Rostand at the entrance to a housing estate (bus line 6, stop “Rostand”, 350 m down the street); the walk is on a valley path, the Piste Castelli (300 m), hillside paths round the lakes and the wide track back to the start. A low wooded walk (high point 108 m measured) through mimosa woods and round three small lakes with water turtles, not a village stroll. The page warns that the ford may be impassable after rain. No flocks in the page text. ' + EST_COMMENT,
    startLabel: 'The roadside parking on the Rue Jean Rostand before the Parcs de Valescure 5 and 6 estate (Saint-Raphaël), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Rue Jean Rostand in Valescure, Saint-Raphaël: from the Avenue des Golfs drive 350 m up the street and park on the right before the entrance to the Parcs de Valescure 5 and 6 estate. By bus, take line 6 to the stop “Rostand” and walk 350 m up the street.',
      sequence: 'Go past the white barrier on the right just before the entrance to the estate and follow the path into the valley among the mimosas for 600 m. About a hundred metres past the electricity pylon, turn right: you ford the stream and climb the other side. Then turn left. After 550 m you reach the Piste Castelli at the little bridge of Barban: follow the track right to the site of the Péguières 300 m further on. Go past the barrier and follow the yellow waymarks to the left on a path along the hillside. After 500 m, where the yellow waymarks go down to the right towards the first lake, stay high and carry straight on along the path. You soon reach a small white hut with a fine view of the Bonnet de Capelan, a little summit with a cap of red rock. The path then enters the woods along an avenue of mimosas. Cross the little bridge over a stream on the right, then turn right again on a stony path to a second hut. Carry on left, uphill, to the second lake and its tiny island. Follow the shore until you meet the yellow waymarks again, then leave the lake to the right. The yellow waymarks take you past the third small lake, dry in summer and lined with mimosas in winter; about 200 m further on you reach the first lake. From there, take the wide track to the right and climb back to the start.',
      switches: 'Past the white barrier into the mimosa valley, 600 m; right 100 m past the pylon, ford the stream; left, 550 m to the Piste Castelli at the bridge of Barban; right 300 m to the Péguières; past the barrier, yellow waymarks left along the hillside; after 500 m stay high, straight on, to the white hut; through the mimosas, right over the little bridge, right on the stony path to the second hut; left uphill to the second lake; along the shore to the yellow waymarks, right; past the third lake to the first lake; right on the wide track back to the start.'
    },
    routeNumbers: 'From the Rue Jean Rostand, walk past the white barrier into the mimosa valley, across the ford and along the Piste Castelli to the Péguières, then follow the yellow waymarks round the lakes and the wide track back up to the start, as the tourism office describes it.',
    shapeNote: 'A loop from Valescure through a mimosa valley to the three small lakes of the Péguières and back, as the board publishes it (6 km, 2:00 h on the page; measured 6.0 km, 63 m of climb, 1:45 h).',
    elevationText: 'Official 6 km loop, 130 m of climb, 2 h (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com; no difficulty level given); measured on the board’s GPX: 6.0 km, 63 m of climb, between 63 m and 108 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the path through a tunnel of flowering mimosa beside one of the Péguières lakes, with the red cap of the Bonnet de Capelan behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The walk fords a stream near the start: after rain the crossing may not be possible, the page warns, so go in a dry spell',
      HUNT[0]
    ],
    terrainType: 'Valley paths, forest tracks and lakeside paths',
    shadeDesc: 'The mimosa valley and the woods round the lakes give some shade; the hillside path is open.',
    terrainDesc: 'A path follows a valley full of mimosas, crosses a stream at a ford and joins the forest track to the Péguières, three small lakes on the edge of the Estérel with water turtles. Hillside paths look across to the red-capped Bonnet de Capelan before winding through mimosa woods round the lakes.',
    waterDesc: 'The page names no drinking water; the stream and the lakes are on the way, but the lakes are home to protected turtles. Bring water and a bowl for your dog.',
    dogNotes: EST_LEAD + ' Keep your dog out of the lakes: the page asks walkers not to disturb the water turtles that live there.',
    tips: 'Start on the Rue Jean Rostand in Valescure (bus line 6, stop “Rostand”): 6 km, about 1 h 45 measured (the page gives 130 m and 2 h). The page says the best time is late January to early March, when the mimosas flower; picking mimosa is banned.',
    desc: 'A loop from Valescure through a valley of mimosas and across a ford to the three small turtle lakes of the Péguières on the edge of the Estérel: 6 km, about 1 h 45 as measured on the Estérel Côte d’Azur line.',
    sources: [
      EC_SRC('Randonnée : Tour des Lacs des Peguières'),
      'Figures measured on the board’s GPX (Terrarium elevation model): 5.99 km, 63 m of climb',
      EST_SRC
    ],
    links: [...EC_LINKS('Randonnée : Tour des Lacs des Peguières', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-tour-des-lacs-des-peguieres/'), EST_LINK],
    line: { guidefile: 'provence-12/randonnee-tour-des-lacs-des-peguieres.gpx', km: 5.99, ascent: 63, time: '1:45' },
    it: {
      gloss: 'un anello dalla Rue Jean Rostand a Valescure in un vallone di mimose, attraverso un guado e lungo la Piste Castelli fino ai tre laghetti delle Péguières al margine dell’Estérel, e ritorno',
      desc: 'Un anello da Valescure in un vallone di mimose e attraverso un guado fino ai tre laghetti delle tartarughe delle Péguières, al margine dell’Estérel: 6 km, circa 1 h 45 come misurato sulla traccia di Estérel Côte d’Azur.',
      tips: 'Parti dalla Rue Jean Rostand a Valescure (bus linea 6, fermata “Rostand”): 6 km, circa 1 h 45 misurati (la pagina indica 130 m e 2 h). La pagina dice che il momento migliore va da fine gennaio a inizio marzo, quando fioriscono le mimose; raccoglierle è vietato.',
      terrainType: 'Sentieri di vallone, piste forestali e sentieri lungo i laghi',
      shadeDesc: 'Il vallone delle mimose e i boschi attorno ai laghi danno un po’ d’ombra; il sentiero a mezza costa è scoperto.',
      terrainDesc: 'Un sentiero segue un vallone pieno di mimose, attraversa un ruscello a guado e raggiunge la pista forestale delle Péguières, tre laghetti al margine dell’Estérel abitati da tartarughe d’acqua. Sentieri a mezza costa guardano verso il Bonnet de Capelan dal cappello di roccia rossa prima di snodarsi tra le mimose attorno ai laghi.',
      waterDesc: 'La pagina non indica acqua potabile; lungo il percorso ci sono il ruscello e i laghi, ma i laghi ospitano tartarughe protette. Porta acqua e una ciotola per il cane.',
      dogNotes: EST_LEAD_IT + ' Tieni il cane fuori dai laghi: la pagina chiede di non disturbare le tartarughe d’acqua che ci vivono.',
      startLabel: 'Il parcheggio lungo la Rue Jean Rostand prima del complesso Parcs de Valescure 5 e 6 (Saint-Raphaël), la partenza ufficiale',
      start: 'Parti dalla Rue Jean Rostand a Valescure, Saint-Raphaël: dall’Avenue des Golfs sali in auto per 350 m e parcheggia a destra prima dell’ingresso del complesso Parcs de Valescure 5 e 6. In bus prendi la linea 6 fino alla fermata “Rostand” e risali la via a piedi per 350 m.',
      sequence: 'Oltrepassa la sbarra bianca a destra, appena prima dell’ingresso del complesso, e segui il sentiero che entra nel vallone tra le mimose per 600 m. Un centinaio di metri dopo il traliccio dell’elettricità gira a destra: guadi il ruscello e risali dall’altra parte. Poi gira a sinistra. Dopo 550 m arrivi alla Piste Castelli presso il ponticello di Barban: segui la pista a destra fino al sito delle Péguières, 300 m più avanti. Oltrepassa la sbarra e segui a sinistra il segnavia giallo su un sentiero a mezza costa. Dopo 500 m, dove il segnavia giallo scende a destra verso il primo lago, resta in quota e prosegui dritto sul sentiero. Arrivi presto a una piccola capanna bianca con una bella vista sul Bonnet de Capelan, una cimetta con un cappello di roccia rossa. Il sentiero entra poi nel bosco lungo un viale di mimose. Attraversa a destra il ponticello su un ruscello, poi gira di nuovo a destra su un sentiero sassoso fino a una seconda capanna. Prosegui a sinistra in salita fino al secondo lago e al suo minuscolo isolotto. Segui la riva finché ritrovi il segnavia giallo, poi lascia il lago a destra. Il segnavia giallo ti fa passare dal terzo laghetto, asciutto d’estate e circondato di mimose d’inverno; circa 200 m dopo raggiungi il primo lago. Da lì prendi a destra la pista larga e risali fino alla partenza.',
      switches: 'Oltre la sbarra bianca nel vallone delle mimose, 600 m; a destra 100 m dopo il traliccio, guado del ruscello; a sinistra, 550 m fino alla Piste Castelli al ponticello di Barban; a destra 300 m fino alle Péguières; oltre la sbarra, segnavia giallo a sinistra a mezza costa; dopo 500 m resta in quota, dritto, fino alla capanna bianca; tra le mimose, a destra sul ponticello, a destra sul sentiero sassoso fino alla seconda capanna; a sinistra in salita fino al secondo lago; lungo la riva fino al segnavia giallo, a destra; oltre il terzo lago fino al primo; a destra sulla pista larga fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Vicino alla partenza il percorso guada un ruscello: dopo la pioggia il passaggio può essere impossibile, avverte la pagina, quindi vai in un periodo asciutto',
        HUNT[1]
      ]
    }
  },
  // ───────────────────────── trail-trail-des-mange-lamberts (Puget-sur-Argens)
  {
    id: 'provence-foret-du-defens-lieutenante-puget-sur-argens',
    key: 'trail-trail-des-mange-lamberts',
    name: 'Forêt du Défens loop from La Lieutenante',
    slug: 'foret-du-defens-loop-from-la-lieutenante',
    itName: 'Anello della Forêt du Défens da La Lieutenante',
    gloss: 'a loop from the Aire Guy Manganelli at La Lieutenante near Puget-sur-Argens along the Piste des Lauriers and up narrow paths through the forest of the Défens to the foot of the Colle du Rouet, back past two small lakes',
    pageName: 'Trail : Trail des Mange Lamberts',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/trail-trail-des-mange-lamberts/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Aire Guy Manganelli · Boucle · Distance : 7,5 km · Dénivelé : +130 m · Durée : 1h00 · Difficulté : Difficile',
    area: 'Aire Guy Manganelli – Piste des Lauriers – forêt du Défens – Colle du Rouet – petits lacs (Puget-sur-Argens)',
    km1: 7.5,
    distance: 7.5,
    elevation: 130,
    hours: '2.25',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): the tourism office publishes it as a trail-running course (“Trail des Mange Lamberts”, itinerary 4, sky-blue “Trail” signs; 1 h running time, Difficile as a run); ORMA walks it at walking pace and names it by the place. The page gives 7.5 km and 130 m; measured on the board’s GPX 7.69 km and 151 m, within the tolerances, so the page’s km and climb are used with the measured DIN walking time of 2 h 15. Commune: Puget-sur-Argens (Var), on the boundary with Bagnols-en-Forêt; the communal forest of the Défens below the Colle du Rouet, not the Estérel massif proper. Roads, as the page gives them: none; the course alternates forest tracks (Piste des Lauriers, de Beaumeruine, de la Griotte) and narrow paths. Low hill walk (high point 166 m measured) through forest over rhyolite. The page warns of a slippery, technical descent near the commune boundary. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The Aire Guy Manganelli opposite the entrance to the Domaine de la Lieutenante (Puget-sur-Argens), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Aire Guy Manganelli, the car park opposite the entrance to the Domaine de la Lieutenante, reached from Puget-sur-Argens by the Boulevard Général Leclerc.',
      sequence: 'After reading the information board at the end of the car park, take the Piste des Lauriers for 200 m to the first marker post, then follow the sky-blue “Trail” direction signs, route 4, all the way round. The Piste des Lauriers is an easy start. At marker 13, which points left, leave the track for the narrow, winding paths of the forest of the Défens. A rocky path climbs, with stretches over bare rhyolite, to the top of the first hill. Cross the Piste de Beaumeruine at marker 10 and carry on along a path to the foot of the slopes of the Colle du Rouet. At marker 15, turn left and head west through the woods along the foot of the massif. Pass marker 6 and follow the Piste de la Griotte, still westwards, but leave it soon at marker 5 for a small path along the commune boundary, marked by stones in the ground between Puget-sur-Argens and Bagnols-en-Forêt. Take care: a slippery, technical descent brings you to a small lake, then back to the track at marker 4. Head back towards the start past another small lake, on tracks and narrow paths in turn, and finish on the last 400 m of the Piste des Lauriers you took at the start.',
      switches: 'Piste des Lauriers 200 m to the first marker, then sky-blue “Trail” signs, route 4; left at marker 13 onto narrow forest paths; rocky climb over rhyolite to the first hilltop; across the Piste de Beaumeruine at marker 10; left at marker 15, west along the foot of the Colle du Rouet; past marker 6 on the Piste de la Griotte; marker 5, small path along the commune boundary; slippery descent to a small lake, track at marker 4; past a small lake back to the last 400 m of the Piste des Lauriers.'
    },
    routeNumbers: 'From the Aire Guy Manganelli, follow the sky-blue “Trail” signs of route 4 along the Piste des Lauriers, then up the forest paths of the Défens past markers 13, 10, 15, 6, 5 and 4 and back down the Piste des Lauriers to the car park, as the tourism office describes it.',
    shapeNote: 'A loop from La Lieutenante through the forest of the Défens below the Colle du Rouet and back past two small lakes; the board publishes it as a trail-running course (7.5 km, 130 m of climb), walked here in about 2:15 h.',
    elevationText: 'Official 7.5 km loop, 130 m of climb, 1 h running time, Difficile as a trail run, between 71 m and 166 m (Estérel Côte d’Azur tourism office, trail page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 7.7 km, 151 m, about 2 h 15 at walking pace. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'a narrow path over red rhyolite in the forest of the Défens, with the valley of the Argens and the Rocher de Roquebrune in the distance',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'Near the commune boundary the page warns of a slippery, technical descent: take it slowly and keep your dog on a short lead',
      'The climb to the first hilltop is on a rocky path over bare rhyolite, rough on paws in the heat'
    ],
    terrainType: 'Forest tracks and narrow rocky paths',
    shadeDesc: 'Some stretches run through woodland at the foot of the Colle du Rouet; the tracks and the rocky hilltop are in the sun.',
    terrainDesc: 'Wide forest tracks alternate with narrow, winding paths through the communal forest of the Défens, climbing over bare red rhyolite to a hilltop with views over the valley of the Argens and the Rocher de Roquebrune. The way back passes two small lakes in the woods.',
    waterDesc: NO_WATER,
    dogNotes: 'Trail runners use these narrow paths: keep your dog close and step aside to let them pass. The small lakes are on the way back, but bring water all the same.',
    tips: 'Start at the Aire Guy Manganelli opposite the Domaine de la Lieutenante, with a picnic area: 7.5 km with 130 m of climb, about 2 h 15 at walking pace (the tourism office lists it as a 1 h trail run). Autumn to spring suits it best.',
    desc: 'A loop from La Lieutenante near Puget-sur-Argens on forest tracks and narrow rocky paths through the forest of the Défens, with views over the Argens valley: 7.5 km, about 2 h 15 at walking pace on the Estérel Côte d’Azur trail course.',
    sources: [
      EC_SRC('Trail : Trail des Mange Lamberts')
    ],
    links: EC_LINKS('Trail : Trail des Mange Lamberts', 'https://circuits.esterel-cotedazur.com/itineraire/trail-trail-des-mange-lamberts/'),
    line: { guidefile: 'provence-12/trail-trail-des-mange-lamberts.gpx', km: 7.69, ascent: 151, time: '2:15' },
    it: {
      gloss: 'un anello dall’Aire Guy Manganelli a La Lieutenante vicino a Puget-sur-Argens lungo la Piste des Lauriers e su per stretti sentieri nella foresta del Défens fino ai piedi della Colle du Rouet, ritorno oltre due laghetti',
      desc: 'Un anello da La Lieutenante vicino a Puget-sur-Argens su piste forestali e stretti sentieri rocciosi nella foresta del Défens, con vista sulla valle dell’Argens: 7,5 km, circa 2 h 15 a passo di camminata sul percorso trail di Estérel Côte d’Azur.',
      tips: 'Parti dall’Aire Guy Manganelli di fronte al Domaine de la Lieutenante, con area picnic: 7,5 km con 130 m di dislivello, circa 2 h 15 a passo di camminata (l’ufficio del turismo lo indica come trail di 1 h di corsa). Da autunno a primavera è il periodo migliore.',
      terrainType: 'Piste forestali e stretti sentieri rocciosi',
      shadeDesc: 'Alcuni tratti passano nel bosco ai piedi della Colle du Rouet; le piste e la cima rocciosa sono al sole.',
      terrainDesc: 'Larghe piste forestali si alternano a sentieri stretti e tortuosi nella foresta comunale del Défens, che salgono sulla riolite rossa nuda fino a una cima con vista sulla valle dell’Argens e sul Rocher de Roquebrune. Il ritorno passa vicino a due laghetti nel bosco.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Su questi sentieri stretti corrono i trail runner: tieni il cane vicino e fatti da parte per lasciarli passare. Al ritorno passi vicino ai laghetti, ma porta comunque acqua.',
      startLabel: 'L’Aire Guy Manganelli di fronte all’ingresso del Domaine de la Lieutenante (Puget-sur-Argens), la partenza ufficiale',
      start: 'Parti dall’Aire Guy Manganelli, il parcheggio di fronte all’ingresso del Domaine de la Lieutenante, raggiunto da Puget-sur-Argens per il Boulevard Général Leclerc.',
      sequence: 'Dopo aver letto il pannello informativo in fondo al parcheggio, prendi la Piste des Lauriers per 200 m fino alla prima palina, poi segui per tutto il giro i cartelli direzionali azzurri “Trail”, percorso 4. La Piste des Lauriers è un inizio facile. Alla palina 13, che indica a sinistra, lascia la pista per i sentieri stretti e tortuosi della foresta del Défens. Un sentiero roccioso sale, con tratti sulla riolite nuda, fino alla cima della prima collina. Attraversa la Piste de Beaumeruine alla palina 10 e prosegui su un sentiero fino ai piedi dei pendii della Colle du Rouet. Alla palina 15 gira a sinistra e vai verso ovest nel bosco lungo i piedi del massiccio. Oltrepassa la palina 6 e segui la Piste de la Griotte, sempre verso ovest, ma lasciala presto alla palina 5 per un sentierino lungo il confine comunale, segnato da cippi a terra tra Puget-sur-Argens e Bagnols-en-Forêt. Attenzione: una discesa scivolosa e tecnica porta a un laghetto, poi di nuovo alla pista alla palina 4. Torna verso la partenza oltre un altro laghetto, alternando piste e sentieri stretti, e finisci sugli ultimi 400 m della Piste des Lauriers presa all’andata.',
      switches: 'Piste des Lauriers 200 m fino alla prima palina, poi cartelli azzurri “Trail”, percorso 4; a sinistra alla palina 13 sui sentieri stretti nel bosco; salita rocciosa sulla riolite fino alla prima cima; oltre la Piste de Beaumeruine alla palina 10; a sinistra alla palina 15, verso ovest ai piedi della Colle du Rouet; oltre la palina 6 sulla Piste de la Griotte; palina 5, sentierino lungo il confine comunale; discesa scivolosa fino a un laghetto, pista alla palina 4; oltre un laghetto fino agli ultimi 400 m della Piste des Lauriers.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Vicino al confine comunale la pagina avverte di una discesa scivolosa e tecnica: falla con calma e tieni il cane al guinzaglio corto',
        'La salita alla prima cima è su un sentiero roccioso sulla riolite nuda, dura per le zampe col caldo'
      ]
    }
  },
  // ───────────────────────── trail-trail-hermes-esterel-10km (Fréjus)
  {
    id: 'provence-vallon-de-barban-cocteau-frejus',
    key: 'trail-trail-hermes-esterel-10km',
    name: 'Vallon de Barban and Pas de la Louve loop from the Chapelle Cocteau',
    slug: 'vallon-de-barban-and-pas-de-la-louve-loop-from-the-chapelle-cocteau',
    itName: 'Anello del Vallon de Barban e del Pas de la Louve dalla Chapelle Cocteau',
    gloss: 'a loop from the Chapelle Cocteau in Fréjus up the Roman Voie Aurélienne to the Route d’Italie, down to the Pont de la Bécasse, up the Val des Cèdres and the Vallon de Barban in the western Estérel and back over a ridge and the Pas de la Louve',
    pageName: 'Trail – Trail Hermès Estérel (10km)',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/trail-trail-hermes-esterel-10km/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking de la Chapelle Cocteau à Fréjus · Boucle · Distance : 10,25 km · Dénivelé : +270 m · Durée : 00h48 · Difficulté : Moyen',
    area: 'Chapelle Cocteau – Voie Aurélienne – Pont de la Bécasse – Val des Cèdres – Vallon de Barban – Piste de l’Essuyadou – Pas de la Louve (Fréjus)',
    km1: 10.3,
    distance: 10.3,
    elevation: 270,
    hours: '3.25',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae GPX): the tourism office publishes it as a trail-running course (the 10 km course of the Trail Hermès Estérel, run each April; 48 min running time, Moyen); ORMA walks it at walking pace and names it by the place. The page gives 10.25 km and 270 m; measured on the board’s GPX 10.21 km and 255 m, within the tolerances, so the page’s km and climb are used with the measured DIN walking time of 3 h 15. Commune: Fréjus (Var), western Massif de l’Estérel. Start: the page’s itinerary gives the Chapelle Cocteau car park (43.4716, 6.7704); the facts packet’s start and step list were empty, so the directions come from the page’s own ITINÉRAIRE text. Roads, as the page gives them: a stretch on the Route d’Italie from the top of the Voie Aurélienne down to the Pont de la Bécasse (no length given, and the page does not say whether it is tarmac), and the Route d’Italie crossed at the Pas de la Louve; the rest is paths and forest tracks (Piste du Porfait, Piste Castelli about 1.1 km, Piste de l’Essuyadou). Hill walk, high point 252 m measured, with sea views. No flocks in the page text. ' + EST_COMMENT,
    startLabel: 'The Chapelle Cocteau car park (Fréjus), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the free car park of the Chapelle Cocteau in Fréjus: from the A8 exit 38, turn left at the roundabout towards Cannes and Mandelieu and drive 2 km to a roundabout, with the entrance to the Parc Cocteau straight ahead.',
      sequence: 'From the car park, go round behind the gate and take the path that leaves at once to the right. Follow it left along the trees to a wider path. Turn right, pass the electricity pylon and, at the next junction, take the Roman Voie Aurélienne up to the left to the Route d’Italie. At the road turn right and carry straight on down to the Pont de la Bécasse. Cross the bridge towards Agay and Saint-Raphaël and take the path straight away on the left. Climb the Val des Cèdres to the Piste du Porfait, a junction of several ways. Carry straight on to the Piste Castelli and follow it for about 1.1 km into the Vallon de Barban. At the second hairpin bend to the right, there is a clump of mimosas on your left: take the path into it, between the two hills. At the next junction go right up the hillside, then left, and 1.25 km further on you reach the Piste de l’Essuyadou. Turn left there, with a view of the sea, as far as a hairpin bend to the left at the bottom of a small valley; shortly after, take the path on the right up to the top of the hill above you. On the ridge, at the junction, carry straight on to the Pas de la Louve, where you meet the Route d’Italie. Cross the road and keep straight on down to the wooded area you walked through at the start, then take the path back to the car park.',
      switches: 'Behind the gate, at once right; left along the trees to a wider path, right past the pylon; left up the Voie Aurélienne to the Route d’Italie; right down the road to the Pont de la Bécasse; across the bridge, at once left; up the Val des Cèdres to the Piste du Porfait; straight on along the Piste Castelli 1.1 km into the Vallon de Barban; at the second right hairpin, left into the mimosas; right up the hillside, then left, 1.25 km to the Piste de l’Essuyadou; left to the hairpin in the valley, then right up to the ridge; straight on to the Pas de la Louve; across the Route d’Italie, straight down to the start.'
    },
    routeNumbers: 'From the Chapelle Cocteau car park, walk up the Voie Aurélienne to the Route d’Italie, then down to the Pont de la Bécasse, up the Val des Cèdres and the Piste Castelli into the Vallon de Barban, along the Piste de l’Essuyadou and over the ridge to the Pas de la Louve and back down to the chapel, as the tourism office describes it.',
    shapeNote: 'A loop from the Chapelle Cocteau through the valleys and ridges of the western Estérel; the board publishes it as a trail-running course (10.25 km, 270 m of climb), walked here in about 3:15 h.',
    elevationText: 'Official 10.25 km loop, 270 m of climb, 48 min running time, Moyen, between 75 m and 252 m (Estérel Côte d’Azur tourism office, trail page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 10.2 km, 255 m, about 3 h 15 at walking pace. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the path through the mimosas of the Vallon de Barban, or the sea view from the Piste de l’Essuyadou',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      HUNT[0]
    ],
    terrainType: 'Forest tracks, paths and a stretch of forest road',
    shadeDesc: 'Some woodland at the start and in the valleys; much of the walk is on open tracks and ridges in the sun.',
    terrainDesc: 'Paths and forest tracks link the valleys of the western Estérel: the Roman Voie Aurélienne, the Val des Cèdres, the Vallon de Barban with its mimosas and the Piste de l’Essuyadou with a view of the sea. A ridge path leads to the Pas de la Louve before you drop back to the woods by the Chapelle Cocteau.',
    waterDesc: NO_WATER,
    dogNotes: EST_LEAD + ' Keep it close on the Route d’Italie down to the Pont de la Bécasse and where you cross it at the Pas de la Louve.',
    tips: 'Start at the free car park of the Chapelle Cocteau in Fréjus: 10.25 km with 270 m of climb, about 3 h 15 at walking pace (the tourism office lists it as a 48 min trail run). The race itself is held once a year, usually in April: avoid that day. The chapel, a listed monument, is closed on Sundays, Mondays and public holidays.',
    desc: 'A loop from the Chapelle Cocteau in Fréjus along the Roman Voie Aurélienne, through the Vallon de Barban and over the Pas de la Louve in the western Estérel, with views of the sea: 10.25 km, about 3 h 15 at walking pace on the Estérel Côte d’Azur trail course.',
    sources: [
      EC_SRC('Trail – Trail Hermès Estérel (10km)'),
      EST_SRC
    ],
    links: [...EC_LINKS('Trail – Trail Hermès Estérel (10km)', 'https://circuits.esterel-cotedazur.com/itineraire/trail-trail-hermes-esterel-10km/'), EST_LINK],
    line: { guidefile: 'provence-12/trail-trail-hermes-esterel-10km.gpx', km: 10.21, ascent: 255, time: '3:15' },
    it: {
      gloss: 'un anello dalla Chapelle Cocteau a Fréjus su per la romana Voie Aurélienne fino alla Route d’Italie, giù fino al Pont de la Bécasse, su per il Val des Cèdres e il Vallon de Barban nell’Estérel occidentale e ritorno per una cresta e il Pas de la Louve',
      desc: 'Un anello dalla Chapelle Cocteau a Fréjus lungo la romana Voie Aurélienne, attraverso il Vallon de Barban e oltre il Pas de la Louve nell’Estérel occidentale, con vista sul mare: 10,25 km, circa 3 h 15 a passo di camminata sul percorso trail di Estérel Côte d’Azur.',
      tips: 'Parti dal parcheggio gratuito della Chapelle Cocteau a Fréjus: 10,25 km con 270 m di dislivello, circa 3 h 15 a passo di camminata (l’ufficio del turismo lo indica come trail di 48 min di corsa). La gara si corre una volta l’anno, di solito ad aprile: evita quel giorno. La cappella, monumento storico, è chiusa la domenica, il lunedì e nei giorni festivi.',
      terrainType: 'Piste forestali, sentieri e un tratto di strada forestale',
      shadeDesc: 'Un po’ di bosco alla partenza e nei valloni; gran parte del giro è su piste e creste aperte al sole.',
      terrainDesc: 'Sentieri e piste forestali collegano i valloni dell’Estérel occidentale: la romana Voie Aurélienne, il Val des Cèdres, il Vallon de Barban con le sue mimose e la Piste de l’Essuyadou con vista sul mare. Un sentiero di cresta porta al Pas de la Louve prima di riscendere nel bosco presso la Chapelle Cocteau.',
      waterDesc: NO_WATER_IT,
      dogNotes: EST_LEAD_IT + ' Tienilo vicino sulla Route d’Italie fino al Pont de la Bécasse e dove la attraversi al Pas de la Louve.',
      startLabel: 'Il parcheggio della Chapelle Cocteau (Fréjus), la partenza ufficiale',
      start: 'Parti dal parcheggio gratuito della Chapelle Cocteau a Fréjus: dall’uscita 38 della A8 gira a sinistra alla rotonda verso Cannes e Mandelieu e prosegui per 2 km fino a una rotonda, con l’ingresso del Parc Cocteau proprio di fronte.',
      sequence: 'Dal parcheggio passa dietro il cancello e prendi il sentiero che parte subito a destra. Seguilo a sinistra lungo gli alberi fino a un sentiero più largo. Gira a destra, oltrepassa il traliccio dell’elettricità e, all’incrocio successivo, prendi a sinistra la romana Voie Aurélienne che sale fino alla Route d’Italie. Alla strada gira a destra e prosegui dritto in discesa fino al Pont de la Bécasse. Attraversa il ponte in direzione di Agay e Saint-Raphaël e prendi subito il sentiero a sinistra. Risali il Val des Cèdres fino alla Piste du Porfait, un incrocio di più vie. Prosegui dritto fino alla Piste Castelli e seguila per circa 1,1 km nel Vallon de Barban. Al secondo tornante a destra c’è un boschetto di mimose sulla sinistra: prendi il sentiero che vi entra, tra le due colline. All’incrocio successivo vai a destra su per il fianco della collina, poi a sinistra, e 1,25 km dopo raggiungi la Piste de l’Essuyadou. Lì gira a sinistra, con vista sul mare, fino a un tornante a sinistra in fondo a un valloncello; poco dopo prendi il sentiero a destra che sale in cima alla collina sopra di te. Sulla cresta, all’incrocio, prosegui dritto fino al Pas de la Louve, dove incontri la Route d’Italie. Attraversa la strada e continua sempre dritto in discesa fino al bosco attraversato all’andata, poi riprendi il sentiero fino al parcheggio.',
      switches: 'Dietro il cancello, subito a destra; a sinistra lungo gli alberi fino a un sentiero più largo, a destra oltre il traliccio; a sinistra su per la Voie Aurélienne fino alla Route d’Italie; a destra giù per la strada fino al Pont de la Bécasse; oltre il ponte, subito a sinistra; su per il Val des Cèdres fino alla Piste du Porfait; dritto sulla Piste Castelli per 1,1 km nel Vallon de Barban; al secondo tornante a destra, a sinistra tra le mimose; a destra su per il fianco della collina, poi a sinistra, 1,25 km fino alla Piste de l’Essuyadou; a sinistra fino al tornante nel valloncello, poi a destra su fino alla cresta; dritto fino al Pas de la Louve; oltre la Route d’Italie, dritto giù fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        HUNT[1]
      ]
    }
  }
];

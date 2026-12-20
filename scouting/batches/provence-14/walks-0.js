'use strict';
// Provence batch 14 (provence-14), part 0: Pays de Fayence tourist office walk pages on paysdefayence.com (19 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot tarmac',
                     'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano dall’asfalto rovente'];

const NO_WATER = 'No water point is given by the tourist office on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ufficio del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const FAY_SRC = title => `Pays de Fayence tourist office, walk page «${title}» on paysdefayence.com: route, figures, directions and GPX (Apidae)`;
const FAY_LINKS = (title, url) => [{ label: `Pays de Fayence: ${title}`, url }];

const ROUVIERE_TITLE = 'Promenade : La Rouvière – Bagnols-en-forêt';
const ROUVIERE_URL = 'https://www.paysdefayence.com/itineraires/randonnee-la-rouviere/';
const PIGNE_TITLE = 'Promenade: Les Deux sommets de la Pigne – Seillans';
const PIGNE_URL = 'https://www.paysdefayence.com/itineraires/randonnee-les-deux-sommets-de-la-pigne/';
const GRANGE_TITLE = 'Promenade : La Grange Vieille – Tanneron';
const GRANGE_URL = 'https://www.paysdefayence.com/itineraires/randonnee-la-grange-vieille/';
const BORIES_TITLE = 'Promenade : Les Bories – Seillans';
const BORIES_URL = 'https://www.paysdefayence.com/itineraires/randonnee-les-bories-de-seillans/';
const DONAT_TITLE = 'Promenade : Le Vallon de Saint-Donat – Callian';
const DONAT_URL = 'https://www.paysdefayence.com/itineraires/randonnee-le-vallon-de-saint-donat/';

module.exports = [
  // ───────────────────────── La Rouvière, Bagnols-en-Forêt (loop)
  {
    id: 'provence-la-rouviere-bagnols-en-foret',
    key: 'fay-randonnee-la-rouviere',
    name: 'La Rouvière woodland loop from the Plan Pinet road, Bagnols-en-Forêt',
    slug: 'la-rouviere-woodland-loop-from-the-plan-pinet-road-bagnols-en-foret',
    itName: 'Anello nel bosco della Rouvière dalla strada del Plan Pinet, Bagnols-en-Forêt',
    gloss: 'a short loop from the Plan Pinet road near Bagnols-en-Forêt up through pine and oak woods to a track with a view of the sea and the Estérel',
    pageName: ROUVIERE_TITLE,
    page: ROUVIERE_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Route du Plan Pinet, avant le pont dans un virage en épingle · Boucle · Distance : 3 km · Dénivelé : 20 m · Durée : 1 h',
    area: 'Route du Plan Pinet – La Rouvière – Impasse de la Forêt (Bagnols-en-Forêt)',
    km1: 3,
    distance: 3,
    elevation: 20,
    hours: '1',
    comment: 'Pays de Fayence tourist office walk page on paysdefayence.com (Apidae GPX): a short loop from the hairpin on the Route du Plan Pinet, 1.5 km from Bagnols-en-Forêt along the D4 towards Fayence, up a path through the woods to a long track and back on the Chemin du Plan Pinet. The page gives 3 km, 20 m and 1 h; measured on the board’s GPX 2.96 km and 31 m, so the page’s km, climb and time are used. No colour grade on the page; ORMA level from the ground: an easy woodland walk. Commune: Bagnols-en-Forêt (Var). Roads, as the page gives them: a few metres of the Plan Pinet road at the start, a tarmac road crossed at the top of the climb, a short link past the Impasse de la Forêt to the road and the Chemin du Plan Pinet back to the car park (roughly the last kilometre on the GPX); the 1.6 km middle stretch is a track (“piste”); no D-road walked. Woodland walk (pines, oaks, olive trees) with a view of the sea, Saint-Raphaël and the Estérel half-way; high point 324 m. Dogs: the page lists “Animaux acceptés” only, no rule line.',
    startLabel: 'The free car park at the hairpin on the Route du Plan Pinet, before the bridge (Bagnols-en-Forêt), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the free car park in the hairpin bend of the Route du Plan Pinet, just before the bridge, 1.5 km from Bagnols-en-Forêt on the D4 towards Fayence.',
      sequence: 'From the car park, walk a few metres left along the road towards Plan Pinet. Right after the speed-limit sign, take the small path climbing on the right. At the fork keep right and carry on up until you reach a tarmac road. At that junction turn left onto the track and follow it for about 1.6 km through the woods, with a view of the sea, Saint-Raphaël and the Estérel half-way. At the junction with the Impasse de la Forêt, turn right to reach the road a little further on. There, turn left onto the Chemin du Plan Pinet and stay on it, bearing left, back to the car park.',
      switches: 'Left along the road a few metres; right up the small path after the speed-limit sign; right at the fork, up to a tarmac road; left on the track for 1.6 km; right at the Impasse de la Forêt to the road; left on the Chemin du Plan Pinet back to the car park.'
    },
    routeNumbers: 'From the car park on the Route du Plan Pinet, go a few metres along the road, then up the small path on the right to the tarmac road, left along the woodland track for 1.6 km and back down by the Chemin du Plan Pinet, as the tourist office describes it.',
    shapeNote: 'A short loop up through the woods and back along the Chemin du Plan Pinet, as the board publishes it (3 km, 20 m, 1 h).',
    elevationText: 'Official 3 km loop, 20 m of climb, 1 h, between 302 m and 324 m (Pays de Fayence tourist office, walk page on paysdefayence.com). Measured on the board’s GPX: 2.96 km and 31 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the woodland track above Bagnols-en-Forêt among pines and cork oaks, with the view towards the sea and the Estérel',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The start and the last stretch back are on the Plan Pinet road and the Chemin du Plan Pinet: keep your dog close and on the edge where cars pass',
      HEAT_SHADED[0]
    ],
    terrainType: 'Woodland path and track, then a quiet lane',
    shadeDesc: 'The page calls it a walk under the trees; the way back on the Chemin du Plan Pinet is more open.',
    terrainDesc: 'A small path climbs from the Plan Pinet road into woods of tall pines, oaks and a few olive trees, then a long track runs through the forest with a view half-way over the sea, Saint-Raphaël and the Estérel. Cistus flowers in spring and heather in autumn; the walk ends on a lane back to the car park.',
    waterDesc: NO_WATER,
    dogNotes: 'An easy walk with almost no climb; on the way back along the Chemin du Plan Pinet keep your dog on the edge of the lane.',
    tips: 'Park free at the hairpin on the Route du Plan Pinet, 1.5 km from Bagnols-en-Forêt on the D4: 3 km, 20 m of climb, 1 h as the tourist office lists. Good all year outside the hottest summer hours; cistus in spring.',
    desc: 'A short loop from the Plan Pinet road near Bagnols-en-Forêt through pine and oak woods, with a view of the sea and the Estérel half-way: 3 km, 1 h as the Pays de Fayence tourist office lists.',
    sources: [FAY_SRC(ROUVIERE_TITLE)],
    links: FAY_LINKS(ROUVIERE_TITLE, ROUVIERE_URL),
    line: { guidefile: 'provence-14/fay-randonnee-la-rouviere.gpx', km: 2.96, ascent: 20, time: '1:00' },
    it: {
      gloss: 'un breve anello dalla strada del Plan Pinet vicino a Bagnols-en-Forêt su tra pini e querce fino a una pista con vista sul mare e sull’Estérel',
      desc: 'Un breve anello dalla strada del Plan Pinet vicino a Bagnols-en-Forêt tra boschi di pini e querce, con vista sul mare e sull’Estérel a metà strada: 3 km, 1 h come indica l’ufficio del turismo del Pays de Fayence.',
      tips: 'Parcheggia gratis al tornante della Route du Plan Pinet, a 1,5 km da Bagnols-en-Forêt sulla D4: 3 km, 20 m di dislivello, 1 h come indica l’ufficio del turismo. Va bene tutto l’anno, evitando le ore più calde d’estate; cisti in fiore in primavera.',
      terrainType: 'Sentiero e pista nel bosco, poi una stradina tranquilla',
      shadeDesc: 'La pagina lo descrive come un percorso nel sottobosco; il ritorno sul Chemin du Plan Pinet è più aperto.',
      terrainDesc: 'Un piccolo sentiero sale dalla strada del Plan Pinet in un bosco di grandi pini, querce e qualche olivo, poi una lunga pista attraversa la foresta con, a metà strada, la vista sul mare, su Saint-Raphaël e sull’Estérel. Cisti in fiore in primavera ed erica in autunno; il percorso finisce su una stradina che riporta al parcheggio.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un percorso facile quasi senza salita; al ritorno sul Chemin du Plan Pinet tieni il cane sul bordo della strada.',
      startLabel: 'Il parcheggio gratuito al tornante della Route du Plan Pinet, prima del ponte (Bagnols-en-Forêt), la partenza ufficiale',
      start: 'Parti dal parcheggio gratuito nel tornante della Route du Plan Pinet, appena prima del ponte, a 1,5 km da Bagnols-en-Forêt sulla D4 in direzione di Fayence.',
      sequence: 'Dal parcheggio percorri qualche metro di strada a sinistra, verso Plan Pinet. Subito dopo il cartello del limite di velocità prendi il piccolo sentiero che sale a destra. Al bivio tieni la destra e continua a salire fino a una strada asfaltata. A quell’incrocio gira a sinistra sulla pista e seguila per circa 1,6 km nel bosco, con a metà strada la vista sul mare, su Saint-Raphaël e sull’Estérel. All’incrocio con l’Impasse de la Forêt gira a destra per raggiungere la strada poco più avanti. Lì gira a sinistra sul Chemin du Plan Pinet e seguilo, tenendo la sinistra, fino al parcheggio.',
      switches: 'Qualche metro a sinistra sulla strada; a destra sul piccolo sentiero dopo il cartello del limite di velocità; a destra al bivio, su fino a una strada asfaltata; a sinistra sulla pista per 1,6 km; a destra all’Impasse de la Forêt fino alla strada; a sinistra sul Chemin du Plan Pinet fino al parcheggio.',
      hazards: [
        FIRE['83'][1],
        'La partenza e l’ultimo tratto sono sulla strada del Plan Pinet e sul Chemin du Plan Pinet: tieni il cane vicino e sul bordo dove passano le auto',
        HEAT_SHADED[1]
      ]
    }
  },

  // ───────────────────────── Les Deux Sommets de la Pigne, Seillans (lollipop)
  {
    id: 'provence-deux-sommets-de-la-pigne-seillans',
    key: 'fay-randonnee-les-deux-sommets-de-la-pigne',
    name: 'The two summits of La Pigne from the Chapelle Saint-Arnoux, Seillans',
    slug: 'the-two-summits-of-la-pigne-from-the-chapelle-saint-arnoux-seillans',
    itName: 'Le due cime della Pigne dalla Chapelle Saint-Arnoux, Seillans',
    gloss: 'a short walk from the Chapelle Saint-Arnoux above Seillans up the Pigne track to its west summit with the fire lookout and to the calvary on the second summit',
    pageName: PIGNE_TITLE,
    page: PIGNE_URL,
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Chapelle Saint-Arnoux · Boucle · Distance : 3,8 km · Dénivelé : 130 m · Durée : 1 h 30',
    area: 'Chapelle Saint-Arnoux – sommet ouest de la Pigne – calvaire (Seillans)',
    km1: 3.8,
    distance: 3.8,
    elevation: 130,
    hours: '1.5',
    comment: 'Pays de Fayence tourist office walk page on paysdefayence.com (Apidae GPX): from the car park above the Chapelle Saint-Arnoux, 6 km from Seillans on the D19 towards Bargemon, across the D19 and up the Piste de la Pigne to the col with the water tank, a 400 m there-and-back to the west summit (762 m, fire lookout), then on past a second tank to the calvary on the second summit and round back to the climbing track and down the same way. The page gives 3.8 km, 130 m and 1 h 30; measured on the board’s GPX 3.65 km and 112 m, within the tolerances, so the page’s figures are used. No colour grade; ORMA level from the ground: a gentle-to-moderate climb on tracks with a short rocky pitch. Commune: Seillans (Var). Roads, as the page gives them: the D19 is only crossed at the start; the rest is the Pigne track and paths. The page names a short rocky climb (“passage rocheux”) up to the calvary; nothing hands-on or exposed is named. The lookout ladder on the west summit is the firemen’s, not on the route. Dogs: the page lists “Animaux acceptés” only, no rule line.',
    startLabel: 'The car park above the Chapelle Saint-Arnoux on the D19 (Seillans), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park above the Chapelle Saint-Arnoux, 6 km from Seillans on the D19 towards Bargemon.',
      sequence: 'From the car park, walk back down to the D19. Cross straight over and take the Piste de la Pigne going off to the left. Climb for about half an hour to the col, with a water tank on your right. At the tank, turn right towards the summit: a sign shows the west summit (762 m) on the right, 400 m there and back. Enjoy the view over the sea, the Estérel, the Maures, Bargemon, the Col du Bel Homme and the Fayence plain, then come back down to the tank. At the tank, leave the wide track going straight down; bear slightly left and take the path climbing on the right. It becomes a track that passes a second water tank, then drops; about 20 m on you reach a small junction. There, take the path on the right for a short climb among the rocks to the calvary and its view north and east over the Fayence plain and the perched villages. Come back down the same way to the junction, carry on to the right, follow the track round the left bend to the climbing track you came up, and turn right to walk back down to the chapel.',
      switches: 'Back down to the D19 and straight across; left on the Piste de la Pigne, up for about 30 min to the col and tank; right to the west summit (762 m), 400 m there and back; back at the tank, slightly left, then right up the path past a second tank; right at the small junction, short rocky climb to the calvary; back to the junction, right, round the left bend to the climbing track; right and down to the chapel.'
    },
    routeNumbers: 'From the Chapelle Saint-Arnoux, cross the D19 and go up the Piste de la Pigne to the col with the water tank, then right to the west summit and back, on past the second tank up to the calvary and back down the same track, as the tourist office describes it.',
    shapeNote: 'A small loop over the two summits of La Pigne on a stem walked both ways from the Chapelle Saint-Arnoux, with a short there-and-back to the west summit, as the board publishes it (3.8 km, 130 m, 1 h 30).',
    elevationText: 'Official 3.8 km loop, 130 m of climb, 1 h 30, between 658 m and 765 m (Pays de Fayence tourist office, walk page on paysdefayence.com). Measured on the board’s GPX: 3.65 km and 112 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the view from the west summit of La Pigne over the Fayence plain to the Estérel and the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'At the start you cross the D19: keep your dog on a short lead and cross carefully',
      'The last bit up to the calvary is a short rocky climb: let your dog take it slowly and come back down the same way',
      HEAT[0]
    ],
    terrainType: 'Forest track, paths and a short rocky pitch',
    shadeDesc: 'The page gives no detail on shade; the summits are open, with wide views.',
    terrainDesc: 'A forest track climbs from the Chapelle Saint-Arnoux to a col on the Pigne, where a short spur leads to the west summit and its small fire lookout. A second path and track run past another water tank to a short rocky climb up to the calvary, with views from Toulon to Cannes, the Estérel and, to the north, the perched villages and the Préalpes.',
    waterDesc: NO_WATER,
    dogNotes: 'An easy summit walk on tracks; the only rough bit is the short rocky climb to the calvary.',
    tips: 'Park above the Chapelle Saint-Arnoux, 6 km from Seillans on the D19: 3.8 km, 130 m of climb, 1 h 30 as the tourist office lists. Best on a clear day from autumn to spring for the views.',
    desc: 'A short walk from the Chapelle Saint-Arnoux above Seillans up the Pigne track to its two summits, with views to the sea, the Estérel and the perched villages: 3.8 km, 1 h 30 as the Pays de Fayence tourist office lists.',
    sources: [FAY_SRC(PIGNE_TITLE)],
    links: FAY_LINKS(PIGNE_TITLE, PIGNE_URL),
    line: { guidefile: 'provence-14/fay-randonnee-les-deux-sommets-de-la-pigne.gpx', km: 3.65, ascent: 130, time: '1:30' },
    sideTrips: [{ km: 1.3, note: 'there and back to the west summit of the Pigne (762 m) and its fire lookout' }],
    it: {
      gloss: 'un breve percorso dalla Chapelle Saint-Arnoux sopra Seillans su per la pista della Pigne fino alla cima ovest con la vedetta antincendio e al calvario sulla seconda cima',
      desc: 'Un breve percorso dalla Chapelle Saint-Arnoux sopra Seillans su per la pista della Pigne fino alle sue due cime, con vista sul mare, sull’Estérel e sui villaggi arroccati: 3,8 km, 1 h 30 come indica l’ufficio del turismo del Pays de Fayence.',
      tips: 'Parcheggia sopra la Chapelle Saint-Arnoux, a 6 km da Seillans sulla D19: 3,8 km, 130 m di dislivello, 1 h 30 come indica l’ufficio del turismo. Meglio in una giornata limpida dall’autunno alla primavera, per il panorama.',
      terrainType: 'Pista forestale, sentieri e un breve tratto roccioso',
      shadeDesc: 'La pagina non dice nulla sull’ombra; le cime sono aperte, con ampi panorami.',
      terrainDesc: 'Una pista forestale sale dalla Chapelle Saint-Arnoux a un colle sulla Pigne, da dove una breve deviazione porta alla cima ovest con la sua piccola vedetta antincendio. Un altro sentiero e una pista passano accanto a una seconda cisterna fino a una breve salita tra le rocce al calvario, con vista da Tolone a Cannes, sull’Estérel e, a nord, sui villaggi arroccati e sulle Prealpi.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un facile percorso di cima su piste; l’unico tratto più ruvido è la breve salita tra le rocce al calvario.',
      startLabel: 'Il parcheggio sopra la Chapelle Saint-Arnoux sulla D19 (Seillans), la partenza ufficiale',
      start: 'Parti dal parcheggio sopra la Chapelle Saint-Arnoux, a 6 km da Seillans sulla D19 in direzione di Bargemon.',
      sequence: 'Dal parcheggio torna giù fino alla D19. Attraversala dritto e prendi la Piste de la Pigne che parte a sinistra. Sali per circa mezz’ora fino al colle, con una cisterna sulla destra. Alla cisterna gira a destra verso la cima: un cartello indica la cima ovest (762 m) a destra, 400 m andata e ritorno. Goditi la vista sul mare, sull’Estérel, sui Maures, su Bargemon, sul Col du Bel Homme e sulla piana di Fayence, poi torna giù alla cisterna. Alla cisterna lascia la pista larga che scende dritta; tieni leggermente la sinistra e prendi il sentiero che sale a destra. Diventa una pista che passa accanto a una seconda cisterna e poi scende; una ventina di metri dopo arrivi a un piccolo incrocio. Lì prendi il sentiero a destra per una breve salita tra le rocce fino al calvario, con vista a nord e a est sulla piana di Fayence e sui villaggi arroccati. Torna giù per la stessa strada fino all’incrocio, prosegui a destra, segui la pista oltre la curva a sinistra fino alla pista di salita e gira a destra per tornare giù alla cappella.',
      switches: 'Giù fino alla D19 e dritto oltre; a sinistra sulla Piste de la Pigne, su per circa 30 min fino al colle e alla cisterna; a destra alla cima ovest (762 m), 400 m andata e ritorno; di nuovo alla cisterna, leggermente a sinistra, poi a destra su per il sentiero oltre una seconda cisterna; a destra al piccolo incrocio, breve salita tra le rocce al calvario; ritorno all’incrocio, a destra, oltre la curva a sinistra fino alla pista di salita; a destra e giù fino alla cappella.',
      hazards: [
        FIRE['83'][1],
        'Alla partenza attraversi la D19: tieni il cane al guinzaglio corto e attraversa con attenzione',
        'L’ultimo tratto fino al calvario è una breve salita tra le rocce: lascia che il cane lo affronti con calma e torna giù per la stessa strada',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── La Grange Vieille, Tanneron (there and back)
  {
    id: 'provence-grange-vieille-lac-de-saint-cassien',
    key: 'fay-randonnee-la-grange-vieille',
    name: 'La Grange Vieille and the Lac de Saint-Cassien dam view from Belluny, Tanneron',
    slug: 'la-grange-vieille-and-the-lac-de-saint-cassien-dam-view-from-belluny-tanneron',
    itName: 'La Grange Vieille e la vista sulla diga del Lac de Saint-Cassien da Belluny, Tanneron',
    gloss: 'a there-and-back walk from the D94 at Belluny along the H14 track by the Lac de Saint-Cassien, past old ruins and down through the woods to the shore facing the dam',
    pageName: GRANGE_TITLE,
    page: GRANGE_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Parking de la citerne n°RN07 sur la D94, direction quartier Belluny · Aller-retour · Distance : 3,2 km · Durée : 1 h 30',
    area: 'Citerne RN07 (D94) – piste H14 Grange Vieille – pointe face au barrage (Tanneron)',
    km1: 3.2,
    distance: 3.2,
    elevation: 89,
    hours: '1.5',
    comment: 'Pays de Fayence tourist office walk page on paysdefayence.com (Apidae GPX): from the car park at water tank RN07 on the D94 (Belluny quarter), across the road and along the H14 Grange Vieille track by the Lac de Saint-Cassien, past ruins and down a woodland path to the point facing the dam, then back the same way. The board’s GPX draws the way out only (1.52 km); the walk is built as a there-and-back on the same path, measured 3.04 km and 89 m up and down. The page gives 3.2 km and 1 h 30 for the round trip and no climb; the measured km is within 15%, so the page’s km and time are used with the measured climb. No colour grade; ORMA level from the ground: easy. Commune: Tanneron (Var). Roads, as the page gives them: the D94 is only crossed at the start; the rest is the H14 track and paths. The page says the point facing the dam is a sensitive site with bird nesting areas, where swimming and fishing are banned and dangerous. Dogs: the page lists “Animaux acceptés” only, no rule line.',
    startLabel: 'The car park at water tank RN07 on the D94, Belluny quarter (Tanneron), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at water tank RN07 on the D94, towards the Belluny quarter, by the lake’s information board.',
      sequence: 'From the car park, at the lake’s information board, cross the road and take the H14 Grange Vieille track opposite. It runs along the Lac de Saint-Cassien and later reaches some ruins. At the ruins, take the path on the left through more ruins to a fork. At the fork, leave the path climbing on the left and go straight on. At the next fork, straight after, take the small path going down to the right into the woods. In the right-hand bend, take the small path on the left down to the lake shore, facing the dam. Come back to the car park the same way.',
      switches: 'Across the D94; H14 Grange Vieille track along the lake to the ruins; left through more ruins to a fork; straight on (not up left); right at once down into the woods; left in the right-hand bend to the shore facing the dam; back the same way.'
    },
    routeNumbers: 'From the car park at water tank RN07 on the D94, cross the road and follow the H14 Grange Vieille track along the lake to the ruins, then down through the woods to the shore facing the dam and back the same way, as the tourist office describes it.',
    shapeNote: 'A there-and-back walk on the same path from the D94 along the H14 track to the lake shore facing the dam, as the board publishes it (3.2 km, 1 h 30); the board’s GPX draws the way out only.',
    elevationText: 'Official 3.2 km there and back, 1 h 30, no climb given, between 146 m and 180 m (Pays de Fayence tourist office, walk page on paysdefayence.com). The board’s GPX draws the way out only (1.52 km); measured as a there-and-back on the same path: 3.04 km and 89 m up and down. The stored line follows the board’s own GPX out and back.',
    photo: null,
    photoWanted: 'the shore of the Lac de Saint-Cassien at the end of the walk, facing the dam',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'At the start you cross the D94: keep your dog on a short lead and cross carefully',
      'The point facing the dam is a sensitive site with bird nesting areas, where swimming is banned and dangerous: keep your dog close and out of the water there',
      HEAT[0]
    ],
    terrainType: 'Lakeside track and woodland paths',
    shadeDesc: 'The page gives no detail on shade; the last part goes down through the woods.',
    terrainDesc: 'A track runs along the Lac de Saint-Cassien, a reservoir on the Biançon, past the ruins of La Grange Vieille, with views over the water and the dam. Small paths then drop through the woods to the shore at a point facing the dam.',
    waterDesc: NO_WATER,
    dogNotes: 'An easy lakeside walk; at the point facing the dam birds nest and swimming is banned, so keep your dog close and out of the water.',
    tips: 'Park at water tank RN07 on the D94 (Belluny): 3.2 km there and back, 1 h 30 as the tourist office lists. Good all year; in summer go early.',
    desc: 'A there-and-back walk from the D94 at Belluny along the Lac de Saint-Cassien, past old ruins and down through the woods to the shore facing the dam: 3.2 km, 1 h 30 as the Pays de Fayence tourist office lists.',
    sources: [FAY_SRC(GRANGE_TITLE)],
    links: FAY_LINKS(GRANGE_TITLE, GRANGE_URL),
    line: { guidefile: 'provence-14/fay-randonnee-la-grange-vieille.gpx', km: 3.04, ascent: 89, time: '1:30', thereAndBack: true },
    it: {
      gloss: 'un percorso di andata e ritorno dalla D94 a Belluny lungo la pista H14 accanto al Lac de Saint-Cassien, oltre vecchi ruderi e giù nel bosco fino alla riva di fronte alla diga',
      desc: 'Un percorso di andata e ritorno dalla D94 a Belluny lungo il Lac de Saint-Cassien, oltre vecchi ruderi e giù nel bosco fino alla riva di fronte alla diga: 3,2 km, 1 h 30 come indica l’ufficio del turismo del Pays de Fayence.',
      tips: 'Parcheggia alla cisterna RN07 sulla D94 (Belluny): 3,2 km andata e ritorno, 1 h 30 come indica l’ufficio del turismo. Va bene tutto l’anno; d’estate parti presto.',
      terrainType: 'Pista lungo il lago e sentieri nel bosco',
      shadeDesc: 'La pagina non dice nulla sull’ombra; l’ultimo tratto scende nel bosco.',
      terrainDesc: 'Una pista costeggia il Lac de Saint-Cassien, un bacino sul Biançon, oltre i ruderi della Grange Vieille, con vista sull’acqua e sulla diga. Piccoli sentieri scendono poi nel bosco fino alla riva, su una punta di fronte alla diga.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un facile percorso lungo il lago; sulla punta di fronte alla diga nidificano uccelli e la balneazione è vietata, quindi tieni il cane vicino e fuori dall’acqua.',
      startLabel: 'Il parcheggio della cisterna RN07 sulla D94, quartiere Belluny (Tanneron), la partenza ufficiale',
      start: 'Parti dal parcheggio della cisterna RN07 sulla D94, verso il quartiere Belluny, accanto al pannello informativo del lago.',
      sequence: 'Dal parcheggio, al pannello informativo del lago, attraversa la strada e prendi di fronte la pista H14 Grange Vieille. Costeggia il Lac de Saint-Cassien e più avanti arriva ad alcuni ruderi. Ai ruderi prendi il sentiero a sinistra che attraversa altri ruderi fino a un bivio. Al bivio lascia il sentiero che sale a sinistra e vai dritto. Al bivio successivo, subito dopo, prendi il piccolo sentiero che scende a destra nel bosco. Nella curva a destra prendi il piccolo sentiero a sinistra che scende alla riva del lago, di fronte alla diga. Torna al parcheggio per la stessa strada.',
      switches: 'Attraversa la D94; pista H14 Grange Vieille lungo il lago fino ai ruderi; a sinistra tra altri ruderi fino a un bivio; dritto (non su a sinistra); subito a destra giù nel bosco; a sinistra nella curva a destra fino alla riva di fronte alla diga; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'Alla partenza attraversi la D94: tieni il cane al guinzaglio corto e attraversa con attenzione',
        'La punta di fronte alla diga è un luogo sensibile con zone di nidificazione, dove la balneazione è vietata e pericolosa: tieni il cane vicino e fuori dall’acqua',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Les Bories, Seillans (there and back)
  {
    id: 'provence-bories-de-seillans',
    key: 'fay-randonnee-les-bories-de-seillans',
    name: 'The bories of Seillans from the Chapelle Notre-Dame de l’Ormeau',
    slug: 'the-bories-of-seillans-from-the-chapelle-notre-dame-de-l-ormeau',
    itName: 'Le bories di Seillans dalla Chapelle Notre-Dame de l’Ormeau',
    gloss: 'a there-and-back walk from the Chapelle Notre-Dame de l’Ormeau below Seillans along gravel paths to four dry-stone shepherds’ huts (bories) by the Rouvière stream',
    pageName: BORIES_TITLE,
    page: BORIES_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Chapelle Notre-Dame de l’Ormeau · Aller-retour · Distance : 4,5 km · Dénivelé : 20 m · Durée : 1 h 30',
    area: 'Chapelle Notre-Dame de l’Ormeau – Chemin des Bas Plans – Gué de la Rouvière (Seillans)',
    km1: 4.5,
    distance: 3.3,
    elevation: 36,
    hours: '1',
    comment: 'Pays de Fayence tourist office walk page on paysdefayence.com (Apidae GPX): from the Chapelle Notre-Dame de l’Ormeau just before Seillans, over a small concrete footbridge and along a gravel path to the D19, a few metres along its verge, then the Route du Bas Plans and the Chemin des Bas Plans for 250 m to the “Chemin Rouvière” sign, and gravel paths to four bories, the last one by the “Gué de la Rouvière” post; back the same way. The page gives 4.5 km, 20 m and 1 h 30, which also counts its optional loop; the board’s GPX draws the way out only (1.66 km). The walk is built as a there-and-back on the same path with the measured figures: 3.32 km, 36 m up and down, 1:00 measured time. The page’s “Alternative avec passage sur la D53” (a 5 km loop with 500 m on the D53) is not described or built. No colour grade; ORMA level from the ground: easy. Commune: Seillans (Var). Roads, as the page gives them: a few metres on the verge of the D19, then the Route du Bas Plans and 250 m of the Chemin des Bas Plans (lanes) each way; the rest is gravel paths. A countryside walk among old cultivation terraces to dry-stone huts, not a village stroll; high point 336 m. Dogs: the page lists “Animaux acceptés” only, no rule line.',
    startLabel: 'The car park at the Chapelle Notre-Dame de l’Ormeau, on the road into Seillans (Seillans), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of the Chapelle Notre-Dame de l’Ormeau, on the left just before you enter Seillans coming from Fayence.',
      sequence: 'On the car park, facing the farm, go left to a track and take it to the left over a small concrete footbridge. After the footbridge turn right onto the gravel path, which curves round to a stop sign on the D19. At the stop sign, go right along the D19 for a few metres, keeping to the verge, and straight away take the Route du Bas Plans on the right, before the sign marking the end of the village. Turn right onto the Chemin des Bas Plans and follow it for 250 m to the junction with the “Chemin Rouvière” sign. There, turn right onto the gravel path to the first group of bories; signs show where they are along the way. Before the last borie you reach the “Gué de la Rouvière” post: turn left to see borie number 4. Come back to the chapel the same way.',
      switches: 'Left over the concrete footbridge; right on the gravel path to the stop on the D19; right along the D19 verge a few metres; right on the Route du Bas Plans; right on the Chemin des Bas Plans for 250 m; right at “Chemin Rouvière” on the gravel path to the bories; left at the “Gué de la Rouvière” post to borie 4; back the same way.'
    },
    routeNumbers: 'From the Chapelle Notre-Dame de l’Ormeau, cross the footbridge, follow the gravel path to the D19, then the Route and Chemin des Bas Plans to the “Chemin Rouvière” sign and along the signed gravel path past the bories to the Gué de la Rouvière, and back the same way, as the tourist office describes it.',
    shapeNote: 'A there-and-back walk on the same path from the chapel to the fourth borie by the Gué de la Rouvière; the board publishes 4.5 km, 20 m and 1 h 30 including an optional loop, and its GPX draws the way out only, so the figures here are measured on that line both ways (3.3 km, 36 m, 1 h).',
    elevationText: 'Official 4.5 km, 20 m of climb, 1 h 30 (Pays de Fayence tourist office, walk page on paysdefayence.com), a figure that also covers the page’s optional loop. The board’s GPX draws the way out only (1.66 km); measured as a there-and-back on the same path: 3.32 km, 36 m up and down, about 1 h, between 294 m and 336 m. The stored line follows the board’s own GPX out and back.',
    photo: null,
    photoWanted: 'one of the dry-stone bories of Seillans on its old terraces, with the path leading to it',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'You walk a few metres along the D19 and then on the Bas Plans lanes: keep your dog on a short lead on the verge there',
      HEAT[0]
    ],
    terrainType: 'Gravel paths and quiet lanes among old terraces',
    shadeDesc: 'The page gives no detail on shade; the old terraced hillsides are fairly open.',
    terrainDesc: 'Gravel paths lead from the chapel below Seillans across a stream and through the old terraced fields of the hillside, where farmers once grew chickpeas, wheat, vines and olives. Along the way stand four bories, igloo-shaped dry-stone huts built in the 18th and 19th centuries to shelter the farmer and his tools.',
    waterDesc: NO_WATER,
    dogNotes: 'An easy, almost flat walk; on the few metres of the D19 and on the Bas Plans lanes keep your dog close.',
    tips: 'Park at the Chapelle Notre-Dame de l’Ormeau, just before Seillans coming from Fayence: built here as 3.3 km there and back, about 1 h (the page lists 4.5 km, 1 h 30 with its optional loop). Good all year; in summer go early.',
    desc: 'A there-and-back walk from the Chapelle Notre-Dame de l’Ormeau below Seillans along gravel paths to four dry-stone shepherds’ huts: 3.3 km, about 1 h measured on the Pays de Fayence tourist office’s line.',
    sources: [FAY_SRC(BORIES_TITLE)],
    links: FAY_LINKS(BORIES_TITLE, BORIES_URL),
    line: { guidefile: 'provence-14/fay-randonnee-les-bories-de-seillans.gpx', km: 3.32, ascent: 36, time: '1:00', thereAndBack: true },
    it: {
      gloss: 'un percorso di andata e ritorno dalla Chapelle Notre-Dame de l’Ormeau sotto Seillans su sentieri di ghiaia fino a quattro capanne di pietra a secco (bories) accanto al torrente della Rouvière',
      desc: 'Un percorso di andata e ritorno dalla Chapelle Notre-Dame de l’Ormeau sotto Seillans su sentieri di ghiaia fino a quattro capanne di pietra a secco: 3,3 km, circa 1 h misurati sulla traccia dell’ufficio del turismo del Pays de Fayence.',
      tips: 'Parcheggia alla Chapelle Notre-Dame de l’Ormeau, appena prima di Seillans arrivando da Fayence: qui 3,3 km andata e ritorno, circa 1 h (la pagina indica 4,5 km, 1 h 30 con il suo anello facoltativo). Va bene tutto l’anno; d’estate parti presto.',
      terrainType: 'Sentieri di ghiaia e stradine tranquille tra vecchi terrazzamenti',
      shadeDesc: 'La pagina non dice nulla sull’ombra; i vecchi pendii terrazzati sono piuttosto aperti.',
      terrainDesc: 'Sentieri di ghiaia portano dalla cappella sotto Seillans oltre un torrente e tra i vecchi campi terrazzati della collina, dove un tempo si coltivavano ceci, grano, vite e olivi. Lungo il percorso si trovano quattro bories, capanne di pietra a secco a forma di igloo costruite nel Settecento e nell’Ottocento per riparare il contadino e i suoi attrezzi.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un percorso facile e quasi piano; sui pochi metri della D19 e sulle stradine dei Bas Plans tieni il cane vicino.',
      startLabel: 'Il parcheggio della Chapelle Notre-Dame de l’Ormeau, sulla strada che entra a Seillans (Seillans), la partenza ufficiale',
      start: 'Parti dal parcheggio della Chapelle Notre-Dame de l’Ormeau, a sinistra appena prima di entrare a Seillans arrivando da Fayence.',
      sequence: 'Nel parcheggio, di fronte alla fattoria, vai a sinistra fino a una pista e prendila a sinistra oltre una piccola passerella di cemento. Dopo la passerella gira a destra sul sentiero di ghiaia, che curva fino a uno stop sulla D19. Allo stop vai a destra lungo la D19 per qualche metro, sul bordo, e prendi subito la Route du Bas Plans a destra, prima del cartello di fine paese. Gira a destra sul Chemin des Bas Plans e seguilo per 250 m fino all’incrocio con il cartello “Chemin Rouvière”. Lì gira a destra sul sentiero di ghiaia fino al primo gruppo di bories; dei cartelli ne indicano la posizione lungo il percorso. Prima dell’ultima borie arrivi al cippo “Gué de la Rouvière”: gira a sinistra per vedere la borie numero 4. Torna alla cappella per la stessa strada.',
      switches: 'A sinistra oltre la passerella di cemento; a destra sul sentiero di ghiaia fino allo stop sulla D19; a destra sul bordo della D19 per qualche metro; a destra sulla Route du Bas Plans; a destra sul Chemin des Bas Plans per 250 m; a destra al “Chemin Rouvière” sul sentiero di ghiaia fino alle bories; a sinistra al cippo “Gué de la Rouvière” fino alla borie 4; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'Percorri qualche metro sulla D19 e poi le stradine dei Bas Plans: lì tieni il cane al guinzaglio corto sul bordo',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Vallon de Saint-Donat, Callian to Montauroux (there and back)
  {
    id: 'provence-vallon-de-saint-donat-callian',
    key: 'fay-randonnee-le-vallon-de-saint-donat',
    name: 'Vallon de Saint-Donat from Callian to Montauroux and back',
    slug: 'vallon-de-saint-donat-from-callian-to-montauroux-and-back',
    itName: 'Vallon de Saint-Donat da Callian a Montauroux e ritorno',
    gloss: 'a there-and-back walk on the GR de Pays from the perched village of Callian down past the Chapelle Saint-Donat in its valley and up to the perched village of Montauroux',
    pageName: DONAT_TITLE,
    page: DONAT_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Office de Tourisme (à côté de la Mairie), parking du château Goerg, Callian · Aller-retour · Distance : 4 km · Dénivelé : 119 m · Durée : 1 h 30',
    area: 'Callian – Chapelle Saint-Donat – Montauroux (Callian, Montauroux)',
    km1: 4,
    distance: 4,
    elevation: 197,
    hours: '1.5',
    comment: 'Pays de Fayence tourist office walk page on paysdefayence.com (Apidae GPX): from the Château Goerg car park by the tourist office in Callian, through the village down the Grand Rue to the Saint-Roch washhouse, along the Rue Saint-Donat and the Chemin du Vignaou past the Chapelle Saint-Donat, then up the Chemin de Mayan, the Chemin de Bigarel and the steep Chemin de la Ferrage into Montauroux to the Place du Clos, following the arrows to Montauroux on the GR de Pays; back the same way. The board’s GPX draws the way out only (1.90 km); built as a there-and-back on the same path, measured 3.79 km and 197 m up and down. The page gives 4 km, 119 m and 1 h 30; the measured km is within 15%, so the page’s km and time are used, but the climb is the measured 197 m: the page’s 119 m seems to count one direction only between two perched villages. No colour grade; ORMA level from the ground: a steep descent and climb at each village. Communes: Callian and Montauroux (Var). Roads, as the page gives them: village streets in Callian (Grand Rue, Rue Saint-Donat) and Montauroux at both ends, and the named chemins in the valley (Vignaou, Mayan, Bigarel, La Ferrage); the page does not say whether these are surfaced; no D-road walked. Page warning: steep descent and climb to reach the villages. Dogs: the page lists “Animaux acceptés” only, no rule line.',
    startLabel: 'The Château Goerg car park by the tourist office and town hall, Callian (Callian), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Château Goerg car park in Callian, by the tourist office next to the town hall.',
      sequence: 'From the Château Goerg, go right towards the church and take the passage behind it to the square with the mossy fountain. At the fountain, cross the street and walk down the Grand Rue to the square with the Saint-Roch washhouse. At the washhouse, turn left into the Rue Saint-Donat, which becomes the Chemin du Vignaou, and follow it to the Chapelle Saint-Donat. Carry on along the Chemin du Vignaou to the junction signed for Montauroux. There, turn left towards Montauroux up the Chemin de Mayan to another junction. Leave the Chemin du Collet de Bigarel on the right and go straight on. At the next junction follow the arrows left towards Montauroux along the Chemin de Bigarel for a few metres. At the following junction, still following the arrows, take the steep climb on the right, the Chemin de la Ferrage. In Montauroux, turn right opposite the potter’s to reach the Place du Clos. Come back to Callian the same way.',
      switches: 'Right to the church, behind it to the mossy fountain; down the Grand Rue to the Saint-Roch washhouse; left on the Rue Saint-Donat and Chemin du Vignaou past the Chapelle Saint-Donat; left at the Montauroux sign up the Chemin de Mayan; straight on past the Chemin du Collet de Bigarel; left on the Chemin de Bigarel a few metres; right up the steep Chemin de la Ferrage; right at the potter’s to the Place du Clos; back the same way.'
    },
    routeNumbers: 'From the Château Goerg car park in Callian, walk down through the village to the Saint-Roch washhouse, then along the Chemin du Vignaou past the Chapelle Saint-Donat and up the Chemin de Mayan and the Chemin de la Ferrage, following the GR de Pays arrows to Montauroux, and back the same way, as the tourist office describes it.',
    shapeNote: 'A there-and-back walk on the same path between the perched villages of Callian and Montauroux through the Saint-Donat valley, as the board publishes it (4 km, 1 h 30); the board’s GPX draws the way out only.',
    elevationText: 'Official 4 km there and back, 119 m of climb, 1 h 30 (Pays de Fayence tourist office, walk page on paysdefayence.com). The board’s GPX draws the way out only (1.90 km); measured as a there-and-back on the same path: 3.79 km and 197 m up and down, between 239 m and 352 m. The stored line follows the board’s own GPX out and back.',
    photo: null,
    photoWanted: 'the Chapelle Saint-Donat in its green valley between Callian and Montauroux',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The page warns of a steep descent and a steep climb to reach each village, steepest on the Chemin de la Ferrage up to Montauroux: take your time and let your dog set the pace',
      'The walk starts and ends in village streets: keep your dog on a short lead there',
      HEAT[0]
    ],
    terrainType: 'Village streets and lanes, paths in a valley',
    shadeDesc: 'The page gives no detail on shade.',
    terrainDesc: 'From the perched village of Callian the way drops through the old streets to a washhouse and into the valley of the Chapelle Saint-Donat, a small chapel in the countryside. Lanes and paths of the GR de Pays then climb steeply to the perched village of Montauroux.',
    waterDesc: 'The page names the mossy fountain in Callian, at the start; no other water point is given. Bring water and a bowl for your dog.',
    dogNotes: 'Both ends are village streets, so keep your dog close there; the steep climb up the Chemin de la Ferrage is the hardest part.',
    tips: 'Park at the Château Goerg car park in Callian: 4 km there and back, 1 h 30 as the tourist office lists (197 m of climb measured both ways). Best from autumn to spring, early in the day.',
    desc: 'A there-and-back walk on the GR de Pays from the perched village of Callian down to the Chapelle Saint-Donat and up to Montauroux: 4 km, 1 h 30 as the Pays de Fayence tourist office lists.',
    sources: [FAY_SRC(DONAT_TITLE)],
    links: FAY_LINKS(DONAT_TITLE, DONAT_URL),
    line: { guidefile: 'provence-14/fay-randonnee-le-vallon-de-saint-donat.gpx', km: 3.79, ascent: 197, time: '1:30', thereAndBack: true },
    it: {
      gloss: 'un percorso di andata e ritorno sul GR de Pays dal villaggio arroccato di Callian giù oltre la Chapelle Saint-Donat nel suo vallone e su fino al villaggio arroccato di Montauroux',
      desc: 'Un percorso di andata e ritorno sul GR de Pays dal villaggio arroccato di Callian giù fino alla Chapelle Saint-Donat e su fino a Montauroux: 4 km, 1 h 30 come indica l’ufficio del turismo del Pays de Fayence.',
      tips: 'Parcheggia al parcheggio del Château Goerg a Callian: 4 km andata e ritorno, 1 h 30 come indica l’ufficio del turismo (197 m di dislivello misurati nei due sensi). Meglio dall’autunno alla primavera, di buon’ora.',
      terrainType: 'Vie e stradine di paese, sentieri in un vallone',
      shadeDesc: 'La pagina non dice nulla sull’ombra.',
      terrainDesc: 'Dal villaggio arroccato di Callian il percorso scende per le vecchie vie fino a un lavatoio e nel vallone della Chapelle Saint-Donat, una piccola cappella in campagna. Stradine e sentieri del GR de Pays salgono poi ripidi fino al villaggio arroccato di Montauroux.',
      waterDesc: 'La pagina cita la fontana muschiosa di Callian, alla partenza; non indica altri punti d’acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Entrambe le estremità sono vie di paese, quindi lì tieni il cane vicino; la salita ripida sul Chemin de la Ferrage è il tratto più duro.',
      startLabel: 'Il parcheggio del Château Goerg accanto all’ufficio del turismo e al municipio, Callian (Callian), la partenza ufficiale',
      start: 'Parti dal parcheggio del Château Goerg a Callian, accanto all’ufficio del turismo vicino al municipio.',
      sequence: 'Dal Château Goerg vai a destra verso la chiesa e prendi il passaggio dietro di essa fino alla piazza con la fontana muschiosa. Alla fontana attraversa la via e scendi per la Grand Rue fino alla piazza del lavatoio Saint-Roch. Al lavatoio gira a sinistra nella Rue Saint-Donat, che diventa il Chemin du Vignaou, e seguilo fino alla Chapelle Saint-Donat. Prosegui sul Chemin du Vignaou fino all’incrocio con l’indicazione per Montauroux. Lì gira a sinistra verso Montauroux e sali per il Chemin de Mayan fino a un altro incrocio. Lascia a destra il Chemin du Collet de Bigarel e vai dritto. All’incrocio successivo segui le frecce a sinistra verso Montauroux sul Chemin de Bigarel per qualche metro. All’incrocio seguente, sempre seguendo le frecce, prendi la salita ripida a destra, il Chemin de la Ferrage. A Montauroux gira a destra davanti al vasaio per raggiungere la Place du Clos. Torna a Callian per la stessa strada.',
      switches: 'A destra verso la chiesa, dietro di essa fino alla fontana muschiosa; giù per la Grand Rue fino al lavatoio Saint-Roch; a sinistra sulla Rue Saint-Donat e il Chemin du Vignaou oltre la Chapelle Saint-Donat; a sinistra all’indicazione Montauroux su per il Chemin de Mayan; dritto oltre il Chemin du Collet de Bigarel; a sinistra sul Chemin de Bigarel per qualche metro; a destra su per il ripido Chemin de la Ferrage; a destra davanti al vasaio fino alla Place du Clos; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'La pagina avverte di una discesa e di una salita ripide per raggiungere ciascun villaggio, la più ripida sul Chemin de la Ferrage verso Montauroux: prenditela con calma e lascia che sia il cane a dettare il passo',
        'Il percorso parte e finisce in vie di paese: lì tieni il cane al guinzaglio corto',
        HEAT[1]
      ]
    }
  }
];

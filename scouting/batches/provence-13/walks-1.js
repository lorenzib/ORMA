'use strict';
// Provence batch 13 (provence-13), part 1: Golfe de Saint-Tropez tourism office walk pages on golfe-saint-tropez-information.com (17 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning and carry plenty of water for your dog',
                     'D’estate qui fa caldo: cammina la mattina presto e porta molta acqua per il cane'];
const PATOU = ['Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
               'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare'];

const GST_SRC = (title, office) => `Golfe de Saint-Tropez tourism office, walk page «${title}» on golfe-saint-tropez-information.com: route, figures, directions and GPX (Apidae${office ? `, ${office}` : ''})`;
const GST_LINKS = (title, url, pdf) => [
  { label: `Golfe de Saint-Tropez: ${title}`, url },
  ...(pdf ? [{ label: 'Walk sheet (PDF)', url: pdf }] : []),
];

module.exports = [
  // ───────────────────────── Hameau de la Mourre – Les Cabrettes, La Garde-Freinet (loop, Rando 8)
  {
    id: 'provence-hameau-de-la-mourre-les-cabrettes-la-garde-freinet',
    key: 'gst4598954',
    name: 'Les Cabrettes and Les Poulas loop from the Hameau de la Mourre',
    slug: 'les-cabrettes-and-les-poulas-loop-from-the-hameau-de-la-mourre',
    itName: 'Anello delle Cabrettes e delle Poulas dall’Hameau de la Mourre',
    gloss: 'a loop on forest tracks and paths from the Hameau de la Mourre down past the Cabrettes hamlets to a stream, then up and along a long track by Camp Long and Les Poulas in the Massif des Maures',
    pageName: 'Hameau de la Mourre - Les Cabrettes',
    page: 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-garde-freinet/hameau-de-la-mourre-les-cabrettes-4598954',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Hameau de la Mourre · Boucle · Distance : 10,5 km · Dénivelé : +500 m · Durée : 210 min · Niveau : bleu - Modéré',
    area: 'Hameau de la Mourre – Hautes et Basses Cabrettes – Camp Long – Les Poulas – piste E 222 (La Garde-Freinet)',
    km1: 10.5,
    distance: 10.5,
    elevation: 500,
    hours: '3.5',
    comment: 'Golfe de Saint-Tropez tourism office walk page on golfe-saint-tropez-information.com (Apidae, Rando 8 of La Garde-Freinet): a loop from the free car park at the entrance of the Hameau de la Mourre. The page gives 10.5 km, 500 m of climb and 210 min, blue level (Modéré); its text also says “une boucle d’environ 16 km”, but the stage distances in its own step list add up to about 10 km and the board’s GPX measures 9.52 km (within 15% of 10.5 km), so the 10.5 km set is used and the 16 km read as a typo. Measured climb 323 m (Terrarium DEM, which reads low on this coast): the page’s 500 m is kept. Commune: La Garde-Freinet (Var). Roads, as the page gives them: the D75 and the turn at the Col de Vignon only to drive to the start; the walk itself is on a forest track and paths (“randonnée sur une piste forestière”), through the small hamlets of Les Cabrettes, Camp Long and Les Poulas; no road walking named. A forest walk in the Massif des Maures (high point about 365 m measured), not a village stroll. The page’s info block says “Patous présents à hauteur du Camp Long”: patou line. Dog rule: the page says only “Animaux acceptés”, no lead rule; no line.',
    startLabel: 'The free car park at the entrance of the Hameau de la Mourre (La Garde-Freinet), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From La Garde-Freinet drive the D75 towards Plan-de-la-Tour; at the Col de Vignon turn left for the Hameau de la Mourre and park in the small free car park on the right as you arrive. The walk starts at the entrance of the hamlet, at the post marked 8.',
      sequence: 'From the post marked 8, follow the track down through the woods to the hamlet of Les Hautes Cabrettes, about 1 km. Keep left on the track and go down another 500 m to Les Basses Cabrettes. There leave the track: turn right after the ruined building and take the path down through the trees to the stream, about 300 m. Cross the small bridge and follow the path to the left, above the stream, for about 250 m. Then climb to the right and follow the path along the fenced vineyard at the edge of the wood. At a fork, take the steep track up on the right. At the top, by a green water tank, keep right on this track. After about 1.5 km you reach a group of houses, Camp Long, where protection dogs are kept. The track passes an old mine (fenced off, no access) and leads to Les Poulas, about 1.4 km on. Carry on along the same track for about 1.5 km more, with wide views over the wild hills. At the crossing of four tracks, by a water tank, take track E 222 down on the right, back to the Hameau de la Mourre, about 1.4 km.',
      switches: 'Track down from post 8 to Les Hautes Cabrettes; left down to Les Basses Cabrettes; right after the ruin on the path down to the stream; over the small bridge, left above the stream; right up along the fenced vineyard; right up the steep track at the fork; right at the green water tank; on past Camp Long, the old mine and Les Poulas; right down track E 222 at the four-track crossing; back to La Mourre.'
    },
    routeNumbers: 'From the post marked 8 at the entrance of the Hameau de la Mourre, follow the yellow waymarks down the track to Les Cabrettes and the stream, then up the steep track and along the ridge track past Camp Long and Les Poulas, and back down track E 222, as the tourist office describes it.',
    shapeNote: 'A loop from the Hameau de la Mourre down to the Cabrettes hamlets and a stream, then up and along a long forest track past Camp Long and Les Poulas and back down track E 222, as the board publishes it (10.5 km, 500 m of climb, 3:30 h).',
    elevationText: 'Official 10.5 km loop, 500 m of climb, 210 min, blue level (Modéré), between 155 m and 365 m measured (Golfe de Saint-Tropez tourism office, walk page on golfe-saint-tropez-information.com). Measured on the board’s GPX: 9.5 km and 323 m; the page’s climb is used. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the forest track above Camp Long or Les Poulas with the wooded hills of the Massif des Maures behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      PATOU[0],
      'Just after the stream a steep track climbs to a green water tank: take it slowly with your dog on a warm day',
      HEAT_SHADED[0]
    ],
    terrainType: 'Forest tracks and woodland paths',
    shadeDesc: 'Most of the walk is in the forest of the Maures, but the long track along the hills leaves stretches in the sun.',
    terrainDesc: 'A forest track drops through the woods past the small stone hamlets of Les Cabrettes to a stream, crossed on a small bridge, and a path climbs past a fenced vineyard. A steep track then leads up to a long, rolling track through wild, wooded hills past Camp Long, an old mine and Les Poulas, with far views over the Massif des Maures and the Plaine des Maures.',
    waterDesc: 'The path crosses a stream on a small bridge near Les Basses Cabrettes; the page gives no drinking water point and asks walkers to bring plenty of water. Bring water and a bowl for your dog.',
    dogNotes: 'Protection dogs (patous) are kept at Camp Long: put your dog on a short lead before the houses and pass calmly. Keep it close too through the other hamlets and along the fenced vineyard.',
    tips: 'Park at the entrance of the Hameau de la Mourre, reached from the D75 by the Col de Vignon: 10.5 km, 500 m of climb, 3 h 30 as the tourist office lists. Good shoes and plenty of water, as the page says; spring and autumn suit it best.',
    desc: 'A long loop on forest tracks in the Massif des Maures from the Hameau de la Mourre, down past the Cabrettes hamlets to a stream and back along the hills by Camp Long and Les Poulas: 10.5 km, 3 h 30 as the Golfe de Saint-Tropez tourism office lists.',
    sources: [
      GST_SRC('Hameau de la Mourre - Les Cabrettes', 'La Garde-Freinet tourist office walk sheet Rando 8'),
      'Golfe de Saint-Tropez tourism office, same page, info block: «Patous présents à hauteur du Camp Long»'
    ],
    links: GST_LINKS('Hameau de la Mourre - Les Cabrettes', 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-garde-freinet/hameau-de-la-mourre-les-cabrettes-4598954', 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/227/150/18585315/2023CCGST_FicheRando8FR.pdf'),
    line: { guidefile: 'provence-13/gst4598954.gpx', km: 9.52, ascent: 500, time: '3:30' },
    it: {
      gloss: 'un anello su piste forestali e sentieri dall’Hameau de la Mourre giù oltre i casali delle Cabrettes fino a un torrente, poi su e lungo una lunga pista accanto a Camp Long e Les Poulas nel Massif des Maures',
      desc: 'Un lungo anello su piste forestali nel Massif des Maures dall’Hameau de la Mourre, giù oltre i casali delle Cabrettes fino a un torrente e ritorno lungo le colline per Camp Long e Les Poulas: 10,5 km, 3 h 30 come indica l’ufficio del turismo del Golfe de Saint-Tropez.',
      tips: 'Parcheggia all’ingresso dell’Hameau de la Mourre, che si raggiunge dalla D75 passando per il Col de Vignon: 10,5 km, 500 m di dislivello, 3 h 30 come indica l’ufficio del turismo. Scarpe buone e molta acqua, come dice la pagina; primavera e autunno sono le stagioni migliori.',
      terrainType: 'Piste forestali e sentieri nel bosco',
      shadeDesc: 'Gran parte del percorso è nel bosco dei Maures, ma la lunga pista sulle colline lascia alcuni tratti al sole.',
      terrainDesc: 'Una pista forestale scende nel bosco oltre i piccoli casali in pietra delle Cabrettes fino a un torrente, che si attraversa su un ponticello, e un sentiero risale accanto a un vigneto recintato. Una pista ripida porta poi a una lunga pista ondulata tra colline selvagge e boscose, oltre Camp Long, una vecchia miniera e Les Poulas, con vista lontana sul Massif des Maures e sulla Plaine des Maures.',
      waterDesc: 'Vicino a Les Basses Cabrettes il sentiero attraversa un torrente su un ponticello; la pagina non indica punti d’acqua potabile e chiede di portarne in abbondanza. Porta acqua e una ciotola per il cane.',
      dogNotes: 'A Camp Long ci sono cani da guardiania (patou): metti il cane al guinzaglio corto prima delle case e passa con calma. Tienilo vicino anche negli altri casali e lungo il vigneto recintato.',
      startLabel: 'Il parcheggio gratuito all’ingresso dell’Hameau de la Mourre (La Garde-Freinet), la partenza ufficiale',
      start: 'Da La Garde-Freinet prendi la D75 verso Plan-de-la-Tour; al Col de Vignon gira a sinistra per l’Hameau de la Mourre e parcheggia nel piccolo parcheggio gratuito sulla destra all’arrivo. Il percorso parte all’ingresso del casale, al palo con il numero 8.',
      sequence: 'Dal palo numero 8 segui la pista che scende nel bosco fino al casale di Les Hautes Cabrettes, circa 1 km. Tieni la sinistra sulla pista e scendi altri 500 m fino a Les Basses Cabrettes. Lì lascia la pista: gira a destra dopo l’edificio in rovina e prendi il sentiero che scende tra gli alberi fino al torrente, circa 300 m. Attraversa il ponticello e segui il sentiero a sinistra, sopra il torrente, per circa 250 m. Poi sali a destra e segui il sentiero lungo il vigneto recintato al margine del bosco. A un bivio prendi la pista ripida che sale a destra. In cima, vicino a una cisterna verde, prosegui a destra su questa pista. Dopo circa 1,5 km arrivi a un gruppo di case, Camp Long, dove ci sono cani da guardiania. La pista passa accanto a una vecchia miniera (recintata, non accessibile) e porta a Les Poulas, circa 1,4 km più avanti. Continua sulla stessa pista per circa altri 1,5 km, con ampie vedute sulle colline selvagge. All’incrocio di quattro piste, vicino a una cisterna, prendi la pista E 222 che scende a destra e torna all’Hameau de la Mourre, circa 1,4 km.',
      switches: 'Pista in discesa dal palo 8 a Les Hautes Cabrettes; a sinistra giù fino a Les Basses Cabrettes; a destra dopo la rovina sul sentiero fino al torrente; oltre il ponticello, a sinistra sopra il torrente; a destra su lungo il vigneto recintato; a destra sulla pista ripida al bivio; a destra alla cisterna verde; avanti oltre Camp Long, la vecchia miniera e Les Poulas; a destra giù per la pista E 222 all’incrocio di quattro piste; ritorno a La Mourre.',
      hazards: [
        FIRE['83'][1],
        PATOU[1],
        'Subito dopo il torrente una pista ripida sale fino a una cisterna verde: affrontala con calma con il cane nelle giornate calde',
        HEAT_SHADED[1]
      ]
    }
  },

  // ───────────────────────── Rucher de Blay and Moulin de Blanche, La Garde-Freinet (one-way GPX → there-and-back, Rando 10)
  {
    id: 'provence-rucher-de-blay-moulin-de-blanche-la-garde-freinet',
    key: 'gst3369688',
    name: 'Rucher de Blay and Moulin de Blanche from La Garde-Freinet',
    slug: 'rucher-de-blay-and-moulin-de-blanche-from-la-garde-freinet',
    itName: 'Rucher de Blay e Moulin de Blanche da La Garde-Freinet',
    gloss: 'a there-and-back walk from the Saint-Joseph car park in La Garde-Freinet down a valley past a dam, across a ford to a 17th-century apiary and on to the ruins of a watermill',
    pageName: 'La Garde Freinet - Le rucher de Blay et le moulin à eau de Blanche',
    page: 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-garde-freinet/la-garde-freinet-le-rucher-de-blay-et-le-moulin-a-eau-de-blanche-3369688',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Parking Saint-Joseph · Aller-retour · Distance : 4 km · Dénivelé : +180 m · Durée : 120 min · Niveau : bleu - Modéré',
    area: 'Parking Saint-Joseph – barrage – gué – Rucher de Blay – Moulin de Blanche (La Garde-Freinet)',
    km1: 4,
    distance: 4,
    elevation: 180,
    hours: '2',
    comment: 'Golfe de Saint-Tropez tourism office walk page on golfe-saint-tropez-information.com (Apidae, Rando 10 of La Garde-Freinet): a there-and-back walk from the free Saint-Joseph car park, “Retour par le même chemin” as the page says. The page gives about 4 km, 180 m of climb and 120 min, blue level (Modéré). The board’s GPX draws one way only (from the watermill back towards the village); built as a there-and-back on the same path: measured 4.24 km and 193 m, which matches the page’s figures for the whole walk, so the page’s 4 km, 180 m and 2 h are used. Commune: La Garde-Freinet (Var). Roads, as the page gives them: the RD558, the Rue des Jardins and the Rue Saint-Joseph only to drive to the car park; from there a waymarked path, no road walking named. A valley walk below the village (high point about 348 m measured) that skirts a dam, fords the river and passes two heritage sites, the restored 17th-century apiary of Blay and the ruins of the Blanche watermill; mostly a path through the countryside and woods, not a village stroll. No flocks in the page text. Dog rule: the page says only “Animaux acceptés”, no lead rule; no line.',
    startLabel: 'The free Saint-Joseph car park in La Garde-Freinet, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Coming from Grimaud or Le Luc, leave the RD558 at the town hall (Mairie) of La Garde-Freinet, pass the town hall on your right, carry on along the Rue des Jardins, then turn left into the Rue Saint-Joseph to the free Saint-Joseph car park, the page’s start.',
      sequence: 'From the Saint-Joseph car park, follow the waymarked path down into the valley for about 30 minutes, until you are above the dam. There, turn left on the path down to the river and cross it at the ford. Climb the other side up to the Rucher de Blay, the restored 17th-century apiary; stay out of its enclosure, as the page warns of bees. Carry on along the waymarked path to the ruins of the Blanche watermill. Turn round there and come back the same way, across the ford and up to the car park.',
      switches: 'Waymarked path down from the Saint-Joseph car park, about 30 min, to above the dam; left down to the river, across the ford; up the other side to the Rucher de Blay (stay outside the enclosure); on to the ruins of the Blanche watermill; back the same way.'
    },
    routeText: "Official there-and-back walk of 4 km from the free Saint-Joseph car park in La Garde-Freinet, as Golfe de Saint-Tropez Destination, sentiers de randonnées publishes it; the stored line is drawn on 7 OSM ways along the published line, 4.1 km, with 100% of the published line within 25 m of it and 100% of it within 25 m of the published line.",
    routeNumbers: 'From the Saint-Joseph car park, follow the yellow waymarks down the valley to above the dam, then left across the ford, up to the Rucher de Blay and on to the Blanche watermill, and back the same way, as the tourist office describes it.',
    shapeNote: 'A there-and-back walk from La Garde-Freinet down a valley, round a dam and across a ford to the Rucher de Blay and the Blanche watermill, and back the same way, as the board publishes it (4 km, 180 m of climb, 2:00 h).',
    elevationText: 'Official 4 km there and back, 180 m of climb, 120 min, blue level (Modéré), between 195 m and 348 m measured (Golfe de Saint-Tropez tourism office, walk page on golfe-saint-tropez-information.com). The board’s GPX draws one way only; the stored line goes out and back on the same path: 4.2 km and 193 m measured, so the page’s figures are kept.',
    photo: null,
    photoWanted: 'the restored stone apiary of the Rucher de Blay in the valley below La Garde-Freinet, seen from the path outside its enclosure',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The path fords the river below the dam: expect wet stones and wet paws, and don’t cross when the water is high',
      'Bees are kept at the Rucher de Blay: stay out of the enclosure and keep your dog with you as you pass',
      HEAT[0]
    ],
    terrainType: 'Valley path with a ford',
    shadeDesc: 'The page gives no detail on shade.',
    terrainDesc: 'A waymarked path goes down from the edge of La Garde-Freinet into a valley, skirts a dam and drops to the river, crossed at a ford. On the far side it climbs to the Rucher de Blay, a 17th-century stone apiary that has been restored, and goes on to the ruins of the Blanche watermill, past old stone hamlets.',
    waterDesc: 'The path crosses the river at a ford below the dam; the page gives no drinking water point and asks walkers to bring plenty of water. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog close at the Rucher de Blay and don’t let it into the enclosure: the page warns of the bees. Most dogs enjoy the ford; mind slippery stones.',
    tips: 'Park at the free Saint-Joseph car park in La Garde-Freinet: 4 km there and back, 180 m of climb, 2 h as the tourist office lists. Good shoes and plenty of water, as the page says; spring and autumn suit it best.',
    desc: 'A short there-and-back walk from La Garde-Freinet down a valley, round a dam and across a ford to a 17th-century apiary and the ruins of a watermill: 4 km, 2 h as the Golfe de Saint-Tropez tourism office lists.',
    sources: [
      GST_SRC('La Garde Freinet - Le rucher de Blay et le moulin à eau de Blanche', 'La Garde-Freinet tourist office walk sheet Rando 10')
    ],
    links: GST_LINKS('La Garde Freinet - Le rucher de Blay et le moulin à eau de Blanche', 'https://www.golfe-saint-tropez-information.com/fr/loisirs/loisirs-sportifs/la-garde-freinet/la-garde-freinet-le-rucher-de-blay-et-le-moulin-a-eau-de-blanche-3369688', 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/6/151/18585350/2023CCGST_FicheRando10FR.pdf'),
    line: { guidefile: 'provence-13/gst3369688.gpx', km: 4.24, ascent: 180, time: '2:00', thereAndBack: true },
    it: {
      gloss: 'un’andata e ritorno dal parcheggio Saint-Joseph di La Garde-Freinet giù per un vallone oltre una diga, attraverso un guado fino a un apiario del XVII secolo e avanti fino ai resti di un mulino ad acqua',
      desc: 'Una breve andata e ritorno da La Garde-Freinet giù per un vallone, attorno a una diga e attraverso un guado fino a un apiario del XVII secolo e ai resti di un mulino ad acqua: 4 km, 2 h come indica l’ufficio del turismo del Golfe de Saint-Tropez.',
      tips: 'Parcheggia al parcheggio gratuito Saint-Joseph di La Garde-Freinet: 4 km andata e ritorno, 180 m di dislivello, 2 h come indica l’ufficio del turismo. Scarpe buone e molta acqua, come dice la pagina; primavera e autunno sono le stagioni migliori.',
      terrainType: 'Sentiero di vallone con un guado',
      shadeDesc: 'La pagina non dice nulla sull’ombra.',
      terrainDesc: 'Un sentiero segnato scende dal margine di La Garde-Freinet in un vallone, aggira una diga e scende al fiume, che si attraversa a guado. Sull’altra sponda risale fino al Rucher de Blay, un apiario in pietra del XVII secolo restaurato, e prosegue fino ai resti del mulino ad acqua di Blanche, accanto a vecchi casali in pietra.',
      waterDesc: 'Sotto la diga il sentiero attraversa il fiume a guado; la pagina non indica punti d’acqua potabile e chiede di portarne in abbondanza. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane vicino al Rucher de Blay e non lasciarlo entrare nel recinto: la pagina avverte della presenza di api. Quasi tutti i cani si divertono al guado; attenzione alle pietre scivolose.',
      startLabel: 'Il parcheggio gratuito Saint-Joseph di La Garde-Freinet, la partenza ufficiale',
      start: 'Arrivando da Grimaud o da Le Luc, lascia la RD558 all’altezza del municipio (Mairie) di La Garde-Freinet, passa il municipio sulla destra, prosegui sulla Rue des Jardins, poi gira a sinistra nella Rue Saint-Joseph fino al parcheggio gratuito Saint-Joseph, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio Saint-Joseph segui il sentiero segnato che scende nel vallone per circa 30 minuti, finché sei sopra la diga. Lì gira a sinistra sul sentiero che scende al fiume e attraversalo al guado. Risali sull’altra sponda fino al Rucher de Blay, l’apiario del XVII secolo restaurato; resta fuori dal recinto, perché la pagina avverte della presenza di api. Prosegui sul sentiero segnato fino ai resti del mulino ad acqua di Blanche. Lì torna indietro per la stessa strada, oltre il guado e su fino al parcheggio.',
      switches: 'Sentiero segnato in discesa dal parcheggio Saint-Joseph, circa 30 min, fino sopra la diga; a sinistra giù al fiume, oltre il guado; su per l’altra sponda fino al Rucher de Blay (resta fuori dal recinto); avanti fino ai resti del mulino di Blanche; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'Sotto la diga il sentiero attraversa il fiume a guado: aspettati pietre bagnate e zampe bagnate, e non attraversare con l’acqua alta',
        'Al Rucher de Blay ci sono api: resta fuori dal recinto e tieni il cane con te mentre passi',
        HEAT[1]
      ]
    }
  }
];

'use strict';
// Provence batch 8 (provence-8), OSM-only waymarked routes with an official keeper, written from the osm8 fact packets (15 Dec 2026).

const FIRE = {
  '84': ['From 15 June to 15 September the Vaucluse prefecture closes the massifs on high fire-risk days (red level): check the next day’s map after 6 pm on risque-prevention-incendie.fr/vaucluse before you go',
         'Dal 15 giugno al 15 settembre la prefettura della Vaucluse chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/vaucluse prima di partire'],
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
  '13': ['From 1 June to 30 September the Bouches-du-Rhône prefecture closes the massifs on high fire-risk days (red): check the next day’s map after 6 pm on risque-prevention-incendie.fr/bouches-du-rhone before you go',
         'Dal 1° giugno al 30 settembre la prefettura delle Bouches-du-Rhône chiude i massicci nei giorni di forte rischio incendi (rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/bouches-du-rhone prima di partire'],
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
  '04': ['In summer the Alpes-de-Haute-Provence prefecture can close the massifs on high fire-risk days: check the map on risque-prevention-incendie.fr before you go',
         'D’estate la prefettura delle Alpes-de-Haute-Provence può chiudere i massicci nei giorni di forte rischio incendi: controlla la mappa su risque-prevention-incendie.fr prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
                     'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const NO_WATER = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';

const SULAGRAN_PAGE = 'https://www.lacs-gorges-verdon.fr/a-pied/a-pied/6598-sulagran.html';
const AQUEDUC_OT_PAGE = 'https://cotedazurfrance.fr/offres/laqueduc-sophia-antipolis-valbonne-fr-6407010/';
const VALBONNE_PAGE = 'https://www.ville-valbonne.fr/decouvrir/decouvrir-la-ville/sentiers-de-petites-randonnees/';

module.exports = [
  {
    id: 'provence-sulagran-bauduen',
    key: 'o17963201',
    osmRelation: 17963201,
    name: 'Sulagran loop by Lac de Sainte-Croix from Bauduen',
    slug: 'sulagran-loop-by-lac-de-sainte-croix-from-bauduen',
    itName: 'Anello di Sulagran sul Lac de Sainte-Croix da Bauduen',
    gloss: 'a short loop from the Sulagran car park at Bauduen down to the shore of Lac de Sainte-Croix and past the panels on the Fontaine-l’Évêque spring',
    pageName: 'Sulagran',
    page: SULAGRAN_PAGE,
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Sulagran» · Bauduen · OpenStreetMap relation 17963201',
    area: 'Parking de Sulagran – shore of Lac de Sainte-Croix – Fontaine-l’Évêque panels (Bauduen)',
    km1: 1.5,
    distance: 1.5,
    elevation: 26,
    hours: '0.5',
    comment: 'OSM-only waymarked route: relation 17963201 «Sulagran», operator Bauduen (yellow bar, local network), a loop; figures measured by ORMA on the line: 1.5 km, 26 m, 0:30 h (drawn 1.52 km), between 470 m and 503 m. Keeper: the relation’s website tag points to the Office de Tourisme Intercommunal Lacs et Gorges du Verdon page «Sulagran», which publishes the loop (Boucle, 1.5 km, +42 m, about 45 min, Parking de Sulagran, signposts Lac, Fontaine-l’Évêque and Parking) and says « Les animaux doivent être tenus en laisse ». Commune: Bauduen (Var). Protected areas: none on the line. Roads: none in ways_in_order (path 0.98 km, track 0.54 km); no main road within 6 m. OSM: no mountain_hiking (T2) on the line. Shade 0%. Dog line: the tourist office’s lead advice on the walk page; no municipal order known.',
    startLabel: 'Parking de Sulagran (Bauduen), on the side road down to Lac de Sainte-Croix, the start of the waymarked loop',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parking de Sulagran in Bauduen: from the main road between kilometre posts 22 and 23, take the side road down towards the lake for about 500 m and park.',
      sequence: 'From the Parking de Sulagran, follow the yellow waymarks and the “Lac” signs down a path towards Lac de Sainte-Croix. At the waterside turn left and walk along the shore, among dry-ground plants and cracked limestone. Take the track on the left towards the pumping station; at the next junction follow the “Fontaine-l’Évêque” signpost right, back towards the lake. At the following junction the panels on the Fontaine-l’Évêque spring are on your right. Then follow the “Parking” signs on the path back up to the car park, about 1.5 km in all.',
      switches: 'Parking de Sulagran; “Lac” signs down to the shore of Lac de Sainte-Croix; left along the shore; track left towards the pumping station; right at the “Fontaine-l’Évêque” signpost; Fontaine-l’Évêque panels; “Parking” signs back to the start (about 1.5 km).'
    },
    routeNumbers: 'From the Parking de Sulagran, follow the yellow waymarks and the Lac signs down to the shore, then the Fontaine-l’Évêque signpost along the lake and the Parking signs back up to the car park.',
    shapeNote: 'A short waymarked loop from the Sulagran car park down to the lake shore and back, as measured on the waymarked route (1.5 km, 26 m of climb, 0:30 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 1.5 km loop, 26 m of climb, 0:30 h, between 470 m and 503 m. No figures are published for this route in OpenStreetMap; the stored line is the waymarked route in OpenStreetMap (relation 17963201, operator Bauduen). The Lacs et Gorges du Verdon tourist office lists the loop as 1.5 km, +42 m, about 45 min.',
    photo: null,
    photoWanted: 'the path along the shore of Lac de Sainte-Croix at Sulagran, with the turquoise water',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Lakeside paths and a short track',
    shadeDesc: 'No real shade: the loop runs through open, dry ground by the lake.',
    terrainDesc: 'A short loop on paths and a track through dry Mediterranean scrub and cracked limestone down to the shore of Lac de Sainte-Croix. Panels by the way explain the Fontaine-l’Évêque spring.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on a lead for the whole walk: the Lacs et Gorges du Verdon tourist office asks for animals on a lead on this loop (“Les animaux doivent être tenus en laisse”). The path runs along the lake shore, so keep the lead short near the water.',
    tips: 'Start at the Parking de Sulagran, on the side road down to the lake from the main road at Bauduen: 1.5 km with 26 m of climb, 0:30 h as measured on the waymarked route. Open all year; go early in summer.',
    desc: 'A short loop from the Sulagran car park down to the shore of Lac de Sainte-Croix and past the Fontaine-l’Évêque panels: 1.5 km, 0:30 h as measured on the waymarked route.',
    sources: [
      'Office de Tourisme Intercommunal Lacs et Gorges du Verdon, walk page «Sulagran» (Bauduen): route, signposts and dog advice « Les animaux doivent être tenus en laisse »',
      'OpenStreetMap relation 17963201 «Sulagran», operator Bauduen: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)',
      'Website tag of the relation: ' + SULAGRAN_PAGE
    ],
    links: [
      { label: 'OpenStreetMap: Sulagran', url: 'https://www.openstreetmap.org/relation/17963201' },
      { label: 'Lacs et Gorges du Verdon tourist office: Sulagran', url: SULAGRAN_PAGE }
    ],
    line: { guidefile: 'provence-8/o17963201.gpx', km: 1.52, ascent: 26, time: '0:30' },
    it: {
      gloss: 'un breve anello dal parcheggio di Sulagran a Bauduen fino alla riva del Lac de Sainte-Croix e oltre i pannelli sulla sorgente di Fontaine-l’Évêque',
      desc: 'Un breve anello dal parcheggio di Sulagran fino alla riva del Lac de Sainte-Croix e oltre i pannelli di Fontaine-l’Évêque: 1,5 km, 0:30 h come misurato sul percorso segnato.',
      tips: 'Parti dal Parking de Sulagran, sulla stradina che scende al lago dalla strada principale a Bauduen: 1,5 km con 26 m di dislivello, 0:30 h come misurato sul percorso segnato. Aperto tutto l’anno; d’estate vai presto.',
      terrainType: 'Sentieri in riva al lago e una breve pista',
      shadeDesc: 'Niente ombra vera: l’anello attraversa terreno aperto e secco vicino al lago.',
      terrainDesc: 'Un breve anello su sentieri e una pista tra macchia mediterranea secca e calcare fessurato fino alla riva del Lac de Sainte-Croix. Lungo la strada alcuni pannelli spiegano la sorgente di Fontaine-l’Évêque.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: l’ufficio del turismo Lacs et Gorges du Verdon chiede di tenere gli animali al guinzaglio su questo anello (“Les animaux doivent être tenus en laisse”). Il sentiero corre lungo la riva del lago, quindi lì tieni il guinzaglio corto.',
      startLabel: 'Parking de Sulagran (Bauduen), sulla stradina che scende al Lac de Sainte-Croix, l’inizio dell’anello segnato',
      start: 'Parti dal Parking de Sulagran a Bauduen: dalla strada principale, tra i cippi chilometrici 22 e 23, prendi la stradina che scende verso il lago per circa 500 m e parcheggia.',
      sequence: 'Dal Parking de Sulagran segui i segnavia gialli e i cartelli “Lac” lungo un sentiero che scende verso il Lac de Sainte-Croix. In riva gira a sinistra e cammina lungo la sponda, tra piante di terreno secco e calcare fessurato. Prendi la pista a sinistra verso la stazione di pompaggio; al bivio successivo segui a destra il cartello “Fontaine-l’Évêque”, di nuovo verso il lago. Al bivio dopo, i pannelli sulla sorgente di Fontaine-l’Évêque sono sulla destra. Poi segui i cartelli “Parking” sul sentiero che risale al parcheggio, circa 1,5 km in tutto.',
      switches: 'Parking de Sulagran; cartelli “Lac” fino alla riva del Lac de Sainte-Croix; a sinistra lungo la riva; pista a sinistra verso la stazione di pompaggio; a destra al cartello “Fontaine-l’Évêque”; pannelli di Fontaine-l’Évêque; cartelli “Parking” fino alla partenza (circa 1,5 km).',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },
  {
    id: 'provence-circuit-de-l-aqueduc-valbonne',
    key: 'o2370310',
    osmRelation: 2370310,
    name: 'Aqueduc de Clausonnes loop from Clausonnes',
    slug: 'aqueduc-de-clausonnes-loop-from-clausonnes',
    itName: 'Anello dell’Aqueduc de Clausonnes da Clausonnes',
    gloss: 'a shaded woodland loop from Clausonnes near Valbonne on forest tracks down to the Valmasque stream and the remains of the Roman Aqueduc de Clausonnes, back along the Fugueiret stream',
    pageName: 'Circuit de l\'Aqueduc',
    page: VALBONNE_PAGE,
    loop: true,
    shape: 'lollipop',
    quote: 'Itinéraire balisé «Circuit de l\'Aqueduc» · Ville de Valbonne Sophia Antipolis · OpenStreetMap relation 2370310',
    area: 'Piste de Saint-Philippe – Piste du Serpent – Aqueduc de Clausonnes – Sentier du Fugueiret (Valbonne)',
    km1: 6.3,
    distance: 6.3,
    elevation: 83,
    hours: '1.75',
    comment: 'OSM-only waymarked route: relation 2370310 «Circuit de l\'Aqueduc», PR, local network, yellow bar on white; no operator tag, but its website tag points to the Ville de Valbonne Sophia Antipolis page on its waymarked walks (sentiers de petites randonnées; the URL returned 404 on 15 Dec 2026), and the Côte d’Azur intercommunal tourist office (Villages & Vallées d’Azur, CASA) publishes the same loop «L’Aqueduc – Sophia Antipolis» with yellow waymarks and signposts b.380, b.381, b.382, b.378 and b.376, no figures. Figures measured by ORMA on the line: 6.3 km, 83 m, 1:45 h (drawn 6.26 km), a lollipop, between 74 m and 143 m. Communes: Valbonne, Antibes, Biot (Alpes-Maritimes). Protected areas: none on the line; the line stays outside the OSM boundary of the Parc naturel départemental de la Valmasque. Roads: no tertiary or bigger and no unclassified, residential or service ways in ways_in_order (track 3.84 km, path 2.41 km); the line passes within 6 m of the Route du Parc (tertiary) for about 20 m. OSM: no mountain_hiking (T2) on the line. Shade 98%. Dog line: the tourist office page, « Chiens acceptés mais tenus en laisse »; no municipal order known.',
    startLabel: 'On the Piste de Saint-Philippe at Clausonnes (Valbonne), about 250 m from the Clausonnes bus stop, the start of the waymarked loop',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Piste de Saint-Philippe at Clausonnes in Valbonne, about 250 m from the Clausonnes bus stop. The tourist office starts the loop opposite 536 rue Fédor Dostoïevski, a short path from the track.',
      sequence: 'From the start, follow the yellow waymarks along the compacted Piste de Saint-Philippe for about 800 m to signpost b.381, then turn left up the Piste de l’Hôpital. Bear left onto the Piste du Serpent, a dirt track, and follow it down for about 1 km to the Valmasque stream. Cross the stream and turn right towards the Roman aqueduct (b.382) along the Piste des Croûtons. At about 2.9 km you pass the remains of the Aqueduc de Clausonnes bridge (b.378); take the small path climbing on the left. From the highest clearing keep to the yellow waymarks and turn sharply right down to a track, then at a bend take the track on the right to the Pont des Harkis (b.376). Cross the old bridge and climb the zigzag path on the left under the new bridge to the footbridge over the Fugueiret stream. Follow the Sentier du Fugueiret along the stream for about 1 km back to the Piste de Saint-Philippe (b.380) and turn right along it to the start.',
      switches: 'Piste de Saint-Philippe; left at b.381 up the Piste de l’Hôpital; Piste du Serpent down to the Valmasque stream; right towards the aqueduct (b.382); Aqueduc de Clausonnes remains (b.378, about 2.9 km); path up on the left; sharp right down to a track; right to the Pont des Harkis (b.376); path up under the new bridge; Fugueiret footbridge and Sentier du Fugueiret; right on the Piste de Saint-Philippe back to the start.'
    },
    routeNumbers: 'From Clausonnes, follow the yellow PR waymarks along the Piste de Saint-Philippe, left at b.381 up the Piste de l’Hôpital, down the Piste du Serpent to the aqueduct at b.382 and b.378, then past the Pont des Harkis (b.376) and back along the Sentier du Fugueiret to b.380.',
    shapeNote: 'A lollipop loop on the waymarked Circuit de l’Aqueduc, out and back on the Piste de Saint-Philippe, as measured on the waymarked route (6.3 km, 83 m of climb, 1:45 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 6.3 km loop, 83 m of climb, 1:45 h, between 74 m and 143 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 2370310, kept by the Ville de Valbonne Sophia Antipolis, whose walks page the relation links).',
    photo: null,
    photoWanted: 'the remains of the Roman Aqueduc de Clausonnes in the woods by the Valmasque stream',
    shade: 98,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT_SHADED[0]
    ],
    terrainType: 'Forest tracks and woodland paths',
    shadeDesc: 'Almost all in shade under the trees of the Valbonne woods.',
    terrainDesc: 'Compacted and dirt forest tracks lead down through the woods to the Valmasque stream and the remains of the Roman Aqueduc de Clausonnes. The way back climbs a small woodland path, crosses the old Pont des Harkis and follows a path along the Fugueiret stream.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on a lead for the whole walk: the Côte d’Azur tourist office (Villages & Vallées d’Azur) asks for dogs on a lead on this loop (“Chiens acceptés mais tenus en laisse”). The loop crosses the Valmasque and the Fugueiret streams, a good cool spot for your dog in summer.',
    tips: 'Start on the Piste de Saint-Philippe at Clausonnes, near the Clausonnes bus stop in Valbonne: 6.3 km with 83 m of climb, 1:45 h as measured on the waymarked route. The tourist office says the loop is open all year in good weather.',
    desc: 'A shaded woodland loop from Clausonnes on forest tracks down to the Valmasque stream and the Roman Aqueduc de Clausonnes, back along the Fugueiret stream: 6.3 km, 1:45 h as measured on the waymarked route.',
    sources: [
      'Office de tourisme intercommunal de la CASA (Villages & Vallées d’Azur), walk page «L’Aqueduc – Sophia Antipolis» (Valbonne): yellow waymarks, signposts b.380–b.376 and dog advice « Chiens acceptés mais tenus en laisse »: ' + AQUEDUC_OT_PAGE,
      'OpenStreetMap relation 2370310 «Circuit de l\'Aqueduc», kept by the Ville de Valbonne Sophia Antipolis (website tag): the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)',
      'Ville de Valbonne Sophia Antipolis, page on its waymarked walks: ' + VALBONNE_PAGE
    ],
    links: [
      { label: 'OpenStreetMap: Circuit de l\'Aqueduc', url: 'https://www.openstreetmap.org/relation/2370310' },
      { label: 'Ville de Valbonne: sentiers de petites randonnées', url: VALBONNE_PAGE },
      { label: 'Côte d’Azur tourist office: L’Aqueduc – Sophia Antipolis', url: AQUEDUC_OT_PAGE }
    ],
    line: { guidefile: 'provence-8/o2370310.gpx', km: 6.26, ascent: 83, time: '1:45' },
    it: {
      gloss: 'un anello ombreggiato nel bosco da Clausonnes vicino a Valbonne, su piste forestali fino al torrente Valmasque e ai resti dell’acquedotto romano di Clausonnes, con ritorno lungo il torrente Fugueiret',
      desc: 'Un anello ombreggiato nel bosco da Clausonnes su piste forestali fino al torrente Valmasque e all’acquedotto romano di Clausonnes, con ritorno lungo il torrente Fugueiret: 6,3 km, 1:45 h come misurato sul percorso segnato.',
      tips: 'Parti dalla Piste de Saint-Philippe a Clausonnes, vicino alla fermata del bus Clausonnes a Valbonne: 6,3 km con 83 m di dislivello, 1:45 h come misurato sul percorso segnato. L’ufficio del turismo indica l’anello aperto tutto l’anno con il bel tempo.',
      terrainType: 'Piste forestali e sentieri nel bosco',
      shadeDesc: 'Quasi tutto all’ombra sotto gli alberi dei boschi di Valbonne.',
      terrainDesc: 'Piste forestali battute e di terra scendono nel bosco fino al torrente Valmasque e ai resti dell’acquedotto romano di Clausonnes. Il ritorno sale per un piccolo sentiero nel bosco, attraversa il vecchio Pont des Harkis e segue un sentiero lungo il torrente Fugueiret.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: l’ufficio del turismo della Costa Azzurra (Villages & Vallées d’Azur) chiede di tenere i cani al guinzaglio su questo anello (“Chiens acceptés mais tenus en laisse”). L’anello attraversa i torrenti Valmasque e Fugueiret, un punto fresco per il cane d’estate.',
      startLabel: 'Sulla Piste de Saint-Philippe a Clausonnes (Valbonne), a circa 250 m dalla fermata del bus Clausonnes, l’inizio dell’anello segnato',
      start: 'Parti dalla Piste de Saint-Philippe a Clausonnes, a Valbonne, a circa 250 m dalla fermata del bus Clausonnes. L’ufficio del turismo fa partire l’anello di fronte al 536 di rue Fédor Dostoïevski, a un breve sentiero dalla pista.',
      sequence: 'Dalla partenza segui i segnavia gialli lungo la Piste de Saint-Philippe, in terra battuta, per circa 800 m fino alla palina b.381, poi gira a sinistra e sali per la Piste de l’Hôpital. Tieni la sinistra sulla Piste du Serpent, una pista di terra, e seguila in discesa per circa 1 km fino al torrente Valmasque. Attraversa il torrente e gira a destra verso l’acquedotto romano (b.382) lungo la Piste des Croûtons. A circa 2,9 km passi accanto ai resti del ponte dell’Aqueduc de Clausonnes (b.378); prendi il piccolo sentiero che sale a sinistra. Dalla radura più alta segui i segnavia gialli e gira bruscamente a destra scendendo verso una pista, poi a una curva prendi la pista a destra fino al Pont des Harkis (b.376). Attraversa il vecchio ponte e sali per il sentiero a tornanti a sinistra, sotto il ponte nuovo, fino alla passerella sul torrente Fugueiret. Segui il Sentier du Fugueiret lungo il torrente per circa 1 km fino alla Piste de Saint-Philippe (b.380) e gira a destra per tornare alla partenza.',
      switches: 'Piste de Saint-Philippe; a sinistra alla b.381 su per la Piste de l’Hôpital; Piste du Serpent giù fino al torrente Valmasque; a destra verso l’acquedotto (b.382); resti dell’Aqueduc de Clausonnes (b.378, circa 2,9 km); sentiero in salita a sinistra; brusca svolta a destra giù fino a una pista; a destra fino al Pont des Harkis (b.376); sentiero in salita sotto il ponte nuovo; passerella e Sentier du Fugueiret; a destra sulla Piste de Saint-Philippe fino alla partenza.',
      hazards: [
        FIRE['06'][1],
        HEAT_SHADED[1]
      ]
    }
  },
  {
    id: 'provence-cretes-du-carton-valbonne',
    key: 'o2370311',
    osmRelation: 2370311,
    name: 'Crêtes du Carton and Piste des Maures from Peyniblou',
    slug: 'cretes-du-carton-and-piste-des-maures-from-peyniblou',
    itName: 'Crêtes du Carton e Piste des Maures da Peyniblou',
    gloss: 'a there-and-back from Peyniblou near Valbonne on woodland tracks along the Piste de l’Orme and the Piste des Crêtes du Carton to the Piste des Maures',
    pageName: 'Circuit du Carton',
    page: VALBONNE_PAGE,
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Circuit du Carton» · Ville de Valbonne Sophia Antipolis · OpenStreetMap relation 2370311',
    area: 'Peyniblou – Piste de l’Orme – Piste des Crêtes du Carton – Piste de la Plaine – Piste des Maures (Valbonne, Mougins)',
    km1: 10.7,
    distance: 10.7,
    elevation: 164,
    hours: '3',
    comment: 'OSM-only waymarked route: relation 2370311 «Circuit du Carton», PR, local network, yellow bar on white; no operator tag, but its website tag points to the Ville de Valbonne Sophia Antipolis page on its waymarked walks (sentiers de petites randonnées; the URL returned 404 on 15 Dec 2026). The relation is linear in OpenStreetMap, so the walk is built as the same-path there-and-back; no figures are published, so the 10.7 km, 164 m and 3:00 h are measured by ORMA on the doubled line (drawn 10.55 km), between 162 m and 235 m. Communes: Valbonne, Mougins (Alpes-Maritimes). Protected areas: none on the line; the line stays outside the OSM boundary of the Parc naturel départemental de la Valmasque. Roads: no tertiary or bigger; 270 m each way of the Ancien Chemin de Valauris à Valbonne (residential, tarmac) at the start: 540 m of 10.54 km (5%); the rest is track (8.68 km) and path (1.32 km); the line passes within 6 m of the D103 (secondary) for about 20 m at the start. OSM: no mountain_hiking (T2) on the line. Shade 80%. Dog rule: none known (no municipal order found; no board text).',
    startLabel: 'Near the Peyniblou bus stop (Valbonne), the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start near the Peyniblou bus stop in Valbonne, at the start of the waymarked route on the Ancien Chemin de Valauris à Valbonne.',
      sequence: 'From the Peyniblou bus stop, follow the yellow waymarks along the Ancien Chemin de Valauris à Valbonne, on tarmac for about 270 m and then a track. After about 500 m carry on along the Piste de l’Orme, a dirt track, for about 1.1 km, then the Piste des Crêtes du Carton for about 600 m. A dirt path of about 650 m leads down to the Piste de la Plaine; follow it for about 1.4 km. A short track brings you to the Piste de Frayourous, and after about 370 m you reach the Piste des Maures, where the waymarked route ends about 5.3 km from the start. Turn round and come back the same way to Peyniblou.',
      switches: 'Ancien Chemin de Valauris à Valbonne (270 m tarmac, then track); Piste de l’Orme; Piste des Crêtes du Carton; path to the Piste de la Plaine; short track and the Piste de Frayourous; end of the route on the Piste des Maures (about 5.3 km); back the same way.'
    },
    routeNumbers: 'From the Peyniblou bus stop, follow the yellow PR waymarks of the Circuit du Carton along the Piste de l’Orme and the Piste des Crêtes du Carton, then down to the Piste de la Plaine and on to the Piste des Maures, and back the same way.',
    shapeNote: 'The waymarked Circuit du Carton walked out and back from Peyniblou to its end on the Piste des Maures, as measured on the waymarked route (10.7 km, 164 m of climb, 3:00 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 10.7 km there and back, 164 m of climb, 3:00 h, between 162 m and 235 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 2370311, kept by the Ville de Valbonne Sophia Antipolis, whose walks page the relation links).',
    photo: null,
    photoWanted: 'the dirt track of the Piste des Crêtes du Carton through the pine and oak woods',
    shade: 80,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT_SHADED[0]
    ],
    terrainType: 'Forest tracks',
    shadeDesc: 'Mostly shaded (about four-fifths of the walk) along the woodland tracks.',
    terrainDesc: 'After a short tarmac lane at Peyniblou, the walk follows wide dirt forest tracks through the woods between Valbonne and Mougins: the Piste de l’Orme, the Piste des Crêtes du Carton, the Piste de la Plaine and the Piste de Frayourous, with one stretch of path.',
    waterDesc: NO_WATER,
    dogNotes: 'The first 270 m from Peyniblou are on a tarmac lane near the D103: keep your dog on a lead there. The tracks are wide and shared with mountain bikers, so call your dog in when bikes come.',
    tips: 'Start near the Peyniblou bus stop in Valbonne: 10.7 km with 164 m of climb, 3:00 h as measured on the waymarked route. Turn round earlier on the tracks for a shorter walk.',
    desc: 'A there-and-back from Peyniblou on woodland tracks along the Piste de l’Orme and the Piste des Crêtes du Carton to the Piste des Maures: 10.7 km, 3 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 2370311 «Circuit du Carton», kept by the Ville de Valbonne Sophia Antipolis (website tag): the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)',
      'Ville de Valbonne Sophia Antipolis, page on its waymarked walks: ' + VALBONNE_PAGE
    ],
    links: [
      { label: 'OpenStreetMap: Circuit du Carton', url: 'https://www.openstreetmap.org/relation/2370311' },
      { label: 'Ville de Valbonne: sentiers de petites randonnées', url: VALBONNE_PAGE }
    ],
    line: { guidefile: 'provence-8/o2370311.gpx', km: 10.55, ascent: 164, time: '3:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Peyniblou vicino a Valbonne su piste nel bosco lungo la Piste de l’Orme e la Piste des Crêtes du Carton fino alla Piste des Maures',
      desc: 'Un andata e ritorno da Peyniblou su piste nel bosco lungo la Piste de l’Orme e la Piste des Crêtes du Carton fino alla Piste des Maures: 10,7 km, 3 h come misurato sul percorso segnato.',
      tips: 'Parti vicino alla fermata del bus Peyniblou a Valbonne: 10,7 km con 164 m di dislivello, 3:00 h come misurato sul percorso segnato. Per una passeggiata più corta torna indietro prima lungo le piste.',
      terrainType: 'Piste forestali',
      shadeDesc: 'Quasi tutto all’ombra (circa quattro quinti del percorso) lungo le piste nel bosco.',
      terrainDesc: 'Dopo una breve stradina asfaltata a Peyniblou, il percorso segue ampie piste forestali di terra nei boschi tra Valbonne e Mougins: la Piste de l’Orme, la Piste des Crêtes du Carton, la Piste de la Plaine e la Piste de Frayourous, con un tratto di sentiero.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'I primi 270 m da Peyniblou sono su una stradina asfaltata vicino alla D103: lì tieni il cane al guinzaglio. Le piste sono larghe e frequentate anche dalle mountain bike, quindi richiama il cane quando arrivano.',
      startLabel: 'Vicino alla fermata del bus Peyniblou (Valbonne), l’inizio del percorso segnato',
      start: 'Parti vicino alla fermata del bus Peyniblou a Valbonne, all’inizio del percorso segnato sull’Ancien Chemin de Valauris à Valbonne.',
      sequence: 'Dalla fermata del bus Peyniblou segui i segnavia gialli lungo l’Ancien Chemin de Valauris à Valbonne, asfaltato per circa 270 m e poi pista. Dopo circa 500 m prosegui sulla Piste de l’Orme, una pista di terra, per circa 1,1 km, poi sulla Piste des Crêtes du Carton per circa 600 m. Un sentiero di terra di circa 650 m scende alla Piste de la Plaine; seguila per circa 1,4 km. Una breve pista ti porta alla Piste de Frayourous e dopo circa 370 m arrivi alla Piste des Maures, dove finisce il percorso segnato, a circa 5,3 km dalla partenza. Torna indietro per la stessa strada fino a Peyniblou.',
      switches: 'Ancien Chemin de Valauris à Valbonne (270 m di asfalto, poi pista); Piste de l’Orme; Piste des Crêtes du Carton; sentiero fino alla Piste de la Plaine; breve pista e Piste de Frayourous; fine del percorso sulla Piste des Maures (circa 5,3 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        HEAT_SHADED[1]
      ]
    }
  }
];

// Katschberg batch 2 (Region Katschberg Lieser-Maltatal on Outdooractive): the first walk that crosses into Land
// Salzburg. The Herzerlweg climbs from the Katschberg tourist office (Rennweg am Katschberg, Carinthia) past the
// Marienkapelle to the Gamskogelhütte and comes back down the summer sled road through St. Michael im Lungau
// (Salzburg). Owner, 4 December 2026: "Add Salzburg".
// Screen of queue row 55 on 4 December 2026 (shared notes, screen-katschberg.md), re-checked for the Salzburg part on
// 5 December 2026: SAGIS and Land Kärnten protected sites every 200 m, communes every 350 m, OSM roads and grade.
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026) applies to
// the Carinthian part; its Salzburg section was approved by the owner on 5 December 2026 ("Approve all four"): a lead
// for the whole walk and a muzzle carried, and a walk across the border takes the stricter rule and names both Länder.
// Second walk (rescreen of 5 December 2026 under the approved Salzburg rules): the forest road from the pass into the
// Gontal to the Pritzhütte, there and back (OA 1561444), year-round. The board's winter page for the same road
// (54827324) is folded into it; the Adventweg (54823223) is held as a duplicate; the Bonner Hütte round (6170253) is
// not drawable.
// Mostly in nature (owner rule of 5 December 2026): 74% of the line is farm and forest track over the Katschberg
// pastures and larch wood; the resort lanes at the start and the end are 26%.
// High point 1,850 m: a summer walk (snow estimate), not good in winter; the board's Jan–Dez grid is its stock grid.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `katschberg-2/img/${file}` });
const BYSA4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const CC0 = { licence: 'CC0 1.0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };

const BORDER_LAW = 'Keep your dog on a lead for the whole walk and carry a muzzle: Carinthian law requires a lead at all times in hunting grounds outside villages (K-HHWS-VO § 1), and a lead or a muzzle in busy public places (K-LSiG § 8); in Salzburg, letting a dog roam free in a hunting ground counts as disturbing game (Salzburg Jagdgesetz § 101). Under both hunting laws a dog that chases game may be killed (K-JG § 49, Salzburg Jagdgesetz § 102).';
const BORDER_LAW_IT = 'Tieni il cane al guinzaglio per tutto il percorso e porta la museruola: la legge della Carinzia chiede il guinzaglio in ogni momento nelle riserve di caccia fuori dai paesi (K-HHWS-VO § 1), e guinzaglio o museruola nei luoghi pubblici affollati (K-LSiG § 8); nel Salisburghese, lasciare un cane libero di vagare in una riserva di caccia conta come disturbo alla selvaggina (legge sulla caccia del Salisburghese, § 101). Secondo entrambe le leggi sulla caccia, un cane che insegue la selvaggina può essere abbattuto (K-JG § 49, legge sulla caccia del Salisburghese § 102).';
const BORDER_SOURCES = [
  'Carinthia’s dog rules (ORMA’s Austrian standard, approved 27 October 2026): K-HHWS-VO § 1 (LGBl. 62/2025), a lead at all times in hunting grounds outside villages; K-LSiG § 8, a lead or a muzzle in busy public places; K-JG § 49, a hunting warden may kill a dog that chases game',
  'Salzburg’s dog rules (Salzburg section of ORMA’s Austrian standard, approved by the owner 5 December 2026: a lead for the whole walk and a muzzle carried): Salzburger Landessicherheitsgesetz § 17 (lead or muzzle only where the commune orders it); Jagdgesetz 1993 § 101 Abs. 2 (letting dogs roam free counts as disturbing game) and § 102 (a dog found hunting away from houses, roads and paths may be killed); read in RIS on 5 December 2026',
];

const walks = [
  {
    id: 'katschberg-herzerlweg',
    oaId: '1498587',
    name: 'The Herzerlweg from the Katschberg to the Gamskogelhütte',
    slug: 'herzerlweg-zur-gamskogelhuette',
    shape: 'lollipop',
    gloss: 'a family round from the Katschberg pass above the Landal chalets and through the gate onto path 19, the Herzerlweg, past the Marienkapelle with its fence of wooden hearts to the Gamskogelhütte, and back down the summer sled road into the Lungau and through the tunnel to the pass',
    pageName: '19, 97 Herzerlweg zur Gamskogelhütte',
    quote: 'Leicht · Strecke 3,8 km · Dauer 1:30 h · Aufstieg 196 hm · Abstieg 196 hm · Höchster Punkt Gamskogelhütte, 1.850 m · Tiefster Punkt 1.654 m · “Die Wanderroute für die ganze Familie. Gemütlich und herrliche Aussicht.”',
    loop: true,
    area: 'Katschberghöhe – Gamskogelhütte (Rennweg am Katschberg – St. Michael im Lungau)',
    km1: 3.8,
    distance: 4.1,
    elevation: 196,
    hours: '1.5',
    comment: 'Communes: Rennweg am Katschberg (Carinthia) for the start, the climb and the end; Sankt Michael im Lungau (Salzburg) for about 1.4 km of the sled road down from the Gamskogelhütte (Nominatim every 350 m). Rennweg: no commune lead order (RIS Gemeinderecht: dogs only in the dog tax and the market order; oesterreich.gv.at gives the Carinthian rule), so the Carinthia default. St. Michael im Lungau: no § 17 S.LSG order on its Amtstafel, no page on oesterreich.gv.at, nothing in RIS; the approved Salzburg section of the Austrian standard applies, and the walk takes the stricter Carinthian lead for its whole length and names both Länder. Protected sites: SAGIS INSPIRE identify (service.salzburg.gv.at, all 16 layers) and Land Kärnten INSPIRE (layer 10) every 200 m: only the UNESCO Biosphärenpark Lungau on the Salzburg stretch (no dog rule in its Verordnung); no Natura 2000, nature reserve or national park. Roads: no tertiary or bigger road; lanes 1,045 m (26%): the Katschberghöhe residential road at the start and the end (340 m each way, the lollipop stem), 140 m of service road, and 230 m of unclassified road down from the sled road, with a 38 m road tunnel under the pass. The rest is track: 1.9 km of farm track to the hut and 1.15 km of the Rodelweg. No sac_scale (T1); the board calls it Leicht and stroller-friendly. Line: 4.06 km drawn against 3.8 km published (+7%), guide 99% / line 97%, a lollipop with the stem walked both ways. Shade about 30% on OSM woods. High point 1,850 m: summer walk (snow estimate Nov–Apr); in winter the descent is the sled run, and the board’s separate winter walk up the sled run (54821983) was held. Mostly in nature: 74% on track over the pastures and through the larch wood. Photo: the Marienkapelle and its heart fence, Commons, 23 September 2023, 26 m from the line.',
    startLabel: 'Tourist office (Tourismusbüro), Katschberghöhe, Rennweg am Katschberg',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Katschberg tourist office on the Katschberghöhe, the pass between Carinthia and Salzburg, where the board starts the walk; park at car park P1, as the board advises.',
      sequence: 'Walk past the Hotel Cristallo and take the gently rising lane on the left towards the Landal holiday park, the one that does not go through the tunnel. Pass above the Landal chalet village. A few hundred metres on, path 19 is signed to the right through a big gate: stay on it, the Herzerlweg, all the way up to the Marienkapelle and on to the Gamskogelhütte, the highest point. From the hut, take the sled road (Rodelweg) that starts below it and follow it down into the Lungau until it meets the asphalt road. Turn right down the road to the Pizzeria Stamperl, go through the short tunnel and walk back along the Katschberghöhe road to the tourist office.',
      switches: 'Past the Hotel Cristallo and left up the lane towards Landal (not through the tunnel); right through the big gate onto path 19; up the Herzerlweg past the Marienkapelle to the Gamskogelhütte; down the sled road below the hut to the asphalt road; right down to the Pizzeria Stamperl, through the tunnel and back to the tourist office.',
    },
    routeNumbers: 'From the Katschberg tourist office, walk past the Hotel Cristallo and left up the lane towards the Landal holiday park, then right through the big gate onto path 19, the Herzerlweg, up past the Marienkapelle to the Gamskogelhütte; come back down the sled road below the hut to the asphalt road, turn right down to the Pizzeria Stamperl and go through the tunnel back to the tourist office.',
    shapeNote: 'A round from the Katschberg tourist office up the Herzerlweg to the Gamskogelhütte and back down the sled road, as the board draws it; the short stretch of road at the pass is walked both ways.',
    elevationText: 'Official: 3.8 km, 196 m up and down, 1:30 h, Leicht, between 1,654 m and 1,850 m (Gamskogelhütte) (Region Katschberg Lieser-Maltatal on Outdooractive). The line ORMA drew from the board’s own measures 4.1 km.',
    photo: {
      platform: 'commons',
      file: 'Marienkapelle am Katschberg.jpg',
      ...img('katschberg-marienkapelle-herzerlweg.jpg'),
      creator: 'Michael Burgholzer',
      ...BYSA4,
      date: '23 September 2023',
      distance: 26,
      credit: 'The Marienkapelle on the Herzerlweg, with its fence of wooden hearts',
      alt: 'A small white chapel with a shingled roof and a wooden bell tower on a grassy rise, ringed by a wooden fence hung with red painted hearts, larches and pines around it and forested hills under a grey sky',
    },
    shade: 30,
    heat: 'moderate',
    hazards: [
      'At the start and the end you walk on the Katschberghöhe road and through a short road tunnel under the pass, where cars also drive: keep your dog on a short lead there',
      'Path 19 goes through a gate onto the Katschberg pastures: in summer there may be cattle; keep your dog on a short lead, give the cattle room and close the gate behind you',
      'The way down is the Gamskogelhütte sled run in winter: walk this round only when the snow has gone, from late spring to autumn',
    ],
    terrainType: 'Farm track, gravel sled road and resort lanes',
    shadeDesc: 'Mostly open: the farm track and the sled road cross open pasture and ski slopes, with some shade in the larch wood above the Landal chalets and on the way down.',
    terrainDesc: 'An easy family round high on the Katschberg, the pass between Carinthia and Salzburg: a gently climbing farm track over the pastures to the little Marienkapelle, whose fence is hung with hundreds of red wooden hearts, on to the Gamskogelhütte with its terrace and playground, and back down the summer sled road into the Lungau with wide views over the Nockberge.',
    waterDesc: 'The Gamskogelhütte at the top is open in summer from mid-June to the end of October; inns and hotels at the pass. No fountain on the way that ORMA can confirm: bring water and a bowl.',
    dogNotes: 'The walk starts in Rennweg am Katschberg (Carinthia) and comes down the sled road through St. Michael im Lungau (Salzburg). Neither commune has a lead order of its own (none in RIS, on oesterreich.gv.at or on St. Michael’s official notice board), so ORMA’s Carinthia standard applies for the whole walk, which is also the stricter rule for the Salzburg stretch. ' + BORDER_LAW,
    tips: 'Start at the Katschberg tourist office on the pass (car park P1): about 4 km with 196 m of climb, about 1 h 30. A summer walk: the Gamskogelhütte at the top is open from mid-June to the end of October, and in winter the way down is a sled run.',
    desc: 'An easy family round on the Katschberg from the pass up the Herzerlweg past the Marienkapelle to the Gamskogelhütte and back down the summer sled road. 4 km, about 1 h 30.',
    sources: [
      'Marktgemeinde Rennweg am Katschberg: no lead or muzzle order among its ordinances in RIS Gemeinderecht (dogs appear only in the dog tax and the market order) and none on its oesterreich.gv.at page (Carinthia list), read 5 December 2026',
      'Marktgemeinde St. Michael im Lungau: no lead or muzzle order (§ 17 Salzburger Landessicherheitsgesetz) among the ordinances on its official notice board (sankt-michael.at, Amtstafel: dog tax, camping, parking and levy orders only), no page on oesterreich.gv.at (Salzburg list, 55 communes) and nothing in RIS, read 5 December 2026',
      'Land Salzburg protected sites (SAGIS, INSPIRE map service Schutzgebiete_Inspire_Land_Salzburg, all layers, read 5 December 2026): only the UNESCO Biosphärenpark Lungau on the Salzburg stretch, whose Verordnung has no dog rule; Land Kärnten protected sites (INSPIRE, gis.ktn.gv.at, read 5 December 2026): none on the line',
      'Region Katschberg Lieser-Maltatal, 19, 97 Herzerlweg zur Gamskogelhütte (Outdooractive 1498587, read 5 December 2026): the Gamskogelhütte is open in summer from mid-June to the end of October',
      ...BORDER_SOURCES,
    ],
    links: [],
    line: { km: 3.8, ascent: 196, time: '1:30' },
    itName: 'L’Herzerlweg dal Katschberg alla Gamskogelhütte',
    it: {
      gloss: 'un giro per famiglie dal passo del Katschberg sopra gli chalet del Landal e attraverso il cancello sul sentiero 19, l’Herzerlweg, oltre la Marienkapelle con il suo recinto di cuori di legno fino alla Gamskogelhütte, e ritorno lungo la strada estiva della pista da slittino nel Lungau e attraverso la galleria fino al passo',
      desc: 'Un facile giro per famiglie sul Katschberg dal passo su per l’Herzerlweg oltre la Marienkapelle fino alla Gamskogelhütte e ritorno lungo la strada estiva della pista da slittino. 4 km, circa 1 h 30.',
      tips: 'Parti dall’ufficio turistico del Katschberg sul passo (parcheggio P1): circa 4 km con 196 m di dislivello, circa 1 h 30. Un’escursione estiva: la Gamskogelhütte in cima è aperta da metà giugno a fine ottobre, e in inverno la discesa è una pista da slittino.',
      terrainType: 'Strada poderale, strada sterrata della pista da slittino e stradine del villaggio turistico',
      shadeDesc: 'Per lo più al sole: la strada poderale e la pista da slittino attraversano pascoli aperti e piste da sci, con un po’ d’ombra nel lariceto sopra gli chalet del Landal e in discesa.',
      terrainDesc: 'Un facile giro per famiglie in alto sul Katschberg, il passo tra la Carinzia e il Salisburghese: una strada poderale in dolce salita sui pascoli fino alla piccola Marienkapelle, il cui recinto è coperto da centinaia di cuori di legno rossi, poi alla Gamskogelhütte con la sua terrazza e il parco giochi, e ritorno lungo la strada estiva della pista da slittino nel Lungau con ampie vedute sui Nockberge.',
      waterDesc: 'La Gamskogelhütte in cima è aperta in estate da metà giugno a fine ottobre; locande e alberghi al passo. Nessuna fontana lungo il percorso che ORMA possa confermare: porta acqua e una ciotola.',
      dogNotes: 'Il percorso parte da Rennweg am Katschberg (Carinzia) e scende lungo la pista da slittino attraverso St. Michael im Lungau (Salisburghese). Nessuno dei due comuni ha un’ordinanza propria sul guinzaglio (né in RIS, né su oesterreich.gv.at, né sull’albo ufficiale di St. Michael), quindi vale lo standard ORMA per la Carinzia per tutto il percorso, che è anche la regola più severa per il tratto nel Salisburghese. ' + BORDER_LAW_IT,
      startLabel: 'Ufficio turistico (Tourismusbüro), Katschberghöhe, Rennweg am Katschberg',
      alt: 'Una piccola cappella bianca con il tetto di scandole e un campanile di legno su un rilievo erboso, circondata da un recinto di legno coperto di cuori rossi dipinti, larici e pini intorno e colline boscose sotto un cielo grigio',
      credit: 'La Marienkapelle sull’Herzerlweg, con il suo recinto di cuori di legno',
      start: 'Parti dall’ufficio turistico del Katschberg sulla Katschberghöhe, il passo tra la Carinzia e il Salisburghese, dove l’ente turistico fa partire il percorso; parcheggia nel parcheggio P1, come consiglia l’ente turistico.',
      sequence: 'Passa davanti all’Hotel Cristallo e prendi a sinistra la stradina in leggera salita verso il villaggio vacanze Landal, quella che non passa per la galleria. Passa sopra il villaggio di chalet del Landal. Qualche centinaio di metri più avanti il sentiero 19 è segnalato a destra attraverso un grande cancello: seguilo, è l’Herzerlweg, fino alla Marienkapelle e poi alla Gamskogelhütte, il punto più alto. Dal rifugio prendi la strada della pista da slittino (Rodelweg) che parte sotto il rifugio e seguila in discesa nel Lungau fino alla strada asfaltata. Gira a destra giù per la strada fino alla Pizzeria Stamperl, passa per la breve galleria e torna lungo la strada della Katschberghöhe fino all’ufficio turistico.',
      switches: 'Oltre l’Hotel Cristallo e a sinistra su per la stradina verso il Landal (non per la galleria); a destra attraverso il grande cancello sul sentiero 19; su per l’Herzerlweg oltre la Marienkapelle fino alla Gamskogelhütte; giù per la pista da slittino sotto il rifugio fino alla strada asfaltata; a destra giù fino alla Pizzeria Stamperl, attraverso la galleria e ritorno all’ufficio turistico.',
      hazards: [
        'All’inizio e alla fine cammini sulla strada della Katschberghöhe e in una breve galleria stradale sotto il passo, dove passano anche le auto: tieni il cane al guinzaglio corto',
        'Il sentiero 19 passa da un cancello sui pascoli del Katschberg: in estate possono esserci mucche; tieni il cane al guinzaglio corto, lascia spazio al bestiame e chiudi il cancello dietro di te',
        'La discesa in inverno è la pista da slittino della Gamskogelhütte: fai questo giro solo quando la neve se n’è andata, dalla tarda primavera all’autunno',
      ],
    },
  },
  {
    id: 'katschberg-gontal-pritzhuette',
    oaId: '1561444',
    name: 'From the Katschberg into the Gontal to the Pritzhütte',
    slug: 'wanderung-katschberg-pritzhuette-gontal',
    shape: 'out-and-back',
    gloss: 'from the Katschberg pass under the ski slopes through two short road tunnels and past the Alpengasthof Bacher, then along the forest road through the larch wood into the Gontal, a quiet high valley of the Lungau, to the Pritzhütte, and back the same way',
    pageName: '97 Wanderung Katschberg - Pritzhütte/Ponyalm - Gontal',
    quote: 'Leicht · Strecke 7,5 km · Dauer 2:30 h · Aufstieg 218 hm · Abstieg 218 hm · Höchster Punkt Gontal, 1.777 m · Tiefster Punkt 1.655 m · Beste Jahreszeit Jan–Dez · “Diese gemütliche Wanderung führt vom Dorfplatz Katschberg hinein ins Naturschutzgebiet Gontal und wieder zurück.”',
    loop: false,
    season: { months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], source: { label: 'Region Katschberg Lieser-Maltatal, 97 Wanderung Katschberg - Pritzhütte/Ponyalm - Gontal (Outdooractive, best season)', url: 'https://www.outdooractive.com/de/r/1561444', accessedAt: '2026-12-05' } },
    area: 'Katschberghöhe – Gontal – Pritzhütte (St. Michael im Lungau – Muhr)',
    km1: 7.5,
    distance: 7.6,
    elevation: 218,
    hours: '2.5',
    comment: 'There and back as the board draws it (start and end at the Katschberg tourist office; “Der Rückweg ist die gleiche Strecke”; the horse-carriage ride back is information only). Communes: Rennweg am Katschberg (Carinthia) for the first 400 m, then Sankt Michael im Lungau and, from about km 2.5, Muhr (both Salzburg) (Nominatim every 500 m). None has a lead order: Rennweg (RIS Gemeinderecht and oesterreich.gv.at), St. Michael (Amtstafel), Muhr (muhr.eu, Verordnungen and Amtstafel: fee and levy orders only); none of the three is on oesterreich.gv.at’s Salzburg list. The walk crosses the Land border, so it takes the stricter Carinthian lead for its whole length and names both Länder (owner, 5 December 2026). Protected sites: SAGIS INSPIRE identify (all 16 layers) and Land Kärnten INSPIRE (layer 10) every 200 m: only the UNESCO Biosphärenpark Lungau from km 0.6 (no dog rule in its Verordnung). The board calls the Gontal a “Naturschutzgebiet”, but no such designation exists: none in SAGIS and no Salzburg or Carinthian order naming the Gontal in RIS (searched 5 December 2026). Roads: no tertiary or bigger road; lanes 1.5 km each way (the Katschberghöhe residential and unclassified road, with road tunnels of 38 m and 79 m under the ski slopes, and the private asphalt lane past the Alpengasthof Bacher), 3.04 km of 7.65 km (40%); the rest is the gravel forest road into the Gontal (motor vehicles private), 3.8 km at its far end. No sac_scale (T1); the board calls it Leicht and stroller-friendly. Line: 7.65 km drawn against 7.5 km published, guide 100% / line 97%, out and back. Mostly in nature: 60% on the forest road through the larch wood and the Gontal pastures. Shade about 59% on OSM woods. Year-round: the board lists every month, and its own winter page for the same road (Winterwanderweg zur Pritzhütte, OA 54827324: “Geöffnet”, a cleared winter walking route, strollers depending on the snow) is not built separately; ski pistes pass over the road in the two tunnels, and the Katschberg sled run ends at the road at km 0.55 (winter hazard line). Duplicates: the Katschberger Adventweg (54823223) runs 3.8 of its 5 km on this line and is held. Photo: the forest road into the Gontal with the Kareck, Commons (CC0), 16 October 2023, 2 m from the line.',
    startLabel: 'Tourist office (Tourismusbüro), Katschberghöhe, Rennweg am Katschberg',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Katschberg tourist office on the Katschberghöhe, the pass between Carinthia and Salzburg, where the board starts the walk; park at car park P1 or at the car park below the Speckalm, as the board advises.',
      sequence: 'Walk through the hotel village on the Katschberghöhe road and through the short tunnel by the Pizzeria Stamperl. Keep on the road as it climbs, through a second tunnel, and past the Alpengasthof Bacher. Beyond the inn the road becomes a gravel forest road: follow it through the larch wood into the Gontal, a quiet high valley in the Lungau, to the Pritzhütte at its far end. Come back the same way to the tourist office.',
      switches: 'Through the hotel village and the tunnel by the Pizzeria Stamperl; up the road through the second tunnel and past the Alpengasthof Bacher; on along the forest road into the Gontal to the Pritzhütte; back the same way.',
    },
    routeNumbers: 'From the Katschberg tourist office, walk through the hotel village and the tunnel by the Pizzeria Stamperl, keep on the road up through the second tunnel and past the Alpengasthof Bacher, then follow the forest road through the larch wood into the Gontal to the Pritzhütte, and come back the same way.',
    shapeNote: 'Out along the road and the forest road into the Gontal to the Pritzhütte, and back the same way, as the board draws it.',
    elevationText: 'Official: 7.5 km there and back, 218 m up and down, 2:30 h, Leicht, between 1,655 m and 1,777 m (Gontal) (Region Katschberg Lieser-Maltatal on Outdooractive). The line ORMA drew from the board’s own measures 7.6 km.',
    photo: {
      platform: 'commons',
      file: 'Gontal Kareck.jpg',
      ...img('katschberg-gontal-forest-road-kareck.jpg'),
      creator: 'fl.schmitt',
      ...CC0,
      date: '16 October 2023',
      distance: 2,
      credit: 'The forest road into the Gontal, with the Kareck above the valley',
      alt: 'A gravel forest road edged with larches in autumn colour, looking across to a valley of open pastures and dark spruce with a few huts, below a bare brown summit under a blue sky',
    },
    shade: 59,
    heat: 'low',
    hazards: [
      'The first 1.5 km is on the Katschberghöhe road, with two short road tunnels where cars also drive: keep your dog on a short lead there',
      'Horse-drawn carriages, and horse sleighs in winter, use the forest road to the Pritzhütte: keep your dog close and step aside for them',
      'The board warns of free-roaming grazing animals in the Gontal: keep your dog on a short lead and give the cattle room',
      'In winter the Katschberg sled run ends at the road about 550 m from the start: watch for sledges there; after fresh snow ask at the tourist office whether the winter path is cleared',
    ],
    terrainType: 'Forest road and resort lanes',
    shadeDesc: 'Mostly shaded: the forest road runs through larch and spruce wood for much of the way; the pass, the road past the Alpengasthof Bacher and the meadows at the Pritzhütte are open.',
    terrainDesc: 'An easy walk from the Katschberg pass into the Gontal, a quiet high valley on the Salzburg side: past the hotels and under the ski slopes to the Alpengasthof Bacher, then on a wide, gently climbing gravel forest road through the larch wood, with views to the Kareck, to the Pritzhütte at the end of the valley, and back the same way. It is walked in summer and as a winter walking route in the snow.',
    waterDesc: 'The Pritzhütte at the end of the valley is open in summer from early June to early November; the Alpengasthof Bacher and the inns at the pass are on the way. No fountain that ORMA can confirm: bring water and a bowl.',
    dogNotes: 'The walk starts in Rennweg am Katschberg (Carinthia) and runs into the Gontal through St. Michael im Lungau and Muhr (Salzburg). None of the three communes has a lead order of its own (none in RIS, on oesterreich.gv.at or among the communes’ published ordinances), so ORMA’s Carinthia standard applies for the whole walk, which is also the stricter rule for the Salzburg part. ' + BORDER_LAW,
    tips: 'Start at the Katschberg tourist office on the pass (car park P1): about 7.5 km there and back with 218 m of climb, about 2 h 30. Good all year: in winter the road into the Gontal is a winter walking route. The Pritzhütte is open in summer from early June to early November; a horse-carriage ride back can be booked.',
    desc: 'An easy there-and-back walk from the Katschberg pass along the forest road into the quiet Gontal valley to the Pritzhütte, good all year. 7.5 km, about 2 h 30.',
    sources: [
      'Marktgemeinde Rennweg am Katschberg: no lead or muzzle order among its ordinances in RIS Gemeinderecht (dogs appear only in the dog tax and the market order) and none on its oesterreich.gv.at page (Carinthia list), read 5 December 2026',
      'Marktgemeinde St. Michael im Lungau: no lead or muzzle order (§ 17 Salzburger Landessicherheitsgesetz) among the ordinances on its official notice board (sankt-michael.at, Amtstafel), no page on oesterreich.gv.at and nothing in RIS, read 5 December 2026',
      'Nationalparkgemeinde Muhr: no lead or muzzle order among its published ordinances (muhr.eu, Verordnungen: sewer fee, infrastructure levy and overnight levy; Amtstafel: a road order and a fire-protection repeal), no page on oesterreich.gv.at and nothing in RIS, read 5 December 2026',
      'Land Salzburg protected sites (SAGIS, INSPIRE map service Schutzgebiete_Inspire_Land_Salzburg, all layers, read 5 December 2026): only the UNESCO Biosphärenpark Lungau, whose Verordnung has no dog rule; no Naturschutzgebiet Gontal in SAGIS or RIS; Land Kärnten protected sites (INSPIRE, gis.ktn.gv.at, read 5 December 2026): none on the line',
      'Region Katschberg Lieser-Maltatal, Winterwanderweg zur Pritzhütte (Outdooractive 54827324, read 5 December 2026): the same road is the board’s winter walking route to the Pritzhütte, open, and fit for strollers depending on the snow',
      'Region Katschberg Lieser-Maltatal, 97 Wanderung Katschberg - Pritzhütte/Ponyalm - Gontal (Outdooractive 1561444, read 5 December 2026): free-roaming grazing animals; the Pritzhütte is open in summer from early June to early November; the way back is the same, or by horse carriage',
      ...BORDER_SOURCES,
    ],
    links: [
      { label: 'Region Katschberg Lieser-Maltatal on Outdooractive, Winterwanderweg zur Pritzhütte (the same road in winter)', url: 'https://www.outdooractive.com/de/r/54827324' },
    ],
    line: { km: 7.5, ascent: 218, time: '2:30', thereAndBack: false },
    itName: 'Dal Katschberg nel Gontal fino alla Pritzhütte',
    it: {
      gloss: 'dal passo del Katschberg sotto le piste da sci attraverso due brevi gallerie stradali e oltre l’Alpengasthof Bacher, poi lungo la strada forestale nel lariceto fino al Gontal, una tranquilla valle alta del Lungau, fino alla Pritzhütte, e ritorno per la stessa strada',
      desc: 'Una facile passeggiata di andata e ritorno dal passo del Katschberg lungo la strada forestale nella tranquilla valle del Gontal fino alla Pritzhütte, adatta tutto l’anno. 7,5 km, circa 2 h 30.',
      tips: 'Parti dall’ufficio turistico del Katschberg sul passo (parcheggio P1): circa 7,5 km andata e ritorno con 218 m di dislivello, circa 2 h 30. Adatta tutto l’anno: in inverno la strada nel Gontal è un percorso per passeggiate invernali. La Pritzhütte è aperta in estate da inizio giugno a inizio novembre; si può prenotare il ritorno in carrozza a cavalli.',
      terrainType: 'Strada forestale e stradine del villaggio turistico',
      shadeDesc: 'Per lo più all’ombra: la strada forestale attraversa a lungo boschi di larici e abeti; il passo, la strada oltre l’Alpengasthof Bacher e i prati alla Pritzhütte sono aperti.',
      terrainDesc: 'Una facile passeggiata dal passo del Katschberg nel Gontal, una tranquilla valle alta sul versante salisburghese: oltre gli alberghi e sotto le piste da sci fino all’Alpengasthof Bacher, poi su un’ampia strada forestale sterrata in dolce salita nel lariceto, con vista sul Kareck, fino alla Pritzhütte in fondo alla valle, e ritorno per la stessa strada. Si percorre in estate e, con la neve, come percorso per passeggiate invernali.',
      waterDesc: 'La Pritzhütte in fondo alla valle è aperta in estate da inizio giugno a inizio novembre; lungo il percorso ci sono l’Alpengasthof Bacher e le locande del passo. Nessuna fontana che ORMA possa confermare: porta acqua e una ciotola.',
      dogNotes: 'Il percorso parte da Rennweg am Katschberg (Carinzia) e prosegue nel Gontal attraverso St. Michael im Lungau e Muhr (Salisburghese). Nessuno dei tre comuni ha un’ordinanza propria sul guinzaglio (né in RIS, né su oesterreich.gv.at, né tra le ordinanze pubblicate dai comuni), quindi vale lo standard ORMA per la Carinzia per tutto il percorso, che è anche la regola più severa per il tratto nel Salisburghese. ' + BORDER_LAW_IT,
      startLabel: 'Ufficio turistico (Tourismusbüro), Katschberghöhe, Rennweg am Katschberg',
      alt: 'Una strada forestale sterrata fiancheggiata da larici con i colori dell’autunno, con vista su una valle di pascoli aperti e abeti scuri con qualche baita, sotto una cima brulla e marrone e un cielo azzurro',
      credit: 'La strada forestale nel Gontal, con il Kareck sopra la valle',
      start: 'Parti dall’ufficio turistico del Katschberg sulla Katschberghöhe, il passo tra la Carinzia e il Salisburghese, dove l’ente turistico fa partire il percorso; parcheggia nel parcheggio P1 o in quello sotto la Speckalm, come consiglia l’ente turistico.',
      sequence: 'Attraversa il villaggio degli alberghi lungo la strada della Katschberghöhe e passa per la breve galleria accanto alla Pizzeria Stamperl. Resta sulla strada in salita, attraverso una seconda galleria, e oltre l’Alpengasthof Bacher. Dopo la locanda la strada diventa una strada forestale sterrata: seguila nel lariceto fino al Gontal, una tranquilla valle alta del Lungau, fino alla Pritzhütte in fondo alla valle. Torna per la stessa strada fino all’ufficio turistico.',
      switches: 'Attraverso il villaggio degli alberghi e la galleria accanto alla Pizzeria Stamperl; su per la strada attraverso la seconda galleria e oltre l’Alpengasthof Bacher; avanti lungo la strada forestale nel Gontal fino alla Pritzhütte; ritorno per la stessa strada.',
      hazards: [
        'Il primo chilometro e mezzo è sulla strada della Katschberghöhe, con due brevi gallerie stradali dove passano anche le auto: tieni il cane al guinzaglio corto',
        'Carrozze a cavalli, e in inverno slitte trainate da cavalli, percorrono la strada forestale fino alla Pritzhütte: tieni il cane vicino e fatti da parte',
        'L’ente turistico avverte che nel Gontal pascolano animali liberi: tieni il cane al guinzaglio corto e lascia spazio al bestiame',
        'In inverno la pista da slittino del Katschberg finisce sulla strada a circa 550 m dalla partenza: attenzione agli slittini; dopo una nevicata chiedi all’ufficio turistico se il sentiero invernale è sgomberato',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Katschberg batch 2 (Region Katschberg Lieser-Maltatal on Outdooractive)',
  at: '2026-12-05T01:00:00.000Z',
  source: {
    portal: 'Region Katschberg Lieser-Maltatal on Outdooractive',
    publisher: 'Region Katschberg Lieser-Maltatal (on Outdooractive)',
    operator: 'Region Katschberg Lieser-Maltatal',
    authority: 'Region Katschberg Lieser-Maltatal',
    tag: 'tourist board',
    name: 'Region Katschberg Lieser-Maltatal',
    header: () => 'Region Katschberg Lieser-Maltatal on Outdooractive, screen of 4 December 2026 re-checked 5 December 2026; Austrian dog standard of 27 October 2026 and its Salzburg section of 5 December 2026',
    pageLabel: w => `Region Katschberg Lieser-Maltatal on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
    guideLabel: w => `Region Katschberg Lieser-Maltatal, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `Region Katschberg Lieser-Maltatal on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with the first walks that cross into Land Salzburg: the Herzerlweg on the Katschberg and the forest road into the Gontal.',
  walks,
};

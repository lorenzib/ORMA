// Katschberg batch 2 (Region Katschberg Lieser-Maltatal on Outdooractive): the first walk that crosses into Land
// Salzburg. The Herzerlweg climbs from the Katschberg tourist office (Rennweg am Katschberg, Carinthia) past the
// Marienkapelle to the Gamskogelhütte and comes back down the summer sled road through St. Michael im Lungau
// (Salzburg). Owner, 4 December 2026: "Add Salzburg".
// Screen of queue row 55 on 4 December 2026 (shared notes, screen-katschberg.md), re-checked for the Salzburg part on
// 5 December 2026: SAGIS and Land Kärnten protected sites every 200 m, communes every 350 m, OSM roads and grade.
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026) applies to
// the Carinthian part; its Salzburg section was approved by the owner on 5 December 2026 ("Approve all four"): a lead
// for the whole walk and a muzzle carried, and a walk across the border takes the stricter rule and names both Länder.
// Rescreen of 5 December 2026 under the approved Salzburg rules: the forest road from the pass into the Gontal to the
// Pritzhütte (OA 1561444, with its winter page 54827324) was built, then held, owner 5 Dec 2026: ~40% resort lanes +
// road tunnels, too much town under the nature rule. The Adventweg (54823223) is held as a duplicate of that road; the
// Bonner Hütte round (6170253) is not drawable and has variant wording.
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
  countNote: 'with the first walk that crosses into Land Salzburg: the Herzerlweg on the Katschberg.',
  walks,
};

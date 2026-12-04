// Tyrol batch: Lienz Dolomites 1. The first ORMA walks round Lienz, East Tyrol: once round the
// Tristacher See below the Lienz Dolomites, from the Tourismusverband Osttirol (osttirol.com, its own
// tour page with figures and GPX), and the Ederplan round from the Stronach car park above Iselsberg,
// from the Hohe Tauern – die Nationalpark-Region in Kärnten Tourismus GmbH on Outdooractive, a summit
// walk that looks straight across the Drau valley at the Lienz Dolomites.
// Lienz Dolomites screen of 4 December 2026 (Outdooractive: 622 East Tyrol walking pages, 43 official
// in the Lienz area; osttirol.com: its Lienz-area tour pages). Both passed roads, T-grade and the photo
// check. The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved
// 27 October 2026) applies: the commune's own rule first, then the Tyrol or Carinthia default.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PHOTOS = require('os').homedir() + '/orma-wt/lienz-dolomites-1-photos/';

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026); OSM shows no protected area on either line (4 December 2026)',
];

const OSTTIROL = {
  portal: 'the Tourismusverband Osttirol on osttirol.com',
  publisher: 'Tourismusverband Osttirol (osttirol.com)',
  operator: 'Osttirol tourist board',
  authority: 'Tourismusverband Osttirol',
  name: 'Osttirol',
  pageLabel: w => `Tourismusverband Osttirol on osttirol.com, “${w.pageName}” (its tour page, with figures and GPX)`,
  guideLabel: w => `Osttirol tourist board, ${w.pageName} (osttirol.com tour)`,
  linkLabel: w => `Osttirol on osttirol.com, ${w.pageName}`,
};
const HOHE_TAUERN_KTN = {
  portal: 'the Hohe Tauern – die Nationalpark-Region in Kärnten Tourismus GmbH on Outdooractive',
  publisher: 'Hohe Tauern – die Nationalpark-Region in Kärnten Tourismus GmbH (on Outdooractive)',
  operator: 'Nationalpark Region Hohe Tauern Kärnten',
  authority: 'Hohe Tauern – die Nationalpark-Region in Kärnten Tourismus GmbH',
  name: 'Nationalpark Region Hohe Tauern Kärnten',
  pageLabel: w => `Hohe Tauern – die Nationalpark-Region in Kärnten Tourismus GmbH on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Nationalpark Region Hohe Tauern Kärnten, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Nationalpark Region Hohe Tauern Kärnten on Outdooractive, ${w.pageName}`,
};

const TRISTACH_RULE = 'Gemeinde Tristach, Verordnung über Pflichten der Hundehalter, Gemeinderat 15 May 2020 (tristach.at, read 4 December 2026), § 1: outside the village, dogs on a lead on all public roads, walking paths, hiking paths and forest roads, except the stretches marked yellow on the attached map';
const TRISTACHER_SEE_RULE = 'Tristacher See bathing-water profile (Badegewässerprofil AT3330003000260010, AGES / Land Tirol, read 4 December 2026), 2.8: a general ban on pets at the bathing beach and in the bathing water, and a lead for dogs round the Tristacher See';
const AMLACH_RULE = 'Amlach: no commune lead or muzzle order listed on oesterreich.gv.at or published on the commune’s site (checked 4 December 2026)';

const CARINTHIA_SOURCES = [
  'Carinthia’s dog rules (ORMA’s Austrian standard, approved 27 October 2026): K-HHWS-VO § 1 (LGBl. 62/2025), a lead at all times in hunting grounds outside villages; K-LSiG § 8, a lead or a muzzle in busy public places; K-JG § 49, a hunting warden may kill a dog that chases game',
  'Winklern (Carinthia): the commune page on oesterreich.gv.at gives no lead or muzzle order (checked 4 December 2026), so ORMA’s Carinthia default applies',
  'Land Kärnten protected sites (INSPIRE, gis.ktn.gv.at identify, read 4 December 2026): no national park, Natura 2000 site, nature reserve or landscape protection area at 27 points along the line',
];

const walks = [
  {
    id: 'osttirol-tristachersee-runde',
    name: 'Round the Tristacher See',
    slug: 'tristachersee-runde',
    gloss: 'from the Parkhotel at the west end of the Tristacher See along the wooded south shore to the east end, and back along the north shore past the Seewiese',
    page: 'https://www.osttirol.com/aktiv-outdoor/wandern/detail/tristachersee-runde',
    pageName: 'Tristachersee Runde',
    quote: 'Leicht · Gehzeit 0:30 h · Distanz 1,5 km · Aufstieg 10 hm · “Ein etwa 30-minütiger Spaziergang rund um den Tristachersee, den einzigen Naturbadesee Osttirols.”',
    loop: true,
    area: 'Tristach – Tristacher See (Lienz Dolomites)',
    km1: 1.5,
    distance: 1.5,
    elevation: 10,
    hours: '0.5',
    comment: 'Communes: Tristach (lead on every path and forest road outside the village, commune ordinance of 15 May 2020) and Amlach at the west end (no order published). The Tristacher See bathing-water profile bans pets from the bathing beach and the water and asks for a lead round the lake: land beside the path, not a walk ban. No protected area on the line (OSM; RIS has no Tyrolean protected-area dog rule). Roads: 290 m of hotel and car-park service road at the west end (20%, under half); the rest lakeshore path, T1. Built on the board’s own GPX: once round the lake, 1.46 km drawn against 1.5 km published. The October screen held it for want of a photo; a Commons photo 13 m from the line now passes.',
    startLabel: 'Parkhotel Tristachersee, Tristach',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parkhotel Tristachersee at the west end of the lake, by the Parkhotel bus stop (bus line 2 from Lienz) and the hotel car park, where the Tourismusverband Osttirol starts the walk.',
      sequence: 'Walk east along the south shore of the Tristacher See on the path through the forest, past the benches by the water, to the east end of the lake. Turn round the end of the lake and come back west along the north shore, past the Seewiese bathing meadow and the lake buffet, to the Parkhotel.',
      switches: 'East along the wooded south shore; round the east end of the lake; west along the north shore past the Seewiese and the buffet; back to the Parkhotel.',
    },
    routeNumbers: 'From the Parkhotel Tristachersee at the west end of the lake, walk east along the wooded south shore to the east end, go round the end of the lake, and come back west along the north shore past the Seewiese and the lake buffet to the Parkhotel.',
    shapeNote: 'Once round the lake, as the board draws it.',
    elevationText: 'Official: 1.5 km, 10 m of climb (Tourismusverband Osttirol). EU-DEM puts the line between 830 m and 845 m. The line ORMA drew from the board’s own GPX measures 1.46 km.',
    photo: {
      platform: 'commons',
      file: '2019 Osttirol 1201 Tristacher See.jpg',
      local: 'lienz-tristacher-see.jpg',
      src: PHOTOS + 'lienz-tristacher-see.jpg',
      creator: 'Steffen 962',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '23 July 2019',
      distance: 13,
      credit: 'The Tristacher See from the path at its west end',
      alt: 'A calm green lake between steep slopes of dark spruce forest, with a grey mountain ridge at the far end under a clear blue sky',
    },
    shade: 80,
    heat: 'moderate',
    hazards: [
      'Dogs are not allowed on the bathing beach or in the bathing water of the Tristacher See: keep your dog on the path and on a lead round the lake',
      'At the west end the walk uses the service road by the hotel and the car park: keep your dog on a short lead there',
    ],
    terrainType: 'Lakeshore path and a short service road',
    shadeDesc: 'Mostly shaded: the south shore runs through spruce forest; the north shore by the Seewiese and the hotel is open.',
    terrainDesc: 'A short, almost flat stroll once round the Tristacher See, East Tyrol’s only natural bathing lake, in the forest at the foot of the Lienz Dolomites above Lienz. The path keeps close to the water, with benches along the way.',
    waterDesc: 'The lake buffet on the north shore and the Parkhotel serve food and drink when they are open. Dogs may not drink or swim at the bathing beach; bring water and a bowl.',
    dogNotes: 'Tristach, which the lake belongs to, orders a lead on every path and forest road outside the village (commune ordinance of 15 May 2020), and the lake’s bathing-water profile asks for a lead round the lake and bans pets from the bathing beach, so keep your dog on a lead for the whole walk and carry a muzzle: ' + TYROL_DEFAULT,
    tips: 'Start at the Parkhotel Tristachersee, reached by bus line 2 from Lienz: about 1.5 km on the flat, about 30 min. The board suggests a side trip to the Alter See, the small biotope pond west of the lake that feeds it.',
    desc: 'A short, flat stroll once round the Tristacher See, the bathing lake in the forest below the Lienz Dolomites. 1.5 km, about 30 min.',
    sources: [TRISTACH_RULE, TRISTACHER_SEE_RULE, AMLACH_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 1.5, ascent: 10, time: '0:30', gpx: 'https://tirol.mapservices.eu/nefos_app/api/gpx/osttirol/de/generate/122237924', thereAndBack: false },
    source: OSTTIROL,
    itName: 'Giro del Tristacher See',
    it: {
      gloss: 'dal Parkhotel all’estremità ovest del Tristacher See lungo la riva sud nel bosco fino all’estremità est, e ritorno lungo la riva nord passando per la Seewiese',
      desc: 'Una breve passeggiata pianeggiante intorno al Tristacher See, il lago balneabile nel bosco sotto le Dolomiti di Lienz. 1,5 km, circa 30 min.',
      tips: 'Parti dal Parkhotel Tristachersee, raggiungibile con la linea 2 dell’autobus da Lienz: circa 1,5 km in piano, circa 30 min. L’ente turistico suggerisce una deviazione all’Alter See, il piccolo stagno biotopo a ovest del lago che lo alimenta.',
      terrainType: 'Sentiero lungo il lago e un breve tratto di strada di servizio',
      shadeDesc: 'Quasi tutto all’ombra: la riva sud attraversa un bosco di abeti; la riva nord vicino alla Seewiese e all’albergo è aperta.',
      terrainDesc: 'Una breve passeggiata quasi in piano intorno al Tristacher See, l’unico lago balneabile naturale del Tirolo Orientale, nel bosco ai piedi delle Dolomiti di Lienz sopra Lienz. Il sentiero corre vicino all’acqua, con panchine lungo la strada.',
      waterDesc: 'Il chiosco sulla riva nord e il Parkhotel servono cibo e bevande quando sono aperti. I cani non possono bere né nuotare alla spiaggia balneare; porta acqua e una ciotola.',
      dogNotes: 'Tristach, a cui appartiene il lago, impone il guinzaglio su tutti i sentieri e le strade forestali fuori dal paese (ordinanza comunale del 15 maggio 2020), e il profilo delle acque di balneazione del lago chiede il guinzaglio intorno al lago e vieta gli animali sulla spiaggia, quindi tieni il cane al guinzaglio per tutto il percorso e porta la museruola: ' + TYROL_DEFAULT_IT,
      startLabel: 'Parkhotel sul Tristacher See, Tristach',
      alt: 'Un lago verde e calmo tra ripidi pendii di bosco scuro di abeti, con una cresta di montagna grigia sul fondo sotto un cielo azzurro limpido',
      credit: 'Il Tristacher See dal sentiero alla sua estremità ovest',
      start: 'Parti dal Parkhotel Tristachersee all’estremità ovest del lago, vicino alla fermata dell’autobus Parkhotel (linea 2 da Lienz) e al parcheggio dell’albergo, dove il Tourismusverband Osttirol fa partire il percorso.',
      sequence: 'Cammina verso est lungo la riva sud del Tristacher See sul sentiero nel bosco, passando per le panchine sull’acqua, fino all’estremità est del lago. Gira intorno alla fine del lago e torna verso ovest lungo la riva nord, passando per il prato balneare della Seewiese e il chiosco del lago, fino al Parkhotel.',
      switches: 'Verso est lungo la riva sud nel bosco; intorno all’estremità est del lago; verso ovest lungo la riva nord passando per la Seewiese e il chiosco; ritorno al Parkhotel.',
      hazards: [
        'I cani non sono ammessi sulla spiaggia né nell’acqua di balneazione del Tristacher See: tieni il cane sul sentiero e al guinzaglio intorno al lago',
        'All’estremità ovest il percorso usa la strada di servizio vicino all’albergo e al parcheggio: tieni il cane al guinzaglio corto',
      ],
    },
  },
  {
    id: 'lienz-ederplan-runde-stronach',
    oaId: '32201865',
    name: 'Ederplan round from Stronach',
    slug: 'ederplan-runde-vom-parkplatz-stronach',
    shape: 'lollipop',
    gloss: 'from the forest car park above Stronach up through the forest to the Anna-Schutzhaus and the Ederplan summit, once round the top, and back down the same way',
    pageName: 'Ederplan Runde vom Parkplatz Stronach',
    quote: 'Mittel · Strecke 7,1 km · Dauer 2:55 h · Aufstieg 617 hm · Abstieg 617 hm · “Der Ederplan ist ein wunderschöner Aussichtsberg mit Blick ins Mölltal, Lienz und die Dolomiten.”',
    loop: true,
    area: 'Iselsberg-Stronach – Anna-Schutzhaus – Ederplan (above Lienz)',
    km1: 7.1,
    distance: 7.1,
    elevation: 617,
    hours: '2.92',
    comment: 'Communes: Iselsberg-Stronach (start; no commune page on oesterreich.gv.at), Dölsach (its 2010 lead order was repealed in December 2024) and Nikolsdorf (its commune page says it has no lead order) in Tyrol; part of the round near the summit runs in Winklern, Carinthia (no commune order; Carinthia default, lead throughout). No protected area on the line (OSM; Land Kärnten INSPIRE identify at 27 points; RIS has no Tyrolean protected-area dog rule). Roads: none; 820 m of forest track and 6.37 km of path, no sac_scale on OSM (T1); the board grades it Mittel. Cattle graze round the Anna-Schutzhaus in summer (gates on the way up). The start is a forest car park at the end of a toll gravel road from Stronach (€6 at an unmanned barrier); no lift. Built on the board’s own line: up to the hut and the summit, once round the top on the Rundweg Annahütte and the Kleine Ederplanrunde, and back down the same way, 7.2 km drawn against 7.1 km published.',
    startLabel: 'Forest car park above Stronach, Iselsberg-Stronach',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the forest car park above Stronach, at the end of the toll gravel road that leaves the Iselsberg road (B107) at the bend towards Stronach (€6 in cash at the unmanned barrier). The signed path to the Ederplan starts across from the car park, where the Nationalpark Region Hohe Tauern Kärnten starts the walk.',
      sequence: 'Climb fairly steeply in hairpins through the forest, through a few pasture gates, to a clearing. After about 1 h 30 the path leaves the forest and passes a small stone hut; a few more hairpins bring you to the Anna-Schutzhaus. From the hut follow the path to the summit cross of the Ederplan, about 20 min. Carry on along the waymarked Rundweg Annahütte to the junction with the Rundwanderweg klein, turn right and go down through the forest, about 15 min, back to the Anna-Schutzhaus. From the hut go back down the same way to the car park.',
      switches: 'The signed path across from the car park; up in hairpins through the forest and the pasture gates; past the stone hut to the Anna-Schutzhaus; up to the Ederplan summit cross; on along the Rundweg Annahütte; right at the Rundwanderweg klein junction, down through the forest to the hut; back down the same way.',
    },
    routeNumbers: 'From the forest car park above Stronach, take the signed path to the Ederplan up through the forest to the Anna-Schutzhaus and the summit cross, follow the Rundweg Annahütte on to the junction with the Rundwanderweg klein, turn right down through the forest back to the Anna-Schutzhaus, and go back down the same way to the car park.',
    shapeNote: 'Up to the Anna-Schutzhaus, once round the top over the Ederplan summit, and back down the same way, as the board draws it.',
    elevationText: 'Official: 7.1 km, 617 m of climb (Nationalpark Region Hohe Tauern Kärnten), between 1,461 m and 2,070 m. EU-DEM puts the line between 1,466 m and 2,055 m with 594 m of climb. The line ORMA drew from the board’s own measures 7.2 km.',
    photo: {
      platform: 'commons',
      file: 'Lienzer Dolomiten from Anna-Schutzhaus.jpg',
      local: 'lienz-ederplan-anna-schutzhaus.jpg',
      src: PHOTOS + 'lienz-ederplan-anna-schutzhaus.jpg',
      creator: 'Herzi Pinki',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '8 August 2014',
      distance: 4,
      credit: 'The Lienz Dolomites from the Anna-Schutzhaus',
      alt: 'Jagged grey limestone peaks rising above forested slopes and a green valley, seen past a wooden fence and the shingle roof of a hut, under a blue morning sky',
    },
    shade: 74,
    heat: 'low',
    hazards: [
      'Cattle graze round the Anna-Schutzhaus in summer and the path goes through pasture gates: keep your dog on a short lead, close the gates, and give the herd room',
      'The path climbs fairly steeply in hairpins through the forest: take it slowly with an older dog, and carry water for the climb',
      'Part of the round near the summit runs in Carinthia, where a lead is required at all times outside villages',
    ],
    terrainType: 'Forest path, forest track and alpine meadow',
    shadeDesc: 'Mostly shaded: about two thirds of the walk run through the forest; the top round the Anna-Schutzhaus and the summit is open meadow.',
    terrainDesc: 'A summit walk on the Ederplan, the viewpoint on the Tyrol–Carinthia border above Iselsberg, from a forest car park above Stronach up through the forest to the Anna-Schutzhaus. From the top the Lienz Dolomites stand straight across the Drau valley, with Lienz, the Mölltal and the Schober group around.',
    waterDesc: 'The Anna-Schutzhaus below the summit serves food and drink when it is open in summer. No stream on the way up: bring water and a bowl.',
    dogNotes: 'Part of the round near the summit runs in Carinthia, where the law requires a lead at all times in hunting grounds outside villages (K-HHWS-VO § 1), so keep your dog on a lead for the whole walk and carry a muzzle. Iselsberg-Stronach, Dölsach and Nikolsdorf on the Tyrolean side have no lead order of their own: ' + TYROL_DEFAULT,
    tips: 'Start at the forest car park above Stronach (toll gravel road, €6 in cash): about 7.1 km with 617 m of climb, about 2 h 55. The board recommends it on hot summer days, since two thirds of the path is in the forest; walking poles help on the steep hairpins.',
    desc: 'A summit walk from the forest car park above Stronach up to the Anna-Schutzhaus and the Ederplan, once round the top and back the same way, with the Lienz Dolomites across the valley. 7.1 km, about 2 h 55.',
    sources: [
      'Iselsberg-Stronach: no commune page with a lead or muzzle order on oesterreich.gv.at (checked 4 December 2026)',
      'Dölsach: its 2010 lead order was repealed in December 2024; only dog-waste rules remain (doelsach.at, ORMA Austrian standard note)',
      'Nikolsdorf: the commune page on oesterreich.gv.at says it has no lead or muzzle order (checked 4 December 2026)',
      ...CARINTHIA_SOURCES,
      ...TYROL_SOURCES,
    ],
    links: [],
    line: { km: 7.1, ascent: 617, time: '2:55', thereAndBack: false },
    season: { months: [6, 7, 8, 9], source: { label: 'Nationalpark Region Hohe Tauern Kärnten on Outdooractive, Ederplan Runde vom Parkplatz Stronach (recommended season)', url: 'https://www.outdooractive.com/de/r/32201865', accessedAt: '2026-12-04' } },
    source: HOHE_TAUERN_KTN,
    itName: 'Giro dell’Ederplan da Stronach',
    it: {
      gloss: 'dal parcheggio nel bosco sopra Stronach su per il bosco fino all’Anna-Schutzhaus e alla cima dell’Ederplan, un giro in cima, e ritorno per la stessa via',
      desc: 'Un’escursione in vetta dal parcheggio nel bosco sopra Stronach fino all’Anna-Schutzhaus e all’Ederplan, un giro in cima e ritorno per la stessa via, con le Dolomiti di Lienz dall’altra parte della valle. 7,1 km, circa 2 h 55.',
      tips: 'Parti dal parcheggio nel bosco sopra Stronach (strada sterrata a pedaggio, 6 € in contanti): circa 7,1 km con 617 m di dislivello, circa 2 h 55. L’ente turistico la consiglia nelle giornate calde d’estate, perché due terzi del sentiero sono nel bosco; i bastoncini aiutano sui tornanti ripidi.',
      terrainType: 'Sentiero nel bosco, strada forestale e prato alpino',
      shadeDesc: 'Quasi tutto all’ombra: circa due terzi del percorso attraversano il bosco; la parte alta intorno all’Anna-Schutzhaus e alla cima è prato aperto.',
      terrainDesc: 'Un’escursione in vetta sull’Ederplan, il belvedere sul confine tra Tirolo e Carinzia sopra Iselsberg, da un parcheggio nel bosco sopra Stronach su per il bosco fino all’Anna-Schutzhaus. Dalla cima le Dolomiti di Lienz si alzano proprio di fronte, oltre la valle della Drava, con Lienz, la Mölltal e il gruppo dello Schober intorno.',
      waterDesc: 'L’Anna-Schutzhaus sotto la cima serve cibo e bevande quando è aperto d’estate. Nessun torrente in salita: porta acqua e una ciotola.',
      dogNotes: 'Una parte del giro vicino alla cima è in Carinzia, dove la legge chiede il guinzaglio in ogni momento nelle riserve di caccia fuori dai paesi (K-HHWS-VO § 1), quindi tieni il cane al guinzaglio per tutto il percorso e porta la museruola. Iselsberg-Stronach, Dölsach e Nikolsdorf sul lato tirolese non hanno un’ordinanza propria sul guinzaglio: ' + TYROL_DEFAULT_IT,
      startLabel: 'Parcheggio nel bosco sopra Stronach, Iselsberg-Stronach',
      alt: 'Cime frastagliate di calcare grigio sopra pendii boscosi e una valle verde, viste oltre una staccionata di legno e il tetto in scandole di una baita, sotto un cielo azzurro del mattino',
      credit: 'Le Dolomiti di Lienz dall’Anna-Schutzhaus',
      start: 'Parti dal parcheggio nel bosco sopra Stronach, in fondo alla strada sterrata a pedaggio che lascia la strada dell’Iselsberg (B107) alla curva verso Stronach (6 € in contanti alla sbarra automatica). Il sentiero segnalato per l’Ederplan parte di fronte al parcheggio, dove la Nationalpark Region Hohe Tauern Kärnten fa partire l’escursione.',
      sequence: 'Sali piuttosto ripido a tornanti nel bosco, attraverso alcuni cancelli dei pascoli, fino a una radura. Dopo circa 1 h 30 il sentiero esce dal bosco e passa davanti a una piccola baita di pietra; ancora qualche tornante e arrivi all’Anna-Schutzhaus. Dal rifugio segui il sentiero fino alla croce di vetta dell’Ederplan, circa 20 min. Prosegui sul segnavia Rundweg Annahütte fino al bivio con il Rundwanderweg klein, gira a destra e scendi nel bosco, circa 15 min, di nuovo all’Anna-Schutzhaus. Dal rifugio torna giù per la stessa via fino al parcheggio.',
      switches: 'Il sentiero segnalato di fronte al parcheggio; su a tornanti nel bosco e attraverso i cancelli dei pascoli; oltre la baita di pietra fino all’Anna-Schutzhaus; su fino alla croce di vetta dell’Ederplan; avanti sul Rundweg Annahütte; a destra al bivio del Rundwanderweg klein, giù nel bosco fino al rifugio; ritorno per la stessa via.',
      hazards: [
        'D’estate le mucche pascolano intorno all’Anna-Schutzhaus e il sentiero passa per i cancelli dei pascoli: tieni il cane al guinzaglio corto, chiudi i cancelli e lascia spazio alla mandria',
        'Il sentiero sale piuttosto ripido a tornanti nel bosco: vai piano con un cane anziano, e porta acqua per la salita',
        'Una parte del giro vicino alla cima è in Carinzia, dove il guinzaglio è obbligatorio in ogni momento fuori dai paesi',
      ],
    },
  },
];

for (const walk of walks) {
  if (walk.oaId) walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Tyrol batch (Lienz Dolomites) 1',
  at: '2026-12-04T18:00:00.000Z',
  source: {
    portal: 'East Tyrol and Carinthia tourism boards',
    publisher: 'East Tyrol and Carinthia tourism boards',
    operator: 'Tourismusverband',
    authority: 'Tourismusverband',
    tag: 'tourist board',
    name: 'Tourismusverband',
    header: () => 'Tyrol, Lienz Dolomites (Tourismusverband Osttirol on osttirol.com and Outdooractive; Nationalpark Region Hohe Tauern Kärnten on Outdooractive), screen of 4 December 2026; Austrian dog standard of 27 October 2026',
  },
  countNote: 'with the first walks round Lienz: once round the Tristacher See below the Lienz Dolomites, and the Ederplan round from Stronach, which looks across at them.',
  walks,
};

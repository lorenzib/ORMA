// Wilder Kaiser batch 2 (Tourismusverband Wilder Kaiser on Outdooractive, queue row 29): the rest of the
// pre-screen's "Worth reading" list (scouting/prescreen/tourismusverband-wilder-kaiser.md) after batch 1
// (lorenzib/ORMA#2067). Pages read, lines drawn, roads, grade, shade and commune dog rules checked on
// 11 December 2026 (shared notes, screen-wilder-kaiser/NOTES.md). Built: the Sonnseit round from Ellmau, the
// alm round to the Wegscheid-Hochalm, the Sunnseitweg from Söll, the Asten round from Going and the Hintersteiner
// See to Walleralm round. The four with an out-and-back stretch walk it because the board's own line does
// (walkedTwice and sideTrips rule): it is in the board's line and in its directions, not a drawing artefact.
// Held: Wochenbrunn with the Spatlahner gorge 52265045 (its line is wholly on the Sonnseit round), the Sunnseit
// winter round 35147519 (72% on the Sunnseitweg and Sonnbichl walks, and its line does not close), the
// Rübezahl-Alm winter path 801797158 (half of it on Ellmau village streets), and the four lift walks: Brentenjoch
// 41251455, Rauher Kopf 55664567, the Hohe Salve springs walk 29214271 and KaiserWelt to Hexenwasser 113138606.
// The "closed" flags on 52265045 and 12967154 came from the page text "in sich geschlossenes Natur-Kraftfeld"
// (the stone circle); neither page has a closed status. All five are built with the map picture (owner, 10 Dec 2026).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md) applies: the commune's own rule first,
// then the Tyrol default. Going (2021) and Söll (2025) have lead orders whose maps cannot be read online, so
// walks that enter them say "lead throughout" (as batch 1).
'use strict';

const BOARD_MONTHS = (months, name, oaId) => ({ months, source: { label: `Tourismusverband Wilder Kaiser, ${name} (Outdooractive, recommended season)`, url: `https://www.outdooractive.com/de/r/${oaId}`, accessedAt: '2026-12-11' } });

const HUNT = 'Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const HUNT_IT = 'Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. ' + HUNT;
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. ' + HUNT_IT;
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];

const ELLMAU_RULE = 'Gemeinde Ellmau: no commune lead order (the commune’s dog page and list of orders, read 10 December 2026, give only the dog-waste order and a fenced off-lead meadow), so the Tyrol default applies';
const ELLMAU_NOTE = 'Ellmau has no commune lead order, so the Tyrol default applies';
const ELLMAU_NOTE_IT = 'Ellmau non ha un obbligo comunale di guinzaglio, quindi vale la regola generale del Tirolo';
const SCHEFFAU_RULE = 'Gemeinde Scheffau am Wilden Kaiser: no commune lead order (oesterreich.gv.at “Leben in der Gemeinde Scheffau am Wilden Kaiser”: „keine Vorgaben“; the commune’s list of orders, read 10 December 2026, has none), so the Tyrol default applies';
const SCHEFFAU_NOTE = 'Scheffau has no commune lead order, so the Tyrol default applies';
const SCHEFFAU_NOTE_IT = 'Scheffau non ha un obbligo comunale di guinzaglio, quindi vale la regola generale del Tirolo';

const GOING_RULE = 'Gemeinde Going am Wilden Kaiser, Verordnung über Pflichten der Hundehalter (Gemeinderat 9 June 2021, going.gv.at): outside the village a lead of at most 2 m in the areas on its map, on all marked cycle paths, ski tracks and winter walking paths, and on and beside grazed pasture; the map cannot be read online, so ORMA says lead throughout';
const GOING_DOG = 'Going’s commune order (2021) asks for a lead of at most 2 m outside the village in the areas on its map, on winter walking paths and on and beside grazed pasture. Its map cannot be read online, so keep your dog on a short lead for the whole walk. In the village Tyrolean law requires a lead or a muzzle, and both on buses. ' + HUNT;
const GOING_DOG_IT = 'L’ordinanza del comune di Going (2021) chiede un guinzaglio di massimo 2 m fuori dal paese nelle zone della sua mappa, sui sentieri invernali e sui pascoli con il bestiame e accanto a essi. La mappa non si legge online, quindi tieni il cane al guinzaglio corto per tutto il giro. In paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. ' + HUNT_IT;
const SOELL_RULE = 'Gemeinde Söll, Verordnung über die Pflichten der Hundehalter (Gemeinderat 6 February 2025, soell.gv.at): lead on the roads inside the area marked on its maps, along the R14 Wilder Kaiser and R28 Kaiserrunde cycle routes and on the Sonnseitweg and Schattseitweg; the maps cannot be read online, so ORMA says lead throughout';
const SOELL_DOG = 'Söll’s commune order (2025) asks for a lead on the roads inside the area on its maps, along the cycle routes and on the Sonnseitweg and Schattseitweg. Its maps cannot be read online, so keep your dog on a lead for the whole walk. In the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law asks for a short lead. ' + HUNT;
const SOELL_DOG_IT = 'L’ordinanza del comune di Söll (2025) chiede il guinzaglio sulle strade dentro la zona delle sue mappe, lungo le piste ciclabili e sul Sonnseitweg e lo Schattseitweg. Le mappe non si leggono online, quindi tieni il cane al guinzaglio per tutto il giro. In paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame la legge tirolese chiede il guinzaglio corto. ' + HUNT_IT;

const WK = {
  portal: 'Tourismusverband Wilder Kaiser on Outdooractive',
  publisher: 'Tourismusverband Wilder Kaiser (on Outdooractive)',
  operator: 'Tourismusverband Wilder Kaiser',
  authority: 'Tourismusverband Wilder Kaiser',
  name: 'Wilder Kaiser',
  pageLabel: w => `Tourismusverband Wilder Kaiser on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Wilder Kaiser, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Wilder Kaiser on Outdooractive, ${w.pageName}`,
};

// Batch 2 additions: two walks cross a commune line.
const REITH_RULE = 'Gemeinde Reith bei Kitzbühel: no commune lead order (oesterreich.gv.at “Leben in der Gemeinde Reith bei Kitzbühel”, Maulkorb- bzw. Leinenzwang: „Diesbezüglich gibt es in dieser Gemeinde keine Vorgaben“, read 11 December 2026), so the Tyrol default applies on the stretch round the Astberg';
const ELLMAU_GOING_DOG = 'The upper part of this walk, round the Riedlhütte, is in Going, whose commune order (2021) asks for a lead of at most 2 m outside the village in the areas on its map, on winter walking paths and on and beside grazed pasture. Its map cannot be read online, so keep your dog on a short lead for the whole walk; Ellmau has no commune lead order of its own. In the village Tyrolean law requires a lead or a muzzle, and both on buses. ' + HUNT;
const ELLMAU_GOING_DOG_IT = 'La parte alta di questo giro, attorno alla Riedlhütte, è nel comune di Going, la cui ordinanza (2021) chiede un guinzaglio di massimo 2 m fuori dal paese nelle zone della sua mappa, sui sentieri invernali e sui pascoli con il bestiame e accanto a essi. La mappa non si legge online, quindi tieni il cane al guinzaglio corto per tutto il giro; Ellmau non ha un obbligo comunale di guinzaglio. In paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. ' + HUNT_IT;
const GOING_REITH_DOG = GOING_DOG + ' The loop round the Astberg crosses into Reith bei Kitzbühel, which has no commune lead order.';
const GOING_REITH_DOG_IT = GOING_DOG_IT + ' L’anello attorno all’Astberg passa nel comune di Reith bei Kitzbühel, che non ha un obbligo comunale di guinzaglio.';

const walks = [
  {
    id: 'wilder-kaiser-sonnseit-runde-ellmau',
    oaId: '12967154',
    name: 'The Sonnseit round from Ellmau by the Wochenbrunner Alm and the Riedlhütte',
    slug: 'sonnseit-runde-ellmau',
    gloss: 'a loop from the centre of Ellmau up the Wochenbrunnweg (path 14) across the golf course and through the Spatlahner gorge to the Wochenbrunner Alm, on past the Ellmau stone circle and up a woodland path to the Riedlhütte, and back down the forest road past the Haflingertränke and through the hamlet of Biedring',
    pageName: 'Percorso Sonnseit (n. 14)',
    quote: 'Media · Distanza 13,5 km · Durata 4:30 h · Salita 530 m · Discesa 530 m · Punto più alto 1.270 m · Punto più basso 767 m · “Escursione circolare esperienziale dal centro del paese di Ellmau, lungo il sentiero n. 14 fino al maso Wochenbrunner Alm”',
    loop: true,
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10, 11], 'Percorso Sonnseit (n. 14)', '12967154'),
    area: 'Ellmau – Wochenbrunner Alm – Riedlhütte (Wilder Kaiser)',
    km1: 13.5,
    distance: 13.5,
    elevation: 530,
    hours: '4.5',
    comment: 'A loop as the board draws it: 13.5 km, 530 m up and down, 4:30 h, Mittel. Drawn 13.47 km on 88 OSM ways, guide 100% / line 100%, clean loop (0% walked twice). Communes: Ellmau (no commune lead order) and Going round the Riedlhütte (Nominatim at 8 points; 2021 lead order, map not readable: lead throughout). Roads: no tertiary or bigger road (the B178 is crossed on the footbridge in Ellmau); lanes 25% (Wochenbrunnweg, Lechen, Biedring, Dorf), 31% paved; the rest forest road, gorge path and woodland path. OSM sac_scale: about 350 m T2 (the woodland path from the stone circle to the Riedlhütte): caution line. Shade 45% on OSM woods. Board months May to November; top 1,270 m. Not on ORMA and no lift on the route. The page’s “closed” flag in the pre-screen was the stone circle’s “in sich geschlossenes Natur-Kraftfeld”: the page has no closed status. The page gives the stone circle to the Riedlhütte as about 30 minutes in one text and just under an hour in the other (a leg time; the walk’s 4:30 h is the same in both). The Wochenbrunn walk 52265045 lies wholly on this loop and is not built as its own walk. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'The Wanderstartplatz opposite the tourist office in the centre of Ellmau',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Wanderstartplatz in the centre of Ellmau, opposite the tourist office (public car parks Ellmau Mitte or West, paid); the KaiserJet stops at “Ellmau Dorfplatz” and the 865 and 866 buses at “Ellmau Dorf/Bauhof”.',
      sequence: 'Walk through the village past the Sporthotel and the MPreis supermarket and over the footbridge across the main road. The Wochenbrunnweg (path 14) crosses the 27-hole golf course, passes farmhouses and climbs through the wood beside the stream and through the Spatlahner gorge to the Wochenbrunner Alm (1,085 m), with its big terrace and game enclosure, after about an hour and a half. Carry on past the Ellmau stone circle, then up a woodland path over roots and stones through a fir wood to the Riedlhütte. Come back down the forest road to the Haflingertränke, past the Koglerbauer llama farm and through the hamlet of Biedring into the village.',
      switches: 'Through the village and over the footbridge; path 14 across the golf course and up the Spatlahner gorge to the Wochenbrunner Alm; on past the stone circle; woodland path up to the Riedlhütte; forest road down past the Haflingertränke; through Biedring back to the centre.',
    },
    routeNumbers: 'From the Wanderstartplatz in the centre of Ellmau, up path 14 across the golf course and through the Spatlahner gorge to the Wochenbrunner Alm, on past the stone circle to the Riedlhütte, and back down the forest road through Biedring, as Tourismusverband Wilder Kaiser describes it.',
    shapeNote: 'One loop from Ellmau up to the Wochenbrunner Alm and the Riedlhütte and back down through Biedring, as the board draws it.',
    elevationText: 'Official: 13.5 km, 530 m up and down, 4:30 h, between 767 m and 1,270 m (Tourismusverband Wilder Kaiser on Outdooractive). The line ORMA drew from the board’s line measures 13.5 km.',
    photo: null,
    photoWanted: 'a photo of the Spatlahner gorge path, the Wochenbrunner Alm with the Wilder Kaiser, or the forest road down from the Riedlhütte',
    shade: 45,
    heat: 'moderate',
    hazards: [
      'The start and the end are on village lanes in Ellmau and Biedring, and the Wochenbrunnweg crosses the golf course: keep your dog on a short lead there and stay on the path',
      'About 350 m from the stone circle up to the Riedlhütte is a woodland path over roots and stones (graded T2): wear proper shoes and keep your dog close',
      'There is a game enclosure with deer and goats at the Wochenbrunner Alm, and cattle may graze the alm meadows in summer: keep your dog on a short lead there',
    ],
    terrainType: 'Lanes, gorge path, woodland paths and forest roads',
    shadeDesc: 'Half shaded: the gorge and the woods give shade, the golf course and the meadows round the alms are open.',
    terrainDesc: 'A long half-day loop from Ellmau to the foot of the Wilder Kaiser: up through a small gorge to a popular alm with a game enclosure and a big view, past a stone circle in a forest clearing and over a rooty woodland path to a rustic hut, then down a forest road and through a farming hamlet.',
    waterDesc: 'The stream runs beside the path below the Wochenbrunner Alm, and the Wochenbrunner Alm and the Riedlhütte serve food and drink in season. Bring water and a bowl.',
    dogNotes: ELLMAU_GOING_DOG,
    tips: 'Start in the centre of Ellmau: about 13.5 km with 530 m of climb, about 4 h 30. The board lists it from May to November.',
    desc: 'A half-day loop from Ellmau up path 14 through the Spatlahner gorge to the Wochenbrunner Alm, past the stone circle to the Riedlhütte and back down through Biedring. 13.5 km, about 4 h 30.',
    sources: [ELLMAU_RULE, GOING_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 13.5, ascent: 530, time: '4:30' },
    source: WK,
    itName: 'Il giro Sonnseit da Ellmau per la Wochenbrunner Alm e la Riedlhütte',
    it: {
      gloss: 'un anello dal centro di Ellmau su per il Wochenbrunnweg (sentiero 14) attraverso il campo da golf e la gola Spatlahner fino alla Wochenbrunner Alm, avanti oltre il cerchio di pietre di Ellmau e su per un sentiero nel bosco fino alla Riedlhütte, e ritorno per la strada forestale oltre la Haflingertränke e attraverso la frazione di Biedring',
      desc: 'Un anello di mezza giornata da Ellmau su per il sentiero 14 attraverso la gola Spatlahner fino alla Wochenbrunner Alm, oltre il cerchio di pietre fino alla Riedlhütte e ritorno in discesa per Biedring. 13,5 km, circa 4 h 30.',
      tips: 'Parti dal centro di Ellmau: circa 13,5 km con 530 m di dislivello, circa 4 h 30. L’ente turistico lo indica da maggio a novembre.',
      terrainType: 'Stradine, sentiero nella gola, sentieri nel bosco e strade forestali',
      shadeDesc: 'Per metà all’ombra: la gola e i boschi fanno ombra, il campo da golf e i prati attorno alle malghe sono aperti.',
      terrainDesc: 'Un lungo anello di mezza giornata da Ellmau ai piedi del Wilder Kaiser: su per una piccola gola fino a una malga molto frequentata con un recinto di animali e un’ampia vista, oltre un cerchio di pietre in una radura e per un sentiero di radici nel bosco fino a una baita rustica, poi giù per una strada forestale e attraverso una frazione di masi.',
      waterDesc: 'Sotto la Wochenbrunner Alm il torrente scorre accanto al sentiero, e la Wochenbrunner Alm e la Riedlhütte servono cibo e bevande in stagione. Porta acqua e una ciotola.',
      dogNotes: ELLMAU_GOING_DOG_IT,
      startLabel: 'Il Wanderstartplatz di fronte all’ufficio turistico nel centro di Ellmau',
      start: 'Parti dal Wanderstartplatz nel centro di Ellmau, di fronte all’ufficio turistico (parcheggi pubblici Ellmau Mitte o West, a pagamento); il KaiserJet ferma a “Ellmau Dorfplatz” e gli autobus 865 e 866 a “Ellmau Dorf/Bauhof”.',
      sequence: 'Attraversa il paese oltre lo Sporthotel e il supermercato MPreis e passa la strada principale sulla passerella pedonale. Il Wochenbrunnweg (sentiero 14) attraversa il campo da golf a 27 buche, passa accanto a masi e sale nel bosco lungo il torrente e attraverso la gola Spatlahner fino alla Wochenbrunner Alm (1.085 m), con la grande terrazza e il recinto di animali, in circa un’ora e mezza. Prosegui oltre il cerchio di pietre di Ellmau, poi su per un sentiero nel bosco tra radici e sassi, in un bosco di abeti, fino alla Riedlhütte. Torna in discesa per la strada forestale fino alla Haflingertränke, oltre la fattoria dei lama Koglerbauer e attraverso la frazione di Biedring fino al paese.',
      switches: 'Attraverso il paese e sulla passerella; sentiero 14 attraverso il campo da golf e su per la gola Spatlahner fino alla Wochenbrunner Alm; avanti oltre il cerchio di pietre; sentiero nel bosco fino alla Riedlhütte; strada forestale in discesa oltre la Haflingertränke; attraverso Biedring fino al centro.',
      hazards: [
        'L’inizio e la fine sono su stradine di paese a Ellmau e a Biedring, e il Wochenbrunnweg attraversa il campo da golf: tieni il cane al guinzaglio corto e resta sul sentiero',
        'Circa 350 m dal cerchio di pietre alla Riedlhütte sono un sentiero nel bosco tra radici e sassi (T2): porta scarpe adatte e tieni il cane vicino',
        'Alla Wochenbrunner Alm c’è un recinto con cervi e capre, e d’estate le mucche possono pascolare sui prati della malga: tieni il cane al guinzaglio corto',
      ],
    },
  },
  {
    id: 'wilder-kaiser-wegscheid-hochalm-runde',
    oaId: '12967106',
    name: 'Over the alm meadows to the Wegscheid-Hochalm from the Jägerwirt',
    slug: 'wegscheid-hochalm-runde',
    gloss: 'a loop from the Jägerwirt above Scheffau up path 826 over alm meadows at the foot of the Wilder Kaiser to the unstaffed Wegscheid-Hochalm, a picnic meadow under the Scheffauer and the Hackenköpfe, and back down the forest road beside the Wegscheidbach',
    pageName: 'Attraverso gli alpeggi',
    quote: 'Media · Distanza 5,1 km · Durata 2:00 h · Salita 350 m · Discesa 350 m · Punto più alto 1.224 m · Punto più basso 884 m · “Escursione ad anello con picnic in famiglia sul prato alpino”',
    loop: true,
    shape: 'lollipop',
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Attraverso gli alpeggi', '12967106'),
    area: 'Scheffau am Wilden Kaiser – Wegscheid-Hochalm',
    km1: 5.1,
    distance: 5,
    elevation: 350,
    hours: '2',
    comment: 'A loop as the board draws it: 5.1 km, 350 m up and down, 2:00 h, Mittel. Drawn 5.01 km on 19 OSM ways, guide 100% / line 100%. The board’s own line is a lollipop: its first 1.1 km from the Jägerwirt is walked again at the end, and at km 2.12 it goes onto the Wegscheid-Hochalm meadow and back (about 180 m each way); both are in the board’s line (OA JSON-LD), so they are declared (walkedTwice, sideTrips) and not drawing artefacts. Commune: Scheffau (no commune lead order; Tyrol default). Roads: none (0% lanes). OSM sac_scale: about 1.2 km T2 (path 826 over the meadows on the way up): caution line. Shade 40%. Board months May to October; top 1,224 m (OSM gives the Wegscheid-Hochalm 1,229 m; the page’s second text says 1,381 m, an altitude slip for the alm, not a walk figure). Shares 44% of its line with batch 1’s Kaiseralm round from the same car park (under the 70% duplicate limit). The page names no hut and no variant. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'The Wegscheid car park below the Jägerwirt, above Scheffau',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Jägerwirt above Scheffau; the paid Wegscheid car park is just below it. From the “Scheffau Dorf” bus stop (KaiserJet and Postbus) it is about 30 minutes on foot.',
      sequence: 'From the Jägerwirt take the easy path 826 up over the alm meadows at the foot of the Wilder Kaiser to the unstaffed Wegscheid-Hochalm. There is no hut here: picnic on the meadow with the view of the Scheffauer, the Hackenköpfe, the Wiesberg, the Kopfkraxen and the Sonneck, and look out for chamois on the rock walls. Go back down on the forest road beside the Wegscheidbach to the Jägerwirt; the last stretch to the car park is the way you came up.',
      switches: 'Path 826 up over the alm meadows to the Wegscheid-Hochalm; onto the meadow and back; forest road down beside the Wegscheidbach to the Jägerwirt.',
    },
    routeNumbers: 'From the Jägerwirt car park, up path 826 over the alm meadows to the Wegscheid-Hochalm and back down the forest road beside the Wegscheidbach to the start, as Tourismusverband Wilder Kaiser describes it.',
    shapeNote: 'A lollipop, as the board draws it: from the Jägerwirt up path 826 to the Wegscheid-Hochalm and down the forest road, with the first kilometre from the car park walked both ways.',
    elevationText: 'Official: 5.1 km, 350 m up and down, 2:00 h, between 884 m and 1,224 m (Tourismusverband Wilder Kaiser on Outdooractive). The line ORMA drew from the board’s line measures 5 km.',
    photo: null,
    photoWanted: 'a photo of the Wegscheid-Hochalm meadow under the Wilder Kaiser, or path 826 over the alm meadows',
    walkedTwice: [
      { from: 0, to: 1.15, note: 'From the Jägerwirt car park up to where path 826 leaves the forest road, as the board’s own line goes.' },
      { from: 3.95, to: 5.02, note: 'The same stretch back down to the car park at the end of the loop.' },
    ],
    sideTrips: [{ km: 2.12, note: 'The board’s own line goes onto the Wegscheid-Hochalm meadow, the picnic place the page names, and back.' }],
    shade: 40,
    heat: 'moderate',
    hazards: [
      'About 1.2 km of the way up is a mountain path over the meadows (graded T2): wear proper shoes and keep your dog close',
      'Cows graze the alm meadows in summer: keep your dog on a short lead and give the herd room',
      'There is no hut at the top: bring food and water for you and your dog',
    ],
    terrainType: 'Mountain path over alm meadows and forest road',
    shadeDesc: 'Partly shaded: the meadows on the way up are open, the forest road down runs partly through the wood.',
    terrainDesc: 'A short climb from the Jägerwirt over flowering alm meadows to a quiet, unstaffed alm meadow right under the rock walls of the Wilder Kaiser, where chamois are often seen, and back down a forest road beside a mountain stream with natural pools.',
    waterDesc: 'The Wegscheidbach beside the forest road has natural rock pools. There is nothing to buy on the way: the Jägerwirt is at the start. Bring water and a bowl.',
    dogNotes: SCHEFFAU_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the Jägerwirt above Scheffau: about 5 km with 350 m of climb, about 2 h. No hut at the top: bring a picnic. The board lists it from May to October.',
    desc: 'A short alm loop from the Jägerwirt above Scheffau up over the meadows to the unstaffed Wegscheid-Hochalm under the Wilder Kaiser, back down beside the Wegscheidbach. 5 km, about 2 h.',
    sources: [SCHEFFAU_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 5.1, ascent: 350, time: '2:00' },
    source: WK,
    itName: 'Tra i prati d’alpeggio fino alla Wegscheid-Hochalm dal Jägerwirt',
    it: {
      gloss: 'un anello dal Jägerwirt sopra Scheffau su per il sentiero 826 tra i prati d’alpeggio ai piedi del Wilder Kaiser fino alla Wegscheid-Hochalm non gestita, un prato da picnic sotto lo Scheffauer e gli Hackenköpfe, e ritorno per la strada forestale lungo il Wegscheidbach',
      desc: 'Un breve anello d’alpeggio dal Jägerwirt sopra Scheffau su tra i prati fino alla Wegscheid-Hochalm non gestita sotto il Wilder Kaiser, ritorno lungo il Wegscheidbach. 5 km, circa 2 h.',
      tips: 'Parti dal Jägerwirt sopra Scheffau: circa 5 km con 350 m di dislivello, circa 2 h. In cima non c’è una baita: porta il pranzo al sacco. L’ente turistico lo indica da maggio a ottobre.',
      terrainType: 'Sentiero di montagna tra i prati d’alpeggio e strada forestale',
      shadeDesc: 'In parte all’ombra: i prati in salita sono aperti, la strada forestale in discesa passa in parte nel bosco.',
      terrainDesc: 'Una breve salita dal Jägerwirt tra prati d’alpeggio fioriti fino a un tranquillo prato di malga non gestita proprio sotto le pareti del Wilder Kaiser, dove si vedono spesso i camosci, e ritorno per una strada forestale lungo un torrente di montagna con pozze naturali.',
      waterDesc: 'Il Wegscheidbach accanto alla strada forestale ha pozze naturali tra le rocce. Lungo il giro non c’è nulla da comprare: il Jägerwirt è alla partenza. Porta acqua e una ciotola.',
      dogNotes: SCHEFFAU_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Il parcheggio Wegscheid sotto il Jägerwirt, sopra Scheffau',
      start: 'Parti dal Jägerwirt sopra Scheffau; il parcheggio Wegscheid a pagamento è appena sotto. Dalla fermata “Scheffau Dorf” (KaiserJet e Postbus) sono circa 30 minuti a piedi.',
      sequence: 'Dal Jägerwirt prendi il comodo sentiero 826 che sale tra i prati d’alpeggio ai piedi del Wilder Kaiser fino alla Wegscheid-Hochalm non gestita. Qui non c’è una baita: fai picnic sul prato con la vista sullo Scheffauer, gli Hackenköpfe, il Wiesberg, la Kopfkraxen e il Sonneck, e cerca i camosci sulle pareti. Torna in discesa per la strada forestale lungo il Wegscheidbach fino al Jägerwirt; l’ultimo tratto fino al parcheggio è quello della salita.',
      switches: 'Sentiero 826 su tra i prati fino alla Wegscheid-Hochalm; sul prato e ritorno; strada forestale in discesa lungo il Wegscheidbach fino al Jägerwirt.',
      hazards: [
        'Circa 1,2 km della salita sono un sentiero di montagna tra i prati (T2): porta scarpe adatte e tieni il cane vicino',
        'D’estate le mucche pascolano sui prati della malga: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
        'In cima non c’è una baita: porta cibo e acqua per te e per il cane',
      ],
    },
  },
  {
    id: 'wilder-kaiser-sunnseitweg-soell',
    oaId: '804447245',
    name: 'The Sunnseitweg above Söll to the Stallhäusl inn',
    slug: 'sunnseitweg-soell',
    gloss: 'a loop from the Franzlhof above Söll along the forest edge of the sunny side to the Reiter Dörfl, up past the Schwazerbauer and the Lengau chapel to the Stallhäusl inn, and back down through the wood by the Badhausgraben and the Alpenschlössl',
    pageName: 'Sentiero Sunnseit',
    quote: 'Media · Distanza 11 km · Durata 3:45 h · Salita 420 m · Discesa 420 m · Punto più alto 1.018 m · Punto più basso 701 m · “Una tappa obbligata per un escursionista a Söll”',
    loop: true,
    shape: 'lollipop',
    season: BOARD_MONTHS([4, 5, 6, 7, 8, 9, 10, 11], 'Sentiero Sunnseit', '804447245'),
    area: 'Söll – Sunnseit – Stallhäusl (Wilder Kaiser)',
    km1: 11,
    distance: 11,
    elevation: 420,
    hours: '3.75',
    comment: 'A loop as the board draws it: 11 km, 420 m up and down, 3:45 h, Mittel. Drawn 10.99 km on 40 OSM ways, guide 100% / line 100%. The board’s own line is a lollipop: the first 2.1 km from the Franzlhof along the Sonnseitweg are walked again at the end, and at km 5.58 it goes up the lane to the Stallhäusl inn and back (about 220 m each way; the page: “Retour folgen Sie kurz der Straße bergab”); both are in the board’s line and its directions, so they are declared (walkedTwice, sideTrips). Commune: Söll at all 9 points checked (2025 lead order names the Sonnseitweg; maps not readable: lead throughout). Roads: no tertiary or bigger road; lanes 27% (Reit, First-Stallhäusl, Dorfbichl and farm service roads), 17% paved; the Sonnseitweg itself is a gravel footway. OSM sac_scale: no T2 (the page names two short steep stretches). Shade 41%. Board months April to November; top 1,018 m. The Sunnseit winter round 35147519 is 62% on this line and is held. No lift on the route. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'The Franzlhof leisure area and trailhead above Söll',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Franzlhof leisure area above Söll (free car park); from the “Söll Dorf” stop of the KaiserJet and the regional bus it is about 10 minutes on foot.',
      sequence: 'Pass the campsite on your right, walk a short way uphill and carry straight on along the forest edge. Past the Oberkollerhof follow the signs for Hochfilzer in the Reiter Dörfl. From there turn right and walk up to the Schwazerbauer. After a short steep stretch the path climbs to the Lengau chapel, then follows the woodland path to the Stallhäusl inn. To come back, follow the lane briefly downhill until a path on the left goes down a steeper stretch through the wood. The Sunnseitweg then leads on towards the Badhausgraben and the Alpenschlössl and past the Reiter Dörfl back to the Franzlhof.',
      switches: 'Along the forest edge past the Oberkollerhof; signs for Hochfilzer in the Reiter Dörfl; right up to the Schwazerbauer; up to the Lengau chapel and the Stallhäusl; briefly down the lane, then left through the wood; back by the Badhausgraben and the Reiter Dörfl.',
    },
    routeNumbers: 'From the Franzlhof, along the Sonnseitweg to the Reiter Dörfl, right up past the Schwazerbauer and the Lengau chapel to the Stallhäusl, and back left through the wood by the Badhausgraben to the Franzlhof, as Tourismusverband Wilder Kaiser describes it.',
    shapeNote: 'A lollipop, as the board draws it: from the Franzlhof along the Sonnseitweg, round by the Lengau chapel and the Stallhäusl, and back the same way along the Sonnseitweg for the last two kilometres.',
    elevationText: 'Official: 11 km, 420 m up and down, 3:45 h, between 701 m and 1,018 m (Tourismusverband Wilder Kaiser on Outdooractive). The line ORMA drew from the board’s line measures 11 km.',
    photo: null,
    photoWanted: 'a photo of the Sonnseitweg along the forest edge above Söll, or the Lengau chapel with the view to the Wilder Kaiser',
    walkedTwice: [
      { from: 0, to: 2.16, note: 'The Sonnseitweg from the Franzlhof along the forest edge on the way out, as the board’s own line goes.' },
      { from: 8.82, to: 11, note: 'The same stretch of the Sonnseitweg back to the Franzlhof at the end.' },
    ],
    sideTrips: [{ km: 5.58, note: 'The board’s own line goes up the lane to the Stallhäusl inn and back (“Retour folgen Sie kurz der Straße bergab”).' }],
    shade: 41,
    heat: 'moderate',
    hazards: [
      'About a quarter of the walk is on quiet farm lanes, with the lane by the Stallhäusl the busiest: keep your dog on a short lead there',
      'Two short stretches, below the Lengau chapel and on the way down through the wood, are steep: take them slowly',
      'Cattle may graze the meadows by the farms in summer: keep your dog on a short lead and give the herd room',
    ],
    terrainType: 'Gravel walkway, woodland paths and farm lanes',
    shadeDesc: 'Partly shaded: the forest edge and the woods give shade, the farm meadows on the sunny slope are open.',
    terrainDesc: 'A long loop on the sunny side of the valley above Söll: along the forest edge past old farms and hamlets, up to a chapel and a country inn, with wide views to the Hohe Salve and the Wilder Kaiser, and back down through the wood.',
    waterDesc: 'The Stallhäusl inn and the inns along the Sunnseit serve food and drink. Bring water and a bowl.',
    dogNotes: SOELL_DOG,
    tips: 'Start at the Franzlhof above Söll: about 11 km with 420 m of climb, about 3 h 45. The board lists it from April to November.',
    desc: 'A long loop on the sunny side above Söll, along the Sonnseitweg past old farms and up to the Lengau chapel and the Stallhäusl inn, back down through the wood. 11 km, about 3 h 45.',
    sources: [SOELL_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 11, ascent: 420, time: '3:45' },
    source: WK,
    itName: 'Il Sunnseitweg sopra Söll fino alla locanda Stallhäusl',
    it: {
      gloss: 'un anello dal Franzlhof sopra Söll lungo il bordo del bosco del versante soleggiato fino al Reiter Dörfl, su oltre lo Schwazerbauer e la cappella di Lengau fino alla locanda Stallhäusl, e ritorno in discesa nel bosco per il Badhausgraben e l’Alpenschlössl',
      desc: 'Un lungo anello sul versante soleggiato sopra Söll, lungo il Sonnseitweg oltre antichi masi e su fino alla cappella di Lengau e alla locanda Stallhäusl, ritorno in discesa nel bosco. 11 km, circa 3 h 45.',
      tips: 'Parti dal Franzlhof sopra Söll: circa 11 km con 420 m di dislivello, circa 3 h 45. L’ente turistico lo indica da aprile a novembre.',
      terrainType: 'Passeggiata in ghiaia, sentieri nel bosco e stradine di campagna',
      shadeDesc: 'In parte all’ombra: il bordo del bosco e i boschi fanno ombra, i prati dei masi sul versante soleggiato sono aperti.',
      terrainDesc: 'Un lungo anello sul versante soleggiato della valle sopra Söll: lungo il bordo del bosco oltre antichi masi e frazioni, su fino a una cappella e a una locanda di campagna, con ampie viste sulla Hohe Salve e sul Wilder Kaiser, e ritorno in discesa nel bosco.',
      waterDesc: 'La locanda Stallhäusl e le locande lungo il Sunnseit servono cibo e bevande. Porta acqua e una ciotola.',
      dogNotes: SOELL_DOG_IT,
      startLabel: 'L’area ricreativa e punto di partenza Franzlhof sopra Söll',
      start: 'Parti dall’area ricreativa Franzlhof sopra Söll (parcheggio gratuito); dalla fermata “Söll Dorf” del KaiserJet e dell’autobus di linea sono circa 10 minuti a piedi.',
      sequence: 'Passa accanto al campeggio sulla destra, sali per un breve tratto e prosegui dritto lungo il bordo del bosco. Oltre l’Oberkollerhof segui le indicazioni per Hochfilzer nel Reiter Dörfl. Da lì gira a destra e sali allo Schwazerbauer. Dopo un breve tratto ripido il sentiero sale alla cappella di Lengau, poi segue il sentiero nel bosco fino alla locanda Stallhäusl. Al ritorno segui brevemente la stradina in discesa finché un sentiero a sinistra scende per un tratto più ripido nel bosco. Il Sunnseitweg prosegue poi verso il Badhausgraben e l’Alpenschlössl e oltre il Reiter Dörfl fino al Franzlhof.',
      switches: 'Lungo il bordo del bosco oltre l’Oberkollerhof; indicazioni per Hochfilzer nel Reiter Dörfl; a destra su fino allo Schwazerbauer; su fino alla cappella di Lengau e allo Stallhäusl; brevemente giù per la stradina, poi a sinistra nel bosco; ritorno per il Badhausgraben e il Reiter Dörfl.',
      hazards: [
        'Circa un quarto del giro è su tranquille stradine di campagna, la più trafficata è quella dello Stallhäusl: tieni il cane al guinzaglio corto',
        'Due brevi tratti, sotto la cappella di Lengau e in discesa nel bosco, sono ripidi: affrontali con calma',
        'D’estate le mucche possono pascolare sui prati dei masi: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
      ],
    },
  },
  {
    id: 'wilder-kaiser-asten-runde-going',
    oaId: '30805340',
    name: 'Up to the Astberg and the Astbergsee from Going',
    slug: 'asten-runde-going',
    gloss: 'a loop from the centre of Going up path 7 to the Hollenauer Kreuz inn, on over meadows and through the wood to the Blattlalm and the Astbergsee, round the Astberg on path 9 by the pastures to the jezz AlmResort and back along the forest edge, and down from the Hollenauer Kreuz across the meadows to the Lanzenweg',
    pageName: 'Percorso Asten',
    quote: 'Media · Distanza 8,9 km · Durata 3:30 h · Salita 560 m · Discesa 560 m · Punto più alto 1.298 m · Punto più basso 758 m · “Da Going all’Astberg con un piccolo percorso panoramico e una vista panoramica imponente”',
    loop: true,
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Percorso Asten', '30805340'),
    area: 'Going am Wilden Kaiser – Astberg',
    km1: 8.9,
    distance: 8.9,
    elevation: 560,
    hours: '3.5',
    comment: 'A loop as the board draws it: 8.9 km, 560 m up and down, 3:30 h, Mittel. Drawn 8.86 km on 59 OSM ways, guide 100% / line 100%. The board’s own line walks the 1 km between the Hollenauer Kreuz and the Blattlalm both ways, and its directions say so (“zurück zur Astbergbahn/Blattlalm … bis zur Jausenstation Hollenauer Kreuz”), so the two passes are declared (walkedTwice), with a few metres at the start and the Astberg loop. Communes: Going (2021 lead order, map not readable: lead throughout) and Reith bei Kitzbühel round the Astberg (Nominatim; no commune lead order on oesterreich.gv.at). Roads: no tertiary or bigger road (crosses the lane at the Hollenauer Kreuz); lanes 15% (Dorfstraße, Söllnerweg, Lanzenweg, Astbergweg). OSM sac_scale: about 50 m T2 on the Astberg loop: caution line. Shade 42%. The Astbergbahn top station at the Blattlalm is passed on foot as a landmark (liftMentions); the Astberg is a ski area in winter, and the board’s months are May to October. Shares 29% with batch 1’s Hollenauer Kreuz round (under the 70% duplicate limit). No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'The Going Zentrum car park and Wanderstartplatz, by the fire station',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Wanderstartplatz Going Zentrum (the former tourist office, 764 m); the free Going Zentrum car park is by the fire station east of the village centre, and the KaiserJet and Postbus stop at “Going Dorf”.',
      sequence: 'Follow the Dorfstraße past the Raiffeisenbank, turn right over the bridge towards the church square and, after the kEISer ice-cream shop, keep left into the Söllnerweg, following the sign for “Hollenauer Kreuz”. After about 160 m turn right onto path 7 and climb to the Hollenauer Kreuz inn. Cross the lane and follow the sign left towards Astberg/Blattlalm, through meadows and wood to the Blattlalm in its clearing by the Astbergsee. From there follow path 9, then turn right onto the path over the pastures to the jezz AlmResort, and take the broad path along the forest edge back to the Astbergbahn and the Blattlalm. Keep left and walk the meadow path back to the Hollenauer Kreuz. From the inn the path goes left down through the meadow towards the valley to a crossing with the Lanzenweg lane, which takes you back into the centre of Going.',
      switches: 'Dorfstraße, right over the bridge, left into the Söllnerweg; right onto path 7 up to the Hollenauer Kreuz; left for Astberg/Blattlalm; path 9, then right over the pastures to the jezz AlmResort; forest edge back to the Blattlalm; meadow path back to the Hollenauer Kreuz; left down the meadow to the Lanzenweg and the centre.',
    },
    routeNumbers: 'From the Going Zentrum Wanderstartplatz, up path 7 to the Hollenauer Kreuz, left to the Blattlalm and the Astbergsee, round on path 9 by the jezz AlmResort, back to the Hollenauer Kreuz and down the meadow to the Lanzenweg, as Infobüro Going describes it for Tourismusverband Wilder Kaiser.',
    shapeNote: 'One loop from Going up to the Astberg and back, as the board draws it; the kilometre between the Hollenauer Kreuz and the Blattlalm is walked both ways.',
    elevationText: 'Official: 8.9 km, 560 m up and down, 3:30 h, between 758 m and 1,298 m (Tourismusverband Wilder Kaiser on Outdooractive). The line ORMA drew from the board’s line measures 8.9 km.',
    photo: null,
    photoWanted: 'a photo of the Astbergsee with the Wilder Kaiser, or the meadows between the Hollenauer Kreuz and the Blattlalm',
    walkedTwice: [
      { from: 1.75, to: 2.81, note: 'From the Hollenauer Kreuz up to the Blattlalm on the way out, as the board’s own line goes.' },
      { from: 5.8, to: 6.85, note: 'The same meadow path back from the Blattlalm to the Hollenauer Kreuz (“wandern den Wiesenweg entlang bis zur Jausenstation Hollenauer Kreuz”).' },
      { from: 0, to: 0.1, note: 'The first metres from the Wanderstartplatz, walked again at the very end.' },
      { from: 8.75, to: 8.86, note: 'The last metres back to the Wanderstartplatz.' },
      { from: 3.74, to: 3.8, note: 'A few metres of path met twice on the loop round the Astberg.' },
    ],
    shade: 42,
    heat: 'moderate',
    hazards: [
      'The start and the end are on village lanes in Going, and the walk crosses the lane at the Hollenauer Kreuz: keep your dog on a short lead there',
      'Cattle graze the pastures round the Astberg and the jezz AlmResort in summer: keep your dog on a short lead and give the herd room',
      'About 50 m on the loop round the Astberg is a steeper mountain path (graded T2): keep your dog close',
      'The Blattlalm by the Astbergbahn top station and the Astbergsee are busy in summer: keep your dog on a short lead there',
    ],
    terrainType: 'Meadow paths, forest roads and village lanes',
    shadeDesc: 'Partly shaded: woods on the climb, open pastures round the Astberg.',
    terrainDesc: 'A steady climb from Going over meadows and through the wood to a small mountain lake on the Astberg, called the mirror of the Kaiser, with a loop over open pastures and wide views of the Wilder Kaiser and the Kitzbühel Alps, and back down past the Hollenauer Kreuz inn.',
    waterDesc: 'The Hollenauer Kreuz inn and the Blattlalm serve food and drink in season, and the Astbergsee is beside the path. Bring water and a bowl.',
    dogNotes: GOING_REITH_DOG,
    tips: 'Start at the Going Zentrum car park: about 8.9 km with 560 m of climb, about 3 h 30. You walk up and down: the Astbergbahn is only passed. The board lists it from May to October.',
    desc: 'A mountain loop from Going up past the Hollenauer Kreuz to the Blattlalm and the Astbergsee, round the Astberg pastures and back down over the meadows. 8.9 km, about 3 h 30.',
    sources: [GOING_RULE, REITH_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 8.9, ascent: 560, time: '3:30' },
    source: WK,
    itName: 'Su all’Astberg e al lago Astbergsee da Going',
    it: {
      gloss: 'un anello dal centro di Going su per il sentiero 7 fino alla locanda Hollenauer Kreuz, avanti tra prati e bosco fino alla Blattlalm e al lago Astbergsee, attorno all’Astberg sul sentiero 9 tra i pascoli fino al jezz AlmResort e ritorno lungo il bordo del bosco, e giù dall’Hollenauer Kreuz tra i prati fino al Lanzenweg',
      desc: 'Un anello di montagna da Going su oltre l’Hollenauer Kreuz fino alla Blattlalm e al lago Astbergsee, attorno ai pascoli dell’Astberg e ritorno in discesa tra i prati. 8,9 km, circa 3 h 30.',
      tips: 'Parti dal parcheggio Zentrum di Going: circa 8,9 km con 560 m di dislivello, circa 3 h 30. Sali e scendi a piedi: l’Astbergbahn la passi soltanto. L’ente turistico lo indica da maggio a ottobre.',
      terrainType: 'Sentieri tra i prati, strade forestali e stradine di paese',
      shadeDesc: 'In parte all’ombra: boschi in salita, pascoli aperti attorno all’Astberg.',
      terrainDesc: 'Una salita regolare da Going tra prati e bosco fino a un laghetto di montagna sull’Astberg, detto lo specchio del Kaiser, con un anello sui pascoli aperti e ampie viste sul Wilder Kaiser e sulle Alpi di Kitzbühel, e ritorno in discesa oltre la locanda Hollenauer Kreuz.',
      waterDesc: 'La locanda Hollenauer Kreuz e la Blattlalm servono cibo e bevande in stagione, e il lago Astbergsee è accanto al sentiero. Porta acqua e una ciotola.',
      dogNotes: GOING_REITH_DOG_IT,
      startLabel: 'Il parcheggio Zentrum di Going e il Wanderstartplatz, presso i vigili del fuoco',
      start: 'Parti dal Wanderstartplatz Going Zentrum (ex ufficio turistico, 764 m); il parcheggio gratuito Zentrum di Going è presso i vigili del fuoco a est del centro, e KaiserJet e Postbus fermano a “Going Dorf”.',
      sequence: 'Segui la Dorfstraße oltre la Raiffeisenbank, gira a destra sul ponte verso la piazza della chiesa e, dopo la gelateria kEISer, tieni la sinistra nel Söllnerweg seguendo l’indicazione “Hollenauer Kreuz”. Dopo circa 160 m gira a destra sul sentiero 7 e sali fino alla locanda Hollenauer Kreuz. Attraversa la stradina e segui l’indicazione a sinistra verso Astberg/Blattlalm, tra prati e bosco fino alla Blattlalm nella sua radura presso il lago Astbergsee. Da lì segui il sentiero 9, poi gira a destra sul sentiero tra i pascoli fino al jezz AlmResort, e prendi l’ampio sentiero lungo il bordo del bosco fino all’Astbergbahn e alla Blattlalm. Tieni la sinistra e percorri il sentiero tra i prati fino all’Hollenauer Kreuz. Dalla locanda il sentiero scende a sinistra tra i prati verso la valle fino a un incrocio con la stradina Lanzenweg, che ti riporta nel centro di Going.',
      switches: 'Dorfstraße, a destra sul ponte, a sinistra nel Söllnerweg; a destra sul sentiero 7 fino all’Hollenauer Kreuz; a sinistra per Astberg/Blattlalm; sentiero 9, poi a destra tra i pascoli fino al jezz AlmResort; bordo del bosco fino alla Blattlalm; sentiero tra i prati fino all’Hollenauer Kreuz; a sinistra giù per il prato fino al Lanzenweg e al centro.',
      hazards: [
        'L’inizio e la fine sono su stradine di paese a Going, e il giro attraversa la stradina all’Hollenauer Kreuz: tieni il cane al guinzaglio corto',
        'D’estate le mucche pascolano attorno all’Astberg e al jezz AlmResort: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
        'Circa 50 m dell’anello attorno all’Astberg sono un sentiero di montagna più ripido (T2): tieni il cane vicino',
        'D’estate la Blattlalm presso la stazione a monte dell’Astbergbahn e il lago Astbergsee sono molto frequentati: tieni il cane al guinzaglio corto',
      ],
    },
  },
  {
    id: 'wilder-kaiser-hintersteiner-see-walleralm',
    oaId: '12967067',
    name: 'From the Hintersteiner See up to the Walleralm',
    slug: 'hintersteiner-see-walleralm',
    gloss: 'a loop from the Seestüberl on the east shore of the Hintersteiner See up the steep path 45a to the Walleralm, a small village of alm huts at 1,170 m, down path 45 to the Maier inn and back along the woodland path on the south shore (path 822)',
    pageName: 'Dal lago Hintersteiner alla malga Waller',
    quote: 'Media · Distanza 9,3 km · Durata 3:15 h · Salita 360 m · Discesa 360 m · Punto più alto 1.172 m · Punto più basso 879 m · “Escursione panoramica in montagna dall’acqua turchese del più bel lago di montagna del Tirolo fino al caratteristico villaggio di malghe”',
    loop: true,
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Dal lago Hintersteiner alla malga Waller', '12967067'),
    area: 'Hintersteiner See – Walleralm (Scheffau am Wilden Kaiser)',
    km1: 9.3,
    distance: 9.3,
    elevation: 360,
    hours: '3.25',
    comment: 'A loop as the board draws it: 9.3 km, 360 m up and down, 3:15 h, Mittel. Drawn 9.30 km on 42 OSM ways, guide 100% / line 100%. The board’s own line climbs path 45a to where it meets path 45 and walks the last 0.9 km up into the Walleralm and back down again before going on down path 45 (the turn is at the Walleralm huts, km 3.03): the stretch is in the board’s line, so it is declared (walkedTwice, sideTrips), not a drawing artefact. The page’s optional “Abstecher zum Gipfelkreuz” (1,199 m) is not in the line (top 1,172 m) and is not offered; “Alternativ können Sie die angegebene Route auch von der Jausenstation Maier beginnen” is another starting point on the same line, not a variant of it. Commune: Scheffau at all 7 points checked (no commune lead order; Tyrol default). Roads: about 40 m of the L207 Hinterstein road at the Seestüberl car park (under 300 m); lanes 7% (the Hinterstein farm lanes by the Maier inn). OSM sac_scale: about 1.1 km T2 (path 45a on the climb): caution line. Shade 70%. Board months May to October; top 1,172 m. Shares 27% of its line with batch 1’s Hintersteiner See round (the south-shore path). No lift; the Seebus to the lake is optional. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'The Seestüberl car park on the east shore of the Hintersteiner See',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Café Restaurant Seestüberl on the east shore of the Hintersteiner See (paid car park). The free Hintersteiner See walkers’ bus runs from the “Scheffau Dorf” stop to “Scheffau Seestüberl (Strandbad)”.',
      sequence: 'From the Seestüberl follow the steep path 45a up through the wood to the Walleralm, a small village of alm huts at 1,170 m where the Walleralm, the Stöfflhütte and the Kafma Alm serve food and drink. Go back down a short way and follow path 45 down to the Maier inn. There take the woodland path along the south shore of the Hintersteiner See (path 822), close to the clear water, back to the Seestüberl.',
      switches: 'Path 45a up to the Walleralm; path 45 down to the Maier inn; path 822 along the south shore back to the Seestüberl.',
    },
    routeNumbers: 'From the Seestüberl on the east shore, up path 45a to the Walleralm, down path 45 to the Maier inn and back along the south shore on path 822 to the Seestüberl, as Tourismusverband Wilder Kaiser describes it.',
    shapeNote: 'One loop from the Hintersteiner See up to the Walleralm and back by the south shore, as the board draws it; the last stretch into the Walleralm is walked up and back down.',
    elevationText: 'Official: 9.3 km, 360 m up and down, 3:15 h, between 879 m and 1,172 m (Tourismusverband Wilder Kaiser on Outdooractive). The line ORMA drew from the board’s line measures 9.3 km.',
    photo: null,
    photoWanted: 'a photo of the Walleralm huts with the Wilder Kaiser, or path 45a in the wood above the Hintersteiner See',
    walkedTwice: [
      { from: 2.1, to: 2.99, note: 'The last stretch up into the Walleralm, as the board’s own line goes.' },
      { from: 3.1, to: 3.97, note: 'The same stretch back down from the Walleralm before path 45 goes on down to the Maier inn.' },
    ],
    sideTrips: [{ km: 3.03, note: 'The turn at the Walleralm huts, the destination the page names, on the board’s own line.' }],
    shade: 70,
    heat: 'low',
    hazards: [
      'About 1.1 km of the climb is the steep path 45a through the wood (graded T2): wear proper shoes and keep your dog close',
      'Cattle graze round the Walleralm in summer and the alm huts are busy: keep your dog on a short lead there',
      'Near the Maier inn the walk uses the Hinterstein farm lanes and the south-shore path runs close to the water: keep your dog on a short lead and mind swimmers at the bathing spots',
    ],
    terrainType: 'Steep woodland path, alm tracks and lakeside path',
    shadeDesc: 'Mostly shaded: the climb and the south shore run through the wood.',
    terrainDesc: 'A mountain round from one of Tyrol’s clearest lakes: a steep climb through the wood to a small village of alm huts with views over the lake and the Wilder Kaiser, then down to the lake and back along its wooded south shore.',
    waterDesc: 'The Walleralm, the Stöfflhütte, the Kafma Alm and the Maier inn serve food and drink in season, and the lake is beside you on the way back. Bring water and a bowl for the climb.',
    dogNotes: SCHEFFAU_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the Seestüberl on the Hintersteiner See: about 9.3 km with 360 m of climb, about 3 h 15. The board lists it from May to October.',
    desc: 'A mountain loop from the Hintersteiner See up the steep path 45a to the Walleralm huts, down to the Maier inn and back along the wooded south shore. 9.3 km, about 3 h 15.',
    sources: [SCHEFFAU_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 9.3, ascent: 360, time: '3:15' },
    source: WK,
    itName: 'Dal lago Hintersteiner See su fino alla Walleralm',
    it: {
      gloss: 'un anello dal Seestüberl sulla sponda est del lago Hintersteiner See su per il ripido sentiero 45a fino alla Walleralm, un piccolo villaggio di baite d’alpeggio a 1.170 m, giù per il sentiero 45 fino alla pensione Maier e ritorno sul sentiero nel bosco lungo la sponda sud (sentiero 822)',
      desc: 'Un anello di montagna dal lago Hintersteiner See su per il ripido sentiero 45a fino alle baite della Walleralm, giù fino alla pensione Maier e ritorno lungo la sponda sud nel bosco. 9,3 km, circa 3 h 15.',
      tips: 'Parti dal Seestüberl sul lago Hintersteiner See: circa 9,3 km con 360 m di dislivello, circa 3 h 15. L’ente turistico lo indica da maggio a ottobre.',
      terrainType: 'Ripido sentiero nel bosco, strade d’alpeggio e sentiero lungo il lago',
      shadeDesc: 'Per lo più all’ombra: la salita e la sponda sud passano nel bosco.',
      terrainDesc: 'Un giro di montagna da uno dei laghi più limpidi del Tirolo: una ripida salita nel bosco fino a un piccolo villaggio di baite d’alpeggio con vista sul lago e sul Wilder Kaiser, poi giù fino al lago e ritorno lungo la sua sponda sud boscosa.',
      waterDesc: 'La Walleralm, la Stöfflhütte, la Kafma Alm e la pensione Maier servono cibo e bevande in stagione, e al ritorno il lago è accanto a te. Porta acqua e una ciotola per la salita.',
      dogNotes: SCHEFFAU_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'Il parcheggio del Seestüberl sulla sponda est del lago Hintersteiner See',
      start: 'Parti dal Café Restaurant Seestüberl sulla sponda est del lago Hintersteiner See (parcheggio a pagamento). L’autobus escursionistico gratuito Hintersteiner See va dalla fermata “Scheffau Dorf” a “Scheffau Seestüberl (Strandbad)”.',
      sequence: 'Dal Seestüberl segui il ripido sentiero 45a che sale nel bosco fino alla Walleralm, un piccolo villaggio di baite d’alpeggio a 1.170 m dove la Walleralm, la Stöfflhütte e la Kafma Alm servono cibo e bevande. Torna giù per un breve tratto e segui il sentiero 45 in discesa fino alla pensione Maier. Lì prendi il sentiero nel bosco lungo la sponda sud del lago Hintersteiner See (sentiero 822), vicino all’acqua limpida, fino al Seestüberl.',
      switches: 'Sentiero 45a su fino alla Walleralm; sentiero 45 giù fino alla pensione Maier; sentiero 822 lungo la sponda sud fino al Seestüberl.',
      hazards: [
        'Circa 1,1 km della salita è il ripido sentiero 45a nel bosco (T2): porta scarpe adatte e tieni il cane vicino',
        'D’estate le mucche pascolano attorno alla Walleralm e le baite sono molto frequentate: tieni il cane al guinzaglio corto',
        'Vicino alla pensione Maier il giro usa le stradine dei masi di Hinterstein e il sentiero della sponda sud passa vicino all’acqua: tieni il cane al guinzaglio corto e fai attenzione ai bagnanti nei punti di balneazione',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Wilder Kaiser batch 2 (Tourismusverband Wilder Kaiser on Outdooractive)',
  at: '2026-12-11T18:00:00.000Z',
  source: {
    ...WK,
    tag: 'tourist board',
    header: () => 'Tourismusverband Wilder Kaiser on Outdooractive, queue row 29, screened 11 December 2026; Austrian dog standard of 27 October 2026; commune orders of Going (2021) and Söll (2025); Reith bei Kitzbühel has none',
  },
  countNote: 'with five more walks round Ellmau, Going, Scheffau and Söll below the Wilder Kaiser (all with the map picture until a photo comes).',
  walks,
};

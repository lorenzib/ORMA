// Quota holds, batch 1 (release-holds lane, 10 December 2026). Walks that passed their screens but were held
// only for the winter quota, which no longer holds walks (owner, 10 Dec 2026: "No quota hold"; RULES.md, Winter
// quota). Re-checked against RULES.md on 10 December 2026 before building. Five walks from four boards:
// - APT Val di Fassa on Outdooractive (screen of 4 Dec, shared notes screen-fassa.md, "Summer, held for quota"):
//   A Pian above Campitello, L'ega te cuna at Penìa and Prà Repe above Pozza. No photo on the line was found
//   (Commons geosearch throttled on 4 and 10 Dec, no Mapillary frame examined), so they are built with their
//   ORMA route map as the picture (owner, 10 Dec 2026: "No photo: publish with the map"). Trentino protected
//   areas (PAT geoservices WFS: ZSC, ZPS, reserves, parks, biotopes, river parks, reserve networks) read on
//   10 Dec along the board lines: no Natura 2000 site, reserve or park; Penìa runs in the Avisio river-park strip.
//   Dropped on the re-check: Moena – Soraga (37926060) and Passo San Pellegrino – Fuciade – Val Fredda
//   (800002926) for variant wording on their pages (an alternative last stretch by the communal road; listed
//   "Alternative" start and descent), and Pozza – Malga Aloch – Garneté (802245814) under the nature rule of
//   5 Dec 2026 (48% asphalt by the board's own count, through Pozza's resort streets past the spa).
// - Alpenregion Tegernsee Schliersee on Outdooractive (screen of 4–5 Dec, screen-tegernsee.md): the Riederstein,
//   held for the quota with its photo ready.
// - Tourismusverband Osttirol on osttirol.com (Lienz lane, second sweep, lienz/NOTES.md): the Friedensweg above
//   Thurn, held for the quota with its photo ready (a named point under 50 m from the line).
// Not built from this lane's other quota groups: the Swiss Viamala / Bellinzona / Moesano passes are live
// (Lüschersee #1790), on the photo sheet for other batches, or fail a later rule (Heinzenberg lakes: one way,
// 25.8 km doubled; Bergalga 371 and Pian Cales: winter routes along a cross-country track; Camperio – Gorda: a
// winter route with no cleared or prepared statement and a sled descent); Anniviers Lac Noir is live and its Mayens
// and botanical walks are sheet rows of another batch; the Bavarian 6 December scout held none for the quota alone.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;
const img = file => ({ local: file, src: `holds-quota-1/img/${file}` });
const BYSA3AT = { licence: 'CC BY-SA 3.0 AT', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en' };
const BYSA4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };

// ---------------------------------------------------------------- APT Val di Fassa
const FASSA = {
  name: 'APT Val di Fassa',
  publisher: 'APT Val di Fassa (on Outdooractive)',
  operator: 'APT Val di Fassa',
  authority: 'Azienda per il Turismo della Val di Fassa',
  portal: 'APT Val di Fassa on Outdooractive',
  tag: 'tourist board',
};
const FASSA_MONTHS = (months, name, id) => ({ months, source: { label: `APT Val di Fassa, ${name} (Outdooractive, periodo consigliato)`, url: OA(id), accessedAt: '2026-12-10' } });
const NATIONAL = c => `Ministero della Salute, Ordinanza 6 agosto 2013 on dog aggression, extended by the Ordinanza of 16 July 2026 (${c} publishes no dog rule)`;
const FASSA_DOG_GUIDE = 'APT Val di Fassa, “In Val di Fassa con il cane” (2025), published by the Comune di Campitello di Fassa';
const PAT = 'Provincia autonoma di Trento, protected-area layers (geoservices.cloud.provincia.tn.it WFS: ZSC, ZPS, provincial and local reserves, parks, biotopes, river parks and reserve networks), read 10 December 2026 along the board’s line';
const NATIONAL_DOGS = c => `${c} publishes no dog rule, so the Italian national rule applies: a lead of at most 1.5 m and a muzzle carried in public places. The APT asks for a lead, distance from livestock, and a lead and muzzle on lifts and buses.`;
const NATIONAL_DOGS_IT = c => `${c} non pubblica regole proprie per i cani, quindi vale la norma nazionale: guinzaglio di al massimo 1,5 m e museruola al seguito nei luoghi pubblici. L’APT chiede il guinzaglio, distanza dal bestiame, e guinzaglio e museruola su impianti e autobus.`;

// ---------------------------------------------------------------- Alpenregion Tegernsee Schliersee
const ATS = {
  portal: 'the Alpenregion Tegernsee Schliersee on Outdooractive',
  publisher: 'Alpenregion Tegernsee Schliersee (on Outdooractive)',
  operator: 'Alpenregion Tegernsee Schliersee',
  authority: 'Alpenregion Tegernsee Schliersee',
  name: 'Alpenregion Tegernsee Schliersee',
  tag: 'tourist board',
  pageLabel: w => `Alpenregion Tegernsee Schliersee on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Alpenregion Tegernsee Schliersee, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Alpenregion Tegernsee Schliersee on Outdooractive, ${w.pageName}`,
};
const BAYJG = 'Bayerisches Jagdgesetz (BayJG) Art. 42 Abs. 1 Nr. 2 and Art. 56 Abs. 2 Nr. 9: a dog chasing game in a hunting ground may be killed by the hunting warden, and letting a dog run free unsupervised in a hunting ground is an offence (gesetze-bayern.de)';
const LFU = 'LfU Bayern protected-area layers (Naturschutzgebiete, Landschaftsschutzgebiete, FFH and SPA sites; WFS, read 4 December 2026), checked along the whole line: none on it';
const TEGERNSEE_RULE = 'Stadt Tegernsee, Satzung of 2002 on the Point (stadt.tegernsee.de): dogs banned from the Point, its lakeshore paths and green areas, far below this walk and not on it; Tegernsee has no lead Verordnung';
const PASTURE = 'Cattle may graze the meadows by the Galaun in summer: keep your dog on a short lead near them, and if cows threaten, let the dog go and move away';
const PASTURE_IT = 'D’estate le mucche possono pascolare sui prati vicino al Galaun: tieni il cane al guinzaglio corto vicino a loro, e se le mucche minacciano lascia andare il cane e allontanati';

// ---------------------------------------------------------------- Tourismusverband Osttirol
const OSTTIROL = {
  portal: 'the Tourismusverband Osttirol on osttirol.com',
  publisher: 'Tourismusverband Osttirol (osttirol.com)',
  operator: 'Osttirol tourist board',
  authority: 'Tourismusverband Osttirol',
  name: 'Osttirol',
  tag: 'tourist board',
  pageLabel: w => `Tourismusverband Osttirol on osttirol.com, “${w.pageName}” (its tour page, with figures and GPX)`,
  guideLabel: w => `Osttirol tourist board, ${w.pageName} (osttirol.com tour)`,
  linkLabel: w => `Osttirol on osttirol.com, ${w.pageName}`,
};
const otPage = slug => `https://www.osttirol.com/aktiv-outdoor/wandern/detail/${slug}`;
const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const LEAD = 'Keep your dog on a lead for the whole walk and carry a muzzle: ';
const LEAD_IT = 'Tieni il cane al guinzaglio per tutto il percorso e porta la museruola: ';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];
const NO_ORDER = c => `${c}: no commune lead or muzzle order found in RIS (Gemeinderecht, authentic municipal law: only the dog-tax Verordnungen) or online (checked 10 December 2026); Tyrolean law applies`;

const walks = [
  // ------------------------------------------------------------ Fassa: A Pian (Campitello)
  {
    id: 'fassa-campitello-pian',
    source: FASSA,
    page: OA(38063049),
    name: 'Pian above Campitello',
    slug: 'pian-campitello-di-fassa',
    gloss: 'a loop from Campitello di Fassa up the steep Via Crucis path to the old Ladin hamlet of Pian, on the path towards the Val Duron, down the forest road “Borest” and across the meadows of Cherpei back to the village',
    pageName: 'A Pian, nel solco della cultura dei Ladini',
    loop: true,
    quote: 'Distanza 5,4 km · Durata 1:55 h · Salita 289 m · Discesa 288 m · Difficoltà T1 Facile · “Pian profuma di pane caldo e di cultura ladina d’altri tempi.”',
    area: 'Campitello di Fassa – Via Crucis – Pian – Borest – Crousc – Cherpei – Campitello',
    km1: 5.4,
    distance: 5.4,
    elevation: 289,
    hours: '1.92',
    season: FASSA_MONTHS([5, 6, 7, 8, 9, 10], 'A Pian, nel solco della cultura dei Ladini', 38063049),
    comment: 'Commune: Campitello di Fassa, which publishes no dog rule, so the national rule applies (lead of at most 1.5 m and a muzzle carried in public places); the APT asks for dogs on a lead. No Natura 2000 site, reserve or park on the line (PAT protected-area layers, read 10 Dec 2026). Roads: 30 m on the SS48 in the village; lanes 19%; the board counts 16% asphalt, the rest forest road and path. Grade T1 Facile on the page; no T2 on the line. Board months May–October (the winter quota no longer holds summer walks, owner 10 Dec 2026). The line passes the old station of the Col Rodella chairlift; no lift is used. The page has no Stato line, closure or condition notice (read 10 Dec 2026).',
    startLabel: 'Campitello di Fassa, the tourist office, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the tourist office in Campitello di Fassa, where APT Val di Fassa starts the walk.',
      sequence: 'Go to the square and take Strèda dò Ruf. Where Strèda de Salin meets Strèda Sènc Felip e Giacum, climb the steps on the right (the old station of the Col Rodella chairlift). Keep right at the wayside shrine to the Virgin and climb the steep path lined with the chapels of the Via Crucis to Pian. Head north on the path towards the Val Duron; after about 1 km you meet the road up from Campitello. Follow it a short way downhill, then take the forest road “Borest” on the right, which climbs evenly for 2 km. At the junction at “Crousc” turn left, leave the wood and cross the wide meadows of “Cherpei” diagonally. At the first houses on Strèda de Col da Faé follow Strèda de Morandin back into the village.',
      switches: 'Strèda dò Ruf; the steps by the old chairlift station; right at the shrine; the Via Crucis path up to Pian; north on the path towards the Val Duron; a short way down the road, then right onto the forest road “Borest”; left at Crousc; across the Cherpei meadows; Strèda de Col da Faé and Strèda de Morandin back into Campitello.',
    },
    routeNumbers: 'From Campitello di Fassa up the Via Crucis path to Pian, the path towards the Val Duron, the forest road “Borest” to Crousc and the Cherpei meadows back to the village, as APT Val di Fassa describes walk no. 60.',
    shapeNote: 'A loop, as APT Val di Fassa draws it: up to Pian by the Via Crucis, round by the forest road and back over the meadows (5.4 km, 289 m of climb, 1:55 h).',
    elevationText: 'Official: 5.4 km loop, 289 m up and 288 m down, 1:55 h, T1 Facile, between 1,424 m and 1,712 m (APT Val di Fassa on Outdooractive).',
    photo: null,
    photoWanted: 'the Via Crucis path or the hay barns of Pian, the forest road “Borest” or the Cherpei meadows above Campitello (no Commons or Mapillary photo on the line found)',
    shade: 50,
    heat: 'low',
    hazards: [
      'The Via Crucis path up to Pian is short but steep: the board recommends trekking poles; take it slowly with older dogs',
      'A short stretch follows the road up from Campitello before the forest road: keep your dog on a short lead there',
      'Cows may graze the Cherpei meadows in summer: keep your dog close and give the herds room',
    ],
    terrainType: 'Steep path, forest road and meadow paths',
    shadeDesc: 'Half shaded: the forest road “Borest” runs in the wood of the Ponjin; the Via Crucis, Pian and the Cherpei meadows are open.',
    terrainDesc: 'A short loop above Campitello to Pian, an old Ladin hamlet of hay barns (“tobiè”), painted houses and old bread ovens, on volcanic rocks from the earliest days of the Val di Fassa, then round through the wood and back across wide meadows with views over the village and the Sella and Sassolungo.',
    waterDesc: 'The board notes several fountains along the way; there is nowhere to eat on the route itself. Carry water and a bowl for your dog.',
    dogNotes: NATIONAL_DOGS('Campitello di Fassa'),
    tips: 'Start at the tourist office in Campitello di Fassa: a 5.4 km loop with 289 m of climb, about 1 h 55. The board lists it from May to October and recommends trekking poles for the steep Via Crucis.',
    desc: 'A short loop from Campitello di Fassa up the steep Via Crucis to the old Ladin hamlet of Pian, round by the forest road and back over the Cherpei meadows. 5.4 km, about 2 h.',
    sources: [NATIONAL('Campitello di Fassa'), FASSA_DOG_GUIDE, PAT],
    links: [],
    line: { km: 5.4, ascent: 289, time: '1:55', guide: OA(38063049) },
    itName: 'A Pian sopra Campitello',
    it: {
      gloss: 'un anello da Campitello di Fassa su per il ripido sentiero della Via Crucis fino all’antico borgo ladino di Pian, sul sentiero verso la Val Duron, giù per la strada forestale “Borest” e attraverso i prati di Cherpei di nuovo in paese',
      desc: 'Un breve anello da Campitello di Fassa su per la ripida Via Crucis fino all’antico borgo ladino di Pian, intorno per la strada forestale e ritorno sui prati di Cherpei. 5,4 km, circa 2 h.',
      tips: 'Parti dall’ufficio turistico di Campitello di Fassa: un anello di 5,4 km con 289 m di dislivello, circa 1 h 55. L’APT lo indica da maggio a ottobre e consiglia i bastoncini per la ripida Via Crucis.',
      terrainType: 'Sentiero ripido, strada forestale e sentieri nei prati',
      shadeDesc: 'A metà all’ombra: la strada forestale “Borest” corre nel bosco del Ponjin; la Via Crucis, Pian e i prati di Cherpei sono aperti.',
      terrainDesc: 'Un breve anello sopra Campitello fino a Pian, un antico borgo ladino di fienili (“tobiè”), case dipinte e vecchi forni del pane, su rocce vulcaniche dei primi tempi della Val di Fassa, poi intorno nel bosco e ritorno su ampi prati con vista sul paese, sul Sella e sul Sassolungo.',
      waterDesc: 'L’APT segnala diverse fontane lungo il percorso; sul tragitto non ci sono punti di ristoro. Porta acqua e una ciotola per il cane.',
      dogNotes: NATIONAL_DOGS_IT('Campitello di Fassa'),
      startLabel: 'Campitello di Fassa, l’ufficio turistico, la partenza indicata',
      start: 'Parti dall’ufficio turistico di Campitello di Fassa, dove l’APT Val di Fassa fa partire la passeggiata.',
      sequence: 'Raggiungi la piazza e prendi Strèda dò Ruf. Alla confluenza di Strèda de Salin e Strèda Sènc Felip e Giacum, sali la gradinata sul lato destro (l’ex stazione della seggiovia per il Col Rodella). Davanti al capitello mariano tieni la destra e sali il ripido sentiero con le cappelle della Via Crucis fino a Pian. Punta verso nord sul sentiero per la Val Duron; dopo circa 1 km incontri la strada che sale da Campitello. Percorrine un breve tratto in discesa, poi prendi a destra la strada forestale “Borest”, che sale con pendenza regolare per 2 km. Al bivio in località “Crousc” piega a sinistra, esci dal bosco e attraversa in diagonale gli ampi prati di “Cherpei”. Alle prime case in Strèda de Col da Faé segui Strèda de Morandin per rientrare in paese.',
      switches: 'Strèda dò Ruf; la gradinata presso l’ex stazione della seggiovia; a destra al capitello; il sentiero della Via Crucis fino a Pian; verso nord sul sentiero per la Val Duron; un breve tratto di strada in discesa, poi a destra sulla forestale “Borest”; a sinistra a Crousc; attraverso i prati di Cherpei; Strèda de Col da Faé e Strèda de Morandin fino a Campitello.',
      hazards: [
        'Il sentiero della Via Crucis fino a Pian è breve ma ripido: l’APT consiglia i bastoncini; vai piano con i cani anziani',
        'Un breve tratto segue la strada che sale da Campitello prima della forestale: lì tieni il cane al guinzaglio corto',
        'D’estate sui prati di Cherpei possono pascolare le mucche: tieni il cane vicino e lascia spazio alle mandrie',
      ],
    },
  },
  // ------------------------------------------------------------ Fassa: L'ega te cuna (Penìa)
  {
    id: 'fassa-penia-ega-te-cuna',
    source: FASSA,
    page: OA(63963436),
    name: 'L’ega te cuna water trail at Penìa',
    slug: 'ega-te-cuna-penia-canazei',
    gloss: 'a nature trail with 13 stations along the Avisio in the wood of Penìa, from the Hotel Villa Rosella over a wooden bridge and on path 605 by the stream to the old Venetian sawmill “La Sia”, and back the same way',
    pageName: 'L’ega te cuna (Sèn Jan)',
    loop: true,
    shape: 'out-and-back',
    quote: 'Distanza 3,2 km · Durata 0:50 h · Salita 61 m · Discesa 61 m · Difficoltà T1 Facile · “L’ega te cuna, in ladino l’acqua nella culla, è un percorso didattico in 13 tappe nel bosco di Penìa”',
    area: 'Penìa di Canazei – path 605 along the Avisio – La Sia sawmill (Canazei)',
    km1: 3.2,
    distance: 3.2,
    elevation: 61,
    hours: '0.83',
    season: FASSA_MONTHS([4, 5, 6, 7, 8, 9, 10], 'L’ega te cuna', 63963436),
    comment: 'Commune: Canazei, which publishes no dog rule, so the national rule applies (lead of at most 1.5 m and a muzzle carried in public places); the APT asks for dogs on a lead. No Natura 2000 site, reserve or park on the line; most of it runs in the Avisio river-park strip of the provincial layers, which sets no dog rule (PAT protected-area layers, read 10 Dec 2026). Roads: 60 m on the SS641 at Penìa; lanes 12%; the rest path 605 and gravel lane. Grade T1 Facile on the page; no T2 on the line. Out and back on the same path, as the board draws it (its 3.2 km is the round trip); the page’s other ways (the pavement of the main road back, a start from the Alba playground, the summer road train from Canazei) are a different way back and a start option, not part of the walk. Board months April–October (no quota hold, owner 10 Dec 2026). No Stato line, closure or condition notice on the page (read 10 Dec 2026).',
    startLabel: 'Penìa di Canazei, by the Hotel Villa Rosella, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Hotel Villa Rosella in Penìa, above Canazei, where APT Val di Fassa starts the trail.',
      sequence: 'Take the gravel avenue beside the hotel’s large garden, cross a wooden bridge to the other bank and follow path 605 into the wood, close beside the Avisio, with gentle ups and downs. After about a kilometre, at a small clearing, a short fenced zigzag on the left leads down to the bank. Carry on north, cross the footbridges over the stream with care and climb the far bank onto a wide grassy flat. Past the playground is “La Sia”, the old Venetian sawmill, a branch of the Museo Ladino di Fassa. Come back the same way.',
      switches: 'The gravel avenue by the Hotel Villa Rosella; the wooden bridge; path 605 along the Avisio; the footbridges; the grassy flat and the playground; La Sia sawmill; back the same way.',
    },
    routeNumbers: 'From the Hotel Villa Rosella in Penìa over the wooden bridge and along the Avisio on path 605 to the La Sia sawmill, and back the same way, as APT Val di Fassa describes its water trail.',
    shapeNote: 'There and back on the same path, as APT Val di Fassa draws it: 3.2 km in all, 61 m of climb, 0:50 h.',
    elevationText: 'Official: 3.2 km there and back, 61 m up and down, 0:50 h, T1 Facile, between 1,485 m and 1,533 m (APT Val di Fassa on Outdooractive).',
    photo: null,
    photoWanted: 'path 605 by the Avisio in the wood of Penìa, one of the trail’s panels, the footbridges or the La Sia sawmill (no Commons or Mapillary photo on the line found)',
    shade: 65,
    heat: 'low',
    hazards: [
      'The trail runs right beside the Avisio, a fast mountain stream, and crosses it on footbridges: keep your dog on its lead near the water, especially after rain or snowmelt',
      'The start at Penìa and the end at La Sia are by the main road to the Fedaia pass: keep your dog on a short lead there',
    ],
    terrainType: 'Woodland path by a stream and gravel lane',
    shadeDesc: 'Mostly shaded: path 605 runs in the wood beside the Avisio; the grassy flat by La Sia is open.',
    terrainDesc: 'A short, almost level nature trail at the head of the Val di Fassa, in the wood of Penìa below the Marmolada, with 13 panels and games on the water cycle, the life of the stream and its Ladin legends, to La Sia, an old water-powered Venetian sawmill that belongs to the Museo Ladino.',
    waterDesc: 'The Avisio runs beside the whole trail: let your dog drink only where the bank is gentle and the current slow. There is nowhere to eat on the way; carry water and a bowl.',
    dogNotes: NATIONAL_DOGS('Canazei'),
    tips: 'Start at the Hotel Villa Rosella in Penìa: 3.2 km there and back with 61 m of climb, about 50 minutes. The board lists it from April to October; fine with a child carrier, not a pushchair.',
    desc: 'A short nature trail along the Avisio in the wood of Penìa, below the Marmolada, with 13 panels on the water cycle, to the old Venetian sawmill La Sia and back. 3.2 km, about 50 minutes.',
    sources: [NATIONAL('Canazei'), FASSA_DOG_GUIDE, PAT],
    links: [],
    line: { km: 3.2, ascent: 61, time: '0:50', guide: OA(63963436), thereAndBack: false },
    itName: 'L’ega te cuna a Penìa',
    it: {
      gloss: 'un percorso didattico in 13 tappe lungo l’Avisio nel bosco di Penìa, dall’Hotel Villa Rosella oltre un ponte di legno e sul sentiero 605 accanto al torrente fino all’antica segheria veneziana “La Sia”, e ritorno per la stessa via',
      desc: 'Un breve percorso didattico lungo l’Avisio nel bosco di Penìa, sotto la Marmolada, con 13 pannelli sul ciclo dell’acqua, fino all’antica segheria veneziana La Sia e ritorno. 3,2 km, circa 50 minuti.',
      tips: 'Parti dall’Hotel Villa Rosella a Penìa: 3,2 km andata e ritorno con 61 m di dislivello, circa 50 minuti. L’APT lo indica da aprile a ottobre; adatto allo zaino porta bimbo, non al passeggino.',
      terrainType: 'Sentiero nel bosco lungo il torrente e stradina sterrata',
      shadeDesc: 'Quasi tutto all’ombra: il sentiero 605 corre nel bosco accanto all’Avisio; il pianoro erboso presso La Sia è aperto.',
      terrainDesc: 'Un breve percorso didattico quasi pianeggiante in testa alla Val di Fassa, nel bosco di Penìa sotto la Marmolada, con 13 pannelli e giochi sul ciclo dell’acqua, sulla vita del torrente e sulle sue leggende ladine, fino a La Sia, un’antica segheria veneziana ad acqua che fa parte del Museo Ladino.',
      waterDesc: 'L’Avisio scorre accanto a tutto il percorso: fai bere il cane solo dove la riva è dolce e la corrente lenta. Lungo il percorso non ci sono punti di ristoro; porta acqua e una ciotola.',
      dogNotes: NATIONAL_DOGS_IT('Canazei'),
      startLabel: 'Penìa di Canazei, presso l’Hotel Villa Rosella, la partenza indicata',
      start: 'Parti dall’Hotel Villa Rosella a Penìa, sopra Canazei, dove l’APT Val di Fassa fa partire il percorso.',
      sequence: 'Imbocca il viale sterrato accanto all’ampio giardino dell’hotel, attraversa un ponte di legno sull’altra riva e segui il sentiero 605 nel bosco, vicino all’Avisio, con dolci saliscendi. Dopo circa un chilometro, in una piccola radura, una breve serpentina con staccionata a sinistra scende fino alla sponda. Prosegui verso nord, supera con attenzione le passerelle sul torrente e risali l’argine opposto su un ampio pianoro erboso. Oltre il parco giochi c’è “La Sia”, l’antica segheria veneziana, sezione del Museo Ladino di Fassa. Torna per la stessa via.',
      switches: 'Il viale sterrato presso l’Hotel Villa Rosella; il ponte di legno; il sentiero 605 lungo l’Avisio; le passerelle; il pianoro erboso e il parco giochi; la segheria La Sia; ritorno per la stessa via.',
      hazards: [
        'Il sentiero corre proprio accanto all’Avisio, un torrente di montagna veloce, e lo attraversa su passerelle: tieni il cane al guinzaglio vicino all’acqua, soprattutto dopo la pioggia o il disgelo',
        'La partenza a Penìa e la meta a La Sia sono vicine alla strada principale per il passo Fedaia: lì tieni il cane al guinzaglio corto',
      ],
    },
  },
  // ------------------------------------------------------------ Fassa: Prà Repe (Pozza – Pera)
  {
    id: 'fassa-pozza-pra-repe',
    source: FASSA,
    page: OA(802245755),
    name: 'Prà Repe, the hidden meadow above Pera',
    slug: 'pra-repe-pozza-pera-di-fassa',
    gloss: 'a loop from Pozza di Fassa up the meadows on path 534/B to the panoramic Sora i Pré path, by steep zigzags through the wood to Prà Repe, the hidden meadow above Pera, down on path 543 to Pera and back along the Avisio and the Ruf de Sèn Nicolò',
    pageName: 'Alla ricerca del “Prato nascosto”',
    loop: true,
    quote: 'Distanza 4,6 km · Durata 1:45 h · Salita 253 m · Discesa 253 m · Difficoltà Facile · “Prà Repe, il prato nascosto, in mezzo al bosco, proprio sopra l’abitato di Pera”',
    area: 'Pozza – Sora i Pré – Prà Repe – Pera de Sot – Avisio – Pozza (San Giovanni di Fassa / Sèn Jan)',
    km1: 4.6,
    distance: 4.6,
    elevation: 253,
    hours: '1.75',
    season: FASSA_MONTHS([5, 6, 7, 8, 9, 10, 11], 'Alla ricerca del “Prato nascosto”', 802245755),
    comment: 'Commune: San Giovanni di Fassa / Sèn Jan, which publishes no dog rule, so the national rule applies (lead of at most 1.5 m and a muzzle carried in public places); the APT asks for dogs on a lead. No Natura 2000 site, reserve or park on the line; a stretch by the Avisio is in the river-park strip of the provincial layers, which sets no dog rule (PAT protected-area layers, read 10 Dec 2026). Roads: 70 m of tertiary and primary road, crossings in Pozza and Pera; lanes 20%; the board counts 24% asphalt (the village streets at the start and through Pera), the rest dirt road and path: mostly in nature (rule of 5 Dec 2026). 45% of the line is on live walks, under the 70% duplicate bar. Grade Facile; no T2 on the line. Board months May–November (no quota hold, owner 10 Dec 2026). No Stato line, closure or condition notice on the page (read 10 Dec 2026).',
    startLabel: 'Pozza di Fassa, the town-hall square, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the town-hall square in Pozza di Fassa, where APT Val di Fassa starts walk no. 45.',
      sequence: 'Cross the bridge on the left-hand pavement, turn left again and cross the main road. Climb Strada de Chieva between the houses for about 200 m, then carry on up the dirt lane (waymark 534/B) over the meadows above Pozza to the edge of the wood and the panoramic Sora i Pré path from Vigo to Pera. Turn left and climb by a few steep, narrow zigzags up the wooded slope, past a gully of loose ground, to a grassy clearing with a fine view of the village: this is Prà Repe. Cross the whole meadow and take the short cut on the right down to path 543, which drops down the slope, crossing the forest road a couple of times, to the top of Pera de Sot. Follow Strada de Tita Piaz, cross the main road and turn left onto Strada Jumela beside the Avisio. Cross the bridge, turn right past the Piciocaa playground and keep to the white lane through the meadows of Ciancoal. At the fork just before Fraine take the gravel path on the left beside the river for about 1 km to a small lake, cross the footbridge over the Ruf de Sèn Nicolò and follow the Promeda Enlongia Ruf back to the start.',
      switches: 'Strada de Chieva and waymark 534/B up the meadows; left on the Sora i Pré path; steep zigzags to Prà Repe; across the meadow and right on the short cut to path 543; down to Pera de Sot; Strada de Tita Piaz and Strada Jumela by the Avisio; over the bridge and right past the Piciocaa playground; left on the river path at Fraine; the footbridge over the Ruf de Sèn Nicolò; the Promeda Enlongia Ruf back to Pozza.',
    },
    routeNumbers: 'From Pozza on 534/B to the Sora i Pré path, up to Prà Repe, down on path 543 to Pera and back along the Avisio and the Ruf de Sèn Nicolò, as APT Val di Fassa describes walk no. 45.',
    shapeNote: 'A loop, as APT Val di Fassa draws it: up over the meadows and through the wood to Prà Repe, down to Pera and back along the river (4.6 km, 253 m of climb, 1:45 h).',
    elevationText: 'Official: 4.6 km loop, 253 m up and down, 1:45 h, Facile, between 1,303 m and 1,556 m (APT Val di Fassa on Outdooractive).',
    photo: null,
    photoWanted: 'the meadow of Prà Repe, the Sora i Pré path above Pozza or the river path by the Avisio between Pera and Pozza (no Commons or Mapillary photo on the line found)',
    shade: 45,
    heat: 'moderate',
    hazards: [
      'The zigzags up to Prà Repe are steep and narrow and pass a gully of loose ground: the board recommends trekking poles; keep your dog close',
      'The walk crosses the main road of the valley twice, in Pozza and in Pera: keep your dog on a short lead there',
    ],
    terrainType: 'Dirt lanes, woodland path and riverside path',
    shadeDesc: 'Half shaded: the climb to Prà Repe and the descent to Pera are in the wood; the meadows above Pozza and the riverside path are open.',
    terrainDesc: 'A short loop on the slope above Pozza and Pera, under the cliffs of the Larsech and facing the Monzoni, to Prà Repe, a hidden meadow in the wood where the Ladin historian Frumenzio Ghetta placed an ancient Rhaetian settlement, past fields once sown with barley, rye and potatoes, and back along the Avisio.',
    waterDesc: 'The Avisio and the Ruf de Sèn Nicolò run beside the way back, with a small lake near the end. Carry water and a bowl for the climb.',
    dogNotes: NATIONAL_DOGS('San Giovanni di Fassa'),
    tips: 'Start at the town-hall square in Pozza di Fassa: a 4.6 km loop with 253 m of climb, about 1 h 45. The board lists it from May to November and recommends trekking poles; take a blanket and a snack for the meadow.',
    desc: 'A short loop from Pozza di Fassa up through the wood to Prà Repe, a hidden meadow above Pera facing the Monzoni, and back along the Avisio. 4.6 km, about 1 h 45.',
    sources: [NATIONAL('San Giovanni di Fassa'), FASSA_DOG_GUIDE, PAT],
    links: [],
    line: { km: 4.6, ascent: 253, time: '1:45', guide: OA(802245755) },
    itName: 'Alla ricerca del Prà Repe sopra Pera',
    it: {
      gloss: 'un anello da Pozza di Fassa su per i prati sul segnavia 534/B fino al sentiero panoramico di Sora i Pré, per ripidi tornanti nel bosco fino a Prà Repe, il prato nascosto sopra Pera, giù per il sentiero 543 fino a Pera e ritorno lungo l’Avisio e il Ruf de Sèn Nicolò',
      desc: 'Un breve anello da Pozza di Fassa su nel bosco fino a Prà Repe, un prato nascosto sopra Pera di fronte ai Monzoni, e ritorno lungo l’Avisio. 4,6 km, circa 1 h 45.',
      tips: 'Parti dalla piazza del municipio di Pozza di Fassa: un anello di 4,6 km con 253 m di dislivello, circa 1 h 45. L’APT lo indica da maggio a novembre e consiglia i bastoncini; porta una coperta e una merenda per il prato.',
      terrainType: 'Stradine sterrate, sentiero nel bosco e sentiero lungo il fiume',
      shadeDesc: 'A metà all’ombra: la salita a Prà Repe e la discesa a Pera sono nel bosco; i prati sopra Pozza e il sentiero lungo il fiume sono aperti.',
      terrainDesc: 'Un breve anello sul versante sopra Pozza e Pera, sotto i Dirupi del Larsech e di fronte ai Monzoni, fino a Prà Repe, un prato nascosto nel bosco dove lo storico ladino padre Frumenzio Ghetta collocava un antico insediamento retico, oltre campi un tempo coltivati a orzo, segale e patate, e ritorno lungo l’Avisio.',
      waterDesc: 'L’Avisio e il Ruf de Sèn Nicolò scorrono accanto al ritorno, con un laghetto verso la fine. Porta acqua e una ciotola per la salita.',
      dogNotes: NATIONAL_DOGS_IT('San Giovanni di Fassa'),
      startLabel: 'Pozza di Fassa, piazza del municipio, la partenza indicata',
      start: 'Parti dalla piazza del municipio di Pozza di Fassa, dove l’APT Val di Fassa fa partire la passeggiata n. 45.',
      sequence: 'Oltrepassa il ponte sul marciapiede di sinistra, svolta di nuovo a sinistra e attraversa la strada principale. Risali per circa 200 m Strada de Chieva tra le case, poi prosegui sulla stradina sterrata (segnavia 534/B) sui prati sopra Pozza fino al limite del bosco e al sentiero panoramico di Sora i Pré, da Vigo a Pera. Vai a sinistra e sali con alcuni ripidi e stretti tornanti per il fianco boscoso, oltre un canalone franoso, fino a una radura erbosa con una bella vista sul paese: è Prà Repe. Attraversa tutto il prato e prendi la scorciatoia a destra che scende sul sentiero 543, che cala per il pendio intersecando un paio di volte la strada forestale fino a monte di Pera de Sot. Segui Strada de Tita Piaz, attraversa la strada principale e svolta a sinistra su Strada Jumela lungo l’Avisio. Oltrepassa il ponte, gira a destra oltre il parco giochi di Piciocaa e resta sulla stradina bianca tra i prati di Ciancoal. Al bivio poco prima di Fraine prendi a sinistra il vialetto sterrato lungo il fiume per circa 1 km fino a un laghetto, supera la passerella sul Ruf de Sèn Nicolò e segui la Promeda Enlongia Ruf fino alla partenza.',
      switches: 'Strada de Chieva e segnavia 534/B sui prati; a sinistra sul sentiero di Sora i Pré; ripidi tornanti fino a Prà Repe; attraverso il prato e a destra sulla scorciatoia fino al sentiero 543; giù fino a Pera de Sot; Strada de Tita Piaz e Strada Jumela lungo l’Avisio; oltre il ponte e a destra oltre il parco giochi di Piciocaa; a sinistra sul sentiero lungo il fiume a Fraine; la passerella sul Ruf de Sèn Nicolò; la Promeda Enlongia Ruf fino a Pozza.',
      hazards: [
        'I tornanti verso Prà Repe sono ripidi e stretti e passano un canalone franoso: l’APT consiglia i bastoncini; tieni il cane vicino',
        'Il percorso attraversa due volte la strada principale della valle, a Pozza e a Pera: lì tieni il cane al guinzaglio corto',
      ],
    },
  },
  // ------------------------------------------------------------ Tegernsee: Riederstein
  {
    id: 'tegernsee-riederstein',
    source: ATS,
    page: 'https://www.outdooractive.com/de/r/1379455',
    name: 'Riederstein chapel and the Galaun from Tegernsee',
    slug: 'riederstein-galaun-tegernsee',
    gloss: 'a loop from the Prinzenweg car park in the Alpbachtal in Tegernsee up path 686 and the forest road to the Berggasthaus Galaun, up the Stations of the Cross to the chapel on the Riederstein rock, and steeply down towards Rottach-Egern and back along the Leeberg high path above the lake',
    pageName: 'Riederstein',
    loop: true,
    quote: 'Wanderung · Mittel · Strecke 8,5 km · Dauer 3:15 h · Aufstieg 472 hm · Abstieg 468 hm · Beste Jahreszeit Apr–Okt · “Auch an heißen Tagen zu empfehlen, da der Großteil des Weges durch den Wald führt.”',
    area: 'Tegernsee – Alpbachtal – Galaun – Riederstein – Leeberg (Tegernseer Tal)',
    km1: 8.5,
    distance: 8.5,
    elevation: 472,
    hours: '3.25',
    season: { months: [4, 5, 6, 7, 8, 9, 10], source: { label: 'Alpenregion Tegernsee Schliersee, Riederstein (Outdooractive, best season)', url: 'https://www.outdooractive.com/de/r/1379455', accessedAt: '2026-12-10' } },
    comment: 'Commune: Tegernsee (no lead Verordnung; its 2002 Satzung bans dogs only from the Point and its lakeshore paths, far below the walk; communes checked along the line in the screen of 4–5 Dec 2026). No protected area on the line (LfU Bayern layers). Roads: none tertiary or bigger; lanes 15% (the board counts 24% asphalt: the Prinzenweg and the Leeberg lanes back into the Alpbachtal); the rest forest road and path. OSM marks 2.6 km as T2 (mountain_hiking): the Stations of the Cross to the chapel and the steep descent towards Rottach-Egern: caution line. The board says the walk cannot be done under a closed snow cover and lists April to October; built with those months (no quota hold, owner 10 Dec 2026). Held on 5 Dec only for the quota (screen-tegernsee.md); the built Baumgartenschneid walk shares the Galaun stretch, well under the 70% duplicate bar. No closure or condition notice on the page (read 10 Dec 2026).',
    startLabel: 'Prinzenweg walkers’ car park (Alpbachtal), Tegernsee',
    guidance: {
      mode: 'numbered',
      start: 'Start at the paid walkers’ car park Prinzenweg below the Schießstätte in the Alpbachtal in Tegernsee, a few minutes from Tegernsee station, where the Alpenregion Tegernsee Schliersee starts the walk.',
      sequence: 'Walk a little way up the Alpbachtal and take the stepped path on the right; then keep left (path 686). At the next junction the path turns left again, and after a few minutes right. Follow the forest road towards the Berggasthaus Galaun, through the wood, level at first and then steeper after the fork where you keep right. After a long left-hand bend you reach the Berggasthaus Galaun. A few metres behind the inn the Stations of the Cross begin, mostly on wooden steps, up to the chapel on the Riederstein, with its view over the Tegernsee. On the way back a small loop soon brings you to the Galaun again. From the inn the path goes steeply down towards Rottach-Egern and then, about 100 m above the lake, along the Leeberg high path back to Tegernsee (path 686, later 510 to the start).',
      switches: 'Up the Alpbachtal and right on the stepped path; left on path 686; left, then right; the forest road to the Galaun, keeping right at the fork; the Stations of the Cross to the Riederstein chapel; the small loop back to the Galaun; steeply down towards Rottach-Egern; the Leeberg high path (686, then 510) back to the car park.',
    },
    routeNumbers: 'Path 686 and the forest road from the Alpbachtal to the Berggasthaus Galaun, the Stations of the Cross to the Riederstein chapel, then down towards Rottach-Egern and the Leeberg high path on 686 and 510 back to Tegernsee, as the Alpenregion Tegernsee Schliersee describes it.',
    shapeNote: 'A loop, as the board draws it: up through the wood to the Galaun and the Riederstein, down towards Rottach-Egern and back along the Leeberg high path above the lake (8.5 km, 472 m of climb, 3:15 h).',
    elevationText: 'Official: 8.5 km, 472 m up and 468 m down, 3:15 h, Mittel, between 783 m and 1,207 m at the Riederstein (Alpenregion Tegernsee Schliersee on Outdooractive).',
    photo: {
      platform: 'commons',
      file: 'Riedersteinkapelle vom Berggasthaus Riederstein am Galaun aus 2024-05-20.jpg',
      ...img('tegernsee-riederstein-chapel.jpg'),
      creator: 'Strubbl',
      ...BYSA4,
      date: '20 May 2024',
      distance: 0,
      credit: 'The Riederstein chapel on its rock, seen from the Berggasthaus Galaun on the walk, in May',
      alt: 'A small white chapel with a pointed spire on top of a steep grey rock pinnacle rising out of a fresh green forest, under a blue sky',
    },
    shade: 75,
    heat: 'low',
    hazards: [
      'The Stations of the Cross to the chapel are a steep path, mostly on wooden steps, and the descent towards Rottach-Egern is steep too (T2, about 2.6 km): take them slowly with your dog on a short lead',
      'The Riederstein chapel stands on a rock pinnacle high above the lake: keep your dog close at the top',
      PASTURE,
    ],
    terrainType: 'Forest road, mountain path, wooden steps and lanes',
    shadeDesc: 'Mostly shaded: the board recommends it for hot days, as most of the way runs through the wood; the Galaun and the Leeberg path have open views.',
    terrainDesc: 'A loop above Tegernsee to the Berggasthaus Galaun and the Riederstein, a limestone needle crowned by a small chapel high above the Tegernsee, reached by the Stations of the Cross, with a wide view over the lake and the mountains, and a return along the Leeberg high path about 100 m above the lake.',
    waterDesc: 'The Berggasthaus Galaun on the way, and the Schießstätte inn by the start, when open. Bring water and a bowl: there is little water on the climb.',
    dogNotes: 'Tegernsee has no lead ordinance of its own; its only dog ban covers the Point and its lakeshore paths, far below this walk',
    tips: 'Start at the Prinzenweg walkers’ car park in the Alpbachtal, a few minutes from Tegernsee station: 8.5 km with 472 m of climb, about 3 h 15. The board lists it from April to October; it cannot be walked under a closed snow cover.',
    desc: 'A loop from Tegernsee through the wood to the Galaun and up the Stations of the Cross to the chapel on the Riederstein rock, with a wide view over the lake, and back along the Leeberg high path. 8.5 km, about 3 h 15.',
    sources: [TEGERNSEE_RULE, LFU, BAYJG],
    links: [],
    line: { km: 8.5, ascent: 472, time: '3:15', guide: 'https://www.outdooractive.com/de/r/1379455' },
    itName: 'La cappella del Riederstein e il Galaun da Tegernsee',
    it: {
      gloss: 'un anello dal parcheggio Prinzenweg nell’Alpbachtal a Tegernsee su per il sentiero 686 e la strada forestale fino al Berggasthaus Galaun, su per la Via Crucis fino alla cappella sulla rupe del Riederstein, e ripido giù verso Rottach-Egern con ritorno lungo il sentiero alto del Leeberg sopra il lago',
      desc: 'Un anello da Tegernsee nel bosco fino al Galaun e su per la Via Crucis fino alla cappella sulla rupe del Riederstein, con un’ampia vista sul lago, e ritorno lungo il sentiero alto del Leeberg. 8,5 km, circa 3 h 15.',
      tips: 'Parti dal parcheggio per escursionisti Prinzenweg nell’Alpbachtal, a pochi minuti dalla stazione di Tegernsee: 8,5 km con 472 m di dislivello, circa 3 h 15. L’ente turistico lo indica da aprile a ottobre; con il manto nevoso chiuso non è percorribile.',
      terrainType: 'Strada forestale, sentiero di montagna, gradini di legno e stradine',
      shadeDesc: 'Quasi tutto all’ombra: l’ente turistico lo consiglia per le giornate calde, perché gran parte del percorso è nel bosco; il Galaun e il sentiero del Leeberg hanno viste aperte.',
      terrainDesc: 'Un anello sopra Tegernsee fino al Berggasthaus Galaun e al Riederstein, un ago di calcare coronato da una piccola cappella alto sopra il Tegernsee, raggiunto per la Via Crucis, con un’ampia vista sul lago e sulle montagne, e il ritorno lungo il sentiero alto del Leeberg, circa 100 m sopra il lago.',
      waterDesc: 'Il Berggasthaus Galaun lungo il percorso e la locanda Schießstätte vicino alla partenza, quando sono aperti. Porta acqua e una ciotola: in salita c’è poca acqua.',
      dogNotes: 'Tegernsee non ha un’ordinanza propria sul guinzaglio; il suo unico divieto per i cani riguarda la Point e i suoi sentieri lungo il lago, molto più in basso di questo percorso',
      startLabel: 'Parcheggio per escursionisti Prinzenweg (Alpbachtal), Tegernsee',
      alt: 'Una piccola cappella bianca con un campanile a punta in cima a un ripido pinnacolo di roccia grigia che sorge da un bosco verde chiaro, sotto il cielo azzurro',
      credit: 'La cappella del Riederstein sulla sua rupe, vista dal Berggasthaus Galaun lungo il percorso, a maggio',
      start: 'Parti dal parcheggio a pagamento per escursionisti Prinzenweg sotto la Schießstätte nell’Alpbachtal a Tegernsee, a pochi minuti dalla stazione di Tegernsee, dove l’Alpenregion Tegernsee Schliersee fa partire l’escursione.',
      sequence: 'Sali un tratto lungo l’Alpbachtal e prendi a destra il sentiero a gradini; poi tieni la sinistra (sentiero 686). Al bivio successivo il sentiero gira di nuovo a sinistra, e dopo pochi minuti a destra. Segui la strada forestale verso il Berggasthaus Galaun, nel bosco, prima in piano e poi più ripida dopo il bivio dove tieni la destra. Dopo un’ampia curva a sinistra arrivi al Berggasthaus Galaun. Pochi metri dietro la locanda comincia la Via Crucis, soprattutto su gradini di legno, fino alla cappella sul Riederstein, con la vista sul Tegernsee. Al ritorno un piccolo anello ti riporta presto al Galaun. Dalla locanda il sentiero scende ripido verso Rottach-Egern e poi, circa 100 m sopra il lago, lungo il sentiero alto del Leeberg fino a Tegernsee (sentiero 686, poi 510 fino alla partenza).',
      switches: 'Su per l’Alpbachtal e a destra sul sentiero a gradini; a sinistra sul sentiero 686; a sinistra, poi a destra; la strada forestale fino al Galaun, tenendo la destra al bivio; la Via Crucis fino alla cappella del Riederstein; il piccolo anello di ritorno al Galaun; ripido giù verso Rottach-Egern; il sentiero alto del Leeberg (686, poi 510) fino al parcheggio.',
      hazards: [
        'La Via Crucis fino alla cappella è un sentiero ripido, soprattutto su gradini di legno, e anche la discesa verso Rottach-Egern è ripida (T2, circa 2,6 km): procedi con calma con il cane al guinzaglio corto',
        'La cappella del Riederstein sta su un pinnacolo di roccia alto sopra il lago: in cima tieni il cane vicino',
        PASTURE_IT,
      ],
    },
  },
  // ------------------------------------------------------------ East Tyrol: Friedensweg (Thurn / Oberlienz)
  {
    id: 'osttirol-thurn-friedensweg',
    source: OSTTIROL,
    page: otPage('themenweg-friedensweg'),
    name: 'Friedensweg to St. Helena above Thurn',
    slug: 'themenweg-friedensweg-thurn',
    gloss: 'a quiet theme path of reflection from Prappernitze in Thurn up forest tracks past 10 stations made by local clubs, school classes and artists to the little church of St. Helena at Oberdrum and its linden, the highest in Tyrol, and back the same way',
    pageName: 'Themenweg „Friedensweg“',
    loop: false,
    quote: 'Themenweg · Leicht · Gehzeit 2:30 h · Streckenlänge 4,1 km · Aufstieg 260 hm · Abstieg 250 hm · Beste Jahreszeit Mai–September · “Die insgesamt 10 Stationen auf dem Weg zum Helenenkirchlein … laden zum Verweilen und Nachdenken ein.”',
    area: 'Thurn – Prappernitze – Friedensweg – St. Helena, Oberdrum (Oberlienz), Lienz basin',
    km1: 4.1,
    distance: 4.1,
    elevation: 260,
    hours: '2.5',
    season: { months: [5, 6, 7, 8, 9], source: { label: 'Tourismusverband Osttirol on osttirol.com, Themenweg „Friedensweg“ (Beste Jahreszeit)', url: otPage('themenweg-friedensweg'), accessedAt: '2026-12-10' } },
    comment: 'Communes: Thurn (Prappernitze, the start and most of the climb) and Oberlienz (Oberdrum, St. Helena), from OSM boundaries and addresses along the line; neither has a lead or muzzle order in RIS authentic municipal law (only dog-tax Verordnungen) or online (checked 10 Dec 2026), so the Austrian standard’s Tyrol default applies: lead for the whole walk and a muzzle carried. No protected area on the line (OSM, checked 10 Dec 2026); the linden by St. Helena is a natural monument, with no dog rule. Roads: none; 200 m of service lane, 3.5 km of forest track and 0.4 km of path, no sac_scale; the board grades it Leicht (blue). The page’s 4.1 km is the round trip; the board’s GPX goes up and back the same way (4.13 km drawn, 98%/98% in the screen of 4 Dec). Mostly in nature: forest tracks above the hamlets, no village centre. Held on 4 Dec only for the quota (lienz/NOTES.md, second sweep); not built by the East Tyrol lane since. The page gives the round-trip time 2:30 h (its table splits 1:50 h up, 1:50 h down, which does not add to it): 2:30 h is used. Board months May–September.',
    startLabel: 'Prappernitze above Thurn (bus stop Thurn Rottmann)',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the start of the Friedensweg at Prappernitze above Thurn, where the Tourismusverband Osttirol’s line begins; the nearest bus stop is Thurn Rottmann.',
      sequence: 'Follow the Friedensweg up the forest tracks on the slope above Thurn, past its 10 stations of reflection, made by local clubs, school classes and artists, to the little church of St. Helena at Oberdrum. Rest in the shade of its linden, the highest in Tyrol and a natural monument, with the view over the Lienz basin. Come back down the same way.',
      switches: 'The Friedensweg up the forest tracks past the 10 stations; St. Helena and its linden; back the same way.',
    },
    routeNumbers: 'The Friedensweg from Prappernitze above Thurn past its 10 stations to the church of St. Helena at Oberdrum, and back the same way, as the Tourismusverband Osttirol publishes it.',
    shapeNote: 'There and back on the same way, as the board’s own GPX draws it: 4.1 km in all, 260 m of climb.',
    elevationText: 'Official: 4.1 km there and back, 260 m up and 250 m down, 2:30 h, Leicht (Tourismusverband Osttirol on osttirol.com).',
    photo: {
      platform: 'commons',
      file: 'Linde bei der Helenenkirche in Oberdrum.JPG',
      ...img('thurn-friedensweg-linde.jpg'),
      creator: 'Barbara Brandstätter',
      ...BYSA3AT,
      date: '17 June 2015',
      distance: 33,
      credit: 'The linden beside the church of St. Helena at Oberdrum, the goal of the walk, in June',
      alt: 'A huge, tall linden tree in full leaf beside the white wall of a small church with a pointed window, with wooden benches on a grassy terrace',
    },
    shade: 70,
    heat: 'moderate',
    hazards: [
      'Forest tracks on the slope can be used by farm and forestry vehicles: keep your dog close',
      'Meadows near the hamlets may be grazed in summer: keep your dog on a short lead by the cattle',
    ],
    terrainType: 'Forest tracks and a short path',
    shadeDesc: 'Mostly shaded: the tracks climb through the wood above Thurn; the terrace at St. Helena is in the shade of the great linden.',
    terrainDesc: 'A quiet walk of reflection on the sunny slope above the Lienz basin, up forest tracks past 10 stations made by local clubs, school classes and artists to the little church of St. Helena at Oberdrum, where the highest linden in Tyrol, a natural monument, shades a terrace with a wide view over the valley floor and the Lienz Dolomites.',
    waterDesc: 'There is no inn or reliable water on the way. Bring water and a bowl.',
    dogNotes: 'Thurn and Oberlienz have no lead order of their own beyond Tyrolean law. ' + LEAD + TYROL_DEFAULT,
    tips: 'Start at Prappernitze above Thurn (bus stop Thurn Rottmann): 4.1 km there and back with 260 m of climb, about 2 h 30. The board’s best season is May to September.',
    desc: 'A quiet walk of reflection above Thurn, up forest tracks past 10 stations to the little church of St. Helena and the highest linden in Tyrol, with a view over the Lienz basin, and back the same way. 4.1 km, about 2 h 30.',
    sources: [NO_ORDER('Thurn'), NO_ORDER('Oberlienz'), ...TYROL_SOURCES],
    links: [],
    line: { km: 4.1, ascent: 260, time: '2:30', gpx: 'https://tirol.mapservices.eu/nefos_app/api/gpx/osttirol/de/generate/1821722', thereAndBack: false },
    itName: 'Il Friedensweg fino a Sant’Elena sopra Thurn',
    it: {
      gloss: 'un tranquillo sentiero tematico di riflessione da Prappernitze a Thurn su per strade forestali oltre 10 stazioni create da associazioni, classi e artisti del luogo fino alla chiesetta di Sant’Elena a Oberdrum e al suo tiglio, il più alto del Tirolo, e ritorno per la stessa via',
      desc: 'Una tranquilla passeggiata di riflessione sopra Thurn, su strade forestali oltre 10 stazioni fino alla chiesetta di Sant’Elena e al tiglio più alto del Tirolo, con vista sulla conca di Lienz, e ritorno per la stessa via. 4,1 km, circa 2 h 30.',
      tips: 'Parti da Prappernitze sopra Thurn (fermata dell’autobus Thurn Rottmann): 4,1 km andata e ritorno con 260 m di dislivello, circa 2 h 30. La stagione migliore secondo l’ente turistico va da maggio a settembre.',
      terrainType: 'Strade forestali e un breve sentiero',
      shadeDesc: 'Quasi tutto all’ombra: le strade salgono nel bosco sopra Thurn; il terrazzo di Sant’Elena è all’ombra del grande tiglio.',
      terrainDesc: 'Una tranquilla passeggiata di riflessione sul versante soleggiato sopra la conca di Lienz, su strade forestali oltre 10 stazioni create da associazioni, classi e artisti del luogo fino alla chiesetta di Sant’Elena a Oberdrum, dove il tiglio più alto del Tirolo, monumento naturale, ombreggia un terrazzo con un’ampia vista sul fondovalle e sulle Dolomiti di Lienz.',
      waterDesc: 'Lungo il percorso non ci sono locande né acqua sicura. Porta acqua e una ciotola.',
      dogNotes: 'Thurn e Oberlienz non hanno un’ordinanza propria oltre la legge tirolese. ' + LEAD_IT + TYROL_DEFAULT_IT,
      startLabel: 'Prappernitze sopra Thurn (fermata dell’autobus Thurn Rottmann)',
      alt: 'Un enorme e alto tiglio in piena foglia accanto al muro bianco di una piccola chiesa con una finestra a sesto acuto, con panche di legno su un terrazzo erboso',
      credit: 'Il tiglio accanto alla chiesa di Sant’Elena a Oberdrum, la meta della passeggiata, a giugno',
      start: 'Parti dall’inizio del Friedensweg a Prappernitze sopra Thurn, dove comincia il tracciato del Tourismusverband Osttirol; la fermata dell’autobus più vicina è Thurn Rottmann.',
      sequence: 'Segui il Friedensweg su per le strade forestali sul versante sopra Thurn, oltre le sue 10 stazioni di riflessione, create da associazioni, classi e artisti del luogo, fino alla chiesetta di Sant’Elena a Oberdrum. Riposa all’ombra del suo tiglio, il più alto del Tirolo e monumento naturale, con la vista sulla conca di Lienz. Torna giù per la stessa via.',
      switches: 'Il Friedensweg su per le strade forestali oltre le 10 stazioni; Sant’Elena e il suo tiglio; ritorno per la stessa via.',
      hazards: [
        'Le strade forestali sul versante possono essere usate da mezzi agricoli e forestali: tieni il cane vicino',
        'D’estate i prati vicino ai masi possono essere pascolati: tieni il cane al guinzaglio corto vicino al bestiame',
      ],
    },
  },
];

module.exports = {
  batch: 'Quota holds batch 1 (Val di Fassa, Tegernsee, East Tyrol)',
  at: '2026-12-10T17:00:00.000Z',
  source: {
    portal: 'official tourist boards',
    publisher: 'official tourist boards',
    operator: 'tourist board',
    authority: 'tourist board',
    tag: 'tourist board',
    name: 'tourist board',
    header: () => 'Quota holds batch 1: walks held only for the winter quota (no quota hold, owner 10 December 2026), from APT Val di Fassa, the Alpenregion Tegernsee Schliersee and the Tourismusverband Osttirol',
  },
  countNote: 'with five walks held only for the winter quota: Pian, Penìa and Prà Repe in the Val di Fassa, the Riederstein above Tegernsee and the Friedensweg above Thurn.',
  walks,
};

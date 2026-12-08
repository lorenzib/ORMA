// Dolomites CAI batch 2 (CAI waymarked paths in the Belluno Dolomites, with the waymarked OSM routes as the line).
// Second round of the non-SAT Dolomites OSM route screen (shared screen-dolo-osm folder), screened 7 December 2026 under
// the owner's call for many more mountain walks with the Dolomites deepest, and the rule of 3 December 2026 that the OSM
// relation of a waymarked route kept by an official body is enough as the line. Fourteen more destination routes were
// chained and measured; these two fit the caps with clean ground, a photo, a season and an authority page naming the path.
// Held: CAI 341 Passo della Mauria – Rifugio Giaf (a landslide cuts the path, Parco Dolomiti Friulane notes; the hut's
// own page gives CAI 346 from Chiandarens instead); CAI 242 Poàs – Casera Varmost (no authority page names the path, the
// lower part reported overgrown); CAI 901 Ponte Feron – Casera Feron (no authority page); CAI 960a Lesis – Rifugio Pradut
// (326 m on the asphalted toll forest road, over the 300 m road limit); CAI 155 Rifugio Lunelli – Passo Monte Croce
// Comelico (843 m on a gravel road open to cars); AVS 5 Bonnerhütte – Steinbergalm (no trailhead reachable by car).
// Over the caps: 232855 Case Bortot – VII Alpini, 15791518 Colle Santa Lucia – Fedare, 2388419 Le Grave – Maniago,
// 7478449 Forcella Zovo, 6334687 Birkenwald – Nasereit (also relation gaps), 19507167 Saxalbsee.
// Each line is the CAI path's own OSM route relation, chained way by way with no gaps; length, climb and time are
// measured by ORMA on the line (EU-DEM 25 m, DIN 33466) and checked against the known heights of the huts.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const NATIONAL = communes => `No dog rule found online for ${communes}, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in urban areas and places open to the public, and a muzzle carried`;
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const N2000 = 'Veneto Natura 2000 conservation measures (DGR 786/2016): no dog rule for walkers beyond the national one. OSM protected areas: no park or nature reserve on the line (checked 7 Dec 2026)';
const CORTINA = 'Comune di Cortina d’Ampezzo, Regolamento di Polizia Urbana, Art. 36 (dogs on a lead; large dogs also muzzled on public roads and public transport) and Art. 35 (clean up after your dog)';
const CORTINA_LINK = { label: 'Comune di Cortina d’Ampezzo, Regolamento di Polizia Urbana (PDF)', url: 'https://www.comune.cortinadampezzo.bl.it/content/download/1385/36228/1/N.+42+REGOLAMENTO+POLIZIA+URBANA.pdf' };
const CORTINA_DOGS = 'Cortina requires dogs on a lead, and large dogs must also wear a muzzle on public roads and public transport; clean up after your dog.';
const CORTINA_DOGS_IT = 'Cortina chiede i cani al guinzaglio, e i cani di grossa taglia devono portare anche la museruola sulle strade pubbliche e sui mezzi pubblici; raccogli i bisogni del cane.';
const BY3 = { platform: 'commons', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const BYSA3 = { platform: 'commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `dolomites-cai-2/img/${file}` });
const T2_EN = m => `About ${m} of the path is mountain path (T2), steep, stony and rooty in places: sure feet needed, and watch your dog’s footing`;
const T2_IT = m => `Circa ${m} del sentiero è sentiero di montagna (T2), ripido, sassoso e con radici in alcuni punti: serve passo sicuro, e fai attenzione a dove mette le zampe il cane`;
const PASTURE_EN = 'In summer cows may graze near the path and the huts: keep your dog on a short lead near the herds and away from calves';
const PASTURE_IT = 'D’estate le mucche possono pascolare vicino al sentiero e ai rifugi: tieni il cane al guinzaglio corto vicino alle mandrie e lontano dai vitelli';
const HUT_EN = 'The huts are open in summer only (usually from June to September): check before you go if you plan to eat there';
const HUT_IT = 'I rifugi sono aperti solo d’estate (di solito da giugno a settembre): controlla prima di partire se pensi di mangiare lì';

const walks = [
  {
    id: 'pecol-cai-556-rifugio-coldai',
    code: '556',
    rel: 5742134,
    page: 'https://www.outdooractive.com/it/route/805170044/',
    source: { publisher: 'Dolomiti Superski, the Dolomites lift and tourism consortium, tour “Pecol – Lago e Rifugio Coldai” (published on outdooractive.com and dolomitisuperski.com)' },
    pageLabelText: 'Dolomiti Superski, “Pecol – Lago e Rifugio Coldai”: “Dall’arrivo a monte della seggiovia si prosegue lungo la strada sterrata che sale da Palafavera in direzione di Casera Pioda (segnavia n.556). Sulla destra della casera (mt. 1.816) si imbocca il sentiero che salendo a tornanti porta al Rifugio Coldai (mt.2.132)”',
    name: 'Rifugio Coldai under the Civetta from Pecol',
    slug: 'rifugio-coldai-civetta-pecol',
    gloss: 'CAI path 556 from Pecol in the upper Val di Zoldo, through the woods and pastures under the Civetta to the Casera di Pioda and then up a mountain path in bends to the Rifugio Adolfo Sonino al Coldai, with the Pelmo across the valley, and back the same way',
    pageName: 'Pecol Vecchio → Rifugio Coldai',
    loop: false,
    quote: 'strada sterrata che sale da Palafavera in direzione di Casera Pioda (segnavia n.556) · Sulla destra della casera (mt. 1.816) si imbocca il sentiero che salendo a tornanti porta al Rifugio Coldai (mt.2.132)',
    area: 'Pecol – Casera di Pioda – Rifugio Coldai (Civetta, Val di Zoldo)',
    km1: 4.7,
    distance: 9.4,
    elevation: 735,
    hours: '5.08',
    comment: 'Communes: Val di Zoldo and Alleghe (no commune dog rule found online for either: national rule). Veneto Natura 2000 measures (DGR 786/2016) set no dog rule beyond the national one; no park or nature reserve on the line (OSM protected areas, 7 Dec 2026). Roads: about 80 m of village street (Via Tieda) at the start; gravel track about 1.1 km, the rest mountain path, OSM sac_scale mountain_hiking (T2) for about 2 km: caution line. The line passes through the Civetta ski area (pistes only, no lift is used). The line is OSM hiking route 556 (relation 5742134, operator Club Alpino Italiano, cai_scale T), 4.7 km one way, chained with no gaps; figures measured by ORMA (EU-DEM 25 m: 1,395 m at Pecol, 2,131 m at the hut, known height 2,135 m; DIN 33466). No overlap with any ORMA walk. The authority tour rides the Coste chairlift to shorten the climb; ORMA walks the whole of CAI 556 from Pecol on foot.',
    startLabel: 'Pecol in the upper Val di Zoldo, by the church of San Carlo Borromeo, where CAI path 556 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Pecol, the highest village of the Val di Zoldo, on the road over the Passo Staulanza. CAI path 556 leaves from the old part of the village by the small church of San Carlo Borromeo, up Via Tieda.',
      sequence: 'Follow the red and white signs for CAI path 556 and the Rifugio Coldai. After the last houses the path climbs through the woods and over the Ru Grant and the Ru dei Serai streams to the open pastures of Roa Bianca, then joins the gravel track to the Casera di Pioda, at 1,816 m, where there is a drinking fountain. To the right of the casera a mountain path climbs in bends over the grassy slopes under the Civetta to the Rifugio Adolfo Sonino al Coldai, at 2,135 m. Come back the same way.',
      switches: 'CAI 556 signs from the church in Pecol; over the Ru Grant and the Ru dei Serai; the pastures of Roa Bianca; the gravel track to the Casera di Pioda; the path in bends to the Rifugio Coldai; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for CAI path 556 and the Rifugio Coldai from Pecol, as the CAI numbers the path, and come back the same way.',
    shapeNote: 'CAI path 556 runs one way, from Pecol to the Rifugio Coldai (4.7 km). ORMA walks it there and back on the same path: 9.4 km with 735 m of climb, about 5 h, the length, climb and time measured by ORMA.',
    elevationText: 'CAI path 556 one way: 4.7 km from Pecol (about 1,395 m) to the Rifugio Coldai (2,135 m), grade T on OSM. There and back on the same path: 9.4 km with 735 m of climb in all, about 5 h, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BYSA4, ...img('pecol-rifugio-coldai.jpg'),
      file: 'Rifugio Adolfo Sonino al Coldai.jpg',
      creator: 'kallerna',
      date: '8 August 2025',
      distance: 31,
      credit: 'The Rifugio Coldai, where the walk turns back, with the Pelmo behind',
      alt: 'A white mountain hut with dark wooden shutters and wooden outbuildings beside a pale limestone crag, a gravel path leading to it across green grass, and the huge layered rock wall of the Pelmo behind under a clear blue sky',
    },
    shade: 40,
    heat: 'moderate',
    hazards: [
      T2_EN('2 km below the hut'),
      'The climb is long and steady, about 740 m: take it slowly on warm days, the upper slopes are open, and give your dog water at the Casera di Pioda',
      'The hut is open and high (about 2,135 m): the weather can turn fast, so bring a layer for you and water for your dog',
      PASTURE_EN,
      HUT_EN,
    ],
    terrainType: 'Mountain path and gravel track',
    shadeDesc: 'Shaded in the woods above Pecol; open on the pastures from Roa Bianca, at the Casera di Pioda and on the path up to the hut.',
    terrainDesc: 'The old way up from the Val di Zoldo to the Civetta: from the last houses of Pecol through larch woods and over mountain streams to the summer pastures of the Casera di Pioda, then up grassy bends to the Rifugio Coldai, a hut on the Alta Via 1 that looks straight across at the great rock wall of the Pelmo.',
    waterDesc: 'The Ru Grant and the Ru dei Serai cross the path low down, and OSM maps a drinking fountain at the Casera di Pioda and another just below the hut, which serves food and drink in summer. Bring water and a bowl for your dog all the same.',
    dogNotes: 'Keep your dog on a lead near the cows at the Casera di Pioda and at the hut.',
    tips: 'Start at the church in Pecol: 4.7 km and about 740 m up to the Rifugio Coldai, then the same way back, about 5 h in all, measured by ORMA. Best from late June to September, when the hut is open and the path is free of snow; the Lago di Coldai is about 20 minutes beyond the hut, not part of this walk.',
    desc: 'CAI path 556 from Pecol in the Val di Zoldo through the woods and the pastures of the Casera di Pioda to the Rifugio Coldai under the Civetta, facing the Pelmo: 9.4 km there and back with 735 m of climb, about 5 h.',
    sources: [NATIONAL('the Comuni di Val di Zoldo and Alleghe'), N2000],
    links: [NATIONAL_LINK],
    line: { guidefile: 'dolomites-cai-2/cai-5742134.gpx', km: 9.4, ascent: 735, time: '5:05' },
    itName: 'Rifugio Coldai sotto la Civetta da Pecol',
    it: {
      gloss: 'il sentiero CAI 556 da Pecol in alta Val di Zoldo, nel bosco e sui pascoli sotto la Civetta fino alla Casera di Pioda e poi su un sentiero di montagna a tornanti fino al Rifugio Adolfo Sonino al Coldai, con il Pelmo di fronte, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 556 da Pecol in Val di Zoldo nel bosco e sui pascoli della Casera di Pioda fino al Rifugio Coldai sotto la Civetta, di fronte al Pelmo: 9,4 km andata e ritorno con 735 m di dislivello, circa 5 h.',
      tips: 'Parti dalla chiesa di Pecol: 4,7 km e circa 740 m di salita fino al Rifugio Coldai, poi ritorno per la stessa via, circa 5 h in tutto, misurate da ORMA. Al meglio da fine giugno a settembre, quando il rifugio è aperto e il sentiero è libero dalla neve; il Lago di Coldai è circa 20 minuti oltre il rifugio, fuori da questa camminata.',
      terrainType: 'Sentiero di montagna e strada sterrata',
      shadeDesc: 'All’ombra nel bosco sopra Pecol; scoperto sui pascoli da Roa Bianca, alla Casera di Pioda e sul sentiero fino al rifugio.',
      terrainDesc: 'La vecchia via dalla Val di Zoldo alla Civetta: dalle ultime case di Pecol tra boschi di larici e oltre torrenti di montagna fino ai pascoli estivi della Casera di Pioda, poi su per tornanti erbosi fino al Rifugio Coldai, un rifugio dell’Alta Via 1 che guarda dritto verso la grande parete del Pelmo.',
      waterDesc: 'Il Ru Grant e il Ru dei Serai attraversano il sentiero in basso, e OSM indica una fontanella alla Casera di Pioda e un’altra poco sotto il rifugio, che serve da mangiare e da bere d’estate. Porta comunque acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio vicino alle mucche alla Casera di Pioda e al rifugio.',
      startLabel: 'Pecol in alta Val di Zoldo, vicino alla chiesa di San Carlo Borromeo, dove parte il sentiero CAI 556',
      alt: 'Un rifugio bianco con imposte di legno scuro e baite di legno accanto a una rupe calcarea chiara, un sentiero di ghiaia che vi arriva sull’erba verde, e dietro l’enorme parete a strati del Pelmo sotto un cielo azzurro limpido',
      credit: 'Il Rifugio Coldai, dove la camminata torna indietro, con il Pelmo dietro',
      start: 'Parti da Pecol, il paese più alto della Val di Zoldo, sulla strada del Passo Staulanza. Il sentiero CAI 556 parte dalla parte vecchia del paese vicino alla piccola chiesa di San Carlo Borromeo, su per Via Tieda.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero CAI 556 per il Rifugio Coldai. Dopo le ultime case il sentiero sale nel bosco e oltre il Ru Grant e il Ru dei Serai fino ai pascoli aperti di Roa Bianca, poi prende la strada sterrata fino alla Casera di Pioda, a 1.816 m, dove c’è una fontanella. A destra della casera un sentiero di montagna sale a tornanti sui pendii erbosi sotto la Civetta fino al Rifugio Adolfo Sonino al Coldai, a 2.135 m. Torna per la stessa via.',
      switches: 'Segnavia CAI 556 dalla chiesa di Pecol; oltre il Ru Grant e il Ru dei Serai; i pascoli di Roa Bianca; la sterrata fino alla Casera di Pioda; il sentiero a tornanti fino al Rifugio Coldai; ritorno per la stessa via.',
      hazards: [
        T2_IT('2 km sotto il rifugio'),
        'La salita è lunga e costante, circa 740 m: vai piano nelle giornate calde, i pendii alti sono scoperti, e dai acqua al cane alla Casera di Pioda',
        'Il rifugio è aperto e in quota (circa 2.135 m): il tempo può cambiare in fretta, quindi porta uno strato in più per te e acqua per il cane',
        PASTURE_IT,
        HUT_IT,
      ],
      more: { 'Pecol': 'Pecol', 'Pecol Vecchio': 'Pecol Vecchio', 'Val di Zoldo': 'Val di Zoldo', 'Alleghe': 'Alleghe', 'San Carlo Borromeo': 'San Carlo Borromeo', 'Chiesa di San Carlo Borromeo': 'Chiesa di San Carlo Borromeo', 'Via Tieda': 'Via Tieda', 'Ru Grant': 'Ru Grant', 'Ru dei Serai': 'Ru dei Serai', 'Roa Bianca': 'Roa Bianca', 'Le Coste': 'Le Coste', 'Delle Coste': 'Delle Coste', 'Casera di Pioda': 'Casera di Pioda', 'Casera Pioda': 'Casera Pioda', 'Rifugio Coldai': 'Rifugio Coldai', 'Rifugio Adolfo Sonino al Coldai': 'Rifugio Adolfo Sonino al Coldai', 'Lago di Coldai': 'Lago di Coldai', 'Passo Staulanza': 'Passo Staulanza', 'Torrente Maè': 'Torrente Maè', 'Maè': 'Maè', 'Ski Civetta': 'Ski Civetta' },
    },
  },
  {
    id: 'misurina-cai-115-rifugio-fonda-savio',
    code: '115',
    rel: 1657838,
    page: 'https://www.suedtirol.info/it/it/esperienze-eventi/plp-esperienze/esperienze-alto-adige/pdp-esperienze.smgpoi3ce92b86e6bd739358ced3c0691c1070.rifugio-fonda-savio.dobbiaco-vecchia',
    source: { publisher: 'IDM Südtirol – Alto Adige, the official South Tyrol tourism site (suedtirol.info), page “Rifugio Fonda Savio”' },
    pageLabelText: 'IDM Südtirol – Alto Adige, “Rifugio Fonda Savio”: “Il rifugio è raggiungibile attraverso il sentiero n.115 Pian degli Spiriti sopra Misurina in 1 ora di camminata”',
    name: 'Rifugio Fonda Savio in the Cadini di Misurina',
    slug: 'rifugio-fonda-savio-cadini-misurina',
    gloss: 'CAI path 115 from the Pian dei Spiriti above Misurina, up a forest track and then a mountain path into the stony basin of the Ciadìn dei Tòce among the rock towers of the Cadini di Misurina, to the Rifugio Fratelli Fonda Savio at the Passo dei Tocci, and back the same way',
    pageName: 'Pian dei Spiriti (Misurina) → Rifugio Fonda Savio',
    loop: false,
    quote: 'Il rifugio è raggiungibile attraverso il sentiero n.115 Pian degli Spiriti sopra Misurina in 1 ora di camminata',
    area: 'Misurina – Pian dei Spiriti – Rifugio Fonda Savio (Cadini di Misurina, Auronzo di Cadore)',
    km1: 3.1,
    distance: 6.3,
    elevation: 508,
    hours: '3.5',
    comment: 'Commune: Auronzo di Cadore (no commune dog rule found online: national rule). Veneto Natura 2000 measures (DGR 786/2016) set no dog rule beyond the national one; no park or nature reserve on the line (OSM protected areas, 7 Dec 2026). Roads: none; forest track about 0.7 km, then mountain path, OSM sac_scale mountain_hiking (T2) for about 2.4 km: caution line. The line is OSM hiking route 115 (relation 1657838, operator Club Alpino Italiano, cai_scale E), 3.1 km one way, chained with no gaps; figures measured by ORMA (EU-DEM 25 m: 1,837 m at the start, 2,342 m at the hut, known height 2,367 m; DIN 33466). No overlap with any ORMA walk.',
    startLabel: 'The car park of the Pian dei Spiriti above Misurina, on the road to the Tre Cime, where CAI path 115 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Pian dei Spiriti car park, about 1 km above Lake Misurina on the road towards the Tre Cime. A sign on the right of the road shows CAI path 115 and the Rifugio Fonda Savio.',
      sequence: 'Follow the red and white signs for CAI path 115 and the Rifugio Fonda Savio. The path starts as a wide forest track and soon becomes a mountain path that climbs steadily through the last larches and dwarf pines into the Ciadìn dei Tòce, a stony basin ringed by the towers of the Cadini di Misurina. It skirts the basin and climbs a short scree slope to the Passo dei Tocci and the Rifugio Fratelli Fonda Savio, at 2,367 m. Come back the same way.',
      switches: 'CAI 115 signs from the Pian dei Spiriti car park; the forest track; the mountain path through the dwarf pines; round the Ciadìn dei Tòce; the short scree slope to the Passo dei Tocci and the Rifugio Fonda Savio; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for CAI path 115 and the Rifugio Fonda Savio from the Pian dei Spiriti above Misurina, as the CAI numbers the path, and come back the same way.',
    shapeNote: 'CAI path 115 runs one way, from the Pian dei Spiriti to the Rifugio Fonda Savio (3.1 km). ORMA walks it there and back on the same path: 6.3 km with 508 m of climb, about 3 h 30, the length, climb and time measured by ORMA.',
    elevationText: 'CAI path 115 one way: 3.1 km from the Pian dei Spiriti (about 1,840 m) to the Rifugio Fonda Savio (2,367 m), grade E. There and back on the same path: 6.3 km with 508 m of climb in all, about 3 h 30, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BYSA4, ...img('misurina-rifugio-fonda-savio.jpg'),
      file: 'FondaSavioHuette 20150718.jpg',
      creator: 'Coronium',
      date: '18 July 2015',
      distance: 19,
      credit: 'The Rifugio Fonda Savio, where the walk turns back (photo of the hut, a named point on the line)',
      alt: 'A white stone mountain hut with a red roof and blue and white shutters on a terrace above pale limestone scree, with an Italian flag on a pole and grey rock peaks behind under a blue sky with white clouds',
    },
    shade: 30,
    heat: 'moderate',
    hazards: [
      T2_EN('2.4 km up to the hut'),
      'The last stretch crosses loose scree to the pass: go slowly and keep your dog close, and check its paws for cuts from the sharp limestone',
      'The pass and the hut are open and high (about 2,370 m): the weather can turn fast, so bring a layer for you and water for your dog',
      HUT_EN,
    ],
    terrainType: 'Mountain path, scree and forest track',
    shadeDesc: 'Some shade from larches and dwarf pines low down; open in the Ciadìn dei Tòce and at the hut.',
    terrainDesc: 'A short, steady climb into the heart of the Cadini di Misurina: from the woods above the lake into a hidden stony basin ringed by needles of rock, to a small hut on the pass among the rock towers, with the Tre Cime close by.',
    waterDesc: 'No water on the path: the Rifugio Fonda Savio serves food and drink in summer. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a lead at the busy car park and at the hut.',
    tips: 'Start at the Pian dei Spiriti car park above Misurina: 3.1 km and about 510 m up to the Rifugio Fonda Savio, then the same way back, about 3 h 30 in all, measured by ORMA. Best from late June to September, when the hut is open and the path is free of snow; the car park fills early on summer days.',
    desc: 'CAI path 115 from the Pian dei Spiriti above Misurina into the stony basin of the Cadini di Misurina to the Rifugio Fonda Savio on the Passo dei Tocci: 6.3 km there and back with 508 m of climb, about 3 h 30.',
    sources: [NATIONAL('the Comune di Auronzo di Cadore'), N2000],
    links: [NATIONAL_LINK],
    line: { guidefile: 'dolomites-cai-2/cai-1657838.gpx', km: 6.3, ascent: 508, time: '3:30' },
    itName: 'Rifugio Fonda Savio nei Cadini di Misurina',
    it: {
      gloss: 'il sentiero CAI 115 dal Pian dei Spiriti sopra Misurina, su per una strada forestale e poi un sentiero di montagna fino al catino sassoso del Ciadìn dei Tòce tra le torri dei Cadini di Misurina, fino al Rifugio Fratelli Fonda Savio al Passo dei Tocci, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 115 dal Pian dei Spiriti sopra Misurina nel catino sassoso dei Cadini di Misurina fino al Rifugio Fonda Savio al Passo dei Tocci: 6,3 km andata e ritorno con 508 m di dislivello, circa 3 h 30.',
      tips: 'Parti dal parcheggio del Pian dei Spiriti sopra Misurina: 3,1 km e circa 510 m di salita fino al Rifugio Fonda Savio, poi ritorno per la stessa via, circa 3 h 30 in tutto, misurate da ORMA. Al meglio da fine giugno a settembre, quando il rifugio è aperto e il sentiero è libero dalla neve; d’estate il parcheggio si riempie presto.',
      terrainType: 'Sentiero di montagna, ghiaione e strada forestale',
      shadeDesc: 'Un po’ d’ombra di larici e mughi in basso; scoperto nel Ciadìn dei Tòce e al rifugio.',
      terrainDesc: 'Una salita breve e costante nel cuore dei Cadini di Misurina: dal bosco sopra il lago fino a un catino sassoso nascosto, circondato da guglie di roccia, e a un piccolo rifugio sul passo tra le torri di roccia, con le Tre Cime vicine.',
      waterDesc: 'Niente acqua sul sentiero: il Rifugio Fonda Savio serve da mangiare e da bere d’estate. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio al parcheggio affollato e al rifugio.',
      startLabel: 'Il parcheggio del Pian dei Spiriti sopra Misurina, sulla strada per le Tre Cime, dove parte il sentiero CAI 115',
      alt: 'Un rifugio di pietra bianca con il tetto rosso e imposte bianche e blu su una terrazza sopra un ghiaione calcareo chiaro, con una bandiera italiana su un’asta e cime di roccia grigia dietro sotto un cielo azzurro con nuvole bianche',
      credit: 'Il Rifugio Fonda Savio, dove la camminata torna indietro (foto del rifugio, un punto con nome sul percorso)',
      start: 'Parti dal parcheggio del Pian dei Spiriti, circa 1 km sopra il Lago di Misurina sulla strada verso le Tre Cime. Un cartello a destra della strada indica il sentiero CAI 115 per il Rifugio Fonda Savio.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero CAI 115 per il Rifugio Fonda Savio. Il sentiero parte come larga strada forestale e diventa presto un sentiero di montagna che sale costante tra gli ultimi larici e i mughi fino al Ciadìn dei Tòce, un catino sassoso circondato dalle torri dei Cadini di Misurina. Gira intorno al catino e sale un breve ghiaione fino al Passo dei Tocci e al Rifugio Fratelli Fonda Savio, a 2.367 m. Torna per la stessa via.',
      switches: 'Segnavia CAI 115 dal parcheggio del Pian dei Spiriti; la strada forestale; il sentiero di montagna tra i mughi; intorno al Ciadìn dei Tòce; il breve ghiaione fino al Passo dei Tocci e al Rifugio Fonda Savio; ritorno per la stessa via.',
      hazards: [
        T2_IT('2,4 km fino al rifugio'),
        'L’ultimo tratto attraversa un ghiaione instabile fino al passo: vai piano e tieni il cane vicino, e controlla che non si tagli le zampe sul calcare affilato',
        'Il passo e il rifugio sono aperti e in quota (circa 2.370 m): il tempo può cambiare in fretta, quindi porta uno strato in più per te e acqua per il cane',
        HUT_IT,
      ],
      more: { 'Misurina': 'Misurina', 'Lago di Misurina': 'Lago di Misurina', 'Pian dei Spiriti': 'Pian dei Spiriti', 'Pian degli Spiriti': 'Pian degli Spiriti', 'Ciadìn dei Tòce': 'Ciadìn dei Tòce', 'Cadini di Misurina': 'Cadini di Misurina', 'Passo dei Tocci': 'Passo dei Tocci', 'Rifugio Fonda Savio': 'Rifugio Fonda Savio', 'Rifugio Fratelli Fonda Savio': 'Rifugio Fratelli Fonda Savio', 'Sentiero Dario Favretto': 'Sentiero Dario Favretto', 'Cadin del Rifugio': 'Cadin del Rifugio', 'Valon del Nevaio': 'Valon del Nevaio', 'Ramo del Diavolo': 'Ramo del Diavolo', 'Ramo dei Tocci': 'Ramo dei Tocci', 'Ramo del Nevaio': 'Ramo del Nevaio', 'Tre Cime': 'Tre Cime', 'Auronzo di Cadore': 'Auronzo di Cadore' },
    },
  },
];

for (const walk of walks) {
  walk.links = [...walk.links, { label: `OpenStreetMap hiking route ${walk.code} (relation ${walk.rel}), the CAI path’s waymarked line`, url: REL(walk.rel) }];
}

module.exports = {
  batch: 'Dolomites CAI batch 2 (CAI waymarked paths in the Belluno Dolomites, OSM waymarked routes)',
  at: '2026-12-07T20:00:00.000Z',
  source: {
    portal: 'the CAI waymarked path network (OpenStreetMap waymarked routes)',
    publisher: 'Club Alpino Italiano (CAI), waymarked path network in the Belluno Dolomites, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI)',
    authority: 'Club Alpino Italiano (CAI), which keeps and waymarks the path',
    tag: 'CAI waymarked path',
    name: 'CAI waymarked paths',
    oneWayNote: 'and no register gives a length, climb or time for the path, so they are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => w.pageLabelText,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s waymarked line`,
    linkLabel: w => `CAI path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Dolomites, CAI waymarked paths batch 2',
  },
  countNote: 'with two Belluno Dolomites walks on CAI waymarked paths: the Rifugio Coldai under the Civetta from Pecol and the Rifugio Fonda Savio in the Cadini di Misurina.',
  walks,
};

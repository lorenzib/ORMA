// Dolomites CAI batch 1 (CAI waymarked paths in the Belluno Dolomites, with the waymarked OSM routes as the line).
// Screened 7 December 2026 after the owner asked for many more mountain walks, the Dolomites deepest, with officially
// kept CAI waymarked routes as OSM lines (owner rule of 3 December 2026: the OSM relation of a waymarked route kept by
// an official body is enough as the line). The pool is the non-SAT part of the Dolomites OSM route screen in the shared
// screen-cai-osm folder (CAI in Veneto, AVS in South Tyrol), split with the SAT lane on 7 December. 92 CAI and AVS
// routes end at a named destination; nine Belluno ones fit the caps (810 m, 15.5 km there and back) with clean ground
// and no overlap with any ORMA walk; these two have a photo, a season and an authority page that names the path (the
// hut's own access page, or the Regione Veneto tourism page). Held: CAI 210 Bigontina – Lago Scin (too low for the snow
// estimate, no source gives its months); CAI 261 La Stua – Rifugio Chiggiato (the Val Vedessana road to La Stua is closed
// since the Vaia storm, Regione Veneto: from the Caravaggio church the walk is over the caps); CAI 213 Passo Tre Croci –
// Rifugio Faloria (no reachable authority page names the path: the CAI Veneto hut sheet's host fails its certificate). Each line is the CAI path's own OSM route relation
// (operator Club Alpino Italiano, osmc:symbol red-white-red with the path number), chained way by way with no gaps.
// No register gives figures for these paths, so length, climb and time are measured by ORMA on the line (EU-DEM 25 m,
// DIN 33466) and checked against the known heights of the huts. Held for a photo only: CAI 449 Socol – Lago di
// Pianozes, 491 Ciamber – Casera del Mugòn, 559 Le Vare – Bivacco Grisetti, 494 Quattro Tabià – Rifugio Talamini.
// The hand-over note in the shared screen-dolo-osm folder has the rest.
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
const img = file => ({ local: file, src: `dolomites-cai-1/img/${file}` });
const T2_EN = m => `About ${m} of the path is mountain path (T2), steep, stony and rooty in places: sure feet needed, and watch your dog’s footing`;
const T2_IT = m => `Circa ${m} del sentiero è sentiero di montagna (T2), ripido, sassoso e con radici in alcuni punti: serve passo sicuro, e fai attenzione a dove mette le zampe il cane`;
const PASTURE_EN = 'In summer cows may graze near the path and the huts: keep your dog on a short lead near the herds and away from calves';
const PASTURE_IT = 'D’estate le mucche possono pascolare vicino al sentiero e ai rifugi: tieni il cane al guinzaglio corto vicino alle mandrie e lontano dai vitelli';
const HUT_EN = 'The huts are open in summer only (usually from June to September): check before you go if you plan to eat there';
const HUT_IT = 'I rifugi sono aperti solo d’estate (di solito da giugno a settembre): controlla prima di partire se pensi di mangiare lì';

const walks = [
  {
    id: 'cadore-zoppe-cai-471-rifugio-venezia',
    code: '471',
    rel: 5454092,
    page: 'https://www.rifugiovenezia.it/come-arrivare/',
    source: { publisher: 'Rifugio Venezia – Alba Maria De Luca, the hut of the CAI Venezia section (rifugiovenezia.it)' },
    pageLabelText: 'Rifugio Venezia – Alba Maria De Luca (CAI Venezia), “Come arrivare”: “Da Saguì (Zoppè di Cadore) – 1.460 m. Si segue il sentiero 471 fino al Passo di Rutòrto. Segnavia CAI n. 471. Tempo 1:45 – 2 ore”',
    name: 'Rifugio Venezia under the Pelmo from Zoppè di Cadore',
    slug: 'rifugio-venezia-pelmo-zoppe-di-cadore',
    gloss: 'CAI path 471 from the hamlet of Sagui above Zoppè di Cadore, up a forest track and then a mountain path through larch woods and the meadows of Ciampe de Rutorto to the Passo di Rutorto and the Rifugio Venezia – Alba Maria De Luca under the south face of the Pelmo, and back the same way',
    pageName: 'Zoppè – Località Sagui → Rifugio Venezia-De Luca al Pelmo',
    loop: false,
    quote: 'Da Saguì (Zoppè di Cadore) – 1.460 m · Si segue il sentiero 471 fino al Passo di Rutòrto · Segnavia CAI n. 471 · Tempo 1:45 – 2 ore',
    area: 'Zoppè di Cadore – Sagui – Passo di Rutorto – Rifugio Venezia (Monte Pelmo, Cadore)',
    km1: 4.3,
    distance: 8.6,
    elevation: 516,
    hours: '3.83',
    comment: 'Communes: Zoppè di Cadore and Vodo di Cadore (no commune dog rule found online for either: national rule). Veneto Natura 2000 measures (DGR 786/2016) set no dog rule beyond the national one; no park or nature reserve on the line (OSM protected areas, 7 Dec 2026). Roads: none; forest track about 2.6 km, then path about 1.7 km, OSM sac_scale mountain_hiking (T2) for about 1.6 km below the pass: caution line. The line is OSM hiking route 471 (relation 5454092, operator Club Alpino Italiano, cai_scale T), 4.3 km one way, chained with no gaps; figures measured by ORMA (EU-DEM 25 m: 1,490 m at Sagui to 1,935 m at the hut, known height 1,946 m; DIN 33466). No overlap with any ORMA walk.',
    startLabel: 'The hamlet of Sagui above Zoppè di Cadore, where CAI path 471 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the hamlet of Sagui, at the top of Zoppè di Cadore, the small village under the Pelmo reached by road from Forno di Zoldo or from Vodo di Cadore. Park with care at the end of the road; OSM maps a drinking fountain just after the start.',
      sequence: 'Follow the red and white signs for CAI path 471 and the Rifugio Venezia. The path starts as a forest track beside the Ru di Giaz stream and climbs through larch and spruce woods. Higher up it becomes a mountain path that crosses the meadows of Ciampe de Rutorto and climbs to the Passo di Rutorto, at about 1,930 m, under the huge south face of the Pelmo. A few minutes on, past a memorial to John Ball, who first climbed the Pelmo in 1857, you reach the Rifugio Venezia – Alba Maria De Luca. Come back the same way.',
      switches: 'CAI 471 signs from Sagui; the forest track beside the Ru di Giaz; the mountain path over the Ciampe de Rutorto meadows; the Passo di Rutorto; past the John Ball memorial to the Rifugio Venezia; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for CAI path 471 and the Rifugio Venezia from Sagui above Zoppè di Cadore, as the CAI numbers the path, and come back the same way.',
    shapeNote: 'CAI path 471 runs one way, from Sagui above Zoppè to the Rifugio Venezia (4.3 km). ORMA walks it there and back on the same path: 8.6 km with 516 m of climb, about 3 h 50, the length, climb and time measured by ORMA.',
    elevationText: 'CAI path 471 one way: 4.3 km from Sagui (about 1,490 m) to the Rifugio Venezia (1,946 m), grade T on OSM. There and back on the same path: 8.6 km with 516 m of climb in all, about 3 h 50, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BYSA4, ...img('zoppe-rifugio-venezia-pelmo.jpg'),
      file: 'Rifugio Venezia, 1946 m und Cristallogruppe.jpg',
      creator: '2015 Michael 2015',
      date: '31 October 2015',
      distance: 11,
      credit: 'The Rifugio Venezia, where the walk turns back (photo of the hut, a named point on the line)',
      alt: 'A small mountain hut with a dark roof and solar panels on a grassy knoll among dwarf pines and golden larches, with jagged pale grey peaks behind under a deep blue sky',
    },
    shade: 75,
    heat: 'moderate',
    hazards: [
      T2_EN('1.6 km below the Passo di Rutorto'),
      'The pass and the hut are open and high (about 1,950 m): the weather can turn fast, so bring a layer for you and water for your dog',
      PASTURE_EN,
      HUT_EN,
      'Mountain bikes use the path too (the hut says it has been restored for them): keep your dog close and step aside when a bike comes',
    ],
    terrainType: 'Forest track and mountain path',
    shadeDesc: 'Mostly shaded on the way up through larch and spruce woods; open on the Ciampe de Rutorto meadows, at the pass and at the hut.',
    terrainDesc: 'A quiet way to a historic hut of the Dolomites: from the last houses of Zoppè di Cadore through the woods under the Pelmo, the “throne of the gods”, to the meadows of Ciampe de Rutorto and the pass where the Rifugio Venezia sits under the mountain’s great south face, with views across to the Antelao and the Cristallo.',
    waterDesc: 'OSM maps a drinking fountain just after the start, and the Ru di Giaz runs beside the lower track; the Rifugio Venezia serves food and drink in summer. Bring water and a bowl for your dog for the upper path.',
    dogNotes: 'Keep your dog on a lead near the cows and at the hut.',
    tips: 'Start at Sagui above Zoppè di Cadore: 4.3 km and about 450 m up to the Rifugio Venezia, then the same way back, about 3 h 50 in all, measured by ORMA. Best from June to October, when the path is free of snow.',
    desc: 'CAI path 471 from Zoppè di Cadore through the woods and the Ciampe de Rutorto meadows to the Passo di Rutorto and the Rifugio Venezia under the Pelmo: 8.6 km there and back with 516 m of climb, about 3 h 50.',
    sources: [NATIONAL('the Comuni di Zoppè di Cadore and Vodo di Cadore'), N2000],
    links: [NATIONAL_LINK],
    line: { guidefile: 'dolomites-cai-1/cai-5454092.gpx', km: 8.6, ascent: 516, time: '3:50' },
    itName: 'Rifugio Venezia sotto il Pelmo da Zoppè di Cadore',
    it: {
      gloss: 'il sentiero CAI 471 dalla frazione Sagui sopra Zoppè di Cadore, su per una strada forestale e poi un sentiero di montagna tra boschi di larici e i prati di Ciampe de Rutorto fino al Passo di Rutorto e al Rifugio Venezia – Alba Maria De Luca sotto la parete sud del Pelmo, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 471 da Zoppè di Cadore nel bosco e sui prati di Ciampe de Rutorto fino al Passo di Rutorto e al Rifugio Venezia sotto il Pelmo: 8,6 km andata e ritorno con 516 m di dislivello, circa 3 h 50.',
      tips: 'Parti da Sagui sopra Zoppè di Cadore: 4,3 km e circa 450 m di salita fino al Rifugio Venezia, poi ritorno per la stessa via, circa 3 h 50 in tutto, misurate da ORMA. Al meglio da giugno a ottobre, quando il sentiero è libero dalla neve.',
      terrainType: 'Strada forestale e sentiero di montagna',
      shadeDesc: 'Per lo più all’ombra in salita tra boschi di larici e abeti; scoperto sui prati di Ciampe de Rutorto, al passo e al rifugio.',
      terrainDesc: 'Una via tranquilla verso uno storico rifugio delle Dolomiti: dalle ultime case di Zoppè di Cadore nel bosco sotto il Pelmo, il “trono degli dei”, fino ai prati di Ciampe de Rutorto e al passo dove il Rifugio Venezia sta sotto la grande parete sud della montagna, con la vista sull’Antelao e sul Cristallo.',
      waterDesc: 'OSM indica una fontanella appena dopo la partenza, e il Ru di Giaz scorre accanto alla forestale in basso; il Rifugio Venezia serve da mangiare e da bere d’estate. Porta acqua e una ciotola per il cane per il sentiero in alto.',
      dogNotes: 'Tieni il cane al guinzaglio vicino alle mucche e al rifugio.',
      startLabel: 'La frazione Sagui sopra Zoppè di Cadore, dove parte il sentiero CAI 471',
      alt: 'Un piccolo rifugio con il tetto scuro e pannelli solari su un dosso erboso tra mughi e larici dorati, con cime frastagliate grigio chiaro dietro sotto un cielo azzurro intenso',
      credit: 'Il Rifugio Venezia, dove la camminata torna indietro (foto del rifugio, un punto con nome sul percorso)',
      start: 'Parti dalla frazione Sagui, in cima a Zoppè di Cadore, il piccolo paese sotto il Pelmo raggiungibile in auto da Forno di Zoldo o da Vodo di Cadore. Parcheggia con attenzione alla fine della strada; OSM indica una fontanella appena dopo la partenza.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero CAI 471 per il Rifugio Venezia. Il sentiero parte come strada forestale accanto al Ru di Giaz e sale tra boschi di larici e abeti. Più in alto diventa un sentiero di montagna che attraversa i prati di Ciampe de Rutorto e sale al Passo di Rutorto, a circa 1.930 m, sotto l’enorme parete sud del Pelmo. Pochi minuti dopo, oltre un cippo in ricordo di John Ball, che salì per primo il Pelmo nel 1857, arrivi al Rifugio Venezia – Alba Maria De Luca. Torna per la stessa via.',
      switches: 'Segnavia CAI 471 da Sagui; la forestale accanto al Ru di Giaz; il sentiero di montagna sui prati di Ciampe de Rutorto; il Passo di Rutorto; oltre il cippo di John Ball fino al Rifugio Venezia; ritorno per la stessa via.',
      hazards: [
        T2_IT('1,6 km sotto il Passo di Rutorto'),
        'Il passo e il rifugio sono aperti e in quota (circa 1.950 m): il tempo può cambiare in fretta, quindi porta uno strato in più per te e acqua per il cane',
        PASTURE_IT,
        HUT_IT,
        'Anche le mountain bike usano il sentiero (il rifugio dice che è stato ripristinato per loro): tieni il cane vicino e fatti da parte quando arriva una bici',
      ],
      more: { 'Fontana Riva del Pont': 'Fontana Riva del Pont', 'Zoppè di Cadore': 'Zoppè di Cadore', 'Vodo di Cadore': 'Vodo di Cadore', 'Sagui': 'Sagui', 'Ru di Giaz': 'Ru di Giaz', 'Ciampe de Rutorto': 'Ciampe de Rutorto', 'Passo di Rutorto': 'Passo di Rutorto', 'Passo Rutorto': 'Passo Rutorto', 'Rifugio Venezia': 'Rifugio Venezia', 'John Ball': 'John Ball' },
    },
  },
  {
    id: 'val-corpassa-cai-555-rifugio-vazzoler',
    code: '555',
    rel: 1616465,
    page: 'https://venetoaroundme.regione.veneto.it/en/node/105021',
    source: { publisher: 'Regione del Veneto, Veneto Around Me (the regional tourism portal)' },
    pageLabelText: 'Regione del Veneto, Veneto Around Me, “Rifugio Mario Vazzoler”: “Capanna Trieste (a place that can be reached by car on an asphalted road with ample free parking), about 1,30 – 2,00 hours on strada silvopastorale s. 555 (Val Corpassa, La Mussaia)”',
    name: 'Rifugio Vazzoler from the Capanna Trieste in Val Corpassa',
    slug: 'rifugio-vazzoler-capanna-trieste-val-corpassa',
    gloss: 'CAI path 555 from the Rifugio Capanna Trieste in the Val Corpassa above Listolade, up the gravel track past waterfalls and springs through the woods under the Civetta to the Rifugio Mario Vazzoler and its alpine garden, and back the same way',
    pageName: 'Rifugio Capanna Trieste → Rifugio Vazzoler',
    loop: false,
    quote: 'Capanna Trieste (a place that can be reached by car on an asphalted road with ample free parking), about 1,30 – 2,00 hours on strada silvopastorale s. 555 (Val Corpassa, La Mussaia)',
    area: 'Val Corpassa – Capanna Trieste – Rifugio Vazzoler (Civetta, Agordino)',
    km1: 4.3,
    distance: 8.5,
    elevation: 593,
    hours: '4.25',
    comment: 'Commune: Taibon Agordino (no commune dog rule found online: national rule). Veneto Natura 2000 measures (DGR 786/2016) set no dog rule beyond the national one; no park or nature reserve on the line (OSM protected areas, 7 Dec 2026). Roads: none; the whole line is the hut’s gravel service track (OSM highway=track, sac_scale hiking, T1). The line is OSM hiking route 555 (relation 1616465, operator Club Alpino Italiano, cai_scale T), 4.3 km one way, chained with no gaps; figures measured by ORMA (EU-DEM 25 m: 1,131 m at the Capanna Trieste, 1,726 m at the hut, known heights 1,135 m and 1,714 m; DIN 33466). No overlap with any ORMA walk.',
    startLabel: 'The Rifugio Capanna Trieste at the end of the Val Corpassa road above Listolade, where CAI path 555 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Rifugio Capanna Trieste, at the end of the narrow road that climbs the Val Corpassa from Listolade, between Agordo and Alleghe. OSM maps a car park by the hut.',
      sequence: 'Follow the red and white signs for CAI path 555 and the Rifugio Vazzoler up the gravel track. It crosses the Corpassa stream at the Pont dele Caiade and climbs in bends through the woods, past the small Capanna Dottor Ginetto and two waterfalls in the Val dei Cantói, then past the spring of Sàs de la Despénsa and the clearings of Pian dele Taie and Pian dei Péz, with the towers of the Civetta growing above. The track ends at the Rifugio Mario Vazzoler, beside the Antonio Segni alpine garden. Come back the same way.',
      switches: 'CAI 555 signs from the Capanna Trieste; over the Pont dele Caiade; up the bends past the Capanna Dottor Ginetto and the waterfalls; past the Sàs de la Despénsa spring and Pian dei Péz; the Rifugio Vazzoler; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for CAI path 555 and the Rifugio Vazzoler from the Capanna Trieste in the Val Corpassa, as the CAI numbers the path, and come back the same way.',
    shapeNote: 'CAI path 555 runs one way, from the Capanna Trieste to the Rifugio Vazzoler (4.3 km). ORMA walks it there and back on the same track: 8.5 km with 593 m of climb, about 4 h 15, the length, climb and time measured by ORMA.',
    elevationText: 'CAI path 555 one way: 4.3 km from the Rifugio Capanna Trieste (1,135 m) to the Rifugio Vazzoler (1,714 m), grade T on OSM. There and back on the same track: 8.5 km with 593 m of climb in all, about 4 h 15, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BY3, ...img('val-corpassa-rifugio-vazzoler.jpg'),
      file: 'Rifugio Vazzoler, 32027 Taibon Agordino, Province of Belluno, Italy.jpg',
      creator: 'Hans Braam',
      date: '6 September 2014',
      distance: 1,
      credit: 'The Rifugio Vazzoler, where the walk turns back',
      alt: 'A large stone mountain hut with red shutters, a wooden balcony and flowers by the door, its sign reading CAI Sez. di Conegliano Rifugio Mario Vazzoler, with larches behind',
    },
    shade: 70,
    heat: 'moderate',
    hazards: [
      'The gravel track is the hut’s service road: keep your dog close when a vehicle passes',
      'The track is steady but steep in places, about 600 m of climb: take it slowly on warm days and give your dog water',
      HUT_EN,
    ],
    terrainType: 'Gravel mountain track',
    shadeDesc: 'Mostly in spruce, beech and larch woods; open at the clearings near the top and at the hut.',
    terrainDesc: 'The classic way into the south side of the Civetta: a wide gravel track that climbs steadily up the wild Val Corpassa, past waterfalls and springs, to the Rifugio Vazzoler, right under the Torre Venezia and the Torre Trieste. Beside the hut is a small alpine garden with the flowers of the Dolomites.',
    waterDesc: 'Two waterfalls and the spring of Sàs de la Despénsa are next to the track, and OSM maps a drinking fountain at the Rifugio Vazzoler, which serves food and drink in summer. Bring water and a bowl for your dog all the same.',
    dogNotes: 'Keep your dog on a lead at the car park and at the hut, and when a vehicle passes.',
    tips: 'Start at the Capanna Trieste in the Val Corpassa: 4.3 km and about 590 m up to the Rifugio Vazzoler, then the same way back, about 4 h 15 in all, measured by ORMA. The road into the Val Corpassa is narrow: drive slowly.',
    desc: 'CAI path 555 up the gravel track of the Val Corpassa, past waterfalls and springs, to the Rifugio Vazzoler under the towers of the Civetta: 8.5 km there and back with 593 m of climb, about 4 h 15.',
    sources: [NATIONAL('the Comune di Taibon Agordino'), N2000],
    links: [NATIONAL_LINK],
    line: { guidefile: 'dolomites-cai-1/cai-1616465.gpx', km: 8.5, ascent: 593, time: '4:15' },
    itName: 'Rifugio Vazzoler dalla Capanna Trieste in Val Corpassa',
    it: {
      gloss: 'il sentiero CAI 555 dal Rifugio Capanna Trieste in Val Corpassa sopra Listolade, su per la strada sterrata oltre cascate e sorgenti nel bosco sotto la Civetta fino al Rifugio Mario Vazzoler e al suo giardino alpino, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 555 su per la sterrata della Val Corpassa, oltre cascate e sorgenti, fino al Rifugio Vazzoler sotto le torri della Civetta: 8,5 km andata e ritorno con 593 m di dislivello, circa 4 h 15.',
      tips: 'Parti dalla Capanna Trieste in Val Corpassa: 4,3 km e circa 590 m di salita fino al Rifugio Vazzoler, poi ritorno per la stessa via, circa 4 h 15 in tutto, misurate da ORMA. La strada della Val Corpassa è stretta: guida piano.',
      terrainType: 'Strada sterrata di montagna',
      shadeDesc: 'Per lo più nel bosco di abeti, faggi e larici; scoperto nelle radure in alto e al rifugio.',
      terrainDesc: 'La classica via verso il versante sud della Civetta: una larga strada sterrata che sale costante nella selvaggia Val Corpassa, oltre cascate e sorgenti, fino al Rifugio Vazzoler, proprio sotto la Torre Venezia e la Torre Trieste. Accanto al rifugio c’è un piccolo giardino alpino con i fiori delle Dolomiti.',
      waterDesc: 'Due cascate e la sorgente di Sàs de la Despénsa sono accanto alla strada, e OSM indica una fontanella al Rifugio Vazzoler, che serve da mangiare e da bere d’estate. Porta comunque acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio al parcheggio e al rifugio, e quando passa un veicolo.',
      startLabel: 'Il Rifugio Capanna Trieste alla fine della strada della Val Corpassa sopra Listolade, dove parte il sentiero CAI 555',
      alt: 'Un grande rifugio di pietra con imposte rosse, un balcone di legno e fiori vicino alla porta, con l’insegna CAI Sez. di Conegliano Rifugio Mario Vazzoler, e larici dietro',
      credit: 'Il Rifugio Vazzoler, dove la camminata torna indietro',
      start: 'Parti dal Rifugio Capanna Trieste, alla fine della stretta strada che sale la Val Corpassa da Listolade, tra Agordo e Alleghe. OSM indica un parcheggio vicino al rifugio.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero CAI 555 per il Rifugio Vazzoler su per la strada sterrata. Attraversa il torrente Corpassa al Pont dele Caiade e sale a tornanti nel bosco, oltre la piccola Capanna Dottor Ginetto e due cascate nella Val dei Cantói, poi oltre la sorgente di Sàs de la Despénsa e le radure di Pian dele Taie e Pian dei Péz, con le torri della Civetta sempre più alte sopra. La strada finisce al Rifugio Mario Vazzoler, accanto al giardino alpino Antonio Segni. Torna per la stessa via.',
      switches: 'Segnavia CAI 555 dalla Capanna Trieste; oltre il Pont dele Caiade; su per i tornanti oltre la Capanna Dottor Ginetto e le cascate; oltre la sorgente di Sàs de la Despénsa e Pian dei Péz; il Rifugio Vazzoler; ritorno per la stessa via.',
      hazards: [
        'La strada sterrata è la strada di servizio del rifugio: tieni il cane vicino quando passa un veicolo',
        'La strada è regolare ma ripida in alcuni tratti, circa 600 m di salita: vai piano nelle giornate calde e dai acqua al cane',
        HUT_IT,
      ],
      more: { 'Val Corpassa': 'Val Corpassa', 'Listolade': 'Listolade', 'Capanna Trieste': 'Capanna Trieste', 'Pont dele Caiade': 'Pont dele Caiade', 'Capanna Dottor Ginetto': 'Capanna Dottor Ginetto', 'Val dei Cantói': 'Val dei Cantói', 'Sàs de la Despénsa': 'Sàs de la Despénsa', 'Pian dele Taie': 'Pian dele Taie', 'Pian dei Péz': 'Pian dei Péz', 'Rifugio Vazzoler': 'Rifugio Vazzoler', 'Antonio Segni': 'Antonio Segni', 'Torre Venezia': 'Torre Venezia', 'Torre Trieste': 'Torre Trieste', 'Taibon Agordino': 'Taibon Agordino' },
    },
  },
];

for (const walk of walks) {
  walk.links = [...walk.links, { label: `OpenStreetMap hiking route ${walk.code} (relation ${walk.rel}), the CAI path’s waymarked line`, url: REL(walk.rel) }];
}

module.exports = {
  batch: 'Dolomites CAI batch 1 (CAI waymarked paths in the Belluno Dolomites, OSM waymarked routes)',
  at: '2026-12-07T18:00:00.000Z',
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
    header: () => 'new-trail Dolomites, CAI waymarked paths batch 1',
  },
  countNote: 'with two Belluno Dolomites walks on CAI waymarked paths: the Rifugio Venezia under the Pelmo from Zoppè di Cadore and the Rifugio Vazzoler in the Val Corpassa.',
  walks,
};

// Valais batch 2 (Outdooractive publishers in the Goms and above Sierre, queue rows 74 Bellwald Tourismus, 78 Crans-Montana
// Tourisme & Congrès and 81 Goms Tourismus): a loop from Bellwald into the Fieschertal and the Kneipp path at Blitzingen.
// Pre-screens scouting/prescreen/bellwald-tourismus.md, crans-montana-tourisme-congres.md and goms-tourismus.md; the 9 walks
// worth reading and 2 refused ones (Les Pahiers, Familles bienvenues) were read in German and Italian, drawn, and their OSM ways,
// shade, communes, commune dog rules and federal protected areas checked on 11 December 2026 (shared notes, screen-valais-2/;
// NOTES.md there lists every walk). Held: Dual Hike Eggen 38972602 (hamlet-discovery walk, 63% on the Bellwald loop), Dual
// Hike Dorf 38896122 (village walk, fold), Dual Hike Ried 38920241 (optional side trip to the white cross, 1 km fold),
// Crans-Montana squirrel path 26641580 and 56364872 (resort centre and lanes), playgrounds walk 57739464 (resort walk),
// Mille-Pattes 26691429 (resort streets and golf), Les Pahiers 26691298 and Familles bienvenues 26691050 (line off OSM).
// Each walk keeps its own publisher. Every walk has the map picture (owner, 10 Dec 2026). Status label on each page: Geöffnet.
'use strict';

const OA = id => `https://www.outdooractive.com/de/r/${id}`;
const BOARDS = { '19116837': 'Goms Tourismus', '805212912': 'Bellwald Tourismus' };
const BOARD_MONTHS = (months, name, oa) => ({ months, source: { label: `${BOARDS[oa]}, ${name} (Outdooractive, best season)`, url: OA(oa), accessedAt: '2026-12-11' } });

const BELLWALD = {
  name: 'Bellwald Tourismus',
  publisher: 'Bellwald Tourismus (the Bellwald tourist board, on Outdooractive)',
  operator: 'Bellwald Tourismus',
  authority: 'Bellwald Tourismus',
  portal: 'Bellwald Tourismus on Outdooractive',
  tag: 'tourist board',
};
const GOMS = {
  name: 'Goms Tourismus',
  publisher: 'Goms Tourismus (the Goms valley tourist board, on Outdooractive)',
  operator: 'Goms Tourismus',
  authority: 'Goms Tourismus',
  portal: 'Goms Tourismus on Outdooractive',
  tag: 'tourist board',
};

const VALAIS_RULE = 'Valais law on animal protection and dogs (AGTSchG, SGS 455.1), art. 30: a lead in built-up areas, near schools, play and sports grounds, on public transport and at its stops, in busy public places, beside busy roads, near livestock and where signed; under control elsewhere; communes may decide otherwise';
const BELLWALD_RULE = 'Gemeinde Bellwald, Reglement über die öffentliche Sicherheit (Urversammlung 12 March 2015; listed on the commune site with the date 1 June 2016), art. 24 para. 3: an offence to keep a dog off the lead outside the areas the commune or the canton sets aside; https://gemeinde.bellwald.ch/fileadmin/Mediendatenbank_BellwaldGemeinde/Dokumente/Reglemente/reglementueberdieoeffentlichesicherheit.pdf';
const FIESCHERTAL_RULE = 'Gemeinde Fieschertal, Polizeireglement (10 March 2021), art. 11 letters d and e: dog waste picked up, and the lead orders of Valais art. 30 followed; no commune lead rule of its own; https://www.fieschertal.ch/dienste/reglemente?action=get_file&id=56&resource_link_id=311 (scanned PDF, read by OCR on 11 December 2026)';
const GOMS_RULE = 'Gemeinde Goms (Blitzingen), Polizeireglement (6 July 2022), art. 28 para. 2: besides the lead rule of Valais art. 30, dogs on a lead within the village and under control outside; para. 3: the council may name places closed to dogs (none found published); https://www.gemeinde-goms.ch/files/Online-Schalter/reglemente/20220706_Polizeireglement.pdf';
const PROTECTED = 'geo.admin.ch (Swiss federal geoportal) identify, 11 December 2026: no federal hunting reserve, wildlife rest zone, raised or fen bog, moorland, floodplain, amphibian site, dry meadow, bird reserve, park or BLN landscape on these lines (control point in the Aletsch BLN answered)';

const walks = [
  {
    id: "bellwald-egga-fieschertal-st-anna",
    oaId: "805212912",
    name: "From Bellwald down to the Fieschertal and back up by St. Anna",
    slug: "bellwald-egga-fieschertal-st-anna",
    gloss: "a loop from the sunny village of Bellwald by the hamlets of Ried and Egga, down into the Fieschertal and back up by the St. Anna chapel, with wide views over the Goms",
    pageName: "Rundwanderung von Bellwald über das Fieschertal zurück nach Bellwald",
    quote: "Strecke 9,3 km · Dauer 3:15 h · Aufstieg 409 hm · Abstieg 410 hm · Höchster Punkt 1.589 m · Tiefster Punkt 1.179 m",
    loop: true,
    area: "Bellwald – Egga – Fieschertal",
    km1: 9.3,
    distance: 9.3,
    elevation: 409,
    hours: "3.25",
    comment: "A loop as the board draws it: 9.3 km, 409 m up and 410 m down, 3:15 h; no grade published, the page says the path is well made but steep in places and needs sure footing. Drawn 9.30 km on 37 OSM ways, clean loop, guide on the line 96%, line on the guide 96%. From Bellwald by the hamlets of Ried and Egga over meadows, down into the Fieschertal by Wichel and Gibelegga and back up by the St. Anna chapel: a mountain walk, 77% on paths. Communes: Bellwald (lead on all commune land outside areas it marks, art. 24 para. 3 of its safety regulation), Fieschertal (no commune lead rule; Valais art. 30). The board’s own safety notes ask walkers to keep dogs on a lead and to pass herds and livestock-guarding dogs calmly. Roads: none tertiary or bigger; lanes 19% (the Geerestrasse, an access-only lane, and village lanes in Bellwald). OSM: paths T1 or untagged, no T2. geo.admin: no federal reserve, rest zone or inventory object. No month grid on the page: season from the snow estimate. Map picture.",
    startLabel: "Bellwald, by the cable-car top station",
    guidance: {
      mode: 'landmarks',
      start: "Start in Bellwald by the top station of the cable car from Fürgangen (MGB train to Fürgangen-Bellwald, then the cable car; or by road from Fiesch through Fürgangen, with car parks in the village).",
      sequence: "From Bellwald follow the signed paths through the village and on to the hamlet of Ried, then over the meadows to Egga. From Egga the path drops, steeply in places, into the Fieschertal by Wirbel and Wichel. Climb back by Gibelegga and the St. Anna chapel to Bellwald.",
      switches: "From Bellwald to Ried and over the meadows to Egga; down into the Fieschertal by Wirbel and Wichel; back up by Gibelegga and the St. Anna chapel to Bellwald.",
    },
    routeNumbers: "From Bellwald along the signed paths by Ried and Egga down into the Fieschertal, then back up by Wichel, Gibelegga and St. Anna to Bellwald, as Bellwald Tourismus describes it.",
    shapeNote: "One loop, as Bellwald Tourismus draws it: out by Ried and Egga, down into the Fieschertal and back up by St. Anna to Bellwald.",
    elevationText: "Official: 9.3 km, 409 m up and 410 m down, 3:15 h, between 1,179 m in the Fieschertal and 1,589 m in Bellwald (Bellwald Tourismus on Outdooractive).",
    photo: null,
    photoWanted: "a photo of the path between Egga and the Fieschertal, or of the St. Anna chapel above Bellwald",
    shade: 33,
    heat: "moderate",
    hazards: ["The path is steep in places on the way down into the Fieschertal and on the climb back, as the board warns: sure footing needed, and keep your dog close", "Cattle and sheep graze the meadows in summer and livestock-guarding dogs may be with the herds: lead on, keep well away from the herd and stay calm", "The climb of about 400 m back to Bellwald comes at the end: carry water for your dog"],
    terrainType: "Mountain paths and village lanes",
    shadeDesc: "Mostly open over the meadows; about a third in larch woods on the slopes of the Fieschertal.",
    terrainDesc: "Mostly narrow mountain paths over meadows and through larch woods, steep in places on the descent into the Fieschertal and the climb back, with village lanes in Bellwald and a quiet access lane.",
    waterDesc: "Fountains in Bellwald in the first 400 m; small streams cross the path in the Fieschertal. Bring water and a bowl for the climb back.",
    dogNotes: "Bellwald asks for a lead on all its land outside the areas it marks for dogs, and the board asks walkers to keep dogs on a lead: keep your dog on a lead for the whole walk. In the Fieschertal, Valais law asks for a lead near livestock, at bus stops and beside busy roads.",
    tips: "Start in Bellwald: a 9.3 km loop with 409 m of climb, about 3 h 15. Wear boots with a good grip for the steep stretches.",
    desc: "A mountain loop from Bellwald over meadows by Ried and Egga, down into the Fieschertal and back up by the St. Anna chapel. 9.3 km, about 3 h 15.",
    sources: [BELLWALD_RULE, FIESCHERTAL_RULE, VALAIS_RULE, PROTECTED],
    links: [],
    line: { km: 9.3, ascent: 409, time: "3:15" },
    source: BELLWALD,
    itName: "Da Bellwald giù nel Fieschertal e ritorno per Sant’Anna",
    it: {
      gloss: "un anello dal soleggiato paese di Bellwald per le frazioni di Ried ed Egga, giù nel Fieschertal e di nuovo su per la cappella di Sant’Anna, con ampie vedute sul Goms",
      desc: "Un anello di montagna da Bellwald sui prati per Ried ed Egga, giù nel Fieschertal e di nuovo su per la cappella di Sant’Anna. 9,3 km, circa 3 h 15.",
      tips: "Parti da Bellwald: un anello di 9,3 km con 409 m di dislivello, circa 3 h 15. Usa scarponi con una buona suola per i tratti ripidi.",
      terrainType: "Sentieri di montagna e stradine di paese",
      shadeDesc: "Per lo più aperto sui prati; circa un terzo nei boschi di larici sui versanti del Fieschertal.",
      terrainDesc: "Per lo più stretti sentieri di montagna su prati e tra boschi di larici, a tratti ripidi nella discesa verso il Fieschertal e nella risalita, con stradine di paese a Bellwald e una tranquilla strada d’accesso.",
      waterDesc: "Fontane a Bellwald nei primi 400 m; piccoli ruscelli attraversano il sentiero nel Fieschertal. Porta acqua e una ciotola per la risalita.",
      dogNotes: "Bellwald chiede il guinzaglio su tutto il suo territorio, salvo nelle aree segnalate per i cani, e l’ente turistico chiede di tenere i cani al guinzaglio: tieni il cane al guinzaglio per tutta la passeggiata. Nel Fieschertal la legge vallesana chiede il guinzaglio vicino al bestiame, alle fermate degli autobus e accanto alle strade trafficate.",
      startLabel: "Bellwald, presso la stazione a monte della funivia",
      start: "Parti da Bellwald, presso la stazione a monte della funivia da Fürgangen (treno MGB fino a Fürgangen-Bellwald, poi la funivia; oppure in auto da Fiesch passando per Fürgangen, con parcheggi in paese).",
      sequence: "Da Bellwald segui i sentieri segnalati attraverso il paese fino alla frazione di Ried, poi sui prati fino a Egga. Da Egga il sentiero scende, a tratti ripido, nel Fieschertal passando per Wirbel e Wichel. Risali per Gibelegga e la cappella di Sant’Anna fino a Bellwald.",
      switches: "Da Bellwald a Ried e sui prati fino a Egga; giù nel Fieschertal per Wirbel e Wichel; di nuovo su per Gibelegga e la cappella di Sant’Anna fino a Bellwald.",
      hazards: ["Il sentiero è a tratti ripido nella discesa verso il Fieschertal e nella risalita, come avverte l’ente turistico: serve passo sicuro, e tieni il cane vicino", "D’estate mucche e pecore pascolano sui prati e con le greggi possono esserci cani da protezione: guinzaglio, stai lontano dal gregge e mantieni la calma", "La risalita di circa 400 m verso Bellwald arriva alla fine: porta acqua per il cane"],
    },
  },
  {
    id: "goms-kneippweg-blitzingen",
    oaId: "19116837",
    name: "The Kneipp path above Blitzingen by Wiler and Ammere",
    slug: "kneippweg-blitzingen",
    gloss: "a short round above the Goms village of Blitzingen on one of the longest natural Kneipp paths in Switzerland, over meadows and cold mountain streams by the hamlets of Wiler and Ammere",
    pageName: "Kneippweg Blitzingen",
    quote: "Leicht · Strecke 2,8 km · Dauer 1:30 h · Aufstieg 180 hm · Abstieg 175 hm · Höchster Punkt 1.470 m · Tiefster Punkt 1.288 m",
    loop: false,
    season: BOARD_MONTHS([6, 7, 8, 9, 10], "Kneippweg Blitzingen", '19116837'),
    area: "Blitzingen – Wiler – Ammere",
    km1: 2.8,
    distance: 2.8,
    elevation: 180,
    hours: "1.5",
    comment: "Published as a round of 2.8 km, 180 m up and 175 m down, 1:30 h, Leicht; the board’s line runs from the car park at the Chaschtebiel turning to the village square of Blitzingen, 230 m apart, so it is built as the board draws it, not there and back. Drawn 3.01 km on 19 OSM ways, clean line, guide on the line 100%, line on the guide 98% (7% over the published km, within 10%). Up the Wilerstrasse, through a 25 m underpass in the avalanche dam (a quiet lane), then on the Kneipp path over meadows and streams by the hamlets of Wiler and Ammere to the high point, and down the hiking path to the village: a nature walk with Kneipp stations. Commune: Goms (Blitzingen; lead in the village, under control outside, Polizeireglement 2022 art. 28). Roads: none tertiary or bigger (the Furkastrasse is only at the car park); lanes 28%. OSM: no T2. geo.admin: no federal reserve, rest zone or inventory object. Board months June to October; the path is set up each year on 6 June. Map picture.",
    startLabel: "Blitzingen, car park at the Chaschtebiel turning",
    guidance: {
      mode: 'landmarks',
      start: "Start at the public car park in Blitzingen at the turning from the Furkastrasse towards Chaschtebiel (MGB train to Blitzingen station, a few minutes away).",
      sequence: "From the car park follow the lane uphill and through the short underpass in the avalanche dam. Then follow the Kneipp path signs over the meadows past the hamlets of Wiler and Ammere, with barefoot stations in the cold mountain streams, up to the highest point. From there follow the hiking path back down to the village square of Blitzingen.",
      switches: "From the car park up the lane and through the underpass in the avalanche dam; along the Kneipp path past Wiler and Ammere to the high point; down the hiking path to the village square.",
    },
    routeNumbers: "From the car park at the Chaschtebiel turning in Blitzingen up the lane through the avalanche dam, along the Kneipp path past Wiler and Ammere to the high point and down to the village square, as Goms Tourismus describes it.",
    shapeNote: "A round from the car park at the Chaschtebiel turning back to the village square of Blitzingen, as Goms Tourismus draws it; the line ends about 230 m from the car park, a few minutes along the village lanes.",
    elevationText: "Official: 2.8 km, 180 m up and 175 m down, 1:30 h with time for the Kneipp stations, between 1,288 m and 1,470 m (Goms Tourismus on Outdooractive).",
    photo: null,
    photoWanted: "a photo of the Kneipp path in the meadows above Blitzingen, or of one of its stream stations",
    shade: 29,
    heat: "moderate",
    hazards: ["The first stretch is a quiet lane through a short underpass in the avalanche dam: lead on there", "The Kneipp basins and barefoot stations are for people: keep your dog out of them", "Cattle may graze the meadows in summer: Valais law asks for a lead near livestock"],
    terrainType: "Tracks, meadow paths and quiet lanes",
    shadeDesc: "Mostly open over the meadows, with some shade in the woods along the streams.",
    terrainDesc: "Gravel tracks and meadow paths on the slope above the village, with streams to wade, a short climb of about 180 m, and quiet lanes at the start and in Blitzingen.",
    waterDesc: "A spring by the path at Wiler, about 600 m in; mountain streams at the Kneipp stations; fountains on the village square of Blitzingen at the end. Bring a bowl.",
    dogNotes: "Goms asks for a lead in the village of Blitzingen and its hamlets, and for your dog to be under control elsewhere; Valais law adds a lead near livestock and at the station.",
    tips: "Start in Blitzingen: a 2.8 km round with 180 m of climb, about 1 h 30 with the Kneipp stations. Shorts or trousers you can roll up help at the streams. Open from 6 June.",
    desc: "A short round above Blitzingen on a natural Kneipp path, over meadows and through cold mountain streams by old hamlets, back down to the village. 2.8 km, about 1 h 30.",
    sources: [GOMS_RULE, VALAIS_RULE, PROTECTED],
    links: [],
    line: { km: 2.8, ascent: 180, time: "1:30", thereAndBack: false },
    source: GOMS,
    itName: "Il percorso Kneipp sopra Blitzingen per Wiler e Ammere",
    it: {
      gloss: "un breve giro sopra il paese di Blitzingen, nel Goms, su uno dei più lunghi percorsi Kneipp naturali della Svizzera, tra prati e freddi ruscelli di montagna per le frazioni di Wiler e Ammere",
      desc: "Un breve giro sopra Blitzingen su un percorso Kneipp naturale, tra prati e freddi ruscelli di montagna oltre antiche frazioni, e ritorno in paese. 2,8 km, circa 1 h 30.",
      tips: "Parti da Blitzingen: un giro di 2,8 km con 180 m di dislivello, circa 1 h 30 con le stazioni Kneipp. Pantaloni corti o da arrotolare aiutano ai ruscelli. Aperto dal 6 giugno.",
      terrainType: "Sterrate, sentieri nei prati e stradine tranquille",
      shadeDesc: "Per lo più aperto sui prati, con un po’ d’ombra nei boschetti lungo i ruscelli.",
      terrainDesc: "Strade sterrate e sentieri nei prati sul pendio sopra il paese, con ruscelli da guadare, una breve salita di circa 180 m e stradine tranquille all’inizio e a Blitzingen.",
      waterDesc: "Una sorgente lungo il sentiero a Wiler, a circa 600 m dalla partenza; ruscelli di montagna alle stazioni Kneipp; fontane sulla piazza di Blitzingen alla fine. Porta una ciotola.",
      dogNotes: "Il comune di Goms chiede il guinzaglio nel paese di Blitzingen e nelle sue frazioni, e altrove il cane sotto controllo; la legge vallesana aggiunge il guinzaglio vicino al bestiame e alla stazione.",
      startLabel: "Blitzingen, parcheggio al bivio per Chaschtebiel",
      start: "Parti dal parcheggio pubblico di Blitzingen al bivio dalla Furkastrasse verso Chaschtebiel (treno MGB fino alla stazione di Blitzingen, a pochi minuti).",
      sequence: "Dal parcheggio segui la stradina in salita e attraverso il breve sottopasso nel vallo antivalanga. Poi segui i cartelli del percorso Kneipp sui prati oltre le frazioni di Wiler e Ammere, con stazioni a piedi nudi nei freddi ruscelli di montagna, fino al punto più alto. Da lì segui il sentiero escursionistico giù fino alla piazza del paese di Blitzingen.",
      switches: "Dal parcheggio su per la stradina e attraverso il sottopasso nel vallo antivalanga; lungo il percorso Kneipp oltre Wiler e Ammere fino al punto più alto; giù per il sentiero fino alla piazza del paese.",
      hazards: ["Il primo tratto è una stradina tranquilla che passa in un breve sottopasso nel vallo antivalanga: lì metti il guinzaglio", "Le vasche Kneipp e le stazioni a piedi nudi sono per le persone: tieni il cane fuori", "D’estate le mucche possono pascolare sui prati: la legge vallesana chiede il guinzaglio vicino al bestiame"],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oaId);

module.exports = {
  batch: 'Valais batch 2 (Bellwald Tourismus and Goms Tourismus on Outdooractive)',
  at: '2026-12-11T23:30:00.000Z',
  source: { ...BELLWALD, header: () => 'Bellwald Tourismus, Crans-Montana Tourisme & Congrès and Goms Tourismus on Outdooractive, queue rows 74, 78 and 81, screened 11 December 2026; Valais dog law art. 30 and the Bellwald, Fieschertal and Goms commune rules' },
  countNote: 'with a loop from Bellwald into the Fieschertal and the Kneipp path at Blitzingen in the Goms (both with the map picture until a photo comes).',
  walks,
};

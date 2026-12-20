// Photo-held walks, batch holds-leftovers-1 (release-holds lane, 16 December 2026). Leftover rows of the backoffice
// photo sheet (tab Photo requests): rows 153 and 154 (Upper Engadin, held in Engadin batch 2 on 4 November 2026 for no
// photo within 30 m, then dropped from holds-switzerland-1 because their pages had not been captured) and rows 437 and
// 450 (Trentino winter walks). Owner, 10 December 2026 (scouting/RULES.md, Photo): a walk that passes every other check
// but has no photo that meets the rules is built with `photo: null` and goes live with its ORMA route map as the
// picture, keeping the Verified seal. Each walk was checked again against RULES.md on 16 December 2026.
// Pages: the Outdooractive pages were captured on 16 December 2026 through the built-in browser (ld+json line cached in
// ~/.cache/orma/board-lines, page text in the lane’s notes); nothing was fetched from outdooractive.com by this build.
// Protected areas: geo.admin.ch identify on the drawn line (federal inventories, hunting and bird reserves, parks,
// wildlife rest zones). Communes: geo.admin.ch commune boundaries, sampled along each line. Dog rules: each commune’s
// police law, read in the Engadin commune survey of November 2026 and checked live on 16 December 2026.
// Roads and grade from the OSM tags of the board’s line (OSM API, 16 December 2026).
// Dropped, with the reason, in the PR: row 437 (Santel – Meriz: about 180 m along the La Rocca ski run from the Santel
// lift base, winter rule “no stretch along a ski run”), row 450 (Serrada – Baita Tonda: the page offers the ski run as
// another way up for the first stretch of the military road, variant wording).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;
const ACC = '2026-12-16';

const ENGADIN = {
  name: 'Engadin Tourismus AG',
  publisher: 'Engadin Tourismus AG (the Engadin St. Moritz regional tourist board, on Outdooractive)',
  operator: 'Engadin Tourismus AG',
  authority: 'Engadin Tourismus AG',
  portal: 'Engadin Tourismus AG on Outdooractive',
  tag: 'tourist board',
};

const GR_SOURCE = commune => `Canton of Graubünden, Veterinärgesetz (BR 914.000) Art. 64 Abs. 2: no cantonal lead rule, communes regulate; ${commune}`;
const BEVER_URL = 'https://www.gemeinde-bever.ch/fileadmin/user_upload/PDFs/PDFs_Gesetze/Polizeigesetz.pdf';
const SAMEDAN_URL = 'https://www.samedan.ch/public/upload/assets/1095/6.61%20Polizeigesetz_V1%20Publikation.pdf';
const LAPUNT_URL = 'https://gemeinde-lapunt.ch/files/online-schalter/gesetze-und-verordnungen/polizeigesetz-27.07.2023.pdf';
const MAP_NOTE = 'No photo on the walk that meets the rules (none within 30 m of the line): built with the ORMA route map (owner, 10 Dec 2026).';

const walks = [
  // ------------------------------------------------------------ row 153: Gravatscha Innauen loop (Bever)
  {
    id: 'engadin-gravatscha-innauen',
    row: 153,
    oa: 56679396,
    name: 'Gravatscha floodplain loop from Bever',
    slug: 'gravatscha-innauen-loop-bever',
    gloss: 'a flat loop on the revitalised Inn floodplain below Bever, from the Isellas car park along the Gravatscha track past the Lej Gravatscha pond to the Gravatscha campsite by the Samedan airfield, and back on the riverside path along the Inn',
    pageName: 'Percorso ad anello Gravatscha Innauen',
    loop: true,
    photo: null,
    photoWanted: 'a summer photo on the path within 30 m of the line, ideally the Lej Gravatscha pond or the Inn floodplain',
    quote: 'Facile · Distanza 3,1 km · Durata 0:45 h · Salita 8 m · Discesa 8 m · Punto più alto 1.702 m · Percorso ad anello · “Con la rivitalizzazione delle piane alluvionali di Bever, il luogo ha guadagnato in attrattiva e fascino unico”',
    area: 'Bever (Isellas) – Gravatscha track – Lej Gravatscha – Gravatscha campsite (Samedan airfield) – Inn riverside path – Bever (Bever, Samedan)',
    km1: 3.1,
    distance: 3.1,
    elevation: 8,
    hours: '0.75',
    comment: `Communes: Bever and Samedan (geo.admin.ch commune boundaries, 9 points). Bever, Polizeigesetz (2007, rev. 2022) Art. 14, and Samedan, Polizeigesetz 6.61 Art. 17 and 22: a lead in the settlement area, no unsupervised dogs, and meadows and pastures (Samedan: hay meadows) closed to dogs from 15 May to 30 September: off-path rule, stated, not a walk ban. Protected areas (geo.admin.ch identify on the drawn line, 16 Dec 2026): the federal alluvial zone Isla Glischa – Arvins – Seglias (Auengebiet of national importance, no. 190; the federal ordinance sets no access or dog rule) and the wildlife rest zone Muottas, Val Champagna, Tschainas (no. 138, binding, 20 Dec–30 Apr, crossing on the marked path allowed); no hunting reserve, bird reserve or park. Bever publishes no ordinance of its own for the floodplain (commune law page and its Innauen pages, 16 Dec 2026). Roads (OSM on the board’s line): the Via Isellas (unclassified) 150 m and the lane by the airfield (Plazza aviatica) 50 m, with 30 m of service and asphalt track: about 230 m in all, under 300 m; the rest is the Gravatscha gravel track and riverside paths. OSM sac_scale hiking (T1) on 830 m of the riverside path. Shares no stretch with another ORMA walk. Page captured 16 Dec 2026: no closure or notice. Between 1,694 m and 1,702 m; the page capture does not show months, so the season is the snow estimate from the high point (the Gravatscha track is a cross-country ski track in winter). ${MAP_NOTE}`,
    startLabel: 'The Isellas car park at Bever, by the information board on the Innauen project, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Isellas car park just below Bever, on the Via Isellas, where an information board explains the Innauen project, the board’s start. Bever station is a short walk away.',
      sequence: 'From the car park take the Gravatscha gravel track south across the floodplain. After about 400 m it passes the Lej Gravatscha pond; keep on the track along the revitalised Inn to the Gravatscha campsite and the restaurant by the Samedan airfield, about 1.5 km from the start. Turn back north past the campsite on the riverside path, which follows the Inn back to the Lej Gravatscha pond: from the dam you may see water birds, and the signs of the beavers. Go on past the pond to the Via Isellas and follow it back to the car park.',
      switches: 'Gravatscha track south from the Isellas car park; past the Lej Gravatscha pond; on along the Inn to the Gravatscha campsite by the Samedan airfield; back north on the riverside path along the Inn; past the pond to the Via Isellas; along the Via Isellas to the car park.',
    },
    routeNumbers: 'From the Isellas car park at Bever, south on the Gravatscha track past the Lej Gravatscha pond to the Gravatscha campsite by the Samedan airfield, then back north on the riverside path along the Inn to Bever, as Engadin Tourismus AG describes the loop.',
    shapeNote: 'A loop from the Isellas car park at Bever round the Lej Gravatscha floodplain, as Engadin Tourismus AG describes and draws it (3.1 km, 8 m of climb, 0:45 h).',
    elevationText: 'Official 3.1 km loop, 8 m up and down, 0:45 h, Facile (Engadin Tourismus AG, Outdooractive 56679396), between 1,694 m and 1,702 m. The stored line follows the board’s own line.',
    shade: 5,
    heat: 'moderate',
    hazards: [
      'From 15 May to 30 September dogs may not enter the meadows and pastures of Bever and Samedan: keep your dog on the path across the floodplain',
      'The Inn and its side channels run fast after rain and in the snowmelt: keep your dog out of the river',
      'The loop passes the lane by the Samedan airfield and the Via Isellas back to the car park: keep your dog on a lead there',
    ],
    terrainType: 'A level gravel track and riverside paths, with about 230 m of quiet lanes',
    shadeDesc: 'Open almost the whole way, across the floodplain; only a few trees along the Inn.',
    terrainDesc: 'A level family loop on the Inn floodplain between Bever and Samedan, where the river was freed from its dams and now shapes its own bed again: past the Lej Gravatscha pond, barbecue places and benches, with birds on the water and the signs of the beavers along the banks, and the peaks of the Upper Engadin all round.',
    waterDesc: 'No drinking fountain is listed on the page; the restaurant by the Gravatscha campsite is on the way. The Inn runs fast: carry water for your dog rather than letting it drink from the river.',
    dogNotes: 'Keep your dog on a lead in the village at the start and on the path across the floodplain: Bever and Samedan require a lead in their settlement areas, no dog may run unsupervised, and from 15 May to 30 September dogs may not enter the meadows and pastures.',
    tips: 'Start at the Isellas car park at Bever: 3.1 km with hardly any climb, 45 min as the board lists. Bring binoculars for the birds on the Lej Gravatscha.',
    desc: 'A level loop on the revitalised Inn floodplain at Bever, past the Lej Gravatscha pond to the Gravatscha campsite and back along the river: 3.1 km, 45 min as Engadin Tourismus AG lists.',
    sources: [
      GR_SOURCE(`Commune of Bever, Polizeigesetz (3 Oct 2007, partly revised 12 Sep 2022), Art. 14: “Hunde sind im gesamten Siedlungsgebiet … an der Leine zu führen. Während der Vegetationszeit vom 15. Mai bis 30. September dürfen Hunde die Wiesen und Weiden nicht betreten” (${BEVER_URL}); Commune of Samedan, Polizeigesetz 6.61, Art. 17: lead in the whole settlement area, no unsupervised dogs; Art. 22: hay meadows closed 15 May–30 September (${SAMEDAN_URL})`),
      'geo.admin.ch (Swiss federal geoportal), identify on the drawn line, 16 Dec 2026: the line runs in the federal alluvial zone Isla Glischa – Arvins – Seglias (no. 190, no access or dog rule) and crosses the wildlife rest zone Muottas, Val Champagna, Tschainas (no. 138, binding, 20 Dec–30 Apr, crossing on the marked path allowed); no hunting reserve, bird reserve, national park or other park',
    ],
    links: [
      { label: 'Commune of Bever, Polizeigesetz (PDF), Art. 14: dogs', url: BEVER_URL },
      { label: 'Commune of Samedan, Polizeigesetz 6.61 (PDF), Art. 17 and 22', url: SAMEDAN_URL },
      { label: 'Federal inventory of alluvial zones: Isla Glischa – Arvins – Seglias (no. 190), object sheet', url: 'https://api3.geo.admin.ch/featureattachments/ch.bafu.bundesinventare-auen/objectsheets/2017revision/nr190.pdf' },
    ],
    line: { km: 3.12, ascent: 8, time: '0:45' },
    itName: 'Anello di Gravatscha nelle golene dell’Inn a Bever',
    it: {
      gloss: 'un anello pianeggiante nella piana alluvionale rivitalizzata dell’Inn sotto Bever, dal parcheggio Isellas lungo la strada sterrata di Gravatscha oltre lo stagno di Lej Gravatscha fino al campeggio di Gravatscha presso l’aerodromo di Samedan, e ritorno sul sentiero lungo l’Inn',
      desc: 'Un anello pianeggiante nella piana alluvionale rivitalizzata dell’Inn a Bever, oltre lo stagno di Lej Gravatscha fino al campeggio di Gravatscha e ritorno lungo il fiume: 3,1 km, 45 min come indica Engadin Tourismus AG.',
      tips: 'Parti dal parcheggio Isellas a Bever: 3,1 km quasi senza dislivello, 45 min come indica il portale. Porta un binocolo per gli uccelli sul Lej Gravatscha.',
      terrainType: 'Una strada sterrata pianeggiante e sentieri lungo il fiume, con circa 230 m di stradine tranquille',
      shadeDesc: 'Al sole quasi per tutto il percorso, attraverso la piana; solo pochi alberi lungo l’Inn.',
      terrainDesc: 'Un anello pianeggiante per famiglie nella piana alluvionale dell’Inn tra Bever e Samedan, dove il fiume è stato liberato dagli argini e torna a modellare il proprio letto: oltre lo stagno di Lej Gravatscha, aree grill e panchine, con uccelli sull’acqua e le tracce dei castori lungo le rive, e le cime dell’Alta Engadina tutto intorno.',
      waterDesc: 'La scheda non indica fontanelle; il ristorante presso il campeggio di Gravatscha è lungo il percorso. L’Inn scorre veloce: porta acqua per il cane invece di farlo bere dal fiume.',
      dogNotes: 'Tieni il cane al guinzaglio in paese alla partenza e sul sentiero attraverso la piana: Bever e Samedan chiedono il guinzaglio nelle zone abitate, nessun cane può essere lasciato libero senza sorveglianza e dal 15 maggio al 30 settembre i cani non possono entrare nei prati e nei pascoli.',
      startLabel: 'Il parcheggio Isellas a Bever, presso il pannello informativo sul progetto Innauen, la partenza ufficiale',
      start: 'Parti dal parcheggio Isellas appena sotto Bever, sulla Via Isellas, dove un pannello informativo spiega il progetto Innauen, la partenza indicata dal portale. La stazione di Bever è a pochi passi.',
      sequence: 'Dal parcheggio prendi la strada sterrata di Gravatscha verso sud attraverso la piana. Dopo circa 400 m passa accanto allo stagno di Lej Gravatscha; prosegui sulla strada lungo l’Inn rivitalizzato fino al campeggio di Gravatscha e al ristorante presso l’aerodromo di Samedan, a circa 1,5 km dalla partenza. Torna verso nord oltre il campeggio sul sentiero lungo il fiume, che segue l’Inn fino allo stagno di Lej Gravatscha: dall’argine puoi vedere uccelli acquatici e le tracce dei castori. Prosegui oltre lo stagno fino alla Via Isellas e seguila fino al parcheggio.',
      switches: 'Strada sterrata di Gravatscha verso sud dal parcheggio Isellas; oltre lo stagno di Lej Gravatscha; avanti lungo l’Inn fino al campeggio di Gravatscha presso l’aerodromo di Samedan; ritorno verso nord sul sentiero lungo l’Inn; oltre lo stagno fino alla Via Isellas; lungo la Via Isellas fino al parcheggio.',
      hazards: [
        'Dal 15 maggio al 30 settembre i cani non possono entrare nei prati e nei pascoli di Bever e Samedan: tieni il cane sul sentiero attraverso la piana',
        'L’Inn e i suoi bracci laterali scorrono veloci dopo la pioggia e durante il disgelo: tieni il cane fuori dal fiume',
        'L’anello passa sulla stradina presso l’aerodromo di Samedan e sulla Via Isellas fino al parcheggio: lì tieni il cane al guinzaglio',
      ],
    },
  },
  // ------------------------------------------------------------ row 154: La Punt – Madulain forest trail
  {
    id: 'engadin-la-punt-forest-route',
    row: 154,
    oa: 23436578,
    name: 'La Punt – Madulain forest nature trail',
    slug: 'la-punt-madulain-forest-nature-trail',
    gloss: 'a short loop on the forest nature trail between La Punt Chamues-ch and Madulain, on forest roads, paths and meadow stretches through the larch and stone-pine forest above the Inn, past 34 labelled plants and 11 carved wooden animals',
    pageName: 'Percorso didattico della foresta La Punt - Madulain',
    loop: true,
    photo: null,
    photoWanted: 'a summer photo on the path within 30 m of the line, ideally the forest trail or one of the carved wooden animals',
    quote: 'Facile · Distanza 2,4 km · Durata 0:52 h · Salita 146 m · Discesa 146 m · Punto più alto 1.834 m · Percorso ad anello · “Bello percorso didattico tra La Punt e Madulain”',
    area: 'La Punt Chamues-ch (forest edge towards Madulain) – forest nature trail – God Ars – La Punt Chamues-ch (La Punt Chamues-ch, Madulain)',
    km1: 2.4,
    distance: 2.4,
    elevation: 146,
    hours: '0.87',
    comment: `Communes: La Punt Chamues-ch at the start and end, Madulain for most of the loop (geo.admin.ch commune boundaries, 9 points). La Punt Chamues-ch, Polizeigesetz (consolidated 27 Jul 2023) Art. 21 Abs. 2: no unsupervised dogs; a lead on playgrounds, in forests and on grazed pastures: lead line. Madulain publishes no police law online (commune law page). Protected areas (geo.admin.ch identify on the drawn line, 16 Dec 2026): the wildlife rest zone God Ars, God sur Sassella (no. 113, binding, communal decision 2003): no access on foot or for winter sports from 20 Dec to 30 Apr, so the walk is listed May to October; no federal hunting reserve, bird reserve, alluvial zone or park. Roads (OSM on the board’s line): none; forest roads (track grade 2–4) about 1.9 km and paths about 0.5 km. OSM sac_scale not set (T1). The page says the trail can be walked in either direction: the same loop, not a variant. Shares no stretch with another ORMA walk. Page captured 16 Dec 2026: no closure or notice. Between 1,705 m and 1,834 m. ${MAP_NOTE}`,
    startLabel: 'The edge of the forest at the south-east end of La Punt Chamues-ch, towards Madulain, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the edge of the forest at the south-east end of La Punt Chamues-ch, on the Madulain side of the village (the Curtins lane), where the forest nature trail begins, the board’s start.',
      sequence: 'Follow the nature-trail signs into the forest on a forest road, then a short path, and climb gently north-east through the larch and stone-pine forest above the Inn towards Madulain, past the labelled trees and plants and the carved wooden animals. After about 1.2 km the loop reaches its highest point, about 1,834 m, and turns back south-west on a higher forest road across the slope, with stretches of meadow and the picnic area with its fountain. Come down on the forest road and a last path to the forest edge and the start. The board says the loop can be walked in either direction.',
      switches: 'Forest road into the forest from La Punt; gentle climb north-east towards Madulain past the plant labels and wooden animals; high point at about 1,834 m; back south-west on the higher forest road past the picnic area; down to the forest edge at La Punt.',
    },
    routeNumbers: 'From the forest edge at the south-east end of La Punt Chamues-ch, north-east on the forest nature trail towards Madulain and back south-west on the forest road to La Punt, as Engadin Tourismus AG describes the loop.',
    shapeNote: 'A loop through the forest between La Punt Chamues-ch and Madulain, as Engadin Tourismus AG describes and draws it (2.4 km, 146 m of climb, 0:52 h).',
    elevationText: 'Official 2.4 km loop, 146 m up and down, 0:52 h, Facile (Engadin Tourismus AG, Outdooractive 23436578), between 1,705 m and 1,834 m. The stored line follows the board’s own line.',
    shade: 80,
    heat: 'low',
    hazards: [
      'The loop runs in the wildlife rest zone God Ars, God sur Sassella, closed to walkers from 20 December to 30 April: walk it only from May to October',
      'Forestry vehicles may use the forest roads: keep your dog close when one comes',
    ],
    terrainType: 'Forest roads and forest paths, with short meadow stretches',
    shadeDesc: 'Mostly in the shade of the larch and stone-pine forest; the meadow stretches are open.',
    terrainDesc: 'A short family nature trail in the forest above the Inn between La Punt and Madulain: 34 labelled plants and 11 wooden animals carved from tree trunks line the way, with glimpses across the Upper Engadin from the meadows and a picnic area with a fountain.',
    waterDesc: 'A fountain at the picnic area on the loop, as the page describes. Carry water for your dog all the same.',
    dogNotes: 'Keep your dog on a lead in the forest: La Punt Chamues-ch requires a lead in its forests and on grazed pastures, and no dog may run unsupervised.',
    tips: 'Start at the forest edge on the Madulain side of La Punt: 2.4 km with 146 m of climb, 52 min as the board lists. Let children look for the eleven carved wooden animals.',
    desc: 'A short forest nature trail between La Punt Chamues-ch and Madulain, past labelled plants and carved wooden animals, with a picnic area and fountain: 2.4 km, 52 min as Engadin Tourismus AG lists.',
    sources: [
      GR_SOURCE(`Commune of La Punt Chamues-ch, Polizeigesetz (consolidated 27 Jul 2023), Art. 21 Abs. 2: “Hunde dürfen nicht ohne Aufsicht frei laufen gelassen werden. Auf Kinderspielplätzen, in den Wäldern und auf bestossenen Viehweiden sind Hunde grundsätzlich an der Leine zu führen” (${LAPUNT_URL}); Commune of Madulain: publishes no police law online (madulain.ch, Zahlen und Gesetze)`),
      'geo.admin.ch (Swiss federal geoportal), identify on the drawn line, 16 Dec 2026: the line runs in the wildlife rest zone God Ars, God sur Sassella (no. 113, binding, communal decision 2003, no access on foot or for winter sports 20 Dec–30 Apr); no hunting reserve, bird reserve, alluvial zone, national park or other park',
    ],
    links: [
      { label: 'Commune of La Punt Chamues-ch, Polizeigesetz (PDF), Art. 21: dogs', url: LAPUNT_URL },
      { label: 'Wildlife rest zones of Switzerland (wildruhezonen.ch)', url: 'https://www.wildruhezonen.ch/' },
    ],
    season: { months: [5, 6, 7, 8, 9, 10], source: { label: 'Wildlife rest zone God Ars, God sur Sassella (no. 113): no access on foot from 20 December to 30 April (geo.admin.ch, layer ch.bafu.wrz-wildruhezonen_portal); listed May to October', url: 'https://map.geo.admin.ch/?layers=ch.bafu.wrz-wildruhezonen_portal', accessedAt: ACC } },
    line: { km: 2.38, ascent: 146, time: '0:52' },
    itName: 'Sentiero didattico del bosco tra La Punt e Madulain',
    it: {
      gloss: 'un breve anello sul sentiero didattico del bosco tra La Punt Chamues-ch e Madulain, su strade forestali, sentieri e tratti di prato nel bosco di larici e cembri sopra l’Inn, oltre 34 piante con il loro cartellino e 11 animali scolpiti nel legno',
      desc: 'Un breve sentiero didattico nel bosco tra La Punt Chamues-ch e Madulain, tra piante con il loro cartellino e animali scolpiti nel legno, con un’area picnic e una fontana: 2,4 km, 52 min come indica Engadin Tourismus AG.',
      tips: 'Parti dal margine del bosco sul lato di Madulain di La Punt: 2,4 km con 146 m di dislivello, 52 min come indica il portale. Fai cercare ai bambini gli undici animali scolpiti nel legno.',
      terrainType: 'Strade forestali e sentieri nel bosco, con brevi tratti di prato',
      shadeDesc: 'Quasi tutto all’ombra del bosco di larici e cembri; i tratti di prato sono aperti.',
      terrainDesc: 'Un breve sentiero didattico per famiglie nel bosco sopra l’Inn tra La Punt e Madulain: 34 piante con il loro cartellino e 11 animali scolpiti nei tronchi accompagnano il cammino, con scorci sull’Alta Engadina dai prati e un’area picnic con una fontana.',
      waterDesc: 'Una fontana all’area picnic lungo l’anello, come descrive la scheda. Porta comunque acqua per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio nel bosco: La Punt Chamues-ch chiede il guinzaglio nei suoi boschi e sui pascoli con bestiame, e nessun cane può essere lasciato libero senza sorveglianza.',
      startLabel: 'Il margine del bosco all’estremità sud-orientale di La Punt Chamues-ch, verso Madulain, la partenza ufficiale',
      start: 'Parti dal margine del bosco all’estremità sud-orientale di La Punt Chamues-ch, sul lato del paese verso Madulain (la stradina Curtins), dove inizia il sentiero didattico, la partenza indicata dal portale.',
      sequence: 'Segui i cartelli del sentiero didattico nel bosco su una strada forestale, poi un breve sentiero, e sali dolcemente verso nord-est nel bosco di larici e cembri sopra l’Inn in direzione di Madulain, oltre gli alberi e le piante con il loro cartellino e gli animali scolpiti nel legno. Dopo circa 1,2 km l’anello raggiunge il punto più alto, circa 1834 m, e torna verso sud-ovest su una strada forestale più alta lungo il pendio, con tratti di prato e l’area picnic con la fontana. Scendi sulla strada forestale e su un ultimo sentiero fino al margine del bosco e alla partenza. Il portale dice che l’anello si può percorrere in entrambe le direzioni.',
      switches: 'Strada forestale nel bosco da La Punt; salita dolce verso nord-est in direzione di Madulain oltre i cartellini delle piante e gli animali di legno; punto più alto a circa 1834 m; ritorno verso sud-ovest sulla strada forestale più alta oltre l’area picnic; discesa al margine del bosco a La Punt.',
      hazards: [
        'L’anello attraversa la zona di tranquillità per la fauna God Ars, God sur Sassella, chiusa agli escursionisti dal 20 dicembre al 30 aprile: percorrilo solo da maggio a ottobre',
        'Sulle strade forestali possono passare mezzi forestali: tieni il cane vicino quando ne arriva uno',
      ],
    },
  },
];

for (const w of walks) {
  w.page = OA(w.oa);
  w.source = {
    ...ENGADIN,
    pageLabel: x => `${ENGADIN.name}, “${x.pageName}” (Outdooractive tour ${x.oa}, with figures, directions and line)`,
    guideLabel: x => `${ENGADIN.name}, ${x.pageName} (Outdooractive, route description)`,
    linkLabel: x => `${ENGADIN.name}, ${x.pageName} (Outdooractive)`,
  };
}

module.exports = {
  batch: 'Photo-held walks, holds-leftovers-1 (Upper Engadin, route-map pictures)',
  at: '2026-12-16T21:00:00.000Z',
  source: { ...ENGADIN, header: () => 'Photo-held walks batch holds-leftovers-1: Upper Engadin walks from Engadin Tourismus AG on Outdooractive, built with the ORMA route map as the picture (owner, 10 December 2026)' },
  countNote: 'with two photo-held Upper Engadin walks built with their route map (holds-leftovers-1): the Gravatscha floodplain loop at Bever and the La Punt – Madulain forest nature trail.',
  walks,
};

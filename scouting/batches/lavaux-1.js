// Lavaux batch 1, screened 2 December 2026 from Montreux-Vevey Tourisme and Randosuisse on
// Outdooractive, when the Swiss lane turned to low pools for the winter-share rule (owner, 20 Nov
// and 2 Dec 2026): the walk stays under 800 m and is good all winter.
// Lavaux, Montreux Riviera and Aigle: 216 tours surveyed, 11 official-board walks under 800 m drawn,
// 7 on the board's own line; six fail the roads or lanes rules (paved vineyard lanes and the
// Corniche road), so this batch takes the one that passes, Cully – Epesses – Rivaz, one way with
// the train back from Rivaz, walked there and back on the same path (owner, 1 Dec 2026).
// Funnel, holds and sources: shared notes screen-swiss/vaud-survey.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const MVT = {
  name: 'Montreux-Vevey Tourisme',
  publisher: 'Montreux-Vevey Tourisme (the Montreux Riviera tourist board, on Outdooractive)',
  operator: 'Montreux-Vevey Tourisme',
  authority: 'Montreux-Vevey Tourisme',
  portal: 'Montreux-Vevey Tourisme on Outdooractive',
  tag: 'tourist board',
};

const BEL_URL = 'https://www.b-e-l.ch/media/documents/11.02-R%C3%A8glement-de-police-d%C3%A9finitif-Bourg-en-Lavaux-FINAL.pdf';
const PUI_URL = 'https://www.puidoux.ch/_doc/2653322';
const RIV_URL = 'https://www.rivaz.ch/files/1795802651-reglement-de-police-1986-4028.pdf';
const LEAD = 'Keep your dog on a lead all the way and out of the vines: the police rules of Bourg-en-Lavaux, Puidoux and Rivaz ask for a lead in public places and keep dogs off vineyard land.';
const LEAD_IT = 'Tieni il cane al guinzaglio per tutto il percorso e fuori dai filari: i regolamenti di polizia di Bourg-en-Lavaux, Puidoux e Rivaz chiedono il guinzaglio nei luoghi pubblici e vietano ai cani i terreni vitati.';
const geo = what => `geo.admin.ch (Swiss federal geoportal): ${what}`;

const walks = [
  {
    id: 'lavaux-cully-epesses-rivaz',
    oa: 163327254,
    source: MVT,
    name: 'Lavaux vineyards from Cully to Rivaz',
    slug: 'lavaux-vineyards-cully-epesses-rivaz-and-back',
    gloss: 'a walk through the terraced vineyards of Lavaux above Lake Geneva, from the wine town of Cully by the village of Epesses and the Grands Crus of the Dézaley to Rivaz, and back the same way',
    pageName: 'Cully, Epesses, Rivaz',
    loop: false,
    quote: 'Distanza 5,7 km · Durata 1:36 h · Salita 89 m · Discesa 86 m · Media · “Si possono poi attraversare i magnifici vigneti di Dézaley per raggiungere Rivaz, la destinazione finale”',
    area: 'Cully – Chemin du Vigny – Epesses – Chemin des Grands Crus Dézaley – Chemin de la Dame – Rivaz station (Bourg-en-Lavaux, Puidoux, Rivaz)',
    km1: 5.7,
    distance: 11.4,
    elevation: 175,
    hours: '3.2',
    comment: 'Communes: Bourg-en-Lavaux (Cully, Epesses) to km 2.6, Puidoux (the Dézaley) to km 5.0, then Rivaz (geo.admin.ch). The line runs through the BLN landscape Lavaux, which has no access or dog rule of its own; no hunting reserve, bird reserve, park or wildlife rest zone (geo.admin.ch identify). Published one way (5.7 km), Cully to Rivaz, with the train back from Rivaz station on the Lausanne – Vevey line, so the walk is a train-return one way, walked there and back on the same path (owner, 1 Dec 2026). Roads: crossings of the Route de la Gare and the cantonal road at Cully, 100 m; village and vineyard lanes (residential, living street, unclassified, service) 29% of the line; the rest is the concrete vineyard tracks of the Dézaley, footways and steps. No SAC grade above hiking (OSM), board Media. Climb is the board’s up plus down; time measured by ORMA (EU-DEM 25 m, DIN 33466). Dog rules: lead on public land and no dogs on vineyard land in all three communes (police regulations, art. 98, art. 98 and art. 30); the walk keeps to the public lanes and tracks, so the vineyard ban is an off-path rule, not a walk ban.',
    routeText: 'Official 5.7 km one way from Cully through Epesses and the Dézaley to Rivaz, as Montreux-Vevey Tourisme publishes it on Outdooractive (89 m up, 86 m down, 1:36 h), with the train back; ORMA walks it there and back on the same path, 11.4 km with 175 m of climb, on the board’s own line.',
    startLabel: 'Cully, by the Maison de Commune on the Rue Davel, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Cully, by the Maison de Commune on the Rue Davel (trains from Lausanne to Cully station, five minutes away), the board’s start.',
      sequence: 'Walk through the old town on the Rue Davel and the Rue du Temple, then climb out of Cully on the Chemin du Vigny and the Chemin du Champaflon into the vines. Concrete vineyard tracks and the Chemin de Plan-Perey lead east to Epesses; go down the steps of the Ruelle Borgne through the village. Past Epesses, the Chemin des Grands Crus Dézaley runs level along the terraces for more than two kilometres, high above the lake and the railway. At its end, the Chemin de la Dame and the Chemin du Forestay lead down into Rivaz, and the Route de Sallaz and the Chemin de la Gare take you to Rivaz station, the turning point. Come back the same way to Cully.',
      switches: 'Rue Davel and Rue du Temple through Cully; Chemin du Vigny and Chemin du Champaflon up into the vines; vineyard tracks and Chemin de Plan-Perey to Epesses; steps of the Ruelle Borgne; Chemin des Grands Crus Dézaley along the terraces; Chemin de la Dame and Chemin du Forestay down to Rivaz; Route de Sallaz and Chemin de la Gare to Rivaz station, the turning point; back the same way.',
    },
    routeNumbers: 'From Cully, through Epesses and along the Dézaley to Rivaz, with the yellow signposts of Swiss hiking routes 3 and 70 for most of the way, as Montreux-Vevey Tourisme describes it, then back the same way.',
    shapeNote: 'Montreux-Vevey Tourisme publishes this walk one way, from Cully to Rivaz (5.7 km, 89 m up, 86 m down, 1:36 h); Rivaz has a railway station for the way back. ORMA walks it there and back on the same path: 11.4 km with 175 m of climb. The time, about 3 h 10, is measured by ORMA (EU-DEM 25 m, DIN 33466), not the board’s.',
    elevationText: 'Official one way: 5.7 km, 89 m up and 86 m down, 1:36 h, Media (Montreux-Vevey Tourisme, Outdooractive 163327254). There and back on the same path: 11.4 km with 175 m of climb, between 374 m and 463 m (board); about 3 h 10 measured by ORMA (EU-DEM 25 m, DIN 33466), since the board times the walk one way only.',
    photo: {
      platform: 'commons',
      file: 'Terrasses de Lavaux - panoramio (69).jpg',
      local: 'lavaux-cully-dezaley-terraces.jpg',
      src: 'lavaux-1/img/lavaux-cully-dezaley-terraces.jpg',
      creator: 'Patrick Nouhailler',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      date: '8 August 2012',
      distance: 1,
      credit: 'The terraced vineyards of Lavaux above Lake Geneva',
      alt: 'Rows of green vines on a steep terraced slope falling to a blue lake, with an old stone house with shuttered windows at the top and mountains across the water',
    },
    shade: 0,
    heat: 'high',
    hazards: [
      'Tractors and vineyard vans use the concrete tracks through the vines: keep your dog close and step aside when one comes',
      'There is no shade at all on the south-facing terraces: on warm days go early or late and carry water',
      'Dogs are not allowed into the vines in any of the three communes: keep to the tracks and lanes',
    ],
    terrainType: 'Concrete vineyard tracks, paved lanes and old-town streets, with some steps',
    shadeDesc: 'No shade: the whole walk is on open, south-facing vineyard terraces above the lake, with warm sun in winter.',
    terrainDesc: 'A walk through Lavaux, the UNESCO World Heritage vineyard terraces that climb straight out of Lake Geneva between Lausanne and Vevey. From the wine town of Cully it rises gently to the village of Epesses, then runs level along the stone-walled terraces of the Dézaley, home of some of the best-known wines of Vaud, with the lake, the Savoy Alps and the Dents du Midi across the water, before dropping to the old village of Rivaz.',
    waterDesc: 'Fountains in Cully at the start, in Epesses at about 1.8 km and in Rivaz at about 5.3 km, with drinking water near Rivaz station at the turning point. Nothing on the Dézaley terraces between Epesses and Rivaz: carry water for your dog in summer.',
    dogNotes: LEAD,
    tips: 'Start in Cully, by train from Lausanne: 11.4 km there and back with 175 m of climb, about 3 h 10 by ORMA’s estimate. For a one-way walk of 5.7 km, take the train back from Rivaz. Low and sunny, it is a fine winter walk; in summer the terraces are very hot, so go early.',
    desc: 'From Cully through the terraced vineyards of Lavaux, by Epesses and the Dézaley, to Rivaz above Lake Geneva, and back the same way: about 11.4 km, 3 h 10.',
    sources: [
      'Bourg-en-Lavaux, Règlement de police (7 Oct 2019), art. 98: dogs on a lead on public land and in places open to the public (“doit le tenir en laisse sur le domaine public et dans les lieux accessibles au public”); dogs not allowed on vineyard land (“Les chiens sont interdits sur les terrains viticoles”)',
      'Puidoux, Règlement de police (2019), art. 98: dogs on a lead on public land and in places open to the public; dogs not allowed on vineyard land, on farmland during the growing season or on grazed fields',
      'Rivaz, Règlement de police (18 Aug 1986), art. 30: dogs on a lead on public roads and in public places unless trained well enough; dogs not to roam free in the vines (“La libre circulation des chiens est interdite dans les vignes”)',
      geo('the line crosses the BLN landscape Lavaux, which has no access or dog rule of its own; no hunting reserve, bird reserve, park or wildlife rest zone'),
    ],
    links: [
      { label: 'Bourg-en-Lavaux, Règlement de police (2019)', url: BEL_URL },
      { label: 'Puidoux, Règlement de police (2019)', url: PUI_URL },
      { label: 'Rivaz, Règlement de police (1986)', url: RIV_URL },
    ],
    line: { km: 11.4, ascent: 175, time: '3:12' },
    itName: 'Vigneti del Lavaux da Cully a Rivaz',
    it: {
      gloss: 'una passeggiata tra i vigneti terrazzati del Lavaux sopra il Lago di Ginevra, dal borgo vinicolo di Cully per il villaggio di Epesses e i Grands Crus del Dézaley fino a Rivaz, e ritorno per la stessa via',
      desc: 'Da Cully tra i vigneti terrazzati del Lavaux, per Epesses e il Dézaley, fino a Rivaz sopra il Lago di Ginevra, e ritorno per la stessa via: circa 11,4 km, 3 h 10.',
      tips: 'Parti da Cully, in treno da Losanna: 11,4 km andata e ritorno con 175 m di dislivello, circa 3 h 10 secondo la stima di ORMA. Per farla solo andata, 5,7 km, torna da Rivaz in treno. Bassa e soleggiata, è una bella passeggiata d’inverno; d’estate le terrazze sono molto calde, quindi parti presto.',
      terrainType: 'Strade vinicole in cemento, stradine asfaltate e vie del centro storico, con qualche gradino',
      shadeDesc: 'Nessuna ombra: tutto il percorso è sulle terrazze vitate aperte, esposte a sud sopra il lago, con sole tiepido d’inverno.',
      terrainDesc: 'Una passeggiata nel Lavaux, le terrazze vitate patrimonio mondiale dell’UNESCO che salgono direttamente dal Lago di Ginevra tra Losanna e Vevey. Dal borgo vinicolo di Cully sale dolcemente al villaggio di Epesses, poi corre in piano lungo le terrazze con muri in pietra del Dézaley, patria di alcuni dei vini più noti del Vaud, con il lago, le Alpi della Savoia e i Dents du Midi sull’altra sponda, prima di scendere al vecchio villaggio di Rivaz.',
      waterDesc: 'Fontane a Cully alla partenza, a Epesses a circa 1,8 km e a Rivaz a circa 5,3 km, con acqua potabile vicino alla stazione di Rivaz al punto di ritorno. Niente sulle terrazze del Dézaley tra Epesses e Rivaz: d’estate porta acqua per il cane.',
      dogNotes: LEAD_IT,
      startLabel: 'Cully, presso la Maison de Commune in Rue Davel, la partenza ufficiale',
      alt: 'Filari di viti verdi su un pendio terrazzato ripido che scende verso un lago blu, con una vecchia casa in pietra dalle imposte dipinte in alto e montagne sull’altra sponda',
      credit: 'I vigneti terrazzati del Lavaux sopra il Lago di Ginevra',
      start: 'Parti da Cully, presso la Maison de Commune in Rue Davel (treni da Losanna fino alla stazione di Cully, a cinque minuti), la partenza indicata dal portale.',
      sequence: 'Attraversa il centro storico per la Rue Davel e la Rue du Temple, poi esci da Cully salendo per il Chemin du Vigny e il Chemin du Champaflon tra le vigne. Strade vinicole in cemento e il Chemin de Plan-Perey portano verso est fino a Epesses; scendi per i gradini della Ruelle Borgne attraverso il villaggio. Dopo Epesses, il Chemin des Grands Crus Dézaley corre in piano lungo le terrazze per oltre due chilometri, alto sopra il lago e la ferrovia. Alla sua fine, il Chemin de la Dame e il Chemin du Forestay scendono a Rivaz, e la Route de Sallaz e il Chemin de la Gare portano alla stazione di Rivaz, il punto di ritorno. Torna per la stessa via a Cully.',
      switches: 'Rue Davel e Rue du Temple attraverso Cully; Chemin du Vigny e Chemin du Champaflon in salita tra le vigne; strade vinicole e Chemin de Plan-Perey fino a Epesses; gradini della Ruelle Borgne; Chemin des Grands Crus Dézaley lungo le terrazze; Chemin de la Dame e Chemin du Forestay giù a Rivaz; Route de Sallaz e Chemin de la Gare fino alla stazione di Rivaz, il punto di ritorno; ritorno per la stessa via.',
      hazards: [
        'Trattori e furgoni dei viticoltori usano le strade in cemento tra le vigne: tieni il cane vicino e fatti da parte quando ne arriva uno',
        'Sulle terrazze esposte a sud non c’è ombra: nelle giornate calde parti presto o tardi e porta acqua',
        'In tutti e tre i comuni i cani non possono entrare nei filari: resta sulle strade e sulle stradine',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Lavaux batch 1 (Montreux-Vevey Tourisme)',
  at: '2026-12-03T10:00:00.000Z',
  source: { ...MVT, header: () => 'Lavaux batch 1, walks from Montreux-Vevey Tourisme on Outdooractive' },
  countNote: 'with the first Lavaux walk: the vineyards from Cully by Epesses and the Dézaley to Rivaz.',
  walks,
};

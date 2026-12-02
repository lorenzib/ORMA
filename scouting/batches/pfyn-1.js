// Pfyn-Finges batch 1, screened 2 December 2026 from the Regionaler Naturpark Pfyn-Finges on
// Outdooractive, when the Swiss lane turned to low pools for the winter-share rule (owner, 20 Nov
// and 2 Dec 2026): the walk stays under 600 m and the park recommends it in every month.
// Rhône valley (Pfyn-Finges, Valais/Wallis Promotion, Sierre): 19 low-looking tours fetched, 12 over
// 800 m, 3 too long walked there and back, 3 off the line or on lanes; this is the one that passes.
// Its page gives two sets of figures (header 3.6 km, 1:30 h, 106 m; description 3 km, 1 h, 150 m):
// the owner, 2 Dec 2026, asked to build with the set that matches the drawn line, the header's.
// Funnel and sources: shared notes screen-swiss/pfyn.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const PFYN = {
  name: 'Naturpark Pfyn-Finges',
  publisher: 'Regionaler Naturpark Pfyn-Finges (the Pfyn-Finges regional nature park, on Outdooractive)',
  operator: 'Naturpark Pfyn-Finges',
  authority: 'Naturpark Pfyn-Finges',
  portal: 'Naturpark Pfyn-Finges on Outdooractive',
  tag: 'nature park',
};

const FINGES_URL = 'https://lex.vs.ch/app/fr/texts_of_law/451.120';
const LEAD = 'Keep your dog on a lead: the Bois de Finges is a protected site where dogs may not run free (Valais, protection of the Finges site, art. 3).';
const LEAD_IT = 'Tieni il cane al guinzaglio: il Bois de Finges è un sito protetto dove i cani non possono correre liberi (Vallese, protezione del sito di Finges, art. 3).';

const walks = [
  {
    id: 'pfyn-finges-huegelweg',
    oa: 113636391,
    source: PFYN,
    name: 'Hills of the Bois de Finges',
    slug: 'bois-de-finges-hills-loop-sierre',
    gloss: 'a short loop from the edge of Sierre into the Bois de Finges, the great pine forest of the Rhône valley, over the low wooded hills of the nature reserve and back',
    pageName: 'Percorso circolare colline',
    loop: true,
    shape: 'lollipop',
    quote: 'Distanza 3,6 km · Durata 1:30 h · Salita 106 m · Discesa 106 m · Facile · “Sentiero circolare - Tra dolci colline nella riserva naturale”',
    area: 'Sierre, Parc de Finges – Bois de Finges hills – Sierre, Parc de Finges (Sierre)',
    km1: 3.6,
    distance: 3.6,
    elevation: 106,
    hours: '1.5',
    comment: 'Commune: Sierre. The line runs through the Naturpark Pfyn-Finges, the federal floodplain Pfynwald (133), the amphibian site Pfyn West (VS26) and the BLN landscape Pfynwald – Illgraben (geo.admin.ch identify), and the cantonal protected site of Finges, where letting dogs run free is not allowed (SGS 451.120, art. 3 al. 2 g). Loop with a 0.54 km stem from the bus stop, walked both ways. The page gives two sets of figures: header 3.6 km, 1:30 h, 106 m up and down; description 3 km, 1 h, 150 m. Built with the header set, which the line matches (3.57 km), as the owner asked (2 Dec 2026). Roads: 60 m of service road; the rest is forest path (2.4 km) and track (1.2 km). No SAC grade (OSM), board Facile.',
    walkedTwice: [
      { from: 0.0, to: 0.54, note: 'The path from the bus stop to the loop, on the way out, as the board’s own line goes.' },
      { from: 1.35, to: 1.4, note: 'A short stretch of forest track the loop crosses twice, as the board’s own line goes.' },
      { from: 2.5, to: 2.55, note: 'The same short stretch of forest track, the second time across.' },
      { from: 3.03, to: 3.57, note: 'The same path back from the loop to the bus stop, as the board’s own line goes.' },
    ],
    routeText: 'Official 3.6 km loop from the Sierre, Parc de Finges bus stop over the hills of the Bois de Finges, as the Pfyn-Finges nature park publishes it on Outdooractive (106 m up and down, 1:30 h, Facile), on the board’s own line.',
    startLabel: 'Sierre, Parc de Finges bus stop, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Sierre, Parc de Finges bus stop (bus from Sierre station towards Vissoie), by the start of the Sierre fitness trail, the board’s start.',
      sequence: 'Follow the signs “Hügelweg / Percorso circolare colline” into the pine forest of the Bois de Finges, past a drinking fountain at the start of the fitness trail. After about half a kilometre the path splits into the loop: it climbs over the low wooded hills of the reserve, past a viewpoint, and comes back on forest tracks through the pines and oaks to the same fork. Return to the bus stop by the path you came in on.',
      switches: 'From the bus stop into the forest on the fitness-trail path; fork into the loop after 0.5 km; over the wooded hills past a viewpoint; back on forest tracks to the fork; the same path back to the bus stop.',
    },
    routeNumbers: 'The signed Hügelweg loop of the Pfyn-Finges nature park, from the Sierre, Parc de Finges bus stop over the hills of the Bois de Finges and back, as the park describes it.',
    shapeNote: 'A loop on a short stem, as the park describes and draws it: about 0.5 km from the bus stop to the loop, walked both ways, then the loop over the hills (3.6 km, 106 m of climb, 1:30 h in all).',
    elevationText: 'Official loop: 3.6 km, 106 m up and 106 m down, 1:30 h, Facile, between 543 m and 599 m (Naturpark Pfyn-Finges, Outdooractive 113636391). The page’s description also gives 3 km, 1 h and 150 m; ORMA uses the header figures, which the line matches.',
    photo: {
      platform: 'commons',
      file: 'Pins dans le Bois de Finges (2025).jpg',
      local: 'pfyn-finges-pines-path.jpg',
      src: 'pfyn-1/img/pfyn-finges-pines-path.jpg',
      creator: 'Arkelin',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      date: '1 August 2025',
      distance: 5,
      credit: 'Pines in the Bois de Finges',
      alt: 'Tall pines with twisted crowns and bushes on a sunny slope, with a gravel path along the bottom of the picture under a blue sky',
    },
    shade: 90,
    heat: 'moderate',
    hazards: [
      'The Bois de Finges is a protected nature reserve with ponds and amphibians: keep your dog on the path and out of the water',
    ],
    terrainType: 'Forest paths and tracks over low wooded hills',
    shadeDesc: 'Mostly in the shade of pines and oaks, with sunny clearings on the hilltops.',
    terrainDesc: 'A short, quiet loop in the Bois de Finges, one of the great pine forests of the Alps, on the floor of the dry Rhône valley between Sierre and Leuk. The path winds over small wooded hills, among Scots pines, downy oaks and dry meadows, in the heart of the Pfyn-Finges nature park.',
    waterDesc: 'A drinking fountain at the start of the fitness trail, by the bus stop. Nothing on the loop itself: bring water for your dog in summer, when the valley is hot and dry.',
    dogNotes: LEAD,
    tips: 'Start at the Sierre, Parc de Finges bus stop: a 3.6 km loop with 106 m of climb, 1:30 h as the park gives it. Low and sheltered, the park recommends it in every month; in winter the Valais sun often reaches the hilltops.',
    desc: 'From the edge of Sierre into the pine forest of the Bois de Finges, over its low wooded hills and back: about 3.6 km, 1 h 30.',
    sources: [
      'Valais, Décision concernant la protection du site de Finges à Sierre, Salquenen, Varone et Loèche (SGS 451.120, 17 Dec 1997), art. 3 al. 2 g: letting dogs run free (“laisser courir des chiens en liberté”) only where the plans allow it',
      'Naturpark Pfyn-Finges, Site protégé du Bois de Finges: visitors are asked to keep dogs on a lead (“tenir les chiens en laisse”)',
      'Valais LALPA (SGS 455.1), art. 30: dogs on a lead in villages, by schools and near livestock, under control elsewhere; Sierre, Règlement communal de police (2007), art. 29: lead within the town',
      'geo.admin.ch (Swiss federal geoportal): the line crosses the Naturpark Pfyn-Finges, the federal floodplain Pfynwald, the amphibian site Pfyn West and the BLN landscape Pfynwald – Illgraben',
    ],
    links: [{ label: 'Valais, protection of the Finges site (SGS 451.120)', url: FINGES_URL }],
    line: { km: 3.6, ascent: 106, time: '1:30' },
    itName: 'Le colline del Bois de Finges',
    it: {
      gloss: 'un breve anello dal margine di Sierre nel Bois de Finges, la grande pineta della valle del Rodano, sulle basse colline boscose della riserva naturale e ritorno',
      desc: 'Dal margine di Sierre nella pineta del Bois de Finges, sulle sue basse colline boscose e ritorno: circa 3,6 km, 1 h 30.',
      tips: 'Parti dalla fermata Sierre, Parc de Finges: un anello di 3,6 km con 106 m di dislivello, 1:30 h come indica il parco. Basso e riparato, il parco lo consiglia in tutti i mesi; d’inverno il sole del Vallese raggiunge spesso le cime delle colline.',
      terrainType: 'Sentieri e strade forestali su basse colline boscose',
      shadeDesc: 'Quasi tutto all’ombra di pini e querce, con radure soleggiate sulle cime delle colline.',
      terrainDesc: 'Un anello breve e tranquillo nel Bois de Finges, una delle grandi pinete delle Alpi, sul fondo dell’arida valle del Rodano tra Sierre e Leuk. Il sentiero si snoda su piccole colline boscose, tra pini silvestri, roverelle e prati aridi, nel cuore del parco naturale Pfyn-Finges.',
      waterDesc: 'Una fontana all’inizio del percorso vita, vicino alla fermata. Niente sull’anello: d’estate, quando la valle è calda e secca, porta acqua per il cane.',
      dogNotes: LEAD_IT,
      startLabel: 'Sierre, fermata Parc de Finges, la partenza ufficiale',
      alt: 'Alti pini dalle chiome contorte e cespugli su un pendio soleggiato, con un sentiero di ghiaia in basso sotto un cielo azzurro',
      credit: 'Pini nel Bois de Finges',
      start: 'Parti dalla fermata Sierre, Parc de Finges (autobus dalla stazione di Sierre in direzione Vissoie), all’inizio del percorso vita di Sierre, la partenza indicata dal portale.',
      sequence: 'Segui i cartelli “Hügelweg / Percorso circolare colline” nella pineta del Bois de Finges, oltre una fontana all’inizio del percorso vita. Dopo circa mezzo chilometro il sentiero si divide nell’anello: sale sulle basse colline boscose della riserva, oltre un punto panoramico, e torna su strade forestali tra pini e querce allo stesso bivio. Rientra alla fermata per il sentiero dell’andata.',
      switches: 'Dalla fermata nel bosco sul sentiero del percorso vita; bivio dell’anello dopo 0,5 km; sulle colline boscose oltre un punto panoramico; ritorno su strade forestali al bivio; stesso sentiero fino alla fermata.',
      hazards: [
        'Il Bois de Finges è una riserva naturale protetta con stagni e anfibi: tieni il cane sul sentiero e fuori dall’acqua',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Pfyn-Finges batch 1 (Naturpark Pfyn-Finges)',
  at: '2026-12-03T12:00:00.000Z',
  source: { ...PFYN, header: () => 'Pfyn-Finges batch 1, walks from the Pfyn-Finges nature park on Outdooractive' },
  countNote: 'with the hills loop in the Bois de Finges near Sierre.',
  walks,
};

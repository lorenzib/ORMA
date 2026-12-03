// Miège batch 1 (Valais), screened 2 December 2026 from Outdooractive tours published by Sierre
// Tourisme (queue row 51, owner queued it 2 Dec 2026), and built once the winter mix had room for
// summer walks (owner rule of 2 Dec 2026: summer batches wait only while they would push the winter
// share under 30%; it stood at 33% when this batch was built).
// Sierre Tourisme: 17 tours, 6 plain or lowland, 6 over size, 5 drawn; Noble-Contrée villages (lanes
// 88%) and Beauregard (tertiary roads) hold, the Wine and Terroirs trails are not drawable; this loop
// is the one that passes. Funnel and sources: shared notes screen-swiss/sierre.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const SIERRE = {
  name: 'Sierre Tourisme',
  publisher: 'Sierre Tourisme (the Sierre tourist office, on Outdooractive)',
  operator: 'Sierre Tourisme',
  authority: 'Sierre Tourisme',
  portal: 'Sierre Tourisme on Outdooractive',
  tag: 'tourist board',
};

const POLICE_URL = 'https://www.miege.ch/data/documents/administration/reglements/Rglementcommunaldepolice_Noble-Contre_vdef_SIGNE.pdf';
const LEAD = 'Keep your dog on a lead through the villages of Miège and Venthône, and near livestock; elsewhere keep it under control (Noble-Contrée police regulation, art. 34, and Valais dog law).';
const LEAD_IT = 'Tieni il cane al guinzaglio attraversando i villaggi di Miège e Venthône e vicino al bestiame; altrove tienilo sotto controllo (regolamento di polizia di Noble-Contrée, art. 34, e legge vallesana sui cani).';

const walks = [
  {
    id: 'sierre-miege-bisse-neuf-venthone',
    oa: 67981605,
    source: SIERRE,
    name: 'Bisse-Neuf loop from Miège by Venthône',
    slug: 'miege-bisse-neuf-venthone-loop',
    gloss: 'a loop above Sierre from the wine village of Miège, up through the vineyards and the Planige pine forest to the chapel of Proprija, along the old Bisse-Neuf water channel to the medieval village of Venthône and back through the castle vineyard',
    pageName: 'Miège – Bisse-Neuf (Bénou) – Venthône – Miège',
    loop: true,
    quote: 'Distanza 8,5 km · Durata 2:45 h · Salita 306 m · Discesa 306 m · Media · “si percorre il Bisse-Neuf (Bénou) in direzione di Venthône, attraverso le radure e le foreste di latifoglie”',
    area: 'Miège church – Route de la Rotse – Planige forest – Proprija chapel – Bisse-Neuf – Venthône castle – vineyards – Miège (Noble-Contrée)',
    km1: 8.5,
    distance: 8.5,
    elevation: 306,
    hours: '2.75',
    comment: 'Commune: Noble-Contrée (Miège and Venthône). No federal protected area on the line (geo.admin.ch identify: no BLN landscape, park, floodplain, amphibian site, dry meadow, moor, hunting reserve or wildlife rest zone). Dog rule: Noble-Contrée police regulation art. 34 al. 1, lead inside the villages and in the places of LALPA art. 30 al. 1 (near livestock among them), under control elsewhere. Roads: village and vineyard lanes in Miège and Venthône (unclassified 1.42 km, residential 1.01 km, service 280 m), 2.7 km of the 8.52 km line, 32%; 30 m on tertiary roads, crossings only. No SAC grade (OSM), board Media. The board calls it a fine-season walk, from April after a mild winter.',
    routeText: 'Official 8.5 km loop from Miège by the Bisse-Neuf and Venthône, as Sierre Tourisme publishes it on Outdooractive (306 m up and down, 2:45 h, Media), on the board’s own line.',
    startLabel: 'Miège, by the church, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the church of Miège, a wine village above Sierre (bus from Sierre station), the board’s start.',
      sequence: 'Take the Route de la Rotse north and climb through the vineyards to their top. At the edge of the forest go right on the level, then left up past the reservoir into the Planige pine forest, and keep climbing to the chapel of Proprija by the Raspille stream, the highest point. Do not cross the stream: turn left along the Bisse-Neuf (Bénou), the old irrigation channel, towards Venthône, through clearings and broadleaf woods. Above Venthône go down by the Route de Planige and the Obabao car park into the village, past the church of Saint-Sébastien and the castle, then down through the castle vineyard. Cross two roads, go left on the level through the vines to the Miège road, cross the Sinièse and come back into Miège.',
      switches: 'Route de la Rotse up through the vineyards; past the reservoir into the Planige forest; chapel of Proprija by the Raspille; left along the Bisse-Neuf towards Venthône; down the Route de Planige into Venthône past the castle; through the castle vineyard and across the Sinièse back to Miège.',
    },
    routeNumbers: 'From the church of Miège up through the vineyards and the Planige forest to Proprija, along the Bisse-Neuf to Venthône and back through the vineyards, as Sierre Tourisme describes the loop.',
    shapeNote: 'A loop, as the board describes and draws it: up through the vineyards and the forest, along the Bisse-Neuf to Venthône and back to Miège (8.5 km, 306 m of climb, 2:45 h).',
    elevationText: 'Official loop: 8.5 km, 306 m up and 306 m down, 2:45 h, Media, between 695 m (bridge on the Sinièse) and 1,005 m (bridge on the Raspille) (Sierre Tourisme, Outdooractive 67981605).',
    season: {
      months: [4, 5, 6, 7, 8, 9, 10],
      source: { label: 'Sierre Tourisme, Outdooractive 67981605: a fine-season walk, possible from April after a mild winter', url: OA(67981605), accessedAt: '2026-12-02' },
    },
    photo: {
      platform: 'commons',
      file: 'Venthône-châteaux-eglise.jpg',
      local: 'miege-venthone-castle-vineyard.jpg',
      src: 'miege-1/img/miege-venthone-castle-vineyard.jpg',
      creator: 'Albins',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      date: '29 August 2013',
      distance: 13,
      credit: 'Venthône, its castle and church above the vineyard',
      alt: 'A stone castle tower and a white church with a pointed spire above rows of green vines, with old village houses and a steep wooded mountainside behind',
    },
    shade: 24,
    heat: 'high',
    hazards: [
      'The vineyards face south and are hot and dry in summer, with no water on the loop outside Venthône: walk early and carry water for your dog',
      'The Planige pine forest is at high risk of fire, the board warns: no fires, and take care with anything that could start one',
      'Short stretches on village and vineyard lanes in Miège and Venthône, with some cars: keep your dog on a short lead there',
    ],
    terrainType: 'Vineyard lanes, forest paths and the path along an old water channel',
    shadeDesc: 'Open in the vineyards and the villages; shade in the Planige pine forest and the broadleaf woods along the Bisse-Neuf.',
    terrainDesc: 'A loop on the sunny slopes above Sierre, in the wine villages of the Noble-Contrée. The climb goes up through the vines and a pine forest to the chapel of Proprija; then the path follows the Bisse-Neuf, one of the old channels that carried water to the dry fields of the Valais, on the level to Venthône, a medieval village with its castle and the church of Saint-Sébastien, before coming back through the castle vineyard.',
    waterDesc: 'No fountain or refreshment on the loop except in the village of Venthône, the board says: carry water for your dog. Outside summer the bisse is likely to be dry.',
    dogNotes: LEAD,
    tips: 'Start at the church of Miège, bus from Sierre: an 8.5 km loop with 306 m of climb, 2:45 h as the board lists. A fine-season walk, possible from April after a mild winter; it can be walked either way, and the Espace Terroirs in Miège is the place for a glass of wine at the end.',
    desc: 'A loop from the wine village of Miège above Sierre, through vineyards and a pine forest, along the Bisse-Neuf water channel to medieval Venthône and back: about 8.5 km, 2 h 45.',
    sources: [
      'Commune of Noble-Contrée, Règlement communal de police, art. 34 al. 1 (as amended): dogs on a lead inside the villages and in the places of LALPA art. 30 al. 1, under control everywhere else',
      'Valais LALPA (SGS 455.1), art. 30: dogs on a lead in villages, by schools and near livestock, under control elsewhere',
      'geo.admin.ch (Swiss federal geoportal): no BLN landscape, park, floodplain, amphibian site, dry meadow, moor, hunting reserve, bird reserve or wildlife rest zone on the line',
    ],
    links: [{ label: 'Noble-Contrée police regulation (art. 34, dogs)', url: POLICE_URL }],
    line: { km: 8.5, ascent: 306, time: '2:45' },
    itName: 'Anello del Bisse-Neuf da Miège per Venthône',
    it: {
      gloss: 'un anello sopra Sierre dal villaggio vinicolo di Miège, su per le vigne e la pineta di Planige fino alla cappella di Proprija, lungo l’antico canale irriguo del Bisse-Neuf fino al villaggio medievale di Venthône e ritorno per la vigna del castello',
      desc: 'Un anello dal villaggio vinicolo di Miège sopra Sierre, tra vigne e una pineta, lungo il canale del Bisse-Neuf fino alla medievale Venthône e ritorno: circa 8,5 km, 2 h 45.',
      tips: 'Parti dalla chiesa di Miège, autobus da Sierre: un anello di 8,5 km con 306 m di dislivello, 2:45 h come indica il portale. Un percorso della bella stagione, possibile da aprile dopo un inverno mite; si può fare nei due sensi, e l’Espace Terroirs di Miège è il posto per un bicchiere di vino alla fine.',
      terrainType: 'Stradine tra le vigne, sentieri nel bosco e il sentiero lungo un antico canale irriguo',
      shadeDesc: 'Al sole tra le vigne e nei villaggi; ombra nella pineta di Planige e nei boschi di latifoglie lungo il Bisse-Neuf.',
      terrainDesc: 'Un anello sui pendii soleggiati sopra Sierre, tra i villaggi vinicoli della Noble-Contrée. La salita passa tra le vigne e una pineta fino alla cappella di Proprija; poi il sentiero segue in piano il Bisse-Neuf, uno degli antichi canali che portavano l’acqua ai campi aridi del Vallese, fino a Venthône, villaggio medievale con il suo castello e la chiesa di Saint-Sébastien, prima di tornare per la vigna del castello.',
      waterDesc: 'Nessuna fontana né punto di ristoro sull’anello tranne nel villaggio di Venthône, indica il portale: porta acqua per il cane. Fuori dall’estate il bisse è probabilmente asciutto.',
      dogNotes: LEAD_IT,
      startLabel: 'Miège, presso la chiesa, la partenza ufficiale',
      alt: 'Una torre di castello in pietra e una chiesa bianca con un campanile a punta sopra filari di viti verdi, con vecchie case di paese e un ripido versante boscoso alle spalle',
      credit: 'Venthône, il castello e la chiesa sopra la vigna',
      start: 'Parti dalla chiesa di Miège, villaggio vinicolo sopra Sierre (autobus dalla stazione di Sierre), la partenza indicata dal portale.',
      sequence: 'Prendi la Route de la Rotse verso nord e sali tra le vigne fino alla loro cima. Al margine del bosco vai a destra in piano, poi a sinistra in salita oltre il serbatoio nella pineta di Planige, e continua a salire fino alla cappella di Proprija presso il torrente Raspille, il punto più alto. Non attraversare il torrente: gira a sinistra lungo il Bisse-Neuf (Bénou), l’antico canale irriguo, verso Venthône, tra radure e boschi di latifoglie. Sopra Venthône scendi per la Route de Planige e il parcheggio di Obabao nel villaggio, oltre la chiesa di Saint-Sébastien e il castello, poi giù per la vigna del castello. Attraversa due strade, vai a sinistra in piano tra le vigne fino alla strada di Miège, attraversa la Sinièse e rientra a Miège.',
      switches: 'Route de la Rotse in salita tra le vigne; oltre il serbatoio nella pineta di Planige; cappella di Proprija presso la Raspille; a sinistra lungo il Bisse-Neuf verso Venthône; giù per la Route de Planige a Venthône oltre il castello; per la vigna del castello e oltre la Sinièse fino a Miège.',
      hazards: [
        'Le vigne sono esposte a sud, calde e secche d’estate, e sull’anello non c’è acqua fuori da Venthône: parti presto e porta acqua per il cane',
        'La pineta di Planige è ad alto rischio d’incendio, avverte il portale: niente fuochi, e attenzione a tutto ciò che potrebbe accenderne uno',
        'Brevi tratti su stradine di paese e tra le vigne a Miège e Venthône, con qualche auto: lì tieni il cane al guinzaglio corto',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Miège batch 1 (Sierre Tourisme)',
  at: '2026-12-03T12:00:00.000Z',
  source: { ...SIERRE, header: () => 'Miège batch 1, a walk from Sierre Tourisme on Outdooractive' },
  countNote: 'with the Bisse-Neuf loop from Miège by Venthône.',
  walks,
};

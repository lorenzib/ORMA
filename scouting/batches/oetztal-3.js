// Ötztal batch 3 (Ötztal Tourismus on Outdooractive, queue row 14, owner "Yes, queue Ötztal", 8 December
// 2026): the Mooserstegle irrigation-channel loop from Sölden into the Windachtal, on the quiet side of the
// valley. Screen of queue row 14 on 8 December 2026, third round on 10 December 2026 (shared notes,
// screen-oetztal/NOTES.md). Held this round: Hörnle from Vent 19896072 (photo only: photo sheet row 526).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies: the commune's own rule first, then the Tyrol default; North Tyrol caps 810 m / 15.5 km.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `oetztal-3/img/${file}` });
const BYSA3 = { licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BOARD_MONTHS = (months, name, oaId) => ({ months, source: { label: `Ötztal Tourismus, ${name} (Outdooractive, recommended season)`, url: `https://www.outdooractive.com/de/r/${oaId}`, accessedAt: '2026-12-10' } });

const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];
const SOELDEN_RULE = 'Gemeinde Sölden (with Obergurgl and Vent): no commune lead order on oesterreich.gv.at (“Leben in der Gemeinde Sölden”, read 1 December 2026), so the Tyrol default applies';
const SOELDEN_NOTE = 'Sölden has no commune lead order on oesterreich.gv.at, so the Tyrol default applies';
const SOELDEN_NOTE_IT = 'Sölden non ha un obbligo comunale di guinzaglio su oesterreich.gv.at, quindi vale la regola generale del Tirolo';

const OETZTAL = {
  portal: 'Ötztal Tourismus on Outdooractive',
  publisher: 'Ötztal Tourismus (on Outdooractive)',
  operator: 'Ötztal Tourismus',
  authority: 'Ötztal Tourismus',
  name: 'Ötztal',
  pageLabel: w => `Ötztal Tourismus on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Ötztal, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Ötztal on Outdooractive, ${w.pageName}`,
};

const walks = [
  {
    id: 'oetztal-waalweg-mooserstegle-soelden',
    oaId: '19507786',
    name: 'The Mooserstegle irrigation channel from Sölden into the Windachtal',
    slug: 'waalweg-mooserstegle-soelden',
    gloss: 'a loop from the tourist office in Sölden up to the hamlet of Granbichl, along the grassy slopes and the old path into the Windachtal above the Windache gorge, down through the forest to a small bridge over the stream, along the rebuilt Mooserstegle irrigation channel, and down past the Windau mill to the hamlet of Windau and back to the centre',
    pageName: 'Wasserläufer Waalweg Mooserstegle Sölden',
    quote: 'Facile · Distanza 4,7 km · Durata 2:00 h · Salita 230 m · Discesa 230 m · Punto più alto 1.591 m · Punto più basso 1.348 m · “Camminiamo lungo il vecchio sentiero nella valle Windachtal con viste profonde sulla gola del torrente Windach Ache”',
    loop: true,
    shape: 'lollipop',
    season: BOARD_MONTHS([6, 7, 8, 9], 'Wasserläufer Waalweg Mooserstegle Sölden', '19507786'),
    area: 'Sölden – Granbichl – Windachtal – Windau (Ötztal)',
    km1: 4.7,
    distance: 4.6,
    elevation: 230,
    hours: '2',
    comment: 'A loop as the board draws it: 4.7 km, 230 m up and down, 2:00 h, Facile (a themed water walk; the walk itself is on paths and forest tracks along an old irrigation channel, so it counts as a nature walk, owner call of 5 December 2026 on themed trails). Drawn 4.60 km on 50 OSM ways, guide 100% / line 100%. The line is a lollipop: the first and last 0.5 km through the centre of Sölden are the same streets out and back (walkedTwice). Commune: Sölden (no commune lead order on oesterreich.gv.at; Tyrol default). Protected areas: the Windachtal is in the Naturpark Ötztal; RIS has no Tyrolean protected-area dog rule. Roads: no tertiary or bigger road; 130 m of residential lane, 400 m of service lane (230 m asphalt), 470 m of footway and 60 m of steps in and above the village (about 23% in all, under half); the rest is path (2.72 km) and track (0.81 km). OSM sac_scale: 1.03 km hiking (T1); the board grades it Facile. Board months June to September; top 1,591 m: summer walk. The Naturpark Ötztal station at Windau is on the way. Photo: Sölden from the meadows above the village on the way to the Windachtal, Commons, 1 August 2017, 4 m from the line.',
    startLabel: 'The tourist office in Sölden',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the tourist office in the centre of Sölden, where Ötztal Tourismus starts the walk; buses from the Ötztal station stop in the village.',
      sequence: 'Follow the Erlebnismeile past the community centre and climb steeply to the hamlet of Granbichl. Carry on along the grassy slopes and the old path into the Windachtal, part of the Central Alpine Way, with deep views into the gorge of the Windache. Further into the valley the path comes close to the water; before the bridge to the Mooserstegle there are hammocks for a rest. Then go down to the right through the forest to the bed of the Windache, cross the small bridge and follow the Mooserstegle on the far bank, a rebuilt irrigation channel fed by the stream. The path runs gently on to just before the barbecue area, then goes down past the Windau mill to the hamlet of Windau and the Naturpark Ötztal station, and back to the centre of Sölden.',
      switches: 'Up the Erlebnismeile to Granbichl; the old path into the Windachtal above the gorge; the hammocks; right, down through the forest to the small bridge over the Windache; along the Mooserstegle channel; down past the Windau mill to Windau; back to the centre.',
    },
    routeNumbers: 'From the tourist office in Sölden up the Erlebnismeile to Granbichl, along the old path into the Windachtal, over the small bridge to the Mooserstegle irrigation channel, and down past the Windau mill to Windau and back to the centre, as Ötztal Tourismus describes it.',
    shapeNote: 'One loop from the centre of Sölden into the Windachtal and back by Windau, as the board draws it; the first and last half kilometre through the village is the same street out and back.',
    elevationText: 'Official: 4.7 km, 230 m up and down, 2:00 h, Facile, between 1,348 m and 1,591 m (Ötztal Tourismus on Outdooractive). The line ORMA drew from the board’s line measures 4.6 km.',
    photo: {
      platform: 'commons',
      file: 'Sölden - view 5.jpg',
      ...img('oetztal-mooserstegle.jpg'),
      creator: 'Tiia Monto',
      ...BYSA3,
      date: '1 August 2017',
      distance: 4,
      credit: 'Sölden from the meadows above the village, on the way to the Windachtal',
      alt: 'A steep green meadow above a village of chalets in a wide valley floor, with spruce forest and green pastures on the slope beyond and a bare grey summit under a blue sky',
    },
    walkedTwice: [
      { from: 0, to: 0.51, note: 'The village streets from the tourist office to the foot of the Erlebnismeile on the way out, as the board’s own line goes.' },
      { from: 4.1, to: 4.6, note: 'The same streets back to the tourist office at the end of the loop.' },
    ],
    shade: 50,
    heat: 'low',
    hazards: [
      'The first and last half kilometre is on village lanes and footways in Sölden: keep your dog on a short lead there',
      'The path runs above the Windache gorge: keep your dog close where the slope drops to the stream',
      'Cattle may graze the meadows above Granbichl in summer: keep your dog on a short lead and give the herd room',
    ],
    terrainType: 'Village lanes, paths and a forest track',
    shadeDesc: 'Half shaded: open meadows above Granbichl, then forest down to the Windache and along the irrigation channel.',
    terrainDesc: 'An easy loop on the quiet side of Sölden: up through the meadows to Granbichl and into the Windachtal above its deep gorge, then down through the forest to the stream and along the Mooserstegle, an old irrigation channel rebuilt beside the path, past the Windau mill.',
    waterDesc: 'The Mooserstegle channel and the Windache run beside the path, and the Naturpark Ötztal station at Windau is a place to rest. Bring water and a bowl.',
    dogNotes: SOELDEN_NOTE + ': ' + TYROL_DEFAULT,
    tips: 'Start at the tourist office in Sölden: about 4.6 km with 230 m of climb, about 2 h. The board lists it from June to September.',
    desc: 'An easy summer loop from Sölden into the Windachtal above its gorge, down to the stream and along the rebuilt Mooserstegle irrigation channel, back past the Windau mill. 4.6 km, about 2 h.',
    sources: [SOELDEN_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 4.7, ascent: 230, time: '2:00' },
    source: OETZTAL,
    itName: 'Il canale irriguo del Mooserstegle da Sölden nella Windachtal',
    it: {
      gloss: 'un anello dall’ufficio turistico di Sölden su fino alla frazione di Granbichl, lungo i pendii erbosi e il vecchio sentiero nella Windachtal sopra la gola della Windache, giù nel bosco fino a un piccolo ponte sul torrente, lungo il canale irriguo ricostruito del Mooserstegle, e giù oltre il mulino di Windau fino alla frazione di Windau e ritorno in centro',
      desc: 'Un facile anello estivo da Sölden nella Windachtal sopra la sua gola, giù fino al torrente e lungo il canale irriguo ricostruito del Mooserstegle, ritorno oltre il mulino di Windau. 4,6 km, circa 2 h.',
      tips: 'Parti dall’ufficio turistico di Sölden: circa 4,6 km con 230 m di dislivello, circa 2 h. L’ente turistico lo indica da giugno a settembre.',
      terrainType: 'Stradine di paese, sentieri e una strada forestale',
      shadeDesc: 'Per metà all’ombra: prati aperti sopra Granbichl, poi bosco giù fino alla Windache e lungo il canale irriguo.',
      terrainDesc: 'Un facile anello sul lato tranquillo di Sölden: su tra i prati fino a Granbichl e nella Windachtal sopra la sua gola profonda, poi giù nel bosco fino al torrente e lungo il Mooserstegle, un vecchio canale irriguo ricostruito accanto al sentiero, oltre il mulino di Windau.',
      waterDesc: 'Il canale del Mooserstegle e la Windache scorrono accanto al sentiero, e la stazione del Parco Naturale Ötztal a Windau è un posto per riposare. Porta acqua e una ciotola.',
      dogNotes: SOELDEN_NOTE_IT + ': ' + TYROL_DEFAULT_IT,
      startLabel: 'L’ufficio turistico di Sölden',
      alt: 'Un ripido prato verde sopra un paese di chalet sul fondovalle ampio, con bosco di abeti e pascoli verdi sul versante opposto e una cima grigia e spoglia sotto un cielo azzurro',
      credit: 'Sölden dai prati sopra il paese, sulla via per la Windachtal',
      start: 'Parti dall’ufficio turistico nel centro di Sölden, dove Ötztal Tourismus fa partire l’escursione; gli autobus dalla stazione di Ötztal fermano in paese.',
      sequence: 'Segui la Erlebnismeile oltre il centro sociale e sali ripido fino alla frazione di Granbichl. Prosegui lungo i pendii erbosi e il vecchio sentiero nella Windachtal, parte del Sentiero delle Alpi Centrali, con viste profonde sulla gola della Windache. Più all’interno della valle il sentiero si avvicina all’acqua; prima del ponte verso il Mooserstegle ci sono amache per una pausa. Poi scendi a destra nel bosco fino al letto della Windache, attraversa il piccolo ponte e segui sull’altra sponda il Mooserstegle, un canale irriguo ricostruito alimentato dal torrente. Il sentiero prosegue comodo fino a poco prima dell’area barbecue, poi scende oltre il mulino di Windau fino alla frazione di Windau e alla stazione del Parco Naturale Ötztal, e ritorna nel centro di Sölden.',
      switches: 'Su per la Erlebnismeile fino a Granbichl; il vecchio sentiero nella Windachtal sopra la gola; le amache; a destra, giù nel bosco fino al piccolo ponte sulla Windache; lungo il canale del Mooserstegle; giù oltre il mulino di Windau fino a Windau; ritorno in centro.',
      hazards: [
        'Il primo e l’ultimo mezzo chilometro sono su stradine e marciapiedi di Sölden: tieni il cane al guinzaglio corto',
        'Il sentiero passa sopra la gola della Windache: tieni il cane vicino dove il pendio scende verso il torrente',
        'D’estate le mucche possono pascolare sui prati sopra Granbichl: tieni il cane al guinzaglio corto e lascia spazio alla mandria',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Ötztal batch 3 (Ötztal Tourismus on Outdooractive)',
  at: '2026-12-10T15:00:00.000Z',
  source: {
    ...OETZTAL,
    tag: 'tourist board',
    header: () => 'Ötztal Tourismus on Outdooractive, screen of queue row 14 on 8 and 10 December 2026; Austrian dog standard of 27 October 2026',
  },
  countNote: 'with one summer walk from Sölden (the Mooserstegle irrigation channel in the Windachtal).',
  walks,
};

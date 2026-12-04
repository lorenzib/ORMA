// APT Valli di Sole, Peio e Rabbi batch 1, from the 3 December 2026 screen of the APT Valli di Sole pool on Outdooractive
// (queue row 52: 97 tours; 34 over the published size limits, 2 screened before, 61 new). Of the 60 trial-built (Giro dei
// Tre Laghi is Difficile) 29 draw cleanly. One is built: Malga Palù above Lago di Pian Palù from the Fontanino di Celentino
// in the Val del Monte (Peio), inside the Stelvio National Park. Its page has no closure or segnalazione.
// Held from the 29 (details in the shared notes screen-val-di-sole/RESULT.md):
//   no route directions on the page: Malga Monte Sole, Malga Stablasolo and most of the Rabbi malga walks;
//   lift-reached start: Rifugio Scoiattolo – Malga Saline – Doss dei Cembri (Pejo 3000 ski area);
//   duplicates: Giro del Lago di Pian Palù (this walk lies wholly on it, built instead as the gentler walk),
//   Malga Stableti (70% on Malga Monte Sole), Peio Paese – Lago di Covel (already on the site);
//   no usable photo within 50 m (signposts, winter ski-lift shots, a car-dashboard frame): the Folgarida walks,
//   Lago dei Caprioli – Monte Salvat, Tonale – Raseghe and the other malga walks;
//   Torbiera del Tonale: thin directions and the biotope's dog rule unchecked.
// Malga Palù is published one way (Fontanino to the malga, as the board's line is drawn from the malga down), so it is
// built from val-di-sole-1/806355460.gpx, the board line reversed to start at the car park, and walked there and back on
// the same path (owner, 12 Nov 2026), with the time measured by ORMA (DIN 33466).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const APT = {
  name: 'APT Valli di Sole, Peio e Rabbi',
  publisher: 'APT Valli di Sole, Peio e Rabbi (on Outdooractive)',
  operator: 'APT Valli di Sole, Peio e Rabbi',
  authority: 'APT Valli di Sole, Peio e Rabbi',
  portal: 'APT Valli di Sole, Peio e Rabbi on Outdooractive',
};

const BY3 = { platform: 'commons', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const img = file => ({ local: file, src: `val-di-sole-1/img/${file}` });

const STELVIO = 'https://www.provincia.tn.it/News/Approfondimenti/Piano-e-Regolamento-del-Parco-Nazionale-dello-Stelvio';
const PEIO_REG = 'https://www.comune.peio.tn.it/Amministrazione/Documenti-e-dati/Documenti-funzionamento-interno/Regolamento-per-la-detenzione-dei-cani-nel-territorio-comunale';

const walks = [
  {
    id: 'peio-fontanino-malga-palu',
    oa: 806355460,
    source: APT,
    name: 'Malga Palù from the Fontanino di Celentino',
    slug: 'malga-palu-dal-fontanino-val-del-monte',
    gloss: 'an easy walk in the Stelvio National Park from the Fontanino di Celentino, the car park and spring at the end of the road above Peio Fonti, up path 110 along the shore of the Lago di Pian Palù reservoir to Malga Palù, and back the same way',
    pageName: 'Malga Palù',
    loop: false,
    quote: 'Facile · Distanza 3,6 km · Durata 1:20 h · Salita 30 m · Discesa 168 m · Punto più alto 1.840 m · Punto più basso 1.672 m',
    area: 'Fontanino di Celentino – Lago di Pian Palù – Malga Palù (Peio, Val del Monte)',
    km1: 3.6,
    distance: 6.6,
    elevation: 198,
    hours: '2.17',
    comment: 'Commune: Peio for the whole line (dog regulation: muzzle for a dog off the lead in public places, lead and muzzle for large dogs). Stelvio National Park, Trentino sector, on the whole line (dogs on a lead and only on roads and paths, Piano e Regolamento del Parco): lead line. Natura 2000: ZPS IT3120157 Stelvio and ZSC IT3120003 Alta Val del Monte on part of the line (no dog rule beyond the park’s). Published one way (3.6 km, 30 m up, 168 m down, 1:20 h, Facile) with no return given, so walked there and back on the same path (owner, 12 Nov 2026): the board’s figures doubled give 7.2 km and 198 m of climb; the drawn line is 3.3 km each way (6.6 km); time measured by ORMA (DIN 33466). Roads: none; forest track and path 110 (no SAC grade in OSM, Facile on the page). High point 1,840 m: not a winter walk.',
    startLabel: 'The Fontanino di Celentino car park at the end of the road above Peio Fonti, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Fontanino di Celentino, the car park at the end of the road up the Val del Monte above Peio Fonti, by the Fontanino restaurant and the iron-water spring. Drive the SS42 to the turn for the Val di Peio past Cusiano, then the SP87 to Peio Fonti and on to the Fontanino. The Male – Peio bus runs to Peio Fonti, and in summer the Stelviobus Peio shuttle runs on to the Fontanino.',
      sequence: 'From the Fontanino take path 110 up the valley towards the Lago di Pian Palù. The path follows the shore of the reservoir and brings you to Malga Palù, a short way above the lake. Come back the same way to the Fontanino.',
      switches: 'Path 110 from the Fontanino up the Val del Monte; along the shore of the Lago di Pian Palù; Malga Palù; back the same way.',
    },
    routeNumbers: 'Path 110 from the Fontanino di Celentino along the Lago di Pian Palù to Malga Palù, as APT Valli di Sole, Peio e Rabbi describes it, then back the same way.',
    shapeNote: 'APT Valli di Sole, Peio e Rabbi publishes this walk one way, from the Fontanino to Malga Palù (3.6 km, 1:20 h), with no return. ORMA walks it there and back on the same path: about 6.6 km with 198 m of climb. The time, about 2 h 10, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 3.6 km, 30 m up and 168 m down as the board’s line is drawn (from the malga down), 1:20 h, Facile, between 1,672 m and 1,840 m (APT Valli di Sole, Peio e Rabbi, Outdooractive 806355460). There and back on the same path: about 6.6 km with 198 m of climb; about 2 h 10 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      ...BY3, ...img('trentino-806355460.jpg'),
      file: 'Pejo - Lago di Pian Palù - panoramio.jpg',
      creator: 'gian luca bucci',
      date: '11 June 2009',
      distance: 22,
      credit: 'The Lago di Pian Palù from the meadows by the path, on the walk',
      alt: 'A green meadow sloping down between larch woods to a turquoise lake, with forested mountains rising behind under a cloudy sky',
    },
    shade: 75,
    heat: 'low',
    hazards: [
      'Cows graze around Malga Palù in summer: keep your dog on a short lead near the herd and give the animals room',
    ],
    terrainType: 'Forest track and an easy path',
    shadeDesc: 'Mostly under larch and spruce; open in the meadows by the lake and at the malga.',
    terrainDesc: 'An easy walk in the Stelvio National Park up the Val del Monte, from the Fontanino above Peio Fonti along the Lago di Pian Palù reservoir to Malga Palù, which stands a few steps above the lake. Little climb and a good path make it a walk for every dog and for families with children.',
    waterDesc: 'OSM maps the Fontanino di Celentino and Fontanino di Pejo springs at the start, by the restaurant and toilets. Carry water and a bowl for your dog on the walk.',
    tips: 'Park at the Fontanino above Peio Fonti: about 6.6 km there and back with 198 m of climb, about 2 h by ORMA’s estimate. In summer the Stelviobus shuttle saves the drive from Peio Fonti. To make a loop the board suggests carrying on round the lake past Malga Giumella and back to the Fontanino. Under snow from late autumn to spring.',
    desc: 'An easy walk in the Stelvio National Park from the Fontanino above Peio Fonti along the Lago di Pian Palù to Malga Palù, and back the same way: about 6.6 km, 2 h.',
    dogNotes: 'The walk is in the Stelvio National Park, where dogs are allowed only on a lead and on roads and paths. Peio’s dog regulation also asks for a muzzle on any dog off the lead in public places, and both lead and muzzle for large dogs.',
    sources: [
      'Provincia autonoma di Trento, Piano e Regolamento del Parco Nazionale dello Stelvio (Trentino sector): dogs only on a lead and on roads and paths',
      'Comune di Peio, Regolamento per la detenzione dei cani nel territorio comunale: muzzle for a dog off the lead in public places; lead and muzzle for large dogs',
    ],
    links: [
      { label: 'Provincia autonoma di Trento, Piano e Regolamento del Parco Nazionale dello Stelvio', url: STELVIO },
      { label: 'Comune di Peio, Regolamento per la detenzione dei cani nel territorio comunale', url: PEIO_REG },
    ],
    line: { guidefile: 'val-di-sole-1/806355460.gpx', km: 7.2, ascent: 198, time: '2:10' },
    itName: 'Malga Palù dal Fontanino di Celentino',
    it: {
      more: { 'Fontanino di Pejo': 'Fontanino di Pejo', 'Fontanino di Celentino': 'Fontanino di Celentino' },
      gloss: 'una passeggiata facile nel Parco Nazionale dello Stelvio dal Fontanino di Celentino, il parcheggio con la fonte in fondo alla strada sopra Peio Fonti, lungo il sentiero 110 sulle rive del bacino del Lago di Pian Palù fino a Malga Palù, e ritorno per la stessa via',
      desc: 'Una passeggiata facile nel Parco Nazionale dello Stelvio dal Fontanino sopra Peio Fonti lungo il Lago di Pian Palù fino a Malga Palù, e ritorno per la stessa via: circa 6,6 km, 2 h.',
      tips: 'Parcheggia al Fontanino sopra Peio Fonti: circa 6,6 km andata e ritorno con 198 m di dislivello, circa 2 h secondo la stima di ORMA. D’estate la navetta Stelviobus evita il tratto in auto da Peio Fonti. Per fare un anello l’APT suggerisce di completare il giro del lago passando per Malga Giumella e rientrando al Fontanino. Innevato dal tardo autunno alla primavera.',
      terrainType: 'Strada forestale e un sentiero facile',
      shadeDesc: 'Per lo più sotto larici e abeti; scoperto nei prati vicino al lago e alla malga.',
      terrainDesc: 'Una passeggiata facile nel Parco Nazionale dello Stelvio su per la Val del Monte, dal Fontanino sopra Peio Fonti lungo il bacino del Lago di Pian Palù fino a Malga Palù, a pochi passi dal lago. Poco dislivello e un buon sentiero la rendono adatta a ogni cane e alle famiglie con bambini.',
      waterDesc: 'OSM indica le fonti del Fontanino di Celentino e del Fontanino di Pejo alla partenza, vicino al ristorante e ai servizi. Porta acqua e una ciotola per il cane durante la camminata.',
      dogNotes: 'Il percorso è nel Parco Nazionale dello Stelvio, dove i cani sono ammessi solo al guinzaglio e solo su strade e sentieri. Il regolamento sui cani di Peio chiede inoltre la museruola per i cani liberi nei luoghi pubblici, e guinzaglio e museruola per i cani di grossa taglia.',
      startLabel: 'Il parcheggio del Fontanino di Celentino in fondo alla strada sopra Peio Fonti, la partenza ufficiale',
      alt: 'Un prato verde che scende tra boschi di larici verso un lago turchese, con montagne boscose alle spalle sotto un cielo nuvoloso',
      credit: 'Il Lago di Pian Palù dai prati lungo il sentiero, sul percorso',
      start: 'Parti dal Fontanino di Celentino, il parcheggio in fondo alla strada della Val del Monte sopra Peio Fonti, vicino al ristorante Fontanino e alla fonte di acqua ferruginosa. Percorri la SS42 fino al bivio per la Val di Peio dopo Cusiano, poi la SP87 fino a Peio Fonti e avanti fino al Fontanino. Il pullman Malè – Peio arriva a Peio Fonti, e d’estate la navetta Stelviobus Peio prosegue fino al Fontanino.',
      sequence: 'Dal Fontanino imbocca il sentiero 110 che risale la valle verso il Lago di Pian Palù. Il sentiero costeggia le rive del bacino e ti porta a Malga Palù, poco sopra il lago. Torna per la stessa via al Fontanino.',
      switches: 'Il sentiero 110 dal Fontanino su per la Val del Monte; lungo le rive del Lago di Pian Palù; Malga Palù; ritorno per la stessa via.',
      hazards: [
        'D’estate intorno a Malga Palù pascolano le mucche: tieni il cane al guinzaglio corto vicino alla mandria e lascia spazio agli animali',
      ],
    },
  },
];

for (const w of walks) {
  w.page = OA(w.oa);
  w.source = {
    ...w.source,
    pageLabel: x => `${w.source.name}, “${x.pageName}” (Outdooractive tour ${x.oa}, with figures, directions and line)`,
    guideLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive, route description)`,
    linkLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive)`,
  };
}

module.exports = {
  batch: 'APT Valli di Sole, Peio e Rabbi batch 1 (Malga Palù from the Fontanino)',
  at: '2026-12-04T02:00:00.000Z',
  source: { ...APT, tag: 'tourist board', header: () => 'APT Valli di Sole, Peio e Rabbi batch 1, tourist-board walks on Outdooractive' },
  countNote: 'with one APT Valli di Sole, Peio e Rabbi walk: Malga Palù from the Fontanino.',
  walks,
};

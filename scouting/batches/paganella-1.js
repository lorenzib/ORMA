// Visit Paganella, Outdooractive pool batch 1 (backoffice scouting lane, queue row 67, runs 47182880620,
// 47186392727 and 47188915501 of 3 December 2026; 60 tours screened): the circuit of the Lago di Andalo and the
// Sentiero Ardito Alberto in the pine wood of Fai della Paganella.
// Held after the hand screen: Piani di Mezzolombardo – Giuel (540 m beside the SP235), Strada delle Longhe (995 m of
// climb measured against 707 m published), the two walks from Monte di Mezzocorona and the winter Sciury trail
// (starts reached by cable car or gondola), Roveré della Luna – Favogna (the board grades it EE, with a rock ledge),
// San Lazzaro – Val Larghe (no directions on the page), Sentiero dei Reti (no photo of the path).
// Photo-only holds on the backoffice sheet: Santel – Meriz in winter (21480263), Foci dell’Avisio (804334450).
// Natura 2000 not checked (EEA down 2–3 Dec 2026).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const PAGANELLA = {
  name: 'Visit Paganella',
  publisher: 'Visit Paganella – APT Dolomiti Paganella (on Outdooractive)',
  operator: 'Visit Paganella',
  authority: 'Visit Paganella – APT Dolomiti Paganella',
  portal: 'Visit Paganella on Outdooractive',
};

const NO_ANDALO_RULE = 'Comune di Andalo: no police or animal regulation with a dog rule was found online';
const NO_FAI_RULE = 'Comune di Fai della Paganella: no police or animal regulation with a dog rule was found online';
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `paganella-1/img/${file}` });

const walks = [
  {
    id: 'paganella-giro-lago-di-andalo',
    oa: 27327274,
    source: PAGANELLA,
    name: 'Around the Lago di Andalo',
    slug: 'andalo-lake-circuit',
    gloss: 'a flat, barrier-free loop on a paved path around the karst Lago di Andalo, whose water comes and goes with the seasons at the foot of the Piz Galin, with wooden terraces over the water and views of the Brenta peaks',
    pageName: 'Giro del lago di Andalo',
    loop: true,
    quote: 'Facile · Distanza 2,3 km · Durata 0:23 h · Salita 19 m · Discesa 19 m · Punto più alto 1.020 m · Punto più basso 1.001 m · “Un giro ad anello pianeggiante attorno al lago carsico di Andalo”',
    area: 'Lago di Andalo, Andalo',
    km1: 2.3,
    distance: 2.3,
    elevation: 19,
    hours: '0.38',
    comment: 'A loop as the board draws it (2.3 km, 19 m up and down, 0:23 h, Facile); drawn 2.25 km. The line is a lollipop: the 0.3 km path from the car park to the lake is walked again on the way back, as the board’s own line goes (walkedTwice rule). The board’s 0:23 h is brisk for 2.3 km; ORMA’s own estimate (DIN 33466) is about 0:36. Commune: Andalo over the whole line (Nominatim); no commune police or animal regulation with a dog rule found online. No protected area on OSM around the lake; Natura 2000 not checked (EEA down 2–3 Dec 2026). Roads: none walked (the first metres are on the Via del Parco access lane). Surface: paving stones for the whole loop (OSM); the page calls the main path “fondo cementato”. Shade 0% on OSM woods. Photo: the lake from the path on its north side, Commons, 3 m from the line.',
    startLabel: 'The car parks by the swimming pool and sports centre in Andalo, the published parking',
    guidance: {
      mode: 'landmarks',
      start: 'Park in the centre of Andalo, by the swimming pool or the sports centre, as the tourist board says.',
      sequence: 'From the car park take the paved path down to the Lago di Andalo and walk the loop around the lake, on the main paved path. A nature trail beside it leads to the shore and to the wooden terraces over the water. Close the loop and return to the car park the way you came.',
      switches: 'The paved path from the car park to the lake; the paved loop around the Lago di Andalo; back to the car park the same way.',
    },
    routeNumbers: 'From the car parks by the sports centre in Andalo on the paved path to the Lago di Andalo, around the lake on the main paved loop, and back to the car park.',
    shapeNote: 'A loop around the Lago di Andalo, as Visit Paganella draws it, with the short path from the car park walked both ways.',
    elevationText: 'Official: 2.3 km, 19 m up and down, 0:23 h, Facile, between 1,001 m and 1,020 m (Visit Paganella on Outdooractive).',
    photo: {
      ...BYSA4, ...img('paganella-27327274.jpg'),
      file: 'Lago di Andalo - Andalo, Trento, Italia - 2 Giugno 2025 01.jpg',
      creator: 'Giorgio Galeotti',
      date: '2 June 2025',
      distance: 3,
      credit: 'The Lago di Andalo from the path around it',
      alt: 'A shallow grey-blue lake in a wide grassy basin between wooded slopes, with a village at its far end under heavy clouds',
    },
    shade: 0,
    heat: 'moderate',
    hazards: [
      'There is no shade on the loop: on hot days walk early or late, and carry water for your dog',
      'The lake’s ecosystem is delicate, the board says: keep your dog on the path and out of the water and the reeds, where birds rest',
      'The gates to the wooden terraces are closed in bad weather: stay off them then',
    ],
    terrainType: 'Flat paved lakeside path',
    shadeDesc: 'No shade: an open grassy basin around the lake.',
    terrainDesc: 'A flat loop to walk without hurry. The karst Lago di Andalo fills and empties with the seasons at the foot of the Piz Galin; the main path is paved and barrier-free, and a nature trail beside it reaches the shore and wooden terraces over the water, good for watching birds, with the Brenta peaks behind. Bicycles are not allowed on the nature trail.',
    waterDesc: 'A drinking fountain is mapped by the lake (OSM), and Andalo’s cafés are a few minutes away. In a dry season the lake itself may be almost empty. Bring a bowl for your dog.',
    tips: 'Park by the swimming pool or the sports centre in Andalo: 2.3 km around the lake, flat, half an hour at an easy pace. The nature trail is fine with a pushchair as far as the second terrace. How much water you find depends on the season.',
    desc: 'A flat, paved loop around the karst Lago di Andalo, whose water comes and goes with the seasons, with wooden terraces over the water and the Brenta peaks behind. 2.3 km, about half an hour.',
    dogNotes: 'The lake is a delicate habitat where birds rest: keep your dog on the path and out of the water.',
    sources: [NO_ANDALO_RULE],
    links: [],
    line: { km: 2.3, ascent: 19, time: '0:23' },
    walkedTwice: [
      { from: 0, to: 0.31, note: 'The paved path from the car park down to the lake on the way out, as the board’s own line goes.' },
      { from: 1.94, to: 2.25, note: 'The same path back up to the car park at the end.' },
    ],
    itName: 'Il giro del Lago di Andalo',
    it: {
      gloss: 'un anello pianeggiante e senza barriere su fondo pavimentato attorno al lago carsico di Andalo, la cui acqua compare e scompare con le stagioni ai piedi del Piz Galin, con terrazze in legno sull’acqua e vista sulle cime del Brenta',
      desc: 'Un anello pianeggiante su fondo pavimentato attorno al lago carsico di Andalo, la cui acqua compare e scompare con le stagioni, con terrazze in legno sull’acqua e le cime del Brenta sullo sfondo. 2,3 km, circa mezz’ora.',
      tips: 'Parcheggia nei pressi della piscina o del centro sportivo di Andalo: 2,3 km attorno al lago, in piano, mezz’ora a passo tranquillo. Il tracciato naturalistico è percorribile con il passeggino fino al secondo pontile. La quantità d’acqua dipende dalla stagione.',
      terrainType: 'Sentiero pavimentato pianeggiante lungo il lago',
      shadeDesc: 'Senza ombra: una conca erbosa aperta attorno al lago.',
      terrainDesc: 'Un anello pianeggiante da fare senza fretta. Il lago carsico di Andalo si riempie e si svuota con le stagioni ai piedi del Piz Galin; il percorso principale è pavimentato e senza barriere, e un tracciato naturalistico al suo fianco raggiunge la riva e le terrazze in legno sull’acqua, adatte al birdwatching, con le cime del Brenta sullo sfondo. Sul tracciato naturalistico le biciclette non sono ammesse.',
      waterDesc: 'Presso il lago è segnata una fontanella (OSM), e i bar di Andalo sono a pochi minuti. Nelle stagioni asciutte il lago può essere quasi vuoto. Porta una ciotola per il cane.',
      dogNotes: 'Il lago è un ambiente delicato dove sostano gli uccelli: tieni il cane sul sentiero e fuori dall’acqua.',
      startLabel: 'I parcheggi presso la piscina e il centro sportivo di Andalo, il parcheggio indicato',
      alt: 'Un lago poco profondo grigio-azzurro in un’ampia conca erbosa tra versanti boscosi, con un paese sul lato opposto sotto nuvole pesanti',
      credit: 'Il Lago di Andalo dal sentiero che lo circonda',
      start: 'Parcheggia in centro ad Andalo, nei pressi della piscina o del centro sportivo, come indica l’ente turistico.',
      sequence: 'Dal parcheggio scendi sul sentiero pavimentato fino al Lago di Andalo e percorri l’anello attorno al lago, sul percorso principale pavimentato. Un tracciato naturalistico al suo fianco porta alla riva e alle terrazze in legno sull’acqua. Chiudi l’anello e torna al parcheggio per la stessa via.',
      switches: 'Il sentiero pavimentato dal parcheggio al lago; l’anello pavimentato attorno al Lago di Andalo; ritorno al parcheggio per la stessa via.',
      hazards: [
        'Sull’anello non c’è ombra: nelle giornate calde cammina presto o tardi e porta acqua per il cane',
        'L’ecosistema del lago è delicato, dice l’ente: tieni il cane sul sentiero e fuori dall’acqua e dal canneto, dove sostano gli uccelli',
        'Con il maltempo i cancelli delle terrazze in legno vengono chiusi: in quel caso non salirci',
      ],
    },
  },
  {
    id: 'paganella-fai-sentiero-ardito-alberto',
    oa: 19079608,
    source: PAGANELLA,
    name: 'The Sentiero Ardito Alberto at Fai della Paganella',
    slug: 'fai-della-paganella-sentiero-ardito-alberto',
    gloss: 'a gently sloping path through the pine wood of Fai della Paganella, from Passo Santel to Fontana Bianca at the southern end of the village and back, with fountains on the way',
    pageName: 'Sentiero Ardito Alberto',
    loop: false,
    quote: 'Facile · Distanza 4,9 km · Durata 1:45 h · Salita 197 m · Discesa 198 m · Punto più alto 1.062 m · Punto più basso 945 m · “Una passeggiata con poca pendenza immersi nella pineta di Fai della Paganella”',
    area: 'Passo Santel – Fontana Bianca, Fai della Paganella',
    km1: 4.9,
    distance: 4.9,
    elevation: 197,
    hours: '1.75',
    comment: 'There and back the same way: the board’s own line goes from Passo Santel to Fontana Bianca and back, and its 4.9 km already includes the return (197 m up, 198 m down; no doubling); drawn 4.88 km, 98% of it walked twice. Commune: Fai della Paganella over the whole line (Nominatim, 3 of 3 points); no commune police or animal regulation with a dog rule found online. No protected area on OSM along the line; Natura 2000 not checked (EEA down 2–3 Dec 2026). Roads: the path crosses the SP64 (Via Rolando Cembran) at Passo Santel, about 65 m beside it each way; the rest is the footpath “Sentiero Ardito Alberto” (OSM sac_scale hiking, T1; unpaved). Shade 96% on OSM woods. Recommended all year on the board’s page. Photo: the Adige valley from the path, Commons, 35 m from the line, taken in January.',
    startLabel: 'Passo Santel (the lift car park), Fai della Paganella, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Park at Santel, at the ski-lift car park above Fai della Paganella, or in the village centre, as the tourist board says.',
      sequence: 'From Passo Santel, past the little church of Santa Libera, go down a few steps to the start of the path. Follow the Sentiero Ardito Alberto through the pine wood to Fontana Bianca, by the petrol station at the southern end of the village. Come back the same way to Passo Santel.',
      switches: 'The steps after the church of Santa Libera at Passo Santel; the Sentiero Ardito Alberto through the pine wood to Fontana Bianca, by the petrol station; back the same way.',
    },
    routeNumbers: 'From Passo Santel, down the steps after the church of Santa Libera, on the Sentiero Ardito Alberto through the pine wood to Fontana Bianca at the southern end of Fai della Paganella, and back the same way.',
    shapeNote: 'There and back on the same path, as Visit Paganella draws it: from Passo Santel to Fontana Bianca and back (4.9 km in all, 1:45 h).',
    elevationText: 'Official: 4.9 km there and back, 197 m up and 198 m down, 1:45 h, Facile, between 945 m and 1,062 m (Visit Paganella on Outdooractive).',
    photo: {
      ...BYSA4, ...img('paganella-19079608.jpg'),
      file: 'Val d\'Adige - Fai della Paganella, Trento, Italia - 2 Gennaio 2025 01.jpg',
      creator: 'Giorgio Galeotti',
      date: '2 January 2025',
      distance: 35,
      credit: 'The Adige valley from the path at Fai della Paganella, in winter',
      alt: 'A view from a wooded slope with bare branches down a deep valley to a river and a wide plain, between dark rock walls under heavy clouds with shafts of light',
    },
    shade: 96,
    heat: 'low',
    hazards: [
      'At Passo Santel the path crosses the SP64 road: keep your dog on a short lead there',
      'The slope drops away to the Adige valley below the path: keep your dog close at the viewpoints',
      'In winter the path can be icy or snowy at about 1,000 m: wear boots with a good grip',
    ],
    terrainType: 'Woodland footpath',
    shadeDesc: 'Shaded almost all the way: the pine wood of Fai della Paganella.',
    terrainDesc: 'An easy walk with little slope in the pine wood of Fai della Paganella. From Passo Santel the path runs along the wooded edge of the plateau, above the Adige valley, to Fontana Bianca at the southern end of the village, with fountains on the way to fill your bottle.',
    waterDesc: 'Fountains with spring water stand along the path, the board says: fill your bottle there. Bring a bowl for your dog.',
    tips: 'Park at Santel or in the village: 4.9 km there and back with about 200 m of climb in all, 1 h 45. A good walk for a hot day, in the shade nearly all the way. If you start in the village, Fontana Bianca by the petrol station is the other end of the path.',
    desc: 'An easy, shaded path with little slope through the pine wood of Fai della Paganella, from Passo Santel to Fontana Bianca and back, with fountains on the way. 4.9 km, about 1 h 45.',
    dogNotes: 'The path is in the shade nearly all the way and has fountains: a good walk for a warm day.',
    sources: [NO_FAI_RULE],
    links: [],
    line: { km: 4.9, ascent: 197, time: '1:45', thereAndBack: false },
    itName: 'Il Sentiero Ardito Alberto a Fai della Paganella',
    it: {
      gloss: 'un sentiero con poca pendenza nella pineta di Fai della Paganella, dal Passo Santel a Fontana Bianca all’estremità meridionale del paese e ritorno, con fontanelle lungo il percorso',
      desc: 'Un sentiero facile e ombreggiato, con poca pendenza, nella pineta di Fai della Paganella, dal Passo Santel a Fontana Bianca e ritorno, con fontanelle lungo il percorso. 4,9 km, circa 1 h 45.',
      tips: 'Parcheggia a Santel o in paese: 4,9 km tra andata e ritorno con circa 200 m di dislivello in tutto, 1 h 45. Una buona camminata per una giornata calda, quasi sempre all’ombra. Se parti dal paese, Fontana Bianca presso il distributore è l’altro capo del sentiero.',
      terrainType: 'Sentiero nel bosco',
      shadeDesc: 'Quasi sempre all’ombra: la pineta di Fai della Paganella.',
      terrainDesc: 'Una passeggiata facile con poca pendenza nella pineta di Fai della Paganella. Dal Passo Santel il sentiero corre lungo il margine boscoso dell’altopiano, sopra la valle dell’Adige, fino a Fontana Bianca all’estremità meridionale del paese, con fontanelle lungo il percorso dove riempire la borraccia.',
      waterDesc: 'Lungo il sentiero ci sono fontanelle con acqua di sorgente, dice l’ente: riempi lì la borraccia. Porta una ciotola per il cane.',
      dogNotes: 'Il sentiero è quasi sempre all’ombra e ha fontanelle: una buona camminata per una giornata calda.',
      startLabel: 'Il Passo Santel (parcheggio degli impianti), Fai della Paganella, la partenza indicata',
      alt: 'Una vista da un versante boscoso con rami spogli giù per una valle profonda fino a un fiume e a un’ampia piana, tra scure pareti di roccia sotto nuvole pesanti con fasci di luce',
      credit: 'La valle dell’Adige dal sentiero a Fai della Paganella, d’inverno',
      start: 'Parcheggia a Santel, al parcheggio degli impianti di risalita sopra Fai della Paganella, oppure in centro al paese, come indica l’ente turistico.',
      sequence: 'Dal Passo Santel, dopo la chiesetta di Santa Libera, scendi alcuni gradini fino all’inizio del sentiero. Segui il Sentiero Ardito Alberto nella pineta fino a Fontana Bianca, nei pressi del distributore di benzina all’estremità meridionale del paese. Torna per la stessa via al Passo Santel.',
      switches: 'I gradini dopo la chiesetta di Santa Libera al Passo Santel; il Sentiero Ardito Alberto nella pineta fino a Fontana Bianca, presso il distributore; ritorno per la stessa via.',
      hazards: [
        'Al Passo Santel il sentiero attraversa la strada SP64: lì tieni il cane al guinzaglio corto',
        'Sotto il sentiero il versante scende verso la valle dell’Adige: tieni il cane vicino a te ai punti panoramici',
        'D’inverno il sentiero può essere ghiacciato o innevato a circa 1.000 m: indossa scarponi con buona presa',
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
  batch: 'Visit Paganella Outdooractive batch 1 (Lago di Andalo, Sentiero Ardito Alberto)',
  at: '2026-12-03T21:40:00.000Z',
  source: { ...PAGANELLA, tag: 'tourist board', header: () => 'Visit Paganella batch 1, board walks on Outdooractive (backoffice scouting lane, queue row 67)' },
  countNote: 'with two Trentino walks from Visit Paganella: the circuit of the Lago di Andalo and the Sentiero Ardito Alberto at Fai della Paganella.',
  walks,
};

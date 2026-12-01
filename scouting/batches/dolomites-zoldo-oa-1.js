// Dolomites batch (Outdooractive official publishers, Veneto screen of 30 November 2026) 1: the walk
// from Passo Duran to the Rifugio Carestiato, from the Consorzio Val di Zoldo Turismo. Its page offers
// two starts and two times; under the owner's rules of 30 November 2026 it is built as the board's own
// drawn line (from the pass by path 549 to the dirt road), and the time is ORMA's measured one
// (DIN 33466 on the drawn line), quoting neither of the page's two times.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PHOTOS = require('os').homedir() + '/orma-wt/dolomites-zoldo-oa-1-photos/';

const walks = [
  {
    id: 'zoldo-passo-duran-rifugio-carestiato',
    oaId: '803833627',
    name: 'Passo Duran to the Rifugio Carestiato',
    slug: 'passo-duran-rifugio-carestiato',
    gloss: 'a path and gravel road from Passo Duran across the Casera Duran pastures under the Moiazza to the Rifugio Carestiato, and back',
    pageName: 'ESCURSIONE AL RIFUGIO CARESTIATO',
    loop: false,
    quote: 'Facile · Distanza 5,3 km · Salita 237 m · Discesa 237 m · “si attraversano gli ampi pascoli di Casera Duràn (1744 m) … Infine si risale brevemente il Col dei Pass e si raggiunge il Rifugio (1834 m)”',
    area: 'Passo Duran – Casera Duran – Rifugio Carestiato (La Valle Agordina, under the Moiazza)',
    km1: 5.3,
    distance: 5.2,
    elevation: 237,
    hours: '2.2',
    comment: 'Communes: Val di Zoldo (the pass, about the first 200 m), then La Valle Agordina and Agordo. Outside the Dolomiti Bellunesi National Park (about 3 km away); Veneto Natura 2000 rules add no dog rule. Roads: none; about 4 km of gravel forest road and 1.2 km of path. OSM marks the path from the pass and the last climb to the hut T2 (mountain_hiking): caution line. Built as the board’s own drawn line (owner rule of 30 November 2026: of the page’s two starts, the line the board draws, from the pass by path 549); the time is ORMA’s measured one, since the page gives 0:45 one way and 2:00 in its figures.',
    startLabel: 'The car park at Passo Duran (1,601 m), the start the board gives',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at Passo Duran (1,601 m), between Val di Zoldo and Agordo, where the Consorzio Val di Zoldo Turismo starts the walk.',
      sequence: 'From the pass take path 549 to the gravel road towards the Rifugio Carestiato. Follow the road through woods and dwarf pines across the wide pastures of Casera Duran (1,744 m), over the stony bed of the Val de le Vie and through a stretch of dwarf mountain pines, then climb briefly over the Col dei Pass to the Rifugio Carestiato (1,834 m) under the Moiazza. Come back the same way.',
      switches: 'Path 549 from Passo Duran to the gravel road; the road across the Casera Duran pastures and the Val de le Vie; the short climb over the Col dei Pass to the Rifugio Carestiato; back the same way.',
    },
    routeNumbers: 'From Passo Duran, follow path 549 to the gravel road and the signs for the Rifugio Carestiato, past Casera Duran to the hut, and back the same way.',
    shapeNote: 'There and back on the same way, as the board’s line draws it: from Passo Duran by path 549 to the gravel road, past Casera Duran and up to the Rifugio Carestiato, and back.',
    elevationText: 'Official: 5.3 km, 237 m of climb (Consorzio Val di Zoldo Turismo). The line ORMA drew from the board’s own measures 5.2 km, between 1,601 m at the pass and 1,834 m at the hut; about 2 h 10 there and back measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      platform: 'commons',
      file: 'Passo Duran in La Valle Agordina, Val di Zoldo, Belluno, Veneto, Italy, 2025 September.jpg',
      local: 'zoldo-passo-duran-carestiato.jpg',
      src: PHOTOS + 'zoldo-passo-duran-carestiato.jpg',
      creator: 'Ximonic (Simo Räsänen)',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '28 September 2025',
      distance: 9,
      credit: 'Passo Duran under the San Sebastiano group, at the start of the walk',
      alt: 'A small white chapel with a red roof in a sunny meadow at the edge of a spruce and larch wood, below a long pale limestone mountain wall, under a clear blue sky',
    },
    shade: 89,
    heat: 'low',
    hazards: [
      'The path from the pass and the last climb to the hut are mountain path (T2) with roots and stones: watch your dog’s footing',
      'Cows may graze on the Casera Duran pastures in summer: keep your dog close and give the herd room',
      'The gravel road to the hut is used by the hut’s service vehicles: keep your dog close when one passes',
    ],
    terrainType: 'Gravel forest road and mountain path',
    shadeDesc: 'Mostly shaded: about nine tenths is in spruce and larch woods and among dwarf pines; the Casera Duran pastures are open.',
    terrainDesc: 'An easy walk high above Agordo, from Passo Duran along a gravel forest road across the wide Casera Duran pastures and the stony Val de le Vie to the Rifugio Carestiato, under the walls of the Moiazza.',
    waterDesc: 'The Rifugio Carestiato at the turn serves food and drink when it is open (summer). Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a lead and carry a muzzle at Passo Duran: Val di Zoldo’s dog regulation (2025, Art. 9) asks for both in places open to the public, and the pass is in Val di Zoldo. No local rule was found for the rest of the walk, in La Valle Agordina and Agordo; keep your dog close near cows and the hut.',
    tips: 'Start at the car park at Passo Duran: about 5.2 km there and back with 237 m of climb, about 2 h 10 by ORMA’s estimate. From the hut, a path goes on into the deep Van de Nevère towards the Forcella del Camp.',
    desc: 'An easy walk from Passo Duran along a gravel forest road across the Casera Duran pastures to the Rifugio Carestiato, under the walls of the Moiazza, and back the same way. 5.2 km, about 2 h 10.',
    sources: [
      'Val di Zoldo, Regolamento comunale di igiene urbana veterinaria e per il benessere dei cani (DCC n. 25 of 28 May 2025), Art. 9(2): dogs always on a lead of at most 1.5 m in public places and places open to the public; Art. 9(3): a muzzle carried (Passo Duran, about the first 200 m)',
      'Comuni di La Valle Agordina and Agordo: no police or animal regulation with a lead or ban rule was found online, so the Italian national rule applies (Ministero della Salute dog ordinance, extended on 16 July 2026: a lead of at most 1.5 m in places open to the public and a muzzle carried)',
      'Veneto Natura 2000 conservation measures (DGR 786/2016, Art. 99): no dog rule for walkers beyond the national one; the Parco Nazionale Dolomiti Bellunesi boundary is about 3 km from the line (OSM relation 7761352)',
    ],
    links: [],
    line: { km: 5.3, ascent: 237, time: '2:10', thereAndBack: false },
    itName: 'Escursione al Rifugio Carestiato',
    it: {
      gloss: 'un sentiero e una strada sterrata dal Passo Duran attraverso i pascoli di Casera Duran sotto la Moiazza fino al Rifugio Carestiato, e ritorno',
      desc: 'Una facile escursione dal Passo Duran lungo una strada forestale sterrata attraverso i pascoli di Casera Duran fino al Rifugio Carestiato, sotto le pareti della Moiazza, e ritorno per la stessa via. 5,2 km, circa 2 h 10.',
      tips: 'Parti dal parcheggio del Passo Duran: circa 5,2 km tra andata e ritorno con 237 m di dislivello, circa 2 h 10 secondo la stima di ORMA. Dal rifugio un sentiero prosegue nel profondo vallone di Nevère verso la Forcella del Camp.',
      terrainType: 'Strada forestale sterrata e sentiero di montagna',
      shadeDesc: 'Quasi tutto all’ombra: circa nove decimi nei boschi di abeti e larici e tra i mughi; i pascoli di Casera Duran sono aperti.',
      terrainDesc: 'Una facile escursione in alto sopra Agordo, dal Passo Duran lungo una strada forestale sterrata attraverso gli ampi pascoli di Casera Duran e il letto sassoso della Val de le Vie fino al Rifugio Carestiato, sotto le pareti della Moiazza.',
      waterDesc: 'Il Rifugio Carestiato, al punto di ritorno, offre cibo e bevande quando è aperto (d’estate). Porta acqua e una ciotola per il cane.',
      dogNotes: 'Al Passo Duran tieni il cane al guinzaglio e porta la museruola: il regolamento sui cani della Val di Zoldo (2025, art. 9) li richiede nei luoghi aperti al pubblico, e il passo è in Val di Zoldo. Per il resto del percorso, a La Valle Agordina e ad Agordo, non è stata trovata una regola locale; tieni il cane vicino alle mucche e al rifugio.',
      startLabel: 'Il parcheggio del Passo Duran (1.601 m), la partenza indicata',
      alt: 'Una piccola cappella bianca con il tetto rosso in un prato soleggiato al margine di un bosco di abeti e larici, sotto una lunga parete calcarea chiara, con il cielo azzurro',
      credit: 'Il Passo Duran sotto il gruppo del San Sebastiano, alla partenza del percorso',
      start: 'Parti dal parcheggio del Passo Duran (1.601 m), tra la Val di Zoldo e Agordo, dove il Consorzio Val di Zoldo Turismo fa partire l’escursione.',
      sequence: 'Dal passo prendi il sentiero 549 fino alla strada sterrata verso il Rifugio Carestiato. Segui la strada tra boschi e mughi attraverso gli ampi pascoli di Casera Duran (1.744 m), oltre il letto detritico della Val de le Vie e una zona di mughi, poi risali brevemente il Col dei Pass fino al Rifugio Carestiato (1.834 m), sotto la Moiazza. Torna per la stessa via.',
      switches: 'Sentiero 549 dal Passo Duran fino alla strada sterrata; la strada attraverso i pascoli di Casera Duran e la Val de le Vie; la breve salita del Col dei Pass fino al Rifugio Carestiato; ritorno per la stessa via.',
      hazards: [
        'Il sentiero dal passo e l’ultima salita al rifugio sono sentiero di montagna (T2) con radici e sassi: fai attenzione all’appoggio del cane',
        'D’estate le mucche possono pascolare a Casera Duran: tieni il cane vicino e lascia spazio alla mandria',
        'La strada sterrata è percorsa dai mezzi di servizio del rifugio: tieni il cane vicino quando ne passa uno',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/it/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Dolomites batch (Val di Zoldo Turismo on Outdooractive) 1',
  at: '2026-11-30T23:30:00.000Z',
  source: {
    portal: 'the Consorzio Val di Zoldo Turismo on Outdooractive',
    publisher: 'Consorzio Val di Zoldo Turismo (on Outdooractive)',
    operator: 'Val di Zoldo Turismo',
    authority: 'Consorzio Val di Zoldo Turismo',
    tag: 'tourist board',
    name: 'Val di Zoldo Turismo',
    header: () => 'Dolomites, Veneto Outdooractive official publishers screen of 30 November 2026; board’s drawn line and measured time, owner rules of 30 November 2026',
    pageLabel: w => `Consorzio Val di Zoldo Turismo on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
    guideLabel: w => `Val di Zoldo Turismo, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `Val di Zoldo Turismo on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with one Dolomites walk from the Consorzio Val di Zoldo Turismo: Passo Duran to the Rifugio Carestiato.',
  walks,
};

// Valle Isarco – Eisacktal, Outdooractive pool batch 1 (backoffice scouting lane, queue row 86, run 47191434311 of
// 3 December 2026; 3 tours screened, 1 ready): the nature trail from Raas around the Raiermoos biotope.
// Natura 2000: the Province of Bolzano’s Natura 2000 layers return no site at the biotope (checked 3 Dec 2026).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const EISACKTAL = {
  name: 'Valle Isarco',
  publisher: 'Valle Isarco – Eisacktal, the valley tourism association (on Outdooractive)',
  operator: 'Valle Isarco – Eisacktal',
  authority: 'Valle Isarco – Eisacktal tourism association',
  portal: 'Valle Isarco – Eisacktal on Outdooractive',
};

const BIOTOPE_RULE = 'Province of Bolzano, Durchführungsbestimmungen zum Landschaftsplan der Gemeinde Natz-Schabs, Art. 3, biotope 58/1 Raiermoos (Beschluss der Landesregierung Nr. 601 of 12.4.2010, harmonised by Nr. 273 of 9.4.2019): no dog or lead clause; inside the biotope it is forbidden to leave the marked paths (“das Betreten der Schutzgebiete außerhalb markierter Wege”), to bathe and to disturb wild animals (https://newplan.civis.bz.it/newplan/api/newp/api/document/10974)';
const NO_NATZ_RULE = 'Gemeinde Natz-Schabs / Comune di Naz-Sciaves: no police or animal regulation with a dog rule was found online';
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `eisacktal-oa-1/img/${file}` });

const walks = [
  {
    id: 'eisacktal-raas-raiermoos',
    oa: 15691919,
    source: EISACKTAL,
    name: 'From Raas to the Raiermoos biotope',
    slug: 'raas-to-raiermoos-biotope',
    gloss: 'a short, level nature trail from the church of Raas on the Natz-Schabs plateau to the marsh pond of the Raiermoos biotope and around it, with information boards and a raised point for watching birds',
    pageName: 'Da Raas al Raiermoos',
    loop: true,
    quote: 'Distanza 2,2 km · Durata 0:45 h · Salita 10 m · Discesa 10 m · Punto più alto 837 m · Punto più basso 822 m · “Il Raiermoos è uno dei biotopi sull’altopiano di Natz-Schabs”',
    area: 'Raas, Natz-Schabs',
    km1: 2.2,
    distance: 2.2,
    elevation: 10,
    hours: '0.75',
    comment: 'A loop as the board draws it (2.2 km, 10 m up and down, 0:45 h; the page gives no grade); drawn 2.18 km, 10 m measured on EU-DEM. The line is a lollipop: the 0.5 km from the church of Raas along the Moosweg to the edge of the biotope is walked again on the way back (walkedTwice rule), although the page describes the return as passing the sports field west of the pond. Commune: Natz-Schabs / Naz-Sciaves over the whole line (Nominatim); no commune regulation with a dog rule found online. The pond is biotope 58/1 Raiermoos: no dog clause, but leaving the marked paths, bathing and disturbing wild animals are forbidden (Landschaftsplan, Art. 3); not a Natura 2000 site. Roads: none within 6 m (analyse.py); 650 m of the 2.2 km are village lanes in Raas (Kirchweg, Moosweg; residential), the rest farm track and path with two short boardwalks. OSM sac_scale: hiking or untagged. Shares 48% of its line with the live 12 km Dörferrunde (under the 70% duplicate limit). Shade 38% (forest polygons). Photo: Commons, geotagged 36 m from the line, showing the pond.',
    startLabel: 'The church of Raas (820 m), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the church of Raas, on the Natz-Schabs plateau above Bressanone. The page names no car park in the village; there is a small one at the Moserhof farm, at the edge of the biotope.',
      sequence: 'From the church of Raas follow the lane eastwards along path no. 4 to the isolated Moserhof farm (small car park). There the nature trail goes south on level tracks to the nearby marsh pond, the Raiermoos biotope. A footpath runs round the south side of the pond, over a small footbridge between thick bushes. Then come back on the west side of the pond to the starting point.',
      switches: 'The lane east from the church of Raas on path no. 4 to the Moserhof; the level tracks south to the pond; the footpath round the south side over the footbridge; back west of the pond to Raas.',
    },
    routeNumbers: 'From the church of Raas east on path no. 4 to the Moserhof, then on the Raiermoos nature trail south to the pond, round its south side over the footbridge, and back on the west side to Raas.',
    shapeNote: 'A loop around the Raiermoos pond, as Valle Isarco draws it, with the lane from the church of Raas walked both ways.',
    elevationText: 'Official: 2.2 km, 10 m up and down, 0:45 h, between 822 m and 837 m (Valle Isarco on Outdooractive).',
    photo: {
      ...BYSA4, ...img('eisacktal-15691919.jpg'),
      file: 'Biotop Raier Moos - Biotopo Palù Raier.jpg',
      creator: 'Maximilian Lanz',
      date: '11 June 2018',
      distance: 36,
      credit: 'The pond of the Raiermoos biotope',
      alt: 'A still, dark pond edged with reeds and tall trees that mirror in the water, with hills in the distance under a grey sky',
    },
    shade: 38,
    heat: 'moderate',
    hazards: [
      'Inside the biotope it is forbidden to leave the marked paths, to bathe and to disturb wild animals: keep your dog on the path, on a lead, and out of the water and the reeds, where threatened birds breed',
      'The first and last 650 m follow village lanes in Raas: keep your dog on a short lead for cars and tractors',
      'The footbridge and the path through the bushes by the pond are narrow: let other walkers pass',
    ],
    terrainType: 'Village lane, level farm tracks and footpath',
    shadeDesc: 'Partly shaded: open fields and meadows on the way, pine wood and bushes around the pond.',
    terrainDesc: 'The Raiermoos is one of the biotopes on the Natz-Schabs plateau, east of Raas. It was once a large lake, formed about 12,000 years ago on clay moraines; today it is a protected home for threatened plants and animals. The nature trail has several information boards, and with a little luck rare birds can be watched from a raised observation point. Level all the way.',
    waterDesc: 'No drinking water is mapped on the walk, and the pond is protected: dogs must stay out of it. Carry water and a bowl for your dog.',
    tips: 'A short, level walk of 2.2 km, about 45 minutes with time for the information boards. It can be walked all year at about 830 m. Come early or late in the day for the birds, and keep to the marked path in the biotope.',
    desc: 'A short, level nature trail from the church of Raas to the marsh pond of the Raiermoos biotope and around it, with information boards and a point for watching birds. 2.2 km, about 45 minutes.',
    dogNotes: 'Inside the biotope walkers must keep to the marked paths and may not disturb wildlife: keep your dog on a lead and out of the pond.',
    sources: [BIOTOPE_RULE, NO_NATZ_RULE],
    links: [],
    line: { km: 2.2, ascent: 10, time: '0:45' },
    walkedTwice: [
      { from: 0, to: 0.5, note: 'The lane from the church of Raas along the Moosweg to the edge of the biotope on the way out, as the board’s own line goes.' },
      { from: 1.68, to: 2.18, note: 'The same lane back to the church of Raas at the end.' },
    ],
    itName: 'Da Raas al biotopo Raiermoos',
    it: {
      gloss: 'un breve percorso didattico in piano dalla chiesa di Raas, sull’altopiano di Naz-Sciaves, fino al lago palustre del biotopo Raiermoos e attorno ad esso, con bacheche informative e un punto sopraelevato per osservare gli uccelli',
      desc: 'Un breve percorso didattico in piano dalla chiesa di Raas fino al lago palustre del biotopo Raiermoos e attorno ad esso, con bacheche informative e un punto per osservare gli uccelli. 2,2 km, circa 45 minuti.',
      tips: 'Una passeggiata breve e in piano di 2,2 km, circa 45 minuti con il tempo per le bacheche informative. Si può fare tutto l’anno, a circa 830 m. Vieni presto o tardi nella giornata per gli uccelli, e nel biotopo resta sul sentiero segnato.',
      terrainType: 'Strada di paese, strade campestri in piano e sentiero',
      shadeDesc: 'In parte all’ombra: campi e prati aperti lungo il percorso, pineta e cespugli attorno al lago.',
      terrainDesc: 'Il Raiermoos è uno dei biotopi sull’altopiano di Naz-Sciaves, a est di Raas. In origine era un grande lago, formatosi circa 12.000 anni fa su morene argillose; oggi è un habitat protetto per flora e fauna minacciate. Il percorso didattico ha diverse bacheche informative e, con un po’ di fortuna, da un punto di osservazione sopraelevato si possono vedere specie rare di uccelli. Tutto in piano.',
      waterDesc: 'Lungo il percorso non è segnata acqua potabile, e il lago è protetto: i cani devono restarne fuori. Porta acqua e una ciotola per il cane.',
      dogNotes: 'All’interno del biotopo bisogna restare sui sentieri segnati e non disturbare la fauna: tieni il cane al guinzaglio e fuori dal lago.',
      startLabel: 'La chiesa di Raas (820 m), la partenza indicata',
      alt: 'Uno stagno scuro e calmo bordato da canne e alti alberi che si specchiano nell’acqua, con colline in lontananza sotto un cielo grigio',
      credit: 'Il lago del biotopo Raiermoos',
      start: 'Parti dalla chiesa di Raas, sull’altopiano di Naz-Sciaves sopra Bressanone. La pagina non indica un parcheggio in paese; ce n’è uno piccolo al maso Moserhof, al margine del biotopo.',
      sequence: 'Dalla chiesa di Raas segui verso est la strada lungo il sentiero n. 4 fino al maso isolato Moserhof (piccolo parcheggio). Qui il percorso didattico procede in piano verso sud fino al vicino lago palustre, il biotopo Raiermoos. Un sentiero pedonale gira attorno al lato sud del lago, su un piccolo ponticello tra fitti cespugli. Poi torna a ovest del lago fino al punto di partenza.',
      switches: 'La strada verso est dalla chiesa di Raas sul sentiero n. 4 fino al Moserhof; le strade in piano verso sud fino al lago; il sentiero sul lato sud con il ponticello; ritorno a ovest del lago fino a Raas.',
      hazards: [
        'All’interno del biotopo è vietato uscire dai sentieri segnati, fare il bagno e disturbare gli animali selvatici: tieni il cane sul sentiero, al guinzaglio, e fuori dall’acqua e dal canneto, dove nidificano uccelli minacciati',
        'I primi e gli ultimi 650 m seguono strade di paese a Raas: tieni il cane al guinzaglio corto per auto e trattori',
        'Il ponticello e il sentiero tra i cespugli presso il lago sono stretti: lascia passare gli altri escursionisti',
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
  batch: 'Valle Isarco Outdooractive batch 1 (Raas to the Raiermoos biotope)',
  at: '2026-12-03T22:30:00.000Z',
  source: { ...EISACKTAL, tag: 'tourist board', header: () => 'Valle Isarco batch 1, board walk on Outdooractive (backoffice scouting lane, queue row 86)' },
  countNote: 'with one Valle Isarco walk: the nature trail from Raas around the Raiermoos biotope.',
  walks,
};

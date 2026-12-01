// Savoie batch (Rando Vanoise, Maurienne), screened 30 November 2026 from the Parc national de la Vanoise's Geotrek
// portal (adminrando.vanoise.com, public pages on rando.vanoise.com). 73 walking records; 21 drawable, 1 built here.
// The others were held for roads, variant wording, T3+ stretches or a missing on-route photo (sent to the
// orchestrator). Every line was checked against the IGN Géoplateforme protected areas (national park core and
// adhesion area, national nature reserves, biotope orders, RNCFS, Natura 2000): this one touches none of them.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OUTSIDE = 'Parc national de la Vanoise: the line is outside the park’s core area, its adhesion area and the national nature reserves the park manages, where dogs are banned, and outside any biotope order, wildlife reserve or Natura 2000 site (IGN Géoplateforme WFS)';
const VALLOIRE = 'Commune de Valloire: no municipal or prefectoral order with a dog rule on the line was found online';
const PATOU = 'Sheep graze these high pastures in summer and flocks can be guarded by large patou dogs: keep your dog on a short lead, walk round the flock calmly and don’t stop to look';
const PATOU_IT = 'D’estate su questi alti pascoli ci sono pecore e i greggi possono essere sorvegliati da grandi cani patou: tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare';
const page = id => `https://rando.vanoise.com/trek/${id}`;

const walks = [
  {
    id: 'savoie-lac-des-cerces-trois-lacs',
    geotrek: 42705,
    name: 'Lac des Cerces and the three lakes from Plan Lachat',
    slug: 'lac-des-cerces-and-the-three-lakes-from-plan-lachat',
    gloss: 'a high loop from Plan Lachat above Valloire past Les Mottets to the Lac des Cerces, over the Col des Cerces to the Lac Rond and the Lac du Grand Ban, and back by the Col des Rochilles',
    pageName: 'Le lac des Cerces et les trois lacs',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Valloire, Plan Lachat · Boucle · 13,9 km · Dénivelé positif : 670 m · Durée : 5 h 30 · Difficulté : Difficile',
    area: 'Plan Lachat – Les Mottets – Lac des Cerces – Col des Cerces – Lac Rond – Lac du Grand Ban – Col des Rochilles (Valloire)',
    km1: 13.9,
    distance: 13.9,
    elevation: 670,
    hours: '5.5',
    comment: 'Commune: Valloire (Maurienne). Record entered by Maurienne Tourisme (structure MT) on the Parc national de la Vanoise’s Geotrek portal. Outside the national park, its reserves, any biotope order and Natura 2000 (IGN WFS). Roads: none; the old military track from Plan Lachat to Les Mottets and the Camp des Rochilles, then mountain paths and the GR57. The track between Plan Lachat and Les Mottets is walked out and back (27% of the line: a lollipop). OSM mountain_hiking (T2) 6.7 km of 13.9 km: caution line. Board difficulty Difficile for the length and the two cols at about 2,500 m. Dog rule: none restrictive found.',
    startLabel: 'The Plan Lachat car park on the Galibier road above Valloire, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Plan Lachat car park on the road from Valloire to the Col du Galibier, the board’s start.',
      sequence: 'From the car park, follow the old military track up the valley to the barns of Les Mottets. There take the path on the right towards the Lac des Cerces. At the lake turn left on the GR57 towards the Col des Cerces. Over the col, the path drops between the Lac Rond and the Lac du Grand Ban: go round them on the right, then carry on towards the Col des Rochilles and down to the old Camp des Rochilles. From the camp, follow the track back down to Les Mottets and on to Plan Lachat.',
      switches: 'Military track from Plan Lachat to the Mottets barns; right on the path to the Lac des Cerces; left on the GR57 to the Col des Cerces; round the Lac Rond and the Lac du Grand Ban on the right; on to the Col des Rochilles and the Camp des Rochilles; track back down to Les Mottets and Plan Lachat.',
    },
    routeNumbers: 'From Plan Lachat, the military track to Les Mottets, the path signed Lac des Cerces, then the GR57 over the Col des Cerces to the Lac Rond and the Lac du Grand Ban; back by the Col des Rochilles, the Camp des Rochilles and the track, as Rando Vanoise describes it.',
    shapeNote: 'A loop from Plan Lachat over the Col des Cerces and the Col des Rochilles past four high lakes, as the board publishes it (13.9 km, 670 m of climb, 5:30 h). The track between Plan Lachat and Les Mottets is walked both ways.',
    elevationText: 'Official 13.9 km loop, 670 m of climb, 5:30 h, Difficile, between 1,962 m and 2,559 m (Maurienne Tourisme on Rando Vanoise, Geotrek record 42705). The stored line follows the board’s own Geotrek line.',
    photo: {
      platform: 'commons',
      file: 'Vallée de la Ponsonnière 4.jpg',
      local: 'savoie-lac-des-cerces-path.jpg',
      src: 'vanoise-1/img/savoie-lac-des-cerces-path.jpg',
      creator: 'Nouill',
      licence: 'CC BY 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/4.0/',
      date: '20 July 2025',
      distance: 13,
      credit: 'The high valley above Plan Lachat from the path, on the walk',
      alt: 'A pale gravel path along a grassy slope above a wide green valley with stony stream beds, under tall grey rock walls and a cloudy sky',
    },
    shade: 0,
    heat: 'moderate',
    hazards: [
      'About 6.7 km is a mountain path (T2), over two cols at about 2,500 m: wear proper shoes and give your dog rests and water',
      PATOU,
      'The walk stays between 1,960 m and 2,560 m in open country: turn back in thunderstorms or mist, and expect snow on the cols until early summer',
    ],
    terrainType: 'An old military track and mountain paths',
    shadeDesc: 'No shade: open pastures, lakes and stony slopes above the trees.',
    terrainDesc: 'A long high loop between the Grand Galibier, the Mont Thabor and the Aiguilles d’Arves: up the old military track from Plan Lachat to the barns of Les Mottets, on a path to the Lac des Cerces, over the Col des Cerces on the GR57 to the Lac Rond and the Lac du Grand Ban, and back by the Col des Rochilles and the old Camp des Rochilles.',
    waterDesc: 'OSM marks a drinking-water point about 50 m off the track near km 11.9, and springs about 60 m off the track near km 1.2; the walk passes streams and four lakes. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog close near the flocks and the marmot burrows,.',
    tips: 'Start at the Plan Lachat car park on the Galibier road above Valloire: 13.9 km with 670 m of climb, 5 h 30 as Rando Vanoise lists. Go from July, when the snow has gone from the cols, and start early to be over the Col des Cerces before afternoon storms.',
    desc: 'A high loop from Plan Lachat above Valloire past Les Mottets to the Lac des Cerces, over the Col des Cerces to the Lac Rond and the Lac du Grand Ban, and back by the Col des Rochilles: 13.9 km, 5 h 30 as Rando Vanoise lists.',
    sources: [OUTSIDE, VALLOIRE],
    links: [{ label: 'Géoportail (IGN): map of protected areas', url: 'https://www.geoportail.gouv.fr/' }],
    line: { guidefile: 'vanoise-1/42705.gpx', km: 13.96, ascent: 670, time: '5:30' },
    itName: 'Lac des Cerces e i tre laghi da Plan Lachat',
    it: {
      gloss: 'un anello d’alta quota da Plan Lachat sopra Valloire oltre Les Mottets fino al Lac des Cerces, oltre il Col des Cerces fino al Lac Rond e al Lac du Grand Ban, e ritorno dal Col des Rochilles',
      desc: 'Un anello d’alta quota da Plan Lachat sopra Valloire oltre Les Mottets fino al Lac des Cerces, oltre il Col des Cerces fino al Lac Rond e al Lac du Grand Ban, e ritorno dal Col des Rochilles: 13,9 km, 5 h 30 come indica Rando Vanoise.',
      tips: 'Parti dal parcheggio di Plan Lachat sulla strada del Galibier sopra Valloire: 13,9 km con 670 m di dislivello, 5 h 30 come indica Rando Vanoise. Vai da luglio, quando la neve ha lasciato i colli, e parti presto per superare il Col des Cerces prima dei temporali del pomeriggio.',
      terrainType: 'Una vecchia pista militare e sentieri di montagna',
      shadeDesc: 'Nessuna ombra: pascoli aperti, laghi e pendii sassosi sopra il limite del bosco.',
      terrainDesc: 'Un lungo anello d’alta quota tra il Grand Galibier, il Monte Thabor e le Aiguilles d’Arves: su per la vecchia pista militare da Plan Lachat fino alle grange di Les Mottets, su un sentiero fino al Lac des Cerces, oltre il Col des Cerces sul GR57 fino al Lac Rond e al Lac du Grand Ban, e ritorno dal Col des Rochilles e dal vecchio Camp des Rochilles.',
      waterDesc: 'OSM segna un punto d’acqua potabile a circa 50 m dalla pista verso il km 11,9, e delle sorgenti a circa 60 m dalla pista verso il km 1,2; il percorso passa accanto a torrenti e quattro laghi. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane vicino accanto ai greggi e alle tane delle marmotte.',
      startLabel: 'Il parcheggio di Plan Lachat sulla strada del Galibier sopra Valloire, la partenza ufficiale',
      alt: 'Un sentiero di ghiaia chiara lungo un pendio erboso sopra un’ampia valle verde con letti di torrente sassosi, sotto alte pareti di roccia grigia e un cielo nuvoloso',
      credit: 'L’alta valle sopra Plan Lachat vista dal sentiero, lungo il percorso',
      start: 'Parti dal parcheggio di Plan Lachat sulla strada che da Valloire sale al Col du Galibier, la partenza indicata dal portale.',
      sequence: 'Dal parcheggio segui la vecchia pista militare su per la valle fino alle grange di Les Mottets. Lì prendi il sentiero a destra verso il Lac des Cerces. Al lago gira a sinistra sul GR57 verso il Col des Cerces. Oltre il colle il sentiero scende tra il Lac Rond e il Lac du Grand Ban: aggirali sulla destra, poi prosegui verso il Col des Rochilles e scendi al vecchio Camp des Rochilles. Dal campo segui la pista in discesa fino a Les Mottets e poi fino a Plan Lachat.',
      switches: 'Pista militare da Plan Lachat alle grange di Les Mottets; a destra sul sentiero per il Lac des Cerces; a sinistra sul GR57 fino al Col des Cerces; intorno al Lac Rond e al Lac du Grand Ban sulla destra; avanti fino al Col des Rochilles e al Camp des Rochilles; pista in discesa fino a Les Mottets e Plan Lachat.',
      hazards: [
        'Circa 6,7 km sono un sentiero di montagna (T2), oltre due colli intorno ai 2.500 m: porta scarpe adatte e concedi al cane pause e acqua',
        PATOU_IT,
        'Il percorso resta tra 1.960 m e 2.560 m in terreno aperto: torna indietro in caso di temporale o nebbia, e aspettati neve sui colli fino all’inizio dell’estate',
      ],
    },
  },
];

for (const walk of walks) walk.page = page(walk.geotrek);

module.exports = {
  batch: 'Savoie batch (Rando Vanoise, Maurienne Tourisme)',
  at: '2026-11-30T16:00:00.000Z',
  source: {
    portal: 'Maurienne Tourisme on Rando Vanoise (the Parc national de la Vanoise’s Geotrek portal)',
    publisher: 'Maurienne Tourisme',
    operator: 'Maurienne Tourisme',
    authority: 'Maurienne Tourisme',
    tag: 'tourist office',
    header: () => 'new-trail Savoie batch, Rando Vanoise (Maurienne Tourisme), French Alps',
    pageLabel: w => `Maurienne Tourisme, “${w.pageName}” (Rando Vanoise, Geotrek record ${w.geotrek})`,
    guideLabel: w => `Maurienne Tourisme, ${w.pageName} (route description, Rando Vanoise)`,
    linkLabel: w => `Rando Vanoise: ${w.pageName}`,
  },
  countNote: 'with one more Savoie walk from Rando Vanoise: the Lac des Cerces and three lakes loop from Plan Lachat above Valloire.',
  walks,
};

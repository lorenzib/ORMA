// Val di Cembra batch 2: Il paese fantasma di Ischiazza (Rete di Riserve Val di Cembra Avisio, Outdooractive 59962162),
// held in batch 1 (#1816) for an owner call and built on the owner's call of 3 December 2026 ("Build without the
// spur"). At about km 2.1 the board's line runs out along the riverside track to its end, where OSM way 1351203021
// (highway=via_ferrata) begins, and comes straight back. The guide here (cembra-2/59962162.gpx) is the board's
// line without that dead end: 98 of its 102 points, cut at the fork. km, climb and time are measured by ORMA on the
// trimmed line, and the walk tells walkers not to take the spur. The page has no Stato line or closure notice.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const CEMBRA = {
  name: 'Rete di Riserve Val di Cembra Avisio',
  publisher: 'Rete di Riserve Val di Cembra Avisio (on Outdooractive)',
  operator: 'Rete di Riserve Val di Cembra Avisio',
  authority: 'Rete di Riserve Val di Cembra Avisio',
  portal: 'Rete di Riserve Val di Cembra Avisio on Outdooractive',
};

const VALFLORIANA_REG = 'https://www.comune.valfloriana.tn.it/content/download/802/13676/1/33%2C17%2Ballegato%2Bregolamento%2Bcomunale%2Bdeiezioni%2Bdei%2Bcani.pdf';
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `cembra-2/img/${file}` });

const walks = [
  {
    id: 'valfloriana-ischiazza',
    oa: 59962162,
    source: CEMBRA,
    name: 'Ischiazza ghost village from Pradel',
    slug: 'paese-fantasma-ischiazza-da-pradel',
    gloss: 'a walk from Pradel in Valfloriana down an old paved mule track to the ruins of Ischiazza, a village on the Avisio abandoned after the 1966 flood, along the river for about 1 km and back up the same way',
    pageName: 'Il paese fantasma di Ischiazza',
    loop: true,
    quote: 'Distanza 4,4 km · Durata 2:00 h · Salita 150 m · Discesa 150 m · Difficoltà Facile · “Per tornare al punto di partenza si segue lo stesso percorso dell’andata”',
    area: 'Pradel – Ischiazza – Avisio (Valfloriana)',
    km1: 4.4,
    distance: 4.2,
    elevation: 189,
    hours: '1.58',
    comment: 'A lollipop, as the board draws it: down the mule track to Ischiazza, a short round on the riverside tracks and back the same way (0–1.68 km and 2.53–4.21 km walked twice, declared). Owner call, 3 Dec 2026: the board’s line also runs out about 90 m to the end of the riverside track, where OSM way 1351203021 (highway=via_ferrata) begins, and straight back; that dead end is cut from the guide, so the figures are measured by ORMA on the trimmed line (4.2 km, 189 m up and 190 m down, 715–855 m, 1:35 DIN 33466, EU-DEM 25 m) and a caution line tells walkers not to take it. Commune: Valfloriana for the whole line (Regolamento per la detenzione, possesso, conduzione e circolazione dei cani, DCC 33 of 29 Nov 2017, Art. 9 a: a lead no longer than 1.5 m in urban areas and places open to the public): lead line. Protected: the Avisio river park (parco fluviale, 53 of 63 samples) and the Rete di Riserve Alta Val di Cembra-Avisio (3 of 63); neither sets a dog rule. Roads: none (90 m of service road at Pradel, the rest forest track). Grade Facile. Between 698 m and 867 m in the valley bottom; the high point is above the 800 m winter cut-off, so it is not counted as a winter walk.',
    startLabel: 'Pradel (Valfloriana), the published start, with parking along the SP71',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Pradel, a hamlet of Valfloriana above the Avisio. Park along the SP71 near Pradel.',
      sequence: 'From Pradel take the fine paved mule track that drops gently towards Ischiazza; through the trees you glimpse the Avisio in the valley bottom. Shortly before the ghost village, on the left beside the track, stands the ruin of an unusual building: an oven once used to dry maize. Of Ischiazza only ruins remain: the little church, some large tumbledown farm buildings and the old stone fountain rising out of the ground. Go through the village downstream and follow the easy path along the Avisio for about 1 km. At its far end keep to the track that turns back towards Ischiazza, not the dead-end track ahead to a via ferrata. Return to Pradel the same way you came.',
      switches: 'The paved mule track from Pradel down to Ischiazza; past the maize-drying oven and through the ruined village; downstream on the path along the Avisio for about 1 km; at its far end, the track that turns back towards Ischiazza (not the dead-end track to the via ferrata); back up the same mule track to Pradel.',
    },
    routeNumbers: 'From Pradel, the paved mule track down to Ischiazza and the path along the Avisio for about 1 km, and back the same way.',
    shapeNote: 'A lollipop, as the Rete di Riserve Val di Cembra Avisio draws it: down the mule track to Ischiazza, a short round along the Avisio and back the same way, without the dead-end track to the via ferrata at about km 2.1 (4.2 km in all, about 1 h 35 measured by ORMA).',
    elevationText: 'Official: 4.4 km, 150 m up and down, 2:00 h, Facile, between 698 m and 867 m (Rete di Riserve Val di Cembra Avisio on Outdooractive), with the dead-end track to the via ferrata at about km 2.1. Without it: 4.2 km, 189 m up and 190 m down, between 715 m and 855 m on the line; about 1 h 35 measured by ORMA (EU-DEM 25 m, DIN 33466).',
    walkedTwice: [
      { from: 0, to: 1.68, note: 'Pradel down the paved mule track to Ischiazza on the way out, as the page’s directions go.' },
      { from: 2.53, to: 4.21, note: 'The same mule track back up to Pradel (“Per tornare al punto di partenza si segue lo stesso percorso dell’andata”).' },
    ],
    photo: {
      ...BYSA4, ...img('trentino-59962162.jpg'),
      file: 'Ischiazza dall\'alto - Chiesa 02.jpg',
      creator: 'Syrio',
      date: '14 January 2020',
      distance: 3,
      credit: 'The ruined church of Ischiazza beside the track, from a drone, on the walk',
      alt: 'Seen from above, the roofless stone walls of a small ruined church, overgrown with grass and shrubs, beside a gravel track in a wood',
    },
    shade: 60,
    heat: 'moderate',
    hazards: [
      'About 2.1 km from Pradel, at the far end of the riverside path, keep to the track that turns back towards Ischiazza: the track straight ahead ends after about 90 m at a via ferrata, which is not part of this walk',
      'The walls of the ruined village are unstable: keep your dog out of the ruins',
      'The path runs beside the Avisio for about 1 km: keep your dog out of the river',
    ],
    terrainType: 'An old paved mule track and forest tracks',
    shadeDesc: 'Mostly in the wood on the mule track and along the river; open in the clearing of the old village.',
    terrainDesc: 'Ischiazza stood on the Avisio at the edge of a wide cultivated flood plain, about 700 m below the Stramentizzo dam, and had 44 people in 1966. That November the great flood brought landslides and rivers of mud into the village; the people escaped to the hamlets above, and on 20 November they carried the Christ and the church furnishings up the mule track to Casatta, which sealed the end of Ischiazza. The walk goes down that paved mule track, past a ruined maize-drying oven, through the ruins of the church, farm buildings and fountain, and along the river.',
    waterDesc: 'The page names no working fountain; the old stone fountain of Ischiazza is a ruin. Carry water and a bowl for your dog.',
    tips: 'Start at Pradel: 4.2 km with about 190 m of climb, about 1 h 35, all of it on the way back up. Mostly in the wood, it is a cool walk on a summer day.',
    desc: 'A walk from Pradel in Valfloriana down an old paved mule track to the ruins of Ischiazza, a village on the Avisio abandoned after the 1966 flood, along the river and back the same way. 4.2 km, about 1 h 35.',
    dogNotes: 'Keep your dog on a lead no longer than 1.5 m: Valfloriana’s dog regulation requires one in urban areas and in places open to the public.',
    sources: [
      'Comune di Valfloriana, Regolamento per la detenzione, possesso, conduzione e circolazione dei cani sul territorio comunale (DCC 33 of 29 November 2017), Art. 9 “Obblighi” a: always use a lead no longer than 1.50 m when walking the dog in urban areas and places open to the public, except in dog areas',
    ],
    links: [{ label: 'Comune di Valfloriana, Regolamento per la detenzione, possesso, conduzione e circolazione dei cani (PDF), Art. 9', url: VALFLORIANA_REG }],
    line: { guidefile: 'cembra-2/59962162.gpx', km: 4.2, ascent: 189, time: '1:35' },
    itName: 'Il paese fantasma di Ischiazza da Pradel',
    it: {
      gloss: 'una passeggiata da Pradel, in Valfloriana, giù per un’antica mulattiera selciata fino ai ruderi di Ischiazza, un paese sull’Avisio abbandonato dopo l’alluvione del 1966, lungo il fiume per circa 1 km e ritorno per la stessa via',
      desc: 'Una passeggiata da Pradel, in Valfloriana, giù per un’antica mulattiera selciata fino ai ruderi di Ischiazza, un paese sull’Avisio abbandonato dopo l’alluvione del 1966, lungo il fiume e ritorno per la stessa via. 4,2 km, circa 1 h 35.',
      tips: 'Parti da Pradel: 4,2 km con circa 190 m di dislivello, circa 1 h 35, tutto in salita al ritorno. Quasi tutto nel bosco, è un giro fresco nelle giornate estive.',
      terrainType: 'Un’antica mulattiera selciata e strade forestali',
      shadeDesc: 'Quasi tutto nel bosco, sulla mulattiera e lungo il fiume; scoperto nella radura del vecchio paese.',
      terrainDesc: 'Ischiazza sorgeva lungo l’Avisio ai margini di un’ampia golena coltivata, circa 700 m a valle della diga di Stramentizzo, e nel 1966 contava 44 abitanti. A novembre la grande alluvione portò frane e fiumi di fango nel paese; gli abitanti si misero in salvo nelle frazioni più alte e il 20 novembre portarono il Cristo e gli arredi sacri della chiesa lungo la mulattiera fino a Casatta, suggellando la fine di Ischiazza. Il percorso scende per quella mulattiera selciata, passa il rudere di un forno per essiccare il mais, attraversa i ruderi della chiesetta, degli edifici rurali e della fontana, e segue il fiume.',
      waterDesc: 'La pagina non indica fontane funzionanti; la vecchia fontana in pietra di Ischiazza è un rudere. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio, lungo non più di 1,5 m: il regolamento sui cani di Valfloriana lo richiede nelle aree urbane e nei luoghi aperti al pubblico.',
      startLabel: 'Pradel (Valfloriana), la partenza ufficiale, con parcheggio lungo la SP71',
      alt: 'Vista dall’alto, i muri in pietra senza tetto di una piccola chiesa in rovina, invasi da erba e arbusti, accanto a una strada sterrata in un bosco',
      credit: 'La chiesetta in rovina di Ischiazza accanto alla strada, vista dal drone, sul percorso',
      start: 'Parti da Pradel, frazione di Valfloriana sopra l’Avisio. Parcheggia lungo la SP71 nei pressi di Pradel.',
      sequence: 'Da Pradel prendi la bella mulattiera selciata che scende dolcemente verso Ischiazza: in lontananza si intravede tra gli alberi il torrente Avisio che scorre nel fondovalle. Poco prima di arrivare alla frazione fantasma, sulla sinistra a lato della strada, si scorge il rudere di un’insolita costruzione: era un forno che serviva a essiccare il mais. Di Ischiazza oggi restano solo i ruderi: si riconoscono la chiesetta, alcuni grandi edifici rurali diroccati e la vecchia fontana in pietra che sbuca dal terreno. Attraversa il paese verso valle e percorri per circa 1 km il facile sentiero che costeggia l’Avisio. In fondo tieni la strada che torna verso Ischiazza, non quella senza uscita che prosegue verso una via ferrata. Torna a Pradel per lo stesso percorso dell’andata.',
      switches: 'La mulattiera selciata da Pradel fino a Ischiazza; oltre il forno per il mais e attraverso il paese in rovina; verso valle sul sentiero lungo l’Avisio per circa 1 km; in fondo, la strada che torna verso Ischiazza (non quella senza uscita verso la via ferrata); di nuovo su per la stessa mulattiera fino a Pradel.',
      hazards: [
        'A circa 2,1 km da Pradel, in fondo al sentiero lungo il fiume, tieni la strada che torna verso Ischiazza: quella che prosegue dritta finisce dopo circa 90 m all’attacco di una via ferrata, che non fa parte di questo percorso',
        'I muri del paese in rovina sono instabili: tieni il cane fuori dai ruderi',
        'Il sentiero costeggia l’Avisio per circa 1 km: tieni il cane fuori dal fiume',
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
  batch: 'Val di Cembra batch 2 (the Ischiazza ghost village)',
  at: '2026-12-03T18:00:00.000Z',
  source: { ...CEMBRA, tag: 'reserve network', header: () => 'Val di Cembra batch 2, reserve-network walks on Outdooractive' },
  countNote: 'with the Ischiazza ghost village from Pradel, drawn without the dead-end track to the via ferrata.',
  walks,
};

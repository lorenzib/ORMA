// Alpago batch 1 (owner 2 Dec 2026: “let’s just make it a daily walk by using a section of the trail”): one day
// section of the Sentiero Alpago Natura, the 74 km signed ring round the Alpago (1100 m, asphalt and unpaved) that
// the Fondazione DMO Dolomiti Bellunesi publishes with its rules. The whole ring sat in the catalogue as an OSM
// draft (osm-11891581, 71.1 km, over the 50 km limit, never published) and was retired from the board for its size.
// The section is Archeton (Pian del Cansiglio, Tambre) to the Ceresera clearing (Polcenigo), km 19.2–25.4 of OSM
// relation 11891581, all on the Candaglia forest road through the eastern Cansiglio forest, walked there and back.
// Owner 3 Dec 2026: the OSM relation of a signed route is enough as the line when no GPX is published. The first
// try from Pian del Cansiglio held on 1.1 km of tarmac road open to traffic, so the walk starts at Archeton.
// Between about 1010 m and 1260 m: a summer walk (snow on the road in winter).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const DMO = {
  portal: 'the Fondazione DMO Dolomiti Bellunesi, the Belluno Dolomites tourism board, on its own website',
  publisher: 'Fondazione DMO Dolomiti Bellunesi',
  operator: 'Fondazione DMO Dolomiti Bellunesi',
  authority: 'Fondazione DMO Dolomiti Bellunesi',
  tag: 'local tourism board',
  name: 'Dolomiti Bellunesi',
  pageLabel: w => `Dolomiti Bellunesi, “${w.pageName}” (visitdolomitibellunesi.com, route and rules)`,
  guideLabel: w => `Dolomiti Bellunesi, ${w.pageName} (route description and rules; line: OSM relation 11891581 of the signed route)`,
  linkLabel: w => `Dolomiti Bellunesi: ${w.pageName}`,
};

const walks = [
  {
    id: 'alpago-natura-candaglia',
    page: 'https://www.visitdolomitibellunesi.com/it/pois/sentiero-alpago-natura',
    name: 'Archeton to Ceresera in the Cansiglio forest',
    slug: 'archeton-to-ceresera-cansiglio-forest',
    gloss: 'a day section of the Sentiero Alpago Natura: from the Archeton picnic site on the edge of the Pian del Cansiglio along the Candaglia forest road, closed to traffic, through the beech and fir woods of the eastern Cansiglio forest to the clearing of Ceresera under Monte Zambul, and back the same way',
    pageName: 'Sentiero Alpago Natura',
    loop: false,
    quote: '“Partendo dal Lago di Santa Croce si giunge in quota verso la foresta del Cansiglio; attraversando il bosco […]” · Lunghezza: 74 km · Dislivello: 1100 m · Punto più alto: 1340 m · Caratteristiche del terreno: asfalto, sterrato · “I cani devono essere tenuti al guinzaglio e le loro deiezioni raccolte” · “Non uscire dal sentiero”',
    area: 'Archeton – Val Palazzo – Fontana Pian de L’Erba – Candaglia – Ceresera (Foresta del Cansiglio; Tambre and Polcenigo)',
    km1: 6.2,
    distance: 12.4,
    elevation: 337,
    hours: '4',
    comment: 'Communes: Tambre (BL, Veneto) for the first 400 m, then Polcenigo (PN, Friuli Venezia Giulia). The trail’s own rules (DMO Dolomiti Bellunesi page) ask for dogs on a lead and their waste collected on the whole ring: lead rule. 96% of the line is in the ZSC/ZPS IT3310006 Foresta del Cansiglio (FVG); the road crosses the edges of the regional forest reserves Pian de le Stele and Col Piova (old-growth woods, entry on the official trails only): the line stays on the forest road, the signed route. The official ring is 74 km and 1100 m, a cycling and walking ring; owner 2 Dec 2026 asked for a day section: Archeton → Ceresera, km 19.2–25.4 of the signed ring (OSM relation 11891581, yellow-blue-yellow waymarks), walked there and back on the same road. Line: the OSM relation of the signed route, as no GPX is published (owner rule 3 Dec 2026). Roads: none open to traffic; 4.3 km of tarmac forest road and 390 m of gravel road, both closed to motor vehicles, the rest gravel forest track. OSM sac_scale: none on the line. Figures measured by ORMA (EU-DEM 25 m: 12.38 km, 337 m up and down, DIN 33466 about 4 h). Between about 1010 m and 1260 m: summer walk. Photo: moss on a fallen tree in the Cansiglio forest, Commons, 356 m from the line (none on the line; owner 28 Nov nearby-photo rule).',
    routeText: 'A day section of the official Sentiero Alpago Natura (74 km ring, Fondazione DMO Dolomiti Bellunesi): from Archeton to the Ceresera clearing on the Candaglia forest road, about 6.2 km one way, walked there and back on the same road; the stored line follows the OSM relation of the signed route on OSM ways.',
    startLabel: 'the Archeton picnic site on the edge of the Pian del Cansiglio',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Archeton picnic site on the eastern edge of the Pian del Cansiglio (Tambre), on the Sentiero Alpago Natura, with yellow and blue waymarks. Take the forest road east into the woods; it is closed to traffic.',
      sequence: 'After about 400 m you pass the Val Palazzo signpost and the map board of the eastern Cansiglio forest, where the road enters Friuli Venezia Giulia, and soon after the Area Wilderness boards. Stay on the Candaglia forest road through the beech and fir woods: at about 1.8 km the Fontana Pian de L’Erba spring is a few steps off the road, and the road carries on round the slopes of Monte Candaglia and up to the clearing of Ceresera under Monte Zambul, about 6.2 km from the start. Come back the same way.',
      switches: 'East from Archeton on the forest road; past the Val Palazzo signpost into the eastern Cansiglio forest; on along the Candaglia road past the Fontana Pian de L’Erba spring; to the Ceresera clearing; back the same way.',
    },
    routeNumbers: 'From Archeton along the Candaglia forest road past the Fontana Pian de L’Erba to the Ceresera clearing, on the signed Sentiero Alpago Natura, and back the same way.',
    shapeNote: 'A day section of the Sentiero Alpago Natura, a 74 km ring that the Fondazione DMO Dolomiti Bellunesi publishes as a whole: from Archeton to Ceresera (about 6.2 km), walked there and back on the same road. The board gives figures only for the whole ring: 12.4 km, 337 m up and down and about 4 h are measured by ORMA (EU-DEM 25 m, DIN 33466).',
    elevationText: 'Official ring: 74 km, 1100 m of climb, highest point 1340 m (Dolomiti Bellunesi). This section, there and back on the same road: 12.4 km, 337 m up and 337 m down, about 4 h, measured by ORMA (EU-DEM 25 m, DIN 33466), between about 1010 m and 1260 m.',
    photo: {
      platform: 'commons',
      file: 'Muschio nella Foresta del Cansiglio.jpg',
      local: 'alpago-natura-candaglia.jpg',
      src: 'alpago-cansiglio-1/img/cansiglio-moss.jpg',
      creator: 'Mauzzan',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '24 August 2023',
      distance: 356,
      credit: 'Moss on a fallen tree in the Cansiglio forest, near the walk',
      alt: 'A fallen tree trunk and its roots thickly covered in bright green moss on the forest floor, with wood sorrel and ferns around it',
    },
    shade: 85,
    heat: 'low',
    hazards: [
      'The forest road is closed to traffic, but forestry and service vehicles can pass: keep your dog on its lead, as the trail’s rules ask',
      'The road crosses the edges of the Pian de le Stele and Col Piova forest reserves, where visitors may only use the official trails: stay on the road',
      'Wolves live in the Cansiglio forest: keep your dog close and on its lead',
    ],
    terrainType: 'Forest roads closed to traffic, part tarmac and part gravel',
    shadeDesc: 'Almost all in the shade of the beech and fir woods of the Cansiglio; open only in the clearings.',
    terrainDesc: 'A long, gently rolling walk on a wide forest road closed to traffic through the eastern Cansiglio forest, one of the great beech and fir forests of the Alps, from the edge of the Pian del Cansiglio to the clearing of Ceresera, with a spring a third of the way. The road is part of the Sentiero Alpago Natura, a 74 km ring round the Alpago; this is one day’s section of it.',
    waterDesc: 'The Fontana Pian de L’Erba spring, a few steps off the road at about 1.8 km from the start (and 1.8 km before the end on the way back). Carry water for the rest.',
    dogNotes: 'Keep your dog on a lead the whole way and pick up after it, as the trail’s rules ask, and stay on the road through the forest reserves.',
    tips: 'Start at the Archeton picnic site on the Pian del Cansiglio and follow the forest road east to the Ceresera clearing, then come back the same way: about 12.4 km and 4 h. A cool summer walk; in winter the road lies under snow.',
    desc: 'A day section of the Sentiero Alpago Natura: from the Archeton picnic site on the Pian del Cansiglio along a forest road closed to traffic through the beech and fir woods of the eastern Cansiglio forest, past a spring, to the clearing of Ceresera, and back the same way. About 12.4 km and 337 m of climb, 4 h.',
    sources: [
      'Dogs on a lead and their waste collected on the whole Sentiero Alpago Natura, as the trail’s rules say on the Fondazione DMO Dolomiti Bellunesi page (accessed 2 Dec 2026)',
      'Regione Friuli Venezia Giulia: most of the line is in the Natura 2000 site IT3310006 Foresta del Cansiglio (ZSC/ZPS); it crosses the edges of the regional forest reserves Pian de le Stele and Col Piova, where visitors may use only the official trails (checked 2 Dec 2026)',
      'Polcenigo: the mayor asked dog owners to keep dogs on a lead in the woods because of wolves (Il Gazzettino)',
    ],
    links: [
      { label: 'Regione FVG, Natura 2000 site IT3310006 Foresta del Cansiglio (site form)', url: 'https://www.regione.fvg.it/rafvg/export/sites/default/RAFVG/ambiente-territorio/tutela-ambiente-gestione-risorse-naturali/FOGLIA203/FOGLIA1/allegati/20032017_ZSC/Site_IT3310006.pdf' },
      { label: 'Old-growth woods of Pian de le Stele and the Cansiglio: visitors on the official trails only (17 Sep 2026)', url: 'https://30science.com/2026/09/news/in-friuli-venezia-giulia-i-primi-boschi-vetusti-ditalia-iscritti-nella-rete-nazionale/' },
      { label: 'Il Gazzettino: a wolf in the woods of Polcenigo, dogs on a lead', url: 'https://www.ilgazzettino.it/nordest/pordenone/lupo_polcenigo_boschi_sindaco_antonio_del_fiol_non_cani_liberi-7804947.html' },
      { label: 'OpenStreetMap: Sentiero Alpago Natura (relation 11891581)', url: 'https://www.openstreetmap.org/relation/11891581' },
    ],
    line: { guidefile: 'alpago-cansiglio-1/archeton-ceresera.gpx', km: 12.4, ascent: 337, time: '4:00', thereAndBack: true },
    source: DMO,
    itName: 'Da Archeton a Ceresera nella Foresta del Cansiglio',
    it: {
      gloss: 'un tratto giornaliero del Sentiero Alpago Natura: dall’area picnic di Archeton, ai margini del Pian del Cansiglio, lungo la strada forestale della Candaglia, chiusa al traffico, tra i faggi e gli abeti della foresta del Cansiglio orientale fino alla radura di Ceresera sotto il Monte Zambul, e ritorno per la stessa via',
      desc: 'Un tratto giornaliero del Sentiero Alpago Natura: dall’area picnic di Archeton, sul Pian del Cansiglio, lungo una strada forestale chiusa al traffico tra i faggi e gli abeti della foresta del Cansiglio orientale, oltre una fontana, fino alla radura di Ceresera, e ritorno per la stessa via. Circa 12,4 km e 337 m di dislivello, 4 h.',
      tips: 'Parti dall’area picnic di Archeton sul Pian del Cansiglio e segui la strada forestale verso est fino alla radura di Ceresera, poi torna per la stessa via: circa 12,4 km e 4 h. Una passeggiata fresca d’estate; d’inverno la strada è coperta di neve.',
      terrainType: 'Strade forestali chiuse al traffico, in parte asfaltate e in parte sterrate',
      shadeDesc: 'Quasi tutto all’ombra dei faggi e degli abeti del Cansiglio; aperto solo nelle radure.',
      terrainDesc: 'Un lungo percorso dolcemente ondulato su un’ampia strada forestale chiusa al traffico nella foresta del Cansiglio orientale, una delle grandi foreste di faggi e abeti delle Alpi, dal margine del Pian del Cansiglio alla radura di Ceresera, con una fontana a un terzo del percorso. La strada fa parte del Sentiero Alpago Natura, un anello di 74 km attorno all’Alpago; questo ne è un tratto di una giornata.',
      waterDesc: 'La Fontana Pian de L’Erba, a pochi passi dalla strada a circa 1,8 km dalla partenza (e 1,8 km prima dell’arrivo al ritorno). Porta acqua per il resto.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso e raccogli le deiezioni, come chiedono le regole del sentiero, e resta sulla strada nelle riserve forestali.',
      startLabel: 'l’area picnic di Archeton, ai margini del Pian del Cansiglio',
      alt: 'Un tronco caduto e le sue radici coperti da un fitto muschio verde brillante sul suolo del bosco, con acetosella e felci intorno',
      credit: 'Muschio su un albero caduto nella foresta del Cansiglio, vicino al percorso',
      start: 'Parti dall’area picnic di Archeton, sul margine orientale del Pian del Cansiglio (Tambre), sul Sentiero Alpago Natura, con segnavia giallo e blu. Prendi la strada forestale verso est nel bosco; è chiusa al traffico.',
      sequence: 'Dopo circa 400 m passi il cartello di Val Palazzo e il pannello con la mappa della foresta del Cansiglio orientale, dove la strada entra in Friuli Venezia Giulia, e poco dopo i pannelli dell’Area Wilderness. Resta sulla strada forestale della Candaglia tra i faggi e gli abeti: a circa 1,8 km la Fontana Pian de L’Erba è a pochi passi dalla strada, e la strada prosegue attorno ai fianchi del Monte Candaglia e sale fino alla radura di Ceresera sotto il Monte Zambul, circa 6,2 km dalla partenza. Torna per la stessa via.',
      switches: 'Verso est da Archeton sulla strada forestale; oltre il cartello di Val Palazzo nella foresta del Cansiglio orientale; avanti sulla strada della Candaglia oltre la Fontana Pian de L’Erba; fino alla radura di Ceresera; ritorno per la stessa via.',
      hazards: [
        'La strada forestale è chiusa al traffico, ma possono passare mezzi forestali e di servizio: tieni il cane al guinzaglio, come chiedono le regole del sentiero',
        'La strada attraversa i margini delle riserve forestali di Pian de le Stele e Col Piova, dove si può percorrere solo la rete dei sentieri ufficiali: resta sulla strada',
        'Nella foresta del Cansiglio vivono i lupi: tieni il cane vicino e al guinzaglio',
      ],
    },
  },
];

module.exports = {
  batch: 'Alpago batch 1 (a day section of the Sentiero Alpago Natura)',
  at: '2026-12-02T23:00:00.000Z',
  source: DMO,
  countNote: 'with a day section of the Sentiero Alpago Natura through the Cansiglio forest (Dolomiti Bellunesi).',
  walks,
};

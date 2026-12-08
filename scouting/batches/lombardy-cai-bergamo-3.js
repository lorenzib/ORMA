// Lombardy, CAI Bergamo path register batch 3 (Orobie Bergamasche): one more walk from the Geoportale of the
// CAI Sezione di Bergamo (caibergamo.it/geoportale, data under the Italian Open Data Licence 2.0), screened on
// 7 December 2026. 71 of the 176 shortlisted paths are drawn so far; batches 1 and 2 are lorenzib/ORMA#1939
// and #1944. The line is the register's own GPX drawn on OSM ways and walked there and back.
// Held in this round: 104A Gualtieri–Valle Falghera (Valtorta) and 105B Olmo al Brembo–Redivo (photo only),
// 223 Colle di Zambla–Cima di Grem (EU-DEM measures 852 m of climb, over the 810 m limit, and 80 m of T3),
// 132 Redivo–Mezzoldo (the register gives no description), and ten hut-to-hut connectors with no road access
// (107A, 203, 204A, 222, 224, 226, 229, 230, 236, 246).
// The hand-over notes are in the shared screen-cai-bergamo folder.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PAGE = n => `https://caibergamo.it/geoportale/sentieri/${n}`;
const GPX = n => `https://caibergamo.it/sites/default/files/cai/GPX/Sentiero${n}.gpx`;
const PARK = 'The Parco delle Orobie Bergamasche publishes no visitor rule on dogs, and the plan of its ZPS IT2060401 and the regional ZPS measures (DGR 8/9275 of 8 April 2009) only regulate the training of hunting dogs (read 7 Dec 2026)';
const PARK_LINK = { label: 'Parco delle Orobie Bergamasche: institutional documents (no visitor rule on dogs)', url: 'https://www.parcorobie.it/documenti-istituzionali/' };
const N2000_LINK = { label: 'Regione Lombardia, DGR X/1029 of 5 December 2013, annexes: conservation measures for the SIC and ZSC sites', url: 'https://www.regione.lombardia.it/content/dam/rl/canali-tematici-servizi/06-ambiente-e-territorio/05-biodiversita/misure-di-conservazione-zsc-e-sic/allegati/allegati-dgr-1029-2013-misure-di-conservazione-dei-sic.pdf' };
const AREAS_LINK = { label: 'Regione Lombardia geoportal: protected areas and Rete Natura 2000 map services', url: 'https://www.cartografia.servizirl.it/arcgis2/rest/services/ambiente' };

const walks = [
  {
    id: 'orobie-baita-camplano-colle-zambla',
    code: '238',
    page: PAGE('238'),
    name: 'Baita Camplano from the Colle di Zambla',
    slug: 'baita-camplano-colle-di-zambla',
    gloss: 'CAI path 238 from the Colle di Zambla, past the Santella and the Cascine Sinelli, up to the pastures and the Baita di Monte di Zambla and through the woods along the side of the Cima di Grem above the Parina stream to the wide pastures of the Baita Camplano at 1,830 m, and back the same way',
    pageName: 'Sentiero 238: Colle di Zambla – La Santella – Cascine Sinelli – Baita Camplano – (Rif. Capanna 2000)',
    loop: false,
    quote: 'Sentiero 238: Colle di Zambla – La Santella – Cascine Sinelli – Baita Camplano – (Rif. Capanna 2000) · Zona Val Serina · Difficoltà E: Escursionistico · Esposizione Sud-ovest · Periodo consigliato aprile-ottobre · Tempi Andata 2:10 Ritorno 1:30 · Dislivelli Salita ca. 600 m Discesa ca. 0 m · Quota minima circa 1238 m · Lunghezza circa 6500 metri',
    area: 'Colle di Zambla – La Santella – Cascine Sinelli – Baita di Monte di Zambla – Baita Camplano (Oltre il Colle, Val Serina)',
    km1: 6.5,
    distance: 13.0,
    elevation: 600,
    hours: '3.67',
    comment: 'Commune: Oltre il Colle, with the last stretch on the border with Premolo. Oltre il Colle’s dog regulation (C.C. 8 of 31 March 2006) asks for dogs on a lead (at most 3 m) or with a muzzle on public ground, which includes rural ways of public passage (art. 2 and 4): lead line. Most of the line is in the Parco delle Orobie Bergamasche; the upper part is in its ZPS IT2060401 and the ZSC IT2060009 Val Nossana – Cima di Grem (Regione Lombardia map services, 11 points); neither the park nor the site measures (DGR X/1029/2013) have a rule on walkers’ dogs. Roads: a 20 m touch of the SP27 at the pass and about 1 km of quiet lane to the Santella and the Cascine Sinelli (partly unpaved); the rest is track and path, with 10.7 km graded T2 (OSM sac_scale mountain_hiking): caution line, no T3. The register grades the path E and recommends April to October. The register page also describes how to go on from the Baita Camplano to the Rifugio Capanna 2000 on path 237; that is an onward option, not part of path 238, whose GPX ends at the Baita Camplano. EU-DEM check: 584 m up. The drawn line measures 12.6 km. It shares its first 1.3 km with path 223 and meets ORMA’s Cima di Grem walk (path 237) only at the Baita Camplano. Photo: the woodland path with the wooden Alpe Zambla sign, Commons, 5 m from the line, September 2024.',
    startLabel: 'The small car park at the Colle di Zambla (1,264 m), on the road between Oltre il Colle and Oneta, where path 238 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Colle di Zambla (1,264 m), where the register suggests the small car park beside the road.',
      sequence: 'Follow the lane north (signs). At the first fork keep right and you soon reach a wayside shrine to the Madonna di Caravaggio, the Santella (1,251 m, 5 minutes). Go on to the right, where a pylon carries the 223/238 waymark, level at first and then downhill to the fork at the Cascine Sinelli (1,238 m), which you see a little above on the left. Carry on straight downhill for about 20 metres to the end of the gravel, where two paths leave: take the left one (the right one goes to the Rifugio Alpe Grem). Go straight on at the next fork; at the third, path 238 leaves path 223 and goes left. At the following fork turn sharp left and come out on the wide pastures of the Monte di Zambla; keep the same direction to the gravel access track and climb in 15 easy minutes to the Baita di Monte di Zambla. The path goes on above the hut to the north (red-and-white arrow on the wall) and soon enters the wood. Almost level, with gentle ups and downs, it crosses the side of the Cima di Grem and then, as the wood thins, of the Cimetto, with the Parina stream below on the left. Over grassy steps it soon joins path 237; follow the signs up gently for about 10 minutes to the wide pastures of the Baita Camplano (1,830 m). Come back the same way.',
      switches: 'North on the lane from the Colle di Zambla; right at the first fork to the Santella; right, down to the Cascine Sinelli and the end of the gravel; left path, straight on, then left where 238 leaves 223; sharp left to the pastures and up the track to the Baita di Monte di Zambla; north through the wood along the side of the Cima di Grem; onto path 237 and up to the Baita Camplano; back the same way.',
    },
    routeNumbers: 'Follow the red-and-white CAI signs for path 238 and the Baita Camplano from the Colle di Zambla, as the CAI Bergamo register numbers it; come back the same way.',
    shapeNote: 'The register publishes this path one way, from the Colle di Zambla to the Baita Camplano (about 6.5 km, about 600 m up, 2 h 10 out and 1 h 30 back). ORMA walks it there and back on the same path: 13 km with 600 m of climb, about 3 h 40.',
    elevationText: 'Official one way: about 6.5 km, about 600 m up, E, from 1,264 m at the Colle di Zambla by the Cascine Sinelli (1,238 m) to 1,830 m at the Baita Camplano, 2 h 10 out and 1 h 30 back (CAI Bergamo, Geoportale, path 238). There and back on the same path: 13 km with 600 m of climb, about 3 h 40 with the register’s two times added.',
    photo: {
      platform: 'commons',
      file: '20240903-capanna2k zambla-044.jpg',
      local: 'orobie-alpe-zambla-woodland-path.jpg',
      src: 'lombardy-cai-bergamo-3/img/oltre-il-colle-alpe-zambla-path.jpg',
      creator: 'Amadvance',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '3 September 2024',
      distance: 5,
      credit: 'The woodland path above the Colle di Zambla, with the wooden sign for the Alpe Zambla',
      alt: 'A stony path with flat slabs of rock climbing through a bright green beech wood, with a small wooden sign reading Alpe Zambla on a post in the middle',
    },
    shade: 45,
    heat: 'moderate',
    hazards: [
      'Oltre il Colle asks for dogs on a lead of at most 3 m, or with a muzzle, on public ground, which includes its rural ways and paths',
      'Most of the walk is graded T2 (mountain path), stony in the wood and narrow in places on the slope above the Parina stream: take it slowly and keep your dog close',
      'It is a long walk, 13 km there and back: plan about 3 h 40 of walking, and turn back at the Baita di Monte di Zambla with old or untrained dogs',
      'In summer cows may graze on the pastures of the Monte di Zambla and around the Baita Camplano: keep your dog on a short lead near the herds and away from calves',
      'The upper pastures are open and sunny: on warm days carry plenty of water for your dog',
    ],
    terrainType: 'Lane and track, then mountain path through wood and pasture',
    shadeDesc: 'Partly shaded: the woods below and above the Baita di Monte di Zambla give shade on nearly half the walk; the pastures are open.',
    terrainDesc: 'A long, quiet way from the Colle di Zambla into the hills below the Pizzo Arera: past old farmsteads to the pastures of the Monte di Zambla, then an almost level path through the woods along the side of the Cima di Grem, high above the Parina stream, to the wide pastures of the Baita Camplano.',
    waterDesc: 'No drinking fountain is mapped on the way: bring plenty of water and a bowl for your dog.',
    dogNotes: 'Oltre il Colle asks for a lead of at most 3 m, or a muzzle, on public ground; keep your dog on a short lead near the herds.',
    tips: 'Start at the small car park at the Colle di Zambla: 6.5 km and about 600 m up to the Baita Camplano, then the same way back, about 3 h 40 in all as the CAI Bergamo register gives it. The register recommends April to October.',
    desc: 'CAI path 238 from the Colle di Zambla past old farmsteads and the pastures of the Monte di Zambla, then through the woods along the side of the Cima di Grem to the Baita Camplano at 1,830 m: 13 km there and back with 600 m of climb, about 3 h 40.',
    sources: ['Comune di Oltre il Colle, Regolamento per la detenzione di cani (C.C. 8 of 31 March 2006), art. 4: on public ground dogs must be kept “al guinzaglio o muniti di idonea museruola”, the lead at most 3 m; art. 2 counts rural ways of public passage as public ground', 'Most of the line is in the Parco delle Orobie Bergamasche, and the upper part in its ZPS IT2060401 and the ZSC IT2060009 Val Nossana – Cima di Grem (Regione Lombardia map services, checked 7 Dec 2026). ' + PARK + '. The measures for the ZSC (DGR X/1029/2013) have no rule on walkers’ dogs'],
    links: [{ label: 'Comune di Oltre il Colle, Regolamento per la detenzione di cani (C.C. 8 of 31 March 2006)', url: 'https://www.comune.oltreilcolle.bg.it/c016146/zf/index.php/atti-generali/index/dettaglio-voce/atto/2/voce/11' }, PARK_LINK, N2000_LINK, AREAS_LINK],
    season: { months: [4, 5, 6, 7, 8, 9, 10], source: { label: 'CAI Bergamo, Geoportale, path 238: recommended period April to October', url: PAGE('238'), accessedAt: '2026-12-07' } },
    line: { gpx: GPX('238'), km: 13.0, ascent: 600, time: '3:40' },
    itName: 'Baita Camplano dal Colle di Zambla',
    it: {
      gloss: 'il sentiero CAI 238 dal Colle di Zambla, oltre la Santella e le Cascine Sinelli, su ai pascoli e alla Baita di Monte di Zambla e nel bosco lungo i fianchi della Cima di Grem sopra il torrente Parina fino agli ampi pascoli della Baita Camplano a 1.830 m, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 238 dal Colle di Zambla oltre vecchie cascine e i pascoli del Monte di Zambla, poi nel bosco lungo i fianchi della Cima di Grem fino alla Baita Camplano a 1.830 m: 13 km andata e ritorno con 600 m di dislivello, circa 3 h 40.',
      tips: 'Parti dal piccolo parcheggio al Colle di Zambla: 6,5 km e circa 600 m di salita fino alla Baita Camplano, poi ritorno per la stessa via, circa 3 h 40 in tutto secondo il catasto del CAI Bergamo. Il catasto consiglia da aprile a ottobre.',
      terrainType: 'Stradetta e sterrata, poi sentiero di montagna tra bosco e pascoli',
      shadeDesc: 'In parte all’ombra: i boschi sotto e sopra la Baita di Monte di Zambla danno ombra su quasi metà del percorso; i pascoli sono aperti.',
      terrainDesc: 'Un lungo percorso tranquillo dal Colle di Zambla verso i monti sotto il Pizzo Arera: oltre vecchie cascine fino ai pascoli del Monte di Zambla, poi un sentiero quasi pianeggiante nel bosco lungo i fianchi della Cima di Grem, alto sopra il torrente Parina, fino agli ampi pascoli della Baita Camplano.',
      waterDesc: 'Lungo il percorso non risultano fontane: porta molta acqua e una ciotola per il cane.',
      dogNotes: 'Oltre il Colle chiede il guinzaglio di non più di 3 m, oppure la museruola, sul suolo pubblico; tieni il cane al guinzaglio corto vicino alle mandrie.',
      startLabel: 'Il piccolo parcheggio al Colle di Zambla (1.264 m), sulla strada tra Oltre il Colle e Oneta, dove parte il sentiero 238',
      alt: 'Un sentiero sassoso con lastre di roccia piatte che sale in una faggeta verde brillante, con un piccolo cartello di legno con la scritta Alpe Zambla su un paletto al centro',
      credit: 'Il sentiero nel bosco sopra il Colle di Zambla, con il cartello di legno per l’Alpe Zambla',
      start: 'Parti dal Colle di Zambla (1.264 m), dove il catasto consiglia il piccolo parcheggio a lato della strada.',
      sequence: 'Segui la stradetta verso nord (cartelli). Al primo bivio tieni la destra e arrivi presto a una santella dedicata alla Madonna di Caravaggio (1.251 m, 5 minuti). Prosegui a destra, dove un palo dell’alta tensione porta il segnavia 223/238, prima in falsopiano e poi in discesa fino alla biforcazione alle Cascine Sinelli (1.238 m), che vedi poco più in alto a sinistra. Continua dritto in discesa per circa 20 metri fino al termine dello sterrato, da dove partono due sentieri: prendi quello di sinistra (quello di destra porta al Rifugio Alpe Grem). Al bivio successivo vai dritto; al terzo il sentiero 238 si separa dal 223 e va a sinistra. Al bivio seguente svolta deciso a sinistra ed esci sugli ampi pascoli del Monte di Zambla; senza cambiare direzione raggiungi lo sterrato di accesso e sali in 15 minuti comodi alla Baita di Monte di Zambla. Il sentiero prosegue a monte della baita verso nord (freccia bianco-rossa sul muro) e poco dopo entra nel bosco. Quasi in piano, con lievi saliscendi, percorre i fianchi della Cima di Grem e poi, quando il bosco si dirada, quelli del Cimetto, con il torrente Parina sotto a sinistra. Tra balze erbose confluisce presto nel sentiero 237; segui la segnaletica in leggera salita per circa 10 minuti fino agli ampi pascoli della Baita Camplano (1.830 m). Torna per la stessa via.',
      switches: 'Verso nord sulla stradetta dal Colle di Zambla; a destra al primo bivio fino alla Santella; a destra, giù fino alle Cascine Sinelli e al termine dello sterrato; sentiero di sinistra, dritto, poi a sinistra dove il 238 lascia il 223; deciso a sinistra fino ai pascoli e su per lo sterrato alla Baita di Monte di Zambla; verso nord nel bosco lungo i fianchi della Cima di Grem; sul sentiero 237 e su alla Baita Camplano; ritorno per la stessa via.',
      hazards: [
        'Oltre il Colle chiede i cani al guinzaglio di non più di 3 m, oppure con la museruola, sul suolo pubblico, che comprende strade rurali e sentieri',
        'Gran parte del percorso è classificata T2 (sentiero di montagna), sassoso nel bosco e stretto a tratti sul versante sopra il torrente Parina: vai piano e tieni il cane vicino',
        'È un percorso lungo, 13 km andata e ritorno: calcola circa 3 h 40 di cammino, e torna indietro alla Baita di Monte di Zambla con cani anziani o poco allenati',
        'D’estate le mucche possono pascolare sui pascoli del Monte di Zambla e attorno alla Baita Camplano: tieni il cane al guinzaglio corto vicino alle mandrie e lontano dai vitelli',
        'I pascoli alti sono aperti e soleggiati: nelle giornate calde porta molta acqua per il cane',
      ],
    },
  },
];

module.exports = {
  batch: 'Lombardy, CAI Bergamo path register batch 3 (Orobie Bergamasche)',
  at: '2026-12-07T18:00:00.000Z',
  source: {
    portal: 'the CAI Bergamo path register (Geoportale)',
    publisher: 'CAI Sezione di Bergamo, Geoportale dei sentieri (caibergamo.it/geoportale), data released under the Italian Open Data Licence 2.0 (caibergamo.it/iodl)',
    operator: 'CAI Sezione di Bergamo (Geoportale)',
    authority: 'CAI Sezione di Bergamo',
    tag: 'CAI path register',
    name: 'Geoportale CAI Bergamo',
    oneWayNote: 'though the register gives the time back as well, so the time is the register’s time out and time back added, and the climb is the register’s climb and descent added',
    pageLabel: w => `CAI Sezione di Bergamo, Geoportale, “${w.pageName}” (path sheet, IODL 2.0)`,
    guideLabel: w => `CAI Sezione di Bergamo, Geoportale: GPX track of path ${w.code} (IODL 2.0)`,
    linkLabel: w => `CAI Bergamo, Geoportale: ${w.pageName}`,
    header: () => 'new-trail Lombardy, CAI Bergamo register batch 3',
  },
  countNote: 'with one more Orobie walk from the CAI Bergamo path register: the Baita Camplano from the Colle di Zambla.',
  walks,
};

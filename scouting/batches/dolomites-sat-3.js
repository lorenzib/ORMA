// Dolomites SAT batch 3 (the SAT path register for Trentino, with the waymarked OSM routes as the line).
// Screened 7 December 2026, after the owner asked to keep scouting the SAT register. 159 register paths in the
// Fassa, Fiemme, Primiero and Brenta areas that fit the caps and were not screened in batches 1–2 were sliced on OSM:
// 124 pass the ground rules (35 held for T3 stretches, main roads or lanes over half the walk). Most of the passes are
// short links between two junctions; the paths that start at a road and end at a place worth walking to were checked
// for a photo. These two have one. Held for a photo only (Mapillary has winter frames only): E543 Pera – Rifugio
// Ciampedìe, E556 Soraga (Barbida) – Pra de Carolina. Dropped: E533 Pontons – Rifugio Sassopiatto (the start is
// reached only on the Val Duron road, closed to traffic), O370 Prà dei Gosi – Malga Campa (no public road at either
// end), E348 Malga Ces – Malga Rolle (repeats the two Colbricon walks already built).
// The register gives no line, climb or time; each line is the OSM hiking route with the same reg_ref, and the climb
// and the time are measured by ORMA (EU-DEM 25 m, DIN 33466). The hand-over note in the shared screen-cai-osm folder
// has the rest.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const REGISTER = 'https://www.sat.tn.it/wp-content/uploads/2026/03/7.-Catasto-SAT-al-30.11.2025.pdf';
const NATIONAL_RULE = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in urban areas and places open to the public, and a muzzle carried';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const N2000_LINK = { label: 'Ministero dell’Ambiente, Geoportale Nazionale: Natura 2000 SIC, ZSC and ZPS layer and EUAP protected areas (WMS)', url: 'http://wms.pcn.minambiente.it/ogc?map=/ms_ogc/WMS_v1.3/Vettoriali/SIC_ZSC_ZPS.map&service=WMS&request=GetCapabilities&version=1.3.0' };
const PANEVEGGIO_RULE = 'Parco Naturale Paneveggio Pale di San Martino, Piano del Parco, Norme di Attuazione, Art. 54 c. 2 (Giunta Provinciale di Trento, del. n. 29 of 22.1.2016): “i cani devono sempre essere tenuti al guinzaglio”; no zone of the park bans dogs';
const PANEVEGGIO_LINK = { label: 'Parco Naturale Paneveggio Pale di San Martino, Piano del Parco (Norme di Attuazione, Art. 54)', url: 'https://www.parcopan.org/ente-parco/il-piano-del-parco/' };
const BY3 = { platform: 'commons', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const img = (file, local) => ({ local, src: `dolomites-sat-3/img/${file}` });
const PASTURE_EN = 'In summer cows may graze near the path and the malga: keep your dog on a short lead near the herds and away from calves';
const PASTURE_IT = 'D’estate le mucche possono pascolare vicino al sentiero e alla malga: tieni il cane al guinzaglio corto vicino alle mandrie e lontano dai vitelli';

const walks = [
  {
    id: 'primiero-sat-vallazza-iuribrutto',
    code: 'E631',
    rel: 1748554,
    page: REGISTER,
    name: 'Lago di Iuribrutto from Malga Vallazza',
    slug: 'lago-di-iuribrutto-malga-vallazza',
    gloss: 'SAT path 631 from the Malga Vallazza agritur on the Passo Valles road, up the open slopes of the Paneveggio – Pale di San Martino park, with the Pale di San Martino behind, to the small Lago di Iuribrutto under the Cima di Iuribrutto, and back the same way',
    pageName: 'Malga Vallazza – Lago di Iuribrutto/Gereburt',
    loop: false,
    quote: 'Catasto SAT · E631 · MALGA VALLAZZA · LAGO DI IURIBRUTTO · Difficoltà E · Lunghezza 2700 m',
    area: 'Malga Vallazza – Lago di Iuribrutto (Primiero San Martino di Castrozza, Paneveggio – Pale di San Martino park)',
    km1: 2.7,
    distance: 5.4,
    elevation: 505,
    hours: '3.37',
    comment: 'Commune: Primiero San Martino di Castrozza (no commune dog rule found online). Park: Parco Naturale Paneveggio – Pale di San Martino over the whole line (OSM park boundary, relation 2385051: 523 of 523 line points; the ministry’s older EUAP layer does not reach it), Art. 54 c. 2: dogs always on a lead; no zone of the park bans dogs. Natura 2000: no site on the line (Ministero dell’Ambiente PCN layer, checked 7 Dec 2026). Roads: none; the start is beside the SP81 (Passo Valles road) at the Malga Vallazza agritur, and the line is mountain path all the way, about 2.6 km OSM sac_scale mountain_hiking (T2): caution line. The register grades the path E. The line is OSM hiking route 631 (relation 1748554, reg_ref E631), 2.60 km against the register’s 2.70 km. The SAT register gives no climb or time, so both are measured by ORMA (EU-DEM 25 m, DIN 33466). Shade 7% on OSM woods (ways and multipolygons). Photo: Cima Venegia and the Pale di San Martino from the path, 12 m from the line, about 1.3 km from the start.',
    startLabel: 'The Malga Vallazza agritur on the Passo Valles road, where SAT path 631 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Malga Vallazza agritur, beside the SP81 road from Paneveggio to Passo Valles, about 1 km below the pass.',
      sequence: 'Follow the red and white signs for SAT path 631 and the Lago di Iuribrutto from the malga up the open slopes, among alpenrose, juniper and a few larches. The path climbs steadily across the hillside, with Cima Venegia and the Pale di San Martino behind you, then crosses a dip and climbs again to the small Lago di Iuribrutto, in a hollow under the Cima di Iuribrutto. Come back the same way.',
      switches: 'SAT 631 signs from the Malga Vallazza; up the open slopes with the Pale di San Martino behind; across a dip; up to the Lago di Iuribrutto; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for SAT path 631 and the Lago di Iuribrutto from the Malga Vallazza, as the SAT path register numbers it, and come back the same way.',
    shapeNote: 'The SAT register lists this path one way, from the Malga Vallazza to the Lago di Iuribrutto (2.7 km, grade E), with no climb or time. ORMA walks it there and back on the same path: 5.4 km with 505 m of climb, about 3 h 20, the climb and time measured by ORMA.',
    elevationText: 'Official one way: 2.7 km, grade E, from the Malga Vallazza (1,935 m) to the Lago di Iuribrutto (SAT, Catasto dei sentieri al 30.11.2025, path E631). There and back on the same path: 5.4 km with 505 m of climb in all, about 3 h 20, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BY3,
      file: 'Cima venegia con dietro il gruppo delle pale - panoramio.jpg',
      ...img('vallazza-iuribrutto-pale.jpg', 'primiero-sat-vallazza-iuribrutto.jpg'),
      creator: 'Maurizio Ceol',
      date: '27 September 2006',
      distance: 12,
      credit: 'Cima Venegia and the Pale di San Martino from the path, about 1.3 km from the Malga Vallazza',
      alt: 'A rocky autumn slope with red and green alpenrose and a few larches, a road winding through the valley below, and the grey rock towers of the Pale di San Martino under white clouds',
    },
    shade: 7,
    heat: 'high',
    hazards: [
      'The whole path is mountain path (T2), steep and stony in places: take it slowly with old dogs or dogs not used to mountain paths, and with care on the way down',
      'The slopes are open, with almost no shade: on warm days start early and carry water for your dog',
      PASTURE_EN,
    ],
    terrainType: 'Mountain path on open slopes',
    shadeDesc: 'Almost no shade: the path climbs open slopes of alpenrose and juniper with only a few larches.',
    terrainDesc: 'A short climb in the Paneveggio – Pale di San Martino park from the Passo Valles road to a small mountain lake under the Cima di Iuribrutto, on the edge of the Lagorai, with the Pale di San Martino in view behind you most of the way.',
    waterDesc: 'The Malga Vallazza agritur at the start has water and food; there is no fountain on the way, but the lake is at the top. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a lead all the way: the Paneveggio – Pale di San Martino park requires dogs on a lead at all times.',
    tips: 'Start at the Malga Vallazza agritur on the Passo Valles road: 2.7 km and about 500 m of climbing to the Lago di Iuribrutto, then the same way back, about 3 h 20 in all, measured by ORMA. The agritur at the start serves food in summer.',
    desc: 'SAT path 631 from the Malga Vallazza on the Passo Valles road up the open slopes of the Paneveggio park to the small Lago di Iuribrutto, with the Pale di San Martino behind: 5.4 km there and back with 505 m of climb, about 3 h 20.',
    sources: [PANEVEGGIO_RULE, `Comune di Primiero San Martino di Castrozza: no police or animal regulation with a dog rule was found online; the park’s lead rule covers the walk (otherwise the ${NATIONAL_RULE})`, 'Ministero dell’Ambiente PCN layer: no Natura 2000 site on the line (checked 7 Dec 2026)'],
    links: [PANEVEGGIO_LINK, NATIONAL_LINK, N2000_LINK],
    line: { guidefile: 'dolomites-sat-3/sat-E631.gpx', km: 5.4, ascent: 505, time: '3:22' },
    itName: 'Lago di Iuribrutto da Malga Vallazza',
    it: {
      gloss: 'il sentiero SAT 631 dall’agritur Malga Vallazza sulla strada di Passo Valles, su per i pendii aperti del Parco Paneveggio – Pale di San Martino, con le Pale di San Martino alle spalle, fino al piccolo Lago di Iuribrutto sotto la Cima di Iuribrutto, e ritorno per la stessa via',
      desc: 'Il sentiero SAT 631 da Malga Vallazza sulla strada di Passo Valles su per i pendii aperti del Parco di Paneveggio fino al piccolo Lago di Iuribrutto, con le Pale di San Martino alle spalle: 5,4 km andata e ritorno con 505 m di dislivello, circa 3 h 20.',
      tips: 'Parti dall’agritur Malga Vallazza sulla strada di Passo Valles: 2,7 km e circa 500 m di salita fino al Lago di Iuribrutto, poi ritorno per la stessa via, circa 3 h 20 in tutto, misurate da ORMA. D’estate l’agritur alla partenza ha la cucina aperta.',
      terrainType: 'Sentiero di montagna su pendii aperti',
      shadeDesc: 'Quasi niente ombra: il sentiero sale pendii aperti di rododendri e ginepri con pochi larici.',
      terrainDesc: 'Una breve salita nel Parco Paneveggio – Pale di San Martino dalla strada di Passo Valles a un piccolo lago di montagna sotto la Cima di Iuribrutto, ai margini del Lagorai, con le Pale di San Martino alle spalle per quasi tutta la salita.',
      waterDesc: 'L’agritur Malga Vallazza alla partenza ha acqua e cucina; lungo la salita non ci sono fontane, ma in cima c’è il lago. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: il Parco Paneveggio – Pale di San Martino impone di tenere sempre i cani al guinzaglio.',
      startLabel: 'L’agritur Malga Vallazza sulla strada di Passo Valles, dove parte il sentiero SAT 631',
      alt: 'Un pendio roccioso d’autunno con rododendri rossi e verdi e pochi larici, una strada che serpeggia nella valle sotto e le torri di roccia grigia delle Pale di San Martino sotto nuvole bianche',
      credit: 'La Cima Venegia e le Pale di San Martino dal sentiero, circa 1,3 km da Malga Vallazza',
      start: 'Parti dall’agritur Malga Vallazza, accanto alla strada SP81 da Paneveggio a Passo Valles, circa 1 km sotto il passo.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero SAT 631 per il Lago di Iuribrutto dalla malga su per i pendii aperti, tra rododendri, ginepri e qualche larice. Il sentiero sale costante a mezza costa, con la Cima Venegia e le Pale di San Martino alle spalle, poi attraversa un avvallamento e risale fino al piccolo Lago di Iuribrutto, in una conca sotto la Cima di Iuribrutto. Torna per la stessa via.',
      switches: 'Segnavia SAT 631 da Malga Vallazza; su per i pendii aperti con le Pale di San Martino alle spalle; attraverso un avvallamento; su fino al Lago di Iuribrutto; ritorno per la stessa via.',
      hazards: [
        'Tutto il percorso è sentiero di montagna (T2), ripido e sassoso a tratti: vai piano con cani anziani o non abituati ai sentieri di montagna, e con attenzione in discesa',
        'I pendii sono aperti, quasi senza ombra: nelle giornate calde parti presto e porta acqua per il cane',
        PASTURE_IT,
      ],
    },
  },
  {
    id: 'fiemme-sat-bancoline-monte-cucal',
    code: 'E503',
    rel: 7206238,
    page: REGISTER,
    name: 'Monte Cucal from Bancoline (Passo di Lavazè road)',
    slug: 'monte-cucal-bancoline',
    gloss: 'SAT path 503 from Bancoline on the Passo di Lavazè road, up through the spruce and larch woods past the Passo di Pramadiccio to the meadows and the old hut of Monte Cucal, a wooded summit above the Val di Fiemme, and back the same way',
    pageName: 'Bancoline (Strada Provinciale 620) – Monte Cucal',
    loop: false,
    quote: 'Catasto SAT · E503 · BANCOLINE SP 620 · MONTE CUCAL · Difficoltà E · Lunghezza 3310 m',
    area: 'Bancoline – Passo di Pramadiccio – Monte Cucal (Ville di Fiemme, Val di Fiemme)',
    km1: 3.3,
    distance: 6.6,
    elevation: 322,
    hours: '2.55',
    comment: 'Commune: Ville di Fiemme (no commune dog rule found online: national rule). No park, reserve or Natura 2000 site on the line (Ministero dell’Ambiente PCN layers, checked 7 Dec 2026). Roads: none; the start is beside the SS620 (Passo di Lavazè road) at Bancoline, and the line is forest track (about 0.4 km) and path (about 2.8 km), of which about 2.1 km OSM sac_scale mountain_hiking (T2): caution line. The register grades the path E. The line is OSM hiking route 503 (relation 7206238, reg_ref E503), 3.25 km against the register’s 3.31 km, walked from Bancoline (the OSM relation runs from the summit). The SAT register gives no climb or time, so both are measured by ORMA (EU-DEM 25 m, DIN 33466). Shade 87% on OSM woods (ways and multipolygons). Photo: the ruin of the old Cucal hut in the larch meadow below the summit, 5 m from the line, about 2.9 km from the start.',
    startLabel: 'Bancoline on the Passo di Lavazè road, where SAT path 503 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Bancoline, on the Passo di Lavazè road (SS620) above Varena, where the forest road to Monte Cucal leaves the road.',
      sequence: 'Follow the red and white signs for SAT path 503 and Monte Cucal into the woods on the forest road, then on the path climbing through spruce and larch woods to the Passo di Pramadiccio, a wooded saddle. From the saddle the path climbs on along the wooded ridge to the meadows of Monte Cucal, past the ruin of the old Cucal hut, to the summit (1,704 m). Come back the same way.',
      switches: 'SAT 503 signs from Bancoline on the Lavazè road; up the forest road and the path through the woods; over the Passo di Pramadiccio; along the wooded ridge to the meadows and the old hut; to the top of Monte Cucal; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for SAT path 503 and Monte Cucal from Bancoline, as the SAT path register numbers it, and come back the same way.',
    shapeNote: 'The SAT register lists this path one way, between Bancoline on the Lavazè road and Monte Cucal (3.3 km, grade E), with no climb or time. ORMA walks it there and back on the same path from Bancoline: 6.6 km with 322 m of climb, about 2 h 35, the climb and time measured by ORMA.',
    elevationText: 'Official one way: 3.3 km, grade E, between Bancoline on the Passo di Lavazè road and the top of Monte Cucal (1,704 m) (SAT, Catasto dei sentieri al 30.11.2025, path E503). There and back on the same path: 6.6 km with 322 m of climb in all, about 2 h 35, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BY3,
      file: 'Ex baito del cucal - panoramio.jpg',
      ...img('bancoline-monte-cucal-baito.jpg', 'fiemme-sat-bancoline-monte-cucal.jpg'),
      creator: 'Maurizio Ceol',
      date: '2 June 2010',
      distance: 5,
      credit: 'The ruin of the old Cucal hut in the larch meadow below the top of Monte Cucal, on the walk',
      alt: 'A low ruined stone wall in a green meadow among tall larches and spruces, with piles of branches on the grass',
    },
    shade: 87,
    heat: 'low',
    hazards: [
      'About 2.1 km of the path is mountain path (T2) through the woods, with roots and stones: take it slowly with old dogs and with care on the way down',
      'The start is beside the Passo di Lavazè road: keep your dog on a short lead until you are on the forest road',
    ],
    terrainType: 'Forest track and woodland path',
    shadeDesc: 'Shaded almost all the way: the path climbs through spruce and larch woods; only the small meadows near the top are open.',
    terrainDesc: 'A quiet walk in the woods above the Val di Fiemme: from the Lavazè road over a wooded saddle and up a gentle ridge to the larch meadows and the old hut of Monte Cucal, a wooded summit that few walkers reach.',
    waterDesc: 'OSM maps no fountain or stream on the line and there is no hut on the way. Bring all the water you and your dog need, and a bowl.',
    dogNotes: 'Keep your dog on a lead at the start beside the road.',
    tips: 'Start at Bancoline on the Passo di Lavazè road above Varena: 3.3 km and about 320 m of climbing to the top of Monte Cucal, then the same way back, about 2 h 35 in all, measured by ORMA. The woods keep it cool on warm days.',
    desc: 'SAT path 503 from Bancoline on the Lavazè road through the woods over the Passo di Pramadiccio to the larch meadows and the top of Monte Cucal above the Val di Fiemme: 6.6 km there and back with 322 m of climb, about 2 h 35.',
    sources: [`Comune di Ville di Fiemme: no police or animal regulation with a dog rule was found online, so the national rule applies: ${NATIONAL_RULE}`, 'Ministero dell’Ambiente PCN layers (Natura 2000 SIC/ZSC/ZPS and EUAP protected areas): no park, reserve or Natura 2000 site on the line (checked 7 Dec 2026)'],
    links: [NATIONAL_LINK, N2000_LINK],
    line: { guidefile: 'dolomites-sat-3/sat-E503.gpx', km: 6.6, ascent: 322, time: '2:33' },
    itName: 'Monte Cucal da Bancoline (strada del Passo di Lavazè)',
    it: {
      gloss: 'il sentiero SAT 503 da Bancoline sulla strada del Passo di Lavazè, su nel bosco di abeti e larici oltre il Passo di Pramadiccio fino ai prati e al vecchio baito del Monte Cucal, una cima boscosa sopra la Val di Fiemme, e ritorno per la stessa via',
      desc: 'Il sentiero SAT 503 da Bancoline sulla strada del Lavazè nel bosco oltre il Passo di Pramadiccio fino ai prati di larici e alla cima del Monte Cucal sopra la Val di Fiemme: 6,6 km andata e ritorno con 322 m di dislivello, circa 2 h 35.',
      tips: 'Parti da Bancoline sulla strada del Passo di Lavazè sopra Varena: 3,3 km e circa 320 m di salita fino alla cima del Monte Cucal, poi ritorno per la stessa via, circa 2 h 35 in tutto, misurate da ORMA. Il bosco tiene fresco nelle giornate calde.',
      terrainType: 'Strada forestale e sentiero nel bosco',
      shadeDesc: 'All’ombra quasi per tutto il percorso: il sentiero sale nel bosco di abeti e larici; solo i piccoli prati vicino alla cima sono scoperti.',
      terrainDesc: 'Un percorso tranquillo nel bosco sopra la Val di Fiemme: dalla strada del Lavazè oltre una sella boscosa e su per una dorsale dolce fino ai prati di larici e al vecchio baito del Monte Cucal, una cima boscosa dove arrivano pochi escursionisti.',
      waterDesc: 'OSM non indica fontane né ruscelli lungo il percorso e non ci sono rifugi. Porta tutta l’acqua che serve a te e al cane, e una ciotola.',
      dogNotes: 'Tieni il cane al guinzaglio alla partenza accanto alla strada.',
      startLabel: 'Bancoline sulla strada del Passo di Lavazè, dove parte il sentiero SAT 503',
      alt: 'Un basso muro di pietra in rovina in un prato verde tra alti larici e abeti, con mucchi di rami sull’erba',
      credit: 'I ruderi del vecchio baito del Cucal nel prato di larici sotto la cima del Monte Cucal, lungo il percorso',
      start: 'Parti da Bancoline, sulla strada del Passo di Lavazè (SS620) sopra Varena, dove la strada forestale per il Monte Cucal lascia la strada.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero SAT 503 per il Monte Cucal nel bosco sulla strada forestale, poi sul sentiero che sale tra abeti e larici fino al Passo di Pramadiccio, una sella nel bosco. Dalla sella il sentiero sale ancora lungo la dorsale boscosa fino ai prati del Monte Cucal, oltre i ruderi del vecchio baito del Cucal, fino alla cima (1.704 m). Torna per la stessa via.',
      switches: 'Segnavia SAT 503 da Bancoline sulla strada del Lavazè; su per la forestale e il sentiero nel bosco; oltre il Passo di Pramadiccio; lungo la dorsale boscosa fino ai prati e al vecchio baito; in cima al Monte Cucal; ritorno per la stessa via.',
      hazards: [
        'Circa 2,1 km del percorso sono sentiero di montagna (T2) nel bosco, con radici e sassi: vai piano con cani anziani e con attenzione in discesa',
        'La partenza è accanto alla strada del Passo di Lavazè: tieni il cane al guinzaglio corto finché non sei sulla strada forestale',
      ],
    },
  },
];

module.exports = {
  batch: 'Dolomites SAT batch 3 (SAT path register, OSM waymarked routes)',
  at: '2026-12-07T15:00:00.000Z',
  source: {
    portal: 'the SAT path register (Catasto dei sentieri SAT)',
    publisher: 'Società degli Alpinisti Tridentini (SAT), Catasto dei sentieri (the Trentino path register) (sat.tn.it)',
    operator: 'Società degli Alpinisti Tridentini (SAT)',
    authority: 'Società degli Alpinisti Tridentini (SAT), on behalf of the Provincia autonoma di Trento',
    tag: 'SAT path register',
    name: 'Catasto dei sentieri SAT',
    oneWayNote: 'and the register gives no climb or time, so the climb and the time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `Società degli Alpinisti Tridentini, Catasto dei sentieri SAT al 30.11.2025 (the Trentino path register, PDF), path ${w.code} “${w.pageName}”`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code.slice(1)} (relation ${w.rel}, reg_ref ${w.code}), the SAT path’s waymarked line`,
    linkLabel: w => `Catasto dei sentieri SAT: ${w.code} ${w.pageName}`,
    header: () => 'new-trail Dolomites, SAT path register batch 3',
  },
  countNote: 'with two walks from the SAT path register: the Lago di Iuribrutto from the Malga Vallazza and Monte Cucal from Bancoline.',
  walks,
};

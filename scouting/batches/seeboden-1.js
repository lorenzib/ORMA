// Seeboden batch 1 (Tourismusverband Seeboden am Millstätter See on Outdooractive): the first walk on the
// Millstätter See, along the wooded south shore from Seeboden on the lakeside path and back a little higher
// on the forest road of the lake's cycle route. The board lists it for every month (Beste Jahreszeit
// Jan–Dez), so it is good in winter. The board publishes it as a trail-running route; ORMA uses its line,
// km and climb, and a walking time it measures (owner, 2 Dec 2026).
// Screen of queue row 68 on 4 December 2026 (38 publisher tours, 21 walks, 1 built); the funnel and the
// holds are in the shared notes (screen-seeboden.md).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026)
// applies: the commune's own rule first, then the Carinthia default (a lead for the whole walk).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `seeboden-1/img/${file}` });
const BYSA3AT = { licence: 'CC BY-SA 3.0 AT', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/at/deed.en' };
const ALL_YEAR = (name, oaId) => ({ months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], source: { label: `Tourismusverband Seeboden am Millstätter See, ${name} (Outdooractive, best season)`, url: `https://www.outdooractive.com/de/r/${oaId}`, accessedAt: '2026-12-04' } });

const CARINTHIA_LAW = 'Keep your dog on a lead for the whole walk and carry a muzzle: Carinthian law requires a lead at all times in hunting grounds outside villages (K-HHWS-VO § 1), and a lead or a muzzle in busy public places (K-LSiG § 8). Under the Carinthian hunting law a hunting warden may kill a dog that chases game (K-JG § 49).';
const CARINTHIA_LAW_IT = 'Tieni il cane al guinzaglio per tutto il percorso e porta la museruola: la legge della Carinzia chiede il guinzaglio in ogni momento nelle riserve di caccia fuori dai paesi (K-HHWS-VO § 1), e guinzaglio o museruola nei luoghi pubblici affollati (K-LSiG § 8). Secondo la legge della Carinzia sulla caccia, un guardiacaccia può abbattere un cane che insegue la selvaggina (K-JG § 49).';
const CARINTHIA_SOURCES = [
  'Carinthia’s dog rules (ORMA’s Austrian standard, approved 27 October 2026): K-HHWS-VO § 1 (LGBl. 62/2025), a lead at all times in hunting grounds outside villages; K-LSiG § 8, a lead or a muzzle in busy public places; K-JG § 49, a hunting warden may kill a dog that chases game',
];

const walks = [
  {
    id: 'seeboden-sueduferweg',
    oaId: '104661178',
    name: 'Along the south shore of the Millstätter See from Seeboden',
    slug: 'sueduferweg-millstaetter-see',
    shape: 'lollipop',
    gloss: 'from Seeboden along the Süduferweg and the lakeside path on the wooded south shore of the Millstätter See, and back a little higher on the forest road of the lake’s cycle route',
    pageName: 'Laufen im Takt des Wassers am Süduferweg',
    quote: 'Mittel · Strecke 7,9 km · Aufstieg 91 hm · Abstieg 95 hm · Beste Jahreszeit Jan–Dez · “Der wohl schönste Weg (Steig) entlang des Südufers am Millstätter See. Zurück führt uns der Weg dann etwas höher am Radweg.” · “Diese Strecke eignet sich auch optimal als kurze Wanderstrecke”',
    loop: true,
    season: ALL_YEAR('Laufen im Takt des Wassers am Süduferweg', '104661178'),
    area: 'Seeboden – Süduferweg – south shore of the Millstätter See',
    km1: 7.9,
    distance: 7.7,
    elevation: 91,
    hours: '2.17',
    comment: 'Commune: Seeboden am Millstätter See (no commune page with a lead order on oesterreich.gv.at; Carinthia default); about 100 m near the turning point is in Spittal an der Drau (city order: no dogs running free in public parks, not on the walk). Land Kärnten INSPIRE: from km 1.5 to 6.5 the line is in the Landschaftsschutzgebiet Millstätter See-Süd and, from km 1.7 to 3.8, in the Natura 2000 site (SCI) Millstätter See Süd; no designation ordinance with a dog clause for either is in RIS, and the Carinthia lead applies anyway. Roads: 2.0 km of the asphalt Süduferweg (residential), 26%; the rest lakeside path (2.7 km) and forest road (3.0 km); no tertiary or bigger road; no sac_scale (T1). The board publishes the route for trail running and says it is also a fine short walk: built on the board’s line, km and climb, with a walking time measured by ORMA (EU-DEM 25 m, DIN 33466, 2:08 on the 7.71 km line; owner, 2 Dec 2026). 7.7 km drawn against 7.9 km published.',
    startLabel: 'Hiking start point above the Seehotel Steiner, Seeboden',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the hiking start point by the public car park above the Seehotel Steiner, on the south side of Seeboden, by the Seeboden Steiner landing stage, where the board starts the walk.',
      sequence: 'Walk east along the Süduferweg, a quiet asphalt lane past the lakeside houses and the Strandschlössl. Where the lane ends, carry on along the narrow lakeside path, path No. 2, through the forest close to the water of the Millstätter See. At the junction where the lakeside path ends, turn uphill onto the forest road of the Millstätter See cycle route R2B and follow it back west, a little higher above the lake, until it meets the Süduferweg again. Walk back along the Süduferweg to the start.',
      switches: 'East along the Süduferweg past the Strandschlössl; the lakeside path No. 2 through the forest to its end; up onto the R2B forest road and west above the lake; back along the Süduferweg to the start.',
    },
    routeNumbers: 'From the hiking start point above the Seehotel Steiner in Seeboden, walk east along the Süduferweg, follow the lakeside path No. 2 on the south shore to the junction where it ends, go up onto the forest road of the R2B cycle route and follow it west back to the Süduferweg and the start.',
    shapeNote: 'Out along the Süduferweg, one loop along the shore and back on the forest road a little higher up, and the same short way back along the Süduferweg, as the board draws it.',
    elevationText: 'Official: 7.9 km, 91 m up and 95 m down (Tourismusverband Seeboden, a trail-running route), between 592 m and 647 m. The line ORMA drew from the board’s own measures 7.7 km; the walking time, about 2 h 10, is measured by ORMA (EU-DEM 25 m, DIN 33466), since the board gives a running time.',
    photo: {
      platform: 'commons',
      file: 'Seeboden U 2008 0822.JPG',
      ...img('seeboden-south-shore-lake-view.jpg'),
      creator: 'Joadl',
      ...BYSA3AT,
      date: '22 August 2008',
      distance: 4,
      credit: 'Seeboden across the Millstätter See, from the Süduferweg near the start',
      alt: 'A calm blue lake with a willow and a small boat on the shore in front, and the houses and church of Seeboden on the far shore below green wooded mountains under a summer sky',
    },
    shade: 74,
    heat: 'low',
    hazards: [
      'The first and last kilometre are on the Süduferweg, an asphalt lane used by cars to the lakeside houses and hotels: keep your dog on a short lead there',
      'The lakeside path is narrow, with roots and short ups and downs close to the water; on the shaded north-facing shore it can stay icy in winter: watch your footing and your dog’s paws',
      'Keep your dog out of the reeds and the water along the shore, which is a protected area for water birds',
    ],
    terrainType: 'Lakeside lane, lakeside path and forest road',
    shadeDesc: 'Mostly shaded: the lakeside path and the forest road run through the forest on the north-facing south shore; the Süduferweg by the houses is more open.',
    terrainDesc: 'An easy, almost level walk on the quiet, wooded south shore of the Millstätter See, facing Seeboden and Millstatt: along the lakeside lane, then on a narrow path through the forest right by the water, with views across the lake, and back a little higher on the forest road of the lake’s cycle route. The board calls it probably the finest path along the south shore.',
    waterDesc: 'The lake is beside the path, but keep your dog out of the reeds; no fountain on the way. Inns and hotels at the start in Seeboden. Bring water and a bowl.',
    dogNotes: 'Seeboden am Millstätter See has no lead order of its own on oesterreich.gv.at, so ORMA’s Carinthia standard applies; much of the walk is in the Millstätter See-Süd landscape protection area and the Millstätter See Süd Natura 2000 site. ' + CARINTHIA_LAW,
    tips: 'Start at the car park above the Seehotel Steiner in Seeboden: about 7.9 km with 91 m of climb, about 2 h 10 at a walking pace. The board lists it for every month; in winter the shaded shore path can be icy.',
    desc: 'An easy walk along the wooded south shore of the Millstätter See from Seeboden, on a narrow path by the water and back a little higher on a forest road. 7.9 km, about 2 h 10.',
    sources: [
      'Marktgemeinde Seeboden am Millstätter See: no commune page with a lead or muzzle order on oesterreich.gv.at („Leben in der Gemeinde“, Carinthia list, read 4 December 2026); Stadtgemeinde Spittal an der Drau on oesterreich.gv.at (read 4 December 2026): no dogs running free in public parks and green spaces, not on the walk',
      'Land Kärnten protected sites (INSPIRE, gis.ktn.gv.at, read 4 December 2026): Landschaftsschutzgebiet Millstätter See-Süd and Natura 2000 site (SCI) Millstätter See Süd; no designation ordinance with a dog clause in RIS (data.bka.gv.at, Landesrecht Kärnten, searched 4 December 2026)',
      ...CARINTHIA_SOURCES,
    ],
    links: [],
    line: { km: 7.9, ascent: 91, time: '2:10' },
    itName: 'Lungo la riva sud del Millstätter See da Seeboden',
    it: {
      gloss: 'da Seeboden lungo il Süduferweg e il sentiero in riva al lago sulla sponda sud boscosa del Millstätter See, e ritorno un po’ più in alto sulla strada forestale della ciclabile del lago',
      desc: 'Una facile camminata lungo la sponda sud boscosa del Millstätter See da Seeboden, su uno stretto sentiero vicino all’acqua e ritorno un po’ più in alto su una strada forestale. 7,9 km, circa 2 h 10.',
      tips: 'Parti dal parcheggio sopra il Seehotel Steiner a Seeboden: circa 7,9 km con 91 m di dislivello, circa 2 h 10 a passo di camminata. L’ente turistico lo consiglia in tutti i mesi; in inverno il sentiero in ombra lungo la riva può essere ghiacciato.',
      terrainType: 'Stradina sul lago, sentiero in riva al lago e strada forestale',
      shadeDesc: 'Quasi tutto all’ombra: il sentiero in riva al lago e la strada forestale attraversano il bosco sulla sponda sud esposta a nord; il Süduferweg vicino alle case è più aperto.',
      terrainDesc: 'Una facile camminata quasi in piano sulla tranquilla sponda sud boscosa del Millstätter See, di fronte a Seeboden e Millstatt: lungo la stradina sul lago, poi su uno stretto sentiero nel bosco proprio accanto all’acqua, con vista sul lago, e ritorno un po’ più in alto sulla strada forestale della ciclabile del lago. L’ente turistico lo definisce probabilmente il sentiero più bello della sponda sud.',
      waterDesc: 'Il lago è accanto al sentiero, ma tieni il cane fuori dai canneti; nessuna fontana lungo il percorso. Locande e hotel alla partenza a Seeboden. Porta acqua e una ciotola.',
      dogNotes: 'Seeboden am Millstätter See non ha un’ordinanza propria sul guinzaglio su oesterreich.gv.at, quindi vale lo standard ORMA per la Carinzia; gran parte del percorso è nell’area di tutela del paesaggio Millstätter See-Süd e nel sito Natura 2000 Millstätter See Süd. ' + CARINTHIA_LAW_IT,
      startLabel: 'Punto di partenza escursioni sopra il Seehotel Steiner, Seeboden',
      alt: 'Un lago calmo e azzurro con un salice e una piccola barca sulla riva in primo piano, e le case e la chiesa di Seeboden sulla riva opposta sotto montagne verdi e boscose in un cielo estivo',
      credit: 'Seeboden vista attraverso il Millstätter See, dal Süduferweg vicino alla partenza',
      start: 'Parti dal punto di partenza escursioni vicino al parcheggio pubblico sopra il Seehotel Steiner, nella parte sud di Seeboden, vicino all’imbarcadero Seeboden Steiner, dove l’ente turistico fa partire il percorso.',
      sequence: 'Cammina verso est lungo il Süduferweg, una tranquilla stradina asfaltata tra le case sul lago e lo Strandschlössl. Dove finisce la stradina, prosegui sullo stretto sentiero in riva al lago, il sentiero n. 2, nel bosco vicino all’acqua del Millstätter See. All’incrocio dove finisce il sentiero in riva al lago, sali sulla strada forestale della ciclabile del Millstätter See R2B e seguila verso ovest, un po’ più in alto sopra il lago, finché ritrova il Süduferweg. Torna alla partenza lungo il Süduferweg.',
      switches: 'Verso est lungo il Süduferweg oltre lo Strandschlössl; il sentiero in riva al lago n. 2 nel bosco fino alla sua fine; su sulla strada forestale della R2B e verso ovest sopra il lago; ritorno lungo il Süduferweg alla partenza.',
      hazards: [
        'Il primo e l’ultimo chilometro sono sul Süduferweg, una stradina asfaltata percorsa dalle auto dirette alle case e agli hotel sul lago: tieni il cane al guinzaglio corto',
        'Il sentiero in riva al lago è stretto, con radici e brevi saliscendi vicino all’acqua; sulla sponda in ombra esposta a nord in inverno può restare ghiacciato: fai attenzione a dove metti i piedi e alle zampe del cane',
        'Tieni il cane fuori dai canneti e dall’acqua lungo la riva, che è un’area protetta per gli uccelli acquatici',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/de/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Seeboden batch 1 (Tourismusverband Seeboden am Millstätter See on Outdooractive)',
  at: '2026-12-04T22:00:00.000Z',
  source: {
    portal: 'Tourismusverband Seeboden am Millstätter See on Outdooractive',
    publisher: 'Tourismusverband Seeboden am Millstätter See (on Outdooractive)',
    operator: 'Tourismusverband Seeboden am Millstätter See',
    authority: 'Tourismusverband Seeboden am Millstätter See',
    tag: 'tourist board',
    name: 'Tourismusverband Seeboden',
    header: () => 'Tourismusverband Seeboden am Millstätter See on Outdooractive, screen of 4 December 2026; Austrian dog standard of 27 October 2026; trail-running page with a measured walking time (owner, 2 December 2026)',
    pageLabel: w => `Tourismusverband Seeboden on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
    guideLabel: w => `Tourismusverband Seeboden, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `Tourismusverband Seeboden on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with the first walk on the Millstätter See: the south-shore path from Seeboden.',
  walks,
};

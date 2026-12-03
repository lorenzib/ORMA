// Chablais batch 2, built 3 December 2026 from the owner's answers on the holds of Chablais batch 1
// (lorenzib/ORMA#1806; queue rows 41 and 45 are already done there).
// Châtillon-sur-Cluses – Cluses (Haut-Giffre Tourisme): the board's line turns round 65 m along the Avenue de
// Châtillon (D902, primary) in Cluses. Owner, 3 Dec 2026: "Yes, stop before the road": the line stops where the
// path meets the avenue (scouting/batches/chablais-2/806310019.gpx, the board's line cut at OSM node 6318563195),
// and the km, climb and time are measured by ORMA (EU-DEM 25 m, DIN 33466).
// Belle Etoile (Région Dents du Midi, Outdooractive 55241388): owner said build the loop (the "variante
// prolungamento" to Susanfe is an onward option), but no photo on the walk was found on Commons or Mapillary,
// so it is a photo-only hold for the backoffice sheet.
// Funnel, holds and sources: shared notes screen-chablais.md.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const HGT = {
  name: 'Haut-Giffre Tourisme',
  publisher: 'Haut-Giffre Tourisme (the tourist office of the Giffre valley, on Outdooractive)',
  operator: 'Haut-Giffre Tourisme',
  authority: 'Haut-Giffre Tourisme',
  portal: 'Haut-Giffre Tourisme on Outdooractive',
  tag: 'tourist board',
};

const walks = [
  {
    id: 'haut-giffre-chatillon-sur-cluses-to-cluses',
    oa: 806310019,
    source: HGT,
    name: 'Châtillon-sur-Cluses down to Cluses and back',
    slug: 'chatillon-sur-cluses-to-cluses-and-back',
    gloss: 'an easy walk from the church of Châtillon-sur-Cluses down through woods, quiet hamlets and apple orchards to the edge of Cluses in the Arve valley, and back up the same way',
    pageName: 'Strada da Châtillon-sur-Cluses a Cluses',
    loop: true,
    shape: 'out-and-back',
    quote: 'Distanza 5 km · Durata 1:30 h · Salita 255 m · Discesa 255 m · T1 Facile · “Alla fine del sentiero si arriva a Cluses e si deve tornare indietro per tornare al punto di partenza”',
    area: 'Châtillon-sur-Cluses church – Route de la Côte – Chemin de Brizac – the Avenue de Châtillon in Cluses, and back',
    km1: 5,
    distance: 4.7,
    elevation: 260,
    hours: '2',
    comment: 'Communes: Châtillon-sur-Cluses and Cluses. Outside every national or regional nature reserve, biotope order, wildlife reserve and Natura 2000 site (IGN Géoplateforme WFS). Out and back on the same path, as the board describes it. The board’s line turns round 65 m along the Avenue de Châtillon (D902, primary) in Cluses; owner, 3 Dec 2026: the line stops where the path meets the avenue, figures measured (4.7 km, 263 m up and 257 m down, about 2 h, EU-DEM 25 m, DIN 33466). Roads: the Route de la Côte (unclassified, 1.26 km), the Chemin de Brizac lane (200 m) and the Impasse de la Côte (80 m), 33% of the line; no tertiary or bigger road. Board T1 Facile, no T2 in OSM. The page’s onward option to the Englennaz waterfall is not a variant. Dog rules: no commune or prefectoral order with a dog rule on the line found.',
    routeText: 'Official out and back from the church of Châtillon-sur-Cluses down to Cluses, as Haut-Giffre Tourisme publishes it on Outdooractive (5 km, 255 m up and down, 1:30 h, T1 Facile), on the board’s own line stopped where the path meets the Avenue de Châtillon, with ORMA-measured figures (4.7 km, 260 m, about 2 h).',
    startLabel: 'The church of Châtillon-sur-Cluses, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the church of Châtillon-sur-Cluses, where a wooden signpost with a headless horseman in the middle points to Cluses on the right.',
      sequence: 'From the foot of the church, take the Route de la Côte, which drops gently. After about 200 m, take the path on the right into the woods. Where it comes out on a lane, cross and take the path opposite, past a few houses with views of the Bargy, the Môle and the Arve valley below. Lower down the path rejoins the Route de la Côte for about 450 m, past apple orchards. At the junction at about 1.3 km, follow the Chemin de Brizac; after about 200 m the path goes back into the woods and drops towards Cluses. The walk ends where the path meets the Avenue de Châtillon, a busy main road at the edge of Cluses, about 2.4 km from the church. Turn back there and climb the same way to Châtillon-sur-Cluses.',
      switches: 'From the church down the Route de la Côte; right onto the woodland path after 200 m; across the lane and on down the path past the houses; back on the Route de la Côte past the orchards; the Chemin de Brizac at about 1.3 km; into the woods on the path at about 1.5 km; the Avenue de Châtillon at the edge of Cluses, about 2.4 km, the turning point; back the same way.',
    },
    routeNumbers: 'From the church of Châtillon-sur-Cluses, the signed path to Cluses down by the Route de la Côte and the Chemin de Brizac to the Avenue de Châtillon, as Haut-Giffre Tourisme describes it, then back the same way.',
    shapeNote: 'Out and back on the same path, as the board describes it. The board’s line turns round 65 m along the Avenue de Châtillon, a busy main road in Cluses; ORMA stops the line where the path meets the avenue: 4.7 km with 260 m of climb, about 2 h. These figures are measured by ORMA (EU-DEM 25 m, DIN 33466), not the board’s.',
    elevationText: 'Official out and back: 5 km, 255 m up and 255 m down, 1:30 h, T1 Facile, between 494 m and 743 m (Haut-Giffre Tourisme, Outdooractive 806310019). The line stops where the path meets the Avenue de Châtillon in Cluses: 4.7 km, 263 m up and 257 m down, between 513 m and 756 m, about 2 h, all measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      platform: 'commons',
      file: 'Cluses (51092034938).jpg',
      local: 'chatillon-sur-cluses-path-above-cluses.jpg',
      src: 'chablais-2/img/chatillon-sur-cluses-path-above-cluses.jpg',
      creator: 'Guilhem Vellut',
      licence: 'CC BY 2.0',
      licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
      date: '2 April 2021',
      distance: 10,
      credit: 'The path above Cluses in spring, on the walk',
      alt: 'A narrow stony path between a green grassy bank and a wire fence on a low stone wall, leading towards a wooded mountain under a blue sky, with young spring leaves and blossom',
    },
    shade: 46,
    heat: 'high',
    season: { months: [4, 5, 6, 7, 8, 9, 10, 11], source: { label: 'Haut-Giffre Tourisme on Outdooractive: recommended months April to November', url: OA(806310019), accessedAt: '2026-12-03' } },
    hazards: [
      'The walk turns back where the path meets the Avenue de Châtillon, a busy main road in Cluses: put your dog on a short lead before the end',
      'About 1.3 km is on the Route de la Côte, a quiet lane to the hamlets: keep your dog close for the odd car',
    ],
    terrainType: 'Woodland paths, a country lane and a farm track',
    shadeDesc: 'About half in the woods; the lane and the orchards are in the open.',
    terrainDesc: 'A short walk from the hillside village of Châtillon-sur-Cluses down to the edge of Cluses in the Arve valley, through woods and quiet hamlets with apple orchards that are full of fruit in autumn, with views of the Bargy, the Môle and the valley below. The board suggests it for the mild days of spring and autumn.',
    waterDesc: 'No fountain or stream is mapped along the path. Carry water for your dog, above all for the climb back from Cluses on warm days.',
    dogNotes: 'Keep your dog on a lead on the lane and at the end of the walk by the main road in Cluses.',
    tips: 'Start at the church of Châtillon-sur-Cluses: 4.7 km there and back with 260 m of climb, about 2 h as ORMA measures it. The way back is the climb. Best in spring and autumn, as the board says; on hot summer days go early.',
    desc: 'From the church of Châtillon-sur-Cluses down through woods and orchards to the edge of Cluses, and back up the same way: about 4.7 km, 2 h.',
    sources: [
      'IGN Géoplateforme WFS: the line is outside every national or regional nature reserve, biotope order, wildlife reserve and Natura 2000 site',
      'Communes de Châtillon-sur-Cluses and Cluses: no municipal or prefectoral order with a dog rule on the line was found online',
    ],
    links: [],
    line: { guidefile: 'chablais-2/806310019.gpx', km: 4.7, ascent: 260, time: '2:00' },
    itName: 'Da Châtillon-sur-Cluses giù a Cluses e ritorno',
    it: {
      gloss: 'una passeggiata facile dalla chiesa di Châtillon-sur-Cluses giù tra boschi, frazioni tranquille e meleti fino ai margini di Cluses nella valle dell’Arve, e ritorno in salita per la stessa via',
      desc: 'Dalla chiesa di Châtillon-sur-Cluses giù tra boschi e meleti fino ai margini di Cluses, e ritorno in salita per la stessa via: circa 4,7 km, 2 h.',
      tips: 'Parti dalla chiesa di Châtillon-sur-Cluses: 4,7 km andata e ritorno con 260 m di dislivello, circa 2 h secondo la misura di ORMA. La salita è al ritorno. Meglio in primavera e in autunno, come dice il portale; nelle giornate calde d’estate parti presto.',
      terrainType: 'Sentieri nel bosco, una stradina di campagna e una strada sterrata',
      shadeDesc: 'Circa metà nel bosco; la stradina e i meleti sono all’aperto.',
      terrainDesc: 'Una breve passeggiata dal villaggio collinare di Châtillon-sur-Cluses giù fino ai margini di Cluses nella valle dell’Arve, tra boschi e frazioni tranquille con meleti carichi di frutti in autunno, con vista sul Bargy, sul Môle e sulla valle sottostante. Il portale la consiglia per le giornate miti di primavera e d’autunno.',
      waterDesc: 'Lungo il sentiero non risultano fontane né ruscelli. Porta acqua per il cane, soprattutto per la risalita da Cluses nelle giornate calde.',
      dogNotes: 'Tieni il cane al guinzaglio sulla stradina e alla fine del percorso vicino alla strada principale di Cluses.',
      startLabel: 'La chiesa di Châtillon-sur-Cluses, la partenza ufficiale',
      alt: 'Uno stretto sentiero sassoso tra una scarpata erbosa verde e una rete metallica su un muretto di pietra, verso una montagna boscosa sotto un cielo azzurro, con foglie giovani e fioriture primaverili',
      credit: 'Il sentiero sopra Cluses in primavera, sul percorso',
      start: 'Parti dalla chiesa di Châtillon-sur-Cluses, dove un cartello di legno con un cavaliere senza testa al centro indica Cluses a destra.',
      sequence: 'Ai piedi della chiesa prendi la Route de la Côte, che scende dolcemente. Dopo circa 200 m prendi il sentiero a destra che entra nel bosco. Dove sbuca su una stradina, attraversala e prendi il sentiero di fronte, oltre alcune case con vista sul Bargy, sul Môle e sulla valle dell’Arve sottostante. Più in basso il sentiero torna sulla Route de la Côte per circa 450 m, tra i meleti. All’incrocio a circa 1,3 km segui il Chemin de Brizac; dopo circa 200 m il sentiero rientra nel bosco e scende verso Cluses. Il percorso finisce dove il sentiero incontra l’Avenue de Châtillon, una strada principale trafficata ai margini di Cluses, a circa 2,4 km dalla chiesa. Torna indietro lì e risali per la stessa via a Châtillon-sur-Cluses.',
      switches: 'Dalla chiesa giù per la Route de la Côte; a destra sul sentiero nel bosco dopo 200 m; attraverso la stradina e avanti in discesa sul sentiero oltre le case; di nuovo sulla Route de la Côte tra i meleti; il Chemin de Brizac a circa 1,3 km; nel bosco sul sentiero a circa 1,5 km; l’Avenue de Châtillon ai margini di Cluses, a circa 2,4 km, il punto di ritorno; ritorno per la stessa via.',
      hazards: [
        'Il percorso torna indietro dove il sentiero incontra l’Avenue de Châtillon, una strada principale trafficata di Cluses: prima della fine tieni il cane al guinzaglio corto',
        'Circa 1,3 km sono sulla Route de la Côte, una stradina tranquilla verso le frazioni: tieni il cane vicino per qualche auto di passaggio',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Chablais batch 2 (Haut-Giffre Tourisme)',
  at: '2026-12-03T18:00:00.000Z',
  source: { ...HGT, header: () => 'Chablais batch 2, a walk from Haut-Giffre Tourisme on Outdooractive' },
  countNote: 'with the first Haut-Giffre Tourisme walk: Châtillon-sur-Cluses down to Cluses and back.',
  walks,
};

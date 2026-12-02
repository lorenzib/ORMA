// Trentino batch 3 (outside the Dolomites box), from the 30 November 2026 screen of Outdooractive tours
// published by Garda Trentino. Sentiero dell’Olivo, Arco: the page offers a signed “Shortcut” after
// point 8; by the owner’s 30 Nov rule (“Yes, board’s line”) a parallel path is built as the board’s own
// drawn line, without offering the shortcut. Arco: lead line from the Regolamento intercomunale di polizia urbana (DCC 50 of 30 Dec 2024), found 2 Dec 2026.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const GARDA = {
  name: 'Garda Trentino',
  publisher: 'Garda Trentino (APT Garda Trentino, on Outdooractive)',
  operator: 'Garda Trentino',
  authority: 'Garda Trentino',
  portal: 'Garda Trentino on Outdooractive',
};
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `trentino-3/img/${file}` });

const walks = [
  {
    id: 'arco-sentiero-dell-olivo',
    oa: 805823235,
    source: GARDA,
    name: 'The Sentiero dell’Olivo in Arco',
    slug: 'sentiero-dell-olivo-arco',
    gloss: 'old-town lanes from Arco’s Viale delle Palme up past the castle, a path through the olive groves at the foot of the Coste di Baone to the thousand-year-old Olif de Bòtes, down to Vigne, over the Dosso di Romarzollo and back through the Stranfora gate',
    pageName: 'Sentiero dell’Olivo',
    loop: true,
    quote: 'Distanza 7,2 km · Durata 3:00 h · Salita 300 m · Discesa 300 m · Difficoltà T1',
    area: 'Arco – Castello – Coste di Baone – Vigne – Dosso di Romarzollo',
    km1: 7.2,
    distance: 7.2,
    elevation: 300,
    hours: '3',
    comment: 'Commune: Arco (Regolamento intercomunale di polizia urbana, DCC 50 of 30 Dec 2024, Art. 28 c.1: dogs on a lead of at most 1.5 m; the regulation covers the whole commune, Art. 1; c.2: dogs may not drink straight from public fountains). No park, reserve or Natura 2000 site. Roads: Strada Varignano Padaro, a tertiary road, about 100 m on the line (130 m near it), under 300 m; village lanes, Via Lomego and the pedestrian streets of the old town together under half the walk. Grade T1. The page offers a signed shortcut after point 8 (5 km, 175 m): by the owner’s 30 Nov rule the walk is built as the board’s own drawn line, and the shortcut is not offered. The line keeps off the Coste di Baone walk’s steep OSM T4 pitch, which stays held. High point 230 m: a winter walk.',
    startLabel: 'The Garda Trentino info point on Viale delle Palme in Arco, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the info point on Viale delle Palme in Arco, by the Art Nouveau Casinò; Garda Trentino suggests parking at Caneve, five minutes’ walk from the centre, or in one of the town’s paid car parks.',
      sequence: 'Walk towards the centre, past the collegiate church of Santa Maria Assunta, and take the climb towards Arco castle. From here the olive groves of Arco begin. Where the road climbs towards Laghel, take the path that winds along the foot of the Coste di Baone among scree, dry-stone walls and olive trees, with viewpoints on the way. After about 3 km the path meets the asphalt road to Padaro: go down it a few hundred metres to the Olif de Bòtes, an olive tree thought to be 900 to 1,000 years old, then come back up and take the path down on the right to the village of Vigne. Pass the church and climb again over the Dosso di Romarzollo, an olive-covered hill between Vigne and Arco. Walk along Via Lomego past the Arboreto, the archduke’s old villa park, go through the Stranfora arch, the old town gate, into the medieval centre, and follow Via Vergolano back to the start.',
      switches: 'Viale delle Palme towards the centre; past the collegiate church; the climb towards the castle; at the road to Laghel, the path along the foot of the Coste di Baone; after about 3 km, the asphalt road to Padaro down to the Olif de Bòtes and back; the path down on the right to Vigne, past the church; over the Dosso di Romarzollo; Via Lomego past the Arboreto; the Stranfora arch into the old town; Via Vergolano back to Viale delle Palme.',
    },
    routeNumbers: 'From the info point on Viale delle Palme in Arco, through the centre and up towards the castle, the path along the foot of the Coste di Baone, the road to Padaro down to the Olif de Bòtes and back, the path down to Vigne, over the Dosso di Romarzollo, Via Lomego past the Arboreto, the Stranfora arch and Via Vergolano back to the start.',
    shapeNote: 'A loop from Viale delle Palme in Arco, as Garda Trentino publishes it (7.2 km, 300 m up and down, 3:00 h), with its fourteen installations on olive growing. The page’s signed shortcut is not drawn.',
    elevationText: 'Official: 7.2 km, 300 m up and down, 3:00 h, T1, between 88 m and 230 m (Garda Trentino on Outdooractive).',
    photo: {
      ...MLY, ...img('trentino-arco-sentiero-dell-olivo.jpg'),
      key: '7208102252575590',
      creator: 'mich74',
      date: '29 November 2023',
      distance: 0,
      credit: 'The path through the olive groves of Arco, below the Coste di Baone',
      alt: 'A gravel path runs past a low dry-stone wall and a signpost, between grassy olive groves and a pale scree slope with autumn trees, in low sunshine',
    },
    shade: 15,
    heat: 'high',
    hazards: [
      'Little shade among the olive groves and below the rock faces: in summer go early or late, and carry water for your dog',
      'About 100 m on Strada Varignano Padaro and a few hundred metres on the road down to the Olif de Bòtes: keep your dog close for traffic',
      'The start and end are in the lanes and pedestrian streets of Arco’s old town: keep your dog close',
    ],
    terrainType: 'Old-town lanes, gravel paths and quiet roads through olive groves',
    shadeDesc: 'Mostly open among the olive trees and below the Coste di Baone; some shade in the old town and the Arboreto.',
    terrainDesc: 'A loop through the olive groves of Arco, with more than 40,000 olive trees between the town and the rock faces of the Coste di Baone. Fourteen installations along the way tell the story of olive growing on Lake Garda: history, soils, the local Casaliva variety, the harvest and the oil mill. The path passes dry-stone walls, scree and viewpoints over the valley to the Olif de Bòtes, one of the oldest olive trees on Lake Garda, then goes through the village of Vigne and over the Dosso di Romarzollo back into the medieval centre.',
    waterDesc: 'OSM maps drinking water in Arco at the start, among them the Fontana del Mosè at about km 0.3, at about km 0.8, km 2.5 and km 4.2 on the way, and several more between km 6.3 and km 6.7 back in town. Bring a bowl for your dog.',
    tips: 'Park at Caneve or in one of Arco’s paid car parks, as Garda Trentino suggests: 7.2 km with 300 m of climb in about 3 h. Best from autumn to spring: in summer the olive groves are hot and open.',
    desc: 'A loop through the olive groves of Arco, past the castle and along the foot of the Coste di Baone to the thousand-year-old Olif de Bòtes, through Vigne and back into the medieval centre. 7.2 km, about 3 h.',
    dogNotes: 'Keep your dog on a lead of at most 1.5 m: Arco’s police regulation requires one, and dogs may not drink straight from the public fountains, so bring a bowl. The path runs through working olive groves: keep your dog out of the trees, especially at harvest time in October and November.',
    sources: ['Comune di Arco, Regolamento intercomunale di polizia urbana (DCC 50 of 30 December 2024), Art. 28 c.1: dogs must be kept on a lead of at most 1.5 m; c.2: dogs may not drink straight from public fountains; Art. 1: the regulation applies to the whole commune', 'No park, reserve or Natura 2000 site on the line'],
    links: [{ label: 'Comune di Arco, Regolamento intercomunale di polizia urbana (PDF), Art. 28', url: 'https://www.comune.arco.tn.it/content/download/5638/122700/5/Regolamento_intercomunale_polizia_urbana.pdf' }],
    line: { km: 7.2, ascent: 300, time: '3:00' },
    itName: 'Il Sentiero dell’Olivo ad Arco',
    it: {
      more: { 'Fontana del Mosé': 'Fontana del Mosé' }, // OSM fountain name on the line
      gloss: 'vicoli del centro storico da viale delle Palme ad Arco fin sotto il castello, un sentiero tra gli olivi ai piedi delle Coste di Baone fino al millenario Olif de Bòtes, giù fino a Vigne, oltre il Dosso di Romarzollo e ritorno per l’arco di Stranfora',
      desc: 'Un anello tra gli olivi di Arco, oltre il castello e ai piedi delle Coste di Baone fino al millenario Olif de Bòtes, attraverso Vigne e ritorno nel centro medievale. 7,2 km, circa 3 h.',
      tips: 'Parcheggia a Caneve o in uno dei parcheggi a pagamento di Arco, come suggerisce Garda Trentino: 7,2 km con 300 m di dislivello in circa 3 h. Ideale dall’autunno alla primavera: d’estate l’olivaia è calda e scoperta.',
      terrainType: 'Vicoli del centro storico, sentieri in ghiaia e strade tranquille tra gli olivi',
      shadeDesc: 'Per lo più scoperto tra gli olivi e sotto le Coste di Baone; un po’ d’ombra nel centro storico e all’Arboreto.',
      terrainDesc: 'Un anello nell’olivaia di Arco, con oltre 40.000 olivi tra la città e le pareti rocciose delle Coste di Baone. Quattordici installazioni lungo il percorso raccontano la coltivazione dell’olivo nel Garda Trentino: storia, terreni, la varietà autoctona Casaliva, la raccolta e il frantoio. Il sentiero passa tra muretti a secco, pietraie e punti panoramici sulla valle fino all’Olif de Bòtes, uno degli olivi più antichi del Garda, poi attraversa il paese di Vigne e il Dosso di Romarzollo per tornare nel centro medievale.',
      waterDesc: 'OSM segna acqua potabile ad Arco alla partenza, tra cui la Fontana del Mosè verso il km 0,3, verso il km 0,8, il km 2,5 e il km 4,2 lungo il percorso, e diverse altre tra il km 6,3 e il km 6,7 al rientro in città. Porta una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio, lungo al massimo 1,5 m: il regolamento di polizia urbana di Arco lo richiede, e i cani non possono bere direttamente dalle fontane pubbliche, quindi porta una ciotola. Il sentiero attraversa oliveti coltivati: tieni il cane lontano dagli alberi, soprattutto durante la raccolta di ottobre e novembre.',
      startLabel: 'Il punto info di Garda Trentino in viale delle Palme ad Arco, la partenza ufficiale',
      alt: 'Un sentiero in ghiaia passa accanto a un basso muretto a secco e a un cartello, tra oliveti erbosi e una chiara pietraia con alberi autunnali, nel sole basso',
      credit: 'Il sentiero tra gli olivi di Arco, sotto le Coste di Baone',
      start: 'Parti dal punto info in viale delle Palme ad Arco, accanto al Casinò liberty; Garda Trentino suggerisce di parcheggiare a Caneve, a cinque minuti a piedi dal centro, o in uno dei parcheggi a pagamento della città.',
      sequence: 'Avviati verso il centro, supera la Collegiata di Santa Maria Assunta e imbocca la salita verso il Castello di Arco. Da qui inizia l’olivaia di Arco. All’incrocio con la strada che sale verso Laghel, prendi il sentiero che si snoda ai piedi delle Coste di Baone tra pietraie, muretti a secco e olivi, con punti panoramici lungo la via. Dopo circa 3 km il sentiero incrocia la strada asfaltata per Padaro: scendi per qualche centinaio di metri fino all’Olif de Bòtes, un olivo di 900–1.000 anni, poi torna sui tuoi passi e prendi il sentiero che scende sulla destra verso il paese di Vigne. Supera la chiesa e risali sul Dosso di Romarzollo, una collina coltivata a olivi tra Vigne e Arco. Percorri via Lomego costeggiando l’Arboreto, l’antico parco della villa dell’arciduca, attraversa l’arco di Stranfora, l’antica porta della città, entra nel centro medievale e segui via Vergolano fino alla partenza.',
      switches: 'Viale delle Palme verso il centro; oltre la Collegiata; la salita verso il castello; all’incrocio con la strada per Laghel, il sentiero ai piedi delle Coste di Baone; dopo circa 3 km, la strada asfaltata per Padaro giù fino all’Olif de Bòtes e ritorno; il sentiero che scende a destra verso Vigne, oltre la chiesa; il Dosso di Romarzollo; via Lomego lungo l’Arboreto; l’arco di Stranfora nel centro storico; via Vergolano fino a viale delle Palme.',
      hazards: [
        'Poca ombra tra gli olivi e sotto le pareti di roccia: d’estate parti presto o tardi e porta acqua per il cane',
        'Circa 100 m sulla strada Varignano–Padaro e qualche centinaio di metri sulla strada che scende all’Olif de Bòtes: tieni il cane vicino per il traffico',
        'La partenza e l’arrivo sono nei vicoli e nelle vie pedonali del centro storico di Arco: tieni il cane vicino',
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
  batch: 'Trentino batch 3 (Arco, Sentiero dell’Olivo)',
  at: '2026-12-01T18:00:00.000Z',
  source: { ...GARDA, tag: 'tourist board', header: () => 'Trentino batch 3, board walk on Outdooractive' },
  countNote: 'with the Sentiero dell’Olivo through the olive groves of Arco.',
  walks,
};

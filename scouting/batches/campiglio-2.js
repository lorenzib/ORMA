// APT Madonna di Campiglio batch 2 (queue rows 12 and 52, screen of 6 December 2026):
// San Lorenzo above Condino (Valle del Chiese, open all year) and the Vallesinella waterfalls to Malga Brenta Bassa.
// Winter: 1 of 2 good all winter (San Lorenzo, 635 m, the page says it can be walked all year).
// Row 12 funnel (232 board tours): 17 out by title (town and historic centres, golf, resort tours, DBT variants),
// 76 over the size limits, 11 T3, cables or via ferrata, 10 duplicates, 31 pre-held (lift starts at Doss del
// Sabion, Pradalago, Spinale and Grostè; DBT hut stages; published Difficile; and the three Le Sole routes
// 806294141, 804069452 and 806293906, whose pages mention snowshoes: owner rule of 6 Dec). 87 drawn dry: many
// stop on OSM gaps; the rest are held for grade on OSM, the nature rule, roads, photos or the winter quota.
// Held for the winter quota (summer walks that pass but would take the batch under 30%):
// Vallesinella Alta – Casinei – Cascate di Mezzo (51359434; also two short out-and-backs the router adds off the
// board's line at km 2.41 and 11.78). Photo-only holds go to the backoffice sheet (see scouting/log.md).
// Row 52 (APT Valli di Sole, Peio e Rabbi): all 14 in-size walks were screened on 3 Dec (val-di-sole-1.js);
// re-checked on 6 Dec, nothing new to build.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const CAMPIGLIO = {
  name: 'Madonna di Campiglio APT',
  publisher: 'Madonna di Campiglio Azienda per il Turismo (on Outdooractive)',
  operator: 'Madonna di Campiglio Azienda per il Turismo',
  authority: 'Madonna di Campiglio Azienda per il Turismo',
  portal: 'Madonna di Campiglio APT on Outdooractive',
};

const PNAB_NORME = 'https://www.pnab.it/getFile?type=allegato&id=2464&code=e2d7b13498a021db381eaf04ded24d58';
const PNAB_FAUNA = 'https://www.pnab.it/it/ente/regolamento-fauna';
const PNAB_RULE = 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (Variante 2018, Giunta provinciale deliberation 2029 of 13 December 2019), Art. 28 c.6 c: dogs must always be kept on a lead in the park';
const PNAB_LINKS = [
  { label: 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (PDF), Art. 28', url: PNAB_NORME },
  { label: 'Parco Naturale Adamello Brenta, rules on wildlife and dogs', url: PNAB_FAUNA },
];
const BORGO_CHIESE_REG = 'https://www.comune.borgochiese.tn.it/content/download/509/6887/8/Allegato%2Balla%2Bdelibera%2B20_2017%2Bregolamento.pdf';
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `campiglio-2/img/${file}` });

const walks = [
  {
    id: 'campiglio-condino-san-lorenzo',
    oa: 808950028,
    source: CAMPIGLIO,
    name: 'San Lorenzo above Condino, by the paths of the Great War',
    slug: 'condino-san-lorenzo-grande-guerra',
    gloss: 'a short woodland loop from the Bicigrill at Condino in the Valle del Chiese, up a path past First World War posts and a gun emplacement cut into the rock to the old church of San Lorenzo on its wooded hill, and back down to the river and along a farm lane, open all year',
    pageName: 'San Lorenzo - Itinerari della Grande Guerra',
    loop: true,
    quote: 'Facile · Distanza 4,1 km · Durata 1:30 h · Salita 223 m · Discesa 223 m · Punto più alto 635 m · Punto più basso 413 m · “l’itinerario è percorribile tutto l’anno”',
    area: 'Condino – San Lorenzo (Borgo Chiese, Valle del Chiese)',
    km1: 4.1,
    distance: 4.1,
    elevation: 223,
    hours: '1.5',
    comment: 'A loop, as the board draws it (4.1 km, 223 m up and down, 1:30 h, Facile); drawn 4.07 km. The board’s own line goes out and back about 75 m at km 0.93, to the First World War gun emplacement cut into the rock that the page says can be visited (side trip named by place). The page also offers an optional extension from the church on to Palazzo Rango (600 m more of climb): not on the line, not a variant of the walk (owner rule of 3 Dec). Commune: Borgo Chiese (Condino) over the whole line; Regolamento per la detenzione e circolazione di animali (DCC 20 of 20 June 2017, read live on 6 Dec 2026), Art. 7 c.1, a lead in streets, squares and places open to public transit, and Art. 9 c.1, a lead in places meant only for walking and pedestrian transit: lead line. Protected areas (Trentino WFS): 42 of 66 line points lie in a parco fluviale of the Rete di Riserve; no park, Natura 2000 site or reserve with a dog rule of its own. Roads: no tertiary or bigger road; 1.19 km of unclassified farm lane on the way back (29%), 350 m of the Valle del Chiese cycleway at the start; the rest path and track. OSM sac_scale: about 2.3 km mountain_hiking (T2) on the path up and down: caution line. Shade 60% on OSM woods. A walk in the woods to a hilltop church with war remains along the path, not a town or history walk through a village. The page says it can be walked all year; top 635 m: a winter walk. No Stato line on the page; no snowshoes mentioned. Photo: the leaf-covered path between low stone walls above the church, Mapillary (handheld), 3 m from the line.',
    startLabel: 'The Bicigrill Condino at Bersaglio, on the Valle del Chiese cycleway, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Bicigrill Condino at Bersaglio, on the Valle del Chiese cycleway just outside Condino, where there is a large car park. By bus, get off in the centre of Condino and walk about 10 minutes along the cycleway to the Bicigrill.',
      sequence: 'Behind the Bicigrill a bridge crosses the river to the cycleway, where the walk begins. Follow the path that climbs from the cycleway: it is steep at first and easier after about ten minutes. On the way up you pass an old First World War guard post and, a short way off the path, a gun emplacement cut into the rock that you can look inside. At a junction where a stream feeds a water trough made from a tree trunk, keep left and carry on uphill; about ten minutes later you reach the church of San Lorenzo, with trenches around it. For the way back, carry on north on the path that drops down the hillside to a bridge over the Chiese. Cross it and turn south along the farm lane: in about five minutes you are back at the start.',
      switches: 'The bridge behind the Bicigrill on to the cycleway; the path up past the war guard post; the short side trip to the gun emplacement in the rock; left at the junction with the log water trough; the church of San Lorenzo; north down the hillside path to the bridge over the Chiese; south along the farm lane back to the Bicigrill.',
    },
    routeNumbers: 'No route number on the board’s page: the signed path from the Bicigrill Condino up to the church of San Lorenzo, down to the bridge over the Chiese and back along the farm lane.',
    shapeNote: 'A loop, as Madonna di Campiglio APT draws it: up through the woods to the church of San Lorenzo and back by the river (4.1 km, 1:30 h), with a short side trip of about 75 m each way to the gun emplacement near km 0.9.',
    elevationText: 'Official: 4.1 km, 223 m up and down, 1:30 h, Facile, between 413 m and 635 m (Madonna di Campiglio APT on Outdooractive).',
    sideTrips: [{ km: 0.93, note: 'The board’s own line goes about 75 m off the path and back to the First World War gun emplacement cut into the rock, which the page says can be visited.' }],
    photo: {
      ...MLY, ...img('trentino-808950028.jpg'),
      key: '546369523012591',
      creator: 'zonta72',
      date: '25 October 2015',
      distance: 3,
      credit: 'The path between low stone walls in the woods above the church of San Lorenzo, on the walk',
      alt: 'A path covered in brown autumn leaves curves between low dry-stone walls through a slope of thin trees, grass and pale limestone rocks',
    },
    shade: 60,
    heat: 'moderate',
    hazards: [
      'About 2.3 km of the path is graded T2 (mountain path), steep at the start: wear proper shoes and take it slowly with your dog',
      'The trenches and the gun emplacement are old war works with uneven ground and drops: keep your dog on a short lead there',
      'The start is on the Valle del Chiese cycleway and the way back is on a farm lane open to local traffic: keep your dog close for bikes and cars',
    ],
    terrainType: 'A woodland path, then a farm lane',
    shadeDesc: 'Mostly shaded in the woods on the climb and around the church; open along the farm lane by the river on the way back.',
    terrainDesc: 'A short walk for all ages in the Valle del Chiese, from the river at Condino up through the woods to the church of San Lorenzo, first mentioned in 1296 and rebuilt about 1526, with frescoes by the Baschenis, a family of travelling painters. Along the path are First World War works from the Italian front line: a guard post, a gun emplacement dug into the rock that you can step inside, and trenches around the church that you can walk through. The view from the top is wide; the board adds that the path is a favourite with photographers.',
    waterDesc: 'The page notes a stream about halfway, at the log water trough, and advises carrying a water bottle; the Bicigrill at the start has a bar. Bring a bowl for your dog.',
    tips: 'Park at the Bicigrill Condino or walk 10 minutes from the bus stop in Condino: 4.1 km and 223 m of climb, about 1 h 30. Open all year, and low enough for a winter day when the path is clear of ice; a torch helps for a look inside the gun emplacement.',
    desc: 'A short woodland loop from the Bicigrill at Condino, in the Valle del Chiese, up past First World War posts and a gun emplacement in the rock to the old church of San Lorenzo, and back by the river. 4.1 km, about 1 h 30, open all year.',
    dogNotes: 'Keep your dog on a lead: the Comune di Borgo Chiese’s animal regulation requires a lead on streets and places open to the public and on paths meant for walking. Keep it on a short lead at the trenches and the gun emplacement.',
    sources: [
      'Comune di Borgo Chiese, Regolamento per la detenzione e circolazione di animali (DCC 20 of 20 June 2017), Art. 7 c.1 and Art. 9 c.1: dogs on a lead on streets, squares and places open to public transit, and in places meant only for walking and pedestrian transit',
    ],
    links: [{ label: 'Comune di Borgo Chiese, Regolamento per la detenzione e circolazione di animali (PDF), Art. 7 and 9', url: BORGO_CHIESE_REG }],
    season: { months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], source: { label: 'Madonna di Campiglio APT, San Lorenzo - Itinerari della Grande Guerra (Outdooractive, recommended months; “l’itinerario è percorribile tutto l’anno”)', url: OA(808950028), accessedAt: '2026-12-06' } },
    line: { km: 4.1, ascent: 223, time: '1:30' },
    itName: 'San Lorenzo sopra Condino, sui sentieri della Grande Guerra',
    it: {
      gloss: 'un breve anello nel bosco dal Bicigrill di Condino, in Valle del Chiese, su per un sentiero oltre postazioni della Prima guerra mondiale e una postazione d’artiglieria scavata nella roccia fino all’antica chiesa di San Lorenzo sul suo colle boscoso, e ritorno giù fino al fiume e lungo una strada di campagna, percorribile tutto l’anno',
      desc: 'Un breve anello nel bosco dal Bicigrill di Condino, in Valle del Chiese, su oltre postazioni della Prima guerra mondiale e una postazione d’artiglieria nella roccia fino all’antica chiesa di San Lorenzo, e ritorno lungo il fiume. 4,1 km, circa 1 h 30, percorribile tutto l’anno.',
      tips: 'Parcheggia al Bicigrill di Condino o arriva a piedi in 10 minuti dalla fermata dell’autobus di Condino: 4,1 km e 223 m di dislivello, circa 1 h 30. Percorribile tutto l’anno e abbastanza basso per una giornata d’inverno quando il sentiero è libero dal ghiaccio; una pila aiuta per dare un’occhiata dentro la postazione d’artiglieria.',
      terrainType: 'Un sentiero nel bosco, poi una strada di campagna',
      shadeDesc: 'Per lo più all’ombra del bosco in salita e intorno alla chiesa; scoperto lungo la strada di campagna vicino al fiume al ritorno.',
      terrainDesc: 'Una breve passeggiata per tutte le età in Valle del Chiese, dal fiume a Condino su per il bosco fino alla chiesa di San Lorenzo, citata per la prima volta nel 1296 e ricostruita intorno al 1526, con affreschi dei Baschenis, famiglia di pittori itineranti. Lungo il sentiero si incontrano opere della Prima guerra mondiale del fronte italiano: un posto di guardia, una postazione d’artiglieria scavata nella roccia in cui si può entrare, e trincee intorno alla chiesa percorribili al loro interno. Dalla cima la vista è ampia; l’APT aggiunge che il sentiero è molto apprezzato dagli appassionati di fotografia.',
      waterDesc: 'La pagina segnala un ruscello a metà percorso, all’abbeveratoio ricavato da un tronco, e consiglia di portare una borraccia; al Bicigrill, alla partenza, c’è un bar. Porta una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio: il regolamento sugli animali del Comune di Borgo Chiese impone il guinzaglio sulle vie e nei luoghi aperti al pubblico e sui percorsi destinati alla passeggiata. Tienilo al guinzaglio corto alle trincee e alla postazione d’artiglieria.',
      startLabel: 'Il Bicigrill di Condino in località Bersaglio, sulla ciclabile della Valle del Chiese, la partenza indicata',
      alt: 'Un sentiero coperto di foglie marroni d’autunno curva tra bassi muretti a secco su un pendio di alberi sottili, erba e chiare rocce calcaree',
      credit: 'Il sentiero tra bassi muretti di pietra nel bosco sopra la chiesa di San Lorenzo, sul percorso',
      start: 'Parti dal Bicigrill di Condino in località Bersaglio, sulla ciclabile della Valle del Chiese appena fuori Condino, dove c’è un ampio parcheggio. In autobus, scendi nel centro di Condino e cammina circa 10 minuti lungo la ciclabile fino al Bicigrill.',
      sequence: 'Dietro il Bicigrill un ponte attraversa il fiume fino alla ciclabile, dove inizia il percorso. Segui il sentiero che sale dalla ciclabile: all’inizio è ripido e diventa più agevole dopo una decina di minuti. Salendo passi davanti a un vecchio posto di guardia della Prima guerra mondiale e, poco fuori dal sentiero, a una postazione d’artiglieria scavata nella roccia che si può visitare. A un incrocio dove un ruscello alimenta un abbeveratoio ricavato da un tronco, tieni la sinistra e continua a salire; una decina di minuti dopo arrivi alla chiesa di San Lorenzo, circondata dalle trincee. Per il ritorno prosegui verso nord sul sentiero che scende lungo il versante fino a un ponte sul Chiese. Attraversalo e prosegui verso sud sulla strada di campagna: in circa cinque minuti sei di nuovo alla partenza.',
      switches: 'Il ponte dietro il Bicigrill fino alla ciclabile; il sentiero in salita oltre il posto di guardia; la breve deviazione alla postazione d’artiglieria nella roccia; a sinistra all’incrocio con l’abbeveratoio nel tronco; la chiesa di San Lorenzo; verso nord giù per il sentiero fino al ponte sul Chiese; verso sud lungo la strada di campagna fino al Bicigrill.',
      hazards: [
        'Circa 2,3 km del sentiero sono di grado T2 (sentiero di montagna), ripido all’inizio: porta scarpe adatte e procedi con calma insieme al cane',
        'Le trincee e la postazione d’artiglieria sono vecchie opere di guerra con fondo irregolare e salti: lì tieni il cane al guinzaglio corto',
        'La partenza è sulla ciclabile della Valle del Chiese e il ritorno su una strada di campagna aperta al traffico locale: tieni il cane vicino per bici e auto',
      ],
    },
  },
  {
    id: 'campiglio-vallesinella-malga-brenta-bassa',
    oa: 51385799,
    source: CAMPIGLIO,
    name: 'Vallesinella: the Middle and Lower Falls and Malga Brenta Bassa',
    slug: 'vallesinella-cascate-malga-brenta-bassa',
    gloss: 'a woodland loop in the Adamello Brenta park from the Vallesinella car park above Madonna di Campiglio, past the Middle and Lower Vallesinella waterfalls and down forest tracks to Malga Fratte, with a short look into the gorge, then up the Val Brenta to the meadows of Malga Brenta Bassa and back to the falls',
    pageName: 'Lower and Middle Vallesinella Falls Tour',
    loop: true,
    quote: 'Facile · Distanza 6,5 km · Durata 3:00 h · Salita 348 m · Discesa 348 m · Punto più alto 1.525 m · Punto più basso 1.179 m',
    area: 'Vallesinella – Malga Fratte – Malga Brenta Bassa (Madonna di Campiglio, Adamello Brenta park)',
    km1: 6.5,
    distance: 6.5,
    elevation: 348,
    hours: '3',
    comment: 'A loop, as the board draws it (6.5 km, 348 m up and down, 3:00 h, Facile); drawn 6.79 km. The line is a lollipop: the first 0.64 km from the Vallesinella car park past the Rifugio Cascate di Mezzo is walked again at the end (walkedTwice rule); at km 3.47 the board’s own line goes about 70 m into the gorge on the Sentiero della Forra and back, the side trip the page suggests (“Vale la pena fare una deviazione alla scoperta delle forre”). Park: Parco Naturale Adamello Brenta over the whole line (Trentino WFS, 109 of 109 points), Art. 28 c.6 c: dogs always on a lead anywhere in the park; also ZSC IT3120177 Dolomiti di Brenta: the park’s lead rule covers it. Commune: Tre Ville; the park’s rule covers the whole walk. Roads: no tertiary or bigger road; 210 m of service road at the Vallesinella car park and 200 m of unclassified road at Prà della Casa (6%); the rest forest track (4.65 km) and path. OSM sac_scale: about 1 km mountain_hiking (T2) on the paths by the falls: caution line. Shade 84% on OSM woods. Access: the Vallesinella road has summer traffic limits and a shuttle bus from Madonna di Campiglio (late June to early September), as the page says. Not the Upper Falls tour (51359434, 6% shared). Top 1,525 m and the board’s months June to September: not a winter walk. No Stato line; no snowshoes mentioned. Photo: the Rifugio Cascate di Mezzo below the Middle Falls, Mapillary (handheld, August), 15 m from the line.',
    startLabel: 'The Vallesinella car park by the Rifugio Vallesinella, above Madonna di Campiglio, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Madonna di Campiglio follow the signs for Campiglio sud and drive on from Palù up the Vallesinella road to the car park by the Rifugio Vallesinella (paid, limited places), minding the summer traffic hours; from late June to early September a shuttle bus runs from Madonna di Campiglio.',
      sequence: 'From the Vallesinella car park walk down to the Middle Vallesinella Falls (Cascate di Mezzo) and the rifugio below them, then on to the Lower Falls (Cascate di Sotto). Carry on along the forest track towards Malga Fratte and then to the Prà della Casa area, where the track meets the road up from Sant’Antonio di Mavignola. By the Piazzale de le Bore car park the page suggests a short detour into the gorge, following the signs. Then follow the track up the Val Brenta to Malga Brenta Bassa, a good place for a picnic on the grass, and from there climb back to the Middle Falls and up to the car park.',
      switches: 'The Vallesinella car park; down to the Middle Falls and the Rifugio Cascate di Mezzo; the Lower Falls; the forest track past Malga Fratte to Prà della Casa; the short detour into the gorge by the Piazzale de le Bore; up the Val Brenta to Malga Brenta Bassa; back up to the Middle Falls and the car park.',
    },
    routeNumbers: 'From the Vallesinella car park down past the Middle and Lower Falls, the forest track by Malga Fratte to Prà della Casa, SAT path 323 up the Val Brenta to Malga Brenta Bassa, and back up to the Middle Falls and the car park.',
    shapeNote: 'A lollipop, as Madonna di Campiglio APT draws it: from the Vallesinella car park past the Middle Falls, round by the Lower Falls, Prà della Casa and Malga Brenta Bassa, and back the same way from the Middle Falls (6.5 km, 3:00 h), with a short side trip into the gorge.',
    elevationText: 'Official: 6.5 km, 348 m up and down, 3:00 h, Facile, between 1,179 m and 1,525 m (Madonna di Campiglio APT on Outdooractive).',
    walkedTwice: [
      { from: 0, to: 0.64, note: 'The Vallesinella car park down past the Rifugio Cascate di Mezzo on the way out, as the board’s line goes.' },
      { from: 6.15, to: 6.79, note: 'The same stretch back up from the Middle Falls to the car park (“risalire verso il punto di partenza”).' },
    ],
    sideTrips: [{ km: 3.47, note: 'The board’s own line goes about 70 m into the gorge on the Sentiero della Forra and back, the detour the page suggests (“Vale la pena fare una deviazione alla scoperta delle forre”).' }],
    photo: {
      ...MLY, ...img('trentino-51385799.jpg'),
      key: '496245021731772',
      creator: 'paracetamolo',
      date: '10 August 2020',
      distance: 15,
      credit: 'The Rifugio Cascate di Mezzo below the Middle Vallesinella Falls, on the walk',
      alt: 'Two white waterfalls drop over a dark rock ledge in a steep spruce forest above a stone hut with gazebos, umbrellas and picnic tables on a gravel path',
    },
    shade: 84,
    heat: 'low',
    hazards: [
      'About 1 km of the paths by the falls is graded T2 (mountain path): wear proper shoes and keep your dog on a short lead near the drops by the water',
      'The Vallesinella car park, the stretch at Prà della Casa and the Piazzale de le Bore car park have cars in summer: keep your dog close there',
      'The waterfalls and the gorge are busy in summer and the rocks by the water are wet and slippery: keep your dog away from the edges',
    ],
    terrainType: 'Forest tracks and woodland paths',
    shadeDesc: 'Shaded almost all the way in the spruce woods of the Vallesinella and the Val Brenta; open at the meadows of Malga Brenta Bassa.',
    terrainDesc: 'A gentle walk for families in the Vallesinella, the valley of waterfalls in the Adamello Brenta park below the Brenta Dolomites, suggested by the board for a day of uncertain weather when it is better not to go high. It leads, without much effort, to the Middle and Lower Vallesinella Falls, then down forest tracks through the woods to Malga Fratte and on up the Val Brenta to the meadows of Malga Brenta Bassa, an ideal place for a picnic and games on the grass. A short detour looks into the gorge.',
    waterDesc: 'The Rifugio Vallesinella at the start and the Rifugio Cascate di Mezzo by the Middle Falls serve food and drink; the page lists no fountain. Bring water and a bowl for your dog, and keep it out of the fast water by the falls.',
    tips: 'Check the Vallesinella summer traffic hours, or take the shuttle bus from Madonna di Campiglio (late June to early September): 6.5 km and 348 m of climb, about 3 h. From June to September; good on a cloudy day, when the peaks are hidden.',
    desc: 'A woodland loop from the Vallesinella car park above Madonna di Campiglio, past the Middle and Lower Vallesinella Falls and down to Malga Fratte, up the Val Brenta to the meadows of Malga Brenta Bassa and back to the falls. 6.5 km, about 3 h, June to September.',
    dogNotes: 'Keep your dog on a lead all the way: the Parco Naturale Adamello Brenta requires dogs on a lead at all times anywhere in the park. Keep it on a short lead by the waterfalls and the gorge.',
    sources: [PNAB_RULE, 'Comune di Tre Ville: the park’s lead rule covers the whole walk'],
    links: PNAB_LINKS,
    season: { months: [6, 7, 8, 9], source: { label: 'Madonna di Campiglio APT, Lower and Middle Vallesinella Falls Tour (Outdooractive, recommended months)', url: OA(51385799), accessedAt: '2026-12-06' } },
    line: { km: 6.5, ascent: 348, time: '3:00' },
    itName: 'Vallesinella: le Cascate di Mezzo e di Sotto e Malga Brenta Bassa',
    it: {
      gloss: 'un anello nel bosco nel Parco Adamello Brenta dal parcheggio di Vallesinella sopra Madonna di Campiglio, oltre le Cascate di Mezzo e di Sotto di Vallesinella e giù per strade forestali fino a Malga Fratte, con una breve deviazione nella forra, poi su per la Val Brenta fino ai prati di Malga Brenta Bassa e ritorno alle cascate',
      desc: 'Un anello nel bosco dal parcheggio di Vallesinella sopra Madonna di Campiglio, oltre le Cascate di Mezzo e di Sotto di Vallesinella e giù fino a Malga Fratte, su per la Val Brenta fino ai prati di Malga Brenta Bassa e ritorno alle cascate. 6,5 km, circa 3 h, da giugno a settembre.',
      tips: 'Informati sugli orari della mobilità estiva in Vallesinella, o prendi la navetta da Madonna di Campiglio (da fine giugno a inizio settembre): 6,5 km e 348 m di dislivello, circa 3 h. Da giugno a settembre; adatta a una giornata nuvolosa, quando le cime sono coperte.',
      terrainType: 'Strade forestali e sentieri nel bosco',
      shadeDesc: 'All’ombra quasi per tutto il percorso nei boschi di abete della Vallesinella e della Val Brenta; scoperto ai prati di Malga Brenta Bassa.',
      terrainDesc: 'Una passeggiata facile per famiglie in Vallesinella, la valle delle cascate del Parco Adamello Brenta sotto le Dolomiti di Brenta, che l’APT suggerisce per una giornata dal meteo incerto, quando è sconsigliato salire in quota. Porta, senza troppa fatica, alle Cascate di Mezzo e di Sotto di Vallesinella, poi giù per strade forestali nel bosco fino a Malga Fratte e su per la Val Brenta fino ai prati di Malga Brenta Bassa, luogo ideale per un picnic e giochi sull’erba. Una breve deviazione permette di scoprire la forra.',
      waterDesc: 'Il Rifugio Vallesinella alla partenza e il Rifugio Cascate di Mezzo presso le Cascate di Mezzo offrono ristoro; la pagina non indica fontane. Porta acqua e una ciotola per il cane, e tienilo lontano dall’acqua impetuosa delle cascate.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: il Parco Naturale Adamello Brenta impone di tenere sempre i cani al guinzaglio in tutto il territorio del Parco. Tienilo al guinzaglio corto presso le cascate e la forra.',
      startLabel: 'Il parcheggio di Vallesinella presso il Rifugio Vallesinella, sopra Madonna di Campiglio, la partenza indicata',
      alt: 'Due cascate bianche scendono da una parete di roccia scura in un ripido bosco di abeti sopra una baita di pietra con gazebo, ombrelloni e tavoli da picnic su un sentiero di ghiaia',
      credit: 'Il Rifugio Cascate di Mezzo sotto le Cascate di Mezzo di Vallesinella, sul percorso',
      start: 'Da Madonna di Campiglio segui le indicazioni per Campiglio sud e da Palù prosegui in auto sulla strada di Vallesinella fino al parcheggio presso il Rifugio Vallesinella (a pagamento, posti limitati), rispettando gli orari della mobilità estiva; da fine giugno a inizio settembre c’è un bus navetta da Madonna di Campiglio.',
      sequence: 'Dal parcheggio di Vallesinella scendi alle Cascate di Mezzo e al rifugio sotto di esse, poi prosegui fino alle Cascate di Sotto. Continua lungo la strada sterrata in direzione di Malga Fratte e poi verso la zona di Prà della Casa, dove la sterrata incrocia la strada che sale da Sant’Antonio di Mavignola. Presso il parcheggio Piazzale de le Bore la pagina suggerisce una breve deviazione nella forra, seguendo la segnaletica. Poi segui la strada su per la Val Brenta fino a Malga Brenta Bassa, ideale per un picnic sull’erba, e da lì risali alle Cascate di Mezzo e al parcheggio.',
      switches: 'Il parcheggio di Vallesinella; giù alle Cascate di Mezzo e al Rifugio Cascate di Mezzo; le Cascate di Sotto; la strada forestale oltre Malga Fratte fino a Prà della Casa; la breve deviazione nella forra presso il Piazzale de le Bore; su per la Val Brenta fino a Malga Brenta Bassa; ritorno alle Cascate di Mezzo e al parcheggio.',
      hazards: [
        'Circa 1 km dei sentieri presso le cascate è di grado T2 (sentiero di montagna): porta scarpe adatte e tieni il cane al guinzaglio corto vicino ai salti lungo l’acqua',
        'Il parcheggio di Vallesinella, il tratto di Prà della Casa e il parcheggio Piazzale de le Bore d’estate hanno traffico di auto: lì tieni il cane vicino',
        'D’estate le cascate e la forra sono frequentate e le rocce vicino all’acqua sono bagnate e scivolose: tieni il cane lontano dai bordi',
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
  batch: 'APT Madonna di Campiglio batch 2 (San Lorenzo above Condino, Vallesinella falls)',
  at: '2026-12-06T20:00:00.000Z',
  source: { ...CAMPIGLIO, tag: 'tourist board', header: () => 'APT Madonna di Campiglio batch 2, board walks on Outdooractive (queue rows 12 and 52)' },
  countNote: 'with two Trentino walks from Madonna di Campiglio APT: the year-round woodland loop to San Lorenzo above Condino in the Valle del Chiese, and the Vallesinella waterfalls to Malga Brenta Bassa.',
  walks,
};

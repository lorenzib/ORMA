// VISITPIEMONTE batch 1 (backoffice scouting lane, queue row 8, runs of 1–2 December 2026): stages 2A and 2B
// of "Sui passi di Tino Aime" above Susa, as VISITPIEMONTE (the Region's tourism agency) publishes them on
// Outdooractive. Both are one way with no return, so they are walked there and back on the same path (owner
// rule of 12 November 2026): km doubled, climb = published up + down, time measured (EU-DEM 25 m, DIN 33466).
// Not duplicates of the live stage 2 (piedmont-tino-aime-gravere-losa, #1713): measured 2 Dec 2026, 2A shares
// 4% of its one-way line with it (a shorter, steeper path to the same sanctuary) and 2B 2% (a side branch west
// from the Case Carboneri to Frais); 0–1% with the live stage 3. Coordinator call, 2 Dec 2026: build both.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const NATIONAL_RULE = 'the Italian national rule applies (Ministero della Salute dog ordinance, extended on 16 July 2026: a lead of at most 1.5 m in places open to the public and a muzzle carried)';
const NATIONAL = c => `${c}: no police or animal regulation with a lead or ban rule was found online, so ${NATIONAL_RULE}`;
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const NO_PARK = 'No park, reserve or Natura 2000 site on the line (OSM protected areas around the line, checked 2 Dec 2026: the nearest, the Arnodera – Colle Montabone site, lies entirely east of it)';
const TINO_AIME = 'Comune di Gravere – Sui passi di Tino Aime (the itinerary page)';
const TINO_LINK = { label: TINO_AIME, url: 'https://www.comune.gravere.to.it/it-it/vivere-il-comune/itinerari/sui-passi-di-tino-aime-45627-1-eae52467ade4fddb78740bee3c7d9d4a' };
const IMG = 'visitpiemonte-tino-aime-1/img/';

const walks = [
  {
    id: 'piedmont-tino-aime-gravere-losa-direct',
    oaId: '802961886',
    name: 'Gravere to Madonna della Losa by the direct path (Sui passi di Tino Aime, stage 2A)',
    slug: 'gravere-madonna-della-losa-direct-path-tino-aime',
    gloss: 'stage 2A of the “Sui passi di Tino Aime” trail, the short, steep way up from Gravere above Susa: by Bastia, the hamlet where the Val Susa painter lived, and a white road to Alteretto, then an old mule track through the woods to the sanctuary of Madonna della Losa, and back',
    pageName: 'Sui passi di Tino Aime | Tappa 2A da Gravere a Madonna della Losa',
    loop: false,
    quote: 'Media · Distanza 2,2 km · Durata 1:12 h · Salita 380 m · Discesa 0 m · Punto più alto 1.200 m · Punto più basso 820 m',
    area: 'Gravere – Bastia – Alteretto – Madonna della Losa (Gravere, Val di Susa)',
    km1: 2.2,
    distance: 4.4,
    elevation: 380,
    hours: '2.5',
    comment: 'Commune: Gravere (no commune dog rule found online: national rule). No park, reserve or Natura 2000 site on the line (OSM; the Arnodera – Colle Montabone site lies east of it). Roads: about 430 m of village street out and back (10%: Via Europa and Via Rubella in Gravere), no tertiary or bigger road; the rest white road, forest track and mule track. OSM sac_scale: about 1.6 km (out and back) T2 (mountain_hiking): caution line. Not the live stage 2 (piedmont-tino-aime-gravere-losa): 4% of the one-way line is shared. Top at 1,200 m: out of season in winter. Photo: the ruined Case Moranda in the woods on the walk, Commons, 9 m from the line.',
    startLabel: 'Gravere, Via Europa, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Gravere, above Susa, on Via Europa, the start the region gives; Gravere is served by SADEM buses.',
      sequence: 'Walk out of Gravere along the road to Bastia, the hamlet where the painter Tino Aime lived. From Bastia climb to Alteretto on a white road in good condition, where a Tino Aime panel stands. From Alteretto an old mule track climbs quickly through the woods, past the ruined Case Moranda, to Madonna della Losa, its sanctuary and the old charterhouse, with another panel and a wide view from Susa to the Rocciamelone. Come back the same way.',
      switches: 'Road from Gravere to Bastia; white road up to Alteretto; old mule track through the woods to Madonna della Losa; back the same way.',
    },
    routeNumbers: 'From Gravere along the road to Bastia, the white road to Alteretto and the old mule track to Madonna della Losa, as the region describes it, and back the same way.',
    shapeNote: 'VISITPIEMONTE (the Region’s tourism agency) publishes this stage one way on Outdooractive, uphill from Gravere to Madonna della Losa (2.2 km, 380 m up, 1 h 12), and gives no return. ORMA walks it there and back on the same path: 4.4 km with 380 m up and 380 m down. The time, about 2 h 30, is measured by ORMA (DIN 33466), not the region’s. It is a shorter, steeper way to the Losa than stage 2 of the same trail, which ORMA also lists.',
    elevationText: 'Official one way: 2.2 km, 380 m up and 0 m down, 1 h 12 (VISITPIEMONTE on Outdooractive). There and back on the same path: 4.4 km, 380 m up and 380 m down, between 820 m in Gravere and 1,200 m at Madonna della Losa; about 2 h 30 measured by ORMA (EU-DEM 25 m, DIN 33466), since the region times the stage one way only.',
    photo: {
      platform: 'commons',
      file: 'Case Moranda - Gravere.jpg',
      local: 'piedmont-gravere-case-moranda.jpg',
      src: IMG + 'gravere-case-moranda.jpg',
      creator: 'Martj9',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '11 June 2023',
      distance: 9,
      credit: 'The ruined Case Moranda, in the woods on the walk',
      alt: 'The roofless stone walls of an old house among young trees in a sunlit summer wood, with a small brown sign reading Case Moranda on a post',
    },
    shade: 81,
    heat: 'moderate',
    hazards: [
      'About 1.6 km (out and back) is graded T2 (mountain path): the old mule track to the Losa is steep and stony, so take it slowly with older or short-legged dogs',
      'All 380 m of climbing comes in the first 2 km: keep a steady pace and give your dog breaks and water',
      'The road out of Gravere and the white road to Alteretto carry the odd car: keep your dog close on them',
    ],
    terrainType: 'Village road, white road and old mule track',
    shadeDesc: 'Mostly shaded: broadleaf woods on the mule track; the road to Bastia and the meadows at Alteretto and the Losa are open.',
    terrainDesc: 'A short, steep climb from Gravere, above Susa, to the sanctuary of Madonna della Losa: the road to Bastia, the hamlet where the painter Tino Aime lived, a white road to Alteretto, then an old mule track through the woods. Panels along the way show works by Tino Aime.',
    waterDesc: 'The page lists no fountain on the way: bring water and a bowl for your dog for the climb.',
    dogNotes: 'No local lead rule was found for this walk; keep your dog under control as the national rule asks, and close on the roads and in the hamlets.',
    tips: 'Start in Gravere, above Susa, reachable by SADEM bus: 2.2 km and 380 m of climb one way to Madonna della Losa, as the region lists, and the same way back, about 2 h 30 in all by ORMA’s estimate. Best from spring to autumn.',
    desc: 'Stage 2A of the “Sui passi di Tino Aime” trail: the short, steep way from Gravere above Susa by Bastia and Alteretto, then an old mule track through the woods to the sanctuary of Madonna della Losa, and back the same way. The region lists 2.2 km one way; there and back it is 4.4 km, about 2 h 30.',
    sources: [NATIONAL('Comune di Gravere'), NO_PARK],
    links: [TINO_LINK, NATIONAL_LINK],
    line: { km: 4.4, ascent: 380, time: '2:30' },
    itName: 'Sui passi di Tino Aime, tappa 2A: da Gravere a Madonna della Losa per la via diretta',
    it: {
      gloss: 'la tappa 2A del percorso “Sui passi di Tino Aime”, la salita breve e ripida da Gravere sopra Susa: per Bastia, la borgata dove viveva il pittore valsusino, e una strada bianca fino ad Alteretto, poi una vecchia mulattiera nel bosco fino al santuario di Madonna della Losa, e ritorno',
      desc: 'La tappa 2A del percorso “Sui passi di Tino Aime”: la via breve e ripida da Gravere sopra Susa per Bastia e Alteretto, poi una vecchia mulattiera nel bosco fino al santuario di Madonna della Losa, e ritorno per la stessa via. La Regione indica 2,2 km di sola andata; andata e ritorno sono 4,4 km, circa 2 h 30.',
      tips: 'Parti da Gravere, sopra Susa, raggiungibile con i bus SADEM: 2,2 km e 380 m di dislivello in sola andata fino a Madonna della Losa, come indica la Regione, e ritorno per la stessa via, circa 2 h 30 in tutto secondo la stima di ORMA. Ideale dalla primavera all’autunno.',
      terrainType: 'Strada di paese, strada bianca e vecchia mulattiera',
      shadeDesc: 'Quasi tutto all’ombra: boschi di latifoglie sulla mulattiera; la strada per Bastia e i prati di Alteretto e della Losa sono aperti.',
      terrainDesc: 'Una salita breve e ripida da Gravere, sopra Susa, fino al santuario di Madonna della Losa: la strada per Bastia, la borgata dove viveva il pittore Tino Aime, una strada bianca fino ad Alteretto, poi una vecchia mulattiera nel bosco. Lungo la via, pannelli con le opere di Tino Aime.',
      waterDesc: 'La pagina non indica fontane lungo la via: porta acqua e una ciotola per il cane per la salita.',
      dogNotes: 'Per questo percorso non è stata trovata una regola locale sul guinzaglio; tieni il cane sotto controllo come chiede la norma nazionale, e vicino sulle strade e nelle borgate.',
      startLabel: 'Gravere, via Europa, la partenza indicata',
      alt: 'I muri in pietra senza tetto di una vecchia casa tra giovani alberi in un bosco estivo illuminato dal sole, con un piccolo cartello marrone con la scritta Case Moranda su un palo',
      credit: 'Le Case Moranda in rovina, nel bosco lungo il percorso',
      start: 'Parti da Gravere, sopra Susa, in via Europa, la partenza indicata dalla Regione; Gravere è servita dai bus SADEM.',
      sequence: 'Esci da Gravere lungo la strada per Bastia, la borgata dove viveva il pittore Tino Aime. Da Bastia sali ad Alteretto per una strada bianca in buone condizioni, dove c’è un pannello di Tino Aime. Da Alteretto una vecchia mulattiera sale rapidamente nel bosco, oltre le Case Moranda in rovina, fino a Madonna della Losa, al suo santuario e all’antica certosa, con un altro pannello e un ampio panorama da Susa al Rocciamelone. Torna per la stessa via.',
      switches: 'Strada da Gravere a Bastia; strada bianca fino ad Alteretto; vecchia mulattiera nel bosco fino a Madonna della Losa; ritorno per la stessa via.',
      hazards: [
        'Circa 1,6 km (andata e ritorno) sono di grado T2 (sentiero di montagna): la vecchia mulattiera per la Losa è ripida e sassosa, affrontala con calma con cani anziani o dalle zampe corte',
        'Tutti i 380 m di salita sono nei primi 2 km: tieni un passo regolare e fai fare pause al cane, con acqua',
        'Sulla strada da Gravere e sulla strada bianca per Alteretto passa qualche auto: tieni il cane vicino',
      ],
    },
  },
  {
    id: 'piedmont-tino-aime-carboneri-frais',
    oaId: '802961889',
    name: 'Case Carboneri to Frais on the Sentiero dei Franchi (Sui passi di Tino Aime, stage 2B)',
    slug: 'carboneri-frais-sentiero-dei-franchi-tino-aime',
    gloss: 'stage 2B of the “Sui passi di Tino Aime” trail: from the Sentiero dei Franchi junction by the Case Carboneri above Susa, west on the Sentiero dei Franchi through the hamlets of Comba and La Croce to Frais, the small ski village of Chiomonte, and back',
    pageName: 'Sui passi di Tino Aime | Tappa 2B da Carboneri (bivio Sentiero dei Franchi) al Frais',
    loop: false,
    quote: 'Media · Distanza 2,7 km · Durata 1:01 h · Salita 245 m · Discesa 28 m · Punto più alto 1.489 m · Punto più basso 1.257 m',
    area: 'Case Carboneri – Comba – La Croce – Frais (Gravere and Chiomonte, Val di Susa)',
    km1: 2.7,
    distance: 5.4,
    elevation: 273,
    hours: '2',
    comment: 'Communes: Gravere (Case Carboneri) and Chiomonte (Frais); no commune dog rule found online: national rule. No park, reserve or Natura 2000 site on the line (OSM; the Arnodera – Colle Montabone site lies east of it). Roads: about 1.3 km out and back (25%): 710 m of an unnamed minor road and 630 m of Via Partigiani del Monte Assietta at Frais; no tertiary or bigger road; the rest forest track and path. OSM sac_scale: about 870 m (out and back) T2 (mountain_hiking): caution line. Not the live stage 2 (piedmont-tino-aime-gravere-losa): 2% of the one-way line is shared, a side branch west from the Case Carboneri. Top at 1,489 m: out of season in winter. Photo: the hamlet of La Croce on the walk, Commons, 31 m from the line.',
    startLabel: 'The Sentiero dei Franchi junction by the Case Carboneri (Gravere), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Sentiero dei Franchi junction by the Case Carboneri, above Gravere, the start the region gives; it is reached by car on the Pian del Frais road and then a dirt road in good condition.',
      sequence: 'At the junction by the Case Carboneri take the Sentiero dei Franchi heading west. It crosses the hamlets of Comba and La Croce and reaches Frais, a small ski village in the commune of Chiomonte, where paths start for the Colle delle Vallette and the Colle dell’Assietta. Come back the same way.',
      switches: 'Sentiero dei Franchi west from the junction by the Case Carboneri; through Comba and La Croce; into Frais; back the same way.',
    },
    routeNumbers: 'From the junction by the Case Carboneri west on the Sentiero dei Franchi through Comba and La Croce to Frais, as the region describes it, and back the same way.',
    shapeNote: 'VISITPIEMONTE (the Region’s tourism agency) publishes this stage one way on Outdooractive, from the Case Carboneri to Frais (2.7 km, 245 m up and 28 m down, 1 h 01), and gives no return. ORMA walks it there and back on the same path: 5.4 km with 273 m up and 273 m down (the published up and down added). The time, about 2 h, is measured by ORMA (DIN 33466), not the region’s.',
    elevationText: 'Official one way: 2.7 km, 245 m up and 28 m down, 1 h 01 (VISITPIEMONTE on Outdooractive). There and back on the same path: 5.4 km, 273 m up and 273 m down, between 1,257 m and 1,489 m at Frais; about 2 h measured by ORMA (EU-DEM 25 m, DIN 33466), since the region times the stage one way only.',
    photo: {
      platform: 'commons',
      file: 'Case La Croce - Chiomonte.jpg',
      local: 'piedmont-chiomonte-case-la-croce.jpg',
      src: IMG + 'chiomonte-case-la-croce.jpg',
      creator: 'Martj9',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '19 May 2024',
      distance: 31,
      credit: 'The hamlet of La Croce, on the walk',
      alt: 'Old stone houses with wooden shutters and a pink-walled house above a green spring meadow, with larches behind them under a deep blue sky',
    },
    shade: 42,
    heat: 'moderate',
    hazards: [
      'About 870 m (out and back) is graded T2 (mountain path): take the steeper stretches slowly with older or short-legged dogs',
      'About a quarter of the walk is on minor roads, with Via Partigiani del Monte Assietta into Frais: keep your dog on a short lead there',
      'Frais is a small ski village and the top is near 1,500 m: from late autumn to spring expect snow, ice and ski slopes',
    ],
    terrainType: 'Forest track, mountain path and minor roads',
    shadeDesc: 'Partly shaded: larch woods on parts of the Sentiero dei Franchi; the hamlets and their meadows and the roads into Frais are open.',
    terrainDesc: 'A walk west along the Sentiero dei Franchi on the sunny side of the Val di Susa, from the Case Carboneri above Gravere through the old stone hamlets of Comba and La Croce to Frais, a small ski village of Chiomonte at about 1,490 m, and back: forest track, path and short stretches of minor road.',
    waterDesc: 'The page lists no fountain on the way; Frais has a bar and a restaurant in season. Bring water and a bowl for your dog.',
    dogNotes: 'No local lead rule was found for this walk; keep your dog under control as the national rule asks, and on a short lead on the roads into Frais.',
    tips: 'Start at the Sentiero dei Franchi junction by the Case Carboneri, reached by car on the Pian del Frais road and a dirt road: 2.7 km and 245 m of climb one way to Frais, as the region lists, and the same way back, about 2 h in all by ORMA’s estimate. Best from late spring to autumn.',
    desc: 'Stage 2B of the “Sui passi di Tino Aime” trail: west on the Sentiero dei Franchi from the Case Carboneri above Gravere, through the hamlets of Comba and La Croce, to Frais, the small ski village of Chiomonte, and back the same way. The region lists 2.7 km one way; there and back it is 5.4 km, about 2 h.',
    sources: [NATIONAL('Comuni di Gravere and Chiomonte'), NO_PARK],
    links: [TINO_LINK, NATIONAL_LINK],
    line: { km: 5.4, ascent: 273, time: '2:00' },
    itName: 'Sui passi di Tino Aime, tappa 2B: dalle Case Carboneri al Frais sul Sentiero dei Franchi',
    it: {
      gloss: 'la tappa 2B del percorso “Sui passi di Tino Aime”: dal bivio del Sentiero dei Franchi presso le Case Carboneri sopra Susa, verso ovest sul Sentiero dei Franchi attraverso le borgate di Comba e La Croce fino al Frais, la piccola località sciistica di Chiomonte, e ritorno',
      desc: 'La tappa 2B del percorso “Sui passi di Tino Aime”: verso ovest sul Sentiero dei Franchi dalle Case Carboneri sopra Gravere, attraverso le borgate di Comba e La Croce, fino al Frais, la piccola località sciistica di Chiomonte, e ritorno per la stessa via. La Regione indica 2,7 km di sola andata; andata e ritorno sono 5,4 km, circa 2 h.',
      tips: 'Parti dal bivio del Sentiero dei Franchi presso le Case Carboneri, raggiungibile in auto per la strada del Pian del Frais e una strada sterrata: 2,7 km e 245 m di dislivello in sola andata fino al Frais, come indica la Regione, e ritorno per la stessa via, circa 2 h in tutto secondo la stima di ORMA. Ideale dalla tarda primavera all’autunno.',
      terrainType: 'Pista forestale, sentiero di montagna e strade secondarie',
      shadeDesc: 'In parte all’ombra: lariceti su parte del Sentiero dei Franchi; le borgate con i loro prati e le strade verso il Frais sono aperte.',
      terrainDesc: 'Una camminata verso ovest sul Sentiero dei Franchi, sul versante soleggiato della Val di Susa, dalle Case Carboneri sopra Gravere attraverso le antiche borgate in pietra di Comba e La Croce fino al Frais, piccola località sciistica di Chiomonte a circa 1.490 m, e ritorno: pista forestale, sentiero e brevi tratti di strada secondaria.',
      waterDesc: 'La pagina non indica fontane lungo la via; al Frais ci sono un bar e un ristorante in stagione. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Per questo percorso non è stata trovata una regola locale sul guinzaglio; tieni il cane sotto controllo come chiede la norma nazionale, e al guinzaglio corto sulle strade verso il Frais.',
      startLabel: 'Il bivio del Sentiero dei Franchi presso le Case Carboneri (Gravere), la partenza indicata',
      alt: 'Vecchie case in pietra con persiane di legno e una casa dai muri rosa sopra un prato verde di primavera, con larici alle spalle sotto un cielo azzurro intenso',
      credit: 'La borgata di La Croce, lungo il percorso',
      start: 'Parti dal bivio del Sentiero dei Franchi presso le Case Carboneri, sopra Gravere, la partenza indicata dalla Regione; ci si arriva in auto per la strada del Pian del Frais e poi una strada sterrata in buone condizioni.',
      sequence: 'Al bivio presso le Case Carboneri prendi il Sentiero dei Franchi verso ovest. Attraversa le borgate di Comba e La Croce e arriva al Frais, piccola località sciistica nel Comune di Chiomonte, da cui partono i sentieri per il Colle delle Vallette e il Colle dell’Assietta. Torna per la stessa via.',
      switches: 'Sentiero dei Franchi verso ovest dal bivio presso le Case Carboneri; attraverso Comba e La Croce; fino al Frais; ritorno per la stessa via.',
      hazards: [
        'Circa 870 m (andata e ritorno) sono di grado T2 (sentiero di montagna): affronta con calma i tratti più ripidi con cani anziani o dalle zampe corte',
        'Circa un quarto del percorso è su strade secondarie, con via Partigiani del Monte Assietta verso il Frais: lì tieni il cane al guinzaglio corto',
        'Il Frais è una piccola località sciistica e la parte alta è vicina ai 1.500 m: dal tardo autunno alla primavera aspettati neve, ghiaccio e piste da sci',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/it/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Piedmont batch (VISITPIEMONTE on Outdooractive) 1',
  at: '2026-12-02T14:00:00.000Z',
  source: {
    portal: 'VISITPIEMONTE (the Region’s tourism agency) on Outdooractive',
    publisher: 'VISITPIEMONTE – Regional Marketing and Promotion (on Outdooractive)',
    operator: 'VISITPIEMONTE (Regione Piemonte)',
    authority: 'VISITPIEMONTE (Regional Marketing and Promotion, Regione Piemonte)',
    tag: 'regional tourism board',
    name: 'VISITPIEMONTE',
    header: () => 'Piedmont, VISITPIEMONTE (Regional Marketing and Promotion) on Outdooractive, backoffice scouting lane, runs of 1–2 December 2026 (batch 1); one way on the region’s page, walked there and back, owner rule of 12 November 2026',
    oneWayNote: 'as the region gives the route one way only',
    pageLabel: w => `VISITPIEMONTE on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
    guideLabel: w => `VISITPIEMONTE, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `VISITPIEMONTE on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with two Piedmont walks from VISITPIEMONTE (the Region\'s tourism agency): Gravere to Madonna della Losa by the direct path and the Case Carboneri to Frais on the Sentiero dei Franchi, stages 2A and 2B of the Tino Aime trail (each one way on the region\'s page, walked there and back).',
  walks,
};

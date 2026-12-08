// Hohe Tauern – die Nationalpark-Region in Kärnten batch 1 (the tourism board on Outdooractive), from the screen of
// 5–7 December 2026 (queue row 23: 140 tours; 56 over the Austrian caps of 810 m and 15.5 km, 3 screened before or on
// the site, 81 new). 66 were trial-built (glacier walks, Kreuzeckbahn lift walks, Difficile walks, village strolls and
// the closed Raggaschlucht left out); 19 draw. Three are built:
//   the Haritzersteig and Bricciusweg above Heiligenblut, up to the Bricciuskapelle (one way, walked there and back);
//   Heiligenblut to the Jungfernsprung waterfall down the Möll (one way with a bus back, walked there and back);
//   the 17-Kräuter round from Berg im Drautal (a loop), built from hohe-tauern-k-1/102622557.gpx, the board line
//   without a 59 m drawing stub near km 4.4 that the builder read as a spur (nothing on it; no side trip on the page).
// Held (details in the shared notes screen-hohe-tauern-k/RESULT.md):
//   toll-road starts with no official open dates: Straßkopf (Winklerner Alm road), Hagener Hütte (Jamnigalm road);
//   lift start: Geotrail Tauernfenster; no directions: Winklerner Alm panorama path;
//   roads: the herb-village gardens, Wolfgang chapel herb wall (3.3 km on a tertiary road), Empress Elisabeth walk
//   (lanes 91%), the Frallach winter walk (B100 4.3 km), Edenhütte (B106 330 m); Gössnitz reservoir (88% asphalt);
//   photo-only (no photo within 50 m): Naßfeldriegel, Ochsnerhütte weather cross, Astener Moos, Mokarspitze,
//   Knappensee, Apriach round.
// One-way walks are walked there and back on the same path (owner, 12 Nov 2026; bus return, owner 1 Dec 2026), with
// the board's figures doubled and the time measured by ORMA (DIN 33466).
// The Austrian standard (docs/editorial/austria-sources-and-dog-rules.md, owner-approved 27 October 2026) applies:
// the commune's own rule first, then the Carinthia default. RIS (Carinthian municipal law, read 7 December 2026)
// lists only dog-tax ordinances for Heiligenblut am Großglockner, Berg im Drautal and Greifenburg.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `hohe-tauern-k-1/img/${file}` });
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BYSA3DE = { platform: 'commons', licence: 'CC BY-SA 3.0 DE', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/de/' };

const CARINTHIA_LAW = 'Keep your dog on a lead for the whole walk and carry a muzzle: Carinthian law requires a lead at all times in hunting grounds outside villages (K-HHWS-VO § 1), and a lead or a muzzle in busy public places (K-LSiG § 8). Under the Carinthian hunting law a hunting warden may kill a dog that chases game (K-JG § 49).';
const CARINTHIA_LAW_IT = 'Tieni il cane al guinzaglio per tutto il percorso e porta la museruola: la legge della Carinzia chiede il guinzaglio in ogni momento nelle riserve di caccia fuori dai paesi (K-HHWS-VO § 1), e guinzaglio o museruola nei luoghi pubblici affollati (K-LSiG § 8). Secondo la legge della Carinzia sulla caccia, un guardiacaccia può abbattere un cane che insegue la selvaggina (K-JG § 49).';
const CARINTHIA_SOURCES = [
  'Carinthia’s dog rules (ORMA’s Austrian standard, approved 27 October 2026): K-HHWS-VO § 1 (LGBl. 62/2025), a lead at all times in hunting grounds outside villages; K-LSiG § 8, a lead or a muzzle in busy public places; K-JG § 49, a hunting warden may kill a dog that chases game',
];
const RIS_NONE = c => `${c}: no lead or muzzle order in RIS (Carinthian municipal law, full-text search „Hund*“, read 7 December 2026: only the dog-tax ordinance)`;

const BOARD = 'Hohe Tauern – die Nationalpark-Region in Kärnten';
const season = (months, w) => ({ months, source: { label: `${BOARD} on Outdooractive, ${w} (recommended months)`, url: `https://www.outdooractive.com/it/r/${w === 'Haritzersteig e Bricciusweg' ? 27841887 : w === 'Escursione Heiligenblut – Jungfernsprung' ? 800338114 : 102622557}`, accessedAt: '2026-12-07' } });

const walks = [
  {
    id: 'heiligenblut-haritzersteig-bricciuskapelle',
    oaId: '27841887',
    name: 'The Haritzersteig to the Bricciuskapelle above Heiligenblut',
    slug: 'haritzersteig-bricciuskapelle-heiligenblut',
    gloss: 'a walk from the village square of Heiligenblut up the old Glockner road and the Haritzersteig, past old mountain farms and under a rock wall onto the Briccius path, to a viewing platform over the village, the Sattelalm dairy and the little Bricciuskapelle with its healing spring, and back the same way',
    pageName: 'Haritzersteig e Bricciusweg',
    quote: 'Media · Distanza 5,3 km · Durata 2:17 h · Salita 351 m · Discesa 24 m · Punto più alto 1.648 m · Punto più basso 1.297 m · “L’escursione non è difficile, ma in alcuni punti è un po’ esposta.”',
    loop: false,
    area: 'Heiligenblut am Großglockner – Haritzersteig – Sattelalm – Bricciuskapelle (upper Mölltal)',
    km1: 5.3,
    distance: 10.4,
    elevation: 375,
    hours: '3.58',
    comment: 'Commune: Heiligenblut am Großglockner for the whole line (no lead or muzzle order in RIS: only the dog-tax ordinance), so ORMA’s Carinthia standard applies. Published one way, from the village square up to the Bricciuskapelle (5.3 km, 351 m up, 24 m down, 2:17 h, Media), with no return, so walked there and back on the same path (owner, 12 Nov 2026): the board’s figures doubled give 10.6 km and 375 m of climb; the drawn line is 5.2 km each way (10.4 km); time measured by ORMA (DIN 33466). The page asks for sure feet and a head for heights: a little exposed in places, carried as a hazard. Roads: about 90 m of the old Glockner road (tertiary) at the start, village lanes for about 30% of the walk, then path and alp track. Board months May–October.',
    startLabel: 'The village square of Heiligenblut am Großglockner, the published start (bus stop Heiligenblut Seilbahn nearby)',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the village square of Heiligenblut am Großglockner. Park in the covered car park at the entrance to the village (paid), about 4 minutes’ walk away, or free on the “black square” in the hamlet of Winkl by the hotel, about 7 minutes away. Buses from Winklern stop at Heiligenblut Seilbahn, by the start.',
      sequence: 'From the village square follow the old Glockner road. At its first bend the Haritzersteig branches off: it leads through old mountain farms up under a steep rock wall, where it joins the Briccius healing-water path. Soon after comes a viewpoint with a platform above a high rock wall, looking down on Heiligenblut, and the Sattelalm alpine-flower path. A few minutes more bring you to the Briccius Sattelalm dairy, and then to the little Bricciuskapelle with its healing spring. Come back the same way.',
      switches: 'The old Glockner road from the village square; the Haritzersteig at its first bend; under the rock wall onto the Briccius path; the viewing platform; the Sattelalm; the Bricciuskapelle; back the same way.',
    },
    routeNumbers: 'From the village square of Heiligenblut along the old Glockner road, up the Haritzersteig to the Briccius healing-water path, past the viewing platform and the Sattelalm to the Bricciuskapelle, as the board describes it, then back the same way.',
    shapeNote: 'The board publishes this walk one way, from the village square up to the Bricciuskapelle (5.3 km, 2:17 h), with no return. ORMA walks it there and back on the same path: about 10.4 km with 375 m of climb. The time, about 3 h 35, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 5.3 km, 351 m up and 24 m down, 2:17 h, Media, between 1,297 m and 1,648 m (Hohe Tauern – die Nationalpark-Region in Kärnten, Outdooractive 27841887). There and back on the same path: about 10.4 km with 375 m of climb; about 3 h 35 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      ...BYSA3DE, ...img('bricciuskapelle-haritzersteig.jpg'),
      file: 'Bricciuskapelle-S.jpg',
      creator: 'FkMohr',
      date: '10 August 2020',
      distance: 4,
      credit: 'The Bricciuskapelle and its spring, at the end of the walk',
      alt: 'A small white chapel with a shingled roof and a painted cross on a green slope, with a dry-stone wall and wooden steps in front and spruce woods behind under a blue sky',
    },
    shade: 55,
    heat: 'moderate',
    season: season([5, 6, 7, 8, 9, 10], 'Haritzersteig e Bricciusweg'),
    hazards: [
      'The board warns that the path is a little exposed in places, under and above a high rock wall: sure feet and a head for heights; keep your dog on a short lead there',
      'The walk starts on the old Glockner road for about 90 m: keep your dog close where cars pass',
      'Cattle graze around the Sattelalm in summer: keep your dog on a short lead near the herd',
    ],
    terrainType: 'Village lanes, a mountain path and an alp track',
    shadeDesc: 'About half in the woods and along the rock wall; open on the meadows by the Sattelalm and the chapel.',
    terrainDesc: 'A walk from Heiligenblut, below the Großglockner, up the Haritzersteig through a quiet farming landscape of old mountain farms, under a steep rock wall onto the Briccius path. A viewing platform hangs above the cliff with the whole village below, and the Sattelalm alpine-flower path and dairy lead on to the little Bricciuskapelle, whose spring is said to soothe the eyes.',
    waterDesc: 'The Briccius spring by the chapel at the turning point; the Sattelalm dairy just before it serves food in summer. Carry water and a bowl for your dog on the climb.',
    tips: 'Start from the village square in Heiligenblut: about 10.4 km there and back with 375 m of climb, about 3 h 30 by ORMA’s estimate. Best from May to October. Turn round at the viewing platform for a shorter walk.',
    desc: 'From Heiligenblut below the Großglockner up the Haritzersteig, past old mountain farms and a viewing platform over the village, to the Sattelalm and the little Bricciuskapelle, and back the same way: about 10.4 km, 3 h 30.',
    dogNotes: 'Heiligenblut am Großglockner has no lead order of its own, so ORMA’s Carinthia standard applies. ' + CARINTHIA_LAW,
    sources: [RIS_NONE('Heiligenblut am Großglockner'), ...CARINTHIA_SOURCES],
    links: [],
    line: { km: 10.6, ascent: 375, time: '3:35' },
    itName: 'L’Haritzersteig fino alla Bricciuskapelle sopra Heiligenblut',
    it: {
      gloss: 'una camminata dalla piazza di Heiligenblut su per la vecchia strada del Glockner e l’Haritzersteig, tra vecchi masi di montagna e sotto una parete di roccia fino al sentiero di Briccius, a una piattaforma panoramica sul paese, alla latteria della Sattelalm e alla piccola Bricciuskapelle con la sua sorgente curativa, e ritorno per la stessa via',
      desc: 'Da Heiligenblut, sotto il Großglockner, su per l’Haritzersteig, tra vecchi masi e una piattaforma panoramica sul paese, fino alla Sattelalm e alla piccola Bricciuskapelle, e ritorno per la stessa via: circa 10,4 km, 3 h 30.',
      tips: 'Parti dalla piazza di Heiligenblut: circa 10,4 km andata e ritorno con 375 m di dislivello, circa 3 h 30 secondo la stima di ORMA. Al meglio da maggio a ottobre. Per una camminata più corta torna indietro alla piattaforma panoramica.',
      terrainType: 'Vie di paese, un sentiero di montagna e una strada d’alpeggio',
      shadeDesc: 'Circa metà nel bosco e lungo la parete di roccia; scoperto sui prati della Sattelalm e della cappella.',
      terrainDesc: 'Una camminata da Heiligenblut, sotto il Großglockner, su per l’Haritzersteig in un tranquillo paesaggio agricolo di vecchi masi di montagna, sotto una ripida parete di roccia fino al sentiero di Briccius. Una piattaforma panoramica sporge sopra la parete con tutto il paese sotto, e il sentiero dei fiori alpini della Sattelalm e la sua latteria portano alla piccola Bricciuskapelle, la cui sorgente, si dice, dà sollievo agli occhi.',
      waterDesc: 'La sorgente di Briccius presso la cappella, al punto di ritorno; la latteria della Sattelalm, poco prima, serve da mangiare d’estate. Porta acqua e una ciotola per il cane in salita.',
      dogNotes: 'Heiligenblut am Großglockner non ha un’ordinanza propria sul guinzaglio, quindi vale lo standard ORMA per la Carinzia. ' + CARINTHIA_LAW_IT,
      startLabel: 'La piazza di Heiligenblut am Großglockner, la partenza ufficiale (fermata dell’autobus Heiligenblut Seilbahn vicino)',
      alt: 'Una piccola cappella bianca con il tetto di scandole e una croce dipinta su un pendio verde, con un muretto a secco e scalini di legno davanti e boschi di abeti dietro sotto un cielo azzurro',
      credit: 'La Bricciuskapelle e la sua sorgente, alla fine della camminata',
      start: 'Parti dalla piazza di Heiligenblut am Großglockner. Parcheggia nel garage coperto all’ingresso del paese (a pagamento), a circa 4 minuti a piedi, o gratis sulla “piazza nera” nella frazione di Winkl presso l’hotel, a circa 7 minuti. Gli autobus da Winklern fermano a Heiligenblut Seilbahn, vicino alla partenza.',
      sequence: 'Dalla piazza segui la vecchia strada del Glockner. Alla sua prima curva si stacca l’Haritzersteig: porta tra vecchi masi di montagna su sotto una ripida parete di roccia, dove confluisce nel sentiero dell’acqua curativa di Briccius. Poco dopo c’è un punto panoramico con una piattaforma sopra un’alta parete, con la vista su Heiligenblut, e il sentiero dei fiori alpini della Sattelalm. Ancora pochi minuti e arrivi alla latteria Briccius Sattelalm, e poi alla piccola Bricciuskapelle con la sua sorgente curativa. Torna per la stessa via.',
      switches: 'La vecchia strada del Glockner dalla piazza; l’Haritzersteig alla prima curva; sotto la parete di roccia sul sentiero di Briccius; la piattaforma panoramica; la Sattelalm; la Bricciuskapelle; ritorno per la stessa via.',
      hazards: [
        'L’ente turistico avverte che il sentiero è un po’ esposto in alcuni punti, sotto e sopra un’alta parete di roccia: servono passo sicuro e assenza di vertigini; lì tieni il cane al guinzaglio corto',
        'La camminata parte per circa 90 m sulla vecchia strada del Glockner: tieni il cane vicino dove passano le auto',
        'D’estate intorno alla Sattelalm pascolano le mucche: tieni il cane al guinzaglio corto vicino alla mandria',
      ],
    },
  },
  {
    id: 'heiligenblut-jungfernsprung',
    oaId: '800338114',
    name: 'Heiligenblut to the Jungfernsprung waterfall',
    slug: 'heiligenblut-jungfernsprung-wasserfall',
    gloss: 'an easy walk from the village square of Heiligenblut down the Hadergasse along the Möll, over the bridge by the Sonnblick inn and gently down the valley past Pockhorn to the Jungfernstüberl and the Jungfernsprung waterfall, and back the same way',
    pageName: 'Escursione Heiligenblut – Jungfernsprung',
    quote: 'Facile · Distanza 5 km · Durata 1:20 h · Salita 1 m · Discesa 195 m · Punto più alto 1.290 m · Punto più basso 1.094 m',
    loop: false,
    area: 'Heiligenblut am Großglockner – Pockhorn – Jungfernsprung (upper Mölltal)',
    km1: 5,
    distance: 10.2,
    elevation: 196,
    hours: '3.08',
    comment: 'Commune: Heiligenblut am Großglockner for the whole line (no lead or muzzle order in RIS: only the dog-tax ordinance), so ORMA’s Carinthia standard applies. Published one way, down the valley from the village square to the Jungfernsprung (5 km, 1 m up, 195 m down, 1:20 h, Facile), with the Postbus from Aichhorn for the way back, so walked there and back on the same path (bus return, owner 1 Dec 2026): the board’s figures doubled give 10 km and 196 m of climb; the drawn line is 5.1 km each way (10.2 km); time measured by ORMA (DIN 33466). Roads: no tertiary or bigger road; village lanes and service roads about 37% of the walk, the rest track, path and footway. Board months May–October.',
    startLabel: 'The village square of Heiligenblut am Großglockner, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the village square of Heiligenblut am Großglockner. Park free on the “black square” opposite the Hotel Heiligenblut, or in the paid car park at the entrance to the village (the House of the Ibexes). Buses on the Spittal – Winklern – Heiligenblut line stop at the cable-car station and at the Hotel Heiligenblut.',
      sequence: 'From the village square leave the village down the valley and follow the Hadergasse along the Möll to the Sonnblick inn. Cross the bridge there and turn right. Walk on gently downhill and, in the Pockhorn area, follow the stream towards the Möll with no real climb to the Jungfernstüberl rest stop. Just before it a short, steeper path climbs to a viewing platform close to the Jungfernsprung waterfall. Come back the same way; or take the Postbus back from the Aichhorn stop.',
      switches: 'Down the valley from the village square; the Hadergasse along the Möll; over the bridge at the Sonnblick inn and right; past Pockhorn along the stream; the Jungfernstüberl; up the short path to the waterfall platform; back the same way.',
    },
    routeNumbers: 'From the village square of Heiligenblut down the Hadergasse along the Möll, over the bridge at the Sonnblick inn, past Pockhorn to the Jungfernstüberl and the Jungfernsprung waterfall, as the board describes it, then back the same way.',
    shapeNote: 'The board publishes this walk one way, down the valley from Heiligenblut to the Jungfernsprung (5 km, 1:20 h), with the Postbus for the way back. ORMA walks it there and back on the same path: about 10.2 km with 196 m of climb. The time, about 3 h 05, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 5 km, 1 m up and 195 m down, 1:20 h, Facile, between 1,094 m and 1,290 m (Hohe Tauern – die Nationalpark-Region in Kärnten, Outdooractive 800338114). There and back on the same path: about 10.2 km with 196 m of climb; about 3 h 05 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      ...BYSA4, ...img('heiligenblut-village-glockner.jpg'),
      file: 'Heiligenblut am Großglockner (2).JPG',
      creator: 'C.Stadler/Bwag',
      date: '19 September 2018',
      distance: 5,
      credit: 'Heiligenblut and its church below the Großglockner, at the start of the walk',
      alt: 'An alpine village with a tall white church spire among wooden houses and hotels on a green slope, with forested mountainsides and a snow-capped peak behind under a blue sky',
    },
    shade: 46,
    heat: 'low',
    season: season([5, 6, 7, 8, 9, 10], 'Escursione Heiligenblut – Jungfernsprung'),
    hazards: [
      'The short path up to the waterfall platform is steeper, and spray makes it wet and slippery: keep your dog close there',
      'The first part runs on village lanes and service roads: keep your dog on a lead where cars pass',
    ],
    terrainType: 'Village lanes, farm tracks and a riverside path',
    shadeDesc: 'About half in the woods along the Möll; open through the village and the meadows.',
    terrainDesc: 'An easy walk down the upper Mölltal from Heiligenblut, below the Großglockner, along the river and the stream past the hamlet of Pockhorn to the Jungfernsprung, a waterfall that drops from the valley side. A short climb leads to a platform right by the falls, where the spray keeps the air cool.',
    waterDesc: 'The Möll and the stream run beside the path, and the Jungfernstüberl at the waterfall serves food. Carry water and a bowl for your dog all the same.',
    tips: 'Start from the village square in Heiligenblut: about 10.2 km there and back with 196 m of climb, about 3 h by ORMA’s estimate; or walk down and take the Postbus back from Aichhorn. Bring a jacket: the spray at the waterfall is cold. Best from May to October.',
    desc: 'An easy walk from Heiligenblut below the Großglockner down the Möll past Pockhorn to the Jungfernsprung waterfall, and back the same way: about 10.2 km, 3 h.',
    dogNotes: 'Heiligenblut am Großglockner has no lead order of its own, so ORMA’s Carinthia standard applies. ' + CARINTHIA_LAW,
    sources: [RIS_NONE('Heiligenblut am Großglockner'), ...CARINTHIA_SOURCES],
    links: [],
    line: { km: 10, ascent: 196, time: '3:05' },
    itName: 'Da Heiligenblut alla cascata del Jungfernsprung',
    it: {
      gloss: 'una camminata facile dalla piazza di Heiligenblut giù per la Hadergasse lungo la Möll, oltre il ponte presso la locanda Sonnblick e dolcemente giù per la valle oltre Pockhorn fino allo Jungfernstüberl e alla cascata del Jungfernsprung, e ritorno per la stessa via',
      desc: 'Una camminata facile da Heiligenblut, sotto il Großglockner, giù lungo la Möll oltre Pockhorn fino alla cascata del Jungfernsprung, e ritorno per la stessa via: circa 10,2 km, 3 h.',
      tips: 'Parti dalla piazza di Heiligenblut: circa 10,2 km andata e ritorno con 196 m di dislivello, circa 3 h secondo la stima di ORMA; oppure scendi a piedi e torna con il Postbus dalla fermata Aichhorn. Porta una giacca: alla cascata gli spruzzi sono freddi. Al meglio da maggio a ottobre.',
      terrainType: 'Vie di paese, strade di campagna e un sentiero lungo il fiume',
      shadeDesc: 'Circa metà nel bosco lungo la Möll; scoperto nel paese e sui prati.',
      terrainDesc: 'Una camminata facile giù per l’alta Mölltal da Heiligenblut, sotto il Großglockner, lungo il fiume e il torrente oltre la frazione di Pockhorn fino al Jungfernsprung, una cascata che scende dal fianco della valle. Una breve salita porta a una piattaforma proprio accanto alla cascata, dove gli spruzzi tengono l’aria fresca.',
      waterDesc: 'La Möll e il torrente scorrono accanto al sentiero, e lo Jungfernstüberl alla cascata serve da mangiare. Porta comunque acqua e una ciotola per il cane.',
      dogNotes: 'Heiligenblut am Großglockner non ha un’ordinanza propria sul guinzaglio, quindi vale lo standard ORMA per la Carinzia. ' + CARINTHIA_LAW_IT,
      startLabel: 'La piazza di Heiligenblut am Großglockner, la partenza ufficiale',
      alt: 'Un paese alpino con un alto campanile bianco tra case di legno e alberghi su un pendio verde, con fianchi di montagna boscosi e una cima innevata dietro sotto un cielo azzurro',
      credit: 'Heiligenblut e la sua chiesa sotto il Großglockner, alla partenza della camminata',
      start: 'Parti dalla piazza di Heiligenblut am Großglockner. Parcheggia gratis sulla “piazza nera” di fronte all’Hotel Heiligenblut, o nel garage a pagamento all’ingresso del paese (la Casa degli stambecchi). Gli autobus della linea Spittal – Winklern – Heiligenblut fermano alla stazione a valle della funivia e all’Hotel Heiligenblut.',
      sequence: 'Dalla piazza lascia il paese in direzione della valle e segui la Hadergasse lungo la Möll fino alla locanda Sonnblick. Lì attraversa il ponte e gira a destra. Prosegui in leggera discesa e, nella zona di Pockhorn, segui senza pendenze significative il corso del torrente verso la Möll fino al punto di sosta Jungfernstüberl. Poco prima un breve sentiero più ripido sale a una piattaforma panoramica vicino alla cascata del Jungfernsprung. Torna per la stessa via, oppure prendi il Postbus dalla fermata Aichhorn.',
      switches: 'Giù verso la valle dalla piazza; la Hadergasse lungo la Möll; oltre il ponte alla locanda Sonnblick e a destra; oltre Pockhorn lungo il torrente; lo Jungfernstüberl; su per il breve sentiero fino alla piattaforma della cascata; ritorno per la stessa via.',
      hazards: [
        'Il breve sentiero fino alla piattaforma della cascata è più ripido, e gli spruzzi lo rendono bagnato e scivoloso: lì tieni il cane vicino',
        'La prima parte corre su vie di paese e strade di servizio: tieni il cane al guinzaglio dove passano le auto',
      ],
    },
  },
  {
    id: 'berg-drautal-17-kraeuter-rundweg',
    oaId: '102622557',
    name: 'The 17-herbs round from Berg im Drautal',
    slug: '17-kraeuter-rundweg-berg-im-drautal',
    gloss: 'a loop from the village centre of Berg im Drautal along the panorama path past the Glocknerhof to Greifenburg, down the Gnoppnitzbach and through the bend of the Drau in the valley floor, past the church of St. Athanasius and the Berger Moos, over the Berger Wildbach and back to the village, with ten sensory stations on the way',
    pageName: 'Percorso ad anello delle 17 erbe',
    quote: 'Facile · Distanza 8,7 km · Durata 3:00 h · Salita 246 m · Discesa 246 m · Punto più alto 707 m · Punto più basso 590 m',
    loop: true,
    area: 'Berg im Drautal – Greifenburg – Drau – St. Athanasius – Berger Moos (Oberdrautal)',
    km1: 8.7,
    distance: 8.7,
    elevation: 246,
    hours: '3',
    comment: 'Communes: Berg im Drautal and Greifenburg (no lead or muzzle order in RIS for either: only their dog-tax ordinances), so ORMA’s Carinthia standard applies. Page status Aperto. A loop, as the board draws it, built from the board line without a 59 m drawing stub near km 4.4 (see the spec header). Roads: the B100 for about 60 m (a crossing) and a tertiary road for about 70 m, 130 m in all (under the 300 m limit): hazard line; village lanes and farm roads about 31% of the walk, the rest track, path and footway. Board months March–November (the valley floor at 590–707 m; not shown as a winter walk, since the board leaves out December to February).',
    startLabel: 'The village centre of Berg im Drautal, by the municipal office (Gemeindeamt), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the centre of Berg im Drautal, on the B100 in the Upper Drau valley; park at the municipal office (Gemeindeamt). The station of Berg im Drautal is about 25 minutes’ walk away.',
      sequence: 'From the village centre follow the panorama path past the Glocknerhof to Greifenburg. From there walk along the Gnoppnitzbach and through the bend of the Drau in the valley floor, past the church of St. Athanasius, then on through Saurasten and over the Berger Wildbach back to the village centre. On the way are ten sensory stations: a breathing exercise by the Mühlbach, a herb bench, a barefoot meadow at the Alpenblick, the old Greifenburg toll house, a touch trail in the Hautzendorf wood, a walk across the Berger Moos, a quiet stop at St. Athanasius, an arm bath at the Brunner mill and a moor water-tread.',
      switches: 'The panorama path past the Glocknerhof to Greifenburg; along the Gnoppnitzbach; through the bend of the Drau; past St. Athanasius; through Saurasten; over the Berger Wildbach; back to the village centre.',
    },
    routeNumbers: 'From the centre of Berg im Drautal along the panorama path past the Glocknerhof to Greifenburg, along the Gnoppnitzbach and through the bend of the Drau, past St. Athanasius and Saurasten and over the Berger Wildbach back to the village, as the board describes it.',
    shapeNote: 'A loop, as the board draws it: from Berg im Drautal along the panorama path to Greifenburg, through the bend of the Drau and back past St. Athanasius (8.7 km, 3 h).',
    elevationText: 'Official: 8.7 km, 246 m up and down, 3:00 h, Facile, between 590 m and 707 m (Hohe Tauern – die Nationalpark-Region in Kärnten, Outdooractive 102622557).',
    photo: {
      ...BYSA4, ...img('berg-drautal-st-athanasius.jpg'),
      file: 'Berg im Drautal St. Athanasius 20250702.jpg',
      creator: 'Uoaei1',
      date: '2 July 2025',
      distance: 10,
      credit: 'The church of St. Athanasius in the meadows of the Drau valley, on the walk',
      alt: 'A white Gothic church with a steep shingled roof and a slender spire standing alone in a meadow, with wooded mountains and a pointed peak behind under a clear blue sky',
    },
    shade: 37,
    heat: 'moderate',
    season: season([3, 4, 5, 6, 7, 8, 9, 10, 11], 'Percorso ad anello delle 17 erbe'),
    sideTrips: [],
    hazards: [
      'The loop crosses the B100 main road (about 60 m) and follows a tertiary road for about 70 m: keep your dog on a short lead there',
      'Village lanes and farm roads make up about a third of the loop: keep your dog on a lead where cars pass',
      'The Berger Moos is a wet moor: keep your dog on the boardwalk and paths',
    ],
    terrainType: 'Farm tracks, paths, village lanes and a boardwalk over the moor',
    shadeDesc: 'About a third in the woods; open in the meadows of the valley floor and the moor.',
    terrainDesc: 'A gentle loop on the floor of the Upper Drau valley between Berg im Drautal and Greifenburg: along the panorama path above the valley, down the Gnoppnitzbach to the bend of the Drau, past the lone Gothic church of St. Athanasius and across the Berger Moos, with ten stations that invite you to slow down, breathe, touch and walk barefoot.',
    waterDesc: 'The Mühlbach, the Gnoppnitzbach, the Drau and the Berger Wildbach run along the loop, and there is a Kneipp basin by the Brunner mill. Carry water and a bowl for your dog all the same.',
    tips: 'Park at the municipal office in Berg im Drautal: 8.7 km with 246 m of climb, about 3 h. Book ahead if you want to visit the toll house in Greifenburg or the inside of St. Athanasius. Walkable from March to November.',
    desc: 'A gentle loop in the Upper Drau valley from Berg im Drautal to Greifenburg and back through the bend of the Drau, past the church of St. Athanasius and the Berger Moos, with ten sensory stations. 8.7 km, about 3 h.',
    dogNotes: 'Berg im Drautal and Greifenburg have no lead order of their own, so ORMA’s Carinthia standard applies. ' + CARINTHIA_LAW,
    sources: [RIS_NONE('Berg im Drautal'), RIS_NONE('Greifenburg'), ...CARINTHIA_SOURCES],
    links: [],
    line: { guidefile: 'hohe-tauern-k-1/102622557.gpx', km: 8.7, ascent: 246, time: '3:00' },
    itName: 'L’anello delle 17 erbe da Berg im Drautal',
    it: {
      gloss: 'un anello dal centro di Berg im Drautal lungo il sentiero panoramico oltre il Glocknerhof fino a Greifenburg, giù lungo il Gnoppnitzbach e attraverso l’ansa della Drava nel fondovalle, oltre la chiesa di St. Athanasius e il Berger Moos, oltre il Berger Wildbach e ritorno al paese, con dieci stazioni sensoriali lungo il percorso',
      desc: 'Un anello tranquillo nell’alta valle della Drava da Berg im Drautal a Greifenburg e ritorno attraverso l’ansa della Drava, oltre la chiesa di St. Athanasius e il Berger Moos, con dieci stazioni sensoriali. 8,7 km, circa 3 h.',
      tips: 'Parcheggia al municipio di Berg im Drautal: 8,7 km con 246 m di dislivello, circa 3 h. Prenota in anticipo se vuoi visitare la casa del pedaggio di Greifenburg o l’interno di St. Athanasius. Percorribile da marzo a novembre.',
      terrainType: 'Strade di campagna, sentieri, vie di paese e una passerella sulla torbiera',
      shadeDesc: 'Circa un terzo nel bosco; scoperto nei prati del fondovalle e nella torbiera.',
      terrainDesc: 'Un anello tranquillo nel fondovalle dell’alta valle della Drava tra Berg im Drautal e Greifenburg: lungo il sentiero panoramico sopra la valle, giù per il Gnoppnitzbach fino all’ansa della Drava, oltre la solitaria chiesa gotica di St. Athanasius e attraverso il Berger Moos, con dieci stazioni che invitano a rallentare, respirare, toccare e camminare a piedi nudi.',
      waterDesc: 'Il Mühlbach, il Gnoppnitzbach, la Drava e il Berger Wildbach scorrono lungo l’anello, e presso il mulino Brunner c’è una vasca Kneipp. Porta comunque acqua e una ciotola per il cane.',
      dogNotes: 'Berg im Drautal e Greifenburg non hanno un’ordinanza propria sul guinzaglio, quindi vale lo standard ORMA per la Carinzia. ' + CARINTHIA_LAW_IT,
      startLabel: 'Il centro di Berg im Drautal, presso il municipio (Gemeindeamt), la partenza ufficiale',
      alt: 'Una chiesa gotica bianca con un ripido tetto di scandole e un campanile sottile, isolata in un prato, con montagne boscose e una cima a punta dietro sotto un cielo azzurro limpido',
      credit: 'La chiesa di St. Athanasius nei prati della valle della Drava, sul percorso',
      start: 'Parti dal centro di Berg im Drautal, sulla B100 nell’alta valle della Drava; parcheggia al municipio (Gemeindeamt). La stazione di Berg im Drautal è a circa 25 minuti a piedi.',
      sequence: 'Dal centro del paese segui il sentiero panoramico oltre il Glocknerhof fino a Greifenburg. Da lì cammina lungo il Gnoppnitzbach e attraverso l’ansa della Drava nel fondovalle, oltre la chiesa di St. Athanasius, poi avanti attraverso Saurasten e oltre il Berger Wildbach fino al centro del paese. Lungo il percorso ci sono dieci stazioni sensoriali: un esercizio di respirazione presso il Mühlbach, una panchina delle erbe, un prato da calpestare a piedi nudi all’Alpenblick, l’antica casa del pedaggio di Greifenburg, un percorso tattile nel bosco di Hautzendorf, una camminata sul Berger Moos, una sosta di quiete a St. Athanasius, un bagno per le braccia al mulino Brunner e un percorso nell’acqua della torbiera.',
      switches: 'Il sentiero panoramico oltre il Glocknerhof fino a Greifenburg; lungo il Gnoppnitzbach; attraverso l’ansa della Drava; oltre St. Athanasius; attraverso Saurasten; oltre il Berger Wildbach; ritorno al centro del paese.',
      hazards: [
        'L’anello attraversa la strada principale B100 (circa 60 m) e segue una strada secondaria per circa 70 m: lì tieni il cane al guinzaglio corto',
        'Vie di paese e strade di campagna sono circa un terzo dell’anello: tieni il cane al guinzaglio dove passano le auto',
        'Il Berger Moos è una torbiera umida: tieni il cane sulla passerella e sui sentieri',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/it/r/${walk.oaId}`;
  if (walk.sideTrips && !walk.sideTrips.length) delete walk.sideTrips;
}

module.exports = {
  batch: 'Hohe Tauern Kärnten batch 1 (Hohe Tauern – die Nationalpark-Region in Kärnten on Outdooractive)',
  at: '2026-12-07T12:00:00.000Z',
  source: {
    portal: `${BOARD} on Outdooractive`,
    publisher: `${BOARD} Tourismus GmbH (on Outdooractive)`,
    operator: BOARD,
    authority: `${BOARD} Tourismus GmbH`,
    tag: 'tourist board',
    name: BOARD,
    header: () => `${BOARD} on Outdooractive, screen of 5–7 December 2026; Austrian dog standard of 27 October 2026`,
    pageLabel: w => `${BOARD} on Outdooractive, “${w.pageName}” (its tour page, with figures, directions and line)`,
    guideLabel: w => `${BOARD}, ${w.pageName} (Outdooractive tour)`,
    linkLabel: w => `${BOARD} on Outdooractive, ${w.pageName}`,
  },
  countNote: 'with three walks from the Hohe Tauern national-park region in Carinthia: the Haritzersteig to the Bricciuskapelle and the Jungfernsprung from Heiligenblut, and the 17-herbs round from Berg im Drautal.',
  walks,
};

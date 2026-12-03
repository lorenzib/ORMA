// Breggia batch 1, screened 2 December 2026 from Ticino Turismo on Outdooractive, when the Swiss lane
// turned to low pools for the winter-share rule (owner, 20 Nov and 2 Dec 2026): the walk stays under
// 450 m and the board recommends it in every month.
// Held at first from the Lugano screen (shared notes screen-swiss/lugano) until the dog rule of the
// Breggia gorge park was sourced: a lead in the commune of Breggia and stay on the signed paths in the
// park; no dog ban. Published one way (Castel San Pietro – Morbio Inferiore) with no return, walked
// there and back on the same path (owner, 12 Nov and 1 Dec 2026).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const TICINO = {
  name: 'Ticino Turismo',
  publisher: 'Ticino Turismo (the Ticino cantonal tourist board, on Outdooractive)',
  operator: 'Ticino Turismo',
  authority: 'Ticino Turismo',
  portal: 'Ticino Turismo on Outdooractive',
  tag: 'tourist board',
};

const TI_URL = 'https://lexaris.de/book/version/documentflat/head/268459';
const TI_LINK = { label: 'Canton Ticino, Legge sui cani (RL 482.300)', url: TI_URL };
const TI_LAW = 'Canton Ticino, Legge sui cani (RL 482.300), art. 7 cpv. 4: in places used by the public or by other animals, dogs must always be kept on a lead (“nei luoghi frequentati dal pubblico o da altri animali, i cani vanno sempre tenuti al guinzaglio”)';
const BREGGIA_URL = 'https://comunebreggia.ch/Ordinanza-municipale-concernente-il-prelievo-della-tassa-sui-cani-la-custodia-dei-cani-e-l-igiene-delle-aree-pubbliche-del-Comune-di-Breggia-in-pubblicazione-868c4d00?i=1';
const geo = what => `geo.admin.ch (Swiss federal geoportal): ${what}`;

const LEAD = 'Keep your dog on a lead and on the signed paths: Ticino’s dog law and the commune of Breggia ask for a lead, and the gorge park asks visitors to keep to its signed paths.';
const LEAD_IT = 'Tieni il cane al guinzaglio e sui sentieri segnalati: lo chiedono la legge ticinese sui cani e il Comune di Breggia, e il parco delle gole chiede di restare sui suoi sentieri segnalati.';

const walks = [
  {
    id: 'breggia-gole-castel-san-pietro-morbio',
    oa: 801413683,
    source: TICINO,
    name: 'Breggia gorge from Castel San Pietro to Morbio Inferiore',
    slug: 'breggia-gorge-castel-san-pietro-morbio-and-back',
    gloss: 'a walk from the hill of Castel San Pietro, by the castle ruins and the Chiesa Rossa, down through the Breggia gorge park, past old mills, the Devil’s Bridge and the old cement works, to the Mulino del Ghitello at Morbio Inferiore, and back the same way',
    pageName: 'Il Parco delle Gole della Breggia',
    loop: false,
    quote: 'Distanza 4,1 km · Durata 1:15 h · Salita 38 m · Discesa 219 m · Facile · “Una visita al Parco permette infatti di compiere un viaggio lungo 200 milioni di anni di storia geologica”',
    area: 'Castel San Pietro, Chiesa Rossa – Punt da Canaa – Prato delle Streghe – Punt dal Farügin – ex cementificio Saceba – Mulino del Ghitello – Morbio Inferiore (Castel San Pietro, Breggia, Morbio Inferiore)',
    km1: 4.1,
    distance: 8.2,
    elevation: 257,
    hours: '3.07',
    comment: 'Communes: Castel San Pietro, Breggia and Morbio Inferiore. The line runs through the Parco delle Gole della Breggia, the amphibian site Gole della Breggia and the BLN landscape Monte Generoso, which have no dog rule of their own (geo.admin.ch identify); the park’s norms keep visitors on its signed paths (art. 12). Published one way (4.1 km, 38 m up, 219 m down) with no return, so the walk is walked there and back on the same path (owner, 12 Nov and 1 Dec 2026): 8.2 km, climb the board’s up plus down (257 m), time measured by ORMA (EU-DEM 25 m, DIN 33466, 3:04 on the 8.66 km line). The board’s line makes three short side trips (by the castle ruins, by the park board above the Punt da Canaa, and by the Mulino del Ghitello), walked out and back both ways. Roads: village lanes in Castel San Pietro and Morbio Inferiore (residential 860 m, service 650 m, unclassified 360 m of the 8.66 km), no main road. Board Facile; OSM marks 460 m of mountain path (T2) on the steps down into the gorge. Dog rules: Ticino lead in places used by the public or by other animals (Legge sui cani art. 7 cpv. 4); Breggia, dogs constantly on a lead (ordinance on dogs, 2026, art. 10 cpv. 1).',
    sideTrips: [
      { km: 0.55, note: 'A short side trip the board’s own line makes by the ruins of the Rusconi castle above the gorge, about 115 m out and back.' },
      { km: 1.15, note: 'A short side trip the board’s own line makes to the park board above the Punt da Canaa, about 75 m out and back.' },
      { km: 4.13, note: 'A short side trip the board’s own line makes by the Mulino del Ghitello, about 190 m out and back.' },
      { km: 4.32, note: 'The same side trip by the Mulino del Ghitello, at the turning point.' },
      { km: 7.51, note: 'The side trip to the park board above the Punt da Canaa again, on the way back.' },
      { km: 8.11, note: 'The side trip by the ruins of the Rusconi castle again, on the way back.' },
    ],
    routeText: 'Official 4.1 km one way from Castel San Pietro down the Breggia gorge park to Morbio Inferiore, as Ticino Turismo publishes it on Outdooractive (38 m up, 219 m down, 1:15 h, Facile); ORMA walks it there and back on the same path, 8.2 km with 257 m of climb, on the board’s own line.',
    startLabel: 'Castel San Pietro, by the Chiesa Rossa on the castle hill, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Castel San Pietro, above Mendrisio and Balerna (bus from Mendrisio or Chiasso), on the castle hill by the Chiesa Rossa and the ruins of the medieval castle, the board’s start.',
      sequence: 'Follow the signed path of the Parco delle Gole della Breggia down from the castle hill to the Punt da Canaa and the remains of the Mulino di Canaa by the river. Go on down the gorge to the Prato delle Streghe, a clearing with benches, and the Punt dal Farügin, the Devil’s Bridge, the best view into the gorge. At the bottom of the descent pass the great buildings of the old Saceba cement works and follow the path to the Mulino del Ghitello, a water mill from 1606 with a restaurant and picnic garden, at the edge of Morbio Inferiore. Come back the same way, uphill, to Castel San Pietro.',
      switches: 'Signed park path down from the Chiesa Rossa; Punt da Canaa and the Mulino di Canaa; Prato delle Streghe; Punt dal Farügin, the Devil’s Bridge; past the old Saceba cement works; Mulino del Ghitello at Morbio Inferiore, the turning point; back the same way.',
    },
    routeNumbers: 'The signed path of the Parco delle Gole della Breggia, from Castel San Pietro down the gorge to the Mulino del Ghitello at Morbio Inferiore, as Ticino Turismo describes it, then back the same way.',
    shapeNote: 'Ticino Turismo publishes this walk one way, from Castel San Pietro down the gorge to Morbio Inferiore (4.1 km, 38 m up, 219 m down, 1:15 h), with no return. ORMA walks it there and back on the same path: 8.2 km with 257 m of climb. The time, about 3 h, is measured by ORMA (EU-DEM 25 m, DIN 33466), not the board’s.',
    elevationText: 'Official one way: 4.1 km, 38 m up and 219 m down, 1:15 h, Facile, between 263 m and 444 m (Ticino Turismo, Outdooractive 801413683). There and back on the same path: 8.2 km with 257 m of climb; about 3 h measured by ORMA (EU-DEM 25 m, DIN 33466), since the board times the walk one way only.',
    photo: {
      platform: 'mapillary',
      key: '1109984166163637',
      local: 'breggia-gorge-path-fence.jpg',
      src: 'breggia-1/img/breggia-gorge-path-fence.jpg',
      creator: 'kaitu',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '11 December 2016',
      distance: 2,
      credit: 'The Breggia gorge from the park path',
      alt: 'A wooden rail fence on a leafy path above a steep wooded gorge, with ivy-covered trees and a stream running over pale rocks far below',
    },
    shade: 82,
    heat: 'moderate',
    hazards: [
      'About half a kilometre of the path is steep, stepped mountain path (T2) down into the gorge and back up: take it slowly with old dogs or dogs with sore joints',
      'The path runs above the steep sides of the gorge, with fences in places: keep your dog close and away from the edge',
      'Bathing in the river is not allowed, the board says: keep your dog out of the water',
    ],
    terrainType: 'Woodland paths and steps in a gorge, with village lanes at both ends',
    shadeDesc: 'Mostly in the shade of the woods in the gorge; open on the village lanes at both ends.',
    terrainDesc: 'A walk through one of Switzerland’s most important geological sites: in a kilometre and a half the Breggia cuts through rocks that span some 200 million years, from old marine limestones to clays full of ammonites. Along the way are the ruins of a medieval castle, the 14th-century Chiesa Rossa with its Gothic frescoes, old mills, the Devil’s Bridge over the gorge and the great buildings of the old cement works.',
    waterDesc: 'No drinking fountains on the way, the board says, and no bathing in the river: carry water for your dog. The Mulino del Ghitello, at the turning point, has a restaurant.',
    dogNotes: LEAD,
    tips: 'Start in Castel San Pietro, by the Chiesa Rossa: 8.2 km there and back with 257 m of climb, about 3 h by ORMA’s estimate, with the climb on the way back. Low and shaded, the board recommends it in every month; after rain the paths in the gorge are slippery.',
    desc: 'From the castle hill of Castel San Pietro down the Breggia gorge, past old mills, the Devil’s Bridge and the old cement works, to the Mulino del Ghitello at Morbio Inferiore, and back the same way: about 8.2 km, 3 h.',
    sources: [
      TI_LAW,
      'Breggia, Ordinanza municipale concernente il prelievo della tassa sui cani, la custodia dei cani e l’igiene delle aree pubbliche (ris. mun. 1826, 26 Jan 2026), art. 10 cpv. 1: dogs of every breed must be kept constantly on a lead (“devono quindi essere tenuti costantemente al guinzaglio”)',
      'Parco delle Gole della Breggia, norme di attuazione del piano di utilizzazione cantonale, art. 12: movement in the park is limited to the signed paths (“gli spostamenti all’interno del Parco sono limitati ai percorsi segnalati”); no dog ban',
      geo('the line crosses the amphibian site Gole della Breggia and the BLN landscape Monte Generoso, which have no dog rule of their own; no hunting reserve, bird reserve, park of national importance or wildlife rest zone'),
    ],
    links: [TI_LINK, { label: 'Breggia, ordinance on dogs (2026)', url: BREGGIA_URL }],
    line: { km: 8.2, ascent: 257, time: '3:04' },
    itName: 'Le Gole della Breggia da Castel San Pietro a Morbio Inferiore',
    it: {
      gloss: 'una passeggiata dal colle di Castel San Pietro, presso le rovine del castello e la Chiesa Rossa, giù nel parco delle Gole della Breggia, oltre vecchi mulini, il Ponte del Diavolo e l’ex cementificio, fino al Mulino del Ghitello a Morbio Inferiore, e ritorno per la stessa via',
      desc: 'Dal colle di Castel San Pietro giù per le Gole della Breggia, oltre vecchi mulini, il Ponte del Diavolo e l’ex cementificio, fino al Mulino del Ghitello a Morbio Inferiore, e ritorno per la stessa via: circa 8,2 km, 3 h.',
      tips: 'Parti da Castel San Pietro, presso la Chiesa Rossa: 8,2 km andata e ritorno con 257 m di dislivello, circa 3 h secondo la stima di ORMA, con la salita al ritorno. Basso e ombreggiato, il portale lo consiglia in tutti i mesi; dopo la pioggia i sentieri nella gola sono scivolosi.',
      terrainType: 'Sentieri nel bosco e scalini in una gola, con stradine di paese alle due estremità',
      shadeDesc: 'Quasi tutto all’ombra dei boschi della gola; al sole sulle stradine di paese alle due estremità.',
      terrainDesc: 'Una passeggiata in uno dei geotopi più importanti della Svizzera: in un chilometro e mezzo la Breggia attraversa rocce che coprono circa 200 milioni di anni, dai calcari marini più antichi alle argille ricche di ammoniti. Lungo il percorso si incontrano le rovine di un castello medievale, la Chiesa Rossa del XIV secolo con i suoi affreschi gotici, vecchi mulini, il Ponte del Diavolo sopra la gola e le grandi strutture dell’ex cementificio.',
      waterDesc: 'Nessuna fontana lungo il percorso, indica il portale, e divieto di balneazione nel fiume: porta acqua per il cane. Il Mulino del Ghitello, al punto di ritorno, ha un ristorante.',
      dogNotes: LEAD_IT,
      startLabel: 'Castel San Pietro, presso la Chiesa Rossa sul colle del castello, la partenza ufficiale',
      alt: 'Una staccionata di legno su un sentiero coperto di foglie sopra una ripida gola boscosa, con alberi coperti d’edera e un torrente che scorre su rocce chiare molto più in basso',
      credit: 'Le Gole della Breggia dal sentiero del parco',
      start: 'Parti da Castel San Pietro, sopra Mendrisio e Balerna (autobus da Mendrisio o Chiasso), sul colle del castello presso la Chiesa Rossa e le rovine del castello medievale, la partenza indicata dal portale.',
      sequence: 'Segui il sentiero segnalato del Parco delle Gole della Breggia giù dal colle del castello fino al Punt da Canaa e ai resti del Mulino di Canaa sul fiume. Prosegui giù per la gola fino al Prato delle Streghe, una radura con panchine, e al Punt dal Farügin, il Ponte del Diavolo, il punto migliore per osservare la gola. In fondo alla discesa passa accanto alle grandi strutture dell’ex cementificio Saceba e segui il sentiero fino al Mulino del Ghitello, un mulino ad acqua del 1606 con ristorante e giardino pic-nic, al margine di Morbio Inferiore. Torna per la stessa via, in salita, a Castel San Pietro.',
      switches: 'Sentiero segnalato del parco giù dalla Chiesa Rossa; Punt da Canaa e Mulino di Canaa; Prato delle Streghe; Punt dal Farügin, il Ponte del Diavolo; oltre l’ex cementificio Saceba; Mulino del Ghitello a Morbio Inferiore, il punto di ritorno; ritorno per la stessa via.',
      hazards: [
        'Circa mezzo chilometro del percorso è sentiero di montagna ripido e a gradini (T2) giù nella gola e su di nuovo: vai piano con cani anziani o con articolazioni doloranti',
        'Il sentiero corre sopra i fianchi ripidi della gola, a tratti con staccionate: tieni il cane vicino e lontano dal bordo',
        'Nel fiume vige il divieto di balneazione, indica il portale: tieni il cane fuori dall’acqua',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Breggia batch 1 (Ticino Turismo)',
  at: '2026-12-03T12:00:00.000Z',
  source: { ...TICINO, header: () => 'Breggia batch 1, a walk from Ticino Turismo on Outdooractive' },
  countNote: 'with the Breggia gorge walk from Castel San Pietro.',
  walks,
};

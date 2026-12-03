// Interlaken batch 2 (Bernese Oberland), screened 2 December 2026 from the Interlaken Tourismus tours
// above 800 m left over from the Lake Thun winter screen, and built once the winter mix had room for
// summer walks (owner rule of 2 Dec 2026: summer batches wait only while they would push the winter
// share under 30%; it stood at 33% when this batch was built).
// 33 tours not screened before: 8 in size and in scope; Bärglischöpf (T3), Schwanden – Reust (board
// Difficile) and Hilterfingen – Heiligenschwendi (984 m of climb there and back) hold on the rules,
// the Lombachalp moors and the Schwanden fitness trail do not draw, Wilerallmi – Oberbärgli has no
// photo (photo-only hold); these two pass. Funnel and sources: shared notes screen-swiss/interlaken2.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const INTERLAKEN = {
  name: 'Interlaken Tourismus',
  publisher: 'Interlaken Tourismus (the Interlaken regional tourist board, on Outdooractive)',
  operator: 'Interlaken Tourismus',
  authority: 'Interlaken Tourismus',
  portal: 'Interlaken Tourismus on Outdooractive',
  tag: 'tourist board',
};

const BE_URL = 'https://www.belex.sites.be.ch/app/de/texts_of_law/916.31';
const BE_LINK = { label: 'Canton of Bern dog law (Hundegesetz, BSG 916.31), Art. 7: lead on grazed pastures', url: BE_URL };
const BE_SOURCE = 'Canton of Bern dog law (Hundegesetz, BSG 916.31, version of 1 April 2021), Art. 7 Abs. 1 lit. d: dogs must be on a lead “beim Betreten von Weiden, auf denen sich Nutztiere aufhalten (bestossene Weiden)”, on pastures where livestock is grazing';
const BE_LEAD = 'In the canton of Bern, keep your dog on a lead on any pasture where cows, sheep or goats are grazing (cantonal dog law, Art. 7).';
const BE_LEAD_IT = 'Nel Canton Berna tieni il cane al guinzaglio su ogni pascolo dove pascolano mucche, pecore o capre (legge cantonale sui cani, art. 7).';
const HBS_URL = 'https://oerebfiles.apps.be.ch/9986/4500/091_Sb_Hinterburg_Oltscheren_1974.pdf';

const walks = [
  {
    id: 'interlaken-schwanden-blueme-loop',
    oa: 256314727,
    source: INTERLAKEN,
    name: 'Blueme tower loop from Schwanden',
    slug: 'schwanden-blueme-tower-loop-sigriswil',
    gloss: 'a loop above Lake Thun from Schwanden, above Sigriswil, up the old forest road through the Cheerwald to the Blueme lookout tower, and back over the Schwändiblueme, Hinterport and the Tschingelallmi pastures on the panoramic path',
    pageName: 'Schwanden – torre panoramica «Blueme»',
    loop: true,
    quote: 'Distanza 8,3 km · Durata 2:30 h · Salita 318 m · Discesa 313 m · Media · “La salita sulla torre alta 16 m è d’obbligo”',
    area: 'Schwanden, Säge – Cheerwald – old forest road – Blueme tower – Schwändiblueme – Hinterport – Tschingelallmi – Schwanden, Säge (Sigriswil)',
    km1: 8.3,
    distance: 8.3,
    elevation: 318,
    hours: '2.5',
    comment: 'Commune: Sigriswil. No federal protected area on the line (geo.admin.ch identify: no BLN landscape, park, moor, hunting reserve or wildlife rest zone). Loop as published; the line is 8.24 km on the board’s guide, clean. Roads: forest roads (track) 4.7 km; service and other lanes 380 m, 5% of the line; 20 m on the Schwandenstrasse (tertiary) at the start. OSM hiking 1.8 km, no T2; board Media. About 17% of the line is shared with the Blueme walk from Sigriswil (36195388), well under a duplicate. Dog rule: Bern lead on grazed pastures (Hundegesetz Art. 7 lit. d); Sigriswil has no dog rule of its own.',
    routeText: 'Official 8.3 km loop from the Schwanden, Säge bus stop to the Blueme tower and back over the Tschingelallmi, as Interlaken Tourismus publishes it on Outdooractive (318 m up, 313 m down, 2:30 h, Media), on the board’s own line.',
    startLabel: 'Schwanden (Sigriswil), Säge bus stop, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Schwanden, Säge bus stop above Sigriswil (bus 24 from Sigriswil, Dorf or Oberhofen, Dorf), where there is free parking, the board’s start.',
      sequence: 'Follow the Meiersmaadstrasse for a few metres and turn left at the “Blueme” sign onto the forest road into the Cheerwald. Keep right on the old forest road along the shady slope; a last climb of about 350 m brings you to the Blueme, with benches, barbecue places and a 16 m lookout tower over the Bernese Alps and as far as the Jura. Come back by the Schwändiblueme, Hinterport and the Tschingelallmi, then along the panoramic path to the Säge bus stop.',
      switches: 'Meiersmaadstrasse, then left onto the forest road into the Cheerwald; keep right on the old forest road; last climb to the Blueme tower; back by the Schwändiblueme and Hinterport; across the Tschingelallmi; panoramic path back to Schwanden, Säge.',
    },
    routeNumbers: 'From the Schwanden, Säge bus stop through the Cheerwald to the Blueme tower and back by the Schwändiblueme, Hinterport and the Tschingelallmi, as Interlaken Tourismus describes the loop, partly on signed Bern hiking trails.',
    shapeNote: 'A loop, as the board describes and draws it: up through the Cheerwald to the Blueme tower and back over the pastures to Schwanden (8.3 km, 318 m of climb, 2:30 h).',
    elevationText: 'Official loop: 8.3 km, 318 m up and 313 m down, 2:30 h, Media, between 1,074 m and 1,392 m (Interlaken Tourismus, Outdooractive 256314727).',
    photo: {
      platform: 'commons',
      file: 'The Vanishing Paraglider (178133397).jpeg',
      local: 'schwanden-meadows-rothorn.jpg',
      src: 'interlaken-2/img/schwanden-meadows-rothorn.jpg',
      creator: 'R D',
      licence: 'CC0',
      licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      date: '16 October 2016',
      distance: 16,
      credit: 'Meadows and farmhouses above Schwanden, below the limestone ridge',
      alt: 'Green rolling pastures dotted with wooden farmhouses and dark fir woods, below a long grey limestone ridge under an overcast sky',
    },
    shade: 63,
    heat: 'moderate',
    hazards: [
      'Cows graze the Tschingelallmi and the pastures round Schwanden in summer: keep your dog on a lead there, as Bern’s dog law asks',
      'The Blueme has barbecue places and is busy at weekends: keep your dog close around the fires and the tower',
    ],
    terrainType: 'Forest roads, woodland paths and paths across alpine pastures',
    shadeDesc: 'Shaded on the way up through the Cheerwald; open on the pastures of the Tschingelallmi on the way back.',
    terrainDesc: 'A loop on the sunny terrace above Lake Thun, from the hamlet of Schwanden up through the woods to the Blueme, a wooded hilltop with a 16 m lookout tower. From the top the view takes in the Bernese Alps and reaches as far as the Jura; the way back crosses open pastures with views over the lake.',
    waterDesc: 'No fountain on the loop is named by the board: carry water for your dog. There are barbecue places and benches at the Blueme.',
    dogNotes: BE_LEAD,
    tips: 'Start at the Schwanden, Säge bus stop: an 8.3 km loop with 318 m of climb, 2:30 h as the board lists. For an easier return the board suggests the forest road. Above 1,000 m, it is a walk for spring to autumn.',
    desc: 'A loop from Schwanden above Lake Thun, up through the woods to the Blueme lookout tower and back across the pastures: about 8.3 km, 2 h 30.',
    sources: [
      BE_SOURCE + '; Sigriswil publishes no dog rule of its own online (only a dog-tax ordinance, 10 Dec 2012), so the cantonal rule applies',
      'geo.admin.ch (Swiss federal geoportal): no BLN landscape, park, moor, hunting reserve, bird reserve or wildlife rest zone on the line',
    ],
    links: [BE_LINK],
    line: { km: 8.3, ascent: 318, time: '2:30' },
    itName: 'Anello della torre Blueme da Schwanden',
    it: {
      gloss: 'un anello sopra il Lago di Thun da Schwanden, sopra Sigriswil, su per la vecchia strada forestale nel Cheerwald fino alla torre panoramica del Blueme, e ritorno per la Schwändiblueme, Hinterport e i pascoli della Tschingelallmi sul sentiero panoramico',
      desc: 'Un anello da Schwanden sopra il Lago di Thun, su per i boschi fino alla torre panoramica del Blueme e ritorno attraverso i pascoli: circa 8,3 km, 2 h 30.',
      tips: 'Parti dalla fermata Schwanden, Säge: un anello di 8,3 km con 318 m di dislivello, 2:30 h come indica il portale. Per un ritorno più comodo il portale suggerisce la strada forestale. Sopra i 1000 m, è un percorso dalla primavera all’autunno.',
      terrainType: 'Strade forestali, sentieri nel bosco e sentieri attraverso pascoli alpini',
      shadeDesc: 'All’ombra in salita nel Cheerwald; allo scoperto sui pascoli della Tschingelallmi al ritorno.',
      terrainDesc: 'Un anello sulla soleggiata terrazza sopra il Lago di Thun, dalla frazione di Schwanden su per i boschi fino al Blueme, una cima boscosa con una torre panoramica alta 16 m. Dalla cima la vista abbraccia le Alpi bernesi e arriva fino al Giura; il ritorno attraversa pascoli aperti con vista sul lago.',
      waterDesc: 'Il portale non indica fontane lungo l’anello: porta acqua per il cane. Al Blueme ci sono aree barbecue e panchine.',
      dogNotes: BE_LEAD_IT,
      startLabel: 'Schwanden (Sigriswil), fermata dell’autobus Säge, la partenza ufficiale',
      alt: 'Verdi pascoli ondulati punteggiati di case coloniche in legno e boschi scuri di abeti, sotto una lunga cresta calcarea grigia e un cielo coperto',
      credit: 'Prati e case coloniche sopra Schwanden, sotto la cresta calcarea',
      start: 'Parti dalla fermata Schwanden, Säge sopra Sigriswil (autobus 24 da Sigriswil, Dorf o da Oberhofen, Dorf), dove c’è un parcheggio gratuito, la partenza indicata dal portale.',
      sequence: 'Segui per pochi metri la Meiersmaadstrasse e al cartello «Blueme» svolta a sinistra sulla strada forestale nel Cheerwald. Tieni la destra sulla vecchia strada forestale lungo il versante ombreggiato; un’ultima salita di circa 350 m porta al Blueme, con panchine, aree barbecue e una torre panoramica di 16 m sulle Alpi bernesi e fino al Giura. Torna per la Schwändiblueme, Hinterport e la Tschingelallmi, poi lungo il sentiero panoramico fino alla fermata Säge.',
      switches: 'Meiersmaadstrasse, poi a sinistra sulla strada forestale nel Cheerwald; tieni la destra sulla vecchia strada forestale; ultima salita alla torre del Blueme; ritorno per la Schwändiblueme e Hinterport; attraverso la Tschingelallmi; sentiero panoramico fino a Schwanden, Säge.',
      hazards: [
        'D’estate sulla Tschingelallmi e sui pascoli intorno a Schwanden pascolano le mucche: lì tieni il cane al guinzaglio, come chiede la legge bernese sui cani',
        'Il Blueme ha aree barbecue ed è frequentato nei fine settimana: tieni il cane vicino intorno ai fuochi e alla torre',
      ],
    },
  },
  {
    id: 'interlaken-axalp-woodcarvers-trail',
    oa: 23490956,
    source: INTERLAKEN,
    name: 'Woodcarvers’ trail from Axalp to the Hinterburgseeli',
    slug: 'axalp-woodcarvers-trail-hinterburgseeli-and-back',
    gloss: 'a short walk high above Lake Brienz from the Axalp postbus terminus, past dozens of wooden sculptures carved from storm-felled stumps, through alpine pastures and open mountain woods down to the little Hinterburgseeli lake, and back the same way',
    pageName: 'Sentiero degli intagliatori',
    loop: false,
    quote: 'Distanza 2,7 km · Durata 1:00 h · Salita 85 m · Discesa 104 m · Media · “L’intera escursione, andata e ritorno, dura circa 2-3 ore”',
    area: 'Axalp postbus terminus – Farnigen – woodcarvers’ sculptures – Hinterburgseeli (Brienz)',
    km1: 2.7,
    distance: 5.4,
    elevation: 189,
    hours: '1.85',
    comment: 'Commune: Brienz BE. Published one way (2.7 km, 85 m up, 104 m down, 1:00 h); the board itself says the walk is done there and back (“andata e ritorno … circa 2-3 ore”), so it is walked there and back on the same path: 5.4 km, climb the board’s up plus down (189 m), time measured by ORMA (EU-DEM 25 m, DIN 33466: 1:51 on the 5.45 km line); the board’s 2–3 h includes time at the sculptures. The lake lies in the cantonal nature reserve Hinterburg-Oltscheren (RRB 4423, 20 Nov 1974), which forbids disturbing wildlife and letting dogs run unsupervised (art. 4 e); no lead rule and no ban. The line crosses the federal wildlife rest zone Brienz Balzisschwand (no. 17.0), closed in the ski season only, on an authorised route. Roads: none; path 5.2 km and track 230 m. OSM hiking 2.4 km, no T2; board Media. Dog rules: Bern lead on grazed pastures (Hundegesetz Art. 7 lit. d) and the reserve’s supervision rule.',
    routeText: 'Official 2.7 km one way from the Axalp postbus terminus along the woodcarvers’ trail to the Hinterburgseeli, as Interlaken Tourismus publishes it on Outdooractive (85 m up, 104 m down, 1:00 h, Media), walked there and back as the board describes, 5.4 km with 189 m of climb, on the board’s own line.',
    startLabel: 'Axalp, postbus terminus, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Axalp postbus terminus, high above Lake Brienz (postbus from Brienz), where the woodcarvers’ trail begins, the board’s start.',
      sequence: 'Follow the woodcarvers’ trail with a gentle up and down through alpine pastures and open mountain woods by Farnigen, past dozens of wooden sculptures that carvers from the Brienz region made from stumps left by the storm Lothar and the avalanche winter of 1999. Near the end a steep zigzag path leads down to the Hinterburgseeli, a little lake in a nature reserve, with a barbecue place. Come back the same way to Axalp.',
      switches: 'From the Axalp terminus along the woodcarvers’ trail; through the pastures by Farnigen among the sculptures; zigzag path down to the Hinterburgseeli, the turning point; back the same way.',
    },
    routeNumbers: 'The woodcarvers’ trail from the Axalp postbus terminus by Farnigen to the Hinterburgseeli, as Interlaken Tourismus describes it, then back the same way.',
    shapeNote: 'Interlaken Tourismus publishes this walk one way, from Axalp to the Hinterburgseeli (2.7 km, 85 m up, 104 m down, 1:00 h), and says the whole walk there and back takes 2–3 hours with the sculptures. ORMA walks it there and back on the same path: 5.4 km with 189 m of climb. The time, about 1 h 50 of walking, is measured by ORMA (EU-DEM 25 m, DIN 33466).',
    elevationText: 'Official one way: 2.7 km, 85 m up and 104 m down, 1:00 h, Media, between 1,515 m and 1,620 m (Interlaken Tourismus, Outdooractive 23490956). There and back on the same path: 5.4 km with 189 m of climb; about 1 h 50 of walking measured by ORMA (EU-DEM 25 m, DIN 33466), 2–3 h with the sculptures as the board says.',
    photo: {
      platform: 'commons',
      file: '2007-10-05 Hinterburgseeli 02.jpg',
      local: 'axalp-hinterburgseeli.jpg',
      src: 'interlaken-2/img/axalp-hinterburgseeli.jpg',
      creator: 'Hansueli Krapf',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      date: '5 October 2007',
      distance: 11,
      credit: 'The Hinterburgseeli, at the end of the woodcarvers’ trail',
      alt: 'A still green mountain lake mirroring dark fir woods and a grey cliff with yellow autumn larches, with a grassy bank and stones in the foreground',
    },
    shade: 52,
    heat: 'low',
    hazards: [
      'The Hinterburgseeli lies in a nature reserve where dogs may not run unsupervised: keep yours close and out of the lake',
      'Cows graze the Axalp pastures in summer: keep your dog on a lead there, as Bern’s dog law asks',
      'The last stretch down to the lake is a steep zigzag path, and it is the climb on the way back: take it slowly with old dogs',
    ],
    terrainType: 'Mountain paths through alpine pastures and open woods, with a steep zigzag at the end',
    shadeDesc: 'Half in the open on the pastures, half in open mountain woods; the lake shore is sunny.',
    terrainDesc: 'An easy walk at about 1,500 m on the Axalp, high above Lake Brienz. The path is lined with wooden sculptures carved by the woodcarvers of the Brienz region from stumps left by the storm Lothar and the avalanche winter of 1999; new ones are added each year in a carvers’ week. It ends at the Hinterburgseeli, a little lake in a nature reserve.',
    waterDesc: 'The Hinterburgseeli at the turning point, but it is a nature reserve: let your dog drink at the shore only if the signs allow it, and carry water.',
    dogNotes: 'Keep your dog under supervision in the Hinterburgseeli nature reserve, where dogs may not run unsupervised (reserve decree, art. 4), and on a lead on any pasture where cows are grazing (Bern dog law, Art. 7).',
    tips: 'Start at the Axalp postbus terminus, postbus from Brienz: 5.4 km there and back with 189 m of climb, about 1 h 50 of walking by ORMA’s estimate, 2–3 h with the sculptures as the board says. A summer walk at 1,500 m; the barbecue place by the lake is a good stop.',
    desc: 'From the Axalp above Lake Brienz along the woodcarvers’ trail, past wooden sculptures, to the Hinterburgseeli mountain lake, and back the same way: about 5.4 km, 2 h.',
    sources: [
      'Canton of Bern, Naturschutzgebiet Hinterburg-Oltscheren (Regierungsratsbeschluss Nr. 4423, 20 November 1974), art. 4 lit. e: forbidden in the reserve are disturbing wild animals and letting dogs run unsupervised (“das unbeaufsichtigte Laufenlassen von Hunden”); no lead rule and no ban',
      BE_SOURCE,
      'geo.admin.ch (Swiss federal geoportal): the line crosses the wildlife rest zone Brienz Balzisschwand (no. 17.0), access ban in the ski season only (Überbauungsordnung Nr. 3 Axalp, 2014), on an authorised route; no BLN landscape, park, moor or hunting reserve',
    ],
    links: [{ label: 'Bern, Naturschutzgebiet Hinterburg-Oltscheren (RRB 4423, 1974)', url: HBS_URL }, BE_LINK],
    line: { km: 5.4, ascent: 189, time: '1:51' },
    itName: 'Sentiero degli intagliatori dall’Axalp all’Hinterburgseeli',
    it: {
      gloss: 'una breve passeggiata alta sopra il Lago di Brienz dal capolinea dell’autopostale dell’Axalp, oltre decine di sculture in legno ricavate da ceppi abbattuti dalle tempeste, attraverso pascoli alpini e radi boschi di montagna fino al piccolo lago Hinterburgseeli, e ritorno per la stessa via',
      desc: 'Dall’Axalp sopra il Lago di Brienz lungo il sentiero degli intagliatori, oltre sculture in legno, fino al laghetto di montagna Hinterburgseeli, e ritorno per la stessa via: circa 5,4 km, 2 h.',
      tips: 'Parti dal capolinea dell’autopostale dell’Axalp, autopostale da Brienz: 5,4 km andata e ritorno con 189 m di dislivello, circa 1 h 50 di cammino secondo la stima di ORMA, 2–3 h con le sculture come indica il portale. Un percorso estivo a 1500 m; l’area barbecue presso il lago è una buona sosta.',
      terrainType: 'Sentieri di montagna tra pascoli alpini e radi boschi, con uno zigzag ripido alla fine',
      shadeDesc: 'Metà allo scoperto sui pascoli, metà in radi boschi di montagna; la riva del lago è soleggiata.',
      terrainDesc: 'Una passeggiata facile a circa 1500 m sull’Axalp, alta sopra il Lago di Brienz. Il sentiero è fiancheggiato da sculture in legno intagliate dagli scultori della regione di Brienz nei ceppi lasciati dalla tempesta Lothar e dall’inverno delle valanghe del 1999; ogni anno se ne aggiungono di nuove durante la settimana degli intagliatori. Termina all’Hinterburgseeli, un laghetto in una riserva naturale.',
      waterDesc: 'L’Hinterburgseeli al punto di ritorno, ma è una riserva naturale: lascia bere il cane alla riva solo se i cartelli lo permettono, e porta acqua.',
      dogNotes: 'Tieni il cane sotto sorveglianza nella riserva naturale dell’Hinterburgseeli, dove i cani non possono correre senza sorveglianza (decreto della riserva, art. 4), e al guinzaglio su ogni pascolo dove pascolano mucche (legge bernese sui cani, art. 7).',
      startLabel: 'Axalp, capolinea dell’autopostale, la partenza ufficiale',
      alt: 'Un laghetto di montagna verde e immobile che riflette scuri boschi di abeti e una parete grigia con larici gialli d’autunno, con una riva erbosa e sassi in primo piano',
      credit: 'L’Hinterburgseeli, alla fine del sentiero degli intagliatori',
      start: 'Parti dal capolinea dell’autopostale dell’Axalp, alto sopra il Lago di Brienz (autopostale da Brienz), dove inizia il sentiero degli intagliatori, la partenza indicata dal portale.',
      sequence: 'Segui il sentiero degli intagliatori con un leggero saliscendi tra pascoli alpini e radi boschi di montagna presso Farnigen, oltre decine di sculture in legno che gli intagliatori della regione di Brienz hanno ricavato dai ceppi lasciati dalla tempesta Lothar e dall’inverno delle valanghe del 1999. Verso la fine un ripido sentiero a zigzag scende all’Hinterburgseeli, un laghetto in una riserva naturale, con un’area barbecue. Torna per la stessa via all’Axalp.',
      switches: 'Dal capolinea dell’Axalp lungo il sentiero degli intagliatori; tra i pascoli presso Farnigen fra le sculture; sentiero a zigzag giù fino all’Hinterburgseeli, il punto di ritorno; ritorno per la stessa via.',
      hazards: [
        'L’Hinterburgseeli si trova in una riserva naturale dove i cani non possono correre senza sorveglianza: tieni il tuo vicino e fuori dal lago',
        'D’estate sui pascoli dell’Axalp pascolano le mucche: lì tieni il cane al guinzaglio, come chiede la legge bernese sui cani',
        'L’ultimo tratto verso il lago è un ripido sentiero a zigzag, ed è la salita del ritorno: vai piano con i cani anziani',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Interlaken batch 2 (Interlaken Tourismus)',
  at: '2026-12-03T12:00:00.000Z',
  source: { ...INTERLAKEN, header: () => 'Interlaken batch 2, walks from Interlaken Tourismus on Outdooractive' },
  countNote: 'with the Blueme tower loop from Schwanden and the woodcarvers’ trail on the Axalp.',
  walks,
};

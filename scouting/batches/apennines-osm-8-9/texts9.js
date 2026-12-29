// Page texts of batch 9 in the plain style the owner approved on 27 Dec 2026: what the walk is like first, no repeated figures,
// no survey words (except "T2" in the warnings: trail-level.js reads it as rough ground), warnings that say what to do. English and Italian side by side; every fact comes from facts9.json.
'use strict';
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
const HZ = {
  t2: ['About {km} km is mountain path (T2), steep or rough in places: you and your dog need to be sure-footed.', 'Circa {kmi} km sono su sentiero di montagna (T2), a tratti ripido o sconnesso: serve passo sicuro, per te e per il cane.'],
  tenth: ['About a tenth of the walk is on quiet paved lanes: keep your dog close, as cars may pass.', 'Circa un decimo della camminata è su stradine asfaltate tranquille: tieni vicino il cane, possono passare auto.'],
  quarter: ['About a quarter of the walk is on quiet paved lanes: keep your dog close, as cars may pass.', 'Circa un quarto della camminata è su stradine asfaltate tranquille: tieni vicino il cane, possono passare auto.'],
  third: ['About a third of the walk is on quiet paved lanes: keep your dog close, as cars may pass.', 'Circa un terzo della camminata è su stradine asfaltate tranquille: tieni vicino il cane, possono passare auto.'],
  cows: ['In summer, cows or sheep may be grazing here. Keep your dog on a lead near them and their guard dogs.', 'D’estate qui possono pascolare mucche o pecore. Tieni il cane al guinzaglio vicino a loro e ai cani da guardia.'],
};
const hz = (k, v = {}) => HZ[k].map(s => fill(s, v));
const W0 = ['We know of no fountain on the way: bring water for you and your dog.', 'Non conosciamo fontane lungo il percorso: porta acqua per te e per il cane.'];
const W1 = ['There is a drinking fountain on the way. It may be dry, so bring some water too.', 'Lungo il percorso c’è una fontana. Può essere asciutta, quindi porta anche un po’ d’acqua.'];
const W2 = ['There are two drinking fountains on the way. They may be dry, so bring some water too.', 'Lungo il percorso ci sono due fontane. Possono essere asciutte, quindi porta anche un po’ d’acqua.'];
const S1 = ['There is a spring on the way. It may be dry, so bring some water too.', 'Lungo il percorso c’è una sorgente. Può essere asciutta, quindi porta anche un po’ d’acqua.'];
const SAME = ['Come back the same way.', 'Torna per la stessa via.'];
const signs = (n, en, it) => [`Follow the red and white signs for path ${n}${en}`, `Segui i segnavia bianco-rossi del sentiero ${n}${it}`];

// desc, tips, start, sequence, terrain, water, hazards: [English, Italian]
module.exports = {
  6547874: {
    desc: ['A shady walk through the woods of Monte Ventasso to the Cadoniche bivouac, a small mountain shelter, and back the same way.', 'Una camminata ombrosa nei boschi del Monte Ventasso fino al Bivacco Le Cadoniche, un piccolo riparo di montagna, e ritorno per la stessa via.'],
    tips: ['There is a car park at Ventasso Laghi. The path goes up and down, so you climb on the way back too. The Lago Calamone is close to the path.', 'A Ventasso Laghi c’è un parcheggio. Il sentiero sale e scende, quindi c’è salita anche al ritorno. Il Lago Calamone è vicino al sentiero.'],
    start: ['Start at Ventasso Laghi, where path 665 meets the road.', 'Parti da Ventasso Laghi, dove il sentiero 665 incontra la strada.'],
    seq: signs(665, ' to the bivouac.', ' fino al bivacco.'),
    terrain: ['Mostly footpath, with some forest track.', 'Per lo più sentiero, con qualche tratto di strada forestale.'], water: ['There is a spring near the bivouac. It may be dry, so bring some water too.', 'Vicino al bivacco c’è una sorgente. Può essere asciutta, quindi porta anche un po’ d’acqua.'], hz: 'T2',
  },
  553322: {
    desc: ['A long walk on ridge tracks through woods, past Monte Acuto and Monte della Croce, to just below Monte Macchia dei Cani, and back the same way.', 'Una lunga camminata su strade sterrate di crinale tra i boschi, passando per Monte Acuto e Monte della Croce, fin sotto Monte Macchia dei Cani, e ritorno per la stessa via.'],
    tips: ['There is a small car park near the church of Valmaggiore. More than half of the walk is shaded.', 'Vicino alla chiesa di Valmaggiore c’è un piccolo parcheggio. Più di metà del percorso è all’ombra.'],
    start: ['Start at Valmaggiore, on path 701 near the church.', 'Parti da Valmaggiore, sul sentiero 701 vicino alla chiesa.'],
    seq: signs(701, ', past Monte Acuto and Monte della Croce. Turn back below Monte Macchia dei Cani.', ', passando per Monte Acuto e Monte della Croce. Torna indietro sotto Monte Macchia dei Cani.'),
    terrain: ['Almost all on tracks.', 'Quasi tutto su strade sterrate.'], water: W0, hz: 'T2',
  },
  358900: {
    desc: ['A short, shady climb from the Lago Santo Modenese to Passo Boccaia, and back the same way.', 'Una breve salita ombrosa dal Lago Santo Modenese a Passo Boccaia, e ritorno per la stessa via.'],
    tips: ['Go in summer or early autumn: the pass is at about 1,584 m, where snow stays late. There is a car park near the lake, and you pass two mountain huts.', 'Vai d’estate o all’inizio dell’autunno: il passo è a circa 1.584 m, dove la neve resta a lungo. Vicino al lago c’è un parcheggio, e si passa per due rifugi.'],
    start: ['Start on Via Lago Santo, where path 529 begins.', 'Parti da Via Lago Santo, dove inizia il sentiero 529.'],
    seq: signs(529, ', past the lake and its huts, up to Passo Boccaia.', ', passando per il lago e i suoi rifugi, in salita fino a Passo Boccaia.'),
    terrain: ['Mostly footpath, with some track.', 'Per lo più sentiero, con qualche tratto di strada sterrata.'], water: W2, hz: 'T2 tenth',
  },
  4851076: {
    desc: ['A shady walk through the woods from San Benedetto in Alpe to the Rifugio Prato Bovi, and back the same way.', 'Una camminata ombrosa nel bosco da San Benedetto in Alpe al Rifugio Prato Bovi, e ritorno per la stessa via.'],
    tips: ['There are car parks in San Benedetto in Alpe. The path goes up and down, so you climb on the way back too.', 'A San Benedetto in Alpe ci sono parcheggi. Il sentiero sale e scende, quindi c’è salita anche al ritorno.'],
    start: ['Start on Via Biforco in San Benedetto in Alpe, where path 427 begins.', 'Parti da Via Biforco a San Benedetto in Alpe, dove inizia il sentiero 427.'],
    seq: signs(427, ' to the Rifugio Prato Bovi.', ' fino al Rifugio Prato Bovi.'),
    terrain: ['Mostly mountain path, with some forest track.', 'Per lo più sentiero di montagna, con qualche tratto di strada forestale.'], water: W1, hz: 'T2',
  },
  19688132: {
    desc: ['A climb on mountain paths through the woods of the Bidente valley to Monte delle Petrose, and back the same way.', 'Una salita su sentieri di montagna nei boschi della valle del Bidente fino a Monte delle Petrose, e ritorno per la stessa via.'],
    tips: ['There is a small car park near the start. More than half of the walk is shaded.', 'Vicino alla partenza c’è un piccolo parcheggio. Più di metà del percorso è all’ombra.'],
    start: ['Start on the Poggio alla Lastra road near Molino Pratovecchio, where the VBT5 signs begin.', 'Parti dalla strada di Poggio alla Lastra vicino a Molino Pratovecchio, dove iniziano i segnavia VBT5.'],
    seq: ['Follow the VBT5 signs up to Monte delle Petrose.', 'Segui i segnavia VBT5 in salita fino a Monte delle Petrose.'],
    terrain: ['Footpath and mountain path.', 'Sentiero e sentiero di montagna.'], water: W0, hz: 'T2',
  },
  6644459: {
    desc: ['A climb through woods and clearings, past the Lago Calamone and over the Pastorale hill, to the Rifugio Venusta, and back the same way.', 'Una salita tra boschi e radure, passando per il Lago Calamone e il colle del Pastorale, fino al Rifugio Venusta, e ritorno per la stessa via.'],
    tips: ['You go over the high point on the way, then down to the refuge, so there is a climb in both directions. About half of the walk is in the shade.', 'Lungo il percorso si passa dal punto più alto, poi si scende al rifugio, quindi c’è salita sia all’andata sia al ritorno. Circa metà del percorso è all’ombra.'],
    start: ['Start on Via Lago Calamone, about 700 m from Borello, where path 667 meets the road.', 'Parti da Via Lago Calamone, a circa 700 m da Borello, dove il sentiero 667 incontra la strada.'],
    seq: signs(667, ' to the Rifugio Venusta.', ' fino al Rifugio Venusta.'),
    terrain: ['Mostly footpath, with some forest track.', 'Per lo più sentiero, con qualche tratto di strada forestale.'], water: S1, hz: 'cows',
  },
  11979330: {
    desc: ['A walk on country tracks through woods and fields from near Taviano to Monte Alto, and back the same way.', 'Una camminata su strade sterrate tra boschi e campi da vicino a Taviano fino a Monte Alto, e ritorno per la stessa via.'],
    tips: ['About half of the walk is in the shade. The way goes up and down, so you climb on the way back too.', 'Circa metà del percorso è all’ombra. Si sale e si scende, quindi c’è salita anche al ritorno.'],
    start: ['Start on Via Enza, about 400 m from Taviano, and look for the red and white signs marked SD.', 'Parti da Via Enza, a circa 400 m da Taviano, e cerca i segnavia bianco-rossi con la sigla SD.'],
    seq: ['Follow the SD signs of the Sentiero dei Ducati to Monte Alto.', 'Segui i segnavia SD del Sentiero dei Ducati fino a Monte Alto.'],
    terrain: ['Tracks, with some paved lanes.', 'Strade sterrate, con qualche stradina asfaltata.'], water: W0, hz: 'quarter',
  },
  2897193: {
    desc: ['A long climb from the woods above Febbio to open mountain pastures and Passo di Lama Lite, and back the same way.', 'Una lunga salita dai boschi sopra Febbio ai pascoli aperti e al Passo di Lama Lite, e ritorno per la stessa via.'],
    tips: ['Go in summer or early autumn: the path climbs above 1,800 m, where snow stays late. A little under half of the walk is shaded. There is a car park at Rescadore.', 'Vai d’estate o all’inizio dell’autunno: il sentiero sale oltre i 1.800 m, dove la neve resta a lungo. Poco meno di metà del percorso è all’ombra. A Rescadore c’è un parcheggio.'],
    start: ['Start at Rescadore, above Febbio, where path 615 begins.', 'Parti da Rescadore, sopra Febbio, dove inizia il sentiero 615.'],
    seq: signs(615, ', past Il Passone, to Passo di Lama Lite.', ', passando per Il Passone, fino al Passo di Lama Lite.'),
    terrain: ['Mostly footpath, about half of it mountain path.', 'Per lo più sentiero, per circa metà di montagna.'],
    water: ['There is a drinking fountain and a spring on the way. They may be dry, so bring some water too.', 'Lungo il percorso ci sono una fontana e una sorgente. Possono essere asciutte, quindi porta anche un po’ d’acqua.'], hz: 'T2 cows tenth',
  },
  7623534: {
    desc: ['A shady climb through the woods from Monteacuto delle Alpi to the ruined hamlet of La Caffa, and back the same way.', 'Una salita ombrosa nel bosco da Monteacuto delle Alpi alle rovine del borgo della Caffa, e ritorno per la stessa via.'],
    tips: ['Almost all of the walk is shaded. There is a car park in Monteacuto delle Alpi.', 'Quasi tutto il percorso è all’ombra. A Monteacuto delle Alpi c’è un parcheggio.'],
    start: ['Start on Via Tegge in Monteacuto delle Alpi, on path 111.', 'Parti da Via Tegge a Monteacuto delle Alpi, sul sentiero 111.'],
    seq: signs(111, ' up to La Caffa.', ' in salita fino alla Caffa.'),
    terrain: ['Mostly footpath, much of it mountain path.', 'Per lo più sentiero, in gran parte di montagna.'], water: W0, hz: 'T2 tenth',
  },
  7572163: {
    desc: ['A walk through olive groves and woods from Scandolaro to the abbey of Sassovivo, above Foligno, and back the same way.', 'Una camminata tra uliveti e boschi da Scandolaro all’Abbazia di Sassovivo, sopra Foligno, e ritorno per la stessa via.'],
    tips: ['There is a car park in Scandolaro. More than half of the walk is shaded. The way goes up and down, so you climb on the way back too.', 'A Scandolaro c’è un parcheggio. Più di metà del percorso è all’ombra. Si sale e si scende, quindi c’è salita anche al ritorno.'],
    start: ['Start in Scandolaro and look for the signs of the Sentiero degli Ulivi.', 'Parti da Scandolaro e cerca i segnavia del Sentiero degli Ulivi.'],
    seq: ['Follow the signs of the Sentiero degli Ulivi to the abbey.', 'Segui i segnavia del Sentiero degli Ulivi fino all’abbazia.'],
    terrain: ['Tracks, paved lanes and footpath.', 'Strade sterrate, stradine asfaltate e sentiero.'], water: W1, hz: 'third',
  },
  6610905: {
    desc: ['A long climb from Rotari, near Fiumalbo, through woods and open slopes to the Passo di Annibale, and back the same way.', 'Una lunga salita da Rotari, vicino a Fiumalbo, tra boschi e pendii aperti fino al Passo di Annibale, e ritorno per la stessa via.'],
    tips: ['Go in summer or early autumn: the pass is at almost 1,800 m, where snow stays late. It is uphill all the way out. More than half of the walk is shaded.', 'Vai d’estate o all’inizio dell’autunno: il passo è a quasi 1.800 m, dove la neve resta a lungo. All’andata è tutta salita. Più di metà del percorso è all’ombra.'],
    start: ['Start on Via Ronchi in Rotari, near the church, where path 515 begins.', 'Parti da Via Ronchi a Rotari, vicino alla chiesa, dove inizia il sentiero 515.'],
    seq: signs(515, ', past Passo dei Rombiceti, up to the Passo di Annibale.', ', passando per il Passo dei Rombiceti, in salita fino al Passo di Annibale.'),
    terrain: ['Mostly footpath, with some paved lanes.', 'Per lo più sentiero, con qualche stradina asfaltata.'], water: W2, hz: 'T2 cows tenth',
  },
  16610740: {
    desc: ['A walk on country tracks through woods and fields from Cervarezza to the Sparavalle pass, and back the same way.', 'Una camminata su strade sterrate tra boschi e campi da Cervarezza al Valico di Sparavalle, e ritorno per la stessa via.'],
    tips: ['There is a car park in Cervarezza. More than half of the walk is shaded. You go down first, then up to the pass, so there is a climb in both directions.', 'A Cervarezza c’è un parcheggio. Più di metà del percorso è all’ombra. Prima si scende, poi si sale al valico, quindi c’è salita sia all’andata sia al ritorno.'],
    start: ['Start in Piazza Primo Maggio in Cervarezza and look for the red and white signs marked SP8.', 'Parti da Piazza Primo Maggio a Cervarezza e cerca i segnavia bianco-rossi con la sigla SP8.'],
    seq: ['Follow the SP8 signs to the Sparavalle pass.', 'Segui i segnavia SP8 fino al Valico di Sparavalle.'],
    terrain: ['Mostly tracks, with some paved lanes.', 'Per lo più strade sterrate, con qualche stradina asfaltata.'],
    water: ['There are drinking fountains on the way. They may be dry, so bring some water too.', 'Lungo il percorso ci sono fontane. Possono essere asciutte, quindi porta anche un po’ d’acqua.'], hz: 'quarter',
  },
  5469952: {
    desc: ['A shady walk down through the woods of Montovolo to the small church of Santa Maria Ausiliatrice, and back up the same way.', 'Una camminata ombrosa in discesa nei boschi di Montovolo fino al piccolo Oratorio di Santa Maria Ausiliatrice, e ritorno in salita per la stessa via.'],
    tips: ['Most of the climb is on the way back, so save some energy. There is a car park near the start.', 'Gran parte della salita è al ritorno, quindi risparmia le forze. Vicino alla partenza c’è un parcheggio.'],
    start: ['Start on the road to Montovolo, about 450 m from Montovolo, where path 039 meets it.', 'Parti dalla strada per Montovolo, a circa 450 m da Montovolo, dove la incontra il sentiero 039.'],
    seq: signs('039', ' down to the church.', ' in discesa fino all’oratorio.'),
    terrain: ['Mountain path and paved lanes, with some track.', 'Sentiero di montagna e stradine asfaltate, con qualche tratto di strada sterrata.'], water: W1, hz: 'T2 quarter',
  },
  7766959: {
    desc: ['A short walk through woods and past the houses of Lustrola to the small church of San Rocco, and back the same way.', 'Una breve camminata tra i boschi e le case di Lustrola fino al piccolo Oratorio di San Rocco, e ritorno per la stessa via.'],
    tips: ['There is a car park near the start. More than half of the walk is shaded.', 'Vicino alla partenza c’è un parcheggio. Più di metà del percorso è all’ombra.'],
    start: ['Start at Vedghella, near the cemetery, where path 103A meets the road.', 'Parti da Vedghella, vicino al cimitero, dove il sentiero 103A incontra la strada.'],
    seq: signs('103A', ' to the church of San Rocco.', ' fino all’Oratorio di San Rocco.'),
    terrain: ['Footpath, with some tracks and paved lanes.', 'Sentiero, con tratti di strada sterrata e stradine asfaltate.'], water: W0, hz: 'T2 quarter',
  },
  2239303: {
    desc: ['A long mountain walk through shady woods, past the Rifugio Bargetana, to Passo di Lama Lite, and back the same way.', 'Una lunga camminata di montagna in boschi ombrosi, passando per il Rifugio Bargetana, fino al Passo di Lama Lite, e ritorno per la stessa via.'],
    tips: ['Go in summer or early autumn: the pass is at almost 1,800 m, where snow stays late. Most of the walk is shaded. There is a car park near the start.', 'Vai d’estate o all’inizio dell’autunno: il passo è a quasi 1.800 m, dove la neve resta a lungo. Gran parte del percorso è all’ombra. Vicino alla partenza c’è un parcheggio.'],
    start: ['Start on the gravel road above Ligonchio, about 850 m from Presa Alta, where path 633 meets the road.', 'Parti dalla strada sterrata sopra Ligonchio, a circa 850 m da Presa Alta, dove il sentiero 633 incontra la strada.'],
    seq: signs(633, ', over Passo di Romecchio and past the Rifugio Bargetana, to Passo di Lama Lite.', ', attraverso il Passo di Romecchio e passando per il Rifugio Bargetana, fino al Passo di Lama Lite.'),
    terrain: ['Footpath and forest track.', 'Sentiero e strada forestale.'], water: W1, hz: 'cows',
  },
  1650468: {
    desc: ['A shady ridge walk through the woods, past the ruins of Ca’ di Santone, to Monte delle Lamacce, and back the same way.', 'Una camminata ombrosa di crinale nel bosco, passando per i ruderi di Ca’ di Santone, fino a Monte delle Lamacce, e ritorno per la stessa via.'],
    tips: ['Most of the walk is shaded. You reach the start on an unpaved road, so drive slowly.', 'Gran parte del percorso è all’ombra. Alla partenza si arriva per una strada sterrata, quindi guida piano.'],
    start: ['Start at Passo di San Giuseppe, where path 001 crosses the road.', 'Parti dal Passo di San Giuseppe, dove il sentiero 001 attraversa la strada.'],
    seq: signs('001', ', over Passo delle Vecchiette, to Monte delle Lamacce.', ', attraverso il Passo delle Vecchiette, fino a Monte delle Lamacce.'),
    terrain: ['Mostly footpath, with some forest track.', 'Per lo più sentiero, con qualche tratto di strada forestale.'],
    water: ['There are two springs on the way. They may be dry, so bring some water too.', 'Lungo il percorso ci sono due sorgenti. Possono essere asciutte, quindi porta anche un po’ d’acqua.'], hz: 'T2',
  },
};
// Puts the texts on a built walk. The mountain-path distance comes from the facts (out and back).
module.exports.apply = (w, f) => {
  const t = module.exports[w.rel], low = s => (s.charAt(0).toLowerCase() + s.slice(1)).replace(/\.$/, '');
  if (!t) throw new Error(`no plain texts for ${w.rel}`);
  const km = (f.t2m * 2 / 1000).toFixed(1), kmi = km.replace('.', ',');
  const hazards = t.hz.split(' ').filter(k => k !== 'T2' || f.t2m >= 100).map(k => hz(k.toLowerCase(), { km, kmi }));
  if (f.t2m >= 100 && !/T2/.test(t.hz)) throw new Error(`${w.rel}: mountain path without its warning`);
  const [en, it] = [0, 1].map(n => ({ gloss: low(t.desc[n]), desc: t.desc[n], tips: t.tips[n], terrainDesc: t.terrain[n], waterDesc: t.water[n], hazards: hazards.map(h => h[n]), start: t.start[n], sequence: `${t.seq[n]} ${SAME[n]}` }));
  const { start, sequence, ...rest } = en;
  return Object.assign(w, rest, { guidance: { ...w.guidance, start, sequence }, it: { ...w.it, ...it } });
};

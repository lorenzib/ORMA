// Page texts of batch 8 in the plain style the owner approved on 27 Dec 2026: what the walk is like first, no repeated figures,
// no survey words (except "T2" in the warnings: trail-level.js reads it as rough ground), warnings that say what to do. English and Italian side by side; every fact comes from facts8.json.
'use strict';
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
const HZ = {
  t2all: ['The whole walk is on mountain path (T2), steep or rough in places: you and your dog need to be sure-footed.', 'Tutta la camminata è su sentiero di montagna (T2), a tratti ripido o sconnesso: serve passo sicuro, per te e per il cane.'],
  t2: ['About {km} km is mountain path (T2), steep or rough in places: you and your dog need to be sure-footed.', 'Circa {kmi} km sono su sentiero di montagna (T2), a tratti ripido o sconnesso: serve passo sicuro, per te e per il cane.'],
  t3: ['One short stretch, about {m} m long, is steep and rough: take it slowly and keep your dog close.', 'Un breve tratto di circa {m} m è ripido e sconnesso: affrontalo con calma e tieni vicino il cane.'],
  tenth: ['Just over a tenth of the walk is on quiet paved lanes: keep your dog close, as cars may pass.', 'Poco più di un decimo della camminata è su stradine asfaltate tranquille: tieni vicino il cane, possono passare auto.'],
  fifth: ['About a fifth of the walk is on quiet paved lanes: keep your dog close, as cars may pass.', 'Circa un quinto della camminata è su stradine asfaltate tranquille: tieni vicino il cane, possono passare auto.'],
  quarter: ['About a quarter of the walk is on quiet paved lanes: keep your dog close, as cars may pass.', 'Circa un quarto della camminata è su stradine asfaltate tranquille: tieni vicino il cane, possono passare auto.'],
  cows: ['In summer, cows or sheep may be grazing here. Keep your dog on a lead near them and their guard dogs.', 'D’estate qui possono pascolare mucche o pecore. Tieni il cane al guinzaglio vicino a loro e ai cani da guardia.'],
  road: ['You cross or follow a road for about {m} m in all: put the lead on there.', 'Attraversi o segui una strada per circa {m} m in tutto: lì metti il guinzaglio.'],
  stones: ['Some stretches are steep or stony: take care on the way down.', 'Alcuni tratti sono ripidi o sassosi: fai attenzione in discesa.'],
};
const hz = (k, v = {}) => HZ[k].map(s => fill(s, v));
const W0 = ['We know of no fountain on the way: bring water for you and your dog.', 'Non conosciamo fontane lungo il percorso: porta acqua per te e per il cane.'];
const W1 = ['There is a drinking fountain on the way. It may be dry, so bring some water too.', 'Lungo il percorso c’è una fontana. Può essere asciutta, quindi porta anche un po’ d’acqua.'];
const W2 = ['There are two drinking fountains on the way. They may be dry, so bring some water too.', 'Lungo il percorso ci sono due fontane. Possono essere asciutte, quindi porta anche un po’ d’acqua.'];
const SAME = ['Come back the same way.', 'Torna per la stessa via.'];

// desc, tips, start, sequence, terrain, water, hazards: [English, Italian]
module.exports = {
  7459952: {
    desc: ['A walk through the woods to the waterfall of the Orrido dei Cupi di Fiamma, and back the same way.', 'Una camminata nel bosco fino alla cascata dell’Orrido dei Cupi di Fiamma, e ritorno per la stessa via.'],
    tips: ['Most of the walk is shaded. The path goes up and down, so you climb on the way back too.', 'Gran parte del percorso è all’ombra. Il sentiero sale e scende, quindi c’è salita anche al ritorno.'],
    start: ['Start on the gravel road about 500 m from Cerreto, where path 24B begins.', 'Parti dalla strada sterrata a circa 500 m da Cerreto, dove inizia il sentiero 24B.'],
    seq: ['Follow the red and white signs for path 24B to the waterfall.', 'Segui i segnavia bianco-rossi del sentiero 24B fino alla cascata.'],
    terrain: ['Mountain path all the way.', 'Sentiero di montagna per tutto il percorso.'], water: W0, hz: [hz('t2all')],
  },
  7752694: {
    desc: ['A walk through woods and clearings, past the tops of Roncosole and Monte Battagliola, to Ca’ Budrio, and back the same way.', 'Una camminata tra boschi e radure, passando per le cime di Roncosole e Monte Battagliola, fino a Ca’ Budrio, e ritorno per la stessa via.'],
    tips: ['There is little shade, so start early on hot days. The path goes up and down, so you climb on the way back too.', 'C’è poca ombra, quindi nelle giornate calde parti presto. Il sentiero sale e scende, quindi c’è salita anche al ritorno.'],
    start: ['Start on Via del Corso, about 500 m from Casetta del Corso, where path 709 leaves the road.', 'Parti da Via del Corso, a circa 500 m da Casetta del Corso, dove il sentiero 709 lascia la strada.'],
    seq: ['Follow the red and white signs for path 709. You pass Roncosole and Monte Battagliola, then reach Ca’ Budrio.', 'Segui i segnavia bianco-rossi del sentiero 709. Passi per Roncosole e Monte Battagliola, poi arrivi a Ca’ Budrio.'],
    terrain: ['Mostly tracks, with some footpath.', 'Per lo più strade sterrate, con qualche tratto di sentiero.'], water: W0, hz: [hz('stones')],
  },
  11162025: {
    desc: ['A climb through woods and clearings from the village of Bolognola to Colle Ripe, in the Monti Sibillini, and back the same way.', 'Una salita tra boschi e radure dal paese di Bolognola a Colle Ripe, nei Monti Sibillini, e ritorno per la stessa via.'],
    tips: ['There is a car park in Bolognola. About half of the walk is in the shade.', 'A Bolognola c’è un parcheggio. Circa metà del percorso è all’ombra.'],
    start: ['Start in Bolognola, where path 314 begins.', 'Parti da Bolognola, dove inizia il sentiero 314.'],
    seq: ['Follow the red and white signs for path 314 up to Colle Ripe.', 'Segui i segnavia bianco-rossi del sentiero 314 in salita fino a Colle Ripe.'],
    terrain: ['Mostly footpath.', 'Per lo più sentiero.'],
    water: ['There is a spring on the way, the Fonte dell’Aquila. It may be dry, so bring some water too.', 'Lungo il percorso c’è una sorgente, la Fonte dell’Aquila. Può essere asciutta, quindi porta anche un po’ d’acqua.'], hz: [hz('cows')],
  },
  3853653: {
    desc: ['A gentle walk through shady woods to just before the Dardagna waterfalls, and back the same way.', 'Una camminata dolce in un bosco ombroso fin quasi alle Cascate del Dardagna, e ritorno per la stessa via.'],
    tips: ['Path 331 ends where it meets path 333; the falls are about 250 m further on. There is a car park at Madonna dell’Acero.', 'Il sentiero 331 finisce dove incontra il 333; le cascate sono circa 250 m più avanti. Alla Madonna dell’Acero c’è un parcheggio.'],
    start: ['Start at Madonna dell’Acero, where path 331 begins.', 'Parti dalla Madonna dell’Acero, dove inizia il sentiero 331.'],
    seq: ['Follow the red and white signs for path 331 until it meets path 333.', 'Segui i segnavia bianco-rossi del sentiero 331 finché incontra il 333.'],
    terrain: ['Mostly forest track.', 'Per lo più strada forestale.'], water: W2, hz: [hz('tenth')],
  },
  5336010: {
    desc: ['A climb across open mountain pastures, mostly on tracks, to the Lago Scaffaiolo, and back the same way.', 'Una salita tra pascoli aperti, per lo più su strade sterrate, fino al Lago Scaffaiolo, e ritorno per la stessa via.'],
    tips: ['Go in summer or early autumn: the lake is at about 1,780 m, where snow stays late. There is little shade. There is a car park at Cavone.', 'Vai d’estate o all’inizio dell’autunno: il lago è a circa 1.780 m, dove la neve resta a lungo. C’è poca ombra. A Cavone c’è un parcheggio.'],
    start: ['Start at Cavone, where path 329 begins.', 'Parti da Cavone, dove inizia il sentiero 329.'],
    seq: ['Follow the red and white signs for path 329, past the Rifugio Le Malghe, up to the lake.', 'Segui i segnavia bianco-rossi del sentiero 329, passando per il Rifugio Le Malghe, in salita fino al lago.'],
    terrain: ['Almost all on tracks.', 'Quasi tutto su strade sterrate.'], water: W2, hz: [hz('cows'), hz('road', { m: 50 })],
  },
  8004440: {
    desc: ['A shady walk below the cliffs of the Pietra di Bismantova to the archaeological site of Campo Pianelli, and back the same way.', 'Una camminata ombrosa sotto le pareti della Pietra di Bismantova fino al sito archeologico di Campo Pianelli, e ritorno per la stessa via.'],
    tips: ['You go up first, then down to Campo Pianelli, so there is a climb on the way back. There is a car park at the Eremo di Bismantova.', 'Prima si sale, poi si scende a Campo Pianelli, quindi al ritorno c’è una salita. All’Eremo di Bismantova c’è un parcheggio.'],
    start: ['Start at the Eremo di Bismantova, where path 697 begins.', 'Parti dall’Eremo di Bismantova, dove inizia il sentiero 697.'],
    seq: ['Follow the red and white signs for path 697 to Campo Pianelli.', 'Segui i segnavia bianco-rossi del sentiero 697 fino a Campo Pianelli.'],
    terrain: ['Forest track and mountain path.', 'Strada forestale e sentiero di montagna.'], water: W1, hz: [hz('t2', { km: '1.3', kmi: '1,3' })],
  },
  10191112: {
    desc: ['A walk on country tracks through woods and clearings from Vologno to Carnola, and back the same way.', 'Una camminata su strade sterrate tra boschi e radure da Vologno a Carnola, e ritorno per la stessa via.'],
    tips: ['A little under half of the walk is shaded. The way goes up and down, so you climb on the way back too.', 'Poco meno di metà del percorso è all’ombra. Si sale e si scende, quindi c’è salita anche al ritorno.'],
    start: ['Start in Vologno, where path 698 begins.', 'Parti da Vologno, dove inizia il sentiero 698.'],
    seq: ['Follow the red and white signs for path 698 to Carnola.', 'Segui i segnavia bianco-rossi del sentiero 698 fino a Carnola.'],
    terrain: ['Almost all on tracks.', 'Quasi tutto su strade sterrate.'], water: W0, hz: [hz('road', { m: 50 })],
  },
  15826259: {
    desc: ['A climb through the woods from Cerreto Laghi to Bivacco Rosario, a small mountain shelter, and back the same way.', 'Una salita nel bosco da Cerreto Laghi al Bivacco Rosario, un piccolo riparo di montagna, e ritorno per la stessa via.'],
    tips: ['Go in summer or early autumn: the shelter is at about 1,608 m, where snow stays late. Most of the walk is shaded. There is a car park at Cerreto Laghi.', 'Vai d’estate o all’inizio dell’autunno: il bivacco è a circa 1.608 m, dove la neve resta a lungo. Gran parte del percorso è all’ombra. A Cerreto Laghi c’è un parcheggio.'],
    start: ['Start at Cerreto Laghi, where the red and white signs begin.', 'Parti da Cerreto Laghi, dove iniziano i segnavia bianco-rossi.'],
    seq: ['Follow the red and white signs to Bivacco Rosario.', 'Segui i segnavia bianco-rossi fino al Bivacco Rosario.'],
    terrain: ['Footpath, about half of it mountain path.', 'Sentiero, per circa metà di montagna.'],
    water: ['There is a drinking fountain and a spring on the way. They may be dry, so bring some water too.', 'Lungo il percorso ci sono una fontana e una sorgente. Possono essere asciutte, quindi porta anche un po’ d’acqua.'], hz: [hz('t2', { km: '2.9', kmi: '2,9' }), hz('cows')],
  },
  21142710: {
    desc: ['A long climb through the woods from Ponte di Strettara to La Testa, and back the same way.', 'Una lunga salita nel bosco da Ponte di Strettara a La Testa, e ritorno per la stessa via.'],
    tips: ['It is uphill all the way out. More than half of the walk is shaded. There is a car park at Ponte di Strettara.', 'All’andata è tutta salita. Più di metà del percorso è all’ombra. A Ponte di Strettara c’è un parcheggio.'],
    start: ['Start at Ponte di Strettara, where path 465 begins.', 'Parti da Ponte di Strettara, dove inizia il sentiero 465.'],
    seq: ['Follow the red and white signs for path 465, past La Torraccia, up to La Testa.', 'Segui i segnavia bianco-rossi del sentiero 465, passando per La Torraccia, in salita fino a La Testa.'],
    terrain: ['Footpath, with some tracks and paved lanes.', 'Sentiero, con tratti di strada sterrata e stradine asfaltate.'], water: W0, hz: [hz('quarter'), hz('road', { m: 50 })],
  },
  10443487: {
    desc: ['A walk through the woods to the Labante caves and their waterfall, and back the same way.', 'Una camminata nel bosco fino alle Grotte di Labante e alla loro cascata, e ritorno per la stessa via.'],
    tips: ['Most of the walk is shaded. You go over higher ground on the way, so there is a climb in both directions.', 'Gran parte del percorso è all’ombra. Lungo il percorso si passa più in alto, quindi c’è salita sia all’andata sia al ritorno.'],
    start: ['Start near Finocchia di Sotto, where path 152 meets the road.', 'Parti vicino a Finocchia di Sotto, dove il sentiero 152 incontra la strada.'],
    seq: ['Follow the red and white signs for path 152 to the caves.', 'Segui i segnavia bianco-rossi del sentiero 152 fino alle grotte.'],
    terrain: ['Tracks and footpath, with some paved lanes.', 'Strade sterrate e sentiero, con qualche stradina asfaltata.'], water: W1, hz: [hz('quarter')],
  },
  1288903: {
    desc: ['A long walk through the woods to Sasso Letroso, in the gypsum hills of the Vena del Gesso, and back the same way.', 'Una lunga camminata nel bosco fino a Sasso Letroso, tra le colline di gesso della Vena del Gesso, e ritorno per la stessa via.'],
    tips: ['Most of the walk is shaded. The path goes up and down, so you climb on the way back too. There is a car park in Borgo Tossignano.', 'Gran parte del percorso è all’ombra. Il sentiero sale e scende, quindi c’è salita anche al ritorno. A Borgo Tossignano c’è un parcheggio.'],
    start: ['Start in Borgo Tossignano, at the car park where path 705 begins.', 'Parti da Borgo Tossignano, dal parcheggio dove inizia il sentiero 705.'],
    seq: ['Follow the red and white signs for path 705 to Sasso Letroso.', 'Segui i segnavia bianco-rossi del sentiero 705 fino a Sasso Letroso.'],
    terrain: ['Footpath and tracks, with some paved lanes.', 'Sentiero e strade sterrate, con qualche stradina asfaltata.'], water: W0, hz: [hz('t3', { m: 25 }), hz('fifth')],
  },
  18011106: {
    desc: ['A short walk through the woods between the villages of Cecciola and Miscoso, and back the same way.', 'Una breve camminata nel bosco tra i paesi di Cecciola e Miscoso, e ritorno per la stessa via.'],
    tips: ['More than half of the walk is shaded. The path goes up and down, so you climb on the way back too.', 'Più di metà del percorso è all’ombra. Il sentiero sale e scende, quindi c’è salita anche al ritorno.'],
    start: ['Start in Cecciola and look for the red and white signs marked SP4.', 'Parti da Cecciola e cerca i segnavia bianco-rossi con la sigla SP4.'],
    seq: ['Follow the SP4 signs to Miscoso.', 'Segui i segnavia SP4 fino a Miscoso.'],
    terrain: ['Mostly footpath, with some tracks and paved lanes.', 'Per lo più sentiero, con tratti di strada sterrata e stradine asfaltate.'], water: W1, hz: [hz('fifth'), hz('road', { m: 50 })],
  },
};
// Puts the texts on a built walk.
module.exports.apply = w => {
  const t = module.exports[w.rel], low = s => (s.charAt(0).toLowerCase() + s.slice(1)).replace(/\.$/, '');
  if (!t) throw new Error(`no plain texts for ${w.rel}`);
  const [en, it] = [0, 1].map(n => ({ gloss: low(t.desc[n]), desc: t.desc[n], tips: t.tips[n], terrainDesc: t.terrain[n], waterDesc: t.water[n], hazards: t.hz.map(h => h[n]), start: t.start[n], sequence: `${t.seq[n]} ${SAME[n]}` }));
  const { start, sequence, ...rest } = en;
  return Object.assign(w, rest, { guidance: { ...w.guidance, start, sequence }, it: { ...w.it, ...it } });
};

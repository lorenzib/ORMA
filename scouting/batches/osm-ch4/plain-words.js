// Plain wording for Swiss batch 2 (owner, 27 Dec 2026): what the walk is like, short sentences, no figures the page already shows,
// no "measured by ORMA" or "OSM". "(T2)" stays in the hazards: trail-level.js reads it for the walk's level and the score. Only the wording changes: every fact comes from the same measured record.
'use strict';
const { fmtKm, fmtM, list, artIt, daIt } = require('./lib');
// key: [summary EN, summary IT]
const SUMMARY = {
  s000: ['A high mountain walk to the Bortelhütten, mostly across open slopes, with some ups and downs on the way', 'Una passeggiata in quota fino alle Bortelhütten, quasi tutta su pendii aperti, con qualche saliscendi lungo il percorso'],
  s001: ['A climb from Pont de Nant to the mountain pastures of La Vare, below the Pierre qu’Abotse', 'Una salita da Pont de Nant ai pascoli di montagna di La Vare, sotto la Pierre qu’Abotse'],
  s002: ['A long climb from Derborence and its lake over the Pas de Cheville to the Refuge Giacomini, mostly across open slopes and pastures', 'Una lunga salita da Derborence e dal suo lago oltre il Pas de Cheville fino al Refuge Giacomini, quasi tutta su pendii aperti e pascoli'],
  s003: ['A climb from Derborence and its lake to Dorbon, mostly across open slopes and pastures', 'Una salita da Derborence e dal suo lago fino a Dorbon, quasi tutta su pendii aperti e pascoli'],
  s007: ['A climb on farm tracks and paths across open pastures to the Cabane des Clés, on the slopes of the Moléson', 'Una salita su strade sterrate e sentieri tra pascoli aperti fino alla Cabane des Clés, sulle pendici del Moléson'],
  s011: ['A climb across open slopes, with no trees, to the hospice and the lake at the Great St Bernard Pass', 'Una salita su pendii aperti, senza alberi, fino all’ospizio e al lago del Colle del Gran San Bernardo'],
  s014: ['A walk from the Schwarzsee into the Breccaschlund valley, through woods and clearings, below the Spitzflue and the Fochsenflue', 'Una passeggiata dal Schwarzsee nella valle del Breccaschlund, tra boschi e radure, sotto la Spitzflue e la Fochsenflue'],
  s015: ['A climb from Solalex, with its view of Les Diablerets, to a small mountain lake', 'Una salita da Solalex, con la vista su Les Diablerets, fino a un laghetto di montagna'],
  s016: ['A climb from Jaun across open slopes and pastures to the alp of Obere Euschels', 'Una salita da Jaun su pendii aperti e pascoli fino all’alpe di Obere Euschels'],
  s017: ['A walk through woods and clearings, past the pond at the Col du Lein, to the small lake of Le Goilly', 'Una passeggiata tra boschi e radure, oltre lo stagno del Col du Lein, fino al laghetto Le Goilly'],
  s018: ['A climb from Nax through woods and clearings to the small lake of Vernamiège', 'Una salita da Nax tra boschi e radure fino al laghetto di Vernamiège'],
  s020: ['A high, open walk from Thyon to the huts of the Essertze alp, with ups and downs both ways', 'Una passeggiata aperta e in quota da Thyon alle baite dell’alpe di Essertze, con saliscendi all’andata e al ritorno'],
  s021: ['A long climb from Villars by the Col de Soud and Bretaye to Lac Noir, a mountain lake, with a view of the Aiguille Verte and Mont Blanc on the way', 'Una lunga salita da Villars per il Col de Soud e Bretaye fino al Lac Noir, con la vista sull’Aiguille Verte e sul Monte Bianco lungo il percorso'],
  s024: ['A walk to the mountain lake of Derborence, through woods and clearings, with some ups and downs', 'Una passeggiata fino al lago di montagna di Derborence, tra boschi e radure, con qualche saliscendi'],
  s026: ['A mountain path from Arolla, more than half of it in the woods, to the small Lac Bleu', 'Un sentiero di montagna da Arolla, per più di metà nel bosco, fino al piccolo Lac Bleu'],
  s032: ['A long climb above Caux, through woods and clearings, to Sautodoz, with a view of the Rochers de Naye', 'Una lunga salita sopra Caux, tra boschi e radure, fino a Sautodoz, con la vista sui Rochers de Naye'],
  s033: ['A long mountain walk up the open Binn valley, past the Halsesee lake, to the Binntalhütte', 'Una lunga passeggiata di montagna lungo l’aperta valle di Binn, oltre il lago Halsesee, fino alla Binntalhütte'],
  s034: ['A walk down from Champex d’en-Haut through woods and clearings to Plan de l’Au', 'Una passeggiata in discesa da Champex d’en-Haut tra boschi e radure fino a Plan de l’Au'],
  s039: ['A short climb from Trient, half in the woods, to the Col de la Forclaz, with a view of the Croix de Fer and the Pointe du Van', 'Una breve salita da Trient, per metà nel bosco, fino al Col de la Forclaz, con la vista sulla Croix de Fer e sulla Pointe du Van'],
  s040: ['A high mountain walk across the open heath of the Simplon Pass, then up to the Bistinepass', 'Una passeggiata in quota sulla brughiera aperta del Passo del Sempione, poi in salita fino al Bistinepass'],
  s043: ['A short, high climb across open slopes from the Great St Bernard Pass to the Pas des Chevaux', 'Una salita breve e in quota su pendii aperti dal Colle del Gran San Bernardo al Pas des Chevaux'],
  s045: ['A walk from the Lac des Chavonnes across open pastures to L’Encrène', 'Una passeggiata dal Lac des Chavonnes tra pascoli aperti fino a L’Encrène'],
  s046: ['A mostly shaded mountain path from the Col de la Forclaz, by La Giète, to the Col de Portalo, with a view down to Martigny', 'Un sentiero di montagna quasi tutto all’ombra dal Col de la Forclaz, per La Giète, fino al Col de Portalo, con la vista su Martigny'],
  s047: ['A steep climb from Trient through the woods to the huts of Les Tseppes, then on to the Pas des Moutons', 'Una salita ripida da Trient nel bosco fino alle baite di Les Tseppes, poi avanti fino al Pas des Moutons'],
  s049: ['A climb from the Barme plateau, more than half of it in the woods, to the Croix d’Incrène', 'Una salita dall’altopiano di Barme, per più di metà nel bosco, fino alla Croix d’Incrène'],
  s053: ['A mountain walk from Mauvoisin to Vasevay: down first, then a longer climb', 'Una passeggiata di montagna da Mauvoisin a Vasevay: prima in discesa, poi una salita più lunga'],
};
const part = p => p <= 11 ? ['About a tenth', 'Circa un decimo'] : p < 20 ? [`About ${p}%`, `Circa il ${p}%`] : p < 30 ? ['About a quarter', 'Circa un quarto'] : ['More than a third', 'Più di un terzo'];
const shade = s => s < 5 ? ['There is no shade', 'Non c’è ombra'] : s < 35 ? ['There is little shade', 'C’è poca ombra'] : s < 43 ? ['Some of the walk is shaded', 'Una parte del percorso è all’ombra'] : s < 55 ? ['About half of the walk is in the shade', 'Circa metà del percorso è all’ombra'] : s < 65 ? ['More than half of the walk is in the shade', 'Più di metà del percorso è all’ombra'] : ['Most of the walk is in the shade', 'Gran parte del percorso è all’ombra'];
const the = n => (/^(Cabane|Refuge|Great St Bernard|Bortelh|Binntalh|Bistinep|Simplon Pass|Col d|Col de|Pas de|Croix d|Combe des|Halsesee|Lac des |Lac de |Emosson dam|Ägenetal|Alpage de|Greechersee|Hannigalp|Mayen de|Plan de la|Col du |Balcon du |Jaun waterfall|Bisse de |Grimsel Pass|Rundsee|Jostsee|Vallon de |Pierre du Mo)/.test(n) ? `the ${n}` : n);
const trim = s => s.replace(/\.0$|,0$/, '');
const { existsSync } = require('fs'), S3 = require('path').join(__dirname, 'summary-4.json');
if (existsSync(S3)) Object.assign(SUMMARY, require(S3));
function plainWords(f, w, stay) {
  const s = SUMMARY[f.key]; if (!s) throw new Error(`${f.id}: no plain summary`);
  const low = x => x[0].toLowerCase() + x.slice(1), it = w.it, S = f.start.name, D = f.dest.name, Di = f.dest.it || D, Si = f.start.it || S;
  w.gloss = low(s[0]); it.gloss = low(s[1]);
  w.desc = `${s[0]}. Come back the same way.`; it.desc = `${s[1]}. Ritorno per la stessa via.`;
  const sh = shade(f.shade), high = f.emax >= 1600, open = f.shade < 35, tips = [], tipsIt = [];
  if (high) { tips.push(`Go in summer or early autumn: the highest point is at about ${fmtM(f.emax)} m, where snow stays late.`); tipsIt.push(`Vai d’estate o all’inizio dell’autunno: il punto più alto è a circa ${fmtM(f.emax, true)} m, dove la neve resta a lungo.`); }
  if (f.e0 - f.e1 > 100) { tips.push('The way out is mostly downhill, so most of the climb comes on the way back.'); tipsIt.push('L’andata è quasi tutta in discesa, quindi la salita arriva soprattutto al ritorno.'); }
  tips.push(open ? `${sh[0]}, so start early on hot days.` : `${sh[0]}.`); tipsIt.push(open ? `${sh[1]}, quindi parti presto nelle giornate calde.` : `${sh[1]}.`);
  w.tips = tips.join(' '); it.tips = tipsIt.join(' ');
  w.shadeDesc = `${sh[0]}.`; it.shadeDesc = `${sh[1]}.`;
  const mt = f.t2m >= 100, n = [`${mt ? 'Mountain path' : f.trackPct >= 50 ? 'Forest track and path' : 'Path'}, between about ${fmtM(f.emin)} m and ${fmtM(f.emax)} m.`, `${mt ? 'Sentiero di montagna' : f.trackPct >= 50 ? 'Strada forestale e sentiero' : 'Sentiero'}, tra circa ${fmtM(f.emin, true)} e ${fmtM(f.emax, true)} m.`];
  if (mt && f.trackPct >= 50) { n[0] = n[0].replace('Mountain path', 'Forest track and mountain path'); n[1] = n[1].replace('Sentiero di montagna', 'Strada forestale e sentiero di montagna'); }
  w.terrainDesc = n[0]; it.terrainDesc = n[1];
  const wn = (f.water || []).length;
  w.waterDesc = wn ? `There ${wn === 1 ? 'is a fountain or spring' : `are ${wn} fountains or springs`} on the way, but ${wn === 1 ? 'it' : 'they'} may be dry: carry water too.` : `There is no fountain or spring marked on the way${f.lakeEnd ? ', only the lake at the turning point' : ''}: carry water for you and your dog.`;
  it.waterDesc = wn ? `Lungo il percorso ${wn === 1 ? 'c’è una fontana o sorgente, ma può essere asciutta' : `ci sono ${wn} fontane o sorgenti, ma possono essere asciutte`}: porta anche dell’acqua.` : `Lungo il percorso non è segnata nessuna fontana o sorgente${f.lakeEnd ? ', c’è solo il lago nel punto in cui si torna indietro' : ''}: porta acqua per te e per il cane.`;
  const col = mt ? ['yellow and white-red-white', 'gialli e bianco-rosso-bianchi'] : ['yellow', 'gialli'], mk = f.marks || col;
  const lab = f.pathName ? [`the ${f.pathName}`, `del sentiero ${f.pathName}`] : [`route ${f.ref}`, `del percorso ${f.ref}`];
  const to = x => { const a = artIt(x); return a + x; }, from = x => (x === 'Diga di Emosson' ? 'dalla diga di Emosson' : x === 'Ägenetal' ? 'dall’Ägenetal' : (daIt(x) || 'da ') + x);
  w.guidance.start = `Start at ${the(S)}${f.start.parking ? ', where there is a car park,' : ''} and follow the ${mk[0]} ${f.plainSigns ? 'hiking signs' : `signs for ${lab[0]}`}.`;
  it.start = `Parti ${from(Si)}${f.start.parking ? ', dove c’è un parcheggio,' : ''} e segui i segnavia ${mk[1]}${f.plainSigns ? '' : ` ${lab[1]}`}.`;
  const v = (f.via || []).map(x => the(x.name)), vi = (f.via || []).map(x => x.it || x.name);
  w.guidance.sequence = v.length ? `You pass ${list(v)}, then reach ${the(D)}. Come back the same way.` : `The signs lead to ${the(D)}, about ${trim(fmtKm(f.km1))} km away. Come back the same way.`;
  it.sequence = v.length ? `Passi per ${list(vi.map(x => (({ 'Vallon de Réchy': 'il ', 'Bisse de Varen': 'il ', Jostsee: 'lo ' })[x] || '') + x), true)}, poi arrivi ${to(Di)}. Torna per la stessa via.` : `I segnavia portano ${to(Di)}, a circa ${trim(fmtKm(f.km1, true))} km. Torna per la stessa via.`;
  w.guidance.switches = [S, ...(f.via || []).map(x => x.name), D].join('; ') + '; back the same way.'; it.switches = [Si, ...vi, Di].join('; ') + '; ritorno per la stessa via.';
  const h = stay.map(l => l.en), hi = stay.map(l => l.it);
  if (f.t3m > 0) { h.push(`One short stretch, about ${f.t3m} m long, is steep and rough (T3): take it slowly and keep your dog close.`); hi.push(`Un breve tratto, lungo circa ${f.t3m} m, è ripido e sconnesso (T3): affrontalo con calma e tieni il cane vicino.`); }
  if (mt) { const k = f.t2m / 500; h.push(`About ${trim(fmtKm(k))} km is mountain path (T2), steep or rough in places: you and your dog need to be sure-footed.`); hi.push(`Circa ${trim(fmtKm(k, true))} km sono sentiero di montagna (T2), ripido o sconnesso in alcuni punti: serve passo sicuro, per te e per il cane.`); }
  if (f.lanePct >= 10) { const p = part(f.lanePct); h.push(`${p[0]} of the walk is on quiet paved lanes: keep your dog close, as cars may pass.`); hi.push(`${p[1]} del percorso è su stradine asfaltate tranquille: tieni il cane vicino, possono passare auto.`); }
  if (f.emax >= 1300 || f.grazing) { h.push('In summer, cows or sheep may be grazing here. Keep your dog on a lead near them and their guard dogs.'); hi.push('D’estate qui possono pascolare mucche o pecore. Tieni il cane al guinzaglio vicino a loro e ai cani da guardia.'); }
  if (f.mainm > 0) { h.push(`You cross or follow a road for about ${f.mainm * 2} m in all: put the lead on there.`); hi.push(`Attraversi o segui una strada per circa ${f.mainm * 2} m in tutto: lì metti il guinzaglio.`); }
  if (f.gallery) { h.push(`For about ${f.gallery} m each way the path runs through an avalanche gallery: it can be dark and noisy for your dog.`); hi.push(`Per circa ${f.gallery} m, sia all’andata sia al ritorno, il sentiero passa in una galleria paravalanghe: può essere buia e rumorosa per il cane.`); }
  if (f.caution) { h.push(f.caution[0]); hi.push(f.caution[1]); }
  if (!h.length) throw new Error(`${f.id}: no caution`);
  w.hazards = h; it.hazards = hi;
}
module.exports = { plainWords };

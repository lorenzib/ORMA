// Plain wording for the French GR walks (owner, 27 Dec 2026): what the walk is like, short sentences, no figures the page already shows,
// no "measured by ORMA" or "OSM". "(T2)" stays in the hazards: trail-level.js reads it for the walk's level and the score. Only the wording changes: every fact comes from the same measured record.
'use strict';
const { fmtKm, fmtM, list, artIt, daIt } = require('./lib');
// key: [summary EN, summary IT]
const SUMMARY = require('./summary-14.json');
const part = p => p <= 11 ? ['About a tenth', 'Circa un decimo'] : p < 20 ? [`About ${p}%`, `Circa il ${p}%`] : p < 30 ? ['About a quarter', 'Circa un quarto'] : ['More than a third', 'Più di un terzo'];
const shade = s => s < 5 ? ['There is no shade', 'Non c’è ombra'] : s < 35 ? ['There is little shade', 'C’è poca ombra'] : s < 43 ? ['Some of the walk is shaded', 'Una parte del percorso è all’ombra'] : s < 55 ? ['About half of the walk is in the shade', 'Circa metà del percorso è all’ombra'] : s < 65 ? ['More than half of the walk is in the shade', 'Più di metà del percorso è all’ombra'] : ['Most of the walk is in the shade', 'Gran parte del percorso è all’ombra'];
const the = n => (/^(Cabane|Refuge|Auberge|Chalets?|Lac|Orsière|Col|Pas|Croix|Chapelle|Baisse|Belvédère|Pointe|Tête|Sommet|Pont|Porte|Gouille|Chard|Combe|Fort|Redoute|Little|Merle|Fauge|Morette waterfall|Plateau)(?![\wÀ-ÿ])/.test(n) ? `the ${n}` : n);
const trim = s => s.replace(/\.0$|,0$/, '');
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
  const mk = f.marks[0] ? [`${f.marks[0]} `, ` ${f.marks[1]}`] : ['', ''];
  const lab = f.pathName ? [`the ${f.pathName}`, ` del percorso ${f.pathName}`] : [`the ${f.ref}`, ` del ${f.ref}`];
  const to = x => { const a = artIt(x); return a + x; }, from = x => (x === 'Diga di Emosson' ? 'dalla diga di Emosson' : x === 'Ägenetal' ? 'dall’Ägenetal' : (daIt(x) || 'da ') + x);
  w.guidance.start = `Start at ${the(S)}${f.start.parking ? ', where there is a car park,' : ''} and follow the ${mk[0]}${f.plainSigns ? 'hiking signs' : `signs for ${lab[0]}`}.`;
  it.start = `Parti ${from(Si)}${f.start.parking ? ', dove c’è un parcheggio,' : ''} e segui i segnavia${mk[1]}${f.plainSigns ? '' : lab[1]}.`;
  const v = (f.via || []).map(x => the(x.name)), vi = (f.via || []).map(x => x.it || x.name);
  w.guidance.sequence = v.length ? `You pass ${list(v)}, then reach ${the(D)}. Come back the same way.` : `The signs lead to ${the(D)}, about ${trim(fmtKm(f.km1))} km away. Come back the same way.`;
  it.sequence = v.length ? `Passi per ${list(vi.map(x => (({ 'al ': 'il ', 'allo ': 'lo ', 'alla ': 'la ', 'all’': 'l’', 'ai ': 'gli ' })[artIt(x)] || '') + x), true)}, poi arrivi ${to(Di)}. Torna per la stessa via.` : `I segnavia portano ${to(Di)}, a circa ${trim(fmtKm(f.km1, true))} km. Torna per la stessa via.`;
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

// Plain page wording (owner, 27 Dec 2026: the 12 approved rewrites). Says what the walk is like, never repeats distance, time or climb already shown on the page,
// and uses no survey words. "T2" stays in the hazards: trail-level.js reads it as rough ground and the match score uses that level.
// Only the wording changes here: the facts come from batch-1.json and the dog rules from the spec.
'use strict';
module.exports = ({ fmtKm, fmtM, list, aIt, daNm }) => function plain(w, f, extra = {}) {
  const S = f.start.name, Si = f.start.it || S, D = f.dest ? f.dest.name : S, Di = f.dest ? (f.dest.it || D) : Si, fix = s => s.replace(/’ /g, '’');
  const via = (f.via || []).map(v => v.name).filter(n => n !== D && n !== S), viaIt = (f.via || []).map(v => v.it || v.name).filter(n => n !== Di && n !== Si);
  const big = f.up >= 550, small = f.up < 300 && f.km < 6, down = f.e0 - f.e1 > 120, up = f.e1 - f.e0 > 120;
  const where = f.shade >= 55 ? ['mostly through woods', 'per lo più nel bosco'] : f.shade >= 30 ? ['through woods and clearings', 'tra boschi e radure'] : ['across open slopes and pastures', 'su pendii aperti e pascoli'];
  const desc = f.loop ? [`A loop from ${S}, ${where[0]}.`, `Un anello ${daNm(Si)}, ${where[1]}.`]
    : down ? [`A walk down from ${S} to ${D}, ${where[0]}, then back up the same way.`, `Una discesa ${daNm(Si)} ${aIt(Di)}, ${where[1]}, poi si risale per la stessa via.`]
    : up ? [`A ${small ? 'short climb' : big ? 'long climb' : 'climb'} from ${S} to ${D}, ${where[0]}. Come back the same way.`, `Una ${small ? 'breve salita' : big ? 'lunga salita' : 'salita'} ${daNm(Si)} ${aIt(Di)}, ${where[1]}. Si torna per la stessa via.`]
    : [`A walk from ${S} to ${D}, ${where[0]}, with some ups and downs. Come back the same way.`, `Una camminata ${daNm(Si)} ${aIt(Di)}, ${where[1]}, con qualche saliscendi. Si torna per la stessa via.`];
  const car = f.start.parking, stop = f.start.stopEn && f.start.stopEn.replace(/ is here\.$/, ' is at the start.'), stopIt = f.start.stopIt && f.start.stopIt.replace(/ è qui\.$/, ' è alla partenza.');
  const T = [car && 'There is a car park near the start.', stop, down && !f.loop && 'The way out is downhill, so most of the climb comes on the way back.',
    f.emax >= 1600 && `Go in summer or early autumn: the highest point is at about ${fmtM(f.emax)} m, where snow stays late.`,
    f.shade >= 65 ? 'Most of the walk is in the shade.' : f.shade >= 55 ? 'More than half of the walk is in the shade.' : f.shade >= 35 ? 'About half of the walk is in the shade.' : f.shade >= 30 ? 'About a third of the walk is in the shade.' : f.emax >= 1600 ? 'There is little shade.' : 'There is little shade, so start early on hot days.'];
  const Ti = [car && 'C’è un parcheggio vicino alla partenza.', stopIt, down && !f.loop && 'All’andata si scende, quindi la maggior parte della salita è al ritorno.',
    f.emax >= 1600 && `Vai in estate o a inizio autunno: il punto più alto è a circa ${fmtM(f.emax, true)} m, dove la neve resta a lungo.`,
    f.shade >= 65 ? 'La maggior parte del percorso è all’ombra.' : f.shade >= 55 ? 'Più di metà del percorso è all’ombra.' : f.shade >= 35 ? 'Circa metà del percorso è all’ombra.' : f.shade >= 30 ? 'Circa un terzo del percorso è all’ombra.' : f.emax >= 1600 ? 'C’è poca ombra.' : 'C’è poca ombra: nelle giornate calde parti presto.'];
  const m = (f.t2m >= 100 || f.mountain) ? ['yellow and white-red-white', 'gialli e bianco-rosso-bianchi'] : ['yellow', 'gialli'];
  const start = `Start at ${S} and follow the ${m[0]} signs${f.loop ? '' : ` to ${D}`}.`, startIt = `Parti ${daNm(Si)} e segui i segnavia ${m[1]}${f.loop ? '' : ` fino ${aIt(Di)}`}.`;
  const seq = f.loop ? `${via.length ? `You pass ${list(via)}, then come back round to ${S}.` : `They bring you back round to ${S}.`}` : `${via.length ? `On the way you pass ${list(via)}. ` : ''}Come back the same way.`;
  const seqIt = f.loop ? `${viaIt.length ? `Passi per ${list(viaIt, true)}, poi torni ${aIt(Si)}.` : `Ti riportano ${aIt(Si)}.`}` : `${viaIt.length ? `Lungo il percorso passi per ${list(viaIt, true)}. ` : ''}Torna per la stessa via.`;
  const H = [...(extra.hazards || [])], Hi = [...(extra.hazardsIt || [])], add = (a, b) => { H.push(a); Hi.push(b); }, x2 = f.loop ? 1 : 2;
  if (f.t3m > 0) add(`One short stretch of about ${f.t3m} m is steep and harder (T3): take it slowly and keep your dog close.`, `Un breve tratto di circa ${f.t3m} m è ripido e più difficile (T3): affrontalo con calma e tieni il cane vicino.`);
  if (f.t2m >= 100) { const k = Math.min(f.km, f.t2m / 1000 * x2), all = k > f.km * 0.93;
    add(`${all ? 'Almost the whole walk' : `About ${fmtKm(k)} km`} is on mountain path (T2), steep or rough in places: you and your dog need to be sure-footed.`, `${all ? 'Quasi tutto il percorso è' : `Circa ${fmtKm(k, true)} km sono`} su sentiero di montagna (T2), ripido o sconnesso in alcuni punti: tu e il cane dovete avere il passo sicuro.`); }
  else if (f.mountain) add('Part of the walk is on mountain path and can be steep or narrow: you and your dog need to be sure-footed.', 'Una parte del percorso è su sentiero di montagna e può essere ripida o stretta: tu e il cane dovete avere il passo sicuro.');
  if (f.lanePct >= 10) add(`About ${f.lanePct}% of the walk is on quiet paved lanes: keep your dog close, as cars may pass.`, `Circa il ${f.lanePct}% del percorso è su stradine asfaltate tranquille: tieni il cane vicino, possono passare auto.`);
  if (f.emax >= 1300) add('In summer, cows or sheep may be grazing here. Keep your dog on a lead near them and their guard dogs.', 'D’estate qui possono pascolare mucche o pecore. Tieni il cane al guinzaglio vicino a loro e ai cani da guardia.');
  if (f.mainm > 0) add(`You cross or follow a road for about ${f.mainm * x2} m in all: put the lead on there.`, `Attraversi o segui una strada per circa ${f.mainm * x2} m in tutto: lì metti il guinzaglio al cane.`);
  if (!H.length) add('Take the way down slowly, to spare your dog’s paws.', 'Scendi con calma, per proteggere le zampe del cane.');
  const terrain = f.loop ? `The path runs between about ${fmtM(f.emin)} m and ${fmtM(f.emax)} m.` : `The path starts at about ${fmtM(f.e0)} m and reaches ${D} at about ${fmtM(f.e1)} m.`;
  const terrainIt = f.loop ? `Il sentiero si snoda tra circa ${fmtM(f.emin, true)} m e ${fmtM(f.emax, true)} m.` : `Il sentiero parte da circa ${fmtM(f.e0, true)} m e arriva ${aIt(Di)} a circa ${fmtM(f.e1, true)} m.`;
  const J = extra.joined || ['', ''], join = (...a) => a.filter(Boolean).join(' ');
  return { ...w, desc: desc[0], tips: join(...T), hazards: H, terrainDesc: join(terrain, J[0]), guidance: { ...w.guidance, start, sequence: seq },
    it: { ...w.it, desc: fix(desc[1]), tips: join(...Ti), hazards: Hi, terrainDesc: fix(join(terrainIt, J[1])), start: fix(startIt), sequence: fix(seqIt) } };
};

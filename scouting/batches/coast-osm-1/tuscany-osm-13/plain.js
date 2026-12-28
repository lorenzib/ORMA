// Plain walk texts (owner, 27 Dec 2026: the 12 approved rewrites set the style). Say what the walk is like; don't repeat
// distance, time or climb; no survey words, except "(T2)" in hazards, and "exposed" on open tops, which trail-level.js reads; warnings say what to do. Facts come from the pick, exactly as checked.
// Each pick carries say = { en, it }: its own summary sentence. The evidence fields (elevationText, shapeNote, comment…) stay.
'use strict';
const dec = (m, it) => { const s = (Math.round(m / 100) / 10).toFixed(1); return it ? s.replace('.', ',') : s; };
const r10 = n => Math.round(n / 10) * 10;
const cap = s => s[0].toUpperCase() + s.slice(1);

function plain(w, p, lib) {
  if (!p.say) throw new Error(`${p.id}: no plain summary (say.en, say.it)`);
  const g = p.ground, loop = !!p.loop, A = p.A, B = p.B, s = p.shade, it = w.it, via = p.via || [];
  const lanes = Math.round((g.lane || 0) + (g.paved_foot || 0)), road = Math.round(g.road || 0), t2 = Math.round(g.T2 || 0);
  const down = !loop && p.e0 - p.e1 > 40;
  const path = p.ref ? `path ${p.ref}` : 'the path', sent = p.ref ? `sentiero ${p.ref}` : 'sentiero';
  w.desc = `${p.say.en}${loop ? '' : ' Come back the same way.'}`;
  it.desc = `${p.say.it}${loop ? '' : ' Si torna per la stessa via.'}`;
  const low = t => (/^(A|An|Un|Una)\b/.test(t) ? t[0].toLowerCase() + t.slice(1) : t).replace(/\.$/, '');
  w.gloss = `${low(p.say.en)}${loop ? '' : ', and back the same way'}`; it.gloss = `${low(p.say.it)}${loop ? '' : ', e ritorno per la stessa via'}`;

  // Good to know
  const en = [], itt = [];
  if (p.startNote) { en.push(`${cap(p.startNote)}.`); itt.push(`${cap(p.startNoteIt)}.`); }
  if (down) { en.push('The way out is mostly downhill, so most of the climb comes on the way back.'); itt.push('L’andata è quasi tutta in discesa, quindi gran parte della salita è al ritorno.'); }
  en.push(s >= 90 ? 'The walk is in the shade almost all the way.' : s >= 60 ? 'Most of the walk is in the shade.' : s >= 45 ? 'About half of the walk is in the shade.' : s >= 30 ? 'Some of the walk is in the shade.' : 'There is little shade.');
  itt.push(s >= 90 ? 'Il percorso è quasi tutto all’ombra.' : s >= 60 ? 'Gran parte del percorso è all’ombra.' : s >= 45 ? 'Circa metà del percorso è all’ombra.' : s >= 30 ? 'Una parte del percorso è all’ombra.' : 'C’è poca ombra.');
  if (p.emax < 800) { en.push('You can walk it all year. On hot summer days, start early.'); itt.push('Si può percorrere tutto l’anno. Nelle giornate calde d’estate parti presto.'); }
  else if (p.emax < 1300) { en.push('You can usually walk it in winter, except after snowfall. In summer, start early.'); itt.push('Di solito si può percorrere anche d’inverno, salvo dopo una nevicata. D’estate parti presto.'); }
  else { en.push('Best from late spring to autumn: snow is likely in the highest part in winter.'); itt.push('Meglio dalla tarda primavera all’autunno: d’inverno nella parte più alta è probabile la neve.'); }
  if (p.extraEn) { en.push(p.extraEn); itt.push(p.extraIt); }
  w.tips = en.join(' '); it.tips = itt.join(' ');

  // Directions
  const L = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`), LI = a => L(a).replace(/ and (?=[^,]*$)/, ' e ');
  const start = p.startEn || `Start at ${A}.`, startIt = p.startIt || `Parti ${lib.prep(A, 'da')}.`;
  w.guidance.start = start; it.start = startIt;
  const sg = p.signEn || `red and white signs for ${path}`, sgi = p.signIt || `segnavia bianco-rossi del ${sent}`;
  w.guidance.sequence = loop ? `Follow the ${sg} all the way round to ${A}.` : `Follow the ${sg}${via.length ? `. You pass ${L(via)}, then reach ${B}` : ` to ${B}`}. Come back the same way.`;
  it.sequence = loop ? `Segui i ${sgi} lungo tutto l’anello, fino a tornare ${lib.prep(A, 'a')}.` : `Segui i ${sgi}${via.length ? `. Passi per ${LI(via)}, poi arrivi ${lib.prep(B, 'a')}` : ` fino ${lib.prep(B, 'a')}`}. Torna per la stessa via.`;
  w.guidance.switches = loop ? `Signs for ${path} from ${A}; back to ${A}.` : `Signs for ${path} from ${A}; ${via.length ? `${via.join('; ')}; ` : ''}${B}; back the same way.`;
  it.switches = loop ? `Segnavia del ${sent} ${lib.prep(A, 'da')}; ritorno ${lib.prep(A, 'a')}.` : `Segnavia del ${sent} ${lib.prep(A, 'da')}; ${via.length ? `${via.join('; ')}; ` : ''}${B}; ritorno per la stessa via.`;

  // Ground, shade, water
  const ends = loop ? [`It starts at about ${r10(p.e0)} m and stays between about ${r10(Math.max(p.emin, 5))} m and ${r10(p.emax)} m.`, `Parte a circa ${r10(p.e0)} m e resta tra circa ${r10(Math.max(p.emin, 5))} m e ${r10(p.emax)} m.`]
    : [`It goes from about ${r10(p.e0)} m to about ${r10(p.e1)} m.`, `Va da circa ${r10(p.e0)} m a circa ${r10(p.e1)} m.`];
  if (!loop && p.emax - Math.max(p.e0, p.e1) > 40) { ends[0] += ` The highest point is at about ${r10(p.emax)} m.`; ends[1] += ` Il punto più alto è a circa ${r10(p.emax)} m.`; }
  w.terrainDesc = `${w.terrainType}${p.scale ? `, CAI grade ${p.scale}` : ''}. ${ends[0]}`;
  it.terrainDesc = `${it.terrainType}${p.scale ? `, difficoltà CAI ${p.scale}` : ''}. ${ends[1]}`;
  w.shadeDesc = s >= 90 ? 'In the woods almost all the way.' : s >= 60 ? 'Mostly in the woods, with a few open stretches.' : s >= 30 ? 'Partly in the woods, partly in the open.' : 'Mostly open, with little shade.';
  it.shadeDesc = s >= 90 ? 'Quasi tutto nel bosco.' : s >= 60 ? 'Per lo più nel bosco, con qualche tratto aperto.' : s >= 30 ? 'In parte nel bosco, in parte allo scoperto.' : 'Per lo più allo scoperto, con poca ombra.';
  if ((p.water || []).length && !p.waterEn) throw new Error(`${p.id}: write the water line`);
  w.waterDesc = p.waterEn || 'We know of no water point on the way: carry enough for you and your dog.';
  it.waterDesc = p.waterIt || 'Non conosciamo punti d’acqua lungo il percorso: portane abbastanza per te e per il cane.';

  // Take care
  const h = [], hi = [], each = loop ? '' : ' each way', ogni = loop ? '' : ' per ogni senso';
  if (t2 >= 100) { h.push(`About ${dec(t2)} km${each} is mountain path (T2), rough, steep in places and slippery when wet: you and your dog need to be sure-footed.`); hi.push(`Circa ${dec(t2, 1)} km${ogni} sono sentiero di montagna (T2), sconnesso, a tratti ripido e scivoloso se bagnato: tu e il cane dovete avere il passo sicuro.`); }
  if (lanes >= 200) { h.push(`${loop && lanes / (p.km * 1000) > .45 ? 'Almost half of the walk' : `About ${dec(lanes)} km${each}`} is on quiet lanes: keep your dog close, as cars may pass.`); hi.push(loop && lanes / (p.km * 1000) > .45 ? 'Quasi metà del percorso è su stradine tranquille: tieni il cane vicino, possono passare auto.' : `Circa ${dec(lanes, 1)} km${ogni} sono su stradine tranquille: tieni il cane vicino, possono passare auto.`); }
  if (road >= 30) { const n = p.roadName ? ` (${p.roadName})` : ''; h.push(`You cross or follow a road${n} for about ${r10(road)} m${each}: use a short lead there.`); hi.push(`Attraversi o segui una strada${n} per circa ${r10(road)} m${ogni}: lì usa il guinzaglio corto.`); }
  if (s < 35 && p.emax < 1000) { h.push('It can be hot here in summer: walk early or late and bring water for your dog.'); hi.push('D’estate qui può fare caldo: cammina al mattino presto o verso sera e porta acqua per il cane.'); }
  if (p.emax >= 1000 && s < 50) { h.push('The top is open and exposed to the weather: turn back if there is a storm, strong wind or mist.'); hi.push('La parte alta è esposta al tempo: torna indietro in caso di temporale, vento forte o nebbia.'); }
  if (p.livestock) { h.push('Cows, sheep or goats may be grazing here. Keep your dog on a lead near them and their guard dogs.'); hi.push('Qui possono pascolare mucche, pecore o capre. Tieni il cane al guinzaglio vicino a loro e ai cani da guardia.'); }
  for (const [a, b] of p.hazards || []) { h.push(/\.$/.test(a) ? a : `${a}.`); hi.push(/\.$/.test(b) ? b : `${b}.`); }
  if (!h.length) { h.push('Wild boar live in these woods: keep your dog close and don’t let it chase them.'); hi.push('In questi boschi vivono i cinghiali: tieni il cane vicino e non lasciarlo inseguire gli animali.'); }
  w.hazards = h; it.hazards = hi;
  return w;
}
module.exports = { plain };

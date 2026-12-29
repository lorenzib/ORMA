// Coast + pre-Alps lane (speed push, 10 Dec 2026): builds board-batch walk objects from screened
// OSM/CAI waymarked routes. Each pick carries the measured figures, ground tallies, places and the
// dog rule; this file turns them into the English and Italian sentences the walk page shows.
// Copied into each batch folder so a spec can be rebuilt on its own.
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const fmtKm = (k, it) => { const s = (Math.round(k * 10) / 10).toFixed(1); return it ? s.replace('.', ',') : s; };
const fmtInt = (n, it) => { const s = String(Math.round(n)); return s.length > 3 ? `${s.slice(0, -3)}${it ? '.' : ','}${s.slice(-3)}` : s; };
const hm = min => { const h = Math.floor(min / 60); const m = min % 60; return h ? (m ? `${h} h ${String(m).padStart(2, '0')}` : `${h} h`) : `${m} min`; };
const round5 = min => Math.max(5, Math.round(min / 5) * 5);
const hoursStr = min => String(Math.round((round5(min) / 60) * 100) / 100);
const clock = min => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;
const about = n => Math.round(n / 10) * 10;
const slugify = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '-').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Italian "a"/"al"/"alla"… before a place name.
const FEM = /^(Punta|Cima|Rocca|Croce|Chiesa|Cappella|Torre|Sella|Bocchetta|Costa|Cascata|Fonte|Cresta|Colla|Foce|Forcella|Madonna|Pieve|Cava|Casa|Cascina|Baita|Capanna|Fortezza|Batteria|Abbazia|Grotta|Valle|Val|Piana|Penna|Rupe|Nostra|Badia|Località|Vetta|Ripa|Testa|Serra|Crocetta|Selva|Torretta|Cappelletta|Bastia|Chiappa|Loggia|Guardia|Polveriera|Sorgente|Pietra|Croce|Colletta|Porta|Rocchetta|Rocchina|Caserma|Stazione|Tana)\b/;
const MASC = /^(Monte|Passo|Colle|Lago|Rifugio|Santuario|Bric|Bricco|Pizzo|Forte|Castello|Poggio|Pian|Piano|Ponte|Mulino|Belvedere|Borgo|Convento|Cimitero|Faro|Sentiero|Bivio|Crinale|Dente|Sasso|Groppo|Becco|Termine|Varco|Giogo|Golfo|Promontorio|Ricovero|Rio|Torrente|Fosso|Canale|Casone|Casale|Castellaro|Telegrafo|Semaforo|Picco|Seminario|Prato|Bosco|Monumento|Tempio|Romitorio|Eremo|Oratorio|Campo|Parco|Laghetto|Ristoro|Centro|Paese)\b/;
const MASC_PL = /^(Laghi|Prati|Piani|Rifugi|Ruderi|Resti|Mulini|Monti|Forti|Balconi|Tre|Due)\b/;
const VOWEL = /^[AEIOUÀÈÉÌÒÙaeiou]/;
const MASC_V = /^(Alpe|Eremo|Ospedale|Oratorio|Orto|Osservatorio|Ostello|Albergo|Abbeveratoio|Acquedotto|Arco)\b/;
function prep(word, base) { // base: 'a' or 'da' or 'di'
  const forms = { a: ['al', 'alla', "all’", 'ai', 'a'], da: ['dal', 'dalla', "dall’", 'dai', 'da'], di: ['del', 'della', "dell’", 'dei', 'di'] }[base];
  if (/^(Alpe)\b/.test(word)) return `${forms[2]}${word}`;
  if (/^(Rocchetta|Prato) (Nervina|Rotondo|del Gatto)\b/.test(word)) return `${forms[4]} ${word}`; // village and locality names take no article
  if (/^(Rocche|Case)\b/.test(word)) return `${{ a: 'alle', da: 'dalle', di: 'delle' }[base]} ${word}`;
  if (/^(Diga|Crociera)\b/.test(word)) return `${forms[1]} ${word}`;
  if (MASC_PL.test(word)) return `${forms[3]} ${word}`;
  if (VOWEL.test(word) && (FEM.test(word) || MASC.test(word) || MASC_V.test(word))) return `${forms[2]}${word}`;
  if (MASC.test(word)) return `${forms[0]} ${word}`;
  if (FEM.test(word)) return `${forms[1]} ${word}`;
  if (base === 'a' && /^[Aa]/.test(word)) return `ad ${word}`;
  return `${forms[4]} ${word}`;
}

const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };

function walk(p, ctx) {
  const it = true;
  const ref = p.ref;
  const pathEn = ref ? `path ${ref}` : 'the waymarked path';
  const PathEn = ref ? `Path ${ref}` : 'The waymarked path';
  const pathIt = ref ? `il sentiero ${ref}` : 'il sentiero segnato';
  const PathIt = ref ? `Il sentiero ${ref}` : 'Il sentiero segnato';
  const loop = !!p.loop;
  const km = p.km, km1 = p.km1, up = p.up, din = round5(p.din);
  const time = hm(din);
  const timeIt = time;
  const A = p.A, B = p.B;
  const viaEn = (p.via || []).length ? `, past ${listEn(p.via)}` : '';
  const viaIt = (p.via || []).length ? `, passando per ${listIt(p.via)}` : '';
  const goesUp = p.e1 - p.e0 > 40, goesDown = p.e0 - p.e1 > 40;
  const verbEn = loop ? '' : goesUp ? 'up' : goesDown ? 'down' : 'across';
  const verbIt = loop ? '' : goesUp ? 'sale' : goesDown ? 'scende' : 'prosegue';
  const scale = p.scale ? `, grade ${p.scale}` : '';
  const scaleIt = p.scale ? `, difficoltà ${p.scale}` : '';
  const keeper = p.keeper || 'Club Alpino Italiano (CAI)';
  const keeperBy = p.keeperBy || 'dal Club Alpino Italiano (CAI)';

  // ---- ground
  const g = p.ground; // metres, one way
  const L = Object.entries(g).filter(([k]) => ['path', 'track', 'footway', 'steps', 'lane', 'unpaved', 'road', 'paved_foot', 'other'].includes(k)).reduce((s, [, v]) => s + v, 0) || 1;
  const share = k => (g[k] || 0) / L;
  const parts = [];
  const partsIt = [];
  if (share('path') + share('footway') >= 0.25) { parts.push(p.mule ? 'mule track and path' : 'path'); partsIt.push(p.mule ? 'mulattiera e sentiero' : 'sentiero'); }
  if (share('track') + share('unpaved') >= 0.2) { parts.push('forest track'); partsIt.push('strada forestale'); }
  if (share('lane') + share('paved_foot') >= 0.15) { parts.push('quiet lanes'); partsIt.push('stradine tranquille'); }
  if (share('steps') >= 0.08) { parts.push('stone steps'); partsIt.push('scalinate in pietra'); }
  if (!parts.length) { parts.push('path'); partsIt.push('sentiero'); }
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const terrainType = cap(parts.join(' and ').replace(/ and (?=.* and )/, ', '));
  const terrainTypeIt = cap(partsIt.join(' e ').replace(/ e (?=.* e )/, ', '));
  const t2 = Math.round(g.T2 || 0);
  const lanes = Math.round((g.lane || 0) + (g.paved_foot || 0));
  const road = Math.round(g.road || 0);

  // ---- shade, heat, water
  const shade = p.shade;
  const shadeDesc = shade >= 60 ? `Mostly shaded in ${p.woods || 'woods'}; open where the path crosses clearings${p.openTop ? ' and on the top' : ''}.`
    : shade >= 30 ? `Partly shaded: stretches in ${p.woods || 'woods'} alternate with open slopes.`
      : 'Mostly open, with little shade.';
  const woodsIt = p.woodsIt || 'boschi';
  const shadeDescIt = shade >= 60 ? `Per lo più all’ombra nei ${woodsIt}; scoperto dove il sentiero attraversa radure${p.openTop ? ' e in cima' : ''}.`
    : shade >= 30 ? `In parte all’ombra: tratti nei ${woodsIt} si alternano a pendii aperti.`
      : 'Per lo più scoperto, con poca ombra.';
  const heat = p.heat || (shade < 30 && p.emax < 900 ? 'high' : shade >= 60 || p.emax >= 1400 ? 'low' : 'moderate');
  const water = p.water || [];
  const waterDesc = water.length ? `OSM maps water on the way: ${listEn(water)}. Bring a bowl for your dog, and carry water on warm days.`
    : 'No water point is mapped on the way: carry enough water for you and your dog.';
  const waterDescIt = water.length ? `OSM segna acqua lungo il percorso: ${listIt(water)}. Porta una ciotola per il cane e acqua con te nelle giornate calde.`
    : 'Lungo il percorso non è segnata nessuna fonte: porta acqua a sufficienza per te e per il cane.';

  // ---- season tip
  const seasonEn = p.emax < 800 ? 'Low enough to walk all year; on hot summer days start early.'
    : p.emax < 1300 ? 'Usually walkable in winter, except after snowfall; in summer start early.'
      : 'Best from late spring to autumn: snow is likely on the top in winter.';
  const seasonIt = p.emax < 800 ? 'Abbastanza bassa da percorrere tutto l’anno; nelle giornate calde d’estate parti presto.'
    : p.emax < 1300 ? 'Di solito percorribile anche d’inverno, salvo dopo una nevicata; d’estate parti presto.'
      : 'Meglio dalla tarda primavera all’autunno: d’inverno in cima è probabile la neve.';

  // ---- text
  const startNoteEn = p.startNote ? ` (${p.startNote})` : '';
  const startNoteIt = p.startNoteIt ? ` (${p.startNoteIt})` : '';
  const name = p.name || (loop ? `${A} loop` : `${A} to ${B}`);
  const itName = p.itName || (loop ? `Anello ${prep(A, 'di')}` : `${prep(A, 'da').replace(/^d/, 'D')} ${prep(B, 'a')}`.replace(/^Da (Il|La|Lo|I|Le) /, (m, a) => ({ Il: 'Dal ', La: 'Dalla ', Lo: 'Dallo ', I: 'Dai ', Le: 'Dalle ' }[a])));
  const gloss = loop ? `a loop on ${pathEn} from ${A}${viaEn}, through ${p.landscape || 'the woods and open slopes'} of ${p.areaName}`
    : `${pathEn} from ${A} ${verbEn} through ${p.landscape || 'the woods and open slopes'} of ${p.areaName} to ${B}${viaEn}, and back the same way`;
  const glossIt = loop ? `un anello sul${pathIt.slice(2)} ${prep(A, 'da')}${viaIt}, tra ${p.landscapeIt || 'i boschi e i pendii aperti'} ${p.areaNameIt}`
    : `${pathIt} ${prep(A, 'da')} ${verbIt} tra ${p.landscapeIt || 'i boschi e i pendii aperti'} ${p.areaNameIt} ${prep(B, 'a')}${viaIt}, e ritorno per la stessa via`;
  const desc = loop ? `A loop on ${pathEn} from ${A}, through ${p.landscape || 'the woods and open slopes'} of ${p.areaName}: ${fmtKm(km)} km with ${up} m of climb, about ${time}.`
    : `${PathEn} from ${A} to ${B}, through ${p.landscape || 'the woods and open slopes'} of ${p.areaName}: ${fmtKm(km)} km there and back with ${up} m of climb, about ${time}.`;
  const descIt = loop ? `Un anello sul${pathIt.slice(2)} ${prep(A, 'da')}, tra ${p.landscapeIt || 'i boschi e i pendii aperti'} ${p.areaNameIt}: ${fmtKm(km, it)} km con ${up} m di dislivello, circa ${timeIt}.`
    : `${PathIt} ${prep(A, 'da')} ${prep(B, 'a')}, tra ${p.landscapeIt || 'i boschi e i pendii aperti'} ${p.areaNameIt}: ${fmtKm(km, it)} km andata e ritorno con ${up} m di dislivello, circa ${timeIt}.`;
  const tips = loop ? `Start at ${A}${startNoteEn}: the loop is ${fmtKm(km)} km with about ${about(up)} m of climb, about ${time} in all, measured by ORMA. ${seasonEn}`
    : `Start at ${A}${startNoteEn}: ${fmtKm(km1)} km and about ${about(p.up1)} m ${goesDown ? 'down' : 'up'} to ${B}, then the same way back, about ${time} in all, measured by ORMA. ${seasonEn}`;
  const tipsIt = loop ? `Parti ${prep(A, 'da')}${startNoteIt}: l’anello è di ${fmtKm(km, it)} km con circa ${about(up)} m di dislivello, circa ${timeIt} in tutto, misurate da ORMA. ${seasonIt}`
    : `Parti ${prep(A, 'da')}${startNoteIt}: ${fmtKm(km1, it)} km e circa ${about(p.up1)} m di ${goesDown ? 'discesa' : 'salita'} fino ${prep(B, 'a')}, poi ritorno per la stessa via, circa ${timeIt} in tutto, misurate da ORMA. ${seasonIt}`;
  const terrainDesc = `${cap(terrainType.toLowerCase())} on ${pathEn}, waymarked by the ${keeper}${scale}: ${loop ? `a loop from ${A} (about ${about(p.e0)} m)` : `from ${A} (about ${about(p.e0)} m) to ${B} (about ${about(p.e1)} m)`}, between ${about(p.emin)} m and ${about(p.emax)} m${viaEn}.${p.extraEn ? ` ${p.extraEn}` : ''}`;
  const terrainDescIt = `${cap(terrainTypeIt.toLowerCase())} sul${pathIt.slice(2)}, segnato ${keeperBy}${scaleIt}: ${loop ? `un anello ${prep(A, 'da')} (circa ${about(p.e0)} m)` : `${prep(A, 'da')} (circa ${about(p.e0)} m) ${prep(B, 'a')} (circa ${about(p.e1)} m)`}, tra ${about(p.emin)} m e ${fmtInt(about(p.emax), it)} m${viaIt}.${p.extraIt ? ` ${p.extraIt}` : ''}`;

  const seqEn = p.seq || [];
  const seqIt = p.seqIt || [];
  const sequence = loop ? `Follow the waymarks of ${pathEn}${seqEn.length ? ` past ${listEn(seqEn)}` : ''} round the loop and back to ${A}.`
    : `Follow the waymarks of ${pathEn}${seqEn.length ? ` past ${listEn(seqEn)}` : ''} to ${B}. Come back the same way.`;
  const sequenceIt = loop ? `Segui i segnavia del${pathIt.slice(2)}${seqIt.length ? `, passando ${listIt(seqIt)},` : ''} lungo tutto l’anello fino a tornare ${prep(A, 'a')}.`
    : `Segui i segnavia del${pathIt.slice(2)}${seqIt.length ? `, passando ${listIt(seqIt)},` : ''} fino ${prep(B, 'a')}. Torna per la stessa via.`;
  const start = `Start at ${A}${p.startPlace ? `, ${p.startPlace}` : ''}${startNoteEn}. ${PathEn} starts here: follow its ${p.marks || 'red and white'} waymarks.`;
  const startIt = `Parti ${prep(A, 'da')}${p.startPlaceIt ? `, ${p.startPlaceIt}` : ''}${startNoteIt}. ${PathIt} parte da qui: segui i suoi segnavia ${p.marksIt || 'bianco-rossi'}.`;
  const switches = `${cap(pathEn)} waymarks from ${A}; ${seqEn.length ? `${seqEn.join('; ')}; ` : ''}${loop ? `back to ${A}` : `${B}; back the same way`}.`;
  const switchesIt = `Segnavia del${pathIt.slice(2)} ${prep(A, 'da')}; ${seqIt.length ? `${seqIt.join('; ')}; ` : ''}${loop ? `ritorno ${prep(A, 'a')}` : `${B}; ritorno per la stessa via`}.`;

  const hazards = [], hazardsIt = [];
  if (t2 >= 100) { hazards.push(`About ${fmtKm(t2 / 1000)} km of ${pathEn} is mountain path (T2 on OpenStreetMap): rough, steep in places and slippery when wet, so sure feet are needed`); hazardsIt.push(`Circa ${fmtKm(t2 / 1000, it)} km del${pathIt.slice(2)} sono sentiero di montagna (T2 su OpenStreetMap): sconnesso, ripido in alcuni tratti e scivoloso quando è bagnato, quindi serve passo sicuro`); }
  if (lanes >= 200) { hazards.push(`About ${fmtKm(lanes / 1000)} km ${loop ? 'of the loop' : 'each way'} is on quiet lanes${p.laneWhere ? ` (${p.laneWhere})` : ''}: keep your dog close where cars may pass`); hazardsIt.push(`Circa ${fmtKm(lanes / 1000, it)} km ${loop ? 'dell’anello' : 'per ogni senso'} sono su stradine tranquille${p.laneWhereIt ? ` (${p.laneWhereIt})` : ''}: tieni il cane vicino dove possono passare auto`); }
  if (road >= 30) { hazards.push(`The path crosses or briefly follows a road (about ${about(road)} m${p.roadName ? `, ${p.roadName}` : ''}): keep your dog on a short lead there`); hazardsIt.push(`Il sentiero attraversa o segue per poco una strada (circa ${about(road)} m${p.roadName ? `, ${p.roadName}` : ''}): lì tieni il cane al guinzaglio corto`); }
  if (shade < 35 && p.emax < 1000) { hazards.push('Little shade and hot in summer: walk early or late, and carry water for your dog'); hazardsIt.push('Poca ombra e caldo d’estate: cammina al mattino presto o verso sera, e porta acqua per il cane'); }
  if (p.emax >= 1000 && shade < 50) { hazards.push('The top is open and exposed to the weather: turn back in thunderstorms, strong wind or mist'); hazardsIt.push('La parte alta è aperta ed esposta al tempo: torna indietro in caso di temporale, vento forte o nebbia'); }
  if (p.livestock) { hazards.push('Cattle, sheep or goats may graze on the open slopes: lead on near the animals and their guard dogs'); hazardsIt.push('Sui pendii aperti possono pascolare mucche, pecore o capre: guinzaglio vicino agli animali e ai cani da guardia'); }
  for (const [en, itx] of p.hazards || []) { hazards.push(en); hazardsIt.push(itx); }
  if (!hazards.length) { hazards.push('Wild boar live in these woods: keep your dog close and don’t let it run off after them'); hazardsIt.push('In questi boschi vivono i cinghiali: tieni il cane vicino e non lasciarlo correre dietro agli animali'); }

  const routeNumbers = loop ? `Follow the waymarks of ${pathEn} round the loop from ${A} and back to the start, as the ${keeper} numbers the path.`
    : `Follow the waymarks of ${pathEn} from ${A} to ${B}, as the ${keeper} numbers the path, and come back the same way.`;
  const shapeNote = p.shape === 'lollipop' ? `${PathEn} is a lollipop from ${A}: a short stem out, round the loop and back down the same stem, ${fmtKm(km)} km with ${up} m of climb, about ${time}, the length, climb and time measured by ORMA on the waymarked line.`
    : loop ? `${PathEn} is a loop from ${A}: ${fmtKm(km)} km with ${up} m of climb, about ${time}, the length, climb and time measured by ORMA on the waymarked line.`
    : `${PathEn} runs one way, from ${A} to ${B} (${fmtKm(km1)} km). ORMA walks it there and back on the same path: ${fmtKm(km)} km with ${up} m of climb, about ${time}, the length, climb and time measured by ORMA.`;
  const official = p.official ? ` The path register gives ${p.official}.` : '';
  const elevationText = loop ? `${PathEn}, a loop from ${A}: ${fmtKm(km)} km with ${up} m of climb, between about ${about(p.emin)} m and ${about(p.emax)} m${scale}, about ${time}, measured by ORMA (${p.heightModel || 'EU-DEM 25 m'}, DIN 33466).${official}`
    : `${PathEn} one way: ${fmtKm(km1)} km from ${A} (about ${about(p.e0)} m) to ${B} (about ${about(p.e1)} m)${scale}. There and back on the same path: ${fmtKm(km)} km with ${up} m of climb in all, about ${time}, measured by ORMA (${p.heightModel || 'EU-DEM 25 m'}, DIN 33466).${official}`;

  const pageName = p.pageName || (ref ? `${ref}: ${A} – ${B}` : `${A} – ${B}`);
  const quote = p.quote;
  const comment = [
    `Communes: ${p.communes.join(', ')} (${p.dog.short}).`,
    p.protectedNote ? `${p.protectedNote}.` : 'No park, reserve or Natura 2000 site on the line (OSM protected areas along the line).',
    `Roads: ${road >= 30 ? `${about(road)} m on tertiary or bigger roads in all (crossings and short stretches, under the 300 m limit)` : 'none tertiary or bigger'}; ${lanes >= 50 ? `about ${fmtKm(lanes / 1000)} km of quiet lanes (${Math.round((100 * lanes) / L)}%)` : 'no lanes to speak of'}; the rest path and track.`,
    t2 >= 100 ? `OSM sac_scale: ${fmtKm(t2 / 1000)} km of T2 (mountain_hiking), no T3 or harder: caution line.` : 'No T3 or harder on OSM.',
    `The line is OSM hiking route ${ref || ''} (relation ${p.rel}${p.regRef ? `, register code ${p.regRef}` : ''}, kept by the ${keeper}), ${fmtKm(km1)} km ${loop ? 'round' : 'one way'}, chained with no gaps${p.reversed ? ' and drawn from the other end, so it starts at ' + A : ''}; figures measured by ORMA (${p.heightModel || 'EU-DEM 25 m'}: ${about(p.emin)} to ${about(p.emax)} m; DIN 33466).`,
    p.overlapNote || `No overlap with any ORMA walk.`,
    p.shadeNote || `Shade ${shade}%: share of the line in tree cover on ESA WorldCover 2021 (10 m).`,
    p.photo ? `Photo: ${p.photo.credit}, ${p.photo.distance} m from the line.` : `No photo yet: map picture (owner, 10 Dec 2026).`,
  ].join(' ');

  const w = {
    id: p.id,
    rel: p.rel,
    code: ref,
    page: p.page || REL(p.rel),
    name, slug: p.slug || slugify(name), gloss, pageName, loop, quote,
    area: p.area,
    km1: Math.round(km1 * 10) / 10,
    distance: Math.round(km * 100) / 100,
    elevation: up,
    hours: hoursStr(p.din),
    comment,
    startLabel: p.startLabel || `${A}, where ${pathEn} starts`,
    guidance: { mode: 'landmarks', start, sequence, switches },
    routeNumbers, shapeNote, elevationText,
    shape: p.shape,
    photo: p.photo || null,
    shade, heat, hazards,
    terrainType, shadeDesc, terrainDesc, waterDesc,
    dogNotes: p.dog.en,
    tips, desc,
    sources: p.dog.sources.concat(p.protectedSource ? [p.protectedSource] : [], p.netShare ? [`Federal hiking-path map (swisstopo swissTLM3D hiking trails, geo.admin.ch, checked December 2026): ${p.netShare}% of the line lies within 20 m of its paths`] : []),
    links: (p.dog.links || []).concat(p.netShare ? [{ label: 'Federal hiking-path map (swisstopo, geo.admin.ch)', url: 'https://map.geo.admin.ch/?layers=ch.swisstopo.swisstlm3d-wanderwege' }] : [], [{ label: `OpenStreetMap hiking route ${ref || ''} (relation ${p.rel}), the waymarked line`.replace('  ', ' '), url: REL(p.rel) }]),
    line: { guidefile: `${ctx.dir}/${p.rel}.gpx`, km: Math.round(km * 100) / 100, ascent: up, time: clock(din) },
    itName,
    it: {
      gloss: glossIt, desc: descIt, tips: tipsIt, terrainType: terrainTypeIt, shadeDesc: shadeDescIt, terrainDesc: terrainDescIt,
      waterDesc: waterDescIt, dogNotes: p.dog.it, startLabel: p.startLabelIt || `${A}, dove parte ${pathIt}`,
      start: startIt, sequence: sequenceIt, switches: switchesIt, hazards: hazardsIt,
      more: Object.fromEntries([A, B, ...(p.via || []), ...(p.more || [])].filter(Boolean).map(x => [x, x])),
    },
  };
  if (p.photo) { w.it.alt = p.photo.altIt; w.it.credit = p.photo.creditIt; delete w.photo.altIt; delete w.photo.creditIt; }
  else w.photoWanted = p.photoWanted || 'no openly licensed photo on the line yet';
  if (p.season) w.season = p.season;
  if (p.sideTrips) w.sideTrips = p.sideTrips;
  return w;
}

function listEn(a) { return a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`; }
function listIt(a) { return a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}`; }

module.exports = { walk, prep, slugify, NATIONAL_LINK, REL, fmtKm };

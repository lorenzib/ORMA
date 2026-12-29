// Sentences for the Swiss walks north of the main ridge (Glarus, Schwyz, Zug, Lucerne, Nidwalden, Graubünden), 26 Dec 2026, adapted from osm-ch/lib.js,
// from osm-fr/lib.js. Every sentence is built from measured facts only: the OSM route, named signposts and features on the line,
// swisstopo heights, swisstopo aerial photos (shade), OSM sac_scale and highway metres, and the canton and commune dog rules read for the batch.
// English and Italian are written side by side, so no sentence ships without its Italian.
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const VDA_LAW_LINK = { label: 'Regione Valle d’Aosta, legge regionale 37/2010 on companion animals (art. 6: a lead in places open to the public)', url: 'https://www.izs.it/IZS/Engine/RAServeFile.php/f/pdf_normativa/Iuvene_normativa_regionale_animali_affezione/Valle_D_Aosta/Val_lr_37_2010.pdf' };
const N2000_LINK = { label: 'Ministero dell’Ambiente, Geoportale Nazionale: Natura 2000 SIC, ZSC and ZPS layer (WMS)', url: 'http://wms.pcn.minambiente.it/ogc?map=/ms_ogc/WMS_v1.3/Vettoriali/SIC_ZSC_ZPS.map&service=WMS&request=GetCapabilities&version=1.3.0' };

const fmtKm = (x, it) => { const s = (Math.round(x * 10) / 10).toFixed(1); return it ? s.replace('.', ',') : s; };
const fmtM = (x, it) => { const n = Math.round(x); return n >= 1000 ? (it ? `${Math.floor(n / 1000)}.${String(n % 1000).padStart(3, '0')}` : `${Math.floor(n / 1000)},${String(n % 1000).padStart(3, '0')}`) : String(n); };
const roundTo = (x, s) => Math.round(x / s) * s;
const hm = min => { const m = roundTo(min, 5); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, '0')}` : ''}`; };
const colon = min => { const m = roundTo(min, 5); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
const hours = min => (roundTo(min, 5) / 60).toFixed(2);
const list = (xs, it) => xs.length <= 1 ? (xs[0] || '') : `${xs.slice(0, -1).join(', ')} ${it ? 'e' : 'and'} ${xs[xs.length - 1]}`;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

// Italian article for "to <place>" / "at <place>" from the place's first word.
const ART = [
  [/^(Chalets|Granges|Lacs|Cabanes|Gorges|Aiguilles|Dents|Crêtes|Rochers|Balcons)\b/i, 'ai '], [/^(Refuge|Pic|Signal|Plateau|Belvédère|Chalet|Pont|Moulin|Fort|Château|Hameau|Sommet|Crêt|Mont|Col|Lac|Bec|Roc|Rocher|Cirque|Vallon|Torrent|Pas|Collet|Plan|Puy|Grand|Petit|Saut|Tour)\b/i, 'al '], [/^(Croix|Pointe|Tête|Dent|Cascade|Chapelle|Église|Source|Fontaine|Grotte|Cabane|Grange|Crête|Combe|Roche|Montagne|Tour|Aiguille|Cime|Forêt|Glacière|Maison|Bergerie|Baisse|Brèche|Porte|Petite|Grande)\b/i, 'alla '], [/^(Abbaye|Alpage|Oratoire|Ermitage|Observatoire|Étang|Ancien)\b/i, 'all’'],
  [/^(Laghi|Piani|Monti|Colli|Prati|Tetti)\s/i, 'ai '], [/^(Grange|Grance|Baite|Cascate|Case|Casere|Malghe|Alpi|Miniere|Cave|Rocche)\b/i, 'alle '], [/^(Alpe|Alpeggio|Abbazia|Oratorio|Eremo|Ospizio|Osservatorio)\b/i, 'all’'],
  [/^(Lago|Lac|Rifugio|Bivacco|Monte|Mont|Colle|Col|Passo|Pas|Pizzo|Piz|Pian|Piano|Plan|Santuario|Dosso|Sasso|Ponte|Mulino|Belvedere|Forte|Castello|Roccolo|Torrente|Rio|Bec|Corno|Colletto|Gias|Gouffre|Pilone|Tetto|Santuario|Cuore|Lac|Vallone|Sentiero|Ru|Rû|Canale|Poggio|Prato|Pra|Bric|Bosco|Villaggio|Borgo|Casone|Crot)\b/i, 'al '],
  [/^(Becca|Grangia|Prima|Colla|Barma|Cava|Balma|Tana|Cappelletta|Cascata|Baita|Malga|Casera|Cascina|Bocchetta|Forcella|Sella|Punta|Cima|Croce|Chiesa|Chiesetta|Cappella|Madonna|Torre|Grotta|Capanna|Fonte|Sorgente|Colma|Costa|Testa|Pietra|Rocca|Valle|Val|Conca|Piana|Pozza|Torbiera|Miniera|Casa|Cà|Ca')\b/i, 'alla '],
];
const artIt = name => { if (/^Château-d/.test(name)) return 'a '; if (/^Anfiteatro/.test(name)) return 'all’'; for (const [re, a] of ART) if (re.test(name)) return a; return /^[AÀ]/.test(name) ? 'ad ' : 'a '; };
// "a " → "da ", "al " → "dal ", "alla " → "dalla ", "all’" → "dall’", "ai " → "dai "
const daIt = name => ({ 'a ': 'da ', 'ad ': 'da ', 'al ': 'dal ', 'alla ': 'dalla ', 'all’': 'dall’', 'ai ': 'dai ', 'alle ': 'dalle ' })[artIt(name)];

const LEAD = { Il: ['al ', 'dal '], I: ['ai ', 'dai '], Lo: ['allo ', 'dallo '], Gli: ['agli ', 'dagli '] };
const aIt = n => { const m = /^(Il|I|Lo|Gli) (.+)$/.exec(n); return m ? LEAD[m[1]][0] + m[2] : artIt(n) + n; };
const daNm = n => { const m = /^(Il|I|Lo|Gli) (.+)$/.exec(n); return m ? LEAD[m[1]][1] + m[2] : daIt(n) + n; };

function pathLabel(f, it) {
  if (!f.ref) return it ? 'il sentiero segnato' : 'the waymarked path';
  if (/^GR/i.test(f.ref)) return it ? `il sentiero ${f.ref}` : `the ${f.ref}`;
  return it ? `il sentiero ${f.ref}` : `waymarked path ${f.ref}`;
}

function names(f) {
  const dest = f.dest ? f.dest.name : null, start = f.start.name;
  if (f.loop) {
    const n = f.loopName || `${start} round`;
    return { name: f.nameEn || n, itName: f.nameIt || `Anello ${daNm(start)}`.replace('Anello da ', 'Anello di ') };
  }
  return { name: f.nameEn || `${dest} from ${start}`, itName: f.nameIt || `${cap(daNm(start))} ${aIt(dest)}`.replace('’ ', '’') };
}

// Swiss waymarks: yellow on hiking trails, white-red-white on mountain trails (T2 and up).
const marks = (f, it) => f.marks ? f.marks[it ? 1 : 0] : (f.t2m >= 100 || f.mountain) ? (it ? 'gialli e bianco-rosso-bianchi' : 'yellow and white-red-white') : (it ? 'gialli' : 'yellow');
const climbWord = (f, it) => (f.e1 - f.e0 > 120 ? (it ? 'sale' : 'climbs') : (f.e0 - f.e1 > 120 ? (it ? 'scende' : 'drops') : (it ? 'corre' : 'runs')));
const through = (f, it) => (f.ground ? f.ground[it ? 1 : 0] : f.shade >= 55 ? (it ? 'nel bosco' : 'through the woods') : f.shade >= 30 ? (it ? 'tra boschi e radure' : 'through woods and clearings') : (it ? 'su pendii aperti e pascoli' : 'across open slopes and pastures'));

function build(f, ctx) {
  const N = names(f);
  const P = pathLabel(f), Pi = pathLabel(f, true);
  const vs = (f.via || []).filter(v => /^[A-ZÀ-Ý]/.test(v.name) && !/^(Chiesa|Cappella|Fontana|Fonte|Ponte|Pilone|Croce|Baita|Rifugio|Alpe|Chapelle|Église|Croix|Pont|Fontaine|Source|Captage|Réservoir|Lavoir|Abreuvoir|Cabane|Refuge|Oratoire)$/i.test(v.name));
  const via = vs.map(v => v.name), viaIt = vs.map(v => v.it || v.name);
  const S = f.start.name, Si = f.start.it || S, D = f.dest ? f.dest.name : S, Di = f.dest ? (f.dest.it || D) : Si;
  const time = hm(f.timeMin), km = fmtKm(f.km), kmi = fmtKm(f.km, true), km1 = fmtKm(f.km1), km1i = fmtKm(f.km1, true);
  const commune = f.communes[0];
  const communesEn = list(f.communes), communesIt = list(f.communes, true);
  const valley = f.valley ? ` (${f.valley})` : '';
  const pastEn = via.length ? ` past ${list(via)}` : '', pastIt = viaIt.length ? ` passando per ${list(viaIt, true)}` : '';

  const gloss = f.loop
    ? `${f.ref ? `${P}, a waymarked loop` : 'a waymarked loop'} from ${S} ${through(f)}${pastEn}, back to the start`
    : `${P} from ${S} ${climbWord(f) === 'runs' ? '' : climbWord(f) === 'climbs' ? 'up ' : 'down '}${through(f)}${pastEn} to ${D}, and back the same way`;
  const glossIt = f.loop
    ? `${f.ref ? `${Pi}, un anello segnato` : 'un anello segnato'} ${daNm(Si)} ${through(f, true)}${pastIt}, fino al punto di partenza`
    : `${Pi} ${daNm(Si)} ${through(f, true)}${pastIt} fino ${artIt(Di) === 'a ' ? 'a ' : artIt(Di)}${Di}, e ritorno per la stessa via`.replace('’ ', '’');
  const desc = `${cap(gloss)}: ${km} km ${f.loop ? 'round' : 'there and back'} with ${fmtM(f.up)} m of climb, about ${time}.`;
  const descIt = `${cap(glossIt)}: ${kmi} km ${f.loop ? 'ad anello' : 'andata e ritorno'} con ${fmtM(f.up, true)} m di dislivello, circa ${time}.`;

  const high = f.emax >= 1600, open = f.shade < 35;
  const seasonEn = high ? `The top is at about ${fmtM(f.emax)} m, where snow lies late: a walk for summer and early autumn.` : open ? 'There is little shade: start early on hot days.' : f.shade >= 60 ? 'Mostly shaded, so it suits warm days.' : 'Part shaded, part open.';
  const seasonIt = high ? `Il punto più alto è a circa ${fmtM(f.emax, true)} m, dove la neve resta a lungo: una camminata per l’estate e l’inizio dell’autunno.` : open ? 'C’è poca ombra: nelle giornate calde parti presto.' : f.shade >= 60 ? 'Per lo più all’ombra, quindi va bene nelle giornate calde.' : 'In parte all’ombra, in parte scoperto.';
  const tips = f.loop
    ? `Start at ${S}: ${km} km round with about ${fmtM(f.up)} m of climb, about ${time}, measured by ORMA. ${seasonEn}`
    : `Start at ${S}: ${km1} km and about ${f.e0 - f.e1 > 20 ? `${fmtM(f.up - f.up1)} m down` : `${fmtM(f.up1)} m up`} to ${D}, then the same way back, about ${time} in all, measured by ORMA. ${seasonEn}`;
  const tipsIt = f.loop
    ? `Parti ${daNm(Si)}: ${kmi} km ad anello con circa ${fmtM(f.up, true)} m di dislivello, circa ${time}, misurati da ORMA. ${seasonIt}`.replace('’ ', '’')
    : `Parti ${daNm(Si)}: ${km1i} km e circa ${f.e0 - f.e1 > 20 ? `${fmtM(f.up - f.up1, true)} m di discesa` : `${fmtM(f.up1, true)} m di salita`} fino ${aIt(Di)}, poi ritorno per la stessa via, circa ${time} in tutto, misurati da ORMA. ${seasonIt}`.replace(/’ /g, '’');

  const t2 = f.t2m >= 100, track = f.trackPct >= 50;
  const terrainType = t2 ? (track ? 'Forest track and mountain path' : 'Mountain path') : (track ? 'Forest track and path' : 'Woodland and meadow path');
  const terrainTypeIt = t2 ? (track ? 'Strada forestale e sentiero di montagna' : 'Sentiero di montagna') : (track ? 'Strada forestale e sentiero' : 'Sentiero tra boschi e prati');
  const shadeDesc = f.shade >= 65 ? 'Mostly shaded in the woods.' : f.shade >= 35 ? 'Woods and open stretches in about equal measure.' : 'Mostly open, with little shade.';
  const shadeDescIt = f.shade >= 65 ? 'Per lo più all’ombra nel bosco.' : f.shade >= 35 ? 'Bosco e tratti scoperti in misura simile.' : 'Per lo più scoperto, con poca ombra.';
  const terrainDesc = f.loop
    ? `A waymarked loop${valley}: from ${S} (about ${fmtM(f.e0)} m) ${P} goes ${through(f)}${pastEn} and back to the start, between about ${fmtM(f.emin)} m and ${fmtM(f.emax)} m.`
    : `A waymarked path${valley}: from ${S} (about ${fmtM(f.e0)} m) ${P} ${climbWord(f)} ${through(f)}${pastEn} to ${D} (about ${fmtM(f.e1)} m).`;
  const valleyIt = f.valleyIt || f.valley;
  const terrainDescIt = f.loop
    ? `Un anello segnato${valleyIt ? ` (${valleyIt})` : ''}: ${daNm(Si)} (circa ${fmtM(f.e0, true)} m) ${Pi} va ${through(f, true)}${pastIt} e torna al punto di partenza, tra circa ${fmtM(f.emin, true)} e ${fmtM(f.emax, true)} m.`
    : `Un sentiero segnato${valleyIt ? ` (${valleyIt})` : ''}: ${daNm(Si)} (circa ${fmtM(f.e0, true)} m) ${Pi} ${climbWord(f, true)} ${through(f, true)}${pastIt} fino ${aIt(Di)} (circa ${fmtM(f.e1, true)} m).`.replace(/’ /g, '’');

  const water = f.water || [];
  const waterDesc = water.length
    ? `OSM maps ${water.length === 1 ? 'a fountain or spring' : `${water.length} fountains or springs`} on the way${water.some(w => w.name) ? ` (${list(water.filter(w => w.name).map(w => w.name))})` : ''}; check ${water.length === 1 ? 'it is' : 'they are'} running. Bring a bowl for your dog.`
    : `OSM maps no fountain or spring on the way${f.lakeEnd ? `; ${D} is at the turning point` : ''}: carry water for you and your dog.`;
  const waterDescIt = water.length
    ? `OSM segna ${water.length === 1 ? 'una fontana o sorgente' : `${water.length} fontane o sorgenti`} lungo il percorso${water.some(w => w.name) ? ` (${list(water.filter(w => w.name).map(w => w.it || w.name), true)})` : ''}; verifica che ${water.length === 1 ? 'abbia' : 'abbiano'} acqua. Porta una ciotola per il cane.`
    : `OSM non segna fontane o sorgenti lungo il percorso${f.lakeEnd ? `; ${Di} è al punto in cui si torna indietro` : ''}: porta acqua per te e per il cane.`;

  const hazards = [], hazardsIt = [];
  if (f.t3m > 0) { hazards.push(`A short steep pitch of about ${f.t3m} m is graded T3 in OSM: take it slowly and keep your dog close`); hazardsIt.push(`Un breve tratto ripido di circa ${f.t3m} m è classificato T3 in OSM: affrontalo con calma e tieni il cane vicino`); }
  if (t2) {
    const total = f.km, k = Math.min(total, f.t2m / 1000 * (f.loop ? 1 : 2)), all = k > total * 0.93;
    hazards.push(all ? 'Almost the whole walk is on mountain path (grade T2), steep or rough in places: sure feet needed' : `About ${fmtKm(k)} km of the walk is on mountain path (grade T2), steep or rough in places: sure feet needed`);
    hazardsIt.push(all ? 'Quasi tutto il percorso è su sentiero di montagna (grado T2), ripido o sconnesso in alcuni punti: serve passo sicuro' : `Circa ${fmtKm(k, true)} km del percorso sono su sentiero di montagna (grado T2), ripido o sconnesso in alcuni punti: serve passo sicuro`);
  }
  if (!t2 && f.mountain) { hazards.push('Part of the route is an official mountain trail (white-red-white marks), so it can be steep or narrow: sure feet needed'); hazardsIt.push('Una parte del percorso è un sentiero di montagna ufficiale (segnavia bianco-rosso-bianchi), quindi può essere ripida o stretta: serve passo sicuro'); }
  if (f.lanePct >= 10) { hazards.push(`About ${f.lanePct}% of the walk is on quiet paved lanes: keep your dog close where cars may pass`); hazardsIt.push(`Circa il ${f.lanePct}% della camminata è su stradine asfaltate tranquille: tieni il cane vicino dove possono passare auto`); }
  if (f.emax >= 1300) { hazards.push('Cows or sheep may graze the high pastures in summer: keep your dog on a lead near the herds and their guard dogs'); hazardsIt.push('D’estate sui pascoli alti possono esserci mucche o pecore: tieni il cane al guinzaglio vicino alle mandrie e ai cani da guardia'); }
  if (f.mainm > 0) { hazards.push(`The path crosses or follows a road for about ${f.mainm * (f.loop ? 1 : 2)} m in all: lead on there`); hazardsIt.push(`Il sentiero attraversa o segue una strada per circa ${f.mainm * (f.loop ? 1 : 2)} m in tutto: lì tieni il cane al guinzaglio`); }
  if (!hazards.length) { const h = fmtM(roundTo(f.emax - f.emin, 10)), hi = fmtM(roundTo(f.emax - f.emin, 10), true); hazards.push(`There are about ${h} m between the lowest and highest point: take the way down slowly to spare your dog’s paws`); hazardsIt.push(`Tra il punto più basso e il più alto ci sono circa ${hi} m: scendi con calma per proteggere le zampe del cane`); }

  const startLabel = `${S}${commune && commune !== S ? `, ${commune}` : ''}, where ${P} starts`;
  const startLabelIt = `${Si}${commune && commune !== Si ? `, ${commune}` : ''}, dove parte ${Pi}`;
  const startG = `Start at ${S}${commune && commune !== S ? ` (${commune})` : ''}, at about ${fmtM(f.e0)} m${f.start.parking ? '; there is a car park nearby' : ''}.${f.start.stopEn ? ` ${f.start.stopEn}` : ''} The ${marks(f)} waymarks for ${P} start here.`;
  const startGIt = `Parti ${daNm(Si)}${commune && commune !== Si ? ` (${commune})` : ''}, a circa ${fmtM(f.e0, true)} m${f.start.parking ? '; c’è un parcheggio vicino' : ''}.${f.start.stopIt ? ` ${f.start.stopIt}` : ''} Qui partono i segnavia ${marks(f, true)} del${Pi.replace(/^il /, ' ')}.`.replace(/’ /g, '’');
  const seq = f.loop
    ? `Follow the signs for ${P} ${through(f)}${via.length ? `, past ${list(via)},` : ''} and round back to ${S}.`
    : `Follow the signs for ${P}${via.length ? ` past ${list(via)}` : ''} to ${D}.${via.length ? '' : climbTo(f, D)} Come back the same way.`;
  const seqIt = f.loop
    ? `Segui i segnavia del${Pi.replace(/^il /, ' ')} ${through(f, true)}${viaIt.length ? `, passando per ${list(viaIt, true)},` : ''} e torna ${aIt(Si)}.`.replace(/’ /g, '’')
    : `Segui i segnavia del${Pi.replace(/^il /, ' ')}${viaIt.length ? ` passando per ${list(viaIt, true)}` : ''} fino ${aIt(Di)}.${viaIt.length ? '' : climbTo(f, Di, true)} Torna per la stessa via.`.replace(/’ /g, '’');
  const sw = f.loop ? `${cap(P)} signs at ${S}; ${via.length ? `${via.join('; ')}; ` : ''}back to ${S}.` : `${cap(P)} signs at ${S}; ${via.length ? `${via.join('; ')}; ` : ''}${D}; back the same way.`;
  const swIt = f.loop ? `Segnavia del${Pi.replace(/^il /, ' ')} ${aIt(Si)}; ${viaIt.length ? `${viaIt.join('; ')}; ` : ''}ritorno ${aIt(Si)}.`.replace(/’ /g, '’') : `Segnavia del${Pi.replace(/^il /, ' ')} ${aIt(Si)}; ${viaIt.length ? `${viaIt.join('; ')}; ` : ''}${Di}; ritorno per la stessa via.`.replace(/’ /g, '’');

  const dog = ctx.dogs(f);
  const heat = f.emax >= 1800 || f.shade >= 65 ? 'low' : (f.emax < 1000 && f.shade < 35 ? 'high' : 'moderate');
  const relName = f.osmName || `${S} – ${D}`;
  const quote = [`OpenStreetMap hiking route ${f.rel}`, f.osmName && `name ${f.osmName}`, f.ref && `ref ${f.ref}`, f.from && `from ${f.from}`, f.to && `to ${f.to}`, f.op && `operator ${f.op}`, f.src && `source ${f.src}`, f.rei && `RPE/REI code ${f.rei}`, f.sc && `sac_scale ${f.sc}`, f.network && `network ${f.network}`].filter(Boolean).join(' · ');
  const shapeNote = f.loop
    ? `${f.ref ? `${cap(P)} is a waymarked loop` : 'A waymarked loop'} of ${km} km from ${S}${f.shape === 'lollipop' ? ' (a short stem out of the start is walked both ways)' : ''}, with ${fmtM(f.up)} m of climb, about ${time}, the length, climb and time measured by ORMA.`
    : `${cap(P)} runs one way, from ${S} to ${D} (${km1} km). ORMA walks it there and back on the same path: ${km} km with ${fmtM(f.up)} m of climb, about ${time}, the length, climb and time measured by ORMA.`;
  const elevationText = f.loop
    ? `${cap(P)}: ${km} km round from ${S}, between about ${fmtM(f.emin)} m and ${fmtM(f.emax)} m${f.sc ? `, grade ${f.sc}` : ''}, with ${fmtM(f.up)} m of climb, about ${time}, measured by ORMA (swisstopo swissALTI3D heights, DIN 33466).`
    : `${cap(P)} one way: ${km1} km from ${S} (about ${fmtM(f.e0)} m) to ${D} (about ${fmtM(f.e1)} m)${f.sc ? `, grade ${f.sc}` : ''}. There and back on the same path: ${km} km with ${fmtM(f.up)} m of climb in all, about ${time}, measured by ORMA (swisstopo swissALTI3D heights, DIN 33466).`;
  const routeNumbers = f.loop
    ? `${f.ref ? `Follow the ${marks(f)} waymarks for ${P}` : `Follow the ${marks(f)} waymarks of the loop`} from ${S}${via.length ? `, past ${list(via.slice(0, 3))},` : ' all the way round'} and back to ${S}${f.ref ? ', as the waymarks number it' : ' on the same waymarked path'}.`
    : (f.ref ? `Follow the ${marks(f)} waymarks for ${P} from ${S} to ${D}, as the waymarks number it, and come back the same way.` : `Follow the ${marks(f)} waymarks from ${S} to ${D}, about ${km1} km each way, and come back the same way.`);
  const comment = [`Communes: ${communesEn} (${dog.communeNote}).`, dog.areaNote, `Roads: ${f.mainm ? `${f.mainm * (f.loop ? 1 : 2)} m on tertiary or bigger roads (under 300 m)` : 'none tertiary or bigger'}; lanes ${f.lanePct}%; ${f.t2m ? `${fmtKm(f.t2m / 1000 * (f.loop ? 1 : 2))} km OSM mountain_hiking (T2: caution line)` : 'no T2'}${f.t3m ? `; ${f.t3m} m T3 pitch (caution line)` : ''}.`,
    `The line is OSM hiking route ${f.ref || ''} (relation ${f.rel}${f.op ? `, operator ${f.op}` : ''}${f.src ? `, source ${f.src}` : ''}${f.rei ? `, RPE code ${f.rei}` : ''}${f.sc ? `, sac_scale ${f.sc}` : ''}), ${km1} km ${f.loop ? 'round' : 'one way'}, chained with no gaps; figures measured by ORMA (swisstopo swissALTI3D heights: ${fmtM(f.emin)}–${fmtM(f.emax)} m; DIN 33466).`,
    `${f.startWhy} No overlap with any ORMA walk (${f.overlap}% shared cells; ends checked against every catalogue walk). Shade ${f.shade}%, judged on swisstopo SWISSIMAGE aerial photos at 24 points along the line (60 when close to a wording boundary).`].join(' ').replace(/\s+/g, ' ');

  const more = {};
  for (const n of [S, D, ...via, ...f.communes, ...(f.water || []).map(w => w.name).filter(Boolean)]) if (n && !/\b(fountain|spring|water|drinking|tap|trough|well|source|stream|point)\b/i.test(n)) more[n] = n;
  if (f.valley) more[f.valley] = valleyIt;
  const photo = f.photo || null;
  const w = {
    id: f.id, rel: f.rel, ...(f.shape ? { shape: f.shape } : {}), code: f.ref || String(f.rel), page: REL(f.rel), name: N.name, slug: f.slug, gloss, pageName: relName,
    loop: f.loop, quote, area: f.area, km1: Math.round(f.km1 * 10) / 10, distance: Math.round(f.km * 10) / 10, elevation: Math.round(f.up),
    hours: hours(f.timeMin), comment, startLabel, guidance: { mode: 'landmarks', start: startG, sequence: seq, switches: sw }, routeNumbers, shapeNote, elevationText,
    photo, shade: f.shade, heat, hazards, terrainType, shadeDesc, terrainDesc, waterDesc, dogNotes: dog.en, tips, desc,
    sources: dog.sources, links: [...dog.links, { label: `OpenStreetMap hiking route ${f.ref || ''} (relation ${f.rel}), the waymarked line`.replace('  ', ' '), url: REL(f.rel) }],
    line: { guidefile: `${ctx.dir}/${f.rel}.gpx`, km: Math.round(f.km * 10) / 10, ascent: Math.round(f.up), time: colon(f.timeMin) },
    itName: N.itName,
    it: { gloss: glossIt, desc: descIt, tips: tipsIt, terrainType: terrainTypeIt, shadeDesc: shadeDescIt, terrainDesc: terrainDescIt, waterDesc: waterDescIt,
      dogNotes: dog.it, startLabel: startLabelIt, start: startGIt, sequence: seqIt, switches: swIt, hazards: hazardsIt, more,
      ...(photo ? { alt: photo.altIt, credit: photo.creditIt } : {}) },
  };
  if (!photo) w.photoWanted = f.photoWanted || `no openly licensed photo within 30 m of the line (Commons and Mapillary searched ${ctx.searched})`;
  if (f.season) w.season = f.season;
  return w;
}

// Directions with no named landmark on the way: say how far up or down the destination is, so the sequence is never a bare "follow the signs".
function climbTo(f, D, it) {
  const d = Math.round((f.e1 - f.e0) / 10) * 10;
  if (Math.abs(d) < 30) return it ? ` Il percorso resta più o meno in quota fino ${aIt(D)}, a circa ${fmtM(f.e1, true)} m.` : ` The path keeps roughly level to ${D}, at about ${fmtM(f.e1)} m.`;
  return it
    ? ` ${d > 0 ? 'Si sale' : 'Si scende'} di circa ${fmtM(Math.abs(d), true)} m fino ${aIt(D)}, a circa ${fmtM(f.e1, true)} m.`
    : ` The path ${d > 0 ? 'climbs' : 'drops'} about ${fmtM(Math.abs(d))} m to ${D}, at about ${fmtM(f.e1)} m.`;
}
// Routes without a number: say "the waymarks", never "the waymarks for the waymarked path"; and no map jargon for readers.
const EN = [[/The (yellow(?: and white-red-white)?) waymarks for the waymarked path start here\./g, 'The $1 waymarks start here.'], [/Follow the signs for the waymarked path/g, 'Follow the waymarks'], [/Follow the (yellow(?: and white-red-white)?) waymarks for the waymarked path/g, 'Follow the $1 waymarks'],
  [/(A waymarked path[^:]*: from .*?\)) the waymarked path /g, '$1 it '], [/(A waymarked loop[^:]*: from .*?\)) the waymarked path goes /g, '$1 it goes '], [/The waymarked path signs at /g, 'Waymarks at '], [/, where the waymarked path starts/g, ', where the waymarks start'],
  [/OSM maps no fountain or spring on the way/g, 'No fountain or spring is mapped on the way'], [/OSM maps a fountain or spring on the way/g, 'A fountain or spring is mapped on the way'], [/OSM maps (\d+) fountains or springs on the way/g, '$1 fountains or springs are mapped on the way']];
const IT = [[/Qui partono i segnavia (gialli(?: e bianco-rosso-bianchi)?) del sentiero segnato\./g, 'Qui partono i segnavia $1.'], [/Segui i segnavia del sentiero segnato/g, 'Segui i segnavia'],
  [/(Un sentiero segnato[^:]*: d.*?\)) il sentiero segnato /g, '$1 '], [/(Un anello segnato[^:]*: d.*?\)) il sentiero segnato va /g, '$1 va '], [/Segnavia del sentiero segnato /g, 'Segnavia '], [/, dove parte il sentiero segnato/g, ', dove partono i segnavia'],
  [/OSM non segna fontane o sorgenti lungo il percorso/g, 'Lungo il percorso non risultano fontane o sorgenti sulle mappe'], [/OSM segna una fontana o sorgente lungo il percorso/g, 'Sulle mappe risulta una fontana o sorgente lungo il percorso'], [/OSM segna (\d+) fontane o sorgenti lungo il percorso/g, 'Sulle mappe risultano $1 fontane o sorgenti lungo il percorso']];
const tidy = (o, R) => typeof o === 'string' ? R.reduce((t, [a, b]) => t.replace(a, b), o) : Array.isArray(o) ? o.map(x => tidy(x, R)) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, tidy(v, R)])) : o;
const buildTidy = (f, ctx) => { const { it, ...en } = build(f, ctx); return { ...tidy(en, EN), it: tidy(it, IT) }; };
module.exports = { build: buildTidy, REL, NATIONAL_LINK, VDA_LAW_LINK, N2000_LINK, fmtKm, fmtM, hm, list, artIt, daIt, aIt, daNm };

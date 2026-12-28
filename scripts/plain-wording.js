#!/usr/bin/env node
'use strict';

// A walk's plain wording for readers, in English and Italian, built from the
// sentences its record already holds. See docs/editorial/trail-wording.md.
//
// The record itself is never touched: match scoring, search and audits read its
// words, so a new wording must not be able to move a score. Any sentence this
// file does not recognise sends the whole walk to the "write by hand" list;
// nothing is guessed.
//
//   node scripts/plain-wording.js <region>           report
//   node scripts/plain-wording.js <region> --write   write data/trail-plain/<region>.json

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'data', 'trail-plain');

const SETTINGS = {
  'through the woods': ['through the woods', 'nel bosco'],
  'through woods and clearings': ['through woods and clearings', 'tra boschi e radure'],
  'across open slopes and pastures': ['across open slopes and pastures', 'su pendii aperti e pascoli'],
  'through woods and open meadows': ['through woods and open meadows', 'tra boschi e prati aperti'],
};
const SHADE = {
  'Mostly open, with little shade.': ['There is little shade, so start early on hot days.', 'C’è poca ombra: nelle giornate calde parti presto.'],
  'Woods and open stretches in about equal measure.': ['About half of the walk is in the shade.', 'Circa metà del percorso è all’ombra.'],
  'Mostly shaded in the woods.': ['Most of the walk is in the shade.', 'La maggior parte del percorso è all’ombra.'],
};
// What a destination is, only when its own name says so.
const KINDS = [
  [/^(?:Col|Colle|Passo|Bocchetta|Sella|Forcella)\b(?! (?:del )?(?:Rifugio|Hotel))/, 'a mountain pass'],
  [/^(?:Rifugio|Refuge)\b/, 'a mountain hut'],
  [/^(?:Bivacco|Bivouac)\b/, 'a small unstaffed shelter'],
  [/^(?:Lago|Lac)\b/, 'a lake'], [/^(?:Laghi|Lacs)\b/, 'a group of lakes'],
  [/^(?:Cappella|Chapelle|Oratorio)\b/, 'a chapel'], [/^(?:Chiesa|Église|Eglise)\b/, 'a church'],
  [/^(?:Santuario|Sanctuaire)\b/, 'a sanctuary'], [/^(?:Cascata|Cascate|Cascade)\b/, 'a waterfall'],
  [/^(?:Castello|Château)\b/, 'a castle'],
];
// One sight worth naming in the summary, best first.
const SIGHTS = [/^(?:Lago|Lac|Laghi|Lacs)\b|\blake$/i, /^(?:Cascata|Cascate|Cascade)\b/, /^(?:Castello|Château)\b/, /^(?:Rifugio|Refuge)\b/];

const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[’']/g, ' ').split(/[^a-z0-9]+/).filter(w => w && !/^(?:di|de|del|dello|della|dell|dei|degli|delle|du|des|d|la|le|les|l|il|lo|i|gli|the)$/.test(w)).sort().join(' ');
const number = text => Number(String(text).replace(/,/g, ''));
const cap = text => text.charAt(0).toUpperCase() + text.slice(1);
const list = (names, and) => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${and} ${names[names.length - 1]}`;
const splitList = (text, and) => text.split(/, /).flatMap((part, i, all) => i === all.length - 1 ? part.split(` ${and} `) : [part]).map(s => s.trim()).filter(Boolean);

// The same place written twice in a row, or the start or the end again, is one place.
function dedupe(places, start, end){
  const ends = [fold(start), fold(end)];
  return places.filter((p, i) => !ends.includes(fold(p.en)) && (i === 0 || fold(p.en) !== fold(places[i - 1].en)));
}

const DESC = /^(?:The )?(?:(?:[Ww]aymarked|CAI|SAT|Alpenverein) path|[Pp]ath)(?: (\S+(?: - \S+)*?))?(?:, a waymarked loop)? from (.+?)( up| down)? (through the woods|through woods and clearings|through woods and open meadows|across open slopes and pastures)(?: past (.+?))?(?: to (.+?), and back the same way: ([\d.]+) km there and back|, back to the start: ([\d.]+) km round) with ([\d,]+) m of climb, about (\d+ h(?: \d+)?)\.$/;
const LEAD = /^(?:Keep your dog on a lead|Dogs? (?:must|on a lead))/;

// A share in words when it is close to one people use, else the figure itself.
const SHARES = [[9, 11, 'About a tenth', 'Circa un decimo'], [19, 21, 'About a fifth', 'Circa un quinto'], [24, 26, 'About a quarter', 'Circa un quarto'],
  [32, 34, 'About a third', 'Circa un terzo'], [45, 49, 'Almost half', 'Quasi metà'], [50, 51, 'About half', 'Circa metà'], [65, 68, 'About two thirds', 'Circa due terzi'], [74, 76, 'About three quarters', 'Circa tre quarti']];
function share(percent){
  const row = SHARES.find(([from, to]) => percent >= from && percent <= to);
  return row ? row.slice(2) : [`About ${percent}%`, `Circa il ${percent}%`];
}

function hazard(en){
  let m;
  if((m = en.match(/^Cows or sheep may graze the high pastures in summer: keep your dog on a lead near the herds and their guard dogs$/)))
    return ['In summer, cows or sheep may be grazing here. Keep your dog on a lead near them and their guard dogs.', 'D’estate qui possono esserci mucche o pecore al pascolo. Tieni il cane al guinzaglio vicino agli animali e ai cani da guardia.'];
  if((m = en.match(/^About ([\d.]+) km of the walk is mountain path \(T2(?: in OSM| on OSM)?\), steep or rough in places: sure feet needed$/)))
    return [`About ${m[1]} km is mountain path, steep or rough in places: you and your dog need to be sure-footed.`, `Circa ${m[1].replace('.', ',')} km sono su sentiero di montagna, ripido o sconnesso in alcuni punti: serve passo sicuro, per te e per il cane.`];
  if((m = en.match(/^About ([\d.]+) km is mountain path \(T2\), stony or rooty in places\.?$/)))
    return [`About ${m[1]} km is mountain path, stony or rooty in places: you and your dog need to be sure-footed.`, `Circa ${m[1].replace('.', ',')} km sono su sentiero di montagna, con sassi o radici in alcuni punti: serve passo sicuro, per te e per il cane.`];
  if((m = en.match(/^About (\d+)% of the walk is on quiet paved lanes: keep your dog close where cars may pass$/)))
{
    const [en1, it1] = share(Number(m[1]));
    return [`${en1} of the walk is on quiet paved lanes: keep your dog close, as cars may pass.`, `${it1} del percorso è su stradine asfaltate tranquille: tieni il cane vicino, perché possono passare auto.`];
  }
  if((m = en.match(/^The path crosses or follows a road for about (\d+) m in all: lead on there$/)))
    return [`You cross or follow a road for about ${m[1]} m in all: put the lead on there.`, `Attraversi o segui una strada per circa ${m[1]} m in tutto: lì metti il guinzaglio al cane.`];
  if(/^Some stretches are steep or stony: watch your dog’s paws on the way down$/.test(en))
    return ['Some stretches are steep or stony: watch your dog’s paws on the way down.', 'Alcuni tratti sono ripidi o sassosi: in discesa controlla le zampe del cane.'];
  if((m = en.match(/^A short steep pitch of about (\d+) m is graded T3 in OSM: take it slowly and keep your dog close$/)))
    return [`One short pitch, about ${m[1]} m, is steeper and harder than the rest: take it slowly and keep your dog close.`, `Un breve tratto di circa ${m[1]} m è più ripido e difficile del resto: affrontalo con calma e tieni il cane vicino.`];
  return null;
}

// Returns { plain } or { why } when the walk has to be written by hand.
function plainFor(trail, table){
  if(trail.about && trail.about.summary) return { why: 'written page (About card)' };
  if(trail.walkSteps && trail.walkSteps.length) return { why: 'written steps' };
  const guide = trail.routeNumberGuidance || {};
  const tr = text => table[text];
  const d = String(trail.desc || '').match(DESC);
  if(!d) return { why: 'summary not a usual pattern' };
  const [, , start, slope = '', setting, via, dest, , , climbText] = d;
  const loop = !dest;
  const itDesc = tr(trail.desc);
  if(!itDesc) return { why: 'no Italian for the summary' };

  // Italian names come from the approved Italian sentences, with their articles.
  const itVia = via ? (itDesc.match(/ passando per (.+?)(?: fino |,? (?:e |con )?ritorno|: )/) || [])[1] : '';
  const itTo = loop ? '' : (itDesc.match(/ (fino (?:a|ad|al|allo|alla|all’|all'|ai|agli|alle)(?: |(?<=[’'])).+?), e ritorno/) || [])[1];
  const enNames = via ? splitList(via, 'and') : [];
  let itNames = itVia ? splitList(itVia, 'e') : [];
  if(enNames.length !== itNames.length && enNames.every(n => itVia.includes(n))) itNames = enNames;
  if(via && enNames.length !== itNames.length) return { why: 'place lists differ between English and Italian' };
  if(!loop && !itTo) return { why: 'Italian destination not found' };
  const places = dedupe(enNames.map((en, i) => ({ en, it: itNames[i] })), start, dest || start);

  // Start, signs, parking.
  const s = String(guide.start || '').match(/^Start at (.+?)(?: \(([^()]+)\))?, at about ([\d,]+) m(; there is a car park)?\. The (red and white|yellow|red-white-red) (?:signs|waymarks) for (?:the )?(?:waymarked path|CAI path|path)(?: (.+?))? start here\.$/);
  if(!s) return { why: 'start not a usual pattern' };
  const seq = String(guide.sequence || '');
  if(!(loop ? /^Follow the signs for .+ and round back to [^.]+\.(?: The waymarks run on past the start: the loop ends where you began\.)?$/ : /^Follow the signs for .+? to .+\. (?:The path (?:climbs|drops|runs) .+? m\. )?Come back the same way\.$/).test(seq)) return { why: 'directions not a usual pattern' };
  const itStart = String(tr(guide.start) || '').match(/^Parti da(.+?)(?: \([^()]+\))?, a circa /);
  if(!itStart) return { why: 'no Italian for the start' };
  const [, , , , , colour, ref] = s;
  const itColour = { 'red and white': 'bianco-rossi', yellow: 'gialli', 'red-white-red': 'rosso-bianco-rossi' }[colour];

  // Good to know: every sentence of the tips has to be recognised.
  let rest = String(trail.tips || ''), upWord = '', top = '', lead = null;
  const itTips = tr(trail.tips) || '';
  const t = rest.match(/^Start at .+?: ([\d.]+) km (?:and about ([\d,]+) m (up|down|of climbing) to .+?, then the same way back, about \d+ h(?: \d+)? in all|round with about [\d,]+ m of climb, about \d+ h(?: \d+)?), measured by ORMA\./);
  if(!t) return { why: 'good to know not a usual pattern' };
  upWord = t[3] || '';
  rest = rest.slice(t[0].length).trim();
  const topMatch = rest.match(/^The top is at about ([\d,]+) m, where snow lies late: a walk for summer and early autumn\.\s*/);
  if(topMatch){ top = topMatch[1]; rest = rest.slice(topMatch[0].length); }
  rest = rest.replace(/^(?:Mostly shaded, so it suits warm days\.|The slopes are open: start early on hot days\.|Part shaded, part open\.)\s*/, '');
  if(rest){
    if(!LEAD.test(rest) || /[.] [A-Z]/.test(rest)) return { why: 'extra sentence in good to know' };
    const itLead = itTips.match(/(?:^|[.] )((?:Tieni|I cani)[^.]*(?:\.\d[^.]*|,\d[^.]*)*\.)$/);
    if(!itLead) return { why: 'lead rule without Italian' };
    lead = [rest, itLead[1]];
  }
  const shade = SHADE[trail.shadeDescription];
  if(!shade) return { why: 'shade not a usual pattern' };

  const care = [];
  for(const line of trail.surfaceHazards || []){
    const plain = hazard(line);
    if(!plain) return { why: `warning: ${line.slice(0, 60)}` };
    care.push(plain);
  }

  // Summary.
  const climb = number(climbText), total = number(d[7] || d[8] || 0);
  // The shade is measured from the woods on the map, so it wins over a setting that contradicts it.
  const clash = (/woods/.test(setting) && /^Mostly open/.test(trail.shadeDescription)) || (/^across open/.test(setting) && /^Mostly shaded/.test(trail.shadeDescription));
  const [enSet, itSet] = clash ? ['', ''] : SETTINGS[setting].map(x => ` ${x}`);
  const sight = SIGHTS.map(re => places.find(p => re.test(p.en))).find(Boolean);
  const isClimb = !loop && slope.trim() !== 'down' && upWord !== 'down' && climb >= 150 && climb / (total / 2) >= 60;
  const size = climb >= 700 || total >= 12 ? 'long' : total <= 4 && climb <= 250 ? 'short' : '';
  const enNoun = loop ? 'loop' : isClimb ? 'climb' : 'walk';
  const itNoun = loop ? 'giro ad anello' : isClimb ? 'salita' : 'camminata';
  const itAdj = { long: loop ? 'lungo ' : 'lunga ', short: 'breve ' }[size] || '';
  const itArticle = loop ? 'Un' : 'Una';
  const kind = loop ? '' : (KINDS.find(([re]) => re.test(dest)) || [])[1];
  const enPast = sight ? ` past ${sight.en}` : '', itPast = sight ? ` passando per ${sight.it}` : '';
  const itFrom = `da${itStart[1]}`;
  const itAt = `a${itStart[1]}`.replace(/^a (?=[AaÀ])/, 'ad ');
  const summary = loop
    ? [`A ${size ? size + ' ' : ''}loop from ${start}${enSet}${enPast}.`, `${itArticle} ${itAdj}${itNoun} ${itFrom}${itSet}${itPast}.`]
    : [`A ${size ? size + ' ' : ''}${enNoun}${enSet}${enPast} to ${kind ? `${kind}, ` : ''}${dest}. Come back the same way.`,
      `${itArticle} ${itAdj}${itNoun}${itSet}${itPast} ${itTo}. Ritorno per la stessa via.`];

  const tips = [[], []];
  const add = pair => { tips[0].push(pair[0]); tips[1].push(pair[1]); };
  // The page prints the walk's highest point; a figure that differs from it is left out.
  const highest = Math.max(...(trail.elevationProfile || []).map(p => p.elev));
  if(top && Math.abs(highest - number(top)) <= 5) add([`Go in summer or early autumn: the highest point is at about ${top} m, where snow stays late.`, `Vai d’estate o a inizio autunno: il punto più alto è a circa ${top.replace(',', '.')} m, dove la neve resta a lungo.`]);
  else if(top) add(['Go in summer or early autumn: snow stays late near the top.', 'Vai d’estate o a inizio autunno: in alto la neve resta a lungo.']);
  add(shade);
  if(lead) add(lead);

  const enRef = ref ? `for path ${ref}` : '', itRef = ref ? ` del sentiero ${ref}` : '';
  const enWay = places.length ? ` You pass ${list(places.map(p => p.en), 'and')}, then ${loop ? `come back round to ${start}` : `reach ${dest}`}.` : loop ? ` They bring you back round to ${start}.` : '';
  const itWay = places.length ? ` Passi per ${list(places.map(p => p.it), 'e')}, poi ${loop ? `torni ${itAt}` : `arrivi ${itTo.replace(/^fino /, '')}`}.` : loop ? ` Ti riportano ${itAt}.` : '';
  const goal = !loop && !places.length;
  const past = / The waymarks run on past the start/.test(seq);
  const directions = [
    `Start at ${start} and follow the ${colour} signs${enRef ? ' ' + enRef : ''}${goal ? ` to ${dest}` : ''}.${enWay}${loop ? (past ? ' The signs carry on past the start, so stop when you are back where you began.' : '') : ' Come back the same way.'}`,
    `Parti ${itFrom} e segui i segnavia ${itColour}${itRef}${goal ? ` ${itTo}` : ''}.${itWay}${loop ? (past ? ' I segnavia proseguono oltre la partenza: fermati quando sei di nuovo al punto di inizio.' : '') : ' Torna per la stessa via.'}`,
  ];
  const itStartLine = String(tr(guide.start)).match(/^Parti da.+?, a circa [\d.]+ m(?:; c’è un parcheggio)?/);
  if(!itStartLine) return { why: 'no Italian for the start line' };
  const starts = [`${guide.start.match(/^Start at .+?, at about [\d,]+ m(?:; there is a car park)?/)[0]}.`, `${itStartLine[0]}.`];
  const side = i => ({ summary: summary[i], tips: tips[i].join(' '), directions: directions[i], start: starts[i], care: care.map(c => c[i]) });
  return { plain: { en: side(0), it: side(1) } };
}

// The stored wording, all regions, hand-written texts last so they win.
let stored = null;
function storedPlain(){
  if(!stored){
    stored = {};
    const files = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => f.endsWith('.json')).sort((a, b) => (a === 'hand.json') - (b === 'hand.json') || (a < b ? -1 : 1)) : [];
    for(const f of files) Object.assign(stored, JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')));
  }
  return stored;
}

// The words a hand-written text was made from. Kept with it as `from`, so an
// edited record cannot go on showing the old text (its warnings go by position).
function sourceMark(trail){
  const words = [trail.desc, trail.tips, trail.surfaceHazards || [], trail.routeNumberGuidance || null, trail.about || null, trail.walkSteps || null];
  return require('crypto').createHash('sha1').update(JSON.stringify(words)).digest('hex').slice(0, 12);
}

// What the pages look up: the record's own sentence -> the words shown for it.
// The start has a line of its own on every page, so the directions leave it out.
function plainTable(trail, all = storedPlain()){
  const plain = all[trail.id];
  if(!plain) return null;
  const guide = trail.routeNumberGuidance || {};
  const table = { en: {}, it: {} };
  for(const lang of ['en', 'it']){
    const p = plain[lang], out = table[lang];
    const put = (key, value) => { if(typeof key === 'string' && key.trim() && typeof value === 'string') out[key] = value; };
    // The line under the title said the summary over again.
    put(trail.nameGloss, '');
    put(trail.desc, p.summary);
    for(const [key, value] of Object.entries(p.other || {})) put(key, value);
    if(trail.about) put(trail.about.summary, p.summary);
    put(trail.tips, p.tips);
    if((trail.surfaceHazards || []).length === p.care.length) trail.surfaceHazards.forEach((line, i) => put(line, p.care[i]));
    if(p.directions && guide.sequence && !(trail.walkSteps && trail.walkSteps.length)){
      put(guide.sequence, p.directions
        .replace(/^Start at .+? and follow the /, 'Follow the ')
        .replace(/^Parti da.+? e segui i /, 'Segui i '));
      // The turns say the directions again ("signs at A; B; C; back the same way").
      put(guide.switches, '');
      if(p.start) put(guide.start, p.start);
    }
  }
  // "Barmasc, Ayas, where waymarked path 2A starts": the signs are in the directions.
  const label = trail.startPoint && trail.startPoint.label, place = String(label || '').match(/^(.+), (?:where (?:the )?waymarked path .*starts|the register’s start)$/);
  const itLabel = place && String(require('./trail-text-it.js').readTable(trail.id)[label] || '').match(/^(.+), (?:dove parte il sentiero .*|la partenza indicata dal catasto)$/);
  if(place && itLabel){ table.en[label] = place[1]; table.it[label] = itLabel[1]; }
  return table;
}

function regionOf(){
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'regions-manifest.json'), 'utf8')).trailRegion;
}

function main(args){
  const region = args.find(a => !a.startsWith('--'));
  const text = require('./trail-text-it.js');
  const map = regionOf();
  const trails = text.loadTrails().filter(t => (map[t.id] || t.region) === region);
  if(!trails.length){ console.error(`no walks in "${region}". Regions: ${[...new Set(Object.values(map))].join(', ')}`); process.exit(2); }
  const handFile = path.join(OUT, 'hand.json');
  const hand = fs.existsSync(handFile) ? JSON.parse(fs.readFileSync(handFile, 'utf8')) : {};
  const out = {}, todo = [];
  for(const trail of trails.sort((a, b) => a.id < b.id ? -1 : 1)){
    if(hand[trail.id]) continue;
    const { plain, why } = plainFor(trail, text.readTable(trail.id));
    if(plain) out[trail.id] = plain; else todo.push([trail.id, why]);
  }
  console.log(`${region}: ${trails.length} walks, ${Object.keys(out).length} written, ${trails.filter(t => hand[t.id]).length} by hand, ${todo.length} still to write`);
  todo.forEach(([id, why]) => console.log(`  ${id}: ${why}`));
  if(args.includes('--write')) fs.writeFileSync(path.join(OUT, `${region}.json`), `${JSON.stringify(out, null, 1)}\n`);
}

module.exports = { plainFor, plainTable, storedPlain, sourceMark, hazard, SHARES, fold, regionOf, OUT };
if(require.main === module) main(process.argv.slice(2));

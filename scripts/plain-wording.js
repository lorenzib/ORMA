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
  'over open pastures and slopes': ['across open pastures and slopes', 'su pascoli e pendii aperti'],
  'over open ground': ['across open ground', 'in terreno aperto'],
};
const SHADE = {
  'Mostly open, with little shade.': ['There is little shade, so start early on hot days.', 'C’è poca ombra: nelle giornate calde parti presto.'],
  'Woods and open stretches in about equal measure.': ['About half of the walk is in the shade.', 'Circa metà del percorso è all’ombra.'],
  'Mostly shaded in the woods.': ['Most of the walk is in the shade.', 'La maggior parte del percorso è all’ombra.'],
  'Mostly shaded: the path stays in the woods for most of the way.': ['Most of the walk is in the shade.', 'La maggior parte del percorso è all’ombra.'],
  'Mostly shaded in woods; open where the path crosses clearings.': ['Most of the walk is in the shade.', 'La maggior parte del percorso è all’ombra.'],
  'Shaded all the way in the forest.': ['The whole walk is in the shade.', 'Tutto il percorso è all’ombra.'],
  'Shaded for more than half the walk, in the woods, with open stretches in between.': ['More than half of the walk is in the shade.', 'Più di metà del percorso è all’ombra.'],
  'Some shade: woods for part of the way, open slopes and meadows for the rest.': ['Part of the walk is in the woods, and the rest is open.', 'Una parte del percorso è nel bosco, il resto è allo scoperto.'],
  'Partly shaded: stretches in woods alternate with open slopes.': ['Shady woods and open slopes take turns along the way.', 'Lungo il percorso boschi ombrosi e pendii aperti si alternano.'],
  'Little shade: most of the walk is in the open.': ['There is little shade, so start early on hot days.', 'C’è poca ombra: nelle giornate calde parti presto.'],
  'Little shade: most of the walk is in the open, much of it above the tree line.': ['There is little shade, and much of the walk is above the trees. Start early on hot days.', 'C’è poca ombra e gran parte del percorso è sopra il limite del bosco. Nelle giornate calde parti presto.'],
};
// When to go, as the lower walks of the coast and the Apennines say it.
const WHEN = {
  'Low enough to walk all year; on hot summer days start early.': ['You can walk it all year. On hot summer days, start early.', 'Si può fare tutto l’anno. Nelle giornate calde d’estate parti presto.'],
  'Usually walkable in winter, except after snowfall; in summer start early.': ['You can usually walk it in winter too, except after snowfall. In summer, start early.', 'Di solito si può fare anche d’inverno, tranne dopo una nevicata. D’estate parti presto.'],
  'Best from late spring to autumn: snow is likely on the top in winter.': ['Go between late spring and autumn: in winter there is likely to be snow at the top.', 'Vai tra la tarda primavera e l’autunno: d’inverno in cima è probabile la neve.'],
};
// Words a reader should never meet; the check has the same list.
const SURVEY = /\bOSM\b|OpenStreetMap|\bT[1-6]\b|measured by ORMA|[Tt]he board\b|register|[Ww]aymarked path/;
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

// A warning the list below does not know stays as it is when it already reads
// plainly in both languages; otherwise the walk is written by hand.
function warning(en, it){
  const known = hazard(en);
  if(known) return known;
  if(!it) return null;
  const long = text => text.split(/(?<=[.!?]) /).some(x => x.split(/\s+/).length > 30);
  // The grade goes when the sentence already says what it means for the walk.
  if(/mountain|steep|rough|stony|rocky|harder/i.test(en)) [en, it] = [en, it].map(x => x.replace(/ \(T[1-3](?: (?:on|su|in) (?:OSM|OpenStreetMap))?\)/g, ''));
  [en, it] = [en.replace(/\bOpenStreetMap (?=has|still|lists)/g, 'the public map '), it.replace(/\bOpenStreetMap (?=l[oa]|continua|indica|segna)/g, 'la mappa pubblica ')];
  const split = x => long(x) ? x.replace(/^([^:.]+): (\S)/, (m, first, next) => `${first}. ${next.toUpperCase()}`) : x;
  [en, it] = [split(en), split(it)];
  if(SURVEY.test(en) || SURVEY.test(it) || long(en) || long(it)) return null;
  const stop = text => /[.!?]$/.test(text) ? text : `${text}.`;
  return [stop(en), stop(it)];
}

function hazard(en){
  let m;
  if(/^Part of the route is an official mountain trail \(white-red-white marks\), so it can be steep or narrow: sure feet needed$/.test(en))
    return ['Part of the walk is an official mountain trail (white-red-white signs), so it can be steep or narrow: you and your dog need to be sure-footed.', 'Una parte del percorso è un sentiero di montagna ufficiale (segnavia bianco-rosso-bianchi), quindi può essere ripida o stretta: serve passo sicuro, per te e per il cane.'];
  if((m = en.match(/^About ([\d.]+) km of .+? is mountain path \(T2 on OpenStreetMap\): rough, steep in places and slippery when wet, so sure feet are needed$/)))
    return [`About ${m[1]} km is mountain path: rough, steep in places and slippery when wet. You and your dog need to be sure-footed.`, `Circa ${m[1].replace('.', ',')} km sono su sentiero di montagna: sconnesso, ripido in alcuni tratti e scivoloso quando è bagnato. Serve passo sicuro, per te e per il cane.`];
  if((m = en.match(/^About ([\d.]+) (km|m) of the walk is mountain path \(T2\): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down$/)))
    return [`About ${m[1]} ${m[2]} is mountain path, stony or rooty in places. Take it slowly, especially on the way down, and keep your dog close where the path is narrow.`, `Circa ${m[1].replace('.', ',')} ${m[2]} sono su sentiero di montagna, con sassi o radici in alcuni punti. Vai piano, soprattutto in discesa, e tieni il cane vicino dove il sentiero è stretto.`];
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

// The first line: what the walk is like and where it goes.
function summarise({ start, dest, setting, places, itTo, itStart, loop, climb, total, down, shade: open }){
  // The shade is measured from the woods on the map, so it wins over a setting that contradicts it.
  const clash = (/^through (?:the )?woods(?: and clearings| and open meadows)?$/.test(setting) && /^Mostly open/.test(open)) || (/^(?:across|over) open/.test(setting) && /^Mostly shaded/.test(open));
  const [enSet, itSet] = clash ? ['', ''] : (Array.isArray(setting) ? setting : SETTINGS[setting]).map(x => ` ${x}`);
  const sight = SIGHTS.map(re => places.find(p => re.test(p.en))).find(Boolean);
  const isClimb = !loop && !down && climb >= 150 && climb / (total / 2) >= 60;
  const size = climb >= 700 || total >= 12 ? 'long' : total <= 4 && climb <= 250 ? 'short' : '';
  const enNoun = loop ? 'loop' : isClimb ? 'climb' : 'walk';
  const itNoun = loop ? 'giro ad anello' : isClimb ? 'salita' : 'camminata';
  const itAdj = { long: loop ? 'lungo ' : 'lunga ', short: 'breve ' }[size] || '';
  const itArticle = loop ? 'Un' : 'Una';
  const kind = loop ? '' : (KINDS.find(([re]) => re.test(dest)) || [])[1];
  const enPast = sight ? ` past ${sight.en}` : '', itPast = sight ? ` passando per ${sight.it.replace(/^per /, '')}` : '';
  const itFrom = `da${itStart}`;
  return loop
    ? [`A ${size ? size + ' ' : ''}loop from ${start}${enSet}${enPast}.`, `${itArticle} ${itAdj}${itNoun} ${itFrom}${itSet}${itPast}.`]
    : [`A ${size ? size + ' ' : ''}${enNoun}${enSet}${enPast} to ${kind ? `${kind}, ` : ''}${dest}. Come back the same way.`,
      `${itArticle} ${itAdj}${itNoun}${itSet}${itPast} ${itTo}. Ritorno per la stessa via.`];
}

// "4.1 km to B, with about 202 m of climbing and 200 m of descent on the way out.
// Come back the same way, about 3 h 10 in all" is read as the older, shorter form.
// A walk that drops a good part of what it climbs is not called a climb.
function oneClimb(trail, table){
  const en = String(trail.tips || '').match(/^(Start at .+?: [\d.]+ km) (to .+?), with about ([\d,]+) m of (climbing|descent) and ([\d,]+) m of (?:climbing|descent) on the way out\. Come back the same way, (about [^.]+? in all, measured by ORMA\.)/);
  const it = en && String(table[trail.tips] || '').match(/^(Parti da.+?: [\d,]+ km) (fino .+?), con circa ([\d.]+) m di (?:salita|discesa) e [\d.]+ m di (?:salita|discesa) all’andata\. Poi ritorno per la stessa via, (circa [^.]+? in tutto, misurati da ORMA\.)/);
  if(!it) return [trail, table];
  const up = en[4] === 'climbing' && number(en[3]) >= 3 * number(en[5]);
  const tips = `${en[1]} and about ${en[3]} m ${up ? 'up' : 'down'} ${en[2]}, then the same way back, ${en[6]}${trail.tips.slice(en[0].length)}`;
  const itTips = `${it[1]} e circa ${it[3]} m di ${up ? 'salita' : 'discesa'} ${it[2]}, poi ritorno per la stessa via, ${it[4]}${table[trail.tips].slice(it[0].length)}`;
  return [{ ...trail, tips }, { ...table, [tips]: itTips }];
}

// Returns { plain } or { why } when the walk has to be written by hand.
function plainFor(trail, table){
  [trail, table] = oneClimb(trail, table);
  const usual = plainUsual(trail, table);
  if(usual.plain || (trail.about && trail.about.summary) || (trail.walkSteps && trail.walkSteps.length)) return usual;
  const free = plainFree(trail, text => table[text]);
  return free.plain ? free : usual.why === 'summary not a usual pattern' ? free : { why: `${usual.why}; ${free.why}` };
}

function plainUsual(trail, table){
  if(trail.about && trail.about.summary) return { why: 'written page (About card)' };
  if(trail.walkSteps && trail.walkSteps.length) return { why: 'written steps' };
  const guide = trail.routeNumberGuidance || {};
  const tr = text => table[text];
  const d = String(trail.desc || '').match(DESC);
  if(!d) return plainOsm(trail, tr) || plainPath(trail, tr) || { why: 'summary not a usual pattern' };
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

  // Start, signs, parking. A bus stop near the start keeps its own sentence.
  const bus = (String(guide.start || '').match(/ The bus stop “[^”]+” is about \d+ m away\./) || [''])[0], itBus = bus && (String(tr(guide.start) || '').match(/ La fermata (?:dell’autobus |del bus )?“[^”]+” [^.]+\./) || [''])[0];
  if(bus && !itBus) return { why: 'bus stop without Italian' };
  const startText = String(guide.start || '').replace(bus, '').replace('; there is a car park nearby.', '; there is a car park.').replace(/ The (yellow|red and white|white-red-white|yellow and white-red-white) waymarks start here\.$/, ' The $1 waymarks for the waymarked path start here.');
  const s = startText.match(/^Start at (.+?)(?: \(([^()]+)\))?, at about ([\d,]+) m(; there is a car park)?\. The (red and white|yellow and green|yellow and white-red-white|white-red-white|yellow|red-white-red) (?:signs|waymarks) for (?:the )?(?:waymarked path|CAI path|path)(?: (.+?))? start here\.$/)
    || startText.match(/^Start at (.+?)(?: \(([^()]+)\))?, at about ([\d,]+) m(; there is a car park)?\.()(?: Path (.+?)| The (?:waymarked )?path) starts here\. It is not waymarked: follow the line on the map\.$/)
    || startText.match(/^Start at (.+?)(?: \(([^()]+)\))?, at about ([\d,]+) m(; there is a car park)?\.()(?: (?:Waymarked|CAI) path (.+?)) starts here: look for its waymark, (.+?)\.$/);
  if(!s) return { why: 'start not a usual pattern' };
  const seq = String(guide.sequence || '');
  if(!(loop ? /^Follow the (?:signs for|waymarks).* (?:and )?round back to [^.]+\.(?: The waymarks run on past the start: the loop ends where you began\.| The last [\d,]+ m or so go back to the start along the same way you set out on\.)?$/ : /^Follow (?:the signs for .+?|the waymarks(?: past .+?)?|path \S+ on the map(?: past .+?)?) to .+\. (?:The path (?:climbs|drops|runs) .+? m\. )?Come back the same way\.$/).test(seq)) return { why: 'directions not a usual pattern' };
  const itStart = String(tr(guide.start) || '').match(/^Parti da(.+?)(?: \([^()]+\))?, a circa /);
  if(!itStart) return { why: 'no Italian for the start' };
  const [, , , , , colour, ref] = s;
  const itColour = { 'red and white': 'bianco-rossi', yellow: 'gialli', 'yellow and green': 'giallo-verdi', 'red-white-red': 'rosso-bianco-rossi', 'white-red-white': 'bianco-rosso-bianchi', 'yellow and white-red-white': 'gialli e bianco-rosso-bianchi' }[colour];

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
    const plain = warning(line, tr(line));
    if(!plain) return { why: `warning: ${line.slice(0, 60)}` };
    care.push(plain);
  }

  const total = number(d[7] || d[8] || 0);
  const summary = summarise({ start, dest, setting, places, itTo, itStart: itStart[1], loop, climb: number(climbText), total, down: slope.trim() === 'down' || upWord === 'down', shade: trail.shadeDescription });

  const tips = [[], []];
  const add = pair => { tips[0].push(pair[0]); tips[1].push(pair[1]); };
  // The page prints the walk's highest point; a figure that differs from it is left out.
  const highest = Math.max(...(trail.elevationProfile || []).map(p => p.elev));
  if(top && Math.abs(highest - number(top)) <= 5) add([`Go in summer or early autumn: the highest point is at about ${top} m, where snow stays late.`, `Vai d’estate o a inizio autunno: il punto più alto è a circa ${top.replace(',', '.')} m, dove la neve resta a lungo.`]);
  else if(top) add(['Go in summer or early autumn: snow stays late near the top.', 'Vai d’estate o a inizio autunno: in alto la neve resta a lungo.']);
  add(shade);
  if(lead) add(lead);

  const itFrom = `da${itStart[1]}`, itAt = `a${itStart[1]}`.replace(/^a (?=[AaÀ])/, 'ad ');
  const enRef = ref ? `for path ${ref}` : '', itRef = ref ? ` del sentiero ${ref}` : '';
  const enWay = places.length ? ` You pass ${list(places.map(p => p.en), 'and')}, then ${loop ? `come back round to ${start}` : `reach ${dest}`}.` : loop ? (colour ? ` They bring you back round to ${start}.` : ` It is a loop that ends back at ${start}.`) : '';
  const itWay = places.length ? ` Passi per ${list(places.map(p => p.it), 'e')}, poi ${loop ? `torni ${itAt}` : `arrivi ${itTo.replace(/^fino /, '')}`}.` : loop ? (colour ? ` Ti riportano ${itAt}.` : ` È un anello che torna ${itAt}.`) : '';
  const goal = !loop && !places.length;
  const past = / The waymarks run on past the start/.test(seq);
  const back = (seq.match(/ The last ([\d,]+) m or so go back/) || [])[1];
  const end = back ? [` For the last ${back} m or so you walk back the way you set out.`, ` Per gli ultimi ${back.replace(',', '.')} m circa torni sui tuoi passi.`] : ['', ''];
  const mark = s[7] && (String(tr(guide.start)).match(/cerca il suo segnavia, (.+?)\.$/) || [])[1];
  if(s[7] && !mark) return { why: 'waymarks without Italian' };
  // No signs on the ground, or a mark of its own, said plainly.
  const way = colour ? [`the ${colour} signs${enRef ? ' ' + enRef : ''}`, `i segnavia ${itColour}${itRef}`] : mark ? [`path ${ref}`, `il sentiero ${ref}`] : ['the line on the map', 'la linea sulla mappa'];
  const note = colour ? ['', ''] : mark ? [` Its waymark is ${s[7]}.`, ` Il suo segnavia: ${mark}.`] : [` ${ref ? `Path ${ref}` : 'The path'} has no signs on the ground.`, ` ${ref ? `Il sentiero ${ref}` : 'Il sentiero'} non ha segnavia sul terreno.`];
  const directions = [
    `Start at ${start} and follow ${way[0]}${goal ? ` to ${dest}` : ''}.${note[0]}${enWay}${end[0]}${loop ? (past ? ' The signs carry on past the start, so stop when you are back where you began.' : '') : ' Come back the same way.'}`,
    `Parti ${itFrom} e segui ${way[1]}${goal ? ` ${itTo}` : ''}.${note[1]}${itWay}${end[1]}${loop ? (past ? ' I segnavia proseguono oltre la partenza: fermati quando sei di nuovo al punto di inizio.' : '') : ' Torna per la stessa via.'}`,
  ];
  const itStartLine = String(tr(guide.start)).match(/^Parti da.+?, a circa [\d.]+ m(?:; c’è un parcheggio(?: (?:vicino|nelle vicinanze|qui vicino))?)?/);
  if(!itStartLine) return { why: 'no Italian for the start line' };
  const starts = [`${guide.start.match(/^Start at .+?, at about [\d,]+ m(?:; there is a car park(?: nearby)?)?/)[0]}.${bus}`, `${itStartLine[0]}.${itBus}`];
  const side = i => ({ summary: summary[i], tips: tips[i].join(' '), directions: directions[i], start: starts[i], care: care.map(c => c[i]) });
  return { plain: { en: side(0), it: side(1) } };
}

// The advice to start early is given once.
const early = pairs => pairs.some(x => /start early|walk early|early in the morning/.test(x[0]));
function shadeFor(trail, said){
  const shade = SHADE[trail.shadeDescription];
  if(!shade || !early(said) || !/start early/i.test(shade[0])) return shade;
  return /above the trees/.test(shade[0]) ? ['There is little shade, and much of the walk is above the trees.', 'C’è poca ombra e gran parte del percorso è sopra il limite del bosco.'] : ['There is little shade.', 'C’è poca ombra.'];
}
const warnings = (trail, tr) => {
  const care = [];
  for(const line of trail.surfaceHazards || []){
    const plain = warning(line, tr(line));
    if(!plain) return { why: `warning: ${line.slice(0, 60)}` };
    care.push(plain);
  }
  return { care };
};
const join = (...parts) => parts.filter(Boolean).join(' ');
const sidesOf = parts => i => ({ summary: parts.summary[i], tips: parts.tips[i], directions: parts.directions[i], start: parts.start[i], care: parts.care.map(c => c[i]) });
// Names the map gives to signposts and their numbers are not places to pass.
const noise = name => /[|]|^\d|^(?:Bivio|Incrocio|Junction)\b/i.test(name);

// A walk written freely keeps its own sentences, without the figures and the
// sources; the usual patterns come first.
// "3 km with 100 m of climb, 1 h 30 as the tourist office lists, Facile": all
// of it is already on the page. Anything else in the clause means it stays.
const NUM = '[\\d.,:½¼¾]*[\\d½¼¾]';
const PIECES = {
  en: [/ ?\((?:the (?:page|board)|it) (?:gives|lists|says) [^)]*\)/g, /,? (?:by|from|according to|at) (?:ORMA|the park|the board|the register)’s (?:own )?(?:estimate|measure|time|figures?|pace)/g,
    /,? (?:all )?as (?:the |an? )?[^,;:]+? (?:lists?|gives?|says?|publish(?:es)?|counts?|rates?|puts?)(?: it| them| the walk)?(?=,|$| \()/g, /,? (?:all |both )?(?:figures )?(?:as )?(?:ORMA )?measure[ds] (?:by ORMA|on (?:the )?[^,;:]+)/g,
    new RegExp(`(?:about |around |under |over |just over |just under |a little over |a little under |some )?${NUM} ?(?:km|m|h|min|minutes?|hours?)\\b(?: ?\\d+(?: ?min)?\\b)?|an hour(?: and a half)?`, 'g'),
    /,? ?as Asters, CEN 74 lists/g, /,? by the register(?:’s times)?/g, /\b(?:almost flat|flat|on the level|with hardly any climb|of walking|walking|at walking pace|on the waymarked route|an hour and a quarter|under an hour|level (?:Facile|Moyen|Difficile))\b/g,
    /\b(?:of (?:climb(?:ing)?|ascent)|there and back|out and back|one way|each way|in all|in total|up|down|round|loop|walk|measured|(?:and )?(?:then )?the same way back|with|and|a|an|about)\b/g],
  it: [/ ?\((?:la pagina|la scheda|l’ente|il portale) (?:indica|riporta|dà) [^)]*\)/g, /,? secondo (?:la|le|il|i|l’)(?: |(?<=’))?(?:stima|misura|misure|tempo|tempi|dati|Parco|parco|ente|scheda)(?: (?:di ORMA|del parco|del Parco|dell’ente|della scheda))?/g,
    /,? come (?:l[oae] |li )?(?:indicat?[oa]?|indicano|riporta(?:no)?|dà|pubblica|dice|conta|misurat[oiae]) [^,;:]+?(?=,|$| \()/g, /,? (?:tutti |tutto )?(?:dati )?(?:come )?misurat[oiae] (?:da ORMA|su[^,;:]+)/g,
    new RegExp(`(?:circa |meno di |poco (?:più|meno) di |oltre )?${NUM} ?(?:km|m|h|min|minuti|or[ae])\\b(?: ?\\d+(?: ?min)?\\b)?`, 'g'),
    /,? ?come indica Asters, CEN 74/g, /,? secondo (?:i tempi del |il )catasto/g, /(?:quasi )?(?:pianeggiante|in piano)|quasi senza dislivello|di cammino|a passo di camminata|sul percorso segnato|meno di un['’]ora|un['’]ora e un quarto|livello (?:Facile|Moyen|Difficile)/g,
    /(?<![\p{L}])(?:un’ora|e (?:mezza|un quarto|tre quarti)|di (?:dislivello|salita|discesa)|(?:tra )?andata e ritorno|(?:in|di) sola andata|in tutto|in totale|in salita|in discesa|misurati|un giro ad anello di|un anello di|un giro di|ad anello|anello di|(?:e |poi )?ritorno per la stessa via|con|e|un|circa)(?![\p{L}])/gu],
};
const GRADES = /^(?:rated |classed |graded |grado |difficoltà |livello |classificato )?(?:Très facile|Très Facile|Facile|Moyen|Moyenne|Assez difficile|Difficile|Easy|Moderate|Medium|easy|medium|moderate|facile|medio|media|(?:blue|green|red) grade|grade (?:blue|green|red)|grado (?:blu|verde|rosso)|(?:blu|verde|rosso)|grade E|E)$/;
// What is left of the clause once figures and sources are taken out.
const leftover = (text, lang) => PIECES[lang].reduce((x, re) => x.replace(re, ' '), text).replace(/[\s,()]+/g, ' ').trim();
function dropFigures(text, lang, known = ''){
  text = text.trim();
  const parts = text.split(/(?<=[.!?])(?: )(?=[\p{Lu}“\d])/u), out = [];
  for(let part of parts){
    const end = part.slice(-1), body = part.slice(0, -1), at = body.search(/(?:^|: )(?:an? |about |circa |un )?(?:(?:anello|giro) di (?:circa )?)?[\d.,]+ km\b/);
    if(at < 0){ out.push(part); continue; }
    const cut = body.slice(at).replace(/^: /, '');
    const left = leftover(cut, lang);
    // "3.2 km and about 400 m up to Capo d’Arno, then the same way back": the
    // summary and the directions name the place already.
    const named = /^(?:to|the|up|past|on|over|along|across|through|downhill|fino|lungo|oltre|su|sul|sulla|per|nella|nel|giù|sulle|sul)\b/.test(left) && /same way back|there and back|stessa via|andata e ritorno|back up the same/.test(cut) && !/\blead|muzzle|guinzaglio|museruola|clos|chius|dogs?\b|\bcan[ei]\b/i.test(left)
      && (lang === 'it' || (left.match(/\p{Lu}[\p{L}’'-]+/gu) || []).every(w => known.includes(w)));
    if(left && !named && !GRADES.test(left)) return null;
    if(at > 0) out.push(body.slice(0, at) + end);
  }
  return out.join(' ');
}

const BOARD = '(?:the (?:board|page|park|Département|tourist office|portal|commune|description)|CAI Sampierdarena)';
const ENTE = '(?:l’ente(?: turistico)?|la scheda|la pagina|il parco|il Parco|il Département|l’ufficio del turismo|il portale|l’APT|il comune|la descrizione|il CAI Sampierdarena)';
// `given` holds a summary written by hand; the tips and warnings are still worked out.
function plainFree(trail, tr, given){
  const why = text => ({ why: text });
  const words = [[given ? given.en : trail.desc, 'en'], [given ? given.it : tr(trail.desc), 'it'], [trail.tips, 'en'], [tr(trail.tips), 'it']];
  if(words.some(([text]) => !text)) return why('summary not a usual pattern');
  const cut = words.map(([text, lang]) => dropFigures(text, lang, `${trail.desc} ${(trail.routeNumberGuidance || {}).sequence || ''}`));
  if(cut.some(text => !text)) return why('summary not a usual pattern: figures');
  let [en, it, enTips, itTips] = cut;
  const both = (a, b, x, y) => { const p = en.replace(a, x), q = it.replace(b, y); if(p !== en && q !== it){ en = p; it = q; } };
  // The way back is a sentence of its own.
  if(/^An? (?:[a-z-]+,? )*there-and-back (?:from|on|in|above|along|through|to|up)/.test(en)){ en = en.replace('there-and-back', 'walk'); it = it.replace(/^(?:Un[a’]? ?)?((?:breve |lung[oa] |facile |tranquill[oa] |bell[oa] )?)(?:(?:percorso|escursione|camminata|passeggiata) (?:di |in )?)?andata e ritorno/i, (m, how) => `Una ${how.replace(/o $/, 'a ')}camminata`).replace(/^(Una (?:\S+ )?camminata) (estiv|ombreggiat|tranquill|panoramic|invernal)o /, '$1 $2a '); }
  if(/^(?:The )?(?:[Ww]aymarked|CAI|SAT|Alpenverein|Park) path/.test(en) || /^The path /.test(en)){ en = en.replace(/^(?:The )?(?:(?:[Ww]aymarked|CAI|SAT|Alpenverein|Park) )?path(?: [A-Z]*\d\S*)? from /, 'A walk from '); it = it.replace(/^Il sentiero(?: (?:segnato|segnalato|CAI|SAT))?(?: [A-Z]*\d\S*)?(?: del Parco)? (?=da)/, 'Una camminata '); }
  if(/^(?:Waymarked |CAI |SAT |The )?[Pp]ath \S+, a (?:signed |waymarked )?loop /.test(en)){ en = en.replace(/^.+?, a (?:signed |waymarked )?loop /, 'A signed loop '); it = it.replace(/^Il sentiero \S+, un anello(?: segna(?:la)?to)? /, 'Un anello segnalato '); }
  en = en.replace(/\b(?:CAI|SAT) (path|route)/g, '$1'); it = it.replace(/\b(sentiero|itinerario) (?:CAI|SAT)\b/g, '$1'); itTips = itTips.replace(/\b(sentiero|itinerario) (?:CAI|SAT)\b/g, '$1').replace(/, come consiglia il sito\b/g, ''); enTips = enTips.replace(/\b(?:CAI|SAT) (path|route)/g, '$1').replace(/\bwaymarked\b/g, 'signed'); en = en.replace(/\b(blue|red|yellow)-waymarked\b/g, '$1-signed').replace(/\bwaymarked (?=Kreuzweg)/g, 'signed ');
  en = en.replace(/\bwaymarked (loop|path|trail|track|route|walk|round)/g, 'signed $1'); it = it.replace(/\bsegnat([oa])(?= )/g, 'segnalat$1');
  both(/,? (?:and|then) (?:back|return)(?: down| up)? (?:the same way|on the same path|by the same (?:way|path|road))\./, /[,;] (?:e |poi |con |si |e si )?(?:ritorno|torna)(?: in salita| in discesa)? (?:per|sulla|dalla|lungo) (?:la stessa (?:via|strada)|lo stesso (?:sentiero|percorso))\./, '. Come back the same way.', '. Ritorno per la stessa via.');
  // The figures said "there and back"; the reader still needs to know.
  if(!given && / km(?: \S+){0,6}? there and back|there-and-back/.test(trail.desc) && !/same way|same path|same track|same road|and back\b|, back\b/.test(en)){ en += ' Come back the same way.'; it += ' Ritorno per la stessa via.'; }
  const long = text => text.split(/(?<=[.!?]) /).some(x => x.trim().split(/\s+/).length > 28);
  if(!given && (long(en) || long(it))) both(/, (?:and )?(?:then )?back (?=(?:by|down|past|along|through|over|on|across|up|beside|under|via)\b)(?!the same)/, /, (?:e |poi |con )?ritorno (?=(?:per|oltre|lungo|da|dal|dalla|dai|dalle|dall’|tra|su|sul|sulla|giù|in|nel|nei|attraverso|accanto|sotto|passando|costeggiando)(?: |(?<=’)))/, '. You come back ', '. Torni ');
  if(long(en) || long(it)) both(/, with ((?:[a-z]+ ){0,2})(views? (?:(?!,? (?:and |then )?back\b)[^.])+)\./, /, con ((?:[a-z]+ )?)((?:vist[ae]|vedut[ae]|panoram[ai]) (?:(?!,? (?:e |con )?ritorno\b)[^.])+)\./, (m, how, view) => /^views/.test(view) ? `. There are ${how}${view}.` : `. There is ${how.replace(/^an? /, '').replace(/^/, 'a ')}${view}.`, (m, how, view) => /^(?:viste|vedute|panorami)/.test(view) ? `. Ci sono ${how}${view}.` : `. C’è ${how.replace(/^un[ao]? /, '')}${view}.`);
  // A long tip breaks at its colon or semicolon.
  const halve = text => text.split(/(?<=[.!?]) (?=[\p{Lu}“\d])/u).map(x => x.split(/\s+/).length > 28 ? x.replace(/(?:; |: )(\p{Ll})/u, (m, c) => `. ${c.toUpperCase()}`) : x).join(' ');
  enTips = halve(enTips); itTips = halve(itTips);
  const tidy = (text, rows) => rows.reduce((x, [a, b]) => x.replace(a, b), text);
  const MONTH = '((?:(?:early|late|mid) )?[A-Z][a-z]+)', MESE = '(d[a-z]+(?:’| )(?:(?:inizio|fine|metà) )?[a-z]+)';
  [en, enTips] = [en, enTips].map(x => tidy(x, [[new RegExp(`,? as ${BOARD} (?:suggests|advises|says|asks|warns|notes|recommends)(?=[,.;:])`, 'g'), ''],
    [new RegExp(`(^|[.] )The board (?:lists it|recommends it|recommends|suggests|advises) (?:from )?${MONTH} to ${MONTH}\\.`, 'g'), '$1Go between $2 and $3.'], [new RegExp(`(^|[.] )The Département advises ${MONTH} to ${MONTH}\\.`, 'g'), '$1Go between $2 and $3.'],
    [new RegExp(`(^|[.] )The board’s best season is ${MONTH} to ${MONTH}\\.`, 'g'), '$1Best between $2 and $3.'], [/(^|[.] )The Département gives it for the whole year\./, '$1Good all year.']]));
  [it, itTips] = [it, itTips].map(x => tidy(x, [[new RegExp(`,? come (?:suggerisc|consigli|dic|chied|avvert|ricord|raccomand|indic|segnal)(?:e|a|ono|ano) ${ENTE}(?=[,.;:])`, 'g'), ''],
    [new RegExp(`(^|[.] )(?:L’ente(?: turistico)?|L’APT|Il portale|La scheda|Il Département) (?:l[oa] )?(?:indica|consiglia) (?:di andare )?${MESE} (ad? [a-z ]+)\\.`, 'g'), '$1Vai $2 $3.'],
    [new RegExp(`(^|[.] )La stagione migliore secondo (?:l’ente(?: turistico)?|la scheda|il portale|l’APT) va ${MESE} (ad? [a-z ]+)\\.`, 'g'), '$1Meglio $2 $3.'], [/(^|[.] )Il Département l[oa] indica per tutto l’anno\./, '$1Va bene tutto l’anno.']]));
  const usual = [['Part shaded, part open.', 'Some of the walk is in the shade and some is open.', 'In parte all’ombra, in parte scoperto.', 'Il percorso è in parte all’ombra e in parte scoperto.'],
    ['Mostly shaded, so it suits warm days.', 'Most of the walk is in the shade, so it suits warm days.', 'Per lo più all’ombra, quindi va bene nelle giornate calde.', 'Il percorso è per lo più all’ombra, quindi va bene nelle giornate calde.'],
    ['The slopes are open: start early on hot days.', 'There is little shade, so start early on hot days.', 'I pendii sono aperti: nelle giornate calde parti presto.', 'C’è poca ombra: nelle giornate calde parti presto.'],
    [/The top is at about ([\d,]+) m, where snow lies late: a walk for summer and early autumn\./, 'Go in summer or early autumn: the highest point is at about $1 m, where snow stays late.', /Il punto più alto è a circa ([\d.]+) m, dove la neve resta a lungo: una camminata per l’estate e l’inizio dell’autunno\./, 'Vai d’estate o a inizio autunno: il punto più alto è a circa $1 m, dove la neve resta a lungo.']];
  for(const [a, x, b, y] of usual){ const p = enTips.replace(a, x), q = itTips.replace(b, y); if(p !== enTips && q !== itTips){ enTips = p; itTips = q; } }
  const plain = { en: { summary: en, tips: enTips }, it: { summary: it, tips: itTips } };
  // The warnings go plain too when every one of them can.
  const { care } = warnings(trail, tr);
  if(care) ['en', 'it'].forEach((lang, i) => { plain[lang].care = care.map(c => c[i]); });
  const bad = require('./check-trail-wording.js').problems(trail, plain);
  if(bad.length && care){
    for(const lang of ['en', 'it']) delete plain[lang].care;
    const again = require('./check-trail-wording.js').problems(trail, plain);
    return again.length ? why(`free text: ${again[0].slice(0, 110)}`) : { plain };
  }
  return bad.length ? why(`free text: ${bad[0].slice(0, 110)}`) : { plain };
}

// "Path 142 from Azzano to Foce del Giardino, through the woods and open slopes
// of the Alta Versilia: ..." and "A loop on path 242 from Biscaccia, ...".
function plainOsm(trail, tr){
  const d = String(trail.desc).match(/^(?:(A loop on)|(?:The )?)\s?(?:(?:[Ww]aymarked )?[Pp]ath(?: .+?)?|the waymarked path) from (.+?)(?: to (.+?))?, through the woods and open slopes of (.+?): ([\d.]+) km (?:there and back )?with ([\d,]+) m of climb, about [^.:]+\.$/);
  if(!d) return null;
  const loop = Boolean(d[1]), [, , start, dest, area, km, climb] = d;
  if(loop === Boolean(dest)) return null;
  const itDesc = tr(trail.desc), guide = trail.routeNumberGuidance || {};
  const itArea = String(itDesc || '').match(/, tra i boschi e i pendii aperti (.+?): [\d.,]+ km/);
  const itStart = String(tr(guide.start) || '').match(/^Parti da(.+?)\. (?=Il sentiero|È |L’anello)/);
  if(!itArea || !itStart) return { why: 'no Italian for the summary' };

  const seq = String(guide.sequence || '').match(/^Follow (?:the waymarks of )?(?:(?:the waymarked )?path)(?: (?!round |past |to |on the )(\S+(?: \S+)*?))?( on the map)?(?: past (.+?))?(?: round the loop and back to (.+?)| to (.+?))\.(?: Come back the same way\.)?(?: ((?:The last|The waymarks) .+))?$/);
  if(!seq || (loop ? !seq[4] : !seq[5])) return { why: 'directions not a usual pattern' };
  const itSeq = String(tr(guide.sequence) || '');
  const itPlaces = seq[3] ? (itSeq.match(/,? passando (?:per )?(.+?),? (?:lungo tutto l’anello|fino )/) || [])[1] : '';
  const itTo = loop ? '' : (itSeq.match(/ (fino (?:a|ad|al|allo|alla|all’|all'|ai|agli|alle)(?: |(?<=[’'])).+?)\. Torna per la stessa via\./) || [])[1];
  if(!loop && !itTo) return { why: 'Italian destination not found' };
  const enNames = seq[3] ? splitList(seq[3], 'and') : [], itNames = itPlaces ? splitList(itPlaces, 'e') : [];
  if(enNames.length !== itNames.length) return { why: 'place lists differ between English and Italian' };
  const places = dedupe(enNames.map((en, i) => ({ en, it: itNames[i] })), start, dest || start).filter(p => !noise(p.en));
  let tail = ['', ''];
  if(seq[6]){
    const itTail = itSeq.match(/(?:Torna per la stessa via\.|fino a tornare .+?\.) ((?:Gli ultimi|I segnavia) .+)$/);
    if(!itTail) return { why: 'end of the directions without Italian' };
    tail = [seq[6], itTail[1]];
    if(/^The waymarks run on past the start: the loop ends where you began\.$/.test(seq[6])) tail = ['The signs carry on past the start, so stop when you are back where you began.', 'I segnavia proseguono oltre la partenza: fermati quando sei di nuovo al punto di inizio.'];
  }

  // The waymarks: colours, a sign of their own, or none.
  const signs = String(guide.start).replace(/^Start at .+?\. (?=(?:Path|The waymarked path)\b)/, '');
  const itSigns = String(tr(guide.start)).slice(itStart[0].length);
  const ref = seq[1] && seq[1] !== 'the' ? seq[1] : '';
  const enPath = ref ? `path ${ref}` : 'the path', itPath = ref ? `il sentiero ${ref}` : 'il sentiero';
  const doubt = / The marks may not all be painted yet, so follow the line on the map as well\.$/.test(signs) ? [' The marks may not all be painted yet, so follow the line on the map as well.', ` ${(itSigns.match(/[^.]+\.$/) || [''])[0].trim()}`] : ['', ''];
  let m, way;
  if((m = signs.match(/^.+? starts here: follow its (red and white|white and red|yellow|red and yellow) waymarks\.$/)) && !itSigns.includes('?')){
    const itColour = (itSigns.match(/segui i suoi segnavia (.+?)\.$/) || [])[1];
    if(!itColour) return { why: 'waymarks without Italian' };
    way = { en: to => `follow the ${m[1]} signs${ref ? ` for path ${ref}` : ''}${to}.`, it: to => `segui i segnavia ${itColour}${ref ? ` del sentiero ${ref}` : ''}${to}.` };
  } else if((m = signs.match(/^.+? starts here: (?:look for its waymark, (.+?)|follow its (.+?) waymarks)\.(?: The marks may not all be painted yet, so follow the line on the map as well\.)?$/))){
    const itMark = (itSigns.match(/(?:cerca il suo segnavia, |segui i suoi segnavia )(.+?)\.(?: |$)/) || [])[1];
    if(!itMark) return { why: 'waymarks without Italian' };
    way = m[1]
      ? { en: to => `follow ${enPath}${to}. Its waymark is ${m[1]}.${doubt[0]}`, it: to => `segui ${itPath}${to}. Il suo segnavia: ${itMark}.${doubt[1]}` }
      : { en: to => `follow the ${m[2]} waymarks${ref ? ` of path ${ref}` : ''}${to}.${doubt[0]}`, it: to => `segui i segnavia ${itMark}${ref ? ` del sentiero ${ref}` : ''}${to}.${doubt[1]}` };
  } else if((m = signs.match(/^.+? starts here\. It is (probably )?not waymarked: follow the line on the map\.$/))){
    way = { en: to => `follow the line on the map${to}. ${ref ? `Path ${ref}` : 'The path'} ${m[1] ? 'probably has no signs' : 'has no signs'} on the ground.`,
      it: to => `segui la linea sulla mappa${to}. ${ref ? `Il sentiero ${ref}` : 'Il sentiero'} ${m[1] ? 'probabilmente non ha segnavia' : 'non ha segnavia'} sul terreno.` };
  } else return { why: 'start not a usual pattern' };

  const tips = String(trail.tips).match(/^Start at .+?: (?:[\d.]+ km and about [\d,]+ m (up|down) to .+?, then the same way back|[\d.]+ km (?:each way )?to .+?, then the same way back|the loop is [\d.]+ km with about [\d,]+ m of climb), about [^.]+?, measured by ORMA\.(?: (.+))?$/);
  if(!tips) return { why: 'good to know not a usual pattern' };
  const when = tips[2] ? WHEN[tips[2]] : ['', ''];
  if(!when) return { why: 'extra sentence in good to know' };
  const { care, why } = warnings(trail, tr);
  if(why) return { why };
  const shade = shadeFor(trail, [when, ...care]);
  if(!shade) return { why: 'shade not a usual pattern' };

  const itFrom = `da${itStart[1]}`, itAt = `a${itStart[1]}`.replace(/^a (?=[AaÀ])/, 'ad ');
  const summary = summarise({ start, dest, setting: [`through the woods and open slopes of ${area}`, `tra i boschi e i pendii aperti ${itArea[1]}`], places, itTo, itStart: itStart[1], loop, climb: number(climb), total: number(km), down: tips[1] === 'down' || !tips[1], shade: trail.shadeDescription });
  const direct = !loop && !places.length;
  const go = i => {
    if(direct) return i ? ` ${itTo}` : ` to ${dest}`;
    if(loop && !places.length) return i ? ' lungo tutto l’anello, fino a tornare alla partenza' : ' round the loop, back to the start';
    return '';
  };
  const pass = i => !places.length ? '' : i
    ? `Passi per ${list(places.map(p => p.it), 'e')}, poi ${loop ? `torni ${itAt}` : `arrivi ${itTo.replace(/^fino /, '')}`}.`
    : `You pass ${list(places.map(p => p.en), 'and')}, then ${loop ? `come back round to ${start}` : `reach ${dest}`}.`;
  return { plain: (side => ({ en: side(0), it: side(1) }))(sidesOf({
    summary, care, start: [`Start at ${start}.`, `Parti ${itFrom}.`],
    tips: [join(when[0], shade[0]), join(when[1], shade[1])],
    directions: [join(`Start at ${start} and ${way.en(go(0))}`, pass(0), loop ? '' : 'Come back the same way.', tail[0]), join(`Parti ${itFrom} e ${way.it(go(1))}`, pass(1), loop ? '' : 'Torna per la stessa via.', tail[1])],
  })) };
}

// "CAI path 577 from A through the woods, past B, to C at about 1,044 m: ..."
// and "Path 38, a loop from A through woods and clearings: ...".
function plainPath(trail, tr){
  const d = String(trail.desc).match(/^(?:The “.+?” trail|(?:[^,]+? )?[Pp]ath [^,]+?)(, a loop)? from (.+?) (through the woods|through woods and clearings|through woods and open meadows|over open pastures and slopes|over open ground)(?:, past (.+?),)?(?: to (.+?) at about [\d,]+ m)?: ([\d.]+) km (?:there and back )?with ([\d,]+) m of climb, about [^:]+\.$/);
  if(!d) return null;
  const loop = Boolean(d[1]), [, , start, setting, , dest, km, climb] = d;
  if(loop === Boolean(dest)) return null;
  if(!/\p{L}/u.test(start)) return { why: 'the start has no name' };
  const guide = trail.routeNumberGuidance || {}, itDesc = String(tr(trail.desc) || '');
  const itTo = loop ? '' : (itDesc.match(/ (fino (?:a|ad|al|allo|alla|all’|all'|ai|agli|alle)(?: |(?<=[’'])).+?) a circa [\d.]+ m: /) || [])[1];
  if(!loop && !itTo) return { why: 'Italian destination not found' };

  const s = String(guide.start || '').match(/^Start at (.+?) \(about ([\d,]+) m\), where .+? begins( by the road; park with care where parking is allowed)?\.$/);
  const itStart = String(tr(guide.start) || '').match(/^Parti da(.+?) \(circa [\d.]+ m\), dove /);
  if(!s || !itStart) return { why: 'start not a usual pattern' };
  const seq = String(guide.sequence || '').match(/^Follow the (?:(red and white|red-white-red|yellow|[a-z]+ and [a-z]+)|waymark) signs for (.+?) (?:towards .+?|round the loop)\. (?:On the way the path passes (.+? km)\. )?(?:It reaches .+? \(about [\d,]+ m\) after ([\d.]+) km\. Come back the same way\.|The path comes back round to .+? after [\d.]+ km\.)(?: (The .+))?$/);
  const itSeq = String(tr(guide.sequence) || '').match(/^Segui i segnavia (?:(.+?) )?del (.+?) (?:in direzione .+?|lungo l’anello)\. (?:Lungo il percorso il sentiero passa per (.+? km)\. )?(?:Arriva .+? \(circa [\d.]+ m\) dopo ([\d,]+) km\. Torna per la stessa via\.|Il sentiero torna .+? dopo [\d,]+ km\.)(?: (.+))?$/);
  if(!seq || !itSeq || Boolean(seq[3]) !== Boolean(itSeq[3]) || Boolean(seq[5]) !== Boolean(itSeq[5])) return { why: 'directions not a usual pattern' };
  if(seq[5] && (SURVEY.test(seq[5]) || SURVEY.test(itSeq[5]))) return { why: 'survey words at the end of the directions' };
  // "Colle Acquare after about 2.8 km and Monte Osero (1,300 m) after about 4 km"
  const stops = (text, and) => !text ? [] : text.split(new RegExp(`(?<= km)(?:, | ${and} )`)).map(x => x.replace(/ \([\d.,]+ m\)/, ''));
  const en = stops(seq[3], 'and'), it = stops(itSeq[3], 'e');
  if(en.length !== it.length) return { why: 'place lists differ between English and Italian' };
  const name = x => x.replace(/ (?:after about|dopo circa) [\d.,]+ km$/, '');
  const places = en.map((x, i) => ({ en: name(x), it: name(it[i]), enAt: x, itAt: it[i] })).filter(p => !noise(p.en) && ![fold(start), fold(dest || start)].includes(fold(p.en)));

  if(!/^Start at .+?: (?:[\d.]+ km and about [\d,]+ m of climbing to .+?, then the same way back|the loop is [\d.]+ km with about [\d,]+ m of climbing), about [^.]+?, measured by ORMA\.$/.test(trail.tips)) return { why: 'good to know not a usual pattern' };
  const { care, why } = warnings(trail, tr);
  if(why) return { why };
  const shade = shadeFor(trail, care);
  if(!shade) return { why: 'shade not a usual pattern' };

  const colour = seq[1] ? `${seq[1]} ` : '', itColour = seq[1] ? `${itSeq[1]} ` : '';
  const enRef = seq[2].replace(/^(?:CAI|SAT|Alpenverein|AVS) path/, 'path'), itRef = itSeq[2].replace(/^sentiero (?:CAI|SAT|Alpenverein|AVS) /, 'sentiero ');
  const itFrom = `da${itStart[1]}`, itAt = `a${itStart[1]}`.replace(/^a (?=[AaÀ])/, 'ad ');
  const place = s[1];
  const enTo = loop ? 'round the loop, back to the start' : `to ${dest}`, itGo = loop ? 'lungo tutto l’anello, fino a tornare alla partenza' : itTo;
  const pass = i => !places.length ? '' : i
    ? `Passi per ${list(places.map((p, n) => n ? p.itAt : p.itAt.replace(/^per /, '')), 'e')}, poi ${loop ? 'torni alla partenza' : `arrivi ${itTo.replace(/^fino /, '')} dopo ${itSeq[4]} km`}.`
    : `You pass ${list(places.map(p => p.enAt), 'and')}, then ${loop ? 'come back round to the start' : `reach ${dest} after ${seq[4]} km`}.`;
  const summary = summarise({ start, dest, setting, places, itTo, itStart: (itDesc.match(/, un anello da(.+?) (?:nel bosco|tra boschi|su pascoli|in terreno|su terreno|all’aperto|su pendii)/) || itStart)[1], loop, climb: number(climb), total: number(km), down: false, shade: trail.shadeDescription });
  return { plain: (side => ({ en: side(0), it: side(1) }))(sidesOf({
    summary, care, tips: shade,
    start: [`Start at ${place}, at about ${s[2]} m${s[3] ? ', by the road. Park only where it is allowed.' : '.'}`, `Parti ${itFrom}, a circa ${s[2].replace(',', '.')} m${s[3] ? ', vicino alla strada. Parcheggia solo dove è consentito.' : '.'}`],
    directions: [join(`Start at ${place} and follow the ${colour}signs for ${enRef}${places.length ? '' : ` ${enTo}`}.`, pass(0), loop ? '' : 'Come back the same way.', seq[5]), join(`Parti ${itFrom} e segui i segnavia ${itColour}del ${itRef}${places.length ? '' : ` ${itGo}`}.`, pass(1), loop ? '' : 'Torna per la stessa via.', itSeq[5])],
  })) };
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

// A walk nobody has rewritten yet keeps its sentences, with the hiking grades
// said in words. A sentence that cannot be turned in both languages stays.
// "Start in the centre of Vigo, the tourist board's start." -> who named it is not news.
const KEEPER = '(?:tourist |local |official |park |province |department )*(?:board|office|sheet|page|portal|park|authority|association|department|register|route description|guide|consortium|commune)';
const START_EN = [new RegExp(`[,;] the ${KEEPER}[’']s (?:own )?(?:start(?: and finish)?|point for the route)(?=[.,;:])`, 'g'), new RegExp(`[,;] the start the ${KEEPER} (?:gives|publishes|names|lists)(?=[.,;])`, 'g'), new RegExp(`, (?:where|as) the ${KEEPER} (?:starts the walk|says|gives)(?=[.,;:])`, 'g')];
const START_IT = [/[,;:] (?:è )?(?:la )?(?:punto di )?partenza (?:e (?:l[’'])?arrivo )?(?:ufficiale|(?:indicata |pubblicata |scelta )?d(?:al|alla|all[’']|el|ella|ell[’'])\s?(?:pagina|portale|scheda|ente|ufficio|parco|sito|APT|consorzio|catasto|associazione|dipartimento|provincia|autorità|guida|comune)(?: (?:ufficiale|turistico|turistica|del turismo|del parco|provinciale|locale|di soggiorno))*)(?=[.,;:])/gi, /, (?:dove|come) (?:l[’']|il |la )(?:ente|portale|scheda|APT|ufficio)(?: (?:turistico|ufficiale|del turismo))? (?:fa partire (?:l[’']escursione|il percorso|la camminata|la passeggiata|il giro)|indica|dice)(?=[.,;])/gi, /, come (?:indica|consiglia|dice) (?:l[’']|il |la )(?:ente|portale|scheda|APT|ufficio)(?: (?:turistico|ufficiale|del turismo|del percorso))*(?=[.,;:])/gi, /, partenza e arrivo indicati d(?:all[’']|al |alla )(?:ente turistico|scheda ufficiale|ente|portale)(?=[.,;])/gi];
function plainStart(en, it){
  const cut = (text, rows) => rows.reduce((x, re) => x.replace(re, ''), text);
  const a = cut(en || '', START_EN), b = cut(it || '', START_IT);
  return a !== en && b !== it && !/\b[Tt]he (?:tourist )?board\b|register/.test(a) && !/l[’']ente|la scheda|il portale/i.test(b) ? [a, b] : null;
}

function gradesOnly(trail){
  const { say, GRADE } = require('./plain-grade.js');
  const about = trail.about || {}, text = x => (typeof x === 'string' ? x : x && x.text);
  const lines = [about.summary, ...(about.rows || []).map(text), ...(about.dog || []).map(text), ...(trail.walkSteps || []).map(text), ...(trail.surfaceHazards || [])]
    .filter(line => typeof line === 'string' && GRADE.test(line));
  const start = String((trail.routeNumberGuidance || {}).start || ''), named = START_EN.some(re => start.search(re) >= 0);
  if(!lines.length && !named) return null;
  const itTable = require('./trail-text-it.js').readTable(trail.id), table = { en: {}, it: {} };
  const begin = named && plainStart(start, itTable[start]);
  if(begin){ table.en[start] = begin[0]; table.it[start] = begin[1]; }
  for(const line of lines){
    const pair = hazard(line) || [say(line, 'en'), itTable[line] && say(itTable[line], 'it')];
    if(pair[0] && pair[1]){ table.en[line] = pair[0]; table.it[line] = pair[1]; }
  }
  return Object.keys(table.en).length ? table : null;
}

// What the pages look up: the record's own sentence -> the words shown for it.
// The start has a line of its own on every page, so the directions leave it out.
// Takes "as the board warns", "SAT path 602" and the like out of the lines a page
// with an About card shows, on top of whatever the table already changes.
function plainTable(trail, all = storedPlain()){
  const table = wordingTable(trail, all);
  if(!trail.about) return table;
  const { source } = require('./plain-source.js');
  const text = x => (typeof x === 'string' ? x : x && x.text), out = table || { en: {}, it: {} };
  const { about } = trail, guide = trail.routeNumberGuidance || {};
  const itTable = require('./trail-text-it.js').readTable(trail.id);
  for(const line of [guide.start, guide.sequence, ...[about.rows, about.dog, trail.walkSteps, trail.surfaceHazards].flatMap(list => (list || []).map(text))]){
    if(typeof line !== 'string' || !line) continue;
    const pair = source(out.en[line] ?? line, out.it[line] ?? itTable[line]);
    if(pair){ out.en[line] = pair[0]; out.it[line] = pair[1]; }
    // A line that opened with "T2" now opens with the next word.
    if(/^\p{Lu}/u.test(line) && out.en[line]) out.en[line] = out.en[line].replace(/^\p{Ll}/u, c => c.toUpperCase());
  }
  return Object.keys(out.en).length ? out : table;
}
function wordingTable(trail, all){
  const plain = all[trail.id];
  if(!plain) return gradesOnly(trail);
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
    if(p.care && (trail.surfaceHazards || []).length === p.care.length) trail.surfaceHazards.forEach((line, i) => put(line, p.care[i]));
    if(p.directions && guide.sequence && !(trail.walkSteps && trail.walkSteps.length)){
      put(guide.sequence, p.directions
        .replace(/^Start at .+? and follow (?=the |path |purple )/, 'Follow ')
        .replace(/^Parti da.+? e segui (?=i |il |la )/, 'Segui '));
      // The turns say the directions again ("signs at A; B; C; back the same way").
      put(guide.switches, '');
      if(p.start) put(guide.start, p.start);
    }
  }
  // A hand-written text may cover the summary alone; the rest still loses its grades.
  if(!plain.en.care){
    const rest = gradesOnly(trail);
    if(rest) for(const lang of ['en', 'it']) table[lang] = { ...rest[lang], ...table[lang] };
  }
  // "Barmasc, Ayas, where waymarked path 2A starts": the signs are in the directions.
  const label = trail.startPoint && trail.startPoint.label, place = String(label || '').match(/^(.+), (?:where (?:the )?(?:waymarked |CAI |SAT |Alpenverein )?(?:path|“.+” trail) .*?(?:starts|begins)|where the waymarked path starts|the register’s start)$/);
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

module.exports = { plainStart, plainFree, leftover, GRADES, gradesOnly, plainFor, plainTable, storedPlain, sourceMark, hazard, SHARES, fold, regionOf, OUT };
if(require.main === module) main(process.argv.slice(2));

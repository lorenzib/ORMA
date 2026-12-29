#!/usr/bin/env node
'use strict';

// Holds every walk's plain wording to docs/editorial/trail-wording.md, and
// compares it with the walk's own record: no figure, name, warning or dog rule
// may appear, change or vanish.
//
//   node scripts/check-trail-wording.js [region]

const fs = require('fs');
const path = require('path');
const { OUT, SHARES, regionOf } = require('./plain-wording.js');

const JARGON = {
  en: /\bOSM\b|OpenStreetMap|[Mm]easured by ORMA|\b[Tt]he board\b|(?<![Pp]ath )\bT[1-6]\b|\bgrade [TE]\b|waymarked|Alpenverein path|CAI path|SAT path|sure feet needed|\blists?\b.*\b(?:km|hours?)\b/,
  it: /\bOSM\b|OpenStreetMap|[Mm]isurat[ioae] da ORMA|\b[Ll]a scheda\b|(?<!entiero )\bT[1-6]\b|\bgrado [TE]\b/,
};
// The page shows distance, time and climb already.
const REPEATS = {
  en: /\d+ h\b|\b\d+ m of (?:climb|ascent)|km (?:there and back|round|in all)|m (?:up|down) to\b/,
  it: /\d+ h\b|\d+ m di (?:dislivello|salita)|km (?:andata e ritorno|in tutto)/,
};
// Words a warning may not lose, and what carries them in Italian.
const KEEP = [[/\bshort lead\b/i, /\bshort lead\b/i, /guinzaglio corto/i], [/\bleads?\b/i, /\bleads?\b/i, /guinzaglio/i], [/\bmuzzle/i, /\bmuzzle/i, /museruola/i],
  [/\bclosed\b|\bbann?ed\b|\bban\b/i, /\bclosed\b|\bbann?ed\b|\bban\b|not allowed/i, /chius|viet/i], [/guard dogs?/i, /guard dogs?/i, /cani da guardia/i], [/\bcalves\b/i, /\bcalves\b/i, /vitelli/i]];

const sentences = text => String(text).replace(/\b(Cap|St|Ste|Sta|\p{Lu})\. ?(?=\p{L})/gu, '$1 ').match(/[^.!?]+(?:\.\d[^.!?]*)*[.!?]+/g) || [text];
// Italian writes centuries in letters: "XII secolo", "del Seicento".
const figures = (text, lang) => (String(text).replace(/\b\d+th-century\b/g, '').match(/\d+(?:[.,]\d+)*/g) || []).map(n => (lang === 'it' ? n.replace(/\.(?=\d{3}\b)/g, '').replace(',', '.') : n.replace(/,(?=\d{3}\b)/g, ''))).sort();
const strings = value => typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [];
const words = text => new Set(String(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean));
const ORDINARY = /^(?:A|An|These|Old|For|Their|Early|Buy|Do|About|Almost|Allow|Along|At|After|Above|Below|Bring|By|Carry|Cars|Climb|Come|Cross|Dogs|Follow|From|Go|If|In|It|Keep|Local|More|Most|Permitted|Vehicles|Near|One|Park|Pass|Some|Start|Stay|Stop|Take|The|Then|There|They|This|Turn|Walk|Where|When|With|You|Your|Wear|Watch|Expect|Only|On|Part|Shady|Usually|Park|Its|Path|Between|Good|Look|Use|Put|ORMA|Lookouts|Boards|Best|Spring|Autumn|Summer|Winter|Stony|Ask|Terraces|First|World|War|Dogs|Drive|Barles|All|To|Trekking|Fine|Viewpoints|Stations|We|Higher|Rock|Have|Panels|Cross)$/;

function problems(trail, plain, source){
  const out = [];
  // Only the summary is rewritten; the walk keeps the rest of its page.
  const part = plain.en && !plain.en.care;
  if(part) plain = Object.fromEntries(['en', 'it'].map(l => [l, { tips: '-.', care: [], ...plain[l] }]));
  const raw = strings([trail.name, trail.desc, trail.tips, trail.surfaceHazards, trail.routeNumberGuidance, trail.about, trail.walkSteps, trail.startDetails, trail.startPoint, trail.dogNotes,
    trail.terrainDescription, trail.waterDescription, trail.shadeDescription, trail.liftAccess, trail.area, trail.valley, trail.season]).join(' ');
  const rawFigures = new Set(figures(raw, 'en')), rawWords = words(raw);
  for(const lang of ['en', 'it']){
    const p = plain[lang];
    if(!p || !p.summary || !p.tips || !Array.isArray(p.care)){ out.push(`${lang}: a part is missing`); continue; }
    const all = [p.summary, p.tips, p.directions || '', ...p.care];
    for(const text of all){
      const hit = text.match(JARGON[lang]); if(hit) out.push(`${lang}: survey wording "${hit[0]}"`);
      if(/ {2}|\bundefined\b| ,| \.|\.\.|(?<![\p{L}’'-])(\p{L}+) \1(?![\p{L}’'-])/u.test(text) && !/\b(?:Bora|Lang) /.test(text)) out.push(`${lang}: broken text "${text.slice(0, 70)}"`);
      // A name left in English inside an Italian sentence: "da the Brumano–Fuipiano road".
      if(lang === 'it' && /(?<![\p{L}“])(?:the|of the|and) (?=\p{L})/u.test(text)) out.push(`it: English left in "${text.slice(0, 70)}"`);
      if(text && !/[.!?]$/.test(text)) out.push(`${lang}: no full stop "${text.slice(-40)}"`);
    }
    for(const text of [p.summary, p.tips]){ const hit = text.match(REPEATS[lang]); if(hit) out.push(`${lang}: repeats a figure the page shows "${hit[0]}"`); }
    for(const text of [p.summary, p.tips, ...p.care]) for(const s of sentences(text)) if(s.trim().split(/\s+/).length > 30) out.push(`${lang}: sentence over 30 words "${s.trim().slice(0, 60)}"`);
    const seen = new Set(); for(const s of all.flatMap(sentences).map(x => x.trim())){ if(seen.has(s) && !/^(?:Come back|Torna|Ritorno)/.test(s)) out.push(`${lang}: said twice "${s}"`); seen.add(s); }
  }
  if(out.some(x => /missing/.test(x))) return out;
  const { en, it } = plain;
  for(const n of figures([en.summary, en.tips, en.directions, ...en.care].join(' '), 'en')) if(!rawFigures.has(n)) out.push(`figure ${n} is not in the record`);
  const e = figures([en.summary, en.tips, en.directions, ...en.care].join(' '), 'en').join(' '), i = figures([it.summary, it.tips, it.directions, ...it.care].join(' '), 'it').join(' ');
  if(e !== i) out.push(`figures differ: EN ${e} | IT ${i}`);
  for(const w of words([en.summary, en.tips, en.directions, ...en.care].join(' '))) if(/^\p{Lu}/u.test(w) && !ORDINARY.test(w) && !rawWords.has(w)) out.push(`name "${w}" is not in the record`);
  if(part) return out;
  const hazards = trail.surfaceHazards || [];
  if(en.care.length !== hazards.length || it.care.length !== hazards.length) out.push(`${hazards.length} warnings in the record, ${en.care.length} EN, ${it.care.length} IT`);
  else hazards.forEach((h, n) => {
    for(const [was, now, nowIt] of KEEP) if(was.test(h)){ if(!now.test(en.care[n])) out.push(`warning ${n + 1} lost ${was} in English`); if(!nowIt.test(it.care[n])) out.push(`warning ${n + 1} lost ${was} in Italian`); }
    const spoken = SHARES.some(row => en.care[n].startsWith(row[2]));
    for(const f of figures(h.replace(/\((?:graded )?T\d[^)]*\)|\bT\d\b|\([A-Z]+\s?\d+\)|(?<= km of path )\S+(?: \S+)*?(?= is mountain path)/g, ''), 'en')) if(!figures(en.care[n], 'en').includes(f)){
      const row = SHARES.find(([a, b, words]) => Number(f) >= a && Number(f) <= b && en.care[n].includes(words));
      if(!row && !spoken) out.push(`warning ${n + 1} lost the figure ${f}`);
    }
  });
  for(const [was, now, nowIt] of KEEP.slice(0, 3)) if(was.test(trail.tips || '')){ if(!now.test(en.tips + en.care.join(' '))) out.push(`good to know lost ${was}`); if(!nowIt.test(it.tips + it.care.join(' '))) out.push(`good to know lost ${was} in Italian`); }
  void source; return out;
}

function main(args){
  const only = args[0], map = regionOf();
  const trails = new Map(require('./trail-text-it.js').loadTrails().map(t => [t.id, t]));
  let count = 0, bad = 0;
  const hand = path.join(OUT, 'hand.json'), byHand = fs.existsSync(hand) ? JSON.parse(fs.readFileSync(hand, 'utf8')) : {};
  const merged = {};
  for(const f of fs.readdirSync(OUT)) if(f.endsWith('.json') && f !== 'hand.json') Object.assign(merged, JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')));
  Object.assign(merged, byHand);
  for(const [id, plain] of Object.entries(merged)){
    if(only && map[id] !== only) continue;
    count++; const trail = trails.get(id);
    const list = trail ? problems(trail, plain) : ['no such walk'];
    if(list.length){ bad++; console.log(`${id}\n  ${list.join('\n  ')}`); }
  }
  console.log(`${count} walks checked, ${bad} with problems`);
  process.exitCode = bad ? 1 : 0;
}

module.exports = { problems };
if(require.main === module) main(process.argv.slice(2));

#!/usr/bin/env node
'use strict';

// The content pass for data/trail-about.json (layout B, 9 Dec 2026).
//
//   node scripts/trail-about-draft.js --todo
//       how many published walks still have no About entry, by region
//   node scripts/trail-about-draft.js --facts out.json [--ids a,b] [--from N --count M]
//       write what a writer may use for each walk not yet written (only these
//       facts: a row or summary must not say anything they do not)
//       (--all: written walks too, to redo them)
//   node scripts/trail-about-draft.js --merge batch.json [--replace]
//       check a written batch { trails:{ id:entry }, it:{ English:Italian } }
//       and add it to data/trail-about.json; the Italian is written to
//       data/generated/trail-about-it-pending.json for scripts/trail-text-it.js
//       --apply once the runtime data is rebuilt

const fs = require('fs');
const path = require('path');
const { DATA_FILE, validate, sentencesOf } = require('./trail-about');
const { loadProductionTrails } = require('./load-production-trails');
const { buildCanonicalCatalog } = require('./trail-adapter');

const ROOT = path.resolve(__dirname, '..');
const PENDING_IT = path.join(ROOT, 'data', 'generated', 'trail-about-it-pending.json');

const readData = () => JSON.parse(fs.readFileSync(path.join(ROOT, DATA_FILE), 'utf8'));
// The walks the site publishes: drafts held for review are not written yet.
function published(){
  const trails = loadProductionTrails(ROOT);
  const live = new Set(buildCanonicalCatalog(trails).records
    .filter(record => record.lifecycle === 'published').map(record => record.id));
  return trails.filter(trail => live.has(trail.id));
}

function todo(){
  const written = readData().trails;
  return published()
    .filter(trail => !written[trail.id])
    .sort((a, b) => String(a.region).localeCompare(String(b.region)) || a.id.localeCompare(b.id));
}

// Short steps are written where the directions are long or printed twice
// (route + key turns): 9 Dec mock-up, owner said go ahead.
function needsSteps(guidance){
  if(!guidance || !String(guidance.sequence || guidance.switches || '').trim()) return false;
  const longest = Math.max(String(guidance.sequence || '').length, String(guidance.switches || '').length);
  return longest > 260 || Boolean(guidance.sequence && guidance.switches);
}
// Only what the walk's record says, in the words a reader is shown.
function factsOf(trail){
  const guidance = trail.routeNumberGuidance || {};
  return {
    id:trail.id,
    name:trail.name,
    area:[trail.valley, trail.area, trail.region].filter(Boolean).join(', '),
    km:trail.distance,
    climb:trail.elevation,
    hours:trail.hours,
    shape:trail.routeShape,
    desc:trail.desc || '',
    tips:trail.tips || '',
    dogNotes:trail.dogNotes || '',
    hazards:trail.surfaceHazards || [],
    shadePercent:trail.shadeCoverage,
    heat:trail.heatRisk,
    water:(trail.waterSources || []).map(item => item.name || item.type).filter(Boolean),
    huts:(trail.rifugi || []).map(item => item.name).filter(Boolean),
    startLabel:trail.startPoint && trail.startPoint.label || '',
    walkIn:trail.accessPath ? trail.accessPath.note || trail.accessPath.label || true : null,
    // The step card already prints these; a writer adds signs or a start only
    // when they say something these do not.
    trailNumbers:require('../trail-route-refs.js').forTrail(trail).join(' → '),
    // The walk's sourced directions: the only text short steps may come from.
    directions:{
      start:guidance.start || '',
      route:guidance.sequence || '',
      keyTurns:guidance.switches || '',
      status:guidance.status || '',
    },
    stepsNeeded:needsSteps(guidance),
  };
}

// Short steps are a shortening of the walk's sourced directions, never new
// directions. Two checks a batch must pass:
//  - every place name in the steps is in the source text (nothing added);
//  - every place name in the source's key turns is in the steps (no turn dropped);
// and no "no …" / "without …" claim that the source text doesn't make.
const NAME = /\b(?:[A-ZÀ-Ý][\p{L}’'-]+)(?:\s+(?:(?:di|del|della|dei|delle|de|du|des|la|le|d’|da|am|im|an|zum|zur|von)\s+)?[A-ZÀ-Ý][\p{L}’'-]+)*/gu;
const COMMON = new Set(['A','At','After','Before','Back','Climb','Come','Continue','Cross','Follow','From','Go','Ignore','In','Just','Keep','Leave','Look','Out','Past','Start','Stay','Take','The','Then','Through','Turn','Walk','Where','With','When','On','Up','Down','Along','Over','Here','Near','By','Once','Carry','Head','Return','Rejoin','Pass','Signs','Signposts','Path','Road','Your','Its',
  // Words that open a key-turns list without being a place.
  'None','No','One','Two','Three','Four','Five','First','Second','Third','Turns','Turn','Changes','Change','Junctions','Junction','All','Only','Both','Left','Right','Straight','Steep','Short','Long','Mostly','Then','There','This','That','Back','Return','Same','Way','Trail','Number','Numbers','Paths','Roads','Bus','Lift','Read','See','Note','Across','Key','Red','White','Yellow','Blue','Green','Orange','Black','Reach','Join','Paved','Dirt','Off','Onto','Past','Round','Around','Over','Instead','Not','Ignore','Avoid','Never','Again','Finally','Later','Soon','Shortly','Afterwards','Ahead','Uphill','Downhill','Into','Towards','Toward','Beyond','Under','Below','Above','Between','OpenStreetMap','Outdooractive','ORMA','GPX','Source']);
const names = text => [...new Set((String(text).match(NAME) || [])
  .map(name => name.split(/\s+/).filter((word, index) => index || !COMMON.has(word)).join(' '))
  .filter(name => name && !COMMON.has(name) && name.length > 2))];
const plain = text => String(text).normalize('NFC').replace(/[’']/g, "'").toLowerCase();
function checkSteps(steps, guidance){
  const source = [guidance && guidance.start, guidance && guidance.sequence, guidance && guidance.switches].filter(Boolean).join(' ');
  if(!source.trim()) return ['steps written for a walk with no sourced directions'];
  steps = steps.map(step => (typeof step === 'string' ? step : [step.follow, step.text].filter(Boolean).join('. ')));
  const said = plain(steps.join(' '));
  const problems = [];
  for(const name of names(steps.join(' '))) if(!plain(source).includes(plain(name))) problems.push(`"${name}" is not in the source directions`);
  for(const name of names(guidance.switches || '')) if(!said.includes(plain(name))) problems.push(`key turn "${name}" is missing from the steps`);
  // Turns with no name ("right after the hotel") count too: the steps keep
  // at least as many lefts and rights as the source's key turns.
  const turns = text => (plain(text).match(/\b(?:left|right|sinistra|destra|gauche|droite|links|rechts)\b/g) || []).length;
  if(turns(steps.join(' ')) < turns(guidance.switches || '')) {
    problems.push(`${turns(guidance.switches)} left/right turns in the source, only ${turns(steps.join(' '))} in the steps`);
  }
  for(const claim of said.match(/\b(?:no|without|not)\s+[a-z]+(?:\s+[a-z]+)?/g) || []){
    const head = claim.split(/\s+/).slice(0, 2).join(' ');
    if(!plain(source).includes(head)) problems.push(`"${claim}" is not said in the source`);
  }
  return problems;
}

function merge(file, replace, check){
  const batch = JSON.parse(fs.readFileSync(file, 'utf8'));
  const data = readData();
  const ids = published().map(trail => trail.id);
  const entries = batch.trails || {};
  const clash = replace ? [] : Object.keys(entries).filter(id => data.trails[id]);
  const problems = [
    ...validate({ trails:entries }, ids),
    ...clash.map(id => `${id}: already written; edit data/trail-about.json by hand`),
  ];
  // Every sentence the batch adds needs its Italian, or the Italian page
  // shows English in the middle of the card.
  const byId = new Map(loadProductionTrails(ROOT).map(trail => [trail.id, trail]));
  for(const [id, entry] of Object.entries(entries)){
    if(entry.steps) problems.push(...checkSteps(entry.steps, (byId.get(id) || {}).routeNumberGuidance).map(problem => `${id}: ${problem}`));
  }
  const it = batch.it || {};
  const sentences = Object.values(entries).flatMap(sentencesOf);
  const untranslated = [...new Set(sentences.filter(sentence => !String(it[sentence] || '').trim()))];
  problems.push(...untranslated.map(sentence => `no Italian for: ${sentence}`));
  if(problems.length){
    console.error(`Not merged (${problems.length} problem(s)):\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  if(check){ console.log(`OK: ${Object.keys(entries).length} walk(s) pass.`); return; }
  Object.assign(data.trails, entries);
  data.trails = Object.fromEntries(Object.entries(data.trails).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(path.join(ROOT, DATA_FILE), `${JSON.stringify(data, null, 2)}\n`);
  const pending = fs.existsSync(PENDING_IT) ? JSON.parse(fs.readFileSync(PENDING_IT, 'utf8')) : {};
  for(const sentence of sentences) pending[sentence] = it[sentence];
  fs.mkdirSync(path.dirname(PENDING_IT), { recursive:true });
  fs.writeFileSync(PENDING_IT, `${JSON.stringify(pending, null, 2)}\n`);
  console.log(`Merged ${Object.keys(entries).length} walk(s); ${Object.keys(data.trails).length} written in all.`);
  console.log(`Next: node scripts/build-regional-runtime-data.js && node scripts/trail-text-it.js --apply ${path.relative(ROOT, PENDING_IT)}`);
}

function main(argv){
  const arg = name => { const at = argv.indexOf(name); return at >= 0 ? argv[at + 1] : null; };
  if(argv.includes('--todo')){
    const left = todo();
    const byRegion = left.reduce((all, trail) => ({ ...all, [trail.region]:(all[trail.region] || 0) + 1 }), {});
    console.log(`${left.length} published walk(s) not yet written:`, byRegion);
  } else if(arg('--facts')){
    let walks = argv.includes('--all') ? published() : todo();
    if(arg('--ids')){ const ids = new Set(arg('--ids').split(',')); walks = walks.filter(trail => ids.has(trail.id)); }
    const from = Number(arg('--from') || 0);
    walks = walks.slice(from, arg('--count') ? from + Number(arg('--count')) : undefined);
    fs.writeFileSync(arg('--facts'), `${JSON.stringify(walks.map(factsOf), null, 1)}\n`);
    console.log(`Wrote facts for ${walks.length} walk(s) to ${arg('--facts')}.`);
  } else if(arg('--merge')){
    merge(arg('--merge'), argv.includes('--replace') || argv.includes('--check'), argv.includes('--check'));
  } else {
    console.log('Use --todo, --facts out.json, or --merge batch.json.');
  }
}

if(require.main === module) main(process.argv.slice(2));
module.exports = { factsOf, todo, checkSteps, names, needsSteps };

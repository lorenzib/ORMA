#!/usr/bin/env node
'use strict';

// The content pass for data/trail-about.json (layout B, 9 Dec 2026).
//
//   node scripts/trail-about-draft.js --todo
//       how many published walks still have no About entry, by region
//   node scripts/trail-about-draft.js --facts out.json [--ids a,b] [--from N --count M]
//       write what a writer may use for each walk not yet written (only these
//       facts: a row or summary must not say anything they do not)
//   node scripts/trail-about-draft.js --merge batch.json
//       check a written batch { trails:{ id:entry }, it:{ English:Italian } }
//       and add it to data/trail-about.json; the Italian is written to
//       data/generated/trail-about-it-pending.json for scripts/trail-text-it.js
//       --apply once the runtime data is rebuilt

const fs = require('fs');
const path = require('path');
const { DATA_FILE, validate } = require('./trail-about');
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
    trailNumbers:guidance.sequence || (trail.routeAudit && trail.routeAudit.routeNumbers) || '',
    guidanceStart:guidance.start || '',
  };
}

function merge(file){
  const batch = JSON.parse(fs.readFileSync(file, 'utf8'));
  const data = readData();
  const ids = published().map(trail => trail.id);
  const entries = batch.trails || {};
  const clash = Object.keys(entries).filter(id => data.trails[id]);
  const problems = [
    ...validate({ trails:entries }, ids),
    ...clash.map(id => `${id}: already written; edit data/trail-about.json by hand`),
  ];
  // Every sentence the batch adds needs its Italian, or the Italian page
  // shows English in the middle of the card.
  const it = batch.it || {};
  const sentences = Object.values(entries).flatMap(entry => [
    entry.summary, ...(entry.rows || []).flatMap(row => [row.title, row.text]),
    entry.start && entry.start.place, ...((entry.start && entry.start.lines) || []).flatMap(line => [line.label, line.text]),
    entry.signs && entry.signs.text, ...(entry.steps || []),
  ]).filter(Boolean);
  const untranslated = [...new Set(sentences.filter(sentence => !String(it[sentence] || '').trim()))];
  problems.push(...untranslated.map(sentence => `no Italian for: ${sentence}`));
  if(problems.length){
    console.error(`Not merged (${problems.length} problem(s)):\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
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
    let walks = todo();
    if(arg('--ids')){ const ids = new Set(arg('--ids').split(',')); walks = walks.filter(trail => ids.has(trail.id)); }
    const from = Number(arg('--from') || 0);
    walks = walks.slice(from, arg('--count') ? from + Number(arg('--count')) : undefined);
    fs.writeFileSync(arg('--facts'), `${JSON.stringify(walks.map(factsOf), null, 1)}\n`);
    console.log(`Wrote facts for ${walks.length} walk(s) to ${arg('--facts')}.`);
  } else if(arg('--merge')){
    merge(arg('--merge'));
  } else {
    console.log('Use --todo, --facts out.json, or --merge batch.json.');
  }
}

if(require.main === module) main(process.argv.slice(2));
module.exports = { factsOf, todo };

'use strict';

// The trail page's About card and its step-by-step route card, as the owner
// chose them on 9 Dec 2026 (mock-up option B): a short summary with a few
// labelled rows, then the walk in walking order -- the start as step one, the
// signs to look for, then the turns.
//
// data/trail-about.json holds, per walk id, the parts written for that layout:
//   summary            one or two sentences: what the walk is
//   rows               [{ icon, care?, title, text }]: short facts for the dog
//   start              { place, lines:[{ label, text }] }: where step one begins
//   signs              { kind:'signpost'|'waymark'|'board', text, confirmed? }:
//                      what to follow from the very start. Words only, in a
//                      plain chip; drawn as it looks (a yellow board) only once
//                      a photo or our own check confirms it (owner, 9 Dec)
//   steps              ['…']: the walk in short steps, a shortening of its
//                      sourced directions (checked by scripts/trail-about-draft.js
//                      --merge). Named signs that begin at a step are part of
//                      its sentence ("Follow the signs for …"), never a chip
//                      (owner's option A, 9 Dec); so is a landmark.
// and is put on the walk as trail.about, trail.startDetails, trail.signs and
// trail.walkSteps. A walk not in the file keeps its description and the
// route guidance it already has.

const DATA_FILE = 'data/trail-about.json';
// The print icons a row may use (orma-icons.js), so a typo fails the build
// rather than leaving an empty gap on the page.
const ROW_ICONS = ['lead', 'dog', 'water', 'shade', 'heat', 'paws', 'rifugio', 'livestock', 'drops',
  'rough-ground', 'steepness', 'dog-rules', 'cable-car', 'snow', 'swim', 'wildlife', 'plants', 'peaks', 'map'];
const SIGN_KINDS = ['signpost', 'waymark', 'board'];
const MAX_ROWS = 6;

function problemsFor(id, entry){
  const problems = [];
  const text = value => typeof value === 'string' && value.trim().length > 0;
  if(entry.summary != null && !text(entry.summary)) problems.push(`${id}: summary is empty`);
  if(text(entry.summary) && entry.summary.length > 320) problems.push(`${id}: summary is over 320 characters`);
  if(entry.rows != null){
    if(!Array.isArray(entry.rows) || entry.rows.length > MAX_ROWS) problems.push(`${id}: rows must be a list of at most ${MAX_ROWS}`);
    else entry.rows.forEach((row, index) => {
      if(!row || !ROW_ICONS.includes(row.icon)) problems.push(`${id}: row ${index + 1} icon "${row && row.icon}" is not one of ${ROW_ICONS.join(', ')}`);
      if(!row || !text(row.title) || !text(row.text)) problems.push(`${id}: row ${index + 1} needs a title and a text`);
    });
  }
  if(entry.start != null){
    if(!text(entry.start.place)) problems.push(`${id}: start needs a place`);
    (entry.start.lines || []).forEach((line, index) => {
      if(!line || !text(line.label) || !text(line.text)) problems.push(`${id}: start line ${index + 1} needs a label and a text`);
    });
  }
  if(entry.signs != null && (!SIGN_KINDS.includes(entry.signs.kind) || !text(entry.signs.text))) {
    problems.push(`${id}: signs need a kind (${SIGN_KINDS.join(', ')}) and a text`);
  }
  if(entry.steps != null && (!Array.isArray(entry.steps) || !entry.steps.length || !entry.steps.every(text))) {
    problems.push(`${id}: steps must be a non-empty list of sentences (a sign goes in the sentence, not in a "follow")`);
  }
  if(Array.isArray(entry.steps) && entry.steps.some(step => String(step && step.text || step).length > 260)) {
    problems.push(`${id}: a step is over 260 characters; split it`);
  }
  return problems;
}

function validate(data, ids){
  const known = ids ? new Set(ids) : null;
  return Object.entries((data && data.trails) || {}).flatMap(([id, entry]) => [
    ...(known && !known.has(id) ? [`${id}: no such walk`] : []),
    ...problemsFor(id, entry || {}),
  ]);
}

// Where each row is shown (owner's Your dog layout A, 10 Dec 2026: each fact
// in one place). Dog facts go to "Important for your dog", snow and ice to
// "When to go"; huts, lifts, peaks, ground and steepness stay in About, by
// the route.
const DOG_ICONS = new Set(['dog', 'lead', 'dog-rules', 'livestock', 'drops', 'water', 'shade', 'heat', 'wildlife', 'paws', 'swim', 'plants']);
const WHEN_ICONS = new Set(['snow']);
function rowPlace(row){
  if(DOG_ICONS.has(row.icon)) return 'dog';
  if(WHEN_ICONS.has(row.icon)) return 'when';
  return 'about';
}

function applyTrailAbout(trails, data){
  const entries = (data && data.trails) || {};
  const problems = validate(data);
  if(problems.length) throw new Error(`${DATA_FILE} is unusable:\n  ${problems.join('\n  ')}`);
  return trails.map(trail => {
    const entry = entries[trail.id];
    if(!entry) return trail;
    const next = { ...trail };
    if(entry.summary || entry.rows){
      const rows = (entry.rows || []).map(row => ({ ...row }));
      const placed = place => rows.filter(row => rowPlace(row) === place);
      next.about = { summary:entry.summary || '', rows:placed('about'), dog:placed('dog'), when:placed('when') };
    }
    if(entry.start) next.startDetails = { place:entry.start.place, lines:(entry.start.lines || []).map(line => ({ ...line })) };
    if(entry.signs) next.signs = { ...entry.signs };
    if(entry.steps) next.walkSteps = entry.steps.map(step => ({ text:step }));
    return next;
  });
}

// Every sentence a reader sees, for the Italian check.
function sentencesOf(entry){
  return [
    entry.summary, ...(entry.rows || []).flatMap(row => [row.title, row.text]),
    entry.start && entry.start.place, ...((entry.start && entry.start.lines) || []).flatMap(line => [line.label, line.text]),
    entry.signs && entry.signs.text,
    ...(entry.steps || []),
  ].filter(Boolean);
}

module.exports = { rowPlace, DOG_ICONS, WHEN_ICONS, sentencesOf, DATA_FILE, ROW_ICONS, SIGN_KINDS, MAX_ROWS, validate, applyTrailAbout };

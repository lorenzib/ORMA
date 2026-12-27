'use strict';

// The lead and muzzle rule, first in Your dog (owner, 27 Dec 2026).
//
// A walk's dogNotes hold the rule with its article and wording, and no page
// shows them. This puts one short line on the walk instead, as
// trail.leadRule { title, text }.
//
// data/trail-lead-lines.json:
//   lines  code -> { title, text }, every wording once, in English; the
//          Italian is in i18n-phrases-it.js, keyed by the English;
//   walks  walk id -> code, or "none" when the note is only advice for a
//          stretch and no rule asks for a lead.
//
// A walk whose written guide (data/trail-about.json) already has a lead or
// dog-rules row keeps that row and needs no entry.
//
//   node scripts/lead-lines.js            lists walks that still need a code
//   node scripts/lead-lines.js --write    gives the plain national rule its
//                                         code and lists the rest

const fs = require('fs');
const path = require('path');

const DATA_FILE = 'data/trail-lead-lines.json';
const RULE_ICONS = new Set(['lead', 'dog-rules']);
const NAMES_A_RULE = /\b(leads?|leash|muzzled?)\b/i;
const PLAIN_NATIONAL = /^(?:In )?[^.:;]{2,160}?(?:publish(?:es)? no dog rule of (?:its|their) own online, so )?the national rule applies: a lead of at most 1\.5 m in public places and a muzzle carried\.$/;

const hasWrittenRule = trail => ((trail.about && trail.about.dog) || []).some(row => RULE_ICONS.has(row.icon));

function problems(data){
  const lines = (data && data.lines) || {};
  return [
    ...Object.entries(lines).filter(([, line]) => !line || !line.title || !line.text).map(([code]) => `line ${code} needs a title and a text`),
    ...Object.entries((data && data.walks) || {}).filter(([, code]) => code !== 'none' && !lines[code]).map(([id, code]) => `${id}: no line "${code}"`),
  ];
}

function applyLeadLines(trails, data){
  const wrong = problems(data);
  if(wrong.length) throw new Error(`${DATA_FILE} is unusable:\n  ${wrong.join('\n  ')}`);
  const lines = (data && data.lines) || {}, walks = (data && data.walks) || {};
  return trails.map(trail => {
    const line = lines[walks[trail.id]];
    return line && !hasWrittenRule(trail) ? { ...trail, leadRule:{ title:line.title, text:line.text } } : trail;
  });
}

/** Walks whose note names a lead or muzzle but that have no code yet. */
function missing(trails, data){
  const walks = (data && data.walks) || {};
  return trails.filter(trail => NAMES_A_RULE.test(trail.dogNotes || '') && !walks[trail.id] && !hasWrittenRule(trail));
}

function readLeadLines(root){
  const file = path.join(root, DATA_FILE);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { lines:{}, walks:{} };
}

function serialise(data){
  const walks = Object.fromEntries(Object.entries(data.walks).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)));
  return `${JSON.stringify({ ...data, walks }, null, 1)}\n`;
}

module.exports = { DATA_FILE, NAMES_A_RULE, PLAIN_NATIONAL, applyLeadLines, hasWrittenRule, missing, problems, readLeadLines, serialise };

if(require.main === module){
  const root = path.resolve(__dirname, '..');
  const { loadProductionTrails } = require('./load-production-trails');
  const data = readLeadLines(root);
  let left = missing(loadProductionTrails(root), data);
  if(process.argv.includes('--write')){
    const plain = left.filter(trail => PLAIN_NATIONAL.test(trail.dogNotes.trim()));
    plain.forEach(trail => { data.walks[trail.id] = 'national'; });
    if(plain.length) fs.writeFileSync(path.join(root, DATA_FILE), serialise(data));
    console.log(`${plain.length} walk(s) given the national rule.`);
    left = left.filter(trail => !plain.includes(trail));
  }
  left.forEach(trail => console.log(`${trail.id}: ${trail.dogNotes}`));
  console.log(`${left.length} walk(s) need a code in ${DATA_FILE}.`);
}

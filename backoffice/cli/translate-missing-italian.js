#!/usr/bin/env node
'use strict';

// A publication from the backoffice rewrites a walk's own words, and every
// sentence a walk says needs its Italian (italian-everywhere.test.js). Batch
// lanes write the Italian by hand; the worker has no hand, so on 14 December
// nine approved publications failed validation on that test alone. This step
// translates exactly the sentences that have no Italian yet, keyed by the
// English as data/trail-text-it/ expects, and leaves everything else alone.
//
//   node backoffice/cli/translate-missing-italian.js
//
// Run after generate:artifacts (which writes data/trail-details/) and before
// the tests. Nothing missing means no request is made.

const fs = require('fs');
const path = require('path');
const trailText = require('../../scripts/trail-text-it');

// Italian written by hand for words a publication has not landed yet, keyed by
// the English. Read first, so a publication can pass with no model at all
// (on 14 December the OpenAI account ran out of credit mid-retry).
const PENDING = path.resolve(__dirname, '../../data/trail-text-it-pending.json');

function readPending(file = PENDING){
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch(error){ if(error.code === 'ENOENT') return {}; throw error; }
}
const { createStructuredResponse } = require('../services/openai-responses-client');

const CHUNK = 40;

const SCHEMA = {
  type:'object', additionalProperties:false, required:['pairs'],
  properties:{ pairs:{ type:'array', items:{
    type:'object', additionalProperties:false, required:['en','it'],
    properties:{ en:{ type:'string' }, it:{ type:'string' } } } } },
};

const INSTRUCTIONS = [
  'You translate short texts from a dog-walking website into Italian.',
  'Write plain, natural Italian for walkers. Keep the meaning exact; add nothing.',
  'Keep trail numbers, route codes (e.g. EN04, 20, 4A), place names, car park names, units and numbers exactly as written.',
  'Return one pair per input sentence, with "en" copied character for character from the input.',
].join(' ');

async function translate(sentences, options = {}){
  const create = options.create || createStructuredResponse;
  const dictionary = {};
  for(let i = 0; i < sentences.length; i += CHUNK){
    const chunk = sentences.slice(i, i + CHUNK);
    const { data } = await create({
      schemaName:'italian_pairs', schema:SCHEMA,
      messages:[
        { role:'system', content:INSTRUCTIONS },
        { role:'user', content:JSON.stringify(chunk) },
      ],
    }, { model:options.model || process.env.ORMA_CONTENT_ROUTINE_MODEL || undefined });
    const wanted = new Set(chunk);
    for(const pair of data?.pairs || []){
      const italian = String(pair?.it || '').trim();
      if(wanted.has(pair?.en) && italian) dictionary[pair.en] = italian;
    }
  }
  const untranslated = sentences.filter(sentence => !dictionary[sentence]);
  return { dictionary, untranslated };
}

async function main(options = {}){
  const text = options.trailText || trailText;
  const { missing } = text.audit();
  const sentences = [...missing.keys()];
  if(!sentences.length){
    console.log('[orma-italian] Every trail sentence already has its Italian.');
    return { translated:0, untranslated:[] };
  }
  const pending = options.pending || readPending();
  const dictionary = {};
  sentences.forEach(sentence => { if(pending[sentence]) dictionary[sentence] = pending[sentence]; });
  let rest = sentences.filter(sentence => !dictionary[sentence]);
  if(rest.length){
    try {
      const result = await translate(rest, options);
      Object.assign(dictionary, result.dictionary);
      rest = result.untranslated;
    } catch(error){
      // No model (no key, no credit): the walks still publish once someone
      // writes their Italian into the pending file, so name every sentence in
      // full rather than stop here.
      console.log(`[orma-italian] Model translation unavailable: ${error.message}`);
    }
  }
  if(Object.keys(dictionary).length) text.apply(dictionary);
  console.log(`[orma-italian] Wrote Italian for ${Object.keys(dictionary).length} of ${sentences.length} sentence(s) without it.`);
  // One JSON line per sentence still without Italian, in full, so it can be
  // translated by hand into data/trail-text-it-pending.json. The tests then
  // fail on italian-everywhere.test.js and name the walk.
  rest.forEach(sentence => console.log(`[orma-italian] MISSING ${JSON.stringify({ trail:missing.get(sentence), en:sentence })}`));
  return { translated:Object.keys(dictionary).length, untranslated:rest };
}

if(require.main === module) main().catch(error => { console.error(`[orma-italian] ${error.stack || error.message}`); process.exitCode = 1; });

module.exports = { translate, main, readPending, CHUNK };

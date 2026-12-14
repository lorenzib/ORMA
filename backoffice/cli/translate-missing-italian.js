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

const trailText = require('../../scripts/trail-text-it');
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
  const { dictionary, untranslated } = await translate(sentences, options);
  text.apply(dictionary);
  console.log(`[orma-italian] Translated ${Object.keys(dictionary).length} of ${sentences.length} sentence(s) without Italian.`);
  // Left for the tests to name: a sentence still without Italian fails
  // italian-everywhere.test.js, which says which walk and which words.
  untranslated.forEach(sentence => console.log(`[orma-italian] Still untranslated (${missing.get(sentence)}): ${sentence.slice(0, 80)}`));
  return { translated:Object.keys(dictionary).length, untranslated };
}

if(require.main === module) main().catch(error => { console.error(`[orma-italian] ${error.stack || error.message}`); process.exitCode = 1; });

module.exports = { translate, main, CHUNK };

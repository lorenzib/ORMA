#!/usr/bin/env node
'use strict';

// What the site works out from a walk's words, for every live walk: level,
// match for three dogs on three kinds of day, warning groups, season chips and
// dog seasons. Run before and after a wording change and compare; the expected
// difference is none.
//
//   node scripts/compare-wording-effects.js --save before.json
//   node scripts/compare-wording-effects.js --against before.json
//
// With --against, the plain wording is switched on as it is in the browser
// (window.ORMA_TRAIL_PLAIN), in English and in Italian.

const fs = require('fs');
const path = require('path');
const { loadTrails } = require('./trail-text-it.js');
const { plainTable } = require('./plain-wording.js');

const lookup = (lang, table) => text => (table && Object.prototype.hasOwnProperty.call(table[lang], text) ? table[lang][text] : text);
const i18n = { lang: 'en', trailText: text => text, phrase: (text, vars) => String(text).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m)) };
global.window = global;
global.DoloPawsI18n = i18n;
global.DoloPawsRecommendationV1 = require('../scoring/recommendation-v1.js');
const adapters = global.DoloPawsRecommendationAdaptersV1 = require('../scoring/recommendation-adapters-v1.js');
const level = global.DoloPawsTrailLevel = require('../trail-level.js');
require('../trail-trust.js');
const trust = global.DoloPawsTrailTrust;
const chips = require('../seasonal-chips.js');

const DOGS = [
  { name: 'A', fitness: 'high', ageYears: 4, weightKg: 28 },
  { name: 'B', fitness: 'low', ageYears: 6, weightKg: 12, breed: 'French Bulldog' },
  { name: 'C', fitness: 'moderate', ageYears: 12, weightKg: 9 },
];
const DAYS = [undefined, { status: 'known', dayMaxC: 29 }, { status: 'known', dayMaxC: 4 }];

function assess(trail){
  const match = DOGS.flatMap(dog => DAYS.map(day => {
    const r = adapters.recommendLegacyTrail(trail, dog, day, { month: 7, asOfDate: '2026-12-27' });
    return [r.score, r.category, r.cautions.map(c => `${c.code}${c.impact || 0}`).join()].join('|');
  }));
  const groups = ['heatAssessment', 'livestockAssessment', 'surfaceAssessment', 'trafficAssessment', 'alongTheWayAssessment', 'exposureAssessment'].map(name => {
    const card = trust[name](trail, name === 'livestockAssessment' ? '' : undefined);
    return card ? `${name}:${card.ok}:${(card.items || []).length}` : `${name}:none`;
  }).join();
  const seasons = [1, 4, 7, 10].map(month => chips.KEYS.filter(key => chips.matches(key, trail, month)).join()).join(' / ');
  const l = level.assess(trail);
  return { level: l && l.level, match, groups, seasons, dogSeasons: JSON.stringify(trail.season && trail.season.dogSeasons || null) };
}

function main([flag, file]){
  const trails = loadTrails();
  const run = lang => Object.fromEntries(trails.map(t => {
    i18n.lang = lang || 'en'; i18n.trailText = lang ? lookup(lang, plainTable(t)) : (x => x);
    return [t.id, assess({ ...t })];
  }));
  if(flag === '--save'){ const all = run(); fs.writeFileSync(path.resolve(file), JSON.stringify(all)); console.log(`${trails.length} walks saved`, JSON.stringify(all[trails[0].id]).slice(0, 700)); return; }
  const before = JSON.parse(fs.readFileSync(path.resolve(file), 'utf8'));
  let bad = 0;
  for(const lang of ['en', 'it']) for(const [id, now] of Object.entries(run(lang))) for(const key of Object.keys(now))
    if(JSON.stringify(now[key]) !== JSON.stringify((before[id] || {})[key])){ bad++; if(bad < 20) console.log(lang, id, key, JSON.stringify((before[id] || {})[key]).slice(0, 200), '->', JSON.stringify(now[key]).slice(0, 200)); }
  console.log(`${trails.length} walks compared in English and Italian, ${bad} differences`);
  process.exitCode = bad ? 1 : 0;
}
main(process.argv.slice(2));

/**
 * The scorer keeps the score as a sum (the page names the reasons in words since
 * 27 Dec 2026): 100, minus every factor that costs
 * points, plus what the floor gives back, equals the score (owner, 14 Dec
 * 2026). This runs every published walk through the real scorer for three
 * dogs and checks that the lines the page draws add up, and that every line
 * that costs points has a reason to show.
 * @jest-environment node
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('the score on the trail page is the sum of its lines', () => {
  const context = { console };
  context.window = context;
  context.globalThis = context;
  vm.createContext(context);
  ['breeds-data.js', 'trust/evidence-v1.js', 'scoring/recommendation-v1.js', 'scoring/recommendation-adapters-v1.js',
    'route-return.js', 'match-verdict.js', 'scoring.js', 'recommendation-decision.js']
    .forEach(file => vm.runInContext(read(file), context, { filename:file }));
  const { publishedEntries } = require('./scripts/generate-trail-pages.js');
  const walks = publishedEntries().entries;
  const present = context.DoloPawsRecommendationDecision.present;
  const dogs = [
    ['a guest', {}, null],
    ['a dog with low fitness', { terrain:'0', distance:'5' }, 'Luna'],
    ['a dog with high fitness', { terrain:'2', distance:'18' }, 'Luna'],
  ];

  test.each(dogs)('for %s, on every published walk', (label, subject, dogName) => {
    expect(walks.length).toBeGreaterThan(900);
    const wrong = [];
    for(const { t, slug } of walks){
      const view = present(context.recommendTrail(t, subject), { dogName });
      if(view.score === null) continue;
      const sum = 100 + view.factorRows.reduce((total, row) => total + row.impact, 0) + view.floorPoints;
      if(sum !== view.score) wrong.push(`${slug}: lines give ${sum}, card says ${view.score}`);
      for(const row of view.factorRows){
        if(row.tone === 'cost' && !String(row.detail || '').trim()) wrong.push(`${slug}: ${row.code} costs points with no reason`);
        if(row.tone === 'ok' && row.impact !== 0) wrong.push(`${slug}: ${row.code} is listed under "No points lost" but moves the score`);
        if(row.tone === 'note' && row.impact !== 0) wrong.push(`${slug}: ${row.code} is under "Good to know" but moves the score`);
      }
    }
    expect(wrong).toEqual([]);
  });

  test('recorded cautions are one factor: 4 points each, 10 at most, named for what it is', () => {
    const engine = read('scoring/recommendation-v1.js');
    expect(engine).toContain('Math.min(dog.fragile ? 15 : 10, Math.round(hazards.length * 4 * multiplier))');
    expect(read('recommendation-decision.js')).toContain("['trail.surface-hazards.', () => tx('Cautions on the way')],");
  });
});

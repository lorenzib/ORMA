// Trail page, option B (owner's pick, 4 Dec): on wide screens the title
// leads with Save beside it, a photo grid, one row of facts with icons, the
// reasons as rows under the facts, and Directions as the score card's main
// button. Phones keep their own layout.
const fs = require('fs');
const path = require('path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('trail page option B', () => {
  const html = require('./test-support/trail-page-source')();
  test('has the reasons block under the facts and four photo slots', () => {
    expect(html.indexOf('id="tpReasons"')).toBeGreaterThan(html.indexOf('id="trailFacts"'));
    for(const id of ['tdHeroPhoto2', 'tdHeroPhoto3', 'tdHeroPhoto4', 'tdHeroPhoto5']) {
      expect(html).toContain(`id="${id}"`);
    }
  });
  test('the reasons come from the same breakdown as the score card', () => {
    expect(read('trail-recommendation.js')).toMatch(/getElementById\('tpReasons'\)[\s\S]{0,120}breakdown\(view, tr\)/);
  });
  test('Save stays beside the title at every width', () => {
    expect(read('trail-mobile.js')).toContain('put(save, saveHome, saveNext, null, more);');
  });
  test('Directions is the main button on wide screens', () => {
    expect(html).toMatch(/\.td2-actrow>#getDirectionsBtn\{order:-1;grid-column:1 \/ -1;[^}]*background:#3D5445;color:#fff;/);
  });
  test('the wide-only parts are hidden on phones', () => {
    expect(html).toContain('.tp-reasons,.td2-save-word,.td2-stat .f-icon{display:none!important;}');
  });
});

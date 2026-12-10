'use strict';

// The phone layouts the owner chose on 4 December ("A, build as shown"):
// compact rows on Trails, bottom sheets for every choice, one reading order
// on the trail page, a scrolling signed-in homepage and a folding footer.
const fs = require('fs');
const path = require('path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');

describe('phone layouts', () => {
  test('Trails shows compact rows: a small photo beside the words', () => {
    const html = read('browse-trails.html');
    expect(html).toMatch(/@media\(max-width:700px\)\{[\s\S]*\.browse-list-pane \.tcard--tall\{display:grid;grid-template-columns:100px minmax\(0,1fr\);/);
    expect(html).toMatch(/#browseChipRow\{display:contents;\}/);
  });

  test('one row of chips fits the screen; the rest are inside Filters (option B)', () => {
    const trails = read('browse-trails.html');
    expect(trails).toContain('#browseTools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:flex-start;overflow:visible;padding:4px 16px;}');
    expect(trails).toContain('#browseChipRow>.browse-chipmenu,#browseTools>.browse-saved-only{display:none;}');
    expect(trails).toContain('<div class="li-seg" id="brDistSeg"></div>');
    expect(trails).toContain('<div class="li-seg" id="brTerrainSeg"></div>');
    // No Saved only chip in the sheet: the Saved tab lists them (owner, 7 Dec).
    expect(trails).not.toContain('id="browseSavedSheet"');
    // Wide screens keep the chips, so the sheet groups stay hidden there.
    expect(trails).toContain('#browseFiltersMenu .browse-filter-group--phone{display:none;}');
    const home = read('homepage-editorial.css');
    expect(home).toContain('html:not(.orma-app) #returningCustomerHomepage #liToolbar .li-chipscroll .li-chiprow{display:none;}');
    expect(home).not.toMatch(/\.li-chipscroll\{[^}]*overflow-x/);
    const index = read('index.html');
    for(const id of ['liQuickSeason', 'liQuickMulti', 'liQuickLifts']) expect(index).toContain(`class="li-quick-filter li-quick-filter--web" id="${id}"`);
    // The app and wide screens never show them: they have chips or questions.
    expect(read('discovery-filters.css')).toContain('#liFiltersMenu .li-quick-filter--web{display:none;}');
    expect(read('homepage-mobile.js')).toContain('row.insertBefore(filters, chips);');
  });

  test('Area and the chip menus open as bottom sheets, with room for the Country list', () => {
    const css = read('styles.css');
    expect(css).toMatch(/html body :is\(\.browse-area-panel,\.browse-chipmenu__list\)\{\s*position:fixed;top:auto;right:0;bottom:0;left:0;/);
    expect(css).toContain('html body .browse-area-panel{min-height:min(72dvh,600px);}');
  });

  test('Compare is in More on the trail page, since phone cards do not carry it', () => {
    const html = require('./test-support/trail-page-source')();
    expect(html).toContain('<button id="tdMoreCompare" class="td2-more-item" type="button" hidden>');
    expect(read('trail-recommendation.js')).toContain("moreCompare.addEventListener('click', () => compare.click());");
  });

  test('the trail page reads map, score, dog cautions, hazards, weather, then the rest', () => {
    const html = require('./test-support/trail-page-source')();
    const phones = html.slice(html.indexOf('Phones (4 Dec audit): one reading order'));
    const order = name => Number(phones.split(name + '{order:')[1].split(';')[0]);
    const sequence = [
      '.td2 .td2-map-stack>.td2-mapcard', '.td2 .td2-workspace .td2-plan-stack', '.td2 .td2-story>#td2SafetyCard',
      '.td2 .td2-story>.td2-logistics', '.td2 .td2-map-stack>#mobileWeatherSlot', '.td2 .td2-story>#td2AboutCard',
      '.td2 .td2-story>#td2WhenCard', '.td2 .td2-story #td2PhotosCard', '.td2 .td2-story #td2ReviewsCard',
      '.td2 .td2-map-stack>#tdElevationPanel', '.td2 .td2-map-stack>#nearbyWalks',
    ].map(order);
    expect(sequence).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  test('the signed-in homepage scrolls as one page on the website; the app keeps its sliding list', () => {
    const css = read('homepage-editorial.css');
    expect(css).toContain('html:not(.orma-app) body.mhome-active:not(.li-location-needed){overflow:visible;height:auto;}');
    expect(css).toMatch(/html:not\(\.orma-app\) body\.mhome-active #returningCustomerHomepage \.li-map\{position:relative;[^}]*height:210px;/);
    expect(css).toMatch(/html:not\(\.orma-app\) body\.mhome-active #returningCustomerHomepage \.li-list\{\s*position:static;height:auto !important;/);
    const js = read('homepage-mobile.js');
    expect(js).toContain("return !document.documentElement.classList.contains('orma-app');");
    expect(js).toContain('if(flowLayout()){');
  });

  test('the footer folds on a phone and stays whole without the script', () => {
    const css = read('styles.css');
    expect(css).toContain('.hp-footer--fold .hp-footer-grid>div:not(:first-child):not(.is-open)>.hp-footer-links{display:none;}');
    const js = read('mobile-nav.js');
    expect(js).toContain("footer.classList.toggle('hp-footer--fold', on);");
    expect(js).toContain("heading.setAttribute('aria-expanded', String(open));");
  });
});

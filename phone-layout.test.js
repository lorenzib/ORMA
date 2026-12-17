'use strict';
// The Trails page (browse-trails.html) was retired on 11 Dec 2026 (one Explore screen); its checks were removed.

// The phone layouts the owner chose on 4 December ("A, build as shown"):
// compact rows on Trails, bottom sheets for every choice, one reading order
// on the trail page, a scrolling signed-in homepage and a folding footer.
const fs = require('fs');
const path = require('path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');

describe('phone layouts', () => {
  test('one row of chips fits the screen; the rest are inside Filters (option B)', () => {
    // The phone website has the app's Explore since 16 Dec 2026: no chip row
    // of its own, the place and the day stay in the title.
    const home = read('homepage-editorial.css');
    expect(home).not.toContain('.li-chipscroll');
    expect(read('homepage-mobile.js')).not.toContain('liChipScroll');
    const index = read('index.html');
    for(const id of ['liQuickSeason', 'liQuickMulti', 'liQuickLifts']) expect(index).toContain(`class="li-quick-filter li-quick-filter--web" id="${id}"`);
    // The app and wide screens never show them: they have chips or questions.
    expect(read('discovery-filters.css')).toContain('#liFiltersMenu .li-quick-filter--web{display:none;}');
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

  test("the phone website has the app's Explore: the map with the list sliding over it (owner, 16 Dec 2026)", () => {
    const css = read('homepage-editorial.css');
    // The one scrolling page of 4 Dec is gone.
    expect(css).not.toContain('body.mhome-active:not(.li-location-needed){overflow:visible;height:auto;}');
    expect(css).not.toMatch(/body\.mhome-active #returningCustomerHomepage \.li-map\{position:relative;/);
    const js = read('homepage-mobile.js');
    expect(js).not.toContain('flowLayout');
    // The app's rules, said again for a phone browser only.
    const phone = css.slice(css.indexOf("Phone website: the app's Explore"), css.indexOf('/* Where, the season'));
    expect(phone).toMatch(/^@media \(max-width:700px\)\{$/m);
    for(const rule of [
      // No tab bar on the website (17 Dec 2026): the screen runs to the bottom.
      'html:not(.orma-app) body.mhome-active{--app-tab:0px;}',
      'html:not(.orma-app) body.mhome-active .li-map{bottom:var(--app-tab);}',
      'html:not(.orma-app) body.mhome-active .li-list{bottom:var(--app-tab);padding-bottom:0;}',
      'html:not(.orma-app) body.mhome-active #liNewWrap,',
      'html:not(.orma-app) body.mhome-active .li-row .li-why-toggle,',
      'html:not(.orma-app) #trailMap .app-map-tools{position:absolute;top:10px;left:10px;',
      'html:not(.orma-app) #liFiltersMenu .li-seg--choices{display:grid !important;',
      'html:not(.orma-app) .topnav > .li-search.app-header-search{',
    ]) expect(phone).toContain(rule);
    // The computer website keeps its chip bar: those rules are wide-screen only now.
    expect(css).toMatch(/@media \(min-width:701px\)\{\s*html:not\(\.orma-app\) #returningCustomerHomepage #liToolbar\{\s*grid-template-columns:minmax\(0,1fr\) auto auto;/);
    // Cards carry On the map and Directions on every phone.
    const script = read('script.js');
    expect(script).toContain('const inApp = liAppExplore();');
  });

  test('the footer folds on a phone and stays whole without the script', () => {
    const css = read('styles.css');
    expect(css).toContain('.hp-footer--fold .hp-footer-grid>div:not(:first-child):not(.is-open)>.hp-footer-links{display:none;}');
    const js = read('mobile-nav.js');
    expect(js).toContain("footer.classList.toggle('hp-footer--fold', on);");
    expect(js).toContain("heading.setAttribute('aria-expanded', String(open));");
  });
});

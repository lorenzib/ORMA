'use strict';

// The phone audit of 4 December: things a phone user tripped over on every
// page. These hold the rules that fixed them in place.
const fs = require('fs');
const path = require('path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const css = read('styles.css');

describe('phone polish', () => {
  test('no field is under 16px on a phone, so iOS does not zoom the page', () => {
    expect(css).toMatch(/@media \(max-width:700px\)\{\s*input:not\(\[type="checkbox"\]\)[^{]*,select,textarea\{font-size:16px !important;\}/);
  });

  test('the header does not repeat the page name, on a phone or anywhere', () => {
    // The top bar (owner, 5 Dec) has the logo only; an old cached page that
    // still carries the name never shows it.
    expect(css).toContain('.topnav .topnav-page{display:none;}');
  });

  test('a collection card keeps its photo credit clear of the buttons', () => {
    expect(css).toMatch(/\.collection-list-card__credit\{grid-column:1\/-1;grid-row:4;font-size:12px;\}/);
  });

  test('the three search fields share one short hint, in both languages', () => {
    const i18n = read('i18n.js');
    for(const key of ['browse.search.ph', 'hp.search.ph', 'page.index.searchByTrailAreaOr']){
      expect(i18n).toContain(`'${key}': 'Search walks or places'`);
      expect(i18n).toContain(`'${key}': 'Cerca passeggiate o luoghi'`);
    }
  });

  test('small controls get a finger-sized target without changing size', () => {
    expect(css).toMatch(/\.li-heart\)::after\{\s*content:"";position:absolute;left:0;right:0;top:50%;height:44px;/);
  });

  test('homepage search results drop the keyboard hint and stack on a phone', () => {
    expect(css).toMatch(/\.hp-sug-key\{display:none;\}/);
    expect(css).toMatch(/\.hp-sug-item\{display:grid;grid-template-columns:48px minmax\(0,1fr\);/);
  });

  test('the record map keeps its style switch off the map credit', () => {
    expect(read('walk.html')).toContain('#wrMap .wr-style-switch{bottom:40px;}');
  });

  test('the offline rows in More carry an icon', () => {
    expect(require('./test-support/trail-page-source')()).toContain('.td2-more-menu .offline-package .td2-more-item::before{content:"";');
  });
});

const fs = require('fs');
const path = require('path');

// Guest homepage, ideas first (owner, 4 Dec 2026). The live map that sat under
// the hero (28 Nov) made the page five phone screens long; a guest now gets
// picture tiles, the week's walks, and a card that opens the Trails page map.
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('guest homepage: ideas first', () => {
  const html = read('index.html');
  const guest = html.slice(html.indexOf('id="newCustomerHomepage"'), html.indexOf('id="returningCustomerHomepage"'));
  const controller = read('homepage-search.js');
  const css = read('homepage-editorial.css');

  test('no live map loads for guests, in either language', () => {
    expect(guest).not.toContain('id="hpMap"');
    expect(guest).not.toContain('hp-map-section');
    expect(guest).not.toContain('id="hpTopWalks"');
    expect(read('it/index.html')).not.toContain('id="hpMap"');
    expect(controller).not.toContain("containerId: 'hpMap'");
    expect(css).not.toContain('.hp-map-section');
  });

  test('a card opens the Trails page on its map', () => {
    expect(controller).toContain('<a class="hp-mapcard" href="browse-trails.html#map">');
    expect(controller).toContain("t('hp.map.title', 'Every walk, coloured for your dog')");
    expect(read('browse-trails.html')).toMatch(/if\(window\.location\.hash === '#map'\)\{\s*const mapView = document\.querySelector\('\[data-browse-view="map"\]'\);\s*if\(mapView\) mapView\.click\(\);/);
  });

  test('the ideas are in-season collections, then the season\'s themes, each with its own photo', () => {
    expect(controller).toContain('function weeklyIdeas(featuredCollection)');
    expect(controller).toContain('catalogue.fitsMonth(c, month)');
    expect(controller).toContain('PAUSED_FEATURE_COUNTRIES.indexOf(c.countryCode) !== -1');
    expect(controller).toContain('used[cover.t.imageIcon] = true;');
    // Two across on a phone, so never an odd tile left alone.
    expect(controller).toContain('ideas.slice(0, ideas.length >= 4 ? 4 : (ideas.length >= 2 ? 2 : 0))');
    expect(controller).toContain('href="collections.html">');
  });

  test('tiles are four across, two on a phone, and nothing runs off the side', () => {
    expect(css).toContain('.hp-ideas-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;}');
    expect(css).toMatch(/@media \(max-width:900px\)\{\s*\.hp-ideas-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\);\}/);
  });

  test('on a phone the week\'s walks are compact rows with the verdict beside the photo', () => {
    expect(css).toContain('.hp-featured .hp-ccard.tcard{flex-direction:row;align-items:stretch;min-height:100px;}');
    expect(css).toContain('.hp-featured .hp-ccard .tcard__photo{position:static;flex:0 0 100px;width:100px;aspect-ratio:auto;}');
    expect(css).toContain('.hp-featured .hp-coll-sub,.hp-featured .hp-coll-rank-row{display:none;}');
    expect(controller).toContain("el.content.addEventListener('click', onContentClick);");
  });
});

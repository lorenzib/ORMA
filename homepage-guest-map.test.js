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
    expect(controller).toContain('function weeklyIdeas(featuredCollection, featuredWalks)');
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

  // Owner, 5 Dec 2026: "this is repetitive". The Winter walks tile sat above
  // the Winter walks collection, two tiles used photographs of the featured
  // walks, and two covers were village streets.
  test('nothing on the page is shown twice, and covers are landscapes', () => {
    // The featured walks' photographs are taken before any tile is chosen.
    expect(controller).toContain('var ideas = weeklyIdeas(collection, feat);');
    expect(controller).toContain("(featuredWalks || []).forEach(function (entry) { if (entry.t.imageIcon) used[entry.t.imageIcon] = true; });");
    expect(controller.indexOf('var feat = featured(collection);')).toBeLessThan(controller.indexOf('var ideas = weeklyIdeas(collection, feat);'));
    // A tile is never the theme of the collection featured below it.
    expect(controller).toContain('if (chip.theme && featuredCollection && chip.theme === featuredCollection.id) return;');
    // Covers are named landscapes; a place tile needs one or is left out.
    expect(controller).toContain('var IDEA_COVERS = {');
    expect(controller).toContain('var cover = named || (chip.query ? null : withPhoto[0]);');
    expect(controller).not.toMatch(/winter\|snow\|neve\|schnee/);
    // Every tile says how many walks it opens, counted like the Trails page.
    expect(controller).toContain('var matching = withChip(chip, rankedList);');
    expect(controller).toContain('count: matching.length, href: withChip(chip, browseHref)');
  });

  test('the named cover walks exist', () => {
    const ids = [...controller.slice(controller.indexOf('var IDEA_COVERS = {'), controller.indexOf('function weeklyIdeas')).matchAll(/'([a-z0-9-]{6,})'/g)].map(m => m[1]).filter(id => id !== 'below-snow');
    expect(ids.length).toBeGreaterThan(8);
    const index = read('data/search-index.js');
    expect(ids.filter(id => !index.includes('"' + id + '"'))).toEqual([]);
  });
});

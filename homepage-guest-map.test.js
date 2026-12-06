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

  // Owner, 5 Dec 2026: a preview instead of three steps and a map card, one
  // real walk with its verdict and the things that decided it. Owner, 6 Dec:
  // the map is that walk on a real map ("not accurate, just a sketch"), the
  // trail page's base and line from explore-map.js, loaded when it is near.
  test('the preview shows the walk on a real map and its score', () => {
    expect(controller).not.toContain('function previewMapSvg()');
    expect(controller).toContain('\'<span class="hp-preview-canvas" id="hpPreviewMap"></span></a>\'');
    expect(controller).toContain("explore.setSelected(map, trail, { routeColor: colour, fit: false });");
    expect(controller).toContain("runtime.whenVisible(box, function () {");
    expect(controller).toContain('mountPreviewMap(previewWalkShown);');
    expect(controller).toContain("tx('See how a walk fits your dog')");
    expect(controller).toContain("tx('See how a walk fits {name}', { name: name })");
    expect(controller).toContain("decision.present(verdict.recommendation, { translate: window.t, dogName: dog })");
    expect(controller).toContain("'<a class=\"hp-how-link\" href=\"how-scoring-works.html\">' + esc(tx('How ORMA scores a walk →'))");
    expect(controller).not.toContain('hp-mapcard');
    expect(controller).not.toContain('hp-steps');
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
    expect(css).toMatch(/@media \(max-width:900px\)\{\s*\.hp-ideas-grid,\.hp-ideas-grid--lead\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\);\}/);
  });

  // White is for what can be tapped (owner, 5 Dec 2026): the collection is
  // the first tile, twice as wide, not a white panel of its own.
  test('this week\'s collection is the first, wide tile and there is no featured block', () => {
    expect(controller).toContain("lead = { wide: true, kicker: tx('This week’s collection'), title: featuredCollection.title, image: featuredCollection.coverImage,");
    expect(controller).toContain("href: 'collections.html?collection=' + encodeURIComponent(featuredCollection.id) };");
    expect(controller).toContain('return lead ? [lead].concat(tiles) : tiles;');
    expect(controller).toContain('el.content.innerHTML = ideasHtml + previewHtml(feat);');
    expect(controller).not.toContain('hp-featured');
    expect(css).toContain('.hp-ideas-grid--lead{grid-template-columns:repeat(6,minmax(0,1fr));}');
    expect(css).toContain('.hp-ideas-grid--lead .hp-idea--wide{grid-column:span 2;}');
    expect(css).not.toContain('.hp-featured{');
    expect(css).toContain('.hp-preview-card{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);overflow:hidden;background:#fff;');
    expect(controller).toContain("el.content.addEventListener('click', onContentClick);");
  });

  // Owner, 5 Dec 2026: "this is repetitive". The Winter walks tile sat above
  // the Winter walks collection, two tiles used photographs of the featured
  // walks, and two covers were village streets.
  test('nothing on the page is shown twice, and covers are landscapes', () => {
    // The collection's own cover is taken before any tile is chosen.
    expect(controller).toContain('var ideas = weeklyIdeas(collection, []);');
    expect(controller).toContain('used[featuredCollection.coverImage] = true;');
    expect(controller).toContain("(featuredWalks || []).forEach(function (entry) { if (entry.t.imageIcon) used[entry.t.imageIcon] = true; });");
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

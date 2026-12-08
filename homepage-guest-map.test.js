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

  // Owner, 5 Dec 2026: a preview instead of three steps and a map card. A
  // drawn map in the match colours and one real walk with its verdict and the
  // things that decided it.
  test('the preview shows a drawn map and one scored walk, and opens the Trails page on its map', () => {
    expect(controller).toContain('<a class="hp-how-link hp-ideas-all" href="browse-trails.html#map">');
    expect(controller).toContain("tx('How a walk fits your dog')");
    expect(controller).toContain("tx('How a walk fits {name}', { name: state.custom.meta.name })");
    expect(controller).toContain("decision.present(verdict.recommendation, { translate: window.t, dogName: dog })");
    expect(controller).toContain("'<a class=\"hp-how-link\" href=\"how-scoring-works.html\">' + esc(tx('How ORMA scores a walk →'))");
    expect(controller).not.toContain('hp-mapcard');
    expect(controller).not.toContain('hp-steps');
    expect(read('browse-trails.html')).toMatch(/if\(window\.location\.hash === '#map'\)\{\s*const mapView = document\.querySelector\('\[data-browse-view="map"\]'\);\s*if\(mapView\) mapView\.click\(\);/);
  });

  test('the ideas are in-season collections, then the season\'s themes, each with its own photo', () => {
    expect(controller).toContain('function weeklyIdeas(featuredCollection, featuredWalks)');
    expect(controller).toContain('catalogue.fitsMonth(c, month)');
    expect(controller).toContain('PAUSED_FEATURE_COUNTRIES.indexOf(c.countryCode) !== -1');
    expect(controller).toContain('used[cover.t.imageIcon] = true;');
    // A sliding rail (owner, 5 Dec 2026), so an odd count is fine.
    expect(controller).toContain('var tiles = ideas.slice(0, 7);');
    expect(controller).toContain('href="collections.html">');
  });

  // Owner, 5 Dec 2026: "tiles that slide and peek". Four across on a wide
  // screen, the rest a swipe or an arrow away; each tile peeks at its three
  // best walks for the chosen dog.
  test('ideas slide in a rail with arrows, and each tile peeks at its best walks', () => {
    expect(css).toContain('.hp-ideas-grid.hp-ideas-rail{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:calc((100% - 60px) / 4);');
    expect(css).toContain('scroll-snap-type:x mandatory');
    expect(controller).toContain('id="hpIdeasRail"');
    expect(controller).toContain('data-action="ideas-prev"');
    expect(controller).toContain('data-action="ideas-next"');
    expect(controller).toMatch(/a === 'ideas-prev' \|\| a === 'ideas-next'/);
    expect(controller).toContain('function ideaWalks(idea)');
    expect(controller).toContain("tx('Best for {name}'");
    expect(controller).toContain('hp-idea-peek');
  });

  // White is for what can be tapped (owner, 5 Dec 2026): the collection is
  // the first tile, twice as wide, not a white panel of its own.
  test('this week\'s collection is the first, wide tile and there is no featured block', () => {
    expect(controller).toContain("lead = { wide: true, kicker: tx('This week’s collection'), title: featuredCollection.title, image: featuredCollection.coverImage,");
    expect(controller).toContain("href: 'collections.html?collection=' + encodeURIComponent(featuredCollection.id), collection: featuredCollection };");
    expect(controller).toContain('return lead ? [lead].concat(tiles) : tiles;');
    expect(controller).toContain('el.content.innerHTML = ideasHtml + previewHtml(feat);');
    expect(controller).not.toContain('hp-featured');
    expect(css).toContain('.hp-ideas-grid--lead{grid-template-columns:repeat(6,minmax(0,1fr));}');
    expect(css).toContain('.hp-ideas-grid--lead .hp-idea--wide{grid-column:span 2;}');
    expect(css).not.toContain('.hp-featured{');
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
  // Owner, 5 Dec 2026, "1. Score on route": the walk's own line with the
  // places that change its score, and a dog switch that re-scores it.
  test('the route preview marks where the score is decided and re-scores for each dog', () => {
    expect(controller).toContain('function routePlaces(t, rows)');
    expect(controller).toContain("tx('Steepest stretch · {pct}%'");
    expect(controller).toContain("tx('Highest point · {m} m'");
    expect(controller).toContain('function routeWalk()');
    expect(controller).toContain('function withDog(key, work)');
    // Places that share a spot keep both labels readable (start and water, 6 Dec).
    expect(controller).toContain('var marks = labels + placed.map(');
    expect(css).toContain('.hp-route-mark rect,.hp-route-mark path,.hp-route-mark text:not(.hp-route-sign){display:none;}');
    expect(controller).toContain('data-action="route-dog"');
    expect(controller).toContain("a === 'route-dog'");
    expect(css).toContain('.hp-route-card{');
    expect(css).toMatch(/@media \(max-width:520px\)\{[^}]*\.hp-route-key\{/);
  });

  // Owner, 7 Dec 2026: the preview recommends: the walk is a strong option
  // for the visitor's own dog (the highest score wins), from the week's
  // collection or, failing that, the best-ranked walk.
  test('the route preview shows a strong walk for the dog', () => {
    const pick = controller.slice(controller.indexOf('function routeWalk()'), controller.indexOf('function previewHtml(walks)'));
    expect(pick).toContain("verdict.category === 'strong-option'");
    expect(pick).toContain('(strong && !best.strong)');
    expect(pick).toContain('mine > best.mine || (mine === best.mine && spread > best.spread)');
    expect(pick).toContain('rankedList()');
  });

  // Owner, 6 Dec 2026: the drawn background was "not accurate, just a
  // sketch". The route sits on the trail page's map (explore-map.js) with the
  // walk line in its fit colour; the marks are drawn in the map's own pixels;
  // the drawing stays as the fallback; a dog switch keeps the same map.
  test('the route preview is drawn on the real map, marks on the line', () => {
    expect(controller).toContain('<span class="hp-route-basemap" id="hpRouteMap"></span><span class="hp-route-overlay">');
    expect(controller).toContain("explore.setSelected(map, shown.t, { routeColor: shown.colour, fit: false });");
    expect(controller).toContain('xy: function (p) { var q = map.project([Number(p[1]), Number(p[0])]); return [q.x, q.y]; },');
    expect(controller).toContain('runtime.whenVisible(slot, function () {');
    expect(controller).toContain('slot.parentNode.replaceChild(old, slot);');
    expect(controller).toMatch(/section\.outerHTML = previewHtml\(featured\(weeklyCollection\(\)\)\);\s*mountRouteMap\(\);/);
    expect(controller).toMatch(/el\.content\.innerHTML = ideasHtml \+ previewHtml\(feat\);\s*mountRouteMap\(\);/);
    expect(css).toContain('.hp-route-basemap,.hp-route-basemap.maplibregl-map,.hp-route-overlay{position:absolute;inset:0;display:block;}');
  });

});

const fs = require('fs');
const path = require('path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('shared trail-filter experience', () => {
  const vocabulary = [
    'Under 5 km', '5–10 km', '10 km+',
    'Low risk', 'Moderate risk', 'Higher risk',
    'Easy only', 'Up to moderate', 'Demanding is okay',
    '60%+', '75%+', '85%+',
  ];

  test('uses one trigger and panel treatment in all three discovery contexts', () => {
    const homepage = read('index.html');
    const browse = read('browse-trails.html');
    const styles = read('styles.css');

    expect((homepage.match(/discovery-filter-trigger/g) || [])).toHaveLength(2);
    expect((homepage.match(/discovery-filter-panel/g) || [])).toHaveLength(2);
    expect(browse).toContain('id="browseFiltersBtn" class="li-filt discovery-filter-trigger"');
    expect(browse).toContain('id="browseFiltersMenu" hidden');
    expect(styles).toMatch(/\.li-filters-menu\{position:fixed;top:auto;bottom:max\(8px,env\(safe-area-inset-bottom,0px\)\);/);
    expect(styles).toMatch(/\.hp-fpanel\.discovery-filter-panel\{position:fixed;top:auto;bottom:max\(8px,env\(safe-area-inset-bottom,0px\)\);/);
  });

  test('uses one geographic filter treatment on the homepage and Trails', () => {
    const homepage = read('index.html');
    const browse = read('browse-trails.html');
    const collections = read('collections.html');
    const geoStyles = read('geo-filters.css');

    // The signed-in homepage and Trails show Country, Region and Valley beside
    // the search, in the shared geo-filter treatment. Collections is laid out
    // by region instead (owner, 7 Dec 2026) and has no filters at all.
    expect(collections).not.toContain('geo-filter-control');
    [homepage, browse].forEach(html => {
      expect(html).toContain('geo-filters.css?v=20260904-1');
      expect((html.match(/geo-filter-control/g) || [])).toHaveLength(3);
    });
    expect(geoStyles).toContain('width:205px');
    expect(geoStyles).toContain('height:42px');
    expect(geoStyles).toContain('border-radius:999px');
    expect(geoStyles).toContain('color:#3E7A91');
    expect(geoStyles).toContain('border-right:2.5px solid #66776C');
    expect(geoStyles).toContain('width:min(240px,calc(100vw - 32px))');
    expect(geoStyles).toContain('.geo-filter-control:last-child .area-select-menu');
  });

  test('Collections has no filter bar: the page is laid out by region', () => {
    const page = read('collections.html');
    expect(page).not.toContain('collection-area-filters');
    expect(page).not.toContain('data-collection-theme');
    expect(read('collections-page.js')).toContain('class="coll-region"');
  });

  test('gives the homepage a unified search and "+ New" toolbar, not geography pills', () => {
    const styles = read('styles.css');

    expect(styles).toMatch(/\.li-toolbar\{[\s\S]*?display:grid;[\s\S]*?grid-template-columns:minmax\(260px,1fr\) auto;/);
    expect(styles).toContain('"search new";');
    expect(styles).not.toContain('"search country region valley filters quick saved plan record";');
    expect(styles).toContain('.li-mobile-actions{display:contents;}');
    // The slim refine bar carries the decision filters on desktop.
    expect(styles).toContain('.li-chiprow{display:flex;');
  });

  test.each(vocabulary)('keeps “%s” consistent across guest, browse and logged-in filters', label => {
    expect(read('homepage-search.js')).toContain(label);
    expect(read('browse-trails.html')).toContain(label);
    expect(read('script.js')).toContain(label);
  });

  test('keeps shade and water visible outside the expanded filters', () => {
    const homepage = read('index.html');
    const browse = read('browse-trails.html');

    ['Distance', 'Trail level', 'Minimum match']
      .forEach(label => {
        expect(homepage).toContain(label);
        expect(browse).toContain(label);
      });
    // The old trail rating was the steepest stretch under another name; the
    // trail level (trail-level.js) is the one filter for the ground now
    // (owner, 2 Dec 2026).
    expect(homepage).not.toContain('id="liRiskSeg"');
    expect(homepage).not.toContain('id="hpDiffSeg"');
    expect(browse).not.toContain('id="brRiskSeg"');
    expect(homepage).not.toContain('id="liShadeSeg"');
    expect(homepage).not.toContain('id="hpShadeSeg"');
    expect(browse).not.toContain('id="brShadeSeg"');
    expect(homepage).toContain('id="hpWaterToggle" role="switch"');
    expect(browse).not.toContain('id="brWaterToggle"');
    expect(browse).toContain('id="browseQuickShade"');
    expect(browse).toContain('id="browseWater"');
    expect(browse).toContain('id="browseSavedOnly"');
    expect(homepage).toContain('id="liQuickWater"');
    expect(homepage).not.toContain('id="liToggleRows"');
  });

  test('shows a live result count on every apply action', () => {
    expect(read('homepage-search.js')).toContain("el.filtersApply.textContent = tr('hp.filters.showCount', 'Show {count}', { count: countText(n) })");
    expect(read('browse-trails.html')).toContain("filtersApply.textContent = bt('browse.filters.showCount', 'Show {count}', { count: poolCount })");
    expect(read('script.js')).toContain("applyBtn.textContent = displayList.length === 1 ? tx('Show 1 trail') : tx('Show {count} trails', { count: displayList.length })");
  });

  test('keeps both trail toolbars usable at the narrow-tablet breakpoint', () => {
    const styles = read('styles.css');
    const browse = read('browse-trails.html');

    expect(styles).toContain('grid-template-columns:repeat(6,minmax(0,1fr))');
    expect(styles).toContain('.li-search{grid-column:1/-1;width:100%;max-width:none;}');
    // Browse is one row at every width (search, Area, Filters, Saved); on a
    // phone the search takes its own line and the other three share the next.
    expect(browse).toContain('#browseTools{display:flex;flex-wrap:nowrap;align-items:center;gap:8px;}');
    expect(browse).toMatch(/@media\(max-width:760px\)\{\s*#browseTools\{flex-wrap:wrap;\}\s*#browseTools>\.browse-search-group\{flex:1 1 100%;\}/);
    expect(read('discovery-filters.css')).toContain('overflow-y:auto;\n  overscroll-behavior:contain;');
  });

  test('routes the guest homepage through the one shared discovery filter', () => {
    const homepage = read('index.html');
    const search = read('homepage-search.js');

    // The shared filter is now loaded on the homepage and used for the guest
    // catalogue, instead of a second hand-rolled predicate.
    expect(homepage).toContain('discovery-filters.js');
    expect(search).toContain('window.DoloPawsDiscoveryFilters');
    expect(search).toContain('filters.matches(t, fstate, options)');
  });

  test('gives the guest homepage the same Duration default as Browse and the map', () => {
    const homepage = read('index.html');
    const search = read('homepage-search.js');

    // Duration control present and leading the panel, defaulting to day hikes.
    expect(homepage).toContain('id="hpDurationSeg"');
    expect(search).toContain("duration: 'day'");
    expect(search).toContain("DURATION_SEG");
    expect(search).toContain("{ label: t('hp.filters.dayHikes', 'Day hikes'), v: 'day' }");
    expect(search).toContain("{ label: t('hp.filters.multiDay', 'Multi-day'), v: 'multi' }");
    // Reset returns to the day-hike default, and it counts as an active filter
    // only when switched to multi-day.
    expect(search).toContain("state.duration = 'day'");
    expect(search).toContain("state.duration !== 'day'");
  });

  test('the shared filter hides multi-day routes from the default guest catalogue', () => {
    const fs = require('fs');
    const path = require('path');
    const vm = require('vm');
    const ctx = { console };
    ctx.window = ctx; ctx.globalThis = ctx;
    vm.createContext(ctx);
    ['trust/evidence-v1.js', 'scoring/recommendation-v1.js',
      'scoring/recommendation-adapters-v1.js', 'discovery-filters.js']
      .forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, f), 'utf8'), ctx));
    const F = ctx.DoloPawsDiscoveryFilters;
    // Runtime-shaped trails, exactly what the guest homepage bundle holds.
    const dayHike = { id: 'd', name: 'Braies Loop', region: 'dolomites', distance: 4, terrainRank: 0, safetyLevel: 'low-risk', waterSources: [] };
    const longRoute = { id: 'l', name: 'Sentiero Alpago Natura', region: 'dolomites', distance: 71.2, terrainRank: 2, safetyLevel: 'moderate', waterSources: [] };
    expect(F.matches(dayHike, { duration: 'day' })).toBe(true);
    expect(F.matches(longRoute, { duration: 'day' })).toBe(false);
    expect(F.matches(longRoute, { duration: 'multi' })).toBe(true);
  });

  test('routes the logged-in homepage decision filters through the same shared filter', () => {
    const script = read('script.js');
    // The refine bar's duration/distance/rating/terrain/shade now defer to
    // DoloPawsDiscoveryFilters.matches instead of a fourth hand-rolled predicate.
    expect(script).toContain('window.DoloPawsDiscoveryFilters');
    expect(script).toContain('filters.matches(x, liRefineState(), { chairliftSafe: liChairliftSafe })');
    expect(script).toContain('displayList = displayList.filter(x => liMatchesRefineFilters(x));');
    // Water on route is part of the shared refine state now (a mapped-water
    // presence filter), so it is no longer a separate local post-filter.
    expect(script).toContain('water: liFilters.water,');
    expect(script).not.toContain('if(liFilters.water) displayList = displayList.filter(');
    // Only match% stays local, scored on this runtime catalogue.
    expect(script).toContain('if(liFilters.minMatch > 0) displayList = displayList.filter(x => x.score >= liFilters.minMatch);');
  });

  test('water on route is one mapped-water presence filter on every surface', () => {
    // The reviewed-water gate is gone from the shared filter: "Water" means the
    // same "a water point is mapped" test on Browse and both homepages.
    const filters = read('discovery-filters.js');
    expect(filters).not.toContain("!hasWater || !verified(parts, 'water')");
    expect(filters).toContain("if(!hasWater) return false;");
    // All three surfaces feed water into that shared filter, not a local check.
    expect(read('script.js')).toContain('water: liFilters.water,');
    expect(read('homepage-search.js')).toContain('water: state.hasWater,');
    expect(read('browse-trails.html')).toContain('water: waterOnly,');
  });

  test('styles every Filters panel from one shared stylesheet, with SVG icons only', () => {
    const shared = read('discovery-filters.css');
    const panelOf = (html, id) => {
      const start = html.indexOf(`id="${id}"`);
      return html.slice(start, html.indexOf('</button>\n', html.indexOf('Show trails</button>', start)));
    };
    const panels = [
      panelOf(read('browse-trails.html'), 'browseFiltersMenu'),
      panelOf(read('index.html'), 'hpFiltersPanel'),
      panelOf(read('index.html'), 'liFiltersMenu'),
    ];
    ['browse-trails.html', 'index.html'].forEach(file => {
      expect(read(file)).toContain('<link rel="stylesheet" href="discovery-filters.css">');
    });
    expect(read('pages-public-manifest.json')).toContain('"discovery-filters.css"');
    panels.forEach(panel => {
      expect(panel).not.toMatch(/[\u{1F300}-\u{1FAFF}☀-➿]/u);
      (panel.match(/data-dp-icon-size="\d+"/g) || []).forEach(size => expect(size).toBe('data-dp-icon-size="20"'));
    });
    // One heading style and one pill for options and quick filters alike.
    expect(shared).toContain(':is(.li-fsec,.hp-fsec,.browse-filter-group__title)');
    expect(shared).toContain(':is(.li-segbtn,.hp-segbtn,.li-quick-filter,.browse-quick-filter){');
    expect(shared).toContain('min-height:var(--filter-chip-h);');
    expect(read('browse-trails.html')).not.toContain('class="browse-filter-group__title"');
    expect(read('index.html')).toContain('<div class="li-fsec" data-i18n="browse.filters.quick">Quick filters</div>');
  });

  test('Reset all clears the Trails quick filters and a chosen option keeps the panel open', () => {
    const browse = read('browse-trails.html');
    const reset = browse.slice(browse.indexOf("filtersReset.addEventListener('click'"), browse.indexOf("const filtersApply"));
    expect(reset).toContain("durationValue = 'day'; liftsValue = '';");
    expect(reset).toContain('waterOnly = false;');
    expect(browse).toContain('if(!e.target.isConnected) return;');
  });
});

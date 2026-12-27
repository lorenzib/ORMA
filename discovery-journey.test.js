const fs = require('fs');
const path = require('path');

function source(file){
  return fs.readFileSync(path.join(__dirname, file), 'utf8');
}

describe('UX-01 canonical discovery integration', () => {
  test('the guest homepage delegates submitted discovery state to Browse', () => {
    const homepage = source('index.html');
    const controller = source('homepage-search.js');

    expect(homepage.indexOf('discovery-state.js')).toBeLessThan(homepage.indexOf('homepage-search.js'));
    expect(controller).toContain('DoloPawsDiscoveryState.browseHref');
    expect(controller).toContain('window.location.href = browseHref()');
  });

  // One Explore screen (owner, 11 Dec 2026): the Trails page is retired. The
  // address the homepage and every old link build still names it; the page
  // forwards to the list with the same state, and the list reads it once.
  test('a discovery link reaches the one list with its state intact', () => {
    const vm = require('vm');
    const state = require('./discovery-state.js');
    const href = state.browseHref({ search:'lago', distance:'u5', water:true, theme:'winter-walks' });
    const [file, query = ''] = href.split('?');
    expect(file).toBe('browse-trails.html');

    const forwarding = (source('browse-trails.html').match(/<script\b[^>]*>([\s\S]*?)<\/script[^>]*>/i) || [])[1];
    let target = null;
    const window = { location:{ pathname:'/' + file, search:query ? '?' + query : '', replace:url => { target = url; } } };
    vm.runInNewContext(forwarding, { window, URLSearchParams });
    expect(target.startsWith('./?view=explore&')).toBe(true);

    // What the list is handed normalises to what the link was built from.
    const sent = new URLSearchParams(target.split('?')[1]);
    const arrived = state.normalize(sent);
    const asked = state.normalize(new URLSearchParams(query));
    expect(arrived).toEqual(asked);
    expect(arrived.search).toBe('lago');
    expect(arrived.distance).toBe('u5');
    expect(arrived.water).toBe(true);
    expect(arrived.theme).toBe('winter-walks');
  });

  test('the list reads that state through the shared reader and applies it', () => {
    const list = source('script.js');
    const start = list.indexOf('(function liReadAddressState(){');
    expect(start).toBeGreaterThan(-1);
    const reader = list.slice(start, list.indexOf('})();', start));
    expect(reader).toContain('window.DoloPawsDiscoveryState');
    expect(reader).toContain('reader.normalize(params)');
    expect(reader).toContain('if(state.search) liQuery = state.search;');
    expect(reader).toContain('if(state.water) liFilters.water = true;');
    expect(reader).toContain('if(state.theme) liTheme = state.theme;');
    // A filtered link shows the whole answer, not the top picks.
    expect(reader).toContain('showFullList = true;');
    const homepage = source('index.html');
    expect(homepage.indexOf('<script src="discovery-state.js')).toBeLessThan(homepage.indexOf('<script src="script.js'));
  });

  test('Collections opens dedicated editorial pages instead of Browse filters', () => {
    const collections = source('collections.html');
    const detail = source('collection.html');
    const homepage = source('homepage-search.js');

    expect(collections).toContain('class="collections-grid"');
    expect(collections).toContain('collections-page.js');
    expect(collections).not.toContain('browse-trails.html?collection=');
    // collection.html is a redirect stub now, collections render inline on
    // collections.html, so the old detail shell and its script are gone.
    expect(detail).toContain("window.location.replace(id ? 'collections.html?collection='");
    expect(detail).not.toContain('<script src=');
    expect(homepage).toContain('catalogue.trailsFor(collection, trails)');
    expect(homepage).toContain("'collections.html?collection=' + encodeURIComponent(featuredCollection.id)");
    expect(collections).not.toContain('clGrid');
    expect(collections).not.toContain('scoreTrail');
  });

  test('active experiments remain excluded and retired previews are absent', () => {
    const config = source('_config.yml');

    expect(config).toMatch(/- experiments\s*$/m);
    expect(fs.existsSync(path.join(__dirname, 'ORMA Homepage - Split Hero.html'))).toBe(false);
    expect(fs.existsSync(path.join(__dirname, 'dolopaws-combined-preview.html'))).toBe(false);
  });
});

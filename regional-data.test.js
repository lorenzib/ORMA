const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { loadProductionTrails } = require('./scripts/load-production-trails');
const { loadSlugOverrides, overriddenName, overriddenGloss } = require('./scripts/trail-slug-overrides');

const root = __dirname;
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
  // The homepage map's base and layers live in explore-map.js, shared with the Trails page.
  + (file === 'script.js' ? '\n' + fs.readFileSync(path.join(root, 'explore-map.js'), 'utf8') : '');
const json = file => JSON.parse(read(file));

function loadRegionalTrailFile(file) {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read(file), context, { filename: file });
  return JSON.parse(JSON.stringify(context.window.trails));
}

function loadRegionalLiftFile(file) {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read(file), context, { filename: file });
  return JSON.parse(JSON.stringify(context.window.gondolas));
}

function loadTrailDetailFile(file) {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(read(file), context, { filename: file });
  return JSON.parse(JSON.stringify(context.window.trails));
}

function loadCanonicalTrails() {
  return loadProductionTrails(root);
}

describe('DATA-03 regional runtime boundaries', () => {
  const manifest = json('data/regions-manifest.json');

  test('manifest maps every published trail to exactly one regional payload', () => {
    const canonical = loadCanonicalTrails();
    // Every region the manifest names, so a region added to regions-config.js
    // is held to the same rule without editing this list.
    const regions = Object.keys(manifest.regions);
    expect(regions).toEqual(expect.arrayContaining(['dolomites', 'savoy', 'lombardy', 'aosta', 'piedmont', 'frenchalps']));
    const byRegion = Object.fromEntries(regions.map(region =>
      [region, loadRegionalTrailFile(`data/regions/${region}-trails.js`)]));
    const ids = Object.values(byRegion).flat().map(trail => trail.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const region of regions) {
      expect(byRegion[region]).toHaveLength(manifest.regions[region].trailCount);
      expect(byRegion[region].every(trail => trail.region === region)).toBe(true);
    }
    expect(Object.keys(manifest.trailRegion)).toHaveLength(canonical.length);
    expect(new Set(ids)).toEqual(new Set(canonical.filter(trail => !trail.withdrawal).map(trail => trail.id)));
  });

  test('a withdrawn walk is in no list a reader can search or see on the map', () => {
    const withdrawn = loadCanonicalTrails().filter(trail => trail.withdrawal).map(trail => trail.id);
    expect(withdrawn.length).toBeGreaterThan(0);
    const context = { window: {} };
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(path.join(root, 'data/search-index.js'), 'utf8'), context);
    const searchable = new Set(Array.from(context.window.ORMA_SEARCH_INDEX, row => row[0]));
    expect(withdrawn.filter(id => searchable.has(id))).toEqual([]);
    // It has no page, and its old address says the trail is not here.
    expect(withdrawn.filter(id => !manifest.noPage.includes(id))).toEqual([]);
    expect(fs.readFileSync(path.join(root, 'trail.js'), 'utf8')).toContain('if(!trail || trail.withdrawal){');
  });

  test('each region owns separate trail, water, amenity and dog-route assets', () => {
    for (const region of Object.keys(manifest.regions)) {
      const entry = manifest.regions[region];
      expect(entry.trails).toContain(`${region}-trails.js`);
      expect(entry.water).toContain(`${region}-water.geojson`);
      expect(entry.hutsBars).toContain(`${region}-huts-bars.geojson`);
      expect(entry.dogRoutes).toMatch(/dog-friendly-routes/);
      [entry.trails, entry.water, entry.hutsBars, entry.dogRoutes].forEach(file => {
        expect(fs.existsSync(path.join(root, file.split('?')[0]))).toBe(true);
      });
    }
  });

  test('detail pages can load a single published trail before the regional catalogue', () => {
    for (const region of Object.keys(manifest.regions)) {
      const entry = manifest.regions[region];
      const detailEntries = Object.entries(entry.details || {});
      // A withdrawn walk keeps its detail file, so there can be more than are listed.
      expect(detailEntries.map(([trailId]) => trailId).sort())
        .toEqual(Object.keys(manifest.trailRegion).filter(id => manifest.trailRegion[id] === region).sort());
      detailEntries.forEach(([trailId, file]) => {
        expect(fs.existsSync(path.join(root, file.split('?')[0]))).toBe(true);
        const payload = loadTrailDetailFile(file.split('?')[0]);
        expect(payload).toHaveLength(1);
        expect(payload[0].id).toBe(trailId);
      });
    }
  });

  test('renamed trails carry their published name in the regional and detail payloads', () => {
    // The static page names a trail from data/trail-slug-overrides.json; the
    // dynamic page and the cards read these payloads, so they must say the same.
    const overrides = loadSlugOverrides(root);
    const renamed = Object.keys(overrides.trails)
      .filter(trailId => overriddenName(overrides, trailId) && manifest.trailRegion[trailId]);
    expect(renamed.length).toBeGreaterThan(0);
    // The trail this was found on, by its published address.
    expect(renamed).toContain(manifest.slugToId['raststeinweg-loop-schenna']);
    const byRegion = {};
    for (const trailId of renamed) {
      const region = manifest.trailRegion[trailId];
      byRegion[region] = byRegion[region] || loadRegionalTrailFile(`data/regions/${region}-trails.js`);
      const listed = byRegion[region].find(trail => trail.id === trailId);
      const [detail] = loadTrailDetailFile(manifest.regions[region].details[trailId].split('?')[0]);
      for (const payload of detail.withdrawal ? [detail] : [listed, detail]) {
        expect({ id: trailId, name: payload.name }).toEqual({ id: trailId, name: overriddenName(overrides, trailId) });
        const gloss = overriddenGloss(overrides, trailId);
        if (gloss) expect(payload.nameGloss).toBe(gloss);
      }
    }
  });

  test('regional trail payloads include the lift lines and station endpoints used by maps', () => {
    const dolomites = loadRegionalLiftFile('data/regions/dolomites-trails.js');
    const savoy = loadRegionalLiftFile('data/regions/savoy-trails.js');
    expect(dolomites.length).toBeGreaterThan(0);
    expect(savoy.length).toBeGreaterThan(0);
    expect(dolomites.every(lift => lift.from.lng >= 9 && lift.to.lng >= 9)).toBe(true);
    expect(savoy.every(lift => lift.from.lng < 9 && lift.to.lng < 9)).toBe(true);
    [...dolomites, ...savoy].forEach(lift => {
      expect(lift.from).toEqual(expect.objectContaining({ lat:expect.any(Number), lng:expect.any(Number) }));
      expect(lift.to).toEqual(expect.objectContaining({ lat:expect.any(Number), lng:expect.any(Number) }));
    });
  });

  test('scoped route-reference verification reaches the regional trail payload without verifying the whole trail', () => {
    const trail = loadRegionalTrailFile('data/regions/dolomites-trails.js')
      .find(item => item.id === 'osm-9511973');
    expect(trail.ormaVerified).not.toBe(true);
    expect(trail.routeRefSegments).toEqual(expect.arrayContaining([
      expect.objectContaining({ ref:'15A', path:expect.any(Array) }),
    ]));
    expect(trail.routeRefSegments[0].source).toEqual(expect.objectContaining({
      url:'https://api.openstreetmap.org/api/0.6/relation/9511973/full',
      checkedAt:'2026-09-01',
    }));
  });

  test('mapped Waymarked Trails numbers reach trail-detail payloads', () => {
    const all = ['data/regions/dolomites-trails.js', 'data/regions/savoy-trails.js']
      .flatMap(loadRegionalTrailFile);
    expect(all.every(trail => typeof trail.routeNumberStatus === 'string')).toBe(true);
    expect(all.find(trail => trail.id === 'osm-1116675')).toEqual(expect.objectContaining({
      routeRefs:['19'],
      routeNumberStatus:'mapped-relation-ref',
    }));
    expect(all.find(trail => trail.id === 'osm-16363583')).toEqual(expect.objectContaining({
      routeNumberStatus:'official-landmark-route',
      routeNumberSource:expect.objectContaining({ name:'Le Marais de Pré Lombard' }),
      routeNumberGuidance:expect.objectContaining({mode:'landmarks'}),
    }));
  });

  test('verified trails publish actionable numbered or landmark route guidance', () => {
    const all = ['data/regions/dolomites-trails.js', 'data/regions/savoy-trails.js']
      .flatMap(loadRegionalTrailFile);
    const verified=all.filter(trail=>trail.ormaVerified===true);
    expect(verified.length).toBeGreaterThan(0);
    verified.forEach(trail=>{
      expect(trail.routeNumberGuidance).toEqual(expect.objectContaining({
        mode:expect.stringMatching(/^(numbered|landmarks)$/),
        start:expect.any(String),sequence:expect.any(String),switches:expect.any(String),
        // Dated by whoever read it: the August batch on 2026-09-04, later hand
        // audits on their own day. Any read date will do; none will not.
        sources:expect.arrayContaining([expect.objectContaining({url:expect.stringMatching(/^https:\/\//),reviewedAt:expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/)})]),
      }));
    });
  });

  test('published Lago di Braies payload carries its official route numbers', () => {
    const trail = loadRegionalTrailFile('data/regions/dolomites-trails.js')
      .find(item => item.id === 'lago-braies');
    expect(trail.routeRefs).toEqual(['1', '19']);
    expect(trail.routeSource).toEqual(expect.objectContaining({
      provider:'Südtirol official tourism portal',
      url:expect.stringContaining('suedtirol.info'),
    }));
  });

  test('discovery surfaces request all regions; the detail page loads one', () => {
    // The homepage's unified search and map replaced its region dropdown, so it
    // loads every region. Only the detail page
    // still primes a single trail's region for a fast first paint.
    expect(read('index.html')).toContain('data-default-region="all"');
    expect(read('trail.html')).toContain('data-default-region="trail"');
    expect(read('trail.html')).not.toContain('osm-trails-savoy-data.js');
  });

  test('runtime POI consumers request the selected regional asset', () => {
    expect(read('script.js')).toContain("DoloPawsRegionalData.poiUrl(emRegion(), 'water')");
    expect(read('script.js')).toContain("DoloPawsRegionalData.poiUrl(emRegion(), 'huts-bars')");
    expect(read('detail-pois.js')).toContain("regionalPoiUrl('water')");
    expect(read('detail-pois.js')).toContain("regionalPoiUrl('huts-bars')");
    expect(read('dog-routes-layer.js')).toContain("poiUrl(activeRegion, 'dog-routes')");
  });

  test("dog routes fall back to the shared file when the region has none (the Trails page's 'all')", () => {
    const requested = [];
    const sandbox = {
      window: { DoloPawsRegionalData: { poiUrl: region => (region === 'savoy' ? 'dog-friendly-routes-savoy.geojson' : null) } },
      fetch: url => { requested.push(url); return new Promise(() => {}); },
      console,
    };
    vm.createContext(sandbox);
    vm.runInContext(read('dog-routes-layer.js'), sandbox);
    const map = { getSource: () => null };
    sandbox.initializeDogRoutes(map, 'all');
    sandbox.initializeDogRoutes(map, 'savoy');
    expect(requested).toEqual(['./dog-friendly-routes.geojson', 'dog-friendly-routes-savoy.geojson']);
  });

  test('background route overlays do not open third-party route popups', () => {
    const layer = read('dog-routes-layer.js');
    expect(layer).toContain("id: 'dog-routes-line'");
    expect(layer).not.toContain("map.on('click', 'dog-routes-line'");
    expect(layer).not.toContain('View on Waymarked Trails');
    expect(layer).not.toContain('new maplibregl.Popup');
  });

  test('static generation still reads the complete canonical source catalog', () => {
    const generator = read('scripts/generate-trail-pages.js');
    const loader = read('scripts/load-production-trails.js');
    expect(generator).toContain("require('./load-production-trails')");
    expect(generator).toContain('loadProductionTrails(ROOT)');
    ['trails-data.js', 'osm-trails-data.js', 'osm-trails-savoy-data.js']
      .forEach(file => expect(loader).toContain(`'${file}'`));
  });
});

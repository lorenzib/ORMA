#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { plainTable } = require('./plain-wording.js');
const vm = require('vm');
const crypto = require('crypto');
const { applyVerifiedTrailOverrides } = require('./verified-trail-overrides');
const { applyTrailImageOverrides } = require('./trail-image-overrides');
const { applyTrailGalleryPhotos } = require('./trail-gallery-photos');
const { applyLiftAccess } = require('./lift-access');
const { applyTrailSeasons } = require('./trail-seasons');
const { applyLiftSeasons } = require('./lift-seasons');
const { applyRoadSeasons } = require('./road-seasons');
const { applyDogSeasons } = require('./dog-seasons');
const { applyStartAccessPaths } = require('./start-access-paths');
const { applyTrailAbout } = require('./trail-about');
const { applyLeadLines, readLeadLines } = require('./lead-lines');
const { applyRoadStretches } = require('./road-stretches');
const { normaliseRouteRef, applyRouteNumberEvidence } = require('./route-number-evidence');
// The same slug the static page generator names its files after, from the same
// function and the same trail list, so trails/<slug>.html and
// trail.html?id=<slug> can never disagree. assignSlugs suffixes a collision
// with the trail's id, so it is order-dependent: deriving it from
// loadProductionTrails (what generate-trail-pages reads) rather than from this
// script's own loadTrails is what keeps the two in step. loadTrails now applies
// the audits and, last, the name overrides as the production loader does, so a
// dynamic page names a trail the way its static page does; the slugs still come
// from one list. A test asserts every published slug equals its page filename.
const { assignSlugs, buildCanonicalCatalog } = require('./trail-adapter');
const { loadProductionTrails } = require('./load-production-trails');
const { loadSlugOverrides, applyTrailNameOverrides, allRetiredSlugs, validateSlugOverrides } = require('./trail-slug-overrides');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'data', 'regions');
const detailDir = path.join(root, 'data', 'trail-details');
const sourceFiles = [
  'trails-data.js', 'osm-trails-data.js', 'osm-trails-savoy-data.js', 'board-trails-data.js', 'trail-audits.js',
  'dog-friendly-routes.geojson', 'dog-friendly-routes-savoy.geojson',
  'regions-config.js', 'water-sources-all-regions.geojson', 'huts-bars-all-regions.geojson',
  'data/verified-trail-overrides.json', 'data/trail-seasons.json', 'data/lift-seasons.json', 'data/road-seasons.json', 'data/dog-seasons.json', 'data/start-access-paths.json', 'data/trail-about.json', 'data/trail-lead-lines.json',
];
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(detailDir, { recursive: true });

// The region table itself, so a region added to regions-config.js gets its own
// package here without a second list to keep in step.
const regionsApi = (() => {
  const context = { window: {}, console };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, 'regions-config.js'), 'utf8'), context, { filename: 'regions-config.js' });
  return context.window.DoloPawsRegions;
})();

// Savoy is everything west of 9°E, as it always was. East of it a water
// point, hut or lift goes with the nearest trail, so it lands in the package
// of the walks it serves. A locality would not do: a fountain at Riva del
// Garda is nearer a Val Camonica town than any Dolomites one, and the Garda
// walks would lose it.
// West of 9°E a point is Savoy's unless its nearest locality is in Valle
// d'Aosta: Courmayeur and Chamonix share a meridian, so a longitude cannot
// split them. A lift says which country it is in, so a French one stays in
// Savoy whatever its lower station's position. Ticino lies west of 9°E too, so
// a point whose nearest locality is Swiss goes to Switzerland the same way.
// Piedmont is the same: Bardonecchia and Modane share the Fréjus, and the
// Ossola lies west of 9°E too.
// The French Alps south of Savoy are France too, so a French lift there
// follows its nearest locality rather than going to Savoy.
const WEST_REGIONS = ['aosta', 'piedmont', 'switzerland', 'frenchalps', 'provence'];
let anchorTrails = [];
function frenchRegionForPoint(lng, lat) {
  const region = regionForPoint(lng, lat);
  return region === 'frenchalps' || region === 'provence' ? region : 'savoy';
}
function regionForPoint(lng, lat) {
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return null;
  if (lng < 9) {
    const region = regionsApi.nearestLocality(lat, lng).region;
    return WEST_REGIONS.includes(region) ? region : 'savoy';
  }
  let best = 'dolomites';
  let bestD = Infinity;
  const k = Math.cos(lat * Math.PI / 180);
  for (const trail of anchorTrails) {
    const d = (trail.lat - lat) ** 2 + ((trail.lng - lng) * k) ** 2;
    if (d < bestD) { bestD = d; best = trail.region; }
  }
  return best;
}

function loadTrails() {
  const context = { window: {}, console };
  vm.createContext(context);
  // trail-audits.js runs where load-production-trails runs it, so the regional
  // and detail files carry the audited figures the static pages print, and a
  // browser never has to download every trail's audit to correct them itself.
  ['trails-data.js', 'osm-trails-data.js', 'osm-trails-savoy-data.js', 'board-trails-data.js', 'trail-audits.js', 'regions-config.js']
    .forEach(file => vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file }));
  const trails = JSON.parse(vm.runInContext('window.DoloPawsRegions.assign(trails); JSON.stringify(trails)', context));
  const overrides = JSON.parse(fs.readFileSync(path.join(root, 'data', 'verified-trail-overrides.json'), 'utf8'));
  // Photo overrides belong here too. The static page generator reads them
  // through load-production-trails, but the runtime data did not, so a trail
  // served dynamically showed no photograph however well it was credited in the
  // ledger. Eight trails were in that state.
  const images = JSON.parse(fs.readFileSync(path.join(root, 'data', 'trail-image-overrides.json'), 'utf8'));
  const gallery = JSON.parse(fs.readFileSync(path.join(root, 'data', 'trail-gallery-photos.json'), 'utf8'));
  const liftAccess = JSON.parse(fs.readFileSync(path.join(root, 'data', 'lift-access.json'), 'utf8'));
  const seasons = JSON.parse(fs.readFileSync(path.join(root, 'data', 'trail-seasons.json'), 'utf8'));
  const liftSeasons = JSON.parse(fs.readFileSync(path.join(root, 'data', 'lift-seasons.json'), 'utf8'));
  const roadSeasons = JSON.parse(fs.readFileSync(path.join(root, 'data', 'road-seasons.json'), 'utf8'));
  const dogSeasons = JSON.parse(fs.readFileSync(path.join(root, 'data', 'dog-seasons.json'), 'utf8'));
  const access = JSON.parse(fs.readFileSync(path.join(root, 'data', 'start-access-paths.json'), 'utf8'));
  const about = JSON.parse(fs.readFileSync(path.join(root, 'data', 'trail-about.json'), 'utf8'));
  const roadStretches = JSON.parse(fs.readFileSync(path.join(root, 'data', 'road-stretches.json'), 'utf8'));
  const withOverrides = applyRoadStretches(applyLeadLines(applyTrailAbout(applyStartAccessPaths(applyDogSeasons(applyRoadSeasons(applyLiftSeasons(applyTrailSeasons(applyLiftAccess(applyTrailGalleryPhotos(applyTrailImageOverrides(applyVerifiedTrailOverrides(trails, overrides), images), gallery), liftAccess), seasons), liftSeasons), roadSeasons), dogSeasons), access), about), readLeadLines(root)), roadStretches);
  // Last, as load-production-trails does: the regional and detail files fed the
  // dynamic page and the cards the importer's name ("Itinerario \"Raststeinweg\"")
  // while the static page printed the published one.
  return applyTrailNameOverrides(applyRouteNumberEvidence(withOverrides, root), loadSlugOverrides(root));
}

function loadGondolas() {
  const context = { window: {}, console };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, 'trails-data.js'), 'utf8'), context, { filename: 'trails-data.js' });
  return JSON.parse(vm.runInContext('JSON.stringify(gondolas)', context));
}

function featurePoint(feature) {
  const geometry = feature && feature.geometry;
  if (!geometry) return null;
  if (geometry.type === 'Point') return geometry.coordinates;
  let ring = null;
  if (geometry.type === 'Polygon') ring = geometry.coordinates[0];
  if (geometry.type === 'MultiPolygon') ring = geometry.coordinates[0] && geometry.coordinates[0][0];
  if (!Array.isArray(ring) || !ring.length) return null;
  return [
    ring.reduce((sum, point) => sum + point[0], 0) / ring.length,
    ring.reduce((sum, point) => sum + point[1], 0) / ring.length,
  ];
}

function regionForFeature(feature) {
  const point = featurePoint(feature);
  return point ? regionForPoint(point[0], point[1]) : 'dolomites';
}

function pointFeature(feature) {
  const point = featurePoint(feature);
  return point ? { ...feature, geometry: { type: 'Point', coordinates: point } } : null;
}

function writeJson(file, value) {
  fs.writeFileSync(path.join(outDir, file), JSON.stringify(value));
}

const trails = loadTrails();
// Savoy, Valle d'Aosta and Piedmont lie wholly west of 9°E, so none can anchor a
// point east of it: a lift by Lake Como is not an Aosta lift because the
// Gressoney walks happen to be the nearest trails.
anchorTrails = trails.filter(trail => trail.region && trail.region !== 'savoy' && trail.region !== 'aosta'
  && trail.region !== 'piedmont' && trail.region !== 'frenchalps' && trail.region !== 'provence'
  && Number.isFinite(trail.lat) && Number.isFinite(trail.lng));
const gondolas = loadGondolas();
const regionIds = Object.keys(regionsApi.REGIONS);
const byRegion = Object.fromEntries(regionIds.map(region => [region, trails.filter(trail => trail.region === region)]));
const gondolasByRegion = Object.fromEntries(regionIds.map(region => [region,
  gondolas.filter(lift => lift.from
    && (lift.country === 'FR' ? frenchRegionForPoint(lift.from.lng, lift.from.lat) : regionForPoint(lift.from.lng, lift.from.lat)) === region)]));
// A withdrawn walk (trail-audits.js `withdrawal`: a closed path, a rule it fails)
// is off the site, so it is in none of the lists a reader searches or sees on
// the map. Its detail file and its region stay, for the walk's return.
const listed = regionTrails => regionTrails.filter(trail => !trail.withdrawal);
const trailAssetVersions = {};
const detailAssetVersions = {};

function liftsNearTrail(trail, lifts) {
  const path = Array.isArray(trail.path) && trail.path.length
    ? trail.path
    : [[trail.lat, trail.lng]];
  const latitudes = path.map(point => point[0]).filter(Number.isFinite);
  const longitudes = path.map(point => point[1]).filter(Number.isFinite);
  if (!latitudes.length || !longitudes.length) return [];

  // Keep the immediately useful lift context without making a trail detail
  // download the entire regional catalogue. About 7 km is enough to explain
  // nearby lift access while remaining a very small payload.
  const padding = 0.065;
  const minLat = Math.min(...latitudes) - padding;
  const maxLat = Math.max(...latitudes) + padding;
  const minLng = Math.min(...longitudes) - padding;
  const maxLng = Math.max(...longitudes) + padding;
  return lifts.filter(lift => {
    const points = [lift.from, lift.to].filter(Boolean);
    return points.some(point => point.lat >= minLat && point.lat <= maxLat && point.lng >= minLng && point.lng <= maxLng);
  });
}

// The plain wording this walk's page shows (scripts/plain-wording.js), beside
// the record and never in it, so nothing that reads the record sees it.
function plainPayload(trail) {
  const table = plainTable(trail);
  return table ? `window.ORMA_TRAIL_PLAIN={en:Object.assign((window.ORMA_TRAIL_PLAIN||{}).en||{},${JSON.stringify(table.en)}),`
    + `it:Object.assign((window.ORMA_TRAIL_PLAIN||{}).it||{},${JSON.stringify(table.it)})};\n` : '';
}

function detailPayload(trail, lifts) {
  const nearbyLifts = liftsNearTrail(trail, lifts);
  return `// Generated by scripts/build-regional-runtime-data.js. Do not edit.\n` +
    plainPayload(trail) +
    `(function(){var trail=${JSON.stringify(trail)};` +
    `var current=Array.isArray(window.trails)?window.trails:[];` +
    `window.trails=current.some(function(item){return item.id===trail.id;})?current:current.concat([trail]);` +
    `var incomingLifts=${JSON.stringify(nearbyLifts)};` +
    `var currentLifts=Array.isArray(window.gondolas)?window.gondolas:[];` +
    `var liftIds=new Set(currentLifts.map(function(lift){return lift.name+'|'+lift.from.lat+'|'+lift.from.lng;}));` +
    `window.gondolas=currentLifts.concat(incomingLifts.filter(function(lift){return !liftIds.has(lift.name+'|'+lift.from.lat+'|'+lift.from.lng);}));})();\n`;
}

for (const [region, regionTrails] of Object.entries(byRegion)) {
  const source = `// Generated by scripts/build-regional-runtime-data.js. Do not edit.\n` +
    `(function(){var incoming=${JSON.stringify(listed(regionTrails))};` +
    `var current=Array.isArray(window.trails)?window.trails:[];` +
    `var ids=new Set(current.map(function(trail){return trail.id;}));` +
    `window.trails=current.concat(incoming.filter(function(trail){return !ids.has(trail.id);}));` +
    `var incomingLifts=${JSON.stringify(gondolasByRegion[region])};` +
    `var currentLifts=Array.isArray(window.gondolas)?window.gondolas:[];` +
    `var liftIds=new Set(currentLifts.map(function(lift){return lift.name+'|'+lift.from.lat+'|'+lift.from.lng;}));` +
    `window.gondolas=currentLifts.concat(incomingLifts.filter(function(lift){return !liftIds.has(lift.name+'|'+lift.from.lat+'|'+lift.from.lng);}));})();\n`;
  trailAssetVersions[region] = crypto.createHash('sha256').update(source).digest('hex').slice(0, 12);
  fs.writeFileSync(path.join(outDir, `${region}-trails.js`), source);
  detailAssetVersions[region] = Object.fromEntries(regionTrails.map(trail => {
    const source = detailPayload(trail, gondolasByRegion[region]);
    const version = crypto.createHash('sha256').update(source).digest('hex').slice(0, 12);
    fs.writeFileSync(path.join(detailDir, `${trail.id}.js`), source);
    return [trail.id, `data/trail-details/${trail.id}.js?v=${version}`];
  }));
}

const poiSources = {
  water: JSON.parse(fs.readFileSync(path.join(root, 'water-sources-all-regions.geojson'), 'utf8')),
  'huts-bars': JSON.parse(fs.readFileSync(path.join(root, 'huts-bars-all-regions.geojson'), 'utf8')),
};

for (const [kind, collection] of Object.entries(poiSources)) {
  for (const region of Object.keys(byRegion)) {
    writeJson(`${region}-${kind}.geojson`, {
      type: 'FeatureCollection',
      features: (collection.features || [])
        .filter(feature => regionForFeature(feature) === region)
        .map(pointFeature)
        .filter(Boolean),
    });
  }
}

const manifest = {
  schemaVersion: 1,
  generatedAt: new Date(Math.max(...sourceFiles.map(file => fs.statSync(path.join(root, file)).mtimeMs))).toISOString(),
  regions: {},
  trailRegion: {},
  // A readable URL needs both directions: slugToId to answer "what did the
  // visitor ask for", trailSlug to answer "what should this link say". The ids
  // stay the key -- they address the detail files, the Firestore collections
  // keyed by trail, and every link anyone has already shared -- so an osm id in
  // a URL must keep resolving forever.
  trailSlug: {},
  slugToId: {},
  // Walks in the catalogue with no page of their own (not published: a draft,
  // a held walk). Every other walk's link is its page, trails/<slug>.html;
  // these keep trail.html?id=<slug> (regional-trails-loader.js trailHref).
  noPage: [],
};

{
  const canonical = loadProductionTrails(root);
  const overrides = loadSlugOverrides(root);
  const problems = validateSlugOverrides(overrides, canonical.map(trail => trail.id),
    Object.fromEntries(canonical.map(trail => [trail.id, trail.name])));
  if (problems.length) throw new Error(`Trail slug overrides are unusable:\n  ${problems.join('\n  ')}`);
  const slugs = assignSlugs(canonical, overrides);
  canonical.forEach((trail, index) => {
    const slug = slugs[index];
    if (!slug) return;
    manifest.trailSlug[trail.id] = slug;
    // An id is also accepted as a slug, so resolution needs no special case.
    if (!manifest.slugToId[slug]) manifest.slugToId[slug] = trail.id;
  });
  const published = new Set(buildCanonicalCatalog(canonical, { slugOverrides: overrides }).records
    .filter(record => record.lifecycle === 'published').map(record => record.id));
  manifest.noPage = Object.keys(manifest.trailSlug).filter(id => !published.has(id)).sort();
  // A retired slug keeps answering. The loader resolves any key through
  // slugToId, so an address somebody shared or Google indexed before a rename
  // still reaches the trail -- without claiming a slug that is somebody's live
  // one, which validateSlugOverrides refuses outright.
  for (const [slug, trailId] of allRetiredSlugs(overrides)) {
    if (!manifest.slugToId[slug]) manifest.slugToId[slug] = trailId;
  }
}

for (const [region, regionTrails] of Object.entries(byRegion)) {
  manifest.regions[region] = {
    trailCount: listed(regionTrails).length,
    trails: `data/regions/${region}-trails.js?v=${trailAssetVersions[region]}`,
    details: detailAssetVersions[region],
    water: `data/regions/${region}-water.geojson`,
    hutsBars: `data/regions/${region}-huts-bars.geojson`,
    dogRoutes: region === 'savoy' ? 'dog-friendly-routes-savoy.geojson' : 'dog-friendly-routes.geojson',
    optional: [],
  };
  regionTrails.forEach(trail => { manifest.trailRegion[trail.id] = region; });
}

// The small search file: every walk's names and places and nothing else, so
// the homepage search box can answer while the walk files (route lines, notes,
// photos) are still downloading. About 1/60th of their size. One row per walk:
// [id, slug, name, Italian name, area, valley, region, country, km, photo,
//  hidden, lat, lng] where hidden is a 12-bit mask of the months the walk is
// kept off the lists (trail-season-words.js hiddenThisMonth), 0 for never,
// and lat, lng is where it starts, so a town finds the walks near it.
{
  const seasonWords = require(path.join(root, 'trail-season-words.js'));
  const italianNames = (() => {
    const context = { window: {} };
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(path.join(root, 'i18n-trail-names-it.js'), 'utf8'), context, { filename: 'i18n-trail-names-it.js' });
    return context.window.ORMA_TRAIL_NAMES_IT || {};
  })();
  // The same start trail-search.js walkPoint() reads, to four decimals (10 m).
  const startOf = trail => {
    const point = trail.startPoint && Number.isFinite(trail.startPoint.lat) ? [trail.startPoint.lat, trail.startPoint.lng]
      : Array.isArray(trail.path) && Array.isArray(trail.path[0]) ? trail.path[0]
      : [trail.lat, trail.lng];
    return Number.isFinite(point[0]) && Number.isFinite(point[1])
      ? [Math.round(point[0] * 1e4) / 1e4, Math.round(point[1] * 1e4) / 1e4] : [null, null];
  };
  const rows = [];
  for (const region of regionIds) {
    const config = regionsApi.REGIONS[region] || {};
    for (const trail of listed(byRegion[region])) {
      let hidden = 0;
      for (let month = 1; month <= 12; month += 1) {
        if (seasonWords.hiddenThisMonth(trail.season, month)) hidden |= 1 << (month - 1);
      }
      const italian = italianNames[trail.id];
      rows.push([
        trail.id,
        manifest.trailSlug[trail.id] && manifest.trailSlug[trail.id] !== trail.id ? manifest.trailSlug[trail.id] : '',
        trail.name || '',
        italian && italian !== trail.name ? italian : '',
        trail.area || '',
        trail.valley || '',
        config.label || '',
        config.country || '',
        Number.isFinite(Number(trail.distance)) ? Math.round(Number(trail.distance) * 10) / 10 : 0,
        trail.imageIcon || '',
        hidden,
        ...startOf(trail),
      ]);
    }
  }
  fs.writeFileSync(
    path.join(root, 'data', 'search-index.js'),
    `// Generated by scripts/build-regional-runtime-data.js. Do not edit.\n` +
    `window.ORMA_SEARCH_INDEX=${JSON.stringify(rows)};\n`,
  );
}

fs.writeFileSync(path.join(root, 'data', 'regions-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.writeFileSync(
  path.join(root, 'regions-runtime-manifest.js'),
  `// Generated by scripts/build-regional-runtime-data.js. Do not edit.\nwindow.DoloPawsRegionManifest=${JSON.stringify(manifest)};\n`,
);

console.log(`Built ${regionIds.map(region => `${byRegion[region].length} ${regionsApi.REGIONS[region].label}`).join(', ')} trails.`);

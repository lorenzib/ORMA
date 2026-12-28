'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { applyVerifiedTrailOverrides } = require('./verified-trail-overrides');
const { applyTrailImageOverrides } = require('./trail-image-overrides');
const { applyTrailGalleryPhotos } = require('./trail-gallery-photos');
const { applyRouteNumberEvidence } = require('./route-number-evidence');
const { applyLiftAccess } = require('./lift-access');
const { applyTrailSeasons } = require('./trail-seasons');
const { applyLiftSeasons } = require('./lift-seasons');
const { applyRoadSeasons } = require('./road-seasons');
const { applyHutSeasons } = require('./hut-seasons');
const { applyDogSeasons } = require('./dog-seasons');
const { applyWinterSun } = require('./winter-sun');
const { loadSlugOverrides, applyTrailNameOverrides } = require('./trail-slug-overrides');
const { applyStartAccessPaths, DATA_FILE:ACCESS_FILE } = require('./start-access-paths');
const { applyTrailAbout, DATA_FILE:ABOUT_FILE } = require('./trail-about');
const { applyLeadLines, readLeadLines } = require('./lead-lines');
const { applyRoadStretches, DATA_FILE:ROADS_FILE } = require('./road-stretches');

const DEFAULT_FILES = [
  'trails-data.js',
  'osm-trails-data.js',
  'osm-trails-savoy-data.js',
  'board-trails-data.js',
  'trail-audits.js',
  'regions-config.js',
];

function loadProductionTrails(root, files = DEFAULT_FILES, options = {}){
  const source = files
    .map(file => fs.readFileSync(path.join(root, file), 'utf8'))
    .join('\n;\n');
  let trails = null;
  const sandbox = {
    window: {},
    console,
    __capture(value){ trails = value; },
  };
  vm.runInNewContext(
    `${source}\n;window.DoloPawsRegions.assign(trails); __capture(trails);`,
    sandbox,
    { filename: 'production-trail-data-bundle.js' }
  );
  if(!Array.isArray(trails) || !trails.length){
    throw new Error('Production trail sources did not produce a non-empty trail array.');
  }
  const overridePath = path.join(root, 'data', 'verified-trail-overrides.json');
  const overrides = fs.existsSync(overridePath) ? JSON.parse(fs.readFileSync(overridePath, 'utf8')) : { trails:[] };
  const imageOverridePath=path.join(root,'data','trail-image-overrides.json');
  const imageOverrides=fs.existsSync(imageOverridePath)?JSON.parse(fs.readFileSync(imageOverridePath,'utf8')):{trails:[]};
  const galleryPath=path.join(root,'data','trail-gallery-photos.json');
  const gallery=fs.existsSync(galleryPath)?JSON.parse(fs.readFileSync(galleryPath,'utf8')):{trails:[]};
  // The verification campaign ranks candidates from these objects, and the gate
  // it ranks them towards asks for supported authoritative route guidance. Until
  // now this status was derived only when the site data was generated, so the
  // campaign could not see it: 3 of 165 trails carried the field, and the queue
  // filled with routes that cannot produce route guidance at all.
  const liftPath = path.join(root, 'data', 'lift-access.json');
  const liftAccess = fs.existsSync(liftPath) ? JSON.parse(fs.readFileSync(liftPath, 'utf8')) : { trails:[] };
  // When in the year each walk is a walk, written by npm run build:trail-seasons.
  const seasonsPath = path.join(root, 'data', 'trail-seasons.json');
  // The seasons builder reads the trails without them: a walk it dropped would
  // otherwise stop it before it could write the file that drops it.
  const seasons = options.seasons !== false && fs.existsSync(seasonsPath) ? JSON.parse(fs.readFileSync(seasonsPath, 'utf8')) : { trails:{} };
  // When the lifts the walks ride are running, curated in data/lift-seasons.json.
  const liftSeasonsPath = path.join(root, 'data', 'lift-seasons.json');
  const liftSeasons = options.seasons !== false && fs.existsSync(liftSeasonsPath) ? JSON.parse(fs.readFileSync(liftSeasonsPath, 'utf8')) : { lifts:{}, trails:{} };
  // Roads shut in winter that are the only drive to a walk, curated in data/road-seasons.json.
  const roadSeasonsPath = path.join(root, 'data', 'road-seasons.json');
  const roadSeasons = options.seasons !== false && fs.existsSync(roadSeasonsPath) ? JSON.parse(fs.readFileSync(roadSeasonsPath, 'utf8')) : { roads:{}, trails:{} };
  // When the staffed huts on the walks are open, curated in data/hut-seasons.json.
  const hutSeasonsPath = path.join(root, 'data', 'hut-seasons.json');
  const hutSeasons = options.seasons !== false && fs.existsSync(hutSeasonsPath) ? JSON.parse(fs.readFileSync(hutSeasonsPath, 'utf8')) : { huts:{}, trails:{} };
  // Seasonal risks to dogs (caterpillars, ticks, cows), curated in data/dog-seasons.json.
  const dogSeasonsPath = path.join(root, 'data', 'dog-seasons.json');
  const dogSeasons = options.seasons !== false && fs.existsSync(dogSeasonsPath) ? JSON.parse(fs.readFileSync(dogSeasonsPath, 'utf8')) : { risks:{} };
  // Hours of winter sun the terrain allows, built by npm run build:winter-sun.
  const winterSunPath = path.join(root, 'data', 'winter-sun.json');
  const winterSun = options.seasons !== false && fs.existsSync(winterSunPath) ? JSON.parse(fs.readFileSync(winterSunPath, 'utf8')) : { trails:{} };
  // The walk-in from the start flag to the line, routed by build-start-access-paths.js.
  const accessPath = path.join(root, ACCESS_FILE);
  const access = fs.existsSync(accessPath) ? JSON.parse(fs.readFileSync(accessPath, 'utf8')) : { paths:{} };
  // The About card's summary and rows, and the route card's start, signs and
  // steps (data/trail-about.json, scripts/trail-about.js).
  const aboutPath = path.join(root, ABOUT_FILE);
  const about = fs.existsSync(aboutPath) ? JSON.parse(fs.readFileSync(aboutPath, 'utf8')) : { trails:{} };
  // Where the walk runs on streets and lanes (scripts/road-stretches.js).
  const roadsPath = path.join(root, ROADS_FILE);
  const roadStretches = fs.existsSync(roadsPath) ? JSON.parse(fs.readFileSync(roadsPath, 'utf8')) : { trails:{} };
  // Last, so the name a reader sees is the published one whatever the importer
  // called it. The files carrying the imported name are regenerated by the
  // promoter, so this is an override for the same reason the image, lift and
  // route-number facts are.
  return applyTrailNameOverrides(
    applyRouteNumberEvidence(
      applyRoadStretches(applyLeadLines(applyTrailAbout(applyStartAccessPaths(applyWinterSun(applyDogSeasons(applyHutSeasons(applyRoadSeasons(applyLiftSeasons(applyTrailSeasons(applyLiftAccess(applyTrailGalleryPhotos(applyTrailImageOverrides(applyVerifiedTrailOverrides(trails, overrides), imageOverrides), gallery), liftAccess), seasons), liftSeasons), roadSeasons), hutSeasons), dogSeasons), winterSun), access), about), readLeadLines(root)), roadStretches),
      root,
    ),
    loadSlugOverrides(root),
  );
}

module.exports = {
  DEFAULT_FILES,
  loadProductionTrails,
};

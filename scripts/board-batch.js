#!/usr/bin/env node
'use strict';

// Builds a screened board batch into the site in one command, from one spec
// file (scouting/BATCH.md explains the spec; scouting/batches/ has examples):
//
//   node scripts/board-batch.js scouting/batches/<batch>.js
//   node scripts/board-batch.js <spec> --resolve   after `git merge origin/main` stops on conflicts
//   node scripts/board-batch.js <spec> --steps=records,text   only some steps
//   node scripts/board-batch.js <spec> --no-checks            skip the checks at the end
//
// Every step writes only the batch's own entries and is safe to run again: a
// second run on an unchanged tree changes nothing. Steps, in order:
//
//   lines     draw each walk's line with build-board-line (skips lines already drawn)
//   images    copy each photo into images/trails/ (photo.src) and check it is there
//             (a walk with `photo: null` has no photo yet: see "map picture" below)
//   promote   promote-osm-trails --region board
//   seasons   add each walk's entry to data/trail-seasons.json, leaving every other walk's as it is
//   records   the audit records in trail-audits.js, route sources, slugs, photo overrides, Italian names
//   generate  generate:artifacts, the Italian sentences, offline maps, the page and avalanche bundles
//   count     the catalogue count in backoffice/public-site-trails.test.js
//   checks    git add -A, check:generated, check:seal-seasons, the walk bar and the catalogue test
//
// Before the lines step it refuses a batch that reuses the id of another walk
// (another spec, main or an open pull request).
//
// Run it in your own worktree: it stages everything there (check:generated
// copies only tracked files).

const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawnSync } = require('child_process');
const { boardLinesText } = require('./board-lines-file');

const ROOT = path.resolve(__dirname, '..');
const STEPS = ['lines', 'images', 'promote', 'seasons', 'records', 'generate', 'count', 'checks'];
const LINE_CACHE = process.env.BOARD_LINE_CACHE || path.join(os.homedir(), '.cache', 'orma', 'board-lines');
const UA = 'ORMA/1.0 (github lorenzib/ORMA; board-line builder)';
const AUDITS = 'trail-audits.js';
const ROUTE_SOURCES = 'data/route-sources.json';
const SLUGS = 'data/trail-slug-overrides.json';
const IMAGES = 'data/trail-image-overrides.json';
const SEASONS = 'data/trail-seasons.json';
const LEAD_LINES = 'data/trail-lead-lines.json';
const IT_NAMES = 'i18n-trail-names-it.js';
const LINES = 'data/board-line-routes.geojson';
const COUNT_TEST = 'backoffice/public-site-trails.test.js';
// Files every batch rewrites through the generators: on a merge, main's side is
// taken and the batch is built again on top of it.
const GENERATED = [
  'board-trails-data.js', 'osm-trails-data.js', 'osm-trails-savoy-data.js', 'browse-trails.html', 'sitemap.xml',
  'data/regions-manifest.json', 'regions-runtime-manifest.js', 'data/generated/trail-validation-report.json',
  'data/elevation-cache-board.json', 'trail-app.bundle.js', 'trail-routing-coverage.js',
  // build-offline-packages.js rewrites the whole registry from offline/packages/.
  'offline-packages.js',
  // build:avalanche-regions (the generate step) writes it again from the lines.
  'data/trail-avalanche-regions.json',
  // The generate step adds the batch's walks to it (build:winter-sun --only).
  'data/winter-sun.json',
  // build:regional-data writes the search list again from the walks.
  'data/search-index.js',
];
const GENERATED_DIRS = ['trails/', 'it/', 'data/regions/', 'data/trail-details/', 'data/trail-text-it/', 'offline/'];
const HAND = [AUDITS, ROUTE_SOURCES, SLUGS, IMAGES, SEASONS, LEAD_LINES, IT_NAMES, LINES, COUNT_TEST];
// Hand-kept JSON that batches only add to: two batches that each add an entry
// at the end of the same list conflict in git though nothing really clashes.
const ADD_ONLY_JSON = ['data/seal-season-review.json', 'data/lift-seasons.json', 'data/board-decisions.json', 'data/lift-access.json', 'data/winter-sun.json'];
// Hand-written files that batches only add lines to: rule books with owner
// lines, and the place list (one locality per line) in regions-config.js. On a
// conflict both sides' lines are kept (git merge-file --union).
const ADD_ONLY_TEXT = ['scouting/RULES.md', 'regions-config.js'];

// ---------------------------------------------------------------- map picture
// Owner, 10 December 2026 (scouting/RULES.md, Photo): a walk that passes every
// check but has no usable photo is built with `photo: null` and a `photoWanted`
// line saying what photo is missing. Its picture is ORMA's route map of the
// walk (its line and its climb, drawn by scripts/render-trail-illustrations.js
// and labelled ROUTE MAP), imageSourceType 'orma-route-map'. It keeps the
// Verified seal ("keep the Verified seal on map-picture walks"): the photo
// check is not part of what it is verified for until its photo arrives. It is
// not an illustration under the 24 October rule, which still holds for drawn
// or generated pictures (data/trail-illustrations.json).
const mapPicture = w => w.photo === null;
const ROUTE_MAP_TYPE = 'orma-route-map';
const ROUTE_MAP_CREDIT = 'ORMA route map of this walk, drawn from its line and its climb; photo wanted';
const ROUTE_MAP_CREDIT_IT = 'Mappa del percorso ORMA, disegnata dal tracciato e dalla salita; cerchiamo una foto';
const routeMapImage = w => `images/trails/${w.id}-route-map.jpg`;
const routeMapAlt = w => `Route map of ${w.name}: its line and its climb, drawn by ORMA`;
const routeMapAltIt = w => `Mappa del percorso ${w.itName}: il tracciato e la salita, disegnati da ORMA`;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDay = iso => { const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const q = s => JSON.stringify(s);
const indent = (s, n) => s.split('\n').map((l, i) => (i ? ' '.repeat(n) + l : l)).join('\n');
const read = (root, rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const write = (root, rel, text) => {
  const file = path.join(root, rel);
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text) return false;
  fs.writeFileSync(file, text);
  return true;
};

// ---------------------------------------------------------------- the spec

function loadSpec(file) {
  const spec = require(path.resolve(file));
  const problems = [];
  for (const key of ['batch', 'at', 'source', 'countNote', 'walks']) if (!spec[key]) problems.push(`the spec has no ${key}`);
  const s = spec.source || {};
  for (const key of ['portal', 'publisher', 'authority', 'tag']) if (!s[key]) problems.push(`source.${key} is missing`);
  if (spec.at && !/^\d{4}-\d{2}-\d{2}T/.test(spec.at)) problems.push('at must be an ISO time, e.g. 2026-11-21T22:00:00.000Z');
  const ids = new Set();
  for (const w of spec.walks || []) {
    const need = ['id', 'name', 'slug', 'gloss', 'page', 'pageName', 'quote', 'area', 'km1', 'distance', 'elevation', 'hours',
      'comment', 'startLabel', 'guidance', 'routeNumbers', 'shapeNote', 'elevationText', 'photo', 'shade', 'heat', 'hazards',
      'terrainType', 'shadeDesc', 'terrainDesc', 'waterDesc', 'dogNotes', 'tips', 'desc', 'sources', 'links', 'line', 'it', 'itName'];
    for (const key of need) if (w[key] === undefined) problems.push(`${w.id || '(no id)'}: ${key} is missing`);
    if (typeof w.loop !== 'boolean') problems.push(`${w.id}: loop must be true or false`);
    if (ids.has(w.id)) problems.push(`${w.id} is in the spec twice`);
    ids.add(w.id);
    if (w.hours !== undefined && typeof w.hours !== 'string') problems.push(`${w.id}: hours is a string, e.g. '4.75' (the tile rounds to 5 minutes)`);
    for (const key of ['km', 'ascent', 'time']) if (w.line && w.line[key] === undefined) problems.push(`${w.id}: line.${key} is missing`);
    if (w.photo === null && !w.photoWanted) problems.push(`${w.id}: a walk with photo: null needs photoWanted (what photo is missing)`);
    if (w.it) for (const h of w.hazards || []) if (!(w.it.hazards || [])[w.hazards.indexOf(h)]) problems.push(`${w.id}: it.hazards has no Italian for "${h.slice(0, 40)}…"`);
  }
  if (problems.length) throw new Error(`The spec ${file} is not complete:\n  ${problems.join('\n  ')}`);
  return spec;
}

// ---------------------------------------------------------------- reused ids

// A walk's id belongs to one batch. Two Tuscan batches once shared an id, and
// the second put its own text and figures on the first one's line (found live
// on 24 December 2026). So a batch is refused when another spec, main or an
// open pull request already has one of its ids. A batch that rewrites live
// walks on purpose says so: `corrects: true`, or `corrects: ['id', …]`.
const BATCH_DIR = 'scouting/batches';
const AUDIT_ID = /^ {4}'([a-z0-9-]+)': \{$/gm;
const mayRewrite = (spec, id) => spec.corrects === true || (Array.isArray(spec.corrects) && spec.corrects.includes(id));

// { spec file name: spec } of every batch in the tree. One that cannot be read is an error, not a gap.
function allSpecs(root) {
  const dir = path.join(root, BATCH_DIR);
  return Object.fromEntries(fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()
    .map(f => [f, require(path.join(dir, f))]).filter(([, s]) => s && Array.isArray(s.walks)));
}

// The ids that more than one spec has and that no spec claims with `corrects`: [id, [files]].
function sharedIds(specs) {
  const files = new Map();
  for (const [f, s] of Object.entries(specs)) for (const w of s.walks) files.set(w.id, [...(files.get(w.id) || []), f]);
  return [...files].filter(([id, fs_]) => fs_.filter(f => !mayRewrite(specs[f], id)).length > 1);
}

// The ids of this spec that another spec, main or an open batch has, as readable lines.
// `main` and each of `open` are { name, ids: Set, hasSpec(file) }: one that holds
// this very spec file is the same batch, built before.
function reusedIds(spec, file, { specs = {}, main: live = null, open = [] } = {}) {
  const out = [];
  for (const { id } of spec.walks) {
    if (mayRewrite(spec, id)) continue;
    const other = Object.keys(specs).find(f => f !== file && !mayRewrite(specs[f], id) && specs[f].walks.some(w => w.id === id));
    if (other) { out.push(`${id} is in ${BATCH_DIR}/${other}`); continue; }
    if (live && live.ids.has(id)) { if (!live.hasSpec(file)) out.push(`${id} is already on main`); continue; }
    const pr = open.find(o => o.ids.has(id) && !o.hasSpec(file));
    if (pr) out.push(`${id} is in the open batch ${pr.name}`);
  }
  return out;
}

function checkReusedIds(spec, root, log, { withOpen }) {
  const git = (...args) => spawnSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 28 });
  const side = (name, ref) => {
    const audits = git('show', `${ref}:${AUDITS}`);
    if (audits.status !== 0) return null;
    return { name, ids: new Set([...audits.stdout.matchAll(AUDIT_ID)].map(m => m[1])),
      hasSpec: f => git('cat-file', '-e', `${ref}:${BATCH_DIR}/${f}`).status === 0 };
  };
  let live = null; let open = [];
  if (withOpen) {
    if (git('fetch', '-q', 'origin', 'main').status !== 0) log('[ids] main could not be fetched: comparing with the copy on this machine');
    live = side('main', 'origin/main');
    const prs = spawnSync('gh', ['pr', 'list', '--state', 'open', '--limit', '200', '--json', 'number,headRefName,isCrossRepository'], { cwd: root, encoding: 'utf8' });
    if (prs.status !== 0) log('[ids] WARNING: the open pull requests could not be read, so ids are not compared with open batches');
    else for (const p of JSON.parse(prs.stdout).filter(x => !x.isCrossRepository)) {
      const ref = `refs/remotes/origin/${p.headRefName}`;
      const ok = git('fetch', '-q', 'origin', `+refs/heads/${p.headRefName}:${ref}`).status === 0;
      const s = ok && side(`#${p.number} (${p.headRefName})`, ref);
      if (s) open.push(s); else log(`[ids] WARNING: #${p.number} could not be read, so ids are not compared with it`);
    }
  } else live = side('main', 'origin/main');
  const reused = reusedIds(spec, path.basename(spec.file), { specs: allSpecs(root), main: live, open });
  if (reused.length) throw new Error(`${reused.length} id(s) of this batch belong to another walk, whose text it would overwrite:\n  ${reused.join('\n  ')}\nGive each walk a new id, or name it in the spec's \`corrects\` when the batch rewrites that live walk on purpose.`);
  log(`[ids] no id of this batch is used elsewhere${withOpen ? ` (main and ${open.length} open pull requests read)` : ''}`);
}

// ---------------------------------------------------------------- dog standards

// A region whose dog standard puts every walk on a lead (the owner's answer of
// 4 December 2026 for the Bavarian Alps, docs/editorial/germany-sources-and-dog-rules.md):
// each walk the batch builds there gets the whole-walk lead line and the
// hunting-law warning, in English and Italian, unless its notes already say so.
// A walk's region is the region of the locality nearest its start, as on the
// site; a spec or walk may name it with `region` instead.
const REGION_DOG_DEFAULTS = {
  bavaria: {
    lead: { test: /on a (short )?lead for the whole walk/i, en: 'Keep your dog on a lead for the whole walk (ORMA’s standard for the Bavarian Alps).' },
    leadIt: { test: /guinzaglio (corto )?per tutto il percorso/i, it: 'Tieni il cane al guinzaglio per tutto il percorso (lo standard di ORMA per le Alpi Bavaresi).' },
    hunt: { test: /may be shot/i, en: 'Under the Bavarian hunting law a dog must be kept under control in hunting grounds, and a dog chasing game may be shot (BayJG Art. 42 and 56).' },
    huntIt: { test: /può essere abbattuto/i, it: 'Secondo la legge bavarese sulla caccia, nelle riserve di caccia il cane va tenuto sotto controllo, e un cane che insegue la selvaggina può essere abbattuto (BayJG art. 42 e 56).' },
  },
};

let localityApi = null;
function nearestRegion(lat, lng) {
  if (!localityApi) {
    const vm = require('vm');
    const context = { window: {}, console };
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'regions-config.js'), 'utf8'), context, { filename: 'regions-config.js' });
    localityApi = context.window.DoloPawsRegions;
  }
  const best = localityApi.nearestLocality(lat, lng);
  return best ? best.region : null;
}

function withDogStandard(text, std, leadKey, huntKey, lang) {
  let out = (text || '').trim();
  if (!std[leadKey].test.test(out)) out = `${std[leadKey][lang]}${out ? ` ${out}` : ''}`;
  if (!std[huntKey].test.test(out)) out = `${out} ${std[huntKey][lang]}`;
  return out;
}

// Adds the region's default to each walk's dog notes; safe to run again.
// `startOf(w)` gives the walk's start point once it has been promoted.
function applyDogStandards(spec, startOf = () => null) {
  for (const w of spec.walks) {
    let region = w.region || spec.region;
    if (!region) { const s = startOf(w); if (s) region = nearestRegion(s.lat, s.lng); }
    const std = REGION_DOG_DEFAULTS[region];
    if (!std) continue;
    w.dogNotes = withDogStandard(w.dogNotes, std, 'lead', 'hunt', 'en');
    if (w.it) w.it.dogNotes = withDogStandard(w.it.dogNotes, std, 'leadIt', 'huntIt', 'it');
  }
  return spec;
}

// ---------------------------------------------------------------- lines

async function cachedFetch(url, { json = false, pause = 1100 } = {}) {
  fs.mkdirSync(LINE_CACHE, { recursive: true });
  const file = path.join(LINE_CACHE, `${crypto.createHash('md5').update(url).digest('hex')}.${json ? 'json' : 'txt'}`);
  if (fs.existsSync(file)) { const t = fs.readFileSync(file, 'utf8'); return json ? JSON.parse(t) : t; }
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const wait = pause - (Date.now() - (cachedFetch.last || 0));
    if (wait > 0) await new Promise(r => setTimeout(r, wait));
    cachedFetch.last = Date.now();
    const response = await fetch(url, { headers: { 'User-Agent': UA } });
    if (response.ok) { const t = await response.text(); fs.writeFileSync(file, t); return json ? JSON.parse(t) : t; }
    // OSM answers 509 when it wants a pause; the board sites sometimes 429 or 5xx.
    if (response.status === 509 || response.status === 429 || response.status >= 500) { await new Promise(r => setTimeout(r, 15000 * (attempt + 1))); continue; }
    throw new Error(`${url} answered ${response.status}`);
  }
  throw new Error(`gave up on ${url}`);
}

function lineArgs(spec, w, gpxFile) {
  const l = w.line;
  const argv = ['--id', w.id, '--name', w.name, '--operator', l.operator || walkSource(spec, w).operator || walkSource(spec, w).publisher,
    '--source', l.source || w.page, '--guide', l.guide || w.page, '--km', String(l.km), '--ascent', String(l.ascent), '--time', l.time];
  if (gpxFile) argv.push('--guidefile', gpxFile);
  else if (l.guidefile) argv.push('--guidefile', path.resolve(path.dirname(spec.file), l.guidefile));
  if (l.thereAndBack ?? !w.loop) argv.push('--there-and-back');
  argv.push('--apply');
  return argv;
}

async function stepLines(spec, root, log) {
  const builder = require(path.join(root, 'scripts', 'build-board-line.js'));
  const refused = [];
  const drawn = new Set(JSON.parse(read(root, LINES)).features.map(f => f.properties.trail_id));
  for (const w of spec.walks) {
    let gpxFile;
    // A board that publishes its line as a GPX file (the Beigua park): fetched once, then read from the cache.
    if (w.line.gpx && !drawn.has(w.id)) {
      await cachedFetch(w.line.gpx);
      gpxFile = path.join(LINE_CACHE, `${crypto.createHash('md5').update(w.line.gpx).digest('hex')}.txt`);
    }
    const result = await builder.main({
      argv: lineArgs(spec, w, gpxFile), log, pauseMs: 0, routesPath: path.join(root, LINES),
      fetchText: url => cachedFetch(url), fetchJson: url => cachedFetch(url, { json: true }),
      sideTrips: w.sideTrips, walkedTwice: w.walkedTwice, declared: w.shape === 'out-and-back' ? 'out-and-back' : undefined,
    });
    if (!result || !['added', 'already-present'].includes(result.status)) refused.push(`${w.id}: ${result ? result.status : 'bad arguments'}`);
  }
  if (refused.length) throw new Error(`Some lines were not drawn:\n  ${refused.join('\n  ')}`);
}

// ---------------------------------------------------------------- images

function stepImages(spec, root, log) {
  for (const w of spec.walks.filter(x => !mapPicture(x))) {
    const target = path.join(root, 'images', 'trails', w.photo.local);
    if (w.photo.src) {
      const from = path.resolve(path.dirname(spec.file), w.photo.src);
      if (!fs.existsSync(target) || !fs.readFileSync(target).equals(fs.readFileSync(from))) { fs.copyFileSync(from, target); log(`[board-batch] copied ${w.photo.local}`); }
    }
    if (!fs.existsSync(target)) throw new Error(`${w.id}: images/trails/${w.photo.local} is missing (give photo.src)`);
  }
}

// ---------------------------------------------------------------- records

function promotedRecords(root) {
  const src = read(root, 'board-trails-data.js');
  return Object.fromEntries(JSON.parse(src.match(/const imported = (\[.*?\]);\n/s)[1]).map(t => [t.id, t]));
}

function coverageText(f) {
  const g = Math.round((f.properties.guide_coverage ?? 1) * 100);
  const l = Math.round((f.properties.line_coverage ?? 1) * 100);
  return { both: g === 100 && l === 100, g, l };
}

// A walk may override any source field (a batch that spans two publishers of one portal).
function walkSource(spec, w) {
  return { ...spec.source, ...(w.source || {}) };
}

function renderRecord(spec, w, t, f) {
  const s = walkSource(spec, w);
  const day = spec.at.slice(0, 10);
  const ways = f.properties.osm_ways ? f.properties.osm_ways.length : t.osmWays;
  const cov = coverageText(f);
  const guideSource = { label: s.guideLabel ? s.guideLabel(w) : `${s.name || s.publisher}, ${w.pageName}`, url: w.page, authority: s.authority, tag: s.tag, reviewedAt: day };
  const g = { mode: w.guidance.mode, start: w.guidance.start, sequence: w.guidance.sequence };
  g.switches = w.guidance.switches || `${w.guidance.steps.join('; ')}.`;
  if (w.guidance.steps) g.steps = w.guidance.steps.map(text => ({ text, from: [0] }));
  g.sources = [guideSource];
  const water = (t.waterSources || []).slice(0, 4);
  const mapPoints = w.mapPoints || (`Start at the board’s start; ${water.length
    ? `drinking water at ${water.map(x => (x.km === 0 ? 'the start' : `km ${x.km}`)).join(', ')} (OSM nodes ${water.map(x => x.osmId.replace('node/', '')).join(', ')}).`
    : 'no drinking water mapped on the line.'}`);
  const startPlain = w.startLabel.replace(/, the published start$/, '');
  const within = cov.both ? 'with 100% of the published line within 25 m of it and 100% of it within 25 m of the published line'
    : `with ${cov.g}% of the published line within 25 m of it and ${cov.l}% of it within 25 m of the published line`;
  const route = w.routeText || (w.loop
    ? `Official loop of ${w.km1} km from ${startPlain}, as ${s.portal} publishes it; the stored line is drawn on ${ways} OSM ways along the published line, ${t.distance} km, ${within}.`
    : `Official one-way walk of ${w.km1} km from ${startPlain}, as ${s.portal} publishes it, with no return given; ORMA walks it there and back on the same path (owner rule of 12 November 2026). The stored line is drawn on ${ways} OSM ways along the published line out and back, ${t.distance} km, ${within}.`);
  const sources = [s.pageLabel ? s.pageLabel(w) : `${s.name || s.publisher}, “${w.pageName}”`, ...w.sources,
    `OpenStreetMap ways along the board’s line (${ways} ways), road, surface, woodland and water data`];
  const links = [{ label: s.linkLabel ? s.linkLabel(w) : `${s.name || s.publisher}, ${w.pageName}`, url: w.page }, ...w.links,
    { label: 'OpenStreetMap contributors', url: 'https://www.openstreetmap.org/copyright' }];
  const p = w.photo;
  const photo = mapPicture(w)
    ? `No photo yet (${w.photoWanted}): the walk is shown with its ORMA route map until one is added; the photo check is not part of its seal until then (owner, 10 December 2026).`
    : `${p.credit} (${p.creator} on ${p.platform === 'mapillary' ? 'Mapillary' : 'Wikimedia Commons'}, ${p.licence}), ${p.date}, ${p.distance} m from the line.`;
  const header = s.header ? s.header(w) : spec.batch;
  const required = ['photo', 'route', 'routeNumbers', 'mapPoints', 'elevation', 'water', 'heat', 'exposure', 'livestock', 'surfaceHazards', 'access'];
  // A map-picture walk is verified for every check but the photo, which is not
  // in its list until a photo arrives (trail-trust.js needs the two lists equal).
  const checks = mapPicture(w) ? required.filter(k => k !== 'photo') : required;
  const list = a => q(a).replace(/"/g, "'").replace(/,/g, ', ');
  const graduation = `{ status: 'verified', required: ${list(checks)}, completed: ${list(checks)}, blockers: {} }`;
  const start = t.startPoint;
  return `    '${w.id}': {
      // Hand audit: ${longDay(day)}, verified on arrival (${header}).
      // ${s.portal}: “${w.pageName}”, drawn ${w.loop ? '' : 'there and back '}on ${ways} OSM ways along its published line (data/board-line-routes.geojson).
${w.loop ? '' : `      // One way on the page with no return given: distance is the published one-way figure doubled; the climb and the time are measured by ORMA (EU-DEM 25 m, DIN 33466)${s.oneWayNote ? `, ${s.oneWayNote}` : ''}.
`}      // ${w.comment}
      // The stored line follows the board’s own line, ${cov.both ? '100% each way' : `${cov.g}% and ${cov.l}%`}.
      area: ${q(w.area)},
      distance: ${w.distance},
      elevation: ${w.elevation},
      hours: '${w.hours}',
      routeShape: '${w.shape || (w.loop ? 'loop' : 'out-and-back')}',
      routeShapeNote: ${q(w.shapeNote)},
      routeNumberGuidance: ${indent(JSON.stringify(g, null, 2), 6)},
      curated: true,
      tier: 'route-audited',
      reviewedAt: '${day}',
      reviewedBy: 'ORMA route audit',
      routeAudit: {
        photo: ${q(photo)},
        route: ${q(route)},
        routeNumbers: ${q(w.routeNumbers)},
        mapPoints: ${q(mapPoints)},
        elevation: ${q(w.elevationText)}
      },
      graduation: ${graduation},
      verified: {
        categories: ['water', 'heat', 'exposure', 'livestock', 'surfaceHazards', 'access'],
        sources: ${indent(JSON.stringify(sources, null, 2), 8)},
        date: '${day}'
      },
      shadeCoverage: ${w.shade},
      heatRisk: '${w.heat}',
      exposure: ${w.exposure ? 'true' : 'false'},
      surfaceHazards: ${q(w.hazards)},
      terrainType: ${q(w.terrainType)},
      shadeDescription: ${q(w.shadeDesc)},
      terrainDescription: ${q(w.terrainDesc)},
      waterDescription: ${q(w.waterDesc)},
      dogNotes: ${q(w.dogNotes)},
      tips: ${q(w.tips)},
      sourceLinks: [
${links.map(l => `        { label: ${q(l.label)}, url: ${q(l.url)} }`).join(',\n')}
      ],
${w.sideTrips ? `      sideTrips: ${JSON.stringify(w.sideTrips)},
` : ''}${w.walkedTwice ? `      walkedTwice: [
${w.walkedTwice.map(x => `        { from: ${x.from}, to: ${x.to}, note: ${q(x.note)} }`).join(',\n')}
      ],
` : ''}      startPoint: { lat: ${start.lat}, lng: ${start.lng}, label: ${q(w.startLabel)} },
      desc: ${q(w.desc)}
    }`;
}

// Puts a record into the audits object: in place of the walk's own record when
// it is there, otherwise last.
function upsertAudit(text, id, record) {
  const head = `\n    '${id}': {\n`;
  const at = text.indexOf(head);
  if (at >= 0) {
    const end = text.indexOf('\n    }', at + head.length);
    return text.slice(0, at + 1) + record + text.slice(end + '\n    }'.length);
  }
  const anchor = text.lastIndexOf('\n  };');
  return `${text.slice(0, anchor).replace(/\s*$/, '')},\n${record}${text.slice(anchor)}`;
}

function mapKey(doc, probe) {
  return Object.keys(doc).find(k => doc[k] && typeof doc[k] === 'object' && !Array.isArray(doc[k]) && probe(doc[k]));
}

function encodeCommons(file) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_')).replace(/%2C/g, ',').replace(/%28/g, '(').replace(/%29/g, ')')}`;
}

function imageEntry(spec, w) {
  if (mapPicture(w)) {
    const img = routeMapImage(w);
    return { id: w.id, approvedReviewId: `orma-route-map-${w.id}`, approvedAt: spec.at, fields: {
      imageIcon: img, heroImage: img, imageAlt: routeMapAlt(w), imageCredit: ROUTE_MAP_CREDIT, imageCreditText: ROUTE_MAP_CREDIT,
      imageCreator: 'ORMA', imageLicence: 'ORMA-owned', imageSourceType: ROUTE_MAP_TYPE } };
  }
  const p = w.photo;
  const img = `images/trails/${p.local}`;
  const mly = p.platform === 'mapillary';
  return { id: w.id, approvedReviewId: `${mly ? 'mapillary' : 'commons'}-${w.id}-on-route`, approvedAt: spec.at, fields: {
    imageIcon: img, heroImage: img, imageAlt: p.alt, imageCredit: p.credit, imageCreditText: `${p.credit} by ${p.creator}`,
    imageCreator: p.creator, imageLicence: p.licence, imageLicenceUrl: p.licenceUrl,
    imageSourcePage: p.sourcePage || (mly ? `https://www.mapillary.com/app/?pKey=${p.key}` : encodeCommons(p.file)),
    imageSourceType: 'licensed-source' } };
}

function upsertSorted(list, entry) {
  const same = list.findIndex(e => e.id === entry.id);
  if (same >= 0) { list[same] = entry; return; }
  let at = list.findIndex(e => e.id > entry.id);
  if (at < 0) at = list.length;
  list.splice(at, 0, entry);
}

function upsertItName(text, id, name) {
  const lines = text.split('\n');
  const line = `  ${q(id)}: ${q(name)},`;
  const same = lines.findIndex(l => l.startsWith(`  ${q(id)}:`));
  if (same >= 0) { lines[same] = line; return lines.join('\n'); }
  const at = lines.findIndex(l => { const m = l.match(/^ {2}"([^"]+)":/); return m && m[1] > id; });
  if (at >= 0) { lines.splice(at, 0, line); return lines.join('\n'); }
  // The id sorts after every entry: it goes after the last one.
  let last = -1;
  lines.forEach((l, i) => { if (/^ {2}"[^"]+":/.test(l)) last = i; });
  if (last < 0) throw new Error(`no place for ${id} in ${IT_NAMES}`);
  if (!lines[last].trimEnd().endsWith(',')) lines[last] = lines[last].trimEnd() + ',';
  lines.splice(last + 1, 0, line);
  return lines.join('\n');
}

function stepRecords(spec, root, log) {
  const byId = promotedRecords(root);
  const lines = JSON.parse(read(root, LINES));
  let audits = read(root, AUDITS);
  for (const w of spec.walks) {
    const t = byId[w.id];
    const f = lines.features.find(x => x.properties.trail_id === w.id);
    if (!t || !f) throw new Error(`${w.id} has no line or no promoted record: run the lines and promote steps`);
    audits = upsertAudit(audits, w.id, renderRecord(spec, w, t, f));
  }
  const changed = [];
  if (write(root, AUDITS, audits)) changed.push(AUDITS);

  const rs = JSON.parse(read(root, ROUTE_SOURCES));
  const rsKey = mapKey(rs, m => Object.values(m).some(v => v && v.foundBy));
  for (const w of spec.walks) rs[rsKey][w.id] = { url: w.page, publisher: walkSource(spec, w).publisher, name: w.pageName, quote: w.quote, foundBy: 'orma-hand-audit', verifiedAt: spec.at };
  if (write(root, ROUTE_SOURCES, `${JSON.stringify(rs, null, 2)}\n`)) changed.push(ROUTE_SOURCES);

  const sl = JSON.parse(read(root, SLUGS));
  const slKey = mapKey(sl, m => Object.values(m).some(v => v && v.slug));
  for (const w of spec.walks) sl[slKey][w.id] = { name: w.name, slug: w.slug, gloss: w.gloss };
  if (write(root, SLUGS, `${JSON.stringify(sl, null, 2)}\n`)) changed.push(SLUGS);

  const io = JSON.parse(read(root, IMAGES));
  const ioKey = Object.keys(io).find(k => Array.isArray(io[k]));
  for (const w of spec.walks) upsertSorted(io[ioKey], imageEntry(spec, w));
  if (write(root, IMAGES, `${JSON.stringify(io, null, 2)}\n`)) changed.push(IMAGES);


  let names = read(root, IT_NAMES);
  for (const w of spec.walks) names = upsertItName(names, w.id, w.itName);
  if (write(root, IT_NAMES, names)) changed.push(IT_NAMES);
  log(`[board-batch] records: ${changed.length ? `wrote ${changed.join(', ')}` : 'nothing to change'}`);
}

// Draws the map picture of each walk built without a photo, once: a drawing
// already in images/trails/ is kept, so a second run changes nothing.
async function stepDraw(spec, root, log) {
  const todo = spec.walks.filter(w => mapPicture(w) && !fs.existsSync(path.join(root, routeMapImage(w))));
  if (!todo.length) return;
  const byId = promotedRecords(root);
  const { drawCards } = require(path.join(root, 'scripts', 'render-trail-illustrations.js'));
  await drawCards(todo.map(w => ({ trail: { ...byId[w.id], distance: w.distance, elevation: w.elevation }, file: path.join(root, routeMapImage(w)), label: 'ROUTE MAP' })));
  log(`[board-batch] drew the map picture of ${todo.map(w => w.id).join(', ')}`);
}

// ---------------------------------------------------------------- Italian

function italianDict(spec) {
  const out = {};
  const put = (id, en, it) => {
    if (!en) return;
    if (!it) throw new Error(`${id}: no Italian for "${en.slice(0, 60)}…"`);
    out[en] = it;
  };
  for (const w of spec.walks) {
    const x = w.it;
    for (const k of ['gloss', 'desc', 'tips', 'terrainType', 'shadeDesc', 'terrainDesc', 'waterDesc', 'dogNotes', 'startLabel']) put(w.id, w[k], x[k]);
    if (mapPicture(w)) {
      out[routeMapAlt(w)] = routeMapAltIt(w);
      out[ROUTE_MAP_CREDIT] = ROUTE_MAP_CREDIT_IT;
    } else {
      put(w.id, w.photo.alt, x.alt);
      put(w.id, w.photo.credit, x.credit);
    }
    put(w.id, w.guidance.start, x.start);
    put(w.id, w.guidance.sequence, x.sequence);
    put(w.id, w.guidance.switches || (w.guidance.steps && `${w.guidance.steps.join('; ')}.`), x.switches || (x.steps && `${x.steps.join('; ')}.`));
    (w.guidance.steps || []).forEach((h, i) => put(w.id, h, (x.steps || [])[i]));
    w.hazards.forEach((h, i) => put(w.id, h, (x.hazards || [])[i]));
    Object.assign(out, x.more || {});
  }
  return Object.assign({ 'Drinking water': 'Acqua potabile' }, spec.itMore || {}, out);
}

// ---------------------------------------------------------------- seasons

function seasonFor(spec, w, t) {
  const { snowEstimate } = require(path.join(ROOT, 'scripts', 'trail-seasons'));
  const highPoint = Math.round(Math.max(0, ...(t.elevationProfile || []).map(p => p.elev).filter(Number.isFinite)));
  const season = highPoint ? { highPoint } : {};
  if (w.season && w.season.months) season.recommended = { months: w.season.months, source: w.season.source };
  else { const snow = snowEstimate(highPoint); if (snow) season.snow = snow; }
  if (w.season && w.season.winterUse) season.winterUse = w.season.winterUse;
  return season;
}

// Adds the batch's walks to data/trail-seasons.json. Every other walk's entry
// stays exactly as it is (build-trail-seasons would measure them all again).
function stepSeasons(spec, root, log, { keep = {} } = {}) {
  const doc = JSON.parse(read(root, SEASONS));
  const byId = promotedRecords(root);
  let added = 0;
  let entries = Object.entries(doc.trails);
  for (const w of spec.walks) {
    const at = entries.findIndex(([id]) => id === w.id);
    if (at >= 0 && !w.season && !keep[w.id]) continue;
    const season = keep[w.id] || seasonFor(spec, w, byId[w.id]);
    if (at >= 0) {
      if (JSON.stringify(entries[at][1]) !== JSON.stringify(season)) { entries[at] = [w.id, season]; added += 1; }
      continue;
    }
    // A new entry goes where the file's order puts it; nothing else moves.
    let place = entries.findIndex(([id]) => id > w.id);
    if (place < 0) place = entries.length;
    entries = [...entries.slice(0, place), [w.id, season], ...entries.slice(place)];
    added += 1;
  }
  doc.trails = Object.fromEntries(entries);
  write(root, SEASONS, `${JSON.stringify(doc, null, 2)}\n`);
  log(`[board-batch] seasons: ${added ? `${added} entr${added === 1 ? 'y' : 'ies'} written` : 'nothing to change'}`);
}

// ---------------------------------------------------------------- lead rule

// Gives each walk its lead or muzzle line (data/trail-lead-lines.json): the
// spec's own leadRule code, or the plain national rule read from dogNotes. A
// walk that still has none is named here, and lead-lines.test.js fails on it.
function stepLeadLines(spec, root, log) {
  const { PLAIN_NATIONAL, NAMES_A_RULE, readLeadLines, serialise } = require('./lead-lines');
  const data = readLeadLines(root);
  const open = [];
  let added = 0;
  for (const w of spec.walks) {
    const code = w.leadRule || data.walks[w.id] || (PLAIN_NATIONAL.test(String(w.dogNotes).trim()) ? 'national' : null);
    if (code && code !== 'none' && !data.lines[code]) throw new Error(`${w.id}: leadRule "${code}" is not in ${LEAD_LINES}`);
    if (!code) { if (NAMES_A_RULE.test(w.dogNotes)) open.push(w.id); continue; }
    if (data.walks[w.id] !== code) { data.walks[w.id] = code; added += 1; }
  }
  if (added) write(root, LEAD_LINES, serialise(data));
  log(`[board-batch] lead lines: ${added} written`);
  if (open.length) log(`[board-batch] lead lines: give a leadRule code (or 'none') to ${open.join(', ')}`);
}

// ---------------------------------------------------------------- count

function wrapComment(text, width = 76) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '    //';
  for (const word of words) {
    if (`${line} ${word}`.length > width && line !== '    //') { lines.push(line); line = '    //'; }
    line += ` ${word}`;
  }
  lines.push(line);
  return lines.join('\n');
}

const COUNT_RE = /( {4}expect\(catalogue\)\.toHaveLength\()(\d+)(\);\n {4}expect\(currentSiteTrails\(catalogue\)\)\.toHaveLength\()(\d+)(\);)/;

function upsertCount(text, note, all, shown) {
  const m = text.match(COUNT_RE);
  if (!m) throw new Error(`${COUNT_TEST}: the count lines were not found`);
  const flat = s => s.replace(/\n\s*\/\/\s*/g, ' ');
  const block = text.slice(0, m.index);
  const commentStart = block.lastIndexOf('    // Then ');
  const last = commentStart >= 0 ? flat(block.slice(commentStart)) : '';
  let head = block;
  if (last.includes(flat(note))) head = block.slice(0, commentStart);
  else head = block.replace(/\s*$/, '\n');
  const comment = `${wrapComment(`Then ${all} and ${shown} ${note}`)}\n`;
  return `${head}${comment}${m[1]}${all}${m[3]}${shown}${m[5]}${text.slice(m.index + m[0].length)}`;
}

function counts(root) {
  const out = spawnSync(process.execPath, ['-e', `
    const { loadProductionTrails } = require('./scripts/load-production-trails');
    const { currentSiteTrails } = require('./backoffice/services/public-site-trails');
    const all = loadProductionTrails(process.cwd());
    console.log(JSON.stringify([all.length, currentSiteTrails(all).length]));`], { cwd: root, encoding: 'utf8', maxBuffer: 1e9 });
  if (out.status !== 0) throw new Error(`counting the catalogue failed:\n${out.stderr}`);
  return JSON.parse(out.stdout.trim().split('\n').pop());
}

function stepCount(spec, root, log) {
  const [all, shown] = counts(root);
  const text = read(root, COUNT_TEST);
  const m = text.match(COUNT_RE);
  if (m && +m[2] === all && +m[4] === shown) { log(`[board-batch] count: ${all} and ${shown}, as the test has it`); return; }
  write(root, COUNT_TEST, upsertCount(text, spec.countNote, all, shown));
  log(`[board-batch] count: the test now expects ${all} and ${shown}`);
}

// ---------------------------------------------------------------- shell steps

function run(root, command, args, { env = {}, quiet = false, allowFail = false } = {}) {
  const res = spawnSync(command, args, { cwd: root, encoding: 'utf8', maxBuffer: 1e9,
    env: { ...process.env, PATH: `/Library/Developer/CommandLineTools/usr/bin:${process.env.PATH}`, ...env } });
  const output = `${res.stdout || ''}${res.stderr || ''}`;
  if (res.status !== 0 && !allowFail) throw new Error(`${command} ${args.join(' ')} failed:\n${output.slice(-4000)}`);
  if (!quiet) { const tail = output.trim().split('\n').slice(-1)[0]; if (tail) console.log(`  ${tail}`); }
  return { ok: res.status === 0, output };
}

function stepPromote(spec, root) {
  run(root, process.execPath, ['scripts/promote-osm-trails.js', '--region', 'board']);
}

function stepGenerate(spec, root, log) {
  const offline = { ORMA_PROMOTE_OFFLINE: 'true' };
  run(root, 'npm', ['run', '-s', 'generate:artifacts'], { env: offline, quiet: true });
  const dict = path.join(os.tmpdir(), `board-batch-it-${process.pid}.json`);
  fs.writeFileSync(dict, JSON.stringify(italianDict(spec), null, 1));
  run(root, process.execPath, ['scripts/trail-text-it.js', '--apply', dict]);
  fs.unlinkSync(dict);
  // ORMA_OFFLINE_OPTIONAL=1 (merge trains, when Overpass is unreachable): a
  // package that cannot be built is left for the scheduled offline workflow.
  const offlineOptional = process.env.ORMA_OFFLINE_OPTIONAL === '1';
  const missing = [];
  // On a train (ORMA_OFFLINE_OPTIONAL=1) a walk whose rider already carries its
  // package keeps it: rebuilding ~900 packages one by one took over 12 hours.
  let kept = 0;
  for (const w of spec.walks) {
    if (offlineOptional && fs.existsSync(path.join(root, 'offline', 'packages', w.id, 'manifest.json'))) { kept++; continue; }
    // ORMA_OFFLINE_SKIP=1: build none here; the scheduled offline workflow adds the rest.
    if (offlineOptional && process.env.ORMA_OFFLINE_SKIP === '1') { missing.push(w.id); continue; }
    const res = run(root, process.execPath, ['scripts/build-offline-packages.js', `--trail=${w.id}`], { quiet: true, allowFail: offlineOptional });
    if (!res.ok) missing.push(w.id);
  }
  if (kept) { log(`[board-batch] generate: kept ${kept} offline package(s) the riders built`); run(root, process.execPath, ['scripts/build-offline-packages.js', '--registry'], { quiet: true }); }
  if (missing.length) log(`[board-batch] generate: ${missing.length} offline package(s) left for the scheduled offline workflow: ${missing.join(', ')}`);
  run(root, 'npm', ['run', '-s', 'generate:artifacts'], { env: offline, quiet: true });
  run(root, 'npm', ['run', '-s', 'build:trail-page-bundle'], { quiet: true });
  run(root, 'npm', ['run', '-s', 'build:avalanche-regions'], { quiet: true });
  // Winter sun is built by hand per walk (it needs terrain tiles), so a batch adds
  // its own walks; without them a big train drops the catalogue under the 90% test.
  const sun = run(root, 'npm', ['run', '-s', 'build:winter-sun', '--', '--only', spec.walks.map(w => w.id).join(',')], { quiet: true, allowFail: true });
  if (!sun.ok) log(`[board-batch] generate: winter sun not built for this batch (terrain tiles unreachable); run build:winter-sun -- --only <ids> before merging`);
  // promote:trails re-stamps the other regions' height caches; a board batch never changes them.
  for (const cache of ['data/elevation-cache-dolomites.json', 'data/elevation-cache-savoy.json']) {
    run(root, 'git', ['checkout', 'HEAD', '--', cache], { quiet: true, allowFail: true });
  }
  const restamped = STAMPED.filter(rel => keepIfOnlyRestamped(root, rel));
  log(`[board-batch] generate: pages, Italian, offline maps and bundles rebuilt${restamped.length ? `; ${restamped.length} files only re-stamped, left as they were` : ''}`);
}

// The generators stamp generatedAt on every run. A file whose only change is
// that stamp goes back to the committed one, so a run that changes nothing
// leaves nothing to commit.
const STAMPED = ['data/regions-manifest.json', 'regions-runtime-manifest.js', 'data/elevation-cache-board.json',
  'data/generated/trail-validation-report.json'];
function keepIfOnlyRestamped(root, rel) {
  // During a merge the file to match is main's (MERGE_HEAD), not the branch's.
  const merging = run(root, 'git', ['rev-parse', '-q', '--verify', 'MERGE_HEAD'], { quiet: true, allowFail: true }).ok;
  const committed = run(root, 'git', ['show', `${merging ? 'MERGE_HEAD' : 'HEAD'}:${rel}`], { quiet: true, allowFail: true });
  if (!committed.ok || !fs.existsSync(path.join(root, rel))) return false;
  const now = read(root, rel);
  const bare = text => text.replace(/("generatedAt"\s*:\s*)"[^"]*"/g, '$1""');
  if (now === committed.output || bare(now) !== bare(committed.output)) return false;
  write(root, rel, committed.output);
  return true;
}

function stepChecks(spec, root, log) {
  run(root, 'git', ['add', '-A'], { quiet: true });
  const failures = [];
  const check = (label, command, args) => { const r = run(root, command, args, { allowFail: true, quiet: true }); log(`[board-batch] ${r.ok ? 'pass' : 'FAIL'} ${label}`); if (!r.ok) failures.push(`${label}\n${r.output.slice(-3000)}`); return r; };
  check('check:generated', 'npm', ['run', '-s', 'check:generated']);
  check('check:seal-seasons', 'npm', ['run', '-s', 'check:seal-seasons']);
  for (const w of spec.walks) {
    const r = run(root, process.execPath, ['scripts/board-walk-bar.js', '--id', w.id], { allowFail: true, quiet: true });
    const passes = /"passes":\s*true/.test(r.output);
    log(`[board-batch] ${passes ? 'pass' : 'FAIL'} walk bar ${w.id}`);
    if (!passes) failures.push(`walk bar ${w.id}\n${r.output.slice(-3000)}`);
  }
  check('catalogue and walk bar tests', 'npx', ['jest', COUNT_TEST, 'scripts/board-walk-bar.test.js', 'scripts/board-batch.test.js']);
  if (failures.length) throw new Error(`Checks failed:\n\n${failures.join('\n\n')}`);
}

// ---------------------------------------------------------------- merges

// Main's side, plus whatever the batch added: keys main lacks (recursively)
// and array items main lacks (by id, else by value). Main wins where both set one.
function unionJson(main, mine) {
  if (Array.isArray(main) && Array.isArray(mine)) {
    const keyOf = item => (item && typeof item === 'object' && item.id !== undefined ? `id:${item.id}` : JSON.stringify(item));
    const have = new Set(main.map(keyOf));
    return [...main, ...mine.filter(item => !have.has(keyOf(item)))];
  }
  if (main && mine && typeof main === 'object' && typeof mine === 'object' && !Array.isArray(main) && !Array.isArray(mine)) {
    const out = { ...main };
    for (const [k, v] of Object.entries(mine)) out[k] = k in main ? unionJson(main[k], v) : v;
    return out;
  }
  return main;
}

// A file in conflict, rewritten with both sides' lines (git merge-file --union).
function unionTextFile(root, f) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'board-batch-union-'));
  const stage = (n, name) => {
    const file = path.join(tmp, name);
    fs.writeFileSync(file, run(root, 'git', ['show', `:${n}:${f}`], { quiet: true, allowFail: true }).output);
    return file;
  };
  const [base, ours, theirs] = [stage(1, 'base'), stage(2, 'ours'), stage(3, 'theirs')];
  const merged = spawnSync('git', ['merge-file', '--union', '-p', ours, base, theirs], { encoding: 'utf8',
    env: { ...process.env, PATH: `/Library/Developer/CommandLineTools/usr/bin:${process.env.PATH}` } }).stdout;
  fs.rmSync(tmp, { recursive: true, force: true });
  write(root, f, merged);
  run(root, 'git', ['add', '--', f], { quiet: true });
}

// After `git merge origin/main` stops: takes main's side of every generated file
// and of each hand file in conflict, keeps the batch's own lines, heights and
// season entries from the branch, and lets the steps write the batch again.
function resolveMerge(spec, root, log) {
  if (!run(root, 'git', ['rev-parse', '-q', '--verify', 'MERGE_HEAD'], { quiet: true, allowFail: true }).ok) throw new Error('No merge is in progress: run `git merge origin/main` first.');
  const show = rel => run(root, 'git', ['show', `HEAD:${rel}`], { quiet: true }).output;
  const ids = new Set(spec.walks.map(w => w.id));
  const mineLines = JSON.parse(show(LINES)).features.filter(f => ids.has(f.properties.trail_id));
  const mineHeights = JSON.parse(show('data/elevation-cache-board.json')).points || {};
  const mineSeasons = JSON.parse(show(SEASONS)).trails;
  const conflicted = run(root, 'git', ['diff', '--name-only', '--diff-filter=U'], { quiet: true }).output.split('\n').filter(Boolean);
  const take = new Set([...GENERATED, ...conflicted.filter(f => HAND.includes(f) || GENERATED_DIRS.some(d => f.startsWith(d)))]);
  const union = conflicted.filter(f => ADD_ONLY_JSON.includes(f));
  const unionText = conflicted.filter(f => ADD_ONLY_TEXT.includes(f));
  const left = conflicted.filter(f => !take.has(f) && !union.includes(f) && !unionText.includes(f));
  if (left.length) throw new Error(`These conflicts are not the batch tool's to settle; resolve them by hand, then rerun:\n  ${left.join('\n  ')}`);
  for (const f of take) run(root, 'git', ['checkout', 'MERGE_HEAD', '--', f], { quiet: true, allowFail: true });
  for (const f of unionText) unionTextFile(root, f);
  for (const f of union) {
    const main = JSON.parse(run(root, 'git', ['show', `MERGE_HEAD:${f}`], { quiet: true }).output);
    write(root, f, `${JSON.stringify(unionJson(main, JSON.parse(show(f))), null, 2)}\n`);
    run(root, 'git', ['add', '--', f], { quiet: true });
  }
  for (const d of GENERATED_DIRS) if (conflicted.some(f => f.startsWith(d))) run(root, 'git', ['checkout', 'MERGE_HEAD', '--', d], { quiet: true, allowFail: true });
  const lines = JSON.parse(read(root, LINES));
  for (const f of mineLines) if (!lines.features.some(x => x.properties.trail_id === f.properties.trail_id)) lines.features.push(f);
  write(root, LINES, boardLinesText(lines));
  const heights = JSON.parse(read(root, 'data/elevation-cache-board.json'));
  for (const k of Object.keys(mineHeights)) if (!(k in heights.points)) heights.points[k] = mineHeights[k];
  write(root, 'data/elevation-cache-board.json', JSON.stringify(heights));
  log(`[board-batch] merge: took main's side of ${take.size} files${[...union, ...unionText].length ? `, joined ${[...union, ...unionText].join(', ')}` : ''}; kept ${mineLines.length} lines of this batch`);
  const keep = {};
  for (const id of ids) if (mineSeasons[id]) keep[id] = mineSeasons[id];
  return { keep };
}

// ---------------------------------------------------------------- main

// The merge train (scripts/merge-train.js) settles each batch's own files one
// PR at a time, then rebuilds the pages and runs the checks once for them all.
const TRAIN_STEPS = ['generate', 'count', 'checks'];
function combineSpecs(specs) {
  return { batch: specs.map(s => s.batch).join(' + '), walks: specs.flatMap(s => s.walks), countNote: specs[specs.length - 1].countNote };
}

async function main(argv = process.argv.slice(2), { root = ROOT, log = console.log } = {}) {
  const specPaths = argv.filter(a => !a.startsWith('--'));
  if (!specPaths.length) { log('Usage: node scripts/board-batch.js <spec.js> [more specs…] [--resolve] [--steps=a,b] [--no-checks]'); return 1; }
  const stepsArg = argv.find(a => a.startsWith('--steps='));
  let steps = stepsArg ? stepsArg.slice(8).split(',') : [...STEPS];
  const unknown = steps.filter(s => !STEPS.includes(s));
  if (unknown.length) throw new Error(`unknown steps: ${unknown.join(', ')} (steps are ${STEPS.join(', ')})`);
  if (argv.includes('--no-checks')) steps = steps.filter(s => s !== 'checks');
  const specs = specPaths.map(p => Object.assign(loadSpec(p), { file: path.resolve(p) }));
  if (specs.length > 1) {
    const perBatch = steps.filter(s => !TRAIN_STEPS.includes(s));
    if (perBatch.length || argv.includes('--resolve')) throw new Error(`several specs at once run only ${TRAIN_STEPS.join(', ')}, without --resolve (the merge train)`);
  }
  const spec = specs.length > 1 ? combineSpecs(specs) : specs[0];
  // The train settles its riders with --resolve: they are open batches themselves, so only the tree and main are read then.
  if (specs.length > 1) {
    const shared = sharedIds(Object.fromEntries(specs.map(s => [path.basename(s.file), s])));
    if (shared.length) throw new Error(`batches of this train share walk ids:\n  ${shared.map(([id, files]) => `${id}: ${files.join(', ')}`).join('\n  ')}`);
  } else if (steps.includes('lines')) checkReusedIds(spec, root, log, { withOpen: !argv.includes('--resolve') });
  let seasonKeep = {};
  if (argv.includes('--resolve')) ({ keep: seasonKeep } = resolveMerge(spec, root, log));
  log(`[board-batch] ${spec.batch}: ${spec.walks.length} walks; steps ${steps.join(', ')}`);
  for (const step of steps) {
    log(`[board-batch] — ${step}`);
    if (step === 'records' || step === 'generate') {
      const byId = fs.existsSync(path.join(root, 'board-trails-data.js')) ? promotedRecords(root) : {};
      applyDogStandards(spec, w => (byId[w.id] || {}).startPoint);
    }
    if (step === 'lines') await stepLines(spec, root, log);
    if (step === 'images') stepImages(spec, root, log);
    if (step === 'promote') stepPromote(spec, root, log);
    if (step === 'seasons') { stepSeasons(spec, root, log, { keep: seasonKeep }); stepLeadLines(spec, root, log); }
    if (step === 'records') { stepRecords(spec, root, log); await stepDraw(spec, root, log); }
    if (step === 'generate') stepGenerate(spec, root, log);
    if (step === 'count') stepCount(spec, root, log);
    if (step === 'checks') stepChecks(spec, root, log);
  }
  if (argv.includes('--resolve')) log('[board-batch] merge settled: review `git diff --cached --stat`, then `git commit --no-edit`.');
  log('[board-batch] done');
  return 0;
}

if (require.main === module) {
  main().then(code => { process.exitCode = code; }).catch(error => { console.error(`[board-batch] ${error.message}`); process.exitCode = 1; });
}

module.exports = { allSpecs, sharedIds, reusedIds, ROUTE_MAP_TYPE, REGION_DOG_DEFAULTS, applyDogStandards, GENERATED, ADD_ONLY_TEXT, unionJson, unionTextFile, ADD_ONLY_JSON, combineSpecs, TRAIN_STEPS, keepIfOnlyRestamped, loadSpec, renderRecord, upsertAudit, upsertItName, upsertSorted, upsertCount, italianDict, imageEntry, lineArgs, seasonFor, STEPS, main };

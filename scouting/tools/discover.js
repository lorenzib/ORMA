#!/usr/bin/env node
'use strict';

/**
 * Pool discovery: finds every official board's Outdooractive walks in ORMA's
 * regions, so the queue grows from real counts instead of hand surveys.
 *
 * It is dry like the other scouting tools: it reads Outdooractive and writes
 * only under its work folder, plus scouting/pools and scouting/queue.md when
 * `pools --write` is given. It never builds a walk and never merges.
 *
 *   node scouting/tools/discover.js sitemap --work <dir>
 *       Outdooractive's tour sitemap -> <dir>/sitemap.txt (one URL a line).
 *   node scouting/tools/discover.js slugs --work <dir> [--min 3]
 *       Reads one sample tour per area slug (five for big slugs) and keeps the
 *       slugs with a sample near an ORMA locality -> <dir>/slugs.json.
 *   node scouting/tools/discover.js sources --work <dir>
 *       One page per official or borderline publisher seen in the samples:
 *       its route count and the 50 routes it lists -> <dir>/sources.json.
 *   node scouting/tools/discover.js tours --work <dir> [--budget 2000] [--max-rank 2]
 *       Reads the walking tours of the kept slugs, resumably, most promising
 *       first: routes an official publisher lists (rank 0), slugs whose sample
 *       was official (1), borderline (2); the rest (3) only with --max-rank 3
 *       -> <dir>/tours.jsonl (one parsed page a line; pages are not kept).
 *   node scouting/tools/discover.js pools --work <dir> [--write] [--date YYYY-MM-DD]
 *       Groups the official publishers' in-scope tours into pools. Prints the
 *       counts; with --write it appends the new tours to
 *       scouting/pools/oa-official-candidates.tsv, writes
 *       scouting/pools/discovered-<date>.md and adds each new publisher to
 *       scouting/queue.md as "proposed". The backoffice lane screens only
 *       "queued" rows, so a proposed pool waits for the owner.
 *
 * Every request sends the ORMA User-Agent, waits at least 1.3 s after the last
 * one, and backs off on 429 and 5xx (scouting/ROUTINE.md).
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const UA = 'ORMA/1.0 (github lorenzib/ORMA; board-line builder)';
const PACE_MS = 1300;
// Two pages may download at once, but requests still START at least PACE_MS
// apart, so the request rate stays what ROUTINE.md asks for.
const WORKERS = 2;
const SITEMAP = page => `https://www.outdooractive.com/en/tour-sitemap.xml?page=${page}`;

// Walking categories in Outdooractive's tour URLs. Bike, ski, climbing and
// via ferrata routes never become ORMA walks, so they cost no request.
const WALK_CATEGORIES = new Set(['hiking-trail', 'mountain-hike', 'themed-walk', 'hiking', 'winter-hiking', 'pilgrimage', 'city-walk']);
// Titles that can't become a walk under scouting/RULES.md.
const TITLE_OUT = /\b(ski|skitour|snowshoe|ciaspol\w*|schneeschuh\w*|raquette\w*|ferrata|klettersteig|mtb|e-?bike|bike|radtour|vélo|velo|sci alpinismo|skitouren)\b/i;
// A start further than this from every ORMA locality is outside the regions.
const SCOPE_KM = 30;
// Slugs bigger than this span more than one area, so five samples decide.
const BIG_SLUG = 300;

// Publishers: official boards, parks and public bodies (scouting/RULES.md,
// "Sources"). A publisher must be an Outdooractive verified partner AND have an
// authority word in its name; verified partners without one go to the owner.
const AUTHORITY = new RegExp([
  'touris', 'turism', 'turist', '\\bapt\\b', '\\bazienda per il turismo', 'consorzio', 'pro loco', '\\bcomune\\b', '\\bcomuni\\b', 'gemeinde',
  'commune\\b', 'municipal', 'città di', 'stadt ', 'parco', '\\bpark\\b', 'nationalpark', 'naturpark', '\\bparc\\b', 'riserva', 'réserve', 'reserve naturelle',
  'region', 'provincia', 'province', 'provinz', 'kanton', 'canton', 'département', 'departement', 'unione montana', 'comunità montana', 'comunita montana',
  'comunità di valle', 'comunita di valle', 'ufficio', 'office de tourisme', 'office du tourisme', '\\bot\\b', 'infopoint', 'tourist office', 'visit',
  'ferienregion', 'holiday region', 'vacanze', 'verkehrsverein', 'tourismusverein', 'tourismusverband', '\\btvb\\b', '\\bidm\\b', '\\bdmo\\b',
  'conservatoire', 'cen ', 'asters', 'geopark', 'unesco', 'ecomuseo', 'gal ', 'syndicat', 'agence', 'association touristique', 'associazione turistica',
  'ente ', 'fondazione', 'dolomiti', 'dolomites', 'alpi ', 'valle ', 'val ', 'tal\\b', 'valley',
].join('|'), 'i');
// Never official, whatever the badge says: Outdooractive's own editors,
// guidebook and map publishers, alpine clubs (unless the owner adds a section,
// as with CAI Sampierdarena), huts, lift companies and other businesses.
const NOT_AUTHORITY = new RegExp([
  'outdooractive', '\\badac\\b', '\\bdav\\b', '\\b[öo]av\\b', 'sektion', 'naturfreunde', 'rother', 'kompass', 'bruckmann', 'alpenverein', 'alpenvereinaktiv', '\\bsac\\b', '\\bcai\\b', '\\bffcam\\b',
  'h[üu]tte', 'rifugio', 'refuge', '\\bhut\\b', 'baita', 'malga', '\\balm\\b', 'bergbahn', 'funivi', 'seilbahn', 'téléphérique', 'remontées', 'skirama',
  'superski', 'hotel', 'residence', 'b&b', 'camping', 'garni', 'agriturismo', 'gasthof', 'pension', 'wanderschule', 'guide alpine', 'bergführer',
  'mountain guide', 'magazine', 'verlag', 'edizioni', 'éditions',
].join('|'), 'i');

// ---------------------------------------------------------------- helpers

function arg(argv, name, fallback = null) {
  const index = argv.indexOf(name);
  return index >= 0 ? argv[index + 1] : fallback;
}

function tourId(url) {
  const match = String(url).match(/\/(\d+)\/?$/);
  return match ? match[1] : null;
}

/** /en/route/<category>/<slug>/<name>/<id>/ */
function urlParts(url) {
  const match = String(url).match(/outdooractive\.com\/[a-z]{2}\/route\/([^/]+)\/([^/]+)\/([^/]+)\/(\d+)\/?$/);
  return match ? { category: match[1], slug: match[2], name: match[3], id: match[4] } : null;
}

function distanceKm(a, b) {
  const lat = (a[0] + b[0]) / 2 * Math.PI / 180;
  return Math.hypot((a[0] - b[0]) * 111.195, (a[1] - b[1]) * 111.195 * Math.cos(lat));
}

/** ORMA's localities, from the site's own regions-config.js. */
function loadLocalities(root = ROOT) {
  const source = fs.readFileSync(path.join(root, 'regions-config.js'), 'utf8');
  const match = source.match(/const LOCALITIES = (\[[\s\S]*?\n  \]);/);
  if (!match) throw new Error('LOCALITIES not found in regions-config.js');
  // eslint-disable-next-line no-new-func
  return Function(`return ${match[1]};`)().map(([name, lat, lon, valley, region]) => ({ name, lat, lon, valley, region }));
}

/** The nearest locality to a start, and whether it is close enough to count. */
function scopeOf(start, localities, scopeKm = SCOPE_KM) {
  if (!start) return { inScope: false, region: null, valley: null, km: null };
  let best = null;
  for (const place of localities) {
    const km = distanceKm(start, [place.lat, place.lon]);
    if (!best || km < best.km) best = { km, place };
  }
  return { inScope: best.km <= scopeKm, region: best.place.region, valley: best.place.valley, km: Math.round(best.km * 10) / 10 };
}

/** Repeats a replacement until nothing changes, so no nested tag survives. */
function replaceUntilStable(text, pattern, replacement) {
  let previous;
  let current = text;
  do {
    previous = current;
    current = current.replace(pattern, replacement);
  } while (current !== previous);
  return current;
}

/**
 * A page as plain text cells for reading figures. Only used to read facts;
 * nothing here is ever shown as HTML. &amp; is decoded last, so no entity is
 * decoded twice.
 */
function pageText(html) {
  let text = replaceUntilStable(String(html), /<(script|style)\b[^>]*>[\s\S]*?<\/\1[^>]*>/gi, ' ');
  text = replaceUntilStable(text, /<[^<>]*>/g, ' | ');
  text = text.replace(/[<>]/g, ' ')
    .replace(/&nbsp;/gi, ' ').replace(/&bull;/gi, '•').replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ');
  return text.replace(/(\s*\|\s*)+/g, ' | ');
}

/** The JSON inside each ld+json script block. */
function ldJsonBlocks(html) {
  const blocks = [];
  const pattern = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script[^>]*>/gi;
  for (const match of String(html).matchAll(pattern)) blocks.push(match[1]);
  return blocks;
}

function number(value) {
  return value == null ? null : Number(String(value).replace(/,/g, ''));
}

/** One English tour page -> the facts discovery needs. Pages are not kept. */
function parseTourPage(html, url) {
  const parts = urlParts(url) || {};
  const text = pageText(html);
  const out = { id: parts.id || tourId(url), url, slug: parts.slug || null, category: parts.category || null };
  const title = String(html).match(/<title>([\s\S]*?)(?: &bull;| •|<\/title>)/);
  out.title = title ? title[1].trim() : null;
  for (const block of ldJsonBlocks(html)) {
    let data;
    try { data = JSON.parse(block); } catch { continue; }
    for (const item of Array.isArray(data) ? data : [data]) {
      if (item && item.publisher && item.publisher.name && !out.publisher) out.publisher = String(item.publisher.name).trim();
      const line = item && item.geo && item.geo.line;
      if (line && !out.start) {
        const n = String(line).trim().split(/\s+/).map(Number);
        if (n.length >= 2 && n.every(Number.isFinite)) {
          out.start = [n[0], n[1]];
          out.end = [n[n.length - 2], n[n.length - 1]];
        }
      }
      if (item && item.name && !out.title) out.title = String(item.name);
    }
  }
  const responsible = text.indexOf('Responsible for this content');
  if (responsible >= 0) {
    const after = text.slice(responsible, responsible + 400);
    out.verifiedPartner = /Verified partner/i.test(after);
    if (!out.publisher) {
      const name = after.match(/Responsible for this content \| ([^|]+) \|/);
      out.publisher = name ? name[1].trim() : null;
    }
  } else {
    out.verifiedPartner = false;
  }
  const source = String(html).match(/href="https?:\/\/www\.outdooractive\.com\/[a-z]{2}\/source\/[^"/]+\/(\d+)\/"/);
  out.sourceId = source ? source[1] : null;
  const figures = text.match(/\| Distance \| ([\d.,]+) km \| Duration \| (\d+:\d+) h \| Ascent \| ([\d.,]+) m \| Descent \| ([\d.,]+) m/);
  if (figures) {
    out.km = number(figures[1]);
    out.duration = figures[2];
    out.up = number(figures[3]);
    out.down = number(figures[4]);
  }
  const difficulty = text.match(/\| Difficulty \| (Easy|Moderate|Difficult|Medium)\b/);
  out.difficulty = difficulty ? difficulty[1].toLowerCase() : null;
  out.closed = /\| (Closed|Temporarily closed) \|/.test(text.slice(0, 4000));
  return out;
}

/** official: an authority board; review: a verified partner the owner should look at; no: anyone else. */
function classifyPublisher(name, verifiedPartner) {
  const publisher = String(name || '').trim();
  if (!publisher || !verifiedPartner) return 'no';
  if (NOT_AUTHORITY.test(publisher)) return 'no';
  return AUTHORITY.test(publisher) ? 'official' : 'review';
}

/** RULES.md size limits as published; one-way doubling is the lane's job. */
function withinPublishedSize(tour) {
  return Number.isFinite(tour.km) && tour.km >= 1.5 && tour.km <= 15.5 && (!Number.isFinite(tour.up) || tour.up <= 810);
}

// ---------------------------------------------------------------- network

let nextSlot = 0;
/** Reserves the next start time synchronously, so parallel workers never start together. */
function reserveSlot(now = Date.now()) {
  const slot = Math.max(now, nextSlot);
  nextSlot = slot + PACE_MS;
  return slot - now;
}

async function politeGet(url, { attempts = 4, fetchImpl = fetch, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const wait = reserveSlot();
    if (wait > 0) await sleep(wait);
    let response;
    try {
      response = await fetchImpl(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' } });
    } catch (error) {
      if (attempt === attempts) return { status: 0, body: '', error: error.message };
      await sleep(5000 * attempt);
      continue;
    }
    if (response.status === 429 || response.status >= 500) {
      if (attempt === attempts) return { status: response.status, body: '' };
      await sleep(15000 * attempt);
      continue;
    }
    return { status: response.status, body: response.status === 200 ? await response.text() : '' };
  }
  return { status: 0, body: '' };
}

// ---------------------------------------------------------------- stages

/** Runs fn over items with a few workers; results keep no order. */
async function inParallel(items, workers, fn) {
  let index = 0;
  const worker = async () => {
    while (index < items.length) {
      const item = items[index];
      index += 1;
      await fn(item);
    }
  };
  await Promise.all(Array.from({ length: Math.min(workers, items.length) }, worker));
}

async function stageSitemap(work, options = {}) {
  const urls = [];
  for (let page = 1; page <= 40; page += 1) {
    const { status, body } = await politeGet(SITEMAP(page), options);
    if (status !== 200) break;
    const found = [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
    if (!found.length) break;
    urls.push(...found);
    console.log(`[discover] sitemap page ${page}: ${found.length} tours`);
  }
  if (!urls.length) throw new Error('The tour sitemap returned nothing.');
  fs.writeFileSync(path.join(work, 'sitemap.txt'), `${urls.join('\n')}\n`);
  console.log(`[discover] ${urls.length} tours in the sitemap`);
}

function walkingUrls(work) {
  return fs.readFileSync(path.join(work, 'sitemap.txt'), 'utf8').split('\n')
    .map(url => ({ url, parts: urlParts(url) }))
    .filter(item => item.parts && WALK_CATEGORIES.has(item.parts.category));
}

function readJsonl(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(line => {
    try { return JSON.parse(line); } catch { return null; }
  }).filter(Boolean);
}

async function fetchTour(url, options) {
  const { status, body } = await politeGet(url, options);
  if (status !== 200) return { id: tourId(url), url, status };
  return { ...parseTourPage(body, url), status };
}

/** Samples spread through a slug's list: the middle one, or five for a big slug. */
function samplesOf(items) {
  if (items.length < BIG_SLUG) return [items[Math.floor(items.length / 2)]];
  return [0.1, 0.3, 0.5, 0.7, 0.9].map(f => items[Math.floor(items.length * f)]);
}

async function stageSlugs(work, { min = 3, localities = loadLocalities(), ...options } = {}) {
  const bySlug = new Map();
  for (const item of walkingUrls(work)) {
    if (!bySlug.has(item.parts.slug)) bySlug.set(item.parts.slug, []);
    bySlug.get(item.parts.slug).push(item);
  }
  const file = path.join(work, 'slugs.json');
  const slugs = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const todo = [...bySlug.entries()].filter(([slug, items]) => items.length >= min && !slugs[slug]).sort((a, b) => b[1].length - a[1].length);
  console.log(`[discover] ${bySlug.size} slugs with walking tours; ${todo.length} to sample (at least ${min} tours)`);
  const toursFile = path.join(work, 'tours.jsonl');
  let done = 0;
  await inParallel(todo, WORKERS, async ([slug, items]) => {
    const samples = [];
    for (const item of samplesOf(items)) {
      const tour = await fetchTour(item.url, options);
      fs.appendFileSync(toursFile, `${JSON.stringify(tour)}\n`);
      samples.push({ id: tour.id, start: tour.start || null, ...scopeOf(tour.start, localities) });
    }
    slugs[slug] = { tours: items.length, inScope: samples.some(sample => sample.inScope), samples };
    done += 1;
    if (done % 25 === 0 || done === todo.length) {
      fs.writeFileSync(file, `${JSON.stringify(slugs, null, 1)}\n`);
      const kept = Object.values(slugs).filter(entry => entry.inScope).length;
      console.log(`[discover] sampled ${done} of ${todo.length} slugs; ${kept} in scope so far`);
    }
  });
  fs.writeFileSync(file, `${JSON.stringify(slugs, null, 1)}\n`);
}

function knownIds(root = ROOT) {
  const ids = new Set();
  const add = text => { for (const match of String(text).matchAll(/\b(\d{7,9})\b/g)) ids.add(match[1]); };
  for (const file of ['scouting/pools/oa-official-candidates.tsv', 'data/route-sources.json', 'data/board-line-routes.geojson']) {
    const full = path.join(root, file);
    if (fs.existsSync(full)) add(fs.readFileSync(full, 'utf8'));
  }
  return ids;
}

async function stageTours(work, { budget = 2000, maxRank = 2, ...options } = {}) {
  const slugs = JSON.parse(fs.readFileSync(path.join(work, 'slugs.json'), 'utf8'));
  const toursFile = path.join(work, 'tours.jsonl');
  const read = readJsonl(toursFile);
  const seen = new Set(read.map(tour => tour.id));
  const known = knownIds();
  const sourcesFile = path.join(work, 'sources.json');
  const rank = tourRanker(read, fs.existsSync(sourcesFile) ? JSON.parse(fs.readFileSync(sourcesFile, 'utf8')) : {});
  const todo = walkingUrls(work).filter(item => slugs[item.parts.slug] && slugs[item.parts.slug].inScope)
    .filter(item => !seen.has(item.parts.id) && !known.has(item.parts.id))
    .filter(item => !TITLE_OUT.test(item.parts.name.replace(/-/g, ' ')))
    .map(item => ({ ...item, rank: rank(item) })).filter(item => item.rank <= maxRank)
    .sort((a, b) => a.rank - b.rank);
  const byRank = [0, 1, 2, 3].map(r => todo.filter(item => item.rank === r).length);
  console.log(`[discover] ${todo.length} walking tours left to read (listed by an official publisher ${byRank[0]}, official slugs ${byRank[1]}, borderline ${byRank[2]}${maxRank >= 3 ? `, the rest ${byRank[3]}` : ''}); reading up to ${budget}`);
  let done = 0;
  await inParallel(todo.slice(0, budget), WORKERS, async item => {
    const tour = await fetchTour(item.url, options);
    fs.appendFileSync(toursFile, `${JSON.stringify(tour)}\n`);
    done += 1;
    if (done % 100 === 0) console.log(`[discover] read ${done} of ${Math.min(budget, todo.length)}`);
  });
  console.log(`[discover] read ${done}; ${Math.max(0, todo.length - done)} left for the next run`);
}

// ---------------------------------------------------------------- publishers

const SOURCE = id => `https://www.outdooractive.com/en/source/x/${id}/`;

/** A publisher's page: its name, how many routes it has, and the first 50 it lists. */
function parseSourcePage(html, sourceId) {
  // The count is only in the meta description ("… · 271 routes · 2 authors").
  const description = (String(html).match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || '';
  const routes = number((description.match(/([\d.,]+)\s+routes?\b/i) || [])[1]);
  const title = (String(html).match(/<title>([^<]*)<\/title>/i) || [])[1] || '';
  const name = title.split(/\s+[•|–-]\s+|&bull;/)[0].replace(/&amp;/g, '&').trim();
  const listed = [...new Set((String(html).match(/https:\/\/www\.outdooractive\.com\/en\/route\/[a-z-]+\/[^"'\s<>]+?\/\d+\//g) || []))];
  return { sourceId: String(sourceId), name, routes: routes === null ? null : routes, listed };
}

const rankOfKind = kind => (kind === 'official' ? 0 : kind === 'review' ? 1 : 2);

/** The publishers worth sizing: official or borderline ones seen in the samples. */
function sourcesToSize(tours) {
  const out = new Map();
  for (const tour of tours) {
    if (!tour || tour.status !== 200 || !tour.sourceId) continue;
    const kind = classifyPublisher(tour.publisher || '', tour.verifiedPartner);
    if (kind === 'no') continue;
    if (!out.has(tour.sourceId)) out.set(tour.sourceId, { sourceId: tour.sourceId, publisher: tour.publisher, kind });
  }
  return [...out.values()];
}

async function stageSources(work, options = {}) {
  const file = path.join(work, 'sources.json');
  const sources = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const todo = sourcesToSize(readJsonl(path.join(work, 'tours.jsonl'))).filter(s => !sources[s.sourceId]);
  console.log(`[discover] sizing ${todo.length} publishers (${Object.keys(sources).length} done before)`);
  await inParallel(todo, WORKERS, async s => {
    const { status, body } = await politeGet(SOURCE(s.sourceId), options);
    sources[s.sourceId] = status === 200 ? { ...parseSourcePage(body, s.sourceId), publisher: s.publisher, kind: s.kind } : { sourceId: s.sourceId, publisher: s.publisher, kind: s.kind, status };
    fs.writeFileSync(file, JSON.stringify(sources, null, 1));
  });
  console.log(`[discover] ${Object.keys(sources).length} publishers sized: ${file}`);
  return sources;
}

/**
 * Which tours to read first: the routes an official publisher lists on its own
 * page, then tours in slugs whose sample was official, then borderline ones.
 * Everything else is rank 3, read only with --max-rank 3.
 */
function tourRanker(tours, sources) {
  const listed = new Map();
  for (const s of Object.values(sources || {})) for (const url of s.listed || []) {
    const id = tourId(url);
    listed.set(id, Math.min(listed.has(id) ? listed.get(id) : 9, s.kind === 'official' ? 0 : 2));
  }
  const slugRank = {};
  for (const tour of tours) {
    if (!tour || tour.status !== 200 || !tour.slug) continue;
    const r = rankOfKind(classifyPublisher(tour.publisher || '', tour.verifiedPartner)) + 1;
    slugRank[tour.slug] = Math.min(slugRank[tour.slug] || 3, r);
  }
  return item => Math.min(listed.has(item.parts.id) ? listed.get(item.parts.id) : 3, slugRank[item.parts.slug] || 3);
}

/** Official in-scope tours, grouped by publisher, minus what is known already. */
function buildPools(tours, { localities, known = new Set(), queuedPublishers = new Set() }) {
  const pools = new Map();
  const review = new Map();
  const unique = new Map();
  for (const tour of tours) if (tour && tour.id && tour.status === 200) unique.set(tour.id, tour);
  for (const tour of unique.values()) {
    if (tour.closed || !WALK_CATEGORIES.has(tour.category) || TITLE_OUT.test(String(tour.title || ''))) continue;
    const scope = scopeOf(tour.start, localities);
    if (!scope.inScope) continue;
    const kind = classifyPublisher(tour.publisher, tour.verifiedPartner);
    if (kind === 'no') continue;
    const target = kind === 'official' ? pools : review;
    if (!target.has(tour.publisher)) target.set(tour.publisher, { publisher: tour.publisher, sourceId: tour.sourceId, regions: {}, tours: [] });
    const pool = target.get(tour.publisher);
    pool.regions[scope.region] = (pool.regions[scope.region] || 0) + 1;
    pool.tours.push({ ...tour, region: scope.region, valley: scope.valley, nearKm: scope.km, known: known.has(tour.id) });
  }
  const finish = pool => {
    const region = Object.entries(pool.regions).sort((a, b) => b[1] - a[1])[0][0];
    const fresh = pool.tours.filter(tour => !tour.known);
    return { ...pool, region, fresh, withinSize: fresh.filter(withinPublishedSize).length, alreadyQueued: queuedPublishers.has(pool.publisher) };
  };
  const sort = (a, b) => b.withinSize - a.withinSize || b.fresh.length - a.fresh.length;
  return { official: [...pools.values()].map(finish).sort(sort), review: [...review.values()].map(finish).sort(sort) };
}

function tsvRow(tour) {
  const cells = [tour.publisher, withinPublishedSize(tour) ? 1 : 0, tour.km ?? '', tour.up ?? '', tour.duration ?? '',
    tour.start ? tour.start[0] : '', tour.start ? tour.start[1] : '', String(tour.title || '').replace(/\t|\n/g, ' '), tour.url];
  return cells.join('\t');
}

// A pool whose walks start well away from every site locality is probably in
// a valley the site does not cover yet (another country or region): the
// region is then only the nearest one, and the row says so.
const OUTSIDE_KM = 12;

function queueRow(number, pool, date, sources = {}) {
  const valleys = [...new Set(pool.fresh.map(tour => tour.valley).filter(Boolean))].slice(0, 4).join(', ');
  const near = pool.fresh.map(tour => tour.nearKm).filter(km => typeof km === 'number').sort((a, b) => a - b);
  const medianKm = near.length ? near[Math.floor(near.length / 2)] : null;
  const outside = medianKm !== null && medianKm > OUTSIDE_KM;
  const size = sources[pool.sourceId] && typeof sources[pool.sourceId].routes === 'number' ? `${sources[pool.sourceId].routes} routes on Outdooractive in all sports; ` : '';
  const notes = `${size}${pool.fresh.length} new walks found by pool discovery on ${date}, ${pool.withinSize} within the published size limits${valleys ? ` (nearest site localities: ${valleys})` : ''}. `
    + (outside ? `The walks start a median ${Math.round(medianKm)} km from the nearest site locality, so this is probably a valley or country the site does not cover yet: owner, in scope? ` : '')
    + `Publisher page: https://www.outdooractive.com/en/source/x/${pool.sourceId}/. Confirm it is official on one page before screening.`;
  return `| ${number} | ${pool.publisher.replace(/\|/g, '/')} | ${pool.region}${outside ? ' (nearest)' : ''} | | ${notes} | proposed (discovery ${date}) |`;
}

function queuedPublishersOf(queueMarkdown) {
  const names = new Set();
  for (const line of String(queueMarkdown).split('\n')) {
    const cells = line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
    if (cells.length >= 6 && /^\d+$/.test(cells[0])) names.add(cells[1]);
  }
  for (const match of String(queueMarkdown).matchAll(/^- ([^:(]+?)(?: \(|:)/gm)) {
    for (const name of match[1].split(/,\s*/)) names.add(name.trim());
  }
  return names;
}

function poolsReport(result, date, minFresh, sources = {}) {
  const lines = [`# Pool discovery, ${date}`, '',
    'Made by `scouting/tools/discover.js` from Outdooractive\'s tour sitemap. A tour counts when its start is within 30 km of an ORMA locality (regions-config.js) and its publisher is a verified partner with an authority name (RULES.md, "Sources"). "New" leaves out tours already in the candidates file or on the site.', '',
    '"Routes on OA" is the count on the publisher\'s own page (every sport); "new tours" are the walks read so far.', '',
    '## Official pools', '', '| Publisher | Region | Routes on OA | New tours | Within size | In the queue |', '|---|---|---|---|---|---|'];
  const routes = pool => { const s = sources[pool.sourceId]; return s && s.routes !== null && s.routes !== undefined ? s.routes : '?'; };
  for (const pool of result.official.filter(p => p.fresh.length >= minFresh)) {
    lines.push(`| ${pool.publisher.replace(/\|/g, '/')} | ${pool.region} | ${routes(pool)} | ${pool.fresh.length} | ${pool.withinSize} | ${pool.alreadyQueued ? 'yes' : 'no'} |`);
  }
  lines.push('', '## Verified partners to check (owner call: official or not?)', '', '| Publisher | Region | Routes on OA | New tours | Within size | In the queue |', '|---|---|---|---|---|---|');
  for (const pool of result.review.filter(p => p.fresh.length >= minFresh)) {
    lines.push(`| ${pool.publisher.replace(/\|/g, '/')} | ${pool.region} | ${routes(pool)} | ${pool.fresh.length} | ${pool.withinSize} | ${pool.alreadyQueued ? 'yes' : 'no'} |`);
  }
  return `${lines.join('\n')}\n`;
}

function stagePools(work, { write = false, date = new Date().toISOString().slice(0, 10), minFresh = 5, root = ROOT } = {}) {
  const queueFile = path.join(root, 'scouting', 'queue.md');
  const queue = fs.readFileSync(queueFile, 'utf8');
  const result = buildPools(readJsonl(path.join(work, 'tours.jsonl')), {
    localities: loadLocalities(root), known: knownIds(root), queuedPublishers: queuedPublishersOf(queue),
  });
  const sourcesFile = path.join(work, 'sources.json');
  const report = poolsReport(result, date, minFresh, fs.existsSync(sourcesFile) ? JSON.parse(fs.readFileSync(sourcesFile, 'utf8')) : {});
  fs.writeFileSync(path.join(work, 'pools.md'), report);
  const official = result.official.filter(pool => pool.fresh.length >= minFresh);
  const fresh = official.reduce((sum, pool) => sum + pool.fresh.length, 0);
  const within = official.reduce((sum, pool) => sum + pool.withinSize, 0);
  console.log(`[discover] ${official.length} official pools with ${fresh} new tours (${within} within the size limits); ${result.review.length} verified partners to check. Report: ${path.join(work, 'pools.md')}`);
  if (!write) return result;

  const candidatesFile = path.join(root, 'scouting', 'pools', 'oa-official-candidates.tsv');
  const rows = official.flatMap(pool => pool.fresh).map(tsvRow);
  if (rows.length) fs.appendFileSync(candidatesFile, `${rows.join('\n')}\n`);
  fs.writeFileSync(path.join(root, 'scouting', 'pools', `discovered-${date}.md`), report);
  const tableEnd = queue.split('\n').reduce((last, line, index) => (/^\| \d+ \|/.test(line) ? index : last), -1);
  const lastNumber = Math.max(0, ...queue.split('\n').map(line => (line.match(/^\| (\d+) \|/) || [])[1]).filter(Boolean).map(Number));
  const sizes = fs.existsSync(sourcesFile) ? JSON.parse(fs.readFileSync(sourcesFile, 'utf8')) : {};
  const newRows = official.filter(pool => !pool.alreadyQueued).map((pool, index) => queueRow(lastNumber + index + 1, pool, date, sizes));
  if (newRows.length && tableEnd >= 0) {
    const lines = queue.split('\n');
    lines.splice(tableEnd + 1, 0, ...newRows);
    fs.writeFileSync(queueFile, lines.join('\n'));
  }
  console.log(`[discover] wrote ${rows.length} candidate rows and ${newRows.length} proposed queue rows`);
  return result;
}

async function main(argv = process.argv.slice(2)) {
  const stage = argv[0];
  const work = arg(argv, '--work', path.join(require('os').homedir(), '.cache', 'orma', 'discover'));
  fs.mkdirSync(work, { recursive: true });
  if (stage === 'sitemap') return stageSitemap(work);
  if (stage === 'slugs') return stageSlugs(work, { min: Number(arg(argv, '--min', 3)) });
  if (stage === 'sources') return stageSources(work);
  if (stage === 'tours') return stageTours(work, { budget: Number(arg(argv, '--budget', 2000)), maxRank: Number(arg(argv, '--max-rank', 2)) });
  if (stage === 'pools') return stagePools(work, { write: argv.includes('--write'), date: arg(argv, '--date') || undefined, minFresh: Number(arg(argv, '--min-new', 5)) });
  console.error('usage: discover.js sitemap|slugs|sources|tours|pools --work <dir> (see the header)');
  process.exitCode = 2;
  return null;
}

if (require.main === module) main().catch(error => { console.error(`[discover] ${error.stack || error.message}`); process.exitCode = 1; });

module.exports = {
  WALK_CATEGORIES, TITLE_OUT, urlParts, tourId, scopeOf, loadLocalities, parseTourPage, classifyPublisher, withinPublishedSize,
  buildPools, tsvRow, queueRow, parseSourcePage, sourcesToSize, tourRanker, queuedPublishersOf, poolsReport, politeGet, samplesOf, reserveSlot, inParallel, PACE_MS,
};

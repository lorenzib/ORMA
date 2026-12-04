#!/usr/bin/env node
'use strict';

/**
 * The towns someone would name when asked where they are going.
 *
 * Country, region and valley is how the catalogue is organised, not how a
 * visitor thinks: someone staying in Bolzano or Chambéry does not know which
 * valley that is, and should not have to. A town resolves to a point, so the
 * ranking works outward from it the same way "Use my location" does.
 *
 * Usage: npm run fetch:towns
 * Output: data/towns.json
 *
 * place=city and place=town only. Villages and hamlets would multiply this
 * several times over with names nobody searches for, and every extra entry is
 * weight in a list that has to stay scannable.
 */

const fs = require('fs');
const path = require('path');

// The main server first, then the mirrors the other map scripts use: one of
// them is usually up when another is busy.
const OVERPASS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.private.coffee/api/interpreter',
];

/**
 * How far a walk can be from the town and still be worth offering. The search
 * sets the same radius on the context it creates, so a town that survives this
 * filter always has something to show.
 */
const REACH_KM = 40;

/**
 * Villages are kept only with a walk this close: a village is where someone
 * stays for the walks around it, and the list has to stay small enough to
 * fetch on the first keystroke (data/villages.json).
 */
const VILLAGE_REACH_KM = 25;

// Every region ORMA covers, as the box around its walks plus enough margin
// that a town an hour's drive outside still appears -- that is exactly where
// people stay (Alassio for the Ligurian hills, Bolzano for the Dolomites).
const MARGIN_DEG = 0.4;

function regionCountries() {
  const vm = require('vm');
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'regions-config.js'), 'utf8'), context);
  const regions = (context.window.DoloPawsRegions && context.window.DoloPawsRegions.REGIONS) || {};
  return Object.fromEntries(Object.entries(regions).map(([id, config]) => [id, config.countryCode]));
}

function areasFromWalks(points) {
  const boxes = new Map();
  points.forEach(([lat, lng, region]) => {
    const box = boxes.get(region) || { south: lat, west: lng, north: lat, east: lng };
    box.south = Math.min(box.south, lat); box.north = Math.max(box.north, lat);
    box.west = Math.min(box.west, lng); box.east = Math.max(box.east, lng);
    boxes.set(region, box);
  });
  return Array.from(boxes, ([region, box]) => ({
    region,
    bbox: {
      south: +(box.south - MARGIN_DEG).toFixed(2), west: +(box.west - MARGIN_DEG).toFixed(2),
      north: +(box.north + MARGIN_DEG).toFixed(2), east: +(box.east + MARGIN_DEG).toFixed(2),
    },
  }));
}

/** Bilingual places carry both names; the search should match either. */
function namesFor(tags) {
  const primary = String(tags.name || '').trim();
  const alternates = ['name:it', 'name:de', 'name:fr', 'name:en', 'int_name']
    .map(key => String(tags[key] || '').trim())
    .filter(Boolean);
  // "Klausen - Chiusa" is one place written twice; split it so either half matches.
  const split = primary.includes(' - ') ? primary.split(' - ').map(part => part.trim()) : [];
  return [...new Set([primary, ...split, ...alternates].filter(Boolean))];
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Overpass is free and shared, so 429 and 504 are ordinary weather rather than
 * failures: the first run of this script fetched one region and died on the
 * second. Backing off and retrying is the difference between a tool someone
 * can run and one they have to babysit.
 */
async function queryOverpass(query, attempt = 1) {
  const MAX_ATTEMPTS = 6;
  // Every other try goes back to the main server, the one most often up.
  const server = attempt % 2 ? OVERPASS[0] : OVERPASS[1 + ((attempt / 2 - 1) % (OVERPASS.length - 1))];
  let response;
  try {
    response = await fetch(server, {
      method:'POST',
      headers:{ 'Content-Type':'application/x-www-form-urlencoded', 'User-Agent':'ORMA/1.0 (towns)' },
      body:new URLSearchParams({ data:query }).toString(),
    });
  } catch (error) {
    if (attempt >= MAX_ATTEMPTS) throw error;
    process.stdout.write(`(network, retrying) `);
    await sleep(attempt * 15000);
    return queryOverpass(query, attempt + 1);
  }
  if ([429, 502, 503, 504, 509].includes(response.status)) {
    if (attempt >= MAX_ATTEMPTS) throw new Error(`Overpass ${response.status} after ${attempt} attempts`);
    process.stdout.write(`(${response.status}, retrying) `);
    await sleep(attempt * 15000);
    return queryOverpass(query, attempt + 1);
  }
  if (!response.ok) throw new Error(`Overpass ${response.status}`);
  // A busy mirror can answer 200 with an XML error page instead of JSON.
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch (error) {
    if (attempt >= MAX_ATTEMPTS) throw new Error(`Overpass sent no JSON after ${attempt} attempts`);
    process.stdout.write(`(not JSON, retrying) `);
    await sleep(attempt * 15000);
    return queryOverpass(query, attempt + 1);
  }
}

async function fetchArea(area, places = 'city|town') {
  const { south, west, north, east } = area.bbox;
  const query = `[out:json][timeout:180];
    node["place"~"^(${places})$"]["name"](${south},${west},${north},${east});
    out body;`;
  const result = await queryOverpass(query);
  return (result.elements || [])
    .filter(node => node.tags && node.tags.name)
    .map(node => ({
      id:`osm-node-${node.id}`,
      name:String(node.tags.name).trim(),
      names:namesFor(node.tags),
      place:node.tags.place,
      // Rounded: six decimals is a millimetre, and this is a town centre.
      lat:Number(node.lat.toFixed(4)),
      lng:Number(node.lon.toFixed(4)),
      population:Number.parseInt(node.tags.population, 10) || null,
    }));
}

/** Straight-line kilometres. Good enough to decide "is there anything here". */
function distanceKm(aLat, aLng, bLat, bLng) {
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(bLat - aLat);
  const dLng = toRad(bLng - aLng);
  const h = Math.sin(dLat / 2) ** 2
    + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

/** Every trail ORMA publishes, as plain points. */
function trailPoints() {
  const dir = path.join(__dirname, '..', 'data', 'regions');
  const points = [];
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('-trails.js')) continue;
    const source = fs.readFileSync(path.join(dir, file), 'utf8');
    const open = source.indexOf('[', source.indexOf('incoming='));
    if (open < 0) continue;
    let depth = 0, end = -1, inString = false, escaped = false;
    for (let index = open; index < source.length; index += 1) {
      const character = source[index];
      if (inString) {
        if (escaped) escaped = false;
        else if (character === '\\') escaped = true;
        else if (character === '"') inString = false;
        continue;
      }
      if (character === '"') { inString = true; continue; }
      if (character === '[') depth += 1;
      else if (character === ']') { depth -= 1; if (!depth) { end = index + 1; break; } }
    }
    if (end < 0) continue;
    JSON.parse(source.slice(open, end)).forEach(trail => {
      // The walk's start where it has one: that is where a visitor drives to.
      const start = trail.startPoint && Number.isFinite(trail.startPoint.lat) ? [trail.startPoint.lat, trail.startPoint.lng]
        : Array.isArray(trail.path) && Array.isArray(trail.path[0]) ? trail.path[0]
        : [trail.lat, trail.lng];
      const region = file.replace(/-trails\.js$/, '');
      if (Number.isFinite(start[0]) && Number.isFinite(start[1])) points.push([start[0], start[1], region]);
    });
  }
  return points;
}

async function main() {
  const points = trailPoints();
  if (!points.length) throw new Error('No trail coordinates found; refusing to write an unfiltered list');
  const countries = regionCountries();
  const byId = new Map();
  for (const area of areasFromWalks(points)) {
    process.stdout.write(`[towns] ${area.region}… `);
    // A region already fetched today is read back, so a rerun after Overpass
    // gives up half-way does not start again from the first region.
    const cacheFile = path.join(require('os').tmpdir(), `orma-towns-${area.region}-${new Date().toISOString().slice(0, 10)}.json`);
    const found = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : await fetchArea(area);
    fs.writeFileSync(cacheFile, JSON.stringify(found));
    console.log(`${found.length} cities and towns`);
    // Boxes overlap at the borders; a town is kept once.
    found.forEach(town => { if (!byId.has(town.id)) byId.set(town.id, town); });
    // One region at a time, and a pause between: Overpass is a shared service.
    await sleep(2000);
  }

  // A town with no walk within reach is a dead end: the search would accept it
  // and then report that there is nothing here. Better not to offer it. A
  // town's region and country are its nearest walk's, so Lugano is Swiss even
  // though the Lombardy box reaches it.
  const towns = [];
  let dropped = 0;
  byId.forEach(town => {
    let nearest = null;
    points.forEach(([lat, lng, region]) => {
      const km = distanceKm(town.lat, town.lng, lat, lng);
      if (km <= REACH_KM && (!nearest || km < nearest.km)) nearest = { km, region };
    });
    if (!nearest) { dropped += 1; return; }
    towns.push({ ...town, region: nearest.region, country: countries[nearest.region] || null });
  });
  console.log(`[towns] ${dropped} dropped with no walk within ${REACH_KM} km`);

  await writeVillages(points, towns);

  // A city beats a town of the same name, and the bigger one beats the smaller.
  towns.sort((left, right) =>
    (right.place === 'city') - (left.place === 'city')
    || (right.population || 0) - (left.population || 0)
    || left.name.localeCompare(right.name));

  const output = {
    schemaVersion:1,
    generatedAt:new Date().toISOString(),
    source:'OpenStreetMap via Overpass, ODbL',
    reachKm:REACH_KM,
    note:`place=city and place=town with at least one ORMA trail within ${REACH_KM} km. Rebuild with npm run fetch:towns.`,
    towns,
  };
  const file = path.join(__dirname, '..', 'data', 'towns.json');
  fs.writeFileSync(file, `${JSON.stringify(output, null, 1)}\n`);
  console.log(`[towns] ${towns.length} written to data/towns.json`);
}

/**
 * data/villages.json: every village with a walk within VILLAGE_REACH_KM, as
 * compact rows [name, other names or 0, lat, lng]. A village named like a
 * town is left out: the town already answers to that name.
 */
async function writeVillages(points, towns) {
  const townNames = new Set(towns.flatMap(town => town.names.map(name => name.toLowerCase())));
  const byId = new Map();
  for (const area of areasFromWalks(points)) {
    process.stdout.write(`[villages] ${area.region}… `);
    const cacheFile = path.join(require('os').tmpdir(), `orma-villages-${area.region}-${new Date().toISOString().slice(0, 10)}.json`);
    const found = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : await fetchArea(area, 'village');
    fs.writeFileSync(cacheFile, JSON.stringify(found));
    console.log(`${found.length} villages`);
    found.forEach(village => { if (!byId.has(village.id)) byId.set(village.id, village); });
    await sleep(2000);
  }
  const rows = [];
  byId.forEach(village => {
    if (townNames.has(village.name.toLowerCase())) return;
    // Rounded first (100 m is plenty for a village), and the reach checked on
    // the rounded point, so the file never holds a village just out of reach.
    const lat = Number(village.lat.toFixed(3));
    const lng = Number(village.lng.toFixed(3));
    if (!points.some(([pLat, pLng]) => distanceKm(lat, lng, pLat, pLng) <= VILLAGE_REACH_KM)) return;
    const others = village.names.filter(name => name !== village.name);
    rows.push([village.name, others.length ? others : 0, lat, lng]);
  });
  rows.sort((left, right) => left[0].localeCompare(right[0]));
  const output = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    source: 'OpenStreetMap via Overpass, ODbL',
    reachKm: VILLAGE_REACH_KM,
    note: `place=village with at least one ORMA trail within ${VILLAGE_REACH_KM} km, as [name, other names or 0, lat, lng]. Rebuild with npm run fetch:towns.`,
    villages: rows,
  };
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'villages.json'), `${JSON.stringify(output)}\n`);
  console.log(`[villages] ${rows.length} written to data/villages.json`);
}

if (require.main === module) {
  main().catch(error => { console.error(`[towns] ${error.stack || error.message}`); process.exitCode = 1; });
}

module.exports = { areasFromWalks, REACH_KM, VILLAGE_REACH_KM, namesFor, distanceKm, trailPoints };

'use strict';

// When in the year a walk is a walk, per trail, written to data/trail-seasons.json
// by scripts/build-trail-seasons.js. Three kinds of answer, and the reader is
// told which one they have:
//
//   recommended  the months the walk's own tourist board marks as its season,
//                read off the board's page (sourced);
//   snow         where no board publishes months, an estimate of the snowy
//                months from the walk's high point, said to be an estimate;
//   highPoint    the walk's highest point in metres, from its elevation
//                profile or, failing that, read along the line;
//   winterUse    the stretches of the line that are mapped as a ski run, a sled
//                run or a cross-country track, read off the map (OpenStreetMap).
//
// A walk carries recommended or snow, never both: two answers to one question
// would leave the reader to pick. winterUse sits beside either, since a summer
// path that becomes a piste is a fact about winter, not about the season.

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const WINTER_USE_KINDS = ['downhill', 'sled', 'nordic'];
// A stretch shorter than this is a crossing, not a walk along a piste: of the
// Dolomites walks, those under half a kilometre almost all cut across a run.
const WINTER_USE_MIN_KM = 0.5;

// A board's winter tour gets its own record, id winter-<place>-<slug>, beside
// the summer walk of the same place. The season record says so, and
// trail-season-words.js offers it only in winter.
const WINTER_WALK_PREFIX = 'winter-';

// Snow by the walk's highest point. A rule of thumb for the Dolomites, not a
// forecast, and the page says so: it is what the line's altitude suggests when
// nobody has published the walk's season. From 1,800 m November counts as
// snowy too: by late November a plateau like Pian dei Buoi (1,864 m) is
// usually under snow or ice, so "in season" would promise too much.
// Below 800 m snow is occasional: after a cold spell it can lie for a few
// days, but the walk is a walk all winter. Until 20 November 2026 these walks
// were "snow possible" from December to February, which took those months out
// of their season, so a lakeside walk at 300 m read "Out of season" in January
// (owner decision, 20 November 2026). The months stay on the record, so the
// page can still say when a cold spell might bring snow.
const SNOW_OCCASIONAL_BELOW_M = 800;
const SNOW_BANDS = [
  { minAlt: 2000, months: [11, 12, 1, 2, 3, 4, 5], likelihood: 'likely' },
  { minAlt: 1800, months: [11, 12, 1, 2, 3, 4], likelihood: 'likely' },
  { minAlt: 1600, months: [12, 1, 2, 3, 4], likelihood: 'likely' },
  { minAlt: SNOW_OCCASIONAL_BELOW_M, months: [12, 1, 2], likelihood: 'possible' },
  { minAlt: -Infinity, months: [12, 1, 2], likelihood: 'occasional' },
];

const SNOW_LIKELIHOODS = ['likely', 'possible', 'occasional'];

function snowEstimate(highPoint){
  if(!Number.isFinite(highPoint) || highPoint <= 0) return null;
  const band = SNOW_BANDS.find(entry => highPoint >= entry.minAlt);
  return { months: band.months.slice().sort((a, b) => a - b), likelihood: band.likelihood, highPoint: Math.round(highPoint) };
}

const ARIA_MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };

// The month grids the boards print. Outdooractive and the sites built on it
// mark a recommended month "month tip"; Alta Badia marks it "month active"; the
// Dreizinnen, Eggental, Olang and Antholz sites list the recommended months in
// the grid's aria-label. A page with no grid, or a grid that is not twelve
// months, answers nothing.
function parseBoardMonths(html){
  const text = String(html || '');
  const aria = text.match(/seasons-bar"\s+aria-label="aria\.suggested_months_period\.prefix:\s*([^"]+)"/);
  if(aria){
    const months = [...aria[1].matchAll(/aria\.month\.([a-z]{3})/g)].map(m => ARIA_MONTHS[m[1]]).filter(Boolean);
    return months.length ? [...new Set(months)].sort((a, b) => a - b) : null;
  }
  const cells = [...text.matchAll(/class="month( tip| active)?"/g)].slice(0, 12);
  if(cells.length !== 12) return null;
  const months = cells.map((cell, index) => (cell[1] ? index + 1 : null)).filter(Boolean);
  return months.length ? months : null;
}

function validMonths(months){
  return Array.isArray(months) && months.length > 0 && months.length <= 12
    && months.every((m, i) => MONTHS.includes(m) && (i === 0 || m > months[i - 1]));
}

function validateSeason(id, season){
  if(!season || typeof season !== 'object') throw new Error(`Season for ${id} must be a record`);
  if(season.recommended && season.snow) throw new Error(`Season for ${id} carries both board months and a snow estimate`);
  if(season.recommended){
    const { months, source } = season.recommended;
    if(!validMonths(months)) throw new Error(`Season for ${id} has invalid recommended months`);
    if(!source || typeof source.label !== 'string' || !/^https:\/\//.test(source.url || '') || typeof source.accessedAt !== 'string'){
      throw new Error(`Season for ${id} names no source for its recommended months`);
    }
  }
  if(season.recommended && season.recommended.summer){
    const { months, source } = season.recommended.summer;
    if(!validMonths(months)) throw new Error(`Season for ${id} has invalid summer months`);
    if(!source || typeof source.label !== 'string' || !/^https:\/\//.test(source.url || '') || typeof source.accessedAt !== 'string'){
      throw new Error(`Season for ${id} names no source for its summer months`);
    }
    if(!season.yearRound) throw new Error(`Season for ${id} has summer months but no year-round call`);
  }
  for(const key of ['yearRound', 'winterOnly']){
    const call = season[key];
    if(call === undefined) continue;
    if(!call || !/^\d{4}-\d{2}-\d{2}$/.test(call.decided || '') || typeof call.why !== 'string' || !call.why.trim()){
      throw new Error(`Season for ${id} has a ${key} call without a date and a reason`);
    }
  }
  if(season.yearRound && season.winterOnly) throw new Error(`Season for ${id} is both year-round and winter-only`);
  if(season.yearRound && !(season.recommended && season.recommended.summer)) throw new Error(`Season for ${id} is year-round but names no summer months`);
  if(season.snow){
    if(!validMonths(season.snow.months)) throw new Error(`Season for ${id} has invalid snow months`);
    if(!SNOW_LIKELIHOODS.includes(season.snow.likelihood)) throw new Error(`Season for ${id} has an unknown snow likelihood`);
    if(!Number.isFinite(season.snow.highPoint)) throw new Error(`Season for ${id} has a snow estimate without a high point`);
  }
  if(season.highPoint !== undefined && !(Number.isFinite(season.highPoint) && season.highPoint > 0)){
    throw new Error(`Season for ${id} has an invalid high point`);
  }
  for(const use of season.winterUse || []){
    if(!WINTER_USE_KINDS.includes(use.kind)) throw new Error(`Season for ${id} has an unknown winter use: ${use.kind}`);
    if(!Number.isFinite(use.km) || use.km < WINTER_USE_MIN_KM) throw new Error(`Season for ${id} has a winter use under ${WINTER_USE_MIN_KM} km`);
    if(!Array.isArray(use.names)) throw new Error(`Season for ${id} has a winter use without names`);
  }
}

// Winter walks that work without snow (owner, 4 December 2026). A board's
// winter walk whose line follows OSM paths or tracks throughout (no meadow-only,
// groomed-only or frozen-lake stretch), is not on a ski run, is not closed in
// summer and passes the summer checks is year-round. Its record keeps the
// winter board's months as they are, adds the summer months of the place
// (recommended.summer, the board's summer record of the same path or area)
// and the call (yearRound: { decided, why }). A winter walk that fails says
// why in winterOnly: { decided, why }. The season the readers see is the
// winter months and the summer months together.
function yearRoundMonths(season){
  const recommended = season.recommended;
  if(!season.yearRound || !recommended.summer) return recommended;
  const months = [...new Set([...recommended.months, ...recommended.summer.months])].sort((a, b) => a - b);
  return { ...recommended, months, winter: recommended.months.slice() };
}

// build-trail-seasons.js reads each walk's board page again, which for a winter
// walk is its winter page: the owner's calls and the summer months carry over.
function carryOwnerCalls(previous, season){
  if(!previous) return season;
  if(previous.winterOnly) season.winterOnly = previous.winterOnly;
  if(previous.yearRound && previous.recommended && previous.recommended.summer && season.recommended){
    season.recommended = { ...season.recommended, summer: previous.recommended.summer };
    season.yearRound = previous.yearRound;
  }
  return season;
}

function applyTrailSeasons(trails, artifact){
  const entries = artifact && artifact.trails ? artifact.trails : {};
  const known = new Set(trails.map(trail => trail.id));
  for(const id of Object.keys(entries)){
    if(!known.has(id)) throw new Error(`Season entry targets an unknown trail: ${id}`);
    validateSeason(id, entries[id]);
  }
  const winterUseSource = artifact && artifact.sources && artifact.sources.winterUse;
  return trails.map(trail => {
    const season = entries[trail.id];
    if(!season) return trail;
    const record = {};
    // A winter walk whose line also works without snow is year-round (owner,
    // 4 December 2026): it is not held to the winter months.
    if(String(trail.id).startsWith(WINTER_WALK_PREFIX) && !season.yearRound) record.winterWalk = true;
    if(season.highPoint) record.highPoint = season.highPoint;
    if(season.recommended) record.recommended = yearRoundMonths(season);
    if(season.snow) record.snow = season.snow;
    if(season.winterUse && season.winterUse.length){
      record.winterUse = season.winterUse;
      if(winterUseSource) record.winterUseSource = winterUseSource;
    }
    return { ...trail, season: record };
  });
}

module.exports = {
  MONTHS,
  WINTER_USE_KINDS,
  WINTER_USE_MIN_KM,
  WINTER_WALK_PREFIX,
  SNOW_BANDS,
  SNOW_OCCASIONAL_BELOW_M,
  SNOW_LIKELIHOODS,
  snowEstimate,
  parseBoardMonths,
  validateSeason,
  yearRoundMonths,
  carryOwnerCalls,
  applyTrailSeasons,
};

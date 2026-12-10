'use strict';

// Where a walk runs on streets and lanes (owner's Overview option B, 10 Dec
// 2026): the trail page lists the stretch with its km under "For your dog,
// along the way" and marks it on the map.
//
// Built from the OpenStreetMap ways each offline package already stores
// (offline/packages/<id>/footpath-network.json): the line is walked every
// ~10 m and each point takes the class of the nearest way within 15 m.
// Written to data/road-stretches.json as { trails: { id: { fp, stretches } } }
// by `node scripts/road-stretches.js --write`; `fp` is the line it was built
// from, so a walk whose line changes loses its stretches until the next build.

const fs = require('fs');
const path = require('path');

const DATA_FILE = 'data/road-stretches.json';
const ROAD = new Set(['residential', 'unclassified', 'tertiary', 'secondary', 'primary', 'service', 'living_street']);
const SNAP_M = 15;
const STEP_M = 10;
// Two road runs this close are one stretch (a few metres of path between
// two lanes is still walking on lanes).
const JOIN_KM = 0.25;
// Shorter than this, a road crossing or a few metres of lane: not a stretch.
const MIN_KM = 0.2;

const RAD = Math.PI / 180;
function metres(a, b){
  const x = (b[1] - a[1]) * RAD * Math.cos((a[0] + b[0]) / 2 * RAD);
  const y = (b[0] - a[0]) * RAD;
  return Math.sqrt(x * x + y * y) * 6371000;
}
function segmentMetres(p, a, b){
  const k = Math.cos(p[0] * RAD);
  const ax = (a[1] - p[1]) * k, ay = a[0] - p[0], bx = (b[1] - p[1]) * k, by = b[0] - p[0];
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
  const f = l2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l2)) : 0;
  return Math.hypot(ax + f * dx, ay + f * dy) * RAD * 6371000;
}

// A short fingerprint of the line, so stored stretches follow the line they
// were measured on.
function fingerprint(line){
  if(!Array.isArray(line) || !line.length) return '';
  const pick = [line[0], line[Math.floor(line.length / 2)], line[line.length - 1]];
  return `${line.length}:` + pick.map(p => `${Number(p[0]).toFixed(4)},${Number(p[1]).toFixed(4)}`).join(';');
}

// Stretches of [from, to] km along `line` that run on roads in `network`.
function roadStretches(line, network){
  if(!Array.isArray(line) || line.length < 2 || !network || !Array.isArray(network.edges)) return [];
  const nodes = network.nodes.map(n => [n[1], n[0]]);
  // A coarse grid (~200 m) so each point checks only the ways near it.
  const CELL = 0.002;
  const grid = new Map();
  const key = (lat, lng) => `${Math.floor(lat / CELL)}:${Math.floor(lng / CELL)}`;
  network.edges.forEach(e => {
    const a = nodes[e[0]], b = nodes[e[1]];
    if(!a || !b) return;
    const way = { a, b, road: ROAD.has(e[3]) };
    const seen = new Set();
    for(let f = 0; f <= 1; f += 0.25){
      const k = key(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
      if(seen.has(k)) continue;
      seen.add(k);
      if(!grid.has(k)) grid.set(k, []);
      grid.get(k).push(way);
    }
  });
  const near = p => {
    const out = [];
    const i = Math.floor(p[0] / CELL), j = Math.floor(p[1] / CELL);
    for(let di = -1; di <= 1; di += 1) for(let dj = -1; dj <= 1; dj += 1) {
      const ways = grid.get(`${i + di}:${j + dj}`);
      if(ways) out.push(...ways);
    }
    return out;
  };
  const runs = [];
  let km = 0;
  let run = null;
  for(let i = 1; i < line.length; i += 1){
    const a = line[i - 1], b = line[i];
    const d = metres(a, b);
    const n = Math.max(1, Math.ceil(d / STEP_M));
    for(let s = 0; s < n; s += 1){
      const p = [a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n];
      let best = null, bestM = SNAP_M;
      for(const way of near(p)){
        const m = segmentMetres(p, way.a, way.b);
        if(m < bestM){ bestM = m; best = way; }
      }
      const at = km + d * s / n / 1000;
      if(best && best.road){
        if(run && at - run.to <= JOIN_KM) run.to = at;
        else { run = { from:at, to:at }; runs.push(run); }
      }
    }
    km += d / 1000;
  }
  return runs
    .filter(r => r.to - r.from >= MIN_KM)
    .map(r => ({ from:Math.round(r.from * 10) / 10, to:Math.round(r.to * 10) / 10 }));
}

function build(root, trails){
  const out = {};
  trails.forEach(t => {
    const file = path.join(root, 'offline', 'packages', t.id, 'footpath-network.json');
    if(!t.path || !fs.existsSync(file)) return;
    const stretches = roadStretches(t.path, JSON.parse(fs.readFileSync(file, 'utf8')));
    if(stretches.length) out[t.id] = { fp:fingerprint(t.path), stretches };
  });
  const sorted = {};
  Object.keys(out).sort().forEach(id => { sorted[id] = out[id]; });
  return { about:'Where each walk runs on streets and lanes, km along its line. Built by node scripts/road-stretches.js --write from the offline packages’ OpenStreetMap ways.', trails:sorted };
}

// Puts trail.roadStretches = [{ from, to }] (km along the line) on each walk
// whose stored line still matches.
function applyRoadStretches(trails, data){
  const byId = (data && data.trails) || {};
  return trails.map(t => {
    const entry = byId[t.id];
    if(!entry || entry.fp !== fingerprint(t.path)) return t;
    return { ...t, roadStretches:entry.stretches.map(s => ({ ...s })) };
  });
}

module.exports = { DATA_FILE, fingerprint, roadStretches, build, applyRoadStretches };

if(require.main === module){
  const root = path.join(__dirname, '..');
  const { loadProductionTrails } = require('./load-production-trails');
  const data = build(root, loadProductionTrails(root));
  const body = JSON.stringify(data, null, 2) + '\n';
  if(process.argv.includes('--write')) fs.writeFileSync(path.join(root, DATA_FILE), body);
  console.log(`${Object.keys(data.trails).length} walks with road stretches${process.argv.includes('--write') ? ', written to ' + DATA_FILE : ''}`);
}

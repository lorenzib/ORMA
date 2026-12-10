#!/usr/bin/env node
'use strict';

/**
 * prescreen — the mechanical half of a scouting run, for a whole pool, unattended.
 *
 *   node scouting/tools/prescreen.js "<publisher>" [--box=minLat,minLon,maxLat,maxLon] [--limit=N]
 *   node scouting/tools/prescreen.js --status=proposed [--max-pools=N]     # every queue row with that status
 *   node scouting/tools/prescreen.js --report                              # rewrite the reports from the work folders
 *
 * It runs ROUTINE.md steps 2 to 4 as they stand (size, grade, duplicates, the dry line, roads, sac_scale)
 * and writes scouting/prescreen/<slug>.md and .json: which walks are worth a scout's reading, and why each
 * of the others fell out. It decides nothing the rules leave to a person: a walk it lists still needs its
 * page read (variants, times, lifts, snowshoes), its dog rule, its photo and the owner's calls. It never
 * runs --apply, never touches the queue, and a pool can be pre-screened whatever its status.
 *
 * Work folders live in ~/.cache/orma/prescreen/<slug> (not /tmp, which a restart empties) and a second
 * run picks up where the first stopped. OSM tiles are shared by every pool in ~/.cache/orma/osm-grid.
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const T = __dirname;
const HOME = process.env.ORMA_PRESCREEN_HOME || path.join(os.homedir(), '.cache', 'orma', 'prescreen');
const SHARE = process.env.ORMA_TILE_SHARE || path.join(os.homedir(), '.cache', 'orma', 'osm-grid');
const OUT = path.join(ROOT, 'scouting', 'prescreen');
const CANDIDATES = path.join(ROOT, 'scouting', 'pools', 'oa-official-candidates.tsv');

const LANES = new Set(['unclassified', 'residential', 'service', 'living_street']);
const MAIN = new Set(['primary', 'secondary', 'tertiary', 'trunk', 'primary_link', 'secondary_link', 'tertiary_link']);
process.env.ORMA_SHADE_OFFLINE = process.env.ORMA_SHADE_OFFLINE || '1';

const T3 = new Set(['demanding_mountain_hiking', 'alpine_hiking', 'demanding_alpine_hiking', 'difficult_alpine_hiking']);

// Words a scout reads for. A hit is a flag on the row, never a verdict.
const FLAGS = [
  ['lift', /\b(funivia|cabinovia|seggiovia|ovovia|impianti? di risalita|bergbahn|seilbahn|gondel(?:bahn)?|sessellift|sesselbahn|luftseilbahn|t[ée]l[ée]cabine|t[ée]l[ée]si[èe]ge|t[ée]l[ée]ph[ée]rique|cable ?car|chairlift|gondola)\b/i],
  ['snowshoes', /\b(ciaspol\w*|racchette da neve|schneeschuh\w*|raquettes?|snowshoe\w*)\b/i],
  ['winter path', /\b(winterwander\w*|sentiero invernale|percorso invernale|winter hik\w*|pista battuta|gespurt\w*|pr[äa]pariert\w*)\b/i],
  ['variant', /\b(variante|variant[ei]?|alternativ\w*)\b/i],
  ['stage', /\b(tappa|etappe|[ée]tape|stage) ?\d/i],
  ['closed', /\b(chiuso|gesperrt|ferm[ée]e?|closed)\b/i],
];

const slugOf = name => name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } };

function run(cmd, args, { env = {}, log } = {}) {
  const res = spawnSync(cmd, args, { cwd: ROOT, env: { ...process.env, ...env }, encoding: 'utf8', maxBuffer: 1 << 28 });
  if (log) fs.writeFileSync(log, `${res.stdout || ''}${res.stderr || ''}`);
  if (res.status !== 0) throw new Error(`${path.basename(args[0] || cmd)} failed: ${(res.stderr || res.stdout || '').trim().split('\n').slice(-3).join(' | ')}`);
  return res.stdout;
}

/** Why the builder refused a line, as one of a few kinds a person can count. */
function refusalKind(log) {
  if (/carries no published line/.test(log)) return 'no line on the page';
  if (/no OSM path within/.test(log)) return 'no OSM path under the board line';
  if (/does not connect/.test(log)) return 'OSM paths do not connect';
  const guide = /only (\d+)% of the guide/.exec(log);
  const line = /only (\d+)% of the line/.exec(log);
  const length = /\((\d+)% apart\)/.exec(log);
  if (guide || line) return 'line and board line differ';
  if (length) return 'length differs from the published km';
  if (/comes straight back|runs over itself/.test(log)) return FOLDS;
  if (/refused/.test(log)) return 'other';
  return 'did not run';
}

const FOLDS = 'folds or runs over itself';
const DRAWN_FOLDS = 'a fold the board line does not have';

function refusalDetail(log) {
  return log.split('\n').filter(l => /refused:|not drawable|carries no published/.test(l))
    .map(l => l.replace(/^\[board-line\]\s*(refused: )?/, '').replace(/ Nothing was changed\.$/, '').trim()).join('; ').slice(0, 220);
}

function prescreen(publisher, { box, limit, slug = slugOf(publisher) } = {}) {
  const S = path.join(HOME, slug);
  for (const dir of ['work', 'analysis', 'builds', 'tiles']) fs.mkdirSync(path.join(S, dir), { recursive: true });
  fs.mkdirSync(SHARE, { recursive: true });
  const say = text => console.log(`[prescreen] ${slug}: ${text}`);
  const py = (tool, ...args) => run('python3', [path.join(T, tool), ...args], { log: path.join(S, 'work', `${tool}.log`) });

  py('make_pool.py', CANDIDATES, publisher, S, ...(box ? [box] : []));
  if (limit) {
    const file = path.join(S, 'pool-all.tsv');
    fs.writeFileSync(file, `${fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).slice(0, limit).join('\n')}\n`);
  }
  py('scope.py', S);
  say('fetching the board pages');
  run('bash', [path.join(T, 'fetchoa.sh'), S], { log: path.join(S, 'work', 'fetchoa.log') });
  // A page that did not arrive (a block, a removed tour) would stop the parser: mark it and go on.
  const stage0 = readJson(path.join(S, 'work', 'stage0.json'), []);
  for (const o of stage0) {
    if (o.step !== 'go') continue;
    const file = path.join(S, 'oa', `${o.id}.html`);
    if (!fs.existsSync(file) || fs.statSync(file).size < 5000) { o.step = 'page'; o.why = 'the board page did not load'; }
  }
  fs.writeFileSync(path.join(S, 'work', 'stage0.json'), JSON.stringify(stage0));
  py('parseoa.py', S);
  run('node', [path.join(T, 'maintrails.js'), ROOT, path.join(S, 'work', 'main_trails.json')]);
  py('step1_2.py', S);
  py('make_jobs.py', S);
  say('drawing the lines (dry)');
  // A fold refused before the builder could say whose it is gets drawn again.
  for (const file of fs.readdirSync(path.join(S, 'builds')).filter(f => f.endsWith('.log'))) {
    const log = fs.readFileSync(path.join(S, 'builds', file), 'utf8');
    if (/comes straight back|runs over itself/.test(log) && !/BOARDFOLD|DRAWNFOLD/.test(log)) fs.unlinkSync(path.join(S, 'builds', file));
  }
  run('bash', [path.join(T, 'buildall.sh'), S, ROOT], { env: { ORMA_TILE_SHARE: SHARE, ORMA_BOARD_FOLDS: '1' }, log: path.join(S, 'work', 'buildall.log') });
  py('verdicts.py', S);
  if (fs.readdirSync(path.join(S, 'builds')).some(f => f.endsWith('.feature.json') && fs.statSync(path.join(S, 'builds', f)).size > 0)) {
    py('analyse.py', S, S); // roads and shade, from the tiles in hand (ORMA_SHADE_OFFLINE)
    py('sac.py', S);
  }
  return report(publisher, slug);
}

/** The pool's rows with everything the work folder knows about each. */
function collect(slug) {
  const S = path.join(HOME, slug);
  const stage2 = readJson(path.join(S, 'work', 'stage2.json'), null) || readJson(path.join(S, 'work', 'stage0.json'), []);
  const roads = readJson(path.join(S, 'analysis', 'roads_shade.json'), {});
  const sac = readJson(path.join(S, 'analysis', 'sac.json'), {});
  return stage2.map(o => {
    const row = { id: o.id, title: o.title_it || o.title, url: `https://www.outdooractive.com/it/r/${o.id}`, step: o.step, why: o.why || '' };
    if (o.rt) Object.assign(row, { km: o.rt.km, up: o.rt.up, time: o.fig && o.fig.time, oneWay: Boolean(o.oneway) });
    if (o.step !== 'build') return row;
    const logFile = path.join(S, 'builds', `${o.id}.log`);
    const log = fs.existsSync(logFile) ? fs.readFileSync(logFile, 'utf8') : '';
    const feature = path.join(S, 'builds', `${o.id}.feature.json`);
    const verdict = /VERDICT (\{.*\})/.exec(log);
    if (verdict) row.verdict = JSON.parse(verdict[1]);
    if (!(fs.existsSync(feature) && fs.statSync(feature).size > 0)) {
      row.step = 'line'; row.kind = refusalKind(log); row.why = refusalDetail(log) || row.kind;
      if (row.kind === FOLDS && /DRAWNFOLD/.test(log)) row.kind = DRAWN_FOLDS;
      return row;
    }
    // The walk's own words: the page header above the figures offers "alternative" walks on every page.
    const more = String(o.more || '');
    const text = `${o.title_it || ''} ${o.title || ''} ${o.desc || ''} ${more.slice(Math.max(0, more.indexOf('Punto più basso')))}`;
    row.flags = FLAGS.filter(([, pattern]) => pattern.test(text)).map(([name]) => name);
    const gaps = [...log.matchAll(/no OSM path under the guide for about (\d+) m from km ([\d.]+)/g)];
    if (gaps.length) row.flags.unshift(`line goes round a gap in the map: ${gaps.map(g => `km ${g[2]} (about ${g[1]} m)`).join(', ')}`);
    const fold = /BOARDFOLD (\{.*\})/.exec(log);
    if (fold) {
      const { spurs, overlap } = JSON.parse(fold[1]);
      row.boardFold = spurs.length ? spurs.map(s => `km ${s.km} (${s.metres} m)`).join(', ') : `${Math.round(overlap * 100)}% walked twice`;
      row.flags.unshift(`board's own out-and-back, owner check: ${row.boardFold}`);
    }
    const r = roads[`scout-oa${o.id}`];
    if (r) {
      const total = Object.values(r.highway).reduce((a, b) => a + b, 0) || 1;
      const sum = set => Object.entries(r.highway).filter(([k]) => set.has(k)).reduce((a, [, v]) => a + v, 0);
      row.lanes = Math.round(100 * sum(LANES) / total);
      row.mainRoad = sum(MAIN);
      row.shade = Math.round(100 * r.shade);
    }
    const s = sac[`scout-oa${o.id}`];
    if (s) {
      row.t2 = s.mountain_hiking || 0;
      row.t3 = Object.entries(s).filter(([k]) => T3.has(k)).reduce((a, [, v]) => a + v, 0);
    }
    row.step = 'drawn';
    if (row.t3 > 0) { row.step = 'held'; row.why = `${row.t3} m graded T3 or harder in OSM`; }
    else if (row.mainRoad >= 300) { row.step = 'held'; row.why = `${row.mainRoad} m on tertiary or bigger roads`; }
    else if (row.lanes > 50) { row.step = 'held'; row.why = `${row.lanes}% on lanes`; }
    return row;
  });
}

function report(publisher, slug) {
  const rows = collect(slug);
  const count = step => rows.filter(r => r.step === step).length;
  const lineRows = rows.filter(r => r.step === 'line');
  const kinds = {};
  for (const r of lineRows) kinds[r.kind] = (kinds[r.kind] || 0) + 1;
  const drawn = rows.filter(r => r.step === 'drawn');
  const held = rows.filter(r => r.step === 'held');
  const funnel = {
    tours: rows.length,
    outOfScope: count('scope'), size: count('size'), noFigures: count('figures') + count('page'),
    grade: count('grade'), duplicate: count('dedupe'),
    lineRefused: lineRows.length, lineRefusedBy: kinds,
    heldByRoadsOrGrade: held.length, worthReading: drawn.length,
  };
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${slug}.json`), `${JSON.stringify({ publisher, slug, funnel, rows }, null, 1)}\n`);

  const link = r => `[${String(r.title || r.id).replace(/[|[\]]/g, ' ').slice(0, 70)}](${r.url})`;
  const md = [];
  md.push(`# Pre-screen: ${publisher}`, '');
  md.push('Made by `scouting/tools/prescreen.js`. It checks only what a machine can: size, published grade, duplicates, whether the line draws on OSM paths, roads and OSM grade. '
    + 'Every walk under "Worth reading" still needs its page read, its dog rule, a photo and any owner call before it is built.', '');
  md.push('## Funnel', '');
  md.push(`- ${funnel.tours} tours in the pool`);
  md.push(`- ${funnel.size} outside the size limits, ${funnel.grade} by published grade or fixed gear, ${funnel.duplicate} already on ORMA, ${funnel.noFigures} with no figures, line or page${funnel.outOfScope ? `, ${funnel.outOfScope} out of scope by title` : ''}`);
  md.push(`- ${lineRows.length} the drawing tool refused${lineRows.length ? ` (${Object.entries(kinds).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n} ${k}`).join('; ')})` : ''}`);
  md.push(`- ${held.length} drawn but held by the road or grade rules`);
  md.push(`- **${drawn.length} worth reading**`, '');
  if (drawn.length) {
    md.push('## Worth reading', '');
    md.push('| Walk | km | Climb m | Time | Shape | Lanes | Main road m | T2 m | Flags to read for |', '|---|---|---|---|---|---|---|---|---|');
    for (const r of drawn.sort((a, b) => (Boolean(a.boardFold) - Boolean(b.boardFold)) || (a.flags.length - b.flags.length) || (a.km - b.km))) {
      md.push(`| ${link(r)} | ${r.km} | ${Math.round(r.up)} | ${r.time || ''} | ${r.oneWay ? 'there and back' : 'loop'} | ${r.lanes ?? '?'}% | ${r.mainRoad ?? '?'} | ${r.t2 ?? '?'} | ${r.flags.join(', ')} |`);
    }
    md.push('');
  }
  if (held.length) {
    md.push('## Drawn, held by a rule', '');
    for (const r of held) md.push(`- ${link(r)}: ${r.why}`);
    md.push('');
  }
  if (lineRows.length) {
    md.push('## Refused by the drawing tool', '');
    for (const r of lineRows) md.push(`- ${link(r)} (${r.km} km): ${r.why}`);
    md.push('');
  }
  const dropped = rows.filter(r => ['size', 'grade', 'dedupe', 'figures', 'page', 'scope'].includes(r.step));
  if (dropped.length) {
    md.push('## Dropped before drawing', '');
    for (const r of dropped) md.push(`- ${link(r)}: ${r.step === 'dedupe' ? 'already on ORMA, ' : ''}${r.why}`);
    md.push('');
  }
  fs.writeFileSync(path.join(OUT, `${slug}.md`), md.join('\n'));
  console.log(`[prescreen] ${slug}: ${funnel.tours} tours -> ${drawn.length} worth reading, ${lineRows.length} refused by the drawing tool, ${held.length} held`);
  return funnel;
}

/** Queue rows whose status starts with `status`: [{ row, publisher, box }]. */
function queueRows(status, text = fs.readFileSync(path.join(ROOT, 'scouting', 'queue.md'), 'utf8')) {
  return text.split('\n').filter(l => /^\| \d+ \|/.test(l)).map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()))
    .filter(c => c[c.length - 1].startsWith(status))
    .map(c => ({ row: Number(c[0]), publisher: c[1], box: /^[-\d.,]+$/.test(c[3]) ? c[3] : null }));
}

function main(argv = process.argv.slice(2)) {
  const opt = name => { const hit = argv.find(a => a.startsWith(`--${name}=`)); return hit ? hit.slice(name.length + 3) : null; };
  if (argv.includes('--report')) {
    for (const file of fs.readdirSync(OUT).filter(f => f.endsWith('.json'))) {
      const { publisher, slug } = readJson(path.join(OUT, file), {});
      if (slug && fs.existsSync(path.join(HOME, slug))) report(publisher, slug);
    }
    return;
  }
  const status = opt('status');
  const pools = status ? queueRows(status).slice(0, Number(opt('max-pools')) || Infinity)
    : [{ publisher: argv.find(a => !a.startsWith('--')), box: opt('box') }];
  if (!pools.length || !pools[0].publisher) { console.log('usage: prescreen.js "<publisher>" [--box=…] [--limit=N] | --status=<queue status> [--max-pools=N] | --report'); return; }
  for (const pool of pools) {
    try { prescreen(pool.publisher, { box: pool.box, limit: Number(opt('limit')) || 0 }); }
    catch (error) { console.log(`[prescreen] ${pool.publisher}: stopped, ${error.message}`); }
  }
}

if (require.main === module) main();

module.exports = { refusalKind, refusalDetail, queueRows, slugOf, FLAGS, DRAWN_FOLDS };

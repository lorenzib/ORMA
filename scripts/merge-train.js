#!/usr/bin/env node
'use strict';

// The merge train: lands every ready board-batch PR in one go.
//
// Each batch PR regenerates the same files (pages, sitemap, bundles, region
// files, the count test), so while one merges every other one falls behind
// main and has to be rebuilt, one at a time. The train does that work once:
//
//   1. takes the ready batch PRs (auto-merge on, or the `train` label; quality-gate
//      not failing; exactly one spec under scouting/batches/), oldest first;
//   2. stacks them: each PR's own head merges the train so far, and
//      `board-batch.js <spec> --resolve` settles its lines, seasons and records
//      (main's side of every generated file, the batch's own entries on top);
//   3. rebuilds pages, Italian text and offline maps once for all the walks and
//      runs the batch checks once;
//   4. opens one PR, `Merge train: …`, with auto-merge as a merge commit. Every
//      rider's head commit is inside it, so GitHub marks the riders merged too.
//
//   node scripts/merge-train.js --dry-run         what would ride, and why others wait
//   node scripts/merge-train.js                   build and open the train
//   node scripts/merge-train.js --prs=1720,1725   only these PRs
//   node scripts/merge-train.js --update=<PR>     rebuild a train on today's main (main moved)
//   node scripts/merge-train.js --prs=… --resume[=count,checks]   finish a run whose rebuild failed
//   node scripts/merge-train.js --update=<PR> --resume              the same for a train PR already open
//   node scripts/merge-train.js --finish=<PR>     after it merged: close riders GitHub left open
//
// The build runs in its own worktree (default ~/orma-wt/merge-train). See scouting/BATCH.md.

const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const REPO = 'lorenzib/ORMA';
const LABEL = 'train';
const GATE = 'quality-gate';
const SPEC_RE = /^scouting\/batches\/[^/]+\.js$/;
const SETTLE_STEPS = 'lines,images,promote,seasons,records,count';
const REBUILD_STEPS = ['generate', 'count', 'checks'];
const MARK = /<!--\s*merge-train:\s*([\d,\s]+)-->/;
const CO_AUTHOR = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>';

// ---------------------------------------------------------------- choosing riders

// The one batch spec a PR adds or changes, or why it cannot ride.
function batchSpecOf(files) {
  const specs = (files || []).map(f => f.path || f).filter(p => SPEC_RE.test(p));
  if (specs.length === 1) return { spec: specs[0] };
  return { specs: specs.length, skip: specs.length ? `changes ${specs.length} batch specs (${specs.join(', ')}); the train takes one per PR` : 'no batch spec under scouting/batches/' };
}

// quality-gate on the PR's head: 'pass', 'pending' or 'fail'.
function gateOf(rollup) {
  const runs = (rollup || []).filter(c => (c.name || c.context) === GATE);
  if (!runs.length) return 'pending';
  const last = runs[runs.length - 1];
  const result = (last.conclusion || last.state || '').toUpperCase();
  if (result === 'SUCCESS') return 'pass';
  if (!result || ['PENDING', 'QUEUED', 'IN_PROGRESS', 'EXPECTED', 'WAITING'].includes(result) || last.status && last.status !== 'COMPLETED') return 'pending';
  return 'fail';
}

function pickRiders(prs, { only = null } = {}) {
  const riders = [];
  const waiting = [];
  const wanted = only ? new Set(only.map(Number)) : null;
  for (const pr of [...prs].sort((a, b) => a.number - b.number)) {
    if (wanted && !wanted.has(pr.number)) continue;
    const labels = (pr.labels || []).map(l => l.name || l);
    const why = reason => waiting.push({ number: pr.number, title: pr.title, reason });
    if (MARK.test(pr.body || '') || /^merge-train\//.test(pr.headRefName || '')) continue;
    if (!wanted && !labels.includes(LABEL) && !pr.autoMergeRequest) continue;
    if (pr.isDraft) { why('draft'); continue; }
    if ((pr.baseRefName || 'main') !== 'main') { why(`targets ${pr.baseRefName}, not main`); continue; }
    const { spec, specs, skip } = batchSpecOf(pr.files);
    // Auto-merge on a PR that is not a batch is none of the train's business.
    if (skip) { if (wanted || specs || labels.includes(LABEL)) why(skip); continue; }
    // A gate still running is fine: the train's own run checks the whole train.
    if (gateOf(pr.statusCheckRollup) === 'fail') { why(`${GATE} is failing on its head`); continue; }
    riders.push({ number: pr.number, title: pr.title, sha: pr.headRefOid, branch: pr.headRefName, spec, auto: !!pr.autoMergeRequest });
  }
  if (wanted) for (const n of wanted) if (!prs.some(p => p.number === n)) waiting.push({ number: n, reason: 'not an open PR' });
  return { riders, waiting };
}

// ---------------------------------------------------------------- the train PR

const shortTitle = t => String(t || '').replace(/:.*$/, '');

function trainTitle(riders) {
  const names = riders.map(r => shortTitle(r.title));
  return `Merge train: ${names.length > 3 ? `${names.slice(0, 3).join(', ')} and ${names.length - 3} more` : names.join(', ')}`;
}

function trainBody(riders, { walks = 0, left = [] } = {}) {
  const lines = [
    `Lands ${riders.length} board batch${riders.length === 1 ? '' : 'es'} (${walks} walks) in one merge, built by \`scripts/merge-train.js\`.`,
    '',
    ...riders.map(r => `- ${REPO}#${r.number}: ${r.title} (\`${r.spec}\`)`),
    '',
    'Each rider was merged as its own head commit, its lines, seasons and records settled by `board-batch.js --resolve`; pages, Italian text and offline maps were rebuilt once for all of them and the batch checks run once.',
    'This PR merges as a merge commit, so GitHub marks every rider merged with it. Please do not push to a rider while it is on the train.',
  ];
  if (left.length) lines.push('', 'Waiting for a later train:', ...left.map(w => `- ${REPO}#${w.number}: ${w.reason}`));
  lines.push('', `<!-- merge-train: ${riders.map(r => r.number).join(',')} -->`, '', '🤖 Generated with [Claude Code](https://claude.com/claude-code)');
  return lines.join('\n');
}

function ridersOfBody(body) {
  const m = String(body || '').match(MARK);
  return m ? m[1].split(',').map(s => +s.trim()).filter(Boolean) : [];
}

// ---------------------------------------------------------------- shell

function sh(cwd, command, args, { allowFail = false, input } = {}) {
  const res = spawnSync(command, args, { cwd, encoding: 'utf8', maxBuffer: 1e9, input,
    env: { ...process.env, PATH: `/Library/Developer/CommandLineTools/usr/bin:${process.env.PATH}` } });
  // A child killed by a signal or out of buffer says nothing on stderr: name it.
  const died = res.status === 0 ? '' : `\n[exit ${res.status}${res.signal ? `, signal ${res.signal}` : ''}${res.error ? `, ${res.error.message}` : ''}]`;
  const output = `${res.stdout || ''}${res.stderr || ''}${died}`;
  if (res.status !== 0 && !allowFail) throw new Error(`${command} ${args.join(' ')} failed:\n${output.slice(-4000)}`);
  return { ok: res.status === 0, out: (res.stdout || '').trim(), output };
}
const gh = (args, opts) => sh(ROOT, 'gh', args, opts);
const PR_FIELDS = 'number,title,body,headRefName,headRefOid,baseRefName,isDraft,labels,autoMergeRequest,files,statusCheckRollup';

// Asking GitHub for files and checks on every open PR at once times out (HTTP 502),
// so list them lightly, then read the heavy fields only for PRs that could ride.
function ghJson(args, tries = 4) {
  for (let i = 1; ; i++) {
    const res = gh(args, { allowFail: i < tries });
    if (res.ok) return JSON.parse(res.out);
    sh(ROOT, 'sleep', [String(15 * i)]);
  }
}
function openPrs() {
  const light = ghJson(['pr', 'list', '--repo', REPO, '--state', 'open', '--limit', '100', '--json', 'number,labels,autoMergeRequest,headRefName']);
  return light
    .filter(pr => !/^merge-train\//.test(pr.headRefName || '')
      && ((pr.labels || []).some(l => (l.name || l) === LABEL) || pr.autoMergeRequest))
    .map(pr => withAllFiles(ghJson(['pr', 'view', String(pr.number), '--repo', REPO, '--json', PR_FIELDS])));
}

// `gh pr view --json files` stops at 100 files, and a batch with its pages and
// offline maps changes far more, so the spec can sit past the cut. Above 100,
// read the whole list from the REST API, page by page.
function withAllFiles(pr) {
  if (!pr || (pr.files || []).length < 100) return pr;
  const res = gh(['api', '--paginate', `repos/${REPO}/pulls/${pr.number}/files?per_page=100`, '--jq', '.[].filename'], { allowFail: true });
  if (!res.ok) return pr;
  const paths = res.out.split('\n').map(s => s.trim()).filter(Boolean);
  return paths.length > pr.files.length ? { ...pr, files: paths.map(path => ({ path })) } : pr;
}

// ---------------------------------------------------------------- building

function prepareWork(work, log) {
  const git = (...args) => sh(work, 'git', args);
  if (!fs.existsSync(path.join(work, '.git'))) {
    sh(ROOT, 'git', ['fetch', '-q', 'origin', 'main']);
    sh(ROOT, 'git', ['worktree', 'add', '-q', '--detach', work, 'origin/main']);
    const modules = path.join(ROOT, 'node_modules');
    if (fs.existsSync(modules) && !fs.existsSync(path.join(work, 'node_modules'))) fs.symlinkSync(fs.realpathSync(modules), path.join(work, 'node_modules'));
    log(`[train] made the worktree ${work}`);
  }
  // The train's own worktree: anything left from an earlier run goes.
  sh(work, 'git', ['merge', '--abort'], { allowFail: true });
  git('reset', '-q', '--hard');
  git('clean', '-fdq', '-e', 'node_modules');
  return git;
}

function buildTrain(riders, { work, log }) {
  const git = prepareWork(work, log);
  git('fetch', '-q', 'origin', 'main', ...riders.map(r => `+refs/pull/${r.number}/head:refs/merge-train/${r.number}`));
  let tip = git('rev-parse', 'origin/main').out;
  const aboard = [];
  const left = [];
  for (const r of riders) {
    const head = git('rev-parse', `refs/merge-train/${r.number}`).out;
    if (head !== r.sha) { left.push({ ...r, reason: `its head moved while the train was loading (${head.slice(0, 7)})` }); continue; }
    git('checkout', '-q', '--detach', r.sha);
    if (sh(work, 'git', ['merge-base', '--is-ancestor', tip, r.sha], { allowFail: true }).ok) {
      log(`[train] #${r.number} already has the train under it`);
      tip = r.sha; aboard.push(r); continue;
    }
    sh(work, 'git', ['merge', '--no-ff', '--no-commit', tip], { allowFail: true });
    const settle = sh(work, process.execPath, ['scripts/board-batch.js', r.spec, '--resolve', `--steps=${SETTLE_STEPS}`], { allowFail: true });
    if (!settle.ok) {
      sh(work, 'git', ['merge', '--abort'], { allowFail: true });
      git('reset', '-q', '--hard'); git('clean', '-fdq', '-e', 'node_modules');
      const reason = settle.output.trim().split('\n').filter(l => /board-batch\]|conflict|failed/i.test(l)).slice(-3).join(' / ') || 'the batch tool could not settle the merge';
      left.push({ ...r, reason: `could not be stacked: ${reason.slice(0, 400)}` });
      log(`[train] #${r.number} left behind: ${reason}`);
      continue;
    }
    git('add', '-A');
    git('commit', '-q', '-m', `Merge train: #${r.number} on top of main and the riders before it\n\n${CO_AUTHOR}`);
    tip = git('rev-parse', 'HEAD').out;
    aboard.push(r);
    log(`[train] #${r.number} aboard (${r.spec})`);
  }
  if (!aboard.length) return { aboard, left, walks: 0 };
  git('checkout', '-q', '--detach', tip);
  return { ...rebuild(aboard, { work, log }), left };
}

// Pages, Italian text and offline maps once for every rider, then the checks.
// `--resume[=steps]` reruns this on the worktree as a failed run left it.
function rebuild(aboard, { work, log, steps = REBUILD_STEPS }) {
  const git = (...args) => sh(work, 'git', args);
  const specs = aboard.map(r => r.spec);
  log(`[train] ${steps.join(', ')} for ${specs.length} batches`);
  const build = sh(work, process.execPath, ['scripts/board-batch.js', ...specs, `--steps=${steps.join(',')}`], { allowFail: true });
  if (!build.ok) {
    const resume = `node scripts/merge-train.js --prs=${aboard.map(r => r.number).join(',')} --resume`;
    throw new Error(`The rebuild or its checks failed; nothing was pushed. The worktree ${work} keeps the state; fix it, then \`${resume}\`.\n${build.output.slice(-4000)}`);
  }
  git('add', '-A');
  if (!sh(work, 'git', ['diff', '--cached', '--quiet'], { allowFail: true }).ok) {
    git('commit', '-q', '-m', `Merge train: pages, Italian text and offline maps for ${aboard.map(r => `#${r.number}`).join(', ')}\n\n${CO_AUTHOR}`);
  }
  const walks = specs.reduce((n, s) => n + require(path.join(work, s)).walks.length, 0);
  return { aboard, left: [], walks, head: git('rev-parse', 'HEAD').out };
}

function resumeTrain(riders, { work, log, steps }) {
  for (const r of riders) {
    if (!sh(work, 'git', ['merge-base', '--is-ancestor', r.sha, 'HEAD'], { allowFail: true }).ok) {
      throw new Error(`#${r.number} (${r.sha.slice(0, 7)}) is not in the worktree's train; run the train again without --resume`);
    }
  }
  return rebuild(riders, { work, log, steps });
}

// ---------------------------------------------------------------- publishing

function publish(train, { branch, number, waiting, log }) {
  const { aboard, left, walks } = train;
  const work = train.work;
  const fresh = !number;
  sh(work, 'git', ['push', '-q', '--force', 'origin', `HEAD:refs/heads/${branch}`]);
  const bodyFile = path.join(os.tmpdir(), `merge-train-${process.pid}.md`);
  fs.writeFileSync(bodyFile, trainBody(aboard, { walks, left: [...left, ...waiting] }));
  if (number) gh(['pr', 'edit', String(number), '--repo', REPO, '--title', trainTitle(aboard), '--body-file', bodyFile]);
  else {
    const url = gh(['pr', 'create', '--repo', REPO, '--base', 'main', '--head', branch, '--title', trainTitle(aboard), '--body-file', bodyFile]).out;
    number = +url.split('/').pop();
  }
  fs.unlinkSync(bodyFile);
  gh(['pr', 'merge', String(number), '--repo', REPO, '--auto', '--merge'], { allowFail: true });
  for (const r of aboard) {
    if (!fresh) break;
    // A rider merging on its own would race the train.
    if (r.auto) gh(['pr', 'merge', String(r.number), '--repo', REPO, '--disable-auto'], { allowFail: true });
    gh(['pr', 'comment', String(r.number), '--repo', REPO, '--body',
      `On the merge train ${REPO}#${number}. It lands this PR's head commit as it is, and GitHub marks this PR merged when the train merges. Please don't push to this branch meanwhile.`], { allowFail: true });
  }
  log(`[train] ${REPO}#${number}: ${aboard.length} batches, ${walks} walks, auto-merge on`);
  return number;
}

function finish(number, log) {
  const pr = JSON.parse(gh(['pr', 'view', String(number), '--repo', REPO, '--json', 'state,body,mergeCommit']).out);
  if (pr.state !== 'MERGED') { log(`[train] #${number} is ${pr.state.toLowerCase()}, not merged yet`); return 1; }
  for (const n of ridersOfBody(pr.body)) {
    const r = JSON.parse(gh(['pr', 'view', String(n), '--repo', REPO, '--json', 'state,headRefOid']).out);
    if (r.state !== 'OPEN') { log(`[train] #${n} ${r.state.toLowerCase()}`); continue; }
    // Close only what main already holds: a rider pushed to after it boarded keeps its PR.
    const ahead = +gh(['api', `repos/${REPO}/compare/main...${r.headRefOid}`, '--jq', '.ahead_by']).out;
    if (ahead) {
      gh(['pr', 'comment', String(n), '--repo', REPO, '--body', `The merge train ${REPO}#${number} landed this PR as it was when it boarded; ${ahead} commit${ahead === 1 ? '' : 's'} pushed since are not on main yet.`]);
      log(`[train] #${n} left open: ${ahead} commits after the train`);
      continue;
    }
    gh(['pr', 'close', String(n), '--repo', REPO, '--comment', `Landed on main with the merge train ${REPO}#${number}.`]);
    log(`[train] #${n} closed (landed with #${number})`);
  }
  return 0;
}

// ---------------------------------------------------------------- main

async function main(argv = process.argv.slice(2), { log = console.log } = {}) {
  const arg = name => { const a = argv.find(x => x.startsWith(`--${name}=`)); return a ? a.slice(name.length + 3) : null; };
  const work = path.resolve((arg('work') || path.join(os.homedir(), 'orma-wt', 'merge-train')).replace(/^~/, os.homedir()));
  if (arg('finish')) return finish(+arg('finish'), log);
  let only = arg('prs') ? arg('prs').split(',').map(Number) : null;
  const resume = argv.find(a => a === '--resume' || a.startsWith('--resume='));
  if (resume && !only && !arg('update')) throw new Error('--resume needs the riders: --prs=<n,n>, or --update=<PR> to finish that train');
  const steps = resume && resume.includes('=') ? resume.split('=')[1].split(',') : REBUILD_STEPS;
  if (steps.some(x => !REBUILD_STEPS.includes(x))) throw new Error(`--resume takes ${REBUILD_STEPS.join(', ')}`);
  let number = null;
  let branch = `merge-train/${new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-')}`;
  if (arg('update')) {
    number = +arg('update');
    const pr = JSON.parse(gh(['pr', 'view', String(number), '--repo', REPO, '--json', 'body,headRefName,state']).out);
    if (pr.state !== 'OPEN') throw new Error(`#${number} is ${pr.state.toLowerCase()}`);
    only = ridersOfBody(pr.body);
    branch = pr.headRefName;
  }
  const { riders, waiting } = pickRiders(openPrs(), { only });
  for (const r of riders) log(`[train] ready  #${r.number} ${r.title} (${r.spec})`);
  for (const w of waiting) log(`[train] waits  #${w.number} ${w.title || ''}: ${w.reason}`);
  if (argv.includes('--dry-run') || !riders.length) { if (!riders.length) log('[train] nobody is ready to ride'); return 0; }
  const train = { ...(resume ? resumeTrain(riders, { work, log, steps }) : buildTrain(riders, { work, log })), work };
  if (!train.aboard.length) { log('[train] no rider could be stacked; nothing pushed'); return 1; }
  publish(train, { branch, number, waiting, log });
  return 0;
}

if (require.main === module) {
  main().then(code => { process.exitCode = code; }).catch(error => { console.error(`[train] ${error.message}`); process.exitCode = 1; });
}

module.exports = { batchSpecOf, withAllFiles, gateOf, pickRiders, trainTitle, trainBody, ridersOfBody, sh, SETTLE_STEPS, REBUILD_STEPS, main };

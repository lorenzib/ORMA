/**
 * @jest-environment node
 */
'use strict';

const fs = require('fs');
const path = require('path');
const train = require('./merge-train');
const batch = require('./board-batch');

const pass = [{ name: 'quality-gate', status: 'COMPLETED', conclusion: 'SUCCESS' }];
const pr = (number, extra = {}) => ({
  number, title: `Batch ${number}: three walks`, body: 'A batch.', headRefName: `lane-${number}`, headRefOid: `sha${number}`, baseRefName: 'main',
  isDraft: false, labels: [], autoMergeRequest: { mergeMethod: 'SQUASH' }, statusCheckRollup: pass,
  files: [{ path: `scouting/batches/lane-${number}.js` }, { path: `scouting/batches/lane-${number}/img/a.jpg` }, { path: 'sitemap.xml' }], ...extra,
});

describe('who rides the train', () => {
  test('a ready batch PR rides with its one spec, oldest first', () => {
    const { riders, waiting } = train.pickRiders([pr(1725), pr(1720)]);
    expect(riders.map(r => [r.number, r.spec, r.sha])).toEqual([[1720, 'scouting/batches/lane-1720.js', 'sha1720'], [1725, 'scouting/batches/lane-1725.js', 'sha1725']]);
    expect(waiting).toEqual([]);
  });

  test('the train label is a ticket too, without auto-merge', () => {
    const { riders } = train.pickRiders([pr(1, { autoMergeRequest: null, labels: [{ name: 'train' }] })]);
    expect(riders).toHaveLength(1);
  });

  test('PRs without a ticket are not looked at; named PRs need none', () => {
    const plain = pr(2, { autoMergeRequest: null });
    expect(train.pickRiders([plain])).toEqual({ riders: [], waiting: [] });
    expect(train.pickRiders([plain], { only: [2] }).riders).toHaveLength(1);
  });

  test('a red quality-gate waits; a running one rides, since the train is checked as a whole', () => {
    const { riders, waiting } = train.pickRiders([
      pr(3, { statusCheckRollup: [{ name: 'quality-gate', status: 'COMPLETED', conclusion: 'FAILURE' }] }),
      pr(4, { statusCheckRollup: [{ name: 'quality-gate', status: 'IN_PROGRESS', conclusion: '' }] }),
    ]);
    expect(riders.map(r => r.number)).toEqual([4]);
    expect(waiting.map(w => w.reason)).toEqual(['quality-gate is failing on its head']);
    expect(train.gateOf([])).toBe('pending');
    expect(train.gateOf(pass)).toBe('pass');
  });

  test('auto-merge on a PR that is not a batch is ignored quietly', () => {
    expect(train.pickRiders([pr(13, { files: [{ path: 'styles.css' }] })])).toEqual({ riders: [], waiting: [] });
  });

  test('drafts, other bases and PRs with no or two specs wait, saying why', () => {
    const { waiting } = train.pickRiders([
      pr(6, { isDraft: true }),
      pr(7, { baseRefName: 'next' }),
      pr(8, { files: [{ path: 'styles.css' }], labels: ['train'] }),
      pr(9, { files: [{ path: 'scouting/batches/a.js' }, { path: 'scouting/batches/b.js' }] }),
    ]);
    expect(waiting.map(w => w.reason)).toEqual([
      'draft', 'targets next, not main', 'no batch spec under scouting/batches/',
      'changes 2 batch specs (scouting/batches/a.js, scouting/batches/b.js); the train takes one per PR']);
  });

  test('a train never rides another train', () => {
    const t = pr(10, { headRefName: 'merge-train/20261202-1200' });
    const u = pr(11, { body: train.trainBody([{ number: 1, title: 'x', spec: 's' }]) });
    expect(train.pickRiders([t, u]).riders).toEqual([]);
  });

  test('a named PR that is not open is reported', () => {
    expect(train.pickRiders([pr(12)], { only: [12, 99] }).waiting).toEqual([{ number: 99, reason: 'not an open PR' }]);
  });

  test('a spec file in an image folder is not a spec', () => {
    expect(train.batchSpecOf(['scouting/batches/x/img/y.js'])).toEqual({ specs: 0, skip: 'no batch spec under scouting/batches/' });
  });
});

describe('the train PR', () => {
  const riders = [{ number: 1720, title: 'Liguria batch 5: six walks', spec: 's1' }, { number: 1725, title: 'Trentino batch 4: four walks', spec: 's2' }];

  test('title names the batches', () => {
    expect(train.trainTitle(riders)).toBe('Merge train: Liguria batch 5, Trentino batch 4');
    const many = [1, 2, 3, 4, 5].map(n => ({ number: n, title: `B${n}: x` }));
    expect(train.trainTitle(many)).toBe('Merge train: B1, B2, B3 and 2 more');
  });

  test('the body lists riders and keeps them in a marker that --update and --finish read back', () => {
    const body = train.trainBody(riders, { walks: 10, left: [{ number: 1727, reason: 'quality-gate is still running on its head' }] });
    expect(body).toMatch(/Lands 2 board batches \(10 walks\)/);
    expect(body).toMatch(/- lorenzib\/ORMA#1720: Liguria batch 5/);
    expect(body).toMatch(/Waiting for a later train:\n- lorenzib\/ORMA#1727: quality-gate is still running/);
    expect(train.ridersOfBody(body)).toEqual([1720, 1725]);
    expect(train.ridersOfBody('no marker')).toEqual([]);
  });
});

describe('board-batch rebuilds several batches at once for the train', () => {
  const ROOT = path.resolve(__dirname, '..');
  const a = batch.loadSpec(path.join(ROOT, 'scouting', 'batches', 'liguria-beigua-1.js'));
  const b = batch.loadSpec(path.join(ROOT, 'scouting', 'batches', 'liguria-beigua-2.js'));

  test('the walks are joined and the last count note is kept', () => {
    const both = batch.combineSpecs([a, b]);
    expect(both.walks.map(w => w.id)).toEqual([...a.walks, ...b.walks].map(w => w.id));
    expect(both.countNote).toBe(b.countNote);
    expect(both.batch).toBe(`${a.batch} + ${b.batch}`);
  });

  test('the Italian dictionary covers every walk of the train', () => {
    const dict = batch.italianDict(batch.combineSpecs([a, b]));
    expect(Object.keys(dict).length).toBeGreaterThanOrEqual(Object.keys(batch.italianDict(a)).length);
  });

  test('several specs run only the rebuild steps, never --resolve', async () => {
    const files = ['liguria-beigua-1.js', 'liguria-beigua-2.js'].map(f => path.join(ROOT, 'scouting', 'batches', f));
    await expect(batch.main([...files, '--steps=lines'], { log: () => {} })).rejects.toThrow(/several specs at once run only generate, count, checks/);
    await expect(batch.main([...files, '--resolve', '--steps=generate'], { log: () => {} })).rejects.toThrow(/without --resolve/);
  });

  test('the train settles each rider with every per-batch step and leaves the rest to one rebuild', () => {
    expect([...new Set([...train.SETTLE_STEPS.split(','), ...batch.TRAIN_STEPS])].sort()).toEqual([...batch.STEPS].sort());
    expect(train.REBUILD_STEPS).toEqual(batch.TRAIN_STEPS);
  });
});

test('the script is documented in BATCH.md', () => {
  const doc = fs.readFileSync(path.join(__dirname, '..', 'scouting', 'BATCH.md'), 'utf8');
  expect(doc).toMatch(/merge-train\.js/);
});

describe('a failing child is named', () => {
  test('a signal shows in the output', () => {
    const r = train.sh(__dirname, process.execPath, ['-e', 'process.kill(process.pid, "SIGTERM")'], { allowFail: true });
    expect(r.ok).toBe(false);
    expect(r.output).toMatch(/signal SIGTERM/);
  });

  test('--resume needs the riders', async () => {
    await expect(train.main(['--resume'], { log: () => {} })).rejects.toThrow(/--prs=<n,n>, or --update=<PR>/);
  });
});

describe('withAllFiles', () => {
  const { withAllFiles } = require('./merge-train');
  test('a PR under 100 files is left as GitHub gave it', () => {
    const pr = { number: 1, files: [{ path: 'scouting/batches/a.js' }] };
    expect(withAllFiles(pr)).toBe(pr);
  });
  test('a missing PR passes through', () => {
    expect(withAllFiles(null)).toBe(null);
  });
});

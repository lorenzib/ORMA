'use strict';

const fs = require('fs');
const path = require('path');
const batch = require('./board-batch');

const ROOT = path.resolve(__dirname, '..');
const SPEC = path.join(ROOT, 'scouting', 'batches', 'liguria-beigua-1.js');

describe('board-batch', () => {
  test('the Beigua spec is complete', () => {
    const spec = batch.loadSpec(SPEC);
    expect(spec.walks.map(w => w.id)).toEqual([
      'liguria-beigua-vara-monte-argentea', 'liguria-beigua-piampaludo-monte-rama', 'liguria-beigua-vara-monte-rama']);
  });

  test('a spec with a missing field is refused, naming the field', () => {
    const file = path.join(require('os').tmpdir(), `board-batch-bad-${process.pid}.js`);
    fs.writeFileSync(file, "module.exports = { batch: 'x', at: '2026-11-28T00:00:00.000Z', source: { portal: 'p', publisher: 'p', authority: 'a', tag: 't' }, countNote: 'n', walks: [{ id: 'liguria-x', loop: true }] };");
    expect(() => batch.loadSpec(file)).toThrow(/liguria-x: name is missing/);
    fs.unlinkSync(file);
  });

  test('renders the Beigua records exactly as they are on main', () => {
    const spec = batch.loadSpec(SPEC);
    const src = fs.readFileSync(path.join(ROOT, 'board-trails-data.js'), 'utf8');
    const byId = Object.fromEntries(JSON.parse(src.match(/const imported = (\[.*?\]);\n/s)[1]).map(t => [t.id, t]));
    const lines = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'board-line-routes.geojson'), 'utf8'));
    const audits = fs.readFileSync(path.join(ROOT, 'trail-audits.js'), 'utf8');
    for (const w of spec.walks) {
      const f = lines.features.find(x => x.properties.trail_id === w.id);
      const record = batch.renderRecord(spec, w, byId[w.id], f);
      expect(audits).toContain(`\n${record}`);
    }
  });

  test('a record goes in place of its own one, or last', () => {
    const text = "const a = {\n  audits: {\n    'one': {\n      x: 1\n    },\n    'two': {\n      y: 2\n    }\n  };\n";
    const replaced = batch.upsertAudit(text, 'one', "    'one': {\n      x: 9\n    }");
    expect(replaced).toBe(text.replace('x: 1', 'x: 9'));
    const added = batch.upsertAudit(text, 'three', "    'three': {\n      z: 3\n    }");
    expect(added).toContain("y: 2\n    },\n    'three': {\n      z: 3\n    }\n  };");
    expect(batch.upsertAudit(added, 'three', "    'three': {\n      z: 3\n    }")).toBe(added);
  });

  test('Italian names and photo overrides keep their order and never repeat', () => {
    const names = 'x = {\n  "a-walk": "A",\n  "c-walk": "C",\n};';
    const once = batch.upsertItName(names, 'b-walk', 'B');
    expect(once).toBe('x = {\n  "a-walk": "A",\n  "b-walk": "B",\n  "c-walk": "C",\n};');
    expect(batch.upsertItName(once, 'b-walk', 'B')).toBe(once);
    const list = [{ id: 'a' }, { id: 'c' }];
    batch.upsertSorted(list, { id: 'b', v: 1 });
    batch.upsertSorted(list, { id: 'b', v: 2 });
    expect(list).toEqual([{ id: 'a' }, { id: 'b', v: 2 }, { id: 'c' }]);
  });

  test('the count note is added once and its numbers follow the catalogue', () => {
    const text = '    // Then 10 and 9 with an older batch.\n    expect(catalogue).toHaveLength(10);\n    expect(currentSiteTrails(catalogue)).toHaveLength(9);\n  });';
    const once = batch.upsertCount(text, 'with the new batch.', 12, 11);
    expect(once).toBe('    // Then 10 and 9 with an older batch.\n    // Then 12 and 11 with the new batch.\n    expect(catalogue).toHaveLength(12);\n    expect(currentSiteTrails(catalogue)).toHaveLength(11);\n  });');
    expect(batch.upsertCount(once, 'with the new batch.', 13, 12)).toBe(once.replace(/12/g, '13').replace(/11/g, '12'));
  });

  test('every English sentence needs its Italian', () => {
    const spec = batch.loadSpec(SPEC);
    const dict = batch.italianDict(spec);
    expect(dict[spec.walks[0].desc]).toBe(spec.walks[0].it.desc);
    const broken = { ...spec, walks: [{ ...spec.walks[0], it: { ...spec.walks[0].it, tips: undefined } }] };
    expect(() => batch.italianDict(broken)).toThrow(/no Italian/);
  });

  test('a walk with no photo is built with its route map and keeps the Verified seal (owner, 10 December 2026)', () => {
    const spec = batch.loadSpec(SPEC);
    const src = fs.readFileSync(path.join(ROOT, 'board-trails-data.js'), 'utf8');
    const byId = Object.fromEntries(JSON.parse(src.match(/const imported = (\[.*?\]);\n/s)[1]).map(t => [t.id, t]));
    const lines = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'board-line-routes.geojson'), 'utf8'));
    const w = { ...spec.walks[0], photo: null, photoWanted: 'no Commons or Mapillary photo within 30 m' };
    const record = batch.renderRecord(spec, w, byId[w.id], lines.features.find(x => x.properties.trail_id === w.id));
    expect(record).toContain("tier: 'route-audited'");
    const graduation = record.match(/graduation: \{ status: '(\w+)', required: (\[[^\]]*\]), completed: (\[[^\]]*\])/);
    expect(graduation[1]).toBe('verified');
    expect(graduation[2]).toBe(graduation[3]);
    expect(graduation[2]).not.toContain("'photo'");
    expect(record).toContain('No photo yet (no Commons or Mapillary photo within 30 m)');
    const image = batch.imageEntry(spec, w);
    expect(image.fields).toMatchObject({ heroImage: `images/trails/${w.id}-route-map.jpg`, imageSourceType: 'orma-route-map' });
    expect(image.fields.imageIcon).toBe(image.fields.heroImage);
    const { NOT_A_PHOTOGRAPH } = require('../backoffice/workflows/build-publication-staging');
    expect(NOT_A_PHOTOGRAPH).not.toContain('orma-route-map');
    const { heroCredit } = require('../trail-photo-provenance');
    const credit = heroCredit({ ...image.fields }, t => t);
    expect(credit.isRouteMap).toBe(true);
    expect(credit.label).not.toMatch(/^Photo:/);
    const dict = batch.italianDict({ ...spec, walks: [w] });
    expect(dict[image.fields.imageAlt]).toMatch(/^Mappa del percorso /);
    expect(dict[image.fields.imageCredit]).toMatch(/^Mappa del percorso ORMA/);
    const file = path.join(require('os').tmpdir(), `board-batch-nophoto-${process.pid}.js`);
    fs.writeFileSync(file, `const s = require(${JSON.stringify(SPEC)}); module.exports = { ...s, walks: [{ ...s.walks[0], photo: null }] };`);
    expect(() => batch.loadSpec(file)).toThrow(/photo: null needs photoWanted/);
    fs.unlinkSync(file);
  });

  test('one-way walks are drawn there and back with the board figures', () => {
    const spec = batch.loadSpec(SPEC);
    spec.file = SPEC;
    const argv = batch.lineArgs(spec, spec.walks[0], '/cache/x.gpx');
    expect(argv).toEqual(expect.arrayContaining(['--there-and-back', '--apply', '--guidefile', '/cache/x.gpx', '--km', '10', '--time', '3:37']));
  });
});

describe('add-only JSON lists are joined on a merge', () => {
  test('main keeps its entries and gains the batch\'s', () => {
    const main = { contractVersion: '1', liftMentions: { a: 'main', b: 'main' } };
    const mine = { contractVersion: '0', liftMentions: { a: 'mine', c: 'mine' } };
    expect(batch.unionJson(main, mine)).toEqual({ contractVersion: '1', liftMentions: { a: 'main', b: 'main', c: 'mine' } });
  });

  test('arrays gain the items main lacks, by id', () => {
    const main = { trails: [{ id: 'x', v: 1 }, { id: 'y', v: 1 }] };
    const mine = { trails: [{ id: 'x', v: 2 }, { id: 'z', v: 2 }] };
    expect(batch.unionJson(main, mine).trails).toEqual([{ id: 'x', v: 1 }, { id: 'y', v: 1 }, { id: 'z', v: 2 }]);
  });

  test('winter sun hours of two batches are joined, main keeping its own', () => {
    expect(batch.ADD_ONLY_JSON).toContain('data/winter-sun.json');
    const main = { contractVersion: '1.0.0', trails: { a: { hours: 3 }, b: { hours: 5 } } };
    const mine = { contractVersion: '1.0.0', trails: { a: { hours: 4 }, c: { hours: 1 } } };
    expect(batch.unionJson(main, mine).trails).toEqual({ a: { hours: 3 }, b: { hours: 5 }, c: { hours: 1 } });
  });

  test('the files it may join are real and hold JSON', () => {
    for (const f of batch.ADD_ONLY_JSON) expect(() => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'))).not.toThrow();
  });
});

test('the offline package registry is generated, so a merge takes main\'s and the rebuild writes it again', () => {
  expect(batch.GENERATED).toContain('offline-packages.js');
  expect(fs.readFileSync(path.join(ROOT, 'scripts', 'build-offline-packages.js'), 'utf8')).toMatch(/writeRegistry\(\)/);
});

test('a rule book both sides added a line to keeps both lines', () => {
  const { execFileSync } = require('child_process');
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'board-batch-rules-'));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  fs.mkdirSync(path.join(dir, 'scouting'));
  const rules = path.join(dir, 'scouting', 'RULES.md');
  fs.writeFileSync(rules, '# Rules\n- old rule\n\n## Photo\n');
  git('init', '-q', '-b', 'main'); git('add', '-A'); git('commit', '-qm', 'base');
  git('checkout', '-qb', 'batch');
  fs.writeFileSync(rules, '# Rules\n- old rule\n- batch rule\n\n## Photo\n'); git('commit', '-qam', 'batch');
  git('checkout', '-q', 'main');
  fs.writeFileSync(rules, '# Rules\n- old rule\n- main rule\n\n## Photo\n'); git('commit', '-qam', 'main');
  git('checkout', '-q', 'batch');
  try { git('merge', '-q', 'main'); } catch { /* the conflict is the point */ }
  batch.unionTextFile(dir, 'scouting/RULES.md');
  expect(fs.readFileSync(rules, 'utf8')).toBe('# Rules\n- old rule\n- batch rule\n- main rule\n\n## Photo\n');
  expect(batch.ADD_ONLY_TEXT).toContain('scouting/RULES.md');
  fs.rmSync(dir, { recursive: true, force: true });
});


test('avalanche areas are rebuilt, so a merge takes main\'s and the generate step writes them again', () => {
  expect(batch.GENERATED).toContain('data/trail-avalanche-regions.json');
  expect(fs.readFileSync(path.join(ROOT, 'scripts', 'board-batch.js'), 'utf8')).toMatch(/'build:avalanche-regions'/);
});

test('every file the regional build writes is rebuilt after a merge, the search list too', () => {
  const source = fs.readFileSync(path.join(ROOT, 'scripts', 'build-regional-runtime-data.js'), 'utf8');
  const written = [...source.matchAll(/writeFileSync\(\s*path\.join\(root, ((?:'[^']+'(?:, )?)+)\)/g)]
    .map(match => match[1].split(', ').map(part => part.slice(1, -1)).join('/'));
  expect(written).toContain('data/search-index.js');
  for (const file of written) expect(batch.GENERATED).toContain(file);
  // The generate step runs generate:artifacts, which runs the regional build.
  expect(require('../package.json').scripts['generate:artifacts']).toContain('build:regional-data');
});

test('two batches that each add a place to regions-config.js keep both places', () => {
  const { execFileSync } = require('child_process');
  const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'board-batch-places-'));
  const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const file = path.join(dir, 'regions-config.js');
  const row = name => `    ['${name}', 46.0, 11.0, 'Area', 'dolomites', 'trentino'],\n`;
  const head = 'const LOCALITIES = [\n', tail = '];\n';
  fs.writeFileSync(file, head + row('Cadine') + row('Tenno') + tail);
  git('init', '-q', '-b', 'main'); git('add', '-A'); git('commit', '-qm', 'base');
  git('checkout', '-qb', 'batch');
  fs.writeFileSync(file, head + row('Cadine') + row('Passo Cimirlo') + row('Tenno') + tail); git('commit', '-qam', 'batch');
  git('checkout', '-q', 'main');
  fs.writeFileSync(file, head + row('Cadine') + row('Viote') + row('Tenno') + tail); git('commit', '-qam', 'main');
  git('checkout', '-q', 'batch');
  try { git('merge', '-q', 'main'); } catch { /* the conflict is the point */ }
  batch.unionTextFile(dir, 'regions-config.js');
  expect(fs.readFileSync(file, 'utf8')).toBe(head + row('Cadine') + row('Passo Cimirlo') + row('Viote') + row('Tenno') + tail);
  expect(batch.ADD_ONLY_TEXT).toContain('regions-config.js');
  fs.rmSync(dir, { recursive: true, force: true });
});

describe('the Bavarian dog standard (owner, 4 December 2026: lead on all walks)', () => {
  const walk = (dogNotes, itDogNotes) => ({ id: 'bavaria-x', dogNotes, it: { dogNotes: itDogNotes } });

  test('a walk starting in the Bavarian Alps gets the whole-walk lead line and the hunting warning', () => {
    const w = walk('Grainau has no rule of its own for this path.', 'Grainau non ha una regola sua per questo sentiero.');
    batch.applyDogStandards({ walks: [w] }, () => ({ lat: 47.4753, lng: 11.0259 }));
    expect(w.dogNotes).toMatch(/^Keep your dog on a lead for the whole walk/);
    expect(w.dogNotes).toMatch(/Grainau has no rule/);
    expect(w.dogNotes).toMatch(/may be shot \(BayJG Art\. 42 and 56\)\.$/);
    expect(w.it.dogNotes).toMatch(/^Tieni il cane al guinzaglio per tutto il percorso/);
    expect(w.it.dogNotes).toMatch(/può essere abbattuto/);
  });

  test('the lead line reads as a lead rule, so the walk gets the lead chip', () => {
    const A = require('../scoring/recommendation-adapters-v1.js');
    const w = walk('', '');
    batch.applyDogStandards({ walks: [w], region: 'bavaria' });
    expect(A.normalizeTrail({ dogNotes: w.dogNotes }).suitability.dogAccess.status).toBe('leash-required');
  });

  test('notes that already say so are left alone, and a second run changes nothing', () => {
    const w = walk('The reserve bans dogs running free, so keep your dog on a lead for the whole walk. A dog chasing game may be shot.',
      'Tieni il cane al guinzaglio per tutto il percorso. Un cane che insegue la selvaggina può essere abbattuto.');
    const before = JSON.stringify(w);
    batch.applyDogStandards({ walks: [w], region: 'bavaria' });
    batch.applyDogStandards({ walks: [w], region: 'bavaria' });
    expect(JSON.stringify(w)).toBe(before);
  });

  test('walks in other regions keep their notes as written', () => {
    const w = walk('Kramsach has no commune lead order.', 'Kramsach non ha un’ordinanza.');
    batch.applyDogStandards({ walks: [w] }, () => ({ lat: 47.4597, lng: 11.8884 }));
    expect(w.dogNotes).toBe('Kramsach has no commune lead order.');
  });
});

describe('a walk id belongs to one batch (24 December 2026: a reused id put path 340\'s text on path 338\'s line)', () => {
  const spec = (ids, more = {}) => ({ walks: ids.map(id => ({ id })), ...more });
  const side = (name, ids, files = []) => ({ name, ids: new Set(ids), hasSpec: f => files.includes(f) });

  test('no two batches in the tree share an id, unless the later one says it corrects the walk', () => {
    expect(batch.sharedIds(batch.allSpecs(ROOT))).toEqual([]);
  });

  test('an id of another spec, of main or of an open batch is refused', () => {
    const where = { specs: { 'new.js': spec(['a']), 'old.js': spec(['a']) }, main: side('main', ['b']), open: [side('#7 (lane)', ['c'])] };
    expect(batch.reusedIds(spec(['a', 'b', 'c', 'd']), 'new.js', where)).toEqual([
      'a is in scouting/batches/old.js', 'b is already on main', 'c is in the open batch #7 (lane)']);
  });

  test('the same batch built again is not a reuse', () => {
    expect(batch.reusedIds(spec(['a']), 'new.js', { specs: { 'new.js': spec(['a']) }, open: [side('#7 (lane)', ['a'], ['new.js'])] })).toEqual([]);
    expect(batch.reusedIds(spec(['a']), 'new.js', { main: side('main', ['a'], ['new.js']), open: [side('#8 (other)', ['a'])] })).toEqual([]);
  });

  test('a batch may rewrite the live walks it names in corrects, and only those', () => {
    const main = side('main', ['a', 'b']);
    expect(batch.reusedIds(spec(['a', 'b'], { corrects: ['a'] }), 'fix.js', { main })).toEqual(['b is already on main']);
    expect(batch.reusedIds(spec(['a', 'b'], { corrects: true }), 'fix.js', { main })).toEqual([]);
  });
});

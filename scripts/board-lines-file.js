'use strict';
// How data/board-line-routes.geojson is written. GitHub refuses any file over 100 MB, and with one number
// per line most of this file was line breaks and spaces. Everything keeps one line per field, so a diff
// still reads per walk, but each coordinate pair sits on one line. Every script that writes the file uses this.
const MAX_BYTES = 90 * 1024 * 1024; // the test fails here, well before GitHub's 100 MB

const NUMBER = '-?\\d+(?:\\.\\d+)?(?:[eE][-+]?\\d+)?';
const PAIR = new RegExp(`\\[\\n +(${NUMBER}),\\n +(${NUMBER})\\n +\\]`, 'g');

function boardLinesText(collection) {
  return `${JSON.stringify(collection, null, 1).replace(PAIR, '[$1,$2]')}\n`;
}

// Joins two branches' copies walk by walk: main's version stands unless only the branch changed the walk,
// the branch's new walks go at the end, and a walk both sides changed differently stops the merge.
function mergeBoardLines(base, branch, main) {
  const index = (collection, side) => {
    const map = new Map();
    for (const f of collection.features) {
      const id = f.properties.trail_id;
      if (map.has(id)) throw new Error(`${side} holds ${id} twice`);
      map.set(id, { feature: f, text: JSON.stringify(f) });
    }
    return map;
  };
  const b = index(base, 'The common base'), mine = index(branch, 'The branch'), theirs = index(main, 'Main');
  const text = (map, id) => (map.has(id) ? map.get(id).text : null);
  const clashes = [], features = [];
  const counts = { added: 0, changed: 0, removed: 0 };
  for (const id of new Set([...theirs.keys(), ...mine.keys(), ...b.keys()])) {
    const was = text(b, id), here = text(mine, id), there = text(theirs, id);
    if (here !== there && here !== was && there !== was) { clashes.push(id); continue; }
    const fromBranch = here !== was;
    const pick = fromBranch ? mine.get(id) : theirs.get(id);
    if (fromBranch && here !== there) counts[here === null ? 'removed' : was === null ? 'added' : 'changed'] += 1;
    if (pick) features.push(pick.feature);
  }
  if (clashes.length) throw new Error(`Main and the branch both changed these walks; settle them by hand, nothing was written:\n  ${clashes.join('\n  ')}`);
  return { collection: { ...main, features }, counts };
}

module.exports = { MAX_BYTES, boardLinesText, mergeBoardLines };

// node scripts/board-lines-file.js --merge     during `git merge origin/main`: joins both sides as data and stages the file
// node scripts/board-lines-file.js <file>      rewrites a file in this form, after checking that no value changes
if (require.main === module) {
  const fs = require('fs');
  const path = require('path');
  const { execFileSync } = require('child_process');
  if (process.argv[2] === '--merge') {
    const root = path.resolve(__dirname, '..');
    const rel = 'data/board-line-routes.geojson';
    const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1e9 });
    const at = ref => JSON.parse(git('show', `${ref}:${rel}`));
    const main = at('MERGE_HEAD');
    const { collection, counts } = mergeBoardLines(at(git('merge-base', 'HEAD', 'MERGE_HEAD').trim()), at('HEAD'), main);
    fs.writeFileSync(path.join(root, rel), boardLinesText(collection));
    git('add', '--', rel);
    console.log(`[board-lines] ${main.features.length} walks on main; from this branch ${counts.added} added, ${counts.changed} changed, ${counts.removed} removed; ${collection.features.length} written and staged`);
  } else {
    const file = process.argv[2];
    const before = fs.readFileSync(file, 'utf8');
    const text = boardLinesText(JSON.parse(before));
    if (JSON.stringify(JSON.parse(text)) !== JSON.stringify(JSON.parse(before))) throw new Error('The rewritten file does not hold the same data; nothing was written.');
    fs.writeFileSync(file, text);
    console.log(`[board-lines] ${file}: ${Buffer.byteLength(before)} → ${Buffer.byteLength(text)} bytes`);
  }
}

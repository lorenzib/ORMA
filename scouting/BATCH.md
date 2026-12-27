# Building a screened batch

When a pool is screened and its walks pass `RULES.md`, the build is one command:

```bash
node scripts/board-batch.js scouting/batches/<batch>.js
```

Before the tool, each batch needed its own hand-written generator, an Italian script, a seasons patch, a count bump and about fifteen commands. The tool does all of that from one spec file, and a second run changes nothing. Run it in your own worktree (`~/orma-wt/<branch>`): it stages everything there, because `check:generated` copies only tracked files.

## What it does

| Step | What it writes |
|---|---|
| `lines` | Draws each walk's line with `build-board-line.js --apply` (skipped when the line is already drawn). OSM tiles, board pages and GPX files are cached in `~/.cache/orma/board-lines`, with backoff on 509/429. `sideTrips` and `walkedTwice` go to the shape check, so no monkeypatch is needed. |
| `images` | Copies `photo.src` to `images/trails/<photo.local>` and checks the file is there. |
| `promote` | `promote-osm-trails.js --region board` |
| `seasons` | Adds the batch's entries to `data/trail-seasons.json`: board months from `season`, or else the snow estimate from the promoted high point. No other walk's entry moves (the add-entries-only rule). |
| `records` | The audit record in `trail-audits.js`, route source, slug, photo override and Italian name. Each is replaced in place if it is already there, or else added. |
| `generate` | `generate:artifacts`, the Italian sentences (`trail-text-it.js --apply`), offline maps, the page and avalanche bundles. |
| `count` | The two counts in `backoffice/public-site-trails.test.js`, from the real catalogue, plus one `// Then …` line with `countNote`. |
| `checks` | `git add -A`, `check:generated`, `check:seal-seasons`, the walk bar for each walk, the catalogue and walk-bar tests. |

Pick steps with `--steps=records,generate`; skip the checks with `--no-checks`.

A walk's id belongs to one batch. Before it draws a line, the tool stops when one of the
batch's ids is already in another spec, on main or in an open pull request, because it would
overwrite that walk's text. Give the new walk its own id. A batch that rewrites live walks on
purpose says so in the spec: `corrects: true`, or `corrects: ['id', …]` for some of them.

## When main moves

```bash
git merge origin/main
node scripts/board-batch.js scouting/batches/<batch>.js --resolve
git commit --no-edit
```

`--resolve` takes main's side of every generated file and of every hand file in conflict (audits, sources, slugs, photos, seasons, Italian names, line routes, count test). It keeps this batch's lines, heights and season entries from the branch, then runs every step, which writes the batch again on top of main. Lists that batches only add to (seal-season-review, lift-seasons, lift-access, board-decisions, winter-sun) are joined: main's entries plus the batch's new ones. A conflict in `scouting/RULES.md` keeps both sides' lines. If anything else is in conflict, it stops and names the file.

## The merge train

Every batch rewrites the same generated files, so when one merges the others fall behind and need `--resolve` again. Instead of chasing main, open the PR with the `train` label and leave auto-merge off: a PR with auto-merge on merges by itself whenever it happens to be up to date, which can land mid-train and leave the train behind. Then stop: the train lands it.

```bash
node scripts/merge-train.js --dry-run         # who is ready, and why the others wait
node scripts/merge-train.js                   # build and open the train PR
node scripts/merge-train.js --update=<PR>     # main moved under the train: rebuild it
node scripts/merge-train.js --finish=<PR>     # after it merged: close any rider left open
node scripts/merge-train.js --prs=<n,n> --resume[=count,checks]   # the rebuild failed: finish it from the worktree
node scripts/merge-train.js --update=<PR> --resume                 # same, for a train PR already open (keeps its PR)
```

A PR rides when its quality-gate is not failing and it changes exactly one spec here; the train PR's own gate checks them all together. The train stacks the riders in its own worktree (`~/orma-wt/merge-train`), oldest first. Each rider's own head merges the train so far, and `--resolve` settles its lines, seasons and records. Pages, Italian text and offline maps are rebuilt once for all the walks (`board-batch.js <spec> <spec>… --steps=generate,count,checks`), and the checks run once. The train PR merges as a merge commit that holds every rider's head, so GitHub marks the riders merged with it. Don't push to a rider while it is on the train. A rider that can't be stacked is left out, with the reason in the train PR.

## The spec

A CommonJS module. `scouting/batches/liguria-beigua-1.js` is a complete example (live since #1651). Shared sentences can be constants and per-walk fields can be filled in a loop, as there.

```js
module.exports = {
  batch: 'Liguria batch 1 (Beigua park)',        // log label; default audit header
  at: '2026-11-21T22:00:00.000Z',                 // verifiedAt / approvedAt; its day is reviewedAt
  source: {
    portal: 'the Parco … on its own website',     // "as <portal> publishes it" and the audit comment
    publisher: 'Parco … (Ente Parco)',            // route-sources publisher; default line operator
    authority: 'Ente Parco del Beigua', tag: 'park authority', // the guidance source
    name: 'Parco del Beigua',                     // default "<name>, <pageName>" labels
    // optional: header(w), oneWayNote, pageLabel(w), guideLabel(w), linkLabel(w), operator
  },
  countNote: 'with the first Liguria walks, …',   // ends "Then N and M …" in the count test
  walks: [{
    id, name, slug, gloss, page, pageName, quote, loop,
    area, km1, distance, elevation, hours: '4.75',  // hours to the 5 minutes the text says
    comment,                                        // the audit's facts line: communes, park, roads, T2
    startLabel, guidance: { mode, start, sequence, switches | steps },
    routeNumbers, shapeNote, elevationText,
    photo: { platform: 'commons' | 'mapillary', file | key, local, src?, creator, licence, licenceUrl, date, distance, credit, alt },
    // new walks need a photo (owner, 24 Dec 2026). Only batches built before that may still have
    // photo: null with photoWanted: 'what photo is missing' (owner, 10 Dec 2026): the walk is built with its ORMA
    // route map (line and climb, images/trails/<id>-route-map.jpg, imageSourceType 'orma-route-map') as its picture,
    // and keeps the Verified seal: 'photo' is left out of its graduation lists until a photo is added
    shade, heat, hazards: [...], exposure?,
    terrainType, shadeDesc, terrainDesc, waterDesc, dogNotes, tips, desc,
    sources: [...], links: [{ label, url }],
    sideTrips?: [{ km, note }], walkedTwice?: [{ from, to, note }],
    line: { km, ascent, time: 'h:mm', gpx? | guide? | guidefile?, thereAndBack? },
    season?: { months: [5, 6, 7, 8, 9, 10], source: { label, url, accessedAt } },
    leadRule?: 'commune', // the lead or muzzle line on the page: a code from data/trail-lead-lines.json, or 'none' when
    // dogNotes is only advice for a stretch. The plain national rule is found by itself. dogNotes is never shown.
    itName: 'Da Vara Inferiore al Monte Argentea',
    it: { gloss, desc, tips, terrainType, shadeDesc, terrainDesc, waterDesc, dogNotes, startLabel,
          alt, credit, start, sequence, switches | steps, hazards: [...], more? },
  }],
};
```

- `source` on a walk overrides any field of the batch's `source` for that walk, for a batch that spans two publishers (Turin batch 6: Turismo Torino e Provincia and Val Susa Outdoor).
- `line`: the board's figures, as `build-board-line` takes them. A line comes from `guide` (a page with the line in its JSON-LD, the default is `page`), `gpx` (a GPX URL, fetched once) or `guidefile` (a local file next to the spec). One-way walks (`loop: false`) are drawn there and back unless `thereAndBack: false`.
- `it`: every English sentence the walk shows needs its Italian, or the tool stops and names the one that is missing.
- `routeText` or `mapPoints` replace the generated audit lines when a walk needs its own wording.

Keep the spec in `scouting/batches/` in the batch's PR, so the batch can be rebuilt after any merge.

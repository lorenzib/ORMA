# How ORMA words a walk

The owner approved this style on 27 December 2026, from 12 rewritten walks:
"we need to make sure we keep it like this across the entire website and app,
otherwise it is overwhelming". It covers every trail page in English and
Italian, the app, and the other public pages.

## The rules

1. **Say what the walk is like first.** "A long climb, mostly through shady
   woods, to a mountain pass." Path numbers and who maintains them belong in
   the directions.
2. **Say each thing once.** The page already shows distance, time and climb, so
   the text never repeats them. A distance is fine when it says *where*
   something is: "You reach the hut after about 2.8 km."
3. **No survey words.** Never "measured by ORMA", "the board says", "OSM",
   "T2", "waymarked path". Say "mountain path", "red and white signs". Where a
   fact comes from is kept in the record, not in the reader's text.
4. **Short sentences.** One idea each, 25 words at most where possible, never
   more than 30.
5. **Warnings say what to do.** What it is, then the action: "You cross a road
   for about 270 m: put the lead on there."
6. **Name a place only if it helps.** The summary names the destination and at
   most one or two sights. The other names go in the directions.
7. **Explain local words once** when the name does not do it: "Col Clapier, a
   mountain pass", "the Sissuola mills (Mulini della Sissuola)".
8. **Italian says the same thing, naturally.** Use "tu", and keep the same
   facts and the same number of warnings as the English.

## What never changes

- Every number, place name, closure, season and dog rule. If a rewrite needs a
  fact ORMA does not hold, leave it out.
- Every warning in the record is still there after the rewrite.
- The approved lead and muzzle lines and the "Not recommended today" wording.
- **Never delete "T2" from a record's `surfaceHazards`.** The trail level looks
  for that word to spot rough ground, and from #2447 the match score charges for
  the level. Take it out only in the plain wording that readers see.
- The original sentences stay in the walk's record. Match scoring, search and
  audits read those, so a new wording can never move a score.

## The four parts

| Part | What it is for | Length |
|---|---|---|
| Summary | What the walk is like and where it goes | 1 or 2 sentences |
| Good to know | Season, shade, parking, food | up to 3 sentences |
| Directions | Start, signs, places passed, end | as needed |
| Take care | One warning per line | 1 or 2 sentences each |

## Where it lives

- `scripts/plain-wording.js` writes the plain text for walks built from the
  usual sentence patterns, and reports the ones that need writing by hand.
- `data/trail-plain/<region>.json` holds the result; `data/trail-plain/hand.json`
  holds texts written by hand, which always win.
- A hand-written entry may hold only the summary, or the summary and Good to
  know. The walk then keeps its own warnings and directions.
- `scripts/plain-grade.js` takes "T2" and "T3" out of walks nobody has rewritten
  yet. A sentence it cannot turn safely in both languages stays as it is.
- `scripts/check-trail-wording.js` checks these rules and compares every number,
  name and warning with the original record.

## Putting it on the pages

The site works things out from the original English: the trail level and score
(`trail-level.js`, `scoring/`) read words such as "T2", "rocky" and "drop" and
count the warnings; `trail-trust.js` sorts warnings by their words;
`seasonal-chips.js`, `scripts/dog-seasons.js` and `scripts/check-seal-seasons.js`
read the summary and tips. So:

- The plain text goes in a field of its own, `plain`. It never replaces `desc`,
  `tips`, `surfaceHazards` or `routeNumberGuidance`, in the files or in the
  browser.
- Only the line that puts text on the screen swaps it in, after all of the
  above has run on the original. That includes warnings quoted in the match
  breakdown.
- Warnings are matched by position, so the plain list has exactly as many lines
  as the record. The check enforces this.
- The change that puts it live must compare level, match, seasons and warning
  groups for every live walk before and after. The expected difference is none.

`node scripts/compare-wording-effects.js --save before.json` before the change
and `--against before.json` after it make that comparison. In the browser the
words are looked up in `window.ORMA_TRAIL_PLAIN` by the record's own sentence
(`trailText` in `i18n.js`); a record edited later stops matching and shows its
own text until its plain wording is written again.

## Walks written freely

A walk whose text follows none of the usual patterns keeps its own sentences. `plainFree` in `scripts/plain-wording.js` takes out the figures the page already shows and the names of the sources, and splits long sentences. What it can't do in both languages goes in `data/trail-plain/hand.json`. Read a sample against the record each time the rules change.

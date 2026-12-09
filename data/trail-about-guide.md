# Writing a walk's About card (data/trail-about.json)

The owner chose this layout on 9 Dec 2026 (mock-up option B). A walk's page
shows a short **summary**, up to six **rows** with an icon, then **Your walk,
step by step**: the start, what to look for, then the turns.

Tools: `node scripts/trail-about-draft.js --todo | --facts out.json | --merge batch.json`.

## Only the facts you are given

Write only what the walk's facts say (`desc`, `tips`, `dogNotes`, `hazards`,
`shadePercent`, `heat`, `water`, `huts`, `startLabel`, `walkIn`,
`trailNumbers`, `directions`). Never add a fact: no "free parking", no
"busy at weekends", no opening hours, no bus line, unless it is written there.
If a fact is not given, leave it out.

## Summary

- One or two sentences, at most 320 characters (aim for about 200): what the
  walk is and where it goes, plus who it suits if the facts say so.
- Don't repeat the km, climb or time: the page shows those above. Don't put
  dog rules, water or shade here either, because the rows carry them.
- Plain words. Say steepness (gentle, moderately steep, steep), never "terrain".

## Rows (two to six)

Each row is `{ "icon", "title", "text" }`, plus `"care": true` when it is a
warning the reader must act on. The title is 1–3 words; the text is one short
sentence or phrase (aim for under 90 characters).

| Fact | icon | example title / text |
|---|---|---|
| A lead rule that restricts | `lead` | "On a lead" / "Natura 2000 site: lead of at most 1.5 m." |
| Muzzle, ban zones, seasonal bans | `dog-rules` | "Muzzle carried" / "National rule in Italy." |
| Roads, crossings, cyclists, drops to keep the dog close for | `dog` + care | "Keep close" / "One crossing of the D1006." |
| Rock steps, scree, a dog may need a hand | `rough-ground` + care | "Rock steps" / "A dog may need a hand by the waterfall." |
| Exposed ledge or drop | `drops` + care | "Exposed ledge" / "Short and unfenced: short lead." |
| Long or steep climb | `steepness` | "Steep climb" / "Steady 700 m up through forest." |
| Water: some, or none | `water` | "No water" / "Bring all your dog needs." |
| Shade: lots, some, little | `shade` (or `heat` when little shade and hot) | "Some shade" / "About 40% of the walk." |
| Hut, café, inn on the way | `rifugio` | "Rifugio Vandelli" / "By the lake; closed until 20 June 2027." |
| Cows, sheep, guard dogs | `livestock` + care | "Cows grazing" / "Summer pastures: lead on near the herd." |
| Swimming spot | `swim` | "Lake to paddle in" / "Shallow shore at the far end." |
| Lift needed or optional | `cable-car` | "Chairlift" / "Optional ride up from the village." |
| Snow, ice, winter use | `snow` | "Winter walk" / "Prepared path, kept clear in winter." |
| Wildlife, ticks, plants | `wildlife` / `plants` | "Ground-nesting birds" / "Lead on from April to July." |
| Views or peaks named in the facts | `peaks` | "Views" / "Odle peaks across the valley." |

- Dog rules only when they **restrict**: never "Dogs allowed", never
  "No rule found". An off-path ban isn't a walk ban.
- Order: rules first, then care rows, then water and shade, then huts and
  the rest.
- No row repeats the summary.

## Start (only when it helps)

Add `start` when `startLabel` is long (over about 60 characters), opens with
"Start here", or packs several facts into one line. Split it into:

- `place`: the name a reader looks for, e.g. "Plan d’eau car park" or
  "Rifugio Auronzo". If the only words are "by the former Albergo Cristallo",
  write "Former Albergo Cristallo".
- `lines`: labelled facts from the label: `Where`, `Parking`, `Bus`, `Train`,
  `Note`.

Leave `start` out when the label is already a short place name.

## Signs (only when the directions name them)

Never invent a sign, and never say what one looks like: the facts name signs,
they don't describe them. A sign appears in one of two places.

**`signs`, at the top**, is `{ "kind": "signpost" | "waymark" | "board", "text" }`.
Add it only when the walk has no `trailNumbers` and the named signs hold
**from the very start** (a named loop whose boards begin at the car park).
The text says in words what the thing is: "Signposts for Lac du Crachet",
"Yellow-and-red painted marks", "Signs for the Heimatweg". It shows as a plain
chip. Don't set `confirmed`: only a walker's photo or our own check does that.

**`follow`, on a step**, is for signs that start partway: the step is
`{ "text": "…", "follow": "Signposts for Monte Fubia – San Michele" }` and
the page prints "From here, follow …" above that step.

A landmark ("keep the lake on your right", "stay on the dirt road") is not a
sign: put it in the step's sentence. With no sign named, write none: the page
says plainly that the signs aren't recorded yet.

## Steps (when `stepsNeeded` is true)

Write `steps` from `directions` only: a shortening of the walk's sourced
directions, never new directions. Everything else in the facts (desc, tips)
is for the summary and rows, not the steps.

- 3–8 steps in walking order. Each is one turn or stretch: one or two short
  sentences, at most about 200 characters (the build refuses over 260).
- Don't repeat the start: step one of the card is already the start place.
  Begin at the first move away from it.
- Keep **every** turn in `directions.keyTurns`: every left and right, every
  place it names, every "not the path to …". Dropping a turn is the worst
  mistake; merge checks it.
- Keep place names exactly as written (accents and all). Add no place, no
  sign, no distance, no time and no "no …" / "not …" claim that the
  directions don't make. Merge refuses a step naming a place the directions
  don't name.
- Keep cautions that are in the directions ("the stream may need crossing
  after rain") in the step where they happen.
- Plain verbs: "Take", "Cross", "Keep left", "Go down". No "ORMA", no
  source names, no "according to".
- When `stepsNeeded` is false, leave `steps` out.

## Italian

Every sentence you write (summary, row titles and texts, start place, labels
and lines, sign text, every step and every `follow`) needs its Italian in the batch's `it` map:
`{ "English sentence": "Frase italiana" }`. Use natural Italian, the
informal "tu", and the same words the site uses: "guinzaglio",
"museruola", "ombra", "acqua", "rifugio", "ripido". Keep the names of places,
paths and signs as they are, except where the place has a usual Italian name.

## Batch file

```json
{
  "trails": {
    "<id>": { "summary": "…", "rows": [ … ], "start": { … }, "signs": { … } }
  },
  "it": { "English": "Italiano" }
}
```

Check it with `node scripts/trail-about-draft.js --merge batch.json --check`
(nothing is written) and fix every problem it lists. Merge it with
`--merge batch.json` (add `--replace` to redo a walk already written). Then
run the two commands it prints.

# Instagram carousels: where each claim comes from

Checked on 25 December 2026. Read this before changing or posting a slide, and
recheck the numbers on the day of posting.

The slides to post are in `welcome-to-orma/final-six-card/export/`,
`how-orma-works/export/` and `how-orma-assesses-a-trail/export/`. The older
drafts in `welcome-to-orma/export/`, `welcome-to-orma/revised-six-card/` and
`agreed-carousel.html` still say "150+", show the founder's
picture and name, and use the old logo and colours. They are not for posting.

The founder is not named or pictured on any slide (owner, 25 December 2026).
ORMA is not spelled out as an acronym (owner, 25 December 2026).
The logo and colours come from `images/brand/` and `styles.css` through
`orma_slides.py`.

## Welcome to ORMA

| Slide | Claim | Source |
|---|---|---|
| 1, 3 | Freddy, a terrier cross, set the pace; from whirlwind to careful old dog | `about.html`, Our story ("Learning to match my stride to his") |
| 2 | Born in the Dolomites; the Tre Cime in the logo | `about.html`, Our story |
| 4 | The route adapts to the dog, the ground matters more with age | `about.html`, Our story; `how-scoring-works.html`, rules on drops, steepness and descents |
| 5 | Orma means a footprint, a trace | `about.html`, definition |
| 6 | More than 4,600 verified dog walks | 4,659 walks in `data/regions/*-trails.js` that `trust/evidence-v1.js` calls `route-audited`, each with a verified graduation record (4,696 walks in all) |
| 6 | Across the Alps and beyond | The same files: Italy, France, Switzerland, Austria and Germany, with Liguria, Provence and the Apennines |
| 6 | Find walks that fit your dog, not just your destination | Lead line chosen by the owner, 25 December 2026 |

## How ORMA works

| Slide | Claim | Source |
|---|---|---|
| 1 | Same trail, two dogs, two different days | `how-scoring-works.html`, Step 3 ("Same trail, two dogs, two scores") |
| 2 | Fitness, age, health and build go into every match | `how-scoring-works.html`, Step 2; `dog-wizard.js` |
| 3 | Steep ground, drops and scree set the level, the same for every dog | `trail-level.js`; `how-scoring-works.html`, Step 1 |
| 3 | Trail level: Moderate, on the photo | Mittlerer Rundweg am Karer See (`osm-19974724`), Moderate in `trail-level.js` |
| 4 | A match percentage and the cautions behind it | `how-scoring-works.html`, Step 3 and "Every rule and what it costs" |
| 5 | A route not fully checked is held back | Held at 80 in `scoring/recommendation-v1.js` |
| 5 | A blank answer never counts for or against a trail | `how-scoring-works.html`, Step 2 |
| 5 | A guide, not a guarantee; choose the gentler trail | `how-scoring-works.html` |
| 6 | Compare distance, climb, shade, water and match | `compare-page.js` |
| 6 | Lago di Carezza Loop: 1.5 km, 21 m climb, 60% shade, water mapped | `lago-carezza` in `data/regions/dolomites-trails.js` |

## How ORMA assesses a trail

| Slide | Claim | Source |
|---|---|---|
| 1, 2 | What we record: surface, drops, hazards, shade, water, heat, dog rules | `how-scoring-works.html`, Step 1 |
| 3 | Easy, Moderate or Demanding, set by the ground alone | `trail-level.js`; `how-scoring-works.html`, Step 1 |
| 4 | Age, joints and a thick coat change the score; what each demand takes off | `how-scoring-works.html`, Step 2 and "Every rule and what it costs" |
| 5 | No match above 80% until path, drops, ground and dog rules are checked | `CRITICAL_CATEGORIES` in `scoring/recommendation-v1.js` |
| 6 | Verified means checked against recorded sources, not walked | `VERIFICATION.md`, Trail tiers; `verified.sources` on each walk |
| 6 | Reviewed, Imported; a guide, not a guarantee | `how-scoring-works.html`, How well we know the trail |

Verified does **not** mean walked. No walk in the data is recorded as walked by
ORMA, so no slide may say so.

Slide 6 says "recorded sources", not "official sources" as
`how-scoring-works.html` does: at least 122 of the 4,659 verified walks link to
nothing beyond OpenStreetMap.

The pictures of the site on slides 2 to 5 come from the live pages through
`how-orma-assesses-a-trail/make_ui_captures.js`.

## Photos

| Slide | Photo | Rights |
|---|---|---|
| Welcome 2 | Tre Cime, `source/IMG_5252.jpg` | Founder's own source file; photographer not recorded, to confirm |
| Welcome 3 | Freddy, `images/about/freddy.jpg` | On the site's About page; photographer not recorded, to confirm |
| Welcome 6 | Lago di Carezza, `images/lago-di-carezza.webp` | ORMA-owned, `data/trail-image-overrides.json`, `lago-carezza` |
| How it works 3 | Lago di Carezza from above | ORMA-owned, `data/trail-image-overrides.json`, `osm-19974724` |
| How it works 6 | Lago di Carezza | ORMA-owned, `data/trail-image-overrides.json`, `lago-carezza` |

How it works 3 used a photo of Lac Vert by Mangatome (CC BY-SA 3.0) with no
credit and the label Moderate, though ORMA rates that walk Easy.

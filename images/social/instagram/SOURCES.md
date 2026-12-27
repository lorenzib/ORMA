# Instagram posts: where each claim comes from

Checked on 27 December 2026. Read this before changing or posting a slide, and
recheck the numbers on the day of posting.

The slides to post are in `welcome-to-orma/final-six-card/export/`,
`how-orma-works/export/` and `how-orma-assesses-a-trail/export/`. The older
drafts in `welcome-to-orma/export/`, `welcome-to-orma/revised-six-card/` and
`agreed-carousel.html` still say "150+", show the founder's
picture and name, and use the old logo and colours. They are not for posting.

The founder is not named or pictured on any slide (owner, 25 December 2026).
The welcome carousel has five slides: the story of Freddy is left to the About
page (owner, 27 December 2026).
ORMA is not spelled out as an acronym (owner, 25 December 2026).
The logo and colours come from `images/brand/` and `styles.css` through
`orma_slides.py`.

## Coming soon (story)

Three vertical frames in `coming-soon-story/export/`, to go out before the
carousels. The copy says "coming soon", never "opening", and names no date
(owner, 27 December 2026).

| Frame | Claim | Source |
|---|---|---|
| 2 | Find walks that fit your dog, not just your destination | Lead line chosen by the owner, 25 December 2026 |
| 2 | Matched to fitness, age, health and build | `how-scoring-works.html`, Step 2 |
| 3 | More than 5,000 verified dog walks in five countries | See Welcome to ORMA, slide 5 |
| 3 | @app.orma | The Instagram link in the site's footer |

## Welcome to ORMA

| Slide | Claim | Source |
|---|---|---|
| 1 | Walks matched to fitness, age, health and build | `how-scoring-works.html`, Step 2 |
| 2 | Born in the Dolomites; the Tre Cime in the logo | `about.html`, Our story |
| 3 | Plan the walk around the dog; age changes what suits them | `about.html`, Our story; `how-scoring-works.html`, rules on drops, steepness and descents |
| 4 | Orma means footprint; the paw in the logo | `about.html`, definition; `images/brand/` |
| 5 | More than 5,000 verified dog walks | 5,183 walks in `data/regions/*-trails.js` that `trust/evidence-v1.js` calls `route-audited`, each with a verified graduation record (5,220 walks in all) |
| 5 | Italy, France, Switzerland, Austria and Germany | The same files: verified walks in each country |
| 5 | Find walks that fit your dog, not just your destination | Lead line chosen by the owner, 25 December 2026 |

## How ORMA works

| Slide | Claim | Source |
|---|---|---|
| 1 | Three steps from profile to trail | `how-scoring-works.html` |
| 2 | Fitness, age, health and build go into every match | `how-scoring-works.html`, Step 2; `dog-wizard.js` |
| 3 | The ground sets the level, the same for every dog | `trail-level.js`; `how-scoring-works.html`, Step 1 |
| 3 | Trail level: Moderate, on the photo | Mittlerer Rundweg am Karer See (`osm-19974724`), Moderate in `trail-level.js` |
| 4 | A match percentage, its cautions and what lowered it; 85% or more is a strong option | `how-scoring-works.html`, Step 3 and "Every rule and what it costs" |
| 5 | A route missing a key check stays at 80% or below | Held at 80 in `scoring/recommendation-v1.js` |
| 5 | A blank answer never counts for or against a trail | `how-scoring-works.html`, Step 2 |
| 5 | A guide, not a guarantee; choose the gentler trail | `how-scoring-works.html` |
| 6 | Compare distance, climb, shade, water and match | `compare-page.js` |
| 6 | Lago di Carezza Loop: 1.5 km, 21 m climb, 60% shade, water mapped | `lago-carezza` in `data/regions/dolomites-trails.js` |

## How ORMA assesses a trail

| Slide | Claim | Source |
|---|---|---|
| 1, 2 | What we record: surface, drops, hazards, shade, water, heat, dog rules | `how-scoring-works.html`, Step 1 |
| 3 | Easy, Moderate or Demanding, set by the ground alone | `trail-level.js`; `how-scoring-works.html`, Step 1 |
| 4 | 18 km and 1,200 m for high fitness, 5 km and 250 m for low; age, health and build can lower them | `how-scoring-works.html`, Step 2 |
| 5 | No match above 80% until path, drops, ground and dog rules are checked | `CRITICAL_CATEGORIES` in `scoring/recommendation-v1.js` |
| 6 | Verified means checked against recorded sources, not walked | `VERIFICATION.md`, Trail tiers; `verified.sources` on each walk |
| 6 | Reviewed, Imported; a guide, not a guarantee | `how-scoring-works.html`, How well we know the trail |

Verified does **not** mean walked. No walk in the data is recorded as walked by
ORMA, so no slide may say so.

Slide 6 says "recorded sources", not "official sources" as
`how-scoring-works.html` does: at least 242 of the 5,183 verified walks link to
nothing beyond OpenStreetMap.

The pictures of the site on slides 2 to 5 come from the live pages through
`how-orma-assesses-a-trail/make_ui_captures.js`.

## Photos

| Slide | Photo | Rights |
|---|---|---|
| Story 1 | Lago di Carezza from the meadows | ORMA-owned, `data/trail-image-overrides.json`, `osm-19974725` |
| Story 2 | The track at Prato Piazza | ORMA-owned, `data/trail-image-overrides.json`, `prato-piazza` |
| Welcome 2 | Tre Cime, `source/IMG_5252.jpg` | Founder's own source file; photographer not recorded, to confirm |
| Welcome 5 | Lago di Carezza, `images/lago-di-carezza.webp` | ORMA-owned, `data/trail-image-overrides.json`, `lago-carezza` |
| How it works 3 | Lago di Carezza from above | ORMA-owned, `data/trail-image-overrides.json`, `osm-19974724` |
| How it works 6 | Lago di Carezza | ORMA-owned, `data/trail-image-overrides.json`, `lago-carezza` |

How it works 3 used a photo of Lac Vert by Mangatome (CC BY-SA 3.0) with no
credit and the label Moderate, though ORMA rates that walk Easy.

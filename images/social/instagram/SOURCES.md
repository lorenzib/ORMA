# Instagram carousels: where each claim comes from

Checked on 25 December 2026. Read this before changing or posting a slide, and
recheck the numbers on the day of posting.

The welcome carousel has two versions, until one is chosen: with the founder's
picture in `final-six-card/export/`, and without it in
`final-six-card/export-without-founder/`.

The slides to post are in `welcome-to-orma/final-six-card/export/`,
`how-orma-works/export/` and `how-orma-assesses-a-trail/export/`. The older
drafts in `welcome-to-orma/export/`, `welcome-to-orma/revised-six-card/` and
`agreed-carousel.html` still say "150+" and are not for posting.

## Welcome to ORMA

| Slide | Claim | Source |
|---|---|---|
| 1 | The personalised trail guide for dogs and their humans | Site footer, `about.html` |
| 2 | Born in the Dolomites, Tre Cime, "shaped my life and inspired our mission" | `about.html`, Our story |
| 3 | Growing up hiking with Freddy, a terrier cross | `about.html`, Our story ("terrier mix") |
| 4 | The route must adapt to the dog; knowing the terrain first | `about.html`, Our story |
| 5 | Orma means a footprint or trace | `about.html`, definition |
| 5 | Optimised Route Mapping for All dogs | **No source in the repository.** The founder's own wording, to confirm |
| 6 | More than 4,600 verified dog walks | 4,659 walks in `data/regions/*-trails.js` that `trust/evidence-v1.js` calls `route-audited`, each with a verified graduation record (4,696 walks in all) |
| 6 | A walk is never just a walk | `about.html`, Our story |

## How ORMA works

| Slide | Claim | Source |
|---|---|---|
| 1 | A trail match built around your dog | `how-scoring-works.html`, Two scores |
| 2 | Fitness, age, health and build shape every match | `how-scoring-works.html`, Step 2; `dog-wizard.js` |
| 3 | Terrain, exposure and hazards set the level, the same for every dog | `trail-level.js`; `how-scoring-works.html`, Step 1 |
| 3 | Trail level: Moderate, on the photo | Mittlerer Rundweg am Karer See (`osm-19974724`), Moderate in `trail-level.js` |
| 4 | A match percentage and the cautions behind it; nothing hidden | `how-scoring-works.html`, Step 3 and "Every rule and what it costs" |
| 5 | Imported or incomplete routes are capped | Held at 80 in `scoring/recommendation-v1.js` |
| 5 | A blank answer never counts for or against a trail | `how-scoring-works.html`, Step 2 |
| 6 | Search, collections, compare | `browse-trails.html`, `collections.html`, `compare-page.js` |
| 6 | Lago di Carezza Loop: 1.5 km, 21 m climb, 60% shade, water mapped | `lago-carezza` in `data/regions/dolomites-trails.js` |

## How ORMA assesses a trail

| Slide | Claim | Source |
|---|---|---|
| 1, 2 | What we record about a route | `how-scoring-works.html`, Step 1 |
| 3 | Easy, Moderate or Demanding, set by the ground alone | `trail-level.js`; `how-scoring-works.html`, Step 1 |
| 4 | Fitness, age, health and build; what each demand takes off | `how-scoring-works.html`, Steps 2 and 3 |
| 5 | Held at 80% until path, drops, ground and dog rules are checked | `CRITICAL_CATEGORIES` in `scoring/recommendation-v1.js` |
| 6 | Verified means checked against recorded sources | `VERIFICATION.md`, Trail tiers; `verified.sources` on each walk |
| 6 | Reviewed, Imported | `how-scoring-works.html`, How well we know the trail |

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
| Welcome 3 | Founder and dog, `source/IMG_9626.jpg` | As above |
| Welcome 6 | Founder and dog, `source/IMG_7747.jpg` | As above |
| Welcome 3, without the founder | Freddy, `images/about/freddy.jpg` | On the site's About page; photographer not recorded, to confirm |
| Welcome 6, without the founder | Lago di Carezza, `images/lago-di-carezza.webp` | ORMA-owned, `data/trail-image-overrides.json`, `lago-carezza` |
| How it works 3 | Lago di Carezza from above | ORMA-owned, `data/trail-image-overrides.json`, `osm-19974724` |
| How it works 6 | Lago di Carezza | ORMA-owned, `data/trail-image-overrides.json`, `lago-carezza` |

How it works 3 used a photo of Lac Vert by Mangatome (CC BY-SA 3.0) with no
credit and the label Moderate, though ORMA rates that walk Easy.

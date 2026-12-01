# Scouting queue

Pools waiting to be screened. A run takes the **first row with status `queued`**, and changes its status on the run's branch.

Laptop sessions should claim here too, by changing the status, so a pool is never screened twice. The backoffice scouting lane (`orma-new-trail-intake.yml`, Monday to Saturday) screens `queued` rows too, a few tours a run, and skips every other status and every publisher in the claimed list below. Adding a new source is an owner call: don't add rows yourself.

**Candidates file:** `pools/oa-official-candidates.tsv`, from the 19 Nov survey (`pools/survey-north-italy.md`).

**Box:** the optional `minLat,minLon,maxLat,maxLon` passed to `tools/make_pool.py`.

| # | Pool (publisher in the candidates file) | Region | Box | Notes | Status |
|---|---|---|---|---|---|
| 1 | CANAVESE VILLAGE | piedmont | | 60 tours. The Orco and Soana walks are mostly inside Gran Paradiso NP, where dogs are allowed only in valley areas and on listed paths in season: check the PNGP list, and hold anything off it. Valchiusella and the morainic hills are outside the park. | done 21 Nov (laptop session 4be75098): 8 of 60 pass; 3 built in lorenzib/ORMA#1570, 5 are owner calls |
| 2 | Oasi Zegna | piedmont | | 29 tours, Biella. Check the publisher is the Zegna oasis or the Trivero commune tourist office, and whether it counts as official. If not, write it up as an owner call and stop. | owner call: publisher is EZ Real Estate SPA (Zegna group), not official; see side notes screen-zegna |
| 3 | VISITPIEMONTE. REGIONAL MARKETING AND PROMOTION | piedmont | 44.0,6.6,44.75,7.75 | Cuneo and Pinerolo valleys only (151 rows). Mostly one-way stages, so screen them as there and back. Likely the same data as piemonteoutdoor.it (Valsesia, already used): dedupe by line. | done 21 Nov (laptop session 4be75098): 0 of 151 pass; owner calls in side notes screen-visitpiemonte |
| 4 | Turismo Valle Camonica TCV | lombardy | | 16 tours, mostly steep. Adamello park: dogs on a lead. | screened 21 Nov (laptop session): Val Brandet built; Rifugio Bozzi and Val Malza held for the Stelvio seasonal dog rule (owner call) |
| 5 | RivierALP | liguria | | 26 tours, Imperia hinterland (Triora, Bajardo). Liguria has no region file: screen only, and list "needs the Liguria region" in the findings. | done 30 Nov (laptop session 75de909d): 0 of 26; every stage is over 15.5 km or 810 m once doubled |
| 6 | be active LIGURIA | liguria | | 31 tours, the Alta Via dei Monti Liguri stages (one way, road passes at the ends). Expect few to pass. Screen only. | done 28 Nov (laptop session 4be75098): 2 of 31 pass; Tappa 08 built in this PR, Tappa 13 held (photo, owner 28 Nov) |
| 7 | CAI SAMPIERDARENA | liguria | | 25 tours, low Genoa hills; picked for the winter quota (owner, 28 Nov). Check the publisher (a CAI section) and the Genoa commune dog rules. | claimed 28 Nov by laptop session 4be75098 |
| 8 | VISITPIEMONTE. REGIONAL MARKETING AND PROMOTION | piedmont | not 44.0,6.6,44.75,7.75 | The rest of Piedmont, outside row 3's Cuneo/Pinerolo box (399 tours, 229 within the published size limits). Owner, 30 Nov: "Yes, add it", as the backoffice lane's first pool. Row 3 passed 0 of 151, mostly one-way stages: screen stages there and back (owner, 28 Nov). Dedupe against: Turismo Torino e Provincia; Val Susa Outdoor. | claimed by backoffice lane 30 Nov (orma-new-trail-intake.yml) |
| 9 | Consorzio turistico Gressoney Monterosa | aosta | | Lys valley (Gressoney-Saint-Jean, Gressoney-La-Trinité, Gaby). 20 tours from the 1 Dec Aosta Valley survey of Outdooractive; about 9 fit the size limits once one-way walks are doubled, the rest climb to summits and huts. The publisher is the valley's tourist consortium: confirm it on one page. Owner, 1 Dec: "queue the next pool for the backoffice lane". | claimed by backoffice lane 1 Dec (orma-new-trail-intake.yml) |
| 10 | Pila Aosta Valley | aosta | | Pila above Aosta (Gressan, Charvensod). 11 tours from the 1 Dec Aosta Valley survey of Outdooractive. The publisher is the Pila resort company, which the owner counted as official on 1 Dec. Walks that start from a chairlift top (Chamolé) stay held under the lift-start rule; the Cammino Balteo and Via Francigena stages are screened as there-and-back. Owner, 1 Dec: "queue Pila Aosta Valley too". | claimed by backoffice lane 1 Dec (orma-new-trail-intake.yml) |
| 11 | Fondazione Mazzola - Sentieri per tutti | aosta | | Accessible "trails for everyone" across the Aosta Valley (Cogne, Valsavarenche, Rhêmes, Courmayeur, Ayas, Gressoney, Champorcher). 23 tours from the 1 Dec Aosta Valley survey of Outdooractive; most are short (under 1.5 km) and stay out unless doubled as there-and-back. The publisher is a private foundation, which the owner counted as official on 1 Dec. Gran Paradiso National Park and Mont Avic park walks hold for the park dog ban; dedupe Gaby and Gover against Gressoney (row 9). Dedupe against: Consorzio turistico Gressoney Monterosa. Owner, 1 Dec: "queue Fondazione Mazzola too". | claimed by backoffice lane 1 Dec (orma-new-trail-intake.yml) |

## Claimed by laptop sessions (don't screen)
- UM.PASUBIO (Veneto): batch 1 in lorenzib/ORMA#1554. Folds and photo holds are still to re-run.
- in-Lombardia mountains, Visitlakeiseo, Comunità Montana Parco Alto Garda Bresciano: session ebfbc1a1.
- Turismo Torino e Provincia, Val Susa Outdoor: session 4be75098.
- Hautes-Alpes Geotrek (CD05 aggregator, alpesrando.net), then Isère and Savoie/Haute-Savoie Geotrek boards: the French Alps scout session (30 Nov). OT-Hautes-Vallées screened 30 Nov: 5 built in the batch `hautes-vallees-1`, 8 photo-only holds.

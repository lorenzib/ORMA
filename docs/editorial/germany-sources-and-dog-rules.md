# Germany (Bavarian Alps): walk sources and dog rules

Research note, 4 December 2026. Scope: the Bavarian Alpine edge, starting
with the four pools the owner put in scope on 4 December 2026 ("Yes, Bavarian
Alps"): queue rows 13 (Alpenregion Tegernsee Schliersee), 72 (Naturpark
Ammergauer Alpen), 82 (Tourist Info Aschau im Chiemgau) and 94 (Zugspitz
Region).

**Owner's decision, 4 December 2026:** the German dog standard in section 3
is approved, with two changes to the draft, and the region name "Bavarian
Alps" / "Alpi Bavaresi" is approved. As for the Austrian standard (27 October
2026, #1106), the owner's answers are recorded in section 3:

- (a) commune lead rules: "Just say 'lead'". A commune lead rule is written as
  a plain lead line for every dog, as for Tyrol, with no split by dog size;
- (b) default: "Lead on all walks". Every Bavarian walk carries a whole-walk
  lead line, as Austria's default does, and keeps the hunting-law warning;
- (c) unread reserve decrees: walks entering Geigelstein, Schachen und Reintal,
  Murnauer Moos, Ettaler Weidmoos or Arnspitze stay held until that reserve's
  Verordnung has been read.

The homepage features pause Germany, as they pause Austria, Switzerland and
France: Bavarian collections stay on the Collections page.

## 1. Walk sources

The four pools publish on Outdooractive. The publisher is the one named under
"Verantwortlich für diesen Inhalt", with the verified-partner badge. The
treatment is the same as for the North Tyrol boards
(`austria-sources-and-dog-rules.md`):

- Cite the figures as facts (Strecke, Dauer, Aufstieg, Abstieg), with a link to
  the page.
- Draw ORMA's own line on OSM ways along the page's JSON-LD line with
  `build-board-line.js`, and never store the board's line.
- Copy no text or photos.
- Confirm on one page that each publisher is the official board (a
  Tourismusverband, a commune's tourist office, the Naturpark association)
  before screening.

**Reference layers (open data, LfU Bayern).** These are used for the
protected-area check, not as walk sources:

- **WFS:** `https://www.lfu.bayern.de/gdi/wfs/natur/schutzgebiete`
  - Type names: `natur_wfsschutzgebiete:naturschutzgebiet`,
    `:landschaftsschutzgebiet`, `:nationalpark`,
    `:fauna_flora_habitat_gebiet` and `:vogelschutzgebiet`.
  - Use `OUTPUTFORMAT=GEOJSON`.
  - The native CRS is EPSG:25832. With `SRSNAME=urn:ogc:def:crs:EPSG::4326`,
    the BBOX is given lat,lon, but the coordinates come back lon,lat.
  - The whole Alpine edge (BBOX 47.3,10.0,47.9,13.1) returns all 85
    Naturschutzgebiete in one request of about 1.6 MB.
  - Do not use `PROPERTYNAME`: the response is then invalid JSON.
  - Recommended use: download each layer once per batch and test the line's
    points locally.
- **WMS GetFeatureInfo:** `https://www.lfu.bayern.de/gdi/wms/natur/schutzgebiete`
  - Version 1.3.0, `CRS=EPSG:4326` (BBOX lat,lon),
    `INFO_FORMAT=application/geo%2Bjson`.
  - Each request answers in about 0.25 s with no geometry. This suits a live
    check of a single point.
- **BfN** (`geodienste.bfn.de/ogc/wms|wfs/schutzgebiet`): the WMS identify
  works, but a WFS GetFeature with geometry returns HTTP 400. Use the LfU
  services instead; the BfN copy is derived from the state data.
- **Natura 2000:** the EEA service the scouts already use (`n2000.py`) covers
  Germany as well.

## 2. Dog rules

The Italian national ordinance does not apply in Germany, and neither do the
Austrian Land laws. Germany has no federal leash law, and Bavaria has **no
general state leash law and no statewide breeding-season leash rule**. Lead
rules come from:

- the communes, by Verordnung under LStVG Art. 18;
- the communes, by Satzung under GO Art. 24, for dog bans on named land;
- protected-area Verordnungen;
- the hunting law.

Sources were read on 4 December 2026. Some ordinances are scans that were read
by OCR, so check the exact wording against the original before quoting it on a
walk page.

### State law

- **LStVG Art. 18 Abs. 1** (https://www.gesetze-bayern.de/Content/Document/BayLStVG-18).
  - A commune may restrict free running of *large dogs and Kampfhunde* "in
    öffentlichen Anlagen sowie auf öffentlichen Wegen, Straßen oder Plätzen",
    by Verordnung.
  - The usual definition of a large dog in these Verordnungen is a shoulder
    height of at least 50 cm, plus listed breeds.
  - The law names no built-up-area limit. However, the VGH München
    (25.01.2022, 10 N 20.1227) holds that a lead rule for the whole commune
    territory is normally disproportionate.
  - Abs. 2 covers orders against a single dog.
- **GO Art. 24 Abs. 1 Nr. 1:** commune Satzungen that keep dogs off named
  land, such as bathing areas, playgrounds, cemeteries, ski runs and Loipen.
- **BayNatSchG Art. 26–33 and BayWaldG Art. 13:** the general right of
  access to open country and forest. Neither contains a dog rule.
  - BayNatSchG Art. 31 lets the nature authorities restrict access by
    Verordnung. This is the legal basis for the protected-area rules below.
- **BayJG** (https://www.gesetze-bayern.de/Content/Document/BayJG-42):
  - Art. 42 Abs. 1 Nr. 2: a hunting warden may kill a dog that is visibly
    chasing game in a hunting ground ("wildernde Hunde").
  - Art. 56 Abs. 2 Nr. 9: it is an offence to let a dog run free
    unsupervised in a hunting ground.
  - Together these are a duty to keep the dog under control. They are not a
    lead order.
- **Wildschutzgebiete (BayJG Art. 21):** designated by Verordnung of the
  lower hunting authority. The usual measure is a winter ban on entry for
  everyone: for red deer 1 November–30 April, for chamois 1 November–31 March.
  The authority may add a lead rule.
  - The Bek. StMELF of 10.04.1987 is the guideline
    (https://www.gesetze-bayern.de/Content/Document/BayVwV97448/true).
  - No order was found yet for the districts of Garmisch-Partenkirchen,
    Miesbach or Rosenheim.
- **DAV Wald-Wild-Schongebiete are voluntary.** The DAV asks people to stay out
  of them from about mid-December to April. This is a request, not law, and it
  never holds a walk.

### Protected areas in the four pools

| Area (LfU id) | Dog rule | Source |
|---|---|---|
| NSG **Ammergebirge** (NSG-00274.01, 28,863 ha; Ettal, Graswang, Linderhof, Unterammergau, Oberammergau and Garmisch mountainsides) | **No dog may run free anywhere in the reserve, all year** (§ 4 Abs. 2 Nr. 8; hunting dogs on a lawful hunt excepted). There is no seasonal ban. A Wegegebot applies only where the authority marks it. | VO of 19.06.1986 (GVBl. S. 163), amended 08.03.2001: https://www.gesetze-bayern.de/Content/Document/BAY_791_3_150_U/true |
| NSG **Geigelstein** (NSG-00384.01; Sachrang, Aschau) | Dogs may not run free (**lead**). **No entry 1 December–31 May** in the zone with the access rule (the Roßalm ski route is excepted); a Wegegebot applies the rest of the year. | Management plan (LfU) and the LRA Rosenheim/Traunstein leaflet. **The VO text itself has not been read yet**; read it before the first Aschau batch. |
| NSG **Karwendel und Karwendelvorgebirge** (NSG-00171.01; Mittenwald, Krün, Wallgau) | **No dog provision** in the VO of 29.12.1982. | LRA Bad Tölz copy. Later amendments not yet checked. |
| NSG **Schachen und Reintal**, **Murnauer Moos**, **Ettaler Weidmoos**, **Arnspitze** | **Not read yet.** Bavarian reserve Verordnungen of the 1980s usually ban dogs running free, which means a lead. | Read each VO before building a walk that enters it; until then the walk is held (owner, 4 December 2026). |
| Tegernsee, Schliersee, Spitzingsee, Rotwand | **No NSG.** These are Landschaftsschutzgebiete. The Landkreis Miesbach LSG drafts of November 2025 contain no dog rule. | LfU WFS; landkreis-miesbach.de |
| Schloss Linderhof park (inside NSG Ammergebirge) | Dogs on a lead of at most 2 m. | Bayerische Schlösserverwaltung, park rules |

### Communes in the four pools

Each "large dogs" rule below means dogs of at least 50 cm at the shoulder, or
of a listed breed, plus Kampfhunde. Unless the row says otherwise, small dogs
are not covered by the ordinance itself. On the walk page ORMA writes every
such rule as a plain lead line for every dog (owner, 4 December 2026).

| Commune | Rule found | Source |
|---|---|---|
| Tegernsee | No lead Verordnung. **All dogs banned** from the Point: its sports ground, bathing area, green areas, the footpath from the car park, and **both lakeshore paths** (Satzung 2002). **All dogs on a lead** on the Rottach-Dammweg (Satzung 2011). | stadt.tegernsee.de, Satzungen |
| Rottach-Egern | **Large dogs on a lead (max. 1.20 m) on all public paths in the whole commune** (HVO 28.02.2025). All dogs banned from the bathing areas, playgrounds, cemeteries, ski runs and Loipen. All dogs banned from the Schorn bathing lawns **1 May–30 September, including the path through them**. | gemeinde.rottach-egern.de |
| Bad Wiessee | **All dogs on a lead** at Lindenplatz and on the whole Seepromenade. Dogs banned from the Kurpark Abwinkl, the Freibad lawn, playgrounds, ski runs and Loipen (Satzung 13.04.2005). No large-dog Verordnung found. | gemeinde.bad-wiessee.de |
| Gmund a. Tegernsee | **Large dogs on a lead (max. 1.20 m) in the whole commune** (HHV 29.09.2021). Dogs banned from the Seeglas, St. Quirin and Kaltenbrunn bathing lawns. **All dogs on a lead** on the paths left open at Seeglas (Satzung 2008). | gemeinde.gmund.de |
| Schliersee | **Large dogs on a lead on the streets and paths marked on the Verordnung's maps** (VO 15.04.2015); a muzzle may replace the lead. **No dog of any size may run free** in public parks, playgrounds or bathing places. The maps have not been read. | rathaus.schliersee.de |
| Oberammergau | Large dogs on a lead **all year on the paths along the Laine** (both banks) and on the **Altherrenweg 1 November–30 April**. Everywhere else, dogs must be kept within 1.5 m when meeting people or animals (VO 06.05.2021). | gemeinde-oberammergau.de |
| Unterammergau | **Large dogs on a lead (max. 3 m) on all public paths**, except a free-running zone in the valley outside the village shown on a plan (HundeV 08.07.2021). The plan's boundary has not been read. | gemeinde-unterammergau.de |
| Ettal | No dog Verordnung found. The NSG Ammergebirge lead rule covers most walks there. | gemeinde-ettal.de, Ortsrecht |
| Garmisch-Partenkirchen | Large dogs on a lead (max. 2 m) **inside built-up areas only**; these begin 100 m outside the settled area away from roads. Outside them, **Kampfhunde** must be on a lead, and large dogs too on the **Kramerplateauweg and Philosophenweg** (VO 04.08.2020). | markt.gapa.de |
| Grainau | **Large dogs on a lead (max. 3 m) on all public paths in the whole commune** (VO 17.07.2008; it expires about July 2028). | gemeinde-grainau.de |
| Aschau i. Chiemgau | No dog Verordnung found (only the dog-tax Satzung). The NSG Geigelstein applies around Sachrang. | gemeinde-aschau.de |

Not yet checked: Kreuth, Hausham, Fischbachau, Bayrischzell, Bad Kohlgrub,
Farchant, Oberau, Eschenlohe, Mittenwald, Krün and Wallgau; the Partnachklamm
rules (Garmisch). Check each commune before building a walk in it.

## 3. German dog standard (approved by the owner, 4 December 2026)

The owner's words, answering the draft's three questions: "Just say 'lead'";
"Lead on all walks"; and hold walks in reserves whose decree has not been read
until it has been read. State it in each PR.

The rule order is the Austrian one: the commune's own rule first, then the
protected area's, then the state law. On top of them, every walk carries the
default in point 1.

1. **Default: lead on all walks.** Every Bavarian walk says **"Keep your dog on
   a lead for the whole walk"**, with the "Dogs on a lead" chip, as Austria's
   default does. Germany has no state lead law to cite, so the line is ORMA's
   standard for the Bavarian Alps; where a commune or reserve rule applies, the
   walk names that rule as the reason.
   - The board-batch tool adds this line, and the hunting-law warning of
     point 6, to every walk whose start is nearest a `bavaria` locality, in
     English and Italian, unless the walk's notes already say so
     (`scripts/board-batch.js`, `REGION_DOG_DEFAULTS`).
2. **The commune's rule.** Each walk states the rule of every commune its
   line crosses, with the source:
   - a lead Verordnung (LStVG Art. 18);
   - a dog-ban Satzung (GO Art. 24) for the land the walk uses.

   **A commune lead rule is written as a plain lead line for every dog**, as
   for Tyrol: "Grainau requires dogs on a lead on all public paths", not "large
   dogs, 50 cm at the shoulder or more". The walk never splits by dog size or
   listed breed, and the lead chip stays for small dogs.

   A commune with nothing published gets no commune sentence; the default of
   point 1 still applies.
3. **Protected areas.** Check every point of the line against the LfU
   NSG/LSG/NP/FFH/SPA layers, and read the Verordnung of every
   Naturschutzgebiet the line enters.
   - Where it bans dogs running free (Ammergebirge, Geigelstein), the walk
     names the reserve's rule as the reason for the whole-walk lead line.
   - Where it bans dogs or bans entry on the route, hold the walk and flag it.
   - A seasonal entry ban on the route (Geigelstein, 1 December–31 May; a
     Wildschutzgebiet) does not hold the walk. Build it with the season as
     an entry in `data/road-seasons.json`, per the 2 December rule.
   - **A walk entering a reserve whose Verordnung has not been read stays held
     until it has been read.** On 4 December 2026 these are Geigelstein,
     Schachen und Reintal, Murnauer Moos, Ettaler Weidmoos and Arnspitze.
4. **Bans beside the path are not walk bans.** Bathing lawns, playgrounds,
   cemeteries, ski runs and Loipen are named in a sentence about that place.
   - A ban on the path itself (the Tegernsee Point lakeshore paths, the Schorn
     path in Rottach-Egern from May to September) is a walk ban, or a seasonal
     one.
5. **Map-based commune zones** (the Schliersee maps, the Unterammergau
   free-running plan): read the commune's map or plan before building a walk
   in that commune, because a map can also mark no-dog zones such as a
   lakeshore or a meadow (owner, 4 Dec 2026: "Read every map"). Where the map
   has not been read yet, hold the walk.
6. **Hunting law.** Every Bavarian walk carries one warning sentence: in
   hunting grounds a dog must be kept under control, and a dog chasing game may
   be shot (BayJG Art. 42 and 56). This is a warning beside the lead line, and
   it gives no chip of its own.
7. **Lifts and buses:** the operator's own rule, where it publishes one.

**Owner calls (answered 4 December 2026):**

- **(a) Large-dog rules:** "Just say 'lead'". The draft proposed writing the
  rule as it is, with no chip for small dogs; the owner chose a plain lead
  line for every dog, as for Tyrol.
- **(b) Blanket default:** "Lead on all walks". The draft proposed no blanket
  default; the owner chose a whole-walk lead line on every walk, like
  Austria's, with the hunting-law warning kept.
- **(c) Unread texts:** yes, walks in Geigelstein, Schachen und Reintal,
  Murnauer Moos, Ettaler Weidmoos and Arnspitze stay held until the reserve's
  Verordnung has been read.

## 4. What the catalogue needs for Germany

- **Region:** a new region `bavaria` ("Bavarian Alps" / "Alpi Bavaresi",
  approved by the owner on 4 December 2026; country DE) in
  `regions-config.js`. It has 27 localities in the Landkreise Miesbach,
  Garmisch-Partenkirchen and Rosenheim, and is wired through the filters,
  pages and labels as Switzerland was (#1239).
  - Extending `tyrol` would label the walks Austria everywhere: the filters,
    the breadcrumbs, the page subtitle and schema.org `addressCountry`. The
    country comes from the region.
  - Bavarian law is also not Tyrolean law.
- **Avalanche bulletin:** the EAWS micro-regions DE-BY-20 (Ammergauer Alpen
  Nord), DE-BY-30 (Werdenfelser Alpen), DE-BY-42 (Bayrische Voralpen Mitte)
  and DE-BY-51 (Chiemgauer Alpen West) cover the four pools.
  - Outlines: https://regions.avalanches.org/micro-regions/DE-BY_micro-regions.geojson.json
  - DE-BY-10, -40 and -50 were retired on 1 October 2021. They are still in
    the file with an `end_date`.
  - There is no Bavarian connector yet, so the walks get no avalanche line.
    That is the same as Switzerland and Carinthia today.
- **Hiking-route tiles:** `bavaria` is not in `scripts/build-hiking-routes.js`,
  so the map falls back to Waymarked Trails, as for Tyrol.
- **Slugs and Italian:** German names already slug and translate the same way
  as the Tyrol walks.

## Closures and communes read on 25 December 2026

**Closures (nobody may enter, with or without a dog).** Hold any walk whose
line enters one of these, or build it with its closed months in
`data/road-seasons.json`.

| Area | Closed | Source |
|---|---|---|
| Wildschutzgebiet Hohlenstein (Kreuth) | Dogs banned 1 December–31 March. Entry also banned from 12:00 to 08:00 | Order of 9 October 2017, map read |
| Dammweg (Kreuth) | Dogs banned all year | Satzung of 7 April 2005 |
| Schwarzenkopf (Spitzingsee) | All year | Order of 14 December 2016 |
| Rotwand area: Lempersberg, Benzingspitz, Jägerkamp, Maroldschneid | 1 December–14 July | The 2021 order expired on 14 July 2026; its renewal was a draft. Check before building |
| Klausgraben | 15 November–31 May | Read 25 December 2026 |
| Schatthalde (Wannenkopf, Bolsterlang/Obermaiselstein) | 1 November–30 April until 30 April 2028, then 15 December–30 April | oberallgaeu.org, amended 31 October 2025, map read |
| Raut-Alpe (Obermaiselstein) | 1 December–15 May | oberallgaeu.org |
| Ostertal (Obermaiselstein) | 1 November–15 May | oberallgaeu.org |
| Älpelesgrub (Bad Hindelang) | 1 November–15 May | oberallgaeu.org, 19 January 2021, map read |
| Mösle (Bad Hindelang) | 15 November–30 May | oberallgaeu.org, 6 October 2026, map read |
| Mitterhaus (Bad Hindelang) | 1 November–30 May | oberallgaeu.org, 27 December 2017, map read |
| Riederberg (Unterjoch, Bad Hindelang) | 1 November–15 May | oberallgaeu.org, 1 October 2021, map read |

**Reserves and the national park.**

- **Nationalpark Berchtesgaden:** dogs may not run free anywhere in the park
  (order of 16 February 1987, § 9 Abs. 4 Nr. 10; gesetze-bayern.de).
- **No dog clause:** NSG Östliche Chiemgauer Alpen (1954, with the 1976 and
  2002 amendments), NSG Allgäuer Hochalpen (1992) and NSG Hoher Ifen (1964).
- **Geigelstein:** the order has now been read: dogs may not run free, and the
  hatched area of Karte 3 is closed 1 December–31 May. Karte 3 itself has not
  been read, so walks there stay held.
- **NSG Aschau** (south-east of Ruhpolding): not read. Hold.

**Communes.**

| Commune | Rule found |
|---|---|
| Bayrischzell | Lead for large dogs on marked streets in the centre, Osterhofen and Geitau; plan read (9 December 2015) |
| Samerberg | Large dogs always on a lead of at most 3 m on public paths, roads and squares (28 April 2009, to about May 2029) |
| Brannenburg, Fischbachau, Oberaudorf, Bad Hindelang, Obermaiselstein, Ramsau bei Berchtesgaden | No dog lead order found |
| Ruhpolding | Lead in the public green areas and the Kurpark only |

## Communes read on 26 December 2026

| Commune | Rule found |
|---|---|
| Lenggries | Dogs of 20 kg or 40 cm and more on a lead of at most 1.2 m in built-up areas |
| Mittenwald | Large dogs on a lead in the built-up area, on the Barfußwanderweg at the Kranzberg, and within 50 m of the Lautersee, Ferchensee and Luttensee (14 April 2011) |
| Schliersee | Large dogs on a lead on the streets and paths marked on its plans; plans not read |
| Inzell | Dog tax order only; the Moor-Erlebnis-Pfad folder asks for a lead and for staying on the paths |
| Bad Feilnbach, Schneizlreuth | No dog lead order found |

The landscape reserve Lattengebirge (order of 1971) and the Miesbach landscape
reserve texts for the Spitzingsee and Schliersee have no dog clause.

## Communes read on 27 December 2026

| Commune | Rule found |
|---|---|
| Nußdorf am Inn | Large dogs on a lead of at most 3 m in the valley strip by the Inn marked on its map (21 March 2017, map supplement of 2025) |
| Samerberg | Large dogs on a lead of at most 3 m on all public ways |
| Bischofswiesen | Large dogs on a lead of at most 3 m in the built-up areas and on named paths; no walkers and no loose dogs on the Götschen ski runs while the lifts run (3 August 2018) |
| Frasdorf | Large dogs on a lead of at most 5 m on all public ways (the fines clause says 3 m); undated copy on frasdorf.de, in force for 20 years |
| Aschau im Chiemgau | No lead order found (dog tax only) |

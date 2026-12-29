# Austria: walk sources and dog rules

Research note, 27 October 2026. Scope: East Tyrol (Osttirol) first, then
Carinthia's Gailtal and Lesachtal. Nothing here changes a seal rule on its own.
The dog default at the end needs the owner's decision, and Austria itself is
was outside the planning catalogue scope until the charter's catalogue area
amendment of the same day.

**Owner's decision, 27 October 2026:** the Austrian dog standard in section 3
is approved as proposed, and the charter scope is amended to include East
Tyrol and Carinthia.

## 1. Walk sources

### Osttirol tourism board (osttirol.com) — usable

- **Publisher:** Tourismusverband Osttirol, Mühlgasse 11, 9900 Lienz (imprint).
  Operated by its subsidiary Osttirol Werbung GmbH.
- **List:** `https://www.osttirol.com/aktiv-outdoor/wandern/wanderwege` links
  298 walk pages (`/aktiv-outdoor/wandern/detail/<slug>`). 296 of them carry the
  "Das Wichtigste auf einen Blick" block. 235 of those give both a climb and a
  walking time.
- **Figures on each page:** Streckenlänge (distance), Höhenmeter Bergauf and
  Bergab (climb and descent), Gehzeit Gesamt (walking time), Schwierigkeit
  (Leicht, Mittel or Schwer), start, end, route type, best season, bus and
  parking. These are the board's own published figures, so they meet the
  climb-and-time rule.
- **Official line:** every walk page links a GPX file at
  `https://tirol.mapservices.eu/nefos_app/api/gpx/osttirol/de/generate/<id>`.
  It is the Land Tirol / CONTWISE maps platform, needs no key, and is the same
  link the page offers to anyone.
- **Licence:** the imprint says „Alle Inhalte und Bilder sind urheberrechtlich
  geschützt“ (all content and images are protected by copyright). It grants no
  reuse licence. We therefore:
  - cite the figures as facts, with a link to the page;
  - use the GPX only as a guide. `scripts/build-board-line.js` draws our line
    on OSM ways along it, and the board's line is never stored;
  - never copy board text or photos.

  This is the same treatment as the Italian boards.
- **Data quality traps:**
  - Some times are plainly wrong. For example, the Hochstein stroller walk is
    6.8 km in 30 min. Check that time and distance agree before trusting them.
  - "Rundtour" (loop) is sometimes set on walks whose start and end differ, for
    example Goldriedsee, which runs from the lift top to the middle station.
  - Many walks start at a lift top. The 26 October rule applies: a closed
    cable car is fine, but any chairlift means hold. Confirm the lift type for
    each walk.
- **Tested:** Tristachersee Runde drew 1.46 km against the published 1.45 km,
  with 100% coverage both ways. `build-board-line.js` now reads a GPX guide as
  well as an Outdooractive page.

### North Tyrol tourism boards on Outdooractive — usable (added 1 December 2026)

North Tyrol is the same Land as East Tyrol, so the same law and the same dog
standard (section 3) apply. Salzburg and Vorarlberg have their own Land laws
and need their own note before any walk is built there; Salzburg's is in
section 2 (approved by the owner, 5 December 2026).

- **Publishers:** the official tourism boards (Tourismusverbände) publish their
  tours on Outdooractive, signed "Verantwortlich für diesen Inhalt" with a
  verified-partner badge. Screened on 1 December 2026 from the Outdooractive
  tour sitemap: 4,239 hiking and winter-hiking tours in North Tyrol regions,
  of which these boards publish 830: Alpbachtal, Seefeld, Paznaun – Ischgl,
  Wilder Kaiser, Region Hall-Wattens, Kitzbühel Tourismus, Naturparkregion
  Reutte, Kufsteinerland, Ötztal, Tannheimer Tal, Wipptal, Naturpark
  Karwendel, St. Anton am Arlberg, Zillertal Tourismus, Stubai, Ferienregion
  TirolWest, Silberregion Karwendel and Wildschönau. Private authors, hotels,
  guidebook publishers and Alpine Club sections are left out.
- **Figures and line:** each page gives Strecke, Dauer, Aufstieg and Abstieg,
  and carries its line in JSON-LD, which `build-board-line.js` reads. No API
  key is used.
- **Licence:** as for Osttirol: cite the figures, draw our own line on OSM,
  copy no text or photos.
- **Traps:** winter-hiking pages are groomed winter walks; build one only
  where the line is a year-round path or forest road. Some gorges (Kundler
  Klamm) close in winter and in heavy rain; hold them until the closure months
  are known. Many tours start at a lift top; the lift rule applies.

### Land Tirol open data (data.gv.at, tiris) — reference layers, not walks

There is **no walk list with figures** in Tirol's open data. What exists is
listed below. The licence is CC BY 4.0 on the data.gv.at records, credited as
"Land Tirol – data.tirol.gv.at".

- **"Bergwege Tirol"** (`gis.tirol.gv.at/arcgis/rest/services/Service_Public/ogd_sport/MapServer/17`).
  Path segments with a commune, but no names, numbers, times or climbs.
- **"Ausgesetztheit – Bergwege Tirol / Euregio"** (layer 18). Path exposure
  classes, useful for the hazard text.
- **"Schutzgebiete Naturschutz Tirol"** (ArcGIS FeatureServer, GeoJSON).
  Protected areas, used for the protected-area check.
- **"Außengrenze Nationalpark Hohe Tauern Tirol"** (GeoJSON zip). The park
  boundary.
- **"Wald- und Wildschutzzonen, verordnete Wildruheflächen Tirol"** (WFS).
  Wildlife quiet zones.

### Hohe Tauern National Park (hohetauern.at)

- The park publishes **ranger-guided tour programmes**, not a self-guided walk
  list with figures and GPX.
- The park's walks in East Tyrol (Innergschlöss, Umbaltal, Dorfertal, …) are on
  osttirol.com with figures and GPX, so that is the source.

### Carinthia: Gailtal and Lesachtal (nassfeld.at) — usable

- **Publisher:** NLW Tourismus Marketing GmbH, Hermagor, is responsible for
  content. The site owner is KIG Karnische Incoming GmbH. The board covers
  Nassfeld-Pressegger See, the Lesachtal and the Weissensee.
- **List:** `https://www.nassfeld.at/sitemap.tour.xml` holds 782 German tour
  pages (`/de/Tour/<name>_t_<id>`), including skitours and bike routes, which
  have to be filtered out.
- **Figures on each page:** distance, Dauer (walking time), Aufstieg and
  Abstieg (climb and descent), lowest and highest point, and difficulty.
  Example: Gailwanderung Liesing, 4.8 km, 1.4 h, 170 m up.
- **Official line:** each page names its Outdooractive tour
  (`outdooractive.com/oar-nlw-tourismus/r/<id>`). The public Outdooractive page
  carries the line in JSON-LD, which `build-board-line.js` already reads.
  Tested: 218 points, start "Liesing im Lesachtal". No API key is used.
- **Licence:** „Alle Inhalte dieser Webseite … unterliegen dem Urheberrecht“
  (all content is under copyright). The same treatment as Osttirol applies:
  cite figures, draw our own line, copy no text or photos.
- **Times in decimal hours:** the board gives times like "1.4 h". Convert
  them to h:mm (1.4 h = 1:24) for `--time`.
- **Land Kärnten open data:** "Kommunales Wegenetz Kärnten" (GeoPackage) and
  "Schutzgebiete Naturschutz Kärnten (INSPIRE)", for the protected-area check.

## 2. Dog rules

The Italian national ordinance does not apply in Austria. There is no Austrian
federal leash law; the states and communes regulate dogs. Sources below were
read on 27 October 2026 from RIS (ogd.ris.bka.gv.at) unless a commune site is
named.

### Tyrol

- **Landes-Polizeigesetz § 6a** (LGBl. 60/1976, as amended by LGBl. 23/2025).
  - **Abs. 2:** „Hunde sind an öffentlichen Orten innerhalb geschlossener
    Ortschaften … an der Leine oder mit Maulkorb zu führen“. In public places
    inside a built-up area, the dog must be on a lead or wear a muzzle.
  - **Crowded places and public transport:** lead **and** muzzle.
  - **Abs. 2a:** a commune may order a lead or muzzle outside built-up areas on
    named paths or in named areas.
  - **There is no statewide lead rule for open country.**
- **Almschutzverordnung § 2** (LGBl. 71/2020, in force 1 July 2020).
  - „Während der Zeit des Almbetriebes haben Besucher von Almen, welche einen
    Hund mit sich führen, diesen unter Kontrolle zu halten und an der kurzen
    Leine zu führen … Ist ein Angriff von Weidevieh absehbar, so ist der Hund
    sofort abzuleinen.“
  - While a pasture is grazed, the dog goes on a **short lead**. If cattle are
    about to attack, let the dog off the lead.
  - This is **binding law**, not guidance, and covers most summer walks in
    Osttirol.
- **ABGB § 1320 Abs. 2** (federal, 2019): the walker's own responsibility on
  pastures is judged against the published rules of conduct. This is
  liability law; it gives no lead order.
- **Tiroler Jagdgesetz § 35 Abs. 1 lit. c:** hunting wardens may kill a dog
  that is out of its owner's control and plainly endangering game. This
  warrants a warning in the text, not a hold.
- **Hohe Tauern National Park, Tyrol:**
  - The Tyrolean park law contains no dog rule. Full-text RIS search for
    „Hund“ found none in it or in any East Tyrol protected-area order.
  - The park's visitor code says „Im gesamten Nationalpark: Hunde an die
    Leine!“. That is guidance; we state it as the park's request.
- **No dog ban** was found for any East Tyrol valley (Innergschlöss, Umbaltal,
  Dorfertal, Schwarzach). One unconfirmed secondary source says the Panorama
  Trail is closed to dogs.

### East Tyrol communes

| Commune | Rule found | Source |
|---|---|---|
| Lienz | Lead outside the village only on named paths (Drau and Isel cycle paths, Totenweg, Maria Trost, Zauchenweg, Tennishalle–Amlach), map attached | lienz.gv.at, Gemeinderat 23.06.2020 |
| Tristach | Lead on **every** footpath and forest road outside the village, except stretches marked on the map | tristach.at, 15.05.2020 |
| Sillian | Lead all year on public roads and paths and the Drau path; lead 1 April–31 October on farmed land | marktgemeinde-sillian.at, 2011/2012 |
| Innervillgraten | Lead in the village and on farmed land outside it | innervillgraten.at, 20.01.2026 |
| Prägraten a. G. | Lead everywhere outside private buildings (commune's answer on oesterreich.gv.at, 2020; ordinance text not found) | oesterreich.gv.at |
| Lavant | Lead order exists, but its map is viewable only at the commune office: state "lead throughout" (owner, 7 December 2026) | oesterreich.gv.at |
| Dölsach | 2010 lead order repealed in December 2024; dog-waste rules only | doelsach.at |
| Nußdorf-Debant, Virgen | State law only | oesterreich.gv.at |
| Matrei, Kals, St. Jakob i. D., Obertilliach, Kartitsch, Amlach | Nothing published online | checked commune sites, oesterreich.gv.at, RIS |

### North Tyrol communes (added 1 December 2026)

oesterreich.gv.at has a "Leben in der Gemeinde" page for 92 Tyrolean
communes; 43 of them give their own lead order there. Each walk states its
commune's rule where one is published, and the Tyrol default otherwise. RIS
full-text search (1 December 2026) finds no Tyrolean nature-protection order
with a dog rule; the Almschutzverordnung and the Landes-Polizeigesetz are the
Land rules that mention dogs.

| Commune | Rule found (oesterreich.gv.at, read 1 December 2026) |
|---|---|
| Thiersee | Lead everywhere outside buildings and fenced plots |
| Obernberg am Brenner | Short lead in the village, on farmland 15 March–31 October, and all year on named paths incl. the Seeweg to the lake |
| Leutasch | Lead all year in the village, on pastures and on walking, hiking and cycling paths outside it (except the south-bank Ache path, Öfen–Gaistal) |
| Telfs | Lead (2 m) on field, walking, hiking and cycle paths outside the village and on grazed pasture |
| Neustift im Stubaital | Short lead in villages, on the Kampl–Neustift–Milders riverside paths and named commune paths |
| Wattens, Volders | Lead (5 m) everywhere outside buildings (Wattens: not Vögelsberg; not the open east 1 Nov–31 Mar) |
| Absam | Lead on map-marked areas (map at the commune office): state "lead throughout" |
| Kufstein | Lead round the Hechtsee and in named parks |
| Scharnitz | Lead in the village and public grounds |

### Tyrol commune orders in RIS (added 24 December 2026)

Tyrolean communes publish new orders in RIS under "Gemeinderecht authentisch"
(API `Applikation=GrA`, `Bundesland=Tirol`; the documents are under
`ogd.ris.bka.gv.at/Dokumente/GemeinderechtAuth/`). The older "Gemeinderecht"
application (`Gr`) returns an error for Tyrol, not an empty list. It holds
orders from mid-2025 on, so oesterreich.gv.at is still read as well.

| Commune | Rule found (RIS, read 24 December 2026) |
|---|---|
| Fulpmes | 9 September 2025: lead on the paths marked red on its map outside the village. oesterreich.gv.at still gives an older lead order for the whole commune |
| Innervillgraten | 20 January 2026: lead in the village and on farmed land outside it |
| Sillian, Heinfels, Kitzbühel | Lead on the areas and paths marked on the commune's map (Kitzbühel: 2 m at most) |
| Kramsach | July 2026: lead or muzzle in named places, among them the whole Reintaler See shore path, the path to the Berglsteiner See and the Pletzach and Ludoi pastures |
| Matrei in Osttirol | 30 October 2025: dog mess only, no lead order |
| Schönberg im Stubaital | oesterreich.gv.at: lead of 2 m at most by grazed pasture, 1 April to 30 November |
| Achenkirch | Lead of 2 m at most, or a muzzle, in the whole commune, walking paths included (Achensee Tourismus, „Hunde am Achensee“, November 2022) |
| Innsbruck | 16 July 2020: lead on the paths marked on its two maps (Nordkette, Vill/Igls); lead of 2 m at most by farmed land, 1 March to 15 October |
| Telfes im Stubai | Nothing in RIS; oesterreich.gv.at points to a map on the commune's site: state "lead throughout" |

**Protected areas:** the layers are in `Service_Public/ogd_natur` (8, 9, 13, 14,
15) and the wildlife quiet zones in `Service_Public/ogd_wald` (22), with the
legal text linked. Read on 24 December 2026, with no dog clause: Karwendel,
Kaisergebirge, the Ruhegebiete Kalkkögel, Stubaier Alpen and Achental-West, and
the landscape areas Mieminger Plateau, Patscherkofel-Zirmberg,
Serles-Habicht-Zuckerhütl, Falzthurntal-Gerntal, Fellhorn-Sonnenberg,
Martinswand-Solstein, Nordkette and Nösslachjoch-Obernberger See.

### Carinthia (Gailtal, Lesachtal)

- **K-HHWS-VO § 1** (LGBl. 62/2025, in force 29 October 2025): in hunting
  grounds outside built-up areas, dogs must be „ausnahmslos, bei Tag und
  Nacht, an der Leine“. That means a lead at all times in open country, all
  year.
- **K-LSiG § 8:** in public places with people, a lead or muzzle; elsewhere
  one must be carried.
- **Nationalparkgesetz (K-NBG 2019) § 6 Abs. 3 lit. e:** no free-running dogs in
  core zones. A dog on a lead is allowed.

### Salzburg (added 5 December 2026) — approved by the owner, 5 December 2026

**Owner's decision, 5 December 2026** ("Approve all four"; "Rename: Austrian
Alps"): every Salzburg walk carries the Tyrol-style default (a lead for the
whole walk, carry a muzzle); the Hohe Tauern core zones are at least
lead-required; walks into the Piffkar special protection area are held; a
walk entering a reserve whose Verordnung has not been read is held; a walk
crossing Carinthia and Salzburg takes the stricter rule for its whole length
and names both Länder. Salzburg stays in the `tyrol` region, now labelled
"Austrian Alps" / "Alpi austriache", and Lungau locality rows go under it.

The owner brought Land Salzburg into scope on 4 December 2026 ("Add
Salzburg"). Salzburg has its own Land laws, so neither the Tyrol nor the
Carinthia default carries over. Sources were read on 5 December 2026 through
the RIS open-data interface (data.bka.gv.at/ris/api, consolidated Salzburg law
in force on that day), the commune sites and oesterreich.gv.at. A full-text
RIS search for „Hund*“ in all Salzburg Land law returns the
Landessicherheitsgesetz, the Jagdgesetz, the Nationalparkgesetz and twelve
protected-area orders listed below, and nothing else that touches walkers.

**State law**

- **Salzburger Landessicherheitsgesetz (S.LSG, LGBl. 57/2009 as amended)
  § 17 „Leinen- und Maulkorbpflicht für Hunde“:** there is **no statewide
  lead or muzzle rule**. Abs. 1 lets the commune order, „allgemein oder im
  Einzelfall“, that dogs outside buildings and fenced grounds, or in named
  places, go on a lead or wear a muzzle; the order may cover only part of the
  commune. Abs. 2 exempts working dogs (rescue, avalanche, hunting,
  assistance). Breaking a commune order is an offence (§ 26 Abs. 1 Z 4).
  Unlike Tyrol (LPolG § 6a) and Carinthia (K-LSiG § 8), Salzburg has **no lead
  or muzzle rule for built-up areas** in the Land law itself.
- **S.LSG § 19 Abs. 7 and § 24:** lead and muzzle for dogs the commune has
  declared dangerous; not relevant to a walk page.
- **S.LSG §§ 16a, 21, 23:** registration, a proof of competence and
  liability insurance (EUR 725,000) for dogs kept in Salzburg; § 19 Abs. 2
  Z 3 exempts visitors staying under two months. Not walk rules.
- **Jagdgesetz 1993 (JG, LGBl. 100/1993 as amended):**
  - **§ 101 Abs. 2:** walkers may not disturb or chase game; letting dogs
    „frei herumstreifen“ (roam free) counts as disturbing game. This is a
    binding rule, not guidance: in Salzburg hunting grounds a dog must stay
    under close control.
  - **§ 101 Abs. 3:** the Land government may order a lead in hunting
    grounds, all year or seasonally (breeding season, deep snow). **No such
    order is in force** (RIS search for „Leine“ in Salzburg law, 5 December
    2026: only S.LSG § 17 and JG §§ 77, 101, 158).
  - **§ 102 Abs. 1:** the hunting holder may kill a dog found hunting, out of
    its keeper's reach, away from houses, public roads and paths, when it is a
    serious danger to game or has been found roaming unsupervised in the
    forest more than once (after a written warning to a known keeper). No
    compensation is due (Abs. 5). This warrants the hunting warning, as in
    Tyrol and Carinthia.
  - **§ 77 with § 158 Abs. 1 Z 24:** hunters crossing another hunting ground
    keep their dogs on a lead; not a walker's rule.
- **No Salzburg pasture (Alm) lead order** exists in RIS, unlike the Tyrolean
  Almschutzverordnung. The federal ABGB § 1320 Abs. 2 rules of conduct on
  pastures apply as everywhere in Austria.

**Communes**

Salzburg communes rarely publish in RIS Gemeinderecht (a RIS search for
„Hund*“ in Salzburg commune law finds Faistenau's Leinenpflicht-Verordnung
2009, Neumarkt am Wallersee's Ortspolizeiliche Verordnung 2010 and the city's
dog-tax order). oesterreich.gv.at has a „Leben in der Gemeinde“ page for 55 of
the 119 Salzburg communes (list read 5 December 2026); St. Andrä im Lungau,
for example, orders a lead in the whole commune outside buildings and fenced
plots. A commune not on the list: read its own Amtstafel or
Verordnungen page; where none is published, write "no commune lead order
found; Salzburg default".

| Commune | Rule found | Source |
|---|---|---|
| St. Michael im Lungau | No lead or muzzle order. The commune's Amtstafel lists its ordinances (dog tax, camping, parking, night-time taxi rank, overnight levy) and no § 17 order; no page on oesterreich.gv.at; nothing in RIS | sankt-michael.at, Amtstafel, read 5 December 2026 |
| Muhr | No lead or muzzle order. The commune's ordinance list holds a sewer-fee order, an infrastructure levy and the overnight levy; its Amtstafel shows a road order and a fire-protection repeal; no page on oesterreich.gv.at; nothing in RIS | muhr.eu, Verordnungen and Amtstafel, read 5 December 2026 |
| Rennweg am Katschberg (Carinthia) | No commune lead order: its RIS ordinances name dogs only in the dog tax and the market order; the commune page on oesterreich.gv.at gives the Carinthian lead-or-muzzle rule in busy public places. The Carinthia default applies (K-HHWS-VO lead for the whole walk outside villages) | RIS Gemeinderecht (Kärnten, Rennweg am Katschberg) and oesterreich.gv.at Seite.3120239, read 4–5 December 2026 |

More Salzburg communes, read 26 December 2026:

| Commune | Rule found | Source |
|---|---|---|
| Großarl | Lead in the whole commune | oesterreich.gv.at Seite.2107832 |
| Goldegg | Lead in the whole commune; no dogs at the school, kindergarten, playgrounds, sports grounds and cemetery | oesterreich.gv.at Seite.3120502 |
| St. Gilgen | Lead in the whole commune | oesterreich.gv.at Seite.3120529 |
| St. Veit im Pongau | Hundehalteverordnung 2017 (20 November 2017): lead in the whole commune; dogs barred from farmed land in the growing season, playgrounds, school and cemetery | stveitpongau.at, Verordnungen |
| St. Johann im Pongau | 13 December 2018: lead in the area marked on its plan (plan not read) | st.johann.at, Verordnungen |
| Tamsweg, Ramingstein, Lessach, Untertauern | Lead in the whole commune (19 April 2021; 4 May 2016; 10 June 2009, with a muzzle where people may be at risk; 3 May 2007) | the communes' own ordinance lists |
| Thomatal, Maria Alm, Weißpriach, Mühlbach am Hochkönig | No lead order | oesterreich.gv.at |
| Mauterndorf, Mariapfarr, Unternberg, Schwarzach, Werfenweng, Pfarrwerfen | No lead order found | commune websites, RIS |
| Hüttschlag, St. Margarethen im Lungau | No lead order found; the commune websites could not be read | RIS |

**Reserves**

- **Nationalpark Hohe Tauern, Salzburg part (Salzburger Nationalparkgesetz
  2014, S.NPG, LGBl. 3/2015):** unlike the Tyrolean park law, the Salzburg law
  has a dog rule. **§ 7 Abs. 2 Z 15:** in the outer zones, taking a dog off
  the lead needs a permit from the park authority (working dogs on duty
  excepted), so **a lead is the law in the whole Salzburg outer zone**. In the
  core zones every intervention in nature is forbidden (§ 6 Abs. 2); ORMA
  reads this as at least the outer-zone lead rule. The park's two special
  protection areas go further:
  - **Piffkar (Sonderschutzgebietsverordnung § 3 lit. j):** bringing dogs and
    letting them run free are both forbidden: **a dog ban; hold the walk.**
  - **Wildnisgebiet Sulzbachtäler (Sonderschutzgebietsverordnung § 3 lit. i):**
    no dog off the lead (only search, avalanche and hunting dogs on duty).
- **Other Salzburg reserves with a dog clause** (lead or "no unleashed
  dogs"): Bluntautal, Bürmooser Moor, Kalkhochalpen (no unsupervised
  free-running dogs on walks), Naturpark Untersberg, Obertauern-Hundsfeldmoor,
  Oichten-Riede, Salzachauen, Tauglgries (lead; and 1 April–31 July dogs must
  stay off the gravel banks and river bed of the temporary protection zone),
  the three Wallersee reserves and Weidmoos. A walk entering any of them gets
  the lead line and a source; a walk entering a reserve whose Verordnung has
  not been read is held until it has been read.
- **Biosphärenpark Salzburger Lungau (UNESCO Biosphärenpark Lungau-
  Verordnung):** no dog rule (it is not among the „Hund*“ hits). It covers
  whole Lungau communes, so most Lungau walks are inside it; that is not a
  reason for a dog line.
- **How to check (SAGIS, the Land's GIS):** the INSPIRE map service
  `https://service.salzburg.gv.at/arcgis/rest/services/Inspire/Schutzgebiete_Inspire_Land_Salzburg/MapServer`
  (ArcGIS REST, capabilities Map, Query, Data) holds 16 layers:
  Naturschutzgebiete (1), geschützte Landschaftsteile (2), Natura 2000 FFH (3)
  and SPA (4), Nationalpark Hohe Tauern Grenzen (5), geschützte Naturgebilde
  (6), Naturparke (7), Pflanzenschutzgebiete (8), Naturdenkmäler (9),
  Sonderschutzgebiete (10), Wild-Europaschutzgebiete (11),
  Europaschutzgebiete (12), Schutzzonen (13), Landschaftsschutzgebiete (14),
  Biosphärenpark Lungau – Kärntner Nockberge (15) and UNESCO world heritage
  Stadt Salzburg (16). Per-200 m check:
  `…/MapServer/identify?geometry=<lon>,<lat>&geometryType=esriGeometryPoint&sr=4326&layers=all&tolerance=0&mapExtent=<lon>,<lat>,<lon+0.01>,<lat+0.01>&imageDisplay=400,400,96&returnGeometry=false&f=json`.
  Each result carries `layerName`, `SiteName` and `LegalFoundationDocument`.
  Tested 5 December 2026: a point at Krimml (12.17°E 47.17°N) returns the
  park, its Natura 2000 sites and its boundary layer; the Herzerlweg on the
  Katschberg returns only the Biosphärenpark. The WMS
  (`…/MapServer/WMSServer`) is the same service. The park layers do not say
  which zone a point is in; for a walk inside the park, read the zone on the
  park's own map before building it.

### Lifts and buses

- Tyrolean statute requires a lead and a muzzle on public transport.
- Cable-car companies (Lienzer Bergbahnen, Großglockner Resort) publish no dog
  rule. Treat "carry a muzzle" as the safe instruction.

## 3. Austrian dog standard (approved by the owner, 27 October 2026)

The owner's words: "commune rule first; Tyrol and Carinthia defaults, pasture
short-lead rule, hunting warning, 'lead for the whole walk, carry a muzzle';
hold on a dog ban or Lavant-style unpublished rules". State it in each PR.

Where the commune's own rule is found, it wins. Where it is not:

1. **Tyrol:**
   - Lead or muzzle in the village (LPolG § 6a).
   - **Short lead on any pasture while it is grazed** (Almschutzverordnung § 2).
   - Lead inside Hohe Tauern, stated as the park's request.
   - A warning about dogs out of control in hunting grounds.

   Each trail says: **"Keep your dog on a lead for the whole walk and carry a
   muzzle."**
2. **Carinthia:** lead for the whole walk outside villages (K-HHWS-VO), plus
   the K-LSiG muzzle rule in villages.
3. **Protected-area check:** Tyrol and Carinthia protected-area layers, the
   Hohe Tauern boundary, and wildlife quiet zones. Hold a walk where an area
   bans dogs, and apply the 100 m strict-reserve rule to Carinthian core and
   special zones and Tyrolean Ruhegebiete.
4. **Map-based commune zones** (Tristach, Prägraten, Lavant): stating the
   stricter rule ("lead throughout") is safe. Lavant walks were held until its
   map was seen; owner, 7 December 2026: build them with "lead for the whole
   walk", as for Absam (Waldpfad Lavant, Lienz Dolomites batch 2).

5. **Salzburg (approved by the owner, 5 December 2026):**
   - The commune's § 17 S.LSG order first, where one is published.
   - Otherwise, as for Tyrol: **"Keep your dog on a lead for the whole walk
     and carry a muzzle."** Salzburg law has no lead rule of its own outside
     communes' orders, so this is ORMA's choice, not the law; it rests on JG
     § 101 Abs. 2 (no dog may roam free in hunting grounds) and on the
     commune orders that can apply anywhere; the muzzle is carried for those
     orders and for lifts and buses.
   - The hunting warning, citing JG § 102.
   - In the Hohe Tauern outer and core zones and in the reserves with a dog
     clause, the lead is the law and the walk says so with its source; a
     reserve that bans dogs (Piffkar) holds the walk.
   - A walk that crosses the Carinthia–Salzburg border (Katschberg) takes the
     stricter of the two rules for the whole walk and names both Länder.
   - Walks entering the Piffkar special protection area, or a reserve whose
     Verordnung has not been read, are held.

## 4. What the catalogue needs for Austria

Findings from the code, 27 October 2026:

- **Renamed 5 December 2026 (owner, "Rename: Austrian Alps"):** the `tyrol`
  region is labelled "Austrian Alps" / "Alpi austriache" now that Salzburg is
  in scope; the id stays `tyrol`.
- **Decided 27 October:** a new region "Tyrol & Carinthia" (country AT), added
  as a REGIONS entry with localities on top of PR #1103, which makes regions
  data-driven. No separate region plumbing is built for Austria.
- **Region and country (why):**
  - The country comes from the region (`regions-config.js` REGIONS).
  - Without new localities, an Austrian walk would be labelled "Alta Pusteria"
    or "Val Pusteria, Italy". It would also fail `locality-coverage.test.js`
    (12 km label limit).
  - A new region (e.g. `tyrol`, AT) needs about 25 hard-coded `dolomites` /
    `savoy` sites changed. The critical one is `byRegion` in
    `scripts/build-regional-runtime-data.js`, which would silently drop the
    trails. Others include the `savoy ? 'FR' : 'IT'` ternaries in `script.js`,
    the browse and homepage country filters, i18n keys, and the backoffice
    hazard area mapping.
- **Map tiles:**
  - Our OSM route tiles stop at 12.66°E (`map-style.js` HIKING_BOUNDS,
    `scripts/build-hiking-routes.js`) and are built from the Geofabrik
    `italy/nord-est` extract only.
  - Lienz (12.77°E) needs the Austria extract and wider bounds. Until then the
    map falls back to Waymarked Trails.
- **Hazards:** no Austrian MeteoAlarm or Tyrol (AT-07) avalanche connector yet.
- **Slugs:** `slugify` handles ß and umlauts (ß→ss, ö→o); German slugs
  already exist.
- **Not needed:**
  - Board walks need no new promote region.
  - The elevation cache, offline packages and weather work by coordinates.

## Oberpinzgau communes read on 27 December 2026

| Commune | Rule found |
|---|---|
| Uttendorf | Lead or muzzle in the whole commune, outside fenced ground (26 February 2019) |
| Hollersbach | Lead on all signposted walking paths; no dogs on winter walking paths and cross-country tracks (29 June 2022) |
| Krimml, Erl, Sankt Michael im Lungau | No lead order found |

## Communes read on 27 December 2026 (Tyrol and Carinthia)

| Commune | Rule found |
|---|---|
| Pill, Fügenberg, Obsteig, Wildschönau (Tyrol) | No lead order found |
| St. Jakob im Rosental, Finkenstein am Faaker See (Carinthia) | Dog tax only |
| Umhausen (Tyrol) | No lead order found |

The Krimml waterfall path is inside the Hohe Tauern National Park (Salzburg) from
about 500 m after its start (SAGIS, 27 December 2026): the lead is the law there.

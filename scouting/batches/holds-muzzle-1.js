// new-trail Veneto/Trentino/Friuli, walks held for a commune lead-and-muzzle rule (holds-muzzle-1)
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
// Owner, 11 Dec 2026: "Build with muzzle line". These walks were held by the OSM east lane only because the commune
// requires a lead plus a muzzle (for large dogs, or for medium and large dogs). They are built with a lead-and-muzzle
// line citing the commune regulation and article, worded "large" or "medium or large" as the rule says.
// Generated with the OSM east lane pipeline (screen → register match → EU-DEM → OSM enrichment (Geofabrik extract) → facts → text,
// ~/.config/orma/osm-east/scripts/gen.py with rules.py MUZSIZE); every sentence comes from the register or path page, the
// OSM line and its tags, EU-DEM heights, named OSM features within 80 m of the line, and the dog-rule table.
// Scope calls (coordinator, 11 Dec): Prato Carnico (Art. 32) and Ronchi dei Legionari (Art. 69) say "sempre" with no place
// limit; their Art. 3 only defines the common goods ("lo spazio urbano tutto, ed in particolare il suolo di dominio pubblico"),
// so the rule is not confined to built-up areas and the muzzle line is shown. Tarvisio Art. 39 c.3 is read literally (cautious).
// Walks with a CAI FVG path page or a Veneto list row use that source (per-walk source); the rest cite the OSM relation.
// Dropped from the batch: the three Peio walks (Stelvio national park, sector dog rules unread), Ronchi CAI 81
// (ends at the Monfalcone industrial edge) and Osoppo CAI 720 (town loop).
'use strict';

const SRC_OSM = {
    portal: 'CAI and SAT waymarked paths as mapped in OpenStreetMap',
    publisher: 'Club Alpino Italiano (CAI) sections and the Società degli Alpinisti Tridentini (SAT), waymarked path network, as mapped in OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI) and Società degli Alpinisti Tridentini (SAT) sections',
    authority: 'Club Alpino Italiano (CAI) / Società degli Alpinisti Tridentini (SAT)',
    tag: 'CAI/SAT waymarked paths (OSM)',
    name: 'Sentieri CAI/SAT (OpenStreetMap)',
    oneWayNote: 'and no length, climb or time is published, so all three are measured by ORMA on the OSM waymarked line (EU-DEM 25 m, DIN 33466)',
    pageLabel: w => `OpenStreetMap relation ${w.rel}: path ${w.code} “${w.pageName}”`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the path’s waymarked line`,
    linkLabel: w => `Path ${w.code}: ${w.pageName}`,
    header: () => "new-trail Veneto/Trentino/Friuli, walks held for a commune lead-and-muzzle rule (holds-muzzle-1)",
  };
const SRC_FVG = {
    portal: 'the CAI Friuli Venezia Giulia path pages (Sentieri CAI FVG)',
    publisher: 'Club Alpino Italiano, Regione Friuli Venezia Giulia, Commissione Giulio Carnica Sentieri (cai-fvg.it)',
    operator: 'Club Alpino Italiano (CAI), Friuli Venezia Giulia sections',
    authority: 'Club Alpino Italiano, Regione Friuli Venezia Giulia',
    tag: 'CAI FVG path pages',
    name: 'Sentieri CAI FVG',
    oneWayNote: 'and the path page gives its length, climb and time one way, so ORMA measured the walk there and back on the line (EU-DEM 25 m, DIN 33466)',
    pageLabel: w => `CAI Friuli Venezia Giulia, Sentieri CAI FVG: path ${w.code} “${w.pageName}”`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s waymarked line`,
    linkLabel: w => `Sentieri CAI FVG: ${w.code} ${w.pageName}`,
    header: () => "new-trail Veneto/Trentino/Friuli, walks held for a commune lead-and-muzzle rule (holds-muzzle-1)",
  };
const SRC_VEN = {
    portal: 'Veneto’s regional list of alpine paths (Elenco regionale dei sentieri alpini)',
    publisher: 'Regione del Veneto, Elenco regionale dei sentieri alpini (DGR 952/2016, Allegato A; LR 11/2013, art. 48 bis)',
    operator: 'Club Alpino Italiano (CAI), Veneto sections',
    authority: 'Regione del Veneto',
    tag: 'Veneto alpine path list',
    name: 'Elenco regionale dei sentieri alpini',
    oneWayNote: 'and the list gives no length, climb or time, so all three are measured by ORMA on the OSM waymarked line (EU-DEM 25 m, DIN 33466)',
    pageLabel: w => `Regione del Veneto, DGR 952/2016, Allegato A: Elenco regionale dei sentieri alpini (PDF), path ${w.code.slice(2)} (province ${w.code.slice(0, 2)}) “${w.pageName}”`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code.slice(2)} (relation ${w.rel}), the CAI path’s waymarked line`,
    linkLabel: w => `Elenco regionale dei sentieri alpini: ${w.code.slice(0, 2)} ${w.code.slice(2)} ${w.pageName}`,
    header: () => "new-trail Veneto/Trentino/Friuli, walks held for a commune lead-and-muzzle rule (holds-muzzle-1)",
  };

const walks = [
 {
  "id": "borso-del-grappa-osmcai-190-localita-busa",
  "code": "190",
  "rel": 6457315,
  "page": "https://www.openstreetmap.org/relation/6457315",
  "name": "Località Campocroce from Località Busa",
  "slug": "localita-campocroce-localita-busa",
  "gloss": "CAI path 190 from Località Busa in the Monte Grappa, up through the woods, past Casot de Tecia and Prati di Borso, to Località Campocroce, and back the same way",
  "pageName": "Località Busa – Località Campocroce",
  "loop": false,
  "quote": "Club Alpino Italiano sottosezione Pedemontana Grappa · sentiero 190 · località Busa – località Campocroce",
  "area": "Località Busa – Località Campocroce (Borso del Grappa, Monte Grappa)",
  "km1": 3.3,
  "distance": 6.5,
  "elevation": 781,
  "hours": "4.99",
  "comment": "Communes: Borso del Grappa. Dog rules: Borso del Grappa: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line); N2000 Veneto: DGR 786/2016 Art. 99, no dog rule beyond the national one. No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; 6.2 km OSM sac_scale mountain_hiking (T2): caution line. CAI path 190 (Club Alpino Italiano sottosezione Pedemontana Grappa), in no published register: OSM hiking relation 6457315 (ref 190, operator Club Alpino Italiano sottosezione Pedemontana Grappa, sac_scale -), chained 3267 m one way, reversed to start at the road end. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 781 m up and 0 m down one way, high point 1053 m. Start access: public road within 200 m (OSM). Shade 87% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026).",
  "startLabel": "Località Busa, where CAI path 190 begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Località Busa (about 263 m), where CAI path 190 begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for CAI path 190 towards Località Campocroce. On the way the path passes Casot de Tecia after about 1.8 km and Prati di Borso after about 2.6 km. It reaches Località Campocroce (about 1,045 m) after 3.3 km. Come back the same way.",
   "switches": "CAI 190 signs from Località Busa; past Casot de Tecia; past Prati di Borso; on to Località Campocroce; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 190 and Località Campocroce from Località Busa, as the CAI path network numbers it, and come back the same way.",
  "shapeNote": "Path 190 is a waymarked path kept by the Club Alpino Italiano (Club Alpino Italiano sottosezione Pedemontana Grappa), between Località Busa and Località Campocroce; no length, climb or time is published for it. ORMA walks it there and back on the same path: 6.5 km with 781 m of climb, about 5 h, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of CAI path 190 (relation 6457315), between Località Busa and Località Campocroce, there and back on the same path: 6.5 km with 781 m of climb in all, about 5 h (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 87,
  "heat": "low",
  "hazards": [
   "Borso del Grappa asks for dogs on a lead in public places, and a muzzle on large dogs",
   "About 6.2 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Woodland path",
  "shadeDesc": "Mostly shaded: the path stays in the woods for most of the way.",
  "terrainDesc": "A quiet CAI path in the Monte Grappa: from Località Busa (about 263 m) through the woods, past Casot de Tecia and Prati di Borso, to Località Campocroce (about 1,045 m).",
  "waterDesc": "OpenStreetMap shows a fountain at about 0.0 km from the start; check it is flowing, and bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: Borso del Grappa’s regulation requires both in public places.",
  "tips": "Start at Località Busa: 3.3 km and about 781 m of climbing to Località Campocroce, then the same way back, about 5 h in all, measured by ORMA.",
  "desc": "CAI path 190 from Località Busa through the woods, past Casot de Tecia and Prati di Borso, to Località Campocroce at about 1,045 m: 6.5 km there and back with 781 m of climb, about 5 h.",
  "sources": [
   "Regolamento comunale di Polizia Urbana, approvato con deliberazione C.C. n. 56 del 27/05/1988, modificato con deliberazione C.C. n. 62 del 28/09/2017, Art. 42 'Circolazione dei cani in luoghi pubblici od aperti al pubblico': \"nei luoghi pubblici od aperti al pubblico tutti i cani [...] dovranno essere tenuti con solido guinzaglio di lunghezza non superiore a centimetri ottanta\"; muzzle: \"Tutti i cani di grossa tagli[a], come i mastini, gli alani, i dobermann, i pastori [...] dovranno essere muniti anche di idonea museruola\".",
   "Natura 2000: the line crosses IT3230022 Massiccio del Grappa; Veneto’s conservation measures for its Alpine sites (DGR 786/2016, Allegato A, Art. 99) repeat the national lead rule in urban areas and places open to the public and add no dog rule for walkers"
  ],
  "links": [
   {
    "label": "Comune di Borso del Grappa - Regolamento di polizia urbana (PDF)",
    "url": "https://www.comune.borsodelgrappa.tv.it/wp-content/uploads/2023/11/Polizia-urbana.pdf"
   },
   {
    "label": "Regione Veneto, DGR 786/2016, Allegato A (Alpine conservation measures, PDF), Art. 99",
    "url": "https://download.mase.gov.it/Natura2000/Materiale%20Designazione%20ZSC/Veneto/04_Misure%20di%20Conservazione/DGR%20786_27_05_2016-%20Allegato%20A%20MdC%20Alpina.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-190-6457315.gpx",
   "km": 6.5,
   "ascent": 781,
   "time": "4:59"
  },
  "itName": "Località Campocroce dalla Località Busa",
  "it": {
   "gloss": "il sentiero CAI 190 dalla Località Busa sul Monte Grappa, su nel bosco, oltre Casot de Tecia e oltre i Prati di Borso, fino alla Località Campocroce, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 190 dalla Località Busa nel bosco, oltre Casot de Tecia e oltre i Prati di Borso, fino alla Località Campocroce a circa 1.045 m: 6,5 km andata e ritorno con 781 m di dislivello, circa 5 h.",
   "tips": "Parti dalla Località Busa: 3,3 km e circa 781 m di salita fino alla Località Campocroce, poi ritorno per la stessa via, circa 5 h in tutto, misurate da ORMA.",
   "terrainType": "Sentiero nel bosco",
   "shadeDesc": "In gran parte all’ombra: il percorso resta nel bosco per quasi tutto il tragitto.",
   "terrainDesc": "Un tranquillo sentiero CAI sul Monte Grappa: dalla Località Busa (circa 263 m) nel bosco, oltre Casot de Tecia e oltre i Prati di Borso, fino alla Località Campocroce (circa 1.045 m).",
   "waterDesc": "OpenStreetMap indica una fontana a circa 0,0 km dalla partenza; verifica che sia attiva, e porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di Borso del Grappa chiede entrambi nei luoghi pubblici.",
   "startLabel": "La Località Busa, dove inizia il sentiero CAI 190",
   "start": "Parti dalla Località Busa (circa 263 m), dove il sentiero CAI 190 inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 190 in direzione della Località Campocroce. Lungo il percorso il sentiero passa per Casot de Tecia dopo circa 1,8 km e per i Prati di Borso dopo circa 2,6 km. Arriva alla Località Campocroce (circa 1.045 m) dopo 3,3 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 190 dalla Località Busa; oltre Casot de Tecia; oltre i Prati di Borso; fino alla Località Campocroce; ritorno per la stessa via.",
   "hazards": [
    "Borso del Grappa chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Circa 6,2 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  }
 },
 {
  "id": "pedemonte-osmcai-599-sella-del-cavallo",
  "code": "599",
  "rel": 6022026,
  "page": "https://www.openstreetmap.org/relation/6022026",
  "name": "Sella del Cavallo from Ponte Rio Torto",
  "slug": "sella-del-cavallo-ponte-rio-torto",
  "gloss": "CAI path 599 from Ponte Rio Torto in the Val d’Astico, up through the woods, past La Casa del masadór and Valle dei Frati, to Sella del Cavallo, and back the same way",
  "pageName": "Ponte Rio Torto – Sella del Cavallo",
  "loop": false,
  "quote": "Club Alpino Italiano · sentiero 599 · Valle Rio Torto",
  "area": "Ponte Rio Torto – Sella del Cavallo (Pedemonte, Lavarone, Val d’Astico)",
  "km1": 2.6,
  "distance": 5.1,
  "elevation": 357,
  "hours": "2.54",
  "comment": "Communes: Pedemonte, Lavarone. Dog rules: Pedemonte: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line); Lavarone: no commune rule found, national rule. No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; 1.0 km OSM sac_scale mountain_hiking (T2): caution line. CAI path 599 (Club Alpino Italiano), in no published register: OSM hiking relation 6022026 (ref 599, operator Club Alpino Italiano, sac_scale -), chained 2569 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 357 m up and 0 m down one way, high point 822 m. Start access: car park within 200 m (OSM). Shade 100% from OSM forest polygons. Largest overlap with a live walk 10%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026).",
  "startLabel": "The car park at Ponte Rio Torto",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at the car park at Ponte Rio Torto (about 462 m), where CAI path 599 begins.",
   "sequence": "Follow the red and white signs for CAI path 599 towards Sella del Cavallo. On the way the path passes La Casa del masadór after about 0.5 km, Valle dei Frati after about 0.9 km and El Gorgo de la Fornase after about 1.5 km. It reaches Sella del Cavallo (about 822 m) after 2.6 km. Come back the same way.",
   "switches": "CAI 599 signs from Ponte Rio Torto; past La Casa del masadór; past Valle dei Frati; past El Gorgo de la Fornase; on to Sella del Cavallo; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 599 and Sella del Cavallo from Ponte Rio Torto, as the CAI path network numbers it, and come back the same way.",
  "shapeNote": "Path 599 is a waymarked path kept by the Club Alpino Italiano (CAI), between Ponte Rio Torto and Sella del Cavallo; no length, climb or time is published for it. ORMA walks it there and back on the same path: 5.1 km with 357 m of climb, about 2 h 30, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of CAI path 599 (relation 6022026), between Ponte Rio Torto and Sella del Cavallo, there and back on the same path: 5.1 km with 357 m of climb in all, about 2 h 30 (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 100,
  "heat": "low",
  "hazards": [
   "Pedemonte asks for dogs on a lead in public places, and a muzzle on large dogs",
   "About 1.0 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down"
  ],
  "terrainType": "Forest track",
  "shadeDesc": "Mostly shaded: the path stays in the woods for most of the way.",
  "terrainDesc": "A quiet CAI path in the Val d’Astico: from Ponte Rio Torto (about 462 m) through the woods, past La Casa del masadór and Valle dei Frati, to Sella del Cavallo (about 822 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: Pedemonte’s regulation requires both in public places.",
  "tips": "Start at Ponte Rio Torto: 2.6 km and about 357 m of climbing to Sella del Cavallo, then the same way back, about 2 h 30 in all, measured by ORMA.",
  "desc": "CAI path 599 from Ponte Rio Torto through the woods, past La Casa del masadór and Valle dei Frati, to Sella del Cavallo at about 822 m: 5.1 km there and back with 357 m of climb, about 2 h 30.",
  "sources": [
   "Comune di Pedemonte (VI), Regolamento di Polizia Urbana, approved by delibera C.C. n. 31 of July 1998 (day illegible in the scan), integrated by delibera C.C. n. 10 del 22.03.2006; Art. 42 'Circolazione dei cani in luoghi pubblici od aperti al pubblico': \"Nei luoghi pubblici od aperti al pubblico tutti i cani ... dovranno essere tenuti con solido guinzaglio di lunghezza non superiore a centimetri ottanta.\" Muzzle: \"Tutti i cani di grossa taglia, come i mastini, gli alani, i dobermann, i pastori ... dovranno essere muniti anche di idonea museruola.\" No place limit.",
   "Comune di Lavarone: no police or animal regulation with a dog rule was found online, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in urban areas and places open to the public, and a muzzle carried"
  ],
  "links": [
   {
    "label": "Comune di Pedemonte – Regolamento di Polizia Urbana (PDF)",
    "url": "https://www.comune.pedemonte.vi.it/wp-content/uploads/2023/07/Pedemonte-regolamento-di-polizi-urbana.pdf"
   },
   {
    "label": "Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)",
    "url": "https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-599-6022026.gpx",
   "km": 5.1,
   "ascent": 357,
   "time": "2:32"
  },
  "itName": "Sella del Cavallo da Ponte Rio Torto",
  "it": {
   "gloss": "il sentiero CAI 599 dal Ponte Rio Torto in Val d’Astico, su nel bosco, oltre La Casa del masadór e oltre la Valle dei Frati, fino alla Sella del Cavallo, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 599 dal Ponte Rio Torto nel bosco, oltre La Casa del masadór e oltre la Valle dei Frati, fino alla Sella del Cavallo a circa 822 m: 5,1 km andata e ritorno con 357 m di dislivello, circa 2 h 30.",
   "tips": "Parti dal Ponte Rio Torto: 2,6 km e circa 357 m di salita fino alla Sella del Cavallo, poi ritorno per la stessa via, circa 2 h 30 in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale",
   "shadeDesc": "In gran parte all’ombra: il percorso resta nel bosco per quasi tutto il tragitto.",
   "terrainDesc": "Un tranquillo sentiero CAI in Val d’Astico: dal Ponte Rio Torto (circa 462 m) nel bosco, oltre La Casa del masadór e oltre la Valle dei Frati, fino alla Sella del Cavallo (circa 822 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di Pedemonte chiede entrambi nei luoghi pubblici.",
   "startLabel": "Il parcheggio del Ponte Rio Torto",
   "start": "Parti dal parcheggio del Ponte Rio Torto (circa 462 m), dove inizia il sentiero CAI 599.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 599 in direzione della Sella del Cavallo. Lungo il percorso il sentiero passa per La Casa del masadór dopo circa 0,5 km, per la Valle dei Frati dopo circa 0,9 km e per El Gorgo de la Fornase dopo circa 1,5 km. Arriva alla Sella del Cavallo (circa 822 m) dopo 2,6 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 599 dal Ponte Rio Torto; oltre La Casa del masadór; oltre la Valle dei Frati; oltre El Gorgo de la Fornase; fino alla Sella del Cavallo; ritorno per la stessa via.",
   "hazards": [
    "Pedemonte chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Circa 1,0 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa"
   ]
  }
 },
 {
  "id": "pedemonte-osmcai-595-baiti-dei-sordi",
  "code": "595",
  "rel": 6033773,
  "page": "https://www.openstreetmap.org/relation/6033773",
  "name": "Baiti dei Sordi from Carotte di Pedemonte",
  "slug": "baiti-dei-sordi-carotte-di-pedemonte",
  "gloss": "CAI path 595 from Carotte di Pedemonte in the Val d’Astico, up through woods and clearings to Baiti dei Sordi, and back the same way",
  "pageName": "Carotte di Pedemonte – Baiti dei Sordi",
  "loop": false,
  "quote": "CAI · sentiero 595 · Via dell’Ancino",
  "area": "Carotte di Pedemonte – Baiti dei Sordi (Pedemonte, Val d’Astico)",
  "km1": 1.4,
  "distance": 2.7,
  "elevation": 216,
  "hours": "1.49",
  "comment": "Communes: Pedemonte. Dog rules: Pedemonte: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 210 m of tertiary or bigger road in all, 962 m of quiet lanes in all; 1.2 km OSM sac_scale mountain_hiking (T2): caution line. CAI path 595 (CAI), in no published register: OSM hiking relation 6033773 (ref 595, operator CAI, sac_scale -), chained 1359 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 199 m up and 17 m down one way, high point 722 m. Start access: car park within 200 m (OSM). Shade 62% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026).",
  "startLabel": "The car park at Carotte di Pedemonte",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at the car park at Carotte di Pedemonte (about 531 m), where CAI path 595 begins.",
   "sequence": "Follow the red and white signs for CAI path 595 towards Baiti dei Sordi. It reaches Baiti dei Sordi (about 722 m) after 1.4 km. Come back the same way.",
   "switches": "CAI 595 signs from Carotte di Pedemonte; on to Baiti dei Sordi; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 595 and Baiti dei Sordi from Carotte di Pedemonte, as the CAI path network numbers it, and come back the same way.",
  "shapeNote": "Path 595 is a waymarked path kept by the Club Alpino Italiano (CAI), between Carotte di Pedemonte and Baiti dei Sordi; no length, climb or time is published for it. ORMA walks it there and back on the same path: 2.7 km with 216 m of climb, about 1 h 30, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of CAI path 595 (relation 6033773), between Carotte di Pedemonte and Baiti dei Sordi, there and back on the same path: 2.7 km with 216 m of climb in all, about 1 h 30 (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 62,
  "heat": "low",
  "hazards": [
   "Pedemonte asks for dogs on a lead in public places, and a muzzle on large dogs",
   "About 1.2 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "The walk crosses or briefly follows a main road (about 210 m in all): keep your dog on a short lead there",
   "About 962 m of the walk is on quiet paved lanes or service roads that cars may use: keep your dog on a short lead there"
  ],
  "terrainType": "Forest track and mountain path, with stretches of quiet lane",
  "shadeDesc": "Shaded for more than half the walk, in the woods, with open stretches in between.",
  "terrainDesc": "A quiet CAI path in the Val d’Astico: from Carotte di Pedemonte (about 531 m) through woods and clearings to Baiti dei Sordi (about 722 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: Pedemonte’s regulation requires both in public places.",
  "tips": "Start at Carotte di Pedemonte: 1.4 km and about 199 m of climbing to Baiti dei Sordi, then the same way back, about 1 h 30 in all, measured by ORMA.",
  "desc": "CAI path 595 from Carotte di Pedemonte through woods and clearings to Baiti dei Sordi at about 722 m: 2.7 km there and back with 216 m of climb, about 1 h 30.",
  "sources": [
   "Comune di Pedemonte (VI), Regolamento di Polizia Urbana, approved by delibera C.C. n. 31 of July 1998 (day illegible in the scan), integrated by delibera C.C. n. 10 del 22.03.2006; Art. 42 'Circolazione dei cani in luoghi pubblici od aperti al pubblico': \"Nei luoghi pubblici od aperti al pubblico tutti i cani ... dovranno essere tenuti con solido guinzaglio di lunghezza non superiore a centimetri ottanta.\" Muzzle: \"Tutti i cani di grossa taglia, come i mastini, gli alani, i dobermann, i pastori ... dovranno essere muniti anche di idonea museruola.\" No place limit."
  ],
  "links": [
   {
    "label": "Comune di Pedemonte – Regolamento di Polizia Urbana (PDF)",
    "url": "https://www.comune.pedemonte.vi.it/wp-content/uploads/2023/07/Pedemonte-regolamento-di-polizi-urbana.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-595-6033773.gpx",
   "km": 2.7,
   "ascent": 216,
   "time": "1:29"
  },
  "itName": "Baiti dei Sordi da Carotte di Pedemonte",
  "it": {
   "gloss": "il sentiero CAI 595 da Carotte di Pedemonte in Val d’Astico, su tra boschi e radure fino a Baiti dei Sordi, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 595 da Carotte di Pedemonte tra boschi e radure fino a Baiti dei Sordi a circa 722 m: 2,7 km andata e ritorno con 216 m di dislivello, circa 1 h 30.",
   "tips": "Parti da Carotte di Pedemonte: 1,4 km e circa 199 m di salita fino a Baiti dei Sordi, poi ritorno per la stessa via, circa 1 h 30 in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale e sentiero di montagna, con tratti di stradina tranquilla",
   "shadeDesc": "All’ombra per più di metà del percorso, nel bosco, con tratti aperti in mezzo.",
   "terrainDesc": "Un tranquillo sentiero CAI in Val d’Astico: da Carotte di Pedemonte (circa 531 m) tra boschi e radure fino a Baiti dei Sordi (circa 722 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di Pedemonte chiede entrambi nei luoghi pubblici.",
   "startLabel": "Il parcheggio di Carotte di Pedemonte",
   "start": "Parti dal parcheggio di Carotte di Pedemonte (circa 531 m), dove inizia il sentiero CAI 595.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 595 in direzione Baiti dei Sordi. Arriva a Baiti dei Sordi (circa 722 m) dopo 1,4 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 595 da Carotte di Pedemonte; fino a Baiti dei Sordi; ritorno per la stessa via.",
   "hazards": [
    "Pedemonte chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Circa 1,2 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Il percorso attraversa o segue per breve tratto una strada principale (circa 210 m in tutto): lì tieni il cane al guinzaglio corto",
    "Circa 962 m del percorso sono su stradine asfaltate tranquille o strade di servizio dove possono passare auto: lì tieni il cane al guinzaglio corto"
   ]
  }
 },
 {
  "id": "folgaria-osmsat-295-baiti-dei-sordi",
  "code": "295",
  "rel": 7134377,
  "page": "https://www.openstreetmap.org/relation/7134377",
  "name": "Baiti dei Sordi from Dazio",
  "slug": "baiti-dei-sordi-dazio",
  "gloss": "SAT path 295 from Dazio in the Alpe Cimbra, down through the woods, past Covelo di Rio Malo, to Baiti dei Sordi, and back the same way",
  "pageName": "Dazio – Baiti dei Sordi",
  "loop": false,
  "quote": "Società degli Alpinisti Tridentini · sentiero 295 · Via dell'Ancino, sentiero dell'Ancino o del Lanzino",
  "area": "Dazio – Baiti dei Sordi (Folgaria, Lavarone, Pedemonte, Alpe Cimbra)",
  "km1": 2.3,
  "distance": 4.6,
  "elevation": 305,
  "hours": "2.20",
  "comment": "Communes: Folgaria, Lavarone, Pedemonte. Dog rules: Folgaria: Regolamento di polizia urbana Art. 36, lead in places open to the public; Lavarone: no commune rule found, national rule; Pedemonte: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 1,808 m of quiet lanes in all; 2.7 km OSM sac_scale mountain_hiking (T2): caution line. SAT path 295 (Società degli Alpinisti Tridentini), in no published register: OSM hiking relation 7134377 (ref 295, operator Società degli Alpinisti Tridentini, sac_scale -), chained 2299 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 0 m up and 305 m down one way, high point 1023 m. Start access: bus stop within 200 m (OSM). Shade 83% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026).",
  "startLabel": "Dazio, where SAT path 295 begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Dazio (about 1,022 m), where SAT path 295 begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for SAT path 295 towards Baiti dei Sordi. On the way the path passes Covelo di Rio Malo after about 0.5 km. It reaches Baiti dei Sordi (about 722 m) after 2.3 km. Come back the same way.",
   "switches": "SAT 295 signs from Dazio; past Covelo di Rio Malo; on to Baiti dei Sordi; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for SAT path 295 and Baiti dei Sordi from Dazio, as the SAT path network numbers it, and come back the same way.",
  "shapeNote": "Path 295 is a waymarked path kept by the Società degli Alpinisti Tridentini (SAT), between Dazio and Baiti dei Sordi; no length, climb or time is published for it. ORMA walks it there and back on the same path: 4.6 km with 305 m of climb, about 2 h 10, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of SAT path 295 (relation 7134377), between Dazio and Baiti dei Sordi, there and back on the same path: 4.6 km with 305 m of climb in all, about 2 h 10 (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 83,
  "heat": "low",
  "hazards": [
   "Folgaria asks for dogs on a lead in places open to the public",
   "Pedemonte asks for dogs on a lead in public places, and a muzzle on large dogs",
   "About 2.7 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "About 1.8 km of the walk is on quiet paved lanes or service roads that cars may use: keep your dog on a short lead there",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Forest track and mountain path, with stretches of quiet lane",
  "shadeDesc": "Mostly shaded: the path stays in the woods for most of the way.",
  "terrainDesc": "A quiet SAT path in the Alpe Cimbra: from Dazio (about 1,022 m) through the woods, past Covelo di Rio Malo, to Baiti dei Sordi (about 722 m).",
  "waterDesc": "OpenStreetMap shows a fountain at about 0.8 km from the start; check it is flowing, and bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead: Folgaria’s police regulation requires one along streets and in places open to the public. Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: Pedemonte’s regulation requires both in public places.",
  "tips": "Start at Dazio: 2.3 km and about 0 m of climbing to Baiti dei Sordi, then the same way back, about 2 h 10 in all, measured by ORMA.",
  "desc": "SAT path 295 from Dazio through the woods, past Covelo di Rio Malo, to Baiti dei Sordi at about 722 m: 4.6 km there and back with 305 m of climb, about 2 h 10.",
  "sources": [
   "Comune di Folgaria, Regolamento comunale in materia di polizia urbana (Commissario straordinario, deliberation 21 of 24 May 2019), Art. 36 c.1 b: dogs on a lead along streets and in other public places or places open to the public, at most 1.5 m in urban areas and places open to the public",
   "Comune di Lavarone: no police or animal regulation with a dog rule was found online, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in urban areas and places open to the public, and a muzzle carried",
   "Comune di Pedemonte (VI), Regolamento di Polizia Urbana, approved by delibera C.C. n. 31 of July 1998 (day illegible in the scan), integrated by delibera C.C. n. 10 del 22.03.2006; Art. 42 'Circolazione dei cani in luoghi pubblici od aperti al pubblico': \"Nei luoghi pubblici od aperti al pubblico tutti i cani ... dovranno essere tenuti con solido guinzaglio di lunghezza non superiore a centimetri ottanta.\" Muzzle: \"Tutti i cani di grossa taglia, come i mastini, gli alani, i dobermann, i pastori ... dovranno essere muniti anche di idonea museruola.\" No place limit."
  ],
  "links": [
   {
    "label": "Comune di Folgaria, Regolamento di polizia urbana (PDF), Art. 36",
    "url": "https://www.comune.folgaria.tn.it/content/download/572/8142/2/21%2B-%2BRegolamento%2BPolizia%2BUrbana.pdf"
   },
   {
    "label": "Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)",
    "url": "https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315"
   },
   {
    "label": "Comune di Pedemonte – Regolamento di Polizia Urbana (PDF)",
    "url": "https://www.comune.pedemonte.vi.it/wp-content/uploads/2023/07/Pedemonte-regolamento-di-polizi-urbana.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-295-7134377.gpx",
   "km": 4.6,
   "ascent": 305,
   "time": "2:12"
  },
  "itName": "Baiti dei Sordi da Dazio",
  "it": {
   "gloss": "il sentiero SAT 295 da Dazio sull’Alpe Cimbra, giù nel bosco, oltre Covelo di Rio Malo, fino a Baiti dei Sordi, e ritorno per la stessa via",
   "desc": "Il sentiero SAT 295 da Dazio nel bosco, oltre Covelo di Rio Malo, fino a Baiti dei Sordi a circa 722 m: 4,6 km andata e ritorno con 305 m di dislivello, circa 2 h 10.",
   "tips": "Parti da Dazio: 2,3 km e circa 0 m di salita fino a Baiti dei Sordi, poi ritorno per la stessa via, circa 2 h 10 in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale e sentiero di montagna, con tratti di stradina tranquilla",
   "shadeDesc": "In gran parte all’ombra: il percorso resta nel bosco per quasi tutto il tragitto.",
   "terrainDesc": "Un tranquillo sentiero SAT sull’Alpe Cimbra: da Dazio (circa 1.022 m) nel bosco, oltre Covelo di Rio Malo, fino a Baiti dei Sordi (circa 722 m).",
   "waterDesc": "OpenStreetMap indica una fontana a circa 0,8 km dalla partenza; verifica che sia attiva, e porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio: il regolamento di polizia urbana di Folgaria lo richiede lungo le vie e nei luoghi aperti al pubblico. Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di Pedemonte chiede entrambi nei luoghi pubblici.",
   "startLabel": "Dazio, dove inizia il sentiero SAT 295",
   "start": "Parti da Dazio (circa 1.022 m), dove il sentiero SAT 295 inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero SAT 295 in direzione Baiti dei Sordi. Lungo il percorso il sentiero passa per Covelo di Rio Malo dopo circa 0,5 km. Arriva a Baiti dei Sordi (circa 722 m) dopo 2,3 km. Torna per la stessa via.",
   "switches": "Segnavia SAT 295 da Dazio; oltre Covelo di Rio Malo; fino a Baiti dei Sordi; ritorno per la stessa via.",
   "hazards": [
    "Folgaria chiede i cani al guinzaglio nei luoghi aperti al pubblico",
    "Pedemonte chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Circa 2,7 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Circa 1,8 km del percorso sono su stradine asfaltate tranquille o strade di servizio dove possono passare auto: lì tieni il cane al guinzaglio corto",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  }
 },
 {
  "id": "auronzo-di-cadore-osmcai-105a-sotto-forcella-dellarghena",
  "code": "105A",
  "rel": 7392619,
  "page": "https://www.openstreetmap.org/relation/7392619",
  "name": "Sotto Forcella dell’Arghena from Malga Rinbianco",
  "slug": "sotto-forcella-dellarghena-malga-rinbianco",
  "gloss": "CAI path 105A from Malga Rinbianco in the Cadore, up through the woods to Sotto Forcella dell’Arghena, and back the same way",
  "pageName": "Malga Rinbianco – Sotto Forcella dell’Arghena",
  "loop": false,
  "quote": "Club Alpino Italiano · sentiero 105A · Dai pressi di Malga Rinbianco, da strada per le Tre CIme – Sotto Forcella de l Arghéna – innesto sentiero 108a",
  "area": "Malga Rinbianco – Sotto Forcella dell’Arghena (Auronzo di Cadore, Cadore)",
  "km1": 1.8,
  "distance": 3.6,
  "elevation": 233,
  "hours": "1.70",
  "comment": "Communes: Auronzo di Cadore. Dog rules: Auronzo di Cadore: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line); N2000 Veneto: DGR 786/2016 Art. 99, no dog rule beyond the national one. No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; 3.6 km OSM sac_scale mountain_hiking (T2): caution line. CAI path 105A (Club Alpino Italiano), in no published register: OSM hiking relation 7392619 (ref 105A, operator Club Alpino Italiano, sac_scale -), chained 1809 m one way, reversed to start at the road end. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 233 m up and 0 m down one way, high point 2088 m. Start access: public road within 200 m (OSM). Shade 81% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Names from the Regione del Veneto list of alpine paths (DGR 952/2016, Allegato A, row 32: BL 105a “Malga Rinbianco – Sotto F.lla dell’Arghéna, inn. sent. 108a”), not the OSM from/to notes. The start is on the Tre Cime toll road (Comune di Auronzo di Cadore), so the walk is listed under tre-cime-toll-road in data/road-seasons.json.",
  "startLabel": "Malga Rinbianco, where CAI path 105A begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Malga Rinbianco (about 1,855 m), where CAI path 105A begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for CAI path 105A towards Sotto Forcella dell’Arghena. It reaches Sotto Forcella dell’Arghena (about 2,088 m) after 1.8 km. Come back the same way.",
   "switches": "CAI 105A signs from Malga Rinbianco; on to Sotto Forcella dell’Arghena; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 105A and Sotto Forcella dell’Arghena from Malga Rinbianco, as the CAI path network numbers it, and come back the same way.",
  "shapeNote": "Path 105A is a waymarked path kept by the Club Alpino Italiano (CAI), between Malga Rinbianco and Sotto Forcella dell’Arghena; no length, climb or time is published for it. ORMA walks it there and back on the same path: 3.6 km with 233 m of climb, about 1 h 40, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of CAI path 105A (relation 7392619), between Malga Rinbianco and Sotto Forcella dell’Arghena, there and back on the same path: 3.6 km with 233 m of climb in all, about 1 h 40 (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 81,
  "heat": "low",
  "hazards": [
   "Auronzo di Cadore asks for dogs on a lead in public places, and a muzzle on large dogs",
   "About 3.6 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Woodland path",
  "shadeDesc": "Mostly shaded: the path stays in the woods for most of the way.",
  "terrainDesc": "A quiet CAI path in the Cadore: from Malga Rinbianco (about 1,855 m) through the woods to Sotto Forcella dell’Arghena (about 2,088 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: Auronzo di Cadore’s regulation requires both in public places.",
  "tips": "Start at Malga Rinbianco: 1.8 km and about 233 m of climbing to Sotto Forcella dell’Arghena, then the same way back, about 1 h 40 in all, measured by ORMA.",
  "desc": "CAI path 105A from Malga Rinbianco through the woods to Sotto Forcella dell’Arghena at about 2,088 m: 3.6 km there and back with 233 m of climb, about 1 h 40.",
  "sources": [
   "Regolamento di polizia urbana, Comune di Auronzo di Cadore (old scanned text; amendment sheet cites Delibera consiliare n. 116 del 23.11.1985), Art. 42: \"Nei luoghi pubblici od aperti al pubblico tutti i cani ... dovranno esser tenuti con solido guinzaglio di lunghezza non superiore a centimetri ottanta\". Art. 42 also: \"Tutti i cani di grossa taglia, come i mastini, gli alani, i doberman, i pastori ... dovranno esser muniti anche di idonea museruola.\"",
   "Natura 2000: the line crosses IT3230089 Dolomiti del Cadore e del Comelico; Veneto’s conservation measures for its Alpine sites (DGR 786/2016, Allegato A, Art. 99) repeat the national lead rule in urban areas and places open to the public and add no dog rule for walkers"
  ],
  "links": [
   {
    "label": "Comune di Auronzo di Cadore – Regolamento di polizia urbana (Regolamenti comunali page)",
    "url": "https://municipium-images-production.s3-eu-west-1.amazonaws.com/s3/406/allegati/regolamento-di-polizia-urbana.pdf"
   },
   {
    "label": "Regione Veneto, DGR 786/2016, Allegato A (Alpine conservation measures, PDF), Art. 99",
    "url": "https://download.mase.gov.it/Natura2000/Materiale%20Designazione%20ZSC/Veneto/04_Misure%20di%20Conservazione/DGR%20786_27_05_2016-%20Allegato%20A%20MdC%20Alpina.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-105A-7392619.gpx",
   "km": 3.6,
   "ascent": 233,
   "time": "1:42"
  },
  "itName": "Sotto Forcella dell’Arghena da Malga Rinbianco",
  "it": {
   "gloss": "il sentiero CAI 105A dalla Malga Rinbianco in Cadore, su nel bosco fino a Sotto Forcella dell’Arghena, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 105A dalla Malga Rinbianco nel bosco fino a Sotto Forcella dell’Arghena a circa 2.088 m: 3,6 km andata e ritorno con 233 m di dislivello, circa 1 h 40.",
   "tips": "Parti dalla Malga Rinbianco: 1,8 km e circa 233 m di salita fino a Sotto Forcella dell’Arghena, poi ritorno per la stessa via, circa 1 h 40 in tutto, misurate da ORMA.",
   "terrainType": "Sentiero nel bosco",
   "shadeDesc": "In gran parte all’ombra: il percorso resta nel bosco per quasi tutto il tragitto.",
   "terrainDesc": "Un tranquillo sentiero CAI in Cadore: dalla Malga Rinbianco (circa 1.855 m) nel bosco fino a Sotto Forcella dell’Arghena (circa 2.088 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di Auronzo di Cadore chiede entrambi nei luoghi pubblici.",
   "startLabel": "La Malga Rinbianco, dove inizia il sentiero CAI 105A",
   "start": "Parti dalla Malga Rinbianco (circa 1.855 m), dove il sentiero CAI 105A inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 105A in direzione Sotto Forcella dell’Arghena. Arriva a Sotto Forcella dell’Arghena (circa 2.088 m) dopo 1,8 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 105A dalla Malga Rinbianco; fino a Sotto Forcella dell’Arghena; ritorno per la stessa via.",
   "hazards": [
    "Auronzo di Cadore chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Circa 3,6 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  }
 },
 {
  "id": "auronzo-di-cadore-osmcai-120a-bus-de-pogofa",
  "code": "120A",
  "rel": 7450133,
  "page": "https://www.openstreetmap.org/relation/7450133",
  "name": "Bus de Pogofa from Misurina",
  "slug": "bus-de-pogofa-misurina",
  "gloss": "CAI path 120A from Misurina in the Cadore, up through woods and clearings to Bus de Pogofa, and back the same way",
  "pageName": "Misurina – Bus de Pogofa",
  "loop": false,
  "quote": "Club Alpino Italiano · sentiero 120A · Misurina - Istituto Pio XII – Bus de Pogofa, innesto su sentiero 120",
  "area": "Misurina – Bus de Pogofa (Auronzo di Cadore, Cadore)",
  "km1": 3.9,
  "distance": 7.7,
  "elevation": 414,
  "hours": "3.17",
  "comment": "Communes: Auronzo di Cadore. Dog rules: Auronzo di Cadore: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; no T2 or harder grade. CAI path 120A (Club Alpino Italiano), in no published register: OSM hiking relation 7450133 (ref 120A, operator Club Alpino Italiano, sac_scale -), chained 3863 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 307 m up and 108 m down one way, high point 2054 m. Start access: car park within 200 m (OSM). Shade 65% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Names from the Regione del Veneto list of alpine paths (DGR 952/2016, Allegato A, row 44: BL 120a “Misurina – Istituto Pio XII – Bus de Pogofa, inn. sent. 120”), not the OSM from/to notes; OSM: “tutto il percorso è su carrareccia non aperta al pubblico transito”.",
  "startLabel": "The car park at Misurina",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at the car park at Misurina (about 1,754 m), where CAI path 120A begins.",
   "sequence": "Follow the red and white signs for CAI path 120A towards Bus de Pogofa. It reaches Bus de Pogofa (about 1,952 m) after 3.9 km. Come back the same way.",
   "switches": "CAI 120A signs from Misurina; on to Bus de Pogofa; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 120A and Bus de Pogofa from Misurina, as the CAI path network numbers it, and come back the same way.",
  "shapeNote": "Path 120A is a waymarked path kept by the Club Alpino Italiano (CAI), between Misurina and Bus de Pogofa; no length, climb or time is published for it. ORMA walks it there and back on the same path: 7.7 km with 414 m of climb, about 3 h 10, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of CAI path 120A (relation 7450133), between Misurina and Bus de Pogofa, there and back on the same path: 7.7 km with 414 m of climb in all, about 3 h 10 (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 65,
  "heat": "low",
  "hazards": [
   "Auronzo di Cadore asks for dogs on a lead in public places, and a muzzle on large dogs",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Forest track",
  "shadeDesc": "Shaded for more than half the walk, in the woods, with open stretches in between.",
  "terrainDesc": "A quiet CAI path in the Cadore: from Misurina (about 1,754 m) through woods and clearings to Bus de Pogofa (about 1,952 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: Auronzo di Cadore’s regulation requires both in public places.",
  "tips": "Start at Misurina: 3.9 km and about 307 m of climbing to Bus de Pogofa, then the same way back, about 3 h 10 in all, measured by ORMA.",
  "desc": "CAI path 120A from Misurina through woods and clearings to Bus de Pogofa at about 1,952 m: 7.7 km there and back with 414 m of climb, about 3 h 10.",
  "sources": [
   "Regolamento di polizia urbana, Comune di Auronzo di Cadore (old scanned text; amendment sheet cites Delibera consiliare n. 116 del 23.11.1985), Art. 42: \"Nei luoghi pubblici od aperti al pubblico tutti i cani ... dovranno esser tenuti con solido guinzaglio di lunghezza non superiore a centimetri ottanta\". Art. 42 also: \"Tutti i cani di grossa taglia, come i mastini, gli alani, i doberman, i pastori ... dovranno esser muniti anche di idonea museruola.\""
  ],
  "links": [
   {
    "label": "Comune di Auronzo di Cadore – Regolamento di polizia urbana (Regolamenti comunali page)",
    "url": "https://municipium-images-production.s3-eu-west-1.amazonaws.com/s3/406/allegati/regolamento-di-polizia-urbana.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-120A-7450133.gpx",
   "km": 7.7,
   "ascent": 414,
   "time": "3:10"
  },
  "itName": "Bus de Pogofa da Misurina",
  "it": {
   "gloss": "il sentiero CAI 120A da Misurina in Cadore, su tra boschi e radure fino al Bus de Pogofa, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 120A da Misurina tra boschi e radure fino al Bus de Pogofa a circa 1.952 m: 7,7 km andata e ritorno con 414 m di dislivello, circa 3 h 10.",
   "tips": "Parti da Misurina: 3,9 km e circa 307 m di salita fino al Bus de Pogofa, poi ritorno per la stessa via, circa 3 h 10 in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale",
   "shadeDesc": "All’ombra per più di metà del percorso, nel bosco, con tratti aperti in mezzo.",
   "terrainDesc": "Un tranquillo sentiero CAI in Cadore: da Misurina (circa 1.754 m) tra boschi e radure fino al Bus de Pogofa (circa 1.952 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di Auronzo di Cadore chiede entrambi nei luoghi pubblici.",
   "startLabel": "Il parcheggio di Misurina",
   "start": "Parti dal parcheggio di Misurina (circa 1.754 m), dove inizia il sentiero CAI 120A.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 120A in direzione del Bus de Pogofa. Arriva al Bus de Pogofa (circa 1.952 m) dopo 3,9 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 120A da Misurina; fino al Bus de Pogofa; ritorno per la stessa via.",
   "hazards": [
    "Auronzo di Cadore chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  }
 },
 {
  "id": "prato-carnico-osmcai-201-rifugio-de-gasperi",
  "code": "201",
  "rel": 140764,
  "page": "https://www.openstreetmap.org/relation/140764",
  "name": "Rifugio de Gasperi from Pian di Casa",
  "slug": "rifugio-de-gasperi-pian-di-casa",
  "gloss": "CAI path 201 from Pian di Casa in the Carnia, up through woods and open meadows, past Cavernetta di Clap Grande, to Rifugio de Gasperi, and back the same way",
  "pageName": "Pian di Casa – Rifugio de Gasperi",
  "loop": false,
  "quote": "Club Alpino Italiano · sentiero 201 · Località Lavadin/Pian di Casa (quota 1236 m) – Rifugio De Gasperi (quota 1767 m)",
  "area": "Pian di Casa – Rifugio de Gasperi (Prato Carnico, Carnia)",
  "km1": 2.9,
  "distance": 5.8,
  "elevation": 551,
  "hours": "3.66",
  "comment": "Communes: Prato Carnico. Dog rules: Prato Carnico: lead, and a muzzle on medium and large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; 5.3 km OSM sac_scale mountain_hiking (T2): caution line. CAI path 201 (Club Alpino Italiano), in no published register: OSM hiking relation 140764 (ref 201, operator Club Alpino Italiano, sac_scale -), chained 2876 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 522 m up and 29 m down one way, high point 1775 m. Start access: car park within 200 m (OSM). Shade 45% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Muzzle scope: Prato Carnico Art. 32 c.2 says dogs must “sempre” be on a lead and medium and large dogs muzzled, with no place limit; Art. 3 only defines the common goods (“lo spazio urbano tutto, ed in particolare il suolo di dominio pubblico”, private roads open to the public, unfenced land), so the rule is not limited to the built-up area: the lead-and-muzzle line is shown (owner, 11 Dec 2026: “Build with muzzle line”).",
  "startLabel": "The car park at Pian di Casa",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at the car park at Pian di Casa (about 1,257 m), where CAI path 201 begins.",
   "sequence": "Follow the red and white signs for CAI path 201 towards Rifugio de Gasperi. On the way the path passes Cavernetta di Clap Grande after about 2.4 km. It reaches Rifugio de Gasperi (about 1,750 m) after 2.9 km. Come back the same way.",
   "switches": "CAI 201 signs from Pian di Casa; past Cavernetta di Clap Grande; on to Rifugio de Gasperi; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 201 and Rifugio de Gasperi from Pian di Casa, as the CAI path network numbers it, and come back the same way.",
  "shapeNote": "Path 201 is a waymarked path kept by the Club Alpino Italiano (CAI), between Pian di Casa and Rifugio de Gasperi; no length, climb or time is published for it. ORMA walks it there and back on the same path: 5.8 km with 551 m of climb, about 3 h 40, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of CAI path 201 (relation 140764), between Pian di Casa and Rifugio de Gasperi, there and back on the same path: 5.8 km with 551 m of climb in all, about 3 h 40 (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 45,
  "heat": "moderate",
  "hazards": [
   "Prato Carnico asks for dogs on a lead in public places, and a muzzle on medium and large dogs",
   "About 5.3 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Mountain path through woods and meadows",
  "shadeDesc": "Some shade: woods for part of the way, open slopes and meadows for the rest.",
  "terrainDesc": "A quiet CAI path in the Carnia: from Pian di Casa (about 1,257 m) through woods and open meadows, past Cavernetta di Clap Grande, to Rifugio de Gasperi (about 1,750 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog. Rifugio Fratelli De Gasperi serves drinks in its open season.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is medium or large: Prato Carnico’s regulation requires both in public places.",
  "tips": "Start at Pian di Casa: 2.9 km and about 522 m of climbing to Rifugio de Gasperi, then the same way back, about 3 h 40 in all, measured by ORMA.",
  "desc": "CAI path 201 from Pian di Casa through woods and open meadows, past Cavernetta di Clap Grande, to Rifugio de Gasperi at about 1,750 m: 5.8 km there and back with 551 m of climb, about 3 h 40.",
  "sources": [
   "Comune di Prato Carnico, Regolamento Comunale di Polizia Urbana (DCC 36 of 15 December 2003), Art. 32 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio e, se di taglia grossa o media o di indole mordace, anche muniti di museruola. Il guinzaglio non deve essere di lunghezza superiore ai due metri.” Art. 14 c.1 b repeats lead (and muzzle for large dogs) for parks, gardens and tree-lined avenues. The commune's own wording."
  ],
  "links": [
   {
    "label": "Comune di Prato Carnico, Regolamento di Polizia Urbana (PDF), Art. 32",
    "url": "https://www.comune.prato-carnico.ud.it/media/files/030081/attachment/Regolam.Polizia_Urbana_2003_PDFA.PDF"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-201-140764.gpx",
   "km": 5.8,
   "ascent": 551,
   "time": "3:40"
  },
  "itName": "Rifugio de Gasperi da Pian di Casa",
  "it": {
   "gloss": "il sentiero CAI 201 dal Pian di Casa in Carnia, su tra boschi e prati aperti, oltre Cavernetta di Clap Grande, fino al Rifugio de Gasperi, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 201 dal Pian di Casa tra boschi e prati aperti, oltre Cavernetta di Clap Grande, fino al Rifugio de Gasperi a circa 1.750 m: 5,8 km andata e ritorno con 551 m di dislivello, circa 3 h 40.",
   "tips": "Parti dal Pian di Casa: 2,9 km e circa 522 m di salita fino al Rifugio de Gasperi, poi ritorno per la stessa via, circa 3 h 40 in tutto, misurate da ORMA.",
   "terrainType": "Sentiero di montagna tra boschi e prati",
   "shadeDesc": "Un po’ d’ombra: bosco per una parte del percorso, pendii e prati aperti per il resto.",
   "terrainDesc": "Un tranquillo sentiero CAI in Carnia: dal Pian di Casa (circa 1.257 m) tra boschi e prati aperti, oltre Cavernetta di Clap Grande, fino al Rifugio de Gasperi (circa 1.750 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane. Il Rifugio Fratelli De Gasperi offre da bere nella stagione di apertura.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di media o grossa taglia: il regolamento di Prato Carnico chiede entrambi nei luoghi pubblici.",
   "startLabel": "Il parcheggio del Pian di Casa",
   "start": "Parti dal parcheggio del Pian di Casa (circa 1.257 m), dove inizia il sentiero CAI 201.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 201 in direzione del Rifugio de Gasperi. Lungo il percorso il sentiero passa per Cavernetta di Clap Grande dopo circa 2,4 km. Arriva al Rifugio de Gasperi (circa 1.750 m) dopo 2,9 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 201 dal Pian di Casa; oltre Cavernetta di Clap Grande; fino al Rifugio de Gasperi; ritorno per la stessa via.",
   "hazards": [
    "Prato Carnico chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di media e grossa taglia",
    "Circa 5,3 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  }
 },
 {
  "id": "tarvisio-osmcai-509a-cima-muli",
  "code": "509A",
  "rel": 3835891,
  "page": "https://www.openstreetmap.org/relation/3835891",
  "name": "Cima Muli from Val Bartolo",
  "slug": "cima-muli-val-bartolo",
  "gloss": "CAI path 509a from Val Bartolo in the Tarvisio – Alpi Giulie, up through the woods to Cima Muli, and back the same way",
  "pageName": "Val Bartolo – Cima Muli",
  "loop": false,
  "quote": "Club Alpino Italiano · sentiero 509a · Val Bartolo (quota 935 m) – Cima Muli (quota 1495 m)",
  "area": "Val Bartolo – Cima Muli (Tarvisio, Tarvisio – Alpi Giulie)",
  "km1": 2.7,
  "distance": 5.4,
  "elevation": 520,
  "hours": "3.45",
  "comment": "Communes: Tarvisio. Dog rules: Tarvisio: lead, and a muzzle on medium and large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; 3.9 km OSM sac_scale mountain_hiking (T2): caution line. CAI path 509a (Club Alpino Italiano), in no published register: OSM hiking relation 3835891 (ref 509a, operator Club Alpino Italiano, sac_scale -), chained 2721 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 520 m up and 0 m down one way, high point 1497 m. Start access: car park within 200 m (OSM). Shade 96% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Muzzle scope: Tarvisio Art. 39 c.3 is a broken sentence (“Per i cani di taglia grossa o media o di indole mordace, anche muniti di museruola”); read literally and cautiously, it asks medium and large dogs to wear a muzzle as well as the lead of c.2, so the line is shown (owner, 11 Dec 2026: “Build with muzzle line”).",
  "startLabel": "The car park at Val Bartolo",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at the car park at Val Bartolo (about 977 m), where CAI path 509a begins.",
   "sequence": "Follow the red and white signs for CAI path 509a towards Cima Muli. It reaches Cima Muli (about 1,495 m) after 2.7 km. Come back the same way.",
   "switches": "CAI 509a signs from Val Bartolo; on to Cima Muli; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 509a and Cima Muli from Val Bartolo, as the CAI path network numbers it, and come back the same way.",
  "shapeNote": "Path 509a is a waymarked path kept by the Club Alpino Italiano (CAI), between Val Bartolo and Cima Muli; no length, climb or time is published for it. ORMA walks it there and back on the same path: 5.4 km with 520 m of climb, about 3 h 25, all measured by ORMA on its OSM line.",
  "elevationText": "Measured by ORMA on the OSM line of CAI path 509a (relation 3835891), between Val Bartolo and Cima Muli, there and back on the same path: 5.4 km with 520 m of climb in all, about 3 h 25 (EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 96,
  "heat": "low",
  "hazards": [
   "Tarvisio asks for dogs on a lead in public places, and a muzzle on medium and large dogs",
   "About 3.9 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Woodland path",
  "shadeDesc": "Mostly shaded: the path stays in the woods for most of the way.",
  "terrainDesc": "A quiet CAI path in the Tarvisio – Alpi Giulie: from Val Bartolo (about 977 m) through the woods to Cima Muli (about 1,495 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is medium or large: Tarvisio’s regulation requires both in public places.",
  "tips": "Start at Val Bartolo: 2.7 km and about 520 m of climbing to Cima Muli, then the same way back, about 3 h 25 in all, measured by ORMA.",
  "desc": "CAI path 509a from Val Bartolo through the woods to Cima Muli at about 1,495 m: 5.4 km there and back with 520 m of climb, about 3 h 25.",
  "sources": [
   "Comune di Tarvisio, Regolamento di Polizia Urbana (DCC 17 of 18 April 2017), Art. 39 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio e, se accompagnati in ambienti pubblici e in autobus anche di museruola”; muzzle always carried; lead at most 150 cm. Exempt: hunting dogs in open country or woods with the hunter, shepherd dogs with the flock, police and rescue dogs. The commune's own wording ('sempre'), no place limit."
  ],
  "links": [
   {
    "label": "Comune di Tarvisio, Regolamento di Polizia Urbana (PDF), Art. 39",
    "url": "https://www.comune.tarvisio.ud.it/media/files/md/030117/Regolamento_Polizia_URBANA_1.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/osm-509A-3835891.gpx",
   "km": 5.4,
   "ascent": 520,
   "time": "3:27"
  },
  "itName": "Cima Muli da Val Bartolo",
  "it": {
   "gloss": "il sentiero CAI 509a dalla Val Bartolo nella zona Tarvisio – Alpi Giulie, su nel bosco fino alla Cima Muli, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 509a dalla Val Bartolo nel bosco fino alla Cima Muli a circa 1.495 m: 5,4 km andata e ritorno con 520 m di dislivello, circa 3 h 25.",
   "tips": "Parti dalla Val Bartolo: 2,7 km e circa 520 m di salita fino alla Cima Muli, poi ritorno per la stessa via, circa 3 h 25 in tutto, misurate da ORMA.",
   "terrainType": "Sentiero nel bosco",
   "shadeDesc": "In gran parte all’ombra: il percorso resta nel bosco per quasi tutto il tragitto.",
   "terrainDesc": "Un tranquillo sentiero CAI nella zona Tarvisio – Alpi Giulie: dalla Val Bartolo (circa 977 m) nel bosco fino alla Cima Muli (circa 1.495 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di media o grossa taglia: il regolamento di Tarvisio chiede entrambi nei luoghi pubblici.",
   "startLabel": "Il parcheggio della Val Bartolo",
   "start": "Parti dal parcheggio della Val Bartolo (circa 977 m), dove inizia il sentiero CAI 509a.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 509a in direzione della Cima Muli. Arriva alla Cima Muli (circa 1.495 m) dopo 2,7 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 509a dalla Val Bartolo; fino alla Cima Muli; ritorno per la stessa via.",
   "hazards": [
    "Tarvisio chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di media e grossa taglia",
    "Circa 3,9 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  }
 },
 {
  "id": "fogliano-redipuglia-cai-80-sella-monte-cosici-e-monte-debeli",
  "code": "80",
  "rel": 2737569,
  "page": "https://www.cai-fvg.it/sentieri-cai-fvg/sentieri-cai-fvg-settore-0-carso/s0-080/",
  "name": "Sella Monte Cosici e Monte Debeli from Redipuglia",
  "slug": "sella-monte-cosici-e-monte-debeli-redipuglia",
  "gloss": "CAI path 80 from Redipuglia in the Carso, along over open ground, past Monte sopra Selz and Grotta sopra la Costa Lunga (ingresso 1), to Sella Monte Cosici e Monte Debeli, and back the same way",
  "pageName": "Redipuglia – Sella Monte Cosici e Monte Debeli",
  "loop": false,
  "quote": "Sentieri CAI FVG · 80 · Redipuglia – Monte Sei Busi – Monte Cosici – Sella Monte Cosici e Monte Debeli · Dislivello 91 m · Lunghezza 5,2 km · Tempo ",
  "area": "Redipuglia – Sella Monte Cosici e Monte Debeli (Fogliano Redipuglia, Ronchi dei Legionari, Carso)",
  "km1": 5.2,
  "distance": 10.3,
  "elevation": 146,
  "hours": "2.97",
  "comment": "Communes: Fogliano Redipuglia, Ronchi dei Legionari. Dog rules: Fogliano Redipuglia: lead (primary); Ronchi dei Legionari: lead, and a muzzle on medium and large dogs, in public places (owner 11 Dec: build with muzzle line); Riserva naturale regionale dei Laghi di Doberdò e Pietrarossa: no walk dog rule (none); N2000 Friuli VG: DGR 1148 and 1149/2024 site measures, no dog rule. Protected areas on the line (OSM): Riserva naturale regionale dei Laghi di Doberdò e Pietrarossa. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; no T2 or harder grade. CAI FVG path page: 80 “Redipuglia – Monte Sei Busi – Monte Cosici – Sella Monte Cosici e Monte Debeli”, 5,2 km, 91 m, , grade E; line 5155 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 53 m up and 94 m down one way, high point 106 m. Start access: public road within 200 m (OSM). Shade 5% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Muzzle scope: Ronchi dei Legionari Art. 69 c.2 says dogs must “sempre” be on a lead and medium and large dogs muzzled, with no place limit; Art. 3 only defines the common goods (“lo spazio urbano tutto, ed in particolare il suolo di dominio pubblico”), so the rule is not limited to the built-up area: the lead-and-muzzle line is shown (owner, 11 Dec 2026: “Build with muzzle line”).",
  "startLabel": "Redipuglia, where CAI path 80 begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Redipuglia (about 101 m), where CAI path 80 begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for CAI path 80 towards Sella Monte Cosici e Monte Debeli. On the way the path passes Monte sopra Selz after about 2.9 km, Grotta sopra la Costa Lunga (ingresso 1) after about 3.8 km, Quota 82 after about 4.3 km and Monte Cosici / Košnik after about 4.8 km. It reaches Sella Monte Cosici e Monte Debeli (about 60 m) after 5.2 km. Come back the same way.",
   "switches": "CAI 80 signs from Redipuglia; past Monte sopra Selz; past Grotta sopra la Costa Lunga (ingresso 1); past Quota 82; past Monte Cosici / Košnik; on to Sella Monte Cosici e Monte Debeli; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 80 and Sella Monte Cosici e Monte Debeli from Redipuglia, as the CAI Friuli Venezia Giulia path pages numbers it, and come back the same way.",
  "shapeNote": "The CAI Friuli Venezia Giulia path page gives path 80 one way, between Redipuglia and Sella Monte Cosici e Monte Debeli (5,2 km, 91 m of climb, climb counted one way). ORMA walks it there and back on the same path: 10.3 km with 146 m of climb, about 3 h, measured by ORMA on the line.",
  "elevationText": "Official one way: 5,2 km, 91 m of climb, between Redipuglia and Sella Monte Cosici e Monte Debeli (CAI Friuli Venezia Giulia, Sentieri CAI FVG, path 80). There and back on the same path: 10.3 km with 146 m of climb in all, about 3 h, measured by ORMA (OSM line, EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 5,
  "heat": "high",
  "hazards": [
   "Fogliano Redipuglia asks for dogs on a lead always, in public places",
   "Ronchi dei Legionari asks for dogs on a lead in public places, and a muzzle on medium and large dogs",
   "Most of the walk is in the open: on warm days start early and carry water for your dog"
  ],
  "terrainType": "Forest track",
  "shadeDesc": "Little shade: most of the walk is in the open.",
  "terrainDesc": "A quiet CAI path in the Carso: from Redipuglia (about 101 m) over open ground, past Monte sopra Selz and Grotta sopra la Costa Lunga (ingresso 1), to Sella Monte Cosici e Monte Debeli (about 60 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead: Fogliano Redipuglia requires one always, in public places. Keep your dog on a lead for the whole walk and carry a muzzle if your dog is medium or large: Ronchi dei Legionari’s regulation requires both in public places.",
  "tips": "Start at Redipuglia: 5.2 km and about 53 m of climbing to Sella Monte Cosici e Monte Debeli, then the same way back, about 3 h in all, measured by ORMA.",
  "desc": "CAI path 80 from Redipuglia over open ground, past Monte sopra Selz and Grotta sopra la Costa Lunga (ingresso 1), to Sella Monte Cosici e Monte Debeli at about 60 m: 10.3 km there and back with 146 m of climb, about 3 h.",
  "sources": [
   "Comune di Fogliano Redipuglia, Regolamento di Polizia Urbana (in force 1 February 2022; deliberation number not printed), Art. 31 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio”; lead at most 1.5 m; muzzle only for biting dogs.",
   "Comune di Ronchi dei Legionari, Regolamento di Polizia Urbana (in force 2 January 2003; deliberation number not printed), Art. 69 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio”; lead at most 2 m. Art. 36 c.1 b–c also requires a lead in parks and gardens.",
   "Riserva naturale regionale dei Laghi di Doberdò e Pietrarossa (LR 42/1996 art. 48; managed by the Region, Servizio Biodiversità): no reserve regulation and no PCS in force. The region's reserve page lists no 'Norme di gestione', so there is no reserve dog rule; the national and commune rules apply. The overlapping ZSC IT3340006 Carso Triestino e Goriziano measures (DGR 1149/2024) carry no dog rule either.",
   "Natura 2000: the line crosses IT3341002 Aree Carsiche della Venezia Giulia; Regione FVG, DGR 1148/2024 (alpine region) and DGR 1149/2024 (continental region), 'Individuazione degli obiettivi e aggiornamento delle misure di conservazione dei siti Natura 2000' (approved July 2024, in force for ZSC from 8 August 2024; replace the earlier DGR 726/2013, 546/2013, 1964/2016 measures): Allegato 1 of each has no dog rule for walkers; the only mention of dogs is funding for livestock guard dogs (“Acquisto cani da guardiania”)."
  ],
  "links": [
   {
    "label": "Comune di Fogliano Redipuglia, Regolamento di Polizia Urbana (PDF, linked from the commune's regolamenti page), Art. 31",
    "url": "https://municipium-images-production.s3-eu-west-1.amazonaws.com/s3/2823/allegati/regolamenti/regolamento_di_polizia_urbana.pdf"
   },
   {
    "label": "Comune di Ronchi dei Legionari, Regolamento di Polizia Urbana (PDF), Art. 69",
    "url": "https://www.comune.ronchideilegionari.go.it/media/files/031016/attachment/Regolamento_Polizia_Urbana_14.pdf"
   },
   {
    "label": "Regione FVG, Riserva Laghi di Doberdò e Pietrarossa page",
    "url": "https://www.regione.fvg.it/rafvg/cms/RAFVG/ambiente-territorio/tutela-ambiente-gestione-risorse-naturali/FOGLIA400/FOGLIA7/"
   },
   {
    "label": "Regione FVG, DGR 1148/2024 Allegato 1 (alpine measures, PDF)",
    "url": "https://mtom.regione.fvg.it/storage//2024_1148/Allegato%201%20alla%20Delibera%201148-2024.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/fvg-80.gpx",
   "km": 10.3,
   "ascent": 146,
   "time": "2:58"
  },
  "itName": "Sella Monte Cosici e Monte Debeli da Redipuglia",
  "it": {
   "gloss": "il sentiero CAI 80 da Redipuglia nel Carso, su terreno aperto, oltre il Monte sopra Selz e oltre la Grotta sopra la Costa Lunga (ingresso 1), fino alla Sella Monte Cosici e Monte Debeli, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 80 da Redipuglia su terreno aperto, oltre il Monte sopra Selz e oltre la Grotta sopra la Costa Lunga (ingresso 1), fino alla Sella Monte Cosici e Monte Debeli a circa 60 m: 10,3 km andata e ritorno con 146 m di dislivello, circa 3 h.",
   "tips": "Parti da Redipuglia: 5,2 km e circa 53 m di salita fino alla Sella Monte Cosici e Monte Debeli, poi ritorno per la stessa via, circa 3 h in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale",
   "shadeDesc": "Poca ombra: gran parte del percorso è allo scoperto.",
   "terrainDesc": "Un tranquillo sentiero CAI nel Carso: da Redipuglia (circa 101 m) su terreno aperto, oltre il Monte sopra Selz e oltre la Grotta sopra la Costa Lunga (ingresso 1), fino alla Sella Monte Cosici e Monte Debeli (circa 60 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio: Fogliano Redipuglia lo richiede sempre, nei luoghi pubblici. Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di media o grossa taglia: il regolamento di Ronchi dei Legionari chiede entrambi nei luoghi pubblici.",
   "startLabel": "Redipuglia, dove inizia il sentiero CAI 80",
   "start": "Parti da Redipuglia (circa 101 m), dove il sentiero CAI 80 inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 80 in direzione della Sella Monte Cosici e Monte Debeli. Lungo il percorso il sentiero passa per il Monte sopra Selz dopo circa 2,9 km, per la Grotta sopra la Costa Lunga (ingresso 1) dopo circa 3,8 km, per Quota 82 dopo circa 4,3 km e per il Monte Cosici / Košnik dopo circa 4,8 km. Arriva alla Sella Monte Cosici e Monte Debeli (circa 60 m) dopo 5,2 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 80 da Redipuglia; oltre il Monte sopra Selz; oltre la Grotta sopra la Costa Lunga (ingresso 1); oltre Quota 82; oltre il Monte Cosici / Košnik; fino alla Sella Monte Cosici e Monte Debeli; ritorno per la stessa via.",
   "hazards": [
    "Fogliano Redipuglia chiede i cani al guinzaglio sempre, nei luoghi pubblici",
    "Ronchi dei Legionari chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di media e grossa taglia",
    "Gran parte del percorso è allo scoperto: nelle giornate calde parti presto e porta acqua per il cane"
   ]
  },
  "source": SRC_FVG
 },
 {
  "id": "monfalcone-cai-82-sella-monte-cosici-e-monte-deboli",
  "code": "82",
  "rel": 2737585,
  "page": "https://www.cai-fvg.it/sentieri-cai-fvg/sentieri-cai-fvg-settore-0-carso/s0-082/",
  "name": "Sella Monte Cosici e Monte Deboli from Monfalcone",
  "slug": "sella-monte-cosici-e-monte-deboli-monfalcone",
  "gloss": "CAI path 82 from Monfalcone in the Carso, along through woods and open meadows to Sella Monte Cosici e Monte Deboli, and back the same way",
  "pageName": "Monfalcone – Sella Monte Cosici e Monte Deboli",
  "loop": false,
  "quote": "Sentieri CAI FVG · 82 · Monfalcone – Sella monti Cosici e Debeli · Dislivello 120 m · Lunghezza 2,25 km · Tempo 45′",
  "area": "Monfalcone – Sella Monte Cosici e Monte Deboli (Monfalcone, Ronchi dei Legionari, Carso)",
  "km1": 2.2,
  "distance": 4.5,
  "elevation": 120,
  "hours": "1.45",
  "comment": "Communes: Monfalcone, Ronchi dei Legionari. Dog rules: Monfalcone: no walk dog rule (none); Ronchi dei Legionari: lead, and a muzzle on medium and large dogs, in public places (owner 11 Dec: build with muzzle line); Riserva naturale regionale dei Laghi di Doberdò e Pietrarossa: no walk dog rule (none); N2000 Friuli VG: DGR 1148 and 1149/2024 site measures, no dog rule. Protected areas on the line (OSM): Riserva naturale regionale dei Laghi di Doberdò e Pietrarossa. Roads: 0 m of tertiary or bigger road in all, 1,198 m of quiet lanes in all; no T2 or harder grade. CAI FVG path page: 82 “Monfalcone – Sella monti Cosici e Debeli”, 2,25 km, 120 m, 45′, grade T; line 2246 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 83 m up and 37 m down one way, high point 70 m. Start access: car park within 200 m (OSM). Shade 44% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Muzzle scope: Ronchi dei Legionari Art. 69 c.2 says dogs must “sempre” be on a lead and medium and large dogs muzzled, with no place limit; Art. 3 only defines the common goods (“lo spazio urbano tutto, ed in particolare il suolo di dominio pubblico”), so the rule is not limited to the built-up area: the lead-and-muzzle line is shown (owner, 11 Dec 2026: “Build with muzzle line”).",
  "startLabel": "Piazzale Cotonificio triestino at Monfalcone",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at the car park at Monfalcone (about 13 m), where CAI path 82 begins.",
   "sequence": "Follow the red and white signs for CAI path 82 towards Sella Monte Cosici e Monte Deboli. It reaches Sella Monte Cosici e Monte Deboli (about 60 m) after 2.2 km. Come back the same way.",
   "switches": "CAI 82 signs from Monfalcone; on to Sella Monte Cosici e Monte Deboli; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 82 and Sella Monte Cosici e Monte Deboli from Monfalcone, as the CAI Friuli Venezia Giulia path pages numbers it, and come back the same way.",
  "shapeNote": "The CAI Friuli Venezia Giulia path page gives path 82 one way, between Monfalcone and Sella Monte Cosici e Monte Deboli (2,25 km, 120 m of climb, 45′, climb counted one way). ORMA walks it there and back on the same path: 4.5 km with 120 m of climb, about 1 h 25, measured by ORMA on the line.",
  "elevationText": "Official one way: 2,25 km, 120 m of climb, 45′, between Monfalcone and Sella Monte Cosici e Monte Deboli (CAI Friuli Venezia Giulia, Sentieri CAI FVG, path 82). There and back on the same path: 4.5 km with 120 m of climb in all, about 1 h 25, measured by ORMA (OSM line, EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 44,
  "heat": "moderate",
  "hazards": [
   "Ronchi dei Legionari asks for dogs on a lead in public places, and a muzzle on medium and large dogs",
   "About 1.2 km of the walk is on quiet paved lanes or service roads that cars may use: keep your dog on a short lead there"
  ],
  "terrainType": "Forest track, with stretches of quiet lane",
  "shadeDesc": "Some shade: woods for part of the way, open slopes and meadows for the rest.",
  "terrainDesc": "A quiet CAI path in the Carso: from Monfalcone (about 13 m) through woods and open meadows to Sella Monte Cosici e Monte Deboli (about 60 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is medium or large: Ronchi dei Legionari’s regulation requires both in public places.",
  "tips": "Start at Monfalcone: 2.2 km and about 83 m of climbing to Sella Monte Cosici e Monte Deboli, then the same way back, about 1 h 25 in all, measured by ORMA.",
  "desc": "CAI path 82 from Monfalcone through woods and open meadows to Sella Monte Cosici e Monte Deboli at about 60 m: 4.5 km there and back with 120 m of climb, about 1 h 25.",
  "sources": [
   "Comune di Monfalcone: a Regolamento di Polizia Urbana exists (amended e.g. by DC 28 of 30 June 2021, new Art. 45 bis on animal protection), but its full text was not found online, so the national rule applies (Ministero della Salute dog ordinance, extended 16 July 2026, trovanorme id=114315).",
   "Comune di Ronchi dei Legionari, Regolamento di Polizia Urbana (in force 2 January 2003; deliberation number not printed), Art. 69 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio”; lead at most 2 m. Art. 36 c.1 b–c also requires a lead in parks and gardens.",
   "Riserva naturale regionale dei Laghi di Doberdò e Pietrarossa (LR 42/1996 art. 48; managed by the Region, Servizio Biodiversità): no reserve regulation and no PCS in force. The region's reserve page lists no 'Norme di gestione', so there is no reserve dog rule; the national and commune rules apply. The overlapping ZSC IT3340006 Carso Triestino e Goriziano measures (DGR 1149/2024) carry no dog rule either.",
   "Natura 2000: the line crosses IT3341002 Aree Carsiche della Venezia Giulia; Regione FVG, DGR 1148/2024 (alpine region) and DGR 1149/2024 (continental region), 'Individuazione degli obiettivi e aggiornamento delle misure di conservazione dei siti Natura 2000' (approved July 2024, in force for ZSC from 8 August 2024; replace the earlier DGR 726/2013, 546/2013, 1964/2016 measures): Allegato 1 of each has no dog rule for walkers; the only mention of dogs is funding for livestock guard dogs (“Acquisto cani da guardiania”)."
  ],
  "links": [
   {
    "label": "Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)",
    "url": "https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315"
   },
   {
    "label": "Comune di Ronchi dei Legionari, Regolamento di Polizia Urbana (PDF), Art. 69",
    "url": "https://www.comune.ronchideilegionari.go.it/media/files/031016/attachment/Regolamento_Polizia_Urbana_14.pdf"
   },
   {
    "label": "Regione FVG, Riserva Laghi di Doberdò e Pietrarossa page",
    "url": "https://www.regione.fvg.it/rafvg/cms/RAFVG/ambiente-territorio/tutela-ambiente-gestione-risorse-naturali/FOGLIA400/FOGLIA7/"
   },
   {
    "label": "Regione FVG, DGR 1148/2024 Allegato 1 (alpine measures, PDF)",
    "url": "https://mtom.regione.fvg.it/storage//2024_1148/Allegato%201%20alla%20Delibera%201148-2024.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/fvg-82.gpx",
   "km": 4.5,
   "ascent": 120,
   "time": "1:27"
  },
  "itName": "Sella Monte Cosici e Monte Deboli da Monfalcone",
  "it": {
   "gloss": "il sentiero CAI 82 da Monfalcone nel Carso, tra boschi e prati aperti fino alla Sella Monte Cosici e Monte Deboli, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 82 da Monfalcone tra boschi e prati aperti fino alla Sella Monte Cosici e Monte Deboli a circa 60 m: 4,5 km andata e ritorno con 120 m di dislivello, circa 1 h 25.",
   "tips": "Parti da Monfalcone: 2,2 km e circa 83 m di salita fino alla Sella Monte Cosici e Monte Deboli, poi ritorno per la stessa via, circa 1 h 25 in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale, con tratti di stradina tranquilla",
   "shadeDesc": "Un po’ d’ombra: bosco per una parte del percorso, pendii e prati aperti per il resto.",
   "terrainDesc": "Un tranquillo sentiero CAI nel Carso: da Monfalcone (circa 13 m) tra boschi e prati aperti fino alla Sella Monte Cosici e Monte Deboli (circa 60 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di media o grossa taglia: il regolamento di Ronchi dei Legionari chiede entrambi nei luoghi pubblici.",
   "startLabel": "Piazzale Cotonificio triestino a Monfalcone",
   "start": "Parti dal parcheggio di Monfalcone (circa 13 m), dove inizia il sentiero CAI 82.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 82 in direzione della Sella Monte Cosici e Monte Deboli. Arriva alla Sella Monte Cosici e Monte Deboli (circa 60 m) dopo 2,2 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 82 da Monfalcone; fino alla Sella Monte Cosici e Monte Deboli; ritorno per la stessa via.",
   "hazards": [
    "Ronchi dei Legionari chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di media e grossa taglia",
    "Circa 1,2 km del percorso sono su stradine asfaltate tranquille o strade di servizio dove possono passare auto: lì tieni il cane al guinzaglio corto"
   ]
  },
  "source": SRC_FVG
 },
 {
  "id": "savogna-cai-755-monte-san-canziano",
  "code": "755",
  "rel": 2992792,
  "page": "https://www.cai-fvg.it/sentieri-cai-fvg/settore-7-prealpi-giulie/s7-755/",
  "name": "Monte San Canziano from Savogna",
  "slug": "monte-san-canziano-savogna",
  "gloss": "CAI path 755 from Savogna in the Prealpi Giulie, up through woods and clearings, past Chiesa dei Santi Ermacora e Fortunato and santi Primo e Feliciano, to Monte San Canziano, and back the same way",
  "pageName": "Savogna – Monte San Canziano",
  "loop": false,
  "quote": "Sentieri CAI FVG · 755 · Savogna – Vernassino di Sopra – Passo S. Canziano – Monte S. Canziano · Dislivello 530 m · Lunghezza 3,4 km · Tempo 1h 30′",
  "area": "Savogna – Monte San Canziano (Savogna, San Pietro al Natisone, Prealpi Giulie)",
  "km1": 3.0,
  "distance": 6.1,
  "elevation": 484,
  "hours": "3.34",
  "comment": "Communes: Savogna, San Pietro al Natisone. Dog rules: Savogna: no walk dog rule (primary); San Pietro al Natisone: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 1,166 m of quiet lanes in all; 2.3 km OSM sac_scale mountain_hiking (T2): caution line. CAI FVG path page: 755 “Savogna – Vernassino di Sopra – Passo S. Canziano – Monte S. Canziano”, 3,4 km, 530 m, 1h 30′, grade E; line 3038 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 484 m up and 0 m down one way, high point 700 m. Start access: car park within 200 m (OSM). Shade 57% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026).",
  "startLabel": "The car park at Savogna",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at the car park at Savogna (about 214 m), where CAI path 755 begins.",
   "sequence": "Follow the red and white signs for CAI path 755 towards Monte San Canziano. On the way the path passes Chiesa dei Santi Ermacora e Fortunato after about 0.3 km and santi Primo e Feliciano after about 1.8 km. It reaches Monte San Canziano (about 700 m) after 3.0 km. Come back the same way.",
   "switches": "CAI 755 signs from Savogna; past Chiesa dei Santi Ermacora e Fortunato; past santi Primo e Feliciano; on to Monte San Canziano; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 755 and Monte San Canziano from Savogna, as the CAI Friuli Venezia Giulia path pages numbers it, and come back the same way.",
  "shapeNote": "The CAI Friuli Venezia Giulia path page gives path 755 one way, between Savogna and Monte San Canziano (3,4 km, 530 m of climb, 1h 30′, climb counted one way). ORMA walks it there and back on the same path: 6.1 km with 484 m of climb, about 3 h 20, measured by ORMA on the line.",
  "elevationText": "Official one way: 3,4 km, 530 m of climb, 1h 30′, between Savogna and Monte San Canziano (CAI Friuli Venezia Giulia, Sentieri CAI FVG, path 755). There and back on the same path: 6.1 km with 484 m of climb in all, about 3 h 20, measured by ORMA (OSM line, EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 57,
  "heat": "moderate",
  "hazards": [
   "San Pietro al Natisone asks for dogs on a lead in public places, and a muzzle on large dogs",
   "About 2.3 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "About 1.2 km of the walk is on quiet paved lanes or service roads that cars may use: keep your dog on a short lead there"
  ],
  "terrainType": "Woodland path, with stretches of quiet lane",
  "shadeDesc": "Shaded for more than half the walk, in the woods, with open stretches in between.",
  "terrainDesc": "A quiet CAI path in the Prealpi Giulie: from Savogna (about 214 m) through woods and clearings, past Chiesa dei Santi Ermacora e Fortunato and santi Primo e Feliciano, to Monte San Canziano (about 700 m).",
  "waterDesc": "OpenStreetMap shows a fountain at about 0.0 km from the start; check it is flowing, and bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: San Pietro al Natisone’s regulation requires both in public places.",
  "tips": "Start at Savogna: 3.0 km and about 484 m of climbing to Monte San Canziano, then the same way back, about 3 h 20 in all, measured by ORMA.",
  "desc": "CAI path 755 from Savogna through woods and clearings, past Chiesa dei Santi Ermacora e Fortunato and santi Primo e Feliciano, to Monte San Canziano at about 700 m: 6.1 km there and back with 484 m of climb, about 3 h 20.",
  "sources": [
   "Comune di Savogna publishes the UTI del Natisone, Regolamento di Polizia Urbana 'Norme per la civile convivenza' (approved by the Assemblea dei Sindaci; act number and date not printed), Art. 56 'Cani' covers only private property and droppings (“chiunque conduca cani in area pubblica… raccoglierne le deiezioni”): no lead or muzzle rule, so the national rule applies (Ministero della Salute dog ordinance, extended 16 July 2026, trovanorme id=114315).",
   "Comune di San Pietro al Natisone, Regolamento di Polizia Rurale (Delibera consiliare 3 of 30 January 2002), Art. 63 c.1: “Nei luoghi pubblici o aperti al pubblico, tutti i cani … tenuti con solido ed adeguato guinzaglio”. Applies to the agricultural and rural territory. Exempt: hunting dogs in open country, shepherd and police dogs."
  ],
  "links": [
   {
    "label": "UTI del Natisone, Regolamento di Polizia Urbana (PDF, Savogna's site), Art. 56",
    "url": "https://comune.savogna.ud.it/media/files/030108/attachment/REG.POL.URBANA_DEFINITIVO.pdf"
   },
   {
    "label": "Comune di San Pietro al Natisone, Regolamento di Polizia Rurale (PDF), Art. 63",
    "url": "https://www.comune.sanpietroalnatisone.ud.it/media/files/030103/attachment/REGOLAMENTO_POLIZIA_RURALE_v_ITALIANO_KqX8Idk.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/fvg-755.gpx",
   "km": 6.1,
   "ascent": 484,
   "time": "3:20"
  },
  "itName": "Monte San Canziano da Savogna",
  "it": {
   "gloss": "il sentiero CAI 755 da Savogna nelle Prealpi Giulie, su tra boschi e radure, oltre la Chiesa dei Santi Ermacora e Fortunato e oltre santi Primo e Feliciano, fino al Monte San Canziano, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 755 da Savogna tra boschi e radure, oltre la Chiesa dei Santi Ermacora e Fortunato e oltre santi Primo e Feliciano, fino al Monte San Canziano a circa 700 m: 6,1 km andata e ritorno con 484 m di dislivello, circa 3 h 20.",
   "tips": "Parti da Savogna: 3,0 km e circa 484 m di salita fino al Monte San Canziano, poi ritorno per la stessa via, circa 3 h 20 in tutto, misurate da ORMA.",
   "terrainType": "Sentiero nel bosco, con tratti di stradina tranquilla",
   "shadeDesc": "All’ombra per più di metà del percorso, nel bosco, con tratti aperti in mezzo.",
   "terrainDesc": "Un tranquillo sentiero CAI nelle Prealpi Giulie: da Savogna (circa 214 m) tra boschi e radure, oltre la Chiesa dei Santi Ermacora e Fortunato e oltre santi Primo e Feliciano, fino al Monte San Canziano (circa 700 m).",
   "waterDesc": "OpenStreetMap indica una fontana a circa 0,0 km dalla partenza; verifica che sia attiva, e porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di San Pietro al Natisone chiede entrambi nei luoghi pubblici.",
   "startLabel": "Il parcheggio di Savogna",
   "start": "Parti dal parcheggio di Savogna (circa 214 m), dove inizia il sentiero CAI 755.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 755 in direzione del Monte San Canziano. Lungo il percorso il sentiero passa per la Chiesa dei Santi Ermacora e Fortunato dopo circa 0,3 km e per santi Primo e Feliciano dopo circa 1,8 km. Arriva al Monte San Canziano (circa 700 m) dopo 3,0 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 755 da Savogna; oltre la Chiesa dei Santi Ermacora e Fortunato; oltre santi Primo e Feliciano; fino al Monte San Canziano; ritorno per la stessa via.",
   "hazards": [
    "San Pietro al Natisone chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Circa 2,3 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Circa 1,2 km del percorso sono su stradine asfaltate tranquille o strade di servizio dove possono passare auto: lì tieni il cane al guinzaglio corto"
   ]
  },
  "source": SRC_FVG
 },
 {
  "id": "prato-carnico-cai-204a-casera-malins",
  "code": "204A",
  "rel": 140782,
  "page": "https://www.cai-fvg.it/sentieri-cai-fvg/settore-2-dolomiti-pesarine-monti-di-sauris/s2-204a/",
  "name": "Casera Malìns from Val Pesarina",
  "slug": "casera-malins-val-pesarina",
  "gloss": "CAI path 204A from Val Pesarina in the Dolomiti Pesarine e Monti di Sauris, up through woods and clearings, past Malga Malins, to Casera Malìns, and back the same way",
  "pageName": "Val Pesarina – Casera Malìns",
  "loop": false,
  "quote": "Sentieri CAI FVG · 204A · SENTIERO DEL CODARUL · Dislivello 520 m · Lunghezza 6 km · Tempo 2h",
  "area": "Val Pesarina – Casera Malìns (Prato Carnico, Dolomiti Pesarine e Monti di Sauris)",
  "km1": 6.0,
  "distance": 12.1,
  "elevation": 647,
  "hours": "4.96",
  "comment": "Communes: Prato Carnico. Dog rules: Prato Carnico: lead, and a muzzle on medium and large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; no T2 or harder grade. CAI FVG path page: 204A “SENTIERO DEL CODARUL”, 6 km, 520 m, 2h, grade E; line 6037 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 592 m up and 54 m down one way, high point 1691 m. Start access: public road within 200 m (OSM). Shade 52% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Muzzle scope: Prato Carnico Art. 32 c.2 says dogs must “sempre” be on a lead and medium and large dogs muzzled, with no place limit; Art. 3 only defines the common goods (“lo spazio urbano tutto, ed in particolare il suolo di dominio pubblico”, private roads open to the public, unfenced land), so the rule is not limited to the built-up area: the lead-and-muzzle line is shown (owner, 11 Dec 2026: “Build with muzzle line”).",
  "startLabel": "Val Pesarina, where CAI path 204A begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Val Pesarina (about 1,152 m), where CAI path 204A begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for CAI path 204A towards Casera Malìns. On the way the path passes Malga Malins after about 5.7 km. It reaches Casera Malìns (about 1,691 m) after 6.0 km. Come back the same way.",
   "switches": "CAI 204A signs from Val Pesarina; past Malga Malins; on to Casera Malìns; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 204A and Casera Malìns from Val Pesarina, as the CAI Friuli Venezia Giulia path pages numbers it, and come back the same way.",
  "shapeNote": "The CAI Friuli Venezia Giulia path page gives path 204A one way, between Val Pesarina and Casera Malìns (6 km, 520 m of climb, 2h, climb counted one way). ORMA walks it there and back on the same path: 12.1 km with 647 m of climb, about 5 h, measured by ORMA on the line.",
  "elevationText": "Official one way: 6 km, 520 m of climb, 2h, between Val Pesarina and Casera Malìns (CAI Friuli Venezia Giulia, Sentieri CAI FVG, path 204A). There and back on the same path: 12.1 km with 647 m of climb in all, about 5 h, measured by ORMA (OSM line, EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 52,
  "heat": "moderate",
  "hazards": [
   "Prato Carnico asks for dogs on a lead in public places, and a muzzle on medium and large dogs",
   "Cows may graze around Malga Malins and Casera Malìns in summer: keep your dog on a short lead near the herd and walk calmly past",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Forest track",
  "shadeDesc": "Shaded for more than half the walk, in the woods, with open stretches in between.",
  "terrainDesc": "A quiet CAI path in the Dolomiti Pesarine e Monti di Sauris: from Val Pesarina (about 1,152 m) through woods and clearings, past Malga Malins, to Casera Malìns (about 1,691 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is medium or large: Prato Carnico’s regulation requires both in public places. Keep it on a short lead near grazing cows.",
  "tips": "Start at Val Pesarina: 6.0 km and about 592 m of climbing to Casera Malìns, then the same way back, about 5 h in all, measured by ORMA.",
  "desc": "CAI path 204A from Val Pesarina through woods and clearings, past Malga Malins, to Casera Malìns at about 1,691 m: 12.1 km there and back with 647 m of climb, about 5 h.",
  "sources": [
   "Comune di Prato Carnico, Regolamento Comunale di Polizia Urbana (DCC 36 of 15 December 2003), Art. 32 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio e, se di taglia grossa o media o di indole mordace, anche muniti di museruola. Il guinzaglio non deve essere di lunghezza superiore ai due metri.” Art. 14 c.1 b repeats lead (and muzzle for large dogs) for parks, gardens and tree-lined avenues. The commune's own wording."
  ],
  "links": [
   {
    "label": "Comune di Prato Carnico, Regolamento di Polizia Urbana (PDF), Art. 32",
    "url": "https://www.comune.prato-carnico.ud.it/media/files/030081/attachment/Regolam.Polizia_Urbana_2003_PDFA.PDF"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/fvg-204A.gpx",
   "km": 12.1,
   "ascent": 647,
   "time": "4:58"
  },
  "itName": "Casera Malìns da Val Pesarina",
  "it": {
   "gloss": "il sentiero CAI 204A dalla Val Pesarina nelle Dolomiti Pesarine e sui Monti di Sauris, su tra boschi e radure, oltre la Malga Malins, fino alla Casera Malìns, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 204A dalla Val Pesarina tra boschi e radure, oltre la Malga Malins, fino alla Casera Malìns a circa 1.691 m: 12,1 km andata e ritorno con 647 m di dislivello, circa 5 h.",
   "tips": "Parti dalla Val Pesarina: 6,0 km e circa 592 m di salita fino alla Casera Malìns, poi ritorno per la stessa via, circa 5 h in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale",
   "shadeDesc": "All’ombra per più di metà del percorso, nel bosco, con tratti aperti in mezzo.",
   "terrainDesc": "Un tranquillo sentiero CAI nelle Dolomiti Pesarine e sui Monti di Sauris: dalla Val Pesarina (circa 1.152 m) tra boschi e radure, oltre la Malga Malins, fino alla Casera Malìns (circa 1.691 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di media o grossa taglia: il regolamento di Prato Carnico chiede entrambi nei luoghi pubblici. Tienilo al guinzaglio corto vicino alle mucche al pascolo.",
   "startLabel": "La Val Pesarina, dove inizia il sentiero CAI 204A",
   "start": "Parti dalla Val Pesarina (circa 1.152 m), dove il sentiero CAI 204A inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 204A in direzione della Casera Malìns. Lungo il percorso il sentiero passa per la Malga Malins dopo circa 5,7 km. Arriva alla Casera Malìns (circa 1.691 m) dopo 6,0 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 204A dalla Val Pesarina; oltre la Malga Malins; fino alla Casera Malìns; ritorno per la stessa via.",
   "hazards": [
    "Prato Carnico chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di media e grossa taglia",
    "D’estate possono pascolare mucche intorno alla Malga Malins e alla Casera Malìns: tieni il cane al guinzaglio corto vicino alla mandria e passa con calma",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  },
  "source": SRC_FVG
 },
 {
  "id": "tarvisio-cai-522-monte-forno",
  "code": "522",
  "rel": 141505,
  "page": "https://www.cai-fvg.it/sentieri-cai-fvg/settore-5-alpi-giulie/s5-522/",
  "name": "Monte Forno from Fusine",
  "slug": "monte-forno-fusine",
  "gloss": "CAI path 522 from Fusine in the Alpi Giulie, up through woods and clearings, past Bivacco Senza Confini, to Monte Forno, and back the same way",
  "pageName": "Fusine – Monte Forno",
  "loop": false,
  "quote": "Sentieri CAI FVG · 522 · Fusine Valromana (ex caserma G.D.F.) – Strada Monte Cavallar – Monte Forno · Dislivello 705 m (450 m + 255 m) · Lunghezza 6 km · Tempo 2h 30′",
  "area": "Fusine – Monte Forno (Tarvisio, Alpi Giulie)",
  "km1": 5.7,
  "distance": 11.3,
  "elevation": 757,
  "hours": "5.45",
  "comment": "Communes: Tarvisio. Dog rules: Tarvisio: lead, and a muzzle on medium and large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; 0.2 km OSM sac_scale mountain_hiking (T2): caution line. CAI FVG path page: 522 “Fusine Valromana (ex caserma G.D.F.) – Strada Monte Cavallar – Monte Forno”, 6 km, 705 m (450 m + 255 m), 2h 30′, grade E; line 5672 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 696 m up and 61 m down one way, high point 1492 m. Start access: bus stop within 200 m (OSM). Shade 74% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Muzzle scope: Tarvisio Art. 39 c.3 is a broken sentence (“Per i cani di taglia grossa o media o di indole mordace, anche muniti di museruola”); read literally and cautiously, it asks medium and large dogs to wear a muzzle as well as the lead of c.2, so the line is shown (owner, 11 Dec 2026: “Build with muzzle line”).",
  "startLabel": "Fusine, where CAI path 522 begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Fusine (about 852 m), where CAI path 522 begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for CAI path 522 towards Monte Forno. On the way the path passes Bivacco Senza Confini after about 4.7 km. It reaches Monte Forno (about 1,492 m) after 5.7 km. Come back the same way.",
   "switches": "CAI 522 signs from Fusine; past Bivacco Senza Confini; on to Monte Forno; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 522 and Monte Forno from Fusine, as the CAI Friuli Venezia Giulia path pages numbers it, and come back the same way.",
  "shapeNote": "The CAI Friuli Venezia Giulia path page gives path 522 one way, between Fusine and Monte Forno (6 km, 705 m (450 m + 255 m) of climb, 2h 30′, climb counted one way). ORMA walks it there and back on the same path: 11.3 km with 757 m of climb, about 5 h 25, measured by ORMA on the line.",
  "elevationText": "Official one way: 6 km, 705 m (450 m + 255 m) of climb, 2h 30′, between Fusine and Monte Forno (CAI Friuli Venezia Giulia, Sentieri CAI FVG, path 522). There and back on the same path: 11.3 km with 757 m of climb in all, about 5 h 25, measured by ORMA (OSM line, EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 74,
  "heat": "low",
  "hazards": [
   "Tarvisio asks for dogs on a lead in public places, and a muzzle on medium and large dogs",
   "About 0.2 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Forest track and mountain path",
  "shadeDesc": "Shaded for more than half the walk, in the woods, with open stretches in between.",
  "terrainDesc": "A quiet CAI path in the Alpi Giulie: from Fusine (about 852 m) through woods and clearings, past Bivacco Senza Confini, to Monte Forno (about 1,492 m).",
  "waterDesc": "OpenStreetMap shows a fountain at about 4.0 km from the start; check it is flowing, and bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is medium or large: Tarvisio’s regulation requires both in public places.",
  "tips": "Start at Fusine: 5.7 km and about 696 m of climbing to Monte Forno, then the same way back, about 5 h 25 in all, measured by ORMA.",
  "desc": "CAI path 522 from Fusine through woods and clearings, past Bivacco Senza Confini, to Monte Forno at about 1,492 m: 11.3 km there and back with 757 m of climb, about 5 h 25.",
  "sources": [
   "Comune di Tarvisio, Regolamento di Polizia Urbana (DCC 17 of 18 April 2017), Art. 39 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio e, se accompagnati in ambienti pubblici e in autobus anche di museruola”; muzzle always carried; lead at most 150 cm. Exempt: hunting dogs in open country or woods with the hunter, shepherd dogs with the flock, police and rescue dogs. The commune's own wording ('sempre'), no place limit."
  ],
  "links": [
   {
    "label": "Comune di Tarvisio, Regolamento di Polizia Urbana (PDF), Art. 39",
    "url": "https://www.comune.tarvisio.ud.it/media/files/md/030117/Regolamento_Polizia_URBANA_1.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/fvg-522.gpx",
   "km": 11.3,
   "ascent": 757,
   "time": "5:27"
  },
  "itName": "Monte Forno da Fusine",
  "it": {
   "gloss": "il sentiero CAI 522 da Fusine nelle Alpi Giulie, su tra boschi e radure, oltre il Bivacco Senza Confini, fino al Monte Forno, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 522 da Fusine tra boschi e radure, oltre il Bivacco Senza Confini, fino al Monte Forno a circa 1.492 m: 11,3 km andata e ritorno con 757 m di dislivello, circa 5 h 25.",
   "tips": "Parti da Fusine: 5,7 km e circa 696 m di salita fino al Monte Forno, poi ritorno per la stessa via, circa 5 h 25 in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale e sentiero di montagna",
   "shadeDesc": "All’ombra per più di metà del percorso, nel bosco, con tratti aperti in mezzo.",
   "terrainDesc": "Un tranquillo sentiero CAI nelle Alpi Giulie: da Fusine (circa 852 m) tra boschi e radure, oltre il Bivacco Senza Confini, fino al Monte Forno (circa 1.492 m).",
   "waterDesc": "OpenStreetMap indica una fontana a circa 4,0 km dalla partenza; verifica che sia attiva, e porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di media o grossa taglia: il regolamento di Tarvisio chiede entrambi nei luoghi pubblici.",
   "startLabel": "Fusine, dove inizia il sentiero CAI 522",
   "start": "Parti da Fusine (circa 852 m), dove il sentiero CAI 522 inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 522 in direzione del Monte Forno. Lungo il percorso il sentiero passa per il Bivacco Senza Confini dopo circa 4,7 km. Arriva al Monte Forno (circa 1.492 m) dopo 5,7 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 522 da Fusine; oltre il Bivacco Senza Confini; fino al Monte Forno; ritorno per la stessa via.",
   "hazards": [
    "Tarvisio chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di media e grossa taglia",
    "Circa 0,2 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  },
  "source": SRC_FVG
 },
 {
  "id": "tarvisio-cai-612a-malga-lussari",
  "code": "612A",
  "rel": 11664730,
  "page": "https://www.cai-fvg.it/sentieri-cai-fvg/settore-6-alpi-giulie/s6-612a/",
  "name": "Malga Lussari from Riofreddo",
  "slug": "malga-lussari-riofreddo",
  "gloss": "CAI path 612A from Riofreddo in the Alpi Giulie, up through the woods, past Prato Alto, to Malga Lussari, and back the same way",
  "pageName": "Riofreddo – Malga Lussari",
  "loop": false,
  "quote": "Sentieri CAI FVG · 612A · SENTIERO “DELLE CROCI” · Dislivello 750 m · Lunghezza 4,7 · Tempo 2 h",
  "area": "Riofreddo – Malga Lussari (Tarvisio, Alpi Giulie)",
  "km1": 4.4,
  "distance": 8.8,
  "elevation": 722,
  "hours": "4.95",
  "comment": "Communes: Tarvisio. Dog rules: Tarvisio: lead, and a muzzle on medium and large dogs, in public places (owner 11 Dec: build with muzzle line); N2000 Friuli VG: DGR 1148 and 1149/2024 site measures, no dog rule; N2000 Friuli VG: DGR 1148 and 1149/2024 site measures, no dog rule. Protected areas on the line (OSM): Natura 2000 - Jof di Montasio e Jof Fuart. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; no T2 or harder grade. CAI FVG path page: 612A “SENTIERO “DELLE CROCI””, 4,7, 750 m, 2 h, grade E; line 4386 m one way. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 722 m up and 0 m down one way, high point 1574 m. Start access: public road within 200 m (OSM). Shade 90% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026). Muzzle scope: Tarvisio Art. 39 c.3 is a broken sentence (“Per i cani di taglia grossa o media o di indole mordace, anche muniti di museruola”); read literally and cautiously, it asks medium and large dogs to wear a muzzle as well as the lead of c.2, so the line is shown (owner, 11 Dec 2026: “Build with muzzle line”).",
  "startLabel": "Riofreddo, where CAI path 612A begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Riofreddo (about 849 m), where CAI path 612A begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for CAI path 612A towards Malga Lussari. On the way the path passes Prato Alto after about 1.0 km. It reaches Malga Lussari (about 1,574 m) after 4.4 km. Come back the same way.",
   "switches": "CAI 612A signs from Riofreddo; past Prato Alto; on to Malga Lussari; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 612A and Malga Lussari from Riofreddo, as the CAI Friuli Venezia Giulia path pages numbers it, and come back the same way.",
  "shapeNote": "The CAI Friuli Venezia Giulia path page gives path 612A one way, between Riofreddo and Malga Lussari (4,7, 750 m of climb, 2 h, climb counted one way). ORMA walks it there and back on the same path: 8.8 km with 722 m of climb, about 4 h 55, measured by ORMA on the line.",
  "elevationText": "Official one way: 4,7, 750 m of climb, 2 h, between Riofreddo and Malga Lussari (CAI Friuli Venezia Giulia, Sentieri CAI FVG, path 612A). There and back on the same path: 8.8 km with 722 m of climb in all, about 4 h 55, measured by ORMA (OSM line, EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 90,
  "heat": "low",
  "hazards": [
   "Tarvisio asks for dogs on a lead in public places, and a muzzle on medium and large dogs",
   "Cows may graze around Malga di Lussari and Malga Lussari in summer: keep your dog on a short lead near the herd and walk calmly past",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Woodland path",
  "shadeDesc": "Mostly shaded: the path stays in the woods for most of the way.",
  "terrainDesc": "A quiet CAI path in the Alpi Giulie: from Riofreddo (about 849 m) through the woods, past Prato Alto, to Malga Lussari (about 1,574 m).",
  "waterDesc": "OpenStreetMap shows a fountain at about 4.4 km from the start; check it is flowing, and bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is medium or large: Tarvisio’s regulation requires both in public places. Keep it on a short lead near grazing cows.",
  "tips": "Start at Riofreddo: 4.4 km and about 722 m of climbing to Malga Lussari, then the same way back, about 4 h 55 in all, measured by ORMA.",
  "desc": "CAI path 612A from Riofreddo through the woods, past Prato Alto, to Malga Lussari at about 1,574 m: 8.8 km there and back with 722 m of climb, about 4 h 55.",
  "sources": [
   "Comune di Tarvisio, Regolamento di Polizia Urbana (DCC 17 of 18 April 2017), Art. 39 c.2: “i cani devono sempre essere condotti, salvo nei luoghi loro espressamente destinati, al guinzaglio e, se accompagnati in ambienti pubblici e in autobus anche di museruola”; muzzle always carried; lead at most 150 cm. Exempt: hunting dogs in open country or woods with the hunter, shepherd dogs with the flock, police and rescue dogs. The commune's own wording ('sempre'), no place limit.",
   "Regione FVG, DGR 1148/2024 (alpine region) and DGR 1149/2024 (continental region), 'Individuazione degli obiettivi e aggiornamento delle misure di conservazione dei siti Natura 2000' (approved July 2024, in force for ZSC from 8 August 2024; replace the earlier DGR 726/2013, 546/2013, 1964/2016 measures): Allegato 1 of each has no dog rule for walkers; the only mention of dogs is funding for livestock guard dogs (“Acquisto cani da guardiania”).",
   "Natura 2000: the line crosses IT3321002 Alpi Giulie; Regione FVG, DGR 1148/2024 (alpine region) and DGR 1149/2024 (continental region), 'Individuazione degli obiettivi e aggiornamento delle misure di conservazione dei siti Natura 2000' (approved July 2024, in force for ZSC from 8 August 2024; replace the earlier DGR 726/2013, 546/2013, 1964/2016 measures): Allegato 1 of each has no dog rule for walkers; the only mention of dogs is funding for livestock guard dogs (“Acquisto cani da guardiania”)."
  ],
  "links": [
   {
    "label": "Comune di Tarvisio, Regolamento di Polizia Urbana (PDF), Art. 39",
    "url": "https://www.comune.tarvisio.ud.it/media/files/md/030117/Regolamento_Polizia_URBANA_1.pdf"
   },
   {
    "label": "Regione FVG, DGR 1148/2024 Allegato 1 (alpine measures, PDF)",
    "url": "https://mtom.regione.fvg.it/storage//2024_1148/Allegato%201%20alla%20Delibera%201148-2024.pdf"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/fvg-612A.gpx",
   "km": 8.8,
   "ascent": 722,
   "time": "4:57"
  },
  "itName": "Malga Lussari da Riofreddo",
  "it": {
   "gloss": "il sentiero CAI 612A da Riofreddo nelle Alpi Giulie, su nel bosco, oltre il Prato Alto, fino alla Malga Lussari, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 612A da Riofreddo nel bosco, oltre il Prato Alto, fino alla Malga Lussari a circa 1.574 m: 8,8 km andata e ritorno con 722 m di dislivello, circa 4 h 55.",
   "tips": "Parti da Riofreddo: 4,4 km e circa 722 m di salita fino alla Malga Lussari, poi ritorno per la stessa via, circa 4 h 55 in tutto, misurate da ORMA.",
   "terrainType": "Sentiero nel bosco",
   "shadeDesc": "In gran parte all’ombra: il percorso resta nel bosco per quasi tutto il tragitto.",
   "terrainDesc": "Un tranquillo sentiero CAI nelle Alpi Giulie: da Riofreddo (circa 849 m) nel bosco, oltre il Prato Alto, fino alla Malga Lussari (circa 1.574 m).",
   "waterDesc": "OpenStreetMap indica una fontana a circa 4,4 km dalla partenza; verifica che sia attiva, e porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di media o grossa taglia: il regolamento di Tarvisio chiede entrambi nei luoghi pubblici. Tienilo al guinzaglio corto vicino alle mucche al pascolo.",
   "startLabel": "Riofreddo, dove inizia il sentiero CAI 612A",
   "start": "Parti da Riofreddo (circa 849 m), dove il sentiero CAI 612A inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 612A in direzione della Malga Lussari. Lungo il percorso il sentiero passa per il Prato Alto dopo circa 1,0 km. Arriva alla Malga Lussari (circa 1.574 m) dopo 4,4 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 612A da Riofreddo; oltre il Prato Alto; fino alla Malga Lussari; ritorno per la stessa via.",
   "hazards": [
    "Tarvisio chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di media e grossa taglia",
    "D’estate possono pascolare mucche intorno alla Malga di Lussari e alla Malga Lussari: tieni il cane al guinzaglio corto vicino alla mandria e passa con calma",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  },
  "source": SRC_FVG
 },
 {
  "id": "selva-di-cadore-cai-bl462-sorgenti-zonia",
  "code": "BL462",
  "rel": 5568318,
  "page": "https://sharing.regione.veneto.it/index.php/s/rTRDfRyoGc7ggzz/download",
  "name": "Forcella Zonia from Sorgenti Zonia",
  "slug": "forcella-zonia-sorgenti-zonia",
  "gloss": "CAI path 462 from Sorgenti Zonia in the Val Fiorentina, up through woods and open meadows to Forcella Zonia, and back the same way",
  "pageName": "Sorgenti Zonia – Forcella Zonia",
  "loop": false,
  "quote": "Elenco regionale dei sentieri alpini (DGR 952/2016) · BL · 462 · Croda da Lago/Cernera Selva di Cadore Sorgenti Zonia - S.P. 638 tornante Passo Giau Forcella Zonia - inn. sent. 436 · E",
  "area": "Sorgenti Zonia – Forcella Zonia (Selva di Cadore, Val Fiorentina)",
  "km1": 2.6,
  "distance": 5.3,
  "elevation": 532,
  "hours": "3.50",
  "comment": "Communes: Selva di Cadore. Dog rules: Selva di Cadore: lead, and a muzzle on large dogs, in public places (owner 11 Dec: build with muzzle line). No park or reserve on the line in OSM. Roads: 0 m of tertiary or bigger road in all, 0 m of quiet lanes in all; 3.2 km OSM sac_scale mountain_hiking (T2): caution line. Regional list (DGR 952/2016 Allegato A, row 284): BL 462 “Croda da Lago/Cernera Selva di Cadore Sorgenti Zonia - S.P. 638 tornante Passo Giau Forcella Zonia - inn. sent. 436”, grade E. OSM tags: cai_scale E, operator Club Alpino Italiano. Line: OSM hiking relation 5568318 (ref 462), chained 2650 m, reversed to start at the road end. Climb and time measured on EU-DEM 25 m (10 m hysteresis) and DIN 33466: 521 m up and 11 m down one way, high point 2223 m. Start access: public road within 200 m (OSM). Shade 46% from OSM forest polygons. Largest overlap with a live walk 0%. No photo on the line yet: the map stands as the picture (owner, 10 Dec 2026).",
  "startLabel": "Sorgenti Zonia, where CAI path 462 begins",
  "guidance": {
   "mode": "landmarks",
   "start": "Start at Sorgenti Zonia (about 1,712 m), where CAI path 462 begins by the road; park with care where parking is allowed.",
   "sequence": "Follow the red and white signs for CAI path 462 towards Forcella Zonia. It reaches Forcella Zonia (about 2,223 m) after 2.6 km. Come back the same way.",
   "switches": "CAI 462 signs from Sorgenti Zonia; on to Forcella Zonia; back the same way."
  },
  "routeNumbers": "Follow the red and white signs for CAI path 462 and Forcella Zonia from Sorgenti Zonia, as the Veneto list of alpine paths numbers it, and come back the same way.",
  "shapeNote": "Veneto’s regional list of alpine paths (DGR 952/2016) lists CAI path 462 one way, between Sorgenti Zonia and Forcella Zonia (grade E), with no length, climb or time. ORMA walks it there and back on the same path: 5.3 km with 532 m of climb, about 3 h 30, all measured by ORMA on the line.",
  "elevationText": "Official one way: grade E, between Sorgenti Zonia and Forcella Zonia (Regione del Veneto, Elenco regionale dei sentieri alpini, DGR 952/2016, path 462, province BL). There and back on the same path: 5.3 km with 532 m of climb in all, about 3 h 30, measured by ORMA (OSM line, EU-DEM 25 m, DIN 33466).",
  "photo": null,
  "photoWanted": "no Commons or Mapillary photo within 30 m of the line was found",
  "shade": 46,
  "heat": "moderate",
  "hazards": [
   "Selva di Cadore asks for dogs on a lead in public places, and a muzzle on large dogs",
   "About 3.2 km of the walk is mountain path (T2): stony or rooty in places, so take it slowly, keep your dog close where the path is narrow and take care on the way down",
   "From late autumn to spring the path can hold snow and ice"
  ],
  "terrainType": "Forest track and mountain path",
  "shadeDesc": "Some shade: woods for part of the way, open slopes and meadows for the rest.",
  "terrainDesc": "A quiet CAI path in the Val Fiorentina: from Sorgenti Zonia (about 1,712 m) through woods and open meadows to Forcella Zonia (about 2,223 m).",
  "waterDesc": "No fountain or spring is mapped on the way: bring water and a bowl for your dog.",
  "dogNotes": "Keep your dog on a lead for the whole walk and carry a muzzle if your dog is large: Selva di Cadore’s regulation requires both in public places.",
  "tips": "Start at Sorgenti Zonia: 2.6 km and about 521 m of climbing to Forcella Zonia, then the same way back, about 3 h 30 in all, measured by ORMA.",
  "desc": "CAI path 462 from Sorgenti Zonia through woods and open meadows to Forcella Zonia at about 2,223 m: 5.3 km there and back with 532 m of climb, about 3 h 30.",
  "sources": [
   "Comune di Selva di Cadore, Regolamento di Polizia Rurale (Allegato A to Delibera CC n. 6 of 14 May 2026, in force 5 June 2026), Art. 26: “I cani devono sempre essere tenuti al guinzaglio con lunghezza non superiore a cm. 80 e se di grossa taglia o di indole mordace, anche muniti di museruola”. Exempt: hunting dogs in open country with the hunter, sheepdogs with the flock, police and rescue dogs. The commune's own wording, general (rural-police regolamento, no place limit)."
  ],
  "links": [
   {
    "label": "Comune di Selva di Cadore, Amministrazione Trasparente, Delibera CC 6/2026 'Approvazione del nuovo regolamento di polizia rurale' (Allegato A, Art. 26)",
    "url": "https://selvadicadore.trasparenza-valutazione-merito.it/web/trasparenza/papca-g/-/papca/display/3076063"
   }
  ],
  "line": {
   "guidefile": "holds-muzzle-1/ven-BL462.gpx",
   "km": 5.3,
   "ascent": 532,
   "time": "3:30"
  },
  "itName": "Forcella Zonia da Sorgenti Zonia",
  "it": {
   "gloss": "il sentiero CAI 462 da Sorgenti Zonia in Val Fiorentina, su tra boschi e prati aperti fino alla Forcella Zonia, e ritorno per la stessa via",
   "desc": "Il sentiero CAI 462 da Sorgenti Zonia tra boschi e prati aperti fino alla Forcella Zonia a circa 2.223 m: 5,3 km andata e ritorno con 532 m di dislivello, circa 3 h 30.",
   "tips": "Parti da Sorgenti Zonia: 2,6 km e circa 521 m di salita fino alla Forcella Zonia, poi ritorno per la stessa via, circa 3 h 30 in tutto, misurate da ORMA.",
   "terrainType": "Strada forestale e sentiero di montagna",
   "shadeDesc": "Un po’ d’ombra: bosco per una parte del percorso, pendii e prati aperti per il resto.",
   "terrainDesc": "Un tranquillo sentiero CAI in Val Fiorentina: da Sorgenti Zonia (circa 1.712 m) tra boschi e prati aperti fino alla Forcella Zonia (circa 2.223 m).",
   "waterDesc": "Lungo il percorso non risultano fontane o sorgenti: porta acqua e una ciotola per il cane.",
   "dogNotes": "Tieni il cane al guinzaglio per tutto il percorso e porta la museruola se il cane è di grossa taglia: il regolamento di Selva di Cadore chiede entrambi nei luoghi pubblici.",
   "startLabel": "La Sorgenti Zonia, dove inizia il sentiero CAI 462",
   "start": "Parti da Sorgenti Zonia (circa 1.712 m), dove il sentiero CAI 462 inizia vicino alla strada; parcheggia con cura dove è consentito.",
   "sequence": "Segui i segnavia bianco-rossi del sentiero CAI 462 in direzione della Forcella Zonia. Arriva alla Forcella Zonia (circa 2.223 m) dopo 2,6 km. Torna per la stessa via.",
   "switches": "Segnavia CAI 462 da Sorgenti Zonia; fino alla Forcella Zonia; ritorno per la stessa via.",
   "hazards": [
    "Selva di Cadore chiede i cani al guinzaglio nei luoghi pubblici, e la museruola per i cani di grossa taglia",
    "Circa 3,2 km del percorso sono sentiero di montagna (T2), a tratti sassoso o con radici: vai piano, tieni il cane vicino dove il sentiero è stretto e fai attenzione in discesa",
    "Dal tardo autunno alla primavera il sentiero può avere neve e ghiaccio"
   ]
  },
  "source": SRC_VEN
 }
];

module.exports = {
  batch: "Muzzle-rule holds batch 1 (OSM east lane walks: CAI/SAT waymarked paths, CAI FVG path pages, Veneto list of alpine paths)",
  at: "2026-12-11T15:00:00.000Z",
  source: SRC_OSM,
  countNote: "with 15 walks held for a commune lead-and-muzzle rule and built with a muzzle line (owner, 11 Dec 2026), on CAI and SAT paths in Veneto, Trentino and Friuli, drawn from the OSM waymarked line with figures measured by ORMA.",
  walks,
};

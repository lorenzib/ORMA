// Glarus + Obwalden batch 1 (Outdooractive publishers VISIT Glarnerland AG, queue row 73, and Obwalden Tourismus,
// queue row 84; each walk keeps its own publisher). Pre-screens scouting/prescreen/visit-glarnerland-ag.md and
// obwalden-tourismus.md; all 13 walks worth reading were read (German and Italian pages) on 11 December 2026 (shared
// notes, screen-glarus-obwalden/; NOTES.md there lists every walk). Built: Haldimattstock Rundtour (Obwalden Tourismus).
// Held, VISIT Glarnerland: Braunwald walks need the Braunwaldbahn funicular to car-free Braunwald or the Grotzenbüel
// gondola (Nussbüel 31772028 and 812239316, Panoramawanderung 816 31731310, Oberblegisee 810 31735422, Orenplatte
// 38469283); Mettmensee 59873716 (Kies–Mettmen cable car), Tschinglen flower path 57377652 (Tschinglen cable car),
// Schiben Weissenberge 35769394 (Matt–Weissenberge cable car); Urnerboden–Braunwald 38589206 and Braunwald–Leuggelen–
// Schwändi 32505768 (one way, 17.6 and 26.8 km there and back); Bergweg Linthal–Braunwald 38589647 (asphalt or
// shortcut for the last stretch: variant wording); Gamperduner Stäfeli 64804348 (winter path, page status closed,
// open only with good snow). No photo hunted: the walk has the map picture (owner, 10 Dec 2026).
'use strict';

const OA = id => `https://www.outdooractive.com/de/r/${id}`;
const BOARD_MONTHS = (months, name, oa) => ({ months, source: { label: `Obwalden Tourismus, ${name} (Outdooractive, best season)`, url: OA(oa), accessedAt: '2026-12-11' } });

const OWT = {
  name: 'Obwalden Tourismus',
  publisher: 'Obwalden Tourismus (the cantonal tourist board, on Outdooractive)',
  operator: 'Obwalden Tourismus',
  authority: 'Obwalden Tourismus',
  portal: 'Obwalden Tourismus on Outdooractive',
  tag: 'tourist board',
};

const GISWIL = 'Gemeinde Giswil, Reglement über das Halten von Hunden und die Hundesteuer (GSR 808, 28 November 1994, as amended 17 September 2018), art. 4 para. 1: dogs on a lead (d) on paths and hiking trails before meeting people, animals or vehicles, (e) in and along forests from mid-March to the end of June, (f) where signed, namely in wildlife rest zones and nature reserves; art. 3: no dogs in cemeteries, pools, school sports grounds and playgrounds (none on the walk); https://www.giswil.ch/_doc/5043964 (listed on https://www.giswil.ch/reglemente)';
const OW_WRZ = 'Canton Obwalden, Reglement über die kantonalen Wildruhezonen (GDB 651.150, 21 January 2014, as of 1 August 2021), art. 3 and 4: in zones no. 1 to 7 from 1 December to 15 July only on marked paths, and dogs on a lead; zones no. 6 Teufimatt and no. 7 Ross- und Dälenboden (Giswil) on this walk; https://ow.lexwork.naz.ch/de/dta/651.150.pdf; perimeters from geo.admin.ch (ch.bafu.wrz-wildruhezonen_portal), 11 December 2026';
const PROTECTED = 'geo.admin.ch (Swiss federal geoportal), 11 December 2026: federal hunting reserves, wildlife rest zones, raised bogs, fens, moorlands, floodplains, dry meadows, amphibian sites, BLN, Ramsar and Emerald sites and forest reserves checked along the line (identify call proved with the Aletsch BLN control point); no federal hunting reserve; the Glaubenberg moorland, the BLN Flyschlandschaft Haglere – Glaubenberg – Schlieren and the federal moor inventories have no dog rule of their own; findings in the audit comment';

const walks = [
  {
    id: "obwalden-haldimattstock",
    oaId: "44513365",
    name: "From Glaubenbielen through the moors and over the Haldimattstock ridge",
    slug: "haldimattstock",
    gloss: "a long loop from Glaubenbielen above Giswil, through protected fens and open forest to the Looegg and back along the grassy ridge of the Haldimattstock, with wide views over the Obwalden and Entlebuch mountains",
    pageName: "Haldimattstock Rundtour",
    quote: "Mittel · Strecke 13,1 km · Dauer 4:16 h · Aufstieg 508 hm · Abstieg 508 hm · Höchster Punkt 1.794 m · Tiefster Punkt 1.488 m",
    loop: true,
    shape: "lollipop",
    season: BOARD_MONTHS([7, 8, 9, 10], "Haldimattstock Rundtour", '44513365'),
    area: "Glaubenbielen – Haldimattstock (Giswil)",
    km1: 13.1,
    distance: 13.1,
    elevation: 508,
    hours: "4.27",
    comment: "A loop as the board draws it: 13.1 km, 508 m up and down, 4:16 h, Mittel. Drawn 12.86 km on 26 OSM ways, guide on the line 99% (98.6%), line on the guide 99%; a lollipop: the first 0.9 km from the Glaubenbielen car park to the Rübihütte signpost is walked again on the way back, as the board’s own line goes (walkedTwice; dry run clean with it). North past the Rübiseeli on the restored log path (Prügelweg) through fens and open forest by the Unterwengen and Ror alps to Loo, up to the Looegg, south along the ridge over the Haldimattstock (1,792 m) and down by the Nünalp, the Heimegg and the Rotspitz to the Glaubenbielen alp huts: a nature walk. Commune: Giswil (OW) along the whole line (geo.admin.ch commune layer, 15 sample points). Roads: none tertiary or bigger (the Panoramastrasse is only crossed at the car park); lanes 18% (the asphalt Glaubenbielen service road, 0.9 km each way, and a gravel service road near the end). OSM: T2 (mountain_hiking) 3.1 km, km 6.1 to 8.9 along the ridge; no T3. Protected areas (geo.admin.ch, identify call proved with the Aletsch BLN control point): BLN 1608 Flyschlandschaft Haglere – Glaubenberg – Schlieren over the whole line; Glaubenberg moorland of national importance over almost all of it; Rormettlen fen (about 2.5 km), Totmoos and Rossboden/Looegg fens, Nördlich Haldimattstock raised bogs (about 0.6 km), Glaubenbielen Ribihütte amphibian site (the Rübiseeli, km 1.0), Rossboden forest reserve (touched, 0.09 km); the cantonal wildlife rest zones no. 7 Ross- und Dälenboden (about 0.7 km between km 3.0 and 5.2) and no. 6 Teufimatt (about 0.5 km between km 8.0 and 8.6), where dogs must be on a lead and walkers stay on marked paths from 1 December to 15 July (OW GDB 651.150 art. 3 and 4); no federal hunting reserve. Giswil dog regulation GSR 808 art. 4: lead on paths before meeting people, animals or vehicles, in and along forests mid-March to end of June, and in signed rest and nature zones. Start at the Glaubenbielen car park and PostBus stop on the Panoramastrasse Giswil–Sörenberg (a pass road closed in winter). Shade 10%. Board months July to October. Map picture.",
    startLabel: "The Glaubenbielen car park",
    guidance: {
      mode: 'landmarks',
      start: "Start at the Glaubenbielen car park on the Panoramastrasse between Giswil and Sörenberg, where the summer PostBus also stops (Glaubenbielen Parkplatz).",
      sequence: "From the car park follow the small road north to the Rübiseeli, a pond of national importance for amphibians. Carry on along the restored log path through fens and open forest, past the Unterwengen and Ror alps, to Loo, then climb over the alp to the Looegg. Turn south along the ridge to the Haldimattstock, at 1,792 m, with a view all round. Follow the flat ridge on, then drop past the Nünalp and over the Heimegg to the Rotspitz, and go down steeply to the Glaubenbielen alp huts and its alp café. Walk back along the small road to the car park.",
      switches: "From the car park north to the Rübiseeli; on the log path by Unterwengen and Ror to Loo; up to the Looegg; south along the ridge over the Haldimattstock; down by the Nünalp, the Heimegg and the Rotspitz to the Glaubenbielen alp huts; back along the small road.",
    },
    routeNumbers: "From the Glaubenbielen car park north by the Rübiseeli on the log path to Loo and the Looegg, then south along the ridge over the Haldimattstock and down by the Heimegg and the Rotspitz back to Glaubenbielen, as Obwalden Tourismus describes it.",
    shapeNote: "A loop with a stem of about 0.9 km on the small road between the Glaubenbielen car park and the Rübihütte signpost, walked both ways, as the board draws it.",
    elevationText: "Official: 13.1 km, 508 m up and down, 4:16 h (Obwalden Tourismus on Outdooractive).",
    photo: null,
    photoWanted: "a photo of the ridge path on the Haldimattstock or the log path through the Glaubenbielen fens",
    walkedTwice: [
      { from: 0, to: 0.87, note: "The small road from the Glaubenbielen car park to the Rübihütte signpost on the way out, as the board’s own line goes." },
      { from: 11.95, to: 12.86, note: "The same small road back from the Rübihütte signpost to the car park, as the board’s own line goes." },
    ],
    shade: 10,
    heat: "moderate",
    hazards: ["About 3.1 km along the ridge from the Looegg over the Haldimattstock is a mountain path (graded T2): wear proper shoes and keep your dog close", "The descent from the Rotspitz to the Glaubenbielen alp huts is steep: take it slowly with your dog", "The log path through the fens is slippery when wet, and the moors are protected: keep your dog on the path", "Cattle graze the alps in summer: keep your dog on a lead near the herds"],
    terrainType: "Moor log path, alp tracks and ridge path",
    shadeDesc: "Almost all open moor, alp and ridge, with only short stretches of thin forest.",
    terrainDesc: "A small asphalt road at the start, then a log path and alp tracks through fens and open forest, a mountain path along a grassy ridge and a steep descent back to the alp huts.",
    waterDesc: "A spring by the path about 1.3 km from the start and streams in the moors on the way out; nothing on the ridge. The alp café at Glaubenbielen and the Jänzimatt alp shop by the car park sell food and drinks. Bring water and a bowl.",
    dogNotes: "Giswil asks for a lead on paths before you meet people, animals or vehicles, which here includes the herds on the alps, and in and along the forest from mid-March to the end of June. In the two wildlife rest zones on the walk, Ross- und Dälenboden and Teufimatt, dogs must be on a lead and stay on the paths from 1 December to 15 July.",
    tips: "Start at Glaubenbielen: a 13.1 km loop with 508 m of climb, about 4 h 15. The Panoramastrasse to the start is closed in winter; the board suggests July to October.",
    desc: "A long moor and ridge loop from Glaubenbielen: a log path through protected fens, then a grassy ridge over the Haldimattstock with a view all round. 13.1 km, about 4 h 15.",
    sources: [GISWIL, OW_WRZ, PROTECTED],
    links: [],
    line: { km: 13.1, ascent: 508, time: "4:16" },
    source: OWT,
    itName: "Da Glaubenbielen tra le torbiere e sulla cresta dell’Haldimattstock",
    it: {
      gloss: "un lungo anello da Glaubenbielen sopra Giswil, tra paludi protette e bosco rado fino alla Looegg e di ritorno lungo la cresta erbosa dell’Haldimattstock, con ampie vedute sui monti di Obvaldo e dell’Entlebuch",
      desc: "Un lungo anello tra torbiere e cresta da Glaubenbielen: un sentiero di tronchi tra paludi protette, poi una cresta erbosa sull’Haldimattstock con vista a 360 gradi. 13,1 km, circa 4 h 15.",
      tips: "Parti da Glaubenbielen: un anello di 13,1 km con 508 m di dislivello, circa 4 h 15. La Panoramastrasse fino alla partenza è chiusa d’inverno; l’ente consiglia da luglio a ottobre.",
      terrainType: "Sentiero di tronchi nella torbiera, strade d’alpeggio e sentiero di cresta",
      shadeDesc: "Quasi tutto su torbiere, alpeggi e cresta aperti, con solo brevi tratti di bosco rado.",
      terrainDesc: "Una stradina asfaltata all’inizio, poi un sentiero di tronchi e strade d’alpeggio tra paludi e bosco rado, un sentiero di montagna lungo una cresta erbosa e una discesa ripida fino alle baite.",
      waterDesc: "Una sorgente accanto al sentiero a circa 1,3 km dalla partenza e ruscelli nelle torbiere all’andata; sulla cresta niente. Il ristoro d’alpe di Glaubenbielen e lo spaccio dell’alpe Jänzimatt vicino al parcheggio vendono cibo e bevande. Porta acqua e una ciotola.",
      dogNotes: "Giswil chiede il guinzaglio sui sentieri prima di incontrare persone, animali o veicoli, quindi anche vicino alle mandrie sugli alpeggi, e dentro e lungo il bosco da metà marzo a fine giugno. Nelle due zone di quiete per la fauna lungo il percorso, Ross- und Dälenboden e Teufimatt, i cani vanno tenuti al guinzaglio e sui sentieri dal 1° dicembre al 15 luglio.",
      startLabel: "Il parcheggio di Glaubenbielen",
      start: "Parti dal parcheggio di Glaubenbielen sulla Panoramastrasse tra Giswil e Sörenberg, dove d’estate ferma anche l’AutoPostale (Glaubenbielen Parkplatz).",
      sequence: "Dal parcheggio segui la stradina verso nord fino al Rübiseeli, uno stagno di importanza nazionale per gli anfibi. Prosegui sul sentiero di tronchi restaurato tra paludi e bosco rado, oltre gli alpeggi di Unterwengen e Ror, fino a Loo, poi sali attraverso l’alpe fino alla Looegg. Volta a sud lungo la cresta fino all’Haldimattstock, a 1.792 m, con una vista tutt’intorno. Segui ancora la cresta piatta, poi scendi oltre la Nünalp e per la Heimegg fino al Rotspitz, e cala ripidamente fino alle baite di Glaubenbielen e al suo ristoro d’alpe. Rientra lungo la stradina al parcheggio.",
      switches: "Dal parcheggio a nord fino al Rübiseeli; sul sentiero di tronchi per Unterwengen e Ror fino a Loo; su fino alla Looegg; a sud lungo la cresta oltre l’Haldimattstock; giù per la Nünalp, la Heimegg e il Rotspitz fino alle baite di Glaubenbielen; ritorno lungo la stradina.",
      hazards: ["Circa 3,1 km lungo la cresta dalla Looegg oltre l’Haldimattstock sono un sentiero di montagna (grado T2): indossa scarpe adatte e tieni il cane vicino", "La discesa dal Rotspitz alle baite di Glaubenbielen è ripida: affrontala con calma insieme al cane", "Il sentiero di tronchi tra le paludi è scivoloso quando è bagnato, e le torbiere sono protette: tieni il cane sul sentiero", "D’estate le mucche pascolano sugli alpeggi: vicino alle mandrie tieni il cane al guinzaglio"],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oaId);

module.exports = {
  batch: 'Glarus + Obwalden batch 1 (VISIT Glarnerland AG and Obwalden Tourismus on Outdooractive)',
  at: '2026-12-11T23:45:00.000Z',
  source: { ...OWT, header: () => 'Obwalden Tourismus on Outdooractive, queue row 84 (screened with VISIT Glarnerland AG, row 73), 11 December 2026; Giswil dog regulation (GSR 808 art. 4) and the Obwalden wildlife rest zones (GDB 651.150)' },
  countNote: 'with the first Obwalden walk, the Haldimattstock loop from Glaubenbielen above Giswil (map picture until a photo comes).',
  walks,
};

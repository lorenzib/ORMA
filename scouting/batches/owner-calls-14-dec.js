// Owner calls of 14 December 2026: four walks held earlier for a lift start or for missing winter months, built now
// under the owner's three calls of that day: (1) a funicular counts like a train, so car-free Braunwald (Glarus),
// reached only by the Braunwaldbahn, is not a lift start; (2) a one-way walk whose top end is a lift station is built
// there and back from its valley end, on foot, riding no lift (the lift is a landmark only); (3) a prepared winter
// path with no board months is built with November–April. Pages re-read in German and Italian, lines redrawn and
// roads, grade, shade, communes, dog rules and federal protected areas (geo.admin.ch, proven on the Aletsch control
// point) checked on 14 December 2026 (shared notes, screen-owner-calls-14-dec/NOTES.md). Built: Braunwald – Nussbüel
// (VISIT Glarnerland, the barrier-free page 812239316; the summer page 31772028 is the same line and is not built
// twice), Grindelwald – Aellfluh – Bort (Grindelwald Tourismus Nr. 14, reversed to start in Grindelwald), the Kugelweg
// from Reuti to Bidmi (Haslital Tourismus, reversed to start in Reuti) and the Foisching winter walk from Niederau
// (Wildschönau Tourismus). The two reversed walks draw from the board's own line written backwards
// (owner-calls-14-dec/*.gpx). No photo hunted: every walk has the map picture (owner, 10 Dec 2026).
'use strict';

const OA = id => `https://www.outdooractive.com/de/r/${id}`;
const BOARD_MONTHS = (months, name, oa, who) => ({ months, source: { label: `${who}, ${name} (Outdooractive, best season)`, url: OA(oa), accessedAt: '2026-12-14' } });

const GLARNERLAND = {
  name: 'VISIT Glarnerland',
  publisher: 'VISIT Glarnerland AG (the tourist board of the canton of Glarus, on Outdooractive)',
  operator: 'VISIT Glarnerland AG',
  authority: 'VISIT Glarnerland AG',
  portal: 'VISIT Glarnerland AG on Outdooractive',
  tag: 'tourist board',
};
const GRINDELWALD = {
  name: 'Grindelwald Tourismus',
  publisher: 'Grindelwald Tourismus (the tourist board of Grindelwald, Jungfrau Region, on Outdooractive)',
  operator: 'Grindelwald Tourismus',
  authority: 'Grindelwald Tourismus',
  portal: 'Grindelwald Tourismus on Outdooractive',
  tag: 'tourist board',
};
const HASLITAL = {
  name: 'Haslital Tourismus',
  publisher: 'Haslital Tourismus (the tourist board of Meiringen, Hasliberg, Innertkirchen and Guttannen, on Outdooractive)',
  operator: 'Haslital Tourismus',
  authority: 'Haslital Tourismus',
  portal: 'Haslital Tourismus on Outdooractive',
  tag: 'tourist board',
};
const WS = {
  name: 'Wildschönau',
  publisher: 'Wildschönau Tourismus (on Outdooractive)',
  operator: 'Wildschönau Tourismus',
  authority: 'Wildschönau Tourismus',
  portal: 'Wildschönau Tourismus on Outdooractive',
  tag: 'tourist board',
  pageLabel: w => `Wildschönau Tourismus on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Wildschönau, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Wildschönau on Outdooractive, ${w.pageName}`,
};

// ---- Glarus (read 14 December 2026 on gesetze.gl.ch)
const GL_FOREST = 'Canton of Glarus, Jagdverordnung (GS VI E/211/2, of 27 June 1990), Art. 30 para. 1: „Alle Hunde sind im Wald und den Waldrändern entlang an der Leine zu führen oder angebunden zu halten“ (all year; exceptions only for hunting, herding and recognised working dogs on duty); the canton’s note of 16 September 2015 on the lead rule confirms it applies in the whole canton outside the federal hunting reserves; https://gesetze.gl.ch/app/de/texts_of_law/VI%20E%2F211%2F2';
const GL_TSCHG = 'Canton of Glarus, Einführungsgesetz zum Tierschutzgesetz und zum Tierseuchengesetz (GS IV G/3/2, of 6 May 2012), Art. 31 para. 1: a lead in public buildings, on busy roads, “in öffentlichen Verkehrsmitteln, an Haltestellen und auf Bahnhöfen” (on the Braunwaldbahn and at its stations), on school, play and sports grounds, and at places the commune signs; https://gesetze.gl.ch/app/de/texts_of_law/IV%20G%2F3%2F2';
const GL_WRZ = 'Canton of Glarus, Wildruhezonenverordnung (GS VI E/22/7, of 25 October 2016), Art. 6 para. 1 lit. a: lead during the rest period; geo.admin.ch (ch.bafu.wrz-wildruhezonen_portal, 14 December 2026, control point Aletsch 8.03,46.43 returned the BLN): the walk crosses the cantonal wildlife rest zone Bräch (no. 16.00, “Betreten oder befahren nur auf Pisten, Loipen und eingezeichneten Wegen oder Routen, Leinenpflicht”, 21 December–30 April) for about 0.5 km each way, outside the walk’s May–October season; no federal hunting reserve, moor, dry meadow, floodplain or BLN area; https://gesetze.gl.ch/app/de/texts_of_law/VI%20E%2F22%2F7';
const GL_COMMUNE = 'Gemeinde Glarus Süd (Braunwald): the commune’s regulation list (glarus-sued.ch) refused automated reading on 14 December 2026 (HTTP 403); no commune dog rule was found in its published regulations by search, and the cantonal law already asks for a lead in and along the woods';

// ---- Bern (as oberland-1.js, 11 December 2026)
const BE_LAW = 'Canton of Bern dog law (Hundegesetz, BSG 916.31, version of 1 April 2021), Art. 7 Abs. 1 lit. d: dogs must be on a lead “beim Betreten von Weiden, auf denen sich Nutztiere aufhalten (bestossene Weiden)”, on pastures where livestock is grazing; lit. c also asks for a lead at stations and stops; https://www.belex.sites.be.ch/app/de/texts_of_law/916.31';
const GRINDELWALD_RULE = 'Einwohnergemeinde Grindelwald, Polizeireglement (in force 1 January 2016, amended 30 November 2018), Art. 29 para. 2: dogs under constant supervision; Art. 30: a lead only where the council or the cantonal vet orders it (no standing lead zone on this walk); read 11 December 2026; https://www.gemeinde-grindelwald.ch/wp-content/uploads/2020/06/Polizeireglement_2016.pdf';
const HASLIBERG_RULE = 'Gemeinde Hasliberg: no dog or police regulation in its list of regulations (https://www.hasliberg.ch/reglemente, read 11 December 2026), so only the cantonal rule applies';
const PROT_BORT = 'geo.admin.ch (Swiss federal geoportal), 14 December 2026, the whole line checked against the federal hunting reserves, wildlife rest zones, raised bogs, fens, moorland, dry meadows, BLN landscapes and floodplains (control point Aletsch 8.03,46.43 returned BLN Berner Hochalpen und Aletsch-Bietschhorn-Gebiet): nothing on the line';
const PROT_KUGELWEG = 'geo.admin.ch (Swiss federal geoportal), 14 December 2026, the whole line checked against the federal hunting reserves, wildlife rest zones, raised bogs, fens, moorland, dry meadows, BLN landscapes and floodplains (control point Aletsch 8.03,46.43 returned the BLN): about 20 m each way along the edge of the Schlüöcht dry meadow (federal inventory no. 12306, no dog rule); nothing else';

// ---- Tyrol (as tyrol-2.js, 11 December 2026)
const HUNT = 'Under the Tyrolean hunting law a dog found out of control and chasing game may be shot.';
const HUNT_IT = 'Secondo la legge tirolese sulla caccia, un cane fuori controllo che insegue la selvaggina può essere abbattuto.';
const TYROL_DEFAULT = 'in the village Tyrolean law requires a lead or a muzzle, and both on buses. On grazed pasture, Tyrolean law (Almschutzverordnung § 2) asks for a short lead; if cattle threaten, let the dog go and move away. ' + HUNT;
const TYROL_DEFAULT_IT = 'in paese la legge tirolese chiede guinzaglio o museruola, e tutti e due sugli autobus. Sui pascoli con il bestiame, la legge tirolese (Almschutzverordnung § 2) chiede il guinzaglio corto; se le mucche minacciano, lascia andare il cane e allontanati. ' + HUNT_IT;
const TYROL_SOURCES = [
  'Tiroler Landes-Polizeigesetz § 6a (LGBl. 60/1976 as amended by LGBl. 23/2025): lead or muzzle in public places in built-up areas, lead and muzzle on public transport',
  'Tiroler Almschutzverordnung § 2 (LGBl. 71/2020): short lead on alpine pastures while they are grazed',
  'Tyrol protected areas: no Tyrolean nature-protection order in RIS has a dog rule (RIS Landesrecht full-text search for „Hund“, 1 December 2026)',
];
const WILDSCHOENAU_RULE = 'Gemeinde Wildschönau, “Information Hund” (wildschoenau.gv.at, Bürgerservice, https://www.wildschoenau.gv.at/fileadmin/daten-gde/gemeindeamt/buergerservice/Infos/Hundeinfo.pdf, read 11 December 2026): „In der Gemeinde Wildschönau gibt es derzeit außerhalb des bebauten Gebietes keine Leinen- bzw. Maulkorbpflicht“ (the first 0.3 km in Niederau)';
const HOPFGARTEN_RULE = 'Marktgemeinde Hopfgarten im Brixental (from about km 0.3 to the turning point at Little Canada): its list of ordinances (https://www.hopfgarten-brixental.gv.at/Gemeindeamt/Verordnungen, read 14 December 2026) has a dog-tax ordinance but no lead or muzzle order, and its notice board (Amtstafel) lists no dog order; so the Tyrol default applies';

const walks = [
  {
    id: 'glarnerland-braunwald-nussbuel',
    oaId: '812239316',
    name: 'From Braunwald to the Nussbüel and back',
    slug: 'braunwald-nussbuel-and-back',
    gloss: 'an easy there-and-back from car-free Braunwald, at the top of its funicular above Linthal, through spruce woods and alp meadows past small mountain streams to the Nussbüel inn, facing the Ortstock and the Glarus Alps',
    pageName: 'Nussbüel: Naturerlebnis auf barrierefreiem Weg (825)',
    quote: 'Leicht · Strecke 3,6 km · Dauer 1:15 h · Aufstieg 100 hm · Abstieg 90 hm · Höchster Punkt 1.267 m · Tiefster Punkt 1.206 m · „Die Nussbüel-Wanderung ab Bergstation und zurück ist ca. 7 km lang, hat 200 Höhenmeter Auf- und Abstieg und wird mit 2 Std. 25 Min. angegeben.“',
    loop: false,
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Nussbüel: Naturerlebnis auf barrierefreiem Weg (825)', '812239316', 'VISIT Glarnerland AG'),
    area: 'Braunwald – Nussbüel',
    km1: 3.6,
    distance: 7.2,
    elevation: 190,
    hours: '2.42',
    comment: 'The board publishes the walk one way in its header (3.6 km, 100 m up, 90 m down, 1:15 h, Leicht) and there and back in its text (“ab Bergstation und zurück … ca. 7 km … 200 Höhenmeter Auf- und Abstieg … 2 Std. 25 Min.”, “Rückweg: gleicher Weg zurück zur Bergstation”): built there and back, 7.2 km, 190 m up and down, with the board’s own round-trip time of 2:25. Drawn 7.24 km on OSM ways, guide 100% / line 100%, a clean out-and-back (swissALTI3D 1,206–1,266 m). The board’s summer page Sommer-Wanderung Nussbüel 825 (OA 31772028) is the same line (100% both ways) and is not built twice; its list of onward routes from the Nussbüel to the Urnerboden is an onward option, not a variant. Start: the top station of the Braunwaldbahn funicular in car-free Braunwald, a railway under the owner’s call of 14 December 2026 (train to Linthal Braunwaldbahn, then the funicular). Commune: Glarus Süd (geo.admin.ch, every point). Roads: no tertiary or bigger road (Braunwald is car-free); lanes 36% (the paved village lanes of Braunwald and the Bräch alp road), the rest forest and alp track; a nature walk through woods and meadows to an alp inn. OSM: no T2; the board’s barrier-free (wheelchair) route. Dogs: Glarus law asks for a lead in and along the woods all year, and on the funicular and at its stations. Protected areas (geo.admin.ch, control point Aletsch): about 0.5 km each way in the cantonal wildlife rest zone Bräch (no. 16.00, paths only and lead from 21 December to 30 April, outside the walk’s season); nothing else. Shade 38%. Board months May to October. No lift on the walk; the Niederschlacht chair lift station is passed. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'The top station of the Braunwaldbahn funicular in Braunwald',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the top station of the Braunwaldbahn in Braunwald, the car-free village above Linthal (train to Linthal Braunwaldbahn, then the funicular; parking at the valley station in Linthal).',
      sequence: 'From the funicular station follow the signs for the Nussbüel. The way drops gently through the village past Niderschlacht, then runs almost level along a broad path through spruce woods and open meadows, past Figiberg, Rietberg and the Bräch alp, over small mountain streams and past wooden huts, with the Ortstock ahead. After about an hour you reach the Nussbüel inn with its sunny terrace. Walk back the same way to the funicular.',
      switches: 'From the Braunwaldbahn top station through the village past Niderschlacht; through woods and meadows past Rietberg and the Bräch alp to the Nussbüel inn; back the same way.',
    },
    routeNumbers: 'From the Braunwaldbahn top station, the signed way to the Nussbüel past Niderschlacht, Rietberg and the Bräch alp to the Nussbüel inn, then back the same way, as VISIT Glarnerland describes its barrier-free walk no. 825.',
    shapeNote: 'VISIT Glarnerland publishes the Nussbüel walk from the Braunwaldbahn top station to the Nussbüel inn and back the same way: about 7 km with 200 m up and down, 2 h 25 in its text. ORMA uses the same out-and-back: 7.2 km with 190 m up and down.',
    elevationText: 'Official: 3.6 km one way, 100 m up and 90 m down, 1 h 15, between 1,206 m and 1,267 m; there and back about 7 km, 200 m up and down, 2 h 25 (VISIT Glarnerland on Outdooractive). ORMA: 7.2 km there and back with 190 m up and down, 2 h 25 as the board gives it.',
    photo: null,
    photoWanted: 'a photo of the path from Braunwald to the Nussbüel, in the spruce woods or the meadows with the Ortstock behind',
    shade: 38,
    heat: 'moderate',
    hazards: [
      'Glarus law asks for a lead in the woods and along forest edges all year, which covers much of this walk: keep your dog on a lead there',
      'Keep your dog on a lead on the funicular and at its stations, as Glarus law asks',
      'Horse-drawn carriages and the odd service vehicle use the way to the Nussbüel: keep your dog close when they pass',
      'Cows may graze the Bräch alp and the meadows beside the path in summer: walk round the herds calmly with your dog close',
    ],
    terrainType: 'Broad forest and alp paths, village lanes',
    shadeDesc: 'Partly shaded: stretches of spruce forest alternate with sunny alp meadows.',
    terrainDesc: 'A broad, almost level way at about 1,200 to 1,270 m, first on the paved lanes of car-free Braunwald, then on a wide gravel path through woods and meadows; gentle ups and downs only, and the board’s barrier-free route.',
    waterDesc: 'Drinking fountain by the funicular station; small mountain streams cross the path; the Nussbüel inn at the turning point. Bring a bowl.',
    dogNotes: 'In the canton of Glarus keep your dog on a lead in the woods and along forest edges all year (cantonal hunting ordinance, Art. 30), which covers much of this walk, and on the funicular and at its stations.',
    tips: 'Take the train to Linthal and the Braunwaldbahn up to Braunwald: 7.2 km there and back with 190 m of climb, about 2 h 25. The Nussbüel inn at the turning point has a sunny terrace.',
    desc: 'An easy, almost level walk from car-free Braunwald through spruce woods and alp meadows, over small streams, to the Nussbüel inn and back, facing the Ortstock. 7.2 km there and back, about 2 h 25.',
    sources: [GL_FOREST, GL_TSCHG, GL_WRZ, GL_COMMUNE],
    links: [{ label: 'VISIT Glarnerland on Outdooractive, Sommer-Wanderung Nussbüel 825 (the same line, published one way)', url: OA('31772028') }],
    line: { km: 7.2, ascent: 190, time: '2:25' },
    source: GLARNERLAND,
    itName: 'Da Braunwald al Nussbüel e ritorno',
    it: {
      gloss: 'un’andata e ritorno facile da Braunwald, il paese senza auto in cima alla sua funicolare sopra Linthal, tra boschi di abeti e prati d’alpeggio oltre piccoli ruscelli di montagna fino alla locanda del Nussbüel, di fronte all’Ortstock e alle Alpi glaronesi',
      desc: 'Una passeggiata facile, quasi in piano, da Braunwald senza auto tra boschi di abeti e prati d’alpeggio, oltre piccoli ruscelli, fino alla locanda del Nussbüel e ritorno, di fronte all’Ortstock. 7,2 km andata e ritorno, circa 2 h 25.',
      tips: 'Prendi il treno fino a Linthal e la Braunwaldbahn fino a Braunwald: 7,2 km andata e ritorno con 190 m di dislivello, circa 2 h 25. La locanda del Nussbüel, dove si torna indietro, ha una terrazza al sole.',
      terrainType: 'Ampi sentieri nel bosco e d’alpeggio, stradine del paese',
      shadeDesc: 'In parte all’ombra: tratti di bosco di abeti si alternano a prati d’alpeggio soleggiati.',
      terrainDesc: 'Un percorso ampio e quasi pianeggiante tra circa 1.200 e 1.270 m, prima sulle stradine asfaltate di Braunwald, paese senza auto, poi su un largo sentiero sterrato tra boschi e prati; solo saliscendi dolci, ed è il percorso senza barriere dell’ente turistico.',
      waterDesc: 'Fontana di acqua potabile presso la stazione della funicolare; piccoli ruscelli di montagna attraversano il sentiero; la locanda del Nussbüel al punto di ritorno. Porta una ciotola.',
      dogNotes: 'Nel Canton Glarona tieni il cane al guinzaglio nei boschi e lungo i margini del bosco tutto l’anno (ordinanza cantonale sulla caccia, art. 30), cosa che riguarda buona parte di questo percorso, e sulla funicolare e nelle sue stazioni.',
      startLabel: 'La stazione a monte della funicolare Braunwaldbahn a Braunwald',
      start: 'Parti dalla stazione a monte della Braunwaldbahn a Braunwald, il paese senza auto sopra Linthal (treno fino a Linthal Braunwaldbahn, poi la funicolare; parcheggio alla stazione a valle di Linthal).',
      sequence: 'Dalla stazione della funicolare segui le indicazioni per il Nussbüel. Il percorso scende dolcemente attraverso il paese oltre Niderschlacht, poi corre quasi in piano su un ampio sentiero tra boschi di abeti e prati aperti, oltre Figiberg, Rietberg e l’alpe Bräch, sopra piccoli ruscelli di montagna e accanto a baite di legno, con l’Ortstock davanti. Dopo circa un’ora arrivi alla locanda del Nussbüel con la sua terrazza al sole. Torna alla funicolare per la stessa via.',
      switches: 'Dalla stazione a monte della Braunwaldbahn attraverso il paese oltre Niderschlacht; tra boschi e prati oltre Rietberg e l’alpe Bräch fino alla locanda del Nussbüel; ritorno per la stessa via.',
      hazards: [
        'La legge glaronese chiede il guinzaglio nei boschi e lungo i margini del bosco tutto l’anno, cosa che riguarda buona parte di questo percorso: lì tieni il cane al guinzaglio',
        'Tieni il cane al guinzaglio sulla funicolare e nelle sue stazioni, come chiede la legge glaronese',
        'Carrozze a cavalli e qualche veicolo di servizio percorrono la via del Nussbüel: tieni il cane vicino quando passano',
        'D’estate le mucche possono pascolare sull’alpe Bräch e sui prati accanto al sentiero: aggira le mandrie con calma tenendo il cane vicino',
      ],
    },
  },
  {
    id: 'grindelwald-aellfluh-bort',
    oaId: '23431829',
    name: 'From Grindelwald over the Aellfluh to Bort and back',
    slug: 'grindelwald-aellfluh-bort-and-back',
    gloss: 'a there-and-back climb from Grindelwald village past the Tuftbach and through woods and meadows to the Aellfluh viewpoint and on over Nodhalten to Bort, facing the Eiger, the Wetterhorn and the Schreckhorn',
    pageName: 'Bort - Aellfluh - Tuftbach - Grindelwald Nr. 14',
    quote: 'Leicht · Strecke 6,4 km · Dauer 1:45 h · Aufstieg 130 hm · Abstieg 649 hm · Höchster Punkt 1.633 m · Tiefster Punkt 1.028 m',
    loop: false,
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Bort - Aellfluh - Tuftbach - Grindelwald Nr. 14', '23431829', 'Grindelwald Tourismus'),
    area: 'Grindelwald – Aellfluh – Bort',
    km1: 6.4,
    distance: 12.8,
    elevation: 779,
    hours: '5.92',
    comment: 'One way on the page, downhill from Bort (the middle station of the First gondola) to Grindelwald: 6.4 km, 130 m up, 649 m down, 1:45 h, Leicht. Built there and back from the valley end, on foot, riding no lift (owner call of 14 December 2026): 12.8 km, 779 m up and down; time measured 5:55 (DIN 33466 on EU-DEM 25 m: 12.57 km, 817 m up and down; swissALTI3D gives 750–759 m and 5:36; the board’s own up plus down, 779 m, is used, under the 810 m cap). Drawn 12.6 km from the board’s line written backwards (Grindelwald first), guide 100% / line 100%; the board’s own line goes out about 100 m to the Aellfluh viewpoint and back (km 3.25, and km 9.35 on the way down): declared side trips. Start: Grindelwald village by the sports centre, a few minutes from Grindelwald station (Bernese Oberland Railway). Commune: Grindelwald (geo.admin.ch, every point; Polizeireglement 2016: no general lead rule). Roads: about 75 m each way on the Dorfstrasse through the village centre (tertiary, about 150 m in all, under the 300 m limit); lanes 25% (Grindelwald village lanes to the Tuftbach, about 1.5 km each way, and the Bortweg at the top), the rest alp tracks and paths through woods and meadows: a nature walk that starts in a resort village. OSM: no sac_scale on the line; the page says Leicht and “recht steil” on the descent towards the Aellfluh. Protected areas (geo.admin.ch, control point Aletsch): none on the line. Shade 8% (OSM forest). Board months May to October. Bort is a landmark only. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'Grindelwald village, by the sports centre near the station',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Grindelwald village by the sports centre, a few minutes along the Dorfstrasse from Grindelwald station (Bernese Oberland Railway from Interlaken Ost; car parks Eiger+ and Sportzentrum).',
      sequence: 'Walk a short way along the Dorfstrasse past the station, then turn up on the Spillstattstrasse and the village lanes to the Tuftbach. Above the last chalets the way becomes a gravel track and then a path climbing quite steeply through woods and meadows past Sattelhalti; take the short spur to the Aellfluh viewpoint over the village and come back to the path. Climb on over the Strahlgässli to Nodhalten and its fire pit, then follow the alp road, fairly level now, to Bort, the middle station of the First gondola. At Bort turn round and walk back the same way to Grindelwald.',
      switches: 'Along the Dorfstrasse and up the village lanes to the Tuftbach; up through woods and meadows to the Aellfluh viewpoint and back to the path; on over Nodhalten to Bort; back the same way.',
    },
    routeNumbers: 'From Grindelwald village up past the Tuftbach, Sattelhalti and the Aellfluh viewpoint to Nodhalten and Bort, then back the same way, as Grindelwald Tourismus describes its walk no. 14 the other way round.',
    shapeNote: 'Grindelwald Tourismus publishes this walk one way on Outdooractive, downhill from Bort, the First gondola middle station, to Grindelwald (6.4 km, 130 m up and 649 m down, 1 h 45). ORMA walks it on foot from Grindelwald up to Bort and back the same way, riding no lift: 12.8 km with 779 m up and 779 m down. The time, about 5 h 55, is measured by ORMA.',
    elevationText: 'Official one way: 6.4 km, 130 m up and 649 m down, 1 h 45, between 1,028 m and 1,633 m (Grindelwald Tourismus on Outdooractive). There and back from Grindelwald: 12.8 km with 779 m up and 779 m down; about 5 h 55 measured by ORMA (DIN 33466), since the board times the walk downhill one way only.',
    photo: null,
    photoWanted: 'a photo of the path between the Aellfluh and Bort above Grindelwald, with the Eiger or the Wetterhorn behind',
    shade: 8,
    heat: 'moderate',
    sideTrips: [
      { km: 3.25, note: 'out to the Aellfluh viewpoint and back, about 100 m, as the board’s own line goes' },
      { km: 9.35, note: 'out to the Aellfluh viewpoint and back on the way down, as the board’s own line goes' },
    ],
    hazards: [
      'The walk starts on the Dorfstrasse through Grindelwald village, with cars and buses, and about 1.5 km of village lanes: keep your dog on a short lead there and at the station',
      'Cows graze the meadows and alps towards Nodhalten and Bort in summer: keep your dog on a lead on grazed pastures, as Bern law asks, and walk round the herds calmly',
      'The path between the Tuftbach and the Aellfluh is quite steep: take it slowly, especially on the way down, and keep your dog close',
      'The alp road from Nodhalten to Bort is used by farm vehicles: keep your dog close there',
    ],
    terrainType: 'Village lanes, alp tracks and forest paths',
    shadeDesc: 'Mostly open: meadows and alp pastures with short stretches of forest on the climb to the Aellfluh.',
    terrainDesc: 'Village lanes out of Grindelwald, then gravel tracks and a fairly steep path through woods and meadows to the Aellfluh and Nodhalten, and an alp road to Bort, between about 1,030 and 1,630 m.',
    waterDesc: 'A drinking fountain above the Tuftbach at about 1.4 km and fountains in the village; inns at Bort. Bring water for the climb.',
    dogNotes: 'In the canton of Bern, keep your dog on a lead on any pasture where cows, sheep or goats are grazing, and at stations and stops (cantonal dog law, Art. 7).',
    tips: 'Start in Grindelwald village: 12.8 km there and back with 779 m of climb, about 5 h 55. The climb comes first; the Aellfluh viewpoint and the fire pit at Nodhalten make good breaks, and the inns at Bort mark the turning point.',
    desc: 'A climb from Grindelwald village past the Tuftbach, through woods and meadows to the Aellfluh viewpoint and on over Nodhalten to Bort, then back the same way, with the Eiger, the Wetterhorn and the Schreckhorn across the valley. 12.8 km, 779 m of climb, about 5 h 55.',
    sources: [BE_LAW, GRINDELWALD_RULE, PROT_BORT],
    links: [],
    line: { km: 12.8, ascent: 779, time: '5:55', guidefile: 'owner-calls-14-dec/23431829-from-grindelwald.gpx' },
    source: GRINDELWALD,
    itName: 'Da Grindelwald per l’Aellfluh fino a Bort e ritorno',
    it: {
      gloss: 'una salita in andata e ritorno dal paese di Grindelwald oltre il Tuftbach, tra boschi e prati, fino al belvedere dell’Aellfluh e poi per Nodhalten fino a Bort, di fronte all’Eiger, al Wetterhorn e allo Schreckhorn',
      desc: 'Una salita dal paese di Grindelwald oltre il Tuftbach, tra boschi e prati fino al belvedere dell’Aellfluh e poi per Nodhalten fino a Bort, con ritorno per la stessa via, con l’Eiger, il Wetterhorn e lo Schreckhorn di fronte. 12,8 km, 779 m di dislivello, circa 5 h 55.',
      tips: 'Parti dal paese di Grindelwald: 12,8 km andata e ritorno con 779 m di dislivello, circa 5 h 55. La salita viene per prima; il belvedere dell’Aellfluh e il punto fuoco di Nodhalten sono buone soste, e le locande di Bort segnano il punto di ritorno.',
      terrainType: 'Stradine del paese, piste d’alpeggio e sentieri nel bosco',
      shadeDesc: 'Per lo più aperto: prati e pascoli d’alpeggio con brevi tratti di bosco nella salita verso l’Aellfluh.',
      terrainDesc: 'Stradine del paese per uscire da Grindelwald, poi piste sterrate e un sentiero abbastanza ripido tra boschi e prati fino all’Aellfluh e a Nodhalten, e una strada d’alpeggio fino a Bort, tra circa 1.030 e 1.630 m.',
      waterDesc: 'Una fontana di acqua potabile sopra il Tuftbach a circa 1,4 km e fontane in paese; locande a Bort. Porta acqua per la salita.',
      dogNotes: 'Nel Canton Berna tieni il cane al guinzaglio su ogni pascolo dove pascolano mucche, pecore o capre, e nelle stazioni e alle fermate (legge cantonale sui cani, art. 7).',
      startLabel: 'Il paese di Grindelwald, presso il centro sportivo vicino alla stazione',
      start: 'Parti dal paese di Grindelwald presso il centro sportivo, a pochi minuti lungo la Dorfstrasse dalla stazione di Grindelwald (Berner Oberland-Bahn da Interlaken Ost; parcheggi Eiger+ e Sportzentrum).',
      sequence: 'Percorri un breve tratto della Dorfstrasse oltre la stazione, poi sali per la Spillstattstrasse e le stradine del paese fino al Tuftbach. Sopra gli ultimi chalet il percorso diventa una pista sterrata e poi un sentiero che sale abbastanza ripido tra boschi e prati oltre Sattelhalti; fai la breve deviazione fino al belvedere dell’Aellfluh sul paese e torna sul sentiero. Prosegui in salita per lo Strahlgässli fino a Nodhalten e al suo punto fuoco, poi segui la strada d’alpeggio, ora quasi in piano, fino a Bort, stazione intermedia della cabinovia del First. A Bort torna indietro per la stessa via fino a Grindelwald.',
      switches: 'Lungo la Dorfstrasse e su per le stradine del paese fino al Tuftbach; su tra boschi e prati fino al belvedere dell’Aellfluh e di nuovo sul sentiero; avanti per Nodhalten fino a Bort; ritorno per la stessa via.',
      hazards: [
        'Il percorso parte sulla Dorfstrasse attraverso il paese di Grindelwald, con auto e autobus, e circa 1,5 km di stradine del paese: lì e in stazione tieni il cane al guinzaglio corto',
        'D’estate le mucche pascolano sui prati e sugli alpeggi verso Nodhalten e Bort: tieni il cane al guinzaglio sui pascoli con il bestiame, come chiede la legge bernese, e aggira le mandrie con calma',
        'Il sentiero tra il Tuftbach e l’Aellfluh è abbastanza ripido: affrontalo con calma, soprattutto in discesa, e tieni il cane vicino',
        'La strada d’alpeggio da Nodhalten a Bort è usata da mezzi agricoli: lì tieni il cane vicino',
      ],
    },
  },
  {
    id: 'haslital-kugelweg-reuti-bidmi',
    oaId: '50823026',
    name: 'The Kugelweg from Reuti up to Bidmi and back',
    slug: 'kugelweg-hasliberg-reuti-bidmi-and-back',
    gloss: 'a there-and-back on the Hasliberg from the village of Reuti up the Kugelweg, a meadow and forest path with thirteen wooden marble runs, to the Bidmi alp and its small lake, looking across the Haslital to the Engelhörner and the Wetterhorn',
    pageName: 'Kugelweg Hasliberg',
    quote: 'Strecke 3,3 km · Dauer 0:57 h · Aufstieg 5 hm · Abstieg 373 hm · Höchster Punkt 1.426 m · Tiefster Punkt 1.053 m · „Entlang des Wanderweges von der Mittelstation Bidmi zur Talstation Reuti erwarten Sie 13 spannende und abwechslungsreiche Kugelbahnen.“',
    loop: false,
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Kugelweg Hasliberg', '50823026', 'Haslital Tourismus'),
    area: 'Hasliberg – Reuti – Bidmi',
    km1: 3.3,
    distance: 6.6,
    elevation: 378,
    hours: '2.75',
    comment: 'One way on the page, downhill from Bidmi (the middle station of the Reuti–Bidmi–Mägisalp gondola) to Reuti: 3.3 km, 5 m up, 373 m down, 0:57 h, a signed path (“Der Weg ist signalisiert”). Built there and back from the valley end, on foot, riding no lift (owner call of 14 December 2026): 6.6 km, 378 m up and down; time measured 2:45 (DIN 33466 on EU-DEM 25 m: 6.44 km, 360/353 m, 2:43; swissALTI3D 364 m, 2:45). Drawn 6.46 km from the board’s line written backwards (Reuti first), guide 100% / line 100%, a clean out-and-back. Start: Hasliberg Reuti, PostBus stop and village (the board names the bus as the way in). A family theme path (thirteen wooden marble runs along the way; marbles sold at the lift desks and the Hotel Reuti) on a mountain path through meadows and small woods: a nature walk, not a village walk (path and track 75%, steps 3%). Commune: Hasliberg (geo.admin.ch, every point; no dog or police regulation). Roads: about 80 m each way on the Hasliberg road (no. 1111, tertiary) in Reuti, about 170 m in all, under the 300 m limit; lanes 19% (the Schletterstrasse out of Reuti and the Bidmistrasse at the top). OSM: sac_scale hiking (T1) on the marked stretch, no T2. Protected areas (geo.admin.ch, control point Aletsch): about 20 m each way along the Schlüöcht dry meadow (no dog rule); nothing else. Shade 2% (OSM forest). Board months May to October. Bidmi is a landmark only. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'Hasliberg Reuti, at the bus stop in the village',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Hasliberg Reuti bus stop in the village (PostBus from Meiringen or Brünig-Hasliberg; car park in Reuti).',
      sequence: 'From Reuti walk a few metres along the Hasliberg road, then turn up the Schletterstrasse and follow the signs for the Kugelweg and Bidmi. Past the last houses the path climbs through meadows and small woods, with wooden steps in places, past the numbered marble runs (they count down from 13 at Reuti to 1 at Bidmi) and under the gondola. It reaches the Bidmi alp by its small lake and the playground at the gondola middle station. At Bidmi turn round and walk back down the same way to Reuti.',
      switches: 'From Reuti up the Schletterstrasse to the Kugelweg; up through meadows and small woods past the marble runs to Bidmi; back the same way.',
    },
    routeNumbers: 'From Hasliberg Reuti, the signed Kugelweg up past its thirteen marble runs to Bidmi, then back down the same way, as Haslital Tourismus describes it the other way round.',
    shapeNote: 'Haslital Tourismus publishes the Kugelweg one way on Outdooractive, downhill from Bidmi, the gondola middle station, to Reuti (3.3 km, 5 m up and 373 m down, 0 h 57). ORMA walks it on foot from Reuti up to Bidmi and back the same way, riding no lift: 6.6 km with 378 m up and 378 m down. The time, about 2 h 45, is measured by ORMA.',
    elevationText: 'Official one way: 3.3 km, 5 m up and 373 m down, 0 h 57, between 1,053 m and 1,426 m (Haslital Tourismus on Outdooractive). There and back from Reuti: 6.6 km with 378 m up and 378 m down; about 2 h 45 measured by ORMA (DIN 33466), since the board times the path downhill one way only.',
    photo: null,
    photoWanted: 'a photo of the Kugelweg between Reuti and Bidmi on the Hasliberg, with one of the wooden marble runs or the view over the Haslital',
    shade: 2,
    heat: 'moderate',
    hazards: [
      'The walk starts with a few metres on the Hasliberg road through Reuti and a village lane with some traffic: keep your dog on a short lead there',
      'Cows graze the meadows round Bidmi in summer: keep your dog on a lead on grazed pastures, as Bern law asks, and walk round the herds calmly',
      'Families with children play at the marble runs along the path: keep your dog close and away from the rolling marbles',
      'Some stretches have wooden steps and the path is fairly steep in places: take it slowly on the way down',
    ],
    terrainType: 'Meadow and forest path with steps',
    shadeDesc: 'Almost all open: meadows on the sunny Hasliberg terrace, with only a few trees.',
    terrainDesc: 'A signed mountain path up meadows and through small woods from Reuti at about 1,050 m to the Bidmi alp at about 1,430 m, with wooden steps in places and a short lane at each end; not suitable for prams, the board says.',
    waterDesc: 'Drinking fountains in Reuti, by the path at about 0.5 km and at Bidmi, with the small Bidmi lake; inns at both ends. Bring a bowl.',
    dogNotes: 'In the canton of Bern, keep your dog on a lead on any pasture where cows, sheep or goats are grazing, and at stations and stops (cantonal dog law, Art. 7).',
    tips: 'Start in Reuti: 6.6 km there and back with 378 m of climb, about 2 h 45. The climb comes first; the Bidmi alp with its small lake and inn is the turning point.',
    desc: 'A climb on the Hasliberg from Reuti up the Kugelweg, a meadow and forest path past thirteen wooden marble runs, to the Bidmi alp and its small lake, then back the same way, with the Engelhörner and the Wetterhorn across the Haslital. 6.6 km, 378 m of climb, about 2 h 45.',
    sources: [BE_LAW, HASLIBERG_RULE, PROT_KUGELWEG],
    links: [],
    line: { km: 6.6, ascent: 378, time: '2:45', guidefile: 'owner-calls-14-dec/50823026-from-reuti.gpx' },
    source: HASLITAL,
    itName: 'Il Kugelweg da Reuti a Bidmi e ritorno',
    it: {
      gloss: 'un’andata e ritorno sull’Hasliberg dal paese di Reuti su per il Kugelweg, un sentiero tra prati e boschetti con tredici piste in legno per le biglie, fino all’alpe di Bidmi e al suo laghetto, con lo sguardo oltre la valle dell’Aare sugli Engelhörner e sul Wetterhorn',
      desc: 'Una salita sull’Hasliberg da Reuti lungo il Kugelweg, un sentiero tra prati e boschi oltre tredici piste in legno per le biglie, fino all’alpe di Bidmi e al suo laghetto, con ritorno per la stessa via, e gli Engelhörner e il Wetterhorn oltre la valle. 6,6 km, 378 m di dislivello, circa 2 h 45.',
      tips: 'Parti da Reuti: 6,6 km andata e ritorno con 378 m di dislivello, circa 2 h 45. La salita viene per prima; l’alpe di Bidmi con il laghetto e la locanda è il punto di ritorno.',
      terrainType: 'Sentiero tra prati e boschi con gradini',
      shadeDesc: 'Quasi tutto al sole: prati sulla terrazza soleggiata dell’Hasliberg, con pochi alberi.',
      terrainDesc: 'Un sentiero di montagna segnalato che sale tra i prati e piccoli boschi da Reuti, a circa 1.050 m, fino all’alpe di Bidmi, a circa 1.430 m, con gradini di legno in alcuni punti e una breve stradina a ogni estremità; secondo l’ente turistico non è adatto ai passeggini.',
      waterDesc: 'Fontane di acqua potabile a Reuti, lungo il sentiero a circa 0,5 km e a Bidmi, con il laghetto di Bidmi; locande alle due estremità. Porta una ciotola.',
      dogNotes: 'Nel Canton Berna tieni il cane al guinzaglio su ogni pascolo dove pascolano mucche, pecore o capre, e nelle stazioni e alle fermate (legge cantonale sui cani, art. 7).',
      startLabel: 'Hasliberg Reuti, alla fermata dell’autobus in paese',
      start: 'Parti dalla fermata dell’autobus Hasliberg Reuti in paese (autopostale da Meiringen o da Brünig-Hasliberg; parcheggio a Reuti).',
      sequence: 'Da Reuti percorri pochi metri lungo la strada dell’Hasliberg, poi sali per la Schletterstrasse e segui le indicazioni per il Kugelweg e Bidmi. Oltre le ultime case il sentiero sale tra prati e piccoli boschi, con gradini di legno in alcuni punti, accanto alle piste per le biglie numerate (da 13 a Reuti fino a 1 a Bidmi) e sotto la cabinovia. Arriva all’alpe di Bidmi presso il laghetto e il parco giochi della stazione intermedia della cabinovia. A Bidmi torna indietro e scendi per la stessa via fino a Reuti.',
      switches: 'Da Reuti su per la Schletterstrasse fino al Kugelweg; su tra prati e boschetti oltre le piste per le biglie fino a Bidmi; ritorno per la stessa via.',
      hazards: [
        'Il percorso parte con pochi metri sulla strada dell’Hasliberg attraverso Reuti e una stradina del paese con un po’ di traffico: lì tieni il cane al guinzaglio corto',
        'D’estate le mucche pascolano sui prati attorno a Bidmi: tieni il cane al guinzaglio sui pascoli con il bestiame, come chiede la legge bernese, e aggira le mandrie con calma',
        'Lungo il sentiero famiglie con bambini giocano alle piste per le biglie: tieni il cane vicino e lontano dalle biglie che rotolano',
        'Alcuni tratti hanno gradini di legno e il sentiero è piuttosto ripido in alcuni punti: scendi con calma',
      ],
    },
  },
  {
    id: 'wildschoenau-niederau-foisching',
    oaId: '802753820',
    name: 'Winter walk from Niederau past Foisching to Little Canada and back',
    slug: 'winter-walk-niederau-foisching',
    gloss: 'a winter there-and-back from Niederau in the Wildschönau along the Pesendorfbach and up the forest road past the Foisching snack inn and a large red-deer enclosure to “Little Canada”, a log cabin in a forest clearing, with views over Niederau and the front Wildschönau',
    pageName: 'Winterwanderung Foisching',
    quote: 'Strecke 6,6 km · Dauer 1:57 h · Aufstieg 254 hm · Abstieg 254 hm · Höchster Punkt 1.055 m · Tiefster Punkt 811 m · „Wunderschöner Winterwanderung zum Wildgehege“',
    loop: false,
    season: { months: [1, 2, 3, 4, 11, 12], source: { label: 'Wildschönau Tourismus, Winterwanderung Foisching (Outdooractive, a winter walk with no months given); built with the November–April season of a winter path with no board months (owner, 14 December 2026)', url: OA('802753820'), accessedAt: '2026-12-14' } },
    area: 'Wildschönau – Niederau – Foisching',
    km1: 6.6,
    distance: 6.6,
    elevation: 254,
    hours: '1.95',
    comment: 'There and back the same way as the board draws it (“Zurück geht es wieder entlang des Auenweges nach Niederau”): 6.6 km, 254 m up and down, 1:57 h, published in the board’s winter-walk category with no months. Drawn 6.62 km on OSM ways, guide 100% / line 100%, a clean out-and-back (EU-DEM 25 m: 234/239 m, 818–1,059 m). Built as a winter walk with November–April under the owner’s call of 14 December 2026 (winter path with no board months). Start: Hotel Staffler in Niederau (Wildschönau village bus). Communes (Nominatim and Overpass is_in, 11 points): Wildschönau for the first 0.3 km, then Hopfgarten im Brixental (Bezirk Kitzbühel) to the turning point; neither has a lead or muzzle order outside the villages (Hopfgarten’s ordinance list read 14 December 2026): Tyrol default. Roads: no tertiary or bigger road; lanes 36% (Ing.-Hochmuth-Straße in Niederau and the Grafenweg, the paved access road to the Foisching inn), the rest a path along the Pesendorfbach and forest roads: a nature walk. OSM: no T2. A red-deer enclosure beside the forest road; the Foisching inn runs horse-drawn carriage rides on the same road. No snowshoe mention, closed status or variant on the page (German and Italian). Shade 25%. No lift. No photo checked (owner, 10 Dec 2026): map picture.',
    startLabel: 'Niederau, by the Hotel Staffler',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Niederau in the Wildschönau by the Hotel Staffler on the Ing.-Hochmuth-Straße (Wildschönau village bus; parking in Niederau).',
      sequence: 'Follow the path east along the Pesendorfbach stream for about a kilometre, then turn left onto the paved road up to the Foisching snack inn, with views back over Niederau, the Markbachjoch slopes and the front Wildschönau. Beyond the inn a forest road leads to a large red-deer enclosure, where the deer can be watched from the road, and on through the woods to a clearing with a small log cabin called “Little Canada”. Turn round there, stop at the Foisching inn and its sunny terrace on the way back, and return along the stream to Niederau.',
      switches: 'Along the Pesendorfbach east of Niederau; up the paved road to the Foisching inn; forest road past the deer enclosure to Little Canada; back the same way.',
    },
    routeNumbers: 'From Niederau along the path by the Pesendorfbach, up the road to the Foisching inn and on the forest road past the deer enclosure to Little Canada, then back the same way, as Wildschönau Tourismus describes its winter walk.',
    shapeNote: 'There and back on the same way, as Wildschönau Tourismus draws it: from Niederau past the Foisching inn and the deer enclosure to Little Canada and back (6.6 km in all, 1 h 57).',
    elevationText: 'Official: 6.6 km there and back, 254 m up and 254 m down, 1 h 57, between 811 m and 1,055 m (Wildschönau Tourismus on Outdooractive).',
    photo: null,
    photoWanted: 'a photo of the winter walk from Niederau to Foisching in the Wildschönau, on the forest road by the deer enclosure or at the Little Canada cabin',
    shade: 25,
    heat: 'low',
    hazards: [
      'Cars and horse-drawn carriages use the paved road up to the Foisching inn and the forest road beyond: keep your dog on a short lead there',
      'Keep your dog on a lead and quiet beside the red-deer enclosure: the deer must not be chased or frightened',
      'In winter the forest road and the path can be icy: take care on the slopes and check your dog’s paws for snow balls',
    ],
    terrainType: 'Streamside path, quiet road and forest roads',
    shadeDesc: 'Partly shaded: open meadows by the stream and on the road up, then forest beyond the deer enclosure.',
    terrainDesc: 'A gentle path by the Pesendorfbach out of Niederau, then a paved access road and broad forest roads climbing steadily to about 1,050 m; in winter a snowy walking route, not a groomed ski track.',
    waterDesc: 'The Pesendorfbach runs beside the first kilometre; the Foisching snack inn halfway; inns in Niederau. Bring water and a bowl in winter, when streams may be frozen.',
    dogNotes: 'Neither Wildschönau nor Hopfgarten im Brixental has a commune lead order outside the villages, so the Tyrol default applies: ' + TYROL_DEFAULT,
    tips: 'Start in Niederau: 6.6 km there and back with 254 m of climb, about 2 h. A winter walk from November to April; the Foisching inn makes a sunny stop on the way back.',
    desc: 'A winter walk from Niederau along a stream and up a quiet road and forest roads past the Foisching inn and a red-deer enclosure to the Little Canada log cabin in the woods, and back the same way. 6.6 km, about 2 h.',
    sources: [WILDSCHOENAU_RULE, HOPFGARTEN_RULE, ...TYROL_SOURCES],
    links: [],
    line: { km: 6.6, ascent: 254, time: '1:57', thereAndBack: false },
    source: WS,
    itName: 'Camminata invernale da Niederau a Foisching e ritorno',
    it: {
      gloss: 'un’andata e ritorno invernale da Niederau nella Wildschönau lungo il Pesendorfbach e su per la strada forestale oltre la locanda Foisching e un grande recinto di cervi fino a «Little Canada», una baita di tronchi in una radura del bosco, con vista su Niederau e sulla Wildschönau anteriore',
      desc: 'Una camminata invernale da Niederau lungo un ruscello e su per una strada tranquilla e strade forestali oltre la locanda Foisching e un recinto di cervi fino alla baita di tronchi Little Canada nel bosco, e ritorno per la stessa via. 6,6 km, circa 2 h.',
      tips: 'Parti da Niederau: 6,6 km andata e ritorno con 254 m di dislivello, circa 2 h. Una camminata invernale da novembre ad aprile; la locanda Foisching è una sosta al sole sulla via del ritorno.',
      terrainType: 'Sentiero lungo il ruscello, strada tranquilla e strade forestali',
      shadeDesc: 'In parte all’ombra: prati aperti lungo il ruscello e sulla strada in salita, poi bosco oltre il recinto dei cervi.',
      terrainDesc: 'Un sentiero dolce lungo il Pesendorfbach fuori da Niederau, poi una strada d’accesso asfaltata e ampie strade forestali che salgono regolari fino a circa 1.050 m; d’inverno un percorso a piedi sulla neve, non una pista da sci battuta.',
      waterDesc: 'Il Pesendorfbach scorre accanto al primo chilometro; la locanda Foisching a metà strada; locande a Niederau. D’inverno porta acqua e una ciotola, perché i ruscelli possono essere gelati.',
      dogNotes: 'Né Wildschönau né Hopfgarten im Brixental hanno un obbligo comunale di guinzaglio fuori dai paesi, quindi vale la regola generale del Tirolo: ' + TYROL_DEFAULT_IT,
      startLabel: 'Niederau, presso l’Hotel Staffler',
      start: 'Parti da Niederau nella Wildschönau presso l’Hotel Staffler sulla Ing.-Hochmuth-Straße (autobus della Wildschönau; parcheggio a Niederau).',
      sequence: 'Segui il sentiero verso est lungo il ruscello Pesendorfbach per circa un chilometro, poi prendi a sinistra la strada asfaltata che sale alla locanda Foisching, con vista su Niederau, sulle piste del Markbachjoch e sulla Wildschönau anteriore. Oltre la locanda una strada forestale porta a un grande recinto di cervi, dove gli animali si osservano dalla strada, e prosegue nel bosco fino a una radura con una piccola baita di tronchi chiamata «Little Canada». Lì torna indietro, fermati sulla terrazza al sole della locanda Foisching e rientra a Niederau lungo il ruscello.',
      switches: 'Lungo il Pesendorfbach a est di Niederau; su per la strada asfaltata fino alla locanda Foisching; strada forestale oltre il recinto dei cervi fino a Little Canada; ritorno per la stessa via.',
      hazards: [
        'Auto e carrozze a cavalli percorrono la strada asfaltata fino alla locanda Foisching e la strada forestale oltre: lì tieni il cane al guinzaglio corto',
        'Accanto al recinto dei cervi tieni il cane al guinzaglio e tranquillo: i cervi non vanno inseguiti né spaventati',
        'D’inverno la strada forestale e il sentiero possono essere ghiacciati: fai attenzione sui pendii e controlla che sulle zampe del cane non si formino palle di neve',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oaId);

module.exports = {
  batch: 'Owner calls of 14 Dec: Braunwald, Grindelwald, Hasliberg and Wildschönau',
  at: '2026-12-14T18:00:00.000Z',
  source: {
    ...GRINDELWALD,
    header: w => `${(w.source || GRINDELWALD).operator} on Outdooractive, walks held earlier for a lift start or for missing winter months, built under the owner’s calls of 14 December 2026 (funicular counts as a railway; lift-top one-ways built from the valley end; winter path with no months November–April), screened 14 December 2026; Glarus hunting ordinance Art. 30 and Tierschutz law Art. 31, Bern dog law Art. 7, the Grindelwald and Hasliberg commune rules, and the Wildschönau and Hopfgarten im Brixental commune rules with the Tyrol default`,
  },
  countNote: 'with four walks built under the owner’s calls of 14 December: Braunwald – Nussbüel (Glarus), Grindelwald – Aellfluh – Bort and the Kugelweg from Reuti (Bernese Oberland) and the Foisching winter walk from Niederau (Wildschönau), all with the map picture until a photo comes.',
  walks,
};

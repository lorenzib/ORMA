// Heidiland batch 1 (Sarganserland, St. Gallen), screened 3 December 2026 from the Outdooractive tours
// published by Heidiland Tourismus, the regional tourist board (queue row 20, in scope by the owner on
// 2 Dec 2026: Walensee and Bad Ragaz, the low walks good in winter first).
// 123 tours: 34 out of size; 35 held on the rules (lift starts at Pizol and Flumserberg, the Rheinau and
// Igis – Landquart valley-floor walks, the Ellhorn ridge T3); 34 of the 54 drawn are not drawable or
// refused (guide lines off OSM paths, folds); Pizalun holds for 650 m on the Furggelsstrasse, the Route
// of Wonders Wangs for 310 m on tertiary roads (it shares 95% of its line with the Künzle trail built
// here); Guschachopf (Bad Ragaz) and Chapfensee (Mels) are photo-only holds. Funnel and sources: shared
// notes screen-swiss/heidiland.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const HEIDILAND = {
  name: 'Heidiland Tourismus',
  publisher: 'Heidiland Tourismus (the Heidiland regional tourist board, on Outdooractive)',
  operator: 'Heidiland Tourismus',
  authority: 'Heidiland Tourismus',
  portal: 'Heidiland Tourismus on Outdooractive',
  tag: 'tourist board',
};

const VW_URL = 'https://publikationen.sg.ch/fileadmin/ekab/community_laws/150/2021-06-08/HundereglementAusgabe_2012.pdf';
const VW_PLAN = 'https://www.vilters-wangs.ch/_doc/6263890';
const SARGANS_URL = 'https://publikationen.sg.ch/fileadmin/ekab/community_laws/124/2023-11-15/Polizeireglement_der_Gemeinde_Sargans.pdf';

const walks = [
  {
    id: 'heidiland-wangs-pfarrer-kuenzle',
    oa: 23429991,
    source: HEIDILAND,
    name: 'Pastor Künzle trail at Wangs',
    slug: 'wangs-pfarrer-kuenzle-trail-loop',
    gloss: 'a herb-trail loop from Wangs, in the Sarganserland, up through Rüti onto the woodland path above the village, along the slope to Rappagugg and Vilters, and back past the old gravel-trap ponds of the Kiesfang, with panels on the medicinal plants of Pastor Johann Künzle',
    pageName: 'Percorso Pfarrer Künzle Wangs',
    loop: true,
    quote: 'Distanza 6 km · Durata 1:47 h · Salita 167 m · Discesa 167 m · Media · “Escursione tematica con pannelli illustrativi sulle erbe da Wangs Rappagugg via Vilters e ritorno”',
    area: 'Wangs, town hall – Dorfstrasse – Rüti – woodland path – Rappagugg – Vilters – Kiesfang – Wangs (Vilters-Wangs)',
    km1: 6,
    distance: 6,
    elevation: 167,
    hours: '1.8',
    comment: 'Commune: Vilters-Wangs. Loop as published (6.04 km line, clean, 2% walked twice). The same publisher’s Route of Wonders Wangs (23430492, 5.9 km) runs on 95% of this line and names the sights on it (Tüfels Chuchi cave, gorge, waterfall, Sternstein, Rappagugg, old mill, Vilters, Kiesfang); it holds for 310 m on tertiary roads, so only this trail is built. Roads: 290 m on tertiary roads (SG 74 240 m, Dorfstrasse 40 m, Vilterserstrasse 10 m), under 300 m; village and farm lanes (residential 1.62 km, unclassified 1.09 km) and tertiary together 3.0 km of 6.04, just under half. No SAC grade on OSM, board Media. Federal: the line passes the amphibian site Kiessammler Vilters (geo.admin.ch), no BLN, park, moor or hunting reserve. Communal reserves (geodienste.ch Nutzungsplanung, Schutzverordnung 2016): no Naturschutzgebiet on the line. Dog rule: Vilters-Wangs Hundereglement art. 3, lead on the paths in its annex and plan, signposted; the line runs on annex path 1 Rappagugg (Barnüelstrasse – Warthaldenweg, about km 1.75–3.0) and annex path 4 Grossbach (Kiesfang Vilters and Wangs, about km 4.3–5.55), fitted on the plan by the Kiesfang ponds. Low (484–656 m, EU-DEM), shaded 12%: a winter walk.',
    routeText: 'Official 6 km loop of the Pastor Künzle herb trail from Wangs by Rappagugg and Vilters, as Heidiland Tourismus publishes it on Outdooractive (167 m up and down, 1:47 h, Media), on the board’s own line.',
    startLabel: 'Wangs, town hall (Gemeindehaus), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the town hall of Wangs on the Dorfstrasse, where there is public parking; by bus from Sargans station to the Wangs, Post stop, as the board says.',
      sequence: 'Walk up the Dorfstrasse past the information panel of the Pastor Künzle trail and St. Anthony’s church to Rüti, at the top of the village, where the herb trail and the woodland nature trail begin. The path leads by the Tüfels Chuchi, a small dripping, moss-covered cave, through the gorge to a waterfall and over the gorge bridge to the Sternstein. Go on along the Künzle trail by Rappagugg, past the old mill, to Vilters, then back to Wangs past the ponds of the Kiesfang, and finish at St. Anthony’s church.',
      switches: 'Up the Dorfstrasse to Rüti; the woodland path by the Tüfels Chuchi, the gorge and the waterfall; over the gorge bridge to the Sternstein; along the slope by Rappagugg and the old mill; Vilters; back past the Kiesfang ponds to St. Anthony’s church in Wangs.',
    },
    routeNumbers: 'The Pastor Künzle herb trail from Wangs by Rappagugg and Vilters and back, as Heidiland Tourismus describes it; the sights on the way are those of its Route of Wonders Wangs, which follows the same loop.',
    shapeNote: 'A loop, as the board describes and draws it: from Wangs up into the woods, along the slope to Vilters and back by the Kiesfang (6 km, 167 m of climb, 1:47 h).',
    elevationText: 'Official loop: 6 km, 167 m up and down, 1:47 h, Media, between 484 m and 641 m (Heidiland Tourismus, Outdooractive 23429991).',
    photo: {
      platform: 'commons',
      file: 'Wangs - panoramio.jpg',
      local: 'wangs-village-gonzen.jpg',
      src: 'heidiland-1/img/wangs-village-gonzen.jpg',
      creator: 'karico',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      date: '11 March 2007',
      distance: 29,
      credit: 'Wangs and its church from the slope above the village, with the Gonzen behind',
      alt: 'A village of houses and a white church with a slender spire on a gentle slope, the flat green Rhine valley beyond and a big grey limestone mountain with traces of snow on its top under a clear blue sky',
    },
    shade: 12,
    heat: 'moderate',
    hazards: [
      'On the two signed stretches by Rappagugg and by the Kiesfang ponds, Vilters-Wangs asks for dogs on a lead',
      'About half the loop is on village and farm lanes, with a short stretch on the main village road at the start: keep your dog close there',
    ],
    terrainType: 'Village lanes, farm roads and woodland paths on the slope above the Rhine valley',
    shadeDesc: 'Mostly open, on the sunny slope above Wangs and Vilters; a short stretch in the woods by the gorge.',
    terrainDesc: 'A gentle loop on the sunny slope above Wangs, in the Sarganserland, where Pastor Johann Künzle, the herbalist priest, lived from 1909 to 1920 and held the first herb market in 1914. Panels on the way explain the medicinal plants; the woodland stretch passes a small cave, a gorge and a waterfall, and the way back runs past the Kiesfang, old gravel-trap ponds that are now a home for amphibians.',
    waterDesc: 'The stream in the gorge and the Kiesfang ponds on the way, but the ponds are a nature site: carry water for your dog.',
    dogNotes: 'Keep your dog on a lead on the two signed stretches by Rappagugg and by the Kiesfang ponds (Vilters-Wangs dog regulation, art. 3 and its plan).',
    tips: 'Start at the town hall of Wangs, bus from Sargans: a 6 km loop with 167 m of climb, 1:47 h as the board lists. Low and sunny, it is a walk for every season, also in winter.',
    desc: 'A herb-trail loop from Wangs in the Sarganserland, through the woods by a cave and a waterfall and back by Vilters and the Kiesfang ponds: about 6 km, 1 h 45.',
    sources: [
      'Commune of Vilters-Wangs, Hundereglement (edition 2012), art. 3: dogs must be on a lead in nature reserves and on the busy paths listed in its annex and plan, which are signposted; the plan “Plan Leinenpflicht” marks the Rappagugg path (Barnüelstrasse – Warthaldenweg) and the Grossbach path (Kiesfang Vilters and Wangs), both on this loop',
      'geodienste.ch, Nutzungsplanung St. Gallen (communal Schutzverordnung 2016): no communal nature reserve on the line',
      'geo.admin.ch (Swiss federal geoportal): the line passes the amphibian site Kiessammler Vilters; no BLN landscape, park, moor, hunting reserve or wildlife rest zone',
      'Heidiland Tourismus, Route of Wonders Wangs (Outdooractive 23430492): the same loop, with the sights on the way',
    ],
    links: [
      { label: 'Vilters-Wangs dog regulation (Hundereglement 2012), art. 3: lead on listed paths', url: VW_URL },
      { label: 'Vilters-Wangs, plan of the lead paths (Plan Leinenpflicht)', url: VW_PLAN },
    ],
    line: { km: 6, ascent: 167, time: '1:47' },
    itName: 'Sentiero del parroco Künzle a Wangs',
    it: {
      gloss: 'un anello sul sentiero delle erbe da Wangs, nel Sarganserland, su per Rüti sul sentiero nel bosco sopra il paese, lungo il pendio fino a Rappagugg e Vilters, e ritorno accanto ai vecchi stagni del Kiesfang, con pannelli sulle piante medicinali del parroco Johann Künzle',
      desc: 'Un anello sul sentiero delle erbe da Wangs nel Sarganserland, per i boschi accanto a una grotta e a una cascata e ritorno per Vilters e gli stagni del Kiesfang: circa 6 km, 1 h 45.',
      tips: 'Parti dal municipio di Wangs, autobus da Sargans: un anello di 6 km con 167 m di dislivello, 1:47 h come indica il portale. Basso e soleggiato, è un percorso per ogni stagione, anche d’inverno.',
      terrainType: 'Stradine di paese, strade agricole e sentieri nel bosco sul pendio sopra la valle del Reno',
      shadeDesc: 'Quasi tutto allo scoperto, sul soleggiato pendio sopra Wangs e Vilters; un breve tratto nel bosco presso la gola.',
      terrainDesc: 'Un anello facile sul soleggiato pendio sopra Wangs, nel Sarganserland, dove il parroco ed erborista Johann Künzle visse dal 1909 al 1920 e tenne il primo mercato delle erbe nel 1914. I pannelli lungo il percorso spiegano le piante medicinali; il tratto nel bosco passa accanto a una piccola grotta, a una gola e a una cascata, e il ritorno costeggia il Kiesfang, vecchi stagni di raccolta della ghiaia oggi rifugio per gli anfibi.',
      waterDesc: 'Il torrente nella gola e gli stagni del Kiesfang lungo il percorso, ma gli stagni sono un’area naturale: porta acqua per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio sui due tratti segnalati presso Rappagugg e presso gli stagni del Kiesfang (regolamento sui cani di Vilters-Wangs, art. 3 e piano allegato).',
      startLabel: 'Wangs, municipio, la partenza ufficiale',
      alt: 'Un paese di case e una chiesa bianca con un campanile sottile su un dolce pendio, la piatta valle verde del Reno più in là e una grande montagna calcarea grigia con tracce di neve in cima sotto un cielo azzurro',
      credit: 'Wangs e la sua chiesa dal pendio sopra il paese, con il Gonzen sullo sfondo',
      start: 'Parti dal municipio di Wangs sulla Dorfstrasse, dove c’è un parcheggio pubblico; in autobus dalla stazione di Sargans fino alla fermata Wangs, Post, come indica il portale.',
      sequence: 'Sali per la Dorfstrasse oltre il pannello del sentiero del parroco Künzle e la chiesa di Sant’Antonio fino a Rüti, in cima al paese, dove iniziano il sentiero delle erbe e il percorso didattico nel bosco. Il sentiero passa accanto alla Tüfels Chuchi, una piccola grotta muschiosa e gocciolante, attraversa la gola fino a una cascata e oltre il ponte sulla gola arriva allo Sternstein. Prosegui sul sentiero del parroco Künzle per Rappagugg, oltre il vecchio mulino, fino a Vilters, poi torna a Wangs accanto agli stagni del Kiesfang e concludi alla chiesa di Sant’Antonio.',
      switches: 'Su per la Dorfstrasse fino a Rüti; il sentiero nel bosco accanto alla Tüfels Chuchi, alla gola e alla cascata; oltre il ponte sulla gola fino allo Sternstein; lungo il pendio per Rappagugg e il vecchio mulino; Vilters; ritorno accanto agli stagni del Kiesfang fino alla chiesa di Sant’Antonio a Wangs.',
      hazards: [
        'Sui due tratti segnalati presso Rappagugg e presso gli stagni del Kiesfang, Vilters-Wangs chiede i cani al guinzaglio',
        'Circa metà dell’anello è su stradine di paese e strade agricole, con un breve tratto sulla strada principale del paese alla partenza: lì tieni il cane vicino',
      ],
    },
  },
  {
    id: 'heidiland-sargans-mels-wine-route',
    oa: 23430016,
    source: HEIDILAND,
    name: 'Sargans – Mels vineyard path',
    slug: 'sargans-mels-vineyard-path-and-back',
    gloss: 'a short themed path through the vineyards below Sargans castle, from the Splee chapel in Sargans to the vineyards of Mels-Heiligkreuz, with panels on the vines and the wine of the two villages, walked there and back',
    pageName: 'Percorso del vino Sargans-Mels',
    loop: false,
    quote: 'Distanza 3,6 km · Durata 1:10 h · Salita 143 m · Discesa 160 m · Media · “Naturalmente si può percorrere anche in direzione opposta”',
    area: 'Sargans, Splee chapel – Sargans castle – vineyards – Mels-Heiligkreuz (Sargans and Mels)',
    km1: 3.6,
    distance: 7.2,
    elevation: 303,
    hours: '2.55',
    comment: 'Communes: Sargans and Mels. Published one way (3.6 km, 143 m up, 160 m down, 1:10 h), from the Splee chapel in Sargans to the vineyards of Mels-Heiligkreuz, with no return named; walked there and back on the same path as the owner’s rule for one-way walks: 7.2 km, climb the board’s up plus down (303 m), time measured by ORMA (EU-DEM 25 m, DIN 33466: 2:33 on the 6.96 km line, 306 m up and down). Line 3.49 km, clean. Roads: vineyard and village lanes (residential 1.16 km, service 130 m), 37% of the line; no tertiary or bigger road. No SAC grade on OSM, board Media. The board gives the themed path a season, March to October. Federal: the line lies in the BLN landscape Speer – Churfirsten – Alvier (geo.admin.ch), a landscape inventory with no dog rule; no park, amphibian site, moor, hunting reserve or wildlife rest zone. Dog rule: Sargans police regulation art. 12, lead in and around residential quarters and in the old town, which the start and the castle stretch cross.',
    routeText: 'Official 3.6 km one way along the Sargans – Mels vineyard path, from the Splee chapel in Sargans to the vineyards of Mels-Heiligkreuz, as Heidiland Tourismus publishes it on Outdooractive (143 m up, 160 m down, 1:10 h, Media), walked there and back, 7.2 km with 303 m of climb, on the board’s own line.',
    startLabel: 'Sargans, Splee chapel, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Splee chapel (St. Sebastian) in Sargans, a short walk from the station; paid parking around the Schwefelbadplatz or at the station, as the board says.',
      sequence: 'Follow the vineyard path from the Splee chapel up past Sargans castle and through the vineyards and a meadow towards Mels; panels on the way tell the history of wine in Mels and Sargans, the vine through the seasons and the making of the local Pinot Noir. The path ends in the vineyards of Mels-Heiligkreuz; come back the same way to Sargans.',
      switches: 'From the Splee chapel up past Sargans castle; through the vineyards and a meadow; the vineyards of Mels-Heiligkreuz, the turning point; back the same way to the Splee chapel.',
    },
    routeNumbers: 'The Sargans – Mels vineyard path from the Splee chapel to Mels-Heiligkreuz, as Heidiland Tourismus describes it, then back the same way.',
    shapeNote: 'Heidiland Tourismus publishes this path one way, from the Splee chapel in Sargans to the vineyards of Mels-Heiligkreuz (3.6 km, 143 m up, 160 m down, 1:10 h), and says it can be walked either way. ORMA walks it there and back on the same path: 7.2 km with 303 m of climb. The time, about 2 h 35 of walking, is measured by ORMA (EU-DEM 25 m, DIN 33466).',
    elevationText: 'Official one way: 3.6 km, 143 m up and 160 m down, 1:10 h, Media, between 485 m and 576 m (Heidiland Tourismus, Outdooractive 23430016). There and back on the same path: 7.2 km with 303 m of climb; about 2 h 35 of walking measured by ORMA (EU-DEM 25 m, DIN 33466).',
    season: {
      months: [3, 4, 5, 6, 7, 8, 9, 10],
      source: { label: 'Heidiland Tourismus, Outdooractive 23430016: the vineyard path can be discovered from March to October', url: OA(23430016), accessedAt: '2026-12-03' },
    },
    photo: {
      platform: 'commons',
      file: 'Schloss Sargans. View from the North. 2014-11-01 17-59-04.jpg',
      local: 'sargans-castle-path.jpg',
      src: 'heidiland-1/img/sargans-castle-path.jpg',
      creator: 'Shesmax',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '1 November 2014',
      distance: 3,
      credit: 'Sargans castle from the north, on the vineyard path',
      alt: 'A tall plastered castle keep with red shutters above a stone arch, a gravel lane and a grassy footpath leading up to it between autumn bushes under a blue sky',
    },
    shade: 10,
    heat: 'high',
    hazards: [
      'In Sargans, keep your dog on a lead in the old town and the residential streets, as the commune asks',
      'The path runs through working vineyards: keep your dog on the path and away from the vines, especially at harvest time',
      'Little shade among the vines: on warm days go early and carry water',
    ],
    terrainType: 'Vineyard lanes, paths and a meadow below Sargans castle',
    shadeDesc: 'Almost all in the open, among the vineyards on the sunny slope.',
    terrainDesc: 'A short themed walk below Sargans castle, through the vineyards between Sargans and Mels. Panels explain the history of wine-growing in the two villages, the vine in each season, the grape varieties and the making of the local Pinot Noir.',
    waterDesc: 'No fountain on the path is named by the board: carry water for your dog.',
    dogNotes: 'In Sargans keep your dog on a lead in and around the residential streets and in the old town (police regulation, art. 12).',
    tips: 'Start at the Splee chapel in Sargans, near the station: 7.2 km there and back with 303 m of climb, about 2 h 35 of walking by ORMA’s estimate. The themed path runs from March to October.',
    desc: 'Through the vineyards below Sargans castle on a themed wine path to Mels-Heiligkreuz, and back the same way: about 7.2 km, 2 h 30.',
    sources: [
      'Commune of Sargans, Polizeireglement (in force 1 October 2023), art. 12: dogs must be on a lead in and around residential quarters and in the old town, and in nature reserves',
      'geo.admin.ch (Swiss federal geoportal): the line lies in the BLN landscape Speer – Churfirsten – Alvier, which has no dog rule; no park, amphibian site, moor, hunting reserve or wildlife rest zone',
    ],
    links: [{ label: 'Sargans police regulation (Polizeireglement 2023), art. 12: lead in residential areas and the old town', url: SARGANS_URL }],
    line: { km: 7.2, ascent: 303, time: '2:33' },
    itName: 'Percorso del vino Sargans – Mels',
    it: {
      gloss: 'un breve percorso tematico tra i vigneti sotto il castello di Sargans, dalla cappella della Splee a Sargans ai vigneti di Mels-Heiligkreuz, con pannelli sulle viti e sul vino dei due paesi, percorso andata e ritorno',
      desc: 'Tra i vigneti sotto il castello di Sargans su un percorso tematico del vino fino a Mels-Heiligkreuz, e ritorno per la stessa via: circa 7,2 km, 2 h 30.',
      tips: 'Parti dalla cappella della Splee a Sargans, vicino alla stazione: 7,2 km andata e ritorno con 303 m di dislivello, circa 2 h 35 di cammino secondo la stima di ORMA. Il percorso tematico è aperto da marzo a ottobre.',
      terrainType: 'Stradine tra i vigneti, sentieri e un prato sotto il castello di Sargans',
      shadeDesc: 'Quasi tutto allo scoperto, tra i vigneti sul pendio soleggiato.',
      terrainDesc: 'Una breve passeggiata tematica sotto il castello di Sargans, tra i vigneti fra Sargans e Mels. I pannelli raccontano la storia della viticoltura nei due paesi, la vite in ogni stagione, le varietà di uva e come nasce il Pinot Nero locale.',
      waterDesc: 'Il portale non indica fontane lungo il percorso: porta acqua per il cane.',
      dogNotes: 'A Sargans tieni il cane al guinzaglio nelle vie residenziali e nei dintorni, e nel centro storico (regolamento di polizia, art. 12).',
      startLabel: 'Sargans, cappella della Splee, la partenza ufficiale',
      alt: 'Un alto mastio intonacato con persiane rosse sopra un arco di pietra, una stradina sterrata e un sentiero erboso che salgono tra cespugli autunnali sotto un cielo azzurro',
      credit: 'Il castello di Sargans da nord, sul percorso del vino',
      start: 'Parti dalla cappella della Splee (San Sebastiano) a Sargans, a pochi passi dalla stazione; parcheggi a pagamento intorno alla Schwefelbadplatz o alla stazione, come indica il portale.',
      sequence: 'Segui il percorso del vino dalla cappella della Splee su oltre il castello di Sargans e attraverso i vigneti e un prato verso Mels; i pannelli lungo il percorso raccontano la storia del vino a Mels e Sargans, la vite nelle stagioni e come nasce il Pinot Nero locale. Il percorso termina nei vigneti di Mels-Heiligkreuz; torna per la stessa via a Sargans.',
      switches: 'Dalla cappella della Splee su oltre il castello di Sargans; tra i vigneti e un prato; i vigneti di Mels-Heiligkreuz, il punto di ritorno; ritorno per la stessa via alla cappella della Splee.',
      hazards: [
        'A Sargans tieni il cane al guinzaglio nel centro storico e nelle vie residenziali, come chiede il comune',
        'Il percorso attraversa vigneti coltivati: tieni il cane sul sentiero e lontano dalle viti, soprattutto durante la vendemmia',
        'Poca ombra tra le viti: nelle giornate calde parti presto e porta acqua',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Heidiland batch 1 (Heidiland Tourismus)',
  at: '2026-12-03T12:00:00.000Z',
  source: { ...HEIDILAND, header: () => 'Heidiland batch 1, walks from Heidiland Tourismus on Outdooractive' },
  countNote: 'with the Pastor Künzle trail at Wangs and the Sargans – Mels vineyard path.',
  walks,
};

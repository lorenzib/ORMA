// Gemona batch 1, from the screen of queue row 102 (VisitGemona, the Comune di Gemona del Friuli's own tourism brand, on
// Outdooractive): 5 tours, 2 over the size limits, 2 held for tertiary roads (Monte Glemine 410 m, Lago Minisini 620 m),
// and the flat walk across the plain of Gemona. That walk was first out as a plain walk; the owner put it in scope as a
// winter walk on 3 December 2026, then held it for lanes (5.3 of 8.6 km on quiet paved lanes, 62%, over the "lanes at
// most half the walk" rule) and allowed it on 4 December 2026 ("Allow it"): a flat winter walk mostly on quiet paved
// lanes may go over the half, and the walk says so. The board's own line walks out to the Sclusés basin and back the same
// way between the Orvenco ford and the underpasses (walkedTwice). Shown in the board's months, January to June and
// September to December (not July and August, for the heat). Funnel and holds: side-session notes screen-gemona.md.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const VG = {
  name: 'VisitGemona',
  publisher: 'VisitGemona (the tourism brand of the Comune di Gemona del Friuli, on Outdooractive)',
  operator: 'VisitGemona',
  authority: 'Comune di Gemona del Friuli (VisitGemona)',
  portal: 'VisitGemona (Comune di Gemona del Friuli) on Outdooractive',
  tag: 'tourist board',
};
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };

const walks = [
  {
    id: 'gemona-piana-silans-scluses',
    oa: 242838209,
    source: VG,
    name: 'The plain of Gemona: from the Silans spring to the Sclusés basin',
    slug: 'piana-di-gemona-silans-spring-to-the-scluses-basin',
    gloss: 'a flat walk across the plain below Gemona del Friuli, mostly on quiet paved lanes and field roads, from the old Roman spring of Silans in Godo over the Orvenco stream to the Sclusés basin, where the Ledra river begins, and back through the fields of Via Paludo and Via San Biagio',
    pageName: 'La piana di Gemona del Friuli: tra storia e natura',
    loop: true,
    quote: 'Distanza 8,7 km · Durata 4:00 h · Salita 23 m · Discesa 23 m · Difficoltà Facile · “Dopo aver visitato gli Scluses si torna sui propri passi”',
    area: 'Godo – Orvenco – Sclusés, Gemona del Friuli',
    km1: 8.7,
    distance: 8.7,
    elevation: 23,
    hours: '4',
    comment: 'Communes: Gemona del Friuli for almost the whole line, and Artegna for a short stretch by the underpasses (OSM admin areas); neither publishes a dog rule online that we could read, so the national rule and LR 20/2012 apply. No park, reserve, biotope, communal park or Natura 2000 site on the line or within 300 m (FVG SITI_PROT layers); the nearest, the ZSC Lago Minisini e Rivoli Bianchi, is about 3 km away. Roads: 5.3 km of quiet paved lanes (OSM unclassified, residential and service: Via Vuarbe, Via Paludo, Via San Biagio, Via Godo, Via Monte Glemine), 62% of the walk, allowed on the owner’s call of 4 December 2026 for a flat winter walk mostly on quiet lanes, and said on the walk; 10–20 m of tertiary road at the Via Sofia Pecol crossing. The board’s own line walks the stretch between the Orvenco ford and the underpasses twice (out to the Sclusés basin and back, “si torna sui propri passi”): declared as walkedTwice, guide on line 100%, line on guide 100%. No T2 (OSM). Between 177 m and 200 m: a winter walk, shown in the board’s months (January to June, September to December; the board advises against July and August for the heat).',
    startLabel: 'The Fontana di Silans in Godo, Gemona del Friuli, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Fontana di Silans, the old spring in Godo on the south side of Gemona del Friuli, where the board’s walk begins; you can park by the fountain.',
      sequence: 'Walk south along Via Monte Glemine and then Via Vuarbe, quiet paved lanes that turn to gravel near the ford over the Orvenco stream. About 200 m past the stream turn right towards two underpasses; after the first, turn right up a short ramp onto the FVG1 cycle path by the old iron railway bridge and follow it left for about 120 m. Leave it for the small path along the bank of the Orvenco to the Sclusés basin, the southernmost point of the walk, and come back on the gravel road to the underpasses and over the ford to Via Vuarbe. Turn left into Via Paludo and follow it to its end, about 1 km, at the crossroads with Via Campo, Via Sofia Pecol and Via San Biagio. Turn right on Via San Biagio for about 1 km, then right on a lane beside the irrigation channel, over its only bridge and straight on to Via Godo by the Aghegole farm restaurant. Turn right on Via Godo, past the roundabout, into Via Silans and back to the fountain.',
      switches: 'Via Monte Glemine and Via Vuarbe south to the ford over the Orvenco; right towards the two underpasses, then up onto the FVG1 cycle path by the iron railway bridge; the path along the Orvenco bank to the Sclusés basin; back on the gravel road to the underpasses and the ford; left into Via Paludo to its end; right on Via San Biagio; right on the lane beside the irrigation channel to Via Godo; right on Via Godo, past the roundabout, into Via Silans and the fountain.',
    },
    routeNumbers: 'No number: the board’s route from the Fontana di Silans south on Via Monte Glemine and Via Vuarbe over the Orvenco ford, along the FVG1 cycle path and the Orvenco bank to the Sclusés basin and back the same way to Via Vuarbe, then Via Paludo, Via San Biagio, the lane by the irrigation channel and Via Godo back to the fountain, as VisitGemona describes it.',
    shapeNote: 'A loop from the Fontana di Silans with an out-and-back to the Sclusés basin, as VisitGemona draws it: from the Orvenco ford to the underpasses the walk goes out and comes back the same way (8.7 km in all, 23 m of climb).',
    elevationText: 'Official: 8.7 km, 23 m up and down, 4:00 h, Facile, between 177 m and 200 m (VisitGemona, Outdooractive 242838209). The board’s time allows for a leisurely pace with stops; at a steady walk ORMA measures about 2 h 15 (EU-DEM 25 m, DIN 33466).',
    walkedTwice: [
      { from: 1.7, to: 2.92, note: 'The Orvenco ford, the underpasses and the FVG1 cycle path on the way out to the Sclusés basin, as the page’s directions go.' },
      { from: 4.43, to: 5.66, note: 'The same way back to the ford and Via Vuarbe (“Dopo aver visitato gli Scluses si torna sui propri passi”).' },
    ],
    photo: {
      ...MLY,
      key: '459569208448580',
      local: 'gemona-piana-field-track.jpg',
      src: 'gemona-1/img/gemona-piana-field-track.jpg',
      creator: 'borgofum',
      date: '15 October 2017',
      distance: 3,
      credit: 'The gravel field road near the Sclusés basin on the plain of Gemona',
      alt: 'A gravel field road with tree shadows runs between a grassy verge with young trees and a mown field of dry stubble, towards a line of poplars and willows under a clear blue autumn sky',
    },
    shade: 10,
    heat: 'high',
    hazards: [
      'The walk is mostly on quiet paved lanes (about 5.3 km), open to local cars and farm vehicles: keep your dog on a short lead there',
      'The walk crosses Via Sofia Pecol and passes the roundabout on Via Godo: keep your dog close at the crossings',
      'The walk fords the Orvenco stream on its gravel bed and passes two underpasses, which can be flooded after heavy rain',
      'A short stretch on the FVG1 cycle path, shared with cyclists',
      'Little shade: the board advises against July and August for the heat. Ticks are common in the area: check your dog after the walk',
    ],
    terrainType: 'Quiet paved lanes (about 5.3 km), gravel field roads, a riverbank path and a short stretch of cycle path',
    shadeDesc: 'Mostly open across the fields; a little shade from the hedges and the riverside trees along the Orvenco and near the Sclusés basin.',
    terrainDesc: 'The plain of Osoppo and Gemona lies between the morainic hills to the south and the Prealps to the north, a small Friulian plain of its own, with gravelly ground to the north and fine clay to the south, where the water that sinks upstream comes back to the surface as springs. The walk crosses this farmland of fields, dry-stone walls and rows of pollarded mulberry trees, once kept for silkworms, to the Sclusés: a small artificial basin where Gemona’s mill channels and the Orvenco stream meet, and where the spring-fed Ledra river begins. Ducks and herons winter on the basin. The start is the Fontana di Silans in Godo, a spring used since Roman times, when a supply station on the road over the Alps stood here.',
    waterDesc: 'The Fontana di Silans at the start is an old spring fountain, not mapped as drinking water; OSM maps no drinking water on the line. The Orvenco is often dry, and the Sclusés basin is a reservoir. Carry water for your dog.',
    dogNotes: 'The walk is mostly on quiet paved lanes, open to local cars and farm vehicles: keep your dog on a short lead there, and on a lead of at most 1.5 m in Godo, with a muzzle carried (national rule). The board asks walkers to keep dogs on a lead all the way, to protect the roe deer, wild boar and other animals of the fields and river woods.',
    tips: 'Park by the Fontana di Silans in Godo: 8.7 km and 23 m of climb, 4 h as the board lists with stops, about 2 h 15 at a steady walk. From Gemona station it is about 3 km on foot to the start. In spring the path along the Orvenco bank may be overgrown: then stay on the gravel road beside it to the Sclusés.',
    desc: 'A flat walk across the plain below Gemona del Friuli, mostly on quiet paved lanes, from the old Roman spring of Silans in Godo over the Orvenco to the Sclusés basin, where the Ledra river begins, and back through the fields: 8.7 km, 4 h as the board lists.',
    sources: [
      'Comuni di Gemona del Friuli and Artegna: no dog rule of their own found online, so the national rule and the regional law apply; the board’s page asks walkers to keep dogs on a lead to protect the wildlife (advice)',
      'Ministero della Salute, Ordinanza 6 agosto 2013 on dog aggression, extended by the Ordinanza of 16 July 2026: a lead of at most 1.5 m in urban areas and places open to the public, and a muzzle carried',
      'Regione Friuli Venezia Giulia, LR 20/2012 art. 21: a lead in urban areas and places open to the public; not required in open country and the mountains outside parks and nature areas',
      'Regione Friuli Venezia Giulia protected-area layers (SITI_PROT WFS: regional parks and reserves, state reserves, biotopes, communal parks, SIC/ZSC and ZPS): none on the line or within 300 m; nearest Natura 2000 site Lago Minisini e Rivoli Bianchi, about 3 km',
      'Roads: about 5.3 km of quiet paved lanes (62% of the walk), allowed for this flat winter walk on the owner’s call of 4 December 2026; 10–20 m of tertiary road at the Via Sofia Pecol crossing',
    ],
    links: [
      { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' },
      { label: 'Regione Friuli Venezia Giulia, Cani: guinzaglio sì o no (LR 20/2012)', url: 'https://www.regione.fvg.it/rafvg/cms/RAFVG/salute-sociale/igiene-urbana-veterinaria/FOGLIA11/' },
      { label: 'Regione Friuli Venezia Giulia, protected areas (SITI_PROT geoservice)', url: 'https://serviziogc.regione.fvg.it/geoserver/SITI_PROT/wfs?service=WFS&request=GetCapabilities' },
    ],
    season: { months: [1, 2, 3, 4, 5, 6, 9, 10, 11, 12], source: { label: 'VisitGemona, La piana di Gemona del Friuli: tra storia e natura (Outdooractive, recommended months; not July and August, for the heat)', url: OA(242838209), accessedAt: '2026-12-04' } },
    line: { km: 8.7, ascent: 23, time: '4:00' },
    itName: 'La piana di Gemona: dalla fontana di Silans agli Sclusés',
    it: {
      gloss: 'una camminata in piano nella piana sotto Gemona del Friuli, per lo più su stradine asfaltate poco trafficate e strade di campo, dall’antica fonte romana di Silans a Godo oltre il torrente Orvenco fino al bacino degli Sclusés, dove nasce il fiume Ledra, e ritorno tra i campi di via Paludo e via San Biagio',
      desc: 'Una camminata in piano nella piana sotto Gemona del Friuli, per lo più su stradine asfaltate poco trafficate, dall’antica fonte romana di Silans a Godo oltre l’Orvenco fino al bacino degli Sclusés, dove nasce il fiume Ledra, e ritorno tra i campi: 8,7 km, 4 h come indica il portale.',
      tips: 'Parcheggia presso la fontana di Silans a Godo: 8,7 km e 23 m di dislivello, 4 h come indica il portale con le soste, circa 2 h 15 a passo regolare. Dalla stazione di Gemona sono circa 3 km a piedi fino alla partenza. In primavera il sentiero lungo l’argine dell’Orvenco può essere coperto dalla vegetazione: in quel caso resta sulla strada bianca accanto fino agli Sclusés.',
      terrainType: 'Stradine asfaltate poco trafficate (circa 5,3 km), strade di campo sterrate, un sentiero lungo l’argine e un breve tratto di ciclabile',
      shadeDesc: 'Per lo più scoperto tra i campi; un po’ d’ombra dalle siepi e dagli alberi lungo l’Orvenco e vicino al bacino degli Sclusés.',
      terrainDesc: 'Il campo di Osoppo-Gemona si stende tra le colline moreniche a sud e le Prealpi a nord, una piccola pianura friulana a sé, con terreni ghiaiosi a nord e argille fini a sud, dove l’acqua che si infiltra più a monte torna in superficie come risorgiva. Il percorso attraversa questa campagna di campi, muretti a secco e filari di gelsi capitozzati, un tempo allevati per i bachi da seta, fino agli Sclusés: un piccolo bacino artificiale dove confluiscono le rogge di Gemona e il torrente Orvenco, e dove nasce il fiume di risorgiva Ledra. Anatre e aironi svernano sul bacino. La partenza è la fontana di Silans a Godo, una fonte usata fin dall’epoca romana, quando qui sorgeva una stazione di rifornimento sulla strada che valicava le Alpi.',
      waterDesc: 'La fontana di Silans alla partenza è un’antica fonte, non segnata come acqua potabile; OSM non segna acqua potabile lungo il percorso. L’Orvenco è spesso in secca e il bacino degli Sclusés è un invaso. Porta acqua per il cane.',
      dogNotes: 'Il percorso è per lo più su stradine asfaltate poco trafficate, aperte alle auto dei residenti e ai mezzi agricoli: lì tieni il cane al guinzaglio corto, e a Godo al guinzaglio di non più di 1,5 m, con la museruola al seguito (norma nazionale). Il portale chiede di tenere i cani al guinzaglio per tutto il percorso, per proteggere caprioli, cinghiali e gli altri animali dei campi e dei boschi lungo il torrente.',
      startLabel: 'La fontana di Silans a Godo, Gemona del Friuli, la partenza ufficiale',
      alt: 'Una strada di campo sterrata con le ombre degli alberi corre tra un bordo erboso con giovani alberi e un campo falciato di stoppie secche, verso una fila di pioppi e salici sotto un limpido cielo azzurro d’autunno',
      credit: 'La strada di campo sterrata vicino al bacino degli Sclusés nella piana di Gemona',
      start: 'Parti dalla fontana di Silans, l’antica fonte di Godo nella parte sud di Gemona del Friuli, dove inizia il percorso del portale; si può parcheggiare accanto alla fontana.',
      sequence: 'Scendi verso sud lungo via Monte Glemine e poi via Vuarbe, stradine asfaltate poco trafficate che diventano strada bianca vicino al guado sul torrente Orvenco. Circa 200 m dopo il torrente svolta a destra verso due sottopassaggi; dopo il primo, svolta a destra su una breve rampa che sale sulla ciclovia FVG1 presso l’antico ponte di ferro della ferrovia e seguila a sinistra per circa 120 m. Lasciala per il piccolo sentiero lungo l’argine dell’Orvenco fino al bacino degli Sclusés, il punto più a sud del percorso, e torna sulla strada bianca verso i sottopassaggi e oltre il guado fino a via Vuarbe. Svolta a sinistra in via Paludo e percorrila fino in fondo, circa 1 km, all’incrocio con via Campo, via Sofia Pecol e via San Biagio. Svolta a destra in via San Biagio per circa 1 km, poi a destra in una stradina accanto alla roggia, oltre il suo unico ponte e dritto fino a via Godo presso l’agriturismo Aghegole. Svolta a destra in via Godo, supera la rotonda ed entra in via Silans fino alla fontana.',
      switches: 'Via Monte Glemine e via Vuarbe verso sud fino al guado sull’Orvenco; a destra verso i due sottopassaggi, poi su sulla ciclovia FVG1 presso il ponte di ferro della ferrovia; il sentiero lungo l’argine dell’Orvenco fino al bacino degli Sclusés; ritorno sulla strada bianca ai sottopassaggi e al guado; a sinistra in via Paludo fino in fondo; a destra in via San Biagio; a destra nella stradina accanto alla roggia fino a via Godo; a destra in via Godo, oltre la rotonda, in via Silans fino alla fontana.',
      hazards: [
        'Il percorso è per lo più su stradine asfaltate poco trafficate (circa 5,3 km), aperte alle auto dei residenti e ai mezzi agricoli: lì tieni il cane al guinzaglio corto',
        'Il percorso attraversa via Sofia Pecol e passa la rotonda di via Godo: tieni il cane vicino agli attraversamenti',
        'Il percorso guada il torrente Orvenco sul suo letto di ghiaia e passa due sottopassaggi, che dopo forti piogge possono allagarsi',
        'Un breve tratto sulla ciclovia FVG1, condivisa con i ciclisti',
        'Poca ombra: il portale sconsiglia luglio e agosto per il caldo. In zona le zecche sono comuni: controlla il cane dopo la camminata',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Gemona batch 1 (VisitGemona)',
  at: '2026-12-04T12:00:00.000Z',
  source: { ...VG, header: () => 'Gemona batch 1, a walk from VisitGemona (Comune di Gemona del Friuli) on Outdooractive' },
  countNote: 'with the first Gemona walk: the plain of Gemona from the Silans spring to the Sclusés basin, a flat winter walk mostly on quiet lanes.',
  walks,
};

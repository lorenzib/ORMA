// Piedmont batch (visitcuneese.it, ATL del Cuneese): the first walk from the Cuneo tourist board's own
// site. Screened 5 December 2026 after the owner asked for more mountain walks, including the valleys
// behind Liguria. The board publishes 9 hikes with GPX; this is the one that passes. Held: Pis del Pesio
// and Laghi della Brignola (already photo holds from the Alpi Marittime board), Anello di Narbona (2 km
// of T3), Lago Superiore di Roburent (4.4 km of the line not on OSM), Laghi di Chianale (900 m of climb),
// Pizzo d'Ormea (EE, 1,200 m), Vallone di Valasco (17 km there and back), Monviso north lakes (screened
// out before by the Monviso park lane). The hand-over note in the shared screen-visitcuneese folder has it.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PAGE = slug => `https://www.visitcuneese.it/dettaglio-itinerario/-/d/${slug}`;
const NATIONAL = communes => `No dog rule found online for the ${communes}, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried`;
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const PIEMONTE_LINK = { label: 'Regione Piemonte, protected areas and Natura 2000 layers (WFS)', url: 'https://geomap.reteunitaria.piemonte.it/ws/gsareprot/rp-01/areeprotwfs/wfs_gsareprot_1?service=WFS&version=1.1.0&request=GetCapabilities' };

const walks = [
  {
    id: 'valle-maira-sentiero-dei-ciclamini',
    page: PAGE('sentiero-dei-ciclamini'),
    name: 'Sentiero dei Ciclamini loop from Macra',
    slug: 'sentiero-dei-ciclamini-macra',
    gloss: 'a sunny waymarked loop from Macra in the Maira valley through the old hamlets of Langra, Caricatori, Camoglieres and Villar, on mule tracks and woodland paths where cyclamen flower in August and September',
    pageName: 'Sentiero dei Ciclamini',
    loop: true,
    quote: 'Macra, Valle Maira · 9 km circa · Dislivello 310 mt · Difficoltà T (Turistico) · Stagione Estate · Quota di partenza 805 mt · Quota di arrivo 1108 mt · Target Famiglie · “Un giro ad anello molto ben esposto al sole che parte dal centro di Macra e va a toccare in sequenza diverse borgate tra cui l’incantevole Camoglieres.”',
    area: 'Macra – Langra – Caricatori – Camoglieres – Villar (Valle Maira)',
    km1: 9,
    distance: 8.68,
    elevation: 310,
    hours: '3.08',
    comment: 'Commune: Macra (no commune dog rule found online: national rule). About 10% of the line crosses the ZSC IT1160040 Stazioni di Euphorbia valliniana Belli (Regione Piemonte WFS), which has no dog measure; no park or reserve. Roads: about 950 m of quiet asphalt lane between the hamlets (unclassified and residential, 10%); the rest is mule track and path, partly cobbled. OSM sac_scale hiking or mountain_hiking (T1–T2 on easy ground; the board grades it T). The line is the board’s own GPX; the waymarked OSM route “Sentiero dei ciclamini” (relation 7292506, local network) follows it. The board’s line steps into Camoglieres and back (about 330 m each way, sideTrips). The board publishes km and climb but no time: the time is measured by ORMA (DIN 33466) from the board’s figures. Photo: a waterfall on the Sentiero dei Ciclamini, Commons, 9 m from the line.',
    routeText: 'Official 9 km loop from Macra, as the Agenzia Turistica Locale del Cuneese publishes it on visitcuneese.it (310 m up, T); the stored line follows the board’s own GPX on OSM ways. The time, about 3 h, is measured by ORMA (DIN 33466).',
    startLabel: 'The centre of Macra (Bedale) in the Maira valley, where the board’s loop starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the centre of Macra (Bedale), on the Maira valley road; there is a fountain by the houses.',
      sequence: 'Follow the signs for the Sentiero dei Ciclamini out of the village and down past a wayside shrine to the hamlet of Langra (fountain) and on to Caricatori. The path then climbs gently across the sunny slope, past a spring, through woods and old terraces to a wayside shrine with a viewpoint over the valley. Carry on along the slope, past a fountain, to the stone hamlet of Camoglieres, with its fountain and painted chapels. From Camoglieres the path drops past more wayside shrines to the Pilone del Villar and the hamlet of Villar, then follows the valley side back to Macra.',
      switches: 'Sentiero dei Ciclamini signs out of Macra; down to Langra and Caricatori; up across the sunny slope to the shrine and viewpoint; on to Camoglieres; down past the Pilone del Villar to Villar; back along the valley side to Macra.',
    },
    routeNumbers: 'Follow the signs for the Sentiero dei Ciclamini from Macra through Langra, Caricatori, Camoglieres and Villar and back to Macra, as the Agenzia Turistica Locale del Cuneese describes it.',
    shapeNote: 'A loop from Macra through the hamlets of the Maira valley’s sunny side, as the board draws it (about 9 km, 310 m of climb).',
    elevationText: 'Official: about 9 km, 310 m of climb, T, between 805 m and 1,108 m (Agenzia Turistica Locale del Cuneese, visitcuneese.it). The board gives no time; about 3 h is measured by ORMA (DIN 33466). The stored line follows the board’s own GPX on OSM ways and measures 8.7 km.',
    photo: {
      platform: 'commons',
      file: 'Sentiero dei Ciclamini.jpg',
      local: 'valle-maira-sentiero-dei-ciclamini.jpg',
      src: 'piedmont-visitcuneese-1/img/macra-sentiero-dei-ciclamini.jpg',
      creator: 'Einaz80',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '27 September 2015',
      distance: 9,
      credit: 'A waterfall beside the Sentiero dei Ciclamini, on the walk',
      alt: 'A small stream falling in two white cascades over mossy rocks below a limestone cliff, framed by green plants and a fallen log',
    },
    shade: 60,
    heat: 'moderate',
    hazards: [
      'The board stresses that this loop is very sunny: on warm days start early and carry water for your dog',
      'About 950 m of the loop is on quiet lanes between the hamlets: keep your dog on a lead there and through the villages',
      'Parts of the old mule track are cobbled and can be slippery when wet',
    ],
    terrainType: 'Mule tracks, woodland paths and short quiet lanes',
    shadeDesc: 'Partly shaded: about half the loop runs through woods; the hamlets and the open, south-facing slopes are in full sun.',
    terrainDesc: 'One of the best-loved walks in the Cuneo valleys: a loop on the sunny side of the Maira valley linking the old stone hamlets of Macra, with wayside shrines, terraces and the frescoed chapels of Camoglieres. It is named after the cyclamen that flower along the path in August and September.',
    waterDesc: 'OSM maps fountains at Macra, Langra, Camoglieres and on the way back, and a spring near Caricatori. Bring water and a bowl for your dog as well.',
    dogNotes: 'Keep your dog on a lead in the hamlets and on the lanes between them.',
    tips: 'Start in the centre of Macra: about 9 km with 310 m of climb, about 3 h measured by ORMA. The board lists it for summer and for families; the cyclamen flower in August and September.',
    desc: 'A sunny loop from Macra in the Maira valley through the hamlets of Langra, Caricatori, Camoglieres and Villar, where cyclamen flower in late summer: about 9 km and 310 m of climb as the Cuneo tourist board lists, about 3 h.',
    sources: [NATIONAL('Comune di Macra'), 'About 10% of the line crosses the ZSC IT1160040 Stazioni di Euphorbia valliniana Belli, which has no dog measure; no park or reserve on the line (Regione Piemonte protected areas, ZSC and ZPS layers, checked 5 Dec 2026)'],
    links: [NATIONAL_LINK, PIEMONTE_LINK],
    sideTrips: [{ km: 6.08, note: 'Into the hamlet of Camoglieres and back to the path, about 330 m each way, as the board’s own line goes: its text names Camoglieres as the loop’s highlight.' }],
    line: { guidefile: 'piedmont-visitcuneese-1/ciclamini.gpx', km: 9, ascent: 310, time: '3:05' },
    itName: 'Sentiero dei Ciclamini da Macra',
    it: {
      gloss: 'un anello segnato e soleggiato da Macra in Valle Maira tra le antiche borgate di Langra, Caricatori, Camoglieres e Villar, su mulattiere e sentieri nel bosco dove ad agosto e settembre fioriscono i ciclamini',
      desc: 'Un anello soleggiato da Macra in Valle Maira tra le borgate di Langra, Caricatori, Camoglieres e Villar, dove a fine estate fioriscono i ciclamini: circa 9 km e 310 m di dislivello come indica l’ATL del Cuneese, circa 3 h.',
      tips: 'Parti dal centro di Macra: circa 9 km con 310 m di dislivello, circa 3 h misurate da ORMA. Il portale lo propone per l’estate e per le famiglie; i ciclamini fioriscono ad agosto e settembre.',
      terrainType: 'Mulattiere, sentieri nel bosco e brevi stradine tranquille',
      shadeDesc: 'In parte all’ombra: circa metà dell’anello passa nel bosco; le borgate e i versanti aperti esposti a sud sono in pieno sole.',
      terrainDesc: 'Uno dei percorsi più amati delle valli cuneesi: un anello sul versante soleggiato della Valle Maira che collega le antiche borgate in pietra di Macra, con piloni votivi, terrazzamenti e le cappelle affrescate di Camoglieres. Prende il nome dai ciclamini che fioriscono lungo il sentiero ad agosto e settembre.',
      waterDesc: 'OSM indica fontane a Macra, a Langra, a Camoglieres e sulla via del ritorno, e una sorgente vicino a Caricatori. Porta comunque acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio nelle borgate e sulle stradine che le collegano.',
      startLabel: 'Il centro di Macra (Bedale) in Valle Maira, dove parte l’anello del portale',
      alt: 'Un piccolo torrente che scende in due cascatelle bianche su rocce coperte di muschio sotto una parete calcarea, tra piante verdi e un tronco caduto',
      credit: 'Una cascatella lungo il Sentiero dei Ciclamini, sul percorso',
      start: 'Parti dal centro di Macra (Bedale), sulla strada della Valle Maira; vicino alle case c’è una fontana.',
      sequence: 'Segui le indicazioni per il Sentiero dei Ciclamini fuori dal paese e scendi oltre un pilone votivo fino alla borgata di Langra (fontana) e poi a Caricatori. Il sentiero sale quindi dolcemente lungo il versante soleggiato, oltre una sorgente, tra boschi e vecchi terrazzamenti, fino a un pilone votivo con un punto panoramico sulla valle. Prosegui a mezzacosta, oltre una fontana, fino alla borgata in pietra di Camoglieres, con la sua fontana e le cappelle dipinte. Da Camoglieres il sentiero scende oltre altri piloni votivi fino al Pilone del Villar e alla borgata di Villar, poi segue il fianco della valle fino a Macra.',
      switches: 'Indicazioni Sentiero dei Ciclamini fuori da Macra; giù a Langra e Caricatori; su per il versante soleggiato fino al pilone e al punto panoramico; avanti fino a Camoglieres; giù oltre il Pilone del Villar fino a Villar; lungo il fianco della valle fino a Macra.',
      hazards: [
        'Il portale sottolinea che l’anello è molto soleggiato: nelle giornate calde parti presto e porta acqua per il cane',
        'Circa 950 m dell’anello sono su stradine tranquille tra le borgate: tieni il cane al guinzaglio lì e nei paesi',
        'Alcuni tratti della vecchia mulattiera sono acciottolati e possono essere scivolosi col bagnato',
      ],
    },
  },
];

module.exports = {
  batch: 'Piedmont batch (visitcuneese.it, ATL del Cuneese) 1',
  at: '2026-12-05T01:00:00.000Z',
  source: {
    portal: 'the Agenzia Turistica Locale del Cuneese on visitcuneese.it',
    publisher: 'Agenzia Turistica Locale del Cuneese (ATL del Cuneese)',
    operator: 'Agenzia Turistica Locale del Cuneese',
    authority: 'Agenzia Turistica Locale del Cuneese',
    tag: 'tourist board',
    name: 'ATL del Cuneese',
    pageLabel: w => `Agenzia Turistica Locale del Cuneese, “${w.pageName}” (visitcuneese.it)`,
    guideLabel: w => `Agenzia Turistica Locale del Cuneese, ${w.pageName} (GPX, visitcuneese.it)`,
    linkLabel: w => `visitcuneese.it: ${w.pageName}`,
    header: () => 'new-trail Piedmont, visitcuneese.it (ATL del Cuneese) batch 1',
  },
  countNote: 'with the first walk from the Cuneo tourist board’s own site: the Sentiero dei Ciclamini loop from Macra in the Maira valley.',
  walks,
};

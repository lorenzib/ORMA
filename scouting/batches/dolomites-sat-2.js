// Dolomites SAT batch 2 (the SAT path register for Trentino, with the waymarked OSM routes as the line).
// Screened 5–7 December 2026 with batch 1 (#1930), after the owner asked for many more mountain walks, the
// Dolomites deepest, and said to do the SAT register for the Dolomites. These three were held in batch 1 for a rule
// check, done on 7 December 2026:
// - E658 Passo San Pellegrino – Passo Valles: ZSC IT3120160 Lagorai on part of the line (Trentino’s conservation
//   measures, DGP 2378/2010 and 632/2013, set no dog rule) and the edge of the Paneveggio – Pale di San Martino park at
//   Passo Valles (Art. 54 c. 2: dogs always on a lead; no zone of the park bans dogs). About 4 km of the line is in
//   Falcade (Veneto), where no commune dog rule was found online; Veneto’s Natura 2000 measures (DGR 786/2016) set none.
// - O317 Vallesinella – Rifugio Tuckett and O382 Vallesinella – Rifugio Graffer (Grostè): Adamello Brenta park. Its
//   zone A (riserva integrale, Art. 9 of the Norme di attuazione) has no dog ban: walkers keep to the marked paths there
//   (Art. 36 c. 1 b), and from 1 April to 15 July walkers who are not residents keep to the paths in the special
//   reserves (Art. 16 c. 5 a, Art. 36 c. 1 a). Dogs are always on a lead anywhere in the park (Art. 28 c. 6 c).
// The register gives no line, climb or time; each line is the OSM hiking route with the same reg_ref, and the climb
// and the time are measured by ORMA (EU-DEM 25 m, DIN 33466). The hand-over note in the shared screen-cai-osm folder
// has the rest.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const REGISTER = 'https://www.sat.tn.it/wp-content/uploads/2026/03/7.-Catasto-SAT-al-30.11.2025.pdf';
const NATIONAL_RULE = 'Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in urban areas and places open to the public, and a muzzle carried';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const N2000_LINK = { label: 'Ministero dell’Ambiente, Geoportale Nazionale: Natura 2000 SIC, ZSC and ZPS layer and EUAP protected areas (WMS)', url: 'http://wms.pcn.minambiente.it/ogc?map=/ms_ogc/WMS_v1.3/Vettoriali/SIC_ZSC_ZPS.map&service=WMS&request=GetCapabilities&version=1.3.0' };
const PNAB_NORME = 'https://www.pnab.it/getFile?type=allegato&id=2464&code=e2d7b13498a021db381eaf04ded24d58';
const PNAB_RULE = 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (Variante 2018, Giunta provinciale deliberation 2029 of 13 December 2019), Art. 28 c.6 c: dogs must always be kept on a lead in the park; in zone A (riserve integrali) walkers keep to the marked paths (Art. 36 c.1 b), and from 1 April to 15 July non-residents keep to the paths in the special reserves (Art. 16 c.5 a)';
const PNAB_LINKS = [
  { label: 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (PDF), Art. 28, 36', url: PNAB_NORME },
  { label: 'Parco Naturale Adamello Brenta, rules on wildlife and dogs', url: 'https://www.pnab.it/it/ente/regolamento-fauna' },
];
const TRE_VILLE = 'Comune di Tre Ville: no police or animal regulation with a dog rule was found online; the park’s lead rule covers the whole walk';
const TN_N2000 = 'Natura 2000: Trentino’s conservation measures (DGP 2378/2010 and 632/2013) set no dog rule for walkers';
const PANEVEGGIO_RULE = 'Parco Naturale Paneveggio Pale di San Martino, Piano del Parco, Norme di Attuazione, Art. 54 c. 2 (Giunta Provinciale di Trento, del. n. 29 of 22.1.2016): “i cani devono sempre essere tenuti al guinzaglio”; no zone of the park bans dogs';
const PANEVEGGIO_LINK = { label: 'Parco Naturale Paneveggio Pale di San Martino, Piano del Parco (Norme di Attuazione, Art. 54)', url: 'https://www.parcopan.org/ente-parco/il-piano-del-parco/' };
const MOENA_RULE = 'Comune di Moena, Regole per la conduzione dei cani nel territorio comunale (August 2026): a lead in public places, bags, a bottle of water to rinse urine off pavements, and a muzzle when it is crowded';
const MOENA_LINK = { label: 'Comune di Moena, Regole per la conduzione dei cani', url: 'https://www.comune.moena.tn.it/ocmultibinary/download/4674/72838/4/6d6402a9f76531cb63cb42cee6b639e4.pdf/file/regole%2Bper%2Bconduzione%2Bcani.pdf' };
const BY3 = { platform: 'commons', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = (file, local) => ({ local, src: `dolomites-sat-2/img/${file}` });
const PASTURE_EN = 'In summer cows may graze near the path and the huts: keep your dog on a short lead near the herds and away from calves';
const PASTURE_IT = 'D’estate le mucche possono pascolare vicino al sentiero e ai rifugi: tieni il cane al guinzaglio corto vicino alle mandrie e lontano dai vitelli';
const BRENTA_LEAD_EN = 'Keep your dog on a lead all the way: the Parco Naturale Adamello Brenta requires dogs on a lead at all times anywhere in the park. Stay on the marked path.';
const BRENTA_LEAD_IT = 'Tieni il cane al guinzaglio per tutto il percorso: il Parco Naturale Adamello Brenta impone di tenere sempre i cani al guinzaglio in tutto il territorio del Parco. Resta sul sentiero segnato.';
const VALLESINELLA_EN = 'In summer the Vallesinella car park, at the end of the road from Madonna di Campiglio, is paid and can be booked online on the park’s site (book.pnab.it), and the Vallesinella Express shuttle runs up from Campiglio; outside the summer service the road is open as usual.';
const VALLESINELLA_IT = 'D’estate il parcheggio di Vallesinella, in fondo alla strada da Madonna di Campiglio, è a pagamento e si può prenotare online sul sito del Parco (book.pnab.it), e da Campiglio sale la navetta Vallesinella Express; fuori dal servizio estivo la strada è aperta come sempre.';

const walks = [
  {
    id: 'fassa-sat-san-pellegrino-passo-valles',
    code: 'E658',
    rel: 1748124,
    page: REGISTER,
    name: 'Passo Valles from Passo San Pellegrino',
    slug: 'passo-valles-passo-san-pellegrino',
    gloss: 'SAT path 658 from Passo San Pellegrino, east over the open pastures under Col Margherita and past Lago Cavia, to Passo Valles under the Pale di San Martino, and back the same way',
    pageName: 'Pas de Sen Pelegrin – Passo Valles',
    loop: false,
    quote: 'Catasto SAT · E658 · PAS DE SEN PELEGRIN · PASSO VALLES · Difficoltà E · Lunghezza 6390 m',
    area: 'Passo San Pellegrino – Col Margherita – Lago Cavia – Passo Valles (Moena and Falcade)',
    km1: 6.4,
    distance: 12.8,
    elevation: 528,
    hours: '4.61',
    comment: 'Communes: Moena at Passo San Pellegrino (lead in public places, muzzle when crowded), Falcade (Veneto, about 4 km; no commune dog rule found online: national rule) and Primiero San Martino di Castrozza near Passo Valles (no commune dog rule found online). Park: the line touches the Parco Naturale Paneveggio – Pale di San Martino near Passo Valles (1 of 27 samples, Ministero dell’Ambiente EUAP layer), Art. 54 c. 2: dogs always on a lead; no zone of the park bans dogs. Natura 2000: ZSC IT3120160 Lagorai on 4 of 27 samples; Trentino’s conservation measures (DGP 2378/2010 and 632/2013) set no dog rule, and Veneto’s (DGR 786/2016) none for walkers. Roads: about 130 m along the SS346 at Passo San Pellegrino at the start, the only main road; the rest is path (about 4.2 km, of which about 3.9 km OSM sac_scale mountain_hiking, T2) and gravel track (about 1.9 km). The register grades the path E. The line is OSM hiking route 658 (relation 1748124, reg_ref E658), 6.31 km against the register’s 6.39 km. The SAT register gives no climb or time, so both are measured by ORMA (EU-DEM 25 m, DIN 33466). Shade 13% on OSM woods. Photo: the Pale di San Martino from the path, 13 m from the line, about 1.6 km before Passo Valles.',
    startLabel: 'Passo San Pellegrino, by the church of Sant’Antonio, where SAT path 658 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Passo San Pellegrino, by the small church of Sant’Antonio da Padova and the car park beside the pass road.',
      sequence: 'Walk east for about 130 m beside the pass road, then follow the red and white signs for SAT path 658 and Passo Valles off the road onto the pastures. The path and a gravel track cross the open slopes under Col Margherita, through the San Pellegrino ski area, which in summer is grazing land. It passes the small Lago Cavia and runs on along the hillside, with the Pale di San Martino coming into view ahead. It ends at Passo Valles (2,032 m), at the Rifugio Capanna Passo Valles beside the pass road. Come back the same way.',
      switches: 'SAT 658 signs east from the church at Passo San Pellegrino; off the pass road onto the pastures under Col Margherita; past Lago Cavia; along the hillside to the Rifugio Capanna Passo Valles; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for SAT path 658 and Passo Valles from Passo San Pellegrino, as the SAT path register numbers it, and come back the same way.',
    shapeNote: 'The SAT register lists this path one way, from Passo San Pellegrino to Passo Valles (6.4 km, grade E), with no climb or time. ORMA walks it there and back on the same path: 12.8 km with 528 m of climb, about 4 h 35, the climb and time measured by ORMA.',
    elevationText: 'Official one way: 6.4 km, grade E, from Passo San Pellegrino (1,918 m) to Passo Valles (2,032 m) (SAT, Catasto dei sentieri al 30.11.2025, path E658). There and back on the same path: 12.8 km with 528 m of climb in all, about 4 h 35, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BY3,
      file: 'Dolomites - Alta Via 2, Stage 05-11 Rifugio Castiglioni to Rifugio Passo di Valles - panoramio (2).jpg',
      ...img('san-pellegrino-pale-di-san-martino.jpg', 'fassa-sat-san-pellegrino-passo-valles.jpg'),
      creator: 'Hans Braam',
      date: '13 September 2012',
      distance: 13,
      credit: 'The Pale di San Martino from the path, about 1.6 km before Passo Valles',
      alt: 'Golden autumn pastures in evening light rise to a rocky ridge, with the pale rock towers of the Pale di San Martino behind under a blue sky with white clouds',
    },
    shade: 13,
    heat: 'high',
    hazards: [
      'The walk starts beside the pass road at Passo San Pellegrino, busy in summer: keep your dog on a short lead until you leave the road',
      'About 3.9 km of the path is mountain path (T2): narrow and uneven in places; take it slowly with old dogs or dogs not used to mountain paths',
      'The walk is almost all open, with little shade: on warm days start early and carry plenty of water for your dog',
      PASTURE_EN,
    ],
    terrainType: 'Mountain path and gravel track',
    shadeDesc: 'Mostly open: only short stretches pass scattered larches and spruce; the pastures and both passes are in full sun.',
    terrainDesc: 'A walk between two Dolomite passes along the border of Trentino and the Veneto: open alpine pastures under Col Margherita, a small mountain lake, and the Pale di San Martino rising ahead as you near Passo Valles.',
    waterDesc: 'OSM maps a drinking fountain on the path about 500 m before Passo Valles, and the Rifugio Capanna Passo Valles has water; there are huts and bars at Passo San Pellegrino. Small streams cross the path, but bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a lead at Passo San Pellegrino, which Moena requires in public places, near the cows, and near Passo Valles, where the line enters the Paneveggio – Pale di San Martino park, which requires dogs on a lead.',
    tips: 'Start at Passo San Pellegrino: 6.4 km to Passo Valles, then the same way back, about 4 h 35 in all with 528 m of climb, measured by ORMA. The Rifugio Capanna Passo Valles at the turning point serves food.',
    desc: 'SAT path 658 from Passo San Pellegrino over the open pastures under Col Margherita and past Lago Cavia to Passo Valles, under the Pale di San Martino: 12.8 km there and back with 528 m of climb, about 4 h 35.',
    sources: [MOENA_RULE, `Comune di Falcade and Comune di Primiero San Martino di Castrozza: no police or animal regulation with a dog rule was found online, so the national rule applies: ${NATIONAL_RULE}`, PANEVEGGIO_RULE, `${TN_N2000}; ZSC IT3120160 Lagorai on part of the line (Ministero dell’Ambiente PCN layer, checked 7 Dec 2026); Veneto Natura 2000 conservation measures (DGR 786/2016): no dog rule for walkers`],
    links: [MOENA_LINK, NATIONAL_LINK, PANEVEGGIO_LINK, N2000_LINK],
    line: { guidefile: 'dolomites-sat-2/sat-E658.gpx', km: 12.8, ascent: 528, time: '4:37' },
    itName: 'Passo Valles da Passo San Pellegrino',
    it: {
      gloss: 'il sentiero SAT 658 da Passo San Pellegrino, verso est sui pascoli aperti sotto il Col Margherita e oltre il Lago Cavia, fino a Passo Valles sotto le Pale di San Martino, e ritorno per la stessa via',
      desc: 'Il sentiero SAT 658 da Passo San Pellegrino sui pascoli aperti sotto il Col Margherita e oltre il Lago Cavia fino a Passo Valles, sotto le Pale di San Martino: 12,8 km andata e ritorno con 528 m di dislivello, circa 4 h 35.',
      tips: 'Parti da Passo San Pellegrino: 6,4 km fino a Passo Valles, poi ritorno per la stessa via, circa 4 h 35 in tutto con 528 m di dislivello, misurate da ORMA. Il Rifugio Capanna Passo Valles, dove si torna indietro, ha la cucina aperta.',
      terrainType: 'Sentiero di montagna e strada sterrata',
      shadeDesc: 'Quasi tutto scoperto: solo brevi tratti passano tra larici e abeti sparsi; i pascoli e i due passi sono in pieno sole.',
      terrainDesc: 'Un percorso tra due passi dolomitici lungo il confine tra Trentino e Veneto: pascoli alpini aperti sotto il Col Margherita, un piccolo lago di montagna e le Pale di San Martino che si alzano davanti avvicinandosi a Passo Valles.',
      waterDesc: 'OSM indica una fontanella sul sentiero circa 500 m prima di Passo Valles, e il Rifugio Capanna Passo Valles ha acqua; a Passo San Pellegrino ci sono rifugi e bar. Piccoli ruscelli attraversano il sentiero, ma porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio a Passo San Pellegrino, come Moena impone nei luoghi pubblici, vicino alle mucche e vicino a Passo Valles, dove il percorso entra nel Parco Paneveggio – Pale di San Martino, che impone il guinzaglio.',
      startLabel: 'Passo San Pellegrino, vicino alla chiesa di Sant’Antonio, dove parte il sentiero SAT 658',
      alt: 'Pascoli dorati d’autunno nella luce della sera salgono verso una cresta rocciosa, con le pallide torri delle Pale di San Martino dietro sotto un cielo azzurro con nuvole bianche',
      credit: 'Le Pale di San Martino dal sentiero, circa 1,6 km prima di Passo Valles',
      start: 'Parti da Passo San Pellegrino, vicino alla chiesetta di Sant’Antonio da Padova e al parcheggio accanto alla strada del passo.',
      sequence: 'Cammina verso est per circa 130 m accanto alla strada del passo, poi segui i segnavia bianco-rossi del sentiero SAT 658 per Passo Valles, lasciando la strada sui pascoli. Il sentiero e una strada sterrata attraversano i pendii aperti sotto il Col Margherita, nell’area sciistica di San Pellegrino, che d’estate è pascolo. Passa il piccolo Lago Cavia e prosegue a mezza costa, con le Pale di San Martino che compaiono davanti. Arriva a Passo Valles (2.032 m), al Rifugio Capanna Passo Valles accanto alla strada del passo. Torna per la stessa via.',
      switches: 'Segnavia SAT 658 verso est dalla chiesa di Passo San Pellegrino; lascia la strada del passo sui pascoli sotto il Col Margherita; oltre il Lago Cavia; a mezza costa fino al Rifugio Capanna Passo Valles; ritorno per la stessa via.',
      hazards: [
        'Il percorso parte accanto alla strada del Passo San Pellegrino, trafficata d’estate: tieni il cane al guinzaglio corto finché non lasci la strada',
        'Circa 3,9 km del percorso sono sentiero di montagna (T2): stretto e irregolare a tratti; vai piano con cani anziani o non abituati ai sentieri di montagna',
        'Il percorso è quasi tutto scoperto, con poca ombra: nelle giornate calde parti presto e porta molta acqua per il cane',
        PASTURE_IT,
      ],
    },
  },
  {
    id: 'campiglio-sat-vallesinella-tuckett',
    code: 'O317',
    rel: 305189,
    page: REGISTER,
    name: 'Rifugio Tuckett from Vallesinella',
    slug: 'rifugio-tuckett-vallesinella',
    gloss: 'SAT path 317 from the Vallesinella car park above Madonna di Campiglio, up through the woods past the Rifugio Casinei and over the open slopes to the Rifugio Tuckett e Sella under the Castelletto, in the Brenta Dolomites, and back the same way',
    pageName: 'Vallesinella – Rif. “F.F. Tuckett e Q. Sella”',
    loop: false,
    quote: 'Catasto SAT · O317 · VALLESINELLA · RIF. “F.F.TUCKETT e Q. SELLA” · Difficoltà E · Lunghezza 4290 m',
    area: 'Vallesinella – Rifugio Casinei – Rifugio Tuckett (Tre Ville, Brenta Dolomites, Adamello Brenta park)',
    km1: 4.3,
    distance: 8.6,
    elevation: 759,
    hours: '5.12',
    comment: 'Commune: Tre Ville (no commune dog rule found online; the park’s lead rule covers the walk). Park: Parco Naturale Adamello Brenta over the whole line, Art. 28 c.6 c: dogs always on a lead anywhere in the park; zone A (Art. 9) has no dog ban, and walkers keep to the marked paths there (Art. 36 c.1 b). Natura 2000: the ministry layer returned no site on 7 Dec 2026; Trentino’s conservation measures (DGP 2378/2010 and 632/2013) set no dog rule either way. Roads: none; path all the way (OSM sac_scale hiking and mountain_hiking, about 2.6 km T2), with about 31 m marked demanding_mountain_hiking (T3) near the top, a short pitch: caution line. The register grades the path E. The line is OSM hiking route 317 (relation 305189, reg_ref O317), 4.17 km against the register’s 4.29 km. The SAT register gives no climb or time, so both are measured by ORMA (DIN 33466). The path only climbs (OSM: 760 m up, 0 m down), and the EU-DEM 25 m under-reads the hut (716 m), so the climb is the hut’s height less the start’s: 2,272 m less 1,513 m, 759 m. Shade about 35%: OSM maps almost no woods here (4%), so the share is read from Mapillary frames along the line (spruce woods from Vallesinella to just above the Rifugio Casinei, about 1.5 km). Photo: the Rifugio Tuckett, 32 m from the line’s end.',
    startLabel: 'The Vallesinella car park above Madonna di Campiglio, where SAT path 317 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Vallesinella car park, at the end of the road up from Madonna di Campiglio, by the Vallesinella di Sotto information point.',
      sequence: 'Follow the red and white signs for SAT path 317 and the Rifugio Tuckett up through the spruce woods to the Rifugio Casinei (1,825 m). Above the hut the path climbs on, out of the trees and over the open, stony slopes under the walls of the Brenta, with one short steeper, rockier step near the top. It reaches the Rifugio Tuckett and the Rifugio Quintino Sella (2,272 m), side by side under the Castelletto di Vallesinella. Come back the same way.',
      switches: 'SAT 317 signs from the Vallesinella car park; up through the woods to the Rifugio Casinei; out of the trees over the open slopes; up the last rocky step to the Rifugio Tuckett; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for SAT path 317 and the Rifugio Tuckett from Vallesinella, as the SAT path register numbers it, and come back the same way.',
    shapeNote: 'The SAT register lists this path one way, from Vallesinella to the Rifugio Tuckett e Sella (4.3 km, grade E), with no climb or time. ORMA walks it there and back on the same path: 8.6 km with 759 m of climb, about 5 h 05, the climb and time measured by ORMA.',
    elevationText: 'Official one way: 4.3 km, grade E, from Vallesinella (1,513 m) to the Rifugio Tuckett (2,272 m) (SAT, Catasto dei sentieri al 30.11.2025, path O317). There and back on the same path: 8.6 km with 759 m of climb in all (the hut’s height less Vallesinella’s, 1,513 m), about 5 h 05 by DIN 33466, measured by ORMA.',
    photo: {
      ...BYSA4,
      file: 'Rifugio Tuckett, 2272 m, 2014-07-03.jpg',
      ...img('vallesinella-rifugio-tuckett.jpg', 'campiglio-sat-vallesinella-tuckett.jpg'),
      creator: 'Michael 2015',
      date: '3 July 2014',
      distance: 32,
      credit: 'The Rifugio Tuckett, where the walk turns back',
      alt: 'A stone mountain hut with blue and white shutters and a wooden fence on pale limestone rock, with snowy peaks and green valleys behind under a clear blue sky',
    },
    shade: 35,
    heat: 'moderate',
    hazards: [
      'A long, steady climb, about 760 m: only for fit dogs used to mountain days; take it slowly on the way down',
      'About 2.6 km of the path is mountain path (T2), and near the top a short step of about 30 m is steeper and rocky: lift or help a small dog if needed, and take care on the way down',
      'The upper slopes are open and stony: on warm days start early and carry water for your dog',
      'The path is one of the busiest in the Brenta in summer: keep your dog close when others pass',
    ],
    terrainType: 'Mountain path, woods then open stony slopes',
    shadeDesc: 'Shaded in the spruce woods up to the Rifugio Casinei; above it the slopes are open and in full sun.',
    terrainDesc: 'One of the classic hut walks of the Brenta Dolomites: from the Vallesinella car park above Madonna di Campiglio, up through the woods to the Rifugio Casinei and then over open slopes to the Rifugio Tuckett and the Rifugio Sella, under the towers of the Castelletto, with the Adamello–Presanella across the valley.',
    waterDesc: 'The Rifugio Casinei, about halfway, and the Rifugio Tuckett at the top have water and food; there is a bar at Vallesinella. Bring water and a bowl for your dog for the open upper slopes.',
    dogNotes: BRENTA_LEAD_EN,
    tips: `Start at the Vallesinella car park above Madonna di Campiglio: 4.3 km and about 760 m up to the Rifugio Tuckett, then the same way back, about 5 h 05 in all, measured by ORMA. ${VALLESINELLA_EN}`,
    desc: 'SAT path 317 from Vallesinella above Madonna di Campiglio, up through the woods past the Rifugio Casinei to the Rifugio Tuckett under the Brenta Dolomites: 8.6 km there and back with 759 m of climb, about 5 h 05.',
    sources: [PNAB_RULE, TRE_VILLE, TN_N2000],
    links: [...PNAB_LINKS, N2000_LINK],
    line: { guidefile: 'dolomites-sat-2/sat-O317.gpx', km: 8.6, ascent: 759, time: '5:07' },
    itName: 'Rifugio Tuckett da Vallesinella',
    it: {
      gloss: 'il sentiero SAT 317 dal parcheggio di Vallesinella sopra Madonna di Campiglio, su nel bosco oltre il Rifugio Casinei e sui pendii aperti fino al Rifugio Tuckett e Sella sotto il Castelletto, nelle Dolomiti di Brenta, e ritorno per la stessa via',
      desc: 'Il sentiero SAT 317 da Vallesinella sopra Madonna di Campiglio, su nel bosco oltre il Rifugio Casinei fino al Rifugio Tuckett sotto le Dolomiti di Brenta: 8,6 km andata e ritorno con 759 m di dislivello, circa 5 h 05.',
      tips: `Parti dal parcheggio di Vallesinella sopra Madonna di Campiglio: 4,3 km e circa 760 m di salita fino al Rifugio Tuckett, poi ritorno per la stessa via, circa 5 h 05 in tutto, misurate da ORMA. ${VALLESINELLA_IT}`,
      terrainType: 'Sentiero di montagna, prima nel bosco poi su pendii sassosi aperti',
      shadeDesc: 'All’ombra nel bosco di abeti fino al Rifugio Casinei; sopra il rifugio i pendii sono aperti e in pieno sole.',
      terrainDesc: 'Una delle classiche salite ai rifugi delle Dolomiti di Brenta: dal parcheggio di Vallesinella sopra Madonna di Campiglio, su nel bosco fino al Rifugio Casinei e poi sui pendii aperti fino al Rifugio Tuckett e al Rifugio Sella, sotto le torri del Castelletto, con l’Adamello–Presanella dall’altra parte della valle.',
      waterDesc: 'Il Rifugio Casinei, circa a metà, e il Rifugio Tuckett in cima hanno acqua e cucina; a Vallesinella c’è un bar. Porta acqua e una ciotola per il cane per i pendii aperti in alto.',
      dogNotes: BRENTA_LEAD_IT,
      startLabel: 'Il parcheggio di Vallesinella sopra Madonna di Campiglio, dove parte il sentiero SAT 317',
      alt: 'Un rifugio di pietra con imposte bianche e azzurre e una staccionata di legno sulla roccia calcarea chiara, con cime innevate e valli verdi dietro sotto un cielo azzurro limpido',
      credit: 'Il Rifugio Tuckett, dove il percorso torna indietro',
      start: 'Parti dal parcheggio di Vallesinella, in fondo alla strada che sale da Madonna di Campiglio, vicino al punto informativo di Vallesinella di Sotto.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero SAT 317 per il Rifugio Tuckett su nel bosco di abeti fino al Rifugio Casinei (1.825 m). Sopra il rifugio il sentiero continua a salire, esce dal bosco e attraversa i pendii aperti e sassosi sotto le pareti del Brenta, con un breve gradino più ripido e roccioso vicino alla cima. Arriva al Rifugio Tuckett e al Rifugio Quintino Sella (2.272 m), uno accanto all’altro sotto il Castelletto di Vallesinella. Torna per la stessa via.',
      switches: 'Segnavia SAT 317 dal parcheggio di Vallesinella; su nel bosco fino al Rifugio Casinei; fuori dal bosco sui pendii aperti; su per l’ultimo gradino roccioso fino al Rifugio Tuckett; ritorno per la stessa via.',
      hazards: [
        'Una salita lunga e costante, circa 760 m: solo per cani allenati alle giornate in montagna; scendi con calma',
        'Circa 2,6 km del percorso sono sentiero di montagna (T2), e vicino alla cima un breve gradino di circa 30 m è più ripido e roccioso: aiuta o prendi in braccio un cane piccolo se serve, e fai attenzione in discesa',
        'I pendii in alto sono aperti e sassosi: nelle giornate calde parti presto e porta acqua per il cane',
        'D’estate è uno dei sentieri più frequentati del Brenta: tieni il cane vicino quando passano altri escursionisti',
      ],
    },
  },
  {
    id: 'campiglio-sat-vallesinella-groste',
    code: 'O382',
    rel: 1649181,
    page: REGISTER,
    name: 'Rifugio Graffer (Grostè) from Vallesinella',
    slug: 'rifugio-graffer-groste-vallesinella',
    gloss: 'SAT path 382, the Sentiero della Corna Rossa, from the Vallesinella car park above Madonna di Campiglio, past the Malga Vallesinella di Sopra and up through the woods and pastures to the Rifugio Graffer at the Grostè, under the Brenta Dolomites, and back the same way',
    pageName: 'Sentiero della Corna Rossa: Vallesinella – Rif. Grostè “Giorgio Graffer”',
    loop: false,
    quote: 'Catasto SAT · O382 · SENTIERO DELLA CORNA ROSSA · VALLESINELLA · RIF. GROSTÉ “GIORGIO GRAFFER” · Difficoltà E · Lunghezza 5230 m',
    area: 'Vallesinella – Malga Vallesinella di Sopra – Rifugio Graffer (Tre Ville, Brenta Dolomites, Adamello Brenta park)',
    km1: 5.2,
    distance: 10.5,
    elevation: 748,
    hours: '5.30',
    comment: 'Commune: Tre Ville (no commune dog rule found online; the park’s lead rule covers the walk). Park: Parco Naturale Adamello Brenta over the whole line (OSM park boundary at the Grostè end), Art. 28 c.6 c: dogs always on a lead anywhere in the park; zone A (Art. 9) has no dog ban, and walkers keep to the marked paths there (Art. 36 c.1 b). Natura 2000: the ministry layer returned no site on 7 Dec 2026; Trentino’s conservation measures (DGP 2378/2010 and 632/2013) set no dog rule either way. Roads: none; path (about 4.9 km) and about 260 m of gravel track; only 21 m marked mountain_hiking (T2). The register grades the path E. The line is OSM hiking route 382 (relation 1649181, reg_ref O382), 5.15 km against the register’s 5.23 km, walked from Vallesinella (the OSM relation runs from the Grostè). The SAT register gives no climb or time, so both are measured by ORMA (DIN 33466). The path only climbs (OSM: 750 m up, 0 m down), and the EU-DEM 25 m under-reads the hut (713 m), so the climb is the hut’s height less the start’s: 2,261 m less 1,513 m, 748 m. Shade about 35%: OSM maps almost no woods here (3%), so the share is read from Mapillary frames along the line (spruce woods on the lower 2 km, with the clearing of the Malga Vallesinella di Sopra). Photo: Mapillary, the path at the Malga Vallesinella di Sopra, on the line about 1.6 km from Vallesinella.',
    startLabel: 'The Vallesinella car park above Madonna di Campiglio, where SAT path 382 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Vallesinella car park, at the end of the road up from Madonna di Campiglio, by the Vallesinella di Sotto information point.',
      sequence: 'Follow the red and white signs for SAT path 382, the Sentiero della Corna Rossa, and the Rifugio Graffer up through the woods to the meadow and wooden hut of the Malga Vallesinella di Sopra. The path climbs on through spruce woods and then up the open pastures and ski slopes under the Corna Rossa, with the walls of the Brenta to the right. It ends at the Rifugio Giorgio Graffer (2,261 m) at the Grostè, beside the top station of the Grostè cable car. Come back the same way.',
      switches: 'SAT 382 signs from the Vallesinella car park; up through the woods to the Malga Vallesinella di Sopra; on up through the woods and over the pastures under the Corna Rossa; to the Rifugio Graffer at the Grostè; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for SAT path 382, the Sentiero della Corna Rossa, from Vallesinella to the Rifugio Graffer, as the SAT path register numbers it, and come back the same way.',
    shapeNote: 'The SAT register lists this path one way, between Vallesinella and the Rifugio Graffer at the Grostè (5.2 km, grade E), with no climb or time. ORMA walks it there and back on the same path from Vallesinella: 10.5 km with 748 m of climb, about 5 h 20, the climb and time measured by ORMA.',
    elevationText: 'Official one way: 5.2 km, grade E, between Vallesinella (1,513 m) and the Rifugio Graffer at the Grostè (2,261 m) (SAT, Catasto dei sentieri al 30.11.2025, path O382). There and back on the same path: 10.5 km with 748 m of climb in all (the hut’s height less Vallesinella’s, 1,513 m), about 5 h 20 by DIN 33466, measured by ORMA.',
    photo: {
      ...MLY,
      ...img('vallesinella-corna-rossa-malga.jpg', 'campiglio-sat-vallesinella-groste.jpg'),
      key: '9116798148333522',
      creator: 'ursus',
      date: '30 September 2024',
      distance: 2,
      credit: 'The path at the Malga Vallesinella di Sopra, about 1.6 km from Vallesinella, on the walk',
      alt: 'A narrow dirt path crosses a sunny mountain meadow with boulders towards a small wooden hut and a bench, with spruce woods all around',
    },
    shade: 35,
    heat: 'moderate',
    hazards: [
      'A long climb, about 750 m: only for fit dogs used to mountain days; take it slowly on the way down',
      'The upper pastures under the Corna Rossa are open and sunny, and in winter they are ski slopes: on warm days start early and carry water for your dog',
      'The Grostè is busy in summer, with the cable car and the hut: keep your dog on a short lead at the top',
      PASTURE_EN,
    ],
    terrainType: 'Mountain path, woods then open pastures',
    shadeDesc: 'Shaded in the spruce woods on the lower half; the pastures under the Corna Rossa and the Grostè are open and in full sun.',
    terrainDesc: 'A quieter way up to the Grostè from Madonna di Campiglio: from the Vallesinella car park past an old mountain pasture hut, up through the woods and over the open pastures under the red rock of the Corna Rossa, to the Rifugio Graffer, looking along the Brenta Dolomites.',
    waterDesc: 'The Rifugio Graffer at the top has water and food, and there is a bar at Vallesinella; OSM maps no fountain on the way. Bring plenty of water and a bowl for your dog.',
    dogNotes: BRENTA_LEAD_EN,
    tips: `Start at the Vallesinella car park above Madonna di Campiglio: 5.2 km and about 750 m up to the Rifugio Graffer, then the same way back, about 5 h 20 in all, measured by ORMA. The Grostè cable car down to Campiglio starts next to the hut, if your dog would rather ride down, but it does not go back to Vallesinella. ${VALLESINELLA_EN}`,
    desc: 'SAT path 382, the Sentiero della Corna Rossa, from Vallesinella above Madonna di Campiglio past the Malga Vallesinella di Sopra to the Rifugio Graffer at the Grostè: 10.5 km there and back with 748 m of climb, about 5 h 20.',
    sources: [PNAB_RULE, TRE_VILLE, TN_N2000],
    links: [...PNAB_LINKS, N2000_LINK],
    line: { guidefile: 'dolomites-sat-2/sat-O382.gpx', km: 10.5, ascent: 748, time: '5:18' },
    itName: 'Rifugio Graffer (Grostè) da Vallesinella',
    it: {
      gloss: 'il sentiero SAT 382, il Sentiero della Corna Rossa, dal parcheggio di Vallesinella sopra Madonna di Campiglio, oltre la Malga Vallesinella di Sopra e su nel bosco e sui pascoli fino al Rifugio Graffer al Grostè, sotto le Dolomiti di Brenta, e ritorno per la stessa via',
      desc: 'Il sentiero SAT 382, il Sentiero della Corna Rossa, da Vallesinella sopra Madonna di Campiglio oltre la Malga Vallesinella di Sopra fino al Rifugio Graffer al Grostè: 10,5 km andata e ritorno con 748 m di dislivello, circa 5 h 20.',
      tips: `Parti dal parcheggio di Vallesinella sopra Madonna di Campiglio: 5,2 km e circa 750 m di salita fino al Rifugio Graffer, poi ritorno per la stessa via, circa 5 h 20 in tutto, misurate da ORMA. La cabinovia del Grostè per Campiglio parte accanto al rifugio, se il cane preferisce scendere in cabina, ma non torna a Vallesinella. ${VALLESINELLA_IT}`,
      terrainType: 'Sentiero di montagna, prima nel bosco poi su pascoli aperti',
      shadeDesc: 'All’ombra nel bosco di abeti nella metà bassa; i pascoli sotto la Corna Rossa e il Grostè sono aperti e in pieno sole.',
      terrainDesc: 'Una via più tranquilla per salire al Grostè da Madonna di Campiglio: dal parcheggio di Vallesinella oltre una vecchia malga, su nel bosco e sui pascoli aperti sotto la roccia rossa della Corna Rossa, fino al Rifugio Graffer, con la vista lungo le Dolomiti di Brenta.',
      waterDesc: 'Il Rifugio Graffer in cima ha acqua e cucina, e a Vallesinella c’è un bar; OSM non indica fontane lungo la salita. Porta molta acqua e una ciotola per il cane.',
      dogNotes: BRENTA_LEAD_IT,
      startLabel: 'Il parcheggio di Vallesinella sopra Madonna di Campiglio, dove parte il sentiero SAT 382',
      alt: 'Uno stretto sentiero di terra attraversa un prato di montagna soleggiato con massi verso una piccola baita di legno e una panchina, con boschi di abeti tutto intorno',
      credit: 'Il sentiero alla Malga Vallesinella di Sopra, circa 1,6 km da Vallesinella, lungo il percorso',
      start: 'Parti dal parcheggio di Vallesinella, in fondo alla strada che sale da Madonna di Campiglio, vicino al punto informativo di Vallesinella di Sotto.',
      sequence: 'Segui i segnavia bianco-rossi del sentiero SAT 382, il Sentiero della Corna Rossa, per il Rifugio Graffer su nel bosco fino al prato e alla baita di legno della Malga Vallesinella di Sopra. Il sentiero sale ancora nel bosco di abeti e poi sui pascoli aperti e le piste da sci sotto la Corna Rossa, con le pareti del Brenta a destra. Arriva al Rifugio Giorgio Graffer (2.261 m) al Grostè, accanto alla stazione a monte della cabinovia del Grostè. Torna per la stessa via.',
      switches: 'Segnavia SAT 382 dal parcheggio di Vallesinella; su nel bosco fino alla Malga Vallesinella di Sopra; ancora su nel bosco e sui pascoli sotto la Corna Rossa; al Rifugio Graffer al Grostè; ritorno per la stessa via.',
      hazards: [
        'Una salita lunga, circa 750 m: solo per cani allenati alle giornate in montagna; scendi con calma',
        'I pascoli in alto sotto la Corna Rossa sono aperti e soleggiati, e d’inverno sono piste da sci: nelle giornate calde parti presto e porta acqua per il cane',
        'D’estate il Grostè è affollato, con la cabinovia e il rifugio: in cima tieni il cane al guinzaglio corto',
        PASTURE_IT,
      ],
    },
  },
];

module.exports = {
  batch: 'Dolomites SAT batch 2 (SAT path register, OSM waymarked routes)',
  at: '2026-12-07T12:00:00.000Z',
  source: {
    portal: 'the SAT path register (Catasto dei sentieri SAT)',
    publisher: 'Società degli Alpinisti Tridentini (SAT), Catasto dei sentieri (the Trentino path register) (sat.tn.it)',
    operator: 'Società degli Alpinisti Tridentini (SAT)',
    authority: 'Società degli Alpinisti Tridentini (SAT), on behalf of the Provincia autonoma di Trento',
    tag: 'SAT path register',
    name: 'Catasto dei sentieri SAT',
    oneWayNote: 'and the register gives no climb or time, so the climb and the time are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => `Società degli Alpinisti Tridentini, Catasto dei sentieri SAT al 30.11.2025 (the Trentino path register, PDF), path ${w.code} “${w.pageName}”`,
    guideLabel: w => `OpenStreetMap hiking route ${w.code.slice(1)} (relation ${w.rel}, reg_ref ${w.code}), the SAT path’s waymarked line`,
    linkLabel: w => `Catasto dei sentieri SAT: ${w.code} ${w.pageName}`,
    header: () => 'new-trail Dolomites, SAT path register batch 2',
  },
  countNote: 'with three walks from the SAT path register: Passo Valles from Passo San Pellegrino, and the Rifugio Tuckett and the Rifugio Graffer at the Grostè from Vallesinella above Madonna di Campiglio.',
  walks,
};

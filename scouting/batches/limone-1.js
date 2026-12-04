// Limone sul Garda batch 1, from the 4 December 2026 screen of the Outdooractive tours published by
// Visit Limone sul Garda (Consorzio Turistico Limonese, queue row 71; notes: side-session-notes
// local_691f9e69…/screen-limone.md). 19 tours, 8 in size, 1 passes: the Sentiero del Sole, out on the
// suspended cycle-pedestrian path above the lake and back on the old path along the slope. The other
// seven are held: Ciclopedonale sul Garda (91% on this walk) and Smart tour 2 (360 m on the SS45bis)
// share its line; Percorso Natura (600 m on the SS45bis) and Smart tour 5 (lanes 64%, 200 m of T3) fail
// roads; Le Calchere folds where the board's line does not; Carone Peak has 120 m of T4 and no text;
// Cascata di Sopino is an owner call (a short town walk that is 96% paved).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;
const img = file => ({ local: file, src: `limone-1/img/${file}` });

const LIMONE = {
  name: 'Visit Limone sul Garda',
  publisher: 'Visit Limone sul Garda (Consorzio Turistico Limonese, the town tourist office, on Outdooractive)',
  operator: 'Visit Limone sul Garda',
  authority: 'Visit Limone sul Garda (Consorzio Turistico Limonese)',
  portal: 'Visit Limone sul Garda on Outdooractive',
};
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const PCN_N2000 = { label: 'Geoportale Nazionale (MASE), Natura 2000 sites WMS (SIC, ZSC, ZPS)', url: 'http://wms.pcn.minambiente.it/ogc?map=/ms_ogc/WMS_v1.3/Vettoriali/SIC_ZSC_ZPS.map&SERVICE=WMS&REQUEST=GetCapabilities' };
const LIMONE_DOGS = { label: 'Visit Limone sul Garda, holiday with your dog (dogs only on the Sopino beach)', url: 'https://www.visitlimonesulgarda.com/it/vacanza-cane-limone-garda.htm' };

const walks = [
  {
    id: 'limone-sentiero-del-sole',
    oa: 800216343,
    source: LIMONE,
    name: 'The Sentiero del Sole and the cycle path above Lake Garda at Limone',
    slug: 'limone-sentiero-del-sole-ciclopedonale',
    gloss: 'a walk from the lakefront of Limone sul Garda along Via Nova to the suspended cycle-pedestrian path hung on the cliffs above the lake, out to the Trentino border, and back on the old Sentiero del Sole along the slope past First World War posts, a lime kiln and a panoramic bench',
    pageName: 'Sentiero del sole e ciclabile del Garda',
    loop: true,
    quote: 'Distanza 10,2 km · Durata 3:35 h · Salita 249 m · Discesa 244 m · Difficoltà Facile',
    area: 'Limone sul Garda – Via Nova – Reamol – ciclopedonale del Garda – Sentiero del Sole',
    km1: 10.2,
    distance: 10.2,
    elevation: 249,
    hours: '3.58',
    comment: 'Shape: the board’s own line walks Limone – Reamol (the start of the suspended cycle path, about 2.4 km) out and back, goes to the end of the suspended path and back to Capo Reamol, and makes two short side trips off the Sentiero del Sole (the First World War viewpoint and the bunkers, with a 73 m knot where the two side paths meet); all declared as on the board’s line. Commune: Limone sul Garda publishes no dog regulation online (its Municipium site and sitemap and the Amministrazione Trasparente “Atti generali” list were checked on 4 December 2026), so the national rule applies (lead of at most 1.5 m in places open to the public, muzzle carried); the town tourist office says dogs may use only the Sopino beach (a beach beside the route, not a walk ban). Park: Alto Garda Bresciano regional park on the whole line (OSM relation 2002034); no visitor rule with a dog clause found (Regolamento faunistico 2019 art. 9 only bans dog training and hunting use in the Parco Naturale). No Natura 2000 site on any of 26 samples (national PCN Natura 2000 WMS, 4 December 2026; the EEA service was down). Roads: no tertiary or bigger road; two crossings of the SS45bis Gardesana (about 10 m each); lanes and old-town streets (Via Nova, Via Fontana, Via Rovina, Via Castello) about 15%; about 3.3 km on the concrete cycle path and its approach. OSM marks about 0.65 km of the Sentiero del Sole descent as T2 (mountain_hiking), and the page warns of a steep descent on stones and gravel with tight, slippery hairpins: caution line. Board grade Facile; one time only (3:35 h). High point 235 m; no board months, so the low-walk snow estimate applies (good all year).',
    startLabel: 'Lungolago Marconi in the centre of Limone sul Garda, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on Lungolago Marconi, the lakefront in the centre of Limone sul Garda. Limone has paid car parks above the centre on the Gardesana, and buses and boats from Riva del Garda and the other lake towns.',
      sequence: 'From Lungolago Marconi walk through the old centre and up to Via Nova, with the little church of San Rocco on your left (its terrace has a view over Limone). Follow the signs of the Sentiero del Sole – Ciclabile del Garda (135) along Via Nova among olive trees. Past the Hotel Villa Romantica, keep straight on at the junction where the path to the Sopino waterfall goes left, pass a small fountain, and climb gently to the start of the suspended cycle-pedestrian path at Reamol, about 2.5 km from the centre. Walk the suspended path, fixed to the cliff above the water, to its end at the border with Trentino, then come back along it as far as Capo Reamol. There leave the cycle path, cross the Gardesana carefully and join the Sentiero del Sole (signs). Take the short side path on the right to the viewpoint with First World War Italian army posts and come back, then the path on the right to the war bunkers and tunnels and come back. Now follow the Sentiero del Sole south: it drops gently, enters the trees, climbs again past a lime kiln with information boards, and reaches a panoramic bench. After the bench comes a steep descent on stones and gravel with tight, slippery hairpins, down to the Gardesana near the start of the cycle path. Cross the road and walk back to the centre of Limone the way you came.',
      switches: 'Through the old centre to Via Nova (San Rocco on the left); the Sentiero del Sole – Ciclabile del Garda 135 signs along Via Nova; straight on at the Sopino junction, past the small fountain; the suspended cycle path from Reamol to the Trentino border; back along it to Capo Reamol; across the Gardesana onto the Sentiero del Sole; side trips right to the war viewpoint and to the bunkers, each there and back; the Sentiero del Sole south past the lime kiln and the panoramic bench; the steep descent to the Gardesana; back to Limone the same way.',
    },
    routeNumbers: 'From Lungolago Marconi along Via Nova on the Sentiero del Sole – Ciclabile del Garda (135) to Reamol; the suspended cycle-pedestrian path to the Trentino border and back to Capo Reamol; across the Gardesana and back south on the Sentiero del Sole, with side trips to the First World War viewpoint and bunkers; down to the Gardesana and back to Limone on Via Nova.',
    shapeNote: 'A loop with a stem from Limone, as Visit Limone sul Garda publishes it (10.2 km, 249 m up, 244 m down, 3:35 h, Facile): out along Via Nova and the suspended cycle path, back on the Sentiero del Sole, and the last 2.4 km on the way you came.',
    elevationText: 'Official: 10.2 km, 249 m up and 244 m down, 3:35 h, Facile, between 70 m and 235 m (Visit Limone sul Garda on Outdooractive).',
    sideTrips: [
      { km: 4.4, note: 'out to the end of the suspended cycle path at the Trentino border and back to Capo Reamol, as on the board’s line' },
      { km: 5.81, note: 'to the viewpoint with First World War posts and back, as on the board’s line' },
      { km: 6.02, note: 'a short knot where the viewpoint and bunker side paths meet, as on the board’s line' },
      { km: 6.23, note: 'to the First World War bunkers and tunnels and back, as on the board’s line' },
    ],
    walkedTwice: [
      { from: 0, to: 2.4, note: 'Limone to the start of the suspended cycle path at Reamol, walked again on the way back, as on the board’s line' },
      { from: 7.85, to: 10.2, note: 'Reamol back to Limone on the way you came, as on the board’s line' },
    ],
    photo: {
      platform: 'commons',
      file: 'Ciclopista del Garda 03.jpg',
      ...img('limone-sentiero-del-sole.jpg'),
      creator: 'Davide Mauro',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '1 August 2019',
      distance: 10,
      credit: 'The suspended cycle-pedestrian path on the cliffs above Lake Garda at Limone',
      alt: 'A pale walkway with a metal railing runs along a steep grey cliff above the deep blue lake, with a cyclist in the distance, a tunnel mouth ahead and the mountains at the head of Lake Garda under white clouds',
    },
    shade: 12,
    heat: 'high',
    hazards: [
      'About 0.65 km of the Sentiero del Sole descent is mountain path (T2): steep, on stones and gravel, with tight hairpins that the board calls slippery. Sure footing needed; keep your dog close',
      'Two crossings of the busy Gardesana (SS45bis): keep your dog on a short lead there',
      'The suspended cycle path is shared with many bikes, above a long drop to the lake: keep your dog on a short lead and to the side',
      'The First World War bunkers and tunnels have drops and dark passages: keep your dog on the lead and out of them',
      'Little shade on the cycle path and the open slope: in summer go early or late, and carry water for your dog',
    ],
    terrainType: 'Old-town streets, a quiet lane, a suspended concrete cycle path and a stony path along the slope',
    shadeDesc: 'Mostly open: olive groves along Via Nova, bare rock along the cycle path, some scrub and trees on the Sentiero del Sole.',
    terrainDesc: 'Limone sul Garda sits under steep cliffs at the north-west end of Lake Garda, famous for its lemon houses. Since 2018 a cycle-pedestrian path two and a half metres wide has hung from the cliffs above the water north of the town, with views across to Monte Baldo. The walk goes out along it to the border with Trentino and comes back higher up on the Sentiero del Sole, an old path along the slope past the posts and bunkers of the First World War front, which ran here between Italy and Austria-Hungary, and an old lime kiln.',
    waterDesc: 'OSM maps several drinking fountains in the centre of Limone in the first 0.9 km, and the page mentions a small fountain on Via Nova at about km 1.4. Toilets at the start of the cycle path at Reamol, about km 2.6. No water on the cycle path or the Sentiero del Sole: bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a short lead on the suspended cycle path, which is busy with bikes, and at the two crossings of the Gardesana; carry a lead and a muzzle, as the national rule asks. Limone’s tourist office says dogs may use only the Sopino beach.',
    tips: 'Start from the lakefront of Limone, reached by car, bus or boat: 10.2 km with 249 m of climb, about 3 h 35 as Visit Limone sul Garda gives. Good all year; best from autumn to spring, when the cycle path is quiet and the slope is not hot.',
    desc: 'A walk from the lakefront of Limone sul Garda out along the suspended cycle path above the water to the Trentino border, and back on the old Sentiero del Sole past First World War posts and a lime kiln. 10.2 km, about 3 h 35.',
    sources: [
      'Comune di Limone sul Garda publishes no dog regulation online (its website, sitemap and the Amministrazione Trasparente “Atti generali” list were checked on 4 December 2026), so the Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in places open to the public and a muzzle carried',
      'Visit Limone sul Garda (town tourist office): dogs are allowed all year only on the Sopino beach',
      'Parco Alto Garda Bresciano on the whole line (OSM relation 2002034): no visitor regulation with a dog clause published online; the Regolamento faunistico (Assemblea n. 11 of 1 July 2019) art. 9 only bans dog training and hunting use in the Parco Naturale',
      'National PCN Natura 2000 service (MASE), 26 points along the line on 4 December 2026: no SIC, ZSC or ZPS on the line',
    ],
    links: [NATIONAL_LINK, LIMONE_DOGS, PCN_N2000],
    line: { km: 10.2, ascent: 249, time: '3:35' },
    itName: 'Il Sentiero del Sole e la ciclopedonale sul Garda a Limone',
    it: {
      gloss: 'una camminata dal lungolago di Limone sul Garda lungo via Nova fino alla ciclopedonale sospesa, appesa alle pareti sopra il lago, fino al confine con il Trentino, e ritorno sul vecchio Sentiero del Sole a mezza costa oltre postazioni della Prima guerra mondiale, una calchera e una panchina panoramica',
      desc: 'Una camminata dal lungolago di Limone sul Garda lungo la ciclopedonale sospesa sopra l’acqua fino al confine con il Trentino, e ritorno sul vecchio Sentiero del Sole oltre postazioni della Prima guerra mondiale e una calchera. 10,2 km, circa 3 h 35.',
      tips: 'Parti dal lungolago di Limone, raggiungibile in auto, in autobus o in battello: 10,2 km con 249 m di dislivello, circa 3 h 35 come indica Visit Limone sul Garda. Bello tutto l’anno; meglio dall’autunno alla primavera, quando la ciclopedonale è tranquilla e il versante non è caldo.',
      terrainType: 'Vie del centro storico, una stradina tranquilla, una ciclopedonale sospesa in cemento e un sentiero sassoso a mezza costa',
      shadeDesc: 'Per lo più scoperto: uliveti lungo via Nova, roccia nuda lungo la ciclopedonale, qualche arbusto e albero sul Sentiero del Sole.',
      terrainDesc: 'Limone sul Garda si trova sotto ripide pareti all’estremità nord-occidentale del Lago di Garda, famosa per le sue limonaie. Dal 2018 una ciclopedonale larga due metri e mezzo è sospesa sulle pareti sopra l’acqua a nord del paese, con vista sul Monte Baldo. Il percorso la segue fino al confine con il Trentino e torna più in alto sul Sentiero del Sole, un vecchio sentiero a mezza costa oltre le postazioni e i bunker del fronte della Prima guerra mondiale, che qui passava tra l’Italia e l’Austria-Ungheria, e una vecchia calchera.',
      waterDesc: 'OSM segna diverse fontanelle nel centro di Limone nei primi 0,9 km, e la scheda cita una piccola fontanella in via Nova verso il km 1,4. Servizi igienici all’inizio della ciclopedonale a Reamol, verso il km 2,6. Niente acqua sulla ciclopedonale né sul Sentiero del Sole: porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio corto sulla ciclopedonale sospesa, molto frequentata dalle bici, e ai due attraversamenti della Gardesana; porta guinzaglio e museruola, come chiede la regola nazionale. L’ufficio turistico di Limone indica che i cani sono ammessi solo sulla spiaggia di Sopino.',
      startLabel: 'Il lungolago Marconi nel centro di Limone sul Garda, la partenza ufficiale',
      alt: 'Una passerella chiara con ringhiera metallica corre lungo una ripida parete grigia sopra il lago blu intenso, con un ciclista in lontananza, l’imbocco di una galleria più avanti e le montagne dell’alto Garda sotto nuvole bianche',
      credit: 'La ciclopedonale sospesa sulle pareti sopra il Lago di Garda a Limone',
      start: 'Parti dal lungolago Marconi, sul lago nel centro di Limone sul Garda. Limone ha parcheggi a pagamento sopra il centro lungo la Gardesana, e autobus e battelli da Riva del Garda e dagli altri paesi del lago.',
      sequence: 'Dal lungolago Marconi attraversa il centro storico e sali in via Nova, con la chiesetta di San Rocco sulla sinistra (dalla sua terrazza si vede tutta Limone). Segui le indicazioni Sentiero del Sole – Ciclabile del Garda (135) lungo via Nova tra gli ulivi. Superato l’Hotel Villa Romantica, prosegui diritto al bivio dove a sinistra parte il sentiero per la cascata di Sopino, passa una piccola fontanella e sali dolcemente fino all’inizio della ciclopedonale sospesa a Reamol, a circa 2,5 km dal centro. Percorri la ciclopedonale, fissata alla parete sopra l’acqua, fino alla fine al confine con il Trentino, poi torna indietro lungo di essa fino all’altezza di Capo Reamol. Qui lascia la ciclopedonale, attraversa con attenzione la Gardesana e imbocca il Sentiero del Sole (cartelli). Prendi la breve deviazione a destra fino al punto panoramico con le postazioni dell’esercito italiano della Prima guerra mondiale e torna indietro, poi il sentiero a destra fino ai bunker e alle gallerie della guerra e torna indietro. Segui ora il Sentiero del Sole verso sud: scende dolcemente, entra nella vegetazione, risale oltre una calchera con pannelli esplicativi e arriva a una panchina panoramica. Dopo la panchina inizia una ripida discesa su sassi e ghiaia con stretti tornantini scivolosi, fino alla Gardesana vicino all’inizio della ciclopedonale. Attraversa la strada e torna al centro di Limone per la strada dell’andata.',
      switches: 'Attraverso il centro storico fino a via Nova (San Rocco a sinistra); le indicazioni Sentiero del Sole – Ciclabile del Garda 135 lungo via Nova; diritto al bivio per Sopino, oltre la piccola fontanella; la ciclopedonale sospesa da Reamol al confine con il Trentino; indietro fino a Capo Reamol; attraverso la Gardesana sul Sentiero del Sole; deviazioni a destra al punto panoramico della guerra e ai bunker, andata e ritorno; il Sentiero del Sole verso sud oltre la calchera e la panchina panoramica; la ripida discesa fino alla Gardesana; ritorno a Limone per la strada dell’andata.',
      hazards: [
        'Circa 0,65 km della discesa del Sentiero del Sole sono sentiero di montagna (T2): ripido, su sassi e ghiaia, con stretti tornantini che la scheda definisce scivolosi. Serve passo sicuro; tieni il cane vicino',
        'Due attraversamenti della trafficata Gardesana (SS45bis): tieni il cane al guinzaglio corto',
        'La ciclopedonale sospesa è condivisa con molte bici, sopra un lungo salto fino al lago: tieni il cane al guinzaglio corto e di lato',
        'I bunker e le gallerie della Prima guerra mondiale hanno salti e passaggi bui: tieni il cane al guinzaglio e fuori dalle strutture',
        'Poca ombra sulla ciclopedonale e sul versante scoperto: d’estate parti presto o tardi e porta acqua per il cane',
      ],
    },
  },
];

for (const w of walks) {
  w.page = OA(w.oa);
  w.source = {
    ...w.source,
    pageLabel: x => `${w.source.name}, “${x.pageName}” (Outdooractive tour ${x.oa}, with figures, directions and line)`,
    guideLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive, route description)`,
    linkLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive)`,
  };
}

module.exports = {
  batch: 'Limone sul Garda batch 1 (Sentiero del Sole and the suspended cycle path)',
  at: '2026-12-04T15:00:00.000Z',
  source: { ...LIMONE, tag: 'tourist board', header: () => 'Limone sul Garda batch 1, board walk on Outdooractive' },
  countNote: 'with the Sentiero del Sole at Limone sul Garda, out on the suspended cycle path and back along the slope.',
  walks,
};

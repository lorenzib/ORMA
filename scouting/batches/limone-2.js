// Limone sul Garda batch 2, from the 4 December 2026 screen of the Outdooractive tours published by
// Visit Limone sul Garda (Consorzio Turistico Limonese, queue row 71; notes: side-session-notes
// local_691f9e69…/screen-limone.md). One walk: the Cascata di Sopino, built on the owner’s call of
// 4 December 2026 (“Walkable, build it”): a car-free, stone-paved old town and lakefront is not asphalt
// road for the all-asphalt rule, so this short town walk to the waterfall (47% quiet lanes, 47% stone-paved
// old town and lakefront) is built as a winter there-and-back, saying “mostly on quiet paved lanes” as the
// Gemona plain walk does. Onea stays held (100% paved road).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;
const img = file => ({ local: file, src: `limone-2/img/${file}` });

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
    id: 'limone-cascata-di-sopino',
    oa: 800216402,
    source: { ...LIMONE, oneWayNote: 'though here the page itself draws and times the walk there and back (3.2 km, 99 m up and down, 1:10 h), so the published figures are used as they are' },
    name: 'The Sopino waterfall from the lakefront of Limone sul Garda',
    slug: 'limone-cascata-di-sopino',
    gloss: 'a short there-and-back walk, mostly on quiet paved lanes, from the lakefront of Limone sul Garda through the car-free old town and along Via Nova among olive trees, past the Hotel Villa Romantica viewpoint, across the Gardesana and up a stairway beside the stream to the foot of the 15 m Sopino waterfall',
    pageName: 'Cascata di Sopino',
    loop: false,
    quote: 'Distanza 3,2 km · Durata 1:10 h · Salita 99 m · Discesa 99 m · Difficoltà Facile',
    area: 'Limone sul Garda – Porto Vecchio – Via Nova – cascata di Sopino',
    km1: 3.2,
    distance: 3.2,
    elevation: 99,
    hours: '1.17',
    comment: 'Built on the owner’s call of 4 December 2026: a car-free, stone-paved old town or lakefront is not asphalt road for the all-asphalt rule (the walk is about 47% quiet paved lanes, Via Nova and service roads; 47% car-free stone-paved old-town streets and lakefront, Lungolago Marconi, Piazza Garibaldi, Porto Vecchio; about 4% track, footway and steps), so it is built as a winter walk mostly on quiet paved lanes and says so, as the Gemona plain walk does. Lanes are under half, so the lanes rule passes on its own. Shape: there and back on the same way, as the board draws it (“Il ritorno … lungo il percorso dell’andata”). Overlap: 67% on the Sentiero del Sole walk (limone-sentiero-del-sole, the shared Via Nova stretch), under the 70% duplicate limit. Commune: Limone sul Garda publishes no dog regulation online (its Municipium site and sitemap and the Amministrazione Trasparente “Atti generali” list were checked on 4 December 2026), so the national rule applies (lead of at most 1.5 m in places open to the public, muzzle carried); the town tourist office says dogs may use only the Sopino beach (the town’s dog beach, below the walk; not a walk ban). Park: Alto Garda Bresciano regional park on the whole line (OSM relation 2002034); no visitor rule with a dog clause found. No Natura 2000 site on the line (national PCN Natura 2000 WMS, 4 December 2026; the EEA service was down). Roads: no tertiary or bigger road along the line; two crossings of the SS45bis Gardesana (about 10 m each, at about km 1.3 and on the way back). No T2 (OSM). Board grade Facile; one time only (1:10 h). Between 72 m and 165 m; no board months, so the low-walk snow estimate applies (good all year): a winter walk.',
    startLabel: 'Lungolago Marconi in the centre of Limone sul Garda, the published start',
    routeText: 'Official there-and-back walk of 3.2 km from Lungolago Marconi in the centre of Limone sul Garda to the Sopino waterfall and back the same way, as Visit Limone sul Garda on Outdooractive publishes and draws it. The stored line is drawn on 57 OSM ways along the published line out and back, 3.2 km, with 100% of the published line within 25 m of it and 100% of it within 25 m of the published line.',
    guidance: {
      mode: 'landmarks',
      start: 'Start on Lungolago Marconi, the lakefront in the centre of Limone sul Garda. Limone has paid car parks above the centre on the Gardesana, buses from Riva del Garda, Desenzano and Brescia, and boats from the other lake towns.',
      sequence: 'From Lungolago Marconi walk through the car-free old centre, first Piazza Garibaldi and then the Porto Vecchio, with the little church of San Rocco on your left (its terrace has a view over Limone). Leave the houses behind on Via Nova, a quiet paved lane among olive trees and bougainvillea, following the signs of the Sentiero del Sole – Ciclabile del Garda (135). A little further on, signs for the waterfall send you left off Via Nova: cross the Sè stream and walk past a few hotels and restaurants to the Hotel Villa Romantica, where the view takes in most of the upper lake with Monte Baldo opposite. A few metres on, follow the waterfall sign left onto a small path that climbs to the Gardesana. Cross the road carefully and take the path again (signs): a long stairway with a green railing on the left climbs beside the stream to the foot of the Sopino waterfall, more than 15 m high, which falls into a small pool. Come back to Limone the same way, with views south down the lake.',
      switches: 'Through the old centre by Piazza Garibaldi and the Porto Vecchio (San Rocco on the left); Via Nova with the Sentiero del Sole – Ciclabile del Garda 135 signs; left at the waterfall signs, over the Sè stream to the Hotel Villa Romantica; left on the small path up to the Gardesana; across the road and up the stairway with the green railing to the waterfall; back the same way.',
    },
    routeNumbers: 'From Lungolago Marconi through the old centre and along Via Nova on the Sentiero del Sole – Ciclabile del Garda (135) signs, then the waterfall signs past the Hotel Villa Romantica, across the Gardesana and up the stairway to the Sopino waterfall; back the same way.',
    shapeNote: 'There and back on the same way, as Visit Limone sul Garda draws it: from the lakefront to the foot of the Sopino waterfall and back (3.2 km in all, 99 m up and down, 1:10 h, Facile).',
    elevationText: 'Official: 3.2 km there and back, 99 m up and 99 m down, 1:10 h, Facile, between 72 m and 165 m (Visit Limone sul Garda on Outdooractive).',
    photo: {
      platform: 'commons',
      file: 'Veduta di Limone sul Garda 01.jpg',
      ...img('limone-cascata-di-sopino.jpg'),
      creator: 'Davide Mauro',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '1 August 2019',
      distance: 4,
      credit: 'The view from beside the Hotel Villa Romantica on the way to the Sopino waterfall, Limone sul Garda',
      alt: 'An old stone wall and a cream hotel with blue shutters and a terrace above the clear blue lake, with a small beach below, the houses of Limone along the shore and steep grey mountains under a blue sky with white clouds',
    },
    shade: 25,
    heat: 'high',
    hazards: [
      'The walk is mostly on quiet paved lanes and car-free stone-paved streets: Via Nova and the service roads are open to local cars, so keep your dog on a short lead there',
      'Two crossings of the busy Gardesana (SS45bis), on the way up and on the way back: keep your dog on a short lead there',
      'The stairway to the waterfall is long and can be wet and slippery near the fall: take it slowly and keep your dog close',
      'The old centre and the lakefront are crowded in summer: keep your dog close, and in summer go early or late and carry water',
    ],
    terrainType: 'Mostly on quiet paved lanes and car-free stone-paved old-town streets and lakefront, with a short path and a stairway to the waterfall',
    shadeDesc: 'Mostly open along the lakefront and Via Nova among the olive groves; some shade from the trees beside the stream on the stairway to the waterfall.',
    terrainDesc: 'Limone sul Garda sits under steep cliffs at the north-west end of Lake Garda, famous for its lemon houses. The walk leaves from the lakefront through the old centre, its stone-paved lanes and the little Porto Vecchio, and follows Via Nova north among olive trees and bougainvillea, with views across the water to Monte Baldo and down the lake to Punta San Vigilio. Above the Gardesana a stairway climbs beside the Torrente Val di Sopino to the Sopino waterfall, a fall of more than 15 metres into a small pool, in the Alto Garda Bresciano park.',
    waterDesc: 'OSM maps drinking fountains in the centre of Limone and one near Via Nova at about km 1.3; the stream and the pool at the waterfall are not drinking water. Bring water and a bowl for your dog.',
    dogNotes: 'The walk is mostly on quiet paved lanes and car-free stone-paved streets: keep your dog on a short lead where local cars use Via Nova and the service roads, at the two crossings of the Gardesana and in the busy old centre, on a lead of at most 1.5 m with a muzzle carried, as the national rule asks. Limone’s tourist office says dogs may use only the Sopino beach, the town’s dog beach below the walk.',
    tips: 'Start from the lakefront of Limone, reached by car, bus or boat: 3.2 km there and back with 99 m of climb, about 1 h 10 as Visit Limone sul Garda gives. A good short walk all year, and best from autumn to spring, when the old town is quiet and the lane is not hot.',
    desc: 'A short walk, mostly on quiet paved lanes, from the lakefront of Limone sul Garda through the car-free old town and along Via Nova among olive trees, then up a stairway beside the stream to the 15 m Sopino waterfall, and back the same way. 3.2 km, about 1 h 10.',
    sources: [
      'Comune di Limone sul Garda publishes no dog regulation online (its website, sitemap and the Amministrazione Trasparente “Atti generali” list were checked on 4 December 2026), so the Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in places open to the public and a muzzle carried',
      'Visit Limone sul Garda (town tourist office): dogs are allowed all year only on the Sopino beach',
      'Parco Alto Garda Bresciano on the whole line (OSM relation 2002034): no visitor regulation with a dog clause published online',
      'National PCN Natura 2000 service (MASE), 4 December 2026: no SIC, ZSC or ZPS on the line',
    ],
    links: [NATIONAL_LINK, LIMONE_DOGS, PCN_N2000],
    line: { km: 3.2, ascent: 99, time: '1:10', thereAndBack: false },
    itName: 'La cascata di Sopino dal lungolago di Limone sul Garda',
    it: {
      gloss: 'una breve camminata di andata e ritorno, per lo più su stradine asfaltate tranquille, dal lungolago di Limone sul Garda attraverso il centro storico pedonale e lungo via Nova tra gli ulivi, oltre il belvedere dell’Hotel Villa Romantica, attraverso la Gardesana e su per una scalinata lungo il torrente fino ai piedi della cascata di Sopino, alta 15 m',
      desc: 'Una breve camminata, per lo più su stradine asfaltate tranquille, dal lungolago di Limone sul Garda attraverso il centro storico pedonale e lungo via Nova tra gli ulivi, poi su per una scalinata lungo il torrente fino alla cascata di Sopino, alta 15 m, e ritorno per la stessa strada. 3,2 km, circa 1 h 10.',
      tips: 'Parti dal lungolago di Limone, raggiungibile in auto, in autobus o in battello: 3,2 km andata e ritorno con 99 m di dislivello, circa 1 h 10 come indica Visit Limone sul Garda. Una bella camminata breve tutto l’anno, meglio dall’autunno alla primavera, quando il centro storico è tranquillo e la stradina non è calda.',
      terrainType: 'Per lo più su stradine asfaltate tranquille e su vie lastricate pedonali del centro storico e del lungolago, con un breve sentiero e una scalinata fino alla cascata',
      shadeDesc: 'Per lo più scoperto sul lungolago e lungo via Nova tra gli uliveti; un po’ d’ombra dagli alberi lungo il torrente sulla scalinata verso la cascata.',
      terrainDesc: 'Limone sul Garda si trova sotto ripide pareti all’estremità nord-occidentale del Lago di Garda, famosa per le sue limonaie. Il percorso parte dal lungolago attraverso il centro storico, le sue viuzze lastricate e il piccolo Porto Vecchio, e segue via Nova verso nord tra ulivi e bouganville, con vista sul lago fino al Monte Baldo e verso sud fino a Punta San Vigilio. Sopra la Gardesana una scalinata sale lungo il Torrente Val di Sopino fino alla cascata di Sopino, un salto di oltre 15 metri in una piccola pozza, nel Parco Alto Garda Bresciano.',
      waterDesc: 'OSM segna fontanelle nel centro di Limone e una vicino a via Nova verso il km 1,3; il torrente e la pozza della cascata non sono acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Il percorso è per lo più su stradine asfaltate tranquille e su vie lastricate pedonali: tieni il cane al guinzaglio corto dove le auto dei residenti usano via Nova e le strade di servizio, ai due attraversamenti della Gardesana e nel centro affollato, con un guinzaglio di al massimo 1,5 m e la museruola con te, come chiede la regola nazionale. L’ufficio turistico di Limone indica che i cani sono ammessi solo sulla spiaggia di Sopino, la spiaggia per cani del paese sotto il percorso.',
      startLabel: 'Il lungolago Marconi nel centro di Limone sul Garda, la partenza ufficiale',
      alt: 'Un vecchio muro di pietra e un albergo color crema con persiane azzurre e una terrazza sopra il lago blu limpido, con una piccola spiaggia sotto, le case di Limone lungo la riva e ripide montagne grigie sotto un cielo azzurro con nuvole bianche',
      credit: 'La vista accanto all’Hotel Villa Romantica sulla strada per la cascata di Sopino, Limone sul Garda',
      start: 'Parti dal lungolago Marconi, sul lago nel centro di Limone sul Garda. Limone ha parcheggi a pagamento sopra il centro lungo la Gardesana, autobus da Riva del Garda, Desenzano e Brescia, e battelli dagli altri paesi del lago.',
      sequence: 'Dal lungolago Marconi attraversa il centro storico pedonale, prima piazza Garibaldi e poi il Porto Vecchio, con la chiesetta di San Rocco sulla sinistra (dalla sua terrazza si vede tutta Limone). Lasciate le case, prosegui su via Nova, una stradina asfaltata tranquilla tra ulivi e bouganville, seguendo le indicazioni Sentiero del Sole – Ciclabile del Garda (135). Poco più avanti le indicazioni per la cascata ti fanno lasciare via Nova a sinistra: attraversa il torrente Sè e passa accanto ad alcuni hotel e ristoranti fino all’Hotel Villa Romantica, dove la vista abbraccia gran parte dell’alto lago con il Monte Baldo di fronte. Pochi metri più avanti segui il cartello della cascata a sinistra su un sentierino che sale fino alla Gardesana. Attraversa con attenzione la strada e riprendi il sentiero (cartelli): una lunga scalinata con ringhiera verde sulla sinistra risale il torrente fino ai piedi della cascata di Sopino, alta più di 15 metri, che forma una piccola pozza. Torna a Limone per la stessa strada, con la vista sul lago verso sud.',
      switches: 'Attraverso il centro storico per piazza Garibaldi e il Porto Vecchio (San Rocco a sinistra); via Nova con le indicazioni Sentiero del Sole – Ciclabile del Garda 135; a sinistra alle indicazioni per la cascata, oltre il torrente Sè fino all’Hotel Villa Romantica; a sinistra sul sentierino fino alla Gardesana; attraverso la strada e su per la scalinata con ringhiera verde fino alla cascata; ritorno per la stessa strada.',
      hazards: [
        'Il percorso è per lo più su stradine asfaltate tranquille e vie lastricate pedonali: via Nova e le strade di servizio sono aperte alle auto dei residenti, quindi tieni il cane al guinzaglio corto',
        'Due attraversamenti della trafficata Gardesana (SS45bis), all’andata e al ritorno: tieni il cane al guinzaglio corto',
        'La scalinata verso la cascata è lunga e vicino al salto può essere bagnata e scivolosa: procedi con calma e tieni il cane vicino',
        'Il centro storico e il lungolago sono affollati d’estate: tieni il cane vicino, e d’estate parti presto o tardi e porta acqua',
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
  batch: 'Limone sul Garda batch 2 (the Sopino waterfall)',
  at: '2026-12-04T17:00:00.000Z',
  source: { ...LIMONE, tag: 'tourist board', header: () => 'Limone sul Garda batch 2, board walk on Outdooractive' },
  countNote: 'with the Sopino waterfall at Limone sul Garda, a short winter walk from the lakefront.',
  walks,
};

// Piedmont batch 9 (Monviso park website, screen of 1–2 December 2026): the walks the Ente di gestione delle
// Aree protette del Monviso publishes on parcomonviso.eu (Visite › Sentieri ed escursioni), each with a GPX.
// 40 GPX screened: out on size or scope (multi-day Giro di Viso and GTA stages, cycle and lowland walks, the
// show-cave approach) 15; folds out or not drawable 10; T3 on OSM 3 (dicembre, agosto, novembre); over the
// 810 m cap 1 (maggio); near-duplicates dropped 6 (the Alevè variants inside one another); held 1 (the Pian
// Regina – Lago Chiaretto loop: the page flags a recent rockfall on the historic path above the Lago Fiorenza
// and advises a bypass the GPX may not follow; a bypass we draw ourselves is a variant); photo-only holds 5 (Alevè loop 3, Alevè from Alboin,
// Bric Bulé, Pra Fiorito, Via dei Morti di Ostana). This one passed.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PAGE = slug => `https://www.parcomonviso.eu/visite/sentieri-ed-escursioni/${slug}`;
const PARK = 'Most of the line is in the Parco naturale del Monviso (and its ZSC/ZPS IT1160058 Gruppo del Monviso e Bosco dell’Alevè). The regulation of the Monviso protected areas (Regolamento delle aree protette del Monviso, Art. 4; approved by Decreto del Presidente della Giunta Regionale 16 September 2021, n. 76) allows dogs only on a lead (“E’ consentita l’introduzione di cani di qualsiasi razza purché al guinzaglio”)';
const PARK_LINK = { label: 'Ente di gestione delle Aree protette del Monviso, Regolamento delle aree protette del Monviso (DPGR 16 settembre 2021, n. 76; Art. 4: dogs on a lead)', url: 'https://www.parcomonviso.eu/media/2aa447c2.pdf' };
const PARK_INFO_LINK = { label: 'Parco del Monviso, “Istruzioni per l’uso” (dogs allowed in the park on a lead)', url: 'https://www.parcomonviso.eu/visite/parco-naturale-del-monviso-istruzioni-per-l-uso' };
const PIEMONTE_LINK = { label: 'Regione Piemonte, protected areas and Natura 2000 layers (WFS)', url: 'https://geomap.reteunitaria.piemonte.it/ws/gsareprot/rp-01/areeprotwfs/wfs_gsareprot_1?service=WFS&version=1.1.0&request=GetCapabilities' };
const IMG = 'piedmont-monviso-1/img/';

const walks = [
  {
    id: 'valle-po-alpetto-bule-loop',
    page: PAGE('l-itinerario-del-mese-luglio'),
    name: 'Rifugio Alpetto and Vallone Bulé loop from Meire Dacant',
    slug: 'rifugio-alpetto-vallone-bule-loop-meire-dacant',
    gloss: 'a high loop above Oncino from the Meire Dacant pastures up the Vallone dell’Alpetto to the Rifugio Alpetto and its lake under the east face of Monviso, over two grassy cols into the flowering Vallone Bulé and back by the Croce Bulé',
    pageName: 'L’itinerario del mese – luglio: Un anello tra Vallone dell’Alpetto e Vallone Bulé',
    loop: true,
    quote: 'Meire Dacant, Oncino – Rifugio Alpetto – Alpe Bulé – Meire Dacant · Quota minima: 1620 m · Quota massima: 2380 m · Dislivello: 760 m · Tempo di percorrenza: 6 h · Segnavia: V6 – V5 · Difficoltà: Escursionistico (E)',
    area: 'Meire Dacant – Vallone dell’Alpetto – Rifugio Alpetto – Lago dell’Alpetto – Vallone Bulé – Alpe Bulé – Croce Bulé (Oncino, Valle Po)',
    km1: 12.04,
    distance: 12.04,
    elevation: 760,
    hours: '6',
    comment: 'Commune: Oncino. Most of the line is in the Parco naturale del Monviso and its ZSC/ZPS IT1160058 (Regione Piemonte WFS; OSM protected areas 18 of 23 points): dogs on a lead (Regolamento delle aree protette del Monviso, Art. 4, DPGR 76/2021). Roads: none; the last stretch from the Croce Bulé to Meire Dacant is a forest and dirt track. OSM sac_scale: 3.9 km of T2 (mountain_hiking: the steep zigzags through the Gruppo dell’Alpetto barrier and the at-times faint path from the lake to the Vallone Bulé), the rest hiking or untagged, no T3 or harder: caution line. The page gives no length: 12.04 km is the park’s own GPX (12.05 km on 16 OSM ways). A loop, 0% walked twice. Between 1,620 m and 2,380 m: a summer walk. Photo: the Lago dell’Alpetto, Commons, 28 m from the line.',
    routeText: 'Official loop from Meire Dacant (Oncino) by the Rifugio Alpetto and the Vallone Bulé, as the Ente di gestione delle Aree protette del Monviso publishes it on parcomonviso.eu (760 m of climb, 6 h, E, waymarks V6 – V5); the stored line follows the park’s own GPX (12.04 km) on OSM ways.',
    startLabel: 'The car park at Meire Dacant (1,620 m) above Oncino, with picnic tables and a fountain, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of Meire Dacant (1,620 m): drive to Oncino, go left past the main square towards Meire Bigorie, keep left at the first junction, then after a few kilometres turn right up the hairpins of the tarmac road to Meire Dacant.',
      sequence: 'Take the signed path on the right at the hairpin above the car park. It climbs through scrub into the wide meadows of the Vallone dell’Alpetto, crosses the Rio dell’Alpetto and follows the left side of the valley. In about an hour you reach the foot of the Gruppo dell’Alpetto (1,900 m), a rock barrier across the valley: the path climbs to the foot of the walls and slips through a narrow gap in steep, tight zigzags to the wide grassy flat below the hut (2,190 m). Follow the stream and, after a short climb, reach the Rifugio Alpetto (2,270 m), with its small museum of the first bivouac under Monviso; a short detour leads to the shore of the Lago dell’Alpetto. From the lake’s outlet take the path towards the Vallone Bulé, at times faint but well waymarked: level at first, then up a wide slope to a col (2,380 m) under the wall of the Rocca del Lu. Go down a little, cross a peat bog and traverse to a second col (2,350 m), then descend through wide meadows, flowery in July, to the bottom of the valley; ford the stream and reach the hollow of the Alpe Bulé (2,060 m). Follow the stream north-east, cross the path coming down from the Colle di Luca and carry on down the main valley beside the Rio Bulé, past a rocky stretch, then down steep zigzags to grassy flats among green alder. Keep going down to the bridge (1,790 m) and cross to the left bank of the Rio Bulé. A long, gently rising traverse leads to the little col of the Croce Bulé (1,810 m), with a view over Rocca Bianca and the Meire Dacant flat; a last descent on a forest track brings you to the Meire Dacant pastures and, along the dirt road, back to the car park.',
      switches: 'Right onto the path at the hairpin above the car park; up the Vallone dell’Alpetto on its left side; steep zigzags through the gap in the Gruppo dell’Alpetto; along the stream to the Rifugio Alpetto; from the lake’s outlet on the waymarked path to the Vallone Bulé; over the col under the Rocca del Lu and the second col; down the meadows and across the ford to the Alpe Bulé; north-east down the Rio Bulé, across the path from the Colle di Luca; over the bridge at 1,790 m; the traverse to the Croce Bulé; down the forest track to Meire Dacant.',
    },
    routeNumbers: 'From Meire Dacant up the Vallone dell’Alpetto to the Rifugio Alpetto (V6), over the cols under the Rocca del Lu into the Vallone Bulé and down by the Alpe Bulé and the Croce Bulé (V5) back to Meire Dacant, as the Ente di gestione delle Aree protette del Monviso describes it.',
    shapeNote: 'A loop from Meire Dacant by the Rifugio Alpetto and the Vallone Bulé, as the park describes it and draws it in its GPX (12.04 km, 760 m of climb, 6 h).',
    elevationText: 'Official loop, 760 m of climb, 6 h, Escursionistico (E), between 1,620 m and 2,380 m (Ente di gestione delle Aree protette del Monviso). The page gives no length; the park’s GPX measures 12.04 km, and the stored line follows it.',
    photo: {
      platform: 'commons',
      file: 'Il lago dell\'Alpetto e l\'ultima neve.jpg',
      local: 'valle-po-alpetto-bule-loop.jpg',
      src: IMG + 'alpetto-lake.jpg',
      creator: 'Elena cischino',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '10 June 2017',
      distance: 28,
      credit: 'The Lago dell’Alpetto in early summer, by the Rifugio Alpetto on the walk',
      alt: 'A still mountain lake with grassy banks and boulders reflects rocky slopes streaked with the last patches of snow under a blue sky with white clouds',
    },
    shade: 1,
    heat: 'moderate',
    hazards: [
      'Most of the walk is in the Monviso park, whose regulation asks for dogs on a lead',
      'T2 mountain path: steep zigzags through the rock barrier below the Rifugio Alpetto, and a path that is at times faint (but waymarked) from the lake to the Vallone Bulé; take care in fog',
      'Open ground between 1,620 m and 2,380 m with no shade: exposed to sun, wind and summer storms; carry water and a layer',
      'A stream to ford at the bottom of the Vallone Bulé, higher after rain or snowmelt',
      'Cattle and sheep graze the summer pastures of the Alpetto and Bulé valleys: keep your dog close near the animals',
      'Snow lies on the cols into early summer: a walk for July to early autumn',
    ],
    terrainType: 'Mountain path, alpine meadows and forest track',
    shadeDesc: 'No shade: open meadows and rock all the way.',
    terrainDesc: 'A high loop on mountain paths through the wide pastures of the Vallone dell’Alpetto, through a gap in a rock barrier to the Rifugio Alpetto (2,270 m) and its lake under the east face of Monviso, over two grassy cols into the Vallone Bulé, flowery in July, and back down a forest track from the Croce Bulé.',
    waterDesc: 'A fountain at the Meire Dacant car park; the Rio dell’Alpetto, the lake and the Rio Bulé along the way. The Rifugio Alpetto serves food and drink when it is open in summer.',
    dogNotes: 'The Monviso park asks for dogs on a lead; keep yours close on the zigzags through the rock barrier, at the ford and near grazing animals.',
    tips: 'Start at Meire Dacant above Oncino: about 12 km and 6 h in all, as the park lists. Best from July to early autumn, when the cols are free of snow; set off early to be off the cols before afternoon storms.',
    desc: 'A high loop from the Meire Dacant pastures above Oncino up the Vallone dell’Alpetto to the Rifugio Alpetto and its lake under Monviso, over two cols into the flowering Vallone Bulé and back by the Croce Bulé. About 12 km and 760 m of climb, 6 h.',
    sources: [PARK],
    links: [PARK_LINK, PARK_INFO_LINK, PIEMONTE_LINK],
    line: { guidefile: 'piedmont-monviso-1/meire-dacant-alpetto-bule.gpx', km: 12.04, ascent: 760, time: '6:00' },
    itName: 'Anello del Rifugio Alpetto e del Vallone Bulé da Meire Dacant',
    it: {
      gloss: 'un anello d’alta quota sopra Oncino dai pascoli di Meire Dacant su per il Vallone dell’Alpetto fino al Rifugio Alpetto e al suo lago sotto la parete est del Monviso, oltre due colletti erbosi nel fiorito Vallone Bulé e ritorno dalla Croce Bulé',
      desc: 'Un anello d’alta quota dai pascoli di Meire Dacant sopra Oncino su per il Vallone dell’Alpetto fino al Rifugio Alpetto e al suo lago sotto il Monviso, oltre due colletti nel fiorito Vallone Bulé e ritorno dalla Croce Bulé. Circa 12 km e 760 m di dislivello, 6 h.',
      tips: 'Parti da Meire Dacant sopra Oncino: circa 12 km e 6 h in tutto, come indica il Parco. Il periodo migliore va da luglio all’inizio dell’autunno, con i colletti liberi dalla neve; parti presto per lasciare i colletti prima dei temporali del pomeriggio.',
      terrainType: 'Sentiero di montagna, praterie alpine e pista forestale',
      shadeDesc: 'Nessuna ombra: prati aperti e roccia per tutto il percorso.',
      terrainDesc: 'Un anello d’alta quota su sentieri di montagna tra gli ampi pascoli del Vallone dell’Alpetto, attraverso un varco in una barriera rocciosa fino al Rifugio Alpetto (2.270 m) e al suo lago sotto la parete est del Monviso, oltre due colletti erbosi nel Vallone Bulé, fiorito a luglio, e ritorno su una pista forestale dalla Croce Bulé.',
      waterDesc: 'Una fontana al parcheggio di Meire Dacant; lungo il percorso il Rio dell’Alpetto, il lago e il Rio Bulé. Il Rifugio Alpetto offre cibo e bevande quando è aperto, d’estate.',
      dogNotes: 'Il Parco del Monviso chiede di tenere i cani al guinzaglio; tieni il tuo vicino sui tornanti nella barriera rocciosa, al guado e vicino agli animali al pascolo.',
      startLabel: 'Il parcheggio di Meire Dacant (1.620 m) sopra Oncino, con tavolini e fontana, la partenza indicata',
      alt: 'Un lago di montagna immobile con sponde erbose e massi riflette pendii rocciosi segnati dalle ultime chiazze di neve sotto un cielo azzurro con nuvole bianche',
      credit: 'Il Lago dell’Alpetto a inizio estate, presso il Rifugio Alpetto lungo il percorso',
      start: 'Parti dal parcheggio di Meire Dacant (1.620 m): raggiungi Oncino, prosegui a sinistra oltre la piazza principale in direzione di Meire Bigorie, tieni la sinistra al primo bivio, poi dopo qualche chilometro svolta a destra sui tornanti della strada asfaltata per Meire Dacant.',
      sequence: 'Imbocca il sentiero segnalato a destra al tornante sopra il parcheggio. Sale tra gli arbusti fino alle ampie praterie del Vallone dell’Alpetto, attraversa il Rio dell’Alpetto e segue il versante sinistro del vallone. In circa un’ora arrivi alla base del Gruppo dell’Alpetto (1.900 m), una barriera rocciosa che sbarra il vallone: il sentiero sale fino ai piedi delle pareti e si infila in uno stretto passaggio con ripidi tornantini fino all’ampio pianoro sotto il rifugio (2.190 m). Segui il torrente e, dopo una breve salita, raggiungi il Rifugio Alpetto (2.270 m), con il piccolo museo del primo bivacco ai piedi del Monviso; una breve deviazione porta alle sponde del Lago dell’Alpetto. Dall’emissario del lago prendi il sentiero per il Vallone Bulé, a tratti poco evidente ma ben segnalato: prima pianeggiante, poi su per un ampio pendio fino a un colletto (2.380 m) sotto la parete della Rocca del Lu. Scendi un poco, attraversa una torbiera e con un breve traverso raggiungi un secondo colle (2.350 m), poi scendi per vaste praterie, fiorite a luglio, fino in fondo al vallone; guada il torrente e raggiungi la conca dell’Alpe Bulé (2.060 m). Segui il corso d’acqua verso nord-est, incrocia il sentiero che scende dal Colle di Luca e continua a scendere lungo il vallone principale accanto al Rio Bulé, oltre una zona rocciosa, poi con ripidi tornanti fino ai pianori erbosi tra gli ontani verdi. Continua a scendere fino al ponte (1.790 m) e passa sulla sponda sinistra del Rio Bulé. Un lungo traverso in leggera salita porta al colletto della Croce Bulé (1.810 m), con vista su Rocca Bianca e sul pianoro di Meire Dacant; un’ultima discesa su pista forestale porta all’alpeggio di Meire Dacant e, lungo la strada sterrata, al parcheggio.',
      switches: 'A destra sul sentiero al tornante sopra il parcheggio; su per il Vallone dell’Alpetto sul versante sinistro; ripidi tornantini nel varco del Gruppo dell’Alpetto; lungo il torrente fino al Rifugio Alpetto; dall’emissario del lago sul sentiero segnalato per il Vallone Bulé; oltre il colletto sotto la Rocca del Lu e il secondo colle; giù per le praterie e oltre il guado fino all’Alpe Bulé; verso nord-est lungo il Rio Bulé, oltre il sentiero dal Colle di Luca; sul ponte a 1.790 m; il traverso fino alla Croce Bulé; giù per la pista forestale fino a Meire Dacant.',
      hazards: [
        'Gran parte del percorso è nel Parco del Monviso, il cui regolamento chiede i cani al guinzaglio',
        'Sentiero di montagna T2: ripidi tornantini nella barriera rocciosa sotto il Rifugio Alpetto e un sentiero a tratti poco evidente (ma segnalato) dal lago al Vallone Bulé; attenzione con la nebbia',
        'Terreno aperto tra 1.620 e 2.380 m senza ombra: esposto al sole, al vento e ai temporali estivi; porta acqua e uno strato in più',
        'Un torrente da guadare in fondo al Vallone Bulé, più alto dopo la pioggia o il disgelo',
        'D’estate bovini e ovini pascolano nei valloni dell’Alpetto e di Bulé: tieni il cane vicino agli animali',
        'Sui colletti la neve resta fino a inizio estate: un percorso da luglio all’inizio dell’autunno',
      ],
    },
  },
];

module.exports = {
  batch: 'Piedmont batch 9 (Monviso park website)',
  at: '2026-12-02T12:00:00.000Z',
  source: {
    portal: 'the Ente di gestione delle Aree protette del Monviso on its own website',
    publisher: 'Ente di gestione delle Aree protette del Monviso',
    operator: 'Ente di gestione delle Aree protette del Monviso',
    authority: 'Ente di gestione delle Aree protette del Monviso',
    tag: 'park authority',
    name: 'Parco del Monviso',
    pageLabel: w => `Ente di gestione delle Aree protette del Monviso, “${w.pageName}” (parcomonviso.eu, with GPX)`,
    guideLabel: w => `Ente di gestione delle Aree protette del Monviso, ${w.pageName} (route description and GPX, parcomonviso.eu)`,
    linkLabel: w => `Parco del Monviso: ${w.pageName}`,
    header: () => 'new-trail Piedmont batch 9, Monviso park website (parcomonviso.eu)',
  },
  countNote: 'with one walk from the Monviso park website: the Rifugio Alpetto and Vallone Bulé loop from Meire Dacant above Oncino.',
  walks,
};

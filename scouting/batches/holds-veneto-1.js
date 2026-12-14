// Photo-held walks, holds-veneto-1 (release-holds lane, owner 10 December 2026: a walk that passed every screening
// rule but was held only for a missing photo publishes with its ORMA route map as the picture, keeping the Verified
// seal). Backoffice photo sheet rows 39, 60–62 and 65–80: UM.PASUBIO (Unione Montana Pasubio Alto Vicentino) tours on
// Outdooractive in the Vicenza prealps (screen of 19–30 November 2026), two CAI Dolomiti Bellunesi loops above Feltre
// (screen of 16 November 2026) and the Dolomiti Bellunesi park's Sentiero dei castelli perduti (screen of 5 November
// 2026), re-checked on 10 December 2026 against scouting/RULES.md: every page is still live, with no Stato Chiuso or
// segnalazione notice; roads, grade and water re-measured on OSM; dog rules re-read.
// One-way pages are built as same-path there-and-backs: km doubled, climb = published up + down, time measured by ORMA
// (DIN 33466).
// Dropped on the re-check:
//   61 San Mauro (OA 64714544): its climb is CAI path 819, whose own page has a short fixed-protection stretch below the
//      chapel ("brevissimo tratto attrezzato"), held like chains;
//   62 Sentiero delle Sculture (OA 62521661): the page offers two ways down from 1,250 m (variant wording);
//   65 Monte Gamonda (OA 809465051): "Variante breve" from the saddle at 975 m, a shorter loop (variant wording);
//   66 Sentiero Braggion (OA 809324102): "passaggi rocciosi e tratti attrezzati" (fixed protection, held like T3);
//   69 Trincee del Novegno (OA 809463561): owner call, the page calls CAI 440 a "variante alta" of path 400;
//   72 Percorso tricolore (OA 809434228): two shortening variants on the page (variant wording);
//   74 Santa Giuliana (OA 805303775): owner call, 48% of the line on village lanes and streets of Recoaro Terme;
//   75 Soji Gorlini (OA 809287456): "una variante più agevole" to Gorlini (variant wording);
//   77 Casara Vecia (OA 809463449): the climb can follow the dirt road or the path (road-or-path variant, 7 Dec rule);
//   79 Sentiero delle Contrade (OA 809176263): "varianti che consentono rientri anticipati" (variant wording).
// Dropped as duplicates of osm-east-veneto-1, which builds the same CAI routes (drawn lines overlap 86-98%):
//   67 Anzolone - Colletto Piccolo di Velo = velo-d-astico-cai-vi464-passo-colletto-piccolo;
//   68 Malga Pianeti - Malga Ronchetta = schio-cai-vi415-malga-ronchetta;
//   70 Contra Ganna - Passo del Colombo = posina-cai-vi505-passo-del-colombo;
//   73 Posina - Colletto di Posina = posina-cai-vi499-colletto-di-posina.
// No photo is used: every walk is built with photo: null and goes live with its route map (photoWanted says what is
// missing). The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const UMP = {
  name: 'UM.PASUBIO',
  publisher: 'UM.PASUBIO (Unione Montana Pasubio Alto Vicentino) (Outdooractive)',
  operator: 'UM.PASUBIO (Unione Montana Pasubio Alto Vicentino)',
  authority: 'UM.PASUBIO (Unione Montana Pasubio Alto Vicentino)',
  portal: 'UM.PASUBIO (Unione Montana Pasubio Alto Vicentino) on Outdooractive',
  tag: 'tourist board',
};
const CAIBL = {
  name: 'CAI Dolomiti Bellunesi',
  publisher: 'CAI Dolomiti Bellunesi (Sezione di Feltre) (Outdooractive)',
  operator: 'CAI Dolomiti Bellunesi',
  authority: 'CAI Dolomiti Bellunesi',
  portal: 'CAI Dolomiti Bellunesi (Feltre) on Outdooractive',
  tag: 'CAI section',
};
const PARK = {
  name: 'Parco Nazionale Dolomiti Bellunesi',
  publisher: 'Ente Parco Nazionale Dolomiti Bellunesi',
  operator: 'Ente Parco Nazionale Dolomiti Bellunesi',
  authority: 'Ente Parco Nazionale Dolomiti Bellunesi',
  portal: 'the Dolomiti Bellunesi National Park on its own website',
  tag: 'park authority',
};

// Dog-rule sources, read on 10 December 2026.
const N2000 = 'Veneto Natura 2000 conservation measures (DGR 786/2016, Allegato A, Art. 99) and Veneto regional law (LR 60/1993, Art. 18 bis): no dog rule for walkers beyond the national one';
const N2000_URL = 'https://download.mase.gov.it/Natura2000/Materiale%20Designazione%20ZSC/Veneto/04_Misure%20di%20Conservazione/DGR%20786_27_05_2016-%20Allegato%20A%20MdC%20Alpina.pdf';
const NO_PARK = 'No regional or national park on the line (the Vicenza prealps lie outside Veneto’s parks)';
const NATIONAL = c => `${c}: no police or animal regulation with a lead or ban rule was found online, so the Italian national rule applies (a lead of at most 1.5 m in places open to the public and a muzzle carried)`;
const VALLI_RULE = 'Comune di Valli del Pasubio: a municipal ordinance requires dogs on a lead on all paths (“al guinzaglio lungo tutti i sentieri”), as the mayor recalled in May 2021 (AltoVicentinOnline and L’Eco Vicentino); the ordinance’s own text is not online (owner, 30 November 2026: build with a lead line)';
const VALLI_NEWS = 'https://www.altovicentinonline.it/cronaca/a-valli-un-cane-senza-guinzaglio-azzanna-e-uccide-una-capriola-gravida-lappello-del-sindaco/';
const VALLI_NEWS2 = 'https://www.ecovicentino.it/schio/valli-del-pasubio/cane-senza-guinzaglio-insegue-e-uccide-una-femmina-gravida-di-capriolo/';
const VELO_RULE = 'Comune di Velo d’Astico, Regolamento di polizia urbana e rurale (DCC 43 of 28 November 2016), Art. 40: across the whole commune, in public places or places open to the public, dogs may not roam freely and must be led on a lead (owner, 30 November 2026: build with a lead line). The commune’s copy no longer opens online, so the source is unconfirmed (owner rule of 4 December 2026)';
const SCHIO_RULE = 'Comune di Schio, Regolamento di polizia urbana (DCC 10/2021), Art. 44: dogs in public places follow the national rules; no further lead or ban rule';
const PNDB_REG = 'https://www.dolomitipark.it/wp-content/uploads/2021/07/Regolamento-PNDB_GU-n.163_20210709.pdf';
const PNDB_RULE = 'Parco Nazionale Dolomiti Bellunesi, Regolamento del Parco, Art. 26 c. 2 lett. c (Decreto 10.6.2021, G.U. n. 163 of 9.7.2021): dogs are allowed on a lead, “tranne che nelle zone A”; the line is in zones B and C of the park’s zoning map (Tavola 20), far from any zone A';
const SANGREGORIO_REG = 'https://comune.sangregorionellealpi.bl.it/wp-content/uploads/2023/10/96_allegato_RegolamentoBenessereanimali.pdf';
const SANGREGORIO_RULE = 'Comune di San Gregorio nelle Alpi, Regolamento comunale per il benessere degli animali (2023), Art. 22: dogs on a lead in all public areas, with a muzzle where needed; Art. 24: pick up after your dog and carry bags';

const VALLI_DOGS = 'Keep your dog on a lead: a Valli del Pasubio ordinance requires one on all paths in the commune.';
const VALLI_DOGS_IT = 'Tieni il cane al guinzaglio: un’ordinanza di Valli del Pasubio lo richiede su tutti i sentieri del comune.';
const VELO_DOGS = 'Keep your dog on a lead: Velo d’Astico’s police regulation requires one in places open to the public across the whole commune.';
const VELO_DOGS_IT = 'Tieni il cane al guinzaglio: il regolamento di polizia di Velo d’Astico lo richiede nei luoghi aperti al pubblico in tutto il comune.';
const NO_RULE_DOGS = 'No local lead rule was found for this walk; keep your dog under control as the national rule asks, and on a lead near grazing cows and other walkers.';
const NO_RULE_DOGS_IT = 'Per questo percorso non è stata trovata una regola locale sul guinzaglio; tieni il cane sotto controllo come chiede la norma nazionale, e al guinzaglio vicino alle mucche al pascolo e agli altri escursionisti.';

const walks = [
  // ---------------------------------------------------------------- row 71
  {
    id: 'veneto-percorso-7-santantonio-zauna-tisati',
    oa: 809386835,
    source: UMP,
    name: 'Sant’Antonio – Zauna – Tisati loop (route 7)',
    slug: 'percorso-7-santantonio-zauna-tisati',
    gloss: 'a half-day loop from Sant’Antonio del Pasubio through the stone hamlets of Bariola, Zauna, Lauga and Tisati in the Val Maso, on woodland paths and tracks with views of the Pasubio, back on the last stretch of the Via dell’Acqua',
    pageName: 'Percorso 7 S.ANTONIO – ZAUNA – TISATI',
    loop: true,
    quote: 'Media · Distanza 6,7 km · Durata 2:25 h · Salita 314 m · Discesa 314 m · Difficoltà T1',
    area: 'Sant’Antonio – Bariola – Zauna – Lauga – Tisati – Zonera (Valli del Pasubio, Val Leogra)',
    km1: 6.7,
    distance: 6.7,
    elevation: 314,
    hours: '2.42',
    comment: 'A loop, as the board draws it (0% walked twice). Commune: Valli del Pasubio for the whole line (2021 ordinance: lead on all paths; owner 30 Nov 2026: lead line). No park; no Natura 2000 site on the line. Roads: no tertiary or bigger road; hamlet lanes 37% (Contrà Lauga, Via Bariola), tracks and paths 62%: mostly woods and meadows between the hamlets. Board grade T1; OSM marks only about 10 m mountain_hiking: no T2 line. High point 776 m. Photo: none on the line; built with its ORMA route map (owner, 10 Dec 2026).',
    startLabel: 'The square on Via Monte Pasubio in Sant’Antonio del Pasubio, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the square on Via Monte Pasubio in Sant’Antonio, the village of Valli del Pasubio at the foot of the Pasubio, the start UM.PASUBIO gives.',
      sequence: 'From the square walk up towards Ceolati and Zauna to about 760 m, through Bariola, an old hamlet that becomes the setting of a well-known living nativity scene in winter. Go on through the woods to Contrà Lauga and soon after to Tisati, in the Val Maso. From there climb through Contrà Zonera and Calta to join the last stretch of the Via dell’Acqua path, which ends back at the square.',
      switches: 'Up from the square towards Ceolati and Zauna through Bariola; through the woods to Contrà Lauga and Tisati in the Val Maso; up through Contrà Zonera and Calta; the last stretch of the Via dell’Acqua back to the square.',
    },
    routeNumbers: 'From the square in Sant’Antonio, follow route 7 up through Bariola to Zauna, along to Contrà Lauga and Tisati, and back by Zonera, Calta and the Via dell’Acqua to the square.',
    shapeNote: 'A loop, as UM.PASUBIO draws it: from Sant’Antonio up to Zauna, across to Lauga and Tisati in the Val Maso and back by Zonera and the Via dell’Acqua (6.7 km, 2:25 h).',
    elevationText: 'Official: 6.7 km loop, 314 m up and down, 2:25 h, T1, between 525 m and 776 m (UM.PASUBIO on Outdooractive).',
    photo: null,
    photoWanted: 'a photo of the path or a stone hamlet on route 7 (Bariola, Zauna, Lauga or Tisati)',
    shade: 50,
    heat: 'moderate',
    hazards: [
      'About a third of the loop is on hamlet lanes open to traffic: keep your dog on a short lead there, as the board warns of traffic',
      'The route crosses private hamlets: keep your dog out of the yards and gardens',
    ],
    terrainType: 'Woodland paths, dirt tracks and hamlet lanes',
    shadeDesc: 'About half in pine, beech and hornbeam woods; the hamlets and meadows are open.',
    terrainDesc: 'A loop among the hamlets on the slopes above Valli del Pasubio. Paths and tracks climb gently through woods of pine, beech, hornbeam and chestnut between old stone houses and dry-stone walls, with views of the limestone peaks of the Pasubio above the Val Leogra, before the Via dell’Acqua leads back down to the village.',
    waterDesc: 'OSM marks several drinking fountains on the line, in the hamlets. Carry water and a bowl for your dog anyway in summer.',
    tips: 'Start at the square on Via Monte Pasubio in Sant’Antonio: 6.7 km round with 314 m of climb, 2 h 25. Early morning or late afternoon light is best and avoids the heat; the farm restaurants in the area may be open.',
    desc: 'A half-day loop from Sant’Antonio del Pasubio through the stone hamlets of Bariola, Zauna, Lauga and Tisati, on woodland paths and tracks with views of the Pasubio. 6.7 km, about 2 h 25.',
    dogNotes: VALLI_DOGS,
    sources: [VALLI_RULE, N2000, NO_PARK],
    links: [
      { label: 'AltoVicentinOnline, 11 May 2021: the Valli del Pasubio mayor on the lead ordinance', url: VALLI_NEWS },
      { label: 'L’Eco Vicentino, May 2021: the Valli del Pasubio lead ordinance', url: VALLI_NEWS2 },
    ],
    line: { km: 6.7, ascent: 314, time: '2:25' },
    itName: 'Percorso 7: Sant’Antonio – Zauna – Tisati',
    it: {
      gloss: 'un anello di mezza giornata da Sant’Antonio del Pasubio tra le contrade in pietra di Bariola, Zauna, Lauga e Tisati in Val Maso, su sentieri nel bosco e carrarecce con vista sul Pasubio, e ritorno sull’ultimo tratto della Via dell’Acqua',
      desc: 'Un anello di mezza giornata da Sant’Antonio del Pasubio tra le contrade in pietra di Bariola, Zauna, Lauga e Tisati, su sentieri nel bosco e carrarecce con vista sul Pasubio. 6,7 km, circa 2 h 25.',
      tips: 'Parti dal piazzale di via Monte Pasubio a Sant’Antonio: 6,7 km ad anello con 314 m di dislivello, 2 h 25. La luce del mattino presto o del tardo pomeriggio è la più bella ed evita il caldo; in zona possono essere aperti ristoranti e agriturismi.',
      terrainType: 'Sentieri nel bosco, carrarecce e strade di contrada',
      shadeDesc: 'Circa metà nei boschi di pini, faggi e carpini; le contrade e i prati sono scoperti.',
      terrainDesc: 'Un anello tra le contrade sui versanti sopra Valli del Pasubio. Sentieri e carrarecce salgono dolcemente tra boschi di pini, faggi, carpini e castagni, tra case in pietra e muretti a secco, con scorci sulle cime calcaree del Pasubio sopra la Val Leogra, prima che la Via dell’Acqua riporti in paese.',
      waterDesc: 'OSM segna diverse fontanelle lungo il percorso, nelle contrade. D’estate porta comunque acqua e una ciotola per il cane.',
      dogNotes: VALLI_DOGS_IT,
      startLabel: 'Il piazzale di via Monte Pasubio a Sant’Antonio del Pasubio, la partenza indicata',
      start: 'Parti dal piazzale di via Monte Pasubio a Sant’Antonio, frazione di Valli del Pasubio ai piedi del Pasubio, la partenza indicata da UM.PASUBIO.',
      sequence: 'Dal piazzale incamminati verso Ceolati e Zauna salendo a circa 760 m, attraverso Bariola, antica contrada che d’inverno diventa l’ambientazione di un noto presepe vivente. Prosegui nei boschi fino a contrà Lauga e poco dopo a Tisati, in Val Maso. Da lì sali attraverso contrà Zonera e Calta, ricongiungendoti all’ultimo tratto del sentiero della Via dell’Acqua, che termina nel piazzale del paese.',
      switches: 'Su dal piazzale verso Ceolati e Zauna attraverso Bariola; nei boschi fino a contrà Lauga e Tisati in Val Maso; su per contrà Zonera e Calta; l’ultimo tratto della Via dell’Acqua fino al piazzale.',
      hazards: [
        'Circa un terzo dell’anello è su strade di contrada aperte al traffico: lì tieni il cane al guinzaglio corto, perché l’ente segnala il traffico',
        'Il percorso attraversa contrade private: tieni il cane fuori da cortili e orti',
      ],
    },
  },
  // ---------------------------------------------------------------- row 76
  {
    id: 'veneto-sentiero-del-sentinello',
    oa: 809254052,
    source: UMP,
    name: 'Sentinello path to the Civillina ridge',
    slug: 'sentiero-del-sentinello-civillina',
    gloss: 'a Great War mule track from Contrà Retassene above Recoaro Terme, past caverns and gun posts along the old fortified line, up to the top of the Sentinello on the Monte Civillina ridge, with views of the Piccole Dolomiti, the Pasubio and the Novegno, and back',
    pageName: 'Sentiero del Sentinello',
    loop: false,
    quote: 'Media · Distanza 2,1 km · Durata 1:25 h · Salita 470 m · Discesa 0 m · Difficoltà T2 · “è possibile scendere a ritroso lungo il medesimo sentiero”',
    area: 'Contrà Retassene – Sentinello (Recoaro Terme, Monte Civillina)',
    km1: 2.1,
    distance: 4.2,
    elevation: 470,
    hours: '3',
    comment: 'Built as a there-and-back on the board’s one-way line; the page gives the same way back (“scendere a ritroso lungo il medesimo sentiero”): 4.2 km, 470 m up and down, about 3 h measured by ORMA (DIN 33466). Commune: Recoaro Terme for the whole line (only barking and dog-mess rules found). No park; Natura 2000 rules add no dog rule. Roads: none (lanes 1%, Contrada Retassene). Board grade T2; OSM tags the path hiking (T1), no T2. The page’s onward option to the Civillina summit is not drawn. High point 936 m. Photo: none on the line; built with its ORMA route map (owner, 10 Dec 2026).',
    startLabel: 'Contrà Retassene above Bonomini, where the Sentinello mule track begins, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Contrà Retassene, reached from the hamlet of Bonomini by turning right for Contrada Cappellazzi, right again just above it and on for about 600 m: the Sentinello mule track begins just before the houses, as UM.PASUBIO describes.',
      sequence: 'Take the mule track of the Sentinello, built in the First World War close behind the fortified line, and climb towards the ridge following the signs “Sentinello / Civillina”. Along the ridge pass the shelters and cavern gun posts of the 1915–18 defensive line, with the view opening to the north, to the top of the Sentinello (about 948 m), the highest point. Come back down the same path.',
      switches: 'Sentinello mule track from Contrà Retassene; up to the ridge on the “Sentinello / Civillina” signs; past the wartime posts to the top of the Sentinello; back the same way.',
    },
    routeNumbers: 'From Contrà Retassene, follow the Sentinello mule track, signed Sentinello / Civillina, up to the top of the Sentinello, and back the same way.',
    shapeNote: 'UM.PASUBIO publishes this path one way on Outdooractive, from Contrà Retassene to the Sentinello (2.1 km, 470 m up, 1 h 25), and offers the same way back. ORMA draws it there and back on the same path: 4.2 km with 470 m up and 470 m down. The time, about 3 h, is measured by ORMA (DIN 33466).',
    elevationText: 'Official one way: 2.1 km, 470 m up and 0 m down, 1 h 25, between 467 m and 936 m (UM.PASUBIO on Outdooractive). There and back on the same path: 4.2 km, 470 m up and 470 m down; about 3 h measured by ORMA (DIN 33466).',
    photo: null,
    photoWanted: 'a photo of the Sentinello mule track or the view from the Civillina ridge',
    shade: 95,
    heat: 'moderate',
    hazards: [
      'Some rocky stretches of the mule track can be slippery: wear shoes with a good grip and keep your dog close',
      'Keep out of the wartime shelters and caverns: some structures are unstable, as the board warns',
    ],
    terrainType: 'Wartime mule track and ridge path',
    shadeDesc: 'Shaded almost all the way in the wood; the ridge and the posts at the top are open to the view.',
    terrainDesc: 'A panoramic climb on the historic mule track of the Val d’Agno to the Monte Civillina ridge. Built in the First World War behind the fortified line, it passes shelters and cavern gun posts that show how a defensive line of 1915–18 was organised. At the top, by the remains of trenches, huts and artillery posts, the observatory looks north over the Piccole Dolomiti, the Pasubio and the Novegno.',
    waterDesc: 'There are no fountains on the climb, as the board notes: carry water and a bowl for your dog.',
    tips: 'Start at Contrà Retassene: 2.1 km and 470 m of climb one way to the Sentinello, 1 h 25 as UM.PASUBIO lists, and the same way back, about 3 h in all by ORMA’s estimate. Start early in summer; binoculars are worth bringing for the view from the top.',
    desc: 'A Great War mule track from Contrà Retassene above Recoaro Terme, past caverns and gun posts to the top of the Sentinello on the Monte Civillina ridge, and back the same way. 4.2 km, about 3 h.',
    dogNotes: NO_RULE_DOGS,
    sources: [NATIONAL('Comune di Recoaro Terme'), N2000, NO_PARK],
    links: [{ label: 'Veneto Natura 2000 conservation measures, DGR 786/2016 Allegato A (PDF), Art. 99', url: N2000_URL }],
    line: { km: 4.2, ascent: 470, time: '3:00' },
    itName: 'Il sentiero del Sentinello sul Monte Civillina',
    it: {
      gloss: 'una mulattiera della Grande Guerra da Contrà Retassene sopra Recoaro Terme, oltre caverne e postazioni lungo l’antica linea fortificata, fino alla cima del Sentinello sul crinale del Monte Civillina, con vista sulle Piccole Dolomiti, il Pasubio e il Novegno, e ritorno',
      desc: 'Una mulattiera della Grande Guerra da Contrà Retassene sopra Recoaro Terme, oltre caverne e postazioni fino alla cima del Sentinello sul crinale del Monte Civillina, e ritorno per la stessa via. 4,2 km, circa 3 h.',
      tips: 'Parti da Contrà Retassene: 2,1 km e 470 m di dislivello in sola andata fino al Sentinello, 1 h 25 come indica UM.PASUBIO, e ritorno per la stessa via, circa 3 h in tutto secondo la stima di ORMA. D’estate parti presto; vale la pena portare un binocolo per la vista dalla cima.',
      terrainType: 'Mulattiera di guerra e sentiero di cresta',
      shadeDesc: 'All’ombra quasi per tutto il percorso, nel bosco; il crinale e le postazioni in cima sono aperti sul panorama.',
      terrainDesc: 'Una salita panoramica sulla storica mulattiera della Val d’Agno fino al crinale del Monte Civillina. Costruita nella Prima Guerra Mondiale a ridosso della linea fortificata, passa accanto a ricoveri e postazioni in caverna che mostrano l’organizzazione di una linea difensiva del 1915–18. In cima, tra i resti di trincee, baracche e postazioni d’artiglieria, l’osservatorio guarda a nord sulle Piccole Dolomiti, il Pasubio e il Novegno.',
      waterDesc: 'Lungo la salita non ci sono fontane, come segnala l’ente: porta acqua e una ciotola per il cane.',
      dogNotes: NO_RULE_DOGS_IT,
      startLabel: 'Contrà Retassene sopra Bonomini, dove inizia la mulattiera del Sentinello, la partenza indicata',
      start: 'Parti da Contrà Retassene: dalla frazione di Bonomini prendi a destra per Contrada Cappellazzi, appena sopra la contrada gira di nuovo a destra e prosegui per circa 600 m; poco prima delle case inizia la mulattiera del Sentinello, come indica UM.PASUBIO.',
      sequence: 'Prendi la mulattiera del Sentinello, costruita nella Prima Guerra Mondiale a ridosso della linea fortificata, e sali verso il crinale seguendo le indicazioni “Sentinello / Civillina”. Lungo il crinale passa accanto ai ricoveri e alle postazioni in caverna della linea difensiva del 1915–18, con la vista che si apre verso nord, fino alla cima del Sentinello (circa 948 m), il punto più alto. Scendi per lo stesso sentiero.',
      switches: 'Mulattiera del Sentinello da Contrà Retassene; su fino al crinale seguendo le indicazioni “Sentinello / Civillina”; oltre le postazioni di guerra fino alla cima del Sentinello; ritorno per la stessa via.',
      hazards: [
        'Alcuni tratti rocciosi della mulattiera possono essere scivolosi: usa scarpe con una buona aderenza e tieni il cane vicino',
        'Non entrare nei ricoveri e nelle caverne di guerra: alcune strutture sono instabili, come avverte l’ente',
      ],
    },
  },
  // ---------------------------------------------------------------- row 78
  {
    id: 'veneto-sentiero-della-lora',
    oa: 809418262,
    source: UMP,
    name: 'Rifugio Cesare Battisti to the Passo della Lora (CAI 110)',
    slug: 'rifugio-battisti-passo-della-lora-cai-110',
    gloss: 'a panoramic CAI path on the eastern side of the Piccole Dolomiti, from the Rifugio Cesare Battisti at La Gazza above Recoaro Terme, through the wood and then among mountain pines in regular zigzags up to the Passo della Lora (Passo Tre Croci) on the Carega chain, and back',
    pageName: 'Sentiero della Lora - Sentiero CAI 110',
    loop: false,
    quote: 'Media · Distanza 2,2 km · Durata 1:25 h · Salita 457 m · Discesa 0 m · Difficoltà T2 · “Rientro sullo stesso percorso o proseguimento verso altri sentieri”',
    area: 'Rifugio Cesare Battisti (La Gazza) – Passo della Lora (Recoaro Terme, Piccole Dolomiti)',
    km1: 2.2,
    distance: 4.4,
    elevation: 457,
    hours: '3',
    comment: 'Built as a there-and-back on the board’s one-way line; the page gives the same way back (“Rientro sullo stesso percorso”): 4.4 km, 457 m up and down, about 3 h measured by ORMA (DIN 33466). Commune: Recoaro Terme for the whole line (only barking and dog-mess rules found). No park; Natura 2000 IT3210040 rules add no dog rule. Roads: none (a few metres of service road by the hut). Board grade T2; OSM marks the whole path mountain_hiking (T2): caution line. High point 1,716 m. Photo: none on the line; built with its ORMA route map (owner, 10 Dec 2026).',
    startLabel: 'The Rifugio Cesare Battisti at La Gazza above Recoaro Terme, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Rifugio Cesare Battisti (about 1,265 m) at La Gazza, above Recoaro Terme, the start UM.PASUBIO gives.',
      sequence: 'Take CAI path 110: cross the first meadow and start up the zigzags. The path is at first in the wood, which soon gives way to clearings and mountain pines; it climbs in regular zigzags towards the crest of the chain, with the view opening over the Vicenza plain and the vertical walls of the eastern side. Past the last zigzags, at about 1,700 m, it reaches the Passo della Lora (Passo Tre Croci, about 1,716 m), a viewpoint over the summit chain of the Piccole Dolomiti, the Lessinia and the Valle dell’Agno. Come back the same way.',
      switches: 'CAI path 110 from the Rifugio Cesare Battisti across the first meadow; zigzags through the wood and then the mountain pines; last zigzags to the Passo della Lora; back the same way.',
    },
    routeNumbers: 'From the Rifugio Cesare Battisti, follow CAI path 110 up to the Passo della Lora, and back the same way.',
    shapeNote: 'UM.PASUBIO publishes this path one way on Outdooractive, from the Rifugio Cesare Battisti to the Passo della Lora (2.2 km, 457 m up, 1 h 25), and gives the same way back. ORMA draws it there and back on the same path: 4.4 km with 457 m up and 457 m down. The time, about 3 h, is measured by ORMA (DIN 33466).',
    elevationText: 'Official one way: 2.2 km, 457 m up and 0 m down, 1 h 25, between 1,259 m and 1,716 m (UM.PASUBIO on Outdooractive). There and back on the same path: 4.4 km, 457 m up and 457 m down; about 3 h measured by ORMA (DIN 33466).',
    photo: null,
    photoWanted: 'a summer photo of CAI path 110 or the Passo della Lora',
    shade: 15,
    heat: 'moderate',
    hazards: [
      'The whole path is a mountain path (T2 on OSM) with a steady, steep climb in zigzags: wear proper boots and keep your dog close on the way down',
      'Above the wood the path is open among mountain pines: on a hot day start early and carry plenty of water for your dog',
      'Avoid the path when bad weather is forecast, as the board advises',
    ],
    terrainType: 'CAI mountain path through wood and mountain pines',
    shadeDesc: 'Shaded only at first in the wood; most of the climb is open among mountain pines.',
    terrainDesc: 'A panoramic path on the eastern side of the Piccole Dolomiti. From the Rifugio Cesare Battisti it starts in the wood, which soon gives way to clearings and mountain pines, and climbs in regular zigzags towards the crest of the Carega chain, with the Vicenza plain, the sheer eastern walls and the rock spires of the group coming into view. From the Passo della Lora, or Passo Tre Croci, the view reaches the summit chain of the Piccole Dolomiti, the Lessinia and the Valle dell’Agno.',
    waterDesc: 'The Rifugio Cesare Battisti, at the start, serves food and drink when it is open; there is no water on the path. Carry water and a bowl for your dog.',
    tips: 'Start at the Rifugio Cesare Battisti at La Gazza: 2.2 km and 457 m of climb one way to the Passo della Lora, 1 h 25 as UM.PASUBIO lists, and the same way back, about 3 h in all by ORMA’s estimate. Check the hut’s opening days before you go.',
    desc: 'A panoramic CAI path from the Rifugio Cesare Battisti above Recoaro Terme, in zigzags through the wood and the mountain pines up to the Passo della Lora on the Carega chain, and back the same way. 4.4 km, about 3 h.',
    dogNotes: NO_RULE_DOGS,
    sources: [NATIONAL('Comune di Recoaro Terme'), N2000, NO_PARK],
    links: [{ label: 'Veneto Natura 2000 conservation measures, DGR 786/2016 Allegato A (PDF), Art. 99', url: N2000_URL }],
    line: { km: 4.4, ascent: 457, time: '3:00' },
    itName: 'Dal Rifugio Cesare Battisti al Passo della Lora (sentiero CAI 110)',
    it: {
      gloss: 'un sentiero CAI panoramico sul versante orientale delle Piccole Dolomiti, dal Rifugio Cesare Battisti alla Gazza sopra Recoaro Terme, prima nel bosco e poi tra i mughi con tornanti regolari fino al Passo della Lora (Passo Tre Croci) sulla catena del Carega, e ritorno',
      desc: 'Un sentiero CAI panoramico dal Rifugio Cesare Battisti sopra Recoaro Terme, a tornanti nel bosco e tra i mughi fino al Passo della Lora sulla catena del Carega, e ritorno per la stessa via. 4,4 km, circa 3 h.',
      tips: 'Parti dal Rifugio Cesare Battisti alla Gazza: 2,2 km e 457 m di dislivello in sola andata fino al Passo della Lora, 1 h 25 come indica UM.PASUBIO, e ritorno per la stessa via, circa 3 h in tutto secondo la stima di ORMA. Verifica i giorni di apertura del rifugio prima di partire.',
      terrainType: 'Sentiero CAI di montagna tra bosco e mughi',
      shadeDesc: 'All’ombra solo all’inizio, nel bosco; gran parte della salita è scoperta tra i mughi.',
      terrainDesc: 'Un sentiero panoramico sul versante orientale delle Piccole Dolomiti. Dal Rifugio Cesare Battisti parte nel bosco, che presto lascia spazio a radure e mughi, e sale con tornanti regolari verso la cresta della catena del Carega, con la pianura vicentina, le pareti verticali del versante orientale e le guglie rocciose del gruppo che entrano in vista. Dal Passo della Lora, o Passo Tre Croci, lo sguardo arriva alla catena sommitale delle Piccole Dolomiti, alla Lessinia e alla Valle dell’Agno.',
      waterDesc: 'Il Rifugio Cesare Battisti, alla partenza, offre cibo e bevande quando è aperto; lungo il sentiero non c’è acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: NO_RULE_DOGS_IT,
      startLabel: 'Il Rifugio Cesare Battisti alla Gazza sopra Recoaro Terme, la partenza indicata',
      start: 'Parti dal Rifugio Cesare Battisti (circa 1265 m) alla Gazza, sopra Recoaro Terme, la partenza indicata da UM.PASUBIO.',
      sequence: 'Prendi il sentiero CAI 110: attraversa il prato iniziale e imbocca i tornanti. Il sentiero è dapprima nel bosco, che presto lascia spazio a radure e mughi; sale con tornanti regolari verso la cresta della catena, con la vista che si apre sulla pianura vicentina e sulle pareti verticali del versante orientale. Superati gli ultimi tornanti, a circa 1700 m, raggiunge il Passo della Lora (Passo Tre Croci, circa 1716 m), punto panoramico sulla catena sommitale delle Piccole Dolomiti, sulla Lessinia e sulla Valle dell’Agno. Torna per la stessa via.',
      switches: 'Sentiero CAI 110 dal Rifugio Cesare Battisti attraverso il prato iniziale; tornanti nel bosco e poi tra i mughi; ultimi tornanti fino al Passo della Lora; ritorno per la stessa via.',
      hazards: [
        'Tutto il percorso è un sentiero di montagna (T2 su OSM) con una salita costante e ripida a tornanti: usa scarponi e tieni il cane vicino in discesa',
        'Sopra il bosco il sentiero è scoperto tra i mughi: nelle giornate calde parti presto e porta molta acqua per il cane',
        'Evita il sentiero quando è previsto maltempo, come consiglia l’ente',
      ],
    },
  },
  // ---------------------------------------------------------------- row 80
  {
    id: 'veneto-sentiero-di-malga-ronchetta',
    oa: 809460109,
    source: UMP,
    name: 'Vallortigara to Malga Ronchetta and the Busa del Novegno (CAI 411)',
    slug: 'vallortigara-malga-ronchetta-busa-novegno-cai-411',
    gloss: 'a climb on the south-west side of Monte Novegno from the Vallortigara memorial, up an old wartime mule track through beech and fir woods to the pastures of Malga Ronchetta and on to the open Busa del Novegno, and back',
    pageName: 'Sentiero di Malga Ronchetta - Sentiero CAI 411',
    loop: false,
    quote: 'Media · Distanza 5 km · Durata 2:45 h · Salita 696 m · Discesa 70 m · Difficoltà T2 · “Rientro per lo stesso sentiero”',
    area: 'Monumento di Vallortigara – Malga Ronchetta – Busa del Novegno (Valli del Pasubio and Schio, Monte Novegno)',
    km1: 5,
    distance: 10,
    elevation: 766,
    hours: '5.33',
    comment: 'Built as a there-and-back on the board’s one-way line; the page gives the same way back (“Rientro per lo stesso sentiero”; another way down is only suggested): 10.0 km, 766 m up and down (696 + 70), about 5 h 20 measured by ORMA (DIN 33466). Communes: Valli del Pasubio for most of the line (2021 ordinance: lead on all paths; owner 30 Nov 2026: lead line), Schio at the Busa del Novegno (no rule beyond the national one). No park; Natura 2000 IT3210040 rules add no dog rule. Roads: none (a few metres of the Strada del Xomo crossed at the start). Board grade T2; OSM marks about 4.2 km each way mountain_hiking (T2): caution line. The page’s note to take the road to the malga after heavy snow is a bad-weather fallback, not a route option. High point 1,546 m. Shares 13% of its line with the Malga Pianeti – Malga Ronchetta walk built here. Photo: none on the line; built with its ORMA route map (owner, 10 Dec 2026).',
    startLabel: 'The Vallortigara memorial (about 885 m) on the Passo Xomo road, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Vallortigara memorial (about 885 m), on the road to the Passo Xomo above Valli del Pasubio, the start UM.PASUBIO gives.',
      sequence: 'Take CAI path 411 onto the old wartime mule track and climb through the wood of beech and fir, in zigzags in places. Out of the wood, the path reaches the pastures of Malga Ronchetta (about 1,319 m). Go on along CAI 411 to the Busa del Novegno (about 1,521 m), a wide open hollow under the Novegno summits, good for a rest. Come back the same way.',
      switches: 'CAI path 411 from the Vallortigara memorial up the old mule track; through the beech and fir wood; out of the wood to Malga Ronchetta; on to the Busa del Novegno; back the same way.',
    },
    routeNumbers: 'From the Vallortigara memorial, follow CAI path 411 past Malga Ronchetta to the Busa del Novegno, and back the same way.',
    shapeNote: 'UM.PASUBIO publishes this path one way on Outdooractive, from the Vallortigara memorial to the Busa del Novegno (5 km, 696 m up and 70 m down, 2 h 45), with the way back on the same path. ORMA draws it there and back: 10 km with 766 m up and 766 m down (the published up and down added). The time, about 5 h 20, is measured by ORMA (DIN 33466).',
    elevationText: 'Official one way: 5 km, 696 m up and 70 m down, 2 h 45, between 890 m and 1,546 m (UM.PASUBIO on Outdooractive). There and back on the same path: 10 km, 766 m up and 766 m down; about 5 h 20 measured by ORMA (DIN 33466).',
    photo: null,
    photoWanted: 'a summer photo of CAI path 411, Malga Ronchetta or the Busa del Novegno',
    shade: 80,
    heat: 'low',
    hazards: [
      'Most of the path is a mountain path (T2 on OSM), steep and exposed in places: wear proper boots and keep your dog close',
      'Cows graze around Malga Ronchetta and the Busa del Novegno in summer: keep your dog on a lead and give the herd room',
      'In fog or strong wind visibility on the Novegno drops fast: check the forecast, and after heavy snowfall do not go beyond the malga, as the board advises',
    ],
    terrainType: 'Old mule track and CAI mountain path',
    shadeDesc: 'Mostly in beech and fir woods; the pastures of Malga Ronchetta and the Busa del Novegno are open.',
    terrainDesc: 'A long climb up the south-west side of the Monte Novegno massif on CAI path 411. An old wartime mule track climbs through woods of conifers and beech, which give way to the clearings and pastures around Malga Ronchetta; the path then goes on to the Busa del Novegno, a wide, open hollow with views over the valley and the surrounding mountains.',
    waterDesc: 'OSM marks a drinking-water point on the line. Malga Ronchetta and the Malga Busa Novegno sometimes serve lunch, but not always: carry water and a bowl for your dog.',
    tips: 'Start at the Vallortigara memorial: 5 km and 696 m of climb one way to the Busa del Novegno, 2 h 45 as UM.PASUBIO lists, and the same way back, about 5 h 20 in all by ORMA’s estimate. Check whether the summer farms are open before counting on lunch.',
    desc: 'A long climb on the south-west side of Monte Novegno, from the Vallortigara memorial up an old mule track through the woods to Malga Ronchetta and the open Busa del Novegno, and back the same way. 10 km, about 5 h 20.',
    dogNotes: VALLI_DOGS,
    sources: [VALLI_RULE, SCHIO_RULE, N2000, NO_PARK],
    links: [
      { label: 'AltoVicentinOnline, 11 May 2021: the Valli del Pasubio mayor on the lead ordinance', url: VALLI_NEWS },
      { label: 'L’Eco Vicentino, May 2021: the Valli del Pasubio lead ordinance', url: VALLI_NEWS2 },
    ],
    line: { km: 10, ascent: 766, time: '5:20' },
    itName: 'Dal Monumento di Vallortigara a Malga Ronchetta e alla Busa del Novegno (sentiero CAI 411)',
    it: {
      gloss: 'una salita sul versante sud-ovest del Monte Novegno dal Monumento di Vallortigara, su per un’antica mulattiera di guerra tra boschi di faggio e abete fino ai pascoli di Malga Ronchetta e oltre fino all’aperta Busa del Novegno, e ritorno',
      desc: 'Una lunga salita sul versante sud-ovest del Monte Novegno, dal Monumento di Vallortigara su per un’antica mulattiera nel bosco fino a Malga Ronchetta e all’aperta Busa del Novegno, e ritorno per la stessa via. 10 km, circa 5 h 20.',
      tips: 'Parti dal Monumento di Vallortigara: 5 km e 696 m di dislivello in sola andata fino alla Busa del Novegno, 2 h 45 come indica UM.PASUBIO, e ritorno per la stessa via, circa 5 h 20 in tutto secondo la stima di ORMA. Verifica che le malghe siano aperte prima di contare sul pranzo.',
      terrainType: 'Antica mulattiera e sentiero CAI di montagna',
      shadeDesc: 'Per lo più nei boschi di faggio e abete; i pascoli di Malga Ronchetta e la Busa del Novegno sono scoperti.',
      terrainDesc: 'Una lunga salita sul versante sud-ovest del massiccio del Monte Novegno lungo il sentiero CAI 411. Un’antica mulattiera di guerra sale tra boschi di conifere e faggi, che lasciano spazio alle radure e ai pascoli intorno a Malga Ronchetta; il sentiero prosegue poi fino alla Busa del Novegno, un’ampia conca aperta con vista sulla valle e sulle montagne intorno.',
      waterDesc: 'OSM segna un punto di acqua potabile lungo il percorso. Malga Ronchetta e Malga Busa Novegno talvolta servono il pranzo, ma non sempre: porta acqua e una ciotola per il cane.',
      dogNotes: VALLI_DOGS_IT,
      startLabel: 'Il Monumento di Vallortigara (circa 885 m) sulla strada del Passo Xomo, la partenza indicata',
      start: 'Parti dal Monumento di Vallortigara (circa 885 m), sulla strada per il Passo Xomo sopra Valli del Pasubio, la partenza indicata da UM.PASUBIO.',
      sequence: 'Imbocca il sentiero CAI 411 sull’antica mulattiera d’arroccamento e sali nel bosco di faggi e abeti, a tratti con tornanti. Usciti dal bosco si arriva ai pascoli di Malga Ronchetta (circa 1319 m). Prosegui sul CAI 411 fino alla Busa del Novegno (circa 1521 m), un’ampia conca aperta sotto le cime del Novegno, perfetta per una sosta. Torna per la stessa via.',
      switches: 'Sentiero CAI 411 dal Monumento di Vallortigara sull’antica mulattiera; nel bosco di faggi e abeti; fuori dal bosco fino a Malga Ronchetta; avanti fino alla Busa del Novegno; ritorno per la stessa via.',
      hazards: [
        'Gran parte del percorso è un sentiero di montagna (T2 su OSM), ripido ed esposto in alcuni punti: usa scarponi e tieni il cane vicino',
        'D’estate le mucche pascolano intorno a Malga Ronchetta e alla Busa del Novegno: tieni il cane al guinzaglio e lascia spazio alla mandria',
        'Con nebbia o vento forte la visibilità sul Novegno cala in fretta: controlla le previsioni, e dopo abbondanti nevicate non andare oltre la malga, come consiglia l’ente',
      ],
    },
  },
  // ---------------------------------------------------------------- row 60
  {
    id: 'feltre-cai-resistenza',
    oa: 801502923,
    source: CAIBL,
    name: 'Percorso della Resistenza above Croce d’Aune',
    slug: 'percorso-della-resistenza-croce-d-aune',
    gloss: 'a loop on the southern slopes of the Vette Feltrine from the Passo Croce d’Aune, up through the woods past wooden sculptures to the Col dei Cavai, then down by old shepherds’ paths and Resistance trails past ruined casere and an 18th-century stepped barn into the Vallone di Aune, and back on an old mule track',
    pageName: 'Percorso della Resistenza',
    loop: true,
    shape: 'lollipop',
    quote: 'Media · Distanza 7 km · Durata 2:45 h · Salita 590 m · Discesa 590 m · Difficoltà T2',
    area: 'Passo Croce d’Aune – Col dei Cavai – Pra’ de Sora – Vallone di Aune (Sovramonte, Vette Feltrine)',
    km1: 7,
    distance: 7,
    elevation: 590,
    hours: '2.75',
    comment: 'A loop with a short stem, as the board draws it: the first and last 500 m are the same paved lane from the pass (7% of the line each way, a lollipop). Commune: Sovramonte for the whole line (no police or animal regulation with a lead or ban rule found online). Inside the Parco Nazionale Dolomiti Bellunesi (Regolamento, Art. 26 c. 2 c: dogs on a lead, banned only in zone A; the line is in zones B and C on Tavola 20, far from any zone A): lead line. Natura 2000 IT3230083: Veneto measures add no dog rule. Roads: 46 m of the Via Croce d’Aune (secondary) crossed at the pass; lanes 13% (the lane towards the Rifugio Dal Piaz and the concrete road down the Vallone di Aune). Board grade T2; OSM marks about 1.4 km mountain_hiking (T2): caution line. Source: CAI Dolomiti Bellunesi on Outdooractive (Vette Feltrine loops in scope, owner 16 Nov 2026). High point 1,476 m. Photo: none on the line; built with its ORMA route map (owner, 10 Dec 2026).',
    startLabel: 'The Passo Croce d’Aune above Feltre, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Passo Croce d’Aune (about 1,015 m), above Pedavena and Feltre, by the Albergo Ristorante Croce d’Aune, the start CAI Feltre gives.',
      sequence: 'Follow the paved lane north towards the Rifugio Dal Piaz. Past the CAI signs by an old fountain, enter the wood; after about half an hour you reach a viewpoint facing west (CAI sign), where the steeper climb begins on a wide path. At about 1,390 m a wooden frog sculpture stands by a window on the Rifugio Dal Piaz and the western Vette Feltrine. Here start along the Col dei Cavai, heading east on the wide, stony path, then bear left (north) and right again; the ground turns to earth, and after about 5 minutes you reach the highest point (about 1,480 m). Leave CAI path 801 and go left at a white-and-blue waymark on a tree with two orange bands. A short level stretch leads to the ruins of an old farm complex and a Second World War “stol”; then descend, gently at first and more steeply later, through a lovely wood past more ruined houses and casere towards the Vallone di Aune. At about 1,260 m, at Pra’ de Sora (wooden signs), the path becomes a grassy, then gravel road; a few minutes on, on the left, stands an 18th-century stepped barn (about 1,154 m). Join the concrete road down the Vallone towards Aune and follow it down, steep in places, to about 880 m, where wooden signs on the left point to Croce d’Aune. The last 1.5 km, with about 60 m of climb, follow an old mule track through the wood back to the lane, and down the lane you came up to the pass, in about half an hour.',
      switches: 'Paved lane north towards the Rifugio Dal Piaz; into the wood past the old fountain; west-facing viewpoint; wooden frog at about 1,390 m; east along the Col dei Cavai to the high point; left off path 801 at the white-and-blue waymark; ruins and wartime stol; down through the wood to Pra’ de Sora; past the stepped barn; concrete road down the Vallone di Aune; left at about 880 m on the old mule track to the lane, and down it to Croce d’Aune.',
    },
    routeNumbers: 'From the Passo Croce d’Aune, follow the lane north to the CAI signs, path 801 up to the Col dei Cavai, then the white-and-blue waymarked path down to Pra’ de Sora and the Vallone di Aune, and the old mule track back to Croce d’Aune.',
    shapeNote: 'A loop, as CAI Dolomiti Bellunesi draws it: from the Passo Croce d’Aune up over the Col dei Cavai and down through the Vallone di Aune, back on an old mule track; the first and last 500 m are the same paved lane from the pass (7 km, 590 m up and down, 2:45 h).',
    elevationText: 'Official: 7 km loop, 590 m up and down, 2:45 h, T2, between 968 m near Aune and 1,476 m on the Col dei Cavai (CAI Dolomiti Bellunesi on Outdooractive).',
    photo: null,
    photoWanted: 'a photo on the Percorso della Resistenza: the Col dei Cavai path, the ruined casere or the stepped barn',
    shade: 65,
    heat: 'moderate',
    hazards: [
      'OSM marks about 1.4 km as a mountain path (T2), with a steep, stony climb to the Col dei Cavai and a steep concrete road down the Vallone di Aune: wear proper shoes',
      'The first stretch is on the paved lane from the pass, open to cars going up to the Rifugio Dal Piaz: keep your dog on a short lead there',
      'The whole walk is in the Dolomiti Bellunesi National Park: dogs must be on a lead',
    ],
    terrainType: 'Woodland paths, old mule tracks and a short paved and concrete road',
    shadeDesc: 'Mostly in the wood; the Col dei Cavai and the meadows of Pra’ de Sora are open.',
    terrainDesc: 'A technically easy loop of medium effort on the southern slopes of the Vette Feltrine, inside the Dolomiti Bellunesi National Park, on old shepherds’ paths, past the ruins of old casere and along the paths of the local partisan Resistance. Wooden sculptures by local artists line the way, and the descent passes fine examples of “stalle a gradoni”, stepped barns with a distinctive roof, a building type unique in the Italian Alps.',
    waterDesc: 'OSM marks drinking fountains near the pass, among them the old fountain by the CAI signs at the start; the Albergo Ristorante Croce d’Aune is at the start. Carry water and a bowl for your dog on the climb.',
    tips: 'Park at the Passo Croce d’Aune: 7 km round with 590 m of climb, 2 h 45. Look out for the wooden sculptures on the climb and the 18th-century stepped barn below Pra’ de Sora.',
    desc: 'A loop on the southern slopes of the Vette Feltrine from the Passo Croce d’Aune, over the Col dei Cavai and down past ruined casere and an old stepped barn through the Vallone di Aune, with dogs on a lead in the national park. 7 km, about 2 h 45.',
    dogNotes: 'The whole walk is in the Dolomiti Bellunesi National Park, where dogs must be on a lead.',
    sources: [PNDB_RULE, NATIONAL('Comune di Sovramonte'), 'Natura 2000 IT3230083 Dolomiti Feltrine e Bellunesi: Veneto conservation measures (DGR 786/2016, Art. 99) add no dog rule for walkers beyond the national one'],
    links: [{ label: 'Parco Nazionale Dolomiti Bellunesi, Regolamento del Parco (PDF), Art. 26', url: PNDB_REG }],
    line: { km: 7, ascent: 590, time: '2:45' },
    itName: 'Il Percorso della Resistenza sopra Croce d’Aune',
    it: {
      gloss: 'un anello sui versanti meridionali delle Vette Feltrine dal Passo Croce d’Aune, su nel bosco tra sculture in legno fino al Col dei Cavai, poi giù per antichi sentieri di pastori e della Resistenza oltre ruderi di casère e una stalla a gradoni del Settecento fino al Vallone di Aune, e ritorno su un’antica mulattiera',
      desc: 'Un anello sui versanti meridionali delle Vette Feltrine dal Passo Croce d’Aune, oltre il Col dei Cavai e giù tra ruderi di casère e un’antica stalla a gradoni nel Vallone di Aune, con il cane al guinzaglio nel parco nazionale. 7 km, circa 2 h 45.',
      tips: 'Parcheggia al Passo Croce d’Aune: 7 km ad anello con 590 m di dislivello, 2 h 45. Cerca le sculture in legno lungo la salita e la stalla a gradoni del Settecento sotto Pra’ de Sora.',
      terrainType: 'Sentieri nel bosco, antiche mulattiere e un breve tratto di strada asfaltata e in cemento',
      shadeDesc: 'Per lo più nel bosco; il Col dei Cavai e i prati di Pra’ de Sora sono scoperti.',
      terrainDesc: 'Un anello tecnicamente facile e di medio impegno sui versanti meridionali delle Vette Feltrine, all’interno del Parco Nazionale Dolomiti Bellunesi, tra vecchi sentieri di pastori, ruderi di antiche casère e percorsi della Resistenza partigiana locale. Sculture lignee di artisti locali accompagnano il cammino, e la discesa passa accanto a superbi esempi di “stalle a gradoni”, costruzioni dal tetto inconfondibile, un unicum per le Alpi italiane.',
      waterDesc: 'OSM segna fontanelle vicino al passo, tra cui la vecchia fontana presso la segnaletica CAI alla partenza; l’Albergo Ristorante Croce d’Aune è alla partenza. Porta acqua e una ciotola per il cane per la salita.',
      dogNotes: 'Tutto il percorso è nel Parco Nazionale Dolomiti Bellunesi, dove i cani devono stare al guinzaglio.',
      startLabel: 'Il Passo Croce d’Aune sopra Feltre, la partenza indicata',
      start: 'Parti dal Passo Croce d’Aune (circa 1015 m), sopra Pedavena e Feltre, vicino all’Albergo Ristorante Croce d’Aune, la partenza indicata dal CAI di Feltre.',
      sequence: 'Segui verso nord la strada asfaltata in direzione del Rifugio Dal Piaz. Superata la segnaletica CAI vicino a una vecchia fontana, entra nel bosco; dopo circa mezz’ora raggiungi una finestra panoramica verso ovest (segnaletica CAI), dove inizia la parte più impegnativa della salita, su ampio sentiero. A quota 1390 m circa un ranocchio in legno sorveglia la finestra da cui si vedono il Rifugio Dal Piaz e la parte occidentale delle Vette Feltrine. Qui comincia il Col dei Cavai: prosegui verso est sull’ampio sentiero sassoso, poi devia a sinistra (nord) e di nuovo a destra; il fondo diventa terroso e dopo circa 5 minuti raggiungi il punto più alto (circa 1480 m). Lascia il sentiero CAI 801 e prosegui a sinistra, a un segnavia bianco-azzurro su un albero con due fasce arancioni. Un breve tratto pianeggiante porta ai ruderi di un antico complesso e a uno “stol” della Seconda Guerra Mondiale; poi scendi, prima dolcemente e poi più deciso, in un bosco molto suggestivo oltre altri ruderi di case e casère verso il Vallone di Aune. A quota 1260 m circa, a Pra’ de Sora (cartelli in legno), il sentiero diventa una strada, prima erbosa e poi sterrata; dopo pochi minuti, a sinistra, compare una stalla a gradoni del Settecento (circa 1154 m). Immettiti nella strada di cemento che scende verso Aune lungo il Vallone e seguila in discesa, a tratti ripida, fino a quota 880 m circa, dove a sinistra cartelli in legno indicano Croce d’Aune. L’ultimo chilometro e mezzo, con circa 60 m di salita, segue un’antica “strada da musse” nel bosco fino alla strada asfaltata, e per la strada dell’andata riporta al passo in circa mezz’ora.',
      switches: 'Strada asfaltata verso nord in direzione del Rifugio Dal Piaz; nel bosco oltre la vecchia fontana; finestra panoramica verso ovest; ranocchio in legno a quota 1390 m circa; verso est lungo il Col dei Cavai fino al punto più alto; a sinistra lasciando il sentiero 801 al segnavia bianco-azzurro; ruderi e stol di guerra; giù nel bosco fino a Pra’ de Sora; oltre la stalla a gradoni; strada di cemento giù per il Vallone di Aune; a sinistra a quota 880 m circa sull’antica mulattiera fino alla strada asfaltata, e giù fino a Croce d’Aune.',
      hazards: [
        'OSM segna circa 1,4 km come sentiero di montagna (T2), con una salita ripida e sassosa al Col dei Cavai e una ripida strada di cemento in discesa nel Vallone di Aune: porta scarpe adatte',
        'Il primo tratto è sulla strada asfaltata dal passo, aperta alle auto che salgono verso il Rifugio Dal Piaz: lì tieni il cane al guinzaglio corto',
        'Tutto il percorso è nel Parco Nazionale Dolomiti Bellunesi: i cani devono stare al guinzaglio',
      ],
    },
  },
  // ---------------------------------------------------------------- row 39
  {
    id: 'feltre-castelli-perduti',
    page: 'https://www.dolomitipark.it/visitare-il-parco/itinerari/a-piedi/due-passi-alle-porte-del-parco/il-sentiero-dei-castelli-perduti/',
    source: PARK,
    name: 'Sentiero dei castelli perduti at Roncoi',
    slug: 'sentiero-dei-castelli-perduti-roncoi',
    gloss: 'a loop at the gates of the Dolomiti Bellunesi National Park around the hamlets of Roncoi, at the foot of Monte Pizzocco, on forest tracks and quiet lanes across a glacial terrace where four-thousand-year-old fortifications, Roman ways and old watchtowers lie hidden in the woods',
    pageName: 'Il sentiero dei castelli perduti',
    loop: true,
    quote: 'Partenza e arrivo: Località Case Balest – Roncoi di Dentro · Tempo di percorrenza 2 h · Difficoltà T – Turistico · Lunghezza 6 km · Dislivello 250 m · Quota minima 640 m · Quota massima 850 m · Periodo consigliato: da marzo a ottobre',
    area: 'Case Balest – Roncoi di Fuori – Roncoi di Dentro (San Gregorio nelle Alpi, Monte Pizzocco)',
    km1: 6,
    distance: 5.9,
    elevation: 250,
    hours: '2',
    comment: 'A loop, as the park’s own line (KML) runs, drawn on OSM with the park’s ~20 m side trip to an information panel at km 4.3 left off (owner, 5 Nov 2026). Commune: San Gregorio nelle Alpi for the whole line (Regolamento comunale per il benessere degli animali 2023, Art. 22: lead in all public areas): lead line. Outside the national park and Natura 2000 (one of the park’s “Due passi alle porte del Parco” walks). Roads: no tertiary or bigger road; quiet village lanes about 38% (Roncoi di Fuori and the Strada comunale di Roncoi di Dentro), forest tracks 56%: mostly woods. Park grade T (Turistico); OSM tags no T2. Figures from the park (6 km, 250 m, 2 h); directions written from the park’s line and OSM, as the page gives none (owner, 5 Nov 2026). Season March–October as the park gives it. High point 850 m. Photo: none on Commons or Mapillary near the loop; built with its ORMA route map (owner, 10 Dec 2026).',
    startLabel: 'Case Balest at Roncoi di Dentro, above San Gregorio nelle Alpi, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Case Balest, Roncoi di Dentro, above San Gregorio nelle Alpi: from San Gregorio follow the signs for Roncoi di Dentro, as the park describes.',
      sequence: 'From Case Balest follow the dirt track east through the wood for about 1.4 km to a fountain. Take the lanes down to Roncoi di Fuori, with the Ligont camper area, its fountains and the park’s board “Alle pendici del Monte Pizzocco” (about km 3.4). Follow the Strada comunale di Roncoi di Dentro to Roer and Fontanelle, with another fountain (about km 4.0), then path 851 past a wayside shrine (about km 4.4), and the forest tracks north-east back to Case Balest.',
      switches: 'Dirt track east from Case Balest to a fountain; lanes down to Roncoi di Fuori and the Ligont camper area; Strada comunale di Roncoi di Dentro to Roer and Fontanelle; path 851 past a wayside shrine; forest tracks north-east back to Case Balest.',
    },
    routeNumbers: 'From Case Balest, follow the forest track east, the lanes down to Roncoi di Fuori, the Strada comunale di Roncoi di Dentro to Fontanelle, path 851 and the forest tracks back to Case Balest.',
    shapeNote: 'A loop, as the Dolomiti Bellunesi National Park draws it: from Case Balest round the hamlets of Roncoi and back (6 km, 250 m, 2 h). The park’s line also makes a ~20 m side trip to an information panel off the path, which is not drawn.',
    elevationText: 'Official: 6 km loop, 250 m of climb, 2 h, grade T (Turistico), between 640 m and 850 m (Parco Nazionale Dolomiti Bellunesi).',
    photo: null,
    photoWanted: 'a photo on the Sentiero dei castelli perduti: the forest track or the hamlets of Roncoi under Monte Pizzocco',
    shade: 60,
    heat: 'moderate',
    hazards: [
      'Over a third of the loop is on quiet village lanes in Roncoi: keep your dog on a short lead there',
    ],
    terrainType: 'Forest tracks and quiet village lanes',
    shadeDesc: 'Mostly in the wood on the forest tracks; the lanes through the hamlets are open.',
    terrainDesc: 'A walk at the gates of the national park, round the hamlets of Roncoi at the foot of Monte Pizzocco. It runs on a glacial terrace formed about 16,000 years ago, when the Piave glacier was melting and its water left debris between the valley side and the retreating ice. Prehistoric fortifications four thousand years old, ways used by the Romans and old watchtowers lie here, in places now deep in the woods where archaeologists have found very old traces of people.',
    waterDesc: 'OSM marks several drinking fountains on the line: on the forest track, at Roncoi di Fuori and at Fontanelle.',
    tips: 'Start at Case Balest, Roncoi di Dentro: 6 km round with 250 m of climb, about 2 h, from March to October as the park suggests. Bring bags: San Gregorio asks you to pick up after your dog.',
    desc: 'A loop at the gates of the Dolomiti Bellunesi park round the hamlets of Roncoi, at the foot of Monte Pizzocco, on forest tracks and quiet lanes past the sites of prehistoric fortifications and old watchtowers. 6 km, about 2 h.',
    dogNotes: 'Keep your dog on a lead: San Gregorio nelle Alpi’s animal regulation requires one in all public areas, and asks you to pick up after your dog.',
    sources: [SANGREGORIO_RULE, 'Outside the Parco Nazionale Dolomiti Bellunesi and any Natura 2000 site (a “Due passi alle porte del Parco” walk)'],
    links: [{ label: 'Comune di San Gregorio nelle Alpi, Regolamento comunale per il benessere degli animali (PDF), Art. 22', url: SANGREGORIO_REG }],
    line: { km: 6, ascent: 250, time: '2:00', guide: 'https://www.dolomitipark.it/wp-content/uploads/2021/03/castelli.kml', guidefile: 'holds-veneto-1/castelli-perduti.gpx' },
    season: { months: [3, 4, 5, 6, 7, 8, 9, 10], source: { label: 'Parco Nazionale Dolomiti Bellunesi, Il sentiero dei castelli perduti: periodo consigliato da marzo a ottobre', url: 'https://www.dolomitipark.it/visitare-il-parco/itinerari/a-piedi/due-passi-alle-porte-del-parco/il-sentiero-dei-castelli-perduti/', accessedAt: '2026-12-10' } },
    itName: 'Il sentiero dei castelli perduti a Roncoi',
    it: {
      gloss: 'un anello alle porte del Parco Nazionale Dolomiti Bellunesi attorno ai nuclei di Roncoi, ai piedi del Monte Pizzocco, su strade forestali e tranquille strade di paese, su un terrazzo glaciale dove fortificazioni di quattromila anni, vie romane e antiche torri di guardia si nascondono nel bosco',
      desc: 'Un anello alle porte del Parco delle Dolomiti Bellunesi attorno ai nuclei di Roncoi, ai piedi del Monte Pizzocco, su strade forestali e tranquille strade di paese tra i luoghi di fortificazioni preistoriche e antiche torri di guardia. 6 km, circa 2 h.',
      tips: 'Parti da Case Balest, Roncoi di Dentro: 6 km ad anello con 250 m di dislivello, circa 2 h, da marzo a ottobre come suggerisce il parco. Porta i sacchetti: San Gregorio chiede di raccogliere le deiezioni del cane.',
      terrainType: 'Strade forestali e tranquille strade di paese',
      shadeDesc: 'Per lo più nel bosco sulle strade forestali; le strade tra i nuclei sono scoperte.',
      terrainDesc: 'Una passeggiata alle porte del parco nazionale, attorno al nucleo di Roncoi ai piedi del monte Pizzocco. Si svolge su un terrazzo glaciale formatosi circa 16.000 anni fa, quando il ghiacciaio della valle del Piave si stava sciogliendo e l’acqua accumulava detriti tra il fianco della valle e la lingua glaciale in ritiro. Qui si trovano fortificazioni preistoriche vecchie di quattromila anni, percorsi usati dai romani e antiche torri di guardia, in luoghi oggi immersi nel bosco dove gli archeologi hanno trovato antichissime tracce della presenza umana.',
      waterDesc: 'OSM segna diverse fontanelle lungo il percorso: sulla strada forestale, a Roncoi di Fuori e a Fontanelle.',
      dogNotes: 'Tieni il cane al guinzaglio: il regolamento sugli animali di San Gregorio nelle Alpi lo richiede in tutte le aree pubbliche, e chiede di raccogliere le deiezioni.',
      startLabel: 'Case Balest a Roncoi di Dentro, sopra San Gregorio nelle Alpi, la partenza indicata',
      start: 'Parti da Case Balest, Roncoi di Dentro, sopra San Gregorio nelle Alpi: da San Gregorio segui le indicazioni per la località Roncoi di Dentro, come indica il parco.',
      sequence: 'Da Case Balest segui la strada sterrata verso est nel bosco per circa 1,4 km fino a una fontana. Prendi le strade che scendono a Roncoi di Fuori, con l’area camper Ligont, le sue fontane e il pannello del parco “Alle pendici del Monte Pizzocco” (circa al km 3,4). Segui la Strada comunale di Roncoi di Dentro fino a Roer e Fontanelle, con un’altra fontana (circa al km 4,0), poi il sentiero 851 oltre un capitello (circa al km 4,4) e le strade forestali verso nord-est fino a Case Balest.',
      switches: 'Strada sterrata verso est da Case Balest fino a una fontana; strade in discesa fino a Roncoi di Fuori e all’area camper Ligont; Strada comunale di Roncoi di Dentro fino a Roer e Fontanelle; sentiero 851 oltre un capitello; strade forestali verso nord-est fino a Case Balest.',
      hazards: [
        'Più di un terzo dell’anello è su tranquille strade di paese a Roncoi: lì tieni il cane al guinzaglio corto',
      ],
    },
  },
];

const label = w => (w.oa
  ? {
    pageLabel: x => `${w.source.name}, “${x.pageName}” (Outdooractive tour ${x.oa}, with figures, directions and line)`,
    guideLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive, route description)`,
    linkLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive)`,
  }
  : {
    pageLabel: x => `Parco Nazionale Dolomiti Bellunesi, “${x.pageName}” (the park’s walk page, with figures, and its KML line)`,
    guideLabel: x => `Parco Nazionale Dolomiti Bellunesi, ${x.pageName} (the park’s line, directions written from it and OSM)`,
    linkLabel: x => `Parco Nazionale Dolomiti Bellunesi, ${x.pageName}`,
  });

for (const w of walks) {
  if (w.oa) w.page = OA(w.oa);
  w.source = { ...w.source, ...label(w) };
}

module.exports = {
  batch: 'Photo-held walks, holds-veneto-1 (Vicenza prealps and Feltre walks with their route map)',
  at: '2026-12-10T21:00:00.000Z',
  source: { ...UMP, header: () => 'Photo-held walks, holds-veneto-1: UM.PASUBIO, CAI Dolomiti Bellunesi and Dolomiti Bellunesi park walks, built with their route map' },
  countNote: 'with 6 photo-held Veneto walks built with their route map (holds-veneto-1): four UM.PASUBIO paths in the Vicenza prealps and two walks above Feltre.',
  walks,
};

// Trentino batch 7 (outside the Dolomites box), from the 2 December 2026 screens of Outdooractive tours published by
// Trentino boards: Madonna di Campiglio APT (Val di Fumo, 1,600–2,000 m band), APT Trento (Sentiero degli Aquiloni) and
// Visit Paganella (Giro dei Ponti), both from the ≤800 m band. The two low walks are winter walks: they keep the
// winter mix at 30% (86 of 290 before this batch). Caldenave, Monte Casale and Malga Gelo are ready and wait for batch 8,
// to be paired with more winter walks.
// 1,600–2,000 m band: 55 tours screened, 23 drawn clean. Held at build: Malga Campo – Bocca del Creer (SP3 530 m),
// Malga Cagnon (paved 97%), Alta Val Calamento (paved 62%), Rifugio Maddalene (paved 64%), Lupa del Lagorai (SP11 660 m),
// Bersntol Ring (paved 70%), Forra del Lupo (slippery steep slope below the fort, by the board’s own warning).
// Owner call: the Lago di Tret loop (9528778) and lollipop (17081610) cross the Felixer Weiher, where Senale-San Felice
// bans dogs from marked zones 1 June–30 September (dog regulation 2013, amended 2023 and 2024, Art. 8 c.3–4).
// ≤800 m band: 17 more drawn, 8 clean. Held: Giro delle 4 frazioni (SP18dir 490 m), Tracce del passato (lanes 52%),
// Fungo di Albaredo (no directions on the page), Castagneti Brentonico (paved 92%).
// Photo-only holds go to the backoffice sheet: Val Danerba (66425714), Val Manez (805632477), Van Spitz – Kaserbissn
// (805471844), Polsa – Monte Vignola (810352211), Baita della Pace (59963625), Rifugio Trivena (2804925), Il bosco che
// parla (805294034), Lago dei Aseni (59948987), Vetriolo – Malga Masi (811036754), Orme dei dinosauri panoramico
// (811745904), Luoghi del Silenzio Torrente Centa (810854634) and Punto panoramico Zambel (804940514) have no photo on the
// line; Rifugio Graziani – Malga Campo (29433606) and Cengialto (811682969) have only car-park or road frames.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const TRENTO = {
  name: 'APT Trento',
  publisher: 'APT Trento, Monte Bondone, Valle dei Laghi (on Outdooractive)',
  operator: 'Azienda per il Turismo Trento, Monte Bondone, Valle dei Laghi',
  authority: 'Azienda per il Turismo Trento, Monte Bondone, Valle dei Laghi',
  portal: 'APT Trento on Outdooractive',
};
const PAGANELLA = {
  name: 'Visit Paganella',
  publisher: 'Visit Paganella (on Outdooractive)',
  operator: 'Visit Paganella',
  authority: 'Visit Paganella',
  portal: 'Visit Paganella on Outdooractive',
};
const CAMPIGLIO = {
  name: 'Madonna di Campiglio APT',
  publisher: 'Madonna di Campiglio Azienda per il Turismo (on Outdooractive)',
  operator: 'Madonna di Campiglio Azienda per il Turismo',
  authority: 'Madonna di Campiglio Azienda per il Turismo',
  portal: 'Madonna di Campiglio APT on Outdooractive',
};

const TRENTO_REG = 'https://www.comune.trento.it/content/download/2668/43686/file/A12_Regolamento_di_Polizia_urbana.pdf';
const MEZZOCORONA_REG = 'https://www.comune.mezzocorona.tn.it/content/download/1202/23823/file/regolamento+polizia+rurale.pdf';
const PNAB_NORME = 'https://www.pnab.it/getFile?type=allegato&id=2464&code=e2d7b13498a021db381eaf04ded24d58';
const PNAB_FAUNA = 'https://www.pnab.it/it/ente/regolamento-fauna';
const BYSA3 = { platform: 'commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `trentino-7/img/${file}` });

const walks = [
  {
    id: 'malga-bissina-val-di-fumo',
    oa: 2808334,
    source: CAMPIGLIO,
    name: 'Val di Fumo: from the Malga Bissina dam to the Rifugio Val di Fumo',
    slug: 'val-di-fumo-malga-bissina-rifugio',
    gloss: 'a level gravel road along the Lago di Malga Bissina and a path beside the young Chiese river up the Val di Fumo to the Rifugio Val di Fumo, below the Carè Alto in the Adamello, and back the same way',
    pageName: 'Trekking in val di Fumo: diga di Malga Bissina - Rifugio Val di Fumo',
    loop: false,
    quote: 'Distanza 12,0 km · Durata 3:45 h · Salita 160 m · Discesa 160 m · Difficoltà Media · “Si ritorna lungo il tragitto di andata”',
    area: 'Malga Bissina – Val di Fumo (Valdaone, Adamello)',
    km1: 12,
    distance: 12,
    elevation: 160,
    hours: '3.75',
    comment: 'There and back the same way: the board’s own line goes to the Rifugio Val di Fumo and back, and its 12.0 km already includes the return (“Si ritorna lungo il tragitto di andata”; no doubling). The page also offers the path on the other bank of the Chiese for the return: not built. Park: Parco Naturale Adamello Brenta (Norme di attuazione del Piano del Parco, Art. 28 c.6 c: dogs always on a lead anywhere in the park); Natura 2000 ZSC IT3120175 Adamello and ZPS IT3120158 Adamello Presanella. Commune: Valdaone (no regulation of its own online; the former Comune di Daone’s 2001 animal regulation, Art. 9, asks for a lead only in the village). Roads: none on the line (the service road along the lake is a gravel track; one 110 m stretch of the dam road at the start; lanes 0%). Grade Media; OSM marks about 2 km of path mountain_hiking (T2): caution line. High point 1,885 m: not a winter walk.',
    startLabel: 'The car park above the Malga Bissina dam, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Daone in the Valli Giudicarie drive up the Val di Daone to the car park (1,800 m) above the Malga Bissina dam.',
      sequence: 'From the car park walk down to the first hairpin of the access road and turn left at the SAT 240 sign on a path that cuts a corner. It drops to the road from the dam turning area to the Malga Breguzzo. Follow this long road beside the big Lago di Malga Bissina: it is almost level to the end of the lake, with a gentle climb just before the Malga Breguzzo (1,826 m). From the malga take the path on the left, which follows the Chiese river up the valley, up and down and on the level, to the foot of the Rifugio Val di Fumo, visible from halfway. A last short climb leads to the hut at 1,887 m. Come back the same way.',
      switches: 'The SAT 240 path from the first hairpin below the car park; the road beside the Lago di Malga Bissina; the Malga Breguzzo; the path along the Chiese; the short climb to the Rifugio Val di Fumo; back the same way.',
    },
    routeNumbers: 'SAT 240 from the Malga Bissina car park along the lake to the Malga Breguzzo and up the Val di Fumo beside the Chiese to the Rifugio Val di Fumo, and back the same way.',
    shapeNote: 'There and back on the same way, as Madonna di Campiglio APT draws it: along the lake and up the valley to the Rifugio Val di Fumo and back (12.0 km in all, 3:45 h).',
    elevationText: 'Official: 12.0 km there and back, 160 m up and down, 3:45 h, Media, between 1,798 m and 1,885 m (Madonna di Campiglio APT on Outdooractive).',
    photo: {
      ...BYSA4, ...img('trentino-2808334.jpg'),
      file: 'Val di Fumo. Sullo sfondo il Carè Alto 01.jpg',
      creator: 'NadiaZig',
      date: '16 June 2018',
      distance: 16,
      credit: 'The Val di Fumo meadows below the Carè Alto, beside the path',
      alt: 'A walker lies in a wide green meadow in a flat valley floor with conifers, below a snowy rock peak and glaciers',
    },
    shade: 30,
    heat: 'low',
    hazards: [
      'Madonna di Campiglio APT grades the walk Media, and parts of the path up the valley are a mountain path (T2): wear proper shoes and take it slowly with your dog',
      'The path follows the Chiese, a cold, fast mountain river: keep your dog on its lead and out of the water',
    ],
    terrainType: 'Gravel road beside the lake and valley path',
    shadeDesc: 'Mostly open: the lakeside road and the valley floor have few trees; short wooded stretches on the path.',
    terrainDesc: 'A high-level walk in the Adamello part of the Parco Naturale Adamello Brenta. A nearly level gravel road follows the whole length of the big Lago di Malga Bissina, then a path climbs gently up the Val di Fumo beside the young Chiese river, through meadows and sparse larches, to the Rifugio Val di Fumo. The snowy Carè Alto and the Adamello glaciers close the valley.',
    waterDesc: 'The Chiese runs beside the path up the Val di Fumo, with a waterfall near the Malga Breguzzo; OSM maps no drinking fountain. The Rifugio Val di Fumo is the place to stop. Bring water and a bowl for your dog, and keep it out of the fast water.',
    tips: 'Park above the Malga Bissina dam: 12 km there and back with 160 m of climb, about 3 h 45. The road to Malga Bissina and the Rifugio Val di Fumo are open in summer only; check before you go. The lakeside road is long and open: avoid the hottest hours.',
    desc: 'A high valley walk in the Adamello Brenta park from the Malga Bissina dam along the lake and up the Val di Fumo beside the Chiese to the Rifugio Val di Fumo, and back the same way. 12 km, about 3 h 45.',
    dogNotes: 'Keep your dog on a lead all the way: the Parco Naturale Adamello Brenta requires dogs on a lead at all times anywhere in the park.',
    sources: ['Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (Variante 2018, Giunta provinciale deliberation 2029 of 13 December 2019), Art. 28 c.6 c: dogs must always be kept on a lead in the park', 'Comune di Valdaone: no police or animal regulation is published online; the former Comune di Daone’s Regolamento per la detenzione e circolazione di animali (DCC 29 of 10 May 2001), Art. 9, asks for a lead only in the village'],
    links: [
      { label: 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (PDF), Art. 28', url: PNAB_NORME },
      { label: 'Parco Naturale Adamello Brenta, rules on wildlife and dogs', url: PNAB_FAUNA },
    ],
    line: { km: 12, ascent: 160, time: '3:45', thereAndBack: false },
    itName: 'Val di Fumo: dalla diga di Malga Bissina al Rifugio Val di Fumo',
    it: {
      more: { 'Fiume Chiese': 'Fiume Chiese' },
      gloss: 'una strada sterrata pianeggiante lungo il Lago di Malga Bissina e un sentiero accanto al giovane fiume Chiese su per la Val di Fumo fino al Rifugio Val di Fumo, sotto il Carè Alto nell’Adamello, e ritorno per la stessa via',
      desc: 'Una passeggiata d’alta valle nel Parco Adamello Brenta dalla diga di Malga Bissina lungo il lago e su per la Val di Fumo accanto al Chiese fino al Rifugio Val di Fumo, e ritorno per la stessa via. 12 km, circa 3 h 45.',
      tips: 'Parcheggia sopra la diga di Malga Bissina: 12 km tra andata e ritorno con 160 m di dislivello, circa 3 h 45. La strada per Malga Bissina e il Rifugio Val di Fumo sono aperti solo d’estate; controlla prima di partire. La strada lungo il lago è lunga e scoperta: evita le ore più calde.',
      terrainType: 'Strada sterrata lungo il lago e sentiero di valle',
      shadeDesc: 'Per lo più scoperto: la strada lungo il lago e il fondovalle hanno pochi alberi; brevi tratti nel bosco sul sentiero.',
      terrainDesc: 'Una passeggiata d’alta quota nella parte dell’Adamello del Parco Naturale Adamello Brenta. Una strada sterrata quasi pianeggiante segue per intero il grande Lago di Malga Bissina, poi un sentiero sale dolcemente in Val di Fumo accanto al giovane fiume Chiese, tra prati e radi larici, fino al Rifugio Val di Fumo. Il Carè Alto innevato e i ghiacciai dell’Adamello chiudono la valle.',
      waterDesc: 'Il Chiese scorre accanto al sentiero in Val di Fumo, con una cascata vicino a Malga Breguzzo; OSM non segna fontanelle. Il Rifugio Val di Fumo è il punto di sosta. Porta acqua e una ciotola per il cane, e tienilo lontano dall’acqua veloce.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: il Parco Naturale Adamello Brenta impone di tenere sempre i cani al guinzaglio in tutto il territorio del Parco.',
      startLabel: 'Il parcheggio sopra la diga di Malga Bissina, la partenza ufficiale',
      alt: 'Un escursionista sdraiato in un ampio prato verde sul fondovalle con conifere, sotto una cima rocciosa innevata e ghiacciai',
      credit: 'I prati della Val di Fumo sotto il Carè Alto, accanto al sentiero',
      start: 'Da Daone nelle Valli Giudicarie sali in auto la Val di Daone fino al parcheggio (1800 m) sopra la diga di Malga Bissina.',
      sequence: 'Dal parcheggio scendi al primo tornante della stradina di accesso e piega a sinistra al cartello SAT 240 su un sentiero che taglia un tratto di percorso. Arrivi sulla strada che dall’area di manovra presso la diga porta a Malga Breguzzo. Percorri per intero questo lungo tratto di strada lungo il grande lago di Malga Bissina: è praticamente pianeggiante fino al termine del lago, con una leggera salita poco prima di Malga Breguzzo (1826 m). Dalla malga prendi il sentiero di sinistra, che costeggia il fiume Chiese in saliscendi e tratti pianeggianti fino ai piedi del rifugio, visibile già da metà percorso. Un ultimo strappo in salita porta al Rifugio Val di Fumo (1887 m). Torna lungo il tragitto di andata.',
      switches: 'Il sentiero SAT 240 dal primo tornante sotto il parcheggio; la strada lungo il lago di Malga Bissina; Malga Breguzzo; il sentiero lungo il Chiese; lo strappo finale al Rifugio Val di Fumo; ritorno per la stessa via.',
      hazards: [
        'L’APT Madonna di Campiglio classifica il percorso Media, e parte del sentiero in valle è sentiero di montagna (T2): porta scarpe adatte e procedi con calma insieme al cane',
        'Il sentiero segue il Chiese, un torrente di montagna freddo e veloce: tieni il cane al guinzaglio e fuori dall’acqua',
      ],
    },
  },
  {
    id: 'trento-sentiero-degli-aquiloni',
    oa: 16852678,
    source: TRENTO,
    name: 'Sentiero degli Aquiloni from San Rocco to the Rifugio Bindesi',
    slug: 'sentiero-degli-aquiloni-bindesi-trento',
    gloss: 'a lane from San Rocco di Villazzano above Trento and then the Sentiero degli Aquiloni, a path built for blind and partially sighted walkers with a wooden handrail and tactile signs, up through the woods to the Rifugio Bindesi, and back the same way',
    pageName: 'Sentiero degli Aquiloni',
    loop: false,
    quote: 'Distanza 4,9 km · Durata 2:00 h · Salita 280 m · Discesa 280 m · Difficoltà Facile · “impegnativo a causa di pendenze che variano dal 8% al 39,5%”',
    area: 'San Rocco di Villazzano – Rifugio Bindesi (Trento)',
    km1: 4.9,
    distance: 4.9,
    elevation: 280,
    hours: '2',
    comment: 'There and back the same way: the board’s own line goes up to the Rifugio Bindesi and back, and its 4.9 km and 280 m up and down already include the return (the drawn line is 97% walked twice; no doubling). Commune: Trento (Regolamento di polizia urbana, Art. 42 c.1 b: dogs on a lead along streets and places open to the public, at most 1.5 m in urban areas and places open to the public). No park, reserve or Natura 2000 site on the line. Roads: Via Torricelle and Via San Rocco, quiet village lanes, for about 0.6 km at each end (lanes 26%); no main road. Grade Facile; the page warns that the slopes reach 39.5% with steps: hazard line. OSM tags no mountain path. High point 621 m: a winter walk.',
    startLabel: 'Piazza San Rocco at Villazzano, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Piazza San Rocco at San Rocco di Villazzano, on the hillside south-east of Trento.',
      sequence: 'Walk up Via Torricelle, a quiet lane, to Villa Torricelle. Opposite the villa turn right onto the Sentiero degli Aquiloni (SAT 412, route 11). After the first 100 m on a dirt track, turn left onto the path, which climbs at 20% with a wooden handrail on the right. Wooden boards across the path mark the tactile information panels. It climbs on stone paving and dirt, steep in places, to the Armonia clearing, where a variant joins; carry on towards the hut. Steps and ramps lead to a panoramic terrace, then the path goes gently up and down to a picnic park and on to the Rifugio Bindesi. Come back the same way.',
      switches: 'Up Via Torricelle from Piazza San Rocco; right onto the Sentiero degli Aquiloni opposite Villa Torricelle; left off the track onto the path with the handrail; the Armonia clearing; the steps and the panoramic terrace; the picnic park and the Rifugio Bindesi; back the same way.',
    },
    routeNumbers: 'From Piazza San Rocco, Via Torricelle and the Sentiero degli Aquiloni (SAT 412, route 11) up to the Rifugio Bindesi, and back the same way.',
    shapeNote: 'There and back on the same way, as APT Trento draws it: up to the Rifugio Bindesi and back (4.9 km in all, 2:00 h).',
    elevationText: 'Official: 4.9 km there and back, 280 m up and down, 2:00 h, Facile (APT Trento on Outdooractive). High point 621 m.',
    photo: {
      ...BYSA3, ...img('trentino-16852678.jpg'),
      file: 'Trento-Pino Prati refuge from northeast.jpg',
      creator: 'Matteo Ianeselli',
      date: '12 September 2009',
      distance: 24,
      credit: 'The Rifugio Bindesi “Pino Prati”, at the top of the walk',
      alt: 'A low white hut with brown window frames and a wooden balcony with flower boxes stands at the end of a cobbled drive, among trees',
    },
    shade: 50,
    heat: 'moderate',
    hazards: [
      'APT Trento warns that the path is demanding for its gradients, from 8% to 39.5%, with flights of steps: take it slowly with your dog, especially on the way down',
      'The first and last 600 m are on Via Torricelle, a narrow village lane with some cars: keep your dog on a short lead there',
    ],
    terrainType: 'Village lane, then a built path with steps and handrail',
    shadeDesc: 'Woods on much of the climb; the lane, the terrace and the picnic park are open.',
    terrainDesc: 'A short climb from the hillside above Trento to the Rifugio Bindesi. The Sentiero degli Aquiloni was built for blind and partially sighted walkers, with a wooden handrail, tactile paving and information panels, steep ramps and steps on dirt and porphyry paving. It reaches a panoramic terrace over the city and the Adige valley and a picnic park by the hut.',
    waterDesc: 'There are fountains in Piazza San Rocco at the start; OSM maps no water on the path. The Rifugio Bindesi is the place to stop. Bring water and a bowl for your dog.',
    tips: 'Start in Piazza San Rocco at Villazzano: 4.9 km there and back with 280 m of climb, about 2 h. A good winter walk: the path stays low and catches the sun. The Rifugio Bindesi has its own opening days; check them out of season.',
    desc: 'A short climb from San Rocco di Villazzano above Trento on the Sentiero degli Aquiloni, a path built for blind walkers, to the Rifugio Bindesi and its view over the city, and back the same way. 4.9 km, about 2 h.',
    dogNotes: 'Keep your dog on a lead: Trento’s police regulation requires one along streets and in places open to the public, at most 1.5 m in urban areas.',
    sources: ['Comune di Trento, Regolamento di polizia urbana, Art. 42 “Cani”, c. 1 b: dogs are led on a lead along streets and other places that are public or open to the public; in urban areas and places open to the public the lead is at most 1.5 m', 'No park, reserve or Natura 2000 site on the line'],
    links: [{ label: 'Comune di Trento, Regolamento di polizia urbana (PDF), Art. 42', url: TRENTO_REG }],
    line: { km: 4.9, ascent: 280, time: '2:00', thereAndBack: false },
    itName: 'Sentiero degli Aquiloni da San Rocco al Rifugio Bindesi',
    it: {
      more: { 'Rio San Rocco': 'Rio San Rocco' },
      gloss: 'una stradina da San Rocco di Villazzano sopra Trento e poi il Sentiero degli Aquiloni, un sentiero pensato per persone non vedenti e ipovedenti con corrimano in legno e tabelle tattili, su nel bosco fino al Rifugio Bindesi, e ritorno per la stessa via',
      desc: 'Una breve salita da San Rocco di Villazzano sopra Trento lungo il Sentiero degli Aquiloni, pensato per persone non vedenti, fino al Rifugio Bindesi e alla sua vista sulla città, e ritorno per la stessa via. 4,9 km, circa 2 h.',
      tips: 'Parti da piazza San Rocco a Villazzano: 4,9 km tra andata e ritorno con 280 m di dislivello, circa 2 h. Una buona passeggiata d’inverno: il sentiero resta basso e prende il sole. Il Rifugio Bindesi ha i suoi giorni di apertura; fuori stagione controllali.',
      terrainType: 'Stradina di paese, poi un sentiero attrezzato con gradini e corrimano',
      shadeDesc: 'Bosco su buona parte della salita; la stradina, la terrazza e il parco sono scoperti.',
      terrainDesc: 'Una breve salita dalla collina sopra Trento al Rifugio Bindesi. Il Sentiero degli Aquiloni è stato realizzato per persone con difficoltà visive, con corrimano in legno, pavimentazioni tattili e tabelle informative, rampe ripide e gradini su fondo sterrato e lastricato in porfido. Raggiunge una terrazza panoramica sulla città e sulla valle dell’Adige e un parco attrezzato per picnic vicino al rifugio.',
      waterDesc: 'In piazza San Rocco, alla partenza, ci sono fontanelle; OSM non segna acqua lungo il sentiero. Il Rifugio Bindesi è il punto di sosta. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio: il regolamento di polizia urbana di Trento lo richiede lungo le vie e nei luoghi aperti al pubblico, lungo al massimo 1,5 m nelle aree urbane.',
      startLabel: 'Piazza San Rocco a Villazzano, la partenza ufficiale',
      alt: 'Una bassa baita bianca con finestre marroni e un balcone di legno con fioriere, in fondo a un vialetto acciottolato tra gli alberi',
      credit: 'Il Rifugio Bindesi “Pino Prati”, in cima al percorso',
      start: 'Parti da piazza San Rocco a San Rocco di Villazzano, sulla collina a sud-est di Trento.',
      sequence: 'Prosegui per 1 km su strada asfaltata lungo via Torricelle fino all’omonima villa. Di fronte alla villa gira subito a destra sul Sentiero degli Aquiloni (SAT 412, percorso 11). Dopo i primi 100 metri su strada sterrata, gira a sinistra e imbocca il sentiero che sale con una pendenza del 20%, con il corrimano in legno sul lato destro. Assi trasversali in legno segnalano le tabelle tattili informative. Sali su lastricato e sterrato, ripido in alcuni tratti, fino al pianoro “Armonia”, dove si incrocia una variante, e prosegui verso il rifugio. Gradini e rampe portano a una terrazza panoramica, poi il sentiero prosegue in saliscendi fino a un parco con piazzole per picnic e al Rifugio Bindesi. Torna per la stessa via.',
      switches: 'Su per via Torricelle da piazza San Rocco; a destra sul Sentiero degli Aquiloni di fronte a Villa Torricelle; a sinistra dalla sterrata sul sentiero con il corrimano; il pianoro Armonia; i gradini e la terrazza panoramica; il parco e il Rifugio Bindesi; ritorno per la stessa via.',
      hazards: [
        'L’APT Trento avverte che il sentiero è impegnativo per le pendenze, dall’8% al 39,5%, con rampe di gradini: procedi con calma insieme al cane, soprattutto in discesa',
        'Il primo e l’ultimo tratto di 600 m sono su via Torricelle, una stretta stradina di paese con qualche auto: tieni il cane al guinzaglio corto',
      ],
    },
  },
  {
    id: 'mezzolombardo-giro-dei-ponti',
    oa: 806441657,
    source: PAGANELLA,
    name: 'Giro dei Ponti along the Noce',
    slug: 'giro-dei-ponti-noce-mezzolombardo',
    gloss: 'a flat paved loop along both banks of the Noce river between Mezzolombardo and Mezzocorona, from the Ponte della Fosina to the Ponte della Retta and back up the other bank, below the cliffs of the Piana Rotaliana',
    pageName: 'Giro dei Ponti',
    loop: true,
    quote: 'Distanza 3,0 km · Durata 0:45 h · Salita 10 m · Discesa 11 m · Difficoltà Facile · “Percorso ad anello pianeggiante e interamente pavimentato”',
    area: 'Ponte della Fosina – Ponte della Retta (Piana Rotaliana)',
    km1: 3,
    distance: 3,
    elevation: 10,
    hours: '0.75',
    comment: 'Communes: Mezzolombardo on the right bank (no police or animal regulation with a dog rule is published online) and Mezzocorona on the left bank (Regolamento di polizia rurale, Art. 20: dogs must not be left to roam in other people’s fields; no lead rule). Protected: the Noce river park (parco fluviale) along the banks; no dog rule found. Roads: the cycle path on the embankments (asphalt 98%, lanes 1%); the crossing of the Ponte della Retta runs beside the SS43 for about 90 m: hazard line. Grade Facile, flat. High point 225 m: a winter walk.',
    startLabel: 'The Ponte della Fosina on the Noce, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Ponte della Fosina, the bridge over the Noce between Mezzolombardo and Mezzocorona in the Piana Rotaliana.',
      sequence: 'Walk along the right bank of the Noce, on the Mezzolombardo side, to the Ponte della Retta. Cross the bridge and come back upstream along the Mezzocorona bank to the Ponte della Fosina.',
      switches: 'Downstream on the Mezzolombardo bank from the Ponte della Fosina; across the Ponte della Retta; upstream on the Mezzocorona bank back to the start.',
    },
    routeNumbers: 'From the Ponte della Fosina, down the right bank of the Noce to the Ponte della Retta and back up the left bank, on the Valle dell’Adige cycle path (Rotaliana branch).',
    shapeNote: 'A loop, as Visit Paganella draws it: down one bank of the Noce and back up the other (3.0 km, 0:45 h).',
    elevationText: 'Official: 3.0 km loop, 10 m up and 11 m down, 0:45 h, Facile (Visit Paganella on Outdooractive). High point 225 m.',
    photo: {
      platform: 'commons', licence: 'Public domain', licenceUrl: 'https://commons.wikimedia.org/wiki/File:Fiume_Noce.JPG', ...img('trentino-806441657.jpg'),
      file: 'Fiume Noce.JPG',
      creator: 'Haneburger',
      date: '14 April 2010',
      distance: 22,
      credit: 'The Noce near Mezzolombardo, beside the walk',
      alt: 'A wide green-grey river flows between grassy embankments, with vineyards, a village and steep limestone cliffs behind',
    },
    shade: 5,
    heat: 'high',
    hazards: [
      'The path is a busy cycle path: keep your dog on a short lead and to the side when bikes pass',
      'The crossing of the Ponte della Retta runs beside the SS43 for about 90 m: keep your dog close on the bridge',
      'The Noce is fast and cold: keep your dog out of the water',
    ],
    terrainType: 'Paved cycle path on the river embankments',
    shadeDesc: 'Almost no shade: the embankments are open.',
    terrainDesc: 'A short, flat stroll in the Piana Rotaliana, the wine plain of the Teroldego, along both banks of the Noce between Mezzolombardo and Mezzocorona. It follows the paved cycle path on the embankments from one bridge to the next and back, with views of the limestone cliffs above Mezzocorona and the vineyards of the plain.',
    waterDesc: 'OSM maps a drinking fountain on the path at about km 0.3 and another near the start. The Noce runs beside the whole walk, but it is fast and cold. Bring a bowl for your dog.',
    tips: 'Start at the Ponte della Fosina: 3 km round, flat and paved, about 45 minutes. Good all year, and pleasant on sunny winter days; in summer go early, as there is no shade. Visit Paganella suggests pairing it with a visit to a Teroldego winery in Mezzocorona or Mezzolombardo.',
    desc: 'A short, flat loop on the paved cycle path along both banks of the Noce between Mezzolombardo and Mezzocorona, from the Ponte della Fosina to the Ponte della Retta and back. 3 km, about 45 minutes.',
    dogNotes: 'The path is shared with cyclists: keep your dog on a short lead and to the side when bikes pass.',
    sources: ['Comune di Mezzolombardo: no police or animal regulation with a dog rule is published online', 'Comune di Mezzocorona, Regolamento di polizia rurale, Art. 20: animals such as dogs must not be left to roam in other people’s fields; no lead rule', 'Noce river park (parco fluviale): no dog rule found'],
    links: [{ label: 'Comune di Mezzocorona, Regolamento di polizia rurale (PDF), Art. 20', url: MEZZOCORONA_REG }],
    line: { km: 3, ascent: 10, time: '0:45' },
    itName: 'Giro dei Ponti lungo il Noce',
    it: {
      more: { 'Torrente Noce': 'Torrente Noce' },
      gloss: 'un anello pianeggiante e pavimentato lungo le due sponde del Noce tra Mezzolombardo e Mezzocorona, dal Ponte della Fosina al Ponte della Retta e ritorno sull’altra sponda, sotto le pareti della Piana Rotaliana',
      desc: 'Un breve anello in piano sulla ciclabile lungo le due sponde del Noce tra Mezzolombardo e Mezzocorona, dal Ponte della Fosina al Ponte della Retta e ritorno. 3 km, circa 45 minuti.',
      tips: 'Parti dal Ponte della Fosina: 3 km ad anello, in piano e pavimentati, circa 45 minuti. Adatto tutto l’anno e piacevole nelle giornate di sole d’inverno; d’estate vai presto, perché non c’è ombra. Visit Paganella suggerisce di abbinarlo alla visita di una cantina di Mezzocorona o Mezzolombardo e a una degustazione di Teroldego Rotaliano.',
      terrainType: 'Pista ciclabile pavimentata sugli argini',
      shadeDesc: 'Quasi nessuna ombra: gli argini sono scoperti.',
      terrainDesc: 'Una breve passeggiata in piano nella Piana Rotaliana, la piana del Teroldego, lungo le due sponde del Noce tra Mezzolombardo e Mezzocorona. Segue la ciclabile pavimentata sugli argini da un ponte all’altro e ritorno, con vista sulle pareti calcaree sopra Mezzocorona e sui vigneti della piana.',
      waterDesc: 'OSM segna una fontanella lungo il percorso verso il km 0,3 e un’altra vicino alla partenza. Il Noce scorre accanto per tutto il giro, ma è veloce e freddo. Porta una ciotola per il cane.',
      dogNotes: 'Il percorso è condiviso con le biciclette: tieni il cane al guinzaglio corto e di lato quando passano le bici.',
      startLabel: 'Il Ponte della Fosina sul Noce, la partenza ufficiale',
      alt: 'Un ampio fiume verde-grigio scorre tra argini erbosi, con vigneti, un paese e ripide pareti calcaree sullo sfondo',
      credit: 'Il Noce vicino a Mezzolombardo, accanto al percorso',
      start: 'Parti dal Ponte della Fosina, il ponte sul Noce tra Mezzolombardo e Mezzocorona nella Piana Rotaliana.',
      sequence: 'Inizia il cammino lungo l’argine destro del torrente Noce, dal lato di Mezzolombardo, fino a raggiungere il Ponte della Retta. Dopo aver attraversato il ponte, torna indietro “controcorrente” lungo il lato di Mezzocorona fino al Ponte della Fosina.',
      switches: 'A valle sull’argine di Mezzolombardo dal Ponte della Fosina; attraverso il Ponte della Retta; a monte sull’argine di Mezzocorona fino alla partenza.',
      hazards: [
        'Il percorso è una pista ciclabile frequentata: tieni il cane al guinzaglio corto e di lato quando passano le bici',
        'L’attraversamento del Ponte della Retta corre accanto alla SS43 per circa 90 m: tieni il cane vicino sul ponte',
        'Il Noce è veloce e freddo: tieni il cane fuori dall’acqua',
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
  batch: 'Trentino batch 7 (Val di Fumo, Sentiero degli Aquiloni, Giro dei Ponti)',
  at: '2026-12-02T20:00:00.000Z',
  source: { ...CAMPIGLIO, tag: 'tourist board', header: () => 'Trentino batch 7, board walks on Outdooractive' },
  countNote: 'with three Trentino walks: the Val di Fumo from Malga Bissina, the Sentiero degli Aquiloni above Trento and the Giro dei Ponti along the Noce.',
  walks,
};

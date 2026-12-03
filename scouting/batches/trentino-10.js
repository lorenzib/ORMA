// Trentino batch 10, from the 3 December 2026 screen of the last two waves of the Outdooractive rescreen (tours the
// over-broad exposure flag had set aside, plus the band above 2,000 m). Madonna di Campiglio Azienda per il Turismo
// (Boniprati – Malga Baite), APT Val di Non (Monte Macaion loop) and APT Valsugana e Lagorai (Malga Masi and the
// Fravort ridge from the Rifugio Erterle). None is a winter walk.
// Every walk here has no Stato line and no closure notice.
// Of the 15 newly drawn lines: held for roads, Cappella San Leonardo (lanes 85%), Cascata d'Ampola (SS240 300 m, and a
// Garda-lane slug), Malga Costa (SP40 1.9 km), Capitan Zanetti (lanes 59%); held for the board's own warnings,
// Roverè della Luna – Favogna (rock ledge and gorge); photo-only holds go to the backoffice sheet (Fondo – Cascata di
// Tret, Nambrone – Cascata Amola, Sentiero dei Serbi, Monte Cengledino, Forte Credata, Monte Biaena, Ceramont).
// The re-drawn guide folds go to batch 11.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const CAMPIGLIO = {
  name: 'Madonna di Campiglio APT',
  publisher: 'Madonna di Campiglio Azienda per il Turismo (on Outdooractive)',
  operator: 'Madonna di Campiglio Azienda per il Turismo',
  authority: 'Madonna di Campiglio Azienda per il Turismo',
  portal: 'Madonna di Campiglio APT on Outdooractive',
};
const NON = {
  name: 'APT Val di Non',
  publisher: 'APT Val di Non (on Outdooractive)',
  operator: 'APT Val di Non',
  authority: 'APT Val di Non',
  portal: 'APT Val di Non on Outdooractive',
};
const VALSUGANA = {
  name: 'APT Valsugana e Lagorai',
  publisher: 'APT Valsugana e Lagorai (on Outdooractive)',
  operator: 'Azienda per il Turismo Valsugana e Lagorai',
  authority: 'Azienda per il Turismo Valsugana e Lagorai',
  portal: 'APT Valsugana e Lagorai on Outdooractive',
};

const PIEVE_REG = 'https://www.comune.pievedibono-prezzo.tn.it/content/download/534/9134/6/Regolamento%2Bdetenzione%2Bcani.pdf';
const VALDAONE_REG = 'https://www.comune.valdaone.tn.it/content/download/457/6859/3/REGOLAMENTO%2BCANI.pdf';
const BORGO_REG = "https://www.comune.borgodanaunia.tn.it/content/download/1287/24103/2/Regolamento+di+Polizia+Urbana+Comune+di+Borgo+d%27Anaunia+approvato+con+delibera+del+Consiglio+Comunale+n.+19+del+16.05.2022.pdf";
const RONCEGNO_REG = 'https://www.comune.roncegnoterme.tn.it/content/download/535/8589/2/Regolamento%2Bconcernente%2Bla%2Bdetenzione%2Bdi%2Bcani%2Bnel%2BComune%2Bdi%2BRoncegno%2BTerme.pdf';
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `trentino-10/img/${file}` });

const walks = [
  {
    id: 'boniprati-malga-baite',
    oa: 803312082,
    source: CAMPIGLIO,
    name: 'Boniprati and Malga Baite loop',
    slug: 'giro-del-belvedere-boniprati',
    gloss: 'a short loop on the Boniprati plateau above the Valle del Chiese, along a quiet road and up an old mule track through beech and fir woods to the pastures of Malga Baite, near the First World War Forte Belvedere, and back down through the wood',
    pageName: 'Giro del belvedere: Boniprati - Malga Baite',
    loop: true,
    quote: 'Distanza 4,8 km · Durata 1:45 h · Salita 293 m · Discesa 293 m · Difficoltà Facile · “Proseguire sullo stesso fino alla strada forestale che riporta a Boniprati”',
    area: 'Boniprati – Malga Baite (Pieve di Bono-Prezzo and Valdaone, Valle del Chiese)',
    km1: 4.8,
    distance: 4.8,
    elevation: 293,
    hours: '1.75',
    comment: 'A loop, as the board draws it. Communes: Pieve di Bono-Prezzo (Regolamento per la detenzione e circolazione di animali, DCC 5 of 13 April 2017) and Valdaone around Malga Baite (same regulation, DCC 58 of 30 November 2016); in both, Art. 9 c.1: on places for walking a dog is always on a lead able to hold it: lead line. No park, reserve or Natura 2000 site on the line. Roads: about 1 km of quiet paved road out of Boniprati and 0.5 km back into it (unclassified 930 m, lanes 20%); no main road. Grade Facile; OSM tags the paths hiking (T1). Board warning: electric fences around the Malga Baite pastures: hazard line. High point 1,451 m. Boniprati is a cross-country ski area in winter: not a winter walk.',
    startLabel: 'Boniprati, opposite the access to the Rifugio Lupi di Toscana, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Boniprati, the high plateau reached from Prezzo or Castel Condino in the Valle del Chiese, on the road opposite the access to the Rifugio Lupi di Toscana. There is a drinking fountain at the start.',
      sequence: 'Follow the road for 500 m to a fork and keep left. After a good kilometre of paved road, turn left onto an old mule track into a wood of beech and fir. Climb on it to the Forte Belvedere, a First World War fort of tunnels built by the Italian army, looking over the Valle di Daone; a sign in the pastures points to its remains, a short way off the route. The way then runs level to Malga Baite, the highest point. Past the hut, cross the pasture that faces down the valley to pick up the path into the wood, and follow it to the forest road that leads back to Boniprati.',
      switches: 'The road from Boniprati; left at the fork after 500 m; left onto the old mule track after a good kilometre of paved road; up through the wood towards the Forte Belvedere; level to Malga Baite; across the pasture to the path into the wood; the forest road back to Boniprati.',
    },
    routeNumbers: 'From Boniprati, the road and the old mule track up to Malga Baite, then the path through the wood and the forest road back to Boniprati.',
    shapeNote: 'A loop, as Madonna di Campiglio Azienda per il Turismo draws it: up the mule track to Malga Baite and back through the wood (4.8 km, 1:45 h).',
    elevationText: 'Official: 4.8 km loop, 293 m up and down, 1:45 h, Facile, between 1,158 m and 1,451 m (Madonna di Campiglio Azienda per il Turismo on Outdooractive).',
    photo: {
      ...MLY, ...img('trentino-803312082.jpg'),
      key: '204936877881100',
      creator: 'zonta',
      date: '3 August 2015',
      distance: 2,
      credit: 'The path and its wooden footbridge in the wood above Boniprati, on the walk',
      alt: 'An earth path crosses a small wooden footbridge with log railings and runs on through a sunlit fir wood',
    },
    shade: 55,
    heat: 'low',
    hazards: [
      'The pastures of Malga Baite are fenced with electric wire to hold the cattle: do not touch the wires, and keep your dog clear of them',
      'About 1.5 km of the loop is on a quiet paved road out of and back into Boniprati: keep your dog close for the occasional car',
      'The Forte Belvedere is a ruin of tunnels with drops: if you go to look, keep your dog on its lead and out of the galleries',
    ],
    terrainType: 'Quiet road, old mule track and forest path',
    shadeDesc: 'Beech and fir woods on the mule track and the path down; the road at the start and the pastures of Malga Baite are open.',
    terrainDesc: 'A short family loop on the Boniprati plateau. Wide meadows, full of flowers in late spring and early summer and often grazed by cattle, give way to beech woods that turn gold in autumn. Short, steep stretches of old mule track come out on the pastures of Malga Baite, the highest point, with a wide view, and a short detour leads to the First World War Forte Belvedere above the Valle di Daone.',
    waterDesc: 'There is a drinking fountain at the start and another near the end of the loop in Boniprati. Bring a bowl for your dog.',
    tips: 'Start at Boniprati: 4.8 km round with 293 m of climb, about 1 h 45. A good walk in autumn, when the beech woods change colour.',
    desc: 'A short loop on the Boniprati plateau along a quiet road and up an old mule track through beech woods to the pastures of Malga Baite, and back down through the wood. 4.8 km, about 1 h 45.',
    dogNotes: 'Keep your dog on a lead able to hold it all the way: the animal regulations of Pieve di Bono-Prezzo and Valdaone require one on paths for walking, and cattle graze the Malga Baite pastures inside electric fences.',
    sources: [
      'Comune di Pieve di Bono-Prezzo, Regolamento per la detenzione e circolazione di animali (DCC 5 of 13 April 2017), Art. 7 c.1: dogs always on a lead in squares, streets and places open to public transit; Art. 9 c.1: on places for walking, a lead able to hold the dog',
      'Comune di Valdaone, Regolamento per la detenzione e circolazione di animali (DCC 58 of 30 November 2016), Art. 9 c.1: on places for walking, a lead able to hold the dog',
    ],
    links: [
      { label: 'Comune di Pieve di Bono-Prezzo, Regolamento per la detenzione e circolazione di animali (PDF), Art. 7 and 9', url: PIEVE_REG },
      { label: 'Comune di Valdaone, Regolamento per la detenzione e circolazione di animali (PDF), Art. 9', url: VALDAONE_REG },
    ],
    line: { km: 4.8, ascent: 293, time: '1:45', thereAndBack: false },
    itName: 'Giro del Belvedere: Boniprati e Malga Baite',
    it: {
      gloss: 'un breve anello sull’altipiano di Boniprati sopra la Valle del Chiese, su una strada tranquilla e su per una vecchia mulattiera tra faggi e abeti fino ai pascoli di Malga Baite, vicino al Forte Belvedere della Grande Guerra, e ritorno nel bosco',
      desc: 'Un breve anello sull’altipiano di Boniprati su una strada tranquilla e su per una vecchia mulattiera tra le faggete fino ai pascoli di Malga Baite, e ritorno nel bosco. 4,8 km, circa 1 h 45.',
      tips: 'Parti da Boniprati: 4,8 km ad anello con 293 m di dislivello, circa 1 h 45. Bellissimo in autunno, quando le faggete cambiano colore.',
      terrainType: 'Strada tranquilla, vecchia mulattiera e sentiero nel bosco',
      shadeDesc: 'Faggete e abetaie sulla mulattiera e sul sentiero in discesa; la strada alla partenza e i pascoli di Malga Baite sono scoperti.',
      terrainDesc: 'Un breve anello per famiglie sull’altipiano di Boniprati. Ampi prati, fioriti a fine primavera e inizio estate e spesso popolati da mucche al pascolo, lasciano il posto a faggete che in autunno si tingono di caldi colori. Brevi tratti ripidi di vecchie mulattiere sbucano sui pascoli di Malga Baite, il punto più alto, con un’ampia vista, e una breve deviazione porta al Forte Belvedere della Grande Guerra, affacciato sulla Valle di Daone.',
      waterDesc: 'C’è una fontanella alla partenza e un’altra verso la fine dell’anello a Boniprati. Porta una ciotola per il cane.',
      dogNotes: 'Tieni il cane per tutto il percorso al guinzaglio, capace di trattenerlo: i regolamenti sugli animali di Pieve di Bono-Prezzo e di Valdaone lo richiedono sui percorsi destinati a passeggiata, e nei pascoli di Malga Baite le mucche pascolano dentro recinti elettrici.',
      startLabel: 'Boniprati, di fronte all’accesso al Rifugio Lupi di Toscana, la partenza ufficiale',
      alt: 'Un sentiero di terra attraversa una piccola passerella di legno con parapetti di tronchi e prosegue in un bosco di abeti illuminato dal sole',
      credit: 'Il sentiero e la sua passerella di legno nel bosco sopra Boniprati, sul percorso',
      start: 'Parti da Boniprati, l’altipiano raggiungibile da Prezzo o da Castel Condino in Valle del Chiese, sulla strada di fronte all’accesso al Rifugio Lupi di Toscana. Alla partenza c’è una fontanella.',
      sequence: 'Segui la strada per 500 m fino a una biforcazione e prosegui sulla sinistra. Dopo un chilometro abbondante di via asfaltata prendi a sinistra una vecchia mulattiera che si inoltra in un bosco ricco di faggi e abeti. Sali lungo questo tragitto verso il Forte Belvedere, una costruzione ipogea della Prima Guerra Mondiale realizzata dall’esercito italiano, con gallerie affacciate sulla Valle di Daone; un segnale nei pascoli invita a deviare di poco per visitarne i resti. Il percorso prosegue poi in piano fino a Malga Baite, il punto più alto. Superata la casina, portati nel pascolo rivolto verso valle per imboccare il sentiero che si addentra nel bosco, e seguilo fino alla strada forestale che riporta a Boniprati.',
      switches: 'La strada da Boniprati; a sinistra alla biforcazione dopo 500 m; a sinistra sulla vecchia mulattiera dopo un chilometro abbondante di asfalto; su nel bosco verso il Forte Belvedere; in piano fino a Malga Baite; attraverso il pascolo fino al sentiero nel bosco; la forestale che riporta a Boniprati.',
      hazards: [
        'I pascoli di Malga Baite sono delimitati da fili elettrici per le mucche: non toccarli e tieni il cane lontano',
        'Circa 1,5 km dell’anello sono su una strada asfaltata tranquilla in uscita e in arrivo a Boniprati: tieni il cane vicino per le rare auto',
        'Il Forte Belvedere è un rudere di gallerie con salti: se vai a vederlo, tieni il cane al guinzaglio e fuori dalle gallerie',
      ],
    },
  },
  {
    id: 'malga-di-fondo-monte-macaion',
    oa: 17081735,
    source: NON,
    name: 'Monte Macaion loop from Malga di Fondo',
    slug: 'monte-macaion-malga-di-fondo',
    gloss: 'a loop from Malga di Fondo above the Val di Non up forest roads and SAT path 500 to the Forcola di Gaido and the Croce del Macaion, high over the Adige valley, Bolzano and Merano, and down on SAT 513 past Baita Genzianella and Malga Manzara',
    pageName: 'Anello con salita al Monte Macaion',
    loop: true,
    quote: 'Distanza 10,6 km · Durata 4:15 h · Salita 570 m · Discesa 570 m · Difficoltà Media · “Escursione tranquilla senza salite brusche e tratti esposti”',
    area: 'Malga di Fondo – Forcola di Gaido – Monte Macaion – Malga Manzara (Borgo d’Anaunia, Val di Non)',
    km1: 10.6,
    distance: 10.6,
    elevation: 570,
    hours: '4.25',
    comment: 'A loop, as the board draws it from the Malga di Fondo car park (the 7 km road up from the Lago Smeraldo is the drive in). Commune: Borgo d’Anaunia for the whole line, summit included (Regolamento di polizia urbana, DCC 19 of 16 May 2022, Art. 27 c.1 b: dogs on a lead of at most 1.5 m in urban areas and places open to the public): lead line. No park, reserve or Natura 2000 site on the line. Roads: none (forest roads and paths; lanes 0%). Grade Media; the board says no steep climbs and no exposed stretches; OSM marks the SAT 500 climb and a short stretch of SAT 513 mountain_hiking (T2): caution line. High point 1,862 m: not a winter walk.',
    startLabel: 'The Malga di Fondo car park, above Fondo in the Val di Non, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Drive up from the Lago Smeraldo at Fondo on the road, paved and then gravel, signed for Malga di Fondo; after 7 km you reach the car park by the malga, where the walk starts.',
      sequence: 'From the car park walk down a little on the same forest road to a hairpin near a stream. Take the forest road on the left, which follows the stream up through the firs to meet SAT path 500, signed for Monte Macaion. Follow the path, which cuts a hairpin, comes back to the forest road and then leaves it for good to climb to the Forcola di Gaido. Keep on SAT 500, which in about half an hour reaches the Croce del Macaion, with a very wide view over Merano, Bolzano, the Adige valley and the Sarentino mountains. Go on a short way towards the summit and, where you meet SAT path 513, take it down to about 1,650 m, where you see Baita Genzianella in a wide clearing on the right. After about 100 m leave SAT 513 for an unmarked tractor track on the right, which passes the hut and soon reaches Malga Manzara di Fondo. Take the forest road and walk steadily down to Malga di Fondo.',
      switches: 'Down the forest road from the Malga di Fondo car park to the hairpin; the forest road on the left along the stream; SAT 500 for Monte Macaion; up to the Forcola di Gaido; SAT 500 to the Croce del Macaion; SAT 513 down to Baita Genzianella; the tractor track right to Malga Manzara; the forest road back to Malga di Fondo.',
    },
    routeNumbers: 'From the Malga di Fondo car park, the forest road along the stream and SAT 500 to the Forcola di Gaido and the Croce del Macaion, then SAT 513 down, the track past Baita Genzianella to Malga Manzara and the forest road back to Malga di Fondo.',
    shapeNote: 'A loop, as APT Val di Non draws it: up SAT 500 to the Croce del Macaion and down past Malga Manzara (10.6 km, 4:15 h).',
    elevationText: 'Official: 10.6 km loop, 570 m up and down, 4:15 h, Media, between 1,471 m and 1,862 m (APT Val di Non on Outdooractive).',
    photo: {
      ...BYSA4, ...img('trentino-17081735.jpg'),
      file: 'Auf dem Gantkofel.jpg',
      creator: 'Uwelino',
      date: '10 August 2017',
      distance: 5,
      credit: 'A memorial stone at the top of Monte Macaion, above the Adige valley, on the walk',
      alt: 'A pale memorial stone with a small lantern stands on a grassy, rocky summit, with a wide hazy valley, a motorway and mountains far below',
    },
    shade: 45,
    heat: 'low',
    hazards: [
      'APT Val di Non grades the walk Media, and OSM marks the SAT 500 climb as a mountain path (T2): wear proper shoes and take it slowly with your dog',
      'The top of Monte Macaion is the edge of a long cliff over the Adige valley: keep your dog on its lead and back from the edge',
    ],
    terrainType: 'Forest roads and mountain path',
    shadeDesc: 'Fir woods on the forest roads and the lower part of SAT 500; the ridge and the summit are open.',
    terrainDesc: 'A quiet loop, with no steep climbs, to one of the finest viewpoints of the Val di Non. From Malga di Fondo, forest roads and SAT path 500 climb through the firs to the Forcola di Gaido and the Croce del Macaion, where the view takes in Merano, Bolzano, the whole Adige valley and the Dolomites. The way down passes Baita Genzianella and Malga Manzara.',
    waterDesc: 'A drinking fountain stands near the forest road early on, and the Rio Manzarana and the Rio della Malga cross the way down. Malga di Fondo, at the start, sells its own cheese. Bring water and a bowl for your dog.',
    tips: 'Drive up to Malga di Fondo: 10.6 km round with 570 m of climb, about 4 h 15. On the way back, stop at the Malga di Fondo for its cheese.',
    desc: 'A loop from Malga di Fondo through fir woods and up SAT path 500 to the Croce del Macaion, high above Bolzano and the Adige valley, and down past Malga Manzara. 10.6 km, about 4 h 15.',
    dogNotes: 'Keep your dog on a lead of at most 1.5 m: Borgo d’Anaunia’s police regulation requires one in places open to the public, and cattle graze around the malgas in summer.',
    sources: ['Comune di Borgo d’Anaunia, Regolamento di polizia urbana (DCC 19 of 16 May 2022), Art. 27 c.1 b: dogs on a lead of at most 1.5 m in urban areas and places open to the public'],
    links: [{ label: 'Comune di Borgo d’Anaunia, Regolamento di polizia urbana (PDF), Art. 27', url: BORGO_REG }],
    line: { km: 10.6, ascent: 570, time: '4:15', thereAndBack: false },
    itName: 'Anello del Monte Macaion da Malga di Fondo',
    it: {
      gloss: 'un anello da Malga di Fondo sopra la Val di Non su strade forestali e il sentiero SAT 500 fino alla Forcola di Gaido e alla Croce del Macaion, alta sulla Val d’Adige, Bolzano e Merano, e discesa sul SAT 513 passando per la Baita Genzianella e la Malga Manzara',
      desc: 'Un anello da Malga di Fondo tra gli abeti e su per il sentiero SAT 500 fino alla Croce del Macaion, alta su Bolzano e la Val d’Adige, e discesa per la Malga Manzara. 10,6 km, circa 4 h 15.',
      tips: 'Sali in auto fino a Malga di Fondo: 10,6 km ad anello con 570 m di dislivello, circa 4 h 15. Al rientro vale la pena una sosta alla Malga di Fondo per il suo ottimo formaggio.',
      terrainType: 'Strade forestali e sentiero di montagna',
      shadeDesc: 'Abetaie sulle forestali e sulla parte bassa del SAT 500; la cresta e la cima sono scoperte.',
      terrainDesc: 'Un anello tranquillo, senza salite brusche, a uno dei punti più panoramici della Val di Non. Da Malga di Fondo, strade forestali e il sentiero SAT 500 salgono tra gli abeti fino alla Forcola di Gaido e alla Croce del Macaion, da dove il panorama spazia da Merano e Bolzano all’intera Val d’Adige e alle Dolomiti. La discesa passa per la Baita Genzianella e la Malga Manzara.',
      waterDesc: 'Una fontanella si trova vicino alla forestale all’inizio, e il Rio Manzarana e il Rio della Malga attraversano la discesa. La Malga di Fondo, alla partenza, vende il suo formaggio. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio, lungo al massimo 1,5 m: il regolamento di polizia urbana di Borgo d’Anaunia lo richiede nei luoghi aperti al pubblico, e d’estate le mucche pascolano intorno alle malghe.',
      startLabel: 'Il parcheggio di Malga di Fondo, sopra Fondo in Val di Non, la partenza ufficiale',
      alt: 'Una pietra commemorativa chiara con una piccola lanterna su una cima erbosa e rocciosa, con un’ampia valle velata, un’autostrada e montagne molto più in basso',
      credit: 'Una pietra commemorativa in cima al Monte Macaion, sopra la Val d’Adige, sul percorso',
      start: 'Dal Lago Smeraldo di Fondo sali in auto lungo la strada, dapprima asfaltata poi sterrata, con le indicazioni per Malga di Fondo; dopo 7 km raggiungi il parcheggio della malga, dove parte il giro.',
      sequence: 'Dal parcheggio scendi di poco lungo la stessa forestale fino a un tornante nei pressi di un torrente. Segui la strada forestale di sinistra che costeggia il rio e sale tra gli abeti fino a incrociare il sentiero SAT 500 con le indicazioni per il Monte Macaion. Segui questo sentiero che taglia un tornante, riporta sulla forestale e la abbandona definitivamente per alzarsi fino alla Forcola di Gaido. Prosegui sempre lungo il segnavia SAT 500 che in una mezzora raggiunge la Croce del Macaion, da dove si gode di un ampissimo panorama su Merano, Bolzano, Val d’Adige e Monti Sarentini. Prosegui per un breve tratto in direzione della cima e, incrociato il segnavia SAT 513, prendilo in discesa fino a quota 1650, dove sulla destra si avvista in un’ampia radura la Baita Genzianella. Dopo circa 100 metri lascia il SAT 513 per seguire sulla destra una trattorabile senza segnavia che passa davanti alla baita e in breve raggiunge la Malga Manzara di Fondo. Imbocca la strada forestale e con una discesa regolare raggiungi la Malga di Fondo.',
      switches: 'Giù per la forestale dal parcheggio di Malga di Fondo fino al tornante; la forestale di sinistra lungo il rio; il SAT 500 per il Monte Macaion; su fino alla Forcola di Gaido; il SAT 500 fino alla Croce del Macaion; il SAT 513 in discesa fino alla Baita Genzianella; la trattorabile a destra fino a Malga Manzara; la forestale fino a Malga di Fondo.',
      hazards: [
        'L’APT Val di Non classifica il percorso Media, e OSM segna la salita sul SAT 500 come sentiero di montagna (T2): porta scarpe adatte e procedi con calma insieme al cane',
        'La cima del Monte Macaion è il bordo di una lunga parete sopra la Val d’Adige: tieni il cane al guinzaglio e lontano dal ciglio',
      ],
    },
  },
  {
    id: 'erterle-malga-masi-fravort',
    oa: 21347394,
    source: VALSUGANA,
    name: 'Malga Masi and the Fravort ridge from the Rifugio Erterle',
    slug: 'malga-masi-fravort-rifugio-erterle',
    gloss: 'an old mule track from the Rifugio Erterle above Roncegno through the Cinquevalli mining area to the clearing of Malga Masi, up to the meadows of the Valico della Bassa and along SAT path 325 on the south ridge of Monte Fravort to La Fontanella, with views over the Valsugana to the Cima Dodici chain, and back the same way',
    pageName: 'Trekking dal Rifugio Erterle al Monte Fravort',
    loop: false,
    quote: 'Distanza 6,8 km · Durata 3:00 h · Salita 580 m · Discesa 580 m · Difficoltà Media · “Si rientra per il medesimo percorso”',
    area: 'Rifugio Erterle – Malga Masi – Valico della Bassa – Fravort ridge (Roncegno Terme and Frassilongo, Lagorai)',
    km1: 6.8,
    distance: 6.8,
    elevation: 580,
    hours: '3',
    comment: 'There and back the same way: the board’s own line goes up and back, and its 6.8 km already includes the return (“Si rientra per il medesimo percorso”; no doubling). The board’s line turns back at La Fontanella (2,018 m, its high point) on the SAT 325 ridge past the Valico della Bassa; its directions describe the ridge as the way on to the summit, so the walk is named for the ridge, not the summit. Communes: Roncegno Terme (Regolamento concernente la detenzione di cani, DCC 33 of 15 October 2008: Art. 2 c.1 and Art. 5 set a lead only in built-up areas) and Frassilongo on the ridge (no dog rule published online), so no dog rule applies on the line. Protected: the Cinque Valli local reserve at 1 of 112 samples, no dog rule. Roads: none (the paved lane behind the hut is about 100 m; lanes 4%). Grade Media; OSM marks most of the path mountain_hiking (T2): caution line. High point 2,018 m: not a winter walk.',
    startLabel: 'The Rifugio Erterle above Roncegno Terme, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Rifugio Erterle (1,424 m), above Roncegno Terme in the Valsugana, at the foot of the east side of the Panarotta.',
      sequence: 'Follow the small paved road that carries on behind the hut. Soon take SAT path 372B, an old mule track signed for Malga Masi. Pass through the Cinquevalli mining area and go on up the small valley that climbs to the left. You reach the wide clearing of Malga Masi (1,712 m). Carry on along the path, which cuts across a forest road, up to the panoramic meadows of the Valico della Bassa (1,834 m). Here turn right on SAT path 325 and follow the long south ridge of Monte Fravort as far as La Fontanella (2,018 m), where the board’s route turns back; the summit is still a long way above. Come back the same way.',
      switches: 'The small paved road behind the Rifugio Erterle; SAT 372B for Malga Masi; through the Cinquevalli mining area; up the small valley on the left to Malga Masi; across the forest road to the Valico della Bassa; right on SAT 325 up the south ridge to La Fontanella; back the same way.',
    },
    routeNumbers: 'From the Rifugio Erterle, SAT 372B past Malga Masi to the Valico della Bassa, then SAT 325 along the south ridge of Monte Fravort to La Fontanella, and back the same way.',
    shapeNote: 'There and back on the same way, as APT Valsugana e Lagorai draws it: up to La Fontanella on the Fravort ridge and back (6.8 km in all, 3:00 h).',
    elevationText: 'Official: 6.8 km there and back, 580 m up and down, 3:00 h, Media, between 1,424 m and 2,018 m (APT Valsugana e Lagorai on Outdooractive).',
    photo: {
      ...MLY, ...img('trentino-21347394.jpg'),
      key: '562308458450929',
      creator: 'wtpuHxV',
      date: '31 August 2021',
      distance: 14,
      credit: 'A SAT 325 waymark post beside the gravel path on the Fravort ridge, on the walk',
      alt: 'A wooden waymark post with a red and white band reading 325 stands in a grassy mountain meadow beside a gravel path, with conifers at the top of the slope',
    },
    shade: 50,
    heat: 'low',
    hazards: [
      'APT Valsugana e Lagorai grades the walk Media, and OSM marks most of the path as a mountain path (T2): wear proper shoes and take it slowly with your dog',
      'The old mine entrances of the Cinquevalli area are close to the path: keep your dog with you and out of them',
    ],
    terrainType: 'Old mule track and mountain path',
    shadeDesc: 'Larch and fir woods up the valley to Malga Masi; the meadows of the Bassa and the ridge are open.',
    terrainDesc: 'A climb into the silent Lagorai from the Rifugio Erterle, which looks out over the whole Cima Dodici chain on the far side of the Valsugana. An old mule track climbs through the Cinquevalli mining area to the wide clearing of Malga Masi, then a path reaches the panoramic meadows of the Valico della Bassa and runs on up the open south ridge of Monte Fravort.',
    waterDesc: 'The Torrente Argenta and the Torrente l’Argento cross the lower part of the walk; OSM maps no drinking fountain. The Rifugio Erterle and the Agriturismo Malga Masi are the places to stop. Bring water and a bowl for your dog.',
    tips: 'Start at the Rifugio Erterle: 6.8 km there and back with 580 m of climb, about 3 h. The hut is a crossroads for many mountain-bike routes, so expect bikes on the first stretch.',
    desc: 'A climb in the Lagorai from the Rifugio Erterle past the old Cinquevalli mines and Malga Masi to the Valico della Bassa and up the Fravort ridge, and back the same way. 6.8 km, about 3 h.',
    dogNotes: 'Malga Masi and the meadows of the Bassa are summer pasture: if cattle are near the path, keep your dog on a lead and give the herd room.',
    sources: [
      'Comune di Roncegno Terme, Regolamento concernente la detenzione di cani (DCC 33 of 15 October 2008), Art. 2 c.1 and Art. 5: dogs on a lead only in the public areas of built-up areas',
      'Comune di Frassilongo (the ridge): no dog regulation published online',
    ],
    links: [{ label: 'Comune di Roncegno Terme, Regolamento concernente la detenzione di cani (PDF), Art. 2 and 5', url: RONCEGNO_REG }],
    line: { km: 6.8, ascent: 580, time: '3:00', thereAndBack: false },
    itName: 'Malga Masi e la dorsale del Fravort dal Rifugio Erterle',
    it: {
      more: { 'Torrente Argenta': 'Torrente Argenta', 'Torrente L\'Argento': 'Torrente L’Argento' },
      gloss: 'una vecchia mulattiera dal Rifugio Erterle sopra Roncegno attraverso la zona mineraria di Cinquevalli fino alla radura di Malga Masi, su ai prati del Valico della Bassa e lungo il sentiero SAT 325 sulla dorsale sud del Monte Fravort fino a La Fontanella, con la vista sulla Valsugana e sulla catena di Cima Dodici, e ritorno per la stessa via',
      desc: 'Una salita nel Lagorai dal Rifugio Erterle oltre le vecchie miniere di Cinquevalli e Malga Masi fino al Valico della Bassa e su per la dorsale del Fravort, e ritorno per la stessa via. 6,8 km, circa 3 h.',
      tips: 'Parti dal Rifugio Erterle: 6,8 km tra andata e ritorno con 580 m di dislivello, circa 3 h. Il rifugio è meta e punto di passaggio di numerosissimi itinerari in mountain bike: sul primo tratto aspettati delle bici.',
      terrainType: 'Vecchia mulattiera e sentiero di montagna',
      shadeDesc: 'Boschi di larici e abeti su per la valletta fino a Malga Masi; i prati della Bassa e la dorsale sono scoperti.',
      terrainDesc: 'Una salita nel silenzio del Lagorai dal Rifugio Erterle, che gode di una vista stupenda sull’intera catena di Cima Dodici al di là della Valsugana. Una vecchia mulattiera sale attraverso la zona mineraria di Cinquevalli fino all’ampia radura di Malga Masi, poi un sentiero raggiunge i prati panoramici del Valico della Bassa e prosegue sulla dorsale sud del Monte Fravort, aperta.',
      waterDesc: 'Il Torrente Argenta e il Torrente l’Argento attraversano la parte bassa del percorso; OSM non segna fontanelle. Il Rifugio Erterle e l’Agriturismo Malga Masi sono i punti di sosta. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Malga Masi e i prati della Bassa sono pascoli estivi: se ci sono mucche vicino al sentiero, tieni il cane al guinzaglio e lascia spazio alla mandria.',
      startLabel: 'Il Rifugio Erterle sopra Roncegno Terme, la partenza ufficiale',
      alt: 'Un palo segnavia di legno con una fascia bianca e rossa e la scritta 325 in un prato di montagna accanto a un sentiero di ghiaia, con conifere in cima al pendio',
      credit: 'Un palo segnavia SAT 325 accanto al sentiero di ghiaia sulla dorsale del Fravort, sul percorso',
      start: 'Parti dal Rifugio Erterle (1424 m), sopra Roncegno Terme in Valsugana, ai piedi del versante est della Panarotta.',
      sequence: 'Segui la stradina asfaltata che prosegue alle spalle del rifugio. Imbocca presto il segnavia 372B, una mulattiera con le indicazioni per Malga Masi. Attraversa la zona mineraria di Cinquevalli e prosegui nella valletta che sale sulla sinistra. Raggiungi così la bella e ampia radura di Malga Masi (1712 m). Prosegui sul sentiero che taglia il percorso di una forestale e sali fino ai prati panoramici del Valico della Bassa (1834 m). Qui prendi a destra il segnavia 325 e percorri la lunga dorsale sud del Monte Fravort fino a La Fontanella (2018 m), dove il percorso dell’APT torna indietro; la vetta è ancora molto più in alto. Si rientra per il medesimo percorso.',
      switches: 'La stradina asfaltata dietro il Rifugio Erterle; il SAT 372B per Malga Masi; attraverso la zona mineraria di Cinquevalli; su per la valletta a sinistra fino a Malga Masi; oltre la forestale fino al Valico della Bassa; a destra sul SAT 325 su per la dorsale sud fino a La Fontanella; ritorno per la stessa via.',
      hazards: [
        'L’APT Valsugana e Lagorai classifica il percorso Media, e OSM segna gran parte del sentiero come sentiero di montagna (T2): porta scarpe adatte e procedi con calma insieme al cane',
        'Gli ingressi delle vecchie miniere di Cinquevalli sono vicini al sentiero: tieni il cane con te e fuori dalle gallerie',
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
  batch: 'Trentino batch 10 (Boniprati – Malga Baite, Monte Macaion, Malga Masi and the Fravort ridge)',
  at: '2026-12-03T12:00:00.000Z',
  source: { ...VALSUGANA, tag: 'tourist board', header: () => 'Trentino batch 10, board walks on Outdooractive' },
  countNote: 'with three Trentino walks: the Boniprati and Malga Baite loop, the Monte Macaion loop from Malga di Fondo and Malga Masi and the Fravort ridge from the Rifugio Erterle.',
  walks,
};

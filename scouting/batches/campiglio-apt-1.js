// APT Madonna di Campiglio batch 1 (backoffice scouting lane, queue row 12, runs of 2–3 December 2026):
// Val d'Algone to Malga Movlina, and the Malga Bissina dam to Passo Campo by the Lago di Campo.
// Neither is a winter walk (the quota had 104 of 314 new walks good all winter, 33%, before this batch).
// Of the 7 the lane marked ready on 3 Dec, also held: Val d'Amola (803894913, a steel cable on the route,
// held like T3), Doss del Sabion – Malga Grual – Pra Rodont (50357581) and Doss del Sabion – Lago di Valagola
// (50355990), both starting at the Doss del Sabion lift top (lift-start rule); Campiglio – Masi di Clemp
// (51237334, nearest photo 66 m, a distant view) and Pinzolo – Prà Rodont (30203938, only the town church)
// are photo-only holds on the backoffice sheet. Earlier runs: Eremo di San Martino (19610928, a cable on an
// exposed step) and Val di Trivena (803887566, 121 m of sentiero attrezzato) held like T3.
// Natura 2000: the EEA service was down for the whole screen (503 at every check, 2–3 Dec 2026); both lines
// lie in the Adamello Brenta park, whose rule already keeps dogs on a lead everywhere.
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

const PNAB_NORME = 'https://www.pnab.it/getFile?type=allegato&id=2464&code=e2d7b13498a021db381eaf04ded24d58';
const PNAB_FAUNA = 'https://www.pnab.it/it/ente/regolamento-fauna';
const PNAB_RULE = 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (Variante 2018, Giunta provinciale deliberation 2029 of 13 December 2019), Art. 28 c.6 c: dogs must always be kept on a lead in the park';
const PNAB_LINKS = [
  { label: 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (PDF), Art. 28', url: PNAB_NORME },
  { label: 'Parco Naturale Adamello Brenta, rules on wildlife and dogs', url: PNAB_FAUNA },
];
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BY3 = { platform: 'commons', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const img = file => ({ local: file, src: `campiglio-apt-1/img/${file}` });

const walks = [
  {
    id: 'campiglio-val-d-algone-malga-movlina',
    oa: 805630746,
    source: CAMPIGLIO,
    name: 'Val d’Algone: from Malga Nambi to Malga Movlina',
    slug: 'val-d-algone-malga-nambi-malga-movlina',
    gloss: 'a forest road and then a path through the beech woods of the Val d’Algone, from Malga Nambi up to the meadow terrace of Malga Movlina, with a wide view of the Brenta Dolomites and the Adamello–Presanella, and back the same way',
    pageName: 'Val d\'Algone - La Via delle Valli',
    loop: false,
    quote: 'Media · Distanza 5,9 km · Durata 2:30 h · Salita 457 m · Discesa 457 m · Punto più alto 1.804 m · Punto più basso 1.364 m',
    area: 'Val d’Algone – Malga Nambi – Malga Movlina (Giudicarie, Adamello Brenta park)',
    km1: 5.9,
    distance: 5.9,
    elevation: 457,
    hours: '2.5',
    comment: 'There and back the same way: the board’s line goes from Malga Nambi to Malga Movlina and back, and its 5.9 km already includes the return (up 457 m, down 457 m; no doubling). Park: Parco Naturale Adamello Brenta over the whole line (OSM park boundary, 179 of 179 line points), Art. 28 c.6 c: dogs always on a lead anywhere in the park. Commune: Comano Terme (Malga Movlina); no commune dog regulation found online, and the park’s lead rule covers the walk. Natura 2000 not checked (EEA down 2–3 Dec 2026); the park’s lead rule already applies everywhere. Roads: 850 m of the Strada della Val Algone (unclassified, 15%), no tertiary or bigger road; the rest forest track (890 m) and path. Shade 53% on OSM woods (full forest relations, clearings excluded). OSM sac_scale: about 4 km of the 5.8 km mountain_hiking (T2): caution line. Top 1,804 m and the page says May to September: not a winter walk. Photo: the track to Malga Movlina, Commons, 1 m from the line.',
    startLabel: 'Malga Nambi in the Val d’Algone, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Drive up the Val d’Algone road to Malga Nambi, a restored mountain farm with an agritur, where the walk starts.',
      sequence: 'From Malga Nambi follow the forest road up through the beech woods of the Val d’Algone. Where it ends, carry on along the path, which climbs on to the open meadows and the natural terrace of Malga Movlina, with its view of the Brenta Dolomites and the Adamello–Presanella. Come back the same way.',
      switches: 'Forest road from Malga Nambi through the beech woods; the path up to the meadows; Malga Movlina; back the same way.',
    },
    routeNumbers: 'From Malga Nambi up the Val d’Algone, first on the forest road and then on the path, to Malga Movlina, and back the same way.',
    shapeNote: 'There and back on the same way, as Madonna di Campiglio APT draws it: up to Malga Movlina and back to Malga Nambi (5.9 km in all, 2:30 h).',
    elevationText: 'Official: 5.9 km there and back, 457 m up and down, 2:30 h, Media, between 1,364 m and 1,804 m (Madonna di Campiglio APT on Outdooractive).',
    photo: {
      ...BYSA4, ...img('trentino-805630746.jpg'),
      file: 'Sentiero - Malga Movlina, Comano Terme, Trento, Italia - 19 Giugno 2023.jpg',
      creator: 'Giorgio Galeotti',
      date: '19 June 2023',
      distance: 1,
      credit: 'The track across the meadows to Malga Movlina, at the top of the walk',
      alt: 'A gravel track runs across a green meadow full of yellow flowers towards the long low buildings of a mountain farm, with dark spruce woods and cloudy mountains behind',
    },
    shade: 53,
    heat: 'moderate',
    hazards: [
      'About 4 km of the path is graded T2 (mountain path): wear proper shoes and take the steeper stretches slowly with your dog',
      'Cattle graze around Malga Movlina in summer: keep your dog on a short lead near the herd and away from calves',
    ],
    terrainType: 'Forest road, then a mountain path and meadows',
    shadeDesc: 'Shaded in the beech woods on the forest road; the upper path and the meadows of Malga Movlina are open.',
    terrainDesc: 'A walk in the Val d’Algone, one of the quietest valleys of the Adamello Brenta park. A forest road climbs through beech woods from Malga Nambi, then a path leads on to the meadows of Malga Movlina, a natural terrace looking across to the Brenta Dolomites and the Adamello–Presanella. The board recommends it in the late afternoon, for the sunset light on the peaks.',
    waterDesc: 'The page lists no fountain on the way; Malga Nambi has an agritur at the start. Bring water and a bowl for your dog.',
    tips: 'Drive up the Val d’Algone road to Malga Nambi: 5.9 km there and back to Malga Movlina, about 2 h 30. The board suggests timing it for sunset at the top; bring a torch for the way down. From May to September; snow can close the valley in other months.',
    desc: 'A walk up the Val d’Algone, in the Adamello Brenta park, from Malga Nambi through the beech woods to the meadow terrace of Malga Movlina, with a view of the Brenta Dolomites, and back the same way. 5.9 km, about 2 h 30.',
    dogNotes: 'Keep your dog on a lead all the way: the Parco Naturale Adamello Brenta requires dogs on a lead at all times anywhere in the park. Cattle graze at Malga Movlina in summer.',
    sources: [PNAB_RULE, 'Comune di Comano Terme: no police or animal regulation with a dog rule was found online; the park’s lead rule covers the whole walk'],
    links: PNAB_LINKS,
    line: { km: 5.9, ascent: 457, time: '2:30', thereAndBack: false },
    itName: 'Val d’Algone: da Malga Nambi a Malga Movlina',
    it: {
      gloss: 'una strada forestale e poi un sentiero tra le faggete della Val d’Algone, da Malga Nambi fino alla terrazza di prati di Malga Movlina, con un’ampia vista sulle Dolomiti di Brenta e sull’Adamello–Presanella, e ritorno per la stessa via',
      desc: 'Una passeggiata in Val d’Algone, nel Parco Adamello Brenta, da Malga Nambi tra le faggete fino alla terrazza di prati di Malga Movlina, con vista sulle Dolomiti di Brenta, e ritorno per la stessa via. 5,9 km, circa 2 h 30.',
      tips: 'Sali in auto lungo la strada della Val d’Algone fino a Malga Nambi: 5,9 km tra andata e ritorno fino a Malga Movlina, circa 2 h 30. L’APT consiglia di arrivare in cima al tramonto; porta una pila per la discesa. Da maggio a settembre; negli altri mesi la valle può essere chiusa dalla neve.',
      terrainType: 'Strada forestale, poi sentiero di montagna e prati',
      shadeDesc: 'All’ombra nelle faggete lungo la strada forestale; il sentiero alto e i prati di Malga Movlina sono scoperti.',
      terrainDesc: 'Una passeggiata in Val d’Algone, una delle valli più tranquille del Parco Adamello Brenta. Una strada forestale sale tra le faggete da Malga Nambi, poi un sentiero porta ai prati di Malga Movlina, una terrazza naturale affacciata sulle Dolomiti di Brenta e sull’Adamello–Presanella. L’APT la consiglia nel tardo pomeriggio, per la luce del tramonto sulle cime.',
      waterDesc: 'La pagina non indica fontane lungo il percorso; a Malga Nambi, alla partenza, c’è un agritur. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: il Parco Naturale Adamello Brenta impone di tenere sempre i cani al guinzaglio in tutto il territorio del Parco. D’estate a Malga Movlina pascolano i bovini.',
      startLabel: 'Malga Nambi in Val d’Algone, la partenza indicata',
      alt: 'Una strada sterrata attraversa un prato verde pieno di fiori gialli verso gli edifici bassi e lunghi di una malga, con boschi scuri di abeti e montagne tra le nuvole sullo sfondo',
      credit: 'La strada tra i prati verso Malga Movlina, in cima al percorso',
      start: 'Sali in auto lungo la strada della Val d’Algone fino a Malga Nambi, una malga ristrutturata con agritur, dove parte il percorso.',
      sequence: 'Da Malga Nambi segui la strada forestale che sale tra le faggete della Val d’Algone. Dove finisce, prosegui sul sentiero, che sale ai prati aperti e alla terrazza naturale di Malga Movlina, con la vista sulle Dolomiti di Brenta e sull’Adamello–Presanella. Torna per la stessa via.',
      switches: 'Strada forestale da Malga Nambi tra le faggete; il sentiero fino ai prati; Malga Movlina; ritorno per la stessa via.',
      hazards: [
        'Circa 4 km del sentiero sono di grado T2 (sentiero di montagna): porta scarpe adatte e affronta con calma i tratti più ripidi insieme al cane',
        'D’estate intorno a Malga Movlina pascolano i bovini: tieni il cane al guinzaglio corto vicino alla mandria e lontano dai vitelli',
      ],
    },
  },
  {
    id: 'campiglio-bissina-passo-campo',
    oa: 805957221,
    source: CAMPIGLIO,
    name: 'From the Malga Bissina dam to Passo Campo by the Lago di Campo',
    slug: 'malga-bissina-lago-di-campo-passo-campo',
    gloss: 'SAT path 242 from the Malga Bissina dam in the Val di Daone, among sparse larches to the Lago di Campo below the jagged Sega d’Arno ridge, and on up to Passo Campo at 2,301 m, and back the same way',
    pageName: 'Diga di Malga Bissina – Passo Campo',
    loop: false,
    quote: 'Media · Distanza 3,4 km · Durata 2:00 h · Salita 471 m · Discesa 39 m · Punto più alto 2.301 m · Punto più basso 1.829 m',
    area: 'Malga Bissina dam – Lago di Campo – Passo Campo (Val di Daone, Adamello Brenta park)',
    km1: 3.4,
    distance: 6.8,
    elevation: 510,
    hours: '3.58',
    comment: 'One way on the board’s page (3.4 km, 471 m up and 39 m down, 2:00 h), with no return given: built there and back on the same path (owner rule of 12 November 2026): 6.8 km, 510 m up and down, about 3 h 35 measured by ORMA (DIN 33466). Park: Parco Naturale Adamello Brenta (Art. 28 c.6 c: dogs always on a lead); the last few metres at Passo Campo touch Lombardy’s Parco Regionale dell’Adamello on OSM (3 of 215 points): the lead stays on. Commune: Valdaone (no regulation of its own online; the former Comune di Daone’s 2001 animal regulation, Art. 9, asks for a lead only in the village). Natura 2000 not checked (EEA down 2–3 Dec 2026); the park’s lead rule already applies. Roads: 110 m of the dam service road at the start; the rest SAT 242 path and track. OSM sac_scale: hiking (T1) on the path; the last stretch to the pass follows red-and-white marks on bare rock: caution line. Not the live Val di Fumo walk (malga-bissina-val-di-fumo), which goes the other way from the dam. Top 2,301 m: summer only. Photo: SAT 242 above the dam, Commons (Panoramio), 30 m from the line.',
    startLabel: 'The car park at the Malga Bissina dam (Pozza Cava, 1,800 m), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Drive up the Val di Daone to the large car park by the Malga Bissina dam (Pozza Cava, about 1,800 m), at the entrance to the Val di Fumo.',
      sequence: 'Take the path on the far side of the car park from its entrance, SAT 242, heading away from the Val di Fumo. At the junction in a wide clearing, turn left for the Lago di Campo and stay on SAT 242 past the turn for path 245. After a short descent the path climbs steadily among sparse larches, with views of the Breguzzo peaks and Carè Alto, to the basin of the Lago di Campo below the Sega d’Arno ridge. Follow the north shore past the ruins of Malga di Campo, then the red-and-white marks painted on the bare rock up to Passo Campo. Come back the same way.',
      switches: 'SAT 242 from the Pozza Cava car park; left at the clearing for the Lago di Campo; past the path 245 turn; up among the larches to the Lago di Campo; along the north shore past Malga di Campo; the marked trace on bare rock to Passo Campo; back the same way.',
    },
    routeNumbers: 'SAT 242 from the Malga Bissina dam to the Lago di Campo and Passo Campo, and back the same way.',
    shapeNote: 'Madonna di Campiglio APT publishes this walk one way, up from the Malga Bissina dam to Passo Campo (3.4 km, 471 m up, 2:00 h), and gives no return. ORMA walks it there and back on the same path: 6.8 km with 510 m up and 510 m down (the published up and down added). The time, about 3 h 35, is measured by ORMA (DIN 33466), not the board’s.',
    elevationText: 'Official one way: 3.4 km, 471 m up and 39 m down, 2:00 h, Media, between 1,829 m and 2,301 m (Madonna di Campiglio APT on Outdooractive). There and back on the same path: 6.8 km, 510 m up and down; about 3 h 35 measured by ORMA (DIN 33466), since the board times the walk one way only.',
    photo: {
      ...BY3, ...img('trentino-805957221.jpg'),
      file: 'Lago di Bissina - panoramio.jpg',
      creator: 'qwesy qwesy',
      date: '30 June 2011',
      distance: 30,
      credit: 'SAT path 242 above the Malga Bissina dam, at the start of the walk',
      alt: 'A stony path with a red-and-white waymark on a boulder runs down through green shrubs and larches, high above a long concrete dam and a pale blue reservoir in a wooded valley',
    },
    shade: 19,
    heat: 'low',
    hazards: [
      'The last stretch to Passo Campo follows painted marks on bare rock: watch your dog’s footing there, and turn back at the lake if it struggles',
      'The top is at 2,301 m: snow can lie on the pass until early summer and come back in October; check conditions before you go',
      'The path is mostly open above the trees: bring water, and shade for your dog on hot days',
    ],
    terrainType: 'Mountain path, the last stretch on bare rock',
    shadeDesc: 'Mostly open: sparse larches on the climb to the Lago di Campo, then bare rock and grass up to the pass.',
    terrainDesc: 'A walk from the Malga Bissina dam, at the gate of the Val di Fumo (“Little Canada”, for its many waters), up SAT path 242 among sparse larches to the Lago di Campo, which mirrors the jagged Sega d’Arno ridge, and on along the lake past the ruins of Malga di Campo to Passo Campo, on the border with Lombardy. Views of the Breguzzo peaks and Carè Alto. The board says the larches around the lake are at their best in autumn, when they turn gold.',
    waterDesc: 'The Lago di Campo is halfway; the page lists no fountain. Bring water and a bowl for your dog, and keep it out of the cold lake.',
    tips: 'Park at the Malga Bissina dam (Pozza Cava): 3.4 km one way to Passo Campo, as the board lists, and the same way back, about 3 h 35 in all by ORMA’s estimate. Summer to early autumn; the lake makes a good turning point if the last rocky stretch is too much.',
    desc: 'A climb from the Malga Bissina dam in the Val di Daone, among the larches to the Lago di Campo and on to Passo Campo at 2,301 m, and back the same way. The board lists 3.4 km one way; there and back it is 6.8 km, about 3 h 35.',
    dogNotes: 'Keep your dog on a lead all the way: the Parco Naturale Adamello Brenta requires dogs on a lead at all times anywhere in the park, and at the pass the line reaches Lombardy’s Adamello park.',
    sources: [PNAB_RULE, 'Comune di Valdaone: no police or animal regulation is published online; the former Comune di Daone’s Regolamento per la detenzione e circolazione di animali (DCC 29 of 10 May 2001), Art. 9, asks for a lead only in the village'],
    links: PNAB_LINKS,
    line: { km: 6.8, ascent: 510, time: '3:35' },
    itName: 'Dalla diga di Malga Bissina al Passo Campo per il Lago di Campo',
    it: {
      gloss: 'il sentiero SAT 242 dalla diga di Malga Bissina in Val di Daone, tra radi larici fino al Lago di Campo sotto la cresta frastagliata della Sega d’Arno, e su fino al Passo Campo a 2.301 m, e ritorno per la stessa via',
      desc: 'Una salita dalla diga di Malga Bissina in Val di Daone, tra i larici fino al Lago di Campo e poi al Passo Campo a 2.301 m, e ritorno per la stessa via. L’APT indica 3,4 km di sola andata; andata e ritorno sono 6,8 km, circa 3 h 35.',
      tips: 'Parcheggia alla diga di Malga Bissina (Pozza Cava): 3,4 km di sola andata fino al Passo Campo, come indica l’APT, e ritorno per la stessa via, circa 3 h 35 in tutto secondo la stima di ORMA. Dall’estate all’inizio dell’autunno; il lago è un buon punto per tornare indietro se l’ultimo tratto su roccia è troppo impegnativo.',
      terrainType: 'Sentiero di montagna, l’ultimo tratto su roccia',
      shadeDesc: 'Per lo più scoperto: radi larici nella salita al Lago di Campo, poi roccia ed erba fino al passo.',
      terrainDesc: 'Una salita dalla diga di Malga Bissina, alle porte della Val di Fumo (il “Piccolo Canada”, per le sue tante acque), lungo il sentiero SAT 242 tra radi larici fino al Lago di Campo, sul cui specchio si riflette la cresta frastagliata della Sega d’Arno, e poi lungo il lago oltre i ruderi della Malga di Campo fino al Passo Campo, al confine con la Lombardia. Vista sulle cime di Breguzzo e sul Carè Alto. L’APT ricorda che i larici intorno al lago danno il meglio in autunno, quando si tingono d’oro.',
      waterDesc: 'Il Lago di Campo è a metà strada; la pagina non indica fontane. Porta acqua e una ciotola per il cane, e tienilo fuori dal lago freddo.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: il Parco Naturale Adamello Brenta impone di tenere sempre i cani al guinzaglio in tutto il territorio del Parco, e al passo il percorso raggiunge il Parco dell’Adamello lombardo.',
      startLabel: 'Il parcheggio alla diga di Malga Bissina (Pozza Cava, 1.800 m), la partenza indicata',
      alt: 'Un sentiero sassoso con un segnavia bianco e rosso su un masso scende tra arbusti verdi e larici, molto sopra una lunga diga di cemento e un lago azzurro chiaro in una valle boscosa',
      credit: 'Il sentiero SAT 242 sopra la diga di Malga Bissina, alla partenza del percorso',
      start: 'Sali in auto in Val di Daone fino al grande parcheggio presso la diga di Malga Bissina (Pozza Cava, circa 1.800 m), alle porte della Val di Fumo.',
      sequence: 'Imbocca il sentiero sul lato del parcheggio opposto all’ingresso, il SAT 242, in direzione opposta alla Val di Fumo. Al crocevia presso un’ampia radura gira a sinistra per il Lago di Campo e resta sul SAT 242 oltre il bivio per il sentiero 245. Dopo un breve tratto in discesa il sentiero sale costante tra radi larici, con vista sulle cime di Breguzzo e sul Carè Alto, fino alla conca del Lago di Campo sotto la cresta della Sega d’Arno. Segui la sponda settentrionale oltre i ruderi della Malga di Campo, poi i segnavia bianchi e rossi dipinti sulla roccia fino al Passo Campo. Torna per la stessa via.',
      switches: 'Il SAT 242 dal parcheggio di Pozza Cava; a sinistra alla radura per il Lago di Campo; oltre il bivio del 245; su tra i larici fino al Lago di Campo; lungo la sponda nord oltre la Malga di Campo; la traccia segnata sulla roccia fino al Passo Campo; ritorno per la stessa via.',
      hazards: [
        'L’ultimo tratto fino al Passo Campo segue i segnavia dipinti sulla roccia nuda: lì fai attenzione a dove mette le zampe il cane, e torna indietro dal lago se fa fatica',
        'La cima è a 2.301 m: la neve può restare sul passo fino a inizio estate e tornare in ottobre; informati sulle condizioni prima di partire',
        'Il sentiero è per lo più scoperto sopra il bosco: porta acqua, e ombra per il cane nelle giornate calde',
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
  batch: 'APT Madonna di Campiglio batch 1 (Val d’Algone, Bissina – Passo Campo)',
  at: '2026-12-03T00:30:00.000Z',
  source: { ...CAMPIGLIO, tag: 'tourist board', header: () => 'APT Madonna di Campiglio batch 1, board walks on Outdooractive (backoffice scouting lane, queue row 12)' },
  countNote: 'with two Trentino walks from Madonna di Campiglio APT: the Val d’Algone from Malga Nambi to Malga Movlina, and the Malga Bissina dam to Passo Campo by the Lago di Campo (one way on the board’s page, walked there and back).',
  walks,
};

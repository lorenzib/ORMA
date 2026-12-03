// APT Rovereto Vallagarina Monte Baldo batch 1, from the 3 December 2026 screen of the APT Rovereto pool on Outdooractive
// (queue row 24: 109 walks found by pool discovery on 2 December; 63 of them were already screened in the November
// Trentino OA screen, 34 are over the published size limits). Of the 12 new ones, three are built: the Forra del Lupo
// trench loop above Terragnolo, the Monte Baldo peace path from Polsa (Corno della Paura and Monte Vignola), and the
// hermitage and lake of San Colombano above Rovereto (a winter walk). None of the three pages has a closure or a
// segnalazione. Held: the Ventrar path (graded T5 on the page), the San Rocco stages 2 and 4 (one-way, too long as a
// there-and-back), not drawable from the board line: Monte Altissimo, Bes – Corna Piana, San Rocco stage 3,
// Valgrande–Cengio Bianco, the City Trek of Peace; photo-only hold for the backoffice sheet: Malga Campo from the
// Rifugio Graziani (no photo on the line).
// San Colombano is built from rovereto-1/66459793.gpx: the board line with guide points 2-4 and 6-8 dropped, which
// routed a 21 m stub by a power pylon at the car park; the hermitage stairway spur at km 0.16 is kept as a side trip.
// The two Monte Baldo detours (Corno della Paura, Monte Vignola) are the page's own and are declared as side trips.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const APT = {
  name: 'APT Rovereto Vallagarina Monte Baldo',
  publisher: 'APT Rovereto Vallagarina Monte Baldo (on Outdooractive)',
  operator: 'APT Rovereto Vallagarina Monte Baldo',
  authority: 'APT Rovereto Vallagarina Monte Baldo',
  portal: 'APT Rovereto Vallagarina Monte Baldo on Outdooractive',
};

const FOLGARIA_REG = 'https://www.comune.folgaria.tn.it/content/download/572/8142/2/21%2B-%2BRegolamento%2BPolizia%2BUrbana.pdf';
const BRENTONICO_REG = 'https://www.comune.brentonico.tn.it/content/download/1402/27696/1/Regolamento+per+la+detenzione+e+circolazione+di+animali+14.05.2009.pdf';
const AVIO_REG = 'https://www.comune.avio.tn.it/content/download/601/10835/3/58%2B-%2BRegolamento%2Bper%2Bdetenzione%2Be%2Bcircolazione%2Bdi%2Banimali%2Bdel%2BComune%2Bdi%2BAvio.pdf';
const TRAMBILENO_REG = 'https://www.comune.trambileno.tn.it/content/download/853/14078/2/23015_Delibera%2BC_Allegato_Regolamento%2Banimali%2BTrambileno_definitivo.pdf';
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `rovereto-1/img/${file}` });

const walks = [
  {
    id: 'terragnolo-forra-del-lupo',
    oa: 17867511,
    source: APT,
    name: 'The Forra del Lupo trench loop from Zencheri',
    slug: 'percorso-forra-del-lupo-da-zencheri',
    gloss: 'a loop from Zencheri above the Terragnolo valley up through the wood to the Forra del Lupo, a long Austro-Hungarian First World War trench cut into the rock along the ridge between Terragnolo and Folgaria, past observation posts, caves and the ruins of the Serrada fort barracks, and back down to Zencheri',
    pageName: 'Il percorso della Forra del Lupo',
    loop: true,
    quote: 'Distanza 5,4 km · Durata 2:54 h · Salita 535 m · Discesa 528 m · Difficoltà Difficile · Stato Aperto',
    area: 'Zencheri – Forra del Lupo – Caserme di pace del Forte Serrada (Terragnolo and Folgaria)',
    km1: 5.4,
    distance: 5.4,
    elevation: 535,
    hours: '2.9',
    comment: 'A loop, as the board draws it: the line starts and ends at Zencheri, 157 m apart, and the builder reads it as a clean line with nothing walked twice. Communes: Terragnolo (Regolamento di polizia urbana of 1931 and polizia rurale: no lead rule outside fair days) and Folgaria along the trench (Regolamento di polizia urbana, Art. 36 c.1 b: dogs on a lead along streets and other places open to the public; Ordinance 78/2026 ran only to 30 September 2026): lead line. No park, reserve or Natura 2000 site. Roads: none; OSM tags the whole 5.3 km as path. Grade Difficile on the page; OSM marks the whole line mountain_hiking (T2), no T3: caution line. The page says the trench is safe to walk today. High point 1,493 m: not a winter walk.',
    startLabel: 'Zencheri, the hamlet of Terragnolo where the page says to park, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Rovereto take the road towards Noriglio and Terragnolo (Via dei Colli, SP2) and go on along the SP138 into the Terragnolo valley. Park at Zencheri, the hamlet where the walk starts.',
      sequence: 'From Zencheri follow the old Trogari road up to the village, then turn left and walk along the trenches of the Forra del Lupo, on the ridge between Terragnolo and Folgaria, to the hamlet of Cogola. The trench is cut between high rock walls and passes rails, observation posts and caves looking out over drops and steep slopes towards the Pasubio. Come back down the road past the climbing wall to Zencheri. Place-name signs, photos and historical boards line the way.',
      switches: 'The old Trogari road up from Zencheri; left into the trenches of the Forra del Lupo along the ridge; the observation posts and caves; on to Cogola; back down the road past the climbing wall to Zencheri.',
    },
    routeNumbers: 'From Zencheri up the old Trogari road, left along the trenches of the Forra del Lupo to Cogola, and back down the road past the climbing wall to Zencheri.',
    shapeNote: 'A loop, as APT Rovereto Vallagarina Monte Baldo draws it: up to the ridge, along the Forra del Lupo trenches and back down to Zencheri (5.4 km, 2:54 h).',
    elevationText: 'Official: 5.4 km, 535 m up and 528 m down, 2:54 h, Difficile, between 957 m and 1,493 m (APT Rovereto Vallagarina Monte Baldo on Outdooractive).',
    photo: {
      ...BYSA4, ...img('trentino-17867511.jpg'),
      file: 'Forra del Lupo 4.jpg',
      creator: 'Llorenzi',
      date: '3 November 2017',
      distance: 0,
      credit: 'The trench of the Forra del Lupo, cut between the rock walls, on the walk',
      alt: 'A narrow path runs into a deep cleft between tall layered limestone walls topped with grass and bare trees, under a blue sky',
    },
    shade: 80,
    heat: 'moderate',
    hazards: [
      'The page grades the walk Difficile and OSM marks the whole line as a mountain path (T2): wear proper shoes and take the rocky trench stretches slowly with your dog',
      'The trench and its observation posts look out over drops and steep slopes: keep your dog on a short lead there and out of the caves',
    ],
    terrainType: 'Mountain paths and a trench path cut in the rock',
    shadeDesc: 'Mostly in the wood; more open at the observation posts on the ridge.',
    terrainDesc: 'The Forra del Lupo, the “Wolfsschlucht” of the Austro-Hungarian army, is a long ridge of First World War trenches on the border between Terragnolo and Folgaria. The front-line trench was manned in 1915 by the Standschützen of Folgaria, with the Italian troops below in Terragnolo, and was brought back to light only in 2014, thanks to the paintings of Albin Egger and the photos of the officer Ludwig Fasser. Today the path runs safely through the narrow passage between high rock walls, past rails, observation posts and caves looking out towards the Pasubio.',
    waterDesc: 'OSM maps drinking water at the start in Zencheri and a water point near the Serrada barracks ruins at about km 3. Carry water and a bowl for your dog.',
    tips: 'Park at Zencheri: 5.4 km with 535 m of climb, about 3 h. The loop can be walked either way; children like the old castle nearby.',
    desc: 'A loop from Zencheri above the Terragnolo valley to the Forra del Lupo, a First World War trench cut between rock walls on the ridge between Terragnolo and Folgaria, past observation posts and caves, and back down to Zencheri. 5.4 km, about 3 h.',
    dogNotes: 'Keep your dog on a lead: Folgaria’s police regulation requires one along streets and in places open to the public, and the trench path runs on the border between Terragnolo and Folgaria.',
    sources: [
      'Comune di Folgaria, Regolamento di polizia urbana, Art. 36 “Cani”, c. 1 b: dogs are led on a lead along streets and other places that are public or open to the public; in urban areas and places open to the public the lead is at most 1.5 m',
      'Comune di Terragnolo, Regolamento di polizia urbana and Regolamento di polizia rurale: a lead only on fair and market days in the villages; no other dog rule',
    ],
    links: [{ label: 'Comune di Folgaria, Regolamento di polizia urbana (PDF), Art. 36', url: FOLGARIA_REG }],
    line: { km: 5.4, ascent: 535, time: '2:54' },
    itName: 'Il percorso della Forra del Lupo da Zencheri',
    it: {
      gloss: 'un anello da Zencheri sopra la valle di Terragnolo, su nel bosco fino alla Forra del Lupo, una lunga trincea austro-ungarica della Prima guerra mondiale scavata nella roccia lungo la cresta tra Terragnolo e Folgaria, oltre osservatori, grotte e i ruderi delle caserme del forte Serrada, e ritorno a Zencheri',
      desc: 'Un anello da Zencheri sopra la valle di Terragnolo fino alla Forra del Lupo, una trincea della Prima guerra mondiale scavata tra pareti di roccia sulla cresta tra Terragnolo e Folgaria, oltre osservatori e grotte, e ritorno a Zencheri. 5,4 km, circa 3 h.',
      tips: 'Parcheggia a Zencheri: 5,4 km con 535 m di dislivello, circa 3 h. Il giro si può fare in entrambi i sensi; ai bambini piace il vecchio castello vicino.',
      terrainType: 'Sentieri di montagna e un sentiero in trincea scavato nella roccia',
      shadeDesc: 'Quasi tutto nel bosco; più aperto agli osservatori sulla cresta.',
      terrainDesc: 'La Forra del Lupo, la “Wolfsschlucht” dell’esercito austro-ungarico, è una lunga cresta di trincee della Prima guerra mondiale al confine tra Terragnolo e Folgaria. La trincea di prima linea fu presidiata nel 1915 dagli Standschützen di Folgaria, con le truppe italiane più in basso a Terragnolo, ed è stata riportata alla luce solo nel 2014 grazie ai dipinti di Albin Egger e alle foto dell’ufficiale Ludwig Fasser. Oggi il percorso attraversa in sicurezza lo stretto passaggio tra alte pareti rocciose, oltre rotaie, osservatori e grotte affacciati verso il Pasubio.',
      waterDesc: 'OSM indica acqua potabile alla partenza a Zencheri e un punto d’acqua vicino ai ruderi delle caserme del Serrada, verso il km 3. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio: il regolamento di polizia urbana di Folgaria lo richiede lungo le vie e nei luoghi aperti al pubblico, e il sentiero della trincea corre sul confine tra Terragnolo e Folgaria.',
      startLabel: 'Zencheri, la frazione di Terragnolo dove la pagina indica di parcheggiare, la partenza ufficiale',
      alt: 'Uno stretto sentiero entra in una profonda fenditura tra alte pareti di calcare stratificato coronate d’erba e alberi spogli, sotto un cielo azzurro',
      credit: 'La trincea della Forra del Lupo, scavata tra le pareti di roccia, sul percorso',
      start: 'Da Rovereto prendi la strada per Noriglio e Terragnolo (via dei Colli, SP2) e prosegui sulla SP138 nella valle di Terragnolo. Parcheggia a Zencheri, la frazione da cui parte il percorso.',
      sequence: 'Da Zencheri segui la vecchia strada dei Trogari fino al paese, poi svolta a sinistra e percorri le trincee della Forra del Lupo, sulla cresta tra Terragnolo e Folgaria, fino al borgo di Cogola. La trincea è scavata tra alte pareti rocciose e passa accanto a rotaie, osservatori e grotte che si affacciano su dirupi e pendii ripidi verso il Pasubio. Rientra lungo la strada dal muro di arrampicata fino a Zencheri. Lungo il percorso ci sono indicazioni dei toponimi, foto e pannelli storici.',
      switches: 'La vecchia strada dei Trogari da Zencheri; a sinistra nelle trincee della Forra del Lupo lungo la cresta; gli osservatori e le grotte; avanti fino a Cogola; giù per la strada dal muro di arrampicata fino a Zencheri.',
      hazards: [
        'La pagina classifica il percorso Difficile e OSM segna tutta la linea come sentiero di montagna (T2): porta scarpe adatte e affronta con calma i tratti rocciosi della trincea insieme al cane',
        'La trincea e i suoi osservatori si affacciano su dirupi e pendii ripidi: lì tieni il cane al guinzaglio corto e fuori dalle grotte',
      ],
    },
  },
  {
    id: 'brentonico-polsa-corno-della-paura',
    oa: 13833250,
    source: APT,
    name: 'The Monte Baldo peace path from Polsa: Corno della Paura and Monte Vignola',
    slug: 'lungo-la-storia-del-baldo-da-polsa',
    gloss: 'a loop from Polsa di Brentonico over the pastures of Malga Susine to the Bocca d’Ardole, with a short detour to the First World War tunnels and gun positions on the Corno della Paura, then along the old military road above the Adige valley to Monte Vignola and its Austrian forts, and an easy descent back to Polsa',
    pageName: 'Lungo la storia del Baldo',
    loop: true,
    quote: 'Distanza 10,6 km · Durata 4:35 h · Salita 659 m · Discesa 658 m · Difficoltà Media · “Un percorso ad anello, privo di particolari difficoltà”',
    area: 'Polsa – Malga Susine – Bocca d’Ardole – Corno della Paura – Monte Vignola (Brentonico and Avio, Monte Baldo)',
    km1: 10.6,
    distance: 10.6,
    elevation: 659,
    hours: '4.58',
    comment: 'A loop with two short out-and-back detours, as the board draws it: from the Bocca d’Ardole up to the Corno della Paura and back (1.42–3.44 km) and up to the top of Monte Vignola and its forts and back (6.45–7.50 km), declared as walked twice. Communes: Brentonico (Regolamento per la detenzione e circolazione di animali, 2009, Art. 9 and 11) and Avio at the Corno della Paura (Regolamento per la detenzione e circolazione di animali, Art. 9 and 11): lead line. Protected: Parco naturale locale Monte Baldo (76 of 160 samples) and ZSC/ZPS IT3120095 Bocca d’Ardole – Corno della Paura (65 of 160), no dog rule of their own. Roads: none in OSM (tracks and paths); the page counts 4 km of asphalt on the old military road: hazard line. Grade Media; OSM tags no T2 (3.5 km hiking, the rest untagged tracks); the page warns that some stretches of the military road are exposed: hazard line. High point 1,582 m: not a winter walk.',
    startLabel: 'The square in front of Camping Polsa, where the road ends, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From the Rovereto Sud motorway exit follow the signs for Mori, then for the Altopiano di Brentonico on the SP3. Go through Brentonico and at the fork keep left for Polsa di Brentonico. Drive to the end of the road, at the square in front of Camping Polsa, and park there. There is no regular bus to Polsa; in summer a shuttle bus runs two days a week from Brentonico.',
      sequence: 'From Camping Polsa follow the signs for Malga Susine across the pastures until you reach the dirt road. Keep right for the Bocca d’Ardole and the Corno della Paura. At the Bocca d’Ardole, with its view over the Vallagarina and the castle of Avio, take the short detour to the military tunnels cut into the rock of the Corno della Paura and the gun positions on the top, and come back to the saddle. Then walk the old military road above the Adige valley, avoiding the turn for Malga Susine and going straight on towards Vignola, to Monte Vignola and its Austrian forts. At the military fortifications keep left and walk down to the campsite.',
      switches: 'The signs for Malga Susine from Camping Polsa; right on the dirt road for the Bocca d’Ardole; the detour up the Corno della Paura and back; straight on along the military road towards Vignola, past the turn for Malga Susine; Monte Vignola and its forts; left at the fortifications down to the campsite.',
    },
    routeNumbers: 'From Polsa over the Malga Susine pastures to the Bocca d’Ardole, the detour to the Corno della Paura, the old military road to Monte Vignola, and down to Polsa.',
    shapeNote: 'A loop with two short detours, as APT Rovereto Vallagarina Monte Baldo draws it: from Polsa to the Bocca d’Ardole and the Corno della Paura, along the military road to Monte Vignola and back down to Polsa (10.6 km, 4:35 h).',
    elevationText: 'Official: 10.6 km, 659 m up and 658 m down, 4:35 h, Media, between 1,298 m and 1,582 m (APT Rovereto Vallagarina Monte Baldo on Outdooractive).',
    sideTrips: [
      { km: 2.44, note: 'The short detour from the Bocca d’Ardole up to the tunnels and gun positions of the Corno della Paura and back (“con una breve deviazione”).' },
      { km: 6.99, note: 'Up to the top of Monte Vignola, its cross and its forts, and back to the military road.' },
    ],
    walkedTwice: [
      { from: 1.42, to: 3.44, note: 'The short detour from the Bocca d’Ardole up to the tunnels and gun positions of the Corno della Paura and back, as the page’s directions go (“con una breve deviazione”).' },
      { from: 6.45, to: 7.5, note: 'Up to the top of Monte Vignola, its cross and its forts, and back to the military road.' },
    ],
    photo: {
      ...BYSA4, ...img('trentino-13833250.jpg'),
      file: 'Corno della Paura.jpg',
      creator: 'Aesiae',
      date: '7 May 2023',
      distance: 49,
      credit: 'The remains of the First World War gun position on the top of the Corno della Paura, on the detour',
      alt: 'The round stone base of an old gun position on a grassy summit, with a low rock outcrop and a wire fence at the edge, under a grey sky',
    },
    shade: 5,
    heat: 'high',
    hazards: [
      'The page warns that some stretches of the old military road are exposed: keep your dog close on the edge',
      'Parts of the old military road are paved, and it reaches the malghe: keep your dog close if a vehicle comes',
      'The pastures of Malga Susine, Malga Vignola and Malga Montagnola are grazed in summer: keep your dog on a short lead near cattle',
      'Almost no shade on the whole loop: on warm days start early and carry water for your dog',
    ],
    terrainType: 'Pasture paths, dirt roads and an old military road',
    shadeDesc: 'Open almost all the way across the pastures and along the military road; a short stretch of beech wood near the end.',
    terrainDesc: 'The peace path on Monte Baldo, above the Vallagarina. From the pastures of Malga Susine it reaches the Bocca d’Ardole, with a view over the Vallagarina and the village of Avio below its medieval castle, and a short detour leads to the military tunnels cut into the rock walls of the Corno della Paura and the gun positions on its top. The way back follows the old military road high above the Adige valley to Monte Vignola and its Austrian forts. In spring look for the red lilies, blue gentians and orchids in the meadows, alpenrose and bilberry along the way and, on the highest rocks, the rare silvery cranesbill.',
    waterDesc: 'The page names no fountain, and OSM maps only old rainwater cisterns at the forts and a cattle watering place near Malga Vignola: carry plenty of water and a bowl for your dog. The restaurant at Camping Polsa is at the start.',
    tips: 'Start at Camping Polsa: 10.6 km with 659 m of climb, about 4 h 30. The path is in full sun all the way: bring cool drinks for you and your dog.',
    desc: 'A loop on Monte Baldo from Polsa di Brentonico over the Malga Susine pastures to the Bocca d’Ardole and the Great War tunnels and gun positions of the Corno della Paura, then along the old military road high above the Adige valley to Monte Vignola and its forts, and back down to Polsa. 10.6 km, about 4 h 30.',
    dogNotes: 'Keep your dog on a lead: the animal regulations of Brentonico and Avio require one in places open to the public and on paths reserved for walking.',
    sources: [
      'Comune di Brentonico, Regolamento per la detenzione e circolazione di animali (14 May 2009), Art. 9 c. 1: in squares, streets and places open to public transit dogs must always be kept on a lead; Art. 11: in places reserved for walking and pedestrian transit dogs must always be led on a lead',
      'Comune di Avio, Regolamento per la detenzione e circolazione di animali, Art. 9: in squares, streets and places open to public transit dogs are always kept on a lead; Art. 11: in places reserved for walking and pedestrian transit dogs are always led on a lead able to hold them',
      'Parco naturale locale Monte Baldo and ZSC/ZPS IT3120095 Bocca d’Ardole – Corno della Paura: no dog rule of their own published online',
    ],
    links: [
      { label: 'Comune di Brentonico, Regolamento per la detenzione e circolazione di animali (PDF), Art. 9 and 11', url: BRENTONICO_REG },
      { label: 'Comune di Avio, Regolamento per la detenzione e circolazione di animali (PDF), Art. 9 and 11', url: AVIO_REG },
    ],
    line: { km: 10.6, ascent: 659, time: '4:35' },
    itName: 'Lungo la storia del Baldo da Polsa: Corno della Paura e Monte Vignola',
    it: {
      gloss: 'un anello da Polsa di Brentonico sui pascoli di Malga Susine fino a Bocca d’Ardole, con una breve deviazione alle gallerie e alle postazioni della Prima guerra mondiale sul Corno della Paura, poi lungo la vecchia strada militare sopra la valle dell’Adige fino al Monte Vignola e ai suoi forti austriaci, e una facile discesa a Polsa',
      desc: 'Un anello sul Monte Baldo da Polsa di Brentonico, sui pascoli di Malga Susine fino a Bocca d’Ardole e alle gallerie e postazioni della Grande guerra del Corno della Paura, poi lungo la vecchia strada militare sopra la valle dell’Adige fino al Monte Vignola e ai suoi forti, e ritorno a Polsa. 10,6 km, circa 4 h 30.',
      tips: 'Parti dal Camping Polsa: 10,6 km con 659 m di dislivello, circa 4 h 30. Il sentiero è tutto al sole: porta bevande fresche per te e per il cane.',
      terrainType: 'Sentieri nei pascoli, strade sterrate e una vecchia strada militare',
      shadeDesc: 'Scoperto quasi ovunque, sui pascoli e lungo la strada militare; un breve tratto nella faggeta verso la fine.',
      terrainDesc: 'Il percorso della pace sul Monte Baldo, sopra la Vallagarina. Dai pascoli di Malga Susine si raggiunge Bocca d’Ardole, con la vista sulla Vallagarina e sul paese di Avio dominato dal castello medievale, e una breve deviazione porta alle gallerie militari scavate nelle pareti del Corno della Paura e alle postazioni d’artiglieria sulla cima. Il ritorno segue la vecchia strada militare alta sulla valle dell’Adige fino al Monte Vignola e alle sue fortezze austriache. In primavera cerca nei prati il giglio rosso, le genziane blu e le orchidee, lungo il percorso il rododendro e il mirtillo e, sulle rocce più alte, il raro geranio argenteo.',
      waterDesc: 'La pagina non indica fontane, e OSM segna solo le vecchie cisterne dell’acqua piovana ai forti e un abbeveratoio vicino a Malga Vignola: porta molta acqua e una ciotola per il cane. Il ristorante del Camping Polsa è alla partenza.',
      dogNotes: 'Tieni il cane al guinzaglio: i regolamenti sugli animali di Brentonico e di Avio lo richiedono nei luoghi aperti al pubblico e sui percorsi destinati al passeggio.',
      startLabel: 'La piazza davanti al Camping Polsa, dove finisce la strada, la partenza ufficiale',
      alt: 'La base circolare in pietra di una vecchia postazione d’artiglieria su una cima erbosa, con un basso affioramento di roccia e una recinzione di filo sul bordo, sotto un cielo grigio',
      credit: 'I resti della postazione d’artiglieria della Prima guerra mondiale sulla cima del Corno della Paura, sulla deviazione',
      start: 'Dall’uscita autostradale Rovereto Sud segui le indicazioni per Mori, poi per l’Altopiano di Brentonico sulla SP3. Attraversa Brentonico e al bivio tieni la sinistra per Polsa di Brentonico. Prosegui fino alla fine della strada, nella piazza davanti al Camping Polsa, e parcheggia lì. Non ci sono autobus regolari fino a Polsa; d’estate una navetta collega Brentonico e Polsa due giorni alla settimana.',
      sequence: 'Dal Camping Polsa segui le indicazioni per Malga Susine attraverso i pascoli fino a raggiungere la strada sterrata. Tieni la destra per Bocca d’Ardole e il Corno della Paura. A Bocca d’Ardole, con la vista sulla Vallagarina e sul castello di Avio, fai la breve deviazione alle gallerie militari scavate nella roccia del Corno della Paura e alle postazioni d’artiglieria sulla cima, e torna alla sella. Poi percorri la vecchia strada militare sopra la valle dell’Adige, evitando la deviazione per Malga Susine e proseguendo dritto verso Vignola, fino al Monte Vignola e ai suoi forti austriaci. All’altezza delle fortificazioni militari tieni la sinistra e scendi verso il campeggio.',
      switches: 'Le indicazioni per Malga Susine dal Camping Polsa; a destra sulla strada sterrata per Bocca d’Ardole; la deviazione sul Corno della Paura e ritorno; dritto lungo la strada militare verso Vignola, oltre il bivio per Malga Susine; il Monte Vignola e i suoi forti; a sinistra alle fortificazioni fino al campeggio.',
      hazards: [
        'La pagina avverte che alcuni tratti della vecchia strada militare sono esposti: tieni il cane vicino sul bordo',
        'Parte della vecchia strada militare è asfaltata e porta alle malghe: tieni il cane vicino se arriva un veicolo',
        'I pascoli di Malga Susine, Malga Vignola e Malga Montagnola sono caricati d’estate: tieni il cane al guinzaglio corto vicino al bestiame',
        'Quasi nessuna ombra su tutto il giro: nelle giornate calde parti presto e porta acqua per il cane',
      ],
    },
  },
  {
    id: 'trambileno-eremo-lago-san-colombano',
    oa: 66459793,
    shape: 'out-and-back',
    source: APT,
    name: 'The hermitage and lake of San Colombano',
    slug: 'eremo-e-lago-di-san-colombano',
    gloss: 'a walk from the road below Toldo in Trambileno up the rock-cut stairway of 102 steps to the hermitage of San Colombano, set in a cliff above the Leno gorge, then down through the wood past the dam and along the narrow turquoise lake of San Colombano to the Spino waterworks, and back the same way',
    pageName: 'Eremo e Lago di San Colombano',
    loop: true,
    quote: 'Distanza 6,2 km · Durata 2:20 h · Salita 130 m · Discesa 129 m · Difficoltà Facile · “si consiglia di ritornare sui propri passi”',
    area: 'Eremo di San Colombano – diga – Lago di San Colombano – acquedotto di Spino (Trambileno, above Rovereto)',
    km1: 6.2,
    distance: 6.2,
    elevation: 130,
    hours: '2.33',
    comment: 'There and back on the same path: the board’s own line goes from the car park to the hermitage stairway and along the lake to the Spino waterworks and back, and its 6.2 km already includes the return (no doubling; the builder reads it as an out-and-back, with the short climb to the hermitage and back at the start). The page’s other return, up a zigzag path to the SS46 at Spino and along the Trambileno road through Moscheri, is optional and not built. Commune: Trambileno for the whole line (Regolamento per la detenzione e circolazione di animali, DCC 15 of 10 August 2023, Art. 10 and 12): lead line. No park, reserve or Natura 2000 site. Roads: the start is on the roadside beside the SS46 (10 m within 6 m of it); about 565 m each way on the service lane to the hermitage and the dam (18% of the walk): hazard line. Grade Facile; OSM tags no T2. Between 252 m and 314 m: a winter walk.',
    startLabel: 'The roadside car park on the SS46 before Toldo, at the start of the hermitage path, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Rovereto take the SS46 (towards the hospital) and go on towards Trambileno. Before the village of Toldo the entrance to the car park is on the right; there are a few more roadside spaces near the start of the path, or leave the car at San Colombano.',
      sequence: 'From the car park climb the thousand-year-old stairway of 102 steps cut into the rock to the hermitage of San Colombano, set in a rock wall above a 120 m drop. After the visit, come back down the stairway and take the small path into the wood that leads, past the dam, to the shore of the narrow lake of San Colombano. The path follows the lake for its whole length through thick vegetation and ends at the Spino waterworks. From there go back the way you came.',
      switches: 'The 102 rock-cut steps up to the hermitage and back down; the small path into the wood; past the San Colombano dam; along the whole lake shore to the Spino waterworks; back the same way.',
    },
    routeNumbers: 'From the car park up the stairway to the hermitage of San Colombano, past the dam and along the lake to the Spino waterworks, and back the same way.',
    shapeNote: 'There and back on the same path, as APT Rovereto Vallagarina Monte Baldo draws it: up to the hermitage, along the lake of San Colombano to the Spino waterworks and back (6.2 km in all, 2:20 h).',
    elevationText: 'Official: 6.2 km there and back, 130 m up and 129 m down, 2:20 h, Facile, between 252 m and 314 m (APT Rovereto Vallagarina Monte Baldo on Outdooractive).',
    photo: {
      ...BYSA4, ...img('trentino-66459793.jpg'),
      file: 'The hermitage of San Colombano.jpg',
      creator: 'Vid Pogacnik',
      date: '2 May 2009',
      distance: 10,
      credit: 'The hermitage of San Colombano under its rock wall, on the walk',
      alt: 'A small white hermitage with a red-roofed bell tower sits at the foot of a huge streaked limestone cliff, above green woods',
    },
    shade: 85,
    heat: 'low',
    hazards: [
      'The car park is on the roadside of the SS46: keep your dog on a short lead getting in and out of the car',
      'The stairway of 102 steps to the hermitage climbs beside a 120 m drop: keep your dog on a short lead on the steps',
      'The first stretch, to the hermitage and the dam, is on a service lane: keep your dog close if a vehicle comes',
      'The lake of San Colombano is a reservoir behind a dam: keep your dog out of the water near the dam',
    ],
    terrainType: 'A rock-cut stairway, a service lane and a woodland path along the lake',
    shadeDesc: 'Mostly in the wood along the lake; open on the stairway and at the hermitage.',
    terrainDesc: 'A walk that first climbs into history, up a thousand-year-old stairway of 102 steps cut into the rock, to the hermitage of San Colombano: a place of prayer dating back to about 700 AD, set into a rock wall above a 120 m drop, an ancient refuge of hermit monks and for centuries a goal of pilgrims. The legend tells of the Irish saint who came here as a young knight to kill the dragon that terrorised the people. After the hermitage, with its frescoes and carvings, a small path goes down through the wood past the dam to the narrow, turquoise lake of San Colombano and follows it for its whole length, with views of the shifting colours of the water and the trout, tench and carp below.',
    waterDesc: 'The page names no fountain on the way, and OSM maps none: carry water and a bowl for your dog. Moscheri, a few hundred metres above the lake, has places to eat.',
    tips: 'Park on the SS46 before Toldo: 6.2 km there and back with 130 m of climb, about 2 h 20. The hermitage is open on Sundays and holidays from May to September; the lake path is worth it even when it is closed, and it is low and sheltered enough for a winter walk.',
    desc: 'A walk above Rovereto up the 102 rock-cut steps to the hermitage of San Colombano, set in a cliff above the Leno gorge, then through the wood past the dam and along the turquoise lake of San Colombano to the Spino waterworks, and back the same way. 6.2 km, about 2 h 20.',
    dogNotes: 'Keep your dog on a lead: Trambileno’s animal regulation requires one in places open to the public and on paths reserved for walking.',
    sources: [
      'Comune di Trambileno, Regolamento per la detenzione e circolazione di animali (DCC 15 of 10 August 2023), Art. 10: in squares, streets and places open to public transit dogs are always kept on a lead; Art. 12: in places reserved for walking and pedestrian transit dogs are always led on a lead able to hold them',
    ],
    links: [{ label: 'Comune di Trambileno, Regolamento per la detenzione e circolazione di animali (PDF), Art. 10 and 12', url: TRAMBILENO_REG }],
    sideTrips: [{ km: 0.16, note: 'From the car park through the foot gate to the foot of the 102-step stairway up to the hermitage of San Colombano, and back, as the page’s directions go (“si riscende la scalinata”).' }],
    line: { guidefile: 'rovereto-1/66459793.gpx', km: 6.2, ascent: 130, time: '2:20' },
    itName: 'Eremo e Lago di San Colombano',
    it: {
      more: { Spino: 'Spino', Orco: 'Orco' }, // OSM place names near the line
      gloss: 'una passeggiata dalla strada sotto Toldo, a Trambileno, su per la scalinata di 102 gradini scolpiti nella roccia fino all’eremo di San Colombano, incastonato in una parete sopra la forra del Leno, poi giù nel bosco oltre la diga e lungo lo stretto lago turchese di San Colombano fino all’acquedotto di Spino, e ritorno per la stessa via',
      desc: 'Una passeggiata sopra Rovereto su per i 102 gradini scolpiti nella roccia fino all’eremo di San Colombano, incastonato in una parete sopra la forra del Leno, poi nel bosco oltre la diga e lungo il lago turchese di San Colombano fino all’acquedotto di Spino, e ritorno per la stessa via. 6,2 km, circa 2 h 20.',
      tips: 'Parcheggia sulla SS46 prima di Toldo: 6,2 km andata e ritorno con 130 m di dislivello, circa 2 h 20. L’eremo è aperto la domenica e i festivi da maggio a settembre; il sentiero del lago merita anche quando è chiuso, ed è abbastanza basso e riparato per una passeggiata d’inverno.',
      terrainType: 'Una scalinata scolpita nella roccia, una strada di servizio e un sentiero nel bosco lungo il lago',
      shadeDesc: 'Quasi tutto nel bosco lungo il lago; scoperto sulla scalinata e all’eremo.',
      terrainDesc: 'Una passeggiata che sale dapprima nella storia, lungo la millenaria scalinata di 102 gradini scolpiti nella roccia, fino all’eremo di San Colombano: un luogo mistico risalente al 700 d.C., incastonato in una parete rocciosa su uno strapiombo di 120 metri, antico rifugio di monaci eremiti e da secoli meta di pellegrini. La leggenda narra del santo irlandese che, giovane cavaliere, venne qui per uccidere il drago che terrorizzava la popolazione. Dopo l’eremo, con i suoi affreschi e le sue incisioni, un sentierino scende nel bosco oltre la diga fino allo stretto e suggestivo lago di San Colombano e lo costeggia per tutta la sua lunghezza, tra i colori cangianti dell’acqua e trote, tinche e carpe.',
      waterDesc: 'La pagina non indica fontane lungo il percorso, e OSM non ne segna: porta acqua e una ciotola per il cane. Moscheri, poche centinaia di metri sopra il lago, ha punti di ristoro.',
      dogNotes: 'Tieni il cane al guinzaglio: il regolamento sugli animali di Trambileno lo richiede nei luoghi aperti al pubblico e sui percorsi destinati al passeggio.',
      startLabel: 'Il parcheggio lungo la SS46 prima di Toldo, all’inizio del sentiero dell’eremo, la partenza ufficiale',
      alt: 'Un piccolo eremo bianco con un campanile dal tetto rosso ai piedi di un’enorme parete di calcare striata, sopra boschi verdi',
      credit: 'L’eremo di San Colombano sotto la sua parete di roccia, sul percorso',
      start: 'Da Rovereto prendi la strada statale SS46 (direzione Ospedale) e prosegui verso Trambileno. Prima dell’abitato di Toldo l’entrata del parcheggio è sulla destra; ci sono altri posti lungo la strada vicino all’inizio del sentiero, altrimenti lascia l’auto in località San Colombano.',
      sequence: 'Dal parcheggio sali la millenaria scalinata di 102 gradini scolpiti nella roccia fino all’eremo di San Colombano, incastonato in una parete rocciosa su uno strapiombo di 120 metri. Dopo la visita riscendi la scalinata e prendi il sentierino nel bosco che, passando per la diga, raggiunge le sponde dello stretto lago di San Colombano. Il sentiero costeggia il lago per tutta la sua lunghezza in mezzo a una folta vegetazione e termina all’acquedotto di Spino. Da lì ritorna sui tuoi passi.',
      switches: 'I 102 gradini scolpiti nella roccia fino all’eremo e ritorno; il sentierino nel bosco; oltre la diga di San Colombano; lungo tutta la sponda del lago fino all’acquedotto di Spino; ritorno per la stessa via.',
      hazards: [
        'Il parcheggio è a bordo della SS46: tieni il cane al guinzaglio corto quando scendi e risali in auto',
        'La scalinata di 102 gradini fino all’eremo sale accanto a uno strapiombo di 120 m: tieni il cane al guinzaglio corto sui gradini',
        'Il primo tratto, fino all’eremo e alla diga, è su una strada di servizio: tieni il cane vicino se arriva un veicolo',
        'Il lago di San Colombano è un bacino artificiale dietro una diga: tieni il cane fuori dall’acqua vicino alla diga',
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
  batch: 'APT Rovereto batch 1 (Forra del Lupo, Corno della Paura and San Colombano)',
  at: '2026-12-03T23:00:00.000Z',
  source: { ...APT, tag: 'tourist board', header: () => 'APT Rovereto Vallagarina Monte Baldo batch 1, tourist-board walks on Outdooractive' },
  countNote: 'with three APT Rovereto Vallagarina Monte Baldo walks: the Forra del Lupo trench loop, the Monte Baldo peace path from Polsa and the hermitage and lake of San Colombano.',
  walks,
};

// APT Trento batch 1, from the 3 December 2026 screen of the APT Trento pool on Outdooractive (queue row 36: 53 walks
// found by pool discovery on 2 December; 30 of them were already in the November Trentino OA screen). Three summer walks:
// the Bocca dei Vaioni from the Viote del Bondone, Cima Marzola from the Rifugio Maranza, and the multisensory path from
// Centrale di Bedollo to the Lago delle Buse. None of the three pages has a Stato line, a closure or a segnalazione.
// Each board line already comes back to its start, so nothing is doubled.
// Of the 53: over the size limits, closed or Difficile, 13; not drawable from the board line, 7; held for roads or
// lanes: Bedollo – Brusago (SP83 570 m), Tra prati e laghi (SP83, lanes 57%), the dossi di Baselga (lanes 79%),
// S. Anna – Redentore (lanes 86%), the Laghestel in winter (lanes 51%), the Giro dei laghi (SP83 1.2 km); the Piné
// lakes loops (four pages) carry an Outdooractive segnalazione that could not be read: held; T3 on the line: Da
// Montevaccino alla Cima Calisio and Trekking Civezzano – Cima Calisio; photo-only holds go to the backoffice sheet
// (Laghestel from Loc. Ferrari, with the Laghestel reserve walk as its duplicate, Monte Calisio, Malga Stramaiolo – ex
// Rifugio Tonini, Cascata del Lupo from Piazze, Cròs del Cuc, Campel – Cima Calisio, Cimirlo – Chegul, Giro degli Gnomi);
// six more (Bindesi, Garniga and four others) were screened and turned down in November.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const APT = {
  name: 'APT Trento',
  publisher: 'APT Trento, Monte Bondone, Altopiano di Piné (on Outdooractive)',
  operator: 'APT Trento',
  authority: 'APT Trento',
  portal: 'APT Trento on Outdooractive',
};

const TRENTO_REG = 'https://www.comune.trento.it/content/download/2668/43686/file/A12_Regolamento_di_Polizia_urbana.pdf';
const VIGOLANA_REG = 'https://www.comune.vigolana.tn.it/content/download/1288/26896/1/Regolamento%2Bdetenzione%2B%2C%2Bconduz.%2Be%2Bcirc.%2BCANI.pdf';
const VIOTE_RULES = 'https://www.provincia.tn.it/News/Approfondimenti/Riserva-naturale-provinciale-Torbiera-delle-Viote-attivita-ammesse-e-divieti';
const TRENTO_SOURCE = 'Comune di Trento, Regolamento di polizia urbana, Art. 42 “Cani”, c. 1 b: dogs are led on a lead along streets and other places that are public or open to the public; in urban areas and places open to the public the lead is at most 1.5 m';
const TRENTO_LINK = { label: 'Comune di Trento, Regolamento di polizia urbana (PDF), Art. 42', url: TRENTO_REG };
const BY4 = { platform: 'commons', licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/' };
const BYSA3 = { platform: 'commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `apt-trento-1/img/${file}` });

const walks = [
  {
    id: 'bondone-viote-bocca-dei-vaioni',
    oa: 1520785,
    shape: 'out-and-back',
    source: APT,
    name: 'Bocca dei Vaioni from the Viote del Bondone',
    slug: 'bocca-dei-vaioni-dalle-viote-del-bondone',
    gloss: 'a short walk from Le Viote on Monte Bondone along waymark 607 across the meadows of the Torbiera delle Viote and up a mule track to the Bocca dei Vaioni, a viewpoint over the Brenta Dolomites, and back the same way',
    pageName: 'Viote del Bondone – Bocca dei Vaioni',
    loop: true,
    quote: 'Distanza 4,4 km · Durata 1:30 h · Salita 185 m · Discesa 185 m · Difficoltà Facile · “Si rientra per il percorso di salita”',
    area: 'Le Viote – Torbiera delle Viote – Bocca dei Vaioni (Trento and Cavedine, Monte Bondone)',
    km1: 4.4,
    distance: 4.4,
    elevation: 185,
    hours: '1.5',
    comment: 'There and back on the same path: the board’s own line goes out to the Bocca dei Vaioni and back, and its 4.4 km already includes the return (no doubling; the builder reads it as an out-and-back). Communes: Trento (Regolamento di polizia urbana, Art. 42 c.1 b: a lead along streets and places open to the public) and Cavedine at the Bocca dei Vaioni (no dog regulation online): lead line. Protected: the Rete di Riserve Monte Bondone-Soprassasso (57 of 58 samples, no dog rule of its own) and the Riserva naturale provinciale and ZSC IT3120050 Torbiera delle Viote (5 of 58), whose rules forbid letting dogs roam and leaving the marked paths: in the lead line; ZSC IT3120015 Tre Cime Monte Bondone (2 of 58). Roads: about 120 m on the SP25 at Le Viote, 140 m in all; hazard line. Grade Facile; OSM tags 10 m at a junction mountain_hiking (snapping noise, no T2 stretch). The page’s short branch to the Roste del Bondone is optional and not built. High point 1,695 m: not a winter walk.',
    startLabel: 'The roadside car park at Le Viote, 300 m past the Capanna Viote restaurant, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Park at Le Viote on Monte Bondone: at the Viote junction turn left towards Garniga and Aldeno and park along the road after about 300 m, past the Capanna Viote restaurant.',
      sequence: 'From Le Viote walk west on the forest lane, waymark 607, that leads to the wide meadows of the Torbiera delle Viote. At the meadows you reach a fence with a signpost. Go on south-west towards the Bocca dei Vaioni, on the mule track that climbs gently to the Bocca dei Vaioni (1,695 m), marked by a SAT sign. Come back the same way.',
      switches: 'The forest lane west from Le Viote, waymark 607, to the meadows of the Torbiera delle Viote; south-west at the fence and signpost; the mule track up to the Bocca dei Vaioni and its SAT sign; back the same way.',
    },
    routeNumbers: 'From Le Viote, waymark 607 across the Torbiera delle Viote and the mule track to the Bocca dei Vaioni, and back the same way.',
    shapeNote: 'There and back on the same path, as APT Trento draws it: across the Viote meadows and up to the Bocca dei Vaioni and back (4.4 km in all, 1:30 h).',
    elevationText: 'Official: 4.4 km there and back, 185 m up and down, 1:30 h, Facile, between 1,547 m and 1,695 m (APT Trento on Outdooractive).',
    photo: {
      ...BY4, ...img('trentino-1520785.jpg'),
      file: 'Tre cime del Bondone - Viote del Monte Bondone, Trento, Italia - 4 Giugno 2022 01.jpg',
      creator: 'Giorgio Galeotti',
      date: '5 June 2022',
      distance: 13,
      credit: 'A track across the Viote meadows below the Tre Cime del Bondone, on the walk',
      alt: 'A gravel track runs up through a flowery alpine meadow towards a wooded peak and rocky summits under a blue sky',
    },
    shade: 10,
    heat: 'moderate',
    hazards: [
      'The first and last 120 m or so are on the SP25 road at Le Viote: keep your dog on a short lead there',
      'The Torbiera delle Viote is a protected peat bog: keep your dog on its lead, on the marked path and out of the bog',
    ],
    terrainType: 'A forest lane, meadow paths and a mule track',
    shadeDesc: 'Open almost all the way across the meadows of the Viote; little shade.',
    terrainDesc: 'A short walk across the biotope of the Viote del Monte Bondone, a wide upland of meadows and peat bog, to the Bocca dei Vaioni, an exceptional viewpoint: the Brenta Dolomites to the north, the three summits of the Carè Alto to the west, the ridge from Cima Cornetto towards Monte Stivo and Lake Garda to the south, and the Palon to the east. The Brenta group is at its best in the early morning light.',
    waterDesc: 'The page names no fountain on the way; the Capanna Viote restaurant is near the start. Carry water and a bowl for your dog, and keep it out of the bog.',
    tips: 'Start at Le Viote: 4.4 km there and back with 185 m of climb, about 1 h 30. Go early for the morning light on the Brenta Dolomites.',
    desc: 'A short walk from Le Viote on Monte Bondone across the meadows and peat bog of the Torbiera delle Viote to the Bocca dei Vaioni, a viewpoint over the Brenta Dolomites, and back the same way. 4.4 km, about 1 h 30.',
    dogNotes: 'Keep your dog on a lead: Trento’s police regulation requires one along streets and in places open to the public, and the Torbiera delle Viote reserve forbids letting dogs roam.',
    sources: [
      TRENTO_SOURCE,
      'Provincia autonoma di Trento, Riserva naturale provinciale Torbiera delle Viote – attività ammesse e divieti: letting dogs or other domestic animals roam (“lasciare vagare cani od altri animali domestici”) and leaving the marked paths are forbidden',
      'Comune di Cavedine: no police or animal regulation with a dog rule is published online',
    ],
    links: [TRENTO_LINK, { label: 'Provincia autonoma di Trento, Riserva naturale provinciale Torbiera delle Viote – attività ammesse e divieti', url: VIOTE_RULES }],
    line: { km: 4.4, ascent: 185, time: '1:30' },
    itName: 'Bocca dei Vaioni dalle Viote del Bondone',
    it: {
      gloss: 'una breve passeggiata dalle Viote del Monte Bondone lungo il segnavia 607 attraverso i prati della Torbiera delle Viote e su per una mulattiera fino a Bocca dei Vaioni, un punto panoramico sulle Dolomiti di Brenta, e ritorno per la stessa via',
      desc: 'Una breve passeggiata dalle Viote del Monte Bondone attraverso i prati e la torbiera delle Viote fino a Bocca dei Vaioni, un punto panoramico sulle Dolomiti di Brenta, e ritorno per la stessa via. 4,4 km, circa 1 h 30.',
      tips: 'Parti dalle Viote: 4,4 km andata e ritorno con 185 m di dislivello, circa 1 h 30. Vai presto per la luce del mattino sulle Dolomiti di Brenta.',
      terrainType: 'Una strada forestale, sentieri nei prati e una mulattiera',
      shadeDesc: 'Scoperto quasi ovunque sui prati delle Viote; poca ombra.',
      terrainDesc: 'Una breve passeggiata attraverso il biotopo delle Viote del Monte Bondone, un ampio altopiano di prati e torbiera, fino a Bocca dei Vaioni, un punto panoramico d’eccezione: a nord il gruppo delle Dolomiti di Brenta, a ovest il Carè Alto con le sue tre cime, a sud la cresta che da Cima Cornetto porta al Monte Stivo verso il Lago di Garda, a est il Palon. Il gruppo di Brenta dà il meglio di sé alla luce delle prime ore del mattino.',
      waterDesc: 'La pagina non indica fontane lungo il percorso; il ristorante Capanna Viote è vicino alla partenza. Porta acqua e una ciotola per il cane, e tienilo fuori dalla torbiera.',
      dogNotes: 'Tieni il cane al guinzaglio: il regolamento di polizia urbana di Trento lo richiede lungo le vie e nei luoghi aperti al pubblico, e la riserva Torbiera delle Viote vieta di lasciar vagare i cani.',
      startLabel: 'Il parcheggio lungo la strada alle Viote, 300 m oltre il ristorante Capanna Viote, la partenza ufficiale',
      alt: 'Una strada sterrata sale in un prato alpino fiorito verso una cima boscosa e vette rocciose sotto un cielo azzurro',
      credit: 'Una strada sterrata sui prati delle Viote sotto le Tre Cime del Bondone, sul percorso',
      start: 'Parcheggia alle Viote del Monte Bondone: al bivio delle Viote svolta a sinistra verso Garniga e Aldeno e parcheggia lungo la strada dopo circa 300 m, oltre il ristorante Capanna Viote.',
      sequence: 'Dalla località Le Viote incamminati verso ovest per la stradina forestale che conduce agli ampi prati della Torbiera delle Viote lungo il segnavia 607. Raggiungi i prati presso un recinto dove si trova una tabella indicatrice. Prosegui verso sud-ovest in direzione della Bocca dei Vaioni, seguendo la mulattiera che sale con pendenze moderate fino alla Bocca dei Vaioni (1695 m), contrassegnata da una tabella SAT. Rientra per il percorso di salita.',
      switches: 'La stradina forestale verso ovest dalle Viote, segnavia 607, fino ai prati della Torbiera delle Viote; verso sud-ovest al recinto con la tabella; la mulattiera fino a Bocca dei Vaioni e alla sua tabella SAT; ritorno per la stessa via.',
      hazards: [
        'I primi e gli ultimi 120 m circa sono sulla strada provinciale SP25 alle Viote: lì tieni il cane al guinzaglio corto',
        'La Torbiera delle Viote è una torbiera protetta: tieni il cane al guinzaglio, sul sentiero segnato e fuori dalla torbiera',
      ],
    },
  },
  {
    id: 'trento-maranza-cima-marzola',
    oa: 2808587,
    shape: 'out-and-back',
    source: APT,
    name: 'Cima Marzola from the Rifugio Maranza',
    slug: 'cima-marzola-dal-rifugio-maranza',
    gloss: 'a climb from the Rifugio Maranza above Trento on path 412 through the wood, past a Great War battery and restored First World War positions, to the Bivacco Bailoni and along the ridge from Cima Marzola Sud to La Marzola, and back the same way',
    pageName: 'Rifugio Maranza - Cima La Marzola',
    loop: true,
    quote: 'Distanza 8,2 km · Durata 3:30 h · Salita 666 m · Discesa 666 m · Difficoltà Media · “La discesa si compie a ritroso lungo l’itinerario di salita”',
    area: 'Rifugio Maranza – Bivacco Bailoni – Cima Marzola Sud – Sella della Marzola – La Marzola (Trento and Altopiano della Vigolana)',
    km1: 8.2,
    distance: 8.2,
    elevation: 666,
    hours: '3.5',
    comment: 'There and back on the same path: the board’s own line goes up to La Marzola and back, and its 8.2 km already includes the return (no doubling; the builder reads it as an out-and-back). Communes: Trento (Regolamento di polizia urbana, Art. 42 c.1 b) and Altopiano della Vigolana on the ridge (Regolamento per la detenzione, conduzione e circolazione dei cani, DCC 24 of 8 June 2017, Art. 6 c.2 a): lead line. No park, reserve or Natura 2000 site. Roads: none (the page’s 174 m of asphalt is the hut’s access lane; OSM tracks and paths). Grade Media on the page (Outdooractive files it as a “sentiero alpinistico”); OSM marks about 870 m of the drawn line, some 435 m each way, as mountain_hiking (T2): caution line. The page’s shorter descent by path 411 is an optional variant, not built. High point 1,714 m: not a winter walk.',
    startLabel: 'The car park at the Rifugio Maranza, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Trento drive up through Povo to the Passo del Cimirlo (733 m), turn right and follow the road to the Rifugio Maranza (1,072 m). Park at the hut.',
      sequence: 'From the Rifugio Maranza car park climb the dirt road that passes left of the hut and runs along it. A few minutes later, a few dozen metres past a hairpin bend to the left, leave the road for the path on the right (sign, path 412). The path climbs steeply through the wood and passes the turn-off for the former Maranza fortified battery, whose ruins are 100 m to the right (SAT sign). Go straight on uphill onto a better dirt lane and follow it to just past a calchera, an old lime kiln with an information board. There leave the lane and turn right onto another lane in the wood (sign); just below on the right are some restored First World War positions. At a bench and table in the wood turn right again (sign) and start climbing on the path. It first crosses the whole slope uphill from left to right, then turns sharply north-east at a hairpin and climbs an open stretch, the hottest part of the walk. Back in the wood, a series of hairpins gains height. At 1,580 m, at the junction with path 411, turn right (sign). Climb on through the wood past the junction with path 438 from Vigolo Vattaro to the Bivacco R. Bailoni (1,650 m). From the north side of the bivouac a path leads to the top of Cima Marzola Sud. From its cross go on along SAT path 412, which follows the ridge over the Sella della Marzola, with some ups and downs, to La Marzola. The stretch between the two tops is very panoramic. Come down the same way.',
      switches: 'The dirt road past the Rifugio Maranza; right on path 412 after the first hairpin; past the turn-off for the Maranza battery; the better dirt lane to the calchera; right on the lane in the wood; right again at the bench and table onto the path; right at the junction with path 411 at 1,580 m; past path 438 to the Bivacco Bailoni; Cima Marzola Sud; path 412 along the ridge over the Sella della Marzola to La Marzola; back the same way.',
    },
    routeNumbers: 'From the Rifugio Maranza, path 412 up through the wood, path 411 to the Bivacco Bailoni, Cima Marzola Sud and path 412 along the ridge to La Marzola, and back the same way.',
    shapeNote: 'There and back on the same path, as APT Trento draws it: up through the wood to the Bivacco Bailoni and along the ridge from Cima Marzola Sud to La Marzola, and back (8.2 km in all, 3:30 h).',
    elevationText: 'Official: 8.2 km there and back, 666 m up and down, 3:30 h, Media, between 1,079 m and 1,714 m (APT Trento on Outdooractive).',
    photo: {
      ...BYSA3, ...img('trentino-2808587.jpg'),
      file: 'Trento-rifugio Maranza.jpg',
      creator: 'Matteo Ianeselli',
      date: '25 April 2009',
      distance: 39,
      credit: 'The Rifugio Maranza and its sign at the start of the walk',
      alt: 'A wooden sign reading Rifugio Maranza stands by a gravel track leading up to a stone and timber mountain hut with a long balcony, below a green wood',
    },
    shade: 70,
    heat: 'moderate',
    hazards: [
      'OSM marks about 435 m each way of the climb and the ridge as a mountain path (T2): wear proper shoes and take the steep and rocky stretches slowly with your dog',
      'The open stretch on the climb is the hottest part of the walk: on warm days start early and carry water for your dog',
    ],
    terrainType: 'Dirt roads, forest lanes and mountain paths',
    shadeDesc: 'Mostly in the wood; open on one stretch of the climb, the hottest part of the walk, and on the ridge between the two tops.',
    terrainDesc: 'The Marzola is one of the finest viewpoints in Trentino, standing between the Adige valley and the Valsugana: the view takes in the Brenta Dolomites and the lakes of Levico and Caldonazzo. The climb passes the ruins of the former Maranza fortified battery, an old lime kiln and restored First World War positions, and the ridge between Cima Marzola Sud and La Marzola is open and panoramic.',
    waterDesc: 'The Rifugio Maranza is at the start; the page names no fountain on the way. Carry water and a bowl for your dog.',
    tips: 'Start at the Rifugio Maranza: 8.2 km there and back with 666 m of climb, about 3 h 30. On warm days start early: the open stretch on the climb gets hot.',
    desc: 'A climb from the Rifugio Maranza above Trento through the wood, past Great War positions, to the Bivacco Bailoni and along the panoramic ridge from Cima Marzola Sud to La Marzola, and back the same way. 8.2 km, about 3 h 30.',
    dogNotes: 'Keep your dog on a lead: the regulations of Trento and of Altopiano della Vigolana both require one along streets and in places open to the public.',
    sources: [
      TRENTO_SOURCE,
      'Comune di Altopiano della Vigolana, Regolamento per la detenzione, conduzione e circolazione dei cani (DCC 24 of 8 June 2017), Art. 6 c.2 a: dogs on a lead along streets and other public places, at most 1.5 m in urban areas and places open to the public',
    ],
    links: [TRENTO_LINK, { label: 'Comune di Altopiano della Vigolana, Regolamento per la detenzione, conduzione e circolazione dei cani (PDF), Art. 6', url: VIGOLANA_REG }],
    line: { km: 8.2, ascent: 666, time: '3:30' },
    itName: 'Cima Marzola dal Rifugio Maranza',
    it: {
      gloss: 'una salita dal Rifugio Maranza sopra Trento lungo il sentiero 412 nel bosco, oltre un’ex batteria fortificata e postazioni della Grande Guerra recuperate, fino al Bivacco Bailoni e lungo la cresta dalla Cima Marzola Sud alla Marzola, e ritorno per la stessa via',
      desc: 'Una salita dal Rifugio Maranza sopra Trento nel bosco, oltre postazioni della Grande Guerra, fino al Bivacco Bailoni e lungo la panoramica cresta dalla Cima Marzola Sud alla Marzola, e ritorno per la stessa via. 8,2 km, circa 3 h 30.',
      tips: 'Parti dal Rifugio Maranza: 8,2 km andata e ritorno con 666 m di dislivello, circa 3 h 30. Nelle giornate calde parti presto: il tratto scoperto in salita si scalda.',
      terrainType: 'Strade sterrate, stradine nel bosco e sentieri di montagna',
      shadeDesc: 'Quasi tutto nel bosco; scoperto in un tratto della salita, il più caldo del percorso, e sulla cresta tra le due cime.',
      terrainDesc: 'La Marzola è uno dei punti panoramici più belli del Trentino, in posizione centrale tra la Valle dell’Adige e la Valsugana: lo sguardo spazia sul Gruppo di Brenta e sui laghi di Levico e Caldonazzo. La salita passa per i ruderi dell’ex Batteria Fortificata Maranza, una vecchia calchera e postazioni della Grande Guerra recuperate, e la cresta tra la Cima Marzola Sud e la Marzola è aperta e panoramica.',
      waterDesc: 'Il Rifugio Maranza è alla partenza; la pagina non indica fontane lungo il percorso. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio: i regolamenti di Trento e di Altopiano della Vigolana lo richiedono entrambi lungo le vie e nei luoghi aperti al pubblico.',
      startLabel: 'Il parcheggio del Rifugio Maranza, la partenza ufficiale',
      alt: 'Un cartello di legno con la scritta Rifugio Maranza accanto a una strada sterrata che sale verso un rifugio in pietra e legno con un lungo balcone, sotto un bosco verde',
      credit: 'Il Rifugio Maranza e il suo cartello alla partenza del percorso',
      start: 'Da Trento sali passando per Povo fino al Passo del Cimirlo (733 m), svolta a destra e segui la strada fino al Rifugio Maranza (1072 m). Parcheggia al rifugio.',
      sequence: 'Dal parcheggio del Rifugio Maranza sali per la strada sterrata che passa a sinistra del rifugio e lo costeggia. Supera un tornante a sinistra e, poche decine di metri oltre, lascia la strada per salire lungo il sentiero-stradino a destra (cartello, sentiero 412). Il sentiero sale ripido nel bosco e incontra il bivio per l’ex Batteria Fortificata Maranza (ruderi 100 m a destra dopo il bivio, cartello SAT). Prosegui diritto in salita, passando poi su una stradina sterrata più bella, e seguila fino a poco dopo una “calchera” con un tabellone illustrativo. Qui lascia la strada e, girando a destra, prosegui per un’altra stradina nel bosco (cartello); poco sotto a destra si vedono alcune postazioni della Grande Guerra recuperate. Arrivato a una panca con il tavolo, sempre nel bosco, gira di nuovo a destra (cartello) e inizia la salita lungo il sentiero. Il sentiero attraversa prima in salita tutto il versante da sinistra a destra, poi con un tornante piega deciso a nord-est e risale un tratto privo di vegetazione, il più caldo del percorso. Rientrato nel bosco, con una serie di tornanti guadagni quota. A quota 1580 m, al bivio con il sentiero 411, gira a destra (cartello). Continua a salire nel bosco, supera il bivio con il sentiero 438 che sale da Vigolo Vattaro e in pochi minuti arrivi al Bivacco R. Bailoni (1650 m). Dal lato nord del bivacco parte il sentiero che porta in vetta alla Cima Marzola Sud. Raggiunta la croce prosegui sul sentiero SAT 412 che segue il crinale e, passando per la Sella della Marzola con una serie di saliscendi, raggiungi la Marzola. Il tratto tra le due cime è molto panoramico. Scendi a ritroso lungo l’itinerario di salita.',
      switches: 'La strada sterrata oltre il Rifugio Maranza; a destra sul sentiero 412 dopo il primo tornante; oltre il bivio per la Batteria Maranza; la stradina sterrata fino alla calchera; a destra sulla stradina nel bosco; di nuovo a destra alla panca con il tavolo sul sentiero; a destra al bivio con il sentiero 411 a quota 1580 m; oltre il sentiero 438 fino al Bivacco Bailoni; la Cima Marzola Sud; il sentiero 412 lungo il crinale per la Sella della Marzola fino alla Marzola; ritorno per la stessa via.',
      hazards: [
        'OSM classifica circa 435 m per senso della salita e della cresta come sentiero di montagna (T2): porta scarpe adatte e affronta con calma i tratti ripidi e rocciosi insieme al cane',
        'Il tratto scoperto in salita è il più caldo del percorso: nelle giornate calde parti presto e porta acqua per il cane',
      ],
    },
  },
  {
    id: 'bedollo-percorso-multisensoriale',
    oa: 800602157,
    source: APT,
    name: 'Multisensory path from Centrale to the Lago delle Buse',
    slug: 'percorso-multisensoriale-centrale-lago-delle-buse',
    gloss: 'an easy, almost level walk from Centrale di Bedollo on the Altopiano di Piné along the lakes cycle path to Brusago, past the five art stops of a multisensory path, once round the Lago delle Buse and back the same way',
    pageName: 'Percorso Multisensoriale da Centrale a Brusago',
    loop: true,
    quote: 'Distanza 5,8 km · Durata 1:40 h · Salita 56 m · Discesa 56 m · Difficoltà Facile · “girare attorno al lago e compiere il percorso di andata a ritroso”',
    area: 'Centrale – Brusago – Lago delle Buse (Bedollo, Altopiano di Piné)',
    km1: 5.8,
    distance: 5.8,
    elevation: 56,
    hours: '1.67',
    comment: 'A lollipop, as the board draws it: out on the lakes cycle path, once round the Lago delle Buse and back the same way; its 5.8 km already includes the return (no doubling; 0–2.65 km and 3.13–5.78 km walked twice, declared). Commune: Bedollo for the whole line (no police or animal regulation with a dog rule online). No park, reserve or Natura 2000 site. Roads: the cycle path runs on or beside village lanes for about 950 m (16%) and crosses the SP83; hazard line. Grade Facile; the page calls the path suitable for wheelchairs and buggies. Between 1,061 m and 1,115 m: not a winter walk.',
    startLabel: 'The car park at the Teatro Polivalente in Centrale di Bedollo, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of the Teatro Polivalente in Centrale, the main village of Bedollo on the Altopiano di Piné.',
      sequence: 'From Centrale di Bedollo go straight on towards Brusago along the lakes cycle path (ciclabile dei laghi). Along the way five stops show rhymes and natural art installations. At the Lago delle Buse walk once round the lake, then come back the way you came.',
      switches: 'The lakes cycle path from Centrale towards Brusago; the five stops of the multisensory path; once round the Lago delle Buse; back the same way to Centrale.',
    },
    routeNumbers: 'From Centrale, the lakes cycle path to Brusago and once round the Lago delle Buse, and back the same way.',
    shapeNote: 'A lollipop, as APT Trento draws it: along the lakes cycle path to Brusago, once round the Lago delle Buse and back the same way (5.8 km in all, 1:40 h).',
    elevationText: 'Official: 5.8 km, 56 m up and down, 1:40 h, Facile, between 1,061 m and 1,115 m (APT Trento on Outdooractive).',
    walkedTwice: [
      { from: 0, to: 2.65, note: 'Centrale along the lakes cycle path to the Lago delle Buse on the way out, as the page’s directions go.' },
      { from: 3.13, to: 5.78, note: 'The same path back to Centrale (“compiere il percorso di andata a ritroso”).' },
    ],
    photo: {
      ...BYSA4, ...img('trentino-800602157.jpg'),
      file: 'Lago delle Buse 01.jpg',
      creator: 'Syrio',
      date: '19 November 2023',
      distance: 36,
      credit: 'The Lago delle Buse at Brusago and the path round it, from a drone, on the walk',
      alt: 'Seen from above, a small dark lake split by a wooded islet and ringed by a gravel path, with meadows, houses and a road around it',
    },
    shade: 20,
    heat: 'moderate',
    hazards: [
      'The cycle path is shared with bikes and runs on or beside village lanes for about 1 km: keep your dog on a short lead there',
      'The walk crosses the SP83 road: keep your dog close at the crossing',
    ],
    terrainType: 'A paved cycle-and-foot path and village lanes',
    shadeDesc: 'Mostly open, along the cycle path between meadows and villages.',
    terrainDesc: 'An easy, almost level walk on part of the lakes cycle path of the Altopiano di Piné, made into a multisensory path: five stops with rhymes and natural art installations invite reflection and conversation about wellbeing and relationships. Each stop can be explored with all the senses, with large print, braille and QR codes linking to videos with text, audio and Italian Sign Language, and the path suits wheelchairs and buggies. It was created by the “filastroccaia” Gemma Toniolli with local artists and the Comune di Bedollo.',
    waterDesc: 'The page names no fountain; the bar by the Lago delle Buse and shops in Centrale and Brusago are on the way. Carry water and a bowl for your dog.',
    tips: 'Start at Centrale: 5.8 km there and back with 56 m of climb, about 1 h 40. Stop at the bar by the Lago delle Buse before the walk back.',
    desc: 'An easy, level walk from Centrale di Bedollo along the lakes cycle path to Brusago and once round the Lago delle Buse, past the five art stops of a multisensory path, and back the same way. 5.8 km, about 1 h 40.',
    dogNotes: 'The path is shared with cyclists and passes through villages: keep your dog close, and on a short lead near bikes and cars.',
    sources: ['Comune di Bedollo: no police or animal regulation with a dog rule is published online'],
    links: [],
    line: { km: 5.8, ascent: 56, time: '1:40' },
    itName: 'Percorso multisensoriale da Centrale al Lago delle Buse',
    it: {
      gloss: 'una passeggiata facile e quasi pianeggiante da Centrale di Bedollo, sull’Altopiano di Piné, lungo la ciclabile dei laghi fino a Brusago, oltre le cinque tappe artistiche di un percorso multisensoriale, una volta attorno al Lago delle Buse e ritorno per la stessa via',
      desc: 'Una passeggiata facile e pianeggiante da Centrale di Bedollo lungo la ciclabile dei laghi fino a Brusago e una volta attorno al Lago delle Buse, oltre le cinque tappe artistiche di un percorso multisensoriale, e ritorno per la stessa via. 5,8 km, circa 1 h 40.',
      tips: 'Parti da Centrale: 5,8 km andata e ritorno con 56 m di dislivello, circa 1 h 40. Fermati al bar del Lago delle Buse prima di affrontare il ritorno.',
      terrainType: 'Una ciclopedonale asfaltata e vie di paese',
      shadeDesc: 'Quasi tutto scoperto, lungo la ciclabile tra prati e paesi.',
      terrainDesc: 'Una passeggiata facile e quasi pianeggiante su un tratto della ciclabile dei laghi dell’Altopiano di Piné, trasformato in percorso multisensoriale: cinque tappe con filastrocche e installazioni artistico-naturali offrono spunti di riflessione, dialogo e confronto sul benessere e sulla cura delle relazioni. Ogni tappa si scopre con tutti i sensi, con caratteri ingranditi e braille e codici QR che collegano a video con testo, audio e LIS, e il percorso è adatto a carrozzine e passeggini. È stato realizzato dalla “filastroccaia” Gemma Toniolli con gli artisti del luogo e il Comune di Bedollo.',
      waterDesc: 'La pagina non indica fontane; lungo il percorso ci sono il bar del Lago delle Buse e i negozi di Centrale e Brusago. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Il percorso è condiviso con le bici e attraversa i paesi: tieni il cane vicino, e al guinzaglio corto vicino a bici e auto.',
      startLabel: 'Il parcheggio del Teatro Polivalente a Centrale di Bedollo, la partenza ufficiale',
      alt: 'Visto dall’alto, un piccolo lago scuro diviso da un isolotto alberato e circondato da un sentiero sterrato, tra prati, case e una strada',
      credit: 'Il Lago delle Buse a Brusago e il sentiero attorno, visti dal drone, sul percorso',
      start: 'Parti dal parcheggio del Teatro Polivalente di Centrale, il paese principale di Bedollo sull’Altopiano di Piné.',
      sequence: 'Da Centrale di Bedollo prosegui dritto in direzione Brusago lungo la ciclabile dei laghi. Lungo il percorso cinque tappe espongono filastrocche e installazioni artistico-naturali. Giunto al Lago delle Buse, gira attorno al lago e compi il percorso di andata a ritroso.',
      switches: 'La ciclabile dei laghi da Centrale verso Brusago; le cinque tappe del percorso multisensoriale; una volta attorno al Lago delle Buse; ritorno per la stessa via fino a Centrale.',
      hazards: [
        'La ciclabile è condivisa con le bici e per circa 1 km corre su vie di paese o accanto: lì tieni il cane al guinzaglio corto',
        'Il percorso attraversa la strada provinciale SP83: tieni il cane vicino all’attraversamento',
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
  batch: 'APT Trento batch 1 (Viote, Marzola and the Bedollo multisensory path)',
  at: '2026-12-03T20:00:00.000Z',
  source: { ...APT, tag: 'tourist board', header: () => 'APT Trento batch 1, tourist-board walks on Outdooractive' },
  countNote: 'with three APT Trento walks: the Bocca dei Vaioni from the Viote, Cima Marzola from the Rifugio Maranza and the Bedollo multisensory path.',
  walks,
};

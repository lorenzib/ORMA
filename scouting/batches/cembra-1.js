// Val di Cembra batch 1, from the 3 December 2026 screen of the Rete di Riserve Val di Cembra Avisio pool on Outdooractive
// (queue row 31: 29 new walks found by pool discovery on 2 December). Val di Cembra coast to coast (Cembra – Piazzole –
// Sevignano – Piazzo, low and sunny: a winter walk) and the Lago di Valda bog from Valda.
// Neither page has a Stato line or a closure notice.
// Of the 29: over the size limits, the Terre Sospese stages and tour 60015019; not drawable from the board line,
// 4; held for roads, I casali alti di Segonzano (SP77 1.2 km) and Le piccole frazioni di Valfloriana (SP250 360 m);
// held for directions (the page has none), Il Lac del Vedes; held for an owner call, Il paese fantasma di Ischiazza
// (a 50 m dead-end spur tagged via_ferrata in OSM at km 2.15); photo-only holds go to the backoffice sheet (Monte Barco,
// Pincaldo, Prà del Manz ×2, Potzmauer, Valda from Ponciach ×2, Sentiero dei vecchi mestieri, Masi custodi
// dell'Avisio, Le torbiere d'alta quota del Monte Corno, I pascoli della valle dei fiori, Alpeggi alle pendici del
// Lagorai).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const CEMBRA = {
  name: 'Rete di Riserve Val di Cembra Avisio',
  publisher: 'Rete di Riserve Val di Cembra Avisio (on Outdooractive)',
  operator: 'Rete di Riserve Val di Cembra Avisio',
  authority: 'Rete di Riserve Val di Cembra Avisio',
  portal: 'Rete di Riserve Val di Cembra Avisio on Outdooractive',
};

const SEGONZANO_REG = 'https://www.comune.segonzano.tn.it/content/download/2680/36743/1/Regolamento+di+polizia+urbana+modificato+con+CC+29-2009.pdf';
const PRATI_DI_MONTE = 'https://www.provincia.tn.it/News/Approfondimenti/Riserva-naturale-provinciale-Prati-di-Monte-attivita-ammesse-e-divieti';
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `cembra-1/img/${file}` });

const walks = [
  {
    id: 'cembra-coast-to-coast',
    oa: 59999393,
    source: CEMBRA,
    name: 'Val di Cembra coast to coast',
    slug: 'val-di-cembra-coast-to-coast',
    gloss: 'a loop across the Val di Cembra from Cembra, down through terraced vineyards to a footbridge over the Avisio, up path E463 to Piazzole and Sevignano, through the woods past the Segonzano earth pyramids to Piazzo, and back over the Ponte dell’Amicizia and along the river',
    pageName: 'Val di Cembra coast to coast',
    loop: true,
    quote: 'Distanza 13,1 km · Durata 4:30 h · Salita 750 m · Discesa 750 m · Difficoltà T2 · “Per strade di campagna tra i vigneti si risale verso Cembra”',
    area: 'Cembra – Avisio – Piazzole – Sevignano – Piazzo – Ponte dell’Amicizia (Cembra Lisignago, Lona-Lases and Segonzano, Val di Cembra)',
    km1: 13.1,
    distance: 13.1,
    elevation: 750,
    hours: '4.5',
    comment: 'A loop, as the board draws it (4% walked twice at the Cembra end: clean). Communes: Cembra Lisignago and Lona-Lases (no dog regulation online; the Cembra Lisignago ordinance for the Lago Santo is off the line) and Segonzano (Regolamento di polizia urbana as amended by DCC 29/2009, Art. 39 c.1: dogs on a lead or muzzled along streets and other public places): lead-or-muzzle line. Protected: the Avisio river park (parco fluviale) at 13 of 200 samples; no dog rule. Roads: about 290 m on the SP101 (the Ponte dell’Amicizia and the Traversa Valle di Cembra) and a crossing of the SP71; country lanes 26%; hazard line. Grade T2 on the page: caution line. Between 417 m and 854 m, in sunny vineyards: a winter walk.',
    startLabel: 'The sports ground at Cembra, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the sports ground (campo sportivo) at Cembra, in the Val di Cembra.',
      sequence: 'From the sports ground take a country road that drops through vineyards on steep terraced slopes to the bank of the Avisio. Cross the footbridge over the river opposite the Pozzolago power station, a 1920s industrial building still at work. From the gorge climb on path E463 to Piazzole, a small, pretty hamlet among the fields. From Piazzole go on up E463 to the provincial road, follow it briefly uphill and turn left for Sevignano. Walk through the village, with its art works dedicated to the “beghel”, the owl, to the locality of Prada. Go on through the wood towards the Val Pomara, following the signs for the Piramidi di Segonzano. Cross the Rio Regnana and the paved road beyond it, and follow the road through the wood down to the Chiosco delle Piramidi. Go on down to the village of Piazzo and on to the Ponte dell’Amicizia. Cross the bridge, turn left and follow the Avisio for about 1 km. Country roads through the vineyards lead back up to Cembra.',
      switches: 'The country road from the Cembra sports ground down to the Avisio; the footbridge by the Pozzolago power station; path E463 up to Piazzole and the provincial road; briefly uphill, then left for Sevignano and Prada; through the wood towards the Val Pomara on the signs for the Piramidi di Segonzano; across the Rio Regnana and the paved road; down to the Chiosco delle Piramidi and Piazzo; the Ponte dell’Amicizia; left along the Avisio for about 1 km; the country roads through the vineyards back up to Cembra.',
    },
    routeNumbers: 'From the Cembra sports ground, country roads down to the Avisio, path E463 up to Piazzole and the provincial road, Sevignano and Prada, the signed way through the wood to the Piramidi di Segonzano and Piazzo, the Ponte dell’Amicizia, the Avisio for about 1 km and the vineyard roads back up to Cembra.',
    shapeNote: 'A loop, as the Rete di Riserve Val di Cembra Avisio draws it: across the Avisio and up to Sevignano, round by the Segonzano pyramids and Piazzo, and back over the Ponte dell’Amicizia (13.1 km, 4:30 h).',
    elevationText: 'Official: 13.1 km loop, 750 m up and down, 4:30 h, T2, between 417 m and 854 m (Rete di Riserve Val di Cembra Avisio on Outdooractive).',
    photo: {
      ...BYSA4, ...img('trentino-59999393.jpg'),
      file: 'Piazzo, chiesa dell\'Immacolata 03.jpg',
      creator: 'Syrio',
      date: '28 May 2023',
      distance: 2,
      credit: 'The church of the Immacolata in Piazzo, on the walk',
      alt: 'A small pale yellow church with a pointed roof and an arched porch on stone columns, above a flight of steps on a paved village square',
    },
    shade: 40,
    heat: 'high',
    hazards: [
      'The Rete di Riserve grades the walk T2: wear proper shoes and take the steeper paths slowly with your dog',
      'About 300 m of the walk is on the SP101 provincial road, over the Ponte dell’Amicizia, and the walk crosses the provincial road above Piazzole and the paved road past the Rio Regnana: keep your dog on a short lead there',
      'The walk crosses the Avisio on a footbridge and follows its bank for about 1 km: keep your dog out of the river',
    ],
    terrainType: 'Country roads, woodland paths and village streets',
    shadeDesc: 'Open on the terraced vineyards and in the villages; shaded in the woods towards the Val Pomara and in the Avisio gorge.',
    terrainDesc: 'A walk right across the Val di Cembra, from one side of the valley to the other. Country roads drop through steep terraced vineyards to the Avisio and the 1920s Pozzolago power station; path E463 climbs to the hamlets of Piazzole and Sevignano, with its owl art works; a wooded stretch leads past the Segonzano earth pyramids to Piazzo, and the way back follows the river before climbing through the vineyards to Cembra.',
    waterDesc: 'The walk passes through Piazzole, Sevignano and Piazzo, but the page names no fountain. Carry water and a bowl for your dog, above all in summer on the open vineyard slopes.',
    tips: 'Start at the Cembra sports ground: 13.1 km round with 750 m of climb, about 4 h 30. Low and sunny, it is a good walk in winter; in summer start early, before the vineyards heat up.',
    desc: 'A loop across the Val di Cembra from Cembra, down through terraced vineyards to the Avisio, up to Piazzole and Sevignano, past the Segonzano earth pyramids to Piazzo, and back along the river. 13.1 km, about 4 h 30.',
    dogNotes: 'Keep your dog on a lead or muzzled through the villages and along the roads in Segonzano: its police regulation requires one or the other in public places.',
    sources: [
      'Comune di Segonzano, Regolamento di polizia urbana (as amended by DCC 29 of 2009), Art. 39 “Cani”, c. 1: dogs are led on a lead or with a muzzle along streets and other public places or places open to the public',
      'Comune di Cembra Lisignago and Comune di Lona-Lases: no police or animal regulation with a dog rule is published online',
    ],
    links: [{ label: 'Comune di Segonzano, Regolamento di polizia urbana (PDF), Art. 39', url: SEGONZANO_REG }],
    line: { km: 13.1, ascent: 750, time: '4:30', thereAndBack: false },
    itName: 'Val di Cembra coast to coast',
    it: {
      gloss: 'un anello attraverso la Val di Cembra da Cembra, giù tra i vigneti terrazzati fino a una passerella sull’Avisio, su per il sentiero E463 fino a Piazzole e Sevignano, nel bosco oltre le Piramidi di Segonzano fino a Piazzo, e ritorno dal Ponte dell’Amicizia e lungo il fiume',
      desc: 'Un anello attraverso la Val di Cembra da Cembra, giù tra i vigneti terrazzati fino all’Avisio, su fino a Piazzole e Sevignano, oltre le Piramidi di Segonzano fino a Piazzo, e ritorno lungo il fiume. 13,1 km, circa 4 h 30.',
      tips: 'Parti dal campo sportivo di Cembra: 13,1 km ad anello con 750 m di dislivello, circa 4 h 30. Basso e soleggiato, è un bel giro anche d’inverno; d’estate parti presto, prima che i vigneti si scaldino.',
      terrainType: 'Strade di campagna, sentieri nel bosco e vie di paese',
      shadeDesc: 'Scoperto sui vigneti terrazzati e nei paesi; ombreggiato nei boschi verso la Val Pomara e nella forra dell’Avisio.',
      terrainDesc: 'Una traversata della Val di Cembra, da un versante all’altro. Strade di campagna scendono tra ripidi vigneti terrazzati fino all’Avisio e alla Centrale di Pozzolago degli anni ’20; il sentiero E463 sale ai borghi di Piazzole e Sevignano, con le sue opere dedicate al gufo; un tratto nel bosco porta oltre le Piramidi di Segonzano fino a Piazzo, e il ritorno segue il fiume prima di risalire tra i vigneti fino a Cembra.',
      waterDesc: 'Il percorso attraversa Piazzole, Sevignano e Piazzo, ma la pagina non indica fontane. Porta acqua e una ciotola per il cane, soprattutto d’estate sui pendii aperti dei vigneti.',
      dogNotes: 'Tieni il cane al guinzaglio o con la museruola nei paesi e lungo le strade di Segonzano: il regolamento di polizia urbana lo richiede nei luoghi pubblici.',
      startLabel: 'Il campo sportivo di Cembra, la partenza ufficiale',
      alt: 'Una piccola chiesa giallo chiaro con il tetto a punta e un portico ad archi su colonne di pietra, sopra una scalinata su una piazzetta lastricata di paese',
      credit: 'La chiesa dell’Immacolata a Piazzo, sul percorso',
      start: 'Parti dal campo sportivo di Cembra, in Val di Cembra.',
      sequence: 'Dal campo sportivo di Cembra prendi una strada di campagna che scende, tra i vigneti coltivati su ripidi pendii terrazzati, fin sulla riva dell’Avisio. Attraversa la passerella sul fiume di fronte alla Centrale di Pozzolago, un pregevole esempio di architettura industriale degli anni ’20 del Novecento, tuttora in attività. Dalla forra del torrente sali seguendo il sentiero E463 fino all’abitato di Piazzole, un piccolo e grazioso borgo immerso nella campagna. Da Piazzole sali per il segnavia E463 fino alla strada provinciale, seguila brevemente verso monte e svolta poi a sinistra fino a Sevignano. Attraversa il paese, ammirando le graziose opere d’arte dedicate al “beghel” (il gufo), e raggiungi la località Prada. Prosegui nel bosco verso la Val Pomara seguendo le indicazioni per le Piramidi di Segonzano. Raggiunto il Rio Regnana, attraversalo e, oltrepassata la strada asfaltata, prosegui per la strada nel bosco che scende al Chiosco delle Piramidi. Scendi ancora verso il grazioso paese di Piazzo e prosegui fino al Ponte dell’Amicizia. Dopo averlo attraversato svolta a sinistra e costeggia l’Avisio per circa 1 km. Per strade di campagna tra i vigneti risali verso Cembra.',
      switches: 'La strada di campagna dal campo sportivo di Cembra fino all’Avisio; la passerella davanti alla Centrale di Pozzolago; il sentiero E463 fino a Piazzole e alla strada provinciale; brevemente verso monte, poi a sinistra per Sevignano e Prada; nel bosco verso la Val Pomara seguendo le indicazioni per le Piramidi di Segonzano; oltre il Rio Regnana e la strada asfaltata; giù fino al Chiosco delle Piramidi e a Piazzo; il Ponte dell’Amicizia; a sinistra lungo l’Avisio per circa 1 km; le strade di campagna tra i vigneti fino a Cembra.',
      hazards: [
        'La Rete di Riserve classifica il percorso T2: porta scarpe adatte e affronta con calma i sentieri più ripidi insieme al cane',
        'Circa 300 m del percorso sono sulla strada provinciale SP101, sul Ponte dell’Amicizia, e il giro attraversa la provinciale sopra Piazzole e la strada asfaltata oltre il Rio Regnana: lì tieni il cane al guinzaglio corto',
        'Il percorso attraversa l’Avisio su una passerella e ne segue la riva per circa 1 km: tieni il cane fuori dal fiume',
      ],
    },
  },
  {
    id: 'valda-lago-di-valda',
    oa: 60451793,
    source: CEMBRA,
    name: 'Lago di Valda bog from Valda',
    slug: 'lago-di-valda-torbiera-da-valda',
    gloss: 'a loop from Valda in the upper Val di Cembra up to the meadows and old rural houses of Le Bornie, through larch woods to the Lago di Valda, a high peat bog in the Prati di Monte provincial reserve, and back past an old wolf trap and a lime kiln',
    pageName: 'Il Lago di Valda, torbiera d\'alta quota',
    loop: true,
    quote: 'Distanza 11,4 km · Durata 4:30 h · Salita 650 m · Discesa 650 m · Difficoltà Media · “seguendo le indicazioni verso la località Noval - Lago di Valda”',
    area: 'Valda – Le Bornie – Lago di Valda – Ponciach (Altavalle, Val di Cembra)',
    km1: 11.4,
    distance: 11.4,
    elevation: 650,
    hours: '4.5',
    comment: 'A loop, as the board draws it (0% walked twice). Commune: Altavalle for the whole line (no dog regulation online). Protected: the Riserva naturale provinciale Prati di Monte round the Lago di Valda (9 of 174 samples), whose rules forbid letting dogs roam (“lasciare vagare cani”): lead line for the reserve; the Rete di Riserve Val di Cembra Avisio sets no dog rule of its own. Roads: about 70 m of the SS612 (Via Centrale) in Valda, 110 m in all; lanes 6%; hazard line. Grade Media; OSM tags the paths hiking. High point 1,417 m: not a winter walk.',
    startLabel: 'The church of Valda (Altavalle), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the church of Valda, a village of Altavalle in the upper Val di Cembra.',
      sequence: 'Climb from behind the church of Valda towards the small hamlet of Le Bornie, where wide meadows surround a small group of old rural houses. You can visit the hamlet now or on the way back. Follow the signs for Noval – Lago di Valda to the Lago di Valda, a peat bog of great natural value. Then follow the signs for Ponciach until, after a few kilometres, you find the signs for the lovara and Le Bornie. On the way back you pass two old structures: the lovara, an old trap for catching wolves, and, close to the hamlet, a calcara, an old kiln for making lime.',
      switches: 'Up from behind the church of Valda to Le Bornie; the signs for Noval – Lago di Valda to the bog; the signs for Ponciach; after a few kilometres, the signs for the lovara and Le Bornie; past the lovara and the calcara back to Valda.',
    },
    routeNumbers: 'From the church of Valda, up to Le Bornie and on the signs for Noval – Lago di Valda to the bog, then on the signs for Ponciach and back on the signs for the lovara and Le Bornie to Valda.',
    shapeNote: 'A loop, as the Rete di Riserve Val di Cembra Avisio draws it: up by Le Bornie to the Lago di Valda and back by Ponciach and the lovara (11.4 km, 4:30 h).',
    elevationText: 'Official: 11.4 km loop, 650 m up and down, 4:30 h, Media, between 768 m and 1,417 m (Rete di Riserve Val di Cembra Avisio on Outdooractive).',
    photo: {
      ...MLY, ...img('trentino-60451793.jpg'),
      key: '712100761852109',
      creator: 'AlessioMela',
      date: '13 September 2025',
      distance: 5,
      credit: 'The path past the fenced Lago di Valda bog, on the walk',
      alt: 'A mown grassy path runs between wooden posts beside a rail fence, with a russet bog meadow and a fir wood beyond',
    },
    shade: 55,
    heat: 'moderate',
    hazards: [
      'Valda’s main street is the SS612 valley road: keep your dog on a short lead for the first and last few minutes in the village',
      'The Lago di Valda is a fragile peat bog inside a nature reserve: keep your dog on its lead and out of the bog and the water',
    ],
    terrainType: 'Woodland paths and forest tracks',
    shadeDesc: 'Larch and fir woods for much of the way; the meadows of Le Bornie and the bog are open.',
    terrainDesc: 'A walk through a string of fine habitats in the upper Val di Cembra: the flowery meadows round the old houses of Le Bornie, open larch woods once grazed and tapped for resin, small pools and the high peat bog of the Lago di Valda, one of the most valuable protected areas of the Rete di Riserve. The way back passes a lovara, an old wolf trap, and a lime kiln.',
    waterDesc: 'The page names no fountain on the way. Carry water and a bowl for your dog, and do not let it drink from or wade into the bog.',
    tips: 'Start at the church of Valda: 11.4 km round with 650 m of climb, about 4 h 30. Visit Le Bornie on the way up or on the way back.',
    desc: 'A loop from Valda in the upper Val di Cembra through the meadows of Le Bornie and larch woods to the Lago di Valda, a high peat bog in the Prati di Monte reserve, and back past an old wolf trap. 11.4 km, about 4 h 30.',
    dogNotes: 'Keep your dog on its lead round the Lago di Valda: the Prati di Monte provincial nature reserve forbids letting dogs roam.',
    sources: [
      'Provincia autonoma di Trento, Riserva naturale provinciale Prati di Monte – attività ammesse e divieti: letting dogs or other domestic animals roam is forbidden (“lasciare vagare cani o altri animali domestici”)',
      'Comune di Altavalle: no police or animal regulation with a dog rule is published online',
    ],
    links: [{ label: 'Provincia autonoma di Trento, Riserva naturale provinciale Prati di Monte – attività ammesse e divieti', url: PRATI_DI_MONTE }],
    line: { km: 11.4, ascent: 650, time: '4:30', thereAndBack: false },
    itName: 'La torbiera del Lago di Valda da Valda',
    it: {
      gloss: 'un anello da Valda, nell’alta Val di Cembra, ai prati e alle antiche case rurali delle Bornie, tra i lariceti fino al Lago di Valda, una torbiera d’alta quota nella Riserva provinciale Prati di Monte, e ritorno passando per un’antica lovara e una calcara',
      desc: 'Un anello da Valda, nell’alta Val di Cembra, tra i prati delle Bornie e i lariceti fino al Lago di Valda, una torbiera d’alta quota nella Riserva Prati di Monte, e ritorno passando per un’antica trappola per lupi. 11,4 km, circa 4 h 30.',
      tips: 'Parti dalla chiesa di Valda: 11,4 km ad anello con 650 m di dislivello, circa 4 h 30. Visita le Bornie all’andata o al ritorno.',
      terrainType: 'Sentieri nel bosco e strade forestali',
      shadeDesc: 'Lariceti e abetaie per buona parte del giro; i prati delle Bornie e la torbiera sono scoperti.',
      terrainDesc: 'Un susseguirsi di ambienti di pregio nell’alta Val di Cembra: i prati ricchi di specie attorno alle antiche case delle Bornie, i lariceti radi un tempo usati come pascolo e fonte di resina, i piccoli specchi d’acqua e la torbiera in quota del Lago di Valda, una delle aree protette più importanti della Rete di Riserve. Il ritorno passa per una lovara, l’antica trappola per lupi, e una calcara.',
      waterDesc: 'La pagina non indica fontane lungo il percorso. Porta acqua e una ciotola per il cane, e non lasciarlo bere o entrare nella torbiera.',
      dogNotes: 'Tieni il cane al guinzaglio attorno al Lago di Valda: la Riserva naturale provinciale Prati di Monte vieta di lasciar vagare i cani.',
      startLabel: 'La chiesa di Valda (Altavalle), la partenza ufficiale',
      alt: 'Un sentiero erboso falciato passa tra paletti di legno accanto a una staccionata, con un prato di torbiera rossiccio e un bosco di abeti sullo sfondo',
      credit: 'Il sentiero lungo la torbiera recintata del Lago di Valda, sul percorso',
      start: 'Parti dalla chiesa di Valda, paese di Altavalle nell’alta Val di Cembra.',
      sequence: 'Per raggiungere il Lago di Valda sali da dietro la chiesa di Valda e dirigiti verso la piccola frazione delle Bornie, dove ti accolgono vasti prati con al centro un piccolo nucleo di antiche case rurali. Puoi decidere di entrare e visitare la frazione oppure proseguire (potrai visitarla al rientro) seguendo le indicazioni verso la località Noval – Lago di Valda. Raggiunta la torbiera del Lago di Valda, un habitat di grandissimo pregio naturalistico, prosegui seguendo le indicazioni per Ponciach fino a quando, dopo alcuni chilometri, troverai le indicazioni per la lovara e le Bornie. Lungo il sentiero di rientro potrai osservare due manufatti storici molto interessanti: la lovara, ossia l’antica trappola per catturare i lupi, e una calcara proprio in prossimità della frazione, un’antica fornace per la produzione della calce.',
      switches: 'Su da dietro la chiesa di Valda fino alle Bornie; le indicazioni per Noval – Lago di Valda fino alla torbiera; le indicazioni per Ponciach; dopo alcuni chilometri, le indicazioni per la lovara e le Bornie; oltre la lovara e la calcara fino a Valda.',
      hazards: [
        'La via principale di Valda è la statale SS612 della valle: tieni il cane al guinzaglio corto nei primi e negli ultimi minuti in paese',
        'Il Lago di Valda è una delicata torbiera dentro una riserva naturale: tieni il cane al guinzaglio e fuori dalla torbiera e dall’acqua',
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
  batch: 'Val di Cembra batch 1 (coast to coast and the Lago di Valda)',
  at: '2026-12-03T14:00:00.000Z',
  source: { ...CEMBRA, tag: 'reserve network', header: () => 'Val di Cembra batch 1, reserve-network walks on Outdooractive' },
  countNote: 'with two Val di Cembra walks: the coast to coast from Cembra and the Lago di Valda bog from Valda.',
  walks,
};

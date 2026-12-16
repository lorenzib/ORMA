'use strict';
// Provence batch 6, part A: Randoxygène walks (board_page present) and Département des Alpes-Maritimes waymarked routes whose page is gone (OSM-only, measured figures), written from the rx6 fact packets (11 Dec 2026).

const FIRE06 = [
  'In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
  'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire',
];
const HEAT = [
  'Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
  'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi',
];
const HEAT_SHADED = [
  'Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
  'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi',
];
const PATOU = [
  'Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
  'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare',
];
const NO_WATER = 'No water point is given by the Département on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Il Département non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';
const NO_WATER_OSM = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_OSM_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';
const NATIONAL_LEAD = '';
const NATIONAL_LEAD_IT = '';
const OSM_OP = 'operator Département des Alpes-Maritimes: the waymarked line';
const OSM_MEASURED = 'operator Département des Alpes-Maritimes: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)';

const ESTEREL_LEAD = 'Keep your dog on a lead inside the Département’s Estérel park, about half of this walk: its rules ask for a lead all year (“tenus en laisse toute l’année”). ';
const ESTEREL_LEAD_IT = 'Tieni il cane al guinzaglio nel parco dipartimentale dell’Estérel, circa metà di questo percorso: il suo regolamento lo chiede tutto l’anno (“tenus en laisse toute l’année”). ';
const ESTEREL_SRC = 'Département des Alpes-Maritimes, règlement du parc naturel départemental de l’Estérel (arrêté of 17 December 2019), art. 6: dogs on a lead all year';
const ESTEREL_LINK = { label: 'Rules of the Parc naturel départemental de l’Estérel (PDF)', url: 'https://explorateursdesparcs.departement06.fr/sites/explorateurs_des_parcs/files/media/downloads/reglement_parc_de_lesterel.pdf' };

module.exports = [
  // ---------------------------------------------------------------- o11144060
  {
    id: 'provence-tour-de-gauron-bergue',
    key: 'o11144060',
    osmRelation: 11144060,
    name: 'Tour de Gauron loop from Bergue Supérieur',
    slug: 'tour-de-gauron-loop-from-bergue-superieur',
    itName: 'Anello del Tour de Gauron da Bergue Supérieur',
    gloss: 'a loop from Bergue Supérieur above the Roya on old paved mule paths through Granile and the Granges de Gauron to the Pas de la Tranchée, and back down the Vallon de Bergue',
    pageName: 'Tour de Gauron',
    page: 'https://randoxygene.departement06.fr/annuaire-general/tour-de-gauron',
    loop: true,
    shape: 'loop',
    quote: 'Dénivelée : +770 m / −770 m · Durée : 5 heures · Niveau : Randonnée sportive · Période conseillée : Juin à Septembre',
    area: 'Bergue Supérieur – Granile – Granges de Gauron – Pas de la Tranchée – Vallon de Bergue (Fontan, Tende)',
    km1: 11.1,
    distance: 11.1,
    elevation: 770,
    hours: '5',
    comment: 'Randoxygène page «Tour de Gauron» (Haut-Pays, Haute Roya, route 56): a loop from Bergue Supérieur through Granile and the Granges de Gauron to the Pas de la Tranchée and back down the Vallon de Bergue; the page gives +770 m / −770 m and 5 hours but no distance and no start line, so the km are measured on the waymarked route (drawn 11.14 km; ORMA’s 30 m terrain model gives 956 m up and 6:30 h, not used). Communes: Fontan, Tende (Alpes-Maritimes). The line is the Département’s waymarked route 56 in OpenStreetMap (relation 11144060). Protected areas: 5.1 km in the outer zone (aire d’adhésion) of the Parc national du Mercantour, no dog rule. Roads: none on the line; path (10.78 km), 310 m footway (the paved way through Granile) and 30 m of track. OSM: about 1.57 km of mountain_hiking (T2), the rocky path from just past Granile up towards Mont Bonsapel → caution line; the page also names two metal footbridges over the penstock and a small rock band on that climb (no cables, chains or ladders). The page calls the mountain still lived in and grazed, but names no flocks, pastoral zone or protection dogs, so no patou line. Shade 85%. High point 1,639 m. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Fontan or Tende.',
    startLabel: 'The hamlet of Bergue Supérieur (Fontan), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the hamlet of Bergue Supérieur (820 m), by the church, the page’s start.',
      sequence: 'From Bergue Supérieur (820 m), walk through the hamlet; a few metres past the church (signpost 33) the path climbs steadily between old terraces and passes below the cemetery. Keep climbing to cross a small ridge. The path then turns, levels out and reaches Granile (1,070 m); walk through the hamlet to a wide ramp that climbs to the left (signposts 219, 220). The way climbs again among the terraces, crosses two metal footbridges over the penstock that comes from the Lac des Mesches, gets over a small rock band and levels out from the Cime de Bonsapée (1,343 m, signpost 221). Through pleasant woodland you soon reach the first Granges de Gauron (1,350 m, signpost 222); carry on on the level, then climb a few zigzags to the Pas de la Tranchée (1,589 m, signpost 223). Cross on the south side (signpost 224) and go down along the Vallon de Bergue. Lower down you join a path that runs under the Rochers des Corbeaux, then drops in a few zigzags close to the Bergue Supérieur road (signpost 225). Follow the path along the slope above the road back to the entrance of the hamlet.',
      switches: 'Through Bergue Supérieur past the church (33); up between terraces below the cemetery and over a small ridge; level to Granile, then up the ramp on the left (219, 220); two footbridges over the penstock and a small rock band to the Cime de Bonsapée (221); through the wood to the Granges de Gauron (222); zigzags to the Pas de la Tranchée (223); south side (224) and down the Vallon de Bergue; under the Rochers des Corbeaux and down near the road (225); along the slope above the road back to the hamlet.'
    },
    routeNumbers: 'From the church in Bergue Supérieur, follow the Département’s yellow-waymarked route 56 from signpost 33 up to Granile (219, 220), then past 221 and 222 up to the Pas de la Tranchée (223), and down via 224 and 225 back to the hamlet, as the page describes it.',
    shapeNote: 'A loop from Bergue Supérieur up through Granile and the Granges de Gauron to the Pas de la Tranchée and back down the Vallon de Bergue, as the Département publishes it (11.1 km measured on the waymarked route, 770 m of climb, 5:00 h).',
    elevationText: 'Official 770 m of climb, 5 hours, level Randonnée sportive (Département des Alpes-Maritimes, Randoxygène page «Tour de Gauron»); distance 11.1 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11144060).',
    photo: null,
    photoWanted: 'the old paved mule path between Bergue Supérieur and Granile, or the view from the Pas de la Tranchée over the Vallon de la Bieugne to the upper Roya',
    shade: 85,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      'About 1.6 km, the rocky climb from just past Granile towards the Cime de Bonsapée, is mapped as a mountain path (T2): keep your dog close and take the steeper stretches slowly',
      'On that climb the path crosses two metal footbridges over a penstock and gets over a small rock band: help your dog across and take your time'
    ],
    terrainType: 'Old paved mule paths and mountain paths',
    shadeDesc: 'Mostly shaded (about 85% of the walk), with woodland before the Granges de Gauron; the high pass and the open slopes are in the sun.',
    terrainDesc: 'Bergue Inférieur and Bergue Supérieur sit on a steep sunny slope above the Roya and were only reached by road in 1945. The walk explores a mountain that is still lived in and grazed, on genuine old paved paths linking Bergue with Granile and the Granges de Gauron, inside the outer zone of the Parc national du Mercantour. From the Pas de la Tranchée there is a wide view over the upper Roya and the frontier ridge, with the Vallon de la Bieugne below.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk starts and ends in the hamlet of Bergue Supérieur and passes through Granile: keep your dog on a lead there. The page says this mountain is still grazed, so keep your dog close if you meet livestock.',
    tips: 'Start in Bergue Supérieur (820 m), reached from Fontan by the D42: about 11.1 km measured with 770 m of climb, 5 h as the Département lists. The Département advises June to September. ' + NATIONAL_LEAD,
    desc: 'A loop from Bergue Supérieur above the Roya on old paved mule paths through Granile and the Granges de Gauron to the Pas de la Tranchée and back down the Vallon de Bergue: 11.1 km as measured on the waymarked route, 5 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Tour de Gauron»: route, figures and signposts',
      'OpenStreetMap relation 11144060 «Tour de Gauron», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Tour de Gauron', url: 'https://randoxygene.departement06.fr/annuaire-general/tour-de-gauron' }
    ],
    line: { guidefile: 'provence-6/o11144060.gpx', km: 11.14, ascent: 770, time: '5:00' },
    it: {
      gloss: 'un anello da Bergue Supérieur sopra la Roya su vecchie mulattiere lastricate attraverso Granile e le Granges de Gauron fino al Pas de la Tranchée, e ritorno giù per il Vallon de Bergue',
      desc: 'Un anello da Bergue Supérieur sopra la Roya su vecchie mulattiere lastricate attraverso Granile e le Granges de Gauron fino al Pas de la Tranchée e ritorno giù per il Vallon de Bergue: 11,1 km misurati sul percorso segnato, 5 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti da Bergue Supérieur (820 m), che si raggiunge da Fontan con la D42: circa 11,1 km misurati con 770 m di dislivello, 5 h come indica il Département. Il Département consiglia da giugno a settembre. ' + NATIONAL_LEAD_IT,
      terrainType: 'Vecchie mulattiere lastricate e sentieri di montagna',
      shadeDesc: 'Quasi tutto all’ombra (circa l’85% del percorso), con il bosco prima delle Granges de Gauron; il passo e i versanti aperti sono al sole.',
      terrainDesc: 'Bergue Inférieur e Bergue Supérieur stanno su un ripido versante soleggiato sopra la Roya e sono state raggiunte da una strada solo nel 1945. Il percorso scopre una montagna ancora abitata e pascolata, su autentici vecchi sentieri lastricati che collegano Bergue a Granile e alle Granges de Gauron, nella zona esterna del Parc national du Mercantour. Dal Pas de la Tranchée si apre un’ampia vista sull’alta Roya e sulla cresta di confine, con il Vallon de la Bieugne sotto.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso parte e finisce nella frazione di Bergue Supérieur e attraversa Granile: lì tieni il cane al guinzaglio. La pagina dice che questa montagna è ancora pascolata, quindi tieni il cane vicino se incontri animali al pascolo.',
      startLabel: 'La frazione di Bergue Supérieur (Fontan), la partenza pubblicata',
      start: 'Parti dalla frazione di Bergue Supérieur (820 m), vicino alla chiesa, la partenza indicata dalla pagina.',
      sequence: 'Da Bergue Supérieur (820 m) attraversa a piedi la frazione; pochi metri dopo la chiesa (palina 33) il sentiero sale con regolarità tra vecchi terrazzamenti e passa sotto il cimitero. Continua a salire fino a superare una piccola cresta. Il sentiero poi gira, diventa pianeggiante e raggiunge Granile (1.070 m); attraversa la frazione fino a un’ampia rampa che sale a sinistra (paline 219, 220). Il percorso risale tra i terrazzamenti, passa due passerelle metalliche sopra la condotta forzata che scende dal Lac des Mesches, supera una piccola fascia rocciosa e diventa pianeggiante dalla Cime de Bonsapée (1.343 m, palina 221). In un bel sottobosco raggiungi presto le prime Granges de Gauron (1.350 m, palina 222); prosegui in piano, poi sali con alcuni tornanti fino al Pas de la Tranchée (1.589 m, palina 223). Attraversa sul versante sud (palina 224) e scendi lungo il Vallon de Bergue. Più in basso ritrovi un sentiero che corre sotto i Rochers des Corbeaux, poi scende con alcuni tornanti vicino alla strada di Bergue Supérieur (palina 225). Segui il sentiero a mezza costa sopra la strada fino all’ingresso della frazione.',
      switches: 'Attraverso Bergue Supérieur oltre la chiesa (33); su tra i terrazzamenti sotto il cimitero e oltre una piccola cresta; in piano fino a Granile, poi su per la rampa a sinistra (219, 220); due passerelle sopra la condotta forzata e una piccola fascia rocciosa fino alla Cime de Bonsapée (221); nel bosco fino alle Granges de Gauron (222); tornanti fino al Pas de la Tranchée (223); versante sud (224) e giù per il Vallon de Bergue; sotto i Rochers des Corbeaux e giù vicino alla strada (225); a mezza costa sopra la strada fino alla frazione.',
      hazards: [
        FIRE06[1],
        'Circa 1,6 km, la salita rocciosa da poco dopo Granile verso la Cime de Bonsapée, sono segnati come sentiero di montagna (T2): tieni il cane vicino e affronta con calma i tratti più ripidi',
        'In quella salita il sentiero passa due passerelle metalliche sopra una condotta forzata e supera una piccola fascia rocciosa: aiuta il cane a passare e prenditi il tuo tempo'
      ]
    }
  },
  // ---------------------------------------------------------------- o11060939
  {
    id: 'provence-traversee-des-miroirs-saint-pons',
    key: 'o11060939',
    osmRelation: 11060939,
    name: 'Plateau des Miroirs to Gréolières from Saint-Pons',
    slug: 'plateau-des-miroirs-to-greolieres-from-saint-pons',
    itName: 'Plateau des Miroirs fino a Gréolières da Saint-Pons',
    gloss: 'a there-and-back from the hamlet of Saint-Pons on old mule paths over the pastures to the Plateau des Miroirs and down the GR4 to Gréolières',
    pageName: 'Traversée des Miroirs',
    page: 'https://randoxygene.departement06.fr/annuaire-general/traversee-des-miroirs',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Au départ de Gréolières, hameau de Saint-Pons (780 m) · Dénivelée : +420 m / −360 m · Durée : 3 heures 30 · Niveau : Moyenne · Période conseillée : Avril à décembre',
    area: 'Saint-Pons – Font Roubaud – Plateau des Miroirs – Gréolières-Haute – Gréolières (Gréolières)',
    km1: 13.3,
    distance: 13.3,
    elevation: 780,
    hours: '5.75',
    comment: 'Randoxygène page «Traversée des Miroirs» (Moyen-Pays, Siagne – Loup, route 05): a one-way traverse from the hamlet of Saint-Pons over the Plateau des Miroirs and down the GR4 to Gréolières; the page’s figures are one way (+420 m / −360 m, 3 hours 30, no distance) and it suggests a car shuttle back to Saint-Pons. Built as the same-path there-and-back: 13.3 km and 5:45 h measured by ORMA on the doubled line (drawn 13.19 km), climb 780 m = the page’s 420 m up plus 360 m (the climb back); ORMA’s terrain model gives 749 m. Commune: Gréolières (Alpes-Maritimes). The line is the Département’s waymarked route 05 in OpenStreetMap (relation 11060939). Protected areas: none on the line. Roads: none; path (10.29 km) and track (2.89 km). OSM: no mountain_hiking (T2) on the line (2.62 km hiking). The page warns that pastoral activity is very present and asks walkers to keep away from the protection dogs → patou line. Shade 9%. High point 1,169 m. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Gréolières.',
    startLabel: 'The little square of the hamlet of Saint-Pons (Gréolières), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the little square of the hamlet of Saint-Pons (780 m), off the D2 between Coursegoules and Gréolières, the page’s start.',
      sequence: 'From the little square of Saint-Pons (780 m), take the path behind the hamlet (signpost 178), which climbs through old cultivation terraces now taken back by downy oaks. At the junction with the Coursegoules path (signpost 179), climb left (north) and rise steadily through pastures and broom heath to the plateau of Font Roubaud (1,100 m), where a spring has been fitted out. Carry on due west on a gently rising traverse to the Plateau des Miroirs, where some sheepfolds have been nicely restored. After the high point of the route (1,170 m, signpost 192), go on more or less on the level towards the cliffs of the Cheiron to the junction with the GR4 (1,080 m, signpost 193), below the Collet de Barri. Drop down on the GR4 towards the ruins of Gréolières-Haute and then the village of Gréolières (840 m, signpost 30), about 6.6 km from the start. Turn round there and come back the same way to Saint-Pons.',
      switches: 'Path behind Saint-Pons (178) up through old terraces; left (north) at the Coursegoules junction (179), up through pastures to Font Roubaud; west to the Plateau des Miroirs and the high point (192); level towards the Cheiron to the GR4 (193); down the GR4 past Gréolières-Haute to Gréolières (30), about 6.6 km; back the same way.'
    },
    routeNumbers: 'From the square in Saint-Pons, follow the Département’s yellow-waymarked route 05 from signpost 178 up past 179 to the Plateau des Miroirs (192), then on to the GR4 at 193 and down it to Gréolières (30), and back the same way, as the page describes the way out.',
    shapeNote: 'The Département’s one-way Traversée des Miroirs walked out and back on the same path, from Saint-Pons over the Plateau des Miroirs down to Gréolières and back (13.3 km and 5:45 h measured on the doubled waymarked route, 780 m of climb from the page’s +420 m / −360 m one way).',
    elevationText: 'Official one way: 420 m of climb and 360 m of descent, 3 hours 30, level Moyenne (Département des Alpes-Maritimes, Randoxygène page «Traversée des Miroirs»); walked there and back: 13.3 km and 5:45 h measured on the waymarked route, 780 m of climb. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11060939), doubled.',
    photo: null,
    photoWanted: 'the dolines and restored sheepfolds of the Plateau des Miroirs under the Cheiron, or the mule path with the view over Gréolières and Cipières',
    shade: 9,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      PATOU[0]
    ],
    terrainType: 'Old mule paths and tracks over open pastures',
    shadeDesc: 'Almost no shade (under a tenth of the walk): a sunny route over open pastures and bare plateau.',
    terrainDesc: 'Saint-Pons is a handful of houses round a small rustic chapel at the foot of the south side of the Cheiron, like an oasis in dry country. Higher up, low walls, enclosures, terraces and sheepfolds on the bare open ground show how hard past generations worked this thin soil. The sunny route follows fine old mule paths with wide views over the villages of Cipières and Gréolières; in winter the dolines of the Plateau des Miroirs can freeze into a natural ice rink.',
    waterDesc: 'The page mentions a spring fitted out on the plateau of Font Roubaud (1,100 m), on the way out, but says nothing about whether it runs all year. Bring water and a bowl for your dog.',
    dogNotes: 'The page warns that pastoral activity is very present here and asks walkers to leave the flocks in peace and keep away from the protection dogs: keep your dog on a short lead on the pastures. At the turn you reach the village of Gréolières: keep your dog on a lead there too.',
    tips: 'Start on the square in Saint-Pons (780 m): the page’s one-way 420 m up and 360 m down in 3 h 30 make about 13.3 km, 780 m of climb and 5 h 45 there and back as measured on the waymarked route; walked this way you need no car shuttle. The Département advises April to December. The route is sunny and almost without shade, so on warm days start early. ' + NATIONAL_LEAD,
    desc: 'A there-and-back from the hamlet of Saint-Pons on old mule paths over open pastures to the Plateau des Miroirs and down the GR4 to Gréolières: 13.3 km, 5 h 45 as measured on the waymarked route walked both ways.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Traversée des Miroirs»: route, one-way figures and signposts',
      'OpenStreetMap relation 11060939 «Traversée des Miroirs», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Traversée des Miroirs', url: 'https://randoxygene.departement06.fr/annuaire-general/traversee-des-miroirs' }
    ],
    line: { guidefile: 'provence-6/o11060939.gpx', km: 13.19, ascent: 780, time: '5:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dalla frazione di Saint-Pons su vecchie mulattiere tra i pascoli fino al Plateau des Miroirs e giù per il GR4 fino a Gréolières',
      desc: 'Un andata e ritorno dalla frazione di Saint-Pons su vecchie mulattiere tra pascoli aperti fino al Plateau des Miroirs e giù per il GR4 fino a Gréolières: 13,3 km, 5 h 45 come misurato sul percorso segnato percorso nei due sensi.',
      tips: 'Parti dalla piazzetta di Saint-Pons (780 m): i 420 m di salita e 360 m di discesa in 3 h 30 della pagina, solo andata, diventano circa 13,3 km, 780 m di dislivello e 5 h 45 andata e ritorno come misurato sul percorso segnato; fatto così non serve una navetta in auto. Il Département consiglia da aprile a dicembre. Il percorso è soleggiato e quasi senza ombra: nelle giornate calde parti presto. ' + NATIONAL_LEAD_IT,
      terrainType: 'Vecchie mulattiere e piste tra pascoli aperti',
      shadeDesc: 'Quasi senza ombra (meno di un decimo del percorso): un itinerario soleggiato tra pascoli aperti e altopiano spoglio.',
      terrainDesc: 'Saint-Pons è un pugno di case intorno a una piccola cappella rustica ai piedi del versante sud del Cheiron, come un’oasi in un paesaggio arido. Più in alto, muretti, recinti, terrazzamenti e ovili sui vasti spazi spogli mostrano quanto le generazioni passate abbiano lavorato questa terra povera. Il percorso soleggiato segue belle vecchie mulattiere con ampie viste sui paesi di Cipières e Gréolières; d’inverno le doline del Plateau des Miroirs possono gelare e diventare una pista di pattinaggio naturale.',
      waterDesc: 'La pagina cita una sorgente sistemata sull’altopiano di Font Roubaud (1.100 m), all’andata, ma non dice se scorre tutto l’anno. Porta acqua e una ciotola per il cane.',
      dogNotes: 'La pagina avverte che qui la pastorizia è molto presente e chiede di lasciare tranquille le greggi e di stare lontano dai cani da guardiania: sui pascoli tieni il cane al guinzaglio corto. Al punto di ritorno arrivi nel paese di Gréolières: anche lì tieni il cane al guinzaglio.',
      startLabel: 'La piazzetta della frazione di Saint-Pons (Gréolières), la partenza pubblicata',
      start: 'Parti dalla piazzetta della frazione di Saint-Pons (780 m), lungo la D2 tra Coursegoules e Gréolières, la partenza indicata dalla pagina.',
      sequence: 'Dalla piazzetta di Saint-Pons (780 m) prendi il sentiero dietro la frazione (palina 178), che sale tra vecchi terrazzamenti coltivati oggi ripresi dalle roverelle. All’incrocio con il sentiero di Coursegoules (palina 179) risali a sinistra (nord) e sali con regolarità tra pascoli e lande di ginestre fino all’altopiano di Font Roubaud (1.100 m), dove è stata sistemata una sorgente. Prosegui verso ovest con un traverso in leggera salita fino al Plateau des Miroirs, dove alcuni ovili sono stati restaurati con cura. Dopo il punto più alto del percorso (1.170 m, palina 192) continua più o meno in piano verso le pareti del Cheiron fino all’incrocio con il GR4 (1.080 m, palina 193), sotto il Collet de Barri. Scendi sul GR4 verso i ruderi di Gréolières-Haute e poi il paese di Gréolières (840 m, palina 30), a circa 6,6 km dalla partenza. Lì torna indietro per la stessa strada fino a Saint-Pons.',
      switches: 'Sentiero dietro Saint-Pons (178) su tra vecchi terrazzamenti; a sinistra (nord) all’incrocio per Coursegoules (179), su tra i pascoli fino a Font Roubaud; verso ovest fino al Plateau des Miroirs e al punto più alto (192); in piano verso il Cheiron fino al GR4 (193); giù per il GR4 oltre Gréolières-Haute fino a Gréolières (30), circa 6,6 km; ritorno per la stessa strada.',
      hazards: [
        FIRE06[1],
        PATOU[1]
      ]
    }
  },
  // ---------------------------------------------------------------- o11060876
  {
    id: 'provence-plateau-de-saint-barnabe-courmes',
    key: 'o11060876',
    osmRelation: 11060876,
    name: 'Plateau de Saint-Barnabé loop from Courmes',
    slug: 'plateau-de-saint-barnabe-loop-from-courmes',
    itName: 'Anello del Plateau de Saint-Barnabé da Courmes',
    gloss: 'a loop from Courmes up the Chemin des Combes to the karst Plateau de Saint-Barnabé and the Saint-Jean-Baptiste oratory, back along the GR51 above the upper Loup valley',
    pageName: 'Plateau de Saint-Barnabé',
    page: 'https://randoxygene.departement06.fr/annuaire-general/plateau-de-saint-barnabe',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Au départ de Courmes (630 m) · Dénivelée : +350 m / −350 m · Durée : 3 heures aller-retour · Niveau : Moyenne · Période conseillée : Toute l’année',
    area: 'Courmes – Chemin des Combes – Plateau de Saint-Barnabé – La Baisse – GR51 (Courmes)',
    km1: 6.6,
    distance: 6.6,
    elevation: 350,
    hours: '3',
    comment: 'Randoxygène page «Plateau de Saint-Barnabé» (Moyen-Pays, Siagne – Loup, route 02): a loop from Courmes up the Chemin des Combes to the plateau and the oratory at La Baisse, back along the GR51; the page gives +350 m / −350 m and «3 heures aller-retour» (the route is a loop; one time only) but no distance, so the km are measured on the waymarked route (drawn 6.56 km; ORMA’s terrain model gives 368 m up). Commune: Courmes (Alpes-Maritimes). The line is the Département’s waymarked route 02 in OpenStreetMap (relation 11060876). Protected areas: none on the line. Roads: no tertiary or bigger; 100 m of the Chemin de Saint-Barnabé (residential, tarmac) at the end into the village: 2% of 6.54 km; the rest is path (5.62 km), track (0.81 km, partly the Chemin de Grasse à Coursegoules) and 10 m of steps. OSM: no mountain_hiking (T2) on the line (1.49 km hiking). No flocks or pastoral zone in the page text. Shade 35%. High point 958 m. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Courmes.',
    startLabel: 'The car park in Courmes (Courmes), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park in Courmes (630 m), the page’s start.',
      sequence: 'From the car park (630 m), take the Chemin des Combes behind the communal building (signpost 250); it climbs first under oaks and then up the valley of the same name. Cross under the trees and up a bare slope to a level path (signpost 256). Turn right onto a balcony stretch, an easy section that brings you onto the wide Plateau de Saint-Barnabé, where a broad trail (south-east) leads to the Saint-Jean-Baptiste oratory, restored in 1998, at the place called La Baisse (952 m, signpost 255). Turn right onto the wide, almost level path (GR51) that crosses the plateau to its edge (948 m, signpost 254). A last look east shows the hamlet of Saint-Barnabé before you carry on along the GR51, with a fine view over the upper Loup valley, the Plateau de Cavillore, the village of Gourdon and, to the north, the Cheiron. Go right (signpost 253) down the steep path to the Vignes district, cross a track and walk a little way up it to rejoin the GR51 (signpost 252), which leads in a few minutes to the village (signpost 251).',
      switches: 'Behind the communal building (250) up the Chemin des Combes; under the trees and up a bare slope to a level path (256); right along the balcony onto the plateau and south-east to the oratory at La Baisse (255); right on the GR51 across the plateau to its edge (254); on along the GR51; right (253) down the steep path to Les Vignes; a little way up a track to the GR51 (252); into the village (251).'
    },
    routeNumbers: 'From the car park in Courmes, follow the Département’s yellow-waymarked route 02 from signpost 250 up the Chemin des Combes past 256 to the oratory at La Baisse (255), then right along the GR51 past 254 and down via 253 and 252 back to the village (251), as the page describes it.',
    shapeNote: 'A loop from Courmes up the Chemin des Combes to the Plateau de Saint-Barnabé and back along the GR51, as the Département publishes it (6.6 km measured on the waymarked route, 350 m of climb, 3:00 h).',
    elevationText: 'Official 350 m of climb, 3 hours, level Moyenne (Département des Alpes-Maritimes, Randoxygène page «Plateau de Saint-Barnabé»); distance 6.6 km measured on the waymarked route. The stored line follows the Département’s waymarked route in OpenStreetMap (relation 11060876).',
    photo: null,
    photoWanted: 'the white limestone and scattered oaks of the Plateau de Saint-Barnabé, or the Saint-Jean-Baptiste oratory at La Baisse',
    shade: 35,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'The path down from signpost 253 to the Vignes district is steep: take it slowly with your dog'
    ],
    terrainType: 'Woodland and balcony paths, a wide path across a karst plateau',
    shadeDesc: 'About a third in shade: oaks on the climb up the Chemin des Combes; the plateau and the GR51 are open.',
    terrainDesc: 'The Plateau de Saint-Barnabé is a wide bare syncline with dolines, limestone pavements and scattered clumps of oak, set between the rounded Puey Subert to the north and the Puy de Tourettes to the south. It opens to the west and lets in the mistral, so the climate can be harsh. Sun-bleached limestone worn into strange shapes by water gives parts of the plateau a lunar look.',
    waterDesc: NO_WATER,
    dogNotes: 'The plateau is open to the mistral: on a windy day keep your dog close on the bare ground. The last few minutes follow a lane into Courmes: put the lead on there.',
    tips: 'Start at the car park in Courmes (630 m), reached by the narrow D503 from the Gorges du Loup: about 6.6 km measured with 350 m of climb, 3 h as the Département lists. The Département advises it all year; the page notes the plateau escapes the sea’s influence and can be harsh in winter. ' + NATIONAL_LEAD,
    desc: 'A loop from Courmes up the Chemin des Combes to the karst Plateau de Saint-Barnabé and the Saint-Jean-Baptiste oratory, back along the GR51 above the upper Loup valley: 6.6 km as measured on the waymarked route, 3 h as the Département des Alpes-Maritimes lists.',
    sources: [
      'Département des Alpes-Maritimes, Randoxygène page «Plateau de Saint-Barnabé»: route, figures and signposts',
      'OpenStreetMap relation 11060876 «Plateau de Saint-Barnabé», ' + OSM_OP
    ],
    links: [
      { label: 'Randoxygène: Plateau de Saint-Barnabé', url: 'https://randoxygene.departement06.fr/annuaire-general/plateau-de-saint-barnabe' }
    ],
    line: { guidefile: 'provence-6/o11060876.gpx', km: 6.56, ascent: 350, time: '3:00' },
    it: {
      gloss: 'un anello da Courmes su per il Chemin des Combes fino all’altopiano carsico di Saint-Barnabé e all’oratorio di Saint-Jean-Baptiste, ritorno lungo il GR51 sopra l’alta valle del Loup',
      desc: 'Un anello da Courmes su per il Chemin des Combes fino all’altopiano carsico di Saint-Barnabé e all’oratorio di Saint-Jean-Baptiste, ritorno lungo il GR51 sopra l’alta valle del Loup: 6,6 km misurati sul percorso segnato, 3 h come indica il Département des Alpes-Maritimes.',
      tips: 'Parti dal parcheggio di Courmes (630 m), che si raggiunge con la stretta D503 dalle Gorges du Loup: circa 6,6 km misurati con 350 m di dislivello, 3 h come indica il Département. Il Département lo consiglia tutto l’anno; la pagina ricorda che l’altopiano sfugge all’influsso del mare e d’inverno può essere rigido. ' + NATIONAL_LEAD_IT,
      terrainType: 'Sentieri nel bosco e a mezza costa, un ampio sentiero su un altopiano carsico',
      shadeDesc: 'Ombra per circa un terzo: le querce nella salita del Chemin des Combes; l’altopiano e il GR51 sono aperti.',
      terrainDesc: 'Il Plateau de Saint-Barnabé è un’ampia sinclinale spoglia con doline, campi carreggiati e radi boschetti di querce, tra il Puey Subert, dalle forme arrotondate, a nord e il Puy de Tourettes a sud. Si apre a ovest e lascia entrare il mistral, quindi il clima può essere rigido. Il calcare sbiancato dal sole e modellato dall’acqua in forme strane dà a tratti all’altopiano un aspetto lunare.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'L’altopiano è esposto al mistral: nelle giornate di vento tieni il cane vicino sul terreno aperto. Gli ultimi minuti seguono una stradina che entra a Courmes: lì metti il guinzaglio.',
      startLabel: 'Il parcheggio di Courmes (Courmes), la partenza pubblicata',
      start: 'Parti dal parcheggio di Courmes (630 m), la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio (630 m) prendi dietro l’edificio comunale (palina 250) il Chemin des Combes, che sale prima sotto le querce e poi risale il vallone omonimo. Attraversa sotto gli alberi e sali per un versante spoglio fino a un tracciato pianeggiante (palina 256). Gira a destra su un tratto a mezza costa, facile, che porta sul vasto Plateau de Saint-Barnabé, dove un’ampia traccia (verso sud-est) raggiunge l’oratorio di Saint-Jean-Baptiste, restaurato nel 1998, nella località La Baisse (952 m, palina 255). Prendi a destra l’ampio sentiero quasi pianeggiante (GR51) che attraversa l’altopiano fino al suo bordo (948 m, palina 254). Un ultimo sguardo a est mostra la frazione di Saint-Barnabé, poi prosegui sul GR51, con una bella vista sull’alta valle del Loup, il Plateau de Cavillore, il paese di Gourdon e, a nord, il Cheiron. Vai a destra (palina 253) sul ripido sentiero che scende al quartiere delle Vignes, incrocia una pista e risalila per un breve tratto fino a ritrovare il GR51 (palina 252), che in pochi minuti porta al paese (palina 251).',
      switches: 'Dietro l’edificio comunale (250) su per il Chemin des Combes; sotto gli alberi e su per un versante spoglio fino a un tracciato in piano (256); a destra a mezza costa fino all’altopiano e verso sud-est all’oratorio di La Baisse (255); a destra sul GR51 attraverso l’altopiano fino al bordo (254); avanti sul GR51; a destra (253) giù per il ripido sentiero fino alle Vignes; breve risalita su una pista fino al GR51 (252); in paese (251).',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'Il sentiero che scende dalla palina 253 al quartiere delle Vignes è ripido: affrontalo con calma insieme al cane'
      ]
    }
  },
  // ---------------------------------------------------------------- o5747277
  {
    id: 'provence-circuit-du-castellet-saint-jeannet',
    key: 'o5747277',
    osmRelation: 5747277,
    name: 'Le Castellet loop from Saint-Jeannet',
    slug: 'le-castellet-loop-from-saint-jeannet',
    itName: 'Anello di Le Castellet da Saint-Jeannet',
    gloss: 'a loop from Saint-Jeannet up old tracks and hill paths past the ruins of Le Castellet, back on the Chemin du Pont de la Cagne past the Chapelle Notre-Dame des Baous',
    pageName: 'Circuit du Castellet',
    page: 'https://www.openstreetmap.org/relation/5747277',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Circuit du Castellet» · Département des Alpes-Maritimes · OpenStreetMap relation 5747277',
    area: 'Saint-Jeannet – Chemin de la Colle – Le Castellet – Chemin du Pont de la Cagne – Chapelle Notre-Dame des Baous (Saint-Jeannet)',
    km1: 8.2,
    distance: 8.2,
    elevation: 444,
    hours: '3.5',
    comment: 'OSM-only waymarked route: relation 5747277 «Circuit du Castellet», operator Département des Alpes-Maritimes (yellow bar on white, ref 26, Randoxygène Pays Côtier – Pays Vençois; the Randoxygène page is gone), a loop; no figures are published now, so the 8.2 km, 444 m and 3:30 h are measured by ORMA on the line (drawn 8.23 km), between 380 m and 788 m. The relation’s own tags carry distance 7.8 and ascent 450 (source not given; not used). Commune: Saint-Jeannet (Alpes-Maritimes). Protected areas: none on the line. Roads: no tertiary or bigger and no main road within 6 m; village streets and lanes at both ends (Rue du Vallon, Rue du Baou, Chemin de la Fontaine des Bœufs, Rue Saint-Claude and others): 1,170 m residential, 110 m pedestrian and 60 m service, 1.34 km of 8.21 km (16%); the rest is path (5.69 km), track (0.97 km, partly old cobbles), 180 m of steps and 30 m of footway. OSM: no mountain_hiking (T2) on the line (6.76 km hiking). Not a village stroll: about 6.7 km is on hill paths and tracks. Shade 31%. High point 788 m. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Saint-Jeannet.',
    startLabel: 'The René Veyssi car park by the Saint-Jeannet bus stop (Saint-Jeannet), the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the René Veyssi car park by the Saint-Jeannet bus stop, below the village, where the waymarked route begins.',
      sequence: 'From the René Veyssi car park, follow the yellow waymarks up the Rue du Vallon and the Rue du Baou, then up the steps of the Chemin de la Colle. A track, partly on old cobbles, climbs for about 900 m; at about 1.5 km a path takes over and climbs on for nearly 3 km. At about 4.6 km you pass close to the ruins of Le Castellet and join the Chemin du Pont de la Cagne, a path you follow for about 2.7 km. At about 7.3 km the route reaches the Chemin de la Fontaine des Bœufs, a lane, and then the Rue Saint-Claude; it passes the Chapelle Notre-Dame des Baous at about 7.5 km and goes back through the streets of Saint-Jeannet and down the Rue du Vallon to the car park.',
      switches: 'Rue du Vallon and Rue du Baou; steps of the Chemin de la Colle; track on old cobbles (about 0.9 km); hill path from about 1.5 km; past the ruins of Le Castellet (about 4.6 km); Chemin du Pont de la Cagne (about 2.7 km); Chemin de la Fontaine des Bœufs and Rue Saint-Claude from about 7.3 km; past the Chapelle Notre-Dame des Baous; through the village and down the Rue du Vallon to the car park.'
    },
    routeNumbers: 'From the René Veyssi car park in Saint-Jeannet, follow the yellow waymarks of the Département’s route 26 up the village streets and the Chemin de la Colle to the hill path, then past Le Castellet and back along the Chemin du Pont de la Cagne to the village.',
    shapeNote: 'A loop from Saint-Jeannet up into the hills past the ruins of Le Castellet and back on the Chemin du Pont de la Cagne, as measured on the waymarked route (8.2 km, 444 m of climb, 3:30 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 8.2 km loop, 444 m of climb, 3:30 h, between 380 m and 788 m. No figures are published for this route now (its Randoxygène page is gone); the stored line is the waymarked route in OpenStreetMap (relation 5747277, operator Département des Alpes-Maritimes).',
    photo: null,
    photoWanted: 'the hill path above Saint-Jeannet near the ruins of Le Castellet, or the old cobbled track on the climb',
    shade: 31,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT[0],
      'About 1.3 km at the start and the end runs through the streets and lanes of Saint-Jeannet: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Village streets, an old cobbled track and hill paths',
    shadeDesc: 'About a third in shade; much of the hill path is open.',
    terrainDesc: 'From the village streets the route climbs steps and an old track, partly on cobbles, onto hill paths above Saint-Jeannet. It passes close to the ruins of Le Castellet, then comes back on the Chemin du Pont de la Cagne path and old lanes past the Chapelle Notre-Dame des Baous into the village.',
    waterDesc: NO_WATER_OSM,
    dogNotes: 'The loop starts and ends in the streets of Saint-Jeannet: keep your dog on a lead through the village. On the hill paths, keep it close by the ruins of Le Castellet.',
    tips: 'Start at the René Veyssi car park by the Saint-Jeannet bus stop: 8.2 km with 444 m of climb, 3:30 h as measured on the waymarked route. ' + NATIONAL_LEAD,
    desc: 'A loop from Saint-Jeannet up old tracks and hill paths past the ruins of Le Castellet and back on the Chemin du Pont de la Cagne past the Chapelle Notre-Dame des Baous: 8.2 km, 3:30 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 5747277 «Circuit du Castellet», ' + OSM_MEASURED
    ],
    links: [
      { label: 'OpenStreetMap: Circuit du Castellet', url: 'https://www.openstreetmap.org/relation/5747277' }
    ],
    line: { guidefile: 'provence-6/o5747277.gpx', km: 8.23, ascent: 444, time: '3:30' },
    it: {
      gloss: 'un anello da Saint-Jeannet su vecchie piste e sentieri collinari oltre i ruderi di Le Castellet, ritorno sul Chemin du Pont de la Cagne oltre la Chapelle Notre-Dame des Baous',
      desc: 'Un anello da Saint-Jeannet su vecchie piste e sentieri collinari oltre i ruderi di Le Castellet e ritorno sul Chemin du Pont de la Cagne oltre la Chapelle Notre-Dame des Baous: 8,2 km, 3:30 h come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio René Veyssi vicino alla fermata del bus Saint-Jeannet: 8,2 km con 444 m di dislivello, 3:30 h come misurato sul percorso segnato. ' + NATIONAL_LEAD_IT,
      terrainType: 'Vie del paese, una vecchia pista acciottolata e sentieri collinari',
      shadeDesc: 'Ombra per circa un terzo; gran parte del sentiero collinare è aperto.',
      terrainDesc: 'Dalle vie del paese il percorso sale per gradini e una vecchia pista, in parte acciottolata, fino ai sentieri sulle colline sopra Saint-Jeannet. Passa vicino ai ruderi di Le Castellet, poi rientra sul sentiero del Chemin du Pont de la Cagne e su vecchie stradine oltre la Chapelle Notre-Dame des Baous fino al paese.',
      waterDesc: NO_WATER_OSM_IT,
      dogNotes: 'L’anello parte e finisce nelle vie di Saint-Jeannet: in paese tieni il cane al guinzaglio. Sui sentieri collinari tienilo vicino presso i ruderi di Le Castellet.',
      startLabel: 'Il parcheggio René Veyssi vicino alla fermata del bus Saint-Jeannet (Saint-Jeannet), l’inizio del percorso segnato',
      start: 'Parti dal parcheggio René Veyssi vicino alla fermata del bus Saint-Jeannet, sotto il paese, dove inizia il percorso segnato.',
      sequence: 'Dal parcheggio René Veyssi segui i segnavia gialli su per la Rue du Vallon e la Rue du Baou, poi su per i gradini del Chemin de la Colle. Una pista, in parte su vecchi ciottoli, sale per circa 900 m; a circa 1,5 km prendi un sentiero che continua a salire per quasi 3 km. A circa 4,6 km passi vicino ai ruderi di Le Castellet e prendi il Chemin du Pont de la Cagne, un sentiero che segui per circa 2,7 km. A circa 7,3 km il percorso raggiunge il Chemin de la Fontaine des Bœufs, una stradina, e poi la Rue Saint-Claude; passa la Chapelle Notre-Dame des Baous a circa 7,5 km e rientra per le vie di Saint-Jeannet, poi giù per la Rue du Vallon fino al parcheggio.',
      switches: 'Rue du Vallon e Rue du Baou; gradini del Chemin de la Colle; pista su vecchi ciottoli (circa 0,9 km); sentiero collinare da circa 1,5 km; oltre i ruderi di Le Castellet (circa 4,6 km); Chemin du Pont de la Cagne (circa 2,7 km); Chemin de la Fontaine des Bœufs e Rue Saint-Claude da circa 7,3 km; oltre la Chapelle Notre-Dame des Baous; attraverso il paese e giù per la Rue du Vallon fino al parcheggio.',
      hazards: [
        FIRE06[1],
        HEAT[1],
        'Circa 1,3 km all’inizio e alla fine passano per le vie e le stradine di Saint-Jeannet: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- o11060868
  {
    id: 'provence-arche-du-ponadieu-saint-vallier',
    key: 'o11060868',
    osmRelation: 11060868,
    name: 'Arche naturelle de Ponadieu loop from the Chemin de la Siagne',
    slug: 'arche-naturelle-de-ponadieu-loop-from-the-chemin-de-la-siagne',
    itName: 'Anello dell’Arche naturelle de Ponadieu dal Chemin de la Siagne',
    gloss: 'a short shaded loop at Saint-Vallier-de-Thiey on a gravel mountain path past Jeanoune to the natural arch of Ponadieu, back along the Chemin de la Siagne',
    pageName: 'Arche du Ponadieu',
    page: 'https://www.openstreetmap.org/relation/11060868',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Arche du Ponadieu» · Département des Alpes-Maritimes · OpenStreetMap relation 11060868',
    area: 'Chemin de la Siagne – Jeanoune – Arche naturelle de Ponadieu (Saint-Vallier-de-Thiey)',
    km1: 5,
    distance: 5,
    elevation: 246,
    hours: '2',
    comment: 'OSM-only waymarked route: relation 11060868 «Arche du Ponadieu», operator Département des Alpes-Maritimes (yellow bar on white, ref 01, Randoxygène Moyen-Pays – Siagne – Loup; the Randoxygène page is gone; tags give ascent 200, not used), roundtrip=yes; no figures are published now, so the 5.0 km, 246 m and 2:00 h are measured by ORMA on the line (drawn 5.00 km), between 522 m and 706 m. The line check reads it as a loop that goes out to the Arche naturelle de Ponadieu (km 1.38) and comes straight back for a stretch, about 40% walked twice; the build tool refused the fold in its dry run, so the lead must allow the side trip. Commune: Saint-Vallier-de-Thiey (Alpes-Maritimes). Protected areas: none on the line. Roads: no tertiary or bigger and no main road within 6 m; 1.22 km of the Chemin de la Siagne (unclassified, surface not tagged) at the end: 24% of 5.00 km; the rest is gravel path (3.78 km). OSM: the whole path, 3.78 km, is mountain_hiking (T2) → caution line. Shade 94%. High point 706 m. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Saint-Vallier-de-Thiey.',
    startLabel: 'The Chemin de la Siagne (Saint-Vallier-de-Thiey), where the waymarked loop leaves the lane',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Chemin de la Siagne in Saint-Vallier-de-Thiey, where the waymarked loop leaves the lane for a gravel path.',
      sequence: 'From the Chemin de la Siagne, follow the yellow waymarks onto a gravel path. After about 600 m you pass Jeanoune; the path goes on to the Arche naturelle de Ponadieu, a natural rock arch, at about 1.4 km. The waymarked line goes out to the arch and comes back the same way for a stretch, then carries on along the path; in all you walk about 3.8 km of path. The last 1.2 km follow the Chemin de la Siagne, a lane, back to the start.',
      switches: 'Gravel path from the Chemin de la Siagne; past Jeanoune (about 0.6 km); out to the Arche naturelle de Ponadieu (about 1.4 km) and back a stretch; on along the path (about 3.8 km of path in all); last 1.2 km on the Chemin de la Siagne to the start.'
    },
    routeNumbers: 'From the Chemin de la Siagne, follow the yellow waymarks of the Département’s route 01 along the gravel path past Jeanoune to the Arche naturelle de Ponadieu, then back a stretch and on along the path down to the Chemin de la Siagne and back to the start.',
    shapeNote: 'A short loop with an out-and-back to the Arche naturelle de Ponadieu, as measured on the waymarked route (5.0 km, 246 m of climb, 2:00 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 5.0 km loop, 246 m of climb, 2:00 h, between 522 m and 706 m. No figures are published for this route now (its Randoxygène page is gone); the stored line is the waymarked route in OpenStreetMap (relation 11060868, operator Département des Alpes-Maritimes).',
    photo: null,
    photoWanted: 'the natural rock arch of Ponadieu with the shaded gravel path leading to it',
    shade: 94,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT_SHADED[0],
      'The whole path, about 3.8 km, is mapped as a mountain path (T2): keep your dog close and take the steeper, gravelly stretches slowly',
      'The last 1.2 km follow the Chemin de la Siagne, a lane where cars may pass: keep your dog on a short lead there'
    ],
    terrainType: 'Gravel mountain path and a lane',
    shadeDesc: 'Almost all in shade (more than nine-tenths of the walk).',
    terrainDesc: 'A gravel mountain path winds through shaded country above Saint-Vallier-de-Thiey to the Arche naturelle de Ponadieu, a natural rock arch. The way back is on the Chemin de la Siagne, a lane.',
    waterDesc: NO_WATER_OSM,
    dogNotes: 'The loop ends on the Chemin de la Siagne, a lane: clip the lead on before you reach it. At the arch, keep your dog close on the rocks.',
    tips: 'Start on the Chemin de la Siagne in Saint-Vallier-de-Thiey: 5.0 km with 246 m of climb, 2:00 h as measured on the waymarked route. A short, shady walk. ' + NATIONAL_LEAD,
    desc: 'A short, shady loop at Saint-Vallier-de-Thiey on a gravel mountain path past Jeanoune to the natural arch of Ponadieu and back along the Chemin de la Siagne: 5.0 km, 2:00 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 11060868 «Arche du Ponadieu», ' + OSM_MEASURED
    ],
    links: [
      { label: 'OpenStreetMap: Arche du Ponadieu', url: 'https://www.openstreetmap.org/relation/11060868' }
    ],
    line: { guidefile: 'provence-6/o11060868.gpx', km: 5.0, ascent: 246, time: '2:00' },
    sideTrips: [ { km: 1.38, note: 'The Département’s line goes out to the Arche naturelle de Ponadieu and comes back the same way for a stretch here.' } ],
    it: {
      gloss: 'un breve anello all’ombra a Saint-Vallier-de-Thiey su un sentiero di montagna in ghiaia oltre Jeanoune fino all’arco naturale di Ponadieu, ritorno lungo il Chemin de la Siagne',
      desc: 'Un breve anello all’ombra a Saint-Vallier-de-Thiey su un sentiero di montagna in ghiaia oltre Jeanoune fino all’arco naturale di Ponadieu e ritorno lungo il Chemin de la Siagne: 5,0 km, 2:00 h come misurato sul percorso segnato.',
      tips: 'Parti dal Chemin de la Siagne a Saint-Vallier-de-Thiey: 5,0 km con 246 m di dislivello, 2:00 h come misurato sul percorso segnato. Un percorso breve e ombreggiato. ' + NATIONAL_LEAD_IT,
      terrainType: 'Sentiero di montagna in ghiaia e una stradina',
      shadeDesc: 'Quasi tutto all’ombra (più di nove decimi del percorso).',
      terrainDesc: 'Un sentiero di montagna in ghiaia attraversa luoghi ombreggiati sopra Saint-Vallier-de-Thiey fino all’Arche naturelle de Ponadieu, un arco di roccia naturale. Il ritorno segue il Chemin de la Siagne, una stradina.',
      waterDesc: NO_WATER_OSM_IT,
      dogNotes: 'L’anello finisce sul Chemin de la Siagne, una stradina: aggancia il guinzaglio prima di arrivarci. All’arco tieni il cane vicino sulle rocce.',
      startLabel: 'Il Chemin de la Siagne (Saint-Vallier-de-Thiey), dove l’anello segnato lascia la stradina',
      start: 'Parti dal Chemin de la Siagne a Saint-Vallier-de-Thiey, dove l’anello segnato lascia la stradina per un sentiero in ghiaia.',
      sequence: 'Dal Chemin de la Siagne segui i segnavia gialli su un sentiero in ghiaia. Dopo circa 600 m passi Jeanoune; il sentiero prosegue fino all’Arche naturelle de Ponadieu, un arco di roccia naturale, a circa 1,4 km. Il percorso segnato arriva fino all’arco e torna indietro per la stessa strada per un tratto, poi prosegue sul sentiero; in tutto cammini circa 3,8 km di sentiero. Gli ultimi 1,2 km seguono il Chemin de la Siagne, una stradina, fino alla partenza.',
      switches: 'Sentiero in ghiaia dal Chemin de la Siagne; oltre Jeanoune (circa 0,6 km); fino all’Arche naturelle de Ponadieu (circa 1,4 km) e indietro per un tratto; avanti sul sentiero (circa 3,8 km di sentiero in tutto); ultimi 1,2 km sul Chemin de la Siagne fino alla partenza.',
      hazards: [
        FIRE06[1],
        HEAT_SHADED[1],
        'Tutto il sentiero, circa 3,8 km, è segnato come sentiero di montagna (T2): tieni il cane vicino e affronta con calma i tratti più ripidi e ghiaiosi',
        'Gli ultimi 1,2 km seguono il Chemin de la Siagne, una stradina dove possono passare auto: lì tieni il cane al guinzaglio corto'
      ]
    }
  },
  // ---------------------------------------------------------------- o11143930
  {
    id: 'provence-circuit-des-forts-tende',
    key: 'o11143930',
    osmRelation: 11143930,
    name: 'Col de Tende forts loop from the Fort Tabourde',
    slug: 'col-de-tende-forts-loop-from-the-fort-tabourde',
    itName: 'Anello dei forti del Col de Tende dal Fort Tabourde',
    gloss: 'a high loop above Tende from the Fort Tabourde over the Col de Cannelle and the Col de Tende past old forts and barracks, on mountain paths and gravel military tracks',
    pageName: 'Circuit des Forts',
    page: 'https://www.openstreetmap.org/relation/11143930',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Circuit des Forts» · Département des Alpes-Maritimes · OpenStreetMap relation 11143930',
    area: 'Fort Tabourde – Col de Cannelle – Col de Tende – Forte Colle Alto (Tende)',
    km1: 10.6,
    distance: 10.6,
    elevation: 496,
    hours: '4',
    comment: 'OSM-only waymarked route: relation 11143930 «Circuit des Forts», operator Département des Alpes-Maritimes (yellow bar on white, ref 54, Randoxygène Haut-Pays – Haute Roya; the Randoxygène page is gone; tags give ascent 450, not used), roundtrip=yes; no figures are published now, so the 10.6 km, 496 m and 4:00 h are measured by ORMA on the line (drawn 10.42 km), between 1,795 m and 2,175 m. The line check reads about 11% of the line as running over itself mid-walk; the build tool refused it in its dry run, so the lead must allow the overlap. Commune: Tende (Alpes-Maritimes); several landmarks carry Italian names (Colle di Tenda, Madonna del Colle, Baraccamento Centrale, Forte Colle Alto, Strada Ex-Militare Monesi - Col di Tenda), so part of the loop is probably on the Italian side of the Col de Tende, where no commune, protected area or dog rule was checked. Protected areas: 6.3 km in the outer zone (aire d’adhésion) of the Parc national du Mercantour, no dog rule. Roads: no tertiary or bigger on the line; 880 m of unclassified tarmac road up to the Col de Tende (8%); the line comes within 6 m of the SS20 (10 m) and the D6204 (20 m) at the col; the rest is track (6.06 km, mostly gravel military tracks) and path (3.43 km). OSM: 170 m of mountain_hiking (T2) near the Forte Colle Alto → caution line. Old forts and barracks along the way, but the walk is a high mountain walk on paths and tracks. Shade 11%. Dog rule: none found on the French side; the Département has no general lead rule and no municipal order was found for Tende.',
    startLabel: 'By the Fort Tabourde (Tende), the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start by the Fort Tabourde above Tende, where the waymarked route begins.',
      sequence: 'From the Fort Tabourde, follow the yellow waymarks along a path for about 700 m, then a track and a long stretch of path. At about 4.1 km you reach the Col de Cannelle and join the Strada Ex-Militare Monesi - Col di Tenda, a gravel military track, for about 1.4 km. At about 5.6 km the route follows a tarmac road for about 850 m up to the Col de Tende (Colle di Tenda) and the Madonna del Colle shrine, at about 6.4 km. From the col, gravel tracks lead past the Baraccamento Centrale, old barracks (about 6.9 km), and the Forte Colle Alto (about 7.3 km), with a short stretch of mountain path, back onto the Strada Ex-Militare and past Opera 252, a bunker (about 8.3 km). Gravel tracks bring you back over the last 2 km to the Fort Tabourde.',
      switches: 'Path from the Fort Tabourde; track and path to the Col de Cannelle (about 4.1 km); Strada Ex-Militare Monesi - Col di Tenda (about 1.4 km); tarmac road up to the Col de Tende and the Madonna del Colle (about 6.4 km); gravel tracks past the Baraccamento Centrale and the Forte Colle Alto; Strada Ex-Militare past Opera 252 (about 8.3 km); gravel tracks back to the Fort Tabourde.'
    },
    routeNumbers: 'From the Fort Tabourde, follow the yellow waymarks of the Département’s route 54 to the Col de Cannelle, then along the old military track and up the road to the Col de Tende, and back past the Forte Colle Alto on gravel tracks to the fort.',
    shapeNote: 'A high loop from the Fort Tabourde over the Col de Cannelle and the Col de Tende, with about a tenth of the line walked twice, as measured on the waymarked route (10.6 km, 496 m of climb, 4:00 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 10.6 km loop, 496 m of climb, 4:00 h, between 1,795 m and 2,175 m. No figures are published for this route now (its Randoxygène page is gone); the stored line is the waymarked route in OpenStreetMap (relation 11143930, operator Département des Alpes-Maritimes).',
    photo: null,
    photoWanted: 'the gravel military track on the high ridge near the Col de Tende, with one of the old forts',
    shade: 11,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      'About 0.2 km near the Forte Colle Alto is mapped as a mountain path (T2): keep your dog close and take it slowly',
      'About 850 m of the route follows a tarmac road up to the Col de Tende, close to the main roads at the col: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Gravel military tracks, mountain paths and a short road',
    shadeDesc: 'Almost no shade (about a tenth of the walk): open high ground between 1,800 m and 2,175 m.',
    terrainDesc: 'A high, open loop between about 1,800 m and 2,175 m above Tende, in the outer zone of the Parc national du Mercantour. Mountain paths and old gravel military tracks link the Col de Cannelle and the Col de Tende, past old forts, barracks and a bunker.',
    waterDesc: NO_WATER_OSM,
    dogNotes: 'Old forts and bunkers stand along the way: keep your dog out of the ruins and away from drops round them. Near the Col de Tende the route touches the main roads: put the lead on there.',
    tips: 'Start by the Fort Tabourde above Tende: 10.6 km with 496 m of climb, 4:00 h as measured on the waymarked route. The loop is high (up to 2,175 m) and open: pick a clear day.',
    desc: 'A high loop above Tende from the Fort Tabourde over the Col de Cannelle and the Col de Tende, past old forts and barracks on mountain paths and gravel military tracks: 10.6 km, 4:00 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 11143930 «Circuit des Forts», ' + OSM_MEASURED
    ],
    links: [
      { label: 'OpenStreetMap: Circuit des Forts', url: 'https://www.openstreetmap.org/relation/11143930' }
    ],
    line: { guidefile: 'provence-6/o11143930.gpx', km: 10.42, ascent: 496, time: '4:00' },
    it: {
      gloss: 'un anello in quota sopra Tende dal Fort Tabourde per il Col de Cannelle e il Col de Tende, oltre vecchi forti e caserme, su sentieri di montagna e piste militari in ghiaia',
      desc: 'Un anello in quota sopra Tende dal Fort Tabourde per il Col de Cannelle e il Col de Tende, oltre vecchi forti e caserme su sentieri di montagna e piste militari in ghiaia: 10,6 km, 4:00 h come misurato sul percorso segnato.',
      tips: 'Parti vicino al Fort Tabourde sopra Tende: 10,6 km con 496 m di dislivello, 4:00 h come misurato sul percorso segnato. L’anello è alto (fino a 2.175 m) e aperto: scegli una giornata limpida.',
      terrainType: 'Piste militari in ghiaia, sentieri di montagna e un breve tratto di strada',
      shadeDesc: 'Quasi senza ombra (circa un decimo del percorso): terreno aperto in quota tra 1.800 m e 2.175 m.',
      terrainDesc: 'Un anello alto e aperto tra circa 1.800 m e 2.175 m sopra Tende, nella zona esterna del Parc national du Mercantour. Sentieri di montagna e vecchie piste militari in ghiaia collegano il Col de Cannelle e il Col de Tende, oltre vecchi forti, caserme e un bunker.',
      waterDesc: NO_WATER_OSM_IT,
      dogNotes: 'Lungo il percorso ci sono vecchi forti e bunker: tieni il cane fuori dai ruderi e lontano dai salti intorno. Vicino al Col de Tende il percorso tocca le strade principali: lì metti il guinzaglio.',
      startLabel: 'Vicino al Fort Tabourde (Tende), l’inizio del percorso segnato',
      start: 'Parti vicino al Fort Tabourde sopra Tende, dove inizia il percorso segnato.',
      sequence: 'Dal Fort Tabourde segui i segnavia gialli su un sentiero per circa 700 m, poi una pista e un lungo tratto di sentiero. A circa 4,1 km raggiungi il Col de Cannelle e prendi la Strada Ex-Militare Monesi - Col di Tenda, una pista militare in ghiaia, per circa 1,4 km. A circa 5,6 km il percorso segue una strada asfaltata per circa 850 m fino al Col de Tende (Colle di Tenda) e all’edicola della Madonna del Colle, a circa 6,4 km. Dal colle piste in ghiaia passano accanto al Baraccamento Centrale, vecchie caserme (circa 6,9 km), e al Forte Colle Alto (circa 7,3 km), con un breve tratto di sentiero di montagna, poi ritornano sulla Strada Ex-Militare e passano Opera 252, un bunker (circa 8,3 km). Piste in ghiaia ti riportano negli ultimi 2 km al Fort Tabourde.',
      switches: 'Sentiero dal Fort Tabourde; pista e sentiero fino al Col de Cannelle (circa 4,1 km); Strada Ex-Militare Monesi - Col di Tenda (circa 1,4 km); strada asfaltata fino al Col de Tende e alla Madonna del Colle (circa 6,4 km); piste in ghiaia oltre il Baraccamento Centrale e il Forte Colle Alto; Strada Ex-Militare oltre Opera 252 (circa 8,3 km); piste in ghiaia fino al Fort Tabourde.',
      hazards: [
        FIRE06[1],
        'Circa 0,2 km vicino al Forte Colle Alto sono segnati come sentiero di montagna (T2): tieni il cane vicino e procedi con calma',
        'Circa 850 m del percorso seguono una strada asfaltata fino al Col de Tende, vicino alle strade principali del colle: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- o13506190
  {
    id: 'provence-mont-saint-martin-mandelieu',
    key: 'o13506190',
    osmRelation: 13506190,
    name: 'Mont Saint-Martin loop from the Chemin de Maure Vieil',
    slug: 'mont-saint-martin-loop-from-the-chemin-de-maure-vieil',
    itName: 'Anello del Mont Saint-Martin dal Chemin de Maure Vieil',
    gloss: 'a shaded loop in the Estérel hills above Mandelieu-la-Napoule on forest tracks past Maure Vieil, up a path to Mont Saint-Martin and back by the Piste des Œufs de Bouc',
    pageName: 'Mont Saint-Martin',
    page: 'https://www.openstreetmap.org/relation/13506190',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Mont Saint-Martin» · Département des Alpes-Maritimes · OpenStreetMap relation 13506190',
    area: 'Chemin de Maure Vieil – Croix de Maure Vieil – Mont Saint-Martin – Les Œufs de Bouc (Mandelieu-la-Napoule)',
    km1: 8.9,
    distance: 8.9,
    elevation: 366,
    hours: '3.25',
    comment: 'OSM-only waymarked route: relation 13506190 «Mont Saint-Martin», operator Département des Alpes-Maritimes (yellow bar on white, ref 42, Randoxygène Pays-Côtier – Pays Cannois; the Randoxygène page is gone; tags give distance 8.5 and ascent 300, not used), roundtrip=yes; no figures are published now, so the 8.9 km, 366 m and 3:15 h are measured by ORMA on the line (drawn 8.85 km), between 19 m and 320 m. The line check reads it as a loop with a short out-and-back to the top of Mont Saint-Martin (km 4.39), 12% walked twice; the build tool refused the fold in its dry run, so the lead must allow the side trip. Commune: Mandelieu-la-Napoule (Alpes-Maritimes). About half the line is in the Parc naturel départemental de l’Estérel: lead all year (arrêté of 17 December 2019, art. 6). Other protected areas: none. Roads: none; track (4.72 km: the Chemin de Maure Vieil, the Piste du Pont Sarrazin, the Piste des Œufs de Bouc) and path (4.11 km). OSM: about 0.86 km of mountain_hiking (T2), the path after the Piste des Œufs de Bouc → caution line. High point 320 m, but the walk is wooded Estérel hill country, not farmland. Shade 83%.',
    startLabel: 'The Chemin de Maure Vieil (Mandelieu-la-Napoule), about 430 m from Le Gay, the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Chemin de Maure Vieil in Mandelieu-la-Napoule, about 430 m from the place called Le Gay, where the waymarked route begins.',
      sequence: 'From the start, follow the yellow waymarks along the Chemin de Maure Vieil, a forest track, for about 1.6 km, past the Croix de Maure Vieil and the ruins of the Maison de Maure Vieil. Carry on along the Piste du Pont Sarrazin for about 600 m, then a path climbs for about 2.5 km to Mont Saint-Martin, at about 4.4 km; the line goes out to the top and comes back the same way for a short stretch. Paths lead down to the Piste des Œufs de Bouc, a gravel track you follow for about 1.6 km past Les Œufs de Bouc (about 6.4 km). At about 6.8 km a mountain path takes over for about 850 m, then a track and the last stretch of the Chemin de Maure Vieil bring you back to the start.',
      switches: 'Chemin de Maure Vieil past the Croix and the Maison de Maure Vieil (about 1.6 km); Piste du Pont Sarrazin (about 600 m); path up to Mont Saint-Martin (about 4.4 km) and back a short way; paths down to the Piste des Œufs de Bouc (about 1.6 km), past Les Œufs de Bouc; mountain path from about 6.8 km; track and Chemin de Maure Vieil back to the start.'
    },
    routeNumbers: 'From the start on the Chemin de Maure Vieil, follow the yellow waymarks of the Département’s route 42 along the track past Maure Vieil, then up the path to Mont Saint-Martin and back down by the Piste des Œufs de Bouc to the start.',
    shapeNote: 'A loop through the Estérel hills with a short out-and-back to the top of Mont Saint-Martin, as measured on the waymarked route (8.9 km, 366 m of climb, 3:15 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 8.9 km loop, 366 m of climb, 3:15 h, between 19 m and 320 m. No figures are published for this route now (its Randoxygène page is gone); the stored line is the waymarked route in OpenStreetMap (relation 13506190, operator Département des Alpes-Maritimes).',
    photo: null,
    photoWanted: 'the path on the top of Mont Saint-Martin with the Estérel hills around, or the shaded Chemin de Maure Vieil',
    shade: 83,
    heat: 'high',
    hazards: [
      FIRE06[0],
      HEAT_SHADED[0],
      'About 0.9 km, the path after the Piste des Œufs de Bouc, is mapped as a mountain path (T2): keep your dog close and take the steeper stretches slowly'
    ],
    terrainType: 'Forest tracks and hill paths',
    shadeDesc: 'Mostly shaded (more than four-fifths of the walk) along the forest tracks and paths.',
    terrainDesc: 'Wide forest tracks and hill paths wind through the Estérel hills above Mandelieu-la-Napoule, about half of the way inside the Département’s Parc naturel départemental de l’Estérel. The route passes the Croix and the ruined Maison de Maure Vieil, climbs to Mont Saint-Martin (320 m) and comes back by the Piste des Œufs de Bouc.',
    waterDesc: NO_WATER_OSM,
    dogNotes: ESTEREL_LEAD + 'The route is almost all on tracks and paths with no road: on the summit of Mont Saint-Martin keep your dog close.',
    tips: 'Start on the Chemin de Maure Vieil, about 430 m from Le Gay, in Mandelieu-la-Napoule: 8.9 km with 366 m of climb, 3:15 h as measured on the waymarked route. ' + NATIONAL_LEAD,
    desc: 'A shaded loop in the Estérel hills above Mandelieu-la-Napoule on forest tracks past Maure Vieil, up a path to Mont Saint-Martin and back by the Piste des Œufs de Bouc: 8.9 km, 3:15 h as measured on the waymarked route.',
    sources: [
      ESTEREL_SRC,
      'OpenStreetMap relation 13506190 «Mont Saint-Martin», ' + OSM_MEASURED
    ],
    links: [
      { label: 'OpenStreetMap: Mont Saint-Martin', url: 'https://www.openstreetmap.org/relation/13506190' },
      ESTEREL_LINK
    ],
    line: { guidefile: 'provence-6/o13506190.gpx', km: 8.85, ascent: 366, time: '3:15' },
    sideTrips: [ { km: 4.39, note: 'The Département’s line goes out to the top of Mont Saint-Martin and back a short way here.' } ],
    it: {
      gloss: 'un anello all’ombra sulle colline dell’Estérel sopra Mandelieu-la-Napoule su piste forestali oltre Maure Vieil, su un sentiero fino al Mont Saint-Martin e ritorno per la Piste des Œufs de Bouc',
      desc: 'Un anello all’ombra sulle colline dell’Estérel sopra Mandelieu-la-Napoule su piste forestali oltre Maure Vieil, su un sentiero fino al Mont Saint-Martin e ritorno per la Piste des Œufs de Bouc: 8,9 km, 3:15 h come misurato sul percorso segnato.',
      tips: 'Parti dal Chemin de Maure Vieil, a circa 430 m da Le Gay, a Mandelieu-la-Napoule: 8,9 km con 366 m di dislivello, 3:15 h come misurato sul percorso segnato. ' + NATIONAL_LEAD_IT,
      terrainType: 'Piste forestali e sentieri collinari',
      shadeDesc: 'Quasi tutto all’ombra (più di quattro quinti del percorso) lungo le piste forestali e i sentieri.',
      terrainDesc: 'Ampie piste forestali e sentieri collinari attraversano le colline dell’Estérel sopra Mandelieu-la-Napoule, per circa metà del percorso dentro il Parc naturel départemental de l’Estérel del Département. Il percorso passa accanto alla Croix e ai ruderi della Maison de Maure Vieil, sale al Mont Saint-Martin (320 m) e ritorna per la Piste des Œufs de Bouc.',
      waterDesc: NO_WATER_OSM_IT,
      dogNotes: ESTEREL_LEAD_IT + 'Il percorso è quasi tutto su piste e sentieri, senza strade: in cima al Mont Saint-Martin tieni il cane vicino.',
      startLabel: 'Il Chemin de Maure Vieil (Mandelieu-la-Napoule), a circa 430 m da Le Gay, l’inizio del percorso segnato',
      start: 'Parti dal Chemin de Maure Vieil a Mandelieu-la-Napoule, a circa 430 m dalla località Le Gay, dove inizia il percorso segnato.',
      sequence: 'Dalla partenza segui i segnavia gialli lungo il Chemin de Maure Vieil, una pista forestale, per circa 1,6 km, oltre la Croix de Maure Vieil e i ruderi della Maison de Maure Vieil. Prosegui sulla Piste du Pont Sarrazin per circa 600 m, poi un sentiero sale per circa 2,5 km fino al Mont Saint-Martin, a circa 4,4 km; il percorso arriva in cima e torna indietro per la stessa strada per un breve tratto. Sentieri scendono fino alla Piste des Œufs de Bouc, una pista in ghiaia che segui per circa 1,6 km oltre Les Œufs de Bouc (circa 6,4 km). A circa 6,8 km prendi un sentiero di montagna per circa 850 m, poi una pista e l’ultimo tratto del Chemin de Maure Vieil ti riportano alla partenza.',
      switches: 'Chemin de Maure Vieil oltre la Croix e la Maison de Maure Vieil (circa 1,6 km); Piste du Pont Sarrazin (circa 600 m); sentiero fino al Mont Saint-Martin (circa 4,4 km) e indietro per un breve tratto; sentieri in discesa fino alla Piste des Œufs de Bouc (circa 1,6 km), oltre Les Œufs de Bouc; sentiero di montagna da circa 6,8 km; pista e Chemin de Maure Vieil fino alla partenza.',
      hazards: [
        FIRE06[1],
        HEAT_SHADED[1],
        'Circa 0,9 km, il sentiero dopo la Piste des Œufs de Bouc, sono segnati come sentiero di montagna (T2): tieni il cane vicino e affronta con calma i tratti più ripidi'
      ]
    }
  },
  // ---------------------------------------------------------------- o13506689
  {
    id: 'provence-mont-razet-col-de-castillon',
    key: 'o13506689',
    osmRelation: 13506689,
    name: 'Mont Razet loop from the Col de Castillon',
    slug: 'mont-razet-loop-from-the-col-de-castillon',
    itName: 'Anello del Mont Razet dal Col de Castillon',
    gloss: 'a mountain loop from the Col de Castillon in the Pays Mentonnais up past Biatonéa and La Pierre Pointue to the top of Mont Razet, back down past Fontanelle',
    pageName: 'Circuit du Razet',
    page: 'https://www.openstreetmap.org/relation/13506689',
    loop: true,
    shape: 'lollipop',
    quote: 'Itinéraire balisé «Circuit du Razet» · Département des Alpes-Maritimes · OpenStreetMap relation 13506689',
    area: 'Col de Castillon – Biatonéa – La Pierre Pointue – Mont Razet – Fontanelle (Castillon, Sospel, Castellar)',
    km1: 8.4,
    distance: 8.4,
    elevation: 619,
    hours: '4.25',
    comment: 'OSM-only waymarked route: relation 13506689 «Circuit du Razet», operator Département des Alpes-Maritimes (yellow bar on white, ref 04, Randoxygène Pays-Côtier – Pays Mentonnais; the Randoxygène page is gone; tags give distance 7.8 and ascent 500, not used), roundtrip=yes; no figures are published now, so the 8.4 km, 619 m and 4:15 h are measured by ORMA on the line (drawn 8.32 km), between 705 m and 1,256 m. The line starts and ends on the same lane and path from the Col de Castillon (about 0.7 km walked both ways) and goes out to the top of Mont Razet and back a short way (km 4.42); the line check reads 36% walked twice and the build tool refused the fold in its dry run, so the lead must allow the side trip. Communes: Castillon, Sospel, Castellar (Alpes-Maritimes). Protected areas: 0.7 km in the outer zone (aire d’adhésion) of the Parc national du Mercantour, no dog rule. Roads: no tertiary or bigger on the line, but it comes within 6 m of the D2566 (30 m) and the D2566a (40 m) at the Col de Castillon; 1.0 km of the Chemin de Fontanelle (residential, about 500 m each way at the start and end) and 90 m service: 13% of 8.30 km; the rest is path (6.94 km) and track (0.27 km). OSM: about 3.0 km of mountain_hiking (T2), on the climb after Biatonéa and up to Mont Razet → caution line. An OSM drinking-water point (Fontaine de Sou Serre) lies 25 m from the start; not used as a water claim. Shade 76%. High point 1,256 m. Dog rule: none found; the Département has no general lead rule and no municipal order was found for Castillon, Sospel or Castellar.',
    startLabel: 'The Col de Castillon, by the bus stops (Castillon), the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Col de Castillon, by the Col de Castillon bus stops, where the waymarked route begins.',
      sequence: 'From the Col de Castillon, follow the yellow waymarks along the Chemin de Fontanelle, a residential lane, for about 500 m, then onto a path. The path climbs past Biatonéa (about 0.7 km); the next 1.9 km is mountain path. At about 3.75 km you pass La Pierre Pointue, and a mountain path climbs to the top of Mont Razet (1,256 m, about 4.4 km); the line goes out to the summit and comes back the same way for a short stretch. Paths then lead down for about 2 km, then a track and a short stretch of the Chemin de Fontanelle, past Fontanelle (about 7.2 km). The last part is the way you came: the path and the Chemin de Fontanelle back to the col.',
      switches: 'Chemin de Fontanelle from the Col de Castillon (about 500 m); path past Biatonéa (about 0.7 km); mountain path; past La Pierre Pointue (about 3.75 km); up to the top of Mont Razet (about 4.4 km) and back a short way; paths down for about 2 km; track and Chemin de Fontanelle past Fontanelle (about 7.2 km); back the way you came to the col.'
    },
    routeNumbers: 'From the Col de Castillon, follow the yellow waymarks of the Département’s route 04 along the Chemin de Fontanelle and up the path past Biatonéa and La Pierre Pointue to Mont Razet, then down past Fontanelle and back the same way to the col.',
    shapeNote: 'A lollipop from the Col de Castillon: the first and last 0.7 km on the same lane and path, a loop over Mont Razet with a short out-and-back to the summit, as measured on the waymarked route (8.4 km, 619 m of climb, 4:15 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 8.4 km loop, 619 m of climb, 4:15 h, between 705 m and 1,256 m. No figures are published for this route now (its Randoxygène page is gone); the stored line is the waymarked route in OpenStreetMap (relation 13506689, operator Département des Alpes-Maritimes).',
    photo: null,
    photoWanted: 'the mountain path on the summit ridge of Mont Razet, or La Pierre Pointue',
    shade: 76,
    heat: 'moderate',
    hazards: [
      FIRE06[0],
      'About 3.0 km, the climb after Biatonéa and the path up to Mont Razet, is mapped as a mountain path (T2): keep your dog close and take the steeper stretches slowly',
      'The route starts and ends right by the D2566 at the Col de Castillon and follows the Chemin de Fontanelle lane for about 500 m each way: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Mountain paths, a short track and a lane',
    shadeDesc: 'Mostly shaded (about three-quarters of the walk).',
    terrainDesc: 'From the Col de Castillon a lane and then mountain paths climb past Biatonéa and La Pierre Pointue to the top of Mont Razet (1,256 m), touching the outer zone of the Parc national du Mercantour. The way down follows paths and a short track past Fontanelle.',
    waterDesc: NO_WATER_OSM,
    dogNotes: 'The start is by the main road at the Col de Castillon: keep your dog on a lead from the car to the end of the Chemin de Fontanelle lane. On the summit of Mont Razet, keep it close.',
    tips: 'Start at the Col de Castillon, by the bus stops: 8.4 km with 619 m of climb, 4:15 h as measured on the waymarked route. ' + NATIONAL_LEAD,
    desc: 'A mountain loop from the Col de Castillon up past Biatonéa and La Pierre Pointue to the top of Mont Razet and back down past Fontanelle: 8.4 km, 4:15 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 13506689 «Circuit du Razet», ' + OSM_MEASURED
    ],
    links: [
      { label: 'OpenStreetMap: Circuit du Razet', url: 'https://www.openstreetmap.org/relation/13506689' }
    ],
    line: { guidefile: 'provence-6/o13506689.gpx', km: 8.32, ascent: 619, time: '4:15' },
    sideTrips: [ { km: 4.42, note: 'The Département’s line goes out to the top of Mont Razet and back a short way here.' } ],
    it: {
      gloss: 'un anello di montagna dal Col de Castillon nel Pays Mentonnais oltre Biatonéa e La Pierre Pointue fino in cima al Mont Razet, ritorno giù oltre Fontanelle',
      desc: 'Un anello di montagna dal Col de Castillon oltre Biatonéa e La Pierre Pointue fino in cima al Mont Razet e ritorno giù oltre Fontanelle: 8,4 km, 4:15 h come misurato sul percorso segnato.',
      tips: 'Parti dal Col de Castillon, vicino alle fermate del bus: 8,4 km con 619 m di dislivello, 4:15 h come misurato sul percorso segnato. ' + NATIONAL_LEAD_IT,
      terrainType: 'Sentieri di montagna, una breve pista e una stradina',
      shadeDesc: 'Quasi tutto all’ombra (circa tre quarti del percorso).',
      terrainDesc: 'Dal Col de Castillon una stradina e poi sentieri di montagna salgono oltre Biatonéa e La Pierre Pointue fino in cima al Mont Razet (1.256 m), toccando la zona esterna del Parc national du Mercantour. La discesa segue sentieri e una breve pista oltre Fontanelle.',
      waterDesc: NO_WATER_OSM_IT,
      dogNotes: 'La partenza è vicino alla strada principale al Col de Castillon: tieni il cane al guinzaglio dall’auto fino alla fine della stradina del Chemin de Fontanelle. In cima al Mont Razet tienilo vicino.',
      startLabel: 'Il Col de Castillon, vicino alle fermate del bus (Castillon), l’inizio del percorso segnato',
      start: 'Parti dal Col de Castillon, vicino alle fermate del bus Col de Castillon, dove inizia il percorso segnato.',
      sequence: 'Dal Col de Castillon segui i segnavia gialli lungo il Chemin de Fontanelle, una stradina residenziale, per circa 500 m, poi prendi un sentiero. Il sentiero sale oltre Biatonéa (circa 0,7 km); i successivi 1,9 km sono sentiero di montagna. A circa 3,75 km passi La Pierre Pointue, e un sentiero di montagna sale fino in cima al Mont Razet (1.256 m, circa 4,4 km); il percorso arriva in vetta e torna indietro per la stessa strada per un breve tratto. Poi sentieri scendono per circa 2 km, quindi una pista e un breve tratto del Chemin de Fontanelle, oltre Fontanelle (circa 7,2 km). L’ultima parte è la strada dell’andata: il sentiero e il Chemin de Fontanelle fino al colle.',
      switches: 'Chemin de Fontanelle dal Col de Castillon (circa 500 m); sentiero oltre Biatonéa (circa 0,7 km); sentiero di montagna; oltre La Pierre Pointue (circa 3,75 km); fino in cima al Mont Razet (circa 4,4 km) e indietro per un breve tratto; sentieri in discesa per circa 2 km; pista e Chemin de Fontanelle oltre Fontanelle (circa 7,2 km); ritorno per la strada dell’andata fino al colle.',
      hazards: [
        FIRE06[1],
        'Circa 3,0 km, la salita dopo Biatonéa e il sentiero fino al Mont Razet, sono segnati come sentiero di montagna (T2): tieni il cane vicino e affronta con calma i tratti più ripidi',
        'Il percorso parte e finisce proprio accanto alla D2566 al Col de Castillon e segue la stradina del Chemin de Fontanelle per circa 500 m in ogni senso: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  }
];

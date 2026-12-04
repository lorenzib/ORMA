// Tourismusgenossenschaft Antholzertal batch 1 (backoffice scouting lane, queue row 26, run 47138507769 of
// 3 December 2026; 25 of 45 tours screened): the Antholz Mittertal high walk loop from Anterselva di Mezzo, and
// the short summit walk to the Vogelgrand from Passo Stalle. Neither is a winter walk.
// Also marked ready by the lane: Malga Berger (810054462) lies wholly on the high-walk loop (100% shared) and is
// not built as its own walk. Photo-only hold for the backoffice sheet: Oberrasen – Bad Salomonsbrunn (810055901).
// Park: the loop runs 62% inside the Naturpark Rieserferner-Ahrn / Parco naturale Vedrette di Ries-Aurina
// (OSM relation 14698221); the Vogelgrand line is outside it. Natura 2000 not checked (EEA down 2–3 Dec 2026).
// Also here: Malga Fraul (14518130, APT Fiemme Cembra, queue row 15), held in run 47099806025 until the Trudner
// Horn / Monte Corno nature-park dog rule was sourced (the same provincial rule as above); owner 3 Dec: build it.
// It rides in this batch because fiemme-cembra-1 (#1820) was already on merge train #1831.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const ANTHOLZ = {
  name: 'Tourismusgenossenschaft Antholzertal',
  publisher: 'Tourismusgenossenschaft Antholzertal – Associazione Turistica Valle Anterselva (on Outdooractive)',
  operator: 'Tourismusgenossenschaft Antholzertal – Associazione Turistica Valle Anterselva',
  authority: 'Tourismusgenossenschaft Antholzertal – Associazione Turistica Valle Anterselva',
  portal: 'the Antholzertal tourism association on Outdooractive',
};

const FIEMME = {
  name: 'APT Fiemme Cembra',
  publisher: 'APT Fiemme Cembra (on Outdooractive)',
  operator: 'APT Fiemme Cembra',
  authority: 'APT Fiemme Cembra',
  portal: 'APT Fiemme Cembra on Outdooractive',
};

const BZ_PARK_RULE = 'Provincia autonoma di Bolzano – Alto Adige, Parchi naturali, “Regole di comportamento”, rule 8 “Cani al guinzaglio” (decree of the provincial president 19 of 8 July 2013): dogs only under close control, not roaming free; a lead is recommended';
const BZ_PARK_LINK = { label: 'Provincia autonoma di Bolzano, Parchi naturali: Regole di comportamento', url: 'https://parchi-naturali.provincia.bz.it/it/regole-di-comportamento' };
const NO_COMMUNE_RULE = 'Gemeinde Rasen-Antholz / Comune di Rasun-Anterselva: no police or animal regulation with a dog rule was found online';
const BY3 = { platform: 'commons', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const BYSA3 = { platform: 'commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const img = file => ({ local: file, src: `antholzertal-1/img/${file}` });

const walks = [
  {
    id: 'antholz-mittertaler-hoehenweg-loop',
    oa: 810055033,
    source: ANTHOLZ,
    name: 'The Antholz Mittertal high walk loop',
    slug: 'anterselva-di-mezzo-alta-via-malga-berger',
    gloss: 'a loop above Anterselva di Mezzo on path 12: up past the Egger farms and the Klammbach waterfall to the Malga Berger, then along the Mittertaler Höhenweg through quiet woods with views over the Antholz valley, and back down the forest road below the Kumpflalm',
    pageName: 'Escursione panoramica ad anello sul sentiero Alta Via di Anterselva di Mezzo',
    loop: true,
    quote: 'Media · Distanza 6,7 km · Durata 2:50 h · Salita 567 m · Discesa 567 m · Punto più alto 1.824 m · Punto più basso 1.257 m',
    area: 'Anterselva di Mezzo – Malga Berger – Mittertaler Höhenweg',
    km1: 6.7,
    distance: 6.7,
    elevation: 567,
    hours: '2.83',
    comment: 'A loop as the board draws it (6.7 km, 567 m up and down, 2:50 h, Media); drawn 6.70 km. The line is a lollipop: the first 0.6 km from the festival square to the Egger farms is walked again on the way back, as the board’s own line and directions go (walkedTwice rule). The same board’s “Escursione alla Malga Berger” (810054462) lies wholly on this line and is not built as its own walk. Commune: Rasen-Antholz / Rasun-Anterselva (Anterselva di Mezzo); no commune police or animal regulation with a dog rule found online. Park: 62% of the line is inside the Naturpark Rieserferner-Ahrn / Parco naturale Vedrette di Ries-Aurina; the Provincia autonoma di Bolzano’s nature-park rules (“Regole di comportamento”, rule 8, decree of the provincial president 19 of 8 July 2013) say dogs may come in only under close control and may not roam free, and recommend a lead: dog line. Natura 2000 not checked (EEA down 2–3 Dec 2026). Roads: 1.25 km of the Sunnseitnweg hamlet lane (unclassified, 19%), no tertiary-or-bigger road; forest tracks 2.55 km, paths 2.9 km. OSM sac_scale: about 1 km mountain_hiking (T2) on the Mittertaler Höhenweg: caution line. Shade 71% on OSM woods (full forest relations, clearings excluded). Top 1,824 m: not a winter walk. Photo: the view up the Antholz valley from the meadows by the Sunnseitnweg, Commons (Panoramio), 8 m from the line.',
    startLabel: 'The festival square (Festplatz) in Anterselva di Mezzo, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From the Val Pusteria road turn into the Antholz valley and drive to Anterselva di Mezzo (Antholz Mittertal); park at the festival square. Bus 431 from Valdaora-Anterselva station stops at “Anterselva di Mezzo”.',
      sequence: 'From the festival square walk up to the Egger farms (Eggerhöfe). Follow path 12 on the forest road past the Klammbach waterfall and up to the Malga Berger. Above the malga the Mittertaler Höhenweg branches off to the left: keep on waymark 12 through quiet woods and open stretches with views over the valley. Below the Kumpflalm the path meets the forest road again. Follow the forest road down to the Egger farms and back to the festival square.',
      switches: 'The lane from the festival square up to the Egger farms; path 12 (forest road) past the Klammbach waterfall to the Malga Berger; left above the malga on the Mittertaler Höhenweg (12); the forest road from below the Kumpflalm down to the Egger farms; the same lane back to the start.',
    },
    routeNumbers: 'From the festival square in Anterselva di Mezzo up to the Egger farms, path 12 past the Klammbach waterfall to the Malga Berger, left on the Mittertaler Höhenweg (12), and back down the forest road to the Egger farms and the start.',
    shapeNote: 'A loop with a short shared start and finish, as the Antholzertal tourism association draws it: up by the Malga Berger, along the high walk and back down the forest road (6.7 km, 2:50 h).',
    elevationText: 'Official: 6.7 km loop, 567 m up and down, 2:50 h, Media, between 1,257 m and 1,824 m (Tourismusgenossenschaft Antholzertal on Outdooractive).',
    photo: {
      ...BYSA3, ...img('antholz-810055033.jpg'),
      file: '39030 Rasen-Antholz, Province of Bolzano - South Tyrol, Italy - panoramio.jpg',
      creator: 'Gianni Bassini',
      date: '17 August 2014',
      distance: 8,
      credit: 'The Antholz valley from the meadows above Anterselva di Mezzo, at the start of the loop',
      alt: 'A flowering green meadow slopes down to farmhouses among trees, with a wide valley of fields and wooded slopes behind and rocky peaks under heavy clouds',
    },
    walkedTwice: [
      { from: 0, to: 0.6, note: 'The lane from the festival square up to the Egger farms on the way out, as the board’s own line goes.' },
      { from: 6.08, to: 6.7, note: 'The same lane from the Egger farms back to the festival square (“si ritorna poi ai masi Egger e successivamente al punto di partenza”).' },
    ],
    shade: 71,
    heat: 'low',
    hazards: [
      'Most of the loop is inside the Vedrette di Ries-Aurina (Rieserferner-Ahrn) nature park: dogs may not roam free there, so keep your dog on a lead',
      'About 1 km of the Mittertaler Höhenweg is a mountain path (graded T2), narrow in places: wear proper shoes and keep your dog close',
      'Cattle graze around the Malga Berger and the Kumpflalm in summer: keep your dog on a short lead near the herds and away from calves',
      'The first and last stretch follows the hamlet lane to the Egger farms, open to local traffic: keep your dog on a short lead there',
    ],
    terrainType: 'Forest roads and woodland mountain paths',
    shadeDesc: 'Mostly shaded: spruce and larch woods, with open pastures at the malghe and meadows at the start.',
    terrainDesc: 'A varied loop above Anterselva di Mezzo with waterfalls, malghe and woodland paths. The way climbs from the Egger farms past the Klammbach waterfall to the Malga Berger, in a sunny spot above the valley. Above the malga the high walk crosses quiet woods and mountain slopes with views over the Antholz valley, before the forest road leads back down. The climb is steady: for walkers and dogs in good shape.',
    waterDesc: 'The Malga Berger serves food and drink in season, and there is a restaurant and a shop at the Egger farms; streams cross the path at the waterfalls. Bring water and a bowl for your dog for the high walk.',
    tips: 'Park at the festival square in Anterselva di Mezzo: 6.7 km round with 567 m of climb, just under three hours. Leave time for the short detours to the Egger waterfall (about 15 minutes up) and the Kumpflalm (about 10 minutes). From late spring to autumn.',
    desc: 'A woodland loop above Anterselva di Mezzo: past the Klammbach waterfall to the Malga Berger, along the Mittertaler Höhenweg with views over the Antholz valley, and back by the forest road, mostly in the nature park with dogs on a lead. 6.7 km, about 2 h 50.',
    dogNotes: 'In the Vedrette di Ries-Aurina (Rieserferner-Ahrn) nature park dogs may not roam free and must stay under close control; the province recommends a lead.',
    sources: [BZ_PARK_RULE, NO_COMMUNE_RULE],
    links: [BZ_PARK_LINK],
    line: { km: 6.7, ascent: 567, time: '2:50' },
    itName: 'L’anello dell’Alta Via di Anterselva di Mezzo',
    it: {
      gloss: 'un anello sopra Anterselva di Mezzo sul sentiero 12: in salita oltre i masi Egger e la cascata Klammbach fino alla Malga Berger, poi lungo l’Alta Via di Anterselva di Mezzo tra boschi tranquilli con viste sulla Valle di Anterselva, e ritorno per la strada forestale sotto la Malga Kumpfl',
      desc: 'Un anello nel bosco sopra Anterselva di Mezzo: oltre la cascata Klammbach fino alla Malga Berger, lungo l’Alta Via con viste sulla Valle di Anterselva, e ritorno per la strada forestale, in gran parte nel parco naturale con il cane al guinzaglio. 6,7 km, circa 2 h 50.',
      tips: 'Parcheggia al piazzale delle feste di Anterselva di Mezzo: 6,7 km ad anello con 567 m di dislivello, poco meno di tre ore. Calcola il tempo per le brevi deviazioni alla cascata Egger (circa 15 minuti di salita) e alla Malga Kumpfl (circa 10 minuti). Dalla tarda primavera all’autunno.',
      terrainType: 'Strade forestali e sentieri di montagna nel bosco',
      shadeDesc: 'In gran parte all’ombra: boschi di abeti e larici, con pascoli aperti alle malghe e prati alla partenza.',
      terrainDesc: 'Un anello vario sopra Anterselva di Mezzo con cascate, malghe e sentieri nel bosco. Il percorso sale dai masi Egger oltre la cascata Klammbach fino alla Malga Berger, in posizione soleggiata sopra la valle. Sopra la malga l’alta via attraversa boschi tranquilli e versanti montani con viste sulla Valle di Anterselva, prima che la strada forestale riporti in basso. La salita è costante: per escursionisti e cani allenati.',
      waterDesc: 'La Malga Berger offre cibo e bevande in stagione, e ai masi Egger ci sono un ristorante e un negozio; alle cascate i ruscelli attraversano il sentiero. Porta acqua e una ciotola per il cane per il tratto in quota.',
      dogNotes: 'Nel Parco naturale Vedrette di Ries-Aurina i cani non possono vagare liberamente e vanno tenuti sotto stretta sorveglianza; la Provincia raccomanda il guinzaglio.',
      startLabel: 'Il piazzale delle feste di Anterselva di Mezzo, la partenza indicata',
      alt: 'Un prato verde fiorito scende verso alcuni masi tra gli alberi, con un’ampia valle di campi e versanti boscosi sullo sfondo e cime rocciose sotto nuvole dense',
      credit: 'La Valle di Anterselva dai prati sopra Anterselva di Mezzo, all’inizio dell’anello',
      start: 'Dalla strada della Val Pusteria svolta nella Valle di Anterselva e prosegui fino ad Anterselva di Mezzo; parcheggia al piazzale delle feste. L’autobus 431 dalla stazione di Valdaora-Anterselva ferma ad «Anterselva di Mezzo».',
      sequence: 'Dal piazzale delle feste sali ai masi Egger. Segui il sentiero 12 sulla strada forestale oltre la cascata Klammbach e in salita fino alla Malga Berger. Sopra la malga, a sinistra, si stacca l’Alta Via di Anterselva di Mezzo: continua sul segnavia 12 tra boschi tranquilli e tratti aperti con viste sulla valle. Sotto la Malga Kumpfl il sentiero incontra di nuovo la strada forestale. Segui la strada forestale in discesa fino ai masi Egger e torna al piazzale delle feste.',
      switches: 'La stradina dal piazzale delle feste ai masi Egger; il sentiero 12 (strada forestale) oltre la cascata Klammbach fino alla Malga Berger; a sinistra sopra la malga sull’Alta Via (12); la strada forestale da sotto la Malga Kumpfl fino ai masi Egger; la stessa stradina fino alla partenza.',
      hazards: [
        'Gran parte dell’anello è nel Parco naturale Vedrette di Ries-Aurina: lì i cani non possono vagare liberamente, quindi tieni il cane al guinzaglio',
        'Circa 1 km dell’Alta Via è un sentiero di montagna (grado T2), stretto in alcuni punti: indossa scarpe adatte e tieni il cane vicino a te',
        'D’estate attorno alla Malga Berger e alla Malga Kumpfl pascolano i bovini: tieni il cane al guinzaglio corto accanto alle mandrie e lontano dai vitelli',
        'Il primo e l’ultimo tratto seguono la stradina per i masi Egger, aperta al traffico locale: lì tieni il cane al guinzaglio corto',
      ],
    },
  },
  {
    id: 'antholz-vogelgrand-passo-stalle',
    oa: 810055739,
    source: ANTHOLZ,
    name: 'The Vogelgrand from Passo Stalle',
    slug: 'passo-stalle-vogelgrand',
    gloss: 'a short summit walk from Passo Stalle, on the border between South Tyrol and East Tyrol: path 7 towards the Rotwand, then path 7a over a small bridge and steadily up grassy slopes to the Vogelgrand (2,277 m), with views of the Vedrette di Ries peaks, the Obersee and the Defereggen mountains, and back the same way',
    pageName: 'Vogelgrand 2.277m',
    loop: false,
    quote: 'Media · Distanza 1,7 km · Durata 0:50 h · Salita 224 m · Discesa 1 m · Punto più alto 2.275 m · Punto più basso 2.051 m · “La discesa avviene lungo lo stesso percorso fino al punto di partenza al Passo Stalle”',
    area: 'Passo Stalle (Staller Sattel) – Vogelgrand',
    km1: 1.7,
    distance: 3.4,
    elevation: 225,
    hours: '1.67',
    comment: 'Built as a there-and-back on the board’s one-way line (owner rule: one-way walks as same-path there-and-back; the page says the descent is by the same route): 3.4 km (drawn 3.32 km), 225 m up and down (224 + 1), about 1 h 40 measured by ORMA (DIN 33466). Commune: Rasen-Antholz / Rasun-Anterselva over the whole line (Nominatim, 3 of 3 points; the line stays on the Italian side of the border); no commune police or animal regulation with a dog rule found online. Park: the line is outside the Naturpark Rieserferner-Ahrn (0 of 187 line points inside OSM relation 14698221) and no protected area on OSM covers the summit; Natura 2000 not checked (EEA down 2–3 Dec 2026). Roads: none walked; the SP44 pass road is within 6 m for about 20 m at the start. OSM sac_scale: mountain_hiking (T2) nearly throughout, grass surface: caution line. Shade 0%: open alpine slopes above the tree line. Access: the pass road from the Lago di Anterselva is one-way alternating by traffic light (from South Tyrol up at :30–:45 each hour, down from the pass at :00–:15, as the page says); a summer shuttle runs from the lake. Top 2,277 m: summer walk. Photo: Passo Stalle with its pass sign and the Lago di Anterselva below, Commons (Panoramio), 15 m from the line at the start.',
    startLabel: 'Passo Stalle (Staller Sattel, 2,052 m), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From the Val Pusteria road near Valdaora turn into the Antholz valley and drive to the Lago di Anterselva. Behind the lake the pass road climbs to Passo Stalle (2,052 m): it is one-way alternating by traffic light, uphill from South Tyrol at :30 to :45 each hour and back down at :00 to :15. Park at the pass (few places) or on the right of the road facing the Obersee. In summer a shuttle runs from the Lago di Anterselva (bus 431 to the lake).',
      sequence: 'From Passo Stalle follow the signed path 7 towards the Rotwand to a fork at a small bridge. Take path 7a, which turns right over the bridge and climbs steadily up the grassy slopes to the summit of the Vogelgrand. Go back down the same way to the pass.',
      switches: 'Path 7 from Passo Stalle towards the Rotwand; path 7a right over the small bridge up to the Vogelgrand; back the same way.',
    },
    routeNumbers: 'From Passo Stalle on path 7 towards the Rotwand, then right over the small bridge on path 7a up to the Vogelgrand, and back the same way.',
    shapeNote: 'There and back on the same path: the Antholzertal tourism association publishes the climb one way to the summit (1.7 km, 224 m up) and says the descent is by the same route; ORMA draws the same line back to Passo Stalle.',
    elevationText: 'Official: 1.7 km one way, 224 m of climb and 1 m of descent, 0:50 h, Media, between 2,051 m and 2,275 m (Tourismusgenossenschaft Antholzertal on Outdooractive). Drawn there and back, the line measures 3.4 km with 225 m up and down; about 1 h 40 there and back measured by ORMA (DIN 33466).',
    photo: {
      ...BYSA3, ...img('antholz-810055739.jpg'),
      file: 'Staller Sattel - panoramio.jpg',
      creator: 'Jürgen Schneider',
      date: '29 June 2004',
      distance: 15,
      credit: 'Passo Stalle, where the walk starts, with the Lago di Anterselva below and the Vedrette di Ries peaks behind',
      alt: 'A narrow mountain road curves past a brown pass sign and a blue border sign on a grassy saddle, with a turquoise lake far below in a wooded valley and snow-streaked rocky peaks behind',
    },
    shade: 0,
    heat: 'moderate',
    hazards: [
      'The whole climb is a grassy mountain path (graded T2), steep in places and slippery when wet: wear proper boots and take the descent slowly with your dog',
      'There is no shade and no water above the pass: on sunny days start early, and carry water for your dog',
      'Cattle and sheep may graze the slopes in summer: keep your dog close near the animals',
      'At 2,277 m the weather turns fast: turn back in fog or if a storm is building',
    ],
    terrainType: 'Grassy mountain path to a summit',
    shadeDesc: 'No shade: open alpine grass slopes above the tree line.',
    terrainDesc: 'One of the easiest summits of the Antholz valley, and a rewarding one. From Passo Stalle the path heads towards the Rotwand, crosses a small bridge and climbs steadily to the Vogelgrand, with views opening over the Antholz valley, the peaks of the Vedrette di Ries group, the Obersee at the pass and the Defereggen mountains. Short and never hard, but on a real mountain path at over 2,000 m.',
    waterDesc: 'There is no fountain on the path; the Obersee hut is near the pass on the Austrian side. Bring water and a bowl for your dog.',
    tips: 'Park at Passo Stalle: 3.4 km there and back with 225 m of climb, about 1 h 40 by ORMA’s estimate. Mind the traffic-light times on the pass road (up at :30 to :45, down at :00 to :15). Ten minutes below the top, the “two lakes viewpoint” shows the Lago di Anterselva and the Obersee together. A summer walk.',
    desc: 'A short, open summit walk from Passo Stalle up grassy slopes to the Vogelgrand (2,277 m), with wide views of the Vedrette di Ries, the Obersee and the Defereggen mountains, and back the same way. 3.4 km, about 1 h 40.',
    dogNotes: 'Cattle and sheep may graze the open slopes in summer, and there is no shade or water: keep your dog close and carry water.',
    sources: [NO_COMMUNE_RULE],
    links: [],
    line: { km: 3.4, ascent: 225, time: '1:40' },
    itName: 'Il Vogelgrand dal Passo Stalle',
    it: {
      gloss: 'una breve salita in vetta dal Passo Stalle, al confine tra Alto Adige e Tirolo Orientale: il sentiero 7 in direzione Rotwand, poi il 7a oltre un piccolo ponte e in salita costante su pendii erbosi fino al Vogelgrand (2.277 m), con viste sulle cime delle Vedrette di Ries, sull’Obersee e sulle montagne della valle Defereggen, e ritorno per la stessa via',
      desc: 'Una breve salita in vetta, tutta all’aperto, dal Passo Stalle su pendii erbosi fino al Vogelgrand (2.277 m), con ampie viste sulle Vedrette di Ries, sull’Obersee e sulle montagne della valle Defereggen, e ritorno per la stessa via. 3,4 km, circa 1 h 40.',
      tips: 'Parcheggia al Passo Stalle: 3,4 km tra andata e ritorno con 225 m di dislivello, circa 1 h 40 secondo la stima di ORMA. Attenzione agli orari del semaforo sulla strada del passo (salita dalle :30 alle :45, discesa dalle :00 alle :15). Dieci minuti sotto la cima, il «Belvedere dei due laghi» mostra insieme il Lago di Anterselva e l’Obersee. Una camminata estiva.',
      terrainType: 'Sentiero di montagna erboso fino a una cima',
      shadeDesc: 'Senza ombra: pendii erbosi alpini sopra il limite del bosco.',
      terrainDesc: 'Una delle cime più facili della Valle di Anterselva, e tra le più gratificanti. Dal Passo Stalle il sentiero va in direzione Rotwand, attraversa un piccolo ponte e sale costante fino al Vogelgrand, con viste che si aprono sulla Valle di Anterselva, sulle cime del gruppo delle Vedrette di Ries, sull’Obersee al passo e sulle montagne della valle Defereggen. Breve e mai difficile, ma su un vero sentiero di montagna oltre i 2.000 m.',
      waterDesc: 'Lungo il sentiero non ci sono fontane; il rifugio Obersee è vicino al passo sul versante austriaco. Porta acqua e una ciotola per il cane.',
      dogNotes: 'D’estate sui pendii aperti possono pascolare bovini e pecore, e non ci sono ombra né acqua: tieni il cane vicino a te e porta acqua.',
      startLabel: 'Passo Stalle (2.052 m), la partenza indicata',
      alt: 'Una stretta strada di montagna curva oltre un cartello marrone del passo e un cartello blu di confine su una sella erbosa, con un lago turchese molto più in basso in una valle boscosa e cime rocciose striate di neve sullo sfondo',
      credit: 'Il Passo Stalle, da dove parte la camminata, con il Lago di Anterselva in basso e le cime delle Vedrette di Ries sullo sfondo',
      start: 'Dalla strada della Val Pusteria, nei pressi di Valdaora, svolta nella Valle di Anterselva e prosegui fino al Lago di Anterselva. Dietro il lago la strada sale al Passo Stalle (2.052 m): è a senso unico alternato regolato da semaforo, in salita dall’Alto Adige dalle :30 alle :45 di ogni ora e in discesa dalle :00 alle :15. Parcheggia al passo (posti limitati) o sul lato destro della strada di fronte all’Obersee. D’estate una navetta sale dal Lago di Anterselva (autobus 431 fino al lago).',
      sequence: 'Dal Passo Stalle segui il sentiero segnalato 7 in direzione Rotwand fino a un bivio presso un piccolo ponte. Prendi il sentiero 7a, che svolta a destra oltre il ponte e sale costante sui pendii erbosi fino alla vetta del Vogelgrand. Scendi per la stessa via fino al passo.',
      switches: 'Il sentiero 7 dal Passo Stalle in direzione Rotwand; il sentiero 7a a destra oltre il piccolo ponte fino al Vogelgrand; ritorno per la stessa via.',
      hazards: [
        'Tutta la salita è su un sentiero di montagna erboso (grado T2), ripido in alcuni punti e scivoloso se bagnato: indossa scarponi adatti e scendi con calma con il cane',
        'Sopra il passo non ci sono ombra né acqua: nelle giornate di sole parti presto e porta acqua per il cane',
        'D’estate sui pendii possono pascolare bovini e pecore: tieni il cane vicino a te accanto agli animali',
        'A 2.277 m il tempo cambia in fretta: torna indietro con la nebbia o se si avvicina un temporale',
      ],
    },
  },
  {
    id: 'fiemme-malga-fraul-belvedere-anterivo',
    oa: 14518130,
    source: FIEMME,
    name: 'Malga Fraul and the viewpoint over Anterivo',
    slug: 'malga-fraul-belvedere-anterivo',
    gloss: 'an easy forest road from the Anterivo road above San Lugano, through spruce and bright larch woods past the monumental “Larice di confine” to the pastures of Malga Fraul, then ten minutes on to the viewpoint over the village of Anterivo, and back the same way',
    pageName: 'Alla ricerca di solitudine a Malga Fraul',
    loop: false,
    quote: 'Facile · Distanza 5,5 km · Durata 2:00 h · Salita 160 m · Discesa 170 m · Punto più alto Belvedere, 1.344 m · Punto più basso 1.204 m',
    area: 'San Lugano – Malga Fraul – Anterivo viewpoint',
    km1: 5.5,
    distance: 5.5,
    elevation: 160,
    hours: '2',
    comment: 'There and back the same way: the board’s own line goes to the viewpoint and back (“un’andata e ritorno di poco più di cinque chilometri”, “Rientro sullo stesso percorso”), and its 5.5 km already includes the return (160 m up, 170 m down; no doubling); drawn 5.4 km. Communes: Ville di Fiemme and Castello-Molina di Fiemme (TN) and Anterivo/Altrei (BZ); no commune police or animal regulation with a dog rule found online. Park: 109 of 195 line points are inside the Naturpark Trudner Horn / Parco naturale Monte Corno (South Tyrol). The Provincia autonoma di Bolzano’s nature-park rules (“Regole di comportamento”, rule 8, decree of the provincial president 19 of 8 July 2013) say dogs may come in only under close control and may not roam free, and recommend a lead: dog line. Held on 3 Dec 2026 until that rule was sourced. Roads: none; forest track 4.5 km (path 13) and a short path (7) to the viewpoint. OSM sac_scale none. Shade 70% on OSM woods (full forest relations, clearings excluded). 1,204–1,344 m: not a winter walk. Photo: the forest road through the larch meadows, Commons (Panoramio), 17 m from the line.',
    startLabel: 'The parking place on the Anterivo road, after the hairpin just before the Solaiolo turn-off, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From San Lugano drive about 3 km towards Anterivo and park after the right-hand hairpin, just before the turn-off for Solaiolo.',
      sequence: 'On the left of the road follow the signs for “Malga Fraul” on path 13. The level forest road runs first among spruces and then through bright larch woods, past the huge “Larice di confine” after about a kilometre, to a wide pasture with a small wooden hut. Keep on path 13 to Malga Fraul (the malga is not a restaurant). Behind the malga follow the signs for the viewpoint (waymark 7): ten minutes to a spur with a view over the village of Anterivo. Come back the same way.',
      switches: 'Path 13 (forest road) from the Anterivo road to Malga Fraul; waymark 7 behind the malga to the viewpoint; back the same way.',
    },
    routeNumbers: 'From the parking place on the Anterivo road, path 13 along the forest road to Malga Fraul, then waymark 7 to the viewpoint over Anterivo, and back the same way.',
    shapeNote: 'There and back on the same forest road, as APT Fiemme Cembra draws it: to the viewpoint beyond Malga Fraul and back to the Anterivo road (5.5 km in all, 2:00 h).',
    elevationText: 'Official: 5.5 km there and back, 160 m up and 170 m down, 2:00 h, Facile, between 1,204 m and 1,344 m (APT Fiemme Cembra on Outdooractive).',
    photo: {
      ...BY3, ...img('trentino-14518130.jpg'),
      file: 'Verso Anterivo - panoramio.jpg',
      creator: 'Mario Penner',
      date: '14 June 2011',
      distance: 17,
      credit: 'The forest road through the larch meadows on the way to Malga Fraul',
      alt: 'A white gravel forest road curves across a flowering meadow towards a wood of tall larches and spruces under a blue sky with white clouds',
    },
    shade: 70,
    heat: 'low',
    hazards: [
      'More than half the walk is inside the Monte Corno (Trudner Horn) nature park: dogs may not roam free there, so keep your dog on a lead',
      'Cattle may graze the pastures around Malga Fraul in summer: keep your dog close near the herds and away from calves',
      'The viewpoint stands on a spur above the valley: keep your dog on the lead near the edge',
    ],
    terrainType: 'Level forest road and a short path',
    shadeDesc: 'Mostly shaded: spruce and open larch woods, with sunny pastures around the malga.',
    terrainDesc: 'An easy, quiet walk at the far edge of the Val di Fiemme, on the border with South Tyrol. A level forest road leads through spruces and bright larch woods, with orchids in the meadows in spring, past the “Larice di confine”, one of the monumental trees of Fiemme with a huge trunk and a candelabra crown. Beyond the pastures of Malga Fraul a short path reaches a viewpoint (“Schönblick”) over the village of Anterivo.',
    waterDesc: 'Malga Fraul is not a restaurant and the page lists no fountain. Bring water and a bowl for your dog.',
    tips: 'Park on the Anterivo road 3 km from San Lugano: 5.5 km there and back, about two hours, almost level. From late spring to autumn.',
    desc: 'An easy, almost level forest road through larch woods past the monumental “Larice di confine” to Malga Fraul and a viewpoint over Anterivo, partly in the Monte Corno nature park, with dogs on a lead. 5.5 km there and back, about 2 h.',
    dogNotes: 'In the Monte Corno (Trudner Horn) nature park dogs may not roam free and must stay under close control; the province recommends a lead.',
    sources: [BZ_PARK_RULE],
    links: [BZ_PARK_LINK],
    line: { km: 5.5, ascent: 160, time: '2:00', thereAndBack: false },
    itName: 'Malga Fraul e il belvedere su Anterivo',
    it: {
      gloss: 'una facile strada forestale dalla strada per Anterivo sopra San Lugano, tra abeti e luminosi boschi di larici oltre il monumentale «Larice di confine» fino ai pascoli di Malga Fraul, poi dieci minuti fino al belvedere sul paese di Anterivo, e ritorno per la stessa via',
      desc: 'Una facile strada forestale quasi pianeggiante tra i boschi di larici oltre il monumentale «Larice di confine» fino a Malga Fraul e a un belvedere su Anterivo, in parte nel Parco naturale Monte Corno, con il cane al guinzaglio. 5,5 km andata e ritorno, circa 2 h.',
      tips: 'Parcheggia sulla strada per Anterivo a 3 km da San Lugano: 5,5 km andata e ritorno, circa due ore, quasi in piano. Dalla tarda primavera all’autunno.',
      terrainType: 'Strada forestale pianeggiante e un breve sentiero',
      shadeDesc: 'In gran parte all’ombra: boschi di abeti e radi lariceti, con pascoli soleggiati attorno alla malga.',
      terrainDesc: 'Una passeggiata facile e tranquilla ai confini della Val di Fiemme, verso l’Alto Adige. Una strada forestale pianeggiante attraversa abeti e luminosi boschi di larici, con le orchidee nei prati in primavera, oltre il «Larice di confine», uno degli alberi monumentali di Fiemme dal fusto enorme e dalla chioma a candelabro. Oltre i pascoli di Malga Fraul un breve sentiero porta a un belvedere («Schönblick») sul paese di Anterivo.',
      waterDesc: 'Malga Fraul non è un ristorante e la pagina non indica fontane. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Nel Parco naturale Monte Corno i cani non possono vagare liberamente e vanno tenuti sotto stretta sorveglianza; la Provincia raccomanda il guinzaglio.',
      startLabel: 'Il parcheggio sulla strada per Anterivo, dopo il tornante appena prima del bivio per Solaiolo, la partenza indicata',
      alt: 'Una strada forestale bianca di ghiaia curva attraverso un prato fiorito verso un bosco di alti larici e abeti sotto un cielo azzurro con nuvole bianche',
      credit: 'La strada forestale tra i prati di larici verso Malga Fraul',
      start: 'Da San Lugano prosegui per circa 3 km verso Anterivo e parcheggia dopo il tornante a destra, appena prima del bivio per Solaiolo.',
      sequence: 'A sinistra della strada segui le indicazioni per «Malga Fraul» sul sentiero 13. La stradina forestale pianeggiante corre prima tra gli abeti e poi in un luminoso bosco di larici, oltre l’enorme «Larice di confine» dopo circa un chilometro, fino a un ampio pascolo con una piccola baita in legno. Continua sul sentiero 13 fino a Malga Fraul (la malga non è un ristorante). Dietro la malga segui le indicazioni per il punto panoramico (segnavia 7): dieci minuti fino a un promontorio con vista sul paese di Anterivo. Torna per la stessa via.',
      switches: 'Il sentiero 13 (strada forestale) dalla strada per Anterivo a Malga Fraul; il segnavia 7 dietro la malga fino al belvedere; ritorno per la stessa via.',
      hazards: [
        'Più di metà del percorso è nel Parco naturale Monte Corno: lì i cani non possono vagare liberamente, quindi tieni il cane al guinzaglio',
        'D’estate attorno a Malga Fraul possono pascolare i bovini: tieni il cane vicino a te accanto alle mandrie e lontano dai vitelli',
        'Il belvedere è su un promontorio sopra la valle: tieni il cane al guinzaglio vicino al bordo',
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
  batch: 'Tourismusgenossenschaft Antholzertal batch 1 (Mittertaler Höhenweg loop, Vogelgrand) and Malga Fraul (APT Fiemme Cembra)',
  at: '2026-12-03T17:00:00.000Z',
  source: { ...ANTHOLZ, tag: 'tourist board', header: () => 'Tourismusgenossenschaft Antholzertal batch 1, board walks on Outdooractive (backoffice scouting lane, queue row 26)' },
  countNote: 'with two South Tyrol walks from the Antholzertal tourism association: the Mittertaler Höhenweg loop above Anterselva di Mezzo, and the Vogelgrand from Passo Stalle; and one Trentino walk from APT Fiemme Cembra, the forest road to Malga Fraul and the viewpoint over Anterivo.',
  walks,
};

// APT Fiemme Cembra batch 1 (backoffice scouting lane, queue row 15, runs of 3 December 2026):
// the Montagna Senza Limiti loop from Masi di Cavalese past Malga Salanzada to the Cascata di Cavalese, and
// the short climb to the viewing terrace over the Piramidi di Segonzano (run 47094072612).
// Also held from run 47094072612: La foresta dei draghi in winter (25923872, Gardonè gondola); photo-only holds
// Lago Santo – Roccolo del Sauch 65038637, Malga Juribello 27349651, Tesero – Cornon 55295921, Dossi Bassi 54966472.
// Low (837–1,110 m), so it may count towards the winter quota (104 of 314 before the Campiglio batch).
// From the same two runs (50 of 101 tours), held: Foresta dei Draghi (14260523, Gardonè, gondola from Predazzo),
// Latemar.Meteo (19315967, Agnello chairlift top), Malga Bocche ×2 (37757491, 28888476), Lago di Bocche
// (805477808) and Dalla Morea a Malga Bocche (806455820), all from the Bellamonte/Lusia gondola top
// (lift-start rule); photo-only holds on the backoffice sheet (rows 384–387): Malga Monte Corno 38317966,
// Carano – Passeggiata dei Pini 11308134, Forte Dossaccio 17069059, Malga Valmaggiore 23266234.
// Natura 2000: the EEA service was down for the whole screen (503, 2–3 Dec 2026); no OSM protected area
// touches the line's bounding box.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const FIEMME = {
  name: 'APT Fiemme Cembra',
  publisher: 'APT Fiemme Cembra (on Outdooractive)',
  operator: 'APT Fiemme Cembra',
  authority: 'APT Fiemme Cembra',
  portal: 'APT Fiemme Cembra on Outdooractive',
};

const CAVALESE_RULE = 'Comune di Cavalese, Regolamento di Polizia Urbana (council resolution 15 of 27 May 2003), articles 46 and 48';
const CAVALESE_LINK = { label: 'Comune di Cavalese, Regolamento di Polizia Urbana (articles 46 and 48)', url: 'https://www.comune.cavalese.tn.it/content/download/1000/21954/2/Regolamento%2Bdi%2BPolizia%2BUrbana.pdf' };
const BY3 = { platform: 'commons', licence: 'CC BY 3.0', licenceUrl: 'https://creativecommons.org/licenses/by/3.0/' };
const img = file => ({ local: file, src: `fiemme-cembra-1/img/${file}` });

const walks = [
  {
    id: 'fiemme-cascata-di-cavalese-salanzada',
    oa: 809189793,
    source: FIEMME,
    name: 'From Masi di Cavalese to the Cascata di Cavalese by Malga Salanzada',
    slug: 'masi-di-cavalese-malga-salanzada-cascata-di-cavalese',
    gloss: 'a loop from Masi di Cavalese up through the pine and larch woods to the pastures of Malga Salanzada, down the Val Moena track to the 20-metre Cascata di Cavalese, and back along the valley floor',
    pageName: 'Montagna Senza Limiti - Cascata di Cavalese: dove la natura si fa melodia',
    loop: true,
    quote: 'Media · T1 · Distanza 9,9 km · Durata 3:00 h · Salita 276 m · Discesa 276 m · Punto più alto 1.110 m · Punto più basso 837 m',
    area: 'Masi di Cavalese – Malga Salanzada – Cascata di Cavalese (Val di Fiemme)',
    km1: 9.9,
    distance: 9.9,
    elevation: 276,
    hours: '3',
    comment: 'A loop as the board draws it (9.9 km, 276 m up and down, 3:00 h, T1, Montagna Senza Limiti project for electric wheelchairs). Commune: Cavalese over the whole line (Nominatim, 13 of 13 points); Cavalese’s police regulation (Art. 46, 48) asks for a lead and a muzzle or other safety device in public places, the same source as the live Giro Cavalese – Castello walk. No park or reserve on OSM; Natura 2000 not checked (EEA down 2–3 Dec 2026). Roads: 40 m of Via Chiesa (tertiary) at the start, 2.25 km unclassified lanes (the lane up to Malga Salanzada and back into Masi), 130 m residential, 100 m service: 25% lanes, no tertiary stretch of 300 m; the board says 49% asphalt because the return also follows 1.45 km of the Fiemme–Fassa cycle path. OSM sac_scale none; tracks and paths T1. Shade 47% on OSM woods (full forest relations, clearings excluded); the board calls it almost entirely shaded. Photo: the Cascata di Cavalese, Commons (Panoramio), 21 m from the line.',
    startLabel: 'The football pitch car park at Masi di Cavalese, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From the valley road SP 232 drive to Masi di Cavalese and park at the flat car park by the football pitch, where the walk starts.',
      sequence: 'From the car park go up through the houses of Masi and on along the lane that climbs through the woods to the pastures and the agritur of Malga Salanzada. Beyond the malga follow the forest track past Tabià and on down the Val Moena (path 75), mostly in the shade of pines, firs and larches, with benches at the viewpoints over the villages of the valley. At the bottom of the descent you reach the Cascata di Cavalese. From the waterfall cross to the valley floor and come back to Masi along the Marcialonga trail and the Fiemme–Fassa cycle path.',
      switches: 'Lane up from Masi di Cavalese; Malga Salanzada; the forest track past Tabià; down the Val Moena (path 75); the Cascata di Cavalese; back along the Marcialonga trail and the valley cycle path to Masi.',
    },
    routeNumbers: 'From the football pitch car park at Masi di Cavalese, up the lane to Malga Salanzada, down the Val Moena track (path 75) to the Cascata di Cavalese, and back to Masi on the valley cycle path.',
    shapeNote: 'A loop, as APT Fiemme Cembra draws it: up to Malga Salanzada, down to the Cascata di Cavalese and back along the valley floor (9.9 km, 3:00 h).',
    elevationText: 'Official: 9.9 km loop, 276 m up and down, 3:00 h, Media (T1), between 837 m and 1,110 m (APT Fiemme Cembra on Outdooractive).',
    photo: {
      ...BY3, ...img('trentino-809189793.jpg'),
      file: 'La maestosa cascata di Cavalese - panoramio.jpg',
      creator: 'Mario Penner',
      date: '16 October 2010',
      distance: 21,
      credit: 'The Cascata di Cavalese, at the bottom of the descent through the Val Moena',
      alt: 'A tall white waterfall drops in two steps over dark rock into a foaming pool, framed by fir trees and autumn-yellow bushes',
    },
    shade: 47,
    heat: 'low',
    hazards: [
      'The way back follows the valley cycle path for about 1.5 km: keep your dog on a short lead and to the side for bikes',
      'Cows graze around Malga Salanzada: keep your dog close near the herd and away from calves',
      'Keep your dog back from the edge and out of the stream at the waterfall, where the rocks are wet and slippery',
    ],
    terrainType: 'Forest tracks, village lanes and a valley cycle path',
    shadeDesc: 'The forest tracks run in the shade of pine, fir and larch woods; the lanes, the pastures of Malga Salanzada and the cycle path on the valley floor are open.',
    terrainDesc: 'A loop on the sunny side of the Val di Fiemme above Cavalese, made for the Montagna Senza Limiti project and easy underfoot. Lanes and forest tracks climb gently through pine, fir and larch woods to the pastures of Malga Salanzada, where cows graze; benches at the viewpoints look across to the villages of the valley and to Corno Nero, Pala di Santa and Monte Cornòn. The track down the Val Moena ends at the Cascata di Cavalese, a 20-metre fall counted among the “seven wonders” of the Val di Fiemme, and the way back runs along the valley floor.',
    waterDesc: 'The page lists the agritur at Malga Salanzada and two places to eat near the valley floor (Birrificio di Fiemme, Piccolo Bar); no fountain is given. Bring water and a bowl for your dog.',
    tips: 'Park at the football pitch in Masi di Cavalese: 9.9 km round, about 3 hours. The forest stretches are shaded, the valley floor is not, so start early on hot days; the agritur at Malga Salanzada is about a quarter of the way.',
    desc: 'A loop from Masi di Cavalese through the woods to Malga Salanzada and down the Val Moena to the Cascata di Cavalese, a 20-metre waterfall, then back along the valley floor. 9.9 km, about 3 hours, much of it in the woods.',
    dogNotes: 'Cavalese requires a lead and a muzzle or other safety device for dogs in public places. Cows graze around Malga Salanzada, and the way back shares the valley cycle path with bikes.',
    sources: [CAVALESE_RULE],
    links: [CAVALESE_LINK],
    line: { km: 9.9, ascent: 276, time: '3:00' },
    itName: 'Da Masi di Cavalese alla Cascata di Cavalese per Malga Salanzada',
    it: {
      gloss: 'un anello da Masi di Cavalese su tra i boschi di pini e larici fino ai pascoli di Malga Salanzada, giù per la strada forestale della Val Moena fino alla Cascata di Cavalese, alta 20 metri, e ritorno lungo il fondovalle',
      desc: 'Un anello da Masi di Cavalese tra i boschi fino a Malga Salanzada e giù per la Val Moena fino alla Cascata di Cavalese, un salto di 20 metri, poi ritorno lungo il fondovalle. 9,9 km, circa 3 ore, in buona parte nel bosco.',
      tips: 'Parcheggia al campo da calcio di Masi di Cavalese: 9,9 km ad anello, circa 3 ore. I tratti nel bosco sono all’ombra, il fondovalle no: nelle giornate calde parti presto; l’agritur di Malga Salanzada è a circa un quarto del percorso.',
      terrainType: 'Strade forestali, stradine di paese e una pista ciclabile di fondovalle',
      shadeDesc: 'Le strade forestali corrono all’ombra di boschi di pini, abeti e larici; le stradine, i pascoli di Malga Salanzada e la ciclabile di fondovalle sono scoperti.',
      terrainDesc: 'Un anello sul versante soleggiato della Val di Fiemme sopra Cavalese, pensato per il progetto Montagna Senza Limiti e facile sotto i piedi. Stradine e strade forestali salgono dolcemente tra boschi di pini, abeti e larici fino ai pascoli di Malga Salanzada, dove pascolano le mucche; le panchine nei punti panoramici guardano i paesi della valle e il Corno Nero, la Pala di Santa e il Monte Cornòn. La strada forestale della Val Moena finisce alla Cascata di Cavalese, un salto di 20 metri inserito tra le «7 Meraviglie» della Val di Fiemme, e il ritorno corre lungo il fondovalle.',
      waterDesc: 'La pagina indica l’agritur di Malga Salanzada e due locali vicino al fondovalle (Birrificio di Fiemme, Piccolo Bar); non indica fontane. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Cavalese impone guinzaglio e museruola o altro strumento di sicurezza per i cani nei luoghi pubblici. Intorno a Malga Salanzada pascolano le mucche, e il ritorno condivide la ciclabile di fondovalle con le bici.',
      startLabel: 'Il parcheggio del campo da calcio di Masi di Cavalese, la partenza indicata',
      alt: 'Un’alta cascata bianca scende in due salti su roccia scura in una pozza spumeggiante, tra abeti e arbusti gialli d’autunno',
      credit: 'La Cascata di Cavalese, in fondo alla discesa per la Val Moena',
      start: 'Dalla strada di fondovalle SP 232 raggiungi Masi di Cavalese e parcheggia nel parcheggio pianeggiante del campo da calcio, dove parte il percorso.',
      sequence: 'Dal parcheggio sali tra le case di Masi e prosegui sulla stradina che sale nel bosco fino ai pascoli e all’agritur di Malga Salanzada. Oltre la malga segui la strada forestale oltre Tabià e poi giù per la Val Moena (sentiero 75), quasi sempre all’ombra di pini, abeti e larici, con panchine nei punti panoramici sui paesi della valle. In fondo alla discesa arrivi alla Cascata di Cavalese. Dalla cascata scendi al fondovalle e torna a Masi lungo la pista della Marcialonga e la ciclabile della Val di Fiemme e Fassa.',
      switches: 'Stradina in salita da Masi di Cavalese; Malga Salanzada; la strada forestale oltre Tabià; giù per la Val Moena (sentiero 75); la Cascata di Cavalese; ritorno a Masi lungo la pista della Marcialonga e la ciclabile di fondovalle.',
      hazards: [
        'Il ritorno segue la ciclabile di fondovalle per circa 1,5 km: tieni il cane al guinzaglio corto e di lato per le bici',
        'Intorno a Malga Salanzada pascolano le mucche: tieni il cane vicino a te accanto alla mandria e lontano dai vitelli',
        'Alla cascata tieni il cane lontano dal bordo e fuori dal torrente, dove le rocce sono bagnate e scivolose',
      ],
    },
  },
  {
    id: 'cembra-piramidi-di-segonzano-terrazzo',
    oa: 800199939,
    source: FIEMME,
    name: 'Up to the viewing terrace over the Piramidi di Segonzano',
    slug: 'piramidi-di-segonzano-terrazzo-panoramico',
    gloss: 'a short climb through the woods from the kiosk below the Piramidi di Segonzano to the wide viewing terrace over the second group of earth pyramids, towers of earth and sand capped with porphyry boulders, and back the same way',
    pageName: 'Un terrazzo panoramico sulle Piramidi di terra',
    loop: false,
    quote: 'Facile · T1 · Distanza 1,7 km · Durata 0:50 h · Salita 163 m · Discesa 163 m · Punto più alto 763 m · Punto più basso 599 m',
    area: 'Piramidi di Segonzano (Val di Cembra)',
    km1: 1.7,
    distance: 1.7,
    elevation: 163,
    hours: '0.83',
    comment: 'There and back the same way: the board’s line goes from the Chiosco alle Piramidi up to the terrace over the second group and back, and its 1.7 km already includes the return (163 m up, 163 m down; no doubling). Commune: Segonzano; no commune police or animal regulation found online, so no dog line (the page tags the walk dog-friendly). No park, reserve or OSM protected area on the line; Natura 2000 not checked (EEA down 2–3 Dec 2026). Roads: none (path 1.44 km, track 70 m, steps 90 m below the terrace). OSM sac_scale none, board T1. Shade 88% on OSM woods (full forest relations, clearings excluded). The site has a ticket office: a small entry fee in the warm months (free with the Trentino Guest Card), free in the cold months, per Visit Trentino. Photo: one of the earth pyramids with its porphyry cap, Commons (Panoramio), 18 m from the line.',
    startLabel: 'The car park and kiosk at the foot of the Piramidi di Segonzano, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Follow the SP 71 through the Val di Cembra to the Piramidi di Segonzano and park in the free car park at the foot of the site, by the Chiosco alle Piramidi, where the walk starts.',
      sequence: 'From the kiosk take the waymarked path up the slope through the woods, past the ticket office, towards the earth pyramids. The path climbs steadily and ends in a short flight of steps to the wide viewing terrace over the second group of pyramids, about 30 minutes from the start. Come back down the same way.',
      switches: 'The waymarked path from the kiosk; up through the woods past the first pyramids; the steps to the terrace over the second group; back the same way.',
    },
    routeNumbers: 'From the kiosk at the foot of the site, up the waymarked path to the viewing terrace over the second group of pyramids, and back the same way.',
    shapeNote: 'There and back on the same path, as APT Fiemme Cembra draws it: up to the terrace and back to the kiosk (1.7 km in all, 0:50 h).',
    elevationText: 'Official: 1.7 km there and back, 163 m up and down, 0:50 h, Facile (T1), between 599 m and 763 m (APT Fiemme Cembra on Outdooractive).',
    photo: {
      platform: 'commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      ...img('trentino-800199939.jpg'),
      file: 'Zemské pyramidy - Stedro - panoramio.jpg',
      creator: 'Jiří Příplata',
      date: '22 June 2009',
      distance: 18,
      credit: 'One of the Piramidi di Segonzano, with its porphyry cap, beside the path',
      alt: 'A tall, thin column of pale eroded earth topped by a flat stone stands against a blue sky, with wooded hills and a leafy branch beside it',
    },
    shade: 88,
    heat: 'low',
    hazards: [
      'The path is steep in places and ends in a short flight of steps: take it slowly with a dog that struggles on steps',
      'Keep your dog on the path: the earth pyramids are fragile and crumble easily',
    ],
    terrainType: 'Woodland path with steps to the terrace',
    shadeDesc: 'In the woods all the way up; the terrace itself is open.',
    terrainDesc: 'A short climb to one of the oddest sights in Trentino. The earth pyramids of Segonzano are towers and ridges of earth and sand, each capped with a boulder of porphyry, rare anywhere in the world. A waymarked path climbs from the kiosk through the woods along the slope, past the first group, to a wide terrace looking over the second group and the Val di Cembra. The castle of Segonzano is a short drive away.',
    waterDesc: 'The Chiosco alle Piramidi at the start serves food and drink; the page lists no fountain on the path. Bring water and a bowl for your dog.',
    tips: 'Park for free at the foot of the site: 1.7 km up and back, under an hour. In the warm months the site charges a small entry fee at the ticket office (free with the Trentino Guest Card); in the cold months the path is free. Low and in the woods, so it suits most of the year.',
    desc: 'A short climb through the woods from the kiosk below the Piramidi di Segonzano to a terrace over the earth pyramids, towers of earth capped with porphyry, and back the same way. 1.7 km, under an hour.',
    dogNotes: 'Keep your dog on the path, away from the fragile earth pyramids, and take the steps up to the terrace slowly.',
    sources: ['Comune di Segonzano: no police or animal regulation with a dog rule was found online'],
    links: [{ label: 'Visit Trentino, Piramidi di terra di Segonzano (opening and entry)', url: 'https://www.visittrentino.info/it/guida/natura/canyon-grotte/piramidi-di-terra-segonzano_md_2352' }],
    line: { km: 1.7, ascent: 163, time: '0:50', thereAndBack: false },
    itName: 'Al terrazzo panoramico sulle Piramidi di Segonzano',
    it: {
      gloss: 'una breve salita nel bosco dal chiosco ai piedi delle Piramidi di Segonzano fino all’ampio terrazzo panoramico sul secondo gruppo di piramidi di terra, torri di terra e sabbia sormontate da massi di porfido, e ritorno per la stessa via',
      desc: 'Una breve salita nel bosco dal chiosco ai piedi delle Piramidi di Segonzano fino a un terrazzo sulle piramidi di terra, torri di terra sormontate da massi di porfido, e ritorno per la stessa via. 1,7 km, meno di un’ora.',
      tips: 'Parcheggia gratis ai piedi del sito: 1,7 km tra andata e ritorno, meno di un’ora. Nei mesi caldi il sito chiede un piccolo biglietto d’ingresso alla biglietteria (gratis con la Trentino Guest Card); nei mesi freddi il sentiero è gratuito. Basso e nel bosco, quindi adatto a quasi tutto l’anno.',
      terrainType: 'Sentiero nel bosco con gradini fino al terrazzo',
      shadeDesc: 'Nel bosco per tutta la salita; il terrazzo è scoperto.',
      terrainDesc: 'Una breve salita verso una delle meraviglie più curiose del Trentino. Le piramidi di terra di Segonzano sono torri e creste di terra e sabbia, ciascuna sormontata da un masso di porfido, rare in tutto il mondo. Un sentiero segnalato sale dal chiosco nel bosco lungo il pendio, oltre il primo gruppo, fino a un ampio terrazzo sul secondo gruppo e sulla Valle di Cembra. Il Castello di Segonzano è a pochi minuti d’auto.',
      waterDesc: 'Il Chiosco alle Piramidi alla partenza offre cibo e bevande; la pagina non indica fontane lungo il sentiero. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane sul sentiero, lontano dalle fragili piramidi di terra, e affronta con calma i gradini fino al terrazzo.',
      startLabel: 'Il parcheggio e il chiosco ai piedi delle Piramidi di Segonzano, la partenza indicata',
      alt: 'Un’alta e sottile colonna di terra chiara erosa, sormontata da una pietra piatta, si staglia contro il cielo azzurro, con colline boscose e un ramo frondoso accanto',
      credit: 'Una delle Piramidi di Segonzano, con il suo cappello di porfido, accanto al sentiero',
      start: 'Segui la SP 71 in Valle di Cembra fino alle Piramidi di Segonzano e parcheggia nel parcheggio gratuito ai piedi del sito, presso il Chiosco alle Piramidi, dove parte il percorso.',
      sequence: 'Dal chiosco prendi il sentiero segnalato che sale lungo il pendio nel bosco, oltre la biglietteria, verso le piramidi di terra. Il sentiero sale costante e finisce con una breve scalinata fino all’ampio terrazzo panoramico sul secondo gruppo di piramidi, a circa 30 minuti dalla partenza. Torna giù per la stessa via.',
      switches: 'Il sentiero segnalato dal chiosco; su nel bosco oltre il primo gruppo di piramidi; i gradini fino al terrazzo sul secondo gruppo; ritorno per la stessa via.',
      hazards: [
        'Il sentiero è ripido in alcuni tratti e finisce con una breve scalinata: affrontala con calma se il cane fa fatica sui gradini',
        'Tieni il cane sul sentiero: le piramidi di terra sono fragili e si sbriciolano facilmente',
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
  batch: 'APT Fiemme Cembra batch 1 (Cascata di Cavalese, Piramidi di Segonzano)',
  at: '2026-12-03T11:00:00.000Z',
  source: { ...FIEMME, tag: 'tourist board', header: () => 'APT Fiemme Cembra batch 1, board walks on Outdooractive (backoffice scouting lane, queue row 15)' },
  countNote: 'with two Trentino walks from APT Fiemme Cembra: the loop from Masi di Cavalese past Malga Salanzada to the Cascata di Cavalese, and the short climb to the viewing terrace over the Piramidi di Segonzano.',
  walks,
};

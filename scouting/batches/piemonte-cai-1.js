// Piedmont CAI batch 1 (CAI waymarked paths in the Turin valleys, with the waymarked OSM routes as the line).
// Screened 8 December 2026 under the owner's call for many more mountain walks (mountain valleys before the hills) and
// the rule of 3 December 2026 that the OSM relation of a waymarked route kept by an official body is enough as the
// line. Pool: the hiking relations of the Pinerolo, Sangone and lower Susa valleys with source survey:CAI and a
// Rete del Patrimonio Escursionistico code (ref:REI), 154 destination routes; 125 pass the ground screen, 87 fit the
// caps after measuring, there and back. This one has an authority page naming the walk and a photo on the line:
// CAI 502, the old mule track and Via Crucis from Sant'Ambrogio di Torino to the Sacra di San Michele.
// Held for a photo only (backoffice sheet): CAI 513 Città (San Giorio) – Rifugio Amprimo (the Comune di Bussoleno
// leaflet names path 513; the only photo of the hut is a 533 px Panoramio portrait); the Sentiero Augusto Monti above
// Giaveno (Piemonte Outdoor, 9.3 km loop, all year: no Commons or Mapillary photo on the line).
// Held: CAI 302 Colle dell'Assietta – Casa Assietta (most of it on the SP173 Assietta road, open to cars); CAI 521
// Pra la Grangia – Rifugio Amprimo (start reached only by high-clearance cars); most other routes for want of an
// authority page that names them or a photo. The shared screen-piemonte-cai-osm folder has the rest.
// Each line is the CAI path's own OSM route relation, chained way by way with no gaps; length, climb and time are
// measured by ORMA on the line (EU-DEM 25 m, DIN 33466).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const REL = id => `https://www.openstreetmap.org/relation/${id}`;
const NATIONAL = communes => `No dog rule found online for ${communes}, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried`;
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const CSI_LINK = { label: 'Regione Piemonte (CSI Piemonte geoserver), protected areas and Natura 2000 layers (WFS)', url: 'https://gisserver.territorio.csi.it/geoserver/decsiraogc_aree_protette/wfs?service=WFS&version=2.0.0&request=GetCapabilities' };
const NO_PARK = 'Regione Piemonte (CSI Piemonte) protected-area and Natura 2000 layers and the Ministero dell’Ambiente PCN Natura 2000 layer: no park, reserve or Natura 2000 site on the line; the nearest, the Laghi di Avigliana park, is in the next commune (checked 8 Dec 2026)';
const NATIONAL_DOGS = 'publishes no dog rule of its own online, so the national rule applies: a lead of at most 1.5 m in public places and a muzzle carried.';
const NATIONAL_DOGS_IT = 'non pubblica online un proprio regolamento sui cani, quindi vale la regola nazionale: guinzaglio di al massimo 1,5 m nei luoghi pubblici e museruola al seguito.';
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `piemonte-cai-1/img/${file}` });

const walks = [
  {
    id: 'valsusa-sant-ambrogio-cai-502-sacra-di-san-michele',
    code: '502',
    rel: 9287695,
    page: 'https://www.italia.it/it/piemonte/torino/la-sacra-di-san-michele-in-val-di-susa',
    source: { publisher: 'Italia.it, the official tourism portal of the Ministero del Turismo (ENIT)' },
    pageLabelText: 'Italia.it (Ministero del Turismo), “La Sacra di San Michele in Val di Susa”: “Ci sono due itinerari a piedi che richiedono circa un’ora e mezza di cammino. Il primo collega la Sacra al paese di Chiusa di San Michele, l’altro conduce al paese di Sant’Ambrogio”',
    name: 'The old mule track from Sant’Ambrogio to the Sacra di San Michele',
    slug: 'sacra-di-san-michele-sant-ambrogio-mulattiera',
    gloss: 'CAI path 502, the cobbled mule track of the Via Crucis, from Sant’Ambrogio di Torino up through the oak and chestnut woods of Monte Pirchiriano and the hamlet of San Pietro to the Sacra di San Michele, and back the same way',
    pageName: 'Sant’Ambrogio – Sacra di San Michele (CAI 502)',
    loop: false,
    quote: 'Arrivare camminando · Ci sono due itinerari a piedi che richiedono circa un’ora e mezza di cammino · Il primo collega la Sacra al paese di Chiusa di San Michele, l’altro conduce al paese di Sant’Ambrogio',
    area: 'Sant’Ambrogio di Torino – San Pietro – Sacra di San Michele (Monte Pirchiriano, Val di Susa)',
    km1: 3.1,
    distance: 6.2,
    elevation: 532,
    hours: '3.58',
    comment: 'Commune: Sant’Ambrogio di Torino (no commune dog rule found online: national rule). No park, reserve or Natura 2000 site on the line (CSI Piemonte layers and PCN WMS, 8 Dec 2026). Roads: none tertiary or bigger; about 0.34 km of village lanes and the abbey’s service lane (11%); the rest is the cobbled mule track (1.82 km, OSM mountain_hiking, T2: caution line), path and footway. The line is OSM hiking route 502 (relation 9287695, source survey:CAI, RPE code ETOS5020, cai_scale E), 3.1 km one way, chained with no gaps and drawn from Sant’Ambrogio up; figures measured by ORMA (EU-DEM 25 m: 369 m in Sant’Ambrogio to 902 m at the abbey; DIN 33466). Authority page: Italia.it names the walk from Sant’Ambrogio (about an hour and a half). No overlap with any ORMA walk (the nearest, the Gir dla Seja at Villar Dora, ends 2.9 km away). Shade 73% on OSM woods. Top about 900 m, south-facing: the snow estimate decides the months.',
    startLabel: 'The parish church of Sant’Ambrogio di Torino, where CAI path 502 starts',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Sant’Ambrogio di Torino, in the lower Susa Valley, by the parish church; the village has a railway station on the Turin–Susa line. The red and white CAI signs for path 502 lead up Via Pirchiriano behind the church.',
      sequence: 'Follow the CAI 502 signs up through the last houses of the old village to the start of the mule track. The old cobbled mule track climbs in tight bends through oak and chestnut woods, past the stone crosses of the Via Crucis, numbered I to XIV, a wayside shrine to San Michele, a few fountains and nature-trail boards. Above the woods it reaches the hamlet of San Pietro and the Fonte Sant’Anna, then climbs the last stretch past the Piazzale della Croce Nera to the Sacra di San Michele on the top of Monte Pirchiriano. Come back the same way.',
      switches: 'CAI 502 signs up Via Pirchiriano behind the church; the cobbled mule track and the Via Crucis crosses I to XIV; the San Michele wayside shrine; the hamlet of San Pietro and the Fonte Sant’Anna; the Piazzale della Croce Nera; the Sacra di San Michele; back the same way.',
    },
    routeNumbers: 'Follow the red and white signs for CAI path 502 from Sant’Ambrogio di Torino up the old mule track to the Sacra di San Michele, as the CAI numbers the path, and come back the same way.',
    shapeNote: 'CAI path 502 runs one way, from Sant’Ambrogio di Torino to the Sacra di San Michele (3.1 km). ORMA walks it there and back on the same path: 6.2 km with 532 m of climb, about 3 h 35, the length, climb and time measured by ORMA.',
    elevationText: 'CAI path 502 one way: 3.1 km from Sant’Ambrogio di Torino (about 370 m) to the Sacra di San Michele (about 900 m), grade E. There and back on the same path: 6.2 km with 532 m of climb in all, about 3 h 35, measured by ORMA (EU-DEM 25 m, DIN 33466).',
    photo: {
      ...BYSA4, ...img('sant-ambrogio-sacra-di-san-michele.jpg'),
      file: 'Sacra di San Michele, panorama 01.jpg',
      creator: 'Mongolo1984',
      date: '18 August 2021',
      distance: 34,
      credit: 'The Sacra di San Michele above the woods, where the walk turns back (photo of the abbey, a named point on the line)',
      alt: 'A tall stone abbey with towers and arched windows rises above a steep slope of dense green woods, with leafy branches in the foreground under a pale sky',
    },
    shade: 73,
    heat: 'moderate',
    hazards: [
      'About 1.8 km of the climb is the old cobbled mule track (T2), steep and slippery when wet: sure feet needed, and watch your dog’s paws on the stones',
      'The last stretch by San Pietro and the Piazzale della Croce Nera is busy with visitors on fine weekends: keep your dog close',
      'Check at the entrance before you take your dog into the abbey itself: the walk ends outside it',
    ],
    terrainType: 'Cobbled mule track and woodland path',
    shadeDesc: 'Mostly shaded in oak and chestnut woods on the mule track; open in the village, at San Pietro and around the abbey.',
    terrainDesc: 'The old way of the pilgrims to the Sacra di San Michele, the abbey on the rocky top of Monte Pirchiriano that guards the mouth of the Susa Valley: a cobbled mule track that climbs in tight bends from Sant’Ambrogio through oak and chestnut woods, past the fourteen stone crosses of the Via Crucis and nature-trail boards, to the hamlet of San Pietro and the abbey, with wide views over the valley and the Avigliana lakes.',
    waterDesc: 'OSM maps several fountains on the way: on the mule track, at San Pietro, the Fonte Sant’Anna and by the abbey. Bring a bowl for your dog.',
    dogNotes: `Sant’Ambrogio di Torino ${NATIONAL_DOGS}`,
    tips: 'Start in Sant’Ambrogio di Torino, which has a railway station: 3.1 km and about 530 m up to the Sacra di San Michele, then the same way back, about 3 h 35 in all, measured by ORMA. The mule track is shaded, so it suits warm days; in winter it is usually free of snow.',
    desc: 'CAI path 502, the cobbled mule track of the Via Crucis, from Sant’Ambrogio di Torino through the woods of Monte Pirchiriano to the Sacra di San Michele: 6.2 km there and back with 532 m of climb, about 3 h 35.',
    sources: [NATIONAL('the Comune di Sant’Ambrogio di Torino'), NO_PARK],
    links: [NATIONAL_LINK, CSI_LINK],
    line: { guidefile: 'piemonte-cai-1/cai-9287695.gpx', km: 6.2, ascent: 532, time: '3:35' },
    itName: 'La vecchia mulattiera da Sant’Ambrogio alla Sacra di San Michele',
    it: {
      gloss: 'il sentiero CAI 502, la mulattiera selciata della Via Crucis, da Sant’Ambrogio di Torino su per i boschi di querce e castagni del Monte Pirchiriano e la frazione San Pietro fino alla Sacra di San Michele, e ritorno per la stessa via',
      desc: 'Il sentiero CAI 502, la mulattiera selciata della Via Crucis, da Sant’Ambrogio di Torino nei boschi del Monte Pirchiriano fino alla Sacra di San Michele: 6,2 km andata e ritorno con 532 m di dislivello, circa 3 h 35.',
      tips: 'Parti da Sant’Ambrogio di Torino, che ha la stazione ferroviaria: 3,1 km e circa 530 m di salita fino alla Sacra di San Michele, poi ritorno per la stessa via, circa 3 h 35 in tutto, misurate da ORMA. La mulattiera è all’ombra, quindi va bene nelle giornate calde; d’inverno di solito è libera dalla neve.',
      terrainType: 'Mulattiera selciata e sentiero nel bosco',
      shadeDesc: 'Per lo più all’ombra nei boschi di querce e castagni lungo la mulattiera; scoperto in paese, a San Pietro e intorno all’abbazia.',
      terrainDesc: 'L’antica via dei pellegrini verso la Sacra di San Michele, l’abbazia sulla cima rocciosa del Monte Pirchiriano che sorveglia l’imbocco della Val di Susa: una mulattiera selciata che sale a tornanti stretti da Sant’Ambrogio tra boschi di querce e castagni, oltre le quattordici croci in pietra della Via Crucis e i pannelli del sentiero natura, fino alla frazione San Pietro e all’abbazia, con ampie viste sulla valle e sui laghi di Avigliana.',
      waterDesc: 'OSM segna diverse fontane lungo il percorso: sulla mulattiera, a San Pietro, la Fonte Sant’Anna e vicino all’abbazia. Porta una ciotola per il cane.',
      dogNotes: `Sant’Ambrogio di Torino ${NATIONAL_DOGS_IT}`,
      startLabel: 'La chiesa parrocchiale di Sant’Ambrogio di Torino, dove parte il sentiero CAI 502',
      alt: 'Un’alta abbazia in pietra con torri e finestre ad arco si erge sopra un ripido pendio di fitti boschi verdi, con rami frondosi in primo piano sotto un cielo chiaro',
      credit: 'La Sacra di San Michele sopra i boschi, dove la camminata torna indietro (foto dell’abbazia, un punto con nome sul percorso)',
      start: 'Parti da Sant’Ambrogio di Torino, nella bassa Val di Susa, presso la chiesa parrocchiale; il paese ha la stazione sulla linea Torino–Susa. I segnavia bianco-rossi del sentiero CAI 502 salgono per Via Pirchiriano dietro la chiesa.',
      sequence: 'Segui i segnavia CAI 502 tra le ultime case del vecchio borgo fino all’inizio della mulattiera. L’antica mulattiera selciata sale a tornanti stretti tra boschi di querce e castagni, oltre le croci in pietra della Via Crucis, numerate da I a XIV, un pilone dedicato a San Michele, alcune fontane e i pannelli del sentiero natura. Uscita dal bosco raggiunge la frazione San Pietro e la Fonte Sant’Anna, poi sale l’ultimo tratto oltre il Piazzale della Croce Nera fino alla Sacra di San Michele in cima al Monte Pirchiriano. Torna per la stessa via.',
      switches: 'Segnavia CAI 502 su per Via Pirchiriano dietro la chiesa; la mulattiera selciata e le croci della Via Crucis da I a XIV; il pilone di San Michele; la frazione San Pietro e la Fonte Sant’Anna; il Piazzale della Croce Nera; la Sacra di San Michele; ritorno per la stessa via.',
      hazards: [
        'Circa 1,8 km della salita sono sulla vecchia mulattiera selciata (T2), ripida e scivolosa quando è bagnata: serve passo sicuro, e fai attenzione alle zampe del cane sulle pietre',
        'L’ultimo tratto da San Pietro e dal Piazzale della Croce Nera è affollato di visitatori nei fine settimana di bel tempo: tieni il cane vicino',
        'Chiedi all’ingresso prima di portare il cane dentro l’abbazia: la camminata finisce all’esterno',
      ],
      more: { 'Sant’Ambrogio di Torino': 'Sant’Ambrogio di Torino', 'Sant’Ambrogio': 'Sant’Ambrogio', 'Sacra di San Michele': 'Sacra di San Michele', 'Monte Pirchiriano': 'Monte Pirchiriano', 'San Pietro': 'San Pietro', 'Fonte Sant’Anna': 'Fonte Sant’Anna', 'Piazzale della Croce Nera': 'Piazzale della Croce Nera', 'Via Pirchiriano': 'Via Pirchiriano', 'Via Crucis': 'Via Crucis', 'San Michele': 'San Michele', 'Avigliana': 'Avigliana' },
    },
  },
];

for (const walk of walks) {
  walk.links = [...walk.links, { label: `OpenStreetMap hiking route ${walk.code} (relation ${walk.rel}), the CAI path’s waymarked line`, url: REL(walk.rel) }];
}

module.exports = {
  batch: 'Piedmont CAI batch 1 (CAI waymarked paths in the Turin valleys, OSM waymarked routes)',
  at: '2026-12-08T20:00:00.000Z',
  source: {
    portal: 'the CAI waymarked path network (OpenStreetMap waymarked routes)',
    publisher: 'Club Alpino Italiano (CAI), waymarked path network of the Regione Piemonte’s Rete del Patrimonio Escursionistico, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI)',
    authority: 'Club Alpino Italiano (CAI), which keeps and waymarks the path',
    tag: 'CAI waymarked path',
    name: 'CAI waymarked paths',
    oneWayNote: 'and no register gives a length, climb or time for the path, so they are measured by ORMA (EU-DEM 25 m, DIN 33466) on the line',
    pageLabel: w => w.pageLabelText,
    guideLabel: w => `OpenStreetMap hiking route ${w.code} (relation ${w.rel}), the CAI path’s waymarked line`,
    linkLabel: w => `CAI path ${w.code}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Piedmont, CAI waymarked paths batch 1',
  },
  countNote: 'with a Piedmont walk on a CAI waymarked path: the old mule track from Sant’Ambrogio di Torino to the Sacra di San Michele.',
  walks,
};

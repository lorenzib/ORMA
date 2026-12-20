'use strict';
// Provence batch 15 (provence-15), part 1: Méditerranée Porte des Maures tourist office walk pages on ot-lelavandou.fr (19 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const PATOU = ['Sheep graze here, guarded by large protection dogs (patous): keep your dog on a short lead, walk round the flock calmly and don’t stop to look',
               'Qui pascolano pecore sorvegliate da grandi cani da guardiania (patou): tieni il cane al guinzaglio corto, aggira il gregge con calma e non fermarti a guardare'];

const NO_WATER = 'No water point is given by the tourist office on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ufficio del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const LAV_SRC = title => `Méditerranée Porte des Maures tourist office, walk page «${title}» on ot-lelavandou.fr: route, figures, directions and GPX (Apidae)`;
const LAV_LINKS = (title, url) => [{ label: `Méditerranée Porte des Maures: ${title}`, url }];

const TOURNELS_TITLE = 'Les Tournels';
const TOURNELS_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/les-tournels/';
const CHRISTINE_TITLE = 'Sainte Christine';
const CHRISTINE_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/sainte-christine/';
const BIGUE_TITLE = 'Col de la Bigue – L’Allamande';
const BIGUE_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/col-de-la-bigue-lallamande/';
const SALINS_TITLE = 'Sentier du littoral : Plage Miramar / Les salins d’Hyères';
const SALINS_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/sentier-du-littoral-plage-miramar-les-salins-dhyeres/';
const BARGEAN_TITLE = 'Sentier de Bargean';
const BARGEAN_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/sentier-de-bargean/';

module.exports = [
  // ───────────────────────── Les Tournels, Cuers (loop)
  {
    id: 'provence-les-tournels-cuers',
    key: 'lav-les-tournels',
    name: 'Les Tournels loop below the Barres de Cuers from Cuers cemetery',
    slug: 'les-tournels-loop-below-the-barres-de-cuers-from-cuers-cemetery',
    itName: 'Anello dei Tournels sotto le Barres de Cuers dal cimitero di Cuers',
    gloss: 'a loop from Cuers cemetery under the Aqueduc des Cinq-Ponts and up a zigzag track to the Pérussier crossing below the Barres de Cuers, then down the Vallon du Réal and back on the rural lanes',
    pageName: TOURNELS_TITLE,
    page: TOURNELS_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : parking du cimetière de Cuers · Boucle · Distance : 10,1 km · Dénivelé : 279 m · Durée : 3 h 40',
    area: 'Cimetière de Cuers – Aqueduc des Cinq-Ponts – croisement du Pérussier – carrefour de la citerne – Vallon du Réal (Cuers)',
    km1: 10.1,
    distance: 10.1,
    elevation: 279,
    hours: '3.67',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX), walking and mountain-bike loop: from the free car park at Cuers cemetery along the route de Valcros under the Aqueduc des Cinq-Ponts, right on the chemin de Saint-Eutrope and right again on the chemin Les Regagnades, then up the zigzags of the “grand chemin” to the Pérussier crossing (view of the Barres de Cuers), on to the water-tank crossroads, down the Vallon du Réal and back by the CR de Belgentier and the CR des Veys. The page gives 10.1 km, 279 m and 3 h 40 on foot (1 h 30 by bike); measured on the board’s GPX 10.06 km and 274 m, so the page’s figures are used. No colour grade; ORMA level from the ground: moderate, one steady climb on a wide track. Commune: Cuers (Var). Roads, as the page gives them: the route de Valcros at the start, the chemin de Saint-Eutrope and chemin Les Regagnades before the climb, and at the end the CR de Belgentier and “la route CR des Veys” back to the start; no D-road is named and the page lists the surface as “Terre” only. On the GPX the straight stretches near Cuers (about the first 1.5 km and the last 2.5–3 km) look like lanes: under half the walk, but not checked against road data. Hill walk on the slopes below the Barres de Cuers with views over the plain and the Maures; high point 426 m. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The free car park at Cuers cemetery (Cuers), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the free car park at the cemetery of Cuers.',
      sequence: 'From the car park, turn left onto the route de Valcros and walk under the arches of the Aqueduc des Cinq-Ponts. Then turn right onto the chemin de Saint-Eutrope, and right again onto the chemin Les Regagnades. Keep climbing on the wide track as it zigzags up the hillside. At the Pérussier crossing, turn right: from here you look across to the cliffs of the Barres de Cuers. Carry on to the crossroads with the water tank. In front of the tank, take the small path on the right and go down into the Vallon du Réal. At the fork, take the left-hand way, the CR de Belgentier, and carry on along the CR des Veys back to the cemetery car park.',
      switches: 'Left on the route de Valcros under the aqueduct; right on the chemin de Saint-Eutrope; right on the chemin Les Regagnades; up the zigzag track; right at the Pérussier crossing; on to the water-tank crossroads; right on the small path down the Vallon du Réal; left at the fork on the CR de Belgentier; along the CR des Veys back to the car park.'
    },
    routeNumbers: 'From the cemetery car park in Cuers, go along the route de Valcros under the aqueduct, then up the chemin Les Regagnades and the zigzag track to the Pérussier crossing, on to the water tank, down the Vallon du Réal and back by the CR de Belgentier and CR des Veys, following the waymarks as the tourist office describes it.',
    shapeNote: 'A loop up the slopes below the Barres de Cuers and back down the Vallon du Réal, as the board publishes it (10.1 km, 279 m, 3 h 40).',
    elevationText: 'Official 10.1 km loop, 279 m of climb, 3 h 40 on foot, between 152 m and 426 m (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 10.06 km and 274 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the wide track above Cuers at the Pérussier crossing, with the limestone cliffs of the Barres de Cuers behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The first and last stretches near Cuers are on the route de Valcros and rural lanes: keep your dog on a short lead and on the edge where cars pass',
      'The loop is also a mountain-bike route: keep your dog close on the descents, where bikes come down fast',
      HEAT[0]
    ],
    terrainType: 'Rural lanes, then a wide track and paths',
    shadeDesc: 'The page asks walkers to bring sun cream and water; expect little shade on the climb.',
    terrainDesc: 'From the edge of Cuers the walk passes under the old Aqueduc des Cinq-Ponts and climbs on a wide track in zigzags up the hills below the Barres de Cuers, a line of limestone cliffs, with views over the plain and the Maures hills. A small path then drops into the Vallon du Réal and rural lanes lead back to the town.',
    waterDesc: NO_WATER,
    dogNotes: 'A steady climb on a wide track with long views; near Cuers at the start and end keep your dog on a lead on the lanes.',
    tips: 'Park free at Cuers cemetery: 10.1 km, 279 m of climb, 3 h 40 as the tourist office lists. Best from autumn to spring; in summer go early and check the fire map.',
    desc: 'A loop from Cuers cemetery under the Aqueduc des Cinq-Ponts and up a zigzag track to views of the Barres de Cuers, back down the Vallon du Réal: 10.1 km, 3 h 40 as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(TOURNELS_TITLE)],
    links: LAV_LINKS(TOURNELS_TITLE, TOURNELS_URL),
    line: { guidefile: 'provence-15/lav-les-tournels.gpx', km: 10.06, ascent: 279, time: '3:40' },
    it: {
      gloss: 'un anello dal cimitero di Cuers sotto l’Aqueduc des Cinq-Ponts e su per una pista a tornanti fino all’incrocio del Pérussier sotto le Barres de Cuers, poi giù per il Vallon du Réal e ritorno sulle strade rurali',
      desc: 'Un anello dal cimitero di Cuers sotto l’Aqueduc des Cinq-Ponts e su per una pista a tornanti con vista sulle Barres de Cuers, ritorno giù per il Vallon du Réal: 10,1 km, 3 h 40 come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia gratis al cimitero di Cuers: 10,1 km, 279 m di dislivello, 3 h 40 come indica l’ufficio del turismo. Meglio dall’autunno alla primavera; d’estate parti presto e controlla la mappa del rischio incendi.',
      terrainType: 'Strade rurali, poi una pista larga e sentieri',
      shadeDesc: 'La pagina consiglia crema solare e acqua; in salita c’è poca ombra.',
      terrainDesc: 'Dal margine di Cuers il percorso passa sotto il vecchio Aqueduc des Cinq-Ponts e sale a tornanti su una pista larga per le colline sotto le Barres de Cuers, una fila di falesie calcaree, con vista sulla pianura e sui rilievi dei Maures. Un piccolo sentiero scende poi nel Vallon du Réal e strade rurali riportano in paese.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una salita regolare su una pista larga con ampie vedute; vicino a Cuers, all’inizio e alla fine, tieni il cane al guinzaglio sulle strade.',
      startLabel: 'Il parcheggio gratuito del cimitero di Cuers (Cuers), la partenza ufficiale',
      start: 'Parti dal parcheggio gratuito del cimitero di Cuers.',
      sequence: 'Dal parcheggio gira a sinistra sulla route de Valcros e passa sotto gli archi dell’Aqueduc des Cinq-Ponts. Poi gira a destra sul chemin de Saint-Eutrope e di nuovo a destra sul chemin Les Regagnades. Continua a salire sulla pista larga che risale la collina a tornanti. All’incrocio del Pérussier gira a destra: da qui vedi le falesie delle Barres de Cuers. Prosegui fino all’incrocio con la cisterna. Davanti alla cisterna prendi il piccolo sentiero a destra e scendi nel Vallon du Réal. Al bivio prendi a sinistra il CR de Belgentier e continua sul CR des Veys fino al parcheggio del cimitero.',
      switches: 'A sinistra sulla route de Valcros sotto l’acquedotto; a destra sul chemin de Saint-Eutrope; a destra sul chemin Les Regagnades; su per la pista a tornanti; a destra all’incrocio del Pérussier; avanti fino all’incrocio della cisterna; a destra sul piccolo sentiero giù per il Vallon du Réal; a sinistra al bivio sul CR de Belgentier; lungo il CR des Veys fino al parcheggio.',
      hazards: [
        FIRE['83'][1],
        'Il primo e l’ultimo tratto vicino a Cuers sono sulla route de Valcros e su strade rurali: tieni il cane al guinzaglio corto e sul bordo dove passano le auto',
        'L’anello è anche un percorso per mountain bike: tieni il cane vicino nelle discese, dove le bici scendono veloci',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Sainte-Christine, Cuers (loop)
  {
    id: 'provence-sainte-christine-cuers',
    key: 'lav-sainte-christine',
    name: 'Sainte-Christine loop from the chapels car park, Cuers',
    slug: 'sainte-christine-loop-from-the-chapels-car-park-cuers',
    itName: 'Anello di Sainte-Christine dal parcheggio delle cappelle, Cuers',
    gloss: 'a short loop from the two Sainte-Christine chapels on the Cuers–Solliès-Pont boundary down through the garrigue to a shady woodland path and back up past an oratory',
    pageName: CHRISTINE_TITLE,
    page: CHRISTINE_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : parking en contrebas des chapelles Sainte-Christine · Boucle · Distance : 2,5 km · Dénivelé : 120 m',
    area: 'Chapelles Sainte-Christine – Le Verger – oratoire (Cuers, Solliès-Pont)',
    km1: 2.5,
    distance: 2.5,
    elevation: 120,
    hours: '0.75',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX): a family loop in the Espace naturel sensible de Sainte-Christine, from the car park below the two chapels that mark the boundary between Cuers and Solliès-Pont, west on a winding garrigue path towards “Le Verger”, right along a shady woodland path past a small ruin with picnic tables, across an area of rock slabs and on towards the oratory, along a track for a short way and back to the chapels by a path round the oratory. The page gives 2.5 km and 120 m up (101 m down) and no time; measured on the board’s GPX 2.49 km and 72 m (climbs on this coast read low), so the page’s km and climb are used with the measured time 0:45. The page offers two short cuts back to the car park along the way; they are only part of the loop, not a variant, and the full loop by the oratory is built. Yellow waymarks. No colour grade; ORMA level from the ground: easy, with a short descent the page calls steep in places. Communes: Cuers and Solliès-Pont (Var). Roads, as the page gives them: access by road from Solliès-Pont; the walk itself is on paths, with a short stretch of track before the oratory; no road walked. The page says flocks graze here and protection dogs may be present (patou line). Dogs: the page’s pastoral advice says “Tenez votre chien en laisse (si vous vous trouvez dans un endroit où leur présence est autorisée)”, so a lead line is given; no other dog rule found for the Espace naturel sensible. High point 299 m, garrigue and woods.',
    startLabel: 'The car park below the Sainte-Christine chapels (Cuers / Solliès-Pont), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park just below the two Sainte-Christine chapels. From Solliès-Pont, head towards Solliès-Toucas, turn right at the roundabout just after the bakery and follow the signs to Sainte-Christine as far as the natural area.',
      sequence: 'From the car park, go through the wooden barrier and take the path slightly to the left, heading west. A signpost marks the start: follow the direction “Le Verger”, 1,050 m away, on yellow waymarks. The path winds down through the garrigue; some parts of the descent are steep, so take care. At the bottom of the descent, turn right onto a cool, shady path through the woods. After 500 m you pass a small ruin with a few picnic tables. Carry on 100 m, past a path on the right that is a short cut back to the car park, and keep straight on for 300 m. In an area of rock slabs, take the path on your right; 20 m further, leave a second short cut on the right and keep straight on towards the oratory. At the end of this path you meet a track: turn left along it for 20 m, leave the path on the right and carry on along the track towards the oratory. 20 m before the barrier on the track, take the path on the right that goes round the oratory, where a signpost points back to the chapels. This path brings you back to the start.',
      switches: 'Through the wooden barrier, path slightly left heading west; signpost “Le Verger”, yellow waymarks; down through the garrigue (steep in places); right at the bottom on the woodland path; past the ruin with picnic tables; straight on past the first short cut; right at the rock slabs, then straight on towards the oratory; left on the track for 20 m, then straight on along it; right 20 m before the barrier round the oratory; signpost back to the chapels.'
    },
    routeNumbers: 'From the car park below the Sainte-Christine chapels, go west on the yellow-waymarked path towards “Le Verger”, down through the garrigue, then right along the woodland path, on to the oratory and back to the chapels, as the tourist office describes it.',
    shapeNote: 'A short loop down through the garrigue and back past the oratory, as the board publishes it (2.5 km, 120 m); the page gives no time, so the measured 0:45 is used.',
    elevationText: 'Official 2.5 km loop, 120 m of climb (101 m of descent), no time given, between 220 m and 299 m (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 2.49 km, 72 m, 0:45. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the two Sainte-Christine chapels on their hilltop with the path into the garrigue below, or the view over Solliès-Toucas',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      PATOU[0],
      'Parts of the descent through the garrigue are steep, as the page warns: wear good shoes and keep your dog close',
      HEAT[0]
    ],
    terrainType: 'Garrigue paths and a short stretch of track',
    shadeDesc: 'Open garrigue at the start; the page calls the woodland path at the bottom cool and shady.',
    terrainDesc: 'A family walk in the Sainte-Christine natural area, around the hill of the two chapels that mark the boundary between Cuers and Solliès-Pont. A winding path drops through the garrigue to a shady woodland path, past a small ruin with picnic tables and an area of rock slabs, then climbs back past an oratory, with a view over Solliès-Toucas and the hills around.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on a lead: the tourist office page asks walkers to keep their dog on a lead (“Tenez votre chien en laisse”) on these paths, where flocks graze. The picnic tables by the small ruin are a good place for a rest.',
    tips: 'Park below the Sainte-Christine chapels, reached from Solliès-Pont: 2.5 km, 120 m of climb as the tourist office lists, about 45 minutes. Good all year; in summer go early.',
    desc: 'A short loop from the Sainte-Christine chapels through the garrigue and a shady wood, past a small ruin and back by an oratory: 2.5 km, 120 m of climb as the Méditerranée Porte des Maures tourist office lists.',
    sources: [
      LAV_SRC(CHRISTINE_TITLE),
      'Méditerranée Porte des Maures tourist office, walk page «Sainte Christine», advice on flocks and protection dogs: “Tenez votre chien en laisse (si vous vous trouvez dans un endroit où leur présence est autorisée)”'
    ],
    links: LAV_LINKS(CHRISTINE_TITLE, CHRISTINE_URL),
    line: { guidefile: 'provence-15/lav-sainte-christine.gpx', km: 2.49, ascent: 120, time: '0:45' },
    sideTrips: [{ km: 1.42, note: 'the short there-and-back to the oratory' }],
    it: {
      gloss: 'un breve anello dalle due cappelle di Sainte-Christine, al confine tra Cuers e Solliès-Pont, giù nella gariga fino a un sentiero ombreggiato nel bosco e ritorno in salita oltre un oratorio',
      desc: 'Un breve anello dalle cappelle di Sainte-Christine nella gariga e in un bosco ombreggiato, oltre un piccolo rudere e ritorno vicino a un oratorio: 2,5 km, 120 m di dislivello come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia sotto le cappelle di Sainte-Christine, raggiungibili da Solliès-Pont: 2,5 km, 120 m di dislivello come indica l’ufficio del turismo, circa 45 minuti. Va bene tutto l’anno; d’estate parti presto.',
      terrainType: 'Sentieri nella gariga e un breve tratto di pista',
      shadeDesc: 'Gariga aperta all’inizio; la pagina descrive il sentiero nel bosco in basso come fresco e ombreggiato.',
      terrainDesc: 'Un percorso per famiglie nell’area naturale di Sainte-Christine, intorno alla collina delle due cappelle che segnano il confine tra Cuers e Solliès-Pont. Un sentiero tortuoso scende nella gariga fino a un sentiero ombreggiato nel bosco, oltre un piccolo rudere con tavoli da picnic e una zona di lastroni di roccia, poi risale vicino a un oratorio, con vista su Solliès-Toucas e sulle colline intorno.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane al guinzaglio: la pagina dell’ufficio del turismo chiede di tenere il cane al guinzaglio (“Tenez votre chien en laisse”) su questi sentieri, dove pascolano le greggi. I tavoli da picnic vicino al piccolo rudere sono un buon posto per una sosta.',
      startLabel: 'Il parcheggio sotto le cappelle di Sainte-Christine (Cuers / Solliès-Pont), la partenza ufficiale',
      start: 'Parti dal parcheggio appena sotto le due cappelle di Sainte-Christine. Da Solliès-Pont vai verso Solliès-Toucas, alla rotonda subito dopo la panetteria gira a destra e segui le indicazioni per Sainte-Christine fino all’area naturale.',
      sequence: 'Dal parcheggio passa la barriera di legno e prendi il sentiero leggermente a sinistra, verso ovest. Una palina segna la partenza: segui la direzione «Le Verger», a 1.050 m, con i segni gialli. Il sentiero scende tortuoso nella gariga; alcuni tratti della discesa sono ripidi, quindi fai attenzione. In fondo alla discesa gira a destra su un sentiero fresco e ombreggiato nel bosco. Dopo 500 m passi un piccolo rudere con qualche tavolo da picnic. Continua per 100 m, oltre un sentiero a destra che è una scorciatoia per il parcheggio, e prosegui dritto per 300 m. In una zona di lastroni di roccia prendi il sentiero a destra; 20 m dopo lascia una seconda scorciatoia a destra e prosegui dritto verso l’oratorio. Alla fine di questo sentiero incontri una pista: gira a sinistra per 20 m, lascia il sentiero a destra e continua sulla pista verso l’oratorio. 20 m prima della sbarra sulla pista prendi il sentiero a destra che gira intorno all’oratorio, dove una palina indica il ritorno alle cappelle. Questo sentiero ti riporta alla partenza.',
      switches: 'Oltre la barriera di legno, sentiero leggermente a sinistra verso ovest; palina «Le Verger», segni gialli; giù nella gariga (ripido in alcuni tratti); a destra in fondo sul sentiero nel bosco; oltre il rudere con i tavoli da picnic; dritto oltre la prima scorciatoia; a destra ai lastroni di roccia, poi dritto verso l’oratorio; a sinistra sulla pista per 20 m, poi dritto lungo la pista; a destra 20 m prima della sbarra intorno all’oratorio; palina per le cappelle.',
      hazards: [
        FIRE['83'][1],
        PATOU[1],
        'Alcuni tratti della discesa nella gariga sono ripidi, come avverte la pagina: metti scarpe adatte e tieni il cane vicino',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Col de la Bigue – L'Allamande, Cuers (loop)
  {
    id: 'provence-col-de-la-bigue-allamande-cuers',
    key: 'lav-col-de-la-bigue-lallamande',
    name: 'Barres de Cuers and L’Allamande loop from the Col de la Bigue',
    slug: 'barres-de-cuers-and-lallamande-loop-from-the-col-de-la-bigue',
    itName: 'Anello delle Barres de Cuers e de L’Allamande dal Col de la Bigue',
    gloss: 'a loop from the Col de la Bigue up onto the limestone cliffs of the Barres de Cuers, along the crest and down gently towards L’Allamande',
    pageName: BIGUE_TITLE,
    page: BIGUE_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : parking du Col de la Bigue · Boucle · Distance : 8,3 km · Dénivelé : 437 m · Durée : 3 h 35',
    area: 'Col de la Bigue – Barres de Cuers – L’Allamande (Cuers)',
    km1: 8.3,
    distance: 8.3,
    elevation: 437,
    hours: '3.58',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX), walking and mountain-bike loop: from the car park at the Col de la Bigue up onto the Barres de Cuers, a line of limestone cliffs, along the crests and then a gradual descent towards L’Allamande and back round to the col. The page has no step-by-step list; the directions are built from the landmarks it names in order along the line, and the line is the board’s GPX. The page gives 8.3 km, 437 m and 3 h 35 on foot (1 h 45 by bike); measured on the board’s GPX 8.29 km and 397 m, so the page’s figures are used. Waymarked (“BALISE”), no colour named. No colour grade; ORMA level from the ground: moderate, one climb of about 400 m on earth paths. Commune: Cuers (Var). Roads, as the page gives them: none named; the surface is listed as “Terre”. The page names nothing hands-on, aerial or exposed; the path runs along the top of the cliffs. Hill walk with a 360° view over the Haut-Var, the Maures, Hyères and the Îles d’Or; forest shade mixed with maquis and garrigue; high point 686 m. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The car park at the Col de la Bigue (Cuers), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the Col de la Bigue, above Cuers.',
      sequence: 'From the car park at the Col de la Bigue, follow the waymarked path up towards the Barres de Cuers, the long line of limestone cliffs above the plain of Cuers. Once on the crests, walk along the top, with a view all round over the Haut-Var, the Maures hills, Hyères and the Îles d’Or. The loop then goes down gradually towards L’Allamande, through forest, maquis and garrigue, and comes back round to the Col de la Bigue car park.',
      switches: 'Col de la Bigue car park; up to the Barres de Cuers; along the crests; gentle descent towards L’Allamande; back round to the col.'
    },
    routeNumbers: 'From the car park at the Col de la Bigue, follow the waymarks up onto the Barres de Cuers, then along the crests and down gently towards L’Allamande before looping back to the col, as the tourist office describes it.',
    shapeNote: 'A loop up onto the crest of the Barres de Cuers and down towards L’Allamande, as the board publishes it (8.3 km, 437 m, 3 h 35).',
    elevationText: 'Official 8.3 km loop, 437 m of climb, 3 h 35 on foot, between 326 m and 686 m (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 8.29 km and 397 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the path along the top of the Barres de Cuers with the plain of Cuers and the Maures below',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'Along the crest the path runs near the top of the Barres de Cuers cliffs: keep your dog close and away from the edge',
      'The loop is also a mountain-bike route: keep your dog close on the descent, where bikes come down fast',
      HEAT[0]
    ],
    terrainType: 'Earth paths on a limestone crest',
    shadeDesc: 'Forest shade in places, mixed with open maquis and garrigue; the crest is in full sun.',
    terrainDesc: 'From the Col de la Bigue the path climbs onto the Barres de Cuers, an impressive line of limestone cliffs above the plain of Cuers, with a view all round over the Haut-Var, the Maures, Hyères and the Îles d’Or. The way back goes down gently towards L’Allamande through Mediterranean forest, maquis and garrigue.',
    waterDesc: NO_WATER,
    dogNotes: 'A proper hill walk with one long climb; on the crest keep your dog close, as the path runs above the cliffs.',
    tips: 'Park at the Col de la Bigue: 8.3 km, 437 m of climb, 3 h 35 as the tourist office lists. Best from autumn to spring, on a clear day for the view to the islands; bring sun cream and water, as the page advises.',
    desc: 'A loop from the Col de la Bigue up onto the limestone crest of the Barres de Cuers, with views to Hyères and the Îles d’Or, and down towards L’Allamande: 8.3 km, 3 h 35 as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(BIGUE_TITLE)],
    links: LAV_LINKS(BIGUE_TITLE, BIGUE_URL),
    line: { guidefile: 'provence-15/lav-col-de-la-bigue-lallamande.gpx', km: 8.29, ascent: 437, time: '3:35' },
    it: {
      gloss: 'un anello dal Col de la Bigue su fino alle falesie calcaree delle Barres de Cuers, lungo la cresta e giù dolcemente verso L’Allamande',
      desc: 'Un anello dal Col de la Bigue sulla cresta calcarea delle Barres de Cuers, con vista su Hyères e sulle Îles d’Or, e giù verso L’Allamande: 8,3 km, 3 h 35 come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia al Col de la Bigue: 8,3 km, 437 m di dislivello, 3 h 35 come indica l’ufficio del turismo. Meglio dall’autunno alla primavera, in una giornata limpida per la vista sulle isole; porta crema solare e acqua, come consiglia la pagina.',
      terrainType: 'Sentieri di terra su una cresta calcarea',
      shadeDesc: 'Ombra del bosco a tratti, alternata a macchia e gariga aperte; la cresta è in pieno sole.',
      terrainDesc: 'Dal Col de la Bigue il sentiero sale sulle Barres de Cuers, un’imponente fila di falesie calcaree sopra la pianura di Cuers, con vista a 360° sull’Haut-Var, sui Maures, su Hyères e sulle Îles d’Or. Il ritorno scende dolcemente verso L’Allamande tra bosco mediterraneo, macchia e gariga.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una vera escursione in collina con una lunga salita; sulla cresta tieni il cane vicino, perché il sentiero corre sopra le falesie.',
      startLabel: 'Il parcheggio del Col de la Bigue (Cuers), la partenza ufficiale',
      start: 'Parti dal parcheggio del Col de la Bigue, sopra Cuers.',
      sequence: 'Dal parcheggio del Col de la Bigue segui il sentiero segnato che sale verso le Barres de Cuers, la lunga fila di falesie calcaree sopra la pianura di Cuers. Arrivato sulla cresta, cammina lungo la sommità, con vista tutto intorno sull’Haut-Var, sui rilievi dei Maures, su Hyères e sulle Îles d’Or. L’anello scende poi dolcemente verso L’Allamande, tra bosco, macchia e gariga, e torna al parcheggio del Col de la Bigue.',
      switches: 'Parcheggio del Col de la Bigue; su fino alle Barres de Cuers; lungo la cresta; discesa dolce verso L’Allamande; ritorno al colle.',
      hazards: [
        FIRE['83'][1],
        'Lungo la cresta il sentiero passa vicino al bordo delle falesie delle Barres de Cuers: tieni il cane vicino e lontano dal bordo',
        'L’anello è anche un percorso per mountain bike: tieni il cane vicino in discesa, dove le bici scendono veloci',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Sentier du littoral Miramar – Vieux Salins, La Londe-les-Maures (there and back)
  {
    id: 'provence-sentier-littoral-miramar-vieux-salins',
    key: 'lav-sentier-du-littoral-plage-miramar-les-salins-dhyeres',
    name: 'Coast path from Plage Miramar along the Vieux Salins d’Hyères, La Londe-les-Maures',
    slug: 'coast-path-from-plage-miramar-along-the-vieux-salins-dhyeres-la-londe-les-maures',
    itName: 'Sentiero del litorale dalla Plage Miramar lungo i Vieux Salins d’Hyères, La Londe-les-Maures',
    gloss: 'a flat there-and-back on the yellow-waymarked coast path from the west end of Plage Miramar along the protected Vieux Salins d’Hyères, with views of Porquerolles and Port-Cros',
    pageName: SALINS_TITLE,
    page: SALINS_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : extrémité ouest de la plage Miramar · Aller-retour · Distance : 7,0 km · Durée : 2 h',
    area: 'Plage Miramar – Espace naturel des Vieux Salins d’Hyères (La Londe-les-Maures)',
    km1: 7,
    distance: 7,
    elevation: 0,
    hours: '2',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX, a Cirkwi circuit): an easy coast path from the west end of Plage Miramar, on yellow waymarks, along the edge of the protected Espace naturel des Vieux Salins d’Hyères, a refuge for water birds, with views of Porquerolles and Port-Cros; back the same way. The page gives 7.0 km and 2 h for the “Aller retour” and no climb, so its km is the round trip. The board’s GPX draws the way out only (3.50 km); the walk is built as a there-and-back on the same path, measured 6.99 km and flat, within the tolerances, so the page’s km and time are used. No colour grade; ORMA level from the ground: easy and flat. Commune: La Londe-les-Maures (Var). Roads, as the page gives them: none; the surface is listed as earth and sand (“Terre, Sable”, fit for all-terrain buggies) and the path is closed to bikes; a natural seaside path, not a promenade or street. Parking: parking Baie des Isles. Port-Cros national park partner zone (aire d’adhésion): no park rules. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The west end of Plage Miramar, parking Baie des Isles (La Londe-les-Maures), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Park at the Baie des Isles car park and walk to the west end of Plage Miramar, where the path starts.',
      sequence: 'From the west end of Plage Miramar, follow the yellow waymarks along the coast path. It runs on earth and sand along the edge of the protected Vieux Salins d’Hyères, where you may see flamingos, stilts, terns and other migrating birds among the samphire, with Porquerolles and Port-Cros offshore. Walk as far as the drawn line goes, about 3.5 km, then come back to Plage Miramar the same way.',
      switches: 'West end of Plage Miramar; yellow waymarks along the coast; along the edge of the Vieux Salins for about 3.5 km; back the same way.'
    },
    routeNumbers: 'From the west end of Plage Miramar, follow the yellow waymarks west along the coast path beside the Vieux Salins d’Hyères for about 3.5 km and then back the same way, as the tourist office describes it.',
    shapeNote: 'A flat there-and-back on the same coast path along the Vieux Salins d’Hyères, as the board publishes it (7.0 km, 2 h); the board’s GPX draws the way out only.',
    elevationText: 'Official 7.0 km there and back, 2 h, no climb given, at sea level (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). The board’s GPX draws the way out only (3.50 km); measured as a there-and-back on the same path: 6.99 km, flat. The stored line follows the board’s own GPX out and back.',
    photo: null,
    photoWanted: 'the coast path beside the Vieux Salins d’Hyères, with the salt ponds or flamingos on one side and Porquerolles across the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The path skirts a protected refuge for water birds: keep your dog on a lead and out of the salt ponds and the reed beds',
      'There is no shade on this seaside path: in summer walk early in the morning, carry plenty of water for your dog and keep it off hot sand'
    ],
    terrainType: 'Flat earth and sand coast path',
    shadeDesc: 'No shade: an open seaside path.',
    terrainDesc: 'A flat path of earth and sand runs along the coast beside the Vieux Salins d’Hyères, old salt pans that are now a protected natural area where flamingos, stilts, terns and other migrating birds stop among the samphire. Out to sea you look across to the islands of Porquerolles and Port-Cros.',
    waterDesc: NO_WATER,
    dogNotes: 'An easy, flat walk by the sea; keep your dog close beside the salt pans, where water birds feed and nest.',
    tips: 'Park at the Baie des Isles car park and start at the west end of Plage Miramar: 7.0 km there and back, 2 h as the tourist office lists. Best from autumn to spring, when the beach is quiet and the birds are many; bikes are not allowed on the path.',
    desc: 'A flat there-and-back on the coast path from Plage Miramar along the Vieux Salins d’Hyères, with flamingos in the salt pans and views of Porquerolles: 7.0 km, 2 h as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(SALINS_TITLE)],
    links: LAV_LINKS(SALINS_TITLE, SALINS_URL),
    line: { guidefile: 'provence-15/lav-sentier-du-littoral-plage-miramar-les-salins-dhyeres.gpx', km: 6.99, ascent: 0, time: '2:00', thereAndBack: true },
    it: {
      gloss: 'un percorso pianeggiante di andata e ritorno sul sentiero del litorale con segni gialli, dall’estremità ovest della Plage Miramar lungo i Vieux Salins d’Hyères protetti, con vista su Porquerolles e Port-Cros',
      desc: 'Un percorso pianeggiante di andata e ritorno sul sentiero del litorale dalla Plage Miramar lungo i Vieux Salins d’Hyères, con i fenicotteri nelle saline e vista su Porquerolles: 7,0 km, 2 h come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia al parcheggio Baie des Isles e parti dall’estremità ovest della Plage Miramar: 7,0 km andata e ritorno, 2 h come indica l’ufficio del turismo. Meglio dall’autunno alla primavera, quando la spiaggia è tranquilla e gli uccelli sono numerosi; le bici non sono ammesse sul sentiero.',
      terrainType: 'Sentiero costiero pianeggiante di terra e sabbia',
      shadeDesc: 'Nessuna ombra: un sentiero aperto in riva al mare.',
      terrainDesc: 'Un sentiero pianeggiante di terra e sabbia corre lungo la costa accanto ai Vieux Salins d’Hyères, antiche saline oggi area naturale protetta dove fenicotteri, cavalieri d’Italia, sterne e altri uccelli migratori sostano tra la salicornia. Verso il mare vedi le isole di Porquerolles e Port-Cros.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un percorso facile e piano in riva al mare; tieni il cane vicino accanto alle saline, dove gli uccelli acquatici si nutrono e nidificano.',
      startLabel: 'L’estremità ovest della Plage Miramar, parcheggio Baie des Isles (La Londe-les-Maures), la partenza ufficiale',
      start: 'Parcheggia al parcheggio Baie des Isles e raggiungi l’estremità ovest della Plage Miramar, dove parte il sentiero.',
      sequence: 'Dall’estremità ovest della Plage Miramar segui i segni gialli lungo il sentiero del litorale. Corre su terra e sabbia lungo il margine dei Vieux Salins d’Hyères protetti, dove puoi vedere fenicotteri, cavalieri d’Italia, sterne e altri uccelli migratori tra la salicornia, con Porquerolles e Port-Cros al largo. Cammina fin dove arriva la traccia, circa 3,5 km, poi torna alla Plage Miramar per la stessa strada.',
      switches: 'Estremità ovest della Plage Miramar; segni gialli lungo la costa; lungo il margine dei Vieux Salins per circa 3,5 km; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'Il sentiero costeggia un rifugio protetto per gli uccelli acquatici: tieni il cane al guinzaglio e fuori dalle saline e dai canneti',
        'Su questo sentiero in riva al mare non c’è ombra: d’estate cammina la mattina presto, porta molta acqua per il cane e tienilo lontano dalla sabbia rovente'
      ]
    }
  },

  // ───────────────────────── Sentier de Bargean, Bormes-les-Mimosas (there and back)
  {
    id: 'provence-sentier-de-bargean-bormes',
    key: 'lav-sentier-de-bargean',
    name: 'Sentier de Bargean from Les Caunes, Bormes-les-Mimosas',
    slug: 'sentier-de-bargean-from-les-caunes-bormes-les-mimosas',
    itName: 'Sentier de Bargean da Les Caunes, Bormes-les-Mimosas',
    gloss: 'a short, easy there-and-back on an accessible path from the picnic area at Les Caunes, 3 km from the Col de Gratteloup in the Maures',
    pageName: BARGEAN_TITLE,
    page: BARGEAN_URL,
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : lieu-dit « Les Caunes » · Aller-retour · Distance : 1,0 km',
    area: 'Les Caunes – Sentier de Bargean (Bormes-les-Mimosas)',
    km1: 1,
    distance: 2,
    elevation: 12,
    hours: '0.5',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX): a short path for people with reduced mobility (“accessible aux personnes à mobilité réduite”) starting at the place called Les Caunes, 3 km from the Col de Gratteloup, on the right of the road, with two disabled parking bays 80 m from the road edge and a picnic area with three tables. The page gives 1.0 km (“environ 1km (800 mètres)”), the length of the path one way, and no time or climb; the board’s GPX draws the way out only (1.00 km). The walk is built as a there-and-back on the same path with the measured figures: 1.99 km, 12 m up and down, 0:30 measured time. The page has no step list and does not describe the ground or the scenery; the directions are built from the landmarks it names. No colour grade; ORMA level from the ground: easy and nearly level. Commune: Bormes-les-Mimosas (Var). Roads, as the page gives them: the path is close to the departmental road (“Proche de la route départementale”) but leaves from it; no road walked. The page warns the walk may be closed on high fire-risk days on the Corniche des Maures. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The picnic area at Les Caunes, 3 km from the Col de Gratteloup (Bormes-les-Mimosas), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the place called Les Caunes, 3 km along the road from the Col de Gratteloup: the path is on the right, with two blue-painted disabled parking bays 80 m from the road edge.',
      sequence: 'From the parking bays at Les Caunes, walk past the picnic area with its three tables and follow the Sentier de Bargean, an easy path laid out for wheelchair users, for about 1 km to its end. Come back to the picnic area the same way.',
      switches: 'Les Caunes parking bays; past the picnic area; along the Sentier de Bargean for about 1 km to its end; back the same way.'
    },
    routeNumbers: 'From the parking bays at Les Caunes, go past the picnic area and along the waymarked Sentier de Bargean for about 1 km to its end, then back the same way, as the tourist office describes it.',
    shapeNote: 'A short there-and-back on the same accessible path, as the board publishes it (1.0 km one way); the board’s GPX draws the way out only, so the round trip is measured at 1.99 km.',
    elevationText: 'Official 1.0 km path, no climb or time given, between 94 m and 106 m (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). The board’s GPX draws the way out only (1.00 km); measured as a there-and-back on the same path: 1.99 km, 12 m up and down, 0:30. The stored line follows the board’s own GPX out and back.',
    photo: null,
    photoWanted: 'the Sentier de Bargean path in the Maures woods near the picnic area at Les Caunes',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The start is close to the departmental road: keep your dog on a lead between the car and the path',
      HEAT[0]
    ],
    terrainType: 'Easy accessible path',
    shadeDesc: 'The page gives no detail on shade; bring a cap, as it advises.',
    terrainDesc: 'A short, nearly level path laid out for people with reduced mobility, in the Maures hills off the road from the Col de Gratteloup, with a picnic area of three tables at the start. The tourist office gives no more detail on the ground or the views.',
    waterDesc: 'The tourist office asks walkers to bring enough water; no water point is given. Bring water and a bowl for your dog.',
    dogNotes: 'A very short and easy outing, good for an older dog or a quick stop on the way across the Maures; keep your dog on a lead near the road.',
    tips: 'Park in the bays at Les Caunes, 3 km from the Col de Gratteloup: about 2 km there and back, 30 minutes. Good all year; check the fire map in summer, as the page warns the walk can be closed on high-risk days.',
    desc: 'A short, easy there-and-back on the accessible Sentier de Bargean from the picnic area at Les Caunes in the Maures: 1 km each way as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(BARGEAN_TITLE)],
    links: LAV_LINKS(BARGEAN_TITLE, BARGEAN_URL),
    line: { guidefile: 'provence-15/lav-sentier-de-bargean.gpx', km: 1.99, ascent: 12, time: '0:30', thereAndBack: true },
    it: {
      gloss: 'un breve e facile percorso di andata e ritorno su un sentiero accessibile dall’area picnic di Les Caunes, a 3 km dal Col de Gratteloup nei Maures',
      desc: 'Un breve e facile percorso di andata e ritorno sul Sentier de Bargean, accessibile, dall’area picnic di Les Caunes nei Maures: 1 km per tratta come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia negli stalli di Les Caunes, a 3 km dal Col de Gratteloup: circa 2 km andata e ritorno, 30 minuti. Va bene tutto l’anno; d’estate controlla la mappa del rischio incendi, perché la pagina avverte che il percorso può essere chiuso nei giorni a rischio elevato.',
      terrainType: 'Sentiero facile e accessibile',
      shadeDesc: 'La pagina non dice nulla sull’ombra; porta un cappellino, come consiglia.',
      terrainDesc: 'Un breve sentiero quasi pianeggiante, pensato per persone a mobilità ridotta, sulle colline dei Maures lungo la strada dal Col de Gratteloup, con un’area picnic di tre tavoli alla partenza. L’ufficio del turismo non dà altri dettagli sul fondo o sul panorama.',
      waterDesc: 'L’ufficio del turismo chiede di portare acqua a sufficienza; non indica punti d’acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Un’uscita molto breve e facile, adatta a un cane anziano o a una sosta veloce attraversando i Maures; vicino alla strada tieni il cane al guinzaglio.',
      startLabel: 'L’area picnic di Les Caunes, a 3 km dal Col de Gratteloup (Bormes-les-Mimosas), la partenza ufficiale',
      start: 'Parti dalla località Les Caunes, a 3 km di strada dal Col de Gratteloup: il sentiero è sulla destra, con due stalli per disabili dipinti di blu a 80 m dal bordo della strada.',
      sequence: 'Dagli stalli di Les Caunes passa accanto all’area picnic con i suoi tre tavoli e segui il Sentier de Bargean, un sentiero facile pensato per le sedie a rotelle, per circa 1 km fino alla fine. Torna all’area picnic per la stessa strada.',
      switches: 'Stalli di Les Caunes; oltre l’area picnic; lungo il Sentier de Bargean per circa 1 km fino alla fine; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'La partenza è vicina alla strada dipartimentale: tieni il cane al guinzaglio tra l’auto e il sentiero',
        HEAT[1]
      ]
    }
  }
];

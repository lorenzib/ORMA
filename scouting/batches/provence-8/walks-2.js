'use strict';
// Provence batch 8, OSM-only waymarked routes (measured figures, landmark directions), written from the osm9 fact packets (15 Dec 2026).

const FIRE = {
  '84': ['From 15 June to 15 September the Vaucluse prefecture closes the massifs on high fire-risk days (red level): check the next day’s map after 6 pm on risque-prevention-incendie.fr/vaucluse before you go',
         'Dal 15 giugno al 15 settembre la prefettura della Vaucluse chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/vaucluse prima di partire'],
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
  '13': ['From 1 June to 30 September the Bouches-du-Rhône prefecture closes the massifs on high fire-risk days (red): check the next day’s map after 6 pm on risque-prevention-incendie.fr/bouches-du-rhone before you go',
         'Dal 1° giugno al 30 settembre la prefettura delle Bouches-du-Rhône chiude i massicci nei giorni di forte rischio incendi (rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/bouches-du-rhone prima di partire'],
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
  '04': ['In summer the Alpes-de-Haute-Provence prefecture can close the massifs on high fire-risk days: check the map on risque-prevention-incendie.fr before you go',
         'D’estate la prefettura delle Alpes-de-Haute-Provence può chiudere i massicci nei giorni di forte rischio incendi: controlla la mappa su risque-prevention-incendie.fr prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
                     'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const NO_WATER = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';

const GARDANNE_PAGE = 'https://provence-alpes-cotedazur.com/que-faire/itineraires-randonnee/circuit-des-cretes-gardanne-fr-4396017/';

module.exports = [
  {
    id: 'provence-circuit-des-cretes-gardanne',
    key: 'o17251442',
    osmRelation: 17251442,
    name: 'Circuit des Crêtes loop from the Route de Mimet, Gardanne',
    slug: 'circuit-des-cretes-loop-from-the-route-de-mimet-gardanne',
    itName: 'Anello del Circuit des Crêtes dalla Route de Mimet, Gardanne',
    gloss: 'a loop in the hills above Gardanne on forest tracks, country lanes and the Chemin du Canal de Provence, back along the Chemin du Brancai',
    pageName: 'Circuit des Crêtes',
    page: GARDANNE_PAGE,
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Circuit des Crêtes» · Gardanne · OpenStreetMap relation 17251442',
    area: 'Route de Mimet – Chemin du Deven – Chemin de Saint-Baudille – Chemin du Canal de Provence – Chemin du Brancai (Gardanne, Mimet)',
    km1: 9.3,
    distance: 9.3,
    elevation: 151,
    hours: '2.75',
    comment: 'OSM-only waymarked route: relation 17251442 «Circuit des Crêtes», operator Gardanne (red bar, local network), a loop; the 9.3 km, 151 m and 2:45 h are measured by ORMA on the line (drawn 9.27 km), between 240 m and 387 m. The Office de Tourisme de Gardanne publishes the route (page on the regional tourism site, updated 31 Oct 2026) with 9.4 km, 191 m, 3h15, Moyen, start at the car park after the Les Oliviers estate on the D7 (route de Mimet); the line matches its distance, so the measured set is used. Communes: Gardanne, Mimet (Bouches-du-Rhône). Protected areas: none on the line. Roads from ways_in_order: 200 m of the Route de Mimet (D7, tertiary, tarmac) at about 4.2 km, under 300 m; lanes 2.55 km of 9.27 km (27%): Chemin du Deven 830 m and Chemin de Saint-Baudille 590 m (unclassified), Avenue des Aires 140 m and Chemin du Claou 990 m (residential); the rest is track (5.71 km) and path (0.81 km). OSM: no mountain_hiking (T2). Shade 73%. Dog line: the Office de Tourisme de Gardanne’s page asks walkers to keep dogs on a lead.',
    startLabel: 'The start of the waymarked loop by the Route de Mimet (D7) in Gardanne',
    guidance: {
      mode: 'landmarks',
      start: 'Start where the waymarked loop leaves the Route de Mimet (D7) in Gardanne. The Office de Tourisme de Gardanne gives the start as the car park after the Les Oliviers estate on the D7.',
      sequence: 'From the start, follow the red waymarks along a track for about 2.2 km. Then follow the Chemin du Deven, a country lane, for about 800 m, the Avenue des Aires for about 150 m and the Chemin du Claou, a residential lane, for about 1 km. At about 4.2 km walk about 200 m along the Route de Mimet (D7), then turn onto the Chemin de Saint-Baudille, a tarmac lane, for about 600 m. A short path at about 5 km leads to the Chemin du Canal de Provence, a track, which you follow for about 800 m. After a short path, follow the Chemin du Brancai, a long track, for about 2.7 km, and a last path of about 400 m back to the start.',
      switches: 'Track (2.2 km); Chemin du Deven, Avenue des Aires and Chemin du Claou (lanes, about 2 km); Route de Mimet for about 200 m at 4.2 km; Chemin de Saint-Baudille (600 m); path to the Chemin du Canal de Provence (800 m); Chemin du Brancai (2.7 km); path back to the start.'
    },
    routeNumbers: 'From the start by the Route de Mimet, follow the red waymarks of the Circuit des Crêtes along the track, then the Chemin du Deven and the Chemin du Claou, along the Chemin du Canal de Provence and back on the Chemin du Brancai.',
    shapeNote: 'A loop through the hills above Gardanne, as measured on the waymarked route (9.3 km, 151 m of climb, 2:45 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 9.3 km loop, 151 m of climb, 2:45 h, between 240 m and 387 m. The Office de Tourisme de Gardanne lists 9.4 km, 191 m and 3h15 (Moyen); the stored line is the waymarked route in OpenStreetMap (relation 17251442, operator Gardanne).',
    photo: null,
    photoWanted: 'a shaded stretch of the Chemin du Brancai track, or the view from the hills towards Sainte-Victoire',
    shade: 73,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT_SHADED[0],
      'Around 3 to 5 km the loop follows country lanes and about 200 m of the Route de Mimet (D7): keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Forest tracks and country lanes',
    shadeDesc: 'Mostly shaded (about three-quarters of the walk) on the forest tracks; the lanes in the middle are more open.',
    terrainDesc: 'Wide tracks lead through the wooded hills of the Gardanne countryside. In the middle of the loop you walk about 2.5 km on country lanes and a short stretch of the Route de Mimet, then the Chemin du Canal de Provence and the long Chemin du Brancai bring you back on tracks. The Office de Tourisme mentions views over the Étoile, Sainte-Victoire and Ventoux massifs.',
    waterDesc: NO_WATER,
    dogNotes: 'Keep your dog on a lead for the whole walk: the Office de Tourisme de Gardanne asks walkers to keep their dogs on a lead on this route (“Tenez vos chiens en laisse”). The middle of the loop is on lanes and the D7, so keep the lead short there.',
    tips: 'Start by the Route de Mimet (D7) in Gardanne; the Office de Tourisme gives the car park after the Les Oliviers estate as the start: 9.3 km with 151 m of climb, 2:45 h as measured on the waymarked route.',
    desc: 'A loop through the wooded hills above Gardanne on forest tracks and country lanes, past the Canal de Provence: 9.3 km, 2:45 h as measured on the waymarked route.',
    sources: [
      'Office de Tourisme de Gardanne, «Circuit des Crêtes» page on the regional tourism site: start, 9.4 km, 191 m, 3h15, Moyen; dog advice «Tenez vos chiens en laisse et soyez attentifs»',
      'OpenStreetMap relation 17251442 «Circuit des Crêtes», operator Gardanne: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)'
    ],
    links: [
      { label: 'OpenStreetMap: Circuit des Crêtes', url: 'https://www.openstreetmap.org/relation/17251442' },
      { label: 'Office de Tourisme de Gardanne: Circuit des Crêtes', url: GARDANNE_PAGE }
    ],
    line: { guidefile: 'provence-8/o17251442.gpx', km: 9.27, ascent: 151, time: '2:45' },
    it: {
      gloss: 'un anello sulle colline sopra Gardanne su piste forestali, stradine di campagna e il Chemin du Canal de Provence, con ritorno lungo il Chemin du Brancai',
      desc: 'Un anello sulle colline boscose sopra Gardanne su piste forestali e stradine di campagna, lungo il Canal de Provence: 9,3 km, 2:45 h come misurato sul percorso segnato.',
      tips: 'Parti dalla Route de Mimet (D7) a Gardanne; l’Office de Tourisme indica come partenza il parcheggio dopo il quartiere Les Oliviers: 9,3 km con 151 m di dislivello, 2:45 h come misurato sul percorso segnato.',
      terrainType: 'Piste forestali e stradine di campagna',
      shadeDesc: 'Quasi tutto all’ombra (circa tre quarti del percorso) sulle piste forestali; le stradine a metà giro sono più aperte.',
      terrainDesc: 'Ampie piste attraversano le colline boscose della campagna di Gardanne. A metà giro cammini per circa 2,5 km su stradine di campagna e su un breve tratto della Route de Mimet, poi il Chemin du Canal de Provence e il lungo Chemin du Brancai ti riportano indietro su piste. L’Office de Tourisme segnala la vista sui massicci dell’Étoile, della Sainte-Victoire e del Ventoux.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: l’Office de Tourisme de Gardanne chiede di tenere i cani al guinzaglio su questo percorso (“Tenez vos chiens en laisse”). A metà giro sei su stradine e sulla D7: lì tieni il guinzaglio corto.',
      startLabel: 'L’inizio dell’anello segnato vicino alla Route de Mimet (D7) a Gardanne',
      start: 'Parti dove l’anello segnato lascia la Route de Mimet (D7) a Gardanne. L’Office de Tourisme de Gardanne indica come partenza il parcheggio dopo il quartiere Les Oliviers sulla D7.',
      sequence: 'Dalla partenza, segui i segnavia rossi lungo una pista per circa 2,2 km. Poi segui il Chemin du Deven, una stradina di campagna, per circa 800 m, l’Avenue des Aires per circa 150 m e il Chemin du Claou, una stradina residenziale, per circa 1 km. A circa 4,2 km cammina per circa 200 m sulla Route de Mimet (D7), poi prendi il Chemin de Saint-Baudille, una stradina asfaltata, per circa 600 m. Un breve sentiero a circa 5 km porta al Chemin du Canal de Provence, una pista, che segui per circa 800 m. Dopo un breve sentiero, segui il Chemin du Brancai, una lunga pista, per circa 2,7 km, e un ultimo sentiero di circa 400 m fino alla partenza.',
      switches: 'Pista (2,2 km); Chemin du Deven, Avenue des Aires e Chemin du Claou (stradine, circa 2 km); Route de Mimet per circa 200 m a 4,2 km; Chemin de Saint-Baudille (600 m); sentiero fino al Chemin du Canal de Provence (800 m); Chemin du Brancai (2,7 km); sentiero fino alla partenza.',
      hazards: [
        FIRE['13'][1],
        HEAT_SHADED[1],
        'Tra il 3° e il 5° km l’anello segue stradine di campagna e circa 200 m della Route de Mimet (D7): lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  {
    id: 'provence-citadelle-de-vauvenargues',
    key: 'o9588565',
    osmRelation: 9588565,
    name: 'La Citadelle from the Parking du Puits d’Auzon, Vauvenargues',
    slug: 'la-citadelle-from-the-parking-du-puits-dauzon-vauvenargues',
    itName: 'La Citadelle dal Parking du Puits d’Auzon, Vauvenargues',
    gloss: 'a there-and-back from the Parking du Puits d’Auzon near Vauvenargues on a rocky path over the summit of La Citadelle and on along tracks to the end of the waymarked route',
    pageName: 'La citadelle de Vauvenargues',
    page: 'https://www.openstreetmap.org/relation/9588565',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «La citadelle de Vauvenargues» · Fédération française de la randonnée pédestre · OpenStreetMap relation 9588565',
    area: 'Parking du Puits d’Auzon – La Citadelle (Vauvenargues)',
    km1: 10.1,
    distance: 10.1,
    elevation: 227,
    hours: '3.25',
    comment: 'OSM-only waymarked route: relation 9588565 «La citadelle de Vauvenargues», operator Fédération française de la randonnée pédestre (PR, yellow bar, local network), drawn as a linear line and built as the same-path there-and-back; no figures are published, so the 10.1 km, 227 m and 3:15 h are measured by ORMA on the doubled line (drawn 10.10 km), between 585 m and 699 m. Commune: Vauvenargues (Bouches-du-Rhône). Protected areas: none on the line. Roads from ways_in_order: none; the line is track (3.88 km) and path (6.21 km, 4.32 km of it on rock); the D10 (secondary) runs within 6 m of the line for about 30 m at the start. OSM: no mountain_hiking (T2). Shade 17%. Dogs: no municipal order known; no rule line.',
    startLabel: 'The Parking du Puits d’Auzon (Vauvenargues), the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parking du Puits d’Auzon near Vauvenargues, at the start of the waymarked route.',
      sequence: 'From the car park, follow the yellow waymarks along a dirt track for about 500 m, then a path for about 950 m. At about 1.5 km the path becomes rocky and climbs to the summit of La Citadelle, at about 2.4 km. Carry on along the rocky path for about 1.2 km more, then follow a gravel track for about 1 km and a dirt track to the end of the waymarked route, about 5 km from the start. Turn round and come back the same way, over La Citadelle again, to the Parking du Puits d’Auzon.',
      switches: 'Dirt track (500 m); path; rocky path from about 1.5 km over La Citadelle (2.4 km); gravel track from about 3.6 km; dirt track to the end of the route (about 5 km); back the same way.'
    },
    routeNumbers: 'From the Parking du Puits d’Auzon, follow the yellow PR waymarks of La citadelle de Vauvenargues up the rocky path over La Citadelle, then along the tracks to the end of the route, and back the same way.',
    shapeNote: 'The waymarked La citadelle de Vauvenargues route walked out and back from the Parking du Puits d’Auzon, as measured on the waymarked route (10.1 km, 227 m of climb, 3:15 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 10.1 km there and back, 227 m of climb, 3:15 h, between 585 m and 699 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 9588565, operator Fédération française de la randonnée pédestre).',
    photo: null,
    photoWanted: 'the rocky path on the summit of La Citadelle above Vauvenargues',
    shade: 17,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      'Over 2 km each way the path runs on bare rock around La Citadelle: watch your dog’s paws and keep to the waymarked line'
    ],
    terrainType: 'Rocky paths and tracks',
    shadeDesc: 'Little shade (about a sixth of the walk); most of the path is open rock and scrub.',
    terrainDesc: 'A short track and a path lead from the car park to a long rocky path that crosses the summit of La Citadelle. Beyond it the route follows wide gravel and dirt tracks to its end. The climbs are short; the ground on the rock is rough underfoot.',
    waterDesc: NO_WATER,
    dogNotes: 'The car park is next to the D10: clip the lead on before you get out of the car. The long rocky stretch is hard on paws in heat, so go in the cool of the day.',
    tips: 'Start at the Parking du Puits d’Auzon near Vauvenargues: 10.1 km with 227 m of climb, 3:15 h as measured on the waymarked route. Best outside summer: there is little shade.',
    desc: 'A there-and-back from the Parking du Puits d’Auzon on a rocky path over the summit of La Citadelle and on along tracks: 10.1 km, 3:15 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 9588565 «La citadelle de Vauvenargues», operator Fédération française de la randonnée pédestre: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)'
    ],
    links: [
      { label: 'OpenStreetMap: La citadelle de Vauvenargues', url: 'https://www.openstreetmap.org/relation/9588565' }
    ],
    line: { guidefile: 'provence-8/o9588565.gpx', km: 10.1, ascent: 227, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dal Parking du Puits d’Auzon vicino a Vauvenargues su un sentiero roccioso oltre la cima della Citadelle e poi su piste fino alla fine del percorso segnato',
      desc: 'Un andata e ritorno dal Parking du Puits d’Auzon su un sentiero roccioso oltre la cima della Citadelle e poi su piste: 10,1 km, 3:15 h come misurato sul percorso segnato.',
      tips: 'Parti dal Parking du Puits d’Auzon vicino a Vauvenargues: 10,1 km con 227 m di dislivello, 3:15 h come misurato sul percorso segnato. Meglio fuori dall’estate: l’ombra è poca.',
      terrainType: 'Sentieri rocciosi e piste',
      shadeDesc: 'Poca ombra (circa un sesto del percorso); quasi tutto il sentiero è su roccia aperta e macchia.',
      terrainDesc: 'Una breve pista e un sentiero portano dal parcheggio a un lungo sentiero roccioso che passa sulla cima della Citadelle. Oltre, il percorso segue ampie piste di ghiaia e di terra fino alla fine. Le salite sono brevi; sulla roccia il fondo è irregolare.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il parcheggio è accanto alla D10: metti il guinzaglio prima di far scendere il cane dall’auto. Il lungo tratto roccioso è duro per i polpastrelli quando fa caldo, quindi cammina nelle ore fresche.',
      startLabel: 'Il Parking du Puits d’Auzon (Vauvenargues), l’inizio del percorso segnato',
      start: 'Parti dal Parking du Puits d’Auzon vicino a Vauvenargues, all’inizio del percorso segnato.',
      sequence: 'Dal parcheggio, segui i segnavia gialli lungo una pista di terra per circa 500 m, poi un sentiero per circa 950 m. A circa 1,5 km il sentiero diventa roccioso e sale alla cima della Citadelle, a circa 2,4 km. Prosegui sul sentiero roccioso per circa 1,2 km, poi segui una pista di ghiaia per circa 1 km e una pista di terra fino alla fine del percorso segnato, a circa 5 km dalla partenza. Torna indietro per la stessa strada, ripassando sulla Citadelle, fino al Parking du Puits d’Auzon.',
      switches: 'Pista di terra (500 m); sentiero; sentiero roccioso da circa 1,5 km oltre la Citadelle (2,4 km); pista di ghiaia da circa 3,6 km; pista di terra fino alla fine del percorso (circa 5 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        'Per oltre 2 km a tratta il sentiero corre su roccia nuda intorno alla Citadelle: fai attenzione alle zampe del cane e resta sul percorso segnato'
      ]
    }
  },
  {
    id: 'provence-boucle-de-boumandariel',
    key: 'o9866178',
    osmRelation: 9866178,
    name: 'Boucle de Boumandariel loop from Les Tamaris, La Couronne',
    slug: 'boucle-de-boumandariel-loop-from-les-tamaris-la-couronne',
    itName: 'Anello di Boumandariel da Les Tamaris, La Couronne',
    gloss: 'a coastal loop at La Couronne near Martigues along the Sentier du Littoral, inland on the Sentier Botanique and the Chemin du Four à Chaux, and back past the Chapelle Sainte-Croix',
    pageName: 'Boucle de Boumandariel',
    page: 'https://www.myprovence.fr/circuits/randonnees/martigues/149438-boucle-de-boumandariel',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Boucle de Boumandariel» · Département des Bouches-du-Rhône · OpenStreetMap relation 9866178',
    area: 'Sentier du Littoral – Sentier Botanique – Chemin du Four à Chaux – Chapelle Sainte-Croix – Les Tamaris (Martigues, Sausset-les-Pins)',
    km1: 5.8,
    distance: 5.8,
    elevation: 32,
    hours: '1.5',
    comment: 'OSM-only waymarked route: relation 9866178 «Boucle de Boumandariel», operator Département des Bouches-du-Rhône (local network, roundtrip=yes, distance tag 5.7, website myprovence.fr, the Département’s tourism site), a loop; the 5.8 km, 32 m and 1:30 h are measured by ORMA on the line (drawn 5.72 km), between 0 m and 44 m. Communes: Martigues, Sausset-les-Pins (Bouches-du-Rhône). Protected areas: none on the line. Roads from ways_in_order: no tertiary or bigger on the line, but the D49 (secondary) runs within 6 m of it for about 70 m; service ways 1.22 km (250 m tarmac near 0.7 km, 185 m gravel, 787 m from about 1.9 km) and the Chemin des Tamaris 134 m (unclassified, tarmac): 1.36 km of 5.72 km (24%); the rest is path (2.78 km), footway (0.78 km), track (0.69 km) and 60 m of steps. OSM: no mountain_hiking (T2) (2.0 km hiking). Shade 0%. High point 44 m: a coastal path, nature. Dogs: no municipal order known; no rule line.',
    startLabel: 'The Sentier du Littoral at Les Tamaris (La Couronne, Martigues), on the waymarked loop',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Sentier du Littoral at Les Tamaris, La Couronne (Martigues). Tourist listings give the Parking de Boumandariel at La Couronne as the start.',
      sequence: 'From the start, follow the Sentier du Littoral, a gravel path along the coast, for about 600 m, then a tarmac service lane for about 250 m and a short stretch of the coast path. After a gravel lane, at about 1.2 km, follow the Sentier Botanique, a track, for about 450 m and another track for about 250 m. From about 1.9 km a service lane leads on for about 800 m; a short footway then brings you to the Chemin du Four à Chaux, a path, which you follow for about 800 m. Carry on along paths and footways; at about 4.3 km you pass the Chapelle Sainte-Croix and the ruins of a wartime radar post. A path and a footway lead down to the Chemin des Tamaris, a short tarmac lane at about 5.2 km, and the Sentier du Littoral takes you back past the Tamaris archaeological site to the start.',
      switches: 'Sentier du Littoral (600 m); service lane (250 m); Sentier Botanique from about 1.2 km; service lane from about 1.9 km (800 m); Chemin du Four à Chaux (800 m); past the Chapelle Sainte-Croix (4.3 km); Chemin des Tamaris (130 m); Sentier du Littoral back to the start.'
    },
    routeNumbers: 'From Les Tamaris, follow the waymarks of the Boucle de Boumandariel along the Sentier du Littoral, then inland on the Sentier Botanique and the Chemin du Four à Chaux, past the Chapelle Sainte-Croix and back along the coast.',
    shapeNote: 'A short loop on the coast and the low hills of La Couronne, as measured on the waymarked route (5.8 km, 32 m of climb, 1:30 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 5.8 km loop, 32 m of climb, 1:30 h, between 0 m and 44 m. The route record gives 5.7 km and no other figures; the stored line is the waymarked route in OpenStreetMap (relation 9866178, operator Département des Bouches-du-Rhône).',
    photo: null,
    photoWanted: 'the Sentier du Littoral along the rocky shore at La Couronne, or the Chapelle Sainte-Croix above the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      'About a quarter of the loop is on service lanes, partly tarmac, and the line passes within a few metres of the D49 for about 70 m: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Coastal paths, tracks and lanes',
    shadeDesc: 'No shade at all: the whole loop is open to the sun and the sea wind.',
    terrainDesc: 'Gravel coast paths follow the shore at La Couronne. Inland the loop uses the tracks of the Sentier Botanique, service lanes and the Chemin du Four à Chaux path through low scrub, then passes the Chapelle Sainte-Croix and the remains of a wartime radar post before coming back to the coast at Les Tamaris.',
    waterDesc: NO_WATER,
    dogNotes: 'The loop is completely unshaded, so carry water for your dog even on mild days. Keep the lead on along the service lanes and where the line runs beside the D49.',
    tips: 'Start on the Sentier du Littoral at Les Tamaris, La Couronne: 5.8 km with 32 m of climb, 1:30 h as measured on the waymarked route. Best from autumn to spring; there is no shade.',
    desc: 'A short coastal loop at La Couronne near Martigues on the Sentier du Littoral, the Sentier Botanique and the Chemin du Four à Chaux, past the Chapelle Sainte-Croix: 5.8 km, 1:30 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 9866178 «Boucle de Boumandariel», operator Département des Bouches-du-Rhône: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)',
      'Département des Bouches-du-Rhône, MyProvence page «Boucle de Boumandariel»: https://www.myprovence.fr/circuits/randonnees/martigues/149438-boucle-de-boumandariel'
    ],
    links: [
      { label: 'OpenStreetMap: Boucle de Boumandariel', url: 'https://www.openstreetmap.org/relation/9866178' },
      { label: 'MyProvence: Boucle de Boumandariel', url: 'https://www.myprovence.fr/circuits/randonnees/martigues/149438-boucle-de-boumandariel' }
    ],
    line: { guidefile: 'provence-8/o9866178.gpx', km: 5.72, ascent: 32, time: '1:30' },
    it: {
      gloss: 'un anello costiero a La Couronne vicino a Martigues lungo il Sentier du Littoral, nell’entroterra sul Sentier Botanique e il Chemin du Four à Chaux, e ritorno oltre la Chapelle Sainte-Croix',
      desc: 'Un breve anello costiero a La Couronne vicino a Martigues sul Sentier du Littoral, il Sentier Botanique e il Chemin du Four à Chaux, oltre la Chapelle Sainte-Croix: 5,8 km, 1:30 h come misurato sul percorso segnato.',
      tips: 'Parti dal Sentier du Littoral a Les Tamaris, La Couronne: 5,8 km con 32 m di dislivello, 1:30 h come misurato sul percorso segnato. Meglio dall’autunno alla primavera: non c’è ombra.',
      terrainType: 'Sentieri costieri, piste e stradine',
      shadeDesc: 'Nessuna ombra: tutto l’anello è esposto al sole e al vento di mare.',
      terrainDesc: 'Sentieri costieri in ghiaia seguono la riva a La Couronne. Nell’entroterra l’anello usa le piste del Sentier Botanique, stradine di servizio e il sentiero del Chemin du Four à Chaux nella macchia bassa, poi passa davanti alla Chapelle Sainte-Croix e ai resti di una postazione radar della guerra prima di tornare sulla costa a Les Tamaris.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'L’anello è completamente senza ombra: porta acqua per il cane anche nelle giornate miti. Tieni il guinzaglio sulle stradine di servizio e dove il percorso corre accanto alla D49.',
      startLabel: 'Il Sentier du Littoral a Les Tamaris (La Couronne, Martigues), sull’anello segnato',
      start: 'Parti dal Sentier du Littoral a Les Tamaris, La Couronne (Martigues). Le schede turistiche indicano come partenza il Parking de Boumandariel a La Couronne.',
      sequence: 'Dalla partenza, segui il Sentier du Littoral, un sentiero in ghiaia lungo la costa, per circa 600 m, poi una stradina di servizio asfaltata per circa 250 m e un breve tratto del sentiero costiero. Dopo una stradina in ghiaia, a circa 1,2 km, segui il Sentier Botanique, una pista, per circa 450 m e un’altra pista per circa 250 m. Da circa 1,9 km una stradina di servizio prosegue per circa 800 m; un breve vialetto ti porta poi al Chemin du Four à Chaux, un sentiero, che segui per circa 800 m. Continua su sentieri e vialetti; a circa 4,3 km passi davanti alla Chapelle Sainte-Croix e ai ruderi di una postazione radar della guerra. Un sentiero e un vialetto scendono al Chemin des Tamaris, una breve stradina asfaltata a circa 5,2 km, e il Sentier du Littoral ti riporta alla partenza oltre il sito archeologico dei Tamaris.',
      switches: 'Sentier du Littoral (600 m); stradina di servizio (250 m); Sentier Botanique da circa 1,2 km; stradina di servizio da circa 1,9 km (800 m); Chemin du Four à Chaux (800 m); oltre la Chapelle Sainte-Croix (4,3 km); Chemin des Tamaris (130 m); Sentier du Littoral fino alla partenza.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        'Circa un quarto dell’anello è su stradine di servizio, in parte asfaltate, e il percorso passa a pochi metri dalla D49 per circa 70 m: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  }
];

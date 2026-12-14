'use strict';
// Provence batch 5, OSM-only waymarked routes (measured figures, landmark directions), written from the osm5 fact packets (11 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
  '13': ['From 1 June to 30 September the Bouches-du-Rhône prefecture closes the massifs on high fire-risk days (red): check the next day’s map after 6 pm on risque-prevention-incendie.fr/bouches-du-rhone before you go',
         'Dal 1° giugno al 30 settembre la prefettura delle Bouches-du-Rhône chiude i massicci nei giorni di forte rischio incendi (rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/bouches-du-rhone prima di partire'],
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
                     'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const BRAGUE_LEAD = 'Keep your dog on a lead for the whole walk: the Parc naturel départemental de la Brague’s rules require dogs to wear a collar and be on a lead all year (“tenus en laisse toute l\'année”).';
const BRAGUE_LEAD_IT = 'Tieni il cane al guinzaglio per tutto il percorso: il regolamento del Parc naturel départemental de la Brague chiede che i cani abbiano il collare e siano tenuti al guinzaglio tutto l’anno (“tenus en laisse toute l\'année”).';
const BRAGUE_SRC = 'Département des Alpes-Maritimes, rules of the Parc naturel départemental de la Brague (order of 17 December 2019), art. 6: « Les chiens doivent porter un collier et être tenus en laisse toute l\'année »';
const BRAGUE_LINK = { label: 'Rules of the Parc naturel départemental de la Brague (PDF)', url: 'https://departement06.fr/sites/default/files/media/downloads/dpt06-parcs-departementaux_reglement-brague.pdf' };

const NO_WATER = 'No water point is given for this route. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo percorso non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';
const NATIONAL_LEAD = 'Dogs must be on a lead off forest tracks from 15 April to 30 June (national rule).';
const NATIONAL_LEAD_IT = 'Dal 15 aprile al 30 giugno i cani vanno tenuti al guinzaglio fuori dalle piste forestali (regola nazionale).';

module.exports = [
  {
    id: 'provence-sentier-de-la-brague-valbonne',
    key: 'o2352718',
    osmRelation: 2352718,
    name: 'Brague valley to the Piste de la Calanque from Le Bruguet',
    slug: 'brague-valley-to-the-piste-de-la-calanque-from-le-bruguet',
    itName: 'Valle della Brague fino alla Piste de la Calanque da Le Bruguet',
    gloss: 'a there-and-back from Le Bruguet near Valbonne along the wooded Sentier de la Brague, past the Cascade du Bruguet, and on forest tracks to the Piste de la Calanque',
    pageName: 'Découverte de la Brague',
    page: 'https://www.ville-valbonne.fr/decouvrir/decouvrir-la-ville/sentiers-de-petites-randonnees/',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Découverte de la Brague» · Ville de Valbonne Sophia Antipolis · OpenStreetMap relation 2352718',
    area: 'Le Bruguet – Cascade du Bruguet – Sentier de la Brague – Piste du Moulin de l’Ange – Piste de la Calanque (Valbonne)',
    km1: 7.8,
    distance: 7.8,
    elevation: 142,
    hours: '2.25',
    comment: 'OSM-only waymarked route: relation 2352718 «Découverte de la Brague», operator Ville de Valbonne Sophia Antipolis (yellow bar on white, local network), linear, built as the same-path there-and-back; no figures are published, so the 7.8 km, 142 m and 2:15 h are measured by ORMA on the doubled line (drawn 7.65 km), between 139 m and 211 m. Commune: Valbonne (Alpes-Maritimes), in the Parc naturel départemental de la Brague. Protected areas: none on the line. Roads: no tertiary or bigger; 590 m of the Piste de la Calanque (service, about 190 m of it tarmac each way, round the turn) and 20 m of the Chemin du Moulin (residential): 610 m of 7.64 km (8%); the rest is path (3.56 km), track (3.29 km) and 180 m of steps. OSM: no mountain_hiking (T2) on the line (3.5 km hiking, 0.7 km strolling). Shade 81%. Dog rule: the Parc naturel départemental de la Brague’s rules, art. 6, lead all year.',
    startLabel: 'Near the Le Bruguet bus stop (Valbonne), the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start near the Le Bruguet bus stop in Valbonne, at the start of the waymarked route.',
      sequence: 'From the start near the Le Bruguet bus stop, follow the yellow waymarks along a path and the Montée des Crêtes path, then onto the Sentier de la Brague. In the first kilometre the path passes close to the Cascade du Bruguet, a waterfall. Follow the Sentier de la Brague, a path and then a wide track, for about 1.5 km, then carry on along the gravel Piste du Moulin de l’Ange for about 900 m and the dirt Piste de la Calanque for about 900 m more. After a short stretch of the Sentier de la Brague path you reach the Piste de la Calanque again, here a service lane partly on tarmac, where the waymarked route ends, about 3.9 km from the start. Turn round and come back the same way to Le Bruguet.',
      switches: 'Path and Montée des Crêtes to the Sentier de la Brague; past the Cascade du Bruguet; along the Sentier de la Brague, then the Piste du Moulin de l’Ange and the Piste de la Calanque; short path to the end of the route on the Piste de la Calanque (about 3.9 km); back the same way.'
    },
    routeNumbers: 'From the Le Bruguet bus stop, follow the yellow waymarks of the Découverte de la Brague route to the Sentier de la Brague, then along the Piste du Moulin de l’Ange and the Piste de la Calanque to the end of the route, and back the same way.',
    shapeNote: 'The waymarked Découverte de la Brague route walked out and back from Le Bruguet to its end on the Piste de la Calanque, as measured on the waymarked route (7.8 km, 142 m of climb, 2:15 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 7.8 km there and back, 142 m of climb, 2:15 h, between 139 m and 211 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 2352718, operator Ville de Valbonne Sophia Antipolis).',
    photo: null,
    photoWanted: 'the Sentier de la Brague under the trees by the river, or the Cascade du Bruguet',
    shade: 81,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT_SHADED[0]
    ],
    terrainType: 'Woodland paths and forest tracks',
    shadeDesc: 'Mostly shaded (about four-fifths of the walk) along the wooded Sentier de la Brague and the forest tracks.',
    terrainDesc: 'Paths with some steps lead from Le Bruguet to the Sentier de la Brague, which passes close to the Cascade du Bruguet. The way then follows wide gravel and dirt forest tracks, the Piste du Moulin de l’Ange and the Piste de la Calanque, inside the Parc naturel départemental de la Brague.',
    waterDesc: NO_WATER,
    dogNotes: BRAGUE_LEAD + ' Near the turn the route follows a short tarmac stretch of the Piste de la Calanque: keep the lead short there.',
    tips: 'Start near the Le Bruguet bus stop in Valbonne: 7.8 km with 142 m of climb, 2:15 h as measured on the waymarked route.',
    desc: 'A there-and-back from Le Bruguet along the wooded Sentier de la Brague, past the Cascade du Bruguet, and on forest tracks to the Piste de la Calanque: 7.8 km, 2:15 h as measured on the waymarked route.',
    sources: [
      BRAGUE_SRC,
      'OpenStreetMap relation 2352718 «Découverte de la Brague», operator Ville de Valbonne Sophia Antipolis: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)',
      'Ville de Valbonne Sophia Antipolis, page on its waymarked walks: https://www.ville-valbonne.fr/decouvrir/decouvrir-la-ville/sentiers-de-petites-randonnees/'
    ],
    links: [
      { label: 'OpenStreetMap: Découverte de la Brague', url: 'https://www.openstreetmap.org/relation/2352718' },
      { label: 'Ville de Valbonne: sentiers de petites randonnées', url: 'https://www.ville-valbonne.fr/decouvrir/decouvrir-la-ville/sentiers-de-petites-randonnees/' },
      BRAGUE_LINK
    ],
    line: { guidefile: 'provence-5/o2352718.gpx', km: 7.65, ascent: 142, time: '2:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Le Bruguet vicino a Valbonne lungo il boscoso Sentier de la Brague, oltre la Cascade du Bruguet, e su piste forestali fino alla Piste de la Calanque',
      desc: 'Un andata e ritorno da Le Bruguet lungo il boscoso Sentier de la Brague, oltre la Cascade du Bruguet, e su piste forestali fino alla Piste de la Calanque: 7,8 km, 2:15 h come misurato sul percorso segnato.',
      tips: 'Parti vicino alla fermata del bus Le Bruguet a Valbonne: 7,8 km con 142 m di dislivello, 2:15 h come misurato sul percorso segnato.',
      terrainType: 'Sentieri nel bosco e piste forestali',
      shadeDesc: 'Quasi tutto all’ombra (circa quattro quinti del percorso) lungo il boscoso Sentier de la Brague e le piste forestali.',
      terrainDesc: 'Sentieri con qualche gradino portano da Le Bruguet al Sentier de la Brague, che passa vicino alla Cascade du Bruguet. Poi il percorso segue ampie piste forestali di ghiaia e di terra, la Piste du Moulin de l’Ange e la Piste de la Calanque, dentro il Parc naturel départemental de la Brague.',
      waterDesc: NO_WATER_IT,
      dogNotes: BRAGUE_LEAD_IT + ' Vicino al punto di ritorno il percorso segue un breve tratto asfaltato della Piste de la Calanque: lì tieni il guinzaglio corto.',
      startLabel: 'Vicino alla fermata del bus Le Bruguet (Valbonne), l’inizio del percorso segnato',
      start: 'Parti vicino alla fermata del bus Le Bruguet a Valbonne, all’inizio del percorso segnato.',
      sequence: 'Dalla partenza vicino alla fermata del bus Le Bruguet, segui i segnavia gialli lungo un sentiero e il sentiero della Montée des Crêtes, poi prendi il Sentier de la Brague. Nel primo chilometro il sentiero passa vicino alla Cascade du Bruguet, una cascata. Segui il Sentier de la Brague, prima sentiero e poi ampia pista, per circa 1,5 km, poi prosegui sulla Piste du Moulin de l’Ange, in ghiaia, per circa 900 m e sulla Piste de la Calanque, in terra, per altri 900 m circa. Dopo un breve tratto di sentiero del Sentier de la Brague ritrovi la Piste de la Calanque, qui una stradina di servizio in parte asfaltata, dove finisce il percorso segnato, a circa 3,9 km dalla partenza. Torna indietro per la stessa strada fino a Le Bruguet.',
      switches: 'Sentiero e Montée des Crêtes fino al Sentier de la Brague; oltre la Cascade du Bruguet; lungo il Sentier de la Brague, poi la Piste du Moulin de l’Ange e la Piste de la Calanque; breve sentiero fino alla fine del percorso sulla Piste de la Calanque (circa 3,9 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['06'][1],
        HEAT_SHADED[1]
      ]
    }
  },
  {
    id: 'provence-promenade-des-colles-biot',
    key: 'o2547666',
    osmRelation: 2547666,
    name: 'Promenade des Colles loop from the Chemin de Vallauris',
    slug: 'promenade-des-colles-loop-from-the-chemin-de-vallauris',
    itName: 'Anello della Promenade des Colles dal Chemin de Vallauris',
    gloss: 'a short woodland loop in the Brague park at Biot, on a path and the Piste du Chalet and back along the Chemin de Sophia Fournier',
    pageName: 'Promenade des Colles',
    page: 'https://www.openstreetmap.org/relation/2547666',
    loop: true,
    shape: 'loop',
    quote: 'Itinéraire balisé «Promenade des Colles» · Ville de Biot · OpenStreetMap relation 2547666',
    area: 'Chemin de Vallauris – Piste du Chalet – Chemin de Sophia Fournier (Biot)',
    km1: 3.6,
    distance: 3.6,
    elevation: 63,
    hours: '1',
    comment: 'OSM-only waymarked route: relation 2547666 «Promenade des Colles», operator Ville de Biot (yellow bar on white, local network, roundtrip=yes), a loop; no figures are published, so the 3.6 km, 63 m and 1:00 h are measured by ORMA on the line (drawn 3.64 km), between 59 m and 107 m. The relation’s description tag points to a Biot tourist-office page on walks in the Parc de la Brague (not read). Commune: Biot (Alpes-Maritimes), in the Parc naturel départemental de la Brague. Protected areas: none on the line. Roads: no tertiary or bigger on the line, but the line runs within 6 m of the D504 (tertiary) for about 40 m; 210 m of the Chemin de Vallauris (residential, tarmac) at the end: 6% of 3.64 km; the rest is path (0.90 km) and track (2.53 km). OSM: no mountain_hiking (T2) on the line (0.69 km hiking). Shade 93%. High point 107 m, but the loop is park woodland, not farmland. Dog rule: the Parc naturel départemental de la Brague’s rules, art. 6, lead all year.',
    startLabel: 'The Chemin de Vallauris in Biot, near the Maison Coeur bus stop, the start of the waymarked loop',
    guidance: {
      mode: 'landmarks',
      start: 'Start where the waymarked loop leaves the Chemin de Vallauris in Biot, about 200 m from the Maison Coeur bus stop.',
      sequence: 'From the start, follow the yellow waymarks along a dirt path through the woods for about 700 m to the Piste du Chalet. Follow this forest track for about 800 m, then an unnamed track for about 400 m and a short path of about 150 m. At about 2.1 km you join the Chemin de Sophia Fournier, a dirt track: follow it for about 1.3 km. The last 200 m follow the Chemin de Vallauris, a residential lane, back to the start.',
      switches: 'Dirt path through the woods (0.7 km); Piste du Chalet (0.8 km); track and short path; Chemin de Sophia Fournier from about 2.1 km (1.3 km); last 200 m on the Chemin de Vallauris back to the start.'
    },
    routeNumbers: 'From the Chemin de Vallauris, follow the yellow waymarks of the Promenade des Colles along the woodland path to the Piste du Chalet, then along the Chemin de Sophia Fournier and back on the Chemin de Vallauris.',
    shapeNote: 'A short loop through the woods of the Brague park, as measured on the waymarked route (3.6 km, 63 m of climb, 1:00 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 3.6 km loop, 63 m of climb, 1:00 h, between 59 m and 107 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 2547666, operator Ville de Biot).',
    photo: null,
    photoWanted: 'the shaded forest track of the Piste du Chalet or the Chemin de Sophia Fournier in the Brague park',
    shade: 93,
    heat: 'high',
    hazards: [
      FIRE['06'][0],
      HEAT_SHADED[0],
      'Near the start the route runs within a few metres of the D504 for about 40 m, and the last 200 m follow the Chemin de Vallauris, a residential lane: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Woodland paths and forest tracks',
    shadeDesc: 'Almost all in shade (more than nine-tenths of the walk) under the woods of the Brague park.',
    terrainDesc: 'A dirt path and then wide unpaved forest tracks, the Piste du Chalet and the Chemin de Sophia Fournier, wind through the woods of the Parc naturel départemental de la Brague above Biot. The climbs are short and gentle; only the last stretch is on a tarmac lane.',
    waterDesc: NO_WATER,
    dogNotes: BRAGUE_LEAD + ' The loop starts and ends on a residential lane close to the D504: clip the lead on before you reach the road.',
    tips: 'Start on the Chemin de Vallauris in Biot, about 200 m from the Maison Coeur bus stop: 3.6 km with 63 m of climb, 1:00 h as measured on the waymarked route. A short, shady loop for hot days.',
    desc: 'A short, shady loop through the woods of the Brague park at Biot, on a path, the Piste du Chalet and the Chemin de Sophia Fournier: 3.6 km, 1:00 h as measured on the waymarked route.',
    sources: [
      BRAGUE_SRC,
      'OpenStreetMap relation 2547666 «Promenade des Colles», operator Ville de Biot: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)'
    ],
    links: [
      { label: 'OpenStreetMap: Promenade des Colles', url: 'https://www.openstreetmap.org/relation/2547666' },
      BRAGUE_LINK
    ],
    line: { guidefile: 'provence-5/o2547666.gpx', km: 3.64, ascent: 63, time: '1:00' },
    it: {
      gloss: 'un breve anello nel bosco del parco della Brague a Biot, su un sentiero e la Piste du Chalet e ritorno lungo il Chemin de Sophia Fournier',
      desc: 'Un breve anello all’ombra nei boschi del parco della Brague a Biot, su un sentiero, la Piste du Chalet e il Chemin de Sophia Fournier: 3,6 km, 1:00 h come misurato sul percorso segnato.',
      tips: 'Parti dal Chemin de Vallauris a Biot, a circa 200 m dalla fermata del bus Maison Coeur: 3,6 km con 63 m di dislivello, 1:00 h come misurato sul percorso segnato. Un anello breve e ombreggiato per le giornate calde.',
      terrainType: 'Sentieri nel bosco e piste forestali',
      shadeDesc: 'Quasi tutto all’ombra (più di nove decimi del percorso) sotto i boschi del parco della Brague.',
      terrainDesc: 'Un sentiero in terra e poi ampie piste forestali sterrate, la Piste du Chalet e il Chemin de Sophia Fournier, attraversano i boschi del Parc naturel départemental de la Brague sopra Biot. Le salite sono brevi e dolci; solo l’ultimo tratto è su una stradina asfaltata.',
      waterDesc: NO_WATER_IT,
      dogNotes: BRAGUE_LEAD_IT + ' L’anello parte e finisce su una stradina residenziale vicino alla D504: aggancia il guinzaglio prima di arrivare alla strada.',
      startLabel: 'Il Chemin de Vallauris a Biot, vicino alla fermata del bus Maison Coeur, l’inizio dell’anello segnato',
      start: 'Parti dal punto in cui l’anello segnato lascia il Chemin de Vallauris a Biot, a circa 200 m dalla fermata del bus Maison Coeur.',
      sequence: 'Dalla partenza segui i segnavia gialli lungo un sentiero in terra nel bosco per circa 700 m fino alla Piste du Chalet. Segui questa pista forestale per circa 800 m, poi una pista senza nome per circa 400 m e un breve sentiero di circa 150 m. A circa 2,1 km prendi il Chemin de Sophia Fournier, una pista in terra, e seguilo per circa 1,3 km. Gli ultimi 200 m seguono il Chemin de Vallauris, una stradina residenziale, fino alla partenza.',
      switches: 'Sentiero in terra nel bosco (0,7 km); Piste du Chalet (0,8 km); pista e breve sentiero; Chemin de Sophia Fournier da circa 2,1 km (1,3 km); ultimi 200 m sul Chemin de Vallauris fino alla partenza.',
      hazards: [
        FIRE['06'][1],
        HEAT_SHADED[1],
        'Vicino alla partenza il percorso passa a pochi metri dalla D504 per circa 40 m, e gli ultimi 200 m seguono il Chemin de Vallauris, una stradina residenziale: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  {
    id: 'provence-pointe-grenier-la-madrague',
    key: 'o9336882',
    osmRelation: 9336882,
    name: 'Pointe Grenier from La Madrague',
    slug: 'pointe-grenier-from-la-madrague',
    itName: 'Pointe Grenier da La Madrague',
    gloss: 'a short there-and-back on the coast path from La Madrague at Saint-Cyr-sur-Mer to the Pointe Grenier',
    pageName: 'Sentier patrimonial de la Pointe Grenier',
    page: 'https://www.openstreetmap.org/relation/9336882',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Sentier patrimonial de la Pointe Grenier» · Ville de Saint-Cyr-sur-Mer · OpenStreetMap relation 9336882',
    area: 'La Madrague – Sentier du littoral – Pointe Grenier (Saint-Cyr-sur-Mer)',
    km1: 1.9,
    distance: 1.9,
    elevation: 43,
    hours: '0.5',
    comment: 'OSM-only waymarked route: relation 9336882 «Sentier patrimonial de la Pointe Grenier» (alt_name Sentier du littoral), operator Ville de Saint-Cyr-sur-Mer (yellow bar, local network), from La Madrague to the Pointe Grenier, linear, built as the same-path there-and-back; no figures are published, so the 1.9 km, 43 m and 0:30 h are measured by ORMA on the doubled line (drawn 1.81 km), between sea level and 31 m. Commune: Saint-Cyr-sur-Mer (Var). Protected areas: 70 m in the outer zone (aire d’adhésion) of the Parc national des Calanques, no dog rule. Roads: none; path (1.74 km) and 70 m of steps, partly on the Sentier du littoral de Saint-Cyr à Bandol. OSM: no mountain_hiking (T2). No cliff path in the ways or landmarks. Shade 38%. A coastal path, nature. Dog rule: none found; no municipal order was found for Saint-Cyr-sur-Mer.',
    startLabel: 'La Madrague (Saint-Cyr-sur-Mer), about 250 m from the Parking Hameau de la Madrague, the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start at La Madrague in Saint-Cyr-sur-Mer, about 250 m from the Parking Hameau de la Madrague, where the waymarked route begins.',
      sequence: 'From La Madrague, follow the yellow waymarks along a short gravel path and then, for about 130 m, the Sentier du littoral de Saint-Cyr à Bandol. Leave it on a dirt path and follow it for about 500 m to the Pointe Grenier, the end of the waymarked route, about 0.9 km from the start. Come back the same way.',
      switches: 'Gravel path; Sentier du littoral de Saint-Cyr à Bandol (about 130 m); dirt path to the Pointe Grenier (about 0.9 km); back the same way.'
    },
    routeNumbers: 'From La Madrague, follow the yellow waymarks along the Sentier du littoral de Saint-Cyr à Bandol and then a dirt path out to the Pointe Grenier, and back the same way.',
    shapeNote: 'The waymarked Sentier patrimonial de la Pointe Grenier walked out and back from La Madrague to the Pointe Grenier, as measured on the waymarked route (1.9 km, 43 m of climb, 0:30 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 1.9 km there and back, 43 m of climb, 0:30 h, between sea level and 31 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 9336882, operator Ville de Saint-Cyr-sur-Mer).',
    photo: null,
    photoWanted: 'the coast path on the Pointe Grenier with the sea and the bay of La Madrague',
    shade: 38,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Coast path',
    shadeDesc: 'Some shade (about two-fifths of the walk); much of the path is open to the sun by the sea.',
    terrainDesc: 'A short gravel and dirt path, with a few steps, leaves La Madrague along the coast, briefly on the Sentier du littoral towards Bandol, and runs out to the Pointe Grenier, a headland just above the sea.',
    waterDesc: NO_WATER,
    dogNotes: 'The path is short and close to the sea and the beach at La Madrague: keep your dog close where other walkers pass on the narrow coast path.',
    tips: 'Start at La Madrague, about 250 m from the Parking Hameau de la Madrague: 1.9 km with 43 m of climb, 0:30 h as measured on the waymarked route. Best outside the summer heat.',
    desc: 'A short there-and-back on the coast path from La Madrague at Saint-Cyr-sur-Mer out to the Pointe Grenier: 1.9 km, 0:30 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 9336882 «Sentier patrimonial de la Pointe Grenier», operator Ville de Saint-Cyr-sur-Mer: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)'
    ],
    links: [
      { label: 'OpenStreetMap: Sentier patrimonial de la Pointe Grenier', url: 'https://www.openstreetmap.org/relation/9336882' }
    ],
    line: { guidefile: 'provence-5/o9336882.gpx', km: 1.81, ascent: 43, time: '0:30', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno sul sentiero costiero da La Madrague a Saint-Cyr-sur-Mer fino alla Pointe Grenier',
      desc: 'Un breve andata e ritorno sul sentiero costiero da La Madrague a Saint-Cyr-sur-Mer fino alla Pointe Grenier: 1,9 km, 0:30 h come misurato sul percorso segnato.',
      tips: 'Parti da La Madrague, a circa 250 m dal Parking Hameau de la Madrague: 1,9 km con 43 m di dislivello, 0:30 h come misurato sul percorso segnato. Meglio fuori dal caldo estivo.',
      terrainType: 'Sentiero costiero',
      shadeDesc: 'Un po’ d’ombra (circa due quinti del percorso); gran parte del sentiero è al sole, vicino al mare.',
      terrainDesc: 'Un breve sentiero di ghiaia e terra, con qualche gradino, lascia La Madrague lungo la costa, per un tratto sul Sentier du littoral verso Bandol, e arriva alla Pointe Grenier, un promontorio appena sopra il mare.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il sentiero è breve e vicino al mare e alla spiaggia di La Madrague: tieni il cane vicino dove incroci altri escursionisti sullo stretto sentiero costiero.',
      startLabel: 'La Madrague (Saint-Cyr-sur-Mer), a circa 250 m dal Parking Hameau de la Madrague, l’inizio del percorso segnato',
      start: 'Parti da La Madrague a Saint-Cyr-sur-Mer, a circa 250 m dal Parking Hameau de la Madrague, dove inizia il percorso segnato.',
      sequence: 'Da La Madrague segui i segnavia gialli lungo un breve sentiero di ghiaia e poi, per circa 130 m, il Sentier du littoral de Saint-Cyr à Bandol. Lascialo per un sentiero in terra e seguilo per circa 500 m fino alla Pointe Grenier, la fine del percorso segnato, a circa 0,9 km dalla partenza. Torna indietro per la stessa strada.',
      switches: 'Sentiero di ghiaia; Sentier du littoral de Saint-Cyr à Bandol (circa 130 m); sentiero in terra fino alla Pointe Grenier (circa 0,9 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },
  {
    id: 'provence-plage-des-engraviers-saint-cyr',
    key: 'o9369812',
    osmRelation: 9369812,
    name: 'Plage des Engraviers from the Baie de la Moutte',
    slug: 'plage-des-engraviers-from-the-baie-de-la-moutte',
    itName: 'Plage des Engraviers dalla Baie de la Moutte',
    gloss: 'a short, shady there-and-back at Saint-Cyr-sur-Mer from the Baie de la Moutte along a track and a path to the Plage des Engraviers',
    pageName: 'Sentier des Engraviers',
    page: 'https://www.openstreetmap.org/relation/9369812',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Sentier des Engraviers» · Ville de Saint-Cyr-sur-Mer · OpenStreetMap relation 9369812',
    area: 'Baie de la Moutte – Plage des Engraviers (Saint-Cyr-sur-Mer)',
    km1: 2.5,
    distance: 2.5,
    elevation: 112,
    hours: '1',
    comment: 'OSM-only waymarked route: relation 9369812 «Sentier des Engraviers», operator Ville de Saint-Cyr-sur-Mer (yellow bar on white, local network), from the Baie de la Moutte to the Plage des Engraviers (from/to tags), linear, built as the same-path there-and-back; no figures are published, so the 2.5 km, 112 m and 1:00 h are measured by ORMA on the doubled line (drawn 2.47 km), between 11 m and 79 m. Commune: Saint-Cyr-sur-Mer (Var). Protected areas: none on the line. Roads: none; unpaved track (2.07 km) and path (0.39 km). OSM: no mountain_hiking (T2). No cliff path in the ways or landmarks. Shade 100%. The facts name no place at the line’s first point (nearest: Chemin des Chasseurs bus stop, 480 m); the start is taken as the Baie de la Moutte from the relation’s from tag. Dog rule: none found; no municipal order was found for Saint-Cyr-sur-Mer.',
    startLabel: 'The Baie de la Moutte end of the waymarked route (Saint-Cyr-sur-Mer), the route’s start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Baie de la Moutte end of the Sentier des Engraviers in Saint-Cyr-sur-Mer, the route’s start.',
      sequence: 'From the start at the Baie de la Moutte, follow the yellow waymarks along an unpaved track for about 1 km. Then a path of about 200 m leads on to the Plage des Engraviers, the end of the waymarked route, about 1.2 km from the start. Come back the same way.',
      switches: 'Unpaved track (about 1 km); path (about 200 m) to the Plage des Engraviers; back the same way.'
    },
    routeNumbers: 'From the Baie de la Moutte, follow the yellow waymarks of the Sentier des Engraviers along the track and then the path to the Plage des Engraviers, and back the same way.',
    shapeNote: 'The waymarked Sentier des Engraviers walked out and back from the Baie de la Moutte to the Plage des Engraviers, as measured on the waymarked route (2.5 km, 112 m of climb, 1:00 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 2.5 km there and back, 112 m of climb, 1:00 h, between 11 m and 79 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 9369812, operator Ville de Saint-Cyr-sur-Mer).',
    photo: null,
    photoWanted: 'the shaded track above the sea or the Plage des Engraviers at the end of the path',
    shade: 100,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT_SHADED[0]
    ],
    terrainType: 'Unpaved track and coast path',
    shadeDesc: 'Shaded almost all the way along the track and path.',
    terrainDesc: 'An unpaved track runs for about a kilometre near the coast of Saint-Cyr-sur-Mer, then a short path leads on to the Plage des Engraviers. The climbs are short and gentle.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk ends at a beach: keep your dog on a lead there if other people are on the sand.',
    tips: 'Start at the Baie de la Moutte end of the route: 2.5 km with 112 m of climb, 1:00 h as measured on the waymarked route.',
    desc: 'A short, shady there-and-back at Saint-Cyr-sur-Mer from the Baie de la Moutte along a track and a path to the Plage des Engraviers: 2.5 km, 1:00 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 9369812 «Sentier des Engraviers», operator Ville de Saint-Cyr-sur-Mer: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)'
    ],
    links: [
      { label: 'OpenStreetMap: Sentier des Engraviers', url: 'https://www.openstreetmap.org/relation/9369812' }
    ],
    line: { guidefile: 'provence-5/o9369812.gpx', km: 2.47, ascent: 112, time: '1:00', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno all’ombra a Saint-Cyr-sur-Mer dalla Baie de la Moutte lungo una pista e un sentiero fino alla Plage des Engraviers',
      desc: 'Un breve andata e ritorno all’ombra a Saint-Cyr-sur-Mer dalla Baie de la Moutte lungo una pista e un sentiero fino alla Plage des Engraviers: 2,5 km, 1:00 h come misurato sul percorso segnato.',
      tips: 'Parti dall’estremità del percorso alla Baie de la Moutte: 2,5 km con 112 m di dislivello, 1:00 h come misurato sul percorso segnato.',
      terrainType: 'Pista sterrata e sentiero costiero',
      shadeDesc: 'Quasi tutto all’ombra lungo la pista e il sentiero.',
      terrainDesc: 'Una pista sterrata corre per circa un chilometro vicino alla costa di Saint-Cyr-sur-Mer, poi un breve sentiero porta alla Plage des Engraviers. Le salite sono brevi e dolci.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso finisce su una spiaggia: lì tieni il cane al guinzaglio se c’è gente sulla sabbia.',
      startLabel: 'L’estremità del percorso segnato alla Baie de la Moutte (Saint-Cyr-sur-Mer), l’inizio del percorso',
      start: 'Parti dall’estremità del Sentier des Engraviers alla Baie de la Moutte, a Saint-Cyr-sur-Mer, l’inizio del percorso.',
      sequence: 'Dalla partenza alla Baie de la Moutte segui i segnavia gialli lungo una pista sterrata per circa 1 km. Poi un sentiero di circa 200 m porta alla Plage des Engraviers, la fine del percorso segnato, a circa 1,2 km dalla partenza. Torna indietro per la stessa strada.',
      switches: 'Pista sterrata (circa 1 km); sentiero (circa 200 m) fino alla Plage des Engraviers; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT_SHADED[1]
      ]
    }
  },
  {
    id: 'provence-notre-dame-de-consolation-jouques',
    key: 'o9517881',
    osmRelation: 9517881,
    name: 'Notre-Dame-de-Consolation chapel and the Chemin des Bourgades from Jouques',
    slug: 'notre-dame-de-consolation-chapel-and-the-chemin-des-bourgades-from-jouques',
    itName: 'Cappella di Notre-Dame-de-Consolation e Chemin des Bourgades da Jouques',
    gloss: 'a there-and-back from the Église Saint-Pierre in Jouques on shady tracks to the chapel of Notre-Dame de Consolation and on along the Chemin des Bourgades to the end of the waymarked route',
    pageName: 'Chapelle Notre-Dame-de-Consolation',
    page: 'https://www.openstreetmap.org/relation/9517881',
    loop: true,
    shape: 'out-and-back',
    quote: 'Itinéraire balisé «Chapelle Notre-Dame-de-Consolation» · Fédération française de la randonnée pédestre · OpenStreetMap relation 9517881',
    area: 'Église Saint-Pierre – Notre-Dame de Consolation – Chemin des Bourgades (Jouques)',
    km1: 10,
    distance: 10,
    elevation: 208,
    hours: '3',
    comment: 'OSM-only waymarked route: relation 9517881 «Chapelle Notre-Dame-de-Consolation», operator Fédération française de la randonnée pédestre (PR, yellow bar on white, local network, roundtrip=no), from Jouques to the chapel; its description says it starts and ends on the GR9 (white and red waymarks) and gives 9 km (distance tag, taken as the there-and-back; the measured line is 10.0 km). No published page; the 10.0 km, 208 m and 3:00 h are measured by ORMA on the doubled line (drawn 9.98 km), between 268 m and 361 m. The line goes on past the chapel (km 2.6) for about 2.4 km to its end on the Chemin des Bourgades (about 5.0 km), where the walk turns round. Commune: Jouques (Bouches-du-Rhône). Protected areas: none on the line. Roads: no tertiary or bigger; 2.12 km of the Chemin des Bourgades (unclassified, about 1.06 km each way at the far end) and 560 m of the Chemin de Derrière l’Église (residential, tarmac, at the start): 2.68 km of 9.96 km (27%); the rest is track (6.58 km) and path (0.70 km). OSM: no mountain_hiking (T2). Shade 88%. Dog rule: none found; no municipal order was found for Jouques, and the Département des Bouches-du-Rhône’s estates guide has none.',
    startLabel: 'The Église Saint-Pierre in Jouques (Jouques), the start of the waymarked route',
    guidance: {
      mode: 'landmarks',
      start: 'Start by the Église Saint-Pierre in Jouques, next to the Jouques - Église bus stop.',
      sequence: 'From the Église Saint-Pierre, follow the Chemin de Derrière l’Église, a tarmac lane, for about 280 m, then a path for about 350 m. Carry on along a track for about 2 km to the chapel of Notre-Dame de Consolation, at about 2.6 km. Follow the Chemin Notre Dame de Consolation, a track, for about 1.3 km more, then the Chemin des Bourgades, a minor road, for about 1 km to the end of the waymarked route, about 5 km from the start. Come back the same way to Jouques.',
      switches: 'Chemin de Derrière l’Église (280 m); path (350 m); track to Notre-Dame de Consolation (about 2.6 km); Chemin Notre Dame de Consolation track (1.3 km); Chemin des Bourgades to the end of the route (about 5 km); back the same way.'
    },
    routeNumbers: 'From the Église Saint-Pierre in Jouques, follow the PR waymarks (yellow bar), with the GR9’s white and red waymarks at the start as the route’s description says, along tracks to the chapel of Notre-Dame de Consolation, then on along the Chemin des Bourgades to the end of the route, and back the same way.',
    shapeNote: 'The waymarked Chapelle Notre-Dame-de-Consolation route walked out and back from Jouques past the chapel to its end on the Chemin des Bourgades, as measured on the waymarked route (10 km, 208 m of climb, 3:00 h).',
    elevationText: 'Measured by ORMA on the waymarked route: 10 km there and back, 208 m of climb, 3:00 h, between 268 m and 361 m. No figures are published for this route; the stored line is the waymarked route in OpenStreetMap (relation 9517881, operator Fédération française de la randonnée pédestre).',
    photo: null,
    photoWanted: 'the chapel of Notre-Dame de Consolation with the track through the woods above Jouques',
    shade: 88,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT_SHADED[0],
      'The last kilometre out, and the first back, follows the Chemin des Bourgades, a minor road, and the walk starts on a tarmac lane in the village: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Tracks, a short path and a minor road',
    shadeDesc: 'Mostly shaded (nearly nine-tenths of the walk) along the tracks to the chapel and beyond.',
    terrainDesc: 'A lane and a short path leave the village of Jouques behind its church, then wide tracks climb gently to the chapel of Notre-Dame de Consolation. The route goes on along the Chemin Notre Dame de Consolation, a track, and ends on the Chemin des Bourgades, a minor road.',
    waterDesc: NO_WATER,
    dogNotes: 'The walk starts in the village streets of Jouques and ends on a minor road: keep your dog on a lead at both ends.',
    tips: 'Start by the Église Saint-Pierre in Jouques: 10 km with 208 m of climb, 3:00 h as measured on the waymarked route. For a shorter walk you can turn round at the chapel. ' + NATIONAL_LEAD,
    desc: 'A there-and-back from Jouques on shady tracks to the chapel of Notre-Dame de Consolation and on to the end of the waymarked route on the Chemin des Bourgades: 10 km, 3:00 h as measured on the waymarked route.',
    sources: [
      'OpenStreetMap relation 9517881 «Chapelle Notre-Dame-de-Consolation», operator Fédération française de la randonnée pédestre: the waymarked line; figures measured by ORMA on that line (owner rules: an officially kept OSM route is a source; measured figures allowed)'
    ],
    links: [
      { label: 'OpenStreetMap: Chapelle Notre-Dame-de-Consolation', url: 'https://www.openstreetmap.org/relation/9517881' }
    ],
    line: { guidefile: 'provence-5/o9517881.gpx', km: 9.98, ascent: 208, time: '3:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dall’Église Saint-Pierre di Jouques su piste ombreggiate fino alla cappella di Notre-Dame de Consolation e oltre lungo il Chemin des Bourgades fino alla fine del percorso segnato',
      desc: 'Un andata e ritorno da Jouques su piste ombreggiate fino alla cappella di Notre-Dame de Consolation e oltre fino alla fine del percorso segnato sul Chemin des Bourgades: 10 km, 3:00 h come misurato sul percorso segnato.',
      tips: 'Parti dall’Église Saint-Pierre di Jouques: 10 km con 208 m di dislivello, 3:00 h come misurato sul percorso segnato. Per un giro più corto puoi tornare indietro alla cappella. ' + NATIONAL_LEAD_IT,
      terrainType: 'Piste, un breve sentiero e una strada secondaria',
      shadeDesc: 'Quasi tutto all’ombra (quasi nove decimi del percorso) lungo le piste fino alla cappella e oltre.',
      terrainDesc: 'Una stradina e un breve sentiero lasciano il paese di Jouques dietro la chiesa, poi ampie piste salgono dolcemente fino alla cappella di Notre-Dame de Consolation. Il percorso prosegue sul Chemin Notre Dame de Consolation, una pista, e finisce sul Chemin des Bourgades, una strada secondaria.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Il percorso parte dalle strade del paese di Jouques e finisce su una strada secondaria: tieni il cane al guinzaglio a entrambe le estremità.',
      startLabel: 'L’Église Saint-Pierre di Jouques (Jouques), l’inizio del percorso segnato',
      start: 'Parti dall’Église Saint-Pierre di Jouques, accanto alla fermata del bus Jouques - Église.',
      sequence: 'Dall’Église Saint-Pierre segui il Chemin de Derrière l’Église, una stradina asfaltata, per circa 280 m, poi un sentiero per circa 350 m. Prosegui su una pista per circa 2 km fino alla cappella di Notre-Dame de Consolation, a circa 2,6 km. Segui il Chemin Notre Dame de Consolation, una pista, per circa altri 1,3 km, poi il Chemin des Bourgades, una strada secondaria, per circa 1 km fino alla fine del percorso segnato, a circa 5 km dalla partenza. Torna indietro per la stessa strada fino a Jouques.',
      switches: 'Chemin de Derrière l’Église (280 m); sentiero (350 m); pista fino a Notre-Dame de Consolation (circa 2,6 km); pista del Chemin Notre Dame de Consolation (1,3 km); Chemin des Bourgades fino alla fine del percorso (circa 5 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT_SHADED[1],
        'L’ultimo chilometro all’andata, e il primo al ritorno, segue il Chemin des Bourgades, una strada secondaria, e il percorso parte su una stradina asfaltata in paese: lì tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  }
];

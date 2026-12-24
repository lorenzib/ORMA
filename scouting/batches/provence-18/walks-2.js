'use strict';
// Provence batch 18, walks-2: GR stretches in the Var (GR 9 round Rocbaron, Carnoules, Pignans and Signes; the GR from
// Fontrouvière to Le Revest-les-Eaux across the Signes plateau) and the Via Aurelia in the Estérel, each walked there and
// back on the same path. Written from the b18 fact packets (21 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
  '06': ['In summer (from about mid-June to the end of September) access to the Alpes-Maritimes massifs is banned on red fire-risk days: check the next day’s map after 6 pm on risque-prevention-incendie.fr/alpes-maritimes before you go',
         'D’estate (da metà giugno circa a fine settembre) nei giorni di rischio incendi rosso l’accesso ai massicci delle Alpi Marittime è vietato: controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/alpes-maritimes prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const NO_WATER = 'No water point is given for this stretch. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo tratto non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';

const SHADE_NA = 'Shade is not measured on this stretch: expect open, sunny ground in places.';
const SHADE_NA_IT = 'L’ombra non è misurata su questo tratto: aspettati tratti aperti e al sole.';

const NO_RULE = 'no dog rule found for the communes; no board lead rule';
const OWNER = 'owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back';

const gr = (id, pageName) => ({
  osmRelation: id,
  pageName,
  page: `https://www.openstreetmap.org/relation/${id}`,
  quote: `Itinéraire balisé «${pageName}» · FFRP (réseau GR) · OpenStreetMap relation ${id}`,
  src: `OpenStreetMap relation ${id} «${pageName}» (network nwn: national GR network, waymarked by the FFRP): the waymarked line; figures measured by ORMA on that line (${OWNER})`,
  link: { label: `OpenStreetMap: ${pageName}`, url: `https://www.openstreetmap.org/relation/${id}` },
});
const shapeNote = (route, dest) => `A there-and-back on one stretch of ${route}: out to ${dest} and back the same way; figures measured by ORMA on the waymarked line.`;
const elevText = (km, up, t, lo, hi, route, id, dest) => `Measured by ORMA on the waymarked route: ${km} km there and back, ${up} m of climb, ${t} h, between ${lo} m and ${hi} m. No figures are published for this stretch; the stored line is ${route} in OpenStreetMap (relation ${id}), walked out to ${dest} and back.`;

const GR9 = gr(11173066, 'GR 9 – Du Jura à la Méditerranée, Saint-Zacharie – Port-Grimaud');
const GR9_ROUTE = 'the GR 9 (Du Jura à la Méditerranée)';
const GRF = gr(15966597, 'GR, Fontrouvière – Le Revest-les-Eaux');
const GRF_ROUTE = 'the GR (red-and-white waymarks) from Fontrouvière to Le Revest-les-Eaux';
const VA = gr(15966602, 'Via Aurelia, Théoule - Col Notre-Dame');
const VA_ROUTE = 'the Via Aurelia (national GR network)';

const pick = o => ({ osmRelation: o.osmRelation, pageName: o.pageName, page: o.page, quote: o.quote });

const ESTEREL_LEAD = 'Keep your dog on a lead for most of the walk: most of it runs through the Département des Alpes-Maritimes’ Parc naturel départemental de l’Estérel, whose rules ask for a lead all year (“tenus en laisse toute l’année”).';
const ESTEREL_LEAD_IT = 'Tieni il cane al guinzaglio per quasi tutto il percorso: gran parte del tratto attraversa il parco dipartimentale dell’Estérel delle Alpi Marittime, il cui regolamento chiede il guinzaglio tutto l’anno (“tenus en laisse toute l’année”).';
const ESTEREL_SRC = 'Département des Alpes-Maritimes, règlement du parc naturel départemental de l’Estérel (arrêté of 17 December 2019), art. 6: dogs on a lead all year';
const ESTEREL_LINK = { label: 'Rules of the Parc naturel départemental de l’Estérel (PDF)', url: 'https://explorateursdesparcs.departement06.fr/sites/explorateurs_des_parcs/files/media/downloads/reglement_parc_de_lesterel.pdf' };

module.exports = [
  // ---------------------------------------------------------------- gr11173066-1
  {
    id: 'provence-pilon-saint-clement-from-rocbaron-gr9',
    key: 'gr11173066-1',
    ...pick(GR9),
    name: 'Pilon Saint-Clément from Rocbaron',
    slug: 'pilon-saint-clement-from-rocbaron',
    itName: 'Pilon Saint-Clément da Rocbaron',
    gloss: 'a there-and-back from Rocbaron on the GR 9, up the Ancien Chemin de Cuers track to the Col de la Bigue and on a path to the summit of the Pilon Saint-Clément',
    loop: true,
    shape: 'out-and-back',
    area: 'Rocbaron – Ancien Chemin de Cuers – Col de la Bigue – Pilon Saint-Clément (Rocbaron, Néoules)',
    km1: 10.2,
    distance: 10.2,
    elevation: 407,
    hours: '3.75',
    comment: `GR stage as a there-and-back: one stretch of the GR 9 (OSM relation 11173066, red-and-white waymarks, description «Du Jura à la Méditerranée, Saint-Zacharie - Port-Grimaud»), walked from the car park by Rocbaron village out to the Pilon Saint-Clément (705 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 10.2 km, 407 m and 3:45 h are measured by ORMA (one way 5.12 km), between 340 m and 678 m. Communes: Rocbaron and Néoules (Var). Protected areas: none on the line. Roads: 131 m of tertiary or bigger counting both ways (the Avenue Marcel le Bihan at the start); quiet lanes 16% (the first 560 m of the Ancien Chemin de Cuers); the rest is unpaved track and 1.3 km of path. OSM: no mountain_hiking (T2) on the line (1.27 km hiking one way), so no caution line. ${NO_RULE}.`,
    startLabel: 'The car park by Rocbaron village, where the walk joins the GR 9',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by Rocbaron village, about 200 m from the Église Saint-Sauveur.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 9 along the Avenue Marcel le Bihan for about 70 m, then a short residential lane and the Ancien Chemin de Cuers, a tarmac lane for about 550 m. At about 0.7 km the Ancien Chemin de Cuers becomes an unpaved track: follow it for about 2.3 km to the Col de la Bigue, with its information boards, at about 3.1 km. Cross a short service road and follow a dirt track for about 700 m. At about 3.9 km a path takes over and climbs for about 1.3 km to the summit of the Pilon Saint-Clément (705 m), about 5.1 km from the start. Turn round at the Pilon Saint-Clément and walk back the same way.',
      switches: 'Avenue Marcel le Bihan and lane (0.2 km); Ancien Chemin de Cuers, tarmac then track, to the Col de la Bigue (about 3.1 km); dirt track (0.7 km); path up to the Pilon Saint-Clément (about 5.1 km); back the same way.'
    },
    routeNumbers: 'From the car park by Rocbaron, follow the red-and-white waymarks of the GR 9 up the Ancien Chemin de Cuers to the Col de la Bigue, then on the path to the Pilon Saint-Clément; come back the same way.',
    shapeNote: shapeNote(GR9_ROUTE, 'the Pilon Saint-Clément'),
    elevationText: elevText(10.2, 407, '3:45', 340, 678, GR9_ROUTE, 11173066, 'the Pilon Saint-Clément'),
    photo: null,
    photoWanted: 'the view from the summit of the Pilon Saint-Clément, or the GR 9 track near the Col de la Bigue',
    shade: 53,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Forest tracks and a hill path',
    shadeDesc: "Partly shaded: about 55% of the way runs through woodland, the rest is open",
    terrainDesc: 'After a short stretch of lanes out of Rocbaron, the GR 9 follows the long unpaved track of the Ancien Chemin de Cuers up to the Col de la Bigue. A dirt track and then a path climb the last 1.3 km to the Pilon Saint-Clément, a summit above Rocbaron and Néoules.',
    waterDesc: NO_WATER,
    dogNotes: 'The first 70 m follow the Avenue Marcel le Bihan, a through road, and the next 600 m are tarmac lanes: keep your dog on a short lead until the track begins.',
    tips: 'Start at the car park by Rocbaron village: 10.2 km with 407 m of climb, 3:45 h there and back as measured on the waymarked route. Best outside the summer heat.',
    desc: 'A there-and-back from Rocbaron on the GR 9, up the Ancien Chemin de Cuers to the Col de la Bigue and on to the Pilon Saint-Clément: 10.2 km, 3:45 h there and back, as measured on the waymarked route.',
    sources: [GR9.src],
    links: [GR9.link],
    line: { guidefile: 'provence-18/gr11173066-1.gpx', km: 10.24, ascent: 407, time: '3:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Rocbaron sul GR 9, su per la pista dell’Ancien Chemin de Cuers fino al Col de la Bigue e per sentiero fino alla cima del Pilon Saint-Clément',
      desc: 'Un andata e ritorno da Rocbaron sul GR 9, su per l’Ancien Chemin de Cuers fino al Col de la Bigue e poi al Pilon Saint-Clément: 10,2 km, 3:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio vicino al paese di Rocbaron: 10,2 km con 407 m di dislivello, 3:45 h andata e ritorno come misurato sul percorso segnato. Meglio fuori dal caldo estivo.',
      terrainType: 'Piste forestali e un sentiero in collina',
      shadeDesc: "In parte all’ombra: circa il 55% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Dopo un breve tratto di stradine fuori da Rocbaron, il GR 9 segue la lunga pista sterrata dell’Ancien Chemin de Cuers fino al Col de la Bigue. Una pista in terra e poi un sentiero salgono gli ultimi 1,3 km fino al Pilon Saint-Clément, una cima sopra Rocbaron e Néoules.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'I primi 70 m seguono l’Avenue Marcel le Bihan, una strada di passaggio, e i 600 m dopo sono stradine asfaltate: tieni il cane al guinzaglio corto finché non comincia la pista.',
      startLabel: 'Il parcheggio vicino al paese di Rocbaron, dove il percorso prende il GR 9',
      start: 'Parti dal parcheggio vicino al paese di Rocbaron, a circa 200 m dall’Église Saint-Sauveur.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 9 lungo l’Avenue Marcel le Bihan per circa 70 m, poi una breve stradina residenziale e l’Ancien Chemin de Cuers, asfaltato per circa 550 m. A circa 0,7 km l’Ancien Chemin de Cuers diventa una pista sterrata: seguila per circa 2,3 km fino al Col de la Bigue, con i suoi pannelli informativi, a circa 3,1 km. Attraversa una breve strada di servizio e segui una pista in terra per circa 700 m. A circa 3,9 km comincia un sentiero che sale per circa 1,3 km fino alla cima del Pilon Saint-Clément (705 m), a circa 5,1 km dalla partenza. Al Pilon Saint-Clément torna indietro per la stessa strada.',
      switches: 'Avenue Marcel le Bihan e stradina (0,2 km); Ancien Chemin de Cuers, prima asfalto poi pista, fino al Col de la Bigue (circa 3,1 km); pista in terra (0,7 km); sentiero fino al Pilon Saint-Clément (circa 5,1 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },
  // ---------------------------------------------------------------- gr11173066-2
  {
    id: 'provence-colle-de-terre-blanche-from-carnoules-gr9',
    key: 'gr11173066-2',
    ...pick(GR9),
    name: 'Colle de Terre Blanche from Carnoules',
    slug: 'colle-de-terre-blanche-from-carnoules',
    itName: 'Colle de Terre Blanche da Carnoules',
    gloss: 'a there-and-back from a car park in Carnoules on the GR 9, along forest tracks and a rocky path past the Pas de la Foux to the Colle de Terre Blanche',
    loop: true,
    shape: 'out-and-back',
    area: 'Chemin du Colonel Parnière – Chemin du Pey Pelas – Pas de la Foux – Colle de Terre Blanche (Carnoules, Besse-sur-Issole, Puget-Ville, Sainte-Anastasie-sur-Issole)',
    km1: 10.4,
    distance: 10.4,
    elevation: 300,
    hours: '3.5',
    comment: `GR stage as a there-and-back: one stretch of the GR 9 (OSM relation 11173066, red-and-white waymarks, description «Du Jura à la Méditerranée, Saint-Zacharie - Port-Grimaud»), walked from a car park in Carnoules out to the Colle de Terre Blanche (480 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 10.4 km, 300 m and 3:30 h are measured by ORMA (one way 5.21 km), between 238 m and 474 m. Communes: Carnoules, Besse-sur-Issole, Puget-Ville and Sainte-Anastasie-sur-Issole (Var). Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; no quiet lanes (0%); 2.9 km of track, then 2.3 km of rocky path one way. OSM: no sac_scale on the line, no mountain_hiking (T2), so no caution line. ${NO_RULE}.`,
    startLabel: 'A car park on the GR 9 in Carnoules, at the start of the Chemin du Colonel Parnière',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the GR 9 in Carnoules, where the Chemin du Colonel Parnière track begins.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 9 along the Chemin du Colonel Parnière, a track, for about 800 m, then the Chemin du Pey Pelas track for about 1 km. At about 1.8 km carry on along an unnamed track for about 1.1 km. At about 2.9 km the GR leaves the tracks for a rocky path: follow it past the Pas de la Foux at about 3.6 km and on for about 1.6 km more to the Colle de Terre Blanche (480 m), about 5.2 km from the start. Turn round at the Colle de Terre Blanche and walk back the same way.',
      switches: 'Chemin du Colonel Parnière (0.8 km); Chemin du Pey Pelas (1 km); unnamed track (1.1 km); rocky path past the Pas de la Foux (about 3.6 km) to the Colle de Terre Blanche (about 5.2 km); back the same way.'
    },
    routeNumbers: 'From the car park in Carnoules, follow the red-and-white waymarks of the GR 9 along the Chemin du Colonel Parnière and the Chemin du Pey Pelas, then up the rocky path past the Pas de la Foux to the Colle de Terre Blanche; come back the same way.',
    shapeNote: shapeNote(GR9_ROUTE, 'the Colle de Terre Blanche'),
    elevationText: elevText(10.4, 300, '3:30', 238, 474, GR9_ROUTE, 11173066, 'the Colle de Terre Blanche'),
    photo: null,
    photoWanted: 'the rocky GR 9 path near the Pas de la Foux, or the view from the Colle de Terre Blanche',
    shade: 60,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The second half is a rocky path for about 2.3 km each way: check your dog’s paws on the way back'
    ],
    terrainType: 'Forest tracks and a rocky hill path',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'The GR 9 leaves Carnoules on the Chemin du Colonel Parnière and the Chemin du Pey Pelas, two unpaved tracks, with no tarmac at all. The second half is a rocky path over the hills shared by Carnoules, Besse-sur-Issole, Puget-Ville and Sainte-Anastasie-sur-Issole, past the Pas de la Foux to the Colle de Terre Blanche.',
    waterDesc: NO_WATER,
    dogNotes: 'There is no road on this stretch, but the last 2.3 km are on rock that gets very hot in the sun: walk it early and let your dog rest in the shade.',
    tips: 'Start at the car park on the GR 9 in Carnoules: 10.4 km with 300 m of climb, 3:30 h there and back as measured on the waymarked route. Best in spring, autumn and winter.',
    desc: 'A there-and-back from Carnoules on the GR 9, along forest tracks and a rocky path past the Pas de la Foux to the Colle de Terre Blanche: 10.4 km, 3:30 h there and back, as measured on the waymarked route.',
    sources: [GR9.src],
    links: [GR9.link],
    line: { guidefile: 'provence-18/gr11173066-2.gpx', km: 10.42, ascent: 300, time: '3:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio a Carnoules sul GR 9, lungo piste forestali e un sentiero roccioso oltre il Pas de la Foux fino alla Colle de Terre Blanche',
      desc: 'Un andata e ritorno da Carnoules sul GR 9, lungo piste forestali e un sentiero roccioso oltre il Pas de la Foux fino alla Colle de Terre Blanche: 10,4 km, 3:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR 9 a Carnoules: 10,4 km con 300 m di dislivello, 3:30 h andata e ritorno come misurato sul percorso segnato. Meglio in primavera, autunno e inverno.',
      terrainType: 'Piste forestali e un sentiero roccioso in collina',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Il GR 9 lascia Carnoules sul Chemin du Colonel Parnière e sul Chemin du Pey Pelas, due piste sterrate, senza asfalto. La seconda metà è un sentiero roccioso sulle colline tra Carnoules, Besse-sur-Issole, Puget-Ville e Sainte-Anastasie-sur-Issole, oltre il Pas de la Foux fino alla Colle de Terre Blanche.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Su questo tratto non ci sono strade, ma gli ultimi 2,3 km sono su roccia che al sole scotta: percorrili presto e lascia riposare il cane all’ombra.',
      startLabel: 'Un parcheggio sul GR 9 a Carnoules, all’inizio del Chemin du Colonel Parnière',
      start: 'Parti dal parcheggio sul GR 9 a Carnoules, dove comincia la pista del Chemin du Colonel Parnière.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 9 lungo il Chemin du Colonel Parnière, una pista, per circa 800 m, poi la pista del Chemin du Pey Pelas per circa 1 km. A circa 1,8 km prosegui su una pista senza nome per circa 1,1 km. A circa 2,9 km il GR lascia le piste per un sentiero roccioso: seguilo oltre il Pas de la Foux, a circa 3,6 km, e per altri 1,6 km circa fino alla Colle de Terre Blanche (480 m), a circa 5,2 km dalla partenza. Alla Colle de Terre Blanche torna indietro per la stessa strada.',
      switches: 'Chemin du Colonel Parnière (0,8 km); Chemin du Pey Pelas (1 km); pista senza nome (1,1 km); sentiero roccioso oltre il Pas de la Foux (circa 3,6 km) fino alla Colle de Terre Blanche (circa 5,2 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'La seconda metà è un sentiero roccioso per circa 2,3 km a tratta: al ritorno controlla le zampe del cane'
      ]
    }
  },
  // ---------------------------------------------------------------- gr11173066-4
  {
    id: 'provence-notre-dame-des-anges-from-pignans-gr9',
    key: 'gr11173066-4',
    ...pick(GR9),
    name: 'Notre-Dame des Anges from Pignans',
    slug: 'notre-dame-des-anges-from-pignans',
    itName: 'Notre-Dame des Anges da Pignans',
    gloss: 'a long there-and-back from Pignans on the GR 9, by lanes, the Chemin Saint Barthelemy and the Piste Vallon Notre-Dame, then up a path to the hilltop sanctuary of Notre-Dame des Anges',
    loop: true,
    shape: 'out-and-back',
    area: 'Pignans – Route de Notre-Dame-des-Anges – Chapelle Saint-Barthélemy – Piste Vallon Notre-Dame – Notre-Dame des Anges (Pignans)',
    km1: 14.7,
    distance: 14.7,
    elevation: 610,
    hours: '5.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 9 (OSM relation 11173066, red-and-white waymarks, description «Du Jura à la Méditerranée, Saint-Zacharie - Port-Grimaud»), walked from Pignans village out to Notre-Dame des Anges (768 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 14.7 km, 610 m and 5:15 h are measured by ORMA (one way 7.37 km), between 161 m and 760 m. Commune: Pignans (Var). Protected areas: none on the line. Roads: 136 m of tertiary or bigger counting both ways (the Route de Pigans at the start); quiet lanes 33% (the Chemin du Moulin and about 1.4 km of the Route de Notre-Dame-des-Anges, plus two short unclassified stretches), under half; the rest is track (2.2 km) and path (2.7 km) one way. OSM: no sac_scale on the line, no mountain_hiking (T2), so no caution line. ${NO_RULE}.`,
    startLabel: 'Pignans village, by the Place de la Foire car park',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Pignans village, about 130 m from the Place de la Foire car park.',
      sequence: 'From Pignans, follow the red-and-white waymarks of the GR 9 along the Route de Pigans for about 70 m, then the Chemin du Moulin, a tarmac lane, for about 400 m. At about 0.5 km turn onto the Route de Notre-Dame-des-Anges, a quiet road, and follow it for about 1.4 km, passing close to the Saint-Pierre stream at about 0.9 km. At about 1.9 km take the Chemin Saint Barthelemy, a track, for about 750 m; at about 2.7 km you pass close to the Chapelle Saint-Barthélemy on a short lane. At about 3 km follow the Piste Vallon Notre-Dame, an unpaved track, for about 1.4 km. At about 4.5 km a path takes over and climbs for about 2 km; at about 6.4 km cross a lane and carry on up the path to Notre-Dame des Anges, about 7.4 km from the start. Turn round at Notre-Dame des Anges and walk back the same way.',
      switches: 'Route de Pigans and Chemin du Moulin (0.5 km); Route de Notre-Dame-des-Anges (1.4 km); Chemin Saint Barthelemy, past the Chapelle Saint-Barthélemy (about 2.7 km); Piste Vallon Notre-Dame (1.4 km); path up, crossing a lane at about 6.4 km, to Notre-Dame des Anges (about 7.4 km); back the same way.'
    },
    routeNumbers: 'From Pignans, follow the red-and-white waymarks of the GR 9 along the Route de Notre-Dame-des-Anges, then up the Chemin Saint Barthelemy, the Piste Vallon Notre-Dame and the path to Notre-Dame des Anges; come back the same way.',
    shapeNote: shapeNote(GR9_ROUTE, 'Notre-Dame des Anges'),
    elevationText: elevText(14.7, 610, '5:15', 161, 760, GR9_ROUTE, 11173066, 'Notre-Dame des Anges'),
    photo: null,
    photoWanted: 'the sanctuary of Notre-Dame des Anges on its hilltop, or the GR 9 path climbing towards it',
    shade: 65,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'About 1.9 km of each leg near Pignans is on tarmac (the Route de Pigans, the Chemin du Moulin and the Route de Notre-Dame-des-Anges): keep your dog on a short lead and watch for cars'
    ],
    terrainType: 'Lanes, forest tracks and a hill path',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'The first 1.9 km leave Pignans on tarmac lanes past the Saint-Pierre stream. Tracks then follow the Chemin Saint Barthelemy past the Chapelle Saint-Barthélemy and up the Piste Vallon Notre-Dame, and a path climbs the last 3 km to the sanctuary of Notre-Dame des Anges on its hilltop.',
    waterDesc: NO_WATER,
    dogNotes: 'The start is on lanes out of Pignans, including a short stretch of the Route de Pigans: keep the lead on until the Chemin Saint Barthelemy. This is a long day of over 5 hours, so plan rests for your dog.',
    tips: 'Start in Pignans village, near the Place de la Foire car park: 14.7 km with 610 m of climb, 5:15 h there and back as measured on the waymarked route. A long walk: start early, and avoid hot summer days.',
    desc: 'A long there-and-back from Pignans on the GR 9, by lanes, forest tracks and a hill path up to the sanctuary of Notre-Dame des Anges: 14.7 km, 5:15 h there and back, as measured on the waymarked route.',
    sources: [GR9.src],
    links: [GR9.link],
    line: { guidefile: 'provence-18/gr11173066-4.gpx', km: 14.73, ascent: 610, time: '5:15', thereAndBack: true },
    it: {
      gloss: 'un lungo andata e ritorno da Pignans sul GR 9, per stradine, il Chemin Saint Barthelemy e la Piste Vallon Notre-Dame, poi su per un sentiero fino al santuario di Notre-Dame des Anges in cima alla collina',
      desc: 'Un lungo andata e ritorno da Pignans sul GR 9, per stradine, piste forestali e un sentiero in collina fino al santuario di Notre-Dame des Anges: 14,7 km, 5:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal paese di Pignans, vicino al parcheggio della Place de la Foire: 14,7 km con 610 m di dislivello, 5:15 h andata e ritorno come misurato sul percorso segnato. Un percorso lungo: parti presto ed evita le giornate calde d’estate.',
      terrainType: 'Stradine, piste forestali e un sentiero in collina',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'I primi 1,9 km lasciano Pignans su stradine asfaltate, oltre il torrente Saint-Pierre. Poi le piste seguono il Chemin Saint Barthelemy oltre la Chapelle Saint-Barthélemy e salgono lungo la Piste Vallon Notre-Dame, e un sentiero sale gli ultimi 3 km fino al santuario di Notre-Dame des Anges in cima alla collina.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'La partenza è su stradine fuori da Pignans, compreso un breve tratto della Route de Pigans: tieni il guinzaglio fino al Chemin Saint Barthelemy. È una giornata lunga, più di 5 ore: prevedi delle pause per il cane.',
      startLabel: 'Il paese di Pignans, vicino al parcheggio della Place de la Foire',
      start: 'Parti dal paese di Pignans, a circa 130 m dal parcheggio della Place de la Foire.',
      sequence: 'Da Pignans segui i segnavia bianco-rossi del GR 9 lungo la Route de Pigans per circa 70 m, poi il Chemin du Moulin, una stradina asfaltata, per circa 400 m. A circa 0,5 km prendi la Route de Notre-Dame-des-Anges, una strada tranquilla, e seguila per circa 1,4 km, passando vicino al torrente Saint-Pierre a circa 0,9 km. A circa 1,9 km prendi il Chemin Saint Barthelemy, una pista, per circa 750 m; a circa 2,7 km passi vicino alla Chapelle Saint-Barthélemy su una breve stradina. A circa 3 km segui la Piste Vallon Notre-Dame, una pista sterrata, per circa 1,4 km. A circa 4,5 km comincia un sentiero che sale per circa 2 km; a circa 6,4 km attraversa una stradina e continua a salire sul sentiero fino a Notre-Dame des Anges, a circa 7,4 km dalla partenza. A Notre-Dame des Anges torna indietro per la stessa strada.',
      switches: 'Route de Pigans e Chemin du Moulin (0,5 km); Route de Notre-Dame-des-Anges (1,4 km); Chemin Saint Barthelemy, oltre la Chapelle Saint-Barthélemy (circa 2,7 km); Piste Vallon Notre-Dame (1,4 km); sentiero in salita, attraversando una stradina a circa 6,4 km, fino a Notre-Dame des Anges (circa 7,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Circa 1,9 km di ogni tratta vicino a Pignans sono su asfalto (Route de Pigans, Chemin du Moulin e Route de Notre-Dame-des-Anges): tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- gr11173066-6
  {
    id: 'provence-cascade-du-latay-from-signes-gr9',
    key: 'gr11173066-6',
    ...pick(GR9),
    name: 'Cascade du Latay from Signes',
    slug: 'cascade-du-latay-from-signes',
    itName: 'Cascade du Latay da Signes',
    gloss: 'a there-and-back from Signes village on the GR 9, out along the Chemin du Raby and up hill paths and tracks to the Pont du Diable ruin and the Cascade du Latay',
    loop: true,
    shape: 'out-and-back',
    area: 'Signes – Chemin du Raby – Le Pont du Diable – Cascade du Latay (Signes, Mazaugues)',
    km1: 11.3,
    distance: 11.3,
    elevation: 490,
    hours: '4.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 9 (OSM relation 11173066, red-and-white waymarks, description «Du Jura à la Méditerranée, Saint-Zacharie - Port-Grimaud»), walked from Signes village out to the Cascade du Latay and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 11.3 km, 490 m and 4:15 h are measured by ORMA (one way 5.66 km), between 355 m and 712 m. Communes: Signes and Mazaugues (Var). Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; quiet lanes 29% (village streets, the Chemin du Raby and an unnamed lane, about 1.6 km one way), under half; the rest is path (2.5 km) and track (1.5 km) one way. OSM: no sac_scale on the line, no mountain_hiking (T2), so no caution line. ${NO_RULE}.`,
    startLabel: 'Signes village, by the town hall and the Chapelle Saint-Jean',
    guidance: {
      mode: 'landmarks',
      start: 'Start in the centre of Signes, by the Mairie and the Chapelle Saint-Jean.',
      sequence: 'From the Mairie de Signes, follow the red-and-white waymarks of the GR 9 past the old fountain along the Rue Louis Lumière and the Rue de l’Hôpital, close to the Raby stream. At about 0.3 km take the Chemin du Raby, a quiet lane, for about 900 m, then an unnamed lane for about 450 m. At about 1.6 km a short track leads to a path: follow the path for about 1.7 km, then a short track and another path to about 4.3 km. Follow a track for about 1.1 km, then a path for the last 250 m, past the ruin of the Pont du Diable, to the Cascade du Latay, about 5.7 km from the start. Turn round at the Cascade du Latay and walk back the same way.',
      switches: 'Village streets (0.3 km); Chemin du Raby and lane (1.3 km); path (1.7 km); short track and path to about 4.3 km; track (1.1 km); path past the Pont du Diable to the Cascade du Latay (about 5.7 km); back the same way.'
    },
    routeNumbers: 'From the Mairie de Signes, follow the red-and-white waymarks of the GR 9 out along the Chemin du Raby, then up the paths and tracks past the Pont du Diable to the Cascade du Latay; come back the same way.',
    shapeNote: shapeNote(GR9_ROUTE, 'the Cascade du Latay'),
    elevationText: elevText(11.3, 490, '4:15', 355, 712, GR9_ROUTE, 11173066, 'the Cascade du Latay'),
    photo: null,
    photoWanted: 'the Cascade du Latay with water running, or the ruin of the Pont du Diable beside it',
    shade: 55,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The first 1.6 km of each leg are village streets and quiet lanes out of Signes: keep your dog on a short lead and watch for cars'
    ],
    terrainType: 'Lanes, hill paths and forest tracks',
    shadeDesc: "Partly shaded: about 55% of the way runs through woodland, the rest is open",
    terrainDesc: 'The GR 9 leaves Signes through the village streets and out along the Chemin du Raby, a quiet lane. Paths and tracks then climb into the hills between Signes and Mazaugues, and the walk ends at the Cascade du Latay, a waterfall, beside the ruin of the Pont du Diable.',
    waterDesc: 'The walk ends at the Cascade du Latay, a waterfall, but no source says when it runs. Bring water and a bowl for your dog.',
    dogNotes: 'The start is on village streets and lanes for about 1.6 km: keep the lead on until the path. Near the waterfall and the ruined bridge, keep your dog close on the rocks.',
    tips: 'Start in the centre of Signes, by the Mairie: 11.3 km with 490 m of climb, 4:15 h there and back as measured on the waymarked route. The waterfall is most likely to run after rain in autumn, winter and spring.',
    desc: 'A there-and-back from Signes on the GR 9, out along the Chemin du Raby and up hill paths and tracks to the Pont du Diable and the Cascade du Latay: 11.3 km, 4:15 h there and back, as measured on the waymarked route.',
    sources: [GR9.src],
    links: [GR9.link],
    line: { guidefile: 'provence-18/gr11173066-6.gpx', km: 11.33, ascent: 490, time: '4:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno dal paese di Signes sul GR 9, lungo il Chemin du Raby e poi su per sentieri e piste fino ai ruderi del Pont du Diable e alla Cascade du Latay',
      desc: 'Un andata e ritorno da Signes sul GR 9, lungo il Chemin du Raby e su per sentieri e piste fino al Pont du Diable e alla Cascade du Latay: 11,3 km, 4:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal centro di Signes, vicino alla Mairie: 11,3 km con 490 m di dislivello, 4:15 h andata e ritorno come misurato sul percorso segnato. È più probabile che la cascata abbia acqua dopo la pioggia, in autunno, inverno e primavera.',
      terrainType: 'Stradine, sentieri in collina e piste forestali',
      shadeDesc: "In parte all’ombra: circa il 55% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Il GR 9 lascia Signes per le vie del paese e prosegue lungo il Chemin du Raby, una stradina tranquilla. Poi sentieri e piste salgono sulle colline tra Signes e Mazaugues, e il percorso finisce alla Cascade du Latay, una cascata, accanto ai ruderi del Pont du Diable.',
      waterDesc: 'Il percorso finisce alla Cascade du Latay, una cascata, ma nessuna fonte dice quando ha acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: 'La partenza è su vie del paese e stradine per circa 1,6 km: tieni il guinzaglio fino al sentiero. Vicino alla cascata e al ponte in rovina tieni il cane vicino sulle rocce.',
      startLabel: 'Il paese di Signes, vicino al municipio e alla Chapelle Saint-Jean',
      start: 'Parti dal centro di Signes, vicino alla Mairie e alla Chapelle Saint-Jean.',
      sequence: 'Dalla Mairie de Signes segui i segnavia bianco-rossi del GR 9 oltre la vecchia fontana lungo la Rue Louis Lumière e la Rue de l’Hôpital, vicino al torrente Raby. A circa 0,3 km prendi il Chemin du Raby, una stradina tranquilla, per circa 900 m, poi una stradina senza nome per circa 450 m. A circa 1,6 km una breve pista porta a un sentiero: seguilo per circa 1,7 km, poi una breve pista e un altro sentiero fino a circa 4,3 km. Segui una pista per circa 1,1 km, poi un sentiero per gli ultimi 250 m, oltre i ruderi del Pont du Diable, fino alla Cascade du Latay, a circa 5,7 km dalla partenza. Alla Cascade du Latay torna indietro per la stessa strada.',
      switches: 'Vie del paese (0,3 km); Chemin du Raby e stradina (1,3 km); sentiero (1,7 km); breve pista e sentiero fino a circa 4,3 km; pista (1,1 km); sentiero oltre il Pont du Diable fino alla Cascade du Latay (circa 5,7 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'I primi 1,6 km di ogni tratta sono vie del paese e stradine tranquille fuori da Signes: tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966597-1
  {
    id: 'provence-colle-de-fede-from-signes-plateau-gr',
    key: 'gr15966597-1',
    ...pick(GRF),
    name: 'Colle de Fède from the car park south of Signes',
    slug: 'colle-de-fede-from-the-car-park-south-of-signes',
    itName: 'Colle de Fède dal parcheggio a sud di Signes',
    gloss: 'a gentle there-and-back on the high ground south of Signes, on the GR to Le Revest-les-Eaux, by tracks and paths to the summit of the Colle de Fède',
    loop: true,
    shape: 'out-and-back',
    area: 'Car park south of Signes – Colle de Fède (Signes)',
    km1: 9.4,
    distance: 9.4,
    elevation: 223,
    hours: '3',
    comment: `GR stage as a there-and-back: one stretch of the GR from Fontrouvière to Le Revest-les-Eaux (OSM relation 15966597, network nwn, red-and-white waymarks, no ref or name in OSM), walked from a car park in Signes commune, about 3 km south of the village, out to the Colle de Fède (821 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 9.4 km, 223 m and 3:00 h are measured by ORMA (one way 4.69 km), between 689 m and 815 m. Commune: Signes (Var). Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; no quiet lanes (0%); track (0.9 km), footway (0.4 km) and path (3.4 km) one way. OSM: no sac_scale on the line, no mountain_hiking (T2), so no caution line. Facts are thin: no named landmark between the start and the summit, so the directions follow the way types and the waymarks. ${NO_RULE}.`,
    startLabel: 'A car park on the GR in Signes commune, about 3 km south of the village',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the GR in Signes commune, on the high ground about 3 km south of the village.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR towards Le Revest-les-Eaux: a short track, then a footpath for about 400 m and a track for about 500 m. At about 1 km a path takes over for about 1.7 km. At about 2.7 km follow a track for about 300 m, then at about 3 km a path for the last 1.7 km, rising gently to the summit of the Colle de Fède (821 m), about 4.7 km from the start. Turn round at the Colle de Fède and walk back the same way.',
      switches: 'Short track and footpath (0.5 km); track (0.5 km); path (1.7 km); track (0.3 km); path to the Colle de Fède (about 4.7 km); back the same way.'
    },
    routeNumbers: 'From the car park south of Signes, follow the red-and-white waymarks of the GR towards Le Revest-les-Eaux along tracks and paths to the summit of the Colle de Fède; come back the same way.',
    shapeNote: shapeNote(GRF_ROUTE, 'the Colle de Fède'),
    elevationText: elevText(9.4, 223, '3:00', 689, 815, GRF_ROUTE, 15966597, 'the Colle de Fède'),
    photo: null,
    photoWanted: 'the GR path on the high ground near the summit of the Colle de Fède',
    shade: 73,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Paths and tracks on high ground',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'The walk stays on the high ground south of Signes, between about 690 m and 815 m, so the climbs are gentle. It follows tracks and long stretches of path, with no tarmac, to the summit of the Colle de Fède.',
    waterDesc: NO_WATER,
    dogNotes: 'There is no road on this stretch and the climbs are gentle, but there is no water on the way: carry enough for your dog for 3 hours.',
    tips: 'Start at the car park on the GR about 3 km south of Signes: 9.4 km with 223 m of climb, 3:00 h there and back as measured on the waymarked route. A gentle walk for spring, autumn and winter.',
    desc: 'A gentle there-and-back on the high ground south of Signes, on the GR towards Le Revest-les-Eaux, to the summit of the Colle de Fède: 9.4 km, 3:00 h there and back, as measured on the waymarked route.',
    sources: [GRF.src],
    links: [GRF.link],
    line: { guidefile: 'provence-18/gr15966597-1.gpx', km: 9.38, ascent: 223, time: '3:00', thereAndBack: true },
    it: {
      gloss: 'un facile andata e ritorno sull’altopiano a sud di Signes, sul GR verso Le Revest-les-Eaux, per piste e sentieri fino alla cima della Colle de Fède',
      desc: 'Un facile andata e ritorno sull’altopiano a sud di Signes, sul GR verso Le Revest-les-Eaux, fino alla cima della Colle de Fède: 9,4 km, 3:00 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR a circa 3 km a sud di Signes: 9,4 km con 223 m di dislivello, 3:00 h andata e ritorno come misurato sul percorso segnato. Un percorso facile per primavera, autunno e inverno.',
      terrainType: 'Sentieri e piste in quota',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Il percorso resta sull’altopiano a sud di Signes, tra circa 690 m e 815 m, quindi le salite sono dolci. Segue piste e lunghi tratti di sentiero, senza asfalto, fino alla cima della Colle de Fède.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Su questo tratto non ci sono strade e le salite sono dolci, ma lungo il percorso non c’è acqua: portane abbastanza per il cane per 3 ore.',
      startLabel: 'Un parcheggio sul GR nel comune di Signes, a circa 3 km a sud del paese',
      start: 'Parti dal parcheggio sul GR nel comune di Signes, sull’altopiano a circa 3 km a sud del paese.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR verso Le Revest-les-Eaux: una breve pista, poi un viottolo per circa 400 m e una pista per circa 500 m. A circa 1 km comincia un sentiero, per circa 1,7 km. A circa 2,7 km segui una pista per circa 300 m, poi a circa 3 km un sentiero per gli ultimi 1,7 km, in dolce salita fino alla cima della Colle de Fède (821 m), a circa 4,7 km dalla partenza. Alla Colle de Fède torna indietro per la stessa strada.',
      switches: 'Breve pista e viottolo (0,5 km); pista (0,5 km); sentiero (1,7 km); pista (0,3 km); sentiero fino alla Colle de Fède (circa 4,7 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966597-2
  {
    id: 'provence-col-des-morts-chemin-de-signes-au-revest',
    key: 'gr15966597-2',
    ...pick(GRF),
    name: 'Col des Morts from the Chemin de Signes au Revest car park',
    slug: 'col-des-morts-from-the-chemin-de-signes-au-revest-car-park',
    itName: 'Col des Morts dal parcheggio sul Chemin de Signes au Revest',
    gloss: 'a there-and-back on the GR along the old Chemin de Signes au Revest, past the cave openings of the plateau and the Le Confront track, to the Col des Morts',
    loop: true,
    shape: 'out-and-back',
    area: 'Chemin de Signes au Revest – Le Confront – Col des Morts (Signes, Évenos)',
    km1: 10.7,
    distance: 10.7,
    elevation: 245,
    hours: '3.25',
    comment: `GR stage as a there-and-back: one stretch of the GR from Fontrouvière to Le Revest-les-Eaux (OSM relation 15966597, network nwn, red-and-white waymarks, no ref or name in OSM), walked from a car park on the Chemin de Signes au Revest in Signes commune out to the Col des Morts (496 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 10.7 km, 245 m and 3:15 h are measured by ORMA (one way 5.35 km), between 504 m and 685 m. Communes: Signes and Évenos (Var). Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; quiet lanes 7% (the first 380 m of the Chemin de Signes au Revest); the rest is track (2 km) and path (2.9 km) one way. OSM: sac_scale hiking (4.69 km one way), no mountain_hiking (T2), so no caution line. Several cave entrances (avens) are mapped 14–59 m off the line in the first 1.6 km. The last ~1.45 km (Le Confront to the Col des Morts) is also walked by gr15966597-6 from Le Revest-les-Eaux. ${NO_RULE}.`,
    startLabel: 'A car park on the Chemin de Signes au Revest, in Signes commune',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the Chemin de Signes au Revest, on the GR in Signes commune.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR south along the Chemin de Signes au Revest: about 380 m of quiet lane, then at about 0.4 km a track for about 900 m. In this first stretch several cave openings (the Trou Malleron, the Aven de Sorbière and others) lie a few dozen metres off the path. At about 1.3 km the old road becomes a path for about 1.5 km, then a track again. At about 3.1 km follow the Le Confront track for about 800 m, then at about 4 km the Chemin de Signes au Revest path again; pass the Le Col des Morts information board at about 4.6 km and carry on along a path to the Col des Morts (496 m), about 5.4 km from the start. Turn round at the Col des Morts and walk back the same way.',
      switches: 'Chemin de Signes au Revest, lane then track (1.3 km); path (1.5 km); track; Le Confront track from about 3.1 km (0.8 km); Chemin de Signes au Revest path past the information board (about 4.6 km) to the Col des Morts (about 5.4 km); back the same way.'
    },
    routeNumbers: 'From the car park, follow the red-and-white waymarks of the GR south along the Chemin de Signes au Revest, then the Le Confront track and the old path to the Col des Morts; come back the same way.',
    shapeNote: shapeNote(GRF_ROUTE, 'the Col des Morts'),
    elevationText: elevText(10.7, 245, '3:15', 504, 685, GRF_ROUTE, 15966597, 'the Col des Morts'),
    photo: null,
    photoWanted: 'the old Chemin de Signes au Revest path across the plateau, or the Col des Morts',
    shade: 34,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'Several cave openings (avens) lie a few dozen metres off the path in the first 1.6 km: keep your dog close and on the path there'
    ],
    terrainType: 'Old road, tracks and paths across a plateau',
    shadeDesc: "Partly shaded: about 35% of the way runs through woodland, the rest is open",
    terrainDesc: 'The walk follows the old Chemin de Signes au Revest across the limestone plateau between Signes and Évenos, partly as a track and partly as a path, with the Le Confront track in between. The ground is riddled with caves: several avens open close to the path near the start.',
    waterDesc: NO_WATER,
    dogNotes: 'Several open cave shafts (avens) lie near the path in the first 1.6 km: keep your dog close and don’t let it run off into the scrub there.',
    tips: 'Start at the car park on the Chemin de Signes au Revest: 10.7 km with 245 m of climb, 3:15 h there and back as measured on the waymarked route. Gentle ground, best outside the summer heat.',
    desc: 'A there-and-back on the GR along the old Chemin de Signes au Revest, past the caves of the plateau, to the Col des Morts: 10.7 km, 3:15 h there and back, as measured on the waymarked route.',
    sources: [GRF.src],
    links: [GRF.link],
    line: { guidefile: 'provence-18/gr15966597-2.gpx', km: 10.7, ascent: 245, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR lungo l’antico Chemin de Signes au Revest, oltre gli imbocchi delle grotte dell’altopiano e la pista di Le Confront, fino al Col des Morts',
      desc: 'Un andata e ritorno sul GR lungo l’antico Chemin de Signes au Revest, oltre le grotte dell’altopiano, fino al Col des Morts: 10,7 km, 3:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul Chemin de Signes au Revest: 10,7 km con 245 m di dislivello, 3:15 h andata e ritorno come misurato sul percorso segnato. Terreno dolce, meglio fuori dal caldo estivo.',
      terrainType: 'Antica strada, piste e sentieri su un altopiano',
      shadeDesc: "In parte all’ombra: circa il 35% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Il percorso segue l’antico Chemin de Signes au Revest sull’altopiano calcareo tra Signes ed Évenos, in parte pista e in parte sentiero, con in mezzo la pista di Le Confront. Il terreno è pieno di grotte: diversi avens si aprono vicino al sentiero nei pressi della partenza.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Nei primi 1,6 km diversi pozzi carsici aperti (avens) si trovano vicino al sentiero: tieni il cane vicino e non lasciarlo correre nella macchia.',
      startLabel: 'Un parcheggio sul Chemin de Signes au Revest, nel comune di Signes',
      start: 'Parti dal parcheggio sul Chemin de Signes au Revest, sul GR nel comune di Signes.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR verso sud lungo il Chemin de Signes au Revest: circa 380 m di stradina tranquilla, poi a circa 0,4 km una pista per circa 900 m. In questo primo tratto diversi imbocchi di grotte (il Trou Malleron, l’Aven de Sorbière e altri) si trovano a qualche decina di metri dal sentiero. A circa 1,3 km l’antica strada diventa sentiero per circa 1,5 km, poi di nuovo pista. A circa 3,1 km segui la pista di Le Confront per circa 800 m, poi a circa 4 km di nuovo il sentiero del Chemin de Signes au Revest; passa il pannello informativo Le Col des Morts a circa 4,6 km e prosegui su un sentiero fino al Col des Morts (496 m), a circa 5,4 km dalla partenza. Al Col des Morts torna indietro per la stessa strada.',
      switches: 'Chemin de Signes au Revest, stradina e poi pista (1,3 km); sentiero (1,5 km); pista; pista di Le Confront da circa 3,1 km (0,8 km); sentiero del Chemin de Signes au Revest oltre il pannello informativo (circa 4,6 km) fino al Col des Morts (circa 5,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Nei primi 1,6 km diversi imbocchi di grotte (avens) si trovano a qualche decina di metri dal sentiero: lì tieni il cane vicino e sul sentiero'
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966597-5
  {
    id: 'provence-chapelle-saint-jean-signes-from-plateau-car-park',
    key: 'gr15966597-5',
    ...pick(GRF),
    name: 'Chapelle Saint-Jean in Signes from the car park above the village',
    slug: 'chapelle-saint-jean-in-signes-from-the-car-park-above-the-village',
    itName: 'Chapelle Saint-Jean a Signes dal parcheggio sopra il paese',
    gloss: 'a there-and-back from a car park on the high ground south of Signes, down a long GR path to the Latay stream and into Signes village by the Chapelle Saint-Jean, then back up',
    loop: true,
    shape: 'out-and-back',
    area: 'Car park south of Signes – Ruisseau du Latay – Chemin du Cimetière – Chapelle Saint-Jean (Signes)',
    km1: 8.8,
    distance: 8.8,
    elevation: 400,
    hours: '3.25',
    comment: `GR stage as a there-and-back: one stretch of the GR from Fontrouvière to Le Revest-les-Eaux (OSM relation 15966597, network nwn, red-and-white waymarks, no ref or name in OSM), walked from a car park in Signes commune, about 3 km south of the village, down to the Chapelle Saint-Jean in Signes and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 8.8 km, 400 m and 3:15 h are measured by ORMA (one way 4.38 km), between 331 m and 715 m. The walk goes downhill first and climbs on the way back. Commune: Signes (Var). Protected areas: none on the line. Roads: 0 m of tertiary or bigger counting both ways; quiet lanes 19% (service road past the recycling centre, the Chemin du Cimetière and the Rue Croix Vieille, about 830 m one way); the rest is path (2.9 km) and track (0.6 km) one way. OSM: no sac_scale on the line, no mountain_hiking (T2), so no caution line. Same start car park as gr15966597-1. ${NO_RULE}.`,
    startLabel: 'A car park on the GR in Signes commune, on the high ground about 3 km south of the village',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the GR in Signes commune, on the high ground about 3 km south of the village.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR towards Signes: a short track, then a long path of about 2.9 km that drops towards the valley. At about 3 km follow a track for about 500 m, then a service road. At about 3.85 km you cross the Ruisseau du Latay by the Signes recycling centre; carry on along a short tarmac stretch past the fire station and up the Chemin du Cimetière, a quiet lane, for about 330 m. The last 100 m follow the Rue Croix Vieille to the Chapelle Saint-Jean in Signes, about 4.4 km from the start. Turn round at the Chapelle Saint-Jean and walk back the same way, climbing back up to the car park.',
      switches: 'Short track; long path down (2.9 km); track (0.5 km); service road to the Ruisseau du Latay (about 3.85 km); Chemin du Cimetière and Rue Croix Vieille to the Chapelle Saint-Jean (about 4.4 km); back the same way, uphill.'
    },
    routeNumbers: 'From the car park south of Signes, follow the red-and-white waymarks of the GR down the long path and tracks to the Ruisseau du Latay, then up the Chemin du Cimetière to the Chapelle Saint-Jean; come back the same way.',
    shapeNote: shapeNote(GRF_ROUTE, 'the Chapelle Saint-Jean in Signes'),
    elevationText: elevText(8.8, 400, '3:15', 331, 715, GRF_ROUTE, 15966597, 'the Chapelle Saint-Jean in Signes'),
    photo: null,
    photoWanted: 'the GR path dropping from the high ground towards Signes, with the village below',
    shade: 73,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The last 800 m before the village are on a service road and lanes past the recycling centre and the fire station: keep your dog on a short lead and watch for vehicles'
    ],
    terrainType: 'Hill path and tracks, lanes into the village',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'A long path drops from the high ground south of Signes towards the valley, then tracks and a service road lead to the Ruisseau du Latay. The last stretch climbs into Signes on quiet lanes to the Chapelle Saint-Jean, and the climb back up comes at the end of the walk.',
    waterDesc: NO_WATER,
    dogNotes: 'This walk goes downhill first, so most of the 400 m of climb comes on the way back: keep water for your dog for the second half. Near the village, vehicles use the service road to the recycling centre and the fire station.',
    tips: 'Start at the car park on the GR about 3 km south of Signes: 8.8 km with 400 m of climb, 3:15 h there and back as measured on the waymarked route.',
    desc: 'A there-and-back from the car park south of Signes, down a long GR path to the Latay stream and into Signes by the Chapelle Saint-Jean, then back up: 8.8 km, 3:15 h there and back, as measured on the waymarked route.',
    sources: [GRF.src],
    links: [GRF.link],
    line: { guidefile: 'provence-18/gr15966597-5.gpx', km: 8.75, ascent: 400, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da un parcheggio sull’altopiano a sud di Signes, giù per un lungo sentiero del GR fino al torrente Latay e nel paese di Signes vicino alla Chapelle Saint-Jean, poi di nuovo su',
      desc: 'Un andata e ritorno dal parcheggio a sud di Signes, giù per un lungo sentiero del GR fino al torrente Latay e nel paese vicino alla Chapelle Saint-Jean, poi di nuovo su: 8,8 km, 3:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR a circa 3 km a sud di Signes: 8,8 km con 400 m di dislivello, 3:15 h andata e ritorno come misurato sul percorso segnato.',
      terrainType: 'Sentiero in collina e piste, stradine fino al paese',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Un lungo sentiero scende dall’altopiano a sud di Signes verso la valle, poi piste e una strada di servizio portano al Ruisseau du Latay. L’ultimo tratto sale a Signes su stradine tranquille fino alla Chapelle Saint-Jean, e la salita del ritorno arriva alla fine del percorso.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Questo percorso prima scende, quindi quasi tutti i 400 m di dislivello arrivano al ritorno: tieni acqua per il cane per la seconda metà. Vicino al paese i veicoli usano la strada di servizio verso la discarica e la caserma dei pompieri.',
      startLabel: 'Un parcheggio sul GR nel comune di Signes, sull’altopiano a circa 3 km a sud del paese',
      start: 'Parti dal parcheggio sul GR nel comune di Signes, sull’altopiano a circa 3 km a sud del paese.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR verso Signes: una breve pista, poi un lungo sentiero di circa 2,9 km che scende verso la valle. A circa 3 km segui una pista per circa 500 m, poi una strada di servizio. A circa 3,85 km attraversi il Ruisseau du Latay vicino alla discarica di Signes; prosegui su un breve tratto asfaltato oltre la caserma dei pompieri e sali lungo il Chemin du Cimetière, una stradina tranquilla, per circa 330 m. Gli ultimi 100 m seguono la Rue Croix Vieille fino alla Chapelle Saint-Jean a Signes, a circa 4,4 km dalla partenza. Alla Chapelle Saint-Jean torna indietro per la stessa strada, risalendo fino al parcheggio.',
      switches: 'Breve pista; lungo sentiero in discesa (2,9 km); pista (0,5 km); strada di servizio fino al Ruisseau du Latay (circa 3,85 km); Chemin du Cimetière e Rue Croix Vieille fino alla Chapelle Saint-Jean (circa 4,4 km); ritorno per la stessa strada, in salita.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Gli ultimi 800 m prima del paese sono su una strada di servizio e stradine oltre la discarica e la caserma dei pompieri: tieni il cane al guinzaglio corto e fai attenzione ai veicoli'
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966597-6
  {
    id: 'provence-impluvium-d-orves-from-le-revest-les-eaux',
    key: 'gr15966597-6',
    ...pick(GRF),
    name: 'Impluvium d’Orves from Le Revest-les-Eaux',
    slug: 'impluvium-d-orves-from-le-revest-les-eaux',
    itName: 'Impluvium d’Orves da Le Revest-les-Eaux',
    gloss: 'a there-and-back from Le Revest-les-Eaux on the GR, up the Chemin des Beaumettes and the old Chemin de Signes au Revest over the Col des Morts to the Impluvium d’Orves',
    loop: true,
    shape: 'out-and-back',
    area: 'Le Revest-les-Eaux – Chemin des Beaumettes – Chemin de Signes au Revest – Col des Morts – Impluvium d’Orves (Le Revest-les-Eaux, Évenos)',
    km1: 7.8,
    distance: 7.8,
    elevation: 460,
    hours: '3.5',
    comment: `GR stage as a there-and-back: one stretch of the GR from Fontrouvière to Le Revest-les-Eaux (OSM relation 15966597, network nwn, red-and-white waymarks, no ref or name in OSM), walked from the car park in Le Revest-les-Eaux village over the Col des Morts (496 m) out to the Impluvium d’Orves and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 7.8 km, 460 m and 3:30 h are measured by ORMA (one way 3.88 km), between 192 m and 662 m. Communes: Le Revest-les-Eaux and Évenos (Var). Protected areas: none on the line. Roads: 158 m of tertiary or bigger counting both ways (the Avenue des Poilus at the start); quiet lanes 17% (the Boulevard d’Estienne d’Orves and the Chemin Eugène Baboulène, about 570 m one way); the rest is path (3 km) and track (0.25 km) one way. OSM: sac_scale hiking (2.26 km one way), no mountain_hiking (T2), so no caution line. The ~1.45 km from the Col des Morts to the Impluvium d’Orves is also walked by gr15966597-2 from the north. ${NO_RULE}.`,
    startLabel: 'The car park in Le Revest-les-Eaux village, by the Point info Rando',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park in Le Revest-les-Eaux, by the Point info Rando and the Mairie, about 150 m from the Place Jean Moulin car park.',
      sequence: 'From the Point info Rando, follow the red-and-white waymarks of the GR along the Avenue des Poilus for about 80 m and past the Fontaine Alexandre Barry, then up the Boulevard d’Estienne d’Orves, a paved lane, for about 300 m. At about 0.4 km take the Chemin des Beaumettes, a short track and then a dirt path, for about 600 m. At about 1 km follow the Chemin Eugène Baboulène, a lane, for about 250 m, then at about 1.3 km the path of the old Chemin de Signes au Revest, which climbs for about 1 km. A short track and path bring you to the Col des Morts (496 m) at about 2.4 km. Carry on past the Le Col des Morts information board at about 3.2 km along the Chemin de Signes au Revest path to the Le Confront track and the Impluvium d’Orves, about 3.9 km from the start. Turn round at the Impluvium d’Orves and walk back the same way.',
      switches: 'Avenue des Poilus and Boulevard d’Estienne d’Orves (0.4 km); Chemin des Beaumettes (0.6 km); Chemin Eugène Baboulène (0.25 km); Chemin de Signes au Revest path up to the Col des Morts (about 2.4 km); on past the information board (about 3.2 km) to the Impluvium d’Orves (about 3.9 km); back the same way.'
    },
    routeNumbers: 'From the Point info Rando in Le Revest-les-Eaux, follow the red-and-white waymarks of the GR up the Chemin des Beaumettes and the old Chemin de Signes au Revest over the Col des Morts to the Impluvium d’Orves; come back the same way.',
    shapeNote: shapeNote(GRF_ROUTE, 'the Impluvium d’Orves'),
    elevationText: elevText(7.8, 460, '3:30', 192, 662, GRF_ROUTE, 15966597, 'the Impluvium d’Orves'),
    photo: null,
    photoWanted: 'the old Chemin de Signes au Revest path near the Col des Morts, with Le Revest-les-Eaux below',
    shade: 25,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The first 1.3 km out of Le Revest-les-Eaux include about 80 m of the Avenue des Poilus and paved lanes: keep your dog on a short lead and watch for cars'
    ],
    terrainType: 'Village lanes, then hill paths',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 25% of it",
    terrainDesc: 'From the village of Le Revest-les-Eaux, lanes and the Chemin des Beaumettes path lead to the old Chemin de Signes au Revest, which climbs steadily to the Col des Morts. Beyond the col the path crosses the plateau above Évenos to the Impluvium d’Orves.',
    waterDesc: 'The Fontaine Alexandre Barry is in the village by the start; no water is given along the path. Bring water and a bowl for your dog.',
    dogNotes: 'The start goes through the village centre and along a short stretch of the Avenue des Poilus: keep the lead on until the Chemin des Beaumettes. The climb to the Col des Morts is steady, so give your dog a break on the way up.',
    tips: 'Start in Le Revest-les-Eaux by the Point info Rando: 7.8 km with 460 m of climb, 3:30 h there and back as measured on the waymarked route. Best outside the summer heat.',
    desc: 'A there-and-back from Le Revest-les-Eaux on the GR, up the old Chemin de Signes au Revest over the Col des Morts to the Impluvium d’Orves: 7.8 km, 3:30 h there and back, as measured on the waymarked route.',
    sources: [GRF.src],
    links: [GRF.link],
    line: { guidefile: 'provence-18/gr15966597-6.gpx', km: 7.75, ascent: 460, time: '3:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Le Revest-les-Eaux sul GR, su per il Chemin des Beaumettes e l’antico Chemin de Signes au Revest oltre il Col des Morts fino all’Impluvium d’Orves',
      desc: 'Un andata e ritorno da Le Revest-les-Eaux sul GR, su per l’antico Chemin de Signes au Revest oltre il Col des Morts fino all’Impluvium d’Orves: 7,8 km, 3:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti da Le Revest-les-Eaux vicino al Point info Rando: 7,8 km con 460 m di dislivello, 3:30 h andata e ritorno come misurato sul percorso segnato. Meglio fuori dal caldo estivo.',
      terrainType: 'Stradine del paese, poi sentieri in collina',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 25%",
      terrainDesc: 'Dal paese di Le Revest-les-Eaux, stradine e il sentiero del Chemin des Beaumettes portano all’antico Chemin de Signes au Revest, che sale con costanza fino al Col des Morts. Oltre il colle il sentiero attraversa l’altopiano sopra Évenos fino all’Impluvium d’Orves.',
      waterDesc: 'La Fontaine Alexandre Barry è in paese vicino alla partenza; lungo il sentiero non è indicata acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: 'La partenza attraversa il centro del paese e un breve tratto dell’Avenue des Poilus: tieni il guinzaglio fino al Chemin des Beaumettes. La salita al Col des Morts è costante: fai fare una pausa al cane lungo la strada.',
      startLabel: 'Il parcheggio nel paese di Le Revest-les-Eaux, vicino al Point info Rando',
      start: 'Parti dal parcheggio a Le Revest-les-Eaux, vicino al Point info Rando e alla Mairie, a circa 150 m dal parcheggio della Place Jean Moulin.',
      sequence: 'Dal Point info Rando segui i segnavia bianco-rossi del GR lungo l’Avenue des Poilus per circa 80 m e oltre la Fontaine Alexandre Barry, poi su per il Boulevard d’Estienne d’Orves, una stradina pavimentata, per circa 300 m. A circa 0,4 km prendi il Chemin des Beaumettes, prima una breve pista e poi un sentiero in terra, per circa 600 m. A circa 1 km segui il Chemin Eugène Baboulène, una stradina, per circa 250 m, poi a circa 1,3 km il sentiero dell’antico Chemin de Signes au Revest, che sale per circa 1 km. Una breve pista e un sentiero ti portano al Col des Morts (496 m) a circa 2,4 km. Prosegui oltre il pannello informativo Le Col des Morts, a circa 3,2 km, lungo il sentiero del Chemin de Signes au Revest fino alla pista di Le Confront e all’Impluvium d’Orves, a circa 3,9 km dalla partenza. All’Impluvium d’Orves torna indietro per la stessa strada.',
      switches: 'Avenue des Poilus e Boulevard d’Estienne d’Orves (0,4 km); Chemin des Beaumettes (0,6 km); Chemin Eugène Baboulène (0,25 km); sentiero del Chemin de Signes au Revest fino al Col des Morts (circa 2,4 km); oltre il pannello informativo (circa 3,2 km) fino all’Impluvium d’Orves (circa 3,9 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Il primo 1,3 km fuori da Le Revest-les-Eaux comprende circa 80 m dell’Avenue des Poilus e stradine pavimentate: tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966602-1
  {
    id: 'provence-col-de-theoule-from-col-notre-dame-esterel',
    key: 'gr15966602-1',
    ...pick(VA),
    name: 'Col de Théoule from the Col Notre-Dame',
    slug: 'col-de-theoule-from-the-col-notre-dame',
    itName: 'Col de Théoule dal Col Notre-Dame',
    gloss: 'a there-and-back in the Estérel on the Via Aurelia, from the Col Notre-Dame along forest tracks to the Col du Trayas and down a path to the Col de Théoule',
    loop: true,
    shape: 'out-and-back',
    area: 'Col Notre-Dame – Col du Trayas – Col de Théoule (Saint-Raphaël, Théoule-sur-Mer)',
    km1: 7.4,
    distance: 7.4,
    elevation: 320,
    hours: '2.75',
    comment: `GR stage as a there-and-back: one stretch of the Via Aurelia (OSM relation 15966602 «Via Aurelia, Théoule - Col Notre-Dame», network nwn, no osmc:symbol in OSM), walked from the car park at the Col Notre-Dame (324 m) out to the Col de Théoule (123 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 7.4 km, 320 m and 2:45 h are measured by ORMA (one way 3.67 km), between 121 m and 318 m. The walk goes downhill first and climbs on the way back. Communes: Saint-Raphaël (Var) and Théoule-sur-Mer (Alpes-Maritimes). Park: most of the line is in the Département des Alpes-Maritimes’ Parc naturel départemental de l’Estérel, whose rules require dogs on a lead all year (arrêté of 17 December 2019, art. 6): lead line for most of the walk. Protected areas (INPN): none on the line. Roads: 0 m of tertiary or bigger counting both ways; no quiet lanes (0%); track (2.6 km) and path (1 km) one way. OSM: sac_scale hiking (0.8 km one way), no mountain_hiking (T2), so no caution line. No commune dog order found; no board lead rule. Fire lines: the Var line (start commune) and the Alpes-Maritimes line, since most of the walk is in the Alpes-Maritimes.`,
    startLabel: 'The car park at the Col Notre-Dame (Saint-Raphaël), on the Via Aurelia',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the Col Notre-Dame (324 m), by the information board, on the Var side of the Estérel.',
      sequence: 'From the Col Notre-Dame, follow the waymarks of the Via Aurelia along the gravel track signed Col Notre-Dame au Pic Martin for about 450 m. At about 0.5 km carry on along the ESS 28 forest track for about 2.2 km, descending gently to the Col du Trayas (245 m) at about 2.6 km. From the col a path takes over and drops for about 1 km to the Col de Théoule (123 m), about 3.7 km from the start. Turn round at the Col de Théoule and walk back the same way, climbing back up to the Col Notre-Dame.',
      switches: 'Col Notre-Dame au Pic Martin track (0.45 km); ESS 28 forest track to the Col du Trayas (about 2.6 km); path down to the Col de Théoule (about 3.7 km); back the same way, uphill.'
    },
    routeNumbers: 'From the Col Notre-Dame, follow the waymarks of the Via Aurelia along the gravel track and the ESS 28 forest track to the Col du Trayas, then down the path to the Col de Théoule; come back the same way.',
    shapeNote: shapeNote(VA_ROUTE, 'the Col de Théoule'),
    elevationText: elevText(7.4, 320, '2:45', 121, 318, VA_ROUTE, 15966602, 'the Col de Théoule'),
    photo: null,
    photoWanted: 'the ESS 28 forest track in the red rocks of the Estérel near the Col du Trayas, with the sea behind',
    shade: 76,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      FIRE['06'][0],
      HEAT[0]
    ],
    terrainType: 'Forest tracks and a path in the Estérel',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'The walk crosses the Estérel hills between the Var and the Alpes-Maritimes, first on the gravel track from the Col Notre-Dame and the long ESS 28 forest track to the Col du Trayas. A path then drops to the Col de Théoule, mostly inside the Département’s Parc naturel départemental de l’Estérel.',
    waterDesc: NO_WATER,
    dogNotes: ESTEREL_LEAD + ' The walk goes downhill first, so the 320 m of climb come on the way back: keep water for your dog for the return.',
    tips: 'Start at the car park at the Col Notre-Dame: 7.4 km with 320 m of climb, 2:45 h there and back as measured on the waymarked route. Best from autumn to spring; the Estérel is often closed on red fire-risk days in summer.',
    desc: 'A there-and-back in the Estérel on the Via Aurelia, from the Col Notre-Dame along forest tracks to the Col du Trayas and down to the Col de Théoule: 7.4 km, 2:45 h there and back, as measured on the waymarked route.',
    sources: [ESTEREL_SRC, VA.src],
    links: [VA.link, ESTEREL_LINK],
    line: { guidefile: 'provence-18/gr15966602-1.gpx', km: 7.35, ascent: 320, time: '2:45', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno nell’Estérel sulla Via Aurelia, dal Col Notre-Dame lungo piste forestali fino al Col du Trayas e giù per un sentiero fino al Col de Théoule',
      desc: 'Un andata e ritorno nell’Estérel sulla Via Aurelia, dal Col Notre-Dame lungo piste forestali fino al Col du Trayas e giù fino al Col de Théoule: 7,4 km, 2:45 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio del Col Notre-Dame: 7,4 km con 320 m di dislivello, 2:45 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera; d’estate l’Estérel è spesso chiuso nei giorni di rischio incendi rosso.',
      terrainType: 'Piste forestali e un sentiero nell’Estérel',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Il percorso attraversa le colline dell’Estérel tra il Var e le Alpi Marittime, prima sulla pista in ghiaia dal Col Notre-Dame e sulla lunga pista forestale ESS 28 fino al Col du Trayas. Poi un sentiero scende al Col de Théoule, quasi tutto dentro il parco dipartimentale dell’Estérel.',
      waterDesc: NO_WATER_IT,
      dogNotes: ESTEREL_LEAD_IT + ' Il percorso prima scende, quindi i 320 m di dislivello arrivano al ritorno: tieni acqua per il cane per la risalita.',
      startLabel: 'Il parcheggio del Col Notre-Dame (Saint-Raphaël), sulla Via Aurelia',
      start: 'Parti dal parcheggio del Col Notre-Dame (324 m), vicino al pannello informativo, sul versante del Var dell’Estérel.',
      sequence: 'Dal Col Notre-Dame segui i segnavia della Via Aurelia lungo la pista in ghiaia indicata Col Notre-Dame au Pic Martin per circa 450 m. A circa 0,5 km prosegui sulla pista forestale ESS 28 per circa 2,2 km, in leggera discesa fino al Col du Trayas (245 m) a circa 2,6 km. Dal colle comincia un sentiero che scende per circa 1 km fino al Col de Théoule (123 m), a circa 3,7 km dalla partenza. Al Col de Théoule torna indietro per la stessa strada, risalendo fino al Col Notre-Dame.',
      switches: 'Pista Col Notre-Dame au Pic Martin (0,45 km); pista forestale ESS 28 fino al Col du Trayas (circa 2,6 km); sentiero in discesa fino al Col de Théoule (circa 3,7 km); ritorno per la stessa strada, in salita.',
      hazards: [
        FIRE['83'][1],
        FIRE['06'][1],
        HEAT[1]
      ]
    }
  },
];

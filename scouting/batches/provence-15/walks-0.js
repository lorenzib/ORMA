'use strict';
// Provence batch 15 (provence-15), part 0: Méditerranée Porte des Maures tourist office walk pages on ot-lelavandou.fr (19 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning, carry plenty of water for your dog and keep away from hot tarmac',
                     'D’estate qui fa caldo: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano dall’asfalto rovente'];

const NO_WATER = 'No water point is given by the tourist office on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ufficio del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const LAV_SRC = title => `Méditerranée Porte des Maures tourist office, walk page «${title}» on ot-lelavandou.fr: route, figures, directions and GPX (Apidae)`;
const LAV_LINKS = (title, url, pdf) => {
  const links = [{ label: `Méditerranée Porte des Maures: ${title}`, url }];
  if (pdf) links.push({ label: 'Walk sheet (PDF)', url: pdf });
  return links;
};

const CONSTANCE_TITLE = 'Randonnée – Notre-Dame de Constance';
const CONSTANCE_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/randonnee-notre-dame-de-constance/';
const BOTANIQUE_TITLE = 'Sentier botanique';
const BOTANIQUE_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/sentier-botanique/';
const BOTANIQUE_PDF = 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/150/223/1957782/1392718952000.pdf';
const DECOUVERTE_TITLE = 'Sentier de découverte';
const DECOUVERTE_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/sentier-de-decouverte/';
const DECOUVERTE_PDF = 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/131/224/1958019/1392718994000.pdf';
const TRAPAN_TITLE = 'Randonnée – Autour du Lac du Trapan';
const TRAPAN_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/randonnee-autour-du-lac-du-trapan/';
const GAOUTABRY_TITLE = 'Le dolmen de Gaoutabry';
const GAOUTABRY_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/le-dolmen-de-gaoutabry/';
const GAOUTABRY_PDF = 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/7/163/36414215/2024_Dpl_RDV_N1_Gaoutabry.pdf';
const CABRE_TITLE = 'Le Rouay de la Cabre';
const CABRE_URL = 'https://www.ot-lelavandou.fr/itineraires-circuits-lelavandou/le-rouay-de-la-cabre/';

module.exports = [
  // ───────────────────────── Notre-Dame de Constance, Bormes-les-Mimosas (loop)
  {
    id: 'provence-notre-dame-de-constance-bormes',
    key: 'lav-randonnee-notre-dame-de-constance',
    name: 'Notre-Dame de Constance loop from Bormes-les-Mimosas village',
    slug: 'notre-dame-de-constance-loop-from-bormes-les-mimosas-village',
    itName: 'Anello di Notre-Dame de Constance dal villaggio di Bormes-les-Mimosas',
    gloss: 'a short loop from the Place Saint-François car park in Bormes-les-Mimosas up past the oratories to the chapel of Notre-Dame de Constance, with views over the bay of Bormes and the Îles d’Hyères',
    pageName: CONSTANCE_TITLE,
    page: CONSTANCE_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking de la Place Saint-François · Boucle · Distance : 3,9 km · Dénivelé : 205 m · Durée : 2 h',
    area: 'Place Saint-François – oratoires – Notre-Dame de Constance (Bormes-les-Mimosas)',
    km1: 3.9,
    distance: 3.9,
    elevation: 205,
    hours: '2',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX): a waymarked loop (“Boucle”, “BALISE”), the “circuit des Oratoires”, from the Place Saint-François car park in Bormes-les-Mimosas up to the chapel of Notre-Dame de Constance (324 m on the page) and back to the village. The page has no step list; the guidance is built from the places it names. The page gives 3.9 km, 205 m and 2 h; measured on the board’s GPX 3.91 km and 188 m, so the page’s figures are used. No colour grade; ORMA level from the ground: a short steady climb on country paths, which the page calls accessible to walkers of all ages. Commune: Bormes-les-Mimosas (Var), in the Port-Cros national park’s partner zone (no park rules). Roads, as the page gives them: none named; the start is a car park in the village, so expect a short bit of village street before the path; no D-road walked. The page warns the walk can be closed when fire risk is high on the Corniche des Maures. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The Place Saint-François car park (Bormes-les-Mimosas), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the free car park on the Place Saint-François in the village of Bormes-les-Mimosas.',
      sequence: 'From the car park, follow the waymarks of the circuit des Oratoires out of the village and up the hillside, past the wayside oratories, to the chapel of Notre-Dame de Constance at 324 m, an old place of pilgrimage. Stop at the viewpoint by the chapel for the bay of Bormes, the Îles d’Hyères and the Maures. Carry on along the waymarked loop, which comes back down the other side of the hill with views over the village roofs, to the Place Saint-François.',
      switches: 'Waymarked circuit des Oratoires out of the village; up past the oratories to Notre-Dame de Constance (324 m); viewpoint over the bay and the islands; down the other side of the loop to the Place Saint-François.'
    },
    routeNumbers: 'From the Place Saint-François car park, follow the waymarked circuit des Oratoires up past the oratories to the chapel of Notre-Dame de Constance, then down the other side of the loop back to the village, as the tourist office describes it.',
    shapeNote: 'A short loop from the village up to the chapel of Notre-Dame de Constance and back down by another path, as the board publishes it (3.9 km, 205 m, 2 h).',
    elevationText: 'Official 3.9 km loop, 205 m of climb, 2 h, between 123 m and 313 m on the GPX (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 3.91 km and 188 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the chapel of Notre-Dame de Constance above Bormes-les-Mimosas with the bay and the Îles d’Hyères behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The walk starts and ends in the village of Bormes-les-Mimosas: keep your dog close in the streets near the car park',
      HEAT[0]
    ],
    terrainType: 'Country paths up a wooded hillside',
    shadeDesc: 'The page gives no detail on shade; the views over the bay suggest open stretches near the chapel.',
    terrainDesc: 'A short climb on country paths above the old village of Bormes-les-Mimosas, through lush Mediterranean vegetation and past the oratories, to the chapel of Notre-Dame de Constance. From the top the view runs over the bay of Bormes, the Îles d’Hyères and the Maures hills.',
    waterDesc: NO_WATER,
    dogNotes: 'A short climb that suits most dogs; keep your dog close in the village streets at the start and the end.',
    tips: 'Park free on the Place Saint-François in Bormes-les-Mimosas: 3.9 km, 205 m of climb, 2 h as the tourist office lists. Good all year; in summer go early, and check the fire-risk map first.',
    desc: 'A short loop from the village of Bormes-les-Mimosas up past the oratories to the chapel of Notre-Dame de Constance, with views over the bay and the Îles d’Hyères: 3.9 km, 2 h as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(CONSTANCE_TITLE)],
    links: LAV_LINKS(CONSTANCE_TITLE, CONSTANCE_URL),
    line: { guidefile: 'provence-15/lav-randonnee-notre-dame-de-constance.gpx', km: 3.91, ascent: 205, time: '2:00' },
    it: {
      gloss: 'un breve anello dal parcheggio della Place Saint-François a Bormes-les-Mimosas, su oltre gli oratori fino alla cappella di Notre-Dame de Constance, con vista sulla baia di Bormes e sulle Îles d’Hyères',
      desc: 'Un breve anello dal villaggio di Bormes-les-Mimosas su oltre gli oratori fino alla cappella di Notre-Dame de Constance, con vista sulla baia e sulle Îles d’Hyères: 3,9 km, 2 h come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia gratis sulla Place Saint-François a Bormes-les-Mimosas: 3,9 km, 205 m di dislivello, 2 h come indica l’ufficio del turismo. Va bene tutto l’anno; d’estate parti presto e controlla prima la mappa del rischio incendi.',
      terrainType: 'Sentieri di campagna su un pendio boscoso',
      shadeDesc: 'La pagina non dice nulla sull’ombra; i panorami sulla baia fanno pensare a tratti aperti vicino alla cappella.',
      terrainDesc: 'Una breve salita su sentieri di campagna sopra il vecchio villaggio di Bormes-les-Mimosas, tra una vegetazione mediterranea rigogliosa e oltre gli oratori, fino alla cappella di Notre-Dame de Constance. Dall’alto la vista spazia sulla baia di Bormes, sulle Îles d’Hyères e sulle colline dei Maures.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Una breve salita adatta alla maggior parte dei cani; tieni il cane vicino nelle vie del villaggio alla partenza e all’arrivo.',
      startLabel: 'Il parcheggio della Place Saint-François (Bormes-les-Mimosas), la partenza ufficiale',
      start: 'Parti dal parcheggio gratuito della Place Saint-François, nel villaggio di Bormes-les-Mimosas.',
      sequence: 'Dal parcheggio segui la segnaletica del circuit des Oratoires fuori dal villaggio e su per il pendio, oltre gli oratori, fino alla cappella di Notre-Dame de Constance a 324 m, un antico luogo di pellegrinaggio. Fermati al belvedere accanto alla cappella per la vista sulla baia di Bormes, sulle Îles d’Hyères e sui Maures. Prosegui lungo l’anello segnato, che scende dall’altro lato della collina con vista sui tetti del villaggio, fino alla Place Saint-François.',
      switches: 'Circuit des Oratoires segnato fuori dal villaggio; su oltre gli oratori fino a Notre-Dame de Constance (324 m); belvedere sulla baia e sulle isole; giù dall’altro lato dell’anello fino alla Place Saint-François.',
      hazards: [
        FIRE['83'][1],
        'Il percorso parte e arriva nel villaggio di Bormes-les-Mimosas: tieni il cane vicino nelle vie accanto al parcheggio',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Sentier botanique, Collobrières (loop)
  {
    id: 'provence-sentier-botanique-collobrieres',
    key: 'lav-sentier-botanique',
    name: 'Collobrières botanical trail loop from the Parking du Stade',
    slug: 'collobrieres-botanical-trail-loop-from-the-parking-du-stade',
    itName: 'Anello del sentiero botanico di Collobrières dal Parking du Stade',
    gloss: 'a short loop from the Parking du Stade in Collobrières up to the ruined church of Saint-Pons and round through cork-oak and chestnut woods above the village',
    pageName: BOTANIQUE_TITLE,
    page: BOTANIQUE_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking du Stade · Boucle · Distance : 4 km · Dénivelé : 211 m · Durée : 1 h 45',
    area: 'Parking du Stade – ruines de Saint-Pons – forêt de chênes-lièges (Collobrières)',
    km1: 4,
    distance: 4,
    elevation: 211,
    hours: '1.75',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX, walk sheet PDF): a waymarked loop (“Boucle”, “BALISE”) from the Parking du Stade at the east end of Collobrières, through the village lanes up to the ruins of the Saint-Pons church on their spur, then through cork-oak and chestnut woods and maquis with views of the village. The page has no step list; the guidance is built from the places it names. The page gives 4 km, 211 m and 1 h 45; measured on the board’s GPX 4.07 km and 194 m, so the page’s figures are used. The GPX starts in the village about 385 m from its end at the stadium (the street link is not drawn). No colour grade; ORMA level from the ground: a short climb on stony and gravel paths (“Cailloux, Terre, Gravillons”). Commune: Collobrières (Var). Roads, as the page gives them: the village lanes (“ruelles”) between the car park and Saint-Pons; the rest is woodland path; no D-road walked (the car park is on the D14). Not a village stroll: the lanes are only the way up to the woods. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The Parking du Stade at the east end of Collobrières, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parking du Stade, by the D14 at the east end of Collobrières.',
      sequence: 'From the car park, walk into the village and wind up through its narrow lanes, following the waymarks, to the ruins of the Saint-Pons church on their spur above the roofs. From the ruins the waymarked path heads into the forest of cork oaks and chestnut trees, with maquis on the drier slopes, and winds through shady woodland with several views back over Collobrières. Follow it round and down to the edge of the village and back to the Parking du Stade.',
      switches: 'Into the village and up the lanes to the Saint-Pons ruins; waymarked path into the cork-oak and chestnut woods; round the loop with views of the village; down to the village edge and back to the Parking du Stade.'
    },
    routeNumbers: 'From the Parking du Stade, walk up through the village lanes to the ruins of Saint-Pons, then along the waymarked path through the cork-oak and chestnut woods and back down to the car park, as the tourist office describes it.',
    shapeNote: 'A short loop from the stadium car park up to the Saint-Pons ruins and round through the woods above Collobrières, as the board publishes it (4 km, 211 m, 1 h 45).',
    elevationText: 'Official 4 km loop, 211 m of climb, 1 h 45, between 155 m and 362 m on the GPX (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 4.07 km and 194 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the path under cork oaks and chestnut trees above Collobrières with the village roofs below',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The start is through the lanes of Collobrières: keep your dog close where cars pass near the car park and in the village',
      'The path is stony and gravelly in places: let your dog take the steeper bits slowly',
      HEAT_SHADED[0]
    ],
    terrainType: 'Village lanes, then stony woodland paths',
    shadeDesc: 'Much of the loop runs in shady woodland of cork oaks and chestnut trees, as the page describes it.',
    terrainDesc: 'From the village lanes of Collobrières the path climbs to the ruined church of Saint-Pons, then winds through a fine forest of cork oaks and chestnut trees and patches of maquis, with the typical plants of the Maures. Several viewpoints look back over the village.',
    waterDesc: NO_WATER,
    dogNotes: 'A short, mostly shady woodland loop; keep your dog close in the village lanes at the start.',
    tips: 'Park at the Parking du Stade at the east end of Collobrières: 4 km, 211 m of climb, 1 h 45 as the tourist office lists. Good all year; the shade helps in summer, but go early.',
    desc: 'A short loop from Collobrières up to the ruined church of Saint-Pons and round through cork-oak and chestnut woods with views of the village: 4 km, 1 h 45 as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(BOTANIQUE_TITLE)],
    links: LAV_LINKS(BOTANIQUE_TITLE, BOTANIQUE_URL, BOTANIQUE_PDF),
    line: { guidefile: 'provence-15/lav-sentier-botanique.gpx', km: 4.07, ascent: 211, time: '1:45' },
    it: {
      gloss: 'un breve anello dal Parking du Stade di Collobrières su fino ai ruderi della chiesa di Saint-Pons e in giro tra boschi di sughere e castagni sopra il villaggio',
      desc: 'Un breve anello da Collobrières su fino ai ruderi della chiesa di Saint-Pons e in giro tra boschi di sughere e castagni, con vista sul villaggio: 4 km, 1 h 45 come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia al Parking du Stade, all’uscita est di Collobrières: 4 km, 211 m di dislivello, 1 h 45 come indica l’ufficio del turismo. Va bene tutto l’anno; d’estate l’ombra aiuta, ma parti presto.',
      terrainType: 'Vicoli del villaggio, poi sentieri sassosi nel bosco',
      shadeDesc: 'Gran parte dell’anello corre in un bosco ombroso di sughere e castagni, come lo descrive la pagina.',
      terrainDesc: 'Dai vicoli di Collobrières il sentiero sale ai ruderi della chiesa di Saint-Pons, poi si snoda in una bella foresta di sughere e castagni e tra macchie di macchia mediterranea, con le piante tipiche dei Maures. Diversi belvedere guardano indietro sul villaggio.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un breve anello nel bosco, in gran parte all’ombra; tieni il cane vicino nei vicoli del villaggio alla partenza.',
      startLabel: 'Il Parking du Stade all’uscita est di Collobrières, la partenza ufficiale',
      start: 'Parti dal Parking du Stade, sulla D14 all’uscita est di Collobrières.',
      sequence: 'Dal parcheggio entra nel villaggio e sali tra i suoi vicoli stretti, seguendo la segnaletica, fino ai ruderi della chiesa di Saint-Pons, sul loro sperone sopra i tetti. Dai ruderi il sentiero segnato entra nella foresta di sughere e castagni, con macchia mediterranea sui versanti più secchi, e si snoda nel bosco ombroso con diversi scorci su Collobrières. Seguilo in giro e giù fino al margine del villaggio e di nuovo al Parking du Stade.',
      switches: 'Nel villaggio e su per i vicoli fino ai ruderi di Saint-Pons; sentiero segnato nel bosco di sughere e castagni; in giro lungo l’anello con vista sul villaggio; giù al margine del villaggio e ritorno al Parking du Stade.',
      hazards: [
        FIRE['83'][1],
        'La partenza passa per i vicoli di Collobrières: tieni il cane vicino dove passano le auto, accanto al parcheggio e nel villaggio',
        'Il sentiero è a tratti sassoso e con ghiaino: lascia che il cane affronti con calma i tratti più ripidi',
        HEAT_SHADED[1]
      ]
    }
  },

  // ───────────────────────── Sentier de découverte, Collobrières (loop)
  {
    id: 'provence-sentier-decouverte-collobrieres',
    key: 'lav-sentier-de-decouverte',
    name: 'Collobrières discovery trail to the ruined mill and the Saint-Pons ridge from the Parking du Stade',
    slug: 'collobrieres-discovery-trail-to-the-ruined-mill-and-the-saint-pons-ridge-from-the-parking-du-stade',
    itName: 'Sentiero di scoperta di Collobrières al mulino in rovina e alla cresta di Saint-Pons dal Parking du Stade',
    gloss: 'a loop from the Parking du Stade in Collobrières up through woods on the GR 90 to a ruined mill above the Malière valley, along the Saint-Pons ridge through cork oaks and back down into the village',
    pageName: DECOUVERTE_TITLE,
    page: DECOUVERTE_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking du Stade · Boucle · Distance : 6,3 km · Dénivelé : 149 m · Durée : 2 h 15',
    area: 'Parking du Stade – ruines de Saint-Pons – moulin ruiné – oratoire Saint-Pons – Notre-Dame des Victoires (Collobrières)',
    km1: 6.3,
    distance: 6.3,
    elevation: 149,
    hours: '2.25',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX, walk sheet PDF): a waymarked loop (“Boucle”, “BALISE”) from the Parking du Stade at the east end of Collobrières, up the village lanes to the Saint-Pons church ruins, through woods towards the TV relay and on the GR 90 to a flat junction, right to a ruined mill (view of the Malière valley and the Gouffre du Destéou), west past the Saint-Pons oratory along the ridge, then down through cork oaks past a rainwater tank and the water tower, along the houses, past the treatment plant and a bridge to the church of Notre-Dame des Victoires and down the Rue Jean Jaurès to the tourist office and the start. The page gives 6.3 km, 149 m and 2 h 15; measured on the board’s GPX 6.32 km and 141 m, so the page’s figures are used. No colour grade; ORMA level from the ground: an easy-to-moderate walk on stony paths and tracks (“Cailloux, Terre, Gravillons”). Commune: Collobrières (Var). Roads, as the page gives them: village lanes at the start, a short concrete track (“piste bétonnée”) on the ridge, a path along houses, a track past the treatment plant and the Rue Jean Jaurès back through the village at the end; most of the loop is paths and forest tracks in between; no D-road walked. Not a village stroll: the village is only crossed at the start and the end. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The Parking du Stade at the east end of Collobrières, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parking du Stade, by the D14 at the east end of Collobrières.',
      sequence: 'From the car park, wind up through the village lanes to the ruins of the Saint-Pons church on their spur. There, take the path going off to the left, then a very small path, and turn right at once towards the TV relay. The way runs through the woods (keep right), briefly joins a track and leaves it at once by a small path on the left that climbs steadily. It joins a track again: leave the green gate on your right and walk up the track. At a flat crossing of several paths, leave the GR 90 and turn right on the wide path past the beehives to the ruined mill, 200 m on, with its view over the Malière valley and the Gouffre du Destéou. From the mill, take the path down to the west to the Saint-Pons oratory. Go straight on west over the bank and follow the path along the ridge to a track. Turn right on the concrete track, then carry straight on, a little lower, by the small path that climbs back to the ridge on the left; cross a low stone wall and reach a small col, where the path bears slightly left into the cork oaks, drops and passes to the right of a rainwater tank. Leave the path going down on the right and carry straight on; the way then bears right, drops and meets another path. Turn right, then left before the water tower onto a narrow path that comes out on a wide path; carry on to the right. At the next junction go straight on along the houses; the path narrows and comes out on a track: turn left, then right at the treatment plant. Follow the path to a bridge and the church of Notre-Dame des Victoires, go round it on the left and walk down the Rue Jean Jaurès to the tourist office and back to the car park.',
      switches: 'Up the village lanes to the Saint-Pons ruins; left, then a tiny path, right towards the TV relay; through the woods keeping right; left up a small path; past the green gate and up the track; right off the GR 90 at the flat junction to the ruined mill (200 m); west down to the Saint-Pons oratory; straight on along the ridge to a track; right on the concrete track, then the small path back up to the ridge, over a stone wall to a col; down through cork oaks past the rainwater tank; straight on, then right down to another path; right, then left before the water tower, then right on a wide path; straight on along the houses; left on the track, right at the treatment plant; over the bridge to Notre-Dame des Victoires, round it on the left, down the Rue Jean Jaurès to the start.'
    },
    routeNumbers: 'From the Parking du Stade, go up through the village to the Saint-Pons ruins, then up through the woods on the GR 90 to the flat junction, right off it to the ruined mill, back along the Saint-Pons ridge and down past the water tower into the village, as the tourist office describes it.',
    shapeNote: 'A loop from the stadium car park up through the woods to a ruined mill, back along the Saint-Pons ridge and down into Collobrières, as the board publishes it (6.3 km, 149 m, 2 h 15).',
    elevationText: 'Official 6.3 km loop, 149 m of climb, 2 h 15, between 149 m and 286 m on the GPX (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 6.32 km and 141 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the ruined mill above Collobrières with the view over the Malière valley',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The start and the last stretch run through the lanes and streets of Collobrières, down the Rue Jean Jaurès: keep your dog close where cars pass',
      'The paths are stony and gravelly in places, with a few short steep drops: let your dog take them slowly',
      HEAT[0]
    ],
    terrainType: 'Woodland paths, forest tracks and a ridge path',
    shadeDesc: 'The climb and the descent run through woods of cork oaks and chestnut trees; the ridge near the mill and the oratory is more open maquis.',
    terrainDesc: 'The Maures here show two faces: cork-oak and chestnut forests on the schist of the north slopes and maquis with maritime, umbrella and Aleppo pines on the south side. Paths and tracks climb through the woods to a ruined mill with a view over the Malière valley, then follow the Saint-Pons ridge with views of the village roofs before dropping back into Collobrières.',
    waterDesc: NO_WATER,
    dogNotes: 'A varied woodland and ridge walk with a gentle climb; keep your dog close through the village at the start and the end.',
    tips: 'Park at the Parking du Stade at the east end of Collobrières: 6.3 km, 149 m of climb, 2 h 15 as the tourist office lists. Good all year; in summer go early.',
    desc: 'A loop from Collobrières up through cork-oak and chestnut woods to a ruined mill above the Malière valley and back along the Saint-Pons ridge: 6.3 km, 2 h 15 as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(DECOUVERTE_TITLE)],
    links: LAV_LINKS(DECOUVERTE_TITLE, DECOUVERTE_URL, DECOUVERTE_PDF),
    line: { guidefile: 'provence-15/lav-sentier-de-decouverte.gpx', km: 6.32, ascent: 149, time: '2:15' },
    it: {
      gloss: 'un anello dal Parking du Stade di Collobrières su nel bosco lungo il GR 90 fino a un mulino in rovina sopra la valle della Malière, lungo la cresta di Saint-Pons tra le sughere e di nuovo giù nel villaggio',
      desc: 'Un anello da Collobrières su tra boschi di sughere e castagni fino a un mulino in rovina sopra la valle della Malière e ritorno lungo la cresta di Saint-Pons: 6,3 km, 2 h 15 come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia al Parking du Stade, all’uscita est di Collobrières: 6,3 km, 149 m di dislivello, 2 h 15 come indica l’ufficio del turismo. Va bene tutto l’anno; d’estate parti presto.',
      terrainType: 'Sentieri nel bosco, piste forestali e un sentiero di cresta',
      shadeDesc: 'La salita e la discesa passano tra boschi di sughere e castagni; la cresta vicino al mulino e all’oratorio è macchia più aperta.',
      terrainDesc: 'Qui i Maures mostrano due volti: foreste di sughere e castagni sugli scisti dei versanti nord e macchia con pini marittimi, pini domestici e pini d’Aleppo sul versante sud. Sentieri e piste salgono nel bosco fino a un mulino in rovina con vista sulla valle della Malière, poi seguono la cresta di Saint-Pons con vista sui tetti del villaggio prima di scendere di nuovo a Collobrières.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un percorso vario tra bosco e cresta, con una salita dolce; tieni il cane vicino nel villaggio alla partenza e all’arrivo.',
      startLabel: 'Il Parking du Stade all’uscita est di Collobrières, la partenza ufficiale',
      start: 'Parti dal Parking du Stade, sulla D14 all’uscita est di Collobrières.',
      sequence: 'Dal parcheggio sali tra i vicoli del villaggio fino ai ruderi della chiesa di Saint-Pons, sul loro sperone. Lì prendi il sentiero che parte a sinistra, poi un sentierino, e gira subito a destra verso il ripetitore TV. Il percorso passa nel bosco (tieni la destra), raggiunge per un attimo una pista e la lascia subito per un piccolo sentiero a sinistra che sale con regolarità. Ritrova una pista: lascia il cancello verde alla tua destra e sali lungo la pista. A un incrocio di più sentieri in piano lascia il GR 90 e gira a destra sul sentiero largo oltre le arnie fino al mulino in rovina, 200 m più avanti, con vista sulla valle della Malière e sul Gouffre du Destéou. Dal mulino prendi il sentiero che scende verso ovest fino all’oratorio di Saint-Pons. Vai dritto verso ovest oltre la scarpata e segui il sentiero lungo la cresta fino a una pista. Gira a destra sulla pista cementata, poi prosegui dritto, un po’ più in basso, per il sentierino che risale a sinistra verso la cresta; supera un muretto di pietra e arriva a un colletto, dove il sentiero piega leggermente a sinistra tra le sughere, scende e passa a destra di una cisterna per l’acqua piovana. Lascia il sentiero che scende a destra e prosegui dritto; il percorso piega poi a destra, scende e incrocia un altro sentiero. Gira a destra, poi a sinistra prima del serbatoio dell’acqua su un sentierino che sbuca su un sentiero largo; prosegui a destra. All’incrocio successivo vai dritto lungo le case; il sentiero si restringe e sbuca su una pista: gira a sinistra, poi a destra al depuratore. Segui il sentiero fino a un ponte e alla chiesa di Notre-Dame des Victoires, aggirala a sinistra e scendi per la Rue Jean Jaurès fino all’ufficio del turismo e al parcheggio.',
      switches: 'Su per i vicoli fino ai ruderi di Saint-Pons; a sinistra, poi un sentierino, a destra verso il ripetitore TV; nel bosco tenendo la destra; a sinistra su per un piccolo sentiero; oltre il cancello verde e su per la pista; a destra fuori dal GR 90 all’incrocio in piano fino al mulino in rovina (200 m); giù verso ovest all’oratorio di Saint-Pons; dritto lungo la cresta fino a una pista; a destra sulla pista cementata, poi il sentierino che risale alla cresta, oltre un muretto fino a un colletto; giù tra le sughere oltre la cisterna; dritto, poi a destra giù fino a un altro sentiero; a destra, poi a sinistra prima del serbatoio, poi a destra su un sentiero largo; dritto lungo le case; a sinistra sulla pista, a destra al depuratore; oltre il ponte fino a Notre-Dame des Victoires, aggirala a sinistra, giù per la Rue Jean Jaurès fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        'La partenza e l’ultimo tratto passano per i vicoli e le vie di Collobrières, giù per la Rue Jean Jaurès: tieni il cane vicino dove passano le auto',
        'I sentieri sono a tratti sassosi e con ghiaino, con qualche breve discesa ripida: lascia che il cane li affronti con calma',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Lac du Trapan, Bormes-les-Mimosas (loop)
  {
    id: 'provence-lac-du-trapan-bormes',
    key: 'lav-randonnee-autour-du-lac-du-trapan',
    name: 'Lac du Trapan loop from the dam car park, Bormes-les-Mimosas',
    slug: 'lac-du-trapan-loop-from-the-dam-car-park-bormes-les-mimosas',
    itName: 'Anello del Lac du Trapan dal parcheggio della diga, Bormes-les-Mimosas',
    gloss: 'a short loop from the Trapan dam car park near Bormes-les-Mimosas along the reservoir lined with mimosas and round the lake on waymarked route 8, with views of the sea',
    pageName: TRAPAN_TITLE,
    page: TRAPAN_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking du barrage (au bord de la RN98) · Boucle · Distance : 5,9 km · Dénivelé : 190 m · Durée : 2 h',
    area: 'Barrage du Trapan – Lac du Trapan (Bormes-les-Mimosas)',
    km1: 5.9,
    distance: 5.9,
    elevation: 190,
    hours: '2',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX): a waymarked loop (“Boucle”, “BALISE”, waymarking no. 8) round the Lac du Trapan, a reservoir above Bormes-les-Mimosas, from the dam car park beside the RN98, starting along the dam road by the lake. The page gives only the first step and the waymark number; the guidance follows the lake round on route 8 as the GPX draws it. The page gives 5.9 km, 190 m and 2 h; measured on the board’s GPX 5.8 km and 121 m (climbs on this coast read low on the DEM), so the page’s figures are used. No colour grade; ORMA level from the ground: an easy lakeside walk with short climbs. Commune: Bormes-les-Mimosas (Var), in the Port-Cros national park’s partner zone (no park rules). Roads, as the page gives them: the car park is beside the RN98 (not walked); the walk starts on the “route du barrage” along the lake, whose surface the page does not give; the rest is waymarked path. High point 136 m on the GPX, with sea views: a small hill walk round a reservoir, not farmland. The page warns the walk can be closed when fire risk is high on the Corniche des Maures. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The Trapan dam car park beside the RN98 (Bormes-les-Mimosas), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of the Trapan dam, beside the RN98 west of Bormes-les-Mimosas.',
      sequence: 'From the car park, take the dam road that runs along the reservoir, lined with mimosas. Follow the waymarks of route 8 round the Lac du Trapan, on the slopes above the water, with views over the lake and out to the Mediterranean. Stay on route 8 all the way round the lake and back to the dam and the car park.',
      switches: 'Dam road along the reservoir under the mimosas; waymarked route 8 round the lake, with sea views; back to the dam and the car park.'
    },
    routeNumbers: 'From the Trapan dam car park, walk along the dam road by the reservoir, then follow waymarked route 8 round the lake and back to the dam, as the tourist office describes it.',
    shapeNote: 'A loop round the Lac du Trapan from the dam, as the board publishes it (5.9 km, 190 m, 2 h).',
    elevationText: 'Official 5.9 km loop, 190 m of climb, 2 h, between 37 m and 136 m on the GPX (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 5.8 km and 121 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the Lac du Trapan with mimosas in flower along the dam road and the sea beyond',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The car park is beside the busy RN98: keep your dog on a short lead getting in and out of the car',
      HEAT[0]
    ],
    terrainType: 'Dam road, then waymarked paths round the lake',
    shadeDesc: 'The page gives no detail on shade; the mimosas line the dam road, the slopes round the lake are more open.',
    terrainDesc: 'A small reservoir in the hills above Bormes-les-Mimosas, with mimosas along the dam road that flower in late winter. The waymarked path goes round the lake on its slopes, with views over the water and out to the Mediterranean.',
    waterDesc: NO_WATER,
    dogNotes: 'An easy lakeside loop; keep your dog on a short lead at the car park by the RN98.',
    tips: 'Park at the Trapan dam beside the RN98: 5.9 km, 190 m of climb, 2 h as the tourist office lists. Best in late winter when the mimosas flower; in summer go early.',
    desc: 'A short loop round the Lac du Trapan above Bormes-les-Mimosas, along the dam road lined with mimosas and on waymarked route 8, with views of the sea: 5.9 km, 2 h as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(TRAPAN_TITLE)],
    links: LAV_LINKS(TRAPAN_TITLE, TRAPAN_URL),
    line: { guidefile: 'provence-15/lav-randonnee-autour-du-lac-du-trapan.gpx', km: 5.8, ascent: 190, time: '2:00' },
    sideTrips: [{ km: 0.78, note: 'the short there-and-back down to the shore of the Lac du Trapan' }],
    it: {
      gloss: 'un breve anello dal parcheggio della diga del Trapan vicino a Bormes-les-Mimosas lungo il bacino fiancheggiato da mimose e attorno al lago sul percorso segnato 8, con vista sul mare',
      desc: 'Un breve anello attorno al Lac du Trapan sopra Bormes-les-Mimosas, lungo la strada della diga fiancheggiata da mimose e sul percorso segnato 8, con vista sul mare: 5,9 km, 2 h come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia alla diga del Trapan accanto alla RN98: 5,9 km, 190 m di dislivello, 2 h come indica l’ufficio del turismo. Il periodo migliore è la fine dell’inverno, quando fioriscono le mimose; d’estate parti presto.',
      terrainType: 'Strada della diga, poi sentieri segnati attorno al lago',
      shadeDesc: 'La pagina non dice nulla sull’ombra; le mimose fiancheggiano la strada della diga, i pendii attorno al lago sono più aperti.',
      terrainDesc: 'Un piccolo bacino tra le colline sopra Bormes-les-Mimosas, con mimose lungo la strada della diga che fioriscono a fine inverno. Il sentiero segnato fa il giro del lago sui suoi pendii, con vista sull’acqua e sul Mediterraneo.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un facile anello attorno al lago; tieni il cane al guinzaglio corto al parcheggio accanto alla RN98.',
      startLabel: 'Il parcheggio della diga del Trapan accanto alla RN98 (Bormes-les-Mimosas), la partenza ufficiale',
      start: 'Parti dal parcheggio della diga del Trapan, accanto alla RN98 a ovest di Bormes-les-Mimosas.',
      sequence: 'Dal parcheggio prendi la strada della diga che costeggia il bacino, fiancheggiata da mimose. Segui la segnaletica del percorso 8 attorno al Lac du Trapan, sui pendii sopra l’acqua, con vista sul lago e sul Mediterraneo. Resta sul percorso 8 per tutto il giro del lago fino alla diga e al parcheggio.',
      switches: 'Strada della diga lungo il bacino sotto le mimose; percorso segnato 8 attorno al lago, con vista sul mare; ritorno alla diga e al parcheggio.',
      hazards: [
        FIRE['83'][1],
        'Il parcheggio è accanto alla trafficata RN98: tieni il cane al guinzaglio corto quando scendi e risali in auto',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Dolmen de Gaoutabry, La Londe-les-Maures (loop)
  {
    id: 'provence-dolmen-de-gaoutabry-la-londe',
    key: 'lav-le-dolmen-de-gaoutabry',
    name: 'Dolmen de Gaoutabry loop from the Notre-Dame-des-Maures track, La Londe-les-Maures',
    slug: 'dolmen-de-gaoutabry-loop-from-the-notre-dame-des-maures-track-la-londe-les-maures',
    itName: 'Anello del Dolmen de Gaoutabry dalla pista di Notre-Dame-des-Maures, La Londe-les-Maures',
    gloss: 'a loop from the D88 above La Londe-les-Maures up a fire track through vineyards and maquis to the Dolmen de Gaoutabry, the largest in the Var, and back down through vineyards and olive groves',
    pageName: GAOUTABRY_TITLE,
    page: GAOUTABRY_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking de la piste de Notre Dame des Maures, route de Collobrières (D88) · Boucle · Distance : 7,2 km · Dénivelé : 179 m · Durée : 2 h 35',
    area: 'Piste de Notre-Dame-des-Maures (D88) – Dolmen de Gaoutabry – Notre-Dame-des-Maures (La Londe-les-Maures)',
    km1: 7.2,
    distance: 7.2,
    elevation: 179,
    hours: '2.58',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX, walk sheet PDF): a waymarked walking and cycling loop (“Boucle”, “BALISE”) from the car park of the Notre-Dame-des-Maures track on the Collobrières road (D88), up the DFCI track “Notre Dame Des Maures / Dolmen de Gaoutabry” through vineyards to the hilltop, a short path up to the dolmen and back down it by water tank LMS 12, then down wide tracks through vineyards and past an olive grove to the plain, through the hamlet of Notre-Dame-des-Maures on a tarmac road and back by a path along a fence and the outward track. The page gives 7.2 km, 179 m and 2 h 35 on foot; measured on the board’s GPX 7.04 km and 180 m, so the page’s figures are used. No colour grade; ORMA level from the ground: an easy walk on earth tracks (“Terre”). Commune: La Londe-les-Maures (Var), in the Port-Cros national park’s partner zone (no park rules). Roads, as the page gives them: the D88 only at the car park (not walked); a tarmac road (“route goudronnée”) through the hamlet of Notre-Dame-des-Maures, roughly half a kilometre on the GPX; the rest is DFCI tracks and paths. A hill walk through maquis and cork oaks to a listed Neolithic dolmen, high point 213 m, with vineyards at the foot: not a heritage stroll. Shared with mountain bikes and gravel bikes. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The car park of the Notre-Dame-des-Maures track on the Collobrières road, D88 (La Londe-les-Maures), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park of the Notre-Dame-des-Maures track on the Collobrières road (D88), north of La Londe-les-Maures.',
      sequence: 'From the car park, take the DFCI track signed “Notre Dame Des Maures / Dolmen de Gaoutabry”, which climbs gently through the vineyards. Ignore the first track on the right, then follow the sign for the dolmen onto a track on the right. Carry on to the top of the hill, where an open area marks the prehistoric site. At water tank LMS 12, take the first path on the left, at right angles to the track you came up, and climb the small path up the slope to the dolmen. Come back down the same small path and carry on along the same way until it comes out on a wider track; turn left. At an open area where several tracks meet, keep slightly left on the wide track and go downhill. Pass a track going off to the right and keep going down towards the plain on the wide track, through vineyards and along an olive grove on your left, to the end of the track. Turn right and walk through the hamlet of Notre-Dame-des-Maures on the tarmac road. At the end of the hamlet, leave the road on the left for a path along a fence to a first vineyard, and carry on to the outward track; turn right on it back to the car park.',
      switches: 'DFCI track “Notre Dame Des Maures / Dolmen de Gaoutabry” up through vineyards; past the first track on the right, then right at the dolmen sign; up to the open hilltop; left at water tank LMS 12 and up the small path to the dolmen; back down the same path and on to a wider track, left; slightly left at the open junction and downhill; past a track on the right, down through vineyards and past an olive grove to the end of the track; right through the hamlet of Notre-Dame-des-Maures on tarmac; left off the road on a path along a fence; right on the outward track back to the car park.'
    },
    routeNumbers: 'From the car park on the D88, follow the DFCI track Notre Dame Des Maures / Dolmen de Gaoutabry up through the vineyards to the hilltop and the dolmen by water tank LMS 12, then down the wide tracks and through the hamlet back to the start, as the tourist office describes it.',
    shapeNote: 'A loop up a fire track to the Dolmen de Gaoutabry, with a few minutes up and back on a small path to the stones, and down another track through the vineyards, as the board publishes it (7.2 km, 179 m, 2 h 35).',
    elevationText: 'Official 7.2 km loop, 179 m of climb, 2 h 35 on foot, between 44 m and 213 m on the GPX (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 7.04 km and 180 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the Dolmen de Gaoutabry in its enclosure on the hilltop, with the maquis and the sea towards the Îles d’Or behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'Back through the hamlet of Notre-Dame-des-Maures you walk on a tarmac road: keep your dog on a short lead there',
      'The tracks are a signed mountain-bike and gravel-bike route too: keep your dog close and step aside for bikes on the descents',
      HEAT[0]
    ],
    terrainType: 'Earth fire tracks, a short path and a hamlet road',
    shadeDesc: 'The page gives no detail on shade; the tracks cross vineyards and low maquis, with cork oaks here and there.',
    terrainDesc: 'From the vineyards of the Notre-Dame-des-Maures valley a fire track climbs through typical Maures maquis of strawberry trees, heather, cistus and cork oaks to a hilltop with the Dolmen de Gaoutabry, a Neolithic collective tomb and the largest megalith in the Var, inside an enclosure you can walk into. The way down crosses vineyards and passes an olive grove, with views of the sea, La Londe, the Salins d’Hyères and the Îles d’Or.',
    waterDesc: NO_WATER,
    dogNotes: 'An easy loop on wide earth tracks; keep your dog close for bikes and on the hamlet road near the end.',
    tips: 'Park at the start of the Notre-Dame-des-Maures track on the D88 towards Collobrières: 7.2 km, 179 m of climb, 2 h 35 as the tourist office lists. Good from autumn to spring; bring sun cream and water, as the page says.',
    desc: 'A loop from the D88 above La Londe-les-Maures up a fire track through vineyards and maquis to the Dolmen de Gaoutabry, the largest in the Var, with views to the sea and the Îles d’Or: 7.2 km, 2 h 35 as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(GAOUTABRY_TITLE)],
    links: LAV_LINKS(GAOUTABRY_TITLE, GAOUTABRY_URL, GAOUTABRY_PDF),
    line: { guidefile: 'provence-15/lav-le-dolmen-de-gaoutabry.gpx', km: 7.04, ascent: 179, time: '2:35' },
    it: {
      gloss: 'un anello dalla D88 sopra La Londe-les-Maures su per una pista antincendio tra vigneti e macchia fino al Dolmen de Gaoutabry, il più grande del Var, e ritorno tra vigneti e uliveti',
      desc: 'Un anello dalla D88 sopra La Londe-les-Maures su per una pista antincendio tra vigneti e macchia fino al Dolmen de Gaoutabry, il più grande del Var, con vista sul mare e sulle Îles d’Or: 7,2 km, 2 h 35 come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia all’inizio della pista di Notre-Dame-des-Maures sulla D88 verso Collobrières: 7,2 km, 179 m di dislivello, 2 h 35 come indica l’ufficio del turismo. Ideale dall’autunno alla primavera; porta crema solare e acqua, come dice la pagina.',
      terrainType: 'Piste antincendio sterrate, un breve sentiero e una strada di borgo',
      shadeDesc: 'La pagina non dice nulla sull’ombra; le piste attraversano vigneti e macchia bassa, con qualche sughera qua e là.',
      terrainDesc: 'Dai vigneti della valle di Notre-Dame-des-Maures una pista antincendio sale nella tipica macchia dei Maures, con corbezzoli, eriche, cisti e sughere, fino a una collina con il Dolmen de Gaoutabry, una tomba collettiva neolitica e il più grande megalite del Var, dentro un recinto in cui puoi entrare. La discesa attraversa vigneti e passa accanto a un uliveto, con vista sul mare, su La Londe, sulle Salins d’Hyères e sulle Îles d’Or.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un anello facile su larghe piste sterrate; tieni il cane vicino per le bici e sulla strada del borgo verso la fine.',
      startLabel: 'Il parcheggio della pista di Notre-Dame-des-Maures sulla strada per Collobrières, D88 (La Londe-les-Maures), la partenza ufficiale',
      start: 'Parti dal parcheggio della pista di Notre-Dame-des-Maures sulla strada per Collobrières (D88), a nord di La Londe-les-Maures.',
      sequence: 'Dal parcheggio prendi la pista DFCI indicata “Notre Dame Des Maures / Dolmen de Gaoutabry”, che sale dolcemente tra i vigneti. Ignora la prima pista a destra, poi segui l’indicazione del dolmen su una pista a destra. Prosegui fino in cima alla collina, dove una zona aperta segna il sito preistorico. Alla cisterna LMS 12 prendi il primo sentiero a sinistra, perpendicolare alla pista di salita, e sali per il sentierino lungo il pendio fino al dolmen. Torna giù per lo stesso sentierino e prosegui sulla stessa via finché sbuca su una pista più larga; gira a sinistra. In una zona aperta dove si incontrano più piste tieni leggermente la sinistra sulla pista larga e scendi. Supera una pista che parte a destra e continua a scendere verso la pianura sulla pista larga, tra i vigneti e lungo un uliveto alla tua sinistra, fino alla fine della pista. Gira a destra e attraversa il borgo di Notre-Dame-des-Maures sulla strada asfaltata. All’uscita del borgo lascia la strada a sinistra per un sentiero lungo una recinzione fino a un primo vigneto, e prosegui fino alla pista dell’andata; prendila a destra per tornare al parcheggio.',
      switches: 'Pista DFCI “Notre Dame Des Maures / Dolmen de Gaoutabry” su tra i vigneti; oltre la prima pista a destra, poi a destra all’indicazione del dolmen; su fino alla cima aperta; a sinistra alla cisterna LMS 12 e su per il sentierino fino al dolmen; giù per lo stesso sentiero e avanti fino a una pista più larga, a sinistra; leggermente a sinistra all’incrocio aperto e in discesa; oltre una pista a destra, giù tra vigneti e lungo un uliveto fino alla fine della pista; a destra nel borgo di Notre-Dame-des-Maures sull’asfalto; a sinistra fuori dalla strada su un sentiero lungo una recinzione; a destra sulla pista dell’andata fino al parcheggio.',
      hazards: [
        FIRE['83'][1],
        'Al ritorno attraversi il borgo di Notre-Dame-des-Maures su una strada asfaltata: lì tieni il cane al guinzaglio corto',
        'Le piste sono anche un percorso segnato per mountain bike e gravel: tieni il cane vicino e fatti da parte per le bici nelle discese',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Rouay de la Cabre, La Londe-les-Maures (loop)
  {
    id: 'provence-rouay-de-la-cabre-la-londe',
    key: 'lav-le-rouay-de-la-cabre',
    name: 'Rouay de la Cabre loop from the Vallon de Tamary, La Londe-les-Maures',
    slug: 'rouay-de-la-cabre-loop-from-the-vallon-de-tamary-la-londe-les-maures',
    itName: 'Anello del Rouay de la Cabre dal Vallon de Tamary, La Londe-les-Maures',
    gloss: 'a loop from the Vallon de Tamary on the Valcros road up the B98 fire track along a stream, by a steep stony path to the B51 near the Dolmen de Gaoutabry and back down the B104 La Valletane track round the Signal du Favanquet',
    pageName: CABRE_TITLE,
    page: CABRE_URL,
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking à l’entrée du Vallon de Tamary, route de Valcros · Boucle · Distance : 9,2 km · Dénivelé : 208 m · Durée : 3 h 15',
    area: 'Vallon de Tamary – piste B98 – piste B51 – piste B104 La Valletane – Signal du Favanquet (La Londe-les-Maures)',
    km1: 9.2,
    distance: 9.2,
    elevation: 208,
    hours: '3.25',
    comment: 'Méditerranée Porte des Maures tourist office walk page on ot-lelavandou.fr (Apidae GPX): a waymarked walking and mountain-bike loop (“Boucle”, “BALISE”) from the car park at the entrance of the Vallon de Tamary on the Valcros road, through a gate onto the B98 DFCI track along the stream past the Tamary wine estate (cattle grid, bridge), past the red-and-white fire barrier, up a wider track past water tank LMS11, then a steep stony path to an open junction with the B51 Notre-Dame-des-Maures track and water tank LMS12, sharp left down the steep B104 La Valletane track round the Signal du Favanquet, past a pond and water tank LMS03 and down to the Valcros road and the car park, past a wood planted by La Londe schoolchildren in 1986. The page gives 9.2 km, 208 m and 3 h 15 on foot; measured on the board’s GPX 9.22 km and 209 m, so the page’s figures are used. No colour grade; ORMA level from the ground: a moderate walk on earth tracks with one steep stony climb (“La pente est raide”) and a steep track down. Commune: La Londe-les-Maures (Var), in the Port-Cros national park’s partner zone (no park rules). Roads, as the page gives them: the car park is on the Valcros road and the last track comes down to it; the rest is DFCI tracks and a path; no D-road walked. The page mentions the short side path to the Dolmen de Gaoutabry at the B51 junction as an optional visit; it is not part of the built line. The page’s “troupeaux” are the flocks that once used the valley (“troupeaux disparus”), so no patou line. Shared with mountain bikes. Dogs: the page has no dog sentence, no rule line.',
    startLabel: 'The car park at the entrance of the Vallon de Tamary on the Valcros road (La Londe-les-Maures), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the entrance of the Vallon de Tamary, on the road to Valcros north of La Londe-les-Maures.',
      sequence: 'From the car park, go through the gate and follow the B98 track, leaving the B104 on your left (it is the way back). Walk along the stream, on your right by the Tamary wine estate, over a cattle grid, then cross a bridge with the stream now on your left, to a junction. Opposite stand a building and a “Tamary B98” sign. Ignore the track on the right and follow the track slightly left past the red-and-white barrier, which must be up: if it is down, the massif is closed, so turn back. Carry on until you cross the stream again and start climbing on a wider track. In a sharp left bend, note water tank LMS11 on the right. At the next right bend, 40 m on, leave the wide track and take the stony path straight ahead. At the first crossing, ignore the side path and keep climbing straight on, steeply, to a junction at the top among tree heather, cistus, rosemary and asphodels. On the open area, turn left onto the B51 Notre-Dame-des-Maures track; on your right are the “Dolmen de Gaoutabry” sign and water tank LMS12. Leave the B51 going on ahead and turn sharp left onto the steep B104 La Valletane track. It skirts the rocky top of the Signal du Favanquet on its left. At the next junction, ignore the track on the right, pass a pond on your right and go straight on. Near water tank LMS03 on your left, take the track on the left down towards the Valcros road and the car park, past a wood planted by La Londe schoolchildren in 1986.',
      switches: 'Through the gate onto the B98, leaving the B104 on the left; along the stream past Tamary, over the cattle grid and the bridge; slightly left past the red-and-white barrier (turn back if it is down); across the stream and up the wider track past tank LMS11; at the next right bend, straight on up the steep stony path; straight on at the first crossing to the top; left on the B51 by tank LMS12; sharp left on the steep B104 La Valletane round the Signal du Favanquet; straight on past a pond; left at tank LMS03 down to the Valcros road and the car park.'
    },
    routeNumbers: 'From the Vallon de Tamary car park, follow the B98 track up the stream past the Tamary estate, then the steep stony path up to the B51 by tank LMS12, and down the B104 La Valletane track back to the start, as the tourist office describes it.',
    shapeNote: 'A loop up the Tamary valley on the B98 and back down the B104 La Valletane track round the Signal du Favanquet, as the board publishes it (9.2 km, 208 m, 3 h 15).',
    elevationText: 'Official 9.2 km loop, 208 m of climb, 3 h 15 on foot, between 41 m and 239 m on the GPX (Méditerranée Porte des Maures tourist office, walk page on ot-lelavandou.fr). Measured on the board’s GPX: 9.22 km and 209 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the B104 La Valletane track in the maquis below the rocks of the Signal du Favanquet, with the sea at sunset',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0] + '; if the red-and-white barrier on the B98 is down, the massif is closed: turn back',
      'The climb from the wide track to the B51 is a steep stony path, and the B104 starts with a steep descent: let your dog take them slowly',
      'Near the Tamary estate the track crosses a cattle grid: carry your dog or guide it across so its paws do not slip between the bars',
      HEAT[0]
    ],
    terrainType: 'Earth fire tracks and a steep stony path',
    shadeDesc: 'The page gives no detail on shade; the valley track follows a stream, the tracks higher up cross open maquis.',
    terrainDesc: 'The Rouay de la Cabre, the “valley of the goat”, was once a way for goats and sheep; vineyards and olive trees have taken the place of the flocks. Fire tracks follow the Tamary stream, then a stony path climbs through tree heather, cistus, rosemary and asphodels to the ridge, where the La Valletane track circles below the rocks of the Signal du Favanquet with views towards the sea.',
    waterDesc: NO_WATER,
    dogNotes: 'A varied loop on fire tracks; watch for bikes on the descents and help your dog over the cattle grid near Tamary.',
    tips: 'Park at the entrance of the Vallon de Tamary on the road to Valcros: 9.2 km, 208 m of climb, 3 h 15 as the tourist office lists. Good from autumn to spring; bring sun cream and water, as the page says.',
    desc: 'A loop from the Vallon de Tamary near La Londe-les-Maures up fire tracks along a stream, by a steep stony path to the ridge near the Dolmen de Gaoutabry and back round the Signal du Favanquet: 9.2 km, 3 h 15 as the Méditerranée Porte des Maures tourist office lists.',
    sources: [LAV_SRC(CABRE_TITLE)],
    links: LAV_LINKS(CABRE_TITLE, CABRE_URL),
    line: { guidefile: 'provence-15/lav-le-rouay-de-la-cabre.gpx', km: 9.22, ascent: 208, time: '3:15' },
    it: {
      gloss: 'un anello dal Vallon de Tamary sulla strada per Valcros su per la pista antincendio B98 lungo un ruscello, per un sentiero ripido e sassoso fino alla B51 vicino al Dolmen de Gaoutabry e ritorno per la pista B104 La Valletane attorno al Signal du Favanquet',
      desc: 'Un anello dal Vallon de Tamary vicino a La Londe-les-Maures su per piste antincendio lungo un ruscello, per un sentiero ripido e sassoso fino alla cresta vicino al Dolmen de Gaoutabry e ritorno attorno al Signal du Favanquet: 9,2 km, 3 h 15 come indica l’ufficio del turismo Méditerranée Porte des Maures.',
      tips: 'Parcheggia all’ingresso del Vallon de Tamary sulla strada per Valcros: 9,2 km, 208 m di dislivello, 3 h 15 come indica l’ufficio del turismo. Ideale dall’autunno alla primavera; porta crema solare e acqua, come dice la pagina.',
      terrainType: 'Piste antincendio sterrate e un sentiero ripido e sassoso',
      shadeDesc: 'La pagina non dice nulla sull’ombra; la pista di fondovalle segue un ruscello, le piste più in alto attraversano macchia aperta.',
      terrainDesc: 'Il Rouay de la Cabre, il “vallone della capra”, era un tempo un passaggio per capre e pecore; vigneti e ulivi hanno preso il posto delle greggi. Le piste antincendio seguono il ruscello di Tamary, poi un sentiero sassoso sale tra eriche arboree, cisti, rosmarino e asfodeli fino alla cresta, dove la pista La Valletane gira sotto le rocce del Signal du Favanquet con vista verso il mare.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Un anello vario su piste antincendio; attenzione alle bici nelle discese e aiuta il cane a superare la griglia per il bestiame vicino a Tamary.',
      startLabel: 'Il parcheggio all’ingresso del Vallon de Tamary sulla strada per Valcros (La Londe-les-Maures), la partenza ufficiale',
      start: 'Parti dal parcheggio all’ingresso del Vallon de Tamary, sulla strada per Valcros a nord di La Londe-les-Maures.',
      sequence: 'Dal parcheggio supera il cancello e segui la pista B98, lasciando la B104 alla tua sinistra (è la via del ritorno). Cammina lungo il ruscello, alla tua destra vicino alla tenuta vinicola di Tamary, oltre una griglia per il bestiame, poi attraversa un ponte con il ruscello ora a sinistra, fino a un incrocio. Di fronte ci sono un edificio e un cartello “Tamary B98”. Ignora la pista a destra e segui la pista leggermente a sinistra oltre la sbarra bianca e rossa, che deve essere alzata: se è abbassata il massiccio è chiuso, quindi torna indietro. Prosegui finché riattraversi il ruscello e cominci a salire su una pista più larga. In una curva stretta a sinistra noti la cisterna LMS11 sulla destra. Alla curva a destra successiva, 40 m più avanti, lascia la pista larga e prendi di fronte il sentiero sassoso. Al primo incrocio ignora il sentiero trasversale e continua a salire dritto, ripido, fino a un incrocio in cima tra eriche arboree, cisti, rosmarino e asfodeli. Sullo spiazzo aperto gira a sinistra sulla pista B51 Notre-Dame-des-Maures; alla tua destra ci sono il cartello “Dolmen de Gaoutabry” e la cisterna LMS12. Lascia la B51 che prosegue di fronte e gira a sinistra in un tornante stretto sulla ripida pista B104 La Valletane. La pista aggira sulla sinistra la cima rocciosa del Signal du Favanquet. All’incrocio successivo ignora la pista a destra, passa accanto a un bacino sulla destra e vai dritto. Vicino alla cisterna LMS03 sulla sinistra prendi la pista a sinistra che scende verso la strada di Valcros e il parcheggio, lungo un bosco piantato dai bambini delle scuole di La Londe nel 1986.',
      switches: 'Oltre il cancello sulla B98, lasciando la B104 a sinistra; lungo il ruscello oltre Tamary, la griglia per il bestiame e il ponte; leggermente a sinistra oltre la sbarra bianca e rossa (torna indietro se è abbassata); oltre il ruscello e su per la pista larga oltre la cisterna LMS11; alla curva a destra successiva, dritto su per il sentiero ripido e sassoso; dritto al primo incrocio fino in cima; a sinistra sulla B51 accanto alla cisterna LMS12; a sinistra in tornante sulla ripida B104 La Valletane attorno al Signal du Favanquet; dritto oltre un bacino; a sinistra alla cisterna LMS03 giù fino alla strada di Valcros e al parcheggio.',
      hazards: [
        FIRE['83'][1] + '; se la sbarra bianca e rossa sulla B98 è abbassata il massiccio è chiuso: torna indietro',
        'La salita dalla pista larga alla B51 è un sentiero ripido e sassoso, e la B104 comincia con una discesa ripida: lascia che il cane li affronti con calma',
        'Vicino alla tenuta di Tamary la pista attraversa una griglia per il bestiame: prendi in braccio il cane o guidalo perché le zampe non scivolino tra le sbarre',
        HEAT[1]
      ]
    }
  },
];

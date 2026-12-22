'use strict';
// Provence batch 19, walks-2: GR stretches in the Var and the Bouches-du-Rhône (GR 51 above Ollioules and Évenos,
// between Ceyreste and Roquefort-la-Bédoule and in the Calanques from the Col de Sormiou; a GR de Pays of the
// Département des Bouches-du-Rhône above Allauch; the GR 99 between Quinson, Artignosc, Baudinard and Bauduen;
// a GR stage from Arles towards Maussane near Fontvieille), each walked there and back on the same path.
// Written from the b19 fact packets (21 Dec 2026). Shade is a placeholder, patched afterwards by script.

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
  '13': ['From 1 June to 30 September the Bouches-du-Rhône prefecture closes the massifs on high fire-risk days (red): check the next day’s map after 6 pm on risque-prevention-incendie.fr/bouches-du-rhone before you go',
         'Dal 1° giugno al 30 settembre la prefettura delle Bouches-du-Rhône chiude i massicci nei giorni di forte rischio incendi (rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/bouches-du-rhone prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];

const NO_WATER = 'No water point is given for this stretch. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'Per questo tratto non è indicato nessun punto acqua. Porta acqua e una ciotola per il cane.';

// Placeholder: the shade figure and sentence are patched afterwards by script.
const SHADE_TBD = 'Shade has not been measured on this stretch yet.';
const SHADE_TBD_IT = 'L’ombra su questo tratto non è ancora stata misurata.';

const NO_RULE = 'no dog rule found for the communes; no board lead rule';
const OWNER = 'owner rules: an officially waymarked OSM route is a source, measured figures allowed; a single stage of a multi-day route is walked there and back';

const gr = (id, pageName, network, operator, page) => ({
  osmRelation: id,
  pageName,
  page: page || `https://www.openstreetmap.org/relation/${id}`,
  quote: `Itinéraire balisé «${pageName}» · ${operator || 'FFRP (réseau GR)'} · OpenStreetMap relation ${id}`,
  src: `OpenStreetMap relation ${id} «${pageName}» (${network === 'rwn' ? 'network rwn: regional GR de Pays' : 'network nwn: national GR network'}, ${operator ? `operator ${operator}` : 'waymarked by the FFRP'}): the waymarked line; figures measured by ORMA on that line (${OWNER})`,
  link: { label: `OpenStreetMap: ${pageName}`, url: `https://www.openstreetmap.org/relation/${id}` },
});
const shapeNote = (route, dest) => `A there-and-back on one stretch of ${route}: out to ${dest} and back the same way; figures measured by ORMA on the waymarked line.`;
const elevText = (km, up, t, lo, hi, route, id, dest) => `Measured by ORMA on the waymarked route: ${km} km there and back, ${up} m of climb, ${t} h, between ${lo} m and ${hi} m. No figures are published for this stretch; the stored line is ${route} in OpenStreetMap (relation ${id}), walked out to ${dest} and back.`;
const pick = o => ({ osmRelation: o.osmRelation, pageName: o.pageName, page: o.page, quote: o.quote });

const GR51 = gr(11862673, 'GR 51, Le Revest-les-Eaux – Marseille', 'nwn');
const GR51_ROUTE = 'the GR 51';
const GR99 = gr(15966595, 'GR 99, Saint-Julien – La Palud', 'nwn');
const GR99_ROUTE = 'the GR 99';
const GRP13 = gr(15901909, 'Du Mont du Marseillais au poteau GB-71', 'rwn', 'Département des Bouches-du-Rhône');
const GRP13_ROUTE = 'the GR de Pays «Du Mont du Marseillais au poteau GB-71» (yellow-and-red waymarks, Département des Bouches-du-Rhône)';
const ROUTO1 = gr(21373347, 'GR, Arles – Maussane', 'nwn', null, 'https://larouto.eu/etape-1-arles-maussane');
const ROUTO1_ROUTE = 'the GR from Arles to Maussane (La Routo, stage 1)';

// Calanques core (WRITER-CAL9.md)
const CAL_LEAD = 'Keep your dog on a lead for the whole walk: in the core of the Parc national des Calanques, dogs must be on a lead (park rule).';
const CAL_LEAD_IT = 'Tieni il cane al guinzaglio per tutto il percorso: nel cuore del Parc national des Calanques i cani devono stare al guinzaglio (regola del parco).';
const CAL_SRC = 'Parc national des Calanques, «Bons gestes et réglementation»: in the core of the park walking a dog off the lead is prohibited';
const CAL_LINK = { label: 'Calanques National Park rules (dogs on a lead)', url: 'https://calanques-parcnational.fr/votre-visite/bons-gestes-et-reglementation' };
const ROADS_LINK = { label: 'Parc national des Calanques: summer closure of the access roads', url: 'https://calanques-parcnational.fr/fermeture-des-routes-dacces' };
const SORMIOU_TIP = 'The Sormiou road is closed to cars in summer: check the park’s road-closure page before you drive to the Col de Sormiou.';
const SORMIOU_TIP_IT = 'D’estate la strada di Sormiou è chiusa alle auto: controlla la pagina del parco sulle chiusure delle strade prima di andare in auto al Col de Sormiou.';

module.exports = [
  // ---------------------------------------------------------------- gr11862673-0
  {
    id: 'provence-capeu-gros-from-ollioules-gr51',
    key: 'gr11862673-0',
    ...pick(GR51),
    name: 'Capeu Gros from Ollioules',
    slug: 'capeu-gros-from-ollioules',
    itName: 'Capeu Gros da Ollioules',
    gloss: 'a there-and-back from Ollioules on the GR 51, past the ruins of the Château d’Ollioules and up a path by the Barre de Taillan and the Télégraphe Chappe to the summit of Capeu Gros',
    loop: true,
    shape: 'out-and-back',
    area: 'Ollioules – Château d’Ollioules – Chemin de l’Oratoire – Barre de Taillan – Télégraphe Chappe – Capeu Gros (Ollioules, Évenos)',
    km1: 9.4,
    distance: 9.4,
    elevation: 561,
    hours: '4.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 51 (OSM relation 11862673, red-and-white waymarks, description «Le Revest-les-Eaux - Marseille»; the relation's start town is not this walk's start), walked from a car park with a GR 51 information board in Ollioules out to the summit of Capeu Gros (433 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 9.4 km, 561 m and 4:15 h are measured by ORMA (one way 4.71 km), between 51 m and 414 m. Communes: Ollioules and Évenos (Var). Protected areas: none on the line. Roads: 229 m of tertiary or bigger counting both ways (the Route du Gros Cerveau, crossed and followed for 65 m one way); quiet lanes 47% (lanes and streets round the edge of Ollioules, from the Chemin de Sainte-Barbe past the château to the end of the Chemin de l'Oratoire at 2.8 km); the last 1.9 km is path. OSM: 216 m tagged access=private on the lanes, foot=yes on 2.06 km; no mountain_hiking (T2) on the line (2.2 km hiking one way), so no caution line. Nature check: under half the walk is lanes, and the destination is a summit reached by 1.9 km of hill path. ${NO_RULE}.`,
    startLabel: 'The car park with the GR 51 information board in Ollioules, on the Route de la Pointe à Ollioules',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park in Ollioules by the GR 51 information board, on the Route de la Pointe à Ollioules.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 51 along the Route de la Pointe à Ollioules, a tarmac lane, for about 100 m, then the Chemin des Hauts de Sainte-Barbe for about 200 m. At about 0.3 km a short path leads to the Route du Gros Cerveau: follow the road for about 65 m, then take the Chemin de Sainte-Barbe, first a path for about 370 m and from about 0.9 km a lane. At about 1.3 km you pass the ruins of the Château d’Ollioules; carry on down the Rue Roger Salengro, a cobbled street, past the Fontaine rue du Rentier (1.7 km), and along the Chemin de la Bonnefont. At about 1.9 km follow the Chemin de l’Oratoire, a lane, past the Chapelle Notre-Dame d’Espérance (2.2 km), for about 900 m. At about 2.8 km a gravel path takes over and climbs to the Barre de Taillan Est information board at about 3.5 km, near the Grotte du Patrimoine. Keep on the path past the Télégraphe Chappe (338 m) at about 3.9 km and up the last 800 m to the summit of Capeu Gros (433 m), about 4.7 km from the start. Turn round at Capeu Gros and walk back the same way.',
      switches: 'Route de la Pointe à Ollioules and Chemin des Hauts de Sainte-Barbe (0.3 km); path and 65 m of the Route du Gros Cerveau (0.6 km); Chemin de Sainte-Barbe, path then lane, past the Château d’Ollioules (1.3 km); Rue Roger Salengro and Chemin de la Bonnefont (1.9 km); Chemin de l’Oratoire past the Chapelle Notre-Dame d’Espérance (2.2 km); path to the Barre de Taillan (3.5 km) and the Télégraphe Chappe (3.9 km); path to Capeu Gros (4.7 km); back the same way.'
    },
    routeNumbers: 'From the car park in Ollioules, follow the red-and-white waymarks of the GR 51 along lanes past the Château d’Ollioules and up the Chemin de l’Oratoire, then on the path past the Télégraphe Chappe to Capeu Gros; come back the same way.',
    shapeNote: shapeNote(GR51_ROUTE, 'Capeu Gros'),
    elevationText: elevText(9.4, 561, '4:15', 51, 414, GR51_ROUTE, 11862673, 'Capeu Gros'),
    photo: null,
    photoWanted: 'the path near the Télégraphe Chappe or the summit of Capeu Gros, with the view over Ollioules and the coast',
    shade: 13,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'The first 2.8 km follow lanes and streets round the edge of Ollioules, with 65 m on the Route du Gros Cerveau: keep your dog on a short lead there and watch for cars'
    ],
    terrainType: 'Lanes, then a hill path to a summit',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 15% of it",
    terrainDesc: 'The walk leaves Ollioules on lanes and old streets, past the ruins of its château and the Chapelle Notre-Dame d’Espérance. From the end of the Chemin de l’Oratoire a path climbs steadily along the Barre de Taillan, past the Télégraphe Chappe, to the summit of Capeu Gros at 433 m.',
    waterDesc: 'The Fontaine rue du Rentier is on the way in Ollioules, at about 1.7 km; no water is given on the hill path. Bring water and a bowl for your dog.',
    dogNotes: 'Nearly half of this walk is on lanes and streets at the edge of Ollioules, so keep your dog on a short lead until the path starts at about 2.8 km. The climb of 561 m is steady: give your dog a rest on the way up.',
    tips: 'Start at the car park in Ollioules by the GR 51 information board: 9.4 km with 561 m of climb, 4:15 h there and back as measured on the waymarked route. Best from autumn to spring.',
    desc: 'A there-and-back from Ollioules on the GR 51, past the château ruins and up a hill path by the Télégraphe Chappe to Capeu Gros: 9.4 km, 4:15 h there and back, as measured on the waymarked route.',
    sources: [GR51.src],
    links: [GR51.link],
    line: { guidefile: 'provence-19/gr11862673-0.gpx', km: 9.42, ascent: 561, time: '4:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno da Ollioules sul GR 51, oltre i ruderi del Château d’Ollioules e su per un sentiero lungo la Barre de Taillan e il Télégraphe Chappe fino alla cima di Capeu Gros',
      desc: 'Un andata e ritorno da Ollioules sul GR 51, oltre i ruderi del castello e su per un sentiero di collina vicino al Télégraphe Chappe fino a Capeu Gros: 9,4 km, 4:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio di Ollioules vicino al pannello informativo del GR 51: 9,4 km con 561 m di dislivello, 4:15 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera.',
      terrainType: 'Stradine, poi un sentiero di collina fino a una cima',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 15%",
      terrainDesc: 'Il percorso esce da Ollioules per stradine e vecchie vie, oltre i ruderi del castello e la Chapelle Notre-Dame d’Espérance. Dalla fine del Chemin de l’Oratoire un sentiero sale costante lungo la Barre de Taillan, oltre il Télégraphe Chappe, fino alla cima di Capeu Gros a 433 m.',
      waterDesc: 'La Fontaine rue du Rentier è lungo il percorso a Ollioules, a circa 1,7 km; sul sentiero di collina non è indicata acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Quasi metà del percorso è su stradine e vie ai margini di Ollioules: tieni il cane al guinzaglio corto finché a circa 2,8 km non comincia il sentiero. La salita di 561 m è costante: fai fare una pausa al cane lungo la strada.',
      startLabel: 'Il parcheggio con il pannello informativo del GR 51 a Ollioules, sulla Route de la Pointe à Ollioules',
      start: 'Parti dal parcheggio di Ollioules vicino al pannello informativo del GR 51, sulla Route de la Pointe à Ollioules.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 51 lungo la Route de la Pointe à Ollioules, una stradina asfaltata, per circa 100 m, poi il Chemin des Hauts de Sainte-Barbe per circa 200 m. A circa 0,3 km un breve sentiero porta alla Route du Gros Cerveau: seguila per circa 65 m, poi prendi il Chemin de Sainte-Barbe, prima un sentiero per circa 370 m e da circa 0,9 km una stradina. A circa 1,3 km passi i ruderi del Château d’Ollioules; prosegui giù per la Rue Roger Salengro, una via acciottolata, oltre la Fontaine rue du Rentier (1,7 km), e lungo il Chemin de la Bonnefont. A circa 1,9 km segui il Chemin de l’Oratoire, una stradina, oltre la Chapelle Notre-Dame d’Espérance (2,2 km), per circa 900 m. A circa 2,8 km comincia un sentiero in ghiaia che sale fino al pannello informativo Barre de Taillan Est a circa 3,5 km, vicino alla Grotte du Patrimoine. Resta sul sentiero oltre il Télégraphe Chappe (338 m) a circa 3,9 km e su per gli ultimi 800 m fino alla cima di Capeu Gros (433 m), a circa 4,7 km dalla partenza. A Capeu Gros torna indietro per la stessa strada.',
      switches: 'Route de la Pointe à Ollioules e Chemin des Hauts de Sainte-Barbe (0,3 km); sentiero e 65 m della Route du Gros Cerveau (0,6 km); Chemin de Sainte-Barbe, prima sentiero poi stradina, oltre il Château d’Ollioules (1,3 km); Rue Roger Salengro e Chemin de la Bonnefont (1,9 km); Chemin de l’Oratoire oltre la Chapelle Notre-Dame d’Espérance (2,2 km); sentiero fino alla Barre de Taillan (3,5 km) e al Télégraphe Chappe (3,9 km); sentiero fino a Capeu Gros (4,7 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'I primi 2,8 km seguono stradine e vie ai margini di Ollioules, con 65 m sulla Route du Gros Cerveau: tieni il cane al guinzaglio corto e fai attenzione alle auto'
      ]
    }
  },
  // ---------------------------------------------------------------- gr11862673-4
  {
    id: 'provence-le-croupatier-from-col-du-corps-de-garde-gr51',
    key: 'gr11862673-4',
    ...pick(GR51),
    name: 'Le Croupatier from the Col du Corps de Garde',
    slug: 'le-croupatier-from-the-col-du-corps-de-garde',
    itName: 'Le Croupatier dal Col du Corps de Garde',
    gloss: 'a short there-and-back in Évenos on the GR 51, from the Col du Corps de Garde along a rocky path and the Chemin du Baou de Quatre Ouro track to Le Croupatier',
    loop: true,
    shape: 'out-and-back',
    area: 'Col du Corps de Garde – Chemin du Baou de Quatre Ouro – Le Croupatier (Évenos)',
    km1: 4.7,
    distance: 4.7,
    elevation: 111,
    hours: '1.5',
    comment: `GR stage as a there-and-back: one stretch of the GR 51 (OSM relation 11862673, red-and-white waymarks, description «Le Revest-les-Eaux - Marseille»; the relation's start town is not this walk's start), walked from the car park at the Col du Corps de Garde (391 m) out to Le Croupatier and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 4.7 km, 111 m and 1:30 h are measured by ORMA (one way 2.37 km), between 392 m and 499 m. Commune: Évenos (Var). Protected areas: none on the line (the Falaises du Mont Caume APB is not crossed by this stretch). Roads: 0 m of tertiary or bigger; no quiet lanes (0%); rocky path (0.9 km) then gravel track (1.4 km) one way. OSM: no mountain_hiking (T2) on the line (0.9 km hiking one way), so no caution line. ${NO_RULE}.`,
    startLabel: 'The car park at the Col du Corps de Garde (Évenos), on the GR 51',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the Col du Corps de Garde (391 m), in Évenos.',
      sequence: 'From the Col du Corps de Garde, follow the red-and-white waymarks of the GR 51 along the rocky path signed De Le Revest à Ollioules for about 700 m, then a second rocky path for about 200 m. At about 0.9 km join the Chemin du Baou de Quatre Ouro, a gravel track, and follow it for about 1.1 km. At about 2 km carry on along a track for the last 280 m to Le Croupatier, about 2.4 km from the start. Turn round at Le Croupatier and walk back the same way.',
      switches: 'Rocky path De Le Revest à Ollioules (0.9 km); Chemin du Baou de Quatre Ouro track (to about 2 km); track to Le Croupatier (about 2.4 km); back the same way.'
    },
    routeNumbers: 'From the Col du Corps de Garde, follow the red-and-white waymarks of the GR 51 along the rocky path and then the Chemin du Baou de Quatre Ouro track to Le Croupatier; come back the same way.',
    shapeNote: shapeNote(GR51_ROUTE, 'Le Croupatier'),
    elevationText: elevText(4.7, 111, '1:30', 392, 499, GR51_ROUTE, 11862673, 'Le Croupatier'),
    photo: null,
    photoWanted: 'the rocky GR 51 path just after the Col du Corps de Garde, or the track near Le Croupatier',
    shade: 17,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Rocky path and a gravel track',
    shadeDesc: "Little shade: most of the way is open ground, with woodland on only about 15% of it",
    terrainDesc: 'A short, gentle walk in the hills of Évenos. The GR 51 leaves the Col du Corps de Garde on a rocky path, then follows the gravel track of the Chemin du Baou de Quatre Ouro to Le Croupatier.',
    waterDesc: NO_WATER,
    dogNotes: 'There is no road on this stretch, but the first 900 m are on rock that gets hot in the sun and is hard on paws: walk it in the cool of the day.',
    tips: 'Start at the car park at the Col du Corps de Garde: 4.7 km with 111 m of climb, 1:30 h there and back as measured on the waymarked route. A short walk, good for a cool morning from autumn to spring.',
    desc: 'A short there-and-back from the Col du Corps de Garde on the GR 51, along a rocky path and the Chemin du Baou de Quatre Ouro to Le Croupatier: 4.7 km, 1:30 h there and back, as measured on the waymarked route.',
    sources: [GR51.src],
    links: [GR51.link],
    line: { guidefile: 'provence-19/gr11862673-4.gpx', km: 4.74, ascent: 111, time: '1:30', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno a Évenos sul GR 51, dal Col du Corps de Garde lungo un sentiero roccioso e la pista del Chemin du Baou de Quatre Ouro fino a Le Croupatier',
      desc: 'Un breve andata e ritorno dal Col du Corps de Garde sul GR 51, lungo un sentiero roccioso e il Chemin du Baou de Quatre Ouro fino a Le Croupatier: 4,7 km, 1:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio del Col du Corps de Garde: 4,7 km con 111 m di dislivello, 1:30 h andata e ritorno come misurato sul percorso segnato. Un percorso breve, adatto a una mattina fresca dall’autunno alla primavera.',
      terrainType: 'Sentiero roccioso e una pista in ghiaia',
      shadeDesc: "Poca ombra: gran parte del percorso è allo scoperto, con bosco solo su circa il 15%",
      terrainDesc: 'Un percorso breve e facile sulle colline di Évenos. Il GR 51 lascia il Col du Corps de Garde su un sentiero roccioso, poi segue la pista in ghiaia del Chemin du Baou de Quatre Ouro fino a Le Croupatier.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Su questo tratto non ci sono strade, ma i primi 900 m sono su roccia che al sole scotta ed è dura per le zampe: percorrilo nelle ore fresche.',
      startLabel: 'Il parcheggio del Col du Corps de Garde (Évenos), sul GR 51',
      start: 'Parti dal parcheggio del Col du Corps de Garde (391 m), a Évenos.',
      sequence: 'Dal Col du Corps de Garde segui i segnavia bianco-rossi del GR 51 lungo il sentiero roccioso indicato De Le Revest à Ollioules per circa 700 m, poi un secondo sentiero roccioso per circa 200 m. A circa 0,9 km prendi il Chemin du Baou de Quatre Ouro, una pista in ghiaia, e seguilo per circa 1,1 km. A circa 2 km prosegui su una pista per gli ultimi 280 m fino a Le Croupatier, a circa 2,4 km dalla partenza. A Le Croupatier torna indietro per la stessa strada.',
      switches: 'Sentiero roccioso De Le Revest à Ollioules (0,9 km); pista del Chemin du Baou de Quatre Ouro (fino a circa 2 km); pista fino a Le Croupatier (circa 2,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },
  // ---------------------------------------------------------------- gr11862673-5
  {
    id: 'provence-pas-d-ouillier-from-mauregard-gr51',
    key: 'gr11862673-5',
    ...pick(GR51),
    name: 'Pas d’Ouillier from Mauregard',
    slug: 'pas-d-ouillier-from-mauregard',
    itName: 'Pas d’Ouillier da Mauregard',
    gloss: 'a long there-and-back on forest tracks of the GR 51 from near Mauregard (Ceyreste), past the Cabanon du Marquis and the Refuge de Roquefort-la-Bédoule, to the Pas d’Ouillier',
    loop: true,
    shape: 'out-and-back',
    area: 'Mauregard – Cabanon du Marquis – Refuge de Roquefort-la-Bédoule – Pas d’Ouillier (Ceyreste, Roquefort-la-Bédoule)',
    km1: 13.8,
    distance: 13.8,
    elevation: 338,
    hours: '4.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 51 (OSM relation 11862673, red-and-white waymarks, description «Le Revest-les-Eaux - Marseille»; the relation's start town is not this walk's start), walked from a point on the GR about 335 m from the hamlet of Mauregard (Ceyreste; Parking du Grand Caunet about 460 m away) out to the Pas d’Ouillier (347 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 13.8 km, 338 m and 4:15 h are measured by ORMA (one way 6.92 km), between 342 m and 514 m. Communes: Ceyreste and Roquefort-la-Bédoule (Bouches-du-Rhône). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; no quiet lanes (0%); tracks all the way except a 390 m path one way. OSM: no sac_scale on the line, no mountain_hiking (T2), so no caution line. ${NO_RULE}.`,
    startLabel: 'The GR 51 near the hamlet of Mauregard (Ceyreste), about 460 m from the Parking du Grand Caunet',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the GR 51 track about 335 m from the hamlet of Mauregard, in Ceyreste; the Parking du Grand Caunet is about 460 m away.',
      sequence: 'Follow the red-and-white waymarks of the GR 51 along an unpaved track for about 1.8 km, then on compacted and gravel tracks to the Cabanon du Marquis, a shelter, at about 2.6 km. Keep on the tracks for about 2 km more to the Refuge de Roquefort-la-Bédoule, a hut, at about 4.6 km. At about 5.9 km a gravel path takes over for about 390 m, then a gravel track for the last 680 m down to the Pas d’Ouillier (347 m), about 6.9 km from the start. Turn round at the Pas d’Ouillier and walk back the same way, climbing back up on the return.',
      switches: 'Tracks to the Cabanon du Marquis (about 2.6 km); tracks to the Refuge de Roquefort-la-Bédoule (about 4.6 km); gravel path (from about 5.9 km); gravel track down to the Pas d’Ouillier (about 6.9 km); back the same way.'
    },
    routeNumbers: 'From near Mauregard, follow the red-and-white waymarks of the GR 51 along the tracks past the Cabanon du Marquis and the Refuge de Roquefort-la-Bédoule, then down to the Pas d’Ouillier; come back the same way.',
    shapeNote: shapeNote(GR51_ROUTE, 'the Pas d’Ouillier'),
    elevationText: elevText(13.8, 338, '4:15', 342, 514, GR51_ROUTE, 11862673, 'the Pas d’Ouillier'),
    photo: null,
    photoWanted: 'the GR 51 track by the Cabanon du Marquis or the Refuge de Roquefort-la-Bédoule, with the hills around',
    shade: 4,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0]
    ],
    terrainType: 'Long forest tracks in the hills',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'A long, gentle walk on the tracks of the GR 51 in the hills between Ceyreste and Roquefort-la-Bédoule. It passes the Cabanon du Marquis and the Refuge de Roquefort-la-Bédoule, then drops on a short path and a track to the Pas d’Ouillier.',
    waterDesc: NO_WATER,
    dogNotes: 'No road crosses this stretch, but it is long (13.8 km) with no water given: carry enough for your dog for the whole walk, and keep some for the climb back from the Pas d’Ouillier.',
    tips: 'Start on the GR 51 near Mauregard, about 460 m from the Parking du Grand Caunet: 13.8 km with 338 m of climb, 4:15 h there and back as measured on the waymarked route. A long walk: start early, and avoid hot summer days.',
    desc: 'A long there-and-back on the forest tracks of the GR 51 from near Mauregard, past the Cabanon du Marquis and the Refuge de Roquefort-la-Bédoule, to the Pas d’Ouillier: 13.8 km, 4:15 h there and back, as measured on the waymarked route.',
    sources: [GR51.src],
    links: [GR51.link],
    line: { guidefile: 'provence-19/gr11862673-5.gpx', km: 13.84, ascent: 338, time: '4:15', thereAndBack: true },
    it: {
      gloss: 'un lungo andata e ritorno sulle piste forestali del GR 51 da vicino a Mauregard (Ceyreste), oltre il Cabanon du Marquis e il Refuge de Roquefort-la-Bédoule, fino al Pas d’Ouillier',
      desc: 'Un lungo andata e ritorno sulle piste forestali del GR 51 da vicino a Mauregard, oltre il Cabanon du Marquis e il Refuge de Roquefort-la-Bédoule, fino al Pas d’Ouillier: 13,8 km, 4:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal GR 51 vicino a Mauregard, a circa 460 m dal Parking du Grand Caunet: 13,8 km con 338 m di dislivello, 4:15 h andata e ritorno come misurato sul percorso segnato. Un percorso lungo: parti presto ed evita le giornate calde d’estate.',
      terrainType: 'Lunghe piste forestali in collina',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Un percorso lungo e facile sulle piste del GR 51, nelle colline tra Ceyreste e Roquefort-la-Bédoule. Passa il Cabanon du Marquis e il Refuge de Roquefort-la-Bédoule, poi scende per un breve sentiero e una pista fino al Pas d’Ouillier.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Su questo tratto non ci sono strade, ma è lungo (13,8 km) e senza acqua indicata: porta acqua per il cane per tutto il percorso, e tienine per la risalita dal Pas d’Ouillier.',
      startLabel: 'Il GR 51 vicino alla frazione di Mauregard (Ceyreste), a circa 460 m dal Parking du Grand Caunet',
      start: 'Parti dalla pista del GR 51 a circa 335 m dalla frazione di Mauregard, a Ceyreste; il Parking du Grand Caunet è a circa 460 m.',
      sequence: 'Segui i segnavia bianco-rossi del GR 51 lungo una pista sterrata per circa 1,8 km, poi su piste battute e in ghiaia fino al Cabanon du Marquis, un riparo, a circa 2,6 km. Resta sulle piste per altri 2 km circa fino al Refuge de Roquefort-la-Bédoule, un rifugio, a circa 4,6 km. A circa 5,9 km comincia un sentiero in ghiaia per circa 390 m, poi una pista in ghiaia per gli ultimi 680 m in discesa fino al Pas d’Ouillier (347 m), a circa 6,9 km dalla partenza. Al Pas d’Ouillier torna indietro per la stessa strada, risalendo al ritorno.',
      switches: 'Piste fino al Cabanon du Marquis (circa 2,6 km); piste fino al Refuge de Roquefort-la-Bédoule (circa 4,6 km); sentiero in ghiaia (da circa 5,9 km); pista in ghiaia in discesa fino al Pas d’Ouillier (circa 6,9 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1]
      ]
    }
  },
  // ---------------------------------------------------------------- gr11862673-7
  {
    id: 'provence-promontoire-de-l-escu-from-col-de-sormiou-gr51',
    key: 'gr11862673-7',
    ...pick(GR51),
    name: 'Promontoire de l’Escu from the Col de Sormiou',
    slug: 'promontoire-de-l-escu-from-the-col-de-sormiou',
    itName: 'Promontoire de l’Escu dal Col de Sormiou',
    gloss: 'a short there-and-back in the Calanques on the GR 51, from the Col de Sormiou over the Col de Cortiou on a rocky mountain path to the Promontoire de l’Escu',
    loop: true,
    shape: 'out-and-back',
    area: 'Col de Sormiou – Col de Cortiou – Promontoire de l’Escu (Marseille)',
    km1: 4.8,
    distance: 4.8,
    elevation: 320,
    hours: '2.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 51 (OSM relation 11862673, red-and-white waymarks, description «Le Revest-les-Eaux - Marseille»; the relation's start town is not this walk's start), walked from the car park at the Col de Sormiou (167 m) out to the Promontoire de l’Escu and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 4.8 km, 320 m and 2:15 h are measured by ORMA (one way 2.41 km), between 95 m and 243 m. Commune: Marseille (Bouches-du-Rhône). Park: Parc national des Calanques, core (pn:Calanques share 100%): dogs on a lead in the core (park rule), lead line for the whole walk; the 15 April–30 June national rule is not written. Protected areas: no other on the line. Roads: 0 m of tertiary or bigger; no quiet lanes (0%); path all the way. OSM: mountain_hiking (T2) 2.4 km one way, 4.8 km both ways → caution line. The turn-round point is a promontory mapped as a cliff → edge caution. Start access: the Sormiou road is closed to cars in summer (park road-closure page). No commune dog order found.`,
    startLabel: 'The car park at the Col de Sormiou (Marseille), on the GR 51 in the Parc national des Calanques',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the Col de Sormiou (167 m), by the information board on the Grotte Cosquer.',
      sequence: 'From the Col de Sormiou, follow the red-and-white waymarks of the GR 51 onto the mountain path, which climbs to the Col de Cortiou (244 m) at about 0.4 km. Carry on along the rocky path past the Baume n° 9 de Cortiou, a cave, at about 0.7 km, and on for about 1.7 km to the Promontoire de l’Escu, about 2.4 km from the start, above cliffs. Turn round at the Promontoire de l’Escu and walk back the same way, over the Col de Cortiou to the Col de Sormiou.',
      switches: 'Mountain path up to the Col de Cortiou (about 0.4 km); past the Baume n° 9 de Cortiou (about 0.7 km); on to the Promontoire de l’Escu (about 2.4 km); back the same way.'
    },
    routeNumbers: 'From the Col de Sormiou, follow the red-and-white waymarks of the GR 51 up the mountain path to the Col de Cortiou, then on along the rocky path to the Promontoire de l’Escu; come back the same way.',
    shapeNote: shapeNote(GR51_ROUTE, 'the Promontoire de l’Escu'),
    elevationText: elevText(4.8, 320, '2:15', 95, 243, GR51_ROUTE, 11862673, 'the Promontoire de l’Escu'),
    photo: null,
    photoWanted: 'the GR 51 path on the Promontoire de l’Escu with the Calanques cliffs and the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      'All 4.8 km there and back are mapped as a mountain path (T2): rocky and uneven, with steep bits round the Col de Cortiou. Keep your dog close and take it slowly',
      'The Promontoire de l’Escu stands above cliffs: keep your dog on a short lead near the edge'
    ],
    terrainType: 'Rocky mountain path in the Calanques',
    shadeDesc: "Almost no shade: the way runs over open ground",
    terrainDesc: 'A short walk in the limestone hills of the Parc national des Calanques. The GR 51 climbs from the Col de Sormiou to the Col de Cortiou, then follows a rocky path to the Promontoire de l’Escu, a headland above cliffs.',
    waterDesc: NO_WATER,
    dogNotes: CAL_LEAD + ' The path is rock all the way, which gets very hot in the sun and is hard on paws: walk it early and keep water for your dog.',
    tips: 'Start at the car park at the Col de Sormiou: 4.8 km with 320 m of climb, 2:15 h there and back as measured on the waymarked route. ' + SORMIOU_TIP + ' Best from autumn to spring.',
    desc: 'A short there-and-back in the Calanques on the GR 51, from the Col de Sormiou over the Col de Cortiou to the Promontoire de l’Escu: 4.8 km, 2:15 h there and back, as measured on the waymarked route.',
    sources: [CAL_SRC, GR51.src],
    links: [GR51.link, CAL_LINK, ROADS_LINK],
    line: { guidefile: 'provence-19/gr11862673-7.gpx', km: 4.82, ascent: 320, time: '2:15', thereAndBack: true },
    it: {
      gloss: 'un breve andata e ritorno nelle Calanques sul GR 51, dal Col de Sormiou oltre il Col de Cortiou su un sentiero di montagna roccioso fino al Promontoire de l’Escu',
      desc: 'Un breve andata e ritorno nelle Calanques sul GR 51, dal Col de Sormiou oltre il Col de Cortiou fino al Promontoire de l’Escu: 4,8 km, 2:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio del Col de Sormiou: 4,8 km con 320 m di dislivello, 2:15 h andata e ritorno come misurato sul percorso segnato. ' + SORMIOU_TIP_IT + ' Meglio dall’autunno alla primavera.',
      terrainType: 'Sentiero di montagna roccioso nelle Calanques',
      shadeDesc: "Quasi niente ombra: il percorso è tutto allo scoperto",
      terrainDesc: 'Un percorso breve sulle colline calcaree del Parc national des Calanques. Il GR 51 sale dal Col de Sormiou al Col de Cortiou, poi segue un sentiero roccioso fino al Promontoire de l’Escu, un promontorio sopra le falesie.',
      waterDesc: NO_WATER_IT,
      dogNotes: CAL_LEAD_IT + ' Il sentiero è tutto su roccia, che al sole scotta ed è dura per le zampe: percorrilo presto e tieni acqua per il cane.',
      startLabel: 'Il parcheggio del Col de Sormiou (Marsiglia), sul GR 51 nel Parc national des Calanques',
      start: 'Parti dal parcheggio del Col de Sormiou (167 m), vicino al pannello informativo sulla Grotte Cosquer.',
      sequence: 'Dal Col de Sormiou segui i segnavia bianco-rossi del GR 51 sul sentiero di montagna, che sale al Col de Cortiou (244 m) a circa 0,4 km. Prosegui sul sentiero roccioso oltre la Baume n° 9 de Cortiou, una grotta, a circa 0,7 km, e avanti per circa 1,7 km fino al Promontoire de l’Escu, a circa 2,4 km dalla partenza, sopra le falesie. Al Promontoire de l’Escu torna indietro per la stessa strada, oltre il Col de Cortiou fino al Col de Sormiou.',
      switches: 'Sentiero di montagna fino al Col de Cortiou (circa 0,4 km); oltre la Baume n° 9 de Cortiou (circa 0,7 km); avanti fino al Promontoire de l’Escu (circa 2,4 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        'Tutti i 4,8 km tra andata e ritorno sono segnati come sentiero di montagna (T2): roccioso e irregolare, con tratti ripidi intorno al Col de Cortiou. Tieni il cane vicino e vai piano',
        'Il Promontoire de l’Escu è sopra le falesie: vicino al bordo tieni il cane al guinzaglio corto'
      ]
    }
  },
  // ---------------------------------------------------------------- gr11862673-9
  {
    id: 'provence-col-de-sugiton-from-col-de-sormiou-gr51',
    key: 'gr11862673-9',
    ...pick(GR51),
    name: 'Col de Sugiton from the Col de Sormiou',
    slug: 'col-de-sugiton-from-the-col-de-sormiou',
    itName: 'Col de Sugiton dal Col de Sormiou',
    gloss: 'a there-and-back across the Calanques on the GR 51, from the Col de Sormiou over the Col des Escourtines, the Col de Morgiou and the Col des Escampons to the Col de Sugiton',
    loop: true,
    shape: 'out-and-back',
    area: 'Col de Sormiou – Col des Escourtines – Col de Morgiou – Col des Escampons – Col de Sugiton (Marseille)',
    km1: 10.4,
    distance: 10.4,
    elevation: 223,
    hours: '3.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 51 (OSM relation 11862673, red-and-white waymarks, description «Le Revest-les-Eaux - Marseille»; the relation's start town is not this walk's start), walked from the car park at the Col de Sormiou (167 m) out to the Col de Sugiton (215 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 10.4 km, 223 m and 3:15 h are measured by ORMA (one way 5.22 km), between 174 m and 223 m. Commune: Marseille (Bouches-du-Rhône). Park: Parc national des Calanques, core (pn:Calanques share 100%): dogs on a lead in the core (park rule), lead line for the whole walk; the 15 April–30 June national rule is not written. Protected areas: no other on the line (the walk turns round at the Col de Sugiton and does not go down towards Sugiton or En-Vau). Roads: 0 m of tertiary or bigger; quiet lanes about 1%; paths and short tracks. OSM: mountain_hiking (T2) 2.18 km one way, 4.4 km both ways → caution line. Start access: the Sormiou road is closed to cars in summer (park road-closure page). No commune dog order found.`,
    startLabel: 'The car park at the Col de Sormiou (Marseille), on the GR 51 in the Parc national des Calanques',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at the Col de Sormiou (167 m), by the information board on the Grotte Cosquer.',
      sequence: 'From the Col de Sormiou, follow the red-and-white waymarks of the GR 51 along a track for about 450 m, past the Col des Baumettes, then onto a path that is a mountain path in several stretches, with a rocky bit after about 1.9 km, to the Col des Escourtines (213 m) at about 2.2 km. A short gravel track and a mountain path bring you to the Col de Morgiou (198 m) at about 2.7 km. Carry on along an easier path for about 1.4 km, then a short track at about 4.1 km and a mountain path for about 500 m past the Col des Escampons (204 m) at about 4.7 km. A track takes you on to the Col de Sugiton (215 m), about 5.2 km from the start. Turn round at the Col de Sugiton and walk back the same way.',
      switches: 'Track past the Col des Baumettes (0.5 km); path, partly mountain path, to the Col des Escourtines (about 2.2 km); track and mountain path to the Col de Morgiou (about 2.7 km); path (to about 4.1 km); track and mountain path past the Col des Escampons (about 4.7 km); track to the Col de Sugiton (about 5.2 km); back the same way.'
    },
    routeNumbers: 'From the Col de Sormiou, follow the red-and-white waymarks of the GR 51 east along tracks and paths over the Col des Escourtines and the Col de Morgiou to the Col de Sugiton; come back the same way.',
    shapeNote: shapeNote(GR51_ROUTE, 'the Col de Sugiton'),
    elevationText: elevText(10.4, 223, '3:15', 174, 223, GR51_ROUTE, 11862673, 'the Col de Sugiton'),
    photo: null,
    photoWanted: 'the GR 51 path between the Col de Morgiou and the Col de Sugiton, with the white limestone of the Calanques',
    shade: 31,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      'About 4.4 km of the walk, there and back, is mapped as a mountain path (T2), rocky in places: keep your dog close and take those stretches slowly'
    ],
    terrainType: 'Paths and tracks over the cols of the Calanques',
    shadeDesc: "Partly shaded: about 30% of the way runs through woodland, the rest is open",
    terrainDesc: 'The GR 51 crosses the Calanques from col to col, between the Col de Sormiou and the Col de Sugiton, on paths and short tracks through limestone hills. The height hardly changes, but several stretches are rocky mountain path.',
    waterDesc: NO_WATER,
    dogNotes: CAL_LEAD + ' Much of the ground is bare limestone that gets very hot in summer: walk early, and keep water for your dog for the way back.',
    tips: 'Start at the car park at the Col de Sormiou: 10.4 km with 223 m of climb, 3:15 h there and back as measured on the waymarked route. ' + SORMIOU_TIP + ' Best from autumn to spring.',
    desc: 'A there-and-back across the Calanques on the GR 51, from the Col de Sormiou over the Col de Morgiou to the Col de Sugiton: 10.4 km, 3:15 h there and back, as measured on the waymarked route.',
    sources: [CAL_SRC, GR51.src],
    links: [GR51.link, CAL_LINK, ROADS_LINK],
    line: { guidefile: 'provence-19/gr11862673-9.gpx', km: 10.43, ascent: 223, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno attraverso le Calanques sul GR 51, dal Col de Sormiou oltre il Col des Escourtines, il Col de Morgiou e il Col des Escampons fino al Col de Sugiton',
      desc: 'Un andata e ritorno attraverso le Calanques sul GR 51, dal Col de Sormiou oltre il Col de Morgiou fino al Col de Sugiton: 10,4 km, 3:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio del Col de Sormiou: 10,4 km con 223 m di dislivello, 3:15 h andata e ritorno come misurato sul percorso segnato. ' + SORMIOU_TIP_IT + ' Meglio dall’autunno alla primavera.',
      terrainType: 'Sentieri e piste sui colli delle Calanques',
      shadeDesc: "In parte all’ombra: circa il 30% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Il GR 51 attraversa le Calanques di colle in colle, tra il Col de Sormiou e il Col de Sugiton, su sentieri e brevi piste tra colline calcaree. La quota cambia poco, ma diversi tratti sono sentiero di montagna roccioso.',
      waterDesc: NO_WATER_IT,
      dogNotes: CAL_LEAD_IT + ' Gran parte del terreno è calcare nudo che d’estate scotta: parti presto e tieni acqua per il cane per il ritorno.',
      startLabel: 'Il parcheggio del Col de Sormiou (Marsiglia), sul GR 51 nel Parc national des Calanques',
      start: 'Parti dal parcheggio del Col de Sormiou (167 m), vicino al pannello informativo sulla Grotte Cosquer.',
      sequence: 'Dal Col de Sormiou segui i segnavia bianco-rossi del GR 51 lungo una pista per circa 450 m, oltre il Col des Baumettes, poi su un sentiero che in diversi tratti è sentiero di montagna, con un pezzo roccioso dopo circa 1,9 km, fino al Col des Escourtines (213 m) a circa 2,2 km. Una breve pista in ghiaia e un sentiero di montagna ti portano al Col de Morgiou (198 m) a circa 2,7 km. Prosegui su un sentiero più facile per circa 1,4 km, poi una breve pista a circa 4,1 km e un sentiero di montagna per circa 500 m oltre il Col des Escampons (204 m) a circa 4,7 km. Una pista ti porta al Col de Sugiton (215 m), a circa 5,2 km dalla partenza. Al Col de Sugiton torna indietro per la stessa strada.',
      switches: 'Pista oltre il Col des Baumettes (0,5 km); sentiero, in parte di montagna, fino al Col des Escourtines (circa 2,2 km); pista e sentiero di montagna fino al Col de Morgiou (circa 2,7 km); sentiero (fino a circa 4,1 km); pista e sentiero di montagna oltre il Col des Escampons (circa 4,7 km); pista fino al Col de Sugiton (circa 5,2 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        'Circa 4,4 km del percorso, tra andata e ritorno, sono segnati come sentiero di montagna (T2), roccioso in alcuni punti: tieni il cane vicino e affronta piano quei tratti'
      ]
    }
  },
  // ---------------------------------------------------------------- gr15901909-0
  {
    id: 'provence-mont-du-marseillais-from-allauch-grp',
    key: 'gr15901909-0',
    ...pick(GRP13),
    name: 'Mont du Marseillais from the Parking les Micocouliers',
    slug: 'mont-du-marseillais-from-the-parking-les-micocouliers',
    itName: 'Mont du Marseillais dal Parking les Micocouliers',
    gloss: 'a there-and-back above Allauch on a GR de Pays, from the Parking les Micocouliers past the Pueg Auri and along a long mountain path to the summit of the Mont du Marseillais',
    loop: true,
    shape: 'out-and-back',
    area: 'Parking les Micocouliers – Pueg Auri – Mont du Marseillais (Allauch, Roquevaire)',
    km1: 12.7,
    distance: 12.7,
    elevation: 360,
    hours: '4',
    comment: `GR de Pays stage as a there-and-back: one stretch of the regional route «Du Mont du Marseillais au poteau GB-71» (OSM relation 15901909, network rwn, yellow-and-red waymarks, operator Département des Bouches-du-Rhône), walked from the Parking les Micocouliers (Allauch) out to the summit of the Mont du Marseillais (628 m) and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 12.7 km, 360 m and 4:00 h are measured by ORMA (one way 6.32 km), between 346 m and 638 m. Communes: Allauch and Roquevaire (Bouches-du-Rhône). Protected areas: none on the line. Roads: 0 m of tertiary or bigger; no quiet lanes (0%); tracks and paths. OSM: mountain_hiking (T2) 3.23 km one way, 6.5 km both ways → caution line. ${NO_RULE}.`,
    startLabel: 'The Parking les Micocouliers (Allauch), on the GR de Pays',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Parking les Micocouliers, in Allauch.',
      sequence: 'From the car park, follow the yellow-and-red waymarks of the GR de Pays along a track for about 270 m and a gravel track for about 450 m, then a short path past the Pueg Auri at about 0.8 km. Two short tracks bring you to about 1.3 km, where a long mountain path starts: follow it for about 3.2 km. At about 4.5 km join a gravel track for about 360 m, then a path for about 460 m, a track for about 440 m and a last gravel track of about 470 m up to the summit of the Mont du Marseillais (628 m), about 6.3 km from the start. Turn round at the Mont du Marseillais and walk back the same way.',
      switches: 'Tracks (0.7 km); path past the Pueg Auri (0.8 km); tracks (to about 1.3 km); mountain path (to about 4.5 km); gravel track, path and tracks up to the Mont du Marseillais (about 6.3 km); back the same way.'
    },
    routeNumbers: 'From the Parking les Micocouliers, follow the yellow-and-red waymarks of the GR de Pays past the Pueg Auri, along the mountain path and then up tracks to the Mont du Marseillais; come back the same way.',
    shapeNote: shapeNote(GRP13_ROUTE, 'the Mont du Marseillais'),
    elevationText: elevText(12.7, 360, '4:00', 346, 638, GRP13_ROUTE, 15901909, 'the Mont du Marseillais'),
    photo: null,
    photoWanted: 'the summit of the Mont du Marseillais, or the mountain path on the way, with the hills above Allauch',
    shade: 53,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0],
      'About 6.5 km of the walk, there and back, is mapped as a mountain path (T2): stony and uneven in places. Keep your dog close and take it slowly'
    ],
    terrainType: 'Tracks and a long hill path to a summit',
    shadeDesc: "Partly shaded: about 55% of the way runs through woodland, the rest is open",
    terrainDesc: 'The route climbs into the hills above Allauch, first on tracks past the Pueg Auri, then on a long mountain path of about 3.2 km. Tracks and a short path lead up the last stretch to the summit of the Mont du Marseillais, at 628 m.',
    waterDesc: NO_WATER,
    dogNotes: 'There is no road on this stretch, but it is long and stony, with no water given: carry plenty for your dog and check paws after the mountain path.',
    tips: 'Start at the Parking les Micocouliers in Allauch: 12.7 km with 360 m of climb, 4:00 h there and back as measured on the waymarked route. A long walk: start early, and avoid hot summer days.',
    desc: 'A there-and-back above Allauch on a GR de Pays, past the Pueg Auri and along a long mountain path to the summit of the Mont du Marseillais: 12.7 km, 4 h there and back, as measured on the waymarked route.',
    sources: [GRP13.src],
    links: [GRP13.link],
    line: { guidefile: 'provence-19/gr15901909-0.gpx', km: 12.65, ascent: 360, time: '4:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sopra Allauch su un GR de Pays, dal Parking les Micocouliers oltre il Pueg Auri e lungo un lungo sentiero di montagna fino alla cima del Mont du Marseillais',
      desc: 'Un andata e ritorno sopra Allauch su un GR de Pays, oltre il Pueg Auri e lungo un lungo sentiero di montagna fino alla cima del Mont du Marseillais: 12,7 km, 4 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal Parking les Micocouliers ad Allauch: 12,7 km con 360 m di dislivello, 4:00 h andata e ritorno come misurato sul percorso segnato. Un percorso lungo: parti presto ed evita le giornate calde d’estate.',
      terrainType: 'Piste e un lungo sentiero di collina fino a una cima',
      shadeDesc: "In parte all’ombra: circa il 55% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Il percorso sale sulle colline sopra Allauch, prima su piste oltre il Pueg Auri, poi su un lungo sentiero di montagna di circa 3,2 km. Piste e un breve sentiero portano all’ultimo tratto fino alla cima del Mont du Marseillais, a 628 m.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Su questo tratto non ci sono strade, ma è lungo e sassoso, senza acqua indicata: porta molta acqua per il cane e controllagli le zampe dopo il sentiero di montagna.',
      startLabel: 'Il Parking les Micocouliers (Allauch), sul GR de Pays',
      start: 'Parti dal Parking les Micocouliers, ad Allauch.',
      sequence: 'Dal parcheggio segui i segnavia giallo-rossi del GR de Pays lungo una pista per circa 270 m e una pista in ghiaia per circa 450 m, poi un breve sentiero oltre il Pueg Auri a circa 0,8 km. Due brevi piste ti portano a circa 1,3 km, dove comincia un lungo sentiero di montagna: seguilo per circa 3,2 km. A circa 4,5 km prendi una pista in ghiaia per circa 360 m, poi un sentiero per circa 460 m, una pista per circa 440 m e un’ultima pista in ghiaia di circa 470 m fino alla cima del Mont du Marseillais (628 m), a circa 6,3 km dalla partenza. Al Mont du Marseillais torna indietro per la stessa strada.',
      switches: 'Piste (0,7 km); sentiero oltre il Pueg Auri (0,8 km); piste (fino a circa 1,3 km); sentiero di montagna (fino a circa 4,5 km); pista in ghiaia, sentiero e piste fino al Mont du Marseillais (circa 6,3 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1],
        'Circa 6,5 km del percorso, tra andata e ritorno, sono segnati come sentiero di montagna (T2): sassoso e irregolare in alcuni punti. Tieni il cane vicino e vai piano'
      ]
    }
  },
  // ---------------------------------------------------------------- gr21373347-2
  {
    id: 'provence-chateau-d-escanin-from-fontvieille-routo',
    key: 'gr21373347-2',
    ...pick(ROUTO1),
    name: 'Château d’Escanin from Fontvieille',
    slug: 'chateau-d-escanin-from-fontvieille',
    itName: 'Château d’Escanin da Fontvieille',
    gloss: 'a flat there-and-back from a car park in Fontvieille on the GR from Arles to Maussane, along country tracks and the Chemin de la Burlande to the ruins of the Château d’Escanin',
    loop: true,
    shape: 'out-and-back',
    area: 'Fontvieille – Chemin de Constemple – Chemin de la Burlande – Ancien Chemin de Maussane – Château d’Escanin (Fontvieille, Paradou)',
    km1: 12.4,
    distance: 12.4,
    elevation: 108,
    hours: '3.5',
    comment: `GR stage as a there-and-back: one stretch of the GR from Arles to Maussane (OSM relation 21373347, network nwn, no ref, name or osmc:symbol in OSM; website larouto.eu, La Routo stage 1, whose 22 km / 7:20 h are for the whole stage and are not used), walked from a car park in Fontvieille out to the ruins of the Château d’Escanin and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published for this piece, so the 12.4 km, 108 m and 3:30 h are measured by ORMA (one way 6.19 km), between 40 m and 106 m. Communes: Fontvieille and Paradou (Bouches-du-Rhône). Protected areas: none on the line. Roads: 19 m of tertiary or bigger counting both ways; no quiet lanes (0%); unpaved tracks all the way. OSM: no mountain_hiking (T2) (2.1 km hiking one way), so no caution line. Nature check: low ground (high point 106 m) with a ruined castle as destination, but all on tracks, no lanes and no village on the way. ${NO_RULE}.`,
    startLabel: 'A car park on the GR in Fontvieille, at the start of the tracks east of the village',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the GR in Fontvieille.',
      sequence: 'From the car park, follow the GR waymarks along an earth track for about 1.6 km, then a second track for about 2.1 km and a third for about 430 m. At about 4.1 km follow the Chemin de Constemple, a track, for about 400 m, then a short compacted track and, at about 4.7 km, the Chemin de la Burlande for about 440 m. Keep on a track for about 620 m, and at about 5.8 km take the Ancien Chemin de Maussane for the last 420 m to the ruins of the Château d’Escanin, about 6.2 km from the start. Turn round at the Château d’Escanin and walk back the same way.',
      switches: 'Earth tracks (to about 4.1 km); Chemin de Constemple (to about 4.5 km); Chemin de la Burlande (from about 4.7 km); track (to about 5.8 km); Ancien Chemin de Maussane to the Château d’Escanin (about 6.2 km); back the same way.'
    },
    routeNumbers: 'From the car park in Fontvieille, follow the GR waymarks east along the tracks, the Chemin de Constemple and the Chemin de la Burlande, then the Ancien Chemin de Maussane to the Château d’Escanin; come back the same way.',
    shapeNote: shapeNote(ROUTO1_ROUTE, 'the Château d’Escanin'),
    elevationText: elevText(12.4, 108, '3:30', 40, 106, ROUTO1_ROUTE, 21373347, 'the Château d’Escanin'),
    photo: null,
    photoWanted: 'the ruins of the Château d’Escanin, or the GR track near the Chemin de la Burlande',
    shade: 83,
    heat: 'high',
    hazards: [
      FIRE['13'][0],
      HEAT[0]
    ],
    terrainType: 'Flat country tracks',
    shadeDesc: "Much of the way runs through woodland, so there is good shade",
    terrainDesc: 'A flat walk on unpaved tracks east of Fontvieille, on the first stage of the GR from Arles to Maussane. It follows old country ways, the Chemin de la Burlande and the Ancien Chemin de Maussane, to the ruins of the Château d’Escanin.',
    waterDesc: NO_WATER,
    dogNotes: 'The whole stretch is on tracks, with only a few metres of road: a quiet walk, but long and flat in the sun, so carry plenty of water for your dog.',
    tips: 'Start at the car park on the GR in Fontvieille: 12.4 km with 108 m of climb, 3:30 h there and back as measured on the waymarked route. Best from autumn to spring.',
    desc: 'A flat there-and-back from Fontvieille on the GR from Arles to Maussane, along country tracks to the ruins of the Château d’Escanin: 12.4 km, 3:30 h there and back, as measured on the waymarked route.',
    sources: [ROUTO1.src, 'La Routo, stage 1 «Arles – Maussane» (https://larouto.eu/etape-1-arles-maussane), the website named on the OSM relation; its figures cover the whole stage and are not used'],
    links: [ROUTO1.link, { label: 'La Routo: étape 1, Arles – Maussane', url: 'https://larouto.eu/etape-1-arles-maussane' }],
    line: { guidefile: 'provence-19/gr21373347-2.gpx', km: 12.37, ascent: 108, time: '3:30', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno in piano da un parcheggio di Fontvieille sul GR da Arles a Maussane, lungo piste di campagna e il Chemin de la Burlande fino ai ruderi del Château d’Escanin',
      desc: 'Un andata e ritorno in piano da Fontvieille sul GR da Arles a Maussane, lungo piste di campagna fino ai ruderi del Château d’Escanin: 12,4 km, 3:30 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR a Fontvieille: 12,4 km con 108 m di dislivello, 3:30 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera.',
      terrainType: 'Piste di campagna in piano',
      shadeDesc: "Gran parte del percorso passa nel bosco, quindi c’è buona ombra",
      terrainDesc: 'Un percorso in piano su piste sterrate a est di Fontvieille, sulla prima tappa del GR da Arles a Maussane. Segue vecchie vie di campagna, il Chemin de la Burlande e l’Ancien Chemin de Maussane, fino ai ruderi del Château d’Escanin.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Tutto il tratto è su piste, con solo pochi metri di strada: un percorso tranquillo, ma lungo e in piano al sole, quindi porta molta acqua per il cane.',
      startLabel: 'Un parcheggio sul GR a Fontvieille, all’inizio delle piste a est del paese',
      start: 'Parti dal parcheggio sul GR a Fontvieille.',
      sequence: 'Dal parcheggio segui i segnavia del GR lungo una pista in terra per circa 1,6 km, poi una seconda pista per circa 2,1 km e una terza per circa 430 m. A circa 4,1 km segui il Chemin de Constemple, una pista, per circa 400 m, poi una breve pista battuta e, a circa 4,7 km, il Chemin de la Burlande per circa 440 m. Resta su una pista per circa 620 m e a circa 5,8 km prendi l’Ancien Chemin de Maussane per gli ultimi 420 m fino ai ruderi del Château d’Escanin, a circa 6,2 km dalla partenza. Al Château d’Escanin torna indietro per la stessa strada.',
      switches: 'Piste in terra (fino a circa 4,1 km); Chemin de Constemple (fino a circa 4,5 km); Chemin de la Burlande (da circa 4,7 km); pista (fino a circa 5,8 km); Ancien Chemin de Maussane fino al Château d’Escanin (circa 6,2 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['13'][1],
        HEAT[1]
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966595-1
  {
    id: 'provence-belvedere-marie-sumian-from-artignosc-gr99',
    key: 'gr15966595-1',
    ...pick(GR99),
    name: 'Belvédère Marie Sumian from Artignosc-sur-Verdon',
    slug: 'belvedere-marie-sumian-from-artignosc-sur-verdon',
    itName: 'Belvédère Marie Sumian da Artignosc-sur-Verdon',
    gloss: 'a there-and-back on the GR 99 from Artignosc-sur-Verdon, past the Chapelle Notre-Dame-la-Brune and along the Chemin de Baudinard, to the Belvédère Marie Sumian in Baudinard-sur-Verdon',
    loop: true,
    shape: 'out-and-back',
    area: 'Artignosc-sur-Verdon – Chapelle Notre-Dame-la-Brune – Chemin de Baudinard – Baudinard-sur-Verdon – Belvédère Marie Sumian (Artignosc-sur-Verdon, Baudinard-sur-Verdon)',
    km1: 10,
    distance: 10,
    elevation: 197,
    hours: '3',
    comment: `GR stage as a there-and-back: one stretch of the GR 99 (OSM relation 15966595, red-and-white waymarks, from Saint-Julien to La Palud; the relation's start town is not this walk's start), walked from a car park in Artignosc-sur-Verdon, about 85 m from the Église Saint-Pierre, out to the Belvédère Marie Sumian (630 m) in Baudinard-sur-Verdon and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 10 km, 197 m and 3:00 h are measured by ORMA (one way 4.99 km), between 489 m and 630 m. Communes: Artignosc-sur-Verdon and Baudinard-sur-Verdon (Var). Protected areas: none on the line. Verdon: not on the Sentier Blanc-Martel or the Garde-Canal. Roads: 97 m of tertiary or bigger counting both ways; quiet lanes 41% (the first 800 m of the Chemin de Baudinard out of Artignosc, the Chemin d'Artignosc, the Chemin Saint-Michel and about 350 m of village streets at the end); the rest is track and path. OSM: no sac_scale on the line, no mountain_hiking (T2), so no caution line. Nature check: village to village, but under half on lanes and the destination is a viewpoint at the top of Baudinard. ${NO_RULE}.`,
    startLabel: 'A car park in Artignosc-sur-Verdon, about 85 m from the Église Saint-Pierre',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park in Artignosc-sur-Verdon by the Salle polyvalente Le Verdon, about 85 m from the Église Saint-Pierre.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 99 along the Chemin de Baudinard, a tarmac lane, past the Les Planets information board (0.3 km) to the Chapelle Notre-Dame-la-Brune at about 0.8 km. The Chemin de Baudinard then becomes a track, partly paved, for about 1.5 km. At about 2.3 km follow the Chemin d’Artignosc, a lane, for about 280 m, then a track for about 570 m and a path for about 320 m from about 3.2 km. After a short track and the Chemin Saint-Michel, a lane, a path takes over at about 3.8 km for about 540 m. A short track and about 110 m of rough stone steps bring you into Baudinard-sur-Verdon at about 4.6 km: go up the Rue des Jardins, the Rue du Grand Puits and the Montée du Château to the Belvédère Marie Sumian (630 m), by the ruined castle tower, about 5 km from the start. Turn round at the belvedere and walk back the same way.',
      switches: 'Chemin de Baudinard, lane, to the Chapelle Notre-Dame-la-Brune (0.8 km); Chemin de Baudinard, track (to about 2.3 km); Chemin d’Artignosc and track; path (from about 3.2 km); Chemin Saint-Michel; path (from about 3.8 km); stone steps and village streets up to the Belvédère Marie Sumian (about 5 km); back the same way.'
    },
    routeNumbers: 'From the car park in Artignosc-sur-Verdon, follow the red-and-white waymarks of the GR 99 along the Chemin de Baudinard past the Chapelle Notre-Dame-la-Brune, then on tracks and paths up to the Belvédère Marie Sumian in Baudinard; come back the same way.',
    shapeNote: shapeNote(GR99_ROUTE, 'the Belvédère Marie Sumian'),
    elevationText: elevText(10, 197, '3:00', 489, 630, GR99_ROUTE, 15966595, 'the Belvédère Marie Sumian'),
    photo: null,
    photoWanted: 'the view from the Belvédère Marie Sumian in Baudinard-sur-Verdon, or the GR 99 track on the Chemin de Baudinard',
    shade: 36,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Lanes, tracks and paths between two villages',
    shadeDesc: "Partly shaded: about 35% of the way runs through woodland, the rest is open",
    terrainDesc: 'The GR 99 links Artignosc-sur-Verdon and Baudinard-sur-Verdon across the country between them, first on the Chemin de Baudinard past the Chapelle Notre-Dame-la-Brune, then on tracks and short paths. It ends with stone steps and streets up to the Belvédère Marie Sumian at the top of Baudinard.',
    waterDesc: NO_WATER,
    dogNotes: 'About 40% of the way is on quiet lanes and village streets, mostly the first 800 m out of Artignosc and the last few hundred metres in Baudinard: keep your dog on a short lead there.',
    tips: 'Start at the car park in Artignosc-sur-Verdon, near the Église Saint-Pierre: 10 km with 197 m of climb, 3:00 h there and back as measured on the waymarked route. Best from autumn to spring.',
    desc: 'A there-and-back on the GR 99 from Artignosc-sur-Verdon, past the Chapelle Notre-Dame-la-Brune and along tracks and paths, to the Belvédère Marie Sumian in Baudinard-sur-Verdon: 10 km, 3 h there and back, as measured on the waymarked route.',
    sources: [GR99.src],
    links: [GR99.link],
    line: { guidefile: 'provence-19/gr15966595-1.gpx', km: 9.99, ascent: 197, time: '3:00', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR 99 da Artignosc-sur-Verdon, oltre la Chapelle Notre-Dame-la-Brune e lungo il Chemin de Baudinard, fino al Belvédère Marie Sumian a Baudinard-sur-Verdon',
      desc: 'Un andata e ritorno sul GR 99 da Artignosc-sur-Verdon, oltre la Chapelle Notre-Dame-la-Brune e lungo piste e sentieri, fino al Belvédère Marie Sumian a Baudinard-sur-Verdon: 10 km, 3 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio di Artignosc-sur-Verdon, vicino all’Église Saint-Pierre: 10 km con 197 m di dislivello, 3:00 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera.',
      terrainType: 'Stradine, piste e sentieri tra due paesi',
      shadeDesc: "In parte all’ombra: circa il 35% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Il GR 99 collega Artignosc-sur-Verdon e Baudinard-sur-Verdon attraverso la campagna tra i due paesi, prima sul Chemin de Baudinard oltre la Chapelle Notre-Dame-la-Brune, poi su piste e brevi sentieri. Finisce con gradini di pietra e vie che salgono al Belvédère Marie Sumian, in cima a Baudinard.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'Circa il 40% del percorso è su stradine tranquille e vie di paese, soprattutto i primi 800 m fuori da Artignosc e le ultime centinaia di metri a Baudinard: lì tieni il cane al guinzaglio corto.',
      startLabel: 'Un parcheggio ad Artignosc-sur-Verdon, a circa 85 m dall’Église Saint-Pierre',
      start: 'Parti dal parcheggio di Artignosc-sur-Verdon vicino alla Salle polyvalente Le Verdon, a circa 85 m dall’Église Saint-Pierre.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 99 lungo il Chemin de Baudinard, una stradina asfaltata, oltre il pannello informativo Les Planets (0,3 km) fino alla Chapelle Notre-Dame-la-Brune a circa 0,8 km. Poi il Chemin de Baudinard diventa una pista, in parte pavimentata, per circa 1,5 km. A circa 2,3 km segui il Chemin d’Artignosc, una stradina, per circa 280 m, poi una pista per circa 570 m e un sentiero per circa 320 m da circa 3,2 km. Dopo una breve pista e il Chemin Saint-Michel, una stradina, a circa 3,8 km comincia un sentiero per circa 540 m. Una breve pista e circa 110 m di gradini in pietra grezza ti portano a Baudinard-sur-Verdon a circa 4,6 km: sali per la Rue des Jardins, la Rue du Grand Puits e la Montée du Château fino al Belvédère Marie Sumian (630 m), vicino alla torre in rovina del castello, a circa 5 km dalla partenza. Al belvedere torna indietro per la stessa strada.',
      switches: 'Chemin de Baudinard, stradina, fino alla Chapelle Notre-Dame-la-Brune (0,8 km); Chemin de Baudinard, pista (fino a circa 2,3 km); Chemin d’Artignosc e pista; sentiero (da circa 3,2 km); Chemin Saint-Michel; sentiero (da circa 3,8 km); gradini di pietra e vie di paese fino al Belvédère Marie Sumian (circa 5 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966595-5
  {
    id: 'provence-baudinard-from-bauduen-gr99',
    key: 'gr15966595-5',
    ...pick(GR99),
    name: 'Baudinard-sur-Verdon from Bauduen',
    slug: 'baudinard-sur-verdon-from-bauduen',
    itName: 'Baudinard-sur-Verdon da Bauduen',
    gloss: 'a there-and-back on the GR 99 from a car park in Bauduen, up a mountain path by La Grande Gorge and Le Castellas, then on a track past the Chapelle de Notre-Dame de Baudinard to the village of Baudinard-sur-Verdon',
    loop: true,
    shape: 'out-and-back',
    area: 'Bauduen – La Grande Gorge – Le Castellas – La Haute Eouvière – Notre-Dame de Baudinard – Baudinard-sur-Verdon (Bauduen, Baudinard-sur-Verdon)',
    km1: 9.5,
    distance: 9.5,
    elevation: 370,
    hours: '3.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 99 (OSM relation 15966595, red-and-white waymarks, from Saint-Julien to La Palud; the relation's start town is not this walk's start), walked from a car park in Bauduen commune out to the Église Saint-Michel-Archange in Baudinard-sur-Verdon, past the Belvédère Marie Sumian, and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 9.5 km, 370 m and 3:15 h are measured by ORMA (one way 4.76 km), between 480 m and 704 m. Communes: Bauduen and Baudinard-sur-Verdon (Var). Protected areas: none on the line. Verdon: not on the Sentier Blanc-Martel or the Garde-Canal. Roads: 0 m of tertiary or bigger; quiet lanes 8% (the service road into Baudinard). OSM: mountain_hiking (T2) 2.4 km one way, 4.8 km both ways → caution line. Nature check: the destination is a village church, but the way there is 2.6 km of hill path past La Grande Gorge and Le Castellas and a track past the hill chapel of Notre-Dame de Baudinard. Overlaps the existing walk provence-belvedere-gorges-baudinard by about 13%. ${NO_RULE}.`,
    startLabel: 'A car park on the GR 99 in Bauduen commune, west of the village',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the GR 99 in Bauduen commune.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 99 along a path for about 230 m, then onto a mountain path that climbs for about 2.4 km, past the La Grande Gorge and Le Castellas Est information boards (both at 505 m, about 2 km), to Le Castellas (617 m) at about 2.6 km. A track takes over there: follow it for about 1.8 km past La Haute Eouvière (688 m) at about 3.3 km and the Chapelle de Notre-Dame de Baudinard at about 3.6 km, then down past the N.D de Baudinard information board (4 km). At about 4.4 km a service road leads into Baudinard-sur-Verdon, past the ruined castle tower and the Belvédère Marie Sumian (630 m) at about 4.7 km, to the Église Saint-Michel-Archange, about 4.8 km from the start. Turn round at the church and walk back the same way.',
      switches: 'Path (0.2 km); mountain path past La Grande Gorge (about 2 km) to Le Castellas (about 2.6 km); track past La Haute Eouvière (3.3 km) and the Chapelle de Notre-Dame de Baudinard (3.6 km); service road into Baudinard, past the Belvédère Marie Sumian (4.7 km), to the Église Saint-Michel-Archange (4.8 km); back the same way.'
    },
    routeNumbers: 'From the car park in Bauduen, follow the red-and-white waymarks of the GR 99 up the mountain path to Le Castellas, then along the track past Notre-Dame de Baudinard and down into Baudinard-sur-Verdon; come back the same way.',
    shapeNote: shapeNote(GR99_ROUTE, 'Baudinard-sur-Verdon'),
    elevationText: elevText(9.5, 370, '3:15', 480, 704, GR99_ROUTE, 15966595, 'Baudinard-sur-Verdon'),
    photo: null,
    photoWanted: 'the GR 99 path near Le Castellas or the Chapelle de Notre-Dame de Baudinard on its hill',
    shade: 44,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      'About 4.8 km of the walk, there and back, is mapped as a mountain path (T2), climbing steadily to Le Castellas: keep your dog close and take it slowly'
    ],
    terrainType: 'Hill path and track to a village',
    shadeDesc: "Partly shaded: about 45% of the way runs through woodland, the rest is open",
    terrainDesc: 'From Bauduen the GR 99 climbs on a mountain path by La Grande Gorge to Le Castellas, then follows a track over the high ground past La Haute Eouvière and the Chapelle de Notre-Dame de Baudinard. It drops into Baudinard-sur-Verdon past the Belvédère Marie Sumian to the village church.',
    waterDesc: NO_WATER,
    dogNotes: 'The only road is the last 320 m into Baudinard: put your dog on a short lead there. The climb to Le Castellas is steady, so give your dog a rest on the way up.',
    tips: 'Start at the car park on the GR 99 in Bauduen: 9.5 km with 370 m of climb, 3:15 h there and back as measured on the waymarked route. Best from autumn to spring.',
    desc: 'A there-and-back on the GR 99 from Bauduen, up a hill path to Le Castellas and past the Chapelle de Notre-Dame de Baudinard to the village of Baudinard-sur-Verdon: 9.5 km, 3:15 h there and back, as measured on the waymarked route.',
    sources: [GR99.src],
    links: [GR99.link],
    line: { guidefile: 'provence-19/gr15966595-5.gpx', km: 9.53, ascent: 370, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR 99 da un parcheggio a Bauduen, su per un sentiero di montagna vicino a La Grande Gorge e Le Castellas, poi su una pista oltre la Chapelle de Notre-Dame de Baudinard fino al paese di Baudinard-sur-Verdon',
      desc: 'Un andata e ritorno sul GR 99 da Bauduen, su per un sentiero di collina fino a Le Castellas e oltre la Chapelle de Notre-Dame de Baudinard fino al paese di Baudinard-sur-Verdon: 9,5 km, 3:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR 99 a Bauduen: 9,5 km con 370 m di dislivello, 3:15 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera.',
      terrainType: 'Sentiero di collina e pista fino a un paese',
      shadeDesc: "In parte all’ombra: circa il 45% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Da Bauduen il GR 99 sale su un sentiero di montagna vicino a La Grande Gorge fino a Le Castellas, poi segue una pista sull’altopiano oltre La Haute Eouvière e la Chapelle de Notre-Dame de Baudinard. Scende a Baudinard-sur-Verdon oltre il Belvédère Marie Sumian fino alla chiesa del paese.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'L’unica strada sono gli ultimi 320 m per entrare a Baudinard: lì tieni il cane al guinzaglio corto. La salita a Le Castellas è costante, quindi fai fare una pausa al cane lungo la strada.',
      startLabel: 'Un parcheggio sul GR 99 nel comune di Bauduen, a ovest del paese',
      start: 'Parti dal parcheggio sul GR 99 nel comune di Bauduen.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 99 lungo un sentiero per circa 230 m, poi su un sentiero di montagna che sale per circa 2,4 km, oltre i pannelli informativi La Grande Gorge e Le Castellas Est (entrambi a 505 m, circa 2 km), fino a Le Castellas (617 m) a circa 2,6 km. Lì comincia una pista: seguila per circa 1,8 km oltre La Haute Eouvière (688 m) a circa 3,3 km e la Chapelle de Notre-Dame de Baudinard a circa 3,6 km, poi in discesa oltre il pannello informativo N.D de Baudinard (4 km). A circa 4,4 km una strada di servizio entra a Baudinard-sur-Verdon, oltre la torre in rovina del castello e il Belvédère Marie Sumian (630 m) a circa 4,7 km, fino all’Église Saint-Michel-Archange, a circa 4,8 km dalla partenza. Alla chiesa torna indietro per la stessa strada.',
      switches: 'Sentiero (0,2 km); sentiero di montagna oltre La Grande Gorge (circa 2 km) fino a Le Castellas (circa 2,6 km); pista oltre La Haute Eouvière (3,3 km) e la Chapelle de Notre-Dame de Baudinard (3,6 km); strada di servizio verso Baudinard, oltre il Belvédère Marie Sumian (4,7 km), fino all’Église Saint-Michel-Archange (4,8 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        'Circa 4,8 km del percorso, tra andata e ritorno, sono segnati come sentiero di montagna (T2), in salita costante fino a Le Castellas: tieni il cane vicino e vai piano'
      ]
    }
  },
  // ---------------------------------------------------------------- gr15966595-6
  {
    id: 'provence-artignosc-from-quinson-gr99',
    key: 'gr15966595-6',
    ...pick(GR99),
    name: 'Artignosc-sur-Verdon from Quinson',
    slug: 'artignosc-sur-verdon-from-quinson',
    itName: 'Artignosc-sur-Verdon da Quinson',
    gloss: 'a there-and-back on the GR 99 from a car park on the Montmeyan side of the Verdon near Quinson, along the Chemin de Saint-Maime, past the Fontaine de l’Aumade and on the old Chemin d’Artignosc à Quinson to Artignosc-sur-Verdon',
    loop: true,
    shape: 'out-and-back',
    area: 'Quinson (Montmeyan side) – Chemin de Saint-Maime – Fontaine de l’Aumade – Chemin d’Artignosc à Quinson – Artignosc-sur-Verdon (Montmeyan, Régusse, Artignosc-sur-Verdon)',
    km1: 10.5,
    distance: 10.5,
    elevation: 278,
    hours: '3.25',
    comment: `GR stage as a there-and-back: one stretch of the GR 99 (OSM relation 15966595, red-and-white waymarks, from Saint-Julien to La Palud; the relation's start town is not this walk's start), walked from a car park in Montmeyan commune near Quinson (the same start as gr15966595-7, which reaches the Pont du Verdon after 0.7 km; about 400 m from the Quinson museum car park) east to the Église Saint-Pierre in Artignosc-sur-Verdon and back on the same path (owner rule: a single stage of a multi-day route as a same-path out-and-back); no figures are published, so the 10.5 km, 278 m and 3:15 h are measured by ORMA (one way 5.26 km), between 362 m and 511 m. Communes: Montmeyan, Régusse and Artignosc-sur-Verdon (Var). Protected areas: none on the line. Verdon: this stretch heads east away from the gorge, not on the Garde-Canal path (which gr15966595-7 follows) or the Sentier Blanc-Martel. Roads: 23 m of tertiary or bigger counting both ways; quiet lanes 22% (the tarmac start of the Chemin de Saint-Maime and about 340 m of village lanes into Artignosc); the rest is track and 785 m of path. OSM: no mountain_hiking (T2) (785 m hiking one way), so no caution line. Nature check: the destination is a village church, but the way there is 4.9 km of tracks and path through open country with a spring and a stream valley, and only the last 340 m in the village. ${NO_RULE}.`,
    startLabel: 'A car park on the GR 99 on the Montmeyan side of the Verdon, about 400 m from the Quinson museum car park',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the GR 99 on the Montmeyan side of the Verdon, near Quinson.',
      sequence: 'From the car park, follow the red-and-white waymarks of the GR 99 east along the Chemin de Saint-Maime, tarmac for about 770 m and then an unpaved track for about 1.1 km. At about 1.8 km carry on along a track for about 1.1 km, past the Fontaine de l’Aumade, a spring, at about 2.7 km. At about 2.9 km take the path of the Chemin d’Artignosc à Quinson for about 790 m, then at about 3.7 km the Chemin de Quinson, a track, for about 1.2 km, crossing the Vallon de Sous Ville at about 4.5 km. From about 4.9 km village lanes, the Chemin de Quinson sous Ville and the Rue du Puits Neuf, lead past a lavoir and a fountain into Artignosc-sur-Verdon, to the Église Saint-Pierre, about 5.3 km from the start. Turn round at the church and walk back the same way.',
      switches: 'Chemin de Saint-Maime, tarmac then track (to about 1.8 km); track past the Fontaine de l’Aumade (2.7 km); path of the Chemin d’Artignosc à Quinson (from about 2.9 km); Chemin de Quinson track across the Vallon de Sous Ville (4.5 km); village lanes to the Église Saint-Pierre (about 5.3 km); back the same way.'
    },
    routeNumbers: 'From the car park near Quinson, follow the red-and-white waymarks of the GR 99 east along the Chemin de Saint-Maime, then on the Chemin d’Artignosc à Quinson and the Chemin de Quinson to Artignosc-sur-Verdon; come back the same way.',
    shapeNote: shapeNote(GR99_ROUTE, 'Artignosc-sur-Verdon'),
    elevationText: elevText(10.5, 278, '3:15', 362, 511, GR99_ROUTE, 15966595, 'Artignosc-sur-Verdon'),
    photo: null,
    photoWanted: 'the GR 99 path on the old Chemin d’Artignosc à Quinson, or the Fontaine de l’Aumade',
    shade: 43,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Country tracks and an old path between two villages',
    shadeDesc: "Partly shaded: about 45% of the way runs through woodland, the rest is open",
    terrainDesc: 'From the Verdon near Quinson the GR 99 climbs gently east on the Chemin de Saint-Maime and on tracks, past the Fontaine de l’Aumade. The old path of the Chemin d’Artignosc à Quinson and the Chemin de Quinson then lead across the Vallon de Sous Ville into Artignosc-sur-Verdon.',
    waterDesc: 'A fountain is on the way at the end, in Artignosc-sur-Verdon, about 5.2 km from the start; no water is given before that. Bring water and a bowl for your dog.',
    dogNotes: 'The first 770 m on the Chemin de Saint-Maime are tarmac and the last 340 m are village lanes: keep your dog on a short lead there. In between it is a quiet walk on tracks and path.',
    tips: 'Start at the car park on the GR 99 near Quinson, on the Montmeyan side of the Verdon: 10.5 km with 278 m of climb, 3:15 h there and back as measured on the waymarked route. Best from autumn to spring.',
    desc: 'A there-and-back on the GR 99 from near Quinson, along the Chemin de Saint-Maime and the old Chemin d’Artignosc à Quinson to Artignosc-sur-Verdon: 10.5 km, 3:15 h there and back, as measured on the waymarked route.',
    sources: [GR99.src],
    links: [GR99.link],
    line: { guidefile: 'provence-19/gr15966595-6.gpx', km: 10.52, ascent: 278, time: '3:15', thereAndBack: true },
    it: {
      gloss: 'un andata e ritorno sul GR 99 da un parcheggio sul lato di Montmeyan del Verdon vicino a Quinson, lungo il Chemin de Saint-Maime, oltre la Fontaine de l’Aumade e sul vecchio Chemin d’Artignosc à Quinson fino ad Artignosc-sur-Verdon',
      desc: 'Un andata e ritorno sul GR 99 da vicino a Quinson, lungo il Chemin de Saint-Maime e il vecchio Chemin d’Artignosc à Quinson fino ad Artignosc-sur-Verdon: 10,5 km, 3:15 h andata e ritorno, come misurato sul percorso segnato.',
      tips: 'Parti dal parcheggio sul GR 99 vicino a Quinson, sul lato di Montmeyan del Verdon: 10,5 km con 278 m di dislivello, 3:15 h andata e ritorno come misurato sul percorso segnato. Meglio dall’autunno alla primavera.',
      terrainType: 'Piste di campagna e un vecchio sentiero tra due paesi',
      shadeDesc: "In parte all’ombra: circa il 45% del percorso passa nel bosco, il resto è allo scoperto",
      terrainDesc: 'Dal Verdon vicino a Quinson il GR 99 sale dolcemente verso est sul Chemin de Saint-Maime e su piste, oltre la Fontaine de l’Aumade. Poi il vecchio sentiero del Chemin d’Artignosc à Quinson e il Chemin de Quinson attraversano il Vallon de Sous Ville fino ad Artignosc-sur-Verdon.',
      waterDesc: 'Alla fine del percorso, ad Artignosc-sur-Verdon, c’è una fontana, a circa 5,2 km dalla partenza; prima non è indicata acqua. Porta acqua e una ciotola per il cane.',
      dogNotes: 'I primi 770 m sul Chemin de Saint-Maime sono asfaltati e gli ultimi 340 m sono stradine di paese: lì tieni il cane al guinzaglio corto. In mezzo è un percorso tranquillo su piste e sentiero.',
      startLabel: 'Un parcheggio sul GR 99 sul lato di Montmeyan del Verdon, a circa 400 m dal parcheggio del museo di Quinson',
      start: 'Parti dal parcheggio sul GR 99 sul lato di Montmeyan del Verdon, vicino a Quinson.',
      sequence: 'Dal parcheggio segui i segnavia bianco-rossi del GR 99 verso est lungo il Chemin de Saint-Maime, asfaltato per circa 770 m e poi pista sterrata per circa 1,1 km. A circa 1,8 km prosegui su una pista per circa 1,1 km, oltre la Fontaine de l’Aumade, una sorgente, a circa 2,7 km. A circa 2,9 km prendi il sentiero del Chemin d’Artignosc à Quinson per circa 790 m, poi a circa 3,7 km il Chemin de Quinson, una pista, per circa 1,2 km, attraversando il Vallon de Sous Ville a circa 4,5 km. Da circa 4,9 km le stradine del paese, il Chemin de Quinson sous Ville e la Rue du Puits Neuf, portano oltre un lavatoio e una fontana ad Artignosc-sur-Verdon, fino all’Église Saint-Pierre, a circa 5,3 km dalla partenza. Alla chiesa torna indietro per la stessa strada.',
      switches: 'Chemin de Saint-Maime, asfalto poi pista (fino a circa 1,8 km); pista oltre la Fontaine de l’Aumade (2,7 km); sentiero del Chemin d’Artignosc à Quinson (da circa 2,9 km); pista del Chemin de Quinson attraverso il Vallon de Sous Ville (4,5 km); stradine di paese fino all’Église Saint-Pierre (circa 5,3 km); ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },
];

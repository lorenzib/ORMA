'use strict';
// Provence batch 11 (provence-11), part 0: Vaucluse Provence Attractivité walk pages on provenceguide.com (16 Dec 2026).

const FIRE = {
  '84': ['From 15 June to 15 September the Vaucluse prefecture closes the massifs on high fire-risk days (red level): check the next day’s map after 6 pm on risque-prevention-incendie.fr/vaucluse before you go',
         'Dal 15 giugno al 15 settembre la prefettura della Vaucluse chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la mappa del giorno dopo, pubblicata alle 18, su risque-prevention-incendie.fr/vaucluse prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning and carry plenty of water for your dog',
                     'D’estate qui fa caldo: cammina la mattina presto e porta molta acqua per il cane'];

const NO_WATER = 'No water point is given by the tourist office on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ufficio del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const VP_SRC = (title, office) => `Vaucluse Provence Attractivité, walk page «${title}» on provenceguide.com: route, figures, directions and GPX (Apidae${office ? ', ' + office : ''})`;
const VP_LINKS = (title, url, pdf) => [
  { label: `Vaucluse Provence: ${title}`, url },
  ...(pdf ? [{ label: 'Walk sheet (PDF)', url: pdf }] : []),
];

module.exports = [
  {
    id: 'provence-plateau-des-courens-beaumes',
    key: 'vg4600038',
    name: 'Plateau des Courens loop from Beaumes-de-Venise',
    slug: 'plateau-des-courens-loop-from-beaumes-de-venise',
    itName: 'Anello del Plateau des Courens da Beaumes-de-Venise',
    gloss: 'a loop from Beaumes-de-Venise past the chapel of Notre-Dame d’Aubune up to the Plateau des Courens and the Pierre du Diable, on to the chapel of Saint-Hilaire and the Castellas and back down through the woods',
    pageName: 'D11 Beaumes et le Plateau des Courens',
    page: 'https://www.provenceguide.com/equipements/cote-rhone/d11-beaumes-et-le-plateau-des-courens/provence-4600038-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking Place du Marché, Beaumes-de-Venise · Boucle · Distance : 6 km · Dénivelé : +249 m · Durée : 2h · Difficulté : Facile',
    area: 'Place du Marché – Notre-Dame d’Aubune – Plateau des Courens – Pierre du Diable – Saint-Hilaire – Castellas (Beaumes-de-Venise)',
    km1: 5.3,
    distance: 5.3,
    elevation: 249,
    hours: '2',
    comment: 'Vaucluse Provence Attractivité walk page D11 on provenceguide.com (Apidae, Ventoux Provence tourist office, Beaumes-de-Venise): a loop from the Place du Marché in Beaumes-de-Venise; the page gives 6 km, 249 m and 2 h, Facile; measured on the board’s GPX 5.32 km and 188 m, within the tolerances, so the page’s climb and time are used with the measured km (the page gives 6 km). Commune: Beaumes-de-Venise (Vaucluse). Waymarks: yellow and yellow-and-red, then blue from the Pierre du Diable, as the page says. Roads, as the page gives them: from the start you go round the cemetery onto the D21 and leave it at once towards the chapel of Saint-Sébastien (no length given, the directions turn off straight away); near the end a short bit of road before a stairway back into the village; the rest is path through garrigue and woods, vineyard edges and tracks. A hill walk on the south face of the Plateau des Courens (high point 289 m) through garrigue, woods and limestone, passing two chapels and the Castellas ruins; not a village stroll. The page says the route faces due south and advises avoiding very hot days and Mistral days. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The car park on the Place du Marché (Beaumes-de-Venise), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the Place du Marché in Beaumes-de-Venise, the page’s start.',
      sequence: 'From the Place du Marché, walk round the cemetery to the D21, turn left towards the chapel of Saint-Sébastien, then right towards the chapel of Notre-Dame d’Aubune, a Romanesque chapel with a medieval garden. Walk round the chapel and, just past the barrier, take the small path on the left that climbs the hillside. On the plateau, keep right as far as the Pierre du Diable, a big rock high above Notre-Dame d’Aubune. Just before the gap in the rock, turn right onto the small blue-waymarked path to the chapel of Saint-Hilaire. Beyond the chapel, go round the vineyard on its right-hand side; at the far end of the vines the ruins of the Castellas are on your right. Stay on the track and, shortly before the road, turn right onto the small path through the woods. Where it meets the forest track, carry straight on along the path opposite without going through the barrier. At the road, turn right and right again after the vineyard; then, opposite, climb left to a stairway that leads you back into the village.',
      switches: 'Round the cemetery to the D21, left towards Saint-Sébastien, right to Notre-Dame d’Aubune; round the chapel, left up the small path after the barrier; right along the plateau to the Pierre du Diable; right before the gap on the blue path to Saint-Hilaire; round the vineyard on the right, Castellas on your right; along the track, right into the woods before the road; straight over the forest track (not through the barrier); right at the road, right after the vineyard, left up the stairway to the village.'
    },
    routeNumbers: 'From the Place du Marché, follow the yellow and yellow-and-red waymarks past Notre-Dame d’Aubune up to the Plateau des Courens, then the blue waymarks from the Pierre du Diable on to Saint-Hilaire and the Castellas and back down to the village, as the tourist office describes it.',
    shapeNote: 'A loop from Beaumes-de-Venise up the south face of the Plateau des Courens past two chapels and the Castellas and back through the woods, as the board publishes it (6 km on the page, 5.3 km measured; 249 m of climb, 2:00 h).',
    elevationText: 'Official 6 km loop, 249 m of climb, 2 h, Facile, between 84 m and 289 m (Vaucluse Provence Attractivité, walk page on provenceguide.com); measured on the board’s GPX: 5.3 km. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the Romanesque chapel of Notre-Dame d’Aubune below the limestone rocks of the Plateau des Courens, with the Dentelles de Montmirail behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0]
    ],
    terrainType: 'Garrigue paths, woods and vineyard tracks',
    shadeDesc: 'Little shade on the south-facing climb and on the plateau; the path back through the woods is shaded.',
    terrainDesc: 'Small paths climb the south face of the Plateau des Courens, where a Gallo-Roman hill fort stood, through garrigue and limestone rocks with views over the plain of the Comtat Venaissin and the Dentelles de Montmirail. The walk passes the chapels of Notre-Dame d’Aubune and Saint-Hilaire, the ruins of the Castellas and the edge of the vineyards, then comes down through the woods to the village.',
    waterDesc: NO_WATER,
    dogNotes: 'The first and last few minutes are on village streets and a short bit of the D21: keep your dog on a lead there.',
    tips: 'Start at the Place du Marché in Beaumes-de-Venise: 6 km with 249 m of climb, 2 h as the tourist office lists, Facile. The route faces due south: the page advises avoiding very hot days and days of strong Mistral. Spring and autumn suit it best.',
    desc: 'A loop from Beaumes-de-Venise up through garrigue and limestone to the Plateau des Courens, past two old chapels and the Castellas ruins, and back down through the woods: 6 km, 2 h as Vaucluse Provence lists.',
    sources: [
      VP_SRC('D11 Beaumes et le Plateau des Courens', 'Ventoux Provence tourist office')
    ],
    links: VP_LINKS('D11 Beaumes et le Plateau des Courens', 'https://www.provenceguide.com/equipements/cote-rhone/d11-beaumes-et-le-plateau-des-courens/provence-4600038-1.html', 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/79/9/18745679/rando-courens-rectifie.pdf'),
    line: { guidefile: 'provence-11/vg4600038.gpx', km: 5.32, ascent: 188, time: '2:00' },
    it: {
      gloss: 'un anello da Beaumes-de-Venise oltre la cappella di Notre-Dame d’Aubune fino al Plateau des Courens e alla Pierre du Diable, poi alla cappella di Saint-Hilaire e al Castellas e ritorno in discesa nel bosco',
      desc: 'Un anello da Beaumes-de-Venise su tra gariga e calcare fino al Plateau des Courens, oltre due antiche cappelle e i ruderi del Castellas, e ritorno in discesa nel bosco: 6 km, 2 h come indica Vaucluse Provence.',
      tips: 'Parti dalla Place du Marché a Beaumes-de-Venise: 6 km con 249 m di dislivello, 2 h come indica l’ufficio del turismo, Facile. Il percorso è esposto in pieno sud: la pagina consiglia di evitare le giornate molto calde e quelle di forte Mistral. Primavera e autunno sono le stagioni migliori.',
      terrainType: 'Sentieri nella gariga, boschi e sterrate tra le vigne',
      shadeDesc: 'Poca ombra sulla salita esposta a sud e sul pianoro; il sentiero di ritorno nel bosco è ombreggiato.',
      terrainDesc: 'Piccoli sentieri salgono il versante sud del Plateau des Courens, dove sorgeva un oppidum gallo-romano, tra gariga e rocce calcaree con vista sulla pianura del Comtat Venaissin e sulle Dentelles de Montmirail. Il giro passa dalle cappelle di Notre-Dame d’Aubune e di Saint-Hilaire, dai ruderi del Castellas e dal bordo delle vigne, poi scende nel bosco fino al paese.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'I primi e gli ultimi minuti sono su vie del paese e su un breve tratto della D21: lì tieni il cane al guinzaglio.',
      startLabel: 'Il parcheggio della Place du Marché (Beaumes-de-Venise), la partenza ufficiale',
      start: 'Parti dal parcheggio della Place du Marché a Beaumes-de-Venise, la partenza indicata dalla pagina.',
      sequence: 'Dalla Place du Marché aggira il cimitero fino alla D21, gira a sinistra verso la cappella di Saint-Sébastien, poi a destra verso la cappella di Notre-Dame d’Aubune, una cappella romanica con un giardino medievale. Gira attorno alla cappella e, appena dopo la sbarra, prendi a sinistra il sentierino che sale sulla collina. Sul pianoro tieni la destra fino alla Pierre du Diable, un grande masso che domina Notre-Dame d’Aubune. Poco prima della breccia nella roccia gira a destra sul sentierino segnato in blu verso la cappella di Saint-Hilaire. Dopo la cappella aggira la vigna sulla destra; in fondo ai filari, a destra, vedi i ruderi del Castellas. Resta sulla sterrata e, poco prima della strada, gira a destra sul sentierino nel bosco. All’incrocio con la pista forestale prosegui dritto sul sentiero di fronte, senza oltrepassare la sbarra. Alla strada gira a destra e di nuovo a destra dopo la vigna; poi, di fronte, sali a sinistra fino a una scalinata che ti riporta in paese.',
      switches: 'Attorno al cimitero fino alla D21, a sinistra verso Saint-Sébastien, a destra fino a Notre-Dame d’Aubune; attorno alla cappella, a sinistra sul sentierino dopo la sbarra; a destra lungo il pianoro fino alla Pierre du Diable; a destra prima della breccia sul sentiero blu verso Saint-Hilaire; attorno alla vigna sulla destra, Castellas a destra; lungo la sterrata, a destra nel bosco prima della strada; dritto oltre la pista forestale (non oltre la sbarra); a destra alla strada, a destra dopo la vigna, a sinistra su per la scalinata fino al paese.',
      hazards: [
        FIRE['84'][1],
        HEAT[1]
      ]
    }
  },
  {
    id: 'provence-forteresse-de-mornas',
    key: 'vg5078996',
    name: 'Mornas fortress loop from Mornas',
    slug: 'mornas-fortress-loop-from-mornas',
    itName: 'Anello della fortezza di Mornas da Mornas',
    gloss: 'a loop from the village of Mornas through the garrigue round the rocky spur of the medieval fortress and back',
    pageName: 'Sentier de randonnée Forteresse de Mornas',
    page: 'https://www.provenceguide.com/equipements/cote-rhone/sentier-de-randonnee-forteresse-de-mornas/provence-5078996-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : place de la Fontaine · Boucle · Distance : 3 km · Dénivelé : +153 m · Durée : 1h30 · Difficulté : Facile',
    area: 'Place de la Fontaine – garrigue – Forteresse de Mornas (Mornas)',
    km1: 2.9,
    distance: 2.9,
    elevation: 153,
    hours: '1.5',
    comment: 'Vaucluse Provence Attractivité walk page on provenceguide.com (Apidae, Provence Côte du Rhône tourist office; topo guide at the Bollène tourist office): a family loop from the Place de la Fontaine in Mornas; the page gives 3 km, 153 m and 1 h 30, Facile; measured on the board’s GPX 2.88 km and 130 m, within the tolerances, so the page’s climb and time are used with the measured km (the page gives 3 km). Commune: Mornas (Vaucluse). The page has no step list: the directions follow the landmarks it names (village, garrigue path round the rocky spur, views of the fortress) with the yellow PR waymarking. Roads, as the page gives them: the start and end in the village; the page names no road walking on the circuit, which runs through garrigue. A short hill walk (high point 189 m) round the 137 m cliff of the fortress spur above the Rhône valley, through thyme and garrigue; the fortress is seen from the path, visiting it is separate. No flocks in the page text. Dog rule: the page’s walker code asks walkers to keep their dog on a lead (“Tenir votre chien en laisse”).',
    startLabel: 'The Place de la Fontaine (Mornas), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start on the Place de la Fontaine in the village of Mornas, the page’s start.',
      sequence: 'From the Place de la Fontaine, leave the village on the waymarked circuit and climb into the garrigue, which smells of thyme. The path goes right round the rocky spur that carries the medieval fortress, so you see its walls from several sides and understand why it guarded the Rhône valley. Complete the circuit round the spur and come back down to the village and the Place de la Fontaine.',
      switches: 'From the Place de la Fontaine up into the garrigue; round the rocky spur below the fortress; back down to the village.'
    },
    routeNumbers: 'From the Place de la Fontaine, follow the yellow PR waymarks up out of the village into the garrigue, then round the rocky spur of the fortress and back down to the square, as the tourist office describes it.',
    shapeNote: 'A short loop from Mornas through the garrigue round the spur of the medieval fortress and back, as the board publishes it (3 km on the page, 2.9 km measured; 153 m of climb, 1:30 h).',
    elevationText: 'Official 3 km loop, 153 m of climb, 1 h 30, Facile, between 36 m and 189 m (Vaucluse Provence Attractivité, walk page on provenceguide.com); measured on the board’s GPX: 2.9 km. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the walls of the Forteresse de Mornas on top of its cliff, seen from the garrigue path',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0]
    ],
    terrainType: 'Garrigue paths round a rocky spur',
    shadeDesc: 'Little shade: the garrigue round the spur is open and sunny.',
    terrainDesc: 'A short path climbs from the village into fragrant garrigue and circles the rocky spur that carries the medieval fortress of Mornas, on a 137 m cliff above the Rhône valley. The fortress walls stay in view from different sides all the way round.',
    waterDesc: 'The page asks walkers to bring a bottle of water and to protect themselves from the sun; it names no water point on the walk. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a lead: the walk page asks walkers to keep their dog on a lead (“Tenir votre chien en laisse”). The page also asks walkers to close the fences behind them.',
    tips: 'Start on the Place de la Fontaine in Mornas (parking in the village centre or beside the N7): 3 km with 153 m of climb, 1 h 30 as the tourist office lists, Facile. The page says to respect closures when the area floods. The fortress can be visited separately, with re-enactments of life in the castle.',
    desc: 'A short family loop from Mornas through thyme-scented garrigue round the cliff of the medieval fortress, with views of its walls from every side: 3 km, 1 h 30 as Vaucluse Provence lists.',
    sources: [
      VP_SRC('Sentier de randonnée Forteresse de Mornas', 'Provence Côte du Rhône tourist office'),
      'Vaucluse Provence Attractivité, walk page «Sentier de randonnée Forteresse de Mornas», walker code: «Tenir votre chien en laisse et refermer les clôtures»'
    ],
    links: VP_LINKS('Sentier de randonnée Forteresse de Mornas', 'https://www.provenceguide.com/equipements/cote-rhone/sentier-de-randonnee-forteresse-de-mornas/provence-5078996-1.html', 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/112/61/37764464/CCRLP-depliantA4-Mornas_Forteresse2025_XS.pdf'),
    line: { guidefile: 'provence-11/vg5078996.gpx', km: 2.88, ascent: 130, time: '1:30' },
    it: {
      gloss: 'un anello dal paese di Mornas nella gariga attorno allo sperone roccioso della fortezza medievale e ritorno',
      desc: 'Un breve anello per famiglie da Mornas nella gariga profumata di timo attorno alla falesia della fortezza medievale, con vista sulle mura da ogni lato: 3 km, 1 h 30 come indica Vaucluse Provence.',
      tips: 'Parti dalla Place de la Fontaine a Mornas (parcheggio in centro paese o lungo la N7): 3 km con 153 m di dislivello, 1 h 30 come indica l’ufficio del turismo, Facile. La pagina chiede di rispettare i divieti quando la zona è allagata. La fortezza si visita a parte, con animazioni sulla vita nel castello.',
      terrainType: 'Sentieri nella gariga attorno a uno sperone roccioso',
      shadeDesc: 'Poca ombra: la gariga attorno allo sperone è aperta e soleggiata.',
      terrainDesc: 'Un breve sentiero sale dal paese nella gariga profumata e gira attorno allo sperone roccioso che porta la fortezza medievale di Mornas, su una falesia di 137 m sopra la valle del Rodano. Le mura della fortezza restano in vista da lati diversi per tutto il giro.',
      waterDesc: 'La pagina chiede di portare una bottiglia d’acqua e di proteggersi dal sole; non indica punti d’acqua sul percorso. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio: la pagina del percorso chiede di tenere il cane al guinzaglio (“Tenir votre chien en laisse”). La pagina chiede anche di richiudere le recinzioni dietro di te.',
      startLabel: 'La Place de la Fontaine (Mornas), la partenza ufficiale',
      start: 'Parti dalla Place de la Fontaine nel paese di Mornas, la partenza indicata dalla pagina.',
      sequence: 'Dalla Place de la Fontaine esci dal paese sul circuito segnato e sali nella gariga, profumata di timo. Il sentiero fa tutto il giro dello sperone roccioso che porta la fortezza medievale, così ne vedi le mura da più lati e capisci perché sorvegliava la valle del Rodano. Completa il giro attorno allo sperone e riscendi in paese fino alla Place de la Fontaine.',
      switches: 'Dalla Place de la Fontaine su nella gariga; attorno allo sperone roccioso sotto la fortezza; ritorno in discesa al paese.',
      hazards: [
        FIRE['84'][1],
        HEAT[1]
      ]
    }
  },
  {
    id: 'provence-la-parisienne-velleron',
    key: 'vg5517229',
    name: 'La Parisienne woods loop from Velleron',
    slug: 'la-parisienne-woods-loop-from-velleron',
    itName: 'Anello nel bosco della Parisienne da Velleron',
    gloss: 'a loop from the Pont de Pichichi near Velleron through the holm-oak and pine woods of the foothills of the Monts de Vaucluse and along the bank of the Canal de Carpentras',
    pageName: 'A04 Balade & Découverte - La Parisienne',
    page: 'https://www.provenceguide.com/equipements/avignon/a04-balade-decouverte-la-parisienne/provence-5517229-1.html',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Parking du Pont de Pichichi, chemin des Murets · Boucle · Distance : 6 km · Dénivelé : +101 m · Durée : 1h30 · Difficulté : Facile',
    area: 'Pont de Pichichi – bois des contreforts des Monts de Vaucluse – Canal de Carpentras (Velleron)',
    km1: 6.6,
    distance: 6.6,
    elevation: 101,
    hours: '1.5',
    comment: 'Vaucluse Provence Attractivité walk page A04 on provenceguide.com (Apidae, Office de Tourisme du Grand Avignon, “Balade & Découverte” nature series): a loop from the car park at the Pont de Pichichi on the Chemin des Murets, Velleron; the page gives 6 km, 101 m and 1 h 30, Facile; measured on the board’s GPX 6.59 km and 84 m, within the tolerances, so the page’s climb and time are used with the measured km (the page gives 6 km). Commune: Velleron (Vaucluse). The page has no step list: the directions follow the landmarks it names (the woods of the foothills, the bank of the Canal de Carpentras) with the yellow PR waymarking. Roads, as the page gives them: access by the Chemin des Murets to the car park; the page names no road walking on the loop. Low walk (high point 168 m), but through a wooded, varied relief of holm oaks, pines and aromatic shrubs, the “espace remarquable” of the foothills of the Monts de Vaucluse, rather than fields. The page warns that the path along the canal can be muddy and slippery after rain and asks walkers to check for hunting drives in the hunting season. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The car park at the Pont de Pichichi, Chemin des Murets (Velleron), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the Pont de Pichichi on the Chemin des Murets, Velleron, the page’s start.',
      sequence: 'From the car park at the Pont de Pichichi, follow the waymarked loop into the woods of the foothills of the Monts de Vaucluse, a small, varied relief covered in holm oaks, pines and aromatic shrubs. The loop also follows the bank of the Canal de Carpentras for a stretch before bringing you back to the car park.',
      switches: 'From the Pont de Pichichi car park into the woods of the foothills; along the bank of the Canal de Carpentras; back to the car park.'
    },
    routeNumbers: 'From the car park at the Pont de Pichichi, follow the yellow PR waymarks up into the wooded foothills of the Monts de Vaucluse, then round the loop along the bank of the Canal de Carpentras and back to the start, as the tourist office describes it.',
    shapeNote: 'A gentle loop on a short stem walked both ways from the Pont de Pichichi through the woods of the foothills of the Monts de Vaucluse and along the Canal de Carpentras, as the board publishes it (6 km on the page, 6.6 km measured; 101 m of climb, 1:30 h).',
    elevationText: 'Official 6 km loop, 101 m of climb, 1 h 30, Facile, between 91 m and 168 m (Vaucluse Provence Attractivité, walk page on provenceguide.com); measured on the board’s GPX: 6.6 km. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the path through holm oaks and pines in the hills above Velleron, or the bank of the Canal de Carpentras',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT_SHADED[0],
      'The path along the Canal de Carpentras can be muddy and slippery after rain, the page warns: avoid the day after rain and keep your dog close along the open canal'
    ],
    terrainType: 'Woodland paths and a canal bank',
    shadeDesc: 'Much of the loop is under holm oaks and pines; the canal bank is more open.',
    terrainDesc: 'Paths wind through the small, varied hills that form the foothills of the Monts de Vaucluse, under holm oaks, pines and aromatic shrubs, home to discreet protected mammals such as the genet. Part of the loop follows the bank of the Canal de Carpentras.',
    waterDesc: 'The page names no drinking water on the walk; the Canal de Carpentras runs beside part of it. Bring water and a bowl for your dog.',
    dogNotes: 'The canal is open water along part of the loop: keep your dog close there so it doesn’t jump in.',
    tips: 'Start at the car park by the Pont de Pichichi on the Chemin des Murets, Velleron: 6 km with 101 m of climb, 1 h 30 as the tourist office lists, Facile. The page says the walk suits every season, best in autumn and spring. In the hunting season, check for hunting drives before you go.',
    desc: 'An easy loop from Velleron through the holm-oak and pine woods of the foothills of the Monts de Vaucluse and along the Canal de Carpentras: 6 km, 1 h 30 as Vaucluse Provence lists.',
    sources: [
      VP_SRC('A04 Balade & Découverte - La Parisienne', 'Office de Tourisme du Grand Avignon')
    ],
    links: VP_LINKS('A04 Balade & Découverte - La Parisienne', 'https://www.provenceguide.com/equipements/avignon/a04-balade-decouverte-la-parisienne/provence-5517229-1.html', 'https://static.apidae-tourisme.com/filestore/objets-touristiques/documents/28/61/10566940/FS+-+espaces+remarquables_velleron.pdf'),
    line: { guidefile: 'provence-11/vg5517229.gpx', km: 6.59, ascent: 84, time: '1:30' },
    it: {
      gloss: 'un anello dal Pont de Pichichi vicino a Velleron nei boschi di lecci e pini dei contrafforti dei Monts de Vaucluse e lungo la riva del Canal de Carpentras',
      desc: 'Un anello facile da Velleron nei boschi di lecci e pini dei contrafforti dei Monts de Vaucluse e lungo il Canal de Carpentras: 6 km, 1 h 30 come indica Vaucluse Provence.',
      tips: 'Parti dal parcheggio presso il Pont de Pichichi, sul Chemin des Murets, a Velleron: 6 km con 101 m di dislivello, 1 h 30 come indica l’ufficio del turismo, Facile. La pagina dice che il percorso va bene in ogni stagione, meglio in autunno e in primavera. Nella stagione di caccia informati sulle battute prima di partire.',
      terrainType: 'Sentieri nel bosco e una riva di canale',
      shadeDesc: 'Gran parte dell’anello è sotto lecci e pini; la riva del canale è più aperta.',
      terrainDesc: 'I sentieri si snodano tra le piccole colline variate dei contrafforti dei Monts de Vaucluse, sotto lecci, pini e arbusti aromatici, rifugio di discreti mammiferi protetti come la genetta. Una parte dell’anello segue la riva del Canal de Carpentras.',
      waterDesc: 'La pagina non indica acqua potabile sul percorso; il Canal de Carpentras scorre accanto a una parte del giro. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Su una parte dell’anello il canale è acqua aperta: lì tieni il cane vicino perché non ci salti dentro.',
      startLabel: 'Il parcheggio presso il Pont de Pichichi, Chemin des Murets (Velleron), la partenza ufficiale',
      start: 'Parti dal parcheggio presso il Pont de Pichichi sul Chemin des Murets, a Velleron, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio presso il Pont de Pichichi segui l’anello segnato nei boschi dei contrafforti dei Monts de Vaucluse, un piccolo rilievo variato coperto di lecci, pini e arbusti aromatici. L’anello segue anche per un tratto la riva del Canal de Carpentras prima di riportarti al parcheggio.',
      switches: 'Dal parcheggio del Pont de Pichichi nei boschi dei contrafforti; lungo la riva del Canal de Carpentras; ritorno al parcheggio.',
      hazards: [
        FIRE['84'][1],
        HEAT_SHADED[1],
        'Il sentiero lungo il Canal de Carpentras può essere fangoso e scivoloso dopo la pioggia, avverte la pagina: evita il giorno dopo la pioggia e tieni il cane vicino lungo il canale aperto'
      ]
    }
  },
  {
    id: 'provence-bondelon-fontaine-de-vaucluse',
    key: 'vg5855287',
    name: 'Bondelon cart-track loop from Fontaine-de-Vaucluse',
    slug: 'bondelon-cart-track-loop-from-fontaine-de-vaucluse',
    itName: 'Anello delle carrarecce di Bondelon da Fontaine-de-Vaucluse',
    gloss: 'a loop from Fontaine-de-Vaucluse on old cart tracks below the hill fort of Bondelon, past dry-stone walls and viewpoints over the Sorgue',
    pageName: 'M02 Bondelon',
    page: 'https://www.provenceguide.com/equipements/isle-sur-la-sorgues/m02-bondelon/provence-5855287-1.html',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking D25 ou D24 (payant) · Boucle · Distance : 7 km · Dénivelé : +257 m · Durée : 2h30 · Difficulté : Facile',
    area: 'Fontaine-de-Vaucluse – chemins charretiers – oppidum de Bondelon – Sorgue (Fontaine-de-Vaucluse)',
    km1: 7.6,
    distance: 7.6,
    elevation: 257,
    hours: '2.5',
    comment: 'Vaucluse Provence Attractivité walk page M02 on provenceguide.com (Apidae): a loop from the paid car parks on the D25 or D24 in Fontaine-de-Vaucluse; the page gives 7 km, 257 m and 2 h 30, Facile; measured on the board’s GPX 7.63 km and 245 m, within the tolerances, so the page’s climb and time are used with the measured km (the page gives 7 km). Commune: Fontaine-de-Vaucluse (Vaucluse). The page has no step list: the directions follow the landmarks it names (the old cart tracks with their polished ruts, the old hill fort of Bondelon above them, dry-stone walls, viewpoints over the Sorgue) with the yellow PR waymarking. Roads, as the page gives them: the start from a car park on the D25 or D24; the page names no road walking on the loop, which follows old cart tracks. A hill walk (high point 207 m) on old cart tracks through dry-stone terraces; the village sights the page lists (Petrarch’s gardens, the paper mill, the spring of the Sorgue) are extras, not the walk. The page says spring is the best season and asks for good walking shoes, water and a cap. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The car park on the D25 or D24 (Fontaine-de-Vaucluse), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at one of the paid car parks on the D25 or D24 in Fontaine-de-Vaucluse, the page’s start.',
      sequence: 'From the car park, follow the waymarked loop out onto the old cart tracks, where the rock still shows the polished ruts left by cart wheels, called rodans. The tracks run below the old hill fort of Bondelon, which overlooks the circuit, between dry-stone walls and terraces, with viewpoints over the valley of the Sorgue. Complete the loop back down to Fontaine-de-Vaucluse and the car park.',
      switches: 'From the car park onto the old cart tracks; below the hill fort of Bondelon, past dry-stone walls; viewpoints over the Sorgue; back down to Fontaine-de-Vaucluse.'
    },
    routeNumbers: 'From the car park on the D25 or D24, follow the yellow PR waymarks up onto the old cart tracks below the hill fort of Bondelon, then round past the dry-stone walls and the viewpoints over the Sorgue and back down to Fontaine-de-Vaucluse, as the tourist office describes it.',
    shapeNote: 'A loop from Fontaine-de-Vaucluse on old cart tracks below the hill fort of Bondelon, as the board publishes it (7 km on the page, 7.6 km measured; 257 m of climb, 2:30 h).',
    elevationText: 'Official 7 km loop, 257 m of climb, 2 h 30, Facile, between 71 m and 207 m (Vaucluse Provence Attractivité, walk page on provenceguide.com); measured on the board’s GPX: 7.6 km. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the polished cart ruts (rodans) in the limestone of an old cart track above Fontaine-de-Vaucluse, with dry-stone walls beside it',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['84'][0],
      HEAT[0]
    ],
    terrainType: 'Old cart tracks and dry-stone terraces',
    shadeDesc: 'The page says nothing about shade; plan for sun on the open tracks and viewpoints.',
    terrainDesc: 'Old cart tracks, still marked by smooth ruts worn into the rock, climb into the hills above Fontaine-de-Vaucluse below the old hill fort of Bondelon. The way passes dry-stone walls and other dry-stone work and opens onto views over the Sorgue.',
    waterDesc: 'The page asks walkers to bring water and names no water point on the walk. Bring water and a bowl for your dog.',
    dogNotes: 'Fontaine-de-Vaucluse is busy around the car parks and the spring: keep your dog on a lead there before and after the walk.',
    tips: 'Start at a paid car park on the D25 or D24 in Fontaine-de-Vaucluse: 7 km with 257 m of climb, 2 h 30 as the tourist office lists, Facile. The page recommends spring and asks for good walking shoes, water and a cap. In the village you can also see Petrarch’s gardens, the paper mill and the spring of the Sorgue.',
    desc: 'A loop from Fontaine-de-Vaucluse on old cart tracks worn into the rock, below the hill fort of Bondelon and past dry-stone walls, with views over the Sorgue: 7 km, 2 h 30 as Vaucluse Provence lists.',
    sources: [
      VP_SRC('M02 Bondelon', '')
    ],
    links: VP_LINKS('M02 Bondelon', 'https://www.provenceguide.com/equipements/isle-sur-la-sorgues/m02-bondelon/provence-5855287-1.html', null),
    line: { guidefile: 'provence-11/vg5855287.gpx', km: 7.63, ascent: 245, time: '2:30' },
    it: {
      gloss: 'un anello da Fontaine-de-Vaucluse su antiche carrarecce sotto l’oppidum di Bondelon, tra muretti a secco e punti panoramici sulla Sorgue',
      desc: 'Un anello da Fontaine-de-Vaucluse su antiche carrarecce scavate nella roccia, sotto l’oppidum di Bondelon e tra muretti a secco, con vista sulla Sorgue: 7 km, 2 h 30 come indica Vaucluse Provence.',
      tips: 'Parti da uno dei parcheggi a pagamento sulla D25 o sulla D24 a Fontaine-de-Vaucluse: 7 km con 257 m di dislivello, 2 h 30 come indica l’ufficio del turismo, Facile. La pagina consiglia la primavera e raccomanda buone scarpe, acqua e un cappello. In paese puoi vedere anche i giardini di Petrarca, il mulino da carta e la sorgente della Sorgue.',
      terrainType: 'Antiche carrarecce e terrazze a secco',
      shadeDesc: 'La pagina non dice nulla sull’ombra; mettiti in conto il sole sulle carrarecce aperte e nei punti panoramici.',
      terrainDesc: 'Antiche carrarecce, ancora segnate da solchi lisci consumati nella roccia, salgono sulle colline sopra Fontaine-de-Vaucluse sotto l’antico oppidum di Bondelon. Il percorso passa tra muretti e altre opere in pietra a secco e si apre su viste sulla Sorgue.',
      waterDesc: 'La pagina chiede di portare acqua e non indica punti d’acqua sul percorso. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Fontaine-de-Vaucluse è affollata attorno ai parcheggi e alla sorgente: lì tieni il cane al guinzaglio prima e dopo il giro.',
      startLabel: 'Il parcheggio sulla D25 o sulla D24 (Fontaine-de-Vaucluse), la partenza ufficiale',
      start: 'Parti da uno dei parcheggi a pagamento sulla D25 o sulla D24 a Fontaine-de-Vaucluse, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio segui l’anello segnato sulle antiche carrarecce, dove la roccia mostra ancora i solchi lisci lasciati dalle ruote dei carri, chiamati rodans. Le carrarecce passano sotto l’antico oppidum di Bondelon, che domina il circuito, tra muretti e terrazze a secco, con punti panoramici sulla valle della Sorgue. Completa l’anello riscendendo a Fontaine-de-Vaucluse e al parcheggio.',
      switches: 'Dal parcheggio sulle antiche carrarecce; sotto l’oppidum di Bondelon, tra muretti a secco; punti panoramici sulla Sorgue; ritorno in discesa a Fontaine-de-Vaucluse.',
      hazards: [
        FIRE['84'][1],
        HEAT[1]
      ]
    }
  }
];

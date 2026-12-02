// Piedmont batch 11 (Monferrato Astigiano, owner 1 Dec 2026: Monferrato in scope; screen of 2 December 2026): one
// loop from Visit LMR, the official tourism board of Langhe Monferrato Roero (Ente Turismo LMR), "Escursioni in
// famiglia – Trekking". Its pages give km, climb, time and a GPX. Of its 12 walks, 5 lie in the Langhe (out of
// scope) and 1 has no GPX; of the 6 screened, 4 did not draw or folded, Moncalvo held on lanes (67% of the walk),
// and the Rocchetta Tanaro park loop passed.
// The 14 loops of the Parco Paleontologico Astigiano (astipaleontologico.it, GPX only) were screened the same
// day: 0 passed (3 plain, 1 MTB, 1 tertiary road, 3 not drawable or folded, 1 published as a loop but not
// closed, 2 photo holds: Gran Giro of Rocchetta Tanaro and Tre Vescovi – Lago Valtiverno).
// The walk is below 800 m and the board says "tutto l'anno": good all winter.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PARK = 'About three quarters of the line is in the Parco naturale di Rocchetta Tanaro and its Natura 2000 site ZSC IT1170001 Rocchetta Tanaro (Regione Piemonte protected areas and ZSC layers, checked 2 Dec 2026). The managing body, the Ente di gestione del Parco paleontologico astigiano, allows dogs of any breed in its protected areas only on a lead (“E’ consentita l’introduzione di cani di qualsiasi razza, purché al guinzaglio”)';
const COMMUNE = 'Commune: Rocchetta Tanaro (no police or animal regulation found online; the park rule above is the stricter one on the walk)';
const PARK_LINK = { label: 'Parco Paleontologico Astigiano, Come comportarsi nel Parco (dogs only on a lead)', url: 'https://www.astipaleontologico.it/aree-protette/come-comportarsi-nel-parco/' };
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const PIEMONTE_LINK = { label: 'Regione Piemonte, protected areas and Natura 2000 layers (WFS)', url: 'https://geomap.reteunitaria.piemonte.it/ws/gsareprot/rp-01/areeprotwfs/wfs_gsareprot_1?service=WFS&version=1.1.0&request=GetCapabilities' };
const IMG = 'piedmont-monferrato-2/img/';

const LMR = {
  portal: 'Visit LMR, the Langhe Monferrato Roero tourism board, on its own website',
  publisher: 'Ente Turismo Langhe Monferrato Roero (Visit LMR)',
  operator: 'Ente Turismo Langhe Monferrato Roero',
  authority: 'Ente Turismo Langhe Monferrato Roero',
  tag: 'local tourism board',
  name: 'Visit LMR',
  pageLabel: w => `Visit LMR, “${w.pageName}” (visitlmr.it, with GPX)`,
  guideLabel: w => `Visit LMR, ${w.pageName} (route description and GPX, visitlmr.it)`,
  linkLabel: w => `Visit LMR: ${w.pageName}`,
};

const walks = [
  {
    id: 'monferrato-rocchetta-tanaro-parco',
    page: 'https://www.visitlmr.it/it/itinerari/outdoor-e-natura/escursioni-in-famiglia/trekking/parco-naturale-di-rocchetta-tanaro',
    name: 'Rocchetta Tanaro natural park loop',
    slug: 'rocchetta-tanaro-natural-park-loop',
    gloss: 'a loop through the old oak and beech woods of the Rocchetta Tanaro natural park in the Monferrato Astigiano, down the Rio Rabengo ravine, up to the ridge above Sant’Emiliano and back past the park’s two-hundred-year-old monumental beech and its visitor house',
    pageName: 'Parco naturale di Rocchetta Tanaro',
    loop: true,
    quote: 'dislivello: +200 metri totali · distanza: 6 km totali · tempo necessario: 2,30 ore totali · tipo di percorso: anello su sterrata, asfalto, sentiero · quota di partenza: 220 metri · quota minima: 140 metri · quando: tutto l’anno, d’inverno in assenza di neve',
    area: 'Sant’Emiliano car park – Rio Rabengo – crinale – Sant’Emiliano – Grande Faggio – Casa Parco (Rocchetta Tanaro, Monferrato Astigiano)',
    km1: 6,
    distance: 5.71,
    elevation: 200,
    hours: '2.5',
    comment: 'Commune: Rocchetta Tanaro (no police or animal regulation found online). About three quarters of the line is in the Parco naturale di Rocchetta Tanaro and ZSC IT1170001 (Regione Piemonte WFS); the Ente di gestione del Parco paleontologico astigiano allows dogs only on a lead. Roads: none on tertiary or bigger; 18% quiet asphalt lanes (through Sant’Emiliano, as the page says), the rest forest tracks and woodland path. OSM sac_scale: hiking or untagged only. A loop on the board’s own GPX, 0% walked twice; line 5.71 km against 6 km published. Between 122 m and 215 m (EU-DEM): a low wooded hill walk, good all winter as the board says. Photo: the park’s memorial apple orchard by the Casa Parco, Commons, 13 m from the line.',
    routeText: 'Official 6 km loop in the Rocchetta Tanaro natural park, as Visit LMR (the Langhe Monferrato Roero tourism board) publishes it with its GPX (200 m up, 2 h 30); the stored line follows the board’s own GPX on OSM ways.',
    startLabel: 'The central car park on the road through the park (Sant’Emiliano car park), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the central car park on the road that crosses the park, with picnic tables and a fountain.',
      sequence: 'Walk to the far end of the car park and take the lane going down on the right (green sign “Rio Rabengo – Fondovalle”): the wide track drops gently into the wood and becomes a path. At the ravine there is one clear junction: go right (sign “Rocchetta Tanaro 804B”) on a broad, level track beside a stream, often dry, as far as a barrier. Carry on a short way past it to a dirt road and go right (sign “204”). After about 800 m watch for a track on the right marked by an old wooden board: cross the stream on a footbridge and climb through thick wood. At the top of the climb go right, and right again at the next fork, still climbing, to the crest where several ways meet. Go left, dropping slightly, to the tarmac road and follow it right, on the grass verge where there is one, through the hamlet of Sant’Emiliano and on past the houses. Just after a lone farmhouse on the right, look left for a path marked by a wooden bar (if it is overgrown, take the parallel path a little further on, also marked by a bar: both meet). The path climbs, then drops steeply along the Sentiero Natura, no longer signed: keep right, downhill, at each fork. At the third fork a sign points to the park’s monumental beech, a two-hundred-year-old tree among the others, up on the left. Carry on to a wide dirt road at the lowest point of the walk and follow it right (sign “Casa Parco”). At a wooden board take the little road up on the right, then right again on the wider, cleaner way uphill (no-horses sign). It narrows to a path and comes out beside the park building with the hostel; go on to the dirt road, turn left and you are soon back at the car park.',
      switches: 'Right down at the far end of the car park (Rio Rabengo – Fondovalle); right at the ravine junction (804B); past the barrier, right on the dirt road (204); after about 800 m right over the footbridge and up through the wood; right, right again, then left at the crest; right on the tarmac through Sant’Emiliano; left on the path after the lone farmhouse; keep right downhill on the Sentiero Natura, past the monumental beech; right on the wide dirt road (Casa Parco); right up the little road, right again on the wider way; past the Casa Parco, left on the dirt road to the car park.',
    },
    routeNumbers: 'From the central car park in the Rocchetta Tanaro park down the Rio Rabengo (804B, then 204), up to the crest, right through Sant’Emiliano and back down the Sentiero Natura past the monumental beech and the Casa Parco, as Visit LMR describes it.',
    shapeNote: 'A loop from the central car park in the park, as Visit LMR describes and draws it in its GPX (6 km, 200 m up, 2 h 30).',
    elevationText: 'Official 6 km loop, 200 m of climb, 2 h 30, from 220 m at the start to 140 m at the lowest point (Visit LMR). The stored line follows the board’s own GPX.',
    photo: {
      platform: 'commons',
      file: 'Il meleto della memoria.JPG',
      local: 'monferrato-rocchetta-tanaro-parco.jpg',
      src: IMG + 'rocchetta-meleto-della-memoria.jpg',
      creator: 'Ste.caneva',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '29 July 2013',
      distance: 13,
      credit: 'The park’s memorial apple orchard near the Casa Parco, with the wooded hills of the Rocchetta Tanaro park behind',
      alt: 'A sunny grassy clearing with young fruit trees, a wooden fence and a wooden signpost, in front of a thick summer wood and a green hill with a few farmhouses on top',
    },
    shade: 62,
    heat: 'moderate',
    hazards: [
      'Most of the walk is in the Rocchetta Tanaro natural park, where dogs must be on a lead',
      'Not every junction is signed and the signs are sparse, as the board warns: follow the directions and the line on the map',
      'Avoid it after rain: some stretches turn into muddy streams, and the steep drop along the Sentiero Natura gets slippery',
      'About a fifth of the walk is on a quiet tarmac road through Sant’Emiliano: keep your dog close and use the grass verge',
    ],
    terrainType: 'Forest tracks, woodland paths and a quiet country road',
    shadeDesc: 'Mostly shaded: old oak and beech woods, with an open stretch on the road through Sant’Emiliano.',
    terrainDesc: 'A loop through the old woods of a small natural park in the Monferrato hills: down a stream ravine on broad tracks, up a steep woodland path to the ridge, along a quiet road through the hamlet of Sant’Emiliano, and back down the Sentiero Natura past a two-hundred-year-old monumental beech to the park house.',
    waterDesc: 'There is a fountain at the start car park. The streams are often dry: bring water and a bowl for your dog.',
    dogNotes: 'Dogs must be on a lead in the Rocchetta Tanaro park.',
    tips: 'Start at the central car park on the road through the park: about 6 km and 2 h 30, as Visit LMR lists. Good all year, also in winter when there is no snow; skip it after heavy rain.',
    desc: 'A shady loop through the old oak and beech woods of the Rocchetta Tanaro natural park, down the Rio Rabengo ravine, up to the ridge above Sant’Emiliano and back past the park’s monumental beech. About 6 km and 200 m of climb, 2 h 30.',
    sources: [PARK, COMMUNE],
    links: [PARK_LINK, PIEMONTE_LINK, NATIONAL_LINK],
    line: { guidefile: 'piedmont-monferrato-2/rocchetta-tanaro-parco.gpx', km: 6, ascent: 200, time: '2:30' },
    itName: 'Anello del Parco naturale di Rocchetta Tanaro',
    it: {
      gloss: 'un anello nei vecchi boschi di querce e faggi del Parco naturale di Rocchetta Tanaro, nel Monferrato astigiano, giù per la forra del Rio Rabengo, su fino al crinale sopra Sant’Emiliano e ritorno oltre il faggio monumentale di duecento anni e la Casa Parco',
      desc: 'Un anello ombreggiato nei vecchi boschi di querce e faggi del Parco naturale di Rocchetta Tanaro, giù per la forra del Rio Rabengo, su fino al crinale sopra Sant’Emiliano e ritorno oltre il faggio monumentale del parco. Circa 6 km e 200 m di dislivello, 2 h 30.',
      tips: 'Parti dal parcheggio centrale lungo la strada che attraversa il parco: circa 6 km e 2 h 30, come indica Visit LMR. Adatto tutto l’anno, anche d’inverno senza neve; evitalo dopo piogge forti.',
      terrainType: 'Piste forestali, sentieri nel bosco e una strada di campagna poco trafficata',
      shadeDesc: 'Quasi tutto all’ombra: vecchi boschi di querce e faggi, con un tratto aperto sulla strada di Sant’Emiliano.',
      terrainDesc: 'Un anello nei vecchi boschi di un piccolo parco naturale tra le colline del Monferrato: giù per la forra di un rio su ampie piste, su per un ripido sentiero nel bosco fino al crinale, lungo una strada tranquilla attraverso la frazione di Sant’Emiliano e ritorno per il Sentiero Natura, oltre un faggio monumentale di duecento anni, fino alla Casa Parco.',
      waterDesc: 'Al parcheggio di partenza c’è una fontana. I rii sono spesso asciutti: porta acqua e una ciotola per il cane.',
      dogNotes: 'Nel Parco di Rocchetta Tanaro i cani vanno tenuti al guinzaglio.',
      startLabel: 'Il parcheggio centrale lungo la strada che attraversa il parco (parcheggio di Sant’Emiliano), la partenza indicata',
      alt: 'Una radura erbosa al sole con giovani alberi da frutto, una staccionata e un cartello di legno, davanti a un fitto bosco estivo e a una collina verde con alcune cascine in cima',
      credit: 'Il meleto della memoria del parco vicino alla Casa Parco, con le colline boscose del Parco di Rocchetta Tanaro sullo sfondo',
      start: 'Parti dal parcheggio centrale lungo la strada che attraversa tutta l’area protetta, attrezzato con tavolini e fontana.',
      sequence: 'Percorri tutto il parcheggio e alla fine prendi la stradina a destra in discesa (cartello verde “Rio Rabengo – Fondovalle”): l’ampia pista scende gradualmente nel bosco e diventa sentiero. Giunto a una forra arrivi a un unico bivio evidente: prendi a destra (cartello “Rocchetta Tanaro 804B”) seguendo un’ampia pista pianeggiante lungo un rio, spesso asciutto, fino a una sbarra. Continua per un breve tratto oltre la sbarra fino a una strada sterrata e prendi a destra (cartello “204”). Dopo circa 800 metri fai attenzione a una pista a destra segnalata da un vecchio pannello di legno: attraversa il rio su un ponticello e sali nel fitto del bosco. In cima alla salita prendi a destra, e di nuovo a destra al bivio seguente, sempre in salita, fino al crinale dove si incontrano più vie. Prendi a sinistra scendendo leggermente fino alla strada asfaltata e seguila verso destra, sulla banchina erbosa dove c’è, attraverso la frazione di Sant’Emiliano e oltre le case. Subito dopo un cascinale isolato sulla destra, cerca a sinistra un sentiero segnalato da una barra di legno (se è coperto dalla vegetazione, prendi il sentiero parallelo poco più avanti, anch’esso con una barra: i due si uniscono). Il sentiero sale e poi scende ripido lungo il Sentiero Natura, non più segnalato: a ogni bivio tieni la destra, in discesa. Al terzo bivio un cartello indica il faggio monumentale del parco, un albero di duecento anni in alto a sinistra tra gli altri. Prosegui fino a un’ampia sterrata nel punto più basso del giro e seguila verso destra (cartello “Casa Parco”). All’altezza di un pannello di legno prendi la stradella a destra in salita, poi di nuovo a destra la via più larga e pulita, in salita (cartello di divieto ai cavalli). La traccia si restringe in sentiero e sbuca accanto all’edificio del parco con l’ostello; prosegui fino alla strada sterrata, gira a sinistra e in breve sei al parcheggio.',
      switches: 'A destra in discesa alla fine del parcheggio (Rio Rabengo – Fondovalle); a destra al bivio della forra (804B); oltre la sbarra, a destra sulla sterrata (204); dopo circa 800 m a destra sul ponticello e su nel bosco; a destra, di nuovo a destra, poi a sinistra sul crinale; a destra sull’asfalto attraverso Sant’Emiliano; a sinistra sul sentiero dopo il cascinale isolato; sempre a destra in discesa sul Sentiero Natura, oltre il faggio monumentale; a destra sull’ampia sterrata (Casa Parco); a destra sulla stradella in salita, di nuovo a destra sulla via più larga; oltre la Casa Parco, a sinistra sulla sterrata fino al parcheggio.',
      hazards: [
        'Gran parte del percorso è nel Parco naturale di Rocchetta Tanaro, dove i cani vanno tenuti al guinzaglio',
        'Non tutti i bivi sono segnalati e i cartelli sono radi, come avverte l’ente: segui le indicazioni e la traccia sulla mappa',
        'Evitalo dopo la pioggia: alcuni tratti diventano rigagnoli fangosi e la ripida discesa lungo il Sentiero Natura diventa scivolosa',
        'Circa un quinto del percorso è su una strada asfaltata poco trafficata attraverso Sant’Emiliano: tieni il cane vicino e usa la banchina erbosa',
      ],
    },
  },
];

module.exports = {
  batch: 'Piedmont batch 11 (Monferrato Astigiano: Visit LMR)',
  at: '2026-12-02T20:00:00.000Z',
  source: LMR,
  countNote: 'with one walk from the Monferrato Astigiano: the Rocchetta Tanaro natural park loop (Visit LMR).',
  walks,
};

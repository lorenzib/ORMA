'use strict';
// Provence batch 12 (provence-12), part 0: Estérel Côte d'Azur tourism office walk pages on circuits.esterel-cotedazur.com (16 Dec 2026).

const FIRE = {
  '83': ['In summer (from about mid-June to mid-September) the Var prefecture closes the massifs on high fire-risk days (red level): check the next day’s map in the evening on risque-prevention-incendie.fr/var before you go',
         'D’estate (da metà giugno circa a metà settembre) la prefettura del Var chiude i massicci nei giorni di forte rischio incendi (livello rosso): controlla la sera la mappa del giorno dopo su risque-prevention-incendie.fr/var prima di partire'],
};
const HEAT = ['Summer days are very hot here and shade is patchy: walk early in the morning, carry plenty of water for your dog and keep away from hot rock and tarmac',
              'D’estate qui fa molto caldo e l’ombra è scarsa: cammina la mattina presto, porta molta acqua per il cane e tienilo lontano da rocce e asfalto roventi'];
const HEAT_SHADED = ['Summer days are hot here: walk early in the morning and carry plenty of water for your dog',
                     'D’estate qui fa caldo: cammina la mattina presto e porta molta acqua per il cane'];
const HUNT = ['From September to March, driven hunts may be held in the massifs; they are signposted',
              'Da settembre a marzo nei massicci possono svolgersi battute di caccia; sono segnalate'];

const NO_WATER = 'No water point is given by the tourist office on this walk. Bring water and a bowl for your dog.';
const NO_WATER_IT = 'L’ufficio del turismo non indica punti d’acqua su questo percorso. Porta acqua e una ciotola per il cane.';

const ESTEREL_LEAD = 'Keep your dog on a lead: Saint-Raphaël’s tourist office says dogs are welcome in the Estérel massif on a lead (“Nos amis les chiens sont autorisés dans le Massif, tenus en laisse”). ';
const ESTEREL_LEAD_IT = 'Tieni il cane al guinzaglio: l’ufficio del turismo di Saint-Raphaël dice che i cani sono benvenuti nel massiccio dell’Estérel al guinzaglio (“Nos amis les chiens sont autorisés dans le Massif, tenus en laisse”). ';
const ESTEREL_SRC = 'Saint-Raphaël tourist office, page «Massif de l’Estérel» on saint-raphael.com: «Nos amis les chiens sont autorisés dans le Massif, tenus en laisse»';
const ESTEREL_LINK = { label: 'Saint-Raphaël tourist office: Massif de l’Estérel', url: 'https://www.saint-raphael.com/fr/saint-raphael/nature/massif-de-l-esterel' };

const EC_SRC = title => `Estérel Côte d'Azur tourism office, walk page «${title}» on circuits.esterel-cotedazur.com: route, figures, directions and GPX (Apidae)`;
const EC_LINKS = (title, url, pdf) => [
  { label: `Estérel Côte d’Azur: ${title}`, url },
  ...(pdf ? [{ label: 'Walk sheet (PDF)', url: pdf }] : []),
];

module.exports = [
  // ───────────────────────── Cascade de Gourbachin, Bagnols-en-Forêt (one-way GPX → there-and-back)
  {
    id: 'provence-cascade-de-gourbachin-bagnols-en-foret',
    key: 'promenade-cascade-de-gourbachin-bagnols-en-foret',
    name: 'Cascade de Gourbachin from Bagnols-en-Forêt',
    slug: 'cascade-de-gourbachin-from-bagnols-en-foret',
    itName: 'Cascade de Gourbachin da Bagnols-en-Forêt',
    gloss: 'a there-and-back walk from the edge of Bagnols-en-Forêt up the Vauloube stream to the waterfall of the Gour Bachin',
    pageName: 'Promenade : Cascade de Gourbachin – Bagnols-en-forêt',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/promenade-cascade-de-gourbachin-bagnols-en-foret/',
    loop: true,
    shape: 'out-and-back',
    quote: 'Départ : Pont sur la D47 à la sortie du village de Bagnols-en-Forêt, parking en terre de la Route du Muy · Aller-retour · Distance : 2 km · Durée : 00h45',
    area: 'Pont de la D47 – Vauloube – Cascade du Gour Bachin (Bagnols-en-Forêt)',
    km1: 1.9,
    distance: 1.9,
    elevation: 40,
    hours: '0.75',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a short there-and-back walk from the bridge on the D47 at the edge of Bagnols-en-Forêt up the Vauloube to the Gour Bachin waterfall, back the same way as the page says. The page gives 2 km and 45 min, no climb and no level. The board’s GPX draws the way out only; built as a there-and-back on the same path: measured 1.89 km and 40 m of climb, within the tolerance of the page’s 2 km, so the page’s time is used with the measured km (the page gives 2 km) and the measured climb (none on the page). Commune: Bagnols-en-Forêt (Var). Roads, as the page gives them: the start is at the bridge on the D47 by the dirt car park on the Route du Muy; from there a path signposted by a large panel, no road walking on the walk. A streamside walk in the woods (high point 278 m) to a six-metre waterfall over porphyry that you can walk behind. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The bridge on the D47 at the edge of Bagnols-en-Forêt, dirt car park on the Route du Muy, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the bridge on the D47 as you leave the village of Bagnols-en-Forêt, by the dirt car park on the Route du Muy, the page’s start.',
      sequence: 'From the car park, take the path marked by a large sign and follow it straight on up the valley of the Vauloube. The path crosses the stream several times; keep the same direction each time. At the waterfall of the Gour Bachin, where the Vauloube drops some six metres into a green pool and you can walk round behind the water under the rock, turn round and come back the same way to the car park.',
      switches: 'From the car park onto the path at the large sign; straight on up the Vauloube, crossing it several times; turn round at the waterfall; back the same way.'
    },
    routeNumbers: 'From the car park by the bridge on the D47, follow the path at the large sign straight up along the Vauloube to the waterfall, then back the same way, as the tourist office describes it.',
    shapeNote: 'A short there-and-back walk up the Vauloube to the waterfall and back the same way, as the board publishes it (2 km on the page, 1.9 km measured there and back; 45 min).',
    elevationText: 'Official 2 km there and back, 45 min, no climb or level given, between 238 m and 278 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com). The board’s GPX draws the way out only; the stored line goes out and back on the same path: 1.9 km and 40 m of climb measured.',
    photo: null,
    photoWanted: 'the Gour Bachin waterfall on the Vauloube dropping into its pool, seen from the path',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The path crosses the Vauloube stream several times: expect wet stones and wet paws',
      HEAT_SHADED[0]
    ],
    terrainType: 'Streamside path with several crossings',
    shadeDesc: 'The page gives no detail on shade; the path follows a wooded stream valley.',
    terrainDesc: 'A short path up the valley of the Vauloube, crossing the stream several times, to the Gour Bachin: a waterfall some six metres high dropping off a bank of porphyry into a deep green hollow. The rock overhangs, so you can walk all the way round behind the water.',
    waterDesc: 'The path follows the Vauloube and crosses it several times, but the page gives no drinking water point: bring water and a bowl for your dog.',
    dogNotes: 'The start is by the D47: keep your dog close at the car park. Most dogs enjoy the stream crossings; mind slippery stones.',
    tips: 'Start at the bridge on the D47 just outside Bagnols-en-Forêt: 2 km there and back, 45 min as the tourist office lists. A good short outing on a warm day, early in the morning.',
    desc: 'A short walk from Bagnols-en-Forêt up the Vauloube, crossing the stream several times, to a waterfall you can walk behind, and back the same way: 1.9 km, 45 min as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Promenade : Cascade de Gourbachin – Bagnols-en-forêt')
    ],
    links: EC_LINKS('Promenade : Cascade de Gourbachin – Bagnols-en-forêt', 'https://circuits.esterel-cotedazur.com/itineraire/promenade-cascade-de-gourbachin-bagnols-en-foret/', null),
    line: { guidefile: 'provence-12/promenade-cascade-de-gourbachin-bagnols-en-foret.gpx', km: 1.89, ascent: 40, time: '0:45', thereAndBack: true },
    it: {
      gloss: 'un’andata e ritorno dal margine di Bagnols-en-Forêt su lungo il torrente Vauloube fino alla cascata del Gour Bachin',
      desc: 'Una breve passeggiata da Bagnols-en-Forêt su lungo la Vauloube, guadando più volte il torrente, fino a una cascata dietro cui si può passare, e ritorno per la stessa strada: 1,9 km, 45 min come indica Estérel Côte d’Azur.',
      tips: 'Parti dal ponte sulla D47 appena fuori Bagnols-en-Forêt: 2 km andata e ritorno, 45 min come indica l’ufficio del turismo. Una bella uscita breve per una giornata calda, la mattina presto.',
      terrainType: 'Sentiero lungo il torrente con diversi guadi',
      shadeDesc: 'La pagina non dice nulla sull’ombra; il sentiero segue una valle boscosa con il torrente.',
      terrainDesc: 'Un breve sentiero risale la valle della Vauloube, attraversando più volte il torrente, fino al Gour Bachin: una cascata alta circa sei metri che cade da un banco di porfido in una profonda conca verde. La roccia sporge, così puoi girare tutto intorno passando dietro l’acqua.',
      waterDesc: 'Il sentiero segue la Vauloube e la attraversa più volte, ma la pagina non indica punti d’acqua potabile: porta acqua e una ciotola per il cane.',
      dogNotes: 'La partenza è vicino alla D47: tieni il cane vicino al parcheggio. Quasi tutti i cani si divertono ai guadi; attenzione alle pietre scivolose.',
      startLabel: 'Il ponte sulla D47 all’uscita di Bagnols-en-Forêt, parcheggio sterrato sulla Route du Muy, la partenza ufficiale',
      start: 'Parti dal ponte sulla D47 all’uscita del paese di Bagnols-en-Forêt, accanto al parcheggio sterrato sulla Route du Muy, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio prendi il sentiero indicato da un grande cartello e seguilo sempre dritto su per la valle della Vauloube. Il sentiero attraversa il torrente più volte; mantieni ogni volta la stessa direzione. Alla cascata del Gour Bachin, dove la Vauloube fa un salto di circa sei metri in una pozza verde e puoi girare dietro l’acqua sotto la roccia, torna indietro per la stessa strada fino al parcheggio.',
      switches: 'Dal parcheggio sul sentiero al grande cartello; dritto su lungo la Vauloube, guadandola più volte; dietrofront alla cascata; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        'Il sentiero attraversa più volte il torrente Vauloube: aspettati pietre bagnate e zampe bagnate',
        HEAT_SHADED[1]
      ]
    }
  },

  // ───────────────────────── La Forêt Royale, Saint-Paul-en-Forêt (lollipop)
  {
    id: 'provence-foret-royale-saint-paul-en-foret',
    key: 'promenade-la-foret-royale-saint-paul-en-foret',
    name: 'Forêt Royale and the Fontcounille valley from the D55 near Saint-Paul-en-Forêt',
    slug: 'foret-royale-and-the-fontcounille-valley-from-the-d55-near-saint-paul-en-foret',
    itName: 'Forêt Royale e vallone di Fontcounille dalla D55 presso Saint-Paul-en-Forêt',
    gloss: 'a loop on forest tracks from the D55 near Saint-Paul-en-Forêt through the Forêt Royale, up the Fontcounille valley and over a col above the Lac de Méaulx',
    pageName: 'Promenade : La Forêt Royale – Saint-Paul-en-Forêt',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/promenade-la-foret-royale-saint-paul-en-foret/',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : D55, à 3 km de Saint-Paul-en-Forêt · Boucle · Distance : 8 km · Dénivelé : +243 m · Durée : 02h30 · Difficulté : Moyen',
    area: 'D55 – piste de la Forêt Royale – vallon de Fontcounille – Hubac de Castel-Diaou (Saint-Paul-en-Forêt)',
    km1: 8,
    distance: 8,
    elevation: 133,
    hours: '2.25',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop on forest tracks from the parking on the DFCI 535 track off the D55, about 3 km from Saint-Paul-en-Forêt; the stem out to the Fontcounille marker is walked both ways, as the page says. The page gives 8 km, 243 m and 2 h 30, Moyen; measured on the board’s GPX 7.97 km and 133 m: the climb is off by more than 40%, so the measured figures are used (8.0 km, 133 m, 2:15 DIN time; the page gives 8 km). Commune: Saint-Paul-en-Forêt (Var). Roads, as the page gives them: the D55 only to reach the start; the walk is on wide forest tracks (G521 “Forêt Royale” and the Fontcounille and Castel-Diaou tracks), passing a first house in the Fontcounille valley and a forest house. A walk in the pine and oak forest (high point 322 m) with a view down onto the Lac de Méaulx; not a village stroll. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The parking on the DFCI 535 track off the D55, about 3 km from Saint-Paul-en-Forêt, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Saint-Paul-en-Forêt take the D55 towards Draguignan for about 3 km; just after the stone bridge turn left onto the dirt track “DFCI 535” and park there, the page’s start.',
      sequence: 'From the parking, carry on along the “Forêt Royale” track G521 past the barrier as far as a junction of three tracks. There, leave the Lac de Méaulx track on your right and keep straight on across the ford of the Endre. At the SPF water tank, leave the Souliès track on the left and take the wide track on the right (arrow for the viewpoint). At the next junction ignore the “Ubac d’Agay” track on the left and keep straight on to the Fontcounille marker. Keep straight on along the track up the Fontcounille valley to a first house. There, turn right onto the wide track along the valley of the Hubac de Castel-Diaou to a junction with a water tank. Turn right on the track and over a col, leaving the forest house on your right; from here there is a view straight down onto the Lac de Méaulx. Follow the track down into the Fontcounille valley back to the marker you passed on the way out, then go back the same way to the parking.',
      switches: 'Along track G521 past the barrier to the three-track junction; straight on (Méaulx track right) across the Endre ford; right at the SPF water tank (Souliès track left); straight past the Ubac d’Agay track to the Fontcounille marker; straight up the Fontcounille valley to the first house; right along the Hubac de Castel-Diaou valley to the water tank; right over the col past the forest house, view of the Lac de Méaulx; down to the Fontcounille marker; back the same way.'
    },
    routeNumbers: 'From the parking off the D55, follow forest track G521 “Forêt Royale” past the barrier and across the Endre to the Fontcounille marker, then round by the Fontcounille and Castel-Diaou tracks over the col and back down the same way, as the tourist office describes it.',
    shapeNote: 'A loop on forest tracks with a stem walked both ways, from the D55 through the Forêt Royale to the Fontcounille valley and over a col above the Lac de Méaulx, as the board publishes it (8 km; measured 133 m of climb, 2:15 h).',
    elevationText: 'Official 8 km loop, 243 m of climb, 2 h 30, Moyen, between 194 m and 322 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 8.0 km and 133 m of climb, used here with the 2:15 h DIN time. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the view from the col by the forest house down onto the Lac de Méaulx among the pines and oaks',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT_SHADED[0],
      HUNT[0]
    ],
    terrainType: 'Wide forest tracks',
    shadeDesc: 'The page describes the whole walk as wooded with pines and oaks; the wide tracks leave some stretches in the sun.',
    terrainDesc: 'Wide forest tracks through a forest of pines and oaks, across the Endre and up the quiet Fontcounille valley. The loop crosses a col by a forest house with a view straight down onto the Lac de Méaulx, then drops back into the valley.',
    waterDesc: 'The walk crosses the Endre at a ford near the start; the page gives no drinking water point. Bring water and a bowl for your dog.',
    dogNotes: 'The tracks are wide and easy for dogs; keep yours close where the walk passes the house in the Fontcounille valley and the forest house.',
    tips: 'Park on the DFCI 535 track just after the stone bridge on the D55, about 3 km from Saint-Paul-en-Forêt: 8 km with 133 m of climb measured, about 2:15 h (the page gives 243 m and 2 h 30), Moyen. Spring and autumn suit it best.',
    desc: 'A loop on wide forest tracks from the D55 near Saint-Paul-en-Forêt through pine and oak woods and up the Fontcounille valley, over a col above the Lac de Méaulx: 8 km, 2:15 h measured on Estérel Côte d’Azur’s line.',
    sources: [
      EC_SRC('Promenade : La Forêt Royale – Saint-Paul-en-Forêt')
    ],
    links: EC_LINKS('Promenade : La Forêt Royale – Saint-Paul-en-Forêt', 'https://circuits.esterel-cotedazur.com/itineraire/promenade-la-foret-royale-saint-paul-en-foret/', null),
    line: { guidefile: 'provence-12/promenade-la-foret-royale-saint-paul-en-foret.gpx', km: 7.97, ascent: 133, time: '2:15' },
    it: {
      gloss: 'un anello su piste forestali dalla D55 presso Saint-Paul-en-Forêt attraverso la Forêt Royale, su per il vallone di Fontcounille e oltre un colle sopra il Lac de Méaulx',
      desc: 'Un anello su larghe piste forestali dalla D55 presso Saint-Paul-en-Forêt tra pini e querce e su per il vallone di Fontcounille, oltre un colle sopra il Lac de Méaulx: 8 km, 2:15 h misurate sulla traccia di Estérel Côte d’Azur.',
      tips: 'Parcheggia sulla pista DFCI 535 subito dopo il ponte in pietra sulla D55, a circa 3 km da Saint-Paul-en-Forêt: 8 km con 133 m di dislivello misurati, circa 2:15 h (la pagina indica 243 m e 2 h 30), Moyen. Primavera e autunno sono le stagioni migliori.',
      terrainType: 'Larghe piste forestali',
      shadeDesc: 'La pagina descrive tutto il percorso come boscoso, con pini e querce; le piste larghe lasciano alcuni tratti al sole.',
      terrainDesc: 'Larghe piste forestali in un bosco di pini e querce, oltre l’Endre e su per il tranquillo vallone di Fontcounille. L’anello passa un colle vicino a una casa forestale con vista a picco sul Lac de Méaulx, poi ridiscende nel vallone.',
      waterDesc: 'Vicino alla partenza il percorso guada l’Endre; la pagina non indica punti d’acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Le piste sono larghe e comode per i cani; tieni il tuo vicino dove il percorso passa accanto alla casa nel vallone di Fontcounille e alla casa forestale.',
      startLabel: 'Il parcheggio sulla pista DFCI 535 lungo la D55, a circa 3 km da Saint-Paul-en-Forêt, la partenza ufficiale',
      start: 'Da Saint-Paul-en-Forêt prendi la D55 verso Draguignan per circa 3 km; subito dopo il ponte in pietra gira a sinistra sulla pista sterrata “DFCI 535” e parcheggia lì, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio prosegui sulla pista “Forêt Royale” G521 oltre la sbarra fino a un incrocio di tre piste. Lì lascia a destra la pista del Lac de Méaulx e vai dritto guadando l’Endre. Alla cisterna SPF lascia a sinistra la pista di Souliès e prendi la pista larga a destra (freccia per il punto panoramico). Al bivio successivo ignora la pista “Ubac d’Agay” a sinistra e prosegui dritto fino al cippo di Fontcounille. Continua dritto sulla pista su per il vallone di Fontcounille fino a una prima casa. Lì gira a destra sulla pista larga che costeggia il vallone dell’Hubac de Castel-Diaou fino a un incrocio con una cisterna. Gira a destra sulla pista e supera un colle, lasciando la casa forestale sulla destra; da qui la vista cade a picco sul Lac de Méaulx. Segui la pista in discesa nel vallone di Fontcounille fino al cippo già incontrato all’andata, poi torna al parcheggio per la stessa strada.',
      switches: 'Sulla pista G521 oltre la sbarra fino all’incrocio di tre piste; dritto (pista di Méaulx a destra) guadando l’Endre; a destra alla cisterna SPF (pista di Souliès a sinistra); dritto oltre la pista Ubac d’Agay fino al cippo di Fontcounille; dritto su per il vallone fino alla prima casa; a destra lungo il vallone dell’Hubac de Castel-Diaou fino alla cisterna; a destra oltre il colle accanto alla casa forestale, vista sul Lac de Méaulx; giù fino al cippo di Fontcounille; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT_SHADED[1],
        HUNT[1]
      ]
    }
  },

  // ───────────────────────── La Pierre du Coucou, Bagnols-en-Forêt (loop)
  {
    id: 'provence-pierre-du-coucou-bagnols-en-foret',
    key: 'promenade-la-pierre-du-coucou-bagnols-en-foret',
    name: 'Pierre du Coucou and the Oppidum de la Forteresse loop from Bagnols-en-Forêt',
    slug: 'pierre-du-coucou-and-the-oppidum-de-la-forteresse-loop-from-bagnols-en-foret',
    itName: 'Anello della Pierre du Coucou e dell’Oppidum de la Forteresse da Bagnols-en-Forêt',
    gloss: 'a loop from the cemetery of Bagnols-en-Forêt up to the Col de la Pierre du Coucou, past an old millstone quarry to the Celtic hill fort of the Forteresse and back',
    pageName: 'Promenade  La Pierre du Coucou – Bagnols-en-Forêt',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/promenade-la-pierre-du-coucou-bagnols-en-foret/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking du cimetière de Bagnols-en-Forêt · Boucle · Distance : 6,5 km · Dénivelé : +150 m · Durée : 02h30 · Difficulté : Moyen',
    area: 'Parking du cimetière – piste du Petit Roc – Col de la Pierre du Coucou – meulière – Oppidum de la Forteresse (Bagnols-en-Forêt)',
    km1: 6.5,
    distance: 6.5,
    elevation: 150,
    hours: '2.5',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop from the cemetery car park of Bagnols-en-Forêt, with a short spur to the oppidum walked both ways as the page says. The page gives 6.5 km, 150 m and 2 h 30, Moyen; measured on the board’s GPX 6.34 km and 177 m, within the tolerances, so the page’s figures are used. The page gives no coordinates for the start: the start point is taken from the first point of the board’s GPX (43.5301, 6.6911). Commune: Bagnols-en-Forêt (Var). Roads, as the page gives them: the Petit Roc track, paths, then about 400 m on the tarmac Bayonne track before a gated path back to the car park; no D-road. A hill walk in the forest (high point 413 m) past a millstone quarry with unfinished millstones still in the rock to the remains of a Celtic fortified settlement, with views of the Mont Vinaigre, the Rocher de Roquebrune and Fréjus; not a village stroll. The page warns of a steep climb to the quarry and a few rocky passages. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The cemetery car park of Bagnols-en-Forêt, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the cemetery car park in Bagnols-en-Forêt, the page’s start.',
      sequence: 'From the car park, turn left onto the Petit Roc track. At the fork with a signpost, bear right. At the Col de la Pierre du Coucou, take the path on the right and follow it up a steep climb to the old millstone quarry, where unfinished millstones are still attached to the rock. Carry on to the junction for the Oppidum de la Forteresse and turn right up to the oppidum, the remains of a fortified Celtic settlement with a wide view. Come back down the same way to the junction and turn right, following the path to the next junction, signposted “Retour Aire Parking”. Turn right there towards the car park on a path going down to the Bayonne track, which is tarmac, and follow it for about 400 m. Before the first house, turn right onto the path with a barrier, which leads you back to the car park.',
      switches: 'Left on the Petit Roc track; right at the signposted fork; right at the Col de la Pierre du Coucou, steeply up to the millstone quarry; right at the junction up to the oppidum and back; right along the path to the “Retour Aire Parking” sign; right down to the Bayonne track, about 400 m on tarmac; right before the first house on the gated path to the car park.'
    },
    routeNumbers: 'From the cemetery car park, follow the Petit Roc track to the Col de la Pierre du Coucou, then the path up past the millstone quarry to the Oppidum de la Forteresse and back down by the “Retour Aire Parking” signs and the Bayonne track, as the tourist office describes it.',
    shapeNote: 'A loop from Bagnols-en-Forêt up to the Col de la Pierre du Coucou, the millstone quarry and the Oppidum de la Forteresse and back by the Bayonne track, as the board publishes it (6.5 km, 150 m of climb, 2:30 h).',
    elevationText: 'Official 6.5 km loop, 150 m of climb, 2 h 30, Moyen, between 261 m and 413 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 6.3 km and 177 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the unfinished millstones still cut into the rock at the old quarry above Bagnols-en-Forêt',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The climb from the Col de la Pierre du Coucou to the millstone quarry is steep, and the page warns of a few rocky passages: take your time and help your dog where needed',
      HEAT[0],
      HUNT[0]
    ],
    terrainType: 'Forest tracks and rocky hill paths',
    shadeDesc: 'The page gives no detail on shade; the walk is in the forest, with open views at the oppidum.',
    terrainDesc: 'A forest track leads to the Col de la Pierre du Coucou, then a steep path climbs past an old millstone quarry, where unfinished millstones are still attached to the rock, to the remains of a Celtic hill fort. From the top there is a wide view over the Mont Vinaigre, the Rocher de Roquebrune, Bagnols-en-Forêt and Fréjus.',
    waterDesc: NO_WATER,
    dogNotes: 'The last part follows the tarmac Bayonne track for about 400 m near houses: keep your dog on a lead there.',
    tips: 'Start at the cemetery car park in Bagnols-en-Forêt: 6.5 km with 150 m of climb, 2 h 30 as the tourist office lists, Moyen. The page reminds walkers to check whether the massifs are open before setting out.',
    desc: 'A loop from Bagnols-en-Forêt up through the forest past an old millstone quarry to a Celtic hill fort with views to Fréjus and the Rocher de Roquebrune: 6.5 km, 2 h 30 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Promenade  La Pierre du Coucou – Bagnols-en-Forêt')
    ],
    links: EC_LINKS('Promenade  La Pierre du Coucou – Bagnols-en-Forêt', 'https://circuits.esterel-cotedazur.com/itineraire/promenade-la-pierre-du-coucou-bagnols-en-foret/', null),
    line: { guidefile: 'provence-12/promenade-la-pierre-du-coucou-bagnols-en-foret.gpx', km: 6.34, ascent: 177, time: '2:30' },
    sideTrips: [{ km: 0.82, note: 'the short there-and-back to the old millstone quarry below the Oppidum de la Forteresse' }, { km: 2.11, note: 'the there-and-back up to the Oppidum de la Forteresse' }],
    it: {
      gloss: 'un anello dal cimitero di Bagnols-en-Forêt fino al Col de la Pierre du Coucou, oltre un’antica cava di macine fino all’oppidum celtico della Forteresse e ritorno',
      desc: 'Un anello da Bagnols-en-Forêt su nel bosco oltre un’antica cava di macine fino a un oppidum celtico con vista su Fréjus e sul Rocher de Roquebrune: 6,5 km, 2 h 30 come indica Estérel Côte d’Azur.',
      tips: 'Parti dal parcheggio del cimitero di Bagnols-en-Forêt: 6,5 km con 150 m di dislivello, 2 h 30 come indica l’ufficio del turismo, Moyen. La pagina ricorda di controllare se i massicci sono aperti prima di partire.',
      terrainType: 'Piste forestali e sentieri rocciosi in collina',
      shadeDesc: 'La pagina non dice nulla sull’ombra; il percorso è nel bosco, con viste aperte all’oppidum.',
      terrainDesc: 'Una pista forestale porta al Col de la Pierre du Coucou, poi un sentiero ripido sale oltre un’antica cava di macine, dove macine incompiute sono ancora attaccate alla roccia, fino ai resti di un oppidum celtico. Dall’alto la vista spazia sul Mont Vinaigre, sul Rocher de Roquebrune, su Bagnols-en-Forêt e su Fréjus.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'L’ultimo tratto segue per circa 400 m la pista asfaltata di Bayonne vicino a delle case: lì tieni il cane al guinzaglio.',
      startLabel: 'Il parcheggio del cimitero di Bagnols-en-Forêt, la partenza ufficiale',
      start: 'Parti dal parcheggio del cimitero di Bagnols-en-Forêt, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio gira a sinistra sulla pista del Petit Roc. Al bivio con il cartello tieni la destra. Al Col de la Pierre du Coucou prendi il sentiero a destra e seguilo su per una salita ripida fino all’antica cava di macine, dove macine incompiute sono ancora attaccate alla roccia. Prosegui fino al bivio per l’Oppidum de la Forteresse e gira a destra fino all’oppidum, i resti di un abitato fortificato celtico con un’ampia vista. Torna giù per la stessa strada fino al bivio e gira a destra, seguendo il sentiero fino al bivio successivo con il cartello “Retour Aire Parking”. Lì gira a destra verso il parcheggio su un sentiero in discesa fino alla pista di Bayonne, asfaltata, e seguila per circa 400 m. Prima della prima casa gira a destra sul sentiero con la sbarra, che ti riporta al parcheggio.',
      switches: 'A sinistra sulla pista del Petit Roc; a destra al bivio con il cartello; a destra al Col de la Pierre du Coucou, in salita ripida fino alla cava di macine; a destra al bivio fino all’oppidum e ritorno; a destra lungo il sentiero fino al cartello “Retour Aire Parking”; a destra giù fino alla pista di Bayonne, circa 400 m su asfalto; a destra prima della prima casa sul sentiero con la sbarra fino al parcheggio.',
      hazards: [
        FIRE['83'][1],
        'La salita dal Col de la Pierre du Coucou alla cava di macine è ripida e la pagina avverte di alcuni passaggi rocciosi: vai con calma e aiuta il cane dove serve',
        HEAT[1],
        HUNT[1]
      ]
    }
  },

  // ───────────────────────── Lac de Méaulx, Saint-Paul-en-Forêt (lollipop)
  {
    id: 'provence-lac-de-meaulx-saint-paul-en-foret',
    key: 'promenade-le-lac-de-meaulx-saint-paul-en-foret',
    name: 'Lac de Méaulx loop from the D55 near Saint-Paul-en-Forêt',
    slug: 'lac-de-meaulx-loop-from-the-d55-near-saint-paul-en-foret',
    itName: 'Anello del Lac de Méaulx dalla D55 presso Saint-Paul-en-Forêt',
    gloss: 'a loop from the D55 near Saint-Paul-en-Forêt round the Lac de Méaulx, over its dam and back up the Endre through the woods',
    pageName: 'Promenade : Le lac de Méaulx – Saint-Paul-en-Forêt',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/promenade-le-lac-de-meaulx-saint-paul-en-foret/',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : D55, à 3 km de Saint-Paul-en-Forêt · Boucle · Distance : 7 km · Dénivelé : +205 m · Durée : 02h30 · Difficulté : Moyen',
    area: 'D55 – piste G535 – Lac de Méaulx – barrage – Endre (Saint-Paul-en-Forêt)',
    km1: 7.3,
    distance: 7.3,
    elevation: 86,
    hours: '2',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop from the parking on the DFCI 535 track off the D55, about 3 km from Saint-Paul-en-Forêt, round the Lac de Méaulx and back along the Endre; the first and last stretch of track is walked both ways. The page gives 7 km, 205 m and 2 h 30, Moyen; measured on the board’s GPX 7.25 km and 86 m: the climb is off by more than 40%, so the measured figures are used (7.3 km, 86 m, 2:00 DIN time; the page gives 7 km). Commune: Saint-Paul-en-Forêt (Var). Roads, as the page gives them: the D55 only to reach the start; the walk is on forest tracks (G521, G535), paths along the lake and the Endre, and across the dam. A lake and river walk in pine and oak woods (high point 219 m); not a village stroll. The page warns of a steep, slippery stony descent below the dam, fords, and advises not to walk it in rain; it says fishing is regulated and swimming is banned in the lake. The page’s optional side trips (picnic area past the dam, a 300 m viewpoint spur) are left out. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The parking on the DFCI 535 track off the D55, about 3 km from Saint-Paul-en-Forêt, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Saint-Paul-en-Forêt take the D55 towards Draguignan for about 3 km; just after the stone bridge turn left onto the dirt track “DFCI 535” and park there, the page’s start.',
      sequence: 'From the parking, carry on along the “Forêt Royale” track G521 past the barrier to a junction of three tracks, and turn right onto track G535 “Lac de Méaulx”. At the second junction keep straight on along the Lac de Méaulx track, leaving the shooting range on your left. At the fork in the Goure valley, ignore the dead end on the left and keep straight on; at the three-way split just after, take the track on the right, going up. Follow it for a while above the lake and through several fords to a big junction with a G535 sign. Turn left there and follow the west shore of the lake to a sharp hairpin bend going up to the right by the outlet tower. A few metres up the hairpin, take the path down on the left (yellow waymarks) to the outlet tower and its footbridge, and below it go onto the dam. Cross the dam and take the climb on the right (signpost). After a few metres you reach a fork: go right, down the stony path, which is steep and slippery, above the Endre into the valley opposite the ford. Cross the ford below the dam’s spillway, take the path opposite and go up the Endre to the right (signpost “Draille du Berger”) to a fork; keep straight on along the path up the Endre through the woods to a junction with a wooden information board by a ford on your right. Cross the stream and go straight on to a wide track. Turn left on it and keep straight on until you pass a water tank on your right. By the tank, take the path on the left, which crosses the stream again on a concrete footbridge. At the junction, keep straight on along the track you came out on, back to the parking.',
      switches: 'Along G521 past the barrier to the three-track junction; right on G535 “Lac de Méaulx”; straight on past the shooting range; straight on in the Goure valley, then right and up at the split; above the lake through the fords to the G535 junction; left along the west shore to the hairpin by the outlet tower; left down (yellow) to the footbridge and the dam; across the dam, right up at the signpost; right down the steep stony path to the ford; across, up the Endre (“Draille du Berger”), straight on through the woods to the ford with the information board; across to the wide track, left past the water tank; left over the concrete footbridge; straight on along the outward track to the parking.'
    },
    routeNumbers: 'From the parking off the D55, follow forest track G521 to the junction and then G535 “Lac de Méaulx” above the lake, left along the west shore to the dam (yellow waymarks down to the outlet tower), then back up the Endre by the “Draille du Berger” path to the outward track, as the tourist office describes it.',
    shapeNote: 'A loop from the D55 round the Lac de Méaulx, over its dam and back up the Endre, with the first stretch of track walked both ways, as the board publishes it (7 km; measured 86 m of climb, 2:00 h).',
    elevationText: 'Official 7 km loop, 205 m of climb, 2 h 30, Moyen, between 191 m and 219 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 7.3 km and 86 m of climb, used here with the 2:00 h DIN time. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the Lac de Méaulx among the pines and oaks, seen from the track above the west shore or from the dam',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'Below the dam a stony path drops steeply and is slippery, and the walk crosses several fords: the page advises against it in rain',
      HEAT_SHADED[0],
      HUNT[0]
    ],
    terrainType: 'Forest tracks, lakeside and riverside paths with fords',
    shadeDesc: 'The page describes the area as wooded with pines and oaks; the path along the Endre runs under the trees.',
    terrainDesc: 'Forest tracks lead through pine and oak woods to the Lac de Méaulx and along its west shore to the dam, which you cross by the outlet tower. A steep stony path then drops to a ford on the Endre, and a woodland path follows the river back up to the outward track.',
    waterDesc: 'The walk follows the lake and the Endre and crosses several fords; the page gives no drinking water point. Bring water and a bowl for your dog.',
    dogNotes: 'The page says swimming is banned in the lake: keep your dog out of the water there. Help your dog on the steep stony descent below the dam.',
    tips: 'Park on the DFCI 535 track just after the stone bridge on the D55, about 3 km from Saint-Paul-en-Forêt: 7.3 km with 86 m of climb measured, about 2 h (the page gives 7 km, 205 m and 2 h 30), Moyen. Don’t go after rain: the fords and the stony descents become difficult.',
    desc: 'A loop on forest tracks and woodland paths from the D55 near Saint-Paul-en-Forêt round the Lac de Méaulx, over its dam and back up the Endre: 7.3 km, 2 h measured on Estérel Côte d’Azur’s line.',
    sources: [
      EC_SRC('Promenade : Le lac de Méaulx – Saint-Paul-en-Forêt')
    ],
    links: EC_LINKS('Promenade : Le lac de Méaulx – Saint-Paul-en-Forêt', 'https://circuits.esterel-cotedazur.com/itineraire/promenade-le-lac-de-meaulx-saint-paul-en-foret/', null),
    line: { guidefile: 'provence-12/promenade-le-lac-de-meaulx-saint-paul-en-foret.gpx', km: 7.25, ascent: 86, time: '2:00' },
    it: {
      gloss: 'un anello dalla D55 presso Saint-Paul-en-Forêt attorno al Lac de Méaulx, sopra la sua diga e ritorno risalendo l’Endre nel bosco',
      desc: 'Un anello su piste forestali e sentieri nel bosco dalla D55 presso Saint-Paul-en-Forêt attorno al Lac de Méaulx, sopra la diga e ritorno risalendo l’Endre: 7,3 km, 2 h misurate sulla traccia di Estérel Côte d’Azur.',
      tips: 'Parcheggia sulla pista DFCI 535 subito dopo il ponte in pietra sulla D55, a circa 3 km da Saint-Paul-en-Forêt: 7,3 km con 86 m di dislivello misurati, circa 2 h (la pagina indica 7 km, 205 m e 2 h 30), Moyen. Non andarci dopo la pioggia: i guadi e le discese sassose diventano difficili.',
      terrainType: 'Piste forestali, sentieri lungo il lago e il fiume con guadi',
      shadeDesc: 'La pagina descrive la zona come boscosa, con pini e querce; il sentiero lungo l’Endre corre sotto gli alberi.',
      terrainDesc: 'Piste forestali attraversano un bosco di pini e querce fino al Lac de Méaulx e lungo la sua sponda ovest fino alla diga, che attraversi vicino alla torre di scarico. Un sentiero sassoso scende poi ripido fino a un guado sull’Endre, e un sentiero nel bosco risale il fiume fino alla pista dell’andata.',
      waterDesc: 'Il percorso segue il lago e l’Endre e attraversa diversi guadi; la pagina non indica punti d’acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'La pagina dice che nel lago è vietato fare il bagno: lì tieni il cane fuori dall’acqua. Aiuta il cane sulla discesa ripida e sassosa sotto la diga.',
      startLabel: 'Il parcheggio sulla pista DFCI 535 lungo la D55, a circa 3 km da Saint-Paul-en-Forêt, la partenza ufficiale',
      start: 'Da Saint-Paul-en-Forêt prendi la D55 verso Draguignan per circa 3 km; subito dopo il ponte in pietra gira a sinistra sulla pista sterrata “DFCI 535” e parcheggia lì, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio prosegui sulla pista “Forêt Royale” G521 oltre la sbarra fino a un incrocio di tre piste e gira a destra sulla pista G535 “Lac de Méaulx”. Al secondo incrocio prosegui dritto sulla pista del Lac de Méaulx, lasciando il poligono di tiro a sinistra. Al bivio nel vallone della Goure ignora la strada senza uscita a sinistra e prosegui dritto; alla biforcazione subito dopo prendi la pista a destra, in salita. Seguila per un tratto sopra il lago e attraverso diversi guadi fino a un grande incrocio con un cartello G535. Lì gira a sinistra e segui la sponda ovest del lago fino a un tornante stretto in salita verso destra, vicino alla torre di scarico. Pochi metri dopo il tornante prendi il sentiero in discesa a sinistra (segni gialli) fino alla torre di scarico e alla sua passerella, e più in basso sali sulla diga. Attraversa la diga e prendi la salita a destra (cartello). Dopo pochi metri arrivi a un bivio: vai a destra giù per il sentiero sassoso, ripido e scivoloso, sopra l’Endre fino al vallone di fronte al guado. Attraversa il guado sotto lo sfioratore della diga, prendi il sentiero di fronte e risali l’Endre verso destra (palina “Draille du Berger”) fino a un bivio; prosegui dritto sul sentiero che risale l’Endre nel bosco fino a un incrocio con un pannello informativo in legno vicino a un guado sulla destra. Attraversa il ruscello e vai dritto fino a una pista larga. Prendila a sinistra e prosegui dritto finché passi una cisterna sulla destra. Alla cisterna prendi il sentiero a sinistra, che riattraversa il ruscello su una passerella di cemento. All’incrocio prosegui dritto sulla pista dell’andata fino al parcheggio.',
      switches: 'Sulla G521 oltre la sbarra fino all’incrocio di tre piste; a destra sulla G535 “Lac de Méaulx”; dritto oltre il poligono di tiro; dritto nel vallone della Goure, poi a destra in salita alla biforcazione; sopra il lago attraverso i guadi fino all’incrocio G535; a sinistra lungo la sponda ovest fino al tornante della torre di scarico; a sinistra giù (giallo) fino alla passerella e alla diga; oltre la diga, a destra in salita al cartello; a destra giù per il sentiero sassoso ripido fino al guado; oltre, su lungo l’Endre (“Draille du Berger”), dritto nel bosco fino al guado con il pannello; oltre fino alla pista larga, a sinistra oltre la cisterna; a sinistra sulla passerella di cemento; dritto sulla pista dell’andata fino al parcheggio.',
      hazards: [
        FIRE['83'][1],
        'Sotto la diga un sentiero sassoso scende ripido ed è scivoloso, e il percorso attraversa diversi guadi: la pagina lo sconsiglia con la pioggia',
        HEAT_SHADED[1],
        HUNT[1]
      ]
    }
  },

  // ───────────────────────── Lac du Rioutard, Saint-Paul-en-Forêt (lollipop)
  {
    id: 'provence-lac-du-rioutard-saint-paul-en-foret',
    key: 'promenade-le-lac-du-rioutard-saint-paul-en-foret',
    name: 'Lac du Rioutard from the Chemin de la Tyre, Saint-Paul-en-Forêt',
    slug: 'lac-du-rioutard-from-the-chemin-de-la-tyre-saint-paul-en-foret',
    itName: 'Lac du Rioutard dal Chemin de la Tyre, Saint-Paul-en-Forêt',
    gloss: 'a short walk from the Chemin de la Tyre below Saint-Paul-en-Forêt down to the Lac du Rioutard and round it on a botanical trail',
    pageName: 'Promenade : Le Lac du Rioutard – Saint-Paul-en-Forêt',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/promenade-le-lac-du-rioutard-saint-paul-en-foret/',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Parking en terre, chemin de la Tyre · Boucle · Distance : 3 km · Dénivelé : +92 m · Durée : 01h30',
    area: 'Chemin de la Tyre – Lac du Rioutard – sentier botanique (Saint-Paul-en-Forêt)',
    km1: 2.8,
    distance: 2.8,
    elevation: 36,
    hours: '0.75',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): from the dirt car park on the Chemin de la Tyre down a track to the Lac du Rioutard, round the lake on the arrowed botanical trail and back up the same way, as the page says. The page gives 3 km, 92 m and 1 h 30, no level; measured on the board’s GPX 2.78 km and 36 m: the climb is off by more than 40%, so the measured figures are used (2.8 km, 36 m, 0:45 DIN time; the page gives 3 km and 1 h 30). Commune: Saint-Paul-en-Forêt (Var). Roads, as the page gives them: the D4 and the Vigne de Maure road only to reach the start; the walk itself is on a track and the lakeside path. A short lake walk in pine and oak woods (high point 307 m) with a picnic table by the water; not a village stroll. The page says fishing is regulated and swimming is banned in the lake. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The dirt car park on the Chemin de la Tyre (Saint-Paul-en-Forêt), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Saint-Paul-en-Forêt take the D4 towards Bagnols; at the edge of the village turn right down the “Vigne de Maure” road and follow it to the Chemin de la Tyre, where you turn right to the dirt car park, the page’s start.',
      sequence: 'From the car park, go to the information panel at the start of the track and follow the track downhill to the lake, at the spillway. From the lakeside, cross the spillway and walk all the way round the lake on the arrowed botanical trail. Then go back up to the car park the way you came.',
      switches: 'From the car park to the panel; down the track to the spillway; across it and round the lake on the botanical trail; back up the same track.'
    },
    routeNumbers: 'From the car park on the Chemin de la Tyre, follow the track down from the information panel to the spillway, then the arrowed botanical trail round the Lac du Rioutard and back up the same track, as the tourist office describes it.',
    shapeNote: 'A short walk down to the Lac du Rioutard, round the lake and back up the same track, as the board publishes it (3 km on the page, 2.8 km measured; measured 36 m of climb, 0:45 h).',
    elevationText: 'Official 3 km, 92 m of climb, 1 h 30, between 257 m and 307 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 2.8 km and 36 m of climb, used here with the 0:45 h DIN time. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the Lac du Rioutard among the pines and oaks, seen from the botanical trail by the spillway',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT_SHADED[0],
      HUNT[0]
    ],
    terrainType: 'Forest track and lakeside path',
    shadeDesc: 'The page describes the area as wooded with pines and oaks.',
    terrainDesc: 'A track goes down through pine and oak woods to the Lac du Rioutard. An arrowed botanical trail goes all the way round the lake, with a picnic table by the water.',
    waterDesc: 'The walk goes round a lake, but the page gives no drinking water point: bring water and a bowl for your dog.',
    dogNotes: 'The page says swimming is banned in the lake: keep your dog out of the water.',
    tips: 'Park on the Chemin de la Tyre below Saint-Paul-en-Forêt: 2.8 km with 36 m of climb measured, about 45 min walking (the page gives 3 km, 92 m and 1 h 30). There is a picnic table by the lake.',
    desc: 'A short walk from below Saint-Paul-en-Forêt down through the woods to the Lac du Rioutard and round it on a botanical trail: 2.8 km, 45 min measured on Estérel Côte d’Azur’s line.',
    sources: [
      EC_SRC('Promenade : Le Lac du Rioutard – Saint-Paul-en-Forêt')
    ],
    links: EC_LINKS('Promenade : Le Lac du Rioutard – Saint-Paul-en-Forêt', 'https://circuits.esterel-cotedazur.com/itineraire/promenade-le-lac-du-rioutard-saint-paul-en-foret/', null),
    line: { guidefile: 'provence-12/promenade-le-lac-du-rioutard-saint-paul-en-foret.gpx', km: 2.78, ascent: 36, time: '0:45' },
    it: {
      gloss: 'una breve passeggiata dal Chemin de la Tyre sotto Saint-Paul-en-Forêt fino al Lac du Rioutard e attorno al lago su un sentiero botanico',
      desc: 'Una breve passeggiata da sotto Saint-Paul-en-Forêt giù nel bosco fino al Lac du Rioutard e attorno al lago su un sentiero botanico: 2,8 km, 45 min misurati sulla traccia di Estérel Côte d’Azur.',
      tips: 'Parcheggia sul Chemin de la Tyre sotto Saint-Paul-en-Forêt: 2,8 km con 36 m di dislivello misurati, circa 45 min di cammino (la pagina indica 3 km, 92 m e 1 h 30). C’è un tavolo da picnic in riva al lago.',
      terrainType: 'Pista forestale e sentiero in riva al lago',
      shadeDesc: 'La pagina descrive la zona come boscosa, con pini e querce.',
      terrainDesc: 'Una pista scende in un bosco di pini e querce fino al Lac du Rioutard. Un sentiero botanico con frecce fa tutto il giro del lago, con un tavolo da picnic in riva all’acqua.',
      waterDesc: 'Il percorso gira attorno a un lago, ma la pagina non indica punti d’acqua potabile: porta acqua e una ciotola per il cane.',
      dogNotes: 'La pagina dice che nel lago è vietato fare il bagno: tieni il cane fuori dall’acqua.',
      startLabel: 'Il parcheggio sterrato sul Chemin de la Tyre (Saint-Paul-en-Forêt), la partenza ufficiale',
      start: 'Da Saint-Paul-en-Forêt prendi la D4 verso Bagnols; all’uscita del paese gira a destra in discesa sulla strada “Vigne de Maure” e seguila fino al Chemin de la Tyre, dove giri a destra fino al parcheggio sterrato, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio vai al pannello informativo all’inizio della pista e segui la pista in discesa fino al lago, allo sfioratore. Dalla riva attraversa lo sfioratore e fai tutto il giro del lago sul sentiero botanico con le frecce. Poi risali al parcheggio per la strada dell’andata.',
      switches: 'Dal parcheggio al pannello; giù per la pista fino allo sfioratore; oltre e attorno al lago sul sentiero botanico; su per la stessa pista.',
      hazards: [
        FIRE['83'][1],
        HEAT_SHADED[1],
        HUNT[1]
      ]
    }
  },

  // ───────────────────────── Pont des Tuves, Montauroux (loop)
  {
    id: 'provence-pont-des-tuves-montauroux',
    key: 'promenade-le-pont-des-tuves-montauroux',
    name: 'Pont des Tuves loop from the Montauroux stadium',
    slug: 'pont-des-tuves-loop-from-the-montauroux-stadium',
    itName: 'Anello del Pont des Tuves dallo stadio di Montauroux',
    gloss: 'a loop from the stadium of Montauroux down through the woods to the Pont des Tuves and its tufa waterfall and back up a wooded valley',
    pageName: 'Promenade : Le pont des Tuves – Montauroux',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/promenade-le-pont-des-tuves-montauroux/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Parking du stade de Montauroux · Boucle · Distance : 6 km · Dénivelé : +250 m · Durée : 02h30 · Difficulté : Moyen',
    area: 'Stade du Défens – citerne – Pont des Tuves – cascade de tuf (Montauroux)',
    km1: 5.7,
    distance: 5.7,
    elevation: 250,
    hours: '2.5',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop from the car park of the Défens stadium in Montauroux down to the Pont des Tuves and back. The page gives 6 km, 250 m and 2 h 30, Moyen; measured on the board’s GPX 5.74 km and 225 m, within the tolerances, so the page’s climb and time are used with the measured km (the page gives 6 km). Commune: Montauroux (Var). Roads, as the page gives them: the start is at the end of the stadium road (chemin du stade), from where a wide track continues; the end comes back by a track onto the stadium road; the rest is paths and wide tracks, no D-road. A valley walk in the woods (high point 391 m) down to an old bridge, a tufa waterfall and caves, with remains of old mills along the river; not a village stroll. The page warns of a steep, stony descent and climb and of slippery ground near the waterfall and the banks after rain. The page’s optional 750 m side trip from the water tank is left out. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The car park of the Montauroux stadium (stade du Défens), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From the village of Montauroux follow the signs for the Défens municipal stadium along the chemin du stade and park by the stadium at the end of the road, the page’s start.',
      sequence: 'From the stadium, head for the wide track that carries on from the road and follow it to the water tank. At the junction by the tank, take the path on the right and go down it through the woods; it is fairly steep and stony, and comes out on a wide track at a flat area. There, take the path going down on the left (signpost) and follow the signs to the Pont des Tuves. Cross the bridge to see the waterfall on the other bank. Cross back over the bridge and climb back to the flat area (200 m), then take the wide track straight on. Follow it straight on to a junction with a signpost “Parking Stade”: the sign is on the right of the track after the huts and hard to see. Turn right onto the path that climbs along a wooded valley. At the next signpost take the path on the right towards “Parking stade”. The path comes out on a track, which in turn comes out on the stadium road.',
      switches: 'Along the wide track from the stadium road to the water tank; right on the steep stony path down through the woods to the flat area; left down (signpost) to the Pont des Tuves; across to the waterfall and back; up to the flat area, then straight on along the wide track; right at the “Parking Stade” sign after the huts, up the wooded valley; right at the next signpost; track back to the stadium road.'
    },
    routeNumbers: 'From the stadium car park, follow the wide track to the water tank, then the path down to the signposted Pont des Tuves, and back up by the wide track and the “Parking Stade” signs through a wooded valley, as the tourist office describes it.',
    shapeNote: 'A loop from the Montauroux stadium down to the Pont des Tuves and its waterfall and back up a wooded valley, as the board publishes it (6 km on the page, 5.7 km measured; 250 m of climb, 2:30 h).',
    elevationText: 'Official 6 km loop, 250 m of climb, 2 h 30, Moyen, between 173 m and 391 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 5.7 km and 225 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the old stone Pont des Tuves over the river with the tufa waterfall on the far bank',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The descent to the river and the climb back are steep and stony, and the ground near the waterfall and the banks is slippery after rain or a storm',
      HEAT_SHADED[0],
      HUNT[0]
    ],
    terrainType: 'Woodland paths and wide tracks to a river gorge',
    shadeDesc: 'The page describes the paths as running through woods; the wide tracks are more open.',
    terrainDesc: 'A wide track and then a steep, stony path lead down through the woods to the river, where the old Pont des Tuves crosses to a waterfall of tufa and small caves. Along the river are remains of old mills. The way back follows a wide track and a path up a wooded valley.',
    waterDesc: 'The walk goes down to the river and the waterfall, but the page gives no drinking water point: bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog close on the bridge and near the waterfall, where the banks can be slippery.',
    tips: 'Start at the Défens stadium car park in Montauroux: 5.7 km (the page gives 6 km) with 250 m of climb, 2 h 30 as the tourist office lists, Moyen. Look out for the small “Parking Stade” sign on the right of the track after the huts on the way back.',
    desc: 'A loop from the Montauroux stadium down through the woods to the old Pont des Tuves and its tufa waterfall, and back up a wooded valley: 5.7 km, 2 h 30 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Promenade : Le pont des Tuves – Montauroux')
    ],
    links: EC_LINKS('Promenade : Le pont des Tuves – Montauroux', 'https://circuits.esterel-cotedazur.com/itineraire/promenade-le-pont-des-tuves-montauroux/', null),
    line: { guidefile: 'provence-12/promenade-le-pont-des-tuves-montauroux.gpx', km: 5.74, ascent: 225, time: '2:30' },
    sideTrips: [{ km: 2.05, note: 'across the Pont des Tuves to the waterfall and back' }],
    it: {
      gloss: 'un anello dallo stadio di Montauroux giù nel bosco fino al Pont des Tuves e alla sua cascata di tufo e ritorno su per un vallone boscoso',
      desc: 'Un anello dallo stadio di Montauroux giù nel bosco fino al vecchio Pont des Tuves e alla sua cascata di tufo, e ritorno su per un vallone boscoso: 5,7 km, 2 h 30 come indica Estérel Côte d’Azur.',
      tips: 'Parti dal parcheggio dello stadio del Défens a Montauroux: 5,7 km (la pagina indica 6 km) con 250 m di dislivello, 2 h 30 come indica l’ufficio del turismo, Moyen. Al ritorno cerca il piccolo cartello “Parking Stade” a destra della pista dopo i capanni.',
      terrainType: 'Sentieri nel bosco e piste larghe fino a una gola fluviale',
      shadeDesc: 'La pagina descrive i sentieri come immersi nel bosco; le piste larghe sono più aperte.',
      terrainDesc: 'Una pista larga e poi un sentiero ripido e sassoso scendono nel bosco fino al fiume, dove il vecchio Pont des Tuves porta a una cascata di tufo e a piccole grotte. Lungo il fiume ci sono i resti di vecchi mulini. Il ritorno segue una pista larga e un sentiero su per un vallone boscoso.',
      waterDesc: 'Il percorso scende al fiume e alla cascata, ma la pagina non indica punti d’acqua potabile: porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane vicino sul ponte e accanto alla cascata, dove le rive possono essere scivolose.',
      startLabel: 'Il parcheggio dello stadio di Montauroux (stade du Défens), la partenza ufficiale',
      start: 'Dal paese di Montauroux segui le indicazioni per lo stadio comunale del Défens lungo il chemin du stade e parcheggia vicino allo stadio in fondo alla strada, la partenza indicata dalla pagina.',
      sequence: 'Dallo stadio dirigiti verso la pista larga che prosegue la strada e seguila fino alla cisterna. All’incrocio della cisterna prendi il sentiero a destra e scendi nel bosco; è piuttosto ripido e sassoso e sbuca su una pista larga in uno spiazzo. Lì prendi il sentiero che scende a sinistra (cartello) e segui le indicazioni per il Pont des Tuves. Attraversa il ponte per vedere la cascata sull’altra riva. Ripassa il ponte e risali allo spiazzo (200 m), poi prendi la pista larga dritto. Seguila sempre dritto fino a un incrocio con il cartello “Parking Stade”: il cartello è sulla destra della pista dopo i capanni e si vede poco. Gira a destra sul sentiero che sale lungo un vallone boscoso. Al cartello successivo prendi il sentiero a destra verso “Parking stade”. Il sentiero sbuca su una pista, che a sua volta sbuca sulla strada dello stadio.',
      switches: 'Sulla pista larga dalla strada dello stadio fino alla cisterna; a destra sul sentiero ripido e sassoso giù nel bosco fino allo spiazzo; a sinistra giù (cartello) fino al Pont des Tuves; oltre il ponte alla cascata e ritorno; su fino allo spiazzo, poi dritto sulla pista larga; a destra al cartello “Parking Stade” dopo i capanni, su per il vallone boscoso; a destra al cartello successivo; pista fino alla strada dello stadio.',
      hazards: [
        FIRE['83'][1],
        'La discesa al fiume e la risalita sono ripide e sassose, e vicino alla cascata e alle rive il terreno è scivoloso dopo la pioggia o un temporale',
        HEAT_SHADED[1],
        HUNT[1]
      ]
    }
  },

  // ───────────────────────── Lac Perrin, Roquebrune-sur-Argens (out-and-back)
  {
    id: 'provence-lac-perrin-roquebrune-sur-argens',
    key: 'randonnee-autour-du-lac-perrin',
    name: 'Lac Perrin and the banks of the Argens from Roquebrune-sur-Argens',
    slug: 'lac-perrin-and-the-banks-of-the-argens-from-roquebrune-sur-argens',
    itName: 'Lac Perrin e rive dell’Argens da Roquebrune-sur-Argens',
    gloss: 'a flat there-and-back walk from the Lac Perrin car park along both shores of the lake to the wooded banks of the Argens',
    pageName: 'Randonnée : Autour du Lac Perrin',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-autour-du-lac-perrin/',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Parking du Lac Perrin · Aller-retour · Distance : 5 km · Dénivelé : +25 m · Durée : 01h15',
    area: 'Parking du Lac Perrin – piste de Palayson – piste Iscle du Content – berges de l’Argens (Roquebrune-sur-Argens)',
    km1: 5.4,
    distance: 5.4,
    elevation: 25,
    hours: '1.25',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a there-and-back walk from the Lac Perrin car park along the lake to the far shore and a wooded area by the Argens, back the same way as the page says; the board’s GPX is drawn out and back. The page gives 5 km, 25 m and 1 h 15, no level; measured on the board’s GPX 5.40 km and 0 m (the walk is flat, between 8 m and 12 m): the km is within tolerance and the climb difference is only 25 m on a flat walk, so the page’s climb and time are used with the measured km (the page gives 5 km). Commune: Roquebrune-sur-Argens (Var). Roads, as the page gives them: the access road from the 4 Chemins roundabout to the car park; on the walk, the Chemin du Lac behind the lake restaurant, then the Palayson and Iscle du Content tracks along the lake. A flat lake and riverside walk with wooded banks and a view of the Rocher de Roquebrune; no hill. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The Lac Perrin car park (Roquebrune-sur-Argens), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From the 4 Chemins roundabout, follow the signs for Roquebrune-sur-Argens and Les Issambres and carry straight on for 1.3 km to the Lac Perrin car park on your right, the page’s start.',
      sequence: 'From the car park, turn right and go behind the lake restaurant along the Chemin du Lac. Keep straight on, bearing slightly left onto the Piste de Palayson along the lake shore; there are several benches at the start with views over the lake. Carry on along the Iscle du Content track to the end of the lake and on along the opposite shore. When you reach a wider wooded area by the Argens, have a look round, then go back the way you came to the car park.',
      switches: 'Right behind the restaurant on the Chemin du Lac; slightly left on the Piste de Palayson along the shore; on along the Iscle du Content track to the end of the lake and the far shore; turn round in the wooded area by the Argens; back the same way.'
    },
    routeNumbers: 'From the Lac Perrin car park, follow the Chemin du Lac and then the Palayson and Iscle du Content tracks along the lake to the wooded banks of the Argens, then back the same way, as the tourist office describes it.',
    shapeNote: 'A flat walk along the Lac Perrin to the wooded banks of the Argens, with a short loop at the far end and the rest walked back the same way, as the board publishes it (5 km on the page, 5.4 km measured; 25 m of climb, 1:15 h).',
    elevationText: 'Official 5 km there and back, 25 m of climb, 1 h 15, between 8 m and 12 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 5.4 km, flat. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the Lac Perrin from the benches near the start, with the red Rocher de Roquebrune behind',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0]
    ],
    terrainType: 'Flat lakeside tracks',
    shadeDesc: 'The page gives no detail on shade; the far end by the Argens is wooded.',
    terrainDesc: 'A flat walk on tracks along the shores of the Lac Perrin, with benches at the start looking across the water to the Rocher de Roquebrune. At the far end the path reaches the wooded banks of the Argens.',
    waterDesc: NO_WATER,
    dogNotes: 'The start is by the lake restaurant and its car park: keep your dog on a lead there.',
    tips: 'Start at the Lac Perrin car park, 1.3 km from the 4 Chemins roundabout: 5.4 km there and back (the page gives 5 km), flat, 1 h 15 as the tourist office lists. A good easy walk for older dogs; go early in summer.',
    desc: 'A flat walk from Roquebrune-sur-Argens along the shores of the Lac Perrin to the wooded banks of the Argens and back, with views of the Rocher de Roquebrune: 5.4 km, 1 h 15 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Autour du Lac Perrin')
    ],
    links: EC_LINKS('Randonnée : Autour du Lac Perrin', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-autour-du-lac-perrin/', null),
    line: { guidefile: 'provence-12/randonnee-autour-du-lac-perrin.gpx', km: 5.4, ascent: 0, time: '1:15' },
    it: {
      gloss: 'un’andata e ritorno in piano dal parcheggio del Lac Perrin lungo le due sponde del lago fino alle rive boscose dell’Argens',
      desc: 'Una passeggiata in piano da Roquebrune-sur-Argens lungo le sponde del Lac Perrin fino alle rive boscose dell’Argens e ritorno, con vista sul Rocher de Roquebrune: 5,4 km, 1 h 15 come indica Estérel Côte d’Azur.',
      tips: 'Parti dal parcheggio del Lac Perrin, a 1,3 km dalla rotonda dei 4 Chemins: 5,4 km andata e ritorno (la pagina indica 5 km), in piano, 1 h 15 come indica l’ufficio del turismo. Una bella passeggiata facile per cani anziani; d’estate vai presto.',
      terrainType: 'Piste pianeggianti in riva al lago',
      shadeDesc: 'La pagina non dice nulla sull’ombra; il tratto finale lungo l’Argens è boscoso.',
      terrainDesc: 'Una passeggiata in piano su piste lungo le sponde del Lac Perrin, con panchine all’inizio che guardano oltre l’acqua verso il Rocher de Roquebrune. In fondo il sentiero raggiunge le rive boscose dell’Argens.',
      waterDesc: NO_WATER_IT,
      dogNotes: 'La partenza è vicino al ristorante del lago e al suo parcheggio: lì tieni il cane al guinzaglio.',
      startLabel: 'Il parcheggio del Lac Perrin (Roquebrune-sur-Argens), la partenza ufficiale',
      start: 'Dalla rotonda dei 4 Chemins segui le indicazioni per Roquebrune-sur-Argens e Les Issambres e prosegui dritto per 1,3 km fino al parcheggio del Lac Perrin sulla destra, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio gira a destra e passa dietro il ristorante del lago sul Chemin du Lac. Prosegui sempre dritto, piegando leggermente a sinistra sulla Piste de Palayson lungo la riva; all’inizio ci sono diverse panchine con vista sul lago. Continua sulla pista Iscle du Content fino in fondo al lago e lungo la sponda opposta. Quando arrivi in una zona più ampia e boscosa vicino all’Argens, guardati intorno, poi torna al parcheggio per la strada dell’andata.',
      switches: 'A destra dietro il ristorante sul Chemin du Lac; leggermente a sinistra sulla Piste de Palayson lungo la riva; avanti sulla pista Iscle du Content fino in fondo al lago e sulla sponda opposta; dietrofront nella zona boscosa vicino all’Argens; ritorno per la stessa strada.',
      hazards: [
        FIRE['83'][1],
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Barrage de Malpasset, Fréjus (loop, Estérel)
  {
    id: 'provence-barrage-de-malpasset-frejus',
    key: 'randonnee-boucle-du-barrage-de-malpasset',
    name: 'Barrage de Malpasset loop from the A8 car park, Fréjus',
    slug: 'barrage-de-malpasset-loop-from-the-a8-car-park-frejus',
    itName: 'Anello del Barrage de Malpasset dal parcheggio sotto l’A8, Fréjus',
    gloss: 'a loop from the car park under the A8 above Fréjus past the blocks of the broken Malpasset dam, across the Reyran and up to the viewpoint over the dam',
    pageName: 'Randonnée : Boucle du Barrage de Malpasset',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-boucle-du-barrage-de-malpasset/',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Parking sous l’A8 · Boucle · Distance : 4,45 km · Dénivelé : +140 m · Durée : 01h45 · Difficulté : Moyen',
    area: 'Parking sous l’A8 – barrage de Malpasset – Reyran – route du Malpasset – belvédère (Fréjus)',
    km1: 4.5,
    distance: 4.5,
    elevation: 140,
    hours: '1.75',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop from the car park under the A8 at the end of the D37 above Fréjus, past the remains of the Malpasset dam, across the Reyran and back over the belvedere. The page gives 4.45 km, 140 m and 1 h 45, Moyen; measured on the board’s GPX 4.46 km and 160 m, within the tolerances, so the page’s figures are used. Commune: Fréjus (Var). Massif de l’Estérel (the dam site on the Reyran at its north-west edge). Roads, as the page gives them: the D37 only to reach the car park; on the walk, paths and the Route du Malpasset, which the page calls a track (piste) climbing in bends to the belvedere and back to the start. A walk in the garrigue of the Reyran valley (high point 142 m) past the huge concrete and iron blocks of the broken dam, with panels on the geology and on why the dam failed; the ruins are part of the landscape, not a village stroll. No flocks in the page text. Dog rule: Saint-Raphaël tourist office, dogs on a lead in the Estérel massif.',
    startLabel: 'The car park under the A8 at the end of the D37 (Fréjus), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From the motorway roundabout at Fréjus (exit 38), follow the signs for the “Barrage de Malpasset” along the D37 to the car park under the A8, the page’s start.',
      sequence: 'From the car park under the A8, head for the barrier and the sign for the Malpasset site and follow that path. Take the first fork on the right: this path takes you to the foot of the dam, past many blocks of concrete and iron from the old structure. At the dam, follow the path on the right to cross over to the other side. Cross the Reyran stream and follow the path for about 320 m to the DFCI water tank at the junction with the Route du Malpasset. Turn left and follow the bends of the Route du Malpasset up to the promontory above the dam, with a striking view of what is left of it. Carry on along the same track back to the start.',
      switches: 'Through the barrier at the Malpasset sign; first fork right to the foot of the dam, past the concrete blocks; right across the dam site; across the Reyran, about 320 m to the DFCI water tank; left up the bends of the Route du Malpasset to the belvedere; on along the same track back to the car park.'
    },
    routeNumbers: 'From the car park under the A8, follow the path through the barrier and right to the foot of the Malpasset dam, across the Reyran to the DFCI water tank, then left up the Route du Malpasset track to the belvedere and back to the start, as the tourist office describes it.',
    shapeNote: 'A loop on a short stem walked both ways, from the A8 car park past the ruins of the Malpasset dam, across the Reyran and back over the belvedere, as the board publishes it (4.45 km, 140 m of climb, 1:45 h).',
    elevationText: 'Official 4.45 km loop, 140 m of climb, 1 h 45, Moyen, between 40 m and 142 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 4.5 km and 160 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the broken arch of the Malpasset dam above the Reyran, seen from the belvedere on the Route du Malpasset',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT[0],
      HUNT[0]
    ],
    terrainType: 'Paths and a forest track in a rocky valley',
    shadeDesc: 'Mostly open garrigue in the Reyran valley, with little shade.',
    terrainDesc: 'Paths lead up the Reyran valley through the scattered concrete and iron blocks of the Malpasset dam, which broke, with panels on the rocks and on why it failed. After crossing the Reyran, a track climbs in bends to a belvedere with a striking view over the remains of the dam.',
    waterDesc: 'The walk crosses the Reyran stream, but the page gives no drinking water point: bring water and a bowl for your dog.',
    dogNotes: ESTEREL_LEAD + 'Mind your dog among the concrete blocks and iron of the old dam.',
    tips: 'Start at the car park under the A8 at the end of the D37 (from exit 38 at Fréjus): 4.45 km with 140 m of climb, 1 h 45 as the tourist office lists, Moyen. Best from autumn to spring.',
    desc: 'A loop above Fréjus past the ruins of the Malpasset dam, across the Reyran and up to a viewpoint over the broken wall: 4.5 km, 1 h 45 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Boucle du Barrage de Malpasset'),
      ESTEREL_SRC
    ],
    links: [
      ...EC_LINKS('Randonnée : Boucle du Barrage de Malpasset', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-boucle-du-barrage-de-malpasset/', null),
      ESTEREL_LINK
    ],
    line: { guidefile: 'provence-12/randonnee-boucle-du-barrage-de-malpasset.gpx', km: 4.46, ascent: 160, time: '1:45' },
    it: {
      gloss: 'un anello dal parcheggio sotto l’A8 sopra Fréjus oltre i blocchi della diga crollata di Malpasset, attraverso il Reyran e su fino al belvedere sulla diga',
      desc: 'Un anello sopra Fréjus oltre le rovine della diga di Malpasset, attraverso il Reyran e su fino a un belvedere sul muro crollato: 4,5 km, 1 h 45 come indica Estérel Côte d’Azur.',
      tips: 'Parti dal parcheggio sotto l’A8 in fondo alla D37 (dall’uscita 38 di Fréjus): 4,45 km con 140 m di dislivello, 1 h 45 come indica l’ufficio del turismo, Moyen. Meglio dall’autunno alla primavera.',
      terrainType: 'Sentieri e una pista forestale in una valle rocciosa',
      shadeDesc: 'Per lo più gariga aperta nella valle del Reyran, con poca ombra.',
      terrainDesc: 'Sentieri risalgono la valle del Reyran tra i blocchi sparsi di cemento e ferro della diga di Malpasset, che crollò, con pannelli sulle rocce e sulle cause del cedimento. Dopo aver attraversato il Reyran, una pista sale a tornanti fino a un belvedere con una vista impressionante sui resti della diga.',
      waterDesc: 'Il percorso attraversa il torrente Reyran, ma la pagina non indica punti d’acqua potabile: porta acqua e una ciotola per il cane.',
      dogNotes: ESTEREL_LEAD_IT + 'Fai attenzione al cane tra i blocchi di cemento e i ferri della vecchia diga.',
      startLabel: 'Il parcheggio sotto l’A8 in fondo alla D37 (Fréjus), la partenza ufficiale',
      start: 'Dalla rotonda dell’autostrada a Fréjus (uscita 38) segui le indicazioni per il “Barrage de Malpasset” lungo la D37 fino al parcheggio sotto l’A8, la partenza indicata dalla pagina.',
      sequence: 'Dal parcheggio sotto l’A8 dirigiti verso la sbarra e il cartello del sito di Malpasset e segui quel sentiero. Prendi il primo bivio a destra: questo sentiero ti porta ai piedi della diga, tra molti blocchi di cemento e ferro della vecchia struttura. Al sito della diga segui il sentiero a destra per passare dall’altra parte. Attraversa il torrente Reyran e segui il sentiero per circa 320 m fino alla cisterna DFCI all’incrocio con la Route du Malpasset. Gira a sinistra e segui i tornanti della Route du Malpasset fino al promontorio sopra la diga, con una vista impressionante su ciò che ne resta. Prosegui sulla stessa pista fino al punto di partenza.',
      switches: 'Oltre la sbarra al cartello di Malpasset; primo bivio a destra fino ai piedi della diga, tra i blocchi di cemento; a destra attraverso il sito della diga; oltre il Reyran, circa 320 m fino alla cisterna DFCI; a sinistra su per i tornanti della Route du Malpasset fino al belvedere; avanti sulla stessa pista fino al parcheggio.',
      hazards: [
        FIRE['83'][1],
        HEAT[1],
        HUNT[1]
      ]
    }
  },

  // ───────────────────────── Cap Dramont, Saint-Raphaël (loop, Estérel)
  {
    id: 'provence-cap-dramont-saint-raphael',
    key: 'randonnee-cap-dramont',
    name: 'Cap Dramont loop from Camp Long beach, Saint-Raphaël',
    slug: 'cap-dramont-loop-from-camp-long-beach-saint-raphael',
    itName: 'Anello del Cap Dramont dalla spiaggia di Camp Long, Saint-Raphaël',
    gloss: 'a loop from Camp Long beach round Cap Dramont on the clifftop path, up to the semaphore and back past the little port of Le Poussaï',
    pageName: 'Randonnée : Cap Dramont',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-cap-dramont/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Plage du Camp Long · Boucle · Distance : 3,8 km · Dénivelé : +151 m · Durée : 02h00',
    area: 'Plage du Camp Long – sentier du littoral – Sémaphore du Dramont – Port du Poussaï (Saint-Raphaël)',
    km1: 3.8,
    distance: 3.8,
    elevation: 151,
    hours: '2',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop round Cap Dramont from Camp Long beach, up to the semaphore and back past the Port du Poussaï. The page gives 3.8 km, 151 m and 2 h, no level; measured on the board’s GPX 4.02 km and 185 m, within the tolerances, so the page’s figures are used. Commune: Saint-Raphaël (Var). Massif de l’Estérel (Cap Dramont, at the sea edge of the massif). Roads, as the page gives them: the coast road and the allée Robinson only to reach the car park; on the walk, the yellow-waymarked coast path, then a tarmac track up to the semaphore and along the south side of the cape (closed to traffic; by the GPX about 1.5 km of the 3.8 km, under half), then a path back to the start; no town streets or promenade. A coastal headland walk (high point 110 m) on red rock above the sea with views over the Var coast; not a village stroll. The clifftop path narrows on the climb. No flocks in the page text. Dog rule: Saint-Raphaël tourist office, dogs on a lead in the Estérel massif.',
    startLabel: 'Camp Long beach, car park at the end of the allée Robinson (Saint-Raphaël), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Drive along the coast road towards Agay to Le Dramont; turn right at the “Tiki plage” sign and park at the end of the allée Robinson by Camp Long beach, the page’s start. By bus: line 21, stop Camp Long; by train: TER, stop “Le Dramont”.',
      sequence: 'Take the small yellow-waymarked path along the shore. It follows the shape of the rock and comes out on a ledge above the sea. Carry on to the right, climbing the path as it narrows. At the top, bear left: the path now runs along the top of the cliff with wide views. At the next junction, take the path on the right that climbs to the tarmac track. Walk up to the semaphore and go round it on the right for the panorama. Come back down to the junction and carry on to the right along the tarmac track above the south side of Cap Dramont. At the end of the track, make the short detour to the left to the Port du Poussaï, a small colourful harbour, then come back and take the path on the right that leads you back to the start.',
      switches: 'Yellow coast path from the beach along the rock to the ledge; right, up the narrowing path; left at the top along the clifftop; right up to the tarmac track; up to the semaphore, round it on the right; back down, right along the tarmac track on the south side; detour left to the Port du Poussaï; right on the path back to the start.'
    },
    routeNumbers: 'From Camp Long beach, follow the yellow waymarks along the coast path and the clifftop, then the tarmac track up to the Dramont semaphore and along the south side of the cape down to the Port du Poussaï and the path back, as the tourist office describes it.',
    shapeNote: 'A loop round Cap Dramont from Camp Long beach, up to the semaphore and back past the Port du Poussaï, as the board publishes it (3.8 km, 151 m of climb, 2:00 h).',
    elevationText: 'Official 3.8 km loop, 151 m of climb, 2 h, between 5 m and 110 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 4.0 km and 185 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the red rocks of Cap Dramont above the sea from the clifftop path, with the Île d’Or offshore',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'The coast path narrows as it climbs and then runs along the top of the cliff: keep your dog close and on the path',
      HEAT[0]
    ],
    terrainType: 'Coast path, clifftop path and a tarmac track',
    shadeDesc: 'Mostly open on the rocks above the sea, with little shade.',
    terrainDesc: 'A small path follows the red rock of the shore, then climbs and runs along the top of the cliff with wide views over the Var coast. A tarmac track leads up to the Dramont semaphore and back down along the south side of the cape, with a short detour to the little harbour of Le Poussaï among the mimosas.',
    waterDesc: NO_WATER,
    dogNotes: ESTEREL_LEAD + 'On the clifftop keep your dog right by you.',
    tips: 'Start at Camp Long beach, at the end of the allée Robinson (or bus 21, stop Camp Long, or the TER to Le Dramont): 3.8 km with 151 m of climb, 2 h as the tourist office lists. Best from autumn to spring, early in the day.',
    desc: 'A loop round the red rocks of Cap Dramont from Camp Long beach, along the clifftop and up to the semaphore, back past the little port of Le Poussaï: 3.8 km, 2 h as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Cap Dramont'),
      ESTEREL_SRC
    ],
    links: [
      ...EC_LINKS('Randonnée : Cap Dramont', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-cap-dramont/', null),
      ESTEREL_LINK
    ],
    line: { guidefile: 'provence-12/randonnee-cap-dramont.gpx', km: 4.02, ascent: 185, time: '2:00' },
    sideTrips: [{ km: 1.18, note: 'the there-and-back up to the Sémaphore du Dramont' }, { km: 2.43, note: 'the short detour to the Port du Poussaï' }],
    it: {
      gloss: 'un anello dalla spiaggia di Camp Long attorno al Cap Dramont sul sentiero in cima alla scogliera, su fino al semaforo e ritorno oltre il porticciolo del Poussaï',
      desc: 'Un anello attorno alle rocce rosse del Cap Dramont dalla spiaggia di Camp Long, lungo la scogliera e su fino al semaforo, con ritorno oltre il porticciolo del Poussaï: 3,8 km, 2 h come indica Estérel Côte d’Azur.',
      tips: 'Parti dalla spiaggia di Camp Long, in fondo all’allée Robinson (oppure bus 21, fermata Camp Long, o il TER fino a Le Dramont): 3,8 km con 151 m di dislivello, 2 h come indica l’ufficio del turismo. Meglio dall’autunno alla primavera, di buon’ora.',
      terrainType: 'Sentiero costiero, sentiero in cima alla scogliera e una pista asfaltata',
      shadeDesc: 'Per lo più aperto sulle rocce sopra il mare, con poca ombra.',
      terrainDesc: 'Un piccolo sentiero segue la roccia rossa della costa, poi sale e corre in cima alla scogliera con ampie viste sulla costa del Var. Una pista asfaltata sale al semaforo del Dramont e ridiscende lungo il versante sud del capo, con una breve deviazione fino al porticciolo del Poussaï tra le mimose.',
      waterDesc: NO_WATER_IT,
      dogNotes: ESTEREL_LEAD_IT + 'In cima alla scogliera tieni il cane proprio accanto a te.',
      startLabel: 'Spiaggia di Camp Long, parcheggio in fondo all’allée Robinson (Saint-Raphaël), la partenza ufficiale',
      start: 'Percorri la strada costiera verso Agay fino a Le Dramont; gira a destra al cartello “Tiki plage” e parcheggia in fondo all’allée Robinson vicino alla spiaggia di Camp Long, la partenza indicata dalla pagina. In bus: linea 21, fermata Camp Long; in treno: TER, fermata “Le Dramont”.',
      sequence: 'Prendi il sentierino con segni gialli in riva al mare. Segue il profilo della roccia e arriva su uno sperone sopra il mare. Prosegui a destra salendo sul sentiero che si stringe. In cima piega a sinistra: ora il sentiero corre in cima alla scogliera con viste splendide. All’incrocio successivo prendi a destra un sentiero che sale fino alla pista asfaltata. Sali fino al semaforo e giraci attorno sulla destra per il panorama. Torna giù all’incrocio e prosegui a destra sulla pista asfaltata che domina il versante sud del Cap Dramont. In fondo alla pista fai la breve deviazione a sinistra fino al Port du Poussaï, un piccolo porto colorato, poi torna indietro e prendi a destra il sentiero che ti riporta alla partenza.',
      switches: 'Sentiero costiero giallo dalla spiaggia lungo la roccia fino allo sperone; a destra, su per il sentiero che si stringe; a sinistra in cima lungo la scogliera; a destra su fino alla pista asfaltata; su fino al semaforo, giro a destra; di nuovo giù, a destra sulla pista asfaltata del versante sud; deviazione a sinistra al Port du Poussaï; a destra sul sentiero fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        'Il sentiero costiero si stringe in salita e poi corre in cima alla scogliera: tieni il cane vicino e sul sentiero',
        HEAT[1]
      ]
    }
  },

  // ───────────────────────── Circuit des 3 lacs, Puget-sur-Argens (lollipop)
  {
    id: 'provence-circuit-des-3-lacs-puget-sur-argens',
    key: 'randonnee-circuit-des-3-lacs',
    name: 'Three lakes loop from the Aire Guy Manganelli, Puget-sur-Argens',
    slug: 'three-lakes-loop-from-the-aire-guy-manganelli-puget-sur-argens',
    itName: 'Anello dei tre laghi dall’Aire Guy Manganelli, Puget-sur-Argens',
    gloss: 'a loop on tracks from the picnic area opposite the Domaine de la Lieutenante above Puget-sur-Argens past three small lakes',
    pageName: 'Randonnée : Circuit des 3 lacs',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-circuit-des-3-lacs/',
    loop: true,
    shape: 'lollipop',
    quote: 'Départ : Aire Guy Manganelli · Boucle · Distance : 6 km · Dénivelé : +77 m · Durée : 02h30',
    area: 'Aire Guy Manganelli – piste des Lauriers – piste La Griotte – piste de la Beaumeruine (Puget-sur-Argens)',
    km1: 6.1,
    distance: 6.1,
    elevation: 77,
    hours: '2.5',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop on tracks from the Aire Guy Manganelli opposite the entrance of the Domaine de la Lieutenante, past three small lakes; the Piste des Lauriers is walked both ways, as the page says. The page gives 6 km, 77 m and 2 h 30, no level (it calls it easy); measured on the board’s GPX 6.12 km and 76 m, within the tolerances, so the page’s climb and time are used with the measured km (the page gives 6 km). Commune: Puget-sur-Argens (Var). Roads, as the page gives them: the Boulevard Général Leclerc only to reach the start; the walk is on tracks (Lauriers, La Griotte, Beaumeruine) and a short path. A low hill walk (between 70 m and 137 m) on tracks past three small lakes; not a village stroll. The page recommends it for families with a dog and calls it ideal in summer; there is a picnic area next to the car park. No flocks in the page text. Dog rule: none on the page.',
    startLabel: 'The Aire Guy Manganelli opposite the Domaine de la Lieutenante (Puget-sur-Argens), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Puget-sur-Argens take the Boulevard Général Leclerc to the Domaine de la Lieutenante and park at the car park opposite its entrance, by the Aire Guy Manganelli picnic area, the page’s start.',
      sequence: 'Start along the Piste des Lauriers. At the second junction turn left and carry on for about 1 km, then turn left and straight away right onto the La Griotte track. After about 500 m turn right and walk along the first small lake. At the next junction turn left, then 400 m further on turn right onto a small path. It brings you to the Beaumeruine track, which runs past the second and third small lakes. Back on the Piste des Lauriers, return the way you came to the car park.',
      switches: 'Along the Piste des Lauriers; left at the second junction, about 1 km; left and at once right on the La Griotte track; right after about 500 m, along the first lake; left at the next junction; right after 400 m on a small path; along the Beaumeruine track past the second and third lakes; back along the Piste des Lauriers to the car park.'
    },
    routeNumbers: 'From the Aire Guy Manganelli, follow the Piste des Lauriers and the La Griotte track to the first lake, then a small path to the Beaumeruine track past the other two lakes and back along the Piste des Lauriers, as the tourist office describes it.',
    shapeNote: 'A loop on tracks past three small lakes, with the Piste des Lauriers walked both ways, as the board publishes it (6 km on the page, 6.1 km measured; 77 m of climb, 2:30 h).',
    elevationText: 'Official 6 km loop, 77 m of climb, 2 h 30, between 70 m and 137 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 6.1 km and 76 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'one of the three small lakes beside the Beaumeruine track, with the woods around it',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      HEAT_SHADED[0],
      HUNT[0]
    ],
    terrainType: 'Easy tracks and a short path',
    shadeDesc: 'The page gives no detail on shade; it calls the walk ideal in summer.',
    terrainDesc: 'Easy tracks wind through the low hills above Puget-sur-Argens past three small lakes, with a short stretch on a narrow path between them. The page says the route has no particular difficulty.',
    waterDesc: 'The walk passes three small lakes, but the page gives no drinking water point: bring water and a bowl for your dog.',
    dogNotes: 'The tourist office recommends this walk for families with a dog. Keep yours close at the car park and picnic area at the start.',
    tips: 'Start at the Aire Guy Manganelli opposite the Domaine de la Lieutenante: 6.1 km (the page gives 6 km) with 77 m of climb, 2 h 30 as the tourist office lists, easy. There is a picnic area next to the car park.',
    desc: 'An easy loop on tracks above Puget-sur-Argens past three small lakes, one the tourist office recommends for families with a dog: 6.1 km, 2 h 30 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Circuit des 3 lacs')
    ],
    links: EC_LINKS('Randonnée : Circuit des 3 lacs', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-circuit-des-3-lacs/', null),
    line: { guidefile: 'provence-12/randonnee-circuit-des-3-lacs.gpx', km: 6.12, ascent: 76, time: '2:30' },
    it: {
      gloss: 'un anello su piste dall’area picnic di fronte al Domaine de la Lieutenante sopra Puget-sur-Argens, oltre tre laghetti',
      desc: 'Un facile anello su piste sopra Puget-sur-Argens oltre tre laghetti, che l’ufficio del turismo consiglia alle famiglie con cane: 6,1 km, 2 h 30 come indica Estérel Côte d’Azur.',
      tips: 'Parti dall’Aire Guy Manganelli di fronte al Domaine de la Lieutenante: 6,1 km (la pagina indica 6 km) con 77 m di dislivello, 2 h 30 come indica l’ufficio del turismo, facile. Accanto al parcheggio c’è un’area picnic.',
      terrainType: 'Piste facili e un breve sentiero',
      shadeDesc: 'La pagina non dice nulla sull’ombra; definisce il percorso ideale d’estate.',
      terrainDesc: 'Piste facili si snodano tra le basse colline sopra Puget-sur-Argens oltre tre laghetti, con un breve tratto su un sentiero stretto tra l’uno e l’altro. La pagina dice che il percorso non presenta difficoltà particolari.',
      waterDesc: 'Il percorso passa accanto a tre laghetti, ma la pagina non indica punti d’acqua potabile: porta acqua e una ciotola per il cane.',
      dogNotes: 'L’ufficio del turismo consiglia questo percorso alle famiglie con cane. Tieni il tuo vicino al parcheggio e all’area picnic della partenza.',
      startLabel: 'L’Aire Guy Manganelli di fronte al Domaine de la Lieutenante (Puget-sur-Argens), la partenza ufficiale',
      start: 'Da Puget-sur-Argens prendi il Boulevard Général Leclerc fino al Domaine de la Lieutenante e parcheggia nel parcheggio di fronte all’ingresso, accanto all’area picnic Aire Guy Manganelli, la partenza indicata dalla pagina.',
      sequence: 'Parti lungo la Piste des Lauriers. Al secondo incrocio gira a sinistra e prosegui per circa 1 km, poi gira a sinistra e subito dopo a destra sulla pista La Griotte. Dopo circa 500 m gira a destra e costeggia il primo laghetto. All’incrocio successivo gira a sinistra, poi 400 m più avanti a destra su un sentierino. Questo ti porta alla pista della Beaumeruine, che passa accanto al secondo e al terzo laghetto. Tornato sulla Piste des Lauriers, rientra al parcheggio per la strada dell’andata.',
      switches: 'Lungo la Piste des Lauriers; a sinistra al secondo incrocio, circa 1 km; a sinistra e subito a destra sulla pista La Griotte; a destra dopo circa 500 m, lungo il primo laghetto; a sinistra all’incrocio successivo; a destra dopo 400 m su un sentierino; lungo la pista della Beaumeruine oltre il secondo e il terzo laghetto; ritorno sulla Piste des Lauriers fino al parcheggio.',
      hazards: [
        FIRE['83'][1],
        HEAT_SHADED[1],
        HUNT[1]
      ]
    }
  },

  // ───────────────────────── Grand Défens to the Dramont belvedere, Saint-Raphaël (loop, Estérel)
  {
    id: 'provence-grand-defens-dramont-saint-raphael',
    key: 'randonnee-du-grand-defens-au-dramont',
    name: 'Grand Défens and the Dramont belvedere loop from Saint-Raphaël',
    slug: 'grand-defens-and-the-dramont-belvedere-loop-from-saint-raphael',
    itName: 'Anello del Grand Défens e del belvedere del Dramont da Saint-Raphaël',
    gloss: 'a loop from the Grand Défens track in Saint-Raphaël over the ridge by the DFCI lookout, down through the heather and the Vallon d’Aiguebonne to the belvedere above the Dramont, and back by the Crapa pond',
    pageName: 'Randonnée : Du Grand Défens au Dramont',
    page: 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-du-grand-defens-au-dramont/',
    loop: true,
    shape: 'loop',
    quote: 'Départ : Piste du Grand Défens · Boucle · Distance : 8,7 km · Dénivelé : +290 m · Durée : 02h30 · Difficulté : Moyen',
    area: 'Piste du Grand Défens – antenne TDF – poste DFCI – vallon d’Aiguebonne – belvédère du Dramont – Crapa (Saint-Raphaël)',
    km1: 8.7,
    distance: 8.7,
    elevation: 290,
    hours: '2.5',
    comment: 'Estérel Côte d’Azur tourism office walk page on circuits.esterel-cotedazur.com (Apidae): a loop from the Grand Défens track in Saint-Raphaël over the ridge to the belvedere above the Dramont and back by the Crapa; the stretch from the Aiguebonne ford to the belvedere is walked both ways, as the page says. The page gives 8.7 km, 290 m and 2 h 30, Moyen; measured on the board’s GPX 8.64 km and 208 m, within the tolerances, so the page’s figures are used. Commune: Saint-Raphaël (Var). Massif de l’Estérel (the Grand Défens and Dramont hills). Roads, as the page gives them: the avenue Léo Lagrange to park; on the walk, forest tracks H465 “Grands Défens” and H462 “Petits Caous”, paths, two fords, and 700 m on a path alongside a small tarmac road (not on it); no D-road. A hill walk in the Estérel (high point 158 m) with views over the bay of Saint-Raphaël and Fréjus and the Dramont; not a village stroll. The page names a clear 300 m steep descent through heather and a path going down steeply from the DFCI lookout. The page’s note that you can follow the main track or the parallel path above it near the Crapa covers the same route. No flocks in the page text. Dog rule: Saint-Raphaël tourist office, dogs on a lead in the Estérel massif.',
    startLabel: 'The start of the Piste du Grand Défens, parking on the avenue Léo Lagrange (Saint-Raphaël), the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Park on the avenue Léo Lagrange in Saint-Raphaël (bus lines 10 or 12, stop “Athéna”) and walk to the start of the Piste du Grand Défens, the page’s start.',
      sequence: 'Take track H465 “Grands Défens”, which climbs towards the TDF mast, reached after 600 m, then carry on for another 500 m to the next junction. Turn left to climb onto the ridge and reach the DFCI fire lookout post. After the post, carry on along a narrower path that drops clearly towards the edge of the quarry. You reach the main track (don’t take it): stay a few dozen metres to the left along the quarry, then take the clear path through the heather, first above the quarry and then down to the left, steeply, for 300 m. At the bottom turn left into the valley, cross the ford and you join the Vallon d’Aiguebonne track. Turn left on track H462 “Petits Caous”, which climbs gently to the next junction. Keep straight on for 600 m, then turn right to cross another ford. Follow the track as it climbs, bears right, then left by the overhang. At the next junction of tracks, take the one in front of you: it climbs for 500 m towards the water tower; carry on for a few hundred metres to the belvedere. Turn round and walk back to the ford in the Vallon d’Aiguebonne. Don’t take the path back up: carry on along the lower way until you come close to a small tarmac road. Take the small path on the right that runs alongside the road for 700 m. You reach the Crapa, an outdoor fitness and walking area; pass its little pond and stay on the main track. At the end, at the hairpin bend, take the short cut on the right back to the start.',
      switches: 'Up track H465 past the TDF mast, 500 m on to the junction; left up the ridge to the DFCI lookout; down the narrower path to the quarry; a few dozen metres left along the quarry, then the heather path steeply down for 300 m; left in the valley, across the ford to the Vallon d’Aiguebonne track; left on H462 “Petits Caous”; straight on 600 m, right across the second ford; up the track, right, then left at the overhang; straight on at the junction, 500 m up towards the water tower and on to the belvedere; back to the Aiguebonne ford; the lower way to the small road; right on the path alongside it for 700 m; past the Crapa pond on the main track; right at the hairpin on the short cut to the start.'
    },
    routeNumbers: 'From the avenue Léo Lagrange, follow track H465 “Grands Défens” up past the TDF mast to the DFCI lookout, then down by the quarry and the heather path to the Vallon d’Aiguebonne and along track H462 “Petits Caous” to the Dramont belvedere, and back by the ford and the Crapa, as the tourist office describes it.',
    shapeNote: 'A loop from the Grand Défens over the ridge and down to the Vallon d’Aiguebonne, out to the belvedere above the Dramont and back by the Crapa, as the board publishes it (8.7 km, 290 m of climb, 2:30 h).',
    elevationText: 'Official 8.7 km loop, 290 m of climb, 2 h 30, Moyen, between 53 m and 158 m (Estérel Côte d’Azur tourism office, walk page on circuits.esterel-cotedazur.com); measured on the board’s GPX: 8.6 km and 208 m. The stored line follows the board’s own GPX.',
    photo: null,
    photoWanted: 'the view from the belvedere over the red rocks of the Dramont and the sea',
    shade: 0,
    heat: 'high',
    hazards: [
      FIRE['83'][0],
      'After the DFCI lookout a narrower path drops clearly, and the heather path below the quarry goes steeply down for 300 m; the walk also crosses two fords',
      HEAT[0],
      HUNT[0]
    ],
    terrainType: 'Forest tracks and steeper heather paths',
    shadeDesc: 'Mostly open on the ridge and the heather slopes, with some shade in the valleys.',
    terrainDesc: 'Forest tracks climb from the edge of Saint-Raphaël past a TDF mast to a ridge with a DFCI fire lookout and views over the bay of Saint-Raphaël and Fréjus. Narrower paths drop past a quarry and through the heather into the Vallon d’Aiguebonne, and a track climbs to a belvedere looking out over the Dramont. The way back passes the small pond of the Crapa.',
    waterDesc: 'The walk crosses two fords and passes the Crapa pond, but the page gives no drinking water point: bring water and a bowl for your dog.',
    dogNotes: ESTEREL_LEAD + 'Near the start and the Crapa the walk is close to the town and a small road.',
    tips: 'Park on the avenue Léo Lagrange (bus 10 or 12, stop Athéna): 8.7 km with 290 m of climb, 2 h 30 as the tourist office lists, Moyen. The page warns that the massif can be closed on hot, windy summer days: check before you go.',
    desc: 'A loop from Saint-Raphaël up over the Grand Défens ridge and down through the heather to the Vallon d’Aiguebonne, out to a belvedere above the Dramont and back past the Crapa pond: 8.7 km, 2 h 30 as Estérel Côte d’Azur lists.',
    sources: [
      EC_SRC('Randonnée : Du Grand Défens au Dramont'),
      ESTEREL_SRC
    ],
    links: [
      ...EC_LINKS('Randonnée : Du Grand Défens au Dramont', 'https://circuits.esterel-cotedazur.com/itineraire/randonnee-du-grand-defens-au-dramont/', null),
      ESTEREL_LINK
    ],
    line: { guidefile: 'provence-12/randonnee-du-grand-defens-au-dramont.gpx', km: 8.64, ascent: 208, time: '2:30' },
    sideTrips: [{ km: 4.33, note: 'out to the belvedere above the Dramont and back to the ford in the Vallon d’Aiguebonne' }],
    it: {
      gloss: 'un anello dalla pista del Grand Défens a Saint-Raphaël oltre il crinale accanto alla vedetta DFCI, giù tra l’erica e il Vallon d’Aiguebonne fino al belvedere sopra il Dramont, e ritorno accanto al laghetto del Crapa',
      desc: 'Un anello da Saint-Raphaël su per il crinale del Grand Défens e giù tra l’erica fino al Vallon d’Aiguebonne, fino a un belvedere sopra il Dramont e ritorno accanto al laghetto del Crapa: 8,7 km, 2 h 30 come indica Estérel Côte d’Azur.',
      tips: 'Parcheggia sull’avenue Léo Lagrange (bus 10 o 12, fermata Athéna): 8,7 km con 290 m di dislivello, 2 h 30 come indica l’ufficio del turismo, Moyen. La pagina avverte che il massiccio può essere chiuso nelle giornate estive calde e ventose: controlla prima di partire.',
      terrainType: 'Piste forestali e sentieri più ripidi tra l’erica',
      shadeDesc: 'Per lo più aperto sul crinale e sui pendii di erica, con un po’ d’ombra nei valloni.',
      terrainDesc: 'Piste forestali salgono dal margine di Saint-Raphaël oltre un’antenna TDF fino a un crinale con una vedetta antincendio DFCI e vista sulla baia di Saint-Raphaël e Fréjus. Sentieri più stretti scendono accanto a una cava e tra l’erica nel Vallon d’Aiguebonne, e una pista sale a un belvedere affacciato sul Dramont. Il ritorno passa accanto al laghetto del Crapa.',
      waterDesc: 'Il percorso attraversa due guadi e passa accanto al laghetto del Crapa, ma la pagina non indica punti d’acqua potabile: porta acqua e una ciotola per il cane.',
      dogNotes: ESTEREL_LEAD_IT + 'Vicino alla partenza e al Crapa il percorso è a ridosso della città e di una stradina.',
      startLabel: 'L’inizio della Piste du Grand Défens, parcheggio sull’avenue Léo Lagrange (Saint-Raphaël), la partenza ufficiale',
      start: 'Parcheggia sull’avenue Léo Lagrange a Saint-Raphaël (bus 10 o 12, fermata “Athéna”) e raggiungi l’inizio della Piste du Grand Défens, la partenza indicata dalla pagina.',
      sequence: 'Prendi la pista H465 “Grands Défens”, che sale verso l’antenna TDF, raggiunta dopo 600 m, poi prosegui per altri 500 m fino all’incrocio successivo. Gira a sinistra per salire sul crinale e raggiungere la vedetta antincendio DFCI. Dopo la vedetta prosegui su un sentiero più stretto che scende decisamente verso il bordo della cava. Arrivi sulla pista principale (non prenderla): resta per qualche decina di metri a sinistra lungo la cava, poi prendi il sentiero ben visibile tra l’erica, prima sopra la cava e poi in discesa ripida verso sinistra per 300 m. In fondo gira a sinistra nel vallone, attraversa il guado e raggiungi la pista del Vallon d’Aiguebonne. Gira a sinistra sulla pista H462 “Petits Caous”, che sale dolcemente fino all’incrocio successivo. Prosegui dritto per 600 m, poi gira a destra per attraversare un altro guado. Segui la pista in salita, che piega a destra e poi a sinistra all’altezza dello strapiombo. Al nuovo incrocio di piste prendi quella di fronte: sale per 500 m verso il serbatoio dell’acqua; prosegui per qualche centinaio di metri fino al belvedere. Torna indietro fino al guado del Vallon d’Aiguebonne. Non riprendere il sentiero in salita: prosegui sulla via in basso finché arrivi vicino a una stradina asfaltata. Prendi a destra il sentierino che costeggia la strada per 700 m. Arrivi al Crapa, un’area attrezzata per attività all’aperto; passa accanto al suo laghetto e resta sulla pista principale. In fondo, al tornante, prendi a destra la scorciatoia che ti riporta alla partenza.',
      switches: 'Su per la pista H465 oltre l’antenna TDF, 500 m fino all’incrocio; a sinistra su per il crinale fino alla vedetta DFCI; giù per il sentiero più stretto fino alla cava; qualche decina di metri a sinistra lungo la cava, poi il sentiero nell’erica in discesa ripida per 300 m; a sinistra nel vallone, oltre il guado fino alla pista del Vallon d’Aiguebonne; a sinistra sulla H462 “Petits Caous”; dritto 600 m, a destra oltre il secondo guado; su per la pista, a destra, poi a sinistra allo strapiombo; dritto all’incrocio, 500 m su verso il serbatoio e avanti fino al belvedere; ritorno al guado di Aiguebonne; la via in basso fino alla stradina; a destra sul sentiero accanto per 700 m; oltre il laghetto del Crapa sulla pista principale; a destra al tornante sulla scorciatoia fino alla partenza.',
      hazards: [
        FIRE['83'][1],
        'Dopo la vedetta DFCI un sentiero più stretto scende decisamente, e il sentiero nell’erica sotto la cava scende ripido per 300 m; il percorso attraversa anche due guadi',
        HEAT[1],
        HUNT[1]
      ]
    }
  }
];

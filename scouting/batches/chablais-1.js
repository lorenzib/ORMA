// Chablais batch 1, screened 2 December 2026 from two owner-queued Outdooractive pools (scouting/queue.md
// rows 41 and 45): Haut-Giffre Tourisme (Samoëns, Sixt-Fer-à-Cheval, Morillon, Verchaix) and Région Dents du
// Midi SA (Val-d'Illiez, Champéry, Troistorrents/Morgins).
// Haut-Giffre: 30 tours, 14 in scope and size, 4 drawn clean, 0 pass (the Sixt-Fer-à-Cheval nature reserve,
// a tertiary road, a variant, a turnaround on a main road). Région Dents du Midi: 21 tours, 18 in scope and
// size, 7 drawn clean, these 2 pass with a photo. Neither pool gave a walk that is good all winter.
// Funnel, holds and sources: shared notes screen-chablais.md.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const RDM = {
  name: 'Région Dents du Midi',
  publisher: 'Région Dents du Midi SA (the tourist board of Val-d’Illiez, Champéry and Troistorrents, on Outdooractive)',
  operator: 'Région Dents du Midi',
  authority: 'Région Dents du Midi SA',
  portal: 'Région Dents du Midi on Outdooractive',
  tag: 'tourist board',
};

const TROIS_URL = 'https://www.troistorrents.ch/data/documents/Reglement_POLICE.pdf';
const VS_URL = 'https://www.vs.ch/web/scav/veterinaire/securit%C3%A9-publique';
const geo = what => `geo.admin.ch (Swiss federal geoportal): ${what}`;
const VS_SOURCE = 'Valais, Loi d’application de la loi fédérale sur la protection des animaux (LALPA, RS 455.1), art. 30: dogs on a lead in built-up areas and near farm animals (“à proximité des animaux de rente”), and under control everywhere else (Valais veterinary office, Sécurité publique)';
const COWS = 'Cows graze the pastures on this walk in summer: Valais law asks for a lead near farm animals, so keep your dog on a short lead and walk round the herds calmly';
const COWS_IT = 'D’estate sui pascoli di questo percorso pascolano mucche: la legge vallesana chiede il guinzaglio vicino agli animali da reddito, quindi tieni il cane al guinzaglio corto e aggira le mandrie con calma';

const walks = [
  {
    id: 'dents-du-midi-morgins-sentier-des-abeilles',
    oa: 59097614,
    source: RDM,
    name: 'Bee trail along the Vièze from Morgins',
    slug: 'morgins-bee-trail-along-the-vieze-and-back',
    gloss: 'a gentle walk from the village of Morgins up the wooded banks of the Vièze, over its many wooden footbridges and past twenty boards about bees, into the Vallon de They, and back the same way',
    pageName: 'Sentier des abeilles (sentier apicole)',
    loop: true,
    shape: 'out-and-back',
    quote: 'Distanza 9,9 km · Durata 2:45 h · Salita 300 m · Discesa 300 m · Facile · “L’intero percorso è di circa 5 km (10 km andata e ritorno)”',
    area: 'Morgins, Place du 6 Août – Chemin des Ponts along the Vièze – En They – Sassex – the last bee-trail board below Tovassière, and back (Troistorrents)',
    km1: 9.9,
    distance: 9.8,
    elevation: 300,
    hours: '2.75',
    comment: 'Commune: Troistorrents (Morgins). No federal hunting reserve, bird reserve, park, wildlife rest zone, moor or floodplain on the line (geo.admin.ch identify). Out and back on the same path, as the board draws and times it (about 5 km each way, 9.9 km in all). Roads: 320 m of service lanes in Morgins at the start and end, 20 m of the Route de Morgins (secondary) crossed; the rest is the Chemin des Ponts path (local route 6) and forest and alp tracks. OSM hiking only; board Facile, T1. Dog rules: lead in the village (Troistorrents police regulation, art. 34) and near farm animals (Valais LALPA, art. 30). The page also says one may walk only part of the trail and may go on to Tovassière, and suggests the Chemin des Planètes as another way back: onward and return options, not variants of the walk.',
    routeText: 'Official 9.9 km out and back from Morgins up the Vièze to the last board of the bee trail, as Région Dents du Midi publishes it on Outdooractive (300 m up and down, 2:45 h, Facile), on the board’s own line.',
    startLabel: 'Morgins, the car park on the Place du 6 Août by the church, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on the Place du 6 Août in Morgins, by the church, where the first board of the bee trail shows the whole route (buses from Monthey and Troistorrents stop in the village).',
      sequence: 'Follow the bee-trail boards and the signs of the Chemin des Ponts (local route 6) down to the Vièze. The path climbs gently upstream through the woods, crossing and recrossing the river on small wooden footbridges, past the Eau Rouge iron spring. After about 2.8 km it comes out by the farm restaurant of the Vieux They at En They, joins the alp track for a few metres, and goes on along the river to Sassex. The trail ends at its last board, about 4.9 km from Morgins, below the bee-breeding station of Tovassière. Come back the same way to Morgins.',
      switches: 'From the Place du 6 Août down to the Vièze on the Chemin des Ponts (route 6); upstream over the wooden footbridges past the Eau Rouge spring; by the Vieux They farm restaurant at En They after 2.8 km; on along the river to Sassex; the last board of the bee trail below Tovassière, the turning point; back the same way.',
    },
    routeNumbers: 'From Morgins, the signed bee trail (sentier apicole) with the Chemin des Ponts, local route 6, up the Vièze past En They and Sassex to its last board below Tovassière, as Région Dents du Midi describes it, then back the same way.',
    shapeNote: 'Out and back on the same path, as the board draws and times it: about 4.9 km up the Vièze from Morgins to the last board of the bee trail, then back (9.9 km, 300 m of climb, 2:45 h in all).',
    elevationText: 'Official out and back: 9.9 km, 300 m up and 300 m down, 2:45 h, Facile, between 1,311 m and 1,563 m (Région Dents du Midi SA, Outdooractive 59097614). The stored line follows the board’s own line.',
    photo: {
      platform: 'commons',
      file: 'Church in Morgins 06.jpg',
      local: 'morgins-church-place-du-6-aout.jpg',
      src: 'chablais-1/img/morgins-church-place-du-6-aout.jpg',
      creator: 'Krzysztof Golik',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '21 August 2020',
      distance: 11,
      credit: 'The church of Morgins at the start of the bee trail',
      alt: 'A stone church with a slate roof and a pointed clock tower beside a modern steel bell frame and flower beds, under a blue sky with a wooded green hillside behind',
    },
    shade: 68,
    heat: 'moderate',
    season: { months: [5, 6, 7, 8, 9, 10, 11], source: { label: 'Région Dents du Midi on Outdooractive: recommended months May to November', url: OA(59097614), accessedAt: '2026-12-02' } },
    hazards: [
      'The wooden footbridges and the riverside path can be slippery after rain: keep your dog close on the bridges',
      COWS,
    ],
    terrainType: 'Riverside forest path with wooden footbridges, and alp tracks',
    shadeDesc: 'Mostly in the shade of the spruce woods along the Vièze, with open stretches on the They pastures.',
    terrainDesc: 'An easy family walk up the Vièze, the mountain stream that flows through Morgins on the Swiss side of the Portes du Soleil. The Chemin des Ponts follows the water through the woods, over more than thirty little wooden bridges, into the open pastures of the Vallon de They under the Pointe de l’Au. Twenty boards along the way tell the life of the hive and the work of the beekeeper.',
    waterDesc: 'A drinking fountain at the start in Morgins, and the Vièze beside the path most of the way, where your dog can drink. The farm restaurant of the Vieux They at about 2.8 km.',
    dogNotes: 'Keep your dog on a lead in Morgins village and near cows on the They pastures: Troistorrents asks for a lead within the village and control everywhere else, and Valais law asks for a lead near farm animals.',
    tips: 'Start at the Place du 6 Août in Morgins: 9.9 km there and back with 300 m of climb, 2:45 h as the board gives it. For a shorter walk, turn back at the Vieux They farm restaurant at about 2.8 km. Best from May to November, when the snow has gone from the valley.',
    desc: 'From Morgins up the wooded banks of the Vièze, over its wooden footbridges into the Vallon de They, and back the same way: about 9.9 km, 2 h 45.',
    sources: [
      'Troistorrents, Règlement de police (adopted 30 Nov 2015), art. 34 al. 1: dogs held in the built-up area and under control outside it (“les chiens doivent être tenus en localité et être sous contrôle en dehors de celle-ci”)',
      VS_SOURCE,
      geo('no federal hunting reserve, bird reserve, park, wildlife rest zone, moor or floodplain on the line'),
    ],
    links: [
      { label: 'Troistorrents, Règlement de police (2015)', url: TROIS_URL },
      { label: 'Valais veterinary office: dogs and public safety', url: VS_URL },
    ],
    line: { km: 9.9, ascent: 300, time: '2:45' },
    itName: 'Il sentiero delle api lungo la Vièze da Morgins',
    it: {
      gloss: 'una passeggiata tranquilla dal villaggio di Morgins lungo le rive boscose della Vièze, sulle sue tante passerelle di legno e oltre venti pannelli sulle api, fino al Vallon de They, e ritorno per la stessa via',
      desc: 'Da Morgins lungo le rive boscose della Vièze, sulle sue passerelle di legno fino al Vallon de They, e ritorno per la stessa via: circa 9,9 km, 2 h 45.',
      tips: 'Parti dalla Place du 6 Août a Morgins: 9,9 km andata e ritorno con 300 m di dislivello, 2:45 h come indica il portale. Per una passeggiata più breve, torna indietro all’agriturismo del Vieux They a circa 2,8 km. Meglio da maggio a novembre, quando la neve ha lasciato la valle.',
      terrainType: 'Sentiero nel bosco lungo il torrente con passerelle di legno, e strade d’alpeggio',
      shadeDesc: 'Quasi tutto all’ombra dei boschi di abeti lungo la Vièze, con tratti aperti sui pascoli di They.',
      terrainDesc: 'Una facile passeggiata per famiglie lungo la Vièze, il torrente di montagna che attraversa Morgins sul versante svizzero delle Portes du Soleil. Il Chemin des Ponts segue l’acqua nel bosco, su più di trenta piccoli ponti di legno, fino ai pascoli aperti del Vallon de They sotto la Pointe de l’Au. Venti pannelli lungo il percorso raccontano la vita dell’alveare e il lavoro dell’apicoltore.',
      waterDesc: 'Una fontana di acqua potabile alla partenza a Morgins, e la Vièze accanto al sentiero per gran parte del percorso, dove il cane può bere. L’agriturismo del Vieux They a circa 2,8 km.',
      dogNotes: 'Tieni il cane al guinzaglio nel villaggio di Morgins e vicino alle mucche sui pascoli di They: Troistorrents chiede il guinzaglio nell’abitato e il controllo ovunque, e la legge vallesana chiede il guinzaglio vicino agli animali da reddito.',
      startLabel: 'Morgins, il parcheggio della Place du 6 Août accanto alla chiesa, la partenza ufficiale',
      alt: 'Una chiesa in pietra con il tetto in ardesia e un campanile a punta con l’orologio, accanto a un moderno castello di campane in acciaio e aiuole fiorite, sotto un cielo azzurro con un pendio verde e boscoso dietro',
      credit: 'La chiesa di Morgins alla partenza del sentiero delle api',
      start: 'Parti dal parcheggio della Place du 6 Août a Morgins, accanto alla chiesa, dove il primo pannello del sentiero delle api mostra tutto il percorso (gli autobus da Monthey e Troistorrents fermano in paese).',
      sequence: 'Segui i pannelli del sentiero delle api e i cartelli del Chemin des Ponts (percorso locale 6) giù fino alla Vièze. Il sentiero risale dolcemente il torrente nel bosco, attraversandolo più volte su piccole passerelle di legno, oltre la sorgente ferruginosa di Eau Rouge. Dopo circa 2,8 km esce presso l’agriturismo del Vieux They a En They, prende per pochi metri la strada d’alpeggio e prosegue lungo il torrente fino a Sassex. Il sentiero finisce al suo ultimo pannello, a circa 4,9 km da Morgins, sotto la stazione di fecondazione delle api di Tovassière. Torna per la stessa via a Morgins.',
      switches: 'Dalla Place du 6 Août giù alla Vièze sul Chemin des Ponts (percorso 6); in salita lungo il torrente sulle passerelle di legno, oltre la sorgente di Eau Rouge; presso l’agriturismo del Vieux They a En They dopo 2,8 km; avanti lungo il torrente fino a Sassex; l’ultimo pannello del sentiero delle api sotto Tovassière, il punto di ritorno; ritorno per la stessa via.',
      hazards: [
        'Le passerelle di legno e il sentiero lungo il torrente possono essere scivolosi dopo la pioggia: tieni il cane vicino sui ponti',
        COWS_IT,
      ],
    },
  },
  {
    id: 'dents-du-midi-champoussin-frachette',
    oa: 805147113,
    source: RDM,
    name: 'Légende de Frâchette loop above Champoussin',
    slug: 'champoussin-legende-de-frachette-loop',
    gloss: 'a family story trail from the Frâchette shelter above Val-d’Illiez over the pastures to the alp restaurants of Chez Gaby, down through the hamlet of Champoussin and back up through the woods, facing the Dents du Midi',
    pageName: 'Légende de Frâchette',
    loop: true,
    quote: 'Distanza 6,3 km · Durata 2:30 h · Salita 360 m · Discesa 360 m · Media · “Frâchette - Chez Gaby - Fattoria Gaby - Cappella - Le Virage - Sur Crête - Frâchette”',
    area: 'Frâchette shelter – Gouille aux Sangliers – Chez Gaby – La Ferme à Gaby – Champoussin chapel – Le Virage – Sur Crête – Frâchette (Val-d’Illiez)',
    km1: 6.3,
    distance: 6.3,
    elevation: 360,
    hours: '2.5',
    comment: 'Commune: Val-d’Illiez (Champoussin). The line crosses the Champoussin wildlife rest zone (no. 134.0, 1 Dec – 15 Apr: stay on the marked route, dogs on a lead) and the federal fen Champoussin (no. 2027) on the path (geo.admin.ch identify); no hunting reserve, bird reserve or park. Roads: the Route de Champoussin through the hamlet, 1.66 km (unclassified, 27%, under half: hamlet lanes rule), and 40 m of service lane; the rest is alp track and path. OSM mountain_hiking (T2) 1.1 km of 6.3 km, the climb back from Sur Crête: caution line. Board grade Media. The page says the trail is open all year with snowshoes in winter; ORMA keeps the snow-estimate season. Dog rules: Val-d’Illiez publishes no police regulation online; Valais LALPA art. 30 (lead in built-up areas and near farm animals) and the rest-zone lead in winter.',
    routeText: 'Official 6.3 km loop from the Frâchette shelter by Chez Gaby and Champoussin, as Région Dents du Midi publishes it on Outdooractive (360 m up and down, 2:30 h, Media), on the board’s own line.',
    startLabel: 'The Frâchette shelter, just before Champoussin, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Frâchette shelter, on the road just before you reach Champoussin, the board’s start; the small wooden boards of the Légende de Frâchette mark the whole loop.',
      sequence: 'Walk towards the Croix de l’Aiguille as far as the Gouille aux Sangliers pond, then turn right towards the Chez Gaby 1670 restaurant, reached after about 1.8 km. Go down past La Ferme à Gaby and the chapel through the hamlet of Champoussin, on the Route de Champoussin, to the Le Virage restaurant. Keep going down to Sur Crête, then climb back through the woods on a mountain path to the Frâchette shelter.',
      switches: 'From the Frâchette shelter towards the Croix de l’Aiguille; right at the Gouille aux Sangliers towards Chez Gaby 1670 (about 1.8 km); down past La Ferme à Gaby and the chapel through Champoussin to Le Virage; on down to Sur Crête; back up through the woods to the Frâchette shelter.',
    },
    routeNumbers: 'From the Frâchette shelter, the signed Légende de Frâchette story trail by Chez Gaby, Champoussin and Sur Crête and back to the shelter, as Région Dents du Midi describes it.',
    shapeNote: 'A loop, as the board describes and draws it: from the Frâchette shelter up to Chez Gaby, down through Champoussin to Sur Crête and back up to the shelter (6.3 km, 360 m of climb, 2:30 h).',
    elevationText: 'Official loop: 6.3 km, 360 m up and 360 m down, 2:30 h, Media, between 1,411 m and 1,684 m (Région Dents du Midi SA, Outdooractive 805147113). The stored line follows the board’s own line.',
    photo: {
      platform: 'commons',
      file: 'Dents du midi Champoussin.jpg',
      local: 'champoussin-dents-du-midi-view.jpg',
      src: 'chablais-1/img/champoussin-dents-du-midi-view.jpg',
      creator: 'Christian David',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '25 August 2020',
      distance: 35,
      credit: 'The Dents du Midi seen from Champoussin, on the walk',
      alt: 'The jagged grey limestone wall of the Dents du Midi in evening light, with small patches of snow, above green wooded slopes and pastures under a blue sky',
    },
    shade: 54,
    heat: 'moderate',
    hazards: [
      'About 1.1 km is a mountain path (T2), the climb back through the woods from Sur Crête: wear proper shoes and take it slowly with your dog',
      COWS,
    ],
    terrainType: 'Alp tracks, pasture paths, a hamlet lane and a woodland mountain path',
    shadeDesc: 'Half in the open on the sunny pastures of Champoussin, half in the woods on the way down and back up.',
    terrainDesc: 'A short story trail on the sunny shelf of Champoussin, high above the Val d’Illiez, made with the schoolchildren of the valley around Frâchette, a little girl of their own invention. It crosses open pastures and alp tracks to the farm restaurants of Chez Gaby, drops through the old chalets of the hamlet, and comes back through the woods, with the long wall of the Dents du Midi across the valley almost all the way.',
    waterDesc: 'No fountain or stream is mapped on the loop; the restaurants at Chez Gaby, about 1.8 km, and in Champoussin serve walkers. Carry water for your dog on warm days.',
    dogNotes: 'Keep your dog on a lead in Champoussin and near cows on the pastures, as Valais law asks; from 1 December to 15 April the Champoussin wildlife rest zone also asks for a lead and for walkers to stay on the marked route.',
    tips: 'Start at the Frâchette shelter just before Champoussin: a 6.3 km loop with 360 m of climb, 2:30 h as the board gives it. Children can follow the wooden boards of the story and the quiz on the way.',
    desc: 'From the Frâchette shelter over the pastures to Chez Gaby, down through Champoussin and back up through the woods, facing the Dents du Midi: about 6.3 km, 2 h 30.',
    sources: [
      VS_SOURCE,
      geo('the line crosses the Champoussin wildlife rest zone (no. 134.0, 1 December – 15 April: “durchqueren nur auf eingezeichneter Route, Hunde an der Leine führen”) and the federal fen Champoussin (no. 2027); no hunting reserve, bird reserve or park'),
      'Val-d’Illiez publishes no police regulation with a dog article online (searched 2 Dec 2026); the cantonal rule applies',
    ],
    links: [
      { label: 'Valais veterinary office: dogs and public safety', url: VS_URL },
    ],
    line: { km: 6.3, ascent: 360, time: '2:30' },
    itName: 'Anello della Leggenda di Frâchette sopra Champoussin',
    it: {
      gloss: 'un sentiero-racconto per famiglie dal rifugio di Frâchette sopra la Val d’Illiez, sui pascoli fino ai ristoranti d’alpeggio di Chez Gaby, giù per la frazione di Champoussin e di nuovo su nel bosco, davanti ai Dents du Midi',
      desc: 'Dal rifugio di Frâchette sui pascoli fino a Chez Gaby, giù per Champoussin e di nuovo su nel bosco, davanti ai Dents du Midi: circa 6,3 km, 2 h 30.',
      tips: 'Parti dal rifugio di Frâchette poco prima di Champoussin: un anello di 6,3 km con 360 m di dislivello, 2:30 h come indica il portale. I bambini possono seguire i pannelli di legno della storia e il quiz lungo il percorso.',
      terrainType: 'Strade d’alpeggio, sentieri nei pascoli, una stradina di frazione e un sentiero di montagna nel bosco',
      shadeDesc: 'Metà all’aperto sui pascoli soleggiati di Champoussin, metà nel bosco in discesa e nella risalita.',
      terrainDesc: 'Un breve sentiero-racconto sul ripiano soleggiato di Champoussin, alto sopra la Val d’Illiez, creato con gli scolari della valle attorno a Frâchette, una bambina inventata da loro. Attraversa pascoli aperti e strade d’alpeggio fino agli agriturismi di Chez Gaby, scende tra i vecchi chalet della frazione e torna nel bosco, con la lunga muraglia dei Dents du Midi sull’altro lato della valle quasi per tutto il percorso.',
      waterDesc: 'Sull’anello non risultano fontane né ruscelli; i ristoranti di Chez Gaby, a circa 1,8 km, e di Champoussin accolgono gli escursionisti. Nelle giornate calde porta acqua per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio a Champoussin e vicino alle mucche sui pascoli, come chiede la legge vallesana; dal 1° dicembre al 15 aprile anche la zona di quiete per la fauna di Champoussin chiede il guinzaglio e di restare sul percorso segnato.',
      startLabel: 'Il rifugio di Frâchette, poco prima di Champoussin, la partenza ufficiale',
      alt: 'La frastagliata muraglia di calcare grigio dei Dents du Midi nella luce della sera, con piccole chiazze di neve, sopra pendii verdi boscosi e pascoli sotto un cielo azzurro',
      credit: 'I Dents du Midi visti da Champoussin, sul percorso',
      start: 'Parti dal rifugio di Frâchette, sulla strada poco prima di arrivare a Champoussin, la partenza indicata dal portale; i piccoli pannelli di legno della Leggenda di Frâchette segnano tutto l’anello.',
      sequence: 'Cammina in direzione della Croix de l’Aiguille fino allo stagno della Gouille aux Sangliers, poi svolta a destra verso il ristorante Chez Gaby 1670, che raggiungi dopo circa 1,8 km. Scendi oltre La Ferme à Gaby e la cappella attraverso la frazione di Champoussin, sulla Route de Champoussin, fino al ristorante Le Virage. Continua a scendere fino a Sur Crête, poi risali nel bosco su un sentiero di montagna fino al rifugio di Frâchette.',
      switches: 'Dal rifugio di Frâchette verso la Croix de l’Aiguille; a destra alla Gouille aux Sangliers verso Chez Gaby 1670 (circa 1,8 km); giù oltre La Ferme à Gaby e la cappella attraverso Champoussin fino a Le Virage; avanti in discesa fino a Sur Crête; risalita nel bosco fino al rifugio di Frâchette.',
      hazards: [
        'Circa 1,1 km è un sentiero di montagna (T2), la risalita nel bosco da Sur Crête: porta scarpe adatte e procedi con calma con il cane',
        COWS_IT,
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Chablais batch 1 (Région Dents du Midi)',
  at: '2026-12-03T14:00:00.000Z',
  source: { ...RDM, header: () => 'Chablais batch 1, walks from Région Dents du Midi on Outdooractive' },
  countNote: 'with the first Val d’Illiez walks: the bee trail at Morgins and the Frâchette loop at Champoussin.',
  walks,
};

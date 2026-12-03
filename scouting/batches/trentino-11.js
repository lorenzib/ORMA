// Trentino batch 11, the guide folds re-drawn from the 2–3 December 2026 rescreen of Outdooractive tours: walks whose
// board line goes out and back over part of itself, which the shape check refused until the doubled stretches are
// declared. APT Trento (Passo Cimirlo – Chegul loop on the Marzola). Not a winter walk by height (1,339 m), but low.
// The page has no Stato line and no closure notice.
// Of the nine re-drawn folds: held for photos (no frame of the path or a named point on the line): Dal Campel alla
// Cima Calisio, Trekking Civezzano – Cima Calisio, Trekking al Monte Calisio, Sentiero dell'acqua, Baselga –
// Montagnaga cycle path; held for roads, Vigo – San Giuseppe (lanes 79%) and Becco della Ceriola (SP25 600 m); held
// for an unread condition notice on the page, Lago di Serraia – Lago delle Piazze. Photo-only holds go to the
// backoffice sheet. With this batch the Trentino Outdooractive pool is done.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const TRENTO_APT = {
  name: 'APT Trento',
  publisher: 'APT Trento (on Outdooractive)',
  operator: 'Azienda per il Turismo Trento, Monte Bondone, Valle dei Laghi',
  authority: 'Azienda per il Turismo Trento, Monte Bondone, Valle dei Laghi',
  portal: 'APT Trento on Outdooractive',
};
const TRENTO_REG = 'https://www.comune.trento.it/content/download/2668/43686/file/A12_Regolamento_di_Polizia_urbana.pdf';
const BYSA3 = { platform: 'commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const img = file => ({ local: file, src: `trentino-11/img/${file}` });

const walks = [
  {
    id: 'cimirlo-chegul',
    oa: 804285667,
    source: TRENTO_APT,
    name: 'Chegul loop from the Passo Cimirlo',
    slug: 'chegul-passo-cimirlo-marzola',
    gloss: 'a loop on the Marzola above Trento from the Passo Cimirlo, up the steep SAT path 411 along the 19th-century Austrian line of trenches and forts to the Chegul, looking over the Valsugana and the Lago di Caldonazzo, and down on SAT 413 past the Fontana dei Gai and the Busa Granda',
    pageName: 'Dal Cimirlo al Chegul',
    loop: true,
    quote: 'Distanza 10 km · Durata 4:00 h · Salita 607 m · Discesa 607 m · Difficoltà Media · “Da qui con il sentiero 455 si torna al passo del Cimirlo”',
    area: 'Passo Cimirlo – Gratarola – Chegul – Fontana dei Gai – Busa Granda (Trento, Marzola)',
    km1: 10,
    distance: 10,
    elevation: 607,
    hours: '4',
    comment: 'A lollipop, as the board draws it: SAT 455 from the Passo Cimirlo both ways, with the loop over the Chegul between (the page’s directions: out on 455, back “con il sentiero 455”). Declared: the 455 stem walked twice and a 79 m step at the Passo Cimirlo to the start of the path. Commune: Trento for the whole line (Regolamento di polizia urbana, Art. 42 c.1 b: dogs on a lead along streets and places open to the public, at most 1.5 m in urban areas and places open to the public): lead line. No park, reserve or Natura 2000 site on the line. Roads: none (the Strada per Maranza and Via Eremo crossed at the pass, about 50 m; lanes 1%). Grade Media, E (“su sentieri e tracce”); the board calls SAT 411 steep and the Gratarola stretch demanding; OSM marks 2.3 km of it mountain_hiking (T2): caution line. The Chegul is a line of First World War-era positions and trenches: hazard line. The board says there are no fountains or refreshment points on the way: water line. High point 1,339 m.',
    startLabel: 'The Passo Cimirlo above Povo, Trento, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Passo Cimirlo (730 m), above Povo on the road from Trento to the Marzola. There is a drinking fountain at the pass.',
      sequence: 'From the Passo Cimirlo take SAT path 455. Then go on up the steep SAT path 411, where the fortified line of the third sector ran. After the demanding stretch of the Gratarola you reach the Chegul (not the cross), with the trenches and positions that look over the Valsugana. At the Spiaz dele Sedole take SAT path 413, which drops to the Fontana dei Gai and then on down to the Busa Granda. From there SAT path 455 leads back to the Passo Cimirlo.',
      switches: 'SAT 455 from the Passo Cimirlo; the steep SAT 411 up the line of the forts; the Gratarola; the Chegul and its positions; SAT 413 at the Spiaz dele Sedole, down past the Fontana dei Gai to the Busa Granda; SAT 455 back to the Passo Cimirlo.',
    },
    routeNumbers: 'From the Passo Cimirlo, SAT 455 and SAT 411 up past the Gratarola to the Chegul, then SAT 413 down past the Fontana dei Gai to the Busa Granda and SAT 455 back to the Passo Cimirlo.',
    shapeNote: 'A lollipop, as APT Trento draws it: SAT 455 out of the Passo Cimirlo and back into it, with the loop over the Chegul between (10 km, 4:00 h).',
    elevationText: 'Official: 10 km loop, 607 m up and down, 4:00 h, Media, between 732 m and 1,339 m (APT Trento on Outdooractive).',
    sideTrips: [
      { km: 0.13, note: 'A few metres up the Strada per Maranza at the Passo Cimirlo to the start of SAT 455, and back.' },
    ],
    walkedTwice: [
      { from: 0.14, to: 1.54, note: 'SAT 455 from the Passo Cimirlo on the way out, as the page’s directions go (“Partendo dal passo del Cimirlo si prende il sentiero 455”).' },
      { from: 8.85, to: 10.24, note: 'The same SAT 455 back to the Passo Cimirlo (“Da qui con il sentiero 455 si torna al passo del Cimirlo”).' },
    ],
    photo: {
      ...BYSA3, ...img('trentino-804285667.jpg'),
      file: 'Trento-Passo Cimirlo-view.jpg',
      creator: 'Matteo Ianeselli',
      date: '9 December 2009',
      distance: 4,
      credit: 'The Passo Cimirlo, with its name sign, at the start of the walk',
      alt: 'Houses and chalets on a wooded slope below a rocky, pine-topped ridge in low winter sun, with a road bend and a wooden sign for the Passo Cimirlo in front',
    },
    shade: 70,
    heat: 'moderate',
    hazards: [
      'APT Trento grades the walk Media and calls SAT 411 steep, with a demanding stretch at the Gratarola; OSM marks it as a mountain path (T2): wear proper shoes and take it slowly with your dog',
      'The Chegul is lined with old trenches and gun positions on the edge of the slope over the Valsugana: keep your dog on its lead and out of them',
    ],
    terrainType: 'Woodland paths and forest road',
    shadeDesc: 'Mostly in the wood of the Marzola; the Chegul and a few viewpoints are open.',
    terrainDesc: 'A loop round one of the main tops of the Marzola, the mountain just east of Trento, where the Austrians built a 19th-century defensive line of trenches and forts to protect the city. The paths run through the wood and open out at times, with wide views over the Valsugana and the Lago di Caldonazzo.',
    waterDesc: 'The board says there are no fountains or refreshment points along the way: fill up at the fountain at the Passo Cimirlo and carry water and a bowl for your dog.',
    tips: 'Start at the Passo Cimirlo: 10 km round with 607 m of climb, about 4 h. Bring food and water: there is nowhere to stop on the way.',
    desc: 'A loop on the Marzola above Trento from the Passo Cimirlo, up the steep path along the old Austrian defensive line to the Chegul and its positions over the Valsugana, and down past the Fontana dei Gai. 10 km, about 4 h.',
    dogNotes: 'Keep your dog on a lead of at most 1.5 m: Trento’s police regulation requires one along streets and places open to the public.',
    sources: ['Comune di Trento, Regolamento di polizia urbana, Art. 42 “Cani”, c. 1 b: dogs are led on a lead along streets and other places that are public or open to the public; in urban areas and places open to the public the lead is at most 1.5 m'],
    links: [{ label: 'Comune di Trento, Regolamento di polizia urbana (PDF), Art. 42', url: TRENTO_REG }],
    line: { km: 10, ascent: 607, time: '4:00', thereAndBack: false },
    itName: 'Anello del Chegul dal Passo Cimirlo',
    it: {
      gloss: 'un anello sulla Marzola sopra Trento dal Passo Cimirlo, su per il ripido sentiero SAT 411 lungo la linea ottocentesca austriaca di trincee e forti fino al Chegul, affacciato sulla Valsugana e sul lago di Caldonazzo, e discesa sul SAT 413 per la Fontana dei Gai e la Busa Granda',
      desc: 'Un anello sulla Marzola sopra Trento dal Passo Cimirlo, su per il ripido sentiero lungo la vecchia linea difensiva austriaca fino al Chegul e alle sue postazioni sulla Valsugana, e discesa per la Fontana dei Gai. 10 km, circa 4 h.',
      tips: 'Parti dal Passo Cimirlo: 10 km ad anello con 607 m di dislivello, circa 4 h. Porta con te bevande e alimenti: lungo il percorso non ci sono punti ristoro.',
      terrainType: 'Sentieri nel bosco e strada forestale',
      shadeDesc: 'Quasi tutto nel bosco della Marzola; il Chegul e alcuni punti panoramici sono scoperti.',
      terrainDesc: 'Un anello che abbraccia una delle principali cime della Marzola, la montagna appena a est di Trento, dove correva la linea difensiva ottocentesca di trincee e forti costruita dagli austriaci per proteggere la città. I sentieri corrono nel bosco e si aprono a tratti, con ampie e panoramiche vedute sulla Valsugana e sul lago di Caldonazzo.',
      waterDesc: 'Lungo il percorso non ci sono punti ristoro o fontane, come avverte l’APT: riempi le borracce alla fontanella del Passo Cimirlo e porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio, lungo al massimo 1,5 m: il regolamento di polizia urbana di Trento lo richiede lungo le vie e nei luoghi aperti al pubblico.',
      startLabel: 'Il Passo Cimirlo sopra Povo, a Trento, la partenza ufficiale',
      alt: 'Case e chalet su un pendio boscoso sotto una cresta rocciosa coperta di pini nel basso sole invernale, con una curva della strada e un cartello di legno del Passo Cimirlo in primo piano',
      credit: 'Il Passo Cimirlo, con il suo cartello, alla partenza del percorso',
      start: 'Parti dal Passo Cimirlo (730 m), sopra Povo sulla strada da Trento alla Marzola. Al passo c’è una fontanella.',
      sequence: 'Dal Passo Cimirlo prendi il sentiero 455. Prosegui poi sul ripido sentiero 411, dove passava la linea fortificata del III settore. Dopo l’impegnativo tratto della Gratarola giungi al Chegul (non alla croce), con gli stoi e le postazioni che guardano verso la Valsugana. Giunto allo Spiaz dele Sedole prendi il sentiero 413 che scende verso la Fontana dei Gai e poi fino alla Busa Granda. Da qui con il sentiero 455 torni al Passo Cimirlo.',
      switches: 'Il SAT 455 dal Passo Cimirlo; il ripido SAT 411 lungo la linea dei forti; la Gratarola; il Chegul e le sue postazioni; il SAT 413 allo Spiaz dele Sedole, giù per la Fontana dei Gai fino alla Busa Granda; il SAT 455 fino al Passo Cimirlo.',
      hazards: [
        'L’APT Trento classifica il percorso Media e descrive il sentiero 411 come ripido, con il tratto impegnativo della Gratarola; OSM lo segna come sentiero di montagna (T2): porta scarpe adatte e procedi con calma insieme al cane',
        'Il Chegul è segnato da vecchie trincee e postazioni sul bordo del pendio verso la Valsugana: tieni il cane al guinzaglio e fuori da esse',
      ],
    },
  },
];

for (const w of walks) {
  w.page = OA(w.oa);
  w.source = {
    ...w.source,
    pageLabel: x => `${w.source.name}, “${x.pageName}” (Outdooractive tour ${x.oa}, with figures, directions and line)`,
    guideLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive, route description)`,
    linkLabel: x => `${w.source.name}, ${x.pageName} (Outdooractive)`,
  };
}

module.exports = {
  batch: 'Trentino batch 11 (Chegul loop from the Passo Cimirlo)',
  at: '2026-12-03T13:00:00.000Z',
  source: { ...TRENTO_APT, tag: 'tourist board', header: () => 'Trentino batch 11, board walks on Outdooractive' },
  countNote: 'with one Trentino walk: the Chegul loop from the Passo Cimirlo on the Marzola.',
  walks,
};

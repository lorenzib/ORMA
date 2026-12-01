// Lombardy batch (in-Lombardia re-screen of 30 November 2026): walks from in-Lombardia, the
// official tourism portal of Regione Lombardia, that pass the 18–28 November rules.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const PARK_CURONE = 'Parco regionale di Montevecchia e della Valle del Curone, Regolamento di fruizione (in force 3 March 2022), art. 1.2 and 4.1: dogs must always be on a non-extendable lead of at most 1.5 m throughout the park, and art. 4.2 keeps them out of streams, springs and ponds. Since L.R. Lombardia 29 April 2024 n. 7 (art. 3) the park takes in the former PLIS Monte di Brianza land in Valgreghentino; the park’s adopted 2026 plan names Dozio and the sanctuary of the Madonna di Częstochowa inside it and repeats the lead rule (NTA art. 22 c.5 f)';
const OLGINATE = 'Comune di Olginate, Regolamento di Polizia Urbana (2008), art. 35 on dogs in public places: the published scan lists only the exemptions, so the park rule and the Italian national rule (a lead of at most 1.5 m in places open to the public and a muzzle carried) apply on the Consonno side';
const VALGREGHENTINO = 'Comune di Valgreghentino: no police or animal regulation with a dog rule is published (Amministrazione trasparente, Atti generali and Atti normativi lists, checked 30 November 2026)';
const N2000 = 'Natura 2000: the line crosses no special area of conservation; the park’s two ZSC (IT2030006 Valle Santa Croce e Curone, IT2030007 Lago di Sartirana) are elsewhere';
const PARK_LINK = { label: 'Parco di Montevecchia e della Valle del Curone: Regolamento di fruizione (PDF)', url: 'https://www.parcocurone.it/files/gestione/regolamento_fruizione/testo%20Regolamento%20Fruzione%20post%20appr.%20modifiche%20CdP24.01.2022_definitivo.pdf' };
const LR_LINK = { label: 'L.R. Lombardia 29 April 2024 n. 7 (park boundaries, PDF)', url: 'https://www.parcobarro.lombardia.it/wp-content/uploads/2024/05/Lm_29042024_7.pdf' };

const walks = [
  {
    id: 'lecco-valgreghentino-monte-di-brianza',
    name: 'Monte di Brianza loop from Valgreghentino',
    slug: 'monte-di-brianza-loop-valgreghentino',
    gloss: 'old mule tracks and forest tracks round the Monte di Brianza, past the sanctuary of Dozio and the ghost village of Consonno',
    page: 'https://www.in-lombardia.it/itinerari/da-valgreghentino-intorno-al-monte-di-brianza',
    pageName: 'Da Valgreghentino intorno al Monte di Brianza',
    quote: 'Durata/Lunghezza 2,30 ore 8km · Dislivello Salita: 380m · Difficoltà Media · “una palina sulla destra indica la direzione per Consonno, segnavia n. 9”',
    loop: true,
    area: 'Valgreghentino – Dozio – Consonno – Serigola',
    km1: 8,
    distance: 8,
    elevation: 380,
    hours: '2.5',
    comment: 'Communes: Valgreghentino (no dog rule published) and Olginate (Consonno, Serigola; Polizia Urbana art. 35). Park: Parco regionale di Montevecchia e della Valle del Curone on the Valgreghentino side since L.R. 7/2024, lead everywhere in the park. No Natura 2000 site. Roads: about 2.8 km of quiet hamlet lanes (34%), 40 m on the SP57, crossed; no tertiary road over 300 m (hamlet-lanes rule of 18 November 2026). No T2 or harder on OSM.',
    startLabel: 'The car park on via Monsignor Gilardi in Valgreghentino, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park on via Monsignor Gilardi in Valgreghentino, below the hamlet of Molinello, the start the portal gives.',
      sequence: 'Cross the bridge over the Greghentino stream and climb the cobbled lane to Molinello Superiore, then the old mule track on the left, past the stone plaques of the Rosary, up to the restored terraces of Ganzola and the sanctuary of the Madonna di Częstochowa. Go on left into Dozio, past its big wash-house, and up the cobbled lane to the junction where a signpost points right to Consonno on path 9. Follow the forest track along the hillside for about 2 km through the Val de’ Vai to the ruins of Consonno. At the road turn right to the church of San Maurizio, then left along the road under the rusty signs to the ruined Pavesino hotel, with its view over the Adda valley. Just past it turn right on the path down through the woods for about 2 km to Serigola. Past Serigola, by the little chapel, take the cobbled track beside the road to Bornedo; at the first houses of Molino take the narrow lane right, then the mule track among the terraces to Parzano. Turn right up to the frescoed wash-house, follow the path along a green fence to Ospedaletto and its ossuary chapel, and at the wash-house at the start of Ospedaletto turn right back to the car park.',
      switches: 'Bridge over the Greghentino and cobbled lane to Molinello Superiore; old mule track past the Rosary plaques to Ganzola and the sanctuary of the Madonna di Częstochowa; through Dozio and up the cobbled lane to the path 9 signpost; forest track along the hillside through the Val de’ Vai to Consonno; right to San Maurizio, left along the road to the ruined Pavesino hotel; right on the path down through the woods to Serigola; cobbled track to Bornedo, lane and mule track through the terraces to Parzano; path along the fence to Ospedaletto and back to the car park.',
    },
    routeNumbers: 'From Valgreghentino, follow the old mule track up to Dozio, then path 9 along the hillside to Consonno; from Consonno the portal’s line comes down by unnumbered paths, lanes and mule tracks through Serigola, Bornedo, Parzano and Ospedaletto back to the start.',
    shapeNote: 'A loop, as the portal describes it: up to Dozio, round the Monte di Brianza to Consonno, and down through the terraced hamlets of Serigola, Parzano and Ospedaletto back to Valgreghentino.',
    elevationText: 'Official: 8 km, 380 m of climb, 2 h 30 (in-Lombardia). Between about 280 m and 650 m on the line.',
    photo: {
      platform: 'commons',
      file: 'Panorama da Consonno - panoramio.jpg',
      local: 'lecco-consonno-panorama.jpg',
      src: require('os').homedir() + '/orma-wt/lombardy-il-2-photos/lecco-consonno-panorama.jpg',
      creator: 'Joe Mauri',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      date: '21 August 2010',
      distance: 25,
      credit: 'The view from Consonno over the Brianza hills and the Adda valley, on the walk',
      alt: 'A wide summer view from a wooded hilltop over green hills and villages in a valley, with mountains on the horizon under white clouds',
    },
    shade: 57,
    heat: 'moderate',
    hazards: [
      'Consonno is a ruined, private ghost village: stay on the road and the path, and keep your dog out of the buildings, which are unsafe and closed',
      'About a third of the walk is on quiet hamlet lanes open to cars, and the walk crosses the SP57 once: keep your dog close',
      'Dogs must stay out of streams and springs in the Montevecchia–Curone park',
    ],
    terrainType: 'Cobbled mule tracks, forest tracks, woodland paths and hamlet lanes',
    shadeDesc: 'More than half in chestnut and robinia woods along the hillside; the terraces, Dozio and Consonno are open.',
    terrainDesc: 'A loop on the low Monte di Brianza above the Adda valley: old cobbled mule tracks and terraces, a forest track along the hillside, the ruins of the 1960s pleasure town of Consonno, and terraced hamlets on the way down.',
    waterDesc: 'No drinking water is mapped on the line (OSM); the wash-houses in Dozio and Parzano are not drinking water. Bring water and a bowl for your dog.',
    dogNotes: 'Keep your dog on a non-extendable lead of at most 1.5 m: the Montevecchia–Curone park requires one everywhere in the park, which covers the Valgreghentino and Dozio side, and keeps dogs out of streams and springs. Keep your dog close on the lanes and away from the ruins at Consonno.',
    tips: 'Start at the via Monsignor Gilardi car park in Valgreghentino: 8 km and 380 m of climb, about 2 h 30 as the portal gives. It is low enough to walk all year; go on a clear day for the view of the Resegone from above Dozio and over the Adda valley from Consonno.',
    desc: 'A loop on the low Monte di Brianza above the Adda valley, up old mule tracks past the sanctuary of Dozio, along the hillside on path 9 to the ghost village of Consonno, and down through terraced hamlets. 8 km, about 2 h 30.',
    sources: [PARK_CURONE, VALGREGHENTINO, OLGINATE, N2000],
    links: [PARK_LINK, LR_LINK],
    line: { gpx: 'https://www.in-lombardia.it/sites/default/files/itinerari/gpx/185230/setNametrackijvx232dcbzjf5mjdt25hsqmncd6v03j.gpx', km: 8, ascent: 380, time: '2:30' },
    itName: 'Anello del Monte di Brianza da Valgreghentino',
    it: {
      gloss: 'vecchie mulattiere e strade forestali intorno al Monte di Brianza, oltre il santuario di Dozio e il borgo fantasma di Consonno',
      desc: 'Un anello sul basso Monte di Brianza sopra la valle dell’Adda, su per vecchie mulattiere oltre il santuario di Dozio, a mezza costa sul segnavia 9 fino al borgo fantasma di Consonno e giù tra le frazioni terrazzate. 8 km, circa 2 h 30.',
      tips: 'Parti dal parcheggio di via Monsignor Gilardi a Valgreghentino: 8 km e 380 m di dislivello, circa 2 h 30 come indica il portale. È abbastanza basso da percorrerlo tutto l’anno; scegli una giornata limpida per la vista sul Resegone sopra Dozio e sulla valle dell’Adda da Consonno.',
      terrainType: 'Mulattiere acciottolate, strade forestali, sentieri nel bosco e stradine di frazione',
      shadeDesc: 'Più di metà nei boschi di castagno e robinia lungo il versante; i terrazzamenti, Dozio e Consonno sono aperti.',
      terrainDesc: 'Un anello sul basso Monte di Brianza sopra la valle dell’Adda: vecchie mulattiere acciottolate e terrazzamenti, una strada forestale a mezza costa, le rovine della città dei balocchi di Consonno degli anni Sessanta e le frazioni terrazzate in discesa.',
      waterDesc: 'Sul percorso non c’è acqua potabile segnata (OSM); i lavatoi di Dozio e Parzano non sono acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio non estensibile di al massimo 1,5 m: il Parco di Montevecchia e della Valle del Curone lo richiede ovunque nel parco, che comprende il versante di Valgreghentino e Dozio, e non ammette i cani in torrenti e sorgenti. Tienilo vicino sulle stradine e lontano dalle rovine di Consonno.',
      startLabel: 'Il parcheggio di via Monsignor Gilardi a Valgreghentino, la partenza ufficiale',
      alt: 'Un ampio panorama estivo da una collina boscosa su colline verdi e paesi in una valle, con le montagne all’orizzonte sotto nuvole bianche',
      credit: 'La vista da Consonno sulle colline della Brianza e sulla valle dell’Adda, lungo il percorso',
      start: 'Parti dal parcheggio di via Monsignor Gilardi a Valgreghentino, sotto la frazione di Molinello, la partenza indicata dal portale.',
      sequence: 'Attraversa il ponte sul torrente Greghentino e sali per l’acciottolato fino a Molinello Superiore, poi prendi a sinistra la vecchia mulattiera, oltre le lapidi del Rosario, fino ai terrazzamenti recuperati di Ganzola e al santuario della Madonna di Częstochowa. Prosegui a sinistra in Dozio, oltre il grande lavatoio, e sali per l’acciottolato fino al bivio dove una palina indica a destra Consonno, segnavia 9. Segui la strada forestale a mezza costa per circa 2 km attraverso la Val de’ Vai fino alle rovine di Consonno. Alla strada svolta a destra verso la chiesa di San Maurizio, poi a sinistra lungo la strada sotto le vecchie insegne arrugginite fino all’hotel in rovina Pavesino, con la vista sulla valle dell’Adda. Appena oltre svolta a destra sul sentiero che scende nel bosco per circa 2 km fino a Serigola. Oltre Serigola, alla cappella mariana, prendi l’acciottolato accanto alla strada fino a Bornedo; alle prime case di Molino prendi a destra la stradina stretta, poi la mulattiera tra i terrazzamenti fino a Parzano. Svolta a destra e sali al lavatoio affrescato, segui il sentiero lungo una recinzione verde fino a Ospedaletto e alla cappella dell’ossario, e al lavatoio all’inizio di Ospedaletto svolta a destra e torna al parcheggio.',
      switches: 'Ponte sul Greghentino e acciottolato fino a Molinello Superiore; vecchia mulattiera oltre le lapidi del Rosario fino a Ganzola e al santuario della Madonna di Częstochowa; attraverso Dozio e su per l’acciottolato fino alla palina del segnavia 9; strada forestale a mezza costa nella Val de’ Vai fino a Consonno; a destra verso San Maurizio, a sinistra lungo la strada fino all’hotel in rovina Pavesino; a destra sul sentiero in discesa nel bosco fino a Serigola; acciottolato fino a Bornedo, stradina e mulattiera tra i terrazzamenti fino a Parzano; sentiero lungo la recinzione fino a Ospedaletto e ritorno al parcheggio.',
      hazards: [
        'Consonno è un borgo fantasma privato e in rovina: resta sulla strada e sul sentiero e tieni il cane fuori dagli edifici, pericolanti e chiusi',
        'Circa un terzo del percorso è su stradine di frazione tranquille aperte alle auto, e il percorso attraversa una volta la SP57: tieni il cane vicino',
        'Nel Parco di Montevecchia e della Valle del Curone i cani non possono entrare in torrenti e sorgenti',
      ],
    },
  },
];

module.exports = {
  batch: 'Lombardy batch (in-Lombardia re-screen)',
  at: '2026-11-30T18:00:00.000Z',
  source: {
    portal: 'in-Lombardia, the official tourism portal of Regione Lombardia',
    publisher: 'Regione Lombardia, in-Lombardia',
    operator: 'in-Lombardia (Regione Lombardia)',
    authority: 'Regione Lombardia (in-Lombardia)',
    tag: 'regional tourism portal',
    name: 'in-Lombardia',
    header: () => 'Lombardy, in-Lombardia re-screen of 30 November 2026 under the 18–28 November rules',
    pageLabel: w => `in-Lombardia (Regione Lombardia), “${w.pageName}” (its itinerary page, with figures and GPX)`,
    guideLabel: w => `in-Lombardia, ${w.pageName} (itinerary page)`,
    linkLabel: w => `in-Lombardia, ${w.pageName}`,
  },
  countNote: 'with a Lombardy walk from the in-Lombardia re-screen: the Monte di Brianza loop from Valgreghentino, past Dozio and Consonno.',
  walks,
};

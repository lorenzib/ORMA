// Liguria batch 2 (Parco naturale regionale del Beigua): the Foresta della Deiva nature trail,
// a loop on the forest road above Sassello. The spec node scripts/board-batch.js builds from;
// scouting/BATCH.md explains every field.
'use strict';

const PARK_LEAD = 'Ente Parco del Beigua, “Perché i cani vanno tenuti al guinzaglio nel Parco del Beigua”: dogs must always be on a lead throughout the regional park (Piano Integrato del Parco, Misure Regolamentari Gestionali art. 27.1.2 f; fines of €1,000–10,000 under LR 28/2009 art. 18 c), and in the linked Natura 2000 sites from 31 March to 31 July';
const N2000 = 'Natura 2000 (OSM, protect_class 97; listed on the park’s page): the loop crosses the special area of conservation IT1321313 Foresta della Deiva – Torrente Erro';
const LEAD_LINK = { label: 'Parco del Beigua: why dogs must be on a lead in the park (PDF)', url: 'https://www.parcobeigua.it/pdf/Perche.cani.guinzaglio.nel.Beigua.pdf' };
const EEA_LINK = { label: 'Natura 2000 viewer (EEA)', url: 'https://natura2000.eea.europa.eu/' };

const walks = [
  {
    id: 'liguria-beigua-foresta-deiva',
    parkId: '3436',
    name: 'The Foresta della Deiva loop',
    slug: 'foresta-della-deiva-sassello',
    gloss: 'a wide forest road from Sassello up to Castello Bellavista and round the state forest of the Deiva',
    pageName: 'La foresta della Deiva',
    loop: true,
    quote: 'Partenza: Sassello · Arrivo: Sassello · Tempo di percorrenza: 4 ore · Difficoltà: T - Turistico · Lunghezza: 13 km · Dislivello: 300 m',
    area: 'Sassello – Castello Bellavista – Passo Salmaceto (Foresta della Deiva)',
    km1: 13,
    distance: 13,
    elevation: 300,
    hours: '4',
    comment: `Commune: Sassello. Park: Parco naturale regionale del Beigua (Foresta Demaniale della Deiva), lead everywhere in the park. ${N2000}. Roads: none; the whole walk is the forest road (OSM track) and 300 m of service road. Grade T (Turistico) on the park’s page; no sac_scale on the line. The park’s GPX starts at Castello Bellavista, so the access road from the car park appears as an out-and-back at the start, and the 50 m spur to the villa as a short side trip; both are the park’s own line. Drawn 12.0 km against 13 km published (8%).`,
    startLabel: 'The car park by the Foresta della Deiva sign on the SP334 at Sassello, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Park in the square by the big wooden “Foresta della Deiva” sign on the SP334 del Giovo, just before the old centre of Sassello, as the park describes.',
      sequence: 'Cross the bridge over the Rio del Giovo by the forest keeper’s house (Casa del Parco) and follow the wide forest road up through the spruce and Douglas fir to the saddle at Castello Bellavista, about 30 minutes. Take the right-hand road to walk the loop anticlockwise: across the north slopes past the turn for the Giumenta, then roughly level through the woods to the Passo Salmaceto, and back along the sunny south-east slopes to Castello Bellavista. Go back down the forest road to the car park.',
      switches: 'Bridge over the Rio del Giovo by the Casa del Parco; forest road up to the saddle at Castello Bellavista; right-hand road, loop anticlockwise past the Giumenta turn; Passo Salmaceto; south-east slopes back to Castello Bellavista; forest road down to the car park.',
    },
    routeNumbers: 'From the car park by the Foresta della Deiva sign at Sassello, cross the Rio del Giovo and follow the forest road up to Castello Bellavista, then walk the Anello Deiva (OSM 526F) anticlockwise past the Giumenta turn and the Passo Salmaceto back to the castle, and the forest road down to the car park. The loop has no paint waymarks; arrows mark the main turns.',
    shapeNote: 'The Beigua park publishes this nature trail as a loop from Sassello (13 km, 300 m of climb, 4 h). Its line walks the forest road from the car park up to Castello Bellavista and back down at the end, as the drawn line does.',
    elevationText: 'Official: 13 km, 300 m of climb, 4 h (Parco del Beigua). On the line from about 360 m at the Rio del Giovo to about 650 m at the Passo Salmaceto (EU-DEM).',
    photo: {
      platform: 'commons',
      file: 'Sassello - Castello Bellavista 01.jpg',
      local: 'liguria-beigua-deiva-castello-bellavista.jpg',
      creator: 'Fasp13',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '15 September 2024',
      distance: 13,
      credit: 'Castello Bellavista in the Foresta della Deiva, where the loop starts and ends',
      alt: 'A pale nineteenth-century villa with a crenellated tower stands behind tall conifers at the edge of a sunny green meadow, under a clear blue sky',
    },
    shade: 71,
    heat: 'moderate',
    hazards: [
      'The forest road is open to park and forestry vehicles: keep your dog close when you hear one',
      'The loop has no paint waymarks, only arrows at the main turns: keep to the wide forest road',
    ],
    terrainType: 'Wide forest road',
    shadeDesc: 'Mostly in conifer and mixed woods; the south-east slopes after the Passo Salmaceto are open and sunny.',
    terrainDesc: 'A long, gentle loop on the wide forest road of the Foresta Demaniale della Deiva, a state forest in the Beigua park above Sassello: up through planted spruce and Douglas fir to the nineteenth-century Castello Bellavista, round the north slopes with views over Sassello, and back over the dry serpentine slopes facing Monte Beigua.',
    waterDesc: 'OSM maps a drinking-water tap by Castello Bellavista, at the top of the access road (about km 2.8 on the line). Bring water for the loop and a bowl for your dog.',
    dogNotes: 'Keep your dog on a lead for the whole walk: the Beigua park requires a lead everywhere in the park, all year. The wide road makes passing other walkers and vehicles easy.',
    tips: 'Start at the car park by the Foresta della Deiva sign on the road into Sassello: 13 km and 300 m of climb in about 4 h, as the park lists. A 500 m detour from the Giumenta turn leads to the park’s picnic area and a restored chestnut-drying hut; it is not on the line.',
    desc: 'A long, easy loop on the forest road of the Foresta della Deiva above Sassello, in the Beigua park: up to Castello Bellavista, round the state forest past the Passo Salmaceto and back down. About 13 km and 4 h.',
    sources: [PARK_LEAD, N2000, 'Comune di Sassello: no police or animal regulation with a dog rule was found online, so the park rule and the Italian national rule (a lead of at most 1.5 m in places open to the public and a muzzle carried) apply'],
    links: [LEAD_LINK, EEA_LINK],
    // The park's GPX starts at Castello Bellavista: it walks the 50 m spur to the villa, then down
    // the access road to the car park and back, then the loop. Both out-and-backs are its own line.
    sideTrips: [
      { km: 0.13, note: 'The 50 m spur from the saddle to Castello Bellavista, as the park’s line walks it.' },
      { km: 1.51, note: 'The forest road down to the car park at the Rio del Giovo, where the walk starts: walked up at the start and down at the end, as the park’s line runs.' },
    ],
    it: {
      gloss: 'un’ampia strada forestale da Sassello fino al Castello Bellavista e intorno alla foresta demaniale della Deiva',
      desc: 'Un lungo anello facile sulla strada forestale della Foresta della Deiva sopra Sassello, nel Parco del Beigua: su fino al Castello Bellavista, intorno alla foresta demaniale oltre il Passo Salmaceto e ritorno. Circa 13 km e 4 h.',
      tips: 'Parti dal parcheggio presso il cartello della Foresta della Deiva sulla strada per Sassello: 13 km e 300 m di dislivello in circa 4 h, come indica il parco. Una deviazione di 500 m dal bivio della Giumenta porta all’area attrezzata del parco e a un vecchio seccatoio per castagne restaurato; non è sulla traccia.',
      terrainType: 'Ampia strada forestale',
      shadeDesc: 'Per lo più in boschi di conifere e misti; i versanti a sud-est dopo il Passo Salmaceto sono aperti e soleggiati.',
      terrainDesc: 'Un lungo anello dolce sull’ampia strada forestale della Foresta Demaniale della Deiva, foresta del Parco del Beigua sopra Sassello: su tra abeti rossi e douglasie di rimboschimento fino all’ottocentesco Castello Bellavista, intorno ai versanti nord con vista su Sassello, e ritorno sui versanti aridi di serpentinite rivolti al Monte Beigua.',
      waterDesc: 'OSM segna una fontanella presso il Castello Bellavista, in cima alla strada di accesso (verso il km 2,8 della traccia). Porta acqua per l’anello e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: il Parco del Beigua lo richiede ovunque nel parco, tutto l’anno. La strada larga rende facile incrociare altri escursionisti e veicoli.',
      startLabel: 'Il parcheggio presso il cartello della Foresta della Deiva sulla SP334 a Sassello, la partenza ufficiale',
      alt: 'Una villa ottocentesca chiara con una torre merlata dietro alte conifere, al margine di un prato verde soleggiato, sotto un cielo azzurro limpido',
      credit: 'Il Castello Bellavista nella Foresta della Deiva, dove l’anello inizia e finisce',
      start: 'Parcheggia nel piazzale presso il grande cartello in legno “Foresta della Deiva” sulla SP334 del Giovo, poco prima del centro storico di Sassello, come indica il parco.',
      sequence: 'Attraversa il ponte sul Rio del Giovo presso la casa del custode (Casa del Parco) e segui l’ampia strada forestale in salita tra abeti rossi e douglasie fino alla sella del Castello Bellavista, circa 30 minuti. Prendi la strada di destra per percorrere l’anello in senso antiorario: attraverso i versanti nord oltre il bivio per la Giumenta, poi quasi in piano nel bosco fino al Passo Salmaceto, e ritorno lungo i versanti soleggiati a sud-est fino al Castello Bellavista. Torna al parcheggio lungo la strada forestale.',
      switches: 'Ponte sul Rio del Giovo presso la Casa del Parco; strada forestale in salita fino alla sella del Castello Bellavista; strada di destra, anello in senso antiorario oltre il bivio della Giumenta; Passo Salmaceto; versanti a sud-est fino al Castello Bellavista; strada forestale in discesa fino al parcheggio.',
      hazards: [
        'La strada forestale è aperta ai mezzi del parco e forestali: tieni il cane vicino quando ne senti arrivare uno',
        'L’anello non ha segnavia dipinti, solo frecce ai bivi principali: resta sull’ampia strada forestale',
      ],
    },
    itName: 'L’anello della Foresta della Deiva',
  },
];

for (const walk of walks) {
  walk.page = `https://www.parcobeigua.it/iti_dettaglio.php?id_iti=${walk.parkId}`;
  walk.line = { gpx: `https://www.parcobeigua.it/gpx/PRBEI_${walk.parkId}.gpx`, km: 13, ascent: 300, time: '4:00' };
}

module.exports = {
  batch: 'Liguria batch 2 (Beigua park)',
  at: '2026-11-30T11:00:00.000Z',
  source: {
    portal: 'the Parco naturale regionale del Beigua (Ente Parco del Beigua), on its own website',
    publisher: 'Parco naturale regionale del Beigua (Ente Parco)',
    operator: 'Parco naturale regionale del Beigua',
    authority: 'Ente Parco del Beigua',
    tag: 'park authority',
    header: () => 'Liguria batch 2, Beigua park; the Foresta della Deiva nature trail',
    pageLabel: w => `Parco naturale regionale del Beigua, “${w.pageName}” (its itinerary page, with figures and GPX)`,
    guideLabel: w => `Parco del Beigua, ${w.pageName} (itinerary page)`,
    linkLabel: w => `Parco del Beigua, ${w.pageName}`,
  },
  countNote: 'with the Foresta della Deiva loop above Sassello, from the Beigua park.',
  walks,
};

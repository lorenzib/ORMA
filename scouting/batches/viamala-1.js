// Viamala batch 1 (Graubünden), screened 2 December 2026 from Outdooractive tours published by
// Viamala Tourismus, the regional tourist board, and built once the winter mix had room for summer
// walks (owner rule of 2 Dec 2026: summer batches wait only while they would push the winter share
// under 30%; it stood at 33% when this batch was built).
// Viamala: 6 clean lines; Heinzenberg lakes is 25.8 km walked there and back, Sils – Hohen Rätien
// has 330 m on tertiary roads, Libi lake and Tschappina – Sarn have no usable photo (photo-only holds),
// and Bergalga 371 is a winter trail along a cross-country track; this loop is the one that passes.
// Funnel and sources: shared notes screen-swiss/viamala.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const VIAMALA = {
  name: 'Viamala Tourismus',
  publisher: 'Viamala Tourismus (the Viamala regional tourist board, on Outdooractive)',
  operator: 'Viamala Tourismus',
  authority: 'Viamala Tourismus',
  portal: 'Viamala Tourismus on Outdooractive',
  tag: 'tourist board',
};

const walks = [
  {
    id: 'viamala-lueschersee-glaspass',
    oa: 801602338,
    source: VIAMALA,
    name: 'Lüschersee and Glaspass loop',
    slug: 'lueschersee-glaspass-loop-tschappina',
    gloss: 'a short loop on the Heinzenberg above Thusis, from Obergmeind in Tschappina up through the woods to the Lüschersee, a little mountain lake, over the Bruchalp to the Glaspass and back through the woods',
    pageName: 'Escursione ad anello lago Lüscher',
    loop: true,
    shape: 'lollipop',
    quote: 'Distanza 5,9 km · Durata 2:00 h · Salita 221 m · Discesa 221 m · Facile · “Da Obergmeind si sale attraverso Brandegga fino al lago Lüscher e poi fino al Glaspass”',
    area: 'Tschappina, Obergmeind – Brandegga – Lüschersee – Bruchalp – Glaspass – Glaserstrasse – Brandegga – Obergmeind (Tschappina)',
    km1: 5.9,
    distance: 5.9,
    elevation: 221,
    hours: '2',
    comment: 'Commune: Tschappina. The line runs through the Naturpark Beverin, a regional nature park with no dog rule of its own (geo.admin.ch identify); no hunting reserve, wildlife rest zone, moor or bird reserve. Neither Graubünden (Veterinärgesetz art. 64: communes regulate) nor Tschappina (laws, ordinances and regulations read 2 Dec 2026: Alp and forest ordinances, no dog clause) has a dog rule for these paths. Loop with a short stem from Obergmeind to Brandegga, walked both ways (26% of the line). Roads: the Glaserstrasse (unclassified, 640 m) and other farm lanes, 1 km of the 5.75 km line, 17%; no main road. Board Facile; OSM marks 500 m of mountain path (T2) above the lake.',
    routeText: 'Official 5.9 km loop from Obergmeind in Tschappina to the Lüschersee and the Glaspass, as Viamala Tourismus publishes it on Outdooractive (221 m up and down, 2:00 h, Facile), on the board’s own line.',
    startLabel: 'Tschappina, Obergmeind car park, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at Obergmeind in Tschappina, by the free car park at Obergmeind (postbus from Thusis), the board’s start.',
      sequence: 'Climb through Brandegga to the Lüschersee, a small mountain lake on the Heinzenberg that was drained in 1910 and filled again in 2022. Go on over the Bruchalp to the Glaspass and the Berggasthaus Beverin. Come back along the Glaserstrasse to the Tschappina Oberbutzweg bus stop, then through the woods on forest paths to Brandegga, and down the way you came to Obergmeind.',
      switches: 'Up from Obergmeind to Brandegga; Lüschersee; over the Bruchalp to the Glaspass; down the Glaserstrasse to the Oberbutzweg bus stop; forest paths back to Brandegga; the same path down to Obergmeind.',
    },
    routeNumbers: 'From Obergmeind in Tschappina to the Lüschersee and the Glaspass and back by the Glaserstrasse and the woods, as Viamala Tourismus describes the loop.',
    shapeNote: 'A loop on a short stem, as the board describes and draws it: from Obergmeind up to Brandegga, walked both ways, then the loop by the Lüschersee and the Glaspass (5.9 km, 221 m of climb, 2:00 h in all).',
    elevationText: 'Official loop: 5.9 km, 221 m up and 221 m down, 2:00 h, Facile, between 1,773 m and 1,942 m (Viamala Tourismus, Outdooractive 801602338).',
    photo: {
      platform: 'commons',
      file: 'View from "Berggasthaus Beverin" in the morning to the Alps... weather excellent - panoramio.jpg',
      local: 'heinzenberg-glaspass-meadow.jpg',
      src: 'viamala-1/img/heinzenberg-glaspass-meadow.jpg',
      creator: 'MEausK',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      date: 'June 2008',
      distance: 9,
      credit: 'Meadows on the Glaspass, from the Berggasthaus Beverin',
      alt: 'A freshly mown green meadow rolling down from a pass, with rows of blue mountain ridges under a pale pink dawn sky',
    },
    shade: 20,
    heat: 'moderate',
    hazards: [
      'The return follows the Glaserstrasse, a narrow road to the Glaspass with some cars: keep your dog on a short lead there',
      'Cows graze the alps of the Heinzenberg in summer: keep your dog on a short lead near the herds and walk round them calmly',
      'About half a kilometre above the lake is mountain path (T2): take it slowly with old dogs',
    ],
    terrainType: 'Mountain paths, forest paths and farm lanes on high alpine meadows',
    shadeDesc: 'Mostly open, on high meadows and pastures; some shade in the woods between Brandegga and the Glaserstrasse.',
    terrainDesc: 'A gentle loop on the sunny Heinzenberg, high above the Domleschg and Thusis, in the Beverin nature park. The Lüschersee was drained in 1910 for fear it fed the landslides on the Heinzenberg; geologists later found it played only a small part, and since 2022 it holds water again. From the Glaspass the view opens over the Safiental and the mountains of the Beverin.',
    waterDesc: 'The Lüschersee and alpine streams on the way, and the Berggasthaus Beverin on the Glaspass. Carry water for your dog on warm days: much of the loop is in the open sun.',
    dogNotes: 'Cows graze the alps in summer: keep your dog on a short lead near the herds and on the Glaserstrasse.',
    tips: 'Start at Obergmeind in Tschappina, postbus from Thusis: a 5.9 km loop with 221 m of climb, 2:00 h as the board lists. Best from June to October; the Berggasthaus Beverin on the Glaspass is a good place to stop.',
    desc: 'A loop on the Heinzenberg above Thusis, from Tschappina up to the Lüschersee mountain lake and the Glaspass, and back through the woods: about 5.9 km, 2 h.',
    sources: [
      'Graubünden, Veterinärgesetz (BR 914.000), art. 64 cpv. 2: the communes make any further rules on keeping dogs; no cantonal lead rule on hiking paths',
      'Commune of Tschappina, laws, ordinances and regulations (tschappina.ch, read 2 Dec 2026): the Alp Tschappina ordinance (2017) and the forest ordinance (2000) have no dog clause; no dog regulation',
      'geo.admin.ch (Swiss federal geoportal): the line crosses the Naturpark Beverin, which has no dog rule of its own; no hunting reserve, bird reserve, wildlife rest zone or moor',
    ],
    links: [],
    line: { km: 5.9, ascent: 221, time: '2:00' },
    itName: 'Anello del lago Lüscher e del Glaspass',
    it: {
      gloss: 'un breve anello sull’Heinzenberg sopra Thusis, da Obergmeind a Tschappina su per i boschi fino al Lüschersee, un piccolo lago di montagna, oltre la Bruchalp fino al Glaspass e ritorno per i boschi',
      desc: 'Un anello sull’Heinzenberg sopra Thusis, da Tschappina su fino al lago di montagna Lüschersee e al Glaspass, e ritorno per i boschi: circa 5,9 km, 2 h.',
      tips: 'Parti da Obergmeind a Tschappina, autopostale da Thusis: un anello di 5,9 km con 221 m di dislivello, 2:00 h come indica il portale. Al meglio da giugno a ottobre; il Berggasthaus Beverin sul Glaspass è un buon posto per una sosta.',
      terrainType: 'Sentieri di montagna, sentieri nel bosco e stradine agricole su alti prati alpini',
      shadeDesc: 'Quasi tutto allo scoperto, su alti prati e pascoli; un po’ d’ombra nei boschi tra Brandegga e la Glaserstrasse.',
      terrainDesc: 'Un anello facile sul soleggiato Heinzenberg, alto sopra la Domigliasca e Thusis, nel parco naturale del Beverin. Il Lüschersee fu prosciugato nel 1910 perché si temeva alimentasse le frane dell’Heinzenberg; i geologi scoprirono poi che vi aveva un ruolo minore, e dal 2022 è di nuovo pieno d’acqua. Dal Glaspass la vista si apre sulla Safiental e sulle montagne del Beverin.',
      waterDesc: 'Il Lüschersee e ruscelli alpini lungo il percorso, e il Berggasthaus Beverin sul Glaspass. Nelle giornate calde porta acqua per il cane: gran parte dell’anello è in pieno sole.',
      dogNotes: 'D’estate sugli alpeggi pascolano le mucche: tieni il cane al guinzaglio corto vicino alle mandrie e sulla Glaserstrasse.',
      startLabel: 'Tschappina, parcheggio di Obergmeind, la partenza ufficiale',
      alt: 'Un prato verde appena falciato che scende da un passo, con file di creste montuose azzurre sotto un pallido cielo rosa dell’alba',
      credit: 'Prati sul Glaspass, dal Berggasthaus Beverin',
      start: 'Parti da Obergmeind a Tschappina, presso il parcheggio gratuito di Obergmeind (autopostale da Thusis), la partenza indicata dal portale.',
      sequence: 'Sali per Brandegga fino al Lüschersee, un piccolo lago di montagna sull’Heinzenberg prosciugato nel 1910 e riempito di nuovo nel 2022. Prosegui oltre la Bruchalp fino al Glaspass e al Berggasthaus Beverin. Torna lungo la Glaserstrasse fino alla fermata Tschappina Oberbutzweg, poi per i boschi su sentieri forestali fino a Brandegga, e scendi per la via dell’andata fino a Obergmeind.',
      switches: 'Su da Obergmeind a Brandegga; Lüschersee; oltre la Bruchalp fino al Glaspass; giù per la Glaserstrasse fino alla fermata Oberbutzweg; sentieri forestali fino a Brandegga; stesso sentiero giù fino a Obergmeind.',
      hazards: [
        'Il ritorno segue la Glaserstrasse, una stretta strada verso il Glaspass con qualche auto: lì tieni il cane al guinzaglio corto',
        'D’estate sugli alpeggi dell’Heinzenberg pascolano le mucche: tieni il cane al guinzaglio corto vicino alle mandrie e aggirale con calma',
        'Circa mezzo chilometro sopra il lago è sentiero di montagna (T2): vai piano con i cani anziani',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Viamala batch 1 (Viamala Tourismus)',
  at: '2026-12-03T12:00:00.000Z',
  source: { ...VIAMALA, header: () => 'Viamala batch 1, a walk from Viamala Tourismus on Outdooractive' },
  countNote: 'with the Lüschersee and Glaspass loop above Thusis.',
  walks,
};

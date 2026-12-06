// Bavaria batch 2 (queue rows 72 Naturpark Ammergauer Alpen, 82 Tourist Info Aschau im Chiemgau and 94
// Zugspitz Region, all on Outdooractive; owner, 4 Dec 2026: "Yes, Bavarian Alps"). Three walks. Two are good
// all winter: the Bärnsee nature trail near Aschau, which the board prepares in winter and lists from
// November to April, and the Bankerlweg bench path above Aschau, which the board lists for every month and
// packs down in winter. One is a summer mountain walk in the Ammergau Alps (mountain walks and quieter
// walks first, owner, 5 Dec 2026): the Hohe Bleick from Unternogg, out and back.
// Held, owner 6 Dec 2026: the Hörnle-Alm loop from Unterammergau and the Hörnle alpine round from Bad
// Kohlgrub cross Bad Kohlgrub, whose dog order is only readable via the Internet Archive; wait for the live
// commune page. Archived copies don't count as a dog-rule source (RULES.md).
// Walks stay mostly in nature (owner, 5 Dec 2026, with the rule that village and resort lanes count even
// under the half-the-walk limit): the Aschau bench path from Hohenaschau (47% village streets), the Prien
// walk to the Schossrinn falls, the Hammerbach–Zellgraben loop, the Altherrenweg in Oberammergau, the
// gorge trail in Bad Kohlgrub and the Waldlehrpfad in Ettal are held for it; the Kolbensattelhütte walk
// is held as a ski-area and Alpine Coaster walk. The seven Naturpark winter walks whose pages mention
// snowshoes in a rental line are held (owner, 6 Dec 2026: any snowshoe mention holds).
// The German standard (docs/editorial/germany-sources-and-dog-rules.md, owner-approved 4 December 2026)
// applies: the commune's own rule first, then the reserve's Verordnung, then ORMA's lead on every
// Bavarian walk and the hunting-law warning, which scripts/board-batch.js adds. Every commune's dog
// Verordnung and its maps were read before building (owner, 4 Dec 2026); the Bärnsee orders were read
// before building the Bärnsee walk.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const img = file => ({ local: file, src: `bavaria-2/img/${file}` });
const BYSA4 = { licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BY4 = { licence: 'CC BY 4.0', licenceUrl: 'https://creativecommons.org/licenses/by/4.0/' };
const CC0 = { licence: 'CC0 1.0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/' };

const NAP = {
  portal: 'the Naturpark Ammergauer Alpen on Outdooractive',
  publisher: 'Naturpark Ammergauer Alpen e.V. (on Outdooractive)',
  operator: 'Naturpark Ammergauer Alpen',
  authority: 'Naturpark Ammergauer Alpen',
  name: 'Naturpark Ammergauer Alpen',
  pageLabel: w => `Naturpark Ammergauer Alpen on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Naturpark Ammergauer Alpen, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Naturpark Ammergauer Alpen on Outdooractive, ${w.pageName}`,
};
const TIA = {
  portal: 'the Tourist Info Aschau im Chiemgau on Outdooractive',
  publisher: 'Tourist Info Aschau im Chiemgau (on Outdooractive)',
  operator: 'Tourist Info Aschau im Chiemgau',
  authority: 'Tourist Info Aschau im Chiemgau',
  name: 'Tourist Info Aschau im Chiemgau',
  pageLabel: w => `Tourist Info Aschau im Chiemgau on Outdooractive, “${w.pageName}” (its tour page, with figures and line)`,
  guideLabel: w => `Tourist Info Aschau im Chiemgau, ${w.pageName} (Outdooractive tour)`,
  linkLabel: w => `Tourist Info Aschau im Chiemgau on Outdooractive, ${w.pageName}`,
};

const BOARD_MONTHS = (months, board, name, oaId, note) => ({ months, source: { label: `${board}, ${name} (Outdooractive, best season${note ? `; ${note}` : ''})`, url: `https://www.outdooractive.com/it/r/${oaId}`, accessedAt: '2026-12-05' } });

// Sources every walk shares.
const BAYJG = 'Bayerisches Jagdgesetz (BayJG) Art. 42 Abs. 1 Nr. 2 and Art. 56 Abs. 2 Nr. 9: a dog chasing game in a hunting ground may be killed by the hunting warden, and letting a dog run free unsupervised in a hunting ground is an offence (gesetze-bayern.de)';
const LFU = 'LfU Bayern protected-area layers (Naturschutzgebiete, Landschaftsschutzgebiete, FFH and SPA sites; WFS, read 5 December 2026), checked along the whole line';

// Commune and reserve rules (official texts, read 5 and 6 December 2026).
const ASCHAU_RULE = 'Gemeinde Aschau im Chiemgau (gemeinde-aschau.de, Ortsrecht): no dog Verordnung, only the dog-tax Satzung';
const BAERNSEE_LSG = 'Landkreis Rosenheim, Kreisverordnung über die Inschutznahme des Bärnsees und seiner Umgebung als Landschaftsschutzgebiet of 3 November 1966, as amended 8 December 1976 (landkreis-rosenheim.de, Landschaftsschutzgebiete, “6 Bärnsee und Umgebung”): it bans changes that harm nature or the landscape and sets no dog rule';
const BAERNSEE_VO = 'Landratsamt Rosenheim, Verordnung zur Beschränkung des Gemeingebrauchs und des Betretungsrechts am Bärnsee of 25 May 1988, with its map (Amtsblatt für den Landkreis Rosenheim Nr. 9, 27 May 1988; landkreis-rosenheim.de): no bathing or boating in the Bärnsee, and no walking off the marked path on the plots round the lake; it sets no dog rule';
const SAULGRUB_RULE = 'Gemeinde Saulgrub, Verordnung über das Halten von Hunden of 1 June 2018, with its maps (gemeinde-saulgrub.de, Ortsrecht; maps read 5 December 2026): dogs on a lead inside the villages, and large dogs on a lead in five mapped zones, among them the Hörnle and Wurmansau; no area closed to dogs';
const WILDSTEIG_RULE = 'Gemeinde Wildsteig (Verwaltungsgemeinschaft Steingaden, vg-steingaden.de, Satzungen Wildsteig, read 6 December 2026): no dog Verordnung in its list of ordinances, only the dog-tax Satzung';
const NSG_AMMERGEBIRGE = 'Verordnung über das Naturschutzgebiet „Ammergebirge“ of 19 June 1986 (GVBl. S. 163), amended 8 March 2001, § 4 Abs. 2 Nr. 8 (gesetze-bayern.de): no dog may run free anywhere in the reserve, all year';


const walks = [
  {
    id: 'aschau-baernsee-naturerlebnisweg',
    oaId: '64671361',
    name: 'The Bärnsee nature trail near Aschau im Chiemgau',
    slug: 'baernsee-naturerlebnisweg-winter',
    gloss: 'a level walk from the car park by the moor bathing place below the Café Pauli along the Bärnsee nature trail with its information boards, over the meadows to the Bärnsee, along the reedy shore on the boardwalk and back',
    pageName: 'Winterwanderung Bärnsee Naturerlebnisweg',
    quote: 'Facile · Distanza 2,8 km · Durata 0:40 h · Salita 1 m · Discesa 5 m · “La bella escursione attraverso l’area protetta paesaggisticamente al lago Bärnsee viene battuta a seconda della neve oppure è anche piacevole da fare senza neve.”',
    loop: true,
    // The board files it as a winter walk and lists November to April: its months, not a snow estimate.
    season: BOARD_MONTHS([1, 2, 3, 4, 11, 12], 'Tourist Info Aschau im Chiemgau', 'Winterwanderung Bärnsee Naturerlebnisweg', '64671361'),
    area: 'Bärnsee – Höhenberg (Aschau im Chiemgau, Priental)',
    km1: 2.8,
    distance: 2.8,
    elevation: 1,
    hours: '0.67',
    comment: 'Commune: Aschau im Chiemgau (no dog Verordnung, only the dog-tax Satzung). Protected areas: 97% of the line is in the Landschaftsschutzgebiet “Bärnsee und Umgebung” (Kreisverordnung of 1966/1976, read: no dog rule) and 74% in the FFH site Bärnseemoor; the Landratsamt’s Bärnsee order of 1988 (read, with its map) bans bathing and boating and leaving the marked path on the plots by the lake, and sets no dog rule. Roads: none; 1.4 km of farm track (the board counts it as asphalt) and 1.3 km of path, 30 m of service road at the car park. No built-up land on the line (OSM landuse). No ski run or sled run; the board prepares the path itself in winter when there is snow. The board files it as a winter walk (November to April) and says it is pleasant without snow too. Built on the board’s own line, which walks the shore boardwalk out and back.',
    startLabel: 'Car park by the moor bathing place below the Café Pauli, Höhenberg (Aschau im Chiemgau)',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park by the moor bathing place below the Café Pauli at Höhenberg, north of Aschau im Chiemgau, where the Tourist Info Aschau im Chiemgau starts the walk.',
      sequence: 'Follow the nature trail with its information boards across the meadows. Where the trail turns left, go towards the Bärnsee for the view over the lake. Walk along the shore on the boardwalk through the reeds, a little further towards the houses you can see, and then come back the same way to the trail and on to the car park. One short stretch over the meadow can be muddy.',
      switches: 'The nature trail with its boards; left towards the Bärnsee; along the shore on the boardwalk and a little further towards the houses; back the same way to the trail and the car park.',
    },
    sideTrips: [
      { km: 1.6, note: 'Along the Bärnsee shore on the boardwalk towards the houses and back, as the board’s own line goes (“si cammina lungo la riva tra le canne sul pontile, ancora un tratto in direzione delle case visibili e poi si torna indietro”).' },
    ],
    routeNumbers: 'The Bärnsee nature trail from the car park below the Café Pauli, left towards the Bärnsee, along the shore on the boardwalk and back the same way, as the Tourist Info Aschau im Chiemgau describes it.',
    shapeNote: 'A short loop with an out-and-back along the lake shore, as the board draws it: 2.8 km, level.',
    elevationText: 'Official: 2.8 km, 1 m of climb, 0:40 h (Tourist Info Aschau im Chiemgau), between 594 m and 600 m. The line ORMA drew from the board’s own measures 2.7 km.',
    photo: {
      platform: 'commons',
      file: 'Bärnseebach.jpg',
      ...img('aschau-baernsee-bach-path.jpg'),
      creator: 'Wasquewhat',
      ...BYSA4,
      date: '16 May 2021',
      distance: 17,
      credit: 'The path along the Bärnseebach in the Bärnsee moor, in May',
      alt: 'A gravel path runs beside a reedy brook and a green meadow, with birches and spruces on the left and wooded mountains under a blue sky with white clouds',
    },
    shade: 50,
    heat: 'low',
    hazards: [
      'Stay on the marked path by the lake and keep your dog out of the lake and the reeds: the shore is protected, and the Landratsamt’s order bans bathing and leaving the path there',
      'A short stretch over the meadow can be muddy',
      'In winter the board prepares the path when there is snow: expect ice after a frost',
    ],
    terrainType: 'Level farm track, meadow path and boardwalk',
    shadeDesc: 'Half shaded: the trail runs between the moor woods and open meadows.',
    terrainDesc: 'A short, level walk in the protected landscape round the Bärnsee, a moor lake north of Aschau im Chiemgau: along a nature trail with information boards, over the meadows to the lake and along its reedy shore on a boardwalk, with the Chiemgau mountains above. The board prepares the path in winter when there is snow and says it is pleasant without snow too.',
    waterDesc: 'The Café Pauli is above the car park at the start. Brooks run beside the path, but keep your dog out of the lake. Bring water and a bowl.',
    dogNotes: 'Aschau im Chiemgau has no dog Verordnung of its own. Round the lake you may not leave the marked path, and no one may bathe in the Bärnsee (Landratsamt Rosenheim, 1988)',
    tips: 'Start at the car park below the Café Pauli at Höhenberg: about 2.8 km, level, about 40 minutes. The board lists the walk from November to April and prepares the path when there is snow.',
    desc: 'A short, level walk along the Bärnsee nature trail and the reedy shore of a moor lake near Aschau im Chiemgau, a winter walk the board prepares when there is snow. 2.8 km, about 40 minutes.',
    sources: [ASCHAU_RULE, BAERNSEE_LSG, BAERNSEE_VO, LFU, BAYJG],
    links: [],
    line: { km: 2.8, ascent: 1, time: '0:40' },
    source: TIA,
    itName: 'Il sentiero naturalistico del Bärnsee vicino ad Aschau im Chiemgau',
    it: {
      gloss: 'una passeggiata pianeggiante dal parcheggio presso la zona balneare della torbiera sotto il Café Pauli lungo il sentiero naturalistico del Bärnsee con i suoi pannelli, attraverso i prati fino al Bärnsee, lungo la riva tra le canne sul pontile e ritorno',
      desc: 'Una breve passeggiata pianeggiante lungo il sentiero naturalistico del Bärnsee e la riva tra le canne di un lago di torbiera vicino ad Aschau im Chiemgau, un’escursione invernale che l’ente turistico batte quando c’è neve. 2,8 km, circa 40 minuti.',
      tips: 'Parti dal parcheggio sotto il Café Pauli a Höhenberg: circa 2,8 km, in piano, circa 40 minuti. L’ente turistico indica il percorso da novembre ad aprile e batte il sentiero quando c’è neve.',
      terrainType: 'Strada di campagna pianeggiante, sentiero nei prati e passerella',
      shadeDesc: 'Per metà all’ombra: il sentiero corre tra i boschi della torbiera e i prati aperti.',
      terrainDesc: 'Una breve passeggiata pianeggiante nel paesaggio protetto intorno al Bärnsee, un lago di torbiera a nord di Aschau im Chiemgau: lungo un sentiero naturalistico con pannelli informativi, attraverso i prati fino al lago e lungo la sua riva tra le canne su una passerella, con le montagne del Chiemgau sopra. D’inverno l’ente turistico batte il sentiero quando c’è neve, e dice che è piacevole anche senza neve.',
      waterDesc: 'Il Café Pauli è sopra il parcheggio di partenza. Dei ruscelli scorrono accanto al sentiero, ma tieni il cane fuori dal lago. Porta acqua e una ciotola.',
      dogNotes: 'Aschau im Chiemgau non ha un’ordinanza propria sui cani. Intorno al lago non si può lasciare il sentiero segnato, e nel Bärnsee nessuno può fare il bagno (Landratsamt Rosenheim, 1988)',
      startLabel: 'Parcheggio presso la zona balneare della torbiera sotto il Café Pauli, Höhenberg (Aschau im Chiemgau)',
      alt: 'Un sentiero di ghiaia corre accanto a un ruscello tra le canne e a un prato verde, con betulle e abeti a sinistra e montagne boscose sotto un cielo azzurro con nuvole bianche',
      credit: 'Il sentiero lungo il Bärnseebach nella torbiera del Bärnsee, a maggio',
      start: 'Parti dal parcheggio presso la zona balneare della torbiera sotto il Café Pauli a Höhenberg, a nord di Aschau im Chiemgau, dove la Tourist Info Aschau im Chiemgau fa partire l’escursione.',
      sequence: 'Segui il sentiero naturalistico con i suoi pannelli attraverso i prati. Dove il sentiero gira a sinistra, vai verso il Bärnsee per la vista sul lago. Cammina lungo la riva sulla passerella tra le canne, ancora un tratto verso le case che si vedono, poi torna per la stessa strada al sentiero e al parcheggio. Un breve tratto sul prato può essere fangoso.',
      switches: 'Il sentiero naturalistico con i pannelli; a sinistra verso il Bärnsee; lungo la riva sulla passerella e ancora un tratto verso le case; ritorno per la stessa strada al sentiero e al parcheggio.',
      hazards: [
        'Resta sul sentiero segnato vicino al lago e tieni il cane fuori dal lago e dal canneto: la riva è protetta, e l’ordinanza del Landratsamt vieta lì il bagno e l’uscita dal sentiero',
        'Un breve tratto sul prato può essere fangoso',
        'D’inverno l’ente turistico batte il sentiero quando c’è neve: dopo il gelo aspettati ghiaccio',
      ],
    },
  },
  {
    id: 'aschau-bankerlweg',
    oaId: '17346644',
    name: 'The Bankerlweg bench path above Aschau im Chiemgau',
    slug: 'bankerlweg-aschau',
    gloss: 'a panoramic path above Hohenaschau past twenty themed benches and eleven relaxation stations, over the meadows to Pölching with views of the Hohenaschau castle, the parish church and the Kampenwand, and back the same way',
    pageName: 'Bankerlweg – Bayerischer Entschleunigungsweg',
    quote: 'Facile · Distanza 1,7 km · Durata 1:00 h · Salita 39 m · Discesa 41 m · “In inverno il percorso viene battuto e presenta solo una piccola modifica sul percorso tramite la panchina n. 64, il ‘Trono del Confine’.”',
    loop: false,
    // The board lists it for every month and packs it down in winter.
    season: BOARD_MONTHS([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'Tourist Info Aschau im Chiemgau', 'Bankerlweg – Bayerischer Entschleunigungsweg', '17346644'),
    area: 'Hohenaschau – Pölching (Aschau im Chiemgau, Priental)',
    km1: 1.7,
    distance: 3.4,
    elevation: 80,
    hours: '1',
    comment: 'One way on the board’s page (1.7 km, 39 m up and 41 m down, 1:00 h, 96% nature path), with no return given: built there and back on the same path (owner rule of 12 November 2026): 3.4 km, 80 m up and down, about 1 h measured by ORMA (DIN 33466). Commune: Aschau im Chiemgau (no dog Verordnung, only the dog-tax Satzung). Protected areas: 11% in the FFH site “Hochriesgebiet und Hangwälder im Aschauer Tal” (no dog rule); no Naturschutzgebiet or Landschaftsschutzgebiet (LfU Bayern layers). Roads: 160 m of the residential lane Am Lehmbichl (5%); the rest path and farm track. No built-up land on the line (OSM landuse). The board lists every month and packs the path down in winter with one small change at bench 64; no ski run, sled run or cross-country track on the line (OSM pistes). The longer winter walk from Hohenaschau via this path (OA 64670024) is held for its 47% of village streets.',
    startLabel: 'Start of the Bankerlweg on the Westlicher Höhenweg at Hammerbach, Hohenaschau',
    guidance: {
      mode: 'landmarks',
      start: 'Start where the Bankerlweg leaves the Westlicher Höhenweg at Hammerbach, above Hohenaschau in Aschau im Chiemgau, where the Tourist Info Aschau im Chiemgau starts the path.',
      sequence: 'Follow the bench path north over the meadows above the Aschau valley, past the numbered themed benches and relaxation stations: the long bench with its cowbell gong, the wooden “sky cradle” hammock, the lounger and the picnic table behind the barn. The path looks over the castle of Hohenaschau, the parish church and the Kampenwand to the hamlet of Pölching. Come back the same way.',
      switches: 'North on the Bankerlweg over the meadows; past the numbered benches and stations; to Pölching; back the same way.',
    },
    routeNumbers: 'The Bankerlweg (Bayerischer Entschleunigungsweg) from the Westlicher Höhenweg at Hammerbach over the meadows to Pölching, and back the same way, as the Tourist Info Aschau im Chiemgau draws it.',
    shapeNote: 'The Tourist Info Aschau im Chiemgau publishes the Bankerlweg one way (1.7 km, 39 m up, 1:00 h). ORMA walks it there and back on the same path: 3.4 km with 80 m up and 80 m down (the published up and down added). The time, about 1 h, is measured by ORMA (DIN 33466).',
    elevationText: 'Official one way: 1.7 km, 39 m up and 41 m down, 1:00 h, between 625 m and 664 m (Tourist Info Aschau im Chiemgau). There and back on the same path: 3.4 km, 80 m up and down; about 1 h measured by ORMA (DIN 33466).',
    photo: {
      platform: 'commons',
      file: 'Aschau von Pölching.jpg',
      ...img('aschau-bankerlweg-poelching-view.jpg'),
      creator: 'Karsten Ratzke',
      ...CC0,
      date: '13 September 2022',
      distance: 4,
      credit: 'Aschau and the Kampenwand from the meadows at Pölching, in September',
      alt: 'Cows graze a wide green pasture behind a wire fence, with a village with a twin-towered church below wooded mountains and a rocky ridge under a cloudy sky',
    },
    shade: 50,
    heat: 'low',
    hazards: [
      'Cows graze the meadows beside the path: keep your dog on a short lead near them, and if cows threaten, let the dog go and move away',
      'Many walkers stop at the benches: keep your dog close when passing',
      'In winter the board packs the path down: expect ice after a frost',
    ],
    terrainType: 'Meadow path and farm track',
    shadeDesc: 'Half shaded: the path runs along the edge of the woods and over open meadows.',
    terrainDesc: 'An easy panoramic path on the slope above Aschau im Chiemgau, lined with twenty themed benches and eleven stations for a pause, over meadows with views of the castle of Hohenaschau, the parish church and the Kampenwand. The board lists it for every month and packs it down in winter.',
    waterDesc: 'There is no inn on the path itself; Aschau is just below. Bring water and a bowl.',
    dogNotes: 'Aschau im Chiemgau has no dog Verordnung of its own',
    tips: 'Start on the Westlicher Höhenweg at Hammerbach: about 3.4 km there and back with 80 m of climb, about 1 h, longer with stops at the benches. The board lists the path for every month and packs it down in winter.',
    desc: 'An easy bench path above Aschau im Chiemgau with views of Hohenaschau castle and the Kampenwand, packed down in winter, walked there and back. 3.4 km, about 1 h.',
    sources: [ASCHAU_RULE, LFU, BAYJG],
    links: [],
    line: { km: 3.4, ascent: 80, time: '1:00' },
    source: TIA,
    itName: 'Il Bankerlweg, il sentiero delle panchine sopra Aschau im Chiemgau',
    it: {
      gloss: 'un sentiero panoramico sopra Hohenaschau, oltre venti panchine a tema e undici stazioni di rilassamento, attraverso i prati fino a Pölching con vista sul castello di Hohenaschau, sulla chiesa parrocchiale e sulla Kampenwand, e ritorno per la stessa strada',
      desc: 'Un facile sentiero delle panchine sopra Aschau im Chiemgau con vista sul castello di Hohenaschau e sulla Kampenwand, battuto d’inverno, andata e ritorno. 3,4 km, circa 1 h.',
      tips: 'Parti dal Westlicher Höhenweg a Hammerbach: circa 3,4 km andata e ritorno con 80 m di dislivello, circa 1 h, di più con le soste alle panchine. L’ente turistico indica il sentiero per tutti i mesi e lo batte d’inverno.',
      terrainType: 'Sentiero nei prati e strada di campagna',
      shadeDesc: 'Per metà all’ombra: il sentiero corre lungo il margine del bosco e sui prati aperti.',
      terrainDesc: 'Un facile sentiero panoramico sul pendio sopra Aschau im Chiemgau, con venti panchine a tema e undici stazioni per una sosta, sui prati con vista sul castello di Hohenaschau, sulla chiesa parrocchiale e sulla Kampenwand. L’ente turistico lo indica per tutti i mesi e lo batte d’inverno.',
      waterDesc: 'Sul sentiero non ci sono locande; Aschau è subito sotto. Porta acqua e una ciotola.',
      dogNotes: 'Aschau im Chiemgau non ha un’ordinanza propria sui cani',
      startLabel: 'Inizio del Bankerlweg sul Westlicher Höhenweg a Hammerbach, Hohenaschau',
      alt: 'Delle mucche pascolano su un ampio prato verde dietro un recinto, con un paese con una chiesa a due torri sotto montagne boscose e una cresta rocciosa sotto un cielo nuvoloso',
      credit: 'Aschau e la Kampenwand dai prati di Pölching, a settembre',
      start: 'Parti dove il Bankerlweg lascia il Westlicher Höhenweg a Hammerbach, sopra Hohenaschau ad Aschau im Chiemgau, dove la Tourist Info Aschau im Chiemgau fa partire il sentiero.',
      sequence: 'Segui il sentiero delle panchine verso nord sui prati sopra la valle di Aschau, oltre le panchine a tema numerate e le stazioni di rilassamento: la panchina lunga con il gong a campanaccio, l’amaca di legno “culla del cielo”, la sdraio e il tavolo da merenda dietro il fienile. Il sentiero guarda sul castello di Hohenaschau, sulla chiesa parrocchiale e sulla Kampenwand fino alla frazione di Pölching. Torna per la stessa strada.',
      switches: 'Verso nord sul Bankerlweg attraverso i prati; oltre le panchine e le stazioni numerate; fino a Pölching; ritorno per la stessa strada.',
      hazards: [
        'Le mucche pascolano sui prati accanto al sentiero: tieni il cane al guinzaglio corto vicino a loro, e se le mucche minacciano lascia andare il cane e allontanati',
        'Molti escursionisti si fermano alle panchine: tieni il cane vicino quando passi',
        'D’inverno l’ente turistico batte il sentiero: dopo il gelo aspettati ghiaccio',
      ],
    },
  },
  {
    id: 'unternogg-hohe-bleick',
    oaId: '3954427',
    name: 'From Unternogg to the Niederbleick and the Hohe Bleick',
    slug: 'hohe-bleick-unternogg',
    gloss: 'from the Halbammer car park by the Unternogg forester’s house on the Königsstraße up forest roads past the Saulochhütte, on a narrow path past the Lähnbachhütte to the Niederbleick viewpoint and on to the wooded top of the Hohe Bleick, and back the same way',
    pageName: 'Bergtour – Hohe Bleick',
    quote: 'Facile · Distanza 14,6 km · Durata 6:00 h · Salita 794 m · Discesa 792 m · “Escursione attraverso boschi con due vette al limite più a nord delle Alpi.”',
    loop: true,
    shape: 'out-and-back',
    season: BOARD_MONTHS([5, 6, 7, 8, 9, 10], 'Naturpark Ammergauer Alpen', 'Bergtour – Hohe Bleick', '3954427'),
    area: 'Unternogg – Niederbleick – Hohe Bleick (Trauchberge, Ammergau Alps)',
    km1: 14.6,
    distance: 14.6,
    elevation: 794,
    hours: '6',
    comment: 'Communes: Saulgrub at the start (2018 Verordnung with maps, read: lead inside the villages and for large dogs in five mapped zones; no area closed to dogs) and Wildsteig for the climb (no dog Verordnung in its list of ordinances). Protected areas: 10% in the Naturschutzgebiet Ammergebirge round the summits (VO of 1986, read: no dog may run free, all year), which also counts as FFH and SPA site; no other reserve (LfU Bayern layers). Roads: 420 m of the Königsstraße (unclassified) at the start; the rest forest road (9.4 km) and path. No built-up land on the line (OSM landuse). OSM marks 2.0 km as hiking path, T1, nothing harder; the board grades it Facile and calls the path to the Niederbleick narrow and partly steep. The board offers a steep ridge descent to Wildsteig as an alternative; the walk is built on its out-and-back line, 14.5 km drawn against 14.6 km published. No public transport.',
    startLabel: 'Halbammer car park by the Unternogg forester’s house (Königsstraße)',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Halbammer car park behind the Unternogg forester’s house on the Königsstraße, where King Ludwig II stopped on his way from Linderhof to Hohenschwangau, and where the Naturpark Ammergauer Alpen starts the walk. There is no public transport.',
      sequence: 'From the car park cross the Halbammer and at the first fork turn left onto the gravel forest road signed “Bleick”. At the next junction keep left again towards the Bleick, rising gently through the forest, and turn right at the next two forest roads. Soon you cross the Leimbach; just after, take the steeper forest road on the left. Go straight on along the waymarked forest path (the branch to the left is a dead end), past the Saulochhütte. At the next fork turn left towards the Lähnbachhütte and climb a narrow, partly steep path to the Niederbleick, the best viewpoint of the walk, with the Wieskirche in a clearing far below. Past the Bleickhütte the path reaches the wooded top of the Hohe Bleick in about 10 minutes. Come back the same way.',
      switches: 'Across the Halbammer, left onto the forest road to the Bleick; left again; right at the next two forest roads; over the Leimbach and left up the steeper forest road; straight on past the Saulochhütte; left towards the Lähnbachhütte and up the narrow path to the Niederbleick; past the Bleickhütte to the Hohe Bleick; back the same way.',
    },
    routeNumbers: 'From the Halbammer car park at Unternogg on the forest roads signed “Bleick”, past the Saulochhütte and the Lähnbachhütte to the Niederbleick and the Hohe Bleick, and back the same way, as the Naturpark Ammergauer Alpen describes it.',
    shapeNote: 'Out and back on the same forest roads and path, as the board draws it: 14.6 km with 794 m up and down.',
    elevationText: 'Official: 14.6 km, 794 m of climb, 6:00 h there and back (Naturpark Ammergauer Alpen), between 839 m and 1,628 m. The line ORMA drew from the board’s own measures 14.5 km.',
    photo: {
      platform: 'commons',
      file: 'Niederbleick, Gipfelkreuz.jpg',
      ...img('hohe-bleick-niederbleick-cross.jpg'),
      creator: 'Wasquewhat',
      ...BY4,
      date: '7 April 2024',
      distance: 1,
      credit: 'The summit cross on the Niederbleick, the viewpoint of the walk, in early April',
      alt: 'A tall wooden summit cross against a deep blue sky, with spruce forest, the last patches of snow and snowy mountains on the horizon',
    },
    shade: 85,
    heat: 'low',
    hazards: [
      'The path from the Lähnbachhütte to the Niederbleick is narrow and partly steep: sturdy shoes, and take it slowly with your dog',
      'Round the summits you are in the Ammergebirge nature reserve, where no dog may run free',
      'Don’t take the steep ridge descent to Wildsteig that the board offers as an alternative: it needs sure footing and is not part of this walk',
      'Forestry and hunting traffic may use the forest roads: keep your dog close',
    ],
    terrainType: 'Forest road and narrow forest path',
    shadeDesc: 'Mostly shaded: the forest roads and the path run through mountain forest; the Niederbleick is open.',
    terrainDesc: 'A long, quiet walk through the forests of the Trauchberge on the northern edge of the Alps, from the old royal road at Unternogg up to two summits: the open Niederbleick, with a wide view over the Alpine foothills and their lakes to the Wieskirche, and the wooded Hohe Bleick just beyond.',
    waterDesc: 'The board names no inn on the way, and the huts on the line are not inns. Brooks cross the lower forest roads. Bring plenty of water and a bowl.',
    dogNotes: 'Saulgrub puts dogs on a lead inside its villages and large dogs in five mapped zones; Wildsteig has no dog Verordnung; round the summits no dog may run free in the Ammergebirge nature reserve',
    tips: 'Start at the Halbammer car park at Unternogg on the Königsstraße (no public transport): about 14.6 km there and back with 794 m of climb, about 6 h. The board lists the walk from May to October.',
    desc: 'A long, quiet forest walk from Unternogg to the Niederbleick, a viewpoint over the Alpine foothills and the Wieskirche, and the Hohe Bleick, there and back. 14.6 km, about 6 h.',
    sources: [SAULGRUB_RULE, WILDSTEIG_RULE, NSG_AMMERGEBIRGE, LFU, BAYJG],
    links: [],
    line: { km: 14.6, ascent: 794, time: '6:00' },
    source: NAP,
    itName: 'Da Unternogg alla Niederbleick e alla Hohe Bleick',
    it: {
      gloss: 'dal parcheggio Halbammer presso la casa forestale di Unternogg sulla Königsstraße su per strade forestali oltre la Saulochhütte, per un sentiero stretto oltre la Lähnbachhütte fino al punto panoramico della Niederbleick e alla cima boscosa della Hohe Bleick, e ritorno per la stessa strada',
      desc: 'Una lunga e tranquilla escursione nel bosco da Unternogg alla Niederbleick, un punto panoramico sulle Prealpi e sulla Wieskirche, e alla Hohe Bleick, andata e ritorno. 14,6 km, circa 6 h.',
      tips: 'Parti dal parcheggio Halbammer a Unternogg sulla Königsstraße (nessun mezzo pubblico): circa 14,6 km andata e ritorno con 794 m di dislivello, circa 6 h. L’ente indica l’escursione da maggio a ottobre.',
      terrainType: 'Strada forestale e sentiero stretto nel bosco',
      shadeDesc: 'Quasi tutto all’ombra: le strade forestali e il sentiero attraversano il bosco di montagna; la Niederbleick è aperta.',
      terrainDesc: 'Una lunga e tranquilla escursione nei boschi dei Trauchberge, al margine nord delle Alpi, dall’antica strada reale di Unternogg fino a due cime: la Niederbleick aperta, con un’ampia vista sulle Prealpi e i loro laghi fino alla Wieskirche, e la boscosa Hohe Bleick poco oltre.',
      waterDesc: 'L’ente non indica locande lungo il percorso, e le baite sulla linea non sono locande. Dei ruscelli attraversano le strade forestali in basso. Porta molta acqua e una ciotola.',
      dogNotes: 'Saulgrub impone il guinzaglio ai cani dentro i suoi paesi e ai cani di grossa taglia in cinque zone segnate sulle mappe; Wildsteig non ha un’ordinanza sui cani; intorno alle cime nella riserva naturale dell’Ammergebirge nessun cane può correre libero',
      startLabel: 'Parcheggio Halbammer presso la casa forestale di Unternogg (Königsstraße)',
      alt: 'Un’alta croce di vetta in legno contro un cielo blu intenso, con bosco di abeti, le ultime chiazze di neve e montagne innevate all’orizzonte',
      credit: 'La croce di vetta sulla Niederbleick, il punto panoramico del percorso, a inizio aprile',
      start: 'Parti dal parcheggio Halbammer dietro la casa forestale di Unternogg sulla Königsstraße, dove si fermava re Ludovico II andando da Linderhof a Hohenschwangau, e dove il Naturpark Ammergauer Alpen fa partire l’escursione. Non ci sono mezzi pubblici.',
      sequence: 'Dal parcheggio attraversa la Halbammer e al primo bivio gira a sinistra sulla strada forestale di ghiaia segnalata “Bleick”. All’incrocio successivo tieni di nuovo la sinistra verso la Bleick, salendo dolcemente nel bosco, e gira a destra alle due strade forestali successive. Presto attraversi il Leimbach; subito dopo prendi a sinistra la strada forestale più ripida. Prosegui dritto sul sentiero forestale segnato (la deviazione a sinistra è un vicolo cieco), oltre la Saulochhütte. Al bivio successivo gira a sinistra verso la Lähnbachhütte e sali per un sentiero stretto e in parte ripido fino alla Niederbleick, il punto panoramico migliore del percorso, con la Wieskirche in una radura lontana. Oltre la Bleickhütte il sentiero raggiunge in circa 10 minuti la cima boscosa della Hohe Bleick. Torna per la stessa strada.',
      switches: 'Oltre la Halbammer, a sinistra sulla strada forestale per la Bleick; ancora a sinistra; a destra alle due strade forestali successive; oltre il Leimbach e a sinistra sulla strada forestale più ripida; dritto oltre la Saulochhütte; a sinistra verso la Lähnbachhütte e su per il sentiero stretto fino alla Niederbleick; oltre la Bleickhütte fino alla Hohe Bleick; ritorno per la stessa strada.',
      hazards: [
        'Il sentiero dalla Lähnbachhütte alla Niederbleick è stretto e in parte ripido: scarpe robuste, e procedi con calma con il cane',
        'Intorno alle cime sei nella riserva naturale dell’Ammergebirge, dove nessun cane può correre libero',
        'Non prendere la ripida discesa in cresta verso Wildsteig che l’ente propone come alternativa: richiede passo sicuro e non fa parte di questo percorso',
        'Sulle strade forestali possono passare mezzi forestali e di caccia: tieni il cane vicino',
      ],
    },
  },
];

for (const walk of walks) {
  walk.page = `https://www.outdooractive.com/it/r/${walk.oaId}`;
}

module.exports = {
  batch: 'Bavaria batch 2 (Naturpark Ammergauer Alpen and Tourist Info Aschau im Chiemgau on Outdooractive)',
  at: '2026-12-06T15:00:00.000Z',
  region: 'bavaria',
  source: {
    ...NAP,
    tag: 'tourist board',
    header: () => 'Naturpark Ammergauer Alpen, Tourist Info Aschau im Chiemgau and Zugspitz Region on Outdooractive, screen of queue rows 72, 82 and 94 on 5–6 December 2026; German dog standard of 4 December 2026',
  },
  countNote: 'with walks in the Priental and the Ammergau Alps (the Bärnsee nature trail and the Bankerlweg near Aschau im Chiemgau, and the Hohe Bleick from Unternogg).',
  walks,
};

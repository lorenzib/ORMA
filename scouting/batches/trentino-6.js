// Trentino batch 6 (outside the Dolomites box), from the 2 December 2026 screen of the 1,200–1,600 m band of
// Outdooractive tours published by Trentino boards: APT Alpe Cimbra (Forte Sommo Alto, the Rio Torto) and
// Madonna di Campiglio APT (Val Genova, Nardis to Lares). None is a winter walk.
// Forte Sommo Alto and the Rio Torto are one-way walks, built as same-path there-and-backs with time measured
// by ORMA (DIN 33466). Held at build (roads/lanes): Giro del Mousla (SP220 520 m), Giro del Cherle (SP142 540 m),
// Sengio Alto (SP219 350 m), Grifone Vaia (SP246 610 m), Echen (lanes 100%), Musil (lanes 70%), Drago Vaia (lanes 51%).
// Photo-only holds go to the backoffice sheet: Serrada–Finonchio (24367467), Mülpoch (18295291), Salt dela volp
// (18292329) and Giro delle Malghe Vezzena (56417629) have only road or village-street photos; 18279824, 10677836,
// 45889531, 802805539, 18279785, 14255652, 24367251, 20207705 and 803222342 have no photo near the line.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const CIMBRA = {
  name: 'APT Alpe Cimbra',
  publisher: 'Azienda per il Turismo Alpe Cimbra (on Outdooractive)',
  operator: 'Azienda per il Turismo Alpe Cimbra',
  authority: 'Azienda per il Turismo Alpe Cimbra',
  portal: 'APT Alpe Cimbra on Outdooractive',
};
const CAMPIGLIO = {
  name: 'Madonna di Campiglio APT',
  publisher: 'Madonna di Campiglio Azienda per il Turismo (on Outdooractive)',
  operator: 'Madonna di Campiglio Azienda per il Turismo',
  authority: 'Madonna di Campiglio Azienda per il Turismo',
  portal: 'Madonna di Campiglio APT on Outdooractive',
};

const FOLGARIA_REG = 'https://www.comune.folgaria.tn.it/content/download/572/8142/2/21%2B-%2BRegolamento%2BPolizia%2BUrbana.pdf';
const CALDONAZZO_REG = 'https://www.comune.caldonazzo.tn.it/content/download/671/11457/2/Regolamento%2Bcani.pdf';
const PNAB_NORME = 'https://www.pnab.it/getFile?type=allegato&id=2464&code=e2d7b13498a021db381eaf04ded24d58';
const PNAB_FAUNA = 'https://www.pnab.it/it/ente/regolamento-fauna';
const PNAB_BUS = 'https://www.pnab.it/it/utilita/faq-mobility';
const MLY = { platform: 'mapillary', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const BYSA3 = { platform: 'commons', licence: 'CC BY-SA 3.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/' };
const img = file => ({ local: file, src: `trentino-6/img/${file}` });

const walks = [
  {
    id: 'passo-sommo-forte-sommo-alto',
    oa: 18295630,
    source: CIMBRA,
    name: 'From Passo Sommo to Forte Sommo Alto',
    slug: 'forte-sommo-alto-passo-sommo',
    gloss: 'a gravel road from Passo Sommo above Folgaria up to the Rifugio Stella d’Italia and on to the ruins of Forte Sommo Alto, a First World War fort, and back the same way',
    pageName: '13 - Salita al Forte - variante',
    loop: false,
    quote: 'Distanza 4,5 km · Durata 1:28 h · Salita 296 m · Discesa 54 m · Difficoltà Media · “Consigliato a: famiglie, bambini + 6 anni”',
    area: 'Passo Sommo – Rifugio Stella d’Italia – Forte Sommo Alto (Alpe Cimbra)',
    km1: 4.5,
    distance: 9,
    elevation: 350,
    hours: '3.17',
    comment: 'Commune: Folgaria (Regolamento di polizia urbana 2019, Art. 36 c.1 b: a lead on streets and in public places or places open to the public, at most 1.5 m in urban areas). No park, reserve or Natura 2000 site. Roads: none on the line (gravel and earth tracks throughout, lanes 0%); the SS350 runs within 6 m for about 20 m at the Passo Sommo car park, not walked. Built as a there-and-back on the board’s one-way line (owner rule: one-way walks as same-path there-and-back): 9.0 km, 350 m up and down (296 + 54), about 3 h 10 measured by ORMA (DIN 33466). The “variante” in the page name is the board’s own label for this route; it offers no alternative. Grade Media, OSM all track (T1). High point 1,597 m: not a winter walk.',
    startLabel: 'The car park at Passo Sommo, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the car park at Passo Sommo, on the road between Folgaria and Serrada on the Alpe Cimbra.',
      sequence: 'Take the gravel road that climbs from the car park through spruce woods and open clearings, with views over Folgaria. In about an hour it reaches the Rifugio Stella d’Italia. Carry on for another quarter of an hour to Forte Sommo Alto, an Austro-Hungarian fort of the 1914–1918 war. Come back the same way.',
      switches: 'The gravel road up from the Passo Sommo car park; the Rifugio Stella d’Italia after about an hour; on to Forte Sommo Alto; back the same way.',
    },
    routeNumbers: 'From the car park at Passo Sommo, the gravel road up past the Rifugio Stella d’Italia to Forte Sommo Alto, and back the same way.',
    shapeNote: 'There and back on the same way: APT Alpe Cimbra publishes the walk one way up to the fort (4.5 km, 296 m up, 54 m down); ORMA draws the same line back to Passo Sommo.',
    elevationText: 'Official: 4.5 km one way, 296 m of climb and 54 m of descent, 1:28 h, Media, between 1,339 m and 1,597 m (APT Alpe Cimbra on Outdooractive). Drawn there and back, the line measures 9.0 km with 350 m up and down; about 3 h 10 there and back measured by ORMA (DIN 33466).',
    photo: {
      ...MLY, ...img('trentino-18295630.jpg'),
      key: '527744374907161',
      creator: 'aliasatp',
      date: '5 August 2019',
      distance: 13,
      credit: 'The gravel road across a clearing below Forte Sommo Alto, on the walk',
      alt: 'A wide pale gravel track curves across a green clearing between spruce woods, with two walkers on it and the Folgaria valley and mountains behind',
    },
    shade: 50,
    heat: 'low',
    hazards: [
      'The ruins of Forte Sommo Alto have walls and ditches with drops: keep your dog on a lead around the fort',
    ],
    terrainType: 'Gravel and earth forest roads',
    shadeDesc: 'About half in spruce woods; the clearings and the area round the fort are open.',
    terrainDesc: 'A family walk on the Alpe Cimbra above Folgaria, on a comfortable gravel road from Passo Sommo up through spruce woods and clearings with wide views over Folgaria. It passes the Rifugio Stella d’Italia and ends at Forte Sommo Alto, one of the Austro-Hungarian forts built on the plateau before the First World War. APT Alpe Cimbra suggests it for families with children over six.',
    waterDesc: 'OSM maps no drinking water on the line. The Rifugio Stella d’Italia, at about km 3.5, is the only place to stop. Bring water and a bowl for your dog.',
    tips: 'Park at Passo Sommo: 9 km there and back with 350 m of climb, about 3 h 10 by ORMA’s estimate. The Rifugio Stella d’Italia is a good stop on the way; check its opening days out of season.',
    desc: 'A family walk from Passo Sommo above Folgaria on a gravel road past the Rifugio Stella d’Italia to the First World War fort of Forte Sommo Alto, and back the same way. 9 km, about 3 h 10.',
    dogNotes: 'Keep your dog on a lead: Folgaria’s police regulation requires one along streets and in places open to the public, at most 1.5 m in urban areas.',
    sources: ['Comune di Folgaria, Regolamento comunale in materia di polizia urbana (Commissario straordinario, deliberation 21 of 24 May 2019), Art. 36 c.1 b: dogs on a lead along streets and in other public places or places open to the public, at most 1.5 m in urban areas and places open to the public', 'No park, reserve or Natura 2000 site on the line'],
    links: [{ label: 'Comune di Folgaria, Regolamento di polizia urbana (PDF), Art. 36', url: FOLGARIA_REG }],
    line: { km: 9, ascent: 350, time: '3:10' },
    itName: 'Da Passo Sommo al Forte Sommo Alto',
    it: {
      gloss: 'una strada sterrata da Passo Sommo sopra Folgaria fino al Rifugio Stella d’Italia e ai resti del Forte Sommo Alto, un forte della Grande Guerra, e ritorno per la stessa via',
      desc: 'Una passeggiata per famiglie da Passo Sommo sopra Folgaria su una strada sterrata oltre il Rifugio Stella d’Italia fino al Forte Sommo Alto della Grande Guerra, e ritorno per la stessa via. 9 km, circa 3 h 10.',
      tips: 'Parcheggia a Passo Sommo: 9 km tra andata e ritorno con 350 m di dislivello, circa 3 h 10 secondo la stima di ORMA. Il Rifugio Stella d’Italia è una buona sosta lungo la strada; fuori stagione controlla i giorni di apertura.',
      terrainType: 'Strade forestali sterrate e in terra',
      shadeDesc: 'Circa metà nel bosco di abeti; le radure e la zona del forte sono scoperte.',
      terrainDesc: 'Una passeggiata per famiglie sull’Alpe Cimbra sopra Folgaria, su una comoda strada sterrata da Passo Sommo su tra boschi di abeti e radure con ampie vedute panoramiche su Folgaria. Passa dal Rifugio Stella d’Italia e arriva al Forte Sommo Alto, uno dei forti austro-ungarici costruiti sull’altopiano prima della Grande Guerra. L’APT Alpe Cimbra la consiglia alle famiglie con bambini dai sei anni.',
      waterDesc: 'OSM non segna acqua potabile lungo il percorso. Il Rifugio Stella d’Italia, verso il km 3,5, è l’unico punto di sosta. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio: il regolamento di polizia urbana di Folgaria lo richiede lungo le vie e nei luoghi aperti al pubblico, lungo al massimo 1,5 m nelle aree urbane.',
      startLabel: 'Il parcheggio di Passo Sommo, la partenza ufficiale',
      alt: 'Una larga strada di ghiaia chiara curva attraverso una radura verde tra boschi di abeti, con due escursionisti e sullo sfondo la conca di Folgaria e le montagne',
      credit: 'La strada sterrata in una radura sotto il Forte Sommo Alto, sul percorso',
      start: 'Parti dal parcheggio di Passo Sommo, sulla strada tra Folgaria e Serrada sull’Alpe Cimbra.',
      sequence: 'Imbocca la strada sterrata che sale dal parcheggio tra boschi di abeti e radure, con vista su Folgaria. In circa un’ora raggiunge il Rifugio Stella d’Italia. Continua per un altro quarto d’ora fino al Forte Sommo Alto, un forte austro-ungarico della guerra 1914–1918. Torna per la stessa via.',
      switches: 'La strada sterrata dal parcheggio di Passo Sommo; il Rifugio Stella d’Italia dopo circa un’ora; avanti fino al Forte Sommo Alto; ritorno per la stessa via.',
      hazards: [
        'I resti del Forte Sommo Alto hanno muri e fossati con salti: tieni il cane al guinzaglio intorno al forte',
      ],
    },
  },
  {
    id: 'val-genova-nardis-lares',
    oa: 37901963,
    source: CAMPIGLIO,
    name: 'Val Genova: from the Cascata Nardis to the Lares waterfalls',
    slug: 'val-genova-cascate-nardis-lares',
    gloss: 'a path along the Sarca river in the Val Genova from the Cascata Nardis, through conifer woods and over small bridges, to the foot of the Lares waterfalls, and back the same way',
    pageName: 'Cascate Nardis, Val Genova la valle delle Cascate',
    loop: false,
    quote: 'Distanza 9,6 km · Durata 3:30 h · Salita 330 m · Discesa 330 m · Difficoltà Media · “Ripercorrere a ritroso l’itinerario fino al punto di partenza”',
    area: 'Val Genova – Cascata Nardis – Cascate di Lares (Val Rendena)',
    km1: 9.6,
    distance: 9.6,
    elevation: 330,
    hours: '3.5',
    comment: 'There and back the same way: the board’s own line goes to the Lares waterfalls and back, and its 9.6 km already includes the return (“Ripercorrere a ritroso l’itinerario fino al punto di partenza”; no doubling). Park: Parco Naturale Adamello Brenta (Norme di attuazione del Piano del Parco, Art. 28 c.6 c: dogs always on a lead anywhere in the park); the Val Genova is RSA7, a reserve with no access, season or dog rules of its own (Art. 17), not an RSP, so the 1 April–15 July stay-on-path rule (Art. 16 c.5) does not apply; Natura 2000 ZSC IT3120175 and ZPS IT3120158 Adamello over the whole line. Communes: Caderzone Terme at Nardis (lead, at most 1.5 m in places open to the public), Giustino (lead in public places) and Massimeno at Lares (no rule online). Roads: none on the line (path 97%, lanes 0%). The page offers a shorter walk from Ponte Rosso: not built. Grade Media; OSM marks about half the path mountain_hiking (T2): caution line. High point 1,251 m: not a winter walk.',
    startLabel: 'The bridge in front of the Cascata Nardis, by the Rifugio Cascate Nardis, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'From Carisolo, 2 km north of Pinzolo, take the road into the Val Genova and drive (or take the park’s summer shuttle bus) to the Cascata Nardis. Park opposite the Rifugio Cascate Nardis; parking is free only out of season.',
      sequence: 'Cross the bridge in front of the Cascata Nardis, which falls more than 130 m in one spectacular drop. Take the path signed by the Parco Naturale Adamello Brenta on the right of the Rifugio Cascate Nardis. Follow it along the Sarca river through conifer woods, gently up and down. Cross the stream coming down from the Cascata di Siniciaga and carry on, almost level, to the Valle di Lares. From there the last stretch, SAT path 214, climbs gently to the foot of the Lares waterfalls. Come back the same way.',
      switches: 'Over the bridge at the Cascata Nardis; the park path on the right of the Rifugio Cascate Nardis; along the Sarca through the woods; across the stream below the Cascata di Siniciaga; on to the Valle di Lares; SAT 214 up to the Lares waterfalls; back the same way.',
    },
    routeNumbers: 'From the Cascata Nardis, the park path along the Sarca to the Valle di Lares and SAT 214 to the Lares waterfalls, and back the same way.',
    shapeNote: 'There and back on the same way, as Madonna di Campiglio APT draws it: up the valley to the Lares waterfalls and back (9.6 km in all, 3:30 h).',
    elevationText: 'Official: 9.6 km there and back, 330 m up and down, 3:30 h, Media, between 924 m and 1,251 m (Madonna di Campiglio APT on Outdooractive).',
    photo: {
      ...BYSA3, ...img('trentino-37901963.jpg'),
      file: 'Cascades Nardi Italia.jpg',
      creator: 'Xavier Caré',
      date: '18 July 2008',
      distance: 27,
      credit: 'The Cascata Nardis and the bridge at the start of the walk',
      alt: 'Two white waterfalls pour down a grey rock face into a boulder-strewn stream, with a wooden footbridge and green woods below',
    },
    shade: 70,
    heat: 'low',
    hazards: [
      'Madonna di Campiglio APT grades the walk Media, and about half the path is a mountain path (T2): wear proper shoes and take it slowly with your dog',
      'The path runs beside the Sarca, a fast mountain river, and crosses side streams: keep your dog on its lead and out of the water',
    ],
    terrainType: 'Woodland path and short stretches of forest road',
    shadeDesc: 'Mostly in conifer woods along the river; open at the Malga Genova meadows and at the waterfalls.',
    terrainDesc: 'A walk in the Val Genova, “the valley of the waterfalls”, in the Parco Naturale Adamello Brenta and its Geopark. A park path follows the Sarca river through conifer woods and over small bridges, gently up and down, from the Cascata Nardis, which drops more than 130 m, past the Cascata di Siniciaga to the roaring Lares waterfalls. The Malga Genova meadows on the way are good for a rest and a picnic.',
    waterDesc: 'The Sarca river runs beside the path all the way, and side streams cross it below the waterfalls; OSM maps no drinking fountain. Bring water and a bowl for your dog, and keep it out of the fast water.',
    tips: 'Park at the Cascata Nardis (paid in season) or take the park’s summer shuttle bus: 9.6 km there and back, about 3 h 30. Out of season some huts are closed and the shuttle does not run. The Malga Genova meadows are a good picnic spot.',
    desc: 'A walk along the Sarca river in the Val Genova, in the Adamello Brenta park, from the Cascata Nardis through the woods to the Lares waterfalls, and back the same way. 9.6 km, about 3 h 30.',
    dogNotes: 'Keep your dog on a lead all the way: the Parco Naturale Adamello Brenta requires dogs on a lead at all times anywhere in the park. On the park’s shuttle buses dogs need a lead and a muzzle.',
    sources: ['Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (Variante 2018, Giunta provinciale deliberation 2029 of 13 December 2019), Art. 28 c.6 c: dogs must always be kept on a lead in the park; the Val Genova is RSA7 (Art. 17), with no access, season or dog rule of its own', 'Parco Naturale Adamello Brenta, mobility FAQ: dogs may ride the park’s shuttle buses on a lead and with a muzzle', 'Comune di Caderzone Terme, Regolamento di polizia urbana (DCC 5 of 20 March 2003), Art. 30 c.2–3: dogs on a lead, at most 1.5 m in places open to the public; Comune di Giustino, Regolamento di polizia urbana (DCC 24 of 15 September 2014), Art. 31 c.1 b: a lead along streets and in public places; Comune di Massimeno: no dog rule is published online'],
    links: [
      { label: 'Parco Naturale Adamello Brenta, Norme di attuazione del Piano del Parco (PDF), Art. 28', url: PNAB_NORME },
      { label: 'Parco Naturale Adamello Brenta, rules on wildlife and dogs', url: PNAB_FAUNA },
      { label: 'Parco Naturale Adamello Brenta, mobility FAQ (dogs on the shuttle buses)', url: PNAB_BUS },
    ],
    line: { km: 9.6, ascent: 330, time: '3:30', thereAndBack: false },
    itName: 'Val Genova: dalla Cascata Nardis alle Cascate di Lares',
    it: {
      more: { 'Sarca di Genova': 'Sarca di Genova' },
      gloss: 'un sentiero lungo il fiume Sarca in Val Genova dalla Cascata Nardis, tra boschi di conifere e ponticelli, fino ai piedi delle Cascate di Lares, e ritorno per la stessa via',
      desc: 'Una passeggiata lungo il Sarca in Val Genova, nel Parco Adamello Brenta, dalla Cascata Nardis nel bosco fino alle Cascate di Lares, e ritorno per la stessa via. 9,6 km, circa 3 h 30.',
      tips: 'Parcheggia alle Cascate Nardis (a pagamento in stagione) o prendi il bus navetta estivo del Parco: 9,6 km tra andata e ritorno, circa 3 h 30. Fuori stagione alcuni rifugi sono chiusi e la navetta non è attiva. I prati di Malga Genova sono ideali per un picnic.',
      terrainType: 'Sentiero nel bosco e brevi tratti di strada forestale',
      shadeDesc: 'Per lo più nel bosco di conifere lungo il fiume; scoperto ai prati di Malga Genova e alle cascate.',
      terrainDesc: 'Una passeggiata in Val Genova, “la valle delle cascate”, nel Parco Naturale Adamello Brenta e nel suo Geopark. Un sentiero del Parco costeggia il fiume Sarca (la Sarca di Genova) tra boschi di conifere e ponticelli, in dolci saliscendi, dalla Cascata Nardis, con il suo salto di oltre 130 metri, oltre la Cascata di Siniciaga fino alle fragorose Cascate di Lares. I prati di Malga Genova lungo la strada sono ideali per una sosta e un picnic.',
      waterDesc: 'Il Sarca scorre accanto al sentiero per tutto il percorso e alcuni torrenti laterali lo attraversano sotto le cascate; OSM non segna fontanelle. Porta acqua e una ciotola per il cane, e tienilo lontano dall’acqua veloce.',
      dogNotes: 'Tieni il cane al guinzaglio per tutto il percorso: il Parco Naturale Adamello Brenta impone di tenere sempre i cani al guinzaglio in tutto il territorio del Parco. Sui bus navetta del Parco i cani devono avere guinzaglio e museruola.',
      startLabel: 'Il ponte davanti alla Cascata Nardis, accanto al Rifugio Cascate Nardis, la partenza ufficiale',
      alt: 'Due cascate bianche scendono da una parete di roccia grigia in un torrente pieno di massi, con una passerella di legno e boschi verdi sotto',
      credit: 'La Cascata Nardis e il ponte alla partenza del percorso',
      start: 'Da Carisolo, 2 km a nord di Pinzolo, imbocca la strada per la Val Genova e arriva in macchina (o con il bus navetta estivo del Parco) alle Cascate Nardis. Parcheggia di fronte al Rifugio Cascate Nardis; il parcheggio è gratuito solo fuori stagione.',
      sequence: 'Attraversa il ponte di fronte alla Cascata Nardis, con il suo spettacolare salto verticale di oltre 130 metri. Imbocca il sentiero, ben segnalato dal Parco Naturale Adamello Brenta, alla destra del Rifugio Cascate Nardis. Prosegui costeggiando il fiume Sarca nel bosco di conifere, in saliscendi. Attraversa il torrente che scende dalla Cascata di Siniciaga e continua, quasi in piano, fino alla Valle di Lares. Da qui l’ultimo tratto, il sentiero SAT 214, conduce in leggera salita sotto le Cascate di Lares. Ripercorri a ritroso l’itinerario fino alla partenza.',
      switches: 'Il ponte alla Cascata Nardis; il sentiero del Parco alla destra del Rifugio Cascate Nardis; lungo il Sarca nel bosco; il torrente sotto la Cascata di Siniciaga; avanti fino alla Valle di Lares; il SAT 214 fino alle Cascate di Lares; ritorno per la stessa via.',
      hazards: [
        'L’APT Madonna di Campiglio classifica il percorso Media, e circa metà del sentiero è sentiero di montagna (T2): porta scarpe adatte e procedi con calma insieme al cane',
        'Il sentiero corre accanto al Sarca, un torrente di montagna veloce, e attraversa alcuni torrenti laterali: tieni il cane al guinzaglio e fuori dall’acqua',
      ],
    },
  },
  {
    id: 'monterovere-rio-torto',
    oa: 24373514,
    source: CIMBRA,
    name: 'SAT E299 down the Rio Torto from Monterovere',
    slug: 'sentiero-del-rio-torto-monterovere',
    gloss: 'the old border path from Monterovere past a giant silver fir and the Palù di Monte Rovere biotope, down the wild Rio Torto valley to the old Austro-Italian frontier, and back the same way',
    pageName: 'SAT / E299 - Sentiero del Rio Torto',
    loop: false,
    quote: 'Distanza 4,9 km · Durata 1:36 h · Salita 29 m · Discesa 460 m · Difficoltà Media · “In caso di forti piogge è sconsigliato il guado del torrente”',
    area: 'Monterovere – Malga Laghetto – Rio Torto (Alpe Cimbra)',
    km1: 4.9,
    distance: 9.8,
    elevation: 489,
    hours: '3.83',
    comment: 'Communes: Caldonazzo at Monterovere (Regolamento cani 2016, Art. 9 c.2 a: a lead of at most 1.5 m in urban areas and places open to the public; Art. 10: large dogs always on a lead) and Lavarone for the rest of the line (no police or animal regulation with a dog rule is published online). Protected: ZSC IT3120088 Palù di Monte Rovere and the riserva locale Laghetto, about 9% of the line, beside the path; the province’s conservation measures set no dog rule. Roads: the start crosses the SS349 and Via Trento at Monterovere (under 100 m); lanes 24% (the lane to the water works and service tracks). Built as a there-and-back on the board’s one-way line (owner rule): 9.8 km, 489 m up and down (29 + 460), about 3 h 50 measured by ORMA (DIN 33466). Grade Media; OSM marks about 3 km of path mountain_hiking (T2): caution line; the page advises against the fords after heavy rain: hazard line. High point 1,260 m: not a winter walk.',
    startLabel: 'The chapel of San Rocco at Monterovere, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the little chapel of San Rocco at Monterovere, built in 1844 by the community of Caldonazzo, on the saddle 6 km from Lavarone where the road for Luserna branches off. There is parking near the start.',
      sequence: 'Take the path that drops into the fir wood and soon reaches the Avéz del Prinzep, a monumental silver fir more than 54 m tall. A comfortable path runs beside the Malga Laghetto biotope to the old Malga Laghetto holiday complex. Skirt the built-up area and take the small paved lane down to the water works, where the Rio Torto forest road begins, once an Austrian military road. It winds down the valley almost to the old border; near its end a path drops gradually to the stream bed, usually dry here. Ford the stream several times in a wild, untouched setting between steep slopes, past La Stretta, La Parada and La Stala to Le Trincee, where CAI path 598 climbs off towards Forte Belvedere. Ford the stream one last time to the Sella del Cavallo, at the fork for path 298 to Masetti. Turn here and come back the same way, uphill all the way to Monterovere.',
      switches: 'Into the fir wood from the chapel of San Rocco; the Avéz del Prinzep; beside the Malga Laghetto biotope; round Malga Laghetto and down the lane to the water works; the Rio Torto forest road down the valley; the path down to the stream bed; the fords past La Stretta, La Parada and La Stala to Le Trincee; the last ford to the Sella del Cavallo; back the same way.',
    },
    routeNumbers: 'SAT E299 from the chapel of San Rocco at Monterovere, past the Avéz del Prinzep and Malga Laghetto, down the Rio Torto forest road and the stream-bed path to the Sella del Cavallo, and back the same way.',
    shapeNote: 'There and back on the same way: APT Alpe Cimbra publishes the walk one way down the valley (4.9 km, 29 m up, 460 m down); ORMA draws the same line back up to Monterovere.',
    elevationText: 'Official: 4.9 km one way, 29 m of climb and 460 m of descent, 1:36 h, Media, between 800 m and 1,260 m (APT Alpe Cimbra on Outdooractive). Drawn there and back, the line measures 9.6 km with 489 m up and down; about 3 h 50 there and back measured by ORMA (DIN 33466).',
    photo: {
      ...BYSA4, ...img('trentino-24373514.jpg'),
      file: 'Lavarone, Palu\' Monte Rovere, percorso di visita.jpg',
      creator: 'FranTN',
      date: '5 June 2018',
      distance: 7,
      credit: 'The path beside the Palù di Monte Rovere biotope, on the walk',
      alt: 'A gravel path with a wooden picnic table and a rail fence runs under tall firs beside a marshy meadow',
    },
    shade: 40,
    heat: 'moderate',
    hazards: [
      'The path fords the Rio Torto several times: APT Alpe Cimbra advises against the fords after heavy rain',
      'About 3 km of the path is a mountain path (T2) in a wild, steep-sided valley: wear proper shoes and take it slowly with your dog',
      'The whole 460 m descent has to be climbed again on the way back: keep some energy for your dog',
      'The start crosses the SS349 at Monterovere: keep your dog on a lead at the road',
    ],
    terrainType: 'Woodland path, forest road and stream-bed path',
    shadeDesc: 'Fir wood at the start and woods on the valley sides; the stream bed and the biotope are more open.',
    terrainDesc: 'A historic path down the Rio Torto valley, the old link between the Val d’Astico and the upper Valsugana, used by emigrants, smugglers and, around the First World War, by patrols guarding the border between Austria-Hungary and Italy. It starts at the 1844 chapel of San Rocco at Monterovere, passes the Avéz del Prinzep, a monumental silver fir over 54 m tall, and the Palù di Monte Rovere biotope, then follows an old Austrian military road and a path down the wild stream bed to the old frontier.',
    waterDesc: 'The Rio Torto runs down the valley, but its bed is usually dry in this part; OSM maps no drinking water. Bring water and a bowl for your dog.',
    tips: 'Park near the chapel at Monterovere: 9.8 km there and back with 489 m of climb, about 3 h 50 by ORMA’s estimate. The way down is easy; save energy for the climb back. Skip it after heavy rain, when the fords are not advised.',
    desc: 'A historic border path from Monterovere past a giant silver fir and the Palù di Monte Rovere down the wild Rio Torto valley to the old frontier, and back the same way. 9.8 km, about 3 h 50.',
    dogNotes: 'Keep your dog on a lead of at most 1.5 m at Monterovere: Caldonazzo’s dog regulation requires one in urban areas and places open to the public, and large dogs on a lead everywhere in the commune.',
    sources: ['Comune di Caldonazzo, Regolamento per la detenzione, possesso, conduzione e circolazione dei cani (DCC 21 of 28 April 2016, Art. 18 amended 2019), Art. 9 c.2 a: a lead of at most 1.5 m in urban areas and places open to the public; Art. 10: large dogs must be kept on a lead', 'Comune di Lavarone: no police or animal regulation with a dog rule is published online', 'Provincia autonoma di Trento, conservation measures for ZSC IT3120088 Palù di Monte Rovere: no dog rule'],
    links: [{ label: 'Comune di Caldonazzo, Regolamento cani (PDF), Art. 9–10', url: CALDONAZZO_REG }],
    line: { km: 9.8, ascent: 489, time: '3:50' },
    itName: 'SAT E299 lungo il Rio Torto da Monterovere',
    it: {
      more: { 'Rio Torto': 'Rio Torto' },
      gloss: 'l’antico sentiero di confine da Monterovere oltre un abete monumentale e il biotopo del Palù di Monte Rovere, giù per la selvaggia valle del Rio Torto fino al vecchio confine austro-italiano, e ritorno per la stessa via',
      desc: 'Uno storico sentiero di confine da Monterovere oltre un abete monumentale e il Palù di Monte Rovere, giù per la selvaggia valle del Rio Torto fino al vecchio confine, e ritorno per la stessa via. 9,8 km, circa 3 h 50.',
      tips: 'Parcheggia vicino alla chiesetta di Monterovere: 9,8 km tra andata e ritorno con 489 m di dislivello, circa 3 h 50 secondo la stima di ORMA. La discesa è facile; tieni le energie per la risalita. Evitalo dopo forti piogge, quando i guadi sono sconsigliati.',
      terrainType: 'Sentiero nel bosco, strada forestale e sentiero sul greto',
      shadeDesc: 'Abetaia alla partenza e boschi sui versanti della valle; il greto e il biotopo sono più aperti.',
      terrainDesc: 'Uno storico percorso che scende la valle del Rio Torto, antico collegamento fra la Val d’Astico e l’Alta Valsugana, frequentato da emigranti, contrabbandieri e, all’epoca della Grande Guerra, dalle pattuglie di confine fra l’Impero austro-ungarico e il Regno d’Italia. Parte dalla chiesetta di San Rocco del 1844 a Monterovere, passa dall’Avéz del Prinzep, un abete bianco monumentale alto oltre 54 metri, e dal biotopo del Palù di Monte Rovere, poi segue una vecchia strada militare austriaca e un sentiero sul greto selvaggio del torrente fino al vecchio confine.',
      waterDesc: 'Il Rio Torto scende lungo la valle, ma in questo tratto il greto è di solito asciutto; OSM non segna acqua potabile. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Tieni il cane al guinzaglio, lungo al massimo 1,5 m, a Monterovere: il regolamento sui cani di Caldonazzo lo richiede nelle aree urbane e nei luoghi aperti al pubblico, e i cani di grossa taglia al guinzaglio in tutto il comune.',
      startLabel: 'La chiesetta di San Rocco a Monterovere, la partenza ufficiale',
      alt: 'Un sentiero in ghiaia con un tavolo da picnic in legno e una staccionata corre sotto alti abeti accanto a un prato paludoso',
      credit: 'Il sentiero accanto al biotopo del Palù di Monte Rovere, sul percorso',
      start: 'Parti dalla chiesetta devozionale di San Rocco a Monterovere, eretta nel 1844 dalla Comunità di Caldonazzo, sulla sella a 6 km da Lavarone dove si stacca la strada per Luserna. Si può parcheggiare vicino alla partenza.',
      sequence: 'Imbocca il sentiero che scende nell’abetaia e in breve porta all’Avéz del Prinzep, abete bianco monumentale alto oltre 54 metri. Per comodo sentiero costeggia il biotopo di Malga Laghetto fino al vecchio complesso turistico di Malga Laghetto. Aggira l’area urbanizzata e prendi la stradina asfaltata che scende al depuratore, dove inizia la strada forestale del Rio Torto, un tempo strada militare austriaca. Scende lungo il vallone fin quasi al vecchio confine; verso la fine un sentiero si abbassa progressivamente sul greto del torrente, qui di solito asciutto. Guada il torrente alcune volte, in un ambiente integro e selvaggio tra versanti ripidi, oltre La Stretta, La Parada e La Stala fino a Le Trincee, dove si stacca il sentiero CAI 598 per il Forte Belvedere. Guada il torrente un’ultima volta fino alla Sella del Cavallo, al bivio del sentiero 298 per Masetti. Qui torna indietro per la stessa via, in salita fino a Monterovere.',
      switches: 'Nell’abetaia dalla chiesetta di San Rocco; l’Avéz del Prinzep; lungo il biotopo di Malga Laghetto; intorno a Malga Laghetto e giù per la stradina fino al depuratore; la strada forestale del Rio Torto giù per la valle; il sentiero fino al greto; i guadi oltre La Stretta, La Parada e La Stala fino a Le Trincee; l’ultimo guado fino alla Sella del Cavallo; ritorno per la stessa via.',
      hazards: [
        'Il sentiero guada il Rio Torto più volte: l’APT Alpe Cimbra sconsiglia i guadi in caso di forti piogge',
        'Circa 3 km del sentiero sono sentiero di montagna (T2) in una valle selvaggia e ripida: porta scarpe adatte e procedi con calma insieme al cane',
        'I 460 m di discesa vanno tutti risaliti al ritorno: tieni da parte le energie per il cane',
        'La partenza attraversa la SS349 a Monterovere: tieni il cane al guinzaglio sulla strada',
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
  batch: 'Trentino batch 6 (Forte Sommo Alto, Val Genova Nardis–Lares, Rio Torto)',
  at: '2026-12-02T18:00:00.000Z',
  source: { ...CIMBRA, tag: 'tourist board', header: () => 'Trentino batch 6, board walks on Outdooractive' },
  countNote: 'with three Trentino walks: Passo Sommo to Forte Sommo Alto, the Val Genova from the Cascata Nardis to the Lares waterfalls, and SAT E299 down the Rio Torto.',
  walks,
};

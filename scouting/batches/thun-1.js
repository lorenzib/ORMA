// Lake Thun batch 1, screened 2 December 2026 from Interlaken Tourismus on Outdooractive, when
// the Swiss lane turned to low pools for the winter-share rule (owner, 20 Nov and 2 Dec 2026):
// the walk stays under 800 m and the board recommends it in every month.
// Lake Thun shore (Spiez, Sigriswil, Merligen, Gunten, Hilterfingen, Wilderswil): 24 candidates;
// the 15 from Tourenplaner SCHWEIZ are left out (a hiking magazine, not a board) or go over 800 m;
// 9 Interlaken Tourismus walks, 7 drawn, 4 on the board's own line; three fail the roads rule
// (Merligen – Gunten, Interlaken – Rugen – Wilderswil, Wilderswil castles), so this batch takes
// the Sigriswil gorge loop. Funnel, holds and sources: shared notes screen-swiss/thun.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const INTERLAKEN = {
  name: 'Interlaken Tourismus',
  publisher: 'Interlaken Tourismus (the Interlaken regional tourist board, on Outdooractive)',
  operator: 'Interlaken Tourismus',
  authority: 'Interlaken Tourismus',
  portal: 'Interlaken Tourismus on Outdooractive',
  tag: 'tourist board',
};

const BE_URL = 'https://www.belex.sites.be.ch/app/de/texts_of_law/916.31';
const BE_LINK = { label: 'Canton of Bern dog law (Hundegesetz, BSG 916.31), Art. 7: lead on grazed pastures', url: BE_URL };
const BE_SOURCE = 'Canton of Bern dog law (Hundegesetz, BSG 916.31, version of 1 April 2021), Art. 7 Abs. 1 lit. d: dogs must be on a lead “beim Betreten von Weiden, auf denen sich Nutztiere aufhalten (bestossene Weiden)”, on pastures where livestock is grazing; lit. c also asks for a lead at stations and stops';
const BE_LEAD = 'In the canton of Bern, keep your dog on a lead on any pasture where cows, sheep or goats are grazing (cantonal dog law, Art. 7).';
const BE_LEAD_IT = 'Nel Canton Berna tieni il cane al guinzaglio su ogni pascolo dove pascolano mucche, pecore o capre (legge cantonale sui cani, art. 7).';
const BRIDGE_URL = 'https://brueckenweg.ch/panoramabruecke-sigriswil/tickets-und-preise';
const BRIDGE_LINK = { label: 'Panoramabrücke Sigriswil: tickets and prices', url: BRIDGE_URL };

const walks = [
  {
    id: 'thun-sigriswil-panoramabruecke-gumischlucht',
    oa: 256311963,
    source: INTERLAKEN,
    name: 'Sigriswil suspension bridge and Gummi gorge',
    slug: 'sigriswil-suspension-bridge-and-gummi-gorge-loop',
    gloss: 'a short loop from the village of Sigriswil above Lake Thun, across the Panoramabrücke, a suspension bridge 340 m long and 180 m above the Gummi gorge, and back through the gorge on a nature trail and over the Gumisteg footbridge',
    pageName: 'Sigriswil: ponte panoramico – gola di Gumi',
    loop: true,
    quote: 'Distanza 2,1 km · Durata 0:45 h · Salita 98 m · Discesa 98 m · Facile · “Al ritorno non prendere la variante comoda sul ponte, ma percorri il sentiero tematico attraverso la gola”',
    area: 'Sigriswil Dorf – Räftlistrasse – Panoramabrücke Sigriswil – Gummi gorge – Gumisteg – Sigriswil (Sigriswil)',
    km1: 2.1,
    distance: 2.1,
    elevation: 98,
    hours: '0.75',
    comment: 'Commune: Sigriswil. No federal hunting reserve, bird reserve, park, BLN landscape or wildlife rest zone on the line (geo.admin.ch identify). Loop as published. Roads: village lanes in Sigriswil at the start and end (residential and service) 270 m, 13% of the line; no main road. The bridge is a 340 m suspension bridge with a metal deck; crossing it costs CHF 8 for adults (free under 16 and for Sigriswil residents), paid to a ranger on site; dogs are allowed (brueckenweg.ch, Interlaken Tourismus). The gorge path is OSM hiking (340 m), board Facile. Board figures and time. Dog rule: Bern lead on grazed pastures (Hundegesetz Art. 7 lit. d); Sigriswil publishes no dog rule of its own (only a dog-tax ordinance, 2012).',
    routeText: 'Official 2.1 km loop from Sigriswil over the Panoramabrücke and back through the Gummi gorge, as Interlaken Tourismus publishes it on Outdooractive (98 m up and down, 0:45 h, Facile), on the board’s own line.',
    startLabel: 'Sigriswil, Dorf bus stop, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start at the Sigriswil, Dorf bus stop in the village centre (buses from Thun and Gunten), the board’s start.',
      sequence: 'Walk past the church on the Vikar-Kuhn-Weg and down the Räftlistrasse, then take the footpath below the school to the Panoramabrücke Sigriswil. Pay at the ranger’s post and cross the bridge, 340 m long and 180 m above the Gummi gorge, with Lake Thun and the Niesen below. On the far side, do not come back over the bridge: follow the nature trail down into the Gummi gorge, with panels on its nature, rock and protected forest, then cross the stream on the Gumisteg footbridge and climb the Gumiweg and the Raftstrasse back to the village centre.',
      switches: 'Vikar-Kuhn-Weg past the church; Räftlistrasse; footpath below the school to the bridge; Panoramabrücke across the gorge; nature trail down through the Gummi gorge; Gumisteg footbridge; Gumiweg and Raftstrasse back to Sigriswil, Dorf.',
    },
    routeNumbers: 'From Sigriswil over the Panoramabrücke and back through the Gummi gorge on the yellow-signed Bernese hiking paths, as Interlaken Tourismus describes it.',
    shapeNote: 'A loop as Interlaken Tourismus publishes it: out over the Panoramabrücke and back through the Gummi gorge, never on the same path twice.',
    elevationText: 'Official loop: 2.1 km, 98 m up and 98 m down, 0:45 h, Facile, between 700 m and 798 m (Interlaken Tourismus, Outdooractive 256311963).',
    photo: {
      platform: 'mapillary',
      key: '960098728128683',
      local: 'thun-sigriswil-bridge-lake.jpg',
      src: 'thun-1/img/thun-sigriswil-bridge-lake.jpg',
      creator: 'beat',
      licence: 'CC BY-SA 4.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      date: '27 July 2017',
      distance: 14,
      credit: 'Lake Thun and the Niesen from the Panoramabrücke Sigriswil',
      alt: 'A turquoise lake seen from high above, between steep wooded slopes, with a pointed mountain and a row of peaks across the water under white clouds',
    },
    shade: 52,
    heat: 'moderate',
    hazards: [
      'The suspension bridge has a see-through metal deck high above the gorge and sways a little: some dogs find it frightening, so keep yours on a short lead and turn back by the gorge path if it will not cross',
      'Crossing the bridge costs CHF 8 for adults (free under 16), paid to a ranger on site; the gorge path is free',
      'The gorge path is narrow and steep in places, slippery when wet or icy: take it slowly with your dog close',
    ],
    terrainType: 'A suspension bridge, a narrow gorge path with steps, and village lanes',
    shadeDesc: 'About half in shade, in the forest of the Gummi gorge; the bridge and the village are open, with wide views of the lake.',
    terrainDesc: 'A short walk to one of the best-known sights of Lake Thun: the Panoramabrücke at Sigriswil, a suspension bridge 340 m long hanging 180 m above the Gummi gorge, with Lake Thun, the Niesen and the Bernese Alps beyond. The way back drops into the gorge itself, on a nature trail through protected forest, and crosses the stream on the Gumisteg footbridge.',
    waterDesc: 'Drinking water in Sigriswil at the start, by the bus stop. Nothing on the loop itself apart from the stream in the gorge: bring water for your dog.',
    dogNotes: `${BE_LEAD} Dogs are allowed on the Panoramabrücke.`,
    tips: 'Start at the Sigriswil, Dorf bus stop: a 2.1 km loop with 98 m of climb, 0:45 h as the board gives it. Bring CHF 8 per adult for the bridge. Low and recommended by the board in every month, it is a short winter outing; take care on the gorge path after frost.',
    desc: 'From Sigriswil across the Panoramabrücke, 180 m above the Gummi gorge with Lake Thun below, and back through the gorge: about 2.1 km, 45 minutes.',
    sources: [
      BE_SOURCE + '; Sigriswil publishes no dog rule of its own online (only a dog-tax ordinance, 10 Dec 2012), so the cantonal rule applies',
      'Panoramabrücke Sigriswil (Verein Panorama-Rundweg Thunersee, brueckenweg.ch): crossing costs CHF 8 for adults, free under 16 and for Sigriswil residents (“Die Überquerung der Panoramabrücke Sigriswil ist kostenpflichtig”); suitable for pets (“auch für Haustiere … gut geeignet”); Interlaken Tourismus lists the bridge as pets allowed',
      'geo.admin.ch (Swiss federal geoportal): no federal hunting reserve, bird reserve, park, BLN landscape or wildlife rest zone on the line',
    ],
    links: [BE_LINK, BRIDGE_LINK],
    line: { km: 2.1, ascent: 98, time: '0:45' },
    itName: 'Ponte panoramico di Sigriswil e gola di Gumi',
    it: {
      gloss: 'un breve anello dal villaggio di Sigriswil sopra il Lago di Thun, attraverso il Panoramabrücke, un ponte sospeso lungo 340 m e alto 180 m sopra la gola di Gumi, e ritorno per la gola su un sentiero naturalistico e la passerella Gumisteg',
      desc: 'Da Sigriswil attraverso il Panoramabrücke, 180 m sopra la gola di Gumi con il Lago di Thun sotto, e ritorno per la gola: circa 2,1 km, 45 minuti.',
      tips: 'Parti dalla fermata Sigriswil, Dorf: un anello di 2,1 km con 98 m di dislivello, 0:45 h come indica il portale. Porta 8 franchi a persona adulta per il ponte. Basso e consigliato dal portale in tutti i mesi, è una breve uscita invernale; attenzione sul sentiero della gola dopo il gelo.',
      terrainType: 'Un ponte sospeso, uno stretto sentiero di gola con gradini e stradine di paese',
      shadeDesc: 'Circa metà all’ombra, nel bosco della gola di Gumi; il ponte e il villaggio sono aperti, con ampie viste sul lago.',
      terrainDesc: 'Una breve passeggiata verso una delle attrazioni più note del Lago di Thun: il Panoramabrücke di Sigriswil, un ponte sospeso lungo 340 m a 180 m sopra la gola di Gumi, con il Lago di Thun, il Niesen e le Alpi bernesi sullo sfondo. Il ritorno scende nella gola stessa, su un sentiero naturalistico nel bosco protetto, e attraversa il torrente sulla passerella Gumisteg.',
      waterDesc: 'Acqua potabile a Sigriswil alla partenza, vicino alla fermata dell’autobus. Nient’altro lungo l’anello, a parte il torrente nella gola: porta acqua per il cane.',
      dogNotes: `${BE_LEAD_IT} I cani sono ammessi sul Panoramabrücke.`,
      startLabel: 'Sigriswil, fermata dell’autobus Dorf, la partenza ufficiale',
      alt: 'Un lago turchese visto dall’alto tra ripidi pendii boscosi, con una montagna a punta e una fila di cime sull’altra sponda sotto nuvole bianche',
      credit: 'Il Lago di Thun e il Niesen dal Panoramabrücke di Sigriswil',
      start: 'Parti dalla fermata dell’autobus Sigriswil, Dorf, nel centro del villaggio (autobus da Thun e da Gunten), la partenza indicata dal portale.',
      sequence: 'Passa accanto alla chiesa sul Vikar-Kuhn-Weg e scendi per la Räftlistrasse, poi prendi il sentiero pedonale sotto la scuola fino al Panoramabrücke di Sigriswil. Paga al posto del ranger e attraversa il ponte, lungo 340 m e alto 180 m sopra la gola di Gumi, con il Lago di Thun e il Niesen sotto. Sull’altro lato non tornare sul ponte: segui il sentiero naturalistico che scende nella gola di Gumi, con pannelli sulla natura, la roccia e il bosco protetto, poi attraversa il torrente sulla passerella Gumisteg e risali per il Gumiweg e la Raftstrasse fino al centro del villaggio.',
      switches: 'Vikar-Kuhn-Weg accanto alla chiesa; Räftlistrasse; sentiero pedonale sotto la scuola fino al ponte; Panoramabrücke sopra la gola; sentiero naturalistico giù per la gola di Gumi; passerella Gumisteg; Gumiweg e Raftstrasse fino a Sigriswil, Dorf.',
      hazards: [
        'Il ponte sospeso ha un piano in metallo traforato alto sopra la gola e oscilla un po’: alcuni cani hanno paura, quindi tieni il tuo al guinzaglio corto e, se non vuole attraversare, torna per il sentiero della gola',
        'L’attraversamento del ponte costa 8 franchi per gli adulti (gratis sotto i 16 anni), da pagare al ranger sul posto; il sentiero della gola è gratuito',
        'Il sentiero della gola è stretto e a tratti ripido, scivoloso se bagnato o ghiacciato: procedi piano con il cane vicino',
      ],
    },
  },
];

for (const walk of walks) walk.page = OA(walk.oa);

module.exports = {
  batch: 'Lake Thun batch 1 (Interlaken Tourismus)',
  at: '2026-12-03T11:00:00.000Z',
  source: { ...INTERLAKEN, header: () => 'Lake Thun batch 1, walks from Interlaken Tourismus on Outdooractive' },
  countNote: 'with the Sigriswil suspension bridge and Gummi gorge loop on Lake Thun.',
  walks,
};

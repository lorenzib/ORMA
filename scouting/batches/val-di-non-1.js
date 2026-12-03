// APT Val di Non batch 1, from the 3 December 2026 screen of the APT Val di Non pool on Outdooractive (queue row 38:
// 106 walks found by pool discovery on 2 December; 63 of them were already screened in the November Trentino OA screen
// or are in open batch PRs, 32 are over the published size limits). Of the 11 new ones one is built: the castle road
// between Dercolo and Castel Belasi in the lower Val di Non, a winter walk (high point 518 m). Its page has no closure
// or segnalazione. Held: Castel Bragher among meadows and forests (lanes 58% of the walk, over half) and the Cammino
// Jacopeo d'Anaunia stage I part 1 (one-way, lanes 51% as a there-and-back, 90 m on the SS43dir); the Jacopeo stage I
// part 2 (one-way 11.2 km, too long doubled); the Confine culturale walk (one-way; doubled, the builder's own line comes
// straight back mid-walk). Not drawable: the six winter snow walks (Mezzavia and Malga di Romeno, Doss da Spin, the Lez
// of Rumo, Regole di Malosco – Paradiso, Rifugio Arnica – Dovena pond, Maso Stasal of Rumo), whose tracks run off the
// OSM paths.
// Castel Belasi is built from val-di-non-1/57161681.gpx: the board line without two drawing stubs (an 88 m kink up a
// track near Molino Cova and a 56 m dead end in Segonzone) that the builder read as spurs; neither is a side trip the
// page names.
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const OA = id => `https://www.outdooractive.com/it/r/${id}`;

const APT = {
  name: 'APT Val di Non',
  publisher: 'APT Val di Non (on Outdooractive)',
  operator: 'APT Val di Non',
  authority: 'APT Val di Non',
  portal: 'APT Val di Non on Outdooractive',
};

const BYSA4 = { platform: 'commons', licence: 'CC BY-SA 4.0', licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' };
const img = file => ({ local: file, src: `val-di-non-1/img/${file}` });

const walks = [
  {
    id: 'campodenno-dercolo-castel-belasi',
    oa: 57161681,
    source: APT,
    name: 'The castle road from Dercolo to Castel Belasi',
    slug: 'via-del-castello-dercolo-castel-belasi',
    gloss: 'a loop from the hilltop village of Dercolo at the mouth of the Val di Non, down to Crescino, up through the apple orchards past the Molino Cova to the hamlet of Segonzone and its little church of Santi Filippo e Giacomo, then down past Castel Belasi and back up to Dercolo',
    pageName: 'Via del castello tra Dercolo e Castel Belasi',
    loop: true,
    quote: 'Distanza 5,7 km · Durata 1:55 h · Salita 286 m · Discesa 285 m · Punto più alto 518 m · Punto più basso 268 m',
    area: 'Dercolo – Crescino – Molino Cova – Segonzone – Castel Belasi (Campodenno, lower Val di Non)',
    km1: 5.7,
    distance: 5.7,
    elevation: 286,
    hours: '1.92',
    comment: 'A loop, as the board draws it, built from the board line without two drawing stubs (see the spec header). Commune: Campodenno for the whole line (no police or animal regulation with a dog rule online; the 2023 Regolamento di polizia rurale has none): practical dog note. No park, reserve or Natura 2000 site on the line (the Biotopo La Rocchetta is an optional detour, not built). Roads: the SP55 for about 470 m in two runs, the longest about 270 m, on the climb back to Dercolo from the hairpin below the village (under the 300 m limit): hazard line; village and farm lanes 18% of the walk; the page counts 41% asphalt, mostly paved orchard tracks. No grade on the page (“normali scarpe da ginnastica”); OSM tags no T2. High point 518 m: a winter walk.',
    startLabel: 'The car park by the church of Santo Stefano in Dercolo, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Dercolo, a small village on a hill at the mouth of the Val di Non. From Crescino take the turn that climbs towards Campodenno; after 2 km turn right into Dercolo, cross the village past the square and go down to the church of Santo Stefano, where you can park. Crescino is on the Trento–Malè railway, and you can start the loop there too.',
      sequence: 'From the church of Santo Stefano take the road that goes down to the right of the church, then right again down towards the village of Crescino. At the first houses take the small road on the right that climbs towards Segonzone past the Maso Cova. In the little hamlet of Segonzone pass in front of the church of Santi Filippo e Giacomo, then go down towards Castel Belasi. Carry on down the road through the apple orchards to the right of the castle, towards Dercolo, to come out at the hairpin of the SP55 just below the village. Walk up the main road back into Dercolo and to the start.',
      switches: 'Down the road to the right of the church of Santo Stefano; right again down towards Crescino; the small road on the right at the first houses, up past the Maso Cova to Segonzone; past the church of Santi Filippo e Giacomo; down towards Castel Belasi; the road through the orchards to the right of the castle; the hairpin of the SP55 below Dercolo; up the main road back to the start.',
    },
    routeNumbers: 'From Dercolo down towards Crescino, up past the Maso Cova to Segonzone, down past Castel Belasi through the orchards to the SP55 hairpin, and up the main road back to Dercolo.',
    shapeNote: 'A loop, as APT Val di Non draws it: from Dercolo down towards Crescino, up through the orchards to Segonzone, down past Castel Belasi and back up to Dercolo (5.7 km, 1:55 h).',
    elevationText: 'Official: 5.7 km, 286 m up and 285 m down, 1:55 h, between 268 m and 518 m (APT Val di Non on Outdooractive).',
    photo: {
      ...BYSA4, ...img('trentino-57161681.jpg'),
      file: 'Castel Belasi by drone 02.jpg',
      creator: 'Syrio',
      date: '16 January 2021',
      distance: 18,
      credit: 'Castel Belasi above the orchards in winter, from a drone, on the walk',
      alt: 'Seen from above, a square stone castle with a walled courtyard on a snowy knoll, ringed by rows of apple orchards and a strip of bare wood',
    },
    shade: 40,
    heat: 'moderate',
    hazards: [
      'The way back climbs the SP55 for about 470 m in two stretches, from the hairpin below Dercolo into the village: keep your dog on a short lead there',
      'The loop runs through working apple orchards: keep your dog on the road and out of the rows, which are sprayed in the growing season, and close by when tractors pass',
    ],
    terrainType: 'Orchard roads, paved farm tracks, a short path and village lanes',
    shadeDesc: 'Partly in the wood on the slopes; open through the orchards and in the villages.',
    terrainDesc: 'A loop through the orchards of the lower Val di Non. Little-known villages and gems of art such as Castel Belasi and the little church of Santi Filippo e Giacomo in Segonzone make it a good way to get to know this corner of the valley. The best times to walk it are spring, when the apple trees are in flower and the view is one white carpet, and autumn, when the trees are heavy with fruit and farmers and helpers are busy with the apple harvest.',
    waterDesc: 'OSM maps drinking water in the square in Dercolo, at the end of the loop. Carry water and a bowl for your dog.',
    tips: 'Park by the church of Dercolo: 5.7 km with 286 m of climb, about 2 h. Low and sunny enough for winter; best in spring with the apple blossom or in autumn at harvest time. From Crescino a short detour leads to the “Le acque ritrovate” path in the Biotopo della Rocchetta.',
    desc: 'A loop through the apple orchards of the lower Val di Non, from the hilltop village of Dercolo down towards Crescino, up to the hamlet of Segonzone and its little church, and back past Castel Belasi. 5.7 km, about 2 h.',
    dogNotes: 'The loop crosses working orchards and climbs the SP55 back into Dercolo: keep your dog on the road and out of the orchard rows, and on a short lead on the main road.',
    sources: ['Comune di Campodenno: no police or animal regulation with a dog rule is published online (the 2023 Regolamento di polizia rurale has none)'],
    links: [],
    line: { guidefile: 'val-di-non-1/57161681.gpx', km: 5.7, ascent: 286, time: '1:55' },
    itName: 'Via del castello tra Dercolo e Castel Belasi',
    it: {
      gloss: 'un anello dal paesino di Dercolo, su un colle all’imbocco della Val di Non, giù verso Crescino, su tra i meleti oltre il Molino Cova fino alla frazione di Segonzone e alla chiesetta dei Santi Filippo e Giacomo, poi giù oltre Castel Belasi e ritorno a Dercolo',
      desc: 'Un anello tra i meleti della Bassa Val di Non, dal paesino di Dercolo giù verso Crescino, su fino alla frazione di Segonzone e alla sua chiesetta, e ritorno oltre Castel Belasi. 5,7 km, circa 2 h.',
      tips: 'Parcheggia presso la chiesa di Dercolo: 5,7 km con 286 m di dislivello, circa 2 h. Abbastanza basso e soleggiato per l’inverno; al meglio in primavera con i meli in fiore o in autunno durante la raccolta. Da Crescino una piccola deviazione porta al sentiero “Le acque ritrovate” nel Biotopo della Rocchetta.',
      terrainType: 'Strade tra i meleti, strade interpoderali asfaltate, un breve sentiero e vie di paese',
      shadeDesc: 'In parte nel bosco sui versanti; scoperto tra i meleti e nei paesi.',
      terrainDesc: 'Un itinerario che si snoda tra i frutteti della Bassa Val di Non. Paesini poco conosciuti e gioielli d’arte come Castel Belasi e la chiesetta dei Santi Filippo e Giacomo a Segonzone rendono questo percorso interessante per conoscere da vicino questo territorio. I periodi migliori per percorrerlo sono la primavera, quando i meleti sono in fiore e la vista spazia su un unico tappeto bianco, e l’autunno, quando gli alberi sono carichi di frutti maturi e si incontrano agricoltori e aiutanti immersi nella raccolta delle mele.',
      waterDesc: 'OSM indica una fontana di acqua potabile nella piazza di Dercolo, alla fine del giro. Porta acqua e una ciotola per il cane.',
      dogNotes: 'Il giro attraversa meleti coltivati e risale la SP55 fino a Dercolo: tieni il cane sulla strada e fuori dai filari, e al guinzaglio corto sulla strada principale.',
      startLabel: 'Il parcheggio presso la chiesa di Santo Stefano a Dercolo, la partenza ufficiale',
      alt: 'Visto dall’alto, un castello quadrato in pietra con un cortile murato su un poggio innevato, circondato da filari di meli e da una striscia di bosco spoglio',
      credit: 'Castel Belasi sopra i meleti d’inverno, visto dal drone, sul percorso',
      start: 'Parti da Dercolo, un piccolo paese su un colle all’inizio della Val di Non. Da Crescino prendi il bivio che sale verso Campodenno; dopo 2 km svolta a destra per Dercolo, attraversa il paese, supera la piazza e scendi verso la chiesa di Santo Stefano, dove puoi parcheggiare. Crescino è sulla ferrovia Trento-Malè, e puoi iniziare il giro anche da lì.',
      sequence: 'Dalla chiesa di Santo Stefano imbocca la strada che scende a destra della chiesa, e quindi ancora a destra scendi verso l’abitato di Crescino. Alla vista delle prime case imbocca una stradina a destra che sale verso Segonzone passando per il Maso Cova. Arrivato nel piccolo paesino di Segonzone passa davanti alla chiesetta dei Santi Filippo e Giacomo, poi scendi verso Castel Belasi. Prosegui scendendo per la strada che passa attraverso i meleti a destra del castello in direzione Dercolo, sbucando sul tornante della SP55 proprio sotto l’abitato. Sali quindi per la strada principale fino a tornare a Dercolo e al punto di partenza.',
      switches: 'Giù per la strada a destra della chiesa di Santo Stefano; ancora a destra verso Crescino; la stradina a destra alle prime case, su oltre il Maso Cova fino a Segonzone; davanti alla chiesetta dei Santi Filippo e Giacomo; giù verso Castel Belasi; la strada tra i meleti a destra del castello; il tornante della SP55 sotto Dercolo; su per la strada principale fino alla partenza.',
      hazards: [
        'Il ritorno risale la SP55 per circa 470 m in due tratti, dal tornante sotto Dercolo fino al paese: lì tieni il cane al guinzaglio corto',
        'Il giro attraversa meleti coltivati: tieni il cane sulla strada e fuori dai filari, che nella stagione vegetativa vengono trattati, e vicino quando passano i trattori',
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
  batch: 'APT Val di Non batch 1 (the castle road from Dercolo to Castel Belasi)',
  at: '2026-12-04T00:30:00.000Z',
  source: { ...APT, tag: 'tourist board', header: () => 'APT Val di Non batch 1, tourist-board walks on Outdooractive' },
  countNote: 'with one APT Val di Non walk: the castle road from Dercolo to Castel Belasi.',
  walks,
};

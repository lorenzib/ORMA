// Piedmont batch 13 (Langhe and Roero, owner 2 Dec 2026: the Langhe and Roero wine hills are in scope like the
// Monferrato; screen of 2 December 2026): one winter loop from Visit LMR, the official tourism board of Langhe
// Monferrato Roero (Ente Turismo LMR). Its site lists 95 walk pages with a GPX: the Gran Traversata delle Langhe
// (35 stages and variants), the Bar-to-Bar (12), the Giro delle 5 Torri (6), the Roero trails (13) and the family
// walks (29). 40 were out on size (long stages, whole routes; the 5 Torri stage pages all carry the whole 29 km
// loop) or had no usable GPX; of 42 built dry, 19 did not draw or folded, 20 held on roads (tertiary or bigger
// ≥300 m, or lanes over half the walk), Tra Grinzane Cavour e Diano d’Alba (the board’s own spur, walked twice)
// held on 1.7 km of secondary road, GTL 15B Bricco del Cucco – Torre Bormida passed but is a photo hold, and the
// Sentiero del Gioco of Santo Stefano Roero passed.
// The walk is between 255 m and 385 m: good all winter (the board: “inverno poco nevosi”).
// The spec node scripts/board-batch.js builds from; scouting/BATCH.md explains every field.
'use strict';

const NATIONAL = communes => `No dog rule found online for the ${communes}, so the national rule applies: Italian national rule (Ministero della Salute dog ordinance, extended on 16 July 2026): dogs on a lead of at most 1.5 m in public places and a muzzle carried`;
const NO_PARK = 'No park, reserve or Natura 2000 site on the line (Regione Piemonte protected areas, ZSC, ZPS and SIR layers, checked 2 Dec 2026)';
const NATIONAL_LINK = { label: 'Ministero della Salute, Ordinanza 16 luglio 2026 (extension of the 2013 dog ordinance)', url: 'https://www.trovanorme.salute.gov.it/norme/dettaglioAtto?id=114315' };
const PIEMONTE_LINK = { label: 'Regione Piemonte, protected areas and Natura 2000 layers (WFS)', url: 'https://geomap.reteunitaria.piemonte.it/ws/gsareprot/rp-01/areeprotwfs/wfs_gsareprot_1?service=WFS&version=1.1.0&request=GetCapabilities' };
const IMG = 'piedmont-langhe-1/img/';

const LMR = {
  portal: 'Visit LMR, the Langhe Monferrato Roero tourism board, on its own website',
  publisher: 'Ente Turismo Langhe Monferrato Roero (Visit LMR)',
  operator: 'Ente Turismo Langhe Monferrato Roero',
  authority: 'Ente Turismo Langhe Monferrato Roero',
  tag: 'local tourism board',
  name: 'Visit LMR',
  pageLabel: w => `Visit LMR, “${w.pageName}” (visitlmr.it, with GPX)`,
  guideLabel: w => `Visit LMR, ${w.pageName} (route description and GPX, visitlmr.it)`,
  linkLabel: w => `Visit LMR: ${w.pageName}`,
};

const walks = [
  {
    id: 'roero-sentiero-del-gioco',
    page: 'https://www.visitlmr.it/it/itinerari/outdoor-e-natura/trekking/roero/il-sentiero-del-gioco-santo-stefano-roero',
    name: 'Sentiero del Gioco, Santo Stefano Roero',
    slug: 'sentiero-del-gioco-santo-stefano-roero',
    gloss: 'a loop from the village square of Santo Stefano Roero, which looks straight out over the sandstone gullies of the Rocche del Roero, up to the old water tower on the Bricco Bissoca, to a railed viewpoint over the Rocche and the chapels of the Sacro Monte dei Piloni, then down into the Rocche and back up through the vineyards of Borgata Sant’Antonio',
    pageName: 'Il Sentiero del Gioco – Santo Stefano Roero',
    loop: true,
    quote: '“Il Sentiero del Gioco, un anello di poco più di 5 km […] è uno dei percorsi con i migliori affacci sul fenomeno geologico delle Rocche del Roero.” · lunghezza sentiero: 5,2 km · quando: primavera, autunno e inverno poco nevosi · “Il Sentiero è palinato ed ha un senso di percorrenza”',
    area: 'Piazza Maiolo – Bricco Bissoca – belvedere sulle Rocche – Sacro Monte dei Piloni – Borgata Sant’Antonio (Santo Stefano Roero, Roero)',
    km1: 5.2,
    distance: 5.14,
    elevation: 149,
    hours: '1.68',
    comment: 'Commune: Santo Stefano Roero (no police or animal regulation found online: national rule). No park, reserve or Natura 2000 site on the line (Regione Piemonte WFS). Roads: 70 m on the SP110 (tertiary) at the start, under 300 m; 32% quiet lanes, the rest track and path. OSM sac_scale: hiking or untagged only. A loop on the board’s own GPX, 0% walked twice; line 5.14 km against 5.2 km published. The board gives no climb or time: both measured by ORMA (EU-DEM 25 m: 149 m up, DIN 33466 about 1 h 40). Between 255 m and 385 m: good all winter (“inverno poco nevosi”). Photo: the Rocche seen from Piazza Maiolo, where the walk starts, Commons, 24 m from the line.',
    routeText: 'Official Sentiero del Gioco, a signed loop of about 5.2 km from Santo Stefano Roero over the Rocche del Roero, as Visit LMR publishes it with its GPX; the stored line follows the board’s own GPX on OSM ways.',
    startLabel: 'Piazza Maiolo in Santo Stefano Roero, the published start',
    guidance: {
      mode: 'landmarks',
      start: 'Start in Piazza Maiolo in Santo Stefano Roero, where you can park, with information panels and a fountain, looking straight out over the Rocche. The trail is signed and meant to be walked in one direction: follow the signs “Sentiero del Gioco”.',
      sequence: 'Walk past the village hall and along a short stretch of the provincial road to the picnic area. Opposite it, take the small tarmac lane on the right, uphill (white and red sign “Santuario dei Piloni” and “Sentiero del Gioco”); the panels along the way are about the games of the past. Climb steadily to the Bricco Bissoca, the highest point, with an old round water tower, then start down to a fork and keep right (signs), still downhill. At the next fork go straight on up a short climb to a viewpoint over the Rocche, edged by a wooden handrail. Down again, then up to the chapels of the Sacro Monte dei Piloni on a panoramic knoll (fountain). A descent into the heart of the Rocche and a gradual climb back through the vineyards of Borgata Sant’Antonio close the loop in Piazza Maiolo.',
      switches: 'Along the provincial road to the picnic area, then right up the tarmac lane; up to the water tower on the Bricco Bissoca; down and right at the fork; straight on at the next fork to the railed viewpoint over the Rocche; up to the Sacro Monte dei Piloni; down into the Rocche and up through Borgata Sant’Antonio to Piazza Maiolo.',
    },
    routeNumbers: 'From Piazza Maiolo up to the Bricco Bissoca, to the viewpoint over the Rocche and the Sacro Monte dei Piloni, down into the Rocche and back through Borgata Sant’Antonio, on the signed Sentiero del Gioco, as Visit LMR describes it.',
    shapeNote: 'A loop from Santo Stefano Roero, as Visit LMR describes and draws it in its GPX (about 5.2 km). The board gives no climb or time: 149 m up and about 1 h 40 are measured by ORMA (EU-DEM 25 m, DIN 33466).',
    elevationText: 'Official loop of about 5.2 km (Visit LMR); the board gives no climb or time. Measured by ORMA on the line: 5.14 km, 149 m up and down, about 1 h 40, between 255 m and 385 m (EU-DEM 25 m, DIN 33466).',
    photo: {
      platform: 'commons',
      file: 'Le rocche di Santo Stefano Roero (The Rocche of Santo Stefano Roero) - panoramio - Virginia Scarsi.jpg',
      local: 'roero-sentiero-del-gioco.jpg',
      src: IMG + 'rocche-santo-stefano-roero.jpg',
      creator: 'Virginia Scarsi',
      licence: 'CC BY-SA 3.0',
      licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      date: 'January 2010 or earlier (Panoramio upload)',
      distance: 24,
      credit: 'The Rocche del Roero seen from Santo Stefano Roero, where the walk starts',
      alt: 'Steep wooded hills cut by pale sandstone gullies, a ruined tower on the highest wooded top and snowy Alps faint on the horizon, with tall grass in the foreground',
    },
    shade: 58,
    heat: 'moderate',
    hazards: [
      'The trail runs along the edge of the Rocche, deep sandstone gullies with sheer drops: keep your dog close at the viewpoints and on the descent into the Rocche',
      'The walk starts with a short stretch on the provincial road and climbs a quiet tarmac lane: keep your dog on a lead there',
    ],
    terrainType: 'Woodland paths, farm tracks and short quiet lanes',
    shadeDesc: 'About half in the shade of the chestnut and acacia woods of the Rocche; open on the Bricco Bissoca, at the Sacro Monte and in the vineyards.',
    terrainDesc: 'A short signed loop in the Roero hills from the village square of Santo Stefano Roero, up to the Bricco Bissoca and along the edge of the Rocche, the deep sandstone gullies of the Roero, to the chapels of the Sacro Monte dei Piloni, then down into the woods of the Rocche and back up through the vineyards, with panels about the games of the past along the way.',
    waterDesc: 'Fountains in Piazza Maiolo at the start and at the Sacro Monte dei Piloni, halfway round.',
    dogNotes: 'Keep your dog close along the edge of the Rocche and on the lane and road at the start.',
    tips: 'Start in Piazza Maiolo in Santo Stefano Roero and follow the signs in the marked direction: about 5 km and 1 h 40. Good all year, as the board says, outside snowy spells.',
    desc: 'A short signed loop from Santo Stefano Roero in the Roero hills, up to the water tower on the Bricco Bissoca, along the edge of the Rocche del Roero to a railed viewpoint and the chapels of the Sacro Monte dei Piloni, then down into the Rocche and back through the vineyards. About 5 km and 149 m of climb, 1 h 40.',
    sources: [NATIONAL('Comune di Santo Stefano Roero'), NO_PARK],
    links: [NATIONAL_LINK, PIEMONTE_LINK],
    line: { guidefile: 'piedmont-langhe-1/sentiero-del-gioco.gpx', km: 5.2, ascent: 149, time: '1:40' },
    itName: 'Sentiero del Gioco, Santo Stefano Roero',
    it: {
      gloss: 'un anello dalla piazza di Santo Stefano Roero, affacciata sui calanchi di arenaria delle Rocche del Roero, su fino alla vecchia torre dell’acquedotto sul Bricco Bissoca, a un belvedere sulle Rocche con il mancorrente e alle cappelle del Sacro Monte dei Piloni, poi giù nelle Rocche e di nuovo su tra i vigneti di Borgata Sant’Antonio',
      desc: 'Un breve anello segnalato da Santo Stefano Roero, sulle colline del Roero, su fino alla torre dell’acquedotto sul Bricco Bissoca, lungo il bordo delle Rocche del Roero fino a un belvedere con il mancorrente e alle cappelle del Sacro Monte dei Piloni, poi giù nelle Rocche e ritorno tra i vigneti. Circa 5 km e 149 m di dislivello, 1 h 40.',
      tips: 'Parti da piazza Maiolo a Santo Stefano Roero e segui i cartelli nel senso di percorrenza indicato: circa 5 km e 1 h 40. Adatto tutto l’anno, come indica l’Ente Turismo, salvo in caso di neve.',
      terrainType: 'Sentieri nel bosco, strade campestri e brevi stradine tranquille',
      shadeDesc: 'Per metà circa all’ombra dei boschi di castagni e robinie delle Rocche; aperto sul Bricco Bissoca, al Sacro Monte e tra i vigneti.',
      terrainDesc: 'Un breve anello segnalato sulle colline del Roero dalla piazza di Santo Stefano Roero, su fino al Bricco Bissoca e lungo il bordo delle Rocche, i profondi calanchi di arenaria del Roero, fino alle cappelle del Sacro Monte dei Piloni, poi giù nei boschi delle Rocche e di nuovo su tra i vigneti, con pannelli sui giochi di un tempo lungo la via.',
      waterDesc: 'Fontane in piazza Maiolo alla partenza e al Sacro Monte dei Piloni, a metà dell’anello.',
      dogNotes: 'Tieni il cane vicino lungo il bordo delle Rocche e sulla stradina e la strada all’inizio.',
      startLabel: 'Piazza Maiolo a Santo Stefano Roero, la partenza indicata',
      alt: 'Ripide colline boscose solcate da pallidi calanchi di arenaria, una torre in rovina sulla cima boscosa più alta e le Alpi innevate appena visibili all’orizzonte, con erba alta in primo piano',
      credit: 'Le Rocche del Roero viste da Santo Stefano Roero, da dove parte la passeggiata',
      start: 'Parti da piazza Maiolo a Santo Stefano Roero, dove si può parcheggiare, con pannelli didattici e una fontana, affacciata proprio sulle Rocche. Il sentiero è segnalato e ha un senso di percorrenza: segui i cartelli “Sentiero del Gioco”.',
      sequence: 'Passa davanti al salone polifunzionale e percorri un breve tratto di provinciale fino all’area picnic. Proprio di fronte, prendi la stradina asfaltata a destra in salita (cartello bianco/rosso “Santuario dei Piloni” e “Sentiero del Gioco”); i pannelli lungo la via raccontano i giochi di un tempo. Sali con costanza fino al Bricco Bissoca, il punto più alto, con una vecchia torre cilindrica dell’acquedotto, poi scendi fino a un bivio e tieni la destra (cartelli), sempre in discesa. Al bivio seguente prosegui dritto con una breve salita fino a un punto panoramico sulle Rocche delimitato da un mancorrente in legno. Ancora una discesa e una salita portano alle cappelle del Sacro Monte dei Piloni, su un poggio panoramico (fontana). Una discesa nel cuore delle Rocche e una graduale risalita tra i vigneti di Borgata Sant’Antonio chiudono l’anello in piazza Maiolo.',
      switches: 'Lungo la provinciale fino all’area picnic, poi a destra su per la stradina asfaltata; su fino alla torre dell’acquedotto sul Bricco Bissoca; giù e a destra al bivio; dritto al bivio seguente fino al belvedere sulle Rocche; su fino al Sacro Monte dei Piloni; giù nelle Rocche e su per Borgata Sant’Antonio fino a piazza Maiolo.',
      hazards: [
        'Il sentiero corre lungo il bordo delle Rocche, profondi calanchi di arenaria con salti verticali: tieni il cane vicino ai belvedere e nella discesa nelle Rocche',
        'All’inizio si percorre un breve tratto di strada provinciale e si sale su una stradina asfaltata poco trafficata: tieni il cane al guinzaglio',
      ],
    },
  },
];

module.exports = {
  batch: 'Piedmont batch 13 (Langhe and Roero: Visit LMR)',
  at: '2026-12-02T23:00:00.000Z',
  source: LMR,
  countNote: 'with a winter loop in the Roero hills: the Sentiero del Gioco of Santo Stefano Roero over the Rocche del Roero (Visit LMR).',
  walks,
};

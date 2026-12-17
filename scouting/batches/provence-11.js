// Provence & Côte d'Azur batch 11, screened 16 December 2026: Vaucluse walks published by Vaucluse Provence Attractivité on
// provenceguide.com, with the local tourism offices' own GPX (Apidae), figures and directions, among them the Parc naturel
// régional du Luberon's own selected walks. Page km are whole numbers, so the distance is measured on the office's GPX.
// Held: walks crossing Arrêtés de protection de biotope whose orders could not be read (Grands rapaces du Luberon: Portalas
// Bonnieux, Cheval-Blanc, Gordes moulin Jean-de-Marre and Maquis, Rochers de Baude, Mourre de Cairas; Gorges de la Nesque;
// summit and beech wood of the Ventoux: crêtes du Ventoux from Bédoin, Brantes), crest walks the page calls "aérien" (écluse du
// Paty at Malaucène, Plan des Agas at Vitrolles-en-Luberon), the Falaise de la Madeleine at Lioux (cliff-edge path, «vigilance
// extrême»), Caromb Paty hills (two figure sets), roads over the limit (Groseau at Malaucène, Prébayon at Sablet, which also has a
// short variant; Venasque lanes), Bois Saint-Jean at Roussillon (OSM paths don't follow the office's GPX), lines that don't match the published distance (Boissouteyrand,
// Vouliou, Jean-Henri Fabre trails), town, vineyard and farmland walks (Orange, Châteauneuf-du-Pape, Pernes, Velleron Blancas,
// Jonquerettes, Grillon, Richerenches, Valréas bornes, Cadenet–Lourmarin, Visan, La Bastidonne), multi-day GR tours, and walks
// already on main (Saint-Amas at Viens, Sentier des Pitchouns at Bédoin).
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = [...require('./provence-11/walks-0.js'), ...require('./provence-11/walks-1.js')]
  .filter(w => !['provence-falaise-de-la-madeleine-lioux', 'provence-bois-saint-jean-roussillon'].includes(w.id));

const VPA = 'Vaucluse Provence Attractivité';
const VG_SOURCE = {
  portal: 'Provenceguide, itinéraires de randonnée en Vaucluse',
  publisher: VPA, operator: VPA, authority: VPA,
  tag: 'tourism agency walk',
  pageLabel: w => `${VPA}, “${w.pageName}” (walk page on provenceguide.com)`,
  guideLabel: w => `${VPA}, ${w.pageName} (GPX from the walk page)`,
  linkLabel: w => `Vaucluse Provence: ${w.pageName}`,
};

module.exports = {
  batch: 'Provence & Côte d’Azur batch 11 (Vaucluse, provenceguide.com)',
  at: '2026-12-16T21:00:00.000Z',
  source: { ...VG_SOURCE, header: () => 'new-trail Provence batch 11, Vaucluse, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the hills of the Vaucluse, from the Luberon and the Monts de Vaucluse to the Dentelles and the foot of the Ventoux.',
  walks,
};

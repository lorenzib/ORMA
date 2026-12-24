// Provence & Côte d'Azur batch 16, screened 20 December 2026: walks from the Alpes-Maritimes Département's Randoxygène
// guides (Haut Pays, Moyen Pays, Pays Côtier, 2025). No OSM relation exists for these walks, so each line joins the
// Département's numbered signposts mapped in OpenStreetMap, in the guide's order, on the OSM paths between them; the guide's
// own figures are used on the page.
// Held: walks whose signposts are not all in OSM, or whose routed line is more than 10% off the guide's km or climb (most of
// the pool); Collet de Sen at Péone (arrêté de protection de biotope, order not read); Col de Crous (touches the Mercantour
// core zone, dogs banned); Gorges de l'Estéron (820 m climb, over the cap); Mont Vial from Revest (technicité Difficile);
// Puy de Naouri (16 km); Cime des Collettes, Plateau de Briasq and Baou de Saint-Jeannet (already on main); walks over the
// road limits (Septenne, Sestrière, Granile).
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = [...require('./provence-16/walks-0.js'), ...require('./provence-16/walks-1.js')];

const CD06 = 'Département des Alpes-Maritimes';
const CD06_SOURCE = {
  portal: 'Randoxygène, the walking guides of the Département des Alpes-Maritimes',
  publisher: CD06, operator: CD06, authority: CD06,
  tag: 'department walking network',
  pageLabel: w => `${CD06}, “${w.pageName}” (Randoxygène)`,
  guideLabel: w => `${CD06}, ${w.pageName} (signposts in OpenStreetMap)`,
  linkLabel: w => `Randoxygène: ${w.pageName}`,
};

module.exports = {
  batch: 'Provence & Côte d’Azur batch 16 (Alpes-Maritimes Randoxygène guide walks, lines from the Département’s signposts)',
  at: '2026-12-20T18:00:00.000Z',
  source: { ...CD06_SOURCE, header: () => 'new-trail Provence batch 16, Alpes-Maritimes back country, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the upper Var, the Tinée and the hills behind Nice.',
  walks,
};

// Provence & Côte d'Azur batch 10, screened 16 December 2026: walks of Provence Verte & Verdon Tourisme (Var), most of them
// FFRandonnée-labelled circuits waymarked by the Comité du Var, with the office's own GPX (Apidae), figures and directions
// (la-provence-verte.net), and one walk of the Communauté de communes du Sisteronais-Buëch (La tournée des Chênes, Thèze).
// Where the office's figures don't fit its own GPX, the figures are measured on that line (Fox-Amphoux, La Verdière, Nans-les-Pins).
// Held: Montagne d'Artigues (page: not for people prone to vertigo, cliff edge), Chapelle Saint-Sébastien Brignoles (closed
// until March 2027), both Cotignac Bessillon walks (municipal ban after the 2026 fires), Vautubière Rians (private-property
// sign), Correns (path burnt in 2026), Petit Bessillon from Barjols and Pontevès (aerial passages needing hands; not advised
// for dogs), Sainte-Anastasie Saint-Quinis (délicats crest passages), roads over the limit (Bras ×2, Pourcieux, Rocbaron,
// Pain de Munition, Escaillon at Nans, Moulins at Pourrières), variants (Tavernes, Saint-Julien Quartier), town and heritage
// strolls (Brignoles Gueit, Camps, Méounes, Varages, Saint-Julien village, Le Val, Néoules), vineyard and fitness trails,
// Mont Major Rians (already built from Sport Nature Var), and walks already on main (Bois de Cavaillon, Engardin,
// Valbelle, Saint-Pilon, Saint-Probace, Gorges du Caramy).
// Line refused (OSM paths don't follow the office's GPX, or the line runs far longer than published): Carcès Caramy, Forcalqueiret,
// La Verdière, the four Sainte-Baume walks (Col and Pic de Bertagne, both Sentier Merveilleux), Aubanède, Chemin des Crêtes.
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = [...require('./provence-10/walks-0.js'), ...require('./provence-10/walks-1.js')]
  .filter(w => !['provence-montagne-d-artigues', 'provence-chutes-du-caramy-carces', 'provence-castellas-forcalqueiret',
    'provence-notre-dame-de-la-salette-la-verdiere', 'provence-col-de-bertagne-plan-d-aups', 'provence-sentier-merveilleux-oratoire-de-miette',
    'provence-sentier-merveilleux-plan-d-aups', 'provence-pic-de-bertagne', 'provence-sentier-de-l-aubanede-pourrieres',
    'provence-chemin-des-cretes-saint-martin-de-pallieres'].includes(w.id));

const PVV = 'Provence Verte & Verdon Tourisme';
const CCSB = 'Communauté de communes du Sisteronais-Buëch';
const PV_SOURCE = {
  portal: 'Provence Verte & Verdon, itinéraires de randonnée',
  publisher: PVV, operator: PVV, authority: PVV,
  tag: 'tourism office walk',
  pageLabel: w => `${PVV}, “${w.pageName}” (walk page)`,
  guideLabel: w => `${PVV}, ${w.pageName} (GPX from the walk page)`,
  linkLabel: w => `Provence Verte & Verdon: ${w.pageName}`,
};
const SB_SOURCE = {
  portal: 'Rando Sisteron Alpes Provençales (Geotrek)',
  publisher: CCSB, operator: CCSB, authority: CCSB,
  tag: 'intercommunal walking network',
  pageLabel: w => `${CCSB}, “${w.pageName}” (Rando Sisteron Alpes Provençales)`,
  guideLabel: w => `${CCSB}, ${w.pageName} (Geotrek trek ${w.geotrek})`,
  linkLabel: w => `Rando Sisteron Alpes Provençales: ${w.pageName}`,
};
for (const w of walks) if (String(w.key).startsWith('sb-')) w.source = SB_SOURCE;

module.exports = {
  batch: 'Provence & Côte d’Azur batch 10 (Provence Verte & Verdon, Sisteronais-Buëch)',
  at: '2026-12-16T18:00:00.000Z',
  source: { ...PV_SOURCE, header: () => 'new-trail Provence batch 10, Provence Verte and Sisteronais, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the wooded hills of the Provence Verte in the Var, from the Sainte-Baume to the Bessillon, and the oak woods of Thèze.',
  walks,
};

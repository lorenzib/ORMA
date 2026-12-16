// Provence & Côte d'Azur batch 9, screened 16 December 2026: routes of the Parc national des Calanques and one walk of the
// Communauté de communes du Sisteronais-Buëch. Calanques figures and directions come from the park's route pages
// (calanques-parcnational.fr); the line is the park's own route layer from its cartothèque (Lizmap project
// «randonnees»). Where the park's published climb doesn't fit the line (Marseilleveyre), the climb is measured.
// Les Romeyères comes from the Sisteronais-Buëch Geotrek board (rando.sisteron-alpesprovencales.fr) with its own line.
// Held: Plateau d'En-Vau (the park's line runs back over itself mid-walk, 61%), Fontaine de Voire (OSM paths don't follow the park's line through the rocky gorge: 8.4 km against 7.35 km), Sentier du Petit Prince (mainly a town and heritage stroll), Sugiton (figures don't match the line),
// Sormiou par le col de Sormiou (over half on the asphalt road), Mont Puget and Sainte-Fretouse (T3), Cœur sauvage
// ("vertigineuses falaises"), Belvédère d'En-Vau (part of the route marked "à actualiser"), Béouveyre, Sentier du Président,
// Bec de l'Aigle (roads), Pastré–Callelongue (climb over cap), Ratonneau (dogs banned on the Frioul), the Traversée stages
// (too long), En-Vau and Port-Pin access paths (duplicates of the walks kept).
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = require('./provence-9/walks-0.js').filter(w => !['provence-sentier-du-petit-prince', 'provence-fontaine-de-voire', 'provence-plateau-d-en-vau'].includes(w.id));

const PNCAL = 'Parc national des Calanques';
const CCSB = 'Communauté de communes du Sisteronais-Buëch';
const CAL_SOURCE = {
  portal: 'Parc national des Calanques, balades et randonnées',
  publisher: PNCAL, operator: PNCAL, authority: PNCAL,
  tag: 'national park route',
  pageLabel: w => `${PNCAL}, “${w.pageName}” (route page)`,
  guideLabel: w => `${PNCAL}, ${w.pageName} (route line from the park's cartothèque)`,
  linkLabel: w => `Parc national des Calanques: ${w.pageName}`,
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
  batch: 'Provence & Côte d’Azur batch 9 (Parc national des Calanques, Sisteronais-Buëch)',
  at: '2026-12-16T12:00:00.000Z',
  source: { ...CAL_SOURCE, header: () => 'new-trail Provence batch 9, Calanques and Sisteronais, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the routes of the Parc national des Calanques above Marseille and Cassis, and the lavender plateau of Mison.',
  walks,
};

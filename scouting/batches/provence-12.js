// Provence & Côte d'Azur batch 12, screened 16 December 2026: walks in the Estérel massif, the hills of Puget-sur-Argens and
// Roquebrune-sur-Argens and the Pays de Fayence, published by the Estérel Côte d'Azur tourism office on
// circuits.esterel-cotedazur.com with its own GPX (Apidae), figures and directions.
// Held: walks crossing the Mal-Infernet and Perthus biological reserves (orders of 1982, text not found: Pic de l'Escale aux
// Lentisques, Étang d'Aubert, Panorama du Perthus occidental, Ravin de Malinfernet); the shore of the Lac de Saint-Cassien
// (Arrêté de protection de biotope Fondurane, order not read); passages the page calls "aérien" or scrambles (Pic d'Aurelle,
// Balcons du Cap Roux, Gorges du Blavet boulder field); roads over the limit (Ronflon, Belle Barbe to the Pont du Perthus);
// Étangs de Villepey (seasonal route on town streets, bridges out); Saint-Jacques path at Roquebrune (no directions, figures
// differ); lines that don't match the published distance (Rocher Saint-Barthélemy ×2, Bories at Seillans, Riens at Mons);
// trail-race courses over 15.5 km; pages without a GPX; walks mostly inside a longer one (Pic de l'Ours, Petit tour du Cap
// Roux, Défens, Meulières, Sentier des Meules, Grotte de Saint-Honorat); and walks whose office GPX the OSM paths don't follow
// closely enough (Cascade de Gourbachin, Saint-Aygulf coast path, Lacs des Péguières, Vallon de Barban trail course).
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = [...require('./provence-12/walks-0.js'), ...require('./provence-12/walks-1.js')]
  .filter(w => !['provence-cascade-de-gourbachin-bagnols-en-foret', 'provence-sentier-douaniers-saint-aygulf-frejus', 'provence-lacs-des-peguieres-valescure-saint-raphael', 'provence-vallon-de-barban-cocteau-frejus'].includes(w.id));

const ECA = 'Estérel Côte d’Azur';
const EC_SOURCE = {
  portal: 'Estérel Côte d’Azur, circuits et itinéraires',
  publisher: ECA, operator: ECA, authority: ECA,
  tag: 'tourism agency walk',
  pageLabel: w => `${ECA}, “${w.pageName}” (walk page on circuits.esterel-cotedazur.com)`,
  guideLabel: w => `${ECA}, ${w.pageName} (GPX from the walk page)`,
  linkLabel: w => `Estérel Côte d’Azur: ${w.pageName}`,
};

module.exports = {
  batch: 'Provence & Côte d’Azur batch 12 (Estérel and Pays de Fayence, circuits.esterel-cotedazur.com)',
  at: '2026-12-16T23:00:00.000Z',
  source: { ...EC_SOURCE, header: () => 'new-trail Provence batch 12, Estérel and Pays de Fayence, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the red rocks of the Estérel above the sea, and the lakes and oak woods of the Pays de Fayence.',
  walks,
};

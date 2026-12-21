// Provence & Côte d'Azur batch 14, screened 19 December 2026: walks in the Pays de Fayence (Seillans, Bagnols-en-Forêt,
// Tanneron) published by the Pays de Fayence tourist office on paysdefayence.com, with the office's own GPX (Apidae),
// figures and directions.
// Held: walks already on main from the Estérel Côte d'Azur pool (Lac de Meaulx, Forêt Royale, Rioutard, Gourbachin, Blavet,
// Pont des Tuves, Sentier des Meules); Rives du lac de Saint-Cassien (Fondurane arrêté de protection de biotope, order not
// read); Crêtes de Tanneron PR16 (15.9 km, over the length cap); Cœur des Mimosas at Tanneron and Mégalithe de Riens at Mons
// (village strolls on lanes and the D38/D56); Forêt domaniale de Tourrettes and Vallon de Saint-Donat at Callian (tarmac lanes
// for most of the walk); Les Bories at Seillans (OSM paths miss a stretch of the office's GPX); Vallon de la Camandre (no GPX); cycling, horse-riding, heritage circuits and viewpoint tables.
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = require('./provence-14/walks-0.js')
  .filter(w => !['provence-vallon-de-saint-donat-callian', 'provence-bories-de-seillans'].includes(w.id));

const FAY = 'Pays de Fayence tourist office';
const FAY_SOURCE = {
  portal: 'Pays de Fayence tourist office, itinéraires',
  publisher: FAY, operator: FAY, authority: FAY,
  tag: 'tourism agency walk',
  pageLabel: w => `${FAY}, “${w.pageName}” (walk page on paysdefayence.com)`,
  guideLabel: w => `${FAY}, ${w.pageName} (GPX from the walk page)`,
  linkLabel: w => `Pays de Fayence: ${w.pageName}`,
};

module.exports = {
  batch: 'Provence & Côte d’Azur batch 14 (Pays de Fayence, paysdefayence.com)',
  at: '2026-12-19T12:00:00.000Z',
  source: { ...FAY_SOURCE, header: () => 'new-trail Provence batch 14, Pays de Fayence, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the perched villages and forest hills of the Pays de Fayence.',
  walks,
};

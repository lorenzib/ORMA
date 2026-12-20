// Provence & Côte d'Azur batch 15, screened 19 December 2026: Massif des Maures walks behind Bormes-les-Mimosas,
// La Londe-les-Maures and Cuers, and the coast path at Hyères, published by the Méditerranée Porte des Maures tourist office
// on ot-lelavandou.fr, with the office's own GPX (Apidae), figures and directions.
// Held: Sentier botanique and Sentier de découverte at Collobrières (over 300 m on tertiary roads), Les Hauts de Bormes (no
// directions to write from; about 900 m on a secondary road), Tour de La Londe (lowland seaside promenades and roads), Sentier de
// Bargean (paved track for most of it), Les Balcons de Cavalière (no walk page), La Chartreuse de la Verne (Maures biological
// reserve, order not read), Dolmen de Gaoutabry and Col de la Bigue–L'Allamande (OSM paths don't follow the office's GPX), Trois Cols, Forêt du Dom, Vallat–Derroucade, Baisse du Castellas, Les Périers and Le Crapaud (over
// 15.5 km or no GPX), coast paths whose line doesn't match the published distance (La Favière–L'Esquillette, Cabasson–
// Pellegrin, Le Lavandou–La Fossette), heritage and village circuits.
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const HELD = ['provence-sentier-botanique-collobrieres', 'provence-sentier-decouverte-collobrieres', 'provence-sentier-de-bargean-bormes',
  'provence-dolmen-de-gaoutabry-la-londe', 'provence-col-de-la-bigue-allamande-cuers'];
const walks = [...require('./provence-15/walks-0.js'), ...require('./provence-15/walks-1.js')]
  .filter(w => !HELD.includes(w.id));

const MPM = 'Méditerranée Porte des Maures tourist office';
const MPM_SOURCE = {
  portal: 'Méditerranée Porte des Maures tourist office, itinéraires et circuits',
  publisher: MPM, operator: MPM, authority: MPM,
  tag: 'tourism agency walk',
  pageLabel: w => `${MPM}, “${w.pageName}” (walk page on ot-lelavandou.fr)`,
  guideLabel: w => `${MPM}, ${w.pageName} (GPX from the walk page)`,
  linkLabel: w => `Méditerranée Porte des Maures: ${w.pageName}`,
};

module.exports = {
  batch: 'Provence & Côte d’Azur batch 15 (Maures behind Bormes, La Londe and Cuers, ot-lelavandou.fr)',
  at: '2026-12-19T18:00:00.000Z',
  source: { ...MPM_SOURCE, header: () => 'new-trail Provence batch 15, Massif des Maures, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the fire tracks and chestnut woods of the Maures above the Hyères islands.',
  walks,
};

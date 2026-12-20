// Provence & Côte d'Azur batch 13, screened 17 December 2026: walks in the Massif des Maures and on the Saint-Tropez
// peninsula published by the Golfe de Saint-Tropez tourism office on golfe-saint-tropez-information.com, with the village
// tourist offices' own GPX (Apidae), figures and directions.
// Held: walks mostly on tarmac lanes, village streets or roads (Rivages and Mimosas at La Croix-Valmer, Notre-Dame de Miremer
// and Saint-Clément at La Garde-Freinet, La Calade and La Castellane at Grimaud, Cogolin–Grimaud links); village and heritage
// strolls (Grimaud); Moulin de l'Adrech and Vallée de la Môle (no directions to write from); Chemin vers le San Peire (refers
// to another page, two grades); village-to-village links over 15.5 km there and back (Vernades, Roche Percée, La Mole–Cogolin,
// Chartreuse de la Verne, GR 51); lines that don't match the published distance (Roches Blanches, Fort-Freinet, Peygros,
// Barrage de la Verne, Sainte-Magdeleine); walks mostly inside another (Villas, Traces du passé, Brouis, Petite Suisse,
// Briande, Pierredon); the Vallon du Pont des Fées, already on main; Les 2 Caps at La Croix-Valmer (OSM paths miss a stretch
// of the office's GPX near Cap Taillat).
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = [...require('./provence-13/walks-0.js'), ...require('./provence-13/walks-1.js')]
  .filter(w => w.id !== 'provence-les-2-caps-gigaro-la-croix-valmer');

const GST = 'Golfe de Saint-Tropez tourism office';
const GST_SOURCE = {
  portal: 'Golfe de Saint-Tropez Destination, sentiers de randonnées',
  publisher: GST, operator: GST, authority: GST,
  tag: 'tourism agency walk',
  pageLabel: w => `${GST}, “${w.pageName}” (walk page on golfe-saint-tropez-information.com)`,
  guideLabel: w => `${GST}, ${w.pageName} (GPX from the walk page)`,
  linkLabel: w => `Golfe de Saint-Tropez: ${w.pageName}`,
};

module.exports = {
  batch: 'Provence & Côte d’Azur batch 13 (Maures and Saint-Tropez peninsula, golfe-saint-tropez-information.com)',
  at: '2026-12-17T12:00:00.000Z',
  source: { ...GST_SOURCE, header: () => 'new-trail Provence batch 13, Maures and Saint-Tropez peninsula, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: the cork-oak hills of the Maures and the wild capes of the Saint-Tropez peninsula.',
  walks,
};

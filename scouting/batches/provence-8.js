// Provence & Côte d'Azur batch 8, screened 15 December 2026: waymarked routes in OpenStreetMap kept by an official body
// (a commune, tourist office, Département, the FFRandonnée or the Conservatoire du littoral). No figures are published
// for most of them, so km, climb and time are measured by ORMA on the waymarked line (owner rules: an officially kept
// OSM route is a source; measured figures allowed). Every line is drawn on OSM ways with scripts/build-board-line.js.
// No walk has a usable open photo yet (photo: null, photoWanted). 20 screened routes were skipped by the writers:
// no official keeper found, line not matching the published route, a dog ban (Saint-Pons park), a part-closed coast path.
'use strict';

const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2']) walks.push(...require(`./provence-8/${part}.js`));

const OSM_SOURCE = (publisher) => ({
  portal: 'OpenStreetMap waymarked routes',
  publisher,
  operator: publisher,
  authority: publisher,
  tag: 'waymarked route in OpenStreetMap',
  pageLabel: w => `${publisher}, waymarked route “${w.pageName}” (OpenStreetMap relation ${w.osmRelation})`,
  guideLabel: w => `${publisher}, ${w.pageName} (waymarked route, OpenStreetMap relation ${w.osmRelation})`,
  linkLabel: w => `${w.pageName} (${publisher})`,
});
const PUBLISHERS = {
  o17963201: 'Office de Tourisme Intercommunal Lacs et Gorges du Verdon',
  o2370310: 'Ville de Valbonne Sophia Antipolis',
  o2370311: 'Ville de Valbonne Sophia Antipolis',
  o5438350: 'Commune de Baudinard-sur-Verdon',
  o8254335: 'Office de tourisme de Gassin',
  o9532474: 'Conservatoire du littoral',
  o17251442: 'Office de Tourisme de Gardanne',
  o9588565: 'Fédération française de la randonnée pédestre',
};
const CD13 = 'Département des Bouches-du-Rhône';
for (const w of walks) if (PUBLISHERS[w.key]) w.source = OSM_SOURCE(PUBLISHERS[w.key]);

module.exports = {
  batch: 'Provence & Côte d’Azur batch 8 (waymarked OSM routes kept by official bodies)',
  at: '2026-12-15T12:00:00.000Z',
  source: { ...OSM_SOURCE(CD13), header: () => 'new-trail Provence batch 8, waymarked routes, Provence & Côte d’Azur' },
  countNote: 'with more walks in Provence & Côte d’Azur: waymarked routes in the Verdon, the Var hills, the Pays de Grasse and the Bouches-du-Rhône.',
  walks,
};

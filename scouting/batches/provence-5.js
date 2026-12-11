// Provence & Côte d'Azur batch 5, screened 11 December 2026: officially waymarked routes in OpenStreetMap.
// Eight are Randoxygène walks of the Département des Alpes-Maritimes, written from the Département's own
// Randoxygène pages (figures, signposts, directions). The others are waymarked routes kept by the Département
// des Bouches-du-Rhône, the FFRandonnée, and the communes of Valbonne, Biot and Saint-Cyr-sur-Mer: no figures are
// published for them, so km, climb and time are measured by ORMA on the waymarked line (owner rules: an
// officially kept OSM route is a source; measured figures allowed). Every line is drawn on OSM ways with
// scripts/build-board-line.js. No walk has a usable open photo yet (photo: null, photoWanted).
// Held after writing: Cime de Corvo (the stored line misses the summit the published figures include) and the
// Sentier des Engraviers (the start end of the line can't be confirmed).
'use strict';

const HELD = new Set(['o11144447', 'o9369812']);
const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2']) {
  try { walks.push(...require(`./provence-5/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const CD06 = 'Département des Alpes-Maritimes';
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
  o2352718: 'Ville de Valbonne Sophia Antipolis',
  o2547666: 'Ville de Biot',
  o9336882: 'Ville de Saint-Cyr-sur-Mer',
  o9517881: 'Fédération française de la randonnée pédestre',
  o9591726: 'Fédération française de la randonnée pédestre',
  o9610590: 'Fédération française de la randonnée pédestre',
  o9820164: 'Département des Bouches-du-Rhône',
  o9820253: 'Département des Bouches-du-Rhône',
  o9853478: 'Département des Bouches-du-Rhône',
  o9859075: 'Département des Bouches-du-Rhône',
  o9902510: 'Département des Bouches-du-Rhône',
};
for (const w of walks) if (PUBLISHERS[w.key]) w.source = OSM_SOURCE(PUBLISHERS[w.key]);

module.exports = {
  batch: 'Provence & Côte d’Azur batch 5 (Randoxygène pages and waymarked OSM routes)',
  at: '2026-12-11T18:00:00.000Z',
  source: {
    portal: 'Randoxygène, the walking guides of the Département des Alpes-Maritimes',
    publisher: CD06,
    operator: CD06,
    authority: CD06,
    tag: 'department walking network',
    header: () => 'new-trail Provence batch 5, Randoxygène and waymarked routes, Provence & Côte d’Azur',
    pageLabel: w => `${CD06}, “${w.pageName}” (Randoxygène)`,
    guideLabel: w => `${CD06}, ${w.pageName} (route description, Randoxygène page)`,
    linkLabel: w => `Randoxygène: ${w.pageName}`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur: Randoxygène walks in the Alpes-Maritimes and waymarked routes in the hills and on the coast of the Bouches-du-Rhône, the Var and the Pays de Grasse.',
  walks: walks.filter(w => !HELD.has(w.key)),
};

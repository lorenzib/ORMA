// Provence & Côte d'Azur batch 1, screened 10 December 2026 from the Chemins des Parcs Geotrek portal
// (admin.cheminsdesparcs.fr: the regional nature parks of Provence-Alpes-Côte d'Azur publish their walks there).
// Lines: the park's own Geotrek line drawn on OSM ways with scripts/build-board-line.js. No walk here has a
// usable open photo yet: each is built with ORMA's route drawing (photo: null, photoWanted; owner, 10 Dec 2026).
// The walks are written in provence-1/walks-*.js; scouting/BATCH.md explains every field.
'use strict';

const boards = require('./provence-1/boards.json');
const PARKS = {
  'PNR Luberon': 'Parc naturel régional du Luberon',
  'PNR Verdon': 'Parc naturel régional du Verdon',
  'PNR Mont-Ventoux': 'Parc naturel régional du Mont-Ventoux',
  'PNR Sainte-Baume': 'Parc naturel régional de la Sainte-Baume',
  'PNR Alpilles': 'Parc naturel régional des Alpilles',
  "PNR Préalpes d'Azur": 'Parc naturel régional des Préalpes d’Azur',
};

const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2', 'walks-3']) {
  try { walks.push(...require(`./provence-1/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}
for (const w of walks) {
  const park = PARKS[boards[w.key]];
  if (!park) throw new Error(`${w.id}: no park for ${w.key}`);
  w.source = Object.assign({
    publisher: park,
    operator: park,
    authority: park,
    tag: 'regional nature park',
    portal: `the ${park} on Chemins des Parcs (the Geotrek portal of the Provence-Alpes-Côte d’Azur regional nature parks)`,
  }, w.source || {});
}

module.exports = {
  batch: 'Provence & Côte d’Azur batch 1 (Chemins des Parcs)',
  at: '2026-12-10T18:00:00.000Z',
  source: {
    portal: 'the regional nature parks on Chemins des Parcs (the Geotrek portal of the Provence-Alpes-Côte d’Azur regional nature parks)',
    publisher: 'Parcs naturels régionaux de Provence-Alpes-Côte d’Azur',
    authority: 'Parcs naturels régionaux de Provence-Alpes-Côte d’Azur',
    tag: 'regional nature park',
    header: () => 'new-trail Provence batch 1, Chemins des Parcs, Provence & Côte d’Azur',
    pageLabel: w => `${w.source.publisher}, “${w.pageName}” (Chemins des Parcs, Geotrek record ${w.geotrek})`,
    guideLabel: w => `${w.source.publisher}, ${w.pageName} (route description, Chemins des Parcs)`,
    linkLabel: w => `Chemins des Parcs: ${w.pageName}`,
  },
  countNote: 'with the first walks of the new Provence & Côte d’Azur region, from the regional nature parks of the Verdon, Mont-Ventoux, Sainte-Baume and Préalpes d’Azur.',
  walks,
};

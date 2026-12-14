// Provence & Côte d'Azur batch 3, screened 10 December 2026 from the Chemins des Parcs and Sport Nature Var Geotrek portals
// (admin.cheminsdesparcs.fr: the regional nature parks of Provence-Alpes-Côte d'Azur publish their walks there).
// Lines: the park's own Geotrek line drawn on OSM ways with scripts/build-board-line.js. No walk here has a
// usable open photo yet: each is built with ORMA's route drawing (photo: null, photoWanted; owner, 10 Dec 2026).
// The walks are written in provence-3/walks-*.js; scouting/BATCH.md explains every field.
'use strict';

const boards = require('./provence-3/boards.json');
const PARKS = {
  'CD83': 'Département du Var',
  'PNR Luberon': 'Parc naturel régional du Luberon',
  'PNR Verdon': 'Parc naturel régional du Verdon',
  'PNR Mont-Ventoux': 'Parc naturel régional du Mont-Ventoux',
  'PNR Sainte-Baume': 'Parc naturel régional de la Sainte-Baume',
  'PNR Alpilles': 'Parc naturel régional des Alpilles',
  "PNR Préalpes d'Azur": 'Parc naturel régional des Préalpes d’Azur',
};

const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2', 'walks-3', 'walks-4']) {
  try { walks.push(...require(`./provence-3/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}
for (const w of walks) {
  const park = PARKS[boards[w.key]];
  if (!park) throw new Error(`${w.id}: no park for ${w.key}`);
  w.source = Object.assign(boards[w.key] === 'CD83' ? {
    publisher: park, operator: park, authority: park, tag: 'department walking network',
    portal: 'Sport Nature Var (the Département du Var’s Geotrek portal)',
    pageLabel: w => `Département du Var, “${w.pageName}” (Sport Nature Var, Geotrek record ${w.geotrek})`,
    guideLabel: w => `Département du Var, ${w.pageName} (route description, Sport Nature Var)`,
    linkLabel: w => `Sport Nature Var: ${w.pageName}`,
  } : {
    publisher: park, operator: park, authority: park, tag: 'regional nature park',
    portal: `the ${park} on Chemins des Parcs (the Geotrek portal of the Provence-Alpes-Côte d’Azur regional nature parks)`,
  }, w.source || {});
}

// Dropped 14 Dec 2026 as in-batch duplicates (58–65% of the line shared with another walk of this batch):
// Le Cluyer (Sentier des Aiguiers), Mourre Nègre from Auribeau (Mourre Nègre by the Coteau de Bruny), Notre-Dame du Château (Grande Pinède).
const DUP = new Set(['provence-le-cluyer-saint-saturnin', 'provence-mourre-negre-auribeau', 'provence-notre-dame-du-chateau']);

module.exports = {
  batch: 'Provence & Côte d’Azur batch 3 (Chemins des Parcs, Sport Nature Var)',
  at: '2026-12-10T18:00:00.000Z',
  source: {
    portal: 'the regional nature parks on Chemins des Parcs (the Geotrek portal of the Provence-Alpes-Côte d’Azur regional nature parks)',
    publisher: 'Parcs naturels régionaux de Provence-Alpes-Côte d’Azur',
    authority: 'Parcs naturels régionaux de Provence-Alpes-Côte d’Azur',
    tag: 'regional nature park',
    header: () => 'new-trail Provence batch 3, Chemins des Parcs, Provence & Côte d’Azur',
    pageLabel: w => `${w.source.publisher}, “${w.pageName}” (Chemins des Parcs, Geotrek record ${w.geotrek})`,
    guideLabel: w => `${w.source.publisher}, ${w.pageName} (route description, Chemins des Parcs)`,
    linkLabel: w => `Chemins des Parcs: ${w.pageName}`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur, from the Luberon, Alpilles, Sainte-Baume, Verdon, Mont-Ventoux and Préalpes d’Azur regional parks and the Département du Var.',
  walks: walks.filter(w => !DUP.has(w.id)),
};

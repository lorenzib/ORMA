// Provence & Côte d'Azur batch 4, screened 11 December 2026: walks of the Département des Alpes-Maritimes
// (Randoxygène). Figures, signposts and directions come from the Département's printed guides "Randonnées
// pédestres" (Haut Pays, Moyen Pays, Pays Côtier, 2025 editions, PDFs on randoxygene.departement06.fr). The
// line is the Département's own waymarked route in OpenStreetMap (operator Département des Alpes-Maritimes),
// drawn on OSM ways with scripts/build-board-line.js (owner rule: an officially kept OSM route is a source).
// No walk here has a usable open photo yet: each is built with ORMA's route drawing (photo: null, photoWanted).
// The walks are written in provence-4/walks-*.js; scouting/BATCH.md explains every field.
'use strict';

const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2']) {
  try { walks.push(...require(`./provence-4/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const CD06 = 'Département des Alpes-Maritimes';
module.exports = {
  batch: 'Provence & Côte d’Azur batch 4 (Département des Alpes-Maritimes, Randoxygène)',
  at: '2026-12-11T12:00:00.000Z',
  source: {
    portal: 'Randoxygène, the walking guides of the Département des Alpes-Maritimes',
    publisher: CD06,
    operator: CD06,
    authority: CD06,
    tag: 'department walking network',
    header: () => 'new-trail Provence batch 4, Randoxygène (Alpes-Maritimes), Provence & Côte d’Azur',
    pageLabel: w => `${CD06}, “${w.pageName}” (Randoxygène)`,
    guideLabel: w => `${CD06}, ${w.pageName} (route description, Randoxygène guide)`,
    linkLabel: w => `Randoxygène: ${w.pageName}`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur, from the Département des Alpes-Maritimes’ Randoxygène network in the hills behind the Riviera and the upper valleys.',
  walks,
};

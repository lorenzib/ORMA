// Provence & Côte d'Azur batch 6, screened 12–14 December 2026.
// Seven Randoxygène walks of the Département des Alpes-Maritimes (its waymarked routes in OpenStreetMap; three still
// have a Randoxygène page, four are measured by ORMA on the Département's waymarked line), and walks of the
// Département des Alpes-de-Haute-Provence on its Geotrek portal Rando Alpes de Haute-Provence, outside the
// Ubaye–Haut-Verdon box (French Alps lane). Every line is drawn on OSM ways with scripts/build-board-line.js.
// Many CD04 records have no step list; their directions come from the board's outline text plus named landmarks
// and ways on the stored line. No walk has a usable open photo yet (photo: null, photoWanted).
// Held after writing: Circuit des Forts (Tende; crosses into Italy), exposed or vertiginous passages, road over
// 300 m on the matched ways, lanes over half, variants, the Garde-Canal path, flat lowland walks.
'use strict';

const HELD = new Set(['d230640','d329112','d328809','d329058','d235822','d300298','d328680','d327776','d297480','d329078','d239969','d226627','d329107','d328628','d328701','d328814','d234464','d328089','d328696','d328758','d328927','d236029','o11143930']);
const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2', 'walks-3']) {
  try { walks.push(...require(`./provence-6/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const CD04 = 'Département des Alpes-de-Haute-Provence';
const CD06 = 'Département des Alpes-Maritimes';
const RX = {
  portal: 'Randoxygène, the walking guides of the Département des Alpes-Maritimes',
  publisher: CD06, operator: CD06, authority: CD06, tag: 'department walking network',
  pageLabel: w => `${CD06}, “${w.pageName}” (Randoxygène)`,
  guideLabel: w => `${CD06}, ${w.pageName} (route description, Randoxygène page)`,
  linkLabel: w => `Randoxygène: ${w.pageName}`,
};
const OSM06 = {
  portal: 'OpenStreetMap waymarked routes',
  publisher: CD06, operator: CD06, authority: CD06, tag: 'waymarked route in OpenStreetMap',
  pageLabel: w => `${CD06}, waymarked route “${w.pageName}” (OpenStreetMap relation ${w.osmRelation})`,
  guideLabel: w => `${CD06}, ${w.pageName} (waymarked route, OpenStreetMap relation ${w.osmRelation})`,
  linkLabel: w => `${w.pageName} (${CD06})`,
};
for (const w of walks) if (w.key.startsWith('o')) w.source = /randoxygene/.test(w.page || '') ? RX : OSM06;

module.exports = {
  batch: 'Provence & Côte d’Azur batch 6 (Randoxygène routes and Rando Alpes de Haute-Provence)',
  at: '2026-12-14T12:00:00.000Z',
  source: {
    portal: 'Rando Alpes de Haute-Provence, the Geotrek walking portal of the Département des Alpes-de-Haute-Provence',
    publisher: CD04, operator: CD04, authority: CD04, tag: 'department walking network',
    header: () => 'new-trail Provence batch 6, Randoxygène routes and Rando Alpes de Haute-Provence, Provence & Côte d’Azur',
    pageLabel: w => `${CD04}, “${w.pageName}” (Rando Alpes de Haute-Provence, Geotrek record ${w.geotrek})`,
    guideLabel: w => `${CD04}, ${w.pageName} (route description, Rando Alpes de Haute-Provence)`,
    linkLabel: w => `Rando Alpes de Haute-Provence: ${w.pageName}`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur: Randoxygène routes in the Alpes-Maritimes hills and the hills round Digne, the Duyes and Asse valleys, the Annot sandstone country and the Luberon edge of the Alpes-de-Haute-Provence.',
  walks: walks.filter(w => !HELD.has(w.key)),
};

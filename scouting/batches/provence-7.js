// Provence & Côte d'Azur batch 7, screened 13–14 December 2026: walks of the Département des Alpes-de-Haute-Provence
// on its Geotrek portal Rando Alpes de Haute-Provence, outside the Ubaye–Haut-Verdon box (French Alps lane) and the
// Mercantour core. Every line is the board's own Geotrek line, drawn on OSM ways with scripts/build-board-line.js.
// Many records have no step list; their directions come from the board's outline text plus named landmarks and ways
// on the stored line. No walk has a usable open photo yet (photo: null, photoWanted).
// Held after writing: exposed or vertiginous passages, train-only start, road over 300 m on the matched ways,
// lanes over half, variants, duplicates, farmland/village walks, private chapel access, figures not matching the line.
'use strict';

const HELD = new Set(['d230640','d329112','d328809','d329058','d235822','d300298','d328680','d327776','d297480','d329078','d239969','d226627','d329107','d328628','d328701','d328814','d234464','d328089','d328696','d328758','d328927','d236029','d297267','d329133','d328668']);
const walks = [];
for (const part of ['walks-4', 'walks-5', 'walks-6']) {
  try { walks.push(...require(`./provence-7/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const CD04 = 'Département des Alpes-de-Haute-Provence';
module.exports = {
  batch: 'Provence & Côte d’Azur batch 7 (Département des Alpes-de-Haute-Provence, Rando Alpes de Haute-Provence)',
  at: '2026-12-14T12:00:00.000Z',
  source: {
    portal: 'Rando Alpes de Haute-Provence, the Geotrek walking portal of the Département des Alpes-de-Haute-Provence',
    publisher: CD04,
    operator: CD04,
    authority: CD04,
    tag: 'department walking network',
    header: () => 'new-trail Provence batch 7, Rando Alpes de Haute-Provence, Provence & Côte d’Azur',
    pageLabel: w => `${CD04}, “${w.pageName}” (Rando Alpes de Haute-Provence, Geotrek record ${w.geotrek})`,
    guideLabel: w => `${CD04}, ${w.pageName} (route description, Rando Alpes de Haute-Provence)`,
    linkLabel: w => `Rando Alpes de Haute-Provence: ${w.pageName}`,
  },
  countNote: 'with more walks in the Alpes-de-Haute-Provence: the hills round Digne and Sisteron, the Montagne de Lure foothills, the Verdon lakes and the Annot sandstone country.',
  walks: walks.filter(w => !HELD.has(w.key)),
};

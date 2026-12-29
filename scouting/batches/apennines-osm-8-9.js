// Apennines OSM batches 8 and 9 in one build and one PR (coordinator, 27 Dec 2026). The walks, facts and page texts live in the two parts below.
'use strict';
const b8 = require('./apennines-osm-8-9/part8');
const b9 = require('./apennines-osm-8-9/part9');

// The climb is the total over the whole walk, not the height difference between its ends: say so.
const walks = [...b8.walks, ...b9.walks].map(w => ({ ...w, shapeNote: w.shapeNote.replace(/ m of climb,/, ' m of climb in total,') }));

module.exports = {
  ...b8,
  batch: 'Apennines OSM batches 8 and 9 (waymarked OSM/CAI mountain routes with photos)',
  at: b9.at,
  source: { ...b8.source, header: () => 'new-trail Apennines, waymarked OSM routes batches 8 and 9' },
  countNote: `with ${walks.length} walks on waymarked OSM/CAI paths in the northern and central Apennines (Apennines OSM batches 8 and 9).`,
  walks,
};

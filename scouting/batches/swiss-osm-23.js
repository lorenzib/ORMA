// Swiss batches 2 and 3 in one build (coordinator, 27 Dec 2026): Valais, Vaud and Fribourg. Every line was checked on 28 Dec 2026 against the
// federal closures layer and the official SchweizMobil routes (geo.admin.ch); closed, unmarked and off-route walks were left out.
'use strict';
const two = require('./osm-ch/part-2'), three = require('./osm-ch/part-3');
const walks = [...two.walks, ...three.walks];
module.exports = { ...three, batch: 'Swiss batches 2 and 3 (parts of long waymarked routes in Valais, Vaud and Fribourg)',
  source: { ...three.source, publisher: 'SchweizMobil, Via Alpina, Valrando, Salvan and the Association du Tour des Muverans, as mapped on OpenStreetMap', header: () => 'new-trail Switzerland (Valais, Vaud and Fribourg), waymarked OSM routes batches 2 and 3' },
  countNote: `with ${walks.length} waymarked walks in Valais, Vaud and Fribourg (Swiss batches 2 and 3).`, walks };

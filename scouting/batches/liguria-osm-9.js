// Liguria OSM batch 9 (Alta Via dei Monti Liguri stages and waymarked paths of the Ligurian Apennines, with five CAI walks of the Piacenza and Parma Apennines) (speed push lane 4, coast + pre-Alps). OSM/CAI waymarked routes kept by an official body
// (Regione Liguria's path register REL, CAI sections, parks), with the waymarked OSM relation as the line
// (owner, 3 Dec 2026) and ORMA-measured figures (owner, 2 Dec 2026). Screened 10 December 2026 under the
// owner's speed-push calls of the same day: no winter-quota hold, and a walk that passes every check but has
// no photo goes live with its map as the picture. Funnel and holds: shared notes coast-prealps/.
// Picks (one per walk: measured figures, ground, places, dog rule) are in picks.json next to this file;
// lib.js turns them into the English and Italian sentences. scouting/BATCH.md explains every field.
'use strict';

const path = require('path');
const lib = require('./liguria-osm-9/lib.js');
const picks = require('./liguria-osm-9/picks.json');
const dogs = require('./liguria-osm-9/dogs.js');

const walks = picks.map(p => lib.walk({ ...p, dog: dogs.rule(p) }, { dir: 'liguria-osm-9' }));

module.exports = {
  batch: 'Liguria OSM batch 9 (Alta Via dei Monti Liguri stages and waymarked paths of the Ligurian Apennines, with five CAI walks of the Piacenza and Parma Apennines)',
  at: '2026-12-21T20:00:00.000Z',
  source: {
    portal: 'the waymarked path network kept by Regione Liguria’s path register (REL), the CAI and the regional parks (OpenStreetMap waymarked routes)',
    publisher: 'Regione Liguria, Rete Escursionistica Ligure (REL): waymarked paths kept by the CAI sections, the FIE and the regional parks, as mapped on OpenStreetMap',
    operator: 'Regione Liguria (Rete Escursionistica Ligure)',
    authority: 'Regione Liguria’s path register (Rete Escursionistica Ligure), whose paths the CAI, the FIE and the parks waymark',
    tag: 'waymarked path',
    name: 'Waymarked paths',
    oneWayNote: 'and the path register gives no line, so length, climb and time are measured by ORMA (EU-DEM, DIN 33466) on the waymarked line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), ${w.pageName}`.replace('  ', ' '),
    guideLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), the waymarked line`.replace('  ', ' '),
    linkLabel: w => `${w.code ? `Path ${w.code}` : 'Waymarked path'}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Liguria, waymarked paths (OSM) batch 9',
  },
  countNote: 'with Ligurian walks on the waymarked paths of the regional path register.',
  walks,
};

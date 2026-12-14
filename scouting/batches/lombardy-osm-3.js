// Lombard pre-Alps OSM batch 3 (CAI waymarked paths between the lakes) (speed push lane 4, coast + pre-Alps). OSM/CAI waymarked routes kept by an official body
// (Regione Liguria's path register REL, CAI sections, parks), with the waymarked OSM relation as the line
// (owner, 3 Dec 2026) and ORMA-measured figures (owner, 2 Dec 2026). Screened 10 December 2026 under the
// owner's speed-push calls of the same day: no winter-quota hold, and a walk that passes every check but has
// no photo goes live with its map as the picture. Funnel and holds: shared notes coast-prealps/.
// Picks (one per walk: measured figures, ground, places, dog rule) are in picks.json next to this file;
// lib.js turns them into the English and Italian sentences. scouting/BATCH.md explains every field.
'use strict';

const path = require('path');
const lib = require('./lombardy-osm-3/lib.js');
const picks = require('./lombardy-osm-3/picks.json');
const dogs = require('./lombardy-osm-3/dogs.js');

const walks = picks.map(p => lib.walk({ ...p, dog: dogs.rule(p) }, { dir: 'lombardy-osm-3' }));

module.exports = {
  batch: 'Lombard pre-Alps OSM batch 3 (CAI waymarked paths between the lakes)',
  at: '2026-12-11T18:00:00.000Z',
  source: {
    portal: 'the waymarked path network kept by the CAI sections of Bergamo, Lecco, Como and Varese and the Lombard regional parks (OpenStreetMap waymarked routes)',
    publisher: 'CAI waymarked paths of the Lombard pre-Alps (Rete Escursionistica Lombarda), kept by the CAI sections and parks, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI), Lombard sections',
    authority: 'the CAI sections that number and waymark the paths of the Lombard pre-Alps (Rete Escursionistica Lombarda)',
    tag: 'waymarked path',
    name: 'Waymarked paths',
    oneWayNote: 'and the path register gives no line, so length, climb and time are measured by ORMA (EU-DEM, DIN 33466) on the waymarked line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), ${w.pageName}`.replace('  ', ' '),
    guideLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), the waymarked line`.replace('  ', ' '),
    linkLabel: w => `${w.code ? `Path ${w.code}` : 'Waymarked path'}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Lombard pre-Alps, waymarked paths (OSM) batch 3',
  },
  countNote: 'with walks on the CAI paths of the Lombard pre-Alps between the lakes.',
  walks,
};

// Emilia OSM batch 1 (CAI waymarked paths of the Piacenza and Parma Apennines, with two Ligurian walks) (speed push lane 4, coast + pre-Alps). OSM/CAI waymarked routes kept by an official body
// (Regione Liguria's path register REL, CAI sections, parks), with the waymarked OSM relation as the line
// (owner, 3 Dec 2026) and ORMA-measured figures (owner, 2 Dec 2026). Screened 10 December 2026 under the
// owner's speed-push calls of the same day: no winter-quota hold, and a walk that passes every check but has
// no photo goes live with its map as the picture. Funnel and holds: shared notes coast-prealps/.
// Picks (one per walk: measured figures, ground, places, dog rule) are in picks.json next to this file;
// lib.js turns them into the English and Italian sentences. scouting/BATCH.md explains every field.
'use strict';

const path = require('path');
const lib = require('./emilia-osm-1/lib.js');
const picks = require('./emilia-osm-1/picks.json');
const dogs = require('./emilia-osm-1/dogs.js');

const walks = picks.map(p => lib.walk({ ...p, dog: dogs.rule(p) }, { dir: 'emilia-osm-1' }));

module.exports = {
  batch: 'Emilia OSM batch 1 (CAI waymarked paths of the Piacenza and Parma Apennines, with two Ligurian walks)',
  at: '2026-12-21T15:00:00.000Z',
  source: {
    portal: 'the waymarked path network kept by the CAI sections of Piacenza, Parma and Borgo Val di Taro, which number and waymark the paths of the Emilia-Romagna path network (OpenStreetMap waymarked routes)',
    publisher: 'CAI waymarked paths of the Piacenza and Parma Apennines (Rete Escursionistica Emilia-Romagna), as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI), Piacenza and Parma sections',
    authority: 'the CAI sections that number and waymark the paths of the Emilia-Romagna path network (REER) in the Piacenza and Parma Apennines',
    tag: 'waymarked path',
    name: 'Waymarked paths',
    oneWayNote: 'and the path register gives no line, so length, climb and time are measured by ORMA (EU-DEM, DIN 33466) on the waymarked line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), ${w.pageName}`.replace('  ', ' '),
    guideLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), the waymarked line`.replace('  ', ' '),
    linkLabel: w => `${w.code ? `Path ${w.code}` : 'Waymarked path'}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Emilia, waymarked paths (OSM) batch 1',
  },
  countNote: 'with walks on the CAI paths of the Piacenza and Parma Apennines.',
  walks,
};

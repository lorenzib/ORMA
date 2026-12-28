// Liguria OSM batch 11 (waymarked paths near the Ligurian coast, each with a real photo) (speed push lane 4, coast + pre-Alps). OSM/CAI waymarked routes kept by an official body
// (Regione Liguria's path register REL, CAI sections, parks), with the waymarked OSM relation as the line
// (owner, 3 Dec 2026) and ORMA-measured figures (owner, 2 Dec 2026). Screened 10 December 2026 under the
// owner's speed-push calls of the same day: no winter-quota hold, and a walk that passes every check but has
// no photo goes live with its map as the picture. Funnel and holds: shared notes coast-prealps/.
// Picks (one per walk: measured figures, ground, places, dog rule) are in picks.json next to this file;
// lib.js turns them into the English and Italian sentences. scouting/BATCH.md explains every field.
'use strict';

const path = require('path');
const lib = require('./liguria-osm-11/lib.js');
const picks = require('./liguria-osm-11/picks.json');
const dogs = require('./liguria-osm-11/dogs.js');
const { plain } = require('./liguria-osm-11/plain.js');

const walks = picks.map(p => ({ ...plain(lib.walk({ ...p, dog: dogs.rule(p) }, { dir: 'liguria-osm-11' }), p, lib), ...(p.leadRule ? { leadRule: p.leadRule } : {}) }));

module.exports = {
  batch: 'Liguria OSM batch 11 (waymarked paths near the Ligurian coast, each with a real photo)',
  at: '2026-12-28T18:00:00.000Z',
  source: {
    portal: 'the waymarked path network kept by the CAI, the FIE and the other groups that keep the Ligurian path network (Rete Escursionistica Ligure) (OpenStreetMap waymarked routes)',
    publisher: 'Waymarked paths of the Rete Escursionistica Ligure: the hills above Lerici, Casarza Ligure, Genoa and Finale and the Val Neva, as mapped on OpenStreetMap',
    operator: 'Rete Escursionistica Ligure (Regione Liguria)',
    authority: 'the CAI, FIE and UCAM groups that number and waymark the paths of the Rete Escursionistica Ligure',
    tag: 'waymarked path',
    name: 'Waymarked paths',
    oneWayNote: 'and the path register gives no line, so length, climb and time are measured by ORMA (EU-DEM, DIN 33466) on the waymarked line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), ${w.pageName}`.replace('  ', ' '),
    guideLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), the waymarked line`.replace('  ', ' '),
    linkLabel: w => `${w.code ? `Path ${w.code}` : 'Waymarked path'}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Liguria, waymarked paths (OSM) batch 11',
  },
  countNote: 'with walks on the waymarked paths near the Ligurian coast.',
  walks,
};

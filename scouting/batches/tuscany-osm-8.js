// Tuscany OSM batch 8 (CAI waymarked paths of the Tuscan Apennines, held walks released) (speed push lane 4, coast + pre-Alps). OSM/CAI waymarked routes kept by an official body
// (Regione Liguria's path register REL, CAI sections, parks), with the waymarked OSM relation as the line
// (owner, 3 Dec 2026) and ORMA-measured figures (owner, 2 Dec 2026). Screened 10 December 2026 under the
// owner's speed-push calls of the same day: no winter-quota hold, and a walk that passes every check but has
// no photo goes live with its map as the picture. Funnel and holds: shared notes coast-prealps/.
// Picks (one per walk: measured figures, ground, places, dog rule) are in picks.json next to this file;
// lib.js turns them into the English and Italian sentences. scouting/BATCH.md explains every field.
'use strict';

const path = require('path');
const lib = require('./tuscany-osm-8/lib.js');
const picks = require('./tuscany-osm-8/picks.json');
const dogs = require('./tuscany-osm-8/dogs.js');

const walks = picks.map(p => lib.walk({ ...p, dog: dogs.rule(p) }, { dir: 'tuscany-osm-8' }));

module.exports = {
  batch: 'Tuscany OSM batch 8 (CAI waymarked paths of the Tuscan Apennines, held walks released)',
  at: '2026-12-19T20:30:00.000Z',
  source: {
    portal: 'the waymarked path network kept by the CAI sections of Florence, Prato, Pistoia, Maresca, Arezzo, Faenza and the Valdarno, and the communes that keep their own path networks (OpenStreetMap waymarked routes)',
    publisher: 'CAI waymarked paths of the Tuscan Apennines (Rete Escursionistica Toscana), kept by the CAI sections and communes of the Pistoia mountains, the Mugello, the Casentino, the Valtiberina and the Pratomagno, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI), Tuscan sections',
    authority: 'the CAI sections and communes that number and waymark the Tuscan Apennine paths (Rete Escursionistica Toscana)',
    tag: 'waymarked path',
    name: 'Waymarked paths',
    oneWayNote: 'and the path register gives no line, so length, climb and time are measured by ORMA (EU-DEM, DIN 33466) on the waymarked line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), ${w.pageName}`.replace('  ', ' '),
    guideLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), the waymarked line`.replace('  ', ' '),
    linkLabel: w => `${w.code ? `Path ${w.code}` : 'Waymarked path'}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Tuscany, waymarked paths (OSM) batch 8',
  },
  countNote: 'with walks on the CAI paths of the Tuscan Apennines.',
  corrects: ['tuscany-osm-rosia-tonni'], // first built in batch 6, same line and figures
  walks,
};

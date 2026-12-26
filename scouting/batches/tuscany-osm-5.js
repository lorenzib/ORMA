// Monte Pisano and Lucca hills OSM batch 1 (CAI waymarked paths of the Tuscan Apennines and foothills) (speed push lane 4, coast + pre-Alps). OSM/CAI waymarked routes kept by an official body
// (Regione Liguria's path register REL, CAI sections, parks), with the waymarked OSM relation as the line
// (owner, 3 Dec 2026) and ORMA-measured figures (owner, 2 Dec 2026). Screened 10 December 2026 under the
// owner's speed-push calls of the same day: no winter-quota hold, and a walk that passes every check but has
// no photo goes live with its map as the picture. Funnel and holds: shared notes coast-prealps/.
// Picks (one per walk: measured figures, ground, places, dog rule) are in picks.json next to this file;
// lib.js turns them into the English and Italian sentences. scouting/BATCH.md explains every field.
'use strict';

const path = require('path');
const lib = require('./tuscany-osm-5/lib.js');
const picks = require('./tuscany-osm-5/picks.json');
const dogs = require('./tuscany-osm-5/dogs.js');

const walks = picks.map(p => lib.walk({ ...p, dog: dogs.rule(p) }, { dir: 'tuscany-osm-5' }));

module.exports = {
  batch: 'Monte Pisano and Lucca hills OSM batch 1 (CAI waymarked paths of the Tuscan Apennines and foothills)',
  at: '2026-12-17T22:00:00.000Z',
  source: {
    portal: 'the waymarked path network kept by the CAI sections of Florence, Prato, Pistoia, Maresca, Lucca, Barga, Faenza, Imola and the Valdarno, and the communes that keep their own path networks (OpenStreetMap waymarked routes)',
    publisher: 'CAI waymarked paths of the Tuscan Apennines (Rete Escursionistica Toscana), kept by the CAI sections and communes of the Pistoia mountains, the Prato hills, Monte Morello, the Mugello and the Pratomagno, as mapped on OpenStreetMap',
    operator: 'Club Alpino Italiano (CAI), Tuscan sections',
    authority: 'the CAI sections and communes that number and waymark the Tuscan Apennine paths (Rete Escursionistica Toscana)',
    tag: 'waymarked path',
    name: 'Waymarked paths',
    oneWayNote: 'and the path register gives no line, so length, climb and time are measured by ORMA (EU-DEM, DIN 33466) on the waymarked line',
    pageLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), ${w.pageName}`.replace('  ', ' '),
    guideLabel: w => `OpenStreetMap hiking route ${w.code || ''} (relation ${w.rel}), the waymarked line`.replace('  ', ' '),
    linkLabel: w => `${w.code ? `Path ${w.code}` : 'Waymarked path'}: ${w.pageName} (OpenStreetMap)`,
    header: () => 'new-trail Monte Pisano and Lucca hills, waymarked paths (OSM) batch 1',
  },
  countNote: 'with walks on the CAI paths of the Tuscan Apennines and foothills.',
  corrects: ['tuscany-osm-macchino-vellano', 'tuscany-osm-sorana-ponte-alla-torbola', 'tuscany-osm-san-quirico-mulino-del-monti'], // first built in batch 1, same line and figures
  walks,
};

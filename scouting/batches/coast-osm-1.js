// One build of three prepared lists (lane 4, coast + pre-Alps, 28 December 2026): Tuscany OSM 11, Liguria OSM 11 and
// Tuscany OSM 13. The merge train takes one spec per pull request, so the three sit in coast-osm-1/ and every walk
// keeps its own list's source. Figures, photos, texts and dog rules are explained in each list.
'use strict';

const lists = ['tuscany-osm-11', 'liguria-osm-11', 'tuscany-osm-13'].map(n => require(`./coast-osm-1/${n}.js`));
const walks = lists.flatMap(s => s.walks.map(w => ({
  ...w,
  source: { ...s.source, ...(w.source || {}) },
  photo: { ...w.photo, src: `coast-osm-1/${w.photo.src}` },
  line: { ...w.line, guidefile: `coast-osm-1/${w.line.guidefile}` },
})));

module.exports = {
  batch: 'Coast and Tuscany OSM batch 1 (waymarked paths of Liguria and Tuscany, each with a real photo)',
  at: '2026-12-28T18:00:00.000Z',
  source: lists[0].source,
  countNote: 'with walks on the waymarked paths of Liguria and Tuscany.',
  walks,
};

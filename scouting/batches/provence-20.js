// Provence & Côte d'Azur batch 20, screened 21 December 2026: five day stretches of the GR and GR de Pays routes, three in the
// Alpilles and the hills above Alleins, one above Seyne (La Routo) and one above Thorame-Haute, each cut from the OpenStreetMap
// route relation between a car park or hamlet and a named col, viewpoint or chapel and walked there and back on the same path
// (owner rules: a single stage of a multi-day route is a there-and-back day walk; an officially waymarked OSM route is a source
// with measured figures). This closes the lane's GR pool: the other relations left run in osm-west's area, the Drôme or Italy.
// Held at screening: the Tour de guet des Baux (82% on main, T3) and the Chapelle Saint-Gabriel (66% on main), and the Plateau
// de la Caume (56% in the La Caume cliffs protection order, not read).
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const walks = [];
for (const part of ['walks-0']) {
  try { walks.push(...require(`./provence-20/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const FFRP = 'Fédération française de la randonnée pédestre';

module.exports = {
  batch: 'Provence & Côte d’Azur batch 20 (GR stretches in the Alpilles and Haute-Provence, walked there and back)',
  at: '2026-12-24T12:00:00.000Z',
  source: {
    portal: 'OpenStreetMap waymarked routes',
    publisher: FFRP,
    operator: FFRP,
    authority: FFRP,
    tag: 'waymarked route in OpenStreetMap',
    header: () => 'new-trail Provence batch 20, GR stretches in the Alpilles and Haute-Provence, Provence & Côte d’Azur',
    pageLabel: w => `${FFRP}, waymarked route “${w.pageName}” (OpenStreetMap relation ${w.osmRelation})`,
    guideLabel: w => `${FFRP}, ${w.pageName} (waymarked route, OpenStreetMap relation ${w.osmRelation})`,
    linkLabel: w => `${w.pageName} (${FFRP})`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur: day stretches of the GR routes in the Alpilles and Haute-Provence.',
  walks: walks,
};

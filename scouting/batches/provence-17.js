// Provence & Côte d'Azur batch 17, screened 20 December 2026: day stretches of the GR and GR de Pays routes in the
// Alpes-Maritimes hills and mountains (GR 510 Sentier des Huit Vallées, GR 406 Route Napoléon, the GR 4 and GR 51 stages
// round Grasse and the Paillon, the GR 5 down the Tinée to Nice), each cut from the OpenStreetMap route relation between a
// village or car park and a named summit, col, chapel or viewpoint and walked there and back on the same path (owner rules:
// a single stage of a multi-day route is a there-and-back day walk; an officially waymarked OSM route is a source with
// measured figures).
// Held: stretches over the road limits (more than 300 m of D-road or quiet lanes over half the walk); stretches over 810 m of
// climb there and back (Col de Gratteloup, Brec d'Utelle); Col de Crousette (Mercantour core zone, dogs banned); Tête de
// Clans (400 m of T3); stretches that mostly repeat a walk already on main (Plateau de Calern, Lardiers, Lieuche, Villars,
// Briasq, Mont Chalancha) or another stretch in this pool.
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

// Held after writing: Gattières to Saint-Jeannet (village to village, lanes 49%, turns round in Saint-Jeannet) and Sigale to
// Sainte-Pétronille (last 1.6 km on a residential road into La Roque-en-Provence, lanes 37%): not nature walks.
const HELD = new Set(['gr11862674-4', 'gr2366584-10']);
const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2']) {
  try { walks.push(...require(`./provence-17/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const FFRP = 'Fédération française de la randonnée pédestre';

module.exports = {
  batch: 'Provence & Côte d’Azur batch 17 (GR stretches in the Alpes-Maritimes, walked there and back)',
  at: '2026-12-20T22:00:00.000Z',
  source: {
    portal: 'OpenStreetMap waymarked routes',
    publisher: FFRP,
    operator: FFRP,
    authority: FFRP,
    tag: 'waymarked route in OpenStreetMap',
    header: () => 'new-trail Provence batch 17, GR stretches in the Alpes-Maritimes, Provence & Côte d’Azur',
    pageLabel: w => `${FFRP}, waymarked route “${w.pageName}” (OpenStreetMap relation ${w.osmRelation})`,
    guideLabel: w => `${FFRP}, ${w.pageName} (waymarked route, OpenStreetMap relation ${w.osmRelation})`,
    linkLabel: w => `${w.pageName} (${FFRP})`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur: day stretches of the GR routes in the Alpes-Maritimes hills and mountains.',
  walks: walks.filter(w => !HELD.has(w.key)),
};

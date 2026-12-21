// Provence & Côte d'Azur batch 18, screened 21 December 2026: day stretches of the GR and GR de Pays routes in the hills and
// mountains of the Alpes-de-Haute-Provence, the Haut-Var, the Verdon, the Sainte-Baume side of the Var and the Sainte-Victoire
// (GR 4 at Rougon, GR 49, GR 406 Route Napoléon, GR 9, the Tour de la Montagne de Lure, the Tour du lac de Sainte-Croix, the
// Estérel's Via Aurelia), each cut from the OpenStreetMap route relation between a village or car park and a named summit,
// col, chapel or viewpoint and walked there and back on the same path (owner rules: a single stage of a multi-day route is a
// there-and-back day walk; an officially waymarked OSM route is a source with measured figures).
// Held at screening: stretches over the road limits, over 810 m of climb there and back, in the Drôme (Montfroc, outside this
// lane), in the Mal-Infernet biological reserve (order not read), or that mostly repeat a walk on main (Esparron, Lardiers,
// Barre de Cuers, Bau du Régage, Col Notre-Dame, Clot Bernard, Sentier des Muletiers) or another stretch in the pool.
// Held after writing: Chapelle Saint-Jean at Signes (ends in the village past the recycling centre), Impluvium d'Orves (38% the
// same path as the Col des Morts stretch), Saint-Martin-de-Brômes (turns round at the village church), the Verdon banks below
// Sainte-Croix (no named start, way or turn-round), Volonne to Notre-Dame-de-Mandanois (flat village-and-lane stretch, lanes
// 36%) and Château de Mons (lanes 39%, ends in the village): not nature walks or too thin to describe.
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const HELD = new Set(['gr15966597-5', 'gr15966597-6', 'gr11301315-3', 'gr21646869-1', 'gr6062350-10', 'gr1623140-8']);
const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2']) {
  try { walks.push(...require(`./provence-18/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const FFRP = 'Fédération française de la randonnée pédestre';

module.exports = {
  batch: 'Provence & Côte d’Azur batch 18 (GR stretches in Haute-Provence, the Var and the Sainte-Victoire, walked there and back)',
  at: '2026-12-21T12:00:00.000Z',
  source: {
    portal: 'OpenStreetMap waymarked routes',
    publisher: FFRP,
    operator: FFRP,
    authority: FFRP,
    tag: 'waymarked route in OpenStreetMap',
    header: () => 'new-trail Provence batch 18, GR stretches in Haute-Provence and the Var, Provence & Côte d’Azur',
    pageLabel: w => `${FFRP}, waymarked route “${w.pageName}” (OpenStreetMap relation ${w.osmRelation})`,
    guideLabel: w => `${FFRP}, ${w.pageName} (waymarked route, OpenStreetMap relation ${w.osmRelation})`,
    linkLabel: w => `${w.pageName} (${FFRP})`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur: day stretches of the GR routes in Haute-Provence, the Haut-Var, the Verdon and the Sainte-Victoire.',
  walks: walks.filter(w => !HELD.has(w.key)),
};

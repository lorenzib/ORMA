// Provence & Côte d'Azur batch 19, screened 21 December 2026: day stretches of the GR and GR de Pays routes in the Menton hills
// and the Roya valley, the GR 4 across the Préalpes d'Azur and the Verdon, the GR 6 and the Haute-Provence prealps round Digne,
// Thoard, Saint-Geniez and La Javie, the Luberon edge, the Haut-Var lakes, the Calanques, the Garlaban and the Alpilles, each cut
// from the OpenStreetMap route relation between a village or car park and a named summit, col, chapel or viewpoint and walked
// there and back on the same path (owner rules: a single stage of a multi-day route is a there-and-back day walk; an officially
// waymarked OSM route is a source with measured figures).
// Held at screening: stretches over the road limits, over 810 m of climb there and back, inside the Ubaye–Haut-Verdon box or
// dept 05 (osm-west's), touching the Mercantour core zone (Col du Barn), with a T3 pitch over 70 m (Estérel, Col de la Cadière),
// with a closed track and no foot access, in the Gardiole/En-Vau biological reserve, the Aiguines biological reserve or the
// Mont Caume cliffs protection order (orders not read), or that mostly repeat a walk on main or another stretch in the pool.
// Held after writing: the Garde-Canal stretch below Quinson (Verdon rule), the Sainte-Croix-du-Verdon banks and the Saint-Martin-de-
// Brômes church stretch (same lines as batch 18's holds), Le Destet to Aureille and Ventabren to the Mazet ruin (lowland, tarmac or
// nothing to describe), Sainte-Croix-à-Lauze to Oppedette, Bauduen to Baudinard, Quinson to Artignosc and the Prieuré de Carluc
// to Sainte-Croix-à-Lauze (turn round at a village church), and Riez to Notre-Dame de Bellevue (flat farmland): not nature walks. Cipières to the Belvédère du parapet
// at Gréolières is held because its drawn line turns back on itself for 51 m in the village.
// No walk has a usable open photo yet (photo: null, photoWanted). scouting/BATCH.md explains every field.
'use strict';

const HELD = new Set(['gr15966595-5', 'gr15966595-6', 'gr17011427-0', 'gr14257633-0', 'gr11866082-11']);
const walks = [];
for (const part of ['walks-0', 'walks-1', 'walks-2']) {
  try { walks.push(...require(`./provence-19/${part}.js`)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
}

const FFRP = 'Fédération française de la randonnée pédestre';

module.exports = {
  batch: 'Provence & Côte d’Azur batch 19 (GR stretches from the Roya to the Alpilles, walked there and back)',
  at: '2026-12-21T18:00:00.000Z',
  source: {
    portal: 'OpenStreetMap waymarked routes',
    publisher: FFRP,
    operator: FFRP,
    authority: FFRP,
    tag: 'waymarked route in OpenStreetMap',
    header: () => 'new-trail Provence batch 19, GR stretches from the Roya to the Alpilles, Provence & Côte d’Azur',
    pageLabel: w => `${FFRP}, waymarked route “${w.pageName}” (OpenStreetMap relation ${w.osmRelation})`,
    guideLabel: w => `${FFRP}, ${w.pageName} (waymarked route, OpenStreetMap relation ${w.osmRelation})`,
    linkLabel: w => `${w.pageName} (${FFRP})`,
  },
  countNote: 'with more walks in Provence & Côte d’Azur: day stretches of the GR routes in the Roya, the Préalpes d’Azur, Haute-Provence, the Var and the Calanques.',
  walks: walks.filter(w => !HELD.has(w.key)),
};

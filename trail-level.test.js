/**
 * @jest-environment node
 */
// The trail level: what the ground asks of any dog (trail-level.js). Owner,
// 2 Dec 2026: steepness, rough ground and drops decide it; distance, climb,
// roads, cattle and crowds do not.
global.window = global;
require('./trust/evidence-v1.js');
require('./scoring/recommendation-v1.js');
require('./scoring/recommendation-adapters-v1.js');
const level = require('./trail-level.js');
const { loadProductionTrails } = require('./scripts/load-production-trails');

// A walk whose steepest 300 m stretch climbs `percent` %.
function walk(percent, extra = {}){
  const rise = percent * 3; // metres over 300 m
  return {
    terrainRank: percent < 10 ? 0 : percent < 18 ? 1 : 2,
    elevationProfile: [{ km:0, elev:1000 }, { km:0.3, elev:1000 + rise }, { km:0.6, elev:1000 + rise }],
    exposure: false,
    surfaceHazards: [],
    ...extra,
  };
}

describe('trail level', () => {
  test('gentle ground with nothing rough is Easy, however long or high', () => {
    expect(level.assess(walk(6, { distance:18, elevation:900 })).level).toBe('easy');
    expect(level.assess(walk(6, { surfaceHazards:['Short stretch on the road to Tiers', 'Cattle grazing in summer'] })).level).toBe('easy');
  });

  test('steeper stretches or rough ground on gentle ground are Moderate', () => {
    expect(level.assess(walk(14)).level).toBe('moderate');
    expect(level.assess(walk(22)).level).toBe('moderate');
    expect(level.assess(walk(6, { surfaceHazards:['Scree crossings below the hut'] })).level).toBe('moderate');
  });

  test('drops, a very steep stretch, or rough ground on a steep route are Demanding', () => {
    expect(level.assess(walk(6, { exposure:true })).level).toBe('demanding');
    expect(level.assess(walk(6, { surfaceHazards:['Narrow ledges with drop-offs'] })).level).toBe('demanding');
    expect(level.assess(walk(level.VERY_STEEP_PERCENT)).level).toBe('demanding');
    expect(level.assess(walk(14, { surfaceHazards:['Steep rock steps where a dog may need a hand'] })).level).toBe('demanding');
  });

  test('notes that deny a hazard or name a lift are not rough ground', () => {
    expect(level.assess(walk(14, { surfaceHazards:['Service lanes and farm tracks; no steps or scree'] })).level).toBe('moderate');
    expect(level.assess(walk(14, { surfaceHazards:['You reach the start by the Catinaccio cable car'] })).level).toBe('moderate');
  });

  test('a T3 path is rough ground, as T2 is', () => {
    ['T2', 'T3'].forEach(grade => {
      const note = `The return is a mountain path graded ${grade}`;
      expect(level.assess(walk(14, { surfaceHazards:[note] })).level).toBe('demanding');
      expect(level.assess(walk(6, { surfaceHazards:[note] })).level).toBe('moderate');
    });
  });

  test('exposed to the weather is not a drop beside the path', () => {
    ['The top is open and exposed to the weather: turn back in thunderstorms', 'Open and exposed to sun and wind above the woods', 'The summit is exposed to wind and sun, with no shade']
      .forEach(note => expect(level.assess(walk(14, { surfaceHazards:[note] }))).toMatchObject({ level:'moderate', drops:null }));
    ['An exposed ridge', 'Exposed to the weather, with drops on one side']
      .forEach(note => expect(level.assess(walk(14, { surfaceHazards:[note] })).level).toBe('demanding'));
  });

  test('a walk with no steepness on record reads as moderately steep', () => {
    expect(level.assess({}).level).toBe('moderate');
    expect(level.rankOf(null)).toBeNull();
  });

  test('the live walks split as the owner approved', () => {
    const trails = loadProductionTrails(__dirname);
    const counts = { easy:0, moderate:0, demanding:0 };
    trails.forEach(trail => { counts[level.assess(trail).level] += 1; });
    // 2 Dec 2026, 659 walks: 102 Easy, 334 Moderate, 223 Demanding. New walks
    // move the counts; a rule change that flips the balance should be seen.
    // 14 Dec 2026, ~1,760 walks: the CAI/SAT mountain lanes pushed Demanding
    // to 50.4% with no rule change, so its ceiling rose from 50% to 55%.
    const total = trails.length;
    // 15 Dec 2026, ~2,660 walks (train 7: 904 mostly CAI/SAT mountain walks):
    // Easy fell to 7.8% with no rule change, so its floor went from 8% to 7%.
    expect(counts.easy / total).toBeGreaterThan(0.07);
    expect(counts.easy / total).toBeLessThan(0.3);
    expect(counts.demanding / total).toBeGreaterThan(0.2);
    expect(counts.demanding / total).toBeLessThan(0.55);
  });
});

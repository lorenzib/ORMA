'use strict';

const { buildProfile, turnaroundSample, withTurnaround, sampleAlong, recomputeCumKm, elevationKey } =
  require('./promote-osm-trails');

/**
 * Lago Moro from Foppolo said its highest point was 2,183 m. The lake is at
 * about 2,235 m. Two faults stacked: the eighty evenly spaced height samples
 * stepped over the turnaround at the lake, and the dozen-point chart the
 * "Highest point" tile is read from then thinned away the highest sample that
 * was left. A there-and-back walk is built to reach its turnaround, so its
 * highest point is the one figure it must not get wrong.
 */

// A straight there-and-back: 1,001 vertices out to the north, the same back.
// The ground rises steadily to the turnaround and falls the same way, so the
// peak is exactly one vertex wide -- between any two of the eighty samples.
const OUT = 1001;
const out = Array.from({ length: OUT }, (_, i) => [46 + i * 0.00004, 9.8]);
const pts = [...out, ...out.slice(0, -1).reverse()];
const cumKm = recomputeCumKm(pts, []);
const PEAK = 2235;
const heightAt = (sample) => {
  // Metres from the start, as the ground rises to the turnaround.
  const i = Math.round((sample.lat - 46) / 0.00004);
  return PEAK - (OUT - 1 - i) * 0.6;
};

describe('a there-and-back line reports the height of its turnaround', () => {
  const samples = sampleAlong(pts, cumKm, 80);

  test('the evenly spaced samples on their own miss the peak (the fault)', () => {
    expect(Math.max(...samples.map(heightAt))).toBeLessThan(PEAK);
  });

  test('the turnaround is the vertex furthest from the start', () => {
    const turn = turnaroundSample(pts, cumKm);
    expect(heightAt(turn)).toBe(PEAK);
    expect(turn.km).toBeCloseTo(cumKm[OUT - 1], 6);
  });

  test('it is slotted into the samples in order, once', () => {
    const turn = turnaroundSample(pts, cumKm);
    const asked = withTurnaround(samples, turn);
    expect(asked).toHaveLength(samples.length + 1);
    const kms = asked.map((sample) => sample.km);
    expect(kms).toEqual([...kms].sort((a, b) => a - b));
    expect(withTurnaround(asked, turn)).toHaveLength(asked.length);
    expect(asked.filter((s) => elevationKey(s) === elevationKey(turn))).toHaveLength(1);
  });

  test('the chart, and so the "Highest point" tile, reaches the peak', () => {
    const asked = withTurnaround(samples, turnaroundSample(pts, cumKm));
    const profile = buildProfile(asked, asked.map(heightAt), cumKm[cumKm.length - 1]);
    expect(Math.max(...profile.map((p) => p.elev))).toBe(PEAK);
    expect(profile.length).toBeLessThanOrEqual(16);
    expect(profile.map((p) => p.km)).toEqual([...profile.map((p) => p.km)].sort((a, b) => a - b));
  });
});

describe('the thinned chart keeps the highest and lowest sample', () => {
  // A peak and a dip that fall between the points every sixth sample keeps.
  const samples = Array.from({ length: 80 }, (_, i) => ({ lat: 46, lng: 9 + i / 1000, km: i / 10 }));
  const heights = samples.map((_, i) => 1500 + (i % 7));
  heights[33] = 2235;
  heights[51] = 1200;

  test('both survive the thinning', () => {
    const profile = buildProfile(samples, heights, 7.9);
    const elevs = profile.map((p) => p.elev);
    expect(Math.max(...elevs)).toBe(2235);
    expect(Math.min(...elevs)).toBe(1200);
    expect(profile[0].km).toBe(0);
    expect(profile[profile.length - 1].km).toBe(7.9);
  });
});

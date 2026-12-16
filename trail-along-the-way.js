(function (global) {
  'use strict';

  // "For your dog, along the way" (owner's Overview option B, 10 Dec 2026):
  // the dog lines in walking order, each tricky stretch with its km, and the
  // same stretches marked on the trail map. Shared by the trail page
  // (trail-blueprint.js, trail.js) and the static page generator.
  //
  // What has a place on the line:
  //  - the steepest stretch, from the elevation profile, when it is 15% or more;
  //  - streets and lanes, from trail.roadStretches (scripts/road-stretches.js);
  //  - the high point, a map mark only.
  // A written line with no place keeps its words and gets no km.

  function phrase(text, vars) {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  const STEEP_PCT = 15;
  // A computed lanes line only when the card says nothing about roads and
  // there is at least this much of them.
  const LANES_MIN_KM = 0.5;
  const RULE_ICONS = ['lead', 'dog-rules'];
  // Street names count too (Bozner Straße, Strada del Sole): the written
  // line then carries the km, rather than a second computed lanes line.
  const ROAD_WORDS = /\b(roads?|streets?|lanes?|traffic|asphalt|tarmac|cars?)\b|stra(?:ß|ss)e\b|\bstrada\b/i;

  const RAD = Math.PI / 180;
  function lineKm(path) {
    const out = [0];
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i];
      const dLat = (b[0] - a[0]) * RAD, dLng = (b[1] - a[1]) * RAD;
      const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.sin(dLng / 2) ** 2;
      out.push(out[i - 1] + 12742 * Math.asin(Math.min(1, Math.sqrt(h))));
    }
    return out;
  }
  const cleanPath = t => (Array.isArray(t && t.path) ? t.path.filter(p => Array.isArray(p) && isFinite(p[0]) && isFinite(p[1])) : []);
  const profileOf = t => (Array.isArray(t && t.elevationProfile) ? t.elevationProfile.filter(p => p && isFinite(p.km) && isFinite(p.elev)) : []);

  // The walk's own km (what the page says the distance is) for a km measured
  // along the drawn line, and back.
  function scales(t) {
    const path = cleanPath(t);
    const along = path.length > 1 ? lineKm(path) : [0];
    const line = along[along.length - 1] || 0;
    const prof = profileOf(t);
    const walk = Number(t && t.distance) || (prof.length ? prof[prof.length - 1].km : 0) || line;
    return { path, along, line, walk, toWalk: km => (line ? km * walk / line : km), toLine: km => (walk ? km * line / walk : km) };
  }

  function steepest(t) {
    const prof = profileOf(t);
    let best = null;
    for (let i = 1; i < prof.length; i++) {
      const run = prof[i].km - prof[i - 1].km;
      if (run < 0.1) continue;
      const grade = (prof[i].elev - prof[i - 1].elev) / (run * 10);
      if (!best || Math.abs(grade) > Math.abs(best.grade)) best = { from: prof[i - 1].km, to: prof[i].km, grade };
    }
    return best && Math.abs(best.grade) >= STEEP_PCT ? { from: best.from, to: best.to, pct: Math.round(Math.abs(best.grade)), up: best.grade > 0 } : null;
  }

  function highPoint(t) {
    const prof = profileOf(t);
    if (prof.length < 3) return null;
    const top = prof.reduce((a, b) => (b.elev > a.elev ? b : a));
    const total = prof[prof.length - 1].km;
    return top.km > 0.2 && total - top.km > 0.2 ? { km: top.km, elev: Math.round(top.elev) } : null;
  }

  // Streets and lanes in the walk's own km.
  function roads(t) {
    const s = scales(t);
    return (Array.isArray(t && t.roadStretches) ? t.roadStretches : [])
      .filter(r => r && isFinite(r.from) && isFinite(r.to) && r.to > r.from)
      .map(r => ({ from: s.toWalk(r.from), to: s.toWalk(r.to) }));
  }

  const round1 = n => Math.round(n * 10) / 10;
  function kmWords(ranges, num) {
    const f = num || (n => String(round1(n)));
    return ranges.slice(0, 3).map(r => (round1(r.from) === round1(r.to) ? f(round1(r.from)) : `${f(round1(r.from))}–${f(round1(r.to))}`)).join(', ');
  }
  // The tag on a one-line row (owner's compact layout A, 15 Dec 2026): the
  // first stretch, and how many more ("km 0–0.4 +2"); the map shows them all.
  function kmShort(ranges, num) {
    const first = kmWords((ranges || []).slice(0, 1), num);
    const more = (ranges || []).length - 1;
    return more > 0 ? `${first} +${more}` : first;
  }

  // The Overview list: rule first, then what has a place in walking order,
  // then what to act on anywhere, then notes. `dogRows` are the About card's
  // dog rows ({ icon, title, text, care }).
  // `opts.words` translates a written line, `opts.num` writes a number and
  // `opts.phrase` fixed wording (the static page passes its own).
  function lines(t, dogRows, opts) {
    const o = opts || {};
    const say = o.words || (s => s);
    const f = o.num || (n => n);
    const tx = o.phrase || phrase;
    const rows = (dogRows || []).map((row, i) => ({ icon: row.icon, title: say(row.title), text: say(row.text), care: !!row.care, i, written: true }));
    const roadRanges = roads(t);
    const roadKm = roadRanges.reduce((sum, r) => sum + r.to - r.from, 0);
    const roadRow = rows.find(r => !RULE_ICONS.includes(r.icon) && ROAD_WORDS.test(`${(dogRows[r.i] || {}).title} ${(dogRows[r.i] || {}).text}`));
    if (roadRow && roadRanges.length) roadRow.ranges = roadRanges;
    const steep = steepest(t);
    if (steep) {
      rows.push({
        icon: 'steepness', care: true, kind: 'steep',
        title: tx('Steep stretch'),
        text: steep.up ? tx('Climbing about {pct}% at its steepest.', { pct: steep.pct }) : tx('Going down about {pct}% at its steepest.', { pct: steep.pct }),
        ranges: [{ from: steep.from, to: steep.to }], i: 1000,
      });
    }
    if (!roadRow && roadKm >= LANES_MIN_KM) {
      rows.push({
        icon: 'dog', care: true, kind: 'road',
        title: tx('Lanes and streets'),
        text: tx('About {km} km where cars may pass: keep your dog close.', { km: f(round1(roadKm)) }),
        ranges: roadRanges, i: 1001,
      });
    }
    const rank = r => (RULE_ICONS.includes(r.icon) ? 0 : r.ranges ? 1 : r.care ? 2 : 3);
    return rows.sort((a, b) => rank(a) - rank(b) || (a.ranges && b.ranges ? a.ranges[0].from - b.ranges[0].from : 0) || a.i - b.i)
      .map(r => (r.ranges && !r.kind ? { ...r, kind: 'road' } : r));
  }

  // Line pieces ([lat, lng] lists) for walk-km ranges, for the map.
  function pieces(t, ranges) {
    const s = scales(t);
    if (s.path.length < 2) return [];
    return ranges.map(r => {
      const a = s.toLine(r.from), b = s.toLine(r.to);
      const out = [];
      for (let i = 0; i < s.path.length; i++) if (s.along[i] >= a && s.along[i] <= b) out.push(s.path[i]);
      if (out.length < 2) {
        const near = km => s.path[s.along.findIndex(v => v >= km)] || s.path[s.path.length - 1];
        return [near(a), near(b)];
      }
      return out;
    }).filter(p => p.length > 1);
  }
  function pointAt(t, km) {
    const s = scales(t);
    if (!s.path.length) return null;
    const want = s.toLine(km);
    const i = s.along.findIndex(v => v >= want);
    return s.path[i < 0 ? s.path.length - 1 : i];
  }

  // Everything the map marks: lines to draw and labelled points.
  function marks(t, num) {
    const tx = phrase;
    const f = num || (n => String(n));
    const out = { steep: [], roads: [], points: [] };
    const steep = steepest(t);
    if (steep) {
      out.steep = pieces(t, [steep]);
      const mid = pointAt(t, (steep.from + steep.to) / 2);
      if (mid) out.points.push({ kind: 'steep', at: mid, label: tx('Steepest stretch · {pct}%', { pct: steep.pct }) });
    }
    const roadRanges = roads(t);
    out.roads = pieces(t, roadRanges);
    if (roadRanges.length) {
      const longest = roadRanges.reduce((a, b) => (b.to - b.from > a.to - a.from ? b : a));
      if (longest.to - longest.from >= 0.3) {
        const mid = pointAt(t, (longest.from + longest.to) / 2);
        // km: every stretch on lanes and streets together, from the line
        // itself; the phone map's list shows it beside the name.
        const km = round1(roadRanges.reduce((sum, r) => sum + r.to - r.from, 0));
        if (mid) out.points.push({ kind: 'road', at: mid, label: tx('Lanes and streets'), km });
      }
    }
    // A high point at the top of the steep stretch would sit on its label:
    // the steep stretch says enough there.
    const top = highPoint(t);
    if (top && !(steep && top.km >= steep.from - 0.3 && top.km <= steep.to + 0.6)) {
      const at = pointAt(t, top.km);
      if (at) out.points.push({ kind: 'top', at, label: tx('Highest point · {m} m', { m: f(top.elev) }) });
    }
    return out;
  }

  const api = { STEEP_PCT, LANES_MIN_KM, steepest, highPoint, roads, lines, kmWords, kmShort, pieces, pointAt, marks };
  global.ORMAAlongTheWay = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

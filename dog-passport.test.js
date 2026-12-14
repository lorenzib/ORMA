const fs = require('fs');
const path = require('path');
const passport = require('./dog-passport.js');
const store = require('./journal-store.js');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

const TRAILS = [
  { id: 'carezza', name: 'Lago di Carezza Loop', valley: 'Val di Fassa', elevation: 120, rifugi: [],
    path: [[46.41, 11.57], [46.412, 11.575], [46.409, 11.578], [46.41, 11.57]] },
  { id: 'fuciade', name: 'Rifugio Fuciade', valley: 'Val di Fassa', elevation: 300, rifugi: [{ name: 'Fuciade' }],
    path: [[46.4, 11.8], [46.41, 11.82]], distance: 7.5 },
  { id: 'seceda', name: 'Seceda ridge', valley: 'Val Gardena', elevation: 500, rifugi: [], path: [] },
  { id: 'other', name: 'Somewhere', valley: 'Val di Fassa', elevation: 10, rifugi: [], distance: 3.2 },
];

function walk(id, trailId, date, extra){
  return Object.assign({ id, trailId, trail: trailId, date, dist: '4.0', proof: 'gps' }, extra);
}

describe('SOCIAL-05 dog passport', () => {
  test('only walks the GPS proved earn a stamp', () => {
    const p = passport.buildPassport([
      walk('a', 'carezza', '2026-10-12'),
      walk('b', 'seceda', '2026-10-13', { proof: undefined }),
      walk('c', 'fuciade', '2026-10-14', { proof: 'checkin' }),
      { id: 'd', trail: 'Logged by hand', date: '2026-10-15', dist: '9' },
    ], TRAILS);
    expect(p.stamps.map(s => s.trailId)).toEqual(['carezza']);
    expect(p.totals).toEqual({ walks: 1, stamps: 1, valleys: 1, km: 4, climb: 120 });
  });

  test('walking a trail again adds to its stamp instead of a new one', () => {
    const p = passport.buildPassport([
      walk('b', 'carezza', '2026-11-01'),
      walk('a', 'carezza', '2026-10-12'),
      walk('c', 'fuciade', '2026-10-20'),
    ], TRAILS);
    expect(p.stamps).toHaveLength(2);
    expect(p.stamps[0].dates).toEqual(['2026-10-12', '2026-11-01']);
    expect(p.totals.walks).toBe(3);
    expect(p.totals.climb).toBe(540);
  });

  test('valley visas count against the whole catalogue, in the order the dog entered them', () => {
    const p = passport.buildPassport([walk('b', 'seceda', '2026-10-13'), walk('a', 'carezza', '2026-10-12')], TRAILS);
    expect(p.valleys.map(v => [v.name, v.done, v.total, v.firstDate])).toEqual([
      ['Val di Fassa', 1, 3, '2026-10-12'],
      ['Val Gardena', 1, 1, '2026-10-13'],
    ]);
    expect(p.since).toBe('2026-10-12');
  });

  test('a valley lists what is walked first, then the rest shortest first', () => {
    const p = passport.buildPassport([walk('a', 'carezza', '2026-10-12')], TRAILS);
    const fassa = p.valleys.find(v => v.name === 'Val di Fassa');
    expect(fassa.trails.map(tr => [tr.id, tr.walked])).toEqual([
      ['carezza', true], ['other', false], ['fuciade', false],
    ]);
    expect(fassa.trails[0].lastDate).toBe('2026-10-12');
  });

  test('milestones: first walk, a lake, a hut, then badge ladders that always show the next one', () => {
    const p = passport.buildPassport([walk('a', 'carezza', '2026-10-12'), walk('b', 'fuciade', '2026-10-13')], TRAILS);
    const byId = Object.fromEntries(p.milestones.map(m => [m.id, m]));
    expect(byId.first.done).toBe(true);
    expect(byId.lakes).toMatchObject({ have: 1, done: true });
    expect(byId.huts).toMatchObject({ have: 1, done: true });
    expect(byId.walks).toMatchObject({ have: 2, target: 5, done: false });
    expect(byId.km).toMatchObject({ have: 8, target: 10, done: false });
    expect(byId.valleys).toMatchObject({ have: 1, target: 2, done: false });
    // Six walks: the 5-walk badge is earned and the 10-walk one is next.
    const six = passport.buildPassport(['a', 'b', 'c', 'd', 'e', 'f'].map((id, i) => walk(id, 'carezza', '2026-10-1' + i)), TRAILS);
    const walks = six.milestones.filter(m => m.id === 'walks');
    expect(walks.map(m => [m.target, m.done])).toEqual([[5, true], [10, false]]);
    const kms = six.milestones.filter(m => m.id === 'km');
    expect(kms.map(m => [m.target, m.done])).toEqual([[10, true], [25, false]]);
  });

  test('a valley visa levels up with trails walked, not by finishing the valley', () => {
    const lv = passport.valleyLevel;
    // A big valley: 1, 3, 5, 10, 20 trails.
    expect(lv(0, 64)).toMatchObject({ level: 0, id: null, next: { id: 'visitor', left: 1 } });
    expect(lv(1, 64)).toMatchObject({ level: 1, id: 'visitor', from: 1, next: { id: 'explorer', need: 3, left: 2 } });
    expect(lv(4, 64)).toMatchObject({ level: 2, id: 'explorer', next: { id: 'regular', left: 1 } });
    expect(lv(12, 64)).toMatchObject({ level: 4, id: 'local', next: { id: 'legend', need: 20, left: 8 } });
    expect(lv(20, 64)).toMatchObject({ level: 5, id: 'legend', next: null });
    // A small valley keeps every level in reach: four trails make a legend.
    expect(lv(3, 4)).toMatchObject({ level: 2, id: 'explorer', next: { id: 'regular', need: 4, left: 1 } });
    expect(lv(4, 4)).toMatchObject({ level: 5, id: 'legend', next: null });
    expect(lv(1, 1)).toMatchObject({ level: 5, id: 'legend' });
    const p = passport.buildPassport([walk('a', 'carezza', '2026-10-12')], TRAILS);
    expect(p.valleys[0].level).toMatchObject({ level: 1, id: 'visitor', next: { id: 'explorer', need: 3, left: 2 } });
    expect(passport.stars(p.valleys[0].level)).toBe('★☆☆☆☆');
  });

  test('a visa first stamped in the last two weeks is new', () => {
    const v = { firstDate: '2026-11-01' };
    expect(passport.isNewVisa(v, Date.parse('2026-11-10'))).toBe(true);
    expect(passport.isNewVisa(v, Date.parse('2026-11-20'))).toBe(false);
    expect(passport.isNewVisa(v, undefined)).toBe(false);
    expect(passport.isNewVisa({ firstDate: 'nonsense' }, Date.parse('2026-11-10'))).toBe(false);
  });

  test('a walk on a trail no longer in the catalogue still stamps, by name', () => {
    const p = passport.buildPassport([walk('a', 'gone', '2026-10-12', { trail: 'Lac Vert', region: 'Aravis' })], TRAILS);
    expect(p.stamps[0]).toMatchObject({ name: 'Lac Vert', valley: 'Aravis', lake: true, path: [] });
    expect(p.valleys).toEqual([]);
  });

  test('lakes are read from the trail name in Italian, French and German', () => {
    ['Lago di Braies', 'Laghi di Fusine', 'Lac Blanc', 'Lacs du Chardonnet', 'Pragser Wildsee', 'Rundweg Montiggler Seen']
      .forEach(name => expect(passport.isLake({ name })).toBe(true));
    ['Seeweg circuit', 'Seceda ridge', 'Col Raiser'].forEach(name => expect(passport.isLake({ name })).toBe(false));
  });

  test('the stamp outline keeps the route inside its box', () => {
    const d = passport.outlinePath(TRAILS[0].path, 44);
    expect(d.startsWith('M')).toBe(true);
    const nums = d.match(/-?\d+(\.\d+)?/g).map(Number);
    nums.forEach(n => { expect(n).toBeGreaterThanOrEqual(0); expect(n).toBeLessThanOrEqual(44); });
    expect(passport.outlinePath([], 44)).toBe('');
    const long = Array.from({ length: 500 }, (_, i) => [46 + i / 1000, 11 + Math.sin(i / 20) / 100]);
    expect(passport.outlinePath(long, 44).split('L').length).toBeLessThanOrEqual(62);
  });

  test('the passport renders names safely and says how to earn a stamp', () => {
    const t = (key, vars) => key + (vars ? JSON.stringify(vars) : '');
    const empty = passport.renderPassport(passport.buildPassport([], TRAILS), { t, dogName: 'Bruno' });
    expect(empty).toContain('journal.passport.titleFor{&quot;name&quot;:&quot;Bruno&quot;}');
    expect(empty).not.toContain('jp-sum');
    expect(empty).toContain('journal.passport.empty');
    // "Record a walk to leave a pawprint" opens Record, not the Trails list.
    expect(empty).toContain('href="walk.html"');
    const html = passport.renderPassport(passport.buildPassport([
      walk('a', 'gone', '2026-10-12', { trail: '<img src=x onerror=alert(1)>' }),
    ], TRAILS), { t });
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;img');
    expect(html).not.toContain('journal.passport.empty');
    const order = passport.renderPassport(passport.buildPassport([
      walk('a', 'carezza', '2026-10-01'), walk('b', 'fuciade', '2026-10-05'), walk('c', 'carezza', '2026-10-09'),
    ], TRAILS), { t });
    expect(order.indexOf('Lago di Carezza')).toBeLessThan(order.indexOf('Rifugio Fuciade'));
    expect(order).toContain('journal.passport.toGo{&quot;n&quot;:&quot;13&quot;}');
    expect(order).toContain('journal.passport.mile.km{&quot;n&quot;:&quot;25&quot;}');
  });
});

describe('SOCIAL-05 passport front page and valley list', () => {
  const t = (key, vars) => key + (vars ? JSON.stringify(vars) : '');
  const many = Array.from({ length: 14 }, (_, i) => ({
    id: 'g' + i, name: 'Gardena walk ' + i, valley: 'Val Gardena', distance: 14 - i, path: [],
  }));

  test('the ID page shows the dog, its breed and its first stamp, and only a real image as the photo', () => {
    const p = passport.buildPassport([walk('a', 'carezza', '2026-10-12')], TRAILS);
    const html = passport.renderPassport(p, { t, dogName: 'Luna', dogBreed: 'Border collie', dogPhoto: 'data:image/jpeg;base64,AAAA' });
    expect(html).toContain('class="jp-id"');
    expect(html).toContain('<img class="jp-photo" src="data:image/jpeg;base64,AAAA"');
    expect(html).toContain('<dd>Border collie</dd>');
    expect(html).toContain('journal.passport.idSince');
    const evil = passport.renderPassport(p, { t, dogName: 'Luna', dogPhoto: 'javascript:alert(1)' });
    expect(evil).not.toContain('<img');
    expect(evil).toContain('jp-photo-empty');
    expect(evil).not.toContain('journal.passport.idBreed');
  });

  test('visas are buttons, closed until one is opened', () => {
    const p = passport.buildPassport([walk('a', 'carezza', '2026-10-12')], TRAILS);
    const closed = passport.renderPassport(p, { t });
    expect(closed).toContain('data-valley="Val di Fassa" aria-expanded="false"');
    expect(closed).not.toContain('jp-valley"');
    const open = passport.renderPassport(p, { t, openValley: 'Val di Fassa' });
    expect(open).toContain('aria-expanded="true"');
    expect(open).toContain('class="jp-slot is-walked"');
    expect(open.match(/class="jp-slot"/g)).toHaveLength(2);
  });

  test('a visa shows its level as stars and a name, never a count of the whole valley', () => {
    const p = passport.buildPassport([walk('a', 'carezza', '2026-10-12')], TRAILS);
    const html = passport.renderPassport(p, { t, openValley: 'Val di Fassa' });
    expect(html).toContain('<span class="jp-stars" aria-hidden="true">★☆☆☆☆</span> journal.passport.level.visitor');
    expect(html).toContain('journal.passport.nextLevel{&quot;n&quot;:&quot;2&quot;,&quot;level&quot;:&quot;journal.passport.level.explorer&quot;}');
    expect(html).toContain('journal.passport.whereNext');
    expect(html).not.toMatch(/journal\.passport\.of\b|leftTip/);
    const top = passport.buildPassport([walk('a', 'carezza', '2026-10-12'), walk('b', 'fuciade', '2026-10-13'), walk('c', 'other', '2026-10-14')], TRAILS);
    expect(passport.renderPassport(top, { t, openValley: 'Val di Fassa' }))
      .toContain('journal.passport.topLevel{&quot;valley&quot;:&quot;Val di Fassa&quot;}');
  });

  test('a new visa wears a badge, and an open valley offers its visa as a picture', () => {
    const p = passport.buildPassport([walk('a', 'carezza', '2026-11-08'), walk('b', 'seceda', '2026-10-01')], TRAILS);
    const now = Date.parse('2026-11-10T12:00:00Z');
    const html = passport.renderPassport(p, { t, now, canShare: true, openValley: 'Val di Fassa' });
    expect(html.match(/jp-visa-new/g)).toHaveLength(1);
    expect(html).toContain('class="jp-visa jp-ink1 is-open is-new" data-valley="Val di Fassa"');
    expect(html).toContain('<button type="button" class="jp-visa-share" data-valley="Val di Fassa">journal.passport.shareNewVisa</button>');
    const old = passport.renderPassport(p, { t, now, canShare: true, openValley: 'Val Gardena' });
    expect(old).toContain('journal.passport.shareVisa</button>');
    expect(passport.renderPassport(p, { t, now, openValley: 'Val di Fassa' })).not.toContain('jp-visa-share');
  });

  test('a big valley shows eight blanks and folds the rest away', () => {
    const p = passport.buildPassport([walk('a', 'g0', '2026-10-12')], many);
    const html = passport.renderPassport(p, { t, openValley: 'Val Gardena' });
    expect(html).toContain('journal.passport.showRest{&quot;n&quot;:&quot;5&quot;}');
    expect(html.match(/class="jp-slot"/g)).toHaveLength(13);
    expect(html.indexOf('Gardena walk 13')).toBeLessThan(html.indexOf('Gardena walk 1<'));
    const done = passport.buildPassport(many.map((tr, i) => walk('w' + i, tr.id, '2026-10-' + String(10 + i))), many);
    expect(passport.renderPassport(done, { t, openValley: 'Val Gardena' })).toContain('journal.passport.allDone');
  });

  test('the journal opens a valley when its visa is tapped', () => {
    const page = read('journal.html');
    expect(page).toContain("ev.target.closest('.jp-visa')");
    expect(page).toContain('noteMoments(state.entries.filter(function(e){ return e !== justSaved; }));');
    expect(page).toContain('noteMoments(previousEntries);');
    expect(page).toContain("ev.target.closest('.jp-moment-share')");
    expect(page).toMatch(/function closeAfter\(\)\{[\s\S]*?revealMoment\(\);\n  \}/);
    expect(page).toContain('openValley: passportValley,');
    expect(page).toContain('dogBreed = p.breed');
  });
});

describe('pawprint moments: what a walk just earned', () => {
  const t = (key, vars) => key + (vars ? JSON.stringify(vars) : '');
  const build = list => passport.buildPassport(list, TRAILS);
  const one = [walk('a', 'carezza', '2026-10-12')];

  test('a first walk in a valley is a new territory, with the badges it earned', () => {
    const moments = passport.passportMoments(build([]), build(one));
    expect(moments[0]).toMatchObject({ kind: 'territory', valley: 'Val di Fassa', level: { id: 'visitor' } });
    expect(moments.filter(m => m.kind === 'badge').map(m => m.id)).toEqual(['first', 'lakes']);
  });

  test('a third trail in the same valley is a level up; walking one again earns nothing', () => {
    const two = one.concat(walk('b', 'fuciade', '2026-10-13'));
    const three = two.concat(walk('c', 'other', '2026-10-14'));
    const up = passport.passportMoments(build(two), build(three));
    expect(up[0]).toMatchObject({ kind: 'level', valley: 'Val di Fassa' });
    expect(up[0].level.level).toBeGreaterThan(build(two).valleys[0].level.level);
    const again = three.concat(walk('d', 'carezza', '2026-10-20'));
    expect(passport.passportMoments(build(three), build(again))).toEqual([]);
  });

  test('a walk with no GPS proof earns no moment', () => {
    expect(passport.passportMoments(build(one), build(one.concat(walk('x', 'seceda', '2026-10-15', { proof: undefined }))))).toEqual([]);
  });

  test('the card shows the biggest news, the rest in one line, and a share button', () => {
    const moments = passport.passportMoments(build([]), build(one));
    const html = passport.renderPassport(build(one), { t, moments, canShare: true });
    expect(html).toContain('class="jp-moment jp-moment-territory"');
    expect(html).toContain('journal.passport.moment.territory');
    expect(html).toContain('<strong class="jp-moment-title">Val di Fassa</strong>');
    expect(html).toContain('journal.passport.moment.also{&quot;list&quot;:&quot;✓ journal.passport.mile.first');
    expect(html).toContain('data-valley="Val di Fassa" data-moment="territory"');
    expect(html.indexOf('jp-moment')).toBeLessThan(html.indexOf('jp-visas'));
    expect(passport.renderPassport(build(one), { t })).not.toContain('jp-moment');
    const badgeOnly = [{ kind: 'badge', id: 'walks', target: 5, have: 5 }];
    const badge = passport.renderPassport(build(one), { t, moments: badgeOnly, canShare: true });
    expect(badge).toContain('journal.passport.mile.walks{&quot;n&quot;:&quot;5&quot;}');
    expect(badge).toContain('<button type="button" class="jp-moment-share" data-moment="badge">');
  });
});

describe('SOCIAL-05 the proof reaches the journal', () => {
  test('hike mode marks a GPS-proven walk, and only that one', () => {
    const hike = read('hike-mode.js');
    expect(hike).toContain("...(proof && proof.proof === 'gps' ? { proof: 'gps' } : {}),");
  });

  test('the journal keeps the mark when it syncs to the account', () => {
    const entry = { id: 'w1', date: '2026-10-12', trail: 'Carezza', trailId: 'carezza', proof: 'gps' };
    const remote = store.toRemote(entry, { now: 1 });
    expect(remote.proof).toBe('gps');
    expect(store.fromRemote(remote).proof).toBe('gps');
    expect('proof' in store.toRemote({ id: 'w2', proof: 'claimed' }, { now: 1 })).toBe(false);
    expect(store.fromRemote(store.toRemote({ id: 'w3' }, { now: 1 })).proof).toBeNull();
  });

  test('the journal page loads the passport and draws it with the walks', () => {
    const page = read('journal.html');
    expect(page).toContain('<section class="jp" id="jnPassport"');
    expect(page.indexOf('dog-passport.js')).toBeGreaterThan(-1);
    expect(page).toContain('function renderAll(){ renderStats(); renderPassport(); renderTimeline(); }');
  });

  test('every passport label exists in English and Italian', () => {
    const i18n = read('i18n.js');
    const keys = new Set([...read('dog-passport.js').matchAll(/'(journal\.passport\.[\w.]+)'/g)].map(m => m[1]));
    keys.delete('journal.passport.mile.');
    keys.delete('journal.passport.level.');
    keys.delete('journal.passport.moment.');
    ['territory', 'level', 'badge'].forEach(kind => keys.add('journal.passport.moment.' + kind));
    ['first', 'walks', 'km', 'valleys'].forEach(id => keys.add('journal.passport.mile.' + id));
    passport.VALLEY_LEVELS.forEach(l => keys.add('journal.passport.level.' + l.id));
    expect(keys.size).toBeGreaterThan(15);
    keys.forEach(key => expect(i18n.split(`'${key}':`).length - 1).toBe(2));
  });
});

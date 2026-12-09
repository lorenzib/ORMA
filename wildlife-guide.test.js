const fs = require('fs');
const path = require('path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('Wildlife guide (owner 9 Dec: season first, important rules visible)', () => {
  for (const [file, quick] of [['guides/wildlife-on-the-trail.html', 'In 20 seconds'], ['it/guides/wildlife-on-the-trail.html', 'In 20 secondi']]) {
    test(`${file}: three season cards cover every month once, then bear and law cards`, () => {
      document.documentElement.innerHTML = read(file);
      const seasons = [...document.querySelectorAll('.wl-season')];
      expect(seasons).toHaveLength(3);
      const months = seasons.flatMap(card => card.dataset.months.split(',').map(Number)).sort((a, b) => a - b);
      expect(months).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      expect(document.querySelectorAll('.wl-badge--most')).toHaveLength(1);
      expect(document.querySelector('#season-spring .wl-badge--most')).not.toBeNull();
      expect(document.querySelector('#wildlifeBearTitle').closest('.wl-card').classList.contains('wl-card--warm')).toBe(true);
      expect(document.querySelector('#wildlifeLawTitle')).not.toBeNull();
      expect(document.querySelector('#guideQuickTitle').textContent).toBe(quick);
      expect(document.querySelectorAll('.guide-quick li')).toHaveLength(3);
      expect(document.querySelector('.wl-sign img').getAttribute('src')).toContain('wildlife-hunters-lead-sign-v1.jpg');
      expect(document.querySelector('.scan-alert')).toBeNull();
    });
  }

  test('marks the season of today as Now', () => {
    const html = read('guides/wildlife-on-the-trail.html');
    const script = html.match(/<script>(\(function\(\)\{var m=new Date[\s\S]*?)<\/script>/)[1];
    document.documentElement.innerHTML = html;
    const RealDate = Date;
    global.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [2026, 4, 15])); } };
    try { new Function(script)(); } finally { global.Date = RealDate; }
    expect(document.querySelector('#season-spring').classList.contains('is-now')).toBe(true);
    expect(document.querySelector('#season-spring .wl-badge--now').hidden).toBe(false);
    expect(document.querySelector('#season-winter').classList.contains('is-now')).toBe(false);
  });
});

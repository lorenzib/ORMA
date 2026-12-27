const fs = require('fs');
const path = require('path');

// Trail page layout D (owner's pick, 4 Dec 2026): map on top with the photo
// as a tile, rating under the title, four cards switched by a menu.
// Option A (5 Dec 2026): one quiet line under the title, short description,
// short dog points.
const html = fs.readFileSync(path.join(__dirname, 'trail.html'), 'utf8');
const script = fs.readFileSync(path.join(__dirname, 'trail-layout.js'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, 'trail-layout.css'), 'utf8');

function load({ app = false, phone = false } = {}) {
  document.documentElement.className = app ? 'orma-app' : '';
  // Parse the page and drop its scripts as elements, then show its body.
  const parsed = new DOMParser().parseFromString(html, 'text/html');
  parsed.querySelectorAll('script').forEach(el => el.remove());
  document.body.innerHTML = parsed.body.innerHTML;
  window.matchMedia = query => ({ matches: phone && /max-width:980px/.test(query), addEventListener() {} });
  window.ORMATrailCards = undefined;
  // eslint-disable-next-line no-new-func
  new Function(script)();
}

const selectedTab = () => document.querySelector('.tl-tabs [aria-selected="true"]').dataset.tab;

describe('trail page layout D', () => {
  test('the page loads the layout right after i18n, before the page scripts', () => {
    const i18n = html.indexOf('src="i18n.js');
    const layout = html.indexOf('src="trail-layout.js');
    expect(layout).toBeGreaterThan(i18n);
    expect(layout).toBeLessThan(html.indexOf('src="trail-app.bundle.js'));
    expect(html).toContain('href="trail-layout.css');
  });

  test('the map opens the page, with the photo tile on it', () => {
    load();
    const page = document.querySelector('.td2');
    expect(page.firstElementChild.className).toBe('tl-mapband');
    expect(page.firstElementChild.querySelector('#trailMapBox')).not.toBeNull();
    expect(document.querySelector('#trailMapBox .tl-phototile')).not.toBeNull();
  });

  test('the rating, the summary, then out of season, sit right under the title, then the quiet line (owner, 10 Dec)', () => {
    load();
    const rating = document.querySelector('.td2-title-row').nextElementSibling;
    expect(rating.id).toBe('heroRating');
    const gloss = rating.nextElementSibling;
    expect(gloss.id).toBe('trailNameGloss');
    expect(gloss.nextElementSibling.className).toBe('tl-more');
    expect(gloss.nextElementSibling.nextElementSibling.id).toBe('tdSeasonStrip');
    expect(gloss.nextElementSibling.nextElementSibling.nextElementSibling.classList.contains('td2-tags')).toBe(true);
    expect(css).toContain('html.tl-d .td2 .td2-hero .td2-tags{order:3;');
    expect(css).toContain('html.tl-d .td2 .td2-hero .td2-tags>[hidden]{display:none;}');
  });

  test('one quiet line under the summary holds Verified and season; the rating sits by the title', () => {
    load();
    const line = document.querySelector('.td2-hero .td2-tags');
    expect(line.querySelector('#heroRating')).toBeNull();
    expect(css).toContain('html.tl-d .td2 .td2-hero #heroRating{order:1;');
    expect(css).toContain('html.tl-d .td2 .td2-hero #heroRating.is-empty{display:none;}');
    expect(line.querySelector('#verifiedSeal')).not.toBeNull();
    expect(line.querySelector('#tdRiskLine')).not.toBeNull();
    expect(css).toContain('html.tl-d .td2 .td2-hero .td2-tags .dp-badge,');
    expect(css).toContain('html.tl-d .td2 .td2-hero .td2-tags #tdRiskLine:not([hidden]){display:inline-flex;}');
  });

  test('the description runs full width, two lines on a phone, with More', () => {
    load();
    const gloss = document.getElementById('trailNameGloss');
    const more = gloss.nextElementSibling;
    expect(more.className).toBe('tl-more');
    expect(css).toContain('html.tl-d .td2 .td2-hero .trail-name-gloss{max-width:none;margin-top:4px;font-size:16px;line-height:1.4;color:#46564A;}');
    expect(css).toMatch(/max-width:980px[\s\S]*trail-name-gloss:not\(\[hidden\]\):not\(\.tl-open\)\{display:-webkit-box;-webkit-line-clamp:2/);
    more.hidden = false;
    more.click();
    expect(gloss.classList.contains('tl-open')).toBe(true);
    expect(more.getAttribute('aria-expanded')).toBe('true');
    expect(more.textContent).toBe('Less');
  });

  test('on a wide screen the title has no second Save', () => {
    expect(css).toMatch(/min-width:981px[\s\S]*\.td2-title-row #detailSaveBtn\{display:none;\}/);
  });

  test('dog points show a short lead; an arrow only where there is more to read', () => {
    load();
    const rows = document.getElementById('dogSafetyRows') || document.getElementById('td2SafetyCard');
    rows.insertAdjacentHTML('beforeend',
      '<div class="safety-row" id="tRowLong"><span class="safety-row-copy"><b>Ground</b><small>Woodland and ridge paths and old forest tracks. Check paws at breaks. Just past the summit a short traverse below the west sub-summit is slightly exposed: keep your dog close.</small><a class="safety-row-guide" href="guides/paw-protection.html">Paws</a></span></div>' +
      '<div class="safety-row" id="tRowShort"><span class="safety-row-copy"><b>Cold day</b><small>Up to 3 °C today.</small><a class="safety-row-guide" href="guides/heat-overheating.html">Heat</a></span></div>' +
      '<div class="safety-row" id="tRowWater"><span class="safety-row-copy"><b>Water</b><small>Carry about 0.5 l per 10 kg of dog.</small></span></div>');
    return Promise.resolve().then(() => {
      const long = document.getElementById('tRowLong');
      expect(long.classList.contains('tl-fold')).toBe(true);
      expect(long.querySelector('small').firstChild.textContent).toBe('Woodland and ridge paths and old forest tracks. Check paws at breaks.');
      expect(long.querySelector('.tl-rest').textContent).toContain('Just past the summit');
      expect(document.getElementById('tRowShort').classList.contains('tl-fold')).toBe(false);
      expect(document.getElementById('tRowWater').querySelector('small').textContent).toBe('Carry about 0.5 l per 10 kg of dog.');
      long.querySelector('b').click();
      expect(long.classList.contains('tl-open')).toBe(true);
      expect(long.querySelector('.tl-fold-btn').getAttribute('aria-expanded')).toBe('true');
      expect(css).toContain('#td2SafetyCard .safety-row.tl-fold:not(.tl-open) .safety-row-guide{display:none;}');
    });
  });

  test('four cards in order, each holding its sections', () => {
    load();
    const tabs = [...document.querySelectorAll('.tl-tabs [role=tab]')].map(b => b.dataset.tab);
    expect(tabs).toEqual(['dog', 'route', 'when', 'rev']);
    const inPanel = (id, panel) => expect(document.getElementById(id).closest('.tl-panel').id).toBe('tlPanel-' + panel);
    inPanel('td2SafetyCard', 'dog');
    inPanel('td2AboutCard', 'route');
    inPanel('tdElevationPanel', 'route');
    inPanel('td2WhenCard', 'when');
    inPanel('mobileWeatherSlot', 'when');
    inPanel('td2ReviewsCard', 'rev');
    inPanel('td2PhotosCard', 'rev');
    inPanel('td2Hazards', 'rev');
    expect(document.getElementById('nearbyWalks').previousElementSibling.className).toBe('tl-cards');
  });

  test('only one card shows; the menu switches it and arrow keys move along', () => {
    load();
    const visible = () => [...document.querySelectorAll('.tl-panel')].filter(p => !p.hidden).map(p => p.id);
    expect(visible()).toEqual(['tlPanel-dog']);
    document.getElementById('tlTab-when').click();
    expect(visible()).toEqual(['tlPanel-when']);
    expect(selectedTab()).toBe('when');
    document.getElementById('tlTab-when').focus();
    document.querySelector('.tl-tabs').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(selectedTab()).toBe('rev');
  });

  test('links into a card open it: the rating opens Reviews, the score link opens Your dog', () => {
    load({ phone: true });
    document.getElementById('heroRating').click();
    expect(selectedTab()).toBe('rev');
    const link = document.createElement('a');
    link.href = '#recommendationDecision';
    document.body.appendChild(link);
    link.click();
    expect(selectedTab()).toBe('dog');
  });

  // Owner, 17 Dec 2026: the score first, as in the app.
  test('on a phone the score card opens Your dog, before the description', () => {
    load({ phone: true });
    const dog = document.getElementById('tlPanel-dog');
    expect(dog.firstElementChild.classList.contains('td2-plan-stack')).toBe(true);
  });

  test('on a wide screen the score card stays in the side column', () => {
    load();
    expect(document.querySelector('.td2-plan-stack').closest('.td2-sidebar-column')).not.toBeNull();
  });

  // Audit of 20 Dec 2026: the app takes the four cards and nothing else.
  test('the app keeps its own top of the page and takes the four cards', () => {
    load({ app: true });
    expect(document.querySelector('.tl-mapband')).toBeNull();
    expect(document.querySelector('.tl-phototile')).toBeNull();
    expect(document.documentElement.classList.contains('tl-d')).toBe(false);
    expect(document.documentElement.classList.contains('tl-app')).toBe(true);
    expect(document.querySelectorAll('.tl-tabs [role=tab]')).toHaveLength(4);
    expect(document.querySelectorAll('.tl-panel:not([hidden])')).toHaveLength(1);
  });

  test('the old jump menu, photo hero and duplicate reason list are hidden', () => {
    expect(css).toMatch(/html\.tl-d #tpSecMenu\{display:none !important;\}/);
    expect(css).toContain('html.tl-d .td2-hero-media');
    expect(css).toContain('html.tl-d #tpReasons');
  });
});

describe('walks nearby are the nearest ones', () => {
  test('the fallback grid sorts by distance, not by the order of the region list', () => {
    const source = fs.readFileSync(path.join(__dirname, 'trail-blueprint.js'), 'utf8');
    const fn = source.slice(source.indexOf('function nearby()'), source.indexOf('if (!picks.length) return;'));
    expect(fn).toContain('byDistance(pool.filter(o => o.valley && o.valley === t.valley))');
    expect(fn).toContain('byDistance(pool.filter(o => o.region === t.region && o.valley !== t.valley))');
  });
});

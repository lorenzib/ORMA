const fs = require('fs');
const path = require('path');

// Trail page layout D (owner's pick, 4 Dec 2026): map on top with the photo
// as a tile, rating under the title, four cards switched by a menu.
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

  test('the rating sits straight under the title', () => {
    load();
    expect(document.querySelector('.td2-title-row').nextElementSibling.id).toBe('heroRating');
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

  test('on a phone the score card moves into Your dog, after the hazards', () => {
    load({ phone: true });
    const dog = document.getElementById('tlPanel-dog');
    expect(dog.lastElementChild.classList.contains('td2-plan-stack')).toBe(true);
  });

  test('on a wide screen the score card stays in the side column', () => {
    load();
    expect(document.querySelector('.td2-plan-stack').closest('.td2-sidebar-column')).not.toBeNull();
  });

  test('the app keeps its own trail layout', () => {
    load({ app: true });
    expect(document.querySelector('.tl-mapband')).toBeNull();
    expect(document.querySelector('.tl-tabs')).toBeNull();
    expect(document.documentElement.classList.contains('tl-d')).toBe(false);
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

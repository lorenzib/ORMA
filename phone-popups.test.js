/**
 * @jest-environment jsdom
 *
 * Phone pop-ups (owner, 16 Dec): every bottom panel behaves the same way.
 * Share rises as its own bottom panel instead of a list the tabs cut off;
 * "Recording is in the ORMA app" is a bottom panel with an OK button;
 * Filters has a close cross; and the handle bar on a panel pulls it closed.
 */
const fs = require('fs');
const path = require('path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('the handle bar pulls a bottom panel closed', () => {
  beforeAll(() => {
    window.matchMedia = () => ({ matches: true, addEventListener(){}, addListener(){} });
    const src = read('mobile-nav.js');
    const start = src.indexOf('// Bottom panels on a phone show a small handle bar.');
    expect(start).toBeGreaterThan(-1);
    // eslint-disable-next-line no-eval
    (0, eval)(src.slice(start));
  });
  const touch = (el, type, y) => {
    const event = new Event(type, { bubbles: true });
    event.touches = type === 'touchend' ? [] : [{ clientY: y }];
    el.dispatchEvent(event);
  };
  const panel = () => {
    const el = document.createElement('div');
    el.getBoundingClientRect = () => ({ top: 400, bottom: 844, left: 0, right: 390, width: 390, height: 444 });
    document.body.appendChild(el);
    return el;
  };

  test('a long pull from the top closes; a short one springs back', () => {
    const el = panel();
    const close = jest.fn();
    window.OrmaSheetPull(el, close);
    touch(el, 'touchstart', 410); touch(el, 'touchmove', 440); touch(el, 'touchend');
    expect(close).not.toHaveBeenCalled();
    expect(el.style.transform).toBe('');
    touch(el, 'touchstart', 410); touch(el, 'touchmove', 520);
    expect(el.style.transform).toBe('translateY(110px)');
    touch(el, 'touchend');
    expect(close).toHaveBeenCalledTimes(1);
  });

  test('a drag that starts lower down, or in a scrolled panel, is left alone', () => {
    const el = panel();
    const close = jest.fn();
    window.OrmaSheetPull(el, close);
    touch(el, 'touchstart', 600); touch(el, 'touchmove', 800); touch(el, 'touchend');
    Object.defineProperty(el, 'scrollTop', { value: 40, configurable: true });
    touch(el, 'touchstart', 410); touch(el, 'touchmove', 600); touch(el, 'touchend');
    expect(close).not.toHaveBeenCalled();
  });
});

test('every panel with a handle bar is wired to the pull', () => {
  expect(read('trail-popups.js')).toContain('window.OrmaSheetPull(pop, () => handle.close())');
  const blueprint = read('trail-blueprint.js');
  expect(blueprint).toContain("window.OrmaSheetPull(morePanel, () => { moreMenu.open = false; })");
  expect(blueprint).toContain('window.OrmaSheetPull(sharePop, closeShare)');
  expect(read('script.js')).toContain('window.OrmaSheetPull(filtersMenu, closeFilters)');
  expect(read('device-handoff.js')).toContain("window.OrmaSheetPull(dialog.querySelector('.device-handoff__panel'),close)");
});

test('Share is a bottom panel on a phone, with rows as tall as the More rows', () => {
  const css = read('trail-page.css');
  expect(css).toContain('.td2-hero .td-share-pop{position:fixed;top:auto;left:0;right:0;bottom:0;z-index:91;');
  expect(css).toContain('.td2-hero:has(.td-share-pop:not([hidden]))::after{content:"";position:fixed;inset:0;');
  expect(css).toMatch(/\.td2-hero \.td-share-pop button,\.td2-hero \.td-share-pop a\{[^}]*min-height:52px/);
});

test('"Recording is in the ORMA app" sits at the bottom on a phone and has an OK button', () => {
  const js = read('device-handoff.js');
  expect(js).toContain('.device-handoff{padding:0;place-items:end stretch}');
  expect(js).toContain(`<button class="device-handoff__ok" type="button">\${tx('OK')}</button>`);
  expect(js).toContain("dialog.querySelector('.device-handoff__ok').addEventListener('click',close)");
  // With a store button the panel already has its action.
  expect(js).toContain("modal.querySelector('.device-handoff__ok').hidden=!!copy.storeUrl;");
});

test('Filters has a close cross, on phones only', () => {
  expect(read('index.html')).toContain('id="liFiltersClose" class="li-fclose" aria-label="Close"');
  expect(read('it/index.html')).toContain('id="liFiltersClose"');
  const css = read('discovery-filters.css');
  expect(css).toContain('#liFiltersMenu .li-fhead .li-fclose{display:none;}');
  expect(css).toMatch(/@media \(max-width:700px\)\{[\s\S]*#liFiltersMenu \.li-fhead \.li-fclose\{display:grid;[^}]*width:44px;height:44px/);
  expect(read('script.js')).toContain("filtersClose.addEventListener('click', closeFilters)");
});

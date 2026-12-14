/**
 * @jest-environment jsdom
 */
// Saved is one place with three tabs (audit finding 4): Trails and Drafts on
// saved.html, On this phone on downloads.html.
const fs = require('fs');
const path = require('path');
const parse = html => new DOMParser().parseFromString(html, 'text/html');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

function tabs(html){
  const doc = parse(html);
  return [...doc.querySelectorAll('.saved-tabs [data-saved-tab]')].map(a => ({
    tab:a.dataset.savedTab, href:a.getAttribute('href'), current:a.getAttribute('aria-current') === 'page',
  }));
}

describe('Saved tabs', () => {
  const expected = [
    { tab:'trails', href:'saved.html' },
    { tab:'drafts', href:'saved.html#drafts' },
    { tab:'phone', href:'downloads.html' },
  ];

  test('saved.html and downloads.html show the same three tabs', () => {
    for(const [file, current] of [['saved.html', 'trails'], ['downloads.html', 'phone']]){
      const found = tabs(read(file));
      expect(found.map(({ tab, href }) => ({ tab, href }))).toEqual(expected);
      expect(found.filter(t => t.current).map(t => t.tab)).toEqual([current]);
    }
  });

  test('both pages are titled Saved', () => {
    for(const file of ['saved.html', 'downloads.html']){
      const h1 = parse(read(file)).querySelector('h1');
      expect(h1.dataset.i18n).toBe('saved.title');
      expect(h1.textContent).toBe('Saved');
    }
  });

  test('#drafts and the older #my-routes open Drafts', () => {
    const page = read('saved.html');
    expect(page).toContain("window.location.hash === '#drafts' || window.location.hash === '#my-routes'");
    expect(read('route-planner.html')).toContain('href="saved.html#drafts"');
  });

  test('every tab word has Italian', () => {
    const i18n = read('i18n.js');
    for(const [key, it] of [['saved.tabs.trails', 'Sentieri'], ['saved.tabs.drafts', 'I miei percorsi'],
      ['saved.tabs.phone', 'Mappe offline'], ['saved.title', 'Salvati'], ['page.saved.myRoutes', 'I miei percorsi']]){
      expect(i18n).toContain(`'${key}': '${it}'`);
    }
  });
});

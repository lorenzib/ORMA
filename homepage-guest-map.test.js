const fs = require('fs');
const path = require('path');

// Guests get the map too (owner, 28 Nov 2026): the Trails page's map sits
// under the guest search hero, coloured for the dog being previewed.
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('guest homepage map', () => {
  const html = read('index.html');
  const guest = html.slice(html.indexOf('id="newCustomerHomepage"'), html.indexOf('id="returningCustomerHomepage"'));
  const controller = read('homepage-search.js');

  test('the map sits in the guest homepage, outside the content the controller rewrites', () => {
    expect(guest).toContain('id="hpMap"');
    expect(guest.indexOf('id="hpMap"')).toBeLessThan(guest.indexOf('id="hpContent"'));
    expect(guest).toContain('id="hpMapExpandBtn"');
    expect(guest).toContain('id="hpMapDrawBtn"');
  });

  test('it is the Trails page map, loaded before the guest controller', () => {
    expect(html.indexOf('<script src="explore-map.js')).toBeLessThan(html.indexOf('<script src="browse-map.js'));
    expect(html.indexOf('<script src="browse-map.js')).toBeLessThan(html.indexOf('<script src="homepage-search.js'));
    expect(controller).toContain("window.DoloPawsBrowseMap.create({");
    expect(controller).toContain("containerId: 'hpMap'");
  });

  test('it is coloured for the previewed dog and follows the list filters', () => {
    expect(controller).toContain('verdictFor: verdictOf');
    expect(controller).toContain('scoreFor: scoreOf');
    expect(controller).toMatch(/function renderAll\(\) \{[\s\S]*?renderMap\(\);\s*\}/);
    expect(controller).toContain('guestMap.update(rankedList()');
  });

  test('the Italian homepage has it too', () => {
    expect(read('it/index.html')).toContain('id="hpMap"');
  });
});

// Audit 12: on a phone a guest saw no walk for three screens. The week's
// walks now sit above the map there; on wider screens they stay at the end.
describe('phone homepage: walks before the map', () => {
  const html = read('index.html');
  const guest = html.slice(html.indexOf('id="newCustomerHomepage"'), html.indexOf('id="returningCustomerHomepage"'));
  const controller = read('homepage-search.js');
  const css = read('homepage-editorial.css');

  test('a slot for the walks sits between the search and the map', () => {
    expect(guest).toContain('<div class="hp-top-walks" id="hpTopWalks" hidden></div>');
    expect(guest.indexOf('id="hpSearch"')).toBeLessThan(guest.indexOf('id="hpTopWalks"'));
    expect(guest.indexOf('id="hpTopWalks"')).toBeLessThan(guest.indexOf('id="hpMap"'));
    expect(read('it/index.html')).toContain('id="hpTopWalks"');
  });

  test('the featured walks go there at phone width, and stay last elsewhere', () => {
    expect(controller).toContain("window.matchMedia('(max-width: 700px)').matches");
    expect(controller).toMatch(/if \(walksFirst\) \{\s*el\.topWalks\.innerHTML = featuredHtml;\s*el\.topWalks\.hidden = false;/);
    expect(controller).toContain("if (!walksFirst) el.content.insertAdjacentHTML('beforeend', featuredHtml);");
    // A search empties it, so results are not shown under an old feature.
    expect(controller).toMatch(/if \(el\.topWalks\) \{ el\.topWalks\.innerHTML = ''; el\.topWalks\.hidden = true; \}\s*el\.content\.innerHTML =\s*'<div class="hp-results-head">/);
  });

  test('its cards open their walk, and the layout follows a rotated phone', () => {
    expect(controller).toContain("if (el.topWalks) el.topWalks.addEventListener('click', onContentClick);");
    expect(controller).toContain("el.content.addEventListener('click', onContentClick);");
    expect(controller).toContain("phoneQuery.addEventListener('change', onLayout)");
  });

  test('the cards are short there, so the first walk starts on the first screen', () => {
    expect(css).toContain('.hp-top-walks .tcard__photo{aspect-ratio:auto;height:132px;}');
    expect(css).toContain('.hp-top-walks .hp-coll-sub,.hp-top-walks .hp-coll-rank-row{display:none;}');
  });
});

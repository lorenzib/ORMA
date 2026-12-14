/**
 * The first screen of a trail page (owner, 14 Dec 2026):
 *  - "Reviewed by ORMA" took a line of its own; it is now a small grey mark
 *    after the name, like the green Verified seal, its words on hover or tap.
 *  - "Salted roads" did not say what it meant; the tag now says what to do
 *    and links to the sentence that explains it ("For your dog", When card).
 *  - The blue "Get directions to trail" map button is removed (same day,
 *    after the competitor comparison); Directions and the start link stay.
 *  - In the app the map gives up height so the four walk facts sit above the
 *    Directions / Record bar.
 * @jest-environment node
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('trail page first screen (owner, 14 Dec)', () => {
  const blueprint = read('trail-blueprint.js');
  const layoutCss = read('trail-layout.css');
  const appCss = read('app-shell.css');
  const appTrail = read('app-trail.js');

  test('Reviewed by ORMA is a mark after the name, not a line of its own', () => {
    expect(blueprint).toContain("if (style === 'verified' || style === 'neutral') {");
    expect(blueprint).toContain("el.className = style === 'verified' ? 'td-title-seal' : 'td-title-seal td-title-seal--reviewed';");
    // The words are still there for a screen reader, on hover and on a tap.
    expect(blueprint).toContain("el.setAttribute('aria-label', label);");
    expect(blueprint).toContain("el.addEventListener('click', () => el.classList.toggle('is-open'));");
    expect(layoutCss).toContain('html.tl-d .td2 #trailName .td-title-seal.is-open::after{opacity:1;}');
    expect(layoutCss).toContain('html.tl-d .td2 #trailName .td-title-seal--reviewed{background:#E7E6DA;color:#59695D;}');
    // A walk that is neither verified nor reviewed keeps its written pill.
    expect(blueprint).toContain('window.DoloPawsIcons.badgeHtml(style, label)');
  });

  test('the app draws the same mark and drops the empty tag row', () => {
    expect(appCss).toContain('html.orma-app body #trailName .td-title-seal--reviewed{background:#E7E6DA;color:#59695D;}');
    expect(appCss).toContain('html.orma-app body #trailName .td-title-seal.is-open::after{opacity:1;}');
    expect(appCss).toContain('html.orma-app body .td2-hero .td2-tags>[hidden]{display:none;}');
    expect(appCss).toContain('html.orma-app body .td2-hero .td2-tags:not(:has(> :not([hidden]):not(.is-empty):not(.trail-season-tag--best))){display:none;}');
  });

  test('the salt tag says what to do and links to its explanation, in both languages', () => {
    expect(blueprint).toContain("const DOG_TAG_WORDS = { salt: 'Salted roads in winter: rinse paws' };");
    // The sentence is under "For your dog" in the When card on every walk
    // with a dog season; the overview card only repeats it on some walks.
    expect(blueprint).toContain('<a class="dp-badge trail-season-tag trail-season-tag--dog" href="#tdSeasonDog"');
    expect(blueprint).toContain('<h3 class="sp-season-dog" id="tdSeasonDog" style="scroll-margin-top:110px">');
    // The jump is lined up again once the page below has finished loading.
    expect(blueprint).toContain("if (top < 60 || top > window.innerHeight * 0.6) target.scrollIntoView({ block: 'start' });");
    const context = { window: {} };
    vm.createContext(context);
    vm.runInContext(read('i18n-phrases-it.js'), context);
    const italian = context.window.ORMA_PHRASES_IT['Salted roads in winter: rinse paws'];
    expect(italian).toBe('Strade con sale d’inverno: sciacqua le zampe');
    // The short name stays: it heads the sentence under "For your dog".
    expect(context.window.ORMA_PHRASES_IT['Salted roads']).toBe('Strade con sale');
  });

  test('the app map leaves room for the walk facts above the Directions / Record bar', () => {
    expect(appCss).toContain('html.orma-app body .td2.app-trail-map #trailMapBox{height:clamp(260px,calc(100dvh - var(--app-tab) - 64px - var(--app-trail-copy,266px)),calc(520px + env(safe-area-inset-top,0px)));');
    expect(appTrail).toContain("const facts = document.getElementById('trailFacts');");
    expect(appTrail).toContain("td2.style.setProperty('--app-trail-copy', need + 'px');");
    expect(appTrail).toContain('new ResizeObserver(fitFacts).observe(copy)');
  });

  test('one Directions button: the blue map button is gone, the others stay', () => {
    const html = read('trail.html');
    expect(html).toContain('id="getDirectionsBtn"');
    expect(html).toContain('id="td2MapsLink"');
    expect(html).not.toContain('mapNearestDirectionsBtn');
    expect(read('trail.js')).not.toContain('Get directions to trail');
    expect(read('i18n.js')).not.toContain('page.trail.getDirectionsToTrail');
    expect(read('app-shell.css')).not.toContain('mapNearestDirections');
  });
});

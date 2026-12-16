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

  test('Reviewed by ORMA has no mark after the name (owner, 16 Dec): only verified walks carry a seal', () => {
    expect(blueprint).toContain("if (style === 'neutral') { el.hidden = true; return; }");
    expect(blueprint.indexOf("if (style === 'neutral') { el.hidden = true; return; }"))
      .toBeLessThan(blueprint.indexOf("if (style === 'verified' || style === 'neutral') {"));
  });

  test('the verified seal is a mark after the name, not a line of its own', () => {
    expect(blueprint).toContain("if (style === 'verified' || style === 'neutral') {");
    expect(blueprint).toContain("el.className = style === 'verified' ? 'td-title-seal' : 'td-title-seal td-title-seal--reviewed';");
    // The mark never wraps onto a line of its own: it is tied to the name's last word.
    expect(blueprint).toContain("keep.className = 'td-title-keep';");
    expect(blueprint).toContain("keep.style.whiteSpace = 'nowrap';");
    expect(blueprint).toContain('keep.append(words[2], el);');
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

  test('the salt note is a row in the Overview dog list, not a tag under the title', () => {
    // Owner, 15 Dec 2026: "why do we have it there? shouldn't it be in the overview?"
    expect(blueprint).not.toContain('trail-season-tag--dog');
    expect(blueprint).not.toContain('DOG_TAG_WORDS');
    expect(blueprint).toContain("tags.insertAdjacentHTML('beforeend', `${seasonTag}${sun}`);");
    expect(layoutCss).not.toContain('trail-season-tag--dog');
    expect(appCss).not.toContain('trail-season-tag--dog');
    // The row keeps the full wording, on every walk the risk applies to this
    // month, with or without written dog lines.
    expect(blueprint).toContain("const DOG_SEASON_ROW_TITLES = { salt: 'Salted roads in winter: rinse paws' };");
    // Both constants live inside the painting function: it runs as soon as
    // the script reaches the list, before a later top-level constant exists
    // ("Cannot access 'DOG_SEASON_SAID' before initialization", 15 Dec).
    const paintAt = blueprint.indexOf('function paintSafetyRows(box, conditions) {');
    const firstCall = blueprint.indexOf('(function safetyRows() {');
    expect(firstCall).toBeGreaterThan(-1);
    expect(blueprint.indexOf('const DOG_SEASON_ROW_TITLES')).toBeGreaterThan(paintAt);
    expect(blueprint.indexOf('const DOG_SEASON_SAID')).toBeGreaterThan(paintAt);
    expect(blueprint.slice(paintAt, blueprint.indexOf('const DOG_SEASON_SAID'))).not.toContain('\n  }\n');
    expect(blueprint).toContain('if (seasonWords && t.season && (t.season.dogSeasons || []).length) {');
    expect(blueprint).not.toContain('if (!card && seasonWords && t.season');
    expect(blueprint).toContain('caution(tx(DOG_SEASON_ROW_TITLES[risk.kind] || seasonWords.DOG_SEASON_TAGS[risk.kind]), risk.line,');
    // A walk whose own lines already name the risk does not say it twice.
    expect(blueprint).toContain('DOG_SEASON_SAID[risk.kind].test(written)');
    // The sentence stays under "For your dog" in the When card.
    expect(blueprint).toContain('<h3 class="sp-season-dog" id="tdSeasonDog" style="scroll-margin-top:110px">');
    const context = { window: {} };
    vm.createContext(context);
    vm.runInContext(read('i18n-phrases-it.js'), context);
    const italian = context.window.ORMA_PHRASES_IT['Salted roads in winter: rinse paws'];
    expect(italian).toBe('Strade con sale d’inverno: sciacqua le zampe');
    // The short name stays: it heads the sentence under "For your dog".
    expect(context.window.ORMA_PHRASES_IT['Salted roads']).toBe('Strade con sale');
  });

  test('phone and app: the score and the four facts are one card under the season notice', () => {
    const css = read('trail-page.css');
    const block = css.slice(css.indexOf('One block under the title (owner, 15 Dec 2026)'));
    expect(block).toContain('@media(max-width:700px){');
    // Name, rating, description, season notice, tags, the card, the buttons.
    expect(block).toContain('html .td2 .td2-hero .td2-hero-copy{display:flex;flex-direction:column;align-items:stretch;gap:0;}');
    expect(block).toContain('.td2-hero-copy>.td2-title-row{order:1;}');
    expect(block).toContain('.td2-hero-copy>#tdSeasonStrip{order:4;margin:8px 0 0;}');
    expect(block).toContain('.td2-hero-copy>#heroVerdict{order:6;}');
    expect(block).toContain('.td2-hero-copy>#trailFacts,html .td2 .td2-hero .td2-hero-copy>.td2-facts-block{order:7;}');
    expect(block).toContain('.td2-hero-copy>.td-actions{order:10;margin-top:12px;}');
    // One white card: the score row on top, a thin line, the facts below.
    expect(block).toMatch(/>#heroVerdict:not\(\[hidden\]\)\{display:flex;flex-wrap:nowrap;align-items:center;gap:12px;margin:10px 0 0;padding:7px 14px;border:1px solid #DEDDD0;border-radius:14px;background:#FDFCF7;\}/);
    expect(block).toContain('>#heroVerdict:not([hidden]):has(~ #trailFacts){border-bottom-color:#ECEADF;border-radius:14px 14px 0 0;}');
    expect(block).toContain('>#heroVerdict:not([hidden])~#trailFacts{margin-top:0;border-top:0;border-radius:0 0 14px 14px;}');
    // The score is a plain number in its tone's colour; "for Teo" sits beside
    // the pill and wraps under it when it is long; Why stays at the right.
    expect(block).toContain("#heroVerdict .td2-verdict-score{flex:none;min-width:0;height:auto;padding:0;border-radius:0;background:none;font:700 26px/1 'Bricolage Grotesque',sans-serif;color:#2C5C34;}");
    expect(block).toContain('#heroVerdict .td2-verdict-mid{flex:1;min-width:0;display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:2px 8px;}');
    expect(block).toContain('#heroVerdict .td2-verdict-why{flex:none;margin-left:auto;font-size:13px;}');
    // An empty tag line takes no room.
    expect(block).toContain('.td2-hero-copy>.td2-tags:not(:has(> :not([hidden]):not(.is-empty))){display:none;}');
  });

  test('a guest has no heart and no Save on the trail page; a member keeps them', () => {
    // Owner, 15 Dec 2026: "hide the heart buttons for guests".
    const trailJs = read('trail.js');
    const css = read('trail-page.css');
    expect(trailJs).toContain("const setGuestSave = member => document.documentElement.classList.toggle('td-guest', !member);");
    // The account's answer decides; before it, the last sign-in's summary.
    expect(trailJs).toContain("window.addEventListener('dolopaws-auth-changed', e => { setGuestSave(!!e.detail.user); handleSaveAuth(e.detail.user); });");
    expect(trailJs).toContain('setGuestSave(!!(window.DoloPawsAuth && window.DoloPawsAuth.currentUser) || memberBefore());');
    expect(trailJs).toContain("localStorage.getItem('dolopaws-profile-summary')");
    // The heart by the name, the out-of-season Save and the score card's Save.
    expect(css).toContain('html.td-guest .td2 #detailSaveBtn,\nhtml.td-guest .td2 #tdSaveForSeason,\nhtml.td-guest [data-recommendation-save]{display:none!important;}');
    // Nothing hides them without the guest class: a member is unchanged.
    expect(css).not.toMatch(/(^|\n)(?!html\.td-guest)[^\n{]*#tdSaveForSeason\{display:none/);
    // A guest's earlier hearts on this phone are left alone.
    expect(trailJs).toContain('paintSaveBtn(guestSaved.has(t.id));');
    // Behaviour: the class follows the account.
    const html = { classList: { set: new Set(), toggle(name, on){ on ? this.set.add(name) : this.set.delete(name); } } };
    const setGuestSave = member => html.classList.toggle('td-guest', !member);
    setGuestSave(false); expect(html.classList.set.has('td-guest')).toBe(true);
    setGuestSave(true); expect(html.classList.set.has('td-guest')).toBe(false);
  });

  test('the app map leaves room for the walk facts above the Directions / Record bar', () => {
    expect(appCss).toContain('html.orma-app body .td2.app-trail-map #trailMapBox{height:clamp(260px,calc(100dvh - var(--app-tab) - 64px - var(--app-trail-copy,266px)),calc(520px + env(safe-area-inset-top,0px)));');
    expect(appTrail).toContain("const facts = document.getElementById('trailFacts');");
    expect(appTrail).toContain("td2.style.setProperty('--app-trail-copy', need + 'px');");
    expect(appTrail).toContain('new ResizeObserver(fitFacts).observe(copy)');
  });

  test('no hidden source links: plain sentences, one small Sources line under For your dog', () => {
    const generator = read('scripts/generate-trail-pages.js');
    for (const source of [blueprint, generator]) {
      expect(source).not.toContain('quietHtml');
      expect(source).toContain('function dogSourcesHtml(risks)');
      expect(source).toContain("String(source.label || '').split(',')[0].trim()");
      expect(source).toContain('<p class="sp-sources">');
    }
    // Photo credits keep their visible links (licences require them).
    expect(generator).toContain('const quiet=(href,text,rel)=>`<a class="q-src"');
    expect(blueprint).not.toContain('q-src');
    expect(read('trail-page.css')).toContain('.td2 .sp-sources{margin:2px 0 0;font-size:11.5px;line-height:1.35;color:#6B786F;}');
    const context = { window: {} };
    vm.createContext(context);
    vm.runInContext(read('i18n-phrases-it.js'), context);
    expect(context.window.ORMA_PHRASES_IT['Sources:']).toBe('Fonti:');
    // On a generated page: the dog sentence is text, its sources are named once.
    const html = require('./test-support/trail-summary-page')('alpe-di-siusi-meadow-loop');
    const dog = html.slice(html.indexOf('<h3 class="sp-season-dog">'));
    expect(dog).toContain('<p>December to February: the roads and lanes on this walk may be salted when they ice over.');
    expect(dog).toMatch(/<p class="sp-sources">Sources: <a href="https:[^"]+" title="Source: Province of Bolzano weather service, Bozen station temperatures, read on [^"]+" rel="noopener">Province of Bolzano weather service<\/a> · <a [^>]+>German Federal Chamber of Veterinarians<\/a><\/p>/);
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

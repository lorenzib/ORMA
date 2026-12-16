// The Trails page (browse-trails.html) was retired on 11 Dec 2026 (one Explore screen); its checks were removed.
const fs = require('fs');
const path = require('path');

const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');

describe('guest homepage editorial structure', () => {
  test('uses the clear dog-first hero proposition', () => {
    const html = read('index.html');
    const translations = read('i18n.js');

    expect(html).toContain('Where are we going today?');
    expect(translations).toContain("'hero.h1': 'Where are we going today?'");
  });

  test('keeps a prominent, value-first guest card above the homepage hero', () => {
    const html = read('index.html');
    const controller = read('homepage-search.js');
    const guestCard = html.indexOf('hp-guestbar--homepage');
    const hero = html.indexOf('class="hp-hero"');

    expect(guestCard).toBeGreaterThan(-1);
    expect(hero).toBeGreaterThan(guestCard);
    // Audit 2: one wording for the no-dog state on every page.
    expect(html).toContain('No dog added yet.');
    expect(html).toContain('Scores use a medium dog until you add yours.');
    expect(controller).toContain("el.guestCtaLabel.textContent = t('hp.guest.custom.cta', 'Browse {name}’s matches', custom)");
  });

  test('places the profile explanation after the default score and keeps one homepage prompt', () => {
    const html = read('index.html');
    const controller = read('homepage-search.js');
    const css = read('styles.css');
    const title = html.indexOf('No dog added yet.');
    const explanation = html.indexOf('Scores use a medium dog until you add yours.');

    expect(explanation).toBeGreaterThan(title);
    expect(html).toContain('class="hp-guestbar-cta hp-dog-profile-cta"');
    expect(html).not.toContain('images/orma-add-your-dog-freddy.jpg');
    expect(html).not.toContain('class="hp-guestbar-cta-media"');
    expect(read('mobile-nav.js')).toContain("profile.className = 'dog-profile-banner__action hp-dog-profile-cta'");
    expect(read('mobile-nav.js')).toContain('topnav.parentNode.insertBefore(banner, topnav.nextSibling)');
    expect(css).toContain('.dog-profile-banner{');
    expect(css).toContain('.hp-dog-profile-cta{');
    expect(css).toContain('width:224px;');
    expect(css).toContain('min-height:42px;');
  });

  // Add your dog (owner, 14 Dec 2026): a floating card with the homepage's
  // two steps, then straight to the dog's walks; saving comes from the guest bar.
  test('Add your dog is a floating two-step card, like the homepage', () => {
    const controller = read('homepage-search.js');
    const css = read('styles.css');
    expect(controller).toContain("t('hp.df.title', 'Who’s coming on the walk today?')");
    expect(controller).toContain("dfLine('hp.df.show', 'Show {name}’s walks', 'Show your dog’s walks', name)");
    expect(controller).toContain("if (state.wizStep < 1) { state.wizStep++;");
    expect(controller).toContain("window.location.href = wizardReturn() || './?view=explore';");
    expect(read('index.html')).toContain('<div class="hp-wiz-bars"><span id="hpWizBar1"></span><span id="hpWizBar2"></span></div>');
    // The overlay rule must parse: a stray brace before it left the card in the page flow.
    expect(css).toMatch(/\}\n\n\/\* =+ DOG MINI-WIZARD =+ \*\/\n\.hp-wiz-overlay\{position:fixed;/);
    let depth = 0, low = 0;
    for (const ch of css) { if (ch === '{') depth++; else if (ch === '}') { depth--; low = Math.min(low, depth); } }
    expect(low).toBe(0);
    expect(depth).toBe(0);
  });

  // Audit finding 6: the featured collection follows the month.
  test('features only a collection that suits this month', () => {
    const controller = read('homepage-search.js');
    expect(controller).toContain('catalogue.fitsMonth(c, month)');
    expect(controller).toContain('var month = now.getMonth() + 1;');
  });

  // Ideas, then a preview (owner, 5 Dec 2026): tiles with the week's
  // collection first, then one scored walk beside a drawn map.
  test('orders ideas and the preview as one short page', () => {
    const controller = read('homepage-search.js');
    const ideas = controller.indexOf('<section class="hp-ideas"');
    const preview = controller.indexOf('<section class="hp-preview hp-route"');

    expect(ideas).toBeGreaterThan(-1);
    expect(preview).toBeGreaterThan(-1);
    expect(controller).toContain('el.content.innerHTML = ideasHtml + previewHtml(feat);');
    expect(controller).not.toContain('hp-mission');
  });

  test('rotates the weekly feature through the editorial Collections catalogue', () => {
    const html = read('index.html');
    const controller = read('homepage-search.js');

    expect(html.indexOf('collections-data.js')).toBeLessThan(html.indexOf('homepage-search.js'));
    expect(controller).toContain('DoloPawsCollections');
    expect(controller).toContain('catalogue.trailsFor(collection, trails)');
    expect(controller).toContain("'collections.html?collection=' + encodeURIComponent(featuredCollection.id)");
    expect(controller).not.toContain('var THEMES');
  });

  test('does not present a regional trail count as the whole catalogue', () => {
    expect(read('index.html')).not.toContain('hpAnnounce');
    expect(read('homepage-search.js')).not.toContain('announceCount');
  });

  test('the preview walk carries the shared verdict, said for the dog being browsed with', () => {
    const css = read('homepage-editorial.css');
    const js = read('homepage-search.js');

    expect(js).not.toContain('MATCH FOR YOUR DOG');
    expect(js).toContain("tr('browse.card.forDog', 'For {name}'");
    expect(js).toContain('shared.verdictFor(rec)');
    expect(js).toContain("hp-preview-verdict hp-preview-verdict--' + esc(walk.verdict.tone)");
    expect(css).toContain('.hp-preview-verdict--good{background:var(--safety-caution-soft);color:var(--safety-caution);}');
    expect(read('styles.css')).not.toContain('.hp-ccard-match');
  });

  test('shows the method with one walk instead of describing it', () => {
    const css = read('homepage-editorial.css');
    const js = read('homepage-search.js');

    expect(js).toContain("tx('How ORMA scores a walk →')");
    expect(js).toContain('href="how-scoring-works.html"');
    expect(js).not.toContain("tx('We assess the trail')");
    expect(js).not.toContain('orma-how-assess');
    expect(js).not.toContain('hp-howcard');
    expect(css).not.toContain('.hp-steps');
    expect(css).not.toContain('.hp-howcard');
  });

  test('uses the shared wider website canvas', () => {
    const css = read('homepage-editorial.css');
    expect(css).toContain('.hp-content{max-width:1440px;padding:50px clamp(28px,4vw,52px) 44px;}');
    expect(read('index.html')).toContain('homepage-editorial.css?v=20261216-2');
    expect(read('index.html')).toContain('homepage-search.js?v=20261216-1');
  });
  test('opens the phone filters as a full panel along the bottom, not a squashed drop-down', () => {
    const css = read('homepage-editorial.css');
    const panel = css.match(/body\.mhome-active #returningCustomerHomepage #liToolbar #liFiltersWrap \.li-filters-menu\{([^}]*)\}/);
    expect(panel).not.toBeNull();
    expect(panel[1]).toContain('position:fixed');
    expect(panel[1]).toContain('top:auto');
    expect(panel[1]).toMatch(/bottom:/);
    // The toolbar's blur would trap a fixed panel inside the toolbar.
    expect(css).toMatch(/#liToolbar:has\(\.li-filters-menu:not\(\[hidden\]\)\)\{[^}]*backdrop-filter:none/);
    // In the app the panel must sit above the tab bar, at the same strength.
    expect(read('app-shell.css')).toContain('body.app-tabs #returningCustomerHomepage #liToolbar #liFiltersWrap .li-filters-menu');
  });
});

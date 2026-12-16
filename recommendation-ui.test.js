const fs = require('fs');
const path = require('path');
const { evaluateBundled } = require('./test-support/trail-runtime.js');

function source(file){
  return fs.readFileSync(path.join(__dirname, file), 'utf8');
}

describe('UX-04 canonical recommendation journey', () => {
  const html = require('./test-support/trail-page-source')();
  const controller = source('trail-recommendation.js');
  const generator = source('scripts/generate-trail-pages.js');

  test('trail detail exposes one canonical decision block', () => {
    expect(html).toContain('id="recommendationDecision"');
    const { expectBundled, expectTrailBundleLoaded } = require('./test-support/trail-runtime.js');
    expectTrailBundleLoaded();
    expectBundled('recommendation-decision.js');
    expectBundled('trail-recommendation.js');
    // The card scores against today when the forecast has landed, and against
    // the route alone before it has. Nothing else supplies currentConditions,
    // so this is the only place the "today" in the pitch actually enters.
    expect(controller).toContain('recommendTrail(scored, subjectFor(profile), conditions)');
    // Absent weather and no warnings stay undefined rather than being guessed
    // at; warnings ride alongside the weather when either exists.
    expect(controller).toContain('window.DoloPawsCurrentConditions || warnings.length');
    expect(controller).toContain("{ status:'not-provided', ...(window.DoloPawsCurrentConditions || {}), warnings }");
    expect(controller).toContain("window.addEventListener('dolopaws-conditions-ready', renderCurrent)");
    expect(controller).toContain("window.addEventListener('orma-area-warnings-ready', renderCurrent)");
    expect(controller).toContain('window.OrmaAreaWarnings');
    expect(controller).toContain('root.dataset.scoringVersion = view.scoringVersion');
  });

  test('the breakdown shows short reasons and fit chips, with no "not checked" list', () => {
    // Since 14 Dec the page draws one sum from the factor rows; the green
    // "Fits" chips are gone ("No points lost" names what costs nothing).
    expect(controller).toContain('view.factorRows');
    expect(controller).not.toContain('view.fitChips');
    expect(html).toContain('.recommendation-sum>li{');
    expect(html).not.toContain('.recommendation-fits');
    expect(controller).not.toContain('recommendation-unchecked');
    // The fold line and its bare "fine" chip are gone.
    expect(controller).not.toContain('recommendation-fine');
  });

  test('conclusion, reasons, cautions, and unknowns come from one presentation', () => {
    expect(controller).toContain('view.conclusion');
    expect(controller).toContain('view.reasons');
    expect(controller).toContain('view.cautions');
    expect(controller).toContain('view.dogGapFields');
    // Unknowns are LISTED only in the evidence/conditions card; the card
    // face carries a data-completeness chip and an actionable dog-gap CTA,
    // while source detail lives in the evidence disclosure.
    expect(controller).not.toContain('<details class="recommendation-unknowns"');
    expect(controller).toContain('view.confidenceLabel');
    expect(controller).toContain('recommendation-gaps');
    expect(controller).not.toContain('recommendationEvidenceMeta');
    expect(controller).toContain('${esc(view.heroSummary)}');
    expect(controller).not.toContain('trail.safetyLevel');
  });

  test('P0-3 keeps a guest on the trail they were reading', () => {
    const wizard = source('dog-wizard.js');

    // The CTA opens the wizard in place. Navigating to onboarding.html is the
    // thing this story exists to remove.
    expect(controller).toContain('data-add-dog');
    expect(controller).toContain("window.DoloPawsWizard.open(null, { returnToPage:true })");
    expect(wizard).toContain('returnToPage = !!(options && options.returnToPage)');

    // A guest's dog is kept for the session as soon as it is complete, so the
    // next trail scores for their dog without an account.
    expect(wizard).toContain("localStorage.setItem(PENDING_PROFILE_KEY, JSON.stringify(profile))");
    expect(wizard).toContain("new CustomEvent('dolopaws-dog-profile-saved'");
    expect(controller).toContain("window.localStorage.getItem('dolopaws-pending-dog-profile')");
    expect(controller).toContain("window.addEventListener('dolopaws-dog-profile-saved', renderCurrent)");

    // The score change is visible, once, and respects reduced motion.
    expect(controller).toContain("classList.add('is-rescored')");
    // The move is shown by the card itself, not by a banner restating it.
    expect(controller).not.toContain('recommendation-firstrun');
    expect(html).not.toContain('.recommendation-firstrun');
    expect(html).toContain('@keyframes recommendation-rescore');
    expect(html).toContain('prefers-reduced-motion:reduce');
  });

  test('the three distinct actions remain reachable without a data-detail link on the card', () => {
    expect(html).toContain('id="trailReviewNote"');
    expect(html).not.toContain('id="trailEvidence"');
    expect(controller).not.toContain('About this trail data');
    expect(controller).not.toContain('recommendation-evidence-link');
    expect(controller).toContain('data-recommendation-save');
    expect(controller).toContain('data-recommendation-compare');
    expect(controller).toContain('data-recommendation-download');
  });

  test('generated pages defer personalized conclusions to the interactive contract', () => {
    expect(generator).toContain('data-scoring-version="${recommendationContract.VERSION}"');
    expect(generator).toContain(
      'Open the interactive trail guide to see their personalised match and any cautions.'
    );
    expect(generator).not.toContain('recommendationContract.calculateRecommendation');
  });

  test('guest runtime renders an explicitly unpersonalized canonical decision', () => {
    document.body.innerHTML =
      '<p id="heroVerdict"></p>' +
      '<button id="detailSaveBtn">Save</button>' +
      '<section id="offlinePackagePanel" hidden></section>' +
      '<button id="offlineDownloadBtn">Download</button>' +
      '<section id="td2SafetyCard"><div id="dogSafetyRows"><div data-guide-id="livestock"></div></div><div id="trailGuideLinks" hidden></div></section>' +
      '<details id="trailEvidence"></details>' +
      '<section id="recommendationDecision" hidden></section>';
    window.history.replaceState(null, '', '/trail.html?id=demo-loop');
    window.trails = [{ id:'demo-loop', name:'Demo Loop' }];
    window.recommendTrail = jest.fn(() => ({
      score:64,
      category:'possible-with-cautions',
      confidence:'low',
      scoringVersion:'1.6.0',
      evidenceTier:'mapped',
      positiveReasons:[{ message:'Distance is within range.' }],
      cautions:[{ code:'trail.shade.low', message:'Shade is limited.' }],
      hardStops:[],
      unknowns:[{ code:'trail.dog-access.unknown', message:'Access is not reviewed.' }],
    }));
    window.DoloPawsAuthReady = true;
    window.DoloPawsOffline = null;
    window.eval(source('comparison-state.js'));
    // The vocabulary and the view that reads it, in the order the trail
    // bundle runs them. Without the first the confidence chip has no words,
    // and a test cannot tell that from a chip nobody asked for.
    evaluateBundled(text => window.eval(text), [
      'match-verdict.js', 'recommendation-decision.js',
    ]);
    window.eval(source('recommendation-guides.js'));
    window.eval(controller);

    const block = document.getElementById('recommendationDecision');
    expect(block.hidden).toBe(false);
    expect(block.textContent).toContain('General view: no dog added');
    expect(block.textContent).toContain('Good with care');
    expect(block.textContent).toContain('Distance is within range.');
    expect(block.textContent).toContain('Shade is limited.');
    const guideLinks = document.getElementById('trailGuideLinks');
    expect(guideLinks.hidden).toBe(true);
    expect(guideLinks.parentElement.id).toBe('td2SafetyCard');
    expect(guideLinks.textContent).toBe('');
    const contextualGuide = document.querySelector('[data-guide-id="livestock"] .safety-row-guide');
    expect(contextualGuide).not.toBeNull();
    expect(contextualGuide.textContent).toContain('Livestock and guardian dogs');
    expect(contextualGuide.getAttribute('href')).toBe('guides/livestock-guard-dogs.html');
    // Calm data-completeness chip instead of "low confidence" jargon.
    expect(block.textContent).toContain('Based on partial data');
    expect(block.textContent).not.toContain('low confidence');
    expect(block.textContent).not.toContain('canonical scoring');
    // Unpersonalized view: the fixable gap is the missing dog itself.
    expect(block.textContent).toContain('Add your dog to sharpen this score');
    // Internal unknown-count and scoring language stay out of customer copy.
    expect(document.body.textContent).not.toContain('trail fact not yet verified');
    expect(document.body.textContent).not.toContain('Canonical scoring');
    // Unknown dog rules are not said at all, and there is no separate
    // "not checked yet" list any more.
    expect(block.textContent).not.toContain('dog rules');
    expect(block.textContent).not.toContain('Access is not reviewed.');
    expect(block.querySelector('.recommendation-unchecked')).toBeNull();
    const heroVerdict = document.getElementById('heroVerdict');
    expect(heroVerdict.hidden).toBe(false);
    // A score card, as the wide-screen sidebar shows it (owner, 10 Dec).
    expect(heroVerdict.querySelector('.td2-verdict-score').textContent).toMatch(/^\d+%$/);
    expect(heroVerdict.querySelector('.td2-verdict-pill').textContent).toBe('Good with care');
    // No "for a typical dog" for a guest (owner, 16 Dec): the line below says it.
    expect(heroVerdict.querySelector('.td2-verdict-text')).toBeNull();
    expect(heroVerdict.textContent).not.toContain('typical dog');
    expect(heroVerdict.querySelector('a.td2-verdict-why').getAttribute('href')).toBe('#recommendationDecision');
    // A guest gets the way to a personal score right under it (owner, 16 Dec):
    // the last thing in the card, so it takes a line of its own on phones.
    const addDog = heroVerdict.querySelector('.td2-verdict-add');
    expect(addDog.textContent).toBe('Add your dog to sharpen this score →');
    expect(heroVerdict.lastElementChild).toBe(addDog);
    expect(window.recommendTrail).toHaveBeenCalledTimes(1);
  });
});

describe('the score card at the top of a phone: add your dog, white Directions (owner, 16 Dec)', () => {
  const controller = fs.readFileSync(path.join(__dirname, 'trail-recommendation.js'), 'utf8');
  const css = fs.readFileSync(path.join(__dirname, 'trail-page.css'), 'utf8');

  test('only a guest gets the line, and it opens the dog questions in place', () => {
    expect(controller).toContain("const heroAddDog = view.dogName\n        ? (tellMore ?");
    expect(controller).toContain('class="td2-verdict-add" data-add-dog>');
    expect(controller).toContain("[add, document.getElementById('heroVerdict')].forEach(host => {");
  });

  test('on phones the line sits under the verdict, full width', () => {
    expect(css).toContain('>#heroVerdict:not([hidden]):has(> .td2-verdict-add){flex-wrap:wrap;row-gap:9px;padding-top:12px;padding-bottom:12px;}');
    expect(css).toContain('#heroVerdict .td2-verdict-add{flex:1 0 100%;');
  });

  test('Directions is white on the phone website, as in the app', () => {
    expect(css).toContain('.td2-hero .td2-actrow>.td2-btn-s{border-color:#2E4034;background:#fff;color:#2E4034;font-size:15px;}');
  });
});

describe('the trail page breakdown: the score as one sum (owner, 14 Dec)', () => {
  const controller = fs.readFileSync(path.join(__dirname, 'trail-recommendation.js'), 'utf8');
  const slice = (start, end) => controller.slice(controller.indexOf(start), controller.indexOf(end));
  // eslint-disable-next-line no-new-func
  const breakdown = new Function(
    `${slice('  function esc(', '  function tr(')}\n${slice('  function breakdown(', '  function sections(')}\nreturn breakdown;`
  )();
  const tr = (key, fallback, vars) => Object.keys(vars || {})
    .reduce((out, name) => out.split(`{${name}}`).join(vars[name]), fallback);
  const view = {
    score:82, breakdownFor:'Teo', breakdown:[{}, {}, {}], floorPoints:0,
    factorRows:[
      { topic:'Steepness', tone:'cost', impact:-10, detail:'Steeper than Teo likes, up to 26% in places.' },
      { topic:'Cautions on the way', tone:'cost', impact:-8, count:2, detail:'Icy patches after a frost; A short road stretch: keep a short lead.' },
      { topic:'Heat', tone:'note', impact:0, detail:'Warm in summer: walk early.' },
      { topic:'Distance', tone:'ok', impact:0 },
      { topic:'Climb', tone:'ok', impact:0 },
      { topic:'Drops', tone:'ok', impact:0 },
    ],
  };
  const rowsOf = html => html.slice(html.indexOf('<ol class="recommendation-sum">'), html.indexOf('</ol>'))
    .split(/(?=<li class="is-)/).slice(1);

  test('it starts at 100, takes each cost with its own reason, and ends on the score', () => {
    const rows = rowsOf(breakdown(view, tr));
    expect(rows.map(row => row.match(/^<li class="(is-[a-z]+)"/)[1])).toEqual(['is-start', 'is-cost', 'is-cost', 'is-free', 'is-total']);
    expect(rows[0]).toContain('<b>Every walk starts at 100</b>');
    expect(rows[1]).toContain('<b>Steepness</b><small>Steeper than Teo likes, up to 26% in places.</small>');
    expect(rows[1]).toContain('<span class="recommendation-sum-points">−10</span>');
    expect(rows[4]).toContain('<b>Score for Teo</b>');
    expect(rows[4]).toContain('<span class="recommendation-sum-points">82%</span>');
    // 100 − 10 − 8 = 82: the lines are the score.
    const points = rows.slice(1, 3).map(row => Number(row.match(/sum-points">−(\d+)</)[1]));
    expect(100 - points[0] - points[1]).toBe(view.score);
  });

  test('several recorded cautions are one factor: listed one by one, counted together', () => {
    const rows = rowsOf(breakdown(view, tr));
    expect(rows[2]).toContain('<b>Cautions on the way</b><ul><li>Icy patches after a frost</li><li>A short road stretch: keep a short lead.</li></ul>');
    expect(rows[2]).toContain('These 2 count together.');
    expect(rows[2]).toContain('−8');
  });

  test('what costs nothing is one line, and there are no green chips', () => {
    const html = breakdown(view, tr);
    expect(rowsOf(html)[3]).toContain('<b>No points lost</b><small>Distance · Climb · Drops</small>');
    expect(rowsOf(html)[3]).toContain('<span class="recommendation-sum-points">0</span>');
    expect(html).not.toContain('recommendation-fits');
    expect(html).not.toContain('<details');
    expect(html).toContain('How ORMA scores a walk');
  });

  test('cautions that cost no points sit under "Good to know"', () => {
    const html = breakdown(view, tr);
    const know = html.slice(html.indexOf('<div class="recommendation-know">'));
    expect(know).toMatch(/^<div class="recommendation-know"><h4>Good to know <small>Does not change the score<\/small><\/h4>/);
    expect(know).toContain('Warm in summer: walk early.');
    expect(know).not.toContain('Icy patches');
  });

  test('a walk with nothing to deduct is just "No points lost" and the total', () => {
    const html = breakdown({ score:100, breakdownFor:'a medium dog', breakdown:[{}], floorPoints:0,
      factorRows:[{ topic:'Distance', tone:'ok', impact:0 }, { topic:'Climb', tone:'ok', impact:0 }] }, tr);
    expect(rowsOf(html).map(row => row.match(/^<li class="(is-[a-z]+)"/)[1])).toEqual(['is-start', 'is-free', 'is-total']);
    expect(html).toContain('<b>Score for a medium dog</b>');
    expect(html).toContain('100%');
    expect(html).not.toContain('recommendation-know');
  });

  test('the floor shows what it gives back, so a walk at the lowest score still adds up', () => {
    const html = breakdown({ score:5, breakdownFor:'Teo', breakdown:[{}], floorPoints:25,
      breakdownNote:'This walk asks too much of Teo, so the score stays at its lowest.',
      factorRows:[{ topic:'Climb', tone:'cost', impact:-60, detail:'A lot of climbing.' }, { topic:'Distance', tone:'cost', impact:-60, detail:'Very long.' }] }, tr);
    expect(html).toContain('<li class="is-floor">');
    expect(html).toContain('+25');
    expect(100 - 60 - 60 + 25).toBe(5);
  });
});

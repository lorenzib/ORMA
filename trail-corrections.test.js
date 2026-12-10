// "Something not right? Tell us" (owner's option B, 9 Dec 2026): a walker's
// private correction to a trail page, checked on the moderation desk before
// anything changes.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('a correction is private and checked', () => {
  const rules = read('firestore.rules');
  const block = rules.slice(rules.indexOf('match /trailCorrections/{correctionId}'), rules.indexOf('match /placeDogReports/{reportId}'));

  test('only its author and moderators can read it', () => {
    expect(block).toContain('allow get: if isModerator() || isOwner(resource.data.uid);');
    expect(block).toContain('allow list: if isModerator();');
  });

  test('a walker can only create a pending one in their own name', () => {
    expect(block).toContain("request.resource.data.status == 'pending'");
    expect(block).toContain('request.resource.data.uid == request.auth.uid');
    expect(block).toContain('validTrailCorrection(request.resource.data)');
    expect(rules).toContain("data.topic in ['start', 'signs', 'route', 'rules', 'other']");
  });

  test('only a moderator changes its state, and the audit accepts it', () => {
    expect(block).toContain('moderatorTrailCorrectionUpdate()');
    expect(rules).toContain("data.contentType in ['flag', 'review', 'photo', 'placeDog', 'correction']");
  });

  test('the client writes the same five topics the rules allow', () => {
    const client = read('firebase-init.js');
    expect(client).toContain('const TRAIL_CORRECTION_TOPICS = ["start", "signs", "route", "rules", "other"];');
    expect(client).toContain('addDoc(collection(db, "trailCorrections")');
    expect(client).toContain('reportTrailCorrection, TRAIL_CORRECTION_TOPICS,');
  });

  test('the moderation desk lists them with their own filter and decisions', () => {
    expect(read('backoffice-firebase.js')).toContain("correction:'trailCorrections'");
    expect(read('community-moderation-desk.html')).toContain('data-moderation-filter="correction"');
    const page = read('moderation-page.js');
    expect(page).toContain("correction:'Page correction'");
    expect(page).toContain("action('visible', 'Accept · fix the page')");
  });
});

describe('the step card asks, in two places', () => {
  const blueprint = read('trail-blueprint.js');

  test('a quiet link under every step card, and a photo ask on the signs gap', () => {
    expect(blueprint).toContain("tx('Something not right?')");
    expect(blueprint).toContain('data-fix-topic="signs"');
    expect(blueprint).toContain("tx('Seen them? Send a photo')");
    expect(blueprint).toContain("window.OrmaTrailCorrections.open({ trail:t, topic, photoFirst:topic === 'signs', returnFocus:button })");
  });

  test('the bundle loads the form after the pop-up it opens in', () => {
    const list = read('scripts/build-trail-page-bundle.js');
    expect(list.indexOf("'trail-corrections.js'")).toBeGreaterThan(list.indexOf("'trail-popups.js'"));
    expect(read('trail-app.bundle.js')).toContain('root.OrmaTrailCorrections = { open, TOPICS };');
  });

  test('the signs ask opens with "The signs" chosen and the photo first', () => {
    document.body.innerHTML = '';
    const opened = [];
    const handle = {
      body:document.createElement('div'), foot:document.createElement('div'),
      fill(body, foot){ handle.body.innerHTML = body; handle.foot.innerHTML = foot; },
      focus(){}, setTitle(){}, setSub(){},
    };
    const context = { window:{
      OrmaPopup:{ open:options => { opened.push(options); return handle; }, sent(){} },
      DoloPawsTrailPhotoPrep:{ prepare:async () => 'data:' },
      DoloPawsCommunity:{ addTrailPhoto:async () => ({ ok:true }), reportTrailCorrection:async () => ({ ok:true }) },
    }, document, URLSearchParams };
    vm.runInNewContext(read('trail-corrections.js'), context);
    context.window.OrmaTrailCorrections.open({ trail:{ id:'osm-16322228', name:'Chassettes' }, topic:'signs', photoFirst:true });
    expect(opened[0].title).toBe('What do the signs say?');
    expect(handle.body.querySelector('[data-topic="signs"]').getAttribute('aria-pressed')).toBe('true');
    const html = handle.body.innerHTML;
    expect(html.indexOf('data-fix-photo')).toBeLessThan(html.indexOf('data-fix-text'));
    expect(handle.foot.querySelector('[data-fix-submit]').disabled).toBe(true);
  });

  test('every sentence has its Italian', () => {
    const table = {};
    vm.runInNewContext(read('i18n-phrases-it.js'), { window:table });
    const source = read('trail-corrections.js') + read('trail-blueprint.js');
    const missing = [...source.matchAll(/tx\('((?:[^'\\]|\\.)*)'/g)].map(match => match[1].replace(/\\'/g, "'"))
      .filter(sentence => !table.ORMA_PHRASES_IT[sentence]);
    expect([...new Set(missing)]).toEqual([]);
  });
});

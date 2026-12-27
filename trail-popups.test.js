/** @jest-environment jsdom */

const fs = require('fs');
const path = require('path');

const source = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
function flush(){ return new Promise(resolve => setTimeout(resolve, 0)); }

const trail = { id:'demo-loop', name:'Demo Loop' };

describe('pop-ups over the trail page', () => {
  beforeEach(() => {
    jest.resetModules();
    document.body.innerHTML = '<button id="opener">Open</button>';
    document.head.innerHTML = '';
    window.DoloPawsAuth = { currentUser:{ uid:'user-1' } };
    require('./trail-popups.js');
  });

  afterEach(() => {
    const open = window.OrmaPopup.current();
    if(open) open.close();
    delete window.DoloPawsCommunity;
    delete window.DoloPawsAuth;
    delete window.DoloPawsTrailPhotoPrep;
  });

  test('the frame is a labelled dialog that Escape and the dimmed page close', () => {
    const opener = document.getElementById('opener');
    opener.focus();
    const handle = window.OrmaPopup.open({ title:'Add a photo', sub:'Demo Loop' });
    const dialog = document.querySelector('.orma-pop');
    expect(dialog.getAttribute('role')).toBe('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(document.getElementById(dialog.getAttribute('aria-labelledby')).textContent).toBe('Add a photo');
    document.dispatchEvent(new window.KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
    expect(handle.isOpen()).toBe(false);
    expect(document.querySelector('.orma-pop')).toBeNull();
    expect(document.activeElement).toBe(opener);

    window.OrmaPopup.open({ title:'Again' });
    const scrim = document.querySelector('.orma-pop-scrim');
    scrim.dispatchEvent(new window.MouseEvent('mousedown', { bubbles:true }));
    scrim.dispatchEvent(new window.MouseEvent('click', { bubbles:true }));
    expect(document.querySelector('.orma-pop')).toBeNull();
  });

  test('a review goes through the moderated API and ends on a thank-you', async () => {
    const setReview = jest.fn().mockResolvedValue({ ok:true });
    window.DoloPawsCommunity = { setReview };
    const localWrite = jest.spyOn(Storage.prototype, 'setItem');
    window.OrmaTrailPopups.review(trail, 0);
    const submit = document.querySelector('[data-review-submit]');
    expect(submit.disabled).toBe(true);
    document.querySelector('[data-rate="4"]').click();
    const text = document.querySelector('[data-review-text]');
    text.value = 'Good route';
    text.dispatchEvent(new window.Event('input'));
    expect(submit.disabled).toBe(false);
    submit.click();
    await flush();
    await flush();
    expect(setReview).toHaveBeenCalledWith('demo-loop', 4, 'Good route', null);
    expect(localWrite).not.toHaveBeenCalled();
    // The panel's title says it is sent; the body thanks, without repeating it.
    expect(document.querySelector('.orma-pop__sent').textContent).toContain('Thank you');
    expect(document.querySelector('.orma-pop__sent').textContent).toContain('Your review appears here once we have checked it.');
    localWrite.mockRestore();
  });

  test('a rating tapped on the trail page arrives already chosen', () => {
    window.OrmaTrailPopups.review(trail, 5);
    expect(document.querySelectorAll('[data-rate].on')).toHaveLength(5);
    expect(document.querySelector('[data-review-word]').textContent).toBe('Loved it');
  });

  test('what was typed is still there after closing by accident', () => {
    const first = window.OrmaTrailPopups.review(trail, 3);
    const text = document.querySelector('[data-review-text]');
    text.value = 'Half a sentence';
    text.dispatchEvent(new window.Event('input'));
    first.close();
    window.OrmaTrailPopups.review(trail, 0);
    expect(document.querySelector('[data-review-text]').value).toBe('Half a sentence');
    expect(document.querySelectorAll('[data-rate].on')).toHaveLength(3);
  });

  test('a failed review keeps the pop-up open and says why', async () => {
    window.DoloPawsCommunity = { setReview:jest.fn().mockResolvedValue({ ok:false, message:'Verify your email first.' }) };
    window.OrmaTrailPopups.review({ id:'other-loop', name:'Other' }, 2);
    const text = document.querySelector('[data-review-text]');
    text.value = 'Rough';
    text.dispatchEvent(new window.Event('input'));
    document.querySelector('[data-review-submit]').click();
    await flush();
    const status = document.querySelector('[data-pop-status]');
    expect(status.hidden).toBe(false);
    expect(status.textContent).toBe('Verify your email first.');
    expect(document.querySelector('.orma-pop__sent')).toBeNull();
  });

  test('photos are prepared, sent for checking and counted', async () => {
    const addTrailPhoto = jest.fn().mockResolvedValue({ ok:true });
    window.DoloPawsCommunity = { addTrailPhoto };
    window.DoloPawsTrailPhotoPrep = { prepare:jest.fn().mockResolvedValue('data:image/jpeg;base64,YQ==') };
    window.OrmaTrailPopups.photo({ id:'photo-loop', name:'Photo Loop' });
    const submit = document.querySelector('[data-photo-submit]');
    expect(submit.disabled).toBe(true);
    expect(document.querySelector('[data-photo-count]').textContent).toBe('Up to 4 photos.');
    const input = document.querySelector('[data-photo-input]');
    Object.defineProperty(input, 'files', { configurable:true, value:[{ name:'a.jpg' }, { name:'b.jpg' }] });
    input.dispatchEvent(new window.Event('change'));
    await flush();
    await flush();
    expect(document.querySelectorAll('.orma-pop__thumb')).toHaveLength(2);
    expect(document.querySelector('[data-photo-count]').textContent).toBe('2 of 4 photos added.');
    expect(submit.textContent).toBe('Submit 2 photos');
    document.querySelector('[data-photo-caption]').value = 'Bridge at km 2';
    submit.click();
    await flush();
    await flush();
    expect(addTrailPhoto).toHaveBeenCalledTimes(2);
    expect(addTrailPhoto).toHaveBeenCalledWith('photo-loop', 'data:image/jpeg;base64,YQ==', 'Bridge at km 2');
    expect(document.querySelector('.orma-pop__sent').textContent).toContain('once we have checked');
  });
});

describe('where the pop-ups are opened from', () => {
  test('the trail page opens them instead of leaving for another page', () => {
    const reports = source('trail-reports.js');
    expect(reports).toContain('window.OrmaTrailPopups.photo(trail');
    expect(reports).toContain('window.OrmaTrailPopups.review(trail');
    expect(reports).toContain('window.OrmaHazardReporter.open()');
    expect(reports).not.toContain('window.location.href =');
  });

  test.each([
    ['trail-report.html', 'report'],
    ['photo-upload.html', 'photo'],
    ['reviews.html', 'review'],
  ])('%s sends old links to the trail with the pop-up showing', (file, kind) => {
    const html = source(file);
    expect(html).toContain(`var kind='${kind}'`);
    expect(html).toContain("'trail.html?id='+encodeURIComponent(trail)");
    expect(html).toContain('window.location.replace(to)');
    expect(html).toContain('noindex');
    // The name from the address is only compared with the known names, never
    // used to look a function up (CodeQL js/unvalidated-dynamic-method-call).
    expect(source('trail-reports.js')).toMatch(new RegExp(`if \\(wantedKind === '${kind}'\\) open`));
    expect(source('trail-reports.js')).not.toContain('openers.get(');
  });

  test('the bundle carries photo preparation and the pop-ups before the trail actions', () => {
    const { expectBundledBefore, expectTrailBundleLoaded } = require('./test-support/trail-runtime.js');
    expectTrailBundleLoaded();
    expectBundledBefore('trail-photo-prep.js', 'trail-popups.js');
    expectBundledBefore('trail-popups.js', 'trail-reports.js');
  });
});

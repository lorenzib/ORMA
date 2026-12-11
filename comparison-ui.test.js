const fs = require('fs');
const path = require('path');

function source(file){
  return fs.readFileSync(path.join(__dirname, file), 'utf8');
}

describe('Trail comparison journey', () => {
  const page = source('compare.html');
  const controller = source('compare-page.js');
  const trail = source('trail.js');
  const trailBlueprint = source('trail-blueprint.js');
  const mobileNav = source('mobile-nav.js');

  // One Explore screen (owner, 11 Dec 2026): the Trails page is retired and the
  // tick and tray live on the list on the homepage (script.js), the only list.
  describe('the list offers two-to-three trail selection', () => {
    const script = source('script.js');
    const api = require('./comparison-state.js');
    const TRAILS = ['alpha-loop', 'bravo-loop', 'charlie-loop', 'delta-loop'].map(id => ({ id, name:id.replace('-loop', '') }));

    // The list's own functions, run as written, with the page around them stood in.
    function listFunction(name){
      const start = script.indexOf(`function ${name}(`);
      if(start < 0) throw new Error(`${name} not found in script.js`);
      let depth = 0;
      for(let i = script.indexOf('{', start); i < script.length; i++){
        if(script[i] === '{') depth++;
        else if(script[i] === '}' && --depth === 0) return script.slice(start, i + 1);
      }
      throw new Error(`${name} is not closed`);
    }
    function list(selected){
      const redrawn = jest.fn();
      const tx = (text, params = {}) => text.replace(/\{(\w+)\}/g, (all, key) => params[key]);
      const make = new Function('window', 'document', 'localStorage', 'trails', 'tx', 'trailDisplayName', 'renderReturningHomepage', `
        let liCompareIds = [];
        ${listFunction('liCompareButtonHtml')}
        ${listFunction('liRenderCompareTray')}
        return { button:liCompareButtonHtml, tray:liRenderCompareTray, set(ids){ liCompareIds = ids; }, ids(){ return liCompareIds; } };`);
      const page = make({ DoloPawsComparisonState:api }, document, localStorage, TRAILS, tx, trail => trail.name, redrawn);
      page.set(selected);
      return { page, redrawn };
    }
    const tick = html => { const holder = document.createElement('div'); holder.innerHTML = html; return holder.firstElementChild; };

    beforeEach(() => { document.body.innerHTML = ''; localStorage.clear(); });

    test('each row has a Compare tick that says whether it is on', () => {
      const { page } = list(['alpha-loop']);
      const on = tick(page.button(TRAILS[0], false));
      const off = tick(page.button(TRAILS[1], false));
      expect(on.className).toBe('li-compare');
      expect(on.textContent).toBe('Compare');
      expect(on.dataset.compareId).toBe('alpha-loop');
      expect(on.getAttribute('aria-pressed')).toBe('true');
      expect(off.getAttribute('aria-pressed')).toBe('false');
      expect(off.disabled).toBe(false);
    });

    test('a fourth trail cannot be ticked, and the three chosen can still be unticked', () => {
      expect(api.MAX_TRAILS).toBe(3);
      const { page } = list(['alpha-loop', 'bravo-loop', 'charlie-loop']);
      expect(tick(page.button(TRAILS[3], false)).disabled).toBe(true);
      expect(tick(page.button(TRAILS[0], false)).disabled).toBe(false);
    });

    test('the app cards have no tick', () => {
      expect(list([]).page.button(TRAILS[0], true)).toBe('');
    });

    test('no tray until something is ticked; one trail asks for one more', () => {
      const none = list([]);
      none.page.tray(null);
      expect(document.getElementById('compareTray')).toBeNull();

      const one = list(['alpha-loop']);
      one.page.tray(null);
      const tray = document.getElementById('compareTray');
      expect(tray.className).toBe('compare-tray');
      expect(tray.hidden).toBe(false);
      expect(tray.querySelector('strong').textContent).toBe('1 of 3 selected');
      expect(tray.querySelector('.compare-tray__names').textContent).toBe('alpha');
      const go = tray.querySelector('.compare-tray__go');
      expect(go.getAttribute('aria-disabled')).toBe('true');
      expect(go.textContent).toBe('Choose 1 more');
    });

    test('two trails open the comparison, with the way back', () => {
      const { page } = list(['alpha-loop', 'bravo-loop']);
      page.tray(null);
      const go = document.querySelector('#compareTray .compare-tray__go');
      expect(go.getAttribute('aria-disabled')).toBe('false');
      expect(go.textContent).toBe('Compare trails');
      const [file, query] = go.getAttribute('href').split('?');
      expect(file).toBe('compare.html');
      const sent = new URLSearchParams(query);
      expect(sent.get('ids')).toBe('alpha-loop,bravo-loop');
      // The Compare page's way back is the old address, which forwards to the list.
      expect(sent.get('from')).toBe('browse-trails.html');
    });

    test('Clear empties the choice in this browser and redraws the list', () => {
      api.save(localStorage, ['alpha-loop', 'bravo-loop']);
      const { page, redrawn } = list(['alpha-loop', 'bravo-loop']);
      page.tray({ name:'Teo' });
      document.querySelector('#compareTray .compare-tray__clear').click();
      expect(page.ids()).toEqual([]);
      expect(api.load(localStorage)).toEqual([]);
      expect(redrawn).toHaveBeenCalledWith({ name:'Teo' });
      // Redrawn with nothing ticked, the tray hides.
      page.tray(null);
      expect(document.getElementById('compareTray').hidden).toBe(true);
    });

    test('the list wires the tick to the shared state, kept across visits', () => {
      const index = source('index.html');
      expect(index.indexOf('<script src="comparison-state.js')).toBeGreaterThan(-1);
      expect(index.indexOf('<script src="comparison-state.js')).toBeLessThan(index.indexOf('<script src="script.js'));
      expect(script).toContain('liCompareIds = window.DoloPawsComparisonState.load(localStorage, trails.map(trail => trail.id));');
      expect(script).toContain('liCompareIds = api.toggle(liCompareIds, button.dataset.compareId);');
      expect(script).toContain('api.save(localStorage, liCompareIds);');
      // A tick is not a click on the row: the row opens the trail page.
      const wiring = script.slice(script.indexOf("listEl.querySelectorAll('.li-compare')"), script.indexOf('liRenderCompareTray(profile);'));
      expect(wiring).toContain('event.stopPropagation();');
    });
  });

  test('comparison includes every decision row and an explicit unknown state', () => {
    [
      'Match for {name}', 'Reasons & cautions', 'Distance', 'Climb',
      'Time', 'Steepness', 'Exposure', 'Shade', 'Heat', 'Water',
      'Surface hazards', 'Dog rules', 'Verification',
    ].forEach(label => expect(controller).toContain(label));
    expect(page).toContain('.compare-cell--unknown');
    // The intro names the word the unknown cells actually show ("Not listed").
    expect(page).toContain('“Not listed” means ORMA does not have that fact yet');
    // The row label already says what is missing; the cell says only "Not listed".
    expect(source('comparison-model.js')).toContain("cell(tx('Not listed'), 'unknown')");
  });

  test('a reader with no dog sees a match for a medium dog, not "for Medium dog"', () => {
    expect(controller).toContain("name:tx('Medium dog'), general:true");
    expect(controller).toContain('activeProfile.name && !activeProfile.general');
    expect(controller).toContain("tx('Match for a medium dog')");
  });

  test('uses the same wide responsive canvas as Collections', () => {
    expect(page).toContain('class="compare-hero section-page-head content-canvas browse-canvas-head"');
    expect(page).toContain('class="compare-wrap section-page-wrap content-canvas browse-canvas-wrap"');
  });

  test('mobile comparison scrolls with sticky labels', () => {
    expect(page).toContain('@media(max-width:700px)');
    expect(page).toContain('.compare-scroll{overflow-x:auto');
    expect(page).toContain('.compare-label{position:sticky;left:0');
    expect(controller).toContain('tabindex="0"');
  });

  test('users can remove a trail, open details, and return to comparison', () => {
    expect(controller).toContain('data-remove-id=');
    expect(controller).toContain('stateApi.toggle(selectedIds, button.dataset.removeId)');
    // The link carries the return target, and names the trail by its readable
    // slug rather than its raw id. Asserted as two facts instead of one exact
    // expression, so wrapping the id in the slug resolver does not read as a
    // broken journey.
    expect(controller).toContain('&from=${encodeURIComponent(compareReturn)}');
    expect(controller).toContain('slugFor(entry.id)');
    expect(trail).toMatch(/browse-trails\|compare\|saved\|journal/);
    expect(trail).toContain("returnTarget.startsWith('compare.html') ? tx('Back to comparison')");
    expect(trailBlueprint).toContain("/^browse-trails\\.html(?:[?#]|$)/");
    expect(mobileNav).toContain("f === 'compare.html'");
  });
});

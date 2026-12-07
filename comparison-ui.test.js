const fs = require('fs');
const path = require('path');

function source(file){
  return fs.readFileSync(path.join(__dirname, file), 'utf8');
}

describe('Trail comparison journey', () => {
  const browse = source('browse-trails.html');
  const page = source('compare.html');
  const controller = source('compare-page.js');
  const trail = source('trail.js');
  const trailBlueprint = source('trail-blueprint.js');
  const mobileNav = source('mobile-nav.js');

  test('Browse exposes persistent two-to-three trail selection', () => {
    expect(browse).toContain('data-compare-id="${esc(t.id)}"');
    expect(browse).toContain('compareApi.MAX_TRAILS');
    expect(browse).toContain("ready = selected.length >= 2");
    expect(browse).toContain('comparison-state.js');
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

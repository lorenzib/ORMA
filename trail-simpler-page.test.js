/**
 * The simpler trail page (21 Nov review, approved mock-ups): the Save heart
 * beside the name, the verdict in words, four facts, two actions plus More,
 * the photo credit as a caption and one Layers icon.
 */
const fs = require('fs');
const path = require('path');

const read = (file) => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('the simpler trail page', () => {
  const html = require('./test-support/trail-page-source')();
  const trail = read('trail.js');
  const blueprint = read('trail-blueprint.js');
  const recommendation = read('trail-recommendation.js');
  const phrasesIt = read('i18n-phrases-it.js');

  test('four facts: Distance, Time, Climb and Steepness', () => {
    // The header's steepness reads the same grade as the dog-fit card (4 Dec).
    expect(trail).toContain('adapters.sustainedTerrainRank(t)');
    expect(trail).toContain("[window.t('trail.fact.steep.gentle'), window.t('trail.fact.steep.moderate'), window.t('trail.fact.steep.steep')][Math.max(0, Math.min(2, steepRank))]");
    expect(trail).toContain("tx('Time')");
    expect(trail).toContain("tx('Climb')");
    expect(trail).toContain("tx('Steepness')");
    expect(trail).not.toContain("window.t('trail.fact.difficulty')");
    expect(trail).not.toContain("window.t('trail.fact.high')");
  });

  test('the time fits a quarter of the row', () => {
    expect(trail).toContain('function compactHours(value)');
    expect(trail).toContain("+ ' h'");
  });

  test('the verdict shows its words and its score (owner, 10 Dec)', () => {
    expect(recommendation).toContain('td2-verdict-pill');
    expect(recommendation).toContain('td2-verdict-score');
  });

  test('out of season, Save leads and Record moves into More', () => {
    expect(html).toContain('id="tdSaveForSeason"');
    expect(html).toContain('id="tdMoreRecord"');
    expect(blueprint).toContain("seasonForActions.backInSeason(t.season, new Date().getMonth() + 1)");
    // The label is "Saved" / "Save", without the month (owner, 15 Dec 2026).
    expect(blueprint).toContain("esc(saved ? tx('Saved') : tx('Save'))");
    expect(blueprint).not.toContain("Save for {month}");
    expect(blueprint).not.toContain("Saved for {month}");
    expect(html).toContain('html.td-out-of-season:not(.orma-app) .td2-hero .td2-actrow>#heroStartHike{display:none;}');
    expect(phrasesIt).toContain('"Save": "Salva"');
    expect(phrasesIt).toContain('"Saved": "Salvato"');
    expect(phrasesIt).not.toContain('"Save for {month}"');
  });

  test('More is a bottom sheet on phones', () => {
    expect(html).toContain('.td2-hero .td2-more-menu{position:fixed;top:auto;left:0;right:0;bottom:0;');
    expect(html).toContain('.td2-hero:has(.td2-more[open]){z-index:95;}');
  });

  test('Save is a heart icon with its words in the label', () => {
    expect(html).toContain('<button id="detailSaveBtn" class="td2-save-icon"');
    expect(trail).toContain("saveBtn.setAttribute('aria-label', saveLabel);");
    expect(trail).toContain("saveBtn.setAttribute('aria-pressed', String(!!isFav));");
  });

  test('no Layers button on the map: one button shows water, huts and food', () => {
    // Owner, 15 Dec 2026 (option L).
    expect(html).not.toContain('id="detailLayersBtn"');
    expect(html).not.toContain('id="detailLayersPanel"');
    expect(trail).toContain("detailsBtn.id = 'mapDetailsBtn';");
  });
});

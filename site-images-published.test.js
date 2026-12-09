'use strict';

// images/brand and images/social/instagram are left out of the published site
// (_config.yml). A stylesheet or page that points into them shows nothing live:
// the footer's faded paw did exactly that on 9 Dec.
const fs = require('fs');
const path = require('path');

const UNPUBLISHED = /images\/(?:brand|social\/instagram)\//;

describe('site images', () => {
  test('no stylesheet or top-level page uses an image the site does not publish', () => {
    const files = fs.readdirSync(__dirname).filter(f => /\.(css|html)$/.test(f));
    const bad = files.filter(f => UNPUBLISHED.test(fs.readFileSync(path.join(__dirname, f), 'utf8')));
    expect(bad).toEqual([]);
  });

  test('the paw used on the site is a published file', () => {
    expect(fs.existsSync(path.join(__dirname, 'images/orma-paw-mark.png'))).toBe(true);
    expect(fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8')).toContain("url('images/orma-paw-mark.png')");
  });
});

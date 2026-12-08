// ORMA shows its own icons (orma-icons.js), never emoji: on an iPhone an
// emoji is drawn in Apple's style, on Android in Google's, so the same page
// would look different on each. Plain marks (✓ ✕ ★ ➤) are text, not emoji.
const fs = require('fs');
const path = require('path');

const FILES = [
  'i18n.js', 'i18n-phrases-it.js', 'basemap-poi-click.js', 'explore-map.js',
  'walk-card.js', 'hike-mode.js', 'trail.js', 'trail-reports.js',
  'trail-hazards.js', 'dog-passport.js', 'mobile-nav.js', 'app-walk-done.js',
  'script.js', 'styles.css', 'index.html', 'journal.html', 'browse-trails.html',
];
const EMOJI = /(?![✓✕★☆♡➤✦])(?:ℹ️|⭐|[☀-➿]|[\u{1F000}-\u{1FAFF}])/u;

describe('no emoji on the site', () => {
  test.each(FILES)('%s shows no emoji', (file) => {
    const lines = fs.readFileSync(path.join(__dirname, file), 'utf8').split('\n')
      .filter(line => !/console\.(log|error|warn)/.test(line))
      .filter(line => EMOJI.test(line));
    expect(lines).toEqual([]);
  });
});

// The generated page a walk's words come from: title, description, season
// tags, photo credit and the text in the About card. Since 10 Dec 2026 a walk's
// address (trails/<slug>.html, it/trails/<slug>.html) serves the app trail page
// carrying these words (fullTrailPage in scripts/generate-trail-pages.js);
// tests that check what the generator writes about a walk read it here.
const { summaryPage } = require('../scripts/generate-trail-pages');

module.exports = (slug, lang = 'en') => summaryPage(slug, lang);

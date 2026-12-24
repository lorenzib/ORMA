'use strict';

const fs = require('fs');
const path = require('path');

// A guest who opened an Italian link had no way back to English: the header
// toggle went in the 2026-07 design pass and Account settings needs a login.
describe('a guest can change language from the footer', () => {
  const i18n = fs.readFileSync(path.join(__dirname, 'i18n.js'), 'utf8');

  test('every page gets the switch when the translations load', () => {
    expect(i18n).toMatch(/function init\(\)\{\s+try \{[^}]*italianLegalTwin[^}]*\}[^}]*\} catch \(e\) \{\}\s+applyTranslations\(\);\s+routeToItalianCopies\(\);\s+injectFooterLanguage\(\);/);
    expect(i18n).toContain("btn.textContent = other === 'it' ? 'Italiano' : 'English';");
  });

  test('English from an /it/ page opens its English twin, not a reload', () => {
    // An /it/ page forces Italian on load, so reloading it would undo the choice.
    expect(i18n).toContain("if (next === 'en' && /^\\/it\\//.test(path))");
    expect(i18n).toContain("location.href = path.replace(/^\\/it\\//, '/') + location.search + location.hash;");
  });
});

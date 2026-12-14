'use strict';

// Owner, 10 Dec 2026: a guest dog removed on the homepage kept coming back,
// and "Save {name}'s profile" opened the full log-in page instead of a pop-up.
const fs = require('fs');
const path = require('path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');

describe('guest dog can be removed for good', () => {
  const src = read('homepage-dog-first.js');

  test('Change dog offers Remove {name}, which forgets the device dog and its sign-up draft', () => {
    expect(src).toContain("t('hp.df.remove', 'Remove {name}', { name: existing.name })");
    expect(src).toMatch(/clearDogDraft\(localStorage, \{ removeLocalDraft: true \}\)/);
    expect(src).toMatch(/localStorage\.removeItem\(KEY\)/);
    expect(src).toMatch(/localStorage\.removeItem\('dolopaws-dog-draft'\)/);
  });

  test('a new name starts a new dog instead of carrying the old one over', () => {
    expect(src).toContain("var base = existing && existing.name === (name || existing.name) ? existing : {};");
  });

  test('both languages have the words', () => {
    const i18n = read('i18n.js');
    expect(i18n).toContain("'hp.df.remove': 'Remove {name}',");
    expect(i18n).toContain("'hp.df.remove': 'Rimuovi {name}',");
  });
});

describe('sign-up asked mid-task opens as a pop-up', () => {
  const auth = read('auth-ui.js');
  const css = read('styles.css');

  // Owner, 14 Dec 2026: Log in is the same pop-up as Create your account.
  test('sign up and log in are both a pop-up unless told otherwise', () => {
    expect(auth).toContain("popup = !(options && options.popup === false);");
    expect(auth).toContain("signupWords = null; emailFormOpen = false; popup = true; openModal();");
    expect(auth).toContain('let popup = true;');
    expect((auth.match(/popup = !\(options && options\.popup === false\);/g) || []).length).toBe(2);
    expect(auth).not.toContain('popup = !!(options && options.popup);');
    expect(auth).toContain("modal.classList.toggle('auth-modal--popup', popup);");
  });

  test('a click beside the pop-up closes it', () => {
    expect(auth).toContain("if(popup && e.target === modal) closeModal();");
  });

  test('card on computers, sheet from the bottom on phones', () => {
    expect(css).toMatch(/\.auth-modal-redesign\.auth-modal--popup\.modal-overlay:not\(\[hidden\]\)\{display:flex;align-items:center;justify-content:center;\}/);
    expect(css).toMatch(/\.auth-modal-redesign\.auth-modal--popup \.modal\{max-width:none;max-height:92vh;[^}]*border-radius:16px 16px 0 0;\}/);
  });

  test('the banner asks with the dog name, like the Trails page card', () => {
    expect(read('mobile-nav.js')).toMatch(/title: pending \? copy\('mobile\.banner\.save', 'Save \{name\}’s profile'/);
  });
});

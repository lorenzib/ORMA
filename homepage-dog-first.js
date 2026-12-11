// Dog first (owner, 4 Dec 2026). A guest with no dog on this device is asked
// the dog's name, then its size and age, on the homepage photo. The answer is
// kept on the device as the guest dog (dolopaws-pending-dog-profile, the same
// shape the dog wizards write) and the Trails page opens, scored for that dog.
// The account comes later, from "Save {name}'s profile".
(function () {
  'use strict';
  var root = document.getElementById('newCustomerHomepage');
  var box = document.getElementById('hpDogFirst');
  if (!root || !box) return;

  var KEY = 'dolopaws-pending-dog-profile';
  var WEIGHT = { small: '5-10', medium: '15-20', large: '30-40' };
  var AGE = { puppy: 'u1', adult: '3-4', senior: '9-10' };

  var nameStep = document.getElementById('hpDfNameStep');
  var aboutStep = document.getElementById('hpDfAboutStep');
  var nameInput = document.getElementById('hpDfName');
  var hello = document.getElementById('hpDfHello');
  var sizeQ = document.getElementById('hpDfSizeQ');
  var ageQ = document.getElementById('hpDfAgeQ');
  var showBtn = document.getElementById('hpDfShow');
  var later = document.getElementById('hpDfLater');

  function t(key, fallback, vars) {
    var s = typeof window.t === 'function' ? window.t(key, vars) : key;
    if (s === key) {
      s = fallback;
      if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
    }
    return s;
  }

  // Each line has a named and an unnamed version: Italian cannot just put
  // "il tuo cane" where the name goes ("di Teo" but "del tuo cane").
  function line(key, fallback, anonFallback, name) {
    return name ? t(key, fallback, { name: name }) : t(key + '.anon', anonFallback);
  }

  function currentDog() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || 'null');
      return d && typeof d === 'object' && typeof d.name === 'string' && d.name.trim() ? d : null;
    } catch (e) { return null; }
  }

  function paintAbout(name) {
    hello.textContent = name ? t('hp.df.hello', 'Great, {name}\u2019s coming!', { name: name }) : t('hp.df.hello.anon', 'Great, let\u2019s go!');
    sizeQ.textContent = line('hp.df.sizeQ', 'What size is {name}?', 'What size is your dog?', name);
    ageQ.textContent = line('hp.df.ageQ', 'And {name}’s age?', 'And your dog’s age?', name);
    showBtn.textContent = line('hp.df.show', 'Show {name}’s walks', 'Show your dog’s walks', name);
    later.textContent = line('hp.df.later', 'Add more about {name} any time.', 'Add more about your dog any time.', name);
  }

  function picked(group) {
    var input = aboutStep.querySelector('input[name="' + group + '"]:checked');
    return input ? input.value : '';
  }

  function pick(group, value) {
    var input = aboutStep.querySelector('input[name="' + group + '"][value="' + value + '"]');
    if (input) input.checked = true;
  }

  // "Change" on the Trails page comes back here with the dog filled in.
  var existing = currentDog();
  if (existing && !box.hidden) {
    var anonNames = [t('hp.wizard.yourDogCap', 'Your dog'), 'Your dog', 'Il tuo cane'];
    if (anonNames.indexOf(existing.name) === -1) nameInput.value = existing.name;
    var size = existing.weightBand === '5-10' || existing.weightBand === 'u5' ? 'small'
      : existing.weightBand === '15-20' || existing.weightBand === '10-15' ? 'medium' : existing.weightBand ? 'large' : '';
    if (size) pick('hpDfSize', size);
    var age = existing.ageBand === 'u1' ? 'puppy' : existing.ageBand === '9-10' || existing.ageBand === '11-12' || existing.ageBand === '13plus' ? 'senior' : existing.ageBand ? 'adult' : '';
    if (age) pick('hpDfAge', age);
  }

  // A guest can take their dog off this device (owner, 10 Dec 2026: a dog
  // removed here kept coming back, because clearing the name box saved
  // nothing). The link forgets the device dog and any sign-up draft of it,
  // then the homepage asks the question again with an empty box.
  if (existing && !box.hidden) {
    var anon = [t('hp.wizard.yourDogCap', 'Your dog'), 'Your dog', 'Il tuo cane'].indexOf(existing.name) !== -1;
    var remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'hp-df-remove';
    remove.id = 'hpDfRemove';
    remove.textContent = anon ? t('hp.df.remove.anon', 'Remove your dog') : t('hp.df.remove', 'Remove {name}', { name: existing.name });
    remove.addEventListener('click', function () {
      var ctx = window.DoloPawsGuestContext;
      try {
        if (ctx && typeof ctx.clearDogDraft === 'function') ctx.clearDogDraft(localStorage, { removeLocalDraft: true });
        localStorage.removeItem(KEY);
        localStorage.removeItem('dolopaws-dog-draft');
      } catch (err) {}
      existing = null;
      window.location.replace(window.location.pathname.indexOf('/it/') === 0 ? '/it/' : '/');
    });
    nameStep.appendChild(remove);
  }

  nameStep.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = nameInput.value.trim().slice(0, 40);
    paintAbout(name);
    nameStep.hidden = true;
    aboutStep.hidden = false;
    hello.focus({ preventScroll: true });
  });

  aboutStep.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = nameInput.value.trim().slice(0, 40);
    var size = picked('hpDfSize') || 'medium';
    var age = picked('hpDfAge') || 'adult';
    // Keep what the full wizard or an earlier visit said about the dog
    // (energy, heat, steep ground); only name, size and age come from here.
    var base = existing && existing.name === (name || existing.name) ? existing : {};
    var profile = {
      name: name || t('hp.wizard.yourDogCap', 'Your dog'),
      breed: base.breed || '',
      fitness: base.fitness || (age === 'senior' ? 'low' : 'moderate'),
      dob: null,
      ageBand: AGE[age],
      weightBand: WEIGHT[size],
      conditions: Array.isArray(base.conditions) ? base.conditions : [],
      healthNotes: base.healthNotes || '',
      jointIssues: !!base.jointIssues,
      heatIssues: !!base.heatIssues,
      behaviour: base.behaviour && typeof base.behaviour === 'object' ? base.behaviour : {},
      steepnessLimit: typeof base.steepnessLimit === 'number' ? base.steepnessLimit : null,
    };
    try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (err) {}
    window.location.href = 'index.html?view=explore';
  });

})();

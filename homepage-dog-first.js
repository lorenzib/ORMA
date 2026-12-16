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

  // The optional health line (owner, 16 Dec 2026). Each box is a condition the
  // score reads; the note under the boxes says what the ticks will change.
  var health = document.getElementById('hpDfHealth');
  var effect = document.getElementById('hpDfEffect');
  function tickedConditions() {
    return Array.prototype.map.call(aboutStep.querySelectorAll('input[name="hpDfCond"]:checked'), function (i) { return i.value; });
  }
  function effectLines(codes) {
    var has = function (c) { return codes.indexOf(c) !== -1; };
    var out = [];
    if (has('joints') || has('recovering')) out.push(t('hp.df.fx.joints', 'Shorter, gentler walks; long descents count more.'));
    else if (has('cardiac') || has('overweight')) out.push(t('hp.df.fx.heart', 'Shorter walks with less climb.'));
    if (has('heat') || has('cardiac') || has('overweight')) out.push(t('hp.df.fx.heat', 'Hot, shadeless walks score lower.'));
    if (has('vision')) out.push(t('hp.df.fx.vision', 'Exposed or narrow paths score lower.'));
    return out;
  }
  function paintEffect() {
    if (!effect) return;
    var lines = effectLines(tickedConditions());
    effect.textContent = lines.join(' ');
    effect.hidden = !lines.length;
  }
  if (health) health.addEventListener('change', paintEffect);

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
    // What the dog already has is ticked, and the line opens to show it.
    var had = Array.isArray(existing.conditions) ? existing.conditions : [];
    had.forEach(function (code) {
      var box = aboutStep.querySelector('input[name="hpDfCond"][value="' + (code === 'back' ? 'joints' : code) + '"]');
      if (box) box.checked = true;
    });
    if (health && tickedConditions().length) { health.open = true; paintEffect(); }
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
    // (energy, steep ground); name, size, age and health come from here.
    var base = existing && existing.name === (name || existing.name) ? existing : {};
    // The boxes are the dog's conditions now. "Joints or back" is one box; a
    // dog that had "back" from the fuller profile keeps it while it is ticked.
    var conditions = tickedConditions();
    if (conditions.indexOf('joints') !== -1 && Array.isArray(base.conditions) && base.conditions.indexOf('back') !== -1) conditions.push('back');
    var profile = {
      name: name || t('hp.wizard.yourDogCap', 'Your dog'),
      breed: base.breed || '',
      fitness: base.fitness || (age === 'senior' ? 'low' : 'moderate'),
      dob: null,
      ageBand: AGE[age],
      weightBand: WEIGHT[size],
      conditions: conditions,
      healthNotes: base.healthNotes || '',
      jointIssues: conditions.indexOf('joints') !== -1 || conditions.indexOf('back') !== -1,
      heatIssues: conditions.indexOf('heat') !== -1,
      behaviour: base.behaviour && typeof base.behaviour === 'object' ? base.behaviour : {},
      steepnessLimit: typeof base.steepnessLimit === 'number' ? base.steepnessLimit : null,
    };
    try { localStorage.setItem(KEY, JSON.stringify(profile)); } catch (err) {}
    window.location.href = './?view=explore';
  });

})();

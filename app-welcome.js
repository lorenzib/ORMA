// The iPhone app's first launch. Shown once, over Explore and its tab bar.
// Dog first, as the website (owner, 4 Dec 2026): the first screen asks the
// dog's name; the next asks size and age, then Explore opens scored for that
// dog. "Look around first" and "I already have an account" stay on the first
// screen. The dog is kept on the phone the same way the homepage keeps it
// (dolopaws-pending-dog-profile, the shape of homepage-dog-first.js), so a
// later sign-up moves it to the account. Energy, heat and chairlifts keep the
// defaults and can be set later in You.
// scripts/build-app.js adds this script to the app's index.html only; the
// website never loads it. The look is in app-shell.css under .app-welcome.
(function(){
  if(window.__ormaAppWelcome) return;
  window.__ormaAppWelcome = true;

  const SEEN_KEY = 'orma-app-welcomed';
  const DOG_KEY = 'dolopaws-pending-dog-profile';
  const PHOTO = 'images/lago-di-carezza.webp';
  // As homepage-dog-first.js: the weight band and age band each answer is scored as.
  const SIZES = [
    { v:'small', key:'hp.df.small', text:'Small', subKey:'hp.df.smallSub', sub:'up to 10 kg', band:'5-10' },
    { v:'medium', key:'hp.df.medium', text:'Medium', subKey:'hp.df.mediumSub', sub:'10 to 25 kg', band:'15-20' },
    { v:'large', key:'hp.df.large', text:'Large', subKey:'hp.df.largeSub', sub:'over 25 kg', band:'30-40' },
  ];
  const AGES = [
    { v:'puppy', key:'hp.df.puppy', text:'Puppy', subKey:'hp.df.puppySub', sub:'under 1', band:'u1' },
    { v:'adult', key:'hp.df.adult', text:'Adult', subKey:'hp.df.adultSub', sub:'1 to 8', band:'3-4' },
    { v:'senior', key:'hp.df.senior', text:'Senior', subKey:'hp.df.seniorSub', sub:'9 and up', band:'9-10' },
  ];

  // The optional health line, as on the homepage (owner, 16 Dec 2026): the
  // same boxes, codes and words as homepage-dog-first.js.
  const CONDITIONS = [
    { v:'joints', key:'hp.df.cond.joints', text:'Joints or hips' },
    { v:'back', key:'hp.df.cond.back', text:'Back or discs' },
    { v:'recovering', key:'hp.df.cond.recovering', text:'Recovering from injury or surgery' },
    { v:'cardiac', key:'hp.df.cond.cardiac', text:'Heart condition' },
    { v:'overweight', key:'hp.df.cond.overweight', text:'Overweight' },
    { v:'heat', key:'hp.df.cond.heat', text:'Struggles in heat, flat-nosed' },
    { v:'vision', key:'hp.df.cond.vision', text:'Poor sight or hearing' },
    { v:'breathing', key:'hp.df.cond.breathing', text:'Breathing condition' },
    { v:'underweight', key:'hp.df.cond.underweight', text:'Underweight' },
  ];

  function tx(text, vars){
    const i18n = window.DoloPawsI18n;
    if(i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  const label = (key, fallback) => {
    const value = typeof window.t === 'function' ? window.t(key) : '';
    return value && value !== key ? value : fallback;
  };
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
  }[ch]));
  function stored(key){
    try { return window.localStorage.getItem(key); } catch(error){ return null; }
  }
  function store(key, value){
    try { window.localStorage.setItem(key, value); return true; } catch(error){ return false; }
  }

  // Once per phone, and never for someone who already has a dog here or is
  // signed in.
  // "Add your dog" on the Journal tab asks for it again with ?dog=1: that
  // link used to open Explore and ask nothing (found 11 Dec 2026).
  let asked = false;
  try { asked = new URLSearchParams(window.location.search).get('dog') === '1'; } catch(error){ asked = false; }
  if(!asked && (stored(SEEN_KEY) || stored(DOG_KEY))) return;

  let root = null;
  let size = 'medium';
  let age = 'adult';
  let dogName = '';
  let conditions = [];
  let healthOpen = false;

  function effectLines(){
    const has = code => conditions.includes(code);
    const out = [];
    if(has('joints') || has('back') || has('recovering')) out.push(label('hp.df.fx.joints', 'Shorter, gentler walks; long descents count more.'));
    else if(has('cardiac') || has('overweight')) out.push(label('hp.df.fx.heart', 'Shorter walks with less climb.'));
    if(has('heat') || has('cardiac') || has('overweight') || has('breathing')) out.push(label('hp.df.fx.heat', 'Hot, shadeless walks score lower.'));
    if(has('underweight')) out.push(label('hp.df.fx.cold', 'Very cold walks score lower.'));
    if(has('vision')) out.push(label('hp.df.fx.vision', 'Exposed or narrow paths score lower.'));
    return out;
  }
  function healthBlock(){
    const lines = effectLines();
    return `<div class="app-welcome-health${healthOpen ? ' is-open' : ''}">` +
      `<button type="button" class="app-welcome-health-head" data-go="health" aria-expanded="${healthOpen}"><span><b>${esc(label('hp.df.healthQ', 'Anything we should go easy on?'))}</b>` +
      `<small>${esc(healthOpen ? label('hp.df.healthOpenSub', 'Tick what applies. Each one changes the scores.') : label('hp.df.healthSub', 'Optional: joints, heart, heat\u2026'))}</small></span><i aria-hidden="true">${healthOpen ? '\u2013' : '+'}</i></button>` +
      (healthOpen
        ? '<div class="app-welcome-conds">' + CONDITIONS.map(option => `<button type="button" class="app-welcome-cond${conditions.includes(option.v) ? ' is-on' : ''}" data-cond="${option.v}" aria-pressed="${conditions.includes(option.v)}">${esc(label(option.key, option.text))}</button>`).join('') + '</div>' +
          (lines.length ? `<p class="app-welcome-effect" aria-live="polite">${esc(lines.join(' '))}</p>` : '')
        : '') +
      '</div>';
  }
  function paintHealth(){
    const block = root && root.querySelector('.app-welcome-health');
    if(block) block.outerHTML = healthBlock();
  }

  // Each line has a named and an unnamed version (Italian: "di Teo" but
  // "del tuo cane"); the keys are the homepage's.
  function line(key, fallback, anonFallback){
    if(dogName){
      const value = typeof window.t === 'function' ? window.t(key, { name: dogName }) : '';
      return value && value !== key ? value : fallback.replace('{name}', dogName);
    }
    return label(key + '.anon', anonFallback);
  }

  function close(){
    store(SEEN_KEY, '1');
    document.body.classList.remove('app-welcome-open');
    if(root) root.remove();
    root = null;
  }

  function first(){
    root.className = 'app-welcome';
    root.innerHTML = `<div class="app-welcome-photo" style="background-image:url('${PHOTO}')">` +
        '<span class="app-welcome-brand"><img src="logo.svg?v=6" alt="">ORMA</span></div>' +
      '<form class="app-welcome-body" novalidate>' +
        `<h1 class="app-welcome-title" tabindex="-1">${esc(label('hp.df.title', 'Who\u2019s coming on the walk today?'))}</h1>` +
        `<p class="app-welcome-sub">${esc(label('hp.df.sub', 'Tell us your dog\u2019s name and we\u2019ll show you their best walks.'))}</p>` +
        `<input class="app-welcome-input is-dark" id="appWelcomeName" type="text" maxlength="40" autocomplete="off" autocapitalize="words" enterkeyhint="go" value="${esc(dogName)}" placeholder="${esc(label('hp.df.namePh', 'e.g. Luna'))}" aria-label="${esc(label('hp.df.nameAria', 'Your dog\u2019s name'))}">` +
        `<button type="submit" class="app-welcome-btn is-main" data-go="dog">${esc(label('hp.df.go', 'Show me walks'))}</button>` +
        `<button type="button" class="app-welcome-btn" data-go="look">${esc(tx('Look around first'))}</button>` +
        `<p class="app-welcome-small"><button type="button" class="app-welcome-link" data-go="login">${esc(tx('I already have an account'))}</button></p>` +
      '</form>';
    // The keyboard's Go key submits the form, the same as the button.
    root.querySelector('form').addEventListener('submit', event => { event.preventDefault(); dog(); });
    root.querySelector('.app-welcome-title').focus();
  }

  function chips(group, options, current){
    return `<div class="app-welcome-chips" role="radiogroup" aria-labelledby="appWelcome${group}Q">` +
      options.map(option => `<button type="button" role="radio" class="app-welcome-chip${option.v === current ? ' is-on' : ''}" data-${group.toLowerCase()}="${option.v}" aria-checked="${option.v === current}"><b>${esc(label(option.key, option.text))}</b><small>${esc(label(option.subKey, option.sub))}</small></button>`).join('') +
      '</div>';
  }

  function dog(){
    const input = root.querySelector('#appWelcomeName');
    if(input) dogName = input.value.trim().slice(0, 40);
    root.className = 'app-welcome is-light';
    root.innerHTML = '<div class="app-welcome-form">' +
        `<button type="button" class="app-welcome-back" data-go="back">${esc(label('hp.wizard.back', '\u2190 Back'))}</button>` +
        `<h1 class="app-welcome-title" tabindex="-1">${esc(line('hp.df.hello', 'Great, {name}\u2019s coming!', 'Great, let\u2019s go!'))}</h1>` +
        `<p class="app-welcome-q" id="appWelcomeSizeQ">${esc(line('hp.df.sizeQ', 'What size is {name}?', 'What size is your dog?'))}</p>` +
        chips('Size', SIZES, size) +
        `<p class="app-welcome-q" id="appWelcomeAgeQ">${esc(line('hp.df.ageQ', 'And {name}\u2019s age?', 'And your dog\u2019s age?'))}</p>` +
        chips('Age', AGES, age) +
        healthBlock() +
      '</div>' +
      '<div class="app-welcome-foot">' +
        `<button type="button" class="app-welcome-btn is-main" data-go="save">${esc(line('hp.df.show', 'Show {name}\u2019s walks', 'Show your dog\u2019s walks'))}</button>` +
        `<p class="app-welcome-small">${esc(line('hp.df.later', 'Add more about {name} any time.', 'Add more about your dog any time.'))}</p>` +
      '</div>';
    root.querySelector('.app-welcome-title').focus();
  }

  function saveDog(){
    const sizeBand = (SIZES.find(option => option.v === size) || SIZES[1]).band;
    const ageBand = (AGES.find(option => option.v === age) || AGES[1]).band;
    // The same shape as homepage-dog-first.js, so every guest screen and the
    // sign-up handoff read it as is.
    const profile = {
      name: dogName || label('hp.wizard.yourDogCap', 'Your dog'),
      breed: '',
      fitness: age === 'senior' ? 'low' : 'moderate',
      dob: null, ageBand,
      weightBand: sizeBand,
      conditions: conditions.slice(),
      healthNotes: '',
      jointIssues: conditions.includes('joints') || conditions.includes('back'),
      heatIssues: conditions.includes('heat'),
      behaviour: {},
      steepnessLimit: null,
    };
    store(DOG_KEY, JSON.stringify(profile));
    close();
    // Explore reads the dog when it loads.
    window.location.reload();
  }

  function pickChip(chip, attr){
    root.querySelectorAll(`[data-${attr}]`).forEach(button => {
      const on = button === chip;
      button.classList.toggle('is-on', on);
      button.setAttribute('aria-checked', String(on));
    });
  }

  function onClick(event){
    const sizeChip = event.target.closest('[data-size]');
    if(sizeChip){ size = sizeChip.dataset.size; pickChip(sizeChip, 'size'); return; }
    const ageChip = event.target.closest('[data-age]');
    if(ageChip){ age = ageChip.dataset.age; pickChip(ageChip, 'age'); return; }
    const cond = event.target.closest('[data-cond]');
    if(cond){
      const code = cond.dataset.cond;
      conditions = conditions.includes(code) ? conditions.filter(item => item !== code) : conditions.concat(code);
      paintHealth();
      return;
    }
    const go = event.target.closest('[data-go]');
    if(!go) return;
    const action = go.dataset.go;
    if(action === 'health'){ healthOpen = !healthOpen; paintHealth(); return; }
    if(action === 'dog'){ event.preventDefault(); dog(); }
    else if(action === 'back') first();
    else if(action === 'save') saveDog();
    else if(action === 'look') close();
    else if(action === 'login'){
      close();
      const account = document.getElementById('accountBtn');
      if(account) account.click();
    }
  }

  function start(){
    if(root) return;
    root = document.createElement('div');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', tx('Welcome to ORMA'));
    root.addEventListener('click', onClick);
    document.body.appendChild(root);
    document.body.classList.add('app-welcome-open');
    first();
    // Someone who signs in (or was already) has no need of it.
    const signedIn = () => {
      if(root && window.DoloPawsAuth && window.DoloPawsAuth.currentUser) close();
    };
    window.addEventListener('dolopaws-auth-ready', signedIn);
    window.addEventListener('dolopaws-auth-changed', signedIn);
    signedIn();
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

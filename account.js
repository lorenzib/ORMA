/**
 * account.js, tabbed edit-profile screen (Dog / Human / Vet / Settings).
 *
 * The whole dog profile lives in one Firestore object (users/{uid} → dog),
 * loaded once into `state` and written back on Save. New design fields
 * (size, neuter, coat, sens, vet, owner) ride along in the same object;
 * the fields the trail scorer reads (breed, fitness, dob, ageBand,
 * weightBand, conditions, healthNotes, see SCORING.md) are kept filled,
 * with sens heat/joints mirrored into conditions so scoring keeps working.
 */
(function(){
  const $ = id => document.getElementById(id);

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  const subline = $('accountSubline');
  const loggedOutState = $('loggedOutState');
  const loggedInState = $('loggedInState');

  // ---------- Return target ----------
  const requestedNext = new URLSearchParams(window.location.search).get('next');
  const accountParams = new URLSearchParams(window.location.search);
  const addMode = accountParams.get('mode') === 'add';
  const requestedDogId = accountParams.get('dog');
  function safeReturnTarget(value){
    if(value === '/') return '/';
    if(!value || /^(?:[a-z]+:|\/\/|\/)/i.test(value)) return '';
    return /^[a-z0-9][a-z0-9._/-]*\.html(?:\?[^#]*)?(?:#.*)?$/i.test(value) ? value : '';
  }
  // A checked target goes into a link or a navigation only behind a fixed
  // './' prefix, so it can only ever resolve to a page on this site.
  function sameSiteHref(target){
    if(target === '/') return '/';
    return target ? './' + target : '';
  }
  const returnTarget = safeReturnTarget(requestedNext);
  const backHref = sameSiteHref(returnTarget) || 'browse-trails.html';
  $('backLink').href = backHref;
  // Account is a menu page: the header bar is the way out. A back link
  // shows only when the visitor was sent here from another page.
  $('backLink').textContent = tKey('account.back', '← Back');
  $('backLink').hidden = !returnTarget;
  const mobileBackLink = $('mobileBackLink');
  if(mobileBackLink) mobileBackLink.href = backHref;

  const accountLoginLink = $('accountLoginLink');
  if(accountLoginLink){
    const accountReturn = 'account.html' + (returnTarget ? '?next=' + encodeURIComponent(returnTarget) : '');
    accountLoginLink.href = '/?login=1&next=' + encodeURIComponent(accountReturn);
    const accountSignupLink = $('accountSignupLink');
    if(accountSignupLink) accountSignupLink.href = '/?view=signup&next=' + encodeURIComponent(accountReturn);
    // The dialog opens on this page (mobile-nav.js loads it on demand); the
    // links above stay as the fallback when that script is not there.
    [[accountLoginLink, 'login'], [accountSignupLink, 'signup']].forEach(([link, mode]) => {
      if(!link) return;
      link.addEventListener('click', event => {
        if(!window.DoloPawsNavAuth) return;
        event.preventDefault();
        window.DoloPawsNavAuth.open(mode, link);
      });
    });
  }

  function tKey(key, fallback, vars){
    if(!window.t) return fallback;
    const s = window.t(key, vars);
    if(s !== key) return s;
    let output = fallback;
    Object.keys(vars || {}).forEach(name => { output = output.split('{' + name + '}').join(vars[name]); });
    return output;
  }
  function serviceMessage(result){
    if(result && result.messageKey) return tKey(result.messageKey, result.message, result.messageVars);
    if(result && result.code){
      const key = 'auth.error.' + String(result.code).replace(/^auth\//, '').replace(/-/g, '_');
      return tKey(key, result.message || tKey('auth.error.generic', 'Something went wrong, please try again.'));
    }
    return result && result.message ? result.message : tKey('auth.error.generic', 'Something went wrong, please try again.');
  }

  function dogSaveFailureMessage(){
    const error = window.DoloPawsAuth
      && typeof window.DoloPawsAuth.getLastDogProfileError === 'function'
      ? window.DoloPawsAuth.getLastDogProfileError()
      : null;
    const code = error && String(error.code || '');
    if(code === 'dog-limit') return tKey('account.maximumDogs', 'An ORMA account can store up to five dogs.');
    if(code === 'not-signed-in') return tKey('account.saveSignedOut', 'Your session ended. Log in again, then save this dog.');
    if(code.includes('permission-denied')) return tKey('account.savePermission', 'ORMA could not save this profile. Refresh the page, log in again and retry.');
    if(code.includes('unavailable') || code.includes('network')) return tKey('account.saveOffline', 'ORMA could not reach the server. Check your connection and try again.');
    return tKey('account.saveError', 'Something went wrong, please try again.');
  }

  // ---------- Profile state ----------
  // `base` is the profile exactly as loaded, so saving preserves fields this
  // screen doesn't edit (fitness, legacy ageBand, …). `state` is what the
  // form shows.
  let base = {};
  let dogProfiles = [];
  let activeDogId = null;
  let profileLoadDegraded = false;
  let designValues = null;
  let saveInFlight = false;
  const state = {
    name:'', breed:'', dob:'', weight:20, size:'Large',
    neuter:'Unknown', coat:'Short', sens:[], photo:null, photos:[],
    vetName:'', vetPhone:'', chip:'', insurer:'', policy:'', medical:'',
    ownerName:'', ownerPhone:'', ownerEmail:'', emName:'', emPhone:'',
  };

  function accountHref(params){
    const next = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => { if(value) next.set(key, value); });
    if(returnTarget) next.set('next', returnTarget);
    const query = next.toString();
    return 'account.html' + (query ? '?' + query : '');
  }

  function renderDogSwitcher(){
    const list = $('profileDogList');
    if(!list) return;
    list.innerHTML = '';
    dogProfiles.forEach(dog => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'profile-dogchoice' + (!addMode && dog.id === activeDogId ? ' on' : '');
      button.setAttribute('aria-pressed', String(!addMode && dog.id === activeDogId));
      const avatar = document.createElement('span');
      avatar.className = 'profile-dogchoice__avatar';
      if(typeof dog.photo === 'string' && dog.photo.startsWith('data:image/')) avatar.style.backgroundImage = `url(${dog.photo})`;
      else avatar.textContent = (dog.name || 'D').charAt(0).toUpperCase();
      const name = document.createElement('span');
      name.textContent = dog.name || tKey('account.yourDog', 'Your dog');
      button.append(avatar, name);
      button.addEventListener('click', async () => {
        if(!window.DoloPawsAuth || dog.id === activeDogId && !addMode) return;
        button.disabled = true;
        const ok = await window.DoloPawsAuth.selectDogProfile(dog.id);
        if(ok) window.location.assign(accountHref({ dog:dog.id }));
        else button.disabled = false;
      });
      list.appendChild(button);
    });
    if(addMode){
      const adding = document.createElement('span');
      adding.className = 'profile-dogchoice on';
      adding.textContent = tKey('account.newDog', 'New dog');
      list.appendChild(adding);
    }
    const add = $('profileAddDog');
    if(add){
      add.disabled = profileLoadDegraded || addMode || dogProfiles.length >= 5;
      add.textContent = dogProfiles.length >= 5
        ? tKey('account.maximumDogs', 'Maximum 5 dogs')
        : addMode
          ? tKey('account.addingDog', 'Adding a new dog')
          : tKey('account.addDog', '+ Add another dog');
      add.onclick = () => window.location.assign(accountHref({ mode:'add' }));
    }
    const canRemoveDog = !addMode && dogProfiles.length > 1;
    const removeBlock = $('removeDogBlock');
    const profileRemove = $('profileRemoveDog');
    if(removeBlock) removeBlock.hidden = !canRemoveDog;
    if(profileRemove) profileRemove.hidden = !canRemoveDog;
  }

  // ---------- Tabs ----------
  const railBtns = Array.from(document.querySelectorAll('.railbtn'));
  function pickTab(id){
    railBtns.forEach(b => {
      const selected = b.dataset.tab === id;
      b.setAttribute('aria-selected', String(selected));
      b.tabIndex = selected ? 0 : -1;
    });
    ['dog','human','health','public','account'].forEach(t => { $('tab-' + t).hidden = t !== id; });
    syncSettingsToc(id === 'account');
  }
  railBtns.forEach((b, index) => {
    b.addEventListener('click', () => pickTab(b.dataset.tab));
    b.addEventListener('keydown', event => {
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if(event.key === 'Home') next = 0;
      else if(event.key === 'End') next = railBtns.length - 1;
      else if(event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + railBtns.length) % railBtns.length;
      else next = (index + 1) % railBtns.length;
      pickTab(railBtns[next].dataset.tab);
      railBtns[next].focus();
    });
  });

  // ---------- Settings table of contents ----------
  // Desktop: sticky sub-links in the rail that scroll-jump to a subsection
  // and highlight the one in view. Phones: a "Jump to" dropdown at the top
  // of the panel instead (the pill row read badly at that width).
  const settingsToc = document.getElementById('settingsToc');
  const tocLinks = settingsToc ? Array.from(settingsToc.querySelectorAll('a[data-sec]')) : [];
  const acctJump = document.getElementById('acctJump');
  const acctJumpBtn = document.getElementById('acctJumpBtn');
  const acctJumpMenu = document.getElementById('acctJumpMenu');
  const acctJumpLabel = document.getElementById('acctJumpLabel');

  function setActiveSec(id){
    tocLinks.forEach(a => a.classList.toggle('on', a.dataset.sec === id));
    if(acctJumpMenu){
      Array.from(acctJumpMenu.children).forEach(b => b.classList.toggle('on', b.dataset.sec === id));
    }
    const link = tocLinks.find(a => a.dataset.sec === id);
    if(acctJumpLabel && link) acctJumpLabel.textContent = link.textContent;
  }
  function jumpToSec(id){
    const el = document.getElementById(id);
    if(!el) return;
    el.scrollIntoView({ behavior:'smooth', block:'start' });
    setActiveSec(id);
    setJumpOpen(false);
  }
  function setJumpOpen(open){
    if(!acctJumpMenu) return;
    acctJumpMenu.hidden = !open;
    if(acctJumpBtn) acctJumpBtn.setAttribute('aria-expanded', String(open));
  }
  function syncSettingsToc(on){
    if(settingsToc) settingsToc.hidden = !on;
    if(acctJump) acctJump.hidden = !on;
    if(!on) setJumpOpen(false);
  }
  tocLinks.forEach(a => a.addEventListener('click', e => { e.preventDefault(); jumpToSec(a.dataset.sec); }));
  if(acctJumpMenu){
    tocLinks.forEach(a => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.sec = a.dataset.sec;
      b.textContent = a.textContent;
      b.addEventListener('click', () => jumpToSec(a.dataset.sec));
      acctJumpMenu.appendChild(b);
    });
  }
  if(acctJumpBtn) acctJumpBtn.addEventListener('click', e => { e.stopPropagation(); setJumpOpen(acctJumpMenu.hidden); });
  document.addEventListener('click', e => { if(acctJump && !acctJump.contains(e.target)) setJumpOpen(false); });
  // Highlight the section currently in view while the Settings tab is open.
  window.addEventListener('scroll', () => {
    const tab = document.getElementById('tab-account');
    if(!tab || tab.hidden || !tocLinks.length) return;
    let current = tocLinks[0].dataset.sec;
    tocLinks.forEach(a => {
      const el = document.getElementById(a.dataset.sec);
      if(el && el.getBoundingClientRect().top <= 220) current = a.dataset.sec;
    });
    setActiveSec(current);
  }, { passive:true });

  // ---------- Simple two-way field bindings ----------
  const FIELD_BINDINGS = [
    ['dogName','name'], ['dogDob','dob'],
    ['vetName','vetName'], ['vetPhone','vetPhone'], ['dogChip','chip'],
    ['insurer','insurer'], ['policy','policy'], ['medicalNotes','medical'],
    ['ownerName','ownerName'], ['ownerEmail','ownerEmail'], ['ownerPhone','ownerPhone'],
    ['emName','emName'], ['emPhone','emPhone'],
  ];
  FIELD_BINDINGS.forEach(([id, key]) => {
    $(id).addEventListener('input', e => { state[key] = e.target.value; renderDerived(); });
  });
  $('dogDob').max = new Date().toISOString().slice(0, 10);

  // ---------- Option groups ----------
  const SIZES = [
    ['Small','account.size.small','account.size.under10','Under 10 kg'],
    ['Medium','account.size.medium','account.size.10to25','10–25 kg'],
    ['Large','account.size.large','account.size.25to40','25–40 kg'],
    ['Extra large','account.size.extraLarge','account.size.over40','Over 40 kg'],
  ];
  const NEUTER = [
    ['Neutered','account.neuter.yes'], ['Not neutered','account.neuter.no'], ['Unknown','account.unknown'],
  ];
  const COATS = [
    ['Short','account.coat.short'], ['Medium','account.coat.medium'], ['Long','account.coat.long'],
    ['Double','account.coat.double'], ['Curly','account.coat.curly'], ['Hairless','account.coat.hairless'],
  ];
  const SENS = [
    { id:'heat', icon:'heat', labelKey:'account.sensitivity.heat', label:'Heat-sensitive', subKey:'account.sensitivity.heatSub', sub:'Struggles in warm weather' },
    { id:'paws', icon:'paws', labelKey:'account.sensitivity.paws', label:'Sensitive paws', subKey:'account.sensitivity.pawsSub', sub:'Avoid rocky or hot ground' },
    { id:'reactive', icon:'lead', labelKey:'account.sensitivity.reactive', label:'Reactive to dogs', subKey:'account.sensitivity.reactiveSub', sub:'Prefers quieter trails' },
    { id:'joints', icon:'first-aid', labelKey:'account.sensitivity.joints', label:'Senior / joints', subKey:'account.sensitivity.jointsSub', sub:'Gentler climbs and distance' },
    { id:'water', icon:'water', labelKey:'account.sensitivity.water', label:'Loves water', subKey:'account.sensitivity.waterSub', sub:'Prioritize lakes & streams' },
  ];

  function renderOptions(){
    $('sizeGrid').innerHTML = '';
    SIZES.forEach(([value, labelKey, subKey, sub]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'optbtn' + (state.size === value ? ' on' : '');
      b.innerHTML = '<div class="t"></div><div class="s"></div>';
      b.querySelector('.t').textContent = tKey(labelKey, value);
      b.querySelector('.s').textContent = tKey(subKey, sub);
      b.addEventListener('click', () => { state.size = value; renderOptions(); });
      $('sizeGrid').appendChild(b);
    });
    $('neuterRow').innerHTML = '';
    NEUTER.forEach(([value, labelKey]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'segbtn' + (state.neuter === value ? ' on' : '');
      b.textContent = tKey(labelKey, value);
      b.addEventListener('click', () => { state.neuter = value; renderOptions(); });
      $('neuterRow').appendChild(b);
    });
    $('coatRow').innerHTML = '';
    COATS.forEach(([value, labelKey]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chipbtn' + (state.coat === value ? ' on' : '');
      b.textContent = tKey(labelKey, value);
      b.addEventListener('click', () => { state.coat = value; renderOptions(); });
      $('coatRow').appendChild(b);
    });
    $('sensGrid').innerHTML = '';
    SENS.forEach(o => {
      const on = state.sens.includes(o.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sensbtn' + (on ? ' on' : '');
      b.setAttribute('aria-pressed', String(on));
      b.innerHTML = '<span class="ico"></span><div style="flex:1;"><div style="font-size:13px;font-weight:800;color:var(--ink);" class="t"></div><div style="font-size:11px;color:#8A9689;margin-top:1px;" class="s"></div></div><span class="chk"></span>';
      b.querySelector('.ico').innerHTML = window.ORMAIcons ? window.ORMAIcons.print(o.icon) : '';
      b.querySelector('.t').textContent = tKey(o.labelKey, o.label);
      b.querySelector('.s').textContent = tKey(o.subKey, o.sub);
      b.querySelector('.chk').textContent = on ? '✓' : '';
      b.addEventListener('click', () => {
        state.sens = on ? state.sens.filter(x => x !== o.id) : state.sens.concat(o.id);
        renderOptions();
      });
      $('sensGrid').appendChild(b);
    });
  }

  // ---------- Weight slider ----------
  $('dogWeight').addEventListener('input', e => { state.weight = +e.target.value; renderDerived(); });

  // ---------- Breed autocomplete ----------
  const breedInput = $('dogBreed');
  const breedList = $('breedList');
  function allBreeds(){ return (typeof DOG_BREEDS !== 'undefined') ? DOG_BREEDS : []; }
  function renderBreedList(){
    const ALL = allBreeds();
    $('breedHint').textContent = tKey('account.breedHint', 'Search {count} breeds, or type your own', { count:ALL.length });
    const q = state.breed.trim().toLowerCase();
    const exact = ALL.some(b => b.toLowerCase() === q);
    let matches = [];
    if(q.length >= 1 && !exact){
      matches = typeof breedSuggestions === 'function' ? breedSuggestions(q, 8) : ALL.filter(b => b.toLowerCase().includes(q)).slice(0, 8);
    }
    breedList.innerHTML = '';
    matches.forEach(name => {
      const d = document.createElement('div');
      d.style.cssText = 'padding:9px 12px;border-radius:8px;font-size:14px;color:var(--ink);cursor:pointer;';
      d.textContent = name;
      d.addEventListener('mouseenter', () => d.style.background = '#F0EDE1');
      d.addEventListener('mouseleave', () => d.style.background = '');
      d.addEventListener('pointerdown', event => {
        event.preventDefault();
        state.breed = name;
        breedInput.value = name;
        breedList.hidden = true;
        renderDerived();
      });
      breedList.appendChild(d);
    });
    breedList.hidden = matches.length === 0 || document.activeElement !== breedInput;
  }
  breedInput.addEventListener('input', e => { state.breed = e.target.value; renderBreedList(); renderDerived(); });
  breedInput.addEventListener('focus', renderBreedList);
  breedInput.addEventListener('blur', () => { window.setTimeout(() => { breedList.hidden = true; }, 120); });

  // ---------- Derived text: headings, age, weight, emergency card ----------
  function ageMonthsFrom(dob){
    if(!dob) return null;
    const b = new Date(dob), n = new Date();
    if(isNaN(b)) return null;
    let m = (n.getFullYear() - b.getFullYear()) * 12 + (n.getMonth() - b.getMonth());
    if(n.getDate() < b.getDate()) m--;
    return Math.max(0, m);
  }
  function joinBits(bits, empty){ const s = bits.filter(Boolean).join(' · '); return s || empty; }

  function renderDerived(){
    const nm = state.name.trim();
    const displayName = nm || tKey('account.yourDog', 'Your dog');
    $('dogDisplayName').textContent = displayName;
    const dogReference = nm || tKey('account.thisDog', 'this dog');
    const removeDogBtn = $('removeDogBtn');
    const removeDogHelp = $('removeDogHelp');
    const humanHelp = $('humanHelp');
    if(removeDogBtn) removeDogBtn.textContent = tKey('account.removeDogNamed', 'Remove {name}', { name:dogReference });
    if(removeDogHelp) removeDogHelp.textContent = tKey('account.removeDogHelp', 'Permanently deletes {name}’s profile and all its data, photo, health, vet and emergency details. You can add a dog again later.', { name:dogReference });
    if(humanHelp) humanHelp.textContent = tKey('account.humanHelp', 'Who to reach if {name} is found or needs help on the trail.', { name:dogReference });

    const m = ageMonthsFrom(state.dob);
    const years = m == null ? null : Math.floor(m / 12);
    $('ageHint').textContent = m == null ? tKey('account.age.addBirthday', 'Add a birthday to estimate age')
      : m < 12 ? tKey(m === 1 ? 'account.age.oneMonth' : 'account.age.months', m === 1 ? '1 month old' : '{count} months old', { count:m })
      : tKey(years === 1 ? 'account.age.oneYear' : 'account.age.years', years === 1 ? '1 year old' : '{count} years old', { count:years });
    $('weightLabel').textContent = state.weight + ' kg';

    // Photo circle + card avatar: photo wins, else the name's initial.
    const initial = (nm || 'D').charAt(0).toUpperCase();
    [$('dogPhotoBtn'), $('cardPhoto')].forEach(el => {
      el.style.backgroundImage = state.photo ? 'url(' + state.photo + ')' : 'none';
      el.textContent = state.photo ? '' : initial;
    });
    renderDogPhotoGallery();

    // Emergency card preview
    $('cardName').textContent = displayName;
    $('cardBreed').textContent = state.breed.trim() || ', ';
    $('cardChip').textContent = state.chip.trim() || tKey('account.notRecorded', 'Not recorded');
    $('cardMedical').textContent = state.medical.trim() || tKey('account.noneNoted', 'None noted');
    $('cardVet').textContent = joinBits([state.vetName.trim(), state.vetPhone.trim()], tKey('account.notRecorded', 'Not recorded'));
    $('cardOwner').textContent = joinBits([state.ownerName.trim(), state.ownerPhone.trim(), state.ownerEmail.trim()], ', ');
    $('cardEmergency').textContent = joinBits([state.emName.trim(), state.emPhone.trim()], tKey('account.notSet', 'Not set'));

    // A dog profile can be saved with dog information alone, matching the
    // homepage wizard. Human and emergency-contact details are optional and
    // must never silently block the visible profile editor.
    $('ownerName').style.borderColor = '';
    $('ownerEmail').style.borderColor = '';
    const missingDog = nm.length === 0;
    const disabled = missingDog || saveInFlight;
    document.querySelectorAll('.saveBtn').forEach(b => { b.disabled = disabled; });
    document.querySelectorAll('.saveHint').forEach(h => {
      h.hidden = !disabled;
      h.textContent = saveInFlight
        ? tKey('account.saving', 'Saving…')
        : tKey('account.validation.name', "Add your dog's name first.");
    });
  }

  // ---------- Photo upload (downscaled thumbnail, synced to the account) ----
  // Same approach as before this redesign: shrink to ~300 px JPEG in the
  // browser so it fits comfortably in the user's Firestore doc, cache it in
  // localStorage per uid for instant paint.
  const LEGACY_PHOTO_KEY = 'dolopaws-dog-photo';
  const PHOTO_INPUT_MAX_BYTES = 8 * 1024 * 1024;
  const PHOTO_MAX_PX = 300;
  const MAX_DOG_PHOTOS = 4;
  const MAX_ACCOUNT_PHOTO_DATA = 780000;
  const dogPhotoInput = $('dogPhotoInput');
  const dogPhotoStatus = $('dogPhotoStatus');
  const dogPhotoGallery = $('dogPhotoGallery');
  const dogPhotoAddBtn = $('dogPhotoAddBtn');
  const dogPhotoCount = $('dogPhotoCount');

  function validPhoto(value){
    return typeof value === 'string' && /^data:image\/(?:jpeg|jpg|png|webp);base64,/.test(value);
  }
  function photoList(profile){
    const source = profile && Array.isArray(profile.photos) ? profile.photos : [];
    const values = source.filter(validPhoto);
    if(profile && validPhoto(profile.photo) && !values.includes(profile.photo)) values.unshift(profile.photo);
    return values.slice(0, MAX_DOG_PHOTOS);
  }
  function syncPrimaryPhoto(){
    state.photos = state.photos.filter(validPhoto).slice(0, MAX_DOG_PHOTOS);
    state.photo = state.photos[0] || null;
  }
  function accountPhotoDataSize(nextPhotos){
    const currentId = addMode ? null : (base.id || activeDogId);
    const otherTotal = dogProfiles.reduce((total, dog) => {
      if(dog && dog.id === currentId) return total;
      return total + photoList(dog).reduce((sum, photo) => sum + photo.length, 0);
    }, 0);
    return otherTotal + nextPhotos.reduce((sum, photo) => sum + photo.length, 0);
  }

  function photoCacheKey(){
    const u = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
    const dogKey = addMode ? 'new' : (base.id || activeDogId || 'new');
    return u ? 'dolopaws-dog-photo-' + u.uid + '-' + dogKey : null;
  }
  function photoStatus(text, ok){
    dogPhotoStatus.hidden = false;
    dogPhotoStatus.style.color = ok ? '#2C5C34' : '#9C3A25';
    dogPhotoStatus.textContent = text;
  }
  function persistDogPhotos(){
    syncPrimaryPhoto();
    renderDerived();
    const key = photoCacheKey();
    try {
      if(key && state.photo) localStorage.setItem(key, state.photo);
      else if(key) localStorage.removeItem(key);
    } catch(error){}
    if(addMode || !window.DoloPawsAuth || !window.DoloPawsAuth.currentUser) return Promise.resolve(true);
    return window.DoloPawsAuth.setDogProfile({
      photo:state.photo,
      photos:state.photos.slice(),
    }, base.id || activeDogId).then(ok => {
      if(ok){
        base.photo = state.photo;
        base.photos = state.photos.slice();
      }
      photoStatus(ok
        ? tKey('account.photo.synced', 'Photos saved to your account, they will show on any device you log in from.')
        : tKey('account.photo.localOnly', "Photos saved on this device, couldn't reach your account just now."), ok);
      return ok;
    });
  }
  function renderDogPhotoGallery(){
    if(!dogPhotoGallery || !dogPhotoAddBtn || !dogPhotoCount) return;
    dogPhotoGallery.querySelectorAll('.dog-photo-thumb').forEach(node => node.remove());
    state.photos.forEach((photo, index) => {
      const item = document.createElement('span');
      item.className = 'dog-photo-thumb' + (index === 0 ? ' is-primary' : '');
      const select = document.createElement('button');
      select.type = 'button';
      select.className = 'dog-photo-thumb__select';
      select.style.backgroundImage = `url(${photo})`;
      select.setAttribute('aria-label', index === 0 ? tx('Current profile photo') : tx('Make photo {n} the profile photo', { n:index + 1 }));
      select.addEventListener('click', () => {
        if(index === 0) return;
        state.photos = [state.photos[index], ...state.photos.filter((_, photoIndex) => photoIndex !== index)];
        persistDogPhotos();
      });
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'dog-photo-thumb__remove';
      remove.textContent = '×';
      remove.setAttribute('aria-label', tx('Remove photo {n}', { n:index + 1 }));
      remove.addEventListener('click', () => {
        state.photos.splice(index, 1);
        persistDogPhotos();
      });
      item.append(select, remove);
      dogPhotoGallery.insertBefore(item, dogPhotoAddBtn);
    });
    dogPhotoAddBtn.disabled = state.photos.length >= MAX_DOG_PHOTOS;
    dogPhotoAddBtn.textContent = state.photos.length >= MAX_DOG_PHOTOS ? tx('Photo limit reached') : tx('＋ Add photos');
    dogPhotoCount.textContent = tx('{count} of {max}', { count:state.photos.length, max:MAX_DOG_PHOTOS });
  }
  function downscalePhoto(file){
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        try {
          const scale = Math.min(1, PHOTO_MAX_PX / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode failed')); };
      img.src = url;
    });
  }

  $('dogPhotoBtn').addEventListener('click', () => dogPhotoInput.click());
  if(dogPhotoAddBtn) dogPhotoAddBtn.addEventListener('click', () => dogPhotoInput.click());
  dogPhotoInput.addEventListener('change', async (e) => {
    const available = MAX_DOG_PHOTOS - state.photos.length;
    const files = Array.from(e.target.files || []).slice(0, available);
    dogPhotoInput.value = '';
    if(!files.length) return;
    if(files.some(file => !file.type.startsWith('image/'))){
      photoStatus(tKey('account.photo.typeError', 'Please select image files only.'), false);
      return;
    }
    if(files.some(file => file.size > PHOTO_INPUT_MAX_BYTES)){
      photoStatus(tKey('account.photo.sizeError', 'Each photo must be smaller than 8 MB.'), false);
      return;
    }
    dogPhotoStatus.hidden = true;
    try {
      const additions = [];
      for(const file of files) additions.push(await downscalePhoto(file));
      const nextPhotos = state.photos.concat(additions).slice(0, MAX_DOG_PHOTOS);
      if(accountPhotoDataSize(nextPhotos) > MAX_ACCOUNT_PHOTO_DATA){
        photoStatus(tx('These photos would make the dog profiles too large to sync. Choose fewer or smaller photos.'), false);
        return;
      }
      state.photos = nextPhotos;
      await persistDogPhotos();
    } catch(error){
      photoStatus(tKey('account.photo.typeError', 'One of those photos could not be read.'), false);
    }
  });

  // ---------- Save / cancel / remove ----------
  const saveStatus = $('saveStatus');

  function weightBandFromKg(kg){
    if(kg == null) return null;
    if(kg < 5) return 'u5';
    if(kg < 10) return '5-10';
    if(kg < 15) return '10-15';
    if(kg < 20) return '15-20';
    if(kg < 30) return '20-30';
    if(kg < 40) return '30-40';
    if(kg < 55) return '40-55';
    return '55plus';
  }

  function buildProfile(){
    const m = ageMonthsFrom(state.dob);
    // Scoring reads `conditions`; the design's sensitivities cover heat and
    // joints, so mirror those two in and keep any other declared conditions
    // (back, cardiac, …) a user saved before this redesign.
    const sourceConditions = designValues && Array.isArray(designValues.conditions)
      ? designValues.conditions : (Array.isArray(base.conditions) ? base.conditions : []);
    const kept = sourceConditions.filter(c => c !== 'heat' && c !== 'joints');
    const conditions = designValues
      ? sourceConditions
      : kept.concat(state.sens.includes('heat') ? ['heat'] : [])
        .concat(state.sens.includes('joints') ? ['joints'] : []);
    return Object.assign({}, base, {
      name: state.name.trim(),
      breed: state.breed.trim(),
      fitness: designValues && designValues.fitness || base.fitness || 'moderate',
      dob: state.dob || null,
      ageBand: state.dob ? null : (designValues && designValues.ageBand || base.ageBand || null),
      weight: state.weight,
      weightBand: designValues && designValues.weightBand || weightBandFromKg(state.weight),
      size: state.size,
      neuter: state.neuter,
      coat: state.coat,
      sens: state.sens,
      photo: state.photo || null,
      photos: state.photos.slice(),
      conditions: conditions,
      healthNotes: state.medical.trim(),
      vet: { name: state.vetName.trim(), phone: state.vetPhone.trim(), chip: state.chip.trim(), insurer: state.insurer.trim(), policy: state.policy.trim() },
      owner: { name: state.ownerName.trim(), phone: state.ownerPhone.trim(), email: state.ownerEmail.trim(), emName: state.emName.trim(), emPhone: state.emPhone.trim() },
      // Legacy mirrors so any cached older script keeps working.
      age: m == null ? null : Math.round((m / 12) * 10) / 10,
      jointIssues: conditions.includes('joints'),
      heatIssues: conditions.includes('heat'),
    });
  }

  window.addEventListener('dolopaws-profile-design-values', event => {
    designValues = event.detail || null;
  });

  document.querySelectorAll('.saveBtn').forEach(btn => {
    btn.addEventListener('click', async () => {
      if(!window.DoloPawsAuth || btn.disabled || saveInFlight) return;
      const label = btn.textContent; // "Save changes", or "Save" on the phone app bar
      saveInFlight = true;
      document.querySelectorAll('.saveBtn').forEach(button => { button.disabled = true; });
      const profileSave = $('profileSave');
      if(profileSave) profileSave.disabled = true;
      btn.textContent = tKey('account.saving', 'Saving…');
      saveStatus.hidden = false;
      saveStatus.style.color = '';
      saveStatus.textContent = tKey('account.saving', 'Saving…');
      let ok = false;
      try {
        ok = addMode
          ? await window.DoloPawsAuth.addDogProfile(buildProfile())
          : await window.DoloPawsAuth.setDogProfile(buildProfile(), base.id || activeDogId);
      } catch(error){
        console.error('Failed to save dog profile:', error);
      } finally {
        saveInFlight = false;
        btn.textContent = label;
        if(profileSave) profileSave.disabled = false;
        renderDerived();
      }
      saveStatus.hidden = false;
      saveStatus.style.color = ok ? '#2C5C34' : '#9C3A25';
      window.dispatchEvent(new CustomEvent('dolopaws-account-save-result', {
        detail:{ ok, addMode, message:ok ? '' : dogSaveFailureMessage() }
      }));
      if(ok && returnTarget){
        saveStatus.textContent = tKey('account.savedReturning', 'Saved. Returning you to where you were…');
        window.setTimeout(() => window.location.assign(sameSiteHref(returnTarget)), 500);
      } else if(ok && addMode){
        saveStatus.textContent = tKey('account.dogAdded', 'Dog added. Opening the new profile…');
        window.setTimeout(() => window.location.assign(accountHref({})), 400);
      } else if(ok){
        saveStatus.innerHTML = tKey('account.saved', 'Saved.') + ' <a href="/" style="font-weight:700;">' + tKey('account.viewTrails', 'View your personalised trails →') + '</a>';
        base = buildProfile();
      } else {
        saveStatus.textContent = dogSaveFailureMessage();
      }
    });
  });

  document.querySelectorAll('.cancelBtn').forEach(btn => {
    btn.addEventListener('click', () => window.location.assign(backHref));
  });

  $('removeDogBtn').addEventListener('click', async () => {
    const nm = state.name.trim() || tKey('account.thisDog', 'this dog');
    if(!window.confirm(tKey('account.removeConfirm', 'Remove {name}? This permanently deletes the profile and all its data, photo, health, vet and emergency details.', { name:nm }))) return;
    if(!window.DoloPawsAuth) return;
    const ok = await window.DoloPawsAuth.removeDogProfile(base.id || activeDogId);
    const key = photoCacheKey();
    try {
      if(key) localStorage.removeItem(key);
      localStorage.removeItem(LEGACY_PHOTO_KEY);
    } catch(e){}
    if(ok){
      window.location.assign(accountHref({}));
    } else {
      saveStatus.hidden = false;
      saveStatus.style.color = '#9C3A25';
      saveStatus.textContent = tKey('account.saveError', 'Something went wrong, please try again.');
    }
  });

  // ---------- Share card ----------
  $('shareCardBtn').addEventListener('click', async () => {
    const nm = state.name.trim() || tKey('account.thisDogTitle', 'This dog');
    const text = tKey('account.card.title', '{name}, ORMA emergency card', { name:nm })
      + '\n' + tKey('account.card.breed', 'Breed: {value}', { value:state.breed.trim() || ', ' })
      + '\n' + tKey('account.card.microchip', 'Microchip: {value}', { value:state.chip.trim() || ', ' })
      + '\n' + tKey('account.card.medical', 'Medical: {value}', { value:state.medical.trim() || tKey('account.none', 'None') })
      + '\n' + tKey('account.card.owner', 'Owner: {value}', { value:[state.ownerName.trim() || ', ', state.ownerPhone.trim(), state.ownerEmail.trim()].filter(Boolean).join(' ') })
      + '\n' + tKey('account.card.emergency', 'Emergency: {value}', { value:[state.emName.trim() || ', ', state.emPhone.trim()].filter(Boolean).join(' ') })
      + '\n' + tKey('account.card.vet', 'Vet: {value}', { value:[state.vetName.trim() || ', ', state.vetPhone.trim()].filter(Boolean).join(' ') });
    const status = $('shareStatus');
    try {
      if(navigator.share){
        await navigator.share({ title: tKey('account.card.shareTitle', '{name}, emergency card', { name:nm }), text: text });
      } else if(navigator.clipboard){
        await navigator.clipboard.writeText(text);
        status.hidden = false;
        status.textContent = tKey('account.card.copied', 'Copied to clipboard.');
        window.setTimeout(() => { status.hidden = true; }, 2500);
      }
    } catch(e){ /* user dismissed the share sheet */ }
  });

  // ---------- Settings: notifications (device-level preferences) ----------
  const NOTIF_KEY = 'dolopaws-notif-prefs';
  const NOTIF_OPTIONS = [
    ['hazards', 'account.notification.hazards', 'Hazard alerts', 'account.notification.hazardsSub', 'New hazards flagged on trails you follow', true],
    ['weather', 'account.notification.weather', 'Heat & weather warnings', 'account.notification.weatherSub', 'When conditions turn risky for your dog', true],
    ['recs', 'account.notification.recommendations', 'Trail recommendations', 'account.notification.recommendationsSub', 'Fresh walks matched to your dog', true],
    ['community', 'account.notification.community', 'Community replies', 'account.notification.communitySub', 'Replies to your reviews and reports', false],
    ['news', 'account.notification.news', 'Product news', 'account.notification.newsSub', 'Occasional updates and tips by email', false],
  ];
  function loadNotifPrefs(){
    const defaults = {};
    NOTIF_OPTIONS.forEach(([id,,,,,on]) => { defaults[id] = on; });
    try {
      const saved = JSON.parse(localStorage.getItem(NOTIF_KEY) || '{}');
      return Object.assign(defaults, saved);
    } catch(e){ return defaults; }
  }
  let notifPrefs = loadNotifPrefs();
  function renderNotifs(){
    const list = $('notifList');
    list.innerHTML = '';
    NOTIF_OPTIONS.forEach(([id, labelKey, label, subKey, sub]) => {
      const on = !!notifPrefs[id];
      const row = document.createElement('button');
      row.type = 'button';
      row.setAttribute('role', 'switch');
      row.setAttribute('aria-checked', String(on));
      row.style.cssText = 'display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:11px 0;border:none;border-bottom:1px solid #F2EFE5;background:none;cursor:pointer;font-family:\'Inter\',sans-serif;';
      row.innerHTML = '<div style="flex:1;"><div style="font-size:13.5px;font-weight:700;color:var(--ink);" class="t"></div><div style="font-size:11.5px;color:#8A9689;margin-top:1px;" class="s"></div></div><span class="toggle-track' + (on ? ' on' : '') + '"><span class="knob"></span></span>';
      row.querySelector('.t').textContent = tKey(labelKey, label);
      row.querySelector('.s').textContent = tKey(subKey, sub);
      row.addEventListener('click', () => {
        notifPrefs[id] = !on;
        try { localStorage.setItem(NOTIF_KEY, JSON.stringify(notifPrefs)); } catch(e){}
        renderNotifs();
      });
      list.appendChild(row);
    });
  }
  renderNotifs();

  // ---------- Settings: language ----------
  const langSelect = $('langSelect');
  if(window.DoloPawsI18n) langSelect.value = window.DoloPawsI18n.lang === 'it' ? 'it' : 'en';
  langSelect.addEventListener('change', () => {
    if(window.DoloPawsI18n && langSelect.value !== window.DoloPawsI18n.lang){
      window.DoloPawsI18n.setLang(langSelect.value); // saves + reloads the page
    }
  });

  // ---------- Settings: login email ----------
  const acctEmailInput = $('acctEmailInput');
  const acctEmailBtn = $('acctEmailBtn');
  const acctEmailHint = $('acctEmailHint');
  const contributionStatus = $('contributionEligibilityStatus');
  const contributionBadge = $('contributionEligibilityBadge');
  const contributionAction = $('contributionEligibilityAction');
  let savedEmail = '';

  function paintContributionEligibility(result){
    if(!contributionStatus || !contributionBadge || !contributionAction) return;
    contributionStatus.textContent = serviceMessage(result);
    contributionAction.hidden = true;
    contributionAction.disabled = false;
    if(result.state === 'eligible'){
      contributionBadge.textContent = tKey('account.contribution.verified', 'Verified');
      contributionBadge.style.background = '#DCEBDD';
      contributionBadge.style.color = '#2C5C34';
      return;
    }
    contributionBadge.textContent = result.state === 'unavailable'
      ? tKey('account.contribution.unavailable', 'Unavailable') : tKey('account.contribution.actionNeeded', 'Action needed');
    contributionBadge.style.background = '#F5E4C6';
    contributionBadge.style.color = '#8A5A16';
    if(result.action === 'verify-email'){
      contributionAction.textContent = tKey('account.contribution.resend', 'Resend verification email');
      contributionAction.dataset.action = 'verify-email';
      contributionAction.hidden = false;
    } else if(result.action === 'retry'){
      contributionAction.textContent = tKey('account.tryAgain', 'Try again');
      contributionAction.dataset.action = 'retry';
      contributionAction.hidden = false;
    }
  }

  async function refreshContributionEligibility(){
    if(!window.DoloPawsAuth || !window.DoloPawsAuth.getContributionEligibility) return;
    contributionStatus.textContent = tKey('account.contribution.checking', 'Checking whether this account can contribute…');
    contributionAction.hidden = true;
    const result = await window.DoloPawsAuth.getContributionEligibility();
    paintContributionEligibility(result);
  }

  contributionAction.addEventListener('click', async () => {
    contributionAction.disabled = true;
    if(contributionAction.dataset.action === 'verify-email'){
      const result = await window.DoloPawsAuth.sendContributionVerificationEmail();
      contributionStatus.textContent = serviceMessage(result);
      contributionAction.disabled = false;
      return;
    }
    await refreshContributionEligibility();
  });
  function refreshEmailBtn(){
    const changed = acctEmailInput.value.trim() && acctEmailInput.value.trim() !== savedEmail;
    acctEmailBtn.disabled = !changed;
    acctEmailBtn.style.background = changed ? 'var(--accent)' : '#C6D0CB';
  }
  acctEmailInput.addEventListener('input', refreshEmailBtn);
  acctEmailBtn.addEventListener('click', async () => {
    const next = acctEmailInput.value.trim();
    if(!next || next === savedEmail || !window.DoloPawsAuth || !window.DoloPawsAuth.updateEmail) return;
    acctEmailBtn.textContent = tKey('account.sending', 'Sending…');
    const result = await window.DoloPawsAuth.updateEmail(next);
    acctEmailBtn.textContent = tKey('account.update', 'Update');
    acctEmailHint.style.color = result.ok ? '#2C5C34' : '#9C3A25';
    acctEmailHint.textContent = result.ok
      ? tKey('account.email.sent', 'Confirmation link sent to {email}, the change applies once you click it.', { email:next })
      : serviceMessage(result);
  });

  // ---------- Settings: password reset ----------
  const sendResetBtn = $('sendResetBtn');
  const resetStatus = $('resetStatus');
  sendResetBtn.addEventListener('click', async () => {
    const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
    if(!user || !user.email) return;
    sendResetBtn.disabled = true;
    sendResetBtn.textContent = tKey('account.sending', 'Sending…');
    const result = await window.DoloPawsAuth.resetPassword(user.email);
    sendResetBtn.disabled = false;
    sendResetBtn.textContent = tKey('account.password.sendReset', 'Send password reset link');
    resetStatus.hidden = false;
    resetStatus.style.color = result.ok ? '#2C5C34' : '#9C3A25';
    resetStatus.textContent = result.ok
      ? tKey('account.password.sent', 'Reset link sent to {email}, check your inbox.', { email:user.email })
      : serviceMessage(result);
  });

  // ---------- Settings: log out ----------
  const logoutOverlay = $('logoutOverlay');
  const logoutDataMessage = $('logoutDataMessage');
  const logoutStatus = $('logoutStatus');
  const keepLocalLogoutBtn = $('keepLocalLogoutBtn');
  const removeLocalLogoutBtn = $('removeLocalLogoutBtn');

  function setLogoutOpen(open){
    if(!logoutOverlay) return;
    logoutOverlay.hidden = !open;
    if(open){
      const active = window.DoloPawsLocalData && window.DoloPawsLocalData.activeHike();
      logoutDataMessage.textContent = active
        ? tKey('account.logout.activeData', 'An unfinished {trail} hike is stored on this device. Keeping local data locks it to this account; removing local data permanently discards it and all downloaded maps.', { trail:active.trailId || tKey('account.logout.trail', 'trail') })
        : tKey('account.logout.data', 'Keeping local data preserves downloaded maps and locks private hike records to this account. Removing local data clears all ORMA downloads and private browser records.');
      logoutStatus.hidden = true;
      keepLocalLogoutBtn.focus();
    }
  }

  async function finishLogout(removePackages){
    if(!window.DoloPawsAuth) return;
    keepLocalLogoutBtn.disabled = true;
    removeLocalLogoutBtn.disabled = true;
    logoutStatus.hidden = false;
    logoutStatus.textContent = removePackages
      ? tKey('account.logout.removing', 'Removing ORMA data from this device…')
      : tKey('account.logout.retaining', 'Logging out and retaining downloads…');
    try{
      if(removePackages && window.DoloPawsLocalData){
        await window.DoloPawsLocalData.cleanup({ removePackages:true });
      }
      await window.DoloPawsAuth.logOut();
      window.location.href = '/';
    }catch(error){
      logoutStatus.textContent = tKey('account.logout.error', 'Logout could not be completed. Please try again.');
      keepLocalLogoutBtn.disabled = false;
      removeLocalLogoutBtn.disabled = false;
    }
  }

  $('logOutBtn').addEventListener('click', () => setLogoutOpen(true));
  $('closeLogoutBtn').addEventListener('click', () => setLogoutOpen(false));
  keepLocalLogoutBtn.addEventListener('click', () => finishLogout(false));
  removeLocalLogoutBtn.addEventListener('click', () => finishLogout(true));
  logoutOverlay.addEventListener('click', event => {
    if(event.target === logoutOverlay) setLogoutOpen(false);
  });
  if(new URLSearchParams(window.location.search).get('logout') === '1'){
    setLogoutOpen(true);
  }

  // ---------- Cancel-account modal ----------
  const cancelOverlay = $('cancelOverlay');
  const confirmDeleteText = $('confirmDeleteText');
  const confirmDeleteBtn = $('confirmDeleteBtn');
  const deletePassword = $('deletePassword');
  const deleteStatus = $('deleteStatus');

  function openCancelModal(){
    confirmDeleteText.value = '';
    deletePassword.value = '';
    deleteStatus.hidden = true;
    const removeLocalChoice = document.querySelector('input[name="deleteLocalData"][value="remove"]');
    if(removeLocalChoice) removeLocalChoice.checked = true;
    refreshDeleteBtn();
    cancelOverlay.hidden = false;
    confirmDeleteText.focus();
  }
  function closeCancelModal(){ cancelOverlay.hidden = true; }
  function refreshDeleteBtn(){
    const ready = confirmDeleteText.value.trim().toUpperCase() === 'DELETE';
    confirmDeleteBtn.disabled = !ready;
    confirmDeleteBtn.style.background = ready ? '#9C3A25' : '#D9B7AD';
  }
  $('openCancelBtn').addEventListener('click', openCancelModal);
  $('closeCancelBtn').addEventListener('click', closeCancelModal);
  cancelOverlay.addEventListener('click', e => { if(e.target === cancelOverlay) closeCancelModal(); });
  document.addEventListener('keydown', e => {
    if(e.key !== 'Escape') return;
    if(!cancelOverlay.hidden) closeCancelModal();
    if(logoutOverlay && !logoutOverlay.hidden) setLogoutOpen(false);
  });
  confirmDeleteText.addEventListener('input', refreshDeleteBtn);

  confirmDeleteBtn.addEventListener('click', async () => {
    if(confirmDeleteBtn.disabled || !window.DoloPawsAuth) return;
    confirmDeleteBtn.disabled = true;
    confirmDeleteBtn.textContent = tKey('account.delete.deleting', 'Deleting…');
    const result = await window.DoloPawsAuth.deleteAccount(deletePassword.value);
    confirmDeleteBtn.textContent = tKey('account.delete.action', 'Delete my account');
    refreshDeleteBtn();
    if(result.ok){
      const choice = document.querySelector('input[name="deleteLocalData"]:checked');
      const removePackages = !choice || choice.value === 'remove';
      let deviceState = removePackages ? 'removed' : 'maps-retained';
      try{
        if(window.DoloPawsLocalData){
          await window.DoloPawsLocalData.cleanup({ removePackages });
        }
      }catch(error){
        deviceState = 'cleanup-incomplete';
      }
      window.location.href = '/?accountDeleted=1&device=' + encodeURIComponent(deviceState);
    } else {
      deleteStatus.hidden = false;
      deleteStatus.textContent = serviceMessage(result);
    }
  });

  // ---------- Load profile once signed in ----------
  function providerLabel(user){
    const pid = user.providerData[0] && user.providerData[0].providerId;
    if(pid === 'google.com') return 'Google';
    if(pid === 'password') return tKey('account.provider.password', 'Email & password');
    return tKey('account.unknown', 'Unknown');
  }

  function kgFromProfile(p){
    if(typeof p.weight === 'number') return Math.min(60, Math.max(2, Math.round(p.weight)));
    const MID = { 'u5':4, '5-10':7.5, '10-15':12.5, '15-20':17.5, '20-30':25, '30-40':35, '40-55':47.5, '55plus':60 };
    if(p.weightBand && MID[p.weightBand] != null) return Math.round(MID[p.weightBand]);
    return null;
  }
  function sizeFromKg(kg){
    if(kg == null) return 'Large';
    return kg < 10 ? 'Small' : kg <= 25 ? 'Medium' : kg <= 40 ? 'Large' : 'Extra large';
  }

  function waitForAuth(cb){
    if(window.DoloPawsAuth){ cb(); return; }
    window.addEventListener('dolopaws-auth-ready', cb, { once: true });
  }

  function cachedDogStateFor(user){
    let summary = null;
    try { summary = JSON.parse(localStorage.getItem('dolopaws-profile-summary') || 'null'); } catch(error){}
    if(!summary || summary.uid !== user.uid || !Array.isArray(summary.dogs)) return null;
    const dogs = summary.dogs.filter(dog => dog && dog.id).map(dog => ({
      id:dog.id, name:dog.name || '', breed:dog.breed || '',
      fitness:dog.fitness || 'moderate', photo:dog.photo || null,
      photos:Array.isArray(dog.photos) ? dog.photos.slice(0, 4) : [],
    }));
    if(!dogs.length) return null;
    const activeDogId = dogs.some(dog => dog.id === summary.activeDogId)
      ? summary.activeDogId : dogs[0].id;
    return { dogs, activeDogId, loadError:true, cached:true };
  }

  async function loadDogProfiles(user){
    let result = await window.DoloPawsAuth.getDogProfiles();
    if(result && !result.loadError) return result;
    await new Promise(resolve => window.setTimeout(resolve, 350));
    result = await window.DoloPawsAuth.getDogProfiles();
    return result && !result.loadError ? result : (cachedDogStateFor(user) || result);
  }

  const profileLoadRetry = $('profileLoadRetry');
  if(profileLoadRetry) profileLoadRetry.addEventListener('click', () => window.location.reload());

  waitForAuth(() => {
    window.DoloPawsAuth.onChange(async (user) => {
      if(!user){
        // The login card below carries the signed-out message; the status
        // line under the heading would only repeat it.
        subline.hidden = true;
        subline.removeAttribute('aria-busy');
        const signedOutCopy = loggedOutState.querySelector('[data-i18n="account.signedOut"]');
        if(signedOutCopy) signedOutCopy.textContent = tKey('account.signedOut', "You're not logged in.");
        loggedOutState.hidden = false;
        loggedInState.hidden = true;
        document.body.classList.remove('ep-app');
        return;
      }

      subline.hidden = true;
      subline.removeAttribute('aria-busy');
      loggedOutState.hidden = true;
      loggedInState.hidden = false;
      // Phone layout swaps the site chrome for the app bar + footer.
      document.body.classList.add('ep-app');

      // settings.html's "Delete account" deep-links here (#cancel) so the
      // destructive flow stays in one tested place.
      if(window.location.hash === '#cancel'){
        pickTab('account');
        const openCancel = $('openCancelBtn');
        if(openCancel) setTimeout(() => openCancel.click(), 0);
      }

      // Settings header
      savedEmail = user.email || '';
      $('acctEmailLabel').textContent = user.email || tKey('account.noEmail', '(no email on file)');
      $('acctProvider').textContent = providerLabel(user);
      $('acctAvatar').textContent = ((user.displayName || user.email || '?').charAt(0)).toUpperCase();
      acctEmailInput.value = savedEmail;
      refreshEmailBtn();
      const isGoogle = providerLabel(user) === 'Google';
      $('emailChangeBox').hidden = isGoogle;
      $('googleEmailNote').hidden = !isGoogle;
      $('passwordSection').hidden = isGoogle;
      $('deletePasswordField').hidden = isGoogle;
      $('deleteGoogleNote').hidden = !isGoogle;
      refreshContributionEligibility();
      let profilesState = await loadDogProfiles(user);
      profilesState = profilesState || { dogs:[], activeDogId:null, loadError:true };
      profileLoadDegraded = !!profilesState.loadError;
      const profileLoadStatus = $('profileLoadStatus');
      if(profileLoadStatus) profileLoadStatus.hidden = !profileLoadDegraded;
      // Recovery for an interrupted guest-wizard/auth handoff. Older builds
      // could navigate here after deleting the local draft even though the
      // Firestore write had failed. New builds retain it and retry once the
      // account page has a definitive signed-in user.
      if(!profileLoadDegraded && profilesState && !profilesState.dogs.length){
        let pendingProfile = null;
        try { pendingProfile = JSON.parse(localStorage.getItem('dolopaws-pending-dog-profile') || 'null'); } catch(error){}
        if(pendingProfile && String(pendingProfile.name || '').trim()){
          const recovered = await window.DoloPawsAuth.setDogProfile(pendingProfile);
          if(recovered){
            try {
              localStorage.removeItem('dolopaws-pending-dog-profile');
              localStorage.removeItem('dolopaws-dog-draft');
            } catch(error){}
            profilesState = await window.DoloPawsAuth.getDogProfiles();
          }
        }
      }
      dogProfiles = profilesState.dogs;
      activeDogId = profilesState.activeDogId;
      if(requestedDogId && dogProfiles.some(dog => dog.id === requestedDogId) && requestedDogId !== activeDogId){
        const switched = await window.DoloPawsAuth.selectDogProfile(requestedDogId);
        if(switched) activeDogId = requestedDogId;
      }
      const activeProfile = dogProfiles.find(dog => dog.id === activeDogId) || {};
      // Add mode uses the same editor, with a blank dog and the current
      // owner's contact details carried across for convenience.
      const profile = addMode ? { owner:activeProfile.owner || {} } : activeProfile;
      base = profile;
      renderDogSwitcher();
      if(addMode){
        const title = document.querySelector('#profileDesign > h1');
        if(title) title.textContent = tKey('account.addDog', 'Add another dog');
        const removeBlock = $('removeDogBlock');
        if(removeBlock) removeBlock.hidden = true;
      }

      // Photo: the account copy wins; migrate a pre-sync device-only photo up.
      const pKey = 'dolopaws-dog-photo-' + user.uid + '-'
        + (addMode ? 'new' : (activeDogId || 'new'));
      const isImage = v => typeof v === 'string' && v.startsWith('data:image/');
      const savedPhotos = photoList(profile);
      if(!addMode && savedPhotos.length){
        state.photos = savedPhotos;
        syncPrimaryPhoto();
        try { localStorage.setItem(pKey, state.photo); } catch(e){}
      } else {
        let local = null;
        try {
          local = localStorage.getItem(pKey)
            || (dogProfiles.length <= 1 ? localStorage.getItem(LEGACY_PHOTO_KEY) : null);
        } catch(e){}
        if(!addMode && local && isImage(local)){
          state.photos = [local];
          syncPrimaryPhoto();
          window.DoloPawsAuth.setDogProfile({ photo: local, photos:[local] }, profile.id || activeDogId).then((ok) => {
            if(ok){ try { localStorage.setItem(pKey, local); localStorage.removeItem(LEGACY_PHOTO_KEY); } catch(e){} }
          });
        } else {
          state.photo = null;
          state.photos = [];
        }
      }

      state.name = profile.name || '';
      state.breed = profile.breed || '';
      state.dob = profile.dob || '';
      const kg = kgFromProfile(profile);
      state.weight = kg == null ? 20 : kg;
      state.size = profile.size || sizeFromKg(kg);
      state.neuter = profile.neuter || 'Unknown';
      state.coat = profile.coat || 'Short';
      const conds = Array.isArray(profile.conditions)
        ? profile.conditions
        : [profile.jointIssues && 'joints', profile.heatIssues && 'heat'].filter(Boolean);
      state.sens = Array.isArray(profile.sens)
        ? profile.sens
        : ['heat', 'joints'].filter(c => conds.includes(c));
      state.medical = profile.healthNotes || (profile.vet && profile.vet.medical) || '';

      const vet = profile.vet || {};
      state.vetName = vet.name || '';
      state.vetPhone = vet.phone || '';
      state.chip = vet.chip || '';
      state.insurer = vet.insurer || '';
      state.policy = vet.policy || '';

      // Owner details prefill from the login when the profile has none yet.
      const owner = profile.owner || {};
      state.ownerName = owner.name || user.displayName || '';
      state.ownerPhone = owner.phone || '';
      state.ownerEmail = owner.email || user.email || '';
      state.emName = owner.emName || '';
      state.emPhone = owner.emPhone || '';

      // Push state into the form fields
      FIELD_BINDINGS.forEach(([id, key]) => { $(id).value = state[key]; });
      $('dogWeight').value = state.weight;
      renderOptions();
      renderBreedList();
      breedInput.value = state.breed;
      renderDerived();
      if(profileLoadDegraded){
        // The cached summary identifies the dog but omits private health and
        // contact fields. Keep the editor read-only until the full read works.
        document.querySelectorAll('#profileDesign input, #profileDesign select, #profileDesign button')
          .forEach(control => {
            if(control.id !== 'profileLoadRetry') control.disabled = true;
          });
      }
      window.dispatchEvent(new CustomEvent('dolopaws-account-profile-loaded', { detail:{ profile } }));
    });
  });

  // First paint (before auth resolves) so the panel never looks broken.
  renderOptions();
  renderDerived();
})();

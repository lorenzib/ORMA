/**
 * account.js, the account area: one page, a side menu (account-area.js),
 * and the dog, contact, login and delete flows behind its sections.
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
  const requestedDogId = accountParams.get('dog');   // open this dog and score trails for it
  const viewDogId = accountParams.get('view');        // open this dog's profile only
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
  let activeDogId = null;   // the dog on screen
  let scoredDogId = null;   // the dog trails are scored for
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

  function isPhoto(value){ return typeof value === 'string' && value.startsWith('data:image/'); }

  // The dogs in the side menu. Opening a dog shows its profile; it does not
  // change which dog trails are scored for (that is the button on the profile).
  function renderDogSwitcher(){
    const list = $('profileDogList');
    if(!list) return;
    list.innerHTML = '';
    dogProfiles.forEach(dog => {
      const shown = !addMode && dog.id === activeDogId;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'aa-item';
      button.dataset.acctDog = dog.id;
      button.setAttribute('aria-current', String(shown && currentSection() === 'dog'));
      const avatar = document.createElement('span');
      avatar.className = 'aa-avatar';
      if(isPhoto(dog.photo)) avatar.style.backgroundImage = `url(${dog.photo})`;
      else avatar.textContent = (dog.name || 'D').charAt(0).toUpperCase();
      const name = document.createElement('span');
      name.className = 'aa-item__name';
      name.textContent = dog.name || tKey('account.yourDog', 'Your dog');
      button.append(avatar, name);
      if(dog.id === scoredDogId && dogProfiles.length > 1){
        const scored = document.createElement('small');
        scored.textContent = tx('Scored');
        scored.title = tx('Trails are scored for {name}', { name:dog.name || tKey('account.yourDog', 'Your dog') });
        button.appendChild(scored);
      }
      button.addEventListener('click', () => {
        if(shown){ goSection('dog'); return; }
        window.location.assign(accountHref({ view:dog.id }));
      });
      list.appendChild(button);
    });
    if(addMode){
      const adding = document.createElement('button');
      adding.type = 'button';
      adding.className = 'aa-item';
      adding.setAttribute('aria-current', String(currentSection() === 'dog'));
      adding.textContent = tKey('account.newDog', 'New dog');
      adding.addEventListener('click', () => goSection('dog'));
      list.appendChild(adding);
    }
    const add = $('profileAddDog');
    if(add){
      add.disabled = profileLoadDegraded || addMode || dogProfiles.length >= 5;
      const label = $('profileAddDogLabel') || add;
      label.textContent = dogProfiles.length >= 5
        ? tKey('account.maximumDogs', 'Maximum 5 dogs')
        : addMode
          ? tKey('account.addingDog', 'Adding a new dog')
          : tKey('acct.addDog', 'Add a dog');
      add.onclick = () => window.location.assign(accountHref({ mode:'add' }));
    }
    const canRemoveDog = !addMode && dogProfiles.length > 1;
    const removeBlock = $('removeDogBlock');
    if(removeBlock) removeBlock.hidden = !canRemoveDog;
    renderScoredDog();
  }

  // "Trails are scored for Teo", or the button that makes this dog the one.
  function renderScoredDog(){
    const pill = $('acctScoredPill');
    const button = $('acctScoreDog');
    if(!pill || !button) return;
    const dog = dogProfiles.find(item => item.id === activeDogId);
    const name = (dog && dog.name) || tKey('account.yourDog', 'Your dog');
    const isScored = !addMode && !!dog && dog.id === scoredDogId;
    pill.hidden = !isScored;
    pill.textContent = tx('Trails are scored for {name}', { name });
    button.hidden = addMode || !dog || isScored;
    button.textContent = tx('Score trails for {name}', { name });
  }

  // ---------- Sections (account-area.js owns the menu) ----------
  function currentSection(){
    return window.ORMAAccountArea ? window.ORMAAccountArea.current() : 'dog';
  }
  function goSection(id){
    if(window.ORMAAccountArea) window.ORMAAccountArea.go(id);
  }
  window.addEventListener('orma-account-section', () => {
    document.querySelectorAll('#profileDogList .aa-item').forEach(button => {
      const shown = addMode ? !button.dataset.acctDog : button.dataset.acctDog === activeDogId;
      button.setAttribute('aria-current', String(shown && currentSection() === 'dog'));
    });
  });
  const scoreDogButton = $('acctScoreDog');
  if(scoreDogButton) scoreDogButton.addEventListener('click', async () => {
    if(!window.DoloPawsAuth || !activeDogId) return;
    const status = $('acctScoreStatus');
    const dog = dogProfiles.find(item => item.id === activeDogId);
    const name = (dog && dog.name) || tKey('account.yourDog', 'Your dog');
    scoreDogButton.disabled = true;
    let ok = false;
    try { ok = await window.DoloPawsAuth.selectDogProfile(activeDogId); } catch(error){}
    scoreDogButton.disabled = false;
    if(ok){ scoredDogId = activeDogId; renderDogSwitcher(); }
    if(status){
      status.hidden = false;
      status.style.color = ok ? '#2C5C34' : '#9C3A25';
      status.textContent = ok
        ? tx('{name} is now selected. Trail matches will use this profile.', { name })
        : tx('Couldn\'t switch dogs just now, try again.');
    }
  });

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
    const displayName = nm || (addMode ? tKey('account.newDog', 'New dog') : tKey('account.yourDog', 'Your dog'));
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
    const dogSub = $('acctDogSub');
    if(dogSub) dogSub.textContent = joinBits([state.breed.trim(), m == null ? '' : $('ageHint').textContent], '');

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

  const WEIGHT_BAND_MID = { 'u5':4, '5-10':7.5, '10-15':12.5, '15-20':17.5, '20-30':25, '30-40':35, '40-55':47.5, '55plus':60 };
  // The form asks for a weight band. An exact weight saved earlier is kept
  // while it still sits in the chosen band; otherwise the band's middle.
  function savedWeightKg(){
    const band = designValues && designValues.weightBand;
    if(!band || weightBandFromKg(state.weight) === band) return state.weight;
    return WEIGHT_BAND_MID[band] != null ? WEIGHT_BAND_MID[band] : state.weight;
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
      weight: savedWeightKg(),
      weightBand: designValues && designValues.weightBand || weightBandFromKg(state.weight),
      size: sizeFromKg(savedWeightKg()),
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
      const profileSaves = document.querySelectorAll('[data-profile-save]');
      profileSaves.forEach(button => { button.disabled = true; });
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
        profileSaves.forEach(button => { button.disabled = false; });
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
        // The side menu shows the dog's name and photo: keep it in step.
        const savedDog = dogProfiles.find(dog => dog.id === (base.id || activeDogId));
        if(savedDog){ savedDog.name = base.name; savedDog.photo = base.photo; renderDogSwitcher(); }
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

  // ---------- Notifications: what the list shows (kept on this device) ----------
  // notifications-feed.js reads the same key, so a switch here changes the
  // list above it and the count on the bell.
  const NOTIF_KEY = 'dolopaws-notif-prefs';
  const NOTIF_OPTIONS = [
    { id:'hazards', label:'Hazard reports on saved trails', sub:'Always on. This is a safety message.', locked:true },
    { id:'notices', label:'News from ORMA', sub:'New areas and features. Safety notices always show.' },
    { id:'audits', label:'Newly checked trails', sub:'When ORMA checks a trail against its official sources.' },
  ];
  function loadNotifPrefs(){
    const defaults = { notices:true, audits:true };
    try { return Object.assign(defaults, JSON.parse(localStorage.getItem(NOTIF_KEY) || '{}')); }
    catch(e){ return defaults; }
  }
  let notifPrefs = loadNotifPrefs();
  function renderNotifs(){
    const list = $('notifList');
    if(!list) return;
    list.innerHTML = '';
    NOTIF_OPTIONS.forEach(option => {
      const on = option.locked || notifPrefs[option.id] !== false;
      const row = document.createElement('div');
      row.className = 'aa-row';
      row.innerHTML = '<div class="aa-row__txt"><b></b><span class="aa-d"></span></div><button type="button" class="aa-switch" role="switch"></button>';
      row.querySelector('b').textContent = tx(option.label);
      row.querySelector('.aa-d').textContent = tx(option.sub);
      const toggle = row.querySelector('.aa-switch');
      toggle.setAttribute('aria-checked', String(on));
      toggle.setAttribute('aria-label', tx(option.label));
      toggle.disabled = !!option.locked;
      toggle.addEventListener('click', () => {
        notifPrefs[option.id] = !on;
        try { localStorage.setItem(NOTIF_KEY, JSON.stringify(notifPrefs)); } catch(e){}
        renderNotifs();
        window.dispatchEvent(new CustomEvent('orma-notification-prefs-changed'));
      });
      list.appendChild(row);
    });
  }
  renderNotifs();

  // ---------- Privacy and data: download what this device holds ----------
  const downloadBtn = $('acctDownloadBtn');
  if(downloadBtn) downloadBtn.addEventListener('click', () => {
    const user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
    const bundle = { exportedAt:new Date().toISOString(), email:user ? user.email : null };
    ['dolopaws-profile-summary', NOTIF_KEY, 'dolopaws-metrics-v1'].forEach(key => {
      try { bundle[key] = JSON.parse(localStorage.getItem(key)); } catch(e){}
    });
    if(user){
      try { bundle['dolopaws-journal'] = JSON.parse(localStorage.getItem('dolopaws-journal-' + user.uid)); } catch(e){}
    }
    const finish = () => {
      const blob = new Blob([JSON.stringify(bundle, null, 2)], { type:'application/json' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'orma-data.json';
      link.click();
      URL.revokeObjectURL(link.href);
      const status = $('acctDataStatus');
      if(status){
        status.hidden = false;
        status.style.color = '#2C5C34';
        status.textContent = tx('Saved as {file}.', { file:'orma-data.json' });
      }
    };
    if(user && window.DoloPawsAuth.getDogProfiles){
      window.DoloPawsAuth.getDogProfiles().then(result => { bundle.dogProfiles = result && result.dogs || []; finish(); }).catch(finish);
    } else finish();
  });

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
  document.querySelectorAll('[data-acct-logout]').forEach(button => {
    button.addEventListener('click', () => setLogoutOpen(true));
  });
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
        return;
      }

      subline.hidden = true;
      subline.removeAttribute('aria-busy');
      loggedOutState.hidden = true;
      loggedInState.hidden = false;
      // Tell the open section it is on screen now (the notifications list waits for this).
      goSection(currentSection());

      // settings.html's "Delete account" deep-links here (#cancel) so the
      // destructive flow stays in one tested place.
      if(window.location.hash === '#cancel'){
        goSection('privacy');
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
      scoredDogId = profilesState.activeDogId;
      activeDogId = scoredDogId;
      // ?dog= (the header's dog menu) opens that dog and scores trails for it.
      if(requestedDogId && dogProfiles.some(dog => dog.id === requestedDogId) && requestedDogId !== scoredDogId){
        const switched = await window.DoloPawsAuth.selectDogProfile(requestedDogId);
        if(switched) scoredDogId = activeDogId = requestedDogId;
      }
      // ?view= (this page's side menu) only opens that dog's profile: trails
      // stay scored for the selected dog until "Score trails for …" is pressed.
      if(viewDogId && dogProfiles.some(dog => dog.id === viewDogId)) activeDogId = viewDogId;
      const activeProfile = dogProfiles.find(dog => dog.id === activeDogId) || {};
      // Add mode uses the same editor, with a blank dog and the current
      // owner's contact details carried across for convenience.
      const profile = addMode ? { owner:activeProfile.owner || {} } : activeProfile;
      base = profile;
      renderDogSwitcher();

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
      renderBreedList();
      breedInput.value = state.breed;
      renderDerived();
      if(profileLoadDegraded){
        // The cached summary identifies the dog but omits private health and
        // contact fields. Keep the editor read-only until the full read works.
        document.querySelectorAll('#profileDesign input, #profileDesign select, #profileDesign textarea, #profileDesign button')
          .forEach(control => {
            if(control.id !== 'profileLoadRetry' && !control.hasAttribute('data-dog-tab')) control.disabled = true;
          });
      }
      window.dispatchEvent(new CustomEvent('dolopaws-account-profile-loaded', { detail:{ profile } }));
    });
  });

  // First paint (before auth resolves) so the panel never looks broken.
  renderDerived();
})();

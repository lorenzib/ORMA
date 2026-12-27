(function () {
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars) {
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, function (m, k) { return (k in vars ? vars[k] : m); }) : text;
  }

  var OTHER_VALUE = '__other__';
  var DRAFT_KEY_PREFIX = 'dolopaws-dog-draft';

  var STEPS = [
    { id: 'basics', label: tx('Basics') },
    { id: 'breed',  label: tx('Breed & Size') },
    { id: 'health', label: tx('Health') },
    // No Behaviour step (owner, 16 Dec 2026): its six questions and "Preferred
    // walk length" never moved a score, because no walk carries the matching
    // facts yet. What a dog already has is kept and saved as it was; the step
    // comes back when walks can be scored on it. Heat is the Health step's box.
    { id: 'review', label: tx('Review') },
  ];

  // ---- State ----
  var stepIndex = 0;
  var isEditing = false;
  var editingDogId = null;
  var isDirty   = false;
  var phase     = 'form'; // 'draft-prompt' | 'form' | 'close-confirm'
  var data      = makeEmptyData();

  // ---- DOM ----
  var overlay   = document.getElementById('dogWizard');
  var titleEl   = document.getElementById('dwTitle');
  var subtitleEl= document.getElementById('dwSubtitle');
  var stepperEl = document.getElementById('dwStepper');
  var bodyEl    = document.getElementById('dwBody');
  var footerEl  = document.getElementById('dwFooter');
  var backBtn   = document.getElementById('dwBackBtn');
  var nextBtn   = document.getElementById('dwNextBtn');
  var closeBtn  = document.getElementById('dwCloseBtn');
  var toastEl   = document.getElementById('dwToast');

  // Pages without the wizard markup: register a no-op API and bail
  // instead of crashing on the missing elements.
  if (!overlay || !nextBtn || !backBtn || !closeBtn) {
    window.DoloPawsWizard = { open: function () {} };
    return;
  }

  // ---- Helpers ----
  // Data model matches the account page and scoring.js exactly:
  // ageBand / weightBand / structured conditions drive the match score.
  function makeEmptyData() {
    return {
      name: '', ageBand: '',
      breed: '', breedOther: '', weightBand: '', fitness: '',
      conditions: [], healthNotes: '', photo: null,
      behaviour: {}, preferredDurationMin: '',
    };
  }

  function isDogPhoto(value) {
    return typeof value === 'string' && value.startsWith('data:image/');
  }

  function downscaleDogPhoto(file) {
    return new Promise(function (resolve, reject) {
      var image = new Image();
      var url = URL.createObjectURL(file);
      image.onload = function () {
        try {
          var scale = Math.min(1, 300 / Math.max(image.width, image.height));
          var canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        } catch (error) {
          URL.revokeObjectURL(url);
          reject(error);
        }
      };
      image.onerror = function () { URL.revokeObjectURL(url); reject(new Error('decode failed')); };
      image.src = url;
    });
  }

  var AGE_BANDS = [
    ['u1', tx('Under 1 year (puppy)')], ['1-2', tx('1–2 years')],
    ['3-4', tx('3–4 years')], ['5-6', tx('5–6 years')],
    ['7-8', tx('7–8 years')], ['9-10', tx('9–10 years')],
    ['11-12', tx('11–12 years')], ['13plus', tx('13 years or older')],
  ];
  var WEIGHT_BANDS = [
    ['u5', tx('Under 5 kg')], ['5-10', '5–10 kg'], ['10-15', '10–15 kg'],
    ['15-20', '15–20 kg'], ['20-30', '20–30 kg'], ['30-40', '30–40 kg'],
    ['40-55', '40–55 kg'], ['55plus', tx('Over 55 kg')],
  ];
  // Each scale is ordered easiest-to-hardest, matching
  // scoring/recommendation-v1.js. Leaving one blank is meaningful: the
  // scorer stays silent about that trait rather than assuming the easy end.
  // Each scale is ordered easiest-to-hardest, matching
  // scoring/recommendation-v1.js. Leaving one blank is meaningful: the
  // scorer stays silent about that trait rather than assuming the easy end.
  var BEHAVIOUR_FIELDS = [
    ['recall', tx('Recall off-lead'), [
      ['reliable', tx('Reliable, comes back first time')],
      ['variable', tx('Variable, usually but not always')],
      ['unreliable', tx('Unreliable, stays on the lead')],
    ]],
    ['reactivity', tx('Reactivity to dogs or people'), [
      ['none', tx('Relaxed, takes others in their stride')],
      ['mild', tx('Mild, needs a little space')],
      ['strong', tx('Strong, needs real distance')],
    ]],
    ['preyDrive', tx('Prey drive'), [
      ['low', tx('Low, ignores wildlife')],
      ['moderate', tx('Moderate, notices and follows')],
      ['high', tx('High, will chase given the chance')],
    ]],
    ['livestockComfort', tx('Around livestock'), [
      ['confident', tx('Confident, settled around stock')],
      ['cautious', tx('Unsure, wary or over-interested')],
      ['reactive', tx('Reactive, barks or lunges')],
    ]],
    ['trafficComfort', tx('Around traffic'), [
      ['confident', tx('Confident, ignores passing vehicles')],
      ['cautious', tx('Unsure, startles near roads')],
      ['reactive', tx('Reactive, bolts or lunges at vehicles')],
    ]],
    ['crowdComfort', tx('In crowds'), [
      ['confident', tx('Confident, fine on a busy path')],
      ['cautious', tx('Unsure, prefers quieter routes')],
      ['reactive', tx('Reactive, needs to avoid busy trails')],
    ]],
    ['heatTolerance', tx('Heat tolerance'), [
      ['robust', tx('Robust, copes well in warm weather')],
      ['average', tx('Average, slows down when it is hot')],
      ['low', tx('Low, struggles in the heat')],
    ]],
    // Open chairlifts can be fatal for a dog not used to them. Only a "rides
    // calmly" answer, and only for a dog light enough to be held (8 kg or
    // under), keeps chairlift-assisted routes in the recommendations.
    ['chairlift', tx('Open chairlifts'), [
      ['never', tx('Not for us, or never tried')],
      ['ok', tx('Rides calmly, held on my lap with harness and lead (8 kg or under)')],
    ]],
  ];
  var DURATION_OPTIONS = [
    ['30', tx('About 30 minutes')], ['60', tx('About 1 hour')], ['90', tx('About 1.5 hours')],
    ['120', tx('About 2 hours')], ['180', tx('About 3 hours')], ['240', tx('4 hours or more')],
  ];
  var BEHAVIOUR_LABELS = {};
  BEHAVIOUR_FIELDS.forEach(function (f) {
    BEHAVIOUR_LABELS[f[0]] = {};
    f[2].forEach(function (o) { BEHAVIOUR_LABELS[f[0]][o[0]] = o[1].split(', ')[0]; });
  });

  // One list of words for the quick form, this form and Account (owner, 17 Dec 2026).
  var CONDITION_OPTIONS = [
    ['joints', tx('Joints or hips')],
    ['back', tx('Back or discs')],
    ['recovering', tx('Recovering from injury or surgery')],
    ['cardiac', tx('Heart condition')],
    ['overweight', tx('Overweight')],
    ['heat', tx('Struggles in heat, flat-nosed')],
    ['vision', tx('Poor sight or hearing')],
    ['breathing', tx('Breathing condition')],
    ['underweight', tx('Underweight')],
  ];
  var CONDITION_LABELS = {
    joints: tx('Joints or hips'), back: tx('Back or discs'),
    heat: tx('Struggles in heat, flat-nosed'), cardiac: tx('Heart condition'),
    recovering: tx('Recovering from injury or surgery'), vision: tx('Poor sight or hearing'),
    overweight: tx('Overweight'),
    breathing: tx('Breathing condition'), underweight: tx('Underweight'),
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ---- Draft persistence ----
  function getDraftKey() {
    var uid = window.DoloPawsAuth &&
              window.DoloPawsAuth.currentUser &&
              window.DoloPawsAuth.currentUser.uid;
    return uid ? DRAFT_KEY_PREFIX + '-' + uid : DRAFT_KEY_PREFIX;
  }

  function saveDraft() {
    try {
      localStorage.setItem(getDraftKey(), JSON.stringify({
        data: data, step: stepIndex, ts: Date.now()
      }));
    } catch (e) {}
  }

  function loadDraft() {
    try {
      var raw = localStorage.getItem(getDraftKey());
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.data !== 'object') return null;
      // Expire after 7 days
      if (Date.now() - (parsed.ts || 0) > 7 * 86400 * 1000) {
        clearDraft();
        return null;
      }
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function clearDraft() {
    try { localStorage.removeItem(getDraftKey()); } catch (e) {}
  }

  // ---- Focus management ----
  var preFocusEl = null;

  function getFocusable() {
    return Array.from(overlay.querySelectorAll(
      'a[href],button:not([disabled]),input:not([disabled]),' +
      'select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
    )).filter(function (el) { return !el.closest('[hidden]') && el.offsetParent !== null; });
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      requestClose();
      return;
    }
    if (e.key !== 'Tab') return;
    var focusable = getFocusable();
    if (!focusable.length) return;
    var first = focusable[0];
    var last  = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { last.focus(); e.preventDefault(); }
    } else {
      if (document.activeElement === last)  { first.focus(); e.preventDefault(); }
    }
  }

  // ---- Render ----
  function render() {
    renderStepper();
    renderBody();
    renderFooter();
  }

  function renderStepper() {
    // Mobile app chrome (Dog Profile Setup design): thin progress bar +
    // "Step X of Y" label. The elements only display at phone widths.
    var progressEl = document.getElementById('dwProgress');
    var stepCountEl = document.getElementById('dwStepCount');
    if (phase !== 'form') {
      stepperEl.hidden = true;
      if (progressEl) progressEl.hidden = true;
      if (stepCountEl) stepCountEl.hidden = true;
      return;
    }
    if (progressEl) {
      progressEl.hidden = false;
      var fill = progressEl.firstElementChild;
      if (fill) fill.style.width = Math.round(((stepIndex + 1) / STEPS.length) * 100) + '%';
    }
    if (stepCountEl) {
      stepCountEl.hidden = false;
      stepCountEl.textContent = tx('Step {n} of {total}', { n: stepIndex + 1, total: STEPS.length });
    }
    stepperEl.hidden = false;
    stepperEl.innerHTML = STEPS.map(function (s, i) {
      var cls = i < stepIndex ? 'done' : (i === stepIndex ? 'active' : '');
      var dot = i < stepIndex ? '&#10003;' : (i + 1);
      var ariaCurrent = i === stepIndex ? 'step' : 'false';
      var connector = i < STEPS.length - 1
        ? '<div class="dw-connector" aria-hidden="true"></div>'
        : '';
      return '<div class="dw-step ' + cls + '" role="listitem" aria-current="' + ariaCurrent + '">' +
               '<div class="dw-step-dot" aria-hidden="true">' + dot + '</div>' +
               '<span class="dw-step-label">' + esc(s.label) + '</span>' +
             '</div>' + connector;
    }).join('');
  }

  function renderFooter() {
    if (phase !== 'form') {
      footerEl.hidden = true;
      return;
    }
    footerEl.hidden = false;
    // Desktop keeps the invisible-but-present Back so "Next" stays pinned
    // right; the phone layout collapses it entirely (see .dw-back-none).
    backBtn.style.visibility = stepIndex === 0 ? 'hidden' : 'visible';
    backBtn.classList.toggle('dw-back-none', stepIndex === 0);
    var isLast = stepIndex === STEPS.length - 1;
    var isGuest = !(window.DoloPawsAuth && window.DoloPawsAuth.currentUser);
    if (isLast) {
      nextBtn.textContent = isEditing ? tx('Save changes')
        : (isGuest
          ? (data.name.trim() ? tx('See {name}\u2019s matches \u2192', { name: data.name.trim() }) : tx('See my dog\u2019s matches \u2192'))
          : tx('Save dog'));
    } else {
      nextBtn.textContent = tx('Next \u2192');
    }
    nextBtn.disabled = false;
  }

  function renderBody() {
    bodyEl.innerHTML = '';
    if (phase === 'draft-prompt') {
      renderDraftPrompt();
    } else if (phase === 'close-confirm') {
      renderCloseConfirm();
    } else if (phase === 'payoff') {
      renderPayoff();
    } else {
      renderFormStep();
    }
    bodyEl.scrollTop = 0;
  }

  // ---- Draft prompt view ----
  function renderDraftPrompt() {
    var draft = loadDraft();
    var draftText = draft && draft.data && draft.data.name
      ? tx('You have an unfinished profile for {name}. Pick up where you left off or start fresh.', { name: esc(draft.data.name) })
      : tx('You have an unfinished profile. Pick up where you left off or start fresh.');
    titleEl.textContent = tx('Resume your draft?');
    subtitleEl.textContent = '';
    bodyEl.innerHTML =
      '<div class="dw-info-panel">' +
        '<div class="dw-info-icon" aria-hidden="true">&#128221;</div>' +
        '<p class="dw-info-text">' + draftText + '</p>' +
        '<div class="dw-info-actions">' +
          '<button class="dw-btn-primary" id="dwResumeDraftBtn">' + tx('Resume draft') + '</button>' +
          '<button class="dw-btn-ghost" id="dwStartOverBtn">' + tx('Start over') + '</button>' +
        '</div>' +
      '</div>';
    document.getElementById('dwResumeDraftBtn').addEventListener('click', resumeDraft);
    document.getElementById('dwStartOverBtn').addEventListener('click', startFresh);
  }

  function resumeDraft() {
    var draft = loadDraft();
    if (draft) {
      data      = Object.assign(makeEmptyData(), draft.data);
      if (!Array.isArray(data.conditions)) data.conditions = [];
      stepIndex = Math.min(draft.step || 0, STEPS.length - 1);
    }
    setFormTitle();
    phase    = 'form';
    isDirty  = false;
    render();
    focusFirstIn(bodyEl);
  }

  function startFresh() {
    clearDraft();
    data      = makeEmptyData();
    stepIndex = 0;
    setFormTitle();
    phase    = 'form';
    isDirty  = false;
    render();
    focusFirstIn(bodyEl);
  }

  // ---- Close-confirm view ----
  function renderCloseConfirm() {
    titleEl.textContent = tx('Save your progress?');
    subtitleEl.textContent = '';
    bodyEl.innerHTML =
      '<div class="dw-info-panel">' +
        '<div class="dw-info-icon" aria-hidden="true">&#128190;</div>' +
        '<p class="dw-info-text">' + tx('You haven\'t finished adding your dog. Save a draft to continue later, or discard your changes.') + '</p>' +
        '<div class="dw-info-actions">' +
          '<button class="dw-btn-primary" id="dwSaveDraftBtn">' + tx('Save draft') + '</button>' +
          '<button class="dw-btn-ghost" id="dwDiscardCloseBtn">' + tx('Discard &amp; close') + '</button>' +
        '</div>' +
        '<button class="dw-keep-link" id="dwKeepEditingBtn">&#8592; ' + tx('Keep editing') + '</button>' +
      '</div>';
    document.getElementById('dwSaveDraftBtn').addEventListener('click', function () {
      saveDraft();
      doClose();
    });
    document.getElementById('dwDiscardCloseBtn').addEventListener('click', function () {
      clearDraft();
      doClose();
    });
    document.getElementById('dwKeepEditingBtn').addEventListener('click', function () {
      setFormTitle();
      phase = 'form';
      render();
      focusFirstIn(bodyEl);
    });
  }

  // ---- Form steps ----
  function renderFormStep() {
    var step = STEPS[stepIndex];
    if (step.id === 'basics')  renderBasicsStep();
    else if (step.id === 'breed')  renderBreedStep();
    else if (step.id === 'health') renderHealthStep();
    else if (step.id === 'behaviour') renderBehaviourStep();
    else if (step.id === 'review') renderReviewStep();
  }

  function renderBasicsStep() {
    var ageOpts = '<option value="">' + tx('Select an age\u2026') + '</option>' +
      AGE_BANDS.map(function (b) {
        return '<option value="' + b[0] + '"' + (data.ageBand === b[0] ? ' selected' : '') + '>' + b[1] + '</option>';
      }).join('');

    bodyEl.innerHTML =
      '<div class="dw-field-group">' +
        '<label class="dw-label" for="dwName">' +
          tx('Dog name') + ' <span class="dw-required" aria-label="' + tx('required') + '">*</span>' +
        '</label>' +
        '<input type="text" class="dw-input" id="dwName" placeholder="' + tx('e.g. Eddie') + '"' +
               ' value="' + esc(data.name) + '" maxlength="40" autocomplete="off"' +
               ' aria-required="true" aria-describedby="dwNameErr">' +
        '<span class="dw-field-error" id="dwNameErr" role="alert" hidden>' +
          tx('Please enter your dog\'s name (2\u201340 characters).') +
        '</span>' +
      '</div>' +
      '<div class="dw-field-group">' +
        '<label class="dw-label" for="dwAgeBand">' +
          tx('Age') + ' <span class="dw-required" aria-label="' + tx('required') + '">*</span>' +
        '</label>' +
        '<select class="dw-select" id="dwAgeBand" aria-required="true" aria-describedby="dwAgeErr">' +
          ageOpts +
        '</select>' +
        '<span class="dw-field-error" id="dwAgeErr" role="alert" hidden>' +
          tx('Please select an age range.') +
        '</span>' +
      '</div>' +
      '<div class="dw-field-group">' +
        '<span class="dw-label">' + tx('Photo') + ' <span class="dw-optional">' + tx('(optional)') + '</span></span>' +
        '<div class="dw-photo-picker">' +
          '<div class="dw-photo-preview" id="dwPhotoPreview" aria-hidden="true"></div>' +
          '<div class="dw-photo-actions">' +
            '<button type="button" class="dw-btn-ghost" id="dwPhotoBtn">' +
              (isDogPhoto(data.photo) ? tx('Change photo') : tx('Add photo')) +
            '</button>' +
            '<button type="button" class="dw-photo-remove" id="dwPhotoRemove"' +
              (isDogPhoto(data.photo) ? '' : ' hidden') + '>' + tx('Remove') + '</button>' +
            '<span class="dw-photo-help" id="dwPhotoHelp">' + tx('JPG, PNG or WebP · maximum 8 MB') + '</span>' +
          '</div>' +
        '</div>' +
        '<input type="file" id="dwPhotoInput" accept="image/jpeg,image/png,image/webp" hidden>' +
      '</div>';

    var nameInput = document.getElementById('dwName');
    nameInput.addEventListener('input', function () {
      data.name = nameInput.value;
      isDirty   = true;
      document.getElementById('dwNameErr').hidden = true;
    });
    var ageSelect = document.getElementById('dwAgeBand');
    ageSelect.addEventListener('change', function () {
      data.ageBand = ageSelect.value;
      isDirty      = true;
      document.getElementById('dwAgeErr').hidden = true;
    });

    var photoInput = document.getElementById('dwPhotoInput');
    var photoButton = document.getElementById('dwPhotoBtn');
    var photoRemove = document.getElementById('dwPhotoRemove');
    var photoPreview = document.getElementById('dwPhotoPreview');
    var photoHelp = document.getElementById('dwPhotoHelp');
    function paintPhoto() {
      if (isDogPhoto(data.photo)) {
        photoPreview.style.backgroundImage = 'url("' + data.photo + '")';
        photoPreview.classList.add('has-photo');
        photoButton.textContent = tx('Change photo');
        photoRemove.hidden = false;
      } else {
        photoPreview.style.backgroundImage = '';
        photoPreview.classList.remove('has-photo');
        photoButton.textContent = tx('Add photo');
        photoRemove.hidden = true;
      }
    }
    paintPhoto();
    photoButton.addEventListener('click', function () { photoInput.click(); });
    photoRemove.addEventListener('click', function () {
      data.photo = null;
      isDirty = true;
      photoHelp.textContent = tx('Photo removed');
      paintPhoto();
    });
    photoInput.addEventListener('change', function () {
      var file = photoInput.files && photoInput.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/') || file.size > 8 * 1024 * 1024) {
        photoHelp.textContent = tx('Choose a JPG, PNG or WebP smaller than 8 MB.');
        photoInput.value = '';
        return;
      }
      photoButton.disabled = true;
      photoHelp.textContent = tx('Preparing photo…');
      downscaleDogPhoto(file).then(function (photo) {
        data.photo = photo;
        isDirty = true;
        photoButton.disabled = false;
        photoHelp.textContent = tx('Photo ready to save with this dog.');
        paintPhoto();
      }).catch(function () {
        photoButton.disabled = false;
        photoHelp.textContent = tx('That image could not be read. Please choose another.');
      });
      photoInput.value = '';
    });
    setTimeout(function () { nameInput.focus(); }, 50);
  }

  function renderBreedStep() {
    var breeds = (typeof DOG_BREEDS !== 'undefined') ? DOG_BREEDS : [];
    // Use an in-page listbox because mobile browsers expose datalists inconsistently.
    var startValue = data.breed === OTHER_VALUE ? data.breedOther : data.breed;

    bodyEl.innerHTML =
      '<div class="dw-field-group">' +
        '<label class="dw-label" for="dwBreed">' +
          tx('Breed') + ' <span class="dw-required" aria-label="' + tx('required') + '">*</span>' +
        '</label>' +
        '<input type="text" class="dw-input" id="dwBreed" role="combobox"' +
               ' autocomplete="off" placeholder="' + tx('Start typing a breed\u2026') + '"' +
               ' value="' + esc(startValue) + '"' +
               ' aria-autocomplete="list" aria-expanded="false" aria-controls="dwBreedList"' +
               ' aria-required="true" aria-describedby="dwBreedErr">' +
        '<div id="dwBreedList" class="breed-suggestions" role="listbox" hidden></div>' +
        '<span class="dw-field-error" id="dwBreedErr" role="alert" hidden>' +
          tx('Please tell us the breed \u2014 pick a suggestion or type your own.') +
        '</span>' +
      '</div>' +
      '<div class="dw-field-group">' +
        '<label class="dw-label" for="dwWeightBand">' +
          tx('Weight') + ' <span class="dw-optional">' + tx('(optional \u2014 improves accuracy)') + '</span>' +
        '</label>' +
        '<select class="dw-select" id="dwWeightBand">' +
          '<option value="">' + tx('Select a weight range\u2026') + '</option>' +
          WEIGHT_BANDS.map(function (b) {
            return '<option value="' + b[0] + '"' + (data.weightBand === b[0] ? ' selected' : '') + '>' + b[1] + '</option>';
          }).join('') +
        '</select>' +
      '</div>' +
      '<div class="dw-field-group">' +
        '<span class="dw-label" id="dwFitnessLabel">' +
          tx('Fitness level') + ' <span class="dw-required" aria-label="' + tx('required') + '">*</span>' +
        '</span>' +
        '<div class="dw-option-group" role="group" aria-labelledby="dwFitnessLabel">' +
          optBtn('fitness', 'low',      tx('Low: short flat walks, up to 5 km')) +
          optBtn('fitness', 'moderate', tx('Moderate: a couple of hours, some climbing, up to 10 km')) +
          optBtn('fitness', 'high',     tx('High: all-day routes, up to 18 km')) +
        '</div>' +
        '<span class="dw-field-error" id="dwFitnessErr" role="alert" hidden>' +
          tx('Please select a fitness level.') +
        '</span>' +
      '</div>';

    var breedInput = document.getElementById('dwBreed');
    var breedList = document.getElementById('dwBreedList');
    function syncBreedFromInput() {
      data.breed = breedInput.value;
      data.breedOther = '';
      isDirty = true;
      if (breedInput.value.trim()) document.getElementById('dwBreedErr').hidden = true;
    }
    function selectBreedOption(option) {
      if (!option) return;
      breedInput.value = option.dataset.breed;
      syncBreedFromInput();
      breedList.hidden = true;
      breedInput.setAttribute('aria-expanded', 'false');
      breedInput.focus();
    }
    function paintBreedSuggestions() {
      var q = breedInput.value.trim();
      var matches = typeof breedSuggestions === 'function' ? breedSuggestions(q, 8) : breeds.filter(function (b) { return b.toLowerCase().includes(q.toLowerCase()); }).slice(0, 8);
      breedList.innerHTML = matches.map(function (name) { return '<button type="button" class="breed-suggestion" role="option" data-breed="' + esc(name) + '">' + esc(name) + '</button>'; }).join('');
      breedList.hidden = !q || !matches.length;
      breedInput.setAttribute('aria-expanded', String(!breedList.hidden));
    }
    breedList.addEventListener('pointerdown', function (event) {
      var option = event.target.closest('[data-breed]');
      if (!option) return;
      event.preventDefault();
      selectBreedOption(option);
    });
    // iOS and embedded webviews do not always deliver pointerdown before the
    // synthetic click. Keep click as a complete selection path of its own.
    breedList.addEventListener('click', function (event) {
      var option = event.target.closest('[data-breed]');
      if (!option) return;
      event.preventDefault();
      selectBreedOption(option);
    });
    breedInput.addEventListener('input', function () {
      syncBreedFromInput();
      paintBreedSuggestions();
    });
    breedInput.addEventListener('change', syncBreedFromInput);
    breedInput.addEventListener('compositionend', function () {
      syncBreedFromInput();
      paintBreedSuggestions();
    });
    breedInput.addEventListener('focus', paintBreedSuggestions);
    breedInput.addEventListener('blur', function () { setTimeout(function () { breedList.hidden = true; breedInput.setAttribute('aria-expanded', 'false'); }, 150); });
    var weightSelect = document.getElementById('dwWeightBand');
    weightSelect.addEventListener('change', function () {
      data.weightBand = weightSelect.value;
      isDirty = true;
    });
    wireOptionGroup(bodyEl);
    setTimeout(function () { breedInput.focus(); }, 50);
  }

  function renderHealthStep() {
    bodyEl.innerHTML =
      '<p class="dw-step-hint">' + tx('All fields in this step are optional, they help us flag trails that might not be a good fit. Only these structured facts move the score; free-text notes are kept for you.') + '</p>' +
      '<div class="dw-field-group">' +
        '<span class="dw-label" id="dwCondLabel">' +
          tx('Health conditions') + ' <span class="dw-optional">' + tx('(optional)') + '</span>' +
        '</span>' +
        '<div class="dw-cond-list" role="group" aria-labelledby="dwCondLabel">' +
          CONDITION_OPTIONS.map(function (c) {
            var checked = data.conditions.indexOf(c[0]) !== -1 ? ' checked' : '';
            return '<label class="dw-cond-item"><input type="checkbox" name="dwCond" value="' + c[0] + '"' + checked + '> <span>' + c[1] + '</span></label>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="dw-field-group">' +
        '<label class="dw-label" for="dwNotes">' +
          tx('Anything else worth knowing?') + ' <span class="dw-optional">' + tx('(optional)') + '</span>' +
        '</label>' +
        '<textarea class="dw-textarea" id="dwNotes" rows="3" maxlength="400"' +
                  ' placeholder="' + tx('Allergies, medications, recent injuries, vet notes…') + '">' + esc(data.healthNotes) + '</textarea>' +
      '</div>';

    bodyEl.querySelectorAll('input[name="dwCond"]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        data.conditions = Array.from(bodyEl.querySelectorAll('input[name="dwCond"]:checked'))
          .map(function (el) { return el.value; });
        isDirty = true;
      });
    });
    var notesEl = document.getElementById('dwNotes');
    notesEl.addEventListener('input', function () { data.healthNotes = notesEl.value; isDirty = true; });
  }

  function renderBehaviourStep() {
    function selectFor(key, label, options, value) {
      return '<div class="dw-field-group">' +
          '<label class="dw-label" for="dwB_' + key + '">' +
            esc(label) + ' <span class="dw-optional">' + tx('(optional)') + '</span>' +
          '</label>' +
          '<select class="dw-select" id="dwB_' + key + '" data-behaviour-key="' + key + '">' +
            '<option value="">' + tx('Not sure yet\u2026') + '</option>' +
            options.map(function (o) {
              return '<option value="' + o[0] + '"' +
                (value === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
            }).join('') +
          '</select>' +
        '</div>';
    }

    bodyEl.innerHTML =
      '<p class="dw-step-hint">' + tx('These shape where a route is safe for your dog, not just how hard it is. Every answer is optional. Leave one blank and ORMA stays quiet about it rather than guessing.') + '</p>' +
      BEHAVIOUR_FIELDS.map(function (f) {
        return selectFor(f[0], f[1], f[2], data.behaviour[f[0]]);
      }).join('') +
      selectFor('preferredDurationMin', tx('Preferred walk length'), DURATION_OPTIONS, data.preferredDurationMin);

    bodyEl.querySelectorAll('select[data-behaviour-key]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var key = sel.dataset.behaviourKey;
        isDirty = true;
        if (key === 'preferredDurationMin') {
          data.preferredDurationMin = sel.value;
          return;
        }
        if (sel.value) data.behaviour[key] = sel.value;
        else delete data.behaviour[key];
      });
    });
    focusFirstIn(bodyEl);
  }

  function renderReviewStep() {
    var breedDisplay = data.breed === OTHER_VALUE ? data.breedOther : data.breed;
    var fitMap = { low: tx('Low'), moderate: tx('Moderate'), high: tx('High') };
    var ageLabel = (AGE_BANDS.filter(function (b) { return b[0] === data.ageBand; })[0] || [])[1] || '';
    var weightLabel = (WEIGHT_BANDS.filter(function (b) { return b[0] === data.weightBand; })[0] || [])[1] || '';
    var condLabels = data.conditions.map(function (c) { return CONDITION_LABELS[c] || c; }).join(', ');

    function row(label, value) {
      return value
        ? '<div class="dw-review-row"><span class="dw-review-key">' + label + '</span>' +
          '<span class="dw-review-val">' + esc(value) + '</span></div>'
        : '';
    }

    var healthSection = (data.conditions.length || data.healthNotes)
      ? '<div class="dw-review-section">' +
          '<div class="dw-review-title">' + tx('Health') + '</div>' +
          '<div class="dw-review-rows">' +
            row(tx('Conditions'), condLabels) +
            row(tx('Notes'), data.healthNotes) +
          '</div>' +
        '</div>'
      : '';

    var behaviourRows = BEHAVIOUR_FIELDS
      .filter(function (f) { return data.behaviour[f[0]]; })
      .map(function (f) { return row(f[1], BEHAVIOUR_LABELS[f[0]][data.behaviour[f[0]]]); })
      .join('');
    var durationLabel = (DURATION_OPTIONS.filter(function (o) {
      return o[0] === data.preferredDurationMin;
    })[0] || [])[1] || '';
    if (durationLabel) behaviourRows += row(tx('Preferred walk length'), durationLabel);
    var behaviourSection = behaviourRows
      ? '<div class="dw-review-section">' +
          '<div class="dw-review-title">' + tx('Behaviour') + '</div>' +
          '<div class="dw-review-rows">' + behaviourRows + '</div>' +
        '</div>'
      : '';

    bodyEl.innerHTML =
      '<p class="dw-step-hint">' + tx('Review your dog\'s profile before saving.') + '</p>' +
      '<div class="dw-review-card">' +
        '<div class="dw-review-section">' +
          '<div class="dw-review-title">' + tx('Basics') + '</div>' +
          '<div class="dw-review-rows">' +
            row(tx('Name'), data.name) +
            row(tx('Age'),  ageLabel) +
          '</div>' +
        '</div>' +
        '<div class="dw-review-section">' +
          '<div class="dw-review-title">' + tx('Breed &amp; Size') + '</div>' +
          '<div class="dw-review-rows">' +
            row(tx('Breed'),         breedDisplay) +
            row(tx('Weight'),        weightLabel) +
            row(tx('Fitness level'), fitMap[data.fitness] || data.fitness) +
          '</div>' +
        '</div>' +
        healthSection +
        behaviourSection +
      '</div>';
  }

  // ---- Shared helpers ----
  function optBtn(key, value, label) {
    var sel = data[key] === value ? ' selected' : '';
    return '<button type="button" class="dw-option' + sel + '" data-key="' + key + '" data-value="' + value + '">' +
             label +
           '</button>';
  }

  function wireOptionGroup(container) {
    var errMap = {
      fitness: 'dwFitnessErr',
    };
    container.querySelectorAll('.dw-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.dataset.key;
        data[key] = btn.dataset.value;
        isDirty   = true;
        btn.closest('.dw-option-group').querySelectorAll('.dw-option')
           .forEach(function (b) { b.classList.remove('selected'); });
        btn.classList.add('selected');
        if (errMap[key]) {
          var errEl = document.getElementById(errMap[key]);
          if (errEl) errEl.hidden = true;
        }
      });
    });
  }

  function focusFirstIn(container) {
    setTimeout(function () {
      var focusable = getFocusable();
      if (focusable.length) focusable[0].focus();
    }, 50);
  }

  // ---- Validation ----
  function validateCurrentStep() {
    var step = STEPS[stepIndex];
    if (step.id === 'basics') {
      var nameOk = data.name.trim().length >= 2;
      var ageOk  = !!data.ageBand;
      if (!nameOk) document.getElementById('dwNameErr').hidden = false;
      if (!ageOk)  document.getElementById('dwAgeErr').hidden  = false;
      if (!nameOk) { document.getElementById('dwName').focus(); }
      else if (!ageOk) { document.getElementById('dwAgeBand').focus(); }
      return nameOk && ageOk;
    }
    if (step.id === 'breed') {
      // Read the rendered value at validation time as well. Some mobile
      // keyboards update the textbox before their final input/change event.
      var breedInput = document.getElementById('dwBreed');
      if (breedInput) {
        data.breed = breedInput.value;
        data.breedOther = '';
      }
      var breedOk   = !!(data.breed === OTHER_VALUE ? data.breedOther.trim() : String(data.breed || '').trim());
      var fitnessOk = !!data.fitness;
      if (!breedOk)   document.getElementById('dwBreedErr').hidden   = false;
      if (!fitnessOk) document.getElementById('dwFitnessErr').hidden = false;
      if (!breedOk) { document.getElementById('dwBreed').focus(); }
      return breedOk && fitnessOk;
    }
    return true;
  }

  // ---- Navigation ----
  nextBtn.addEventListener('click', function () {
    if (!validateCurrentStep()) return;
    if (stepIndex === STEPS.length - 1) {
      finishWizard();
    } else {
      stepIndex++;
      render();
      focusFirstIn(bodyEl);
    }
  });

  backBtn.addEventListener('click', function () {
    if (stepIndex > 0) {
      stepIndex--;
      render();
      focusFirstIn(bodyEl);
    }
  });

  // ---- Close ----
  function requestClose() {
    if (phase === 'close-confirm' || phase === 'draft-prompt' || phase === 'payoff') {
      doClose();
      return;
    }
    if (isDirty) {
      phase = 'close-confirm';
      render();
      focusFirstIn(bodyEl);
    } else {
      doClose();
    }
  }

  function doClose() {
    overlay.hidden = true;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', onKeyDown);
    phase = 'form';
    if (preFocusEl) { preFocusEl.focus(); preFocusEl = null; }
  }

  closeBtn.addEventListener('click', requestClose);

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) requestClose();
  });

  // ---- Submit ----
  // Builds the SAME profile object account.js saves, so scoring.js,
  // script.js and trail.js read it with zero translation.
  function buildProfile() {
    var conditions = data.conditions.slice();
    var behaviour = {};
    Object.keys(data.behaviour).forEach(function (key) {
      if (data.behaviour[key]) behaviour[key] = data.behaviour[key];
    });
    var minutes = parseInt(data.preferredDurationMin, 10);
    if (minutes > 0) behaviour.preferredDurationMin = minutes;
    return {
      name:       data.name.trim(),
      breed:      data.breed === OTHER_VALUE ? data.breedOther.trim() : String(data.breed || '').trim(),
      fitness:    data.fitness,
      dob:        null,
      ageBand:    data.ageBand || null,
      weightBand: data.weightBand || null,
      conditions: conditions,
      healthNotes: data.healthNotes.trim(),
      photo:      isDogPhoto(data.photo) ? data.photo : null,
      behaviour:  behaviour,
      // Legacy mirrors so any cached older script keeps working.
      jointIssues: conditions.indexOf('joints') !== -1,
      heatIssues:  conditions.indexOf('heat') !== -1,
    };
  }

  function finishWizard() {
    var profile = buildProfile();
    var auth = window.DoloPawsAuth;
    var user = auth && auth.currentUser;

    if (user) {
      // Logged in: add directly. Reading the whole dog list first created an
      // unnecessary second network round-trip and could leave this button
      // stuck even though the subsequent transaction was never started.
      nextBtn.disabled = true;
      nextBtn.textContent = tx('Saving…');
      Promise.resolve().then(function () {
        if (isEditing && editingDogId && typeof auth.setDogProfile === 'function') {
          return auth.setDogProfile(profile, editingDogId);
        }
        if (typeof auth.addDogProfile === 'function') {
          return auth.addDogProfile(profile);
        }
        return typeof auth.setDogProfile === 'function'
          ? auth.setDogProfile(profile)
          : false;
      }).then(function (ok) {
        if (!ok) {
          throw new Error('dog-profile-save-failed');
        }
        clearDraft();
        window.dispatchEvent(new CustomEvent('dolopaws-dog-profile-saved', { detail: { profile: profile } }));
        doClose();
        showToast(tx('{name} was saved successfully.', { name: profile.name }));
      }).catch(function (error) {
        console.error('Failed to save dog from wizard:', error);
        nextBtn.disabled = false;
        nextBtn.textContent = isEditing ? tx('Save changes') : tx('Save dog');
        showToast(tx('We couldn’t save your dog. Check your connection and try again.'));
      });
      return;
    }

    // A guest's dog is kept for the session as soon as it is complete, so
    // every other trail scores for their dog straight away. Signing up is
    // still only asked for when they try to save something.
    saveDraft();
    try {
      localStorage.setItem(PENDING_PROFILE_KEY, JSON.stringify(profile));
    } catch (e) {}
    window.dispatchEvent(new CustomEvent('dolopaws-dog-profile-saved', {
      detail: { profile: profile, guest: true },
    }));

    if (returnToPage) {
      doClose();
      return;
    }

    // Otherwise: show the payoff (their dog's real matches) BEFORE any
    // account ask. The draft is kept so nothing is lost if they bail.
    phase = 'payoff';
    render();
    focusFirstIn(bodyEl);
  }

  // ---- Payoff view (guests only) ----
  var PENDING_PROFILE_KEY = 'dolopaws-pending-dog-profile';

  function renderPayoff() {
    var profile = buildProfile();
    stepperEl.hidden = true;
    footerEl.hidden  = true;

    var canScore = typeof trails !== 'undefined'
      && typeof scoreTrail === 'function'
      && typeof effectiveOverrides === 'function';

    var countLine = '';
    var topCards  = '';
    if (canScore) {
      var overrides = effectiveOverrides(profile, null);
      var scored = trails
        .map(function (t) { return { t: t, score: scoreTrail(t, overrides) }; })
        .sort(function (a, b) { return b.score - a.score; });
      // Same bar the homepage uses for "a match" (NEW_MATCH_THRESHOLD).
      var good = scored.filter(function (s) { return s.score >= 70; });
      var strong = scored.filter(function (s) { return s.score >= 85; });

      // For a fit dog nearly everything clears 70%, "163 of 167" reads
      // as no filter at all. When matches are abundant, lead with the
      // strong ones instead; the number stays honest either way.
      if (good.length > trails.length * 0.6 && strong.length > 0) {
        titleEl.textContent = tx('{count} trails are a strong match for {name}', { count: strong.length, name: profile.name });
      } else {
        titleEl.textContent = tx('{count} of {total} trails match {name}', { count: good.length, total: trails.length, name: profile.name });
      }
      subtitleEl.textContent = tx('Scored on terrain, distance, exposure, heat and shade, for {name}’s build, age and health.', { name: profile.name });

      topCards = '<div class="dw-payoff-list">' +
        scored.slice(0, 3).map(function (s) {
          return '<div class="dw-payoff-row">' +
            '<span class="dw-payoff-name">' + esc(s.t.name) + '</span>' +
            '<span class="dw-payoff-meta">' + esc(s.t.area || '') + (s.t.distance ? ' · ' + s.t.distance + ' km' : '') + '</span>' +
            '<span class="dw-payoff-score">' + s.score + '%</span>' +
          '</div>';
        }).join('') +
        '</div>';
    } else {
      titleEl.textContent = tx('{name}’s profile is ready', { name: profile.name });
      subtitleEl.textContent = '';
    }

    bodyEl.innerHTML =
      '<div class="dw-payoff">' +
        topCards +
        '<button class="dw-btn-primary dw-payoff-cta" id="dwSaveProfileBtn">' +
          tx('Create a free account to save {name}’s profile →', { name: esc(profile.name) }) +
        '</button>' +
        '<p class="dw-payoff-hint">' + tx('Their matches will follow you across devices, nothing to re-enter.') + '</p>' +
        '<button class="dw-keep-link" id="dwSkipSaveBtn">' + tx('Not now, keep browsing') + '</button>' +
      '</div>';

    document.getElementById('dwSaveProfileBtn').addEventListener('click', function () {
      try {
        localStorage.setItem(PENDING_PROFILE_KEY, JSON.stringify(profile));
      } catch (e) {}
      doClose();
      if (window.DoloPawsAuthUI) {
        window.DoloPawsAuthUI.openSignup();
        // Reframe the auth modal: the user is saving, not "registering".
        var authTitle = document.getElementById('authTitle');
        var authHint  = document.getElementById('authHint');
        if (authTitle) authTitle.textContent = tx('Save {name}’s profile', { name: profile.name });
        if (authHint)  authHint.textContent  = tx('Create a free account so {name}’s matches follow you across devices.', { name: profile.name });
      }
    });
    document.getElementById('dwSkipSaveBtn').addEventListener('click', function () {
      // Draft already saved, they can resume any time from the CTA.
      doClose();
      showToast(tx('{name}’s profile is kept as a draft on this device.', { name: profile.name }));
    });
  }

  // ---- Toast ----
  var toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    if (toastTimer) clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastEl.className = 'dw-toast dw-toast--in';
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
      toastEl.className = 'dw-toast';
    }, 3500);
  }

  // ---- Title helper ----
  function setFormTitle() {
    titleEl.textContent   = isEditing ? tx('Edit dog') : tx('Add a dog');
    subtitleEl.textContent = isEditing
      ? tx('Update your dog\'s profile.')
      : tx('Tell us about your dog to personalise trail recommendations.');
  }

  // ---- Open ----
  // When the wizard is opened from a page that scores a specific trail, the
  // reader should land back on that trail with their new score, not on a
  // payoff screen listing other trails. The caller says so explicitly.
  var returnToPage = false;

  function openWizard(existingDog, options) {
    returnToPage = !!(options && options.returnToPage);
    preFocusEl = document.activeElement;
    isEditing  = !!(existingDog && existingDog.name);
    editingDogId = isEditing && typeof existingDog.id === 'string' ? existingDog.id : null;

    if (isEditing) {
      // The combobox accepts any breed string directly, no Other branch.
      data = Object.assign(makeEmptyData(), {
        name:        existingDog.name       || '',
        breed:       existingDog.breed      || '',
        breedOther:  '',
        ageBand:     existingDog.ageBand    || '',
        weightBand:  existingDog.weightBand || '',
        fitness:     existingDog.fitness    || '',
        conditions:  Array.isArray(existingDog.conditions) ? existingDog.conditions.slice() : [],
        healthNotes: existingDog.healthNotes || '',
        photo:       isDogPhoto(existingDog.photo) ? existingDog.photo : null,
        behaviour:   existingDog.behaviour && typeof existingDog.behaviour === 'object'
          ? Object.assign({}, existingDog.behaviour) : {},
        preferredDurationMin: existingDog.behaviour
          && existingDog.behaviour.preferredDurationMin
          ? String(existingDog.behaviour.preferredDurationMin) : '',
      });
      delete data.behaviour.preferredDurationMin;
      stepIndex = 0;
      isDirty   = false;
      phase     = 'form';
    } else {
      var draft = loadDraft();
      data      = makeEmptyData();
      stepIndex = 0;
      isDirty   = false;
      phase     = draft ? 'draft-prompt' : 'form';
    }

    setFormTitle();
    render();
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    setTimeout(function () {
      var focusable = getFocusable();
      if (focusable.length) focusable[0].focus();
    }, 50);
  }

  // ---- Public API ----
  window.DoloPawsWizard = { open: openWizard };

  // Deep link from the header dog menu on pages that don't load the
  // wizard: "＋ Add another dog" lands here and opens it straight away.
  // Waits for full load so the other deferred scripts can't race it.
  if (new URLSearchParams(window.location.search).get('addDog') === '1') {
    var autoOpen = function () { setTimeout(openWizard, 0); };
    if (document.readyState === 'complete') autoOpen();
    else window.addEventListener('load', autoOpen, { once: true });
  }
})();

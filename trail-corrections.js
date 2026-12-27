(function(root){
  'use strict';

  // "Something not right? Tell us" -- a walker's correction to the page itself:
  // the start, the signs, the directions or the dog rules (owner's option B,
  // 9 Dec 2026). It opens from the foot of "Your walk, step by step", and from
  // "Seen them? Send a photo" on a walk whose signs are not recorded yet, which
  // picks "The signs" and asks for the photo first.
  //
  // Private: it goes to trailCorrections (firestore.rules), which only the
  // author and moderators read, and the community moderation desk. Nothing on
  // the page changes until a moderator has checked it and the walk's data is
  // fixed. A photo goes to the trail-photo queue like a hazard's.

  function tx(text, vars){
    const i18n = root.DoloPawsI18n;
    if(i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  }

  const TOPICS = () => [
    ['start', tx('The start')],
    ['signs', tx('The signs')],
    ['route', tx('The directions')],
    ['rules', tx('Dog rules')],
    ['other', tx('Something else')],
  ];
  const MAX_PHOTOS = 4;

  function open(options){
    const popups = root.OrmaPopup;
    const trail = options && options.trail;
    if(!popups || !trail || !trail.id) return null;
    const signsAsk = options.topic === 'signs' && options.photoFirst;
    const draft = { topic:options.topic || '', note:'', photos:[] };
    const community = root.DoloPawsCommunity;
    const canPhoto = !!(root.DoloPawsTrailPhotoPrep && community && typeof community.addTrailPhoto === 'function');

    const handle = popups.open({
      className:'orma-trail-correction',
      returnFocus:options.returnFocus,
      title:signsAsk ? tx('What do the signs say?') : tx('Something not right?'),
      sub:trail.name || '',
    });

    const drop = canPhoto ? `<div class="orma-pop__q"><div class="orma-pop__drop"><span class="orma-pop__ico" data-orma-icon="line:camera"></span><p>${signsAsk
      ? tx('A photo of the signpost is the most useful thing you can send.')
      : tx('A photo helps us check it faster.')} <small>${tx('(optional)')}</small></p><button type="button" class="orma-pop__btn orma-pop__btn--small" data-fix-photo>${tx('Add a photo')}</button><input type="file" accept="image/*" multiple hidden data-fix-photo-input></div>
      <div class="orma-pop__thumbs" data-fix-photos></div></div>` : '';

    handle.fill(
      `<div class="orma-pop__q"><span class="orma-pop__lab" id="ormaFixTopicLabel">${tx('What isn’t right?')}</span>
        <div class="orma-pop__chips" role="group" aria-labelledby="ormaFixTopicLabel" data-fix-topic>${TOPICS().map(([value, label]) =>
          `<button type="button" class="orma-pop__chip" data-topic="${value}" aria-pressed="${String(value === draft.topic)}">${esc(label)}</button>`).join('')}</div></div>
      ${signsAsk ? drop : ''}
      <div class="orma-pop__q"><label class="orma-pop__lab" for="ormaFixNote">${tx('Tell us what you saw')}</label>
        <textarea id="ormaFixNote" rows="3" maxlength="600" data-fix-text placeholder="${esc(signsAsk
          ? tx('For example: yellow signs for path 12, and a wooden board saying “Lago Blu”.')
          : tx('For example: the car park is 200 m further on, by the bridge.'))}"></textarea></div>
      ${signsAsk ? '' : drop}
      <p class="orma-pop__note">${tx('We check every note before changing the page. Nothing you send is shown publicly.')}</p>
      <p class="orma-pop__status" data-fix-status role="alert" hidden></p>`,
      `<button type="button" class="orma-pop__btn orma-pop__btn--primary" data-fix-submit disabled>${tx('Send')}</button><button type="button" class="orma-pop__link" data-pop-close>${tx('Cancel')}</button>`
    );

    const body = handle.body;
    const note = body.querySelector('[data-fix-text]');
    const status = body.querySelector('[data-fix-status]');
    const submit = handle.foot.querySelector('[data-fix-submit]');
    const fail = message => { status.textContent = message; status.hidden = false; };
    const ready = () => { submit.disabled = !(draft.topic && draft.note.trim().length >= 10); };

    body.querySelector('[data-fix-topic]').addEventListener('click', event => {
      const chip = event.target.closest('[data-topic]');
      if(!chip) return;
      draft.topic = chip.dataset.topic;
      body.querySelectorAll('[data-fix-topic] [data-topic]').forEach(item => item.setAttribute('aria-pressed', String(item === chip)));
      ready();
    });
    note.addEventListener('input', () => { draft.note = note.value; ready(); });

    if(canPhoto){
      const input = body.querySelector('[data-fix-photo-input]');
      const grid = body.querySelector('[data-fix-photos]');
      const add = body.querySelector('[data-fix-photo]');
      const paint = () => {
        grid.innerHTML = draft.photos.map((photo, index) =>
          `<div class="orma-pop__thumb" style="background-image:url(${esc(JSON.stringify(photo))})"><button type="button" data-remove="${index}" aria-label="${esc(tx('Remove photo'))}">×</button></div>`).join('');
        add.textContent = draft.photos.length ? tx('Add another photo') : tx('Add a photo');
        add.hidden = draft.photos.length >= MAX_PHOTOS;
      };
      add.addEventListener('click', () => input.click());
      input.addEventListener('change', async () => {
        const files = Array.from(input.files).slice(0, MAX_PHOTOS - draft.photos.length);
        input.value = '';
        status.hidden = true;
        for(const file of files){
          try { draft.photos.push(await root.DoloPawsTrailPhotoPrep.prepare(file)); paint(); }
          catch(error){ fail((error && error.message) || tx('This photo could not be prepared.')); }
        }
      });
      grid.addEventListener('click', event => {
        const button = event.target.closest('[data-remove]');
        if(!button) return;
        draft.photos.splice(Number(button.dataset.remove), 1);
        paint();
      });
      paint();
    }

    submit.addEventListener('click', async () => {
      const service = root.DoloPawsCommunity;
      status.hidden = true;
      if(!service || typeof service.reportTrailCorrection !== 'function'){
        fail(tx('Account services are still loading. Please try again.'));
        return;
      }
      submit.disabled = true;
      submit.textContent = tx('Sending…');
      let result = null;
      try { result = await service.reportTrailCorrection({ id:trail.id, name:trail.name }, draft.topic, draft.note); }
      catch(error){ result = null; }
      if(!(result && result.ok)){
        fail(result && result.message ? result.message : tx('Could not send your note, please try again.'));
        submit.textContent = tx('Send');
        ready();
        return;
      }
      let photoProblem = '';
      if(canPhoto){
        for(const photo of draft.photos){
          const photoResult = await service.addTrailPhoto(trail.id, photo, `Photo sent with a page correction (${draft.topic})`);
          if(!photoResult.ok){
            photoProblem = tx('Your note was sent, but a photo could not be added. {message}', { message:photoResult.message || '' });
            break;
          }
        }
      }
      popups.sent(handle, {
        title:tx('Something not right?'),
        heading:tx('Thank you'),
        text:photoProblem || tx('We check every note before changing the page.'),
      });
    });

    handle.focus(draft.topic ? '[data-fix-text]' : '[data-topic]');
    return handle;
  }

  root.OrmaTrailCorrections = { open, TOPICS };
})(typeof window !== 'undefined' ? window : globalThis);

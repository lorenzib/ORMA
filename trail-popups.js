/**
 * trail-popups.js, the pop-ups a trail page opens over itself.
 *
 * Reporting a hazard, adding a photo and writing a review are short tasks, so
 * they open over the trail (owner, 3 Dec) instead of taking the reader to a
 * page of their own. On a phone the pop-up is a sheet that rises from the
 * bottom. OrmaPopup is the frame (title, body, buttons, keyboard); the photo
 * and review forms live here, the hazard form in trail-hazards.js, which owns
 * the map pin.
 */
(function(root){
  'use strict';
  if(!root || !root.document) return;
  const document = root.document;

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = root.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
    })[character]);
  }
  function icons(scope){
    if(root.ORMAIcons && typeof root.ORMAIcons.upgrade === 'function') root.ORMAIcons.upgrade(scope);
  }

  function installStyles(){
    if(document.getElementById('ormaPopupStyles')) return;
    const style = document.createElement('style');
    style.id = 'ormaPopupStyles';
    style.textContent = `
      .orma-pop-scrim{position:fixed;inset:0;z-index:1200;display:grid;place-items:center;padding:24px;background:rgba(36,51,41,.5)}
      .orma-pop-scrim[hidden]{display:none}
      .orma-pop{position:relative;width:100%;max-width:520px;max-height:calc(100vh - 48px);max-height:calc(100dvh - 48px);display:flex;flex-direction:column;background:#fff;color:#2E4034;border-radius:16px;box-shadow:0 24px 60px rgba(23,42,28,.35);overflow:hidden;font:400 16px/1.5 'Inter',system-ui,sans-serif;text-align:left}
      .orma-pop *{box-sizing:border-box}
      .orma-pop [hidden]{display:none!important}
      .orma-pop__top{display:flex;align-items:flex-start;gap:12px;padding:20px 20px 0 24px}
      .orma-pop__top h2{margin:0;font:700 22px/1.2 'Bricolage Grotesque',sans-serif;color:#2E4034}
      .orma-pop__on{margin:2px 0 0;font-size:14px;color:#59695D}
      .orma-pop__x{margin-left:auto;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:10px;background:none;color:#2E4034;cursor:pointer;flex:none}
      .orma-pop__x:hover{background:#F5F2E8}
      .orma-pop__x .orma-icon{width:20px;height:20px}
      .orma-pop__body{padding:16px 24px 8px;overflow-y:auto;overscroll-behavior:contain}
      .orma-pop__foot{display:flex;align-items:center;gap:12px;padding:16px 24px 20px;border-top:1px solid #DEDDD0;margin-top:12px}
      .orma-pop__foot:empty{display:none}
      .orma-pop__foot--centre{justify-content:center;border-top:0;margin-top:0;flex-wrap:wrap}
      .orma-pop__why{margin-left:auto;font-size:14px;color:#59695D;text-align:right}
      .orma-pop__btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:10px;border:1.5px solid #2E4034;background:#fff;color:#2E4034;font:600 15px/1.2 'Inter',sans-serif;cursor:pointer;white-space:nowrap}
      .orma-pop__btn .orma-icon{width:18px;height:18px}
      .orma-pop__btn--primary{background:#3D5445;color:#fff}
      .orma-pop__btn--primary:hover{background:#243329}
      .orma-pop__btn--primary[disabled]{background:#B9C0B6;border-color:#B9C0B6;cursor:default}
      .orma-pop__btn--small{min-height:40px;padding:0 14px;font-size:14px}
      .orma-pop__link{display:inline-flex;align-items:center;min-height:44px;padding:0 8px;border:0;background:none;color:#3E7A91;font:600 15px/1.2 'Inter',sans-serif;cursor:pointer}
      .orma-pop__link:hover{text-decoration:underline}
      .orma-pop__q{display:block;margin-top:18px}
      .orma-pop__q:first-child{margin-top:0}
      .orma-pop__lab{display:block;margin-bottom:8px;font:600 14px/1.3 'Inter',sans-serif;color:#2E4034}
      .orma-pop__lab small,.orma-pop__drop small{font-weight:400;color:#59695D;font-size:14px}
      .orma-pop__q input[type=text],.orma-pop__q textarea{display:block;width:100%;min-height:44px;padding:0 12px;border:1.5px solid #DEDDD0;border-radius:10px;background:#fff;color:#2E4034;font:400 16px/1.45 'Inter',sans-serif}
      .orma-pop__q textarea{padding:10px 12px;min-height:76px;resize:vertical}
      .orma-pop__q input:focus,.orma-pop__q textarea:focus{outline:2px solid #3E7A91;outline-offset:1px;border-color:#3E7A91}
      .orma-pop__note{margin:8px 0 0;font-size:14px;color:#59695D}
      .orma-pop__note.is-off,.orma-pop__status{color:#9C3A25}
      .orma-pop__status{margin:12px 0 0;font-size:14px}
      .orma-pop__tiles{display:grid;gap:10px}
      .orma-pop__tile{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:1.5px solid #DEDDD0;border-radius:12px;background:#fff;color:#2E4034;text-align:left;cursor:pointer;font:inherit}
      .orma-pop__tile:hover{border-color:#B9C0B6}
      .orma-pop__tile > .orma-pop__ico .orma-icon{width:28px;height:28px}
      .orma-pop__tile b{display:block;font:600 15px/1.25 'Inter',sans-serif}
      .orma-pop__tile small{display:block;margin-top:3px;font-size:14px;line-height:1.35;color:#59695D}
      .orma-pop__go{margin-left:auto;color:#59695D}
      .orma-pop__go .orma-icon{width:18px;height:18px}
      .orma-pop__picked{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;background:#ECEADB}
      .orma-pop__picked .orma-icon{width:26px;height:26px}
      .orma-pop__picked b{font:600 15px 'Inter',sans-serif}
      .orma-pop__picked .orma-pop__link{margin-left:auto;min-height:32px;font-size:14px}
      .orma-pop__seg{display:grid;grid-template-columns:repeat(3,1fr);border:1.5px solid #DEDDD0;border-radius:10px;overflow:hidden;background:#fff}
      .orma-pop__seg button{min-height:44px;padding:0 6px;border:0;border-left:1.5px solid #DEDDD0;background:none;color:#2E4034;font:500 15px/1.15 'Inter',sans-serif;cursor:pointer}
      .orma-pop__seg button:first-child{border-left:0}
      .orma-pop__seg button[aria-pressed="true"]{background:#3D5445;color:#fff;font-weight:600}
      .orma-pop__chips{display:flex;flex-wrap:wrap;gap:8px}
      .orma-pop__chip{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:1.5px solid #DEDDD0;border-radius:999px;background:#fff;color:#2E4034;font:500 14px/1.2 'Inter',sans-serif;cursor:pointer}
      .orma-pop__chip[hidden]{display:none}
      .orma-pop__chip .orma-icon{width:16px;height:16px}
      .orma-pop__chip[aria-pressed="true"]{border-color:#2E4034;background:#ECEADB;font-weight:600}
      .orma-pop__sketch{margin-top:10px;border:1px solid #DEDDD0;border-radius:12px;background:#E4EBDD;overflow:hidden}
      .orma-pop__sketch svg{display:block;width:100%;aspect-ratio:400/150;cursor:crosshair;touch-action:none}
      .orma-pop__sketch svg:focus-visible{outline:2px solid #3E7A91;outline-offset:-2px}
      .orma-pop__note b{color:#2E4034;font-weight:600}
      .orma-pop__link--inline{min-height:0;padding:0 4px;font-size:14px}
      .orma-pop__q div > input[type=text]{margin-top:10px}
      .orma-pop__date{display:block;margin-top:10px;min-height:44px;padding:0 12px;border:1.5px solid #DEDDD0;border-radius:10px;background:#fff;color:#2E4034;font:400 16px 'Inter',sans-serif}
      .orma-pop__date[hidden]{display:none}
      .orma-pop__drop{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 14px;border:1.5px dashed #B9C0B6;border-radius:12px;background:#F5F2E8}
      .orma-pop__drop > .orma-pop__ico .orma-icon{width:24px;height:24px;color:#59695D}
      .orma-pop__drop p{margin:0;flex:1;min-width:150px;font-size:14px;color:#59695D}
      .orma-pop__drop--tall{flex-direction:column;text-align:center;padding:22px 14px}
      .orma-pop__drop--tall p{flex:none}
      .orma-pop__row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
      .orma-pop__thumbs{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
      .orma-pop__thumbs:empty{display:none}
      .orma-pop__thumb{position:relative;width:88px;height:88px;border-radius:12px;background:#DEDDD0 center/cover no-repeat;overflow:hidden}
      .orma-pop__thumb button{position:absolute;top:4px;right:4px;display:grid;place-items:center;width:28px;height:28px;border:0;border-radius:50%;background:rgba(36,51,41,.78);color:#fff;font:700 16px/1 'Inter',sans-serif;cursor:pointer}
      .orma-pop__paws{display:flex;gap:4px}
      .orma-pop__paws button{display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:10px;background:none;color:#C9CFC5;font-size:30px;cursor:pointer}
      .orma-pop__paws button.on{color:#2E4034}
      .orma-pop__sent{padding:8px 0 4px;text-align:center}
      .orma-pop__sent .orma-icon{width:72px;height:72px}
      .orma-pop__sent h3{margin:10px 0 6px;font:700 22px/1.2 'Bricolage Grotesque',sans-serif;color:#2E4034}
      .orma-pop__sent p{margin:0 auto;max-width:400px;font-size:15px;color:#59695D}
      .orma-pop-open{overflow:hidden}
      @media (max-width:640px){
        .orma-pop-scrim{place-items:end stretch;padding:0}
        .orma-pop{max-width:none;border-radius:16px 16px 0 0;max-height:calc(100vh - 40px);max-height:calc(100dvh - 40px)}
        .orma-pop::before{content:"";display:block;flex:none;width:40px;height:4px;border-radius:2px;background:#DEDDD0;margin:8px auto -6px}
        .orma-pop__top{padding:16px 12px 0 16px}
        .orma-pop__body{padding:14px 16px 4px}
        .orma-pop__foot{padding:12px 16px calc(16px + env(safe-area-inset-bottom))}
        .orma-pop__foot .orma-pop__btn--primary{flex:1}
        .orma-pop__why{display:none}
      }
      @media (prefers-reduced-motion:no-preference){
        .orma-pop{animation:orma-pop-in .18s ease-out}
        @keyframes orma-pop-in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
      }`;
    document.head.appendChild(style);
  }

  const FOCUSABLE = 'button:not([disabled]),a[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  let current = null;
  let serial = 0;

  // One pop-up at a time. Returns a handle: body and foot elements to fill,
  // close(), and hide()/show() for a step that happens on the page behind
  // (placing a hazard pin on the map).
  function open(options){
    installStyles();
    if(current) current.close();
    const opts = options || {};
    const titleId = 'ormaPopTitle' + (++serial);
    const scrim = document.createElement('div');
    scrim.className = 'orma-pop-scrim';
    scrim.innerHTML = `<section class="orma-pop${opts.className ? ' ' + esc(opts.className) : ''}" role="dialog" aria-modal="true" aria-labelledby="${titleId}">
      <div class="orma-pop__top"><div><h2 id="${titleId}"></h2><p class="orma-pop__on"></p></div><button type="button" class="orma-pop__x" data-pop-close aria-label="${esc(tx('Close'))}"><span data-orma-icon="line:close"></span></button></div>
      <div class="orma-pop__body"></div>
      <div class="orma-pop__foot"></div>
    </section>`;
    const pop = scrim.firstElementChild;
    const titleEl = pop.querySelector('h2');
    const subEl = pop.querySelector('.orma-pop__on');
    const returnFocus = opts.returnFocus || document.activeElement;
    let closed = false;

    function focusFirst(selector){
      const target = (selector && pop.querySelector(selector)) || pop.querySelector('.orma-pop__body ' + FOCUSABLE.split(',').join(',.orma-pop__body ')) || pop.querySelector(FOCUSABLE);
      if(target && typeof target.focus === 'function') target.focus();
    }
    function onKeydown(event){
      if(scrim.hidden) return;
      if(event.key === 'Escape'){
        event.preventDefault();
        handle.close();
        return;
      }
      if(event.key !== 'Tab') return;
      const items = Array.from(pop.querySelectorAll(FOCUSABLE)).filter(item => !item.closest('[hidden]'));
      if(!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if(event.shiftKey && document.activeElement === first){ event.preventDefault(); last.focus(); }
      else if(!event.shiftKey && document.activeElement === last){ event.preventDefault(); first.focus(); }
      else if(!pop.contains(document.activeElement)){ event.preventDefault(); first.focus(); }
    }
    if(window.OrmaSheetPull) window.OrmaSheetPull(pop, () => handle.close());
    // A press that starts on the dimmed page closes; one that starts inside
    // the pop-up (selecting text, then letting go outside) does not.
    let pressedOutside = false;
    scrim.addEventListener('mousedown', event => { pressedOutside = event.target === scrim; });
    scrim.addEventListener('click', event => {
      if(event.target === scrim && pressedOutside) handle.close();
      else if(event.target.closest && event.target.closest('[data-pop-close]')) handle.close();
    });

    const handle = {
      el: pop,
      scrim,
      body: pop.querySelector('.orma-pop__body'),
      foot: pop.querySelector('.orma-pop__foot'),
      setTitle(text){ titleEl.textContent = text || ''; },
      setSub(text){ subEl.textContent = text || ''; subEl.hidden = !text; },
      // Fill the body and the button row in one go; icons are drawn after.
      fill(bodyHtml, footHtml, footClass){
        handle.body.innerHTML = bodyHtml || '';
        handle.foot.innerHTML = footHtml || '';
        handle.foot.className = 'orma-pop__foot' + (footClass ? ' ' + footClass : '');
        handle.body.scrollTop = 0;
        icons(pop);
      },
      focus: focusFirst,
      hide(){ scrim.hidden = true; document.documentElement.classList.remove('orma-pop-open'); },
      show(selector){ scrim.hidden = false; document.documentElement.classList.add('orma-pop-open'); focusFirst(selector); },
      isOpen(){ return !closed; },
      close(){
        if(closed) return;
        closed = true;
        document.removeEventListener('keydown', onKeydown, true);
        document.documentElement.classList.remove('orma-pop-open');
        scrim.remove();
        if(current === handle) current = null;
        if(typeof opts.onClose === 'function') opts.onClose();
        if(returnFocus && document.contains(returnFocus) && typeof returnFocus.focus === 'function') returnFocus.focus();
      },
    };
    handle.setTitle(opts.title);
    handle.setSub(opts.sub);
    document.body.appendChild(scrim);
    document.documentElement.classList.add('orma-pop-open');
    document.addEventListener('keydown', onKeydown, true);
    icons(pop);
    current = handle;
    return handle;
  }

  // The thank-you every form ends on, inside the same pop-up.
  function sent(handle, options){
    handle.setTitle(options.title);
    handle.setSub('');
    handle.fill(
      `<div class="orma-pop__sent" role="status"><span data-orma-icon="print:dog-happy" data-orma-mark="good"></span><h3>${esc(options.heading)}</h3><p>${esc(options.text)}</p></div>`,
      `<button type="button" class="orma-pop__btn orma-pop__btn--primary" data-pop-close>${esc(tx('Done'))}</button>${options.again ? `<button type="button" class="orma-pop__btn" data-pop-again>${esc(options.again)}</button>` : ''}`,
      'orma-pop__foot--centre'
    );
    const again = handle.foot.querySelector('[data-pop-again]');
    if(again && typeof options.onAgain === 'function') again.addEventListener('click', options.onAgain);
    handle.focus('[data-pop-close].orma-pop__btn');
  }

  root.OrmaPopup = { open, sent, current: () => current };

  // What the reader typed stays if they close by accident and open the same
  // form again on this trail. It goes once the form is sent.
  const drafts = {};
  function draftFor(kind, trail, fresh){
    const key = kind + ':' + trail.id;
    if(!drafts[key]) drafts[key] = fresh();
    return { value: drafts[key], clear(){ delete drafts[key]; } };
  }

  // ---- Add a photo --------------------------------------------------------
  function openPhoto(trail, returnFocus){
    const draft = draftFor('photo', trail, () => ({ photos: [], caption: '' }));
    const state = draft.value;
    const handle = open({ title: tx('Add a photo'), sub: trail.name, returnFocus });
    handle.fill(
      `<div class="orma-pop__drop orma-pop__drop--tall"><span class="orma-pop__ico" data-orma-icon="line:camera"></span>
        <p>${esc(tx('A recent, useful view of the route. No people or number plates, please.'))}</p>
        <div class="orma-pop__row"><button type="button" class="orma-pop__btn orma-pop__btn--small" data-photo-choose>${esc(tx('Choose from library'))}</button><button type="button" class="orma-pop__btn orma-pop__btn--small" data-photo-take>${esc(tx('Take a photo'))}</button></div>
        <input type="file" accept="image/*" multiple hidden data-photo-input>
      </div>
      <div class="orma-pop__thumbs" data-photo-grid></div>
      <p class="orma-pop__note" data-photo-count></p>
      <label class="orma-pop__q"><span class="orma-pop__lab">${esc(tx('Caption'))} <small>${esc(tx('Optional'))}</small></span><input type="text" maxlength="140" data-photo-caption placeholder="${esc(tx('What is happening in this photo?'))}"></label>
      <p class="orma-pop__status" data-pop-status role="alert" hidden></p>`,
      `<button type="button" class="orma-pop__btn orma-pop__btn--primary" data-photo-submit disabled></button><button type="button" class="orma-pop__link" data-pop-close>${esc(tx('Cancel'))}</button>`
    );
    const input = handle.body.querySelector('[data-photo-input]');
    const grid = handle.body.querySelector('[data-photo-grid]');
    const count = handle.body.querySelector('[data-photo-count]');
    const caption = handle.body.querySelector('[data-photo-caption]');
    const status = handle.body.querySelector('[data-pop-status]');
    const submit = handle.foot.querySelector('[data-photo-submit]');
    caption.value = state.caption;
    caption.addEventListener('input', () => { state.caption = caption.value; });

    function fail(message){ status.textContent = message; status.hidden = false; }
    function render(){
      const n = state.photos.length;
      grid.innerHTML = state.photos.map((photo, index) =>
        `<div class="orma-pop__thumb" style="background-image:url(${esc(JSON.stringify(photo))})"><button type="button" data-remove="${index}" aria-label="${esc(tx('Remove photo'))}">×</button></div>`).join('');
      submit.disabled = !n;
      submit.textContent = n ? (n === 1 ? tx('Submit 1 photo') : tx('Submit {count} photos', { count:n })) : tx('Submit');
      count.textContent = n ? tx('{count} of 4 photos added.', { count:n }) : tx('Up to 4 photos.');
    }
    function choose(camera){
      if(camera) input.setAttribute('capture', 'environment'); else input.removeAttribute('capture');
      input.click();
    }
    handle.body.querySelector('[data-photo-take]').addEventListener('click', () => choose(true));
    handle.body.querySelector('[data-photo-choose]').addEventListener('click', () => choose(false));
    input.addEventListener('change', async () => {
      const files = Array.from(input.files).slice(0, 4 - state.photos.length);
      input.value = '';
      status.hidden = true;
      for(const file of files){
        try {
          state.photos.push(await root.DoloPawsTrailPhotoPrep.prepare(file));
          render();
        } catch(error){
          fail((error && error.message) || tx('This photo could not be prepared.'));
        }
      }
    });
    grid.addEventListener('click', event => {
      const button = event.target.closest('[data-remove]');
      if(!button) return;
      state.photos.splice(Number(button.dataset.remove), 1);
      render();
    });
    submit.addEventListener('click', async () => {
      status.hidden = true;
      const community = root.DoloPawsCommunity;
      if(!(community && community.addTrailPhoto)){
        fail(tx('Account services are still loading. Please try again.'));
        return;
      }
      submit.disabled = true;
      submit.textContent = tx('Submitting…');
      let queued = 0;
      const total = state.photos.length;
      for(const photo of state.photos){
        const result = await community.addTrailPhoto(trail.id, photo, caption.value.trim());
        if(!result.ok){
          fail(result.message || tx('This photo could not be submitted.'));
          render();
          return;
        }
        if(result.queued) queued++;
      }
      draft.clear();
      if(!handle.isOpen()) return;
      sent(handle, {
        title: tx('Add a photo'),
        heading: tx('Thanks for sharing'),
        text: queued
          ? (queued === 1 ? tx('Your 1 photo is saved on this device and waiting to sync when you reconnect.') : tx('Your {count} photos are saved on this device and waiting to sync when you reconnect.', { count:queued }))
          : (total === 1 ? tx('Your photo of {name} appears here once we have checked it.', { name:trail.name }) : tx('Your {count} photos of {name} appear here once we have checked them.', { count:total, name:trail.name })),
        again: tx('Add more photos'),
        onAgain: () => openPhoto(trail, returnFocus),
      });
    });
    render();
    handle.focus('[data-photo-choose]');
    return handle;
  }

  // ---- Write a review -----------------------------------------------------
  // The rating is drawn in ORMA paws (owner, 3 Dec), not stars.
  const PAW = '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 11.3c-2.7 0-5.4 2.5-5.4 5.1 0 1.8 1.4 2.9 3 2.9 1 0 1.6-.5 2.4-.5s1.4.5 2.4.5c1.6 0 3-1.1 3-2.9 0-2.6-2.7-5.1-5.4-5.1z"/><ellipse cx="5.6" cy="10" rx="1.7" ry="2.2" transform="rotate(-22 5.6 10)"/><ellipse cx="9.5" cy="6" rx="1.8" ry="2.5" transform="rotate(-6 9.5 6)"/><ellipse cx="14.5" cy="6" rx="1.8" ry="2.5" transform="rotate(6 14.5 6)"/><ellipse cx="18.4" cy="10" rx="1.7" ry="2.2" transform="rotate(22 18.4 10)"/></svg>';
  const WORDS = ['Tap to rate', 'Would not go again', 'Hard going', 'Fine', 'Good walk', 'Loved it'];

  function openReview(trail, rating, returnFocus){
    const draft = draftFor('review', trail, () => ({ rating: 0, text: '' }));
    const state = draft.value;
    const preset = Math.round(Number(rating) || 0);
    if(preset >= 1 && preset <= 5) state.rating = preset;
    const handle = open({ title: tx('Write a review'), sub: trail.name, returnFocus });
    handle.fill(
      `<div class="orma-pop__q"><span class="orma-pop__lab" id="ormaPopRatingLabel">${esc(tx('Your rating'))}</span>
        <div class="orma-pop__paws" role="group" aria-labelledby="ormaPopRatingLabel" data-review-paws>${[1, 2, 3, 4, 5].map(n => `<button type="button" data-rate="${n}" aria-pressed="false" aria-label="${esc(tx('{n} out of 5', { n }))}">${PAW}</button>`).join('')}</div>
        <p class="orma-pop__note" data-review-word></p></div>
      <label class="orma-pop__q"><span class="orma-pop__lab">${esc(tx('Your review'))}</span><textarea rows="5" maxlength="1000" data-review-text placeholder="${esc(tx('How did the route feel for your dog?'))}"></textarea></label>
      <p class="orma-pop__note">${esc(tx('We check every review before it appears.'))}</p>
      <p class="orma-pop__status" data-pop-status role="alert" hidden></p>`,
      `<button type="button" class="orma-pop__btn orma-pop__btn--primary" data-review-submit disabled>${esc(tx('Submit review'))}</button><button type="button" class="orma-pop__link" data-pop-close>${esc(tx('Cancel'))}</button><span class="orma-pop__why" data-review-why>${esc(tx('Rate the walk and write a line to send.'))}</span>`
    );
    const paws = handle.body.querySelector('[data-review-paws]');
    const word = handle.body.querySelector('[data-review-word]');
    const text = handle.body.querySelector('[data-review-text]');
    const status = handle.body.querySelector('[data-pop-status]');
    const submit = handle.foot.querySelector('[data-review-submit]');
    const why = handle.foot.querySelector('[data-review-why]');
    text.value = state.text;

    function paint(shown){
      Array.from(paws.children).forEach((button, index) => {
        button.classList.toggle('on', index < shown);
        button.setAttribute('aria-pressed', String(index < state.rating));
      });
      word.textContent = tx(WORDS[shown]);
    }
    function sync(){
      submit.disabled = !state.rating || !text.value.trim();
      why.hidden = !submit.disabled;
    }
    paws.addEventListener('click', event => {
      const button = event.target.closest('[data-rate]');
      if(!button) return;
      state.rating = Number(button.dataset.rate);
      paint(state.rating);
      sync();
    });
    paws.addEventListener('mouseover', event => {
      const button = event.target.closest('[data-rate]');
      if(button) paint(Number(button.dataset.rate));
    });
    paws.addEventListener('mouseleave', () => paint(state.rating));
    text.addEventListener('input', () => { state.text = text.value; sync(); });
    submit.addEventListener('click', async () => {
      status.hidden = true;
      const community = root.DoloPawsCommunity;
      const signedIn = !!(root.DoloPawsAuth && root.DoloPawsAuth.currentUser);
      if(!(signedIn && community && community.setReview)){
        status.textContent = tx('Log in to submit a review.');
        status.hidden = false;
        return;
      }
      submit.disabled = true;
      submit.textContent = tx('Submitting…');
      const result = await community.setReview(trail.id, state.rating, text.value.trim(), null);
      submit.textContent = tx('Submit review');
      if(!result.ok){
        status.textContent = result.message || tx('Your review could not be submitted. Please try again.');
        status.hidden = false;
        sync();
        return;
      }
      draft.clear();
      root.dispatchEvent(new CustomEvent('orma-review-sent', { detail:{ trailId:trail.id, queued:!!result.queued } }));
      if(!handle.isOpen()) return;
      sent(handle, {
        title: tx('Write a review'),
        heading: tx('Review sent'),
        text: result.queued
          ? (result.message || tx('Review saved on this device, waiting to sync when you reconnect.'))
          : tx('Thank you. It appears here once we have checked it.'),
      });
    });
    paint(state.rating);
    sync();
    handle.focus(state.rating ? '[data-review-text]' : '[data-rate]');
    return handle;
  }

  root.OrmaTrailPopups = { photo: openPhoto, review: openReview };
})(typeof window !== 'undefined' ? window : null);

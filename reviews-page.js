(function(root){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  // A number as the reader writes it (6,7 km in Italian); English is unchanged.
  function num(value){ const i18n = typeof window!=='undefined' && window.DoloPawsI18n; return i18n && typeof i18n.num==='function' ? i18n.num(value) : value; }

  const params = new URLSearchParams(root.location.search);
  const trailId = params.get('trail') || 'alpe-siusi';
  const trailName = params.get('name') || 'Alpe di Siusi Meadow Loop';
  const back = document.getElementById('reviewBack');
  const list = document.getElementById('reviewList');
  const status = document.getElementById('reviewStatus');
  const summary = document.getElementById('reviewSummary');
  const composer = document.getElementById('reviewComposer');
  const body = document.getElementById('reviewBody');
  const submit = document.getElementById('submitReview');
  const write = document.getElementById('writeReview');
  const picker = document.getElementById('starPicker');
  const main = document.getElementById('reviewMain');
  const sent = document.getElementById('reviewSent');
  const sendStatus = document.getElementById('reviewSendStatus');
  // One of three views is on screen: the list, the form, or the thank-you.
  function show(view){
    main.hidden = view !== main;
    composer.hidden = view !== composer;
    sent.hidden = view !== sent;
    root.scrollTo(0, 0);
  }
  function sendError(message){
    sendStatus.textContent = message;
    sendStatus.hidden = false;
  }
  let rating = 0;
  let loading = false;

  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
    })[character]);
  }

  function dateLabel(value){
    const date = value && typeof value.toDate === 'function' ? value.toDate() : null;
    return date && !Number.isNaN(date.getTime())
      ? date.toLocaleDateString(undefined, { day:'numeric', month:'short', year:'numeric' })
      : tx('Recently');
  }

  // The rating is drawn in ORMA paws (owner, 3 Dec), not stars.
  const PAW = '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 11.3c-2.7 0-5.4 2.5-5.4 5.1 0 1.8 1.4 2.9 3 2.9 1 0 1.6-.5 2.4-.5s1.4.5 2.4.5c1.6 0 3-1.1 3-2.9 0-2.6-2.7-5.1-5.4-5.1z"/><ellipse cx="5.6" cy="10" rx="1.7" ry="2.2" transform="rotate(-22 5.6 10)"/><ellipse cx="9.5" cy="6" rx="1.8" ry="2.5" transform="rotate(-6 9.5 6)"/><ellipse cx="14.5" cy="6" rx="1.8" ry="2.5" transform="rotate(6 14.5 6)"/><ellipse cx="18.4" cy="10" rx="1.7" ry="2.2" transform="rotate(22 18.4 10)"/></svg>';
  const WORDS = ['Tap to rate', 'Would not go again', 'Hard going', 'Fine', 'Good walk', 'Loved it'];
  function stars(number){
    const n = Math.max(0, Math.min(5, Math.round(Number(number) || 0)));
    return `<span class="review-stars" aria-label="${tx('{n} out of 5', { n })}">${PAW.repeat(n)}<span style="opacity:.25">${PAW.repeat(5 - n)}</span></span>`;
  }

  function paintPicker(shown){
    Array.from(picker.children).forEach((candidate, index) => {
      candidate.classList.toggle('on', index < shown);
      candidate.setAttribute('aria-pressed', index < rating ? 'true' : 'false');
    });
    const word = document.getElementById('ratingWord');
    if(word) word.textContent = tx(WORDS[shown]);
  }

  function publicReviews(items){
    return (Array.isArray(items) ? items : []).filter(review =>
      root.DoloPawsCommunityStates
      && root.DoloPawsCommunityStates.countsTowardRating(review.status)
      && Number(review.rating) >= 1 && Number(review.rating) <= 5
    );
  }

  function render(items){
    const reviews = publicReviews(items);
    list.setAttribute('aria-busy', 'false');
    if(!reviews.length){
      summary.hidden = true;
      list.innerHTML = '<div class="flow-card"><strong>' + tx('No approved reviews yet') + '</strong><p>' + tx('Be the first to share how this route felt for your dog. Submissions appear only after moderation.') + '</p></div>';
      return;
    }
    const average = reviews.reduce((total, review) => total + Number(review.rating), 0) / reviews.length;
    document.getElementById('reviewAverage').textContent = num(average.toFixed(1));
    document.getElementById('reviewCount').textContent = reviews.length === 1 ? tx('(1 review)') : tx('({count} reviews)', { count:reviews.length });
    summary.hidden = false;
    list.innerHTML = reviews.map(review => {
      const dogName = review.dogContext && review.dogContext.name;
      const dogBreed = review.dogContext && review.dogContext.breed;
      const name = dogName ? tx('{name}’s human', { name:dogName }) : tx('A ORMA member');
      const meta = dogBreed || tx('Verified community member');
      return `<article class="review-card">
        <div class="review-card-head"><span class="review-avatar">${esc(name.charAt(0))}</span><span class="review-person"><b>${esc(name)}</b><small>${esc(meta)}</small></span><span class="review-date">${stars(review.rating)}<br>${esc(dateLabel(review.createdAt))}</span></div>
        ${review.status === 'reported' ? '<p class="community-review__notice">' + tx('Reported · under moderation review') + '</p>' : ''}
        ${review.text ? `<p>${esc(review.text)}</p>` : ''}
      </article>`;
    }).join('');
  }

  async function load(){
    if(loading || !(root.DoloPawsCommunity && root.DoloPawsCommunity.getReviews)) return;
    loading = true;
    status.hidden = false;
    status.textContent = tx('Loading approved reviews…');
    list.setAttribute('aria-busy', 'true');
    try{
      const reviews = await Promise.race([
        root.DoloPawsCommunity.getReviews(trailId),
        new Promise((resolve, reject) => setTimeout(() => reject(new Error('review-timeout')), 8000)),
      ]);
      render(reviews);
      status.hidden = true;
    }catch(error){
      list.setAttribute('aria-busy', 'false');
      status.textContent = tx('Reviews are unavailable right now. Please check your connection and try again.');
    }finally{
      loading = false;
    }
  }

  function signedIn(){
    return !!(root.DoloPawsAuth && root.DoloPawsAuth.currentUser);
  }

  function openComposer(){
    if(!signedIn()){
      if(root.DoloPawsAuthUI) root.DoloPawsAuthUI.openLogin();
      else status.textContent = tx('Log in to write a review.');
      status.hidden = false;
      return;
    }
    sendStatus.hidden = true;
    show(composer);
    picker.querySelector('button').focus();
  }

  function closeComposer(){
    show(main);
    rating = 0;
    body.value = '';
    paintPicker(0);
    sync();
    write.focus();
  }

  function sync(){
    submit.disabled = !rating || !body.value.trim();
  }

  back.href = `trail.html?id=${encodeURIComponent(trailId)}`;
  document.getElementById('reviewTrail').textContent = trailName;
  document.getElementById('reviewDone').href = back.href;
  document.getElementById('reviewSeeAll').addEventListener('click', () => show(main));
  write.addEventListener('click', openComposer);
  document.getElementById('cancelReview').addEventListener('click', closeComposer);
  picker.addEventListener('click', event => {
    const button = event.target.closest('button');
    if(!button) return;
    rating = Array.from(picker.children).indexOf(button) + 1;
    paintPicker(rating);
    sync();
  });
  picker.addEventListener('mouseover', event => {
    const button = event.target.closest('button');
    if(button) paintPicker(Array.from(picker.children).indexOf(button) + 1);
  });
  picker.addEventListener('mouseleave', () => paintPicker(rating));
  Array.from(picker.children).forEach((button, index) => {
    button.innerHTML = PAW;
    button.setAttribute('aria-label', tx('{n} out of 5', { n:index + 1 }));
  });
  const summaryPaws = document.querySelector('#reviewSummary .review-stars');
  if(summaryPaws) summaryPaws.innerHTML = PAW;
  paintPicker(0);
  // A rating tapped on the trail page arrives here already chosen.
  const preset = Number(new URLSearchParams(root.location.search).get('rating'));
  if(preset >= 1 && preset <= 5){
    openComposer();
    rating = Math.round(preset);
    paintPicker(rating);
    sync();
    body.focus();
  }
  body.addEventListener('input', sync);
  submit.addEventListener('click', async () => {
    if(!(signedIn() && root.DoloPawsCommunity && root.DoloPawsCommunity.setReview)){
      sendError(tx('Log in to submit a review.'));
      return;
    }
    sendStatus.hidden = true;
    submit.disabled = true;
    submit.textContent = tx('Submitting…');
    const result = await root.DoloPawsCommunity.setReview(trailId, rating, body.value.trim(), null);
    submit.textContent = tx('Submit review');
    if(!result.ok){
      sendError(result.message || tx('Your review could not be submitted. Please try again.'));
      sync();
      return;
    }
    closeComposer();
    document.getElementById('reviewSentCopy').textContent = result.queued
      ? (result.message || tx('Review saved on this device, waiting to sync when you reconnect.'))
      : tx('Review submitted for moderation. It will appear here only after approval.');
    show(sent);
    status.hidden = true;
    if(!result.queued) await load();
  });

  root.addEventListener('dolopaws-auth-ready', load, { once:true });
  root.addEventListener('dolopaws-auth-changed', event => {
    if(!event.detail.user && !composer.hidden) closeComposer();
    load();
  });
  if(root.DoloPawsAuthReady) load();
})(window);

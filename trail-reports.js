/**
 * trail-reports.js, community dog-safety flags on the trail detail page.
 *
 * Renders active flags as banners in a "Trail reports" section, places
 * km-tagged flags as markers on the route map, and provides the
 * "Report something" modal (structured flag types, optional position
 * slider, short note).
 *
 * Product rule this file enforces: community flags display ALONGSIDE the
 * ORMA verified safety score, they never alter it. Type-specific expiry
 * removes stale flags from the active safety view without deleting history.
 *
 * Usage: initTrailReports(map, trail) inside trail.js's map 'load'
 * handler. Include this file in trail.html BEFORE trail.js.
 * Data functions live in firebase-init.js (window.DoloPawsCommunity).
 */

const FLAG_TYPES = {
  'guard-dogs-livestock': { label: 'Livestock guard dogs on route', severe: true },
  'dangerous-terrain':    { label: 'Terrain dangerous for dogs',    severe: true },
  'not-dog-friendly':     { label: 'Not dog-friendly',              severe: true },
  'water-dry':            { label: 'Water source dry',              severe: false },
  'lift-refused-dog':     { label: 'Lift refused a dog',            severe: false },
  'other':                { label: 'Other',                          severe: false },
};

// Script-written wording goes through i18n.js; the English sentence is its own key.
function tx(text, vars){
  const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
  if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
  return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
}

// A number as the reader writes it (Italian: 4,5; km 2,3). English unchanged.
function num(value){
  const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
  return i18n && typeof i18n.num === 'function' ? i18n.num(value) : value;
}

function trEsc(s){
  return String(s).replace(/[&<>"']/g,
    c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// One rating glyph for the page (rows, average, the rate prompt): the ORMA
// paw, the owner's choice over stars on 3 Dec. Filled in the ink colour, or
// faded for the paws not given.
const ORMA_PAW_PATH = '<path d="M12 11.3c-2.7 0-5.4 2.5-5.4 5.1 0 1.8 1.4 2.9 3 2.9 1 0 1.6-.5 2.4-.5s1.4.5 2.4.5c1.6 0 3-1.1 3-2.9 0-2.6-2.7-5.1-5.4-5.1z"/><ellipse cx="5.6" cy="10" rx="1.7" ry="2.2" transform="rotate(-22 5.6 10)"/><ellipse cx="9.5" cy="6" rx="1.8" ry="2.5" transform="rotate(-6 9.5 6)"/><ellipse cx="14.5" cy="6" rx="1.8" ry="2.5" transform="rotate(6 14.5 6)"/><ellipse cx="18.4" cy="10" rx="1.7" ry="2.2" transform="rotate(22 18.4 10)"/>';
const ORMA_RATING_WORDS = ['Tap to rate', 'Would not go again', 'Hard going', 'Fine', 'Good walk', 'Loved it'];
function starSvgIcon(filled, size){
  const s = size || 13;
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="currentColor"${filled ? '' : ' opacity=".28"'} aria-hidden="true" style="flex:none;display:block;">${ORMA_PAW_PATH}</svg>`;
}

function initTrailReports(map, trail){
  const listEl = document.getElementById('trailLegacyHazards') || document.getElementById('trailFlagsList');
  const addBtn = document.getElementById('addReportBtn');
  const reviewListEl = document.getElementById('trailReviewsList');
  const addReviewBtn = document.getElementById('addReviewBtn');
  const ratingEl = document.getElementById('communityRating');
  const heroRatingEl = document.getElementById('heroRating');
  const photosListEl = document.getElementById('trailPhotosList');
  const photoStripPrev = document.getElementById('trailPhotosPrev');
  const photoStripNext = document.getElementById('trailPhotosNext');
  const editorialPhotos = window.DoloPawsPhotoProvenance
    ? window.DoloPawsPhotoProvenance.editorialPhotos(trail)
    : [];
  const licensedPhotos = window.DoloPawsPhotoProvenance && window.DoloPawsPhotoProvenance.licensedPhotos
    ? window.DoloPawsPhotoProvenance.licensedPhotos(trail)
    : [];
  let actionStatusTimer = null;
  let closeActivePhotoViewer = null;

  function showActionStatus(message){
    let status = document.getElementById('trailActionStatus');
    if (!status){
      status = document.createElement('div');
      status.id = 'trailActionStatus';
      status.className = 'dw-toast';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      document.body.appendChild(status);
    }
    if (actionStatusTimer) clearTimeout(actionStatusTimer);
    status.textContent = message;
    status.hidden = false;
    status.className = 'dw-toast dw-toast--in';
    actionStatusTimer = setTimeout(() => {
      status.hidden = true;
      status.className = 'dw-toast';
    }, 4200);
  }
  const addPhotoBtn = document.getElementById('addPhotoBtn');
  if (!listEl) return;

  let flagMarkers = [];

  function flagDate(f){
    // Firestore Timestamp -> Date (guard both shapes and nulls)
    if (f.createdAt && typeof f.createdAt.toDate === 'function') return f.createdAt.toDate();
    return null;
  }

  function reviewDate(review){
    if (review.createdAt && typeof review.createdAt.toDate === 'function') return review.createdAt.toDate();
    return null;
  }

  function renderReviews(reviews){
    const visible = reviews.filter(review =>
      window.DoloPawsCommunityStates &&
      window.DoloPawsCommunityStates.countsTowardRating(review.status) &&
      Number(review.rating) >= 1 && Number(review.rating) <= 5
    )
      .sort((a, b) => {
        const aDate = reviewDate(a), bDate = reviewDate(b);
        return (bDate ? bDate.getTime() : 0) - (aDate ? aDate.getTime() : 0);
      });

    if (ratingEl){
      if (!visible.length){
        ratingEl.hidden = true;
      } else {
        const average = visible.reduce((total, review) => total + Number(review.rating), 0) / visible.length;
        ratingEl.hidden = false;
        ratingEl.innerHTML = `<span class="community-rating__stars" aria-label="${tx('{rating} out of 5', { rating:average.toFixed(1) })}">${starSvgIcon(true, 13)}</span><strong>${num(average.toFixed(1))}</strong><span>${visible.length === 1 ? tx('1 review') : tx('{count} reviews', { count:visible.length })}</span>`;
      }
    }
    if (heroRatingEl){
      const starSvg = starSvgIcon(true, 15);
      heroRatingEl.hidden = false;
      if (!visible.length){
        // Honest zero state in the design's rating slot: invite the first
        // review instead of pretending a score exists.
        heroRatingEl.classList.add('is-empty');
        heroRatingEl.innerHTML = `${starSvg} <span class="cnt">${tx('No reviews yet')}</span>`;
      } else {
        const average = visible.reduce((total, review) => total + Number(review.rating), 0) / visible.length;
        heroRatingEl.classList.remove('is-empty');
        heroRatingEl.innerHTML = `${starSvg} ${num(average.toFixed(1))} <span class="cnt">· ${visible.length === 1 ? tx('1 review') : tx('{count} reviews', { count:visible.length })}</span>`;
      }
      // The rating is a shortcut to the reviews section either way.
      heroRatingEl.style.cursor = 'pointer';
      heroRatingEl.onclick = () => {
        const list = document.getElementById('trailReviewsList');
        if (list) list.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    }

    if (!reviewListEl) return;
    if (!visible.length){
      reviewListEl.innerHTML = `<div class="empty-state empty-state--compact">
        <p class="empty-state__title">${tx('No reviews yet')}</p>
        <p class="empty-state__copy">${tx('Share how the route felt for your dog and what another owner should know.')}</p>
        <div class="empty-state__actions"><button type="button" class="empty-state__action" data-empty-review>${tx('Leave the first review')}</button></div>
      </div>`;
      const emptyReview = reviewListEl.querySelector('[data-empty-review]');
      if (emptyReview) emptyReview.addEventListener('click', openReviewModal);
      return;
    }

    reviewListEl.innerHTML = visible.slice(0, 3).map(review => {
      const date = reviewDate(review);
      const dateLabel = date ? date.toLocaleDateString((typeof ormaDateLocale === 'function' ? ormaDateLocale() : 'en-GB'), { day: 'numeric', month: 'short', year: 'numeric' }) : tx('Recently');
      const dogName = review.dogContext && review.dogContext.name;
      const reviewer = dogName ? tx('{name}’s human', { name:trEsc(dogName) }) : tx('A ORMA member');
      const stars = [1, 2, 3, 4, 5].map(n => starSvgIcon(n <= Number(review.rating), 13)).join('');
      return `<article class="community-review">
        <div class="community-review__rating" aria-label="${tx('{rating} out of 5', { rating:review.rating })}">${stars}</div>
        ${review.status === 'reported' ? `<p class="community-review__notice">${tx('Reported · under moderation review')}</p>` : ''}
        ${review.text ? `<p>${trEsc(review.text)}</p>` : ''}
        <footer>${reviewer} <span>·</span> ${dateLabel}</footer>
      </article>`;
    }).join('');
  }

  function photoCaption(photo){
    if(window.DoloPawsPhotoProvenance)return window.DoloPawsPhotoProvenance.photoCaption(photo);
    const dog = photo.dogContext && photo.dogContext.name;
    const caption = photo.caption
      ? String(photo.caption)
      : (dog ? tx('Shared by {name}’s human', { name:dog }) : tx('Shared by the ORMA community'));
    return caption + (photo.status === 'reported' ? ` · ${tx('Reported, under review')}` : '');
  }

  // The credit a licence asks for: who took it, under what terms, and where
  // it came from. Linked in the viewer, plain text under the thumbnail.
  function photoCaptionHtml(photo){
    const credit = window.DoloPawsPhotoProvenance && window.DoloPawsPhotoProvenance.licensedCredit
      ? window.DoloPawsPhotoProvenance.licensedCredit(photo)
      : null;
    if (!credit) return trEsc(photoCaption(photo));
    const licence = credit.licenceUrl
      ? `<a href="${trEsc(credit.licenceUrl)}" rel="license noopener" target="_blank">${trEsc(credit.licence)}</a>`
      : trEsc(credit.licence);
    return `${tx('Photo:')} <a href="${trEsc(credit.sourcePage)}" rel="noopener nofollow" target="_blank">${trEsc(credit.creator)}</a> · ${licence}`;
  }

  function photoAlt(photo){
    return window.DoloPawsPhotoProvenance
      ? window.DoloPawsPhotoProvenance.photoAlt(photo)
      : photoCaption(photo);
  }

  function openPhotoCarousel(photos, startIndex, returnFocus){
    if (!photos.length) return;
    if (closeActivePhotoViewer) closeActivePhotoViewer(false);

    let currentIndex = Math.max(0, Math.min(Number(startIndex) || 0, photos.length - 1));
    const overlay = document.createElement('div');
    overlay.className = 'trail-photo-viewer';
    overlay.innerHTML = `<div class="trail-photo-viewer__dialog">
      <h2 class="trail-photo-viewer__title">${tx('Trail photos')}</h2>
      <button type="button" class="trail-photo-viewer__close" data-gallery-close aria-label="${tx('Close photo gallery')}">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <div class="trail-photo-viewer__stage" data-gallery-stage>
        <button type="button" class="trail-photo-viewer__nav trail-photo-viewer__nav--prev" data-gallery-prev aria-label="${tx('Previous photo')}">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <img data-gallery-image alt="">
        <button type="button" class="trail-photo-viewer__nav trail-photo-viewer__nav--next" data-gallery-next aria-label="${tx('Next photo')}">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
      <div class="trail-photo-viewer__meta">
        <p data-gallery-caption></p>
        <span data-gallery-count aria-live="polite"></span>
      </div>
    </div>`;
    document.body.appendChild(overlay);
    document.body.classList.add('trail-photo-viewer-open');

    const image = overlay.querySelector('[data-gallery-image]');
    const caption = overlay.querySelector('[data-gallery-caption]');
    const count = overlay.querySelector('[data-gallery-count]');
    const previous = overlay.querySelector('[data-gallery-prev]');
    const next = overlay.querySelector('[data-gallery-next]');
    let cleanupKeyboard = () => {};

    function show(index){
      currentIndex = (index + photos.length) % photos.length;
      const photo = photos[currentIndex];
      image.src = photo.image;
      image.alt = photoAlt(photo);
      // The main picture's caption is written by trail.js, links included.
      if (photo.captionNode) caption.replaceChildren(...photo.captionNode.cloneNode(true).childNodes);
      else caption.innerHTML = photoCaptionHtml(photo);
      count.textContent = tx('{current} of {total}', { current:currentIndex + 1, total:photos.length });
      previous.hidden = photos.length < 2;
      next.hidden = photos.length < 2;
    }

    function close(restoreFocus = true){
      cleanupKeyboard();
      document.body.classList.remove('trail-photo-viewer-open');
      overlay.remove();
      closeActivePhotoViewer = null;
      if (restoreFocus && returnFocus && document.contains(returnFocus)) returnFocus.focus();
    }
    closeActivePhotoViewer = close;

    previous.addEventListener('click', () => show(currentIndex - 1));
    next.addEventListener('click', () => show(currentIndex + 1));
    overlay.querySelector('[data-gallery-close]').addEventListener('click', () => close());
    overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
    overlay.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(currentIndex - 1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); show(currentIndex + 1); }
    });

    let touchStartX = null;
    const stage = overlay.querySelector('[data-gallery-stage]');
    stage.addEventListener('touchstart', event => {
      touchStartX = event.changedTouches[0] ? event.changedTouches[0].clientX : null;
    }, { passive:true });
    stage.addEventListener('touchend', event => {
      if (touchStartX === null || !event.changedTouches[0]) return;
      const distance = event.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(distance) < 45 || photos.length < 2) return;
      show(currentIndex + (distance < 0 ? 1 : -1));
    }, { passive:true });

    cleanupKeyboard = enableModalKeyboard(overlay, () => close(), '[data-gallery-close]', returnFocus);
    show(currentIndex);
  }

  function updatePhotoStripControls(total){
    [photoStripPrev, photoStripNext].forEach(button => {
      if (button) button.hidden = total < 2;
    });
  }

  function scrollPhotoStrip(direction){
    if (!photosListEl) return;
    const distance = Math.max(180, Math.round(photosListEl.clientWidth * 0.8));
    if (typeof photosListEl.scrollBy === 'function'){
      photosListEl.scrollBy({ left: direction * distance, behavior:'smooth' });
    } else {
      photosListEl.scrollLeft += direction * distance;
    }
  }

  if (photoStripPrev) photoStripPrev.addEventListener('click', () => scrollPhotoStrip(-1));
  if (photoStripNext) photoStripNext.addEventListener('click', () => scrollPhotoStrip(1));

  // A walk whose picture is only its route map asks walkers for the first
  // photo (owner, 25 Dec 2026): a button under the picture on the map and a
  // box in Photos and reviews. Both open the page's own Add a photo, which
  // sends a guest to log in first. Once a photo is shown, both go.
  function paintFirstPhoto(noPhotos){
    const provenance = window.DoloPawsPhotoProvenance;
    const ask = !!(noPhotos && provenance && provenance.needsPhoto(trail));
    // Built here, not in trail.html: every walk's static page is generated
    // from that file, and most walks never need the box.
    const strip = document.getElementById('td2PhotosCard');
    let box = document.getElementById('tpFirstPhoto');
    if (ask && !box && strip){
      box = document.createElement('div');
      box.className = 'tp-first-photo';
      box.id = 'tpFirstPhoto';
      const word = key => `data-i18n="${key}">${trEsc(window.t(key))}`;
      box.innerHTML = `<span class="tp-first-photo__ico" data-orma-icon="line:camera" aria-hidden="true"></span>
        <span class="tp-first-photo__text"><strong ${word('page.trail.firstPhotoTitle')}</strong><span ${word('page.trail.firstPhotoLine')}</span></span>
        <button type="button" class="tp-first-photo__btn" ${word('page.trail.addPhoto')}</button>`;
      const add = box.querySelector('button');
      add.addEventListener('click', () => openPhotoModal(add));
      strip.before(box);
      if (window.ORMAIcons && window.ORMAIcons.upgrade) window.ORMAIcons.upgrade(box);
    }
    if (box) box.hidden = !ask;
    const tile = document.querySelector('.tl-phototile');
    const shown = document.querySelector('.tl-add-photo');
    if (!ask){ if (shown) shown.remove(); return; }
    if (!tile || shown) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tl-photo-credit tl-add-photo';
    button.setAttribute('data-i18n', 'page.trail.firstPhotoShort');
    button.textContent = window.t('page.trail.firstPhotoShort');
    button.addEventListener('click', () => openPhotoModal(button));
    tile.after(button);
  }

  // The main picture first, then every other photo of the walk: two small ones
  // beside it on a wide screen, a count on it on a phone. Any of them opens
  // the viewer on that photo.
  function paintGallery(others){
    const tile = document.querySelector('.tl-phototile');
    const hero = document.getElementById('tdHeroPhoto');
    const provenance = window.DoloPawsPhotoProvenance;
    const old = document.querySelector('.tl-thumbs');
    if (old) old.remove();
    window.ORMATrailGallery = null;
    if (!tile || !hero || !hero.getAttribute('src') || !provenance || provenance.needsPhoto(trail)) return false;
    const credit = document.getElementById('tdHeroCreditText');
    const main = { image:hero.getAttribute('src'), alt:trail.imageAlt, status:'approved', captionNode:credit };
    const all = [main].concat(others);
    window.ORMATrailGallery = { open(index, opener){
      if (all.length < 2) return false;
      openPhotoCarousel(all, index, opener);
      return true;
    } };
    if (!others.length) return true;
    const thumbs = document.createElement('div');
    thumbs.className = 'tl-thumbs';
    thumbs.innerHTML = others.slice(0, 2).map((photo, index) => {
      const more = index === 1 && others.length > 2 ? `<span class="tl-thumb-more" aria-hidden="true">+${others.length - 2}</span>` : '';
      return `<button type="button" class="tl-thumb" data-photo-index="${index + 1}" aria-label="${tx('Open photo {current} of {total}: {caption}', { current:index + 2, total:all.length, caption:trEsc(photoCaption(photo)) })}"><img src="${trEsc(photo.image)}" alt="" loading="lazy" decoding="async">${more}</button>`;
    }).join('') + `<span class="tl-thumb-count" aria-hidden="true">+${others.length}</span>`;
    thumbs.querySelectorAll('[data-photo-index]').forEach(button => {
      button.addEventListener('click', () => openPhotoCarousel(all, Number(button.dataset.photoIndex), button));
    });
    const after = tile.parentNode.querySelector('.tl-photo-credit') || tile;
    after.after(thumbs);
    return true;
  }

  function renderPhotos(photos){
    if (!photosListEl) return;
    const visible = editorialPhotos.concat(licensedPhotos, photos.filter(photo =>
      window.DoloPawsCommunityStates&&window.DoloPawsCommunityStates.isPublic(photo.status)&&
      typeof photo.image==='string'&&photo.image.startsWith('data:image/')
    ))
      .sort((a, b) => {
        if(a.isEditorial!==b.isEditorial)return a.isEditorial?-1:1;
        if(a.isEditorial&&b.isEditorial)return a.editorialOrder-b.editorialOrder;
        // A photo someone shared comes before one ORMA found for them.
        if(!!a.isLicensed!==!!b.isLicensed)return a.isLicensed?1:-1;
        if(a.isLicensed&&b.isLicensed)return a.licensedOrder-b.licensedOrder;
        const aDate = reviewDate(a), bDate = reviewDate(b);
        return (bDate ? bDate.getTime() : 0) - (aDate ? aDate.getTime() : 0);
      });
    // The photos ORMA shows sit with the main picture on the map (owner,
    // 27 Dec 2026); Reviews keeps the ones walkers shared. Without the picture
    // tile (the app) they stay here.
    const onCard = paintGallery(visible);
    const shared = onCard ? visible.filter(photo => !photo.isEditorial && !photo.isLicensed) : visible;
    updatePhotoStripControls(shared.length);
    paintFirstPhoto(visible.length === 0);
    if (!shared.length){
      // Photos and reviews share one card (owner, 10 Dec): with no photos the
      // strip is simply left out; "Add a photo" sits in the card's header.
      photosListEl.innerHTML = '';
      return;
    }
    photosListEl.innerHTML = shared.map((photo, index) => {
      const caption = trEsc(photoCaption(photo));
      return `<figure class="community-photo">
        <button type="button" class="community-photo__open" data-photo-index="${index}" aria-label="${tx('Open photo {current} of {total}: {caption}', { current:index + 1, total:shared.length, caption })}">
          <img src="${trEsc(photo.image)}" alt="${trEsc(photoAlt(photo))}" loading="lazy" decoding="async">
        </button>${photo.isLicensed ? `
        <figcaption class="community-photo__credit">${trEsc(`${photo.creator} · ${photo.licence}`)}</figcaption>` : ''}
      </figure>`;
    }).join('');
    photosListEl.querySelectorAll('[data-photo-index]').forEach(button => {
      button.addEventListener('click', () => openPhotoCarousel(shared, Number(button.dataset.photoIndex), button));
    });
  }

  function isExpired(f){
    return !window.DoloPawsCommunityStates ||
      !window.DoloPawsCommunityStates.hazardIsExpired ||
      window.DoloPawsCommunityStates.hazardIsExpired(f);
  }

  function trustLabel(f){
    const state = window.DoloPawsCommunityStates.hazardTrustState(f);
    const key = {
      'official-confirmed':'reports.officialConfirmed',
      'dolopaws-reviewed':'reports.dolopawsReviewed',
      'community-confirmed':'reports.communityConfirmed',
      'community-disputed':'reports.communityDisputed',
      unconfirmed:'reports.unconfirmed',
    }[state];
    return window.t(key);
  }

  function dogContextLine(f){
    const dc = f.dogContext;
    if (!dc || (!dc.name && !dc.breed)) return '';
    const who = [dc.name ? tx('{name}\'s human', { name:dc.name }) : null, dc.breed || null]
      .filter(Boolean).join(' · ');
    return window.t('reports.reportedBy', {who: trEsc(who)});
  }

  function render(flags){
    flags = flags.filter(flag =>
      window.DoloPawsCommunityStates &&
      window.DoloPawsCommunityStates.isPublic(flag.status) &&
      !isExpired(flag)
    );
    flags.sort((a, b) => {
      const da = flagDate(a), db = flagDate(b);
      return (db ? db.getTime() : 0) - (da ? da.getTime() : 0);
    });

    const uid = window.DoloPawsAuth && window.DoloPawsAuth.currentUser
      ? window.DoloPawsAuth.currentUser.uid : null;

    if (flags.length === 0){
      listEl.innerHTML = '';
    } else {
      listEl.innerHTML = flags.map(f => {
        const t = FLAG_TYPES[f.type] || FLAG_TYPES.other;
        const d = flagDate(f);
        const dateStr = d ? d.toLocaleDateString((typeof ormaDateLocale === 'function' ? ormaDateLocale() : 'en-GB'), { day: 'numeric', month: 'short', year: 'numeric' }) : '';
        const kmChip = (typeof f.km === 'number')
          ? `<span style="font-size:11px;font-weight:700;background:rgba(0,0,0,.07);padding:2px 8px;border-radius:10px;margin-left:8px;">km ${num(f.km)}</span>` : '';
        const removeLink = (uid && f.uid === uid)
          ? ` · <a href="#" data-remove="${trEsc(f.id)}" style="color:#9C3A25;">${window.t('reports.remove')}</a>` : '';
        const reportLink = (uid && f.uid !== uid)
          ? ` · <a href="#" data-report="${trEsc(f.id)}" style="color:var(--ink-soft);">${window.t('reports.report')}</a>` : '';
        const responseLinks = (uid && f.uid !== uid)
          ? `<div style="display:flex;gap:12px;margin-top:7px;">
              <a href="#" data-hazard-response="confirm" data-flag-id="${trEsc(f.id)}">${window.t('reports.confirm')}</a>
              <a href="#" data-hazard-response="dispute" data-flag-id="${trEsc(f.id)}">${window.t('reports.dispute')}</a>
            </div>` : '';
        const responseCount = tx('{confirmed} confirmed · {disputed} disputed', { confirmed:Number(f.confirmations) || 0, disputed:Number(f.disputes) || 0 });
        // Design tile: neutral inset card + a coloured flag square whose tone
        // carries severity, replacing the mixed emoji-per-type language.
        const tile = t.severe ? { bg: '#F3D9D2', fg: '#9C3A25' }
          : { bg: '#F5E4C6', fg: '#8A5A16' };
        const flagSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3v18h2v-7h5l1 2h6V6h-5l-1-2H5z"/></svg>';
        return `
        <div data-hazard-item style="display:flex;gap:12px;align-items:flex-start;background:#FAF8F1;border:1px solid #EDE9DD;border-radius:12px;padding:12px 14px;margin-bottom:10px;">
          <span style="flex:none;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:${tile.bg};color:${tile.fg};">${flagSvg}</span>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:800;color:var(--ink);font-size:13px;">${window.t('flag.' + f.type)}${kmChip}</div>
            ${f.text ? `<div style="font-size:12.5px;color:var(--ink-soft);line-height:1.5;margin-top:2px;">${trEsc(f.text)}</div>` : ''}
            <div style="font-size:11.5px;color:#8A9689;margin-top:4px;">${dateStr}${dogContextLine(f)}${removeLink}${reportLink}</div>
            <div style="font-size:11.5px;color:var(--ink-soft);margin-top:4px;">${trEsc(trustLabel(f))} · ${responseCount}</div>
            ${responseLinks}
          </div>
        </div>`;
      }).join('');
    }
    window.dispatchEvent(new CustomEvent('orma-hazards-changed'));

    // Remove / report links
    listEl.querySelectorAll('[data-remove]').forEach(a => {
      a.addEventListener('click', async (e) => {
        e.preventDefault();
        if (!confirm(window.t('reports.confirmRemove'))) return;
        await window.DoloPawsCommunity.deleteFlag(a.dataset.remove);
        load();
      });
    });
    listEl.querySelectorAll('[data-report]').forEach(a => {
      a.addEventListener('click', async (e) => {
        e.preventDefault();
        await window.DoloPawsCommunity.reportContent('flag', a.dataset.report, 'inappropriate or inaccurate');
        a.replaceWith(Object.assign(document.createElement('span'), { textContent: window.t('reports.reported') }));
      });
    });
    listEl.querySelectorAll('[data-hazard-response]').forEach(a => {
      a.addEventListener('click', async (e) => {
        e.preventDefault();
        const result = await window.DoloPawsCommunity.respondToHazard(
          a.dataset.flagId,
          a.dataset.hazardResponse
        );
        if(!result.ok){
          showActionStatus(result.message || tx('Your response could not be saved.'));
          return;
        }
        showActionStatus(window.t('reports.responseSaved'));
        load();
      });
    });

    // Map markers for active, km-tagged flags.
    flagMarkers.forEach(m => m.remove());
    flagMarkers = [];
    if (map && Array.isArray(trail.path) && trail.path.length > 1 && typeof pointAtFraction === 'function'){
      flags.filter(f => typeof f.km === 'number').forEach(f => {
        const t = FLAG_TYPES[f.type] || FLAG_TYPES.other;
        const fraction = trail.distance > 0 ? f.km / trail.distance : 0;
        const [lat, lng] = pointAtFraction(trail.path, fraction);
        const el = document.createElement('div');
        el.className = 'dp-marker';
        el.style.background = '#9C3A25';
        el.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="#fff" aria-hidden="true" style="display:block;margin:auto;"><path d="M5 3v18h2v-7h5l1 2h6V6h-5l-1-2H5z"/></svg>';
        const marker = new maplibregl.Marker({ element: el, offset: [0, 0] })
          .setLngLat([lng, lat])
          .setPopup(new maplibregl.Popup({ offset: 16 }).setHTML(
            `<b>${window.t('flag.' + f.type)}</b><br>Km ${num(f.km)}${f.text ? `<br>${trEsc(f.text)}` : ''}<br><small>${window.t('reports.community')}</small>`))
          .addTo(map);
        flagMarkers.push(marker);
      });
    }
  }

  async function load(){
    if (!window.DoloPawsCommunity || !window.DoloPawsCommunity.getActiveFlags) return;
    const [flags, reviews, photos] = await Promise.all([
      window.DoloPawsCommunity.getActiveFlags(trail.id),
      window.DoloPawsCommunity.getReviews ? window.DoloPawsCommunity.getReviews(trail.id) : Promise.resolve([]),
      window.DoloPawsCommunity.getTrailPhotos ? window.DoloPawsCommunity.getTrailPhotos(trail.id) : Promise.resolve([]),
    ]);
    if (Array.isArray(flags)) render(flags);
    renderReviews(Array.isArray(reviews) ? reviews : []);
    renderPhotos(Array.isArray(photos) ? photos : []);
  }


  function enableModalKeyboard(overlay, onEscape, initialFocus, returnFocus){
    const title = overlay.querySelector('h2');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    if (title){
      title.id = 'trailModalTitle-' + Math.random().toString(36).slice(2, 8);
      overlay.setAttribute('aria-labelledby', title.id);
    }
    const focusableSelector = 'button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    const onKeydown = event => {
      if (event.key === 'Escape'){
        event.preventDefault();
        onEscape();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = Array.from(overlay.querySelectorAll(focusableSelector)).filter(el => !el.hidden);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first){
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last){
        event.preventDefault();
        first.focus();
      }
    };
    overlay.addEventListener('keydown', onKeydown);
    setTimeout(() => {
      const target = overlay.querySelector(initialFocus) || overlay.querySelector(focusableSelector);
      if (target) target.focus();
    }, 0);
    return () => {
      overlay.removeEventListener('keydown', onKeydown);
      if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
    };
  }

  // Adding a photo, writing a review and reporting a hazard open as pop-ups
  // over this page (trail-popups.js). A reader who is not logged in is sent
  // to log in first and lands back on the same pop-up.
  function signedInFor(action){
    if (window.DoloPawsAuth && window.DoloPawsAuth.currentUser) return true;
    if (window.DoloPawsTrailAction) window.DoloPawsTrailAction.request(action);
    return false;
  }

  function openPhotoModal(from){
    if (!signedInFor('photo')) return;
    if (window.OrmaTrailPopups) window.OrmaTrailPopups.photo(trail, from instanceof Element ? from : addPhotoBtn);
  }

  function openReviewModal(rating){
    if (!signedInFor('review')) return;
    if (window.OrmaTrailPopups) window.OrmaTrailPopups.review(trail, typeof rating === 'number' ? rating : 0, addReviewBtn);
  }

  // The hazard pop-up is owned by trail-hazards.js, which also places the pin.
  function openReportModal(){
    if (window.OrmaHazardReporter && typeof window.OrmaHazardReporter.open === 'function'){
      window.OrmaHazardReporter.open();
      return;
    }
    signedInFor('report');
  }


  // The report action lives on the map and is owned by trail-hazards.js. Keep
  // this function only for resuming the exact action after an auth detour.
  if (addReviewBtn) addReviewBtn.addEventListener('click', openReviewModal);

  // The rate prompt in the Reviews card: five paws, a word for each, and a
  // tap carries the rating into the review form.
  const ratePrompt = document.getElementById('tpRatePaws');
  const rateWord = document.getElementById('tpRateWord');
  if (ratePrompt){
    const paint = n => {
      Array.from(ratePrompt.children).forEach((button, index) => { button.innerHTML = starSvgIcon(index < n, 30); });
      // The paws are the one way into a review (27 Dec 2026): say so.
      const mouse = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (rateWord) rateWord.textContent = n ? tx(ORMA_RATING_WORDS[n])
        : tx(mouse ? 'Click a paw to rate and review' : 'Tap a paw to rate and review');
    };
    ratePrompt.innerHTML = [1, 2, 3, 4, 5].map(value =>
      `<button type="button" data-rate="${value}" aria-label="${tx('{rating} out of 5', { rating:value })}"></button>`).join('');
    paint(0);
    ratePrompt.addEventListener('mouseover', event => {
      const button = event.target.closest('[data-rate]');
      if (button) paint(Number(button.dataset.rate));
    });
    ratePrompt.addEventListener('mouseleave', () => paint(0));
    ratePrompt.addEventListener('click', event => {
      const button = event.target.closest('[data-rate]');
      if (!button) return;
      openReviewModal(Number(button.dataset.rate));
    });
  }
  if (addPhotoBtn) addPhotoBtn.addEventListener('click', openPhotoModal);

  // Only a member can rate, review or add a photo (owner, 10 Dec). A guest
  // sees one line with Log in instead of the paws and the two buttons; after
  // logging in they land on the review form. Nothing shows until sign-in is
  // known, so a member never sees the guest line flash first.
  const guestReview = document.getElementById('tpGuestReview');
  const guestReviewBtn = document.getElementById('tpGuestReviewBtn');
  function paintReviewAccess(user){
    const member = !!user;
    document.querySelectorAll('#td2ReviewsCard [data-member-only]').forEach(el => { el.hidden = !member; });
    if (guestReview) guestReview.hidden = member;
  }
  if (guestReviewBtn) guestReviewBtn.addEventListener('click', () => openReviewModal());
  function watchReviewAccess(){
    if (window.DoloPawsAuth && typeof window.DoloPawsAuth.onChange === 'function') window.DoloPawsAuth.onChange(paintReviewAccess);
  }
  if (window.DoloPawsAuth) watchReviewAccess();
  else window.addEventListener('dolopaws-auth-ready', watchReviewAccess, { once: true });

  let resumedAction = false;
  function resumePendingAction(user){
    if(resumedAction || !user || !window.DoloPawsTrailAction) return;
    const action = window.DoloPawsTrailAction.pending;
    const open = action === 'review' ? openReviewModal
      : action === 'photo' ? openPhotoModal
      : action === 'report' ? openReportModal
      : null;
    if(!open || !window.DoloPawsTrailAction.consume(action)) return;
    resumedAction = true;
    const targetTab = action === 'report' ? 'tabSafety' : 'tabReviews';
    const tabButton = document.querySelector(`[data-tab="${targetTab}"]`);
    if(tabButton) tabButton.click();
    open();
  }

  // Re-render on login/logout so Remove links appear/disappear, and resume
  // the exact community action that initiated an authentication detour.
  window.addEventListener('dolopaws-auth-changed', event => {
    load();
    resumePendingAction(event.detail.user);
  });

  if (window.DoloPawsCommunity) load();
  else window.addEventListener('dolopaws-auth-ready', load, { once: true });
  if(window.DoloPawsAuth) resumePendingAction(window.DoloPawsAuth.currentUser);

  // Old addresses of the three forms (trail-report.html, photo-upload.html,
  // reviews.html) land here with ?open=…: show that pop-up, once it is known
  // whether the reader is logged in.
  const wanted = new URLSearchParams(window.location.search);
  // The name comes from the address, so it is only compared with the three
  // known names, never used to look a function up (CodeQL
  // js/unvalidated-dynamic-method-call).
  const wantedKind = wanted.get('open');
  const wantedKnown = wantedKind === 'report' || wantedKind === 'photo' || wantedKind === 'review';
  const wantedOpen = rating => {
    if (wantedKind === 'report') openReportModal(rating);
    else if (wantedKind === 'photo') openPhotoModal(rating);
    else if (wantedKind === 'review') openReviewModal(rating);
  };
  if (wantedKnown){
    const wantedRating = Number(wanted.get('rating')) || 0;
    const cleaned = new URL(window.location.href);
    cleaned.searchParams.delete('open');
    cleaned.searchParams.delete('rating');
    window.history.replaceState(null, '', cleaned.pathname + cleaned.search + cleaned.hash);
    let openedWanted = false;
    const whenKnown = () => {
      if (!(window.DoloPawsAuth && typeof window.DoloPawsAuth.onChange === 'function')) return;
      window.DoloPawsAuth.onChange(() => {
        if (openedWanted) return;
        openedWanted = true;
        wantedOpen(wantedRating);
      });
    };
    if (window.DoloPawsAuth) whenKnown();
    else window.addEventListener('dolopaws-auth-ready', whenKnown, { once: true });
  }
}

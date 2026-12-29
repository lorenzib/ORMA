/**
 * trail-blueprint.js, the "answer-first" layer of the trail page.
 *
 * Fills the new blueprint sections WITHOUT touching trail.js logic:
 *   - Verified/Imported seal in the hero
 *   - Answer strip: "Right for your dog?" · "Today?" · "Getting there"
 *   - Nearby trails (same valley, via regions-config)
 *
 * Everything is derived from data that already exists (trail fields,
 * the live weather chip trail.js populates, the same scoreTrail() the
 * hero match uses). Nothing is invented. Load AFTER trail.js.
 */
(function () {
  'use strict';
  // A walk's name as the reader sees it (i18n.js); search also keeps the English one.
  function trailDisplayName(trail){ var i18n = typeof window !== 'undefined' && window.DoloPawsI18n; return i18n && typeof i18n.trailName === 'function' ? i18n.trailName(trail) : String((trail && trail.name) || ''); }

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars) {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  // A number as the reader writes it (Italian: 6,7 km; 1.655 m). English unchanged.
  function num(value) {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.num === 'function' ? i18n.num(value) : value;
  }
  // toLocaleString follows the browser, not the page: an Italian reader gets
  // the Italian form whatever the browser says; English is unchanged.
  function isItalian() {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return !!(i18n && i18n.lang === 'it' && typeof i18n.num === 'function');
  }
  function localeNum(n) {
    return isItalian() ? num(Number(n)) : Number(n).toLocaleString();
  }

  // A trail's own words (description, directions, terrain…) in the reader's
  // language, from data/trail-text-it. The record itself stays English.
  function trailWords(text) {
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    return i18n && typeof i18n.trailText === 'function' ? i18n.trailText(text) : text;
  }

  // The description and tips without how ORMA knows each fact
  // (trail-reader-voice.js): "as measured by ORMA" and the like.
  function readerWords(text) {
    const voice = window.DoloPawsReaderVoice;
    const words = trailWords(text);
    return voice ? voice.clean(words, isItalian() ? 'it' : 'en') : words;
  }

  const params = new URLSearchParams(window.location.search);
  // The URL may name the trail by its readable slug; the loader owns that
  // mapping. Reading the raw param here made every slug URL miss the lookup
  // below, and the whole blueprint returned early.
  const trailId = (window.DoloPawsRegionalData && window.DoloPawsRegionalData.resolveTrailId ? window.DoloPawsRegionalData.resolveTrailId(params.get('id')) : (params.get('id')));
  const t = (typeof trails !== 'undefined') ? trails.find(x => x.id === trailId) : null;
  if (!t) return;

  const $ = (id) => document.getElementById(id);
  const trust = window.DoloPawsTrailTrust;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  // The same "When to go" the generated trail pages wrote
  // (scripts/generate-trail-pages.js seasonHtml), from the same
  // trail-season-words.js, so the two can't say different things. The
  // daylight line is left out: this page has its own, by the weather.
  function whenToGoHtml(t) {
    const seasonWords = window.DoloPawsTrailSeasonWords;
    if (!seasonWords || !t || !t.season) return '';
    const words = seasonWords.describe(t.season, num);
    if (!words || (!words.kind && !words.winter.length && !words.lifts.length && !words.dogSeasons.length)) return '';
    const month = new Date().getMonth() + 1;
    const nowNote = seasonWords.nowNote(t.season, month);
    const warn = seasonWords.outOfSeason(t.season, month);
    const legendFor = (state) => (words.legend.find(([s]) => s === state) || [])[1] || '';
    const strip = words.strip.length
      ? `<ol class="sp-months" aria-label="${esc(tx('Months of the year'))}">${words.strip.map(m =>
        `<li class="sp-month sp-month--${esc(m.state)}${m.month === month ? ' sp-month--now' : ''}"><span aria-hidden="true">${esc(m.initial)}</span><span class="sp-vh">${esc(m.name)}: ${esc(legendFor(m.state))}</span></li>`).join('')}</ol>
        <p class="sp-month-key" aria-hidden="true">${words.legend.map(([state, label]) => `<span><span class="sp-key sp-key--${esc(state)}"></span>${esc(label)}</span>`).join(' ')}</p>`
      : '';
    // The snow range repeats what this month's note just said ("In December
    // snow is possible…", then "Snow is possible here from December…"), so in
    // a snowy month the note alone stays; the strip shows the range.
    const snowNow = words.kind === 'snow' && t.season.snow && (t.season.snow.months || []).includes(month);
    return [
      nowNote ? `<p class="sp-season-now${warn ? ' sp-season-now--warn' : ''}">${esc(nowNote)}</p>` : '',
      strip,
      words.line && !(snowNow && nowNote) ? `<p>${esc(words.line)}</p>` : '',
      ...words.lifts.map(lift => `<p>${esc(lift.line)}</p>`),
      words.winter.length ? `<p>${esc(words.winter.join(' '))} ${esc(words.winterNote)}</p>` : '',
      words.winterSun ? `<p>${esc(tx('Winter sun: '))}${esc(words.winterSun.line)}</p>` : '',
      words.dogSeasons.length ? `<h3 class="sp-season-dog" id="tdSeasonDog" style="scroll-margin-top:110px">${esc(tx('For your dog'))}</h3>${words.dogSeasons.map(risk =>
        `<p>${esc(risk.line)}</p>`).join('')}${dogSourcesHtml(words.dogSeasons)}` : '',
    ].filter(Boolean).join('');
  }
  // What moved here from the dog card (owner's Your dog layout A, 10 Dec
  // 2026): the walk's written snow and ice lines, high ground, and today's
  // sunset with the latest start, October to March.
  function whenExtraHtml(t) {
    const out = [];
    const rows = t.about && Array.isArray(t.about.when) ? t.about.when : [];
    rows.forEach(row => out.push(`<p><b>${esc(trailWords(row.title))}</b> ${esc(trailWords(row.text))}</p>`));
    const seasonWords = window.DoloPawsTrailSeasonWords;
    const month = new Date().getMonth() + 1;
    const out_ = seasonWords && t.season && seasonWords.outOfSeason(t.season, month);
    const maxAlt = Math.max(0, ...(t.elevationProfile || []).map(p => Number(p.elev) || 0));
    if (!out_ && !rows.length && maxAlt >= 1800) {
      out.push(`<p><b>${esc(tx('High ground'))}</b> ${esc(tx('Up to {alt} m. Snow can last into early summer and the weather changes fast.', { alt: isItalian() ? num(maxAlt) : Number(maxAlt).toLocaleString('en-GB') }))}</p>`);
    }
    const daylight = window.DoloPawsDaylight ? window.DoloPawsDaylight.daylightFor(t) : null;
    if (daylight) {
      const locale = isItalian() ? 'it-IT' : 'en-GB';
      out.push(`<p><b>${esc(tx('Short days'))}</b> ${esc(tx('Sunset today is at {sunset}. To finish in daylight, set off by {start} at the latest; in a deep valley it gets dark sooner.', {
        sunset: window.DoloPawsDaylight.formatTime(daylight.sunset, locale),
        start: window.DoloPawsDaylight.formatTime(daylight.startBy, locale),
      }))}</p>`);
    }
    return out.join('');
  }
  // No hidden links (owner, 14 Dec 2026): the sentences are plain text. The
  // season text and the directions name no source on the page; the dog
  // sentences, which give health advice, cite theirs openly in one small
  // line: "Sources: Name · Name", each name once, the short publisher name
  // (up to the first comma) as the link and the full name and date in its
  // title. The sources themselves stay in the data.
  function dogSourcesHtml(risks) {
    const seasonWords = window.DoloPawsTrailSeasonWords;
    const seen = new Set();
    const links = [];
    (risks || []).forEach(risk => (risk.sources || []).forEach(source => {
      if (!source || !/^https?:\/\//.test(source.url || '')) return;
      const name = String(source.label || '').split(',')[0].trim();
      if (!name || seen.has(name)) return;
      seen.add(name);
      const title = seasonWords && seasonWords.sourceTitle ? seasonWords.sourceTitle(source) : '';
      links.push(`<a href="${esc(source.url)}"${title ? ` title="${esc(title)}"` : ''} target="_blank" rel="noopener">${esc(name)}</a>`);
    }));
    return links.length ? `<p class="sp-sources">${esc(tx('Sources:'))} ${links.join(' · ')}</p>` : '';
  }
  // Where ORMA got a route is not something a walker asked. 123 of 162 trails
  // still described themselves as "imported from the OpenStreetMap hiking
  // network", and 70 start points as an "(OSM-verified access point)" -- the
  // provenance of the record leaking into the copy a reader is given. The
  // number it cites is already shown as a waymark badge, so nothing is lost by
  // dropping it, and the screening sentence says the same fact in a reader's
  // words instead of the pipeline's.
  const readerVoice = (s) => String(s)
    .replace(/,?\s*imported from the OpenStreetMap hiking network(\s*\(trail [^)]*\))?/gi, '')
    .replace(/\s*\(OSM-verified access point\)/gi, '')
    .replace(/Passed automated dog-suitability screening:\s*no\s+([^.]+?)\s+on record\./i,
      (match, items) => `No ${items} are recorded on this route.`)
    .replace(/^\s*Imported route[.:,\s-]*/i, '');
  const cardCopy = (s) => readerVoice(String(s == null ? '' : s))
    .trim()
    .replace(/\s*(?:—|--)+\s*/g, '. ')
    .replace(/\.\s*\./g, '.')
    .replace(/\s{2,}/g, ' ')
    .replace(/(^|[.!?]\s+)([a-z])/g, (match, lead, letter) => lead + letter.toUpperCase());
  const dpIcon = (key, size = 14) => window.DoloPawsIcons
    ? window.DoloPawsIcons.renderIconSvg(key, { mode:'inline', color:'currentColor', size })
    : '';
  const tt = (key, vars, fallback) => {
    const out = (typeof window.t === 'function') ? window.t(key, vars) : null;
    return (out && out !== key) ? out : fallback;
  };
  const accessTarget = (() => {
    const start = t.startPoint || {};
    const lat = typeof start.lat === 'number' ? start.lat : t.lat;
    const lng = typeof start.lng === 'number' ? start.lng : t.lng;
    return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null;
  })();
  const wireTrailheadDirections = (element, statusElement) => {
    if(!element || !accessTarget) return;
    element.removeAttribute('target');
    element.removeAttribute('rel');
    element.href = '#';
    element.addEventListener('click', async event => {
      event.preventDefault();
      const access = window.DoloPawsTrailAccess;
      if(!access){
        if(statusElement) statusElement.textContent = tx('Directions are unavailable right now.');
        return;
      }
      element.setAttribute('aria-disabled', 'true');
      if(statusElement) statusElement.textContent = tx('Checking your distance from the trailhead…');
      try{
        const plan = await access.planFromCurrent(navigator, accessTarget, navigator.userAgent, 100);
        if(!plan.allowed){
          if(statusElement) statusElement.textContent =
            tx('Directions are available when you are within 100 km of the trail ({km} km away).', { km: Math.round(plan.distanceKm) });
          return;
        }
        if(statusElement) statusElement.textContent = tx('{km} km away · opening directions…', { km: Math.round(plan.distanceKm) });
        window.open(plan.url, '_blank', 'noopener');
      }catch(error){
        if(statusElement) statusElement.textContent =
          tx('Allow location access to check that you are within 100 km of this trail.');
      }finally{
        element.removeAttribute('aria-disabled');
      }
    });
  };

  /* ---- Tier seal in the hero ------------------------------------- */
  (function seal() {
    const el = $('verifiedSeal');
    if (!el) return;
    const style = trust && trust.tierBadgeStyle ? trust.tierBadgeStyle(t) : (t.curated === false ? 'imported' : 'verified');
    const label = trust ? trust.provenanceLabel(t) : (t.curated === false ? tx('Not yet verified') : tx('Verified by ORMA'));
    // "Reviewed by ORMA" has no mark after the name (owner, 16 Dec 2026): the
    // eye was confusing, and it marked the ordinary case. Only a verified walk
    // carries a seal; the sentence under "About this page" still says "reviewed".
    if (style === 'neutral') { el.hidden = true; return; }
    if (style === 'verified' || style === 'neutral') {
      // Verified is a green seal right after the title, its words on hover or
      // tap (owner, 10 Dec). It follows the name if the name is written again.
      // "Reviewed by ORMA" is the same kind of mark, grey with an eye, so it
      // no longer takes a line of its own (owner, 14 Dec); the sentence under
      // "About this page" still says it in full.
      el.className = style === 'verified' ? 'td-title-seal' : 'td-title-seal td-title-seal--reviewed';
      el.setAttribute('role', 'img');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', label);
      el.setAttribute('data-tip', label);
      el.innerHTML = style === 'verified'
        ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7.2A2.2 2.2 0 0 1 7.2 5h1a2.2 2.2 0 0 0 1.55-.64l.7-.7a2.2 2.2 0 0 1 3.12 0l.7.7c.42.41.98.64 1.55.64h1a2.2 2.2 0 0 1 2.2 2.2v1c0 .58.23 1.14.64 1.55l.7.7a2.2 2.2 0 0 1 0 3.12l-.7.7a2.2 2.2 0 0 0-.64 1.55v1a2.2 2.2 0 0 1-2.2 2.2h-1a2.2 2.2 0 0 0-1.55.64l-.7.7a2.2 2.2 0 0 1-3.12 0l-.7-.7a2.2 2.2 0 0 0-1.55-.64h-1A2.2 2.2 0 0 1 5 16.8v-1a2.2 2.2 0 0 0-.64-1.55l-.7-.7a2.2 2.2 0 0 1 0-3.12l.7-.7A2.2 2.2 0 0 0 5 8.2v-1"/><path d="m9 12 2 2 4-4"/></svg>'
        : '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/></svg>';
      // A tap shows the words too: a phone has no hover, and not every phone
      // focuses a mark that is not a button.
      el.addEventListener('click', () => el.classList.toggle('is-open'));
      el.addEventListener('blur', () => el.classList.remove('is-open'));
      const title = $('trailName');
      // The mark stays on the line of the name's last word: alone on a line
      // of its own it read as a stray dot (seen for guests, whose name has
      // the heart's room, 15 Dec). The last word and the mark sit in one
      // unbreakable span; the name's text is unchanged.
      const place = () => {
        if (!title) return;
        const kept = title.querySelector('.td-title-keep');
        if (kept && kept === title.lastChild && kept.contains(el)) return;
        if (kept) kept.replaceWith(...Array.from(kept.childNodes).filter(node => node !== el));
        title.appendChild(el);
        const last = el.previousSibling;
        const words = last && last.nodeType === 3 ? last.nodeValue.match(/^([\s\S]*\s)?(\S+)\s*$/) : null;
        if (!words) return;
        const keep = document.createElement('span');
        keep.className = 'td-title-keep';
        keep.style.whiteSpace = 'nowrap';
        last.nodeValue = words[1] || '';
        keep.append(words[2], el);
        title.appendChild(keep);
      };
      place();
      if (title && window.MutationObserver) new MutationObserver(place).observe(title, { childList: true });
    } else {
      // Render the same pill the browse-trail cards use, not a bespoke inline seal.
      el.innerHTML = (window.DoloPawsIcons && window.DoloPawsIcons.badgeHtml)
        ? window.DoloPawsIcons.badgeHtml(style, label)
        : dpIcon(style) + '<span>' + esc(label) + '</span>';
    }
    el.hidden = false;
  })();

  /* ---- Public review record --------------------------------------
     Claim-level evidence remains in the Trail Verification Desk. */
  (function reviewRecord() {
    const meta = $('trailReviewMeta');
    if (!meta) return;
    // The record follows the same tier as the seal, so the pill and the
    // sentence can never disagree. Only an earned verification claims the date;
    // a reviewed-but-unverified listing says exactly that.
    const tier = trust && trust.tierOf ? trust.tierOf(t) : null;
    if (tier === 'route-audited' || tier === 'dolopaws-walked') {
      const date = trust.formatReviewDate(t.reviewedAt || (t.verified && t.verified.date));
      meta.textContent = tx('Verified by ORMA on {date}. Check current conditions before setting out.', { date });
    } else if (tier === 'route-reviewed') {
      meta.textContent = tx('Trail details prepared and reviewed by ORMA — not yet field-verified. Check local access rules and current conditions before setting out.');
    } else {
      meta.textContent = tx('ORMA has not verified or walked this trail yet. Check local access rules and current conditions before setting out.');
    }
  })();

  /* ---- Answer strip ---------------------------------------------- */
  const strip = $('qaStrip');
  // The personalised match below now carries the decision context, so these
  // older answer cards stay out of the visual flow.
  if (strip) strip.hidden = true;

  // Card 1, Right for your dog? Three honest states.
  function paintDogCard() {
    const title = $('qaDogTitle'), sub = $('qaDogSub');
    if (!title || !sub) return;

    const factBits = [];
    if (t.safetyLevel) {
      const baseRisk = safetyLabel(t.safetyLevel);
      factBits.push((trust ? trust.riskLabel(t, baseRisk) : baseRisk).toLowerCase());
    }
    if (typeof t.distance === 'number') factBits.push(t.distance <= 6 ? tx('easy distance') : `${num(t.distance)} km`);
    if (typeof t.shadeCoverage === 'number') factBits.push(t.shadeCoverage >= 40 ? tx('good shade') : tx('little shade'));
    const factLine = factBits.join(' · ');

    function guest() {
      title.textContent = tt('qa.dogGuest', null, 'Would this suit your dog?');
      const returnToTrail = encodeURIComponent(location.pathname.split('/').pop() + location.search);
      sub.innerHTML = esc(factLine) + (factLine ? ' · ' : '') +
        '<a href="account.html?next=' + returnToTrail + '">' + tt('qa.dogGuestCta', null, 'create a free profile to find out') + ' →</a>';
    }
    function noProfile() {
      title.textContent = tt('qa.dogNoProfile', null, 'Whose paws are we scoring?');
      const returnToTrail = encodeURIComponent(location.pathname.split('/').pop() + location.search);
      sub.innerHTML = '<a href="account.html?next=' + returnToTrail + '">' + tt('qa.dogNoProfileCta', null, 'Add your dog, 2 minutes') + ' →</a>';
    }
    function paint() {
      if (typeof scoreTrail !== 'function' || !window.DoloPawsAuth || !window.DoloPawsAuth.currentUser) { guest(); return; }
      window.DoloPawsAuth.getDogProfile().then(profile => {
        if (!profile) { noProfile(); return; }
        const n = scoreTrail(t, (typeof effectiveOverrides === 'function') ? effectiveOverrides(profile, null) : profile,
          conditionsForScoring(t));
        const name = profile.name || tt('trail.yourDog', null, 'your dog');
        const approx = t.curated === false ? '≈' : '';
        title.textContent = tt('qa.dogScored', { n: approx + n, name },
          `Right for ${name}? ${approx}${n}%`);
        sub.textContent = factLine;
      }).catch(guest);
    }
    if (window.DoloPawsAuth) paint();
    else window.addEventListener('dolopaws-auth-ready', paint, { once: true });
    window.addEventListener('dolopaws-auth-changed', paint);
  }
  paintDogCard();

  // Card 3, Getting there. Start point label + directions link.
  (function paintAccessCard() {
    const card = $('qaAccess'), title = $('qaAccessTitle'), sub = $('qaAccessSub');
    if (!card) return;
    const sp = t.startPoint || {};
    const lat = typeof sp.lat === 'number' ? sp.lat : t.lat;
    const lng = typeof sp.lng === 'number' ? sp.lng : t.lng;
    if (typeof lat !== 'number') return;
    title.textContent = tt('qa.accessTitle', null, 'Getting there');
    const rawLabel = sp.label || tt('trail.itinParkFallback', null, 'Trailhead');
    const label = esc(trust ? trust.startPointLabel(t, rawLabel) : rawLabel);
    sub.innerHTML = label +
      ` · <a href="https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}" target="_blank" rel="noopener">` +
      tt('trail.openMaps', null, 'get directions') + ' →</a>';
    card.hidden = false;
  })();

  /* ---- Nearby trails (same valley first, then same region) ------- */
  // Re-runnable on purpose. A trail page loads its own detail file first and
  // the rest of the region after the paint, so the first call here sees one
  // trail, finds no neighbours and returns; the region announces itself when it
  // lands and this runs again with a real pool.
  function nearby() {
    const wrapEl = $('nearbyTrails'), grid = $('nearbyGrid');
    if (!wrapEl || !grid || typeof trails === 'undefined') return;
    const pool = trails.filter(o => o.id !== t.id);
    // Nearest first. The region list is in no order of distance, so taking
    // its first walks showed Valsesia walks under a Val Tanaro walk, 150 km
    // away (4 Dec review). Walks with no point go last.
    const away = o => {
      const la = Number(o.lat), lo = Number(o.lng), la0 = Number(t.lat), lo0 = Number(t.lng);
      if (![la, lo, la0, lo0].every(Number.isFinite)) return Infinity;
      const r = Math.PI / 180;
      return Math.hypot((lo - lo0) * Math.cos((la + la0) / 2 * r), la - la0);
    };
    const byDistance = list => list.map(o => [away(o), o]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const sameValley = byDistance(pool.filter(o => o.valley && o.valley === t.valley));
    const sameRegion = byDistance(pool.filter(o => o.region === t.region && o.valley !== t.valley));
    const picks = sameValley.slice(0, 4);
    for (const o of sameRegion) { if (picks.length >= 4) break; picks.push(o); }
    if (!picks.length) return;
    // Audit 10: the "Walks nearby" list under the map already names the
    // neighbours; this gallery is only the fallback when that list is empty.
    const nearbyList = $('nearbyWalks');
    if (nearbyList && !nearbyList.hidden) { wrapEl.hidden = true; return; }
    // The one trail card (styles.css .tcard), small: photo, name with the
    // verified tick, the walk's figures. The verdict pill on the photo is
    // filled in for a signed-in dog below; a guest gets none, as on the rest
    // of this page.
    const cardPhoto = source => ({
      'images/lago-di-braies.webp':'images/lago-di-braies-480.webp',
      'images/lago-di-carezza.webp':'images/lago-di-carezza-480.webp',
      'images/boucle-du-marais-des-chassettes.webp':'images/boucle-du-marais-des-chassettes-480.webp',
      'images/itineraire-decouverte-de-la-nature.webp':'images/itineraire-decouverte-de-la-nature-480.webp',
    }[source] || source);
    const nearMeta = o => {
      const routeReturn = window.ORMARouteReturn;
      const oneWayWalk = !!(routeReturn && routeReturn.isOneWay(o));
      const shown = oneWayWalk ? routeReturn.forView(o) : o;
      const back = shown !== o;
      return [
        shown.distance ? (back ? tt('card.thereAndBack', { km: shown.distance }, '{km} km there and back')
          : oneWayWalk ? tt('card.oneWay', { km: num(shown.distance) }, '{km} km one way')
          : `${num(Math.round(Number(shown.distance) * 10) / 10)} km`) : null,
        shown.elevation != null ? tt('card.climb', { m: shown.elevation }, '{m} m climb') : null,
        shown.hours ? `${back ? '≈ ' : ''}${(routeReturn && routeReturn.formatDuration(shown.hours)) || `${num(shown.hours)} h`}` : null,
      ].filter(Boolean).join(' · ');
    };
    const nearTick = o => {
      if (!trust || trust.tierBadgeStyle(o) !== 'verified') return '';
      const label = esc(trust.tierLabel(o));
      return `<svg class="tcard__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}"><title>${label}</title><circle cx="12" cy="12" r="9.5"/><path d="m8 12 3 3 5-6"/></svg>`;
    };
    grid.innerHTML = picks.map(o => `
      <a class="tcard tcard--small near-card" href="${window.DoloPawsRegionalData && window.DoloPawsRegionalData.trailHref ? window.DoloPawsRegionalData.trailHref(o.id) : `trail.html?id=${encodeURIComponent((window.DoloPawsRegionalData && window.DoloPawsRegionalData.slugFor ? window.DoloPawsRegionalData.slugFor(o.id) : (o.id)))}`}" data-near-id="${esc(o.id)}">
        <span class="tcard__photo"${o.imageIcon ? ` style="background-image:url('${esc(cardPhoto(o.imageIcon))}');"` : ''}>${o.imageIcon && window.DoloPawsTrailVisual && window.DoloPawsTrailVisual.photoWanted ? window.DoloPawsTrailVisual.photoWanted(o) : ''}<span class="tcard__verdict near-verdict" hidden></span></span>
        <span class="tcard__body">
          <span class="tcard__name">${esc(trailDisplayName(o))}${nearTick(o)}</span>
          <span class="tcard__meta">${esc(nearMeta(o))}</span>
        </span>
      </a>`).join('');
    wrapEl.hidden = false;
    const seeAll = $('nearbySeeAll');
    if (seeAll && (t.valley || t.area)) seeAll.textContent = tx('See all in {place}', { place: t.valley || t.area }) + ' \u2192';

    // Personalise: retitle the section and put each pick's verdict for this
    // dog on its photo, in the words every other card uses, never a %.
    function personalise() {
      if (typeof recommendTrail !== 'function' || !window.OrmaMatchVerdict || !window.DoloPawsAuth || !window.DoloPawsAuth.currentUser) return;
      window.DoloPawsAuth.getDogProfile().then(profile => {
        if (!profile) return;
        const heading = $('nearbyTitle');
        if (heading && profile.name) heading.textContent = tx('Nearby trails, ranked for {name}', { name: profile.name });
        const ov = (typeof effectiveOverrides === 'function') ? effectiveOverrides(profile, null) : profile;
        const forDog = tt('browse.card.forDog', { name: profile.name || tx('your dog') }, 'For {name}');
        const who = forDog.charAt(0).toLowerCase() + forDog.slice(1);
        for (const o of picks) {
          const slot = grid.querySelector(`[data-near-id="${CSS.escape(o.id)}"] .near-verdict`);
          if (!slot) continue;
          const verdict = window.OrmaMatchVerdict.verdictFor(recommendTrail(o, ov, conditionsForScoring(o)));
          if (!verdict || !verdict.label) continue;
          slot.className = `tcard__verdict tcard__verdict--${verdict.tone} near-verdict`;
          slot.innerHTML = `${esc(verdict.label)} <small>${esc(who)}</small>`;
          slot.hidden = false;
        }
      }).catch(() => {});
    }
    if (window.DoloPawsAuth) personalise();
    else window.addEventListener('dolopaws-auth-ready', personalise, { once: true });
    window.addEventListener('dolopaws-auth-changed', personalise);
  }
  nearby();
  window.addEventListener('dolopaws-region-loaded', nearby);

  /* ---- Dog tips note (verified trails only) ----------------------- */
  (function tipsNote() {
    const note = $('dogTipsNote');
    if (note && t.curated !== false && t.tips) note.hidden = false;
  })();

  /* ---- Decision-first hero and safety dashboard ------------------ */
  (function decisionFlow() {
    // Hero photo behind the title (reference: dimmed photo + cream veil).
    const heroPhoto = $('tdHeroPhoto');
    if (heroPhoto && t.imageIcon && heroPhoto.tagName !== 'IMG') {
      const stem = String(t.imageIcon).replace(/\.webp$/, '');
      const wideSources = [
        'images/boucle-du-marais-des-chassettes.webp',
        'images/itineraire-decouverte-de-la-nature.webp',
      ];
      const background = wideSources.includes(t.imageIcon)
        ? `${stem}-${window.matchMedia('(max-width: 700px)').matches ? '960' : '1280'}.webp`
        : t.imageIcon;
      heroPhoto.style.backgroundImage = `url("${background.replace(/["')]/g, '')}")`;
    }

    // Breadcrumb: "← Explore · {region} · {valley}" (one name per place)
    const crumb = $('tdBreadcrumb');
    if (crumb && /^browse-trails\.html(?:[?#]|$)/.test(crumb.getAttribute('href') || '')) {
      const regionName = t.region === 'savoy' ? tx('Savoy') : t.region === 'frenchalps' ? tx('French Alps') : t.region === 'provence' ? tx('Provence & Côte d’Azur') : t.region === 'lombardy' ? tx('Lombardy') : t.region === 'friuli' ? 'Friuli Venezia Giulia' : t.region === 'aosta' ? 'Valle d\'Aosta' : t.region === 'piedmont' ? tx('Piedmont') : t.region === 'veneto' ? 'Veneto' : t.region === 'liguria' ? 'Liguria' : t.region === 'tyrol' ? tx('Austrian Alps') : t.region === 'switzerland' ? tx('Switzerland') : t.region === 'bavaria' ? tx('Bavarian Alps') : t.region === 'apennines' ? tx('Apennines') : tx('Dolomites');
      crumb.textContent = '← ' + tx('Explore') + ' · ' + regionName + (t.valley ? ' · ' + t.valley : '');
    }

    // The trail level is not shown in the header (owner, 10 Dec): it had no
    // explanation there and read like the Steepness figure below it. The
    // score, its Why and the Steepness figure carry the same news.
    // A route that rides an open chairlift says so at the top, to everyone.
    // The recommendation card grades it; this is the plain fact.
    const lift = t.liftAccess || {};
    const openChairlift = lift.dependency === 'required' && ['chairlift', 'mixed', 'unknown'].includes(lift.type);
    const tags = document.querySelector('.td2-hero .td2-tags');
    if (openChairlift && tags && !tags.querySelector('.td-lift-warning')) {
      const warning = document.createElement('span');
      warning.className = 'td-lift-warning';
      warning.innerHTML = (window.DoloPawsIcons && window.DoloPawsIcons.badgeHtml)
        ? window.DoloPawsIcons.badgeHtml('caution', tx('Chairlift-assisted · not for most dogs'))
        : esc(tx('Chairlift-assisted · not for most dogs'));
      tags.appendChild(warning);
    }
    // The season at a glance (trail-season-words.js): "Out of season" this
    // month, and the walk's best months, beside the other tags.
    const seasonWords = window.DoloPawsTrailSeasonWords;
    const chip = seasonWords && seasonWords.seasonChip ? seasonWords.seasonChip(t.season, new Date().getMonth() + 1) : null;
    if (chip && tags && !tags.querySelector('.trail-season-tag')) {
      // Seasonal risks to dogs ("Salted roads in winter: rinse paws") are not
      // tags here any more (owner, 15 Dec: "shouldn't it be in the overview?").
      // They are rows in the Overview's "For your dog, along the way" list
      // (paintSafetyRows) and sentences under "For your dog" in the When card.
      // "Sunny in winter" or "Little winter sun", November to February.
      const sunTag = seasonWords.winterSunTag ? seasonWords.winterSunTag(t.season, new Date().getMonth() + 1) : null;
      const sun = sunTag ? `<span class="dp-badge trail-season-tag trail-season-tag--sun-${sunTag.kind}"><span>${esc(sunTag.label)}</span></span>` : '';
      // Out of season: a clay strip above the title, so nobody plans the
      // walk for the wrong month (owner, 10 Dec). In season stays a tag.
      const strip = $('tdSeasonStrip');
      if (chip.out && strip) {
        strip.textContent = chip.label;
        strip.hidden = false;
      }
      const seasonTag = chip.out && strip ? '' : `<span class="dp-badge trail-season-tag trail-season-tag--${chip.out ? 'out' : 'best'}"><span>${esc(chip.label)}</span></span>`;
      tags.insertAdjacentHTML('beforeend', `${seasonTag}${sun}`);
    }

    // Elevation figures under the real chart; hide the block honestly
    // when the trail has no profile data.
    const prof = Array.isArray(t.elevationProfile) ? t.elevationProfile.map(p => Number(p.elev) || 0) : [];
    if (prof.length > 1) {
      const figs = $('tdElevFigs');
      if (figs) {
        $('tdElevStart').textContent = localeNum(prof[0]) + ' m';
        $('tdElevHigh').textContent = localeNum(Math.max(...prof)) + ' m';
        $('tdElevClimb').textContent = '+' + num(t.elevation != null ? t.elevation : Math.max(...prof) - Math.min(...prof)) + ' m';
        figs.hidden = false;
      }
    } else {
      const h = $('tdElevH'), svg = $('elevProf');
      if (h) h.hidden = true;
      if (svg) svg.style.display = 'none';
    }

    const easyTerrain = Number(t.terrainRank) === 0;
    const lowRisk = t.safetyLevel === 'low-risk';
    const verdict = openChairlift
      ? (lift.name
        ? tx('This route depends on an open chairlift ({lift}). Only for a dog of 8 kg or under that rides calmly held on a lap; a hard stop for every other dog.', { lift: lift.name })
        : tx('This route depends on an open chairlift. Only for a dog of 8 kg or under that rides calmly held on a lap; a hard stop for every other dog.'))
      : t.curated === false
      ? tx('Automatic estimate from map data. Exposure, shade, livestock and current conditions are not field verified.')
      : lowRisk && easyTerrain
      ? tx('A gentle, low-risk choice for most dogs.')
      : t.safetyLevel === 'caution'
        ? tx('A more demanding trail: check the hazards and your dog’s confidence before committing.')
        : tx('A manageable trail for prepared dogs; review the route constraints before committing.');
    const heroVerdict = $('heroVerdict');
    // The scored verdict (trail-recommendation.js) owns the slot once drawn.
    if (heroVerdict && !heroVerdict.dataset.scored) heroVerdict.textContent = verdict;

    const svg = (kind) => {
      const paths = {
        paw: '<circle cx="8" cy="8.2" r="1.6" fill="#5DCAA5"/><circle cx="12" cy="6.6" r="1.6" fill="#5DCAA5"/><circle cx="16" cy="8.2" r="1.6" fill="#5DCAA5"/><path d="M8.4 16.5c0-2.4 1.5-4.2 3.6-4.2s3.6 1.8 3.6 4.2c0 1.4-1.1 2.5-2.5 2.5-.7 0-1.1-.3-1.7-.7-.5.4-1 .7-1.7.7-1.3 0-2.3-1.1-2.3-2.5Z" fill="#1D9E75"/>',
        shade: '<path d="M12 5v14M7 19h10M6 12c0-3 2.7-6 6-6s6 3 6 6Z" fill="none" stroke="#4A7856" stroke-width="1.8"/><path d="m7 12-3 3M17 12l3 3" fill="none" stroke="#4A7856" stroke-width="1.8"/>',
        water: '<path d="M12 4c2.8 3.4 4.5 6 4.5 8.4a4.5 4.5 0 1 1-9 0C7.5 10 9.2 7.4 12 4Z" fill="#378ADD"/>',
        heat: '<circle cx="12" cy="12" r="4" fill="#D6A038"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" fill="none" stroke="#D6A038" stroke-width="1.8" stroke-linecap="round"/>',
        park: '<rect x="4.5" y="4.5" width="15" height="15" rx="3.5" fill="#fff" stroke="#4C87C6" stroke-width="1.6"/><path d="M10 16.2V7.8h3.1a2.6 2.6 0 0 1 0 5.2H10" fill="none" stroke="#4C87C6" stroke-width="1.9" stroke-linecap="round"/>',
        route: '<path d="M6 18c2-5 5.5-9 12-12" fill="none" stroke="#2C5C34" stroke-width="2" stroke-linecap="round"/><circle cx="7" cy="18" r="1.7" fill="#2C5C34"/><path d="M17.5 4.2l2.6 1-1 2.5-2.6-1z" fill="#E24B4A"/>',
        crowd: '<ellipse cx="5" cy="8" rx="2.5" ry="4.5" fill="#8B6F47" transform="rotate(-20 5 8)"/><ellipse cx="19" cy="8" rx="2.5" ry="4.5" fill="#8B6F47" transform="rotate(20 19 8)"/><circle cx="12" cy="14" r="7" fill="#8B6F47"/><ellipse cx="12" cy="16" rx="4" ry="3" fill="#A08060"/><circle cx="9.5" cy="12" r="1.2" fill="#3D2817"/><circle cx="9.8" cy="11.5" r="0.4" fill="#fff"/><circle cx="14.5" cy="12" r="1.2" fill="#3D2817"/><circle cx="14.8" cy="11.5" r="0.4" fill="#fff"/><circle cx="12" cy="16" r="1" fill="#3D2817"/><path d="M12 17 Q11 18 10 17.5" fill="none" stroke="#3D2817" stroke-width="0.8" stroke-linecap="round"/><path d="M12 17 Q13 18 14 17.5" fill="none" stroke="#3D2817" stroke-width="0.8" stroke-linecap="round"/>',
        mountain: '<path d="m4 18 6-10 3 5 2-3 5 8Z" fill="none" stroke="#BA7517" stroke-width="1.8" stroke-linejoin="round"/>',
        loop: '<path d="M18 8a7 7 0 1 0 1 7M18 4v4h-4" fill="none" stroke="#3E7A91" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>'
      };
      return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[kind]}</svg>`;
    };
    const signalEl = $('matchSignals');
    const isLoop = Array.isArray(t.path) && t.path.length > 1 && distMeters(t.path[0], t.path[t.path.length-1]) < 200;
    const climb = Number(t.elevation) || 0;
    const signalData = [
      ['paw', easyTerrain ? tx('Gentle paw surface') : tx('Mixed paw surface'), easyTerrain ? tx('Flat or packed underfoot based on route information') : (trailWords(t.terrainType) || tx('Check pads at breaks'))],
      ['route', tx('Route effort'), `${num(t.distance)} km${climb ? ` · +${num(climb)} m` : ''}`],
      ['loop', isLoop ? tx('Loop route') : tx('One-way route'), isLoop ? tx('Returns to the starting point') : tx('Plan the return journey')]
    ];
    if (signalEl) {
      signalEl.innerHTML = signalData.map(([icon, title, sub]) =>
        `<div class="match-signal"><span class="mark" aria-hidden="true">✦</span><span><b>${esc(title)}</b><small>${esc(sub)}</small></span></div>`).join('');
    }
    // "Why this fits {name}" heading follows the profile when one exists.
    function paintWhyTitle() {
      if (!window.DoloPawsAuth || !window.DoloPawsAuth.currentUser) return;
      window.DoloPawsAuth.getDogProfile().then(p => {
        if (p && p.name && $('tdWhyTitle')) $('tdWhyTitle').textContent = tx('Why this fits {name}', { name: p.name });
      }).catch(() => {});
    }
    if (window.DoloPawsAuth) paintWhyTitle();
    else window.addEventListener('dolopaws-auth-ready', paintWhyTitle, { once: true });

    // Assessment note ABOVE the box, below the heading
    const assessmentNote = $('assessmentNote');
    if (assessmentNote) {
      assessmentNote.innerHTML = trust ? trust.assessmentNote(t) : `<strong style="color: var(--ink);">${tx('Our assessment of this trail:')}</strong> ${tx('route facts are weighed against your dog\'s profile. Current conditions can still change.')}`;
    }

    const sp = t.startPoint || {};
    const lat = typeof sp.lat === 'number' ? sp.lat : t.lat;
    const lng = typeof sp.lng === 'number' ? sp.lng : t.lng;
    const startBtn = $('startNavigationBtn');
    if (startBtn) {
      startBtn.addEventListener('click', (event) => {
        const mapStart = $('mapStartHikeBtn');
        if (!mapStart) return;
        event.preventDefault();
        mapStart.click();
      });
    }
    const directionsBtn = $('getDirectionsBtn');
    wireTrailheadDirections(directionsBtn, $('getDirectionsStatus'));

    // Share popover (reference): Copy link with inline "✓ Link copied",
    // Message a walking buddy (sms:), Email this trail (mailto:).
    // The More menu closes once an item is chosen or on a tap elsewhere.
    const moreMenu = $('tdMoreActions');
    if (moreMenu) {
      moreMenu.addEventListener('click', (e) => {
        if (e.target.closest('.td2-more-menu a, .td2-more-menu button')) moreMenu.open = false;
      });
      document.addEventListener('click', (e) => {
        if (moreMenu.open && !moreMenu.contains(e.target)) moreMenu.open = false;
      });
      const morePanel = moreMenu.querySelector('.td2-more-menu');
      if (morePanel && window.OrmaSheetPull) window.OrmaSheetPull(morePanel, () => { moreMenu.open = false; });
    }
    // Out of season (21 Nov review): the first action is Save, which saves
    // the walk for its season, and Record moves into More. The label is
    // "Saved" / "Save", without the month (owner, 15 Dec): the notice above
    // already says when the walk is back. In season, Record
    // stays first. Same backInSeason rule as the season tag.
    const seasonForActions = window.DoloPawsTrailSeasonWords;
    const backMonth = seasonForActions && seasonForActions.backInSeason
      ? seasonForActions.backInSeason(t.season, new Date().getMonth() + 1) : null;
    const saveForSeason = $('tdSaveForSeason');
    const saveHeart = $('detailSaveBtn');
    const heroRecord = $('heroStartHike');
    const moreRecord = $('tdMoreRecord');
    if (backMonth && saveForSeason && saveHeart) {
      const heartIcon = (filled) => '<svg width="20" height="20" viewBox="0 0 24 24" fill="' + (filled ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/></svg>';
      const paintSaveForSeason = () => {
        const saved = saveHeart.classList.contains('saved');
        saveForSeason.innerHTML = heartIcon(saved) + ' ' + esc(saved ? tx('Saved') : tx('Save'));
        saveForSeason.setAttribute('aria-pressed', String(saved));
      };
      paintSaveForSeason();
      new MutationObserver(paintSaveForSeason).observe(saveHeart, { attributes: true, attributeFilter: ['class'] });
      saveForSeason.addEventListener('click', () => saveHeart.click());
      saveForSeason.hidden = false;
      document.documentElement.classList.add('td-out-of-season');
      if (heroRecord && moreRecord) {
        // Record shows in More whenever the page offers it.
        const syncMoreRecord = () => { moreRecord.hidden = !document.getElementById('mapStartHikeBtn'); };
        syncMoreRecord();
        new MutationObserver(syncMoreRecord).observe(heroRecord, { attributes: true, attributeFilter: ['hidden'] });
        moreRecord.addEventListener('click', () => heroRecord.click());
      }
    }
    const shareBtn = $('detailShareBtn');
    const sharePop = $('tdSharePop');
    if (shareBtn && sharePop) {
      const smsLink = $('tdShareSms'), mailLink = $('tdShareMail');
      const shareDetails = () => {
        const url = new URL(location.pathname, location.href);
        url.searchParams.set('id', t.id);
        const activeTab = new URLSearchParams(location.search).get('tab');
        if (/^(?:safety|reviews)$/.test(activeTab || '')) url.searchParams.set('tab', activeTab);
        const shareUrl = url.href;
        return {
          url: shareUrl,
          text: tx('{name} on ORMA: {url}', { name: trailDisplayName(t), url: shareUrl })
        };
      };
      const closeShare = () => {
        sharePop.hidden = true;
        shareBtn.setAttribute('aria-expanded', 'false');
      };
      // On a phone the panel has a title and the same X as other panels.
      const shareTitle = $('tdShareTitle'), shareClose = $('tdShareClose');
      if (shareTitle) shareTitle.textContent = tx('Share this walk');
      if (shareClose) {
        shareClose.setAttribute('aria-label', tx('Close'));
        shareClose.addEventListener('click', (e) => { e.stopPropagation(); closeShare(); shareBtn.focus(); });
      }
      if (window.OrmaSheetPull) window.OrmaSheetPull(sharePop, closeShare);
      const updateShareLinks = () => {
        const details = shareDetails();
        if (smsLink) smsLink.href = 'sms:?body=' + encodeURIComponent(details.text);
        if (mailLink) mailLink.href = 'mailto:?subject=' + encodeURIComponent(trailDisplayName(t) + ' | ORMA') + '&body=' + encodeURIComponent(details.text);
      };
      shareBtn.addEventListener('click', () => {
        sharePop.hidden = !sharePop.hidden;
        shareBtn.setAttribute('aria-expanded', sharePop.hidden ? 'false' : 'true');
        if (!sharePop.hidden) updateShareLinks();
      });
      document.addEventListener('click', (e) => {
        if (!sharePop.hidden && !sharePop.contains(e.target) && e.target !== shareBtn && !shareBtn.contains(e.target)) {
          closeShare();
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !sharePop.hidden) {
          closeShare();
          shareBtn.focus();
        }
      });
      const copyBtn = $('tdCopyLink');
      if (copyBtn) copyBtn.addEventListener('click', async () => {
        const shareUrl = shareDetails().url;
        try {
          await navigator.clipboard.writeText(shareUrl);
          copyBtn.textContent = '✓ ' + tx('Link copied');
          copyBtn.style.color = '#2f5138';
          setTimeout(() => {
            copyBtn.textContent = tx('Copy link');
            copyBtn.style.color = '';
            closeShare();
          }, 1400);
        } catch (e) {
          window.prompt(tt('trail.copyLink', null, 'Copy this link'), shareUrl);
        }
      });
    }

    const aboutFacts = $('aboutFacts');
    if (false && aboutFacts) {
      const facts = [
        ['paw', 'Comfortable underpaw', easyTerrain ? 'Paved and packed-gravel surfaces' : (t.terrainType || 'Mixed trail')],
        ['water', hasWater ? 'Water at the trailhead' : 'Bring water', hasWater ? 'Fill up before joining the route' : 'No source is listed on this route'],
        ['loop', 'Loop route', Array.isArray(t.path) && t.path.length > 1 && distMeters(t.path[0], t.path[t.path.length-1]) < 200 ? `${t.distance} km, back to the same parking area` : 'Check your return transport'],
        ['mountain', `${Math.max(...(t.elevationProfile || [{ elev: 0 }]).map(p => p.elev))} m altitude`, 'Mountain weather can change quickly'],
      ];
      aboutFacts.innerHTML = facts.map(([icon, title, sub]) => `<div class="about-fact">${svg(icon)}<span><b>${esc(title)}</b><small>${esc(sub)}</small></span></div>`).join('');
      
      // Add loop callout if it's a loop
      const isLoop = Array.isArray(t.path) && t.path.length > 1 && distMeters(t.path[0], t.path[t.path.length-1]) < 200;
      if (isLoop && $('loopCallout')) {
        if ($('loopCallout')) {
        $('loopCallout').innerHTML = `<div class="loop-callout" style="display: flex; gap: 8px; align-items: center; padding: 8px 10px; background: var(--sage-dim); border-radius: 8px; margin-bottom: 16px; border-left: 3px solid var(--success); font-size: 11px;">
          <svg style="width: 14px; height: 14px; flex: none; color: var(--success);" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18 8a7 7 0 1 0 1 7M18 4v4h-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div style="color: var(--ink);"><b style="display: block; line-height: 1.2;">Loop</b><span style="color: var(--ink-soft); font-size: 10px;">${t.distance} km</span></div>
        </div>`;
      }
      }
    }

    const avatar = $('matchDogAvatar');
    const matchTitle = $('personalMatchTitle');
    const matchSummary = $('matchSummary');
    const personalScore = $('personalScore');
    const fallbackPaw = svg('paw');
    if (avatar) avatar.innerHTML = fallbackPaw;
    // The forecast is fetched separately and lands whenever it lands, so the
    // score is painted either with today's conditions or explicitly without
    // them -- never with a stale snapshot dressed up as live. scoringConditions
    // applies the shared thirty-minute expiry.
    // One accessor, so the same dog on the same trail gets the same number
    // wherever it is read. It answers for the trail asked about, so the nearby
    // picks are never handed this trail's weather. See scoring-conditions.js.
    function conditionsForScoring(subject) {
      const shared = window.ORMAScoringConditions;
      return shared ? shared.forTrail(subject || t) : undefined;
    }

    function paintPersonalMatch() {
      if (typeof recommendTrail !== 'function' || !window.DoloPawsAuth || !window.DoloPawsAuth.currentUser) return;
      window.DoloPawsAuth.getDogProfile().then(profile => {
        if (!profile) return;
        const name = profile.name || tx('your dog');
        const recommendation = recommendTrail(
          t,
          typeof effectiveOverrides === 'function' ? effectiveOverrides(profile, null) : profile,
          conditionsForScoring()
        );
        const score = recommendation.score;
        // Reference action card: 96px conic ring on an #e6e0cf track, with
        // "MATCH FOR {NAME}" as the kicker and the breed line underneath.
        if (personalScore) {
          // The ring is the verdict, read as colour. Its own boundaries were
          // 70 and 50, so a score of 72 drew a green ring beside the words
          // "Possible with cautions" -- and colour is what a reader takes in
          // first. Same source as the words now, cut-offs and palette both.
          const ringVerdict = window.OrmaMatchVerdict
            ? window.OrmaMatchVerdict.verdictFor(recommendation)
            : null;
          const ringColor = ringVerdict ? ringVerdict.color : '#e6e0cf';
          personalScore.innerHTML =
            `<div class="td-ring" style="background:conic-gradient(${ringColor} ${Math.round((score / 100) * 360)}deg,#e6e0cf 0);">` +
            `<div class="td-ring-in">${t.curated === false ? '≈' : ''}${score}%</div></div>`;
          personalScore.dataset.scoringVersion = recommendation.scoringVersion;
          personalScore.dataset.recommendationCategory = recommendation.category;
          personalScore.dataset.recommendationConfidence = recommendation.confidence;
          personalScore.hidden = false;
        }
        const label = $('tdMatchLabel');
        if (label) {
          $('tdMatchName').textContent = tx('MATCH FOR {name}', { name: name.toUpperCase() });
          $('tdMatchBreed').textContent = profile.breed || '';
          label.hidden = false;
        }
        if (matchTitle) matchTitle.textContent = tx('Match for {name}', { name });
        if (matchSummary) {
          // The verdict's words, and the line about how well it is known, both
          // come from match-verdict.js. This read from a copy of the table and
          // appended the confidence unconditionally, so an audited route said
          // "Strong option · high confidence" -- the confident case announcing
          // its confidence, which is what evidenceLine exists to stop.
          const verdict = window.OrmaMatchVerdict
            ? window.OrmaMatchVerdict.verdictFor(recommendation)
            : null;
          const qualifier = window.OrmaMatchVerdict
            ? window.OrmaMatchVerdict.evidenceLine({
              confidence: recommendation.confidence ? `${recommendation.confidence} confidence` : '',
            })
            : '';
          matchSummary.textContent = [verdict ? verdict.label : tx('Personal recommendation'),
            verdict && window.OrmaMatchVerdict.usualLine ? window.OrmaMatchVerdict.usualLine(recommendation, window.t) : '', qualifier]
            .filter(Boolean).join(' · ');
          matchSummary.dataset.scoringVersion = recommendation.scoringVersion;
        }
        if (avatar && profile.photo) avatar.innerHTML = `<img src="${esc(profile.photo)}" alt="${esc(name)}">`;
      }).catch(() => {});
    }
    if (window.DoloPawsAuth) paintPersonalMatch();
    else window.addEventListener('dolopaws-auth-ready', paintPersonalMatch, { once: true });
    window.addEventListener('dolopaws-auth-changed', paintPersonalMatch);
    // The forecast usually arrives after the first paint. Without this the card
    // keeps a score calculated before the day was known.
    window.addEventListener('dolopaws-conditions-ready', paintPersonalMatch);
    window.addEventListener('orma-area-warnings-ready', paintPersonalMatch);
    window.addEventListener('orma-route-view-changed', paintPersonalMatch);

    // Trail description inside the white box
    // About this walk (owner's layout B, 9 Dec 2026): a short summary, then
    // a few labelled rows with ORMA print icons, set bare like the dog
    // cautions. A walk written for the layout (data/trail-about.json) shows
    // its summary and rows; any other walk shows its description and its
    // notes as plain text, no boxed "Good to know".
    // Owner's Overview option B (10 Dec 2026): the summary opens the first
    // tab, above the dog lines; Route details keeps the rows.
    const descEl = $('td2OverviewSummary') || $('matchDescription');
    if ($('td2OverviewSummary') && $('matchDescription')) $('matchDescription').hidden = true;
    const aboutRows = $('td2AboutRows');
    const tipsEl = $('td2GoodToKnow');
    if (t.about && (t.about.summary || (t.about.rows || []).length)) {
      if (descEl) { descEl.textContent = cardCopy(trailWords(t.about.summary || '')); descEl.hidden = !descEl.textContent; }
      if (aboutRows && window.ORMAIcons) {
        aboutRows.innerHTML = (t.about.rows || []).map(row => `<li>${window.ORMAIcons.print(row.icon, row.care ? { mark: 'care' } : undefined)}`
          + `<span><b>${esc(trailWords(row.title))}</b> ${esc(trailWords(row.text))}</span></li>`).join('');
        aboutRows.hidden = !aboutRows.children.length;
      }
    } else {
      if (descEl && t.desc) { descEl.textContent = cardCopy(readerWords(t.desc)); descEl.hidden = false; }
      // The notes that used to sit in the "Good to know" box: the summer road
      // booking, parking rules, cows on the pastures (audit finding 1).
      if (tipsEl && t.tips && t.curated !== false) {
        tipsEl.textContent = readerWords(t.tips);
        tipsEl.hidden = false;
      }
    }
    // Most walks with a written summary have nothing else to put here: leave
    // the heading and its box out rather than draw an empty one.
    const notes = [$('matchDescription'), aboutRows, tipsEl];
    const notesBox = tipsEl && tipsEl.parentNode;
    if (notesBox && $('td2OverviewSummary')) {
      const empty = notes.every(el => !el || el.hidden || !el.textContent.trim());
      notesBox.hidden = empty;
      if ($('tpAbout')) $('tpAbout').hidden = empty;
    }
    const whenCard = $('td2WhenCard');
    const whenHtml = whenToGoHtml(t) + whenExtraHtml(t);
    if (whenCard && whenHtml) {
      $('td2WhenBody').innerHTML = whenHtml;
      whenCard.hidden = false;
    }
    
    // In-page tabs: Overview / Dog safety / Reviews & photos.
    const tabsNav = $('trailTabsNav');
    if (tabsNav) {
      const panelIds = ['tabOverview', 'tabSafety', 'tabReviews'];
      const tabNames = {
        tabOverview: 'overview',
        tabSafety: 'safety',
        tabReviews: 'reviews'
      };
      const activateTab = (btn, historyMode) => {
        tabsNav.querySelectorAll('[data-tab]').forEach(b => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panelIds.forEach(id => {
          const panel = $(id);
          if (panel) panel.hidden = id !== btn.dataset.tab;
        });
        if (historyMode && window.history) {
          const url = new URL(window.location.href);
          const tabName = tabNames[btn.dataset.tab];
          if (tabName === 'overview') url.searchParams.delete('tab');
          else if (tabName) url.searchParams.set('tab', tabName);
          const target = url.pathname + url.search + url.hash;
          if (target !== window.location.pathname + window.location.search + window.location.hash) {
            if (historyMode === 'push') window.history.pushState({}, '', target);
            else window.history.replaceState({}, '', target);
          }
        }
      };

      tabsNav.querySelectorAll('[data-tab]').forEach(btn => {
        btn.addEventListener('click', () => activateTab(btn, 'push'));
      });

      const requestedTab = new URLSearchParams(window.location.search).get('tab');
      const requestedPanel = Object.keys(tabNames).find(id => tabNames[id] === requestedTab);
      const initialTab = requestedPanel
        ? tabsNav.querySelector('[data-tab="' + requestedPanel + '"]')
        : tabsNav.querySelector('[data-tab].active') || tabsNav.querySelector('[data-tab]');
      if (initialTab) activateTab(initialTab, false);
      window.addEventListener('popstate', () => {
        const tabName = new URLSearchParams(window.location.search).get('tab') || 'overview';
        const panelId = Object.keys(tabNames).find(id => tabNames[id] === tabName) || 'tabOverview';
        const tab = tabsNav.querySelector('[data-tab="' + panelId + '"]');
        if (tab) activateTab(tab, false);
      });
    }
  })();

  /* ---- Dog safety tab: Good/Caution rows from real trail fields ----
     Painted once from the route, then again when the forecast lands: heat
     and hot ground only matter on a warm day, so the rows follow the weather. */
  (function safetyRows() {
    const box = $('dogSafetyRows');
    if (!box) return;
    const paint = () => paintSafetyRows(box, window.DoloPawsWeatherWindow
      ? window.DoloPawsWeatherWindow.scoringConditions(window.DoloPawsCurrentConditions)
      : null);
    paint();
    window.addEventListener('dolopaws-conditions-ready', paint);
  })();

  function paintSafetyRows(box, conditions) {
    // Declared in here: the list is painted as soon as the script reaches
    // it, before a constant further down the file would exist.
    // A seasonal risk's row title says what to do where two words did not
    // (owner, 14 Dec: "Salted roads, what is this?").
    const DOG_SEASON_ROW_TITLES = { salt: 'Salted roads in winter: rinse paws' };
    // A walk whose own dog lines already name the risk does not say it twice.
    const DOG_SEASON_SAID = { salt: /\bsalt/i, cows: /\b(cows?|cattle|herds?)\b/i, ticks: /\bticks?\b/i, caterpillars: /caterpillar/i, heat: /\b(heat|hot)\b/i };
    const text = `${t.tips || ''} ${t.desc || ''} ${(t.surfaceHazards || []).join(' ')}`.toLowerCase();
    const hasWater = Array.isArray(t.waterSources) && t.waterSources.length > 0;
    const shade = typeof t.shadeCoverage === 'number' ? t.shadeCoverage : null;
    const maxAlt = Math.max(0, ...(t.elevationProfile || []).map(p => Number(p.elev) || 0));
    const rows = [];
    const caution = (title, sub, guideId, items, icon) => rows.push({ title, sub, guideId, items: items || [], icon: icon || null });
    // Owner's Your dog layout A (10 Dec 2026): each fact in one place. A walk
    // with an About card shows its written dog lines here (rule first, then
    // what to act on); they were written from the same route facts as the
    // computed rows, so those are left out. Season and daylight sit in "When
    // to go"; ground and steepness in About, by the route.
    const card = t.about && Array.isArray(t.about.dog) ? t.about.dog : null;
    // Owner's Overview option B (10 Dec 2026): the same lines in walking
    // order, each stretch with a place on the line showing its km, which
    // also shows it on the map (trail-along-the-way.js).
    const along = window.ORMAAlongTheWay;
    // The lead or muzzle rule comes first (owner, 27 Dec 2026), on any walk
    // whose written lines do not already give it (data/trail-lead-lines.json).
    if (t.leadRule) rows.push({ title: tx(t.leadRule.title), sub: tx(t.leadRule.text), guideId: null, items: [], icon: 'lead', plain: true });
    if (card) {
      const GUIDE = { livestock: 'livestock', water: 'water', heat: 'heat', shade: 'heat', drops: 'exposure', paws: 'paws', steepness: 'steepness' };
      const ordered = along ? along.lines(t, card, { words: trailWords, num }) : card.map(row => ({ ...row, title: trailWords(row.title), text: trailWords(row.text) }));
      ordered.forEach(row => rows.push({
        title: row.title, sub: row.text, guideId: GUIDE[row.icon] || null, items: [], icon: row.icon, plain: !row.care,
        ranges: row.ranges || null, kind: row.kind || null,
      }));
    }
    // An assessment may name its own guide, or none (`guide: null`) when no
    // guide fits, such as cold advice on a page whose guide is about heat.
    // Each row carries an ORMA icon for its topic (3 Dec trail page), in
    // place of the word "Caution" repeated down the card.
    const addAssessment = (item, guideId, icon) => {
      if (!item || item.ok) return;
      const guide = item.guide === undefined ? guideId : item.guide;
      // Heat advice with no guide is the cold-day row.
      caution(item.title, item.detail, guide, item.items, icon === 'heat' && guide === null ? 'snow' : icon);
    };

    if (!card) {
    addAssessment(trust ? trust.exposureAssessment(t) : (t.exposure
      ? { ok: false, title: tx('Exposure'), detail: tx('Narrow ledges or unprotected drop-offs occur on parts of the route.') }
      : null), 'exposure', 'drops');
    addAssessment(trust ? trust.livestockAssessment(t, text) : null, 'livestock', 'livestock');
    addAssessment(trust ? trust.surfaceAssessment(t) : (Number(t.terrainRank) !== 0
      ? { ok: false, title: tx('Surface hazards'), detail: tx('{surface}. Check pads at breaks; consider booties for tender paws.', { surface: trailWords(t.terrainType) || tx('Gravel and mixed rock') }) }
      : null), 'paws', 'rough-ground');
    addAssessment(trust ? trust.trafficAssessment(t) : null, null, 'lead');
    addAssessment(trust && trust.alongTheWayAssessment ? trust.alongTheWayAssessment(t) : null, null, 'paws');
    addAssessment(trust ? trust.heatAssessment(t, conditions) : null, 'heat', 'heat');
    addAssessment(trust ? trust.waterAssessment(t) : (hasWater
      ? { ok: true, title: tx('Water'), detail: tx('A water source is mapped on this route. Bring a bowl.') }
      : { ok: false, title: tx('Water'), detail: tx('No water source is mapped. Carry enough for the dog.') }), 'water', 'water');
    } else {
      // Heat follows today's forecast, which the written lines cannot know.
      addAssessment(trust ? trust.heatAssessment(t, conditions) : null, 'heat', 'heat');
    }
    // Season, high ground and short days are in "When to go" (whenExtraHtml).
    // Seasonal risks to dogs that apply this month (data/dog-seasons.json),
    // each with the months and where they come from. They used to be tags
    // under the title; since 15 Dec (owner) they are rows here, on every
    // walk, unless one of the walk's written lines already says it.
    const seasonWords = window.DoloPawsTrailSeasonWords;
    const month = new Date().getMonth() + 1;
    if (seasonWords && t.season && (t.season.dogSeasons || []).length) {
      const now = seasonWords.dogSeasonsNow(t.season, month).map(risk => risk.kind);
      const TOPIC = { cows: 'livestock', heat: 'heat', salt: 'paws' };
      const written = (card || []).map(row => `${row.title} ${row.text}`).join(' ');
      for (const risk of seasonWords.describe(t.season, n => (isItalian() ? Number(n) : Number(n).toLocaleString())).dogSeasons) {
        if (!now.includes(risk.kind) || (DOG_SEASON_SAID[risk.kind] && DOG_SEASON_SAID[risk.kind].test(written))) continue;
        caution(tx(DOG_SEASON_ROW_TITLES[risk.kind] || seasonWords.DOG_SEASON_TAGS[risk.kind]), risk.line, TOPIC[risk.kind] || null, null, TOPIC[risk.kind] || 'paws');
      }
    }
    if (!rows.length) {
      box.innerHTML = '<p class="safety-clear">' + tx('No additional route cautions are highlighted. Continue to check live weather and local signs.') + '</p>';
      return;
    }
    // One short paragraph per card: the advice, then the walk's own notes as
    // sentences. No bullet lists, so every card reads the same way.
    const sentence = text => {
      const clean = String(text || '').trim();
      if (!clean) return '';
      const capital = clean.charAt(0).toUpperCase() + clean.slice(1);
      return /[.!?]$/.test(capital) ? capital : capital + '.';
    };
    const rowText = r => [r.sub, ...r.items].map(sentence).filter(Boolean).join(' ');
    // The topic's icon with the amber caution mark; a plain clock for the
    // rows about daylight, which have no drawing of their own. Without the
    // icon file the word "Caution" shows as before.
    const rowIcon = r => {
      const icons = window.ORMAIcons;
      if (!icons) return '';
      if (!r.icon) return `<span class="pill-ring">${icons.line('time')}</span>`;
      return icons.print(r.icon, r.plain ? undefined : { mark: 'care' });
    };
    // One line per note (owner's compact layout A, 15 Dec 2026): icon, title
    // and text run on, the km tag sits at the right.
    const rowMarkup = r => `
      <div class="safety-row ${r.plain ? 'is-note' : 'is-caution'}"${r.guideId ? ` data-guide-id="${esc(r.guideId)}"` : ''}>
        <span class="pill${window.ORMAIcons ? ' pill--icon' : ''}">${rowIcon(r)}<span class="pill-word">${r.plain ? '' : tx('Caution')}</span></span>
        <span class="safety-row-copy"><b>${esc(r.title)}</b> <small>${esc(rowText(r))}</small></span>${r.ranges && along ? `<button type="button" class="tp-km" data-stretch="${esc(r.kind || '')}" data-ranges="${esc(JSON.stringify(r.ranges))}" aria-label="${esc(tx('Show on the map'))}: km ${esc(along.kmWords(r.ranges, num))}">km ${esc(along.kmShort(r.ranges, num))}</button>` : ''}
      </div>`;
    box.innerHTML = rows.map(rowMarkup).join('');
    // With a km on any line the card reads as the walk, start to end.
    const placed = rows.some(r => r.ranges);
    if ($('td2SafetyKickDog')) $('td2SafetyKickDog').hidden = placed;
    if ($('td2SafetyKickAlong')) $('td2SafetyKickAlong').hidden = !placed;
    // A repaint drops the guide links trail-recommendation.js added; it adds
    // them again on the same event, and only to rows that lack one.
  }

  /* ---- Your walk, step by step: the start, the signs to look for and the
     turns, in walking order, in one card (owner's layout B, 9 Dec 2026).
     It replaced the separate "Where to start" and "How to follow this
     route" cards, which a reader had to match up with each other. ----- */
  (function walkSteps() {
    const card = $('td2ParkingCard'), list = $('td2ParkingGrid'), maps = $('td2MapsLink');
    const lineIcon = name => (window.ORMAIcons && typeof window.ORMAIcons.line === 'function' ? window.ORMAIcons.line(name) : '');
    if (!card || !list) return;
    const sp = t.startPoint || {};
    const lat = typeof sp.lat === 'number' ? sp.lat : t.lat;
    const lng = typeof sp.lng === 'number' ? sp.lng : t.lng;
    const routeRefsApi = window.DoloPawsTrailRouteRefs;
    const routeRefs = routeRefsApi ? routeRefsApi.forTrail(t) : [];
    const startLabel = cardCopy(trailWords(sp.label) || t.valley || t.area || tx('the marked trailhead'))
      // `Start here, Lift station Vinouve` -- the comma is part of the prefix.
      .replace(/^Start here\s*[,.:;—–-]*\s*/i, '')
      // The label may already be Italian (trailWords above).
      .replace(/^(?:Parti da qui|Partenza qui)\s*[,.:;—–-]*\s*/i, '');
    const routeSequence = routeRefs.join(' → ');
    const hasSectionOnlyRefs = Array.isArray(t.routeRefSegments) && t.routeRefSegments.length > 0;
    const routeSwitches = routeRefsApi ? routeRefsApi.switchesForTrail(t) : [];
    const guidance = t.routeNumberGuidance && typeof t.routeNumberGuidance === 'object'
      ? t.routeNumberGuidance
      : null;
    const sources = window.DoloPawsRouteGuidanceSources;
    // A walk with no numbers, turn by turn: each step links quietly to the
    // source it rests on (4 Dec).
    const guidanceSteps = guidance && sources ? sources.landmarkSteps(guidance) : null;
    // Each value ends with where it came from; the card says that once. A
    // line shown in Italian keeps its source inside the sentence.
    const splitOrItalian = lines => {
      const italian = lines.map(([label, text]) => [label, trailWords(text)]);
      return italian.some((line, index) => line[1] !== lines[index][1])
        ? { lines: italian }
        : window.DoloPawsRouteGuidanceSources.splitSources(lines);
    };
    const guidanceLines = guidance && sources
      ? splitOrItalian([
        ['Start', guidance.start],
        ['Status', guidance.status],
        ['Route', guidance.sequence],
        ['Turns', guidance.switches],
      ].filter(([, text]) => String(text || '').trim())).lines
      : [];
    const guidanceLine = label => (guidanceLines.find(line => line[0] === label) || [])[1] || '';
    const auditDirections = routeRefsApi ? routeRefsApi.writtenDirections(t) : { written: false };
    // "No number: follow the …" -- the card says what to follow; the absence
    // of a number is what the "Look for" line already shows.
    const withoutNoNumber = text => String(text || '')
      .replace(/^No (?:route |path |trail )?numbers?\s*[:,.]\s*/i, '')
      .replace(/^Nessun numero(?: di (?:sentiero|percorso))?\s*[:,.]\s*/i, '')
      .replace(/^./, first => first.toUpperCase());

    // The turns, from the most specific record the walk has.
    let steps = [];
    if (Array.isArray(t.walkSteps) && t.walkSteps.length) {
      // Written short steps. Named signs are part of the step's sentence
      // where they begin (owner's option A, 9 Dec): no chip.
      steps = t.walkSteps.map(step => esc(trailWords(typeof step === 'string' ? step : step.text)));
    } else if (guidanceSteps) {
      steps = guidanceSteps.steps.map(step => esc(trailWords(step.text)));
    } else if (guidance) {
      steps = [guidanceLine('Route'), guidanceLine('Turns')].filter(Boolean).map(esc);
    } else if (routeSwitches.length) {
      steps = [
        tx('Begin the hike on trail <b>{trail}</b>.', { trail: esc(routeSwitches[0].from) }),
        ...routeSwitches.map(item => {
          const atKm = item.km == null ? tx('At the junction') : tx('At approximately km {km}', { km: esc(item.km.toFixed(1).replace(/\.0$/, '')) });
          const nearby = (Array.isArray(t.rifugi) ? t.rifugi : []).find(place =>
            Number.isFinite(Number(place && place.km)) && item.km != null && Math.abs(Number(place.km) - item.km) <= 0.15);
          const switchVars = { at: atKm, from: esc(item.from), to: esc(item.to) };
          return nearby
            ? tx('{at}, near {place}, switch from trail <b>{from}</b> to trail <b>{to}</b>.', { ...switchVars, place: esc(nearby.name) })
            : tx('{at}, switch from trail <b>{from}</b> to trail <b>{to}</b>.', switchVars);
        }),
        tx('Stay on trail <b>{trail}</b> for the final section to the route finish.', { trail: esc(routeSwitches[routeSwitches.length - 1].to) }),
      ];
    } else if (routeRefs.length) {
      steps = [hasSectionOnlyRefs
        ? (routeRefs.length === 1
          ? tx('Trail {refs} is marked only on the verified section shown on the map. Follow the ORMA line on the map for the full route and confirm destination names at junctions.', { refs: esc(routeSequence) })
          : tx('Trails {refs} are marked only on the verified sections shown on the map. Follow the ORMA line on the map for the full route and confirm destination names at junctions.', { refs: esc(routeSequence) }))
        : routeRefs.length === 1
          ? tx('Follow trail <b>{trail}</b> for the whole walk. No change to another numbered trail is recorded in the current route source; confirm destination names at junctions.', { trail: esc(routeRefs[0]) })
          : tx('This hike uses trails {refs}, but the exact numbered switch points are still awaiting verification. Follow the ORMA line on the map and local destination signs; do not rely on the number sequence alone.', { refs: esc(routeSequence) })];
    } else if (auditDirections.written) {
      // Never the description: "About this walk" prints it just above.
      steps = [esc(withoutNoNumber(trailWords(auditDirections.text)))];
    }

    // What to look for on the ground: the trail numbers, the walk's own
    // sign or landmark, or -- when neither is recorded and the steps name no
    // signs themselves -- a plain note that they are not recorded yet.
    const stepText = steps.join(' ');
    const SIGN_WORDS = /waymark|signpost|\bsigns?\b|marked|marking|blaze|segnavia|segnaletica|cartell|segnal|balis|indicazion/i;
    let look = '';
    if (routeRefs.length) {
      look = `<div class="tp-look"><span class="tp-look-k">${tx('Look for')}</span><span class="td2-route-ref-list" aria-label="${tx('Trail numbers in order')}">${routeRefs.map((ref, index) =>
        `${index ? '<span class="td2-route-ref-arrow" aria-hidden="true">→</span>' : ''}<span class="td2-route-ref">${esc(ref)}</span>`).join('')}</span></div>`;
    } else if (t.signs && t.signs.text) {
      // Drawn as it looks only once confirmed; else plain words, no chip.
      const style = t.signs.confirmed ? esc(t.signs.kind) : 'plain';
      look = `<div class="tp-look"><span class="tp-look-k">${tx('Look for')}</span><span class="tp-sign tp-sign--${style}">${esc(trailWords(t.signs.text))}</span></div>`;
    } else if (!SIGN_WORDS.test(stepText)) {
      // The gap asks to be filled (owner's option B, 9 Dec): a walker who has
      // seen the signs can send a photo of them.
      look = `<div class="tp-signs-gap"><p>${tx('We haven’t recorded the signs on this walk yet. Follow the line on the map.')}</p>`
        + `<button type="button" class="tp-signs-ask" data-fix-topic="signs">${lineIcon('camera')}${esc(tx('Seen them? Send a photo'))}</button></div>`;
    }

    // Step one: where to begin. The walk's own place when written for this
    // card; else the guidance's start sentence, written for a walker; else
    // the start label, its first part as the place.
    const labelParts = startLabel.split(/;\s+/);
    const guidanceStart = guidanceLine('Start');
    const useGuidanceStart = !t.startDetails && guidanceStart
      && !(guidanceSteps && sources.startRepeatsFirstStep(guidance.start, guidanceSteps));
    // "by the former Albergo Cristallo" reads "Start at by the …": a label that
    // opens with its own preposition is printed after "Start:" instead.
    const italianStart = window.DoloPawsI18n && window.DoloPawsI18n.lang === 'it' && window.ORMAItalianStart;
    const placeHeading = place => (/^(?:by|at|on|in|from|near|beside|behind|opposite|above|below|presso|vicino|accanto|davanti|dietro|di fronte|sopra|sotto|da|dal|dalla|al|alla|sul|sulla)\b/i.test(place)
      ? tx('Start: {place}', { place: place.replace(/^./, first => first.toUpperCase()) })
      : italianStart ? italianStart.heading(place) : tx('Start at {place}', { place }));
    const heading = t.startDetails && t.startDetails.place
      ? placeHeading(cardCopy(trailWords(t.startDetails.place)))
      : useGuidanceStart ? tx('Start') : placeHeading(labelParts[0]);
    const startLines = t.startDetails
      ? (t.startDetails.lines || []).map(line => `<p class="tp-start-line"><b>${esc(trailWords(line.label))}</b> ${esc(trailWords(line.text))}</p>`)
      : useGuidanceStart
        ? [`<p class="tp-start-line">${esc(guidanceStart)}</p>`]
        : labelParts.slice(1).map(part => `<p class="tp-start-line">${esc(part)}</p>`);
    // The walk-in, when the owner asked for it to be named here
    // (data/start-access-paths.json, overCap): how far and how far up.
    const access = t.accessPath;
    if (access && access.startLine && Number.isFinite(access.lengthM) && Number.isFinite(access.climbM)) {
      startLines.push(`<p class="tp-start-line">${esc(tx('From the start it’s about {distance} on foot and {climb} m up to the walk. This is not included in the walk’s figures.', {
        distance: access.lengthM >= 1000 ? `${num(Math.round(access.lengthM / 100) / 10)} km` : `${Math.round(access.lengthM / 10) * 10} m`,
        climb: Math.round(access.climbM / 10) * 10,
      }))}</p>`);
    }
    const hasStartPoint = typeof lat === 'number' && typeof lng === 'number';
    if (!hasStartPoint) startLines.push(`<p class="tp-start-line">${tx('Trailhead directions are not yet available for this route.')}</p>`);
    // The walk's own line, small, with the start marked: where step one is
    // on the loop, before the reader opens the map.
    const outline = (() => {
      const line = (Array.isArray(t.path) ? t.path : []).filter(point => Array.isArray(point) && Number.isFinite(point[0]) && Number.isFinite(point[1]));
      if (line.length < 2 || !hasStartPoint) return '';
      const W = 132, H = 96, pad = 12;
      const k = Math.cos(line[0][0] * Math.PI / 180);
      const lats = line.map(point => point[0]).concat(lat), lngs = line.map(point => point[1]).concat(lng);
      const x0 = Math.min(...lngs), x1 = Math.max(...lngs), y0 = Math.min(...lats), y1 = Math.max(...lats);
      const scale = Math.min((W - 2 * pad) / Math.max((x1 - x0) * k, 1e-9), (H - 2 * pad) / Math.max(y1 - y0, 1e-9));
      const ox = pad + ((W - 2 * pad) - (x1 - x0) * k * scale) / 2, oy = pad + ((H - 2 * pad) - (y1 - y0) * scale) / 2;
      const X = v => (ox + (v - x0) * k * scale).toFixed(1), Y = v => (oy + (y1 - v) * scale).toFixed(1);
      const step = Math.max(1, Math.floor(line.length / 160));
      const d = line.filter((point, index) => index % step === 0 || index === line.length - 1)
        .map((point, index) => `${index ? 'L' : 'M'}${X(point[1])} ${Y(point[0])}`).join('');
      return `<svg class="tp-start-outline" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="#C0563A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(lng)}" cy="${Y(lat)}" r="6.5" fill="#fff" stroke="#2E4034" stroke-width="2"/></svg>`;
    })();

    list.innerHTML = `<li class="tp-step tp-step--start"><p class="tp-step-k">${esc(heading)}</p>`
      + `<div class="tp-start">${outline}<div class="tp-start-copy">${startLines.join('')}<span class="tp-start-maps"></span></div></div></li>`
      + (look ? `<li class="tp-step tp-step--look">${look}</li>` : '')
      + steps.map(step => `<li class="tp-step">${step}</li>`).join('');
    const guidanceStatus = guidanceLine('Status');
    if (guidanceStatus && !guidanceSteps) list.insertAdjacentHTML('beforeend', `<li class="tp-step tp-step--note">${esc(guidanceStatus)}</li>`);
    // The directions button sits inside step one, under the place it leads to.
    const slot = list.querySelector('.tp-start-maps');
    if (maps && slot) slot.appendChild(maps);
    const status = $('td2MapsStatus');
    if (status && slot) slot.appendChild(status);
    if (maps) maps.hidden = !hasStartPoint;
    if (hasStartPoint) wireTrailheadDirections(maps, status);
    // "Something not right? Tell us": a private correction to this card or
    // the walk's page (trail-corrections.js), checked before anything changes.
    let fix = card.querySelector('.tp-fix');
    if (!fix) {
      fix = document.createElement('p');
      fix.className = 'tp-fix';
      list.insertAdjacentElement('afterend', fix);
    }
    fix.innerHTML = `${lineIcon('edit')}<span>${esc(tx('Something not right?'))} <button type="button" data-fix-topic="">${esc(tx('Tell us'))}</button></span>`;
    if (!card.dataset.fixWired) {
      card.dataset.fixWired = '1';
      card.addEventListener('click', event => {
        const button = event.target.closest('[data-fix-topic]');
        if (!button || !window.OrmaTrailCorrections) return;
        const topic = button.dataset.fixTopic;
        window.OrmaTrailCorrections.open({ trail:t, topic, photoFirst:topic === 'signs', returnFocus:button });
      });
    }
    card.hidden = false;
  })();

  /* ---- Sticky sidebar: today's conditions + walking forecast --------
     Reference markup, real Open-Meteo data at the trailhead. ---------- */
  (function sidebar() {
    const sp = t.startPoint || {};
    const lat = typeof sp.lat === 'number' ? sp.lat : t.lat;
    const lng = typeof sp.lng === 'number' ? sp.lng : t.lng;
    const condCard = $('tdConditions'), fcCard = $('sideForecast'), fcDays = $('tdForecastDays');
    const publishWeather = detail => {
      window.DoloPawsWeatherSnapshot = detail;
      window.dispatchEvent(new CustomEvent('dolopaws-weather-ready', { detail }));
    };
    if (typeof lat !== 'number') {
      publishWeather({ status: 'unavailable', capturedAt: Date.now() });
      return;
    }

    const valleyEl = $('sideFcValley');
    if (valleyEl) valleyEl.textContent = (t.valley || t.area) ? '· ' + (t.valley || t.area) : '';

    const WMO = (c) => c === 0 ? 'Clear' : c <= 2 ? 'Mostly clear' : c === 3 ? 'Overcast'
      : c <= 48 ? 'Fog' : c <= 57 ? 'Drizzle' : c <= 67 ? 'Rain' : c <= 77 ? 'Snow'
      : c <= 82 ? 'Showers' : c <= 86 ? 'Snow showers' : 'Thunderstorms';

    // Prototype weather glyphs: a sun for clear/mostly-clear, a cloud otherwise.
    const SUN = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#E8A93A" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="#F7C96B" stroke="none"></circle><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19"></path></svg>';
    const CLOUD = '<svg width="18" height="16" viewBox="0 0 24 24" fill="#B7C6C9"><path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 6.5 9 4 4 0 0 0 7 18z"></path></svg>';
    const iconFor = (code) => code <= 2 ? SUN : CLOUD;
    // Paw-safety badge from the day's high (same thresholds as the score's heat rules).
    // Cold counts too: a day that never climbs above 0°C means ice and snow that
    // ball up between the toes, and -10°C or colder can crack pads.
    const dayBadge = (hi) => hi >= 22 ? { t: 'Heat', label: tx('Heat'), bg: '#F5E4C6', fg: '#8A5A16' }
      : hi <= -10 ? { t: 'Freezing', label: tx('Freezing'), bg: '#F3D9D2', fg: '#9C3A25' }
      : hi <= 0 ? { t: 'Cold', label: tx('Cold'), bg: '#F5E4C6', fg: '#8A5A16' }
      : { t: 'Good', label: tx('Good'), bg: '#E4EADF', fg: '#2C5C34' };

    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&hourly=temperature_2m,apparent_temperature,weather_code,snowfall,snow_depth,wind_gusts_10m&forecast_days=6&timezone=auto`)
      .then(r => r.json())
      .then(d => {
        if (!d || !d.daily) {
          publishWeather({ status: 'unavailable', capturedAt: Date.now() });
          return;
        }
        publishWeather({
          status: 'ready',
          capturedAt: Date.now(),
          temperatureC: d.current && d.current.temperature_2m,
          trailId: t.id,
        });
        // ---- Today's conditions card ----
        if (d.current) {
          const cur = Math.round(d.current.temperature_2m);
          const tempEl = $('tdCondTemp');
          if (tempEl) tempEl.textContent = cur + '°C';
          // Hot ground at the top, frozen ground at the bottom: Good only in between.
          const paw = cur >= 28 ? { t: tx('Caution'), bg: '#F3D9D2', fg: '#9C3A25' }
            : cur >= 22 ? { t: tx('Warm'), bg: '#F5E4C6', fg: '#8A5A16' }
            : cur <= -10 ? { t: tx('Freezing'), bg: '#F3D9D2', fg: '#9C3A25' }
            : cur <= 0 ? { t: tx('Cold'), bg: '#F5E4C6', fg: '#8A5A16' }
            : { t: tx('Good'), bg: '#E4EADF', fg: '#2C5C34' };
          const pawEl = $('tdCondPaw');
          if (pawEl) { pawEl.textContent = paw.t; pawEl.style.background = paw.bg; pawEl.style.color = paw.fg; }
          // The day the reader chose on the homepage, carried in the address.
          // Six days of hourly data are already in hand, so answering for
          // Saturday costs no extra request -- only the decision to use it.
          const planned = window.ORMAPlannedWalkDate || '';
          // The walking time of the version the reader is looking at: a
          // one-way walk seen there and back takes longer (route-return.js).
          // An out-and-back walk seen one way has no published time, so the
          // window keeps the round trip's rather than guessing a shorter one.
          const windowFor = () => {
            const routeReturn = window.ORMARouteReturn;
            const shown = routeReturn && routeReturn.forView ? routeReturn.forView(t) : t;
            return window.DoloPawsWeatherWindow
              ? window.DoloPawsWeatherWindow.recommendation({
                currentTime:d.current.time,
                durationHours:shown.hours || t.hours,
                dailyDates:d.daily.time,
                sunrises:d.daily.sunrise,
                sunsets:d.daily.sunset,
                hourlyTimes:d.hourly && d.hourly.time,
                hourlyTemps:d.hourly && d.hourly.temperature_2m,
                hourlyCodes:d.hourly && d.hourly.weather_code,
                preferredDate:planned,
              })
              : null;
          };
          const win = windowFor();
          // Today's heat, in the vocabulary the recommendation engine reads.
          // Until now nothing supplied currentConditions, so the score never
          // reflected the day it was being read on.
          if (window.DoloPawsWeatherWindow) {
            // For a future day the reference point is that day's forecast, not
            // the temperature outside right now -- otherwise the score answers
            // a different question from the start time beside it.
            const plannedHours = planned
              ? (d.hourly && d.hourly.time || []).map((time, index) => ({
                time, temp:Number(d.hourly.temperature_2m[index]),
              })).filter(point => String(point.time).startsWith(`${planned}T`) && Number.isFinite(point.temp))
              : [];
            const reference = plannedHours.length
              ? (plannedHours.find(point => String(point.time).slice(11, 16) === '09:00') || plannedHours[0])
              : null;
            // The walk's own hours and height, as every other page scores it.
            const walk = {
              durationHours:t.hours,
              daily:d.daily,
              altitudeDeltaC:window.DoloPawsWeatherWindow.altitudeDelta(t, d.elevation),
            };
            const conditions = window.DoloPawsWeatherWindow.currentConditions(reference ? {
              ...walk,
              future:planned !== String(d.current.time).slice(0, 10),
              currentTime:reference.time,
              temperatureC:reference.temp,
              hourlyTimes:plannedHours.map(point => point.time),
              hourlyTemps:plannedHours.map(point => point.temp),
              hourly:d.hourly,
              elevationM:d.elevation,
            } : {
              ...walk,
              currentTime:d.current.time,
              temperatureC:d.current.temperature_2m,
              hourlyTimes:d.hourly && d.hourly.time,
              hourlyTemps:d.hourly && d.hourly.temperature_2m,
              hourly:d.hourly,
              elevationM:d.elevation,
            });
            window.DoloPawsCurrentConditions = conditions;
            // Say which trail this forecast was fetched for, so nothing hands
            // it to a different one.
            if (window.ORMAScoringConditions) window.ORMAScoringConditions.declareForTrail(t.id, conditions);
            window.dispatchEvent(new CustomEvent('dolopaws-conditions-ready', { detail:conditions }));
          }

          const winEl = $('sideCondWindow');
          const paintWindow = result => {
            if (winEl) winEl.innerHTML = window.DoloPawsWeatherWindow
              ? window.DoloPawsWeatherWindow.markup(result)
              : tx('No route-length daylight recommendation is available. Check the official forecast and plan to finish well before dusk.');
          };
          paintWindow(win);
          // The start and finish times follow the One way / There and back switch.
          window.addEventListener('orma-route-view-changed', event => {
            if (event.detail && event.detail.id && event.detail.id !== String(t.id)) return;
            paintWindow(windowFor());
          });
        }
        const hasWater = Array.isArray(t.waterSources) && t.waterSources.length > 0;
        const waterEl = $('tdCondWater');
        if (waterEl) { waterEl.textContent = hasWater ? tx('On route') : tx('Carry own'); waterEl.style.color = hasWater ? '#BDEBD9' : '#FFE6A6'; }
        if (condCard) condCard.hidden = false;

        // ---- 6-day forecast card ----
        if (fcDays) {
          let heatDay = null;
          let coldDay = null;
          fcDays.innerHTML = d.daily.time.map((iso, i) => {
            const label = i === 0 ? tx('Today') : new Date(iso).toLocaleDateString((typeof ormaDateLocale === 'function' ? ormaDateLocale() : 'en-GB'), { weekday: 'short' });
            const hi = Math.round(d.daily.temperature_2m_max[i]);
            const lo = Math.round(d.daily.temperature_2m_min[i]);
            const b = dayBadge(hi);
            if (b.t === 'Heat' && !heatDay) heatDay = i === 0 ? tx('Today') : new Date(iso).toLocaleDateString((typeof ormaDateLocale === 'function' ? ormaDateLocale() : 'en-GB'), { weekday: 'long' });
            if ((b.t === 'Cold' || b.t === 'Freezing') && !coldDay) coldDay = i === 0 ? tx('Today') : new Date(iso).toLocaleDateString((typeof ormaDateLocale === 'function' ? ormaDateLocale() : 'en-GB'), { weekday: 'long' });
            return `<div class="td2-fcday${i ? ' brd' : ''}">`
              + `<span class="d${i ? '' : ' now'}">${label}</span>`
              + `<span class="ic">${iconFor(d.daily.weathercode[i])}</span>`
              + `<span class="tp"><b class="num">${hi}°</b> <span class="lo">${lo}°</span></span>`
              + `<span class="bd"><span class="td2-badge" style="background:${b.bg};color:${b.fg};">${b.label}</span></span>`
              + `</div>`;
          }).join('');
          const noteEl = $('tdForecastNote');
          if (noteEl && heatDay) {
            noteEl.innerHTML = tx('{day} is warm. Walk early and carry extra water.', { day: `<b style="color:#8A5A16">${heatDay}</b>` });
            noteEl.hidden = false;
          } else if (noteEl && coldDay) {
            const coldGuide = (isItalian() ? '/it/guides/' : '/guides/') + 'winter-walks-with-your-dog.html#how-cold';
            noteEl.innerHTML = tx('{day} stays below freezing. Check for ice between the toes and dry the paws after.', { day: `<b style="color:#8A5A16">${coldDay}</b>` })
              + ` <a href="${coldGuide}" style="color:inherit;font-weight:600;">${tx('Is it too cold for your dog?')} →</a>`;
            noteEl.hidden = false;
          }
        }
        if (fcCard) fcCard.hidden = false;
      })
      .catch(() => publishWeather({ status: 'unavailable', capturedAt: Date.now() }));
  })();
})();

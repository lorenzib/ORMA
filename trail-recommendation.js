(function(){
  'use strict';

  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
      '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
    })[char]);
  }

  function tr(key, fallback, vars){
    if(typeof window.t === 'function'){
      const value = window.t(key, vars);
      if(value && value !== key) return value;
    }
    let output = fallback;
    for(const name of Object.keys(vars || {})){
      output = output.split(`{${name}}`).join(vars[name]);
    }
    return output;
  }

  function list(items, emptyText){
    if(!items.length) return `<p class="recommendation-empty">${esc(emptyText)}</p>`;
    return `<ul>${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
  }

  // P0-1 still holds: every factor behind the score is listed, under the
  // points link. What shows is short: the reasons that lower the score, one
  // line each, then what fits as a row of chips. The long "not checked yet"
  // list is gone; the unknowns an owner acts on (dog rules) are reasons.
  function dogIcon(){
    const icons = typeof window !== 'undefined' ? window.ORMAIcons : null;
    return icons && typeof icons.print === 'function' ? icons.print('dog') : '';
  }

  function breakdown(view, tr){
    // Which ORMA icon a reason line gets, from its own words, with the mark
    // for its weight: amber for a caution, red for what stops the walk.
    const REASON_ICONS = [
      ['lead', /\b(lead|road|street|traffic|vehicle|car park|cars|strada|strade|traffico|guinzaglio|veicoli)\b/i],
      ['drops', /\b(drop|drops|ledge|exposed|exposure|edge|cliff|strapiomb|esposto|esposta|salto|dirup)/i],
      ['livestock', /\b(cow|cows|cattle|livestock|sheep|goats|pasture|mucche|bestiame|pascol|pecore)/i],
      ['water', /\b(water|fountain|stream|acqua|fontan|torrente)/i],
      ['heat', /\b(heat|hot|sun-exposed|caldo|calore)/i],
      ['snow', /\b(snow|ice|icy|cold|neve|ghiaccio|freddo)/i],
      ['altitude', /\b(altitude|high ground|quota)/i],
      ['dog-rules', /\b(rule|rules|ban|banned|muzzle|not allowed|divieto|museruola|regolament)/i],
      ['steepness', /\b(steep|climb|descent|gradient|ripid|salita|discesa|pendenz)/i],
      ['rough-ground', /\b(root|roots|rock|rocky|scree|stones|gravel|ground|underfoot|path|steps|radici|rocci|sassi|ghiaia|terreno|sentiero|gradini)/i],
    ];
    function reasonIcon(text, tone){
      const icons = typeof window !== 'undefined' ? window.ORMAIcons : null;
      if(!icons || typeof icons.print !== 'function') return '';
      const hit = REASON_ICONS.find(entry => entry[1].test(text));
      const mark = tone === 'stop' ? 'stop' : (tone === 'cost' ? 'care' : null);
      return icons.print(hit ? hit[0] : 'paws', mark ? { mark } : {});
    }
    // The score as one sum (owner, 14 Dec 2026): every walk starts at 100,
    // one line per factor that costs points with its own reason and the
    // points, one line naming the factors that cost nothing, and the total,
    // which is the score on the card. The engine records every point it
    // takes (and what its floor gives back), so the lines always add up.
    // Cautions that cost nothing sit apart under "Good to know".
    const rows = view.factorRows || [];
    if(!view.breakdown.length && !rows.length) return '';
    const hasScore = Number.isFinite(view.score);
    const title = !hasScore
      ? tr('recommendation.breakdown.titleNoScore', 'Why this score for {name}', { name:view.breakdownFor })
      : tr('recommendation.breakdown.title', 'Why {score}% for {name}', { score:view.score, name:view.breakdownFor });
    // A reason that names several things ("icy patches; a road stretch") is
    // one line each.
    const linesOf = text => String(text || '').split(/;\s+/)
      .map(line => line.trim()).filter(Boolean)
      .map(line => line.charAt(0).toUpperCase() + line.slice(1));
    const minus = points => `−${Math.abs(points)}`;
    const sumRow = (cls, name, detail, points) =>
      `<li class="${cls}"><span class="recommendation-sum-name"><b>${name}</b>${detail}</span>` +
        `<span class="recommendation-sum-points">${points}</span></li>`;
    const counted = rows.filter(row => row.tone === 'cost' || row.tone === 'stop');
    const free = rows.filter(row => row.tone === 'ok');
    const notes = rows.filter(row => row.tone === 'note');
    const costRows = counted.map(row => {
      const lines = linesOf(row.detail);
      const reason = lines.length > 1
        ? `<ul>${lines.map(line => `<li>${esc(line)}</li>`).join('')}</ul>`
        : (lines.length ? `<small>${esc(lines[0])}</small>` : '');
      // Several recorded cautions are one factor: 4 points each, 10 at most,
      // so no single one of them "is" the deduction.
      const together = row.count > 1 && lines.length > 1
        ? `<small class="recommendation-sum-together">${esc(tr('recommendation.breakdown.together', 'These {count} count together.', { count:row.count }))}</small>`
        : '';
      const points = row.tone === 'stop' && !(row.impact < 0)
        ? esc(tr('recommendation.breakdown.stop', 'Stop'))
        : esc(minus(row.impact));
      return sumRow(`is-${esc(row.tone)}`, esc(row.topic), reason + together, points);
    }).join('');
    const freeTopics = free.map(row => row.topic).filter((topic, index, all) => topic && all.indexOf(topic) === index);
    const freeRow = freeTopics.length
      ? sumRow('is-free', esc(tr('recommendation.breakdown.free', 'No points lost')), `<small>${esc(freeTopics.join(' · '))}</small>`, '0')
      : '';
    const floorRow = view.floorPoints > 0
      ? sumRow('is-floor', esc(tr('recommendation.breakdown.floor', 'Lowest score a walk can get')),
        view.breakdownNote ? `<small>${esc(view.breakdownNote)}</small>` : '', `+${esc(view.floorPoints)}`)
      : '';
    const sum = hasScore
      ? `<ol class="recommendation-sum">` +
          sumRow('is-start', esc(tr('recommendation.breakdown.start', 'Every walk starts at 100')), '', '100') +
          costRows + freeRow + floorRow +
          sumRow('is-total', esc(tr('recommendation.breakdown.total', 'Score for {name}', { name:view.breakdownFor })), '', `${esc(view.score)}%`) +
        `</ol>`
      : (costRows || freeRow ? `<ol class="recommendation-sum">${costRows}${freeRow}</ol>` : '');
    const noteLines = notes.flatMap(row => linesOf(row.detail));
    const know = noteLines.length
      ? `<div class="recommendation-know"><h4>${esc(tr('recommendation.breakdown.know', 'Good to know'))} ` +
          `<small>${esc(tr('recommendation.breakdown.knowNote', 'Does not change the score'))}</small></h4>` +
          `<ul class="recommendation-reasons">${noteLines.map(line => {
            const icon = reasonIcon(line, 'note');
            return `<li class="is-note${icon ? ' has-icon' : ''}">${icon}<span>${esc(line)}</span></li>`;
          }).join('')}</ul></div>`
      : '';
    const note = view.breakdownNote && !floorRow
      ? `<p class="recommendation-breakdown-note">${esc(view.breakdownNote)}</p>`
      : '';
    const howLink = `<a class="recommendation-how" href="${esc(tr('recommendation.breakdown.howHref', 'how-scoring-works.html#steepness'))}">${esc(tr('recommendation.breakdown.how', 'How ORMA scores a walk'))}</a>`;
    return `<section class="recommendation-breakdown">` +
      `<h3>${esc(title)}</h3>` + sum + note + know + howLink + `</section>`;
  }

  function sections(entries){
    const rendered = entries
      .filter(([, items]) => items.length)
      .map(([title, items]) =>
        `<section><h3>${esc(title)}</h3>${list(items)}</section>`)
      .join('');
    return rendered ? `<div class="recommendation-columns">${rendered}</div>` : '';
  }

  function renderGuideLinks(recommendation){
    const root = document.getElementById('trailGuideLinks');
    const api = window.DoloPawsRecommendationGuides;
    if(!root || !api){ return; }
    const safetyRows = document.getElementById('dogSafetyRows');
    if(!safetyRows) return;
    safetyRows.querySelectorAll('[data-guide-id]').forEach(row => {
      const guide = api.GUIDES[row.dataset.guideId];
      if(!guide || row.querySelector('.safety-row-guide')) return;
      const copy = row.querySelector('.safety-row-copy') || row;
      copy.insertAdjacentHTML('beforeend',
        `<a class="safety-row-guide" href="${esc(guide.href)}">${esc(tr(`recommendation.guide.${guide.id}.label`, guide.label))} <span aria-hidden="true">→</span></a>`
      );
    });
    root.hidden = true;
    root.innerHTML = '';
  }

  function currentTrail(){
    const raw = new URLSearchParams(window.location.search).get('id');
    const id = (window.DoloPawsRegionalData && window.DoloPawsRegionalData.resolveTrailId ? window.DoloPawsRegionalData.resolveTrailId(raw) : (raw));
    return typeof trails !== 'undefined' ? trails.find(trail => trail.id === id) : null;
  }

  // P0-3: what the reader saw before they added their dog, so the change can
  // be shown rather than explained.
  let previousRender = null;
  let pendingCallout = null;

  function guestProfile(){
    try{
      const raw = window.localStorage.getItem('dolopaws-pending-dog-profile');
      const profile = raw ? JSON.parse(raw) : null;
      return profile && typeof profile === 'object' && profile.name ? profile : null;
    }catch(error){
      return null;
    }
  }

  function subjectFor(profile){
    if(!profile) return {};
    return typeof effectiveOverrides === 'function'
      ? effectiveOverrides(profile, null)
      : profile;
  }


  // The guest wizard lives on the homepage; ?next= brings the reader back to
  // this trail when it ends (the header's "Add your dog" does the same).
  function guestWizardHref(){
    const loc = (typeof window !== 'undefined' && window.location) || null;
    if(!loc) return '/?wizard=1';
    const page = String(loc.pathname || '').replace(/^\/(?:it\/)?/, '');
    if(!/^(?:trail\.html|trails\/[a-z0-9-]+\.html)$/i.test(page)) return '/?wizard=1';
    const params = new URLSearchParams(loc.search || '');
    params.delete('action');
    const search = params.toString();
    return '/?wizard=1&next=' + encodeURIComponent(page + (search ? '?' + search : ''));
  }
  function renderDecision(trail, profile){
    const root = document.getElementById('recommendationDecision');
    const api = window.DoloPawsRecommendationDecision;
    if(!root || !api || typeof recommendTrail !== 'function') return;
    // The weather arrives after the first paint, so the card scores without it
    // and re-scores when it lands. Absent conditions stay 'not-provided'
    // rather than being guessed at.
    // Official area warnings arrive from trail-hazards.js on their own clock;
    // they ride alongside the weather so the engine can note them at no cost.
    const warnings = Array.isArray(window.OrmaAreaWarnings) ? window.OrmaAreaWarnings : [];
    const conditions = window.DoloPawsCurrentConditions || warnings.length
      ? { status:'not-provided', ...(window.DoloPawsCurrentConditions || {}), warnings }
      : undefined;
    // A walk that is not a loop is scored as the reader chose to see it: one
    // way, or there and back on the same paths (route-return.js).
    const routeReturn = window.ORMARouteReturn;
    const oneWay = !!(routeReturn && routeReturn.hasChoice && routeReturn.hasChoice(trail));
    const scored = oneWay ? routeReturn.forView(trail) : trail;
    const recommendation = recommendTrail(scored, subjectFor(profile), conditions);
    const routeNoteText = !oneWay ? ''
      : scored.returnLeg
        ? tr('recommendation.routeView.back', 'Scored there and back: {km} km, about {climb} m up and the same down.', { km:scored.distance, climb:scored.elevation })
      : scored.oneWayOf
        ? tr('recommendation.routeView.leg', 'Scored one way: {km} km, about {climb} m up. Plan your way back.', { km:scored.distance, climb:scored.elevation })
      : routeReturn.isThereAndBack(trail)
        ? tr('recommendation.routeView.roundTrip', 'Scored there and back on the same path.')
        : tr('recommendation.routeView.oneWay', 'Scored one way. Plan your way back.');
    const routeNote = routeNoteText ? `<p class="recommendation-route-view">${esc(routeNoteText)}</p>` : '';
    const view = api.present(recommendation, {
      dogName:profile && profile.name,
      translate:window.t,
    });
    // A day that is ruled out shows its usual match beneath, not today's 5%.
    const score = view.score === null || view.usualLine ? '' : `<span class="recommendation-score">${view.score}%</span>`;
    // Confidence rides next to the score as a calm data-completeness chip;
    // the audit trail (scoring version, trail-data gaps) lives in the
    // evidence disclosure, not on the card face.
    const chip = view.confidenceLabel
      ? `<span class="recommendation-confidence recommendation-confidence--${esc(view.confidence)}">${esc(view.confidenceLabel)}</span>`
      : '';
    // Dog-side gaps are the one thing the reader can fix right now, the
    // card face turns them into a profile CTA instead of a caveat.
    const canOpenWizard = !!(window.DoloPawsWizard && typeof window.DoloPawsWizard.open === 'function');
    // A dog added with the quick form has a name, size, age and perhaps a
    // health tick, but no breed or chosen fitness. Once its person is logged
    // in, the page asks for the rest (owner, 16 Dec 2026): the fuller profile
    // is where breed, fitness and health are set, and each sharpens the score.
    const signedIn = !!(window.DoloPawsAuth && window.DoloPawsAuth.currentUser);
    const tellMore = !!(signedIn && view.dogName && profile && !String(profile.breed || '').trim());
    const tellMoreText = esc(tr('recommendation.gap.tellMore', 'Tell us more about {name} to sharpen this score →', { name:view.dogName || '' }));
    const gapCta = !view.dogName
      ? (canOpenWizard
        ? `<p class="recommendation-gaps"><button type="button" class="recommendation-add-dog" data-add-dog>${esc(tr('recommendation.gap.addDog', 'Add your dog to sharpen this score →'))}</button></p>`
        : `<p class="recommendation-gaps"><a href="${esc(guestWizardHref())}">${esc(tr('recommendation.gap.addDog', 'Add your dog to sharpen this score →'))}</a></p>`)
      : view.dogGapFields.length
        ? `<p class="recommendation-gaps"><a href="account.html">${esc(tr('recommendation.gap.fields', 'Add {name}’s {fields} to sharpen this score →', {
            name:view.dogName,
            fields:friendlyList(view.dogGapFields),
          }))}</a></p>`
        : tellMore
          ? `<p class="recommendation-gaps"><a href="account.html">${tellMoreText}</a></p>`
          : '';

    const thisRender = { score:view.score, forName:view.breakdownFor };
    pendingCallout = api.firstRunCallout(previousRender, thisRender, window.t);
    previousRender = thisRender;

    root.className = `recommendation-decision recommendation-decision--${view.tone}`;
    root.dataset.scoringVersion = view.scoringVersion;
    root.dataset.recommendationCategory = recommendation.category || '';
    root.dataset.recommendationConfidence = view.confidence;
    root.innerHTML =
      '<div class="recommendation-head">' +
        '<div>' +
          `<div class="recommendation-for">${dogIcon()}<div class="recommendation-kicker">${esc(view.contextLabel)}</div></div>` +
          `<h2><span class="recommendation-verdict">${esc(view.conclusion)}</span> ${score} ${chip}</h2>` +
          (view.usualLine ? `<p class="recommendation-usual">${esc(view.usualLine)}</p>` : '') +
          routeNote +
          gapCta +
        '</div>' +
      '</div>' +
      // A heading over a line explaining that there is nothing to say is the
      // opposite of crisp. A section with nothing behind it is dropped; what
      // ORMA has not established stays in the unknowns disclosure below.
      breakdown(view, tr) +
      // The breakdown already carries every reason and caution with its
      // points; repeating them as two more lists doubled the card. The lists
      // only appear when an engine gives no breakdown to show instead.
      (view.breakdown.length ? '' : sections([
        [tr('recommendation.reasons.title', 'Why it may fit'), view.reasons],
        [tr('recommendation.cautions.title', 'Cautions'), view.cautions],
      ])) +
      `<div class="recommendation-actions" aria-label="${esc(tr('page.index.trailActions', 'Trail actions'))}">` +
        `<button type="button" data-recommendation-save>${esc(tr('recommendation.action.save', 'Save trail'))}</button>` +
        `<button type="button" data-recommendation-compare>${esc(tr('recommendation.action.compare', 'Add to comparison'))}</button>` +
        `<button type="button" data-recommendation-download disabled>${esc(tr('recommendation.action.offlineUnavailable', 'Offline map unavailable'))}</button>` +
      '</div>';
    root.hidden = false;
    // Wide screens show the same reasons as rows under the facts (option B,
    // 4 Dec); CSS hides the copy in the card there and this one on phones.
    const reasonsSlot = document.getElementById('tpReasons');
    if(reasonsSlot){
      const rows = breakdown(view, tr);
      reasonsSlot.innerHTML = rows;
      reasonsSlot.hidden = !rows;
    }

    renderGuideLinks(recommendation);
    // The answer sits under the trail name, so a phone shows it without
    // scrolling past the map; the full card stays one tap away.
    const hero = document.getElementById('heroVerdict');
    if(hero){
      // A small score card, as the wide-screen sidebar shows it (owner,
      // 10 Dec): "67%", "Good with care", "for Rufus". The breakdown stays behind Why.
      const forWhom = view.dogName
        ? tr('recommendation.hero.forDog', 'for {name}', { name:view.dogName })
        : '';
      // A guest's card says no "for a typical dog" (owner, 16 Dec 2026): the
      // line under the score, "Add your dog to sharpen this score", says it.
      // A guest's score is a typical dog's: the way to a personal one sits
      // right under it on phones, where the full card is far below (owner,
      // 16 Dec 2026). The same words and the same door as the card's own line.
      const addDogText = esc(tr('recommendation.gap.addDog', 'Add your dog to sharpen this score →'));
      const heroAddDog = view.dogName
        ? (tellMore ? ` <a class="td2-verdict-add" href="account.html">${tellMoreText}</a>` : '')
        : canOpenWizard
          ? ` <button type="button" class="td2-verdict-add" data-add-dog>${addDogText}</button>`
          : ` <a class="td2-verdict-add" href="${esc(guestWizardHref())}">${addDogText}</a>`;
      hero.innerHTML =
        (Number.isFinite(view.score)
          ? (view.usualLine ? '' : `<span class="td2-verdict-score" data-tone="${esc(view.tone || 'unknown')}">${esc(String(Math.round(view.score)))}%</span> `) +
            `<span class="td2-verdict-mid"><span class="td2-verdict-pill" data-tone="${esc(view.tone || 'unknown')}">${esc(view.conclusion)}</span> ` +
            (view.usualLine || forWhom ? `<span class="td2-verdict-text">${esc(view.usualLine || forWhom)}</span>` : '') + `</span> `
          : `<span class="td2-verdict-text">${esc(view.heroSummary)}</span> `) +
        `<a class="td2-verdict-why" href="#recommendationDecision">${esc(tr('recommendation.hero.why', 'Why'))} <span aria-hidden="true">→</span></a>` +
        (Number.isFinite(view.score) ? heroAddDog : '');
      hero.dataset.scored = 'true';
      hero.hidden = false;
    }
    wireActions(root, trail);
  }

  function friendlyList(items){
    const labels = items.map(item => tr(
      `recommendation.profileField.${item}`,
      item
    ));
    if(labels.length <= 1) return labels.join('');
    return tr('recommendation.list.and', '{first} and {last}', {
      first:labels.slice(0, -1).join(', '),
      last:labels[labels.length - 1],
    });
  }

  function wireActions(root, trail){
    const save = root.querySelector('[data-recommendation-save]');
    const originalSave = document.getElementById('detailSaveBtn');
    const syncSave = () => {
      save.textContent = originalSave && originalSave.classList.contains('saved')
        ? tr('recommendation.action.saved', 'Saved')
        : tr('recommendation.action.save', 'Save trail');
      save.setAttribute('aria-pressed', String(!!(
        originalSave && originalSave.classList.contains('saved')
      )));
    };
    save.disabled = !originalSave;
    if(originalSave){
      syncSave();
      save.addEventListener('click', () => originalSave.click());
      new MutationObserver(syncSave).observe(originalSave, {
        attributes:true,
        childList:true,
        subtree:true,
      });
    }

    const compare = root.querySelector('[data-recommendation-compare]');
    const comparison = window.DoloPawsComparisonState;
    if(comparison){
      const available = trails.map(item => item.id);
      const selected = comparison.load(localStorage, available);
      const alreadySelected = selected.includes(trail.id);
      compare.textContent = alreadySelected
        ? tr('recommendation.action.openComparison', 'Open comparison')
        : tr('recommendation.action.compare', 'Add to comparison');
      compare.addEventListener('click', () => {
        let ids = comparison.load(localStorage, available);
        if(!ids.includes(trail.id)) ids = comparison.toggle(ids, trail.id);
        comparison.save(localStorage, ids);
        window.location.href = ids.length >= 2
          ? comparison.compareHref(ids)
          : 'browse-trails.html';
      });
    }else{
      compare.disabled = true;
    }

    // Phones hide Compare on the Trails cards, so More carries it here.
    const moreCompare = document.getElementById('tdMoreCompare');
    if(moreCompare && comparison){
      const label = moreCompare.querySelector('span');
      if(label) label.textContent = compare.textContent;
      moreCompare.hidden = false;
      moreCompare.addEventListener('click', () => compare.click());
    }

    const download = root.querySelector('[data-recommendation-download]');
    const originalDownload = document.getElementById('offlineDownloadBtn');
    const offlinePanel = document.getElementById('offlinePackagePanel');
    const enableDownload = () => {
      if(!offlinePanel || offlinePanel.hidden) return;
      download.disabled = false;
      download.textContent = tr('recommendation.action.download', 'Download offline map');
    };
    if(window.DoloPawsOffline && originalDownload){
      if(offlinePanel){
        enableDownload();
        new MutationObserver(enableDownload).observe(offlinePanel, { attributes:true });
      }
      window.DoloPawsOffline.availablePackage(trail.id).then(manifest => {
        if(!manifest) return;
        enableDownload();
      }).catch(() => {});
      download.addEventListener('click', () => {
        if(!download.disabled) originalDownload.click();
      });
    }
  }

  async function renderCurrent(){
    const trail = currentTrail();
    if(!trail) return;
    let profile = null;
    if(window.DoloPawsAuth && window.DoloPawsAuth.currentUser){
      try { profile = await window.DoloPawsAuth.getDogProfile(); } catch(error){}
    }
    // No account yet is not the same as no dog. A guest who added one scores
    // against it here and on every other trail, until they choose to save.
    if(!profile) profile = guestProfile();
    renderDecision(trail, profile);
    const add = document.getElementById('recommendationDecision');
    // Opened in place, and told to come back here rather than to a payoff
    // screen listing other trails. The card's line and the one under the
    // score at the top of a phone are both redrawn with each render.
    [add, document.getElementById('heroVerdict')].forEach(host => {
      const trigger = host && host.querySelector('[data-add-dog]');
      if(trigger) trigger.addEventListener('click', () => {
        window.DoloPawsWizard.open(null, { returnToPage:true });
      });
    });
    if(pendingCallout){
      // A visible change, once, so the reader sees the score move rather than
      // finding a different number where the old one was.
      add.classList.add('is-rescored');
      window.setTimeout(() => add.classList.remove('is-rescored'), 1400);
      pendingCallout = null;
    }
  }

  renderCurrent();
  if(!window.DoloPawsAuthReady){
    window.addEventListener('dolopaws-auth-ready', renderCurrent, { once:true });
  }
  window.addEventListener('dolopaws-auth-changed', renderCurrent);
  window.addEventListener('dolopaws-dog-profile-saved', renderCurrent);
  window.addEventListener('dolopaws-conditions-ready', renderCurrent);
  window.addEventListener('orma-area-warnings-ready', renderCurrent);
  window.addEventListener('orma-route-view-changed', renderCurrent);
})();

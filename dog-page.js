// The dog's tab (owner, 7 Dec 2026: four tabs, Explore · Saved · Record ·
// the dog). One page for the dog: who it is and what its walk matches use,
// its walks this week and the latest ones from the journal, then the rest of
// what used to sit in the dog menu. A guest sees the dog described on this
// device and what a free account keeps.
(function(){
  'use strict';
  var root = document.getElementById('dogPage');
  if(!root) return;
  // On the Journal page (owner, 14 Dec 2026: one page for the dog and its
  // walks) this draws the top part only: the dog, what its matches use and,
  // for a guest, what an account keeps. The page lists a member's walks.
  var headerOnly = root.getAttribute('data-dog-part') === 'header';

  function tr(key, fallback, vars){
    var text = typeof window.t === 'function' ? window.t(key) : '';
    if(!text || text === key) text = fallback;
    return String(text).replace(/\{(\w+)\}/g, function(m, k){ return vars && k in vars ? vars[k] : m; });
  }
  function esc(value){
    return String(value == null ? '' : value).replace(/[&<>"']/g, function(c){
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c];
    });
  }
  function num(value){
    var i18n = window.DoloPawsI18n;
    return i18n && typeof i18n.num === 'function' ? i18n.num(value) : String(value);
  }
  function read(key){
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch(e){ return null; }
  }

  function summary(){
    var live = window.DoloPawsAuth && window.DoloPawsAuth.profileSummary;
    if(live !== undefined) return live && typeof live === 'object' ? live : null;
    var cached = read('dolopaws-profile-summary');
    return cached && typeof cached === 'object' ? cached : null;
  }
  function signedInUid(){
    var user = window.DoloPawsAuth && window.DoloPawsAuth.currentUser;
    if(user && user.uid) return user.uid;
    var s = summary();
    return s && s.uid ? s.uid : '';
  }
  function deviceDog(){
    var dog = read('dolopaws-pending-dog-profile');
    return dog && typeof dog.name === 'string' && dog.name.trim() ? dog : null;
  }
  function isAnon(name){
    return ['your dog', 'il tuo cane'].indexOf(String(name || '').trim().toLowerCase()) !== -1;
  }

  // Who the page is about: the account's active dog, or the guest's dog.
  function currentDog(){
    var s = summary();
    if(s){
      var dogs = Array.isArray(s.dogs) ? s.dogs : [];
      var active = dogs.filter(function(d){ return d && d.id === s.activeDogId; })[0] || dogs[0] || null;
      if(!active && !s.name) return { kind:'member-empty', dogs:dogs };
      return {
        kind:'member', dogs:dogs,
        id: active && active.id || s.activeDogId || '',
        name: (active && active.name) || s.name || '',
        breed: (active && active.breed) || s.breed || '',
        fitness: (active && active.fitness) || s.fitness || '',
        photo: active && typeof active.photo === 'string' && active.photo.indexOf('data:image/') === 0 ? active.photo : '',
      };
    }
    var guest = deviceDog();
    if(!guest) return { kind:'none' };
    return { kind:'guest', profile:guest, name: isAnon(guest.name) ? '' : guest.name.trim(), fitness: guest.fitness || '' };
  }

  function initials(name){
    return String(name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2)
      .map(function(word){ return Array.from(word)[0].toUpperCase(); }).join('');
  }

  // The facts line: a guest's size and age bands, an account dog's breed.
  function factsLine(dog){
    if(dog.kind === 'guest'){
      var p = dog.profile;
      var band = p.weightBand;
      var size = band === '5-10' || band === 'u5' ? tr('hp.df.small', 'Small')
        : band === '15-20' || band === '10-15' ? tr('hp.df.medium', 'Medium') : band ? tr('hp.df.large', 'Large') : '';
      var age = p.ageBand === 'u1' ? tr('hp.df.puppy', 'Puppy')
        : ['9-10', '11-12', '13plus'].indexOf(p.ageBand) !== -1 ? tr('hp.df.senior', 'Senior') : p.ageBand ? tr('hp.df.adult', 'Adult') : '';
      return [size, age.toLowerCase(), tr('dog.page.thisPhone', 'on this phone only')].filter(Boolean).join(' · ');
    }
    return dog.breed && dog.breed !== 'Mixed breed' ? dog.breed : '';
  }

  // What every walk's match uses, in plain words. Only what the device
  // actually knows: a guest's answers, an account dog's fitness.
  function chips(dog){
    var list = [];
    var p = dog.kind === 'guest' ? dog.profile : null;
    var heat = p && ((Array.isArray(p.conditions) && p.conditions.indexOf('heat') !== -1) || p.heatIssues);
    if(heat) list.push({ text: tr('dog.chip.heat', 'Takes heat badly'), warn:true });
    if(p && p.steepnessLimit === 0) list.push({ text: tr('dog.chip.gentle', 'Gentle paths only') });
    else if(p && p.steepnessLimit === 1) list.push({ text: tr('dog.chip.moderate', 'Up to moderate climbs') });
    if(dog.fitness === 'low') list.push({ text: tr('dog.chip.easy', 'Takes it easy') });
    else if(dog.fitness === 'high') list.push({ text: tr('dog.chip.energy', 'High energy') });
    else if(dog.fitness) list.push({ text: tr('dog.chip.moderateFit', 'Moderate fitness') });
    var lift = p && p.behaviour && p.behaviour.chairlift;
    if(lift === 'never') list.push({ text: tr('dog.chip.noLifts', 'No chairlifts') });
    return list;
  }

  function journalEntries(){
    var uid = signedInUid();
    var list = read(uid ? 'dolopaws-journal-' + uid : 'dolopaws-journal-guest');
    return (Array.isArray(list) ? list : []).filter(function(e){ return e && e.date; })
      .sort(function(a, b){ return new Date(b.date) - new Date(a.date); });
  }

  // Monday to Sunday of this week, and which days had a walk.
  function weekHtml(entries){
    var now = new Date();
    var monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
    var walked = [false, false, false, false, false, false, false];
    var count = 0, km = 0;
    entries.forEach(function(e){
      var d = new Date(e.date);
      var day = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - monday) / 86400000);
      if(day >= 0 && day < 7){ walked[day] = true; count += 1; km += Number(e.dist) || 0; }
    });
    var letters = tr('dog.week.days', 'M T W T F S S').split(' ');
    var dots = walked.map(function(on, i){ return '<span class="dg-day' + (on ? ' on' : '') + '">' + esc(letters[i] || '') + '</span>'; }).join('');
    var line = count === 0 ? tr('dog.week.none', 'No walks yet')
      : tr(count === 1 ? 'dog.week.one' : 'dog.week.many', count === 1 ? '1 walk · {km} km' : '{n} walks · {km} km', { n:count, km:num(Math.round(km * 10) / 10) });
    return '<div class="dg-week"><div><b>' + esc(tr('dog.week.title', 'This week')) + '</b><span>' + esc(line) + '</span></div><div class="dg-days" aria-hidden="true">' + dots + '</div></div>';
  }

  function dateLabel(iso){
    var d = new Date(iso);
    if(isNaN(d)) return '';
    var lang = document.documentElement.lang === 'it' ? 'it-IT' : 'en-GB';
    return d.toLocaleDateString(lang, { weekday:'short', day:'numeric', month:'short' });
  }
  function walkCard(e){
    var bits = [dateLabel(e.date)];
    if(Number(e.dist)) bits.push(num(Math.round(Number(e.dist) * 10) / 10) + ' km');
    if(Number(e.dur)) bits.push(Number(e.dur) >= 60 ? num(Math.round(Number(e.dur) / 6) / 10) + ' h' : Math.round(Number(e.dur)) + ' min');
    var photos = Array.isArray(e.photos) ? e.photos.length : 0;
    if(photos) bits.push(tr(photos === 1 ? 'dog.walk.photo' : 'dog.walk.photos', photos === 1 ? '1 photo' : '{n} photos', { n:photos }));
    return '<a class="dg-walk" href="journal.html"><span class="dg-walk-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18c2-5 4-8 7-8s3 4 6 4 3-3 3-3"/><circle cx="4" cy="18" r="1.6"/><circle cx="20" cy="11" r="1.6"/></svg></span>' +
      '<span><b>' + esc(e.trail || tr('journal.defaultName', 'Walk')) + '</b><small>' + esc(bits.filter(Boolean).join(' · ')) + '</small></span></a>';
  }

  function row(href, icon, label, attrs){
    return '<a class="dg-row" href="' + esc(href) + '"' + (attrs || '') + '><span class="dg-row-icon" aria-hidden="true">' + icon + '</span><span>' + esc(label) + '</span><span class="dg-row-go" aria-hidden="true">›</span></a>';
  }
  var ICONS = {
    offline: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
    safety: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6Z"/><path d="M12 9v6M9 12h6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    settings: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/></svg>',
    about: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  };

  function render(){
    var dog = currentDog();
    var member = dog.kind === 'member' || dog.kind === 'member-empty';
    var name = dog.name || '';
    var title = name || tr('topbar.tab.dog', 'Your dog');
    if(!headerOnly) document.title = tr('topbar.tab.journalTab', 'Journal') + ' | ORMA';
    root.setAttribute('data-dog-kind', dog.kind);
    // No dog yet: on the Journal page the strip under the top bar already
    // says "Add your dog", so this part stays empty.
    if(headerOnly && (dog.kind === 'none' || dog.kind === 'member-empty')){ root.innerHTML = ''; return; }
    var nameTag = headerOnly ? 'h2' : 'h1';
    var html = '';

    // The dog itself.
    var avatar = dog.photo
      ? '<span class="dg-avatar" style="background-image:url(' + esc(dog.photo) + ')" role="img" aria-label="' + esc(title) + '"></span>'
      : '<span class="dg-avatar" aria-hidden="true">' + esc(initials(name) || '') + '</span>';
    var edit = dog.kind === 'member'
      ? 'account.html?' + (dog.id ? 'dog=' + encodeURIComponent(dog.id) + '&' : '') + 'next=journal.html'
      : dog.kind === 'guest' ? '/?dog=1' : '';
    html += '<section class="dg-hero">' + avatar + '<div class="dg-who"><' + nameTag + '>' + esc(title) + '</' + nameTag + '>';
    var facts = dog.kind === 'none' || dog.kind === 'member-empty' ? '' : factsLine(dog);
    if(facts) html += '<p class="dg-facts">' + esc(facts) + '</p>';
    if(edit || (dog.dogs && dog.dogs.length > 1)){
      html += '<p class="dg-links">';
      if(edit) html += '<a href="' + esc(edit) + '">' + esc(tr('dog.edit', 'Edit profile')) + '</a>';
      if(dog.dogs && dog.dogs.length > 1) html += '<a href="account.html?next=journal.html">' + esc(tr('mobile.switchDog', 'Switch dog')) + '</a>';
      html += '</p>';
    }
    html += '</div></section>';

    var list = dog.kind === 'guest' || dog.kind === 'member' ? chips(dog) : [];
    if(list.length){
      html += '<div class="dg-chips">' + list.map(function(c){ return '<span class="dg-chip' + (c.warn ? ' warn' : '') + '">' + esc(c.text) + '</span>'; }).join('') + '</div>' +
        '<p class="dg-hint">' + esc(tr('dog.chips.hint', 'Every walk’s match uses these.')) + '</p>';
    }

    // No dog yet: the homepage asks the four questions.
    if(dog.kind === 'none' || dog.kind === 'member-empty'){
      html += '<div class="dg-keep"><b>' + esc(tr('dog.none.title', 'Tell ORMA about your dog')) + '</b><p>' +
        esc(tr('dog.none.copy', 'Four quick questions, and every walk is scored for your dog.')) + '</p>' +
        '<a class="dg-btn" href="' + (dog.kind === 'member-empty' ? 'account.html?mode=add&next=journal.html' : '/?dog=1') + '">' + esc(tr('dog.none.action', 'Add your dog')) + '</a></div>';
    }

    // A guest's dog: what a free account keeps.
    if(dog.kind === 'guest'){
      html += '<div class="dg-keep"><b>' + esc(name ? tr('dog.keep.title', 'Keep {name} with a free account', { name:name }) : tr('dog.keep.titleAnon', 'Keep your dog with a free account')) + '</b><ul>' +
        '<li>' + esc(tr('dog.keep.matches', '{name}’s matches on any phone', { name: name || tr('topbar.tab.dog', 'Your dog') })) + '</li>' +
        '<li>' + esc(tr('dog.keep.journal', 'A journal of every walk, with photos')) + '</li>' +
        '<li>' + esc(tr('dog.keep.pawprints', 'Pawprints for new places')) + '</li>' +
        '<li>' + esc(tr('dog.keep.saved', 'Saved walks and offline maps')) + '</li></ul>' +
        '<button type="button" class="dg-btn" data-dog-save>' + esc(name ? tr('dog.keep.save', 'Save {name}’s profile', { name:name }) : tr('dog.keep.saveAnon', 'Save your dog’s profile')) + '</button>' +
        '<button type="button" class="dg-quiet" data-dog-login>' + esc(tr('dog.keep.login', 'Already have an account? Log in')) + '</button></div>';
    }

    // The dog's walks, from the journal.
    // A member's walks are the Journal page's own list, just below.
    var entries = journalEntries();
    var listsWalks = !headerOnly || dog.kind === 'guest';
    if(dog.kind !== 'none' && listsWalks){
      if(entries.length) html += weekHtml(entries);
      var inApp = document.documentElement.classList.contains('orma-app');
      var heading = name ? tr('dog.walks.title', '{name}’s walks', { name:name }) : tr('dog.walks.titleAnon', 'Your walks');
      html += '<div class="dg-head"><h2>' + esc(heading) + '</h2>' +
        (entries.length && !headerOnly ? '<a href="journal.html">' + esc(tr('dog.walks.all', 'See all {n}', { n:entries.length })) + '</a>' : '') + '</div>';
      if(entries.length){
        html += entries.slice(0, headerOnly ? 20 : 3).map(walkCard).join('');
        // The website does not record (owner, 18 Dec 2026): only the app offers it.
        if(member) html += '<div class="dg-adds"><a href="journal.html">' + esc(tr('dog.walks.add', '+ Add a past walk')) + '</a>' +
          (inApp ? '<a href="walk.html">' + esc(tr('dog.walks.record', 'Record a walk')) + '</a>' : '') + '</div>';
      } else {
        html += '<a class="dg-walk dg-walk--empty" href="' + (inApp ? 'walk.html' : 'journal.html') + '"><span class="dg-walk-icon" aria-hidden="true">+</span><span><b>' +
          esc(tr('dog.walks.firstTitle', 'Your first walk goes here')) + '</b><small>' +
          esc(inApp ? tr('dog.walks.firstCopy', 'Record it live, or add one you have already done.') : tr('dog.walks.firstCopyWeb', 'Add one you have already done, or record it in the ORMA app.')) + '</small></span></a>';
      }
    }

    // The rest of what the dog menu held: in the menu itself on the Journal page.
    if(headerOnly){ root.innerHTML = html; return; }
    html += '<div class="dg-head"><h2>' + esc(tr('dog.more', 'More')) + '</h2></div><nav class="dg-rows">';
    if(member){
      html += row('downloads.html', ICONS.offline, tr('dog.row.offline', 'Offline maps'));
      html += row('safety-guide.html', ICONS.safety, tr('saved.nav.safety', 'Dog safety'));
      html += row('account.html#notifications', ICONS.bell, tr('dog.row.notifications', 'Notifications'));
      html += row('settings.html', ICONS.settings, tr('dog.row.settings', 'Account settings'));
    } else {
      html += row('safety-guide.html', ICONS.safety, tr('saved.nav.safety', 'Dog safety'));
      html += row('settings.html', ICONS.settings, tr('dog.row.settingsGuest', 'Settings'));
      html += row('about.html', ICONS.about, tr('dog.row.about', 'About ORMA'));
    }
    html += '</nav>';

    root.innerHTML = html;
  }

  root.addEventListener('click', function(event){
    var auth = window.DoloPawsAuthUI;
    if(event.target.closest('[data-dog-save]')){
      if(auth && typeof auth.openSignup === 'function') auth.openSignup({ next:'journal.html' });
      else window.location.href = '/?view=signup&next=journal.html';
    } else if(event.target.closest('[data-dog-login]')){
      if(auth && typeof auth.openLogin === 'function') auth.openLogin({ next:'journal.html' });
      else window.location.href = '/?view=login&next=journal.html';
    }
  });

  render();
  window.addEventListener('dolopaws-auth-changed', render);
  window.addEventListener('dolopaws-profile-summary-changed', render);
  window.addEventListener('dolopaws-i18n-ready', render);
  window.addEventListener('storage', function(event){
    if(!event.key || /^dolopaws-(journal-|pending-dog-profile|profile-summary)/.test(event.key)) render();
  });
})();

(function(){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, function(m, k){ return (k in vars ? vars[k] : m); }) : text;
  }

  // Renders the derived feed (notifications-feed.js) into the account page's
  // Notifications section. Opening that section marks
  // every currently displayed item read: the items remain in the history but
  // no longer count on the bell, including after refresh. Read state also
  // syncs through the account (Firestore notifSeen) so another device does not
  // re-announce old items.
  var SEEN_KEY = 'dolopaws-notif-seen';
  var LEGACY_GLANCED_KEY = 'dolopaws-notif-glanced';
  var UNREAD_KEY = 'dolopaws-notif-unread';

  function idList(key){
    try {
      var raw = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch(e){ return []; }
  }
  function seenIds(){ return idList(SEEN_KEY); }
  function saveSeen(list){ try { localStorage.setItem(SEEN_KEY, JSON.stringify(list)); } catch(e){} }
  function setUnreadCache(n){
    try { localStorage.setItem(UNREAD_KEY, String(n)); } catch(e){}
    window.dispatchEvent(new CustomEvent('dolopaws-notifications-changed', {
      detail:{ unread:Number(n) || 0 }
    }));
  }
  // Reading state is account data: push the merged read list to Firestore
  // whenever it changes so other devices pick it up. Fire-and-forget.
  function pushSeen(list){
    var auth = window.DoloPawsAuth;
    var community = window.DoloPawsCommunity;
    if(auth && auth.currentUser && community && typeof community.setNotifSeen === 'function'){
      community.setNotifSeen(list).catch(function(){});
    }
  }
  function esc(s){
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // The list lives in a section of the account page: it only counts as
  // opened, and its items as read, while that section is on screen.
  function inboxOnScreen(){
    var inbox = document.getElementById('notifInbox');
    if(!inbox) return true;
    for(var el = inbox; el; el = el.parentElement){ if(el.hidden) return false; }
    return true;
  }

  function rowHtml(item, unread){
    var cls = 'notification-row' + (item.alert ? ' notification-row--alert' : '') + (unread ? ' notification-row--unread' : '');
    return '<a class="' + cls + '" href="' + esc(item.href) + '" data-notif-id="' + esc(item.id) + '">' +
      '<span class="notification-icon"><span data-dp-icon="' + esc(item.icon) + '" data-dp-icon-size="17"></span></span>' +
      '<div class="notification-copy"><b>' + esc(item.title) + '</b>' +
      '<span class="notification-time">' + esc(item.timeLabel) + '</span>' +
      '<p>' + esc(item.body) + '</p></div>' +
      (unread ? '<span class="notification-dot"></span>' : '') +
      '</a>';
  }

  function render(feed){
    // Preserve the meaning of the retired "glanced" list for existing users,
    // then resolve all items visible in this visit. Stable ids keep the feed
    // as history without allowing a refresh to recreate the badge.
    var seen = seenIds();
    var changed = false;
    var onScreen = inboxOnScreen();
    idList(LEGACY_GLANCED_KEY).forEach(function(id){
      if(seen.indexOf(id) === -1){ seen.push(id); changed = true; }
    });
    // New since the last look: these keep their dot for this visit.
    var fresh = window.DoloPawsNotifFeed.unreadIds(feed, seen);
    if(onScreen) feed.forEach(function(item){
      if(seen.indexOf(item.id) === -1){ seen.push(item.id); changed = true; }
    });
    var migrated = window.DoloPawsNotifFeed.migrateReadIds(feed, seen);
    if(JSON.stringify(migrated) !== JSON.stringify(seen)){
      seen = migrated;
      changed = true;
    }
    if(changed) saveSeen(seen);
    // Reassert the complete list whenever the centre opens. This repairs an
    // earlier failed Firestore write even when local storage already says the
    // item is read.
    if(onScreen) pushSeen(seen);
    try { localStorage.removeItem(LEGACY_GLANCED_KEY); } catch(e){}
    setUnreadCache(onScreen ? 0 : fresh.length);

    var groups = { today: [], earlier: [] };
    feed.forEach(function(item){ (groups[item.group] || groups.earlier).push(item); });

    ['today', 'earlier'].forEach(function(key){
      var wrap = document.getElementById(key === 'today' ? 'notifToday' : 'notifEarlier');
      var kicker = document.getElementById(key === 'today' ? 'notifTodayKicker' : 'notifEarlierKicker');
      if(!wrap) return;
      var items = groups[key];
      wrap.hidden = kicker.hidden = items.length === 0;
      wrap.innerHTML = items.map(function(item){
        return rowHtml(item, !dotsCleared && fresh.indexOf(item.id) !== -1);
      }).join('');
    });

    var empty = document.getElementById('notifEmpty');
    if(empty) empty.hidden = feed.length > 0;

    if(window.DoloPawsIcons) window.DoloPawsIcons.hydrate(document);

    var unread = dotsCleared ? [] : fresh;

    var markBtn = document.getElementById('markRead');
    if(markBtn){
      markBtn.disabled = unread.length === 0;
      markBtn.textContent = unread.length === 0 ? tx('All read') : tx('Mark all as read');
    }

    document.querySelectorAll('[data-notif-id]').forEach(function(row){
      row.addEventListener('click', function(){
        var id = row.getAttribute('data-notif-id');
        var list = seenIds();
        if(list.indexOf(id) === -1){ list.push(id); saveSeen(list); pushSeen(list); }
      });
    });

    return feed;
  }

  var currentFeed = [];
  var dotsCleared = false;

  var booted = false;

  function init(){
    booted = true;
    var auth = window.DoloPawsAuth;
    var community = window.DoloPawsCommunity;
    // Members: merge the account's synced read list into this browser's
    // before building, so items read elsewhere don't come back as unread.
    var seenSyncP = (auth && auth.currentUser && community && typeof community.getNotifSeen === 'function')
      ? community.getNotifSeen().catch(function(){ return []; })
      : Promise.resolve([]);
    var pending = (auth && auth.currentUser)
      ? auth.getFavorites().catch(function(){ return {}; })
      : Promise.resolve({});
    seenSyncP.then(function(remoteSeen){
      if(Array.isArray(remoteSeen) && remoteSeen.length){
        var list = seenIds(), grew = false;
        remoteSeen.forEach(function(id){
          if(list.indexOf(id) === -1){ list.push(id); grew = true; }
        });
        if(grew) saveSeen(list);
      }
      return pending;
    }).then(function(favorites){
      favorites = favorites || {};
      // Live Firestore content: hazard flags on saved trails (members) and
      // operator notices (everyone). Both degrade to empty on any failure, // the derived feed still renders.
      var flagsP = (auth && auth.currentUser && community && typeof community.getActiveFlagsForTrails === 'function')
        ? community.getActiveFlagsForTrails(Object.keys(favorites)).catch(function(){ return []; })
        : Promise.resolve([]);
      var noticesP = (community && typeof community.getSiteNotices === 'function')
        ? community.getSiteNotices().catch(function(){ return []; })
        : Promise.resolve([]);
      Promise.all([flagsP, noticesP]).then(function(live){
        currentFeed = window.DoloPawsNotifFeed.build({
          trails: typeof trails !== 'undefined' ? trails : [],
          favorites: favorites,
          hazardFlags: live[0],
          siteNotices: live[1],
          now: Date.now()
        });
        render(currentFeed);
      });
    });
  }

  var markBtn = document.getElementById('markRead');
  if(markBtn){
    markBtn.addEventListener('click', function(){
      var list = seenIds();
      currentFeed.forEach(function(item){ if(list.indexOf(item.id) === -1) list.push(item.id); });
      saveSeen(list);
      pushSeen(list);
      dotsCleared = true;
      render(currentFeed);
    });
  }

  // The pre-feed implementation stored one global read flag; drop it so it
  // can never mask the per-item state.
  try { localStorage.removeItem('dolopaws-notifications-read'); } catch(e){}
  try { localStorage.removeItem('dolopaws-notif-profile-event'); } catch(e){}

  // Opening the Notifications section is what reads the list.
  window.addEventListener('orma-account-section', function(event){
    if(booted && event.detail && event.detail.section === 'notifications') render(currentFeed);
  });
  // A switch under the list changes what it shows.
  window.addEventListener('orma-notification-prefs-changed', function(){ if(booted) init(); });

  if(window.DoloPawsAuth) init();
  else window.addEventListener('dolopaws-auth-ready', init, { once: true });
  window.addEventListener('dolopaws-auth-changed', init);
  // If Firebase never arrives (offline, blocked), still show the site-news
  // portion of the feed rather than a blank page.
  setTimeout(function(){ if(!booted) init(); }, 2500);
})();

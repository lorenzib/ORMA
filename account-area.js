/**
 * account-area.js, the account page's side menu.
 *
 * One page, one section on screen at a time: a dog, Your details, Public
 * profile, Notifications, Offline maps, Language, Privacy and data. The
 * section is kept in the address (#notifications) so the bell and old links
 * can open one directly. account.js owns the data behind each section.
 */
(function(){
  'use strict';

  var SECTIONS = ['dog', 'details', 'public', 'notifications', 'offline', 'language', 'privacy'];
  // Addresses that older pages and the app still use.
  var ALIASES = { cancel:'privacy', settings:'details', account:'details', units:'language', downloads:'offline', human:'details', vet:'dog' };
  var DOG_TABS = ['basics', 'health', 'vet'];
  var current = 'dog';

  function all(selector){ return Array.prototype.slice.call(document.querySelectorAll(selector)); }

  function sectionFromHash(){
    var hash = String(window.location.hash || '').replace(/^#/, '');
    if(SECTIONS.indexOf(hash) !== -1) return hash;
    return ALIASES[hash] || null;
  }

  function pickDogTab(tab){
    if(DOG_TABS.indexOf(tab) === -1) return;
    all('[data-dog-tab]').forEach(function(button){
      var selected = button.getAttribute('data-dog-tab') === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    all('[data-dog-panel]').forEach(function(panel){
      panel.hidden = panel.getAttribute('data-dog-panel') !== tab;
    });
  }

  function go(section, tab, options){
    if(SECTIONS.indexOf(section) === -1) section = 'dog';
    var changed = section !== current;
    current = section;
    all('[data-acct-panel]').forEach(function(panel){
      panel.hidden = panel.getAttribute('data-acct-panel') !== section;
    });
    all('[data-acct-go]').forEach(function(button){
      button.setAttribute('aria-current', String(button.getAttribute('data-acct-go') === section));
    });
    if(tab) pickDogTab(tab);
    if(!(options && options.keepAddress) && window.history && window.history.replaceState){
      // #cancel opens the delete dialog (account.js): leave it for that.
      var keep = window.location.hash === '#cancel' && section === 'privacy';
      if(!keep){
        window.history.replaceState(null, '', window.location.pathname + window.location.search + (section === 'dog' ? '' : '#' + section));
      }
    }
    if(changed){
      var menu = document.getElementById('acctMenu');
      var active = menu && menu.querySelector('[aria-current="true"]');
      if(active && active.scrollIntoView && window.matchMedia && window.matchMedia('(max-width:900px)').matches){
        active.scrollIntoView({ block:'nearest', inline:'center' });
      }
      if(window.scrollY > 120) window.scrollTo(0, 0);
    }
    window.dispatchEvent(new CustomEvent('orma-account-section', { detail:{ section:section } }));
  }

  all('[data-acct-go]').forEach(function(button){
    button.addEventListener('click', function(){ go(button.getAttribute('data-acct-go')); });
  });

  var tabButtons = all('[data-dog-tab]');
  tabButtons.forEach(function(button, index){
    button.addEventListener('click', function(){ pickDogTab(button.getAttribute('data-dog-tab')); });
    button.addEventListener('keydown', function(event){
      if(['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(event.key) === -1) return;
      event.preventDefault();
      var next = index;
      if(event.key === 'Home') next = 0;
      else if(event.key === 'End') next = tabButtons.length - 1;
      else if(event.key === 'ArrowLeft') next = (index - 1 + tabButtons.length) % tabButtons.length;
      else next = (index + 1) % tabButtons.length;
      pickDogTab(tabButtons[next].getAttribute('data-dog-tab'));
      tabButtons[next].focus();
    });
  });

  // Unread count beside Notifications: the same cached number the bell shows.
  function paintCount(count){
    var badge = document.getElementById('acctNotifCount');
    if(!badge) return;
    count = Number(count) || 0;
    badge.hidden = count <= 0;
    badge.textContent = count > 9 ? '9+' : String(count);
  }
  try { paintCount(parseInt(localStorage.getItem('dolopaws-notif-unread'), 10)); } catch(error){}
  window.addEventListener('dolopaws-notifications-changed', function(event){
    paintCount(event.detail && event.detail.unread);
  });

  window.addEventListener('hashchange', function(){
    var section = sectionFromHash();
    if(section) go(section, null, { keepAddress:true });
  });

  window.ORMAAccountArea = {
    go: go,
    current: function(){ return current; },
    sections: SECTIONS.slice()
  };

  var first = sectionFromHash();
  if(first) go(first, window.location.hash === '#vet' ? 'vet' : null, { keepAddress:true });
})();

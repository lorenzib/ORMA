// The app's "You" screen is gone (owner, 14 Dec 2026: one Journal page for the
// dog, its numbers and every walk, on every device). The plain account
// address, which used to draw it, opens the Journal; its rows live elsewhere:
// Offline maps, Notifications, Account settings and the About pages are in
// the menu. With a query or a hash the account page itself opens, as before.
(function(){
  'use strict';
  if(window.location.search || window.location.hash) return;
  window.location.replace('/journal.html');
})();

const fs = require('fs');
const path = require('path');

const mobileNav = fs.readFileSync(path.join(__dirname, 'mobile-nav.js'), 'utf8');

describe('shared navigation hardening', () => {
  test('loads the shared send-to-phone behavior on public pages', () => {
    expect(mobileNav).toContain("new URL('device-handoff.js?v=20261214-1',navigationScript.src)");
  });

  beforeEach(() => {
    localStorage.clear();
    document.body.className = '';
    document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"><a href="browse-trails.html">Trails</a></div></nav>';
    window.eval(mobileNav);
  });

  test('builds the green bar search after the logo, sending ?search= to the one Explore list', () => {
    const nav = document.querySelector('.topnav');
    const form = nav.querySelector(':scope > .topbar-search');
    expect(form).not.toBeNull();
    expect(nav.querySelector('.brand').nextElementSibling).toBe(form);
    // One Explore screen (owner, 11 Dec 2026): the list on the homepage.
    expect(form.getAttribute('action')).toBe('index.html');
    expect(form.getAttribute('method')).toBe('get');
    const view = form.querySelector('input[type="hidden"]');
    expect(view.name).toBe('view');
    expect(view.value).toBe('explore');
    // Submitting sends exactly view=explore and the search, nothing else.
    expect([...form.querySelectorAll('input')].map(field => field.name)).toEqual(['view', 'search']);
    const input = form.querySelector('input[type="search"]');
    expect(input.name).toBe('search');
    expect(input.placeholder).toBe('Search trails');
    expect(input.getAttribute('data-i18n-ph')).toBe('topbar.search.ph');
    // Only the search in the pill: no area picker (owner, 5 Dec).
    expect(form.querySelector('.topbar-area')).toBeNull();
    // No emoji in the bar: the pictures are line drawings.
    expect(form.innerHTML).not.toMatch(/\p{Extended_Pictographic}/u);
    // Rendering again (sign-in, late dictionary) never adds a second search.
    window.dispatchEvent(new CustomEvent('dolopaws-auth-changed', { detail:{ user:null } }));
    expect(nav.querySelectorAll('.topbar-search')).toHaveLength(1);
  });

  // Owner, 17 Dec 2026: the bottom tabs are the app's alone. A phone browser
  // has its own toolbar there, and no trail website stacks a second bar on it.
  test('the website has no bottom tab bar; the app keeps its four tabs', () => {
    expect(document.querySelector('.mobile-nav-toggle')).toBeNull();
    expect(document.querySelector('.site-tabbar')).toBeNull();
    expect(document.body.classList.contains('has-site-tabbar')).toBe(false);
    expect(mobileNav).toContain("if(!inApp) return;\n      tabbarMode = true;");
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const app = frame.contentWindow;
    app.localStorage.clear();
    app.document.documentElement.classList.add('orma-app');
    app.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="/">ORMA</a><div class="links"></div></nav>';
    app.eval(mobileNav);
    const bar = app.document.querySelector('.site-tabbar');
    expect(bar).not.toBeNull();
    expect([...bar.querySelectorAll('a')].map(a => a.textContent)).toEqual(['Explore', 'Saved', 'Record', 'Journal']);
    bar.querySelectorAll('a').forEach(a => expect(a.querySelector('svg')).not.toBeNull());
    // Owner, 27 Dec 2026: the same four for everyone. A guest's Saved page
    // says what to do, and the bar lights it.
    expect([...bar.querySelectorAll('a')].filter(a => a.style.display !== 'none').map(a => a.textContent))
      .toEqual(['Explore', 'Saved', 'Record', 'Journal']);
    frame.remove();
  });

  // Owner, 10 Dec 2026: no Saved for a guest anywhere, and the My walks
  // column says what works without an account.
  test('a guest footer lists what works without an account; logging in brings Saved back', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.innerHTML = `
      <nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>
      <footer class="site-footer hp-footer"><div class="hp-footer-grid">
        <div></div><div></div><div></div>
        <div><div class="hp-footer-h">My walks</div><div class="hp-footer-links">
          <a href="journal.html">My walks</a><a href="saved.html">Saved trails</a>
          <a href="downloads.html">Offline maps</a><a href="walk.html">Record a walk</a>
        </div></div>
        <div></div>
      </div></footer>`;
    isolated.eval(mobileNav);
    const doc = isolated.document;
    const shown = () => [...doc.querySelectorAll('.hp-footer-grid > div:nth-child(4) a')]
      .filter(a => a.style.display !== 'none').map(a => a.textContent);
    const heading = () => doc.querySelector('.hp-footer-grid > div:nth-child(4) > .hp-footer-h').textContent;

    expect(heading()).toBe('On the trail');
    expect(shown()).toEqual(['Offline maps', 'Record a walk', 'Draw a route', 'Log in to keep your walks']);
    // The log-in line opens the header's own dialog rather than leaving the page.
    let opened = 0;
    isolated.DoloPawsAuthUI = { openLogin(){ opened += 1; } };
    const login = doc.querySelector('[data-guest-only]');
    const event = new isolated.MouseEvent('click', { bubbles:true, cancelable:true });
    login.dispatchEvent(event);
    expect(opened).toBe(1);
    expect(event.defaultPrevented).toBe(true);

    isolated.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({ uid:'u1', name:'Eddie' }));
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-auth-changed', { detail:{ user:{ uid:'u1' } } }));
    expect(heading()).toBe('My walks');
    expect(shown()).toEqual(['My walks', 'Saved trails', 'Offline maps', 'Record a walk', 'Draw a route']);
    expect([...doc.querySelectorAll('.topnav .links > a')].map(a => a.textContent)).toContain('Saved');
  });

  // Owner, 10 Dec 2026: Saved is a member's link, so a guest's header has no Saved.
  test('a guest sees four sections and Log in, with no Saved, Record button or dog pill', () => {
    const links = document.querySelector('.topnav .links');
    expect([...links.querySelectorAll(':scope > a')].map(a => a.textContent))
      .toEqual(['Explore','Collections','Dog safety','Journal']);
    const explore = links.querySelector(':scope > a');
    expect(explore.getAttribute('href')).toBe('./?view=explore');
    expect(explore.getAttribute('data-i18n')).toBe('topbar.tab.explore');
    expect(links.querySelector('#accountBtn')).not.toBeNull();
    expect(links.querySelector('.topnav-record')).toBeNull();
    expect(links.querySelector('.nav-userwrap')).toBeNull();
  });

  test('adds a skip link that focuses the main content', () => {
    const main = document.createElement('main');
    main.id = 'testMain';
    document.body.appendChild(main);
    const skip = document.querySelector('.dp-skip-link');
    skip.dispatchEvent(new MouseEvent('click', { bubbles:true, cancelable:true }));
    expect(skip.getAttribute('href')).toBe('#testMain');
    expect(document.activeElement).toBe(main);
  });

  test('protects dynamically inserted new-tab links', async () => {
    const link = document.createElement('a');
    link.target = '_blank';
    link.href = 'https://example.com';
    document.body.appendChild(link);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(link.rel.split(/\s+/)).toContain('noopener');
  });

  test('removes the retired pre-footer promotion, including late insertions', async () => {
    const banner = document.createElement('section');
    banner.className = 'hp-prefooter';
    document.body.appendChild(banner);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(document.querySelector('.hp-prefooter')).toBeNull();
  });

  test('publishes the measured sticky-navigation offset for the guest bar', () => {
    expect(document.documentElement.style.getPropertyValue('--topnav-sticky-offset')).toMatch(/px$/);
  });

  test('adds the Alpine plants guide beside the existing dog guides', () => {
    const footer = document.createElement('div');
    footer.className = 'hp-footer-links';
    footer.innerHTML = '<a href="guides/breed-group-caveats.html">Breed group caveats</a>';
    document.body.appendChild(footer);
    window.eval(mobileNav);
    const link = footer.querySelector('a[href="guides/alpine-plants-for-dogs.html"]');
    expect(link && link.textContent).toBe('Alpine plants guide');
    expect(link.getAttribute('data-i18n')).toBe('mobile.alpinePlants');
  });

  test('shows the shared profile banner below the header for guests', () => {
    const nav = document.querySelector('.topnav');
    const banner = document.querySelector('.dog-profile-banner');

    expect(banner).not.toBeNull();
    expect(nav.nextElementSibling).toBe(banner);
    expect(banner.hidden).toBe(false);
    expect(banner.querySelector('.dog-profile-banner__kicker').textContent)
      .toBe('Personalised trail matching');
    expect(banner.querySelector('h2').textContent).toBe('Add your dog');
    expect(banner.querySelector('.dog-profile-banner__copy > p:last-child').textContent)
      .toBe('Add your dog for personalised matches. Create a free account only when you choose to save.');
    expect(banner.querySelector('a').getAttribute('href')).toBe('/?wizard=1');
  });

  test('the banner takes its words from the page dictionary, in both states, and again when i18n arrives late', () => {
    const italian = (key, vars) => {
      let s = ({
        'mobile.banner.kicker':'Abbinamento personalizzato dei sentieri',
        'hp.guest.addDog':'Aggiungi il tuo cane',
        'hp.guest.medium.sub':'Aggiungi il tuo cane per abbinamenti personalizzati. Crea un account gratuito solo quando decidi di salvare.',
        'mobile.banner.save':'Salva il profilo di {name}',
        'mobile.banner.saveCopy':'Gli abbinamenti di {name} sono pronti su questo dispositivo. Crea un account gratuito per conservare il profilo.',
      })[key] || key;
      Object.keys(vars || {}).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
      return s;
    };
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify({ name:'Pip' }));
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"><button id="accountBtn">Log in</button></div></nav>';
    isolated.eval(mobileNav);
    const banner = isolated.document.querySelector('.dog-profile-banner');
    // No dictionary yet: English.
    expect(banner.querySelector('h2').textContent).toBe('Save Pip’s profile');
    // i18n.js loads lazily on static pages and announces itself; the banner re-syncs.
    isolated.t = italian;
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-i18n-ready'));
    expect(banner.querySelector('.dog-profile-banner__kicker').textContent).toBe('Abbinamento personalizzato dei sentieri');
    expect(banner.querySelector('h2').textContent).toBe('Salva il profilo di Pip');
    expect(banner.querySelector('.dog-profile-banner__copy > p:last-child').textContent)
      .toBe('Gli abbinamenti di Pip sono pronti su questo dispositivo. Crea un account gratuito per conservare il profilo.');
    expect(banner.querySelector('.dog-profile-banner__action').textContent).toBe('Salva il profilo di Pip');
    // Without a device dog the add-dog copy is Italian too.
    isolated.localStorage.removeItem('dolopaws-pending-dog-profile');
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-profile-summary-changed', { detail:{ summary:null } }));
    expect(['Aggiungi il tuo cane', 'Salva il profilo di Pip']).toContain(banner.querySelector('h2').textContent);
  });

  test('invites a guest to save the named device profile instead of adding the dog again', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify({ name:'Eddie' }));
    const openSignup = jest.fn();
    isolated.DoloPawsAuthUI = { openSignup };
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"><button id="accountBtn">Log in</button></div></nav>';
    isolated.eval(mobileNav);

    const banner = isolated.document.querySelector('.dog-profile-banner');
    const action = banner.querySelector('.dog-profile-banner__action');
    expect(banner.hidden).toBe(false);
    expect(banner.querySelector('h2').textContent).toBe('Save Eddie’s profile');
    expect(banner.querySelector('.dog-profile-banner__copy > p:last-child').textContent)
      .toBe('Eddie’s matches are ready on this device. Create a free account to keep the profile.');
    expect(action.textContent).toBe('Save Eddie’s profile');
    expect(action.dataset.action).toBe('save-pending-dog');

    action.click();
    expect(openSignup).toHaveBeenCalledWith(expect.objectContaining({ next:'blank', title:'Save Eddie’s profile' }));
  });

  test('does not duplicate pages that provide an inline dog-profile experience', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a></nav><section data-inline-dog-profile></section>';
    isolated.eval(mobileNav);
    expect(isolated.document.querySelector('.dog-profile-banner')).toBeNull();
  });

  // Owner, 7 Dec 2026: a guest who already named their dog gets the save
  // banner on the Trails page and the homepage, in place of the size line.
  test('an inline dog line gives way to the save banner once a guest named their dog', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify({ name:'Pippy' }));
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a></nav><p data-inline-dog-profile data-save-banner-when-pending></p>';
    isolated.eval(mobileNav);
    const banner = isolated.document.querySelector('.dog-profile-banner');
    expect(banner).not.toBeNull();
    expect(banner.hidden).toBe(false);
    expect(banner.querySelector('h2').textContent).toBe('Save Pippy’s profile');
  });

  test('a guest on the homepage with a named dog sees the save banner under the bar', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify({ name:'Pippy' }));
    isolated.document.body.innerHTML = `
      <nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>
      <div class="hp-guestbar hp-guestbar--homepage">Existing guest prompt</div>`;
    isolated.eval(mobileNav);
    const banner = isolated.document.querySelector('.dog-profile-banner');
    expect(banner.hidden).toBe(false);
  });

  test('allows health guides to suppress the generic dog-profile banner', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a></nav><main data-hide-dog-profile-banner></main>';
    isolated.eval(mobileNav);
    expect(isolated.document.querySelector('.dog-profile-banner')).toBeNull();
  });

  test('shows the shared profile banner first on public flows without the standard header', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.innerHTML = `
      <main>Contribution flow</main>
      <footer><a href="../browse-trails.html">Browse all Trails</a></footer>`;
    isolated.eval(mobileNav);

    const banner = isolated.document.querySelector('.dog-profile-banner');
    expect(isolated.document.body.firstElementChild).toBe(banner);
    expect(banner.hidden).toBe(false);
    expect(banner.querySelector('a').getAttribute('href')).toBe('/?wizard=1');
  });

  test("the bar's dog button shows the dog's initials, not its photo (owner, 6 Dec)", () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({
      uid:'user-1', hasProfile:true, name:'Luna Belle', dogs:[{ id:'d1', name:'Luna Belle', photo:'https://example.com/l.jpg' }], activeDogId:'d1',
    }));
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>';
    isolated.eval(mobileNav);
    const avatar = isolated.document.querySelector('.nav-user > .nav-user-avatar');
    expect(avatar.textContent).toBe('LB');
    expect(avatar.style.backgroundImage).toBe('');
    // The Switch dog rows keep the dog's photo.
    expect(isolated.document.querySelector('.nav-dogmenu .nav-user-avatar').style.backgroundImage).toContain('l.jpg');
  });

  test('keeps the last trails opened inside the dog menu, with no Explore group', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({
      uid:'user-1', hasProfile:true, name:'Eddie', dogs:[{ id:'d1', name:'Eddie' }], activeDogId:'d1',
    }));
    isolated.localStorage.setItem('orma-recent-trails-v1', JSON.stringify([
      { id:'vag', name:'Val Gardena Trail', area:'Val Gardena', at:2 },
      { id:'mau', name:'Maurienne Trail', area:'Maurienne', at:1 },
    ]));
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>';
    isolated.eval(mobileNav);

    // Near me and All trails are scope controls; they live on the homepage
    // beside the location summary, not in a menu that duplicates them.
    const links = isolated.document.querySelector('.topnav .links');
    expect(links.querySelector('.nav-explore')).toBeNull();
    expect([...links.querySelectorAll(':scope > a:not(.topnav-record)')].map(a => a.textContent))
      .toEqual(['Explore','Collections','Dog safety','Saved','Journal']);

    // Record a walk and Draw a route are reachable from the menu, and log
    // out goes through the one dialog on the Account page.
    expect([...isolated.document.querySelectorAll('.nav-dogmenu a')].map(a => a.getAttribute('href')))
      .toEqual(expect.arrayContaining(['walk.html', 'route-planner.html']));

    // Saved, Downloaded and Recently viewed are this dog's things, under the
    // dog pill. Saved was built but never appended for a fortnight.
    const menu = isolated.document.querySelector('.nav-dogmenu');
    // Since 16 Dec 2026 Saved and Offline maps are not repeated here: Saved
    // is in the top bar and holds the offline maps.
    const menuLinks = [...menu.querySelectorAll('a')].map(a => a.getAttribute('href'));
    expect(menuLinks).not.toContain('saved.html');
    expect(menuLinks).not.toContain('downloads.html');
    const kicks = [...menu.querySelectorAll('.nav-dogmenu-kick')].map(kick => kick.textContent);
    expect(kicks).toContain('Recently viewed');
    const recent = [...menu.querySelectorAll('a')]
      .filter(a => (a.getAttribute('href') || '').startsWith('trail.html'))
      .map(a => `${a.querySelector('.nav-dogmenu-recent-name').textContent} \u2192 ${a.getAttribute('href')}`);
    expect(recent).toEqual([
      'Val Gardena Trail \u2192 trail.html?id=vag',
      'Maurienne Trail \u2192 trail.html?id=mau',
    ]);
    // The area sits under the name, not beside it.
    expect([...menu.querySelectorAll('.nav-dogmenu-recent-area')].map(area => area.textContent))
      .toEqual(['Val Gardena', 'Maurienne']);
  });

  test('shows the banner for a signed-in account without dog details', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({
      uid:'user-1', hasProfile:false, dogs:[],
    }));
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>';
    isolated.eval(mobileNav);

    expect(isolated.document.querySelector('.dog-profile-banner').hidden).toBe(false);
  });

  test('does not duplicate the homepage guest banner but appears there for a signed-in account without a dog', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.innerHTML = `
      <nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>
      <div class="hp-guestbar hp-guestbar--homepage">Existing guest prompt</div>`;
    isolated.eval(mobileNav);
    const banner = isolated.document.querySelector('.dog-profile-banner');

    expect(banner.hidden).toBe(true);
    isolated.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({
      uid:'user-1', hasProfile:false, dogs:[],
    }));
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-auth-changed', {
      detail:{ user:{ uid:'user-1' } },
    }));
    expect(banner.hidden).toBe(false);
  });

  test('hides the banner once a dog profile exists and reacts to profile changes', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({
      uid:'user-1', hasProfile:true, dogs:[{ id:'dog-1', name:'Eddie' }],
    }));
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>';
    isolated.eval(mobileNav);
    const banner = isolated.document.querySelector('.dog-profile-banner');

    expect(banner.hidden).toBe(true);
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-profile-summary-changed', {
      detail:{ summary:{ uid:'user-1', hasProfile:false, dogs:[] } },
    }));
    expect(banner.hidden).toBe(false);
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-dog-profile-saved', {
      detail:{ profile:{ id:'dog-1', name:'Eddie' } },
    }));
    expect(banner.hidden).toBe(true);
  });

  test('uses the correct dog-wizard path from nested guide and trail pages', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="../index.html">ORMA</a><div class="links"></div></nav>';
    isolated.eval(mobileNav);

    expect(isolated.document.querySelector('.dog-profile-banner a').getAttribute('href'))
      .toBe('/?wizard=1');
  });

  test('a guest adding a dog from a trail comes back to that trail, without the login it abandoned', () => {
    window.history.replaceState(null, '', '/trail.html?id=lago-di-carezza-loop&action=export-gpx#map');
    try {
      localStorage.clear();
      document.body.innerHTML = '<nav class="topnav"><a class="brand" href="/">ORMA</a><div class="links"></div></nav>';
      window.eval(mobileNav);
      expect(document.querySelector('.dog-profile-banner a').getAttribute('href'))
        .toBe('/?wizard=1&next=' + encodeURIComponent('trail.html?id=lago-di-carezza-loop#map'));
    } finally {
      window.history.replaceState(null, '', '/');
    }
  });

  test('every standard public page with the shared header loads this banner bundle', () => {
    const directories = [__dirname, path.join(__dirname, 'guides'), path.join(__dirname, 'trails')];
    const pages = directories.flatMap(directory => fs.readdirSync(directory)
      .filter(name => name.endsWith('.html'))
      .map(name => path.join(directory, name)))
      .filter(file => fs.readFileSync(file, 'utf8').includes('class="topnav"'));

    expect(pages.length).toBeGreaterThan(150);
    pages.forEach(file => {
      expect(fs.readFileSync(file, 'utf8')).toMatch(
        /src="(?:\.\.\/|\/)?mobile-nav\.js\?v=(?:20261227-1|20261214-[12]|20261211-[12]|20261210-2|20261210-1|20261207-1|20260823-[12]|20260831-1|20260901-[245]|20260905-[123]|20260908-1|20260909-1|20260910-[123]|20260916-1|20260917-1|20261006-1|20261007-1|20261030-1|20261202-70|20261201-30|20261201-53|20261204-1)"/
      );
    });
  });

  test('turns the shared footer into the focused CTA and compact navigation', () => {
    const footer = document.createElement('footer');
    footer.className = 'site-footer hp-footer';
    footer.innerHTML = `
      <div class="hp-footer-grid">
        <div><p class="hp-footer-blurb">ORMA</p><div class="hp-footer-get"><div class="hp-footer-h">Get the app</div><div class="hp-footer-apps"><button type="button" class="hp-footer-install" data-orma-install hidden>Add ORMA to your home screen</button></div><p class="hp-footer-appnote">Add ORMA to your home screen from your browser menu for a full-screen map.</p></div></div>
        <div><div class="hp-footer-h">Trails</div><div class="hp-footer-links"><a href="../browse-trails.html">Browse</a></div></div>
        <div><div class="hp-footer-h">Caring for your dog</div><div class="hp-footer-links"></div></div>
        <div><div class="hp-footer-h">Your walks</div><div class="hp-footer-links"></div></div>
        <div><div class="hp-footer-h">Company</div><div class="hp-footer-links"><a href="../privacy.html">Privacy</a><a href="../terms.html">Terms</a></div></div>
      </div>
      <div class="hp-footer-connect"><div class="hp-footer-social-row"><a href="#instagram">Instagram</a></div><a class="hp-footer-newsletter" href="../about.html">Newsletter</a></div>
      <div class="hp-footer-base"><span>© ORMA</span></div>`;
    document.body.appendChild(footer);
    window.eval(mobileNav);

    expect([...footer.querySelectorAll('.hp-footer-grid > div > .hp-footer-h')].map(item => item.textContent))
      .toEqual(['Trails','Dog safety','On the trail','ORMA']);
    expect(footer.querySelector('.hp-footer-appnote').textContent).toMatch(/Add ORMA to your home screen/);
    // No store listing exists, so there is nothing to link to. The install
    // button stays hidden until a browser offers a real prompt.
    expect(footer.querySelectorAll('.hp-footer-apps a')).toHaveLength(0);
    const install = footer.querySelector('[data-orma-install]');
    expect(install).not.toBeNull();
    expect(install.hidden).toBe(true);
    // The newsletter lane is parked, so the link pointed at About. It is gone.
    expect(footer.querySelector('.hp-footer-newsletter')).toBeNull();
    expect([...footer.querySelectorAll('.hp-footer-legal a')].map(link => link.textContent)).toEqual(['Privacy','Terms']);
    expect(footer.querySelector('.hp-footer-base > .hp-footer-social-row')).not.toBeNull();
    expect(footer.querySelector('.hp-footer-connect')).toBeNull();
  });

  test('keeps one dog-profile prompt below the personalised homepage header', () => {
    document.body.innerHTML += `
      <div id="returningCustomerHomepage">
        <header class="li-top"></header>
        <div class="li-toolbar"></div>
      </div>
      <footer class="site-footer hp-footer">
        <div class="hp-footer-grid">
          <div></div>
          <div><div class="hp-footer-links"><a href="browse-trails.html">Browse</a></div></div>
        </div>
        <div class="hp-footer-base"><span>© ORMA</span></div>
      </footer>`;
    window.eval(mobileNav);

    const banner = document.querySelector('.dog-profile-banner');
    expect(banner).not.toBeNull();
    expect(document.querySelector('#returningCustomerHomepage .li-top').nextElementSibling).toBe(banner);
    expect(document.querySelectorAll('.dog-profile-banner')).toHaveLength(1);
  });

  test('includes the dog-profile promotion in the safety library', () => {
    document.body.className = 'safety-library-page';
    const footer = document.createElement('footer');
    footer.className = 'site-footer hp-footer';
    footer.innerHTML = `
      <div class="hp-footer-grid">
        <div></div>
        <div><div class="hp-footer-links"><a href="browse-trails.html">Browse</a></div></div>
      </div>
      <div class="hp-footer-base"><span>© ORMA</span></div>`;
    document.body.appendChild(footer);
    window.eval(mobileNav);

    expect(document.querySelector('.dog-profile-banner')).not.toBeNull();
    expect(document.querySelector('.dog-profile-banner').hidden).toBe(false);
    expect(footer.dataset.focusedFooter).toBe('true');
  });

  // Owner, 11 Dec 2026: phones and the app get a menu button at the top right
  // with what a computer's bar holds. Collections and Dog safety had no place
  // in any phone menu, and a member's account was four taps away.
  const styles = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  function freshNav(pagePath, summary){
    window.history.replaceState(null, '', pagePath);
    document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>';
    if(summary) window.localStorage.setItem('dolopaws-profile-summary', JSON.stringify(summary));
    else window.localStorage.removeItem('dolopaws-profile-summary');
    window.eval(mobileNav);
    return { frame:{ remove(){ window.history.replaceState(null, '', '/'); window.localStorage.removeItem('dolopaws-profile-summary'); } },
      links: document.querySelector('.topnav .links') };
  }

  test('the phone menu button lists the sections, and a member\'s account lines', () => {
    const guest = freshNav('/collections.html', null);
    const guestMenu = guest.links.querySelector('.nav-menuwrap .nav-phonemenu');
    expect(guest.links.querySelectorAll('.nav-menubtn')).toHaveLength(1);
    expect(guestMenu.hidden).toBe(true);
    expect([...guestMenu.querySelectorAll('a')].map(a => a.getAttribute('href')))
      .toEqual(['./?view=explore', 'collections.html', 'safety-guide.html', 'journal.html', 'downloads.html', 'route-planner.html', 'walk.html']);
    // Record is a line in the menu that says where recording lives (17 Dec 2026).
    expect(guestMenu.querySelector('a[href="walk.html"]').textContent).toBe('Record a walk: get the app');
    expect(guestMenu.querySelector('[aria-current="page"]').getAttribute('href')).toBe('collections.html');
    guest.links.querySelector('.nav-menubtn').click();
    expect(guestMenu.hidden).toBe(false);
    expect(guest.links.querySelector('.nav-menubtn').getAttribute('aria-expanded')).toBe('true');
    guest.frame.remove();

    const member = freshNav('/saved.html', { name:'Eddie', dogs:[] });
    expect([...member.links.querySelectorAll('.nav-phonemenu a')].map(a => a.getAttribute('href')))
      .toEqual(['./?view=explore', 'collections.html', 'safety-guide.html', 'saved.html', 'journal.html', 'downloads.html', 'route-planner.html', 'walk.html',
        'account.html#notifications', 'account.html#details', 'account.html?logout=1']);
    member.frame.remove();

    // Only at phone width: a computer has the bar itself.
    expect(styles).toMatch(/\.nav-menuwrap\{display:none;\}/);
    expect(styles).toMatch(/@media \(max-width:700px\)\{\n  \.nav-menuwrap\{display:block;/);
  });

  test('My walks lights up in the top bar on its own page', () => {
    const page = freshNav('/journal.html', { name:'Eddie', dogs:[] });
    const current = [...page.links.querySelectorAll(':scope > a[aria-current="page"]')].map(a => a.getAttribute('href'));
    expect(current).toEqual(['journal.html']);
    page.frame.remove();
  });

  test('a member\'s phone trail page keeps the tab bar', () => {
    expect(styles).not.toContain('body.mtrail-active .site-tabbar{display:none;}');
  });

  test('a member gets one bell and the dog pill; Dog safety and notifications are in the dog menu for phones', async () => {
    // Use a fresh window so event listeners installed by earlier test runs
    // cannot manufacture duplicate renders that a real page never has.
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="index.html">ORMA</a><div class="links"></div></nav>';
    isolated.localStorage.setItem('dolopaws-profile-summary', JSON.stringify({ name:'Eddie', dogs:[] }));
    isolated.eval(mobileNav);
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-auth-changed', { detail:{ user:{ uid:'user-1' } } }));
    await new Promise(resolve => setTimeout(resolve, 0));

    const nav = isolated.document.querySelector('.topnav');
    const links = nav.querySelector('.links');
    const order = [...links.children].map(el => el.className);
    // Owner, 11 Dec 2026: a computer's bar has no Record a walk (a walk is
    // recorded on the phone); the phone menu button comes last.
    expect(order.slice(5)).toEqual(['nav-bellwrap', 'nav-userwrap', 'nav-menuwrap']);
    expect(links.querySelector('.topnav-record')).toBeNull();
    expect(nav.querySelectorAll('.nav-bellwrap')).toHaveLength(1);
    expect(nav.querySelector('.nav-user-name').textContent).toBe('Eddie');
    // Audit of 20 Dec 2026: on a phone the dog menu is the dogs only; Dog
    // safety and Notifications are in the menu button, not repeated here.
    expect(nav.querySelectorAll('.nav-dogmenu:not(.nav-phonemenu) .nav-phone-only')).toHaveLength(0);
    const deskOnly = [...nav.querySelectorAll('.nav-dogmenu:not(.nav-phonemenu) a.nav-desk-only')].map(a => a.getAttribute('href'));
    expect(deskOnly).toEqual(expect.arrayContaining(['route-planner.html', 'account.html#details']));

    const bell = nav.querySelector('.nav-bellwrap');
    expect(bell.querySelector('button').getAttribute('data-i18n-aria-label')).toBe('mobile.notifications');
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-notifications-changed', {
      detail:{ unread:3 }
    }));
    expect(bell.querySelector('.nav-bell-badge').textContent).toBe('3');
    isolated.dispatchEvent(new isolated.CustomEvent('dolopaws-notifications-changed', {
      detail:{ unread:0 }
    }));
    expect(bell.querySelector('.nav-bell-badge')).toBeNull();
  });

  // One Explore screen (owner, 11 Dec 2026): the Trails page is retired, so the
  // bar drives the list on the homepage, the only list there is.
  test('on the Explore list the bar drives the list search instead of reloading', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.dataset.homepageView = 'returning';
    isolated.document.body.innerHTML = `
      <nav class="topnav"><a class="brand" href="/">ORMA</a><div class="links"></div></nav>
      <div id="returningCustomerHomepage"><input id="liSearch" value="braies"></div>`;
    const typed = [];
    isolated.document.getElementById('liSearch').addEventListener('input', event => typed.push(event.target.value));
    isolated.eval(mobileNav);

    const form = isolated.document.querySelector('.topnav > .topbar-search');
    const input = form.querySelector('input[type="search"]');
    expect(isolated.document.body.classList.contains('topbar-drives-home-search')).toBe(true);
    input.value = 'seceda';
    input.dispatchEvent(new isolated.Event('input', { bubbles:true }));
    expect(typed).toEqual(['seceda']);
    expect(isolated.document.getElementById('liSearch').value).toBe('seceda');
    const sent = new isolated.Event('submit', { bubbles:true, cancelable:true });
    form.dispatchEvent(sent);
    expect(sent.defaultPrevented).toBe(true);
    expect(typed).toEqual(['seceda', 'seceda']);
  });

  test('on the guest homepage the same bar leaves the page and opens the Explore list', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.dataset.homepageView = 'guest';
    isolated.document.body.innerHTML = `
      <nav class="topnav"><a class="brand" href="/">ORMA</a><div class="links"></div></nav>
      <div id="returningCustomerHomepage"><input id="liSearch" value=""></div>`;
    const typed = [];
    isolated.document.getElementById('liSearch').addEventListener('input', event => typed.push(event.target.value));
    isolated.eval(mobileNav);

    const form = isolated.document.querySelector('.topnav > .topbar-search');
    const input = form.querySelector('input[type="search"]');
    input.value = 'seceda';
    input.dispatchEvent(new isolated.Event('input', { bubbles:true }));
    expect(typed).toEqual([]);
    // The form is left to submit: index.html?view=explore&search=seceda.
    let prevented = null;
    form.addEventListener('submit', event => { prevented = event.defaultPrevented; event.preventDefault(); });
    form.dispatchEvent(new isolated.Event('submit', { bubbles:true, cancelable:true }));
    expect(prevented).toBe(false);
    expect(form.getAttribute('action')).toBe('/index.html');
    expect(form.querySelector('input[name="view"]').value).toBe('explore');
  });

  test('Explore is the current section on the list, and not on a guest homepage', () => {
    const current = nav => [...nav.links.querySelectorAll(':scope > a[aria-current="page"]')].map(a => a.getAttribute('href'));
    const list = freshNav('/?view=explore', null);
    expect(current(list)).toEqual(['./?view=explore']);
    list.frame.remove();
    const member = freshNav('/index.html', { name:'Teo' });
    expect(current(member)).toEqual(['./?view=explore']);
    member.frame.remove();
    const guest = freshNav('/index.html', null);
    expect(current(guest)).toEqual([]);
    guest.frame.remove();
  });

  test('the signed-in homepage bar gets the same search after its logo', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.document.body.innerHTML = `
      <nav class="topnav"><a class="brand" href="/">ORMA</a><div class="links"></div></nav>
      <div id="returningCustomerHomepage"><header class="li-top"><a class="li-brand" href="/">ORMA</a><nav class="li-nav"></nav></header></div>`;
    isolated.eval(mobileNav);
    const top = isolated.document.querySelector('.li-top');
    expect(top.querySelector('.li-brand').nextElementSibling.className).toBe('topbar-search');
    expect(top.querySelector('.topbar-search').getAttribute('action')).toBe('/index.html');
    expect(top.querySelector('.topbar-search input[name="view"]').value).toBe('explore');
  });

  test('the iPhone app uses the same tab bar, with Trails on its map and list', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.document.documentElement.classList.add('orma-app');
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="/">ORMA</a><div class="links"></div></nav>';
    isolated.eval(mobileNav);
    const bar = isolated.document.querySelector('.site-tabbar');
    expect(bar).not.toBeNull();
    expect([...bar.querySelectorAll('a')].map(link => link.getAttribute('href').replace(/^.*\//, '')))
      .toEqual(['index.html', 'saved.html', 'walk.html', 'journal.html']);
    expect(isolated.document.body.classList.contains('app-tabs')).toBe(true);
  });

  test('the last tab is Journal, not the dog\'s name, and a member\'s phone header drops the dog button', () => {
    const frame = document.createElement('iframe');
    document.body.appendChild(frame);
    const isolated = frame.contentWindow;
    isolated.localStorage.clear();
    isolated.localStorage.setItem('dolopaws-pending-dog-profile', JSON.stringify({ name:'Pippy Belle' }));
    isolated.document.documentElement.classList.add('orma-app');
    isolated.document.body.innerHTML = '<nav class="topnav"><a class="brand" href="/">ORMA</a><div class="links"></div></nav>';
    isolated.eval(mobileNav);
    const tab = isolated.document.querySelector('.site-tab--dog');
    expect(tab.querySelector('.site-tab-text').textContent).toBe('Journal');
    expect(tab.querySelector('.site-tab-text').getAttribute('data-i18n')).toBe('topbar.tab.journalTab');
    expect(tab.querySelector('svg.topbar-icon')).not.toBeNull();
    const css = require('fs').readFileSync(require('path').join(__dirname, 'styles.css'), 'utf8');
    expect(css).toContain('body.has-site-tabbar .topnav .links .nav-userwrap{display:none;}');
  });

  test('the journal, offline trails and collections light the right tab', () => {
    expect(mobileNav).toContain("if(f === 'saved.html' || f === 'downloads.html') return 'saved';");
    expect(mobileNav).toContain("if(f === 'dog.html' || f === 'journal.html') return 'dog';");
    expect(mobileNav).toContain("return tabbarMode ? 'trails' : 'collections';");
    // Owner, 27 Dec 2026: Draw a route keeps its routes in Saved, Account
    // sits under Journal, Dog safety and its guides are part of Explore.
    expect(mobileNav).toContain("const current = file === 'walk.html' ? 'record'");
    expect(mobileNav).toContain(": file === 'route-planner.html' ? 'saved'");
    expect(mobileNav).toContain(": (file === 'account.html' || file === 'profile.html') ? 'dog'");
    expect(mobileNav).toContain(": (file === 'safety-guide.html' || guide) ? 'trails'");
    expect(mobileNav).toContain("if(f === 'route-planner.html' || f === 'walk.html') return 'trails';");
  });
});

describe('menu wording written after translation', () => {
  // i18n.js translates data-i18n once, when the page loads. A link or button
  // the menu adds later must carry its reader's words itself, or an Italian
  // reader sees "Log in" in an Italian menu (12 Nov 2026).
  test('every label the menu writes goes through copy()', () => {
    const literal = [...mobileNav.matchAll(/\.textContent\s*=\s*(['"`])([^'"`]*[A-Za-z]{2}[^'"`]*)\1/g)]
      .map(match => match[2]);
    expect(literal).toEqual([]);
  });
});

// 9 Dec 2026: on Collections the top bar read tabbarMode ahead of its
// declaration, threw, and the rest of this file never ran there.
describe('the top bar never reads tabbarMode before it exists',()=>{
  test('it is declared ahead of the first renderHeader() call',()=>{
    const src=require('fs').readFileSync(require('path').join(__dirname,'mobile-nav.js'),'utf8');
    const declared=src.indexOf('let tabbarMode = false;');
    const firstRender=src.indexOf("renderHeader(!!summary, summary && summary.name ? String(summary.name) : '');");
    expect(declared).toBeGreaterThan(-1);
    expect(firstRender).toBeGreaterThan(declared);
  });
});

// Audit 2: the dog prompt shows only where something is scored, and on
// My walks and Dog safety, where the owner asked for it on 8 and 9 Dec 2026.
describe('the dog prompt stays off pages that score nothing',()=>{
  const fs=require('fs'); const path=require('path');
  const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
  test.each(['account.html','downloads.html','settings.html','privacy.html','guides/paw-protection.html'])('%s opts out',file=>{
    expect(read(file)).toMatch(/<body data-dog-banner="off"/);
  });
  test.each(['index.html','browse-trails.html','journal.html','safety-guide.html','trail.html','compare.html','saved.html'])('%s keeps it',file=>{
    expect(read(file)).not.toContain('data-dog-banner="off"');
  });
  test('the stylesheet hides it there and keeps it to one line on a phone',()=>{
    const css=read('styles.css');
    expect(css).toContain('body[data-dog-banner="off"] .dog-profile-banner{display:none!important;}');
    expect(css).toContain('.dog-profile-banner__kicker,.dog-profile-banner h2{display:none;}');
  });
  test('the bars mark Explore while the home list is on screen', () => {
    // The bars are built before the session arrives, so they follow the list.
    expect(mobileNav).toContain("(function followExploreList(){");
    expect(mobileNav).toContain("observe(list, { attributes:true, attributeFilter:['hidden'] })");
    expect(mobileNav).toContain("document.querySelector('.site-tabbar .site-tab--trails')");
    expect(read('styles.css')).toContain('.li-nav a[aria-current="page"]{color:#fff;background:rgba(255,255,255,.12);}');
    expect(read('index.html')).toContain('<a href="./?view=explore" aria-current="page" data-i18n="topbar.tab.explore">Explore</a>');
  });
  test('a guest gets no hearts on the Explore list; a member keeps them', () => {
    // Owner, 15 Dec 2026: "hide the heart buttons for guests".
    expect(mobileNav).toContain("document.documentElement.classList.toggle('orma-guest', !member);");
    const css = read('styles.css');
    expect(css).toContain('html.orma-guest .li-saved-toggle,');
    expect(css).toContain('html.orma-guest .li-heart.save-btn{display:none!important;}');
    // Nothing hides them from a member.
    expect(css).not.toMatch(/html:not\(\.orma-guest\)[^{]*li-heart[^{]*\{display:none/);
  });
});

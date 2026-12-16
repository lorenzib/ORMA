// Owner, 14 Dec 2026: on a computer the Explore list lost half its first
// screen to stacked rows; on a phone the heading repeated the Record tab.
const fs = require('fs');
const path = require('path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

describe('Explore: a tighter top', () => {
  const css = read('homepage-editorial.css');
  const js = read('script.js');

  test('on a computer the list header rides on the filter row', () => {
    expect(js).toContain('function liTightenTop(){');
    expect(js).toContain("window.matchMedia('(min-width:1041px)')");
    expect(js).toContain('move(head, toolbar);');
    expect(js).toContain("move(document.getElementById('liCollapseTrailsBtn'), head);");
    expect(css).toContain('"chips listhead listhead"');
    expect(css).toContain('html:not(.orma-app) #returningCustomerHomepage.li-tight #liToolbar > .li-list-head{');
  });

  test('the location notice sits on the map, not in a row of its own', () => {
    expect(js).toContain("move(document.getElementById('liLocationNudge'), map);");
    expect(css).toContain('#returningCustomerHomepage.li-tight .li-map > .li-location-nudge{');
  });

  test('the app is left alone, and a narrower window puts everything back', () => {
    const fn = js.slice(js.indexOf('function liTightenTop(){'), js.indexOf('function liFillGetAppPanel('));
    expect(fn).toContain("if(document.documentElement.classList.contains('orma-app')) return;");
    expect(fn).toContain('parent.insertBefore(el, next && next.parentNode === parent ? next : null);');
    expect(fn).toContain("wide.addEventListener('change', apply)");
  });

  test('the markup keeps the header inside the list, where phones and the app use it', () => {
    const html = read('index.html');
    const list = html.slice(html.indexOf('<aside class="li-list"'), html.indexOf('id="returningTrailList"'));
    expect(list).toContain('class="li-list-head"');
  });

  test('phone website: the heading offers Draw a route, not a second Record', () => {
    const phone = css.slice(css.lastIndexOf('@media (max-width:700px){'));
    expect(phone).toContain('#liToolbar #liRecordBtn,');
    expect(phone).toContain('#liToolbar #liNewBtn{display:none;}');
    expect(phone).toContain('#liDrawRouteBtn.li-draw-route{display:inline-flex;margin-right:0;}');
  });

  test('the changed files carry a new version', () => {
    for(const page of ['index.html', 'it/index.html']){
      expect(read(page)).toContain('homepage-editorial.css?v=20261214-2');
      expect(read(page)).toContain('script.js?v=20261214-2');
    }
  });
});

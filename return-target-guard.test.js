// The ?next= return target on the account page and the log-in dialog.
// Code scanning flagged the navigation as an open redirect / XSS sink, so
// every link or navigation built from it must stay on this site: a checked
// target, behind a fixed './' prefix.
const fs = require('fs');
const path = require('path');

function loadHelpers(file){
  const src = fs.readFileSync(path.join(__dirname, file), 'utf8');
  const grab = (name) => {
    const start = src.indexOf('function ' + name + '(');
    if(start < 0) throw new Error(name + ' missing in ' + file);
    let depth = 0;
    for(let i = src.indexOf('{', start); i < src.length; i++){
      if(src[i] === '{') depth++;
      if(src[i] === '}' && --depth === 0) return src.slice(start, i + 1);
    }
    throw new Error('unbalanced ' + name);
  };
  // eslint-disable-next-line no-new-func
  return new Function(grab('safeReturnTarget') + grab('sameSiteHref')
    + 'return { safeReturnTarget, sameSiteHref };')();
}

const HOSTILE = [
  'https://evil.example/trail.html',
  '//evil.example/trail.html',
  '/\\evil.example/trail.html',
  'javascript:alert(1)//.html',
  'JaVaScRiPt:alert(1)',
  'data:text/html,<script>alert(1)</script>.html',
  '\\\\evil.example\\trail.html',
  ' https://evil.example/x.html',
  '%2F%2Fevil.example/x.html',
];

describe.each(['account.js', 'auth-ui.js'])('%s return target', (file) => {
  const { safeReturnTarget, sameSiteHref } = loadHelpers(file);

  test('hostile targets give no link at all', () => {
    HOSTILE.forEach(value => {
      expect(sameSiteHref(safeReturnTarget(value))).toBe('');
    });
  });

  test('pages on this site come back behind ./ and resolve on this origin', () => {
    const href = sameSiteHref(safeReturnTarget('trail.html?id=lago-carezza#map'));
    expect(href).toBe('./trail.html?id=lago-carezza#map');
    expect(new URL(href, 'https://www.app-orma.com/it/').origin).toBe('https://www.app-orma.com');
    expect(sameSiteHref(safeReturnTarget('/'))).toBe('/');
  });
});

test('no navigation uses a raw return target', () => {
  const account = fs.readFileSync(path.join(__dirname, 'account.js'), 'utf8');
  const auth = fs.readFileSync(path.join(__dirname, 'auth-ui.js'), 'utf8');
  expect(account).not.toMatch(/location\.(?:assign|replace)\(\s*returnTarget\s*\)/);
  expect(account).toMatch(/backHref = sameSiteHref\(returnTarget\)/);
  expect(auth).not.toMatch(/location\.(?:assign|replace)\(\s*target\s*\)/);
  expect(auth).toMatch(/location\.replace\(sameSiteHref\(target\)\)/);
});

// The About card and the step-by-step route card (owner's layout B, 9 Dec 2026).
const fs = require('fs');
const path = require('path');
const { validate, applyTrailAbout, ROW_ICONS } = require('./scripts/trail-about');
const icons = require('./orma-icons.js');
const { loadProductionTrails } = require('./scripts/load-production-trails');

const ROOT = __dirname;
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'trail-about.json'), 'utf8'));
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');

describe('data/trail-about.json', () => {
  const trails = loadProductionTrails(ROOT);

  test('every entry is a published walk and passes its own checks', () => {
    expect(validate(data, trails.map(trail => trail.id))).toEqual([]);
  });

  test('a row can only use a print icon that exists', () => {
    for(const name of ROW_ICONS) expect([name, icons.printNames.includes(name)]).toEqual([name, true]);
  });

  test('a bad row is refused rather than printed with a gap', () => {
    expect(() => applyTrailAbout([{ id:'x' }], { trails:{ x:{ rows:[{ icon:'nope', title:'A', text:'B' }] } } }))
      .toThrow(/icon "nope"/);
  });

  test('the loader puts the parts on the walk', () => {
    for(const id of Object.keys(data.trails)){
      const trail = trails.find(item => item.id === id);
      const entry = data.trails[id];
      if(entry.summary) expect(trail.about.summary).toBe(entry.summary);
      if(entry.start) expect(trail.startDetails.place).toBe(entry.start.place);
      if(entry.signs) expect(trail.signs).toEqual(entry.signs);
      if(entry.steps) expect(trail.walkSteps).toEqual(entry.steps.map(step => ({ text:step })));
    }
  });

  test('the dynamic page data carries them too', () => {
    for(const id of Object.keys(data.trails)){
      expect([id, read(`data/trail-details/${id}.js`).includes(JSON.stringify(data.trails[id].summary))]).toEqual([id, true]);
    }
  });

  test('every sentence written for the cards has its Italian', () => {
    const context = { window:{} };
    for(const id of Object.keys(data.trails)){
      require('vm').runInNewContext(read(`data/trail-text-it/${id}.js`), context);
    }
    const table = context.window.ORMA_TRAIL_TEXT_IT;
    const sentences = Object.values(data.trails).flatMap(require('./scripts/trail-about').sentencesOf);
    expect(sentences.filter(sentence => !table[sentence])).toEqual([]);
  });
});

describe('the trail page draws the two cards', () => {
  const html = require('./test-support/trail-page-source')();
  const blueprint = read('trail-blueprint.js');

  test('About this walk has a rows list and no boxed Good to know', () => {
    document.body.innerHTML = html;
    expect(document.getElementById('tpAbout').textContent.trim()).toBe('About this walk');
    expect(document.getElementById('td2AboutRows')).not.toBeNull();
    expect(blueprint).not.toContain("`<b>${esc(tx('Good to know'))}</b>");
  });

  test('one step-by-step card replaces Where to start and How to follow this route', () => {
    document.body.innerHTML = html;
    const card = document.getElementById('td2ParkingCard');
    expect(card.querySelector('.td2-kick').textContent.trim()).toBe('Your walk, step by step');
    expect(card.querySelector('ol#td2ParkingGrid')).not.toBeNull();
    expect(document.getElementById('td2GettingAroundCard')).toBeNull();
  });

  test('titles carry no icon, and print icons sit bare at the score-reasons size', () => {
    document.body.innerHTML = html;
    expect(document.querySelector('#td2ParkingCard .td2-kick svg')).toBeNull();
    expect(document.querySelector('#tpAbout svg')).toBeNull();
    expect(html).toContain('.tp-about-rows .orma-icon{width:28px;height:28px;flex:none;}');
    expect(html).not.toMatch(/\.tp-about-rows[^{]*\{[^}]*border-radius:50%/);
  });

  test('the start is step one, the signs come next, and a walk with none says so plainly', () => {
    expect(blueprint).toContain('<li class="tp-step tp-step--start">');
    expect(blueprint).toContain("tx('Look for')");
    expect(blueprint).toContain("tx('We haven’t recorded the signs on this walk yet. Follow the line on the map.')");
  });

  test('signs are plain words until confirmed, and steps name signs in their sentence', () => {
    expect(blueprint).toContain("const style = t.signs.confirmed ? esc(t.signs.kind) : 'plain';");
    expect(blueprint).not.toContain('From here, follow');
    expect(html).toContain('.tp-sign--plain{color:#2E4034;font-size:15px;}');
    const { validate } = require('./scripts/trail-about');
    expect(validate({ trails:{ x:{ signs:{ kind:'landmark', text:'Keep the lake on your right' } } } })).toHaveLength(1);
    expect(validate({ trails:{ x:{ steps:[{ text:'Cross the road.', follow:'Signposts for Faigo' }] } } })).toHaveLength(1);
    expect(validate({ trails:{ x:{ steps:['Follow the signs for Faigo. Cross the road.'] } } })).toEqual([]);
    // A walk with written steps says its signs in them, not in a chip on top.
    expect(Object.entries(data.trails).filter(([, entry]) => entry.signs && entry.steps).map(([id]) => id)).toEqual([]);
    expect(validate({ trails:{ x:{ steps:['x'.repeat(261)] } } })[0]).toMatch(/over 260/);
    // Nothing is confirmed by a photo yet: no yellow board on any walk.
    expect(Object.values(data.trails).filter(entry => entry.signs && entry.signs.confirmed)).toEqual([]);
  });

  test('a short step keeps every turn of its source, and adds nothing', () => {
    const { checkSteps } = require('./scripts/trail-about-draft');
    const guidance = { sequence:'Take the path left to Faigo, then right at the shrine to San Michele.', switches:'left to Faigo; right at the shrine; San Michele' };
    expect(checkSteps(['Take the path left to Faigo, then right at the shrine to San Michele.'], guidance)).toEqual([]);
    expect(checkSteps(['Take the path left to Faigo.'], guidance).join(' ')).toMatch(/San Michele/);
    expect(checkSteps(['Take the path left to Faigo and Malcesine, right at the shrine to San Michele.'], guidance).join(' ')).toMatch(/"Malcesine" is not in the source/);
    expect(checkSteps(['Take the path left to Faigo, then right at the shrine to San Michele; no footbridge.'], guidance).join(' ')).toMatch(/no footbridge/);
  });

  test('the bundle the browser runs carries the new card', () => {
    expect(read('trail-app.bundle.js')).toContain('(function walkSteps()');
  });
});

describe('the generated page of a walk written for the layout', () => {
  test('shows the summary, the rows and the steps, in English and Italian', () => {
    const en = read('trails/rundweg-st-magdalena.html');
    const it = read('it/trails/rundweg-st-magdalena.html');
    expect(en).toContain('class="sp-about-rows"');
    expect(en).toContain('Your walk, step by step');
    expect(en).toContain('Start at Bergerplatz');
    expect(en).not.toContain('<h2>Good to know</h2>');
    expect(it).toContain('Il percorso, passo per passo');
    expect(it).toContain('Parti da Bergerplatz');
    expect(it).toContain('Guinzaglio corto');
  });
});

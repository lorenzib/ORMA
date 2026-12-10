'use strict';
const routeGuidanceSources=require('./route-guidance-sources.js');

const fs=require('fs');
const path=require('path');
const {directionsSection}=require('./scripts/generate-trail-pages');
const {loadProductionTrails}=require('./scripts/load-production-trails');
const routeRefs=require('./trail-route-refs.js');
const {SOURCES,STEPS_BADGE,landmarkSteps}=require('./route-guidance-sources.js');

const ROOT=__dirname;
const read=file=>fs.readFileSync(path.join(ROOT,file),'utf8');
// What a reader sees: tags gone, entities decoded. The page escapes `&`, `<`,
// `>` and `"`, so comparing the raw sentence with the HTML failed on any of
// them -- an approved Geotrail Bulla publication was refused that way on every
// worker pass from 23 October, though the page showed it correctly.
const ENTITIES={'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&#39;':"'"};
const text=html=>html.replace(/<[^>]+>/g,' ').replace(/&(amp|lt|gt|quot|#39);/g,entity=>ENTITIES[entity])
  .replace(/\s+/g,' ').trim();
// A sentence as written is not HTML: nothing in it is a tag to strip.
const plain=value=>String(value).replace(/\s+/g,' ').trim();
// Directions are established by a guidance block, or -- for a walk with no
// trail numbers -- by a route-audit sentence a walker can follow.
const hasDirections=trail=>Boolean(trail.routeNumberGuidance
  ||(!routeRefs.forTrail(trail).length&&routeRefs.writtenDirections(trail).written));

/**
 * ORMA establishes four answers about following a walk, and they reached only
 * the app. The crawlable page -- the one a search engine indexes and a reader
 * arrives on -- said how far the walk was and nothing about how to walk it.
 */
describe('the directions reach the crawlable page',()=>{
  const trails=loadProductionTrails(ROOT);
  const withGuidance=trails.filter(trail=>trail.routeNumberGuidance);

  test('there are trails with established directions to show',()=>{
    expect(withGuidance.length).toBeGreaterThan(0);
  });

  test('each one gets the section, with its own sentences in it',()=>{
    for(const trail of withGuidance){
      const section=directionsSection(trail);
      const rendered=text(section);
      expect({id:trail.id,heading:rendered.startsWith('How to follow this route')})
        .toEqual({id:trail.id,heading:true});
      // A walk given step by step shows its steps in place of the Route and
      // Key turns lines, which stay in the record for the gate.
      const stepped=landmarkSteps(trail.routeNumberGuidance);
      for(const step of stepped?stepped.steps:[])
        expect({id:trail.id,step:step.text,present:rendered.includes(plain(step.text))})
          .toEqual({id:trail.id,step:step.text,present:true});
      // The start line goes when the first step already says its walk-in.
      const fields=stepped
        ?(routeGuidanceSources.startRepeatsFirstStep(trail.routeNumberGuidance.start,stepped)?[]:['start'])
        :['start','sequence','switches'];
      for(const field of fields){
        // The source sentence a value ends with is taken off the line and not
        // printed as a note (4 Dec: how ORMA knows is not the reader's concern).
        let said=plain(trail.routeNumberGuidance[field]);
        for(const source of SOURCES)for(const sentence of source.sentences){
          if(!said.includes(sentence))continue;
          said=plain(said.replace(sentence,''));
          expect({id:trail.id,field,note:rendered.includes(sentence)})
            .toEqual({id:trail.id,field,note:false});
        }
        expect({id:trail.id,field,present:rendered.includes(said)})
          .toEqual({id:trail.id,field,present:true});
      }
    }
  });

  test('a sentence with an ampersand, quotes or angle brackets is found as the reader sees it',()=>{
    const guidance={start:'Start at the church & car park ("Kirchplatz")',sequence:'Follow 4 <then> 4A',switches:"At Pufels' fork keep right"};
    const rendered=text(directionsSection({routeNumberGuidance:guidance}));
    for(const field of ['start','sequence','switches'])expect(rendered).toContain(plain(guidance[field]));
  });

  test('a start that already begins "Start" is not labelled "Start:" again',()=>{
    const section=directionsSection({routeNumberGuidance:{start:'Start at Rifugio Auronzo.',sequence:'Follow 101.',switches:'None.'}});
    expect(section).toContain('<p><b>Start</b> at Rifugio Auronzo.</p>');
    expect(text(section)).not.toMatch(/Start:\s*Start/);
    for(const trail of withGuidance)expect({id:trail.id,repeated:/Start:\s*Start/.test(text(directionsSection(trail)))})
      .toEqual({id:trail.id,repeated:false});
    // A sentence that begins otherwise keeps its label.
    expect(directionsSection({routeNumberGuidance:{start:'No official start is published.',sequence:'a',switches:'b'}}))
      .toContain('<b>Start:</b> No official start is published.');
  });

  test('the numbers shown are the ones the app shows, in the same order',()=>{
    for(const trail of withGuidance){
      const shields=[...directionsSection(trail).matchAll(/class="sp-route-ref">([^<]*)</g)]
        .map(match=>match[1]);
      expect({id:trail.id,shields}).toEqual({id:trail.id,shields:routeRefs.forTrail(trail)});
    }
  });

  test('a trail with no established directions gets no section at all',()=>{
    const none=trails.filter(trail=>!hasDirections(trail));
    // The count falls as directions are written (96 on 3 November 2026);
    // the floor only keeps the sample from being empty.
    expect(none.length).toBeGreaterThan(40);
    expect(none.map(directionsSection).filter(Boolean)).toEqual([]);
  });

  // Half a set of directions is worse than none: the reader cannot tell which
  // part is missing, and the three sentences only make sense together.
  test('a partial record is not published as directions',()=>{
    const whole={mode:'numbered',start:'Start at the car park.',
      sequence:'Follows route 20 end to end.',switches:'Stays on 20 throughout.'};
    expect(directionsSection({routeNumberGuidance:whole})).not.toBe('');
    for(const field of ['start','sequence','switches']){
      const {[field]:dropped,...partial}=whole;
      expect({field,html:directionsSection({routeNumberGuidance:partial})}).toEqual({field,html:''});
    }
    expect(directionsSection({})).toBe('');
    expect(directionsSection({routeNumberGuidance:'not an object'})).toBe('');
  });

  test('an unnumbered walk is given landmark labels, not trail-number ones',()=>{
    const landmarks=directionsSection({routeNumberGuidance:{mode:'landmarks',
      start:'Start at the square.',sequence:'Cross the fields.',switches:'Turn at the bridge.'}});
    expect(text(landmarks)).toContain('Route: Cross the fields.');
    expect(text(landmarks)).toContain('Key turns: Turn at the bridge.');
    expect(landmarks).not.toContain('Where to switch');
  });

  // A walk with no numbers, turn by turn (OPERATING_STANDARD.md, "A walk with
  // no number says how to follow it"): every step says what it rests on.
  const stepGuidance=()=>({mode:'landmarks',start:'Start at the square.',
    sequence:'Cross the fields to the bridge.',switches:'Turn left at the bridge.',
    steps:[{text:'Cross the fields.',from:[0]},{text:'At the bridge, by the mill, turn left.',from:[0,1]}],
    sources:[{tag:'tourist office',label:'The loop, step by step',authority:'Town tourist office',
      url:'https://example.org/loop',reviewedAt:'2026-10-28'},
    {tag:'map',label:'OpenStreetMap',url:'https://www.openstreetmap.org/relation/1',reviewedAt:'2026-10-28'}]});

  // Each step links quietly to the source it rests on (4 Dec): no tags after
  // the steps and no credit lines under them; the source and date are in the
  // link's title.
  test('steps are numbered, each a quiet link to its source, and replace Route and Key turns',()=>{
    const html=directionsSection({routeNumberGuidance:stepGuidance()});
    const rendered=text(html);
    expect(rendered).toContain(STEPS_BADGE);
    expect(html).toContain('<li><a class="q-src" href="https://example.org/loop" title="Directions: Town tourist office, checked 28 October 2026." rel="noopener">Cross the fields.</a></li>');
    expect(html).toContain('<li><a class="q-src" href="https://example.org/loop" title="Directions: Town tourist office, checked 28 October 2026." rel="noopener">At the bridge, by the mill, turn left.</a></li>');
    expect(html).not.toContain('sp-route-step-from');
    expect(html).not.toContain('Steps marked');
    expect(rendered).not.toContain('Route:');
    expect(rendered).not.toContain('Key turns:');
  });

  // Every step from one source: a tag after each step would say the same
  // thing three times, so the one credit line says it once, naming who
  // published the directions rather than their page's long title.
  test('a walk with one source names who published it, not their page title',()=>{
    const guidance=stepGuidance();
    guidance.steps[1].from=[0];
    guidance.sources[0].authority='Val di Fassa tourist board (APT Val di Fassa), on Outdooractive';
    const html=directionsSection({routeNumberGuidance:guidance});
    expect(html).toContain('title="Directions: Val di Fassa tourist board, checked 28 October 2026." rel="noopener">Cross the fields.</a></li>');
    expect(html).not.toContain('sp-route-step-from">');
    expect(html).not.toContain('sp-route-credit');
    expect(html).not.toContain('The loop, step by step');
    expect(html).not.toContain('Steps marked');
  });

  test('one unsourced step and the card falls back to Route and Key turns',()=>{
    const broken=[
      guidance=>{guidance.steps[1].from=[];},
      guidance=>{guidance.steps[1].from=[5];},
      guidance=>{guidance.sources[1].url='http://www.openstreetmap.org/relation/1';},
      guidance=>{delete guidance.sources[0].reviewedAt;},
      guidance=>{guidance.sources[0].tag=' ';},
      guidance=>{guidance.mode='numbered';},
    ];
    for(const [index,breakIt] of broken.entries()){
      const guidance=stepGuidance();breakIt(guidance);
      const rendered=text(directionsSection({routeNumberGuidance:guidance}));
      expect({index,steps:rendered.includes('Cross the fields.')&&!rendered.includes('Cross the fields to'),
        route:rendered.includes('Cross the fields to the bridge.')}).toEqual({index,steps:false,route:true});
    }
  });

  // A typo in a stored record would otherwise drop it back to the summary
  // lines in silence.
  test('every walk that stores steps has every step sourced',()=>{
    const stored=trails.filter(trail=>trail.routeNumberGuidance&&trail.routeNumberGuidance.steps);
    expect(stored.map(trail=>trail.id)).toContain('osm-6250300');
    expect(stored.filter(trail=>!landmarkSteps(trail.routeNumberGuidance)).map(trail=>trail.id)).toEqual([]);
  });

  // The sentence that says whether ORMA confirmed how the numbers appear on
  // local signs. The app dropped it, so the card stated a number sequence as
  // though the signage were settled.
  test('the signage caveat is printed when the record carries one',()=>{
    const guidance={mode:'numbered',start:'Start at the car park.',
      status:'The mapped route carries trail number 20; ORMA has not confirmed the signs.',
      sequence:'Follows route 20 end to end.',switches:'Stays on 20 throughout.'};
    expect(text(directionsSection({routeNumberGuidance:guidance})))
      .toContain('Trail numbers: The mapped route carries trail number 20; ORMA has not confirmed the signs.');
    // And the five walks published before the pipeline wrote it have none, so
    // their sections must not grow an empty line.
    const {status,...without}=guidance;
    expect(directionsSection({routeNumberGuidance:without})).not.toContain('Trail numbers:');
  });
});

describe('the page and the app describe the route the same way',()=>{
  const page=read('scripts/generate-trail-pages.js');
  // The app's card heading lives in trail.html (data-i18n), its lines in the blueprint.
  const blueprint=read('trail-blueprint.js')+read('trail.html');

  // Two renderers of one card. The labels are the thing a reader matches
  // between a phone and a browser tab, so they are the thing that must not
  // drift; the page was written from the blueprint and nothing kept them so.
  // Since 9 Dec (owner's layout B) the app draws one card in walking order --
  // the start, what to look for, the turns -- with no line labels. The page
  // draws the same card for a walk written for it (data/trail-about.json) and
  // keeps the labelled section for the others until they are written.
  test('both draw the step-by-step card with the same words',()=>{
    for(const words of ['Your walk, step by step','Start at {place}','Look for',
      'We haven’t recorded the signs on this walk yet. Follow the line on the map.']){
      expect({words,page:page.includes(`'${words}'`),app:blueprint.includes(`'${words}'`)||blueprint.includes(`>${words}<`)})
        .toEqual({words,page:true,app:true});
    }
  });

  test('the page keeps its labels for a walk not yet written for the card',()=>{
    for(const label of ['How to follow this route','Start','Trail numbers',
      'Trail numbers and route','Where to switch','Route','Key turns']){
      expect({label,page:page.includes(`'${label}'`)}).toEqual({label,page:true});
    }
    expect(page).toContain("guidance.mode === 'landmarks'");
  });

  test('both draw the steps from the one shared helper',()=>{
    for(const source of [page,blueprint])expect(source).toContain('landmarkSteps(');
    // Each step is a quiet link to its source on both (4 Dec).
    expect(page).toContain('step.source.url');
    expect(blueprint).toContain('step.source.url');
  });

  test('both print the signage caveat only when there is one',()=>{
    expect(page).toContain("String(guidance.status || '').trim()");
    expect(blueprint).toContain("['Status', guidance.status]");
    expect(blueprint).toContain('if (guidanceStatus && !guidanceSteps)');
  });
});

describe('the published pages carry what the record established',()=>{
  const slugs=JSON.parse(read('data/regions-manifest.json')).trailSlug;
  const trails=loadProductionTrails(ROOT);
  // A walk's address serves the app page, which draws the directions with
  // trail-blueprint.js and carries the generated words below until it does.
  const summaryPage=require('./test-support/trail-summary-page');

  test('every published trail with directions shows them on its page',()=>{
    const missing=[];
    for(const trail of trails){
      const slug=slugs[trail.id];
      if(!slug||!fs.existsSync(path.join(ROOT,'trails',`${slug}.html`)))continue;
      const html=summaryPage(slug);
      // The step card may also carry only a written start (data/trail-about.json),
      // so it counts as directions only one way: a walk with directions shows them.
      const stepCard=html.includes('Your walk, step by step');
      const shows=html.includes('How to follow this route')||stepCard;
      if(hasDirections(trail)?!shows:html.includes('How to follow this route'))missing.push(`${trail.id}: record ${
        hasDirections(trail)?'has':'has no'} directions, page ${shows?'shows':'does not show'} them`);
    }
    expect(missing).toEqual([]);
  });
});

/**
 * A walk with no trail numbers and no guidance block read "No verified numbered
 * sequence is currently recorded" while its record held written directions --
 * 222 pages on 30 October 2026. The route audit's sentence is printed when it
 * says where to start and which way to go; anything less keeps the honest note.
 */
describe('a walk without numbers shows the route audit\'s directions',()=>{
  const trails=loadProductionTrails(ROOT);
  const eligible=trails.filter(trail=>!trail.routeNumberGuidance&&!routeRefs.forTrail(trail).length
    &&routeRefs.writtenDirections(trail).written);

  test('there are such walks',()=>{
    expect(eligible.length).toBeGreaterThan(0);
  });

  test('each one gets the section, with the sentence and where it came from',()=>{
    for(const trail of eligible){
      const rendered=text(directionsSection(trail));
      expect({id:trail.id,heading:rendered.startsWith('How to follow this route'),
        sentence:rendered.includes(plain(trail.routeAudit.routeNumbers)),
        note:rendered.includes(routeRefs.AUDIT_DIRECTIONS_NOTE)})
        .toEqual({id:trail.id,heading:true,sentence:true,note:true});
    }
  });

  test('a sentence too thin to follow is not printed as directions',()=>{
    expect(directionsSection({routeAudit:{routeNumbers:'Yellow waymarks, as the tourist office states.'}})).toBe('');
    expect(routeRefs.writtenDirections({}).written).toBe(false);
    expect(routeRefs.writtenDirections({routeAudit:{routeNumbers:
      'No route number: from the car park follow the yellow signs through the underpass to the viewing platform, then walk round the lake clockwise.'}}).written).toBe(true);
  });

  test('a walk with trail numbers keeps its numbers card rather than the sentence',()=>{
    const trail=trails.find(t=>!t.routeNumberGuidance&&routeRefs.forTrail(t).length&&routeRefs.writtenDirections(t).written);
    if(trail)expect(directionsSection(trail)).toBe('');
  });

  test('the app prints the same sentence and note',()=>{
    const blueprint=read('trail-blueprint.js');
    expect(blueprint).toContain('routeRefsApi.writtenDirections(t)');
    // In the reader's language: the sentence is one of the trail's own words
    // (data/trail-text-it), printed as the walk's step (layout B, 9 Dec).
    expect(blueprint).toContain('steps = [esc(withoutNoNumber(trailWords(auditDirections.text)))];');
  });

  test('the board-walk bar counts the printed sentence as shown',()=>{
    const bar=require('./scripts/board-walk-bar');
    for(const trail of eligible)expect({id:trail.id,shown:bar.directionsOf(trail).shownOnPage})
      .toEqual({id:trail.id,shown:true});
  });
});

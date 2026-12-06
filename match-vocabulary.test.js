const fs=require('fs');
const {verdictFor,evidenceLine,confidenceLabel,CONFIDENCE_LABELS,VERDICTS,STRONG_AT,POSSIBLE_AT}=require('./match-verdict.js');
const { generatedDirectoryPattern } = require('./scripts/generated-directories');

// One trail, three answers. "Great match" on browse at 75, "Good" in the
// homepage search at 65, "Good with care" in the homepage list at 60 --
// so a trail scoring 80 said something different depending on the screen.
describe('one vocabulary for one score', () => {
  test.each([
    [92,'Strong option'],
    [85,'Strong option'],
    [80,'Good with care'],
    [60,'Good with care'],
    [59,'Low match'],
    [5,'Low match'],
  ])('a score of %s reads as "%s" everywhere', (score,label) => {
    expect(verdictFor(score).label).toBe(label);
  });

  test('the cut-offs are the engine’s own', () => {
    const engine=fs.readFileSync('scoring/recommendation-v1.js','utf8');
    expect(engine).toContain(`score >= ${STRONG_AT} ? 'strong-option'`);
    expect(engine).toContain(`score >= ${POSSIBLE_AT} ? 'possible-with-cautions'`);
  });

  test('it uses the three names the owner chose', () => {
    expect(Object.values(VERDICTS).map(entry=>entry.label))
      .toEqual(['Strong option','Good with care','Low match']);
  });

  // How scoring works once said "Good · 65–84%" and "Check · <65%", in words
  // and cut-offs no other screen used. It explains the engine, so it uses
  // the engine's.
  test('the scoring page explains the same cut-offs in the same words', () => {
    const page=fs.readFileSync('how-scoring-works.html','utf8');
    expect(page).not.toMatch(/65[–-]84|&lt;65|Great match|Ottimo abbinamento/);
    expect(page).toContain(`${STRONG_AT}%+`);
    expect(page).toContain(`${POSSIBLE_AT}–${STRONG_AT-1}%`);
    Object.values(VERDICTS).forEach(entry => expect(page).toContain(entry.label));
  });

  // The worked example once gave a 9-year-old 71%. The engine treats 8 and
  // over as a senior and scored her 8%. Each dog's line must be what the
  // engine says for the trail the page describes.
  test('the two dogs on the scoring page score what the engine gives them', () => {
    const engine=require('./scoring/recommendation-v1.js');
    const page=fs.readFileSync('how-scoring-works.html','utf8');
    const verified=Object.fromEntries(['route','water','heat','exposure','livestock','surfaceHazards','access'].map(key=>[key,'verified']));
    const trail={
      metrics:{distanceKm:12,ascentM:700,descentM:700},
      suitability:{terrainRank:1,exposure:false,heatRisk:'moderate',shadePercent:30,surfaceHazards:[],dogAccess:{status:'allowed'}},
      verification:{categories:verified},
    };
    const bruna=engine.calculateRecommendation({trail,dog:{fitness:'moderate',ageYears:6,weightKg:30,traits:{heatSensitive:true}}});
    const luna=engine.calculateRecommendation({trail,dog:{fitness:'high',ageYears:3,weightKg:18}});
    expect([bruna.score,bruna.category]).toEqual([76,'possible-with-cautions']);
    expect([luna.score,luna.category]).toEqual([95,'strong-option']);
    expect(page.match(/<small>6 years, Labrador/g)).toHaveLength(1);
    expect(page.match(/<small>6 anni, labrador/g)).toHaveLength(1);
    // Each card, in both languages: its costs add up to its total, the total
    // is the engine's score, and the chip beside it is the engine's verdict.
    const expected={bruna:{score:bruna.score,tone:'good'},luna:{score:luna.score,tone:'great'}};
    const cards=[...page.matchAll(/<div class="sc-dogcard" data-dog="(\w+)">([\s\S]*?)<\/div>\n {8}<\/div>/g)];
    expect(cards.map(card=>card[1])).toEqual(['bruna','luna','bruna','luna']);
    cards.forEach(([, dog, body]) => {
      const costs=[...body.matchAll(/<div class="sc-sum"><span>[^<]+<\/span><b>([^<]+)<\/b>/g)]
        .map(match=>match[1]).slice(1).map(cost=>Number(cost.replace('−','-')));
      const total=body.match(/sc-sum--total"><span class="sc-band-chip sc-band-chip--(\w+)">[^<]+<\/span><b[^>]*>(\d+)%/);
      expect(Number(total[2])).toBe(expected[dog].score);
      expect(100+costs.reduce((sum,cost)=>sum+cost,0)).toBe(expected[dog].score);
      expect(total[1]).toBe(expected[dog].tone);
    });
  });
});

// The part the score alone cannot carry.
describe('the engine’s verdict outranks the number', () => {
  test('a high score the engine downgraded stays downgraded', () => {
    // recommendation-v1.js: a critical unreviewed category drops a strong
    // option, and a bare score knows nothing about it.
    expect(verdictFor({score:90,category:'possible-with-cautions'}).label)
      .toBe('Good with care');
    expect(verdictFor(90).label).toBe('Strong option');
  });

  test('a prohibited route is not recommended whatever its number', () => {
    expect(verdictFor({score:99,category:'not-recommended'}).label).toBe('Low match');
  });

  test('a recommendation with no category falls back to its score', () => {
    expect(verdictFor({score:90}).label).toBe('Strong option');
  });

  test('an unusable input is never called a strong option', () => {
    [null,undefined,{},'','abc',NaN].forEach(input=>
      expect(verdictFor(input).label).toBe('Low match'));
  });

  test('the score comes back with the verdict, or null if there was none', () => {
    expect(verdictFor(72).score).toBe(72);
    expect(verdictFor({}).score).toBeNull();
  });
});

describe('both surfaces ask the same question', () => {
  const browse=fs.readFileSync('browse-trails.html','utf8');
  const home=fs.readFileSync('script.js','utf8');
  const page=fs.readFileSync('index.html','utf8');
  const guestSearch=fs.readFileSync('homepage-search.js','utf8');

  test('browse reads the engine’s recommendation, not just the score', () => {
    expect(browse).toContain('window.DoloPawsScoring.recommendTrail(');
    expect(browse).toContain('const verdict = matchVerdict(t);');
    // The old thresholds are gone.
    expect(browse).not.toContain("match >= 75 ? 'Great match'");
  });

  test('the homepage search and list both defer to it', () => {
    expect(home).toContain('window.OrmaMatchVerdict');
    expect(home).not.toContain("score >= 65 ? { color: '#C98A2E', label: 'Good' }");
  });

  test('both pages load it', () => {
    expect(page).toContain('match-verdict.js');
    expect(browse).toContain('match-verdict.js');
  });

  // The guard that used to run here read browse and the logged-in homepage and
  // stopped, which is how the guest homepage kept its own table -- with its own
  // words AND its own cut-offs -- for as long as this file has existed. A trail
  // scoring 80 was "Great match" on the first screen a visitor sees and
  // "Good with care" on every screen after it.
  test('no surface keeps a private vocabulary', () => {
    [browse,home,guestSearch].forEach(source=>{
      expect(source).not.toMatch(/'Great match'/);
      expect(source).not.toMatch(/'Check first'/);
    });
  });

  // Naming the files to check is what let this drift twice: the guard listed
  // the surfaces someone remembered, and a copy of the table in a file nobody
  // added went unnoticed for months. So the guard stopped keeping a list. It
  // reads every shipped source and fails on any file that spells out the three
  // verdicts itself, which is what a private copy of the table looks like.
  test('and nothing else in the tree spells the verdicts out', () => {
    const OWNERS = new Set([
      // The module that owns the words.
      'match-verdict.js',
      // The canonical view, which maps the engine's categories to the same
      // three labels for the trail page and the homepage explanation. It is a
      // second spelling, and the test below holds the two in agreement.
      'recommendation-decision.js',
      // How scoring works, which explains the three verdicts and their
      // cut-offs to the reader. Its own test above holds it to the module.
      'how-scoring-works.html',
      // The browse map's key, which names the three colours by the same
      // words. The test below holds its i18n keys to the verdict labels.
      'index.html',
    ]);
    // Tests name the vocabulary in order to assert on it, and nothing in a
    // test ships. Everything else is a surface.
    // The generated directories come from the shared list, so a new build
    // directory cannot leave this walker reading published copies of the very
    // files it is auditing. backoffice-data and docs are this test's own.
    const skip = new RegExp(
      `^(?:${generatedDirectoryPattern()}|backoffice-data|docs)(?:/|$)`
      + String.raw`|\.bundle\.js$|\.test\.js$|\.md$|^i18n\.js$`);
    const offenders = [];
    const walk = dir => {
      for(const entry of fs.readdirSync(dir, { withFileTypes:true })){
        const full = (dir === '.' ? entry.name : `${dir}/${entry.name}`);
        if(skip.test(full)) continue;
        if(entry.isDirectory()){ walk(full); continue; }
        if(!/\.(?:js|html)$/.test(entry.name)) continue;
        if(OWNERS.has(full)) continue;
        const source = fs.readFileSync(full, 'utf8');
        // A private table is the three labels together in one file. One of
        // them alone is prose, and prose is allowed to quote a verdict.
        const spelled = ['Strong option','Good with care','Low match']
          .filter(label => source.includes(label));
        if(spelled.length === 3) offenders.push(full);
      }
    };
    walk('.');
    expect(offenders).toEqual([]);
  });

  test('the map key uses the verdict words, in English and Italian', () => {
    const i18n = fs.readFileSync('i18n.js', 'utf8');
    // Each key appears twice: the English dictionary, then the Italian one.
    const values = key => [...i18n.matchAll(new RegExp(`'${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}': '([^']*)'`, 'g'))]
      .map(match => match[1].replace(/<i class="[^"]*"><\/i>/, ''));
    const pairs = [
      ['page.index.strong', 'recommendation.category.strong-option'],
      ['page.index.cautions', 'recommendation.category.possible-with-cautions'],
      ['page.index.notRecommended', 'recommendation.category.not-recommended'],
    ];
    for(const [mapKey, verdictKey] of pairs){
      expect(values(mapKey)).toHaveLength(2);
      expect(values(mapKey)).toEqual(values(verdictKey));
    }
  });

  test('the canonical view and the module agree, label for label', () => {
    const decision = require('./recommendation-decision.js');
    Object.keys(VERDICTS).forEach(category => {
      expect(decision.present({ category }, {}).conclusion).toBe(VERDICTS[category].label);
    });
  });

  test('the guest homepage defers to it, cut-offs and all', () => {
    expect(guestSearch).toContain('window.OrmaMatchVerdict');
    expect(guestSearch).not.toMatch(/s >= 75/);
    expect(guestSearch).not.toMatch(/s >= 55/);
  });

  test('no surface prints the number beside the verdict', () => {
    // The percentage is the verdict said twice, with a precision the evidence
    // does not have. It survived in both typeaheads after the cards dropped it.
    expect(home).not.toContain('${trail.score}%');
    expect(guestSearch).not.toContain("'<span>%</span>'");
  });
});

// A reader with no dog is scored against a default. Saying "your dog" over
// that score claims a personalisation that did not happen -- on the one line
// the reader is being asked to trust. recommendation-decision.js has had the
// honest word since it was written, and trail.html has always used it.
describe('the score says whose it is', () => {
  const browse=fs.readFileSync('browse-trails.html','utf8');
  const home=fs.readFileSync('script.js','utf8');
  const decision=require('./recommendation-decision.js');

  test('the canonical view names the default rather than the reader', () => {
    const guest=decision.present({category:'strong-option',score:90},{});
    expect(guest.breakdownFor).toBe('a medium dog');
    expect(guest.contextLabel).toBe('General view: no dog added');
    expect(guest.dogName).toBeNull();

    const named=decision.present({category:'strong-option',score:90},{dogName:'Eddie'});
    expect(named.breakdownFor).toBe('Eddie');
    expect(named.contextLabel).toBe('Recommendation for Eddie');
  });

  test('the homepage list uses one subject everywhere it labels a verdict', () => {
    expect(home).toContain("function liScoredSubject(profile)");
    expect(home).toContain("return liT('recommendation.subject.guest', 'a medium dog');");
    // The card, its reasons, the toggle, the section heading and the
    // alternatives heading all ask the same function.
    expect((home.match(/liScoredSubject\(/g)||[]).length).toBeGreaterThanOrEqual(6);
    expect(home).not.toContain("'Chosen for your dog'");
  });

  test('browse names the dog it actually scored', () => {
    expect(browse).toContain('function scoredSubjectLabel()');
    // The card no longer repeats it: the line by the page title and the map key do.
    expect(browse).toContain("bt('browse.scoredFor', 'Scored for {name}', { name: scoredSubjectName() })");
    // The claim that was there before, made of whatever was in the scorer.
    expect(browse).not.toContain('<small>FOR YOUR DOG</small>');
  });
});

// Six signals on the homepage card and five on browse, for one question. The
// percentage was the verdict said twice -- and the second time with a precision
// the evidence does not have -- while "High confidence" beside "ORMA
// route-audited" was the same statement in two vocabularies.
describe('how well a verdict is known, in one line', () => {
  // It takes the level now, not a rendered string. Deciding whether to show
  // the words used to mean matching the words, so the rule lived in one file
  // and the wording in another -- and changing the wording would have switched
  // the rule off without a word of warning.
  test('an audited route with high confidence says it once', () => {
    expect(evidenceLine({provenance:'Verified by ORMA',confidence:'high',
      checkedLabel:'Checked 3 Sep 2026'})).toBe('Verified by ORMA · Checked 3 Sep 2026');
  });

  test('a caveat earns its place and is kept', () => {
    expect(evidenceLine({provenance:'Map data, not verified',confidence:'low'}))
      .toBe('Map data, not verified · Based on partial data');
    expect(evidenceLine({provenance:'Verified by ORMA',confidence:'medium'}))
      .toBe('Verified by ORMA · Based on available trail data');
  });

  test('missing parts leave no stray separators', () => {
    expect(evidenceLine({provenance:'Mapped route'})).toBe('Mapped route');
    expect(evidenceLine({confidence:'low'})).toBe('Based on partial data');
    expect(evidenceLine({})).toBe('');
    expect(evidenceLine(null)).toBe('');
  });

  test('a level nobody set is not a caveat', () => {
    // "Confidence unavailable" used to be rendered as if it were a finding.
    expect(evidenceLine({provenance:'Mapped route',confidence:'unknown'})).toBe('Mapped route');
    expect(evidenceLine({provenance:'Mapped route',confidence:''})).toBe('Mapped route');
    expect(confidenceLabel('unknown')).toBe('');
    expect(confidenceLabel(null)).toBe('');
  });

  test('the words are the calm ones, and translatable', () => {
    expect(confidenceLabel('high')).toBe('Based on detailed trail data');
    expect(confidenceLabel('medium')).toBe('Based on available trail data');
    expect(confidenceLabel('low')).toBe('Based on partial data');
    // Confidence describes the data, not the danger: no level may read as a
    // verdict on the walk.
    Object.values(CONFIDENCE_LABELS).forEach(label => {
      expect(label).toMatch(/^Based on /);
    });
    const it = key => ({ 'recommendation.confidence.low':'In base a dati parziali' }[key] || key);
    expect(confidenceLabel('low', it)).toBe('In base a dati parziali');
  });
});

describe('the number is gone from browse', () => {
  const browse=require('fs').readFileSync('browse-trails.html','utf8');
  const home=require('fs').readFileSync('script.js','utf8');

  test('the card leads with the verdict, not a percentage', () => {
    expect(browse).toContain('<span class="tcard__verdict tcard__verdict--${tierClass}">${VERDICT_MARK[tierClass] || \'\'}${esc(tier)}');
    expect(browse).not.toContain('<strong>${match}<span>%</span></strong>');
    expect(browse).not.toContain('MATCH FOR YOUR DOG');
  });

  test('the styling that sized two digits went with it', () => {
    expect(browse).not.toContain('.simple-card__tier{');
    expect(browse).not.toContain(".simple-card__match strong span{font-size:11px;}");
  });

  test('nothing is left computing a score the card no longer shows', () => {
    expect(browse).not.toContain('const match = matchScore(t);');
    // matchScore still sorts and filters, so it stays.
    expect(browse).toContain('function matchScore(trail)');
  });

  test('confidence left the homepage verdict column for the evidence line', () => {
    expect(home).not.toContain('li-match-confidence');
    expect(home).toContain('verdict.evidenceLine({ confidence: presentation.confidence, translate: window.t })');
  });
});

describe('the verdict words follow the dictionary when one is loaded', () => {
  const italian = key => ({
    'recommendation.category.strong-option':'Ottima scelta',
    'recommendation.category.possible-with-cautions':'Con attenzione',
    'recommendation.category.not-recommended':'Poco adatta',
  })[key] || key;

  test('an explicit translator renames the verdict and leaves everything else', () => {
    const verdict = verdictFor(92, italian);
    expect(verdict.label).toBe('Ottima scelta');
    expect(verdict.category).toBe('strong-option');
    expect(verdict.color).toBe(VERDICTS['strong-option'].color);
    expect(verdictFor({score:90,category:'not-recommended'}, italian).label).toBe('Poco adatta');
  });

  test('a translator that does not know the key falls back to the English in VERDICTS', () => {
    expect(verdictFor(92, key => key).label).toBe('Strong option');
    expect(verdictFor(50, () => '').label).toBe('Low match');
  });

  test('the global dictionary is picked up without being passed', () => {
    globalThis.t = italian;
    try {
      expect(verdictFor(70).label).toBe('Con attenzione');
      expect(require('./match-verdict.js').categoryLabel('strong-option')).toBe('Ottima scelta');
    } finally {
      delete globalThis.t;
    }
    expect(verdictFor(70).label).toBe('Good with care');
  });
});

// What a match score is called, in one place.
//
// The same trail read three ways: "Great match" on browse at 75, "Good" in the
// homepage search at 65, "Possible with cautions" on the homepage list at 60.
// Three vocabularies and three sets of cut-offs for one number, so a trail
// scoring 80 gave a different answer depending on which screen you were on.
//
// Worse than the wording: browse derived its verdict from the score alone, and
// the score alone does not carry what the engine decided. recommendTrail
// downgrades a strong option to "possible with cautions" when a category ORMA
// has not reviewed is one that matters, and caps a prohibited route at 5. A
// verdict rebuilt from the number loses the first of those, so browse could
// call a trail a great match on evidence the engine had already judged too thin
// to say so.
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.OrmaMatchVerdict=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';

  // The engine's own categories, said the way a walker decides: what to do,
  // not how well the trail did.
  const VERDICTS=Object.freeze({
    'strong-option':{category:'strong-option',label:'Strong option',color:'#4A7856',tone:'great'},
    'possible-with-cautions':{category:'possible-with-cautions',label:'Good with care',color:'#A96F1D',tone:'good'},
    'not-recommended':{category:'not-recommended',label:'Low match',color:'#9C3A25',tone:'check'},
    // The day, not the trail: a storm, or heat or cold this dog should not be
    // out in (owner, 27 Dec 2026). usualLine() says what it is on other days.
    'not-recommended-today':{category:'not-recommended-today',label:'Not recommended today',color:'#9C3A25',tone:'check'},
  });

  // Matches recommendation-v1.js. Only reached when a caller has a bare score,
  // which is a caller that cannot see hard stops or unreviewed evidence.
  const STRONG_AT=85;
  const POSSIBLE_AT=60;

  function categoryForScore(score){
    const value=Number(score);
    if(!Number.isFinite(value))return 'not-recommended';
    return value>=STRONG_AT?'strong-option':value>=POSSIBLE_AT?'possible-with-cautions':'not-recommended';
  }

  // The dictionary lookup, when a page has one. i18n.js exposes `t` globally;
  // tests and the build have none, and then the English in VERDICTS stands.
  function dictionary(translate){
    if(typeof translate==='function')return translate;
    const g=typeof globalThis!=='undefined'?globalThis:null;
    return g&&typeof g.t==='function'?g.t:null;
  }

  /**
   * The words for a category, translated where a dictionary is loaded. The
   * trail page already said "Ottima scelta" through recommendation.category.*
   * while browse, compare and the homepage still said "Strong option" from the
   * English in VERDICTS: one vocabulary, two languages at once. Resolving the
   * label here, at the one place every surface reads it, keeps them together.
   */
  // A reader who picked Saturday is not asking about today.
  function anotherDayPicked(){
    const g=typeof globalThis!=='undefined'?globalThis:{};
    if(g.ORMAPlannedWalkDate){
      const now=new Date();
      return g.ORMAPlannedWalkDate!==`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    }
    const area=g.DoloPawsHomeConditions&&g.DoloPawsHomeConditions.snapshot&&g.DoloPawsHomeConditions.snapshot();
    return !!(area&&area.future);
  }

  function categoryLabel(category,translate){
    const verdict=VERDICTS[category];
    if(!verdict)return '';
    const t=dictionary(translate);
    const thatDay=category==='not-recommended-today'&&anotherDayPicked();
    if(thatDay&&!t)return 'Not recommended that day';
    if(t){
      const key=`recommendation.category.${thatDay?'not-recommended-that-day':category}`;
      const value=t(key);
      if(value&&value!==key)return value;
    }
    return verdict.label;
  }

  /**
   * The verdict for a recommendation, or for a bare score where that is all a
   * caller has. The engine's category always wins: it already accounts for a
   * prohibition and for evidence too thin to reassure on.
   */
  function verdictFor(input,translate){
    const recommendation=input&&typeof input==='object'?input:null;
    const score=recommendation
      ? (Number.isFinite(recommendation.score)?recommendation.score:null)
      : (Number.isFinite(Number(input))?Number(input):null);
    const declared=recommendation&&VERDICTS[recommendation.category]?recommendation.category:null;
    const verdict=VERDICTS[declared||categoryForScore(score)];
    return {...verdict,label:categoryLabel(verdict.category,translate),score:Number.isFinite(score)?score:null};
  }

  // "Usual match: 82%, Good with care", under a day that is ruled out. Empty
  // for every other verdict.
  function usualLine(recommendation,translate){
    const usual=recommendation&&recommendation.usual;
    if(!usual||!Number.isFinite(usual.score))return '';
    const label=categoryLabel(usual.category,translate);
    const t=dictionary(translate);
    const key='recommendation.usual';
    const value=t?t(key,{score:usual.score,label}):'';
    return value&&value!==key?value:`Usual match: ${usual.score}%, ${label}`;
  }

  // How completely a trail is known, said calmly. Confidence describes the data
  // ORMA holds, not how dangerous the walk is, so "low" must not read as a
  // warning -- missing evidence never lowers a score, it only widens what the
  // score cannot promise.
  //
  // The homepage said "High confidence / Moderate confidence / Limited data"
  // from a table of its own, untranslated, while the trail page said "Based on
  // detailed trail data" from another. Two vocabularies for one field, and one
  // of them read as a verdict on the trail rather than on the evidence.
  const CONFIDENCE_LEVELS=Object.freeze(['high','medium','low']);
  const CONFIDENCE_LABELS=Object.freeze({
    high:'Based on detailed trail data',
    medium:'Based on available trail data',
    low:'Based on partial data',
  });

  /**
   * The words for a confidence level, translated where a dictionary is loaded.
   * An unknown level has no words: a level nobody set is not "low", and saying
   * so would invent a caveat out of a missing field.
   */
  function confidenceLabel(level,translate){
    const key=String(level==null?'':level).trim().toLowerCase();
    const fallback=CONFIDENCE_LABELS[key];
    if(!fallback)return '';
    if(typeof translate==='function'){
      const value=translate(`recommendation.confidence.${key}`);
      if(value&&value!==`recommendation.confidence.${key}`)return value;
    }
    return fallback;
  }

  // How well a verdict is known, in one line instead of two.
  //
  // Confidence next to "Verified by ORMA" says the same thing twice: an
  // audited route is the confident case, so the words only earn their place
  // when they qualify it. Saying nothing where there is nothing to add is what
  // leaves room for the caveat to be noticed when there is.
  //
  // It takes the level, not a rendered string. Deciding whether to show the
  // words meant matching the words, so the rule lived in one file and the
  // wording in another, and changing the wording silently switched the rule
  // off.
  function evidenceLine(parts){
    const provenance=String(parts&&parts.provenance||'').trim();
    const level=String(parts&&parts.confidence||'').trim().toLowerCase();
    const checked=String(parts&&parts.checkedLabel||'').trim();
    const qualifies=CONFIDENCE_LEVELS.includes(level)&&level!=='high';
    const confidence=qualifies?confidenceLabel(level,parts&&parts.translate):'';
    return [provenance,confidence,checked].filter(Boolean).join(' · ');
  }

  // A card used to show the dog verdict ("Strong option") beside the trail's
  // own risk chip ("Higher risk"): two ratings that read as one verdict
  // contradicting itself. A card now carries one verdict; the trail's risk
  // becomes the reason under it, in words: the engine's first caution that
  // the card does not already say (the season has its own tag), else a plain
  // sentence for the risk level. A low-risk trail has nothing to watch here.
  const WATCH_FALLBACK=Object.freeze({
    caution:['card.watch.caution','A higher-risk trail: check the hazards before you go.'],
    moderate:['card.watch.moderate','A moderate-risk trail: read the cautions before you go.'],
  });
  function say(translate,key,fallback){
    if(typeof translate==='function'){
      const value=translate(key);
      if(value&&value!==key)return value;
    }
    return fallback;
  }
  function hazardWords(trail,opts){
    const list=Array.isArray(trail&&trail.surfaceHazards)?trail.surfaceHazards.filter(h=>typeof h==='string'&&h.trim()):[];
    if(!list.length)return '';
    const trust=opts.trust||(typeof globalThis!=='undefined'&&globalThis.DoloPawsTrailTrust);
    if(trust&&typeof trust.categoryVerified==='function'&&!trust.categoryVerified(trail,'surfaceHazards'))return '';
    const exposed=trail.exposure?list.find(h=>/drop|expos|ledge|cable|edge/i.test(h)):null;
    const pick=(exposed||list[0]).trim();
    const i18n=opts.i18n||(typeof globalThis!=='undefined'&&globalThis.DoloPawsI18n);
    const lang=i18n?(typeof i18n.lang==='function'?i18n.lang():i18n.lang):'en';
    const shown=i18n&&typeof i18n.trailText==='function'?i18n.trailText(pick):pick;
    if(!lang||lang==='en')return shown||pick;
    return shown&&shown!==pick?shown:'';
  }
  function cardWatch(trail,recommendation,options){
    const opts=options||{};
    // An Easy walk has nothing to watch. The trail level (trail-level.js)
    // decides, where loaded; the old rating stands in where it is not.
    const levels=typeof globalThis!=='undefined'&&globalThis.DoloPawsTrailLevel;
    const rank=levels?levels.rankOf(trail):null;
    const level=rank===2?'caution':rank===1?'moderate':rank===0?'low-risk':trail&&trail.safetyLevel;
    if(level!=='caution'&&level!=='moderate')return '';
    const decision=opts.decision||(typeof globalThis!=='undefined'&&globalThis.DoloPawsRecommendationDecision);
    if(recommendation&&decision&&typeof decision.present==='function'){
      const notSeason=list=>(Array.isArray(list)?list:[]).filter(entry=>!(entry&&/^trail\.season\./.test(String(entry.code||''))));
      try{
        const view=decision.present({...recommendation,
          hardStops:notSeason(recommendation.hardStops),cautions:notSeason(recommendation.cautions)},
          {translate:opts.translate||null,dogName:opts.dogName||''});
        const first=view&&Array.isArray(view.cardCautions)?String(view.cardCautions[0]||'').trim():'';
        if(first)return first;
      }catch(e){/* fall through to the plain sentence */}
    }
    // Next, the trail's own hazard words ("Narrow ledges with drop-offs"),
    // an exposed one first, but only where the reader can read them: on a
    // list page the Italian trail text is not loaded, so Italian gets the
    // plain sentence rather than an English one.
    const hazard=hazardWords(trail,opts);
    if(hazard)return hazard;
    const [key,fallback]=WATCH_FALLBACK[level];
    return say(opts.translate,key,fallback);
  }

  return {VERDICTS,STRONG_AT,POSSIBLE_AT,CONFIDENCE_LEVELS,CONFIDENCE_LABELS,
    categoryForScore,categoryLabel,verdictFor,usualLine,confidenceLabel,evidenceLine,cardWatch};
});

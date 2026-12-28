(function(){
  const root=document.getElementById('profileDesign');
  if(!root)return;
  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    const i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }
  // A number as the reader writes it (6,7 km in Italian); English is unchanged.
  function num(value){ const i18n = typeof window!=='undefined' && window.DoloPawsI18n; return i18n && typeof i18n.num==='function' ? i18n.num(value) : value; }
  const t=(key,fallback,vars)=>{
    if(!window.t)return fallback;
    const value=window.t(key,vars);
    if(value!==key)return value;
    let output=fallback;
    Object.keys(vars||{}).forEach(name=>{output=output.split('{'+name+'}').join(vars[name]);});
    return output;
  };
  const name=document.getElementById('profileName'),breed=document.getElementById('profileBreed'),age=document.getElementById('profileAge'),weight=document.getElementById('profileWeight'),dob=document.getElementById('dogDob'),ageField=document.getElementById('acctAgeBandField');
  const addMode=new URLSearchParams(window.location.search).get('mode')==='add';
  let selectedBreeds=[];
  let fitness='moderate';
  let ownerSteepness=null; // the homepage wizard's steepnessLimit, kept as saved
  const CONDITION_CODES={
    'Joint or hip issues':'joints','Back / disc history':'back','Heart condition':'cardiac',
    'Overweight':'overweight','Recovering from injury':'recovering','Impaired vision':'vision',
    'Heat sensitivity':'heat','Breathing condition':'breathing','Underweight':'underweight'
  };
  function canonicalBreeds(){return typeof DOG_BREEDS!=='undefined'?DOG_BREEDS:[];}
  // Custom listbox works consistently on desktop and mobile browsers.
  function setBreedValue(value){
    // Skip while the user is typing: mirror() runs from a MutationObserver
    // and must never clobber (or fight) live input.
    if(document.activeElement!==breed){selectedBreeds=typeof breedParts==='function'?breedParts(value):String(value||'').split(/\s+\+\s+/).filter(Boolean);breed.value='';paintBreedSelection();}
  }
  function savedBreedValue(){
    const typed=breed.value.trim();
    const values=selectedBreeds.slice();
    if(typed&&!values.includes(typed))values.push(typed);
    return values.join(' + ');
  }
  function syncBreedDraft(){
    const legacyBreed=document.getElementById('dogBreed');
    if(!legacyBreed)return;
    const value=savedBreedValue();
    if(legacyBreed.value===value)return;
    legacyBreed.value=value;
    legacyBreed.dispatchEvent(new Event('input',{bubbles:true}));
  }
  function paintBreedSelection(){
    const chips=document.getElementById('profileBreedChips');
    chips.replaceChildren(...selectedBreeds.map((value,index)=>{const chip=document.createElement('button');chip.type='button';chip.className='breed-selection-chip';chip.textContent=value+' ×';chip.setAttribute('aria-label',tx('Remove {name}',{name:value}));chip.addEventListener('click',()=>{selectedBreeds.splice(index,1);paintBreedSelection();syncBreedDraft();});return chip;}));
    paintBreedInsight();
  }
  function paintBreedInsight(){
    const card=document.getElementById('profileBreedInsight');
    const value=savedBreedValue();
    const lines=value&&typeof breedInsights==='function'?breedInsights(value):[];
    if(!value||!lines.length){card.hidden=true;return;}
    document.getElementById('profileBreedInsightTitle').textContent=selectedBreeds.length>1?tx('Heads-up for this mix'):tx('Heads-up for this breed');
    document.getElementById('profileBreedInsightCopy').textContent=lines.slice(0,2).map(line=>line.sub).join(' ');
    card.hidden=false;
  }
  (function wireBreedOptions(){
    const list=document.getElementById('profileBreedList');
    if(!list)return;
    function choose(value){
      if(!selectedBreeds.includes(value))selectedBreeds.push(value);
      breed.value='';
      list.hidden=true;
      breed.setAttribute('aria-expanded','false');
      paintBreedSelection();
      syncBreedDraft();
      breed.focus();
    }
    function paint(){
      const q=breed.value.trim();
      const values=typeof breedSuggestions==='function'?breedSuggestions(q,8):canonicalBreeds().filter(x=>x.toLowerCase().includes(q.toLowerCase())).slice(0,8);
      list.replaceChildren(...values.map(value=>{const option=document.createElement('button');option.type='button';option.className='breed-suggestion';option.setAttribute('role','option');option.textContent=value;option.addEventListener('pointerdown',event=>{event.preventDefault();choose(value);});option.addEventListener('click',()=>choose(value));return option;}));
      list.hidden=!q||!values.length;breed.setAttribute('aria-expanded',String(!list.hidden));
    }
    breed.addEventListener('input',()=>{paint();paintBreedInsight();syncBreedDraft();});breed.addEventListener('focus',paint);
    breed.addEventListener('keydown',event=>{if(event.key==='Enter'&&!list.hidden){const first=list.querySelector('button');if(first){event.preventDefault();choose(first.textContent);}}else if(event.key==='Escape'){list.hidden=true;breed.setAttribute('aria-expanded','false');}});
    breed.addEventListener('blur',()=>setTimeout(()=>{list.hidden=true;breed.setAttribute('aria-expanded','false');syncBreedDraft();},150));
  })();
  function paintName(value){
    const display=value||t('account.yourDog','Your dog');
    root.querySelectorAll('[data-profile-avatar]').forEach(el=>el.textContent=display.charAt(0).toUpperCase());
  }
  // A birthday gives the age; the age range is asked only without one.
  function syncAgeField(){ if(ageField)ageField.hidden=!!(dob&&dob.value); }
  function ageYears(){
    if(dob&&dob.value){
      const born=new Date(dob.value);
      if(!isNaN(born))return Math.max(0,(Date.now()-born.getTime())/31557600000);
    }
    return AGE_MID[age.value]??null;
  }
  function mirror(){
    const legacyName=document.getElementById('dogName'),legacyBreed=document.getElementById('dogBreed');
    const current=(legacyName&&legacyName.value)||'';
    if(document.activeElement!==name)name.value=current;
    paintName(current);
    if(legacyBreed&&legacyBreed.value)setBreedValue(legacyBreed.value);
    syncAgeField();
  }
  name.addEventListener('input',()=>{
    const legacyName=document.getElementById('dogName');
    if(legacyName){legacyName.value=name.value;legacyName.dispatchEvent(new Event('input',{bubbles:true}));}
    paintName(name.value.trim());
  });
  // Only react when authentication shows or hides the logged-in shell.
  // Watching every descendant attribute caused mirror() to observe its own
  // hidden/aria updates and spin indefinitely, freezing the account page.
  const loggedInState=document.getElementById('loggedInState');
  const observer=new MutationObserver(records=>{
    if(records.some(record=>record.attributeName==='hidden')&&!loggedInState.hidden)mirror();
  });
  observer.observe(loggedInState,{attributes:true,attributeFilter:['hidden']});
  window.addEventListener('dolopaws-account-profile-loaded',event=>{
    const p=event.detail&&event.detail.profile||{};
    mirror();
    setBreedValue(p.breed||'');
    if(p.ageBand)age.value=p.ageBand;
    if(p.weightBand)weight.value=p.weightBand;
    fitness=p.fitness||'moderate';
    ownerSteepness=p.steepnessLimit===0||p.steepnessLimit===1?p.steepnessLimit:null;
    document.querySelectorAll('[data-fitness]').forEach(x=>x.classList.toggle('on',x.dataset.fitness===fitness));
    // Before Nov 2026 this page saved "Recovering from injury" as 'injury'.
    const conditions=(Array.isArray(p.conditions)?p.conditions:[]).map(code=>code==='injury'?'recovering':code);
    root.querySelectorAll('#profileConditions input').forEach(input=>{input.checked=conditions.includes(CONDITION_CODES[input.value]);});
    updateImpact();
  });
  document.getElementById('profileFitness').addEventListener('click',e=>{const b=e.target.closest('[data-fitness]');if(!b)return;fitness=b.dataset.fitness;document.querySelectorAll('[data-fitness]').forEach(x=>x.classList.toggle('on',x===b));updateImpact();});
  document.getElementById('profileConditions').addEventListener('change',updateImpact);
  age.addEventListener('change',updateImpact);
  if(dob)dob.addEventListener('input',()=>{syncAgeField();updateImpact();});
  weight.addEventListener('change',updateImpact);
  // Same rule as the score (scoring/recommendation-v1.js), fed from this form.
  const AGE_MID={u1:0.5,'1-2':1.5,'3-4':3.5,'5-6':5.5,'7-8':7.5,'9-10':9.5,'11-12':11.5,'13plus':14};
  const WEIGHT_MID={u5:4,'5-10':7.5,'10-15':12.5,'15-20':17.5,'20-30':25,'30-40':35,'40-55':47.5,'55plus':60};
  function steepnessLimit(ignoreOwner){
    const engine=window.DoloPawsRecommendationV1;
    const conditions=[...root.querySelectorAll('#profileConditions input:checked')].map(input=>CONDITION_CODES[input.value]).filter(Boolean);
    if(!engine||typeof engine.steepnessLimit!=='function')return fitness==='low'?0:conditions.length?1:2;
    return engine.steepnessLimit({fitness,ageYears:ageYears(),weightKg:WEIGHT_MID[weight.value]??null,conditions,steepnessLimit:ignoreOwner?null:ownerSteepness});
  }
  // The distance and heat lines follow the score's own rule (scoring.js,
  // effectiveOverrides): fitness sets the day's range, then age, health, size
  // and breed shorten it (owner, 16 Dec 2026: this panel said "no cap" and
  // ignored age, heart and weight).
  function checkedConditions(){
    return [...root.querySelectorAll('#profileConditions input:checked')].map(input=>CONDITION_CODES[input.value]).filter(Boolean);
  }
  function traitsOfBreed(){
    const legacy=document.getElementById('dogBreed');
    const value=(legacy&&legacy.value)||'';
    return typeof breedTraits==='function'&&value?breedTraits(value):{};
  }
  function distanceImpact(){
    const conds=checkedConditions(),traits=traitsOfBreed(),years=ageYears(),kg=WEIGHT_MID[weight.value]??null;
    const base=fitness==='low'?5:fitness==='high'?18:10;
    let km=base;const why=[];
    if(years!=null&&(years<1||years>=11)){km*=.5;why.push(years<1?t('account.impact.whyPuppy','puppy'):t('account.impact.whySenior','age'));}
    else if(years!=null&&years>=8){km*=.75;why.push(t('account.impact.whySenior','age'));}
    if(conds.includes('cardiac')){km*=.6;why.push(t('account.impact.whyHeart','heart'));}
    if(conds.includes('joints')||conds.includes('back')||conds.includes('recovering')||traits.backRisk){km*=.75;why.push(conds.includes('recovering')&&!conds.includes('joints')&&!conds.includes('back')?t('account.impact.whyRecovering','recovering'):t('account.impact.whyJoints','joints or back'));}
    if(conds.includes('overweight')){km*=.75;why.push(t('account.impact.whyWeight','weight'));}
    if(kg!=null&&kg<5){km*=.8;why.push(t('account.impact.whyTiny','small size'));}
    return {base,km:Math.max(2,Math.round(km*10)/10),why};
  }
  function updateImpact(){
    const conds=checkedConditions(),traits=traitsOfBreed();
    const range=distanceImpact();
    document.getElementById('profileDistanceCap').textContent=t('account.impact.upTo','up to {km} km',{km:num(range.km)});
    const fitnessLabel=t('account.fitness.'+fitness,fitness.charAt(0).toUpperCase()+fitness.slice(1));
    document.getElementById('profileDistanceReason').textContent=range.why.length
      ? t('account.impact.distanceWhy','{fitness} fitness ({base} km), shorter for: {why}.',{fitness:fitnessLabel,base:range.base,why:range.why.join(', ')})
      : t('account.impact.distance','{fitness} fitness{distance}.',{fitness:fitnessLabel,distance:' ('+range.base+' km)'});
    const heatDeclared=conds.includes('heat');
    const years=ageYears(),kg=WEIGHT_MID[weight.value]??null;
    const heat=heatDeclared||conds.includes('cardiac')||conds.includes('overweight')||conds.includes('breathing')||!!traits.heatSensitive
      ||(years!=null&&(years<1||years>=12))||(kg!=null&&kg>=50);
    const steep=steepnessLimit();
    const ownerSet=ownerSteepness!==null&&steep<steepnessLimit(true);
    document.getElementById('profileTerrain').textContent=steep>=2
      ? t('account.impact.steepNone','no limit')
      : steep===1?t('account.impact.steepModerate','up to moderately steep'):t('account.impact.steepGentle','gentle slopes only');
    document.getElementById('profileTerrainReason').textContent=ownerSet
      ? t('account.impact.steepOwnerReason','Your answer to “How steep can they go?” in the dog setup.')
      : steep>=2
      ? t('account.impact.steepNoneReason','Steep paths cost no points for a fit, healthy adult dog.')
      : steep===1?t('account.impact.steepModerateReason','Age or a health condition: paths of 18% or more cost 10 points.')
      : t('account.impact.steepGentleReason','Low fitness or more than one limit: each step steeper than gentle (10% or more) costs 10 points.');
    document.getElementById('profileHeat').textContent=heat?t('account.impact.extraCautious','extra cautious'):t('account.impact.standard','standard');
    document.getElementById('profileHeatReason').textContent=heatDeclared
      ? t('account.impact.heatDeclared','Heat sensitivity is declared and always outranks breed assumptions.')
      : heat
      ? t('account.impact.heatOther','Age, size, breed or a health condition makes hot walks count more.')
      : t('account.impact.heatStandard','No heat-sensitivity condition declared.');
  }
  // Every section that belongs to the dog profile has its own Save button
  // and status line; they all run the one save below.
  const saveButtons=Array.from(document.querySelectorAll('[data-profile-save]'));
  const profileSaveStatus={
    set textContent(value){document.querySelectorAll('[data-save-status]').forEach(el=>{el.textContent=value;});},
    set hidden(value){document.querySelectorAll('[data-save-status]').forEach(el=>{el.hidden=value;});},
    style:{set color(value){document.querySelectorAll('[data-save-status]').forEach(el=>{el.style.color=value;});}}
  };
  window.addEventListener('dolopaws-account-save-result',event=>{
    const ok=!!(event.detail&&event.detail.ok);
    profileSaveStatus.textContent=ok
      ? (event.detail.addMode?t('account.dogAddedSuccess','Dog added successfully.'):t('account.profileSaved','Profile saved.'))
      : (event.detail&&event.detail.message)||t('account.saveError','Something went wrong, please try again.');
    profileSaveStatus.style.color=ok?'#2C5C34':'#9C3A25';
    profileSaveStatus.hidden=false;
  });
  function saveProfile(){
    const legacyName=document.getElementById('dogName'),legacyBreed=document.getElementById('dogBreed');
    if(legacyName){legacyName.value=name.value;legacyName.dispatchEvent(new Event('input',{bubbles:true}));}
    if(legacyBreed){legacyBreed.value=savedBreedValue();legacyBreed.dispatchEvent(new Event('input',{bubbles:true}));}
    const missing=[];
    if(!name.value.trim())missing.push({label:t('account.profile.name','name'),field:name});
    if(!savedBreedValue().trim())missing.push({label:t('account.profile.breed','breed'),field:breed});
    if(missing.length){
      const missingLabels=missing.map(item=>item.label.toLowerCase());
      const missingFields=missingLabels.length>1?tx('{first} and {second}',{first:missingLabels[0],second:missingLabels[1]}):missingLabels[0];
      profileSaveStatus.textContent=t('account.validation.required','Add your dog’s {fields} before saving.',{fields:missingFields});
      profileSaveStatus.style.color='#9C3A25';
      profileSaveStatus.hidden=false;
      // The name and breed live on the dog's Basics tab.
      if(window.ORMAAccountArea)window.ORMAAccountArea.go('dog','basics');
      missing[0].field.focus();
      return;
    }
    const conditions=Array.from(root.querySelectorAll('#profileConditions input:checked')).map(input=>CONDITION_CODES[input.value]).filter(Boolean);
    window.dispatchEvent(new CustomEvent('dolopaws-profile-design-values',{detail:{ageBand:age.value,weightBand:weight.value,fitness,conditions}}));
    const save=Array.from(document.querySelectorAll('.saveBtn')).find(b=>!b.disabled);
    if(save){
      saveButtons.forEach(button=>{button.disabled=true;});
      profileSaveStatus.textContent=t('account.saving','Saving…');
      profileSaveStatus.style.color='';
      profileSaveStatus.hidden=false;
      save.click();
    }
    mirror();
  }
  saveButtons.forEach(button=>button.addEventListener('click',saveProfile));
  updateImpact();
})();

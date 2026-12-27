// Scoring 1.11.0 (owner, 27 Dec 2026): the day's weather can rule a walk out.
// Thunderstorms stop every dog; heat follows the Vets Now walking bands; cold
// follows the RSPCA and Tufts lines; rain alone changes nothing. Sources and
// reasons: docs/architecture/SCORE-04-weather-day-rules.md.

const scoring = require('./scoring/recommendation-v1.js');
const weatherWindow = require('./trail-weather-window.js');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const breedContext = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, 'breeds-data.js'), 'utf8'), breedContext);
const breeds = { breedTraits:name => vm.runInContext(`breedTraits(${JSON.stringify(name)})`, breedContext) };

const reviewed = {
  route:'verified', water:'verified', heat:'verified', exposure:'verified',
  livestock:'verified', surfaceHazards:'verified', access:'verified',
};
// Three hours, easy ground, shaded: nothing but the day can move the match.
const easyWalk = {
  metrics:{ distanceKm:4, ascentM:100, descentM:100, durationMinutes:180 },
  suitability:{
    terrainRank:0, shadePercent:70, heatRisk:'low', exposure:false,
    surfaceHazards:[], dogAccess:{ status:'allowed' },
  },
  waypoints:[{ type:'water', status:'reviewed' }],
  verification:{ tier:'field-verified', categories:reviewed },
};
const steadyDog = { fitness:'moderate', ageYears:4, weightKg:22, conditions:[] };

// A day seen at 09:00: every hour at one temperature unless told otherwise.
function day({ temp = 15, feels, storms = [], date = '2026-07-10' } = {}){
  const hours = [];
  for(let hour = 9; hour < 24; hour += 1){
    const t = typeof temp === 'function' ? temp(hour) : temp;
    const entry = { m:hour * 60, t };
    if(feels !== undefined) entry.f = typeof feels === 'function' ? feels(hour) : feels;
    hours.push(entry);
  }
  return {
    status:'known', heatRisk:'low', date, nowMinute:9 * 60, hours,
    temperatureC:hours[0].t, dayMaxC:Math.max(...hours.map(hour => hour.t)),
    stormHours:storms.map(hour => ({ m:hour * 60, label:`${hour}:00` })),
  };
}

function run(dog, conditions, trail = easyWalk){
  return scoring.calculateRecommendation({ dog, trail, currentConditions:conditions });
}

describe('thunderstorms', () => {
  test('a storm during the walk rules the day out for every dog', () => {
    const result = run(steadyDog, day({ storms:[11] }));
    expect(result.category).toBe('not-recommended');
    expect(result.score).toBe(5);
    expect(result.hardStops.map(entry => entry.code)).toEqual(['conditions.storm.stop']);
    expect(result.todayStop).toEqual({ code:'conditions.storm.stop', usualScore:100 });
  });

  test('a storm in the hour after the walk ends still stops it', () => {
    // 09:00 to 12:00, storm at 12:00.
    expect(run(steadyDog, day({ storms:[12] })).todayStop.code).toBe('conditions.storm.stop');
  });

  test('a storm later in the day is a deadline: a caution, and never a strong option', () => {
    const result = run(steadyDog, day({ storms:[16] }));
    expect(result.todayStop).toBeNull();
    expect(result.category).toBe('possible-with-cautions');
    expect(result.score).toBe(84);
    const later = result.cautions.find(entry => entry.code === 'conditions.storm.later');
    expect(later.vars).toEqual({ time:'16:00' });
    expect(100 + result.factors.reduce((sum, factor) => sum + factor.impact, 0)).toBe(result.score);
  });

  test('a longer walk meets the same storm', () => {
    const long = { ...easyWalk, metrics:{ ...easyWalk.metrics, durationMinutes:420 } };
    expect(run(steadyDog, day({ storms:[16] }), long).todayStop.code).toBe('conditions.storm.stop');
  });

  test('an orange or red official thunderstorm warning stops the day; yellow is a note', () => {
    const warned = severity => run(steadyDog, { ...day(), warnings:[
      { id:'w1', event:'Thunderstorm Warning', severity },
    ] });
    expect(warned('severe').todayStop.code).toBe('conditions.storm.warning');
    expect(warned('extreme').todayStop.code).toBe('conditions.storm.warning');
    const yellow = warned('moderate');
    expect(yellow.todayStop).toBeNull();
    expect(yellow.score).toBe(100);
  });

  test('rain alone changes nothing (owner, 27 Dec 2026)', () => {
    const dry = run(steadyDog, day());
    const wet = run(steadyDog, { ...day(), rainMm:25, storm:false });
    expect(wet.score).toBe(dry.score);
    expect(wet.category).toBe(dry.category);
  });

  test('the forecast adapter reports thunder hours from the weather code', () => {
    const time = [...Array(24)].map((_, hour) => `2026-07-10T${String(hour).padStart(2, '0')}:00`);
    const temps = time.map(() => 18);
    const conditions = weatherWindow.currentConditions({
      currentTime:'2026-07-10T09:10', temperatureC:18, hourlyTimes:time, hourlyTemps:temps,
      altitudeDeltaC:2,
      hourly:{ time, temperature_2m:temps, apparent_temperature:temps.map(() => 16),
        weather_code:time.map((_, hour) => hour === 15 ? 95 : hour === 16 ? 99 : 61) },
    });
    expect(conditions.nowMinute).toBe(550);
    expect(conditions.stormHours.map(hour => hour.m)).toEqual([900, 960]);
    expect(conditions.hours[0]).toEqual({ m:540, t:18, f:14 });
  });
});

describe('heat, after the Vets Now walking bands', () => {
  const heatDog = { ...steadyDog, conditions:['heat'] };
  const at = (dog, temp) => run(dog, day({ temp }));

  test.each([
    [19, 100, 'strong-option'],
    [23, 100, 'strong-option'],
    [24, 90, 'strong-option'],
    [27, 90, 'strong-option'],
    [28, 75, 'possible-with-cautions'],
    [31, 75, 'possible-with-cautions'],
  ])('most dogs at %i °C score %i (%s)', (temp, score, category) => {
    const result = at(steadyDog, temp);
    expect(result.todayStop).toBeNull();
    expect(result.score).toBe(score);
    expect(result.category).toBe(category);
  });

  test('32 °C or more rules the day out for every dog', () => {
    const result = at(steadyDog, 32);
    expect(result.todayStop).toEqual({ code:'conditions.heat.stop', usualScore:100 });
    expect(result.category).toBe('not-recommended');
  });

  test.each([
    [19, 100, 'strong-option'],
    [20, 90, 'strong-option'],
    [24, 75, 'possible-with-cautions'],
    [27, 75, 'possible-with-cautions'],
  ])('a heat-sensitive dog at %i °C scores %i (%s)', (temp, score, category) => {
    const result = at(heatDog, temp);
    expect(result.todayStop).toBeNull();
    expect(result.score).toBe(score);
    expect(result.category).toBe(category);
  });

  test('28 °C or more rules the day out for a heat-sensitive dog', () => {
    expect(at(heatDog, 28).todayStop.code).toBe('conditions.heat.stop');
  });

  test('the hottest hour of the walk decides, not the afternoon after it', () => {
    // 09:00 to 12:00 stays at 22 °C; the afternoon reaches 33 °C.
    const result = run(steadyDog, day({ temp:hour => hour < 13 ? 22 : 33 }));
    expect(result.todayStop).toBeNull();
    expect(result.score).toBe(100);
  });

  test('who counts as heat-sensitive (RVC VetCompass 2020, Vets Now, Cornell, Dogs Trust)', () => {
    const sensitive = dog => run(dog, day()).effectiveDogLimits.heatSensitive;
    expect(sensitive(steadyDog)).toBe(false);
    expect(sensitive({ ...steadyDog, conditions:['breathing'] })).toBe(true);
    expect(sensitive({ ...steadyDog, weightKg:50 })).toBe(true);
    expect(sensitive({ ...steadyDog, weightKg:49 })).toBe(false);
    expect(sensitive({ ...steadyDog, ageYears:0.5 })).toBe(true);
    expect(sensitive({ ...steadyDog, ageYears:12 })).toBe(true);
    expect(sensitive({ ...steadyDog, ageYears:11 })).toBe(false);
  });

  test.each(['Greyhound', 'English Springer Spaniel', 'Golden Retriever', 'Staffordshire Bull Terrier',
    'Chow Chow', 'French Bulldog', 'Pug'])('%s carries the heat-risk mark', breed => {
    expect(breeds.breedTraits(breed).heatSensitive).toBe(true);
  });

  test('a Labrador does not', () => {
    expect(breeds.breedTraits('Labrador Retriever').heatSensitive).toBe(false);
  });
});

describe('cold, on how the walk feels', () => {
  const winter = feels => day({ temp:feels + 2, feels, date:'2026-01-15' });
  const small = { ...steadyDog, weightKg:4 };
  const husky = { ...steadyDog, traits:{ thickCoat:true } };

  test.each([
    [3, 100, null],
    [0, 100, 'conditions.cold.freezing'],
    [-9, 100, 'conditions.cold.freezing'],
    [-10, 90, 'conditions.cold.hard'],
    [-14, 90, 'conditions.cold.hard'],
    [-15, 75, 'conditions.cold.severe'],
  ])('most dogs at a feels-like of %i °C score %i', (feels, score, code) => {
    const result = run(steadyDog, winter(feels));
    expect(result.todayStop).toBeNull();
    expect(result.score).toBe(score);
    const codes = result.cautions.map(entry => entry.code).filter(entry => entry.startsWith('conditions.cold'));
    expect(codes).toEqual(code ? [code] : []);
  });

  test('a cold-sensitive dog sits one step colder, and -15 °C rules the day out', () => {
    expect(run(small, winter(-5)).score).toBe(run(small, winter(3)).score - 10);
    const bitter = run(small, winter(-12));
    expect(bitter.score).toBe(run(small, winter(3)).score - 25);
    expect(bitter.category).not.toBe('strong-option');
    expect(run(small, winter(-15)).todayStop.code).toBe('conditions.cold.stop');
  });

  test('a heavy-coated dog sits one step warmer', () => {
    expect(run(husky, winter(-12)).score).toBe(100);
    expect(run(husky, winter(-16)).score).toBe(90);
    expect(run(husky, winter(-16)).todayStop).toBeNull();
  });

  test('who counts as cold-sensitive (RSPCA, Cornell, Tufts)', () => {
    const sensitive = dog => run(dog, day()).effectiveDogLimits.coldSensitive;
    expect(sensitive(steadyDog)).toBe(false);
    expect(sensitive(small)).toBe(true);
    expect(sensitive({ ...steadyDog, traits:{ thinCoat:true } })).toBe(true);
    expect(sensitive({ ...steadyDog, ageYears:0.5 })).toBe(true);
    expect(sensitive({ ...steadyDog, ageYears:11 })).toBe(true);
    expect(sensitive({ ...steadyDog, conditions:['underweight'] })).toBe(true);
  });

  test('sore joints get a note about ice, not points', () => {
    const sore = { ...steadyDog, conditions:['joints'] };
    const mild = run(sore, winter(3));
    const frozen = run(sore, winter(-3));
    expect(frozen.score).toBe(mild.score);
    expect(frozen.cautions.map(entry => entry.code)).toContain('conditions.cold.joints');
  });

  test('above freezing the coat note stays a note', () => {
    const result = run(small, { ...winter(3), dayMaxC:4 });
    expect(result.cautions.map(entry => entry.code)).toContain('conditions.cold.small');
    expect(result.score).toBe(run(small, day()).score);
  });
});

describe('what stays the same', () => {
  test('no forecast, no change', () => {
    const none = run(steadyDog, { status:'not-provided' });
    expect(none.todayStop).toBeNull();
    expect(none.score).toBe(100);
  });

  test('every day stop keeps the breakdown adding up', () => {
    for(const conditions of [day({ storms:[10] }), day({ temp:35 }), day({ temp:-20, feels:-25 })]){
      const result = run({ ...steadyDog, weightKg:4 }, conditions);
      expect(result.todayStop).not.toBeNull();
      expect(100 + result.factors.reduce((sum, factor) => sum + factor.impact, 0)).toBe(result.score);
    }
  });
});

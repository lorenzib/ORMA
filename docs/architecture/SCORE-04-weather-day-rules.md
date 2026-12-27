# SCORE-04: the day's weather in the match (scoring 1.11.0)

Owner decision, 27 Dec 2026. The match counts the dog's build, the trail and
the day. From 1.11.0 the day can rule a walk out: the result then carries
`todayStop` and every surface says "Not recommended today" in place of "Low
match". The stop is about the day, not the trail; `todayStop.usualScore` is the
match on a day without it, and the stop's own sentence says so.

The public page (`how-scoring-works.html`, EN and IT) says what counts in plain
words and never lists points (owner, 25 Dec 2026). This file is the reference
for the numbers.

## What the engine reads

`trail-weather-window.js` turns an Open-Meteo forecast into the conditions
snapshot. Beside the older fields it now carries, for the rest of the day:

- `nowMinute`, and `hours`: `{ m, t, f }` per hour (minute of day, temperature
  and "feels like", both corrected for the trail's altitude);
- `stormHours`: `{ m, label }` for each hour whose WMO weather code is a
  thunderstorm (95, 96, 99).

The engine (`walkWeather`) reads the hours of one walk from these: it starts
now, or at 08:00 when the day has not begun, and lasts the trail's own time
(3 h when unknown). Heat is the hottest hour of the walk, cold the lowest
"feels like". A snapshot without hours falls back to the day's high and the
older low / moderate / high reading.

With no usable forecast nothing is assumed, as before.

## Thunderstorms

| Forecast or warning | Result |
| --- | --- |
| Thunderstorm at any hour of the walk, or within one hour after its end | Not recommended today, every dog |
| Thunderstorm later the same day | Caution with the hour; never a strong option (score held at 84) |
| Official thunderstorm warning, severe or extreme (orange, red) | Not recommended today, every dog |
| Official thunderstorm warning, moderate (yellow), and every other warning | A note, as before |
| Rain without thunder | No change (owner: "on a rainy day I don't think things should change") |

Why: no place outdoors is safe in a thunderstorm, and where there is a high
chance of one the advice is to stay inside (US National Weather Service). The
one-hour margin follows the 30-minute rule after the last thunder and allows
for mountain storms running early or late.

## Heat

Bands follow the Vets Now dog-walking temperature guide. A heat-sensitive dog
sits one band higher.

| Hottest hour of the walk | Most dogs | Heat-sensitive dog |
| --- | --- | --- |
| Under 20 °C | 0 | 0 |
| 20 to 23 °C | 0 | 10 |
| 24 to 27 °C | 10 | 25, never a strong option |
| 28 to 31 °C | 25, never a strong option | Not recommended today |
| 32 °C or more | Not recommended today | Not recommended today |

The trail's own heat risk and shade are still charged beside the day (the
larger of those two, and nothing on a day whose high stays under 22 °C).

Heat-sensitive, from 1.11.0:

- breed: flat-faced and heavy-coated breeds as before, plus `HEAT_RISK_BREEDS`
  in `breeds-data.js`: Greyhound, English Springer Spaniel, Golden Retriever,
  Staffordshire Bull Terrier;
- 50 kg or more; a puppy under one year; a dog of 12 or more;
- health answers: heat, heart, overweight, and the new "breathing condition";
- an owner who says the dog copes badly with heat.

A page's own override can add heat sensitivity but no longer removes what the
engine found (the legacy `scoring.js` reading does not know these rules).

## Cold

On the lowest "feels like" of the walk, which includes wind. A cold-sensitive
dog sits one step colder, a heavy-coated breed one step warmer.

| Feels like | Heavy coat | Most dogs | Cold-sensitive dog |
| --- | --- | --- | --- |
| 1 to 5 °C | 0 | 0 | Coat note (as before) |
| 0 to −9 °C | 0 | Note | 10 |
| −10 to −14 °C | Note | 10 | 25, never a strong option |
| −15 °C or colder | 10 | 25, never a strong option | Not recommended today |

Cold-sensitive: under 5 kg, a thin-coated breed, a puppy under one year, a dog
of 11 or more, or the new "underweight" answer. Sore joints add a note about
ice, not points.

The 0 °C line is the RSPCA's and the −9 °C region is Tufts'. The −15 °C line
and the point values are ORMA's own judgement: no veterinary source sets a
walking limit for cold, and the Tufts scale says a short time in cold is less
dangerous than the same time in heat, so the steps are milder than heat's.

## Sources

- Vets Now, dog-walking temperature guide (heat bands).
- Hall, Carter and O'Neill 2020, Scientific Reports 10:9128, and Animals
  10(8):1324, RVC VetCompass (breeds, bodyweight, age, exercise as the main
  trigger).
- Royal Kennel Club, Cornell Riney Canine Health Center, Dogs Trust (at-risk
  dogs in heat).
- RSPCA (risk at freezing; dogs that need a coat); Tufts Cummings School
  (coat below 15 °F); Cornell (dogs that feel cold first); Tufts Animal Care
  and Condition weather safety scale, Patronek 1998 (adjustments by dog; heat
  against cold over a short time).
- US National Weather Service and RoSPA (lightning).
- Open-Meteo forecast documentation (weather codes, apparent temperature).

## What it does not know

Humidity, sun and ground heat; a clipped coat or a dog not used to the season;
a soaked coat in the cold; snow and ice underfoot (the season labels cover
snow). Storm timing in the mountains is uncertain by an hour or more.

## Reviewed example changed

`heat-sensitive-dog-hot-day`: 75, good with care, becomes not recommended
today (the walk reaches 29 °C).

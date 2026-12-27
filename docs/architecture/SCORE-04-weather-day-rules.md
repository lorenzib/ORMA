# SCORE-04: the day's weather in the match (scoring 1.11.0)

Owner decision, 27 Dec 2026. The match counts the dog's build, the trail and
the day. From 1.11.0 the day can rule a walk out: the category is then
`not-recommended-today`, every surface says "Not recommended today", and
`usual: { score, category }` is the match on a day without it, shown beneath.
The stop is about the day, not the trail.

The public page (`how-scoring-works.html`, EN and IT) says what counts in plain
words and never lists points (owner, 25 Dec 2026). This file is the reference
for the numbers.

## What the engine reads

`trail-weather-window.js` turns an Open-Meteo forecast into the conditions
snapshot, corrected for the walk's highest point (6.5 °C per 1,000 m):

- `storm`: a thunderstorm code (95, 96, 99) at any hour of the walk or within
  one hour after its end; `stormLaterFrom` and `stormBackBy` when it comes later;
- `walkMaxC` and `feelsLikeMinC`: the hottest hour and the lowest "feels like"
  of the walk;
- `freezingRain`, `snowfallCm`, `snowDepthCm`, `gustKmh`: SCORE-01 and
  SCORING.md hold their costs.

The walk is the suggested start (which avoids storms where it can) plus the
trail's own time, 3 h when unknown. With no start time the day's high is read.

A list reads one forecast for its area. It is believed for walks within 150 km,
and its storms within 50 km; beyond that the day is unknown and changes nothing.

With no usable forecast nothing is assumed, as before.

## Thunderstorms

| Forecast or warning | Result |
| --- | --- |
| Thunderstorm at any hour of the walk, or within one hour after its end | Not recommended today, every dog |
| Thunderstorm later the same day | Caution with the hour; never a strong option |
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

The day's heat, the trail's own heat risk and its shade are one danger, so only
the largest of the three is charged. On a day whose high stays under 22 °C the
trail's own two count nothing.

Heat-sensitive, from 1.11.0:

- breed: flat-faced and heavy-coated breeds as before, plus `HEAT_RISK_BREEDS`
  in `breeds-data.js`: Greyhound, English Springer Spaniel, Golden Retriever,
  Staffordshire Bull Terrier;
- 50 kg or more; a puppy under one year; a dog of 12 or more;
- health answers: heat, heart, overweight, and the new "breathing condition";
- an owner who says the dog copes badly with heat.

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
a soaked coat in the cold. Storm timing in the mountains is uncertain by an hour or more.

## Reviewed example changed

`heat-sensitive-dog-hot-day` now reads a walk that reaches 25 °C (75, good with
care). From 28 °C the same dog is not recommended today.

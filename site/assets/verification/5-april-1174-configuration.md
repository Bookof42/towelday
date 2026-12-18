# Complete Configuration: 5 April 1174 (Julian), the 22°41′ Self-Encoding Alignment

One of the two alignments, from AD 1 to AD 3000 and across all 1,800 degree-minute coordinates, in which the elapsed span from the first to the last of three crossings matches the coordinate D°MM′ read as D hours MM minutes, within 60 seconds.

Source records: q3_q4_and_jupiter_results.json (entry "22°41′" under q4_self_encoding_AD_1_3000.all_hits_le_60s) and scan_all_1800_coords.py. Recomputed independently with check_5_april_1174.py (output in check_5_april_1174_output.json) using the same pyswisseph 2.10.03, FLG_SWIEPH and ephe/ setup. The recomputation reproduces the stored crossing times to the hundredth of a second.

## Calendar

* The script reports these dates in the **Julian calendar**, which was the calendar in civil use in 1174 (jd_to_date_str uses the Julian calendar for every Julian Day before 2299160.5, that is, before 15 October 1582).
* The same instants on the **proleptic Gregorian calendar** fall 7 days later.
* Times are Universal Time (UT). Historical times before time zones are UT, not clock time at any place.

## Crossings

| Order | Body | Target (apparent geocentric tropical longitude of date) | Longitude at crossing | Julian calendar (as reported) | Proleptic Gregorian | Julian Day UT | Julian Day TT | ΔT (TT minus UT) | Speed |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Saturn | 22°41′00″ Aries | 22°41′00.0000″ Aries (22.6833333°) | 5 April 1174, 08:38:16.92 UT | 12 April 1174, 08:38:16.92 UT | 2149955.8599181 | 2149955.8699477 | 866.55 s | +0.1287°/day (direct) |
| 2 | Moon | 22°41′00″ Taurus | 22°41′00.0000″ Taurus (52.6833333°) | 5 April 1174, 20:20:30.15 UT | 12 April 1174, 20:20:30.15 UT | 2149956.3475712 | 2149956.3576007 | 866.55 s | +13.6288°/day |
| 3 | Sun | 22°41′00″ Aries | 22°41′00.0000″ Aries (22.6833333°) | 6 April 1174, 07:19:27.81 UT | 13 April 1174, 07:19:27.81 UT | 2149956.8051830 | 2149956.8152125 | 866.55 s | +0.9729°/day |

Each longitude at its crossing is the target to within 0.00001 arcsecond, the accuracy of the root finder.

Context: the Sun and Saturn were in conjunction at 6 April 1174, 10:47:00.44 UT Julian (13 April 1174 proleptic Gregorian), Julian Day 2149956.9493107 UT, at 22°49′24.75″ Aries.

## Elapsed span

* Definition: time from the earliest to the latest of the three crossings, here Saturn to Sun.
* Span: **81,670.886 seconds = 22h 41m 10.89s**
* Target read from the coordinate 22°41′: 22h 41m 00s = 81,660 seconds
* Offset: **+10.89 seconds** (the span is 10.89 seconds longer than 22h 41m 00s)
* The alignment begins on 5 April 1174 Julian and ends on 6 April 1174 Julian.

## How it was found

* scan_all_1800_coords.py located all 2,898 conjunctions of the Sun and Saturn from 1 January AD 1 (Julian) to 1 January AD 3001 (Gregorian).
* Around each conjunction it tested every whole arcminute within 0.35°. For coordinate D°MM′ of sign k, it solved for the Sun and Saturn crossing D°MM′ of sign k and the Moon crossing D°MM′ of the following sign.
* It kept events whose elapsed span was within 60 seconds of D hours MM minutes. Two events qualified: this one (+10.89 s) and First Towel Day, 25 May 2001 (+31.28 s).
* Completeness check recorded by the script: the largest offset between a conjunction longitude and a qualifying coordinate was 0.14021°, well inside the 0.35° search width.

## Notes

* Elapsed spans depend on differences of time, so the uncertainty of ΔT in the twelfth century affects the absolute clock times far more than the span itself.
* This is an empirical count for a stated definition and window. See the note on empirical rarity and statistical significance in README.md.

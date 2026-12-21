# Methodology: First Towel Day 4°20′ Verification

This document is an audit guide for the First Towel Day (25 May 2001) verification in this repository. It separates what the ephemeris computations establish from what remains open or interpretive, and it lists the commands that reproduce every table. Every number below comes from a JSON file in this repository and can be regenerated with the commands in section 3.

All counts are empirical ephemeris frequencies under stated criteria. They are not probabilities of intention, and they are not probabilities of the calendar date.

## 1. What the ephemeris establishes

### 1.1 Data, models, and conventions

- **Ephemeris:** Swiss Ephemeris through pyswisseph, with the flag FLG_SWIEPH on every position call. Each script stops if Swiss Ephemeris falls back to another model.
- **Data files:** 30 Swiss Ephemeris .se1 files (15 planet files and 15 Moon files), covering 5400 BCE to AD 3600. Their headers record “based on JPL Ephemeris DE441”. SHA-256 checksums are in [verification/ephe-sha256.txt](verification/ephe-sha256.txt).
- **Independent cross-check:** for 25 May 2001 only, Skyfield with NASA JPL DE440s. Skyfield minus Swiss Ephemeris gives Saturn +0.0375 s, Moon −0.0286 s, Sun −0.0097 s, and an elapsed span of 4 h 20 m 31.24 s against 4 h 20 m 31.28 s (difference −0.047 s). See [verification/towel_day_and_elon.json](verification/towel_day_and_elon.json) and section 5 of [verification/README.md](verification/README.md).
- **Positions:** apparent geocentric tropical ecliptic longitude of date. Crossing times are found by numerical root finding, not read from rounded charts.
- **Calendar:** Julian calendar before 15 October 1582 and Gregorian after, as described in section 3 of [verification/README.md](verification/README.md). Years before AD 1 use historical numbering (no year 0).

### 1.2 Search space of the 8,000-year headline test

| Item | Value |
|---|---|
| Time range | 5000 BCE to AD 3000 (8,000 years) |
| Coordinate | 4°20′ of any zodiac sign |
| Bodies | Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune (9) |
| Unordered triplets searched | C(9, 3) = 84 |
| Signs permitted | all 12, in any order, for the “any signs, any order” tier |
| Baseline window | elapsed span ≤ 261.0 min (4 h 21 m) |
| Narrow clock window | 260.0 ≤ span < 261.0 min (4 h 20 m 00.00 s through 4 h 20 m 59.99 s) |
| Adjacent-sign role pattern | two bodies at 4°20′ of sign k, and the Moon at 4°20′ of the next sign, (k + 1) mod 12 |

The elapsed span is the time from the first to the last of the three crossings.

### 1.3 Look-elsewhere tiers

8,000-year headline test (5000 BCE to AD 3000), from [verification/results/headline_8000yr_420_4h20m.json](verification/results/headline_8000yr_420_4h20m.json):

| Test at 4°20′ | Span ≤ 4 h 21 min | Span 4 h 20 m XX s |
|---|---|---|
| Sun + Moon + Saturn, adjacent-sign role pattern | 1 | 1 |
| Any 3 of the 9 bodies, adjacent-sign role pattern | 26 | 1 |
| Any 3 of the 9 bodies, any signs, any order | 799 | 5 |

The five narrow events, any signs and any order:

| Date | Crossings in time order | Elapsed span | Adjacent-sign role pattern |
|---|---|---|---|
| 20 July 4445 BCE | Venus Leo, Mercury Cancer, Moon Libra | 4 h 20 m 05.89 s | no |
| 29 May 2935 BCE | Moon Taurus, Mercury Gemini, Venus Aries | 4 h 20 m 09.26 s | no |
| 10 September 1450 BCE | Venus Leo, Sun Virgo, Moon Gemini | 4 h 20 m 26.53 s | no |
| 14 October AD 1208 | Uranus Virgo, Venus Libra, Moon Sagittarius | 4 h 20 m 44.22 s | no |
| 25 May 2001 | Saturn Gemini, Moon Cancer, Sun Gemini | 4 h 20 m 31.28 s | yes |

The same test restricted to AD 1 to AD 3000, and the all-coordinates baseline over the 1,800 degree-minute marks in AD 1 to AD 3000, are reported in the README. In that 3,000-year all-coordinates baseline, looser conditions produce many hits: any three bodies, any signs, any order, at any coordinate, within 261 min gives 559,679 hits. The rarity reported here belongs to the stated combination of coordinate, geometry, and clock window, and it weakens as those conditions are relaxed.

### 1.4 Body-frequency baseline across the 799 comparable events

From [verification/results/body_frequency_analysis.json](verification/results/body_frequency_analysis.json). The baseline is the 799 events in which any three of the nine bodies cross 4°20′ within 261 min, in 5000 BCE to AD 3000.

Single bodies:

| Body | Events | Share of 799 | In the five 4 h 20 m XX s events |
|---|---|---|---|
| Moon | 770 | 96.37% | 5 |
| Mercury | 425 | 53.19% | 2 |
| Venus | 423 | 52.94% | 4 |
| Sun | 336 | 42.05% | 2 |
| Mars | 291 | 36.42% | 0 |
| Jupiter | 72 | 9.01% | 0 |
| Saturn | 35 | 4.38% | 1 |
| Uranus | 27 | 3.38% | 1 |
| Neptune | 18 | 2.25% | 0 |

Selected pairs:

| Pair | Events | Share of 799 | In the five 4 h 20 m XX s events |
|---|---|---|---|
| Moon + Mercury | 406 | 50.81% | 2 |
| Moon + Venus | 401 | 50.19% | 4 |
| Moon + Sun | 322 | 40.30% | 2 |
| Moon + Mars | 271 | 33.92% | 0 |
| Moon + Saturn | 33 | 4.13% | 1 |
| Sun + Saturn | 13 | 1.63% | 1 |

Triplets: 37 of the 84 possible triplets appear in the baseline. The most frequent is Moon + Mercury + Venus (162, 20.28%). Sun + Moon + Saturn appears 12 times (1.50%), tenth among the observed triplets.

Read plainly: the Moon appears in nearly every baseline event, and the Moon with Venus in about half, which follows from the speed of these bodies. The Moon in all five narrow events, and Moon + Venus in the four earlier ones, are therefore ordinary outcomes. Saturn appears in 35 of 799 baseline events (4.38%), and the adjacent-sign role pattern in 26 of 799 (3.25%). Among the five narrow events, Saturn and the adjacent-sign role pattern occur together only on 25 May 2001.

### 1.5 Descriptive binomial and hypergeometric comparisons

These compare the five narrow events with the 799-event baseline. The binomial figures treat the five events as independent draws with the baseline fraction. The hypergeometric figures draw five events without replacement from the 799, which matches the fact that the five narrow events are a subset of the 799.

| Feature | In the five narrow events | Baseline | Binomial | Hypergeometric |
|---|---|---|---|---|
| Moon present | 5 of 5 | 770 / 799 (96.37%) | P(X = 5) = 0.831 | P(X = 5) = 0.831 |
| Moon + Venus present | 4 of 5 | 401 / 799 (50.19%) | P(X ≥ 4) = 0.190 | P(X ≥ 4) = 0.189 |
| Saturn present | 1 of 5 | 35 / 799 (4.38%) | P(X ≥ 1) = 0.201 | P(X ≥ 1) = 0.201 |
| Sun + Moon + Saturn | 1 of 5 | 12 / 799 (1.50%) | P(X ≥ 1) = 0.0729 | P(X ≥ 1) = 0.0730 |
| Adjacent-sign role pattern | 1 of 5 | 26 / 799 (3.25%) | P(X ≥ 1) = 0.152 | P(X ≥ 1) = 0.153 |

**Caveat.** These binomial and hypergeometric figures are descriptive approximations, not formal significance tests. They assume independent, identically distributed draws from a constant baseline fraction, which the five narrow events are not known to be. The narrow events were found after the fact, and the features compared were chosen after looking at them, so the figures are not corrected for that selection.

**Conditional frequencies.** Every body, pair, and triplet rate above is an empirical ephemeris frequency conditional on the 799-event baseline. Such conditional frequencies, for example Saturn’s 4.38%, must not be multiplied naively by the frequencies of other conditions, such as the clock window, the adjacent-sign geometry, or the calendar date, to manufacture a composite probability of the First Towel Day configuration. The counts in this repository are reported strictly as empirical ephemeris frequencies.

### 1.6 Elapsed-span distribution in 1-minute buckets

The 799 baseline events are sorted by elapsed span into 261 buckets of one minute, [0, 1), [1, 2), …, [260, 261).

| Statistic over the 261 buckets | Value |
|---|---|
| Mean count | 3.0613 |
| Median count | 2 |
| Minimum count | 0 (48 empty buckets) |
| Maximum count | 13 |
| Standard deviation (population) | 2.6240 |
| Count in [260, 261), the 4 h 20 m XX s bucket | 5 |

Buckets with more than 5 events: 48. Buckets with exactly 5: 22. Buckets with 5 or fewer: 213 of 261 (81.61%). The mean count over buckets 200 to 260 is 5.90. Counts rise with span length, so the [260, 261) bucket sits in the busier upper part of the distribution, and its count of 5 is ordinary there. The 4 h 20 m XX s bucket is not a spike in the span distribution. The full list of bucket counts is in the JSON file.

### 1.7 ΔT and the elapsed spans

ΔT = TT − UT is the difference between Terrestrial Time, the uniform time argument of the ephemeris, and Universal Time, the rotating-Earth clock. For ancient dates ΔT is reconstructed from historical records and carries an uncertainty. [verification/results/delta_t_sensitivity.json](verification/results/delta_t_sensitivity.json) measures what that means for the five narrow events.

| Date | ΔT at first crossing | ΔT at last crossing | ΔT drift over the window | Illustrative ΔT shift tested | Largest elapsed-span change |
|---|---|---|---|---|---|
| 20 July 4445 BCE | 127,021.666 s | 127,021.646 s | −20.121 ms | ±1,800 s (±30 min) | 0.000001 s |
| 29 May 2935 BCE | 72,987.244 s | 72,987.229 s | −15.278 ms | ±900 s (±15 min) | 0.000000 s |
| 10 September 1450 BCE | 34,270.606 s | 34,270.596 s | −10.521 ms | ±300 s (±5 min) | 0.000000 s |
| 14 October AD 1208 | 784.032 s | 784.031 s | −1.004 ms | ±30 s | 0.000000 s |
| 25 May 2001 | 64.178 s | 64.178 s | +0.105 ms | ±0.1 s | 0.000040 s |

The UT elapsed span differs from the TT elapsed span only by the drift of ΔT across the window, which is at most 20.121 ms, in 4445 BCE. A constant error in ΔT moves every UT timestamp by the same amount and cancels in the difference: under the illustrative shifts, the elapsed span changes by at most 0.000040 s, and the TT crossing instants do not change. The illustrative shifts are scenario values for this sensitivity test, not measured error bars. The five spans lie at least 5.89 s from either edge of the 60 s narrow window, so neither the drift nor the shifts can move an event into or out of the window.

The uncertainty in ancient ΔT does affect the absolute UT wall-clock time of an ancient crossing. The narrow test uses elapsed spans, not absolute wall-clock times.

## 2. What remains open or interpretive

- **Retrospective discovery.** The coordinate 4°20′, the clock window, and the geometry were identified after the event was known. The look-elsewhere tiers show how the counts change as conditions are relaxed, but they do not replace a prospective test. A prospective test would fix the bodies, coordinates, timing windows, and independently significant historical dates before examining new ephemeris data.
- **Human conventions.** Tropical zodiac signs, sexagesimal degrees and minutes, and the 24-hour clock are human conventions. The correspondence between 4°20′ and 4 h 20 m depends on those conventions and on the choice of digits to compare.
- **Ancient wall-clock uncertainty.** Absolute UT timestamps of BCE crossings carry the historical uncertainty of ΔT. As section 1.7 shows, this does not affect the elapsed spans.
- **Descriptive statistics.** The body-frequency comparisons in section 1.5 are descriptive approximations, as stated there.
- **Empirical computation and independent execution.** The results here were produced by the scripts in this repository. Independent execution by others, with the same or other ephemerides, is the proper check.
- **Empirical rarity and interpretation.** The numbers establish empirical rarity under stated criteria; any meaning beyond the numbers is left to the reader. Archetypal, literary, or philosophical readings, including readings of the bodies and signs involved, are interpretive and are not tested by the ephemeris.

## 3. How to reproduce every table

Set up the environment and ephemeris files as described in the README Quickstart. The two new analysis scripts need only the published JSON files; the ΔT check also needs pyswisseph.

```bash
cd verification

# 25 May 2001 exact times and the Skyfield DE440s cross-check (section 1.1)
python3 verify_towel_day_and_elon.py

# Original 8,000-year sweep, Sun + Moon + Saturn at 4°20′
python3 scan_exhaustive_420.py

# Original AD 1 to AD 3000 all-coordinates baseline
python3 scan_all_1800_coords.py

# 8,000-year headline test and look-elsewhere tiers (sections 1.2 and 1.3)
python3 look_elsewhere_sensitivity.py headline-8000

# AD 1 to AD 3000 all-coordinates look-elsewhere tiers (README section 2)
python3 look_elsewhere_sensitivity.py run-all --jobs 8

# Body frequencies, descriptive comparisons, and span distribution (sections 1.4 to 1.6)
python3 analyze_body_frequencies.py

# ΔT sensitivity of the five elapsed spans (section 1.7)
python3 check_delta_t_sensitivity.py
```

Outputs:

| Script | Output |
|---|---|
| look_elsewhere_sensitivity.py headline-8000 | verification/results/headline_8000yr_420_4h20m.json |
| look_elsewhere_sensitivity.py run-all | verification/results/look_elsewhere_sensitivity_summary.json and look_elsewhere_sensitivity_events.json |
| analyze_body_frequencies.py | verification/results/body_frequency_analysis.json |
| check_delta_t_sensitivity.py | verification/results/delta_t_sensitivity.json |

analyze_body_frequencies.py uses only the Python standard library. check_delta_t_sensitivity.py uses pyswisseph for swe.deltat and does not need the .se1 files.

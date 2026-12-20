# First Towel Day 4°20′: Verification Package (public release v1)

Prepared 18 December 2026. This package publishes the executable search code, the raw results, and the full configuration of the 5 April 1174 alignment, so that anyone can reproduce the astronomy and judge it independently.

## 1. What was computed

All positions are apparent geocentric tropical ecliptic longitudes of date, computed with Swiss Ephemeris through pyswisseph. Root finding uses scipy.optimize.brentq.

1. First Towel Day, 25 May 2001: the times when Saturn, the Moon and the Sun each reached 4°20′ (Saturn and Sun in Gemini, Moon in Cancer), and the elapsed span. Cross-checked with NASA JPL DE440s in Skyfield.
2. Exhaustive sweep, 5000 BCE to AD 3000: every occurrence of the same pattern at 4°20′, ranked by elapsed span.
3. All 1,800 coordinates, AD 1 to AD 3000: for every degree-minute coordinate, how often the pattern occurs, and how often the elapsed span spells the coordinate itself.
4. Jupiter at 4°20′ Cancer on 28 June, AD 1 to AD 3000, with the Austin Vertex and Austin local mean time.
5. Zhou Dynasty five-planet gathering, 28 May 1059 BCE (Julian): the longitudes of Mercury, Venus, Mars, Jupiter and Saturn, and the smallest arc of the ecliptic containing all five.

## 2. Ephemeris, flags and data files

* Library: pyswisseph 2.10.03 (Swiss Ephemeris). Root finder: scipy 1.18.1. Cross-check: Skyfield 1.55.
* Flag: FLG_SWIEPH (value 2) on every position call. Each script checks the returned flag and stops if Swiss Ephemeris fell back to another model. The returned flag was confirmed as 2 (SWIEPH) for the Sun, Moon, Saturn and Jupiter in 2001 and in 5000 BCE.
* FLG_SWIEPH reads Swiss Ephemeris compressed Chebyshev files (.se1). It does not read raw NASA JPL binary ephemerides; that is the separate flag FLG_JPLEPH (value 1), which none of these scripts use.
* FLG_SPEED is added only for the natal chart positions in verify_towel_day_and_elon.py. Crossing searches do not use it.
* No topocentric setting is used (no set_topo call). Positions are geocentric.
* Data files in ../ephe/: 15 planet files (seplm54.se1 to sepl_30.se1) and 15 Moon files (semom54.se1 to semo_30.se1). Together they cover 5400 BCE to AD 3600, which includes the whole 5000 BCE to AD 3000 sweep. SHA-256 checksums are in ephe-sha256.txt.
* **Attribution:** every one of the 30 .se1 files carries the header line "based on JPL Ephemeris DE441". The files themselves record DE441, and this package follows the files. The scripts and the raw JSON outputs in this repository label the files "JPL DE441-based .se1". The JSON outputs were regenerated on 18 December 2026 by re-running the portable scripts on the same checksum-verified .se1 files; every computed value is identical to the v1.3 archive, and only the ephemeris label strings changed (plus the recorded wall-clock run times, which vary from run to run).

## 3. Calendar convention

* Output dates in scan_exhaustive_420.py and scan_all_1800_coords.py use the Julian calendar before Julian Day 2299160.5 (15 October 1582) and the Gregorian calendar from that day, and tag each date "(Jul)" or "(Greg)".
* Years before AD 1 are written in historical numbering: astronomical year 0 is 1 BCE, and astronomical year -4999 is 5000 BCE. There is no year 0 in the labels.
* Range limits: the sweep starts at swe.julday(-4999, 1, 1, 0.0, JUL_CAL), that is 1 January 5000 BCE Julian. AD 1 starts at swe.julday(1, 1, 1, 0.0, JUL_CAL). The end is swe.julday(3001, 1, 1, 0.0, GREG_CAL).
* verify_towel_day_and_elon.py always passes GREG_CAL, for both input and output. All of its dates (1971, 2001, 2025) are after 1582, so this changes nothing.
* Dates by event:
  * 5 April 1174: Julian, as reported by the script. The same day is 12 April 1174 proleptic Gregorian. See 5-april-1174-configuration.md.
  * 30 April 327 BCE (runner-up): Julian.
  * 28 June 1693 and 28 June 2025: Gregorian.
  * The 28 June Jupiter search (scan_all_1800_coords.py, step 7) sets the calendar per year: JUL_CAL for years before 1583, GREG_CAL from 1583. So "28 June" means the Julian 28 June before 1583 and the Gregorian 28 June after.
* Consequence for the Jupiter count: under the script's mixed convention, Jupiter crossed 4°20′00″ Cancer on 28 June UTC three times in AD 1 to AD 3000: 28 June 863 (Julian, 15:04:31 UT, which is 2 July 863 proleptic Gregorian), 28 June 1693 (10:10:04 UT) and 28 June 2025 (21:10:22 UT). On the proleptic Gregorian calendar throughout, 28 June UTC holds exactly two: 1693 and 2025. The raw JSON lists all three under exact_crossings_AD_1_3000, with the calendar tag of each.

## 4. Austin coordinates

* Austin Vertex on 28 June 2025 (verify_towel_day_and_elon.py): swe.houses(jd, 30.2672, -97.7431, b'P'), latitude 30.2672° N, longitude 97.7431° W, Placidus. No elevation is passed, so the sea level default applies. The Vertex is ascmc[3].
* Result: the Austin Vertex reached 4°20′00″ Cancer at 21:09:57.05 UTC. Jupiter reached 4°20′00″ Cancer at 21:10:21.74 UTC, 24.69 seconds later, when the Vertex stood at 4°25′12.35″ Cancer.
* Clarification of the two moments: at 21:09:57.05 UTC the Austin Vertex stood at 4°20′00″ Cancer and Jupiter stood at 4°19′59.77″ Cancer. At 21:10:21.74 UTC Jupiter stood at 4°20′00″ Cancer and the Austin Vertex stood at 4°25′12.35″ Cancer. A figure of “4°19′” therefore belongs to Jupiter at the first moment, not to the Vertex.
* Austin LMT (scan_all_1800_coords.py): AUSTIN_LON = -97.7431, LMT_OFFSET_HOURS = AUSTIN_LON / 15 = -6.5162067 h, that is UTC minus 6h 30m 58.34s. The same script uses swe.houses(jd_ex, 30.2672, AUSTIN_LON, b'P') for the Vertex at each Jupiter crossing.
* 28 June 1693: Jupiter reached 4°20′00″ Cancer at 10:10:03.73 UT, which is 03:39:05.39 LMT. At 04:20:00 AM LMT (10:50:58.34 UT) Jupiter stood at 4°20′23.2″ Cancer.

## 5. Scope of the DE440s cross-validation

* File: de440s.bsp from NASA JPL NAIF (SHA-256 in ephe-sha256.txt). Its segments run from Julian Day 2396752.5 to 2506352.5, that is 26 December 1849 to 22 January 2150.
* Script: verify_towel_day_and_elon.py, section 2. Bodies: Saturn (saturn barycenter), Moon, Sun. Date: 25 May 2001 only. Targets: 4°20′00″ Gemini (Saturn, Sun) and 4°20′00″ Cancer (Moon). Skyfield apparent position, ecliptic of date, brentq xtol 1e-10 day.
* Skyfield minus Swiss Ephemeris:
  * Saturn: +0.0375 s (07:32:06.85 against 07:32:06.79 UTC)
  * Moon: -0.0286 s (10:02:10.53 against 10:02:10.54 UTC)
  * Sun: -0.0097 s (11:52:38.09 against 11:52:38.07 UTC)
  * Elapsed span: -0.047 s (4h 20m 31.24s against 4h 20m 31.28s)
* DE440s was not used for the 8,000-year sweep, the 1,800-coordinate scan, the 1174 alignment, or the Jupiter and Vertex times, and its date range could not cover the earlier centuries in any case. Those results rest on Swiss Ephemeris alone.

## 6. Qualifying conditions

### 6.1 Exhaustive sweep at 4°20′ (scan_exhaustive_420.py)

* Bodies: Sun, Saturn and Moon.
* Longitude condition: the Sun and Saturn at 30°k + 4°20′00″, that is 4°20′ of the **same** sign k; the Moon at 4°20′ of the **next** sign, (k+1) mod 12. The Moon is not in the same sign as the Sun and Saturn.
* Sun crossings: every crossing by the Sun of 4°20′ of any of the 12 signs, found in time order by bracket expansion and brentq (xtol 1e-9 day, about 0.09 ms). Count: 96,001 from 5000 BCE to AD 3000 (60,001 in 5000 BCE to 1 BCE, 36,000 in AD 1 to AD 3000). No date is selected or excluded beforehand.
* Around each Sun crossing, Saturn and Moon crossings are searched within ±5 days (Saturn sweep). A speed bound skips a body only when it is too far away to reach its target within the window at its maximum speed; this cannot drop a real crossing. Otherwise positions are sampled every 2 hours and each sign change is solved with brentq (xtol 1e-9 day).
* Elapsed span: max(t_sun, t_saturn, t_moon) minus min(t_sun, t_saturn, t_moon).
* Match: elapsed span of 261.0 minutes or less. The script also counts spans of 260.5 minutes or less.
* Results: 1 match within 261.0 minutes in 8,000 years, First Towel Day, 4h 20m 31.28s (260.5214 minutes). 0 matches within 260.5 minutes, because First Towel Day is 1.28 seconds over 260.5 minutes. "Within 4h 20m 31s" in the caption is the rounded span; the threshold applied in code is 261.0 minutes.
* Runner-up: the next smallest span. AD 1 to AD 3000: 26 November 2250, 17h 15m 59.81s. Whole 8,000 years: 30 April 327 BCE (Julian), 8h 06m 40.94s.
* The same script also repeats the AD 1 to AD 3000 scan with each of the other seven planets in place of Saturn (±0.5 day window).

### 6.2 All 1,800 coordinates (scan_all_1800_coords.py)

* Window: AD 1 to AD 3000.
* Conjunctions: all conjunctions of the Sun and Saturn, found with a 10-day step and brentq (xtol 1e-9 day): 2,898.
* Coordinates: every whole arcminute from 0°00′ to 29°59′, 1,800 in all, in any of the 12 signs.
* Candidate filter: around each conjunction, arcminutes within ±1.0° are listed, and those more than 0.35° from the conjunction longitude are skipped. The largest offset of any counted event was 0.0271° (triple crossings) and 0.14021° (self-encoding), so the 0.35° width leaves a wide margin.
* Longitude condition: the Sun and Saturn at D°MM′ of sign k; the Moon at D°MM′ of the next sign, (k+1) mod 12.
* Crossing times: Sun within ±1.5 days of the conjunction, Saturn within ±5 days, Moon bracketed around its estimated crossing; brentq xtol 1e-9 day.
* Elapsed span: max minus min of the three crossing times.
* Triple-crossing counts: spans of 260.5, 260.55 and 261.0 minutes or less. At 261.0 minutes: 102 events across all coordinates; 1,700 coordinates have none, 98 have one, 2 have two.
* Self-encoding: |elapsed span minus (D × 60 + MM) minutes| of 60 seconds or less. Also counted at 35, 30 and 10 seconds.
* Results within 60 seconds: 2 alignments. 5 April 1174 Julian, 22°41′ Aries and Taurus, 22h 41m 10.89s (+10.89 s). First Towel Day, 25 May 2001, 4°20′ Gemini and Cancer, 4h 20m 31.28s (+31.28 s). Within 30 seconds: 1 (1174). Within 10 seconds: 0.

### 6.3 Zhou Dynasty five-planet gathering (check_zhou_1059bce.py)

* Date: 28 May 1059 BCE, Julian calendar (astronomical year -1058), 12:00 UT. Positions are apparent geocentric tropical ecliptic longitudes of date, as elsewhere in this package.
* Bodies: the five naked-eye planets, Mercury, Venus, Mars, Jupiter and Saturn.
* Span: the smallest arc of the ecliptic that contains all five longitudes, that is 360° minus the largest gap between neighbouring planets in longitude order.
* Result at 12:00 UT: Mars 16°22′04.04″ Gemini, Jupiter 18°22′34.27″ Gemini, Mercury 18°46′34.19″ Gemini, Venus 22°36′56.42″ Gemini, Saturn 22°47′23.26″ Gemini. All five are in Gemini. The span runs from Mars to Saturn and is 6.422005°, which rounds to 6.422°.
* Spring scan: every day from 1 March to 30 June 1059 BCE (Julian), 122 days, at 12:00 UT. The tightest day is 28 May (6.422°), followed by 29 May (6.825°), 27 May (6.934°), 30 May (7.401°) and 26 May (7.447°).
* The span changes through the day as the planets move: 6.678° at 00:00 UT, 6.422° at 12:00 UT, and a minimum of about 6.340° near 15:50 UT on 28 May. The figure 6.42° quoted in the related reading is the 12:00 UT value.
* Historical reference: David W. Pankenier, *Astrology and Cosmology in Early China: Conforming Earth to Heaven* (Cambridge: Cambridge University Press, 2013).
* The script is read-only, prints JSON to stdout, and exits with status 0 when all three checks pass (all five planets in Gemini, span rounds to 6.422°, and 28 May is the tightest day of the spring). Its printed output is stored in check_zhou_1059bce_output.json.

## 7. Empirical rarity and statistical significance

An exhaustive ephemeris sweep measures empirical frequency: how many times a precisely defined configuration occurs within a defined window of years, under a defined threshold. The figures above are counts of that kind: 1 match in 8,000 years for the 4°20′ pattern, and 2 self-encoding alignments across 1,800 coordinates in 3,000 years.

Such a count is not a formal statistical significance test, and it is not a p-value. The pattern was observed first, and the coordinate, the window, the sign rule and the threshold were framed around what was seen. When a pattern is chosen after looking at the data, and when many other patterns could have been chosen instead (a look-elsewhere effect), a raw frequency cannot be converted into a significance level without a test fixed in advance. Nor does a low frequency show intent or cause.

We therefore publish the exact coordinates, methods, code and raw outputs, so that anyone can verify the astronomy independently and draw their own conclusions. We invite readers to investigate. We do not prescribe what they must conclude.

## 8. Reproduction

Dependencies: Python 3, pyswisseph 2.10.03, scipy, numpy; skyfield 1.55 and de440s.bsp only for verify_towel_day_and_elon.py.

All five scripts find their files relative to their own location, so a fresh clone runs without editing any path. The ephemeris folder is looked up in this order: `--ephe-dir DIR`, the `SE_EPHE_PATH` environment variable, `ephe/` next to the script, then `ephe/` in the parent folder. `verify_towel_day_and_elon.py` finds `de440s.bsp` through `--de440s FILE`, `DE440S_PATH`, or the same folders. Each script writes its JSON output next to itself.

    python3 verify_towel_day_and_elon.py
    python3 scan_exhaustive_420.py
    python3 scan_all_1800_coords.py
    python3 check_5_april_1174.py
    python3 check_zhou_1059bce.py

check_5_april_1174.py is new in this package. It is read-only, finds the ephe folder relative to itself, and prints the 1174 configuration as JSON.

## 9. Manifest

| File | Contents |
|---|---|
| README.md | This methodology note |
| caption-and-sources.md | The v1.3 X post caption (the v1.2 main caption, verbatim), followed by the clarified Sources & Verification reply |
| 5-april-1174-configuration.md | Full configuration of the 5 April 1174 alignment in both calendars |
| check_5_april_1174.py | Read-only recomputation of the 1174 configuration |
| check_5_april_1174_output.json | Output of that recomputation |
| check_zhou_1059bce.py | Read-only check of the Zhou Dynasty five-planet gathering, 28 May 1059 BCE (Julian) |
| check_zhou_1059bce_output.json | Output of that check |
| verify_towel_day_and_elon.py | First Towel Day crossings, DE440s cross-check, natal chart, 2025 Jupiter and Austin Vertex |
| scan_exhaustive_420.py | Exhaustive 4°20′ sweep, 5000 BCE to AD 3000, and the other planets in AD 1 to AD 3000 |
| scan_all_1800_coords.py | All 1,800 coordinates, self-encoding test, and the 28 June Jupiter search |
| towel_day_and_elon.json | Raw output of verify_towel_day_and_elon.py |
| scan_420_results.json | Raw output of scan_exhaustive_420.py |
| q3_q4_and_jupiter_results.json | Raw output of scan_all_1800_coords.py |
| ephe-sha256.txt | SHA-256 checksums of the 30 .se1 files and de440s.bsp |

The .se1 files and de440s.bsp are not included; they are available from the Swiss Ephemeris and NASA JPL distributions, and the checksums identify the exact files used.

## 10. Related reading

* “The Sky That Remembered the Myth · @42Constellation, 20 Dec 2026” (https://x.com/42Constellation/status/2134746165878886467)

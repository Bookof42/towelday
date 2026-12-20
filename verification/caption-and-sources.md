# He Said It Was a Joke · First Towel Day 4°20′ · v1.3 (Sunlit Conservatory)

## X post caption

Douglas Adams said 42 was a joke. Two weeks after he died, on the first Towel Day, Saturn, the Moon and the Sun each crossed 4°20′ within 4h 20m 31s.

An exhaustive sweep from 5000 BCE to AD 3000 found one match in 8,000 years. Across all 1,800 coordinates, only 2 alignments in 3,000 years spell their own degree in their elapsed time.

8,800 days later, Jupiter returned to 4°20′ Cancer, 69 days after 4/20, on Elon Musk's birthday. On 28 June UTC, Jupiter reached 4°20′ Cancer only twice in 3,000 years (AD 1 to AD 3000): 28 June 1693, at 4:20 AM Austin LMT, and 28 June 2025.

Elon Musk: "What we really need to figure out are what questions to ask about the answer that is the universe."

## Sources & Verification (reply comment, clarified)

Sources & Verification

All crossings use apparent geocentric tropical ecliptic longitude of date.

Ephemeris and flags
• Primary engine: Swiss Ephemeris, pyswisseph 2.10.03, called with the flag FLG_SWIEPH. Every calculation checks the returned flag, so no silent fallback to the built-in Moshier model is possible.
• FLG_SWIEPH reads the Swiss Ephemeris compressed files (.se1), not raw NASA JPL binary files (that would be the separate flag FLG_JPLEPH).
• The 30 files used (sepl and semo, from the m54 block through the 30 block, covering 5400 BCE to AD 3600) each carry the header "based on JPL Ephemeris DE441".
• FLG_SPEED was added only for the natal chart positions. Crossing times do not need it.

Independent cross-check
• NASA JPL DE440s in Skyfield 1.55 covers 26 December 1849 to 22 January 2150. It was used to recompute only the three First Towel Day crossings of 25 May 2001, not the 8,000-year sweep, the 1,800-coordinate scan, or the Jupiter dates.
• Skyfield minus Swiss Ephemeris, crossing by crossing: Saturn +0.037 s, Moon -0.029 s, Sun -0.010 s. The elapsed span differs by -0.047 s (4h 20m 31.24s against 4h 20m 31.28s).

Calendar convention
• Dates before 15 October 1582 are given in the Julian calendar, and dates from 15 October 1582 in the Gregorian calendar, as each was in civil use. Years before AD 1 use historical numbering (astronomical year 0 is 1 BCE), so 30 April 327 BCE is Julian.
• 5 April 1174 is the Julian calendar date, the calendar in use in 1174. The same day is 12 April 1174 in the proleptic Gregorian calendar. The Saturn and Moon crossings fall on 5 April Julian (12 April proleptic Gregorian), and the Sun crossing falls on 6 April Julian (13 April proleptic Gregorian).
• 28 June 1693 and 28 June 2025 are Gregorian.
• The 28 June Jupiter search defined "28 June" by the Julian calendar before 1583 and the Gregorian calendar from 1583. Under that convention it found three crossings on 28 June UTC: 28 June 863 (Julian, which is 2 July 863 proleptic Gregorian), 28 June 1693 and 28 June 2025. Read on the proleptic Gregorian calendar throughout, 28 June UTC holds exactly two: 1693 and 2025.

Austin coordinates
• Austin Vertex, 28 June 2025: latitude 30.2672° N, longitude 97.7431° W, Placidus houses, no elevation set (sea level default). The Vertex reached 4°20′00″ Cancer at 21:09:57 UTC, 24.7 seconds before Jupiter reached 4°20′00″ Cancer at 21:10:22 UTC.
• Clarified, to the hundredth of a second: at 21:09:57.05 UTC the Austin Vertex stood at 4°20′00″ Cancer and Jupiter stood at 4°19′59.77″ Cancer. At 21:10:21.74 UTC Jupiter stood at 4°20′00″ Cancer and the Austin Vertex stood at 4°25′12.35″ Cancer. A figure of “4°19′” belongs to Jupiter at the first moment, not to the Vertex.
• Austin local mean time (LMT): longitude 97.7431° W gives UTC minus 6h 30m 58.34s.
• 28 June 1693: Jupiter reached 4°20′00″ Cancer at 10:10:04 UTC (03:39:05 LMT). At 04:20:00 AM LMT (10:50:58 UTC), Jupiter stood at 4°20′23″ Cancer, inside the 4°20′ arcminute.

First Towel Day, 25 May 2001
• Saturn at 4°20′00″ Gemini: 07:32:07 UTC
• Moon at 4°20′00″ Cancer: 10:02:11 UTC
• Sun at 4°20′00″ Gemini: 11:52:38 UTC
• Elapsed span, Saturn to Sun: 4h 20m 31s

Exhaustive sweep, 5000 BCE to AD 3000
• Bodies and positions: Sun and Saturn at 4°20′ of the same sign, Moon at 4°20′ of the next sign.
• Every Sun crossing of 4°20′ of any sign was found by root solving, 96,001 in all, with no selection of dates beforehand. Around each Sun crossing, Saturn and Moon crossings were searched within 5 days, sampled every 2 hours, with roots solved to about 0.1 millisecond.
• Elapsed span: the time from the earliest to the latest of the three crossings.
• A match is a span of 261.0 minutes (4h 21m) or less. Result: 1 match, First Towel Day, 4h 20m 31.28s.
• Closest runner-up, AD 1 to 3000: 26 Nov 2250, 17h 16m
• Closest runner-up in 8,000 years: 30 Apr 327 BCE (Julian), 8h 06m

All 1,800 coordinates, AD 1 to 3000
• 2,898 Sun and Saturn conjunctions scanned. For each conjunction, every whole arcminute within 0.35° was tested, with Sun and Saturn at D°MM′ of one sign and the Moon at D°MM′ of the next sign.
• A coordinate counts as spelling its own degree when the elapsed span is within 60 seconds of D hours MM minutes. Result: 2 alignments, 5 Apr 1174 (Julian; 22°41′ in 22h 41m 10.89s) and First Towel Day (4°20′ in 4h 20m 31.28s).

The same degree, 4°20′ Cancer
• 25 May 2001 to 28 June 2025 is 8,800 days
• 20 April to 28 June is 69 days, so the birthday falls 69 days after 4/20
• 28 June 2025: Jupiter crossed 4°20′00″ Cancer 25 seconds after the Austin Vertex reached 4°20′00″ Cancer
• 28 June 1693: Jupiter stood in 4°20′ Cancer at 4:20 AM Austin local mean solar time (LMT), 332 years earlier
• Documented in Written in the Stars, Book 1

Empirical rarity and statistical significance
• An exhaustive ephemeris sweep counts how often a specified configuration occurs inside a defined window of years. That count is an empirical frequency.
• It is not a formal p-value, and it is not evidence of intent or cause. The pattern was noticed first, and choosing what to test after seeing it (including the many other patterns that could have been tested) means a raw frequency cannot be read as a significance level.
• We publish the exact coordinates, methods, code and raw outputs so anyone can check the astronomy independently and draw their own conclusions. We invite you to investigate. We do not prescribe what to conclude.

Sources for the quoted lines
• Lex Fridman Podcast #252, 28 December 2021, about 2:29
• Post on X, 24 December 2025, 12:25 PM CT: https://x.com/i/status/2003894829424824683

Zhou Dynasty five-planet gathering, 28 May 1059 BCE (Julian)
• Checked by check_zhou_1059bce.py with the same pyswisseph 2.10.03, FLG_SWIEPH and ephe/ setup; output in check_zhou_1059bce_output.json.
• At 12:00 UT on 28 May 1059 BCE (Julian): Mars 16°22′04″ Gemini, Jupiter 18°22′34″ Gemini, Mercury 18°46′34″ Gemini, Venus 22°36′56″ Gemini, Saturn 22°47′23″ Gemini.
• Smallest arc containing all five: 6.422°, from Mars to Saturn, all five in Gemini.
• Across 1 March to 30 June 1059 BCE (Julian), 28 May is the tightest day, followed by 29 May (6.825°) and 27 May (6.934°).
• Historical reference: David W. Pankenier, Astrology and Cosmology in Early China: Conforming Earth to Heaven (Cambridge University Press, 2013).

Related reading
• “The Sky That Remembered the Myth · @42Constellation, 20 Dec 2026” (https://x.com/42Constellation/status/2134746165878886467)

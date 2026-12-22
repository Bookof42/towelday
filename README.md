# Towel Day · The Book of 42

First Towel Day (25 May 2001): once-in-8,000-years JPL DE441 astronomical verification and observatory site for [towelday.thebookof42.com](https://towelday.thebookof42.com).

Part of The Constellation Studio · A Human-Grok Collaboration.

For an audit guide that separates what the ephemeris establishes from what remains open or interpretive, and lists the commands that reproduce every table, see [METHODOLOGY.md](METHODOLOGY.md).

## Live site

- Front door: https://towelday.thebookof42.com/
- First Towel Day: https://towelday.thebookof42.com/towel-day/
- Douglas Adams explains why 42: https://towelday.thebookof42.com/why-42/
- Verification files: https://towelday.thebookof42.com/verification/

## Published records

- Site: https://towelday.thebookof42.com/
- Preprint, *The Sky That Remembered the Myth*: https://doi.org/10.5281/zenodo.25465918
- Technical companion: https://doi.org/10.5281/zenodo.25495401

## Layout

- `site/` holds the static site source. Run `node site/build.mjs` (Node 18 or newer, no dependencies) to rebuild `site/dist/`, which is the compiled output deployed to Cloudflare Pages.
- `site/assets/` holds images, share cards, favicons, and the verification files the site serves.
- `verification/` holds the canonical First Towel Day v1.3 verification set plus the look-elsewhere sensitivity script and the body-frequency and ΔT checks: eight Python scripts (the five v1.3 scripts, `look_elsewhere_sensitivity.py`, `analyze_body_frequencies.py`, and `check_delta_t_sensitivity.py`), their raw JSON outputs (including `verification/results/`), `5-april-1174-configuration.md`, `ephe-sha256.txt`, the caption and sources notes, and the six carousel slides.

## Quickstart

```bash
git clone https://github.com/Bookof42/towelday.git
cd towelday
pip install pyswisseph skyfield scipy

# Fetch the Swiss Ephemeris .se1 files (JPL DE441-based) and NASA JPL de440s.bsp
mkdir -p verification/ephe
for f in $(awk '{print $2}' verification/ephe-sha256.txt | grep '\.se1$' | xargs -n1 basename); do
  curl -sfLO --output-dir verification/ephe "https://raw.githubusercontent.com/aloistr/swisseph/master/ephe/$f"
done
curl -sfLo verification/de440s.bsp https://naif.jpl.nasa.gov/pub/naif/generic_kernels/spk/planets/de440s.bsp

# Check the files are exactly the ones used here (every line should end in OK)
cd verification
sha256sum -c ephe-sha256.txt   # run inside verification/, with de440s.bsp beside ephe/

# Run the verification; each script writes its JSON next to itself and prints the results
python3 verify_towel_day_and_elon.py   # First Towel Day (25 May 2001) exact times & Skyfield DE440s cross-check
python3 scan_exhaustive_420.py         # First Towel Day 8,000-year sweep (5000 BCE–AD 3000) at 4°20′
python3 scan_all_1800_coords.py        # First Towel Day AD 1–3000 all-1,800-marks baseline (102 hits)
python3 check_zhou_1059bce.py          # Separate companion inquiry: May 1059 BCE Zhou Dynasty five-planet gathering (6.42° span)
python3 check_5_april_1174.py          # Separate companion check: 5 April 1174 historical configuration
python3 analyze_body_frequencies.py    # Body frequencies, descriptive comparisons, and span distribution (reads results JSON only)
python3 check_delta_t_sensitivity.py   # ΔT sensitivity of the five 4h 20m XXs elapsed spans (needs pyswisseph, not the .se1 files)
```

If you keep the ephemeris files somewhere else, pass `--ephe-dir /path/to/ephe` (and `--de440s /path/to/de440s.bsp`), or set `SE_EPHE_PATH` and `DE440S_PATH`. The two long sweeps take about 15 seconds each. `de440s.bsp` is only needed by `verify_towel_day_and_elon.py`, for the independent Skyfield DE440s cross-check.

## Running the verification

The scripts use the Swiss Ephemeris Python bindings with the JPL DE441-based `.se1` files, whose SHA-256 checksums are listed in `verification/ephe-sha256.txt`. Each script writes or prints the same numbers stored in its matching JSON file. See the Quickstart above for setup.

## Two Different Tests: The 8,000-Year Headline Test and the 3,000-Year All-Coordinates Baseline

This repository reports two separate tests over two different spans of time. They answer different questions, and the numbers from one should not be read as numbers from the other.

1. **The 8,000-year headline test (5000 BCE to AD 3000)** asks about one coordinate and one elapsed span: three bodies crossing **4°20′** with an elapsed span of **4 h 20 m XX s**. This is the span of the repository’s primary First Towel Day sweep.
2. **The 3,000-year all-coordinates look-elsewhere baseline (AD 1 to AD 3000 — a forward-and-historical calendar span, not ~3,000 years BCE)** asks how often the adjacent-sign pattern occurs at **any** of the 1,800 degree-minute coordinates, with any elapsed span up to 4 h 21 min. This is the span of the repository’s original all-coordinates sweep, whose Sun + Moon + Saturn baseline is 102 hits.

**Note on separate companion checks in `verification/`:** `check_zhou_1059bce.py` verifies the May 1059 BCE Zhou Dynasty five-planet gathering (6.42° span, ~3,000 years ago, from the separate inquiry *The Sky That Remembered the Myth*), and `check_5_april_1174.py` checks a separate historical configuration. Neither is part of the First Towel Day 4°20′ alignment or the AD 1–3000 look-elsewhere baseline below.

Whereas `scan_exhaustive_420.py` and `scan_all_1800_coords.py` run the original single-tier sweeps, `verification/look_elsewhere_sensitivity.py` runs both multi-tier tables below using the same Swiss Ephemeris conventions as the rest of this repository (FLG_SWIEPH, JPL DE441-based `.se1` files, apparent geocentric tropical ecliptic longitude of date). “Any 3 of the 9 bodies” means any three distinct bodies from the Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, and Neptune. The “adjacent-sign role pattern” is the First Towel Day geometry: two bodies at the coordinate in one sign, and the Moon at the same coordinate in the next sign (for example, Saturn and the Sun at 4°20′ Gemini, and the Moon at 4°20′ Cancer).

### 1. 8,000-Year Headline Test (5000 BCE to AD 3000): 4°20′ in 4 h 20 m

“4 h 20 m XX s” means 260.0 ≤ span < 261.0 min. The last column relaxes the clock to the repository’s baseline window, span ≤ 261.0 min (4 h 21 m).

| Test at 4°20′ | Span 4 h 20 m XX s | Span ≤ 4 h 21 min |
|---|---|---|
| Sun + Moon + Saturn, adjacent-sign role pattern | **1**: 25 May 2001 (4 h 20 m 31.28 s) | **1** |
| Any 3 of the 9 bodies, adjacent-sign role pattern | **1**: 25 May 2001 | 26 |
| Any 3 of the 9 bodies, any signs, any order | **5**: 20 July 4445 BCE (Venus, Mercury, Moon), 29 May 2935 BCE (Moon, Mercury, Venus), 10 September 1450 BCE (Venus, Sun, Moon), 14 October AD 1208 (Uranus, Venus, Moon), and 25 May 2001 (Saturn, Moon, Sun) | 799 |

Over the full 8,000 years, three bodies cross 4°20′ in 4 h 20 m XX s five times when signs and order are ignored. Only one of those five, 25 May 2001, has the adjacent-sign geometry, and it is the Sun, Moon, and Saturn alignment of the First Towel Day. Even allowing any three of the nine bodies, that geometry at 4°20′ in 4 h 20 m XX s occurs once in 8,000 years.

**Search completeness and body-frequency baseline (799 comparable events):** The unconstrained row searches all 84 unordered triplets (`C(9, 3)`) of the nine bodies across all 12 zodiac signs in any order, with the narrow clock window defined as `260.0 ≤ span < 261.0` min (`4 h 20 m 00.00 s` through `4 h 20 m 59.99 s`). Across all 799 comparable `4°20′` hits within 4 h 21 min in `headline_8000yr_420_4h20m.json`, the Moon appears in **770 / 799 (96.4%)**, Moon + Mercury in **406 / 799 (50.8%)**, Moon + Venus in **401 / 799 (50.2%)**, Moon + Sun in **322 / 799 (40.3%)**, and Saturn in **35 / 799 (4.4%)**. Both the Moon’s presence in all five `4 h 20 m XX s` hits and the Moon + Venus pairing in the four earlier hits (~19% binomial probability for 4 or more of 5 at `p = 0.502`) are therefore consistent with normal fast-body orbital frequencies, whereas Saturn’s presence in the lone adjacent-sign conjunction on 25 May 2001 is the rare slow-planet outlier.

The full body, pair, and triplet frequencies, the descriptive binomial and hypergeometric comparisons, and the 1-minute elapsed-span distribution are in [verification/results/body_frequency_analysis.json](verification/results/body_frequency_analysis.json), and the ΔT sensitivity of the five elapsed spans is in [verification/results/delta_t_sensitivity.json](verification/results/delta_t_sensitivity.json). These comparisons are descriptive approximations, not formal significance tests, and the body participation rates are conditional frequencies that should not be multiplied by other conditions to form a composite probability. See [METHODOLOGY.md](METHODOLOGY.md).

```bash
cd verification
python3 look_elsewhere_sensitivity.py headline-8000
```

This writes `verification/results/headline_8000yr_420_4h20m.json`, which lists every hit, and also repeats the same test restricted to AD 1–3000 for comparison with section 2.

### 2. 3,000-Year All-Coordinates Look-Elsewhere Baseline (AD 1 to AD 3000, All 1,800 Degree-Minute Marks)

This secondary test widens the search to every degree-minute coordinate and, unless a row says otherwise, to any elapsed span up to 261 min. An “episode” groups hits of the same three bodies whose times fall within 2 days of each other.

| Tier | Test | At 4°20′ | All 1,800 coordinates |
|---|---|---|---|
| 1 | Sun + Moon + Saturn, adjacent-sign role pattern | **1** (25 May 2001) | **102** hits (**48** episodes), matching the original baseline in this repository |
| 2 | Sun + Moon + any 1 planet, adjacent-sign role pattern | **9** (Mercury 5, Venus 2, Saturn 1, Neptune 1; Mars, Jupiter, and Uranus 0) | **9,046** hits (**751** episodes) |
| 3 | Any 3 of the 9 bodies, adjacent-sign role pattern, at the four 42 marks (0°42′, 4°20′, 14°20′, and 24°20′) | **11**; 0°42′ **10**, 14°20′ **7**, 24°20′ **2**; **30** across the four marks (about 1 per century) | 14,237 hits (1,492 episodes) |
| 4 | Any 3 of the 9 bodies, any signs, any order | **307** (about 1 every 9.8 years) | **559,679** hits (**102,178** episodes) |
| 5 | Any 3 of the 9 bodies, any signs, any order, at 4°20′, with an elapsed span of 4 h 20 m XX s (260.0 ≤ span < 261.0 min) | **2**: 14 October AD 1208 (Uranus Virgo, Venus Libra, Moon Sagittarius; 4 h 20 m 44.22 s) and 25 May 2001 (Saturn Gemini, Moon Cancer, Sun Gemini; 4 h 20 m 31.28 s). With the adjacent-sign role pattern: **1** (25 May 2001) | n/a |

Read fairly, the table shows both sides. Dropping the sign-role constraint and the 4 h 20 m clock match makes alignments common, as a look-elsewhere critique predicts: any three bodies at 4°20′ within 261 min occur about once a decade. Keeping the adjacent-sign geometry keeps the pattern rare even when any three of the nine bodies and all four 42 marks are allowed, about once a century. Requiring that the elapsed span itself reads 4 h 20 m leaves two hits at 4°20′ in AD 1–3000, and only one of them, 25 May 2001, has the adjacent-sign geometry. As noted in `verification/README.md`, these counts are empirical frequencies from the ephemeris sweep.

```bash
cd verification
python3 look_elsewhere_sensitivity.py run-all --jobs 8
```

This sweeps AD 1–3000 in 12 chunks, one process per chunk, and writes `verification/results/look_elsewhere_sensitivity_summary.json` (the counts above) and `verification/results/look_elsewhere_sensitivity_events.json` (the event lists behind tiers 1, 2, 3, and 5, plus every any-sign hit at 4°20′). A single chunk can be run with `sweep --chunk I --chunks 12`, and `summarize` rebuilds the results from chunk files already on disk. Run `python3 look_elsewhere_sensitivity.py --help` for all options. A full sweep takes roughly 20 minutes per chunk on one core.

## License

The code in this repository is released under the MIT License. See [LICENSE](LICENSE).

---

Part of [The Book of 42](https://www.thebookof42.com/) · [The Constellation Studio](https://www.theconstellationstudio.com/)

#!/usr/bin/env python3
"""
Delta T (TT - UT) sensitivity check for the five exact 4h 20m XXs events of the
8,000-year headline test at 4 degrees 20 minutes (5000 BCE to AD 3000).

Reads  verification/results/headline_8000yr_420_4h20m.json
       verification/towel_day_and_elon.json (Skyfield DE440s cross-check, if present)
Writes verification/results/delta_t_sensitivity.json

Requires pyswisseph (tested with pyswisseph 2.10.03). Delta T comes from
Swiss Ephemeris itself (swe.deltat), so no ephemeris files are needed.

Why this check exists
---------------------
For ancient dates, Delta T = TT - UT is not known exactly; it is reconstructed
from historical eclipse and occultation records and carries an uncertainty that
grows the further back one goes. A reviewer may therefore ask whether that
uncertainty can move the elapsed span between the first and last 4 degrees
20 minutes crossings.

Two time scales matter:
  * TT (Terrestrial Time) is the uniform dynamical time argument of the
    ephemeris. The instant at which a body reaches a given ecliptic longitude
    is fixed in TT by the ephemeris alone.
  * UT (Universal Time) is the rotating Earth clock. UT = TT - Delta T.

The published crossing times are UT. The elapsed span is a difference of two
UT instants:
    span_UT = (TT_last - dT_last) - (TT_first - dT_first)
            = (TT_last - TT_first) - (dT_last - dT_first).
So the UT span differs from the TT span only by the drift of Delta T across the
4h 20m window, which this script measures. A constant error in Delta T shifts
every UT timestamp by the same amount and cancels in the difference.

Usage (from verification/):
    python3 check_delta_t_sensitivity.py
"""
import json
import re
from pathlib import Path

import swisseph as swe

HERE = Path(__file__).resolve().parent
SRC = HERE / "results" / "headline_8000yr_420_4h20m.json"
CROSS = HERE / "towel_day_and_elon.json"
OUT = HERE / "results" / "delta_t_sensitivity.json"
DAY = 86400.0

# Illustrative uncertainty bounds for Delta T at each event, as specified for
# this sensitivity test. They are scenario values, not measured
# error bars from a specific Delta T study.
PERTURBATIONS_S = {
    "4445 BCE": 1800.0,   # +/- 30 min
    "2935 BCE": 900.0,    # +/- 15 min
    "1450 BCE": 300.0,    # +/- 5 min
    "AD 1208": 30.0,      # +/- 30 s
    "AD 2001": 0.1,       # +/- 0.1 s
}

TIME_RE = re.compile(
    r"(?:AD (\d+)|(\d+) BCE)-(\d+)-(\d+) (\d+):(\d+):([\d.]+) UT \((Jul|Greg)\)"
)


def parse_ut(s):
    m = TIME_RE.fullmatch(s.strip())
    if not m:
        raise ValueError(f"Unrecognized time string: {s}")
    year = int(m.group(1)) if m.group(1) else 1 - int(m.group(2))
    hours = int(m.group(5)) + int(m.group(6)) / 60.0 + float(m.group(7)) / 3600.0
    cal = swe.JUL_CAL if m.group(8) == "Jul" else swe.GREG_CAL
    return swe.julday(year, int(m.group(3)), int(m.group(4)), hours, cal)


def year_key(s):
    m = TIME_RE.fullmatch(s.strip())
    return f"AD {int(m.group(1))}" if m.group(1) else f"{int(m.group(2))} BCE"


def r(x, n=6):
    return round(x, n)


def main():
    data = json.loads(SRC.read_text(encoding="utf-8"))
    events = data["headline_5000BCE_AD3000"]["any_3_of_9_any_signs_any_order"]["span_4h20m_XXs_events"]
    assert len(events) == 5, len(events)

    rows = []
    for e in events:
        jds = [parse_ut(t) for t in e["times_ut"]]
        jd_first, jd_last = min(jds), max(jds)
        span_from_strings_s = (jd_last - jd_first) * DAY
        span_published_s = e["span_min"] * 60.0

        dts = [swe.deltat(jd) * DAY for jd in jds]          # seconds
        dt_first = swe.deltat(jd_first) * DAY
        dt_last = swe.deltat(jd_last) * DAY
        drift_s = dt_last - dt_first
        span_tt_s = span_from_strings_s + drift_s

        yk = year_key(e["times_ut"][0])
        bound = PERTURBATIONS_S[yk]
        pert = []
        for c in (-bound, bound):
            # Constant shift of the Delta T model by c seconds.
            # Each UT timestamp moves by -c (UT = TT - Delta T), up to the tiny
            # change of Delta T over that shift, which is evaluated explicitly:
            # the shifted UT solves UT' = TT - (Delta T(UT') + c).
            shifted = []
            for jd, dt in zip(jds, dts):
                tt = jd + dt / DAY
                guess = jd - c / DAY
                for _ in range(20):
                    guess = tt - (swe.deltat(guess) * DAY + c) / DAY
                shifted.append(guess)
            span_shifted_s = (max(shifted) - min(shifted)) * DAY
            tt_recovered = [(sj + (swe.deltat(sj) * DAY + c) / DAY) for sj in shifted]
            tt_original = [jd + dt / DAY for jd, dt in zip(jds, dts)]
            max_tt_change_ms = max(abs(a - b) for a, b in zip(tt_recovered, tt_original)) * DAY * 1000.0
            pert.append({
                "delta_t_shift_s": c,
                "ut_timestamps_shift_s": [r((sj - jd) * DAY, 6) for sj, jd in zip(shifted, jds)],
                "elapsed_span_ut_s": r(span_shifted_s, 6),
                "elapsed_span_change_s": r(span_shifted_s - span_from_strings_s, 9),
                "max_tt_crossing_instant_change_ms": r(max_tt_change_ms, 9),
            })

        rows.append({
            "date": yk,
            "first_crossing_ut": e["times_ut"][0],
            "last_crossing_ut": e["times_ut"][-1],
            "bodies_in_time_order": e["bodies"],
            "signs_in_time_order": e["signs"],
            "role_pattern": e["role_pattern"],
            "published_span": e["span_hms"],
            "published_span_s": r(span_published_s, 4),
            "span_from_listed_ut_strings_s": r(span_from_strings_s, 4),
            "delta_t_at_first_crossing_s": r(dt_first, 6),
            "delta_t_at_last_crossing_s": r(dt_last, 6),
            "delta_t_drift_over_window_s": r(drift_s, 9),
            "delta_t_drift_over_window_ms": r(drift_s * 1000.0, 6),
            "abs_delta_t_drift_ms": r(abs(drift_s) * 1000.0, 6),
            "elapsed_span_tt_s": r(span_tt_s, 6),
            "ut_span_minus_tt_span_ms": r(-drift_s * 1000.0, 6),
            "illustrative_delta_t_uncertainty_bound_s": bound,
            "constant_shift_tests": pert,
        })

    cross = None
    if CROSS.exists():
        t = json.loads(CROSS.read_text(encoding="utf-8")).get("towel_day_2001_05_25")
        if t:
            swe_b, sky = t["swiss_ephemeris"], t["skyfield_de440s"]
            cross = {
                "source_file": "verification/towel_day_and_elon.json",
                "swiss_ephemeris_backend": swe_b["backend"],
                "skyfield_backend": sky["backend"],
                "crossing_diff_skyfield_minus_swe_s": {
                    b: r(v["diff_vs_swe_sec"], 6) for b, v in sky["crossings"].items()
                },
                "swiss_ephemeris_elapsed": swe_b["elapsed_hms"],
                "skyfield_de440s_elapsed": sky["elapsed_hms"],
                "elapsed_span_diff_skyfield_minus_swe_s": sky["span_diff_vs_swe_sec"],
                "note": "Both computations stay inside 4h 20m XXs. The Skyfield cross-check covers 25 May 2001 only.",
            }

    max_drift = max(row["abs_delta_t_drift_ms"] for row in rows)
    max_change = max(abs(p["elapsed_span_change_s"]) for row in rows for p in row["constant_shift_tests"])
    max_tt = max(p["max_tt_crossing_instant_change_ms"] for row in rows for p in row["constant_shift_tests"])

    out = {
        "analysis": "Delta T (TT - UT) sensitivity of the elapsed spans of the five exact 4h 20m XXs events at 4 degrees 20 minutes",
        "source_file": "verification/results/headline_8000yr_420_4h20m.json",
        "library": f"pyswisseph {swe.version}; Delta T from swe.deltat (Swiss Ephemeris default Delta T model)",
        "time_scales": {
            "TT": "Terrestrial Time, the uniform time argument of the ephemeris; crossing instants are fixed in TT.",
            "UT": "Universal Time, the rotating-Earth clock used for the published timestamps.",
            "delta_t": "Delta T = TT - UT.",
            "relation": "span_UT = span_TT - (Delta T_last - Delta T_first)",
        },
        "time_string_precision_note": "The listed UT strings are rounded to 0.01 s, so spans recomputed from them can differ from the published spans by up to about 0.02 s. The published spans come from full-precision Julian Days.",
        "events": rows,
        "summary": {
            "max_abs_delta_t_drift_over_any_window_ms": max_drift,
            "max_abs_elapsed_span_change_under_constant_delta_t_shift_s": max_change,
            "max_tt_crossing_instant_change_under_constant_delta_t_shift_ms": max_tt,
            "narrow_window_margin": "The narrow window 4h 20m 00s to 4h 20m 59.99s is 60 s wide; the five spans lie between 4h 20m 05.89s and 4h 20m 44.22s, at least 5.89 s from either edge.",
            "conclusion": (
                f"Across every 4h 20m window, Delta T drifts by at most {max_drift:.3f} ms (4445 BCE), so the UT elapsed span and the TT elapsed span "
                "differ by at most that amount, far below the 0.01 s precision of the published times and far below the smallest margin "
                "(5.89 s) between any of the five spans and the edge of the 60 s narrow window. Under a constant shift of Delta T by the "
                f"illustrative uncertainty bounds, the elapsed span changes by at most {max_change:.6f} s, and the TT crossing instants change by "
                f"{max_tt:.3f} ms. Only the absolute UT wall-clock time of an ancient crossing carries the historical Delta T uncertainty, "
                "and the narrow test uses elapsed spans, not absolute wall-clock times."
            ),
        },
        "de440s_cross_check_25_may_2001": cross,
    }
    OUT.write_text(json.dumps(out, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"pyswisseph {swe.version}: Delta T sensitivity for {len(rows)} events")
    for row in rows:
        print(f"  {row['date']:>9s}  span {row['published_span']:>14s}  dT first {row['delta_t_at_first_crossing_s']:12.3f} s  "
              f"dT last {row['delta_t_at_last_crossing_s']:12.3f} s  drift {row['delta_t_drift_over_window_ms']:+.6f} ms  "
              f"shift +/-{row['illustrative_delta_t_uncertainty_bound_s']:g} s -> span change "
              f"{max(abs(p['elapsed_span_change_s']) for p in row['constant_shift_tests']):.6f} s")
    print(f"Max |drift| {max_drift} ms; max span change under constant shift {max_change} s; max TT change {max_tt} ms")
    if cross:
        print(f"25 May 2001 Skyfield DE440s minus Swiss Ephemeris elapsed span: {cross['elapsed_span_diff_skyfield_minus_swe_s']} s "
              f"({cross['skyfield_de440s_elapsed']} vs {cross['swiss_ephemeris_elapsed']})")
    print(f"Wrote {OUT.relative_to(HERE.parent)}")


if __name__ == "__main__":
    main()

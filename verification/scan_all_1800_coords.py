#!/usr/bin/env python3
"""
100% Exhaustive AD 1–3000 Catalogue across ALL 1,800 degree-minute coordinates (0°00'–29°59'):
  - Question 3: Distribution of triple-crossings (Sun+Saturn at D°MM' sign k, Moon at D°MM' sign (k+1)%12)
                within 260.5 min / 260.522 min / 261.0 min across all 1,800 coordinates.
  - Question 4: Self-encoding configurations where elapsed time matches D hours MM minutes
                (|span - (D*60+MM) min| <= 60s, <= 35s, <= 30s, <= 10s).
  - Step 7 (Steering): Independent verification of Jupiter at 4°20' Cancer on June 28
                across AD 1–3000 (and AD 100–2400), including Austin LMT for 1693 and 2025.
"""
import json
import math
import time
import swisseph as swe
from scipy.optimize import brentq

# Portable paths: works from a fresh clone with no edits.
# Ephemeris folder lookup order: --ephe-dir DIR, $SE_EPHE_PATH, ./ephe next to this script, ../ephe.
import os, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent

def _opt(name):
    if name in sys.argv:
        i = sys.argv.index(name)
        if i + 1 < len(sys.argv):
            return sys.argv[i + 1]
        sys.exit(f"{name} needs a value")
    for a in sys.argv[1:]:
        if a.startswith(name + "="):
            return a.split("=", 1)[1]
    return None

def find_ephe_dir():
    chosen = _opt("--ephe-dir") or os.environ.get("SE_EPHE_PATH")
    if chosen:
        p = Path(chosen).expanduser().resolve()
        if not p.is_dir():
            sys.exit(f"Ephemeris folder not found: {p}")
        return p
    for p in (HERE / "ephe", HERE.parent / "ephe"):
        if p.is_dir() and any(p.glob("*.se1")):
            return p
    sys.exit("Swiss Ephemeris .se1 files not found. Put them in verification/ephe/, or pass --ephe-dir DIR, or set SE_EPHE_PATH. See README.md.")

def find_de440s():
    chosen = _opt("--de440s") or os.environ.get("DE440S_PATH")
    if chosen:
        p = Path(chosen).expanduser().resolve()
        if not p.is_file():
            sys.exit(f"de440s.bsp not found: {p}")
        return p
    for p in (HERE / "de440s.bsp", HERE / "ephe" / "de440s.bsp", HERE.parent / "de440s.bsp", HERE.parent / "ephe" / "de440s.bsp"):
        if p.is_file():
            return p
    sys.exit("de440s.bsp not found. Put it in verification/ or verification/ephe/, or pass --de440s FILE, or set DE440S_PATH. See README.md.")

EPHE_PATH = str(find_ephe_dir())
swe.set_ephe_path(EPHE_PATH)
FLG = swe.FLG_SWIEPH

SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]

def ang_diff(a, b):
    return ((a - b + 180.0) % 360.0) - 180.0

def lon_ut(jd, body):
    xx, flg = swe.calc_ut(jd, body, FLG)
    assert (flg & swe.FLG_SWIEPH), f"Fallback flg={flg} at jd={jd}"
    return xx[0]

def jd_to_date_str(jd):
    cal = swe.GREG_CAL if jd >= 2299160.5 else swe.JUL_CAL
    cal_tag = "Greg" if cal == swe.GREG_CAL else "Jul"
    y, m, d, h = swe.revjul(jd, cal)
    sec_tot = h * 3600.0
    hh = int(sec_tot // 3600)
    mm = int((sec_tot % 3600) // 60)
    ss = sec_tot % 60.0
    yr_str = f"AD {y}" if y > 0 else f"{1 - y} BCE"
    return f"{yr_str}-{m:02d}-{d:02d} {hh:02d}:{mm:02d}:{ss:05.2f} UT ({cal_tag})"

def fmt_span(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60.0
    return f"{h}h {m:02d}m {s:05.2f}s"

t0_wall = time.time()

jd_ad1 = swe.julday(1, 1, 1, 0.0, swe.JUL_CAL)
jd_ad3001 = swe.julday(3001, 1, 1, 0.0, swe.GREG_CAL)

# 1. Find ALL Sun-Saturn conjunctions in AD 1–3000 (with +-3 day padding at edges)
conjunctions = []
t = jd_ad1 - 3.0
prev_d = ang_diff(lon_ut(t, swe.SUN), lon_ut(t, swe.SATURN))
step = 10.0  # synodic period is ~378 days, so 10-day step never misses a conjunction
while t < jd_ad3001 + 3.0:
    t_next = t + step
    cur_d = ang_diff(lon_ut(t_next, swe.SUN), lon_ut(t_next, swe.SATURN))
    # Conjunction: Sun overtakes Saturn -> prev_d < 0 and cur_d >= 0 (small jump, not 180° wrap)
    if prev_d < 0 and cur_d >= 0 and (cur_d - prev_d) < 90.0:
        t_c = brentq(lambda jd: ang_diff(lon_ut(jd, swe.SUN), lon_ut(jd, swe.SATURN)), t, t_next, xtol=1e-9)
        lon_c = lon_ut(t_c, swe.SUN)
        conjunctions.append((t_c, lon_c))
    t = t_next
    prev_d = cur_d

print(f"Found {len(conjunctions)} Sun-Saturn conjunctions in AD 1–3000 ({time.time()-t0_wall:.1f}s)")

# 2. For each conjunction, inspect all degree-minute coordinates within +-1.0° (60 arcmin)
q3_counts_260_5 = [0] * 1800
q3_counts_260_55 = [0] * 1800
q3_counts_261_0 = [0] * 1800
q4_hits_60s = []
max_abs_offset_deg_q3 = 0.0
max_abs_offset_deg_q4 = 0.0

for t_c, lon_c in conjunctions:
    # Center arcminute index on 0..21599 (360° * 60)
    center_arcmin = int(round(lon_c * 60.0))
    # Check +-60 arcminutes (+-1.0°)
    for delta_am in range(-60, 61):
        am_idx = (center_arcmin + delta_am) % 21600
        target_lon = am_idx / 60.0
        k = am_idx // 1800          # sign 0..11
        coord_idx = am_idx % 1800   # 0..1799
        D = coord_idx // 60
        MM = coord_idx % 60
        target_q4_min = D * 60 + MM
        # Fast linear estimate of t_sun and t_sat using speeds at t_c
        # Actually compute exact t_sun and t_sat via brentq around t_c!
        # Wait: first do quick linear check to skip coordinates > 35h apart
        d_deg = ang_diff(target_lon, lon_c)
        # Near conjunction, v_sat ~ 0.10-0.13 deg/d, v_sun ~ 0.95-1.02 deg/d
        # |t_sat - t_sun| ~ |d_deg| * (1/v_sat - 1/v_sun) >= |d_deg| * 6.0 days
        if abs(d_deg) > 0.35:
            continue
        # Exact Sun crossing near t_c (within +-1 day)
        t_sun = brentq(lambda jd: ang_diff(lon_ut(jd, swe.SUN), target_lon), t_c - 1.5, t_c + 1.5, xtol=1e-9)
        if not (jd_ad1 <= t_sun < jd_ad3001):
            continue
        # Exact Saturn crossing near t_c (within +-5 days; Saturn is always direct at conjunction)
        t_sat = brentq(lambda jd: ang_diff(lon_ut(jd, swe.SATURN), target_lon), t_c - 5.0, t_c + 5.0, xtol=1e-9)
        dt_ss_min = abs(t_sat - t_sun) * 1440.0

        need_q3 = dt_ss_min <= 261.0
        need_q4 = dt_ss_min <= (target_q4_min + 1.0)
        if not (need_q3 or need_q4):
            continue

        # Find Moon crossing of target_moon = (target_lon + 30°) % 360° near t_sun
        target_moon = (target_lon + 30.0) % 360.0
        # Moon moves ~11.8–15.3°/day strictly prograde. Check angular distance at t_sun:
        m_diff_at_sun = ang_diff(lon_ut(t_sun, swe.MOON), target_moon)
        # Max window we care about: max(261 min, target_q4_min + 1 min) <= 30.1h = 1.26 days
        # At 15.5°/day, Moon can move at most ~20° in 1.26 days
        max_win_days = max(261.0, target_q4_min + 1.0) / 1440.0
        if abs(m_diff_at_sun) > 16.0 * (max_win_days + 0.15):
            continue
        # Bracket Moon crossing cleanly
        est_tm = t_sun - m_diff_at_sun / 13.176396
        a = est_tm - 0.5
        b = est_tm + 0.5
        fa = ang_diff(lon_ut(a, swe.MOON), target_moon)
        fb = ang_diff(lon_ut(b, swe.MOON), target_moon)
        while fa > 0:
            a -= 0.3
            fa = ang_diff(lon_ut(a, swe.MOON), target_moon)
        while fb < 0:
            b += 0.3
            fb = ang_diff(lon_ut(b, swe.MOON), target_moon)
        t_moon = brentq(lambda jd: ang_diff(lon_ut(jd, swe.MOON), target_moon), a, b, xtol=1e-9)

        span_sec = (max(t_sun, t_sat, t_moon) - min(t_sun, t_sat, t_moon)) * 86400.0
        span_min = span_sec / 60.0

        if span_min <= 261.0:
            q3_counts_261_0[coord_idx] += 1
            if span_min <= 260.55:
                q3_counts_260_55[coord_idx] += 1
            if span_min <= 260.5:
                q3_counts_260_5[coord_idx] += 1
            if abs(d_deg) > max_abs_offset_deg_q3:
                max_abs_offset_deg_q3 = abs(d_deg)

        err_sec = span_sec - target_q4_min * 60.0
        if abs(err_sec) <= 60.0:
            if abs(d_deg) > max_abs_offset_deg_q4:
                max_abs_offset_deg_q4 = abs(d_deg)
            q4_hits_60s.append({
                "coord": f"{D}°{MM:02d}′",
                "D": D,
                "MM": MM,
                "target_hms": f"{D}h {MM:02d}m 00s",
                "sign": SIGNS[k],
                "moon_sign": SIGNS[(k + 1) % 12],
                "t_sun_ut": jd_to_date_str(t_sun),
                "t_sat_ut": jd_to_date_str(t_sat),
                "t_moon_ut": jd_to_date_str(t_moon),
                "elapsed_sec": round(span_sec, 2),
                "elapsed_hms": fmt_span(span_sec),
                "error_sec": round(err_sec, 2),
                "abs_error_sec": round(abs(err_sec), 2),
            })

q4_hits_60s.sort(key=lambda x: x["abs_error_sec"])

def hist(arr):
    h = {}
    for x in arr:
        h[str(x)] = h.get(str(x), 0) + 1
    return h

# 3. Step 7 (Steering): Verify Jupiter at 4°20' Cancer on June 28 across AD 1–3000 (and AD 100–2400)
# Check both "crosses 4°20'00" on June 28 UTC" AND "stands within 4°20'00"..4°20'59" (4°20' whole arcmin) on June 28 UTC"
jup_june28_exact = []
jup_june28_arcmin = []
AUSTIN_LON = -97.7431  # West
LMT_OFFSET_HOURS = AUSTIN_LON / 15.0  # -6.5162067 h (-6h 30m 58.34s)

for yr in range(1, 3001):
    cal = swe.GREG_CAL if yr >= 1583 else swe.JUL_CAL
    jd0 = swe.julday(yr, 6, 28, 0.0, cal)
    jd1 = swe.julday(yr, 6, 29, 0.0, cal)
    l0 = lon_ut(jd0, swe.JUPITER)
    l1 = lon_ut(jd1, swe.JUPITER)
    # Check if Jupiter is anywhere near 94°20' (94.3333°..94.3500°) on June 28 UTC
    # Jupiter moves ~0.22°/day near June 28 conjunction with Cancer Sun
    if abs(ang_diff(l0, 94.333333)) < 1.0:
        d0 = ang_diff(l0, 94.0 + 20.0/60.0)
        d1 = ang_diff(l1, 94.0 + 20.0/60.0)
        lo = min(l0, l1)
        hi = max(l0, l1)
        # Overlaps [94°20'00", 94°21'00")?
        if hi >= 94.0 + 20.0/60.0 and lo < 94.0 + 21.0/60.0:
            rec = {
                "year": yr,
                "calendar": "Greg" if cal == swe.GREG_CAL else "Jul",
                "lon_00utc": round(l0, 5),
                "lon_24utc": round(l1, 5),
            }
            if (d0 <= 0 <= d1) or (d1 <= 0 <= d0):
                jd_ex = brentq(lambda jd: ang_diff(lon_ut(jd, swe.JUPITER), 94.0 + 20.0/60.0), jd0, jd1, xtol=1e-9)
                _, _, _, h_ut = swe.revjul(jd_ex, cal)
                # Compute Austin LMT
                h_lmt = h_ut + LMT_OFFSET_HOURS
                day_shift = 0
                if h_lmt < 0:
                    h_lmt += 24.0
                    day_shift = -1
                hh = int(h_lmt)
                mm = int((h_lmt - hh) * 60)
                ss = ((h_lmt - hh) * 60 - mm) * 60
                rec["exact_420_00_ut"] = jd_to_date_str(jd_ex)
                rec["austin_lmt"] = f"{'June 27' if day_shift == -1 else 'June 28'} {hh:02d}:{mm:02d}:{ss:05.2f} LMT"
                # Also check Austin Vertex at exact 4°20'00"
                _, am = swe.houses(jd_ex, 30.2672, AUSTIN_LON, b'P')
                rec["austin_vertex_lon"] = round(am[3], 4)
                jup_june28_exact.append(rec)
            jup_june28_arcmin.append(rec)

out = {
    "ephemeris": f"pyswisseph {swe.version}, FLG_SWIEPH (JPL DE441-based .se1), apparent geocentric tropical ecliptic of date",
    "sun_saturn_conjunctions_AD_1_3000": len(conjunctions),
    "completeness_check": {
        "search_half_width_deg": 0.35,
        "max_observed_offset_deg_q3": round(max_abs_offset_deg_q3, 5),
        "max_observed_offset_deg_q4": round(max_abs_offset_deg_q4, 5),
    },
    "q3_all_1800_coordinates_AD_1_3000": {
        "le_260_5_min": {
            "total_matches": sum(q3_counts_260_5),
            "mean_per_coord": round(sum(q3_counts_260_5) / 1800.0, 4),
            "max_in_one_coord": max(q3_counts_260_5),
            "histogram": hist(q3_counts_260_5),
            "count_at_4deg20": q3_counts_260_5[4*60 + 20],
        },
        "le_260_55_min": {
            "total_matches": sum(q3_counts_260_55),
            "mean_per_coord": round(sum(q3_counts_260_55) / 1800.0, 4),
            "max_in_one_coord": max(q3_counts_260_55),
            "histogram": hist(q3_counts_260_55),
            "count_at_4deg20": q3_counts_260_55[4*60 + 20],
        },
        "le_261_0_min": {
            "total_matches": sum(q3_counts_261_0),
            "mean_per_coord": round(sum(q3_counts_261_0) / 1800.0, 4),
            "max_in_one_coord": max(q3_counts_261_0),
            "histogram": hist(q3_counts_261_0),
            "count_at_4deg20": q3_counts_261_0[4*60 + 20],
        },
    },
    "q4_self_encoding_AD_1_3000": {
        "count_le_60s": len(q4_hits_60s),
        "count_le_35s": sum(1 for x in q4_hits_60s if x["abs_error_sec"] <= 35.0),
        "count_le_30s": sum(1 for x in q4_hits_60s if x["abs_error_sec"] <= 30.0),
        "count_le_10s": sum(1 for x in q4_hits_60s if x["abs_error_sec"] <= 10.0),
        "all_hits_le_60s": q4_hits_60s,
    },
    "step7_jupiter_420_cancer_june28_AD_1_3000": {
        "exact_crossings_AD_1_3000": jup_june28_exact,
        "exact_crossings_AD_100_2400": [r for r in jup_june28_exact if 100 <= r["year"] <= 2400],
        "in_420_arcmin_AD_1_3000": jup_june28_arcmin,
    },
    "wall_seconds": round(time.time() - t0_wall, 2),
}

with open(HERE / "q3_q4_and_jupiter_results.json", "w") as f:
    json.dump(out, f, indent=2)

print(json.dumps({
    "conjunctions": out["sun_saturn_conjunctions_AD_1_3000"],
    "completeness": out["completeness_check"],
    "q3": out["q3_all_1800_coordinates_AD_1_3000"],
    "q4_counts": {k: v for k, v in out["q4_self_encoding_AD_1_3000"].items() if k != "all_hits_le_60s"},
    "q4_top15": out["q4_self_encoding_AD_1_3000"]["all_hits_le_60s"][:15],
    "jupiter_june28_exact_AD_1_3000": jup_june28_exact,
    "wall_seconds": out["wall_seconds"],
}, indent=2))

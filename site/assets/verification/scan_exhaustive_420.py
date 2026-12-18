#!/usr/bin/env python3
"""
100% Exhaustive Ephemeris Verification of 4°20' Triple Crossings (Sun + Planet at 4°20' sign k,
Moon at 4°20' sign (k+1)%12) using Swiss Ephemeris FLG_SWIEPH (JPL DE441-based .se1 files).

Covers:
  - Task 3: Exhaustive AD 1–3000 (36,000 Sun crossings, Saturn) + Top 10 closest runner-ups
  - Task 4 (Q1): Exhaustive 5000 BCE – AD 3000 (8,000 years, ~96,000 Sun crossings, Saturn) + Top 10
  - Task 5 (Q2): Exhaustive AD 1–3000 for all 8 planets (Mercury..Pluto)
"""
import json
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
TARGET_OFFSET = 4.0 + 20.0 / 60.0  # 4°20'00"

def ang_diff(a, b):
    return ((a - b + 180.0) % 360.0) - 180.0

def jd_to_date_str(jd):
    # Julian calendar before 1582-10-15 (JD 2299160.5), Gregorian from 1582-10-15
    cal = swe.GREG_CAL if jd >= 2299160.5 else swe.JUL_CAL
    cal_tag = "Greg" if cal == swe.GREG_CAL else "Jul"
    y, m, d, h = swe.revjul(jd, cal)
    sec_tot = h * 3600.0
    hh = int(sec_tot // 3600)
    mm = int((sec_tot % 3600) // 60)
    ss = sec_tot % 60.0
    if y <= 0:
        yr_str = f"{1 - y} BCE"
    else:
        yr_str = f"AD {y}"
    return f"{yr_str}-{m:02d}-{d:02d} {hh:02d}:{mm:02d}:{ss:05.2f} UT ({cal_tag})"

def fmt_span(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60.0
    return f"{h}h {m:02d}m {s:05.2f}s"

def lon_ut(jd, body):
    xx, flg = swe.calc_ut(jd, body, FLG)
    assert (flg & swe.FLG_SWIEPH), f"Fell back from SWIEPH at jd={jd}, body={body}, flg={flg}"
    return xx[0]

def find_all_sun_crossings(jd_start, jd_end):
    """
    March monotonically through [jd_start, jd_end] to find EVERY Sun crossing of 30*k + 4°20'.
    Sun moves ~0.95–1.02°/day strictly prograde, so stepping 10 days never skips a 30° sign.
    """
    crossings = []
    # Find first target ahead of jd_start
    l0 = lon_ut(jd_start, swe.SUN)
    # Which sign target 30*k + 4.3333 is next?
    k = int(((l0 - TARGET_OFFSET) % 360.0) // 30.0)
    # Next target index is (k + 1) % 12
    k = (k + 1) % 12
    t = jd_start
    while True:
        target = k * 30.0 + TARGET_OFFSET
        d = (target - lon_ut(t, swe.SUN)) % 360.0
        # Estimate crossing time (~0.9856°/day)
        est = t + d / 0.985647
        a = max(jd_start, est - 2.5)
        b = est + 2.5
        if a > jd_end:
            break
        fa = ang_diff(lon_ut(a, swe.SUN), target)
        fb = ang_diff(lon_ut(b, swe.SUN), target)
        # Expand bracket if needed (eccentricity can shift ~1 day)
        while fa > 0:
            a -= 1.0
            fa = ang_diff(lon_ut(a, swe.SUN), target)
        while fb < 0:
            b += 1.0
            fb = ang_diff(lon_ut(b, swe.SUN), target)
        t_cross = brentq(lambda jd: ang_diff(lon_ut(jd, swe.SUN), target), a, b, xtol=1e-9)
        if t_cross > jd_end:
            break
        if t_cross >= jd_start:
            crossings.append((t_cross, k))
        t = t_cross + 1.0
        k = (k + 1) % 12
    return crossings

def find_body_crossings_in_window(body, target, t_center, half_window_days, step_hours=2.0):
    """Find all crossings of target longitude by body in [t_center - half_window, t_center + half_window]."""
    # Quick coarse filter: check center distance first!
    # Max daily speeds: Moon < 16°/d, Mercury < 2.3°/d, Venus < 1.3°/d, Mars < 0.8°/d,
    # Jupiter < 0.25°/d, Saturn < 0.14°/d, Uranus < 0.07°/d, Neptune < 0.05°/d, Pluto < 0.05°/d
    max_speed = {
        swe.MOON: 16.5, swe.MERCURY: 2.5, swe.VENUS: 1.5, swe.MARS: 0.9,
        swe.JUPITER: 0.3, swe.SATURN: 0.2, swe.URANUS: 0.1, swe.NEPTUNE: 0.1, swe.PLUTO: 0.1
    }[body]
    c_diff = abs(ang_diff(lon_ut(t_center, body), target))
    if c_diff > max_speed * half_window_days + 0.5:
        return []
    step = step_hours / 24.0
    t0 = t_center - half_window_days
    t1 = t_center + half_window_days
    ts = []
    cur = t0
    while cur < t1:
        ts.append(cur)
        cur += step
    ts.append(t1)
    vals = [ang_diff(lon_ut(x, body), target) for x in ts]
    roots = []
    for i in range(len(ts) - 1):
        v0, v1 = vals[i], vals[i + 1]
        if v0 == 0.0:
            roots.append(ts[i])
        elif (v0 < 0 and v1 > 0) or (v0 > 0 and v1 < 0):
            # Guard against 180° wrap
            if abs(v1 - v0) < 90.0:
                r = brentq(lambda jd: ang_diff(lon_ut(jd, body), target), ts[i], ts[i + 1], xtol=1e-9)
                roots.append(r)
    return roots

def scan_planet(sun_crossings, body, planet_name, half_window_days=3.0, top_n=15):
    """
    For every Sun crossing (t_sun, k), find all (Planet at 30*k+4°20', Moon at 30*((k+1)%12)+4°20')
    within +-half_window_days of t_sun, compute exact elapsed span = max - min.
    """
    candidates = []
    for t_sun, k in sun_crossings:
        target_p = k * 30.0 + TARGET_OFFSET
        p_roots = find_body_crossings_in_window(body, target_p, t_sun, half_window_days, step_hours=2.0)
        if not p_roots:
            continue
        target_m = ((k + 1) % 12) * 30.0 + TARGET_OFFSET
        # Moon crosses 30° once per ~27.3 days; search around [min(t_sun, p)-half_window, max(t_sun, p)+half_window]
        m_roots = find_body_crossings_in_window(swe.MOON, target_m, t_sun, half_window_days, step_hours=2.0)
        if not m_roots:
            continue
        for tp in p_roots:
            for tm in m_roots:
                span_sec = (max(t_sun, tp, tm) - min(t_sun, tp, tm)) * 86400.0
                candidates.append({
                    "planet": planet_name,
                    "sign": SIGNS[k],
                    "moon_sign": SIGNS[(k + 1) % 12],
                    "t_sun_jd": t_sun,
                    "t_planet_jd": tp,
                    "t_moon_jd": tm,
                    "t_sun_ut": jd_to_date_str(t_sun),
                    "t_planet_ut": jd_to_date_str(tp),
                    "t_moon_ut": jd_to_date_str(tm),
                    "elapsed_sec": round(span_sec, 2),
                    "elapsed_min": round(span_sec / 60.0, 4),
                    "elapsed_hms": fmt_span(span_sec),
                })
    candidates.sort(key=lambda x: x["elapsed_sec"])
    return candidates[:top_n], [c for c in candidates if c["elapsed_min"] <= 261.0]

t0_wall = time.time()

# Date boundaries:
# 5000 BCE = astronomical year -4999, Jan 1 00:00 UT (Julian calendar)
jd_5000bce = swe.julday(-4999, 1, 1, 0.0, swe.JUL_CAL)
# AD 1, Jan 1 00:00 UT (Julian calendar)
jd_ad1 = swe.julday(1, 1, 1, 0.0, swe.JUL_CAL)
# AD 3001, Jan 1 00:00 UT (Gregorian calendar) -> covers all of AD 1..3000 inclusive
jd_ad3001 = swe.julday(3001, 1, 1, 0.0, swe.GREG_CAL)

print("Finding all Sun 4°20' crossings from 5000 BCE to AD 3000...")
all_sun = find_all_sun_crossings(jd_5000bce, jd_ad3001)
ad_sun = [x for x in all_sun if x[0] >= jd_ad1]
bce_sun = [x for x in all_sun if x[0] < jd_ad1]
print(f"Total Sun crossings 5000 BCE–AD 3000: {len(all_sun)} (BCE: {len(bce_sun)}, AD 1–3000: {len(ad_sun)}) in {time.time()-t0_wall:.1f}s")

# Task 3: Saturn AD 1–3000 (search +-5 days to guarantee true top 10 runner-ups)
t1 = time.time()
sat_ad_top, sat_ad_matches = scan_planet(ad_sun, swe.SATURN, "Saturn", half_window_days=5.0, top_n=15)
print(f"Task 3 (Saturn AD 1–3000) done in {time.time()-t1:.1f}s: {len(sat_ad_matches)} within 261 min")

# Task 4 (Q1): Saturn 5000 BCE – AD 3000 (8,000 years)
t1 = time.time()
sat_8k_top, sat_8k_matches = scan_planet(all_sun, swe.SATURN, "Saturn", half_window_days=5.0, top_n=15)
print(f"Task 4 (Saturn 5000 BCE–AD 3000) done in {time.time()-t1:.1f}s: {len(sat_8k_matches)} within 261 min")

# Task 5 (Q2): All 8 planets AD 1–3000 (search +-0.5 days = +-12h around t_sun, well beyond 261 min = 4.35h)
PLANETS = [
    ("Mercury", swe.MERCURY),
    ("Venus",   swe.VENUS),
    ("Mars",    swe.MARS),
    ("Jupiter", swe.JUPITER),
    ("Saturn",  swe.SATURN),
    ("Uranus",  swe.URANUS),
    ("Neptune", swe.NEPTUNE),
    ("Pluto",   swe.PLUTO),
]
q2_results = {}
for pname, pcode in PLANETS:
    t1 = time.time()
    top_p, matches_p = scan_planet(ad_sun, pcode, pname, half_window_days=0.5, top_n=5)
    q2_results[pname] = {
        "count_le_260_5_min": sum(1 for c in matches_p if c["elapsed_min"] <= 260.5),
        "count_le_261_0_min": len(matches_p),
        "matches_le_261_0_min": matches_p,
        "closest_5": top_p,
    }
    print(f"Q2 {pname:8s}: <=260.5m: {q2_results[pname]['count_le_260_5_min']}, <=261.0m: {len(matches_p)} ({time.time()-t1:.1f}s)")

results = {
    "ephemeris": f"pyswisseph {swe.version}, FLG_SWIEPH (JPL DE441-based .se1), apparent geocentric tropical ecliptic of date",
    "sun_crossing_counts": {
        "5000_BCE_to_AD_3000": len(all_sun),
        "5000_BCE_to_1_BCE": len(bce_sun),
        "AD_1_to_AD_3000": len(ad_sun),
    },
    "task3_saturn_AD_1_3000": {
        "matches_le_260_5_min": [c for c in sat_ad_matches if c["elapsed_min"] <= 260.5],
        "matches_le_261_0_min": sat_ad_matches,
        "top_15_closest": sat_ad_top,
    },
    "task4_q1_saturn_5000BCE_AD3000": {
        "matches_le_260_5_min": [c for c in sat_8k_matches if c["elapsed_min"] <= 260.5],
        "matches_le_261_0_min": sat_8k_matches,
        "top_15_closest": sat_8k_top,
    },
    "task5_q2_all_planets_AD_1_3000": q2_results,
    "total_wall_seconds": round(time.time() - t0_wall, 2),
}

out_path = str(HERE / "scan_420_results.json")
with open(out_path, "w") as f:
    json.dump(results, f, indent=2)
print(f"Saved {out_path} in {time.time()-t0_wall:.1f}s")

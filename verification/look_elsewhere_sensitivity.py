#!/usr/bin/env python3
"""
Expanded look-elsewhere sensitivity analysis, AD 1 to AD 3000, for Bookof42/towelday.

A look-elsewhere critique asks: if the test were widened beyond the First Towel Day
configuration (Sun + Moon + Saturn at 4°20′), how often would some alignment qualify?
This script measures that directly, under progressively looser definitions.

Conventions match verification/README.md and scan_all_1800_coords.py:
  pyswisseph with FLG_SWIEPH (JPL DE441-based .se1 files), apparent geocentric tropical
  ecliptic longitude of date; a coordinate is a whole arcminute D°MM′ within a sign
  (longitude mod 30°), so there are 1,800 coordinates;
  "role" pattern (the First Towel Day geometry): two bodies at D°MM′ of sign k, and the
  Moon at D°MM′ of the NEXT sign (k+1) mod 12;
  span = latest minus earliest of the three crossing times; a match has span <= 261.0 min;
  range AD 1 to AD 3000; an event is counted when its Sun crossing (or, for triples
  without the Sun, its earliest crossing) falls inside the range;
  an "episode" groups hits of the same three bodies whose anchors lie within 2 days.

Bodies: the nine bodies Sun through Neptune. Pluto is scanned too, but only so that the
event files are complete; Pluto is excluded from every count reported here.

Usage (from the repository root or from verification/):
  python3 verification/look_elsewhere_sensitivity.py headline-8000
      8,000-year headline test (5000 BCE to AD 3000): three bodies crossing 4°20′ with an
      elapsed span of 4h 20m XXs, for Sun + Moon + Saturn and for any 3 of the 9 bodies,
      with and without the adjacent-sign role pattern. Writes
      results/headline_8000yr_420_4h20m.json (well under a minute).
  python3 verification/look_elsewhere_sensitivity.py run-all --jobs 8
      sweeps AD 1-3000 in 12 chunks (one process per chunk, --jobs at a time),
      then writes results/look_elsewhere_sensitivity_summary.json and
      results/look_elsewhere_sensitivity_events.json
  python3 verification/look_elsewhere_sensitivity.py sweep --chunk 3 --chunks 12
      runs one chunk only (writes results/chunks/events_c03.json)
  python3 verification/look_elsewhere_sensitivity.py summarize
      rebuilds the summary from the chunk files already in results/chunks/
  python3 verification/look_elsewhere_sensitivity.py sweep --start-jd A --end-jd B --tag test
      sweeps any Julian-day range (useful for a quick check)
  Options: --ephe-dir DIR (or SE_EPHE_PATH), --out-dir DIR, --jobs N.

Runtime: a full AD 1-3000 sweep takes roughly 20 minutes per chunk on one core
(about 35 minutes wall time with 8 cores). Each chunk file is about 25 MB; the
committed outputs in results/ are the compact summary and the filtered event list.
"""
import argparse
import glob
import json
import os
import subprocess
import sys
import time
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import swisseph as swe
from scipy.optimize import brentq

HERE = Path(__file__).resolve().parent
FLG = swe.FLG_SWIEPH
BODIES = [("Sun", swe.SUN), ("Moon", swe.MOON), ("Mercury", swe.MERCURY), ("Venus", swe.VENUS),
          ("Mars", swe.MARS), ("Jupiter", swe.JUPITER), ("Saturn", swe.SATURN),
          ("Uranus", swe.URANUS), ("Neptune", swe.NEPTUNE), ("Pluto", swe.PLUTO)]
NAMES = [b[0] for b in BODIES]
IDX = {n: i for i, n in enumerate(NAMES)}
SUN, MOON = IDX["Sun"], IDX["Moon"]
SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
         "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"]
NINE = {"Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"}
PLANETS = ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"]
SPECIAL = {"0°42′": 42, "4°20′": 260, "14°20′": 860, "24°20′": 1460}
STEP = 1.0 / 24.0
AM = 1.0 / 60.0
WIN = 261.0
MARGIN = 15.0  # minutes of coarse margin for linear-interpolation error
PAD = 3.0      # days scanned beyond each chunk edge


def find_ephe_dir(chosen):
    chosen = chosen or os.environ.get("SE_EPHE_PATH")
    if chosen:
        p = Path(chosen).expanduser().resolve()
        if not p.is_dir():
            sys.exit(f"Ephemeris folder not found: {p}")
        return p
    for p in (HERE / "ephe", HERE.parent / "ephe"):
        if p.is_dir() and any(p.glob("*.se1")):
            return p
    sys.exit("Swiss Ephemeris .se1 files not found. Put them in verification/ephe/, or pass --ephe-dir DIR, or set SE_EPHE_PATH. See README.md.")


def ang_diff(a, b):
    return ((a - b + 180.0) % 360.0) - 180.0


def lon_ut(jd, body):
    xx, flg = swe.calc_ut(jd, body, FLG)
    if not (flg & swe.FLG_SWIEPH):
        sys.exit(f"Swiss Ephemeris fell back to another model (flag {flg}) at jd={jd}")
    return xx[0]


def jd_to_str(jd):
    cal = swe.GREG_CAL if jd >= 2299160.5 else swe.JUL_CAL
    y, m, d, h = swe.revjul(jd, cal)
    s = h * 3600.0
    hh = int(s // 3600)
    mm = int((s % 3600) // 60)
    ss = s % 60
    ys = f"AD {y}" if y > 0 else f"{1 - y} BCE"
    return f"{ys}-{m:02d}-{d:02d} {hh:02d}:{mm:02d}:{ss:05.2f} UT ({'Greg' if cal == swe.GREG_CAL else 'Jul'})"


def fmt_span(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60
    return f"{h}h {m:02d}m {s:05.2f}s"


def coord_label(c):
    return f"{c // 60}°{c % 60:02d}′"


def refine(jd, bi, am_abs):
    target = am_abs * AM
    code = BODIES[bi][1]
    a, b = jd - STEP, jd + STEP
    fa = ang_diff(lon_ut(a, code), target)
    fb = ang_diff(lon_ut(b, code), target)
    tries = 0
    while fa * fb > 0 and tries < 8:
        a -= STEP
        b += STEP
        tries += 1
        fa = ang_diff(lon_ut(a, code), target)
        fb = ang_diff(lon_ut(b, code), target)
    if fa * fb > 0:
        return jd, False
    return brentq(lambda t: ang_diff(lon_ut(t, code), target), a, b, xtol=1e-9), True


def crossings_between(t_a, lons_a, t_b, lons_b):
    """Crossings of whole-arcminute absolute longitudes in (t_a, t_b] for each body."""
    res = []
    for bi in range(len(BODIES)):
        u0 = lons_a[bi]
        d = ang_diff(lons_b[bi], lons_a[bi])
        u1 = u0 + d
        if d == 0:
            continue
        lo, hi = min(u0, u1), max(u0, u1)
        m0 = int(np.floor(lo / AM + 1e-9)) + 1
        while m0 * AM <= lo + 1e-12:
            m0 += 1
        m1 = int(np.floor(hi / AM + 1e-9))
        while m1 * AM > hi + 1e-12:
            m1 -= 1
        for m in range(m0, m1 + 1):
            frac = (m * AM - u0) / (u1 - u0)
            res.append((t_a + frac * (t_b - t_a), bi, m % 21600))
    res.sort()
    return res


def range_bounds():
    return (swe.julday(1, 1, 1, 0.0, swe.JUL_CAL), swe.julday(3001, 1, 1, 0.0, swe.GREG_CAL))


def sweep(jd_lo, jd_hi, out_file):
    """Find every triple of distinct bodies crossing the same coordinate within the coarse window."""
    t0 = time.time()
    lookback = (WIN + MARGIN) / 1440.0
    t = jd_lo - PAD
    prev = [lon_ut(t, c) for _, c in BODIES]
    active = []
    raw_events = []
    n_cross = 0
    while t < jd_hi + PAD:
        t_next = t + STEP
        cur = [lon_ut(t_next, c) for _, c in BODIES]
        new = crossings_between(t, prev, t_next, cur)
        n_cross += len(new)
        for (tc, bi, am) in new:
            cutoff = tc - lookback
            if active and active[0]["t"] < cutoff:
                active = [a for a in active if a["t"] >= cutoff]
            c = am % 1800
            s = am // 1800
            same = [a for a in active if a["c"] == c]
            if len(same) >= 2:
                for p in range(len(same)):
                    for q in range(p + 1, len(same)):
                        a1, a2 = same[p], same[q]
                        bodies = (a1["b"], a2["b"], bi)
                        if len(set(bodies)) < 3:
                            continue
                        raw_events.append({
                            "members": [(a1["t"], a1["b"], a1["am"]), (a2["t"], a2["b"], a2["am"]), (tc, bi, am)],
                            "bodies": bodies, "signs": (a1["s"], a2["s"], s), "coord": c})
            active.append({"t": tc, "b": bi, "am": am, "c": c, "s": s})
        t = t_next
        prev = cur
    print(f"crossings scanned: {n_cross}; coarse candidate triples: {len(raw_events)}; {time.time() - t0:.1f}s", flush=True)

    cache = {}

    def R(tc, bi, am):
        key = (bi, am, round(tc, 4))
        if key not in cache:
            cache[key] = refine(tc, bi, am)
        return cache[key]

    events = []
    unrefined = 0
    for e in raw_events:
        tr = []
        for (tc, bi, am) in e["members"]:
            r, ok = R(tc, bi, am)
            if not ok:
                unrefined += 1
            tr.append(r)
        span = (max(tr) - min(tr)) * 1440.0
        bodies, signs = e["bodies"], e["signs"]
        role, role_sign = False, None
        if MOON in bodies:
            mi = bodies.index(MOON)
            m = signs[mi]
            others = [signs[x] for x in range(3) if x != mi]
            if others[0] == others[1] == (m - 1) % 12:
                role, role_sign = True, (m - 1) % 12
        anchor = tr[bodies.index(SUN)] if SUN in bodies else min(tr)
        events.append({
            "bodies": [NAMES[b] for b in bodies],
            "signs": [SIGNS[s] for s in signs],
            "coord": coord_label(e["coord"]), "coord_idx": e["coord"],
            "times_ut": [jd_to_str(x) for x in tr],
            "jd": [round(x, 7) for x in tr],
            "span_min": round(span, 4), "span_hms": fmt_span(span * 60.0),
            "role_pattern": role, "role_sign": SIGNS[role_sign] if role_sign is not None else None,
            "moon_sign": SIGNS[signs[bodies.index(MOON)]] if MOON in bodies else None,
            "in_range": bool(jd_lo <= anchor < jd_hi),
            "anchor_jd": anchor,
        })
    print(f"refined; unrefined crossings: {unrefined}; {time.time() - t0:.1f}s", flush=True)
    out_file.parent.mkdir(parents=True, exist_ok=True)
    with open(out_file, "w") as f:
        json.dump({"jd_lo": jd_lo, "jd_hi": jd_hi, "events": events}, f)
    print("saved", out_file, flush=True)


def episodes(evs, gap_days=2.0):
    """Group coordinate-level hits of the same three bodies into episodes."""
    groups = defaultdict(list)
    for e in evs:
        groups[tuple(sorted(e["bodies"]))].append(e)
    n = 0
    for lst in groups.values():
        lst.sort(key=lambda e: e["anchor_jd"])
        last = None
        for e in lst:
            if last is None or e["anchor_jd"] - last > gap_days:
                n += 1
            last = e["anchor_jd"]
    return n


def slim(e):
    return {k: e[k] for k in ("bodies", "signs", "coord", "span_hms", "span_min", "role_pattern", "times_ut")}


def headline_bounds():
    """5000 BCE (astronomical year -4999) Jan 1 00:00 UT to AD 3001 Jan 1 00:00 UT, as in scan_exhaustive_420.py."""
    return (swe.julday(-4999, 1, 1, 0.0, swe.JUL_CAL), swe.julday(3001, 1, 1, 0.0, swe.GREG_CAL))


TARGETS_420 = [k * 30.0 + 4.0 + 20.0 / 60.0 for k in range(12)]


def crossings_of_420(bi, jd_lo, jd_hi):
    """Every crossing of 4°20′ of any sign by one body in [jd_lo, jd_hi]. Returns (jd, sign index)."""
    name, code = BODIES[bi]
    out = []
    if code in (swe.SUN, swe.MOON):
        cross = swe.solcross_ut if code == swe.SUN else swe.mooncross_ut
        for k, target in enumerate(TARGETS_420):
            x = jd_lo
            while True:
                x = cross(target, x + 1e-6, FLG)
                if x > jd_hi:
                    break
                out.append((x, k))
        out.sort()
        return out

    # Planets: the longitude is computed once per step and tested against all 12 targets.
    # Step: 1 day for Mercury, Venus and Mars; 5 days for Jupiter, Saturn, Uranus and Neptune.
    # A planet moves well under 90° in such a step. An interval can hold two crossings of one
    # longitude only if the planet stations inside it, so intervals containing a station
    # (longitude speed changes sign) are rescanned hour by hour.
    step = 1.0 if code in (swe.MERCURY, swe.VENUS, swe.MARS) else 5.0

    def state(q):
        xx = swe.calc_ut(q, code, FLG | swe.FLG_SPEED)[0]
        return xx[0], xx[3]

    def scan(a, b, st, la):
        t = a
        while t < b:
            t2 = min(t + st, b)
            lb = lon_ut(t2, code)
            for k, target in enumerate(TARGETS_420):
                fa = ang_diff(la, target)
                fb = ang_diff(lb, target)
                if fa == 0.0:
                    out.append((t, k))
                elif fa * fb < 0 and abs(fb - fa) < 90.0:
                    out.append((brentq(lambda q, tg=target: ang_diff(lon_ut(q, code), tg), t, t2, xtol=1e-9), k))
            t, la = t2, lb
        return la

    t = jd_lo
    lon, spd = state(t)
    while t < jd_hi:
        t2 = min(t + step, jd_hi)
        lon2, spd2 = state(t2)
        if spd * spd2 < 0:
            scan(t, t2, STEP, lon)
        else:
            scan(t, t2, step, lon)
        t, lon, spd = t2, lon2, spd2
    out.sort()
    return out


def headline(out_dir):
    """8,000-year headline test: 4°20′ with an elapsed span of 4h 20m XXs, 5000 BCE to AD 3000, nine bodies."""
    t0 = time.time()
    jd_lo, jd_hi = headline_bounds()
    pad = 1.0
    nine = [i for i, n in enumerate(NAMES) if n in NINE]
    cross = []
    for bi in nine:
        c = crossings_of_420(bi, jd_lo - pad, jd_hi + pad)
        cross += [(t, bi, k) for (t, k) in c]
        print(f"{NAMES[bi]:8s} crossings of 4°20′ (any sign): {len(c)}", flush=True)
    cross.sort()
    win = WIN / 1440.0
    triples = []
    n = len(cross)
    for i in range(n):
        group = []
        j = i + 1
        while j < n and cross[j][0] - cross[i][0] <= win + 1e-9:
            group.append(j)
            j += 1
        for a in range(len(group)):
            for b in range(a + 1, len(group)):
                idx = (i, group[a], group[b])
                bodies = tuple(cross[x][1] for x in idx)
                if len(set(bodies)) < 3:
                    continue
                ts = [cross[x][0] for x in idx]
                span = (max(ts) - min(ts)) * 1440.0
                if span > WIN:
                    continue
                signs = tuple(cross[x][2] for x in idx)
                role = False
                if MOON in bodies:
                    mi = bodies.index(MOON)
                    m = signs[mi]
                    others = [signs[x] for x in range(3) if x != mi]
                    role = others[0] == others[1] == (m - 1) % 12
                anchor = ts[bodies.index(SUN)] if SUN in bodies else min(ts)
                if not (jd_lo <= anchor < jd_hi):
                    continue
                order = sorted(range(3), key=lambda x: ts[x])
                triples.append({
                    "bodies": [NAMES[bodies[x]] for x in order],
                    "signs": [SIGNS[signs[x]] for x in order],
                    "coord": "4°20′",
                    "span_hms": fmt_span(span * 60.0), "span_min": round(span, 4),
                    "role_pattern": role,
                    "times_ut": [jd_to_str(ts[x]) for x in order],
                    "anchor_jd": anchor,
                })
    # a triple whose members include two crossings of one body is already excluded; dedupe identical triples
    seen, T = set(), []
    for e in triples:
        key = (tuple(sorted(zip(e["bodies"], e["signs"]))), tuple(e["times_ut"]))
        if key in seen:
            continue
        seen.add(key)
        T.append(e)
    T.sort(key=lambda e: e["anchor_jd"])

    def exact(e):
        return 260.0 <= e["span_min"] < 261.0

    def is_sms(e):
        return set(e["bodies"]) == {"Sun", "Moon", "Saturn"}

    def strip(e):
        return {k: v for k, v in e.items() if k != "anchor_jd"}

    ad1 = swe.julday(1, 1, 1, 0.0, swe.JUL_CAL)

    def block(lst):
        ex = [e for e in lst if exact(e)]
        return {
            "span_le_261_min": len(lst),
            "span_4h20m_XXs": len(ex),
            "span_4h20m_XXs_events": [strip(e) for e in ex],
        }

    any3 = T
    role3 = [e for e in T if e["role_pattern"]]
    sms = [e for e in role3 if is_sms(e)]
    result = {
        "analysis": "8,000-year headline test: three bodies crossing 4°20′ with an elapsed span of 4h 20m XXs",
        "range": "5000 BCE to AD 3000 (5000 BCE = 1 Jan -4999 Julian, 00:00 UT; through 31 Dec AD 3000)",
        "jd_range": [jd_lo, jd_hi],
        "ephemeris": "Swiss Ephemeris (pyswisseph), FLG_SWIEPH, JPL DE441-based .se1 files",
        "bodies": "Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune",
        "definitions": {
            "4deg20": "a body crosses 4°20′ of any zodiac sign (apparent geocentric tropical ecliptic longitude of date)",
            "span_4h20m_XXs": "260.0 <= span_min < 261.0, that is an elapsed span written 4h 20m XX s",
            "span_le_261": "span <= 261.0 min (4h 21m), the window used by the repository baseline",
            "role_pattern": "two bodies at 4°20′ of sign k, the Moon at 4°20′ of the next sign (k+1) mod 12",
            "counted_by": "the Sun crossing if the Sun is in the triple, otherwise the earliest crossing",
        },
        "headline_5000BCE_AD3000": {
            "sun_moon_saturn_role_pattern": block(sms),
            "any_3_of_9_role_pattern": block(role3),
            "any_3_of_9_any_signs_any_order": block(any3),
        },
        "same_test_restricted_to_AD_1_3000": {
            "sun_moon_saturn_role_pattern": block([e for e in sms if e["anchor_jd"] >= ad1]),
            "any_3_of_9_role_pattern": block([e for e in role3 if e["anchor_jd"] >= ad1]),
            "any_3_of_9_any_signs_any_order": block([e for e in any3 if e["anchor_jd"] >= ad1]),
        },
        "all_any3_hits_span_le_261_5000BCE_AD3000": [strip(e) for e in any3],
        "wall_seconds": round(time.time() - t0, 1),
    }
    wall = result.pop("wall_seconds")
    out_dir.mkdir(parents=True, exist_ok=True)
    p = out_dir / "headline_8000yr_420_4h20m.json"
    with open(p, "w") as f:
        json.dump(result, f, indent=1, ensure_ascii=False)
        f.write("\n")
    for rng in ("headline_5000BCE_AD3000", "same_test_restricted_to_AD_1_3000"):
        print(rng)
        for k, v in result[rng].items():
            print(f"  {k}: span <= 261 min: {v['span_le_261_min']}; 4h 20m XXs: {v['span_4h20m_XXs']}")
            for e in v["span_4h20m_XXs_events"]:
                print("     ", e["times_ut"][0], e["bodies"], e["signs"], e["span_hms"], "role" if e["role_pattern"] else "any-signs")
    print("wrote", p, f"({wall}s)")
    return result


def summarize(files, out_dir):
    ev = []
    for f in files:
        ev += json.load(open(f))["events"]
    seen, E = set(), []
    for e in ev:  # chunk padding overlaps, so drop duplicates
        key = (tuple(sorted(zip(e["bodies"], e["signs"]))), e["coord_idx"], tuple(sorted(e["jd"])))
        if key in seen:
            continue
        seen.add(key)
        E.append(e)
    base = [e for e in E if e["in_range"] and e["span_min"] <= WIN and set(e["bodies"]) <= NINE]
    print(f"files {len(files)}; triples raw {len(ev)}, deduplicated {len(E)}; nine-body matches within 261 min in range {len(base)}")

    # Tier 1: Sun + Moon + Saturn, role pattern
    sms = [e for e in base if set(e["bodies"]) == {"Sun", "Moon", "Saturn"} and e["role_pattern"]]
    sms_420 = [e for e in sms if e["coord"] == "4°20′"]

    # Tier 2: Sun + Moon + any one planet, role pattern
    smp = [e for e in base if "Sun" in e["bodies"] and "Moon" in e["bodies"] and e["role_pattern"]]
    by_planet = {}
    for p in PLANETS:
        lst = [e for e in smp if p in e["bodies"]]
        by_planet[p] = {"at_4deg20": len([e for e in lst if e["coord"] == "4°20′"]),
                        "all_1800_coords": len(lst), "episodes_all_1800_coords": episodes(lst)}
    smp_420 = [e for e in smp if e["coord"] == "4°20′"]

    # Tier 3: any 3 of 9 bodies, role pattern, four 42 marks
    role3 = [e for e in base if e["role_pattern"]]
    tier3 = {k: len([e for e in role3 if e["coord"] == k]) for k in SPECIAL}

    # Tier 4: any 3 of 9 bodies, any signs, any order
    lit_420 = [e for e in base if e["coord"] == "4°20′"]

    # Tier 5: any 3 of 9 bodies at 4°20′, span spelling 4h 20m (260.0 <= span < 261.0 min)
    exact = [e for e in lit_420 if 260.0 <= e["span_min"] < 261.0]

    def hits(lst):
        return {"hits": len(lst), "episodes": episodes(lst)}

    summary = {
        "analysis": "Expanded look-elsewhere sensitivity analysis, AD 1 to AD 3000",
        "ephemeris": "Swiss Ephemeris (pyswisseph), FLG_SWIEPH, JPL DE441-based .se1 files",
        "bodies": "Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune",
        "definitions": {
            "coordinate": "whole arcminute D°MM′ within a sign (longitude mod 30°); 1,800 coordinates",
            "role_pattern": "two bodies at D°MM′ of sign k, the Moon at D°MM′ of the next sign (k+1) mod 12",
            "span": "latest minus earliest of the three crossing times; match if span <= 261.0 min",
            "range": "AD 1 to AD 3000; counted by the Sun crossing, or the earliest crossing if the Sun is absent",
            "episode": "hits of the same three bodies whose anchors lie within 2 days",
        },
        "input_files": len(files),
        "tiers": [
            {"tier": 1, "test": "Sun + Moon + Saturn, adjacent-sign role pattern, span <= 261 min",
             "at_4deg20": hits(sms_420), "all_1800_coords": hits(sms),
             "at_4deg20_events": [slim(e) for e in sms_420]},
            {"tier": 2, "test": "Sun + Moon + any 1 planet, adjacent-sign role pattern, span <= 261 min",
             "at_4deg20": hits(smp_420), "all_1800_coords": hits(smp), "by_planet": by_planet},
            {"tier": 3, "test": "Any 3 of the 9 bodies, adjacent-sign role pattern, span <= 261 min, at the four 42 marks",
             "by_mark": tier3, "total_four_marks": sum(tier3.values()),
             "all_1800_coords": hits(role3)},
            {"tier": 4, "test": "Any 3 of the 9 bodies, any signs, any order, span <= 261 min",
             "at_4deg20": hits(lit_420), "all_1800_coords": hits(base)},
            {"tier": 5, "test": "Any 3 of the 9 bodies, any signs, any order, at 4°20′, with 260.0 <= span_min < 261.0 (4h 20m XXs)",
             "at_4deg20": {"hits": len(exact), "with_role_pattern": len([e for e in exact if e["role_pattern"]])},
             "at_4deg20_events": [slim(e) for e in sorted(exact, key=lambda e: e["anchor_jd"])]},
        ],
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    sp = out_dir / "look_elsewhere_sensitivity_summary.json"
    with open(sp, "w") as f:
        json.dump(summary, f, indent=1, ensure_ascii=False)
        f.write("\n")

    events_out = {
        "note": "Filtered event lists behind the summary. Nine bodies, span <= 261 min, AD 1 to AD 3000.",
        "sun_moon_saturn_role_all_coords": [slim(e) for e in sorted(sms, key=lambda e: e["anchor_jd"])],
        "sun_moon_any_planet_role_at_4deg20": [slim(e) for e in sorted(smp_420, key=lambda e: e["anchor_jd"])],
        "any3_role_at_four_42_marks": [slim(e) for e in sorted([e for e in role3 if e["coord"] in SPECIAL], key=lambda e: e["anchor_jd"])],
        "any3_any_signs_at_4deg20": [slim(e) for e in sorted(lit_420, key=lambda e: e["anchor_jd"])],
    }
    ep = out_dir / "look_elsewhere_sensitivity_events.json"
    with open(ep, "w") as f:
        json.dump(events_out, f, indent=1, ensure_ascii=False)
        f.write("\n")

    for t in summary["tiers"]:
        print(json.dumps({k: v for k, v in t.items() if not k.endswith("_events")}, ensure_ascii=False))
    print("wrote", sp)
    print("wrote", ep)
    return summary


def chunk_bounds(i, n):
    lo, hi = range_bounds()
    w = (hi - lo) / n
    return lo + i * w, lo + (i + 1) * w


def main():
    ap = argparse.ArgumentParser(description="Expanded look-elsewhere sensitivity analysis, AD 1 to AD 3000.")
    ap.add_argument("command", choices=["run-all", "sweep", "summarize", "headline-8000"])
    ap.add_argument("--ephe-dir")
    ap.add_argument("--out-dir", default=str(HERE / "results"))
    ap.add_argument("--chunks", type=int, default=12)
    ap.add_argument("--chunk", type=int, help="chunk index, 0 .. chunks-1")
    ap.add_argument("--jobs", type=int, default=max(1, min(8, os.cpu_count() or 1)))
    ap.add_argument("--start-jd", type=float)
    ap.add_argument("--end-jd", type=float)
    ap.add_argument("--tag", default="test")
    ap.add_argument("--inputs", nargs="*", help="chunk files for summarize (default: <out-dir>/chunks/events_c*.json)")
    a = ap.parse_args()
    out_dir = Path(a.out_dir).resolve()
    chunk_dir = out_dir / "chunks"

    if a.command == "headline-8000":
        swe.set_ephe_path(str(find_ephe_dir(a.ephe_dir)))
        headline(out_dir)
        return

    if a.command == "sweep":
        swe.set_ephe_path(str(find_ephe_dir(a.ephe_dir)))
        if a.start_jd is not None and a.end_jd is not None:
            sweep(a.start_jd, a.end_jd, chunk_dir / f"events_{a.tag}.json")
        else:
            i = a.chunk if a.chunk is not None else 0
            n = a.chunks if a.chunk is not None else 1
            lo, hi = chunk_bounds(i, n)
            sweep(lo, hi, chunk_dir / f"events_c{i:02d}.json")
        return

    if a.command == "run-all":
        ephe = str(find_ephe_dir(a.ephe_dir))
        chunk_dir.mkdir(parents=True, exist_ok=True)

        def run(i):
            cmd = [sys.executable, str(Path(__file__).resolve()), "sweep", "--chunk", str(i),
                   "--chunks", str(a.chunks), "--ephe-dir", ephe, "--out-dir", str(out_dir)]
            log = chunk_dir / f"log_c{i:02d}.txt"
            with open(log, "w") as lf:
                rc = subprocess.call(cmd, stdout=lf, stderr=subprocess.STDOUT)
            print(f"chunk {i:02d} exit {rc}", flush=True)
            return rc

        with ThreadPoolExecutor(max_workers=a.jobs) as ex:
            rcs = list(ex.map(run, range(a.chunks)))
        if any(rcs):
            sys.exit("one or more chunks failed; see the log files in " + str(chunk_dir))

    files = a.inputs or sorted(glob.glob(str(chunk_dir / "events_c*.json")))
    if not files:
        sys.exit(f"no chunk files found in {chunk_dir}")
    summarize(files, out_dir)


if __name__ == "__main__":
    main()

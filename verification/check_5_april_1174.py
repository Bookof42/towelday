#!/usr/bin/env python3
"""Read-only check of the 5 April 1174 (Julian) self-encoding 22 deg 41 min alignment.
Uses the same setup as scan_all_1800_coords.py: pyswisseph, FLG_SWIEPH, ephe/ directory.
Writes nothing; prints JSON to stdout."""
import json, os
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

EPHE = str(find_ephe_dir())
swe.set_ephe_path(EPHE)
FLG = swe.FLG_SWIEPH
SIGNS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"]

def ad(a, b):
    return ((a - b + 180.0) % 360.0) - 180.0

def lon(jd, body):
    xx, f = swe.calc_ut(jd, body, FLG)
    assert f & swe.FLG_SWIEPH, f"fallback flag {f}"
    return xx[0]

def hms(hours):
    t = hours * 3600.0
    h = int(t // 3600); m = int((t % 3600) // 60); s = t - h * 3600 - m * 60
    return f"{h:02d}:{m:02d}:{s:05.2f}"

def span_hms(sec):
    h = int(sec // 3600); m = int((sec % 3600) // 60); s = sec - h * 3600 - m * 60
    return f"{h}h {m:02d}m {s:05.2f}s"

def date(jd, cal):
    y, m, d, h = swe.revjul(jd, cal)
    return f"{y:04d}-{m:02d}-{d:02d} {hms(h)}"

def dms(l):
    l %= 360.0
    k = int(l // 30); r = l - k * 30
    total = round(r * 3600.0, 4)
    d = int(total // 3600); m = int((total % 3600) // 60); s = total - d * 3600 - m * 60
    return f"{d}\u00b0{m:02d}\u2032{s:07.4f}\u2033 {SIGNS[k]}"

TARGET = 22.0 + 41.0 / 60.0
g = swe.julday(1174, 4, 5, 12.0, swe.JUL_CAL)
t_conj = brentq(lambda j: ad(lon(j, swe.SUN), lon(j, swe.SATURN)), g - 10, g + 10, xtol=1e-9)
t_sun = brentq(lambda j: ad(lon(j, swe.SUN), TARGET), t_conj - 1.5, t_conj + 1.5, xtol=1e-9)
t_sat = brentq(lambda j: ad(lon(j, swe.SATURN), TARGET), t_conj - 5.0, t_conj + 5.0, xtol=1e-9)
t_moon = brentq(lambda j: ad(lon(j, swe.MOON), TARGET + 30.0), t_conj - 3.0, t_conj + 3.0, xtol=1e-9)

out = {"ephemeris": f"pyswisseph {swe.version}, FLG_SWIEPH, Swiss Ephemeris .se1 files (JPL DE441-based)",
        "sun_saturn_conjunction": {"jd_ut": t_conj, "julian": date(t_conj, swe.JUL_CAL),
                                   "proleptic_gregorian": date(t_conj, swe.GREG_CAL),
                                   "longitude": dms(lon(t_conj, swe.SUN))},
        "crossings": {}}
for name, jd, body, tgt, label in [("Saturn", t_sat, swe.SATURN, TARGET, "22\u00b041\u203200\u2033 Aries"),
                                  ("Moon", t_moon, swe.MOON, TARGET + 30.0, "22\u00b041\u203200\u2033 Taurus"),
                                  ("Sun", t_sun, swe.SUN, TARGET, "22\u00b041\u203200\u2033 Aries")]:
    xx, _ = swe.calc_ut(jd, body, FLG | swe.FLG_SPEED)
    out["crossings"][name] = {
        "target": label,
        "jd_ut": jd,
        "jd_tt": jd + swe.deltat(jd),
        "delta_t_seconds": swe.deltat(jd) * 86400.0,
        "julian_calendar_ut": date(jd, swe.JUL_CAL),
        "proleptic_gregorian_ut": date(jd, swe.GREG_CAL),
        "apparent_longitude": dms(xx[0]),
        "longitude_deg": xx[0],
        "offset_from_target_arcsec": ad(xx[0], tgt) * 3600.0,
        "speed_deg_per_day": xx[3],
    }
span = (max(t_sun, t_sat, t_moon) - min(t_sun, t_sat, t_moon)) * 86400.0
out["elapsed_span_seconds"] = span
out["elapsed_span_hms"] = span_hms(span)
out["target_22h41m00s_seconds"] = 22 * 3600 + 41 * 60
out["offset_from_22h41m00s_seconds"] = span - (22 * 3600 + 41 * 60)
out["order"] = [n for n, _ in sorted([("Saturn", t_sat), ("Moon", t_moon), ("Sun", t_sun)], key=lambda x: x[1])]
print(json.dumps(out, indent=2, ensure_ascii=False))

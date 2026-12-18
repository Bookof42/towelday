#!/usr/bin/env python3
"""
Independent verification of First Towel Day (25 May 2001) triple 4°20' alignment
in BOTH Swiss Ephemeris (FLG_SWIEPH, JPL DE441-based .se1) and Skyfield (JPL DE440s),
plus Elon Musk's natal chart (28 June 1971, 07:28 SAST, Pretoria) and 28 June 2025 4°20' Cancer check.
"""
import json
import math
from datetime import datetime, timezone
import swisseph as swe
from scipy.optimize import brentq
from skyfield.api import load, wgs84
from skyfield.framelib import ecliptic_frame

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

SIGNS = [
    "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
    "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
]

def fmt_lon(lon):
    lon = lon % 360.0
    s = int(lon // 30)
    rem = lon - s * 30.0
    d = int(rem)
    m_float = (rem - d) * 60.0
    m = int(m_float)
    sec = (m_float - m) * 60.0
    return f"{d}°{m:02d}′{sec:05.2f}″ {SIGNS[s]}"

def ang_diff(a, b):
    return ((a - b + 180.0) % 360.0) - 180.0

def jd_to_iso(jd):
    y, m, d, h = swe.revjul(jd, swe.GREG_CAL)
    total_sec = h * 3600.0
    hh = int(total_sec // 3600)
    mm = int((total_sec % 3600) // 60)
    ss = total_sec % 60.0
    return f"{y:04d}-{m:02d}-{d:02d}T{hh:02d}:{mm:02d}:{ss:05.2f}Z"

def fmt_span(sec):
    h = int(sec // 3600)
    m = int((sec % 3600) // 60)
    s = sec % 60.0
    return f"{h}h {m:02d}m {s:05.2f}s"

# --- 1. Swiss Ephemeris verification of 25 May 2001 ---
jd0 = swe.julday(2001, 5, 25, 0.0, swe.GREG_CAL)
jd1 = swe.julday(2001, 5, 26, 0.0, swe.GREG_CAL)

targets_swe = [
    ("Saturn", swe.SATURN, 64.0 + 20.0/60.0, "4°20′ Gemini"),
    ("Moon",   swe.MOON,   94.0 + 20.0/60.0, "4°20′ Cancer"),
    ("Sun",    swe.SUN,    64.0 + 20.0/60.0, "4°20′ Gemini"),
]

swe_results = {}
for name, body, target, label in targets_swe:
    def f(jd):
        xx, flg = swe.calc_ut(jd, body, swe.FLG_SWIEPH)
        assert (flg & swe.FLG_SWIEPH), f"Unexpected flag {flg}"
        return ang_diff(xx[0], target)
    jd_cross = brentq(f, jd0, jd1, xtol=1e-10)
    swe_results[name] = {
        "jd_ut": jd_cross,
        "utc": jd_to_iso(jd_cross),
        "target_deg": target,
        "target_label": label,
    }

swe_jds = [v["jd_ut"] for v in swe_results.values()]
swe_span_sec = (max(swe_jds) - min(swe_jds)) * 86400.0

# --- 2. Skyfield (JPL DE440s) independent cross-check of 25 May 2001 ---
ts = load.timescale()
eph = load(str(find_de440s()))
earth = eph["earth"]
sf_bodies = {
    "Saturn": eph["saturn barycenter"],
    "Moon":   eph["moon"],
    "Sun":    eph["sun"],
}
sf_results = {}
for name, _, target, label in targets_swe:
    body = sf_bodies[name]
    def f_sf(jd):
        t = ts.ut1_jd(jd)
        ast = earth.at(t).observe(body).apparent()
        _, lon, _ = ast.frame_latlon(ecliptic_frame)
        return ang_diff(lon.degrees, target)
    jd_cross = brentq(f_sf, jd0, jd1, xtol=1e-10)
    t_cross = ts.ut1_jd(jd_cross)
    sf_results[name] = {
        "jd_ut1": jd_cross,
        "utc_iso": t_cross.utc_iso(places=2),
        "diff_vs_swe_sec": (jd_cross - swe_results[name]["jd_ut"]) * 86400.0,
    }

sf_jds = [v["jd_ut1"] for v in sf_results.values()]
sf_span_sec = (max(sf_jds) - min(sf_jds)) * 86400.0

# --- 3. Elon Musk Natal Chart (28 June 1971, 07:28 SAST = 05:28 UTC, Pretoria) ---
# Pretoria: 25°44'52"S, 28°13'45"E (-25.7479, 28.2293)
jd_elon = swe.julday(1971, 6, 28, 5.0 + 28.0/60.0, swe.GREG_CAL)
elon_bodies = [
    ("Sun", swe.SUN), ("Moon", swe.MOON), ("Mercury", swe.MERCURY),
    ("Venus", swe.VENUS), ("Mars", swe.MARS), ("Jupiter", swe.JUPITER),
    ("Saturn", swe.SATURN), ("Uranus", swe.URANUS), ("Neptune", swe.NEPTUNE),
    ("Pluto", swe.PLUTO), ("True Node", swe.TRUE_NODE), ("Mean Node", swe.MEAN_NODE),
]
elon_chart = {}
for name, body in elon_bodies:
    xx, _ = swe.calc_ut(jd_elon, body, swe.FLG_SWIEPH | swe.FLG_SPEED)
    elon_chart[name] = {"lon": round(xx[0], 6), "formatted": fmt_lon(xx[0]), "retro": xx[3] < 0}

cusps, ascmc = swe.houses(jd_elon, -25.7479, 28.2293, b'P')
elon_angles = {
    "Ascendant": {"lon": round(ascmc[0], 6), "formatted": fmt_lon(ascmc[0])},
    "MC":        {"lon": round(ascmc[1], 6), "formatted": fmt_lon(ascmc[1])},
    "Vertex":    {"lon": round(ascmc[3], 6), "formatted": fmt_lon(ascmc[3])},
}

# --- 4. Elon's 54th Birthday: 28 June 2025, Jupiter at 4°20' Cancer & Austin Vertex ---
jd_bday0 = swe.julday(2025, 6, 28, 0.0, swe.GREG_CAL)
jd_bday1 = swe.julday(2025, 6, 29, 0.0, swe.GREG_CAL)
def f_jup(jd):
    xx, _ = swe.calc_ut(jd, swe.JUPITER, swe.FLG_SWIEPH)
    return ang_diff(xx[0], 94.0 + 20.0/60.0)
jd_jup_420 = brentq(f_jup, jd_bday0, jd_bday1, xtol=1e-10)
# Austin TX: 30.2672 N, -97.7431 W
_, ascmc_austin = swe.houses(jd_jup_420, 30.2672, -97.7431, b'P')
# Also check when Austin Vertex hits exact 94°20' Cancer on 28 June 2025
def f_vtx(jd):
    _, am = swe.houses(jd, 30.2672, -97.7431, b'P')
    return ang_diff(am[3], 94.0 + 20.0/60.0)
jd_vtx_420 = brentq(f_vtx, jd_jup_420 - 0.1, jd_jup_420 + 0.1, xtol=1e-10)
xx_jup_at_vtx, _ = swe.calc_ut(jd_vtx_420, swe.JUPITER, swe.FLG_SWIEPH)

out = {
    "towel_day_2001_05_25": {
        "swiss_ephemeris": {
            "backend": f"pyswisseph {swe.version}, FLG_SWIEPH (JPL DE441-based .se1), apparent geocentric tropical ecliptic of date",
            "crossings": swe_results,
            "chronological_order": sorted(swe_results.keys(), key=lambda k: swe_results[k]["jd_ut"]),
            "elapsed_seconds": round(swe_span_sec, 3),
            "elapsed_minutes": round(swe_span_sec / 60.0, 4),
            "elapsed_hms": fmt_span(swe_span_sec),
            "diff_from_4h20m00s_sec": round(swe_span_sec - 4*3600 - 20*60, 3),
        },
        "skyfield_de440s": {
            "backend": "Skyfield 1.55, NASA JPL DE440s, apparent geocentric ecliptic of date",
            "crossings": sf_results,
            "elapsed_seconds": round(sf_span_sec, 3),
            "elapsed_minutes": round(sf_span_sec / 60.0, 4),
            "elapsed_hms": fmt_span(sf_span_sec),
            "span_diff_vs_swe_sec": round(sf_span_sec - swe_span_sec, 3),
        },
    },
    "elon_natal_1971_06_28_0728_SAST": {
        "jd_ut": jd_elon,
        "planets": elon_chart,
        "angles_pretoria": elon_angles,
    },
    "elon_birthday_2025_06_28_420_cancer": {
        "jupiter_420_cancer_utc": jd_to_iso(jd_jup_420),
        "austin_vertex_at_jup_420": fmt_lon(ascmc_austin[3]),
        "austin_vertex_420_cancer_utc": jd_to_iso(jd_vtx_420),
        "jupiter_at_vtx_420": fmt_lon(xx_jup_at_vtx[0]),
        "time_diff_jup_vs_vtx_sec": round((jd_vtx_420 - jd_jup_420) * 86400.0, 2),
    }
}

with open(HERE / "towel_day_and_elon.json", "w") as f:
    json.dump(out, f, indent=2)

print(json.dumps(out, indent=2))

#!/usr/bin/env python3
"""Read-only check of the Zhou Dynasty five-planet gathering, 28 May 1059 BCE (Julian).

Computes the apparent geocentric tropical ecliptic longitudes of the five naked-eye
planets (Mercury, Venus, Mars, Jupiter, Saturn) at 12:00 UT on 28 May 1059 BCE (Julian),
prints each longitude, and computes the smallest arc of the ecliptic that contains all
five. It then scans every day from 1 March to 30 June 1059 BCE (Julian) at 12:00 UT to
show that 28 May is the tightest day of that spring.

Uses the same setup as the other scripts in this package: pyswisseph, FLG_SWIEPH, the
checksum-verified ephe/ files (JPL DE441-based). Writes nothing; prints JSON to stdout.
Exit status is 0 when every check passes and 1 otherwise.

Historical reference: David W. Pankenier, Astrology and Cosmology in Early China:
Conforming Earth to Heaven (Cambridge University Press, 2013).
"""
import json, os, sys
import swisseph as swe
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

swe.set_ephe_path(str(find_ephe_dir()))
FLG = swe.FLG_SWIEPH
SIGNS = ["Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius","Capricorn","Aquarius","Pisces"]
PLANETS = [(swe.MERCURY, "Mercury"), (swe.VENUS, "Venus"), (swe.MARS, "Mars"),
           (swe.JUPITER, "Jupiter"), (swe.SATURN, "Saturn")]

MONTHS = ["", "January", "February", "March", "April", "May", "June",
          "July", "August", "September", "October", "November", "December"]
YEAR = -1058          # astronomical year numbering: -1058 = 1059 BCE
MONTH, DAY, HOUR = 5, 28, 12.0
EXPECTED_SPAN_DEG = 6.422   # the article's "6.42\u00b0" span, to three decimals

def dms(l):
    l %= 360.0
    k = int(l // 30); r = l - k * 30
    total = round(r * 3600.0, 2)
    d = int(total // 3600); m = int((total % 3600) // 60); s = total - d * 3600 - m * 60
    if d == 30:
        d = 0; k = (k + 1) % 12
    return f"{d}\u00b0{m:02d}\u2032{s:05.2f}\u2033 {SIGNS[k]}"

def positions(jd):
    out = {}
    for body, name in PLANETS:
        xx, f = swe.calc_ut(jd, body, FLG)
        assert f & swe.FLG_SWIEPH, f"fallback flag {f} for {name}"
        out[name] = xx[0]
    return out

def min_arc(lons):
    """Smallest arc containing all longitudes: 360 minus the largest gap between neighbours."""
    xs = sorted(lons)
    n = len(xs)
    gaps = [((xs[i] - xs[(i - 1) % n]) % 360.0, i) for i in range(n)]
    gap, i = max(gaps)
    return 360.0 - gap, xs[i], xs[(i - 1) % n]   # arc, start (after the gap), end (before the gap)

def snapshot(y, m, d, h=HOUR):
    jd = swe.julday(y, m, d, h, swe.JUL_CAL)
    pos = positions(jd)
    arc, start, end = min_arc(list(pos.values()))
    return jd, pos, arc, start, end

jd, pos, arc, start, end = snapshot(YEAR, MONTH, DAY)
sun = swe.calc_ut(jd, swe.SUN, FLG)[0][0]

# Spring scan: every day from 1 March to 30 June 1059 BCE (Julian), 12:00 UT.
scan = []
for m, dim in ((3, 31), (4, 30), (5, 31), (6, 30)):
    for d in range(1, dim + 1):
        _, p, a, _, _ = snapshot(YEAR, m, d)
        scan.append({"julian_date": f"{d} {MONTHS[m]} 1059 BCE",
                     "span_deg": round(a, 4),
                     "all_five_in_gemini": all(60.0 <= v < 90.0 for v in p.values())})
ranked = sorted(scan, key=lambda r: r["span_deg"])

checks = {
    "all_five_in_gemini": all(60.0 <= v < 90.0 for v in pos.values()),
    "span_rounds_to_6.422_deg": round(arc, 3) == EXPECTED_SPAN_DEG,
    "tightest_day_of_spring_is_28_may": ranked[0]["julian_date"] == "28 May 1059 BCE",
}

out = {
    "ephemeris": f"pyswisseph {swe.version}, FLG_SWIEPH, Swiss Ephemeris .se1 files (JPL DE441-based)",
    "frame": "apparent geocentric tropical ecliptic longitude of date",
    "event": "Zhou Dynasty five-planet gathering",
    "date": "28 May 1059 BCE (Julian), 12:00 UT",
    "jd_ut": jd,
    "planets": {name: {"longitude_deg": round(v, 6), "formatted": dms(v)}
                for name, v in sorted(pos.items(), key=lambda kv: kv[1])},
    "sun": {"longitude_deg": round(sun, 6), "formatted": dms(sun)},
    "minimum_arc": {
        "span_deg": round(arc, 6),
        "span_deg_3dp": round(arc, 3),
        "from": dms(start),
        "to": dms(end),
    },
    "spring_scan_1_march_to_30_june_1059_bce_julian_12ut": {
        "days_scanned": len(scan),
        "five_tightest_days": ranked[:5],
    },
    "checks": checks,
    "all_checks_passed": all(checks.values()),
    "reference": "David W. Pankenier, Astrology and Cosmology in Early China: Conforming Earth to Heaven (Cambridge: Cambridge University Press, 2013).",
}
print(json.dumps(out, indent=2, ensure_ascii=False))
sys.exit(0 if out["all_checks_passed"] else 1)

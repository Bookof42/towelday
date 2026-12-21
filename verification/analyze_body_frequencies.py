#!/usr/bin/env python3
"""
Body-frequency, statistical-baseline, and elapsed-span distribution analysis
for the 8,000-year headline test (5000 BCE to AD 3000) at 4 degrees 20 minutes.

Reads  verification/results/headline_8000yr_420_4h20m.json
Writes verification/results/body_frequency_analysis.json

Only the Python standard library is used (json, math, collections, statistics,
pathlib). No ephemeris files are needed: every number is derived from the
published event list of the headline sweep.

Caveat: the binomial and hypergeometric figures are descriptive approximations,
not formal i.i.d. significance tests, and the body participation rates are
conditional frequencies that must not be multiplied naively by other conditions
to manufacture a composite probability. Counts are empirical ephemeris frequencies.

Usage (from verification/):
    python3 analyze_body_frequencies.py
"""
import json
import math
from collections import Counter
from itertools import combinations
from pathlib import Path
from statistics import mean, median, pstdev, stdev

HERE = Path(__file__).resolve().parent
SRC = HERE / "results" / "headline_8000yr_420_4h20m.json"
OUT = HERE / "results" / "body_frequency_analysis.json"

BODIES = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"]
ORDER = {b: i for i, b in enumerate(BODIES)}


def pct(k, n):
    return round(100.0 * k / n, 4) if n else None


def binom_pmf(k, n, p):
    return math.comb(n, k) * p ** k * (1.0 - p) ** (n - k)


def binom_upper(k, n, p):
    """P(X >= k) for X ~ Binomial(n, p)."""
    return sum(binom_pmf(i, n, p) for i in range(k, n + 1))


def hyper_pmf(k, N, K, n):
    if k < 0 or k > n or k > K or n - k > N - K:
        return 0.0
    return math.comb(K, k) * math.comb(N - K, n - k) / math.comb(N, n)


def hyper_upper(k, N, K, n):
    """P(X >= k) for X ~ Hypergeometric(population N, K successes, draw n)."""
    return sum(hyper_pmf(i, N, K, n) for i in range(k, min(n, K) + 1))


def sig(x):
    return float(f"{x:.6g}")


def pair_key(a, b):
    """Label a pair with the Moon first when present, otherwise in Sun-to-Neptune order."""
    x, y = sorted((a, b), key=ORDER.get)
    if y == "Moon":
        x, y = y, x
    return f"{x} + {y}"


def main():
    data = json.loads(SRC.read_text(encoding="utf-8"))
    base = data["all_any3_hits_span_le_261_5000BCE_AD3000"]
    head = data["headline_5000BCE_AD3000"]["any_3_of_9_any_signs_any_order"]
    narrow = [e for e in base if 260.0 <= e["span_min"] < 261.0]

    N = len(base)
    n5 = len(narrow)
    assert N == head["span_le_261_min"], (N, head["span_le_261_min"])
    assert n5 == head["span_4h20m_XXs"], (n5, head["span_4h20m_XXs"])
    assert all(e["span_min"] <= 261.0 for e in base)
    assert all(len(set(e["bodies"])) == 3 for e in base)
    # The five narrow events listed in the headline block must be the same five.
    key = lambda e: (tuple(e["bodies"]), tuple(e["times_ut"]))
    assert sorted(map(key, narrow)) == sorted(map(key, head["span_4h20m_XXs_events"]))

    # ---- single bodies -------------------------------------------------
    single_base = Counter(b for e in base for b in set(e["bodies"]))
    single_narrow = Counter(b for e in narrow for b in set(e["bodies"]))
    singles = [
        {
            "body": b,
            "baseline_count": single_base[b],
            "baseline_fraction": round(single_base[b] / N, 6),
            "baseline_percent": pct(single_base[b], N),
            "narrow_count_of_5": single_narrow[b],
        }
        for b in BODIES
    ]

    # ---- pairs ---------------------------------------------------------
    pair_base = Counter(pair_key(*p) for e in base for p in combinations(sorted(set(e["bodies"]), key=ORDER.get), 2))
    pair_narrow = Counter(pair_key(*p) for e in narrow for p in combinations(sorted(set(e["bodies"]), key=ORDER.get), 2))
    all_pairs = [pair_key(a, b) for a, b in combinations(BODIES, 2)]
    pairs_all = sorted(
        (
            {
                "pair": p,
                "baseline_count": pair_base[p],
                "baseline_fraction": round(pair_base[p] / N, 6),
                "baseline_percent": pct(pair_base[p], N),
                "narrow_count_of_5": pair_narrow[p],
            }
            for p in all_pairs
        ),
        key=lambda r: (-r["baseline_count"], r["pair"]),
    )
    requested_pairs = ["Moon + Venus", "Moon + Mercury", "Moon + Sun", "Moon + Mars", "Moon + Saturn", "Sun + Saturn"]
    by_pair = {r["pair"]: r for r in pairs_all}
    pairs_requested = [by_pair[p] for p in requested_pairs]

    # ---- triplets ------------------------------------------------------
    trip_base = Counter(" + ".join(sorted(set(e["bodies"]), key=ORDER.get)) for e in base)
    trip_narrow = Counter(" + ".join(sorted(set(e["bodies"]), key=ORDER.get)) for e in narrow)
    trips_sorted = sorted(trip_base.items(), key=lambda kv: (-kv[1], kv[0]))
    triplets_top15 = [
        {
            "triplet": t,
            "baseline_count": c,
            "baseline_fraction": round(c / N, 6),
            "baseline_percent": pct(c, N),
            "narrow_count_of_5": trip_narrow[t],
        }
        for t, c in trips_sorted[:15]
    ]
    sms = "Sun + Moon + Saturn"
    sms_rank = [t for t, _ in trips_sorted].index(sms) + 1

    # ---- statistical tests --------------------------------------------
    def test(label, predicate, observed, direction, note):
        K = sum(1 for e in base if predicate(e))
        k5 = sum(1 for e in narrow if predicate(e))
        assert k5 == observed, (label, k5, observed)
        p = K / N
        if direction == "upper":
            pb, ph = binom_upper(k5, n5, p), hyper_upper(k5, N, K, n5)
            tail = f"P(X >= {k5})"
        else:  # exact point probability, used for "all 5"
            pb, ph = binom_pmf(k5, n5, p), hyper_pmf(k5, N, K, n5)
            tail = f"P(X = {k5})"
        return {
            "feature": label,
            "baseline_events_with_feature_K": K,
            "baseline_total_N": N,
            "baseline_fraction_p": round(p, 6),
            "baseline_percent": pct(K, N),
            "narrow_events_with_feature": k5,
            "narrow_total": n5,
            "tail": tail,
            "binomial_model": "5 independent draws with the baseline fraction p (approximation)",
            "binomial_probability": sig(pb),
            "hypergeometric_model": "5 draws without replacement from the 799 baseline events (the 5 narrow events are a subset of the 799)",
            "hypergeometric_probability": sig(ph),
            "note": note,
        }

    has = lambda *bs: (lambda e: all(b in e["bodies"] for b in bs))
    tests = [
        test("Moon present", has("Moon"), 5, "point",
             "The Moon appears in all five narrow events, but also in 96.4% of the baseline events, so this is expected from the Moon’s orbital speed."),
        test("Moon + Venus both present", has("Moon", "Venus"), 4, "upper",
             "Moon + Venus appears in the four narrow events before AD 2001; its baseline rate is about one half, so four of five is not unusual."),
        test("Venus present", has("Venus"), 4, "upper",
             "Same four events as Moon + Venus, because every narrow event contains the Moon."),
        test("Saturn present", has("Saturn"), 1, "upper",
             "Saturn is uncommon in the baseline (4.4%); seeing it at least once in five events is not itself rare, but it marks the one slow-planet event."),
        test("Saturn + Moon + Sun", lambda e: set(e["bodies"]) == {"Saturn", "Moon", "Sun"}, 1, "upper",
             "The First Towel Day triplet."),
        test("Adjacent-sign role pattern", lambda e: bool(e["role_pattern"]), 1, "upper",
             "role_pattern is true for 26 of the 799 baseline events; only one of the five narrow events has it, 25 May 2001."),
        test("Adjacent-sign role pattern and Saturn + Moon + Sun",
             lambda e: bool(e["role_pattern"]) and set(e["bodies"]) == {"Saturn", "Moon", "Sun"}, 1, "upper",
             "The original First Towel Day condition."),
    ]

    # ---- 1-minute elapsed-span distribution ----------------------------
    buckets = [0] * 261
    for e in base:
        i = int(math.floor(e["span_min"]))
        buckets[min(i, 260)] += 1
    assert sum(buckets) == N
    assert buckets[260] == n5
    c260 = buckets[260]
    greater = sum(1 for c in buckets if c > c260)
    equal = sum(1 for c in buckets if c == c260)
    less_equal = sum(1 for c in buckets if c <= c260)
    upper_tail = buckets[200:261]
    dist = {
        "bucket_definition": "bucket i holds events with i <= span_min < i + 1 minutes, for i = 0..259; bucket 260 holds 260 <= span_min < 261 (the 4h 20m XXs window), and the baseline limit span <= 261.0 min excludes longer spans",
        "counts_by_bucket_0_to_260": buckets,
        "bucket_count_summary": {
            "buckets": 261,
            "mean": round(mean(buckets), 4),
            "median": median(buckets),
            "min": min(buckets),
            "max": max(buckets),
            "population_std_dev": round(pstdev(buckets), 4),
            "sample_std_dev": round(stdev(buckets), 4),
            "empty_buckets": sum(1 for c in buckets if c == 0),
        },
        "bucket_260_261": {
            "count": c260,
            "buckets_with_more": greater,
            "buckets_with_equal": equal,
            "buckets_with_less_or_equal": less_equal,
            "rank_descending_competition": greater + 1,
            "percentile_share_of_buckets_with_count_le_this": round(100.0 * less_equal / 261.0, 2),
            "mean_count_buckets_200_to_260": round(mean(upper_tail), 4),
            "reading": "The counts rise with span length, as expected when three crossing times are spread over a longer interval more often than a shorter one. In the upper part of the range, 5 is an ordinary count; bucket [260, 261) is not a spike.",
        },
    }

    out = {
        "analysis": "Body frequencies, statistical baselines, and elapsed-span distribution for the 8,000-year headline test at 4 degrees 20 minutes",
        "source_file": "verification/results/headline_8000yr_420_4h20m.json",
        "source_fields": ["all_any3_hits_span_le_261_5000BCE_AD3000", "headline_5000BCE_AD3000.any_3_of_9_any_signs_any_order"],
        "search_space": {
            "range": data["range"],
            "coordinate": "4\u00b020\u2032 of any zodiac sign",
            "bodies": BODIES,
            "body_count": len(BODIES),
            "unordered_triplets": math.comb(len(BODIES), 3),
            "zodiac_signs": 12,
            "baseline_window": "span <= 261.0 min (4h 21m)",
            "baseline_events_n": N,
            "narrow_clock_window": "260.0 <= span_min < 261.0 (4h 20m 00.00s through 4h 20m 59.99s)",
            "narrow_events_n": n5,
            "definitions": data["definitions"],
        },
        "narrow_events": [
            {
                "first_crossing_ut": e["times_ut"][0],
                "bodies_in_time_order": e["bodies"],
                "signs_in_time_order": e["signs"],
                "span_hms": e["span_hms"],
                "span_min": e["span_min"],
                "role_pattern": e["role_pattern"],
            }
            for e in narrow
        ],
        "single_body_frequencies": singles,
        "pair_frequencies_requested": pairs_requested,
        "pair_frequencies_all_ranked": pairs_all,
        "triplet_frequencies": {
            "distinct_triplets_observed_in_baseline": len(trip_base),
            "possible_triplets": math.comb(len(BODIES), 3),
            "top_15": triplets_top15,
            "saturn_moon_sun": {
                "baseline_count": trip_base[sms],
                "baseline_percent": pct(trip_base[sms], N),
                "rank_in_baseline": sms_rank,
                "narrow_count_of_5": trip_narrow[sms],
            },
        },
        "statistical_tests": {
            "interpretation": "The binomial and hypergeometric figures are descriptive approximations, not formal significance tests: they assume independent, identically distributed draws from a constant baseline fraction, which the five narrow events are not known to be. The narrow events were identified after the fact, and the features examined were chosen after looking at them, so these figures are not corrected for that selection.",
            "conditional_frequency_caveat": "Every body, pair, and triplet rate in this file is an empirical ephemeris frequency conditional on the 799-event baseline (three bodies crossing 4 degrees 20 minutes within 261 minutes). Such conditional frequencies, for example Saturn’s 35/799 (4.4%), must not be multiplied naively by the frequencies of other conditions (the clock window, the adjacent-sign geometry, or the calendar date) to manufacture a composite probability of the First Towel Day configuration. All counts are reported strictly as empirical ephemeris frequencies.",
            "tests": tests,
        },
        "elapsed_span_distribution_1_minute_buckets": dist,
    }
    OUT.write_text(json.dumps(out, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # ---- crisp summary -------------------------------------------------
    print(f"Baseline events (span <= 261 min): {N}; narrow events (4h 20m XXs): {n5}; triplets searched: {math.comb(9, 3)}")
    print("Single bodies in baseline:")
    for r in singles:
        print(f"  {r['body']:8s} {r['baseline_count']:3d}/{N} ({r['baseline_percent']:.2f}%)  in narrow: {r['narrow_count_of_5']}/5")
    print("Requested pairs in baseline:")
    for r in pairs_requested:
        print(f"  {r['pair']:15s} {r['baseline_count']:3d}/{N} ({r['baseline_percent']:.2f}%)  in narrow: {r['narrow_count_of_5']}/5")
    print(f"Saturn + Moon + Sun triplet: {trip_base[sms]}/{N}, rank {sms_rank} of {len(trip_base)} observed triplets")
    print("Tests (narrow vs baseline):")
    for t in tests:
        print(f"  {t['feature']}: {t['narrow_events_with_feature']}/5, baseline {t['baseline_events_with_feature_K']}/{N} ({t['baseline_percent']:.2f}%), "
              f"binomial {t['tail']} = {t['binomial_probability']}, hypergeometric {t['tail']} = {t['hypergeometric_probability']}")
    s = dist["bucket_count_summary"]
    b = dist["bucket_260_261"]
    print(f"1-minute buckets: mean {s['mean']}, median {s['median']}, min {s['min']}, max {s['max']}, sd(pop) {s['population_std_dev']}")
    print(f"Bucket [260, 261): {b['count']}; buckets with more: {b['buckets_with_more']}; with the same: {b['buckets_with_equal']}; "
          f"share of buckets with count <= {b['count']}: {b['percentile_share_of_buckets_with_count_le_this']}%")
    print(f"Wrote {OUT.relative_to(HERE.parent)}")


if __name__ == "__main__":
    main()

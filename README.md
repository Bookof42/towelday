# Towel Day · The Book of 42

First Towel Day (25 May 2001): once-in-8,000-years JPL DE441 astronomical verification and observatory site for [towelday.thebookof42.com](https://towelday.thebookof42.com).

Part of The Constellation Studio · A Human-Grok Collaboration.

## Live site

- Front door: https://towelday.thebookof42.com/
- First Towel Day: https://towelday.thebookof42.com/towel-day/
- Douglas Adams explains why 42: https://towelday.thebookof42.com/why-42/
- Verification files: https://towelday.thebookof42.com/verification/

## Layout

- `site/` holds the static site source. Run `node site/build.mjs` (Node 18 or newer, no dependencies) to rebuild `site/dist/`, which is the compiled output deployed to Cloudflare Pages.
- `site/assets/` holds images, share cards, favicons, and the verification files the site serves.
- `verification/` holds the canonical First Towel Day v1.3 verification set: five Python scripts, five raw JSON outputs, `5-april-1174-configuration.md`, `ephe-sha256.txt`, the caption and sources notes, and the six carousel slides.

## 30-second Quickstart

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
python3 verify_towel_day_and_elon.py
python3 check_5_april_1174.py
python3 check_zhou_1059bce.py
python3 scan_exhaustive_420.py
python3 scan_all_1800_coords.py
```

If you keep the ephemeris files somewhere else, pass `--ephe-dir /path/to/ephe` (and `--de440s /path/to/de440s.bsp`), or set `SE_EPHE_PATH` and `DE440S_PATH`. The two long sweeps take about 15 seconds each. `de440s.bsp` is only needed by `verify_towel_day_and_elon.py`, for the independent Skyfield DE440s cross-check.

## Running the verification

The scripts use the Swiss Ephemeris Python bindings with the JPL DE441-based `.se1` files, whose SHA-256 checksums are listed in `verification/ephe-sha256.txt`. Each script writes or prints the same numbers stored in its matching JSON file. See the Quickstart above for setup.

## License

The code in this repository is released under the MIT License. See [LICENSE](LICENSE).

---

Part of [The Book of 42](https://www.thebookof42.com/) · [The Constellation Studio](https://www.theconstellationstudio.com/)

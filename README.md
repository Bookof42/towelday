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
- `verification/` holds the canonical First Towel Day v1.3 verification set: four Python scripts, four raw JSON outputs, `5-april-1174-configuration.md`, `ephe-sha256.txt`, the caption and sources notes, and the six carousel slides.

## Running the verification

The scripts use the Swiss Ephemeris Python bindings (`pip install pyswisseph`) with the JPL DE441 ephemeris files, whose SHA-256 checksums are listed in `verification/ephe-sha256.txt`. Each script writes or prints the same numbers stored in its matching JSON file.

```
cd verification
python3 verify_towel_day_and_elon.py
python3 scan_exhaustive_420.py
python3 scan_all_1800_coords.py
python3 check_5_april_1174.py
```

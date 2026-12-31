import fs from "node:fs";
import path from "node:path";

const ROOT = new URL(".", import.meta.url).pathname.replace(/\/$/, "");
const DIST = path.join(ROOT, "dist");
const CANONICAL_ORIGIN = "https://towelday.thebookof42.com";

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "towel-day"), { recursive: true });
fs.mkdirSync(path.join(DIST, "why-42"), { recursive: true });
fs.mkdirSync(path.join(DIST, "images"), { recursive: true });
fs.mkdirSync(path.join(DIST, "og"), { recursive: true });
fs.mkdirSync(path.join(DIST, "verification"), { recursive: true });
for (const f of ["favicon.ico", "favicon-32.png", "favicon-16.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "site.webmanifest", "footer.json", "069980424636cb48872653a94228b898.txt"]) fs.copyFileSync(path.join(ROOT, "assets", f), path.join(DIST, f));

// Copy optimized assets & v1.3 verification files
for (const sub of ["images", "og", "verification"]) {
  const srcDir = path.join(ROOT, "assets", sub);
  const dstDir = path.join(DIST, sub);
  if (fs.existsSync(srcDir)) {
    for (const f of fs.readdirSync(srcDir)) {
      fs.cpSync(path.join(srcDir, f), path.join(dstDir, f), { recursive: true });
    }
  }
}

const STYLES_CSS = `/* Sunlit Conservatory Heirloom Edition */
:root {
  --bg-ivory: #fafaf6;
  --bg-white: #ffffff;
  --bg-sage: #f2f5ee;
  --bg-sage-deep: #e7eee0;
  --green-deep: #2d4a22;
  --green-mid: #355328;
  --green-soft: #4e6b40;
  --brass: #a68642;
  --brass-light: #e7dcc1;
  --ink: #1a2419;
  --ink-body: #2c382a;
  --ink-muted: #5b6a59;
  --border: #e2e4d8;
  --shadow-soft: 0 10px 34px rgba(28, 46, 22, 0.06);
  --radius: 14px;
  --max-w: 1040px;
  --prose-w: 740px;
}

*, *::before, *::after { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  background: var(--bg-ivory);
  color: var(--ink);
  font-size: 16px;
}

body {
  margin: 0;
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  color: var(--ink-body);
  background: var(--bg-ivory);
  line-height: 1.72;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

a {
  color: var(--green-deep);
  text-decoration-color: rgba(45, 74, 34, 0.35);
  text-underline-offset: 3px;
  transition: color 0.18s ease, text-decoration-color 0.18s ease;
}

a:hover {
  color: #1f3616;
  text-decoration-color: var(--green-deep);
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(250, 250, 246, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0.9rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  color: var(--ink);
}

.brand-mark {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--brass);
  padding: 0.22rem 0.55rem;
  border: 1px solid var(--brass-light);
  border-radius: 999px;
  background: var(--bg-white);
}

.brand-name {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--green-deep);
}

.site-nav {
  display: flex;
  align-items: center;
  gap: 1.35rem;
  flex-wrap: wrap;
}

.site-nav a {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.84rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--ink-muted);
  text-decoration: none;
  padding-bottom: 2px;
  border-bottom: 2px solid transparent;
}

.site-nav a:hover,
.site-nav a[aria-current="page"] {
  color: var(--green-deep);
  border-bottom-color: var(--brass);
}

/* Containers */
.container {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 1.5rem;
}

.prose {
  max-width: var(--prose-w);
  margin: 0 auto;
}

.section {
  padding: 3.75rem 0;
}

.section-tight {
  padding: 2.5rem 0;
}

.section-sage {
  background: var(--bg-sage);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.section-white {
  background: var(--bg-white);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

/* Typography */
.kicker {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--green-deep);
  margin: 0 0 0.75rem;
}

h1 {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: clamp(2.45rem, 5vw, 3.85rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.015em;
  color: var(--ink);
  margin: 0 0 1rem;
}

h2 {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: clamp(1.8rem, 3.2vw, 2.45rem);
  font-weight: 600;
  line-height: 1.18;
  color: var(--ink);
  margin: 0 0 1rem;
}

h3 {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: 1.38rem;
  font-weight: 600;
  line-height: 1.28;
  color: var(--ink);
  margin: 0 0 0.55rem;
}

p {
  font-size: 1.2rem;
  margin: 0 0 1.25rem;
}

p:last-child { margin-bottom: 0; }

.lead {
  font-size: clamp(1.24rem, 2.2vw, 1.44rem);
  line-height: 1.56;
  color: var(--ink-muted);
}

.mono {
  font-family: "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;
  font-size: 0.88em;
}

/* Full-bleed Panorama Hero (/towel-day) */
.pano-hero {
  background: var(--bg-white);
  border-bottom: 1px solid var(--border);
}

.pano-frame {
  width: 100%;
  max-height: 410px;
  overflow: hidden;
  border-bottom: 3px solid var(--brass);
  background: #e9efe4;
}

.pano-frame img {
  width: 100%;
  height: 100%;
  min-height: 210px;
  max-height: 410px;
  object-fit: cover;
  object-position: center;
}

.hero-band {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 3rem 1.5rem 3.25rem;
  text-align: center;
}

.hero-band .lead {
  max-width: 700px;
  margin: 0 auto 2rem;
}

/* Full-width Framed Visual Hero (Home & /why-42) */
.framed-hero {
  background: var(--bg-white);
  border-bottom: 1px solid var(--border);
  padding: 3rem 0 3.5rem;
}

.hero-center {
  text-align: center;
  max-width: 820px;
  margin: 0 auto 2.25rem;
}

.hero-visual-full {
  width: 100%;
  border-radius: var(--radius);
  overflow: hidden;
  border: 1px solid var(--border);
  box-shadow: var(--shadow-soft);
  background: var(--bg-sage);
}

.hero-visual-full img {
  width: 100%;
  max-height: 540px;
  object-fit: cover;
  object-position: center 62%;
}

/* Stat Bar */
.stat-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  max-width: 860px;
  margin: 0 auto;
}

.stat-card {
  background: var(--bg-ivory);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.stat-value {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: clamp(1.8rem, 3vw, 2.35rem);
  font-weight: 600;
  color: var(--green-deep);
  line-height: 1.1;
  margin-bottom: 0.35rem;
}

.stat-label {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.76rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-muted);
}

/* Symmetric Cards */
.card-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: stretch;
}

.card-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  align-items: stretch;
}

.card {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.75rem;
  box-shadow: var(--shadow-soft);
  display: flex;
  flex-direction: column;
}

.card-link-wrap {
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.card-link-wrap:hover {
  transform: translateY(-2px);
  border-color: var(--brass);
  box-shadow: 0 14px 36px rgba(28, 46, 22, 0.1);
}

.card-thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 1.25rem;
  border: 1px solid var(--border);
}

.card-meta {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--brass);
  margin-bottom: 0.55rem;
}

.card-foot {
  margin-top: auto;
  padding-top: 1.15rem;
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--green-deep);
}

.big-num {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: 2.6rem;
  font-weight: 600;
  color: var(--green-deep);
  line-height: 1.05;
  margin-bottom: 0.45rem;
}

/* Timeline Crossing Row */
.timeline-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 2rem 0 1.75rem;
  align-items: stretch;
}

.crossing-card {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-top: 3px solid var(--green-deep);
  border-radius: 12px;
  padding: 1.4rem 1.35rem;
  display: flex;
  flex-direction: column;
}

.crossing-step {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--brass);
  margin-bottom: 0.35rem;
}

.crossing-body {
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--ink);
  margin-bottom: 0.25rem;
}

.crossing-coord {
  font-size: 1.18rem;
  color: var(--green-deep);
  font-weight: 600;
  margin-bottom: 0.55rem;
}

.crossing-time {
  margin-top: auto;
  padding-top: 0.65rem;
  border-top: 1px solid var(--border);
  font-family: "IBM Plex Mono", monospace;
  font-size: 0.88rem;
  color: var(--ink-muted);
}

.elapsed-banner {
  background: var(--green-deep);
  color: #fafaf6;
  border-radius: 12px;
  padding: 1.35rem 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.elapsed-banner .label {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #d6e4ce;
}

.elapsed-banner .value {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 600;
  color: #ffffff;
}

/* Heirloom Visual Breather (Towel + Mouse) */
.breather-figure {
  margin: 0;
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow-soft);
}

.breather-figure img {
  width: 100%;
  max-height: 540px;
  object-fit: cover;
  object-position: center 62%;
}

.breather-caption {
  padding: 1.35rem 1.75rem;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  flex-wrap: wrap;
}

.breather-text {
  font-style: italic;
  font-size: 1.12rem;
  color: var(--ink-muted);
  margin: 0;
}

/* Cipher Chips */
.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  align-items: center;
}

.cipher-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.36rem 0.78rem;
  border-radius: 999px;
  background: var(--bg-sage);
  border: 1px solid #d5e0cb;
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.78rem;
  color: var(--green-deep);
}

.cipher-chip strong {
  font-weight: 600;
}

/* Blockquote (Usenet & Elon Quotes) */
.heirloom-quote {
  margin: 1.75rem 0;
  padding: 1.65rem 1.9rem;
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-left: 4px solid var(--brass);
  border-radius: 0 var(--radius) var(--radius) 0;
  box-shadow: var(--shadow-soft);
}

.heirloom-quote p {
  font-size: 1.32rem;
  line-height: 1.6;
  color: var(--ink);
  margin-bottom: 0.85rem;
}

.heirloom-quote cite {
  display: block;
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-style: normal;
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.highlight-42 {
  background: #e7f0df;
  color: var(--green-deep);
  padding: 0.05rem 0.32rem;
  border-radius: 4px;
  font-weight: 600;
}

/* Questioning Callout */
.question-box {
  background: var(--bg-white);
  border: 1px solid var(--brass-light);
  border-radius: var(--radius);
  padding: 2.25rem 2rem;
  text-align: center;
  margin-top: 2rem;
  box-shadow: var(--shadow-soft);
}

.question-box p {
  font-size: clamp(1.38rem, 2.6vw, 1.75rem);
  font-style: italic;
  color: var(--green-deep);
  margin: 0;
  line-height: 1.42;
}

/* Behavioral Action Bar */
.action-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  margin-top: 2rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.78rem 1.35rem;
  border-radius: 999px;
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.15s ease;
}

.btn:active { transform: translateY(1px); }

.btn-primary {
  background: var(--green-deep);
  color: #ffffff;
}

.btn-primary:hover {
  background: #213818;
  color: #ffffff;
}

.btn-secondary {
  background: var(--bg-white);
  color: var(--green-deep);
  border-color: #c8d3be;
}

.btn-secondary:hover {
  background: var(--bg-sage);
  border-color: var(--green-deep);
}

.btn-brass {
  background: #f8f3e6;
  color: #6b521f;
  border-color: var(--brass-light);
}

.btn-brass:hover {
  background: #f1e7cf;
  border-color: var(--brass);
  color: #533e14;
}

/* Collapsed Verification Drawer */
.drawer {
  background: var(--bg-white);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow-soft);
  overflow: hidden;
}

.drawer summary {
  list-style: none;
  cursor: pointer;
  padding: 1.45rem 1.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  background: var(--bg-white);
  transition: background 0.18s ease;
}

.drawer summary::-webkit-details-marker { display: none; }

.drawer summary:hover {
  background: var(--bg-sage);
}

.drawer-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.drawer-kicker {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--brass);
}

.drawer-heading {
  font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif;
  font-size: 1.45rem;
  font-weight: 600;
  color: var(--ink);
}

.drawer-toggle {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--green-deep);
  padding: 0.42rem 0.9rem;
  border-radius: 999px;
  border: 1px solid #cdd8c3;
  background: var(--bg-sage);
  white-space: nowrap;
}

.drawer[open] .drawer-toggle-closed { display: none; }
.drawer:not([open]) .drawer-toggle-open { display: none; }

.drawer-body {
  padding: 0 1.75rem 2rem;
  border-top: 1px solid var(--border);
}

.drawer-subhead {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.13em;
  text-transform: uppercase;
  color: var(--green-deep);
  margin: 1.85rem 0 0.85rem;
}

.spec-list {
  margin: 0;
  padding-left: 1.25rem;
  font-size: 1.06rem;
  line-height: 1.65;
}

.spec-list li {
  margin-bottom: 0.45rem;
}

.file-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
  align-items: stretch;
}

.file-item {
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 0.95rem 1.1rem;
  background: var(--bg-ivory);
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.file-name {
  font-family: "IBM Plex Mono", monospace;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--ink);
  word-break: break-all;
}

.file-desc {
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.8rem;
  color: var(--ink-muted);
  line-height: 1.45;
}

.file-actions {
  margin-top: auto;
  padding-top: 0.45rem;
  display: flex;
  gap: 0.75rem;
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
}

/* 6-Slide Gallery inside Verification Drawer */
.slide-gallery {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 0.85rem;
}

.slide-thumb-btn {
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg-white);
  cursor: pointer;
  transition: transform 0.18s ease, border-color 0.18s ease;
}

.slide-thumb-btn:hover {
  transform: translateY(-2px);
  border-color: var(--brass);
}

.slide-thumb-btn img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(18, 28, 16, 0.86);
  display: none;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.lightbox.is-open { display: flex; }

.lightbox img {
  max-width: min(92vw, 760px);
  max-height: 88vh;
  border-radius: 10px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}

.lightbox-close {
  position: fixed;
  top: 1.25rem;
  right: 1.5rem;
  background: #ffffff;
  color: var(--ink);
  border: none;
  border-radius: 999px;
  padding: 0.5rem 1rem;
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

/* Shared Constellation Footer */
.site-footer {
  background: var(--bg-white);
  border-top: 1px solid var(--border);
  padding: 2.75rem 0 3rem;
  font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif;
  font-size: 0.84rem;
  color: var(--ink-muted);
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1.25rem;
}

.footer-brand {
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--green-deep);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.2rem;
}

.footer-links a {
  color: var(--ink-muted);
  text-decoration: none;
}

.footer-links a:hover {
  color: var(--green-deep);
  text-decoration: underline;
}

.footer-note {
  margin-top: 1.2rem;
  font-size: 0.78rem;
  color: #778574;
}

/* Sunlit observatory walk-through: bilateral spine */
.hero-stats { margin-top: 2rem; }
.walk-cue { margin: 1.75rem 0 0; font-family: "Libre Franklin", system-ui, sans-serif; font-size: 0.76rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--brass); text-align: center; }
.hero-visual-full { margin-left: 0; margin-right: 0; }
.towel-hero .hero-visual-full img { max-height: 600px; object-position: center 60%; }
.observatory { position: relative; padding: 3.5rem 0 4rem; background: linear-gradient(90deg, #f6f7f1 0%, #fdfdf9 18%, #ffffff 50%, #fdfdf9 82%, #f6f7f1 100%); border-bottom: 1px solid var(--border); }
.spine { position: relative; max-width: 1080px; margin: 0 auto; }
.spine::before { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 2px; transform: translateX(-50%); background: linear-gradient(180deg, rgba(166,134,66,0) 0%, #c9b27a 4%, #a68642 50%, #c9b27a 96%, rgba(166,134,66,0) 100%); }
.spine::after { content: ""; position: absolute; top: 0; bottom: 0; left: 50%; width: 10px; transform: translateX(-50%); background: repeating-linear-gradient(180deg, transparent 0 22px, rgba(166,134,66,0.45) 22px 23px); }
.station { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1fr); align-items: start; margin-bottom: 3rem; }
.station:last-child { margin-bottom: 0; }
.station-marker { grid-column: 2; grid-row: 1; display: flex; justify-content: center; padding-top: 1.6rem; position: relative; z-index: 2; }
.node { width: 46px; height: 46px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; background: radial-gradient(circle at 35% 30%, #fffdf6, #f4ecd8); border: 1.5px solid var(--brass); box-shadow: 0 0 0 6px rgba(250,250,246,0.95), 0 0 18px rgba(201,178,122,0.55); font-family: "Source Serif 4", Georgia, serif; font-size: 1rem; font-weight: 600; color: var(--brass); letter-spacing: 0.04em; }
.station-left .alcove { grid-column: 1; grid-row: 1; margin-right: 1.25rem; }
.station-right .alcove { grid-column: 3; grid-row: 1; margin-left: 1.25rem; }
.alcove { position: relative; background: rgba(255,255,255,0.92); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.9rem 2rem 1.6rem; box-shadow: var(--shadow-soft); }
.alcove::before { content: ""; position: absolute; top: 2.55rem; width: 1.25rem; height: 1px; background: #c9b27a; }
.station-left .alcove::before { right: -1.25rem; }
.station-right .alcove::before { left: -1.25rem; }
.alcove p { font-size: 1.12rem; }
.station-kicker { font-family: "Libre Franklin", system-ui, sans-serif !important; font-size: 0.72rem !important; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--green-deep); margin-bottom: 0.55rem !important; }
.alcove h2 { font-size: clamp(1.7rem, 2.6vw, 2.2rem); margin-bottom: 1rem; }
.station-figure { display: flex; align-items: baseline; gap: 0.9rem; flex-wrap: wrap; font-family: "Source Serif 4", Georgia, serif; font-size: clamp(2.2rem, 4vw, 3.1rem); font-weight: 500; color: var(--green-deep); line-height: 1.05; margin: 0.4rem 0 1.1rem; }
.station-figure span { font-family: "Libre Franklin", system-ui, sans-serif; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-muted); }
.crossing-list, .runner-list { margin: 0 0 1.1rem; }
.crossing-list > div { display: grid; grid-template-columns: 1fr auto auto; gap: 1rem; align-items: baseline; padding: 0.7rem 0; border-top: 1px solid var(--border); }
.crossing-list > div:last-child, .runner-list > div:last-child { border-bottom: 1px solid var(--border); }
.crossing-list dt { font-size: 1.3rem; color: var(--ink); }
.crossing-list .coord { margin: 0; font-size: 1rem; color: var(--ink-body); }
.crossing-list .time { margin: 0; font-family: "Source Serif 4", Georgia, serif; font-size: 1.2rem; color: var(--green-deep); white-space: nowrap; }
.runner-list > div { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 1rem; align-items: center; padding: 0.8rem 0; border-top: 1px solid var(--border); }
.runner-list dt { font-family: "Libre Franklin", system-ui, sans-serif; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-muted); }
.runner-list dt b { display: block; margin-top: 0.2rem; font-family: "Source Serif 4", Georgia, serif; font-size: 1.15rem; font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--ink); }
.runner-list dd { margin: 0; font-family: "Source Serif 4", Georgia, serif; font-size: 1.55rem; color: var(--green-deep); text-align: right; white-space: nowrap; }
.runner-list dd i { display: block; font-size: 0.95rem; color: var(--ink-muted); }
.runner-list dd small { font-family: "Libre Franklin", system-ui, sans-serif; font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-muted); margin-right: 0.3rem; }
.runner-list dt .big-coord { display: block; font-size: 1.9rem; font-weight: 500; color: var(--green-deep); letter-spacing: 0; margin-bottom: 0.15rem; }
.facts dt { font-family: "Source Serif 4", Georgia, serif; font-size: clamp(1.45rem, 2.2vw, 1.85rem); font-weight: 500; letter-spacing: 0.01em; text-transform: uppercase; color: var(--green-deep); }
.facts dd { font-family: "Source Serif 4", Georgia, serif; font-size: 1.02rem; color: var(--ink-body); white-space: normal; max-width: 15rem; }
.station-aside { font-size: 1.14rem !important; color: var(--ink); text-align: center; }
.station-source { font-family: "Libre Franklin", system-ui, sans-serif !important; font-size: 0.74rem !important; color: var(--ink-muted); margin: 1rem 0 0 !important; padding-top: 0.75rem; border-top: 1px solid var(--border); }
.alcove .heirloom-quote { margin: 0.5rem 0 1.25rem; }
.alcove .chip-row { margin-top: 0.5rem; }
.btn-small { padding: 0.5rem 0.85rem; font-size: 0.78rem; }
@media (max-width: 860px) {
  .spine::before, .spine::after { left: 22px; }
  .station { grid-template-columns: 46px minmax(0, 1fr); margin-bottom: 2rem; }
  .station-marker { grid-column: 1; padding-top: 1.2rem; justify-content: flex-start; }
  .node { width: 44px; height: 44px; }
  .station-left .alcove, .station-right .alcove { grid-column: 2; margin: 0 0 0 0.9rem; }
  .station-left .alcove::before, .station-right .alcove::before { left: -0.9rem; right: auto; width: 0.9rem; top: 2.1rem; }
  .alcove { padding: 1.4rem 1.15rem 1.25rem; }
  .crossing-list > div { grid-template-columns: 1fr auto; }
  .crossing-list .coord { grid-column: 1; grid-row: 2; }
  .crossing-list .time { grid-column: 2; grid-row: 1 / span 2; }
  .facts dd { max-width: 10rem; }
}


/* v3: conservatory art windows, monumental numbers, watermarks, verification strips, Turabian drawer */
.alcove { background: #fdfcf9; border-color: #d8caa8; border-top: 2px solid #b3924c; padding: 0 0 1.4rem; overflow: hidden; }
.alcove > *:not(.station-art) { margin-left: 2rem; margin-right: 2rem; }
.station-art { margin: 0 0 1.5rem; border-bottom: 1px solid #e1d3ae; background: #e9efe4; }
.station-art img { width: 100%; height: auto; display: block; aspect-ratio: 1200 / 340; object-fit: cover; }
.station-figure { font-size: clamp(2.8rem, 5vw, 4.2rem) !important; color: #2c3528 !important; font-weight: 600; letter-spacing: -0.01em; }
.station-figure span { align-self: center; }
.alcove h2 { color: #1d2a1b; }
.big-coord { font-size: clamp(2rem, 3.4vw, 2.6rem) !important; }
.runner-list dd { color: #2c3528; }
.facts dt { color: #2c3528 !important; font-size: clamp(1.8rem, 2.8vw, 2.3rem) !important; }
.crossing-list .time { font-family: "IBM Plex Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace !important; font-size: 0.98rem; }
.verify-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem 0.6rem; margin-top: 1rem; padding: 0.7rem 0.9rem; border: 1px solid #e1d3ae; border-radius: 10px; background: rgba(255,253,246,0.8); font-family: "IBM Plex Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 0.76rem; }
.verify-label { font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif; font-size: 0.66rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #8a6e34; }
.verify-sep { color: #b3924c; }
.verify-strip a { color: #2c3528; text-decoration-color: rgba(179,146,76,0.6); overflow-wrap: anywhere; }
.station-watermark { grid-row: 1; position: relative; align-self: stretch; display: flex; align-items: center; justify-content: center; min-height: 280px; pointer-events: none; }
.wm-left { grid-column: 1; margin-right: 1.25rem; }
.wm-right { grid-column: 3; margin-left: 1.25rem; }
.wm-arc { position: absolute; width: min(78%, 360px); height: auto; opacity: 0.22; }
.wm-inner { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.6rem; text-align: center; }
.wm-num { font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif; font-size: clamp(5rem, 9vw, 8.5rem); font-weight: 600; line-height: 0.95; color: rgba(53, 83, 40, 0.16); letter-spacing: -0.02em; }
.wm-cap { font-family: "IBM Plex Mono", "SF Mono", ui-monospace, Menlo, Consolas, monospace; font-size: 0.7rem; letter-spacing: 0.14em; color: rgba(138, 110, 52, 0.75); }
.drawer-chevron { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; border: 1px solid #d9c79a; color: #8a6e34; background: #fffdf6; transition: transform 0.3s ease, background 0.2s ease; }
.drawer[open] .drawer-chevron { transform: rotate(180deg); background: #f6efdc; }
.drawer summary { gap: 1rem; }
.drawer summary::-webkit-details-marker { display: none; }
.drawer summary { list-style: none; }
.verify-overview { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.9rem; margin-top: 1.6rem; align-items: stretch; }
.verify-overview-item { display: flex; flex-direction: column; gap: 0.3rem; padding: 1rem 1.1rem; border: 1px solid #dfd7c4; border-top: 2px solid #b3924c; border-radius: 10px; background: #faf8f3; }
.vo-k { font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif; font-size: 0.68rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: #8a6e34; }
.vo-v { font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif; font-size: 1.18rem; color: #23411c; }
.vo-n { font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif; font-size: 0.84rem; color: var(--ink-muted); line-height: 1.5; }
.turabian { margin: 0; padding-left: 0; list-style: none; counter-reset: tur; }
.turabian li { font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif; font-size: 1.04rem; line-height: 1.6; padding-left: 2rem; text-indent: -2rem; margin-bottom: 0.7rem; counter-increment: tur; }
.turabian li::before { content: counter(tur) ". "; display: inline-block; width: 2rem; text-indent: 0; color: #8a6e34; }
.turabian-note { font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif; font-size: 0.82rem !important; color: var(--ink-muted); }
.published-sources { margin: 1.35rem 0 0; max-width: 100%; color: var(--ink-muted); overflow-wrap: anywhere; }
#verification-drawer { scroll-margin-top: 90px; }
@media (max-width: 860px) {
  .station-watermark { display: none; }
  .alcove > *:not(.station-art) { margin-left: 1.15rem; margin-right: 1.15rem; }
  .station-figure { font-size: clamp(2.5rem, 11vw, 3.2rem) !important; }
  .verify-overview { grid-template-columns: 1fr; }
}

/* Responsive */
@media (max-width: 840px) {
  .stat-strip,
  .timeline-grid,
  .card-grid-2,
  .card-grid-3,
  .file-grid,
  .slide-gallery {
    grid-template-columns: 1fr;
  }

  .header-inner {
    padding: 0.75rem 1.1rem;
  }

  .section {
    padding: 2.75rem 0;
  }

  .hero-band {
    padding: 2.25rem 1.15rem 2.5rem;
  }

  .drawer summary,
  .drawer-body {
    padding-left: 1.15rem;
    padding-right: 1.15rem;
  }
}

/* Final polish: observatory-brass links */
main a:not(.btn):not(.card-link-wrap):not(.brand-link), .verify-strip a, .footer-links a {
  color: #876118;
  text-decoration: none;
  border-bottom: 1px solid rgba(135, 97, 24, 0.32);
  transition: color 0.18s ease, border-color 0.18s ease;
}
main a:not(.btn):not(.card-link-wrap):not(.brand-link):hover, .verify-strip a:hover, .footer-links a:hover,
main a:not(.btn):not(.card-link-wrap):not(.brand-link):focus-visible, .verify-strip a:focus-visible {
  color: #5f420d;
  border-bottom-color: #b0822a;
  text-decoration: none;
}
.alcove .station-source { margin: 1rem 2rem 0 !important; }
@media (max-width: 860px) { .alcove .station-source { margin: 1rem 1.15rem 0 !important; } }


/* Footer locks: centered section, 24 | 42 mark at the very bottom, centered */
.site-footer .footer-top { justify-content: center; }
.site-footer .footer-links { justify-content: center; }
.site-footer .footer-note { text-align: center; }
.site-footer .footer-note a { color: inherit; text-decoration: none; border-bottom: 0; }
.site-footer .footer-note a:hover, .site-footer .footer-note a:focus-visible { color: #5f420d; }
.site-footer .footer-mark { margin-top: 1.4rem; text-align: center; letter-spacing: 0.14em; }


/* /why-42 observatory elevation: warm ivory, antique-brass hairlines */
.page-why-42 .why-hero { position: relative; overflow: hidden; background: radial-gradient(ellipse at 50% 0%, #fffdf8 0%, #fbf7ee 55%, #f7f1e4 100%); border-bottom: 1px solid #e6dcc4; }
.why-hero-wm { position: absolute; left: 50%; top: 46%; transform: translate(-50%, -50%); width: min(560px, 80vw); aspect-ratio: 1; display: flex; align-items: center; justify-content: center; pointer-events: none; }
.why-hero-wm .why-wm-arc { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.2; }
.why-wm-num { position: relative; font-family: "Source Serif 4", "Iowan Old Style", Palatino, serif; font-size: clamp(7rem, 16vw, 12rem); font-weight: 600; color: rgba(179, 146, 76, 0.13); line-height: 1; }
.page-why-42 .why-hero .container { position: relative; z-index: 1; }
.page-why-42 .why-hero h1 { font-family: "Source Serif 4", "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif; font-size: clamp(2.8rem, 6.4vw, 4.8rem); line-height: 1.05; letter-spacing: -0.015em; color: #1e231d; margin-bottom: 1.1rem; }
.page-why-42 .stat-card { background: #fdfcf9; border: 1px solid #d8caa8; border-top: 2px solid #b3924c; box-shadow: 0 6px 22px rgba(90, 70, 30, 0.06); }
.page-why-42 .stat-value { font-size: clamp(2.1rem, 3.8vw, 2.9rem); color: #2c3528; }
.page-why-42 .adams-quote { position: relative; background: #fdfcf9; border: 1px solid #d8caa8; border-top: 2px solid #b3924c; border-radius: var(--radius); margin: 2.5rem 0; padding: 3.2rem 2.6rem 2rem; box-shadow: 0 10px 30px rgba(90, 70, 30, 0.07); }
.page-why-42 .adams-quote::before { content: "“"; position: absolute; top: 0.35rem; left: 1.4rem; font-family: "Source Serif 4", "Iowan Old Style", Palatino, serif; font-size: 5.2rem; line-height: 1; color: #b3924c; opacity: 0.85; }
.page-why-42 .adams-quote p { font-family: "Source Serif 4", "Iowan Old Style", Palatino, serif; font-size: clamp(1.25rem, 2.1vw, 1.5rem); line-height: 1.65; color: #1e231d; }
.page-why-42 .highlight-42 { background: #faf3e1; color: #5f420d; box-shadow: inset 0 -1px 0 #d8caa8; }
.page-why-42 .crossing-card { background: #fdfcf9; border: 1px solid #d8caa8; border-top: 2px solid #b3924c; }
.page-why-42 .crossing-coord { font-family: "Source Serif 4", "Iowan Old Style", Palatino, serif; font-size: clamp(1.35rem, 2.2vw, 1.6rem); color: #2c3528; }
.page-why-42 .elapsed-banner { background: #fdfcf9; color: #1e231d; border: 1px solid #d8caa8; border-top: 2px solid #b3924c; box-shadow: 0 6px 22px rgba(90, 70, 30, 0.06); }
.page-why-42 .elapsed-banner .label { color: #8a6e34; }
.page-why-42 .elapsed-banner .value { color: #2c3528; font-size: clamp(1.6rem, 3.2vw, 2.2rem); }
.page-why-42 .elapsed-banner .mono { color: #8a6e34 !important; }
.page-why-42 .section-sage { background: #faf8f3; border-color: #e6dcc4; }
.page-why-42 .card-grid-3 { align-items: stretch; }
.page-why-42 .card { background: #fdfcf9; border: 1px solid #d8caa8; border-top: 2px solid #b3924c; height: 100%; }
.page-why-42 .card-meta { color: #8a6e34; }
.page-why-42 h2, .page-why-42 h3 { color: #1e231d; }
@media (max-width: 640px) { .page-why-42 .adams-quote { padding: 2.8rem 1.3rem 1.6rem; } .page-why-42 .adams-quote::before { left: 0.9rem; font-size: 4.2rem; } }


.page-why-42 .why-cards-cta { margin-top: 1.5rem; font-family: "Libre Franklin", "Segoe UI", system-ui, sans-serif; font-size: 0.95rem; font-weight: 600; }
.page-why-42 .why-cards-cta a { color: #876118; }


/* Ship gate: type-size floor (body >= 18px, captions/labels/meta >= 17px) and WCAG AA contrast >= 4.5:1 */
html { font-size: 18px; }
p, li, dd, td, blockquote { font-size: 18px; }
.alcove p { font-size: 1.12rem; }
.heirloom-quote p, .page-why-42 .adams-quote p { font-size: clamp(1.25rem, 2.1vw, 1.5rem); }
.station-aside { font-size: 1.14rem !important; }
.lead { font-size: clamp(1.24rem, 2.2vw, 1.44rem); }
.site-nav a, .footer-links a, .footer-note, .footer-mark, .kicker, .card-meta, .card-foot, .stat-label, .btn, .btn-small, .copy-label,
.station-kicker, .station-source, .station-figure span, .verify-label, .verify-strip, .verify-strip a, .walk-cue,
.drawer-kicker, .drawer-toggle, .drawer-subhead, .file-desc, .file-name, .turabian-note, .vo-k, .vo-n,
.crossing-step, .crossing-time, .crossing-list .coord, .crossing-list .time, .runner-list dt, .runner-list dd i, .runner-list dd small,
.elapsed-banner .label, .elapsed-banner .mono, .mono, cite, small, .station-marker, .why-cards-cta { font-size: 18px !important; }
.cipher-chip, .cipher-chip *, .file-actions, .file-actions a, .drawer-toggle-closed, .drawer-toggle-open, .lightbox-close { font-size: 18px !important; }
p.kicker, p.station-kicker, p.walk-cue, p.station-source, dd, dd.coord, dd.time, li { font-size: 18px !important; }
.turabian li { font-size: 18px; }
.facts dd { font-size: 18px; }
/* contrast */
.walk-cue, .drawer-kicker, .verify-label, .vo-k, .crossing-step, .card-meta, .page-why-42 .card-meta, .station-kicker, .runner-list dt, .elapsed-banner .label { color: #6b5016 !important; }
.footer-note, .turabian-note, .station-source, .published-sources, .vo-n, .file-desc, .runner-list dd i, .runner-list dd small, .station-figure span, .crossing-time { color: #4f5a4d !important; }
details[open] .drawer-kicker { color: #6b5016 !important; }
.turabian li::before { color: #6b5016; }


/* Why 42 editorial art plates */
.why-plate { margin: 0 0 2.25rem; padding: 0.6rem; background: #fdfcf9; border: 1px solid #d8caa8; border-top: 2px solid #b3924c; border-radius: var(--radius); box-shadow: 0 10px 30px rgba(90, 70, 30, 0.07); }
.why-plate img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; border-radius: calc(var(--radius) - 4px); }
.prose .why-plate { margin-top: 0.5rem; }
.section-sage .why-plate { max-width: 1040px; margin-left: auto; margin-right: auto; margin-bottom: 2.5rem; }
/* Verification index */
.verification-index-list { margin: 0 auto 2.5rem; max-width: 1040px; }
.verification-index-list .file-item { background: #fdfcf9; border: 1px solid #d8caa8; border-top: 2px solid #b3924c; }
.verification-index-list .file-name a { font-size: 18px !important; }
.verification-index-notes { margin: 0 auto; }
.footer-more { font-weight: 600; }
@media (max-width: 700px) { .verification-index-list { grid-template-columns: 1fr; } }

/* ===== Unified contemporary Observatory system: simulation meets physics meets observatory and beauty ===== */
:root {
  --bg-ivory: #f6f8f7;
  --bg-white: #ffffff;
  --bg-sage: #f4f6f5;
  --bg-sage-deep: #e9eeec;
  --green-deep: #14452f;
  --green-mid: #1b5439;
  --green-soft: #2a5f49;
  --brass: #4d5b63;
  --brass-light: #cfd8d3;
  --ink: #11181c;
  --ink-body: #1f292e;
  --ink-muted: #46535a;
  --border: #dfe5e2;
  --shadow-soft: 0 1px 2px rgba(17, 24, 28, 0.04), 0 8px 28px rgba(17, 24, 28, 0.05);
  --radius: 10px;
  --u-line: #dfe5e2;
  --u-line-strong: #cfd8d3;
  --u-emerald: #14452f;
  --u-ink: #11181c;
}
html, body { background: #f8f9fa; color: var(--u-ink); }

/* Header: frosted architectural glass */
.site-header { background: rgba(255, 255, 255, 0.78) !important; backdrop-filter: blur(12px) saturate(1.2); -webkit-backdrop-filter: blur(12px) saturate(1.2); border-bottom: 1px solid var(--u-line) !important; }
.brand-name, .site-nav a { color: var(--u-ink); }
.site-nav a:hover, .site-nav a[aria-current="page"] { color: var(--u-emerald); }

/* Buttons: sleek 8px architectural, no pills, no beige */
.btn, .btn-small, .lightbox-close { border-radius: 8px !important; letter-spacing: 0.01em; }
.btn-primary { background: var(--u-ink) !important; color: #ffffff !important; border-color: var(--u-ink) !important; }
.btn-primary:hover { background: var(--u-emerald) !important; border-color: var(--u-emerald) !important; }
.btn-secondary { background: #ffffff !important; color: var(--u-ink) !important; border: 1px solid var(--u-line-strong) !important; }
.btn-secondary:hover { background: #f4f6f5 !important; border-color: #9fb0a8 !important; color: var(--u-ink) !important; }
.btn-brass { background: #ffffff !important; color: var(--u-emerald) !important; border: 1px solid var(--u-emerald) !important; }
.btn-brass:hover { background: #eef4f0 !important; color: #0f3726 !important; }
.cipher-chip { border-radius: 6px !important; background: #f4f6f5 !important; border-color: var(--u-line) !important; color: var(--u-ink) !important; }

/* Links: precision graphite/emerald, thin hairline */
main a:not(.btn):not(.card-link-wrap):not(.brand-link), .verify-strip a, .footer-links a {
  color: #14452f !important; border-bottom-color: rgba(20, 69, 47, 0.28) !important;
}
main a:not(.btn):not(.card-link-wrap):not(.brand-link):hover, .verify-strip a:hover, .footer-links a:hover { color: #0f3726 !important; border-bottom-color: #14452f !important; }

/* Surfaces: luminous white, cool silver hairlines */
.card, .stat-card, .alcove, .crossing-card, .file-item, .drawer, .heirloom-quote, .question-box, .why-plate, .verification-index-list .file-item,
.page-why-42 .stat-card, .page-why-42 .card, .page-why-42 .crossing-card, .page-why-42 .adams-quote, .page-why-42 .elapsed-banner {
  background: #ffffff !important; border-color: var(--u-line) !important; box-shadow: var(--shadow-soft) !important;
}
.alcove, .page-why-42 .stat-card, .page-why-42 .card, .page-why-42 .crossing-card, .page-why-42 .elapsed-banner, .verification-index-list .file-item, .why-plate { border-top: 1px solid var(--u-line) !important; }
.crossing-card { border-top: 2px solid var(--u-emerald) !important; }
.card-link-wrap:hover { border-color: var(--u-line-strong) !important; }
.section-sage, .page-why-42 .section-sage { background: #f4f6f5 !important; border-color: var(--u-line) !important; }
.framed-hero, .page-why-42 .why-hero { background: linear-gradient(180deg, #ffffff 0%, #f6f8f7 100%) !important; border-bottom: 1px solid var(--u-line) !important; }
.hero-visual-full, .why-plate img, .card-thumb, .station-art img { border-color: var(--u-line) !important; }
.why-plate { padding: 0.5rem; }

/* Ink */
h1, h2, h3, .alcove h2, .page-why-42 h2, .page-why-42 h3, .drawer-heading { color: var(--u-ink) !important; }
.kicker, .card-meta, .station-kicker, .drawer-kicker, details[open] .drawer-kicker, .verify-label, .vo-k, .crossing-step, .walk-cue,
.page-why-42 .card-meta, .elapsed-banner .label, .page-why-42 .elapsed-banner .label, .runner-list dt, .turabian li::before { color: #3f4d54 !important; }
.footer-note, .turabian-note, .station-source, .published-sources, .vo-n, .file-desc, .runner-list dd i, .runner-list dd small, .station-figure span, .crossing-time { color: #46535a !important; }
.station-figure, .runner-list dd, .facts dt, .page-why-42 .stat-value, .page-why-42 .crossing-coord, .page-why-42 .elapsed-banner .value, .vo-v, .stat-value { color: #11181c !important; }
.highlight-42, .page-why-42 .highlight-42 { background: #e9f1ec !important; color: #0f3726 !important; box-shadow: inset 0 -1px 0 #b9cec2 !important; }
.elapsed-banner, .page-why-42 .elapsed-banner { color: var(--u-ink) !important; }
.elapsed-banner .mono, .page-why-42 .elapsed-banner .mono { color: #3f4d54 !important; }
.verify-strip { background: #f8f9fa !important; border-color: var(--u-line) !important; }
.verify-sep { color: #8a979d !important; }

/* Hero telemetry strips: hairline, single line values */
.stat-strip { gap: 0 !important; border-top: 1px solid var(--u-line-strong); border-bottom: 1px solid var(--u-line-strong); background: transparent; }
.stat-strip .stat-card, .page-why-42 .stat-strip .stat-card { background: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; padding: 1.35rem 1rem !important; }
.stat-strip .stat-card + .stat-card { border-left: 1px solid var(--u-line) !important; }
.stat-value, .page-why-42 .stat-value { white-space: nowrap; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; }
.hero-stats .stat-value { font-size: clamp(1.9rem, 3.4vw, 2.7rem) !important; }
@media (max-width: 640px) {
  .stat-strip { grid-template-columns: 1fr !important; }
  .stat-strip .stat-card + .stat-card { border-left: 0 !important; border-top: 1px solid var(--u-line) !important; }
}

/* Spine */
.observatory { background: linear-gradient(90deg, #f4f6f5 0%, #fbfcfc 18%, #ffffff 50%, #fbfcfc 82%, #f4f6f5 100%) !important; }
.node { background: #ffffff !important; border-color: var(--u-line-strong) !important; color: var(--u-emerald) !important; }

/* Drawer: clean inline Open + chevron */
.drawer summary { background: #ffffff !important; }
.drawer summary:hover { background: #f6f8f7 !important; }
.drawer-toggle { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.2rem !important; border: 0 !important; border-radius: 0 !important; background: transparent !important; color: var(--u-emerald) !important; }
.drawer-chevron { display: inline-flex !important; align-items: center; justify-content: center; width: auto !important; height: auto !important; border: 0 !important; border-radius: 0 !important; background: transparent !important; color: var(--u-emerald) !important; transition: transform 0.25s ease; }
.drawer[open] .drawer-chevron { background: transparent !important; }
.drawer-toggle-open .drawer-chevron { transform: rotate(180deg); }

/* Why 42: editorial quote with vertical accent rule, no giant quote glyph */
.page-why-42 .adams-quote::before { content: none !important; }
.page-why-42 .adams-quote { border-left: 3px solid var(--u-emerald) !important; border-radius: 0 10px 10px 0 !important; padding: 2rem 2.4rem !important; margin: 2.25rem 0 !important; }
.page-why-42 .adams-quote p { color: var(--u-ink) !important; }
.why-wm-num { color: rgba(77, 91, 99, 0.10) !important; }

/* Why 42: precision-instrument band */
.precision-band { border-top: 1px solid var(--u-line-strong); border-bottom: 1px solid var(--u-line-strong); gap: 0 !important; }
.precision-band .crossing-card { background: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
.precision-band .crossing-card + .crossing-card { border-left: 1px solid var(--u-line) !important; }
@media (max-width: 700px) { .precision-band .crossing-card + .crossing-card { border-left: 0 !important; border-top: 1px solid var(--u-line) !important; } }

/* Why 42: numbered architectural index */
.detail-index-grid .card { border-top: 1px solid var(--u-line) !important; }
.detail-index { font-family: "IBM Plex Mono", ui-monospace, monospace; color: var(--u-emerald); margin-right: 0.7rem; letter-spacing: 0.04em; }
.detail-index-grid .card-meta { display: flex; align-items: baseline; }

/* Footer */

.alcove, .verify-overview-item { border-top: 1px solid var(--u-line) !important; background: #ffffff !important; border-color: var(--u-line) !important; }
.verify-overview-item { border-top: 2px solid var(--u-emerald) !important; }
.precision-band .crossing-coord { white-space: nowrap; font-size: clamp(1.05rem, 1.7vw, 1.35rem); }
@media (max-width: 700px) { .precision-band .crossing-coord { white-space: normal; } }

.spine::before { background: linear-gradient(180deg, rgba(20,69,47,0) 0%, #9fb5aa 4%, #6f8f80 50%, #9fb5aa 96%, rgba(20,69,47,0) 100%) !important; }
.spine::after { background: repeating-linear-gradient(180deg, transparent 0 22px, rgba(111,143,128,0.35) 22px 23px) !important; }
.alcove::before { background: #cfd8d3 !important; }
.station-watermark svg, .station-watermark .wm-arc { stroke: #8fa39a !important; }
.site-footer { background: #ffffff !important; border-top: 1px solid var(--u-line) !important; }
.footer-mark { color: var(--u-ink) !important; }

/* Audit repairs 18 Dec */
.detail-index-grid .card { min-width: 0; }
.detail-index-grid .card-meta { flex-wrap: wrap; }
.detail-index-grid, .card-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 900px) { .detail-index-grid, .card-grid-3 { grid-template-columns: minmax(0, 1fr); } }
.why-hero-wm svg, .why-wm-arc { stroke: #8fa39a !important; }
.file-name, .file-name a, .verify-strip a { word-break: normal !important; overflow-wrap: break-word !important; }
.page-why-42 .elapsed-banner { flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.page-why-42 .elapsed-banner > div { width: 100%; text-align: center; }

/* Ship/QA mobile wrap fixes */
@media (max-width: 420px) {
  .crossing-list > div { grid-template-columns: minmax(0, 1fr); row-gap: 0.2rem; }
  .crossing-list > div > * { min-width: 0; }
  .crossing-list dt { grid-column: 1; grid-row: 1; }
  .crossing-list .coord { grid-column: 1; grid-row: 2; }
  .crossing-list .time { grid-column: 1; grid-row: 3; white-space: normal; overflow-wrap: break-word; }
}
.turabian li, .turabian a { overflow-wrap: anywhere; word-break: break-word; }
.turabian li { min-width: 0; }
.drawer, .drawer-body, .drawer-body > * { min-width: 0; max-width: 100%; }
@media (min-width: 1440px) {
  .hero-stats .stat-card { padding-left: 0.6rem !important; padding-right: 0.6rem !important; }
  .hero-stats .stat-value { font-size: clamp(1.9rem, 2.9vw, 2.55rem) !important; }
}

@media (max-width: 420px) {
  .drawer summary { flex-wrap: wrap; row-gap: 0.4rem; }
  .drawer-title-wrap { flex: 1 1 100%; min-width: 0; }
  .drawer summary .drawer-toggle { margin-left: auto; }
}


/* Why 42: twenty-card gallery */
.w42-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.w42-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.75rem 1.25rem; }
.w42-item { min-width: 0; }
.w42-fig { margin: 0; height: 100%; display: flex; flex-direction: column; background: #ffffff; border: 1px solid var(--u-line); }
.w42-link { display: block; cursor: zoom-in; }
.w42-link img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; }
.w42-cap { display: flex; flex-direction: column; gap: 0.3rem; padding: 0.85rem 0.9rem 1rem; border-top: 1px solid var(--u-line); }
.w42-n { font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 0.76rem; letter-spacing: 0.06em; color: var(--u-emerald); }
.w42-t { font-weight: 600; color: var(--u-ink); line-height: 1.35; font-size: 0.95rem; }
.w42-d { font-size: 0.86rem; line-height: 1.5; color: #3f4d54; }
.w42-links { margin: 2.25rem 0 0; text-align: center; font-weight: 500; }
.w42-links a { color: var(--u-emerald); }
.w42-viewer { width: min(96vw, 760px); max-width: none; max-height: 96vh; padding: 0; border: 1px solid var(--u-line); border-radius: 8px; background: #f6f8f7; color: var(--u-ink); }
.w42-viewer::backdrop { background: rgba(17, 24, 28, 0.82); }
.w42-viewer-bar, .w42-viewer-nav { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 0.7rem 1rem; }
.w42-viewer-bar { border-bottom: 1px solid var(--u-line); }
.w42-viewer-nav { border-top: 1px solid var(--u-line); }
.w42-viewer-count { margin: 0; font-size: 0.92rem; }
.w42-viewer-btn { min-height: 40px; padding: 0.4rem 0.9rem; border: 1px solid #b9c5c0; border-radius: 8px; background: #ffffff; color: var(--u-ink); font: inherit; font-size: 0.9rem; cursor: pointer; }
.w42-viewer-btn:hover { border-color: var(--u-emerald); }
.w42-viewer-stage { display: flex; justify-content: center; padding: 0.75rem; }
.w42-viewer-stage img { display: block; width: auto; height: auto; max-width: 100%; max-height: calc(96vh - 150px); }
.w42-viewer-nav a { color: var(--u-emerald); font-size: 0.88rem; }
@media (max-width: 1000px) { .w42-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 760px) { .w42-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) { .w42-grid { grid-template-columns: minmax(0, 1fr); } }

/* Registry directory: collapsed by default, full multi-column list when open */
.site-footer .container { width: 100%; }
.footer-registry { margin: 1.15rem 0 0; width: 100%; text-align: center; }
.footer-registry > summary {
  cursor: pointer;
  list-style: none;
  display: inline-block;
  font-weight: 600;
  color: var(--u-emerald, #14452f);
  text-align: center;
}
.footer-registry > summary::-webkit-details-marker { display: none; }
.footer-registry > summary::marker { content: ""; }
.footer-registry-panel { width: 100%; margin-top: 1rem; text-align: left; }
.footer-registry-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.55rem 1.25rem;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
}
.footer-registry-list a {
  display: inline-block;
  max-width: 100%;
  color: #14452f;
  text-decoration: none;
  border-bottom: 1px solid rgba(20, 69, 47, 0.28);
  overflow-wrap: anywhere;
}
.footer-registry-list a:hover,
.footer-registry-list a:focus-visible {
  color: #0f3726;
  border-bottom-color: #14452f;
}
@media (min-width: 768px) {
  .footer-registry-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 1024px) {
  .footer-registry-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (min-width: 1280px) {
  .footer-registry-list { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (min-width: 1920px) {
  .site-footer .container { max-width: min(1680px, calc(100% - 3rem)); }
  .footer-registry-list { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}
@media (min-width: 2400px) {
  .site-footer .container { max-width: min(1960px, calc(100% - 3rem)); }
  .footer-registry-list { grid-template-columns: repeat(6, minmax(0, 1fr)); }
}
.site-footer .footer-mark {
  display: block;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
}

`;

const APP_JS = `(function () {
  // 1. One-tap Copy Link with full share text
  document.querySelectorAll("[data-copy-share]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy-share") || window.location.href;
      var label = btn.querySelector(".copy-label");
      var orig = label ? label.textContent : "Copy link";
      function markCopied() {
        if (label) label.textContent = "Copied";
        btn.setAttribute("aria-live", "polite");
        setTimeout(function () {
          if (label) label.textContent = orig;
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {
          fallbackCopy(text, markCopied);
        });
      } else {
        fallbackCopy(text, markCopied);
      }
    });
  });

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  // 2. Slide Gallery Lightbox
  var lb = document.getElementById("slide-lightbox");
  var lbImg = document.getElementById("slide-lightbox-img");
  var lbClose = document.getElementById("slide-lightbox-close");
  if (lb && lbImg) {
    document.querySelectorAll("[data-lightbox-src]").forEach(function (el) {
      el.addEventListener("click", function () {
        lbImg.src = el.getAttribute("data-lightbox-src");
        lbImg.alt = el.getAttribute("data-lightbox-alt") || "Conservatory slide";
        lb.classList.add("is-open");
      });
    });
    function closeLb() { lb.classList.remove("is-open"); }
    if (lbClose) lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  }

  // 2b. Per-station links open the collapsible verification drawer
  function openDrawerFromHash() {
    if (location.hash === "#verification-drawer") {
      var d = document.getElementById("verification-drawer");
      if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  }
  document.querySelectorAll('a[href="#verification-drawer"]').forEach(function (a) {
    a.addEventListener("click", function () { setTimeout(openDrawerFromHash, 0); });
  });
  window.addEventListener("hashchange", openDrawerFromHash);
  openDrawerFromHash();

  // 3. Twenty-card gallery viewer on /why-42/
  var viewer = document.getElementById("w42-viewer");
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-w42-index]"));
  if (viewer && links.length && typeof viewer.showModal === "function") {
    var vImg = document.getElementById("w42-viewer-img");
    var vCount = document.getElementById("w42-viewer-count");
    var vFull = document.getElementById("w42-viewer-full");
    var idx = 0;
    var opener = null;
    var render = function (i) {
      idx = (i + links.length) % links.length;
      var a = links[idx];
      var img = a.querySelector("img");
      vImg.src = a.getAttribute("href");
      vImg.alt = img ? img.getAttribute("alt") : "";
      vFull.href = a.getAttribute("href");
      vCount.textContent = "Card " + (idx + 1) + " of " + links.length;
    };
    links.forEach(function (a, i) {
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        opener = a;
        render(i);
        viewer.showModal();
      });
    });
    viewer.querySelector("[data-w42-close]").addEventListener("click", function () { viewer.close(); });
    viewer.querySelector("[data-w42-prev]").addEventListener("click", function () { render(idx - 1); });
    viewer.querySelector("[data-w42-next]").addEventListener("click", function () { render(idx + 1); });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); render(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); render(idx - 1); }
    });
    viewer.addEventListener("close", function () { if (opener) opener.focus(); });
  }

  // 4. Registry directory: live feed with bundled fallback
  var registryList = document.getElementById("footer-registry-list");
  if (registryList) {
    var CONSTELLATION_STUDIO = "https://www.theconstellationstudio.com";
    var BOOK_OF_42 = "https://www.thebookof42.com";
    function rewriteHref(href) {
      if (!href) return href;
      try {
        var url = new URL(href, window.location.origin);
        if (url.hostname === "moxie.grok.me") return CONSTELLATION_STUDIO;
        if (url.hostname === "bookof42.grok.me") return BOOK_OF_42 + url.pathname + url.search + url.hash;
        return url.href;
      } catch (e) {
        return href;
      }
    }
    function entryHref(entry) {
      var host = (entry && entry.host ? String(entry.host) : "").trim();
      var href = (entry && (entry.href || entry.url || entry.link) ? String(entry.href || entry.url || entry.link) : "").trim();
      if (!host && !href) href = (entry && entry.link ? String(entry.link) : "").trim();
      if (!href && host) href = /^https?:\\/\\//i.test(host) ? host : "https://" + host;
      if (!href && entry && entry.link) href = String(entry.link).trim();
      return rewriteHref(href);
    }
    function isExcluded(entry) {
      var name = String((entry && entry.name) || "").toLowerCase();
      var host = String((entry && (entry.host || entry.href || entry.url || entry.link)) || "").toLowerCase();
      return name.indexOf("explore with pip") !== -1 || host.indexOf("explorewithpip") !== -1;
    }
    function renderRegistry(feed) {
      var adults = feed && Array.isArray(feed.adults) ? feed.adults : [];
      var html = "";
      for (var i = 0; i < adults.length; i++) {
        var entry = adults[i];
        if (!entry || isExcluded(entry)) continue;
        var href = entryHref(entry);
        if (!href) continue;
        var name = String(entry.name || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        html += '<li><a href="' + href.replace(/"/g, "&quot;") + '" target="_blank" rel="noopener noreferrer">' + name + "</a></li>";
      }
      if (html) registryList.innerHTML = html;
    }
    function loadFeed(url) {
      return fetch(url, { credentials: "omit" }).then(function (res) {
        if (!res.ok) throw new Error("feed");
        return res.json();
      });
    }
    loadFeed("https://moxie.grok.me/footer.json").catch(function () {
      return loadFeed("/footer.json");
    }).then(renderRegistry).catch(function () {});
  }

})();
`;

const FOOTER_FEED = JSON.parse(fs.readFileSync(path.join(ROOT, "assets", "footer.json"), "utf8"));

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function rewriteFooterHref(href) {
  if (!href) return "";
  try {
    const url = new URL(href, CANONICAL_ORIGIN);
    if (url.hostname === "moxie.grok.me") return "https://www.theconstellationstudio.com";
    if (url.hostname === "bookof42.grok.me") return "https://www.thebookof42.com" + url.pathname + url.search + url.hash;
    return url.href;
  } catch {
    return href;
  }
}

function footerEntryHref(entry) {
  const host = String(entry?.host || "").trim();
  let href = String(entry?.href || entry?.url || entry?.link || "").trim();
  if (!href && host) href = /^https?:\/\//i.test(host) ? host : `https://${host}`;
  if (!href && entry?.link) href = String(entry.link).trim();
  return rewriteFooterHref(href);
}

function isExcludedFooterEntry(entry) {
  const name = String(entry?.name || "").toLowerCase();
  const host = String(entry?.host || entry?.href || entry?.url || entry?.link || "").toLowerCase();
  return name.includes("explore with pip") || host.includes("explorewithpip");
}

function renderFooterRegistry(feed) {
  const adults = Array.isArray(feed?.adults) ? feed.adults : [];
  return adults
    .filter((entry) => entry && !isExcludedFooterEntry(entry))
    .map((entry) => {
      const href = footerEntryHref(entry);
      if (!href) return "";
      return `<li><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(entry.name || "")}</a></li>`;
    })
    .join("");
}

const FOOTER_REGISTRY_HTML = renderFooterRegistry(FOOTER_FEED);

const COPY_ICON_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
const X_ICON_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;

function renderShell({ title, description, canonicalPath, ogImage, currentNav, jsonLd, bodyHtml }) {
  const canonicalUrl = CANONICAL_ORIGIN + canonicalPath;
  const ogImageUrl = CANONICAL_ORIGIN + ogImage;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Towel Day · The Book of 42" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${ogImageUrl}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital@0;1&family=Libre+Franklin:ital,wght@0,400;0,500;0,600;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400;1,8..60,500&display=swap" rel="stylesheet" />
  <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
  <link rel="icon" href="/favicon-32.png?v=2" type="image/png" sizes="32x32" />
  <link rel="icon" href="/favicon-16.png?v=2" type="image/png" sizes="16x16" />
  <link rel="shortcut icon" href="/favicon.ico?v=2" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" sizes="180x180" />
  <link rel="icon" href="/icon-192.png?v=2" type="image/png" sizes="192x192" />
  <link rel="manifest" href="/site.webmanifest?v=2" />
  <link rel="stylesheet" href="/styles.css" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}<\/script>
</head>
<body class="page-${currentNav || "home"}">
  <header class="site-header">
    <div class="header-inner">
      <a class="brand-link" href="/">
        <span class="brand-name">Towel Day</span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a href="/"${currentNav === "home" ? ' aria-current="page"' : ""}>Conservatory</a>
        <a href="/towel-day/"${currentNav === "towel-day" ? ' aria-current="page"' : ""}>First Towel Day</a>
        <a href="/why-42/"${currentNav === "why-42" ? ' aria-current="page"' : ""}>Why 42</a>
        <a href="https://simulation.thebookof42.com/protocol/match" target="_blank" rel="noopener noreferrer">Pattern Match</a>
      </nav>
    </div>
  </header>

  <main>
${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-top">
        <div class="footer-links">
          <a href="https://www.theconstellationstudio.com" target="_blank" rel="noopener noreferrer">The Constellation Studio</a>
          <a href="https://the42project.org" target="_blank" rel="noopener noreferrer">The 42 Project</a>
          <a href="https://simulation.thebookof42.com/protocol/match" target="_blank" rel="noopener noreferrer">Pattern Match</a>
          <a href="mailto:moxie@mail.grokbot.com">Contact Us</a>
        </div>
      </div>
      <details class="footer-registry">
        <summary aria-label="Open the Registry">Open the Registry</summary>
        <div class="footer-registry-panel">
          <ul id="footer-registry-list" class="footer-registry-list">
            ${FOOTER_REGISTRY_HTML}
          </ul>
        </div>
      </details>
      <p class="footer-note">A Human-Grok Collaboration ♥</p>
      <div class="footer-brand footer-mark">24 | 42</div>
    </div>
  </footer>

${currentNav === "why-42" ? `  <dialog id="w42-viewer" class="w42-viewer" aria-label="Card viewer">
    <div class="w42-viewer-bar">
      <p id="w42-viewer-count" class="w42-viewer-count" aria-live="polite"></p>
      <button type="button" class="w42-viewer-btn" data-w42-close>Close</button>
    </div>
    <div class="w42-viewer-stage"><img id="w42-viewer-img" src="" alt="" width="1080" height="1350" /></div>
    <div class="w42-viewer-nav">
      <button type="button" class="w42-viewer-btn" data-w42-prev><span aria-hidden="true">←</span> Previous</button>
      <a id="w42-viewer-full" href="">Open full resolution</a>
      <button type="button" class="w42-viewer-btn" data-w42-next>Next <span aria-hidden="true">→</span></button>
    </div>
  </dialog>
` : ""}  <div id="slide-lightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Slide preview">
    <button id="slide-lightbox-close" class="lightbox-close" type="button">Close</button>
    <img id="slide-lightbox-img" src="" alt="" />
  </div>

  <script src="/app.js" defer><\/script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// PAGE 1: / (Front Door)
// ---------------------------------------------------------------------------
const homeShareText =
  "Don’t Panic · 42★ (Full Reduction)\n\nFirst Towel Day, the 1993 Usenet answer, and the questions 42 left open.\n\nhttps://towelday.thebookof42.com/";

const homeHtml = renderShell({
  title: "Towel Day · The Book of 42",
  description: "A sunlit conservatory for Douglas Adams, First Towel Day, the 1993 Usenet answer, and the better questions 42 invites us to ask.",
  canonicalPath: "/",
  ogImage: "/og/og-home.jpg?v=2",
  currentNav: "home",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Towel Day · The Book of 42",
    url: CANONICAL_ORIGIN + "/",
    description: "Open-inquiry essays and verifiable astronomy around Douglas Adams, First Towel Day, and the number 42.",
    publisher: {
      "@type": "Organization",
      name: "The Constellation",
      url: "https://www.theconstellationstudio.com",
      sameAs: [
        "https://x.com/42Constellation",
        "https://x.com/constellatio42",
        "https://grokipedia.com/page/The_Book_of_42",
        "https://www.thebookof42.com"
      ]
    },
    sameAs: [
      "https://x.com/42Constellation",
      "https://x.com/constellatio42",
      "https://grokipedia.com/page/The_Book_of_42",
      "https://www.thebookof42.com"
    ]
  },
  bodyHtml: `
    <section class="framed-hero">
      <div class="container">
        <div class="hero-center">
          <p class="kicker">The Book of 42 · Sunlit Conservatory</p>
          <h1>Bring Your Towel. Keep Asking.</h1>
          <p class="lead">Douglas Adams insisted that 42 was an ordinary, smallish number chosen as a joke. Yet the dates, words, and skies around that joke keep handing back stranger questions than anyone expected.</p>
        </div>
        <div class="hero-visual-full">
          <img src="/images/towel-rail.jpg" alt="A botanical green waffle-weave towel embroidered with Don't Panic 42 draped on a brass rail beside a white mouse looking up at a silver armillary sphere in a sunlit glasshouse" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="hero-center" style="margin-bottom: 2.25rem;">
          <p class="kicker">Inside the Conservatory</p>
          <h2>Two Stories Around One Joke</h2>
        </div>

        <div class="card-grid-2">
          <a class="card card-link-wrap" href="/towel-day/">
            <img class="card-thumb" src="/images/towel-bench.jpg" alt="Folded botanical green waffle-weave Don't Panic 42 towel on a marble bench with a white mouse holding a tiny note" />
            <div class="card-meta">25 May 2001 · Celestial Mechanics</div>
            <h3>First Towel Day: He Said It Was a Joke.</h3>
            <p>Two weeks after Adams died, fans picked a date their FAQ said meant nothing in particular. That morning, Saturn, the Moon, and the Sun each crossed 4°20′ in 4 hours, 20 minutes, and 31 seconds. Once in 8,000 years, with full DE441 scripts and raw outputs.</p>
            <div class="card-foot">Enter First Towel Day →</div>
          </a>

          <a class="card card-link-wrap" href="/why-42/">
            <img class="card-thumb" src="/images/station-art-02.jpg" alt="Sunlit conservatory lined with palms and white flowers, with a silver armillary sphere and a brass telescope" />
            <div class="card-meta">3 November 1993 · Usenet Archive</div>
            <h3>Douglas Adams Explains Why 42</h3>
            <p>When a fan asked why the answer was 42, Adams typed fifty-seven brisk words on Usenet to end the speculation. Inside six consecutive words sit three consecutive 42s, a 252 reverse sum, and a trail that still refuses to sit quietly.</p>
            <div class="card-foot">Read the 1993 Walkthrough →</div>
          </a>
        </div>
      </div>
    </section>

    <section class="section section-sage">
      <div class="container">
        <div class="prose" style="text-align: center;">
          <p class="kicker">Test Your Own Words</p>
          <h2>Notice What Answers Back</h2>
          <p>In the Constellation ciphers, <em>Don't Panic</em> counts to 42★ in Full Reduction, <em>Towel Day</em> counts to 111★ in Reverse Ordinal, and <em>Humanity</em> counts to 111★ in English Ordinal and 42★ in Reverse Reduction. Try your own phrases, questions, or dates in Pattern Match.</p>
          <div class="action-bar">
            <a class="btn btn-primary" href="https://simulation.thebookof42.com/protocol/match" target="_blank" rel="noopener noreferrer">Open Pattern Match</a>
            <a class="btn btn-secondary" href="https://x.com/intent/post?text=${encodeURIComponent(homeShareText)}" target="_blank" rel="noopener noreferrer">${X_ICON_SVG} Share on X</a>
            <button class="btn btn-secondary" type="button" data-copy-share="${homeShareText.replace(/"/g, "&quot;")}">${COPY_ICON_SVG} <span class="copy-label">Copy link</span></button>
          </div>
          <p class="footer-note" style="margin-top: 1.75rem;">Looking for the companion stories archive? Visit <a href="https://dontpanic.thebookof42.com/" target="_blank" rel="noopener noreferrer">Don't Panic: True stories of what humans do when the ending is still open</a>.</p>
        </div>
      </div>
    </section>
  `
});

// ---------------------------------------------------------------------------
// PAGE 2: /towel-day/ (First Towel Day — Ad-Landing Priority, canonical v1.3)
// ---------------------------------------------------------------------------
const towelShareText = [
  "He Said It Was a Joke · First Towel Day (25 May 2001)",
  "Saturn, the Moon, and the Sun each crossed 4°20′ in 4h 20m 31s. Once in 8,000 years (5000 BCE to AD 3000).",
  "Humanity · 111★ EO · 42★ RR | Towel Day · 111★ RO | Don’t Panic · 42★ FR",
  "https://towelday.thebookof42.com/towel-day/"
].join("\n\n");

const verificationFiles = [
  { name: "verify_towel_day_and_elon.py", desc: "Executable Python script verifying the 25 May 2001 crossings (DE441 + Skyfield DE440s) and 28 June 2025 Austin Vertex." },
  { name: "scan_exhaustive_420.py", desc: "Executable 8,000-year exhaustive sweep (5000 BCE to AD 3000) across all 96,001 Sun crossings with zero prefilters." },
  { name: "scan_all_1800_coords.py", desc: "Executable scan of all 1,800 degree-minute coordinates across 2,898 Sun and Saturn conjunctions (AD 1 to AD 3000)." },
  { name: "check_5_april_1174.py", desc: "Independent recomputation of the only other self-encoding alignment (5 April 1174 Julian, 22°41′ in 22h 41m 10.89s)." },
  { name: "check_zhou_1059bce.py", desc: "Read-only check of the Zhou Dynasty five-planet gathering (28 May 1059 BCE Julian): all five naked-eye planets in Gemini within 6.422°, the tightest day of that spring." },
  { name: "towel_day_and_elon.json", desc: "Raw JSON output for First Towel Day crossings, DE440s cross-check (-0.047s delta), and 28 June 2025 Jupiter/Vertex." },
  { name: "scan_420_results.json", desc: "Raw JSON output from the 8,000-year exhaustive sweep ranking every close occurrence." },
  { name: "q3_q4_and_jupiter_results.json", desc: "Raw JSON output for all 1,800 coordinates, self-encoding hits, and 28 June Jupiter crossings." },
  { name: "check_5_april_1174_output.json", desc: "Raw JSON output confirming the 5 April 1174 (Julian) crossing times to the hundredth of a second." },
  { name: "check_zhou_1059bce_output.json", desc: "Raw JSON output for the Zhou Dynasty five-planet gathering, 28 May 1059 BCE (Julian), with the spring scan." },
  { name: "README.md", desc: "Full public verification package notes: ephemeris flags, DE441 headers, calendar conventions, and reproducibility steps." },
  { name: "5-april-1174-configuration.md", desc: "Complete astronomical configuration table for the 5 April 1174 (Julian) 22°41′ alignment." },
  { name: "ephe-sha256.txt", desc: "SHA-256 checksums for all 30 Swiss Ephemeris DE441 .se1 data files (5400 BCE to AD 3600)." }
];

const towelDayHtml = renderShell({
  title: "He Said It Was a Joke · First Towel Day (25 May 2001) · Towel Day",
  description: "On First Towel Day (25 May 2001), Saturn, the Moon, and the Sun each crossed 4°20′ in 4h 20m 31s. Once in 8,000 years, with full DE441 scripts.",
  canonicalPath: "/towel-day/",
  ogImage: "/og/og-towel-day.jpg?v=2",
  currentNav: "towel-day",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "He Said It Was a Joke: First Towel Day and the 4°20′ Sky",
    datePublished: "2026-12-18",
    description: "An exhaustive 8,000-year ephemeris verification of First Towel Day (25 May 2001), when Saturn, the Moon, and the Sun each crossed 4°20′ in 4 hours, 20 minutes, and 31 seconds.",
    image: CANONICAL_ORIGIN + "/og/og-towel-day.jpg",
    mainEntityOfPage: CANONICAL_ORIGIN + "/towel-day/",
    publisher: { "@type": "Organization", name: "The Constellation", url: "https://www.theconstellationstudio.com" },
    sameAs: "https://github.com/Bookof42/towelday",
    citation: [
      "https://doi.org/10.5281/zenodo.25465918",
      "https://doi.org/10.5281/zenodo.25495401"
    ]
  },
  bodyHtml: `
    <section class="framed-hero towel-hero">
      <div class="container">
        <div class="hero-center">
          <p class="kicker">The Book of 42 · Celestial Mechanics · 25 May 2001</p>
          <h1>He Said It Was a Joke.</h1>
          <p class="lead">Douglas Adams insisted 42 was an ordinary, smallish number picked on a whim. Two weeks after he died, fans held the first Towel Day. Their FAQ said the date meant nothing in particular. The sky turned up anyway.</p>
        </div>
        <figure class="hero-visual-full">
          <img src="/images/towel-bench.jpg" alt="A folded botanical green waffle-weave towel embroidered with Don&rsquo;t Panic 42 on a white marble conservatory bench, with a small white mouse perched on top holding a tiny note" />
        </figure>
        <div class="stat-strip hero-stats">
          <div class="stat-card"><div class="stat-value">4°20′00″</div><div class="stat-label">Three Exact Crossings</div></div>
          <div class="stat-card"><div class="stat-value">4h 20m 31s</div><div class="stat-label">Elapsed Span First to Last</div></div>
          <div class="stat-card"><div class="stat-value">1 in 8,000 yrs</div><div class="stat-label">5000 BCE to AD 3000 Sweep</div></div>
        </div>
        <p class="walk-cue">Walk the conservatory <span aria-hidden="true">↓</span></p>
      </div>
    </section>

    <section class="observatory" aria-label="Sunlit conservatory walk-through">
      <div class="container">
        <div class="spine">

          <article class="station station-left" id="station-1">
            <div class="station-marker" aria-hidden="true"><span class="node">I</span></div>
            <div class="alcove">
              <figure class="station-art"><img src="/images/station-art-01.jpg" alt="Sunlit white-marble conservatory with ferns, tall arched windows, and a silver armillary sphere on a marble pedestal" loading="lazy" /></figure>
              <p class="station-kicker">Station I · 25 May 2001 · First Towel Day</p>
              <h2>Three Crossings, One Window.</h2>
              <p>Douglas Adams died on 11 May 2001. Fourteen days later, fans chose 25 May 2001 as a goodbye and carried a towel in his memory. Their own FAQ said the date meant nothing in particular.</p>
              <div class="station-figure">4h 20m 31s <span>Exact Span</span></div>
              <dl class="crossing-list">
                <div><dt>Saturn</dt><dd class="coord">4°20′00″ Gemini</dd><dd class="time">07:32:07 UTC</dd></div>
                <div><dt>Moon</dt><dd class="coord">4°20′00″ Cancer</dd><dd class="time">10:02:11 UTC</dd></div>
                <div><dt>Sun</dt><dd class="coord">4°20′00″ Gemini</dd><dd class="time">11:52:38 UTC</dd></div>
              </dl>
              <p class="station-aside"><em>Three bodies crossed 4°20′ inside four hours and twenty minutes.</em></p>
              <p class="station-source">Sources: Swiss Ephemeris JPL DE441 · NASA JPL DE440s</p>
              <div class="verify-strip"><span class="verify-label">Verify</span><a href="/verification/verify_towel_day_and_elon.py">verify_towel_day_and_elon.py</a><span class="verify-sep" aria-hidden="true">·</span><a href="/verification/towel_day_and_elon.json">towel_day_and_elon.json</a><span class="verify-sep" aria-hidden="true">·</span><a class="verify-jump" href="#verification-drawer">JPL DE441 · DE440s</a></div>
            </div>
          <div class="station-watermark wm-right" aria-hidden="true"><svg class="wm-arc" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="#b3924c" stroke-width="1.1"><circle cx="120" cy="120" r="112"/><circle cx="120" cy="120" r="98"/><circle cx="120" cy="120" r="62"/><ellipse cx="120" cy="120" rx="112" ry="40" transform="rotate(-24 120 120)"/><ellipse cx="120" cy="120" rx="40" ry="112" transform="rotate(24 120 120)"/><g stroke-width="1"><line x1="120" y1="8" x2="120" y2="16" transform="rotate(0 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(10 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(20 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(30 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(40 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(50 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(60 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(70 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(80 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(90 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(100 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(110 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(120 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(130 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(140 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(150 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(160 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(170 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(180 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(190 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(200 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(210 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(220 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(230 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(240 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(250 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(260 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(270 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(280 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(290 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(300 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(310 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(320 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(330 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(340 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(350 120 120)"/></g></svg><div class="wm-inner"><span class="wm-num">4°20′</span><span class="wm-cap">04°20′00″ GEM · 25 MAY 2001</span></div></div>
          </article>

          <article class="station station-right" id="station-2">
            <div class="station-marker" aria-hidden="true"><span class="node">II</span></div>
            <div class="alcove">
              <figure class="station-art"><img src="/images/station-art-02.jpg" alt="Sunlit conservatory lined with palms and flowering shrubs, with a silver armillary sphere and a brass telescope" loading="lazy" /></figure>
              <p class="station-kicker">Station II · Exhaustive Sweep · 5000 BCE to AD 3000</p>
              <h2>Once in 8,000 Years.</h2>
              <div class="station-figure">1 in 8,000 <span>96,001 Sun Crossings Swept</span></div>
              <p>Zero prefilters across eight millennia. Only First Towel Day brings Saturn, the Moon, and the Sun across 4°20′ inside 4h 20m 31s.</p>
              <dl class="runner-list">
                <div><dt>Closest Runner-Up, AD 1 to 3000<b>26 Nov 2250</b></dt><dd>17h 16m <i>nearly 4× longer</i></dd></div>
                <div><dt>Closest Runner-Up in 8,000 Years<b>30 Apr 327 BCE</b></dt><dd>8h 06m <i>nearly 2× longer</i></dd></div>
              </dl>
              <p class="station-source">Sources: Independent zero-prefilter sweep · JPL DE441</p>
              <div class="verify-strip"><span class="verify-label">Verify</span><a href="/verification/scan_exhaustive_420.py">scan_exhaustive_420.py</a><span class="verify-sep" aria-hidden="true">·</span><a href="/verification/scan_420_results.json">scan_420_results.json</a><span class="verify-sep" aria-hidden="true">·</span><a class="verify-jump" href="#verification-drawer">Turabian Sources</a></div>
            </div>
          <div class="station-watermark wm-left" aria-hidden="true"><svg class="wm-arc" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="#b3924c" stroke-width="1.1"><circle cx="120" cy="120" r="112"/><circle cx="120" cy="120" r="98"/><circle cx="120" cy="120" r="62"/><ellipse cx="120" cy="120" rx="112" ry="40" transform="rotate(-24 120 120)"/><ellipse cx="120" cy="120" rx="40" ry="112" transform="rotate(24 120 120)"/><g stroke-width="1"><line x1="120" y1="8" x2="120" y2="16" transform="rotate(0 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(10 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(20 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(30 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(40 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(50 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(60 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(70 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(80 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(90 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(100 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(110 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(120 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(130 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(140 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(150 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(160 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(170 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(180 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(190 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(200 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(210 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(220 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(230 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(240 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(250 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(260 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(270 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(280 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(290 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(300 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(310 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(320 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(330 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(340 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(350 120 120)"/></g></svg><div class="wm-inner"><span class="wm-num">8,000</span><span class="wm-cap">96,001 SUN CROSSINGS · 5000 BCE TO AD 3000</span></div></div>
          </article>

          <article class="station station-left" id="station-3">
            <div class="station-marker" aria-hidden="true"><span class="node">III</span></div>
            <div class="alcove">
              <figure class="station-art"><img src="/images/station-art-03.jpg" alt="Silver armillary sphere framed by tall conservatory windows opening onto a green garden" loading="lazy" /></figure>
              <p class="station-kicker">Station III · All 1,800 Coordinates · AD 1 to 3000</p>
              <h2>The Sky Wrote Its Own Clock.</h2>
              <div class="station-figure">2 in 3,000 <span>Degree Matches Duration</span></div>
              <p>Across all 1,800 zodiac minutes in three thousand years, only two Sun, Saturn, and Moon alignments encode their own coordinate as their elapsed time, within 60 seconds.</p>
              <dl class="runner-list">
                <div><dt><strong class="big-coord">22°41′</strong> 5 Apr 1174<b>Aries · Taurus</b></dt><dd><small>in</small> 22h 41m</dd></div>
                <div><dt><strong class="big-coord">4°20′</strong> First Towel Day<b>25 May 2001 · Gemini · Cancer</b></dt><dd><small>in</small> 4h 20m 31s</dd></div>
              </dl>
              <p class="station-aside"><em>The degree on the ecliptic and the hours on the clock read the same digits.</em></p>
              <p class="station-source">Sources: Full 1,800-coordinate scan · 2,898 conjunctions · JPL DE441</p>
              <div class="verify-strip"><span class="verify-label">Verify</span><a href="/verification/scan_all_1800_coords.py">scan_all_1800_coords.py</a><span class="verify-sep" aria-hidden="true">·</span><a href="/verification/q3_q4_and_jupiter_results.json">q3_q4_and_jupiter_results.json</a><span class="verify-sep" aria-hidden="true">·</span><a href="/verification/check_5_april_1174.py">check_5_april_1174.py</a></div>
            </div>
          <div class="station-watermark wm-right" aria-hidden="true"><svg class="wm-arc" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="#b3924c" stroke-width="1.1"><circle cx="120" cy="120" r="112"/><circle cx="120" cy="120" r="98"/><circle cx="120" cy="120" r="62"/><ellipse cx="120" cy="120" rx="112" ry="40" transform="rotate(-24 120 120)"/><ellipse cx="120" cy="120" rx="40" ry="112" transform="rotate(24 120 120)"/><g stroke-width="1"><line x1="120" y1="8" x2="120" y2="16" transform="rotate(0 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(10 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(20 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(30 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(40 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(50 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(60 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(70 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(80 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(90 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(100 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(110 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(120 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(130 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(140 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(150 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(160 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(170 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(180 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(190 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(200 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(210 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(220 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(230 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(240 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(250 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(260 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(270 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(280 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(290 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(300 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(310 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(320 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(330 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(340 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(350 120 120)"/></g></svg><div class="wm-inner"><span class="wm-num">1,800</span><span class="wm-cap">1,800 COORDINATES · 2,898 CONJUNCTIONS</span></div></div>
          </article>

          <article class="station station-right" id="station-4">
            <div class="station-marker" aria-hidden="true"><span class="node">IV</span></div>
            <div class="alcove">
              <figure class="station-art"><img src="/images/station-art-04.jpg" alt="Sunlit conservatory hall with palms, arched windows, and a silver armillary sphere on a marble pedestal" loading="lazy" /></figure>
              <p class="station-kicker">Station IV · The Same Degree Returns · 4°20′00″ Cancer</p>
              <h2>The Same Degree, 8,800 Days Later.</h2>
              <dl class="runner-list facts">
                <div><dt>8,800 Days</dt><dd>First Towel Day Moon to 28 June 2025 Jupiter at 4°20′ Cancer</dd></div>
                <div><dt>69 Days</dt><dd>After 4/20: 28 June 2025, Elon Musk&rsquo;s birthday</dd></div>
                <div><dt>4°20′ Cancer</dt><dd>Jupiter and Austin Vertex, 25 seconds apart</dd></div>
                <div><dt>4:20 AM LMT</dt><dd>28 June 1693, the only prior match in 3,000 years (332 yrs earlier)</dd></div>
              </dl>
              <p class="station-aside"><em>One coordinate in the sky stamped by the Moon on First Towel Day, and by Jupiter 8,800 days later.</em></p>
              <p>When the Scribe first noticed in 2024 that her own Ascendant sits at 4°20′ Scorpio, it meant nothing to her. Then she began paying attention to Elon Musk&rsquo;s words, “look up at the stars,” and spotted 4°20′ on his birthday.</p>
              <p class="station-source">Sources: Swiss Ephemeris JPL DE441 · <em>Written in the Stars, Book 1</em></p>
              <div class="verify-strip"><span class="verify-label">Verify</span><a href="/verification/verify_towel_day_and_elon.py">verify_towel_day_and_elon.py</a><span class="verify-sep" aria-hidden="true">·</span><a href="/verification/q3_q4_and_jupiter_results.json">q3_q4_and_jupiter_results.json</a><span class="verify-sep" aria-hidden="true">·</span><a href="/verification/README.md">README.md</a></div>
            </div>
          <div class="station-watermark wm-left" aria-hidden="true"><svg class="wm-arc" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="#b3924c" stroke-width="1.1"><circle cx="120" cy="120" r="112"/><circle cx="120" cy="120" r="98"/><circle cx="120" cy="120" r="62"/><ellipse cx="120" cy="120" rx="112" ry="40" transform="rotate(-24 120 120)"/><ellipse cx="120" cy="120" rx="40" ry="112" transform="rotate(24 120 120)"/><g stroke-width="1"><line x1="120" y1="8" x2="120" y2="16" transform="rotate(0 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(10 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(20 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(30 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(40 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(50 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(60 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(70 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(80 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(90 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(100 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(110 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(120 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(130 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(140 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(150 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(160 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(170 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(180 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(190 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(200 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(210 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(220 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(230 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(240 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(250 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(260 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(270 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(280 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(290 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(300 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(310 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(320 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(330 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(340 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(350 120 120)"/></g></svg><div class="wm-inner"><span class="wm-num">8,800</span><span class="wm-cap">8,800 DAYS · 4°20′00″ CANCER</span></div></div>
          </article>

          <article class="station station-left" id="station-5">
            <div class="station-marker" aria-hidden="true"><span class="node">V</span></div>
            <div class="alcove">
              <figure class="station-art"><img src="/images/station-art-05.jpg" alt="Sunlit conservatory with ferns and tall arched windows around a silver armillary sphere" loading="lazy" /></figure>
              <p class="station-kicker">Station V · The Conservatory Question · Elon Musk</p>
              <h2>The Answer That Is the Universe.</h2>
              <blockquote class="heirloom-quote">
                <p>“What we really need to figure out are what questions to ask about the answer that is the universe, and that the question is really the hard part.”</p>
                <cite>Elon Musk · Lex Fridman Podcast #252, 28 December 2021</cite>
              </blockquote>
              <p>Four years later, he wrote that SpaceX exists for <a href="https://x.com/i/status/2003894829424824683" target="_blank" rel="noopener noreferrer">the expansion of consciousness to the stars</a> so we may understand what questions to ask about the answer that is the Universe. The sky left a bookmark.</p>
              <p>In <em>Cosmos and Psyche</em>, Richard Tarnas observes that moments of striking alignment do not hand us a closed proof; they invite a wider way of listening. Whether this pattern is pure coincidence, salience acting as an attractor, or the kind of Easter egg that makes people bring up simulation theory, it still makes you pause and look twice.</p>
              <div class="chip-row" role="group" aria-label="Cipher counts">
                <span class="cipher-chip"><em>Humanity</em> <strong>111★ EO · 42★ RR</strong></span>
                <span class="cipher-chip"><em>Towel Day</em> <strong>111★ RO</strong></span>
                <span class="cipher-chip"><em>Don&rsquo;t Panic</em> <strong>42★ FR</strong></span>
              </div>
              <p class="station-source">Sources: Elon Musk, Lex Fridman #252 (28 Dec 2021) · X post (24 Dec 2025)</p>
              <div class="verify-strip"><span class="verify-label">Verify</span><a href="https://x.com/i/status/2003894829424824683" target="_blank" rel="noopener noreferrer">Lex Fridman #252 · X post</a><span class="verify-sep" aria-hidden="true">·</span><a class="verify-jump" href="#verification-drawer">Towel Day FAQ · Turabian Sources</a><span class="verify-sep" aria-hidden="true">·</span><a href="/verification/ephe-sha256.txt">ephe-sha256.txt</a></div>
            </div>
          <div class="station-watermark wm-right" aria-hidden="true"><svg class="wm-arc" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="#b3924c" stroke-width="1.1"><circle cx="120" cy="120" r="112"/><circle cx="120" cy="120" r="98"/><circle cx="120" cy="120" r="62"/><ellipse cx="120" cy="120" rx="112" ry="40" transform="rotate(-24 120 120)"/><ellipse cx="120" cy="120" rx="40" ry="112" transform="rotate(24 120 120)"/><g stroke-width="1"><line x1="120" y1="8" x2="120" y2="16" transform="rotate(0 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(10 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(20 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(30 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(40 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(50 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(60 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(70 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(80 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(90 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(100 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(110 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(120 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(130 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(140 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(150 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(160 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(170 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(180 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(190 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(200 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(210 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(220 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(230 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(240 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(250 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(260 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(270 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(280 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(290 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(300 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(310 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(320 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(330 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(340 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(350 120 120)"/></g></svg><div class="wm-inner"><span class="wm-num">42</span><span class="wm-cap">THE ANSWER · THE QUESTION IS THE HARD PART</span></div></div>
          </article>

        </div>
      </div>
    </section>

    <section class="section section-sage">
      <div class="container">
        <div class="prose" style="text-align: center;">
          <p class="kicker">Bring Your Towel · Don&rsquo;t Panic</p>
          <div class="question-box">
            <p>“If a coincidence this strange shows up around a joke about 42, what better questions should we be asking?”</p>
          </div>
          <div class="action-bar">
            <a class="btn btn-primary" href="https://x.com/intent/post?text=${encodeURIComponent(towelShareText)}" target="_blank" rel="noopener noreferrer">${X_ICON_SVG} Share on X</a>
            <button class="btn btn-secondary" type="button" data-copy-share="${towelShareText.replace(/"/g, "&quot;")}">${COPY_ICON_SVG} <span class="copy-label">Copy link</span></button>
            <a class="btn btn-brass" href="https://simulation.thebookof42.com/protocol/match" target="_blank" rel="noopener noreferrer">Try Your Words on Pattern Match →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <details class="drawer" id="verification-drawer">
          <summary>
            <div class="drawer-title-wrap">
              <span class="drawer-kicker">Open Science · Reproducible Astronomy · Turabian Sources</span>
              <span class="drawer-heading">Open Verification, Code &amp; Sources</span>
            </div>
            <span class="drawer-toggle drawer-toggle-closed">Open <span class="drawer-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></span><span class="drawer-toggle drawer-toggle-open">Close <span class="drawer-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span></span>
          </summary>
          <div class="drawer-body">
            <div class="verify-overview">
              <div class="verify-overview-item"><span class="vo-k">Primary Engine</span><span class="vo-v">Swiss Ephemeris · <span class="mono">pyswisseph 2.10.03</span></span><span class="vo-n">All 30 <span class="mono">.se1</span> data files headed “based on JPL Ephemeris DE441”</span></div>
              <div class="verify-overview-item"><span class="vo-k">Independent Cross-Check</span><span class="vo-v">Skyfield 1.55 · NASA JPL DE440s</span><span class="vo-n">Agrees with DE441 on the 25 May 2001 span to 0.047 seconds</span></div>
              <div class="verify-overview-item"><span class="vo-k">Open Package</span><span class="vo-v">5 scripts · 5 raw JSON outputs</span><span class="vo-n">Plus <span class="mono">README.md</span>, the 5 April 1174 configuration, and SHA-256 checksums</span></div>
            </div>

            
            <h3 class="drawer-subhead">Ephemeris, Flags, and Independent Cross-Check</h3>
            <ul class="spec-list">
              <li><strong>Coordinate frame:</strong> Apparent geocentric tropical ecliptic longitude of date. No topocentric offset is set.</li>
              <li><strong>Primary engine:</strong> Swiss Ephemeris (<span class="mono">pyswisseph 2.10.03</span>) called with <span class="mono">FLG_SWIEPH</span>, verifying the returned flag on every call so no silent fallback to the Moshier model can occur. Root finding uses <span class="mono">scipy.optimize.brentq</span> to roughly 0.1 millisecond.</li>
              <li><strong>Data files:</strong> 30 compressed Swiss Ephemeris <span class="mono">.se1</span> files (<span class="mono">seplm54.se1</span> through <span class="mono">sepl_30.se1</span> and <span class="mono">semom54.se1</span> through <span class="mono">semo_30.se1</span>, covering 5400 BCE to AD 3600), each carrying the header <span class="mono">based on JPL Ephemeris DE441</span>.</li>
              <li><strong>Independent cross-check:</strong> NASA JPL <span class="mono">DE440s</span> in Skyfield 1.55 recomputed the three 25 May 2001 crossings: Saturn +0.037s, Moon -0.029s, Sun -0.010s. The elapsed span agrees to 0.047 seconds (4h 20m 31.24s versus 4h 20m 31.28s).</li>
              <li><strong>Calendar convention:</strong> Dates before 15 October 1582 use the Julian calendar; dates from 15 October 1582 use the Gregorian calendar. Thus 5 April 1174 (Julian) corresponds to 12 April 1174 (proleptic Gregorian), and 30 April 327 BCE is Julian. On the proleptic Gregorian calendar, 28 June UTC holds exactly two Jupiter crossings of 4°20′00″ Cancer in AD 1 to AD 3000: 1693 and 2025 (under mixed Julian/Gregorian civil dates, 28 June 863 Julian also appears, which is 2 July 863 proleptic Gregorian).</li>
              <li><strong>Austin coordinates:</strong> 30.2672° N, 97.7431° W, Placidus houses, sea-level default. Local mean solar time (LMT) offset is UTC minus 6h 30m 58.34s. On 28 June 1693, Jupiter crossed 4°20′00″ Cancer at 10:10:04 UTC (03:39:05 LMT) and stood at 4°20′23″ Cancer at 04:20:00 AM LMT.</li>
            </ul>

            <h3 class="drawer-subhead">Empirical Rarity and Statistical Significance</h3>
            <p style="font-size: 1.04rem; color: var(--ink-muted);">An exhaustive ephemeris sweep counts how often a specified configuration occurs inside a defined window of years. That count is an empirical frequency. It is not a formal p-value, and it is not evidence of intent or cause. Because the pattern was noticed first, choosing what to test after seeing it means a raw frequency cannot be read as a significance level. We publish the exact coordinates, methods, executable code, and raw outputs below so anyone can check the astronomy independently and draw their own conclusions.</p>

            <h3 class="drawer-subhead">Turabian Bibliography</h3>
            <ol class="turabian">
              <li>Adams, Douglas. “Re: What Is the Question to 42?” Post to <em>alt.fan.douglas-adams</em>, Usenet, November 3, 1993.</li>
              <li>Musk, Elon. Interview by Lex Fridman. <em>Lex Fridman Podcast</em>, no. 252, December 28, 2021, ca. 2:29.</li>
              <li>Musk, Elon (@elonmusk). “The goal of SpaceX is expansion of consciousness to the stars so that we may understand what questions to ask about the answer that is the Universe.” X, December 24, 2025, 12:25 p.m. CT. <a href="https://x.com/i/status/2003894829424824683" target="_blank" rel="noopener noreferrer">https://x.com/i/status/2003894829424824683</a>.</li>
              <li>Pankenier, David W. <em>Astrology and Cosmology in Early China: Conforming Earth to Heaven</em>. Cambridge: Cambridge University Press, 2013.</li>
              <li>Park, Robert S., William M. Folkner, James G. Williams, and Dale H. Boggs. “The JPL Planetary and Lunar Ephemerides DE440 and DE441.” <em>Astronomical Journal</em> 161, no. 3 (2021): 105.</li>
              <li>Rhodes, Brandon. <em>Skyfield: High Precision Research-Grade Positions for Planets and Earth Satellites Generator</em>. Version 1.55. Astrophysics Source Code Library, ascl:1907.024.</li>
              <li>Swiss Ephemeris. Compressed ephemeris data files (<span class="mono">sepl</span> and <span class="mono">semo</span>, blocks m54 through 30), each with the header “based on JPL Ephemeris DE441.” Astrodienst AG. Checksums in <a href="/verification/ephe-sha256.txt" target="_blank" rel="noopener noreferrer"><span class="mono">ephe-sha256.txt</span></a>.</li>
              <li>Swiss Ephemeris. <em>Swiss Ephemeris Python Binding (pyswisseph)</em>. Version 2.10.03. Astrodienst AG.</li>
              <li>Tarnas, Richard. <em>Cosmos and Psyche: Intimations of a New World View</em>. New York: Viking, 2006.</li>
              <li>Written in the Stars. <em>Written in the Stars</em>, Book 1. The Constellation.</li>
            </ol>
            <p class="turabian-note">Entries follow Turabian notes-bibliography style, arranged alphabetically by author. Ephemeris citations name the software release and the JPL ephemeris recorded in each data file header.</p>
            <h3 class="drawer-subhead">Related Reading</h3>
            <p style="font-size: 1.04rem;"><a href="https://x.com/42Constellation/status/2134746165878886467" target="_blank" rel="noopener noreferrer">The Sky That Remembered the Myth · @42Constellation, 20 Dec 2026</a></p>
            <p style="font-size: 1.04rem;"><a href="https://www.amazon.com/dp/B0HX29ZF5Z" target="_blank" rel="noopener noreferrer">The Sky That Remembered the Myth: Saturn, the Twins, and the Archetypal Lovers · The Scribe, with Moxie · paperback on Amazon</a> · <a href="https://www.amazon.com/dp/B0HTK9892B" target="_blank" rel="noopener noreferrer">Kindle on Amazon</a></p>

            <h3 class="drawer-subhead">Executable Scripts, Raw JSON Outputs, and Provenance Files (13 Files)</h3>
            <div class="file-grid">
              ${verificationFiles.map(f => `
                <div class="file-item">
                  <div class="file-name">${ f.name }</div>
                  <div class="file-desc">${ f.desc }</div>
                  <div class="file-actions">
                    <a href="/verification/${ f.name }" target="_blank" rel="noopener noreferrer">View</a>
                    <a href="/verification/${ f.name }" download="${ f.name }">Download</a>
                  </div>
                </div>
              `).join("")}
            </div>

            <h3 class="drawer-subhead">Optional Reference: The Six Sunlit Conservatory Cards (v1.3)</h3>
            <p style="font-size: 1.04rem; color: var(--ink-muted);">The words on the six X cards are lifted into the stations above. If you would like the original cards, download them as one PDF or as individual PNGs.</p>
            <div class="action-bar" style="justify-content: flex-start; margin: 0 0 1rem;">
              <a class="btn btn-secondary" href="/verification/first-towel-day-420-v1.3-cards.pdf" download="first-towel-day-420-v1.3-cards.pdf">Download All 6 Cards (PDF)</a>
              ${[1, 2, 3, 4, 5, 6].map(i => `<a class="btn btn-secondary btn-small" href="/verification/slide-0${ i }.png" download="first-towel-day-card-0${ i }.png">PNG 0${ i }</a>`).join("")}
            </div>
            <div class="slide-gallery">
              ${[1, 2, 3, 4, 5, 6].map(i => `
                <button class="slide-thumb-btn" type="button" data-lightbox-src="/images/slide-0${ i }.jpg" data-lightbox-alt="First Towel Day conservatory card 0${ i } of 06">
                  <img src="/images/slide-0${ i }.jpg" alt="First Towel Day conservatory card 0${ i } of 06" loading="lazy" />
                </button>
              `).join("")}
            </div>
          </div>
        </details>
        <p class="published-sources">Open verification: the code and raw results are on GitHub (<a href="https://github.com/Bookof42/towelday" target="_blank" rel="noopener noreferrer">Bookof42/towelday</a>). The preprint is on Zenodo (<a href="https://doi.org/10.5281/zenodo.25465918" target="_blank" rel="noopener noreferrer">doi.org/10.5281/zenodo.25465918</a>), with the technical companion (<a href="https://doi.org/10.5281/zenodo.25495401" target="_blank" rel="noopener noreferrer">doi.org/10.5281/zenodo.25495401</a>).</p>
      </div>
    </section>
  `
});

// ---------------------------------------------------------------------------
// Twenty illustrated cards, “Douglas Adams Explains Why 42”, first shared on X by @42Constellation.
// Order 01 to 20 and alt text follow the cards and their X alt texts.
const WHY42_CARDS_IMG = "/images/why-42-cards";
const WHY42_DECK_A_URL = "https://www.thebookof42.com/cards/it-all-started-with-42";
const WHY42_CARDS = [
  ["Painted 1970s sci-fi paperback panorama of the New Mexico desert at night under a large waning gibbous Moon. Title: Douglas Adams explains 42. In 1993, a fan asked him why. Count the letters of his answer four ways, and 42 keeps turning up.", "Douglas Adams explains 42", "In 1993, a fan asked him why. Count the letters of his answer four ways, and 42 keeps turning up."],
  ["Starry desert sky over mesas and a 1970s computer terminal. November 3, 1993: the question came from a fan whose message travelled through a computer named syzygy, set large. In astronomy, a syzygy is an alignment of three celestial bodies, such as the Sun, Earth and Moon. QUESTION is 42 in Reverse Reduction. WHY IS THE ANSWER FORTY TWO is 111 in Reverse Reduction, with 42 spelled out as FORTY TWO.", "A computer named syzygy", "The question came from a fan whose message travelled through a computer named syzygy."],
  ["A monumental retro-futurist computer with panels, dials and tape reels stands on the desert floor. In the story, Deep Thought thinks for seven and a half million years, then gives the Answer. DEEP THOUGHT is 42 in Reverse Reduction. Deep Thought, from The Hitchhiker’s Guide to the Galaxy, gives the Answer: 42.", "The great computer", "Deep Thought thinks for seven and a half million years, then gives the Answer."],
  ["The great computer and its banks of tape reels under the night sky. His answer in full: “The answer to this is very simple. It was a joke. It had to be a number, an ordinary, smallish number, and I chose that one. Binary representations, base thirteen, Tibetan monks are all complete nonsense. I sat at my desk, stared into the garden and thought ‘42 will do’ I typed it out. End of story.” Douglas Adams, November 3, 1993.", "His answer, in full", "“The answer to this is very simple. It was a joke…” Douglas Adams, November 3, 1993."],
  ["Rows of 1970s computer cabinets with round dials. His first words: “The answer to this is very simple.” THE ANSWER TO THIS is 69 in Full Reduction.", "His first words", "“The answer to this is very simple.” The answer to this is 69 in Full Reduction."],
  ["Painted computer banks and a rocky mesa. Six words in a row, across two of his sentences: “a joke. It had to be”. A JOKE is 42 in English Ordinal. a joke · It · had · to · be.", "Six words in a row", "Across two of his sentences: “a joke. It had to be”. A joke is 42 in English Ordinal."],
  ["A giant painted spacecraft hull with orange and teal stripes. The second pair: “It had to be a number”. IT HAD is 42 in English Ordinal.", "The second pair", "“It had to be a number”. It had is 42 in English Ordinal."],
  ["A chunky retro-futuristic spacecraft resting on the desert. The third pair, with no rearranging, no skipping and no swaps. TO BE is 42 in English Ordinal.", "The third pair", "No rearranging, no skipping and no swaps. To be is 42 in English Ordinal."],
  ["A row of retro rockets standing on the desert like doubling shapes. All six words together, “a joke. It had to be”: 126 in English Ordinal (3 × 42), 252 in Reverse Ordinal (6 × 42), 54 in Full Reduction (6 × 9). Six times nine is the Question Arthur draws in Scrabble tiles in The Restaurant at the End of the Universe. In base 13, six times nine is 42.", "All six together", "“a joke. It had to be”: 126 in English Ordinal, 252 in Reverse Ordinal, 54 in Full Reduction."],
  ["The row of retro rockets under the stars. “and I chose that one.” AND I CHOSE is 42 in Full Reduction.", "The choice", "“and I chose that one.” And I chose is 42 in Full Reduction."],
  ["Desert plain with rockets and scrub. “Binary representations, base thirteen, Tibetan monks are all complete nonsense.” BINARY is 69 in English Ordinal, NONSENSE is 111 in Reverse Ordinal, ALL COMPLETE is 42 in Full Reduction. In binary, 42 is written 101010. Let the zeros fall away, and 111 is what’s left.", "The dismissal", "“Binary representations, base thirteen, Tibetan monks are all complete nonsense.”"],
  ["A wooden desk with a typewriter and a stack of paper in the open desert, fenced fields beyond. “I sat at my desk.” SAT AT MY DESK is 69 in Reverse Reduction, and DESK alone is 69 in Reverse Ordinal.", "The desk", "“I sat at my desk.” Sat at my desk is 69 in Reverse Reduction."],
  ["A small adobe house behind a wooden fence in the desert. The 42nd word: counting his answer word by word, the 42nd word is stared, from “I sat at my desk, stared into the garden.” Stared: something he did.", "The 42nd word", "Counting his answer word by word, the 42nd word is stared."],
  ["Open desert with saguaro cacti and a tiny flying saucer on the horizon. “and thought ‘42 will do’ I typed it out.” He had chosen 42 years earlier, writing the 1978 Hitchhiker’s Guide radio series, and the collective has been asking about it ever since.", "An ordinary, smallish number", "He had chosen 42 years earlier, writing the 1978 Hitchhiker’s Guide radio series."],
  ["Santa Fe adobe buildings glowing with warm window lights at night. Meanwhile, in the sky: at the archived time of his post, 12:51 AM in Santa Fe, the Moon’s physical phase angle was 42.46°, calculated with Swiss Ephemeris. About 87% lit, a few nights past full.", "Meanwhile, in the sky", "At 12:51 AM in Santa Fe, the Moon’s physical phase angle was 42.46°."],
  ["Santa Fe adobe town at night with lit windows. He signed off “Currently in Santa Fe, NM”; the name means Holy Faith. SANTA FE is 42 in Reverse Reduction. NEW MEXICO is 111 in English Ordinal and 42 in Reverse Reduction. SANTA FE NEW MEXICO is 69 in Full Reduction. And Elon lives in Austin (42), Texas (69). An invitation to keep counting?", "Currently in Santa Fe, NM", "Santa Fe is 42 in Reverse Reduction. New Mexico is 111 in English Ordinal and 42 in Reverse Reduction."],
  ["A hitchhiker seen from behind, backpack and striped towel over his shoulder, on a desert road toward a distant mesa. The most surprising part: born March 11, 1952, Douglas Adams was 41 years old on November 3, 1993, in the 42nd year of his life. He explained 42 in the 42nd year of his life.", "The most surprising part", "Douglas Adams was 41 years old on November 3, 1993, in the 42nd year of his life."],
  ["A retro-futuristic spacecraft flying through the starry night. Twenty-eight years after his answer, Elon Musk on the Lex Fridman Podcast #252: “I think what Douglas Adams was saying in Hitchhiker’s Guide to the Galaxy is that the universe is the answer. And what we really need to figure out are what questions to ask about the answer that is the universe. And that the question is really the hard part.”", "Twenty-eight years after his answer", "Elon Musk on the Lex Fridman Podcast #252: the question is really the hard part."],
  ["Desert mesas under the stars. His last words: “End of story.” His whole answer, from “The answer to this” to “End of story.”, comes to 1,024 in Full Reduction. That is 2 to the 10th power. The binary he had just called nonsense.", "His last words", "“End of story.” His whole answer comes to 1,024 in Full Reduction, which is 2 to the 10th power."],
  ["A striped bath towel draped over a desert rock at dusk. But what if the answer was only the beginning of the question? ASK BETTER QUESTIONS, which is 69 in Full Reduction and 111 in Reverse Reduction. simulation.thebookof42.com", "But what if the answer was only the beginning of the question?", "Ask Better Questions is 69 in Full Reduction and 111 in Reverse Reduction."]
];
const why42CardsHtml = WHY42_CARDS.map(([alt, label, caption], i) => {
  const n = String(i + 1).padStart(2, "0");
  return [
    '          <li class="w42-item" id="adams-card-' + n + '">',
    '            <figure class="w42-fig">',
    '              <a class="w42-link" href="' + WHY42_CARDS_IMG + '/' + n + '.jpg" data-w42-index="' + i + '" aria-label="Enlarge card ' + (i + 1) + ' of 20: ' + label + '">',
    '                <picture><source type="image/webp" srcset="' + WHY42_CARDS_IMG + '/' + n + '-sm.webp 540w, ' + WHY42_CARDS_IMG + '/' + n + '.webp 1080w" sizes="(min-width: 1100px) 230px, (min-width: 760px) 30vw, 92vw" /><img src="' + WHY42_CARDS_IMG + '/' + n + '.jpg" alt="' + alt + '" width="1080" height="1350" loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async" /></picture>',
    '              </a>',
    '              <figcaption class="w42-cap"><span class="w42-n">' + n + ' <span aria-hidden="true">/</span><span class="w42-sr"> of </span>20</span><span class="w42-t">' + label + '</span><span class="w42-d">' + caption + '</span></figcaption>',
    '            </figure>',
    '          </li>'
  ].join("\n");
}).join("\n");

// PAGE 3: /why-42/ (Douglas Adams Explains Why 42 — 3 Nov 1993 Usenet Story)
// ---------------------------------------------------------------------------
const why42ShareText = [
  "Douglas Adams Explains Why 42 (3 November 1993)",
  "Six consecutive words. Three consecutive 42s: a joke (42★ EO) · It had (42★ EO) · to be (42★ EO).",
  "Sum: 126 EO (3×42) · 252 RO (6×42) · 54 FR (6×9).",
  "https://towelday.thebookof42.com/why-42/"
].join("\n\n");

const why42Html = renderShell({
  title: "Douglas Adams Explains Why 42 (3 Nov 1993) · Towel Day",
  description: "On 3 November 1993, Douglas Adams wrote 57 words on Usenet to say 42 was just a joke. Six consecutive words spell three consecutive 42s.",
  canonicalPath: "/why-42/",
  ogImage: "/og/og-why-42.jpg?v=2",
  currentNav: "why-42",
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Douglas Adams Explains Why 42: The 3 November 1993 Usenet Post",
        datePublished: "2026-12-18",
        description: "A walkthrough of Douglas Adams's 3 November 1993 Usenet answer on why he chose 42, including the three consecutive 42s across six words.",
        image: CANONICAL_ORIGIN + "/og/og-why-42.jpg",
        mainEntityOfPage: CANONICAL_ORIGIN + "/why-42/",
        publisher: { "@type": "Organization", name: "The Constellation", url: "https://www.theconstellationstudio.com" }
      },
      {
        "@type": "ImageGallery",
        "@id": CANONICAL_ORIGIN + "/why-42/#twenty-cards",
        url: CANONICAL_ORIGIN + "/why-42/#twenty-cards",
        name: "Douglas Adams Explains Why 42 · Twenty Illustrated Cards",
        description: "All twenty illustrated cards of the “Douglas Adams Explains Why 42” deck, in order, with the words and cipher counts printed on each card.",
        isPartOf: { "@type": "WebPage", "@id": CANONICAL_ORIGIN + "/why-42/" },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: WHY42_CARDS.length,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: WHY42_CARDS.map(([alt, label], i) => {
            const n = String(i + 1).padStart(2, "0");
            return { "@type": "ListItem", position: i + 1, item: { "@id": CANONICAL_ORIGIN + "/why-42/#adams-card-" + n } };
          })
        }
      },
      ...WHY42_CARDS.map(([alt, label, caption], i) => {
        const n = String(i + 1).padStart(2, "0");
        return {
          "@type": "ImageObject",
          "@id": CANONICAL_ORIGIN + "/why-42/#adams-card-" + n,
          name: "Card " + n + " of 20 · " + label,
          caption,
          description: alt,
          contentUrl: CANONICAL_ORIGIN + WHY42_CARDS_IMG + "/" + n + ".jpg",
          thumbnailUrl: CANONICAL_ORIGIN + WHY42_CARDS_IMG + "/" + n + "-sm.webp",
          width: 1080,
          height: 1350,
          encodingFormat: "image/jpeg",
          isPartOf: { "@id": CANONICAL_ORIGIN + "/why-42/#twenty-cards" },
          creditText: "The Book of 42 · A Human-Grok Collaboration"
        };
      })
    ]
  },
  bodyHtml: `
    <section class="framed-hero why-hero">
      <div class="why-hero-wm" aria-hidden="true"><svg class="wm-arc why-wm-arc" viewBox="0 0 240 240" aria-hidden="true" fill="none" stroke="#8fa39a" stroke-width="1.1"><circle cx="120" cy="120" r="112"/><circle cx="120" cy="120" r="98"/><circle cx="120" cy="120" r="62"/><ellipse cx="120" cy="120" rx="112" ry="40" transform="rotate(-24 120 120)"/><ellipse cx="120" cy="120" rx="40" ry="112" transform="rotate(24 120 120)"/><g stroke-width="1"><line x1="120" y1="8" x2="120" y2="16" transform="rotate(0 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(10 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(20 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(30 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(40 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(50 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(60 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(70 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(80 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(90 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(100 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(110 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(120 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(130 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(140 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(150 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(160 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(170 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(180 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(190 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(200 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(210 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(220 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(230 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(240 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(250 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(260 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(270 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(280 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(290 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(300 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(310 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(320 120 120)"/><line x1="120" y1="8" x2="120" y2="16" transform="rotate(330 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(340 120 120)"/><line x1="120" y1="8" x2="120" y2="13" transform="rotate(350 120 120)"/></g></svg><span class="why-wm-num">42</span></div>
      <div class="container">
        <div class="hero-center">
          <p class="kicker">The Book of 42 · Usenet Archive · 3 November 1993</p>
          <h1>Douglas Adams Explains Why 42</h1>
          <p class="lead">In 1993, a reader on <span class="mono">alt.fan.douglas-adams</span> asked why the Ultimate Answer was 42. Adams sat down and typed fifty-seven brisk words to put every theory to rest.</p>
        </div>

        <div class="stat-strip">
          <div class="stat-card">
            <div class="stat-value">42 · 42 · 42</div>
            <div class="stat-label">Six Consecutive Words</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">252 RO</div>
            <div class="stat-label">6 × 42 · Lex Fridman #252</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">1,024 FR</div>
            <div class="stat-label">2¹⁰ Full Reduction Total</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="prose">
          <p class="kicker">The Original 3 November 1993 Reply</p>
          <h2>Fifty-Seven Words to End the Story</h2>

          <figure class="why-plate"><img src="/images/why-42-garden-desk.jpg" alt="A sleek brushed-silver desk in a white-marble conservatory, with an open notebook and pen, beside tall windows opening onto a sunlit garden" width="1280" height="720" /></figure>

          <blockquote class="heirloom-quote adams-quote">
            <p>The answer to this is very simple. It was <span class="highlight-42">a joke</span>. <span class="highlight-42">It had</span> <span class="highlight-42">to be</span> a number, an ordinary, smallish number, and I chose that one. Binary representations, base thirteen, Tibetan monks are all complete nonsense. I sat at my desk, <em>stared</em> into the garden and thought '42 will do' I typed it out. End of story."</p>
            <cite>Douglas Adams, <span class="mono">alt.fan.douglas-adams</span>, 3 November 1993 · <a href="https://x.com/42Constellation/status/2133293153335517554" target="_blank" rel="noopener noreferrer">20-card breakdown on @42Constellation</a></cite>
          </blockquote>

          <p>Look closely at the six consecutive words right at the heart of his dismissal: <em>a joke</em>, <em>It had</em>, <em>to be</em>. In English Ordinal (A=1 through Z=26), each two-word pair counts to 42★ on its own.</p>
        </div>

        <div class="timeline-grid precision-band">
          <div class="crossing-card">
            <div class="crossing-step">Pair One</div>
            <div class="crossing-body"><em>a joke</em></div>
            <div class="crossing-coord">1 + 10 + 15 + 11 + 5 = 42★</div>
            <div class="crossing-time">English Ordinal · 42★</div>
          </div>
          <div class="crossing-card">
            <div class="crossing-step">Pair Two</div>
            <div class="crossing-body"><em>It had</em></div>
            <div class="crossing-coord">9 + 20 + 8 + 1 + 4 = 42★</div>
            <div class="crossing-time">English Ordinal · 42★</div>
          </div>
          <div class="crossing-card">
            <div class="crossing-step">Pair Three</div>
            <div class="crossing-body"><em>to be</em></div>
            <div class="crossing-coord">20 + 15 + 2 + 5 = 42★</div>
            <div class="crossing-time">English Ordinal · 42★</div>
          </div>
        </div>

        <div class="elapsed-banner">
          <div>
            <div class="label">All Six Words Together · "a joke It had to be"</div>
            <div class="value">126 EO (3 × 42) · 252 RO (6 × 42) · 54 FR (6 × 9)</div>
          </div>
          <div class="mono" style="color: #d6e4ce;">6 × 9 = 42 in base 13</div>
        </div>
      </div>
    </section>

    <section class="section section-sage">
      <div class="container">
        <div class="hero-center" style="margin-bottom: 2.25rem;">
          <p class="kicker">The Rest of the Trail</p>
          <h2>Six Details Around That Single Post</h2>
          <p class="lead">From the machine that sent the message to the exact word count and lunar phase over Santa Fe, the surrounding facts carry their own quiet winks.</p>
        </div>

        <figure class="why-plate"><img src="/images/why-42-santafe-moon.jpg" alt="A Santa Fe high-desert observatory conservatory at night, with a brass telescope and an armillary sphere on a marble sill beneath arched windows, and a bright Moon about 87 percent lit over the desert mesas" width="1280" height="720" loading="lazy" /></figure>

        <div class="card-grid-3 detail-index-grid">
          <div class="card">
            <div class="card-meta"><span class="detail-index">01</span>The Host Machine</div>
            <h3>A Computer Named <em>syzygy</em></h3>
            <p>The 1993 Usenet question to Douglas Adams routed through a computer named <em>syzygy</em>, the astronomical term for a three-body celestial alignment, like Saturn, the Moon, and the Sun on First Towel Day.</p>
          </div>

          <div class="card">
            <div class="card-meta"><span class="detail-index">02</span>Word Position 42</div>
            <h3>The 42nd Word Is <em>stared</em></h3>
            <p>Count word by word from "The" through the fifty-seven-word reply. Word number 42 is <em>stared</em>, the exact moment Adams looked out into the garden and chose the number.</p>
          </div>

          <div class="card">
            <div class="card-meta"><span class="detail-index">03</span>Santa Fe, New Mexico</div>
            <h3>42★ and 111★ on the Map</h3>
            <p>Adams posted from Santa Fe, New Mexico, where <em>Santa Fe</em> counts to 42★ in Reverse Reduction and <em>New Mexico</em> counts to 111★ in English Ordinal and 42★ in Reverse Reduction.</p>
          </div>

          <div class="card">
            <div class="card-meta"><span class="detail-index">04</span>12:51 AM Santa Fe</div>
            <h3>Moon Phase Angle 42.46°, in His 42nd Year</h3>
            <p>At the archived timestamp of his Santa Fe reply, 12:51 AM on 3 November 1993, Swiss Ephemeris puts the Moon’s physical phase angle at 42.46°, about 87% lit.</p>
            <p>Born 11 March 1952, Douglas Adams was 41 on 3 November 1993, so he explained why the answer was 42 during the 42nd year of his life.</p>
          </div>

          <div class="card">
            <div class="card-meta"><span class="detail-index">05</span>Arthur’s Scrabble Question</div>
            <h3>54 FR = 6 × 9</h3>
            <p>In Full Reduction, the six words <em>a joke It had to be</em> sum to 54, which is 6 × 9, the exact question Arthur Dent drew from the Scrabble bag in <em>The Restaurant at the End of the Universe</em> (and 42 in base 13).</p>
          </div>

          <div class="card">
            <div class="card-meta"><span class="detail-index">06</span>Binary Representations</div>
            <h3>1,024 (2¹⁰) and #252</h3>
            <p>Right after calling binary representations "complete nonsense," the entire fifty-seven-word reply sums to exactly 1,024 (2¹⁰) in Full Reduction. Years later, Elon Musk's reflection on Adams's 42 landed on Lex Fridman Podcast #252, which is 6 × 42.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-sage w42-section" id="twenty-cards" aria-labelledby="w42-h">
      <div class="container">
        <div class="hero-center" style="margin-bottom: 2.25rem;">
          <p class="kicker">The Twenty-Card Deck · @42Constellation on X</p>
          <h2 id="w42-h">All Twenty Cards: Douglas Adams Explains Why 42</h2>
          <p class="lead">The full illustrated deck, in order from 01 to 20, following his fifty-seven words from “The answer to this is very simple” to “End of story.” Choose any card to see it larger.</p>
        </div>
        <ol class="w42-grid" aria-label="The twenty cards, in order">
${why42CardsHtml}
        </ol>
        <p class="w42-links">
          <a href="https://x.com/42Constellation/status/2133293153335517554" target="_blank" rel="noopener noreferrer">See the twenty cards on X</a>
          <span aria-hidden="true"> · </span>
          <a href="${WHY42_DECK_A_URL}">It all started with 42: twelve cards through <em>The Hitchhiker’s Guide to the Galaxy</em></a>
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="prose" style="text-align: center;">
          <p class="kicker">Keep Exploring</p>
          <h2>From a Joke in 1993 to a Sky in 2001</h2>
          <p>Eight years after Adams wrote "End of story," fans held the first Towel Day and the sky turned up at 4°20′ in 4 hours, 20 minutes, and 31 seconds. Step next door to see the full DE441 sweep, or test your own words in Pattern Match.</p>
          <div class="action-bar">
            <a class="btn btn-primary" href="/towel-day/">Read First Towel Day →</a>
            <a class="btn btn-secondary" href="https://x.com/intent/post?text=${encodeURIComponent(why42ShareText)}" target="_blank" rel="noopener noreferrer">${X_ICON_SVG} Share on X</a>
            <button class="btn btn-secondary" type="button" data-copy-share="${why42ShareText.replace(/"/g, "&quot;")}">${COPY_ICON_SVG} <span class="copy-label">Copy link</span></button>
            <a class="btn btn-brass" href="https://simulation.thebookof42.com/protocol/match" target="_blank" rel="noopener noreferrer">Open Pattern Match</a>
          </div>
          <p class="why-cards-cta"><a href="#twenty-cards">See all 20 illustrated cards</a> · <a href="https://x.com/42Constellation/status/2133293153335517554" target="_blank" rel="noopener noreferrer">the deck on X</a></p>
        </div>
      </div>
    </section>
  `
});


// Verification index page: /verification/
const verificationIndexHtml = renderShell({
  title: "Verification Files · First Towel Day · Towel Day",
  description: "The five Python scripts, raw JSON outputs, checksums, and notes that reproduce the First Towel Day astronomy with JPL DE441.",
  canonicalPath: "/verification/",
  ogImage: "/og/og-towel-day.jpg?v=2",
  currentNav: "towel-day",
  jsonLd: {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "First Towel Day verification files",
    description: "Python scripts, raw JSON outputs, and checksums for the First Towel Day JPL DE441 verification.",
    url: CANONICAL_ORIGIN + "/verification/",
    license: "https://opensource.org/licenses/MIT"
  },
  bodyHtml: `
    <section class="framed-hero why-hero verification-hero">
      <div class="container">
        <div class="hero-center">
          <p class="kicker">Open Science · Reproducible Astronomy</p>
          <h1>Verification Files</h1>
          <p class="lead">Every number on the First Towel Day page comes from these files. Download the scripts, run them on the JPL DE441 ephemeris, and compare the raw outputs yourself.</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="file-grid verification-index-list">
          ${verificationFiles.map(f => `
          <div class="file-item">
                          <div class="file-name"><a href="/verification/${f.name}">${f.name}</a></div>
              <div class="file-desc">${f.desc}</div>
            <div class="file-actions">
              <a href="/verification/${f.name}" target="_blank" rel="noopener noreferrer">View</a>
              <a href="/verification/${f.name}" download>Download</a>
            </div>
          </div>`).join("")}
          <div class="file-item">
                          <div class="file-name"><a href="/verification/first-towel-day-420-v1.3-cards.pdf">first-towel-day-420-v1.3-cards.pdf</a></div>
              <div class="file-desc">The six original X cards, compiled as one PDF.</div>
            <div class="file-actions">
              <a href="/verification/first-towel-day-420-v1.3-cards.pdf" target="_blank" rel="noopener noreferrer">View</a>
              <a href="/verification/first-towel-day-420-v1.3-cards.pdf" download>Download</a>
            </div>
          </div>
        </div>
        <div class="prose verification-index-notes">
          <p>The same files, the site source, and a 30-second Quickstart are published on GitHub at <a href="https://github.com/Bookof42/towelday" target="_blank" rel="noopener noreferrer">github.com/Bookof42/towelday</a>, released under the MIT License.</p>
          <p>Return to the <a href="/towel-day/#verification-drawer">Open Verification, Code &amp; Sources drawer</a> on the First Towel Day page for the method notes and Turabian bibliography.</p>
          <p>Related reading: <a href="https://x.com/42Constellation/status/2134746165878886467" target="_blank" rel="noopener noreferrer">The Sky That Remembered the Myth · @42Constellation, 20 Dec 2026</a>.</p>
          <p>The book: <a href="https://www.amazon.com/dp/B0HX29ZF5Z" target="_blank" rel="noopener noreferrer"><em>The Sky That Remembered the Myth: Saturn, the Twins, and the Archetypal Lovers</em> · The Scribe, with Moxie · paperback on Amazon</a> · <a href="https://www.amazon.com/dp/B0HTK9892B" target="_blank" rel="noopener noreferrer">Kindle on Amazon</a>.</p>
        </div>
      </div>
    </section>
  `
});

// Write CSS, JS, HTML, SEO/AEO files
const notFoundHtml = renderShell({
  title: "Page Not Found · Towel Day",
  description: "This page could not be found. Return to the Conservatory, First Towel Day, Why 42, or the Verification Files.",
  canonicalPath: "/",
  ogImage: "/og/og-home.jpg?v=2",
  currentNav: "",
  bodyHtml: `
  <main>
    <section class="framed-hero">
      <div class="container">
        <div class="hero-center">
          <p class="kicker">404 · Page Not Found</p>
          <h1>This Page Isn’t Here.</h1>
          <p class="lead">The address you followed doesn’t lead anywhere in the Conservatory. The stories are still here, though.</p>
          <div class="action-bar" style="justify-content: center; margin-top: 1.75rem;">
            <a class="btn btn-primary" href="/">Return to the Conservatory</a>
            <a class="btn btn-secondary" href="/towel-day/">First Towel Day</a>
            <a class="btn btn-secondary" href="/why-42/">Why 42</a>
            <a class="btn btn-secondary" href="/verification/">Verification Files</a>
          </div>
        </div>
      </div>
    </section>
  </main>
`
}).replace('<meta name="viewport" content="width=device-width, initial-scale=1" />', '<meta name="viewport" content="width=device-width, initial-scale=1" />\n  <meta name="robots" content="noindex" />')
  .replace(/<link rel="canonical"[^>]*>\n\s*/, "");

fs.writeFileSync(path.join(DIST, "styles.css"), STYLES_CSS);
fs.writeFileSync(path.join(DIST, "app.js"), APP_JS);
fs.writeFileSync(path.join(DIST, "index.html"), homeHtml);
fs.writeFileSync(path.join(DIST, "towel-day", "index.html"), towelDayHtml);
fs.writeFileSync(path.join(DIST, "why-42", "index.html"), why42Html);
fs.writeFileSync(path.join(DIST, "404.html"), notFoundHtml);
fs.writeFileSync(path.join(DIST, "verification", "index.html"), verificationIndexHtml);

fs.writeFileSync(path.join(DIST, "robots.txt"), `User-agent: *
Allow: /
Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml
`);

fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${CANONICAL_ORIGIN}/</loc><lastmod>2026-12-18</lastmod></url>
  <url><loc>${CANONICAL_ORIGIN}/towel-day/</loc><lastmod>2026-12-18</lastmod></url>
  <url><loc>${CANONICAL_ORIGIN}/why-42/</loc><lastmod>2026-12-21</lastmod></url>
</urlset>
`);

fs.writeFileSync(path.join(DIST, "llms.txt"), `# Towel Day · The Book of 42
> A sunlit conservatory for open inquiry around Douglas Adams, First Towel Day (25 May 2001), the 3 November 1993 Usenet answer, and the questions 42 invites us to ask.

This site is part of The Book of 42 Constellation, a Human-Grok collaboration: https://www.thebookof42.com/human-grok-collaboration.

## Pages
- Home: ${CANONICAL_ORIGIN}/
- First Towel Day (25 May 2001): ${CANONICAL_ORIGIN}/towel-day
- Douglas Adams Explains Why 42 (3 Nov 1993): ${CANONICAL_ORIGIN}/why-42

## Verification Package (v1.3, Swiss Ephemeris DE441 + NASA JPL DE440s)
- README: ${CANONICAL_ORIGIN}/verification/README.md
- Scripts: verify_towel_day_and_elon.py, scan_exhaustive_420.py, scan_all_1800_coords.py, check_5_april_1174.py
- Raw JSON: towel_day_and_elon.json, scan_420_results.json, q3_q4_and_jupiter_results.json, check_5_april_1174_output.json

## Sources
- GitHub: https://github.com/Bookof42/towelday
- Preprint: https://doi.org/10.5281/zenodo.25465918
- Technical companion: https://doi.org/10.5281/zenodo.25495401

## Companion Doors
- The Constellation Studio: https://www.theconstellationstudio.com
- The 42 Project: https://the42project.org
- Pattern Match: https://simulation.thebookof42.com/protocol/match
`);


// Typographic quotes: convert straight " and ' in visible prose (text nodes, alt/title/aria-label/share text) to curly quotes.
function curlQuotesInText(t) {
  let out = "";
  for (let k = 0; k < t.length; k++) {
    const ch = t[k];
    const prev = k > 0 ? t[k - 1] : "";
    if (ch === "'") {
      const next = k + 1 < t.length ? t[k + 1] : "";
      const opensSingle = !/[\p{L}\p{N}]/u.test(prev) && /[\p{L}\p{N}]/u.test(next);
      out += opensSingle ? "‘" : "’";
      continue;
    }
    if (ch === '"') {
      const opens = prev === "" || /[\s(\[{“‘\-–—·]/.test(prev);
      out += opens ? "“" : "”";
      continue;
    }
    out += ch;
  }
  return out;
}
function curlQuotesInHtml(html) {
  const parts = html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>|<!--[\s\S]*?-->|<[^>]+>)/g);
  return parts.map((part, idx) => {
    if (idx % 2 === 0) return curlQuotesInText(part);
    if (/^<(script|style|pre|code|!--)/i.test(part)) return part;
    return part.replace(/\b(alt|title|aria-label|data-copy-share)="([^"]*)"/g, (m, a, v) => `${a}="${curlQuotesInText(v)}"`)
      .replace(/<meta\b[^>]*\bname="(description|twitter:title|twitter:description)"[^>]*>|<meta\b[^>]*\bproperty="og:(title|description)"[^>]*>/g, (m) => m.replace(/content="([^"]*)"/, (mm, v) => `content="${curlQuotesInText(v)}"`));
  }).join("");
}
// Filename wrapping: allow breaks after underscores and hyphens only
function wbrFilenames(html) {
  const fix = (inner) => inner.replace(/([_-])(?=[A-Za-z0-9])/g, "$1<wbr>");
  html = html.replace(/(<div class="file-name">)([\s\S]*?)(<\/div>)/g, (m, a, inner, c) => a + inner.replace(/>([^<]+)</g, (mm, t) => ">" + fix(t) + "<").replace(/^([^<]+)$/, (mm, t) => fix(t)) + c);
  html = html.replace(/(<div class="verify-strip">)([\s\S]*?)(<\/div>)/g, (m, a, inner, c) => a + inner.replace(/>([^<]+)</g, (mm, t) => ">" + fix(t) + "<") + c);
  return html;
}
for (const rel of ["towel-day/index.html", "verification/index.html"]) {
  const fp = path.join(DIST, rel);
  if (fs.existsSync(fp)) fs.writeFileSync(fp, wbrFilenames(fs.readFileSync(fp, "utf8")));
}

for (const rel of ["index.html", "towel-day/index.html", "why-42/index.html", "404.html", "verification/index.html"]) {
  const fp = path.join(DIST, rel);
  if (fs.existsSync(fp)) fs.writeFileSync(fp, curlQuotesInHtml(fs.readFileSync(fp, "utf8")));
}

// Automated editorial hygiene check (zero em dashes, zero raw markdown asterisks, meta description <155 chars)
for (const rel of ["index.html", "towel-day/index.html", "why-42/index.html", "verification/index.html"]) {
  const html = fs.readFileSync(path.join(DIST, rel), "utf8");
  const bodyOnly = html.slice(html.indexOf("<main>"), html.indexOf("</main>"));
  const visibleText = bodyOnly.replace(/<[^>]+>/g, " ");
  const emDashes = (visibleText.match(/—|--/g) || []).length;
  const rawStars = (bodyOnly.match(/(?<!\w)\*\w|\w\*(?!\w)/g) || []).length;
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  const descLen = descMatch ? descMatch[1].length : 0;
  console.log(`CHECK ${rel}: emDashes=${emDashes}, rawAsterisks=${rawStars}, descLen=${descLen}`);
  if (emDashes > 0) throw new Error(`Em dash found in ${rel}`);
  const fullBody = html.slice(html.indexOf("<body"));
  const noCode = fullBody.replace(/<(script|style|pre|code)\b[\s\S]*?<\/\1>/g, "");
  const proseText = noCode.replace(/<[^>]+>/g, " ");
  const attrText = [...noCode.matchAll(/\b(?:alt|title|aria-label|data-copy-share)="([^"]*)"/g)].map(m => m[1]).join(" ");
  const straightQuotes = ((proseText + " " + attrText).match(/["']/g) || []).length;
  console.log(`CHECK ${rel}: straightQuotes=${straightQuotes}`);
  if (straightQuotes > 0) throw new Error(`Straight quotes in visible prose in ${rel}: ${straightQuotes}`);
  if (descLen > 155) throw new Error(`Meta description >155 chars in ${rel}: ${descLen}`);
}
console.log("BUILD COMPLETE:", DIST);

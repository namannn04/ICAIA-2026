# Suggested Changes — ICAIA Website (2027)

Audit of the ICAIA 2026 site (root `*.php`, live at icaia-msit.in).
Overall rating: **5/10 as a conference brochure website, ~3.5/10 as a
"web application"** — it is a single-page informational site, not an app:
PHP only stitches sections together with `include`, there is no database,
auth, admin, or form handling. Submissions go to Microsoft CMT externally.

> Work on these under rule in `../AGENT.md`: branch first
> (`feature/<name>` / `fix/<name>`), never commit to `main`.

## P0 — Broken things (fix first, all verified in code)

1. **Dead nav links:** "Plagiarism policy" / "Privacy policy" in
   `navbar.php:118-119` point to `#plagiarism` / `#privacy`, but no element
   with those IDs exists in the 2026 page (they were dropped when
   `submissions.php` was rewritten). Add the IDs to the matching sections.
2. **Wrong mobile anchor:** mobile menu "Call for special session" links to
   `#callforpapers` (`navbar.php:158`); desktop correctly uses
   `#callforspecialsession`.
3. **Footer social icons not clickable:** they are `<i href="...">`
   (`footer.php:7-10`) — invalid HTML. Wrap each `<i>` in an `<a>`.
4. **Case-sensitive script path:** `index.php:72` loads
   `scripts/committeesDropDown.js`, actual file is `committeesDropdown.js`.
   Works on Windows, 404s on Linux hosting. Fix the reference.
5. **Broken/dead JS in `scripts/hamburger.js`:** targets `#menu-toggle` /
   `#nav-links` (in the commented-out old nav) and a countdown to
   "Mar 26, 2025" → `#demo`. It throws on load. Delete it (the live
   hamburger is the inline `toggleMob()` in `navbar.php`).
   `scripts/scrollNav.js` is 100% commented out, `scripts/sponsorship.js`
   is just `alert("COMING SOON")` — remove or finish them.
6. `scripts/committeesDropdown.js:15,18` — unguarded
   `getElementById(...).classList` throws if the element is missing. Add null checks.

## P1 — Performance

- Remove **jQuery** (`index.php:8`) — zero `$(` usage in the whole site.
- Remove **tiny-slider** JS/CSS (`index.php:60-64`) — its section
  (`sliding.php`) is commented out, nothing calls it.
- Replace **Tailwind Play CDN** (`cdn.tailwindcss.com`) with a real build
  (Vite/PostCSS) — the CDN compiles CSS in the browser at runtime.
- **Fonts:** Poppins is loaded twice and with 18 weights (`index.php:14,68`),
  plus Bebas Neue, EB Garamond, Mada, Fontshare. Keep 2 families, 3–4 weights.
- **Images/videos:** `images/cl2.jpg` 4.26 MB, `cl1.jpg` 2.99 MB,
  speaker PNG 1.39 MB, 3 autoplay videos in `video.php`. Resize/compress,
  prefer WebP, keep `loading="lazy"` (present on only 9 images), add
  poster/fallback for videos, consider not autoplaying on mobile.
- Two similarly named ~3.2 MB templates in `assets/`
  (`special_session_template.docx`, `special-session-template.docx`) — keep one, rename clearly.
- Everything after `</body>` in `index.php:59-68` should move into `<head>`.

## P2 — Code quality & accessibility

- 32 `<h1>` tags in root files; use one `<h1>` per page, `<h2>` for section
  titles, `<h3>` below. Header currently has 5 `<h1>`s (`header.php`).
- ~14 of 35 `<img>` tags have no `alt`; decorative ones should be `alt=""`,
  content ones need real text.
- Nav dropdowns are hover-only and their parents are `<a>` without `href`
  (`navbar.php:107,115`) — keyboard users can't open them. Use `<button>`
  with `aria-expanded`, open on focus/click too.
- Rotating header text (`header.php:56-82`) needs `aria-live="off"` /
  respect `prefers-reduced-motion`.
- Google Maps `<iframe>` (`contact.php:56`) has no `title`.
- Dead code to delete: old nav block `navbar.php:1-72`, commented
  `sliding.php` include, commented register button
  (`registrations.php:16-20`), orphan `dates.php` (never included),
  unreferenced `style5.css`, `above.html` (nav is all `href="#"`),
  empty files in `../2026/`.
- Invalid markup examples: `</div class="mx-auto">` (`registrations.php:11`),
  `<h1 href=...>` (`footer.php:3`), `type="image/icon type"` favicon (`index.php:12`).

## P3 — SEO, repo hygiene, maintainability

- Add `<meta name="description">` + Open Graph tags to `index.php` head.
- Whole site is copy-pasted per year (`2024/`, `2025/`, now `2027/`):
  every shared fix must be made 3–4 times. Long-term: **one template +
  year config/data** (this is what enables the Vite move below).
- No `.gitignore`, tests, lint, or CI — contributors even merged PRs from
  their `main` branches. Add a CI check at minimum: `php -l` on all files
  + internal-link/anchor check (would have caught P0 #1–#4).
- README is 19 lines: add local-run instructions (see `../AGENT.md`),
  folder map, and deployment notes.
- Content typos visible live, e.g. "Additonal" (`registrations.php:45`),
  "Finance Commitee".

## What already works well (keep)

- Live and content-complete: speakers, committees, tracks, fees,
  schedule, proceedings PDF, supporters, contact + map.
- All other nav anchors resolve; submissions attempted via Microsoft CMT
  is the right call; most external links use `rel="noopener"`.
- `loading="lazy"` on some images; submissions section is well structured.

---

# Migrating PHP → Vite + JavaScript: effort estimate

## Why this migration is unusually cheap

I checked every `<?php` tag in the root site: **100% are `include()`** —
zero variables, loops, conditionals, DB, forms, or session logic. PHP here
is only a text-stuffer. The front-end is already HTML + Tailwind classes +
~96 lines of vanilla JS. So there is **no backend to rewrite**; the work is
re-housing static HTML sections in a Vite project.

Inventory (2026 root): 23 `.php` files, ~1,850 lines, ~108 KB of markup.
Actively used: `index.php` + 19 includes. Not used: `sliding.php`
(commented out), `dates.php` (orphan).

## Effort by scope (experienced frontend dev; student/volunteer ≈ ×2–3)

| Scope | Estimate | Notes |
|---|---|---|
| **A. Straight port** — Vite + vanilla JS, same design, sections as JS-rendered components/partials, Tailwind via Vite plugin, assets in `public/`/imports, same single-page anchors | **2–4 working days** (~15–30 focused hrs) | Includes setup, page-by-page port, mobile nav/dropdown/tab rewrite, anchor offset fix, QA on desktop+mobile, deploy config |
| **B. A + cleanup while moving** — data-driven speakers/committees/tracks/fees (arrays → render), all P0/P1/P2 fixes above, semantic headings, compressed images, SEO meta | **4–7 working days** (~35–55 hrs) | Recommended scope if migrating at all — moving is the cheapest moment to fix debt |
| **C. Port the archives too** (2024, 2025, 2020) | **+3× scope A/B each** | **Not recommended.** Freeze archives as static snapshots, or keep the PHP copies untouched on PHP hosting (hybrid, below) |

Breakdown for scope A: Vite+Tailwind setup ~half day · nav/header/footer
~half day (hardest part: reproducing hover dropdowns + mobile menu) ·
content sections ~1–1.5 days (committees `organising.php` alone is
505 lines of lists — pure copy/paste if not made data-driven) ·
assets (images, 2 videos, PDF/DOCX to `public/`) ~2 hrs ·
deploy + redirect old `.php` URLs ~2–3 hrs · testing fixes ~half day.

## Decision factors

- **Gain:** no PHP server needed (free static hosting: Netlify/Vercel/
  GitHub Pages), fast builds, `npm run dev` workflow, Tailwind compiled
  properly, one codebase where a year change = editing data files.
- **Cost/risk:** maintainer must learn Node/npm; previous-conference
  links (`2024/index.php` etc.) break unless archives are snapshotted
  or redirected; pixel-parity QA takes real effort on committee dropdowns.
- **Lowest-risk path (recommended):** build the Vite site for 2027 only,
  deploy build output next to the untouched PHP archives, add redirects
  from old URLs. Decide on archives later.
- **If the site stays a yearly brochure** with a new student maintainer
  each year, plain PHP copy remains cheaper short-term; Vite pays off
  from 2028 onward when templates stop being copy-pasted.

## Target structure (scope B sketch)

```
2027-vite/
  index.html            # shell + meta/SEO + fonts
  src/
    main.js             # mounts sections, smooth-scroll/anchor offset
    components/         # Navbar, Header, Footer (JS template functions)
    sections/           # About, Keynote, Committees, Tracks, Sponsorship,
                        # Submissions, Schedule, Registrations, CallForPapers,
                        # SpecialSessions, Institute, Supporters, Video, Contact
    data/               # speakers.js, committees.js, tracks.js, fees.js, schedule.js
    styles/             # tailwind + custom css (from style4.css)
  public/               # proceedings PDF, docx templates, videos, favicon
```

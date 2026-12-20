# AGENT.md — ICAIA Website Rules

## Branching rule (mandatory, no exceptions)

- **Never commit, amend, or push directly to `main`.**
- Every change — new 2027 feature, content update, **or fix to prior-year code (2026/2025/...)** — starts on its own branch:
  - Features: `feature/<short-name>` (e.g. `feature/2027-homepage`)
  - Fixes: `fix/<short-name>` (e.g. `fix/2026-schedule-link`)
- Flow: branch → edit → commit on branch → push branch → open Pull Request → merge via GitHub. Never merge yourself without review.

```powershell
git checkout main
git pull origin main
git checkout -b feature/<name>   # or fix/<name>
# ... make changes ...
git add .
git commit -m "feat: <what changed>"
git push -u origin feature/<name>
```

## Project layout

| Path | What it is |
|---|---|
| `/` (root `*.php`) | Live/current conference site |
| `2027/` | ICAIA 2027 site (maintainer starts here; full copy of the 2026 site to rebrand/update) |
| `2025/`, `2024/`, `2020/` | Past-year archives — only touch to fix bugs, on a `fix/` branch |
| `assets/`, `images/`, `scripts/` | Shared static files per site folder |

Plain PHP + HTML/CSS/JS. No build step, no npm/composer. Pages use
`<?php include("./navbar.php") ?>` etc., so they must be served by PHP —
opening a `.php` file directly (double-click / `file://`) will not work.

## Run locally (Windows / PowerShell)

PHP is **not** installed on the maintainer machine by default — install
[XAMPP](https://www.apachefriends.org/) (easiest) or PHP alone first.

**Option A — PHP built-in server (from repo root):**

```powershell
php -S localhost:8000            # current (2026) site -> http://localhost:8000/
php -S localhost:8000 -t 2027    # 2027 site          -> http://localhost:8000/
php -l index.php                 # syntax-check one file before committing
# stop server: Ctrl+C
```

**Option B — XAMPP:** start Apache in the XAMPP panel, place/clone the repo
in `C:\xampp\htdocs\ICAIA-2026`, open `http://localhost/ICAIA-2026/`
(or `http://localhost/ICAIA-2026/2027/` for 2027).

## Git cheat sheet

```powershell
git status                       # what changed?
git branch -a                    # list branches
git checkout <branch>            # switch branch
git checkout -b feature/<name>   # new branch from current branch
git pull origin main             # get latest main (do this before branching)
git add <file>                   # stage one file  (git add . = everything)
git commit -m "fix: <msg>"       # commit on the feature/fix branch only
git push -u origin <branch>      # first push of a new branch
git push                         # subsequent pushes
git log --oneline -5             # recent history
git diff                         # unstaged changes
```

## Working on 2027

1. Branch first: `git checkout -b feature/2027-<task>`.
2. Edit only inside `2027/` (its own `assets/`, `images/`, `scripts/`).
3. Update year/branding/content in `2027/*.php` — do not edit root/2026 files for 2027 work.
4. Run it: `php -S localhost:8000 -t 2027`, check pages, `php -l` changed files.
5. Commit + push the branch, open a PR. Never commit to `main`.

## Fixing prior-year code (2024/2025/2026 or root)

Same rule: `fix/<name>` branch, edit the archive folder, test with
`php -S localhost:8000 -t <year>`, PR. Archives are otherwise frozen.

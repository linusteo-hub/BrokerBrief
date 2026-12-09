---
name: verify
description: Run BrokerBrief's pre-commit checks for the public concept repo (secrets, licensed sources, private material, fictional-data labels, links). Run before every commit; do not commit if any check fails.
---

# Verify BrokerBrief before committing

Run every step and report each as PASS or FAIL. Never report overall success if any step failed. Scan the files that will be public: every tracked and staged file outside `_archive/` (`git ls-files` plus `git diff --cached --name-only`). `_archive/legacy-streamlit/` is the frozen earlier project and keeps its own rules.

## 1. Secrets

- `.env`, `calibration.yaml` and `.streamlit/secrets.toml` are not staged, and all three are in `.gitignore`.
- No staged text looks like an API key: strings beginning with the Anthropic key prefix, or an `..._API_KEY=` assignment followed by a value. Report file and line, never the value.

## 2. Licensed sources

Case-insensitive search for: Baltic Exchange, BDI, FBX, Freightos, Worldscale, Clarksons, ClarkSea, Lloyd's List, Platts, Argus, ICE Gasoil. Match BDI, FBX and Argus as whole words. Allowed only in `CLAUDE.md` and this file. Any other hit is FAIL.

## 3. Private material

Search for names and material that must stay private: team members, interviewees, earlier partner firms, private plan documents and applications. The search terms themselves are private, so they are not listed in this public file. Read them from `.private-terms.txt` in the repo root (one term per line; gitignored, never committed). If that file is missing, report this check as NOT RUN and ask Linus for the list. Any hit is FAIL.

## 4. Fictional-data labels

Every HTML page under `site/` and `docs/mockups/` contains "fictional" (for example "Concept · fictional data"). Any page without it is FAIL.

## 5. Links

Relative links in `README.md` point to files that exist. The site's `og:image` URL ends in a file that exists in `site/`.

## 6. Report

End with a table of the five checks and their status, then either **"Safe to commit"** (all PASS) or **"Do not commit"** with the reasons.

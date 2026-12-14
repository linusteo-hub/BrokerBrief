# BrokerBrief — standing instructions for Claude Code

This public repository (`linusteo-hub/BrokerBrief`) holds the **BrokerBrief broker-desk concept**: the landing page, brand board, brand icons and promo video. It is a concept, not a product. The earlier Streamlit bunkering app lives in `_archive/legacy-streamlit/` and on the `legacy/streamlit-app` branch; don't change it.

Product direction and team rules live in the team's private repository. If you can read its `AGENTS.md`, follow it for what BrokerBrief is; this file wins on what may be published here. If you can't, ask before writing anything about the product's direction.

## How to work with me (Linus)

- I'm a second-year maritime studies student with a data analytics second major. Explain the mechanism and why you chose an approach.
- **Before any state-changing command** (install, git commit/branch/merge/push, move, delete), explain it step by step and wait for my "yes". Read-only commands are fine.
- Never delete files. Move them to `_archive/` and tell me.
- British/Singapore spelling, metric units, day-month-year dates.

## What may be public here

- **Fictional data only.** Every vessel, firm, rate and message is invented (MV Kestrel Dawn, MV Arden Swell, Corvane Minerals, Tessaly Bulk). Every product shot or screen carries "Concept · fictional data" or an equivalent line.
- **No private material.** Never add plans, team or co-founder notes, interview notes, applications or anything from the private team repo. Never name team members or interviewees.
- **No licensed market data or names**: Baltic Exchange (BDI and all indices), Clarksons, Lloyd's List, Platts, Argus, Worldscale, ICE prices, or any paid source.
- **Honest status.** It is a concept; the local agent is in testing from December 2026; nothing is available. Describe privacy as a design ("designed to run on your own servers"), not as a working fact.
- Use "local agent" for the product's model, and keep "pressure-test" for the ask to brokers.
- Every claim in the README and on the site must be checkable against this repository. If it can't be, cut it or flag it.
- Never print, log or commit secrets. `.env` and `calibration.yaml` stay in `.gitignore`.

## Publishing

- The site's source is `site/`. GitHub Pages serves the `gh-pages` branch, which holds only `index.html`, `preview.png` and `.nojekyll`. After changing `site/`, update `gh-pages` to match (ask first: it changes what the public sees).

## Checks

Run the verify skill (`.claude/skills/verify/`) before every commit; don't commit if it fails.

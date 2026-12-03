# BrokerBrief — standing instructions for Claude Code

**BrokerBrief means the broker-desk assistant** described under Direction below: a private AI assistant for shipbroking desks, running on the firm's own servers. Whenever I say "BrokerBrief" (product, brand, rebrand, pitch, deck, video, design), I mean that, not the code in this repo. These rules apply in every session.

## Which BrokerBrief is which

- **BrokerBrief (the product):** the broker-desk assistant. Not built yet; it exists as the plans, the December extraction experiment and a concept explainer video. Its concept screens show "My fixes" (each fixture with a counter-stage bar and reply/expiry times), counter history (owners → charterers → owners), every term tagged with its source (chat or email, with the time), conflict flags between versions, a "Desk memory" tab and a "Runs privately" status. All of it uses clearly fictional data.
- **This repo (the legacy Streamlit app):** the bunkering decision engine and the public morning brief, deployed on Streamlit Community Cloud from the public repo `linusteo-hub/BrokerBrief`. It becomes a supporting module and the public market layer. Its pages (Bunkering Strategy, Market Intelligence, Data Input, Live Data) are **not** the product's UI.
- When a request could mean either one, and especially for anything visual or strategic, assume the product. If the work would change this repo's code, ask which one I mean before starting.

## Direction (December 2026 to May 2027)

- BrokerBrief is becoming an **AI assistant for shipbroking desks** that runs on a **local open-weight model** inside the firm, so emails, recaps and charter parties never leave the firm's own servers. It extracts offers and terms with a source for each, supports negotiation (counter comparison, expiring offers, term changes), answers questions about past deals with citations, and produces a daily brief. Dry bulk first. The broker always makes the decision.
- The full plans are in two private Claude Docs: the Master Plan (December 2026 to May 2027) and the December Tech Plan (local model experiment). Ask me for the links; don't put them in this repo.
- Design principles:
  - retrieval, not training on company facts: answers come from the source document, with a link;
  - the only thing worth fine-tuning is extraction, and only if it beats a hosted model on the same test set;
  - calculations (freight, demurrage, TCE, limit checks) stay deterministic code, not AI;
  - one model interface with swappable backends: hosted for demos, local as the target.
- What happens to this repo: the bunkering decision engine stays as a supporting module, and the morning brief becomes the public market layer of the desk brief.
- December 2026 is an extraction experiment only (local models scored against a hosted baseline on synthetic broker messages). It lives in a **separate private repo**, `brokerbrief-extraction-lab`, not here. Don't build the product itself (deals database, retrieval, UI) until the January go/pivot decision.
- In this public repo: no real broker emails, chats, interview notes, deal data, or real firm, vessel or counterparty names. Demos use clearly fictional data.
- **Portfolio mode (12/11/2026 to 03/12/2026) is over.** It was superseded by this direction. `docs/morning-brief-build-plan.md` and `docs/portfolio-mode-progress.md` keep its history; their approval rules no longer apply.

## Working copy

- GitHub `main` is the source of truth. Before trusting local files, run `git fetch` and check how far the local branch is behind `origin/main`.
- `~/Projects/BrokerBrief` is the main checkout. `~/Projects/BrokerBrief-video` is a git worktree of this repo for the explainer video.
- Team notes (status, board, decisions, interview summaries) live in the separate private team repo `brokerbrief-team`, not here.
- Older copies are archived in `~/Downloads/_archive/` (`brokerbrief`, `brokerbrief 2`, `brokerbrief_v2`, the zips, and other superseded files). Don't edit them.

## How to work with me

- I'm a second-year maritime studies student with a data analytics second major. Explain the mechanism and why you chose an approach. Name failure modes, edge cases, and what breaks as data grows.
- macOS/zsh on my laptop; cloud sessions run Linux.
- Before any state-changing command (install, git, move, delete, push), explain it step by step and wait for my "yes". Read-only commands are fine.
- **Only I can do:** creating API keys and spend limits, adding GitHub or Streamlit secrets, changing repository settings. Give me exact steps.
- Never delete files. Move them to `_archive/` and tell me.
- Ask before substantial work if my answer would change the output. Don't over-engineer before scope is confirmed.
- Stop at the end of each build phase, show what changed and how to test it, and wait.
- Never report something as done that you haven't run.
- Every claim in the README, the brief page, `docs/operations.md` and any external draft must be checkable against code or a test. If it can't be, cut it or flag it.
- British/Singapore spelling, metric units, day-month-year dates.

## Architecture boundaries

- The decision engine lives in `modules/decision/`: Option Generator → Constraint Engine → Commercial Evaluation → Confidence Model → Decision Workspace. It contains no AI and is fully rules-based. Don't change it unless I ask.
- The morning brief lives in its own module and **must never import from `modules/decision/`**. It may read from the ingestion layer (`modules/eia.py`, `modules/portwatch.py`).
- The brief separates fetching from writing:
  - deterministic code builds a JSON payload;
  - the language model only writes prose from that payload (and is off unless `BRIEF_USE_MODEL=true`);
  - the payload carries pre-formatted display strings, pre-computed changes and an explicit `direction` for every figure, so the model never calculates anything.

## Design principles (legacy app)

- **No source, no certainty.** Every value shown carries its source and date; missing data is flagged, never invented (rules below).
- **Runs unattended.** The data refresh and the morning brief fetch, validate, write, publish and archive on a schedule without me. They fail safe: a broken feed produces a section marked empty with the reason, never unchecked content and never a silent gap. They notice their own failures and tell me (e.g. a GitHub issue opened by the workflow). The decision engine stays user-driven, but it must work on live data with no manual refresh. For each piece of automation, name its failure modes and how each is detected.

## Data rules ("no source, no certainty")

- Every value carries source name, URL, retrieval timestamp, licence and quality tier. Missing data is flagged, never invented.
- `modules/data.py` contains hard-coded sample rows with invented values. They must be clearly labelled as sample data, and must never reach the brief or be presented under a real source's name.
- **Prefer official and primary sources** (government statistics, regulators, intergovernmental bodies) whose licence allows publication with credit. News feeds are secondary.
- **Banned in any deployed code, payload, brief or archive** (the repo and archive are public). These are the sources' own licence terms, not a project preference, so they are not ours to relax:
  - Baltic Exchange data (BDI, all dry and tanker indices and routes, and the FBX container index);
  - Worldscale;
  - Clarksons / Clarksons Research;
  - Lloyd's List;
  - Platts;
  - Argus;
  - ICE exchange prices;
  - any paid source.
- Clarksons and Lloyd's List figures may only appear in the gitignored `calibration.yaml`, for offline calibration.
- Sources must be on the brief's allowlist, which records each source's terms and a `redistributable` flag. The payload builder refuses anything not on it.
- News items are built from the RSS title and excerpt only; never fetch full article pages.
  - **News summaries contain no digits.** Feed excerpts often quote licensed figures.
  - Credit the publisher, and the feed's author if there is one.
- No social-media scraping. Don't use the Bright Data plugin for this project.

## Secrets

- The Claude API key lives in `.env` (gitignored) locally, and in GitHub Actions secrets in CI. Never print it, log it or commit it.
- `.env` and `calibration.yaml` must always be in `.gitignore`.

## Checks

- A project skill at `.claude/skills/verify/` runs the tests, the validator and the secrets/licence scan. Run it before every commit; don't commit if it fails.
- Tests use pytest and live in `tests/`.

## Commands

- Run the app: `streamlit run app.py`
- Run the tests: `pytest -q` (no network; fetchers use recorded fixtures in `tests/fixtures/`)
- Build the morning-brief payload from live sources: `python -m modules.morning_brief --out <file>` (needs `EIA_API_KEY` in `.env` or the environment; without it Prices is marked missing)
- Regenerate the example payload after a deliberate change: `UPDATE_PAYLOAD_FIXTURE=1 pytest tests/test_morning_brief_payload.py`
- Write the brief from a payload: `python -m modules.morning_brief.write --payload <payload.json> --out-dir <dir>` (no language model unless `BRIEF_USE_MODEL=true` is set, and then it reads `ANTHROPIC_API_KEY`; otherwise news is published as headline and link only and no API is called). Exit 0 published, 3 refused by the gate.
- **Validator** (used by the verify skill): `python -m modules.morning_brief.validate --cases tests/fixtures/validator` (exit 0 only if every good case passes and every must-fail case is caught). Check one real brief: `python -m modules.morning_brief.validate --payload <payload.json> --brief <brief.md>`.
- Compare writer models on the fixture payload (needs the API key; spends a few cents): `python -m modules.morning_brief.model_trial --runs 3`

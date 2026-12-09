# Archive

Files moved out of use but kept (CLAUDE.md: never delete, move here).

| File | Moved | Why |
|---|---|---|
| `workflows/model-trial.yml` | 13/11/2026 | Compared paid Claude models for the brief's news summaries. Decision Batch 2: no spending, so the brief runs without a language model. To use it again, move it back to `.github/workflows/`. |
| `legacy-streamlit/` | 09/12/2026 | The earlier BrokerBrief project: the Streamlit bunkering decision-support app, its public morning brief, tests, docs, workflows and Claude instructions, exactly as on `main` at `c72662c`. The repository now holds the broker-desk concept instead. The same code is on the `legacy/streamlit-app` branch and the `legacy-streamlit-2026-12-09` tag; Streamlit Community Cloud should deploy from that branch (switch it there before this move reaches `main`, or the app stops). Its workflows no longer run because they are outside `.github/workflows/`. |

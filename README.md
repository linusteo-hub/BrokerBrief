# BrokerBrief

**Every offer and counter, with its source.**

BrokerBrief is a concept for dry bulk chartering desks. It would read the chats, emails and recaps a desk already works from, and lay out each fixture's terms next to the message they came from. It is designed to run on the firm's own servers, so messages never go to an outside AI service. The broker makes every call.

**Status (09-12-2026):** a concept, not a product. A local agent is in testing from December 2026. Nothing here is available to use yet.

→ **Concept site:** https://linusteo-hub.github.io/BrokerBrief/

![BrokerBrief](media/brokerbrief-promo-thumbnail.png)

## What it is meant to do

- **Every term, sourced.** Freight, laycan, load rate, demurrage: each one linked to the exact message it came from.
- **Versions compared.** When two messages disagree, both are shown side by side. BrokerBrief flags the conflict; it never picks one.
- **Recaps drafted.** A first draft of the recap built only from the messages, for the broker to check and send.
- **Designed to run privately.** An open-weight model on the firm's own servers. Calculations such as freight, demurrage and TCE stay in ordinary deterministic code, never in the model.

## What's in this repository

| Path | What it is |
|---|---|
| `site/` | The concept landing page (published from the `gh-pages` branch). |
| `docs/mockups/product-concept.html` | Brand board and two concept screens: My fixes and a recap draft. |
| `docs/brand/` | Profile icons (navy and paper), SVG and PNG. |
| `media/` | The 47-second promo video (silent) and its thumbnail. |
| `_archive/legacy-streamlit/` | The earlier project: see below. |

**All vessels, firms, rates and messages shown are fictional.** MV Kestrel Dawn, MV Arden Swell, Corvane Minerals and Tessaly Bulk are invented names, and no figure comes from any market data source.

## Talk to us

We're looking for brokers to pressure-test the idea: twenty minutes of honest critique. Use the **Email us** or **Message on LinkedIn** buttons at the end of the [concept site](https://linusteo-hub.github.io/BrokerBrief/#cta).

## The earlier project

This repository used to hold a different project under the same name: a rules-based bunkering decision-support app built with Python and Streamlit, with a daily public morning brief. It is kept, unchanged, in three places:

- the folder `_archive/legacy-streamlit/` on this branch;
- the branch [`legacy/streamlit-app`](https://github.com/linusteo-hub/BrokerBrief/tree/legacy/streamlit-app);
- the tag `legacy-streamlit-2026-12-09`.

Its daily morning-brief workflow no longer runs.

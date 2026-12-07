# ROADMAP.md: what's next for DOMINATUS

Claim a task before starting it: set the owner and change the status to **In progress**, commit and push. Kafeii sets priorities and approves anything that touches canon or art.

Status: **Proposed**, **Approved**, **In progress**, **Done**.

## Before Phase II starts

| # | Task | Lead | Status | Notes |
| --- | --- | --- | --- | --- |
| 1 | **War Room home**: campaign status at the top (current phase, progress, standings snapshot, latest dispatch) | Flare builds, Nova art-directs | **In progress** | Nova: first visual pass and cobalt faction identity in a separate branch; Flare: dashboard data ready in branch `flare/war-room-data` (`window.DOMINATUS.campaignState()`), merges cleanly with Nova's branch. Keep the wordmark. |
| 2 | **Vardos war map**: locations, front lines and control colours; tapping a place opens its battle | Nova paints the base map, Flare builds the interactive layer | Proposed | The geography becomes canon: Kafeii approves the layout first. |
| 3 | **Honours & Skills as cards**: collectible-card look for every honour and skill earned | Nova (visual and interaction), Flare (data) | **Done in main; live checks pending** | Uses the effects already in `cardReference`. |
| 4 | **Old Vengeance dossier**: art, service record and distinctions | Nova (art), narrative as Kafeii assigns | Proposed | Canon from Kafeii only. |
| 5 | **Campaign timeline** of the three phases | Flare | Proposed | |
| 6 | **One share page per battle** so WhatsApp links show that battle's painting | Flare | Proposed | Static pages generated from the data block. |
| 7 | **Shorter page**: each painting appears once (cards or gallery, not both) | Flare | Proposed | After 1 and 2. |

## Munitorum integration (Kafeii approved)

| Task | Lead | Status | Notes |
| --- | --- | --- | --- |
| Move the current Munitorum VIII app under Dominatus | Nova | **Done in main; live checks pending** | Munitorum VIII now at `munitorum/`; engine and storage key identical, cobalt styling and reciprocal navigation. Legacy URLs retained as fallback. |
| Connect personal collection and campaign records | Flare + Nova | Proposed | Keep local collection distinct from public campaign facts; no automatic roster assumptions. |

## Data and quality (Flare)

| Task | Lead | Status | Notes |
| --- | --- | --- | --- |
| Derive honours, skills and agenda totals from battle results; data checks; `tests/data-check.mjs` | Flare | Done in `flare/war-room-data` | No visual change; merge after Nova's visual pass. |
| Commander, unit and vehicle records (data structure) | Flare | Proposed | Structure only; content from Kafeii's sources. |
| Army pools and reserves per phase (data) | Flare | Proposed | Phase I pools recorded; Phase II forces not registered yet. |

## Phase II content

| Task | Lead | Status |
| --- | --- | --- |
| Name Phase II and its location | Kafeii | Waiting |
| Register the new 2,000-point forces | Kafeii, then whoever he assigns | Waiting |
| Record each battle as reports arrive | As Kafeii assigns | Waiting |

## Done

- 2026-12-07: Opening transmissions, full Phase I narrative, corrected honours and skills, Phase II dispatch, Modern Web Guidance pass (Flare).
- 2026-12-06 and 07: Painted Phase I art, Gothic styling, bilingual EN/ES, orange Aeldari (Nova).
- 2026-12-06: Type, mobile layout and link previews (Flare).
